#!/usr/bin/env bun
import { execFileSync, spawn } from "node:child_process";
import { randomBytes, timingSafeEqual } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { copyFile, mkdir, open, readdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import { basename, dirname, extname, join, resolve, sep } from "node:path";
import dashboardHtml from "./public/dashboard.html" with { type: "text" };
import feedbackHtml from "./public/feedback.html" with { type: "text" };

const SERVER_DIR = import.meta.dir;
const COMPILED = !/^bun(?:\.exe)?$/i.test(basename(process.execPath));
const APP_DIR = COMPILED ? dirname(process.execPath) : SERVER_DIR;
const PUBLIC_DIR = resolve(process.env.OPENBOT_ADMIN_PUBLIC_DIR || join(APP_DIR, "public"));
const DEFAULT_PORT = 18200;
const PORT = Number(process.env.OPENBOT_ADMIN_PORT ?? DEFAULT_PORT);
const HOST = process.env.OPENBOT_ADMIN_HOST ?? "127.0.0.1";
const DATA_DIR = resolve(process.env.OPENBOT_ADMIN_DATA_DIR || join(APP_DIR, "data"));
const STATE_PATH = join(DATA_DIR, "state.json");
const FEEDBACK_PATH = join(DATA_DIR, "feedback.json");
const TOKEN_PATH = join(DATA_DIR, "token.txt");
const UPDATES_DIR = join(DATA_DIR, "updates");
const RELEASES_DIR = join(DATA_DIR, "releases");
const REPO_ROOT = resolve(SERVER_DIR, "..", "..");
const DEFAULT_DIST_DIR =
  process.env.OPENBOT_ADMIN_DIST_DIR || (COMPILED ? join(process.cwd(), "dist") : join(REPO_ROOT, "dist"));

const MAX_JSON_BODY = 1024 * 1024;
const MAX_FEEDBACK_BODY = 32 * 1024;
const FEEDBACK_WINDOW_MS = 60_000;
const FEEDBACK_PER_WINDOW = 8;
const WHATS_NEW_LIMIT = 100;
const HISTORY_LIMIT = 50;
const UNSEEN_LIMIT = 80;
const COMMIT_LIMIT = 30;
const RELEASE_LIMIT = 10;
const UPSTREAM_TIMEOUT_MS = 15_000;

type RepoKind = "github" | "gitlab";
type RepoRole = "upstream" | "own";
type ReleaseGroupType = "added" | "changed" | "fixed";

interface RepoSource {
  id: string;
  name: string;
  host: string;
  kind: RepoKind;
  repo: string;
  branch: string;
  role: RepoRole;
  url: string;
}

interface ReleaseGroup {
  type: ReleaseGroupType;
  items: string[];
}

interface WhatsNewRelease {
  version: string;
  date: string;
  notices: string[];
  groups: ReleaseGroup[];
}

interface CommitEntry {
  sha: string;
  short: string;
  title: string;
  message: string;
  author: string;
  authorUrl: string;
  at: string;
  url: string;
}

interface ReleaseEntry {
  tag: string;
  name: string;
  at: string;
  url: string;
}

interface RepoState {
  initialized: boolean;
  lastCheckAt: string | null;
  lastError: string | null;
  commits: CommitEntry[];
  releases: ReleaseEntry[];
}

interface CommitFileDetail {
  name: string;
  additions: number;
  deletions: number;
  status: string;
  patch: string;
}

interface CommitDetail {
  sha: string;
  author: string;
  at: string;
  url: string;
  message: string;
  additions: number;
  deletions: number;
  files: CommitFileDetail[];
}

interface UnseenItem {
  id: string;
  sourceId: string;
  sourceName: string;
  type: "commit" | "release";
  title: string;
  detail: string;
  url: string;
  at: string;
  seen: boolean;
}

interface PublishedRelease {
  version: string | null;
  publishedAt: string | null;
  files: string[];
}

interface HistoryEntry {
  version: string;
  publishedAt: string;
  files: string[];
}

interface AdminSettings {
  repos: Record<string, string>;
  pollMinutes: number;
  webhookUrl: string;
  notifyOnCommit: boolean;
  notifyOnRelease: boolean;
}

interface AdminState {
  settings: AdminSettings;
  repos: Record<string, RepoState>;
  unseen: UnseenItem[];
  published: PublishedRelease;
  history: HistoryEntry[];
  whatsNew: WhatsNewRelease[];
}

interface FeedbackEntry {
  id: string;
  kind: "bug" | "idea";
  title: string;
  description: string;
  contact: string;
  appVersion: string;
  platform: string;
  status: "new" | "triaged" | "done" | "rejected";
  createdAt: string;
  updatedAt: string;
}

const DEFAULT_REPOS: Record<string, string> = {
  openbot: process.env.OPENBOT_ADMIN_UPSTREAM_REPO?.trim() || "openbot-hub/openbot",
  opencode: process.env.OPENCODE_ADMIN_UPSTREAM_PROJECT?.trim() || "jekooo/opencode-infinite",
  "openbot-infinite": process.env.OPENBOT_INFINITE_REPO?.trim() || "ganddtn40/openbot-infinite",
};

const SOURCE_META: { id: string; name: string; host: string; kind: RepoKind; branch: string; role: RepoRole }[] = [
  { id: "openbot", name: "OpenBot", host: "GitHub", kind: "github", branch: "main", role: "upstream" },
  { id: "opencode", name: "OpenCode Infinite", host: "GitLab", kind: "gitlab", branch: "main", role: "upstream" },
  { id: "openbot-infinite", name: "Openbot Infinite", host: "GitHub", kind: "github", branch: "main", role: "own" },
];

function emptyRepoState(): RepoState {
  return { initialized: false, lastCheckAt: null, lastError: null, commits: [], releases: [] };
}

const DEFAULT_STATE: AdminState = {
  settings: {
    repos: { ...DEFAULT_REPOS },
    pollMinutes: 15,
    webhookUrl: "",
    notifyOnCommit: true,
    notifyOnRelease: true,
  },
  repos: {
    openbot: emptyRepoState(),
    opencode: emptyRepoState(),
    "openbot-infinite": emptyRepoState(),
  },
  unseen: [],
  published: { version: null, publishedAt: null, files: [] },
  history: [],
  whatsNew: [],
};

let state: AdminState;
let feedback: FeedbackEntry[] = [];
let adminToken = "";
let publishInFlight = false;
let upstreamInFlight: Promise<{ added: UnseenItem[] }> | null = null;
let cachedGhToken: { value: string; at: number } | null = null;
const feedbackHits = new Map<string, number[]>();

function log(message: string): void {
  process.stdout.write(`[update-manager] ${message}\n`);
}

type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

function isRecord(value: unknown): value is { [key: string]: JsonValue } {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function trimString(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function isValidRepo(value: string): boolean {
  return /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(value);
}

function isValidGitLabProject(value: string): boolean {
  return /^[A-Za-z0-9_.-]+(?:\/[A-Za-z0-9_.-]+)+$/.test(value);
}

function isValidHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function isReleaseVersion(value: string): boolean {
  return /^\d{1,5}(?:\.\d{1,5}){1,3}$/.test(value);
}

function todayUtc(): string {
  return new Date().toISOString().slice(0, 10);
}

async function atomicWrite(path: string, text: string): Promise<void> {
  const temp = `${path}.${process.pid}.${Date.now()}.tmp`;
  await writeFile(temp, text, "utf8");
  await rename(temp, path);
}

async function atomicWriteJson(path: string, value: unknown): Promise<void> {
  await atomicWrite(path, `${JSON.stringify(value, null, 2)}\n`);
}

function repoWebUrl(source: RepoSource): string {
  return source.kind === "gitlab" ? `https://gitlab.com/${source.repo}` : `https://github.com/${source.repo}`;
}

function getSources(): RepoSource[] {
  return SOURCE_META.map((meta) => {
    const repo = state.settings.repos[meta.id] || DEFAULT_REPOS[meta.id];
    return { ...meta, repo, url: repoWebUrl({ ...meta, repo }) };
  });
}

function getSource(id: string): RepoSource | null {
  return getSources().find((source) => source.id === id) ?? null;
}

function normalizeCommit(raw: unknown): CommitEntry | null {
  if (!isRecord(raw)) return null;
  const sha = trimString(raw.sha, 64);
  if (!sha) return null;
  return {
    sha,
    short: trimString(raw.short, 16) || sha.slice(0, 7),
    title: trimString(raw.title, 300),
    message: trimString(raw.message, 2000),
    author: trimString(raw.author, 120),
    authorUrl: trimString(raw.authorUrl, 400),
    at: trimString(raw.at, 40),
    url: trimString(raw.url, 400),
  };
}

function normalizeReleaseEntry(raw: unknown): ReleaseEntry | null {
  if (!isRecord(raw)) return null;
  const tag = trimString(raw.tag, 100);
  if (!tag) return null;
  return {
    tag,
    name: trimString(raw.name, 200) || tag,
    at: trimString(raw.at, 40),
    url: trimString(raw.url, 400),
  };
}

function normalizeRepoState(raw: unknown): RepoState {
  const base = emptyRepoState();
  if (!isRecord(raw)) return base;
  base.initialized = raw.initialized === true;
  base.lastCheckAt = trimString(raw.lastCheckAt, 40) || null;
  base.lastError = trimString(raw.lastError, 300) || null;
  if (Array.isArray(raw.commits)) {
    base.commits = raw.commits
      .map(normalizeCommit)
      .filter((item): item is CommitEntry => item !== null)
      .slice(0, COMMIT_LIMIT);
  }
  if (Array.isArray(raw.releases)) {
    base.releases = raw.releases
      .map(normalizeReleaseEntry)
      .filter((item): item is ReleaseEntry => item !== null)
      .slice(0, RELEASE_LIMIT);
  }
  return base;
}

function normalizeState(raw: unknown): AdminState {
  const base: AdminState = structuredClone(DEFAULT_STATE);
  if (!isRecord(raw)) return base;
  const settings = isRecord(raw.settings) ? raw.settings : {};
  if (isRecord(settings.repos)) {
    for (const meta of SOURCE_META) {
      const candidate = trimString(settings.repos[meta.id], 200);
      if (!candidate) continue;
      if (meta.kind === "github" && isValidRepo(candidate)) base.settings.repos[meta.id] = candidate;
      if (meta.kind === "gitlab" && isValidGitLabProject(candidate)) base.settings.repos[meta.id] = candidate;
    }
  }
  const pollMinutes = Number(settings.pollMinutes);
  if (Number.isFinite(pollMinutes) && pollMinutes >= 1 && pollMinutes <= 1440) {
    base.settings.pollMinutes = Math.round(pollMinutes);
  }
  const webhookUrl = trimString(settings.webhookUrl, 500);
  if (webhookUrl && isValidHttpUrl(webhookUrl)) base.settings.webhookUrl = webhookUrl;
  if (typeof settings.notifyOnCommit === "boolean") base.settings.notifyOnCommit = settings.notifyOnCommit;
  if (typeof settings.notifyOnRelease === "boolean") base.settings.notifyOnRelease = settings.notifyOnRelease;

  const repos = isRecord(raw.repos) ? raw.repos : {};
  for (const meta of SOURCE_META) {
    base.repos[meta.id] = normalizeRepoState(repos[meta.id]);
  }

  if (Array.isArray(raw.unseen)) {
    base.unseen = raw.unseen
      .filter(isRecord)
      .map((item) => ({
        id: trimString(item.id, 160),
        sourceId: trimString(item.sourceId, 60) || "openbot",
        sourceName: trimString(item.sourceName, 80) || "Upstream",
        type: item.type === "release" ? ("release" as const) : ("commit" as const),
        title: trimString(item.title, 300),
        detail: trimString(item.detail, 500),
        url: trimString(item.url, 400),
        at: trimString(item.at, 40),
        seen: item.seen === true,
      }))
      .filter((item) => item.id && item.title)
      .slice(0, UNSEEN_LIMIT);
  }

  const published = isRecord(raw.published) ? raw.published : {};
  base.published = {
    version: trimString(published.version, 40) || null,
    publishedAt: trimString(published.publishedAt, 40) || null,
    files: Array.isArray(published.files)
      ? published.files.filter((name): name is string => typeof name === "string").slice(0, 50)
      : [],
  };

  if (Array.isArray(raw.history)) {
    base.history = raw.history
      .filter(isRecord)
      .map((item) => ({
        version: trimString(item.version, 40),
        publishedAt: trimString(item.publishedAt, 40),
        files: Array.isArray(item.files)
          ? item.files.filter((name): name is string => typeof name === "string").slice(0, 50)
          : [],
      }))
      .filter((item) => item.version)
      .slice(0, HISTORY_LIMIT);
  }

  if (Array.isArray(raw.whatsNew)) {
    base.whatsNew = raw.whatsNew
      .filter(isRecord)
      .map(normalizeRelease)
      .filter((item): item is WhatsNewRelease => item !== null)
      .slice(0, WHATS_NEW_LIMIT);
  }
  return base;
}

function normalizeRelease(raw: { [key: string]: JsonValue }): WhatsNewRelease | null {
  const version = trimString(raw.version, 40);
  const date = trimString(raw.date, 10);
  if (!isReleaseVersion(version) || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const notices = Array.isArray(raw.notices)
    ? raw.notices.filter((line): line is string => typeof line === "string" && line.trim().length > 0).slice(0, 20)
    : [];
  const groups: ReleaseGroup[] = [];
  if (Array.isArray(raw.groups)) {
    for (const group of raw.groups) {
      if (!isRecord(group)) continue;
      const type = group.type;
      if (type !== "added" && type !== "changed" && type !== "fixed") continue;
      const items = Array.isArray(group.items)
        ? group.items.filter((line): line is string => typeof line === "string" && line.trim().length > 0)
        : [];
      if (items.length > 0) groups.push({ type, items: items.slice(0, 60) });
    }
  }
  return { version, date, notices, groups };
}

function normalizeFeedbackEntry(raw: unknown): FeedbackEntry | null {
  if (!isRecord(raw)) return null;
  const id = trimString(raw.id, 64);
  const kind = raw.kind === "bug" || raw.kind === "idea" ? raw.kind : null;
  const title = trimString(raw.title, 200);
  const description = trimString(raw.description, 8000);
  if (!id || !kind || !title || !description) return null;
  const status = raw.status;
  return {
    id,
    kind,
    title,
    description,
    contact: trimString(raw.contact, 200),
    appVersion: trimString(raw.appVersion ?? raw.app_version, 60),
    platform: trimString(raw.platform, 60),
    status: status === "triaged" || status === "done" || status === "rejected" ? status : "new",
    createdAt: trimString(raw.createdAt ?? raw.created_at, 40) || new Date().toISOString(),
    updatedAt: trimString(raw.updatedAt ?? raw.updated_at, 40) || new Date().toISOString(),
  };
}

function loadToken(): string {
  if (process.env.OPENBOT_ADMIN_TOKEN && process.env.OPENBOT_ADMIN_TOKEN.trim()) {
    return process.env.OPENBOT_ADMIN_TOKEN.trim();
  }
  if (existsSync(TOKEN_PATH)) {
    const existing = readFileSync(TOKEN_PATH, "utf8").trim();
    if (existing) return existing;
  }
  return randomBytes(24).toString("hex");
}

async function bootstrap(): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  await mkdir(UPDATES_DIR, { recursive: true });
  await mkdir(RELEASES_DIR, { recursive: true });

  adminToken = loadToken();
  if (!existsSync(TOKEN_PATH) || readFileSync(TOKEN_PATH, "utf8").trim() !== adminToken) {
    await atomicWrite(TOKEN_PATH, `${adminToken}\n`);
  }

  if (existsSync(STATE_PATH)) {
    try {
      state = normalizeState(JSON.parse(await readFile(STATE_PATH, "utf8")));
    } catch (error) {
      log(`state.json is unreadable (${error instanceof Error ? error.message : String(error)}); starting fresh.`);
      state = structuredClone(DEFAULT_STATE);
    }
  } else {
    state = structuredClone(DEFAULT_STATE);
  }

  if (state.whatsNew.length === 0) {
    const existingNotes = join(UPDATES_DIR, "whats-new.json");
    if (existsSync(existingNotes)) {
      try {
        const parsed = JSON.parse(await readFile(existingNotes, "utf8"));
        if (Array.isArray(parsed)) {
          state.whatsNew = parsed
            .filter(isRecord)
            .map(normalizeRelease)
            .filter((item): item is WhatsNewRelease => item !== null);
        }
      } catch {
        log("whats-new.json is unreadable; keeping bundled notes only.");
      }
    }
  }
  await writeWhatsNew();

  if (existsSync(FEEDBACK_PATH)) {
    try {
      const parsed = JSON.parse(await readFile(FEEDBACK_PATH, "utf8"));
      if (Array.isArray(parsed)) {
        feedback = parsed.map(normalizeFeedbackEntry).filter((item): item is FeedbackEntry => item !== null);
      }
    } catch {
      log("feedback.json is unreadable; starting with an empty local inbox.");
    }
  }
  await saveState();
}

async function saveState(): Promise<void> {
  await atomicWriteJson(STATE_PATH, state);
}

async function saveFeedback(): Promise<void> {
  await atomicWriteJson(FEEDBACK_PATH, feedback);
}

async function writeWhatsNew(): Promise<void> {
  const target = join(UPDATES_DIR, "whats-new.json");
  await atomicWrite(target, `${JSON.stringify(state.whatsNew, null, 2)}\n`);
}

function jsonResponse(data: unknown, init: ResponseInit = {}): Response {
  const headers = new Headers(init.headers);
  headers.set("Content-Type", "application/json; charset=utf-8");
  headers.set("Cache-Control", "no-store");
  return new Response(JSON.stringify(data), { ...init, headers });
}

function publicHeaders(extra: HeadersInit = {}): Headers {
  const headers = new Headers(extra);
  headers.set("Access-Control-Allow-Origin", "*");
  headers.set("Access-Control-Allow-Headers", "content-type");
  headers.set("Access-Control-Allow-Methods", "GET, HEAD, POST, OPTIONS");
  return headers;
}

function htmlResponse(request: Request, html: string): Response {
  return new Response(request.method === "HEAD" ? null : html, {
    status: 200,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" },
  });
}

function openDesktopWindow(url: string): void {
  if (process.env.OPENBOT_ADMIN_NO_OPEN === "1") return;
  const env = process.env;
  const candidates = [
    join(env["ProgramFiles(x86)"] ?? "C:\\Program Files (x86)", "Microsoft", "Edge", "Application", "msedge.exe"),
    join(env.ProgramFiles ?? "C:\\Program Files", "Microsoft", "Edge", "Application", "msedge.exe"),
    join(env.ProgramFiles ?? "C:\\Program Files", "Google", "Chrome", "Application", "chrome.exe"),
    join(env.LOCALAPPDATA ?? "", "Google", "Chrome", "Application", "chrome.exe"),
  ];
  const browser = candidates.find((candidate) => candidate && existsSync(candidate));
  try {
    if (browser) {
      const child = spawn(
        browser,
        [
          `--app=${url}`,
          `--user-data-dir=${join(DATA_DIR, "window-profile")}`,
          "--window-size=1440,960",
          "--no-first-run",
          "--no-default-browser-check",
        ],
        { stdio: "ignore", detached: true },
      );
      child.on("error", () => undefined);
      child.unref();
      return;
    }
    const child = spawn("cmd", ["/c", "start", "", url], { stdio: "ignore", detached: true, windowsHide: true });
    child.on("error", () => undefined);
    child.unref();
  } catch (error) {
    log(`could not open the desktop window: ${error instanceof Error ? error.message : String(error)}`);
  }
}

function isAuthorized(request: Request): boolean {
  const header = request.headers.get("authorization") ?? "";
  const supplied = header.startsWith("Bearer ")
    ? header.slice(7).trim()
    : (request.headers.get("x-admin-token") ?? "").trim();
  if (!supplied) return false;
  const expected = Buffer.from(adminToken);
  const actual = Buffer.from(supplied);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

async function readJsonBody(request: Request, limit = MAX_JSON_BODY) {
  const length = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(length) && length > limit) throw new HttpError(413, "Request body is too large.");
  const body = await request.arrayBuffer();
  if (body.byteLength > limit) throw new HttpError(413, "Request body is too large.");
  if (body.byteLength === 0) return {};
  try {
    return JSON.parse(new TextDecoder().decode(body));
  } catch {
    throw new HttpError(400, "Request body is not valid JSON.");
  }
}

class HttpError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

function contentTypeFor(path: string): string {
  switch (extname(path).toLowerCase()) {
    case ".html":
      return "text/html; charset=utf-8";
    case ".css":
      return "text/css; charset=utf-8";
    case ".js":
      return "text/javascript; charset=utf-8";
    case ".json":
      return "application/json; charset=utf-8";
    case ".svg":
      return "image/svg+xml";
    case ".png":
      return "image/png";
    case ".ico":
      return "image/x-icon";
    case ".yml":
    case ".yaml":
      return "text/yaml; charset=utf-8";
    case ".exe":
      return "application/vnd.microsoft.portable-executable";
    case ".msi":
      return "application/x-msi";
    case ".blockmap":
      return "application/octet-stream";
    case ".zip":
      return "application/zip";
    case ".dmg":
      return "application/x-apple-diskimage";
    case ".txt":
    case ".md":
      return "text/plain; charset=utf-8";
    default:
      return "application/octet-stream";
  }
}

async function serveFile(request: Request, filePath: string, extraHeaders: HeadersInit = {}): Promise<Response> {
  const info = await stat(filePath).catch(() => null);
  if (!info || !info.isFile()) return new Response("Not found", { status: 404 });
  const headers = publicHeaders({
    "Content-Type": contentTypeFor(filePath),
    "Accept-Ranges": "bytes",
    "Cache-Control": /\.(?:ya?ml|json)$/i.test(filePath) ? "no-store" : "public, max-age=3600",
    ...extraHeaders,
  });
  const range = request.headers.get("range");
  if (range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    if (!match || (match[1] === "" && match[2] === "")) {
      headers.set("Content-Range", `bytes */${info.size}`);
      return new Response(null, { status: 416, headers });
    }
    let start: number;
    let end: number;
    if (match[1] === "") {
      const suffix = Number(match[2]);
      start = Math.max(0, info.size - suffix);
      end = info.size - 1;
    } else {
      start = Number(match[1]);
      end = match[2] === "" ? info.size - 1 : Number(match[2]);
    }
    if (!Number.isFinite(start) || !Number.isFinite(end) || start > end || start >= info.size) {
      headers.set("Content-Range", `bytes */${info.size}`);
      return new Response(null, { status: 416, headers });
    }
    const stop = Math.min(end, info.size - 1);
    const length = stop - start + 1;
    headers.set("Content-Range", `bytes ${start}-${stop}/${info.size}`);
    headers.set("Content-Length", String(length));
    if (request.method === "HEAD") return new Response(null, { status: 206, headers });
    const handle = await open(filePath, "r");
    try {
      const buffer = new Uint8Array(length);
      await handle.read(buffer, 0, length, start);
      return new Response(buffer, { status: 206, headers });
    } finally {
      await handle.close();
    }
  }
  headers.set("Content-Length", String(info.size));
  if (request.method === "HEAD") return new Response(null, { status: 200, headers });
  return new Response(Bun.file(filePath), { headers });
}

function unquoteYaml(value: string): string {
  let result = value.trim();
  if ((result.startsWith('"') && result.endsWith('"')) || (result.startsWith("'") && result.endsWith("'"))) {
    result = result.slice(1, -1);
  }
  return result.trim();
}

interface ParsedLatestYml {
  version: string;
  path: string;
  files: string[];
}

function parseLatestYml(text: string): ParsedLatestYml {
  let version = "";
  let path = "";
  const files: string[] = [];
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trimEnd();
    if (!line.trim() || line.trim().startsWith("#")) continue;
    if (!line.startsWith(" ") && !line.startsWith("-")) {
      const match = /^([A-Za-z0-9_]+):\s*(.*)$/.exec(line);
      if (!match) continue;
      if (match[1] === "version") version = unquoteYaml(match[2]);
      if (match[1] === "path") path = unquoteYaml(match[2]);
      continue;
    }
    const urlMatch = /^\s*(?:-\s*)?url:\s*(.+)$/.exec(line);
    if (urlMatch) {
      const value = unquoteYaml(urlMatch[1]);
      if (value) files.push(value);
    }
  }
  return { version, path, files };
}

function parseMarkdownNotes(markdown: string): { notices: string[]; groups: ReleaseGroup[] } {
  const notices: string[] = [];
  const buckets: Record<ReleaseGroupType, string[]> = { added: [], changed: [], fixed: [] };
  let current: ReleaseGroupType | "notices" = "added";
  for (const raw of markdown.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    const heading = /^#{1,6}\s*(.+?)\s*#*$/.exec(line);
    if (heading) {
      const label = heading[1].toLowerCase();
      if (label.includes("notice")) current = "notices";
      else if (label.includes("fix") || label.includes("bug")) current = "fixed";
      else if (label.includes("chang") || label.includes("improv") || label.includes("update")) current = "changed";
      else current = "added";
      continue;
    }
    const item = line
      .replace(/^[-*]\s+/, "")
      .replace(/^\[[ xX]\]\s+/, "")
      .trim();
    if (!item) continue;
    if (current === "notices") notices.push(item);
    else buckets[current].push(item);
  }
  const groups: ReleaseGroup[] = [];
  for (const type of ["added", "changed", "fixed"] as const) {
    if (buckets[type].length > 0) groups.push({ type, items: buckets[type] });
  }
  return { notices: notices.slice(0, 20), groups };
}

function isPathInside(parent: string, child: string): boolean {
  const resolvedParent = resolve(parent);
  const resolvedChild = resolve(child);
  return resolvedChild === resolvedParent || resolvedChild.startsWith(resolvedParent + sep);
}

function safeFileName(value: string): string | null {
  const name = basename(value.trim());
  if (!name || name === "." || name === ".." || name !== value.trim()) return null;
  if (/[\\/]/.test(name)) return null;
  return name;
}

async function sendWebhook(item: UnseenItem): Promise<void> {
  const url = state.settings.webhookUrl;
  if (!url) return;
  try {
    const content = `[Openbot Infinite] ${item.sourceName}: ${item.title} ${item.url}`.trim();
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content, text: content, event: "upstream-update", item }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) log(`webhook returned HTTP ${response.status}`);
  } catch (error) {
    log(`webhook failed: ${error instanceof Error ? error.message : String(error)}`);
  }
}

