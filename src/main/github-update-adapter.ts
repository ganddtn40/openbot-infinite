import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { EventEmitter } from "node:events";
import { mkdir, open, rename, rm } from "node:fs/promises";
import { basename, join } from "node:path";
import { isNewerRelease, isValidSemver } from "@openbot/contracts/release-version";
import { type DynamicRecord, isDynamicRecord } from "@openbot/contracts/runtime-values";
import { createOpenBotLogger, toLogValue } from "@openbot/logging";
import type { ProgressInfo, UpdateInfo } from "electron-updater";
import { parse } from "yaml";
import type { UpdateAdapter, UpdateCancellationToken, UpdateCheckOutcome } from "./update-service";

const logger = createOpenBotLogger("update");

export const GITHUB_UPDATE_REPO = "ganddtn40/openbot-infinite";
const USER_AGENT = "Openbot-Infinite-Updater";
const REQUEST_TIMEOUT_MS = 30_000;
const PROGRESS_INTERVAL_MS = 200;

interface ReleaseAsset {
  readonly name: string;
  readonly size: number;
  readonly url: string;
  readonly sha512: string;
}

interface ReleaseManifest {
  readonly version: string;
  readonly files: readonly {
    readonly url: string;
    readonly sha512: string;
    readonly size: number;
  }[];
  readonly releaseDate?: string;
}

interface PendingUpdate {
  readonly info: UpdateInfo;
  readonly asset: ReleaseAsset;
}

type FetchRequest = (input: string, init?: RequestInit) => Promise<Response>;

export interface GithubReleaseUpdaterOptions {
  readonly currentVersion: string;
  readonly cacheDirectory: string;
  readonly repo?: string;
  readonly fetch?: FetchRequest;
}

function codedError(message: string, code: string, statusCode?: number): Error {
  return Object.assign(new Error(message), statusCode === undefined ? { code } : { code, statusCode });
}

function networkErrorCode(error: unknown): string {
  if (typeof error !== "object" || error === null) return "ERR_INTERNET_DISCONNECTED";
  const cause = Object.getOwnPropertyDescriptor(error, "cause")?.value;
  if (typeof cause !== "object" || cause === null) return "ERR_INTERNET_DISCONNECTED";
  const code = Object.getOwnPropertyDescriptor(cause, "code")?.value;
  return typeof code === "string" ? code : "ERR_INTERNET_DISCONNECTED";
}

function networkError(error: unknown): Error {
  const message = error instanceof Error ? error.message : String(error);
  return codedError(`GitHub release check failed: ${message}`, networkErrorCode(error));
}

function parseReleaseManifest(raw: string): ReleaseManifest | null {
  let value: unknown;
  try {
    value = parse(raw);
  } catch {
    throw codedError("Release manifest is not valid YAML.", "ERR_UPDATER_INVALID_RELEASE_FEED");
  }
  if (!isDynamicRecord(value) || typeof value.version !== "string" || !isValidSemver(value.version)) {
    throw codedError("Release manifest has no valid version.", "ERR_UPDATER_INVALID_RELEASE_FEED");
  }
  if (!Array.isArray(value.files)) {
    throw codedError("Release manifest has no files.", "ERR_UPDATER_INVALID_RELEASE_FEED");
  }
  const files: ReleaseManifest["files"][number][] = [];
  for (const raw of value.files) {
    if (!isDynamicRecord(raw)) continue;
    const entry: DynamicRecord = raw;
    const { url, sha512, size } = entry;
    if (typeof url !== "string" || typeof sha512 !== "string" || typeof size !== "number" || !Number.isFinite(size)) {
      continue;
    }
    if (!url || basename(url) !== url || size <= 0 || !/^[A-Za-z0-9+/]+={0,2}$/u.test(sha512)) continue;
    files.push({ url, sha512, size });
  }
  return {
    version: value.version,
    files,
    ...(typeof value.releaseDate === "string" ? { releaseDate: value.releaseDate } : {}),
  };
}

function selectSetupAsset(manifest: ReleaseManifest, repo: string): ReleaseAsset | null {
  const expected = `openbot-infinite-${manifest.version}-setup.exe`;
  for (const file of manifest.files) {
    if (file.url.toLowerCase() !== expected || !file.url.toLowerCase().endsWith("-setup.exe")) continue;
    return {
      name: file.url,
      size: file.size,
      url: `https://github.com/${repo}/releases/download/v${manifest.version}/${encodeURIComponent(file.url)}`,
      sha512: file.sha512,
    };
  }
  return null;
}

