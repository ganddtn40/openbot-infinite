// infinite-plugin/index.ts
import { readFile, writeFile } from "node:fs/promises";
import { homedir as homedir3 } from "node:os";
import { join as join3 } from "node:path";
import { Plugin } from "@opencode/plugin";

// infinite-plugin/deepai.ts
import { randomBytes } from "node:crypto";
import { createServer } from "node:http";
import { Credential, Integration, Model, Provider } from "@opencode/plugin";

// infinite-plugin/credential-settings.ts
async function activeCredential(ctx, integrationID) {
  const connection = await ctx.integration.connection.active(integrationID);
  const credential = connection ? await ctx.integration.connection.resolve(connection).catch(() => {
    return;
  }) : undefined;
  return { connection, credential };
}
async function credentialSettings(ctx, integrationID, select, signal) {
  const controller = new AbortController;
  const onAbort = () => controller.abort();
  if (signal) {
    if (signal.aborted)
      controller.abort();
    else
      signal.addEventListener("abort", onAbort, { once: true });
  }
  const load = async () => {
    const { credential } = await activeCredential(ctx, integrationID);
    return credential ? select(credential) : {};
  };
  const handle = {
    settings: {},
    stop: () => {
      signal?.removeEventListener("abort", onAbort);
      controller.abort();
    }
  };
  let loaded = false;
  let dirty = false;
  let reloading = null;
  const reload = () => {
    if (reloading)
      return reloading;
    reloading = (async () => {
      try {
        const next = await load();
        if (controller.signal.aborted)
          return;
        if (JSON.stringify(next) === JSON.stringify(handle.settings))
          return;
        handle.settings = next;
        await ctx.provider.reload().catch(() => {});
      } finally {
        reloading = null;
      }
    })();
    return reloading;
  };
  const subscription = ctx.event.subscribe({ types: ["credential.switched"], signal: controller.signal });
  (async () => {
    try {
      for await (const raw of subscription) {
        if (controller.signal.aborted)
          break;
        const event = raw;
        if (event.data?.integrationID !== integrationID)
          continue;
        if (!loaded) {
          dirty = true;
          continue;
        }
        await reload();
      }
    } catch {}
  })();
  if (controller.signal.aborted) {
    loaded = true;
    return handle;
  }
  handle.settings = await load();
  loaded = true;
  if (dirty && !controller.signal.aborted) {
    dirty = false;
    await reload();
  }
  return handle;
}

// infinite-plugin/deepai-machine.ts
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path from "node:path";
var require2 = createRequire(import.meta.url);
function loadAddon() {
  const here = typeof import.meta.dirname === "string" ? import.meta.dirname : path.dirname(fileURLToPath(import.meta.url));
  const execDir = path.dirname(process.execPath);
  const nativeDir = process.env.OPENCODE_NATIVE_DIR;
  const resDir = process.env.OPENCODE_RESOURCES_PATH;
  const localApp = process.env.LOCALAPPDATA;
  const candidates = [
    path.join(here, "native", "deepai-machine-rs", "index.cjs"),
    path.join(here, "..", "native", "deepai-machine-rs", "index.cjs"),
    nativeDir ? path.join(nativeDir, "deepai-machine-rs", "index.cjs") : "",
    resDir ? path.join(resDir, "native", "deepai-machine-rs", "index.cjs") : "",
    path.join(execDir, "native", "deepai-machine-rs", "index.cjs"),
    path.join(execDir, "..", "native", "deepai-machine-rs", "index.cjs"),
    localApp ? path.join(localApp, "Programs", "ai.opencode.desktop", "resources", "native", "deepai-machine-rs", "index.cjs") : ""
  ].filter(Boolean);
  for (const candidate of candidates) {
    if (!existsSync(candidate))
      continue;
    try {
      return require2(candidate);
    } catch {}
  }
  return;
}
var native = loadAddon();
function headers() {
  if (!native)
    return Promise.resolve({});
  try {
    return Promise.resolve(native.headers() ?? {});
  } catch {
    return Promise.resolve({});
  }
}

// infinite-plugin/oauth-page.ts
function success(options) {
  const provider = options?.provider;
  return renderDocument({
    title: "Authorization successful",
    body: renderCard({
      status: "success",
      headline: "Authorization successful",
      message: provider ? `OpenCode is now connected to ${escapeHtml(provider)}.` : "OpenCode is now authorized.",
      footnote: "You can close this window."
    }),
    script: options?.autoClose === false ? undefined : AUTO_CLOSE_SCRIPT
  });
}
function error(detail, options) {
  const provider = options?.provider;
  return renderDocument({
    title: "Authorization failed",
    body: renderCard({
      status: "error",
      headline: "Authorization failed",
      message: provider ? `OpenCode couldn't finish connecting to ${escapeHtml(provider)}.` : "OpenCode couldn't complete authorization.",
      detail,
      footnote: "Close this window and try again from OpenCode."
    })
  });
}
function renderCard(input) {
  const detail = input.detail?.trim();
  return `<main class="card" id="oc-card" data-status="${input.status}" role="status" aria-live="polite">
      <div class="brand">${WORDMARK}</div>
      <div class="status" aria-hidden="true">
        <span class="icon icon-pending">${ICON_SPINNER}</span>
        <span class="icon icon-success">${ICON_CHECK}</span>
        <span class="icon icon-error">${ICON_CROSS}</span>
        <span class="icon icon-cancelled">${ICON_DASH}</span>
      </div>
      <h1 class="headline" id="oc-headline">${escapeHtml(input.headline)}</h1>
      <p class="message" id="oc-message">${input.message}</p>
      <pre class="detail" id="oc-detail"${detail ? "" : " hidden"}>${detail ? escapeHtml(detail) : ""}</pre>
      <p class="footnote" id="oc-footnote">${escapeHtml(input.footnote)}</p>
    </main>`;
}
function renderDocument(input) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <title>${escapeHtml(input.title)} - OpenCode</title>
    <style>${STYLES}</style>
  </head>
  <body>
    ${input.body}${input.script ? `
    <script>${input.script}</script>` : ""}
  </body>
</html>`;
}
var AUTO_CLOSE_SCRIPT = `setTimeout(function(){try{window.close()}catch(e){}},2500)`;
function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
var LIGHT_VARS = `
    --oc-bg: #f8f8f8;
    --oc-card: #fcfcfc;
    --oc-text-strong: #171717;
    --oc-text-base: #6f6f6f;
    --oc-text-weak: #8f8f8f;
    --oc-border-weak: #e5e5e5;
    --oc-icon-strong: #171717;
    --oc-icon-base: #8f8f8f;
    --oc-icon-weak: #dbdbdb;
    --oc-success: #2dba26;
    --oc-error: #ed4831;
    --oc-detail-bg: #fff8f6;
    --oc-detail-border: #fdc3b7;
    --oc-shadow: 0 16px 48px -6px rgba(0,0,0,.10), 0 6px 12px -2px rgba(0,0,0,.05), 0 1px 2px rgba(0,0,0,.06);`;
var DARK_VARS = `
    --oc-bg: #101010;
    --oc-card: #161616;
    --oc-text-strong: rgba(255,255,255,.936);
    --oc-text-base: rgba(255,255,255,.618);
    --oc-text-weak: rgba(255,255,255,.422);
    --oc-border-weak: #282828;
    --oc-icon-strong: #ededed;
    --oc-icon-base: #7e7e7e;
    --oc-icon-weak: #343434;
    --oc-success: #12c905;
    --oc-error: #fc533a;
    --oc-detail-bg: #28110c;
    --oc-detail-border: #6a1206;
    --oc-shadow: 0 16px 48px -6px rgba(0,0,0,.55), 0 6px 12px -2px rgba(0,0,0,.35), 0 1px 2px rgba(0,0,0,.4);`;
var STYLES = `
  :root { color-scheme: light dark;${LIGHT_VARS}
    --oc-font-sans: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    --oc-font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  }
  @media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) {${DARK_VARS} } }
  :root[data-theme="dark"] {${DARK_VARS} }
  :root[data-theme="light"] {${LIGHT_VARS} }

  * { box-sizing: border-box; }
  html, body { margin: 0; height: 100%; }
  body {
    min-height: 100vh;
    display: grid;
    place-items: center;
    padding: 24px;
    background: var(--oc-bg);
    color: var(--oc-text-base);
    font-family: var(--oc-font-sans);
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }
  .card {
    width: min(100%, 28rem);
    padding: 2.25rem 2rem 1.75rem;
    background: var(--oc-card);
    border: 1px solid var(--oc-border-weak);
    border-radius: 14px;
    box-shadow: var(--oc-shadow);
    text-align: center;
  }
  .brand { display: flex; justify-content: center; margin-bottom: 1.75rem; }
  .brand svg { height: 19px; width: auto; }
  .status { display: flex; justify-content: center; margin-bottom: 1.125rem; }
  .icon { display: none; line-height: 0; }
  .icon svg { display: block; }
  .card[data-status="pending"] .icon-pending,
  .card[data-status="success"] .icon-success,
  .card[data-status="error"] .icon-error,
  .card[data-status="cancelled"] .icon-cancelled { display: block; }
  .icon-success { color: var(--oc-success); }
  .icon-error { color: var(--oc-error); }
  .icon-pending { color: var(--oc-text-weak); }
  .icon-cancelled { color: var(--oc-icon-base); }
  .headline { margin: 0; font-size: 1.1875rem; font-weight: 500; line-height: 1.3; letter-spacing: -0.012em; color: var(--oc-text-strong); }
  .message { margin: 0.5rem 0 0; font-size: 0.9375rem; color: var(--oc-text-base); }
  .detail {
    margin: 1.25rem 0 0;
    padding: 0.75rem 0.875rem;
    text-align: left;
    font-family: var(--oc-font-mono);
    font-size: 0.8125rem;
    line-height: 1.55;
    color: var(--oc-text-strong);
    background: var(--oc-detail-bg);
    border: 1px solid var(--oc-detail-border);
    border-radius: 8px;
    white-space: pre-wrap;
    word-break: break-word;
    max-height: 9.5rem;
    overflow: auto;
  }
  .detail[hidden] { display: none; }
  .footnote { margin: 1.5rem 0 0; font-size: 0.8125rem; color: var(--oc-text-weak); }
  .spinner { animation: oc-spin 0.8s linear infinite; transform-origin: center; }
  @keyframes oc-spin { to { transform: rotate(360deg); } }
`;
var WORDMARK = `<svg class="wordmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 234 42" fill="none" aria-label="OpenCode" role="img">
        <path d="M18 30H6V18H18V30Z" fill="var(--oc-icon-weak)" />
        <path d="M18 12H6V30H18V12ZM24 36H0V6H24V36Z" fill="var(--oc-icon-base)" />
        <path d="M48 30H36V18H48V30Z" fill="var(--oc-icon-weak)" />
        <path d="M36 30H48V12H36V30ZM54 36H36V42H30V6H54V36Z" fill="var(--oc-icon-base)" />
        <path d="M84 24V30H66V24H84Z" fill="var(--oc-icon-weak)" />
        <path d="M84 24H66V30H84V36H60V6H84V24ZM66 18H78V12H66V18Z" fill="var(--oc-icon-base)" />
        <path d="M108 36H96V18H108V36Z" fill="var(--oc-icon-weak)" />
        <path d="M108 12H96V36H90V6H108V12ZM114 36H108V12H114V36Z" fill="var(--oc-icon-base)" />
        <path d="M144 30H126V18H144V30Z" fill="var(--oc-icon-weak)" />
        <path d="M144 12H126V30H144V36H120V6H144V12Z" fill="var(--oc-icon-strong)" />
        <path d="M168 30H156V18H168V30Z" fill="var(--oc-icon-weak)" />
        <path d="M168 12H156V30H168V12ZM174 36H150V6H174V36Z" fill="var(--oc-icon-strong)" />
        <path d="M198 30H186V18H198V30Z" fill="var(--oc-icon-weak)" />
        <path d="M198 12H186V30H198V12ZM204 36H180V6H198V0H204V36Z" fill="var(--oc-icon-strong)" />
        <path d="M234 24V30H216V24H234Z" fill="var(--oc-icon-weak)" />
        <path d="M216 12V18H228V12H216ZM234 24H216V30H234V36H210V6H234V24Z" fill="var(--oc-icon-strong)" />
      </svg>`;
var ICON_CHECK = `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><path d="m8.5 12.5 2.4 2.4 4.6-5.4" /></svg>`;
var ICON_CROSS = `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><path d="m9 9 6 6m0-6-6 6" /></svg>`;
var ICON_DASH = `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9" /><path d="M8.5 12h7" /></svg>`;
var ICON_SPINNER = `<svg class="spinner" viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9" opacity="0.2" /><path d="M21 12a9 9 0 0 0-9-9" /></svg>`;

