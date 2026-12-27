#!/usr/bin/env bun
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const SERVER_DIR = import.meta.dir;
const REPO_ROOT = resolve(SERVER_DIR, "..", "..");

function arg(name: string): string | undefined {
  const index = process.argv.indexOf(`--${name}`);
  if (index === -1) return undefined;
  const value = process.argv[index + 1];
  return value && !value.startsWith("--") ? value : undefined;
}

const server = (arg("server") ?? "http://127.0.0.1:18200").replace(/\/+$/, "");
const distDir = arg("dist") ?? resolve(REPO_ROOT, "dist");
const version = arg("version");
const date = arg("date");
const notesFile = arg("notes-file");
const tokenFile = resolve(SERVER_DIR, "data", "token.txt");
const token =
  arg("token") ??
  process.env.OPENBOT_ADMIN_TOKEN ??
  (existsSync(tokenFile) ? readFileSync(tokenFile, "utf8").trim() : "");
if (!token) {
  process.stderr.write(
    "No admin token. Pass --token, set OPENBOT_ADMIN_TOKEN, or start the server once to create data/token.txt.\n",
  );
  process.exit(1);
}

const markdown = notesFile ? readFileSync(resolve(process.cwd(), notesFile), "utf8") : (arg("markdown") ?? "");

const response = await fetch(`${server}/api/admin/publish`, {
  method: "POST",
  headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
  body: JSON.stringify({
    distDir,
    ...(version ? { version } : {}),
    ...(date ? { date } : {}),
    markdown,
  }),
});
const payload = await response.json().catch(() => null);
const fields = new Map<string, unknown>(typeof payload === "object" && payload !== null ? Object.entries(payload) : []);
if (!response.ok) {
  const error = fields.get("error");
  process.stderr.write(`Publish failed: ${typeof error === "string" ? error : `HTTP ${response.status}`}\n`);
  process.exit(1);
}
const publishedVersion = fields.get("version");
const publishedFiles = fields.get("files");
process.stdout.write(
  `Published v${String(publishedVersion)} with ${Array.isArray(publishedFiles) ? publishedFiles.length : 0} file(s). Clients check ${server}/updates/latest.yml.\n`,
);
