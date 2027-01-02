# Changelog

All notable changes to Openbot Infinite are documented here.

## [0.0.19] - 2027-01-02

### Fixed

- Windows auto-update checks no longer use the rate-limited GitHub REST API. The updater reads the release `latest.yml` manifest from the GitHub release download URL, builds the installer URL from it, and verifies the downloaded installer against its SHA-512 digest from the manifest. This fixes the repeated `403` / `check_failed` state seen after installing 0.0.18 from shared or busy IPs.

## [0.0.18] - 2027-01-02

### Fixed

- OpenCode free-limit recovery no longer gets stuck on the "move to another model" card. The host-spawned Infinite sidecar now starts in ACP mode, so it ignores unrelated OpenCode `service.json` hosts, and the control protocol is bumped to 3 so a stale detached sidecar from an older build is retired on launch.
- WARP exit rotation no longer fails with port 40001 in use on Windows after the previous tunnel's connections linger in `TIME_WAIT`; the listener rebinds over `TIME_WAIT` while still refusing ports held by an active listener.
- Sidecar watch-loop rotations now write the `rotation-ok` marker, so the host clears the provider usage-limit hold and resumes held turns.
- Rebuilt the bundled sidecar binary and embedded Infinite plugin bundle.

## [0.0.17] - 2027-01-02

### Fixed

- Restored the missing Infinite bar and settings panel styles in the main window after the upstream merge, fixing the cramped status strip and transparent panel overlay.
- Restored the helper stylesheet for Dynamic Island, Agent Dock and other overlay surfaces, fixing the unstyled Dynamic Island/emoji collision and broken Agent Dock layout.

## [0.0.16] - 2027-01-02

### Added

- Upstream Openbot v0.97.0, v0.98.0, v0.98.1 and v0.99.0 changes, including the updated voice runtimes, remote desktop runtime, workflows and marketplace packages.

### Changed

- OpenCode Infinite plugin updated to v1.3.0 with rebuilt bundled plugin source and sidecar engine.
- Fork defaults preserved: OpenCode first-agent and provider defaults, avatar frame rates, custom lore, Infinite hooks, GitHub release update feed and Openbot Infinite branding.

## [0.0.15] - 2026-12-30

### Fixed

- Openbot Infinite now pins the managed OpenCode runtime to 2.6.7 instead of tracking npm latest.
  Existing installations on OpenCode 2.7.0 are automatically replaced with 2.6.7, and the stale
  2.7.0 copy is removed, so OpenCode Infinite keeps working with the bundled plugin.

## [0.0.14] - 2026-12-29

### Fixed

- OpenCode Infinite free-limit failures (`provider.free-limit`) now hold and requeue the turn
  instead of failing it. When the Infinite engine rotates to a new exit IP, the usage gate clears
  the IP-scoped hold and wakes channels and queued agents so the interrupted work resumes
  automatically on its own turn.
- Under ACP sessions the bundled Infinite plugin rotates the exit IP without pushing a duplicate
  synthetic "continue" turn into the session; OpenBot owns the retry.

### Changed

- The Infinite bar shows the live rotation or recovery message with its attempt counter and polls
  faster while the engine is busy.

## [0.0.13] - 2026-12-29

### Fixed

- Toolless generations used by channel routing, profiles, reviews and background summaries now wait
  for the OpenCode Infinite synthetic continuation after a free-limit failure instead of failing
  immediately with a usage-limit error. Channel leads keep routing after the rotated retry completes,
  so channels no longer pause with "The lead's model reached its usage limit" while the plugin is
  still recovering.

## [0.0.12] - 2026-12-29

### Fixed

- OpenCode Infinite free-limit recovery now works on ACP stdio sessions: the plugin ignores any
  stale local `service.json` endpoint, rotates the IP, compacts when needed, and resumes the same
  chat with a synthetic continuation. The sidecar keeps its IP watchdog running without a host
  endpoint, and the resumed answer is shown in the conversation instead of being dropped as an
  unsolicited turn.
- OpenCode retry metadata for every retry type keeps the turn stall timer alive instead of treating
  a waiting retry as idle.
- User-wide OpenCode MCP servers are disabled inside OpenBot runtimes so they no longer connect in
  every agent workspace, and idle UI polling and avatar animation use less CPU.

## [0.0.11] - 2026-12-29

### Changed

- Updated the bundled OpenCode Infinite plugin source to plugin v0.9.0: brings the TUI sidebar
  panel, signed-manifest update flow, shared panel lines, and the v0.9.0 plugin version metadata
  alongside the built-in WARP tunnel and bundled Tor/Psiphon engine already in the sidecar.
- Kept OpenBot's ACP stdio `handoffLimit` adaptation so limit recovery still runs through the
  plugin's own session channel.

## [0.0.10] - 2026-12-29

### Fixed

- Restored the missing `eventSkipsMessageExtensions` import in the team API server, which could
  throw an uncaught `ReferenceError` in the main process and leave agent message sending and
  reasoning-effort changes failing with "Could not send the message" / "Could not change effort".

## [0.0.9] - 2026-12-29

### Added

- Infinite engine parity with upstream OpenCode Infinite: built-in WARP tunnel, bundled Tor and
  Psiphon tunnel core, refreshed status routes, and the scene, look and egress fixes from upstream.
- Infinite bar and panel polish: route readiness chips, localized route names in status and
  history, full IP tooltip, and a clearer "Refresh models on save" switch.

### Changed

- Lighter production build: Oxc minification, lazy helper surfaces, lazy game and task panels, a
  30-second token poll with a 3-second status poll, and lazy browser relay and schedule panels.
- The Infinite Providers tab clears Refresh models after a successful save.

### Fixed

