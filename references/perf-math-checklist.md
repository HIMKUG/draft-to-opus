# Performance, Mathematical & Resilience Checklist

Audit across **all categories** below. Cite exact `file:line` and a number: the complexity, the query count, the allocation size, the measured or computed latency. A finding without a number is a guess.

## 1. Algorithmic and data-structure losses

**Complexity**
- Nested loops over the same collection (`O(n²)`). Name both loops and the realistic `n`.
- `includes` / `find` / `indexOf` / `starts_with` / `contains` inside a loop → `HashSet` / `HashMap` / `Trie`.
- Sorting the whole collection when only Top-K is needed → bounded heap `O(n log k)`.
- Repeated linear scans that could be one pass; repeated `filter().map()` chains over a large array.
- `Array.shift()` / `Array.unshift()` as a queue (`O(n)` per op) → deque or index cursor.
- Linked structures traversed by index; contiguous data traversed through pointers (cache misses).
- Recursion without memoization on overlapping subproblems.
- String `+=` in a loop → buffer, `join`, or a builder with capacity.
- `JSON.parse(JSON.stringify(x))` for a deep clone on a hot path.
- Sorting inside a render or a request handler rather than once at the boundary.

**Data-structure fit**
- A list where a set is the semantic type; a map where a list would do.
- Passing large structs by value; copying arrays at every step.
- Rebuilding an index structure per request instead of caching it with a version key.
- Sparse data stored densely.

**Regex**
- Nested quantifiers `(a+)+b`, overlapping alternation, or unbounded repetition on untrusted input → catastrophic backtracking (ReDoS, `O(2^n)`).
- Regex compiled inside a loop instead of once.
- Regex used to parse HTML, URLs, or nested syntax that a parser handles correctly and in linear time.

## 2. Numerical and mathematical traps

**Currency and precision**
- Binary floats for money or totals. Use integer minor units or a decimal type.
- Float equality (`==`) anywhere. Use an epsilon or exact comparison.
- Accumulating rounding error across thousands of operations without a decimal type.

**Stability**
- Catastrophic cancellation: subtracting nearly equal floats, then using the tiny difference.
- Unstabilized `exp`/`log` chains → log-sum-exp.
- Naive summation of many floats → Kahan / Neumaier compensated summation.
- Variance/mean recomputed by re-scanning a window → Welford's online algorithm or a sliding-window delta.
- Integer overflow before widening; `int32` multiplication of two large `int32`s.
- Division by zero, modulo by zero, and negative modulo across languages (`-7 % 3` differs).
- Angle/trig recomputation in an inner loop → precompute a LUT or hoist invariants.
- `sqrt` for distance comparison → compare squared distances.

**Statistics and randomness**
- Biased shuffle (a sort with random comparator instead of Fisher–Yates).
- `Math.random()` for anything security- or fairness-relevant.
- Sampling without replacement implemented by rejection in a loop.
- Percentiles computed from a mean instead of the actual distribution.

**Time**
- Mixing local time and UTC; storing local timestamps.
- Hard-coded `86400` seconds per day (ignores DST), hard-coded 30-day months.
- Naive date arithmetic across DST boundaries; leap seconds in duration math.
- Comparing timestamps from different clocks/sources without a sanity bound.
- `Date` parsing of ambiguous strings (`2024-01-02` vs `01/02/2024`).
- Elapsed time measured with wall-clock time instead of a monotonic clock.

**Text and encoding**
- Slicing UTF-8 / emoji / combining sequences by byte or UTF-16 index → broken characters.
- Assuming `str.length` equals the number of user-perceived characters.
- Locale-sensitive `toLowerCase()` used as a key without a locale.
- Unicode normalization applied where it changes meaning (or omitted where equality matters).
- Comparing strings with locale rules by accident (`localeCompare` in a hot path).

## 3. Memory and allocation

- Unbounded caches or maps with no LRU/TTL eviction.
- Event listeners, subscriptions, observers, and timers not removed on unmount or teardown.
- Buffering a whole file or response instead of streaming.
- Growing arrays/vectors without reserved capacity when the size is known.
- Retaining large closures that capture whole datasets.
- Base64-encoding binary data into memory several times over.
- Deep clones on every update of a large immutable structure.
- Object churn in a per-frame or per-row render path.

## 4. I/O, database, and caching

**Queries**
- N+1: one query to fetch N rows, then N more inside a loop. Cite `1 + N` and the realistic `N`.
- `SELECT *` on a wide table; selecting large blobs that the response does not use.
- Missing index on a filtered or joined column; a function wrapped around an indexed column.
- `LIKE '%term%'` on a large table without a trigram/full-text index.
- Deep `OFFSET` pagination (scans and discards N rows) → keyset/cursor pagination.
- Unbounded query with no `LIMIT`.
- Non-deterministic sort order under pagination (duplicates and gaps).
- A count query on every page that could be cached or approximated.
- Writes inside a loop that could be one batch/`INSERT ... VALUES`.
- `SELECT` then `UPDATE` where one atomic `UPDATE ... WHERE` would do.

