# Detection Signals

The checklists say what is wrong. This file says how to *find* candidates without reading the whole repo.
Each signal is a grep-able string, a DOM/CSS query, or a computed measurement. A signal hit is a candidate, never a finding — open the `file:line` and confirm before reporting.

Use with the project's own tooling first (ripgrep, the framework CLI, the browser). Never enumerate whole directories to "be thorough"; a signal search that returns nothing is itself the evidence for the coverage table.

## 1. How to run a signal pass

1. Detect the stack from manifests (`package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`, `*.csproj`, `composer.json`, `Gemfile`, `pubspec.yaml`).
2. Pick only the signals that apply to that stack. A signal from the wrong stack produces noise.
3. Run the search per signal, bounded to source directories. Cap output; if the count is large, report the count plus the first few sites instead of listing all.
4. Confirm every hit against the checklist before it becomes a finding.
5. Record the signal set actually run in the coverage table.

Escaping note for the shell: prefer fixed-string search (`rg -F`) for literals containing `$`, `{`, `}`, `(`, `)`, `[`, `]`. Build the pattern in a variable rather than typing it inline.

## 2. Frontend signals

**Accessibility**
- `outline: none`, `outline: 0`, `outline-style: none` → check for a `:focus-visible` replacement at the same selector.
- `<div` with `onclick` or `role="button"` → should be `<button>`.
- `<img` without `alt=` → missing alt.
- `aria-hidden="true"` on an ancestor of focusable content.
- `<input` without an associated `<label` or `aria-label`.
- `tabindex="0"` on non-interactive elements; `tabindex="1"` or higher (breaks natural order).
- `onMouseEnter`/`onMouseLeave`/`hover:` with no focus or touch equivalent.
- `dangerouslySetInnerHTML`, `v-html`, `{@html}`, `[innerHTML]`, `bypassSecurityTrust*`, `mark_safe`, `|safe`, `{!!`, `@Html.Raw` → XSS escape hatches to audit.
- `prefers-reduced-motion` absent while `@keyframes`/`animation:` present.
- `user-scalable=no` or `maximum-scale=1` in the viewport meta.
- `aria-live` absent while a toast/validation region updates.

**Typography**
- `font-size:` values below `14px` on body text; below `16px` on `input`/`textarea` (iOS zoom).
- Hard-coded `px` font sizes instead of the type scale.
- More than 2 `font-family` declarations outside the token layer.
- `letter-spacing` below `-0.04em`.
- `font-display` missing on `@font-face`.
- `text-wrap` absent on headings (advisory).

**Layout**
- Fixed `width:` on text containers; `height:` where `min-height:` is meant.
- `100vw` (scrollbar overflow) instead of `100%` or `clip`.
- Grid children without `min-width: 0` where content can overflow.
- `z-index:` values above 100 or repeated literals (no scale).
- Card component rendered inside a card component.
- `position: absolute` inside an `overflow: hidden|auto|clip` ancestor for a dropdown/tooltip/popover.

**Color and theme**
- Hex/rgb literals outside the token file(s).
- `#fff`/`#000` used directly for text or surface.
- `prefers-color-scheme` with no token swap, or a dark block with hard-coded hexes.
- Duplicate token values under different names.
- `color-scheme` absent on `<html>` in a project with a dark theme.

**Motion**
- `transition: all`.
- `animation` or `transition` on `width`, `height`, `top`, `left`, `margin`.
- `will-change` declared statically in a base rule.
- `scale(0)` in an entrance keyframe.
- `ease-in` on an entrance transition.
- `@keyframes` duplicated by name or by identical body across files.
- `setInterval`-driven animation instead of `requestAnimationFrame`.

**States**
- Interactive component with `:hover` but no `:focus-visible` and no `:disabled`.
- Loading/error/empty renders absent for a component that fetches.
- `disabled` attribute absent while a submit handler runs async.
- Error text with no reserved height container.

**Performance**
- `loading="lazy"` on the first-viewport image; `fetchpriority` absent on the LCP image.
- `<img` without `width`/`height`/`aspect-ratio`.
- `import _ from 'lodash'`, `import * as`, or a whole icon set imported.
- List render without virtualization past ~100 rows.
- `JSON.parse` of a large payload at module scope or in render.
- Synchronous layout reads (`offsetHeight`, `getBoundingClientRect`) inside a loop or a scroll handler.
- `addEventListener('scroll'` / `'resize'` without a throttle/debounce or observer.
- `setInterval` or subscription registered without a cleanup return.

**Framework-specific**
- React: `useEffect` with a missing dependency array, hooks in conditionals, `key={index}` on a reorderable list, component defined inside a component, `useMemo` with no `React.memo` consumer.
- Vue: `v-if` with `v-for` on one element, `:key="index"`, destructured `reactive`, `watch` with async callback and no `onCleanup`.
- Svelte: `{@html}` without sanitize, store subscription without teardown.
- Angular: `bypassSecurityTrust*`, manual `subscribe` without `takeUntilDestroyed`.

## 3. Backend signals

