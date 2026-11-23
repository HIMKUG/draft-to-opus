# Backend Audit Checklist

Stage 1 leaf evidence, Stage 2 module clustering, and report drawers 01/03/05 all draw from this file.
Every finding cites `file:line` plus the observable consequence (status code, query count, latency budget, data written). "Bad architecture" alone is not a finding.

## 0. Scoring map

| Section | Feeds |
| :--- | :--- |
| 1 Layering & modules | Anti-Patch & Mid-Level Modularity (15) |
| 2 API contract | Release Readiness (10) |
| 3 Data & persistence | Performance (20) + Security/Data Integrity (20) |
| 4 Auth & authorization | Security, Data Integrity & Observability (20) |
| 5 Input & injection | Security, Data Integrity & Observability |
| 6 Concurrency & async | Architectural Order & Resilience (20) |
| 7 Error handling | Security, Data Integrity & Observability |
| 8 Reliability & resilience | Architectural Order & Resilience |
| 9 Observability & operations | Security, Data Integrity & Observability |
| 10 Testing | Release Readiness, Dependencies & Testability (10) |
| 11 Dependencies & supply chain | Release Readiness |

---

## 1. Layering and module structure

**Dependency direction**
- Source dependencies point inward. Domain code does not import the web framework, the ORM, or a vendor SDK.
- The repository interface is declared by the domain layer; the concrete implementation lives in infrastructure.
- A controller contains no business rules; a service contains no HTTP status codes; a repository contains no `if` about business state.
- Cross-layer calls (UI → repository, controller → another controller's internals) are findings.

**Module boundaries**
- One cohesive workflow is not split across four unrelated directories (Scattered Functionality).
- No single file exceeds roughly 500–800 lines while mixing routing, validation, business rules, and storage (God Object).
- Stable core modules do not depend on volatile edge modules (Unstable Dependency). Nothing everything else imports is a god-hub without reason (Hub Dependency).
- Pass-through wrappers that only forward arguments add indirection with no behavior (Redundant Abstraction). Count them, name the call sites, propose the call.
- Modules communicate through explicit parameters, not hidden global mutable state or singletons (Shared Mutable State).
- The same 4+ parameters travel together across functions (Data Clumps) — that is a missing domain type, not a style issue.

**Coupling quality** — rate each flagged dependency:

| Quality | Meaning |
| :--- | :--- |
| Message / data coupling | passes simple values or a DTO — acceptable |
| Stamp coupling | passes a whole object but uses a slice — smell |
| Control coupling | passes a flag that changes behavior — smell |
| Common coupling | shared global state — defect |
| Content coupling | reaches into another module's internals — defect |

**Cohesion** — a module whose methods operate on unrelated data (coincidental or logical cohesion) should be split. Functional and sequential cohesion are the targets.

**Over-engineering** — the inverse failure, equally reportable:
- An interface with exactly one implementation and no test double.
- A strategy + factory + registry replacing one `if/else`.
- Layers added for a hypothetical future, with no second caller today.
- Naming that requires a diagram to decode (`AbstractOrderProcessorFactoryImpl`).

State the concrete cost: lines, indirection hops, or the number of files a newcomer must open to trace one request.

**Architecture patterns to name, not to impose**
Big Ball of Mud (no boundaries), Lava Flow (untouchable code with no tests), Golden Hammer (one tool for every problem), Gas Factory (complexity without payoff), Boat Anchor (unused code kept "for later"). Name the pattern, cite the evidence, do not prescribe a rewrite of the whole system.

---

## 2. API contract

**REST / RPC shape**
- Resource nouns are consistent; verbs live in the HTTP method, not the path.
- `POST` is not used for idempotent reads; `PUT` is not used for partial update; `DELETE` is not used for state change with a body.
- Status codes are accurate: 200/201/204, 400 malformed, 401 unauthenticated, 403 forbidden, 404 absent, 409 conflict, 422 semantic validation, 429 rate limited, 5xx server fault. Returning 200 with `{ success: false }` for an authorization failure is a defect.
- List endpoints paginate. Unbounded list responses are a finding with the row-count estimate.
- Pagination is cursor-based where the collection changes; deep `OFFSET` is flagged in the performance checklist.
- Filtering, sorting, and sparse fields are allowlisted, not passed through to the query builder.
- Versioning strategy is explicit and consistent; a breaking change without a version bump is a contract drift.

**Response shape**
- One envelope convention (`{ data, error, meta }` or bare body + HTTP status), applied everywhere.
- Error bodies carry a stable machine code plus a human message; the machine code does not change between minor versions.
- Timestamps are RFC 3339 with an explicit offset or `Z`; no naive local times on the wire.
- IDs are strings when they may exceed JavaScript's safe integer range.
- Null vs absent is decided and documented: `null` means known-empty, absent means not requested.
- Money is integer minor units or a decimal string, never a float.
- Enums are strings; unknown enum values are handled forward-compatibly rather than crashing.

**Compatibility**
- Adding an optional field is safe; removing or retyping a field is breaking.
- Consumers are enumerated before a field changes shape.
- Deprecation is announced in the contract and in the response headers/logs, not only in a changelog.

**Contract drift**
- Frontend types and backend schemas match. A shared schema (OpenAPI, protobuf, zod) is the strongest evidence; without one, compare both sides by hand and cite both files.
- Validation rules exist on the server. Client-side validation alone is never evidence of a contract.

---

## 3. Data and persistence

**Queries**
- No query inside a loop (N+1). Count it: 1 + N where N is the realistic row count.
- `SELECT *` is replaced by an explicit projection when the table is wide or the payload is large.
- Missing `LIMIT` on a table that can grow.
- Filters and joins use indexed columns; a function wrapped around an indexed column (`WHERE lower(email) = ?`) defeats the index unless a functional index exists.
- Deep `OFFSET` pagination on a large table.
- Sort order is deterministic — a non-unique sort with pagination duplicates and skips rows.
- Transactions wrap multi-step writes. A partial write that can leave inconsistent state is a P0 when money or inventory is involved.

**Schema**
- Constraints exist in the database, not only in application validation: `NOT NULL`, `UNIQUE`, `FOREIGN KEY`, `CHECK`.
- Cascade behavior is explicit (`ON DELETE RESTRICT/CASCADE/SET NULL`), not implicit.
- Nullable columns have a documented meaning; "unknown" vs "not applicable" vs "empty" are distinct decisions.
- Migrations are reversible or have a stated rollback plan. Destructive migrations (drop column, narrow type, rename) run in stages: add → dual-write → backfill → switch reads → drop.
- A migration that rewrites a large table locks it; state the estimated lock window.
- Timestamps are stored in UTC; timezone is applied at the presentation edge.
- Soft delete, if used, is filtered everywhere — including uniqueness constraints and admin queries.

**Caching**
- Every cache has an explicit key, TTL, and invalidation path. A cache without invalidation is a correctness bug, not an optimization.
- Cache keys include the dimensions that change the value (tenant, locale, user role).
- Stampede protection (single-flight, logical expiry, jittered TTL) on a hot key.
- Negative caching is deliberate; a missing cache entry that hammers the DB on every miss is a finding.
- Serialized cache values carry a version so a schema change does not deserialize into the wrong shape.

**Search and filtering**
- Search over an unindexed column or through `LIKE '%x%'` on a large table.
- Sorting by an unindexed column on a large dataset.
- Filter combinations that no index covers, with the expected scan size stated.
- `OFFSET` deep pagination; cursor/keyset pagination where the collection mutates.

**Background work and queues**
- Jobs are idempotent; a retried job does not duplicate a side effect.
- Queue has a dead-letter path, a replay procedure, and visibility into backlog depth.
- Scheduled jobs that overlap (two replicas firing) either take a distributed lock or are written to be safe.
- Batch sizes bounded; a job that loads an entire table into memory is a finding with the row estimate.
- Long-running jobs checkpoint progress so a restart does not replay from zero.

**Data integrity**
- Idempotency keys on create/payment/message endpoints that can be retried by clients or by the network.
- Unique constraints back the idempotency key.
- Optimistic concurrency (version column) or pessimistic locking where a read-then-write race can lose an update.
- Counters and aggregates derive from source rows or are reconciled; a `counter_cache`-style field that can drift with no reconciliation is a finding.
- Bulk updates (`update_all`, `ON CONFLICT DO UPDATE`) bypass callbacks and validation — confirm nothing depended on them.
- External side effects inside a transaction cannot roll back; send mail/webhooks after commit or via an outbox.

---

## 4. Authentication and authorization

**Authentication**
- Passwords hashed with bcrypt/argon2/scrypt with an appropriate cost; MD5/SHA1 are defects.
- Session tokens and API keys come from a CSPRNG, not `Math.random()` or a timestamp.
- Session cookies: `HttpOnly`, `Secure`, `SameSite=Lax|Strict`, scoped path.
- Session expiry and idle timeout exist; logout invalidates server-side, not just the client cookie.
- Password reset tokens are single-use, expiring, and hashed at rest.
- Login, reset, and OTP endpoints are rate limited per account and per IP.
- Account lockout or progressive delay after repeated failures.
- MFA supported for sensitive operations where the product claims it.

**JWT**
- `decode` without verification anywhere is a defect.
- `verify` pins the algorithm list; `alg: none` and algorithm confusion are impossible.
- Expiry, issuer, and audience are validated.
- Signing keys come from the environment or a KMS, never from source.
- Revocation strategy exists for long-lived tokens (short TTL + refresh rotation, or a denylist).

**Authorization**
- Every endpoint checks authorization after authentication. A route defined before the auth middleware is a P0.
- Object-level checks: the resource is scoped to the caller (tenant/user/window), not fetched by bare ID (IDOR).
- Function-level checks: admin routes verify role server-side, never by a client-supplied flag.
- Deny by default: a new route is protected unless explicitly opened, not the reverse.
- Approval/ownership checks happen in a single authoritative place, not duplicated per handler with drift.
- UUIDs prevent enumeration but never replace the ownership check.

**Tenant isolation**
- Every query is scoped by tenant at the data-access layer, not by convention at each call site.
- A missing tenant filter is a P0, not a style note.
- Background jobs and admin tools carry the tenant context too.

---

## 5. Input, injection, and trust boundaries

**SQL**
- Parameterized queries everywhere. String interpolation into SQL is a defect regardless of sanitization.
- Dynamic identifiers (table, column, sort direction) come from an allowlist, never from raw input.
- ORM escape hatches (`raw`, `whereRaw`, `Sequelize.literal`) are audited individually.

**Command and path**
- No shell string built from input. Use argument arrays (`execFile`, `subprocess.run([...])`, `ProcessBuilder`).
- Path joins canonicalize and verify the result stays inside the intended root.
- Archive extraction guards against zip-slip.
- File uploads validate type by content, size, and stored name — never trust the client filename.
- Deserialization of untrusted data (`pickle`, `unserialize`, `Marshal.load`, unsafe YAML) is a defect unless the input is fully internal.

**SSRF and outbound**
- User-supplied URLs are allowlisted by host; private IP ranges (10/8, 172.16/12, 192.168/16, 127/8, link-local, metadata endpoints) are blocked after DNS resolution.
- Redirects are bounded and re-validated.
- Only `https` unless an explicit internal exception is documented.

**XSS and output encoding**
- Framework auto-escaping is the default; every escape hatch (`dangerouslySetInnerHTML`, `v-html`, `{@html}`, `mark_safe`, `bypassSecurityTrustHtml`) is enumerated and justified.
- CSP is set with a nonce or hash for `script-src`; `unsafe-inline` is a finding unless documented.
- Rich-text input is sanitized with a maintained allowlist sanitizer at the trust boundary.

**CSRF**
- Browser-authenticated state changes are protected: framework CSRF middleware, or `SameSite` plus a token for cross-site cases.
- `csrf_exempt` / disabled CSRF is justified in a comment with the compensating control.

**CORS**
- `origin: '*'` with credentials is invalid and a defect. Origins are an explicit list.
- Preflight cache bounded; allowed methods and headers minimal.

**Mass assignment**
- Request bodies map to explicit field allowlists; no blind `Object.assign(model, body)` or `model.update(req.body)`.
- Fields like `role`, `isAdmin`, `ownerId`, `balance` are never client-writable.

**Rate limits and abuse**
- Login, OTP, password reset, search, export, and any paid external API call are rate limited.
- Limits are per identity, not only per IP (shared NAT).
- Upload size and JSON body size are capped.

**Webhooks and third-party callbacks**
- Signature verified against the raw body (not the parsed JSON, which reorders keys).
- Replay protection: timestamp tolerance plus a dedup store keyed by event id.
- Handler is idempotent and safe to receive the same event twice.
- Unknown event types are ignored forward-compatibly rather than throwing.
- The handler acknowledges fast and processes asynchronously; a slow handler causes retries that amplify load.

**File handling**
- Upload MIME and extension validated by content sniffing, not the client header.
- Stored filename generated server-side; the client filename is never used as a path.
- Size and dimension caps enforced before reading the whole file into memory.
- Virus/malware scanning where the product accepts untrusted files.
- Serving downloads sets `Content-Disposition` and a restrictive `Content-Type` to avoid stored XSS.
- Temporary files cleaned up on both success and failure paths.

**Secrets and configuration**
- Required config validated at startup; the process exits with a clear message rather than failing at first request.
- No default secret values (`changeme`, `secret`, empty string) that ship to production.
- Secrets rotated without a code deploy; no secret baked into an image layer.
- Environment-specific config separated; a staging flag cannot silently enable debug mode in production.
- Debug mode, stack traces, and interactive admin panels are off in production.

---

## 6. Concurrency, async, and state

**Event loop / runtime**
- No blocking I/O on the async event loop; blocking work goes to a worker or a thread pool.
- No heavy CPU work (hashing, image processing, large JSON) on the request thread.
- No busy polling; use events or backoff.

**Locks**
- A lock is not held across `await` or slow I/O.
- Lock ordering is consistent across code paths; nested locks are justified.
- `tryLock`-with-timeout or deadlock detection exists where multiple locks are taken.
- Lock granularity is per key, not per process, when contention is real.

**Concurrency limits**
- Unbounded fan-out over a collection is a finding; a semaphore or pool bound is named with its number.
- Database connection pool size matches the actual concurrency, and pool exhaustion has a defined behavior (queue with timeout vs fail fast).
- Worker/queue concurrency is bounded and matches downstream capacity.

**Cancellation and lifecycle**
- Requests honor client disconnect; long work is cancelable.
- Timeouts on every outbound call: connect, read, and total.
- Structured concurrency: spawned tasks are awaited, joined, or explicitly detached with a reason.
- Goroutine/task/thread leaks: nothing blocks forever on a channel or future that nobody resolves.
- Background jobs are idempotent; a retried job does not duplicate the side effect.

**State**
- Flags that combine into invalid states (`isLoading && !isError`) are replaced by an explicit state machine with legal transitions.
- Shared mutable state is confined to one owner; cross-module mutation goes through an explicit API.
- In-process state does not assume a single instance when the service runs more than one replica.

---

## 7. Error handling

**Core rules**
- Every error is handled, propagated, or converted — never silently swallowed. Empty `catch {}`, bare `except: pass`, `_ = err`, and `errors.Is` never checked are defects.
- Errors carry context: what operation, which identifier, which dependency.
- Errors use specific types, not a generic `Error("something went wrong")`.
- The cause chain is preserved (`from e`, `%w`, `{ cause }`, constructor chaining).
- Errors are handled once. Logging and rethrowing at every layer is noise that doubles the noise and hides the boundary.
- Fail fast: validate preconditions before expensive work.

**Boundaries**
- A three-level hierarchy is sensible: infrastructure errors → module errors → application errors, with conversion at the module boundary.
- The API boundary maps internal errors to the correct status code and a safe message.
- Stack traces, SQL, and internal identifiers never reach the client.
- A global handler catches unhandled errors and returns a stable shape.

**Anti-patterns**
- Exceptions used for ordinary control flow where a lookup or guard is clearer.
- Over-broad catch that hides unrelated failures.
- Ignoring a returned `Result`/`bool`/`error`.
- Retrying a non-idempotent operation.
- Swallowing the error to return a default that looks like success.

---

## 8. Reliability and resilience

**Timeouts and retries**
- Every network call has a timeout; a default "wait forever" is a finding.
- Retries only on idempotent or idempotency-keyed operations.
- Retry uses exponential backoff with jitter and a bounded budget; fixed-interval retry storms are a finding.
- Retries happen at one layer, not stacked at three.

**Circuit breaking and isolation**
- A failing dependency trips a breaker instead of consuming the whole thread/connection pool.
- Bulkheads: separate pools per dependency so one slow service does not exhaust everything.
- Degraded mode: a cached or partial response is preferred to a hard failure where the product allows it.
- Health checks distinguish liveness from readiness.

**Idempotency and recovery**
- Webhooks are verified, deduplicated, and processed out of order safely.
- Queues have dead-letter handling and a documented replay procedure.
- Scheduled jobs tolerate overlap (two instances firing at once) or take a distributed lock.
- Startup recovers from an inconsistent state (orphaned rows, stuck jobs) instead of requiring manual SQL.

**Extreme cases**
- Empty input, one item, millions of items, a 100MB payload, a timeout mid-write, a full disk, a clock jump, and a leap second. Name which of these the code has been reasoned about.

---

## 9. Observability and operations

**Logging**
- Structured logs with a request ID / trace ID propagated across services and into async work.
- Log levels used correctly: ERROR for human action needed, WARN for auto-recovered, INFO for business events, DEBUG for diagnosis.
- No secrets, tokens, passwords, full card numbers, or raw PII in logs; redact at the logger.
- Log injection is prevented: user input is escaped or structured, never concatenated into a log line.

**Tracing and metrics**
- Outbound calls and DB queries are traced with duration.
- Key business events emit a metric (orders created, payments failed), not just HTTP status counts.
- Errors are aggregated with a fingerprint, not one alert per occurrence.

**Operability**
- `.env.example` lists every required variable with a safe placeholder.
- Startup fails loudly on a missing required config, not at the first request.
- A runbook covers: how to roll back, how to replay a dead-letter queue, how to rotate a secret, how to restore a backup.
- Health and metrics endpoints are unauthenticated but not exposing internals.

**FinOps**
- Paid or AI API calls have rate limits, caching, and a per-tenant budget.
- Background jobs do not re-scan the entire dataset on every run when an incremental cursor exists.
- Log and metric cardinality is bounded.

---

## 10. Testing

**What must be covered**
- Each security boundary (auth, ownership, tenant filter) has a negative test that proves the denial.
- Each error path has a test that asserts the status code and the message shape.
- Each money/state transition has a test for the failure mid-way.
- Characterization: existing behavior is frozen before a refactor, not after.

**Quality signals**
- Tests assert behavior, not implementation details (no `container.querySelector`, no spying on private helpers).
- Tests are deterministic: no real clock, no real network, no shared mutable fixture, no ordering dependency.
- Happy-path-only suites are a finding; so are over-mocked suites that mock the thing under test.
- Query-count assertions exist for list endpoints that could drift into N+1.
- Test setup is legible; an unreadable fixture is a maintenance cost.

**Honest gaps**
- If a module has no tests and cannot easily get one, say so and mark it as a rewrite-precursor risk rather than claiming coverage.

**Building the characterization baseline** (when Phase 3 will rewrite something)
- Freeze observable inputs and outputs before touching the code: request/response pairs, DB rows written, events emitted, log fields.
- Prefer the project's existing test runner; do not introduce a framework for one file.
- Record the baseline command and its output so the handoff can reproduce it.
- A module that cannot be frozen does not enter a rewrite — say so, and leave it in the exemption/risk list instead.

---

## 11. Dependencies and supply chain

- One library per job. Two HTTP clients, two date libraries, or two validation libs is a finding with the bundle and maintenance cost.
- Lockfile committed and consistent with the manifest.
- Known vulnerabilities checked (`npm audit`, `pip-audit`, `cargo audit`, `govulncheck`) — report the command and the count, not "looks fine".
- Dependencies come from trusted registries; typosquatted and unpinned names are checked.
- Licenses compatible with the product's distribution.
- Unmaintained dependencies (no release in years, archived repo) flagged with the risk.
- Transitive dependency count and install size are proportionate to the value delivered.
- No dependency added for a capability the standard library or existing stack already provides.

---

## 12. Finding format

| Field | Content |
| :--- | :--- |
| Location | `file:line` |
| Category | one of the eleven sections |
| Impact | one plain-Chinese sentence on the concrete failure |
| Standard | the contract, invariant, or budget broken |
| Fix | narrow and concrete |
| Tier | `fast` / `opus` / `exempt` |

Security findings that allow reading or writing another tenant's data, bypassing authorization, or executing arbitrary commands are P0 by default regardless of payoff estimate — the exemption list never applies to them.
