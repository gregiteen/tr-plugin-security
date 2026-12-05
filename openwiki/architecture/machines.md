---
type: architecture
title: Machine, fleet and plugin audits
description: How the machine, Windows, Android, SSH-permission, fleet and plugin audits collect evidence and compute status.
tags: [security, machines, fleet, ssh, plugins, windows, android]
sources:
  - id: machines-source
    resource: repo://src/machines.mjs
  - id: windows-source
    resource: repo://src/windows.mjs
  - id: android-source
    resource: repo://src/android.mjs
  - id: cli-source
    resource: repo://cli.mjs
---

# Machine, fleet and plugin audits

## `auditMachine` ([`src/machines.mjs:50`](../../src/machines.mjs))

Returns `security-machine/v1` with `checks`, `listeners`, `permissions` and `coverage`. `win32` delegates to `auditWindows`, `android` to `auditAndroid`; other platforms than `darwin`/`linux` return `status: 'incomplete'` with reason `unsupported-platform`. Commands run through `runCheck` (`spawnSync`, 8 s timeout, stderr never captured).

| Platform | Checks |
| --- | --- |
| macOS | `firewall` (`socketfilterfw`), `disk-encryption` (`fdesetup`), `gatekeeper` (`spctl`), `system-integrity` (`csrutil`), `automatic-updates` (`softwareupdate --schedule`; off is `review`) |
| Linux | `firewall` (`ufw status`), `disk-encryption` (`findmnt` + `lsblk -s`, `crypt` ancestry; otherwise `review`), `automatic-updates` (`unattended-upgrades.service`; at best `review`) |
| both | `ssh-permitrootlogin=no`, `ssh-passwordauthentication=no`, `ssh-permitemptypasswords=no`, `ssh-pubkeyauthentication=yes` from `sshd -T`; `listening-ports` (TCP), `udp-bindings`; `ssh-file-permissions` |

Check states: `pass`, `fail`, `review`, `unavailable`, `not-applicable`. Overall `status`: `at-risk` if any fail, `incomplete` if any unavailable, `review-required` if any review, else `passed`. `parseListeners` classifies endpoints as `all-interfaces`, `loopback` or `interface`.

## SSH permissions

`sshPermissions` inspects `~/.ssh` (expected `0700`) and regular files named `id_*`, `config`, `authorized_keys` (expected `0600`); it reads metadata only and skips symlinks. `hardenSshPermissions` opens each file with `O_NOFOLLOW`, checks inode, device and owner, `fchmod`s to the expected mode and verifies; failures are reported per file. It is triggered by `security machine --apply-permissions` (macOS/Linux only) or `security harden --apply-permissions` ([`cli.mjs`](../../cli.mjs) `machineCommand`, `hardenCommand`). `security network` is read-only and rejects `--apply-permissions`.

## Windows ([`src/windows.mjs`](../../src/windows.mjs))

Fixed PowerShell queries: firewall profiles (Domain, Private, Public), Defender status, BitLocker on the system drive, `Confirm-SecureBootUEFI`, TCP listeners and UDP endpoints. A `patch-currency` check is always `unavailable`, so a Windows report is at best `review-required`, never `passed`. No recovery keys are collected.

## Android ([`src/android.mjs`](../../src/android.mjs))

Reads `ro.boot.verifiedbootstate`, `ro.boot.flash.locked`, `ro.crypto.state` and `ro.build.version.security_patch` through `getprop`, or through `adb -s <serial> shell getprop` when a serial is given. The serial must match `^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$` and already appear as `device` in `adb devices`. A `device-settings-review` check is always `unavailable`, so the status is `at-risk` or `incomplete`; `security android --serial <s>` always sets exit code 1.

## Fleet (`auditFleet`, `src/machines.mjs:122`)

Loads the mesh plugin with `loadOwner('mesh','mesh')`, requires `isMeshAvailable()`, and walks `getMeshPeers({ includeSelf: true })` sequentially, optionally filtered by `--target` hostname or IP. Offline peers and mobile/ChromeOS peers (`ios`, `ipados`, `android`, `chromeos`, `chromeos-flex`) are reported `unavailable`, the latter with a pointer to `security device`. Remote peers run `total-recall security machine --json` through `execMeshCommand` (120 s); exit codes 0 and 1 are accepted. The report is rejected unless schema, identity, a timestamp no older than 180 s, state values and the coverage and status arithmetic are consistent. Result schema is `security-fleet/v1`. `security secure-all` rejects `--apply` and otherwise runs the fleet audit.

## Plugin audit (`auditPlugins`, `cli.mjs:427`)

Uses the host's `discoverPlugins` (requires `TR_PACKAGE_ROOT`), flags missing auth integration (HIGH) and a missing `auth:session:verify` grant (MEDIUM) for plugins with routers or secrets, and adds [scanner](scanner.md) findings. Status per plugin is `vulnerable`, `review-required`, `passed` or `error`. `--harden` throws: manifests are never rewritten. `security audit` combines `0600` checks for `.agent/secrets.enc` and `.agent/config/webauthn.json`, high-severity scan findings and plugin results.