function resolveGithubToken(): string {
  const envToken = process.env.GITHUB_TOKEN?.trim() || process.env.GH_TOKEN?.trim();
  if (envToken) return envToken;
  if (cachedGhToken && Date.now() - cachedGhToken.at < 5 * 60_000) return cachedGhToken.value;
  const candidates = [
    process.env.OPENBOT_ADMIN_GH_CLI,
    process.env.LOCALAPPDATA ? join(process.env.LOCALAPPDATA, "Programs", "GitHubCLI", "bin", "gh.exe") : undefined,
    process.env.ProgramFiles ? join(process.env.ProgramFiles, "GitHub CLI", "gh.exe") : undefined,
    "gh",
  ].filter((value): value is string => Boolean(value));
  let token = "";
  for (const candidate of candidates) {
    try {
      const output = execFileSync(candidate, ["auth", "token"], {
        encoding: "utf8",
        timeout: 5000,
        windowsHide: true,
        stdio: ["ignore", "pipe", "ignore"],
      }).trim();
      if (output) {
        token = output;
        break;
      }
    } catch {
      // Try the next gh location.
    }
  }
  cachedGhToken = { value: token, at: Date.now() };
  return token;
}

function decodeXml(value: string): string {
  return value
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, code: string) => String.fromCodePoint(Number.parseInt(code, 16)))
    .replace(/&amp;/g, "&");
}

