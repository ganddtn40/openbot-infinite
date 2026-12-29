import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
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
});
