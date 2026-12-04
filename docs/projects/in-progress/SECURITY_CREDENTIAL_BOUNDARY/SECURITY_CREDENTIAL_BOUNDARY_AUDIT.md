# SECURITY_CREDENTIAL_BOUNDARY — Audit

> **Project Prefix**: `SECURITY_CREDENTIAL_BOUNDARY`
> **Kanban State**: 🏗️ In Progress
> **Author**: Codex
> **Date**: 2026-11-21
> **Audit Status**: Complete
> **Audited commit**: 287e0e1e8a208ad7ef8eadc6fc58748d5f1146ad (Security owner)

---

## Process note

This audit precedes its review documents and any implementation for this project. Existing Auth password-migration and sign-in-runbook work informed the inspection. Their prior source edits, tests and deployment status remain separate. The Security Card project concerns scanner and dashboard behavior. It has its own tracker.

## 1. Scope and method

Assess whether Total Recall can help an owner remediate password warnings without accepting account identities or credential values. Trace the existing browser, Auth, mesh and encrypted transfer paths. The authorized work is source inspection, isolated baselines, documentation, and a separate, selective check for existing Chrome or Apple warning metadata. No browser enrollment, sign-in, secret-vault reads, broad screenshot or AX capture of credential surfaces, password change, export, provider request, live policy change, mesh execution, or deployment.

Audited `tr-plugin-security@287e0e1` (0.4.1), `tr-plugin-auth@327d923` (1.3.7), `tr-plugin-mesh@f8e47d5` (0.3.2) and Core `total-recall@d1f157d4` (including extension 0.2.0). Used `git show HEAD:<path>`, `git grep HEAD`, source line reads and existing fixture tests. The entry controls and data paths below were followed through owner code. Unrelated files and histories were excluded. Read repository AGENTS, actual project-management template and current Security skill. The Security repository has no repo-specific project-management overlay by the shared skill's naming convention. The existing Core overlay informs Core sources.

## 2. Inventory

| Area | Tracked authored path | Bytes |
| --- | --- | ---: |
| Security command and authenticated envelope | Security `cli.mjs` | 42,018 |
| Auth HTTP controls and store helpers | Auth `src/routes/secrets.mjs`, `src/secrets-store.mjs` | 24,922 / 32,278 |
| Provider-console browser adapter | Auth `src/browser-session.mjs` | 17,689 |
| Mesh peer execution and file owner | Mesh `src/core/mesh.mjs`, `src/core/mesh-files.mjs` | 35,702 / 2,283 |
| Chrome panel and model-facing browser tools | Core `extension/sidepanel/sidepanel.js`, `src/server/tools.mjs` | 35,976 / 34,525 |

Other scoped entry sources include Core `extension/manifest.json`, `extension/content-script.js`, `extension/lib/brain-client.js`, `src/server/routes/extension.mjs`, Auth `src/configuration.mjs`, `src/mesh-secrets.mjs`, `src/secrets-sync.mjs`, `src/secrets-gateway.mjs` and `src/crypto.mjs`. Source sizes from `git cat-file -s HEAD:<path>`. The selected generated or runtime state was identified from source. No binary or live secret material was collected.

## 3. Runtime surface

| Surface | Authority and effect | Evidence |
| --- | --- | --- |
| `security status --json` | Reports capabilities and platform coverage. Master key is explicitly unchecked. Eligible for the no-secret status boundary. | Security `cli.mjs:863–877` |
| `GET /api/secrets/list` and catalog | Authenticated with read scope. Decrypts the relevant store in-process. Metadata includes length, fingerprints, and partially displayed value characters. Ineligible for warning collection. | Auth `src/routes/secrets.mjs:106–111,405–415`, `src/secrets-store.mjs:245–279` |
| Dashboard step-up reveal and deployment environment projection | Separate authorized, value-bearing administrator paths. Reveal checks the step-up purpose before returning the value to the client. | Auth `src/routes/secrets.mjs:423,491,637–678`, `src/secrets-env-export.mjs:203,259,366` |
| Mesh list and key routes | Identity plus grants. List returns names only after store metadata enumeration. Per-key reads return the value. Local caller and peer grant rules differ. | Auth `src/routes/secrets.mjs:94–104`, `src/mesh-secrets.mjs:52–86`, Mesh `src/core/mesh-identity.mjs:73–89,112–150` |
| Mesh file push and Security envelope | File push reads explicit bytes and streams them through the authenticated SSH owner. Security encrypt requires stdin and Auth-owned key material. Decrypt requires interactive output and displays plaintext to its operator. | Mesh `src/core/mesh-files.mjs:4–17`, `src/core/mesh.mjs:863–889`, Security `cli.mjs:25–38,784–823` |
| Chrome extension, package download and provider-console automation | Existing extension supports capture, recall and chat. The package download currently embeds a broad Brain credential. Existing provider rotation can drive Chrome or its dedicated automation profile. Neither is the admission path for a website-password action. | Core `extension/manifest.json`, `src/server/routes/extension.mjs:25–62`, Auth `src/browser-session.mjs:54–105`, `src/cli-secret.mjs:1591` |

