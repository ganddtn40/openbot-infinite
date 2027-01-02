import { spawn as spawnChild } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { InfiniteService } from "./infinite-service";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe("InfiniteService rotation marker", () => {
  let dir: string | null = null;

  afterEach(() => {
    if (dir) rmSync(dir, { recursive: true, force: true });
    dir = null;
  });

  it("notifies once per new rotation marker", async () => {
    dir = mkdtempSync(join(tmpdir(), "infinite-rotation-"));
    let rotated = 0;
    const service = new InfiniteService({
      stateDir: dir,
      binary: () => null,
      onRotated: () => {
        rotated += 1;
      },
      markerPollMs: 10,
    });
    try {
      writeFileSync(join(dir, "rotation-ok"), "1", "utf8");
      await wait(80);
      expect(rotated).toBe(1);
      writeFileSync(join(dir, "rotation-ok"), "2", "utf8");
      await wait(80);
      expect(rotated).toBe(2);
    } finally {
      await service.dispose();
    }
  });

  it("spawns the sidecar in ACP mode so it ignores other hosts' service.json", async () => {
    dir = mkdtempSync(join(tmpdir(), "infinite-spawn-"));
    const port = await new Promise<number>((resolve) => {
      const server = createServer();
      server.listen(0, "127.0.0.1", () => {
        const address = server.address();
        const chosen = typeof address === "object" && address ? address.port : 0;
        server.close(() => resolve(chosen));
      });
    });
    writeFileSync(join(dir, "control.token"), "a".repeat(64), "utf8");
    let spawned = false;
    let captured: Record<string, string | undefined> | undefined;
    const service = new InfiniteService({
      stateDir: dir,
      binary: () => process.execPath,
      baseUrl: `http://127.0.0.1:${port}`,
      pollMs: 5,
      startupMs: 500,
      fetch: async () =>
        spawned
          ? new Response(JSON.stringify({ ok: true, controlProtocol: 3 }), { status: 200 })
          : new Response("", { status: 503 }),
      spawnProcess: (_command, _args, options) => {
        spawned = true;
        captured = options.env;
        return spawnChild(process.execPath, ["-e", "setTimeout(() => {}, 60000)"], {
          stdio: "ignore",
          windowsHide: true,
        });
      },
    });
    try {
      await service.cancel();
      expect(spawned).toBe(true);
      expect(captured?.OPENBOT_ACP).toBe("1");
      expect(captured?.INFINITE_STATE_DIR).toBe(dir);
    } finally {
      await service.dispose();
    }
  });
});
