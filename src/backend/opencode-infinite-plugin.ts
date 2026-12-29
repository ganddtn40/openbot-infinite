import { existsSync } from "node:fs";
import { join } from "node:path";
import { OPENCODE_INFINITE_PLUGIN_SOURCE } from "./opencode-infinite-plugin-source";
import type { OpenCodePlugin } from "./opencode-plugin";

const PLUGIN_ID = "openbot-infinite";

/** Infinite engine state lives beside the other OpenBot provider state, never in the
 * installed OpenCode Infinite plugin folder (`%APPDATA%\opencode-infinite-plugin`). */
export function infiniteStateDirectory(providerStateDirectory: string | undefined): string | null {
  if (!providerStateDirectory) return null;
  return join(providerStateDirectory, "infinite");
}

/** Locates the `infinite-sidecar.exe` engine binary (built from `infinite-sidecar/`). */
export function infiniteSidecarBinary(): string | null {
  const exe = process.platform === "win32" ? "infinite-sidecar.exe" : "infinite-sidecar";
  const configured = process.env.INFINITE_SIDECAR?.trim();
  if (configured && existsSync(configured)) return configured;
  if (process.resourcesPath) {
    const packaged = join(process.resourcesPath, "infinite-sidecar", exe);
    if (existsSync(packaged)) return packaged;
  }
  const dev = join(process.cwd(), "resources", "infinite-sidecar", exe);
  return existsSync(dev) ? dev : null;
}

/** Environment read by the OpenCode Infinite plugin (sidecar discovery + isolated state dir). */
export function infinitePluginEnv(providerStateDirectory: string | undefined): Record<string, string> {
  const state = infiniteStateDirectory(providerStateDirectory);
  if (!state) return {};
  const binary = infiniteSidecarBinary();
  return {
    INFINITE_STATE_DIR: state,
    // ACP stdio has no HTTP host; plugin owns recovery and the sidecar must not read service.json.
    OPENBOT_ACP: "1",
    ...(binary ? { INFINITE_SIDECAR: binary } : {}),
  };
}

export const OPENCODE_INFINITE_PLUGIN: OpenCodePlugin = {
  id: PLUGIN_ID,
  source: OPENCODE_INFINITE_PLUGIN_SOURCE,
};