- A stale "(done)" rotation note no longer appears in the status panel while Infinite is ready.
- The Gate URL no longer wraps mid-address in the status facts grid.
- A failed token poll no longer marks the Infinite bar offline when the engine is reachable.
- Removed stale WireProxy/WARP-engine keys from the translation backlog.

## [0.0.8] - 2026-12-29

### Fixed

- The Dynamic Island, agent dock and other transparent overlay windows no longer paint an opaque
  dark grey rectangle behind themselves. The shared-renderer startup flag from 0.0.7 is gone
  because Chromium painted additional transparent windows in a shared renderer opaque.
- Help > What's new opens the selected version's own notes instead of always showing the newest
  release.

## [0.0.7] - 2026-12-28

### Changed

- Removed the shared-renderer optimization from this release. Chromium painted additional
  transparent windows in a shared renderer opaque, so overlay windows now keep one renderer per
  window again.

### Fixed

- Windows Portable ships as a ZIP archive (`Openbot-Infinite-0.0.7-Portable.zip`) instead of a
  self-extracting EXE, so antivirus engines no longer flag the download as a false positive.
- Help > What's new lists each Openbot Infinite version separately (0.0.1 to 0.0.7) instead of
  merging same-day releases into one entry, and choosing a version opens that version's own notes
  instead of the newest release.
- The Dynamic Island, agent dock and other transparent overlay windows no longer paint an opaque
  dark grey rectangle behind themselves.

## [0.0.6] - 2026-12-28

### Added

- The Windows installer downloads and installs the pinned OpenCode runtime (about 135 MB) during
  setup, so OpenCode Infinite models are available on first start. A failed download does not fail
  Setup.

## [0.0.5] - 2026-12-28

### Fixed

- The What's new header logo and the other in-app logos use the selected logo color and its matching
  eye color, so the black swatch no longer shows white eyes on a white tile.
- OpenCode Infinite no longer shows the "OpenCode Infinite update available" toast. Openbot Infinite
  updates come only from GitHub Releases, and OpenCode Infinite stays available in App Studio and
  workflow agents.
- "Do this after the update" lists post-update actions such as restarting Openbot Infinite instead
  of a release summary.
- Help > What's new shows one Openbot Infinite entry for this release instead of several same-day
  entries.

## [0.0.4] - 2026-12-28

### Added

- Black logo color swatch in the OpenBot Infinite mascot palette (`#121318`, light eyes), with
  matching Windows, macOS and in-app icons.
- README preview GIF of the app.

### Changed

- The OpenCode provider now shows as OpenCode Infinite in the model picker and provider settings.
- Fresh installs start with an OpenCode model (DeepSeek V4.1 Flash Free) instead of Codex.
- Infinite settings match OpenCode Infinite: switches and the WARP engine save immediately, Auto
  route failover has its own switch, and rotation attempts use the 15-50 range (disabled while
  Auto-rotate runs forever).
- The default app and README icon is the white mascot.

### Fixed

- The "What's new in Openbot Infinite" dialog is no longer empty and shows the 0.0.3 and 0.0.4
  release notes.
- Mobile Connect QR instructions match the official Play Store app: sign out first if already
  signed in, then tap Scan QR code on the sign-in screen. Add server and Scan invitation reject
  this code.
- Toggling "Resume paused goals" (and the other Infinite switches) persists immediately.

## [0.0.3] - 2026-12-28

### Fixed

- Mobile Connect QR is larger (240 px) with the full 4-module quiet zone, and the steps now say to
  open the OpenBot app, sign in, and tap Scan QR code.
- Logo color and app icons match the selected swatch for all 10 palette colors again.
- Infinite bar, Auto JB and free-limit auto-resume now run only on OpenCode models.
- Auto resume after a free-model limit rotates the WARP exit IP with the bundled wireproxy tunnel
  and continues the previous request instead of pausing.

## [0.0.2] - 2026-12-28

### Added

- OpenCode Infinite plugin 0.8.0 with 30-day token usage collection in the bundled engine.
- Creator Discord avatar in Settings > Credits.
- Branded Setup welcome page, sidebar, header and Portable startup splash using the mascot.

### Changed

- Updated the core app to OpenBot 0.96.9: faster startup, smoother agent streaming, lower CPU use
  in long chats and channels, and multi-run workflow requests that finish without a new message.
- Logo color choices follow the mascot palette: lavender, green, gold, terracotta, blue, rose, pink,
  beige, gray and white.
- Removed the Early access update setting and its host controls; Openbot Infinite ships from GitHub
  Releases only.
- Portable EXE uses zip payload extraction so it opens much faster.

### Fixed

- Computer Use screenshots on macOS, server reconnect during sign-in, very long reply freezes,
  edited chat files, routine failure status and Telegram messages with other triggers connected.
- Credits card layout now includes the creator avatar.

## [0.0.1] - 2026-12-28

### Added

- OpenCode Infinite engine with the Infinite bar and Infinite panel: engine mode, active IP, Change IP,
  Fix connection, Auto-rotate, Auto JB, Settings and live token count.
- Auto JB, provider assignment and session status in the Infinite panel; Marketplace for agents and
  skills.
- Help → Report a problem and Send feedback open the feedback page with app version and platform.
- Openbot Infinite installer and portable Windows build with the Openbot Infinite icon.

### Changed

- Rebranded to Openbot Infinite. Creator credit: Lune. Version starts at 0.0.1.
- Removed social follow, Discord community and GitHub star prompts.
- The Infinite bar is one row aligned with the chat box and wraps to two rows on narrow windows.
- The Infinite panel has tighter spacing.

### Fixed

- Auto JB, Settings, Providers and Status sections no longer stay in a loading state.
- Status messages show `…` correctly instead of garbled characters.
