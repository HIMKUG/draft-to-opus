# Concrete Defect Patterns & Triage Discipline

The checklists say *what area* to inspect. This file says *what the bug actually looks like* and how to decide whether it blocks.
Use it in Stage 1 when a checklist item fires, and in the report when deciding severity and phrasing.

## 1. Injection — concrete sinks

**Second-order SQL injection**
- A value written through a parameterized insert, then read back and interpolated into a later query (`text(f"...{row.col}")`, report/export builders). Escaping at write time is invisible at the second sink; the taint survives the round trip and never appears in request-path tests.
- Audit every sink of one tainted value, not one sink class. The same fragment can flow into `psql -c`, a shell command, a filename, or `eval`.

**Dynamic identifiers**
- `ORDER BY ${x}`, `LIMIT ${x}`, `SELECT ${col}`, `FROM ${table}`, `sort=` / `fields=` / `group_by=` from the request. Placeholders bind values only; identifiers need a fixed allowlist map to literal strings.
- An allowlist is only an allowlist if it is a literal set. `if col in ALLOWED` where `ALLOWED` derives from `cursor.description`, model columns, or `col.lower()` is not one — `Name;--` passes both.
- Ternary fallback `dir === 'asc' ? 'ASC' : dir` — the else branch is the injection.

**Collection and pattern interpolation**
- `IN (${ids.join(',')})`, `LIKE '%${q}%'`, `array_to_string` built by join. One placeholder per element, and escape `%` / `_` for LIKE.

**Numeric "safe because typed"**
- `WHERE id = ${Number(req.query.id)}` — `NaN`, `Infinity`, `0x10`, bignum, and coercion pass. Parse failure must reject, not inject.

**Driver options**
- `multipleStatements: true`, `allowMultiQueries`, batch/exec APIs accepting `;`. Placeholders protect values, not statement boundaries.

**ORM escape hatches**
- `$queryRawUnsafe`, `FromSqlRaw`, `createNativeQuery(string)`, `RawSQL`, `extra(where=)`, `DB::raw`, `sequelize.query` with `${}` / `+` / `%`. The bound variant usually exists one call away.

## 2. XSS — concrete sinks

**URL sink** — `href={x}`, `:href`, `src`, `xlink:href`, `formaction`, `srcdoc`, `location.href = x`, `window.open(x)` without a scheme allowlist. `javascript:` and `data:text/html` execute on click.