function atomEntries(xml: string): string[] {
  return [...xml.matchAll(/<entry\b[\s\S]*?<\/entry>/g)].map((match) => match[0]);
}

function atomTag(entry: string, tag: string): string {
  const match = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`).exec(entry);
  return match ? decodeXml(match[1].trim()) : "";
}

function atomLink(entry: string): string {
  const match = /<link\b[^>]*href="([^"]+)"/.exec(entry);
  return match ? decodeXml(match[1]) : "";
}

async function fetchGithubAtom(source: RepoSource): Promise<{ commits: CommitEntry[]; releases: ReleaseEntry[] }> {
  const headers = { "User-Agent": "openbot-infinite-update-manager", Accept: "application/atom+xml, application/xml" };
  const [commitsResponse, releasesResponse] = await Promise.all([
    fetch(`https://github.com/${source.repo}/commits/${encodeURIComponent(source.branch)}.atom`, {
      headers,
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    }),
    fetch(`https://github.com/${source.repo}/releases.atom`, {
      headers,
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    }),
  ]);
  if (!commitsResponse.ok) throw new Error(`GitHub feed returned HTTP ${commitsResponse.status}`);
  const commitsXml = await commitsResponse.text();
  const commits: CommitEntry[] = [];
  for (const entry of atomEntries(commitsXml)) {
    const id = atomTag(entry, "id");
    const shaMatch = /Commit\/([0-9a-f]{40})/i.exec(id) ?? /\/([0-9a-f]{40})$/i.exec(atomLink(entry));
    const sha = shaMatch?.[1] ?? "";
    if (!sha) continue;
    const title = atomTag(entry, "title").trim();
    const at = atomTag(entry, "updated");
    const author = atomTag(entry, "name");
    const url = atomLink(entry);
    commits.push({
      sha,
      short: sha.slice(0, 7),
      title: title || "(no message)",
      message: title,
      author,
      authorUrl: "",
      at,
      url: url || `${source.url}/commit/${sha}`,
    });
  }
  const releases: ReleaseEntry[] = [];
  if (releasesResponse.ok) {
    const releasesXml = await releasesResponse.text();
    for (const entry of atomEntries(releasesXml)) {
      const title = atomTag(entry, "title").trim();
      const url = atomLink(entry);
      const at = atomTag(entry, "updated");
      const tag = title.replace(/^Release\s+/i, "").trim() || url.split("/").pop() || "";
      if (!tag) continue;
      releases.push({ tag, name: title, at, url });
    }
  }
  return { commits: commits.slice(0, COMMIT_LIMIT), releases: releases.slice(0, RELEASE_LIMIT) };
}

