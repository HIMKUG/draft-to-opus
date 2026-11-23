# Design Quality & Judgement Layer

frontend-audit.md covers whether the interface *works*: contrast, targets, states, layout. This file covers whether it *decides*: color strategy, density, simplification, delight boundaries, data visualization, surface-mode fit, component vocabulary.

Every criterion below is written so it can be checked against existing code or a rendered page. Where a number exists, use it; where only a structural signal exists, cite the evidence and mark it advisory. All of these feed the UI Control Convergence dimension and the Implementation Integrity section.

## 0. Surface mode first

Decide the mode before judging anything else. The same choice is right on one surface and wrong on another.

| Mode | Surface | What wins |
| :--- | :--- | :--- |
| **Persuade** | landing pages, marketing, pricing, campaigns | attention and action; composition may be asymmetric and expressive |
| **Operate** | app UI, dashboards, editors, admin, settings, tools | scanability, consistency, native expectations, real usage |
| **Read** | docs, articles, guides, changelogs | comprehension, measure, wayfinding |
| **Experience** | portfolios, galleries, showcases | the artifact leads; the interface recedes |

**Mode mismatch signals** (find these and the rest of the review changes)
- An app/dashboard with page-load choreography, a decorative hero, an ornamental frame, or a display face in labels — a persuasive treatment applied to Operate.
- A marketing page whose first viewport is imagery only, with no working action.
- Docs with a multi-column or grid layout that breaks one linear reading order.
- A "quiet" product surface that is quiet by default rather than by decision (grey body text, one sans at near-uniform weight, uniform grid of identical cards) — generic, not restrained.

## 1. Color strategy

- **Accent budget**: count the distinct element types painted with the accent hue per viewport (buttons, links, badges, headings, borders, icons, backgrounds). More than 2 distinct accent roles is a finding. Accent belongs to action, selection, and state.
- **Primary action competes**: count filled/primary-styled controls inside one screen region. More than one primary per region is a finding; secondary actions must read as secondary.
- **Decoration in brand color**: accent applied to elements with no hierarchy, state, or content role (ornamental dividers, background flourishes, decorative gradients). Each is a finding.
- **Contrast pair coverage**: enumerate the foreground/background token pairs actually composed — including disabled, placeholder, overlay text, text over images, and the dark theme. Body 4.5:1, large text 3:1, icons/controls/focus rings 3:1. An unmeasured pair is an open finding, not a pass.
- **Grey on color**: neutral/grey text placed on a tinted or saturated surface. Secondary text on a colored ground must derive from that hue or the foreground.
- **Backdrop-dependent contrast**: text or icon color set via alpha or a translucent scrim over variable content (image, gradient). Context-dependent contrast needs a solid or measured worst-case backing.
- **Dark theme as mechanical inversion**: compare the two token tables. Identical hue/lightness relationships with only `#fff`↔`#000` swapped, no separate elevation ramp, and no recomposed shadows is a finding.
- **Elevation in dark mode**: count distinct surface lightness steps for canvas/card/popover. Fewer than 2 distinct steps, or separation achieved only by border, is a finding.
- **Semantic palette**: success/warning/error/info all present and distinct. A missing role, or two roles sharing one hue, is a finding.
- **Disabled state**: either the full-saturation brand color is retained, or contrast falls below 3:1 against its ground — both are findings.
- **Ramp quality**: on a generated palette, near-black and near-white entries carrying high chroma look muddy; so does a ramp that only changes lightness mid-scale.
- **Stock-hue default**: a dominant finance blue / health green / SaaS purple with no product-specific reason reads as unexamined. Name it as a suggestion, not a defect.

## 2. Density and restraint

