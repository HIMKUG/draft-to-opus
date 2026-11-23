# Frontend Audit Checklist

Stage 1 leaf evidence, Stage 2 control convergence, and report drawer 02 all draw from this file.
Every finding needs a `file:line` and a measurable value (contrast ratio, px, ms, character count). "Feels heavy" is not evidence; "22px hit target at `Button.tsx:41`" is.

## 0. Scoring map

The ten sections below feed two rubric dimensions. Do not score them separately.

| Section | Feeds |
| :--- | :--- |
| 1 Accessibility | UI Control Convergence (15) + Release Readiness (10) |
| 2 Typography | UI Control Convergence |
| 3 Layout & spacing | UI Control Convergence |
| 4 Color & theming | UI Control Convergence |
| 5 Motion | Performance & Mathematical Health (20) |
| 6 States | UI Control Convergence + Release Readiness |
| 7 Hardening & i18n | Release Readiness |
| 8 Frontend performance | Performance & Mathematical Health |
| 9 Responsive | Release Readiness |
| 10 Implementation integrity | Anti-Patch & Mid-Level Modularity (15) |

Rate each section 0–4: 0 = systemic failure, 1 = broad gaps, 2 = partially handled, 3 = mostly met with minor gaps, 4 = coherent and intentional. Report the rating per section in drawer 02; the parent rubric absorbs it.

---

## 1. Accessibility

Judge by measurement, not impression. Every check answers with a computed value or a selector.

**Contrast**
- Body and placeholder text ≥ 4.5:1. Large text (≥ 24px, or ≥ 18.66px bold) ≥ 3:1. AAA targets 7:1 / 4.5:1 where the product claims it.
- Secondary text on a colored surface must be tinted from that hue or the foreground color — grey on brand color is the classic failure.
- Contrast must hold in **every** state: hover, focus, disabled, selected, error, and inside both themes.
- Disabled controls are exempt from WCAG but still need a legible difference from enabled; "invisible = disabled" is a defect.
- Placeholder text is not a label and must not be the only cue for required format.

**Touch and pointer targets**
- ≥ 24×24 CSS px is the WCAG 2.5.8 floor. Spacing exception: draw a 24px circle centered on the target; it may not overlap another target's circle or another undersized target's circle.
- Mobile-web and native-style controls ≥ 44×44.
- On `pointer: coarse`, targets grow; a control that is only usable with a mouse fails.
- Icon-only buttons carry an accessible name (`aria-label` or visually hidden text), not a `title` alone.

**Keyboard**
- Every function reachable by keyboard. Tab order follows visual order. No keyboard trap outside a modal, and a modal traps focus *inside* it and restores focus to the trigger on close.
- `Esc` closes overlays; `Enter` submits single-field forms; `Cmd/Ctrl+Enter` submits textareas.
- Skip link for long navigation. Roving `tabindex` for composite widgets (tabs, menus, grids) per ARIA Authoring Practices.
- Focus is always visible and never clipped by `overflow: hidden` on an ancestor.

**Focus management**
- Focus moves to the dialog/route on open, returns to the trigger on close.
- Route changes announce the new page title to screen readers.
- Focus never lands on a hidden or `display: none` element.
- `:focus-visible` styles are deliberate; `outline: none` with no replacement is a defect in every case.

**Semantics**
- One `<h1>`, no skipped heading levels, headings used for structure rather than size.
- Landmarks: `header` / `nav` / `main` / `footer` / `aside`, one `main`.
- Buttons are `<button>`, links are `<a href>`; a `div` with `onclick` must be reported and fixed.
- Lists are lists; tables have `<th>` with `scope`; forms have `<fieldset>/<legend>` where grouping matters.
- Language: `<html lang>` set and updated on locale change.
- Icon-only controls and images have accessible names; decorative images use `alt=""`.
- Custom components expose role and state (`aria-expanded`, `aria-selected`, `aria-checked`, `aria-current`), not just visuals.
- Live regions: toasts, validation results, and async status use `aria-live="polite"`; only genuine interruptions use `assertive`.
- `aria-hidden` never wraps focusable content.

