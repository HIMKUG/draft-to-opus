# Quick Checklist (Skim / Standard pass)

For a fast pass over one module or one change set. Each line is binary: yes, no, or not applicable. A "no" becomes a finding only after you confirm the location and the consequence. The full depth lives in `frontend-audit.md`, `backend-audit.md`, and `review-discipline.md`.

## Frontend — 20 checks

1. Body and placeholder text meet 4.5:1 in every state and both themes.
2. Every interactive element is ≥ 24×24 (≥ 44×44 on touch) and has an accessible name.
3. Keyboard reaches everything; focus is visible and never clipped; modals trap and restore focus.
4. Every input has a persistent visible label; errors are inline and announced.
5. `prefers-reduced-motion` has a real alternative that keeps the state change.
6. No `transition: all`; no animation of `width`/`height`/`top`/`left`.
7. Entrance is `scale(0.9–0.95)` + opacity, strong ease-out, exit faster than entrance.
8. One hover language; hover is gated by pointer capability and does not move the hovered element.
9. Colors resolve through tokens; no literals outside the token layer, in either theme.
10. Dark mode is designed (separate elevation ramp), not inverted.
11. Type scale is deliberate; adjacent steps differ by ≥ 1.25×; body ≥ 16px on web, ≥ 12px anywhere.
12. Body measure 45–75ch; line-height ≥ 1.3×.
13. Spacing comes from a scale; headings have more space above than below.
14. No card inside a card; no more than two separation devices on one container.
15. Each interactive component covers default, hover, focus, disabled, loading, error, empty.
16. Empty states distinguish first-use / cleared / no-results / no-permission / failure.
17. Long text, 200% zoom, and the longest supported locale do not break the layout.
18. Images have dimensions and alt text; the LCP image is not lazy-loaded.
19. Lists past ~100 rows are virtualized; scroll/resize handlers are throttled or observer-based.
20. Two parallel implementations of one control are flagged as drift, not merged blindly.

## Backend — 20 checks

1. Every query uses bound parameters or an allowlisted identifier path.
2. Every raw ORM escape hatch has zero string interpolation.
3. Every URL sink has a scheme allowlist; SSRF blocks private ranges after resolution.
4. Every endpoint authorizes after authenticating, scoped to owner/tenant.
5. JWT verified (not decoded), algorithm pinned, expiry/issuer/audience checked.
6. Session cookies are `HttpOnly`, `Secure`, `SameSite`; logout invalidates server-side.
7. CSRF protection on browser-authenticated state changes.
8. CORS origins are an explicit list; no `*` with credentials.
9. Request bodies map to field allowlists; `role`/`isAdmin` are not client-writable.
10. Login, OTP, reset, search, export, and paid APIs are rate limited per identity.
11. No query inside a loop; list endpoints paginate with a bounded max page size.
12. Filtered/ordered columns are indexed and no function defeats the index.
13. Multi-step writes are transactional; external side effects happen after commit or via outbox.
14. Retriable writes have an idempotency key or unique constraint.
15. Migrations are reversible or staged; lock window stated.
16. Every outbound call has a timeout; retries use backoff + jitter + a bound.
17. No lock held across `await` or slow I/O; fan-out over collections is bounded.
18. No empty catch; errors carry context and preserve the cause chain; the API boundary maps to safe status codes.
19. Logs are structured with a request/trace id, and contain no secrets or raw PII.
20. Each security boundary has a negative test, or its absence is reported.

## Both

21. Lockfile committed; one library per job; audit command run and counted.
22. `.env.example` complete; startup fails loudly on missing config.
23. Tests are deterministic and assert behavior, not implementation.
24. No hand-written source file over ~1000 lines mixing layers.
25. Every finding has a `file:line`, a consequence, and a tier.

## Using the result

- Group "no" answers by file, order by severity, and confirm each against `defect-patterns.md`.
- Anything you could not evaluate goes in the coverage table as `skipped` with the reason.
- If more than ~8 items fail, switch to the full checklists rather than working from this sheet.
