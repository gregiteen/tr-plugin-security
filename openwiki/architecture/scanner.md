---
type: component
title: Scanner Architecture
description: Security scanner component that inspects source code for vulnerabilities and embedded credentials.
tags: [security, scanning, static-analysis]
verified:
  - by: openwiki/0.7.3
    at: 2026-11-12T20:59:19.487Z
sources:
  - id: openwiki-source-c789b5ad4cea6a62fca7f4b1
    resource: repo://src/scanner.mjs
  - id: openwiki-source-b4ea4648e3c7cdcccdae0f13
    resource: repo://test/security.test.mjs
generated: { by: "openwiki/0.7.3", at: "2026-11-12T20:59:19.487Z" }
---

# Scanner Architecture

The scanner is a security-focused static analysis tool that inspects source code for vulnerabilities, embedded credentials, and other security risks. It operates as a standalone utility within the system, designed to identify potential issues without exposing sensitive data in its findings.

## Responsibilities

- **Source Code Inspection**: Scans files in a target directory for security vulnerabilities and embedded credentials.
- **Pattern Matching**: Uses predefined rules to detect risky patterns such as hardcoded secrets, private keys, and dynamic credential sourcing.
- **Coverage Management**: Limits resource usage by skipping non-source directories and enforcing size constraints on scanned files.
- **Findings Reporting**: Generates a structured report of security findings without including matched content to avoid leaking sensitive data.

## Key Mechanisms

### File System Traversal
The scanner recursively traverses the target directory, skipping common non-source directories (e.g., `node_modules`, `.git`) and files exceeding size limits. Symbolic links are reported as findings to ensure coverage transparency.

### Rule Application
Each file is inspected line-by-line, with rules applied to detect:
- Hardcoded credentials (e.g., API keys, passwords).
- Private key material.
- Dynamic credential sourcing (e.g., `process.env` usage).
- Code evaluation patterns (e.g., `eval`, `new Function`).
- Default credential values.

### Findings Structure
Findings include:
- File path (relative to the target root).
- Line number (0 for file-level issues).
- Rule identifier and severity.
- A generic detail message (matched content is intentionally omitted).

## Configuration and Limits
- **File Size Limit**: Files larger than 2MB are skipped (`MAX_BYTES`).
- **File Count Limit**: Scanning stops after 20,000 files (`MAX_FILES`).
- **Skipped Directories**: Common build, cache, and dependency directories are excluded.

## Integration
The scanner is invoked programmatically via the `scanSource` function, which accepts a target path and returns an array of findings. It is designed for use in security audits and CI/CD pipelines.

## Example Usage
```javascript
import { scanSource } from '../src/scanner.mjs';

const findings = scanSource('/path/to/project');
console.log(findings);
```

## Security Considerations
- **No Sensitive Data Exposure**: Findings report rule matches without including the matched content.
- **Resource Limits**: Prevents denial-of-service by limiting file size and count.
- **Symbolic Link Handling**: Reports but does not follow symbolic links to avoid unexpected traversal.

## Testing
The scanner's behavior is validated in security test suites, ensuring it correctly identifies and reports vulnerabilities while adhering to its safety constraints. Tests cover:
- Rule accuracy (e.g., detecting hardcoded secrets).
- Resource limit enforcement.
- Symbolic link handling.
- Coverage reporting for skipped files.
