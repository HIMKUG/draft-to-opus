# Ecosystem Traps

Idiom-level defects that a general checklist misses because they look correct in their own ecosystem. Signal = what to grep or read; the trap is what actually breaks.

## React

- Empty dependency array while the effect reads props/state — `}, [])` with an external read in the body — the closure freezes the first render's value; later parameter changes never refetch.
- Fetch in an effect with no cancellation — no `AbortController` or cancelled flag — a fast parameter switch lets the stale response overwrite the new one.
- Derived state parked in `useState` + `useEffect` — `useEffect(() => setX(f(items)), [items])` — an extra render and a transient wrong state; use `useMemo`.
- `useFormStatus` called in the component that renders `<form>` — it belongs in a child — `pending` is always false.
- `useOptimistic` called outside `startTransition`/an action — plain `onClick` — the optimistic value never applies.
- `useSuspenseQuery` passed `enabled` — the option is ignored — the query always runs and destructured `error` stays null.
- `queryKey` missing a parameter the `queryFn` closes over — `['items']` while filters are read from the closure — filter changes neither refetch nor miss the cache.
- `'use client'` on a root layout with no interactivity — the whole subtree ships to the client and the RSC benefit disappears.
- A component defined inside another component's body — a new type every render — the inner component's state resets constantly.
- `key={index}` on a reorderable list — row-local state and animations attach to the wrong row.

## Vue

- Destructuring a `reactive` object or a store — `const { a } = reactive(...)` — the binding becomes a plain value and the template stops updating; use `toRefs`.
- Passing `props.x` directly into a composable — `useUser(props.userId)` — freezes the first value; wrap in `toRef` or a getter.
- `v-if` and `v-for` on the same element — in Vue 3 the `v-if` is evaluated first and the loop variable is undefined.
- Async `watch` with no `onCleanup`/abort — a bare fetch in the callback — an older request can land last.
- `shallowRef` mutated at depth without `triggerRef` — nested assignment does not update.
- `Math.random()`/`Date.now()` inside `setup` for an id — server and client ids differ; hydration mismatch. Use `useId`.
- Directly mutating a props object — `props.user.name = ...` — silent one-way-data-flow violation.

## TypeScript / Node

- `async` callback in `forEach` — `items.forEach(async x => ...)` — returns immediately, the promises are dropped, rejections are unhandled.
- Floating promise — an async call with neither `await` nor `void`/`catch` — an unhandled rejection terminates the process under Node.
- `paths` in `tsconfig` without a matching runtime alias — editors resolve, production throws `MODULE_NOT_FOUND`.
- `require`/`__dirname`/`module.exports` inside `"type": "module"` — `ReferenceError`; use `fileURLToPath`.
- `JSON.parse(raw) as Foo` with no runtime validation — a missing field explodes downstream.
- A new client per request — `new HttpClient()`/`createConnection`/`new Redis()` in a handler — a handshake per call.

## Python

- Mutable default argument — `def f(x, items=[])` — shared across calls and requests.
- Mutable class attribute — `class C: cache = {}` — every instance and thread shares it.
- Closure over a loop variable — `lambda: i` — every closure sees the last value.
- `is` used for value comparison — `x is 1000`, `x is True` — only holds inside the small-int cache.
- Bare `except:` / `except Exception: pass` — swallows `KeyboardInterrupt`, `SystemExit`, and cancellation.
- Sync library inside `async def` — `requests.get`, `time.sleep`, a sync DB driver — blocks the whole event loop.
- Re-raise without `from e` — the cause chain disappears.
- `asyncio.run` inside a route — a loop is already running — `RuntimeError`; a signal that sync code was forced into async.

## Go

- `defer` inside a loop body — handles accumulate until the function returns and fd exhaustion follows.
- Writing to an uninitialized map — `var m map[string]int` then `m[k] = v` — panic.
- Slice sharing a backing array — `s2 := s1[1:3]` then mutating `s2` also mutates `s1`.
- Returning a small slice of a large array — `return s[:10]` pins the whole allocation; `strings.Clone`/copy.
- Typed nil returned as `error` — `var e *MyErr; return e` — `err != nil` is true and the caller takes the error branch.
- `wg.Add` inside the goroutine — `Wait` returns early or panics on Add-after-Wait.
- `err == sql.ErrNoRows` or `fmt.Errorf("%v", err)` — breaks `errors.Is`/`errors.As`; use `%w`.
- `time.Time` compared with `==` — the monotonic clock reading differs and equal instants compare unequal.
- `context.Background()` inside a handler or middleware — cancellation and deadlines are severed.

