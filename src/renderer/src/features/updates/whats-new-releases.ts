import type { TranslatedLocale } from "@openbot/i18n";
import type { WhatsNewRelease } from "@openbot/ui/features/updates/whats-new";
import { z } from "zod";
import arUrl from "./whats-new/ar.json?url&no-inline";
import csUrl from "./whats-new/cs.json?url&no-inline";
import deUrl from "./whats-new/de.json?url&no-inline";
import esUrl from "./whats-new/es.json?url&no-inline";
import frUrl from "./whats-new/fr.json?url&no-inline";
import heUrl from "./whats-new/he.json?url&no-inline";
import idUrl from "./whats-new/id.json?url&no-inline";
import itUrl from "./whats-new/it.json?url&no-inline";
import jaUrl from "./whats-new/ja.json?url&no-inline";
import koUrl from "./whats-new/ko.json?url&no-inline";
import nlUrl from "./whats-new/nl.json?url&no-inline";
import plUrl from "./whats-new/pl.json?url&no-inline";
import ptUrl from "./whats-new/pt.json?url&no-inline";
import ruUrl from "./whats-new/ru.json?url&no-inline";
import thUrl from "./whats-new/th.json?url&no-inline";
import trUrl from "./whats-new/tr.json?url&no-inline";
import uzUrl from "./whats-new/uz.json?url&no-inline";
import zhUrl from "./whats-new/zh.json?url&no-inline";
import zhHantUrl from "./whats-new/zh-Hant.json?url&no-inline";
import { releaseVersion } from "./whats-new-history";
import notesUrl from "./whats-new-releases.json?url&no-inline";

const TRANSLATED_NOTES_URLS: Record<Exclude<TranslatedLocale, "en">, string> = {
  ar: arUrl,
  cs: csUrl,
  de: deUrl,
  es: esUrl,
  fr: frUrl,
  he: heUrl,
  id: idUrl,
  it: itUrl,
  ja: jaUrl,
  ko: koUrl,
  nl: nlUrl,
  pl: plUrl,
  pt: ptUrl,
  ru: ruUrl,
  th: thUrl,
  tr: trUrl,
  uz: uzUrl,
  zh: zhUrl,
  "zh-Hant": zhHantUrl,
};

const releaseSchema = z.object({
  version: z.string().refine((value) => releaseVersion(value) !== null),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  notices: z.array(z.string()),
  groups: z.array(z.object({ type: z.enum(["added", "changed", "fixed"]), items: z.array(z.string()) })),
});

const whatsNewReleasesSchema = z.array(releaseSchema);

const UPDATE_FEED_STORAGE_KEY = "openbot.infinite.updateFeedUrl";

function normalizeFeedUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  try {
    const url = new URL(trimmed);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    url.search = "";
    url.hash = "";
    const path = url.pathname.replace(/\/+$/u, "");
    url.pathname = path.endsWith("/updates") ? path : path === "" ? "/updates" : `${path}/updates`;
    return url.toString().replace(/\/+$/u, "");
  } catch {
    return null;
  }
}

function rendererUpdateFeedUrl(): string | null {
  let stored: string | null = null;
  try {
    stored = window.localStorage.getItem(UPDATE_FEED_STORAGE_KEY);
  } catch {
    stored = null;
  }
  const fromEnv = import.meta.env["VITE_OPENBOT_UPDATE_FEED_URL"];
  return normalizeFeedUrl(stored) ?? normalizeFeedUrl(fromEnv);
}

async function loadNotes(url: string, signal: AbortSignal): Promise<WhatsNewRelease[]> {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error("Release notes are unavailable.");
  return whatsNewReleasesSchema.parse(await response.json());
}

async function loadEnglishNotes(signal: AbortSignal): Promise<WhatsNewRelease[]> {
  const feedUrl = rendererUpdateFeedUrl();
  if (feedUrl) {
    try {
      return await loadNotes(`${feedUrl}/whats-new.json`, AbortSignal.any([signal, AbortSignal.timeout(3_000)]));
    } catch {
      // Fall back to the bundled notes.
    }
  }
  return loadNotes(notesUrl, signal);
}

export async function loadWhatsNewReleases(signal: AbortSignal, locale: TranslatedLocale): Promise<WhatsNewRelease[]> {
  if (locale === "en") return loadEnglishNotes(signal);
  const [english, translated] = await Promise.all([
    loadEnglishNotes(signal),
    loadNotes(TRANSLATED_NOTES_URLS[locale], signal).catch(() => []),
  ]);
  const byVersion = new Map(translated.map((release) => [release.version, release]));
  return english.map((release) => byVersion.get(release.version) ?? release);
}
