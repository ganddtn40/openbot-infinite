import { randomBytes } from "node:crypto";

const MAX_BODY_BYTES = 32 * 1024;
const WINDOW_MS = 60_000;
const PER_WINDOW = 8;
const hitsByIp = new Map();

function cors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "content-type");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
}

function trimString(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function supabaseConfig() {
  const url = (process.env.SUPABASE_URL || process.env.OPENBOT_SUPABASE_URL || "").trim().replace(/\/+$/, "");
  const key = (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SERVICE_KEY ||
    process.env.OPENBOT_SUPABASE_KEY ||
    ""
  ).trim();
  if (!url || !key) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
  } catch {
    return null;
  }
  return { url, key };
}

function allowed(ip) {
  const now = Date.now();
  const hits = (hitsByIp.get(ip) || []).filter((at) => now - at < WINDOW_MS);
  if (hits.length >= PER_WINDOW) return false;
  hits.push(now);
  hitsByIp.set(ip, hits);
  if (hitsByIp.size > 1000) {
    for (const [key, times] of hitsByIp) {
      if (times.every((at) => now - at >= WINDOW_MS)) hitsByIp.delete(key);
    }
  }
  return true;
}

export default async function handler(req, res) {
  cors(res);
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed." });

  const declared = Number(req.headers["content-length"] || 0);
  if (declared > MAX_BODY_BYTES) return res.status(413).json({ error: "Feedback payload is too large." });

  let payload = req.body;
  if (typeof payload === "string") {
    if (Buffer.byteLength(payload, "utf8") > MAX_BODY_BYTES) {
      return res.status(413).json({ error: "Feedback payload is too large." });
    }
    try {
      payload = JSON.parse(payload);
    } catch {
      return res.status(400).json({ error: "Feedback payload is not valid JSON." });
    }
  }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return res.status(400).json({ error: "Feedback payload must be an object." });
  }

  const kind = payload.kind === "bug" || payload.kind === "idea" ? payload.kind : null;
  const title = trimString(payload.title, 200);
  const description = trimString(payload.description, 8000);
  if (!kind) return res.status(400).json({ error: "Choose bug or idea." });
  if (!title) return res.status(400).json({ error: "A short title is required." });
  if (!description) return res.status(400).json({ error: "Describe the problem or idea." });

  const ip = String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "unknown")
    .split(",")[0]
    .trim();
  if (!allowed(ip)) {
    return res.status(429).json({ error: "Too many reports from this address. Try again shortly." });
  }

  const config = supabaseConfig();
  if (!config) {
    return res
      .status(503)
      .json({ error: "Feedback storage is not configured yet. Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY." });
  }

  const now = new Date().toISOString();
  const entry = {
    id: `fb_${Date.now().toString(36)}_${randomBytes(4).toString("hex")}`,
    kind,
    title,
    description,
    contact: trimString(payload.contact, 200),
    app_version: trimString(payload.appVersion, 60),
    platform: trimString(payload.platform, 60),
    status: "new",
    created_at: now,
    updated_at: now,
  };

  try {
    const response = await fetch(`${config.url}/rest/v1/feedback`, {
      method: "POST",
      headers: {
        apikey: config.key,
        Authorization: `Bearer ${config.key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(entry),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      const body = await response.text().catch(() => "");
      console.error(`Supabase insert failed: HTTP ${response.status} ${body.slice(0, 200)}`);
      return res.status(502).json({ error: "Could not save the report. Try again." });
    }
    return res.status(201).json({ ok: true, id: entry.id });
  } catch (error) {
    console.error(`Supabase request failed: ${error instanceof Error ? error.message : String(error)}`);
    return res.status(502).json({ error: "Could not save the report. Try again." });
  }
}