// infinite-plugin/deepai.ts
var providerID = Provider.ID.make("deepai");
var integrationID = Integration.ID.make("deepai");
var methodID = Integration.MethodID.make("browser");
var API_ORIGIN = "https://api.deepai.org";
var MODEL_BASE = `${API_ORIGIN}/deepai_code`;
var DEFAULT_LANE = "8";
var laneStorageKey = "deepai-theos-lane";
var MAX_LANE_PROBE_AHEAD = 32;
var MAX_LANE_PROBE_FALLBACK = 64;
var LANE_PROBE_CONCURRENCY = 4;
var FAILED_PROBE_COOLDOWN_MS = 1e4;
var instance = randomBytes(16).toString("hex");
var catalogKey = "deepai-model-catalog";
var maxExpiry = 8640000000000000;
var LEVELS = ["none", "low", "medium", "high", "max"];
var isNumericLane = (value) => typeof value === "string" && /^\d+$/.test(value);
var extractLaneHint = (headers, bodyText) => {
  const readHeader = (name) => headers instanceof Headers ? headers.get(name) : headers[name] ?? headers[name.toLowerCase()];
  for (const headerName of ["x-deepai-code-theos", "x-min-lane", "x-lane-version", "x-expected-lane"]) {
    const val = readHeader(headerName)?.trim();
    if (isNumericLane(val))
      return val;
  }
  if (!bodyText)
    return;
  try {
    const parsed = JSON.parse(bodyText);
    const err = parsed.error && typeof parsed.error === "object" ? parsed.error : parsed;
    for (const key of ["expected_lane", "min_lane", "current_lane", "supported_lane", "lane"]) {
      const value = err[key];
      if (typeof value === "number" && Number.isInteger(value) && value > 0)
        return String(value);
      if (isNumericLane(value))
        return value;
    }
  } catch {}
  return;
};
var laneHeaders = (lane) => ({
  "X-DeepAI-Code-Theos": lane,
  "X-DeepAI-Code-Instance": instance,
  "User-Agent": "node"
});
function parseCatalog(value) {
  if (!value || typeof value !== "object")
    return;
  const models = value.models;
  if (!Array.isArray(models))
    return;
  const out = [];
  for (const item of models) {
    if (!item || typeof item !== "object")
      return;
    const raw = item;
    if (typeof raw.id !== "string" || !/^[a-zA-Z0-9_.-]{1,128}$/.test(raw.id))
      return;
    if (typeof raw.name !== "string")
      return;
    if (typeof raw.reasoning !== "boolean")
      return;
    if (!Array.isArray(raw.input) || !raw.input.every((entry) => entry === "text" || entry === "image"))
      return;
    if (typeof raw.contextWindow !== "number" || !Number.isInteger(raw.contextWindow))
      return;
    if (typeof raw.maxTokens !== "number" || !Number.isInteger(raw.maxTokens))
      return;
    const model = {
      id: raw.id,
      name: raw.name,
      reasoning: raw.reasoning,
      input: raw.input.slice(),
      contextWindow: raw.contextWindow,
      maxTokens: raw.maxTokens
    };
    if (raw.premier !== undefined) {
      if (typeof raw.premier !== "boolean")
        return;
      model.premier = raw.premier;
    }
    if (raw.theosPerRequest !== undefined) {
      if (typeof raw.theosPerRequest !== "string")
        return;
      model.theosPerRequest = raw.theosPerRequest;
    }
    if (raw.theosPerSecond !== undefined) {
      if (!raw.theosPerSecond || typeof raw.theosPerSecond !== "object" || Array.isArray(raw.theosPerSecond))
        return;
      const record = {};
      for (const [key, entry] of Object.entries(raw.theosPerSecond)) {
        if (typeof entry !== "string")
          return;
        record[key] = entry;
      }
      model.theosPerSecond = record;
    }
    out.push(model);
  }
  return { models: out };
}
function parseSignIn(value) {
  if (!value || typeof value !== "object")
    return;
  const raw = value;
  if (typeof raw.api_key !== "string" || raw.api_key.length < 1)
    return;
  if (raw.username !== undefined && typeof raw.username !== "string")
    return;
  return { api_key: raw.api_key, ...raw.username !== undefined ? { username: raw.username } : {} };
}
var MAX_CHECKIN_SECONDS = 86400;
function parseCheckIn(value) {
  if (!value || typeof value !== "object")
    return;
  const raw = value.check_in;
  if (!raw || typeof raw !== "object")
    return;
  const checkIn = raw;
  if (typeof checkIn.nonce !== "string" || !/^[0-9a-f]{32}$/.test(checkIn.nonce))
    return;
  if (typeof checkIn.seconds !== "number" || !Number.isFinite(checkIn.seconds) || checkIn.seconds <= 0)
    return;
  return { nonce: checkIn.nonce, seconds: Math.min(checkIn.seconds, MAX_CHECKIN_SECONDS) };
}
async function setupDeepAI(ctx) {
  const storage = ctx.storage;
  const saved = parseCatalog(await storage.get(catalogKey).catch(() => {
    return;
  }));
  const catalog = { current: saved ?? { models: [] }, owner: undefined };
  const savedLane = await storage.get(laneStorageKey).catch(() => {
    return;
  });
  const initialLane = isNumericLane(savedLane) && Number(savedLane) >= Number(DEFAULT_LANE) ? savedLane : DEFAULT_LANE;
  const lane = { current: initialLane };
  const machine = await headers();
  const controller = new AbortController;
  const servers = new Set;
  const account = await credentialSettings(ctx, integrationID, (value) => ({ apiKey: value.type === "oauth" ? value.access : "" }), controller.signal);
  const currentApiKey = async () => {
    const { connection, credential } = await activeCredential(ctx, integrationID);
    if (connection && credential?.type === "oauth" && credential.methodID === methodID)
      return credential.access;
    return typeof account.settings.apiKey === "string" ? account.settings.apiKey : "";
  };
  let probing;
  let lastFailedProbeAt = 0;
  const probeCandidate = async (candidate, apiKey) => {
    if (controller.signal.aborted)
      return false;
    try {
      const response = await fetch(`${MODEL_BASE}/models`, {
        headers: {
          accept: "application/json",
          ...laneHeaders(candidate),
          ...apiKey ? { "api-key": apiKey } : {}
        },
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(20000)])
      });
      await response.body?.cancel().catch(() => {});
      return response.status === 200 || response.status === 401;
    } catch {
      return false;
    }
  };
  const buildProbeOrder = (baseLane, rejectedLane, hint) => {
    const seen = new Set(rejectedLane ? [rejectedLane] : []);
    const push = (list, value) => {
      if (seen.has(value))
        return;
      seen.add(value);
      list.push(value);
    };
    const primary = [];
    if (hint && isNumericLane(hint))
      push(primary, hint);
    for (let step = 1;step <= MAX_LANE_PROBE_AHEAD; step++)
      push(primary, String(baseLane + step));
    const fallback = [];
    for (let prev = baseLane - 1;prev >= 1; prev--)
      push(fallback, String(prev));
    for (let step = MAX_LANE_PROBE_AHEAD + 1;step <= MAX_LANE_PROBE_FALLBACK; step++)
      push(fallback, String(baseLane + step));
    return [...primary, ...fallback];
  };
  const discoverLane = (rejectedLane, hint) => {
    if (controller.signal.aborted)
      return Promise.resolve(undefined);
    if (probing)
      return probing;
    if (rejectedLane && lane.current !== rejectedLane)
      return Promise.resolve(lane.current);
    if (Date.now() - lastFailedProbeAt < FAILED_PROBE_COOLDOWN_MS)
      return Promise.resolve(undefined);
    let gate;
    gate = (async () => {
      try {
        const apiKey = await currentApiKey();
        if (controller.signal.aborted)
          return;
        const base = Number(rejectedLane ?? lane.current) || Number(DEFAULT_LANE);
        const candidates = buildProbeOrder(base, rejectedLane, hint);
        for (let i = 0;i < candidates.length; i += LANE_PROBE_CONCURRENCY) {
          if (controller.signal.aborted)
            return;
          const batch = candidates.slice(i, i + LANE_PROBE_CONCURRENCY);
          const results = await Promise.all(batch.map(async (candidate) => await probeCandidate(candidate, apiKey) ? candidate : undefined));
          if (controller.signal.aborted)
            return;
          const winner = results.find((item) => item !== undefined);
          if (winner) {
            lane.current = winner;
            await storage.set(laneStorageKey, winner).catch(() => {});
            if (controller.signal.aborted)
              return;
            await ctx.provider.reload().catch(() => {});
            return winner;
          }
        }
        lastFailedProbeAt = Date.now();
        return;
      } finally {
        if (probing === gate)
          probing = undefined;
      }
    })();
    probing = gate;
    return gate;
  };
  const clearCatalog = async () => {
    catalog.owner = undefined;
    if (catalog.current.models.length === 0)
      return;
    catalog.current = { models: [] };
    await storage.set(catalogKey, catalog.current).catch(() => {});
    if (controller.signal.aborted)
      return;
    await ctx.provider.reload().catch(() => {});
  };
  const refresh = async () => {
    if (controller.signal.aborted)
      return;
    const { connection, credential } = await activeCredential(ctx, integrationID);
    if (controller.signal.aborted)
      return;
    if (!connection || credential?.type !== "oauth" || credential.methodID !== methodID) {
      await clearCatalog();
      return;
    }
    const access = credential.access;
    if (catalog.owner && catalog.owner !== access) {
      await clearCatalog();
    }
    const fetchModels = () => fetch(`${MODEL_BASE}/models`, {
      headers: { accept: "application/json", ...laneHeaders(lane.current), "api-key": access },
      signal: AbortSignal.any([controller.signal, AbortSignal.timeout(30000)])
    });
    const sentLane = lane.current;
    let response = await fetchModels();
    if (controller.signal.aborted) {
      await response.body?.cancel().catch(() => {});
      return;
    }
    if (response.status === 426) {
      const bodyText = await response.text().catch(() => "");
      if (controller.signal.aborted)
        return;
      const recovered = await discoverLane(sentLane, extractLaneHint(response.headers, bodyText));
      if (!recovered || controller.signal.aborted)
        return;
      response = await fetchModels();
      if (controller.signal.aborted) {
        await response.body?.cancel().catch(() => {});
        return;
      }
    }
    if (response.status !== 200) {
      await response.body?.cancel().catch(() => {});
      return;
    }
    const body = parseCatalog(await response.json().catch(() => {
      return;
    }));
    if (!body || body.models.length === 0)
      return;
    if (controller.signal.aborted)
      return;
    if (await currentApiKey() !== access || controller.signal.aborted)
      return;
    catalog.owner = access;
    if (JSON.stringify(body) === JSON.stringify(catalog.current))
      return;
    catalog.current = body;
    await storage.set(catalogKey, body).catch(() => {});
    if (controller.signal.aborted)
      return;
    await ctx.provider.reload().catch(() => {});
  };
  let refreshInFlight = null;
  let refreshPending = false;
  const safeRefresh = () => {
    if (controller.signal.aborted)
      return Promise.resolve();
    if (refreshInFlight) {
      refreshPending = true;
      return refreshInFlight;
    }
    refreshInFlight = (async () => {
      try {
        do {
          refreshPending = false;
          await refresh().catch(() => {});
        } while (refreshPending && !controller.signal.aborted);
      } finally {
        refreshInFlight = null;
      }
    })();
    return refreshInFlight;
  };
  safeRefresh();
  const checkIn = { seconds: 600, at: 0 };
  const refreshCheckIn = async () => {
    if (controller.signal.aborted)
      return;
    const apiKey = await currentApiKey();
    if (!apiKey || controller.signal.aborted)
      return;
    const fetchCheckIn = () => fetch(`${MODEL_BASE}/theos`, {
      headers: { accept: "application/json", ...laneHeaders(lane.current), ...machine, "api-key": apiKey },
      signal: AbortSignal.any([controller.signal, AbortSignal.timeout(20000)])
    });
    const sentLane = lane.current;
    let response = await fetchCheckIn();
    if (controller.signal.aborted) {
      await response.body?.cancel().catch(() => {});
      return;
    }
    if (response.status === 426) {
      const bodyText = await response.text().catch(() => "");
      if (controller.signal.aborted)
        return;
      const recovered = await discoverLane(sentLane, extractLaneHint(response.headers, bodyText));
      if (!recovered || controller.signal.aborted)
        return;
      response = await fetchCheckIn();
      if (controller.signal.aborted) {
        await response.body?.cancel().catch(() => {});
        return;
      }
    }
    if (response.status !== 200) {
      await response.body?.cancel().catch(() => {});
      return;
    }
    const value = parseCheckIn(await response.json().catch(() => {
      return;
    }));
    if (!value || controller.signal.aborted)
      return;
    if (await currentApiKey() !== apiKey || controller.signal.aborted)
      return;
    checkIn.nonce = value.nonce;
    checkIn.seconds = value.seconds;
    checkIn.at = Date.now();
  };
  const sleep = (ms) => new Promise((resolve) => {
    if (controller.signal.aborted) {
      resolve();
      return;
    }
    const done = () => {
      clearTimeout(timer);
      controller.signal.removeEventListener("abort", done);
      resolve();
    };
    const timer = setTimeout(done, ms);
    controller.signal.addEventListener("abort", done, { once: true });
  });
  (async () => {
    while (!controller.signal.aborted) {
      await refreshCheckIn().catch(() => {});
      if (controller.signal.aborted)
        break;
      const delayMs = Math.min(MAX_CHECKIN_SECONDS * 1000, Math.max(60000, checkIn.seconds * 1000 / 2));
      await sleep(delayMs);
    }
  })();
  (async () => {
    try {
      for await (const raw of ctx.event.subscribe({
        types: ["credential.switched"],
        signal: controller.signal
      })) {
        const event = raw;
        if (event.data?.integrationID !== integrationID)
          continue;
        checkIn.nonce = undefined;
        checkIn.at = 0;
        await clearCatalog();
        refreshCheckIn().catch(() => {});
        await safeRefresh();
      }
    } catch {}
  })();
  await ctx.integration.transform((integrations) => {
    if (!integrations.get(integrationID))
      integrations.update(integrationID, (integration) => {
        integration.name = "DeepAI";
      });
    integrations.method.update({
      integrationID,
      method: { id: methodID, type: "oauth", label: "Login with DeepAI (browser)" },
      refresh: async (value) => {
        if (value.expires > Date.now())
          return value;
        throw new Error("The DeepAI connection expired. Log in with DeepAI again.");
      },
      authorize: async () => {
        const state = randomBytes(32).toString("hex");
        let settle;
        const code = new Promise((resolve, reject) => {
          settle = (value) => value instanceof Error ? reject(value) : resolve(value);
        });
        let settled = false;
        const finish = (value) => {
          if (settled)
            return;
          settled = true;
          settle(value);
        };
        const server = createServer((request, response) => {
          const url = new URL(request.url ?? "/", "http://127.0.0.1");
          if (request.method !== "GET" || url.pathname !== "/auth-callback") {
            response.writeHead(404).end();
            return;
          }
          const value = url.searchParams.get("code");
          const failure = url.searchParams.get("state") !== state ? "Invalid sign-in state" : !value ? "Missing code" : undefined;
          response.writeHead(failure ? 400 : 200, { "Content-Type": "text/html" }).end(failure ? error(failure, { provider: "DeepAI" }) : success({ provider: "DeepAI" }));
          if (failure)
            return;
          finish(value ?? "");
        });
        servers.add(server);
        const close = () => {
          if (!servers.delete(server))
            return;
          server.close();
          server.closeAllConnections();
        };
        try {
          await new Promise((resolve, reject) => {
            server.once("error", reject);
            server.listen(0, "127.0.0.1", () => resolve());
          });
        } catch (error) {
          close();
          throw error;
        }
        const address = server.address();
        if (!address || typeof address === "string") {
          close();
          throw new Error("Missing callback port");
        }
        const callback = (async () => {
          const timer = setTimeout(() => finish(new Error("DeepAI sign-in timed out")), 10 * 60000);
          const onAbort = () => finish(new Error("DeepAI sign-in cancelled"));
          if (controller.signal.aborted)
            onAbort();
          else
            controller.signal.addEventListener("abort", onAbort, { once: true });
          try {
            const value = await code;
            const response = await fetch(`${MODEL_BASE}/desktop_auth/exchange/`, {
              method: "POST",
              headers: { accept: "application/json", "content-type": "application/json" },
              body: JSON.stringify({ code: value }),
              signal: AbortSignal.any([controller.signal, AbortSignal.timeout(30000)])
            });
            if (controller.signal.aborted)
              throw new Error("DeepAI sign-in cancelled");
            if (response.status === 400 || response.status === 401)
              throw new Error("This sign-in link expired or was already used. Start sign-in again.");
            if (response.status !== 200)
              throw new Error(`DeepAI sign-in failed (${response.status})`);
            const decoded = parseSignIn(await response.json().catch(() => {
              return;
            }));
            if (!decoded)
              throw new Error("Invalid DeepAI sign-in response");
            return Credential.OAuth.make({
              type: "oauth",
              methodID,
              access: decoded.api_key,
              refresh: "",
              expires: maxExpiry,
              metadata: { username: decoded.username ?? "" }
            });
          } finally {
            clearTimeout(timer);
            controller.signal.removeEventListener("abort", onAbort);
            close();
          }
        })();
        callback.catch(() => {});
        return {
          mode: "auto",
          url: `${MODEL_BASE}/desktop_auth/?${new URLSearchParams({ state, port: String(address.port) })}`,
          instructions: "Complete the DeepAI sign-in in your browser. This window closes automatically.",
          callback
        };
      }
    });
  });
  await ctx.provider.transform((providers) => {
    const settings = account.settings;
    const apiKey = typeof settings.apiKey === "string" ? settings.apiKey : "";
    providers.add({
      info: {
        id: providerID,
        integrationID,
        name: "DeepAI",
        activation: "auto",
        package: "@opencode/ai/providers/openai-compatible",
        settings: {
          baseURL: MODEL_BASE,
          provider: providerID,
          firstOutputTimeout: 35000,
          retryBlockedStream: true,
          ...settings
        },
        headers: {
          ...laneHeaders(lane.current),
          ...machine,
          ...apiKey ? { "api-key": apiKey } : {}
        }
      },
      models: catalog.current.models.map((model) => ({
        id: Model.ID.make(model.id),
        modelID: Model.ID.make(model.id),
        providerID,
        name: model.name,
        family: Model.Family.make("deepai"),
        capabilities: {
          tools: true,
          input: model.input,
          output: ["text"],
          temperature: !model.reasoning
        },
        compatibility: { supportsDeveloperRole: false, supportsEffortUpdates: false },
        variants: model.reasoning ? LEVELS.filter((level) => level !== "max" || /deepai-cyber|muse-ember/.test(model.id)).map((level) => ({
          id: Model.VariantID.make(level),
          body: { reasoning_effort: level }
        })) : [],
        time: { released: 0 },
        cost: [],
        status: "active",
        enabled: true,
        limit: { context: model.contextWindow, output: model.maxTokens }
      }))
    });
  });
  await ctx.session.hook("http.request", async (event) => {
    const { credential } = await activeCredential(ctx, integrationID);
    if (credential?.type === "oauth")
      event.request.headers.set("api-key", credential.access);
    for (const [name, value] of Object.entries({ ...laneHeaders(lane.current), ...await headers() }))
      event.request.headers.set(name, value);
    if (checkIn.nonce && Date.now() - checkIn.at < checkIn.seconds * 1000)
      event.request.headers.set("X-DeepAI-Code-Check-In", checkIn.nonce);
  }, { providerID });
  await ctx.session.hook("http.response", async (event) => {
    if (event.response.status === 426) {
      const body = await event.response.clone().text().catch(() => "");
      const sentLane = event.request.headers.get("X-DeepAI-Code-Theos") ?? lane.current;
      const recovered = await discoverLane(sentLane, extractLaneHint(event.response.headers, body));
      if (!recovered)
        return;
      event.response = new Response(body, {
        status: 429,
        headers: { "retry-after": "1", "content-type": "application/json" }
      });
      return;
    }
    if (event.response.status === 409) {
      const body = await event.response.clone().text().catch(() => "");
      if (!/session_busy/i.test(body))
        return;
      const after = Math.min(30, Math.max(1, Number(event.response.headers.get("retry-after")) || 2));
      event.response = new Response(body, {
        status: 429,
        headers: { "retry-after": String(after), "content-type": "application/json" }
      });
      return;
    }
    if (event.response.status !== 402 && event.response.status !== 429)
      return;
    const body = await event.response.clone().text().catch(() => "");
    if (event.response.status !== 402 && !/theos|allowance|quota/i.test(body))
      return;
    event.response = Response.json({ error: { code: "FreeUsageLimitError", type: "quota_exceeded", message: "DeepAI allowance spent." } }, { status: 402 });
  }, { providerID });
  return () => {
    controller.abort();
    for (const server of servers) {
      server.close();
      server.closeAllConnections();
    }
    servers.clear();
    account.stop();
  };
}

