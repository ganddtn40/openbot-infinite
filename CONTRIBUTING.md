# Contributing to Openbot Infinite

Thanks for helping improve Openbot Infinite. Bug reports, feature ideas, docs fixes and pull
requests are welcome.

## Before you start

- Search [existing issues](https://github.com/ganddtn40/openbot-infinite/issues) and
  [Discussions](https://github.com/ganddtn40/openbot-infinite/discussions) first.
- Questions, setup help and general ideas belong in
  [Discussions](https://github.com/ganddtn40/openbot-infinite/discussions). Use
  [Issues](https://github.com/ganddtn40/openbot-infinite/issues/new/choose) for confirmed bugs
  and concrete feature requests.
- Report security vulnerabilities privately as described in [SECURITY.md](SECURITY.md). Do not
  open a public issue for a vulnerability.
- By participating you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Development setup

Openbot Infinite targets Windows 10+ x64 and needs [Bun](https://bun.sh) 1.4 or newer and
Node.js 22 or newer.

```powershell
bun install --frozen-lockfile
bun run dev
```

Keep builds and the Infinite engine local:

- `infinite-plugin/` contains the OpenCode Infinite plugin source. Rebuild the bundle before
  committing plugin changes:
  `bun build infinite-plugin/index.ts --target node --format esm --external @opencode/plugin --external @opencode/client --outfile infinite-plugin/index.bundle.js`
- `infinite-sidecar/` contains the Rust sidecar and its vendored `infinite-core` crate. If you
  change Rust sources, rebuild the sidecar and update `resources/infinite-sidecar/`.
- Do not edit generated directories such as `out/`, `dist/`, `node_modules/` or `target/`.

## Checks

Run the checks that cover your change before opening a pull request:

```powershell
bun run typecheck:renderer
bun run check:ui
bun run verify:preload
bun x vitest run
bun run build
```

For installer or portable builds:

```powershell
bun x electron-builder --win nsis --x64 --publish never
bun x electron-builder --win zip --x64 --publish never --config.artifactName=Openbot-Infinite-${version}-Portable.${ext}
```

`bun run typecheck:node` currently reports pre-existing unrelated errors in
`scripts/build-remote-desktop-runtime.ts`; mention that in your PR if it is the only failure.

## Pull requests

- Keep each pull request focused on one change. Avoid unrelated formatting or refactors.
- Explain what changed and why, and link the issue it closes when there is one.
- Include screenshots or short recordings for visible UI changes.
- Note the commands you ran and their results.
- Never commit secrets, tokens, personal profile data or captured user conversations.
- Maintainer releases follow the version and changelog flow in `CHANGELOG.md`,
  `README.md` and `src/renderer/src/features/updates/whats-new-releases.json`; do not bump the
  version unless a maintainer asks.

## License

By contributing, you agree that your contributions are licensed under the repository's
[PolyForm Noncommercial 1.0.0](LICENSE) license.
