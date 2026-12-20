window.LEARNPATH_TRACKS = window.LEARNPATH_TRACKS || {};

(function () {
const topics = [
  {
    title: 'Python basics',
    desc: 'What Python is, where it is used, and your first print statement.',
    level: 'Basics',
    lesson: 'Python is a readable, beginner-friendly programming language used in web apps, automation, AI, and data analysis. Comments start with # and print() displays output on the screen.',
    notes: [
      'Use print("text") to display output; separate multiple items with commas.',
      'Comments start with # and are ignored by Python when running your code.',
      'Python uses indentation (4 spaces) to define blocks instead of { } braces.'
    ],
    code: '# My first Python program\nprint("Hello, LearnPath!")\nprint("2 + 3 =", 2 + 3)',
    output: 'Output: Hello, LearnPath!\n        2 + 3 = 5',
    tip: 'Python relies on indentation (usually 4 spaces) instead of curly braces to group code blocks.',
    keys: ['basic', 'print', 'comment', 'hello', 'start']
  },
  {
    title: 'Variables & data types',
    desc: 'Variables, naming rules, int, float, str, bool, and type().',
    level: 'Basics',
    lesson: 'A variable stores a value using =. Python automatically detects its type: int for whole numbers, float for decimals, str for text in quotes, and bool for True/False.',
    notes: [
      'Core types: int (42), float (3.14), str ("hi"), bool (True/False), and None.',
      'Variable names are case-sensitive, start with a letter or _, and use snake_case.',
      'Check a value’s type with type(x) and convert types with int(), float(), or str().'
    ],
    code: 'name = "Asha"\nage = 19\ngpa = 8.9\nis_student = True\nprint(type(name), type(age))',
    output: "Output: <class 'str'> <class 'int'>",
    tip: 'Use clear snake_case names like total_score instead of x1, and avoid starting names with numbers.',
    keys: ['variable', 'type', 'int', 'float', 'str', 'bool', 'data type']
  },
  {
    title: 'Operators',
    desc: 'Arithmetic, comparison, logical, assignment, and membership operators.',
    level: 'Basics',
    lesson: 'Operators combine or compare values. Use == to compare equality (not =, which assigns a value), // for floor division, % for remainder, and and/or/not for logic.',
    notes: [
      'Arithmetic: + - * / (float division), // (floor division), % (remainder), ** (power).',
      'Comparison: ==, !=, <, <=, >, >= always return True or False.',
      'Logic & membership: combine tests with and / or / not, and check items with in.'
    ],
    code: 'print(7 // 2)      # floor division\nprint(7 % 2)       # remainder\nprint(5 == 5 and 3 < 8)',
    output: 'Output: 3\n        1\n        True',
    tip: 'Check membership easily with "in": "a" in "cat" returns True.',
    keys: ['operator', 'floor', 'modulo', 'division', 'equality', 'logical']
  },
  {
    title: 'Conditional statements',
    desc: 'if, elif, else, and nested conditions.',
    level: 'Basics',
    lesson: 'Conditionals let your program make decisions. Python checks if first, then any elif branches in order, and runs else if none of the conditions match.',
    notes: [
      'Every if, elif, and else line ends with a colon : followed by an indented block.',
      'You can chain multiple elif checks; only the first True branch executes.',
      'Short inline form: status = "Pass" if score >= 50 else "Retry".'
    ],
    code: 'score = 82\nif score >= 90:\n    print("Grade A")\nelif score >= 75:\n    print("Grade B")\nelse:\n    print("Keep practicing")',
    output: 'Output: Grade B',
    tip: 'Only the first matching branch runs in an if/elif/else chain, so order checks from strictest to broadest.',
    keys: ['if', 'elif', 'else', 'condition']
  },
  {
    title: 'Loops',
    desc: 'for, while, range(), break, continue, and pass.',
    level: 'Basics',
    lesson: 'Loops repeat code automatically. Use for loops when iterating over sequences or range(), and while loops when repeating until a condition becomes False. Use break to stop early and continue to skip one iteration.',
    notes: [
      'range(start, stop, step) generates numbers up to (not including) stop.',
      'break exits the loop right away; continue skips straight to the next iteration.',
      'pass is a do-nothing placeholder when Python expects an indented block.'
    ],
    code: 'for i in range(1, 5):\n    if i == 3:\n        continue\n    print("Step", i)',
    output: 'Output: Step 1\n        Step 2\n        Step 4',
    tip: 'Always make sure a while loop updates the variable in its condition so it cannot run forever.',
    keys: ['loop', 'for', 'while', 'range', 'break', 'continue']
  },
  {
    title: 'Strings',
    desc: 'Indexing, slicing, methods, formatting, and immutability.',
    level: 'Core',
    lesson: 'Strings hold text and use zero-based indexing (first character is index 0, last is -1). Strings are immutable: methods like .upper() return a new string rather than changing the original.',
    notes: [
      'Indexing starts at 0; negative index -1 accesses the last character.',
      'Slicing syntax text[start:stop:step] extracts a substring (stop is excluded).',
      'Handy methods: .strip(), .lower(), .upper(), .replace(), .split(), and .join().'
    ],
    code: 'word = "Python"\nprint(word[0], word[-1])\nprint(word[0:3].upper())\nprint(f"Learning {word}!")',
    output: 'Output: P n\n        PYT\n        Learning Python!',
    tip: 'Prefer f-strings (f"Hello {name}") for readable and fast string formatting.',
    keys: ['string', 'slice', 'slicing', 'index', 'f-string', 'immutable']
  },
  {
    title: 'Lists',
    desc: 'Create, access, update, slice, and use list methods.',
    level: 'Core',
    lesson: 'Lists are ordered, mutable collections written with square brackets []. You can add items with append(), remove with pop() or remove(), and modify elements in place by index.',
    notes: [
      'Lists keep order, allow duplicates, and can mix data types.',
      'Add with .append(x), .insert(i, x), or .extend(other); remove with .pop() or .remove(x).',
      'Sort in place with .sort(), or keep the original unchanged using sorted(nums).'
    ],
    code: 'nums = [2, 4, 6]\nnums.append(8)\nnums[0] = 10\nprint(nums, "len:", len(nums))',
    output: 'Output: [10, 4, 6, 8] len: 4',
    tip: 'Be careful when copying lists: b = a shares the same list; use b = a.copy() to make an independent copy.',
    keys: ['list', 'append', 'array']
  },
  {
    title: 'Tuples',
    desc: 'Tuple creation, packing, unpacking, and immutability.',
    level: 'Core',
    lesson: 'Tuples are ordered collections like lists, but they cannot be changed after creation (immutable). They are great for fixed data such as coordinates or returning multiple values from a function.',
    notes: [
      'Created with parentheses () — items cannot be added, removed, or replaced.',
      'Unpacking assigns elements directly to variables: x, y = (10, 20).',
      'Because tuples are immutable, they can even be used as dictionary keys.'
    ],
    code: 'point = (10, 20)\nx, y = point  # unpacking\nprint(f"x={x}, y={y}")',
    output: 'Output: x=10, y=20',
    tip: 'A single-item tuple needs a trailing comma: solo = (5,), otherwise Python treats (5) as just an int.',
    keys: ['tuple', 'unpack']
  },
  {
    title: 'Sets',
    desc: 'Unique values, set operations, and membership checks.',
    level: 'Core',
    lesson: 'Sets store unordered, unique items — duplicates are removed automatically. Use add() to insert an item and operators like | (union) and & (intersection) to compare sets.',
    notes: [
      'Use sets to quickly remove duplicates: unique = list(set(items)).',
      'Add with .add(x); remove safely with .discard(x) (won’t crash if missing).',
      'Set math: a | b (union), a & b (intersection), and a - b (difference).'
    ],
    code: 'tags = {"python", "ai", "python"}\ntags.add("web")\nprint("ai" in tags, len(tags))',
    output: 'Output: True 3',
    tip: 'To create an empty set, write set() instead of {} (which creates an empty dictionary).',
    keys: ['set', 'unique', 'union', 'intersection']
  },
  {
    title: 'Dictionaries',
    desc: 'Key-value pairs, access, update, methods, and iteration.',
    level: 'Core',
    lesson: 'Dictionaries map unique keys to values using curly braces {}. Look up values with d["key"], or use d.get("key", default) to avoid KeyError when a key might be missing.',
    notes: [
      'Keys must be unique and immutable (like str, int, or tuple); values can be anything.',
      'd.get("key", default) reads safely without raising KeyError if the key is absent.',
      'Inspect entries with .keys(), .values(), and .items(), or delete with del d["key"].'
    ],
    code: 'student = {"name": "Asha", "year": 1}\nstudent["topic"] = "Python"\nprint(student.get("name"), student.get("score", 0))',
    output: 'Output: Asha 0',
    tip: 'Loop through both keys and values cleanly with: for k, v in student.items():',
    keys: ['dict', 'dictionary', 'dictionaries', 'key-value']
  },
  {
    title: 'Functions',
    desc: 'def, parameters, arguments, return values, and scope.',
    level: 'Core',
    lesson: 'Functions package reusable logic under a name using def. Parameters accept input, and return sends a computed value back to the caller so it can be stored or reused.',
    notes: [
      'Parameters can have default values (e.g. role="learner") for optional arguments.',
      'Without a return statement, a Python function automatically returns None.',
      'Variables created inside a function are local — they only exist inside that function.'
    ],
    code: 'def greet(name, role="learner"):\n    return f"Hi {name}, welcome {role}!"\n\nmsg = greet("Sam")\nprint(msg)',
    output: 'Output: Hi Sam, welcome learner!',
    tip: 'Keep functions focused on one clear job — return values instead of only printing them inside.',
    keys: ['function', 'def', 'return', 'parameter', 'scope']
  },
  {
    title: 'Recursion',
    desc: 'Base cases and recursive function calls.',
    level: 'Advanced',
    lesson: 'A recursive function solves a problem by calling itself with a smaller input. Every recursive function MUST have a base case that stops the calls, or it will hit a RecursionError.',
    notes: [
      'Two required parts: a stopping base case and a step that moves closer to it.',
      'Each call gets pushed onto the call stack until the base case returns.',
      'Python limits recursion depth (~1000 calls); use a loop for very deep repetitions.'
    ],
    code: 'def factorial(n):\n    if n <= 1:          # base case\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(5))',
    output: 'Output: 120',
    tip: 'Always write and test the base case first before thinking about the recursive step.',
    keys: ['recursion', 'recursive', 'base case', 'factorial']
  },
  {
    title: 'Comprehensions & lambda',
    desc: 'List/dict comprehensions and concise anonymous functions.',
    level: 'Advanced',
    lesson: 'Comprehensions build lists, sets, or dicts in one readable expression. Lambda creates a small anonymous function, handy for sorting keys or short callbacks.',
    notes: [
      'List comprehension: [expr for item in items if condition].',
      'Dict comprehension: {k: v * 2 for k, v in data.items()}.',
      'lambda args: expression creates a single-expression function (e.g. key=lambda x: x[1]).'
    ],
    code: 'nums = [1, 2, 3, 4, 5]\nsquares = [x * x for x in nums if x % 2 == 0]\ndouble = lambda n: n * 2\nprint(squares, double(7))',
    output: 'Output: [4, 16] 14',
    tip: 'If a comprehension needs complex nested logic, prefer a regular for loop so your code stays easy to read.',
    keys: ['comprehension', 'lambda', 'anonymous']
  },
  {
    title: 'Modules, packages & pip',
    desc: 'Import modules, install packages, and use virtual environments.',
    level: 'Core',
    lesson: 'Modules are Python files you reuse with import. Packages group related modules together, and pip installs third-party packages from PyPI (best inside a virtual environment).',
    notes: [
      'Import whole modules with import math, or specific tools via from math import sqrt.',
      'Use aliases for short names: import datetime as dt.',
      'Install external libraries with pip install package_name inside a venv (.venv).'
    ],
    code: 'import math\nfrom random import choice\n\nprint(math.ceil(4.2))\nprint(choice(["Python", "Loops", "Quiz"]))',
    output: 'Output: 5\n        (one random choice)',
    tip: 'Create an isolated environment with python -m venv .venv before installing project packages via pip.',
    keys: ['module', 'package', 'pip', 'import', 'venv']
  },
  {
    title: 'Exception handling',
    desc: 'try, except, else, finally, and raising exceptions.',
    level: 'Core',
    lesson: 'Exceptions catch runtime errors gracefully instead of crashing your app. Put risky code in try, catch specific errors in except, and put cleanup logic in finally (which always runs).',
    notes: [
      'else runs only if try succeeded with no error; finally runs no matter what.',
      'Common built-in errors: ValueError, TypeError, ZeroDivisionError, KeyError, IndexError.',
      'Trigger your own validation error using raise ValueError("Bad input").'
    ],
    code: 'try:\n    value = int("abc")\nexcept ValueError:\n    print("Please enter a valid number")\nfinally:\n    print("Done checking")',
    output: 'Output: Please enter a valid number\n        Done checking',
    tip: 'Catch specific exception types like ValueError or ZeroDivisionError rather than a bare except:.',
    keys: ['exception', 'try', 'except', 'finally', 'error', 'raise']
  },
  {
    title: 'File handling',
    desc: 'Read, write, append, and use with open().',
    level: 'Core',
    lesson: 'Use open(filename, mode) to work with files: "r" reads, "w" overwrites, and "a" appends. Using the with statement closes the file automatically even if an error occurs.',
    notes: [
      'Modes: "r" (read), "w" (write / overwrite), "a" (append), "x" (create new only).',
      'Read all text with f.read(), or iterate line by line with for line in f:.',
      'with open(...) as f: guarantees the file handle is closed cleanly afterward.'
    ],
    code: 'with open("notes.txt", "w") as f:\n    f.write("Hello file!\\n")\n\nwith open("notes.txt", "r") as f:\n    print(f.read().strip())',
    output: 'Output: Hello file!',
    tip: 'Always pass encoding="utf-8" when working with text files across different operating systems.',
    keys: ['file', 'open', 'with', 'read', 'write']
  },
  {
    title: 'Object-oriented programming',
    desc: 'Classes, objects, constructors, inheritance, and encapsulation.',
    level: 'Advanced',
    lesson: 'Classes are blueprints for creating objects that bundle data (attributes) and behavior (methods). __init__ is the constructor that runs automatically whenever you create a new object.',
    notes: [
      'Create an object (instance) by calling the class like a function: a = Learner("Riya").',
      '__init__(self, ...) sets up starting attributes; self points to that specific instance.',
      'Inheritance lets a child class reuse a parent’s code: class Student(Learner):.'
    ],
    code: 'class Learner:\n    def __init__(self, name):\n        self.name = name\n        self.xp = 0\n\n    def complete_quiz(self):\n        self.xp += 20\n\na = Learner("Riya")\na.complete_quiz()\nprint(a.name, a.xp)',
    output: 'Output: Riya 20',
    tip: 'self simply refers to the current object instance — it lets each object keep its own data.',
    keys: ['oop', 'class', 'object', '__init__', 'constructor', 'inheritance']
  },
  {
    title: 'Iterators & generators',
    desc: 'iter(), next(), yield, and lazy iteration.',
    level: 'Advanced',
    lesson: 'Iterators produce items one at a time via next(). Generator functions use yield instead of return, saving memory because values are generated lazily only when needed.',
    notes: [
      'Call iter(seq) to get an iterator and next(it) to fetch its next element.',
      'When items run out, Python raises StopIteration (for loops handle this automatically).',
      'Generator expressions use parentheses: (x * x for x in range(1000)).'
    ],
    code: 'def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n\nprint(list(countdown(3)))',
    output: 'Output: [3, 2, 1]',
    tip: 'Use generators when processing huge files or infinite streams so everything does not have to fit in RAM.',
    keys: ['iterator', 'generator', 'yield', 'next', 'lazy']
  },
  {
    title: 'Python standard library',
    desc: 'Built-in modules like math, random, datetime, and os.',
    level: 'Advanced',
    lesson: 'Python ships with a rich standard library ("batteries included"). Use math for calculations, datetime for dates and times, random for simulations, and pathlib/os for file paths.',
    notes: [
      'math: sqrt(), ceil(), floor(), pi; random: randint(), choice(), shuffle().',
      'datetime: date.today(), datetime.now(), and timedelta for date arithmetic.',
      'pathlib.Path makes reading/checking file paths clean across Windows, Mac, and Linux.'
    ],
    code: 'import math, datetime\n\nprint("sqrt:", math.sqrt(81))\nprint("today:", datetime.date.today())',
    output: 'Output: sqrt: 9.0\n        today: YYYY-MM-DD',
    tip: 'Before installing a package with pip, check if the standard library already solves your problem.',
    keys: ['standard library', 'math', 'datetime', 'random', 'os']
  },
  {
    title: 'JSON & APIs',
    desc: 'Work with JSON data and understand HTTP API basics.',
    level: 'Advanced',
    lesson: 'APIs let apps exchange data over HTTP, usually in JSON format (which maps cleanly to Python dicts and lists). Use json.loads() to parse JSON text and json.dumps() to convert back to JSON.',
    notes: [
      'JSON objects ↔ Python dict, JSON arrays ↔ list, true/false/null ↔ True/False/None.',
      'Use json.loads(text) / json.dumps(obj) for strings; load() / dump() for files.',
      'HTTP methods: GET reads data, POST creates, PUT/PATCH updates, DELETE removes.'
    ],
    code: 'import json\n\nraw = \'{"course": "Python", "topics": 21}\'\ndata = json.loads(raw)\nprint(data["course"], "has", data["topics"], "topics")',
    output: 'Output: Python has 21 topics',
    tip: 'Remember: json.loads/dumps work with strings ("s" = string), while load/dump work with file objects.',
    keys: ['json', 'api', 'http', 'loads', 'dumps']
  },
  {
    title: 'Debugging & testing',
    desc: 'Trace errors, inspect values, and write simple tests.',
    level: 'Advanced',
    lesson: 'Debugging is finding and fixing bugs by reading tracebacks from bottom to top and inspecting variables. Automated tests (using assert or pytest) confirm your code keeps working after edits.',
    notes: [
      'Read tracebacks bottom-up: the last line names the error; the line above shows where.',
      'Print suspect values clearly using f-strings: print(f"{x=}, {y=}").',
      'Write quick checks with assert cond, "message" (and run larger suites with pytest).'
    ],
    code: 'def add(a, b):\n    return a + b\n\nassert add(2, 3) == 5\nassert add(-1, 1) == 0\nprint("All tests passed!")',
    output: 'Output: All tests passed!',
    tip: 'Read Python error tracebacks from the last line up — that tells you the exact error type and line.',
    keys: ['debug', 'test', 'assert', 'pytest', 'bug', 'traceback']
  }
];

const questions = [
  [0,'Which function displays output in Python?',['show()','print()','echo()','display()'],1,'print() sends output to the console.'],
  [0,'Which symbol starts a single-line comment?',['//','#','<!--','**'],1,'Python single-line comments start with #.'],
  [1,'Which type stores whole numbers?',['str','float','int','bool'],2,'int stores whole numbers (integers).'],
  [1,'What is type("hello")?',['int','str','bool','list'],1,'Text wrapped in quotes is a string (str).'],
  [2,'What does 7 // 2 return?',['3.5','3','4','2'],1,'// is floor division, rounding down to 3.'],
  [2,'Which operator checks equality?',['=','==','!=','>='],1,'== compares values; = assigns to a variable.'],
  [3,'Which keyword begins a condition?',['when','if','check','case'],1,'Use if to start a conditional block.'],
  [3,'Which block runs when if and all elif conditions are false?',['then','else','finally','except'],1,'else handles the fallback case.'],
  [4,'Which loop is commonly used to iterate over a sequence?',['for','switch','repeat','case'],0,'for loops iterate through items in an iterable.'],
  [4,'What does break do inside a loop?',['Skips one iteration','Ends the loop','Restarts loop','Pauses program'],1,'break exits the nearest enclosing loop immediately.'],
  [5,'What is the index of the first character in a string?',['1','-1','0','2'],2,'Python indexing is zero-based.'],
  [5,'Are Python strings mutable?',['Yes','No','Only numbers','Only empty strings'],1,'Strings are immutable — methods return a new string.'],
  [6,'Which brackets create a list?',['{}','()','[]','<>'],2,'Lists use square brackets [].'],
  [6,'Which method adds one item to the end of a list?',['push()','append()','addEnd()','insertLast()'],1,'append() adds an item to the end of a list.'],
  [7,'Which brackets commonly create a tuple?',['()','[]','{}','//'],0,'Tuples are commonly created with parentheses ().'],
  [7,'Can a tuple be changed after creation?',['Always','No','Only strings','Only when empty'],1,'Tuples are immutable sequences.'],
  [8,'What is a key property of a set?',['Allows only duplicates','Stores unique elements','Uses numeric indexes','Sorts automatically'],1,'Sets automatically keep only unique elements.'],
  [8,'Which method adds an item to a set?',['append()','push()','add()','insert()'],2,'Use .add() to insert an element into a set.'],
  [9,'Which data structure stores key-value pairs?',['List','Tuple','Dictionary','Set'],2,'Dictionaries map keys to values.'],
  [9,'How do you access value for key "name" in d?',['d(name)','d.name','d["name"]','d->name'],2,'Use square brackets with the key name.'],
  [10,'Which keyword defines a function?',['func','define','def','function'],2,'Functions are defined using def.'],
  [10,'Which keyword sends a value back from a function?',['print','return','break','yield'],1,'return sends a value back to the caller.'],
  [11,'What must recursion have to stop?',['A loop','Base case','A class','A package'],1,'A base case prevents infinite recursive calls.'],
  [11,'A recursive function is one that...',['Calls itself','Always returns a list','Has no parameters','Runs only once'],0,'A recursive function calls itself on a smaller subproblem.'],
  [12,'Which syntax is a list comprehension?',['[x*x for x in nums]','(for x in nums)','{x*x then nums}','list x*x'],0,'List comprehensions use [expr for item in iterable].'],
  [12,'What does lambda create?',['A named class','An anonymous function','A loop','A module'],1,'lambda creates a small anonymous function.'],
  [13,'Which keyword imports a module?',['include','using','import','require'],2,'Use import to load modules in Python.'],
  [13,'Which tool installs Python packages?',['pip','git','html','pytest only'],0,'pip is Python’s standard package installer.'],
  [14,'Which block handles an exception?',['try','except','for','with'],1,'except handles errors raised inside try.'],
  [14,'Which block runs whether an exception occurs or not?',['else','finally','elif','raise'],1,'finally always executes for cleanup tasks.'],
  [15,'Which mode opens a file for reading?',['"w"','"a"','"r"','"x"'],2,'"r" opens a file in read mode.'],
  [15,'Which construct closes a file automatically?',['with','if','class','lambda'],0,'with uses a context manager to close the file safely.'],
  [16,'Which keyword defines a class?',['object','class','struct','new'],1,'Use class to define a new class.'],
  [16,'Which method is commonly the constructor?',['__start__','__main__','__init__','constructor'],2,'__init__ initializes newly created objects.'],
  [17,'Which keyword produces values from a generator?',['return','yield','send','next'],1,'yield produces values lazily one by one.'],
  [17,'Which built-in gets the next iterator item?',['next()','iter()','step()','move()'],0,'next() advances an iterator to its next value.'],
  [18,'Which module provides square root?',['random','math','os','json'],1,'math.sqrt() computes square roots.'],
  [18,'Which module helps work with dates and times?',['datetime','pathlib','sys','re'],0,'datetime provides date and time classes.'],
  [19,'Which standard module parses JSON?',['csv','json','math','time'],1,'Use json.loads() and json.dumps().'],
  [19,'What does API commonly stand for?',['Application Programming Interface','Applied Python Input','Automatic Program Install','Advanced Program Internet'],0,'APIs define how software systems communicate.'],
  [20,'What is debugging?',['Designing a logo','Finding and fixing errors','Installing Python','Compressing files'],1,'Debugging is locating and fixing bugs in code.'],
  [20,'Which keyword raises an exception manually?',['throw','error','raise','except'],2,'raise triggers an exception explicitly.']
];

const quickNotes = {
  basics: {
    label: 'Basics',
    topicIdx: 0,
    items: [
      ['Print & comments', 'Display output with <code>print("Hi")</code> and write notes with <code># comment</code>.'],
      ['Core types', '<code>int</code> (42), <code>float</code> (3.5), <code>str</code> ("text"), <code>bool</code> (True/False).'],
      ['Type checking', 'Use <code>type(x)</code> to inspect, or <code>int()</code> / <code>str()</code> / <code>float()</code> to convert.'],
      ['Key operators', '<code>//</code> floor divide, <code>%</code> remainder, <code>**</code> power, <code>==</code> equals.']
    ]
  },
  collections: {
    label: 'Collections',
    topicIdx: 6,
    items: [
      ['List []', 'Ordered & mutable. Add with <code>.append(x)</code>, slice with <code>a[1:3]</code>.'],
      ['Tuple ()', 'Ordered & immutable. Great for fixed pairs and unpacking <code>x, y = p</code>.'],
      ['Set {}', 'Unordered & unique values. Use <code>set()</code> for empty sets, <code>.add(x)</code> to insert.'],
      ['Dict {k: v}', 'Key-value map. Read safely with <code>d.get("k", default)</code>.']
    ]
  },
  flow: {
    label: 'Flow & loops',
    topicIdx: 4,
    items: [
      ['Conditions', 'Use <code>if</code>, <code>elif</code>, <code>else</code> — only the first matching branch runs.'],
      ['For loop', '<code>for i in range(1, 5):</code> loops 1, 2, 3, 4 (stop is excluded).'],
      ['While loop', 'Repeats while True; update the loop variable so it always ends.'],
      ['Loop controls', '<code>break</code> stops the loop; <code>continue</code> skips to the next turn.']
    ]
  },
  functions: {
    label: 'Functions',
    topicIdx: 10,
    items: [
      ['Define & return', '<code>def add(a, b): return a + b</code> sends results back to the caller.'],
      ['Default args', '<code>def greet(name="Sam"):</code> lets callers skip optional inputs.'],
      ['Comprehension', '<code>[x*x for x in nums if x &gt; 0]</code> builds a list in one line.'],
      ['Lambda', '<code>double = lambda n: n * 2</code> creates a tiny one-line function.']
    ]
  },
  oop: {
    label: 'OOP & files',
    topicIdx: 16,
    items: [
      ['Classes', '<code>class Learner:</code> defines a blueprint; <code>__init__</code> sets up fields.'],
      ['Errors', 'Wrap risky code in <code>try / except ValueError / finally</code>.'],
      ['Files', '<code>with open("a.txt", "r") as f:</code> closes files automatically.'],
      ['JSON & APIs', '<code>json.loads()</code> parses JSON strings; <code>json.dumps()</code> serializes them.']
    ]
  }
};

  window.LEARNPATH_TRACKS.python = {
    id: 'python',
    name: 'Python',
    shortName: 'Python',
    tagline: 'Build Python skills one concept at a time.',
    learnTitle: 'Explore Python',
    learnSub: 'Short lessons, clean examples, and instant topic quizzes.',
    tutorTitle: 'Python tutor',
    tutorSub: 'Ask about any of the 21 Python topics or what to learn next.',
    tutorIntro: 'Hi! I cover all 21 Python topics in LearnPath. Ask about loops, OOP, JSON, debugging, or type "what next?".',
    tutorPlaceholder: 'Ask about any Python topic (e.g. lambda, sets, files)...',
    tutorFallback: 'Try asking about any Python topic (variables, operators, loops, strings, lists, tuples, sets, dicts, functions, recursion, lambda, pip, exceptions, files, OOP, generators, standard library, JSON/APIs, or debugging) — or ask "what next?".',
    notesTitle: 'Built-in Python notes',
    notesSub: 'Quick cheat-sheet notes right inside LearnPath.',
    codeFilename: 'example.py',
    docsBtnLabel: 'Docs ↗',
    docsModalLabel: 'Official docs ↗',
    defaultCheatKey: 'basics',
    levelLabels: {
      Basics: 'Beginner',
      Core: 'Core Python',
      Advanced: 'Beyond basics'
    },
    shortLevelLabels: {
      Basics: 'Beginner',
      Core: 'Core',
      Advanced: 'Advanced'
    },
    promptChips: [
      ['What next?', 'What should I learn next?'],
      ['Loops', 'Explain loops'],
      ['Dictionaries', 'Explain dictionaries'],
      ['Recursion', 'Explain recursion'],
      ['OOP', 'Explain OOP classes'],
      ['JSON & APIs', 'Explain JSON and APIs']
    ],
    resources: [
      { label: 'Official Python tutorial', url: 'https://docs.python.org/3/tutorial/' },
      { label: 'Python documentation', url: 'https://www.python.org/doc/' },
      { label: 'W3Schools Python', url: 'https://www.w3schools.com/python/' },
      { label: 'Programiz Python', url: 'https://www.programiz.com/python-programming' },
      { label: 'Real Python guides', url: 'https://realpython.com/' }
    ],
    getDocsUrl: (topic) => `https://docs.python.org/3/search.html?q=${encodeURIComponent(topic.title)}`,
    getYtQuery: (topic) => topic.title.toLowerCase().includes('python')
      ? `${topic.title} tutorial`
      : `Python ${topic.title} tutorial`,
    topics,
    questions,
    quickNotes
  };
})();
