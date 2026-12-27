# Openbot Infinite — Update Manager

Standalone admin server and desktop app for Openbot Infinite.

- Monitors three sources: `openbot-hub/openbot` (GitHub, upstream), `jekooo/opencode-infinite` (GitLab, upstream) and `ganddtn40/openbot-infinite` (GitHub, own repo).
- Shows commits, releases, full commit details (message, files, patch, additions/deletions) and sync status between the own repo and the upstreams.
- Receives problem reports and ideas at `/feedback` and `/api/feedback`; stores them in Supabase when configured, otherwise in `data/feedback.json`.
- Publishes installers to `/updates` (`latest.yml`, `.exe`, `.blockmap`) and updates `/updates/whats-new.json` for every client.
- Serves the dark violet dashboard at `/` and the public feedback page at `/feedback`.

## Run

```powershell
cd admin\update-manager
bun run start
```

Defaults: `http://127.0.0.1:18200`, data in `admin/update-manager/data/`. First start creates `data/token.txt` and prints the token. Sign in at `http://127.0.0.1:18200/` with that token.

## Build the desktop EXE

```powershell
cd admin\update-manager
bun run build:exe
```

Output: `release/OpenbotInfiniteUpdateManager.exe` (embedded dashboard and feedback pages, custom app icon, desktop window in Edge/Chrome app mode). On launch it uses `data/` next to the EXE unless `OPENBOT_ADMIN_DATA_DIR` is set. If port 18200 is already served by a running instance, it opens that instance instead of failing. Set `OPENBOT_ADMIN_NO_OPEN=1` to skip the window.

## Environment

| Variable | Default | Purpose |
| --- | --- | --- |
| `OPENBOT_ADMIN_PORT` | `18200` | Listen port |
| `OPENBOT_ADMIN_HOST` | `127.0.0.1` | Use `0.0.0.0` to serve LAN clients |
| `OPENBOT_ADMIN_TOKEN` | generated in `data/token.txt` | Admin API / dashboard token |
| `OPENBOT_ADMIN_DATA_DIR` | `data` beside the app | Token, state, feedback, published files |
| `OPENBOT_ADMIN_DIST_DIR` | `dist` | Default build output folder for Publish |
| `OPENBOT_ADMIN_UPSTREAM_REPO` | `openbot-hub/openbot` | GitHub upstream `owner/repo` |
| `OPENBOT_ADMIN_OPENCODE_REPO` | `jekooo/opencode-infinite` | GitLab upstream project path |
| `OPENBOT_ADMIN_OWN_REPO` | `ganddtn40/openbot-infinite` | Own GitHub repository |
| `GITHUB_TOKEN` / `GH_TOKEN` | cached `gh auth token` | GitHub API rate limit |
| `GITLAB_TOKEN` | none | GitLab API rate limit |
| `SUPABASE_URL` / `OPENBOT_SUPABASE_URL` | none | Supabase project URL for feedback |
| `SUPABASE_SERVICE_ROLE_KEY` / `OPENBOT_SUPABASE_KEY` | none | Supabase service role key |

The three repositories can also be changed in the dashboard under Monitor settings; values are stored in `data/state.json`.

## Publish a build

1. Build the installer in the repo root (`bun run build`, then `bun x electron-builder --win nsis --x64 --publish never`); artifacts land in `dist/`.
2. Start the update manager.
3. Dashboard → Publish update → build folder `dist` → What's New notes (Markdown headings `Added`, `Changed`, `Fixed`) → Publish & push to clients.

CLI equivalent:

```powershell
bun run publish -- --dist ..\..\dist --notes-file releases\0.0.1.md
```

Publish reads `latest.yml`, verifies every referenced file and `.blockmap`, copies them to `data/updates/` and `data/releases/<version>/`, prepends the release to `data/updates/whats-new.json`, and records history in `data/state.json`.

## Endpoints

Public:

- `GET /` — admin dashboard (token in browser localStorage)
- `GET /feedback?kind=bug|idea` — feedback form
- `POST /api/feedback` — `{kind,title,description,contact?,appVersion?,platform?}` (rate limited per IP)
- `GET /updates/*` — static feed with `Range` + `HEAD` support
- `GET /updates/whats-new.json` — release notes for clients
- `GET /api/updates/manifest`, `GET /healthz`

Admin (`Authorization: Bearer <token>`):

- `GET /api/admin/status`
- `POST /api/admin/upstream/check`, `POST /api/admin/upstream/seen`
- `GET /api/admin/repo/:source/commit/:sha`
- `PUT /api/admin/settings`
- `POST /api/admin/publish`
- `GET /api/admin/feedback`, `PATCH /api/admin/feedback/:id`, `DELETE /api/admin/feedback/:id`

## Supabase feedback

Run `admin/feedback-web/supabase/schema.sql`, then set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` before starting the manager. The dashboard shows `Supabase` instead of `local file` in the Feedback inbox.

## Client side

Openbot Infinite resolves its update feed in this order:

1. `OPENBOT_INFINITE_UPDATE_FEED_URL`
2. `<userData>/update-feed.json` (`feedUrl`, `adminUrl`, `url`; optional `feedbackUrl`)
3. Default `http://127.0.0.1:18200/updates`

What's New reads `/updates/whats-new.json` and falls back to the bundled notes when the feed is unreachable. Help → Report a problem / Send feedback opens the feedback site (`https://openbot-infinite-feedback.vercel.app/` by default, override with `OPENBOT_INFINITE_FEEDBACK_URL` or `feedbackUrl` in `update-feed.json`).