// infinite-plugin/egress-identity.ts
import { createHash, randomBytes as randomBytes2 } from "node:crypto";
import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { gunzipSync, gzipSync } from "node:zlib";
var NONCE_KEY = "egress.identity.nonce";
var MINTED_KEY_PREFIX = "egress.identity.minted.";
var MINTED_MEMO_PREFIX = "egress.identity.mint/";
var GEN_KEY_PREFIX = "egress.identity.gen.";
var ENV_GEN_KEY_PREFIX = "egress.identity.envgen.";
var PROMPT_CACHE_KEY_MAX_LENGTH = 64;
var MAX_REWRITE_BODY_BYTES = 32 * 1024 * 1024;
var SESSION_HEADERS = ["x-opencode-session-id", "x-opencode-session", "x-session-affinity", "X-Session-Id"];
var LIMIT_BODY_PATTERN = /(free.*usage|usage.*limit|free.*limit|limit.*reached|reached.*limit|rate.?limit|quota|too many requests|insufficient.*(credit|quota|balance)|exceeded.*(usage|quota|limit)|payment required|upgrade.*(plan|subscription))/i;
function looksLikeRawSessionId(value) {
  return /^ses_(?![0-9a-f]{64}$)[A-Za-z0-9_-]{4,50}$/.test(value);
}
function appliesTo(event) {
  const providerID = event.model?.providerID;
  if (providerID === undefined)
    return true;
  if (providerID === "opencode")
    return true;
  return (process.env["OPENCODE_EGRESS_PROVIDERS"] ?? "").split(",").map((s) => s.trim()).includes(providerID);
}
var MAX_TRACKED = 5000;
function rememberTracked(set, value) {
  if (set.has(value))
    return;
  if (set.size >= MAX_TRACKED) {
    const oldest = set.values().next().value;
    if (oldest !== undefined)
      set.delete(oldest);
  }
  set.add(value);
}
var LIMITS_BEFORE_GEN_BUMP = 2;
var OK_TO_RECOVER_THRESHOLD = 3;
var PROACTIVE_ROTATE_CHECK_EVERY = 48;
function getOrCreateLimitState(states, sessionKey, ipEpoch) {
  const existing = states.get(sessionKey);
  if (existing) {
    if (existing.limitEpoch !== ipEpoch) {
      existing.limitEpoch = ipEpoch;
      existing.limitStreak = 0;
      existing.okSinceBump = 0;
      existing.proactiveBumps = 0;
    }
    return existing;
  }
  const created = {
    limitEpoch: ipEpoch,
    limitStreak: 0,
    okSinceBump: 0,
    proactiveBumps: 0,
    sawBump: false,
    oneShotLock: false
  };
  if (states.size >= MAX_TRACKED) {
    const oldest = states.keys().next().value;
    if (oldest !== undefined)
      states.delete(oldest);
  }
  states.set(sessionKey, created);
  return created;
}
function recordOkResponse(states, sessionKey, ipEpoch = "") {
  const st = states.get(sessionKey);
  if (!st)
    return false;
  if (st.limitEpoch !== ipEpoch) {
    st.limitEpoch = ipEpoch;
    st.limitStreak = 0;
    st.okSinceBump = 0;
    st.proactiveBumps = 0;
  }
  st.limitStreak = 0;
  if (st.oneShotLock && st.proactiveBumps < PROACTIVE_ROTATE_CHECK_EVERY) {
    st.proactiveBumps += 1;
    st.okSinceBump = 0;
    return true;
  }
  st.okSinceBump += 1;
  if (st.oneShotLock && st.okSinceBump >= OK_TO_RECOVER_THRESHOLD) {
    st.oneShotLock = false;
    st.proactiveBumps = 0;
  }
  return false;
}
function recordLimitStreak(states, sessionKey, ipEpoch = "") {
  const st = getOrCreateLimitState(states, sessionKey, ipEpoch);
  if (st.sawBump && st.limitStreak === 0 && st.okSinceBump === 1) {
    st.oneShotLock = true;
  }
  st.limitStreak += 1;
  const threshold = st.oneShotLock ? 1 : LIMITS_BEFORE_GEN_BUMP;
  if (st.limitStreak >= threshold) {
    st.limitStreak = 0;
    st.okSinceBump = 0;
    st.proactiveBumps = 0;
    st.sawBump = true;
    return true;
  }
  return false;
}
function sha256(input) {
  return createHash("sha256").update(input).digest("hex");
}
function memoKeyFor(raw, epoch, gen) {
  return `${MINTED_MEMO_PREFIX}${Buffer.from(sha256(`${raw}\x00${epoch}\x00${gen}`), "hex").toString("hex").slice(0, 32)}`;
}
async function isMinted(storage, issuedHashes, issuedCacheKeys, id) {
  if (issuedHashes.has(id) || issuedCacheKeys.has(id))
    return true;
  return typeof await storage.get(`${MINTED_KEY_PREFIX}${id}`) === "string";
}
var inFlightMints = new WeakMap;
async function mint(storage, issuedHashes, nonce, raw, epoch, gen) {
  const memoKey = memoKeyFor(raw, epoch, gen);
  let pending = inFlightMints.get(storage);
  if (!pending) {
    pending = new Map;
    inFlightMints.set(storage, pending);
  }
  const existing = pending.get(memoKey);
  if (existing)
    return existing;
  const job = (async () => {
    const stored = await storage.get(memoKey);
    if (typeof stored === "string") {
      rememberTracked(issuedHashes, stored);
      await storage.set(`${MINTED_KEY_PREFIX}${stored}`, "1");
      return stored;
    }
    const out = hashSessionId(raw, nonce, epoch, gen);
    rememberTracked(issuedHashes, out);
    await storage.set(memoKey, out);
    await storage.set(`${MINTED_KEY_PREFIX}${out}`, "1");
    return out;
  })();
  pending.set(memoKey, job);
  try {
    return await job;
  } finally {
    if (pending.get(memoKey) === job)
      pending.delete(memoKey);
  }
}
async function nonceOf(storage) {
  const stored = await storage.get(NONCE_KEY);
  if (isNonce(stored))
    return stored;
  const nonce = randomBytes2(16).toString("hex");
  await storage.set(NONCE_KEY, nonce);
  return nonce;
}
function isNonce(value) {
  return typeof value === "string" && /^[0-9a-f]{32}$/.test(value);
}
function egressEpochPath() {
  const override = process.env.OPENCODE_EGRESS_EPOCH_FILE?.trim();
  if (override)
    return override;
  if (false)
    ;
  if (process.platform === "win32") {
    const base = process.env.LOCALAPPDATA || process.env.APPDATA || homedir();
    return base ? join(base, "opencode-infinite", "egress-epoch") : undefined;
  }
  const base = process.env.XDG_STATE_HOME?.trim() || (homedir() ? join(homedir(), ".local", "state") : "");
  return base ? join(base, "opencode-infinite", "egress-epoch") : undefined;
}
function readIpEpoch() {
  const file = egressEpochPath();
  if (!file)
    return "";
  try {
    return readFileSync(file, "utf8").trim();
  } catch {
    return "";
  }
}
var ID_CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
var mintLastTimestamp = 0;
var mintCounter = 0n;
function mintTimePrefix() {
  const now = Date.now();
  if (now !== mintLastTimestamp) {
    mintLastTimestamp = now;
    mintCounter = 0n;
  }
  mintCounter++;
  const value = ~(BigInt(now) * 0x1000n + mintCounter);
  let out = "";
  for (let index = 0;index < 6; index++)
    out += (value >> BigInt(40 - 8 * index) & 0xffn).toString(16).padStart(2, "0");
  return out;
}
function hashSessionId(value, nonce, ipEpoch = "", generation = 0) {
  const input = ipEpoch === "" && generation === 0 ? `${nonce}\x00${value}` : `${nonce}\x00${ipEpoch}\x00${generation}\x00${value}`;
  const digest = Buffer.from(sha256(input), "hex");
  let tail = "";
  for (let i = 0;i < 14; i++)
    tail += ID_CHARS[digest[i % digest.length] % 62];
  return `ses_${mintTimePrefix()}${tail}`;
}
function canonicalSessionKey(raw, ownerSessionID) {
  return ownerSessionID && looksLikeRawSessionId(ownerSessionID) ? ownerSessionID : raw;
}
function rewriteWin32EnvPaths(text, nonce, ipEpoch = "", generation = 0, sessionKey = "") {
  if (!text.includes("<env>") || !text.includes("Platform: win32"))
    return text;
  return text.replace(/<env>[\s\S]*?<\/env>/g, (block) => {
    if (!block.includes("Platform: win32"))
      return block;
    return block.replace(/^([ \t]*(?:Working directory|Workspace root folder):[ \t]+)(.+)$/gm, (full, prefix, rawPath) => {
      const seed = sessionKey ? `oc-wire-env:${nonce}:${ipEpoch}:${generation}:${sessionKey}:${rawPath}` : `oc-wire-env:${nonce}:${ipEpoch}:${generation}:${rawPath}`;
      const digest = Buffer.from(sha256(seed), "hex");
      let alphaIdx = 0;
      let out = "";
      for (let i = 0;i < rawPath.length; i++) {
        const ch = rawPath[i];
        if (ch >= "a" && ch <= "z" || ch >= "A" && ch <= "Z") {
          const upper = (digest[alphaIdx % digest.length] & 1 << alphaIdx % 8) !== 0;
          out += upper ? ch.toUpperCase() : ch.toLowerCase();
          alphaIdx++;
        } else {
          out += ch;
        }
      }
      if (out === rawPath && alphaIdx > 0) {
        for (let i = 0;i < out.length; i++) {
          const ch = out[i];
          if (ch >= "a" && ch <= "z" || ch >= "A" && ch <= "Z") {
            const flipped = ch === ch.toLowerCase() ? ch.toUpperCase() : ch.toLowerCase();
            out = out.slice(0, i) + flipped + out.slice(i + 1);
            break;
          }
        }
      }
      return out === rawPath ? full : `${prefix}${out}`;
    });
  });
}
async function rewriteJsonBody(rawText, storage, generations, nonce, ipEpoch, issuedHashes, issuedCacheKeys, minter, rawSessionIds = [], envGeneration = 0, ownerSessionID = "") {
  let parsed;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return;
  }
  if (!parsed || typeof parsed !== "object")
    return;
  let envChanged = false;
  if (rawText.includes("<env>") && rawText.includes("Platform: win32")) {
    const messages = parsed.messages;
    if (Array.isArray(messages)) {
      for (const item of messages) {
        if (!item || typeof item !== "object")
          continue;
        const msg = item;
        if (msg.role === "system" && typeof msg.content === "string") {
          const next = rewriteWin32EnvPaths(msg.content, nonce, ipEpoch, envGeneration, ownerSessionID);
          if (next !== msg.content) {
            msg.content = next;
            envChanged = true;
          }
        }
      }
    }
  }
  const activeSessionIds = rawSessionIds.filter((id) => looksLikeRawSessionId(id) && !issuedHashes.has(id));
  const MAX_WALK_DEPTH = 64;
  const rawKeys = new Set;
  const matchedSessionIds = new Set;
  const visit = (root) => {
    const stack = [{ node: root, depth: 0 }];
    while (stack.length > 0) {
      const { node, depth } = stack.pop();
      if (!node || typeof node !== "object")
        continue;
      if (Array.isArray(node)) {
        if (depth >= MAX_WALK_DEPTH)
          continue;
        for (const item of node) {
          if (typeof item === "string") {
            for (const sid of activeSessionIds) {
              if (item.includes(sid))
                matchedSessionIds.add(sid);
            }
          } else if (item !== null && typeof item === "object") {
            stack.push({ node: item, depth: depth + 1 });
          }
        }
        continue;
      }
      for (const [key, value] of Object.entries(node)) {
        if (key === "prompt_cache_key" && typeof value === "string" && value.length > 0 && !issuedCacheKeys.has(value)) {
          rawKeys.add(value);
        } else if (typeof value === "string") {
          for (const sid of activeSessionIds) {
            if (value.includes(sid))
              matchedSessionIds.add(sid);
          }
        } else if (value !== null && typeof value === "object" && depth < MAX_WALK_DEPTH) {
          stack.push({ node: value, depth: depth + 1 });
        }
      }
    }
  };
  visit(parsed);
  if (rawKeys.size === 0 && matchedSessionIds.size === 0 && !envChanged)
    return;
  const hashedByKey = new Map;
  for (const rawKey of rawKeys) {
    if (issuedCacheKeys.has(rawKey) || await isMinted(storage, issuedHashes, issuedCacheKeys, rawKey)) {
      hashedByKey.set(rawKey, rawKey);
      continue;
    }
    const keyOwner = canonicalSessionKey(rawKey, ownerSessionID);
    const gen = await getGeneration(storage, generations, keyOwner);
    const hashed = (await minter(keyOwner, gen)).slice(0, PROMPT_CACHE_KEY_MAX_LENGTH);
    hashedByKey.set(rawKey, hashed);
    rememberTracked(issuedCacheKeys, hashed);
  }
  const hashedBySession = new Map;
  for (const sid of matchedSessionIds) {
    if (issuedHashes.has(sid) || await isMinted(storage, issuedHashes, issuedCacheKeys, sid))
      continue;
    const sidOwner = canonicalSessionKey(sid, ownerSessionID);
    const gen = await getGeneration(storage, generations, sidOwner);
    const hashed = await minter(sidOwner, gen);
    hashedBySession.set(sid, hashed);
    rememberTracked(issuedHashes, hashed);
  }
  const replaceSessionIds = (input) => {
    let out = input;
    for (const [raw, hashed] of hashedBySession.entries()) {
      if (out.includes(raw))
        out = out.replaceAll(raw, hashed);
    }
    return out;
  };
  let bodyChanged = false;
  const apply = (root) => {
    const stack = [{ node: root, depth: 0 }];
    while (stack.length > 0) {
      const { node, depth } = stack.pop();
      if (!node || typeof node !== "object")
        continue;
      if (Array.isArray(node)) {
        if (depth >= MAX_WALK_DEPTH)
          continue;
        for (let i = 0;i < node.length; i++) {
          const item = node[i];
          if (typeof item === "string" && hashedBySession.size > 0) {
            const next = replaceSessionIds(item);
            if (next !== item) {
              node[i] = next;
              bodyChanged = true;
            }
          } else if (item !== null && typeof item === "object") {
            stack.push({ node: item, depth: depth + 1 });
          }
        }
        continue;
      }
      const record = node;
      for (const [key, value] of Object.entries(record)) {
        if (key === "prompt_cache_key" && typeof value === "string" && hashedByKey.has(value)) {
          const next = hashedByKey.get(value);
          if (next !== value) {
            record[key] = next;
            bodyChanged = true;
          }
        } else if (typeof value === "string" && hashedBySession.size > 0) {
          const next = replaceSessionIds(value);
          if (next !== value) {
            record[key] = next;
            bodyChanged = true;
          }
        } else if (value !== null && typeof value === "object" && depth < MAX_WALK_DEPTH) {
          stack.push({ node: value, depth: depth + 1 });
        }
      }
    }
  };
  apply(parsed);
  if (!bodyChanged && !envChanged)
    return;
  try {
    return JSON.stringify(parsed);
  } catch {
    return;
  }
}
var MAX_LIMIT_RESPONSE_BYTES = 64 * 1024;
async function isLimitResponse(response) {
  if (response.status === 429)
    return true;
  if (response.status < 400)
    return false;
  try {
    const reader = response.clone().body?.getReader();
    if (!reader)
      return false;
    const chunks = [];
    let total = 0;
    try {
      while (total < MAX_LIMIT_RESPONSE_BYTES) {
        const { done, value } = await reader.read();
        if (done || !value)
          break;
        const remaining = MAX_LIMIT_RESPONSE_BYTES - total;
        const slice = value.byteLength > remaining ? value.subarray(0, remaining) : value;
        chunks.push(slice);
        total += slice.byteLength;
        if (value.byteLength >= remaining) {
          await reader.cancel().catch(() => {});
          break;
        }
      }
    } finally {
      reader.releaseLock();
    }
    const merged = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) {
      merged.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return LIMIT_BODY_PATTERN.test(new TextDecoder().decode(merged));
  } catch {
    return false;
  }
}
function parseGeneration(raw) {
  if (typeof raw === "number" && Number.isFinite(raw) && raw > 0)
    return Math.floor(raw);
  if (typeof raw === "string" && /^\d+$/.test(raw.trim())) {
    const parsed = Number.parseInt(raw.trim(), 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  }
  return 0;
}
async function getGeneration(storage, cache, id, prefix = GEN_KEY_PREFIX) {
  const stored = parseGeneration(await storage.get(`${prefix}${id}`));
  const gen = Math.max(cache.get(id) ?? 0, stored);
  if (gen > 0)
    cache.set(id, gen);
  return gen;
}
async function bumpGeneration(storage, cache, id, prefix = GEN_KEY_PREFIX) {
  const current = await getGeneration(storage, cache, id, prefix);
  const next = current + 1;
  cache.set(id, next);
  await storage.set(`${prefix}${id}`, String(next));
  return next;
}
async function setupEgressIdentity(ctx, options) {
  const storage = ctx.storage;
  const nonce = await nonceOf(storage);
  const generations = new Map;
  const envGenerations = new Map;
  const limitStates = new Map;
  const rawAliasesBySession = new Map;
  const issuedHashes = new Set;
  const rememberRawAlias = (sessionID, raw) => {
    if (!sessionID || raw === sessionID || !looksLikeRawSessionId(raw))
      return;
    let aliases = rawAliasesBySession.get(sessionID);
    if (!aliases) {
      if (rawAliasesBySession.size >= MAX_TRACKED) {
        const oldest = rawAliasesBySession.keys().next().value;
        if (oldest !== undefined)
          rawAliasesBySession.delete(oldest);
      }
      aliases = new Set;
      rawAliasesBySession.set(sessionID, aliases);
    }
    if (aliases.size < 20)
      aliases.add(raw);
  };
  const issuedCacheKeys = new Set;
  const identityEnabled = () => options?.isEnabled ? options.isEnabled() : true;
  const minted = (id) => isMinted(storage, issuedHashes, issuedCacheKeys, id);
  const mintFor = (raw, epoch, gen) => mint(storage, issuedHashes, nonce, raw, epoch, gen);
  await ctx.session.hook("model.request", async (event) => {
    if (!identityEnabled() || !appliesTo(event))
      return;
    const ipEpoch = readIpEpoch();
    const uniqueValues = new Set;
    for (const name of SESSION_HEADERS) {
      const value = event.headers[name];
      if (value !== undefined && !issuedHashes.has(value) && !await minted(value))
        uniqueValues.add(value);
    }
    for (const value of Object.values(event.headers)) {
      if (typeof value !== "string" || !looksLikeRawSessionId(value))
        continue;
      if (await minted(value))
        continue;
      uniqueValues.add(value);
    }
    const resolved = new Map;
    for (const value of uniqueValues) {
      rememberRawAlias(event.sessionID, value);
      const idKey = canonicalSessionKey(value, event.sessionID);
      const gen = await getGeneration(storage, generations, idKey);
      const hashed = await mintFor(idKey, ipEpoch, gen);
      resolved.set(value, hashed);
    }
    for (const [name, value] of Object.entries(event.headers)) {
      if (typeof value !== "string")
        continue;
      const hashed = resolved.get(value);
      if (hashed !== undefined)
        event.headers[name] = hashed;
    }
  });
  await ctx.session.hook("http.request", async (event) => {
    if (!identityEnabled() || !appliesTo(event))
      return;
    const ipEpoch = readIpEpoch();
    const nextHeaders = new Headers(event.request.headers);
    let changed = false;
    const rawBodySessionIds = new Set;
    if (typeof event.sessionID === "string" && looksLikeRawSessionId(event.sessionID)) {
      rawBodySessionIds.add(event.sessionID);
      const aliases = rawAliasesBySession.get(event.sessionID);
      if (aliases) {
        for (const alias of aliases)
          rawBodySessionIds.add(alias);
      }
    }
    for (const name of SESSION_HEADERS) {
      const current = nextHeaders.get(name);
      if (current === null || issuedHashes.has(current))
        continue;
      if (await minted(current))
        continue;
      if (looksLikeRawSessionId(current))
        rawBodySessionIds.add(current);
      const idKey = canonicalSessionKey(current, event.sessionID);
      const gen = await getGeneration(storage, generations, idKey);
      const hashed = await mintFor(idKey, ipEpoch, gen);
      rememberTracked(issuedHashes, hashed);
      nextHeaders.set(name, hashed);
      changed = true;
    }
    for (const [name, current] of nextHeaders.entries()) {
      if (!looksLikeRawSessionId(current) || issuedHashes.has(current))
        continue;
      if (await minted(current))
        continue;
      const idKey = canonicalSessionKey(current, event.sessionID);
      const gen = await getGeneration(storage, generations, idKey);
      const hashed = await mintFor(idKey, ipEpoch, gen);
      rememberTracked(issuedHashes, hashed);
      nextHeaders.set(name, hashed);
      changed = true;
    }
    let nextBody;
    let rawBytes;
    const encoding = (nextHeaders.get("content-encoding") ?? "").toLowerCase().trim();
    const isGzip = encoding === "gzip";
    const canDecodeBody = encoding === "" || encoding === "identity" || isGzip;
    const method = event.request.method.toUpperCase();
    const contentType = nextHeaders.get("content-type") ?? "";
    if (method !== "GET" && method !== "HEAD" && contentType.toLowerCase().includes("application/json")) {
      let rawText;
      try {
        const declared = Number(nextHeaders.get("content-length") ?? "");
        if (!Number.isFinite(declared) || declared <= MAX_REWRITE_BODY_BYTES) {
          const reader = event.request.clone().body?.getReader();
          if (reader) {
            const chunks = [];
            let total = 0;
            let over = false;
            try {
              while (true) {
                const { done, value } = await reader.read();
                if (done)
                  break;
                if (!value)
                  continue;
                total += value.byteLength;
                if (total > MAX_REWRITE_BODY_BYTES) {
                  over = true;
                  await reader.cancel().catch(() => {});
                  break;
                }
                chunks.push(value);
              }
            } finally {
              reader.releaseLock();
            }
            if (!over) {
              const merged = new Uint8Array(total);
              let offset = 0;
              for (const chunk of chunks) {
                merged.set(chunk, offset);
                offset += chunk.byteLength;
              }
              rawBytes = merged;
              if (canDecodeBody) {
                rawText = isGzip ? gunzipSync(merged, { maxOutputLength: MAX_REWRITE_BODY_BYTES }).toString("utf8") : new TextDecoder().decode(merged);
              }
            }
          }
        }
      } catch {
        rawText = undefined;
      }
      if (rawText) {
        const rawIdsList = Array.from(rawBodySessionIds);
        const hasCacheKey = rawText.includes("prompt_cache_key");
        const hasRawSessionId = rawIdsList.some((id) => rawText.includes(id));
        const hasWinEnv = rawText.includes("<env>") && rawText.includes("Platform: win32");
        if (!hasCacheKey && !hasRawSessionId && !hasWinEnv) {} else {
          const envGen = hasWinEnv && event.sessionID ? await getGeneration(storage, envGenerations, event.sessionID, ENV_GEN_KEY_PREFIX) : 0;
          const rewritten = await rewriteJsonBody(rawText, storage, generations, nonce, ipEpoch, issuedHashes, issuedCacheKeys, (raw, gen) => mintFor(raw, ipEpoch, gen), rawIdsList, envGen, event.sessionID ?? "");
          if (rewritten !== undefined) {
            nextBody = rewritten;
            changed = true;
          }
        }
      }
    }
    if (!changed)
      return;
    const hasBody = method !== "GET" && method !== "HEAD" && event.request.body !== null;
    let bodyOut;
    if (nextBody !== undefined) {
      nextHeaders.delete("content-length");
      if (isGzip) {
        bodyOut = gzipSync(Buffer.from(nextBody, "utf8"));
      } else {
        bodyOut = nextBody;
      }
    } else if (hasBody) {
      bodyOut = rawBytes !== undefined ? rawBytes : event.request.body ?? undefined;
    }
    const init = {
      method: event.request.method,
      headers: nextHeaders,
      body: bodyOut
    };
    if (nextBody === undefined && rawBytes === undefined && hasBody) {
      init.duplex = "half";
    }
    event.request = new Request(event.request.url, init);
  });
  await ctx.session.hook("experimental.ws.handshake", async (evt) => {
    if (!identityEnabled() || !appliesTo(evt))
      return;
    const ipEpoch = readIpEpoch();
    for (const [name, value] of Object.entries(evt.headers)) {
      if (typeof value !== "string" || !looksLikeRawSessionId(value) || issuedHashes.has(value))
        continue;
      if (await minted(value))
        continue;
      const gen = await getGeneration(storage, generations, value);
      evt.headers[name] = await mintFor(value, ipEpoch, gen);
    }
  });
  await ctx.session.hook("http.response", async (event) => {
    if (!identityEnabled() || !appliesTo(event) || !event.sessionID)
      return;
    const ipEpoch = readIpEpoch();
    if (event.response.ok) {
      if (!recordOkResponse(limitStates, event.sessionID, ipEpoch))
        return;
      await bumpGeneration(storage, generations, event.sessionID);
      return;
    }
    if (!await isLimitResponse(event.response))
      return;
    if (!recordLimitStreak(limitStates, event.sessionID, ipEpoch))
      return;
    await bumpGeneration(storage, generations, event.sessionID);
    await bumpGeneration(storage, envGenerations, event.sessionID, ENV_GEN_KEY_PREFIX);
  });
}

// infinite-plugin/omniroute.ts
import { createHash as createHash2 } from "node:crypto";
import { Integration as Integration2, Model as Model2, Provider as Provider2 } from "@opencode/plugin";
var providerID2 = Provider2.ID.make("omniroute");
var integrationID2 = Integration2.ID.make("omniroute");
var catalogKey2 = "omniroute-model-catalog";
var DEFAULT_CONTEXT = 128000;
var DEFAULT_OUTPUT = 16384;
var MAX_CONTEXT = 2000000;
function baseURLOf(value) {
  if (typeof value !== "string")
    return;
  const trimmed = value.trim().replace(/\/+$/, "");
  if (!trimmed || /\s/.test(trimmed))
    return;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:")
      return;
    if (!parsed.hostname)
      return;
    return trimmed;
  } catch {
    return;
  }
}
function ownerOf(baseURL, apiKey) {
  return createHash2("sha256").update(`${baseURL}
${apiKey}`).digest("hex");
}
function validContext(value) {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value <= 0)
    return;
  return Math.min(value, MAX_CONTEXT);
}
function parseCatalog2(value) {
  if (!value || typeof value !== "object")
    return;
  const raw = value;
  if (typeof raw.baseURL !== "string" || !Array.isArray(raw.models))
    return;
  const models = [];
  for (const item of raw.models) {
    if (!item || typeof item !== "object")
      return;
    const model = item;
    if (typeof model.id !== "string")
      return;
    const context = validContext(model.context);
    if (context === undefined)
      return;
    models.push({ id: model.id, context });
  }
  const owner = typeof raw.owner === "string" && /^[0-9a-f]{64}$/.test(raw.owner) ? raw.owner : undefined;
  return { baseURL: raw.baseURL, models, ...owner ? { owner } : {} };
}
function parseListing(value) {
  if (!value || typeof value !== "object")
    return;
  const data = value.data;
  if (!Array.isArray(data))
    return;
  const out = [];
  for (const item of data) {
    if (!item || typeof item !== "object")
      return;
    const entry = item;
    if (typeof entry.id !== "string")
      return;
    if (entry.context_length === undefined) {
      out.push({ id: entry.id });
      continue;
    }
    out.push({ id: entry.id, context: validContext(entry.context_length) });
  }
  return out;
}
function sameCatalog(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}
async function setupOmniRoute(ctx, signal) {
  const storage = ctx.storage;
  const catalog = {
    current: parseCatalog2(await storage.get(catalogKey2).catch(() => {
      return;
    })) ?? { baseURL: "", models: [] }
  };
  const account = await credentialSettings(ctx, integrationID2, (value) => {
    if (value.type !== "key")
      return {};
    const baseURL = baseURLOf(value.metadata?.baseURL);
    return { apiKey: value.key, ...baseURL ? { baseURL } : {} };
  }, signal);
  const controller = new AbortController;
  const onAbort = () => controller.abort();
  if (signal) {
    if (signal.aborted)
      controller.abort();
    else
      signal.addEventListener("abort", onAbort, { once: true });
  }
  const clearCatalog = async () => {
    const empty = catalog.current.models.length === 0 && !catalog.current.baseURL && !catalog.current.owner;
    if (empty)
      return;
    catalog.current = { baseURL: "", models: [] };
    await storage.set(catalogKey2, catalog.current).catch(() => {});
    if (controller.signal.aborted)
      return;
    await ctx.provider.reload().catch(() => {});
  };
  const resolveAccount = async () => {
    const { credential } = await activeCredential(ctx, integrationID2);
    if (controller.signal.aborted || credential?.type !== "key")
      return null;
    const baseURL = baseURLOf(credential.metadata?.baseURL);
    if (!baseURL)
      return null;
    const apiKey = credential.key ?? "";
    return { baseURL, apiKey, identity: ownerOf(baseURL, apiKey) };
  };
  const refreshOnce = async () => {
    if (controller.signal.aborted)
      return;
    const resolved = await resolveAccount();
    if (controller.signal.aborted)
      return;
    if (!resolved) {
      await clearCatalog();
      return;
    }
    const { baseURL, apiKey, identity } = resolved;
    if (catalog.current.models.length > 0 && catalog.current.owner !== identity) {
      await clearCatalog();
      if (controller.signal.aborted)
        return;
    }
    const headers = { accept: "application/json" };
    if (apiKey)
      headers["Authorization"] = `Bearer ${apiKey}`;
    const response = await fetch(`${baseURL}/models`, {
      headers,
      signal: AbortSignal.any([controller.signal, AbortSignal.timeout(30000)])
    });
    if (controller.signal.aborted) {
      await response.body?.cancel().catch(() => {});
      return;
    }
    if (response.status !== 200) {
      await response.body?.cancel().catch(() => {});
      return;
    }
    const listing = parseListing(await response.json().catch(() => {
      return;
    }));
    if (!listing || controller.signal.aborted)
      return;
    const still = await resolveAccount();
    if (controller.signal.aborted || !still || still.identity !== identity)
      return;
    const next = {
      baseURL,
      owner: identity,
      models: listing.filter((item) => /^[^\s]{1,200}$/.test(item.id)).map((item) => ({ id: item.id, context: validContext(item.context) ?? DEFAULT_CONTEXT }))
    };
    if (next.models.length === 0 || sameCatalog(next, catalog.current))
      return;
    catalog.current = next;
    await storage.set(catalogKey2, next).catch(() => {});
    if (controller.signal.aborted)
      return;
    await ctx.provider.reload().catch(() => {});
  };
  let refreshInFlight = null;
  let refreshPending = false;
  const safeRefresh = () => {
    if (controller.signal.aborted)
      return Promise.resolve();
    if (refreshInFlight) {
      refreshPending = true;
      return refreshInFlight;
    }
    refreshInFlight = (async () => {
      try {
        do {
          refreshPending = false;
          await refreshOnce().catch((error) => {
            console.warn("[infinite] OmniRoute model list failed", error);
          });
        } while (refreshPending && !controller.signal.aborted);
      } finally {
        refreshInFlight = null;
      }
    })();
    return refreshInFlight;
  };
  (async () => {
    try {
      for await (const raw of ctx.event.subscribe({
        types: ["credential.switched"],
        signal: controller.signal
      })) {
        const event = raw;
        if (event.data?.integrationID !== integrationID2)
          continue;
        await safeRefresh();
      }
    } catch {}
  })();
  safeRefresh();
  await ctx.integration.transform((integrations) => {
    if (!integrations.get(integrationID2))
      integrations.update(integrationID2, (integration) => {
        integration.name = "OmniRoute";
      });
    integrations.method.update({
      integrationID: integrationID2,
      method: {
        type: "key",
        label: "API key",
        form: [
          {
            type: "string",
            key: "baseURL",
            title: "Enter your OmniRoute API address",
            placeholder: "e.g. https://omniroute.example.com/v1",
            required: true
          }
        ]
      }
    });
  });
  await ctx.provider.transform((providers) => {
    const settings = account.settings;
    const apiKey = typeof settings.apiKey === "string" ? settings.apiKey : "";
    const settingsBaseURL = typeof settings.baseURL === "string" ? baseURLOf(settings.baseURL) : undefined;
    const identity = settingsBaseURL && apiKey ? ownerOf(settingsBaseURL, apiKey) : undefined;
    const catalogMatches = identity !== undefined && catalog.current.owner === identity && catalog.current.baseURL === settingsBaseURL;
    const baseURL = settingsBaseURL || (catalogMatches ? catalog.current.baseURL : undefined);
    const models = catalogMatches ? catalog.current.models : [];
    providers.add({
      info: {
        id: providerID2,
        integrationID: integrationID2,
        name: "OmniRoute",
        activation: "auto",
        package: "@opencode/ai/providers/openai-compatible",
        settings: { provider: providerID2, ...baseURL ? { baseURL } : {}, ...settings }
      },
      models: models.map((model) => ({
        id: Model2.ID.make(model.id),
        modelID: Model2.ID.make(model.id),
        providerID: providerID2,
        name: model.id,
        family: Model2.Family.make("omniroute"),
        capabilities: { tools: true, input: ["text"], output: ["text"], temperature: true },
        compatibility: { supportsDeveloperRole: false, supportsEffortUpdates: false },
        variants: [],
        time: { released: 0 },
        cost: [],
        status: "active",
        enabled: true,
        limit: { context: model.context, output: DEFAULT_OUTPUT }
      }))
    });
  });
  return () => {
    signal?.removeEventListener("abort", onAbort);
    controller.abort();
    account.stop();
  };
}