- **Accent area share**: on Operate/Read surfaces, saturated accent filling more than roughly 10% of a viewport is a finding.
- **Heavy-weight pile-up**: more than ~3 text runs at weight 700–900 in one viewport with no single clear anchor.
- **Scale jumps**: adjacent type sizes on a product surface above ~1.5× (target 1.125–1.2 for dense UI) create noisy contrast.
- **Stacked separation devices**: border + shadow + background tint + extra padding on the same container. Three or more simultaneous devices is a finding.
- **Off-scale spacing**: padding/margin values that do not match the declared spacing scale (13px, 27px, 0.7rem) — hand-tuned noise per component.
- **Decorative effects without a job**: gradients, glows, multi-layer shadows, patterns, each not tied to hierarchy, state, or the visual world.
- **Over-travel motion**: routine UI feedback travelling more than ~20px or scaling more than 1.05×.
- **Bouncy easing in instruments**: overshoot/elastic curves on Operate surfaces.
- **Under-used density**: a data-dense screen showing 5 rows in 900px of height, far below what the tool allows.
- **Quiet without a point of view**: the generic signature — grey text, one weight, uniform cards, equal elevation — named as "quiet by default, not by decision".

## 3. Simplification

- **Competing primaries**: more than one primary action per task area, or more than three secondary actions beside it.
- **Same fact twice**: a heading restating the intro, a card title repeating the page title, an explanation repeated in sibling sections.
- **Nested containers**: a card/panel rendered inside another card/panel, or a bordered container inside a bordered container.
- **Typography budget**: more than 2 families, more than 4 sizes, or more than 3 weights on one product surface.
- **Palette budget**: more than 2–3 decorative/brand hues beyond neutrals and semantics.
- **Dead code and orphan assets**: CSS selectors with no matching markup, components never imported, images/fonts never referenced.
- **Variant explosion**: more than 3 variants of one component serving the same 90% of call sites.
- **Everything visible at once**: the largest list/detail/form rendered in full with no pagination, accordion, step flow, or detail-on-demand.
- **Modal where inline works**: a dialog holding a single field, a confirm, or a short form that could live inline.
- **Empty placeholder slots**: `<img>` or background placeholders carrying generic/decorative content where the section's claim needs evidence.
- **No single next action**: the primary flow's final state has several equally weighted affordances, or none.

## 4. Delight and overdrive boundaries

- **Celebration on routine action**: confetti/burst/toast effects on save, toggle, add-row and other frequent actions.
- **Intensity disproportionate to consequence**: a full-screen or multi-second effect on a reversible, repeatable action.
- **Artificial delay**: `setTimeout` before completion, or a progress bar not bound to real work.
- **Sound without opt-in**: audio triggered without a prior user gesture, or ignoring the mute preference.
- **Flourish on the critical path**: over ~250ms of transition, or a step that waits for animation end, on an Operate surface.
- **Delight without escape**: an effect with no reduced-motion branch and no per-session cap.
- **Multiple lead effects**: more than one heavy effect (WebGL, scroll choreography, morph transition, particles) competing per page.
- **Capability without fallback**: `animation-timeline`, `navigator.gpu`, WebGL, `BackdropFilter` used without a capability check and a working static fallback.
- **Effects outrunning the device**: a `requestAnimationFrame` loop, large canvas, or filter with no pause on `visibilitychange`/off-screen, or main-thread work over ~50ms per interaction.
- **Ambition masking weak fundamentals**: a heavy effect present while hierarchy, contrast, or state gaps remain on the same surface. Ordering is always fundamentals first.

## 5. Data visualization

- **Hue-only series**: series distinguished by color alone with no lightness, shape, dash, label, or pattern variation.
- **Series illegible against each other**: adjacent series or series-vs-ground relative luminance under ~3:1.
- **Missing chart/table states**: each chart and data table needs loading, empty, error, and partial/truncated states.
- **Numbers without unit or scale**: unlabeled axes, bare KPI numbers, missing "of what" context.
- **KPI without history**: a headline metric that changes over time with no sparkline, trend, delta, or onset marker.
- **Jumps on filter change**: an interactive chart that blanks and re-renders instead of morphing.
- **Render path mismatched to volume**: SVG/DOM per datum past ~1–2k elements, or tables past a few hundred rows without virtualization.
- **Decorative legend**: legend text under 4.5:1, or a legend that is the only way to map series.
- **Chrome competing with data**: gridlines/axes as strong as the data marks, or ornamental chart frames.