**Forms**
- Every input has a persistent visible `<label>`; placeholders are examples, not labels.
- Errors are inline, next to the field, described via `aria-describedby`, and re-announced on resubmit.
- Required vs optional is marked consistently and programmatically (`required`, `aria-required`).
- Autocomplete tokens set where the browser can help (`email`, `current-password`, `one-time-code`).
- Input `type` and `inputmode` match the data; no `type="text"` for a date or number.
- Mobile inputs ≥ 16px font size, otherwise iOS Safari zooms the page on focus and breaks the layout.
- Long forms preserve user input after a failed submit.
- Destructive confirmation names the object and consequence; `OK` / `Yes` / `Submit` alone is a defect.
- Guard against double submit: disable or ignore while in flight.

**Screen reader and assistive tech**
- Reading order matches visual order in DOM, not just in CSS order.
- Dynamic content changes are announced or moved to a focusable region.
- Custom sliders, comboboxes, and date pickers follow the ARIA pattern or use native elements.
- High-contrast / forced-colors mode: nothing disappears, nothing relies on background images only.
- Zoom to 200% and 400% without loss of content or horizontal scrolling on the reading axis.
- `prefers-reduced-transparency`, `prefers-contrast`, and `prefers-reduced-data` honored where the design depends on them.

**Motion accessibility**
- `prefers-reduced-motion: reduce` has a real alternative, not a global `0.01ms` kill. Reduce spatial movement; keep opacity, color, and state transitions that carry meaning.
- No flashing above 3 Hz. No parallax tied to scroll on vestibular-sensitive surfaces.
- Autoplay loops are pausable and stop offscreen or when the tab is hidden.

---

## 2. Typography

**Scale and roles**
- A deliberate role scale exists (display / heading / body / label / caption / data). Adjacent steps differ enough to read as different jobs — a 15px vs 16px pair is noise; a ratio under ~1.25× between adjacent steps is a finding.
- Repeated roles stay identical across screens and states; drifted one-offs are findings.
- The fewest families that carry the hierarchy. A second family needs a role only it can do.
- **Overused defaults**: Inter / Roboto / Plus Jakarta / Space Grotesk / Geist as the sole voice of a product surface is a suggestion, not a defect — but it correlates with an unexamined type system, so it is worth naming once.
- A full-sentence headline at display size that swallows the viewport is a finding when it pushes the working action below the fold on the target viewport.

**Text legibility floors**
- Body text below 12px, functional/interactive text below 11px, and legal smallprint below 10px are findings regardless of a declared ramp.
- Uppercase runs over ~80 characters, and tracking above ~0.05em on body text, are findings.
- Line height below ~1.3× the font size on body copy is a finding.
- Justified text without hyphenation in a measure under ~45 characters per line is a finding.
- Heading levels skip (h1 → h3) breaks the document outline; a heading closer to the block above than to its own content breaks the reading rhythm.
- Display italic serif hero headlines are a template tell; name as a suggestion.
- Body text closer than 16px to the viewport edge (12px under 480px wide) reads as a mistake at that size.

**Reading**
- Body measure 45–75ch. Long-form pairs a wider measure with more leading.
- Body floor 16px / 1rem on web unless a dense role or platform convention justifies it.
- Line height tuned to face, width, language, and contrast — not one universal ratio. Light-on-dark text needs more leading, a touch more tracking, and sometimes a step more weight.
- Paragraph rhythm uses spacing or first-line indent, not both.
- Numeric data uses `font-variant-numeric: tabular-nums`; code and identifiers use the mono family only where they are code or measurement.

**Line breaks**
- `text-wrap: balance` on headings and short centered blocks; `text-wrap: pretty` on body copy.
- Hard breaks only between phrases, checked at every width the heading ships at.
- A deliberately short last line (poster, pull quote) is intentional; a straggler word on a card heading is not.

**Optical alignment**
- `text-box: trim-both cap alphabetic` on the label element, not the flex container — on an inline-flex button the text is an anonymous flex item and trim on the button never reaches it. Wrap the label in a block `<span>` and trim that.
- Fallback `@font-face` sets `size-adjust` from cap-height ratio so trimmed labels do not jump when the web font loads.
- Judge rendered labels: mixed-case labels sit in the x-height, whose center is below the cap center.

