# OpenBot + OpenCode Infinite engine

This tree is OpenBot 0.96.8 copied 1:1 from upstream commit
`6baae47cf5ee793779b5765ed248bb99208fc98b`
(`https://github.com/openbot-hub/openbot`), with the OpenCode Infinite engine
(`https://gitlab.com/jekooo/opencode-infinite`, plugin v0.7.2) grafted onto its
OpenCode provider path.

## What was added

### `infinite-sidecar/` (Rust engine, unmodified upstream source)

Copied from `opencode-infinite/plugin/sidecar`:

- `src/` (control API on `127.0.0.1:18130`, forward-proxy gate on `127.0.0.1:18120`)
- `vendor/infinite-core`, `vendor/infinite-tokens`
- `Cargo.toml`, `Cargo.lock`

Built with `cargo build --release` (rustc 1.100.1 MSVC). The release binary is
staged at `resources/infinite-sidecar/infinite-sidecar.exe` (6.96 MB) and shipped
through `electron-builder.yml` (`extraResources` -> `infinite-sidecar`).

### `infinite-plugin/` (OpenCode plugin, upstream source + bundle)

Copied from `opencode-infinite/plugin/src` (plugin v0.7.2, GPL-3.0-only). It is
the full plugin: `provider.free-limit` retry hook, auto-resume of limit-failed
sessions, egress identity rotation, sidecar lifecycle, `infinite` slash command,
DeepAI/OmniRoute/prompt-cache host hooks, token accounting, stop gate.

Bundled with:

```
bun build infinite-plugin/index.ts --outfile infinite-plugin/index.bundle.js \
  --target node --format esm --external @opencode/plugin --external @opencode/client
```

`@opencode/plugin` and `@opencode/client` stay external because the OpenCode
runtime injects them when loading plugins (verified against OpenCode 2.4.1).

### Backend glue

| File | Change |
| --- | --- |
| `src/backend/opencode-infinite-plugin-source.ts` | Generated: bundled plugin source as a TS string. Rebuild with `scripts/build-infinite-plugin.ps1`. |
| `src/backend/opencode-infinite-plugin.ts` | `OPENCODE_INFINITE_PLUGIN` plugin manifest, `infiniteStateDirectory()` -> `<provider-state>/infinite`, `infinitePluginEnv()` -> `INFINITE_STATE_DIR` + `INFINITE_SIDECAR`. |
| `src/backend/opencode-config.ts` | `OpenCodePluginAddresses.infinite` and includes it in the OpenCode `plugins` array written into `OPENCODE_CONFIG_CONTENT`. |
| `src/backend/provider-drivers.ts` | OpenCode driver writes the plugin via `writeOpenCodePlugin()` and adds `infinitePluginEnv()` to the child env (`createClient` only; profile generation stays untouched). |
| `electron-builder.yml` | packages `resources/infinite-sidecar` into `resources/infinite-sidecar`. |
| `src/backend/opencode-infinite-plugin.test.ts` | Vitest coverage for state dir, config plugin list and bundled source marker. |
| `scripts/build-infinite-plugin.ps1` | Rebuilds the bundle and regenerates the embedded source. |
| `.gitignore` | ignores `infinite-sidecar/target/`. |
| `biome.json` | excludes vendored `infinite-plugin`, `infinite-sidecar` and the generated plugin source from OpenBot lint/format (`check:staged` hook). |

At runtime, when the OpenCode CLI version is >= 2 and OpenBot has a provider
state directory, OpenBot writes:

```
<userData>/provider-state/opencode/openbot-infinite/index.js
<userData>/provider-state/opencode/openbot-infinite/package.json
```

and launches OpenCode ACP with:

```
INFINITE_STATE_DIR=<userData>/provider-state/infinite
INFINITE_SIDECAR=<resources>/infinite-sidecar/infinite-sidecar.exe
```

The plugin starts `infinite-sidecar.exe`; the sidecar writes `control.token` and
its data into the isolated Infinite state directory (never into the installed
`%APPDATA%\opencode-infinite-plugin` folder). On `provider.free-limit` the plugin
rotates the exit IP and retries the same request; sidecar env sync through the gate
proxy is applied to the OpenCode process. The upstream `infinite` slash command is
available inside OpenCode.

## Desktop control API (main process proxy)

`InfiniteService` (`src/main/infinite-service.ts`) starts or adopts the sidecar
and talks to its loopback control API at `127.0.0.1:18130` with the bearer token
from `<userData>/provider-state/infinite/control.token`. The renderer never calls
the loopback API directly; it goes through 23 IPC endpoints in the `infinite` group
(`packages/contracts/src/ipc-endpoints.ts`, handlers in
`src/main/ipc/infinite-handlers.ts`, decoders in `src/preload/infinite-decoding.ts`,
preview mock in `src/renderer/src/preview/mock-infinite.ts`): snapshot, tokens,
history, diagnostics, checkIp, setMode, setOptions, resetDefaults, newIp,
fixConnection, cancel, stopForever, clearBurned, providers, saveProviders,
deepAiLogin, agentsMd, setAgentsEnabled, setAgentsContent, resetAgentsContent,
agentsPresets, agentsPreset, saveAgentsPreset, deleteAgentsPreset.

