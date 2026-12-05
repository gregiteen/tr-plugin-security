---
type: architecture
title: Architecture Overview
description: High-level map of the Security plugin's modules, from the CLI dispatcher to device profiles, machine collectors, the source scanner and the website defense suite.
tags: [security, architecture, devices, machines]
sources:
  - id: manifest
    resource: repo://plugin.json
  - id: cli-source
    resource: repo://cli.mjs
  - id: devices-source
    resource: repo://src/devices.mjs
  - id: machines-source
    resource: repo://src/machines.mjs
---

# Architecture Overview

The plugin (`security`, version 0.4.4 in [`plugin.json`](../../plugin.json)) is a Total Recall CLI namespace. [`cli.mjs`](../../cli.mjs) dispatches every `total-recall security <subcommand>` to one of these modules:

| Module | Role | Page |
| --- | --- | --- |
| [`src/devices.mjs`](../../src/devices.mjs) | Guided, user-attested checklists for iOS, iPadOS, Android, ChromeOS, ChromeOS Flex and Windows; platform inventory | [Devices](devices.md) |
| [`src/machines.mjs`](../../src/machines.mjs) | Native macOS/Linux collector, SSH permission repair, fleet audit through the mesh plugin | [Machines](machines.md) |
| [`src/windows.mjs`](../../src/windows.mjs), [`src/android.mjs`](../../src/android.mjs) | Windows PowerShell and Android property collectors, called by `auditMachine` | [Machines](machines.md) |
| [`src/scanner.mjs`](../../src/scanner.mjs) | Static source scanner producing redacted findings | [Scanner](scanner.md) |
| `cli.mjs` and [`src/site-shield.mjs`](../../src/site-shield.mjs) | Encryption, proof of work, bot scoring, CSRF, rate limiting, header audit, middleware | [Website defense](website-defense.md) |
| `ui/home.js` | `tr-security-home` evidence desk | [CLI reference](cli.md) |

## Shared principles

- **Evidence is separated by kind.** Native checks report `pass`/`fail`/`review`/`unavailable`; guided answers are `user-attested` and never raise automatic coverage. A report is `passed` only when every check was observed and passed.
- **Credentials belong to the auth plugin.** `SECURITY_MASTER_KEY` and `CHALLENGE_SECRET_KEY` are read through the auth plugin's secret store (`resolveSecret` in `cli.mjs`); no passphrase is accepted in argv.
- **Other plugins are loaded through the host.** `loadOwner` (`src/machines.mjs:116`) loads the mesh and auth plugin modules; the plugin audit needs `TR_PACKAGE_ROOT`.
- **Findings never contain matched secret values.**
- **Failures are explicit.** A thrown error prints `{"status":"failed",...}` and exits 1.

Start from [Quickstart](../quickstart.md) for the page index.