Auth can run a mesh credential synchronization loop (`src/secrets-sync.mjs:249`). No password-warning collection or browser fill schedule was found in the selected source. Credential carriers in `src/secrets-gateway.mjs:45–115` include owner-configured environment, the private env file, Keychain and, on macOS, launchd. `TR_SECRETS_NO_KEYCHAIN`, `TR_SECRETS_NO_HOST_CARRIER` and an ineligible `TR_ENV_FILE` controlled the fixtures. They do not establish a product-side guarantee. Mesh transport port can be configured through `TR_SERVER_PORT` (`src/mesh-secrets.mjs:141`). No host values were read.

## 4. Data and state

| State | Custody | Permitted audit evidence |
| --- | --- | --- |
| Chrome and Apple password entries and account identifiers | Native password manager and its user verification | No access. Existing warning origin and warning class only if a selective interface already exists. |
| Brain sign-in vs Auth provider credentials | Dashboard sessions are separate from the Auth provider store. Auth store and peer cache use AES-GCM at rest. Authorized value delivery decrypts for the consumer. | Synthetic, disposable fixtures and owner source only. |
| Browser extension preferences and chat | Extension-local settings and session chat history. Grounded input can reach Core chat and saved exchange records. | No browser state read. Source traced from `extension/lib/brain-client.js:32–66`, `extension/sidepanel/sidepanel.js:447–460,522–552` and `src/server/api.mjs:732–748`. |
| Mesh file and envelope | File destination has plaintext bytes unless the caller supplies ciphertext. A Security envelope is ciphertext until a holder of the relevant key decrypts it. | Fixture originals, hashes and destination writes remained inside scratch. SHA-256 verifies transfer bytes. |
| Review evidence | User-review docs containing source findings, counts and sanitized notices | No warning origins, usernames, values, snapshots, vault data or logs were copied into these docs. |

## 5. Integrations

