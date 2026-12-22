window.LEARNPATH_TRACKS = window.LEARNPATH_TRACKS || {};

(function () {
  const topics = [
    {
      title: 'Java basics & JVM',
      desc: 'Understand JDK/JRE/JVM, main(), compilation, and printing output.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: 'Java compiles source code (.java) into platform-independent bytecode (.class), which the JVM executes anywhere. Every standalone program starts inside `public static void main(String[] args)`.',
      notes: [
        'JDK = compiler (javac) + dev tools; JRE = libraries + JVM runtime.',
        'Class name must match the public filename (`Main.java` → `public class Main`).',
        'System.out.println() adds a newline; printf() formats output.'
      ],
      code: 'class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, LearnPath Java!");\n    }\n}',
      output: 'Hello, LearnPath Java!',
      tip: 'Use `javac Main.java && java Main` to compile and execute from terminal.',
      keys: ['java', 'jvm', 'jdk', 'jre', 'main', 'bytecode']
    },
    {
      title: 'Types, variables & casting',
      desc: 'Primitive types, reference types, var, widening, and narrowing casts.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: 'Java is statically typed with 8 primitives (`byte`, `short`, `int`, `long`, `float`, `double`, `char`, `boolean`) stored as values and objects stored as references.',
      notes: [
        'Integer division truncates (`7 / 2 == 3`); cast to `double` for decimals.',
        'Narrowing casts like `(int) 9.8` require explicit syntax and drop fractions.',
        'Use `L` suffix for long literals and `f` for float literals.'
      ],
      code: 'class Main {\n    public static void main(String[] args) {\n        int a = 7, b = 2;\n        double exact = (double) a / b;\n        System.out.println((a / b) + " | " + exact);\n    }\n}',
      output: '3 | 3.5',
      tip: 'Use `var` for clean local variable inference (Java 10+) while keeping types explicit in APIs.',
      keys: ['primitive', 'variable', 'casting', 'int', 'double', 'var']
    },
    {
      title: 'Control flow & switch',
      desc: 'If/else, loops, enhanced for-each, and modern switch expressions.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: 'Java supports familiar C-style branching and loops plus arrow-syntax switch expressions (Java 14+) that prevent accidental fall-through.',
      notes: [
        'Arrow switch (`case 1 -> "One";`) returns a value with no `break` needed.',
        'Enhanced `for (int x : arr)` cleanly iterates arrays and collections.',
        'Always compare strings with `.equals()`, never `==`.'
      ],
      code: 'class Main {\n    public static void main(String[] args) {\n        int day = 3;\n        String name = switch (day) {\n            case 1 -> "Mon"; case 2 -> "Tue"; case 3 -> "Wed";\n            default -> "Other";\n        };\n        System.out.println(name);\n    }\n}',
      output: 'Wed',
      tip: 'Classic `switch` without `break` falls through into subsequent cases — prefer arrow syntax.',
      keys: ['if', 'switch', 'loop', 'for-each', 'control flow']
    },
    {
      title: 'Arrays & Strings',
      desc: 'Fixed-size arrays, String immutability, String Pool, and StringBuilder.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: 'Arrays hold fixed-length elements of one type. Java `String` objects are immutable and interned in the String Pool, so repeated concatenation in loops should use `StringBuilder`.',
      notes: [
        '`arr.length` is a field; `str.length()` is a method.',
        '`==` checks reference identity on Strings; `.equals()` checks characters.',
        '`StringBuilder` builds text in O(n) total time instead of O(n²).'
      ],
      code: 'class Main {\n    public static void main(String[] args) {\n        StringBuilder sb = new StringBuilder();\n        for (int i = 1; i <= 3; i++) sb.append(i);\n        System.out.println(sb.toString() + " len=" + sb.length());\n    }\n}',
      output: '123 len=3',
      tip: 'Use `Arrays.toString(arr)` when printing an array so you see values instead of memory hash.',
      keys: ['string', 'stringbuilder', 'string pool', 'array', 'equals']
    },
    {
      title: 'Methods & overloading',
      desc: 'Pass-by-value semantics, varargs, recursion, and method overloading.',
      level: 'Basics',
      difficulty: 'Medium',
      lesson: 'Java ALWAYS passes arguments by value — for objects, a copy of the reference is passed. Methods can share a name if parameter lists differ (compile-time overloading).',
      notes: [
        'Overloading differs by parameter count/type (NOT return type alone).',
        '`static` methods belong to the class and can be called without an instance.',
        'Varargs `int... nums` acts like an array inside the method.'
      ],
      code: 'class Main {\n    static int add(int a, int b) { return a + b; }\n    static int add(int a, int b, int c) { return a + b + c; }\n    public static void main(String[] args) {\n        System.out.println(add(2, 3) + " " + add(2, 3, 4));\n    }\n}',
      output: '5 9',
      tip: 'Reassigning an object parameter inside a method does NOT change the caller’s reference.',
      keys: ['method', 'overloading', 'pass by value', 'static', 'varargs']
    },
    {
      title: 'Classes, constructors & encapsulation',
      desc: 'Design objects with private fields, getters/setters, this(), and records.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: 'Encapsulation hides internal state behind `private` fields and exposes validated public methods. Java `record` types (Java 16+) generate immutable data carriers automatically.',
      notes: [
        'Use `this.field = field` to resolve shadowing inside constructors.',
        'Keep fields private so validation invariants cannot be bypassed.',
        '`record Point(int x, int y) {}` auto-generates equals, hashCode, and toString.'
      ],
      code: 'class Main {\n    record User(String name, int age) {}\n    public static void main(String[] args) {\n        User u = new User("Asha", 20);\n        System.out.println(u.name() + " (" + u.age() + ")");\n    }\n}',
      output: 'Asha (20)',
      tip: 'Prefer immutable `record` classes for DTOs and read-only value objects.',
      keys: ['class', 'constructor', 'encapsulation', 'record', 'this', 'oop']
    },
    {
      title: 'Inheritance & polymorphism',
      desc: 'Extend classes, override methods with @Override, and dispatch dynamically.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: 'Java supports single class inheritance via `extends`. Dynamic method dispatch calls the runtime object’s overridden method even through a parent reference.',
      notes: [
        'Always annotate overridden methods with `@Override` to catch typos at compile time.',
        'Call `super(...)` first in subclass constructors to initialize parent state.',
        'Overloading = compile-time polymorphism; overriding = runtime polymorphism.'
      ],
      code: 'class Main {\n    static class Animal { String speak() { return "sound"; } }\n    static class Dog extends Animal { @Override String speak() { return "woof"; } }\n    public static void main(String[] args) {\n        Animal a = new Dog();\n        System.out.println(a.speak());\n    }\n}',
      output: 'woof',
      tip: 'Static and private methods are NOT polymorphic — they bind at compile time.',
      keys: ['inheritance', 'polymorphism', 'override', 'super', 'extends']
    },
    {
      title: 'Interfaces & abstract classes',
      desc: 'Define contracts, default methods, and multiple inheritance of type.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: 'A class can extend only one abstract class, yet implement multiple interfaces. Interfaces express capabilities ("Runnable", "Comparable") cleanly.',
      notes: [
        'Use abstract classes for shared state + partial implementation.',
        'Use interfaces for contracts, loose coupling, and functional lambdas.',
        'Java 8+ interfaces can include `default` and `static` helper methods.'
      ],
      code: 'class Main {\n    interface Greet { String hi(String name); }\n    public static void main(String[] args) {\n        Greet g = n -> "Hi " + n;\n        System.out.println(g.hi("Dev"));\n    }\n}',
      output: 'Hi Dev',
      tip: 'A functional interface has exactly one abstract method and can be written as a lambda.',
      keys: ['interface', 'abstract', 'implements', 'functional interface', 'default']
    },
    {
      title: 'Collections framework',
      desc: 'Choose between ArrayList, HashMap, HashSet, TreeMap, and Deque.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: 'Java Collections give battle-tested data structures. Program against interfaces (`List`, `Map`, `Set`) so implementations can swap easily.',
      notes: [
        '`ArrayList` = O(1) index access; `HashMap`/`HashSet` = O(1) average lookup.',
        '`TreeMap` keeps keys sorted in O(log n); `LinkedHashMap` keeps insertion order.',
        'Override BOTH `equals()` and `hashCode()` together for custom HashMap keys.'
      ],
      code: 'import java.util.*;\nclass Main {\n    public static void main(String[] args) {\n        Map<String, Integer> freq = new HashMap<>();\n        for (String w : List.of("go", "py", "go")) freq.merge(w, 1, Integer::sum);\n        System.out.println(freq.get("go") + " " + freq.get("py"));\n    }\n}',
      output: '2 1',
      tip: '`map.merge(k, 1, Integer::sum)` is the cleanest Java idiom for frequency counting.',
      keys: ['arraylist', 'hashmap', 'hashset', 'collections', 'treemap', 'deque']
    },
    {
      title: 'Generics & Comparable',
      desc: 'Write type-safe reusable classes and custom sorting rules.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: 'Generics catch type mismatches at compile time instead of runtime `ClassCastException`. `Comparable` defines natural ordering; `Comparator` defines external sort rules.',
      notes: [
        'Use wrapper types (`Integer`, not `int`) inside generics.',
        'Bounded wildcards follow PECS: Producer `extends`, Consumer `super`.',
        'Avoid subtraction overflow in comparators — use `Integer.compare(a, b)`.'
      ],
      code: 'import java.util.*;\nclass Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>(List.of("java", "c", "sql"));\n        list.sort(Comparator.comparingInt(String::length));\n        System.out.println(list);\n    }\n}',
      output: '[c, sql, java]',
      tip: 'Always prefer `Integer.compare(a, b)` over `a - b` in comparators.',
      keys: ['generics', 'comparable', 'comparator', 'wildcard', 'pecs']
    },
    {
      title: 'Exception handling',
      desc: 'Checked vs unchecked exceptions, try-with-resources, and custom errors.',
      level: 'Advanced',
      difficulty: 'Medium',
      lesson: 'Checked exceptions (e.g. `IOException`) must be caught or declared with `throws`; unchecked (`RuntimeException`) represent logic bugs. `try-with-resources` auto-closes streams.',
      notes: [
        'Catch most-specific exceptions first, broader ones later.',
        'Prefer `try (var s = ...)` so resources always close safely.',
        'Never swallow exceptions silently with an empty `catch {}` block.'
      ],
      code: 'class Main {\n    static int div(int a, int b) {\n        if (b == 0) throw new IllegalArgumentException("zero");\n        return a / b;\n    }\n    public static void main(String[] args) {\n        try { System.out.println(div(10, 0)); }\n        catch (IllegalArgumentException e) { System.out.println("Caught: " + e.getMessage()); }\n    }\n}',
      output: 'Caught: zero',
      tip: 'Custom exceptions extend `Exception` (checked) or `RuntimeException` (unchecked).',
      keys: ['exception', 'try', 'catch', 'finally', 'checked', 'unchecked']
    },
    {
      title: 'Lambdas & Streams API',
      desc: 'Transform data declaratively with filter, map, reduce, and collect.',
      level: 'Advanced',
      difficulty: 'Hard',
      lesson: 'Streams process sequences as lazy pipelines of intermediate ops (`filter`, `map`, `sorted`) triggered by one terminal op (`toList`, `sum`, `collect`).',
      notes: [
        'A stream can be consumed only once — never reuse it after a terminal op.',
        'Method references (`String::toUpperCase`) keep pipelines concise.',
        'Keep stream operations stateless and free of side effects.'
      ],
      code: 'import java.util.*;\nclass Main {\n    public static void main(String[] args) {\n        int sum = List.of(1, 2, 3, 4, 5).stream()\n            .filter(n -> n % 2 == 0).mapToInt(n -> n * n).sum();\n        System.out.println(sum);\n    }\n}',
      output: '20',
      tip: 'Use `mapToInt` / `sum()` to avoid unnecessary boxing of `Integer` objects.',
      keys: ['stream', 'lambda', 'filter', 'map', 'reduce', 'collect']
    },
    {
      title: 'Optional & null safety',
      desc: 'Express potentially absent return values without NullPointerException.',
      level: 'Advanced',
      difficulty: 'Medium',
      lesson: '`Optional<T>` signals explicitly that a method might return no value, forcing callers to handle absence using `orElse`, `map`, or `orElseThrow`.',
      notes: [
        'Use `Optional` mainly for return types, NOT fields or method parameters.',
        'Avoid blind `.get()` — use `.orElse(default)` or `.orElseGet(supplier)`.',
        '`orElseGet()` evaluates lazily; `orElse()` always evaluates its argument.'
      ],
      code: 'import java.util.*;\nclass Main {\n    public static void main(String[] args) {\n        Optional<String> name = Optional.ofNullable(null);\n        System.out.println(name.map(String::toUpperCase).orElse("GUEST"));\n    }\n}',
      output: 'GUEST',
      tip: 'Remember: `orElse(expensiveFn())` runs `expensiveFn()` even when present — use `orElseGet`.',
      keys: ['optional', 'null', 'npe', 'orelse', 'orelseget']
    },
    {
      title: 'Memory, GC & equals/hashCode',
      desc: 'Stack vs heap, garbage collection, and the hashCode contract.',
      level: 'Advanced',
      difficulty: 'Hard',
      lesson: 'Local primitives and references live on each thread’s stack; objects live on the shared heap managed by the JVM Garbage Collector.',
      notes: [
        'Contract: if `a.equals(b)` is true, `a.hashCode() == b.hashCode()` MUST be true.',
        'Breaking hashCode causes objects to "disappear" inside `HashMap`/`HashSet`.',
        '`final` on a reference prevents reassignment, not mutating the object inside.'
      ],
      code: 'import java.util.*;\nclass Main {\n    record Key(String k) {}\n    public static void main(String[] args) {\n        Set<Key> s = new HashSet<>();\n        s.add(new Key("x"));\n        System.out.println(s.contains(new Key("x")));\n    }\n}',
      output: 'true',
      tip: 'Whenever you override `equals()`, generate `hashCode()` using the exact same fields.',
      keys: ['heap', 'stack', 'gc', 'hashcode', 'equals contract', 'final']
    },
    {
      title: 'Concurrency & threads',
      desc: 'Run parallel tasks with Thread, ExecutorService, synchronized, and AtomicInteger.',
      level: 'Advanced',
      difficulty: 'Hard',
      lesson: 'Java supports multithreading natively. Shared mutable state requires synchronization (`synchronized`, locks, or `java.util.concurrent.atomic`) to prevent race conditions.',
      notes: [
        'Prefer `ExecutorService` thread pools over spawning raw `new Thread()` manually.',
        '`volatile` guarantees visibility across threads, NOT compound atomicity (`x++`).',
        '`AtomicInteger` performs lock-free thread-safe increments via CAS.'
      ],
      code: 'import java.util.concurrent.atomic.AtomicInteger;\nclass Main {\n    public static void main(String[] args) {\n        AtomicInteger c = new AtomicInteger(0);\n        c.addAndGet(5);\n        System.out.println(c.incrementAndGet());\n    }\n}',
      output: '6',
      tip: 'Call `executor.shutdown()` cleanly so non-daemon pool threads don’t hang the JVM.',
      keys: ['thread', 'concurrency', 'volatile', 'synchronized', 'atomic', 'executor']
    }
  ];

  const questions = [
    [0, 'What does javac compile a .java file into?', ['Machine code directly', 'Bytecode (.class)', 'JavaScript', 'SQL'], 1, 'javac outputs JVM bytecode (.class files).', 'Main.java -> javac -> Main.class -> java JVM'],
    [0, 'Which component actually executes Java bytecode?', ['JDK only', 'JVM', 'pip', 'GCC'], 1, 'The Java Virtual Machine interprets/JIT-compiles bytecode.', 'WORA: Write Once, Run Anywhere via JVM.'],
    [0, 'If a file has `public class App`, what must the file be named?', ['Main.java', 'App.java', 'app.class', 'Any name'], 1, 'Public top-level classes must match the filename.', 'public class App -> App.java'],
    [0, 'Which signature is the standard JVM entry point?', ['void start()', 'public static void main(String[] args)', 'int main()', 'static main()'], 1, 'The JVM launches `public static void main(String[] args)`.', 'main must be static so JVM calls it without an instance.'],
    [1, 'What is `7 / 2` in Java?', ['3.5', '3', '4', 'Error'], 1, 'Both operands are int, so Java performs integer division.', '(double) 7 / 2 == 3.5'],
    [1, 'Which of these is NOT a Java primitive type?', ['int', 'boolean', 'String', 'char'], 2, 'String is a reference class, not a primitive.', '8 primitives: byte, short, int, long, float, double, char, boolean'],
    [1, 'Which cast is required when assigning a double to an int?', ['Automatic widening', 'Explicit narrowing `(int)`', 'No cast needed', 'Impossible'], 1, 'Double -> int may lose precision so Java requires `(int)`.', 'int x = (int) 9.8; // 9'],
    [1, 'What suffix marks a 64-bit long literal?', ['f', 'd', 'L', 'u'], 2, 'Use uppercase `L` to distinguish from digit `1`.', 'long big = 10_000_000_000L;'],
    [2, 'How should you compare two String values for identical text?', ['==', 'equals()', 'compare()', '=== '], 1, '== compares memory references; .equals() compares characters.', '"hi".equals(s)  // null-safe!'],
    [2, 'What happens in a classic switch case if you forget `break`?', ['Compiler error', 'Fall-through into the next case', 'Exits JVM', 'Skips default'], 1, 'Classic switch falls through; arrow `->` syntax prevents it.', 'case 1 -> "One"; // no fall-through'],
    [2, 'Which loop executes its body at least once even if condition is false?', ['for', 'while', 'do-while', 'for-each'], 2, 'do-while checks its condition at the bottom.', 'do { ... } while (cond);'],
    [2, 'Which Java 14+ switch form returns a value directly?', ['switch expression with `->`', 'goto switch', 'match()', 'select switch'], 0, 'Arrow switch expressions evaluate cleanly to a result.', 'String s = switch(x) { case 1 -> "A"; default -> "B"; };'],
    [3, 'Why is StringBuilder faster than String `+=` inside a loop?', ['It is mutable so avoids creating O(n) copies', 'It runs on GPU', 'It skips Unicode', 'It uses HashMap'], 0, 'String is immutable, making loop `+=` O(n²).', 'StringBuilder appends in amortized O(1).'],
    [3, 'How do you read the length of an array vs a String?', ['arr.length() and str.length', 'arr.length and str.length()', 'Both use .size()', 'Both use len()'], 1, 'Array uses field `.length`; String uses method `.length()`.', 'a.length | s.length() | list.size()'],
    [3, 'What prints `true` for two literals `String a = "hi"; String b = "hi";`?', ['a == b (String Pool interns literals)', 'Never true', 'Only with `new String`', 'Only in arrays'], 0, 'String literals share one pooled instance, though `.equals()` is still required in general.', 'new String("hi") == new String("hi") is FALSE!'],
    [3, 'Which helper prints array elements readably?', ['arr.toString()', 'Arrays.toString(arr)', 'String(arr)', 'Print.array(arr)'], 1, 'Default array toString() prints type hash like `[I@1b6d3586`.', 'Arrays.toString(new int[]{1,2}) -> "[1, 2]"'],
    [4, 'Java passes method arguments using:', ['Pass by reference', 'Always pass by value (copies reference for objects)', 'Copy-on-write', 'Pointers only'], 1, 'Objects can mutate via copied reference, but reassigning the param doesn’t affect caller.', 'void f(List l) { l = null; } // caller unaffected'],
    [4, 'Can two methods differ ONLY by return type (same params)?', ['Yes', 'No — compile error', 'Only static methods', 'Only constructors'], 1, 'Overload resolution depends on parameter signature, not return type.', 'int f(int x) vs double f(int x) -> invalid'],
    [4, 'Which syntax defines variable-length arguments?', ['int* nums', 'int... nums', '...int nums', 'varargs<int>'], 1, 'Varargs must be the last parameter in a method.', 'static int sum(int... nums)'],
    [4, 'A `static` method can directly access:', ['Instance fields without an object', 'Only static members directly', 'Private locals of main()', 'Subclass overrides'], 1, 'Static context has no `this` reference.', 'Use an object instance to access non-static fields.'],
    [5, 'What keyword prevents external classes from directly modifying a field?', ['public', 'private', 'static', 'void'], 1, 'private restricts visibility to the declaring class.', 'private int balance;'],
    [5, 'What does Java 16+ `record Point(int x, int y) {}` auto-generate?', ['Mutable setters', 'Constructor, accessors x()/y(), equals, hashCode, toString', 'SQL table', 'Thread pool'], 1, 'Records are concise immutable data carriers.', 'Point p = new Point(2, 3); p.x();'],
    [5, 'What keyword calls another constructor in the same class?', ['super()', 'this()', 'self()', 'new()'], 1, '`this(...)` chains constructors; `super(...)` invokes parent.', 'Must be the first statement in the constructor.'],
    [5, 'Can a `record` extend another class?', ['Yes', 'No (implicitly final, extends java.lang.Record)', 'Only abstract classes', 'Only Object'], 1, 'Records can implement interfaces, not extend classes.', 'record User(String name) implements Serializable {}'],
    [6, 'Does Java allow a class to extend multiple classes?', ['Yes', 'No — single class inheritance only', 'Up to 3 classes', 'Only static classes'], 1, 'Avoids diamond ambiguity; implement multiple interfaces instead.', 'class D extends A implements B, C {}'],
    [6, 'What type of polymorphism is method overriding?', ['Compile-time', 'Runtime (dynamic dispatch)', 'Static', 'Generic'], 1, 'The JVM selects the method based on the runtime object type.', 'Animal a = new Dog(); a.speak(); // "woof"'],
    [6, 'Why add `@Override` above an overridden method?', ['Required to run', 'Compiler verifies signature matches parent method', 'Speeds up GC', 'Makes it static'], 1, 'Catches accidental overloading/typos immediately.', '@Override public String toString()'],
    [6, 'Which keyword prevents a class from being subclassed?', ['static', 'private', 'final', 'const'], 2, '`final class` cannot be extended; `final method` cannot be overridden.', 'String is a final class in Java.'],
    [7, 'When should you prefer an interface over an abstract class?', ['When defining a capability contract across unrelated classes', 'When storing mutable instance fields', 'When constructors are needed', 'Never'], 0, 'Classes can implement multiple interfaces.', 'interface Flyable { void fly(); }'],
    [7, 'What is a Functional Interface?', ['Interface with zero methods', 'Interface with exactly one abstract method', 'Class with static methods', 'Final abstract class'], 1, 'Enables concise lambda expressions.', '@FunctionalInterface interface Calc { int op(int a, int b); }'],
    [7, 'Are fields declared inside a Java interface mutable?', ['Yes', 'No — implicitly public static final constants', 'Only ints', 'Only default'], 1, 'Interfaces cannot carry mutable per-instance state.', 'int MAX = 10; // public static final'],
    [7, 'Can an abstract class contain concrete (implemented) methods?', ['No', 'Yes — plus constructors and fields', 'Only static', 'Only private'], 1, 'Abstract classes blend shared base code with abstract hooks.', 'abstract class Base { void log(){} abstract void run(); }'],
    [8, 'Which Map maintains keys in sorted natural order?', ['HashMap', 'LinkedHashMap', 'TreeMap', 'Hashtable'], 2, 'TreeMap uses a Red-Black tree giving O(log n) sorted keys.', 'LinkedHashMap = insertion order; HashMap = unordered'],
    [8, 'What is the average lookup time of HashMap.get()?', ['O(n)', 'O(1)', 'O(log n)', 'O(n log n)'], 1, 'Hashing locates the bucket in constant average time.', 'Worst case in Java 8+ treeifies large buckets to O(log n).'],
    [8, 'Which Collection disallows duplicate elements?', ['ArrayList', 'LinkedList', 'HashSet', 'ArrayDeque'], 2, 'Set implementations store unique elements only.', 'new HashSet<>(list) removes duplicates.'],
    [8, 'Which List gives O(1) random access by index?', ['ArrayList', 'LinkedList', 'HashSet', 'PriorityQueue'], 0, 'ArrayList is backed by a contiguous resizing array.', 'LinkedList.get(i) walks O(i) nodes.'],
    [9, 'Which type works inside `List<...>`?', ['List<int>', 'List<Integer>', 'List<double>', 'List<char>'], 1, 'Java generics erase to Object, requiring wrapper types.', 'int -> Integer, double -> Double, char -> Character'],
    [9, 'Difference between Comparable and Comparator?', ['Identical', 'Comparable defines natural order inside the class; Comparator defines external rules', 'Comparator cannot sort strings', 'Comparable uses lambdas'], 1, 'One class can have many Comparators (by name, age, score).', 'Comparator.comparingInt(Student::marks)'],
    [9, 'What does PECS stand for in generics?', ['Public Extends Class Super', 'Producer Extends, Consumer Super', 'Private Enum Class Static', 'Pass Every Cast Safely'], 1, 'Read from `? extends T`, write into `? super T`.', 'copy(List<? super T> dst, List<? extends T> src)'],
    [9, 'Why avoid `return a.val - b.val;` inside a Comparator?', ['Slow', 'Can overflow for large negative/positive ints', 'Syntax error', 'Returns float'], 1, 'Use `Integer.compare(a.val, b.val)` to stay overflow-safe.', 'MIN_VALUE - 1 overflows to positive!'],
    [10, 'Which exception category MUST be caught or declared with `throws`?', ['Unchecked (RuntimeException)', 'Checked (e.g. IOException)', 'Error only', 'None'], 1, 'The compiler enforces handling checked exceptions.', 'void read() throws IOException'],
    [10, 'Why use `try-with-resources`?', ['Faster loops', 'Automatically closes AutoCloseable resources even on exception', 'Skips catch blocks', 'Replaces finally forever'], 1, 'Prevents leaked files/sockets/connections.', 'try (var br = Files.newBufferedReader(p)) { ... }'],
    [10, 'If both try and catch execute a `return`, does `finally` still run?', ['No', 'Yes — finally runs before returning (unless JVM exits)', 'Only on errors', 'Only without return'], 1, 'Avoid putting `return` inside finally because it masks exceptions.', 'finally executes cleanup reliably.'],
    [10, 'Which order must multiple catch blocks follow?', ['Exception first', 'Most specific subclass first, broader superclass last', 'Alphabetical', 'Any order'], 1, 'Putting `Exception` first makes later blocks unreachable.', 'catch (FileNotFoundException e) ... catch (IOException e)'],
    [11, 'What happens if you call a terminal op twice on the same Stream?', ['Re-runs cleanly', 'Throws IllegalStateException', 'Returns empty', 'Runs in parallel'], 1, 'Streams are single-use pipelines.', 'Create a fresh stream from the source collection.'],
    [11, 'Are Stream intermediate ops like `filter()` and `map()` eager or lazy?', ['Eager', 'Lazy (execute only when a terminal op runs)', 'Parallel always', 'Cached'], 1, 'Laziness enables short-circuiting like `findFirst()`.', 'No terminal op = nothing executes!'],
    [11, 'Which method turns a Stream<String> into an unmodifiable List (Java 16+)?', ['.toList()', '.asList()', '.array()', '.freeze()'], 0, '`.toList()` is shorter than `.collect(Collectors.toList())`.', 'list.stream().filter(...).toList()'],
    [11, 'Which functional interface accepts one arg and returns boolean?', ['Consumer', 'Supplier', 'Predicate', 'Function'], 2, 'Predicate powers `stream.filter(...)`.', 'Predicate<T>: T -> boolean'],
    [12, 'Difference between `orElse(fn())` and `orElseGet(() -> fn())`?', ['Identical', 'orElse always calls fn(); orElseGet only calls when empty', 'orElseGet is eager', 'orElse throws'], 1, 'Prefer `orElseGet` for expensive fallback computation.', 'opt.orElseGet(this::loadDefault)'],
    [12, 'Where is `Optional<T>` best used?', ['Entity fields', 'Method parameters', 'Method return types that may be absent', 'Array indices'], 2, 'Optional was designed specifically for return values.', 'Optional<User> findById(long id)'],
    [12, 'Which call safely transforms a present Optional value?', ['map()', 'get()', 'of()', 'empty()'], 0, '`map()` skips transformation and returns empty if absent.', 'opt.map(String::trim).orElse("")'],
    [12, 'What does `Optional.of(null)` do?', ['Returns Optional.empty()', 'Throws NullPointerException immediately', 'Returns ""', 'Compiles out'], 1, 'Use `Optional.ofNullable(val)` when input may be null.', 'Optional.ofNullable(maybeNull)'],
    [13, 'If two objects satisfy `a.equals(b) == true`, what must hold?', ['a == b', 'a.hashCode() == b.hashCode()', 'a.toString() == b.toString()', 'Nothing'], 1, 'Hash-based collections rely on equal objects sharing a hash code.', 'Equal objects MUST have equal hashCodes!'],
    [13, 'Where are Java object instances allocated?', ['Stack', 'Heap', 'CPU registers only', 'String Pool only'], 1, 'Heap holds objects managed by GC; stack holds call frames.', 'Local reference var sits on stack -> points to Heap object.'],
    [13, 'Does `final List<String> list = new ArrayList<>();` stop `list.add("x")`?', ['Yes', 'No — final locks the reference, not internal contents', 'Throws IOException', 'Only in static'], 1, 'Use `List.of(...)` for true immutability.', 'final stops `list = new ArrayList<>()`.'],
    [13, 'What does GC reclaim automatically?', ['Open DB sockets', 'Unreachable Heap objects', 'Disk files', 'Static classes immediately'], 1, 'Resources like files/sockets still need `try-with-resources`.', 'GC manages memory, not OS file handles.'],
    [14, 'Does `volatile int count` make `count++` thread-safe?', ['Yes', 'No — count++ is read-modify-write (use AtomicInteger)', 'Only on Linux', 'Always'], 1, '`volatile` ensures visibility, NOT atomicity of compound ops.', 'Use AtomicInteger.incrementAndGet().'],
    [14, 'Which utility reuses a fixed pool of worker threads?', ['Thread.sleep', 'ExecutorService (Executors.newFixedThreadPool)', 'HashMap', 'Optional'], 1, 'Pooling avoids expensive thread creation per task.', 'try/finally -> executor.shutdown()'],
    [14, 'Difference between `start()` and `run()` on a Thread?', ['None', 'start() spawns a new OS thread; run() executes on the current thread', 'run() is faster parallel', 'start() blocks forever'], 1, 'Always call `thread.start()` to run concurrently.', 't.start() -> new call stack'],
    [14, 'Which class handles safe concurrent map updates without locking the whole map?', ['HashMap', 'ConcurrentHashMap', 'TreeMap', 'LinkedHashMap'], 1, 'ConcurrentHashMap uses fine-grained bucket locking / CAS.', 'Avoid unsynchronized HashMap across threads.']
  ];

  const quickNotes = {
    core: {
      label: 'Core',
      topicIdx: 0,
      items: [
        ['JDK / JVM', '<code>javac</code> compiles <code>.java</code> → bytecode; JVM executes it.'],
        ['String compare', 'Always use <code>.equals()</code>, never <code>==</code>.'],
        ['StringBuilder', 'Use inside loops for <code>O(n)</code> string building.'],
        ['Records', '<code>record User(String name) {}</code> = immutable data class.']
      ]
    },
    oop: {
      label: 'OOP',
      topicIdx: 6,
      items: [
        ['Inheritance', 'Single class (<code>extends</code>), multiple interfaces (<code>implements</code>).'],
        ['Polymorphism', 'Overload = compile-time; Override = runtime dispatch.'],
        ['Pass by value', 'Always passes a copy (of primitive or object reference).'],
        ['final keyword', 'Class: no extend · Method: no override · Field: no reassign.']
      ]
    },
    collections: {
      label: 'Collections',
      topicIdx: 8,
      items: [
        ['List', '<code>ArrayList</code> (O(1) index) vs <code>LinkedList</code>.'],
        ['Map', '<code>HashMap</code> (O(1)) · <code>TreeMap</code> (sorted) · <code>LinkedHashMap</code> (order).'],
        ['Freq idiom', '<code>map.merge(k, 1, Integer::sum)</code>.'],
        ['Sort safe', 'Use <code>Integer.compare(a, b)</code> — never <code>a - b</code>.']
      ]
    },
    streams: {
      label: 'Streams',
      topicIdx: 11,
      items: [
        ['Pipeline', 'Source → lazy intermediate (<code>filter/map</code>) → terminal (<code>toList/sum</code>).'],
        ['Single use', 'Consume a stream once; re-create from collection to run again.'],
        ['Optional', 'Use for returns; prefer <code>orElseGet()</code> over eager <code>orElse()</code>.'],
        ['Exceptions', 'Use <code>try-with-resources</code> for files/streams.']
      ]
    },
    jvm: {
      label: 'JVM & Threads',
      topicIdx: 14,
      items: [
        ['Contract', 'Equal objects MUST return the same <code>hashCode()</code>.'],
        ['volatile', 'Fixes visibility across threads, NOT <code>count++</code> atomicity.'],
        ['Atomic', '<code>AtomicInteger</code> handles lock-free thread-safe counters.'],
        ['Pools', 'Prefer <code>ExecutorService</code> and <code>ConcurrentHashMap</code>.']
      ]
    }
  };

  const importantQuestions = [
    // 0: Basics & JVM
    { topicIdx: 0, difficulty: 'Easy', tag: 'Exam', q: 'Print formatted output with name and GPA to 2 decimal places.', approach: 'Use System.out.printf with %.2f.', code: 'class Main {\n    public static void main(String[] args) {\n        System.out.printf("%s: %.2f%n", "Asha", 9.156);\n    }\n}', output: 'Asha: 9.16' },
    { topicIdx: 0, difficulty: 'Medium', tag: 'Coding', q: 'Read and sum an array of numeric command-line style string arguments.', approach: 'Parse each string using Integer.parseInt().', code: 'class Main {\n    public static void main(String[] args) {\n        String[] in = {"10", "20", "30"};\n        int sum = 0;\n        for (String s : in) sum += Integer.parseInt(s);\n        System.out.println(sum);\n    }\n}', output: '60' },
    { topicIdx: 0, difficulty: 'Hard', tag: 'Interview', q: 'Show static initializer block execution order vs constructor and main().', approach: 'Static blocks run once on class load, before main() and before any constructor.', code: 'class Main {\n    static { System.out.print("S->"); }\n    Main() { System.out.print("C->"); }\n    public static void main(String[] args) {\n        System.out.print("M->"); new Main(); System.out.println("E");\n    }\n}', output: 'S->M->C->E' },
    { topicIdx: 0, difficulty: 'Expert', tag: 'Deep dive', q: 'Inspect JVM version and classloader name at runtime.', approach: 'Query System.getProperty("java.specification.version") and Class.getClassLoader().', code: 'class Main {\n    public static void main(String[] args) {\n        System.out.println(Main.class.getSimpleName() + ":" + (Main.class.getClassLoader() != null));\n    }\n}', output: 'Main:true' },
    // 1: Types
    { topicIdx: 1, difficulty: 'Easy', tag: 'Coding', q: 'Swap two ints using arithmetic without a temp variable.', approach: 'Add/subtract carefully (or prefer temp/XOR in production).', code: 'class Main {\n    public static void main(String[] args) {\n        int a = 5, b = 9; a = a + b; b = a - b; a = a - b;\n        System.out.println(a + " " + b);\n    }\n}', output: '9 5' },
    { topicIdx: 1, difficulty: 'Medium', tag: 'Exam', q: 'Demonstrate Integer caching quirk (-128 to 127) vs values outside cache.', approach: 'Autoboxed Integers inside [-128,127] share cached instances; outside do not.', code: 'class Main {\n    public static void main(String[] args) {\n        Integer a = 127, b = 127, x = 200, y = 200;\n        System.out.println((a == b) + " " + (x == y) + " " + x.equals(y));\n    }\n}', output: 'true false true' },
    { topicIdx: 1, difficulty: 'Hard', tag: 'Interview', q: 'Prevent integer overflow when averaging two huge ints near Integer.MAX_VALUE.', approach: 'Compute lo + (hi - lo) / 2 instead of (lo + hi) / 2.', code: 'class Main {\n    public static void main(String[] args) {\n        int lo = 2_000_000_000, hi = 2_100_000_000;\n        System.out.println(lo + (hi - lo) / 2);\n    }\n}', output: '2050000000' },
    { topicIdx: 1, difficulty: 'Expert', tag: 'Deep dive', q: 'Use BigDecimal with String constructor for exact decimal currency math.', approach: 'new BigDecimal("0.1") avoids binary floating-point rounding drift.', code: 'import java.math.BigDecimal;\nclass Main {\n    public static void main(String[] args) {\n        BigDecimal s = new BigDecimal("0.1").add(new BigDecimal("0.2"));\n        System.out.println(s.compareTo(new BigDecimal("0.3")) == 0);\n    }\n}', output: 'true' },
    // 2: Control flow
    { topicIdx: 2, difficulty: 'Easy', tag: 'Coding', q: 'Sum even numbers from 1 to 10 using a loop.', approach: 'Step i += 2 from 2 to 10.', code: 'class Main {\n    public static void main(String[] args) {\n        int s = 0;\n        for (int i = 2; i <= 10; i += 2) s += i;\n        System.out.println(s);\n    }\n}', output: '30' },
    { topicIdx: 2, difficulty: 'Medium', tag: 'Coding', q: 'Map numeric score to letter grade using arrow switch expression.', approach: 'Divide score by 10 and match grouped case labels.', code: 'class Main {\n    public static void main(String[] args) {\n        int sc = 87;\n        String g = switch (sc / 10) { case 10, 9 -> "A"; case 8 -> "B"; case 7 -> "C"; default -> "F"; };\n        System.out.println(g);\n    }\n}', output: 'B' },
    { topicIdx: 2, difficulty: 'Hard', tag: 'Interview', q: 'Break out of nested loops cleanly using a labeled break.', approach: 'Place `outer:` before the outer loop and execute `break outer;`.', code: 'class Main {\n    public static void main(String[] args) {\n        int found = -1;\n        outer:\n        for (int i = 0; i < 3; i++)\n            for (int j = 0; j < 3; j++)\n                if (i * j == 2) { found = i * 10 + j; break outer; }\n        System.out.println(found);\n    }\n}', output: '12' },
    { topicIdx: 2, difficulty: 'Expert', tag: 'Design', q: 'Use pattern matching for switch (Java 21) to inspect Object types cleanly.', approach: 'Switch directly on Object types using `case String s -> ...` and guards.', code: 'class Main {\n    static String fmt(Object o) {\n        return switch (o) {\n            case Integer i when i > 0 -> "pos:" + i;\n            case String s -> "str:" + s.length();\n            case null -> "null";\n            default -> "other";\n        };\n    }\n    public static void main(String[] args) { System.out.println(fmt(7) + " " + fmt("hi")); }\n}', output: 'pos:7 str:2' },
    // 3: Arrays & Strings
    { topicIdx: 3, difficulty: 'Easy', tag: 'Coding', q: 'Reverse a string using StringBuilder.', approach: 'new StringBuilder(s).reverse().toString().', code: 'class Main {\n    public static void main(String[] args) {\n        System.out.println(new StringBuilder("java").reverse());\n    }\n}', output: 'avaj' },
    { topicIdx: 3, difficulty: 'Medium', tag: 'Interview', q: 'Check whether two strings are anagrams using a 26-bucket int array.', approach: 'Increment for s1, decrement for s2, verify all counts return to 0.', code: 'class Main {\n    static boolean ana(String a, String b) {\n        if (a.length() != b.length()) return false;\n        int[] c = new int[26];\n        for (int i = 0; i < a.length(); i++) { c[a.charAt(i) - \'a\']++; c[b.charAt(i) - \'a\']--; }\n        for (int x : c) if (x != 0) return false;\n        return true;\n    }\n    public static void main(String[] args) { System.out.println(ana("listen", "silent")); }\n}', output: 'true' },
    { topicIdx: 3, difficulty: 'Hard', tag: 'Interview', q: 'Rotate an int array right by k positions in-place using 3 reversals.', approach: 'Reverse all, reverse [0..k-1], reverse [k..n-1] in O(n) time, O(1) space.', code: 'import java.util.*;\nclass Main {\n    static void rev(int[] a, int l, int r) { while (l < r) { int t = a[l]; a[l++] = a[r]; a[r--] = t; } }\n    public static void main(String[] args) {\n        int[] a = {1,2,3,4,5}; int k = 2 % a.length;\n        rev(a, 0, 4); rev(a, 0, k - 1); rev(a, k, 4);\n        System.out.println(Arrays.toString(a));\n    }\n}', output: '[4, 5, 1, 2, 3]' },
    { topicIdx: 3, difficulty: 'Expert', tag: 'Deep dive', q: 'Demonstrate String Pool identity vs `new String()` heap copy and `.intern()`.', approach: 'Calling `.intern()` returns the canonical pooled reference.', code: 'class Main {\n    public static void main(String[] args) {\n        String a = "ok", b = new String("ok");\n        System.out.println((a == b) + " " + (a == b.intern()));\n    }\n}', output: 'false true' },
    // 4: Methods
    { topicIdx: 4, difficulty: 'Easy', tag: 'Coding', q: 'Write a varargs method returning the maximum integer.', approach: 'Iterate `int... nums` tracking max value.', code: 'class Main {\n    static int max(int... ns) {\n        int m = ns[0]; for (int x : ns) if (x > m) m = x; return m;\n    }\n    public static void main(String[] args) { System.out.println(max(3, 9, 4, 7)); }\n}', output: '9' },
    { topicIdx: 4, difficulty: 'Medium', tag: 'Interview', q: 'Prove Java passes object references by value (mutation vs reassignment).', approach: 'Mutating array contents persists; reassigning parameter variable does not.', code: 'class Main {\n    static void test(int[] a) { a[0] = 99; a = new int[]{0}; }\n    public static void main(String[] args) {\n        int[] x = {1}; test(x); System.out.println(x[0]);\n    }\n}', output: '99' },
    { topicIdx: 4, difficulty: 'Hard', tag: 'Exam', q: 'Compute fast exponentiation pow(x, n) recursively in O(log n).', approach: 'Square the half-power result instead of multiplying n times.', code: 'class Main {\n    static long pow(long x, int n) {\n        if (n == 0) return 1;\n        long h = pow(x, n / 2);\n        return n % 2 == 0 ? h * h : h * h * x;\n    }\n    public static void main(String[] args) { System.out.println(pow(2, 10)); }\n}', output: '1024' },
    { topicIdx: 4, difficulty: 'Expert', tag: 'Deep dive', q: 'Show overload resolution priority between exact primitive, widening, and autoboxing.', approach: 'Java picks exact -> widen -> box -> varargs.', code: 'class Main {\n    static String f(long x) { return "widen"; }\n    static String f(Integer x) { return "box"; }\n    public static void main(String[] args) { System.out.println(f(5)); }\n}', output: 'widen' },
    // 5: Classes
    { topicIdx: 5, difficulty: 'Easy', tag: 'Exam', q: 'Encapsulate a BankAccount with private balance and validated deposit.', approach: 'Reject negative deposits inside deposit().', code: 'class Main {\n    static class Acct { private int b; void dep(int a) { if (a > 0) b += a; } int get() { return b; } }\n    public static void main(String[] args) { var a = new Acct(); a.dep(50); a.dep(-5); System.out.println(a.get()); }\n}', output: '50' },
    { topicIdx: 5, difficulty: 'Medium', tag: 'Coding', q: 'Use constructor chaining with `this(...)` to supply defaults.', approach: 'Delegate single-arg constructor to full constructor.', code: 'class Main {\n    static class Box { int w, h; Box(int w) { this(w, w); } Box(int w, int h) { this.w = w; this.h = h; } }\n    public static void main(String[] args) { Box b = new Box(4); System.out.println(b.w * b.h); }\n}', output: '16' },
    { topicIdx: 5, difficulty: 'Hard', tag: 'Design', q: 'Build a thread-safe lazy Singleton using static holder idiom.', approach: 'Inner static class initializes lazily and safely via JVM classloading.', code: 'class Main {\n    static class S { private S() {} private static class H { static final S I = new S(); } static S get() { return H.I; } }\n    public static void main(String[] args) { System.out.println(S.get() == S.get()); }\n}', output: 'true' },
    { topicIdx: 5, difficulty: 'Expert', tag: 'Design', q: 'Add a compact validating constructor to a Java record.', approach: 'Validate fields before implicit assignment inside `public Range { ... }`.', code: 'class Main {\n    record Range(int lo, int hi) { Range { if (lo > hi) throw new IllegalArgumentException(); } }\n    public static void main(String[] args) { System.out.println(new Range(1, 5).hi()); }\n}', output: '5' },
    // 6: Inheritance
    { topicIdx: 6, difficulty: 'Easy', tag: 'Exam', q: 'Override toString() in a Student class.', approach: 'Use @Override public String toString() for readable prints.', code: 'class Main {\n    static class Stu { String n; Stu(String n){this.n=n;} @Override public String toString(){return "Stu:"+n;} }\n    public static void main(String[] args) { System.out.println(new Stu("Asha")); }\n}', output: 'Stu:Asha' },
    { topicIdx: 6, difficulty: 'Medium', tag: 'Interview', q: 'Demonstrate polymorphic dispatch across an array of Shape subclasses.', approach: 'Loop over Shape[] calling area() without instanceof checks.', code: 'class Main {\n    abstract static class Sh { abstract int area(); }\n    static class Sq extends Sh { int s; Sq(int s){this.s=s;} int area(){return s*s;} }\n    static class Rc extends Sh { int w,h; Rc(int w,int h){this.w=w;this.h=h;} int area(){return w*h;} }\n    public static void main(String[] args) {\n        int tot = 0; for (Sh s : new Sh[]{new Sq(3), new Rc(2,4)}) tot += s.area();\n        System.out.println(tot);\n    }\n}', output: '17' },
    { topicIdx: 6, difficulty: 'Hard', tag: 'Interview', q: 'Show static method hiding vs instance method overriding.', approach: 'Static methods bind to the reference type, NOT the runtime object.', code: 'class Main {\n    static class P { static String s(){return "P";} String i(){return "P";} }\n    static class C extends P { static String s(){return "C";} String i(){return "C";} }\n    public static void main(String[] args) { P ref = new C(); System.out.println(ref.s() + ":" + ref.i()); }\n}', output: 'P:C' },
    { topicIdx: 6, difficulty: 'Expert', tag: 'Design', q: 'Restrict an inheritance hierarchy using sealed classes (Java 17+).', approach: 'Declare `sealed interface ... permits A, B` for exhaustive switch checks.', code: 'class Main {\n    sealed interface Res permits Ok, Err {}\n    record Ok(int v) implements Res {}\n    record Err(String m) implements Res {}\n    public static void main(String[] args) {\n        Res r = new Ok(42);\n        System.out.println(r instanceof Ok o ? o.v() : -1);\n    }\n}', output: '42' },
    // 7: Interfaces
    { topicIdx: 7, difficulty: 'Easy', tag: 'Coding', q: 'Implement a custom Functional Interface with a lambda expression.', approach: 'Single abstract method maps directly to `(a, b) -> ...`.', code: 'class Main {\n    @FunctionalInterface interface Op { int apply(int a, int b); }\n    public static void main(String[] args) { Op mul = (a, b) -> a * b; System.out.println(mul.apply(6, 7)); }\n}', output: '42' },
    { topicIdx: 7, difficulty: 'Medium', tag: 'Interview', q: 'Resolve a diamond conflict when implementing two interfaces with identical default methods.', approach: 'Override the method and call `A.super.hi()` explicitly.', code: 'class Main {\n    interface A { default String hi() { return "A"; } }\n    interface B { default String hi() { return "B"; } }\n    static class C implements A, B { public String hi() { return A.super.hi() + B.super.hi(); } }\n    public static void main(String[] args) { System.out.println(new C().hi()); }\n}', output: 'AB' },
    { topicIdx: 7, difficulty: 'Hard', tag: 'Design', q: 'Apply the Strategy pattern using a swappable Discount interface.', approach: 'Inject interface behavior instead of hardcoding if/else branches.', code: 'class Main {\n    interface Disc { int calc(int p); }\n    static int bill(int p, Disc d) { return d.calc(p); }\n    public static void main(String[] args) { System.out.println(bill(100, p -> p - 15)); }\n}', output: '85' },
    { topicIdx: 7, difficulty: 'Expert', tag: 'Design', q: 'Compose multiple Function<Integer,Integer> transforms via andThen().', approach: 'Build reusable functional pipelines dynamically.', code: 'import java.util.function.Function;\nclass Main {\n    public static void main(String[] args) {\n        Function<Integer,Integer> dbl = x -> x * 2, inc = x -> x + 1;\n        System.out.println(dbl.andThen(inc).apply(5));\n    }\n}', output: '11' },
    // 8: Collections
    { topicIdx: 8, difficulty: 'Easy', tag: 'Coding', q: 'Count word frequencies using HashMap.merge().', approach: 'freq.merge(w, 1, Integer::sum) handles missing keys automatically.', code: 'import java.util.*;\nclass Main {\n    public static void main(String[] args) {\n        Map<String,Integer> m = new TreeMap<>();\n        for (String w : List.of("b","a","b")) m.merge(w, 1, Integer::sum);\n        System.out.println(m);\n    }\n}', output: '{a=1, b=2}' },
    { topicIdx: 8, difficulty: 'Medium', tag: 'Interview', q: 'Implement Two Sum in O(n) using HashMap.', approach: 'Store value -> index and check containsKey(target - nums[i]).', code: 'import java.util.*;\nclass Main {\n    public static void main(String[] args) {\n        int[] a = {2, 7, 11, 15}; int t = 9;\n        Map<Integer,Integer> m = new HashMap<>();\n        for (int i = 0; i < a.length; i++) {\n            if (m.containsKey(t - a[i])) { System.out.println(m.get(t - a[i]) + "," + i); break; }\n            m.put(a[i], i);\n        }\n    }\n}', output: '0,1' },
    { topicIdx: 8, difficulty: 'Hard', tag: 'Interview', q: 'Build a fixed-capacity LRU cache by extending LinkedHashMap.', approach: 'Enable accessOrder=true and override removeEldestEntry().', code: 'import java.util.*;\nclass Main {\n    public static void main(String[] args) {\n        var lru = new LinkedHashMap<String,Integer>(2, 0.75f, true) {\n            protected boolean removeEldestEntry(Map.Entry<String,Integer> e) { return size() > 2; }\n        };\n        lru.put("a", 1); lru.put("b", 2); lru.get("a"); lru.put("c", 3);\n        System.out.println(lru.keySet());\n    }\n}', output: '[a, c]' },
    { topicIdx: 8, difficulty: 'Expert', tag: 'Algorithm', q: 'Find k largest elements using a min-heap PriorityQueue of size k.', approach: 'Keep heap size bounded to k; poll smallest when size > k for O(n log k).', code: 'import java.util.*;\nclass Main {\n    public static void main(String[] args) {\n        PriorityQueue<Integer> pq = new PriorityQueue<>();\n        for (int x : new int[]{9, 1, 7, 3, 8}) { pq.offer(x); if (pq.size() > 2) pq.poll(); }\n        System.out.println(pq.poll() + " " + pq.poll());\n    }\n}', output: '8 9' },
    // 9: Generics
    { topicIdx: 9, difficulty: 'Easy', tag: 'Coding', q: 'Write a generic Pair<A, B> class holding two typed values.', approach: 'Use type parameters <A, B> (or a generic record).', code: 'class Main {\n    record Pair<A,B>(A first, B second) {}\n    public static void main(String[] args) { var p = new Pair<>("id", 7); System.out.println(p.first() + "=" + p.second()); }\n}', output: 'id=7' },
    { topicIdx: 9, difficulty: 'Medium', tag: 'Interview', q: 'Sort custom objects by score descending then name ascending.', approach: 'Chain Comparator.comparingInt(...).reversed().thenComparing(...).', code: 'import java.util.*;\nclass Main {\n    record S(String n, int sc) {}\n    public static void main(String[] args) {\n        var l = new ArrayList<>(List.of(new S("Zara",90), new S("Asha",90), new S("Dev",80)));\n        l.sort(Comparator.comparingInt(S::sc).reversed().thenComparing(S::n));\n        System.out.println(l.get(0).n() + " " + l.get(1).n());\n    }\n}', output: 'Asha Zara' },
    { topicIdx: 9, difficulty: 'Hard', tag: 'Deep dive', q: 'Sum any List of Numbers (Integer, Double, etc.) using `? extends Number`.', approach: 'Covariant producer wildcard accepts List<Integer> and List<Double>.', code: 'import java.util.*;\nclass Main {\n    static double sum(List<? extends Number> ns) { double s = 0; for (Number n : ns) s += n.doubleValue(); return s; }\n    public static void main(String[] args) { System.out.println(sum(List.of(1, 2, 3)) + sum(List.of(0.5))); }\n}', output: '6.5' },
    { topicIdx: 9, difficulty: 'Expert', tag: 'Deep dive', q: 'Write a bounded generic method `<T extends Comparable<T>> T max(T a, T b)`.', approach: 'Bounding T enforces compareTo availability at compile time.', code: 'class Main {\n    static <T extends Comparable<T>> T maxOf(T a, T b) { return a.compareTo(b) >= 0 ? a : b; }\n    public static void main(String[] args) { System.out.println(maxOf(4, 9) + " " + maxOf("go", "py")); }\n}', output: '9 py' },
    // 10: Exceptions
    { topicIdx: 10, difficulty: 'Easy', tag: 'Exam', q: 'Catch ArithmeticException when dividing by zero.', approach: 'Guard division or catch specific ArithmeticException.', code: 'class Main {\n    public static void main(String[] args) {\n        try { int x = 5 / 0; System.out.println(x); }\n        catch (ArithmeticException e) { System.out.println("div0"); }\n    }\n}', output: 'div0' },
    { topicIdx: 10, difficulty: 'Medium', tag: 'Coding', q: 'Create and catch a custom unchecked exception InvalidAgeException.', approach: 'Extend RuntimeException and pass a helpful message to super(msg).', code: 'class Main {\n    static class BadAge extends RuntimeException { BadAge(String m) { super(m); } }\n    public static void main(String[] args) {\n        try { throw new BadAge("age<0"); } catch (BadAge e) { System.out.println(e.getMessage()); }\n    }\n}', output: 'age<0' },
    { topicIdx: 10, difficulty: 'Hard', tag: 'System', q: 'Build a custom AutoCloseable resource and run it with try-with-resources.', approach: 'close() runs automatically in reverse order when leaving the try block.', code: 'class Main {\n    static class Res implements AutoCloseable { public void close() { System.out.println("closed"); } }\n    public static void main(String[] args) { try (var r = new Res()) { System.out.print("work->"); } }\n}', output: 'work->closed' },
    { topicIdx: 10, difficulty: 'Expert', tag: 'Deep dive', q: 'Demonstrate suppressed exceptions when both try body and close() throw.', approach: 'The primary exception is caught and close() error sits in getSuppressed().', code: 'class Main {\n    static class R implements AutoCloseable { public void close() { throw new RuntimeException("closeErr"); } }\n    public static void main(String[] args) {\n        try (var r = new R()) { throw new RuntimeException("mainErr"); }\n        catch (RuntimeException e) { System.out.println(e.getMessage() + "+" + e.getSuppressed()[0].getMessage()); }\n    }\n}', output: 'mainErr+closeErr' },
    // 11: Streams
    { topicIdx: 11, difficulty: 'Easy', tag: 'Coding', q: 'Filter even numbers and double them into a list.', approach: 'stream().filter(...).map(...).toList().', code: 'import java.util.*;\nclass Main {\n    public static void main(String[] args) {\n        System.out.println(List.of(1,2,3,4).stream().filter(n->n%2==0).map(n->n*2).toList());\n    }\n}', output: '[4, 8]' },
    { topicIdx: 11, difficulty: 'Medium', tag: 'Interview', q: 'Group strings by their length using Collectors.groupingBy().', approach: 'Pass String::length as the classifier function.', code: 'import java.util.*; import java.util.stream.*;\nclass Main {\n    public static void main(String[] args) {\n        var g = List.of("go","hi","java").stream().collect(Collectors.groupingBy(String::length, TreeMap::new, Collectors.counting()));\n        System.out.println(g);\n    }\n}', output: '{2=2, 4=1}' },
    { topicIdx: 11, difficulty: 'Hard', tag: 'Interview', q: 'Flatten a list of lists into distinct sorted ints with flatMap().', approach: 'flatMap(List::stream).distinct().sorted().toList().', code: 'import java.util.*;\nclass Main {\n    public static void main(String[] args) {\n        var nested = List.of(List.of(3, 1), List.of(1, 2));\n        System.out.println(nested.stream().flatMap(List::stream).distinct().sorted().toList());\n    }\n}', output: '[1, 2, 3]' },
    { topicIdx: 11, difficulty: 'Expert', tag: 'Optimization', q: 'Partition integers into even/odd buckets in a single pass with partitioningBy().', approach: 'Collectors.partitioningBy always returns a Map<Boolean, List<T>> with both keys.', code: 'import java.util.*; import java.util.stream.*;\nclass Main {\n    public static void main(String[] args) {\n        var p = List.of(1,2,3,4).stream().collect(Collectors.partitioningBy(n -> n % 2 == 0));\n        System.out.println(p.get(true) + " " + p.get(false));\n    }\n}', output: '[2, 4] [1, 3]' },
    // 12: Optional
    { topicIdx: 12, difficulty: 'Easy', tag: 'Coding', q: 'Return default "Anonymous" when Optional is empty.', approach: 'opt.orElse("Anonymous").', code: 'import java.util.*;\nclass Main {\n    public static void main(String[] args) {\n        System.out.println(Optional.<String>empty().orElse("Anonymous"));\n    }\n}', output: 'Anonymous' },
    { topicIdx: 12, difficulty: 'Medium', tag: 'Interview', q: 'Show lazy evaluation of orElseGet() vs eager orElse().', approach: 'orElseGet supplier executes only when Optional is empty.', code: 'import java.util.*;\nclass Main {\n    static String def() { System.out.print("CALLED "); return "X"; }\n    public static void main(String[] args) {\n        System.out.println(Optional.of("OK").orElseGet(Main::def));\n    }\n}', output: 'OK' },
    { topicIdx: 12, difficulty: 'Hard', tag: 'Coding', q: 'Chain nested Optional lookups cleanly with flatMap().', approach: 'Use flatMap when the mapper already returns Optional<U>.', code: 'import java.util.*;\nclass Main {\n    static Optional<String> getCity(String user) { return "Asha".equals(user) ? Optional.of("Pune") : Optional.empty(); }\n    public static void main(String[] args) {\n        System.out.println(Optional.of("Asha").flatMap(Main::getCity).orElse("N/A"));\n    }\n}', output: 'Pune' },
    { topicIdx: 12, difficulty: 'Expert', tag: 'Design', q: 'Turn a Stream<Optional<T>> into a flat List<T> of present values (Java 9+).', approach: 'flatMap(Optional::stream) drops empties cleanly.', code: 'import java.util.*;\nclass Main {\n    public static void main(String[] args) {\n        var res = List.of(Optional.of("A"), Optional.<String>empty(), Optional.of("B")).stream().flatMap(Optional::stream).toList();\n        System.out.println(res);\n    }\n}', output: '[A, B]' },
    // 13: Memory / equals
    { topicIdx: 13, difficulty: 'Easy', tag: 'Exam', q: 'Override equals() and hashCode() together using Objects.hash().', approach: 'Use the same fields in both methods so HashSet deduplicates properly.', code: 'import java.util.*;\nclass Main {\n    static class P { int x; P(int x){this.x=x;} public boolean equals(Object o){return o instanceof P p && p.x==x;} public int hashCode(){return Objects.hash(x);} }\n    public static void main(String[] args) { var s = new HashSet<>(List.of(new P(1), new P(1))); System.out.println(s.size()); }\n}', output: '1' },
    { topicIdx: 13, difficulty: 'Medium', tag: 'Interview', q: 'Demonstrate the bug caused when equals() is overridden WITHOUT hashCode().', approach: 'Two equal instances hash to different buckets, so HashSet stores both.', code: 'import java.util.*;\nclass Main {\n    static class Bad { int x; Bad(int x){this.x=x;} public boolean equals(Object o){return o instanceof Bad b && b.x==x;} }\n    public static void main(String[] args) { var s = new HashSet<Bad>(); s.add(new Bad(1)); s.add(new Bad(1)); System.out.println(s.size()); }\n}', output: '2' },
    { topicIdx: 13, difficulty: 'Hard', tag: 'Deep dive', q: 'Show why mutating a HashMap key after insertion loses it.', approach: 'Changing a key’s field changes hashCode(), so lookup probes the wrong bucket.', code: 'import java.util.*;\nclass Main {\n    static class K { int v; K(int v){this.v=v;} public int hashCode(){return v;} public boolean equals(Object o){return o instanceof K k && k.v==v;} }\n    public static void main(String[] args) { var m = new HashMap<K,String>(); K k = new K(1); m.put(k,"ok"); k.v = 2; System.out.println(m.get(k)); }\n}', output: 'null' },
    { topicIdx: 13, difficulty: 'Expert', tag: 'System', q: 'Create a truly unmodifiable defensive copy using List.copyOf().', approach: 'Mutating the original list does not affect the copyOf snapshot.', code: 'import java.util.*;\nclass Main {\n    public static void main(String[] args) {\n        var src = new ArrayList<>(List.of(1, 2)); var snap = List.copyOf(src); src.add(3);\n        System.out.println(snap + " vs " + src);\n    }\n}', output: '[1, 2] vs [1, 2, 3]' },
    // 14: Concurrency
    { topicIdx: 14, difficulty: 'Easy', tag: 'Coding', q: 'Start a Runnable on a worker thread and wait for completion with join().', approach: 't.join() blocks main until the worker finishes.', code: 'class Main {\n    public static void main(String[] args) throws Exception {\n        int[] box = {0};\n        Thread t = new Thread(() -> box[0] = 42);\n        t.start(); t.join();\n        System.out.println(box[0]);\n    }\n}', output: '42' },
    { topicIdx: 14, difficulty: 'Medium', tag: 'Interview', q: 'Run a task with ExecutorService and retrieve its Future result.', approach: 'Submit a Callable and call f.get(), then shutdown().', code: 'import java.util.concurrent.*;\nclass Main {\n    public static void main(String[] args) throws Exception {\n        var ex = Executors.newSingleThreadExecutor();\n        Future<Integer> f = ex.submit(() -> 6 * 7);\n        System.out.println(f.get()); ex.shutdown();\n    }\n}', output: '42' },
    { topicIdx: 14, difficulty: 'Hard', tag: 'Interview', q: 'Increment a counter safely across two threads using AtomicInteger.', approach: 'CAS operations eliminate lost updates from race conditions.', code: 'import java.util.concurrent.atomic.AtomicInteger;\nclass Main {\n    public static void main(String[] args) throws Exception {\n        AtomicInteger c = new AtomicInteger(0);\n        Runnable r = () -> { for (int i = 0; i < 1000; i++) c.incrementAndGet(); };\n        Thread a = new Thread(r), b = new Thread(r); a.start(); b.start(); a.join(); b.join();\n        System.out.println(c.get());\n    }\n}', output: '2000' },
    { topicIdx: 14, difficulty: 'Expert', tag: 'System', q: 'Chain async computations with CompletableFuture without blocking intermediate steps.', approach: 'Use supplyAsync().thenApply().join() for clean async pipelines.', code: 'import java.util.concurrent.*;\nclass Main {\n    public static void main(String[] args) {\n        String out = CompletableFuture.supplyAsync(() -> "learn").thenApply(s -> s + "path").join();\n        System.out.println(out);\n    }\n}', output: 'learnpath' }
  ];

  window.LEARNPATH_TRACKS.java = {
    id: 'java',
    name: 'Java',
    shortName: 'Java',
    lang: 'java',
    tagline: 'Build strong OOP, Collections, Streams, and concurrency skills.',
    learnTitle: 'Explore Java',
    learnSub: 'Placement-ready Java 21 concepts verified on OpenJDK with quizzes and solutions.',
    tutorTitle: 'Java tutor',
    tutorSub: 'Ask about any of the 15 Java topics, OOP, Collections, Streams, or threads.',
    tutorIntro: 'Hi! I cover all 15 Java topics in LearnPath. Ask about JVM, OOP, Collections, Streams, Optional, hashCode, threads, or type "what next?".',
    tutorPlaceholder: 'Ask about any Java topic (e.g. HashMap, Stream, Optional, thread)...',
    tutorFallback: 'Try asking about JVM, StringBuilder, OOP, interfaces, Collections, generics, exceptions, Streams, Optional, equals/hashCode, or concurrency.',
    notesTitle: 'Built-in Java cheat sheet',
    notesSub: 'OOP rules, Collections, Streams, and JVM tips inside LearnPath.',
    codeFilename: 'Main.java',
    docsBtnLabel: 'Docs ↗',
    docsModalLabel: 'Java docs ↗',
    defaultCheatKey: 'core',
    levelLabels: { Basics: 'Beginner Java', Core: 'Core OOP & Collections', Advanced: 'Modern Java & JVM' },
    shortLevelLabels: { Basics: 'Beginner', Core: 'Core', Advanced: 'Advanced' },
    promptChips: [
      ['What next?', 'What should I learn next?'],
      ['JVM', 'Explain JVM and bytecode'],
      ['HashMap', 'Explain HashMap vs TreeMap'],
      ['Streams', 'Explain Java Streams'],
      ['Optional', 'Explain Optional'],
      ['Threads', 'Explain volatile vs AtomicInteger']
    ],
    resources: [
      { label: 'Dev.java Official Learn', url: 'https://dev.java/learn/' },
      { label: 'Java 21 API Docs', url: 'https://docs.oracle.com/en/java/javase/21/docs/api/' },
      { label: 'W3Schools Java', url: 'https://www.w3schools.com/java/' },
      { label: 'GeeksforGeeks Java', url: 'https://www.geeksforgeeks.org/java/java/' },
      { label: 'Baeldung Java Guides', url: 'https://www.baeldung.com/java-tutorial' }
    ],
    getDocsUrl: (topic) => `https://docs.oracle.com/en/java/javase/21/docs/api/search.html?q=${encodeURIComponent(topic.title)}`,
    getYtQuery: (topic) => `${topic.title} Java tutorial`,
    topics,
    questions,
    importantQuestions,
    quickNotes
  };
})();