## Rust

- `std::sync::Mutex` guard held across `.await` — deadlock risk, and the future stops being `Send`.
- Non-cancel-safe future inside `tokio::select!` — a partially read `read_exact` loses bytes when the other branch wins.
- Ignored `JoinHandle` — `let _ = handle.await` — panics and inner errors vanish.
- `anyhow::Result` in a library's public API — callers cannot match a specific variant; use `thiserror`.
- `unsafe` block with no `SAFETY:` note — the invariant has no owner and cannot be reviewed.
- `collect::<Vec<_>>()` only to test emptiness — allocation for a predicate; `any()`/`count()`.
- `unwrap()`/`expect()` on production paths — panic instead of an error.

## Java / Spring

- `@Transactional` on a private method or reached through self-invocation — the AOP proxy is bypassed and the transaction silently does nothing.
- Lombok `@Data` on a JPA entity — generated `equals`/`hashCode` walk every field, triggering lazy loads and `LazyInitializationException`.
- `FetchType.EAGER` on a collection — joins on every query, cartesian blow-up.
- Shared `static SimpleDateFormat` — concurrent corruption or exceptions; use `DateTimeFormatter`.
- `Optional` as a field or parameter — not serializable; Jackson/JPA reject it.
- `@Transactional` on a controller — the connection is held for the whole request and the pool drains.
- `parallelStream` over shared mutable state — lost updates.
- `Optional.get()` without a presence check.

## C# / .NET

- `.Result` / `.Wait()` on the request path — thread-pool starvation or deadlock.
- `async void` outside an event handler — the exception escapes to the sync context and crashes the process.
- `new HttpClient()` per call — socket exhaustion; one shared client.
- Singleton or `BackgroundService` injecting a Scoped service — captures a `DbContext`, reuses it across requests or after disposal.
- `Task.Run` closing over `HttpContext` or a scoped service — `ObjectDisposedException` after the response ends.
- Multiple `Include` of collection navigations — cartesian explosion; `AsSplitQuery`.
- Re-enumerating an `IEnumerable` — `Any()` then `foreach` — two queries, two side effects.
- `ToList()` then `.Where(...)` with a client predicate — the whole table lands in memory.
- Writing response headers after `await next(ctx)` — the body is already sent; use `OnStarting`.

## Swift

- `[unowned self]` in an escaping callback — a crash if the object is released first.
- A delegate property without `weak` — retain cycle, neither side ever frees.
- `@ObservedObject var m = Model()` for a view-owned model — recreated every redraw and state is lost; use `@StateObject`.
- A bare `Task {}` in `onAppear` with no handle and no cancel — keeps running after the view disappears.
- `try?` swallowing the error — nil indistinguishable from failure.
- A `struct` holding a `class` property — copies share the reference and mutations surprise.
- `ForEach` over indices or `id: \.self` — identity breaks on reorder.
- Force unwrap / `try!` / implicitly unwrapped optional outside `@IBOutlet`.

## Kotlin

- `catch (Exception)` around a suspend call without rethrowing `CancellationException` — the coroutine can no longer be cancelled.
- `GlobalScope.launch` from an Activity/Fragment — outlives the lifecycle and leaks the Context.
- `withContext` inside a `flow {}` builder — `IllegalStateException`; use `flowOn`.
- `lifecycleScope.launch { collect }` without `repeatOnLifecycle` — updates after the view is destroyed.
- `try/catch` around `collect` — catches downstream processing errors too; use the `.catch` operator.
- Dispatcher mismatch — CPU work on `Dispatchers.IO`, blocking IO on `Default` — pool starvation or bloat.
- A network call directly in a composable body — fires on every recomposition; use `LaunchedEffect(key)`.
- Public `MutableStateFlow` — the state is writable from outside.
- `launch(Job())` — a fresh Job severs the parent-child relation, so parent cancellation does not propagate.

## Dart / Flutter

- Creating a `Future`/`Stream` inside `build` — a new request every rebuild.
- `setState` or `context` used after `await` without a `mounted`/`context.mounted` check.
- `late` field read before assignment — `LateInitializationError`.
- `BlocProvider.value(new Bloc())` inside `build` — new instance every rebuild, never closed.
- `UniqueKey()`/`GlobalKey()` created in `build` — new identity per frame, state resets.
- `ref.watch` in a callback or `initState` — no subscription formed; use `ref.read`.
- Undisposed controllers, animation controllers, and subscriptions.
- `jsonDecode`/image work on the UI isolate.
- `Isolate.run` closing over `State`/`BuildContext`/plugin objects — not sendable.

