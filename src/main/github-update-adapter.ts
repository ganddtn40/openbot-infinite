import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { EventEmitter } from "node:events";
import { mkdir, open, rename, rm } from "node:fs/promises";
import { basename, join } from "node:path";
import { isNewerRelease, isValidSemver } from "@openbot/contracts/release-version";
import { createOpenBotLogger, toLogValue } from "@openbot/logging";
import type { ProgressInfo, UpdateInfo } from "electron-updater";
import type { UpdateAdapter, UpdateCancellationToken, UpdateCheckOutcome } from "./update-service";

const logger = createOpenBotLogger("update");

export const GITHUB_UPDATE_REPO = "ganddtn40/openbot-infinite";
const RELEASES_LATEST_URL = `https://api.github.com/repos/${GITHUB_UPDATE_REPO}/releases/latest`;
const USER_AGENT = "Openbot-Infinite-Updater";
const REQUEST_TIMEOUT_MS = 30_000;
const PROGRESS_INTERVAL_MS = 200;

type ReleaseFields = Map<string, unknown>;

interface ReleaseAsset {
  readonly name: string;
  readonly size: number;
  readonly url: string;
  readonly digest: string | null;
}

interface PendingUpdate {
  readonly info: UpdateInfo;
  readonly asset: ReleaseAsset;
}

export interface GithubReleaseUpdaterOptions {
  readonly currentVersion: string;
  readonly cacheDirectory: string;
  readonly repo?: string;
  readonly fetch?: typeof fetch;
}

function codedError(message: string, code: string, statusCode?: number): Error {
  return Object.assign(new Error(message), statusCode === undefined ? { code } : { code, statusCode });
}

function fieldsOf(value: unknown): ReleaseFields | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  return new Map<string, unknown>(Object.entries(value));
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

function releaseVersion(tag: string): string | null {
  const version = tag.trim().replace(/^v/iu, "");
  return isValidSemver(version) ? version : null;
}

function selectSetupAsset(release: ReleaseFields, version: string): ReleaseAsset | null {
  const rawAssets = release.get("assets");
  if (!Array.isArray(rawAssets)) return null;
  const expected = `openbot-infinite-${version}-setup.exe`;
  let fallback: ReleaseAsset | null = null;
  for (const raw of rawAssets) {
    const fields = fieldsOf(raw);
    if (!fields) continue;
    const nameValue = fields.get("name");
    const sizeValue = fields.get("size");
    const urlValue = fields.get("browser_download_url");
    const digestValue = fields.get("digest");
    const name = typeof nameValue === "string" ? nameValue : "";
    const size = typeof sizeValue === "number" && Number.isFinite(sizeValue) ? sizeValue : 0;
    const url = typeof urlValue === "string" ? urlValue : "";
    if (!name || basename(name) !== name || !name.toLowerCase().endsWith("-setup.exe") || size <= 0) continue;
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== "https:" || (parsed.hostname !== "github.com" && parsed.hostname !== "www.github.com"))
        continue;
    } catch {
      continue;
    }
    const asset: ReleaseAsset = {
      name,
      size,
      url,
      digest: typeof digestValue === "string" && digestValue.startsWith("sha256:") ? digestValue.slice(7) : null,
    };
    if (name.toLowerCase() === expected) return asset;
    fallback ??= asset;
  }
  return fallback;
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
  readonly #releasesUrl: string;
  readonly #fetch: typeof fetch;
  #pending: PendingUpdate | null = null;
  #downloadedFile: string | null = null;
  #abortDownload: AbortController | null = null;
  #downloadToken: UpdateCancellationToken | null = null;
  #quitAndInstallCalled = false;

  constructor(options: GithubReleaseUpdaterOptions) {
    super();
    this.#currentVersion = options.currentVersion;
    this.#cacheDirectory = options.cacheDirectory;
    this.#releasesUrl =
      options.repo === undefined ? RELEASES_LATEST_URL : `https://api.github.com/repos/${options.repo}/releases/latest`;
    this.#fetch = options.fetch ?? fetch;
  }

  async checkForUpdates(): Promise<UpdateCheckOutcome | null> {
    this.emit("checking-for-update");
    const release = await this.#fetchLatestRelease();
    if (release === null) {
      return { isUpdateAvailable: false, updateInfo: this.#noUpdateInfo() };
    }
    const tagValue = release.get("tag_name");
    const tag = typeof tagValue === "string" ? tagValue : "";
    const version = releaseVersion(tag);
    if (!version) {
      throw codedError(`Release tag ${tag || "(empty)"} is not a SemVer version.`, "ERR_UPDATER_INVALID_RELEASE_FEED");
    }
    const asset = selectSetupAsset(release, version);
    const bodyValue = release.get("body");
    const releaseNotes = typeof bodyValue === "string" ? bodyValue : null;
    const publishedValue = release.get("published_at");
    const releaseDate = typeof publishedValue === "string" ? publishedValue : new Date().toISOString();
    const nameValue = release.get("name");
    const releaseName = typeof nameValue === "string" && nameValue.trim() ? nameValue : tag;
    if (!isNewerRelease(version, this.#currentVersion)) {
      this.#pending = null;
      this.emit("update-not-available", this.#noUpdateInfo());
      return { isUpdateAvailable: false, updateInfo: this.#noUpdateInfo() };
    }
    if (!asset) {
      throw codedError(`Release ${tag} has no Windows Setup executable.`, "ERR_UPDATER_INVALID_RELEASE_FEED");
    }
    const info: UpdateInfo = {
      version,
      files: [{ url: asset.url, sha512: "", size: asset.size }],
      path: asset.url,
      sha512: "",
      releaseName,
      releaseNotes,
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

    const hash = createHash("sha256");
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
    const digest = hash.digest("hex");
    if (asset.digest && asset.digest.toLowerCase() !== digest) {
      await rm(partial, { force: true });
      throw codedError("Update download failed its SHA-256 digest check.", "ERR_UPDATER_DOWNLOAD");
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

  async #fetchLatestRelease(): Promise<ReleaseFields | null> {
    let response: Response;
    try {
      response = await this.#fetch(this.#releasesUrl, {
        headers: {
          "User-Agent": USER_AGENT,
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
        },
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
    } catch (error) {
      throw networkError(error);
    }
    if (response.status === 404) return null;
    if (!response.ok) {
      const message = `GitHub releases returned HTTP ${response.status}.`;
      throw codedError(message, "ERR_UPDATER_HTTP_ERROR", response.status);
    }
    let body: unknown;
    try {
      body = await response.json();
    } catch {
      throw codedError("GitHub releases returned invalid JSON.", "ERR_UPDATER_INVALID_RELEASE_FEED");
    }
    const release = fieldsOf(body);
    if (!release) throw codedError("GitHub release payload is not an object.", "ERR_UPDATER_INVALID_RELEASE_FEED");
    if (release.get("draft") === true || release.get("prerelease") === true) return null;
    return release;
  }
}
