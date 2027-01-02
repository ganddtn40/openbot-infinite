<h1 align="center">
  <img src="build/icon-production.png" alt="Openbot Infinite" width="168">
  <br>
  Openbot Infinite
</h1>

<p align="center">
  <strong>The free, open-source AI coding workspace that keeps going when free models hit their limit.</strong><br>
  Multi-agent desktop app with OpenCode Infinite built in — unlimited free-model sessions, no API key needed to start.
</p>

<p align="center">
  <a href="https://github.com/ganddtn40/openbot-infinite/releases/latest"><img src="https://img.shields.io/github/v/release/ganddtn40/openbot-infinite?label=latest%20release" alt="Latest release"></a>
  <a href="https://github.com/ganddtn40/openbot-infinite/releases"><img src="https://img.shields.io/github/downloads/ganddtn40/openbot-infinite/total" alt="Downloads"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green" alt="MIT License"></a>
  <img src="https://img.shields.io/badge/platforms-Windows%20%7C%20macOS%20%7C%20Linux-blue" alt="Windows, macOS, Linux">
</p>

<p align="center">
  <a href="https://github.com/ganddtn40/openbot-infinite/releases/latest"><strong>Download for Windows, macOS &amp; Linux</strong></a>
  &nbsp;·&nbsp;
  <a href="https://openbot-infinite-feedback.vercel.app/">Report a bug or send feedback</a>
</p>

![Openbot Infinite preview](build/preview.gif)

## Why Openbot Infinite

Free AI models are great — until you hit the usage limit in the middle of a task. Openbot Infinite is built around that moment: when a free-tier limit hits, the built-in Infinite engine rotates the connection and resumes the same chat automatically, so your agents keep working instead of stopping.

- **100% free to start** — built-in OpenCode Infinite free models, no API key and no subscription required. Bring your own providers if you want.
- **No limits, no interruptions** — Auto JB and IP rotation recover from free-tier limits and resume the interrupted turn on their own.
- **Multi-agent work** — agents, channels, threads, routines and workflows, with per-agent model and reasoning settings, shared channel chats, delegation, and stop / resume / reassign controls.
- **Marketplace** — browse and install community agents and skills.
- **Embedded browser + Computer Use** — a persistent browser agents can open, inspect and control, plus optional screen control on Windows.
- **Local-first** — workspaces, conversations, attachments, settings and browser data stay on your computer.
- **17 languages** — English, Bahasa Indonesia, Arabic, German, Spanish, French, Hebrew, Italian, Japanese, Korean, Dutch, Polish, Portuguese, Russian, Thai, Turkish and Chinese.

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

Download the latest build for your system from
[**Releases**](https://github.com/ganddtn40/openbot-infinite/releases/latest):

| System | File |
| --- | --- |
| Windows 10+ (x64) | `Openbot-Infinite-<version>-Setup.exe`, or `Openbot-Infinite-<version>-Portable.zip` (unzip and run `Openbot Infinite.exe`, no installation) |
| macOS (Apple Silicon) | `.dmg` or `.zip` |
| Linux (x64) | `.AppImage` (`chmod +x` it, then run) |

The Windows installer also downloads and installs the pinned OpenCode runtime (about 131 MB) during
setup, so the free Infinite models are ready on first start.

> [!NOTE]
> Builds are currently unsigned, so Windows SmartScreen and macOS Gatekeeper warn on first launch —
> on Windows choose **More info → Run anyway**, on macOS right-click the app and choose **Open**.
> A few VirusTotal engines also flag the installer heuristically. To verify a download, compare its
> SHA-256 hash with the `SHA256SUMS-*.txt` asset on the release, e.g. on Windows:
> `Get-FileHash <file> -Algorithm SHA256`.

## FAQ

**Is it really free?**
Yes. The built-in OpenCode Infinite models are free and need no API key. You can also connect your
own providers and models if you prefer.

**What happens when I hit a free-model limit?**
Auto JB moves to the next available session and the Infinite engine rotates the exit IP; the
interrupted turn is held, requeued and resumed automatically in the same chat.

**How is this different from OpenCode?**
OpenCode is the engine; Openbot Infinite is a full desktop workspace around it — multi-agent
channels, a marketplace of agents and skills, an embedded browser, routines and workflows — with
the Infinite free-model engine built in, so there is nothing extra to install.

**Is my data sent anywhere?**
Workspace data stays on your computer. Model providers, pages the browser visits and plugins you
install use the network. See [PRIVACY.md](PRIVACY.md) for details.

**Which systems are supported?**
Windows 10 or newer (x64) is the primary target; unsigned Linux x64 (AppImage) and macOS arm64
(DMG/ZIP) builds are published on the same release.

## Good to know

> [!NOTE]
> Openbot Infinite works on your computer with your user account. By default an agent has full access:
> it can change files, run commands and use the network. Open **Permissions** in the agent settings to
> limit an agent to **Workspace only** or **Ask first**.

> [!WARNING]
> Openbot Infinite is under active development, so you may run into bugs or errors.
> Please report any problems through the
> [feedback page](https://openbot-infinite-feedback.vercel.app/) — reports directly shape the next release.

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

---

<p align="center">
  If Openbot Infinite saves you from a usage limit, consider leaving a ⭐ — it helps more people find the project.
</p>
