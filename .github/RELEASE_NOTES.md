<!-- Update this file before tagging a release: it becomes the top of the release notes.
     Keep it short and benefit-first. The download table and verification section are added
     automatically by .github/workflows/release.yml. -->

## What's new

- **Free-limit recovery that actually resumes** — when a free model hits its usage limit, the exit IP rotates, the hold clears, and your interrupted turn resumes automatically on the same model, in the same chat.
- **Reliable auto-update on Windows** — update checks no longer fail on GitHub API rate limits; the app reads the release manifest directly and verifies the installer digest.
- **Cleaner engine startup** — stale background sidecars are retired on launch and the WARP tunnel rebinds its proxy port cleanly after restarts.