The service adopts a healthy sidecar (`controlProtocol === 2`), otherwise retires
a conflicting `infinite-sidecar` process, spawns the bundled binary with
`INFINITE_STATE_DIR`, and polls health for up to 20 s. `setOptions` reads current
options and posts the merged object (patch keys exclude `burned` and `autoRoute`).
Non-2xx JSON with `{ok:false,message}` surfaces that message; all other failures use
`error.infinite.*` keys in `packages/i18n/src/messages/en/error/infinite.ts`.

## Desktop UI

The Infinite bar renders inside `ConversationView` for local `opencode` agents
(`src/renderer/src/features/infinite/InfiniteBar.tsx`): mode chips (Auto/Direct
plus an expanded row for all 11 modes), status/IP button, Change IP, Fix
connection, Auto-rotate switch, Auto JB, Settings and token total. It polls
snapshot and tokens every 3 s while visible.

The panel (`InfinitePanel.tsx`) has four tabs:

- **Status** (`InfiniteStatusSection.tsx`): engine state, IP, active route,
  proxy, burned IP count, gate, available routes, Change IP / Fix connection /
  Check IP / Cancel switch / Stop forever / Clear used IPs / Copy diagnostics,
  token totals, and recent route history.
- **Settings** (`InfiniteSettingsSection.tsx`): auto connect, auto-rotate,
  resume paused goals, attempts, country, custom proxy, rotate URL, VPN
  locations, SOCKS list, WARP engine, stable WARP, fail closed, chain proxies via
  WARP, save and reset defaults.
- **Providers** (`InfiniteProvidersSection.tsx`): DeepAI connect/status/API key
  and OmniRoute URL/key/refresh, save providers.
- **Auto JB** (`InfiniteAgentsSection.tsx`): enable switch, instructions
  textarea with length counter, save/reset, bundled and custom presets
  (apply/save/delete), file path.

UI strings live in the `infinite` i18n area (English and Indonesian translated;
other locales fall back to English and are listed in `untranslated.json`).
Styling is token-only in `src/renderer/src/features/infinite/infinite.css`.

## Build and run

```
bun install
bun run typecheck:node
bun x vitest run src/backend/opencode-infinite-plugin.test.ts
bun run build            # electron-vite build
bun run dev              # desktop app
```

Sidecar rebuild (if `infinite-sidecar/` changes):

```
cd infinite-sidecar
cargo build --release
copy target\release\infinite-sidecar.exe ..\resources\infinite-sidecar\infinite-sidecar.exe
```

Plugin rebuild:

```
powershell -NoProfile -ExecutionPolicy Bypass -File scripts\build-infinite-plugin.ps1
```

## Verification performed

- OpenBot tree matches upstream file count (14,837 files copied, `.git` excluded).
- `bun install`: 1,654 packages installed.
- `cargo build --release` in `infinite-sidecar/`: finished clean (upstream
  vendored `infinite-core` has 7 unused-`Result` warnings; no errors).
- `opencode acp` (OpenCode 2.4.1) with the generated plugin folder + env:
  ACP `initialize` + `session/new` succeeded and the sidecar started; isolated
  state dir contained `control.token`, `infinite.json`, `recent-status.json`,
  `agents-md`.
- `opencode --standalone run` with the plugin path: plugin loaded
  (`loading plugin ... openbot-infinite`) and produced a reply.
- `bun run typecheck:node`: exit 0.
- `bun run build` (electron-vite main + preload + renderer): built in 16.51s.
- `bun x vitest run src/backend/opencode-infinite-plugin.test.ts`: 2 passed.
- `scripts/build-infinite-plugin.ps1`: rebuilds bundle and generated source (exit 0).
- `bun x vitest run src/preload/infinite-decoding.test.ts`: 3 passed.
- `bun x vitest run src/main/ipc-channel-coverage.test.ts`: 14 passed.
- `bun run check:ui` and `bun run i18n:check`: exit 0.
- `bun run typecheck:node` and `bun run typecheck:renderer`: exit 0.

## Limits and notes

- Only `infinite-sidecar.exe` (Windows x64) was built and staged. macOS/Linux
  builds need their own sidecar binary placed in `resources/infinite-sidecar/`.
- The sidecar still uses upstream fixed loopback ports `18130` (control) and
  `18120` (gate). Do not run the installed "OpenCode Infinite Rune" plugin sidecar
  at the same time; the two will contend for the same ports.
- OpenBot's OpenCode profiles workspace confinement is macOS-only
  (`canConfineProcesses()`); on Windows it does not restrict the sidecar.
- The `infinite` slash command still lives in OpenCode/its plugin surface; the
  OpenBot bar and panel are an additional control surface over the same sidecar.
  The bar only appears for local `opencode` agents when the desktop bridge is
  present.
- Upstream license discrepancy: `opencode-infinite` README says MIT, while its
  `LICENSE`, `plugin/package.json`, `infinite-core/Cargo.toml` say GPL-3.0-only.
  Treated as GPL-3.0-only here. OpenBot itself remains under
  PolyForm-Noncommercial-1.0.0. Nothing was removed or relicensed.
- OpenBot's `package.json` still says version 0.96.8 and PolyForm license; upstream
  notices and LICENSE files are untouched.