**DOM sink** — `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `Range.createContextualFragment`, `.html(`, `ref.current.innerHTML =`. Use `textContent` or DOM construction.

**Framework escape hatch** — `dangerouslySetInnerHTML`, `v-html`, `{@html}`, `[innerHTML]`, `bypassSecurityTrust*`, `mark_safe`, `|safe`, `{!! !!}`, `@Html.Raw`, `raw()`. Sanitize at the sink, with default config; `DOMPurify.sanitize(html, {ADD_ATTR:['onclick']})` turns the sanitizer into the attack surface.

**Context mismatch** — an HTML-escaped value in an unquoted attribute, `style=`, `on*=`, or `srcdoc`. HTML escaping is not attribute escaping; event attributes are code.

**Server-side string HTML** — `f"<div>{x}"`, ERB/handlebars unescaped triple-stache, email and PDF templates. Autoescape does not exist outside the template engine.

**JSON in script** — `JSON.stringify` dropped into `<script>` without escaping `<`, `>`, `&`, U+2028/2029 — `</script>` breaks the block.

**Off-path rendering** — the value echoed into a 404 page, an admin log viewer, email HTML, or an exported report. Same sink class, untested path.

**Encode-order bugs** — escaping then templating (double-encode), or sanitizing input then decoding before render (re-arms the payload).

**CSP bypass surface** — `'unsafe-inline'` without nonce/hash, `'unsafe-eval'`, `default-src *`, `script-src https:`, missing `base-uri` / `object-src`, a JSONP endpoint on an allowlisted host, a nonce served from cache, or a header present on HTML but absent on JSON and error responses.

## 3. Resource and lifecycle

- Handle opened above the guarded block and released only on success — leak on every failure path.
- Missing `finally` / `with` / `defer` / `using`; close on the happy path only.
- Lock or transaction held across a network call; throughput collapse and deadlock risk.
- Transaction spanning an external call — locks held for the remote dependency's latency.
- Double release or order inversion: `commit` after the connection returned to the pool; close in both `finally` and destructor.
- Stream, cursor, or iterator not exhausted or closed on early `break`/return.
- Subscription without symmetric teardown (`addEventListener`/`subscribe`/`watch` vs unmount/dispose/destroy).
- `setInterval` started in a constructor or setup with no `clear`.
- Fire-and-forget background work (`spawn`, `Task {}`, `create_task`) with unchecked result and no shutdown cancel.
- Cache key containing the whole request/array/full URL — unbounded key cardinality.
- Cross-request state bleed: a singleton session, context, or pooled object returned mutated.
- No `SIGTERM` drain closing server, consumer, and DB before exit.
- Retry with fixed delay or no bound; retry of a non-idempotent write.

## 4. State and logic

- Read-modify-write race: `get` then `set`, `if (!exists) insert` without a unique constraint, atomic op, or lock.
- TOCTOU between `exists` and `mkdir` / `create` / `rename`.
- Shared mutable default: `def f(x=[])`, mutable class attribute, module-level `defaultdict(list)`.
- Loop-variable capture in callbacks registered inside a loop.
- Truthiness and equality traps: `0` / `""` / `[]` as false, `==` coercion, `NaN !== NaN`, `null` vs `undefined` vs missing key conflated.
- Stale capture: a handler or async closure reads a snapshot taken before the update.
- Time handling: local vs UTC mixed, no timezone stored, two `now()` calls for one logical instant, DST arithmetic, date-only compared to datetime.
- Float money: `0.1 + 0.2`, accumulated drift — integer minor units required.
- Off-by-one on ranges, slices, `length` vs `length - 1`, inclusive pagination duplicating or skipping a row.
- Dereference of a possibly missing result after a lookup.
- Multi-step persistence where step 2 fails and leaves inconsistent records.
- Failure converted to success: `catch` returning `[]` / `null` / a default, hiding upstream breakage.
- Cleanup error masking the original in `finally` / `defer` / dispose.
- Cancellation caught as a generic error, retried, or logged as a failure.
- Non-idempotent write on retry: double charge, duplicate record.
- Optimistic UI update with no rollback path.
- Duplicated truth: a derived value stored and maintained separately, drifting on one update path.
- Non-atomic counter: decrement without `WHERE stock > 0` or an atomic op — negative stock.
- Ordering assumption: parallel results assumed to arrive in input order.
- Status/enum drift: a reader compares against literals the writer never produces, or a migration introduced a value no reader handles.

## 5. Performance defects with a number attached

- N+1: relation access inside `for`/`map` or in the response mapper — `1 + N`; state the row count and per-query latency.
- Unbounded list: `findAll()`, `SELECT *` with no `LIMIT`, no max-page cap.
- Uncapped page size: `parseInt(req.query.limit)` with no `Math.min(..., cap)`.
- Deep `OFFSET` past ~10k rows; needs keyset pagination.
- Index-defeating predicate: `WHERE LOWER(col)=`, `YEAR(col)=`, `col::text LIKE`, leading `%` in LIKE.
- Whole-table `COUNT(*)` per request for a pagination total.
- Missing composite index for `WHERE status=? ORDER BY created_at`.
- Cartesian explosion: two collection eager-loads in one query — rows multiply; needs a split query.
- Loop-invariant work: `readFile`, `JSON.parse`, `new RegExp`, config load inside a loop.
- Sequential independent awaits — sum of latencies instead of max.
- `O(n²)` membership: `includes` / `indexOf` / `find` inside a loop over the same collection.
- Event-loop stall: sync fs/crypto/zlib/`execSync` or one large `JSON.parse` inside a request handler.
- Unbounded concurrency: `Promise.all(ids.map(fetch))` over thousands of ids — socket exhaustion and rate-limit bans.
- Client constructed per request: `new HttpClient()`, `createConnection`, `new Redis()` in the handler.
- Unbounded module cache: a top-level `Map`/`dict` with `set` and no max or TTL.
- LCP image `loading="lazy"`; non-virtualized list past ~100 rows; `transition: all`; media without `aspect-ratio`; missing `font-display: swap`; whole-library import of `lodash`; a click handler over 200ms.

## 6. Triage discipline

**Blocking** means: data loss or corruption, authorization bypass, injection with a reachable sink, secret exposure, crash or hang on a normal path, unbounded resource growth on the main path, or a breaking API change with no migration. Everything else is non-blocking.

Decide blocking by **reachability**, not by category. The same bug class in dead code, test-only code, or behind a disabled flag is non-blocking, and the finding says so.

Performance blocks only with a number: measured, or derivable (N+1 count, unbounded size, `O(n²)` at realistic `n`). Without a number it is a suggestion.

**Never report**: formatting, naming taste, import order, line length, "extract a variable", "could use a different pattern", anything a configured linter already catches, anything outside the change's blast radius.

**One finding per defect.** If it repeats, report once at the earliest site and list the other locations in that finding. If one root cause (missing validation, shared helper) explains many call sites, one finding covers all of them.

**Phrase as defect + condition + consequence**: "second-order injection: `report.py:88` interpolates `row.name` into `text()`; any stored name with a quote breaks or escapes the query." No adverbs, no "you should", no praise padding.

**Confidence goes in the finding**, not in a separate paragraph: certain (the code path is visible), likely (a dependency of the change), unverified (needs runtime). An unverified finding names what would confirm it.

A false positive costs more than a missed nit. Before writing a security or resource finding, confirm the sink is reachable and the input is attacker-controlled; if you cannot, downgrade it to a question.

When the requirement itself is unclear, ask one question instead of writing a speculative finding. Anything you cannot tie to a `file:line` gets no finding — fold it into a summary line or drop it.

Zero findings is a valid result. A short report with one confirmed critical beats a long one with ten maybes.

## 7. Binary checks (answer each yes / no / not applicable)

1. Every query containing non-constant text uses bound parameters or an allowlisted-identifier path; no concatenation reaches a SQL string.
2. Every dynamic identifier comes from a fixed map, not from request data or metadata.
3. Every ORM raw escape hatch has zero string interpolation.
4. Every value entering HTML outside the template engine is escaped for its exact context (HTML, attribute, URL, JS, CSS).
5. Every framework raw-HTML escape hatch is preceded by a sanitizer with default config.
6. Every URL sink restricts schemes to an explicit allowlist.
7. CSP is set on every response type with a nonce or hash; no `unsafe-inline`, `unsafe-eval`, or `default-src *`; `base-uri 'self'` and `object-src 'none'` present.
8. Every data access inside a loop or serializer maps to a batched or eager-loaded query.
9. Every list endpoint enforces a server-side max page size bounded above zero and below a stated cap.
10. Every filtered or ordered column has a supporting index, and no function, cast, or leading wildcard defeats it.
11. Every handle (file, connection, lock, cursor, subscription, timer, worker) is released on all paths including errors.
12. Every transaction completes before any network or queue call, and every external side effect is idempotent under retry.
13. Every in-memory cache, queue, or buffer has an explicit max size and eviction or TTL.
14. Every background task is awaited/joined or has an explicit cancellation path and result handling.
15. Every read-modify-write or check-then-act on shared state is atomic, locked, or backed by a unique constraint.
16. Every mutating multi-step operation is transactional or has a stated compensation path.
17. Every catch block either handles (specific type, specific action) or propagates; none returns a default that hides failure.
18. Every client-facing error omits internal messages, stack traces, and secrets; the log keeps the exception with safe structured context.
19. Every module-level mutable container is not shared across requests or instances.
20. Every time comparison or arithmetic uses one explicit timezone and a single captured instant per logical operation.
21. Every dependency is pinned and locked, and the project's audit command runs on the change.
22. Every user-facing branch covers empty, error, and loading; every interactive element is keyboard reachable with visible focus and an accessible name.
23. Every test asserts behavior at a boundary and is deterministic (no sleeps, no wall clock, no network).
24. Every config value and secret comes from the environment or a secret store; none is committed, logged, or embedded in a client bundle.
25. Every change to a persisted field, enum value, or API response shape has a migration or a back-compat path, or an explicit break note.