## 6. Surface-specific expectations

**Operate**
- No fluid `clamp()` heading scale; a fixed rem scale.
- State-change transitions within 150–250ms; no orchestrated page-load sequence.
- Skeletons, not spinners, inside content regions whose layout is predictable.
- Empty states teach: what will be here, why it matters, what to do next.
- Per-component state vocabulary complete — hover/focus/active/disabled/loading/error/selected; selected and loading are the usual gaps.
- Native affordances not reinvented: custom scrollbars, restyled native selects/checkboxes, bespoke modal shells.

**Read**
- Body measure 60–75ch, body font ≥ 16px.
- Running text in a reading face, not mono or display.
- Wayfinding present: current position (TOC/tree/breadcrumb/active state) and next/previous.
- Nothing decorative behind the reading column (gradients, textures, patterns, imagery).
- One linear reading order; multi-column only for genuinely parallel content.

**Persuade**
- The category's real working action visible in the first viewport (search, add-to-cart, booking), not a decorative link or scroll cue in its place.
- Stock composition detected and named: centred headline over a row of equal cards, split copy/product hero with badge row, headline + subcopy + one button — present without product-specific structure.
- World material reaches the major surfaces; a neutral template with one brand accent is a finding on a Persuade surface.

**Experience**
- The first viewport contains a working part, not imagery only.

## 7. Component review

- **Overlay clipped by ancestor**: dropdown/popover/tooltip/select-menu implemented with `position: absolute` inside an `overflow: hidden|auto|clip` ancestor without a portal, `<dialog>`, or the popover API. Clipped overlays are a defect, not a preference.
- **Component vocabulary diverges**: the same action rendered two different ways across screens.
- **State coverage matrix**: components × {default, hover, focus, active, disabled, loading, error}; empty cells are findings.
- **Mixed loading patterns**: skeleton vs spinner vs blank mixed within the same surface class.
- **Focus removed**: `outline: none` / `outline: 0` with no `:focus-visible` replacement.
- **Affordance vs behavior**: a card with a hover state that is not a link or button; interactive-looking text with no affordance.
- **Over-saturated inactive states**: full-saturation accents on hover/inactive/disabled rows and tabs.
- **Shared primitive bypassed**: one-off reimplementations of an existing button/input/badge with the same visual job.

## 8. Generated-UI tells (slop signals)

These are not taste; they are patterns that correlate with output assembled rather than decided. Each is a structural signal, so it defaults to P3 or P2 — but seeing three or more on one page means the surface has not been judged at all and the whole implementation-integrity verdict should reflect that.

- A tracked-caps kicker or pill label sitting above every heading; a section-number scaffold (01 / 02 / 03) that carries no information.
- An accent bar down one side of a rounded box; a thick accent border fighting a large radius.
- Icon tile stacked above a heading in every feature card; identical card grids as the page's structure.
- Purple-to-blue gradients; cyan-on-dark "AI" palette; reflex warm-cream page background; colored glow or zero-offset chromatic halo; radial spotlight behind the hero.
- Gradient text on headings or metrics; hard unblurred offset shadows outside a genuinely neobrutalist world.
- Piled-primitive hero SVG; many-vertex organic clip-path approximating a torn edge; geometric mask standing in for a photo cutout.
- Pulsing status dots as decoration; fake typing caret; auto-scrolling marquee.
- Marketing buzzwords (streamline, empower, supercharge, enterprise-grade); three or more sections landing on the same "X. No Y." cadence; em-dash density above roughly one per 500 characters.
- Every card styled as hairline border plus wide soft shadow; repeating-gradient stripes or hairline grid backgrounds used as decoration.
- A raster image buried under a near-opaque wash or at near-zero opacity — a compliance token rather than content.
- `content-hidden-at-rest`: a large share of text still at opacity 0 after reveals should have run — the page fails without its script.