**Loading**
- `font-display: swap` or `optional`; no invisible text on slow connections.
- Only used families, weights, and subsets ship. `unicode-range` limits the character set.
- Metric-compatible fallbacks and `size-adjust` prevent reflow when the webfont arrives.
- Variable fonts set only the axes used; no `wght` range that spans the whole file when two weights are needed.
- Preload the one or two fonts the first viewport needs; do not preload the full set.

**Localization stress**
- Long translations (German is commonly 30% longer) must not clip, overflow, or truncate meaning. Test with the longest supported language.
- CJK line breaking, Arabic joining, and Devanagari shaping render correctly.
- Numbers, dates, currency, and plurals go through `Intl`, not string concatenation.

---

## 3. Layout and spacing

**Structure**
- Squint test: with detail blurred, primary, secondary, and the major groups are still identifiable in order.
- The topology matches the content: repeated cards are genuinely equivalent, not a framework default.
- Grouping uses proximity first. Containers compensate for weak proximity only when proximity cannot do the job.
- Nesting depth is justified. A card inside a card is a defect; a container whose only job is a border is noise.
- Density matches use frequency, decision complexity, and surface mode. A dashboard and a marketing page do not share one density.

**Rhythm**
- A documented spacing scale is in use, not one-off values. A 4-unit base usually provides the middle steps an 8-only scale lacks.
- Tight and generous intervals create contrast; one repeated value for everything flattens hierarchy.
- Spacing above a heading is larger than spacing below it.
- Sibling rhythm uses `gap` where it expresses the relationship more directly than child margins.
- Optical corrections are justified by the rendered result, not by arithmetic alone.

**Containers**
- One container width per layout family; `max-width` prevents stretching on 4K.
- Container queries where the same component ships in sidebar and main column.
- `minmax(0, 1fr)` on image- or table-bearing grids; grid and flex children carry `min-width: 0` so they can shrink below content size.
- `overflow-x: clip` rather than `100vw` to avoid scrollbar-induced overflow.
- Text containers expand with content: no fixed heights on text blocks, no `height` where `min-height` is meant.

**Overlays and layering**
- z-index comes from a small named scale, not arbitrary thousands.
- Stacking contexts are not accidentally created by `transform`/`filter` on a parent.
- Sticky and fixed elements do not cover content at any breakpoint; scroll-margin accounts for sticky headers.
- Safe areas: `env(safe-area-inset-*)` with `viewport-fit=cover` on notched devices.
- Modals and drawers use `overscroll-behavior: contain` so background scroll does not bleed.

**Extremes**
- Empty states, one item, thousands of items, and very long single values all keep the structure.
- Error slots reserve height (e.g. `min-height: 20px`) so validation does not shift layout.
- Scroll containers have visible affordance and reachable end content (no clipped focus ring or shadow).

---

## 4. Color and theming

**Tokens**
- Every color comes from a token; literal hex/rgb outside the token block is a finding.
- Tokens are semantic (`--surface-raised`, `--text-muted`) rather than value-named (`--gray-200`) at the point of use.
- One value does not appear under two different token names; two tokens do not resolve to the same value with different meanings.
- The palette is generated from a scale, so a new shade does not require a new hand-picked hex.

**Dark mode**
- Every surface, border, and text token has a dark counterpart; no component ships a hard-coded light background.
- `color-scheme: dark` is set on `<html>` so form controls and scrollbars follow.
- Contrast is re-verified in dark mode — the light-mode ratios do not transfer.
- Images, illustrations, and shadows are tuned: pure-black shadows are invisible, so depth needs a different device.
- Theme switching updates computed values; nothing is frozen at first paint.
- System preference (`prefers-color-scheme`) is respected unless the user has chosen explicitly, and the explicit choice persists.

**Color meaning**
- Semantic colors (success / warning / danger / info) keep the same meaning everywhere.
- Color never carries a message alone — status also has text, icon, or shape.
- Charts and data viz are distinguishable in greyscale and under common color-vision deficiencies.

**Depth**
- Shadows carry an offset and soft blur. A zero-offset colored halo is decoration, not depth.
- The elevation system is declared once: border or shadow, not both on the same card.
- Card radii stay coherent per nesting level; pills are for small controls.