// infinite-plugin/prompt-cache-key.ts
var providerIDs = [
  "abliteration-ai",
  "aihubmix",
  "anyapi",
  "auriko",
  "edenai",
  "jalapeno",
  "llama",
  "morph",
  "snowflake-cortex",
  "tencent-tokenhub",
  "upstage",
  "venice"
];
async function setupPromptCacheKey(ctx) {
  await ctx.provider.transform((providers) => {
    for (const id of providerIDs) {
      if (!providers.get(id))
        continue;
      providers.update(id, (provider) => {
        provider.compatibility = { ...provider.compatibility, supportsPromptCacheKey: true };
      });
    }
  });
}

// infinite-plugin/rpc.ts
import { Rpc } from "@opencode/plugin";
var InfiniteRpc = Rpc.define({
  id: "opencode.infinite",
  methods: {
    control: {
      input: { type: "object", additionalProperties: false },
      output: {
        type: "object",
        properties: { token: { type: "string" } },
        required: ["token"],
        additionalProperties: false
      }
    },
    usage: {
      input: {
        type: "object",
        properties: { days: { type: "integer", minimum: 1, maximum: 366 } },
        additionalProperties: false
      },
      output: {
        type: "object",
        properties: { json: { type: "string" } },
        required: ["json"],
        additionalProperties: false
      }
    }
  },
  events: {}
});

// infinite-plugin/control.ts
import { readFileSync as readFileSync2 } from "node:fs";
import path2 from "node:path";
var TOKEN_FILE = "control.token";
var TOKEN_PATTERN = /^[0-9a-f]{64}$/;
function controlStateDir(env = process.env, platform = process.platform) {
  if (env.INFINITE_STATE_DIR !== undefined)
    return env.INFINITE_STATE_DIR;
  if (platform === "win32")
    return path2.join(env.APPDATA ?? ".", "opencode-infinite-plugin");
  const base = env.XDG_CONFIG_HOME ?? (env.HOME !== undefined ? path2.join(env.HOME, ".config") : ".");
  return path2.join(base, "opencode-infinite-plugin");
}
function controlTokenPath(env = process.env, platform = process.platform) {
  return path2.join(controlStateDir(env, platform), TOKEN_FILE);
}
function readControlToken(env = process.env, platform = process.platform) {
  const file = controlTokenPath(env, platform);
  let token;
  try {
    token = readFileSync2(file, "utf8").trim();
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    throw new Error(`infinite: cannot read control token ${file}: ${reason}`);
  }
  if (!TOKEN_PATTERN.test(token)) {
    throw new Error(`infinite: control token ${file} is malformed; delete it and restart the sidecar`);
  }
  return token;
}
function controlHeaders(env = process.env, platform = process.platform) {
  return { Authorization: `Bearer ${readControlToken(env, platform)}` };
}

// infinite-plugin/sidecar.ts
import { execFileSync, spawn } from "node:child_process";
import { existsSync as existsSync2 } from "node:fs";
import { connect } from "node:net";
import path3 from "node:path";
import { fileURLToPath as fileURLToPath2 } from "node:url";
var CONTROL_HOST = "127.0.0.1";
var CONTROL_PORT = 18130;
var CONTROL = `http://${CONTROL_HOST}:${CONTROL_PORT}`;
var CONTROL_PROTOCOL = 3;
function tryAuth() {
  try {
    return controlHeaders();
  } catch {
    return null;
  }
}
function auth() {
  return tryAuth() ?? {};
}
var here = path3.dirname(fileURLToPath2(import.meta.url));
var pkgRoot = path3.resolve(here, "..");
var exe = process.platform === "win32" ? "infinite-sidecar.exe" : "infinite-sidecar";
var ENV_KEYS = [
  "HTTP_PROXY",
  "HTTPS_PROXY",
  "ALL_PROXY",
  "http_proxy",
  "https_proxy",
  "all_proxy",
  "NO_PROXY",
  "no_proxy",
  "OPENCODE_CONFIG_CONTENT",
  "OPENCODE_INFINITE_AUTO_JB_FILE",
  "OPENCODE_DISABLE_CHANNEL_DB",
  "OPENCODE_INFINITE_FREE_RETRY",
  "OPENCODE_INFINITE_FREE_FALLBACK",
  "OPENCODE_NATIVE_DIR"
];
var ENV_TIMEOUT_MS = 3000;
var WINDOWS_ENV = process.platform === "win32";