## 9. Design-system truth

A project either has a system or it has token soup. Check both directions.

**Signals of a real system**
- Tokens are consumed: every color, radius, and font size in code resolves through a variable or a declared key. Definitions with zero consumers are token soup, not a system.
- Names describe role, not value: `text-muted`, `surface-raised`, not `blue-800` or `gray-200-used-for-borders`.
- The type scale is bounded and role-mapped: one entry per display / headline / title / body / label, each with family, size, weight, line-height.
- Radius and spacing are finite scales reused project-wide; per-element ad-hoc values are drift.
- Component tokens reference primitives rather than duplicating a literal.
- A value is not re-asserted in prose with a different value — any hex divergence between the documented palette and the code is truth drift.
- Canonical primitives exist (button variants, input, chip/tag, card). Components documented but absent from the code, or the only real components missing from the doc, both fail.
- States are documented per component: hover, `:focus-visible`, active, disabled. A default-only snapshot is a dead system.
- The elevation philosophy is stated once: shadows, or tonal layering, or explicitly none. A mixed unexplained vocabulary is drift.

**Drift checks**
- A color declared in the design doc but present in no token file.
- A file or path named by the design doc that no longer exists.
- Two token names resolving to one value with different meanings, or one meaning under two values.

**When there is no design doc at all**, judge the code's own conventions: is there a single token source, a bounded type scale, a finite radius/spacing set? If yes, say so — the absence of a document is not a defect. If no, that is the finding.

## 10. Native app surfaces (iOS / Android)

Applies when the product ships as a mobile app rather than a website. Do not run web-only detectors against native source and call the empty result clean.

- Touch targets ≥ 44×44 pt (iOS) / 48×48 dp (Android), with ≥ 8dp spacing on Android.
- Content stays inside safe areas and window insets: notch / Dynamic Island / home indicator / status bar / nav bar / display cutout / keyboard. Content under an inset is at least P1.
- System back gesture alive: iOS left-edge swipe-back not overlaid; Android predictive Back honored. Hijacking it is at least P1.
- Adaptive navigation: tab bar with 2–5 sections on compact width, sidebar/rail/drawer on expanded. Structure driven by size classes, never by device-model checks.
- Type scales with the user setting: Dynamic Type / `sp`, never fixed `pt` / `px` for UI text.
- Type floors: iOS 11pt minimum with 17pt body; Android Material type-scale roles rather than per-screen sizes.
- Semantic system colors (label / secondaryLabel / systemBackground / separator / tint; Material color roles). Raw hex breaks dark mode and contrast adaptation.
- Dark appearance designed, not inverted.
- Native controls not reinvented: switch, segmented, stepper, picker, action sheet, alert, context menu, swipe actions; Material buttons, FAB, chips, snackbar, bottom sheet, dialog. One FAB bound to one primary action.
- Icons from SF Symbols / Material Symbols; no mixed web icon set.
- Modality deliberate: sheet for a focused dismissible sub-task, full screen for immersion, clear cancel/done, swipe-to-dismiss honored unless data loss requires a guard.
- Motion uses the platform's transition vocabulary and honors Reduce Motion by crossfading or cutting, not by keeping full travel.
- Launch has no heavy work before first frame; lists virtualized; no main-thread work in scroll or gesture paths.
- Landscape and multi-window restructure rather than clip or letterbox; foldables react to window size.
- Evidence comes from a simulator or emulator, and states which — a browser screenshot of a responsive web build is not native evidence.

## 11. How these become findings

- Every criterion above is either **deterministic** (a count, a ratio, a grep hit, a computed px/ms) or **structural** (a pattern present or absent). Deterministic ones can be P1 or P2. Structural ones cite the evidence and default to P2/P3, and never P0.
- A criterion that cannot be evaluated because the target does not render (no browser tool, WKWebView, offline bundle) is marked **not verified** in the coverage table, never treated as passing.
- Do not report the same defect twice under two criteria; pick the more specific one and cross-reference.