**Imagery and icons**
- Every content image has meaningful `alt`; decorative images carry `alt=""` rather than a description.
- Images declare `width`/`height` or `aspect-ratio`; a layout that shifts when a photo arrives is a CLS finding.
- Art direction uses `<picture>` when crops differ per viewport; resolution changes use `srcset`/`sizes`, not one oversized file.
- Video and audio: no autoplay with sound; controls are visible; captions or a transcript exist where speech carries meaning; heavy media is not loaded on a `Save-Data` or metered connection.
- SVGs are inline or sprite-based when they need theming; decorative SVGs are `aria-hidden`.
- Icons come from one family or a coherent authored set — one stroke weight, one corner radius, one optical size. Mixed icon fonts, emoji as icons, or glyphs standing in for a drawn icon set are findings.
- Icon-only controls carry an accessible name; an icon never carries meaning alone.
- Illustration is either real and authored or absent. Sketch-style faux illustration, geometric masks standing in for a photo cutout, and `feTurbulence` grain read as filler.
- Image loading: below-fold images lazy-load; the LCP image does not; `decoding="async"` on large non-critical images.

---

## 5. Motion

**Frequency rule**
- Interactions triggered 100+ times a day (keyboard shortcuts, command palette, hover on a dense list) get no entrance animation.
- Occasional surfaces (modals, drawers, toasts) get a crisp transition. Nothing routine exceeds 300ms.

**Timing**

| Duration | Use |
| :--- | :--- |
| 100–150ms | immediate feedback, press states |
| 150–300ms | routine state change, dropdown, tooltip |
| 300–500ms | layout change, overlay, view transition |
| 500–800ms | one authored focal entrance |

- Exit is faster than entrance. Long feedback reads as latency.
- Interruptible interactions use CSS transitions, not `@keyframes`; a keyframe animation that cannot be interrupted mid-flight is a finding.

**Easing**
- No `ease-in` on entrances. Use a strong ease-out, e.g. `cubic-bezier(0.16, 1, 0.3, 1)`.
- Bounce and elastic curves are not defaults; they are a deliberate world choice.
- Two elements with a spatial relationship share one easing and one duration, or the relationship breaks.

**Transform and origin**
- Entrance starts at `scale(0.9–0.95)` plus `opacity: 0`, never `scale(0)`.
- Popovers, menus, and tooltips scale from the trigger's `transform-origin`; modals stay centered.
- `transform` and `opacity` are the reliable base. Blur, filter, mask, clip-path, and color are legitimate when they carry meaning and stay bounded.

**Hover**
- The hovered element does not move itself — a child carries the movement, or the pointer slides off the element's edge and flickers.
- Hover-only affordances are gated behind `@media (hover: hover) and (pointer: fine)`.
- Hover reveal uses `transition-delay` on the hover state only, so leaving is immediate.

**Property discipline**
- No `transition: all`. No animation of `width`, `height`, `top`, `left`, or margins outside a deliberate, bounded case (use FLIP, transforms, or grid tracks).
- `will-change` is applied during a known animation and removed after; permanent `will-change` allocates layers and memory.
- Blur and backdrop-filter stay under ~20px and inside isolated regions.
- `content-visibility: auto` and CSS `contain` bound expensive subtrees.

**Verification**
- Motion is judged on the rendered result at target viewports, normal and reduced-motion, entrance and exit. A source-only review cannot claim smoothness.

**Frame-level checks** (when motion can be captured)
- Capture before, first animated, evenly spaced middle, last animated, and settled frames for each entrance and exit, at the same URL, interaction, and region, once normal and once reduced.
- **Crossfade dip**: during any cross-fade, old and new opacity sum stays near 1 across samples — a dip to near-zero shows the page flash through.
- **Entrance replay**: existing content does not re-run an entrance when a filter or route changes.
- **Content continuity**: no text swap, reflow, or content replacement mid-morph.
- **Z-order and clipping**: siblings do not pop above or below mid-transition, and contents are not clipped by the animating box.
- **Shadow boundary**: a shadow does not switch off at the start or on at the end of a move.
- **End paint swap**: the top layer does not change when transition layers are removed.
- **Interruption**: re-triggering mid-flight neither restarts cleanly over nor glitches.
- A smooth box trajectory alone proves nothing — inspect the region, not just the geometry.