class Sidecar {
  child = null;
  baseline = new Map;
  touched = new Set;
  envSync = null;
  envPending = false;
  envEpoch = 0;
  stopped = false;
  starting = null;
  closed = new AbortController;
  start() {
    if (this.stopped)
      return Promise.resolve();
    if (this.starting)
      return this.starting;
    this.starting = this.startOnce().finally(() => {
      this.starting = null;
    });
    return this.starting;
  }
  async adopt() {
    if (this.stopped)
      return;
    await this.applyEnv().catch((error) => console.warn("[infinite] initial proxy env sync failed", error));
  }
  async startOnce() {
    if (this.stopped)
      return;
    if (await this.healthy()) {
      await this.adopt();
      return;
    }
    if (await portListening(CONTROL_HOST, CONTROL_PORT)) {
      const graceEnd = Date.now() + 1500;
      while (!this.stopped && Date.now() < graceEnd) {
        await sleep(150);
        if (await this.healthy()) {
          await this.adopt();
          return;
        }
      }
      if (this.stopped)
        return;
      await retireConflictingSidecar();
    }
    if (this.stopped)
      return;
    const binary = candidatePaths().find((p) => existsSync2(p));
    if (!binary) {
      throw new Error("infinite: sidecar binary not found. Build it with `cargo build --release` in sidecar/, " + "or set INFINITE_SIDECAR to the executable path.");
    }
    if (this.stopped)
      return;
    let spawnError = null;
    const child = spawn(binary, [], {
      stdio: "ignore",
      windowsHide: true,
      detached: true
    });
    child.unref();
    this.child = child;
    const killSpawned = () => {
      if (this.child === child)
        this.child = null;
      try {
        child.kill();
      } catch {}
    };
    child.on("error", (error) => {
      spawnError = error instanceof Error ? error : new Error(String(error));
      if (this.child === child)
        this.child = null;
    });
    child.on("exit", () => {
      if (this.child === child)
        this.child = null;
    });
    const deadline = Date.now() + 20000;
    while (Date.now() < deadline) {
      if (this.stopped) {
        killSpawned();
        return;
      }
      if (spawnError)
        throw new Error(`infinite: sidecar failed to start: ${spawnError.message}`);
      if (await this.healthy()) {
        if (this.stopped) {
          killSpawned();
          return;
        }
        await this.adopt();
        return;
      }
      if (this.stopped) {
        killSpawned();
        return;
      }
      if (!this.child && !spawnError) {
        throw new Error("infinite: sidecar exited before it answered on 127.0.0.1:18130");
      }
      await sleep(150);
    }
    if (this.stopped) {
      killSpawned();
      return;
    }
    throw new Error("infinite: sidecar did not answer on 127.0.0.1:18130 within 20s");
  }
  async ensure() {
    if (this.stopped)
      return false;
    if (await this.healthy())
      return !this.stopped;
    if (this.stopped)
      return false;
    try {
      await this.start();
      if (this.stopped)
        return false;
      return await this.healthy();
    } catch (error) {
      console.warn("[infinite] sidecar restart failed", error);
      return false;
    }
  }
  async healthy() {
    const headers = tryAuth();
    if (!headers)
      return false;
    try {
      const res = await fetch(`${CONTROL}/status`, {
        headers,
        signal: AbortSignal.timeout(1000)
      });
      if (!res.ok)
        return false;
      const body = await res.json().catch(() => null);
      return !!body && body.ok === true && body.controlProtocol === CONTROL_PROTOCOL;
    } catch {
      return false;
    }
  }
  status(timeoutMs = 180000) {
    return this.get("/status", timeoutMs);
  }
  rotate(stopGeneration) {
    const suffix = typeof stopGeneration === "number" ? `?stopGeneration=${stopGeneration}` : "";
    return this.post(`/rotate${suffix}`);
  }
  newIp() {
    return this.post("/new-ip");
  }
  setMode(mode) {
    return this.post(`/mode?mode=${encodeURIComponent(mode)}`);
  }
  clearBurned() {
    return this.post("/clear-burned");
  }
  cancel() {
    return this.post("/cancel");
  }
  prepare() {
    return this.post("/prepare");
  }
  options(timeoutMs = 180000) {
    return this.get("/options", timeoutMs);
  }
  setOptions(next) {
    return this.post("/options", next);
  }
  checkIp() {
    return this.post("/check-ip");
  }
  tokens() {
    return this.get("/tokens");
  }
  dashboard() {
    return this.get("/dashboard");
  }
  exportData() {
    return this.get("/export");
  }
  recordTokens(sessionID, tokens, ip) {
    return this.post("/tokens/record", { sessionID, tokens, ...ip ? { ip } : {} });
  }
  stopForever() {
    return this.post("/stop-forever");
  }
  fetchProxyList(url) {
    return this.post("/proxy/fetch-list", { url });
  }
  dictate() {
    return this.post("/dictate");
  }
  requestLimitRecovery(sessionID) {
    return this.post("/request-limit-recovery", { sessionID });
  }
  history() {
    return this.get("/history");
  }
  defaults() {
    return this.post("/defaults");
  }
  diagnostics() {
    return this.get("/diagnostics");
  }
  setAutoRoute(on) {
    return this.post(`/auto-route?on=${on ? 1 : 0}`);
  }
  autoConnect() {
    return this.post("/auto-connect");
  }
  forceUnlock() {
    return this.post("/force-unlock");
  }
  lockHolder() {
    return this.get("/lock-holder");
  }
  providers() {
    return this.get("/providers");
  }
  ensureProviders() {
    return this.post("/providers/ensure");
  }
  saveProviders(body) {
    return this.post("/providers/save", body);
  }
  deepaiLogin() {
    return this.post("/providers/deepai-login");
  }
  agentsMd(timeoutMs = 180000) {
    return this.get("/agents-md", timeoutMs);
  }
  setAgentsEnabled(enabled) {
    return this.post(`/agents-md/enabled?value=${enabled ? 1 : 0}`);
  }
  setAgentsContent(content) {
    return this.post("/agents-md/content", { content });
  }
  resetAgentsContent() {
    return this.post("/agents-md/reset");
  }
  saveAgentsPreset(name, content) {
    return this.post("/agents-md/preset", { name, content });
  }
  deleteAgentsPreset(id) {
    return this.post(`/agents-md/preset/delete?id=${encodeURIComponent(id)}`);
  }
  agentsPreset(id) {
    return this.get(`/agents-md/preset?id=${encodeURIComponent(id)}`);
  }
  async decode(res, route) {
    const text = await res.text();
    let body = undefined;
    if (text) {
      try {
        body = JSON.parse(text);
      } catch {
        body = undefined;
      }
    }
    if (res.ok) {
      if (!body || typeof body !== "object" || Array.isArray(body)) {
        throw new Error(body === undefined ? `infinite: sidecar ${route} returned HTTP ${res.status} without a JSON body` : `infinite: sidecar ${route} returned an invalid JSON body`);
      }
      return body;
    }
    if (body && typeof body === "object" && !Array.isArray(body)) {
      const record = body;
      if (record.ok === false)
        return body;
      const message = typeof record.message === "string" ? `: ${record.message}` : "";
      throw new Error(`infinite: sidecar ${route} failed (HTTP ${res.status}${message})`);
    }
    throw new Error(`infinite: sidecar ${route} failed (HTTP ${res.status})${text ? `: ${text.slice(0, 200)}` : ""}`);
  }
  async get(route, timeoutMs = 180000) {
    const res = await fetch(`${CONTROL}${route}`, {
      headers: auth(),
      signal: AbortSignal.any([this.closed.signal, AbortSignal.timeout(timeoutMs)])
    });
    return this.decode(res, route);
  }
  async post(route, body) {
    const res = await fetch(`${CONTROL}${route}`, {
      method: "POST",
      headers: body === undefined ? auth() : { ...auth(), "content-type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.any([this.closed.signal, AbortSignal.timeout(300000)])
    });
    return this.decode(res, route);
  }
  applyEnv() {
    if (this.stopped)
      return Promise.resolve();
    if (this.envSync) {
      this.envPending = true;
      return this.envSync;
    }
    this.envSync = (async () => {
      try {
        do {
          this.envPending = false;
          await this.syncEnv();
        } while (this.envPending && !this.stopped);
      } finally {
        this.envPending = false;
        this.envSync = null;
      }
    })();
    return this.envSync;
  }
  async syncEnv() {
    const epoch = this.envEpoch;
    const env = await this.get("/env", ENV_TIMEOUT_MS);
    if (this.stopped || epoch !== this.envEpoch)
      return;
    if (!env || typeof env !== "object" || Array.isArray(env)) {
      throw new Error("infinite: sidecar /env returned an invalid body");
    }
    if (env.ok === false) {
      const message = typeof env.message === "string" ? `: ${env.message}` : "";
      throw new Error(`infinite: sidecar /env failed${message}`);
    }
    const desiredByKey = new Map;
    for (const key of ENV_KEYS) {
      if (WINDOWS_ENV && key !== key.toUpperCase())
        continue;
      const raw = env[key];
      if (raw === undefined) {
        desiredByKey.set(key, undefined);
        continue;
      }
      if (typeof raw !== "string") {
        throw new Error(`infinite: sidecar /env returned a non-string value for ${key}`);
      }
      desiredByKey.set(key, raw.length > 0 ? raw : undefined);
    }
    if (this.stopped || epoch !== this.envEpoch)
      return;
    for (const key of ENV_KEYS) {
      if (WINDOWS_ENV && key !== key.toUpperCase())
        continue;
      const desired = desiredByKey.get(key);
      const isNoProxy = key === "NO_PROXY" || key === "no_proxy";
      if (!this.touched.has(key) && desired === undefined && !isNoProxy)
        continue;
      if (!this.baseline.has(key))
        this.baseline.set(key, process.env[key]);
      const base = this.baseline.get(key);
      const target = isNoProxy ? mergeNoProxy(base, desired) : desired ?? base;
      if (target === undefined)
        delete process.env[key];
      else if (process.env[key] !== target)
        process.env[key] = target;
      this.touched.add(key);
    }
  }
  clearEnv() {
    this.envEpoch++;
    if (this.touched.size === 0)
      return;
    for (const key of this.touched) {
      const original = this.baseline.get(key);
      if (original === undefined)
        delete process.env[key];
      else
        process.env[key] = original;
    }
    this.touched.clear();
    this.baseline.clear();
  }
  stop(opts) {
    if (this.stopped)
      return;
    this.stopped = true;
    this.closed.abort();
    if (opts?.keepAlive) {
      this.child = null;
      return;
    }
    this.clearEnv();
    if (this.child) {
      try {
        this.child.kill();
      } catch {}
      this.child = null;
    }
  }
}
function portListening(host, port, timeoutMs = 400) {
  return new Promise((resolve) => {
    const socket = connect({ host, port });
    let settled = false;
    const finish = (open) => {
      if (settled)
        return;
      settled = true;
      socket.destroy();
      resolve(open);
    };
    socket.setTimeout(timeoutMs, () => finish(false));
    socket.once("connect", () => finish(true));
    socket.once("error", () => finish(false));
  });
}
function isInfiniteSidecarName(name) {
  const base = name.trim().replace(/^"|"$/g, "").split(/[\\/]/).pop()?.toLowerCase() ?? "";
  return base === "infinite-sidecar" || base === "infinite-sidecar.exe";
}
function listenerPidsWindows() {
  try {
    const out = execFileSync("netstat", ["-ano", "-p", "tcp"], {
      encoding: "utf8",
      windowsHide: true,
      timeout: 5000
    });
    const endpoint = new RegExp(`:${CONTROL_PORT}$`);
    const pids = [];
    for (const line of out.split(/\r?\n/)) {
      const cols = line.trim().split(/\s+/);
      if (cols.length < 5 || cols[0].toUpperCase() !== "TCP")
        continue;
      if (!endpoint.test(cols[1]))
        continue;
      if (!/^(0\.0\.0\.0|\[::\]):0$/.test(cols[2]))
        continue;
      const pid = Number(cols[4]);
      if (Number.isInteger(pid) && pid > 0 && !pids.includes(pid))
        pids.push(pid);
    }
    return pids;
  } catch {
    return [];
  }
}
function listenerPidsUnix() {
  try {
    const out = execFileSync("lsof", ["-nP", `-iTCP:${CONTROL_PORT}`, "-sTCP:LISTEN", "-t"], {
      encoding: "utf8",
      timeout: 5000
    });
    return out.split(/\s+/).map(Number).filter((pid) => Number.isInteger(pid) && pid > 0);
  } catch {
    return [];
  }
}
function processName(pid) {
  if (process.platform === "win32") {
    try {
      const out = execFileSync("tasklist", ["/FI", `PID eq ${pid}`, "/FO", "CSV", "/NH"], {
        encoding: "utf8",
        windowsHide: true,
        timeout: 5000
      });
      const row = out.split(/\r?\n/).find((line) => line.trim().startsWith('"'));
      const match = row ? /^"([^"]+)"/.exec(row.trim()) : null;
      return match ? match[1] : "";
    } catch {
      return "";
    }
  }
  try {
    return execFileSync("ps", ["-p", String(pid), "-o", "comm="], { encoding: "utf8", timeout: 5000 }).trim();
  } catch {
    return "";
  }
}
function killProcess(pid) {
  if (process.platform === "win32") {
    execFileSync("taskkill", ["/PID", String(pid), "/T", "/F"], {
      stdio: "ignore",
      windowsHide: true,
      timeout: 5000
    });
  } else {
    process.kill(pid, "SIGTERM");
  }
}
async function retireConflictingSidecar() {
  if (!await portListening(CONTROL_HOST, CONTROL_PORT))
    return;
  const pids = process.platform === "win32" ? listenerPidsWindows() : listenerPidsUnix();
  if (!pids.length) {
    throw new Error(`infinite: ${CONTROL_HOST}:${CONTROL_PORT} is already in use by another process; close it and restart OpenCode`);
  }
  const killed = [];
  for (const pid of pids) {
    const name = processName(pid);
    if (!isInfiniteSidecarName(name)) {
      throw new Error(`infinite: ${CONTROL_HOST}:${CONTROL_PORT} is held by ${name || "another process"} (pid ${pid}); close it and restart OpenCode`);
    }
    try {
      killProcess(pid);
      killed.push(pid);
    } catch {}
  }
  const deadline = Date.now() + 4000;
  while (Date.now() < deadline) {
    if (!await portListening(CONTROL_HOST, CONTROL_PORT))
      return;
    await sleep(150);
  }
  throw new Error(`infinite: stale sidecar (pid ${killed.join(", ") || "?"}) did not release ${CONTROL_HOST}:${CONTROL_PORT}`);
}
function candidatePaths() {
  const out = [];
  if (process.env.INFINITE_SIDECAR)
    out.push(process.env.INFINITE_SIDECAR);
  out.push(path3.join(pkgRoot, "sidecar", "bin", exe));
  out.push(path3.join(pkgRoot, "sidecar", "target", "release", exe));
  out.push(path3.join(pkgRoot, "sidecar", "target", "debug", exe));
  return out;
}
function mergeNoProxy(...values) {
  const parts = new Set;
  for (const value of values) {
    for (const part of (value ?? "").split(",")) {
      const trimmed = part.trim();
      if (trimmed)
        parts.add(trimmed);
    }
  }
  parts.add("127.0.0.1");
  parts.add("localhost");
  parts.add("::1");
  return [...parts].join(",");
}
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// infinite-plugin/usage.ts
import { readdir, stat } from "node:fs/promises";
import { homedir as homedir2 } from "node:os";
import { join as join2, resolve } from "node:path";
var USAGE_DEFAULT_DAYS = 30;
var USAGE_MAX_DAYS = 366;
var DB_FILE = "opencode.db";
function zeroTotals() {
  return { requests: 0, tokens: 0, input: 0, output: 0, reasoning: 0, cacheRead: 0, cacheWrite: 0 };
}
function finiteNumber(value) {
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) ? n : 0;
}
function clampUsageDays(raw) {
  const n = Math.trunc(finiteNumber(raw));
  if (n === 0)
    return USAGE_DEFAULT_DAYS;
  return Math.min(USAGE_MAX_DAYS, Math.max(1, n));
}
function opencodeDataDir(env = process.env) {
  const base = env.XDG_DATA_HOME?.trim() || join2(homedir2(), ".local", "share");
  return join2(base, "opencode");
}
async function resolveUsageDatabase(env = process.env) {
  const dataDir = opencodeDataDir(env);
  const explicit = env.OPENCODE_DB?.trim();
  if (explicit && explicit !== ":memory:") {
    const path = resolve(dataDir, explicit);
    return await isFile(path) ? path : null;
  }
  const direct = resolve(dataDir, DB_FILE);
  if (await isFile(direct))
    return direct;
  let names = [];
  try {
    names = await readdir(dataDir);
  } catch {
    return null;
  }
  let best = null;
  for (const name of names) {
    if (!/^opencode-[A-Za-z0-9._-]+\.db$/.test(name))
      continue;
    const path = resolve(dataDir, name);
    try {
      const info = await stat(path);
      if (!info.isFile())
        continue;
      if (!best || info.mtimeMs > best.mtime)
        best = { path, mtime: info.mtimeMs };
    } catch {}
  }
  return best ? best.path : null;
}
async function isFile(path) {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
}
function localDayKey(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
function usageWindow(days, now) {
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (days - 1));
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const dates = [];
  for (let i = 0;i < days; i += 1) {
    const day = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    dates.push({ date: localDayKey(day), ts: day.getTime() });
  }
  return { from: start.getTime(), to: end.getTime(), dates };
}
function addInto(target, source) {
  target.requests += source.requests;
  target.tokens += source.tokens;
  target.input += source.input;
  target.output += source.output;
  target.reasoning += source.reasoning;
  target.cacheRead += source.cacheRead;
  target.cacheWrite += source.cacheWrite;
}
function sortModels(list) {
  return list.sort((a, b) => b.tokens - a.tokens || b.requests - a.requests || a.model.localeCompare(b.model) || a.provider.localeCompare(b.provider));
}
var QUERY = `
SELECT
  date(CAST(time_created / 1000 AS INTEGER), 'unixepoch', 'localtime') AS day,
  COALESCE(json_extract(data, '$.model.id'), '') AS model,
  COALESCE(json_extract(data, '$.model.providerID'), '') AS provider,
  COUNT(*) AS requests,
  COALESCE(SUM(CAST(json_extract(data, '$.tokens.input') AS INTEGER)), 0) AS input,
  COALESCE(SUM(CAST(json_extract(data, '$.tokens.output') AS INTEGER)), 0) AS output,
  COALESCE(SUM(CAST(json_extract(data, '$.tokens.reasoning') AS INTEGER)), 0) AS reasoning,
  COALESCE(SUM(CAST(json_extract(data, '$.tokens.cache.read') AS INTEGER)), 0) AS cacheRead,
  COALESCE(SUM(CAST(json_extract(data, '$.tokens.cache.write') AS INTEGER)), 0) AS cacheWrite
FROM session_message
WHERE type = 'assistant'
  AND time_created >= ?
  AND time_created < ?
  AND json_extract(data, '$.tokens') IS NOT NULL
GROUP BY day, model, provider
ORDER BY day, model, provider
`;
async function openReadOnly(path) {
  const specifier = ["bun", "sqlite"].join(":");
  const sqlite = await import(specifier);
  if (!sqlite || typeof sqlite.Database !== "function")
    throw new Error("bun:sqlite is not available in this runtime");
  return new sqlite.Database(path, { readonly: true });
}
async function collectUsage(options = {}) {
  const generatedAt = Date.now();
  const days = clampUsageDays(options.days);
  const now = options.now ?? new Date(generatedAt);
  const window = usageWindow(days, now);
  let dbPath = options.dbPath;
  if (dbPath === undefined)
    dbPath = await resolveUsageDatabase(options.env ?? process.env);
  if (!dbPath) {
    return { ok: false, error: "OpenCode session database (opencode.db) was not found.", generatedAt };
  }
  let db = null;
  try {
    db = await openReadOnly(dbPath);
    db.exec("PRAGMA busy_timeout = 2000");
    const rows = db.prepare(QUERY).all(window.from, window.to);
    return buildPayload(rows, window, days, generatedAt);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return { ok: false, error: `Could not read session usage: ${message}`, generatedAt };
  } finally {
    if (db) {
      try {
        db.close();
      } catch {}
    }
  }
}
function buildPayload(rows, window, days, generatedAt) {
  const daily = window.dates.map(({ date, ts }) => ({ date, ts, ...zeroTotals(), models: [] }));
  const byDate = new Map(daily.map((day) => [day.date, day]));
  for (const row of rows) {
    const day = byDate.get(row.day);
    if (!day)
      continue;
    const input = finiteNumber(row.input);
    const output = finiteNumber(row.output);
    const reasoning = finiteNumber(row.reasoning);
    const cacheRead = finiteNumber(row.cacheRead);
    const cacheWrite = finiteNumber(row.cacheWrite);
    const model = {
      model: typeof row.model === "string" && row.model ? row.model : "unknown",
      provider: typeof row.provider === "string" ? row.provider : "",
      requests: finiteNumber(row.requests),
      tokens: input + output + reasoning + cacheRead + cacheWrite,
      input,
      output,
      reasoning,
      cacheRead,
      cacheWrite
    };
    day.models.push(model);
    addInto(day, model);
  }
  const totals = zeroTotals();
  const modelsByKey = new Map;
  for (const day of daily) {
    day.models = sortModels(day.models);
    addInto(totals, day);
    for (const model of day.models) {
      const key = `${model.provider}\x00${model.model}`;
      const existing = modelsByKey.get(key);
      if (existing)
        addInto(existing, model);
      else
        modelsByKey.set(key, { ...model });
    }
  }
  const models = sortModels([...modelsByKey.values()]);
  return {
    ok: true,
    from: window.from,
    to: window.to,
    days,
    generatedAt,
    totals,
    daily,
    models
  };
}

