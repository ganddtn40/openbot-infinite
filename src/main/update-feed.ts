import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createOpenBotLogger } from "@openbot/logging";

const logger = createOpenBotLogger("update");

export const DEFAULT_FEEDBACK_URL = "https://openbot-infinite-feedback.vercel.app/";
export const UPDATE_FEED_CONFIG_FILE = "update-feed.json";

export interface UpdateFeedConfig {
  readonly feedUrl: string;
}

function parseHttpUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  try {
    const url = new URL(trimmed);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (url.username !== "" || url.password !== "") return null;
    return url.toString();
  } catch {
    return null;
  }
}

function configuredFeedbackUrl(userDataDir: string): string | null {
  const configPath = join(userDataDir, UPDATE_FEED_CONFIG_FILE);
  if (!existsSync(configPath)) return null;
  try {
    const parsed = JSON.parse(readFileSync(configPath, "utf8"));
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return null;
    const entry = Object.entries(parsed).find(([key]) => key === "feedbackUrl");
    return entry ? parseHttpUrl(entry[1]) : null;
  } catch {
    return null;
  }
}

export function resolveFeedbackUrl(userDataDir?: string): string {
  const fromEnv = parseHttpUrl(process.env.OPENBOT_INFINITE_FEEDBACK_URL);
  const fromFile = fromEnv === null && userDataDir ? configuredFeedbackUrl(userDataDir) : null;
  return fromEnv ?? fromFile ?? DEFAULT_FEEDBACK_URL;
}

// Accepts either a base URL or the full /updates feed URL.
export function parseUpdateFeedBase(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  try {
    const url = new URL(trimmed);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (url.username !== "" || url.password !== "") return null;
    const path = url.pathname.replace(/\/+$/u, "");
    if (path === "/updates") url.pathname = "/";
    else if (path !== "" && path !== "/") return null;
    url.search = "";
    url.hash = "";
    return url.toString().replace(/\/+$/u, "");
  } catch {
    return null;
  }
}

function configuredFeedBase(userDataDir: string): string | null {
  const configPath = join(userDataDir, UPDATE_FEED_CONFIG_FILE);
  if (!existsSync(configPath)) return null;
  try {
    const parsed = JSON.parse(readFileSync(configPath, "utf8"));
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return null;
    const fields = new Map<string, unknown>(Object.entries(parsed));
    for (const key of ["feedUrl", "adminUrl", "url"]) {
      const base = parseUpdateFeedBase(fields.get(key));
      if (base) return base;
    }
  } catch (error) {
    logger.warn(
      `Ignoring unreadable ${UPDATE_FEED_CONFIG_FILE}: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
  return null;
}

export function resolveUpdateFeedConfig(userDataDir?: string): UpdateFeedConfig | null {
  const fromEnv = parseUpdateFeedBase(process.env.OPENBOT_INFINITE_UPDATE_FEED_URL);
  const fromFile = fromEnv === null && userDataDir ? configuredFeedBase(userDataDir) : null;
  const baseUrl = fromEnv ?? fromFile;
  return baseUrl ? { feedUrl: `${baseUrl}/updates` } : null;
}

export function updateFeedOrigin(userDataDir?: string): string | null {
  const config = resolveUpdateFeedConfig(userDataDir);
  if (!config) return null;
  try {
    return new URL(config.feedUrl).origin;
  } catch {
    return null;
  }
}
