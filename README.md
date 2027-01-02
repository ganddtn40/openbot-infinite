<h1 align="center">
  <img src="build/icon-production.png" alt="Openbot Infinite" width="168">
  <br>
  Openbot Infinite
</h1>

<p align="center">
  <strong>Your AI workspace, with OpenCode Infinite built in.</strong><br>
  Run agents, manage providers and keep work moving in one local-first Windows desktop app.
</p>

<p align="center">
  <a href="https://github.com/ganddtn40/openbot-infinite/releases/latest"><strong>Download</strong></a>
  &nbsp;·&nbsp;
  <a href="https://openbot-infinite-feedback.vercel.app/">Report a bug or send feedback</a>
</p>

> [!NOTE]
> Openbot Infinite works on your computer with your user account. By default an agent has full access:
> it can change files, run commands and use the network. Open **Permissions** in the agent settings to
> limit an agent to **Workspace only** or **Ask first**.

> [!WARNING]
> OpenBot Infinite features are still under active development, so you may run into bugs or errors.
> Sorry for the inconvenience. Please report any problems through the
> [feedback page](https://openbot-infinite-feedback.vercel.app/).

![Openbot Infinite preview](build/preview.gif)

## What works

- **OpenCode Infinite built in**: the Infinite engine runs from a bundled sidecar with a loopback control
  API. You do not need to install or open the OpenCode Infinite desktop app.
- **Infinite bar**: one row aligned with the chat box. Switch engine mode (Auto, Direct, More), see
  engine status and the active IP, then use Change IP, Fix connection, Auto-rotate, Auto JB, Settings
  and the live token counter.
- **Infinite engines**: built-in WARP tunnel, bundled Tor and Psiphon tunnel core, plus optional
  Lantern, Mullvad, Windscribe, SOCKS, custom proxy and URnetwork routes.
- **Infinite panel**: Status, Settings, Providers and Auto JB sections. Route readiness, provider
  assignment and session status load without hanging.
- **Auto JB**: continues work at a free-tier limit and moves to the next available session.
- **IP rotation**: change the exit IP on demand, on a schedule or on a limit. Fix connection
  reconnects the engine.
- **Marketplace**: browse and install agents and skills.
- **Agents and channels**: agents, channels, threads, routines, workflows, per-agent model, reasoning
  and panel settings, and shared channel chats with delegation and stop, resume and reassign controls.
- **Embedded browser and Computer Use**: a persistent browser agents can open, inspect and control,
  plus optional screen control on Windows through the bundled driver.
- **Local-first workspace**: workspaces, conversations, attachments, settings and browser data stay
  on this computer. Providers, visited pages and installed plugins use the network.
- **Languages**: English, Bahasa Indonesia, Arabic, German, Spanish, French, Hebrew, Italian,
  Japanese, Korean, Dutch, Polish, Portuguese, Russian, Thai, Turkish and Chinese.

## Install

Openbot Infinite supports Windows 10 or newer on x64 systems. Unsigned Linux x64 (AppImage) and
macOS arm64 (DMG/ZIP) builds are published on the same release.

1. Open [Releases](https://github.com/ganddtn40/openbot-infinite/releases/latest).
2. Download `Openbot-Infinite-0.0.17-Setup.exe` to install the app, or
   `Openbot-Infinite-0.0.17-Portable.zip`, unzip it and run `Openbot Infinite.exe` without
   installation.
3. Start **Openbot Infinite**.

Builds are currently unsigned, so Windows SmartScreen can show a prompt and a few VirusTotal
engines flag the installer heuristically. Compare `Get-FileHash <file> -Algorithm SHA256` with the
`SHA256SUMS-windows.txt` asset on the release to verify a download.

The installer downloads and installs the pinned OpenCode 2.6.7 runtime (about 131 MB) during setup, so OpenCode Infinite models are ready on first start. The installer and the app use the Openbot Infinite icon.

## Build from source

Requirements: Windows x64, [Bun](https://bun.sh) 1.4 or newer and Node.js 22 or newer.

```powershell
bun install --frozen-lockfile
bun run dev
```

To make the installer:

```powershell
bun run build
bun x electron-builder --win nsis --x64 --publish never
```

To make the portable ZIP archive:

```powershell
bun run build
bun x electron-builder --win zip --x64 --publish never --config.artifactName=Openbot-Infinite-${version}-Portable.${ext}
```

The output is in `dist/`.

## Project layout

| Path | Contents |
| --- | --- |
| `src/main` | Electron main process, windows, IPC handlers and provider runtimes |
| `src/preload` | Preload bridges for the renderer and embedded pages |
| `src/renderer` | SolidJS desktop interface, including the Infinite bar and panel |
| `src/backend` | Local database, migrations and agent data services |
| `packages/` | Shared contracts, UI components, i18n catalogs, logging and Team client |
| `resources/` | Skills, plugin catalog, agent imports, CLI runtime and the Infinite sidecar |
| `infinite-sidecar`, `infinite-plugin` | Sources for the bundled OpenCode Infinite engine |
| `build/` | Icons, installer configuration and packaged runtime files |
| `scripts/` | Development, build and verification scripts |

## Privacy

Openbot Infinite keeps workspace data on your computer. See [PRIVACY.md](PRIVACY.md) for what is stored
and what can leave the computer.

## Community

- **Questions, ideas and announcements**: [Discussions](https://github.com/ganddtn40/openbot-infinite/discussions)
- **Bug reports and feature requests**: [Issues](https://github.com/ganddtn40/openbot-infinite/issues/new/choose)
- **Contributing**: [CONTRIBUTING.md](CONTRIBUTING.md)
- **Security issues**: report privately through [SECURITY.md](SECURITY.md) — never in a public issue
- **Code of Conduct**: [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)

## Credits

- **Creator**: Lune
- **Maintainer**: [ganddtn40](https://github.com/ganddtn40)
- **Discord**: [Lune.](https://discord.com/users/1548011913173270569)

Thanks to all [contributors](https://github.com/ganddtn40/openbot-infinite/graphs/contributors).

## License

[MIT](LICENSE) — free to use, modify, and distribute, including commercially. See [NOTICE](NOTICE) for third-party components, which remain under their own licenses.