async function fetchGithub(source: RepoSource): Promise<{ commits: CommitEntry[]; releases: ReleaseEntry[] }> {
  const token = resolveGithubToken();
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "openbot-infinite-update-manager",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  let apiError: string | null = null;
  try {
    const commitsResponse = await fetch(
      `https://api.github.com/repos/${source.repo}/commits?per_page=${COMMIT_LIMIT}&sha=${encodeURIComponent(source.branch)}`,
      { headers, signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS) },
    );
    if (commitsResponse.ok) {
      const commitRaw = await commitsResponse.json();
      const commits: CommitEntry[] = [];
      if (Array.isArray(commitRaw)) {
        for (const item of commitRaw) {
          if (!isRecord(item)) continue;
          const sha = trimString(item.sha, 64);
          if (!sha) continue;
          const info = isRecord(item.commit) ? item.commit : {};
          const authorInfo = isRecord(info.author) ? info.author : {};
          const userInfo = isRecord(item.author) ? item.author : {};
          const message = trimString(info.message, 2000);
          const title = message.split(/\r?\n/)[0] ?? "";
          commits.push({
            sha,
            short: sha.slice(0, 7),
            title: title || "(no message)",
            message,
            author: trimString(userInfo.login, 120) || trimString(authorInfo.name, 120),
            authorUrl: trimString(userInfo.html_url, 400),
            at: trimString(authorInfo.date, 40),
            url: trimString(item.html_url, 400) || `${source.url}/commit/${sha}`,
          });
        }
      }
      let releases: ReleaseEntry[] = [];
      try {
        const releasesResponse = await fetch(
          `https://api.github.com/repos/${source.repo}/releases?per_page=${RELEASE_LIMIT}`,
          { headers, signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS) },
        );
        if (releasesResponse.ok) {
          const releaseRaw = await releasesResponse.json();
          if (Array.isArray(releaseRaw)) {
            releases = releaseRaw
              .filter(isRecord)
              .map((item) => ({
                tag: trimString(item.tag_name, 100),
                name: trimString(item.name, 200) || trimString(item.tag_name, 100),
                at: trimString(item.published_at ?? item.created_at, 40),
                url: trimString(item.html_url, 400),
              }))
              .filter((item) => item.tag);
          }
        }
      } catch {
        releases = [];
      }
      return { commits: commits.slice(0, COMMIT_LIMIT), releases: releases.slice(0, RELEASE_LIMIT) };
    }
    apiError = `GitHub API returned HTTP ${commitsResponse.status}`;
  } catch (error) {
    apiError = error instanceof Error ? error.message : String(error);
  }
  try {
    return await fetchGithubAtom(source);
  } catch (atomError) {
    const atomMessage = atomError instanceof Error ? atomError.message : String(atomError);
    throw new Error(apiError ? `${apiError}; ${atomMessage}` : atomMessage);
  }
}