function abortError(): Error {
  return Object.assign(new Error("The update download was cancelled."), { name: "AbortError" });
}

export function createGithubReleaseUpdater(options: GithubReleaseUpdaterOptions): UpdateAdapter {
  return new GithubReleaseUpdater(options);
}

class GithubReleaseUpdater extends EventEmitter implements UpdateAdapter {
  allowPrerelease = false;
  autoDownload = false;
  autoInstallOnAppQuit = false;

  readonly #currentVersion: string;
  readonly #cacheDirectory: string;
  readonly #repo: string;
  readonly #manifestUrl: string;
  readonly #fetch: FetchRequest;
  #pending: PendingUpdate | null = null;
  #downloadedFile: string | null = null;
  #abortDownload: AbortController | null = null;
  #downloadToken: UpdateCancellationToken | null = null;
  #quitAndInstallCalled = false;

  constructor(options: GithubReleaseUpdaterOptions) {
    super();
    this.#currentVersion = options.currentVersion;
    this.#cacheDirectory = options.cacheDirectory;
    this.#repo = options.repo ?? GITHUB_UPDATE_REPO;
    this.#manifestUrl = `https://github.com/${this.#repo}/releases/latest/download/latest.yml`;
    this.#fetch = options.fetch ?? fetch;
  }

