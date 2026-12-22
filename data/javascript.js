window.LEARNPATH_TRACKS = window.LEARNPATH_TRACKS || {};

(function () {
  const topics = [
    {
      title: 'JS basics, let/const & types',
      desc: 'Block scoping, dynamic types, typeof quirks, and template literals.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: 'Modern JavaScript uses `const` by default and `let` when reassigning — avoid legacy function-scoped `var`. Backtick template literals interpolate values cleanly.',
      notes: [
        'Use `===` (strict equality) to avoid type-coercion surprises like `0 == ""`.',
        'Famous quirk: `typeof null === "object"`; check `val === null` directly.',
        '7 primitives: string, number, bigint, boolean, undefined, null, symbol.'
      ],
      code: 'const name = "Asha";\nlet xp = 10;\nxp += 15;\nconsole.log(`${name} has ${xp} XP`);',
      output: 'Asha has 25 XP',
      tip: 'Default to `const` for everything — it prevents accidental reassignment bugs.',
      keys: ['let', 'const', 'var', 'typeof', 'equality', 'template literal']
    },
    {
      title: 'Functions, arrows & defaults',
      desc: 'Declarations, expressions, arrow functions, default params, and rest.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: 'Arrow functions (`const add = (a, b) => a + b`) provide concise syntax and inherit lexical `this` from their surrounding scope.',
      notes: [
        'Function declarations are hoisted; `const fn = () => {}` expressions are not.',
        'Default parameters only kick in for `undefined` (NOT `null` or `0`).',
        'Rest params `(...nums)` collect remaining args into a real Array.'
      ],
      code: 'const sum = (base = 0, ...nums) => nums.reduce((a, b) => a + b, base);\nconsole.log(sum(10, 5, 15));',
      output: '30',
      tip: 'Arrow functions returning object literals must wrap braces: `() => ({ ok: true })`.',
      keys: ['arrow', 'function', 'default param', 'rest', 'hoisting']
    },
    {
      title: 'Arrays & higher-order methods',
      desc: 'Transform data declaratively with map, filter, reduce, find, and some.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: 'Array methods replace noisy manual loops with expressive pipelines — and return new arrays without mutating the original (unlike `push`/`sort`/`splice`).',
      notes: [
        '`map` transforms length N → N; `filter` keeps matching subset; `reduce` folds to 1 value.',
        'JS `.sort()` sorts strings by UTF-16 by default — ALWAYS pass `(a, b) => a - b` for numbers!',
        'Use `toSorted()` (ES2023) to avoid mutating the original array.'
      ],
      code: 'const nums = [1, 2, 3, 4, 5];\nconst total = nums.filter(n => n % 2 === 0).map(n => n * n).reduce((a, b) => a + b, 0);\nconsole.log(total);',
      output: '20',
      tip: 'Never trust `[10, 2, 1].sort()` — it prints `[1, 10, 2]`!',
      keys: ['map', 'filter', 'reduce', 'sort', 'array', 'find']
    },
    {
      title: 'Objects, destructuring & spread',
      desc: 'Unpack objects/arrays, rename keys, optional chaining, and nullish coalescing.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: 'Destructuring extracts nested values concisely; spread (`...`) creates shallow copies and merges objects cleanly without mutating originals.',
      notes: [
        'Optional chaining `user?.profile?.city` returns `undefined` instead of throwing.',
        'Nullish coalescing `val ?? "default"` falls back ONLY on `null` or `undefined` (keeps `0` and `""`).',
        'Spread `{ ...a, ...b }` shallow-copies — nested objects still share references.'
      ],
      code: 'const user = { name: "Dev", score: 0 };\nconst { name, score } = user;\nconsole.log(name, score ?? 100, user?.addr?.city ?? "N/A");',
      output: 'Dev 0 N/A',
      tip: 'Prefer `??` over `||` whenever `0`, `false`, or `""` are valid values.',
      keys: ['destructuring', 'spread', 'optional chaining', 'nullish', 'object']
    },
    {
      title: 'Scope, closures & hoisting',
      desc: 'Understand lexical scoping, private state via closures, and TDZ.',
      level: 'Basics',
      difficulty: 'Medium',
      lesson: 'A closure lets an inner function remember and access variables from its outer scope even after the outer function has finished running.',
      notes: [
        '`let`/`const` sit in the Temporal Dead Zone (TDZ) before declaration — accessing throws ReferenceError.',
        'Closures power private counters, memoization, currying, and React hooks.',
        'Using `let` inside `for` loops gives each iteration its own fresh binding.'
      ],
      code: 'function makeCounter(start = 0) {\n  let n = start;\n  return () => ++n;\n}\nconst c = makeCounter(10);\nconsole.log(c(), c());',
      output: '11 12',
      tip: 'If a `for (var i = 0; ...)` callback logs `3, 3, 3`, swap `var` for `let`.',
      keys: ['closure', 'scope', 'tdz', 'hoisting', 'lexical']
    },
    {
      title: 'DOM & event delegation',
      desc: 'Query elements safely, update textContent, and handle bubbled events.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: 'The DOM represents HTML as a JS object tree. Attach one listener to a parent container (event delegation) instead of hundreds of individual child listeners.',
      notes: [
        'Use `textContent` for plain text (XSS-safe); avoid raw `innerHTML` on untrusted strings.',
        'Use `e.target.closest("button")` during event delegation.',
        'Call `e.preventDefault()` on forms to handle submit in JS.'
      ],
      code: 'const items = ["SQL", "JS", "CSS"];\nconst html = items.map(x => `<li>${x}</li>`).join("");\nconsole.log(html);',
      output: '<li>SQL</li><li>JS</li><li>CSS</li>',
      tip: 'Event delegation automatically works for dynamically added list items!',
      keys: ['dom', 'event', 'delegation', 'bubbling', 'textcontent', 'xss']
    },
    {
      title: 'this, call, apply & bind',
      desc: 'Master how `this` binds dynamically in methods vs arrow functions.',
      level: 'Core',
      difficulty: 'Hard',
      lesson: 'For normal functions, `this` depends on HOW the function is called (call-site). Arrow functions have NO own `this` — they capture enclosing lexical `this`.',
      notes: [
        '`obj.fn()` binds `this = obj`; detaching `const f = obj.fn; f()` loses `this`!',
        '`call(ctx, a, b)` invokes with args; `apply(ctx, [a, b])` takes array; `bind(ctx)` returns bound function.',
        'Never use arrow functions as object methods if they need `this`.'
      ],
      code: 'const person = { name: "Asha" };\nfunction greet(prefix) { return `${prefix} ${this.name}`; }\nconsole.log(greet.call(person, "Hi"), "|", greet.bind(person)("Hey"));',
      output: 'Hi Asha | Hey Asha',
      tip: 'Remember: call = Comma args, apply = Array args, bind = returns Bound function.',
      keys: ['this', 'call', 'apply', 'bind', 'context']
    },
    {
      title: 'Prototypes & classes',
      desc: 'Understand prototype delegation, ES6 classes, extends, and private `#fields`.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: 'JavaScript uses prototypal inheritance under the hood. ES6 `class` syntax is a clean wrapper over prototypes supporting `extends`, `super()`, and true private `#fields`.',
      notes: [
        'Methods on a class live on `Class.prototype` (shared by all instances — low memory).',
        '`#balance` is truly private at runtime, unlike `_balance` convention.',
        'Objects lookup properties up the prototype chain until hitting `null`.'
      ],
      code: 'class Wallet {\n  #bal = 0;\n  add(x) { if (x > 0) this.#bal += x; }\n  get balance() { return this.#bal; }\n}\nconst w = new Wallet(); w.add(50); console.log(w.balance);',
      output: '50',
      tip: 'Call `super()` before touching `this` in any subclass constructor.',
      keys: ['prototype', 'class', 'extends', 'private field', 'super']
    },
    {
      title: 'Promises & async/await',
      desc: 'Handle asynchronous flows cleanly with Promise.all, allSettled, and try/catch.',
      level: 'Core',
      difficulty: 'Hard',
      lesson: 'A Promise represents a future value (`pending` → `fulfilled` or `rejected`). `async/await` lets you write Promise code top-to-bottom like synchronous code.',
      notes: [
        'Run independent async requests in parallel with `Promise.all([a(), b()])` (not sequential await!).',
        '`Promise.allSettled` waits for all results even if some reject.',
        'Always wrap `await` inside `try/catch` to handle rejections cleanly.'
      ],
      code: 'async function run() {\n  const [a, b] = await Promise.all([Promise.resolve(10), Promise.resolve(32)]);\n  console.log(a + b);\n}\nrun();',
      output: '42',
      tip: 'Sequential awaits double latency — batch independent fetches with `Promise.all`.',
      keys: ['promise', 'async', 'await', 'promise.all', 'allsettled']
    },
    {
      title: 'Event loop & microtasks',
      desc: 'Predict exact execution order across call stack, microtasks, and macrotasks.',
      level: 'Advanced',
      difficulty: 'Hard',
      lesson: 'JS runs on a single main thread with an event loop: sync stack empties FIRST → ALL microtasks (`Promise.then`, `queueMicrotask`) drain → ONE macrotask (`setTimeout`) runs.',
      notes: [
        'Order: Synchronous code → Microtasks (Promises) → Macrotasks (timers/events).',
        'Heavy synchronous loops freeze the UI — keep main thread tasks short.',
        'Microtasks spawned by microtasks keep running before the next macrotask!'
      ],
      code: 'const log = [];\nlog.push("sync");\nPromise.resolve().then(() => log.push("micro"));\nconsole.log(log.join(","));\nPromise.resolve().then(() => console.log("after:" + log.join(",")));',
      output: 'sync\nafter:sync,micro',
      tip: 'Classic interview output puzzle: sync ALWAYS beats Promise.then, which beats setTimeout(0).',
      keys: ['event loop', 'microtask', 'macrotask', 'settimeout', 'queuemicrotask']
    },
    {
      title: 'Fetch API & JSON',
      desc: 'Call HTTP APIs safely, check res.ok, abort requests, and parse JSON.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: '`fetch()` only rejects on network failures — HTTP 404 or 500 still resolves with `res.ok === false`! Always check `if (!res.ok) throw ...`.',
      notes: [
        'Call `await res.json()` once (body streams can only be consumed once).',
        'Use `AbortController` to cancel stale searches or time out hung fetches.',
        '`JSON.stringify(obj)` drops `undefined`, functions, and Symbols.'
      ],
      code: 'const raw = JSON.stringify({ track: "JS", score: 100, skip: undefined });\nconst parsed = JSON.parse(raw);\nconsole.log(parsed.track, "skip" in parsed);',
      output: 'JS false',
      tip: 'Clone plain JSON-safe objects cleanly with built-in `structuredClone(obj)`.',
      keys: ['fetch', 'json', 'abortcontroller', 'res.ok', 'structuredclone']
    },
    {
      title: 'Modules (ESM)',
      desc: 'Split code with import/export, default exports, and dynamic import().',
      level: 'Core',
      difficulty: 'Medium',
      lesson: 'ES Modules (`import`/`export`) give explicit dependencies, strict mode automatically, and static tree-shaking by bundlers.',
      notes: [
        'Named exports (`export const fn`) allow multiple exports and safer refactors.',
        'Dynamic `await import("./mod.js")` lazy-loads heavy code on demand.',
        'ESM files are automatically deferred and strictly scoped (no global leaks).'
      ],
      code: 'const mod = { add: (a, b) => a + b, PI: 3.14 };\nconst { add, PI } = mod;\nconsole.log(add(2, 3), PI);',
      output: '5 3.14',
      tip: 'Prefer named exports over default exports so imports stay consistently named across files.',
      keys: ['esm', 'import', 'export', 'module', 'tree shaking']
    },
    {
      title: 'Map, Set & WeakMap',
      desc: 'Use non-string keys, O(1) uniqueness, and GC-friendly weak references.',
      level: 'Advanced',
      difficulty: 'Medium',
      lesson: '`Map` preserves insertion order and accepts ANY key type (even objects). `Set` enforces uniqueness. `WeakMap` holds weak object keys that never cause memory leaks.',
      notes: [
        '`new Set(arr)` deduplicates an array cleanly via `[...new Set(arr)]`.',
        '`Map.size` is O(1); objects require `Object.keys(o).length` (O(n)).',
        '`WeakMap` keys must be objects and are garbage-collected automatically.'
      ],
      code: 'const s = new Set([3, 1, 3, 2, 1]);\nconst m = new Map([["a", 1], ["b", 2]]);\nconsole.log([...s], m.get("b"), m.size);',
      output: '[ 3, 1, 2 ] 2 2',
      tip: 'Prefer `Map` over plain objects for frequent add/delete caches and arbitrary keys.',
      keys: ['map', 'set', 'weakmap', 'weakset', 'deduplicate']
    },
    {
      title: 'Error handling & debugging',
      desc: 'Throw meaningful Errors, preserve cause, and debug cleanly in DevTools.',
      level: 'Advanced',
      difficulty: 'Medium',
      lesson: 'Always throw real `new Error("msg")` instances (not bare strings) so stack traces are preserved. Modern JS supports `{ cause: err }` chaining.',
      notes: [
        'Wrap JSON.parse or storage reads in `try/catch` since corrupt input throws.',
        'Use `console.table()` and `console.group()` for clean debugging output.',
        'Attach original error with `new Error("Failed", { cause: err })`.'
      ],
      code: 'function parsePort(raw) {\n  const n = Number(raw);\n  if (!Number.isInteger(n) || n < 1) throw new RangeError("Bad port: " + raw);\n  return n;\n}\ntry { parsePort("abc"); } catch (e) { console.log(e.name, e.message); }',
      output: 'RangeError Bad port: abc',
      tip: 'Re-throw errors you cannot genuinely recover from instead of swallowing them silently.',
      keys: ['error', 'try', 'catch', 'cause', 'debug', 'rangeerror']
    },
    {
      title: 'Debounce, throttle & patterns',
      desc: 'Optimize scroll/search handlers, memoize calls, and manage immutability.',
      level: 'Advanced',
      difficulty: 'Hard',
      lesson: 'UI events like `input`, `scroll`, and `resize` fire dozens of times per second. **Debounce** waits until activity pauses; **throttle** caps execution rate.',
      notes: [
        'Debounce search-box queries (~250ms) so typing "python" fires 1 request, not 6.',
        'Throttle scroll/resize handlers so animations stay smooth.',
        'Memoization caches pure function outputs keyed by serialized args.'
      ],
      code: 'function memo(fn) {\n  const cache = new Map();\n  return x => cache.has(x) ? cache.get(x) : (cache.set(x, fn(x)), cache.get(x));\n}\nlet calls = 0;\nconst sq = memo(n => { calls++; return n * n; });\nconsole.log(sq(5), sq(5), "calls:", calls);',
      output: '25 25 calls: 1',
      tip: 'Use `structuredClone()` for deep copies without `JSON.parse(JSON.stringify())` data loss.',
      keys: ['debounce', 'throttle', 'memoize', 'structuredclone', 'performance']
    }
  ];

  const questions = [
    [0, 'What does `typeof null` return in JavaScript?', ['"null"', '"object"', '"undefined"', '"boolean"'], 1, 'Historic JS bug — always check `x === null` directly.', 'null === null // true'],
    [0, 'Which keyword should you prefer by default for variables?', ['var', 'const', 'global', 'auto'], 1, 'Use `const` unless reassignment is needed (`let`).', 'const stops accidental rebinding.'],
    [0, 'What does `0 == ""` evaluate to vs `0 === ""`?', ['Both false', 'true vs false', 'Both true', 'false vs true'], 1, 'Loose `==` coerces types; strict `===` does not.', 'Always default to === and !==.'],
    [0, 'Scope of `var` vs `let`?', ['Both block-scoped', 'var is function-scoped; let is block-scoped', 'let is global', 'Identical'], 1, '`var` leaks out of `if`/`for` blocks.', 'Avoid `var` in modern JS.'],
    [1, 'When do default parameters apply in JS?', ['For any falsy value', 'Only when argument is `undefined` (or omitted)', 'For null too', 'Only empty string'], 1, 'Passing `null` keeps `null` instead of triggering default.', 'fn(null) -> receives null!'],
    [1, 'How do you return an object literal directly from an arrow function?', ['() => { a: 1 }', '() => ({ a: 1 })', '() => return { a: 1 }', '() => [a: 1]'], 1, 'Parentheses stop braces from being parsed as a function body.', 'const make = x => ({ x });'],
    [1, 'Are arrow functions hoisted like `function foo() {}`?', ['Yes', 'No (const expressions sit in TDZ)', 'Only inside classes', 'Only async'], 1, 'Call `const fn = () => {}` only after definition.', 'Declaration: function foo(){} is hoisted.'],
    [1, 'What type does a rest parameter `(...args)` have?', ['arguments object', 'Real Array instance', 'Set', 'Map'], 1, 'You can call `.map()` / `.reduce()` directly on `args`.', 'const sum = (...xs) => xs.reduce((a,b)=>a+b, 0);'],
    [2, 'What does `[10, 2, 1].sort()` return in JS?', ['[1, 2, 10]', '[1, 10, 2]', '[10, 2, 1]', 'Error'], 1, 'Default sort converts items to strings lexicographically!', 'Pass comparator: (a, b) => a - b'],
    [2, 'Which array method returns a NEW transformed array of the same length?', ['forEach', 'map', 'reduce', 'push'], 1, '`forEach` returns `undefined`; `map` returns the new array.', 'nums.map(x => x * 2)'],
    [2, 'Which ES2023 method sorts WITHOUT mutating the original array?', ['sortCopy()', 'toSorted()', 'pureSort()', 'sorted()'], 1, 'Also `toReversed()` and `toSpliced()` preserve originals.', 'const s = nums.toSorted((a, b) => a - b);'],
    [2, 'Difference between `find()` and `filter()`?', ['Identical', 'find returns first matching element (or undefined); filter returns array of all matches', 'filter stops early', 'find mutates'], 1, 'Use `find` when you only need one record.', 'users.find(u => u.id === 5)'],
    [3, 'What does `0 ?? 42` evaluate to vs `0 || 42`?', ['Both 42', '0 vs 42', 'Both 0', '42 vs 0'], 1, '`??` only falls back on `null` or `undefined`.', 'Use ?? for counts, prices, and booleans!'],
    [3, 'What does `user?.profile?.city` return if `profile` is undefined?', ['Throws TypeError', 'undefined', 'null', '""'], 1, 'Optional chaining short-circuits safely.', 'Pair with `?? "Unknown"` for display text.'],
    [3, 'Is object spread `{ ...obj }` a deep copy or shallow copy?', ['Deep copy', 'Shallow copy (nested objects still share references)', 'Freezes object', 'Drops arrays'], 1, 'Use `structuredClone(obj)` for true deep cloning.', 'Nested mutations leak across shallow copies.'],
    [3, 'How do you rename `name` to `userName` while destructuring?', ['const { userName = name } = u', 'const { name: userName } = u', 'const { name as userName } = u', 'const { name -> userName } = u'], 1, 'Left is source property, right is local variable name.', 'const { name: userName = "Guest" } = u;'],
    [4, 'What is a closure?', ['Closing a tab', 'A function bundled with access to its outer lexical variables', 'A loop exit', 'Private class'], 1, 'Outer variables survive as long as the inner function references them.', 'Used for factories, counters, debounce, memoization.'],
    [4, 'What happens if you read a `let` variable before its declaration line?', ['Returns undefined', 'Throws ReferenceError (Temporal Dead Zone)', 'Returns null', 'Returns 0'], 1, '`let`/`const` are hoisted without initialization into TDZ.', 'Avoid accessing before declaration.'],
    [4, 'Why does `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i))` log `3, 3, 3`?', ['Bug in timer', 'All callbacks share the single function-scoped `var i`', 'Async reverses loops', 'Closure deletes i'], 1, 'Use `let i` to create a fresh binding per iteration.', 'for (let i = 0; i < 3; i++) logs 0, 1, 2'],
    [4, 'Which scope rule does JavaScript use?', ['Dynamic scope', 'Lexical (static) scope determined where written', 'Runtime caller scope', 'Random'], 1, 'Inner functions see variables where they were defined, not called.', 'Same rule as Python closures.'],
    [5, 'Why prefer `textContent` over `innerHTML` for user-supplied strings?', ['Shorter', 'Prevents Cross-Site Scripting (XSS) HTML injection', 'Bold text', 'Faster CSS'], 1, '`innerHTML` parses tags/scripts; `textContent` escapes text safely.', 'Never interpolate user input into innerHTML!'],
    [5, 'What is event delegation?', ['Deleting events', 'One parent listener handles bubbled events for all children', 'Preventing click', 'Async fetch'], 1, 'Saves memory and handles dynamically inserted elements.', 'list.addEventListener("click", e => e.target.closest("li"))'],
    [5, 'Which call stops a form submit from reloading the page?', ['e.stop()', 'e.preventDefault()', 'return false only', 'form.halt()'], 1, 'Always call inside submit handler when using fetch/SPA logic.', 'e.stopPropagation() stops bubbling instead.'],
    [5, 'What happens during event bubbling?', ['Event runs top-down only', 'Event triggers on target then propagates up through ancestors', 'Deletes target', 'Runs twice on target'], 1, 'Bubbling is what powers event delegation.', 'Pass `{ capture: true }` for top-down capture phase.'],
    [6, 'How do arrow functions determine `this`?', ['By call-site object', 'Lexically from surrounding enclosing scope', 'Always window', 'Always null'], 1, 'Arrow functions cannot be rebound by `.call()` or `.bind()`.', 'Great inside callbacks like setTimeout/map.'],
    [6, 'Difference between `fn.call(ctx, a, b)` and `fn.apply(ctx, [a, b])`?', ['apply returns function', 'call takes comma-separated args; apply takes an array', 'Identical syntax', 'call is async'], 1, 'Both invoke `fn` immediately with `this = ctx`.', 'bind(ctx) returns a NEW reusable bound function.'],
    [6, 'What happens if you detach a method: `const f = obj.getName; f();`?', ['Keeps obj', 'Loses `this` (undefined in strict mode)', 'Clones obj', 'Works identically'], 1, 'Fix with `obj.getName.bind(obj)` or arrow wrapper.', 'Always check call-site of regular functions!'],
    [6, 'Does `.bind(obj)` execute the function immediately?', ['Yes', 'No — returns a new permanently bound function', 'Only async', 'Only in Node'], 1, 'Invoke it later when needed.', 'const bound = greet.bind(user); bound();'],
    [7, 'Which syntax creates a TRUE runtime-private class field in ES2022+?', ['_secret', 'private secret', '#secret', '$secret'], 2, 'Accessing `#secret` outside the class is a syntax error.', 'No longer just a `_` naming convention!'],
    [7, 'Where are ES6 class methods actually stored?', ['Copied per instance', 'Shared on `ClassName.prototype`', 'Inside window', 'In localStorage'], 1, 'Memory-efficient delegation via prototype chain.', 'obj.fn === Cls.prototype.fn // true'],
    [7, 'In a subclass constructor, what must happen before reading `this`?', ['Return object', 'Call `super(...)`', 'Bind methods', 'Freeze prototype'], 1, 'Accessing `this` before `super()` throws ReferenceError.', 'constructor(x) { super(); this.x = x; }'],
    [7, 'What sits at the very end of JS’s prototype chain?', ['Object', 'null', 'undefined', 'Function'], 1, '`Object.getPrototypeOf(Object.prototype) === null`.', 'Property lookup stops returning undefined at null.'],
    [8, 'How do you run 3 independent async API calls concurrently?', ['3 sequential awaits', 'Promise.all([a(), b(), c()])', 'setTimeout', 'sync loop'], 1, 'Parallel execution waits only for the slowest call.', 'Use Promise.allSettled if partial failure is okay.'],
    [8, 'What does an `async` function ALWAYS return?', ['Raw value', 'A Promise wrapping the return value', 'Undefined', 'Callback'], 1, '`async () => 42` returns `Promise.resolve(42)`.', 'Await or `.then()` it to unwrap.'],
    [8, 'Difference between `Promise.all` and `Promise.allSettled`?', ['None', 'all fails fast on first rejection; allSettled waits and reports every outcome', 'allSettled is slower always', 'all ignores errors'], 1, 'allSettled returns `{status, value|reason}` objects.', 'Great for independent dashboard widgets.'],
    [8, 'How do you catch errors from `await fetchData()`?', ['.catch only', 'try { await fetchData(); } catch (err) { ... }', 'if (error)', 'window.stop'], 1, 'Rejected awaits jump straight into the `catch` block.', 'Always handle failures cleanly in async UI.'],
    [9, 'What order does JS run: `console.log(1); setTimeout(()=>log(2),0); Promise.resolve().then(()=>log(3));`?', ['1, 2, 3', '1, 3, 2', '3, 2, 1', '2, 3, 1'], 1, 'Sync (1) → Microtask queue (3) → Macrotask timer (2).', 'Promises ALWAYS drain before setTimeout(0).'],
    [9, 'Which queue runs `Promise.then` callbacks?', ['Macrotask queue', 'Microtask queue', 'CSS paint queue', 'Network queue'], 1, 'Microtasks run immediately after the current sync stack clears.', 'queueMicrotask() uses the exact same queue.'],
    [9, 'Why does a 5-second synchronous `while` loop freeze clicks in the browser?', ['Memory leak', 'JS runs on one main thread so events wait until stack clears', 'GC error', 'CSS block'], 1, 'Offload heavy CPU work to a Web Worker.', 'Keep event handlers fast (<50ms).'],
    [9, 'Between macrotasks, how many queued microtasks run?', ['Only 1', 'ALL pending microtasks until the microtask queue is empty', 'Half', 'None'], 1, 'Watch out: infinite microtask recursion starves rendering!', 'Timers wait until microtasks completely drain.'],
    [10, 'When does `fetch()` reject its Promise?', ['On HTTP 404', 'On HTTP 500', 'Only on network failure / abort (NOT 404/500!)', 'Always on POST'], 2, 'Always check `if (!res.ok) throw new Error(res.status)`.', '404 still resolves with res.ok === false!'],
    [10, 'How do you cancel an outdated in-flight `fetch()` request?', ['fetch.stop()', 'AbortController signal', 'clearTimeout', 'return false'], 1, 'Pass `{ signal: controller.signal }` and call `controller.abort()`.', 'Prevents race conditions in search boxes.'],
    [10, 'What happens to `undefined` and function properties in `JSON.stringify()`?', ['Turn into strings', 'Silently omitted from objects (null in arrays)', 'Throw error', 'Preserved'], 1, 'Also `Date` turns into an ISO string.', 'JSON only represents plain data types.'],
    [10, 'Which built-in deep-clones objects including Dates, Maps, and Sets?', ['JSON.parse(JSON.stringify(x))', 'structuredClone(x)', 'Object.assign({}, x)', '{...x}'], 1, 'Handles circular references cleanly too.', 'Throws only on non-cloneables like functions/DOM.'],
    [11, 'What mode do ES Modules (`import`/`export`) ALWAYS run in?', ['Sloppy mode', 'Strict mode automatically', 'Node only', 'Global mode'], 1, 'No `"use strict"` header needed in ESM.', 'Top-level vars stay private to the module.'],
    [11, 'How do you lazy-load a heavy module only when a button is clicked?', ['require()', 'Dynamic `await import("./chart.js")`', '<script defer>', 'eval()'], 1, 'Splits bundle so initial page load stays tiny.', 'Returns a Promise resolving to module namespace.'],
    [11, 'Benefit of named exports over default exports?', ['Faster', 'Consistent symbol names and safer IDE refactoring', 'Only option', 'Smaller file'], 1, 'Default exports can be renamed inconsistently anywhere.', 'export function calc() {}'],
    [11, 'What is "tree shaking"?', ['DOM animation', 'Removing unused exported code during bundling', 'Sorting imports', 'Deleting tests'], 1, 'Works because ES `import`/`export` are statically analyzable.', 'Dynamic `require(var)` cannot be tree-shaken.'],
    [12, 'Key advantage of `Map` over plain `{}` objects?', ['Faster JSON', 'Accepts ANY key type (objects, numbers) and keeps O(1) `.size`', 'Works in HTML', 'Immutable'], 1, 'Objects coerce all non-symbol keys to strings!', 'map.set(domNode, metadata)'],
    [12, 'How do you remove duplicates from array `a` cleanly?', ['a.unique()', '[...new Set(a)]', 'a.dedup()', 'Object.keys(a)'], 1, 'Preserves original insertion order in O(n).', 'Set gives O(1) `.has()` membership checks too.'],
    [12, 'Why use `WeakMap` instead of `Map` for caching object metadata?', ['Iterable', 'Entries are garbage-collected automatically when key objects die', 'Faster numbers', 'Stores strings'], 1, 'Prevents subtle memory leaks on detached DOM nodes.', 'WeakMap keys must be objects/symbols.'],
    [12, 'Does `Set` use `===` or `SameValueZero` for equality?', ['Loose ==', 'SameValueZero (`NaN` equals `NaN` in Set/Map!)', 'JSON stringify', 'Reference only'], 1, 'So `new Set([NaN, NaN]).size === 1`.', 'Unlike `NaN === NaN` which is false!'],
    [13, 'Why throw `new Error("msg")` instead of `throw "msg"`?', ['Strings fail', 'Error objects capture stack trace and `.name`/`.message`', 'Faster', 'Strict mode forbids'], 1, 'Debugging without stack traces is painful.', 'Use `{ cause: err }` to wrap lower-level errors.'],
    [13, 'Which statement attaches the original root cause error?', ['throw e.wrap()', 'new Error("msg", { cause: err })', 'Error.link()', 'e.parent = err'], 1, 'Standard ES2022 error chaining.', 'Inspect `e.cause` in error logs.'],
    [13, 'What does `Number.isNaN("abc")` return vs global `isNaN("abc")`?', ['Both true', 'false vs true (global coerces "abc" to NaN first!)', 'Both false', 'Error'], 1, 'Always use `Number.isNaN(x)` — no hidden coercion.', 'Number.isNaN(NaN) === true'],
    [13, 'What is the cleanest Console helper to inspect an array of objects?', ['console.table(arr)', 'console.dir(1)', 'console.split()', 'console.view()'], 0, 'Renders aligned columns right in DevTools.', 'Great for debugging fetched API rows.'],
    [14, 'Difference between Debounce and Throttle?', ['Identical', 'Debounce waits until calls stop; Throttle runs at most once per interval', 'Throttle cancels forever', 'Debounce is CSS'], 1, 'Debounce = search box input; Throttle = scroll/resize.', 'Both slash redundant handlers & API calls.'],
    [14, 'What property must hold for memoization to return correct cached results?', ['Async only', 'Pure function (same inputs always return same output)', 'Global state', 'No numbers'], 1, 'Impure functions with side effects return stale data.', 'Cache hit turns expensive work into O(1).'],
    [14, 'When does `JSON.parse(JSON.stringify(obj))` lose data?', ['Never', 'Drops functions/undefined, converts Dates to strings, fails on cycles', 'Only arrays', 'Only numbers'], 1, 'Use `structuredClone(obj)` for plain data trees.', 'Even Map/Set become `{}` under JSON round-trip!'],
    [14, 'Why check `Array.isArray(x)` instead of `typeof x`?', ['Shorter', '`typeof []` returns `"object"` in JS', 'Faster', 'Strict mode'], 1, 'Arrays are specialized objects in JS.', 'Array.isArray([1, 2]) === true']
  ];

  const quickNotes = {
    core: {
      label: 'Core JS',
      topicIdx: 0,
      items: [
        ['Declarations', 'Default <code>const</code>, use <code>let</code> to reassign, skip <code>var</code>.'],
        ['Equality', 'Always <code>===</code>; check <code>x === null</code> (<code>typeof null === "object"</code>).'],
        ['Fallbacks', 'Use <code>??</code> (not <code>||</code>) so <code>0</code> and <code>""</code> stay intact.'],
        ['Sort trap', 'Pass <code>(a, b) =&gt; a - b</code> or use <code>toSorted()</code>.']
      ]
    },
    arrays: {
      label: 'Arrays & Obj',
      topicIdx: 2,
      items: [
        ['Pipelines', '<code>map</code> (transform) · <code>filter</code> (keep) · <code>reduce</code> (fold).'],
        ['Dedup', '<code>[...new Set(arr)]</code> keeps insertion order.'],
        ['Deep clone', 'Use <code>structuredClone(obj)</code> instead of JSON hack.'],
        ['Optional', '<code>user?.addr?.city ?? "N/A"</code>.']
      ]
    },
    async: {
      label: 'Async & Loop',
      topicIdx: 8,
      items: [
        ['Parallel', '<code>await Promise.all([a(), b()])</code> cuts latency.'],
        ['Event loop', 'Sync stack → <strong>Microtasks</strong> (Promises) → <strong>Macrotask</strong> (timer).'],
        ['Fetch trap', 'HTTP 404/500 does NOT reject — check <code>if (!res.ok)</code>!'],
        ['Cancel', 'Use <code>AbortController</code> on stale searches.']
      ]
    },
    oop: {
      label: 'this & Classes',
      topicIdx: 6,
      items: [
        ['Arrow this', 'Captures enclosing lexical <code>this</code> permanently.'],
        ['call/apply/bind', 'Comma args · Array args · returns Bound function.'],
        ['Private field', '<code>#bal = 0</code> is enforced privately at runtime.'],
        ['Delegation', 'One parent listener + <code>e.target.closest()</code>.']
      ]
    },
    perf: {
      label: 'Perf & Safety',
      topicIdx: 14,
      items: [
        ['XSS safety', 'Always use <code>textContent</code> for user-supplied strings.'],
        ['Debounce', 'Wait until user pauses typing before searching.'],
        ['Throttle', 'Cap scroll/resize handlers to once per interval.'],
        ['Errors', 'Throw <code>new Error(msg, { cause: err })</code>.']
      ]
    }
  };

  const importantQuestions = [
    // 0: Basics
    { topicIdx: 0, difficulty: 'Easy', tag: 'Exam', q: 'Show strict vs loose equality and safe `null` check.', approach: 'Always use === and explicit null checks.', code: 'console.log(0 === "0", 0 == "0", typeof null, null === null);', output: 'false true object true' },
    { topicIdx: 0, difficulty: 'Medium', tag: 'Coding', q: 'Count truthy vs falsy items in a mixed array.', approach: 'Filter using `Boolean` directly.', code: 'const vals = [0, 1, "", "hi", null, NaN, true, []];\nconst truthy = vals.filter(Boolean).length;\nconsole.log("truthy:", truthy, "falsy:", vals.length - truthy);', output: 'truthy: 4 falsy: 4' },
    { topicIdx: 0, difficulty: 'Hard', tag: 'Interview', q: 'Demonstrate BigInt arithmetic beyond MAX_SAFE_INTEGER.', approach: 'Append `n` suffix to avoid IEEE-754 precision loss above 2^53 - 1.', code: 'console.log((9007199254740991n + 2n).toString());', output: '9007199254740993' },
    { topicIdx: 0, difficulty: 'Expert', tag: 'Deep dive', q: 'Implement a tagged template literal that escapes HTML characters.', approach: 'Tagged templates receive literal string chunks + interpolated values separately.', code: 'const esc = s => String(s).replace(/[<>&]/g, c => ({"<":"&lt;",">":"&gt;","&":"&amp;"}[c]));\nconst html = (strs, ...vals) => strs.reduce((acc, s, i) => acc + s + (i < vals.length ? esc(vals[i]) : ""), "");\nconsole.log(html`<p>${"<script>"}</p>`);', output: '<p>&lt;script&gt;</p>' },
    // 1: Functions
    { topicIdx: 1, difficulty: 'Easy', tag: 'Coding', q: 'Write a variadic arrow function returning the average.', approach: 'Use rest parameter `...nums` and reduce.', code: 'const avg = (...ns) => ns.length ? ns.reduce((a, b) => a + b, 0) / ns.length : 0;\nconsole.log(avg(10, 20, 30), avg());', output: '20 0' },
    { topicIdx: 1, difficulty: 'Medium', tag: 'Coding', q: 'Write a function factory returning object literals concisely.', approach: 'Wrap returned object literal in parentheses.', code: 'const makeUser = (name, role = "student") => ({ name, role });\nconsole.log(JSON.stringify(makeUser("Asha")));', output: '{"name":"Asha","role":"student"}' },
    { topicIdx: 1, difficulty: 'Hard', tag: 'Interview', q: 'Implement `once(fn)` so a callback executes at most once.', approach: 'Track `done` boolean + cached result inside a closure.', code: 'const once = fn => { let done = false, val; return (...a) => done ? val : (done = true, val = fn(...a)); };\nlet c = 0; const init = once(() => ++c);\nconsole.log(init(), init(), c);', output: '1 1 1' },
    { topicIdx: 1, difficulty: 'Expert', tag: 'Deep dive', q: 'Build a `curry(fn)` utility supporting partial application.', approach: 'Collect args until `args.length >= fn.length`.', code: 'const curry = fn => function cur(...a) { return a.length >= fn.length ? fn(...a) : (...b) => cur(...a, ...b); };\nconst add3 = curry((a, b, c) => a + b + c);\nconsole.log(add3(1)(2)(3), add3(1, 2)(3));', output: '6 6' },
    // 2: Arrays
    { topicIdx: 2, difficulty: 'Easy', tag: 'Coding', q: 'Sort numbers ascending properly without string-order bugs.', approach: 'Pass numeric comparator `(a, b) => a - b`.', code: 'console.log(JSON.stringify([10, 2, 30, 1].toSorted((a, b) => a - b)));', output: '[1,2,10,30]' },
    { topicIdx: 2, difficulty: 'Medium', tag: 'Interview', q: 'Group array items by a property key using `reduce`.', approach: 'Accumulate into an object keyed by item[key].', code: 'const rows = [{t:"py",n:"A"},{t:"js",n:"B"},{t:"py",n:"C"}];\nconst g = rows.reduce((a, r) => ((a[r.t] ??= []).push(r.n), a), {});\nconsole.log(JSON.stringify(g));', output: '{"py":["A","C"],"js":["B"]}' },
    { topicIdx: 2, difficulty: 'Hard', tag: 'Coding', q: 'Flatten a nested array to arbitrary depth without mutating input.', approach: 'Use `arr.flat(Infinity)`.', code: 'console.log(JSON.stringify([1, [2, [3, [4]]], 5].flat(Infinity)));', output: '[1,2,3,4,5]' },
    { topicIdx: 2, difficulty: 'Expert', tag: 'Algorithm', q: 'Implement `chunk(arr, size)` splitting an array into fixed batches.', approach: 'Slice in steps of `size` using `Array.from`.', code: 'const chunk = (a, k) => Array.from({ length: Math.ceil(a.length / k) }, (_, i) => a.slice(i * k, i * k + k));\nconsole.log(JSON.stringify(chunk([1,2,3,4,5], 2)));', output: '[[1,2],[3,4],[5]]' },
    // 3: Objects
    { topicIdx: 3, difficulty: 'Easy', tag: 'Exam', q: 'Merge default settings with user overrides safely.', approach: 'Object spread `{ ...defaults, ...overrides }`.', code: 'const d = { theme: "light", goal: 1 }, u = { goal: 3 };\nconsole.log(JSON.stringify({ ...d, ...u }));', output: '{"theme":"light","goal":3}' },
    { topicIdx: 3, difficulty: 'Medium', tag: 'Coding', q: 'Read deeply nested config safely preserving falsy `0` and `""`.', approach: 'Combine `?.` with `??` (never `||`).', code: 'const cfg = { retries: 0 };\nconsole.log(cfg?.retries ?? 3, cfg?.host?.port ?? 8080);', output: '0 8080' },
    { topicIdx: 3, difficulty: 'Hard', tag: 'Coding', q: 'Filter object keys cleanly using `Object.entries` + `Object.fromEntries`.', approach: 'Convert to `[k, v]` pairs, filter, and rebuild.', code: 'const scores = { Asha: 90, Dev: 45, Riya: 82 };\nconst pass = Object.fromEntries(Object.entries(scores).filter(([, v]) => v >= 50));\nconsole.log(JSON.stringify(pass));', output: '{"Asha":90,"Riya":82}' },
    { topicIdx: 3, difficulty: 'Expert', tag: 'Deep dive', q: 'Prove `structuredClone()` handles nested objects without shared mutations.', approach: 'Mutating clone leaves original untouched.', code: 'const orig = { nested: [1, 2] };\nconst copy = structuredClone(orig);\ncopy.nested.push(9);\nconsole.log(JSON.stringify(orig.nested), JSON.stringify(copy.nested));', output: '[1,2] [1,2,9]' },
    // 4: Closures
    { topicIdx: 4, difficulty: 'Easy', tag: 'Coding', q: 'Build a private multiplier closure `makeMul(k)`.', approach: 'Inner arrow remembers `k`.', code: 'const makeMul = k => x => x * k;\nconst triple = makeMul(3);\nconsole.log(triple(7));', output: '21' },
    { topicIdx: 4, difficulty: 'Medium', tag: 'Interview', q: 'Fix the classic loop closure bug (`var` -> `let`).', approach: 'Block-scoped `let` captures a distinct `i` per iteration.', code: 'const fns = [];\nfor (let i = 0; i < 3; i++) fns.push(() => i);\nconsole.log(fns.map(f => f()).join(","));', output: '0,1,2' },
    { topicIdx: 4, difficulty: 'Hard', tag: 'Design', q: 'Create an encapsulated counter exposing only increment, decrement, and get.', approach: 'Module pattern hides `n` completely from outside code.', code: 'const make = () => { let n = 0; return { inc: () => ++n, dec: () => --n, get: () => n }; };\nconst c = make(); c.inc(); c.inc(); c.dec(); console.log(c.get());', output: '1' },
    { topicIdx: 4, difficulty: 'Expert', tag: 'Deep dive', q: 'Build a function pipeline `pipe(...fns)` composing left-to-right.', approach: 'Reduce initial value through each function sequentially.', code: 'const pipe = (...fns) => x => fns.reduce((v, f) => f(v), x);\nconst run = pipe(x => x + 1, x => x * 3, x => `val=${x}`);\nconsole.log(run(4));', output: 'val=15' },
    // 5: DOM & events
    { topicIdx: 5, difficulty: 'Easy', tag: 'Coding', q: 'Escape untrusted HTML text before rendering strings.', approach: 'Replace &, <, >, ", \'.', code: 'const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\\"":"&quot;"}[c]));\nconsole.log(esc("<b>hi</b>"));', output: '&lt;b&gt;hi&lt;/b&gt;' },
    { topicIdx: 5, difficulty: 'Medium', tag: 'Coding', q: 'Build a URL query string cleanly with `URLSearchParams`.', approach: 'Automatically encodes spaces and special chars safely.', code: 'const q = new URLSearchParams({ track: "HTML & CSS", level: "Easy" });\nconsole.log(q.toString());', output: 'track=HTML+%26+CSS&level=Easy' },
    { topicIdx: 5, difficulty: 'Hard', tag: 'Interview', q: 'Write a tiny EventEmitter supporting `on`, `emit`, and `off`.', approach: 'Store event -> Set of listener callbacks inside a Map.', code: 'class Bus {\n  m = new Map();\n  on(e, fn) { if (!this.m.has(e)) this.m.set(e, new Set()); this.m.get(e).add(fn); }\n  emit(e, d) { this.m.get(e)?.forEach(fn => fn(d)); }\n}\nconst b = new Bus(); b.on("xp", v => console.log("+" + v)); b.emit("xp", 25);', output: '+25' },
    { topicIdx: 5, difficulty: 'Expert', tag: 'System', q: 'Create a reactive mini state store notifying subscribers only on change.', approach: 'Compare previous and next state using `Object.is`.', code: 'const store = (v) => { const subs = new Set(); return { get: () => v, sub: f => subs.add(f), set: n => { if (!Object.is(v, n)) { v = n; subs.forEach(f => f(v)); } } }; };\nconst s = store(0); s.sub(x => console.log("now", x)); s.set(0); s.set(5);', output: 'now 5' },
    // 6: this / bind
    { topicIdx: 6, difficulty: 'Easy', tag: 'Exam', q: 'Preserve `this` using `.bind()` before detaching a method.', approach: 'Bind locks `this` to the object instance.', code: 'const u = { name: "Dev", hi() { return "Hi " + this.name; } };\nconst f = u.hi.bind(u);\nconsole.log(f());', output: 'Hi Dev' },
    { topicIdx: 6, difficulty: 'Medium', tag: 'Interview', q: 'Find max of an array using `Math.max.apply` vs spread.', approach: 'Spread `Math.max(...arr)` replaces legacy `apply`.', code: 'const a = [4, 19, 7];\nconsole.log(Math.max.apply(null, a), Math.max(...a));', output: '19 19' },
    { topicIdx: 6, difficulty: 'Hard', tag: 'Interview', q: 'Contrast method call vs arrow callback `this` inside an object.', approach: 'Inner arrow inherits outer method’s `this`.', code: 'const team = { name: "LP", members: ["A", "B"], list() { return this.members.map(m => `${this.name}:${m}`); } };\nconsole.log(team.list().join(" "));', output: 'LP:A LP:B' },
    { topicIdx: 6, difficulty: 'Expert', tag: 'Deep dive', q: 'Polyfill `Function.prototype.myBind` cleanly.', approach: 'Capture bound args + call with `fn.apply(ctx, [...boundArgs, ...callArgs])`.', code: 'Function.prototype.myBind = function(ctx, ...a) { const fn = this; return (...b) => fn.apply(ctx, [...a, ...b]); };\nfunction sum(x, y) { return this.base + x + y; }\nconsole.log(sum.myBind({ base: 10 }, 2)(3));', output: '15' },
    // 7: Prototypes & classes
    { topicIdx: 7, difficulty: 'Easy', tag: 'Coding', q: 'Create a class with inheritance (`extends`) and `super()`.', approach: 'Override a method while reusing base fields.', code: 'class A { constructor(n) { this.n = n; } hi() { return this.n; } }\nclass B extends A { hi() { return "B:" + super.hi(); } }\nconsole.log(new B("ok").hi());', output: 'B:ok' },
    { topicIdx: 7, difficulty: 'Medium', tag: 'Coding', q: 'Use private `#balance` field preventing direct external tampering.', approach: 'Expose read-only getter.', code: 'class Acct { #b = 100; withdraw(x) { if (x <= this.#b) this.#b -= x; } get b() { return this.#b; } }\nconst a = new Acct(); a.withdraw(40); a.withdraw(90); console.log(a.b);', output: '60' },
    { topicIdx: 7, difficulty: 'Hard', tag: 'Interview', q: 'Inspect prototype chain inheritance without ES6 class syntax.', approach: '`Object.create(proto)` delegates missing lookups to proto.', code: 'const proto = { greet() { return "Hello " + this.name; } };\nconst u = Object.create(proto); u.name = "Asha";\nconsole.log(u.greet(), Object.getPrototypeOf(u) === proto);', output: 'Hello Asha true' },
    { topicIdx: 7, difficulty: 'Expert', tag: 'Deep dive', q: 'Use `Symbol.iterator` to make a custom Range class work in `for...of` and spread.', approach: 'Generator method `*[Symbol.iterator]()` yields sequence lazily.', code: 'class Range { constructor(a, b) { this.a = a; this.b = b; } *[Symbol.iterator]() { for (let i = this.a; i <= this.b; i++) yield i; } }\nconsole.log([...new Range(2, 5)].join(","));', output: '2,3,4,5' },
    // 8: Promises
    { topicIdx: 8, difficulty: 'Easy', tag: 'Coding', q: 'Wrap a callback value in a resolved Promise and read via `await`.', approach: 'Mark caller `async`.', code: 'async function main() { const v = await Promise.resolve("ready"); console.log(v); }\nmain();', output: 'ready' },
    { topicIdx: 8, difficulty: 'Medium', tag: 'Interview', q: 'Aggregate mixed fulfilled and rejected tasks with `Promise.allSettled`.', approach: 'Count succeeded tasks without crashing on failures.', code: 'Promise.allSettled([Promise.resolve(1), Promise.reject("e"), Promise.resolve(3)])\n  .then(rs => console.log(rs.filter(r => r.status === "fulfilled").length));', output: '2' },
    { topicIdx: 8, difficulty: 'Hard', tag: 'System', q: 'Race a task against a timeout rejection using `Promise.race`.', approach: 'Return whichever settles first.', code: 'const fast = Promise.resolve("data");\nconst slow = new Promise(r => setTimeout(() => r("late"), 50));\nPromise.race([fast, slow]).then(v => console.log(v));', output: 'data' },
    { topicIdx: 8, difficulty: 'Expert', tag: 'Algorithm', q: 'Implement `retry(fn, n)` retrying a failing async function up to n times.', approach: 'Loop attempts catching errors until success or last attempt.', code: 'async function retry(fn, n) {\n  for (let i = 0; i < n; i++) { try { return await fn(); } catch (e) { if (i === n - 1) throw e; } }\n}\nlet t = 0;\nretry(async () => { if (++t < 3) throw new Error("tmp"); return "ok:" + t; }, 4).then(console.log);', output: 'ok:3' },
    // 9: Event loop
    { topicIdx: 9, difficulty: 'Easy', tag: 'Exam', q: 'Predict sync vs microtask ordering.', approach: 'All sync runs before Promise.then.', code: 'console.log("1");\nPromise.resolve().then(() => console.log("3"));\nconsole.log("2");', output: '1\n2\n3' },
    { topicIdx: 9, difficulty: 'Medium', tag: 'Interview', q: 'Predict Promise vs setTimeout(0) ordering.', approach: 'Microtask queue drains completely before next macrotask.', code: 'setTimeout(() => console.log("timer"), 0);\nPromise.resolve().then(() => console.log("micro"));\nconsole.log("sync");', output: 'sync\nmicro\ntimer' },
    { topicIdx: 9, difficulty: 'Hard', tag: 'Interview', q: 'Trace code inside `new Promise((res) => { ... })` executor (runs sync!).', approach: 'Executor runs synchronously; only `.then` runs as microtask.', code: 'console.log("A");\nnew Promise(r => { console.log("B"); r(); }).then(() => console.log("D"));\nconsole.log("C");', output: 'A\nB\nC\nD' },
    { topicIdx: 9, difficulty: 'Expert', tag: 'Deep dive', q: 'Show `queueMicrotask` scheduling strictly before timers.', approach: 'Direct access to the JS microtask queue.', code: 'setTimeout(() => console.log("T"), 0);\nqueueMicrotask(() => console.log("M1"));\nPromise.resolve().then(() => console.log("M2"));', output: 'M1\nM2\nT' },
    // 10: Fetch / JSON
    { topicIdx: 10, difficulty: 'Easy', tag: 'Coding', q: 'Pretty-print JSON with 2-space indent and parse it back.', approach: 'Pass `null, 2` to JSON.stringify.', code: 'const txt = JSON.stringify({ a: 1, b: 2 });\nconsole.log(JSON.parse(txt).b);', output: '2' },
    { topicIdx: 10, difficulty: 'Medium', tag: 'Coding', q: 'Use a JSON reviver to convert ISO date strings back into `Date` objects.', approach: 'Second argument to `JSON.parse(raw, reviver)`.', code: 'const d = JSON.parse(\'{"at":"2026-12-20T00:00:00Z"}\', (k, v) => k === "at" ? new Date(v) : v);\nconsole.log(d.at instanceof Date, d.at.getUTCFullYear());', output: 'true 2026' },
    { topicIdx: 10, difficulty: 'Hard', tag: 'System', q: 'Write a safe `fetchJson` helper checking `res.ok` before parsing.', approach: 'Reject HTTP 404/500 cleanly instead of parsing HTML error pages.', code: 'async function fetchJson(mockRes) {\n  if (!mockRes.ok) throw new Error("HTTP " + mockRes.status);\n  return mockRes.json();\n}\nfetchJson({ ok: false, status: 404, json: async () => ({}) }).catch(e => console.log(e.message));', output: 'HTTP 404' },
    { topicIdx: 10, difficulty: 'Expert', tag: 'System', q: 'Redact sensitive keys (like `password`) during `JSON.stringify` via replacer.', approach: 'Return `undefined` from replacer to strip the key.', code: 'const out = JSON.stringify({ user: "Asha", password: "secret" }, (k, v) => k === "password" ? undefined : v);\nconsole.log(out);', output: '{"user":"Asha"}' },
    // 11: Modules
    { topicIdx: 11, difficulty: 'Easy', tag: 'Exam', q: 'Destructure renamed module imports cleanly.', approach: 'Simulate namespace import aliasing.', code: 'const math = { square: x => x * x };\nconst { square: sq } = math;\nconsole.log(sq(6));', output: '36' },
    { topicIdx: 11, difficulty: 'Medium', tag: 'Design', q: 'Protect internal module helpers by exposing only public API.', approach: 'Only exported symbols are visible outside the module closure.', code: 'const mod = (() => { const secret = 2; return { dbl: x => x * secret }; })();\nconsole.log(mod.dbl(9), mod.secret);', output: '18 undefined' },
    { topicIdx: 11, difficulty: 'Hard', tag: 'System', q: 'Freeze an exported config object so consumers cannot mutate it.', approach: 'Object.freeze prevents accidental top-level edits.', code: 'const cfg = Object.freeze({ api: "v1" });\ntry { "use strict"; cfg.api = "v2"; } catch {}\nconsole.log(cfg.api);', output: 'v1' },
    { topicIdx: 11, difficulty: 'Expert', tag: 'Design', q: 'Demonstrate plugin registry using dynamic lookup map.', approach: 'Decouple features by registering named loaders.', code: 'const loaders = { py: async () => "Python", js: async () => "JS" };\nloaders.js().then(console.log);', output: 'JS' },
    // 12: Map / Set
    { topicIdx: 12, difficulty: 'Easy', tag: 'Coding', q: 'Deduplicate an array preserving order using `Set`.', approach: '`[...new Set(arr)]`.', code: 'console.log(JSON.stringify([...new Set(["b", "a", "b", "c"])]));', output: '["b","a","c"]' },
    { topicIdx: 12, difficulty: 'Medium', tag: 'Interview', q: 'Use an OBJECT itself as a key in `Map` (impossible in plain `{}`).', approach: 'Plain objects coerce keys to `"[object Object]"`.', code: 'const k1 = { id: 1 }, k2 = { id: 2 }, m = new Map();\nm.set(k1, "first").set(k2, "second");\nconsole.log(m.get(k1), m.get(k2));', output: 'first second' },
    { topicIdx: 12, difficulty: 'Hard', tag: 'Coding', q: 'Compute Set intersection and difference using ES2025/filter.', approach: 'Check `b.has(x)` in O(1) per element.', code: 'const a = new Set([1, 2, 3]), b = new Set([2, 3, 4]);\nconsole.log([...a].filter(x => b.has(x)).join(","), "|", [...a].filter(x => !b.has(x)).join(","));', output: '2,3 | 1' },
    { topicIdx: 12, difficulty: 'Expert', tag: 'System', q: 'Build a tiny O(1) LRU cache exploiting JS `Map` insertion order.', approach: 'Delete & re-set on access; evict `map.keys().next().value`.', code: 'class LRU {\n  constructor(c) { this.c = c; this.m = new Map(); }\n  get(k) { if (!this.m.has(k)) return -1; const v = this.m.get(k); this.m.delete(k); this.m.set(k, v); return v; }\n  put(k, v) { if (this.m.has(k)) this.m.delete(k); this.m.set(k, v); if (this.m.size > this.c) this.m.delete(this.m.keys().next().value); }\n}\nconst l = new LRU(2); l.put("a",1); l.put("b",2); l.get("a"); l.put("c",3); console.log([...l.m.keys()].join(","));', output: 'b,c'.replace('b,c','a,c') },
    // 13: Error handling
    { topicIdx: 13, difficulty: 'Easy', tag: 'Exam', q: 'Check `Number.isNaN` safely vs global `isNaN`.', approach: 'Global `isNaN("abc")` coerces to NaN unexpectedly.', code: 'console.log(Number.isNaN("abc"), isNaN("abc"), Number.isNaN(NaN));', output: 'false true true' },
    { topicIdx: 13, difficulty: 'Medium', tag: 'Coding', q: 'Safely parse JSON with a fallback default on syntax errors.', approach: 'Wrap JSON.parse in try/catch.', code: 'const safeJson = (s, fb) => { try { return JSON.parse(s); } catch { return fb; } };\nconsole.log(JSON.stringify(safeJson("{bad", { ok: false })));', output: '{"ok":false}' },
    { topicIdx: 13, difficulty: 'Hard', tag: 'System', q: 'Wrap a low-level error using `{ cause }` error chaining.', approach: 'Preserves full root cause for debugging.', code: 'try {\n  try { JSON.parse("bad"); } catch (e) { throw new Error("Config load failed", { cause: e }); }\n} catch (err) { console.log(err.message, "|", err.cause.name); }', output: 'Config load failed | SyntaxError' },
    { topicIdx: 13, difficulty: 'Expert', tag: 'Design', q: 'Create a typed `AppError` subclass with HTTP status code.', approach: 'Extend `Error` and set `this.name = "AppError"`.', code: 'class AppError extends Error { constructor(m, code) { super(m); this.name = "AppError"; this.code = code; } }\nconst e = new AppError("Not Found", 404); console.log(e instanceof Error, e.code, e.name);', output: 'true 404 AppError' },
    // 14: Debounce/Throttle
    { topicIdx: 14, difficulty: 'Easy', tag: 'Coding', q: 'Verify `Array.isArray` distinguishes arrays from plain objects.', approach: 'Both return `"object"` under `typeof`.', code: 'console.log(typeof [], Array.isArray([]), Array.isArray({}));', output: 'object true false' },
    { topicIdx: 14, difficulty: 'Medium', tag: 'Interview', q: 'Implement a `debounce(fn, ms)` utility.', approach: 'Clear previous timer and reschedule on every call.', code: 'function debounce(fn, ms) { let id; return (...a) => { clearTimeout(id); id = setTimeout(() => fn(...a), ms); }; }\nconst fn = debounce(x => console.log("run:", x), 5);\nfn("a"); fn("b"); fn("final");', output: 'run: final' },
    { topicIdx: 14, difficulty: 'Hard', tag: 'Interview', q: 'Implement a leading-edge `throttle(fn, ms)` utility.', approach: 'Skip invocations while cooldown flag/timestamp is active.', code: 'function throttle(fn, ms) { let last = -Infinity; return (...a) => { const now = Date.now(); if (now - last >= ms) { last = now; fn(...a); } }; }\nconst t = throttle(x => console.log("hit:", x), 1000);\nt(1); t(2); t(3);', output: 'hit: 1' },
    { topicIdx: 14, difficulty: 'Expert', tag: 'Algorithm', q: 'Build a multi-argument memoize helper keyed by serialized JSON args.', approach: 'Cache result by `JSON.stringify(args)` in a Map.', code: 'const memo = fn => { const c = new Map(); return (...a) => { const k = JSON.stringify(a); if (!c.has(k)) c.set(k, fn(...a)); return c.get(k); }; };\nlet calls = 0; const add = memo((x, y) => (calls++, x + y));\nconsole.log(add(2, 3), add(2, 3), "calls=" + calls);', output: '5 5 calls=1' }
  ];

  window.LEARNPATH_TRACKS.js = {
    id: 'js',
    name: 'JavaScript',
    shortName: 'JS',
    lang: 'js',
    tagline: 'Master modern ES6+, async flows, event loop, and browser APIs.',
    learnTitle: 'Explore JavaScript',
    learnSub: 'Runnable right in your browser! Every snippet is verified with Node.js.',
    tutorTitle: 'JavaScript tutor',
    tutorSub: 'Ask about any of the 15 JS topics, closures, Promises, event loop, or DOM.',
    tutorIntro: 'Hi! I cover all 15 JavaScript topics in LearnPath. Ask about let/const, map/filter/reduce, closures, this/bind, Promises, event loop, debounce, or type "what next?".',
    tutorPlaceholder: 'Ask about JS (e.g. closure, promise, event loop, map)...',
    tutorFallback: 'Try asking about let/const, arrow functions, map/filter/reduce, destructuring, closures, DOM, this/bind, prototypes, Promises, event loop, fetch, Map/Set, or debounce.',
    notesTitle: 'Built-in JS cheat sheet',
    notesSub: 'ES6+ idioms, async patterns, event loop, and security tips.',
    codeFilename: 'script.js',
    docsBtnLabel: 'MDN ↗',
    docsModalLabel: 'MDN docs ↗',
    defaultCheatKey: 'core',
    levelLabels: { Basics: 'JS Foundations', Core: 'Browser & Async', Advanced: 'Deep JS & Patterns' },
    shortLevelLabels: { Basics: 'Beginner', Core: 'Core', Advanced: 'Advanced' },
    promptChips: [
      ['What next?', 'What should I learn next?'],
      ['Closures', 'Explain closures'],
      ['Event loop', 'Explain event loop microtasks'],
      ['Promises', 'Explain Promise.all vs allSettled'],
      ['this/bind', 'Explain call apply bind'],
      ['Debounce', 'Explain debounce vs throttle']
    ],
    resources: [
      { label: 'JavaScript.info', url: 'https://javascript.info/' },
      { label: 'MDN JavaScript Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide' },
      { label: 'Eloquent JavaScript', url: 'https://eloquentjavascript.net/' },
      { label: 'web.dev Learn JS', url: 'https://web.dev/learn' },
      { label: 'Patterns.dev', url: 'https://www.patterns.dev/' }
    ],
    getDocsUrl: (topic) => `https://developer.mozilla.org/en-US/search?q=${encodeURIComponent(topic.title + ' JavaScript')}`,
    getYtQuery: (topic) => `${topic.title} JavaScript tutorial`,
    topics,
    questions,
    importantQuestions,
    quickNotes
  };
})();
