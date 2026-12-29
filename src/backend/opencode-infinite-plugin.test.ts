import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { openCodeDisabledMcpServers } from "./opencode-agent-defaults";
import { openCodeConfigEnv } from "./opencode-config";
import { infinitePluginEnv, infiniteStateDirectory, OPENCODE_INFINITE_PLUGIN } from "./opencode-infinite-plugin";

describe("infinite engine plugin wiring", () => {
  it("keeps the sidecar state under the provider state directory", () => {
    expect(infiniteStateDirectory(undefined)).toBeNull();
    expect(infiniteStateDirectory(join("root", "provider-state"))).toBe(join("root", "provider-state", "infinite"));
    const env = infinitePluginEnv(join("root", "provider-state"));
    expect(env.INFINITE_STATE_DIR).toBe(join("root", "provider-state", "infinite"));
    expect(env.OPENBOT_ACP).toBe("1");
  });

  it("registers the bundled OpenCode Infinite plugin in the OpenCode config", () => {
    const env = openCodeConfigEnv({}, () => [], null, { infinite: "file:///plugin/openbot-infinite" });
    expect(JSON.parse(env.OPENCODE_CONFIG_CONTENT ?? "{}")).toMatchObject({
      plugins: ["file:///plugin/openbot-infinite"],
    });
    expect(OPENCODE_INFINITE_PLUGIN.id).toBe("openbot-infinite");
    expect(OPENCODE_INFINITE_PLUGIN.source).toContain('id: "opencode.infinite"');
    expect(OPENCODE_INFINITE_PLUGIN.source).toContain('hook("retry"');
    expect(OPENCODE_INFINITE_PLUGIN.source).toContain('process.env.OPENBOT_ACP === "1"');
    expect(OPENCODE_INFINITE_PLUGIN.source).toContain('ROTATION_MARKER = "rotation-ok"');
    expect(OPENCODE_INFINITE_PLUGIN.source).toMatch(/if \(ACP_HOSTLESS\)\s+return;\s+await ctx\.session\.synthetic/);
  });

  it("disables user-wide MCP servers in the OpenBot OpenCode config layer", () => {
    const root = mkdtempSync(join(tmpdir(), "openbot-opencode-config-"));
    try {
      const folder = join(root, "opencode");
      mkdirSync(folder, { recursive: true });
      writeFileSync(
        join(folder, "opencode.json"),
        JSON.stringify({
          mcp: {
            servers: {
              studio: { type: "local", command: ["studio-mcp", "--stdio"], environment: { TOKEN: "secret" } },
              cloud: { type: "remote", url: "https://mcp.example.test/mcp", headers: { Authorization: "secret" } },
            },
          },
        }),
      );
      const env = openCodeConfigEnv({}, () => [], null, {}, openCodeDisabledMcpServers({ XDG_CONFIG_HOME: root }));
      expect(JSON.parse(env.OPENCODE_CONFIG_CONTENT ?? "{}")).toMatchObject({
        mcp: {
          servers: {
            studio: { type: "local", command: ["studio-mcp", "--stdio"], disabled: true },
            cloud: { type: "remote", url: "https://mcp.example.test/mcp", disabled: true },
          },
        },
      });
      expect(env.OPENCODE_CONFIG_CONTENT).not.toContain("TOKEN");
      expect(env.OPENCODE_CONFIG_CONTENT).not.toContain("Authorization");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});
