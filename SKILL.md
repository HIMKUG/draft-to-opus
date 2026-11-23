---
name: draft-to-opus
description: 草稿到作品 (Draft-to-Opus) mid-project codebase consolidation, 3-stage bottom-up audit, frontend craft/a11y audit, full-spectrum performance/math/security/resilience review, and model-tiered refactoring skill. Use when the user wants to audit an AI-drafted project ("草稿到作品" or "draft-to-opus"), run a progressive 3-tier scan (micro -> module emergence -> macro release), judge frontend quality (contrast, touch targets, motion floor, state coverage, design-system drift), score repository health, generate a low-cognitive-load editorial HTML report with P0-P3 severity plus Risk x Payoff triage and Fast-vs-Frontier model routing, or safely execute fixes via subagents with Git rollback checkpoints.
---

# 草稿到作品 (Draft-to-Opus)

Turn messy mid-project AI drafts into clean, fast, secure, resilient architecture without breaking working behavior. Execute as a two-stage workflow: first run a 3-stage bottom-up scan to populate the progressive-disclosure HTML report, then execute approved fixes via model-tiered subagents with Git rollback protection.

## Phase 1: 3-Stage Bottom-Up Emergence Scan (Read-Only)

Scan from concrete leaf evidence upward so macro patterns emerge naturally without redundant full-repo passes. Every finding MUST cite `file:line`.

### Stage 1: Micro / Leaf Scan (Single File & Function)

