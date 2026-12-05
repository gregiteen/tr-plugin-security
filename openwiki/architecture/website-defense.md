---
type: architecture
title: Website defense suite
description: Proof-of-work challenges, bot scoring, CSRF tokens, rate limiting, header audit and the createSiteShield middleware.
tags: [security, website, csrf, rate-limit, proof-of-work, headers]
sources:
  - id: cli-source
    resource: repo://cli.mjs
  - id: shield-source
    resource: repo://src/site-shield.mjs
---

# Website defense suite

Implemented in [`cli.mjs`](../../cli.mjs) with the middleware in [`src/site-shield.mjs`](../../src/site-shield.mjs). Signing uses `SECURITY_MASTER_KEY` (at least 32 bytes) read from the auth plugin's secret store; remote challenge verification uses `CHALLENGE_SECRET_KEY`.

## Components

- **Proof of work**: `createPowChallenge(difficulty 1-6, default 3)` returns salt, expiry (5 minutes), HMAC-SHA256 signature and a zero prefix. `verifyPowChallenge` checks bounds, expiry, signature (timing-safe) and `SHA-256(salt:nonce)` prefix. `solvePowChallenge` tries up to 10,000,000 nonces. CLI: `security challenge create|verify|test`.
- **Bot risk** (`evaluateBotRisk`): honeypot +80, elapsed under 400 ms +50 (under 800 ms +25); with `--token`, Turnstile siteverify (3 s timeout) subtracts 60 on success, adds 60 on rejection and 70 when unreachable. Score at least 70 is `block`, at least 30 `challenge`, else `allow`.
- **CSRF**: `generateCsrfToken(session)` returns `timestamp:hmac`; `verifyCsrfToken` enforces a 1 hour TTL by default.
- **Rate limit**: `checkRateLimit` is a sliding window (defaults 60 requests per 60 s, capacity 10,000 keys), in memory.
- **Header audit**: `auditWebsiteUrl` sends a `HEAD` request (5 s, redirects are errors) to an HTTPS URL without credentials, query or fragment, and scores six headers: CSP (-25), HSTS (-20), `X-Content-Type-Options` (-15), `X-Frame-Options` (-15), `Referrer-Policy` (-10), `Permissions-Policy` (-10). Grades: A+ at 95, A 85, B 75, C 60, D 45, else F. `security site-audit <url>` exits 1 unless every check passes; the report's `coverage` is `HTTP response headers only`.
- **Probe**: `security probe --url <https-url>` reports presence of five headers (8 s timeout) and exits 1 if any is absent.
- **Snippet**: `security site-shield` prints a Helmet snippet; its JSON states `installed: false` and `runtime_export: 'website:createSiteShield'`.

## `createSiteShield` / `websiteMiddleware`

`createSiteShield(options)` binds the signing key and calls `websiteMiddleware` ([`src/site-shield.mjs:21`](../../src/site-shield.mjs)). Required: `origin` (HTTPS, or loopback HTTP) and `getSessionId`; optional `getClientId` (defaults to the remote address), `getBotSignals`, `maxRequests` (60), `windowMs` (60,000), `capacity` (10,000), `difficulty` (3). Limits are validated (maxRequests at most 10,000, capacity at most 100,000, windowMs at most 3,600,000, difficulty at most 6).

Per request it sets CSP, HSTS, `X-Frame-Options: DENY`, `nosniff`, referrer and permissions policies, then:

1. rate-limits by client (429 with `Retry-After`);
2. passes safe methods (GET, HEAD, OPTIONS) through, except the CSRF route;
3. rejects `Sec-Fetch-Site: cross-site` or a mismatched `Origin` (403);
4. serves `GET /_security/csrf` to authenticated sessions;
5. requires a valid `X-CSRF-Token` when a session exists;
6. blocks bot verdict `block` (403); for anonymous requests or verdict `challenge`, requires a valid `X-TR-Proof` (`salt:difficulty:expires:signature:nonce`) bound to client, session, method and URL, and rejects replayed nonces; otherwise responds 403 with a fresh challenge.

Failures inside the middleware return 503. Replay and rate state are process-local.