## PHP

- Loose comparison in security checks — `==` on hashes/tokens, `in_array` without strict — type juggling bypass.
- `md5`/`sha1` for passwords — offline brute force, no cost factor; use `password_hash`.
- `unserialize` on untrusted input — object injection through magic methods.
- `@` suppressing errors — failure silently flows on as `false`.
- Upload filename concatenated into a path — traversal and overwrite.
- Assigning to an undeclared property — deprecation on 8.2, typos silently create properties.
- I/O in a constructor — instantiation has side effects; containers and tests cannot control it.
- Rebuilding a client or connection in a loop.

## Ruby / Rails

- Shared mutable defaults — `Hash.new([])`, `Array.new(3, [])` — every key/element is the same object.
- Truthiness on counts and collections — `if relation.count`, `if 0` — `0`, `""`, `[]` are truthy in Ruby.
- `Model.find(params[:id])` before ownership scoping — IDOR.
- `render json: order` on a whole row — every future column silently joins the API.
- `params` persisted unfiltered — `create!(params[:order])`, `permit!` — sensitive columns writable.
- String interpolation into `where`/`Arel.sql` — injection.
- `update_all`/`delete_all`/`insert_all` — bypasses validation, callbacks, timestamps, counter caches.
- Reordering an integer-backed enum — existing rows are reinterpreted.
- `eager_load` on a `has_many` — duplicated parents, wrong counts and pagination.
- Side effects inside a transaction that cannot roll back.
- `validates uniqueness` without a unique index — concurrent inserts duplicate.
- Relying on a bang method's return — `x = s.downcase!` is `nil` when nothing changed.

## NestJS

- `@ValidateNested` without `@Type` — nested DTO validation is silently skipped.
- `ValidationPipe` without `whitelist` — extra fields reach the service (mass assignment).
- `@Body() body: any` — zero validation.
- A Singleton injecting a Scoped provider — captured scoped dependency across requests.
- Business rules and DB lookups inside a Guard — authorization scattered, a query per request.

## Svelte / SvelteKit

- Destructured `$state` — `let { count } = $state({...})` — a plain value; the template stops updating.
- `$effect` used to synchronize derived state — extra renders or a cycle; use `$derived`.
- `$effect` writing state it also reads — infinite loop.
- Reading state after an `await` inside `$effect` — the dependency is untracked and it will not re-run.
- Passing a `$state` proxy to a third-party library — the Proxy leaks; use `$state.snapshot`.
- A server-only module imported into a universal `+page.js` — bundled into the client.
- `window`/`document` accessed at module top level — SSR `ReferenceError`.
- `export const ssr = false` in the root layout — the whole app degrades to CSR.
- Runes used in a plain `.js` file instead of `.svelte.js` — compile error.

## Angular

- Mutating an `@Input` object in place under `OnPush` — same reference, view never refreshes.
- Bare `subscribe` without `takeUntilDestroyed` or the `async` pipe — leaks.
- `effect` used for state sync — extra CD cycles or a cycle; use `computed`.
- Plain property writes under zoneless — no change detection; use signals or `markForCheck`.
- Reliance on `NgZone.onStable` under zoneless — never fires.
- `toSignal` called in a method or getter — a new subscription per call.
- Filtering or sorting in a template function — recomputed on every CD cycle.

## FastAPI

- A `yield` dependency that does not clean up — returning a session instead of `async with` + `yield` leaks on error.
- A client constructed per request inside `Depends` — the pool is rebuilt every call.
- CPU-heavy work in an async route or the shared thread pool — throughput collapses under the GIL; use a worker.
- A coroutine called without `await` — never executes and reports nothing.
- A module-level session shared across requests.

## Django

- Sync ORM inside an `async def` view — blocks the event loop.
- Missing `await` on an async ORM call — returns a coroutine object.
- `async with transaction.atomic()` — not async-compatible; wrap with `sync_to_async`.
- A sync middleware without `async_capable` — silently downgrades every async view.
- `fields = "__all__"` or a missing `read_only_fields` — sensitive columns leak and become client-writable.
- `if qs:`, repeated indexing, or `count()` before iterating — full loads and duplicate queries.
- `get_queryset` returning the whole table — cross-user reads.
- `@csrf_exempt` on session-authenticated endpoints.
- `ModelViewSet` on a read-only resource — exposes create/update/destroy.
- `DEBUG = True` / `ALLOWED_HOSTS = ["*"]` left in production config.
