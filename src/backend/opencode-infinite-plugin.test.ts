import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { openCodeConfigEnv } from "./opencode-config";
import { infinitePluginEnv, infiniteStateDirectory, OPENCODE_INFINITE_PLUGIN } from "./opencode-infinite-plugin";

describe("infinite engine plugin wiring", () => {
  it("keeps the sidecar state under the provider state directory", () => {
    expect(infiniteStateDirectory(undefined)).toBeNull();
    expect(infiniteStateDirectory(join("root", "provider-state"))).toBe(join("root", "provider-state", "infinite"));
    const env = infinitePluginEnv(join("root", "provider-state"));
    expect(env.INFINITE_STATE_DIR).toBe(join("root", "provider-state", "infinite"));
  });

  it("registers the bundled OpenCode Infinite plugin in the OpenCode config", () => {
    const env = openCodeConfigEnv({}, () => [], null, { infinite: "file:///plugin/openbot-infinite" });
    expect(JSON.parse(env.OPENCODE_CONFIG_CONTENT ?? "{}")).toMatchObject({
      plugins: ["file:///plugin/openbot-infinite"],
    });
    expect(OPENCODE_INFINITE_PLUGIN.id).toBe("openbot-infinite");
    expect(OPENCODE_INFINITE_PLUGIN.source).toContain('id: "opencode.infinite"');
    expect(OPENCODE_INFINITE_PLUGIN.source).toContain('hook("retry"');
  });
});
