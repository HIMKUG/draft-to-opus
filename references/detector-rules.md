# Deterministic Rules & Thresholds

Every rule here is checkable from source or a rendered page without judgement. When a rule fires, it is a candidate finding; confirm the `file:line` and the consequence before reporting.

Thresholds are defaults calibrated for a normal web product. A project may override them in its own design doc; when it does, cite the override instead of the default.

## 1. Contrast and legibility

| Rule | Signal | Threshold |
| :--- | :--- | :--- |
| `low-contrast` | computed foreground/background pair | body and placeholder ≥ 4.5:1; large text ≥ 3:1; AAA 7:1 |
| near-miss band | ratio just under the bar | 4.2:1 / 2.8:1 is advisory, not a violation |
| `gray-on-color` | neutral or grey text on a tinted/saturated surface | always a finding; tint from the surface hue |
| `tiny-text` | body text size | < 12px is a defect |
| `undersized-ui-text` | functional text: links, buttons, nav, labels, table cells, meta | < 11px is a defect; legal smallprint floor 10px; sr-only, sup/sub, code excluded |
| `all-caps-body` | uppercase run in one block | ≥ 80 characters is a finding; buttons, nav, and kickers exempt |
| `wide-tracking` | `letter-spacing` on body text | > 0.05em |
| `extreme-negative-tracking` | display tracking | below −0.04em on headings; below −0.07em is squeezed |
| `skipped-heading` | heading level sequence | any jump (h1 → h3) |
| `heading-rhythm` | spacing above vs below a heading | closer to the block above than to its own content |

## 2. Typography

| Rule | Signal | Threshold |
| :--- | :--- | :--- |
| `flat-type-hierarchy` | ratio between adjacent type steps | < 1.25× |
| role count | distinct type roles on the surface | fewer than 3 |
| weight steps | weight difference between roles | < 200 |
| display ceiling | largest heading size | ≤ 6rem |
| `oversized-h1` | headline size × length × viewport share | ≥ 72px, ≥ 40 characters, and ≥ 28% viewport height or ≥ 25% area |
| `line-length` | rendered characters per line | > 80ch on multiple lines; target 65–75ch for prose, 60–75ch for Read, tables may exceed 120ch |
| `tight-leading` | line-height ÷ font-size | < 1.3 |
| `justified-text` | `text-align: justify` | without hyphenation under 45 characters per line; CJK/Thai/Arabic exempt |
| `straggler` | last line holds one word | advisory |
| `unbalanced-heading` | wrapped heading with a far shorter last line | advisory |
| `italic-serif-display` | large italic serif hero headline | template tell |
| label sizing | kicker ≤ 14px; numbered section label ≤ 13px; label ≤ 16px | label-to-heading ratio threshold 0.45; high-level heading ≥ label × 1.3 |
| caption budgets | legal page ≥ 2000 chars; footnote ≥ 60; figure caption ≤ 140; micro-label ≤ 4 words / 32 chars; chart label ≤ 3 words / 16 chars | advisory |

## 3. Layout and spacing

| Rule | Signal | Threshold |
| :--- | :--- | :--- |
| `monotonous-spacing` | distinct spacing values per surface | one repeated value everywhere, no rhythm |
| `cramped-padding` | text to container edge/border | < 8px (target 12–16px) |
| `body-text-viewport-edge` | body text to viewport edge | < 16px; < 12px when viewport ≤ 480px |
| `text-overflow` | content wider than container with real harm | clip, run-into, or edge collision |
| `edge-flush-cards` | cards flush to a scroll container edge | cut-off corners |
| `text-occlusion` | text under an opaque or overlapping element | any |
| `first-viewport-column-overflow` | one column runs far past the fold, its sibling does not | any |
| `clipped-overflow-container` | positioned child inside `overflow: hidden` | advisory |
| `repeated-container-text` | identical literal text in one container | ≥ 3 times |
| `nested-cards` | bordered/elevated container inside another | hard ban |
| spacing scale | padding/margin values | off the declared scale (13px, 27px, 0.7rem) |
| separation stacking | border + shadow + tint + extra padding on one container | 3+ simultaneous is a finding |

## 4. Color