---

## 6. States

Build a matrix per interactive component and name the missing cells. A missing state is a citable finding, and a state present in one variant but absent in its siblings blocks a merge.

| State | What to check |
| :--- | :--- |
| Default | Legible, correct target size, correct cursor |
| Hover | Gated by pointer capability; does not shift neighbors |
| Active / pressed | Visible immediate feedback, scale 0.95–0.98 or equivalent |
| Focus-visible | Always visible, never clipped |
| Disabled | Not focusable, not clickable, still distinguishable from enabled |
| Loading | In-flight indicator; controls that mutate are protected from repeat submit |
| Error | Names the problem and the recovery; announced |
| Success | Confirms the outcome; routine success stays brief |
| Empty | Distinguishes first use / cleared / no results / no permission / failure |
| Partial data | Some fields missing does not collapse the row |
| Long content | Truncation with a way to see the whole value; no layout break |
| Large data | Pagination or virtualization past ~50–100 rows |
| No permission | Explains why and how to request access |
| Offline | Detects and explains; no silent failure |
| Zoom 200% | Layout holds, no horizontal scroll on the reading axis |

**Empty state types** — first use needs all five parts: what will appear here, why it matters, how to start, visual interest, contextual help. User-cleared stays light. No-results mostly needs a way out. No-permission explains the gate. Error explains what happened and offers retry.

**Loading**
- Text names the operation ("Loading your projects…") rather than a bare spinner.
- Determinate progress when it is known; never invent a percentage.
- Skeletons match the final layout so arrival does not shift.

**Concurrency in the UI**
- Double submit is prevented.
- Optimistic updates have a rollback path.
- Conflicting writes surface a resolution, not silent last-writer-wins.
- Aborted requests do not render stale results over newer ones.

---

## 7. Hardening and internationalization

**Extreme input**
- 100+ character names, single-character values, blank values, emoji, RTL text, combining accents, zero-width joiners, CJK.
- Very large numbers (millions, billions), negative values, zero, and division by zero.
- 1000+ list items, 50+ options in a select, deeply nested trees.
- Unicode normalization is not applied where it would change meaning.

**Arabic-script specifics** (Arabic, Persian, Urdu, Pashto, Kurdish)
- Preserve ZWNJ (U+200C); a sanitizer that strips it changes meaning.
- Preserve Yeh/Kaf variants (ی U+06CC vs ي U+064A, ک U+06A9 vs ك U+0643) in storage; treat them as equivalent in search and validation.
- Locale-aware digits via `Intl.NumberFormat`; `fa-IR` and `ar-SA` use Eastern Arabic-Indic numerals.
- Calendar: `Intl.DateTimeFormat('fa-IR')` for Solar Hijri, `ar-SA-u-ca-islamic` for Hijri.

**RTL**
- Only judge pages that declare `dir="rtl"` on `<html>` or `<body>`. `lang` does not set direction, though an RTL-script `lang` with no `dir` is worth noting.
- Flag physical properties where logical ones belong: `margin-left` → `margin-inline-start`, `padding-left`, `text-align: left`, `float: left`, `border-left`, `left`/`right` on positioned elements.
- A direction-scoped override like `[dir="rtl"] .x { margin-right: 1rem }` is only correct if it also clears the base `margin-left`.
- `left: 50%; transform: translateX(-50%)` is direction-agnostic centering and is not a defect.
- Directional icons flip with the reading order; check the rendered icon rather than assuming.
- Numbers, code, and phone numbers stay LTR inside RTL text (`dir="ltr"` on the inline element).

**Copy and localization**
- No concatenated sentences; whole messages are translatable units.
- Variables are structured so translators can reorder them.
- Plurals go through the i18n library, not `count !== 1 ? 's' : ''`.
- Dates, times, currency, file sizes, and relative times use `Intl`.
- Text is not baked into images.
- Line-length budgets assume expansion; buttons and tabs are not width-locked to English.

