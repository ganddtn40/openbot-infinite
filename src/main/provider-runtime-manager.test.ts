import { createHash } from "node:crypto";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import lockValue from "../../native-runtime.lock.json";
import { parseAgentRuntimeLock } from "../../scripts/agent-runtime-lock";
import { runCauseEffect } from "../backend/effect-boundary";
import { ProviderRuntimeManager } from "./provider-runtime-manager";

const lock = parseAgentRuntimeLock(lockValue);
const cleanups: Array<() => Promise<void> | void> = [];

afterEach(async () => {
  for (const cleanup of cleanups.splice(0).reverse()) await cleanup();
});

function sha256(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

describe("provider runtime version pin", () => {
  it("auto-replaces a newer OpenCode runtime with the locked version", async () => {
    const root = await mkdtemp(join(tmpdir(), "openbot-opencode-pin-"));
    cleanups.push(() => rm(root, { recursive: true, force: true }));
    const installed = join(root, "opencode", "win32-x64", "2.7.0");
    await mkdir(join(installed, "bin"), { recursive: true });
    const files = {
      "bin/opencode.exe": "newer runtime",
      LICENSE: "license text",
      "opencode-package.json": JSON.stringify({
        layoutVersion: 1,
        version: "2.7.0",
        target: "win32-x64",
        executable: "bin/opencode.exe",
      }),
    };
    for (const [name, content] of Object.entries(files)) await writeFile(join(installed, name), content);
    await writeFile(
      join(installed, "openbot-install.json"),
      JSON.stringify({
        layoutVersion: 1,
        runtime: "opencode",
        version: "2.7.0",
        target: "win32-x64",
        files: Object.fromEntries(Object.entries(files).map(([name, content]) => [name, sha256(content)])),
      }),
    );

    const artifact = lock.opencode.artifacts["win32-x64"];
    const pinnedArchive = `${lock.opencode.registry}/${artifact.package}/-/${artifact.asset}`;
    let providerOn = false;
    let sawPinnedArchive: () => void = () => {};
    const fetched = new Promise<void>((resolve) => {
      sawPinnedArchive = resolve;
    });
    const manager = new ProviderRuntimeManager({
      root,
      platform: "win32",
      architecture: "x64",
      lock,
      isProviderOn: () => providerOn,
      availableDiskBytes: async () => Number.MAX_SAFE_INTEGER,
      fetchImpl: async (input) => {
        if (String(input) === pinnedArchive) sawPinnedArchive();
        return new Response("unreachable", { status: 503 });
      },
    });
    cleanups.push(() => runCauseEffect(manager.stop()));

    await runCauseEffect(manager.initialize());
    expect(manager.getStatus().providers.opencode).toMatchObject({ phase: "ready", version: "2.7.0" });
    providerOn = true;
    manager.startUpdateChecks();
    await fetched;
  });
});
