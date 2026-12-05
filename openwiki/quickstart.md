---
type: guide
title: Quickstart Guide
description: Entry point to the Security plugin wiki, with the first commands to run and links to every architecture page.
tags: [onboarding, guide, OpenWiki, security]
sources:
  - id: readme
    resource: repo://README.md
  - id: manifest
    resource: repo://plugin.json
---

# Quickstart Guide

This wiki documents the `security` plugin (version 0.4.4) for Total Recall: machine, device, source and website assessments. Commands are declared in [`plugin.json`](../plugin.json) and implemented in [`cli.mjs`](../cli.mjs).

## First commands

```sh
total-recall security platforms --json
total-recall security device --platform iphone --device "Demo iPhone" --json
total-recall security machine --json
total-recall security scan <source-directory> --json
```

`platforms` lists native and guided coverage. `device` starts a manual review whose answers stay user-attested. The full workflow is in the repository [README](../README.md#quick-start).

## Pages

- [Architecture Overview](architecture/overview.md): module map and shared principles.
- [CLI and plugin manifest reference](architecture/cli.md): every subcommand, effect and exit code.
- [Devices Architecture](architecture/devices.md): guided device profiles and assessment rules.
- [Machine, fleet and plugin audits](architecture/machines.md): native collectors, SSH repair, mesh fleet and plugin audit.
- [Scanner Architecture](architecture/scanner.md): rules, limits and coverage findings.
- [Website defense suite](architecture/website-defense.md): proof of work, CSRF, rate limiting, header audit and `createSiteShield`.

Directory indexes: [wiki index](index.md), [architecture index](architecture/index.md).

## Further reading

- [`DESIGN.md`](../DESIGN.md) for Home panel design tokens.
- [`skills/security/SKILL.md`](../skills/security/SKILL.md) for the operational skill.
