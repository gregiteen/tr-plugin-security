---
type: architecture
title: Devices Architecture
description: How src/devices.mjs defines guided device-review profiles, the platform inventory and the user-attested assessment that never counts as automatic verification.
tags: [security, devices, assessment]
sources:
  - id: devices-source
    resource: repo://src/devices.mjs
  - id: devices-tests
    resource: repo://test/devices.test.mjs
---

# Devices Architecture

[`src/devices.mjs`](../../src/devices.mjs) holds the guided checklists for devices that have no native collector. Its answers are always `user-attested`; they are never presented as measured.

## Profiles

`profiles` (`src/devices.mjs:15-54`) defines `ios`, `ipados`, `android`, `chromeos`, `windows` and a derived `chromeos-flex`. Each has a `name`, `limitations` and `checks` (`id`, `title`, `remediation`, `source` URL).

- iOS and iPadOS share seven Apple checks (`updates`, `screen-lock`, `account-recovery`, `lost-device`, `management`, `app-permissions`, `network`). iPhone adds `sharing-safety` and `targeted-threats`; iPad adds only `targeted-threats`.
- Android has eight checks, including `boot-integrity`, `debugging` and `permissions`.
- ChromeOS has seven, including `verified-boot` and `containers`.
- Windows has seven: `updates`, `antivirus`, `firewall`, `encryption`, `boot-integrity`, `screen-lock`, `network`.
- ChromeOS Flex reuses ChromeOS, drops `verified-boot` and `containers`, adds a `boot-integrity` (UEFI Secure Boot) check and an extra limitation.

## Functions

| Function | Behavior | Lines |
| --- | --- | --- |
| `normalizePlatform(value)` | Maps aliases `iphone`→`ios`, `ipad`→`ipados`, `chromebook`→`chromeos`, `win32`→`windows`; throws `Unknown device platform` otherwise. | `src/devices.mjs:56-61` |
| `deviceProfile(value)` | Returns a `structuredClone` of the profile with `schema: 'security-device-profile/v1'`, `evidence: 'user-attested'`, instructions, and outcomes `secure`, `needs-attention`, `unknown`. | `src/devices.mjs:62-65` |
| `platformInventory()` | Returns `security-platforms/v1` listing `darwin`, `linux`, `windows`, `android` (native or limited collectors) and `chromeos`, `chromeos-flex`, `ios`, `ipados` (guided only, `automatic: null`), plus two limitations. | `src/devices.mjs:66-77` |
| `assessDevice(input, { now })` | Validates and scores observations. | `src/devices.mjs:78-94` |

## `assessDevice` rules

- Input keys are limited to `platform`, `deviceId`, `observations`.
- `deviceId` must match `^[\p{L}\p{N} ._()-]{1,80}$`.
- Every observation key must be a known check id; each observation accepts only `status` and `observedAt` (ISO UTC, `YYYY-MM-DDTHH:MM:SS[.mmm]Z`).
- An observation is fresh when its age is between -5 s and 24 h. Stale, missing or `unknown` answers become `state: 'unverified'`; `secure` becomes `user-confirmed`; `needs-attention` becomes `fail`.
- Report status: `at-risk` if any check fails, `incomplete` if any is unverified, else `reviewed`. `verification` is always `user-attested-not-automatically-verified`, and `coverage.automatic` is 0 with `complete: false`.

## Callers

`security platforms` prints the inventory and `security device --platform <p> --device <label> [--stdin|--answers-json JSON]` runs `assessDevice`; input is capped at 8192 bytes and the exit code is 1 unless status is `reviewed` ([CLI reference](cli.md)). The fleet audit routes mobile and ChromeOS mesh peers to `security device` instead of a remote collector ([machines](machines.md)). Tests: [`test/devices.test.mjs`](../../test/devices.test.mjs).