**Interface copy**
- Buttons name the action and its object; `Submit` / `OK` / `Yes` are defects when a specific verb fits.
- The same concept uses the same noun and verb everywhere; a synced terminology glossary exists when the product is large.
- An error answers three things: what failed, why when known, and how to recover. Internal codes are not the primary message.
- Placeholder text is an example, never a label; helper text answers an implicit question instead of restating the control.
- Empty states, loading text, and success messages name the real operation. A success message mentions the next consequence only if it changes what the user should do.
- Tone matches consequence: routine success stays brief; failure around money, privacy, or data loss is serious and never jokey.
- No promises the client cannot keep ("we'll fix this shortly"), no blame language, no exclamation-mark filler.
- Destructive confirmations name object and consequence; prefer undo over a modal when recovery is safe.
- Link text makes sense out of context ("View invoice", not "click here").

**Error surfaces**
- Each status maps to a distinct message: 400 validation, 401 re-auth, 403 permission, 404 missing, 409 conflict, 429 rate limit, 5xx generic + support path.
- Messages name what failed, why when known, and how to recover. Internal codes are not the primary message.
- No promise of a cause the client cannot know.

**Graceful degradation**
- Core content renders without JavaScript where the architecture allows it.
- Images have dimensions and alt text; a failed image does not collapse the layout.
- Feature detection, not browser sniffing.
- A failed widget does not take down the page.

---

## 8. Frontend performance

Cite a measured or estimated number with its source (Lighthouse run, bundle analyzer, DevTools trace, or computed cost). "Slow" alone is not a finding.

**Core Web Vitals budgets**

| Metric | Good | Needs work | Poor |
| :--- | :--- | :--- | :--- |
| LCP | ≤ 2.5s | ≤ 4s | > 4s |
| INP | ≤ 200ms | ≤ 500ms | > 500ms |
| CLS | ≤ 0.1 | ≤ 0.25 | > 0.25 |
| FCP | ≤ 1.8s | ≤ 3s | > 3s |
| TBT | ≤ 200ms | ≤ 600ms | > 600ms |

**LCP**
- The LCP element (usually hero image or headline) is not `loading="lazy"`.
- Hero image uses `fetchpriority="high"`; other images do not.
- Modern format (AVIF/WebP) with `srcset` and `sizes`; no 3000px file for a 300px slot.
- Critical CSS inlined or preloaded; render-blocking third-party CSS deferred.

**CLS**
- All images and embeds have `width`/`height` or `aspect-ratio`.
- Nothing is injected above existing content after paint (banners, cookie bars, ads, late error text).
- Fonts load without a metric mismatch; fallback uses `size-adjust`.
- Error messages reserve space.

**INP and main thread**
- No long task over 50ms in a handler; heavy work moves to a worker.
- Expensive `JSON.parse`, sorting, or formatting on large payloads happens off the interaction path.
- Rendering is batched: DOM reads then writes, never interleaved.
- `requestAnimationFrame` for visual updates; no layout-triggering reads inside scroll/resize handlers.
- `scroll` and `resize` handlers are throttled or replaced with `IntersectionObserver` / `ResizeObserver`.

**Lists and rendering**
- Virtualize past roughly 50–100 rows. Thousands of DOM nodes without windowing is a finding.
- `content-visibility: auto` on long offscreen sections.
- Animating many elements at once is bounded; heavy blur/filter regions are isolated.
- React/Vue specifics: stable keys, no inline object/function churn in hot lists, memoization only where a profile shows a cost.

**Assets and network**
- Only used weights, icons, and code ship; tree shaking is on and verified with a bundle report.
- Duplicate libraries for one job (two date libs, two HTTP clients) are a finding.
- Third-party scripts are audited, deferred, and bounded.
- Icons come from one family or an authored SVG set, not mixed emoji and icon fonts.

---

## 9. Responsive

**Breakpoints**
- Content-driven breakpoints: stretch until the design breaks, put the breakpoint there. Three usually suffice.
- Mobile-first (`min-width`) base styles; desktop-first with `max-width` ships unnecessary CSS to phones.
- Fluid values with `clamp()` where a breakpoint would only change a size.
- Container queries for components that ship in different containers.

