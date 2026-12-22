window.LEARNPATH_TRACKS = window.LEARNPATH_TRACKS || {};

(function () {
  const topics = [
    {
      title: 'C++ basics & fast I/O',
      desc: 'Compile with g++, use iostream, namespaces, and fast competitive I/O.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: 'C++ compiles straight to native machine code for high speed and tight memory control. Competitive programmers disable sync with C stdio for faster input/output.',
      notes: [
        'Use `\\n` instead of `std::endl` in loops because `endl` flushes the buffer every line.',
        '`ios::sync_with_stdio(false); cin.tie(nullptr);` speeds up `cin`/`cout`.',
        'Compile with warnings: `g++ -std=c++17 -O2 -Wall main.cpp`.'
      ],
      code: '#include <iostream>\nusing namespace std;\nint main() {\n    cout << "Hello LearnPath C++!\\n";\n    return 0;\n}',
      output: 'Hello LearnPath C++!',
      tip: 'In large codebases avoid `using namespace std;` in headers to prevent name collisions.',
      keys: ['cpp', 'c++', 'cout', 'cin', 'endl', 'fast io']
    },
    {
      title: 'Types, auto & references',
      desc: 'Primitives, integer overflow, const correctness, and references vs pointers.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: 'C++ references (`int& r = x`) alias an existing object and cannot be null or rebound. Pointers (`int* p`) store addresses and can be null or reassigned.',
      notes: [
        'Use `long long` for values beyond ~2×10⁹ to prevent 32-bit `int` overflow.',
        'Pass large read-only objects as `const T&` to avoid expensive copies.',
        '`auto` infers types cleanly for iterators and structured bindings.'
      ],
      code: '#include <iostream>\nusing namespace std;\nvoid inc(int& x) { x += 10; }\nint main() { int a = 5; inc(a); cout << a << "\\n"; }',
      output: '15',
      tip: 'Always prefer references over raw pointers unless nullability or reseating is needed.',
      keys: ['reference', 'pointer', 'const', 'auto', 'long long']
    },
    {
      title: 'Functions, loops & strings',
      desc: 'Range-for loops, overloading, default args, and std::string.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: '`std::string` is mutable in C++, unlike Python or Java. Range-based `for (auto& ch : s)` traverses cleanly without index bugs.',
      notes: [
        'C++ strings support `push_back()`, `pop_back()`, and `s[i] = ...` in place.',
        'Use `const auto& x` in range-for loops when reading objects to skip copying.',
        'Use `std::getline(cin, line)` to read full lines including spaces.'
      ],
      code: '#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s = "cpp";\n    for (char& c : s) c = toupper(c);\n    cout << s << "\\n";\n}',
      output: 'CPP',
      tip: 'Prefer `s += "x"` or `s.push_back(\'x\')` instead of `s = s + "x"` inside loops.',
      keys: ['string', 'range for', 'getline', 'function', 'overload']
    },
    {
      title: 'Pointers & dynamic memory',
      desc: 'Stack vs heap, new/delete, RAII, and avoiding memory leaks.',
      level: 'Basics',
      difficulty: 'Medium',
      lesson: 'Stack memory frees automatically at scope exit. Heap memory (`new`/`delete`) lives until explicitly freed — which is why modern C++ wraps heap ownership in RAII and smart pointers.',
      notes: [
        'Never dereference a dangling or null pointer (`nullptr`).',
        'Pair `new[]` with `delete[]`, never plain `delete`.',
        'Prefer `std::vector` and smart pointers over raw `new`/`delete`.'
      ],
      code: '#include <iostream>\nusing namespace std;\nint main() {\n    int x = 42; int* p = &x; *p = 99;\n    cout << x << "\\n";\n}',
      output: '99',
      tip: 'Initialize every raw pointer to `nullptr` and compile with `-fsanitize=address` while debugging.',
      keys: ['pointer', 'heap', 'stack', 'new', 'delete', 'nullptr']
    },
    {
      title: 'STL vector & array',
      desc: 'Dynamic arrays, reserve(), push_back(), emplace_back(), and bounds.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: '`std::vector` is the default sequence container in C++ — contiguous like a raw array with automatic geometric resizing and O(1) amortized push_back.',
      notes: [
        '`v.reserve(n)` avoids repeated reallocations when size is known upfront.',
        '`v[i]` is unchecked (fast); `v.at(i)` throws `std::out_of_range`.',
        '`v.size()` returns unsigned `size_t` — be careful subtracting (`v.size() - 1` on empty!).'
      ],
      code: '#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> v = {1, 2, 3}; v.push_back(4);\n    cout << v.size() << " " << v.back() << "\\n";\n}',
      output: '4 4',
      tip: 'On an empty vector, `v.size() - 1` underflows to a huge positive integer!',
      keys: ['vector', 'reserve', 'push_back', 'emplace_back', 'stl']
    },
    {
      title: 'STL set, map & unordered',
      desc: 'Choose ordered O(log n) trees vs hash-based O(1) average lookup.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: '`map`/`set` use balanced BSTs (sorted keys, O(log n)). `unordered_map`/`unordered_set` use hash tables (average O(1), unsorted).',
      notes: [
        '`mp[key]` INSERTS a default 0 if key is absent — use `mp.count(key)` or `find()` to check.',
        '`multiset` allows duplicate sorted elements; `erase(it)` removes one copy vs `erase(val)` removes all.',
        'Custom hashes prevent anti-hash worst-case tests in contests.'
      ],
      code: '#include <iostream>\n#include <map>\nusing namespace std;\nint main() {\n    map<string, int> m; m["b"]++; m["a"] += 2;\n    for (auto& [k, v] : m) cout << k << ":" << v << " ";\n}',
      output: 'a:2 b:1 ',
      tip: 'C++17 structured bindings `for (auto& [k, v] : m)` make map loops crisp.',
      keys: ['map', 'set', 'unordered_map', 'unordered_set', 'multiset']
    },
    {
      title: 'STL stack, queue & priority_queue',
      desc: 'Container adapters for DFS, BFS, monotonic stacks, and heaps.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: 'Unlike Python’s min-heap `heapq`, C++ `std::priority_queue` is a **MAX-heap** by default. Pass `greater<T>` for a min-heap.',
      notes: [
        'Always check `!st.empty()` before calling `top()`/`front()`/`pop()`.',
        'Min-heap: `priority_queue<int, vector<int>, greater<int>> pq;`.',
        '`pop()` returns `void` — read `top()`/`front()` first, then `pop()`.'
      ],
      code: '#include <iostream>\n#include <queue>\nusing namespace std;\nint main() {\n    priority_queue<int> pq; pq.push(2); pq.push(9); pq.push(4);\n    cout << pq.top() << "\\n";\n}',
      output: '9',
      tip: 'Read `top()` before `pop()` because C++ `pop()` returns `void` for exception safety.',
      keys: ['stack', 'queue', 'priority_queue', 'heap', 'deque']
    },
    {
      title: 'STL algorithms & lambdas',
      desc: 'Use sort, binary_search, lower_bound, reverse, and custom lambdas.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: '`<algorithm>` pairs iterators (`begin()`, `end()`) with concise lambdas `[capture](params) { ... }` to replace repetitive loops cleanly.',
      notes: [
        '`lower_bound`: first element `>= x`; `upper_bound`: first element `> x`.',
        'Always pass strict weak ordering (`<`, NEVER `<=`) to `std::sort`.',
        'Use `sort` with `[&]` or `[=]` capture when custom state is needed.'
      ],
      code: '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    vector<int> v = {2, 4, 4, 7};\n    cout << (lower_bound(v.begin(), v.end(), 4) - v.begin()) << "\\n";\n}',
      output: '1',
      tip: 'Returning `true` for equal elements in a sort comparator causes undefined behavior!',
      keys: ['algorithm', 'sort', 'lower_bound', 'upper_bound', 'lambda']
    },
    {
      title: 'Classes, constructors & RAII',
      desc: 'Encapsulation, member initializer lists, destructors, and Rule of Five.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: 'RAII (Resource Acquisition Is Initialization) binds resource lifetime (memory, files, locks) to object scope: acquire in constructor, release deterministically in destructor.',
      notes: [
        'Use member initializer lists `: x(x)` — required for `const` and reference members.',
        'Destructors run automatically in reverse construction order at scope exit.',
        'Prefer Rule of Zero: rely on `vector`/`string`/`unique_ptr` so defaults work.'
      ],
      code: '#include <iostream>\nusing namespace std;\nstruct S { S(){cout<<"+";} ~S(){cout<<"-";} };\nint main() { { S a; } cout << "done\\n"; }',
      output: '+-done',
      tip: 'RAII is C++’s superpower for leak-free, exception-safe resource management.',
      keys: ['raii', 'class', 'destructor', 'constructor', 'rule of five']
    },
    {
      title: 'OOP, virtual & polymorphism',
      desc: 'Virtual functions, vtables, override, and virtual destructors.',
      level: 'Core',
      difficulty: 'Hard',
      lesson: 'In C++, methods are **non-virtual by default** (static dispatch). Mark base methods `virtual` to enable runtime polymorphism — and always give polymorphic bases a `virtual ~Base() = default;`.',
      notes: [
        'Without a `virtual` destructor, deleting a subclass via a `Base*` leaks derived members.',
        'Use `override` so the compiler verifies you matched the base signature.',
        'Avoid object slicing by passing polymorphic types by reference or pointer.'
      ],
      code: '#include <iostream>\nusing namespace std;\nstruct Base { virtual string f() const { return "B"; } virtual ~Base() = default; };\nstruct Der : Base { string f() const override { return "D"; } };\nint main() { Der d; Base& r = d; cout << r.f() << "\\n"; }',
      output: 'D',
      tip: 'Assigning `Base b = derived;` slices off the derived part — pass `Base&` instead.',
      keys: ['virtual', 'override', 'vtable', 'slicing', 'polymorphism']
    },
    {
      title: 'Templates & generic code',
      desc: 'Write zero-overhead generic functions, classes, and specialization.',
      level: 'Advanced',
      difficulty: 'Hard',
      lesson: 'Templates generate specialized machine code at compile time — zero runtime boxing or virtual-call overhead.',
      notes: [
        '`template <typename T>` works for both primitives and user classes.',
        'C++20 `concepts` constrain template parameters cleanly with readable errors.',
        'Templates usually live entirely in header files so the compiler can instantiate them.'
      ],
      code: '#include <iostream>\nusing namespace std;\ntemplate <typename T> T add(T a, T b) { return a + b; }\nint main() { cout << add(2, 3) << " " << add(1.5, 2.0) << "\\n"; }',
      output: '5 3.5',
      tip: 'Template errors get verbose — always read the FIRST error message from the top.',
      keys: ['template', 'typename', 'generic', 'concept', 'constexpr']
    },
    {
      title: 'Smart pointers',
      desc: 'Own heap memory safely with unique_ptr, shared_ptr, and weak_ptr.',
      level: 'Advanced',
      difficulty: 'Hard',
      lesson: 'Smart pointers apply RAII to heap allocations. `unique_ptr` gives exclusive single ownership with zero overhead; `shared_ptr` uses atomic reference counting.',
      notes: [
        'Use `make_unique<T>(...)` as your default smart pointer factory.',
        '`unique_ptr` cannot be copied — transfer ownership with `std::move()`.',
        'Break `shared_ptr` reference cycles using `weak_ptr`.'
      ],
      code: '#include <iostream>\n#include <memory>\nusing namespace std;\nint main() {\n    auto p = make_unique<int>(7);\n    auto q = move(p);\n    cout << (p == nullptr) << " " << *q << "\\n";\n}',
      output: '1 7',
      tip: 'Default to `unique_ptr` (90% of cases); only upgrade to `shared_ptr` for true shared ownership.',
      keys: ['unique_ptr', 'shared_ptr', 'weak_ptr', 'smart pointer', 'make_unique']
    },
    {
      title: 'Move semantics & rvalues',
      desc: 'Avoid deep copies using std::move, rvalue refs (T&&), and Rule of Five.',
      level: 'Advanced',
      difficulty: 'Hard',
      lesson: 'Move semantics steal internal pointers from temporary (rvalue) objects instead of duplicating buffers, turning expensive O(n) copies into O(1) pointer swaps.',
      notes: [
        '`std::move(x)` is just a cast to rvalue reference — it does NOT move bytes itself.',
        'Moved-from objects remain valid (safe to destroy/reassign), with unspecified contents.',
        'Mark move constructors `noexcept` so `std::vector` uses them when resizing!'
      ],
      code: '#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string a = "LearnPath";\n    string b = move(a);\n    cout << b << " empty=" << a.empty() << "\\n";\n}',
      output: 'LearnPath empty=1',
      tip: 'Never return `std::move(local)` — it disables Return Value Optimization (RVO)!',
      keys: ['move', 'rvalue', 'lvalue', 'noexcept', 'rvo']
    },
    {
      title: 'Bit manipulation & math',
      desc: 'Fast bit tricks, bitsets, __builtin_popcount, and modular arithmetic.',
      level: 'Advanced',
      difficulty: 'Medium',
      lesson: 'C++ excels at low-level bit manipulation for subsets, flags, Fenwick trees, and competitive programming math.',
      notes: [
        'Use `1LL << k` (not `1 << k`) when `k >= 31` to avoid signed shift overflow.',
        '`n & (n - 1)` clears the lowest set 1-bit.',
        '`__builtin_popcountll(x)` counts 1-bits in a 64-bit integer in ~1 CPU instruction.'
      ],
      code: '#include <iostream>\nusing namespace std;\nint main() {\n    int x = 13; // 1101\n    cout << __builtin_popcount(x) << " " << (x & (x - 1)) << "\\n";\n}',
      output: '3 12',
      tip: 'Always parenthesize bitwise ops (`(x & 1) == 0`) because `==` binds tighter than `&`.',
      keys: ['bit', 'popcount', 'xor', 'shift', 'bitset', 'mod']
    },
    {
      title: 'Modern C++ & concurrency',
      desc: 'structured bindings, optional, span, std::thread, and mutex.',
      level: 'Advanced',
      difficulty: 'Hard',
      lesson: 'Modern C++ (C++17/20) delivers expressive safety (`std::optional`, `std::variant`, `std::string_view`) alongside standard multithreading (`std::thread`, `std::mutex`, `lock_guard`).',
      notes: [
        '`std::lock_guard<std::mutex>` uses RAII so locks release automatically even on throws.',
        'Always call `join()` (or use C++20 `jthread`) before a `std::thread` destructs.',
        '`std::string_view` slices strings with zero heap allocation.'
      ],
      code: '#include <iostream>\n#include <optional>\nusing namespace std;\noptional<int> findPos(int x) { return x > 0 ? optional<int>(x) : nullopt; }\nint main() { cout << findPos(-1).value_or(99) << "\\n"; }',
      output: '99',
      tip: 'Never store a `string_view` pointing to a temporary `std::string` that gets destroyed.',
      keys: ['optional', 'string_view', 'mutex', 'thread', 'lock_guard', 'c++17']
    }
  ];

  const questions = [
    [0, 'Why prefer `\\n` over `std::endl` in competitive C++ loops?', ['endl is illegal', 'endl flushes the output buffer every time, slowing I/O', '\\n adds spaces', 'endl skips integers'], 1, 'Flushing on every line turns fast loops slow.', 'cout << x << "\\n";'],
    [0, 'Which flags speed up cin/cout dramatically?', ['ios::fast()', 'ios::sync_with_stdio(false); cin.tie(nullptr);', 'cin.speed(100)', 'using namespace fast'], 1, 'Unties C++ streams from C stdio and flushes.', 'Do not mix scanf/printf after disabling sync!'],
    [0, 'Which flag enables C++17 compilation in g++?', ['-c++=17', '-std=c++17', '-ver17', '-cpp17'], 1, '`-std=c++17` (or `-std=c++20`) selects the standard.', 'g++ -std=c++17 -O2 -Wall main.cpp'],
    [0, 'What header provides `std::cout` and `std::cin`?', ['<stdio.h>', '<iostream>', '<vector>', '<string>'], 1, '`<iostream>` defines standard input/output streams.', '#include <iostream>'],
    [1, 'Key difference between a reference (`T&`) and a pointer (`T*`)?', ['References can be null', 'References must bind to an object and cannot be reseated', 'Pointers cannot be null', 'No difference'], 1, 'References act as safe permanent aliases.', 'int& r = x; // cannot be nullptr'],
    [1, 'Why pass large structs as `const T&`?', ['To allow mutation', 'Avoids copying while guaranteeing read-only access', 'Moves them automatically', 'Heap allocates'], 1, 'Passing by const ref is O(1) and safe.', 'void print(const vector<int>& v)'],
    [1, 'What is the typical guaranteed minimum width of `long long`?', ['16 bits', '32 bits', '64 bits', '128 bits'], 2, '`long long` holds up to ~9.2×10¹⁸.', 'Use long long when sums exceed 2×10⁹.'],
    [1, 'What does `auto` do in C++11+?', ['Disables type checking', 'Infers the static type at compile time', 'Makes variable dynamic', 'Heap allocates'], 1, 'C++ stays 100% statically typed with `auto`.', 'auto it = m.begin();'],
    [2, 'Are `std::string` objects mutable in C++?', ['No', 'Yes — characters can be edited in-place', 'Only with const', 'Only empty'], 1, 'Unlike Python/Java, C++ strings are mutable byte arrays.', 's[0] = \'A\'; s.push_back(\'!\');'],
    [2, 'Which call reads a full line including spaces from cin?', ['cin >> s', 'getline(cin, s)', 'cin.readLine()', 'scanf("%s")'], 1, '`cin >> s` stops at whitespace; `getline` reads until newline.', 'getline(cin, line);'],
    [2, 'To modify elements inside a range-based for loop, use:', ['for (auto x : v)', 'for (auto& x : v)', 'for (const auto x : v)', 'for (in x : v)'], 1, 'Without `&`, `x` is only a local copy.', 'for (int& x : v) x *= 2;'],
    [2, 'What happens if you ignore `cin.ignore()` after `cin >> n` before `getline`?', ['Works fine', 'getline immediately reads the leftover empty newline', 'Crashes', 'Skips 2 lines'], 1, 'Flush the trailing `\\n` with `cin.ignore()` or `cin >> ws`.', 'cin >> n; getline(cin >> ws, line);'],
    [3, 'Which delete matches `int* p = new int[10];`?', ['delete p;', 'delete[] p;', 'free(p);', 'p = 0;'], 1, 'Array allocations MUST use `delete[]`.', 'Prefer vector<int>(10) instead of raw new[]!'],
    [3, 'Which literal represents a null pointer safely in modern C++?', ['NULL', '0', 'nullptr', 'None'], 2, '`nullptr` has distinct type `std::nullptr_t`, avoiding overload bugs.', 'int* p = nullptr;'],
    [3, 'What is a dangling pointer?', ['Pointer to nullptr', 'Pointer referring to memory that has already been freed/out-of-scope', 'Void pointer', 'Smart pointer'], 1, 'Dereferencing dangling pointers causes undefined behavior.', 'Never return the address of a local stack variable!'],
    [3, 'Which GCC/Clang flag catches buffer overflows and leaks at runtime?', ['-O3', '-fsanitize=address', '-std=c99', '-static'], 1, 'AddressSanitizer (ASan) catches UB/leaks immediately.', 'g++ -fsanitize=address -g main.cpp'],
    [4, 'Difference between `v[i]` and `v.at(i)` on std::vector?', ['Identical', 'v.at(i) performs bounds checking and throws on invalid index', 'v[i] is slower', 'v.at(i) resizes'], 1, 'v[i] skips bounds checks for max speed.', 'Use v.at(i) when index comes from untrusted input.'],
    [4, 'What does `v.reserve(1000)` change?', ['v.size() becomes 1000', 'Capacity becomes ≥1000 (size stays unchanged)', 'Fills with zeros', 'Sorts vector'], 1, '`reserve` preallocates memory; `resize` creates elements.', 'reserve() avoids repeated O(n) reallocations.'],
    [4, 'Trap of writing `for (int i = 0; i <= v.size() - 1; i++)` on an empty vector?', ['Runs 0 times', 'Unsigned size_t underflow wraps to ~1.8×10¹⁹!', 'Throws exception', 'Compiles out'], 1, 'Always write `i < v.size()` instead of `<= v.size() - 1`.', 'size_t(0) - 1 == SIZE_MAX!'],
    [4, 'Complexity of `push_back()` on std::vector?', ['O(n)', 'Amortized O(1)', 'O(log n)', 'O(n²)'], 1, 'Geometric capacity growth yields amortized O(1) appends.', 'Growth factor is typically 1.5x or 2x.'],
    [5, 'Time complexity of `std::map` lookup vs `std::unordered_map`?', ['Both O(1)', 'map: O(log n), unordered_map: average O(1)', 'map: O(1), unordered_map: O(log n)', 'Both O(n)'], 1, 'map uses a balanced BST; unordered_map uses a hash table.', 'map keeps keys sorted automatically.'],
    [5, 'What happens if you evaluate `if (mp["missing"] == 0)` on a map?', ['Throws', 'Inserts `"missing": 0` into the map as a side effect!', 'Returns false', 'Const safe'], 1, 'Use `mp.find("missing") != mp.end()` or `mp.count()` to check safely.', 'operator[] mutates the map when key is absent!'],
    [5, 'On a `multiset`, what does `ms.erase(val)` do vs `ms.erase(ms.find(val))`?', ['Same', 'erase(val) removes ALL copies; erase(iterator) removes ONE copy', 'erase(val) throws', 'erase(it) clears set'], 1, 'Pass an iterator when removing a single duplicate occurrence.', 'auto it = ms.find(x); if (it != ms.end()) ms.erase(it);'],
    [5, 'What does `auto& [k, v] = pair;` represent?', ['Macro', 'C++17 structured binding', 'Pointer cast', 'Copy'], 1, 'Unpacks pairs, tuples, and structs cleanly.', 'for (const auto& [k, v] : mp)'],
    [6, 'Is `std::priority_queue<int>` a min-heap or max-heap by default?', ['Min-heap', 'Max-heap', 'Sorted array', 'FIFO queue'], 1, 'Largest element is on `top()` by default.', 'Min-heap: priority_queue<int, vector<int>, greater<int>>'],
    [6, 'Why does `q.pop()` return `void` in C++ STL?', ['Mistake', 'Strong exception safety (separates reading top() from mutating)', 'Faster compile', 'Returns bool'], 1, 'Always read `top()`/`front()` before calling `pop()`.', 'int x = q.top(); q.pop();'],
    [6, 'Which container supports O(1) push/pop at BOTH front and back?', ['vector', 'deque', 'stack', 'set'], 1, '`std::deque` is ideal for monotonic sliding-window queues.', 'push_front, pop_front, push_back, pop_back = O(1)'],
    [6, 'What happens if you call `st.top()` on an empty stack?', ['Returns -1', 'Throws std::empty', 'Undefined behavior (likely segfault)', 'Returns 0'], 2, 'Always check `!st.empty()` first.', 'if (!st.empty()) { auto x = st.top(); }'],
    [7, 'What does `lower_bound(begin, end, x)` return?', ['Last element < x', 'Iterator to first element >= x', 'Iterator to first element > x', 'Boolean'], 1, '`upper_bound` gives first element `> x`.', 'Subtract v.begin() to get index!'],
    [7, 'What bug happens if a `std::sort` comparator returns `true` for equal items (`a <= b`)?', ['Stable sort', 'Violates strict weak ordering → undefined behavior/crash', 'Reverses order', 'Slower only'], 1, 'Comparators MUST return false when `a == b` (`a < b`).', 'return a.score < b.score; // never <='],
    [7, 'In a lambda `[&](int x) { return x + k; }`, what does `[&]` mean?', ['Ignore outer vars', 'Capture referenced outer variables by reference', 'Capture by copy', 'Static'], 1, '`[=]` captures by copy; `[&]` captures by reference.', 'Watch out for dangling refs if lambda outlives scope!'],
    [7, 'Time complexity of `std::sort` in C++?', ['O(n²)', 'O(n log n) guaranteed (Introsort)', 'O(n)', 'O(log n)'], 1, 'Introsort combines Quicksort, Heapsort, and Insertion sort.', 'Guaranteed O(n log n) worst-case!'],
    [8, 'When do destructors run for local stack objects?', ['When GC runs', 'Deterministically in reverse order when leaving scope', 'Only on program exit', 'Never'], 1, 'Deterministic destruction powers RAII.', '{ LockGuard g(mtx); } // unlocks right at `}`'],
    [8, 'Why use member initializer lists `Foo(int x) : x(x) {}`?', ['Required for const/ref members and avoids default-construct-then-assign', 'Faster runtime always', 'Only for structs', 'Required by C++'], 0, 'Directly initializes members in declaration order.', 'Members initialize in CLASS declaration order!'],
    [8, 'Default access specifier inside a `struct` vs a `class`?', ['Both private', 'struct: public, class: private', 'struct: private, class: public', 'Both public'], 1, 'That is the ONLY language difference between struct and class.', 'Use struct for plain data, class for invariants.'],
    [8, 'What does the Rule of Zero advise?', ['Write zero functions', 'Use RAII types (vector/string/unique_ptr) so compiler-generated defaults suffice', 'Use zero classes', 'Avoid constructors'], 1, 'Custom resource management is rarely needed in modern C++.', 'Only write Rule of Five when manually managing a raw resource.'],
    [9, 'Are C++ member functions virtual by default?', ['Yes like Java', 'No — static dispatch unless marked `virtual`', 'Only private ones', 'Only destructors'], 1, 'Zero-cost abstraction: pay for vtable dispatch only when requested.', 'virtual void draw() const;'],
    [9, 'Why declare `virtual ~Base() = default;` on polymorphic base classes?', ['Speed', 'Deleting a Derived via Base* otherwise skips Derived destructor (UB/leak)', 'Required for structs', 'Prevents copies'], 1, 'Always make base destructors virtual when deleting through Base*.', 'delete basePtr; needs virtual ~Base()'],
    [9, 'What is "object slicing"?', ['Pointer math', 'Assigning a Derived object by value to a Base drops derived members', 'Deleting array', 'Stack overflow'], 1, 'Pass polymorphic objects by `Base&` or `unique_ptr<Base>`.', 'Base b = derived; // SLICED!'],
    [9, 'What does the `override` keyword catch?', ['Memory leaks', 'Signature mismatches where a derived method fails to override base', 'Null pointers', 'Race conditions'], 1, 'Catches missing `const` or wrong parameter type immediately.', 'void f() const override;'],
    [10, 'When are C++ templates instantiated?', ['At runtime', 'At compile time', 'By the OS loader', 'During GC'], 1, 'Compile-time generation gives zero runtime overhead.', 'sort(vec) generates specialized code per type.'],
    [10, 'Why are template definitions usually placed in `.h` header files?', ['Style only', 'The compiler needs the full definition to instantiate for each type', 'Linker forbids .h', 'Faster runtime'], 1, 'Putting templates in `.cpp` causes unresolved linker errors.', 'Header-only templates are standard across STL.'],
    [10, 'What C++20 feature constrains template type requirements cleanly?', ['Interfaces', 'Concepts (`requires`)', 'Macros', 'Virtual bases'], 1, 'Concepts replace cryptic SFINAE errors with clear messages.', 'template <std::integral T>'],
    [10, 'Difference between `typename` and `class` in `template <typename T>`?', ['No difference for type params', 'class forbids primitives', 'typename forbids classes', 'Runtime diff'], 0, 'They are interchangeable in template type parameter lists.', 'Prefer `typename` for clarity.'],
    [11, 'Can `std::unique_ptr` be copied?', ['Yes', 'No — move-only via std::move()', 'Only with const', 'Only ints'], 1, 'Guarantees a single clear owner for heap memory.', 'auto q = std::move(p);'],
    [11, 'Which smart pointer breaks circular reference leaks between two `shared_ptr`s?', ['unique_ptr', 'weak_ptr', 'auto_ptr', 'raw*'], 1, '`weak_ptr` observes without incrementing the strong ref count.', 'Use lock() on weak_ptr to access safely.'],
    [11, 'Why prefer `std::make_unique<T>(args)` over `unique_ptr<T>(new T(args))`?', ['Cleaner, exception-safe, avoids raw `new`', 'Uses stack', 'Slower', 'Creates shared_ptr'], 0, 'Consistent with zero raw new/delete style.', 'auto p = make_unique<Node>(5);'],
    [11, 'What is the overhead of `unique_ptr` vs a raw pointer?', ['2x memory', 'Zero overhead in size/speed (with default deleter)', '10x slower', 'Atomic lock'], 1, 'Compiles to the exact same machine code as raw pointer.', 'unique_ptr is free safety!'],
    [12, 'What does `std::move(x)` actually do?', ['Copies memory', 'Casts x to an rvalue reference (enabling a move)', 'Deletes x', 'Allocates heap'], 1, 'The actual move happens inside the move constructor/assignment.', 'No bytes move at the call to std::move itself.'],
    [12, 'Why mark move constructors `noexcept`?', ['Faster printing', 'std::vector only uses move during resize if it is noexcept', 'Required syntax', 'Stops copies'], 1, 'Otherwise vector falls back to copying for strong exception safety.', 'MyClass(MyClass&& other) noexcept'],
    [12, 'Why should you NOT write `return std::move(local);`?', ['Compile error', 'Prevents Return Value Optimization (copy elision)', 'Leaks memory', 'Always crashes'], 1, 'Just write `return local;` and let the compiler elide completely.', 'RVO constructs directly in the caller’s slot.'],
    [12, 'After moving from `std::string a`, what is guaranteed about `a`?', ['Must be empty always', 'Valid but unspecified state (safe to destroy/reassign)', 'Segfaults on destroy', 'Null pointer'], 1, 'Do not read its old value; safe to reassign or let destruct.', 'a = "fresh"; is always safe.'],
    [13, 'Why use `1LL << k` instead of `1 << k` for `k = 40`?', ['1 is signed 32-bit int → shift overflow/UB', 'Faster', 'Syntax error', 'Smaller'], 0, '`1LL` is 64-bit `long long`.', '1LL << 40 == 1099511627776'],
    [13, 'What does `n & (n - 1)` do to a positive integer?', ['Doubles it', 'Clears the lowest set 1-bit', 'Sets all bits', 'Reverses bits'], 1, 'Returns 0 iff `n` is a power of two.', 'Kernighan’s popcount loop uses n &= (n - 1).'],
    [13, 'Which GCC built-in counts 1-bits in an int?', ['__count()', '__builtin_popcount(x)', 'bits(x)', 'std::bits'], 1, 'Use `__builtin_popcountll` for `long long` (or C++20 `std::popcount`).', 'popcount(13) == 3 (1101)'],
    [13, 'Operator precedence trap in `if (x & 1 == 0)`?', ['== binds tighter than & → write `((x & 1) == 0)`', 'No trap', 'Works in C++20', 'Syntax error'], 0, 'Evaluates `x & (1 == 0)` which is always 0!', 'Always wrap bitwise checks in parentheses.'],
    [14, 'Why wrap `std::mutex` in `std::lock_guard`?', ['Faster', 'RAII releases the lock automatically on return or exception', 'Skips locking', 'Spawns thread'], 1, 'Prevents permanent deadlocks from forgotten `unlock()`.', 'lock_guard<mutex> lg(mtx);'],
    [14, 'What happens if a joinable `std::thread` destructs without `join()` or `detach()`?', ['Auto-joins', 'Calls std::terminate() and crashes', 'Sleeps', 'Ignores'], 1, 'Always join threads (or use C++20 `std::jthread`).', 't.join();'],
    [14, 'Benefit of `std::string_view`?', ['Mutable copy', 'Zero-copy non-owning slice view of text', 'Regex engine', 'UTF-8 validator'], 1, 'Be careful it never outlives the underlying buffer!', 'substr() on string_view is O(1).'],
    [14, 'What does `std::optional<T>` prevent?', ['Memory leaks', 'Magic sentinel values like -1 or null raw pointers', 'Slow sorts', 'Overflow'], 1, 'Explicitly encodes presence/absence in the type system.', 'opt.value_or(default)']
  ];

  const quickNotes = {
    basics: {
      label: 'Basics & IO',
      topicIdx: 0,
      items: [
        ['Fast I/O', '<code>ios::sync_with_stdio(false); cin.tie(nullptr);</code> + use <code>"\\n"</code>.'],
        ['Overflow', 'Use <code>long long</code> and <code>1LL &lt;&lt; k</code> beyond 32-bit int range.'],
        ['Pass style', 'Read-only large args: <code>const T&amp;</code> (no copy).'],
        ['Safe flags', '<code>g++ -std=c++17 -O2 -Wall -fsanitize=address</code>.']
      ]
    },
    stl: {
      label: 'STL',
      topicIdx: 5,
      items: [
        ['vector', '<code>reserve()</code> avoids realloc; beware <code>size() - 1</code> on empty.'],
        ['map vs hash', '<code>map</code> = O(log n) sorted · <code>unordered_map</code> = O(1) avg.'],
        ['Heaps', '<code>priority_queue</code> is MAX-heap; pass <code>greater&lt;int&gt;</code> for min.'],
        ['Bounds', '<code>lower_bound</code> = first <code>&gt;= x</code>; <code>upper_bound</code> = first <code>&gt; x</code>.']
      ]
    },
    oop: {
      label: 'OOP & RAII',
      topicIdx: 9,
      items: [
        ['RAII', 'Acquire in constructor, release in destructor automatically.'],
        ['virtual', 'Methods default to static dispatch; add <code>virtual</code> + <code>override</code>.'],
        ['Base dtor', 'Always write <code>virtual ~Base() = default;</code>.'],
        ['Slicing', 'Pass polymorphic objects by <code>Base&amp;</code>, not value.']
      ]
    },
    memory: {
      label: 'Memory',
      topicIdx: 11,
      items: [
        ['unique_ptr', 'Default single owner, zero overhead, move-only.'],
        ['weak_ptr', 'Breaks cyclic <code>shared_ptr</code> leaks.'],
        ['std::move', 'Cast to rvalue ref; mark move ctors <code>noexcept</code>.'],
        ['RVO', 'Write <code>return local;</code> (never <code>return move(local);</code>).']
      ]
    },
    bits: {
      label: 'Bits & Modern',
      topicIdx: 13,
      items: [
        ['Bit tricks', '<code>n &amp; (n-1)</code> clears lowest 1-bit; always wrap <code>(x &amp; 1) == 0</code>.'],
        ['popcount', '<code>__builtin_popcountll(x)</code> counts set bits in O(1).'],
        ['Modern types', '<code>std::optional</code> · <code>std::string_view</code> · structured bindings.'],
        ['Mutex RAII', 'Use <code>lock_guard</code> and always <code>join()</code> threads.']
      ]
    }
  };

  const importantQuestions = [
    // 0: Basics
    { topicIdx: 0, difficulty: 'Easy', tag: 'Exam', q: 'Read/print two values using fast I/O style and `\\n`.', approach: 'Turn off sync_with_stdio and untie cin.', code: '#include <iostream>\nusing namespace std;\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int a = 3, b = 4; cout << a + b << "\\n";\n}', output: '7' },
    { topicIdx: 0, difficulty: 'Medium', tag: 'Coding', q: 'Compute 1e9 * 1e9 safely without 32-bit int overflow.', approach: 'Cast at least one operand to long long (1LL).', code: '#include <iostream>\nusing namespace std;\nint main() {\n    int a = 1000000000;\n    long long sq = 1LL * a * a;\n    cout << sq << "\\n";\n}', output: '1000000000000000000' },
    { topicIdx: 0, difficulty: 'Hard', tag: 'Coding', q: 'Print fixed decimal precision using `<iomanip>`.', approach: 'Apply `fixed << setprecision(3)`.', code: '#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main() { cout << fixed << setprecision(3) << 1.0 / 3.0 << "\\n"; }', output: '0.333' },
    { topicIdx: 0, difficulty: 'Expert', tag: 'Deep dive', q: 'Evaluate a factorial at compile time using `constexpr`.', approach: 'constexpr guarantees compile-time evaluation when arguments are constant.', code: '#include <iostream>\nusing namespace std;\nconstexpr long long fact(int n) { return n <= 1 ? 1 : n * fact(n - 1); }\nint main() { constexpr long long f = fact(6); cout << f << "\\n"; }', output: '720' },
    // 1: Types & refs
    { topicIdx: 1, difficulty: 'Easy', tag: 'Coding', q: 'Swap two ints using a C++ reference function.', approach: 'Accept `(int& a, int& b)` so changes reflect in caller.', code: '#include <iostream>\nusing namespace std;\nvoid mySwap(int& a, int& b) { int t = a; a = b; b = t; }\nint main() { int x = 2, y = 7; mySwap(x, y); cout << x << " " << y << "\\n"; }', output: '7 2' },
    { topicIdx: 1, difficulty: 'Medium', tag: 'Exam', q: 'Demonstrate `const` reference accepting a temporary rvalue.', approach: 'A `const T&` extends the lifetime of a temporary safely.', code: '#include <iostream>\nusing namespace std;\nint dbl(const int& x) { return x * 2; }\nint main() { cout << dbl(21) << "\\n"; }', output: '42' },
    { topicIdx: 1, difficulty: 'Hard', tag: 'Interview', q: 'Return multiple values cleanly via structured bindings and `std::pair`.', approach: 'Unpack with `auto [lo, hi] = minmax(...)`.', code: '#include <iostream>\n#include <utility>\nusing namespace std;\npair<int,int> bounds(int a, int b) { return {min(a,b), max(a,b)}; }\nint main() { auto [lo, hi] = bounds(9, 3); cout << lo << "," << hi << "\\n"; }', output: '3,9' },
    { topicIdx: 1, difficulty: 'Expert', tag: 'Deep dive', q: 'Demonstrate safe narrowing prevention with brace initialization `{}`.', approach: 'Uniform brace init `{}` avoids silent truncation bugs and most-vexing-parse.', code: '#include <iostream>\nusing namespace std;\nint main() { int x{42}; double d{3.5}; cout << x << " " << d << "\\n"; }', output: '42 3.5' },
    // 2: Strings & funcs
    { topicIdx: 2, difficulty: 'Easy', tag: 'Coding', q: 'Reverse a `std::string` in place using `<algorithm>`.', approach: 'Call reverse(s.begin(), s.end()).', code: '#include <iostream>\n#include <algorithm>\nusing namespace std;\nint main() { string s = "abcd"; reverse(s.begin(), s.end()); cout << s << "\\n"; }', output: 'dcba' },
    { topicIdx: 2, difficulty: 'Medium', tag: 'Coding', q: 'Check palindrome ignoring spaces with two pointers.', approach: 'Advance l/r past spaces comparing tolower chars.', code: '#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s = "nurses run"; int l = 0, r = s.size() - 1; bool ok = true;\n    while (l < r) {\n        while (s[l] == \' \') l++; while (s[r] == \' \') r--;\n        if (s[l++] != s[r--]) { ok = false; break; }\n    }\n    cout << ok << "\\n";\n}', output: '1' },
    { topicIdx: 2, difficulty: 'Hard', tag: 'Interview', q: 'Split a space-separated string into tokens using `istringstream`.', approach: 'Stream tokens with `while (ss >> tok)`.', code: '#include <iostream>\n#include <sstream>\nusing namespace std;\nint main() {\n    istringstream ss("one two three"); string w; int c = 0;\n    while (ss >> w) c++; cout << c << "\\n";\n}', output: '3' },
    { topicIdx: 2, difficulty: 'Expert', tag: 'Optimization', q: 'Build a long string without quadratic copying using `reserve()`.', approach: 'Preallocate buffer capacity once and append with `+=`.', code: '#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string out; out.reserve(10);\n    for (int i = 0; i < 4; i++) out.push_back(\'a\' + i);\n    cout << out << "\\n";\n}', output: 'abcd' },
    // 3: Pointers
    { topicIdx: 3, difficulty: 'Easy', tag: 'Exam', q: 'Walk an array using pointer arithmetic.', approach: 'Increment `int* p` to advance by `sizeof(int)` bytes each step.', code: '#include <iostream>\nusing namespace std;\nint main() {\n    int a[] = {10, 20, 30}; int* p = a;\n    cout << *(p + 2) << "\\n";\n}', output: '30' },
    { topicIdx: 3, difficulty: 'Medium', tag: 'Coding', q: 'Show `const int*` (pointer to const) vs `int* const` (const pointer).', approach: 'Read declarations right-to-left around `*`.', code: '#include <iostream>\nusing namespace std;\nint main() {\n    int a = 1, b = 2;\n    const int* p = &a; p = &b;\n    int* const q = &a; *q = 9;\n    cout << *p << " " << a << "\\n";\n}', output: '2 9' },
    { topicIdx: 3, difficulty: 'Hard', tag: 'Interview', q: 'Swap two pointers via pointer-to-pointer (`int**`).', approach: 'Pass `&p1, &p2` so the caller’s pointers swap targets.', code: '#include <iostream>\nusing namespace std;\nvoid pswap(int** a, int** b) { int* t = *a; *a = *b; *b = t; }\nint main() { int x=1, y=2, *px=&x, *py=&y; pswap(&px,&py); cout<<*px<<" "<<*py<<"\\n"; }', output: '2 1' },
    { topicIdx: 3, difficulty: 'Expert', tag: 'System', q: 'Demonstrate function pointers for callback dispatch.', approach: 'Pass `int (*op)(int,int)` to execute dynamic behavior.', code: '#include <iostream>\nusing namespace std;\nint mul(int a, int b) { return a * b; }\nint run(int a, int b, int (*op)(int,int)) { return op(a, b); }\nint main() { cout << run(6, 7, mul) << "\\n"; }', output: '42' },
    // 4: Vector
    { topicIdx: 4, difficulty: 'Easy', tag: 'Coding', q: 'Sum a vector using `std::accumulate`.', approach: 'Pass `0LL` as initial value to prevent 32-bit overflow.', code: '#include <iostream>\n#include <vector>\n#include <numeric>\nusing namespace std;\nint main() { vector<int> v={2,4,6,8}; cout << accumulate(v.begin(), v.end(), 0LL) << "\\n"; }', output: '20' },
    { topicIdx: 4, difficulty: 'Medium', tag: 'Interview', q: 'Remove duplicate values from a vector using sort + unique + erase.', approach: 'Erase-remove idiom compacts unique items to front and shrinks size.', code: '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    vector<int> v={3,1,3,2,1}; sort(v.begin(), v.end());\n    v.erase(unique(v.begin(), v.end()), v.end());\n    for (int x : v) cout << x << " ";\n}', output: '1 2 3 ' },
    { topicIdx: 4, difficulty: 'Hard', tag: 'Coding', q: 'Initialize a 2D DP matrix `n × m` filled with `-1`.', approach: 'vector<vector<int>> dp(n, vector<int>(m, -1)).', code: '#include <iostream>\n#include <vector>\nusing namespace std;\nint main() { vector<vector<int>> dp(3, vector<int>(4, -1)); cout << dp.size() << "x" << dp[0].size() << ":" << dp[2][3] << "\\n"; }', output: '3x4:-1' },
    { topicIdx: 4, difficulty: 'Expert', tag: 'Optimization', q: 'Demonstrate `reserve()` keeping vector capacity stable across pushes.', approach: 'Reallocation count stays 0 when size <= reserved capacity.', code: '#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> v; v.reserve(10); const int* p0 = v.data();\n    for (int i = 0; i < 10; i++) v.push_back(i);\n    cout << (v.data() == p0) << "\\n";\n}', output: '1' },
    // 5: Set / Map
    { topicIdx: 5, difficulty: 'Easy', tag: 'Coding', q: 'Count distinct numbers using `std::unordered_set`.', approach: 'Construct set directly from vector iterators.', code: '#include <iostream>\n#include <vector>\n#include <unordered_set>\nusing namespace std;\nint main() { vector<int> v={1,2,2,3,1}; cout << unordered_set<int>(v.begin(), v.end()).size() << "\\n"; }', output: '3' },
    { topicIdx: 5, difficulty: 'Medium', tag: 'Interview', q: 'Remove exactly ONE copy of a duplicate value from `std::multiset`.', approach: 'Pass iterator returned by `find()` into `erase()`.', code: '#include <iostream>\n#include <set>\nusing namespace std;\nint main() {\n    multiset<int> ms={5,5,5,8}; ms.erase(ms.find(5));\n    cout << ms.count(5) << " " << ms.size() << "\\n";\n}', output: '2 3' },
    { topicIdx: 5, difficulty: 'Hard', tag: 'Interview', q: 'Find the smallest element `>= x` in a dynamic set using `ms.lower_bound()`.', approach: 'Member `lower_bound` is O(log n), unlike free `std::lower_bound` on trees!', code: '#include <iostream>\n#include <set>\nusing namespace std;\nint main() { set<int> s={10,20,30}; auto it = s.lower_bound(15); cout << *it << "\\n"; }', output: '20' },
    { topicIdx: 5, difficulty: 'Expert', tag: 'Optimization', q: 'Use a custom functor comparator to order a `std::set` descending.', approach: 'Pass `greater<int>` as template parameter.', code: '#include <iostream>\n#include <set>\nusing namespace std;\nint main() { set<int, greater<int>> s={2,9,4}; cout << *s.begin() << "\\n"; }', output: '9' },
    // 6: Stack / Queue / PQ
    { topicIdx: 6, difficulty: 'Easy', tag: 'Coding', q: 'Create a min-heap priority queue and pop the smallest value.', approach: 'Use `priority_queue<int, vector<int>, greater<int>>`.', code: '#include <iostream>\n#include <queue>\nusing namespace std;\nint main() {\n    priority_queue<int, vector<int>, greater<int>> pq;\n    pq.push(9); pq.push(2); pq.push(5); cout << pq.top() << "\\n";\n}', output: '2' },
    { topicIdx: 6, difficulty: 'Medium', tag: 'Interview', q: 'Compute Next Greater Element for each array entry using a monotonic stack.', approach: 'Pop indices with smaller values whenever current element beats them.', code: '#include <iostream>\n#include <vector>\n#include <stack>\nusing namespace std;\nint main() {\n    vector<int> a={2,1,5}, res(3,-1); stack<int> st;\n    for (int i=0; i<3; i++) { while(!st.empty() && a[i]>a[st.top()]) { res[st.top()]=a[i]; st.pop(); } st.push(i); }\n    for (int x : res) cout << x << " ";\n}', output: '5 5 -1 ' },
    { topicIdx: 6, difficulty: 'Hard', tag: 'Algorithm', q: 'Sliding window maximum using a monotonic `std::deque`.', approach: 'Drop out-of-window front indices and smaller back indices for O(n).', code: '#include <iostream>\n#include <vector>\n#include <deque>\nusing namespace std;\nint main() {\n    vector<int> a={1,3,-1,-3,5}; int k=3; deque<int> dq;\n    for (int i=0; i<5; i++) {\n        if (!dq.empty() && dq.front()<=i-k) dq.pop_front();\n        while (!dq.empty() && a[dq.back()]<=a[i]) dq.pop_back();\n        dq.push_back(i);\n        if (i>=k-1) cout << a[dq.front()] << " ";\n    }\n}', output: '3 3 5 ' },
    { topicIdx: 6, difficulty: 'Expert', tag: 'Algorithm', q: 'Merge k sorted pairs using a min-heap of `pair<int,int>`.', approach: 'Default pair comparison orders lexicographically by `.first` then `.second`.', code: '#include <iostream>\n#include <queue>\nusing namespace std;\nint main() {\n    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;\n    pq.push({3,1}); pq.push({1,9}); pq.push({1,2});\n    cout << pq.top().first << "," << pq.top().second << "\\n";\n}', output: '1,2' },
    // 7: Algorithms
    { topicIdx: 7, difficulty: 'Easy', tag: 'Coding', q: 'Count occurrences of target `x` in a sorted array in O(log n).', approach: 'Subtract `upper_bound - lower_bound`.', code: '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    vector<int> v={1,2,2,2,5};\n    cout << (upper_bound(v.begin(),v.end(),2)-lower_bound(v.begin(),v.end(),2)) << "\\n";\n}', output: '3' },
    { topicIdx: 7, difficulty: 'Medium', tag: 'Interview', q: 'Sort intervals by end time ascending using a lambda comparator.', approach: 'Compare `a.second < b.second` strictly.', code: '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    vector<pair<int,int>> iv={{1,9},{2,4},{5,6}};\n    sort(iv.begin(), iv.end(), [](auto& a, auto& b){ return a.second < b.second; });\n    cout << iv[0].first << "," << iv[0].second << "\\n";\n}', output: '2,4' },
    { topicIdx: 7, difficulty: 'Hard', tag: 'Algorithm', q: 'Use `std::next_permutation` to step through lexicographic permutations.', approach: 'Start sorted and call next_permutation().', code: '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    vector<int> v={1,2,3}; int cnt=0;\n    do { cnt++; } while (next_permutation(v.begin(), v.end()));\n    cout << cnt << "\\n";\n}', output: '6' },
    { topicIdx: 7, difficulty: 'Expert', tag: 'Optimization', q: 'Find k-th smallest element in O(n) average using `std::nth_element`.', approach: 'nth_element partitions faster than full O(n log n) sorting.', code: '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    vector<int> v={9,2,7,4,1};\n    nth_element(v.begin(), v.begin()+2, v.end());\n    cout << v[2] << "\\n";\n}', output: '4' },
    // 8: RAII
    { topicIdx: 8, difficulty: 'Easy', tag: 'Exam', q: 'Initialize const and data fields via a constructor initializer list.', approach: 'Assign const fields after `:` before `{}`.', code: '#include <iostream>\nusing namespace std;\nstruct Item { const int id; Item(int i) : id(i) {} };\nint main() { Item it(7); cout << it.id << "\\n"; }', output: '7' },
    { topicIdx: 8, difficulty: 'Medium', tag: 'Design', q: 'Demonstrate reverse destruction order of stack-allocated RAII objects.', approach: 'LIFO unwinding guarantees dependent objects die safely.', code: '#include <iostream>\nusing namespace std;\nstruct T { char c; T(char x):c(x){cout<<"+"<<c;} ~T(){cout<<"-"<<c;} };\nint main() { T a(\'A\'), b(\'B\'); }', output: '+A+B-B-A' },
    { topicIdx: 8, difficulty: 'Hard', tag: 'Design', q: 'Overload `operator+` on a Vec2 struct.', approach: 'Return a new Vec2 by value from a const member function.', code: '#include <iostream>\nusing namespace std;\nstruct V { int x, y; V operator+(const V& o) const { return {x+o.x, y+o.y}; } };\nint main() { V c = V{1,2} + V{3,4}; cout << c.x << "," << c.y << "\\n"; }', output: '4,6' },
    { topicIdx: 8, difficulty: 'Expert', tag: 'Deep dive', q: 'Prevent implicit single-arg conversions using `explicit`.', approach: 'Marking constructor `explicit` stops accidental `foo(5)` converting to `Box`.', code: '#include <iostream>\nusing namespace std;\nstruct Box { int n; explicit Box(int x) : n(x) {} };\nint main() { Box b{5}; cout << b.n << "\\n"; }', output: '5' },
    // 9: Virtual
    { topicIdx: 9, difficulty: 'Easy', tag: 'Exam', q: 'Define a pure virtual interface method `= 0` and override it.', approach: 'Classes with pure virtual methods are abstract.', code: '#include <iostream>\nusing namespace std;\nstruct S { virtual int area() const = 0; virtual ~S() = default; };\nstruct Sq : S { int s; Sq(int x):s(x){} int area() const override { return s*s; } };\nint main() { Sq q(5); S& r = q; cout << r.area() << "\\n"; }', output: '25' },
    { topicIdx: 9, difficulty: 'Medium', tag: 'Interview', q: 'Contrast non-virtual (static) vs virtual (dynamic) dispatch.', approach: 'Only the virtual method resolves to Derived through Base&.', code: '#include <iostream>\nusing namespace std;\nstruct B { int a(){return 1;} virtual int b(){return 1;} virtual ~B()=default; };\nstruct D : B { int a(){return 2;} int b() override {return 2;} };\nint main() { D d; B& r=d; cout << r.a() << r.b() << "\\n"; }', output: '12' },
    { topicIdx: 9, difficulty: 'Hard', tag: 'Interview', q: 'Resolve diamond inheritance cleanly with `virtual public Base`.', approach: 'Virtual inheritance keeps only ONE shared Base subobject.', code: '#include <iostream>\nusing namespace std;\nstruct A { int x = 1; };\nstruct B : virtual A {}; struct C : virtual A {};\nstruct D : B, C {};\nint main() { D d; d.x = 7; cout << d.B::x << d.C::x << "\\n"; }', output: '77' },
    { topicIdx: 9, difficulty: 'Expert', tag: 'System', q: 'Verify CRTP (Curiously Recurring Template Pattern) static polymorphism.', approach: 'Base casts `this` to `Derived*` at compile time — zero vtable cost!', code: '#include <iostream>\nusing namespace std;\ntemplate <typename D> struct Base { int run() { return static_cast<D*>(this)->impl(); } };\nstruct Fast : Base<Fast> { int impl() { return 99; } };\nint main() { Fast f; cout << f.run() << "\\n"; }', output: '99' },
    // 10: Templates
    { topicIdx: 10, difficulty: 'Easy', tag: 'Coding', q: 'Write a generic `clampVal<T>` template function.', approach: 'Compare using `<` and `>` across any ordered type.', code: '#include <iostream>\nusing namespace std;\ntemplate <typename T> T clampV(T v, T lo, T hi) { return v < lo ? lo : (v > hi ? hi : v); }\nint main() { cout << clampV(15, 0, 10) << " " << clampV(2.5, 3.0, 5.0) << "\\n"; }', output: '10 3' },
    { topicIdx: 10, difficulty: 'Medium', tag: 'Design', q: 'Build a fixed-size templated compile-time Stack<T, N>.', approach: 'Non-type template parameter `int N` allocates directly on the stack.', code: '#include <iostream>\nusing namespace std;\ntemplate <typename T, int N> struct Fix { T d[N]; int sz=0; void push(T v){d[sz++]=v;} T top(){return d[sz-1];} };\nint main() { Fix<int,4> s; s.push(3); s.push(8); cout << s.top() << "\\n"; }', output: '8' },
    { topicIdx: 10, difficulty: 'Hard', tag: 'Deep dive', q: 'Write a variadic fold-expression sum function (C++17).', approach: '`(args + ...)` folds any number of arguments at compile time.', code: '#include <iostream>\nusing namespace std;\ntemplate <typename... Ts> auto sumAll(Ts... args) { return (args + ...); }\nint main() { cout << sumAll(1, 2, 3, 4.5) << "\\n"; }', output: '10.5' },
    { topicIdx: 10, difficulty: 'Expert', tag: 'Deep dive', q: 'Show template specialization for `const char*` equality.', approach: 'Full specialization customizes behavior for one specific type.', code: '#include <iostream>\n#include <cstring>\nusing namespace std;\ntemplate <typename T> bool eq(T a, T b) { return a == b; }\ntemplate <> bool eq<const char*>(const char* a, const char* b) { return strcmp(a, b) == 0; }\nint main() { cout << eq("hi", "hi") << " " << eq(3, 3) << "\\n"; }', output: '1 1' },
    // 11: Smart pointers
    { topicIdx: 11, difficulty: 'Easy', tag: 'Coding', q: 'Allocate an object with `make_unique` and access its field.', approach: 'Zero manual `delete` needed.', code: '#include <iostream>\n#include <memory>\nusing namespace std;\nstruct N { int v; N(int x):v(x){} };\nint main() { auto p = make_unique<N>(12); cout << p->v << "\\n"; }', output: '12' },
    { topicIdx: 11, difficulty: 'Medium', tag: 'Interview', q: 'Track `shared_ptr::use_count()` as copies enter and exit scope.', approach: 'Count increments on copy and decrements on scope exit.', code: '#include <iostream>\n#include <memory>\nusing namespace std;\nint main() {\n    auto a = make_shared<int>(5); cout << a.use_count();\n    { auto b = a; cout << b.use_count(); }\n    cout << a.use_count() << "\\n";\n}', output: '121' },
    { topicIdx: 11, difficulty: 'Hard', tag: 'Interview', q: 'Verify `weak_ptr::expired()` becomes true once owner dies.', approach: 'weak_ptr observes without extending object lifetime.', code: '#include <iostream>\n#include <memory>\nusing namespace std;\nint main() {\n    weak_ptr<int> w;\n    { auto s = make_shared<int>(9); w = s; cout << w.expired(); }\n    cout << w.expired() << "\\n";\n}', output: '01' },
    { topicIdx: 11, difficulty: 'Expert', tag: 'System', q: 'Attach a custom deleter lambda to `unique_ptr`.', approach: 'Wrap non-memory handles (FILE*, sockets) safely in RAII.', code: '#include <iostream>\n#include <memory>\nusing namespace std;\nint main() {\n    auto del = [](int* p) { cout << "freed:" << *p << "\\n"; delete p; };\n    { unique_ptr<int, decltype(del)> u(new int(7), del); }\n}', output: 'freed:7' },
    // 12: Move semantics
    { topicIdx: 12, difficulty: 'Easy', tag: 'Coding', q: 'Move a vector into another vector in O(1) without copying elements.', approach: 'b = std::move(a) transfers the internal buffer pointer.', code: '#include <iostream>\n#include <vector>\nusing namespace std;\nint main() { vector<int> a={1,2,3}; auto b = move(a); cout << b.size() << " " << a.size() << "\\n"; }', output: '3 0' },
    { topicIdx: 12, difficulty: 'Medium', tag: 'Interview', q: 'Overload a function for lvalue vs rvalue references.', approach: '`const int&` catches lvalues; `int&&` binds rvalue temporaries.', code: '#include <iostream>\nusing namespace std;\nvoid f(int&) { cout << "L"; }\nvoid f(int&&) { cout << "R"; }\nint main() { int x = 5; f(x); f(5); cout << "\\n"; }', output: 'LR' },
    { topicIdx: 12, difficulty: 'Hard', tag: 'Design', q: 'Implement a move constructor with `noexcept` that zeroes source pointer.', approach: 'Steal ptr, set `other.ptr = nullptr` so double-free never happens.', code: '#include <iostream>\nusing namespace std;\nstruct Buf {\n    int* p;\n    Buf(int v) : p(new int(v)) {}\n    Buf(Buf&& o) noexcept : p(o.p) { o.p = nullptr; }\n    ~Buf() { delete p; }\n};\nint main() { Buf a(8); Buf b(move(a)); cout << (a.p == nullptr) << " " << *b.p << "\\n"; }', output: '1 8' },
    { topicIdx: 12, difficulty: 'Expert', tag: 'Deep dive', q: 'Use `std::forward<T>` for perfect forwarding in a wrapper template.', approach: 'Preserves value category (lvalue vs rvalue) of caller arguments.', code: '#include <iostream>\n#include <utility>\nusing namespace std;\nvoid g(int&) { cout << "L"; }\nvoid g(int&&) { cout << "R"; }\ntemplate <typename T> void wrap(T&& x) { g(forward<T>(x)); }\nint main() { int a = 1; wrap(a); wrap(2); cout << "\\n"; }', output: 'LR' },
    // 13: Bit tricks
    { topicIdx: 13, difficulty: 'Easy', tag: 'Coding', q: 'Check if an integer is odd and compute 2^5 using bit shifts.', approach: '(x & 1) == 1 checks parity; 1 << 5 gives 32.', code: '#include <iostream>\nusing namespace std;\nint main() { int x = 7; cout << ((x & 1) == 1) << " " << (1 << 5) << "\\n"; }', output: '1 32' },
    { topicIdx: 13, difficulty: 'Medium', tag: 'Interview', q: 'Count set bits with Brian Kernighan’s loop (`n &= n - 1`).', approach: 'Runs strictly proportional to the number of 1-bits.', code: '#include <iostream>\nusing namespace std;\nint main() { int n = 29, c = 0; while (n) { n &= n - 1; c++; } cout << c << "\\n"; }', output: '4' },
    { topicIdx: 13, difficulty: 'Hard', tag: 'Algorithm', q: 'Enumerate all non-empty subsets of a 3-element set using bitmasks.', approach: 'Mask runs from `1` to `(1 << n) - 1`; test bit `i` via `(mask >> i) & 1`.', code: '#include <iostream>\nusing namespace std;\nint main() {\n    int cnt = 0;\n    for (int m = 1; m < (1 << 3); m++) cnt++;\n    cout << cnt << "\\n";\n}', output: '7' },
    { topicIdx: 13, difficulty: 'Expert', tag: 'Algorithm', q: 'Use `std::bitset` for ultra-fast fixed-width set intersection.', approach: 'Bitset bitwise AND processes 64 flags per CPU instruction.', code: '#include <iostream>\n#include <bitset>\nusing namespace std;\nint main() { bitset<8> a("10110010"), b("00110110"); cout << (a & b).count() << "\\n"; }', output: '3' },
    // 14: Modern & concurrency
    { topicIdx: 14, difficulty: 'Easy', tag: 'Coding', q: 'Use `std::string_view` to take a zero-copy prefix slice.', approach: 'substr() on string_view runs in O(1) without allocating.', code: '#include <iostream>\n#include <string_view>\nusing namespace std;\nint main() { string_view sv = "LearnPath"; cout << sv.substr(0, 5) << "\\n"; }', output: 'Learn' },
    { topicIdx: 14, difficulty: 'Medium', tag: 'Design', q: 'Handle heterogeneous return values safely with `std::variant` (C++17).', approach: 'Read active alternative cleanly via `std::visit` or `std::get`.', code: '#include <iostream>\n#include <variant>\nusing namespace std;\nint main() { variant<int, string> v = "ok"; cout << get<string>(v) << "\\n"; }', output: 'ok' },
    { topicIdx: 14, difficulty: 'Hard', tag: 'System', q: 'Protect a shared counter across threads using `std::mutex` + `lock_guard`.', approach: 'RAII lock guard prevents data races cleanly.', code: '#include <iostream>\n#include <thread>\n#include <mutex>\nusing namespace std;\nint main() {\n    int c = 0; mutex m;\n    auto f = [&]{ for(int i=0;i<1000;i++){ lock_guard<mutex> g(m); c++; } };\n    thread a(f), b(f); a.join(); b.join(); cout << c << "\\n";\n}', output: '2000' },
    { topicIdx: 14, difficulty: 'Expert', tag: 'System', q: 'Use lock-free `std::atomic<int>` for high-contention counters.', approach: 'fetch_add avoids OS mutex overhead completely.', code: '#include <iostream>\n#include <thread>\n#include <atomic>\nusing namespace std;\nint main() {\n    atomic<int> c{0};\n    auto f = [&]{ for(int i=0;i<1000;i++) c.fetch_add(1, memory_order_relaxed); };\n    thread a(f), b(f); a.join(); b.join(); cout << c.load() << "\\n";\n}', output: '2000' }
  ];

  window.LEARNPATH_TRACKS.cpp = {
    id: 'cpp',
    name: 'C++',
    shortName: 'C++',
    lang: 'cpp',
    tagline: 'Master STL, RAII, memory control, and competitive C++.',
    learnTitle: 'Explore C++',
    learnSub: 'Modern C++17/20 & STL patterns verified with g++ — built for CP and systems interviews.',
    tutorTitle: 'C++ tutor',
    tutorSub: 'Ask about any of the 15 C++ topics, STL, smart pointers, move semantics, or bits.',
    tutorIntro: 'Hi! I cover all 15 C++ topics in LearnPath. Ask about fast I/O, vector, map, priority_queue, RAII, smart pointers, move semantics, or type "what next?".',
    tutorPlaceholder: 'Ask about any C++ topic (e.g. vector, priority_queue, RAII, unique_ptr)...',
    tutorFallback: 'Try asking about fast I/O, references, vector, map/unordered_map, priority_queue, lower_bound, RAII, virtual, templates, smart pointers, move semantics, or bit tricks.',
    notesTitle: 'Built-in C++ cheat sheet',
    notesSub: 'Fast I/O, STL containers, RAII, and smart pointer rules.',
    codeFilename: 'main.cpp',
    docsBtnLabel: 'Docs ↗',
    docsModalLabel: 'GFG C++ docs ↗',
    defaultCheatKey: 'basics',
    levelLabels: { Basics: 'Beginner C++', Core: 'STL & OOP', Advanced: 'Modern C++ & Systems' },
    shortLevelLabels: { Basics: 'Beginner', Core: 'Core', Advanced: 'Advanced' },
    promptChips: [
      ['What next?', 'What should I learn next?'],
      ['Fast I/O', 'Explain fast IO in C++'],
      ['priority_queue', 'Explain priority_queue min heap'],
      ['RAII', 'Explain RAII'],
      ['Smart ptrs', 'Explain unique_ptr vs shared_ptr'],
      ['std::move', 'Explain move semantics']
    ],
    resources: [
      { label: 'LearnCpp.com', url: 'https://www.learncpp.com/' },
      { label: 'cppreference.com', url: 'https://en.cppreference.com/w/' },
      { label: 'CP-Algorithms (C++)', url: 'https://cp-algorithms.com/' },
      { label: 'GeeksforGeeks C++', url: 'https://www.geeksforgeeks.org/cpp/c-plus-plus/' },
      { label: 'C++ Core Guidelines', url: 'https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines' }
    ],
    getDocsUrl: (topic) => `https://www.geeksforgeeks.org/?s=${encodeURIComponent(/c\+\+/i.test(topic.title) ? topic.title : 'C++ ' + topic.title)}`,
    getYtQuery: (topic) => `${topic.title} C++ tutorial`,
    topics,
    questions,
    importantQuestions,
    quickNotes
  };
})();
