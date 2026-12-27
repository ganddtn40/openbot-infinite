# Openbot Infinite

A local-first Windows desktop workspace for AI agents with the OpenCode Infinite engine built in. Auto JB, IP rotation, Marketplace agents and skills, the Infinite panel, self-updates and feedback run in one app without opening the OpenCode Infinite desktop app.

Version: **0.0.1** · Creator: **Lune** · Platform: Windows x64

## Features

### OpenCode Infinite built in

- **Infinite bar**: one row aligned with the chat box. Mode switch (Auto / Direct / More), engine status and active IP, Change IP, Fix connection, Auto-rotate, Auto JB, Settings and the live token counter.
- **Infinite panel**: Agents, Providers and Status sections. Auto JB session limits, provider assignment and session status load without hanging.
- **Auto JB**: automatically continues work when a free-tier limit is reached and rotates to the next session.
- **Auto change IP**: rotates the exit IP on a schedule or on a limit; Fix connection reconnects the engine.
- **Marketplace**: browse and install agents and skills.
- **Engine sidecar**: bundled OpenCode Infinite sidecar with loopback control API. No separate OpenCode Infinite app is required.

### Desktop workspace

- Agents, channels, threads, routines, workflows, the embedded browser, Computer Use, Marketplace, Library, Server settings and the rest of the desktop workspace.
- Local-first data: workspaces, conversations, attachments and settings stay on this computer.
- Local interface languages: English, Bahasa Indonesia, Arabic, German, Spanish, French, Hebrew, Italian, Japanese, Korean, Dutch, Polish, Portuguese, Russian, Thai, Turkish, Chinese.

### Updates and feedback

- **Update feed**: the app checks the admin update feed, downloads new installers in the background and installs on restart or on request. What's New loads from the feed with a bundled offline fallback.
- **Feedback**: Help → Report a problem and Send feedback open the feedback site with app version and platform filled in. Reports go to the admin inbox (Supabase or local store).
- **Update manager**: standalone Windows admin app (`OpenbotInfiniteUpdateManager.exe`) that monitors `openbot-hub/openbot` (GitHub), `jekooo/opencode-infinite` (GitLab) and `ganddtn40/openbot-infinite`, shows commit details and sync status, publishes releases and triages feedback.

## Install

1. Download `Openbot Infinite-0.0.1-x64.exe` from [Releases](https://github.com/ganddtn40/openbot-infinite/releases).
2. Run the installer and choose an install folder.
3. Start **Openbot Infinite**. The custom app icon is included in the executable and the installer.

## Updates

The client checks the update feed this order:

1. `OPENBOT_INFINITE_UPDATE_FEED_URL` environment variable.
2. `<userData>/update-feed.json` with `{ "feedUrl": "http://HOST:18200/updates" }` (optional `feedbackUrl` also accepted).
3. Default `http://127.0.0.1:18200/updates`.

To publish a new version, run the update manager, open Publish update, point it at `dist` and add the What's New notes. The feed serves `latest.yml`, the installer, `.blockmap` and `whats-new.json` at `/updates/*`.

## Update manager (admin)

```powershell
# Source
cd admin\update-manager
bun run start

# Or run the compiled portable EXE
.\release\OpenbotInfiniteUpdateManager.exe
```

- Dashboard: `http://127.0.0.1:18200/` — sign in with the token from `data/token.txt` (or `OPENBOT_ADMIN_TOKEN`).
- Feedback page: `http://127.0.0.1:18200/feedback`.
- The compiled EXE embeds the pages and opens a desktop window. Data stays in `data/` next to the EXE.
- Optional environment: `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` store feedback in Supabase; `GITHUB_TOKEN` and `GITLAB_TOKEN` raise API limits; `OPENBOT_ADMIN_PORT`, `OPENBOT_ADMIN_HOST`, `OPENBOT_ADMIN_DATA_DIR`, `OPENBOT_ADMIN_DIST_DIR`.

See [admin/update-manager/README.md](admin/update-manager/README.md).

## Feedback site

The public feedback site is deployed on Vercel at <https://openbot-infinite-feedback.vercel.app/>. It posts to `/api/feedback`, which writes to Supabase table `public.feedback`.

```powershell
cd admin\feedback-web
vercel env add SUPABASE_URL production
vercel env add SUPABASE_SERVICE_ROLE_KEY production
vercel --prod
```

Schema: [admin/feedback-web/supabase/schema.sql](admin/feedback-web/supabase/schema.sql).

## Development

Requirements: Windows x64, Bun 1.4+, Node 24+.

```powershell
bun install
bun run dev              # dev app and local stack
bun run build            # build out/
bun x electron-builder --win nsis --x64 --publish never   # installer in dist/
```

The installer build needs `build/remote-desktop-runtime`, `build/cua-driver/win32/x64` and `.openbot-build/voice/runtime` in place.

Admin server build:

```powershell
cd admin\update-manager
bun run build:exe
```

## Repository layout

| Path | Contents |
| --- | --- |
| `src/` | Desktop main process, preload, backend and renderer sources |
| `packages/` | Shared contracts, UI, i18n, brand and i18n catalogues |
| `resources/infinite-sidecar/` | OpenCode Infinite engine shipped with the app |
| `build/` | App icons, installer resources and runtime payloads |
| `admin/update-manager/` | Update manager server, dashboard, feedback inbox and EXE build |
| `admin/feedback-web/` | Vercel feedback site and Supabase schema |
| `docs/` | Guides and architecture notes |

## License

PolyForm Noncommercial 1.0.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE).

Creator: Lune · Version 0.0.1