| Rule | Signal | Threshold |
| :--- | :--- | :--- |
| accent budget | distinct element roles painted with the accent | > 2 per viewport |
| accent area | saturated accent share of viewport | > 10% on Operate/Read |
| `design-system-color` | literal color outside the palette | advisory; any hex outside the token set |
| `gray-on-color` | see §1 | always |
| semantic roles | success / warning / error / info present and distinct | missing role or shared hue is a finding |
| disabled contrast | disabled control vs its ground | < 3:1 |
| `ai-color-palette` | purple/violet gradient or cyan-on-dark signature | finding |
| `cream-palette` | reflex warm cream/beige page background | finding |
| `gradient-text` | `background-clip: text` or gradient fill on text | finding |
| `dark-glow` | colored glow / zero-offset chromatic halo | effective alpha ≥ 0.14 and peak contrast ≥ 1.30 |
| `radial-halo`, `radial-spotlight-glow` | chromatic radial wash, accent spotlight behind hero | dark-ground halo alpha ≥ 0.12; root wash alpha ≤ 0.1 |
| `hard-offset-shadow` | unblurred offset shadow | offset ≥ 4px with 0 blur; neobrutalist world exempt |
| `gpt-thin-border-wide-shadow` | hairline border + wide soft shadow on every card | blur ≥ 32px across ≥ 3 cards in a row |
| `buried-raster` | raster under a near-opaque wash or near-zero opacity | compliance token, not content |

## 5. Motion

| Rule | Signal | Threshold |
| :--- | :--- | :--- |
| duration by consequence | measured transition | feedback 100–150ms; routine state 150–300ms; layout/overlay/view 300–500ms; authored focal 500–800ms; Operate 150–250ms |
| control transitions | color/border/shadow | ~120ms |
| toggle | on/off transition | ~220ms |
| exit vs entrance | measured both | exit must be faster |
| `bounce-easing` | overshoot/elastic curves | advisory; needs a stated reason |
| frame budget | measured frame time | 16ms for 60fps; < 50fps means simplify |
| `pulsing-dot` | decorative animated status dot | finding |
| `blinking-cursor` | fake typing caret | finding |
| `marquee` | continuously auto-scrolling content | finding |
| `will-change` at rest | static declaration | finding |
| `transition: all` | declaration | finding |
| layout-property animation | `width`/`height`/`top`/`left`/`margin` | finding outside a bounded, justified case |
| `scale(0)` entrance | keyframe | finding |
| `ease-in` entrance | timing function | finding |
| reduced-motion `0.01ms` global kill | stylesheet | anti-pattern; kills necessary feedback |
| crossfade dip | sampled opacity sum of old+new | outside 0.95–1.05 |
| entrance replay | existing content re-animating | finding |
| end paint swap | top layer changes when transition layers removed | finding |

## 6. Implementation integrity

| Rule | Signal | Threshold |
| :--- | :--- | :--- |
| `broken-image` | `<img>` with empty, missing, or placeholder `src` | finding |
| `script-error` | uncaught exception or parse failure on load | error severity |
| `content-hidden-at-rest` | share of text still hidden after reveals should have run | error severity |
| `design-system-font` | font not declared in the design doc | finding |
| `design-system-font-size` | literal size off the documented ramp | tolerance 0.5px |
| `design-system-radius` | literal radius off the documented scale | tolerance 0.5px |
| `design-system-color` | literal color off the palette | channel tolerance 6 |
| unconsumed tokens | token defined but never referenced through `var()` | token soup signal |
| source file size | hand-written source file | > 1000 lines flagged |
| `side-tab` | accent bar down one side of a rounded box | only on radius ≥ 4px; bar 2–12px wide; aspect ratio ≤ 1.1 reads as circular |
| `border-accent-on-rounded` | thick accent border against large radius | finding |
| `icon-tile-stack` | rounded icon tile directly above a heading | tile background alpha ≥ 0.05 |
| `hero-eyebrow-chip` | small caps chip/pill above an oversized hero headline | finding |
| `kicker-above-heading` | tracked caps block immediately above a heading | hard ban, no exemption; size ≤ 14px, uppercase, tracking ≥ 0.05em |
| `numbered-section-labels` | 01 / 02 / 03 scaffold | advisory |
| `shape-assembled-illustration` | hero SVG from piled primitives | advisory |
| `organic-clip-path` | curved clip-path approximating an organic edge | ≥ 10 vertices on the polygon |
| `repeating-stripes-gradient`, `codex-grid-background` | decorative stripes / hairline grid | advisory |
| `marketing-buzzword` | streamline / empower / supercharge / world-class / enterprise-grade / next-generation / cutting-edge | finding |
| `aphoristic-cadence` | sections landing on the same "X. No Y." shape | ≥ 3 |
| `em-dash-overuse` | em-dash density | ≥ 8 and roughly 1 per 500 characters; advisory |
| banned copy list | seamlessly / robust / elevate / underscore / pivotal / delve / in summary / moreover / furthermore | style rule |