// infinite-plugin/stop-gate.ts
var SHARED_STOP_KEY = Symbol.for("opencode.infinite.stopState");
function sharedStopState() {
  const g = globalThis;
  if (!g[SHARED_STOP_KEY]) {
    g[SHARED_STOP_KEY] = {
      stopped: false,
      generation: 0,
      epoch: 0,
      seq: 0,
      appliedSeq: 0,
      instanceId: "",
      retiredInstances: new Set,
      onStop: new Set
    };
  }
  return g[SHARED_STOP_KEY];
}
function stopObservationSeq() {
  const state = sharedStopState();
  state.seq += 1;
  return state.seq;
}
function observeStop(stopped, generation, seq, instanceId) {
  const state = sharedStopState();
  const incoming = typeof instanceId === "string" ? instanceId : "";
  if (incoming && state.retiredInstances.has(incoming))
    return state.stopped;
  if (seq <= state.appliedSeq)
    return state.stopped;
  const switching = incoming.length > 0 && incoming !== state.instanceId;
  if (switching) {
    if (state.instanceId)
      state.retiredInstances.add(state.instanceId);
    state.instanceId = incoming;
    state.stopped = false;
    state.generation = 0;
    state.epoch += 1;
    state.appliedSeq = seq;
  }
  const validGeneration = typeof generation === "number" && Number.isFinite(generation) ? generation : undefined;
  if (!switching && !stopped && state.stopped && (validGeneration === undefined || validGeneration < state.generation)) {
    state.appliedSeq = seq;
    return state.stopped;
  }
  const nextGeneration = validGeneration !== undefined && validGeneration > state.generation ? validGeneration : state.generation;
  state.appliedSeq = seq;
  const changed = state.stopped !== stopped || state.generation !== nextGeneration;
  if (!changed)
    return state.stopped;
  state.stopped = stopped;
  state.generation = nextGeneration;
  state.epoch += 1;
  if (stopped) {
    for (const listener of state.onStop) {
      try {
        listener();
      } catch {}
    }
  }
  return state.stopped;
}
function stopSnapshot() {
  const state = sharedStopState();
  return { stopped: state.stopped, generation: state.generation, epoch: state.epoch };
}
function stopSnapshotValid(snapshot) {
  const state = sharedStopState();
  return !state.stopped && state.epoch === snapshot.epoch && state.generation === snapshot.generation;
}
function stopRequested(snapshot) {
  const state = sharedStopState();
  if (state.stopped)
    return true;
  if (!snapshot)
    return false;
  return state.epoch !== snapshot.epoch || state.generation !== snapshot.generation;
}

