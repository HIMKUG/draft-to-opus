# Reference Index

Which file to open, and when. Read only what the current step needs.

| When | Read |
| :--- | :--- |
| Starting a scan; need cheap candidates | `detection-signals.md` |
| A measurable rule fires; need the number | `detector-rules.md` |
| Walking the frontend, section by section | `frontend-audit.md` |
| Judging whether the design decides anything | `design-quality.md` |
| Walking the backend, section by section | `backend-audit.md` |
| A checklist item fired; need the exact bug shape | `defect-patterns.md` |
| Checking a known framework | `ecosystem-traps.md` (that stack only) |
| Depth pass on algorithms, numerics, I/O, concurrency | `perf-math-checklist.md` |
| Clustering modules; smells, security, data, release | `full-spectrum-audit.md` |
| Deciding severity, phrasing, ordering, when to stop | `review-discipline.md` |
| Writing the handoff after fixes | `handoff-template.md` |
| Filling the report | `../assets/report-template.html` |

## Coverage map

| Area | Primary | Depth |
| :--- | :--- | :--- |
| Accessibility | frontend-audit §1 | detector-rules §1 |
| Typography | frontend-audit §2 | detector-rules §2 |
| Layout | frontend-audit §3 | detector-rules §3 |
| Color / theme | frontend-audit §4, design-quality §1 | detector-rules §4 |
| Motion | frontend-audit §5 | detector-rules §5 |
| States | frontend-audit §6 | — |
| i18n / hardening | frontend-audit §7 | detector-rules §9 |
| Frontend perf | frontend-audit §8 | perf-math §6 |
| Responsive | frontend-audit §9 | — |
| Implementation integrity | frontend-audit §10, design-quality §8–9 | detector-rules §6 |
| Design judgement | design-quality §0–7 | — |
| Native apps | design-quality §10 | — |
| Layering / modules | backend-audit §1 | full-spectrum §1 |
| API contract | backend-audit §2 | defect-patterns §6–7 |
| Data / persistence | backend-audit §3 | perf-math §4 |
| Auth / authz | backend-audit §4 | defect-patterns §1 |
| Injection | backend-audit §5 | defect-patterns §1–2 |
| Concurrency | backend-audit §6 | perf-math §5 |
| Errors | backend-audit §7 | defect-patterns §4 |
| Resilience | backend-audit §8 | perf-math §7 |
| Observability | backend-audit §9 | full-spectrum §5 |
| Testing | backend-audit §10 | review-discipline §4 |
| Dependencies | backend-audit §11 | detector-rules §10 |
| Triage / evidence | review-discipline | defect-patterns §6 |

## Rules for reading

- One file at a time, the section you need, not the whole file.
- A checklist section that produced no finding still gets a coverage-table row.
- Never report from memory of a checklist; open it. The thresholds and the exact phrases matter.