  async checkForUpdates(): Promise<UpdateCheckOutcome | null> {
    this.emit("checking-for-update");
    const manifest = await this.#fetchLatestRelease();
    if (manifest === null) {
      return { isUpdateAvailable: false, updateInfo: this.#noUpdateInfo() };
    }
    const { version } = manifest;
    const asset = selectSetupAsset(manifest, this.#repo);
    const releaseName = `v${version}`;
    const releaseDate = manifest.releaseDate ?? new Date().toISOString();
    if (!isNewerRelease(version, this.#currentVersion)) {
      this.#pending = null;
      this.emit("update-not-available", this.#noUpdateInfo());
      return { isUpdateAvailable: false, updateInfo: this.#noUpdateInfo() };
    }
    if (!asset) {
      throw codedError(`Release ${releaseName} has no Windows Setup executable.`, "ERR_UPDATER_INVALID_RELEASE_FEED");
    }
    const info: UpdateInfo = {
      version,
      files: [{ url: asset.url, sha512: asset.sha512, size: asset.size }],
      path: asset.url,
      sha512: asset.sha512,
      releaseName,
      releaseNotes: null,
      releaseDate,
    };
    this.#pending = { info, asset };
    this.#downloadedFile = null;
    this.#quitAndInstallCalled = false;
    const token = this.#newCancellationToken();
    this.emit("update-available", info);
    return { isUpdateAvailable: true, updateInfo: info, cancellationToken: token };
  }

  async downloadUpdate(cancellationToken?: UpdateCancellationToken): Promise<unknown> {
    const pending = this.#pending;
    if (!pending) throw new Error("There is no update available to download.");
    const token = cancellationToken ?? this.#newCancellationToken();
    if (token.cancelled) throw abortError();
    this.#downloadToken = token;
    const controller = new AbortController();
    this.#abortDownload = controller;
    const { asset } = pending;
    const destination = join(this.#cacheDirectory, asset.name);
    const partial = `${destination}.download`;
    await mkdir(this.#cacheDirectory, { recursive: true });
    await rm(partial, { force: true });

    let response: Response;
    try {
      response = await this.#fetch(asset.url, {
        headers: { "User-Agent": USER_AGENT, Accept: "application/octet-stream" },
        redirect: "follow",
        signal: controller.signal,
      });
    } catch (error) {
      this.#abortDownload = null;
      if (token.cancelled || controller.signal.aborted) throw abortError();
      throw networkError(error);
    }
    if (!response.ok || !response.body) {
      this.#abortDownload = null;
      throw codedError(
        `GitHub release download returned HTTP ${response.status}.`,
        "ERR_UPDATER_DOWNLOAD",
        response.status,
      );
    }

    const hash = createHash("sha512");
    let transferred = 0;
    let lastEmitAt = 0;
    let lastEmitBytes = 0;
    const startedAt = Date.now();
    const total = asset.size > 0 ? asset.size : Number(response.headers.get("content-length") ?? 0);
    const emitProgress = (force: boolean) => {
      const now = Date.now();
      if (!force && now - lastEmitAt < PROGRESS_INTERVAL_MS) return;
      const elapsedSec = Math.max((now - startedAt) / 1000, 0.001);
      const progress: ProgressInfo = {
        total,
        delta: transferred - lastEmitBytes,
        transferred,
        percent: total > 0 ? Math.min(100, (transferred / total) * 100) : 0,
        bytesPerSecond: Math.round(transferred / elapsedSec),
      };
      lastEmitAt = now;
      lastEmitBytes = transferred;
      this.emit("download-progress", progress);
    };

    const handle = await open(partial, "w");
    const reader = response.body.getReader();
    try {
      for (;;) {
        if (token.cancelled || controller.signal.aborted) throw abortError();
        const { done, value } = await reader.read();
        if (done) break;
        if (!value || value.byteLength === 0) continue;
        const buffer = Buffer.from(value.buffer, value.byteOffset, value.byteLength);
        await handle.write(buffer);
        hash.update(buffer);
        transferred += buffer.byteLength;
        emitProgress(false);
      }
      await handle.sync();
    } catch (error) {
      if (token.cancelled || controller.signal.aborted || (error instanceof Error && error.name === "AbortError")) {
        throw abortError();
      }
      throw error;
    } finally {
      await reader.cancel().catch(() => undefined);
      await handle.close();
      this.#abortDownload = null;
    }

    if (total > 0 && transferred !== total) {
      await rm(partial, { force: true });
      throw codedError(
        `Update download size mismatch: expected ${total} bytes, got ${transferred}.`,
        "ERR_UPDATER_DOWNLOAD",
      );
    }
    const digest = hash.digest("base64");
    if (asset.sha512 !== digest) {
      await rm(partial, { force: true });
      throw codedError("Update download failed its SHA-512 digest check.", "ERR_UPDATER_DOWNLOAD");
    }
    emitProgress(true);
    await rm(destination, { force: true });
    await rename(partial, destination);
    this.#downloadedFile = destination;
    this.emit("update-downloaded", { ...pending.info, downloadedFile: destination });
    return [destination];
  }

  quitAndInstall(isSilent = false, isForceRunAfter = false): void {
    if (this.#quitAndInstallCalled) return;
    const installerPath = this.#downloadedFile;
    if (!installerPath) {
      this.emit("error", new Error("No update file is ready to install."));
      return;
    }
    this.#quitAndInstallCalled = true;
    const args = ["--updated"];
    if (isSilent) args.push("/S");
    if (isForceRunAfter) args.push("--force-run");
    logger.info(`Starting the Openbot Infinite installer: ${installerPath}`);
    const child = spawn(installerPath, args, { detached: true, stdio: "ignore", windowsHide: true });
    child.once("error", (error) => {
      logger.warn("The Openbot Infinite installer could not start.", toLogValue(error));
      this.#quitAndInstallCalled = false;
      this.emit("error", error);
    });
    child.once("spawn", () => {
      child.unref();
      setImmediate(() => {
        void import("electron")
          .then(({ app }) => app.quit())
          .catch((error) =>
            logger.warn("Openbot Infinite could not quit after starting the installer.", toLogValue(error)),
          );
      });
    });
  }

  #newCancellationToken(): UpdateCancellationToken {
    let cancelled = false;
    const token: UpdateCancellationToken = {
      get cancelled() {
        return cancelled;
      },
      cancel: () => {
        cancelled = true;
        if (this.#downloadToken === token) this.#abortDownload?.abort();
      },
    };
    return token;
  }

  #noUpdateInfo(): UpdateInfo {
    return { version: this.#currentVersion, files: [], path: "", sha512: "", releaseDate: new Date(0).toISOString() };
  }

  async #fetchLatestRelease(): Promise<ReleaseManifest | null> {
    let response: Response;
    try {
      response = await this.#fetch(this.#manifestUrl, {
        headers: { "User-Agent": USER_AGENT, Accept: "application/octet-stream" },
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
    } catch (error) {
      throw networkError(error);
    }
    if (response.status === 404) return null;
    if (!response.ok) {
      throw codedError(
        `GitHub release manifest returned HTTP ${response.status}.`,
        "ERR_UPDATER_HTTP_ERROR",
        response.status,
      );
    }
    const raw = await response.text();
    if (raw.length > 65_536) throw codedError("Release manifest is too large.", "ERR_UPDATER_INVALID_RELEASE_FEED");
    return parseReleaseManifest(raw);
  }
}
