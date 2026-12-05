---
type: architecture
title: Scanner Architecture
description: How src/scanner.mjs statically inspects a source tree for credential and code-evaluation risks and reports coverage gaps as findings instead of aborting.
tags: [security, scanning, static-analysis]
sources:
  - id: scanner-source
    resource: repo://src/scanner.mjs
  - id: scanner-cli
    resource: repo://cli.mjs
  - id: scanner-tests
    resource: repo://test/security.test.mjs
---

# Scanner Architecture

[`src/scanner.mjs`](../../src/scanner.mjs) exports one function, `scanSource(targetPath)`. It resolves the target with `fs.realpathSync`, walks it, and returns an array of findings. Findings carry a location and a rule identifier only; the detail text is the fixed string `Review owning source; matched content withheld` (`src/scanner.mjs:50`).

## Traversal

- Directories named `node_modules`, `.git`, `dist`, `coverage`, `memory-vault`, `memory-derived`, `sessions`, `.cache`, `.venv` or `__pycache__` are skipped (`src/scanner.mjs:10`).
- Only files matching `.js`, `.mjs`, `.cjs`, `.ts`, `.tsx`, `.py`, `.sh`, `.bash`, `.ps1`, `.json`, `.env`, `.yaml`, `.yml`, or a `.env` / `.env.*` file name are read (`src/scanner.mjs:24`).
- Lines that begin (after whitespace) with `//`, `*` or `/*` are ignored (`src/scanner.mjs:39`).
- Files under `test/`, `tests/` or `fixtures/` directories, and files named `*.test.*` or `*.spec.*`, are treated as test files. Rules marked "non-test" below do not apply to them (`src/scanner.mjs:36`).

## Coverage limits are findings

Limits no longer abort the scan or silently skip input; each one becomes a `HIGH` finding so an empty result cannot be mistaken for full coverage (`src/scanner.mjs:25-34`).

| Rule | Trigger |
| --- | --- |
| `uninspected-symlink` | A symbolic link is met; it is reported, not followed (line 0). |
| `oversized-file-unscanned` | A matching file is larger than `MAX_BYTES` = 2,097,152 bytes. |
| `coverage-limit-reached` | The count of matching files exceeds `MAX_FILES` = 20,000; traversal stops and the finding's file is `.`. |

## Content rules

| Rule | Severity | Applies to |
| --- | --- | --- |
| `code-evaluation` (`eval(`, `new Function(`) | CRITICAL | all files |
| `private-key-material` (PEM `PRIVATE KEY` header) | CRITICAL | all files |
| `embedded-credential` (api key / secret / password / token assigned a quoted literal of 16+ characters) | HIGH | all files |
| `dynamic-credential-source-review` (`process.env[key]`, `env[name]`, etc.) | HIGH | non-test |
| `synthetic-provider-or-signing-default` (`fallback_geo`, `fallback_rev`, `fallback_place`, `fallback_route`, `tr-tickets-default-secret`) | HIGH | non-test |
| `ambient-credential-bypass-review` (`process.env.*API_KEY/SECRET/TOKEN/PASSWORD`) | HIGH | non-test |
| `python-ambient-credential-review` (`os.getenv` / `os.environ` of such names) | HIGH | non-test |
| `shell-ambient-credential-review` (`$NAME`, `${NAME}`, `$env:NAME` in `.sh`, `.bash`, `.ps1`) | HIGH | non-test |
| `core-secret-ownership` (importing Total Recall `secrets-store`, `secrets-gateway` or `crypto` modules) | HIGH | non-test |
| `credential-default-review` (secret/passphrase/password expression with `||` or `??` and a string default) | HIGH | non-test |

Finding shape: `{ file, line, rule, severity, detail }`, with `file` relative to the scan root (`src/scanner.mjs:50`).

## Callers

- `security scan [path] [--json]` calls it through `scanPath`; the default target is `.`. The exit code is 1 when any CRITICAL or HIGH finding exists ([`cli.mjs`](../../cli.mjs) `scanCommand`). See [CLI reference](cli.md).
- `security audit` runs it on the working directory and keeps only CRITICAL and HIGH findings.
- `security plugins` runs it on each installed plugin directory; see [Machine, fleet and plugin audits](machines.md).
- A thrown error (for example a missing path) reaches the CLI dispatcher, which prints `{"status":"failed",...}` and exits 1 (`cli.mjs` `run`).

## Example

```javascript
import { scanSource } from '../src/scanner.mjs';
const findings = scanSource('/path/to/project');
```

Tests are in [`test/security.test.mjs`](../../test/security.test.mjs).