async function gitlabGet(source: RepoSource, path: string) {
  const headers: Record<string, string> = {
    "User-Agent": "openbot-infinite-update-manager",
    Accept: "application/json",
  };
  const token = process.env.GITLAB_TOKEN?.trim();
  if (token) headers["PRIVATE-TOKEN"] = token;
  const project = encodeURIComponent(source.repo);
  const response = await fetch(`https://gitlab.com/api/v4/projects/${project}${path}`, {
    headers,
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`GitLab API returned HTTP ${response.status}`);
  return response.json();
}

async function fetchGitlab(source: RepoSource): Promise<{ commits: CommitEntry[]; releases: ReleaseEntry[] }> {
  const commitsRaw = await gitlabGet(
    source,
    `/repository/commits?per_page=${COMMIT_LIMIT}&ref_name=${encodeURIComponent(source.branch)}`,
  );
  if (!Array.isArray(commitsRaw)) throw new Error("GitLab project or branch was not found");
  const commits: CommitEntry[] = [];
  for (const item of commitsRaw) {
    if (!isRecord(item)) continue;
    const sha = trimString(item.id, 64);
    if (!sha) continue;
    const message = trimString(item.message, 2000);
    commits.push({
      sha,
      short: trimString(item.short_id, 16) || sha.slice(0, 7),
      title: trimString(item.title, 300) || message.split(/\r?\n/)[0] || "(no message)",
      message,
      author: trimString(item.author_name, 120),
      authorUrl: "",
      at: trimString(item.committed_date ?? item.authored_date ?? item.created_at, 40),
      url: trimString(item.web_url, 400) || `${source.url}/-/commit/${sha}`,
    });
  }
  let releases: ReleaseEntry[] = [];
  try {
    const releasesRaw = await gitlabGet(source, `/releases?per_page=${RELEASE_LIMIT}`);
    if (Array.isArray(releasesRaw)) {
      releases = releasesRaw
        .filter(isRecord)
        .map((item) => ({
          tag: trimString(item.tag_name, 100),
          name: trimString(item.name, 200) || trimString(item.tag_name, 100),
          at: trimString(item.released_at ?? item.created_at, 40),
          url: `${source.url}/-/releases/${encodeURIComponent(trimString(item.tag_name, 100))}`,
        }))
        .filter((item) => item.tag);
    }
    if (releases.length === 0) {
      const tagsRaw = await gitlabGet(source, `/repository/tags?per_page=${RELEASE_LIMIT}`);
      if (Array.isArray(tagsRaw)) {
        releases = tagsRaw
          .filter(isRecord)
          .map((item) => {
            const commit = isRecord(item.commit) ? item.commit : {};
            const tag = trimString(item.name, 100);
            return {
              tag,
              name: tag,
              at: trimString(commit.committed_date ?? commit.created_at, 40),
              url: `${source.url}/-/tags/${encodeURIComponent(tag)}`,
            };
          })
          .filter((item) => item.tag);
      }
    }
  } catch {
    releases = [];
  }
  return { commits: commits.slice(0, COMMIT_LIMIT), releases: releases.slice(0, RELEASE_LIMIT) };
}

async function fetchGithubCommitDetail(source: RepoSource, sha: string): Promise<CommitDetail> {
  const token = resolveGithubToken();
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "openbot-infinite-update-manager",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(`https://api.github.com/repos/${source.repo}/commits/${sha}`, {
    headers,
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
  });
  if (!response.ok) {
    if (response.status === 403 || response.status === 429) {
      throw new Error("GitHub API rate limit reached. Add a GITHUB_TOKEN or sign in with gh CLI for commit details.");
    }
    throw new Error(`GitHub API returned HTTP ${response.status}`);
  }
  const raw = await response.json();
  if (!isRecord(raw)) throw new Error("GitHub commit response was malformed");
  const info = isRecord(raw.commit) ? raw.commit : {};
  const authorInfo = isRecord(info.author) ? info.author : {};
  const userInfo = isRecord(raw.author) ? raw.author : {};
  const statsInfo = isRecord(raw.stats) ? raw.stats : {};
  const filesRaw = Array.isArray(raw.files) ? raw.files : [];
  const files: CommitFileDetail[] = filesRaw.filter(isRecord).map((file) => ({
    name: trimString(file.filename, 300),
    additions: Number.isFinite(Number(file.additions)) ? Number(file.additions) : 0,
    deletions: Number.isFinite(Number(file.deletions)) ? Number(file.deletions) : 0,
    status: trimString(file.status, 30) || "modified",
    patch: trimString(file.patch, 4000),
  }));
  return {
    sha: trimString(raw.sha, 64) || sha,
    author: trimString(userInfo.login, 120) || trimString(authorInfo.name, 120),
    at: trimString(authorInfo.date, 40),
    url: trimString(raw.html_url, 400) || `${source.url}/commit/${sha}`,
    message: trimString(info.message, 4000),
    additions: Number.isFinite(Number(statsInfo.additions)) ? Number(statsInfo.additions) : 0,
    deletions: Number.isFinite(Number(statsInfo.deletions)) ? Number(statsInfo.deletions) : 0,
    files,
  };
}

async function fetchGitlabCommitDetail(source: RepoSource, sha: string): Promise<CommitDetail> {
  const raw = await gitlabGet(source, `/repository/commits/${encodeURIComponent(sha)}`);
  if (!isRecord(raw)) throw new Error("GitLab commit was not found");
  const stats = isRecord(raw.stats) ? raw.stats : {};
  const diffRaw = await gitlabGet(source, `/repository/commits/${encodeURIComponent(sha)}/diff?per_page=100`);
  const files: CommitFileDetail[] = [];
  if (Array.isArray(diffRaw)) {
    for (const item of diffRaw) {
      if (!isRecord(item)) continue;
      const patch = typeof item.diff === "string" ? item.diff.slice(0, 4000) : "";
      const lines = patch.split(/\r?\n/);
      const additions = lines.filter((line) => line.startsWith("+") && !line.startsWith("+++")).length;
      const deletions = lines.filter((line) => line.startsWith("-") && !line.startsWith("---")).length;
      const status =
        item.new_file === true
          ? "added"
          : item.deleted_file === true
            ? "removed"
            : item.renamed_file === true
              ? "renamed"
              : "modified";
      files.push({
        name: trimString(item.new_path, 300) || trimString(item.old_path, 300),
        additions,
        deletions,
        status,
        patch,
      });
    }
  }
  return {
    sha: trimString(raw.id, 64) || sha,
    author: trimString(raw.author_name, 120),
    at: trimString(raw.committed_date ?? raw.authored_date ?? raw.created_at, 40),
    url: trimString(raw.web_url, 400) || `${source.url}/-/commit/${sha}`,
    message: trimString(raw.message, 4000),
    additions: Number.isFinite(Number(stats.additions)) ? Number(stats.additions) : 0,
    deletions: Number.isFinite(Number(stats.deletions)) ? Number(stats.deletions) : 0,
    files,
  };
}

function fetchCommitDetail(source: RepoSource, sha: string): Promise<CommitDetail> {
  return source.kind === "gitlab" ? fetchGitlabCommitDetail(source, sha) : fetchGithubCommitDetail(source, sha);
}

async function checkSource(source: RepoSource): Promise<UnseenItem[]> {
  const previous = state.repos[source.id] ?? emptyRepoState();
  const added: UnseenItem[] = [];
  try {
    const data = source.kind === "gitlab" ? await fetchGitlab(source) : await fetchGithub(source);
    if (previous.initialized) {
      const knownCommits = new Set(previous.commits.map((commit) => commit.sha));
      if (state.settings.notifyOnCommit) {
        for (const commit of data.commits) {
          if (knownCommits.has(commit.sha)) continue;
          const item: UnseenItem = {
            id: `commit:${source.id}:${commit.sha}`,
            sourceId: source.id,
            sourceName: source.name,
            type: "commit",
            title: commit.title.slice(0, 300),
            detail: `${commit.author} · ${commit.short}`,
            url: commit.url,
            at: commit.at || new Date().toISOString(),
            seen: false,
          };
          if (!state.unseen.some((entry) => entry.id === item.id)) {
            added.push(item);
            state.unseen.unshift(item);
          }
        }
      }
      const knownReleases = new Set(previous.releases.map((release) => release.tag));
      if (state.settings.notifyOnRelease) {
        for (const release of data.releases) {
          if (knownReleases.has(release.tag)) continue;
          const item: UnseenItem = {
            id: `release:${source.id}:${release.tag}`,
            sourceId: source.id,
            sourceName: source.name,
            type: "release",
            title: `New release ${release.name || release.tag}`,
            detail: source.host,
            url: release.url,
            at: release.at || new Date().toISOString(),
            seen: false,
          };
          if (!state.unseen.some((entry) => entry.id === item.id)) {
            added.push(item);
            state.unseen.unshift(item);
          }
        }
      }
    }
    state.repos[source.id] = {
      initialized: true,
      lastCheckAt: new Date().toISOString(),
      lastError: null,
      commits: data.commits,
      releases: data.releases,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    state.repos[source.id] = {
      ...previous,
      lastCheckAt: new Date().toISOString(),
      lastError: message.slice(0, 300),
    };
    log(`${source.id} check failed: ${message}`);
  }
  state.unseen = state.unseen.slice(0, UNSEEN_LIMIT);
  return added;
}

async function checkAllSources(): Promise<{ added: UnseenItem[] }> {
  if (upstreamInFlight) return upstreamInFlight;
  upstreamInFlight = (async () => {
    const added: UnseenItem[] = [];
    const sources = getSources();
    const results = await Promise.allSettled(sources.map((source) => checkSource(source)));
    for (const result of results) {
      if (result.status === "fulfilled") added.push(...result.value);
    }
    await saveState();
    for (const item of added) {
      log(`unseen update (${item.sourceName}): ${item.title}`);
      void sendWebhook(item);
    }
    return { added };
  })();
  try {
    return await upstreamInFlight;
  } finally {
    upstreamInFlight = null;
  }
}

function computeSync(): {
  state: "synced" | "behind" | "unknown";
  upstreamCommits: number;
  upstreamAt: string | null;
  ownAt: string | null;
} {
  const sources = getSources();
  const upstream = sources.filter((source) => source.role === "upstream");
  const own = sources.find((source) => source.role === "own");
  const ownLatest = own ? (state.repos[own.id]?.commits[0]?.at ?? null) : null;
  let upstreamAt: string | null = null;
  for (const source of upstream) {
    const at = state.repos[source.id]?.commits[0]?.at ?? null;
    if (at && (!upstreamAt || at > upstreamAt)) upstreamAt = at;
  }
  let upstreamCommits = 0;
  if (ownLatest && upstreamAt) {
    for (const source of upstream) {
      const commits = state.repos[source.id]?.commits ?? [];
      const newer = commits.filter((commit) => commit.at > ownLatest);
      upstreamCommits += newer.length > 0 ? 1 : 0;
    }
  }
  const status = !ownLatest || !upstreamAt ? "unknown" : upstreamAt > ownLatest ? "behind" : "synced";
  return { state: status, upstreamCommits, upstreamAt, ownAt: ownLatest };
}

async function publishRelease(payload: unknown) {
  if (!isRecord(payload)) throw new HttpError(400, "Publish payload must be an object.");
  const distInput = trimString(payload.distDir, 500) || DEFAULT_DIST_DIR;
  const distDir = resolve(REPO_ROOT, distInput);
  const latestYmlPath = join(distDir, "latest.yml");
  if (!existsSync(latestYmlPath)) {
    throw new HttpError(400, `latest.yml was not found in ${distDir}. Build the Windows installer first.`);
  }
  const latestText = await readFile(latestYmlPath, "utf8");
  const parsed = parseLatestYml(latestText);
  const version = trimString(payload.version, 40) || parsed.version;
  if (!version || !isReleaseVersion(version)) {
    throw new HttpError(400, "A valid release version is required (for example 0.0.1).");
  }
  const date = trimString(payload.date, 10) || todayUtc();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new HttpError(400, "Date must use YYYY-MM-DD.");

  const distEntries = await readdir(distDir, { withFileTypes: true }).catch(() => []);
  const distFiles = distEntries.filter((entry) => entry.isFile()).map((entry) => entry.name);
  const sourceFor = (feedName: string): string | null => {
    if (distFiles.includes(feedName)) return feedName;
    const wanted = feedName.trim().replace(/\s+/gu, "-").toLowerCase();
    return distFiles.find((candidate) => candidate.trim().replace(/\s+/gu, "-").toLowerCase() === wanted) ?? null;
  };
  const wanted = new Set<string>();
  for (const name of [parsed.path, ...parsed.files]) {
    if (!name) continue;
    const safe = safeFileName(name);
    if (safe) wanted.add(safe);
  }
  if (wanted.size === 0) {
    throw new HttpError(400, "latest.yml does not reference any installer files.");
  }
  const copies: { source: string; feed: string }[] = [];
  for (const feed of wanted) {
    const sourceName = sourceFor(feed);
    if (!sourceName) throw new HttpError(400, `Missing installer artifact in dist: ${feed}`);
    const source = join(distDir, sourceName);
    if (!isPathInside(distDir, source)) throw new HttpError(400, `Refusing path outside dist: ${sourceName}`);
    const info = await stat(source).catch(() => null);
    if (!info || !info.isFile()) throw new HttpError(400, `Missing installer artifact in dist: ${feed}`);
    copies.push({ source: sourceName, feed });
    if (!feed.toLowerCase().endsWith(".exe")) continue;
    const blockmapFeed = safeFileName(`${feed}.blockmap`);
    const blockmapSource = blockmapFeed ? sourceFor(`${sourceName}.blockmap`) : null;
    if (!blockmapFeed || !blockmapSource) continue;
    const blockmapPath = join(distDir, blockmapSource);
    if (!isPathInside(distDir, blockmapPath)) throw new HttpError(400, `Refusing path outside dist: ${blockmapSource}`);
    const blockmapInfo = await stat(blockmapPath).catch(() => null);
    if (!blockmapInfo || !blockmapInfo.isFile()) continue;
    copies.push({ source: blockmapSource, feed: blockmapFeed });
  }
  const requestedFiles = new Set(copies.map((file) => file.feed));

  let notices: string[] = [];
  let groups: ReleaseGroup[] = [];
  if (Array.isArray(payload.groups)) {
    const normalized = normalizeRelease({ version, date, notices: payload.notices, groups: payload.groups });
    if (!normalized) throw new HttpError(400, "Release notes are malformed.");
    notices = normalized.notices;
    groups = normalized.groups;
  }
  if (Array.isArray(payload.notices)) {
    notices = payload.notices
      .filter((line): line is string => typeof line === "string")
      .map((line) => line.trim())
      .filter(Boolean)
      .slice(0, 20);
  }
  const markdown = trimString(payload.markdown, 20000) || trimString(payload.notes, 20000);
  if (groups.length === 0 && markdown) {
    const parsedNotes = parseMarkdownNotes(markdown);
    if (parsedNotes.groups.length > 0 || parsedNotes.notices.length > 0) {
      groups = parsedNotes.groups;
      if (notices.length === 0) notices = parsedNotes.notices;
    }
  }
  const plainText = trimString(payload.changelogText, 4000);

  const releaseDir = join(RELEASES_DIR, version);
  await mkdir(releaseDir, { recursive: true });
  for (const file of copies) {
    await copyFile(join(distDir, file.source), join(releaseDir, file.feed));
  }
  await copyFile(latestYmlPath, join(releaseDir, "latest.yml"));

  for (const name of state.published.files) {
    const stale = join(UPDATES_DIR, name);
    if (isPathInside(UPDATES_DIR, stale)) await rm(stale, { force: true });
  }
  await rm(join(UPDATES_DIR, "latest.yml"), { force: true });
  for (const file of copies) {
    await copyFile(join(distDir, file.source), join(UPDATES_DIR, file.feed));
  }
  await atomicWrite(join(UPDATES_DIR, "latest.yml"), latestText);

  const releaseEntry: WhatsNewRelease = { version, date, notices, groups };
  state.whatsNew = [releaseEntry, ...state.whatsNew.filter((entry) => entry.version !== version)]
    .sort((a, b) =>
      a.date < b.date ? 1 : a.date > b.date ? -1 : b.version.localeCompare(a.version, undefined, { numeric: true }),
    )
    .slice(0, WHATS_NEW_LIMIT);
  await writeWhatsNew();

  const publishedAt = new Date().toISOString();
  state.published = { version, publishedAt, files: [...requestedFiles].sort() };
  state.history = [
    { version, publishedAt, files: state.published.files },
    ...state.history.filter((entry) => entry.version !== version),
  ].slice(0, HISTORY_LIMIT);
  await saveState();
  log(`published ${version} (${state.published.files.length} file(s))`);
  return {
    ok: true,
    version,
    publishedAt,
    files: state.published.files,
    whatsNewEntries: state.whatsNew.length,
    release: releaseEntry,
    changelogText: plainText || undefined,
  };
}

function supabaseConfig(): { url: string; key: string } | null {
  const url = (process.env.SUPABASE_URL || process.env.OPENBOT_SUPABASE_URL || "").trim().replace(/\/+$/, "");
  const key = (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SERVICE_KEY ||
    process.env.OPENBOT_SUPABASE_KEY ||
    ""
  ).trim();
  if (!url || !key || !isValidHttpUrl(url)) return null;
  return { url, key };
}

function feedbackStore(): "supabase" | "local" {
  return supabaseConfig() ? "supabase" : "local";
}

async function supabaseRequest(path: string, init: RequestInit = {}): Promise<Response> {
  const config = supabaseConfig();
  if (!config) throw new HttpError(503, "Supabase is not configured.");
  const headers = new Headers(init.headers);
  headers.set("apikey", config.key);
  headers.set("Authorization", `Bearer ${config.key}`);
  headers.set("Content-Type", "application/json");
  const response = await fetch(`${config.url}/rest/v1/${path}`, {
    ...init,
    headers,
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
  });
  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new HttpError(502, `Supabase returned HTTP ${response.status}${body ? `: ${body.slice(0, 200)}` : ""}`);
  }
  return response;
}

function mapSupabaseFeedback(row: unknown): FeedbackEntry | null {
  if (!isRecord(row)) return null;
  const status = row.status;
  return normalizeFeedbackEntry({
    id: row.id,
    kind: row.kind,
    title: row.title,
    description: row.description,
    contact: row.contact,
    appVersion: row.app_version,
    platform: row.platform,
    status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  });
}

async function listFeedback(options: { status?: string | null; kind?: string | null } = {}): Promise<FeedbackEntry[]> {
  if (feedbackStore() === "supabase") {
    const filters = ["select=*", "order=created_at.desc", "limit=500"];
    if (options.status) filters.push(`status=eq.${encodeURIComponent(options.status)}`);
    if (options.kind) filters.push(`kind=eq.${encodeURIComponent(options.kind)}`);
    const response = await supabaseRequest(`feedback?${filters.join("&")}`);
    const raw = await response.json();
    return Array.isArray(raw)
      ? raw.map(mapSupabaseFeedback).filter((entry): entry is FeedbackEntry => entry !== null)
      : [];
  }
  return feedback.filter(
    (entry) => (!options.status || entry.status === options.status) && (!options.kind || entry.kind === options.kind),
  );
}

function feedbackCounts(entries: FeedbackEntry[]): Record<string, number> {
  const counts = { new: 0, triaged: 0, done: 0, rejected: 0, total: entries.length };
  for (const entry of entries) counts[entry.status] += 1;
  return counts;
}

async function insertFeedback(entry: FeedbackEntry): Promise<void> {
  if (feedbackStore() === "supabase") {
    await supabaseRequest("feedback", {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        id: entry.id,
        kind: entry.kind,
        title: entry.title,
        description: entry.description,
        contact: entry.contact,
        app_version: entry.appVersion,
        platform: entry.platform,
        status: entry.status,
        created_at: entry.createdAt,
        updated_at: entry.updatedAt,
      }),
    });
    return;
  }
  feedback.unshift(entry);
  if (feedback.length > 5000) feedback.length = 5000;
  await saveFeedback();
}

