# Mid-Level Smells, Security, Data & Release Readiness Checklist

Every finding cites exact `file:line` evidence and explains the real-world consequence in plain Chinese.

## 1. Six mid-level module smells (emerge in Stage 2)

- **Scattered Functionality**: one cohesive workflow split ad-hoc across 4+ unrelated files. The tell is that a single change requires touching all of them.
- **God Object / Monolith File**: a single file or class over roughly 500–800 lines mixing routing, validation, business rules, and storage. The tell is that no one can state its invariants.
- **Unstable / Hub-like Dependency**: stable core modules depending on volatile edge modules, or everything coupled to one central hub. The tell is that a leaf change ripples to the core.
- **Redundant Abstraction**: multi-layer pass-through wrappers adding indirection without hiding any variation. Count the hops between the call site and the behavior.
- **Shared Mutable State / Singleton Abuse**: modules communicating via hidden global mutable state instead of explicit parameters. The tell is a test that only passes when run alone.
- **Data Clumps**: the same 4+ parameters passed together across functions instead of a structured domain object. The tell is a parameter list that grew one argument per feature.

**Coupling rating** for each flagged dependency — message/data (acceptable), stamp (passes a whole object for a slice), control (a flag changes behavior), common (global state), content (reaches into internals). Only the last two are defects; the middle two are smells to name.

**Cohesion rating** for each flagged module — functional and sequential are the targets; communication is tolerable; temporal, logical, and coincidental cohesion indicate a split.

## 2. Security and trust boundary hygiene

**Authorization**
- Endpoints or commands accepting IDs or paths without verifying ownership, tenant scope, or caller capability (IDOR).
- Admin or privileged action gated only by a client-supplied flag.
- Route registered before the auth middleware.
- Deny-by-default violated: new routes are open unless protected.

**Injection and traversal**
- Untrusted `sort`, `filter`, filename, or CLI argument reaching raw SQL, shell, or `fs` without an allowlist or canonicalization.
- Dynamic table/column names interpolated instead of allowlisted.
- Path join without a post-canonicalization containment check; zip-slip on archive extraction.
- Template or expression evaluation (`eval`, `new Function`, `pickle`, `unserialize`, `Marshal.load`) on untrusted input.
- SSRF: user-supplied URL fetched without host allowlist and private-IP blocking after DNS resolution.

**Auth, crypto, and secrets**
- `jwt.decode` without signature verification; algorithm list not pinned.
- `MD5`/`SHA1` for passwords; custom crypto; ECB mode.
- `Math.random()` for tokens, reset codes, or session identifiers.
- Committed `.env`, private keys, or credentials; secrets in frontend bundles.
- Long-lived tokens with no rotation or revocation path.

**Output**
- XSS escape hatches enumerated: `dangerouslySetInnerHTML`, `v-html`, `{@html}`, `mark_safe`, `bypassSecurityTrustHtml`.
- CSP missing or containing `unsafe-inline` without a documented reason.
- Rich-text sanitization with a maintained allowlist sanitizer at the trust boundary.

**Browser boundary**
- CSRF on browser-authenticated state changes; `csrf_exempt` without a compensating control.
- CORS `origin: '*'` with credentials; over-broad allowed headers/methods.
- Cookie flags: `HttpOnly`, `Secure`, `SameSite`, scoped path.

**Abuse control**
- Missing rate limits on login, OTP, password reset, search, export, and paid API calls.
- Limits only per IP where shared NAT users collide; no per-identity limit.
- Unbounded body size or upload size.

## 3. Data integrity, state machines, and migration

