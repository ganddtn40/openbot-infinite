# Security Policy

## Supported versions

Security fixes are provided for the latest published release of Openbot Infinite and the
current `main` branch. Older releases may not receive fixes; upgrade to the latest release from
[Releases](https://github.com/ganddtn40/openbot-infinite/releases/latest).

## Report a vulnerability privately

Do not report security vulnerabilities through public GitHub issues, Discussions or Discord.

Use GitHub's private vulnerability reporting for this repository:

1. Open the [Security Advisories page](https://github.com/ganddtn40/openbot-infinite/security/advisories/new).
2. Describe the issue, affected version or commit, and the impact.
3. Include reproduction steps, proof-of-concept details, and any suggested fix or mitigation.

If GitHub's private reporting form is unavailable, contact the maintainer
[@ganddtn40](https://github.com/ganddtn40) privately and share only the minimum needed to
establish a secure channel.

## What to include

- Affected version, installer or portable ZIP, and Windows version
- Component involved (Electron main/preload/renderer, Infinite plugin, `infinite-sidecar`,
  bundled Tor/Psiphon binaries, or update flow)
- Clear reproduction steps or a minimal proof of concept
- Expected vs. actual behavior
- Potential impact (for example: local privilege use, credential exposure, remote code
  execution, data loss, or update tampering)
- Whether the issue is already public or known to others

Please redact API keys, access tokens, personal data and real user conversation content from
logs and screenshots.

## Scope

In scope:

- Openbot Infinite application code, preload bridges, installation and update handling
- `infinite-plugin/` and the embedded plugin bundle
- `infinite-sidecar/` and vendored `infinite-core` changes
- Packaging and release artifacts published by this repository

Out of scope unless caused by a change in this repository:

- Vulnerabilities in third-party upstream services, providers or optional external clients
- Issues that require a rooted device or an attacker who already controls the user's Windows
  account or local profile
- Missing security hardening that has no concrete impact
- Social engineering or denial-of-service without a practical, reproducible impact

## Our process

- Reports are acknowledged as soon as possible, usually within 3 business days.
- We investigate, keep you updated on progress, and coordinate disclosure timing with you.
- Once a fix is released, we publish a GitHub Security Advisory where appropriate and credit
  the reporter unless you ask to stay anonymous.
- Please give us a reasonable window to fix the issue before public disclosure.

This project does not currently offer a paid bug bounty. Good-faith research and responsible
disclosure are appreciated.