**Input method**
- Detect pointer and hover capability, not screen size. A touch laptop is not a phone.
- Hover is never the only route to information or function.
- Drag surfaces carry `touch-action` and handle `pointercancel`, `lostpointercapture`, and `blur`.

**Adaptation**
- Phone: single column, bottom or drawer navigation, thumb-reachable primary actions, 44px targets, 16px minimum input font.
- Tablet: two-column or master-detail, both orientations supported.
- Desktop: multi-column, persistent navigation, max-width container, hover and keyboard affordances.
- Print: navigation removed, page breaks at logical points, links expanded, black-and-white legible.
- Email, if applicable: ≤600px, single column, inline CSS, table-based layout, no hover reliance.

**Custom controls under touch** — sliders, drag handles, scrollable strips
- Primary gesture completes a full drag, not just a start.
- A swipe along the page scroll axis over the control scrolls the page or container; a drag along the control's axis moves the control.
- A second pointer landing mid-drag does not hijack the first; `pointercancel`, lost capture, release outside, or window blur clears the drag state, and the next gesture works without reload.
- Evidence for a gesture comes from synthesized touch, an emulated device, a specific engine, or a physical device. A resized viewport proves layout only. Name what stayed untested.

---

## 10. Implementation integrity

The question this section answers: **does the implementation express a system built for this product, or a structure that could be dropped into any product unchanged?**

**Drift taxonomy** — classify each instance before proposing a fix:
- **Missing token**: the system needs a reusable value it does not have.
- **One-off implementation**: a shared component or pattern already exists and was bypassed.
- **Conceptual mismatch**: flow, IA, or hierarchy differs from comparable areas of the same product.
- **Local defect**: incomplete or inconsistent implementation of an existing pattern.

**Signals**
- Two parallel implementations of one control (two modal systems, two toast systems, two date pickers).
- The same interaction hand-rolled per page rather than calling the existing component.
- Design tokens bypassed by literals in a component that otherwise uses tokens.
- Copy-and-paste variants differing only by name, URL, or label — parameterize, but never merge across business domains.
- Misleading or decorative content: fake metrics, fake avatars, fake charts standing in for real data.
- Structure interchangeable with an unrelated product: change the words and nothing identifies the product.
- Absent identity: an unexamined framework default for every axis (font, radius, shadow, spacing) with no product-specific decision anywhere.

**Evidence discipline**
- Deterministic findings — source hits, measured ratios, computed values — go in the action list with a severity.
- Subjective judgments — taste, mood, "feels generic" — go under suggestions and never set P0/P1.
- A clean mechanical scan is a floor, not proof of quality; layout, hierarchy, and rhythm cannot be proven by a scan.
- When the target cannot be rendered (Tauri/WKWebView, WebKitGTK, no browser tool, offline bundle), scan source only and write "rendered check did not run" in the report. Never imply visual verification.

**First-run and discovery**
- The first-run path reaches first value fast: a working example beats a description, and the product is usable without a tutorial.
- Empty states carry the five parts for first use, and are the cheapest onboarding surface; a blank screen with one button is a missed opportunity, not a defect.
- Onboarding is skippable, dismissals are respected and persisted per account (namespaced by user id and version, not one browser-wide flag), and it is never shown twice.
- Tooltips at the point of use beat a wall of introductory text; tours stay under ~7 steps and let the user click real buttons.
- Returning users do not see first-run onboarding again.
- Help is findable in seconds: a `?` near complex controls, a shortcut reference, a searchable help surface.

**Positive findings**
- Record what already works and must be preserved: a coherent token system, honest empty states, a single animation language, consistent error copy. The report needs this so it does not read as a demolition order.

---

## 11. Finding format

Six fields per finding, no exceptions:

| Field | Content |
| :--- | :--- |
| Location | `file:line`, monospace |
| Category | one of the ten sections above |
| Impact | one plain-Chinese sentence on what the user loses |
| Standard | WCAG rule, Core Web Vitals budget, or the contract broken |
| Fix | concrete and narrow |
| Tier | `fast` / `opus` / `exempt` |

Keep P3 few. A long tail of trivia buries the findings that matter.
