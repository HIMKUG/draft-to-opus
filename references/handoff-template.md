# Refactoring Handoff Report (`REFACTOR_HANDOFF.md`)

Write this after completing approved refactoring tranches so any future AI or developer can diagnose an edge issue with a tiny, targeted fix instead of blind patching.

## 1. Safety & Rollback Anchor

- **Original Backup Branch / Tag**: `<branch-or-tag>`
- **One-Command Full Rollback**: `git reset --hard <tag-or-commit>`
- **Working-Tree State Before Starting**: `<clean / which files were dirty>`
- **Commits Applied (One Per Tranche)**: `<list of commit hashes and module names>`

## 2. Module-by-Module Before vs. After

| Module / UI Category | Action Taken | Before (Draft / Patched State) | After (Clean State) | Locked External Contract |
| :--- | :--- | :--- | :--- | :--- |
| `<name>` | `Rewrite` / `Consolidate` / `Prune` | `<what was messy>` | `<new clean structure>` | `<inputs, outputs, invariants>` |

**Locked contract** means the observable behavior a caller depends on: request/response shape, DB rows written, events emitted, error types returned, rendered states. Anything not listed there was free to change; anything listed is frozen.

## 3. Verification Results

- **Characterization / Snapshot Checks**: `<passed / total>`, plus the command that reproduces them
- **Performance Benchmark Delta**: `<before vs after on hotspots>`, with the measurement method
- **Build & Smoke Tests**: `<command and result>`
- **Not Verified**: `<what could not be checked, and why>`

## 4. Exemptions Carried Forward

Items deliberately left alone (high risk × medium/low payoff), each with the one-sentence reason it was exempted. A future agent re-proposing one of these must first disprove the reason.

| Item | Location | Why exempt |
| :--- | :--- | :--- |
| `<name>` | `<file:line>` | `<reason>` |

## 5. Known Residual Risk

Smaller issues found during the refactor and deliberately not fixed, each with its severity and the condition under which it becomes urgent.

## 6. Guide for Follow-Up AI

If a regression appears during manual testing, pass this file plus the failing symptom and the affected module name from Section 2. Fix only against the locked contract in that row; do not re-introduce a global patch, and do not touch Section 4 items without disproving their stated reason. Run the Section 3 commands before and after the fix.