async function updateFeedbackStatus(id: string, status: FeedbackEntry["status"]): Promise<FeedbackEntry | null> {
  const updatedAt = new Date().toISOString();
  if (feedbackStore() === "supabase") {
    const response = await supabaseRequest(`feedback?id=eq.${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify({ status, updated_at: updatedAt }),
    });
    const raw = await response.json();
    const row = Array.isArray(raw) ? raw[0] : raw;
    return mapSupabaseFeedback(row);
  }
  const index = feedback.findIndex((entry) => entry.id === id);
  if (index === -1) return null;
  const updated = { ...feedback[index], status, updatedAt };
  feedback[index] = updated;
  await saveFeedback();
  return updated;
}

async function deleteFeedback(id: string): Promise<boolean> {
  if (feedbackStore() === "supabase") {
    await supabaseRequest(`feedback?id=eq.${encodeURIComponent(id)}`, { method: "DELETE" });
    return true;
  }
  const index = feedback.findIndex((entry) => entry.id === id);
  if (index === -1) return false;
  feedback.splice(index, 1);
  await saveFeedback();
  return true;
}

function clientIp(request: Request): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-real-ip") ||
    "local"
  );
}

function checkFeedbackRate(ip: string): boolean {
  const now = Date.now();
  const hits = (feedbackHits.get(ip) ?? []).filter((at) => now - at < FEEDBACK_WINDOW_MS);
  if (hits.length >= FEEDBACK_PER_WINDOW) return false;
  hits.push(now);
  feedbackHits.set(ip, hits);
  if (feedbackHits.size > 1000) {
    for (const [key, times] of feedbackHits) {
      if (times.every((at) => now - at >= FEEDBACK_WINDOW_MS)) feedbackHits.delete(key);
    }
  }
  return true;
}

async function submitFeedback(request: Request): Promise<Response> {
  const payload = await readJsonBody(request, MAX_FEEDBACK_BODY);
  if (!isRecord(payload)) throw new HttpError(400, "Feedback payload must be an object.");
  const kind = payload.kind === "bug" || payload.kind === "idea" ? payload.kind : null;
  const title = trimString(payload.title, 200);
  const description = trimString(payload.description, 8000);
  if (!kind) throw new HttpError(400, "Choose bug or idea.");
  if (!title) throw new HttpError(400, "A short title is required.");
  if (!description) throw new HttpError(400, "Describe the problem or idea.");
  if (!checkFeedbackRate(clientIp(request)))
    throw new HttpError(429, "Too many reports from this address. Try again shortly.");
  const now = new Date().toISOString();
  const entry: FeedbackEntry = {
    id: `fb_${Date.now().toString(36)}_${randomBytes(4).toString("hex")}`,
    kind,
    title,
    description,
    contact: trimString(payload.contact, 200),
    appVersion: trimString(payload.appVersion, 60),
    platform: trimString(payload.platform, 60),
    status: "new",
    createdAt: now,
    updatedAt: now,
  };
  await insertFeedback(entry);
  log(`feedback received (${kind}) via ${feedbackStore()}: ${title}`);
  return jsonResponse({ ok: true, id: entry.id }, { status: 201, headers: publicHeaders() });
}

async function adminStatus() {
  const sources = getSources();
  return {
    settings: state.settings,
    sources,
    repos: state.repos,
    unseen: state.unseen,
    published: state.published,
    history: state.history,
    whatsNew: state.whatsNew,
    sync: computeSync(),
    feedbackStore: feedbackStore(),
    feedback: feedbackCounts(feedback),
    serverTime: new Date().toISOString(),
  };
}

async function handleAdmin(request: Request, url: URL): Promise<Response> {
  if (!isAuthorized(request)) throw new HttpError(401, "Admin token is required.");
  const path = url.pathname;
  const method = request.method;

  if (path === "/api/admin/status" && method === "GET") {
    return jsonResponse(await adminStatus());
  }

  if (path === "/api/admin/upstream/check" && method === "POST") {
    const result = await checkAllSources();
    return jsonResponse({
      ok: true,
      added: result.added,
      unseen: state.unseen,
      repos: state.repos,
      sync: computeSync(),
      sources: getSources(),
    });
  }

  if (path === "/api/admin/upstream/seen" && method === "POST") {
    state.unseen = [];
    await saveState();
    return jsonResponse({ ok: true });
  }

  const detailMatch = /^\/api\/admin\/repo\/([a-z0-9-]+)\/commit\/([0-9a-fA-F]{7,40})$/.exec(path);
  if (detailMatch && method === "GET") {
    const source = getSource(detailMatch[1]);
    if (!source) throw new HttpError(404, "Repository source not found.");
    try {
      const detail = await fetchCommitDetail(source, detailMatch[2]);
      return jsonResponse({ ok: true, detail });
    } catch (error) {
      throw new HttpError(502, error instanceof Error ? error.message : String(error));
    }
  }

  if (path === "/api/admin/settings" && method === "PUT") {
    const payload = await readJsonBody(request);
    if (!isRecord(payload)) throw new HttpError(400, "Settings payload must be an object.");
    const next: AdminSettings = { ...state.settings, repos: { ...state.settings.repos } };
    if (payload.pollMinutes !== undefined) {
      const minutes = Number(payload.pollMinutes);
      if (!Number.isFinite(minutes) || minutes < 1 || minutes > 1440)
        throw new HttpError(400, "Poll interval must be 1-1440 minutes.");
      next.pollMinutes = Math.round(minutes);
    }
    if (payload.webhookUrl !== undefined) {
      const webhookUrl = trimString(payload.webhookUrl, 500);
      if (webhookUrl && !isValidHttpUrl(webhookUrl)) throw new HttpError(400, "Webhook URL must be http or https.");
      next.webhookUrl = webhookUrl;
    }
    if (typeof payload.notifyOnCommit === "boolean") next.notifyOnCommit = payload.notifyOnCommit;
    if (typeof payload.notifyOnRelease === "boolean") next.notifyOnRelease = payload.notifyOnRelease;
    if (isRecord(payload.repos)) {
      for (const meta of SOURCE_META) {
        if (payload.repos[meta.id] === undefined) continue;
        const candidate = trimString(payload.repos[meta.id], 200);
        if (meta.kind === "github" && !isValidRepo(candidate))
          throw new HttpError(400, "Repository must look like owner/name.");
        if (meta.kind === "gitlab" && !isValidGitLabProject(candidate))
          throw new HttpError(400, "Project must look like group/project.");
        next.repos[meta.id] = candidate;
      }
    }
    state.settings = next;
    await saveState();
    schedulePoll();
    return jsonResponse({ ok: true, settings: state.settings, sources: getSources() });
  }

  if (path === "/api/admin/publish" && method === "POST") {
    if (publishInFlight) throw new HttpError(409, "Another publish is running.");
    publishInFlight = true;
    try {
      const payload = await readJsonBody(request, MAX_JSON_BODY);
      const result = await publishRelease(payload);
      return jsonResponse(result);
    } finally {
      publishInFlight = false;
    }
  }

  if (path === "/api/admin/feedback" && method === "GET") {
    const status = url.searchParams.get("status");
    const kind = url.searchParams.get("kind");
    const entries = await listFeedback({ status, kind });
    const all = await listFeedback();
    return jsonResponse({ entries, counts: feedbackCounts(all), store: feedbackStore() });
  }

  const feedbackMatch = /^\/api\/admin\/feedback\/([A-Za-z0-9_]+)$/.exec(path);
  if (feedbackMatch) {
    const id = feedbackMatch[1];
    if (method === "PATCH") {
      const payload = await readJsonBody(request);
      if (!isRecord(payload)) throw new HttpError(400, "Feedback update must be an object.");
      const status = payload.status;
      if (status !== "new" && status !== "triaged" && status !== "done" && status !== "rejected") {
        throw new HttpError(400, "Unknown feedback status.");
      }
      const updated = await updateFeedbackStatus(id, status);
      if (!updated) throw new HttpError(404, "Feedback entry not found.");
      return jsonResponse({ ok: true, entry: updated });
    }
    if (method === "DELETE") {
      const removed = await deleteFeedback(id);
      if (!removed) throw new HttpError(404, "Feedback entry not found.");
      return jsonResponse({ ok: true });
    }
  }

  throw new HttpError(404, "Not found.");
}

async function handlePublic(request: Request, url: URL): Promise<Response> {
  const path = url.pathname;
  const method = request.method;

  if (path === "/healthz" && method === "GET") {
    return jsonResponse({
      ok: true,
      service: "openbot-infinite-update-manager",
      version: "0.0.1",
      feedbackStore: feedbackStore(),
      time: new Date().toISOString(),
    });
  }

  if (path === "/" || path === "/index.html" || path === "/login") {
    if (method !== "GET" && method !== "HEAD") return new Response("Method not allowed", { status: 405 });
    return htmlResponse(request, dashboardHtml);
  }

  if (path === "/feedback" || path === "/feedback/") {
    if (method !== "GET" && method !== "HEAD") return new Response("Method not allowed", { status: 405 });
    return htmlResponse(request, feedbackHtml);
  }

  if (path === "/api/updates/manifest" && method === "GET") {
    return jsonResponse(
      {
        version: state.published.version,
        publishedAt: state.published.publishedAt,
        files: state.published.files,
        whatsNewEntries: state.whatsNew.length,
      },
      { headers: publicHeaders() },
    );
  }

  if (path === "/api/feedback") {
    if (method === "OPTIONS") return new Response(null, { status: 204, headers: publicHeaders() });
    if (method === "POST") return submitFeedback(request);
    if (method === "GET")
      return jsonResponse({ ok: true, endpoint: "POST feedback here" }, { headers: publicHeaders() });
    return new Response("Method not allowed", { status: 405, headers: publicHeaders() });
  }

  if (path.startsWith("/updates/")) {
    if (method !== "GET" && method !== "HEAD") return new Response("Method not allowed", { status: 405 });
    const rawName = path.slice("/updates/".length);
    if (!rawName || rawName.includes("/") || rawName.includes("\\") || rawName.includes("..")) {
      return new Response("Not found", { status: 404 });
    }
    let decoded: string;
    try {
      decoded = decodeURIComponent(rawName);
    } catch {
      return new Response("Bad request", { status: 400 });
    }
    const safe = safeFileName(decoded);
    if (!safe) return new Response("Not found", { status: 404 });
    return serveFile(request, join(UPDATES_DIR, safe));
  }

  if (path === "/api/admin" || path.startsWith("/api/admin/")) {
    return handleAdmin(request, url);
  }

  return new Response("Not found", { status: 404 });
}

let pollTimer: ReturnType<typeof setInterval> | null = null;

function schedulePoll(): void {
  if (pollTimer) clearInterval(pollTimer);
  const minutes = Math.max(1, state.settings.pollMinutes || 15);
  pollTimer = setInterval(() => {
    void checkAllSources().catch(() => undefined);
  }, minutes * 60_000);
}

async function start(): Promise<void> {
  await bootstrap();
  const dashboardUrl = `http://${HOST === "0.0.0.0" ? "127.0.0.1" : HOST}:${PORT}/`;
  let server: ReturnType<typeof Bun.serve>;
  try {
    server = Bun.serve({
      port: PORT,
      hostname: HOST,
      idleTimeout: 60,
      async fetch(request: Request): Promise<Response> {
        const url = new URL(request.url);
        try {
          return await handlePublic(request, url);
        } catch (error) {
          if (error instanceof HttpError) {
            return jsonResponse(
              { ok: false, error: error.message },
              { status: error.status, headers: publicHeaders() },
            );
          }
          log(
            `request failed (${request.method} ${url.pathname}): ${error instanceof Error ? (error.stack ?? error.message) : String(error)}`,
          );
          return jsonResponse({ ok: false, error: "Internal error." }, { status: 500, headers: publicHeaders() });
        }
      },
    });
  } catch (error) {
    const code =
      typeof error === "object" && error !== null && "code" in error && typeof error.code === "string"
        ? error.code
        : undefined;
    if (COMPILED && code === "EADDRINUSE") {
      log(`port ${PORT} is already in use; opening the running update manager`);
      openDesktopWindow(dashboardUrl);
      return;
    }
    throw error;
  }
  schedulePoll();
  log(`listening on http://${HOST}:${server.port}`);
  log(`dashboard: http://${HOST}:${server.port}/  feedback: http://${HOST}:${server.port}/feedback`);
  log(`admin token: ${adminToken}  (${TOKEN_PATH})`);
  log(`data dir: ${DATA_DIR}`);
  log(
    `repos: ${getSources()
      .map((source) => `${source.id}=${source.kind}:${source.repo}`)
      .join(", ")}`,
  );
  log(`feedback store: ${feedbackStore()}`);
  if (COMPILED || process.env.OPENBOT_ADMIN_OPEN_WINDOW === "1") openDesktopWindow(dashboardUrl);
  void checkAllSources().catch(() => undefined);
  const shutdown = (): void => {
    if (pollTimer) clearInterval(pollTimer);
    server.stop(true);
    process.exit(0);
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

await start();
