import { createHash } from "node:crypto";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { createGithubReleaseUpdater } from "./github-update-adapter";

const manifestFor = (version: string, payload: Buffer) => {
  const sha512 = createHash("sha512").update(payload).digest("base64");
  return [
    `version: ${version}`,
    "files:",
    `  - url: Openbot-Infinite-${version}-Setup.exe`,
    `    sha512: ${sha512}`,
    `    size: ${payload.byteLength}`,
    `path: Openbot-Infinite-${version}-Setup.exe`,
    `sha512: ${sha512}`,
    "releaseDate: '2027-01-03T00:00:00.000Z'",
  ].join("\n");
};

function mockFetch(manifest: string, payload: Buffer): (input: string) => Promise<Response> {
  return async (input) => {
    if (input.endsWith("/latest.yml")) return new Response(manifest, { status: 200 });
    return new Response(new Uint8Array(payload), { status: 200 });
  };
}

describe("GithubReleaseUpdater", () => {
  let dir: string | null = null;

  afterEach(() => {
    if (dir) rmSync(dir, { recursive: true, force: true });
    dir = null;
  });

  it("reads the release manifest without the GitHub API and downloads the verified installer", async () => {
    const payload = Buffer.from("installer-bytes");
    const manifest = manifestFor("0.0.19", payload);
    const requests: string[] = [];
    const fetchMock = async (input: string) => {
      requests.push(input);
      if (input.endsWith("/latest.yml")) return new Response(manifest, { status: 200 });
      return new Response(new Uint8Array(payload), { status: 200 });
    };
    dir = mkdtempSync(join(tmpdir(), "openbot-updater-test-"));
    const updater = createGithubReleaseUpdater({
      currentVersion: "0.0.18",
      cacheDirectory: dir,
      repo: "ganddtn40/openbot-infinite",
      fetch: fetchMock,
    });
    const announced: { files?: { url?: string }[] }[] = [];
    updater.on("update-available", (info: { files?: { url?: string }[] }) => {
      announced.push(info);
    });

    const outcome = await updater.checkForUpdates();
    expect(requests).toEqual(["https://github.com/ganddtn40/openbot-infinite/releases/latest/download/latest.yml"]);
    expect(outcome?.isUpdateAvailable).toBe(true);
    expect(outcome?.updateInfo.version).toBe("0.0.19");
    expect(announced[0]?.files?.[0]?.url).toBe(
      "https://github.com/ganddtn40/openbot-infinite/releases/download/v0.0.19/Openbot-Infinite-0.0.19-Setup.exe",
    );

    const downloaded = await updater.downloadUpdate(outcome?.cancellationToken);
    expect(Array.isArray(downloaded)).toBe(true);
    if (!Array.isArray(downloaded)) throw new Error("download result is not a path list");
    expect(downloaded[0]).toBe(join(dir, "Openbot-Infinite-0.0.19-Setup.exe"));
    expect(existsSync(String(downloaded[0]))).toBe(true);
  });

  it("rejects a manifest whose installer hash does not match", async () => {
    const manifest = manifestFor("0.0.19", Buffer.from("good-bytes"));
    const fetchMock = mockFetch(manifest, Buffer.from("bad-bytes!"));
    dir = mkdtempSync(join(tmpdir(), "openbot-updater-test-"));
    const updater = createGithubReleaseUpdater({
      currentVersion: "0.0.18",
      cacheDirectory: dir,
      repo: "ganddtn40/openbot-infinite",
      fetch: fetchMock,
    });

    await updater.checkForUpdates();
    await expect(updater.downloadUpdate()).rejects.toThrow(/SHA-512/);
    expect(existsSync(join(dir, "Openbot-Infinite-0.0.19-Setup.exe"))).toBe(false);
  });

  it("rejects a malformed manifest", async () => {
    const fetchMock = async (_input: string) => new Response("version: not-semver", { status: 200 });
    const updater = createGithubReleaseUpdater({
      currentVersion: "0.0.18",
      cacheDirectory: tmpdir(),
      repo: "ganddtn40/openbot-infinite",
      fetch: fetchMock,
    });
    await expect(updater.checkForUpdates()).rejects.toThrow(/valid version/);
  });
});