- **Missing idempotency**: retried creates, payments, or messages producing duplicates. Each retriable write names its idempotency key or its absence.
- **Missing atomicity**: multi-step writes without a transaction; external side effects inside a transaction that cannot roll back (mail, webhook, file write).
- **Lost updates**: read-then-write without a version check or lock.
- **Flag soup vs state machines**: overlapping booleans (`isLoading && !isError`, `isPaid && isRefunded`) instead of an explicit state enum with legal transitions. Report the illegal combinations that the code can currently represent.
- **Constraint drift**: application-level validation with no matching database constraint on a critical invariant; a unique rule enforced only in one code path.
- **Contract drift**: frontend and backend schema disagree; `preview` and `execute` paths validate differently; an event payload changed shape without a version.
- **Irreversible migrations**: dropping or retyping a column without the staged add → dual-write → backfill → switch → drop sequence; no rollback plan; unstated lock window on a large table.
- **Counter and aggregate drift**: cached totals, `counter_cache`-style fields, or materialized views with no reconciliation path.
- **Soft delete leakage**: deleted rows still counted, still unique, still returned by admin queries.
- **Timestamp semantics**: local times stored, timezone applied in the wrong layer, naive vs aware comparison.

## 4. Cross-language code smells

- **Parameter Sprawl**: 4+ positional parameters, or accumulating `enable_x` booleans → options object / dataclass. Do not add a config layer for a single caller.
- **Leaky Abstraction**: returning ORM rows, raw HTTP payloads, or file-format structs across a boundary → map to a domain type at the edge.
- **Stringly-Typed**: status/role/event names compared as raw strings while an enum or union already exists; or magic strings scattered with a typo waiting to happen.
- **Nested Conditionals**: ternary nested 2+ levels, `if` nested 3+ levels → lookup map, `match`, guard clause with early return.
- **Copy-Paste Variants**: two blocks differing only by name/URL/string → parameterize. Never merge across business domains; that is Duplication Over Coupling.
- **No-Op Updates**: polling or event handlers writing state or rows unconditionally instead of only on real change.
- **TOCTOU**: `if exists → operate` across an `await` or between check and use → operate and handle the error, or hold a lock/transaction.
- **Over-Fetching**: reading a whole file or collection to use a slice → push the filter into the storage layer, add `LIMIT`.
- **Redundant State**: a stored field derivable from others with no invalidation path.
- **Misleading Return Contracts**: a boolean or `Result` returned and ignored; a function named `tryX` that throws; `update` that upserts silently.

## 5. Observability, dependencies, operability, and release

**Logging and tracing**
- Silent error swallowing: empty `catch {}`, `.ok()` unchecked, ignored `Result`.
- Missing request/trace ID; no correlation across services or into async work.
- Logs containing secrets, tokens, full card numbers, or raw PII.
- Log injection: user input concatenated into a log line.
- Log level misuse: `ERROR` for expected validation failures; `INFO` for problems needing action.

**Dependencies**
- Duplicate libraries for one job (`axios` + `fetch` + `got`, two date libs, two validation libs).
- Missing or uncommitted lockfile.
- Known vulnerabilities unaudited; the audit command and count neither run nor reported.
- Unmaintained dependency (archived repo, years without release).
- License incompatible with distribution.
- Transitive install size and count disproportionate to the value.

**Test quality**
- Happy-path-only suites; no negative test for any security boundary.
- Over-mocking internal helpers so the test asserts the mock, not the behavior.
- Non-deterministic tests: real clock, real network, ordering dependency, shared fixture.
- Implementation-detail assertions (`container.querySelector`, spying on private helpers).
- No query-count assertion on a list endpoint that could drift into N+1.
- Missing characterization tests before a planned rewrite.

**Accessibility, i18n, and portability** (Stage 3)
- Keyboard traps, invisible focus, low contrast, icon-only controls without names.
- Hard-coded UI strings blocking translation; concatenated messages translators cannot reorder.
- OS-specific path separators, case-sensitivity assumptions, platform-specific shell commands.
- Runtime version unpinned (Node/Python/JDK ranges that differ across machines).
- Native dependencies that break on a clean CI container.

**FinOps and operability** (Stage 3)
- Uncapped paid or AI APIs without rate limits, caching, or a per-tenant budget.
- Background jobs re-scanning the full dataset where a cursor exists.
- Missing `.env.example`; startup that fails at first request instead of at boot on missing config.
- No rollback runbook; no dead-letter replay procedure; health check that cannot distinguish liveness from readiness.
- Unbounded metric cardinality (user IDs or request IDs as labels).