## 7. Cognitive load

| Rule | Signal | Threshold |
| :--- | :--- | :--- |
| grouping | items per visual group | ≤ 4 |
| decision points | visible options at one decision | ≤ 4; 5–7 needs grouping; 8+ is overloaded |
| navigation | top-level items | ≤ 5 |
| sidebar | sibling choices per level | ≤ 4 |
| time to first action | core task completion | 60 seconds; primary action identifiable within 5 seconds of first paint |
| zoom | layout at 200% zoom | usable, no loss |

## 8. Performance

| Rule | Threshold |
| :--- | :--- |
| LCP | ≤ 2.5s good, ≤ 4s needs work |
| INP | ≤ 200ms good, ≤ 500ms needs work |
| CLS | ≤ 0.1 good, ≤ 0.25 needs work |
| FCP | ≤ 1.8s |
| TBT | ≤ 200ms |
| image quality | 80–85% is usually imperceptible |
| image dimensions | source ≤ 3× the displayed size |
| list virtualization | past ~50–100 rows |
| chart elements | SVG/DOM per datum past ~1–2k elements |
| main-thread task | > 50ms in an interaction handler |
| scan scope | ≥ 500 scannable files means narrow the scope or ask |

## 9. Internationalization

- German runs ~30% longer than English; budget 30–40% expansion.
- Mobile inputs ≥ 16px or iOS Safari force-zooms and breaks the layout.
- Persian/Arabic locales use Eastern Arabic-Indic digits through `Intl`.
- Preserve ZWNJ; treat Yeh/Kaf variants as equal in search, distinct in storage.

## 10. Foundations (project-level gates)

These are project artifacts, not per-file rules. Each is present, absent, or broken.

1. **Secrets out of the repo** — no real key/secret/token/password values in tracked files; no passwords embedded in URLs.
2. **Readable contrast** — the token pairs actually used meet §1.
3. **No generic AI patterns** — §4 and §6 slop rules below their count threshold.
4. **Not-found page** — a real 404 route, not a framework default blank.
5. **App icons** — favicon plus large icons as real image files.
6. **Social previews** — `og:image` / `twitter:image` at roughly 1200×630.
7. **Legal pages** — privacy and terms exist and are linked from the footer.
8. **README runs** — install and run commands are present and the scripts they name exist.
9. **CI runs tests** — a pipeline on push/PR that executes the test command.
10. **Design tokens** — custom properties defined *and* consumed through `var()`.
11. **Reduced motion** — a real guard, not a commented-out block.
12. **Real packages** — dependency names resolve to real packages, not typosquats.
13. **Dependency scanning** — dependabot/renovate or equivalent configured.
14. **Error tracking** — an SDK dependency initialized at the entry point.
15. **Reversible migrations** — each migration has a down/rollback path.
16. **No giant files** — hand-written source over 1000 lines.

## 11. Chapter caps for a report

- At most 3–5 priority issues presented in full.
- At most ~8 material fixes in a handoff.
- At most 5 findings surfaced per edit-hook pass, 8000 characters.
- Multi-page targets: pick 3–5 representative pages for rendered checks rather than all of them.

## 12. Scoring anchors

Each dimension is scored 0–4 with a written anchor, never a bare number:

| Score | Meaning |
| :---: | :--- |
| 0 | systemic failure; the bar is not met anywhere |
| 1 | major gaps; isolated good practice |
| 2 | partial; significant gaps remain |
| 3 | good; the bar is met with minor gaps |
| 4 | excellent; coherent and intentional, approaches the ceiling |

Bands for a 20-point five-dimension audit: 18–20 Excellent, 14–17 Good, 10–13 Acceptable, 6–9 Poor, 0–5 Critical.

A domain scored `n/a` is removed from the denominator rather than scored zero or four.