The existing Chrome package declares `activeTab`, `tabs`, a side panel, storage and an HTTP(S) content script. No native messaging permission, dedicated local password broker, or Chrome/Apple credential manager connector appears in the manifest and scoped extension source. Browser permissions and user entry vary by installation. [Chrome Native Messaging](https://developer.chrome.com/docs/extensions/develop/concepts/native-messaging) is a documented integration point for the **proposed** local boundary.

Auth's Google route binds a browser attempt to its OAuth request and uses PKCE in the existing flow. WebAuthn checks origin and RP ID and requests preferred user verification. These are separate from authorization to fill or change a website login (`src/routes/auth.mjs:11`, `src/google-oauth.mjs`, `src/webauthn-store.mjs:131,154–155,193,224–225`). No policy probe or external OIDC request took place. Mesh network identity, SSH access and per-key grants are independent of browser action authorization.

## 6. Security and privacy

1. **No eligible native credential handoff currently verified.** Chrome capture can include the exact page URL, selection and text. Grounding can feed page-derived material to model messages. Core tools can echo typed text or return script results. The Auth provider adapter selects a Chrome target for provider workflows rather than verifying a one-use password grant tied to an exact browser tab, main-frame document and HTTPS origin. The existing capture, chat automation and provider rotation paths are excluded from a credential workflow. Evidence: Core `extension/content-script.js:37–45`, `extension/background.js:102–122`, `extension/sidepanel/sidepanel.js:522–552`, `src/server/tools.mjs:123–151`; Auth `src/browser-session.mjs:54–105,164–182`.
2. **Auth is a provider-key store with authorized value-bearing uses.** The masked fields in store inventory include credential fragments, so even inventory responses are unsuitable for a no-secret task. Backend credential origin binding helps with sending compatible Brain tokens to their intended origins. That control does not establish browser action authorization. The separate working-tree origin draft was excluded from the comparative tests.
3. **Mesh encryption protects transit and cache storage according to each path.** Peer API responders return application values and ordinary consumer code can receive them. The cache may return stale data on non-refusal transport failures; explicit 403/404 responses purge that entry. Grant sync copies allowed values into the follower store. No offline cached value is eligible for a browser action or revocation decision. Evidence: Auth `src/mesh-secrets.mjs:63–76,105–159`, `src/secrets-sync.mjs:69–108`.
4. **Encrypted transfer has an explicit endpoint boundary.** A Security envelope uses scrypt and AES-GCM and can reject a wrong key or tampering. Mesh's base64 payload is an encoding over SSH, with bytes materialized on the destination. Neither mechanism authorizes a destination, proves browser custody, or hides data from the process that decrypts. Mesh uses configured SSH identity and host verification behavior. The test exercised the local fixture receiver and its hash/mode checks, without initiating SSH or verifying live host keys.
5. **Proposed no-secret route.** Start with owner-mediated warning metadata and native tools. Any later site operation requires a separately reviewed local OS-backed broker, explicit one-use authorization and a fail-closed exact tab/origin/frame/document check. Pass no secret to assistant tooling, memory, attachment, log, clipboard, dashboard, cross-node transfer, or broker status. An action receipt may include only approved status.

## 7. Standing-rule conflicts

| Requirement | Existing evidence | Finding |
| --- | --- | --- |
| Metadata-only warning intake | Auth inventory exposes value-derived fragments/fingerprints. No selective current native UI was safely accessible. | S-001, S-002 |
| Native and isolated owner actions | Existing browser and provider automation paths have broader capture/automation scope. | S-003 |
| Preserve custody across hosts | Mesh and explicit decrypt make values available to their respective endpoint processes. | S-004 |
| No unnoticed authority or secret transfer | Existing packaged extension uses a wildcard Brain token. | S-005 |

The full Total Recall edit/test acknowledgement may restore dependencies and works with resolved configured runtime. This lane used local source and isolated documented fixtures with the inherited environment and credential carriers disabled. The scanner was outside scope because it may examine secret material. No credential recipients or release artifacts were created.

## 8. Quality baseline

All runs used clean `git archive` source on the selected arm64 Mac, Node 25.9.0, before any document writes for this project. Scratch contents were cleaned up. Commands below use existing tests and preinstalled dependencies. Exit 0 in every run.

| UTC on 2026-11-21 | Source | Command and result |
| --- | --- | --- |
| 08:41:55 | Auth `327d923` | `node node_modules/vitest/vitest.mjs run test/configuration-connection.spec.mjs test/google-oauth.spec.mjs test/mesh-secrets.spec.mjs test/secrets-sync-grants.spec.mjs test/secrets-env-export.spec.mjs test/secrets-rekey.spec.mjs test/core-browser-session.spec.mjs`. **76/76**. |
| 08:41:55 | Mesh `f8e47d5` | `node --test test/mesh-files.test.mjs` **1/1**. `node node_modules/vitest/vitest.mjs run src/core/mesh-identity.spec.mjs src/core/headscale-policy.spec.mjs` **30/30**. |
| 08:41:56 | Security `287e0e1` | `node --test --test-name-pattern 'status lists|authenticated encryption|ambient master key' test/security.test.mjs`. **3/3**. |
| 08:43:16 | Core `d1f157d4` | `node node_modules/vitest/vitest.mjs run extension/lib/ui-helpers.spec.mjs`. **11/11**, existing pure helper behavior only. |

Observed totals **121 passing**, with no failures or package install. Auth and Mesh used available Vitest 4.1.12 and the preinstalled Core host package 3.50.3. Auth and Mesh committed manifests pin older host dev dependencies (3.49.6 and 3.47.4 respectively). The Mesh Vitest runner and support dependencies came from the Auth checkout. Record this as a scoped compatibility comparison rather than a lockfile-exact suite. SDK/build gates, live operator recovery, active policy, native UI, destination crypto and the full browser credential path are unverified. No pre-existing draft or full release gate is implied. Tests exercised synthetic data, local temporary files or mock probes.

## 9. Debt and dead code

Existing browser helpers and provider adapter tests establish only helper behavior. They supply no browser-password-specific wrong-document, replay, cancellation, source-contamination, or capture isolation proof. Auth inventory documentation should distinguish masked fragments from a genuinely no-value projection. The current envelope decrypt exposes plaintext to an interactive terminal by contract and is outside assistant operation.

## 10. Deploy and operations

Existing scopes ship through their respective owners. This audit deploys nothing. Preserve existing Chrome and Apple custody and obtain exact owner approval before any future pilot. A production pilot must identify the extension/broker boundary, owner recovery and rollback and show that disabling the pilot returns users to their native workflow without removing access. A dashboard-installed extension package is stateful because it issues a credential. No download or token issuance was performed. Headscale/Tailscale state and live grants were excluded.

## 11. Content and product fit

Credential-remediation copy should distinguish "warnings unavailable", "warnings reached", and "no warnings shown". Surface only safe origin/class fields and an explicit authoritative native action. Avoid screenshots, recording and account-detail pages. Desktop status can show the audited Security capability inventory without touching a vault. CLI and UI impact are recorded in [the UX assessment](SECURITY_CREDENTIAL_BOUNDARY_UX_IMPACT.md), a supporting readout created only after this audit and the mandatory document sequence.

**Separate warning-list status, as checked by the coordinating agent.** The connected browser rejected Chrome's internal Password Manager route. No already-open warnings were accessible. Google's desktop instructions describe opening Checkup as starting a check. Apple Passwords provided no selective metadata-only view through the available surface. No native UI was unlocked, no new check was started, and no sites, usernames, or count were collected. The actual list and number are unknown. [Google Password Checkup](https://support.google.com/chrome/answer/9457609?co=GENIE.Platform%3DDesktop&hl=en) · [Apple Passwords security recommendations](https://support.apple.com/guide/passwords/recommendations-mchl506a0d14/mac)

## 12. Findings register

| Audit ID | Project reference | Severity | Finding | Impact | Recommendation and disposition |
| --- | --- | --- | --- | --- | --- |
| A-001 | S-001 | P1-high | Selective, existing warning access unavailable for this session. | No verified remediation list or count. | Keep collection manual and scoped. Capture verified origin/class only if the native surface supports it. |
| A-002 | S-002 | P1-high | Auth inventory opens runtime credentials and exposes value-derived previews. | Using it for warnings could disclose fragments and fingerprints while yielding the wrong inventory. | Exclude Auth metadata routes from this workflow. Review any future allowlisted projection independently. |
| A-003 | S-003 | P1-high | No verified native browser credential broker and no exact targeted action boundary. | Capture, chat, tools and provider automation are unsuitable for input or rotation. | Future isolated synthetic broker proof only after approval. Keep native custody. |
| A-004 | S-004 | P1-high | Peer delivery, export, and explicit envelope decryption have authorized endpoints that see values. | Substituting encryption for custody or action admission could widen access. | Exclude all value-bearing transport and offline cache fallback. |
| A-005 | S-005 | P1-high | Generated extension package includes wildcard Brain scope. | Existing extension identity is too broad for password or warning authority. | Keep that identity separate. Any scope change is an owner-controlled future review. |
| A-006 | S-006 | P2-medium | Chrome helpers and mock tests leave installed and physical-user path unverified. | Local test result can be misread as pilot readiness. | Require new synthetic acceptance and owner-only recovery proof after review. |

## 13. Impact on the requested change

The project can deliver a verified source audit and an owner-review specification. The actual warning list requires an already-calculated, selectively viewable native surface. Implementing site-password operations remains blocked by S-002 through S-006. Scratch baseline success establishes current source behavior only. Chrome and Apple continue to own saved passwords under the proposed design.

## 14. Decisions

| Owner decision | Recommended default | State |
| --- | --- | --- |
| Where should credential custody live? | Keep it in the native managers. Use Total Recall for separately authorized, allowlisted warning evidence only. | Proposed for review |
| Can the current session collect a compromised-site list? | Use an owner-opened view of existing warnings only if the interface can present origin and warning class without further exposure. | Blocked on available UI |
| Will a local action broker be implemented later? | Separate explicit approval, non-production account and synthetic no-secret acceptance only after review. | Awaiting approval |

## Completion checklist

- [x] Sections 1–14 completed, source revisions and evidence recorded.
- [x] Focused pre-change isolated baselines recorded, including host-version and release coverage limits.
- [x] Every finding has a severity and proposed disposition.
- [x] Audit complete for the authorized source-and-fixture scope. Native warning access and implementation remain unavailable or pending.

## Action recording handoff

Record actions for this workstream in the project tracker. The scoped source audit is complete. Native warnings remain unavailable and the count is unknown until the owner opens an existing view limited to approved origins and warning classes, without an agent unlock or a new check.
