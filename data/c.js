window.LEARNPATH_TRACKS = window.LEARNPATH_TRACKS || {};

(function () {
  const topics = [
    {
      title: 'C basics & printf/scanf',
      desc: 'Understand main(), format specifiers, compilation, and warnings.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: 'C is a lean, fast systems language that compiles straight to native machine code. Format specifiers (`%d`, `%f`, `%c`, `%s`) tell `printf`/`scanf` how to read bytes.',
      notes: [
        'Always compile with warnings: `gcc -Wall -Wextra main.c -o app`.',
        'Pass addresses (`&x`) to `scanf("%d", &x)` so it can write into `x`.',
        'Return `0` from `main()` to signal successful execution to the OS.'
      ],
      code: '#include <stdio.h>\nint main(void) {\n    int year = 2026;\n    printf("LearnPath C (%d)\\n", year);\n    return 0;\n}',
      output: 'LearnPath C (2026)',
      tip: 'Use `int main(void)` in C (explicitly takes zero parameters, unlike `main()`).',
      keys: ['c', 'printf', 'scanf', 'gcc', 'format specifier']
    },
    {
      title: 'Types, sizeof & overflow',
      desc: 'Inspect byte widths, signed vs unsigned, and integer promotion.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: 'C exposes hardware memory sizes directly via `sizeof(...)`. Exact minimum sizes vary by platform — `<stdint.h>` provides fixed-width types like `int32_t` and `uint64_t`.',
      notes: [
        'Print `sizeof` with `%zu` (the format specifier for `size_t`).',
        'Signed integer overflow is Undefined Behavior (UB) in C.',
        'Division between two ints truncates (`5 / 2 == 2`).'
      ],
      code: '#include <stdio.h>\nint main(void) {\n    printf("char=%zu int=%zu double=%zu\\n", sizeof(char), sizeof(int), sizeof(double));\n    return 0;\n}',
      output: 'char=1 int=4 double=8',
      tip: 'Include `<stdint.h>` when you need guaranteed bit widths across machines.',
      keys: ['sizeof', 'type', 'stdint', 'overflow', 'unsigned']
    },
    {
      title: 'Operators & control flow',
      desc: 'Branch cleanly with if/else, switch, loops, and short-circuit logic.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: 'C treats `0` as false and any non-zero integer as true. Combining `for`, `while`, `break`, and `continue` gives crisp, low-overhead iteration.',
      notes: [
        'Assignment `=` inside `if (x = 5)` is a classic bug — enable `-Wall` to catch it!',
        'Bitwise `&` ≠ logical `&&`; `|` ≠ `||`.',
        'Always include `break;` inside classic `switch` cases unless falling through intentionally.'
      ],
      code: '#include <stdio.h>\nint main(void) {\n    int sum = 0;\n    for (int i = 1; i <= 5; i++) sum += i;\n    printf("sum=%d\\n", sum);\n    return 0;\n}',
      output: 'sum=15',
      tip: 'Write `if (5 == x)` (Yoda style) or simply compile with `-Wall` to prevent `=` typos.',
      keys: ['loop', 'if', 'switch', 'operator', 'bitwise']
    },
    {
      title: 'Functions & header files',
      desc: 'Declare prototypes, split `.h`/`.c` modules, and guard headers.',
      level: 'Basics',
      difficulty: 'Medium',
      lesson: 'C compiles each `.c` file separately. Prototypes in `.h` headers (protected by `#ifndef` include guards) let callers type-check functions defined elsewhere.',
      notes: [
        'Include guards (`#ifndef FOO_H / #define FOO_H ... #endif`) stop duplicate declarations.',
        'C passes ALL arguments by value — pass a pointer (`int *x`) to mutate caller data.',
        'Mark helper functions `static` inside `.c` files to keep them file-private.'
      ],
      code: '#include <stdio.h>\nstatic int sq(int x) { return x * x; }\nint main(void) {\n    printf("%d\\n", sq(6));\n    return 0;\n}',
      output: '36',
      tip: 'Check both prototype AND definition signatures match identically in `.h` and `.c`.',
      keys: ['prototype', 'header', 'include guard', 'static', 'function']
    },
    {
      title: 'Arrays & C strings',
      desc: 'Null-terminated `char[]` strings, strlen, strcpy, and safe buffer bounds.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: 'C has NO built-in string type — strings are contiguous `char` arrays ending with the null byte `\'\\0\'`. Forgetting room for `\'\\0\'` causes buffer overflows.',
      notes: [
        '`"cat"` uses **4 bytes** (`c`, `a`, `t`, `\\0`), not 3!',
        'Array name decays to a pointer to its first element when passed to a function — always pass `size_t len` too.',
        'Prefer `snprintf()` / `fgets()` over unsafe `gets()` / unbounded `strcpy()`.'
      ],
      code: '#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char s[] = "hello";\n    printf("len=%zu size=%zu\\n", strlen(s), sizeof(s));\n    return 0;\n}',
      output: 'len=5 size=6',
      tip: 'Compare C strings with `strcmp(a, b) == 0`, NEVER `a == b` (which compares addresses!).',
      keys: ['string', 'null terminator', 'strlen', 'strcmp', 'array', 'fgets']
    },
    {
      title: 'Pointers & pointer arithmetic',
      desc: 'Addresses (`&`), dereference (`*`), pointer scaling, and void pointers.',
      level: 'Core',
      difficulty: 'Hard',
      lesson: 'A pointer stores a memory address. Adding `1` to `int *p` advances by `sizeof(int)` bytes (typically 4), NOT 1 byte.',
      notes: [
        'Initialize pointers to `NULL` and check before dereferencing.',
        'Never return a pointer to a local stack variable — it dies when the function returns!',
        'Pass `int *a` when a function needs to update the caller’s variable.'
      ],
      code: '#include <stdio.h>\nstatic void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }\nint main(void) {\n    int x = 3, y = 8; swap(&x, &y);\n    printf("%d %d\\n", x, y);\n    return 0;\n}',
      output: '8 3',
      tip: 'Draw boxes with addresses on paper — pointers click instantly once you visualize them.',
      keys: ['pointer', 'dereference', 'address', 'arithmetic', 'null']
    },
    {
      title: 'Dynamic memory (malloc/free)',
      desc: 'Allocate heap arrays with malloc/calloc/realloc and prevent leaks.',
      level: 'Core',
      difficulty: 'Hard',
      lesson: '`malloc(bytes)` allocates uninitialized heap memory; `calloc(n, size)` zeroes it out; `free(ptr)` releases it. Every allocation must have exactly one `free`.',
      notes: [
        'Always check `if (!p)` after `malloc` / `calloc` before using memory.',
        'Save `realloc` into a temp pointer so the original isn’t leaked if `realloc` returns `NULL`.',
        'Set `p = NULL;` after `free(p);` to avoid dangling use-after-free bugs.'
      ],
      code: '#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    int *a = calloc(4, sizeof(int));\n    if (!a) return 1;\n    a[2] = 42; printf("%d %d\\n", a[0], a[2]);\n    free(a); a = NULL;\n    return 0;\n}',
      output: '0 42',
      tip: 'Run with `-fsanitize=address` (ASan) or Valgrind to catch every leak and out-of-bounds read.',
      keys: ['malloc', 'calloc', 'realloc', 'free', 'heap', 'memory leak']
    },
    {
      title: 'Structs, unions & enums',
      desc: 'Group related fields, inspect padding, and share memory via unions.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: '`struct` lays out fields sequentially (with alignment padding); `union` overlays all fields at the same address (size = largest member).',
      notes: [
        'Access fields via `.` on structs and `->` on struct pointers (`p->x` == `(*p).x`).',
        'Reorder struct fields largest-to-smallest to minimize alignment padding bytes.',
        'Use `typedef struct { ... } Node;` for clean concise types.'
      ],
      code: '#include <stdio.h>\ntypedef struct { int x, y; } Point;\nint main(void) {\n    Point p = {3, 4}; Point *ptr = &p;\n    printf("%d\\n", ptr->x * ptr->x + ptr->y * ptr->y);\n    return 0;\n}',
      output: '25',
      tip: '`sizeof(struct)` can exceed the sum of field sizes due to CPU alignment padding.',
      keys: ['struct', 'union', 'enum', 'typedef', 'padding', 'arrow']
    },
    {
      title: 'File I/O streams',
      desc: 'Read and write files safely with fopen, fgets, fprintf, and fclose.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: 'C represents open files as `FILE *` handles. Always check `fopen()` for `NULL` and call `fclose()` to flush buffers and avoid leaking descriptors.',
      notes: [
        'Modes: `"r"` read, `"w"` truncate+write, `"a"` append, `"rb"/"wb"` binary.',
        'Prefer `fgets(buf, sizeof(buf), fp)` over `fscanf("%s")` to prevent overflows.',
        'Write errors to `stderr` using `fprintf(stderr, ...)`.'
      ],
      code: '#include <stdio.h>\nint main(void) {\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    fputs("C file ok\\n", fp); rewind(fp);\n    char buf[32]; fgets(buf, sizeof(buf), fp);\n    fputs(buf, stdout); fclose(fp);\n    return 0;\n}',
      output: 'C file ok',
      tip: 'Use `tmpfile()` for temporary scratch files that clean themselves up on close.',
      keys: ['file', 'fopen', 'fclose', 'fgets', 'fprintf', 'binary']
    },
    {
      title: 'Preprocessor & macros',
      desc: 'Understand #define, conditional compilation, and macro safety traps.',
      level: 'Advanced',
      difficulty: 'Medium',
      lesson: 'The C preprocessor performs blind text substitution BEFORE compilation. Wrap every macro parameter AND the full expression in parentheses.',
      notes: [
        'Bad: `#define SQ(x) x*x` turns `SQ(1+2)` into `1+2*1+2 = 5`!',
        'Good: `#define SQ(x) ((x) * (x))` — or better yet, use `static inline` functions!',
        'Beware side effects: `SQ(i++)` increments `i` TWICE!'
      ],
      code: '#include <stdio.h>\n#define SQ(x) ((x) * (x))\nint main(void) {\n    printf("%d\\n", SQ(1 + 2));\n    return 0;\n}',
      output: '9',
      tip: 'Prefer `static inline` functions over function-like macros for type safety and no double-eval.',
      keys: ['macro', 'define', 'preprocessor', 'inline', 'ifdef']
    },
    {
      title: 'Function pointers & callbacks',
      desc: 'Pass behavior dynamically into qsort and callback APIs.',
      level: 'Advanced',
      difficulty: 'Hard',
      lesson: 'Functions live at addresses in code memory. Passing function pointers powers C’s `qsort()`, plugin dispatch tables, and event hooks.',
      notes: [
        'Syntax: `int (*cmp)(const void *, const void *)`.',
        'Avoid subtraction overflow inside `qsort` comparators: use `(a > b) - (a < b)`.',
        'Keep complex signatures readable with `typedef`.'
      ],
      code: '#include <stdio.h>\n#include <stdlib.h>\nstatic int cmp(const void *a, const void *b) { int x=*(const int*)a, y=*(const int*)b; return (x>y)-(x<y); }\nint main(void) {\n    int arr[] = {9, 2, 5};\n    qsort(arr, 3, sizeof(int), cmp);\n    printf("%d %d %d\\n", arr[0], arr[1], arr[2]);\n    return 0;\n}',
      output: '2 5 9',
      tip: '`(x > y) - (x < y)` returns `-1, 0, +1` safely with zero integer overflow risk!',
      keys: ['function pointer', 'qsort', 'callback', 'void pointer']
    },
    {
      title: 'Bitfields, alignment & UB',
      desc: 'Pack flags, reason about endianness, and steer clear of Undefined Behavior.',
      level: 'Advanced',
      difficulty: 'Hard',
      lesson: 'C gives bare-metal control over bits and memory layout, yet relies on the programmer to avoid Undefined Behavior (buffer overflows, signed overflow, strict aliasing, uninitialized reads).',
      notes: [
        'Never read an uninitialized local variable (contains stack garbage).',
        'Use bitwise masks (`1U << k`) with `unsigned` integers for portable bit manipulation.',
        'Compile with `-Wall -Wextra -Werror -fsanitize=undefined,address` during practice.'
      ],
      code: '#include <stdio.h>\n#include <stdint.h>\nint main(void) {\n    uint8_t flags = 0;\n    flags |= (1U << 2);\n    printf("bit2=%u\\n", (flags >> 2) & 1U);\n    return 0;\n}',
      output: 'bit2=1',
      tip: 'UBSan + ASan catch 90% of subtle C bugs instantly during testing.',
      keys: ['ub', 'undefined behavior', 'bitmask', 'alignment', 'endianness']
    }
  ];

  const questions = [
    [0, 'Why must you write `scanf("%d", &x)` with `&`?', ['Syntax decoration', 'scanf needs the memory address to modify x', 'Converts to float', 'Prints x'], 1, 'C passes by value; pointer gives scanf write access.', 'Arrays decay to pointers, so strings omit &.'],
    [0, 'Which format specifier prints `sizeof(x)` portably?', ['%d', '%zu', '%s', '%c'], 1, '`sizeof` returns unsigned `size_t`.', 'printf("%zu\\n", sizeof(int));'],
    [0, 'Which gcc flags enable helpful compiler warnings?', ['-O0', '-Wall -Wextra', '-w', '-no-warn'], 1, 'Warnings catch `if (x = 5)`, format mismatches, and UB early.', 'gcc -Wall -Wextra -std=c11 main.c'],
    [0, 'What does returning `0` from `main()` mean to the OS?', ['Error', 'Program exited successfully', 'Restart', 'Warning'], 1, 'Non-zero exit codes signal failure.', 'return 0;'],
    [1, 'What is `sizeof("hi")` in C?', ['2', '3 (includes null terminator `\\0`)', '4', '8'], 1, 'String literals automatically end with `\\0`.', 'strlen("hi") == 2, sizeof("hi") == 3'],
    [1, 'Which header guarantees exact-width integers like `int32_t`?', ['<stdio.h>', '<stdint.h>', '<string.h>', '<math.h>'], 1, 'Critical for binary formats and network protocols.', 'uint8_t, int32_t, uint64_t'],
    [1, 'What happens on SIGNED integer overflow in C?', ['Wraps cleanly always', 'Undefined Behavior (UB)', 'Throws exception', 'Becomes float'], 1, 'Optimizers may assume signed overflow never happens!', 'Unsigned overflow wraps modulo 2^N cleanly.'],
    [1, 'What is `5 / 2` in C?', ['2.5', '2', '3', 'Error'], 1, 'Integer division truncates fractional part.', '(double)5 / 2 == 2.5'],
    [2, 'How does C represent boolean false vs true?', ['Keywords only', '0 is false; any non-zero value is true', 'Negative only', 'Strings'], 1, '`<stdbool.h>` adds `bool`, `true`, `false` as aliases.', 'if (count) runs when count != 0'],
    [2, 'Bug in `if (x = 0) { ... }`?', ['Syntax error', 'Assigns 0 to x and evaluates false instead of comparing `==`', 'Runs twice', 'None'], 1, 'Classic C bug caught immediately by `-Wall`.', 'Use `==` for equality checks.'],
    [2, 'Difference between `&` and `&&`?', ['Identical', '& is bitwise AND; && is short-circuit logical AND', '&& is bitwise', 'Both short-circuit'], 1, '`a && b` skips `b` if `a` is 0; `&` evaluates both.', 'if (ptr && *ptr == 5)'],
    [2, 'Which loop checks its condition AFTER executing the body?', ['for', 'while', 'do-while', 'switch'], 2, 'Guarantees at least 1 execution.', 'do { ... } while (cond);'],
    [3, 'Why wrap `.h` headers in `#ifndef / #define / #endif`?', ['Faster runtime', 'Prevents double-inclusion compiler errors', 'Links libraries', 'Enables inline'], 1, 'Include guards keep headers idempotent.', 'Some compilers also support `#pragma once`.'],
    [3, 'What does `static` mean on a top-level helper function in a `.c` file?', ['Runs once', 'Restricts visibility to that single `.c` file (internal linkage)', 'Allocates heap', 'Inline forced'], 1, 'Prevents linker name clashes across modules.', 'Good modular C hygiene!'],
    [3, 'How does C pass arguments to functions?', ['By reference', 'Strictly by value (pass a pointer to mutate caller data)', 'Copy-on-write', 'Global'], 1, 'Pointers let functions modify caller values indirectly.', 'void inc(int *p) { (*p)++; }'],
    [3, 'Why must array length be passed alongside `int arr[]` in C?', ['Speed', 'Arrays decay to pointers and lose size info inside functions', 'Style only', 'Required by printf'], 1, '`sizeof(arr)` inside the function gives pointer size (8 bytes)!', 'void sum(const int *a, size_t n)'],
    [4, 'How do you compare two C strings for equal characters?', ['a == b', 'strcmp(a, b) == 0', 'a.equals(b)', 'strlen(a) == strlen(b)'], 1, '`==` compares memory addresses, not text!', 'Returns 0 when strings match identically.'],
    [4, 'Why is `fgets()` much safer than `gets()`?', ['Faster', 'fgets caps bytes read to buffer size, preventing overflow', 'Trims spaces', 'Allocates heap'], 1, '`gets()` was completely removed in C11.', 'fgets(buf, sizeof(buf), stdin);'],
    [4, 'What byte terminates every C string?', ['\'\\n\'', '\'\\0\' (null byte)', '\' \'', 'EOF'], 1, 'Missing `\\0` makes `strlen`/`printf("%s")` read past memory!', 'Always reserve +1 byte for `\\0`.'],
    [4, 'What does `strlen("abc")` return vs `sizeof("abc")`?', ['3 vs 3', '3 vs 4', '4 vs 3', '2 vs 4'], 1, '`strlen` stops before `\\0`; `sizeof` includes it.', 'char s[] = "abc";'],
    [5, 'If `int *p` sits at `0x1000` (4-byte int), what address is `p + 2`?', ['0x1002', '0x1008', '0x1004', '0x1010'], 1, 'Pointer arithmetic scales by `sizeof(*p)` (2 × 4 = 8).', 'p + k advances by k * sizeof(T) bytes.'],
    [5, 'Why is returning `&local_var` from a function a severe bug?', ['Syntax error', 'Stack frame disappears on return → dangling pointer UB', 'Leaks memory', 'Slow'], 1, 'Return by value, pass an output buffer, or `malloc`.', 'Never keep pointers to dead stack frames.'],
    [5, 'What does `*p` do when `p` is `int *p = &x;`?', ['Gets address', 'Dereferences pointer to read/write `x`', 'Multiplies', 'Frees'], 1, '`&` takes address; `*` follows address.', '*p = 99; updates x to 99'],
    [5, 'What must you never do with a `NULL` pointer?', ['Compare to NULL', 'Dereference it (`*p`)', 'Assign it', 'Return it'], 1, 'Causes segmentation fault (SIGSEGV) or UB.', 'Always guard: if (p != NULL)'],
    [6, 'Difference between `malloc` and `calloc`?', ['No difference', 'calloc zero-initializes allocated memory; malloc leaves garbage', 'malloc zeroes', 'calloc uses stack'], 1, 'calloc also checks multiplication overflow `n * size`.', 'calloc(n, sizeof(int))'],
    [6, 'Why avoid `p = realloc(p, new_size);` directly?', ['Syntax error', 'If realloc fails (returns NULL), original `p` address is lost and leaked!', 'Frees twice', 'Too slow'], 1, 'Assign to `tmp` first; update `p = tmp` only if `tmp != NULL`.', 'int *tmp = realloc(p, sz);'],
    [6, 'What bug occurs if you call `free(p)` twice on the same pointer?', ['Safe no-op', 'Double-free Undefined Behavior / crash', 'Frees 2 blocks', 'Resets pointer'], 1, 'Set `p = NULL;` right after `free(p);` (`free(NULL)` is safe!).', 'One malloc -> exactly one free.'],
    [6, 'Which tool detects memory leaks and use-after-free in C?', ['grep', 'AddressSanitizer (`-fsanitize=address`) / Valgrind', 'cat', 'gcc -O3'], 1, 'Essential for any dynamic-memory C program.', 'gcc -g -fsanitize=address main.c'],
    [7, 'What does `ptr->x` mean on a struct pointer?', ['Bit shift', 'Shorthand for `(*ptr).x`', 'Address of x', 'Pointer math'], 1, 'Use `.` on values and `->` on pointers.', 'Point *p = &pt; p->x = 5;'],
    [7, 'Why can `sizeof(struct { char c; int i; })` be 8 instead of 5?', ['Bug', 'Alignment padding inserted so `int` sits on a 4-byte boundary', 'Hidden pointer', 'Extra char'], 1, 'Order fields largest-to-smallest to pack tightly.', 'CPUs read aligned words much faster.'],
    [7, 'How does a `union` store its members?', ['Consecutively like struct', 'Overlapping at the exact same memory address', 'On the heap', 'As strings'], 1, 'Size equals the largest member (plus alignment).', 'Only read the most recently written union member.'],
    [7, 'Benefit of `typedef struct Node Node;`?', ['Faster code', 'Write `Node n;` instead of `struct Node n;`', 'Makes immutable', 'Heap allocates'], 1, 'Standard idiom for linked lists and trees in C.', 'typedef struct Node { int v; struct Node *next; } Node;'],
    [8, 'What should you always check immediately after `fopen()`?', ['File size', 'Whether the returned `FILE *` is `NULL`', 'OS version', 'EOF'], 1, 'Missing files or permissions return `NULL`.', 'if (!fp) { perror("fopen"); return 1; }'],
    [8, 'Difference between `stdout` and `stderr`?', ['Identical', 'stderr is unbuffered for error messages so logs stay separate', 'stdout is errors', 'stderr writes to disk'], 1, 'Use `fprintf(stderr, ...)` for diagnostics.', 'Allows piping normal output cleanly.'],
    [8, 'Why always call `fclose(fp)`?', ['Flushes write buffers and releases OS file handle', 'Deletes file', 'Compiles faster', 'Sorts lines'], 0, 'Forgetting fclose can leave truncated files or hit open-file limits.', 'Pair every fopen with fclose.'],
    [8, 'Which mode opens a file for writing binary bytes without text translation?', ['"r"', '"wb"', '"a"', '"t"'], 1, '`"rb"` reads binary; `"wb"` writes binary.', 'Use fread/fwrite for raw binary structs/bytes.'],
    [9, 'What does `#define SQ(x) x * x` evaluate `SQ(1 + 2)` to?', ['9', '5 (`1 + 2 * 1 + 2`)', '6', 'Error'], 1, 'Macros substitute raw text with zero precedence awareness!', 'Always write: #define SQ(x) ((x) * (x))'],
    [9, 'Why is `SQ(i++)` dangerous even WITH parentheses?', ['Syntax error', '`i++` expands twice, incrementing `i` twice (UB)!', 'Too slow', 'Returns float'], 1, 'Use `static inline int sq(int x) { return x * x; }`.', 'Inline functions evaluate arguments strictly once.'],
    [9, 'When does the C preprocessor run?', ['At runtime', 'Before actual compilation', 'During linking', 'After execution'], 1, 'Inspect expanded code with `gcc -E file.c`.', 'Macros have zero awareness of C types or scopes.'],
    [9, 'Which directive conditionally excludes debug logs in release builds?', ['#switch', '#ifdef DEBUG ... #endif', '#catch', '#skip'], 1, 'Compiles out debug printf completely with zero runtime cost.', 'Compile with `-DDEBUG` to enable.'],
    [10, 'Why avoid `return *(int*)a - *(int*)b;` in `qsort` comparators?', ['Slow', 'Signed subtraction can overflow (e.g. INT_MIN - 1)', 'Returns pointer', 'Forbidden'], 1, 'Use `(x > y) - (x < y)` instead!', 'Guaranteed safe for every possible int pair.'],
    [10, 'What type represents a pointer to `int fn(int, int)`?', ['int *p(int, int)', 'int (*p)(int, int)', 'fn* p', 'void p'], 1, 'Parentheses bind `*` to `p` instead of the return type.', 'typedef int (*Op)(int, int);'],
    [10, 'What can a `void *` pointer hold?', ['Only ints', 'The address of any object type (must cast before dereferencing)', 'Only NULL', 'Functions portably'], 1, 'Powers generic C APIs like `qsort` and `memcpy`.', 'Cannot dereference `void *` directly.'],
    [10, 'Which stdlib function sorts any array using a comparator callback?', ['sort()', 'qsort()', 'bsort()', 'order()'], 1, 'Takes base pointer, count, element size, and comparator.', 'qsort(a, n, sizeof(a[0]), cmp);'],
    [11, 'What value sits inside an uninitialized local `int x;`?', ['0', 'Indeterminate garbage (reading it is UB!)', '-1', 'NULL'], 1, 'Always initialize locals (`int x = 0;`).', 'Only static/global variables zero-init automatically.'],
    [11, 'Why use `1U << k` instead of `1 << k` for bitmasks?', ['Shorter', 'Avoids signed shift UB when touching the sign bit', 'Faster', 'Prints hex'], 1, 'Unsigned bitwise math is clean and well-defined.', 'flags |= (1U << 3);'],
    [11, 'Which flag catches signed overflow & invalid shifts at runtime?', ['-O2', '-fsanitize=undefined', '-Wall only', '-E'], 1, 'UBSan catches subtle C undefined behavior instantly.', 'Combine with `-fsanitize=address`!'],
    [11, 'What does endianness describe?', ['Stack direction', 'Byte order of multi-byte integers in memory (little vs big)', 'Pointer width', 'File mode'], 1, 'Network protocols use big-endian; x86/ARM typically little-endian.', 'Use htons/ntohl when sending ints over sockets.']
  ];

  const quickNotes = {
    basics: {
      label: 'Basics',
      topicIdx: 0,
      items: [
        ['Flags', '<code>gcc -std=c11 -Wall -Wextra -fsanitize=address,undefined</code>.'],
        ['printf', '<code>%d</code> int · <code>%zu</code> size_t · <code>%f</code> double · <code>%p</code> ptr.'],
        ['scanf', 'Pass address <code>&amp;x</code>; avoid bare <code>%s</code> (use width or <code>fgets</code>).'],
        ['Integers', 'Use <code>&lt;stdint.h&gt;</code> for fixed-width <code>int32_t</code> / <code>uint8_t</code>.']
      ]
    },
    strings: {
      label: 'Strings',
      topicIdx: 4,
      items: [
        ['Null byte', '<code>"hi"</code> = 3 bytes (<code>h, i, \\0</code>).'],
        ['Compare', '<code>strcmp(a, b) == 0</code>, NEVER <code>a == b</code>.'],
        ['Safe input', 'Use <code>fgets(buf, sizeof(buf), stdin)</code>, never <code>gets()</code>.'],
        ['Decay', 'Always pass array length <code>size_t n</code> with pointer.']
      ]
    },
    memory: {
      label: 'Ptrs & Heap',
      topicIdx: 6,
      items: [
        ['Scaling', '<code>p + 1</code> advances by <code>sizeof(*p)</code> bytes.'],
        ['malloc', 'Check <code>if (!p)</code>; pair 1 malloc = 1 free; set <code>p = NULL</code>.'],
        ['realloc', 'Save into <code>tmp</code> first so failure doesn’t leak <code>p</code>.'],
        ['Stack rule', 'NEVER return pointer to a local stack variable.']
      ]
    },
    structs: {
      label: 'Structs & IO',
      topicIdx: 7,
      items: [
        ['Access', '<code>s.x</code> on values; <code>p-&gt;x</code> on pointers.'],
        ['Packing', 'Order fields largest → smallest to shrink padding.'],
        ['Files', 'Check <code>fopen() != NULL</code> and always <code>fclose()</code>.'],
        ['qsort cmp', '<code>(x &gt; y) - (x &lt; y)</code> avoids overflow!']
      ]
    },
    safety: {
      label: 'Macros & UB',
      topicIdx: 9,
      items: [
        ['Macros', 'Wrap every arg: <code>#define SQ(x) ((x)*(x))</code> (or <code>static inline</code>).'],
        ['Init', 'Initialize every local variable; reading garbage is UB.'],
        ['Unsigned', 'Use <code>1U &lt;&lt; k</code> for portable bitmasks.'],
        ['Sanitizers', 'Always test with ASan + UBSan before shipping.']
      ]
    }
  };

  const importantQuestions = [
    { topicIdx: 0, difficulty: 'Easy', tag: 'Exam', q: 'Print formatted integer, float (2 decimals), and char.', approach: 'Match %d, %.2f, and %c.', code: '#include <stdio.h>\nint main(void) { printf("%d %.2f %c\\n", 7, 3.14159, \'A\'); return 0; }', output: '7 3.14 A' },
    { topicIdx: 0, difficulty: 'Medium', tag: 'Coding', q: 'Read formatted values in-memory with `sscanf`.', approach: 'Safe alternative for parsing structured lines.', code: '#include <stdio.h>\nint main(void) { int a, b; sscanf("12,30", "%d,%d", &a, &b); printf("%d\\n", a + b); return 0; }', output: '42' },
    { topicIdx: 0, difficulty: 'Hard', tag: 'Coding', q: 'Format safely into a bounded buffer using `snprintf` and detect truncation.', approach: 'snprintf returns chars that WOULD have been written.', code: '#include <stdio.h>\nint main(void) { char buf[6]; int need = snprintf(buf, sizeof(buf), "LearnPath"); printf("%s (%d)\\n", buf, need); return 0; }', output: 'Learn (9)' },
    { topicIdx: 0, difficulty: 'Expert', tag: 'System', q: 'Use `errno` and `strtol` for safe integer parsing.', approach: 'Unlike `atoi()`, `strtol` reports invalid input and overflow.', code: '#include <stdio.h>\n#include <stdlib.h>\nint main(void) { char *end; long v = strtol("42x", &end, 10); printf("%ld rest=%s\\n", v, end); return 0; }', output: '42 rest=x' },
    { topicIdx: 1, difficulty: 'Easy', tag: 'Exam', q: 'Print exact byte sizes of int, long long, and void*.', approach: 'Use %zu for sizeof.', code: '#include <stdio.h>\nint main(void) { printf("%zu %zu %zu\\n", sizeof(char), sizeof(int), sizeof(long long)); return 0; }', output: '1 4 8' },
    { topicIdx: 1, difficulty: 'Medium', tag: 'Coding', q: 'Prevent integer truncation when averaging two ints.', approach: 'Cast numerator to `double` before dividing.', code: '#include <stdio.h>\nint main(void) { int a = 5, b = 2; printf("%.1f\\n", (double)(a + b) / 2); return 0; }', output: '3.5' },
    { topicIdx: 1, difficulty: 'Hard', tag: 'Interview', q: 'Check overflow BEFORE multiplying two positive uint32 values.', approach: 'Compare `a > UINT32_MAX / b` without actually overflowing.', code: '#include <stdio.h>\n#include <stdint.h>\nint main(void) { uint32_t a = 100000, b = 100000; printf("overflow=%d\\n", a > UINT32_MAX / b); return 0; }', output: 'overflow=1' },
    { topicIdx: 1, difficulty: 'Expert', tag: 'Deep dive', q: 'Verify runtime host endianness (little vs big endian) using a byte pointer.', approach: 'Inspect first byte of `uint16_t x = 1`.', code: '#include <stdio.h>\n#include <stdint.h>\nint main(void) { uint16_t x = 1; unsigned char *b = (unsigned char*)&x; printf("%s\\n", b[0] == 1 ? "little" : "big"); return 0; }', output: 'little' },
    { topicIdx: 2, difficulty: 'Easy', tag: 'Coding', q: 'Check if a number is prime in O(√n).', approach: 'Loop while `d * d <= n`.', code: '#include <stdio.h>\nstatic int isP(int n){ if(n<2)return 0; for(int d=2;d*d<=n;d++) if(n%d==0)return 0; return 1; }\nint main(void) { printf("%d %d\\n", isP(17), isP(18)); return 0; }', output: '1 0' },
    { topicIdx: 2, difficulty: 'Medium', tag: 'Exam', q: 'Reverse digits of an integer using modulo and division.', approach: 'Loop `rev = rev * 10 + n % 10; n /= 10;`.', code: '#include <stdio.h>\nint main(void) { int n = 1234, r = 0; while (n) { r = r * 10 + n % 10; n /= 10; } printf("%d\\n", r); return 0; }', output: '4321' },
    { topicIdx: 2, difficulty: 'Hard', tag: 'Interview', q: 'Implement GCD using Euclid’s algorithm iteratively.', approach: 'Replace `(a, b) = (b, a % b)` until `b == 0`.', code: '#include <stdio.h>\nstatic int gcd(int a, int b) { while (b) { int t = a % b; a = b; b = t; } return a; }\nint main(void) { printf("%d\\n", gcd(48, 18)); return 0; }', output: '6' },
    { topicIdx: 2, difficulty: 'Expert', tag: 'Optimization', q: 'Compute modular exponentiation `(base^exp) % mod` without overflow.', approach: 'Binary exponentiation in O(log exp) with 64-bit casts.', code: '#include <stdio.h>\n#include <stdint.h>\nstatic uint64_t modpow(uint64_t b, uint64_t e, uint64_t m){ uint64_t r=1; b%=m; while(e){ if(e&1) r=(r*b)%m; b=(b*b)%m; e>>=1; } return r; }\nint main(void) { printf("%llu\\n", (unsigned long long)modpow(2, 10, 1000)); return 0; }', output: '24' },
    { topicIdx: 3, difficulty: 'Easy', tag: 'Exam', q: 'Declare a prototype above main() and define below.', approach: 'Allows top-down readable file organization.', code: '#include <stdio.h>\nstatic int dbl(int);\nint main(void) { printf("%d\\n", dbl(11)); return 0; }\nstatic int dbl(int x) { return x * 2; }', output: '22' },
    { topicIdx: 3, difficulty: 'Medium', tag: 'Coding', q: 'Maintain a persistent call counter across calls using local `static`.', approach: 'Function-local `static` initializes once and keeps value across calls.', code: '#include <stdio.h>\nstatic int hit(void) { static int c = 0; return ++c; }\nint main(void) { int a = hit(); int b = hit(); int c = hit(); printf("%d %d %d\\n", a, b, c); return 0; }', output: '1 2 3' },
    { topicIdx: 3, difficulty: 'Hard', tag: 'Interview', q: 'Return multiple computed values via output pointer parameters.', approach: 'Common C idiom when returning a struct isn’t used.', code: '#include <stdio.h>\nstatic void stats(int a, int b, int *sum, int *prod) { *sum = a + b; *prod = a * b; }\nint main(void) { int s, p; stats(4, 5, &s, &p); printf("%d %d\\n", s, p); return 0; }', output: '9 20' },
    { topicIdx: 3, difficulty: 'Expert', tag: 'Design', q: 'Write a variadic function summing `n` ints using `<stdarg.h>`.', approach: 'Pair `va_start`, `va_arg`, and `va_end`.', code: '#include <stdio.h>\n#include <stdarg.h>\nstatic int vsum(int n, ...){ va_list ap; va_start(ap, n); int s=0; for(int i=0;i<n;i++) s+=va_arg(ap,int); va_end(ap); return s; }\nint main(void) { printf("%d\\n", vsum(3, 10, 20, 30)); return 0; }', output: '60' },
    { topicIdx: 4, difficulty: 'Easy', tag: 'Coding', q: 'Compute string length manually without calling `strlen()`.', approach: 'Walk until `s[i] == \'\\0\'`.', code: '#include <stdio.h>\nint main(void) { const char *s = "LearnPath"; int i = 0; while (s[i]) i++; printf("%d\\n", i); return 0; }', output: '9' },
    { topicIdx: 4, difficulty: 'Medium', tag: 'Interview', q: 'Reverse a mutable `char[]` string in-place using two pointers.', approach: 'Swap `s[l++]` and `s[r--]` until they meet.', code: '#include <stdio.h>\n#include <string.h>\nint main(void) { char s[] = "abcde"; size_t l=0, r=strlen(s)-1; while(l<r){ char t=s[l]; s[l++]=s[r]; s[r--]=t; } puts(s); return 0; }', output: 'edcba' },
    { topicIdx: 4, difficulty: 'Hard', tag: 'Coding', q: 'Compare two strings safely and copy bounded bytes with `snprintf`.', approach: 'Guarantees null termination even on long inputs.', code: '#include <stdio.h>\n#include <string.h>\nint main(void) { char dst[5]; snprintf(dst, sizeof(dst), "abcdef"); printf("%s eq=%d\\n", dst, strcmp(dst, "abcd") == 0); return 0; }', output: 'abcd eq=1' },
    { topicIdx: 4, difficulty: 'Expert', tag: 'Algorithm', q: 'Implement `my_strstr` substring search returning pointer to first match.', approach: 'Scan start positions checking prefix match.', code: '#include <stdio.h>\nstatic const char *find(const char *h, const char *n){ for(;*h;h++){ const char *a=h,*b=n; while(*a&&*b&&*a==*b){a++;b++;} if(!*b) return h; } return NULL; }\nint main(void) { const char *r = find("learnpath", "path"); printf("%s\\n", r ? r : "NO"); return 0; }', output: 'path' },
    { topicIdx: 5, difficulty: 'Easy', tag: 'Exam', q: 'Sum an array strictly using pointer traversal (no `arr[i]`).', approach: 'Iterate `for (int *p = a; p < a + n; p++)`.', code: '#include <stdio.h>\nint main(void) { int a[]={2,4,6,8}, s=0; for(int *p=a;p<a+4;p++) s+=*p; printf("%d\\n", s); return 0; }', output: '20' },
    { topicIdx: 5, difficulty: 'Medium', tag: 'Interview', q: 'Implement `my_memcpy` byte copy using `unsigned char*`.', approach: 'Cast `void*` to `unsigned char*` for strict-aliasing safety.', code: '#include <stdio.h>\nstatic void mcopy(void *d, const void *s, size_t n){ unsigned char *dd=d; const unsigned char *ss=s; for(size_t i=0;i<n;i++) dd[i]=ss[i]; }\nint main(void) { int x=77, y=0; mcopy(&y, &x, sizeof(x)); printf("%d\\n", y); return 0; }', output: '77' },
    { topicIdx: 5, difficulty: 'Hard', tag: 'Interview', q: 'Swap two string pointers using `const char **`.', approach: 'Modify caller pointer variables directly.', code: '#include <stdio.h>\nstatic void sp(const char **a, const char **b){ const char *t=*a; *a=*b; *b=t; }\nint main(void) { const char *x="one", *y="two"; sp(&x,&y); printf("%s %s\\n", x, y); return 0; }', output: 'two one' },
    { topicIdx: 5, difficulty: 'Expert', tag: 'Deep dive', q: 'Use `restrict` pointer hint showing non-overlapping buffer optimization.', approach: 'Promises compiler that pointers do not alias the same memory.', code: '#include <stdio.h>\nstatic void addv(int * restrict out, const int * restrict a, int n){ for(int i=0;i<n;i++) out[i]+=a[i]; }\nint main(void) { int o[]={1,2}, a[]={3,4}; addv(o,a,2); printf("%d %d\\n", o[0], o[1]); return 0; }', output: '4 6' },
    { topicIdx: 6, difficulty: 'Easy', tag: 'Coding', q: 'Allocate an int array with `malloc`, fill squares, print, and `free`.', approach: 'Always guard `!p` and call `free(p)`.', code: '#include <stdio.h>\n#include <stdlib.h>\nint main(void) { int *a=malloc(4*sizeof(int)); if(!a)return 1; for(int i=0;i<4;i++) a[i]=i*i; printf("%d %d\\n",a[2],a[3]); free(a); return 0; }', output: '4 9' },
    { topicIdx: 6, difficulty: 'Medium', tag: 'Interview', q: 'Safely grow a heap array with `realloc` using a temporary pointer.', approach: 'Avoids leaking original buffer if realloc fails.', code: '#include <stdio.h>\n#include <stdlib.h>\nint main(void) { int *a=malloc(2*sizeof(int)); a[0]=1; a[1]=2; int *t=realloc(a,4*sizeof(int)); if(!t){free(a);return 1;} a=t; a[2]=3; printf("%d %d\\n",a[0],a[2]); free(a); return 0; }', output: '1 3' },
    { topicIdx: 6, difficulty: 'Hard', tag: 'Coding', q: 'Build a dynamic 2D matrix allocated as ONE contiguous heap block.', approach: 'Better cache locality and only ONE `free()` needed!', code: '#include <stdio.h>\n#include <stdlib.h>\nint main(void) { int r=2,c=3, *m=calloc(r*c,sizeof(int)); if(!m)return 1; m[1*c+2]=99; printf("%d\\n",m[1*c+2]); free(m); return 0; }', output: '99' },
    { topicIdx: 6, difficulty: 'Expert', tag: 'System', q: 'Implement a tiny doubling dynamic array (`Vec`) with `push` and `destroy`.', approach: 'Amortized O(1) push via geometric capacity doubling.', code: '#include <stdio.h>\n#include <stdlib.h>\ntypedef struct { int *d; size_t len, cap; } Vec;\nstatic void push(Vec *v, int x){ if(v->len==v->cap){ size_t nc=v->cap?v->cap*2:2; int *t=realloc(v->d,nc*sizeof(int)); if(!t)exit(1); v->d=t; v->cap=nc; } v->d[v->len++]=x; }\nint main(void) { Vec v={0}; push(&v,10); push(&v,20); push(&v,30); printf("%zu %d\\n", v.len, v.d[2]); free(v.d); return 0; }', output: '3 30' },
    { topicIdx: 7, difficulty: 'Easy', tag: 'Exam', q: 'Pass a struct pointer to a helper function and mutate a field via `->`.', approach: 'Avoids copying larger structs.', code: '#include <stdio.h>\ntypedef struct { int hp; } Hero;\nstatic void heal(Hero *h, int v) { h->hp += v; }\nint main(void) { Hero h = {60}; heal(&h, 25); printf("%d\\n", h.hp); return 0; }', output: '85' },
    { topicIdx: 7, difficulty: 'Medium', tag: 'Interview', q: 'Reduce struct padding by reordering fields largest-to-smallest.', approach: 'Compare Bad `{char, int, char}` (12B) vs Good `{int, char, char}` (8B).', code: '#include <stdio.h>\nstruct Bad { char a; int b; char c; };\nstruct Good { int b; char a; char c; };\nint main(void) { printf("%zu -> %zu\\n", sizeof(struct Bad), sizeof(struct Good)); return 0; }', output: '12 -> 8' },
    { topicIdx: 7, difficulty: 'Hard', tag: 'Design', q: 'Build a tagged union (`Value`) representing either int or double safely.', approach: 'Track active type with an `enum` tag.', code: '#include <stdio.h>\ntypedef struct { enum {INT,DBL} t; union { int i; double d; } u; } Val;\nint main(void) { Val v = {DBL, {.d = 2.5}}; printf("%.1f\\n", v.t == DBL ? v.u.d : 0.0); return 0; }', output: '2.5' },
    { topicIdx: 7, difficulty: 'Expert', tag: 'System', q: 'Create and traverse a 2-node heap singly linked list cleanly freeing both nodes.', approach: 'Save `next` before calling `free(cur)`.', code: '#include <stdio.h>\n#include <stdlib.h>\ntypedef struct N { int v; struct N *next; } N;\nint main(void) { N *b=malloc(sizeof(N)); b->v=2; b->next=NULL; N *a=malloc(sizeof(N)); a->v=1; a->next=b; int s=0; for(N *p=a;p;){ s+=p->v; N *nx=p->next; free(p); p=nx; } printf("%d\\n", s); return 0; }', output: '3' },
    { topicIdx: 8, difficulty: 'Easy', tag: 'Exam', q: 'Write a line to a temporary file stream and read it back.', approach: 'Use `tmpfile()`, `fprintf`, `rewind`, `fgets`.', code: '#include <stdio.h>\nint main(void) { FILE *f=tmpfile(); fprintf(f,"hi\\n"); rewind(f); char b[8]; fgets(b,8,f); fputs(b,stdout); fclose(f); return 0; }', output: 'hi' },
    { topicIdx: 8, difficulty: 'Medium', tag: 'Coding', q: 'Count lines in a stream using `fgetc()`.', approach: 'Declare `int ch` (NOT `char`!) to distinguish `EOF`.', code: '#include <stdio.h>\nint main(void) { FILE *f=tmpfile(); fputs("a\\nb\\nc\\n",f); rewind(f); int ch,n=0; while((ch=fgetc(f))!=EOF) if(ch==\'\\n\') n++; printf("%d\\n",n); fclose(f); return 0; }', output: '3' },
    { topicIdx: 8, difficulty: 'Hard', tag: 'System', q: 'Serialize and deserialize an int array in raw binary via `fwrite`/`fread`.', approach: 'Binary I/O preserves exact byte layout without text parsing.', code: '#include <stdio.h>\nint main(void) { FILE *f=tmpfile(); int out[]={5,10,15}, in[3]={0}; fwrite(out,sizeof(int),3,f); rewind(f); fread(in,sizeof(int),3,f); printf("%d %d\\n",in[0],in[2]); fclose(f); return 0; }', output: '5 15' },
    { topicIdx: 8, difficulty: 'Expert', tag: 'System', q: 'Check exact file byte size using `fseek(..., SEEK_END)` + `ftell()`.', approach: 'Seek to end, read offset, rewind.', code: '#include <stdio.h>\nint main(void) { FILE *f=tmpfile(); fputs("LearnPath",f); fseek(f,0,SEEK_END); printf("bytes=%ld\\n", ftell(f)); fclose(f); return 0; }', output: 'bytes=9' },
    { topicIdx: 9, difficulty: 'Easy', tag: 'Exam', q: 'Write a safe `MAX(a, b)` macro with full parenthesization.', approach: 'Wrap both args and whole expression.', code: '#include <stdio.h>\n#define MAX(a,b) (((a)>(b))?(a):(b))\nint main(void) { printf("%d\\n", MAX(1+4, 3)); return 0; }', output: '5' },
    { topicIdx: 9, difficulty: 'Medium', tag: 'Coding', q: 'Compute array element count cleanly using `ARRAY_LEN(a)`.', approach: 'Works on true arrays (NOT decayed pointers!).', code: '#include <stdio.h>\n#define ARRAY_LEN(a) (sizeof(a)/sizeof((a)[0]))\nint main(void) { int x[]={1,2,3,4,5}; printf("%zu\\n", ARRAY_LEN(x)); return 0; }', output: '5' },
    { topicIdx: 9, difficulty: 'Hard', tag: 'Deep dive', q: 'Demonstrate macro stringification (`#x`) for self-labeling debug logs.', approach: 'Prefix param with `#` to turn expression text into string literal.', code: '#include <stdio.h>\n#define SHOW(x) printf("%s=%d\\n", #x, (x))\nint main(void) { int v=7; SHOW(v*3); return 0; }', output: 'v*3=21' },
    { topicIdx: 9, difficulty: 'Expert', tag: 'Design', q: 'Replace unsafe macro with `static inline` avoiding double evaluation of `i++`.', approach: 'Evaluates argument strictly once with full type checking.', code: '#include <stdio.h>\nstatic inline int sq(int x) { return x * x; }\nint main(void) { int i = 3; printf("%d i=%d\\n", sq(i++), i); return 0; }', output: '9 i=4' },
    { topicIdx: 10, difficulty: 'Easy', tag: 'Coding', q: 'Call an arithmetic function through a function pointer.', approach: 'Assign `int (*op)(int,int) = add;`.', code: '#include <stdio.h>\nstatic int add(int a,int b){return a+b;}\nint main(void) { int (*op)(int,int)=add; printf("%d\\n", op(4,5)); return 0; }', output: '9' },
    { topicIdx: 10, difficulty: 'Medium', tag: 'Interview', q: 'Sort an array descending with `qsort()` using overflow-safe comparator.', approach: 'Flip `(y > x) - (y < x)`.', code: '#include <stdio.h>\n#include <stdlib.h>\nstatic int desc(const void *a, const void *b){ int x=*(const int*)a, y=*(const int*)b; return (y>x)-(y<x); }\nint main(void) { int a[]={3,9,1,6}; qsort(a,4,sizeof(int),desc); printf("%d %d\\n",a[0],a[3]); return 0; }', output: '9 1' },
    { topicIdx: 10, difficulty: 'Hard', tag: 'Design', q: 'Implement a jump-table calculator using an array of function pointers.', approach: 'O(1) dispatch without switch/if chains.', code: '#include <stdio.h>\nstatic int add(int a,int b){return a+b;} static int sub(int a,int b){return a-b;}\ntypedef int (*Op)(int,int);\nint main(void) { Op ops[]={add,sub}; printf("%d %d\\n", ops[0](8,3), ops[1](8,3)); return 0; }', output: '11 5' },
    { topicIdx: 10, difficulty: 'Expert', tag: 'Algorithm', q: 'Search a sorted array with standard library `bsearch()`.', approach: 'Returns pointer to match or NULL.', code: '#include <stdio.h>\n#include <stdlib.h>\nstatic int cmp(const void *a, const void *b){ int x=*(const int*)a, y=*(const int*)b; return (x>y)-(x<y); }\nint main(void) { int a[]={2,5,8,12}, key=8; int *r=bsearch(&key,a,4,sizeof(int),cmp); printf("idx=%td\\n", r ? r-a : -1); return 0; }', output: 'idx=2' },
    { topicIdx: 11, difficulty: 'Easy', tag: 'Coding', q: 'Set, clear, and toggle bit `k` in an unsigned flag register.', approach: '`|=` set, `&= ~` clear, `^=` toggle.', code: '#include <stdio.h>\nint main(void) { unsigned f=0; f|=(1U<<1); f^=(1U<<0); printf("%u\\n", f); return 0; }', output: '3' },
    { topicIdx: 11, difficulty: 'Medium', tag: 'Interview', q: 'Swap two unsigned integers using XOR without overflow.', approach: 'Works only when `a` and `b` are distinct variables/addresses!', code: '#include <stdio.h>\nint main(void) { unsigned a=5, b=9; a^=b; b^=a; a^=b; printf("%u %u\\n", a, b); return 0; }', output: '9 5' },
    { topicIdx: 11, difficulty: 'Hard', tag: 'Design', q: 'Pack compact flags into a C struct using bitfields.', approach: 'Fits multiple small fields inside 1 byte/word.', code: '#include <stdio.h>\ntypedef struct { unsigned read:1; unsigned write:1; unsigned exec:1; } Perm;\nint main(void) { Perm p={1,0,1}; printf("%u%u%u\\n", p.read, p.write, p.exec); return 0; }', output: '101' },
    { topicIdx: 11, difficulty: 'Expert', tag: 'System', q: 'Extract exact bytes from a 32-bit color hex `0x11223344` using masks & shifts.', approach: 'Portable across both little- and big-endian CPUs (unlike union punning!).', code: '#include <stdio.h>\n#include <stdint.h>\nint main(void) { uint32_t c=0x11223344U; printf("%02x %02x\\n", (c>>24)&0xFFU, c&0xFFU); return 0; }', output: '11 44' }
  ];

  window.LEARNPATH_TRACKS.c = {
    id: 'c',
    name: 'C',
    shortName: 'C',
    lang: 'c',
    tagline: 'Build rock-solid systems intuition: pointers, memory, structs, and UB safety.',
    learnTitle: 'Explore C',
    learnSub: 'Core college & systems C11 concepts verified with gcc — zero guesswork.',
    tutorTitle: 'C tutor',
    tutorSub: 'Ask about any of the 12 C topics, pointers, malloc/free, structs, or file I/O.',
    tutorIntro: 'Hi! I cover all 12 C topics in LearnPath. Ask about printf/scanf, C strings, pointers, malloc/free, structs, File I/O, macros, qsort, or type "what next?".',
    tutorPlaceholder: 'Ask about C (e.g. pointer, malloc, struct, strcmp, macro)...',
    tutorFallback: 'Try asking about printf, sizeof, prototypes, C strings, pointers, malloc/free, structs/unions, File I/O, macros, function pointers, or undefined behavior.',
    notesTitle: 'Built-in C cheat sheet',
    notesSub: 'Format specifiers, pointer traps, malloc hygiene, and UB guards.',
    codeFilename: 'main.c',
    docsBtnLabel: 'Docs ↗',
    docsModalLabel: 'GFG C docs ↗',
    defaultCheatKey: 'basics',
    levelLabels: { Basics: 'C Fundamentals', Core: 'Pointers & Memory', Advanced: 'Advanced Systems C' },
    shortLevelLabels: { Basics: 'Beginner', Core: 'Core', Advanced: 'Advanced' },
    promptChips: [
      ['What next?', 'What should I learn next?'],
      ['Pointers', 'Explain pointer arithmetic'],
      ['malloc/free', 'Explain malloc calloc realloc'],
      ['Strings', 'Explain null terminated C strings'],
      ['Structs', 'Explain struct padding'],
      ['Macros', 'Explain macro traps']
    ],
    resources: [
      { label: 'Beej’s Guide to C', url: 'https://beej.us/guide/bgc/' },
      { label: 'cppreference C Docs', url: 'https://en.cppreference.com/w/c' },
      { label: 'Learn-C.org', url: 'https://www.learn-c.org/' },
      { label: 'GeeksforGeeks C', url: 'https://www.geeksforgeeks.org/c/c-programming-language/' },
      { label: 'GNU C Manual', url: 'https://www.gnu.org/software/gnu-c-manual/' }
    ],
    getDocsUrl: (topic) => `https://www.geeksforgeeks.org/?s=${encodeURIComponent(/\bC\b/.test(topic.title) ? topic.title : 'C ' + topic.title)}`,
    getYtQuery: (topic) => `${topic.title} C programming tutorial`,
    topics,
    questions,
    importantQuestions,
    quickNotes
  };
})();
