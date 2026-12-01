---
type: component
title: Devices Architecture
description: Handles device security profiles, assessments, and platform inventory for guided and automatic security checks.
tags: [security, devices, assessment]
verified:
  - by: openwiki/0.7.3
    at: 2026-11-12T20:59:19.487Z
sources:
  - id: openwiki-source-f93961589de2c95f9703fca7
    resource: repo://src/devices.mjs
  - id: openwiki-source-11e7fc412ffdb7d963731ec5
    resource: repo://test/devices.test.mjs
generated: { by: "openwiki/0.7.3", at: "2026-11-12T20:59:19.487Z" }
---

## Overview
The Devices component is responsible for managing device security profiles, performing assessments, and maintaining a platform inventory. It supports both guided and automatic security checks, ensuring devices adhere to security baselines without compromising sensitive information.

## Key Functions

### `normalizePlatform`
Standardizes platform identifiers by mapping aliases (e.g., `iphone` to `ios`) and validates them against known platforms. Throws an error for unrecognized values.

**Evidence:**
- [repo://src/devices.mjs#L62-L65](repo://src/devices.mjs#L62-L65)

### `deviceProfile`
Returns a structured security profile for a given platform, including checks and limitations. Ensures the profile is a deep copy to prevent unintended mutations.

**Evidence:**
- [repo://src/devices.mjs#L66-L69](repo://src/devices.mjs#L66-L69)

### `platformInventory`
Lists all supported platforms, their automatic and guided assessment capabilities, and highlights the limitations of each.

**Evidence:**
- [repo://src/devices.mjs#L70-L81](repo://src/devices.mjs#L70-L81)

### `assessDevice`
Validates input fields, checks observations against the platform's profile, and assesses the device's security status. Enforces strict validation of observations and their timestamps.

**Evidence:**
- [repo://src/devices.mjs#L82-L98](repo://src/devices.mjs#L82-L98)

## Testing
The component includes comprehensive tests to ensure:
- Guided platforms start unverified and full manual answers do not pass automatic coverage.
- Invalid inputs (e.g., forged evidence, arbitrary notes) are rejected.
- Native checks for Windows and Android are validated.
- Mobile mesh peers receive device review routes.
- CLI guides reject fake proofs without exposing secrets.

**Evidence:**
- [repo://test/devices.test.mjs#L5-L71](repo://test/devices.test.mjs#L5-L71)