**Injection**
- String concatenation reaching a query: `query(` + `+`, `f"` inside SQL, `${` inside a raw query, `%` formatting into SQL.
- Raw escape hatches: `$queryRawUnsafe`, `queryRaw`, `FromSqlRaw`, `ExecuteSqlRaw`, `createNativeQuery`, `DB::raw`, `RawSQL`, `extra(where=`, `sequelize.query`.
- Dynamic identifiers: `ORDER BY ${`, `LIMIT ${`, `SELECT ${`, `sort=`, `order=`, `fields=`, `group_by=`.
- Shell: `exec(`, `execSync(`, `subprocess` with `shell=True`, `os.system`, `Runtime.exec`, `Command::new("sh")`.
- Paths: `path.join(` with request data, `resolve(` with user input, `os.path.join` without a containment check.
- Deserialization: `pickle.loads`, `yaml.load` without `SafeLoader`, `Marshal.load`, `unserialize(`, `eval(`, `new Function(`.
- Outbound URLs: `fetch(req.`, `requests.get(req.`, `axios.get(url)`, `http.Get(url)`.

**Auth and authorization**
- Routes registered before the auth middleware, or a route decorated with an explicit public flag.
- Fetch-by-id without a tenant/owner filter: `findUnique({ where: { id } })`, `get(id=`, `find(id)`.
- `jwt.decode(` without `verify`; `verify` without an `algorithms` list.
- `csrf_exempt`, `@csrf.exempt`, `csrf: false`.
- `cors({ origin: '*'`, `Access-Control-Allow-Origin: *`.
- `Math.random()` for tokens; `md5`/`sha1` for passwords.
- Mass assignment: `Object.assign(model, body)`, `update(req.body)`, `Model(**request.json)`.

**Data**
- Query inside a loop: `.map(` containing `await`, `findOne`, `query(`, `.get(`.
- `SELECT *`, `findAll()` with no `limit`, `take` absent on a list endpoint.
- `OFFSET` with a large or unbounded value.
- Migrations that `DROP COLUMN`, `ALTER ... TYPE`, or `RENAME` without a staged plan.
- `ON DELETE CASCADE` on a table that holds audit/history data.
- Cache `set` with no `expire`/`ttl`.
- Write loop with a single-row `INSERT`/`UPDATE` per iteration.

**Concurrency and resilience**
- `await` inside a `lock`/`synchronized`/transaction block.
- `Promise.all(` over an unbounded array.
- Outbound call with no timeout: `fetch(`/`requests.get(`/`http.Get(` without a timeout parameter.
- Retry loop with fixed delay or no max attempts.
- `spawn`, `create_task`, `Task {`, `go func` with no error channel or cancellation.
- `setInterval`/scheduler job with no distributed lock.

**Errors and observability**
- `catch {}`, `except:`, `except Exception: pass`, `_ = err`, `.unwrap()`, `expect(`, `panic(`.
- `catch` that returns a default (`return []`, `return null`, `return None`) and hides the failure.
- `console.log`/`print` in production paths.
- Log statements containing `password`, `token`, `secret`, `authorization`, `card`.
- Missing request/trace id propagation into async work.

**Config and deps**
- `.env` committed; secret literals in source.
- `debug`/`DEBUG` defaulting to true.
- Duplicate libraries for one job in the manifest.
- Missing lockfile.
- Unpinned runtime version.

## 4. Measures that cannot be grepped

These need a running app, a browser, or a profiler. If the environment cannot produce them, say so in the coverage table — do not substitute a guess.

- Contrast ratios per foreground/background pair actually composed, including states and both themes.
- Rendered touch-target sizes at `pointer: coarse`.
- Custom gesture behavior under synthesized touch (slider, drag surface, scrollable strip).
- Core Web Vitals on a representative device and network profile.
- Actual LCP element identity.
- Bundle composition and duplicate-module content.
- Query counts for a list endpoint under realistic data volume.
- Frame timing for an animation, normal and reduced-motion.

## 5. Frontend slice — measured rules (companion to detector-rules.md)

These need a rendered page or computed styles. Each maps to a threshold in `detector-rules.md`.

- Contrast pair enumeration: for each distinct (foreground token, background token) pair actually composed, compute the ratio. States included: default, hover, focus, disabled, selected, placeholder, and both themes.
- Accent role count per viewport.
- Primary-action count per screen region.
- Distinct spacing values per surface (off-scale detection).
- Distinct type sizes/weights/families per surface.
- Ratio between adjacent type steps.
- Characters per line on the body column at the target viewport.
- Tap target bounding boxes at `pointer: coarse`.
- Count of elements still at `opacity: 0` or `visibility: hidden` after reveals have run.
- Color values that do not resolve through a token (`var()` chain), per theme.
- Distinct card treatments (border-only, shadow-only, both) in one view.
- Overlay elements inside an `overflow` ancestor, verified by opening each popover.
- Motion duration and easing per transition, read from computed style.
- LCP element identity and its `loading` attribute.
- Count of duplicated component implementations for one visual job.

## 6. Signal pass record

For the coverage table, record per area:

| Field | Content |
| :--- | :--- |
| Signals run | the literal patterns used |
| Hits | count, plus the first few `file:line` |
| Confirmed | of those, how many survived verification |
| Not run | signals skipped, with the reason (wrong stack, no runtime, out of scope) |