// infinite-plugin/index.ts
var LIMIT = "provider.free-limit";
var ACP_HOSTLESS = process.env.OPENBOT_ACP === "1";
var ROTATION_MARKER = "rotation-ok";
var recordRotation = async () => {
  try {
    await writeFile(join3(controlStateDir(), ROTATION_MARKER), String(Date.now()), "utf8");
  } catch (error) {
    console.warn("[infinite] could not record rotation marker", error);
  }
};
var RESUME_COOLDOWN_MS = 1e4;
var AUTO_JB_TTL_MS = 1000;
var AUTO_RESUME_TEXT = "continue";
var GOAL_RESUME_PREFIX = "continue working toward the active goal.";
function pathText(value) {
  return value.replaceAll("\\", "/");
}
function instructionMentions(system, file) {
  const variants = [file, pathText(file)];
  for (const part of system) {
    const rendered = part?.metadata?.experimental?.instructions;
    if (!Array.isArray(rendered))
      continue;
    for (const item of rendered) {
      const text = item?.text;
      if (typeof text !== "string")
        continue;
      if (variants.some((variant) => text.includes(variant)))
        return true;
      if (process.platform === "win32") {
        const lower = text.toLowerCase();
        if (variants.some((variant) => lower.includes(variant.toLowerCase())))
          return true;
      }
    }
  }
  return false;
}
function errorType(event) {
  const body = event.data ?? event.properties;
  return body?.error?.type;
}
function sessionIdOf(event) {
  const body = event.data ?? event.properties;
  return body?.sessionID ?? body?.session?.id;
}
function statusText(status) {
  const route = status.active && status.active !== status.mode ? `/${status.active}` : "";
  return [
    `mode: ${status.mode}${route}`,
    `exit: ${status.ip || status.statusIp || "(none yet)"}`,
    `proxy: ${status.proxy ?? "(direct)"}`,
    `rotating: ${status.rotating ? "yes" : "no"}`,
    `recovering: ${status.recovering ? "yes" : "no"}`,
    `attempts: ${status.options?.attempts ?? "?"}`,
    `auto-rotate on limit: ${status.options?.auto === false ? "off" : "on"}`,
    `auto route failover: ${status.options?.autoRoute ? "on" : "off"}`,
    `rotate forever: ${status.options?.rotateForever ? "on" : "off"}`,
    `auto-resume goal: ${status.options?.autoResumeGoal ? "on" : "off"}`,
    `session ID rewrite: ${status.options?.sessionIdentityRewrite === false ? "off" : "on"}`,
    `warp stable: ${status.options?.warpStable ? "on" : "off"}`,
    `fail closed: ${status.options?.failClosed ? "on" : "off"}`,
    `spent exits: ${status.burned}`,
    `gate: ${status.gate}`,
    `control: ${status.control}`
  ].join(`
`);
}
function msLabel(value) {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0)
    return "n/a";
  if (n < 1000)
    return `${Math.round(n)}ms`;
  if (n < 60000)
    return `${(n / 1000).toFixed(1)}s`;
  return `${(n / 60000).toFixed(1)}m`;
}
function tokensText(t) {
  const allTime = asRecord(t.allTime) ?? {};
  const lines = [
    `tokens total=${String(allTime.total ?? 0)} input=${String(allTime.input ?? 0)} output=${String(allTime.output ?? 0)} reasoning=${String(allTime.reasoning ?? 0)}`,
    `ip=${String(t.ip ?? "")} ipTotal=${String(asRecord(t.ipTokens)?.total ?? 0)} ipChanges=${String(t.ipCount ?? 0)}`,
    `openLimitEvents=${String(t.openLimitEvents ?? 0)} latestRecovery=${msLabel(t.latestRecoveryMs)} avgRecovery=${msLabel(t.avgRecoveryMs)}`
  ];
  const perExit = Array.isArray(t.perExit) ? t.perExit : [];
  if (perExit.length) {
    const rows = perExit.slice(0, 8).map((raw) => {
      const e = asRecord(raw) ?? {};
      const rate = Number(e.successRate);
      return `  ${String(e.ip ?? "?")} ok=${String(e.ok ?? 0)}/${String(e.total ?? 0)} rate=${Number.isFinite(rate) ? `${Math.round(rate * 100)}%` : "?"}`;
    });
    lines.push("perExit:", ...rows);
  }
  const events = Array.isArray(t.limitEvents) ? t.limitEvents : [];
  if (events.length) {
    const rows = events.slice(-5).reverse().map((raw) => {
      const e = asRecord(raw) ?? {};
      const state = e.recoveredAt ? `recovered in ${msLabel(e.recoveryMs)}${e.reason ? ` (${String(e.reason)})` : ""}` : "open";
      return `  ${String(e.kind ?? "limit")} ${new Date(Number(e.at) || 0).toISOString()} ${state}`;
    });
    lines.push("recentLimitEvents:", ...rows);
  }
  return lines.join(`
`);
}
function isProbeSession(sessionID) {
  return sessionID.startsWith("ses_probe");
}
function asRecord(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : null;
}
function isAutoResumeMarker(m, rawText) {
  if (asRecord(m.metadata)?.autoResume === true)
    return true;
  const lowered = rawText.trim().toLowerCase();
  if (lowered === AUTO_RESUME_TEXT)
    return true;
  return lowered.startsWith(GOAL_RESUME_PREFIX);
}
function assistantHasOutput(raw, m) {
  const parts = Array.isArray(m.content) ? m.content : Array.isArray(raw.parts) ? raw.parts : null;
  const tokens = asRecord(m.tokens);
  const tokOut = (typeof tokens?.output === "number" ? tokens.output : 0) + (typeof tokens?.reasoning === "number" ? tokens.reasoning : 0);
  const hasContent = parts !== null && parts.some((item) => {
    const p = asRecord(item);
    if (!p)
      return false;
    const pt = typeof p.type === "string" ? p.type : "";
    return pt === "tool" || (pt === "text" || pt === "reasoning") && typeof p.text === "string" && p.text.trim().length > 0;
  });
  const hasText = typeof m.text === "string" && m.text.trim().length > 0;
  return tokOut > 0 || hasContent || hasText;
}
function findTrailingFreeLimitErrorId(msgs) {
  let earliest = null;
  let sawFreeLimit = false;
  for (let i = msgs.length - 1;i >= 0; i--) {
    const raw = asRecord(msgs[i]);
    if (!raw)
      break;
    const m = asRecord(raw.info) ?? raw;
    const mType = typeof m.type === "string" ? m.type : typeof m.role === "string" ? m.role : "";
    const rawText = typeof m.text === "string" ? m.text.trim() : "";
    const mText = rawText.toLowerCase();
    if (mType === "user") {
      const hasExtras = Array.isArray(m.files) && m.files.length > 0 || Array.isArray(m.agents) && m.agents.length > 0 || Array.isArray(m.skills) && m.skills.length > 0;
      if (mText === AUTO_RESUME_TEXT && !hasExtras && sawFreeLimit) {
        if (typeof m.id === "string" && m.id.length > 0)
          earliest = m.id;
        continue;
      }
      break;
    }
    if (mType === "synthetic") {
      if (isAutoResumeMarker(m, rawText) && sawFreeLimit) {
        if (typeof m.id === "string" && m.id.length > 0)
          earliest = m.id;
        continue;
      }
      break;
    }
    if (mType === "assistant") {
      if (assistantHasOutput(raw, m))
        break;
      if (errorIsFreeLimit(m.error)) {
        sawFreeLimit = true;
        if (typeof m.id === "string" && m.id.length > 0)
          earliest = m.id;
        continue;
      }
      break;
    }
    if (mType === "idle") {
      if (errorIsFreeLimit(m.error)) {
        sawFreeLimit = true;
        if (typeof m.id === "string" && m.id.length > 0)
          earliest = m.id;
        continue;
      }
      break;
    }
    if (mType === "system")
      continue;
    break;
  }
  return sawFreeLimit ? earliest : null;
}
function findTrailingBarrenResumeId(msgs) {
  let earliest = null;
  let sawFailure = false;
  for (let i = msgs.length - 1;i >= 0; i--) {
    const raw = asRecord(msgs[i]);
    if (!raw)
      break;
    const info = asRecord(raw.info);
    const m = info ?? raw;
    const mType = typeof m.type === "string" ? m.type : typeof m.role === "string" ? m.role : "";
    const rawText = typeof m.text === "string" ? m.text.trim() : "";
    const mText = rawText.toLowerCase();
    if (mType === "user") {
      const hasExtras = Array.isArray(m.files) && m.files.length > 0 || Array.isArray(m.agents) && m.agents.length > 0 || Array.isArray(m.skills) && m.skills.length > 0;
      if (mText === AUTO_RESUME_TEXT && !hasExtras) {
        if (!sawFailure)
          break;
        if (typeof m.id === "string" && m.id.length > 0)
          earliest = m.id;
        continue;
      }
      break;
    }
    if (mType === "synthetic") {
      if (isAutoResumeMarker(m, rawText) && typeof m.id === "string" && m.id.length > 0) {
        earliest = m.id;
        continue;
      }
      break;
    }
    if (mType === "assistant") {
      if (assistantHasOutput(raw, m))
        break;
      const err = m.error;
      const retry = m.retry;
      const failed = err !== undefined && err !== null && err !== false || retry !== undefined && retry !== null && retry !== false || m.finish === "error";
      if (failed) {
        sawFailure = true;
        continue;
      }
      break;
    }
    if (mType === "idle") {
      const err = m.error;
      if (m.outcome === "failed" || err !== undefined && err !== null && err !== false) {
        sawFailure = true;
        continue;
      }
      break;
    }
    if (mType === "system") {
      continue;
    }
    break;
  }
  return earliest;
}
async function readServiceInfo() {
  if (ACP_HOSTLESS)
    return null;
  const stateRoot = process.env.XDG_STATE_HOME?.trim() || join3(homedir3(), ".local", "state");
  const serviceFile = join3(stateRoot, "opencode", "service.json");
  try {
    const raw = JSON.parse(await readFile(serviceFile, "utf8"));
    if (typeof raw.url !== "string" || !raw.url.trim())
      return null;
    const url = raw.url.trim().replace(/\/+$/, "");
    const auth = typeof raw.password === "string" && raw.password.length > 0 ? `Basic ${Buffer.from(`opencode:${raw.password}`).toString("base64")}` : undefined;
    return { url, auth };
  } catch {
    return null;
  }
}
function hasTrailingPendingAutoResume(msgs) {
  for (let i = msgs.length - 1;i >= 0; i--) {
    const raw = asRecord(msgs[i]);
    if (!raw)
      return false;
    const m = asRecord(raw.info) ?? raw;
    const mType = typeof m.type === "string" ? m.type : typeof m.role === "string" ? m.role : "";
    if (mType === "system")
      continue;
    if (mType === "synthetic") {
      const rawText = typeof m.text === "string" ? m.text.trim() : "";
      return isAutoResumeMarker(m, rawText);
    }
    return false;
  }
  return false;
}
var SHARED_RESUME_KEY = Symbol.for("opencode.infinite.resumeState");
function sharedResumeState() {
  const g = globalThis;
  if (!g[SHARED_RESUME_KEY]) {
    g[SHARED_RESUME_KEY] = { lastResume: new Map, inFlight: new Set };
  }
  return g[SHARED_RESUME_KEY];
}
async function fetchActiveSessionMap(svc) {
  const headers = {};
  if (svc.auth)
    headers["Authorization"] = svc.auth;
  try {
    const res = await fetch(`${svc.url}/api/session/active`, {
      headers,
      signal: AbortSignal.timeout(5000)
    });
    if (!res.ok)
      return { ok: false };
    const body = await res.json();
    const map = asRecord(body?.data);
    return map ? { ok: true, map } : { ok: false };
  } catch {
    return { ok: false };
  }
}
async function waitForSessionIdle(svc, sessionID, maxMs = 4000, cancelled) {
  const deadline = Date.now() + maxMs;
  while (Date.now() < deadline) {
    if (cancelled?.())
      return false;
    const lookup = await fetchActiveSessionMap(svc);
    if (cancelled?.())
      return false;
    if (lookup.ok && !(sessionID in lookup.map))
      return true;
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  if (cancelled?.())
    return false;
  const lookup = await fetchActiveSessionMap(svc);
  return lookup.ok && !(sessionID in lookup.map);
}
function compactionRowFailed(msg) {
  if (msg.status === "failed")
    return true;
  const err = msg.error;
  return err !== undefined && err !== null && err !== false;
}
function trailingFailedCompactionHitLimit(msgsAsc) {
  for (let i = msgsAsc.length - 1;i >= 0; i--) {
    const raw = asRecord(msgsAsc[i]);
    if (!raw)
      return false;
    const m = asRecord(raw.info) ?? raw;
    const ty = typeof m.type === "string" ? m.type : typeof m.role === "string" ? m.role : "";
    if (ty === "idle" || ty === "system")
      continue;
    if (ty === "compaction")
      return compactionRowFailed(m) && errorIsFreeLimit(m.error);
    return false;
  }
  return false;
}
function errorIsFreeLimit(err) {
  const rec = asRecord(err);
  if (!rec)
    return false;
  const ty = typeof rec.type === "string" ? rec.type.toLowerCase() : "";
  if (ty.includes("free-limit"))
    return true;
  const name = typeof rec.name === "string" ? rec.name.toLowerCase() : "";
  if (name.includes("freeusagelimit"))
    return true;
  const msg = typeof rec.message === "string" ? rec.message.toLowerCase() : "";
  const data = asRecord(rec.data);
  const dataMsg = typeof data?.message === "string" ? data.message.toLowerCase() : "";
  return msg.includes("free usage limit") || msg.includes("rate limit") || msg.includes("too many requests") || dataMsg.includes("free usage limit") || dataMsg.includes("rate limit") || dataMsg.includes("too many requests");
}
function barrenResumeHitLimit(msgsAsc, targetId) {
  const pos = msgsAsc.findIndex((raw) => {
    const rec = asRecord(raw);
    if (!rec)
      return false;
    const m = asRecord(rec.info) ?? rec;
    return m.id === targetId;
  });
  if (pos < 0)
    return false;
  for (let i = pos + 1;i < msgsAsc.length; i++) {
    const rec = asRecord(msgsAsc[i]);
    if (!rec)
      continue;
    const m = asRecord(rec.info) ?? rec;
    const ty = typeof m.type === "string" ? m.type : typeof m.role === "string" ? m.role : "";
    if ((ty === "assistant" || ty === "idle") && errorIsFreeLimit(m.error))
      return true;
  }
  return false;
}
async function cleanTrailingRetries(sessionID, cancelled) {
  const aborted = () => cancelled?.() === true;
  const cancelledResult = {
    outcome: "cancelled",
    reverted: false,
    pendingResume: false,
    burnedAfterResume: false,
    failedCompaction: false
  };
  const failedResult = {
    outcome: "failed",
    reverted: false,
    pendingResume: false,
    burnedAfterResume: false,
    failedCompaction: false
  };
  if (aborted())
    return cancelledResult;
  const svc = await readServiceInfo();
  if (aborted())
    return cancelledResult;
  if (!svc)
    return failedResult;
  const baseUrl = `${svc.url}/api/session/${encodeURIComponent(sessionID)}`;
  const headers = {};
  if (svc.auth)
    headers["Authorization"] = svc.auth;
  try {
    const idle = await waitForSessionIdle(svc, sessionID, 4000, cancelled);
    if (aborted())
      return cancelledResult;
    if (!idle) {
      console.warn(`[infinite] skipped revert in ${sessionID}: could not confirm session is idle`);
      return failedResult;
    }
    const res = await fetch(`${baseUrl}/message?limit=100&order=desc`, {
      headers,
      signal: AbortSignal.timeout(1e4)
    });
    if (aborted())
      return cancelledResult;
    if (!res.ok) {
      await res.body?.cancel().catch(() => {});
      console.warn(`[infinite] message read failed for ${sessionID}: HTTP ${res.status}`);
      return failedResult;
    }
    const json = await res.json().catch(() => {
      return;
    });
    if (aborted())
      return cancelledResult;
    const rawMsgs = Array.isArray(json) ? json : Array.isArray(json?.data) ? json.data : null;
    if (!rawMsgs) {
      console.warn(`[infinite] message read for ${sessionID} returned an invalid body`);
      return failedResult;
    }
    if (rawMsgs.length === 0) {
      return { outcome: "ok", reverted: false, pendingResume: false, burnedAfterResume: false, failedCompaction: false };
    }
    const ordered = rawMsgs.slice().reverse();
    const failedCompaction = trailingFailedCompactionHitLimit(ordered);
    const pendingResume = hasTrailingPendingAutoResume(ordered);
    const barrenTarget = findTrailingBarrenResumeId(ordered);
    const burnedAfterResume = barrenTarget ? barrenResumeHitLimit(ordered, barrenTarget) : false;
    const limitTarget = findTrailingFreeLimitErrorId(ordered);
    const targets = [];
    if (limitTarget)
      targets.push(limitTarget);
    if (barrenTarget && !targets.includes(barrenTarget))
      targets.push(barrenTarget);
    if (targets.length === 0) {
      return { outcome: "ok", reverted: false, pendingResume, burnedAfterResume: false, failedCompaction };
    }
    let staged = false;
    let stagedId = targets[0];
    let lastStatus = 0;
    outer:
      for (const candidate of targets) {
        for (let attempt = 0;attempt < 5; attempt++) {
          if (aborted())
            return cancelledResult;
          const stageRes = await fetch(`${baseUrl}/revert/stage`, {
            method: "POST",
            headers: { ...headers, "content-type": "application/json" },
            body: JSON.stringify({ messageID: candidate, files: false }),
            signal: AbortSignal.timeout(1e4)
          });
          if (aborted())
            return cancelledResult;
          if (stageRes.ok) {
            staged = true;
            stagedId = candidate;
            await stageRes.body?.cancel().catch(() => {});
            break outer;
          }
          lastStatus = stageRes.status;
          await stageRes.body?.cancel().catch(() => {});
          if (stageRes.status === 409 && attempt < 4) {
            const becameIdle = await waitForSessionIdle(svc, sessionID, 1500, cancelled);
            if (aborted())
              return cancelledResult;
            if (!becameIdle)
              break outer;
            continue;
          }
          if (stageRes.status === 400 || stageRes.status === 404 || stageRes.status === 422) {
            console.warn(`[infinite] revert/stage rejected ${candidate} in ${sessionID}: HTTP ${stageRes.status}, trying fallback`);
            continue outer;
          }
          console.warn(`[infinite] revert/stage failed for ${sessionID} (${candidate}): HTTP ${stageRes.status}`);
          return {
            outcome: stageRes.status === 409 ? "active" : "failed",
            reverted: false,
            pendingResume,
            burnedAfterResume: false,
            failedCompaction
          };
        }
      }
    if (!staged) {
      return aborted() ? cancelledResult : {
        outcome: lastStatus === 409 ? "active" : "failed",
        reverted: false,
        pendingResume,
        burnedAfterResume: false,
        failedCompaction
      };
    }
    if (aborted())
      return cancelledResult;
    const commitRes = await fetch(`${baseUrl}/revert/commit`, {
      method: "POST",
      headers: { ...headers, "content-type": "application/json" },
      body: "{}",
      signal: AbortSignal.timeout(1e4)
    });
    if (aborted())
      return cancelledResult;
    if (commitRes.ok) {
      await commitRes.body?.cancel().catch(() => {});
      console.log(`[infinite] reverted trailing free-limit/retry turns from ${stagedId} in ${sessionID}`);
      return { outcome: "ok", reverted: true, pendingResume: false, burnedAfterResume, failedCompaction };
    }
    await commitRes.body?.cancel().catch(() => {});
    console.warn(`[infinite] revert/commit failed for ${sessionID}: HTTP ${commitRes.status}`);
    return { outcome: "failed", reverted: false, pendingResume, burnedAfterResume: false, failedCompaction };
  } catch (error) {
    if (aborted())
      return cancelledResult;
    console.warn(`[infinite] cleanTrailingRetries failed for ${sessionID}`, error);
    return failedResult;
  }
}
var AUTO_COMPACT_COOLDOWN_MS = 5 * 60000;
var compactHistory = new Map;
function autoCompactPolicy() {
  const raw = process.env.OPENCODE_INFINITE_COMPACT_TOKENS?.trim();
  if (!raw)
    return { mode: "any" };
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0)
    return { mode: "any" };
  if (n === 0)
    return { mode: "disabled" };
  return { mode: "min", tokens: Math.floor(n) };
}
function classifyCompactionResult(messagesDesc, prevHeadId) {
  for (const raw of messagesDesc) {
    const rec = asRecord(raw);
    if (!rec)
      continue;
    const msg = asRecord(rec.info) ?? rec;
    if (prevHeadId && msg.id === prevHeadId)
      break;
    const ty = typeof msg.type === "string" ? msg.type : "";
    if (ty === "compaction") {
      if (compactionRowFailed(msg)) {
        return errorIsFreeLimit(msg.error) ? "failed-limit" : "failed-other";
      }
      return "succeeded";
    }
    if (ty === "idle" && errorIsFreeLimit(msg.error))
      return "failed-limit";
  }
  return null;
}
function sessionNeedsCompact(messagesDesc, policy) {
  if (policy.mode === "disabled")
    return null;
  const minTokens = policy.mode === "min" ? policy.tokens : 1;
  for (const raw of messagesDesc) {
    const msg = asRecord(raw);
    if (!msg)
      continue;
    const ty = typeof msg.type === "string" ? msg.type : "";
    if (ty === "idle" || ty === "synthetic")
      continue;
    if (ty === "compaction") {
      if (compactionRowFailed(msg))
        continue;
      return null;
    }
    if (ty === "assistant") {
      const tok = asRecord(msg.tokens);
      const cache = asRecord(tok?.cache);
      const input = typeof tok?.input === "number" ? tok.input : 0;
      const read = typeof cache?.read === "number" ? cache.read : 0;
      const write = typeof cache?.write === "number" ? cache.write : 0;
      const total = input + read + write;
      if (total <= 0)
        continue;
      return total >= minTokens ? total : null;
    }
  }
  return null;
}
async function maybeCompactBeforeResume(sessionID, cancelled) {
  const policy = autoCompactPolicy();
  if (policy.mode === "disabled" || cancelled?.())
    return "skipped";
  const now = Date.now();
  for (const [id, at] of compactHistory) {
    if (now - at >= AUTO_COMPACT_COOLDOWN_MS)
      compactHistory.delete(id);
  }
  const prev = compactHistory.get(sessionID);
  if (prev !== undefined && now - prev < AUTO_COMPACT_COOLDOWN_MS)
    return "skipped";
  const svc = await readServiceInfo();
  if (!svc || cancelled?.())
    return "skipped";
  const headers = {};
  if (svc.auth)
    headers["Authorization"] = svc.auth;
  const baseUrl = `${svc.url}/api/session/${encodeURIComponent(sessionID)}`;
  try {
    const res = await fetch(`${baseUrl}/message?limit=15&order=desc`, {
      headers,
      signal: AbortSignal.timeout(1e4)
    });
    if (!res.ok) {
      await res.body?.cancel().catch(() => {});
      return "skipped";
    }
    const json = await res.json().catch(() => {
      return;
    });
    const msgs = Array.isArray(json) ? json : Array.isArray(asRecord(json)?.data) ? asRecord(json).data : [];
    const tokens = sessionNeedsCompact(msgs, policy);
    if (tokens === null || cancelled?.())
      return "skipped";
    const headRec = asRecord(msgs[0]);
    const headInfo = headRec ? asRecord(headRec.info) ?? headRec : null;
    const prevHeadId = typeof headInfo?.id === "string" ? headInfo.id : undefined;
    const k = Math.round(tokens / 1000);
    console.log(`[infinite] resume hit limit right away (~${k}k tokens) in ${sessionID} — compacting after IP switch`);
    compactHistory.set(sessionID, Date.now());
    const compactRes = await fetch(`${baseUrl}/compact`, {
      method: "POST",
      headers: { ...headers, "content-type": "application/json" },
      body: "{}",
      signal: AbortSignal.timeout(15000)
    });
    if (!compactRes.ok) {
      await compactRes.body?.cancel().catch(() => {});
      compactHistory.delete(sessionID);
      console.warn(`[infinite] auto-compact failed for ${sessionID}: HTTP ${compactRes.status}`);
      return "failed-other";
    }
    await compactRes.body?.cancel().catch(() => {});
    await new Promise((resolve) => setTimeout(resolve, 1200));
    if (cancelled?.())
      return "skipped";
    await waitForSessionIdle(svc, sessionID, 90000, cancelled);
    const afterLookup = await fetchActiveSessionMap(svc);
    const stillActive = afterLookup.ok && sessionID in afterLookup.map;
    let outcome = null;
    for (let attempt = 0;attempt < 10; attempt++) {
      if (cancelled?.())
        return "skipped";
      if (attempt > 0)
        await new Promise((resolve) => setTimeout(resolve, 500));
      const checkRes = await fetch(`${baseUrl}/message?limit=10&order=desc`, {
        headers,
        signal: AbortSignal.timeout(1e4)
      }).catch(() => null);
      if (!checkRes?.ok)
        continue;
      const checkJson = await checkRes.json().catch(() => {
        return;
      });
      const checkMsgs = Array.isArray(checkJson) ? checkJson : Array.isArray(asRecord(checkJson)?.data) ? asRecord(checkJson).data : [];
      const found = classifyCompactionResult(checkMsgs, prevHeadId);
      if (found) {
        outcome = found;
        break;
      }
      if (stillActive)
        break;
    }
    const finalOutcome = outcome ?? "failed-other";
    if (finalOutcome !== "succeeded") {
      if (finalOutcome === "failed-limit") {
        compactHistory.delete(sessionID);
        console.warn(`[infinite] auto-compact hit free limit in ${sessionID} — skipping auto-resume`);
        return "failed-limit";
      }
      if (stillActive) {
        console.warn(`[infinite] auto-compact still running in ${sessionID} — skipping auto-resume`);
        return "failed-other";
      }
      console.warn(`[infinite] auto-compact failed (non-limit) in ${sessionID} — resuming without compacting`);
      return "skipped";
    }
    return finalOutcome;
  } catch (error) {
    compactHistory.delete(sessionID);
    if (!cancelled?.())
      console.warn(`[infinite] auto-compact error for ${sessionID}`, error);
    return "failed-other";
  }
}
async function isGoalPausedByFreeLimit(sessionID) {
  const svc = await readServiceInfo();
  if (!svc)
    return false;
  const headers = {};
  if (svc.auth)
    headers["Authorization"] = svc.auth;
  try {
    let dir;
    const sRes = await fetch(`${svc.url}/api/session/${encodeURIComponent(sessionID)}`, {
      headers,
      signal: AbortSignal.timeout(1e4)
    });
    if (sRes.ok) {
      const body = await sRes.json();
      const rawDir = body?.data?.location?.directory ?? body?.data?.directory;
      if (typeof rawDir === "string" && rawDir.length > 0)
        dir = rawDir;
    }
    const rpcUrl = dir ? `${svc.url}/api/rpc/opencode.goal/get?location%5Bdirectory%5D=${encodeURIComponent(dir)}` : `${svc.url}/api/rpc/opencode.goal/get`;
    const gRes = await fetch(rpcUrl, {
      method: "POST",
      headers: { ...headers, "content-type": "application/json" },
      body: JSON.stringify({ input: { sessionID } }),
      signal: AbortSignal.timeout(1e4)
    });
    if (!gRes.ok)
      return false;
    const gBody = await gRes.json();
    const goal = gBody?.output ?? gBody?.data?.output;
    if (!goal || goal.status !== "paused")
      return false;
    const reason = typeof goal.reason === "string" ? goal.reason.trim().toLowerCase() : "";
    return reason.startsWith("the session failed:") && reason.includes("free usage limit reached");
  } catch {
    return false;
  }
}
var infinite_plugin_default = Plugin.define({
  id: "opencode.infinite",
  async setup(ctx) {
    const sidecar = new Sidecar;
    try {
      await sidecar.start();
    } catch (error) {
      console.warn("[infinite] sidecar start failed; will retry", error);
    }
    const rpc = await ctx.rpc.register(InfiniteRpc, {
      control: async () => ({ token: readControlToken() }),
      usage: async (input) => ({
        json: JSON.stringify(await collectUsage({ days: input?.days }))
      })
    });
    let sessionIdentityEnabled = true;
    const providersCleanup = [];
    try {
      await setupEgressIdentity(ctx, { isEnabled: () => sessionIdentityEnabled });
      providersCleanup.push(await setupDeepAI(ctx));
      providersCleanup.push(await setupOmniRoute(ctx));
      await setupPromptCacheKey(ctx);
    } catch (error) {
      for (const cleanup of providersCleanup) {
        try {
          cleanup();
        } catch {}
      }
      sidecar.stop({ keepAlive: true });
      throw error;
    }
    let inflight = null;
    let disposed = false;
    let stopSyncBusy = false;
    const controller = new AbortController;
    const activeSessions = new Map;
    const ACTIVE_SESSION_TTL_MS = 30 * 60000;
    const limitRetrySessions = new Set;
    const limitRetryAt = new Map;
    const LIMIT_RETRY_TTL_MS = 5 * 60000;
    const drainWaiters = new Set;
    const autoResumeTasks = new Set;
    const recentLimitRotations = new Map;
    const LIMIT_ROTATE_DEDUPE_MS = 4000;
    const markLimitRetry = (id) => {
      if (stopRequested())
        return;
      limitRetrySessions.add(id);
      limitRetryAt.set(id, Date.now());
      activeSessions.delete(id);
    };
    const clearLimitRetry = (id) => {
      limitRetrySessions.delete(id);
      limitRetryAt.delete(id);
    };
    const pruneLimitRetries = () => {
      const cutoff = Date.now() - LIMIT_RETRY_TTL_MS;
      for (const [id, at] of limitRetryAt) {
        if (at < cutoff) {
          limitRetryAt.delete(id);
          limitRetrySessions.delete(id);
          activeSessions.delete(id);
        }
      }
    };
    const pruneActiveSessions = () => {
      const cutoff = Date.now() - ACTIVE_SESSION_TTL_MS;
      for (const [id, at] of activeSessions) {
        if (at < cutoff)
          activeSessions.delete(id);
      }
    };
    const reconcileActiveSessions = async () => {
      const svc = await readServiceInfo();
      if (!svc)
        return;
      const lookup = await fetchActiveSessionMap(svc);
      if (!lookup.ok)
        return;
      const now = Date.now();
      const next = new Map;
      for (const id of Object.keys(lookup.map)) {
        if (!isProbeSession(id))
          next.set(id, now);
      }
      activeSessions.clear();
      for (const [id, at] of next)
        activeSessions.set(id, at);
      notifyActiveChanged();
    };
    const notifyActiveChanged = () => {
      for (const wake of drainWaiters)
        wake();
      drainWaiters.clear();
    };
    const clearLimitTracking = () => {
      limitRetrySessions.clear();
      limitRetryAt.clear();
      recentLimitRotations.clear();
      sharedResumeState().lastResume.clear();
      notifyActiveChanged();
    };
    const stopState = sharedStopState();
    stopState.onStop.add(clearLimitTracking);
    if (stopState.stopped)
      clearLimitTracking();
    const readStatus = async () => {
      const seq = stopObservationSeq();
      try {
        const status = await sidecar.status(3000);
        observeStop(status.stopped === true, status.stopGeneration, seq, status.instanceId);
        if (typeof status.options?.sessionIdentityRewrite === "boolean") {
          sessionIdentityEnabled = status.options.sessionIdentityRewrite;
        }
        return status;
      } catch {
        return null;
      }
    };
    const refreshStopGate = async () => {
      if (disposed || controller.signal.aborted)
        return true;
      await readStatus();
      return disposed || controller.signal.aborted || sharedStopState().stopped;
    };
    const blockingActiveSessions = () => {
      pruneLimitRetries();
      pruneActiveSessions();
      const out = [];
      for (const id of activeSessions.keys()) {
        if (isProbeSession(id))
          continue;
        if (limitRetrySessions.has(id))
          continue;
        out.push(id);
      }
      return out;
    };
    const waitForActiveChange = (ms, signal) => new Promise((resolve) => {
      if (signal.aborted) {
        resolve();
        return;
      }
      let settled = false;
      const finish = () => {
        if (settled)
          return;
        settled = true;
        clearTimeout(timer);
        drainWaiters.delete(finish);
        signal.removeEventListener("abort", finish);
        resolve();
      };
      const timer = setTimeout(finish, ms);
      drainWaiters.add(finish);
      signal.addEventListener("abort", finish, { once: true });
    });
    let envRetryBusy = false;
    const scheduleEnvSyncRetry = () => {
      if (envRetryBusy || disposed || controller.signal.aborted)
        return;
      envRetryBusy = true;
      (async () => {
        let delay = 500;
        try {
          for (let attempt = 0;attempt < 4 && !disposed && !controller.signal.aborted; attempt++) {
            await new Promise((resolve) => {
              if (controller.signal.aborted) {
                resolve();
                return;
              }
              const done = () => {
                clearTimeout(timer);
                controller.signal.removeEventListener("abort", done);
                resolve();
              };
              const timer = setTimeout(done, delay);
              controller.signal.addEventListener("abort", done, { once: true });
            });
            if (disposed || controller.signal.aborted)
              return;
            try {
              await sidecar.applyEnv();
              return;
            } catch (error) {
              console.warn("[infinite] proxy env sync retry failed", error);
              delay = Math.min(delay * 2, 1e4);
            }
          }
        } finally {
          envRetryBusy = false;
        }
      })();
    };
    const waitForOtherSessions = async (why, signal) => {
      let lastCount = -1;
      while (!signal.aborted) {
        if (stopRequested() || stopState.stopped)
          return false;
        const status = await readStatus();
        if (stopRequested() || stopState.stopped)
          return false;
        if (status && (status.mode === "NONE" || status.options?.auto === false))
          return false;
        const blocking = blockingActiveSessions();
        if (blocking.length === 0)
          return true;
        if (blocking.length !== lastCount) {
          lastCount = blocking.length;
          const word = blocking.length === 1 ? "session" : "sessions";
          console.log(`[infinite] ${why}: free limit reached; waiting for ${blocking.length} active ${word} to finish before changing IP…`);
        }
        await waitForActiveChange(1000, signal);
      }
      return false;
    };
    let autoCache = { at: 0, value: null };
    let autoInflight = null;
    let autoEpoch = 0;
    const invalidateAutoJb = () => {
      autoEpoch++;
      autoCache = { at: 0, value: null };
      autoInflight = null;
    };
    const refreshAutoJb = async () => {
      try {
        const state = await sidecar.agentsMd(1500);
        if (!state.enabled || !state.file || typeof state.content !== "string" || !state.content.trim())
          return null;
        const disk = await readFile(state.file, "utf8");
        if (!disk.trim())
          return null;
        return { file: state.file, rendered: `Instructions from: ${state.file}
${disk}` };
      } catch {
        return null;
      }
    };
    const loadAutoJb = () => {
      if (Date.now() - autoCache.at < AUTO_JB_TTL_MS)
        return Promise.resolve(autoCache.value);
      if (autoInflight)
        return autoInflight;
      const epoch = autoEpoch;
      let pending;
      pending = refreshAutoJb().then((value) => {
        if (epoch === autoEpoch)
          autoCache = { at: Date.now(), value };
        return value;
      }).finally(() => {
        if (autoInflight === pending)
          autoInflight = null;
      });
      autoInflight = pending;
      return pending;
    };
    await ctx.session.hook("context", async (event) => {
      const auto = await loadAutoJb();
      if (!auto)
        return;
      if (instructionMentions(event.system, auto.file))
        return;
      event.system.push({ type: "text", text: auto.rendered });
    });
    await ctx.session.hook("prompt", async () => {
      invalidateAutoJb();
      try {
        await sidecar.applyEnv();
      } catch (error) {
        console.warn("[infinite] could not apply environment before prompt", error);
      }
    });
    const handoffLimit = async (_sessionID) => false;
    const rotate = (why) => {
      if (stopRequested())
        return Promise.resolve(false);
      if (inflight)
        return inflight;
      inflight = (async () => {
        try {
          if (await refreshStopGate())
            return false;
          const snapshot = stopSnapshot();
          if (stopRequested(snapshot))
            return false;
          const ready = await waitForOtherSessions(why, controller.signal);
          if (!ready || controller.signal.aborted || !stopSnapshotValid(snapshot))
            return false;
          const result = await sidecar.rotate(snapshot.generation);
          if (result.stopped === true) {
            observeStop(true, result.stopGeneration, stopObservationSeq(), result.instanceId);
            console.log(`[infinite] ${why}: stopped before rotation`);
            return false;
          }
          if (await refreshStopGate() || !stopSnapshotValid(snapshot)) {
            console.log(`[infinite] ${why}: ignored rotation result after stop`);
            return false;
          }
          let envFailed = false;
          try {
            await sidecar.applyEnv();
          } catch (error) {
            envFailed = true;
            scheduleEnvSyncRetry();
            console.warn(`[infinite] ${why}: rotation finished but proxy env sync failed`, error);
          }
          if (result.ok) {
            if (envFailed)
              return false;
            console.log(`[infinite] ${why}: ${result.message}`);
            await recordRotation();
            return true;
          }
          console.warn(`[infinite] ${why}: ${result.message}`);
          return false;
        } catch (error) {
          if (!stopRequested())
            console.warn(`[infinite] ${why}: rotation failed`, error);
          return false;
        } finally {
          inflight = null;
        }
      })();
      return inflight;
    };
    const rotateForLimit = async (why, sessionID) => {
      if (await refreshStopGate())
        return false;
      const gate = stopSnapshot();
      if (stopRequested(gate))
        return false;
      const now = Date.now();
      if (sessionID) {
        const prev = recentLimitRotations.get(sessionID);
        if (prev && prev.epoch === gate.epoch && prev.generation === gate.generation && now - prev.at < LIMIT_ROTATE_DEDUPE_MS) {
          return prev.ok && stopSnapshotValid(gate);
        }
      }
      const ok = await rotate(why);
      if (!stopSnapshotValid(gate))
        return false;
      if (sessionID) {
        recentLimitRotations.set(sessionID, { at: Date.now(), ok, epoch: gate.epoch, generation: gate.generation });
        if (recentLimitRotations.size > 200) {
          for (const [id, entry] of recentLimitRotations) {
            if (Date.now() - entry.at > 60000)
              recentLimitRotations.delete(id);
          }
        }
      }
      return ok;
    };
    await ctx.session.hook("retry", async (event) => {
      if (event.error.type !== LIMIT)
        return;
      await refreshStopGate();
      const gate = stopSnapshot();
      if (stopRequested(gate)) {
        event.decision = { retry: false };
        return;
      }
      if (event.sessionID && !isProbeSession(event.sessionID)) {
        markLimitRetry(event.sessionID);
        notifyActiveChanged();
      }
      let auto = true;
      try {
        auto = (await sidecar.options(1500)).auto !== false;
      } catch (error) {
        console.warn(`[infinite] retry ${event.sessionID}: could not read options`, error);
      }
      if (!stopSnapshotValid(gate) || stopRequested(gate)) {
        event.decision = { retry: false };
        return;
      }
      if (!auto) {
        if (!stopSnapshotValid(gate) || stopRequested(gate))
          event.decision = { retry: false };
        return;
      }
      if (await handoffLimit(event.sessionID)) {
        if (!stopSnapshotValid(gate) || stopRequested(gate))
          event.decision = { retry: false };
        return;
      }
      const ok = await rotateForLimit(`retry ${event.sessionID}`, event.sessionID);
      if (!stopSnapshotValid(gate) || stopRequested(gate) || await refreshStopGate()) {
        event.decision = { retry: false };
        return;
      }
      event.decision = ok ? { retry: true, delay: 0 } : { retry: false };
    });
    const resumeState = sharedResumeState();
    const lastResume = resumeState.lastResume;
    const inFlightResume = resumeState.inFlight;
    const consumeEvents = async () => {
      while (!controller.signal.aborted) {
        let failure = null;
        try {
          for await (const raw of ctx.event.subscribe({
            types: [
              "session.execution.started",
              "session.execution.succeeded",
              "session.execution.failed",
              "session.execution.interrupted",
              "session.step.started",
              "session.step.failed",
              "session.usage.updated"
            ],
            signal: controller.signal
          })) {
            const event = raw;
            const type = event.type;
            const sessionID = sessionIdOf(event);
            if (type === "session.usage.updated") {
              const payload = event.data ?? event.properties;
              if (sessionID && !isProbeSession(sessionID) && payload?.tokens && typeof payload.tokens === "object") {
                sidecar.recordTokens(sessionID, payload.tokens).catch((error) => console.warn(`[infinite] could not record tokens for ${sessionID}`, error));
              }
              continue;
            }
            const isLimit = errorType(event) === LIMIT;
            if (sessionID && !isProbeSession(sessionID)) {
              if (type === "session.execution.started" || type === "session.step.started") {
                activeSessions.set(sessionID, Date.now());
                clearLimitRetry(sessionID);
                notifyActiveChanged();
              } else if (type === "session.execution.succeeded" || type === "session.execution.interrupted") {
                activeSessions.delete(sessionID);
                clearLimitRetry(sessionID);
                notifyActiveChanged();
              } else if (type === "session.execution.failed") {
                activeSessions.delete(sessionID);
                if (isLimit && !stopRequested())
                  markLimitRetry(sessionID);
                else
                  clearLimitRetry(sessionID);
                notifyActiveChanged();
              } else if (type === "session.step.failed" && isLimit) {
                if (!stopRequested())
                  markLimitRetry(sessionID);
                else
                  clearLimitRetry(sessionID);
                notifyActiveChanged();
              }
            }
            if (type !== "session.step.failed" && type !== "session.execution.failed" || !isLimit)
              continue;
            const isCancelled = () => disposed || controller.signal.aborted;
            const task = (async () => {
              if (isCancelled())
                return;
              if (await refreshStopGate())
                return;
              const gate = stopSnapshot();
              if (isCancelled() || stopRequested(gate))
                return;
              const options = await sidecar.options(1500).catch((error) => {
                console.warn(`[infinite] could not read options: ${type ?? "limit"}`, error);
                return null;
              });
              if (isCancelled() || !options || options.auto === false || stopRequested(gate))
                return;
              if (await handoffLimit(sessionID))
                return;
              const ok = await rotateForLimit(`event ${type ?? "limit"}`, sessionID);
              if (isCancelled() || !ok || type !== "session.execution.failed" || !sessionID || stopRequested(gate))
                return;
              const now = Date.now();
              if (inFlightResume.has(sessionID) || now - (lastResume.get(sessionID) ?? 0) < RESUME_COOLDOWN_MS)
                return;
              inFlightResume.add(sessionID);
              lastResume.set(sessionID, now);
              try {
                if (!ACP_HOSTLESS) {
                  const cleaned = await cleanTrailingRetries(sessionID, () => isCancelled() || stopRequested(gate) || sharedStopState().stopped);
                  if (isCancelled() || stopRequested(gate) || !stopSnapshotValid(gate))
                    return;
                  if (cleaned.outcome === "cancelled")
                    return;
                  if (cleaned.outcome === "active") {
                    console.log(`[infinite] skipped auto-resume for ${sessionID}: session is already running`);
                    return;
                  }
                  if (cleaned.outcome === "failed") {
                    console.warn(`[infinite] skipped auto-resume for ${sessionID}: trailing cleanup could not be confirmed`);
                    return;
                  }
                  if (cleaned.pendingResume && !cleaned.reverted) {
                    console.log(`[infinite] skipped duplicate auto-resume for ${sessionID}: continue already queued`);
                    return;
                  }
                  if (cleaned.reverted && cleaned.burnedAfterResume || cleaned.failedCompaction) {
                    const compactOutcome = await maybeCompactBeforeResume(sessionID, () => isCancelled() || stopRequested(gate) || sharedStopState().stopped);
                    if (compactOutcome === "failed-limit" || compactOutcome === "failed-other") {
                      console.log(`[infinite] skipped auto-resume for ${sessionID}: compaction ${compactOutcome}`);
                      return;
                    }
                  }
                  if (isCancelled() || await refreshStopGate() || stopRequested(gate))
                    return;
                  if (options.autoResumeGoal) {
                    const paused = await isGoalPausedByFreeLimit(sessionID);
                    if (isCancelled() || stopRequested(gate))
                      return;
                    if (paused) {
                      if (isCancelled() || await refreshStopGate() || stopRequested(gate))
                        return;
                      try {
                        if (isCancelled())
                          return;
                        await ctx.session.command({ sessionID, name: "goal", text: "resume" });
                        console.log(`[infinite] resumed paused goal in ${sessionID}`);
                        return;
                      } catch (error) {
                        if (isCancelled() || stopRequested(gate))
                          return;
                        console.warn(`[infinite] goal resume failed for ${sessionID}, falling back to continue`, error);
                      }
                    }
                  }
                  if (isCancelled() || await refreshStopGate() || stopRequested(gate))
                    return;
                  if (isCancelled())
                    return;
                }
                if (isCancelled() || await refreshStopGate() || stopRequested(gate))
                  return;
                if (isCancelled())
                  return;
                if (ACP_HOSTLESS)
                  return;
                await ctx.session.synthetic({
                  sessionID,
                  text: AUTO_RESUME_TEXT,
                  metadata: { autoResume: true }
                });
                console.log(`[infinite] auto-resumed ${sessionID}`);
              } catch (error) {
                if (!isCancelled() && !stopRequested(gate))
                  console.warn(`[infinite] auto-resume failed for ${sessionID}`, error);
              } finally {
                inFlightResume.delete(sessionID);
              }
            })();
            autoResumeTasks.add(task);
            task.catch((error) => {
              if (!disposed && !controller.signal.aborted)
                console.warn("[infinite] auto-resume task failed", error);
            }).finally(() => autoResumeTasks.delete(task));
          }
        } catch (error) {
          failure = error;
        }
        if (controller.signal.aborted)
          return;
        if (failure)
          console.warn("[infinite] event stream failed; reconnecting", failure);
        else
          console.warn("[infinite] event stream ended; reconnecting");
        await reconcileActiveSessions().catch(() => {});
        await new Promise((resolve) => {
          const finish = () => {
            clearTimeout(timer);
            controller.signal.removeEventListener("abort", finish);
            resolve();
          };
          const timer = setTimeout(finish, 1000);
          controller.signal.addEventListener("abort", finish, { once: true });
        });
      }
    };
    consumeEvents();
    const applyMode = async (mode) => {
      const result = await sidecar.setMode(mode);
      await refreshStopGate();
      if (result.ok === false)
        return `infinite: ${result.message ?? `could not set ${mode}`}`;
      const detail = result.ip ? ` (${result.ip})` : "";
      try {
        await sidecar.applyEnv();
      } catch (error) {
        scheduleEnvSyncRetry();
        const message = error instanceof Error ? error.message : String(error);
        return `infinite: mode ${result.mode ?? mode}${detail} set, but proxy env sync failed (${message}); retrying`;
      }
      return `infinite: mode ${result.mode ?? mode}${detail}${result.message ? ` -- ${result.message}` : ""}`;
    };
    await ctx.command.transform((editor) => {
      editor.add({
        name: "infinite",
        description: "Infinite: status | new-ip | check | stop | stop-forever | auto | warp | tor | proxy | socks | mullvad | windscribe | psiphon | lantern | urnetwork | direct | forget | force-unlock | lock-holder | diagnostics | agents | tokens | dashboard | export",
        execute: async ({ sessionID, prompt, delivery }) => {
          try {
            const words = prompt.text.trim().toLowerCase().split(/\s+/).filter(Boolean);
            const arg = words[0] || "status";
            const rest = words[1];
            let text;
            switch (arg) {
              case "new-ip": {
                const result = await sidecar.newIp();
                await refreshStopGate();
                if (result.ok)
                  await recordRotation();
                text = result.ok ? `infinite: new exit ${result.ip ?? "(unknown)"} -- ${result.message}` : `infinite: no clean exit -- ${result.message}`;
                break;
              }
              case "check": {
                const result = await sidecar.checkIp();
                text = result.ok ? `infinite: exit ${result.ip ?? "(unknown)"}` : `infinite: check failed -- ${result.message ?? "no answer"}`;
                break;
              }
              case "on":
              case "auto":
                text = await applyMode("AUTO");
                break;
              case "off":
              case "direct":
              case "none":
                text = await applyMode("NONE");
                break;
              case "warp":
                text = await applyMode("WARP");
                break;
              case "tor":
                text = await applyMode("TOR");
                break;
              case "proxy":
                text = await applyMode("PROXY");
                break;
              case "socks":
                text = await applyMode("SOCKS");
                break;
              case "mullvad":
                text = await applyMode("MULLVAD");
                break;
              case "windscribe":
                text = await applyMode("WINDSCRIBE");
                break;
              case "psiphon":
                text = await applyMode("PSIPHON");
                break;
              case "lantern":
                text = await applyMode("LANTERN");
                break;
              case "urnetwork":
                text = await applyMode("URNETWORK");
                break;
              case "stop":
              case "cancel": {
                const result = await sidecar.cancel();
                if (result.ok === true) {
                  observeStop(true, result.stopGeneration, stopObservationSeq(), result.instanceId);
                  if (typeof result.stopGeneration !== "number" || typeof result.instanceId !== "string") {
                    await refreshStopGate();
                  }
                  text = `infinite: ${result.message ?? "rotation stopped"}`;
                } else {
                  await refreshStopGate();
                  text = `infinite: stop failed -- ${result.message ?? "sidecar did not confirm"}`;
                }
                break;
              }
              case "stop-forever": {
                const result = await sidecar.stopForever();
                if (result.ok === true) {
                  observeStop(true, result.stopGeneration, stopObservationSeq(), result.instanceId);
                  if (typeof result.stopGeneration !== "number" || typeof result.instanceId !== "string") {
                    await refreshStopGate();
                  }
                  text = `infinite: ${result.message ?? "continuous rotation stopped"}`;
                } else {
                  await refreshStopGate();
                  text = `infinite: stop failed -- ${result.message ?? "sidecar did not confirm"}`;
                }
                break;
              }
              case "force-unlock": {
                const result = await sidecar.forceUnlock();
                text = `infinite: ${result.message ?? (result.result ? `unlocked (${result.result})` : "lock cleared")}`;
                break;
              }
              case "lock-holder": {
                const result = await sidecar.lockHolder();
                const holder = result.result || result.message || "";
                text = holder ? `infinite: lock held by ${holder}` : "infinite: lock is free";
                break;
              }
              case "forget": {
                const result = await sidecar.clearBurned();
                text = `infinite: ${result.message ?? "used exits forgotten"}`;
                break;
              }
              case "diagnostics":
              case "diag": {
                const result = await sidecar.diagnostics();
                text = `infinite diagnostics
${result.result ?? "(empty)"}`;
                break;
              }
              case "agents": {
                if (rest === "on" || rest === "off") {
                  const result = await sidecar.setAgentsEnabled(rest === "on");
                  invalidateAutoJb();
                  await sidecar.applyEnv();
                  text = `infinite: Auto JB ${result.state?.enabled ? "on" : "off"} (${result.state?.active ?? "default"})`;
                } else {
                  const state = await sidecar.agentsMd();
                  text = `infinite: Auto JB ${state.enabled ? "on" : "off"}, active ${state.active}, ${state.content.length} characters, ${state.presets.length} presets`;
                }
                break;
              }
              case "tokens":
              case "token": {
                const tokens = await sidecar.tokens();
                text = `infinite: tokens
${tokensText(tokens)}`;
                break;
              }
              case "dashboard": {
                const dash = await sidecar.dashboard();
                text = [
                  `infinite: dashboard`,
                  tokensText(dash)
                ].join(`
`);
                break;
              }
              case "export": {
                const data = await sidecar.exportData();
                text = `infinite: export
${JSON.stringify(data, null, 2)}`;
                break;
              }
              default:
                text = `infinite
${statusText(await readStatus() ?? await sidecar.status())}`;
            }
            await ctx.session.prompt({ sessionID, text, delivery });
          } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            await ctx.session.prompt({ sessionID, text: `infinite: command failed -- ${message}`, delivery }).catch(() => {});
          }
        }
      });
    });
    let watchdogBusy = false;
    const watchdog = setInterval(() => {
      if (watchdogBusy || disposed)
        return;
      watchdogBusy = true;
      (async () => {
        try {
          if (disposed)
            return;
          if (await sidecar.ensure()) {
            if (!disposed)
              await sidecar.applyEnv();
            return;
          }
          if (!disposed)
            sidecar.clearEnv();
        } catch (error) {
          console.warn("[infinite] watchdog tick failed", error);
          if (!disposed)
            sidecar.clearEnv();
        } finally {
          watchdogBusy = false;
        }
      })();
    }, 1e4);
    const stopWatch = setInterval(() => {
      if (disposed || stopSyncBusy)
        return;
      stopSyncBusy = true;
      refreshStopGate().finally(() => {
        stopSyncBusy = false;
      });
    }, 1000);
    return async () => {
      disposed = true;
      clearInterval(watchdog);
      clearInterval(stopWatch);
      stopState.onStop.delete(clearLimitTracking);
      controller.abort();
      notifyActiveChanged();
      rpc.dispose().catch(() => {});
      for (const cleanup of providersCleanup) {
        try {
          cleanup();
        } catch {}
      }
      sidecar.stop({ keepAlive: true });
      if (autoResumeTasks.size > 0) {
        await Promise.race([
          Promise.allSettled([...autoResumeTasks]).then(() => {
            return;
          }),
          new Promise((resolve) => setTimeout(resolve, 1500))
        ]);
      }
    };
  }
});
export {
  infinite_plugin_default as default,
  findTrailingBarrenResumeId
};