1. **Auto-detect stack and baseline**: Inspect manifests, configs, and directory layout. If no predecessor modules exist, extract draft intent and match proven libraries only for non-trivial or duplicated logic. Open `references/README.md` for the coverage map — it says which checklist covers which area and which file gives the depth.
2. **Leaf code signals** — for a skim or single-module pass start from `references/quick-checklist.md` (25 binary checks); for a full repository pass walk the matching checklist below. Do not paraphrase either from memory:
   - **Frontend**: `references/frontend-audit.md`, ten sections — accessibility (contrast ratios, 24/44px targets, keyboard and focus management, ARIA, forms, reduced motion), typography (role scale, measure, line breaks, optical alignment, font loading, localization stress), layout (squint test, grouping, rhythm, containers, layering, extremes), color and theming (tokens, dark mode, color meaning, depth, imagery and icons), motion (frequency rule, timing table, easing, transform origin, hover, property discipline), states (the state matrix, empty-state types, loading, concurrent UI), hardening and i18n (extreme input, Arabic-script specifics, RTL on `dir="rtl"` pages only, interface copy, error surfaces, degradation, first-run), frontend performance (Core Web Vitals budgets, LCP/CLS/INP mechanics, lists, assets), responsive (breakpoints, input method, custom controls under touch), implementation integrity (drift taxonomy, evidence discipline, positive findings). Record measurable numbers, never impressions.
   - **Frontend judgement**: `references/design-quality.md` — decide the surface mode first (Persuade / Operate / Read / Experience), then check accent budget, primary-action competition, contrast-pair coverage, dark-theme elevation ramp, density and restraint, simplification budgets (type, palette, variants, nesting), delight boundaries, data-visualization legibility, component vocabulary and overlay clipping, generated-UI tells, design-system truth (consumed tokens, bounded scale, documented states), and native app surfaces when the product is an app. Each criterion is a count, a ratio, or a structural signal; structural ones default to P2/P3 and never P0. Three or more slop tells on one page means the surface was never judged — say that in the implementation-integrity verdict.
   - **Backend**: `references/backend-audit.md`, eleven sections — layering and module structure (dependency direction, coupling quality table, cohesion, over-engineering), API contract (status codes, envelopes, compatibility, contract drift), data and persistence (N+1, indexes, schema constraints, migrations, caching, idempotency, transactions), authentication and authorization (hashing, sessions, JWT, IDOR, tenant isolation), input and injection (SQL, shell, path, SSRF, XSS, CSRF, CORS, mass assignment, rate limits), concurrency (event loop, locks across `await`, fan-out bounds, cancellation, state machines), error handling (context, types, cause chains, boundaries), resilience (timeouts, backoff with jitter, circuit breakers, bulkheads, idempotent jobs), observability (structured logs, trace IDs, redaction, runbooks, FinOps), testing (security negatives, error paths, determinism, honest gaps), dependencies (one library per job, lockfile, audits, licenses).
   - **Performance and math depth**: `references/perf-math-checklist.md` for algorithmic, numerical, memory, I/O, concurrency, rendering, and resilience losses, plus the Core Web Vitals budgets.
   - **Cross-cutting smells**: `references/full-spectrum-audit.md` for the six mid-level module smells, security hygiene, data/state-machine/migration integrity, language-agnostic code smells, and release readiness.
   - **Concrete defect shapes**: `references/defect-patterns.md` — second-order and allowlist injection, XSS sinks by context (URL / DOM / framework escape hatch / attribute / JSON-in-script / CSP), resource and lifecycle leaks, state and logic races, performance defects with a number attached, and the triage discipline that decides blocking vs non-blocking. Use it whenever a checklist item fires and you need the exact shape and the phrasing.
   - **Signal pass**: `references/detection-signals.md` — the grep-able strings and measurable checks for each area. Run the signals that fit the detected stack to locate candidates cheaply, then confirm each hit against the checklist. Record the signals run, hit counts, and skipped signals in the coverage table.
   - **Thresholds**: `references/detector-rules.md` — the numeric bar for every measurable rule (contrast, size floors, line length, spacing, accent budget, motion durations, CWV budgets, cognitive-load limits) plus the project-level foundations gates and the 0–4 scoring anchors. Cite the threshold, not an opinion, when a rule fires.
   - **Ecosystem traps**: `references/ecosystem-traps.md` — idiom-level defects that read fine inside their own framework and break in production (React stale closures and dropped promises, Vue reactivity loss, Python mutable defaults and blocked event loops, Go defer/map/slice traps, Rust lock-across-await, Java proxy bypass, C# async void, Swift retain cycles, Kotlin cancellation, Flutter build-time futures, PHP type juggling, Rails mass assignment, NestJS nested validation, Svelte runes, Angular zoneless, FastAPI/Django async misuse). Read only the sections for the detected stack.
   - **Separate the two evidence classes**: deterministic findings (source hit, measured ratio, computed px/ms) go in the action list; subjective judgments (taste, mood, "feels heavy") go under suggestions only, and never become P0 or a rewrite trigger.

### Stage 2: Mid-Level Emergence (Cluster Stage 1 Signals)

Aggregate Stage 1 evidence by directory and call graph to surface cross-file patterns:

1. **Frontend UI categories**: Group everything found in frontend-audit sections 1–4 and 6 into the six control categories — Selection, Input, Overlay, Navigation, Feedback, Data Display — and decide **仅统一令牌** vs **合并标准组件** per category. Apply **Duplication Over Coupling** (never merge logic across distinct business domains). Record which interactive **states** exist across each category's variants; a state handled in some variants and missing in siblings is a merge blocker. Design-system drift (two parallel implementations of one control, one value under two token names) counts here. Classify each drifted instance as missing token / one-off implementation / conceptual mismatch / local defect — the fix level differs for each.
2. **Backend module tree & mid-level smells**: Label provenance (`pro` / `semi` / `draft`) and fan-in count. Flag **Scattered Functionality**, **God Object**, **Unstable/Hub Dependency**, **Redundant Abstraction**, **Shared Mutable State**, and **Data Clumps**, rating each flagged dependency by coupling type and each flagged module by cohesion type (backend-audit section 1). Report over-engineering too — single-implementation interfaces, one-`if` strategy stacks, unused boat anchors — with its concrete cost in files or hops.
3. **Boundaries**: Walk `references/backend-audit.md` sections 4–11 (auth, injection, data, concurrency, errors, resilience, observability, testing, deps) and `references/full-spectrum-audit.md` (six smells, security hygiene, data integrity, language-agnostic smells, release readiness). Every security boundary needs a negative test cited or its absence flagged.
4. **False-positive filter**: Move ugly but stable, intentional designs into the **虽然丑但别乱动** exemption list. A stable module with no tests is not exempt — it is a rewrite precursor and belongs in the risk list.

### Stage 3: Macro Architecture & Release Readiness

Synthesize Stage 2 boundaries without re-scanning raw files:

1. **Layer order & 3 anti-risk questions**: Verify top-down layer discipline and answer in plain Chinese: **关键处能否自愈** (bounded retry+jitter, circuit breaker, state recovery, idempotent jobs), **能不能保证下线** (bulkheads, cached/degraded floor, pool boundaries), **极端情况是否会崩** (empty, huge payload, race, timeout, disk-full, clock jump, overlap of scheduled jobs).
2. **Release readiness**: Check **a11y & i18n**, **Build/CI portability** (path separators, case sensitivity, platform-specific commands, native deps, Node/Python/runtime version pinning), **Schema migration reversibility** including lock-window estimate, **FinOps rate limits and per-tenant budgets**, **Operability docs** (`.env.example`, startup failure on missing config, rollback runbook, dead-letter replay procedure), and **dependency posture** (lockfile, audit command and result, one library per job).

## Risk x Payoff Matrix & Model-Tier Routing

Classify every finding on **Risk x Payoff**, and assign the right model tier:

- **Fix (Execute)**:
  - All **Low Risk** items -> route to **轻量快速模型** (Flash/Haiku/Mini: Token cleanup, duplicate `@keyframes`, dead code, `HashSet` swap, empty `catch` logging, `.env.example`).
  - All **Medium Risk** items -> route by scope: single-file fixes to **轻量快速模型**; cross-file/state-machine fixes to **高阶推理模型**.
  - **High Risk x High Payoff** items (critical `O(n^2)`/lock bottlenecks, auth/IDOR holes, core self-healing) -> route to **高阶推理模型** (Opus/Pro/Reasoning) with strict pre-rewrite characterization snapshots.
- **Leave Alone (Exempt)**:
  - **High Risk x Medium/Low Payoff** -> do NOT touch; list in exemptions.

Every finding also carries a **severity tag** so the list sorts without re-reading:

- **P0 Blocking**: task cannot complete, data can be corrupted, auth bypass, or a page that will not load. Fix first.
- **P1 Major**: real user difficulty, or a WCAG AA / contract violation. Fix before release.
- **P2 Minor**: annoyance with a workaround. Next pass.
- **P3 Polish**: no real user impact. Report only a handful — a long tail buries what matters.

Blocking is decided by reachability, not by category: the same defect in dead code, test-only code, or behind a disabled flag is downgraded and the finding says why. A performance finding without a number is a suggestion, never blocking. One root cause gets one finding listing all its call sites, not one finding per site.

Each finding is written in six fields: `file:line` location, category, user impact, violated standard (WCAG rule / Core Web Vitals budget / contract), fix, and tier (`fast` / `opus` / `exempt`). State confidence inside the finding — certain (path visible), likely (dependency of the change), unverified (needs runtime, with what would confirm it). A false positive costs more than a missed nit: if the sink is not reachable or the input is not attacker-controlled, downgrade to a question.

## Health Score Rubric (100 Points)

- UI Control Convergence (15 pts) — frontend sections 1–4 and 6: a11y, typography, layout, theming, state coverage
- Anti-Patch & Mid-Level Modularity (15 pts) — backend sections 1 and 2: boundaries, coupling/cohesion, over-engineering, implementation drift
- Performance & Mathematical Health (20 pts) — frontend performance (section 8), motion cost (section 5), and perf-math-checklist in full
- Architectural Order & Resilience (20 pts) — backend sections 6 and 8: concurrency, timeouts, backoff, breakers, bulkheads, recovery
- Security, Data Integrity & Observability (20 pts) — backend sections 4, 5, 7, 9 plus data integrity from section 3
- Release Readiness, Dependencies & Testability (10 pts) — backend sections 10–11, frontend sections 7 and 9, migration and operability gates

A dimension scores only on evidence actually collected. If a dimension was not examined (no backend in the project, no test suite to read), say so and score it out of a renormalized total rather than awarding or deducting points from guesswork.

## Review Discipline

`references/review-discipline.md` governs every phase. The rules that most often get skipped:

- **Evidence first**: no finding without a `file:line` or a measurement; no `file:line` means no finding.
- **Two evidence classes**: deterministic findings set severity; judgement findings are suggestions, capped at P3, never a rewrite trigger.
- **Absence is not a pass**: an unreviewed block is `skipped` in the coverage table with a reason, never silently clean.
- **Ordering**: evidence validity → P0 correctness/security → P1 contract/a11y → P2 craft → P3 polish (few).
- **Caps**: 3–5 priority issues in detail; a handoff carries at most ~8 material fixes.
- **Two rounds maximum** on any fix pass; a round that resolves nothing stops the loop.
- **Scope honesty**: a verdict covers only what was checked. Declare the method (full / source-only / partial) in the report header.

## Phase 2: Populate Minimal Editorial HTML Report

Copy `assets/report-template.html` and populate **only** `window.REPORT_DATA`. Keep all text ultra-concise (1 short plain-Chinese sentence per cell, zero jargon leaks). The template uses progressive disclosure so users see the score, action plan, and model routing immediately without cognitive overload.

- Fill `coverage[]` with one row per checklist block (frontend 1–10, backend 1–11): `done` with what was scanned, `partial` with what stayed unverified, or `skipped` with the concrete reason. A skipped block lowers the renormalization denominator; it is never silently treated as clean.
- Actions are sorted at render time by `severity` (P0 → P3), so fill it honestly.
- Include positive findings alongside the defects: name what already works and must be preserved. A report that only lists demolition order gets ignored or over-corrected.
- Keep P3 few — a long tail buries the findings that matter.
- The template escapes every field, reduced-motion disables the count-up/ring/bar animation while keeping the values visible, and the dimension bars expose `role="progressbar"`. Do not reintroduce raw `innerHTML` interpolation.

## Phase 3: Safety-First Subagent Execution and Handoff

1. **Mandatory safety checkpoint**: Verify clean Git status, create a dedicated branch/tag, and save a full backup before any edit.
2. **Model-tiered subagent splitting**: Dispatch approved tasks to isolated subagents matched to their assigned model tier (one module/tranche per subagent).
3. **Characterization lock before rewrite**: Freeze observable inputs/outputs as tests or snapshots *before* rewriting any over-patched or hotspot module, verify equivalence + benchmark gains, and commit per module.
4. **Handoff document**: Output `REFACTOR_HANDOFF.md` using `references/handoff-template.md`.

## Gotchas

- Never touch `High Risk x Medium/Low Payoff` items.
- Never exempt a security hole. Authorization bypass, cross-tenant access, command injection, and unverified tokens are P0 by default; the risk×payoff exemption applies only to maintainability, style, and performance work.
- Never bundle 10+ module rewrites into one unchunked session; split by module and commit per tranche.
- Never write characterization tests *after* rewriting code. A stable module with no tests is a rewrite precursor, not an exemption.
- Never raise a finding to P0/P1 from taste alone: "feels heavy", "looks generic", "should be cleaner" are suggestions, not defects. Only measured or source-cited evidence sets severity.
- Never claim a checklist section was reviewed without citing at least one `file:line` for it. An all-clear section states what was scanned and what could not be scanned.
- When the target cannot be rendered (Tauri/WKWebView, WebKitGTK, no browser tool, offline bundle), scan source only and state "rendered check did not run" in the report — never silently imply visual verification.
- `prefers-reduced-motion` fallback must preserve the state change (e.g. keep the score visible, drop the count-up), not blanket-kill all feedback with `0.01ms`.
- Count before concluding: N+1 means 1+N queries with N named; a memory leak names the listener or subscription; an `O(n²)` names the two loops. An unquantified "slow" or "messy" is not a finding.
