---
type: reference
title: CLI and plugin manifest reference
description: The total-recall security subcommands, their effects and exit codes, as declared in plugin.json and dispatched by cli.mjs.
tags: [security, cli, reference, plugin]
sources:
  - id: manifest
    resource: repo://plugin.json
  - id: cli-source
    resource: repo://cli.mjs
---

# CLI and plugin manifest reference

[`plugin.json`](../../plugin.json) declares plugin id `security`, version 0.4.4, CLI command `security` with handler [`cli.mjs`](../../cli.mjs), the Home panel `tr-security-home` (`ui/home.js`) and the skill [`skills/security/SKILL.md`](../../skills/security/SKILL.md). Runtime modules are `machines`, `scanner`, `website` (`cli.mjs`), `devices`, `windows` and `android`. Secrets: `SECURITY_MASTER_KEY` and `CHALLENGE_SECRET_KEY`, both optional and stored through the auth plugin. The dependency pins are `@gregiteen/ssss-cli` 0.14.8 and dev `total-recall-brain` 3.52.20 ([`package.json`](../../package.json)).

`run` (`cli.mjs:909`) defaults to `status`, prints usage for `help`, `--help` or `-h`, exits 2 for an unknown subcommand, and turns a thrown error into `{"status":"failed","operation":...}` with exit 1.

| Subcommand | Effect | Behavior and exit code |
| --- | --- | --- |
| `status` | read | Suite summary including `platformInventory()`. |
| `platforms` | read | Platform inventory ([devices](devices.md)). |
| `device` | write | Guided review; exit 1 unless `reviewed`. |
| `android --serial` | read | ADB property read; always exit 1 ([machines](machines.md)). |
| `machine [--apply-permissions]` | write | Exit 1 unless status `passed`. |
| `network` | read | Same audit as `machine`; rejects `--apply-permissions`. |
| `fleet [--target h]`, `secure-all` | read, write | Exit 1 unless `passed`; `secure-all --apply` is rejected. |
| `harden [--apply-permissions]` | write | Without the flag prints a plan (`applied_count: 0`). |
| `audit` | read | File modes, SAST, plugins; exit 1 unless passed. |
| `scan [path]` | read | [Scanner](scanner.md); exit 1 on CRITICAL or HIGH. |
| `plugins` | read | Exit 1 unless `passed`; `--harden` fails. |
| `encrypt --stdin`, `decrypt <payload>` | write, read | AES-256-GCM with scrypt key derived from `SECURITY_MASTER_KEY`; payload format `trsec:v1:salt:iv:tag:ciphertext`; passphrases in argv are rejected and decryption needs an interactive terminal. |
| `token status`, `token set --stdin` | write | Checks or saves the master key (32 bytes minimum) via the auth store. |
| `challenge`, `bot-mitigate`, `site-audit`, `site-shield`, `probe` | mixed | See [Website defense suite](website-defense.md). |

## Home panel

`ui/home.js` defines `SecurityHome`, an "Evidence desk" with buttons for machine, network, fleet, plugins, audit and harden, plus forms for mesh target, source scan, website probe, device review and Android serial. Its allowed assessment actions are `machine`, `network`, `fleet`, `plugins`, `audit`, `harden`, `probe`, `scan`, `device` and `android` (`ui/home.js:20`). Design tokens are in [`DESIGN.md`](../../DESIGN.md).