**Network and IPC**
- Sequential awaits over independent calls → `Promise.all` / `select!` / `errgroup`, with a concurrency bound.
- Per-item HTTP calls where a batch endpoint exists.
- Re-fetching data already available in the request context.
- Chatty RPC: many round trips where one aggregated call exists.

**Caching**
- Popular key expiring simultaneously across instances → stampede. Use single-flight, jittered TTL, or logical expiry.
- Cache without an invalidation path (a correctness bug wearing an optimization's clothes).
- Cache key missing a dimension that changes the value (tenant, locale, role).
- Negative results not cached, so a missing record hammers the DB.
- Cached value with no version, deserialized into a changed shape.

## 5. Concurrency and async

- Holding a mutex/lock across `await` or slow I/O.
- Nested locks with inconsistent ordering → deadlock.
- Unbounded concurrency over a collection; no semaphore or pool bound.
- Blocking the event loop: synchronous file/CPU work on an async runtime.
- Busy polling instead of events or backoff.
- Spawned task with no owner, no await, and no cancellation path (leak).
- `Promise` rejection with no handler; `fire and forget` on a critical path.
- Race between check-and-act across an `await` (TOCTOU) where a transaction or atomic op is needed.
- Shared mutable state across threads without synchronization; a per-process cache that breaks with more than one replica.
- Thread-pool / connection-pool sized without reference to actual concurrency, or with no queue bound.

## 6. Frontend rendering and assets

**Rendering**
- Layout thrashing: DOM reads (`offsetHeight`, `getBoundingClientRect`) interleaved with writes in a loop. Batch reads, then writes.
- Unthrottled `scroll` / `resize` / `pointermove` handlers doing heavy work.
- Thousands of DOM nodes without virtualization; long lists past ~50–100 rows.
- Animating layout properties instead of `transform`/`opacity`.
- Expensive blur/filter/shadow over large areas.
- `will-change` left on permanently.
- Synchronous layout reads in a render function.

**Core Web Vitals budgets**

| Metric | Good | Needs work | Poor |
| :--- | :--- | :--- | :--- |
| LCP | ≤ 2.5s | ≤ 4s | > 4s |
| INP | ≤ 200ms | ≤ 500ms | > 500ms |
| CLS | ≤ 0.1 | ≤ 0.25 | > 0.25 |
| FCP | ≤ 1.8s | ≤ 3s | > 3s |
| TBT | ≤ 200ms | ≤ 600ms | > 600ms |

**LCP**
- The LCP element (usually the hero image or headline) is not `loading="lazy"`.
- The LCP image carries `fetchpriority="high"`; the rest do not.
- Modern format with `srcset`/`sizes`; no oversized source for the slot.
- Render-blocking CSS inlined or preloaded; third-party scripts deferred.

**CLS**
- Images and embeds have `width`/`height` or `aspect-ratio`.
- Nothing injected above existing content after paint (cookie bars, banners, ads, late errors).
- Fonts swap without metric mismatch (`size-adjust` on the fallback).
- Reserved height for validation text and async rows.

**INP and the main thread**
- No long task over 50ms in an interaction handler.
- Large `JSON.parse` / sort / format moved off the interaction path or into a worker.
- Visual updates batched in `requestAnimationFrame`.

**Assets**
- Unused weights, icons, and code shipped; tree shaking not verified with a bundle report.
- Duplicate libraries for one job.
- Third-party scripts unbounded and unmeasured.

## 7. Resilience and fault tolerance

- Retrying non-idempotent operations (a retried payment creates two payments).
- Retrying without exponential backoff, jitter, and a retry budget.
- Fixed-interval retries producing synchronized storms.
- Retries stacked at several layers, multiplying attempts.
- No timeout on an outbound call → threads and connections accumulate.
- No circuit breaker: a failing dependency consumes the whole pool.
- No bulkhead: one slow dependency starves unrelated paths.
- No degraded mode where the product could serve cached or partial data.
- A queue with no dead-letter path and no replay procedure.
- A scheduled job that is not safe to run twice concurrently.
- Startup that requires manual SQL to recover from a crash mid-write.

## 8. Measurement discipline

- State the measurement method: profiler trace, query log, bundle report, benchmark harness, or a computed cost with stated assumptions.
- Report before/after numbers for any optimization claim; without a baseline the change is unjustified.
- Optimize the largest bottleneck first; micro-optimizing a cold path while a hot path burns is a finding in itself.
- Verify on the device class that matters (low-end Android, not just a flagship), at the network conditions that matter (throttled 3G), and among real users when available.
- A clean profiler run is a floor, not a proof; name what was not exercised.
