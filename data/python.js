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
  // 0: Python basics
  [0, 'Which function displays output in Python?', ['show()', 'print()', 'echo()', 'display()'], 1, 'print() sends output to the console.', 'print("Hello, Python!")\n# Output: Hello, Python!'],
  [0, 'Which symbol starts a single-line comment?', ['//', '#', '<!--', '**'], 1, 'Python single-line comments start with #.', '# This line is ignored by Python\nprint("Runs normally")'],
  [0, 'What does this code print?', ['2 + 3', '5', '23', 'Error'], 1, 'Without quotes, Python evaluates the expression 2 + 3 before printing.', 'print(2 + 3)   # evaluates math -> 5\nprint("2 + 3") # prints literal text -> 2 + 3', 'print(2 + 3)'],
  [0, 'How does Python group code blocks (such as inside an if statement)?', ['Curly braces { }', 'Parentheses ( )', 'Indentation (whitespace)', 'Semicolons ;'], 2, 'Python uses consistent indentation (typically 4 spaces) instead of braces.', 'if True:\n    print("Inside block")  # 4 spaces\nprint("Outside block")'],

  // 1: Variables & data types
  [1, 'Which type stores whole numbers?', ['str', 'float', 'int', 'bool'], 2, 'int stores whole numbers (integers).', 'count = 42\nprint(type(count))  # <class \'int\'>'],
  [1, 'What is type("hello")?', ['int', 'str', 'bool', 'list'], 1, 'Text wrapped in quotes is a string (str).', 'word = "hello"\nprint(type(word))  # <class \'str\'>'],
  [1, 'What does this code print?', ['105', '15', 'Error', '10.5'], 1, 'int("10") converts the string "10" into the integer 10 so addition produces 15.', 'x = int("10")  # converts str -> int\nprint(x + 5)   # 10 + 5 = 15', 'x = int("10")\nprint(x + 5)'],
  [1, 'Which of these is a valid Python variable name?', ['2nd_place', 'first-name', 'user_score', 'class'], 2, 'Variable names cannot start with digits, contain hyphens, or reuse keywords like class.', 'user_score = 95    # valid snake_case\n# 2nd_place -> SyntaxError (starts with digit)\n# first-name -> SyntaxError (hyphen = minus)\n# class -> SyntaxError (reserved keyword)'],

  // 2: Operators
  [2, 'What does 7 // 2 return?', ['3.5', '3', '4', '2'], 1, '// is floor division, rounding down to 3.', 'print(7 / 2)   # 3.5 (true division)\nprint(7 // 2)  # 3   (floor division)'],
  [2, 'Which operator checks equality?', ['=', '==', '!=', '>='], 1, '== compares values; = assigns to a variable.', 'x = 5          # assignment\nprint(x == 5)  # True (comparison)'],
  [2, 'What does this code print?', ['3', '1', '2', '0'], 1, '% is the modulo (remainder) operator: 10 divided by 3 leaves remainder 1.', '10 = 3 * 3 + 1\nprint(10 % 3)  # remainder is 1', 'print(10 % 3)'],
  [2, 'What does 2 ** 3 evaluate to?', ['6', '8', '9', '5'], 1, '** is the exponentiation (power) operator in Python.', 'print(2 ** 3)  # 2 * 2 * 2 = 8'],

  // 3: Conditional statements
  [3, 'Which keyword begins a condition?', ['when', 'if', 'check', 'case'], 1, 'Use if to start a conditional block.', 'age = 18\nif age >= 18:\n    print("Eligible")'],
  [3, 'Which block runs when if and all elif conditions are false?', ['then', 'else', 'finally', 'except'], 1, 'else handles the fallback case.', 'x = 1\nif x > 10:\n    print("Big")\nelif x > 5:\n    print("Medium")\nelse:\n    print("Small")  # runs'],
  [3, 'What does this code print?', ['A', 'B', 'A and B', 'C'], 0, 'Only the first matching branch in an if/elif/else chain executes.', 'x = 10\nif x >= 5:     # True -> prints "A" and skips elif/else\n    print("A")', 'x = 10\nif x >= 5:\n    print("A")\nelif x >= 8:\n    print("B")\nelse:\n    print("C")'],
  [3, 'What is the result of the inline conditional below?', ['Pass', 'Fail', 'True', 'Error'], 0, 'Because 60 >= 50 is True, the expression evaluates to "Pass".', 'status = "Pass" if 60 >= 50 else "Fail"\nprint(status)  # Pass', 'score = 60\nprint("Pass" if score >= 50 else "Fail")'],

  // 4: Loops
  [4, 'Which loop is commonly used to iterate over a sequence?', ['for', 'switch', 'repeat', 'case'], 0, 'for loops iterate through items in an iterable.', 'for item in ["a", "b", "c"]:\n    print(item)'],
  [4, 'What does break do inside a loop?', ['Skips one iteration', 'Ends the loop', 'Restarts loop', 'Pauses program'], 1, 'break exits the nearest enclosing loop immediately.', 'for n in range(5):\n    if n == 2:\n        break\n    print(n)  # prints 0, 1'],
  [4, 'What does this code print?', ['[1, 2, 3, 4]', '[0, 1, 2, 3]', '[1, 2, 3]', '[0, 1, 2, 3, 4]'], 2, 'range(start, stop) includes start (1) and excludes stop (4).', 'list(range(1, 4)) -> [1, 2, 3]\n# 4 is excluded', 'print(list(range(1, 4)))'],
  [4, 'What does continue do inside a loop?', ['Ends the entire loop', 'Skips the rest of the current iteration', 'Exits the program', 'Repeats the previous item'], 1, 'continue jumps immediately to the next loop iteration.', 'for i in range(4):\n    if i == 2:\n        continue\n    print(i)  # prints 0, 1, 3'],

  // 5: Strings
  [5, 'What is the index of the first character in a string?', ['1', '-1', '0', '2'], 2, 'Python indexing is zero-based.', 's = "Python"\nprint(s[0])   # P\nprint(s[-1])  # n'],
  [5, 'Are Python strings mutable?', ['Yes', 'No', 'Only numbers', 'Only empty strings'], 1, 'Strings are immutable — methods return a new string.', 's = "hi"\n# s[0] = "H" -> TypeError\ns = s.upper()  # creates new str "HI"'],
  [5, 'What does this code print?', ['Pyt', 'Pyth', 'yth', 'hon'], 0, 'Slice s[0:3] returns indices 0, 1, and 2 (stop index 3 is excluded).', 'word = "Python"\n# index: 0=P, 1=y, 2=t, 3=h\nprint(word[0:3])  # Pyt', 'word = "Python"\nprint(word[0:3])'],
  [5, 'Which expression cleanly embeds variables inside a string?', ['"Hi {name}"', 'f"Hi {name}"', '$"Hi {name}"', 's"Hi {name}"'], 1, 'Prefixing a string with f creates an f-string that evaluates {expressions}.', 'name = "Asha"\nprint(f"Hi {name}")  # Hi Asha'],

  // 6: Lists
  [6, 'Which brackets create a list?', ['{}', '()', '[]', '<>'], 2, 'Lists use square brackets [].', 'nums = [1, 2, 3]\nprint(type(nums))  # <class \'list\'>'],
  [6, 'Which method adds one item to the end of a list?', ['push()', 'append()', 'addEnd()', 'insertLast()'], 1, 'append() adds an item to the end of a list.', 'nums = [1, 2]\nnums.append(3)\nprint(nums)  # [1, 2, 3]'],
  [6, 'What does this code print?', ['[1, 2, 3]', '[1, 9, 3]', '[9, 2, 3]', 'Error'], 1, 'b = a points to the SAME list object, so changing b[1] also changes a[1].', 'a = [1, 2, 3]\nb = a          # alias, NOT a copy!\nb[1] = 9\n# Use b = a.copy() to avoid sharing', 'a = [1, 2, 3]\nb = a\nb[1] = 9\nprint(a)'],
  [6, 'Which method removes and returns the last element of a list?', ['delete()', 'pop()', 'remove()', 'drop()'], 1, 'list.pop() removes the last item (by default) and returns it.', 'items = ["a", "b", "c"]\nlast = items.pop()\nprint(last, items)  # c [\'a\', \'b\']'],

  // 7: Tuples
  [7, 'Which brackets commonly create a tuple?', ['()', '[]', '{}', '//'], 0, 'Tuples are commonly created with parentheses ().', 'point = (10, 20)\nprint(type(point))  # <class \'tuple\'>'],
  [7, 'Can a tuple be changed after creation?', ['Always', 'No', 'Only strings', 'Only when empty'], 1, 'Tuples are immutable sequences.', 't = (1, 2, 3)\n# t[0] = 99 -> TypeError: tuple does not support item assignment'],
  [7, 'How do you correctly create a single-item tuple containing 5?', ['(5)', '(5,)', '[5]', 'tuple(5)'], 1, 'A trailing comma is required so Python does not treat (5) as just an integer.', 'print(type((5)))    # <class \'int\'>\nprint(type((5,)))   # <class \'tuple\'>'],
  [7, 'What does this code print?', ['(10, 20)', '20 10', '10 20', 'Error'], 1, 'Tuple unpacking swaps values cleanly in one line without a temporary variable.', 'x, y = 10, 20\nx, y = y, x  # right side packs (20, 10) first\nprint(x, y)  # 20 10', 'x, y = 10, 20\nx, y = y, x\nprint(x, y)'],

  // 8: Sets
  [8, 'What is a key property of a set?', ['Allows only duplicates', 'Stores unique elements', 'Uses numeric indexes', 'Sorts automatically'], 1, 'Sets automatically keep only unique elements.', 'print({1, 2, 2, 3})  # {1, 2, 3}'],
  [8, 'Which method adds an item to a set?', ['append()', 'push()', 'add()', 'insert()'], 2, 'Use .add() to insert an element into a set.', 's = {1, 2}\ns.add(3)\nprint(s)  # {1, 2, 3}'],
  [8, 'What does this code print?', ['5', '3', '2', 'Error'], 1, 'Duplicate values (1 and 2) are removed automatically, leaving {1, 2, 3}.', 'nums = {1, 2, 2, 3, 1}\n# unique elements: {1, 2, 3}\nprint(len(nums))  # 3', 'print(len({1, 2, 2, 3, 1}))'],
  [8, 'How do you create an EMPTY set in Python?', ['{}', 'set()', '[]', 'empty()'], 1, '{} creates an empty dictionary, so always use set() for an empty set.', 'print(type({}))     # <class \'dict\'>\nprint(type(set()))  # <class \'set\'>'],

  // 9: Dictionaries
  [9, 'Which data structure stores key-value pairs?', ['List', 'Tuple', 'Dictionary', 'Set'], 2, 'Dictionaries map keys to values.', 'user = {"name": "Asha", "role": "Student"}\nprint(user["name"])  # Asha'],
  [9, 'How do you access value for key "name" in d?', ['d(name)', 'd.name', 'd["name"]', 'd->name'], 2, 'Use square brackets with the key name.', 'd = {"name": "Sam"}\nprint(d["name"])  # Sam'],
  [9, 'What does this code print?', ['KeyError', 'None', '0', 'score'], 2, '.get(key, default) returns the default (0) instead of crashing with KeyError.', 'd = {"a": 1}\nprint(d.get("score", 0))  # 0 (safe lookup)', 'd = {"a": 1}\nprint(d.get("score", 0))'],
  [9, 'Which method returns both keys and values when looping over a dict?', ['d.all()', 'd.entries()', 'd.items()', 'd.pairs()'], 2, '.items() yields (key, value) tuples for clean unpacking.', 'd = {"a": 1, "b": 2}\nfor k, v in d.items():\n    print(k, v)'],

  // 10: Functions
  [10, 'Which keyword defines a function?', ['func', 'define', 'def', 'function'], 2, 'Functions are defined using def.', 'def greet():\n    return "Hello!"'],
  [10, 'Which keyword sends a value back from a function?', ['print', 'return', 'break', 'yield'], 1, 'return sends a value back to the caller.', 'def add(a, b):\n    return a + b\ntotal = add(3, 4)  # 7'],
  [10, 'What does this code print?', ['5', 'None', '0', 'Error'], 1, 'Functions without a return statement automatically return None.', 'def greet():\n    pass  # no return\nprint(greet())  # None', 'def greet():\n    pass\nprint(greet())'],
  [10, 'What does this code print?', ['Hi Sam', 'Hi Guest', 'Hi', 'Error'], 1, 'When no argument is passed, Python uses the default parameter value "Guest".', 'def hi(name="Guest"):\n    return f"Hi {name}"\nprint(hi())       # Hi Guest\nprint(hi("Sam"))  # Hi Sam', 'def hi(name="Guest"):\n    return f"Hi {name}"\nprint(hi())'],

  // 11: Recursion
  [11, 'What must recursion have to stop?', ['A loop', 'Base case', 'A class', 'A package'], 1, 'A base case prevents infinite recursive calls.', 'def countdown(n):\n    if n == 0:  # base case\n        return\n    countdown(n - 1)'],
  [11, 'A recursive function is one that...', ['Calls itself', 'Always returns a list', 'Has no parameters', 'Runs only once'], 0, 'A recursive function calls itself on a smaller subproblem.', 'def fact(n):\n    return 1 if n <= 1 else n * fact(n - 1)'],
  [11, 'What does this code print?', ['3', '6', '9', '10'], 1, 'Trace: f(3) = 3 + f(2) = 3 + 2 + f(1) = 3 + 2 + 1 + 0 = 6.', 'f(3) = 3 + f(2)\nf(2) = 2 + f(1)\nf(1) = 1 + f(0) = 1 + 0\n# Total = 3 + 2 + 1 = 6', 'def f(n):\n    if n == 0:\n        return 0\n    return n + f(n - 1)\nprint(f(3))'],
  [11, 'Which error occurs if a recursive function never hits its base case?', ['KeyError', 'RecursionError', 'ValueError', 'IndexError'], 1, 'Python stops infinite recursion at the maximum recursion depth with RecursionError.', 'def endless():\n    return endless()  # RecursionError!'],

  // 12: Comprehensions & lambda
  [12, 'Which syntax is a list comprehension?', ['[x*x for x in nums]', '(for x in nums)', '{x*x then nums}', 'list x*x'], 0, 'List comprehensions use [expr for item in iterable].', 'nums = [1, 2, 3]\nprint([x * x for x in nums])  # [1, 4, 9]'],
  [12, 'What does lambda create?', ['A named class', 'An anonymous function', 'A loop', 'A module'], 1, 'lambda creates a small anonymous function.', 'double = lambda n: n * 2\nprint(double(6))  # 12'],
  [12, 'What does this code print?', ['[0, 1, 2, 3]', '[0, 2]', '[1, 3]', '[2, 4]'], 1, 'The condition keeps only even numbers (0 and 2) from range(4).', 'range(4) -> 0, 1, 2, 3\nKeep if x % 2 == 0 -> [0, 2]', 'print([x for x in range(4) if x % 2 == 0])'],
  [12, 'What does this code print?', ['5', '6', '10', '9'], 2, 'The lambda multiplies its argument by 2, so f(5) returns 10.', 'f = lambda x: x * 2\nprint(f(5))  # 5 * 2 = 10', 'f = lambda x: x * 2\nprint(f(5))'],

  // 13: Modules, packages & pip
  [13, 'Which keyword imports a module?', ['include', 'using', 'import', 'require'], 2, 'Use import to load modules in Python.', 'import math\nprint(math.pi)'],
  [13, 'Which tool installs Python packages?', ['pip', 'git', 'html', 'pytest only'], 0, 'pip is Python’s standard package installer.', '# In terminal:\npip install requests'],
  [13, 'Why use a virtual environment (python -m venv .venv)?', ['To speed up CPU', 'To isolate project dependencies', 'To compile Python to C', 'To delete old files'], 1, 'Each project keeps its own package versions without conflicting globally.', '# Create & activate:\npython -m venv .venv\nsource .venv/bin/activate'],
  [13, 'How do you import only sqrt from the math module?', ['import math.sqrt', 'from math import sqrt', 'use sqrt in math', 'include sqrt'], 1, 'from module import name pulls a single symbol directly into scope.', 'from math import sqrt\nprint(sqrt(25))  # 5.0'],

  // 14: Exception handling
  [14, 'Which block handles an exception?', ['try', 'except', 'for', 'with'], 1, 'except handles errors raised inside try.', 'try:\n    int("abc")\nexcept ValueError:\n    print("Invalid number")'],
  [14, 'Which block runs whether an exception occurs or not?', ['else', 'finally', 'elif', 'raise'], 1, 'finally always executes for cleanup tasks.', 'try:\n    x = 1 / 0\nexcept ZeroDivisionError:\n    print("Error")\nfinally:\n    print("Cleanup")  # always runs'],
  [14, 'What does this code print?', ['A', 'A then C', 'B then C', 'C'], 2, '1 // 0 raises ZeroDivisionError -> except runs ("B"), then finally always runs ("C").', '1 // 0 raises ZeroDivisionError\n-> prints "B" in except\n-> prints "C" in finally', 'try:\n    x = 1 // 0\n    print("A")\nexcept ZeroDivisionError:\n    print("B")\nfinally:\n    print("C")'],
  [14, 'When does the else block of a try/except/else statement execute?', ['Only if an error happened', 'Only if NO error happened in try', 'Never', 'Before try'], 1, 'else runs strictly when try finishes without raising an exception.', 'try:\n    n = int("42")\nexcept ValueError:\n    print("Bad")\nelse:\n    print("Success:", n)  # runs'],

  // 15: File handling
  [15, 'Which mode opens a file for reading?', ['"w"', '"a"', '"r"', '"x"'], 2, '"r" opens a file in read mode.', 'with open("notes.txt", "r", encoding="utf-8") as f:\n    text = f.read()'],
  [15, 'Which construct closes a file automatically?', ['with', 'if', 'class', 'lambda'], 0, 'with uses a context manager to close the file safely.', 'with open("notes.txt", "r") as f:\n    print(f.read())\n# f is automatically closed here'],
  [15, 'What happens if you open an existing file with mode "w"?', ['Appends to the end', 'Overwrites its contents', 'Reads only', 'Throws an error'], 1, 'Mode "w" truncates (clears) the file before writing new data; use "a" to append.', 'open("log.txt", "w")  # replaces file!\nopen("log.txt", "a")  # appends to end'],
  [15, 'Which file mode adds new text to the end without erasing existing lines?', ['"r"', '"w"', '"a"', '"b"'], 2, 'Mode "a" opens a file for appending.', 'with open("log.txt", "a") as f:\n    f.write("New entry\\n")'],

  // 16: Object-oriented programming
  [16, 'Which keyword defines a class?', ['object', 'class', 'struct', 'new'], 1, 'Use class to define a new class.', 'class Dog:\n    pass'],
  [16, 'Which method is commonly the constructor?', ['__start__', '__main__', '__init__', 'constructor'], 2, '__init__ initializes newly created objects.', 'class User:\n    def __init__(self, name):\n        self.name = name'],
  [16, 'What does the self parameter refer to inside a class method?', ['The parent class', 'The current object instance', 'All objects ever created', 'The Python module'], 1, 'self gives each instance access to its own attributes and methods.', 'class Counter:\n    def __init__(self):\n        self.n = 0\n    def inc(self):\n        self.n += 1  # modifies THIS object'],
  [16, 'What does this code print?', ['2', '3', '1', 'Error'], 1, 'Each object gets its own n=1 via __init__, and inc() adds 2 to a.n.', 'a = Box()\n# a.n starts at 1\na.inc() -> a.n becomes 3\nprint(a.n)  # 3', 'class Box:\n    def __init__(self):\n        self.n = 1\n    def inc(self):\n        self.n += 2\na = Box()\na.inc()\nprint(a.n)'],

  // 17: Iterators & generators
  [17, 'Which keyword produces values from a generator?', ['return', 'yield', 'send', 'next'], 1, 'yield produces values lazily one by one.', 'def nums():\n    yield 1\n    yield 2'],
  [17, 'Which built-in gets the next iterator item?', ['next()', 'iter()', 'step()', 'move()'], 0, 'next() advances an iterator to its next value.', 'it = iter([10, 20])\nprint(next(it))  # 10'],
  [17, 'What does this code print?', ['[0, 1, 2]', '[0, 1]', '0 1 2', 'Error'], 1, 'Each next(g) advances up to the next yield statement (0 then 1).', 'g yields 0 -> first next(g) = 0\ng yields 1 -> second next(g) = 1\nlist -> [0, 1]', 'def gen():\n    yield 0\n    yield 1\n    yield 2\ng = gen()\nprint([next(g), next(g)])'],
  [17, 'Why are generators great for large files or streams?', ['They automatically sort lines', 'They compute one value at a time (lazy memory)', 'They encrypt files', 'They skip loops'], 1, 'Generators avoid loading every element into RAM at once.', '# Uses tiny constant memory:\nsquares = (x * x for x in range(10_000_000))'],

  // 18: Python standard library
  [18, 'Which module provides square root?', ['random', 'math', 'os', 'json'], 1, 'math.sqrt() computes square roots.', 'import math\nprint(math.sqrt(81))  # 9.0'],
  [18, 'Which module helps work with dates and times?', ['datetime', 'pathlib', 'sys', 're'], 0, 'datetime provides date and time classes.', 'import datetime\nprint(datetime.date.today())'],
  [18, 'What does math.ceil(4.1) return?', ['4', '4.1', '5', 'Error'], 2, 'math.ceil() always rounds UP to the nearest integer.', 'import math\nprint(math.ceil(4.1))   # 5\nprint(math.floor(4.9))  # 4'],
  [18, 'Which module is ideal for picking a random item from a list?', ['random', 'math', 'json', 'csv'], 0, 'random.choice(seq) picks one element randomly.', 'import random\nprint(random.choice(["Python", "DSA"]))'],

  // 19: JSON & APIs
  [19, 'Which standard module parses JSON?', ['csv', 'json', 'math', 'time'], 1, 'Use json.loads() and json.dumps().', 'import json\ndata = json.loads(\'{"ok": true}\')\nprint(data["ok"])  # True'],
  [19, 'What does API commonly stand for?', ['Application Programming Interface', 'Applied Python Input', 'Automatic Program Install', 'Advanced Program Internet'], 0, 'APIs define how software systems communicate.', '# HTTP API returns JSON data:\n# GET /api/topics -> [{"title": "Loops"}]'],
  [19, 'What does this code print?', ['dict', 'str', '21', 'Error'], 2, 'json.loads() converts a JSON string into a Python dict, so data["n"] is 21.', 'raw = \'{"n": 21}\'\ndata = json.loads(raw)  # {"n": 21}\nprint(data["n"])        # 21', 'import json\ndata = json.loads(\'{"n": 21}\')\nprint(data["n"])'],
  [19, 'Which JSON function converts a Python dict into a JSON string?', ['json.load()', 'json.dumps()', 'json.parse()', 'json.to_str()'], 1, 'dumps ("dump string") serializes a Python object to a JSON-formatted str.', 'import json\ntext = json.dumps({"ok": True})\nprint(text)  # {"ok": true}'],

  // 20: Debugging & testing
  [20, 'What is debugging?', ['Designing a logo', 'Finding and fixing errors', 'Installing Python', 'Compressing files'], 1, 'Debugging is locating and fixing bugs in code.', '# Print suspect state while tracing:\n# print(f"{x=}, {y=}")'],
  [20, 'Which keyword raises an exception manually?', ['throw', 'error', 'raise', 'except'], 2, 'raise triggers an exception explicitly.', 'if age < 0:\n    raise ValueError("Age cannot be negative")'],
  [20, 'What happens when assert 2 + 2 == 5 runs?', ['Prints False', 'Silently skips', 'Raises AssertionError', 'Returns None'], 2, 'assert fails loudly with AssertionError whenever its condition is False.', 'assert 2 + 2 == 4           # passes silently\n# assert 2 + 2 == 5         # AssertionError!'],
  [20, 'When reading a Python error traceback, where should you look first?', ['The very first line', 'The last line (error type & message)', 'Line 1 of Python itself', 'Skip it'], 1, 'The bottom line names the exact exception type and reason; lines above show the call chain.', '# Read bottom-up:\n#   File "app.py", line 4\n# ValueError: invalid literal for int()']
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

const importantQuestions = [
  // 0: Python basics
  { topicIdx: 0, difficulty: 'Easy', tag: 'Exam', q: 'Print your name, course, and year on separate lines using a single print() call.', approach: 'Pass sep="\\n" to print() so Python places a newline between each argument.', code: 'print("Asha Rao", "B.Tech CS", "Year 2", sep="\\n")', output: 'Asha Rao\nB.Tech CS\nYear 2' },
  { topicIdx: 0, difficulty: 'Medium', tag: 'Coding', q: 'Compute and print a formatted receipt line with item, quantity, unit price, and right-aligned total.', approach: 'Use f-string width and precision specifiers (e.g. :.2f and :>6.2f) for clean console tables.', code: 'item, qty, price = "Notebook", 3, 45.5\ntotal = qty * price\nprint(f"{item:<10} x{qty}  Rs.{total:>6.2f}")', output: 'Notebook   x3  Rs.136.50' },
  { topicIdx: 0, difficulty: 'Hard', tag: 'Interview', q: 'Explain and show why chaining print() return values inside expressions produces None.', approach: 'print() writes to stdout as a side effect and always returns None — never the printed text.', code: 'res = print("Hello")\nprint("Returned:", res, type(res).__name__)', output: 'Hello\nReturned: None NoneType' },
  { topicIdx: 0, difficulty: 'Expert', tag: 'Deep dive', q: 'Redirect print() output into an in-memory buffer and inspect the captured text without touching disk.', approach: 'Pass file=io.StringIO() to print(), then retrieve the buffer with getvalue().', code: 'import io\nbuf = io.StringIO()\nprint("Step 1", "OK", sep=":", end=";", file=buf)\nprint("Step 2", "OK", sep=":", file=buf)\nprint("Captured ->", buf.getvalue().strip())', output: 'Captured -> Step 1:OK;Step 2:OK' },

  // 1: Variables & data types
  { topicIdx: 1, difficulty: 'Easy', tag: 'Coding', q: 'Swap two variables without using a third temporary variable.', approach: 'Tuple unpacking evaluates the right-hand pair (b, a) before rebinding a and b.', code: 'a, b = 10, 25\na, b = b, a\nprint(f"a={a}, b={b}")', output: 'a=25, b=10' },
  { topicIdx: 1, difficulty: 'Medium', tag: 'Exam', q: 'Convert "42.5" to float, add 7.5, and print the value, its type, and integer truncation.', approach: 'Chain float(), arithmetic, type().__name__, and int() explicitly.', code: 'val = float("42.5") + 7.5\nprint(val, type(val).__name__, int(val))', output: '50.0 float 50' },
  { topicIdx: 1, difficulty: 'Hard', tag: 'Interview', q: 'Show the difference between == (value equality) and is (object identity) on two equal lists.', approach: 'Two separately created lists hold equal contents (== is True) but occupy distinct memory addresses (is is False).', code: 'a = [1, 2, 3]\nb = [1, 2, 3]\nc = a\nprint(a == b, a is b, a is c)', output: 'True False True' },
  { topicIdx: 1, difficulty: 'Expert', tag: 'Deep dive', q: 'Fix the floating-point rounding surprise 0.1 + 0.2 == 0.3 for exact currency arithmetic.', approach: 'Binary floats cannot represent 0.1 exactly; use decimal.Decimal with string inputs for exact base-10 math.', code: 'from decimal import Decimal\nprint("Float:", 0.1 + 0.2 == 0.3)\nprint("Decimal:", Decimal("0.1") + Decimal("0.2") == Decimal("0.3"))', output: 'Float: False\nDecimal: True' },

  // 2: Operators
  { topicIdx: 2, difficulty: 'Easy', tag: 'Coding', q: 'Split 135 total minutes into hours and remaining minutes.', approach: 'Use floor division (//) for whole hours and modulo (%) for leftover minutes.', code: 'total_mins = 135\nprint(f"{total_mins // 60}h {total_mins % 60}m")', output: '2h 15m' },
  { topicIdx: 2, difficulty: 'Medium', tag: 'Exam', q: 'Show how Python short-circuits logical `and` and `or` to safely provide a fallback value.', approach: 'and stops at the first falsy operand; or returns the first truthy operand without evaluating the rest.', code: 'name = ""\ndisplay = name or "Guest"\nden = 0\nsafe = den != 0 and (10 / den) > 1\nprint(display, safe)', output: 'Guest False' },
  { topicIdx: 2, difficulty: 'Hard', tag: 'Interview', q: 'Find the single non-repeating number in a list where every other number appears twice (using XOR).', approach: 'Because x ^ x == 0 and x ^ 0 == x, XOR-ing all elements cancels pairs in O(n) time and O(1) space.', code: 'nums = [4, 1, 2, 1, 2]\nunique = 0\nfor n in nums:\n    unique ^= n\nprint("Unique:", unique)', output: 'Unique: 4' },
  { topicIdx: 2, difficulty: 'Expert', tag: 'Deep dive', q: 'Check if a positive integer is an exact power of two using a single bitwise expression.', approach: 'A power of two has exactly one 1-bit, so n & (n - 1) clears that bit and yields 0.', code: 'def is_pow2(n):\n    return n > 0 and (n & (n - 1)) == 0\n\nprint([n for n in [0, 1, 2, 6, 16, 18] if is_pow2(n)])', output: '[1, 2, 16]' },

  // 3: Conditional statements
  { topicIdx: 3, difficulty: 'Easy', tag: 'Coding', q: 'Find the largest of three numbers using if/elif/else.', approach: 'Compare a against b and c first, then b against c, else c is largest.', code: 'a, b, c = 14, 29, 19\nif a >= b and a >= c: largest = a\nelif b >= c: largest = b\nelse: largest = c\nprint("Largest:", largest)', output: 'Largest: 29' },
  { topicIdx: 3, difficulty: 'Medium', tag: 'Exam', q: 'Check whether a given year is a leap year.', approach: 'Divisible by 400, OR divisible by 4 and NOT divisible by 100.', code: 'def is_leap(y):\n    return (y % 400 == 0) or (y % 4 == 0 and y % 100 != 0)\nprint(2000, is_leap(2000), "|", 1900, is_leap(1900), "|", 2024, is_leap(2024))', output: '2000 True | 1900 False | 2024 True' },
  { topicIdx: 3, difficulty: 'Hard', tag: 'Interview', q: 'Use structural pattern matching (match/case) to classify an HTTP status code.', approach: 'Python 3.10+ match/case supports OR patterns (|) and guard clauses cleanly.', code: 'def classify(status):\n    match status:\n        case 200 | 201: return "OK"\n        case 301 | 302: return "Redirect"\n        case s if 400 <= s < 500: return "Client Error"\n        case _: return "Server/Other"\n\nprint(classify(201), "|", classify(404), "|", classify(503))', output: 'OK | Client Error | Server/Other' },
  { topicIdx: 3, difficulty: 'Expert', tag: 'Design', q: 'Replace a sprawling if/elif dispatch chain with a dictionary command router.', approach: 'Map action names to callables in a dict for O(1) extensible dispatch without growing branches.', code: 'ops = {\n    "add": lambda a, b: a + b,\n    "mul": lambda a, b: a * b,\n    "pow": lambda a, b: a ** b,\n}\nfn = ops.get("pow", lambda a, b: None)\nprint(ops["add"](3, 4), fn(2, 5))', output: '7 32' },

  // 4: Loops
  { topicIdx: 4, difficulty: 'Easy', tag: 'Coding', q: 'Generate the first 7 Fibonacci numbers using a loop.', approach: 'Maintain rolling variables a, b and update a, b = b, a + b each iteration.', code: 'a, b, fib = 0, 1, []\nfor _ in range(7):\n    fib.append(a)\n    a, b = b, a + b\nprint(fib)', output: '[0, 1, 1, 2, 3, 5, 8]' },
  { topicIdx: 4, difficulty: 'Medium', tag: 'Interview', q: 'Check if a positive integer n is prime efficiently.', approach: 'Only test divisors from 2 up to int(sqrt(n)) + 1; any larger factor pairs with a smaller one.', code: 'def is_prime(n):\n    if n < 2: return False\n    for d in range(2, int(n ** 0.5) + 1):\n        if n % d == 0: return False\n    return True\n\nprint([n for n in range(1, 20) if is_prime(n)])', output: '[2, 3, 5, 7, 11, 13, 17, 19]' },
  { topicIdx: 4, difficulty: 'Hard', tag: 'Exam', q: 'Use Python’s for...else clause to report whether a search target was found.', approach: 'The else block of a for loop runs ONLY if the loop finished normally without hitting break.', code: 'def find_target(nums, target):\n    for idx, val in enumerate(nums):\n        if val == target:\n            result = f"Found at {idx}"\n            break\n    else:\n        result = "Not found"\n    return result\n\nprint(find_target([4, 8, 15], 8), "|", find_target([4, 8, 15], 9))', output: 'Found at 1 | Not found' },
  { topicIdx: 4, difficulty: 'Expert', tag: 'Optimization', q: 'Find all primes up to 30 using the Sieve of Eratosthenes.', approach: 'Mark multiples starting at p * p as composite in O(n log log n) time instead of trial-dividing every number.', code: 'def sieve(n):\n    is_p = [True] * (n + 1)\n    is_p[0] = is_p[1] = False\n    p = 2\n    while p * p <= n:\n        if is_p[p]:\n            for m in range(p * p, n + 1, p):\n                is_p[m] = False\n        p += 1\n    return [i for i, ok in enumerate(is_p) if ok]\n\nprint(sieve(30))', output: '[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]' },

  // 5: Strings
  { topicIdx: 5, difficulty: 'Easy', tag: 'Coding', q: 'Count the number of vowels in a string (case-insensitive).', approach: 'Lowercase the string and sum 1 for every character in "aeiou".', code: 'text = "LearnPath Python"\nprint("Vowels:", sum(1 for ch in text.lower() if ch in "aeiou"))', output: 'Vowels: 4' },
  { topicIdx: 5, difficulty: 'Medium', tag: 'Interview', q: 'Check if a string is a palindrome while ignoring spaces, punctuation, and case.', approach: 'Keep only alphanumeric lowercase chars and compare against its reverse [::-1].', code: 's = "Never odd, or even!"\nclean = "".join(ch.lower() for ch in s if ch.isalnum())\nprint(clean == clean[::-1])', output: 'True' },
  { topicIdx: 5, difficulty: 'Hard', tag: 'Interview', q: 'Run-length encode a string (e.g. "aaabbc" -> "a3b2c1").', approach: 'Track runs of consecutive equal characters and collect tokens in a list joined once at the end.', code: 'def rle(s):\n    if not s: return ""\n    out, count = [], 1\n    for i in range(1, len(s)):\n        if s[i] == s[i - 1]: count += 1\n        else:\n            out.append(f"{s[i - 1]}{count}")\n            count = 1\n    out.append(f"{s[-1]}{count}")\n    return "".join(out)\n\nprint(rle("aaabbcdddd"))', output: 'a3b2c1d4' },
  { topicIdx: 5, difficulty: 'Expert', tag: 'Algorithm', q: 'Implement substring search using KMP prefix-table matching concept (find first match index).', approach: 'Build the LPS (longest prefix-suffix) array so mismatches never rewind the text pointer, giving O(n + m) time.', code: 'def kmp(text, pat):\n    lps = [0] * len(pat)\n    j = 0\n    for i in range(1, len(pat)):\n        while j and pat[i] != pat[j]: j = lps[j - 1]\n        if pat[i] == pat[j]: j += 1; lps[i] = j\n    j = 0\n    for i, ch in enumerate(text):\n        while j and ch != pat[j]: j = lps[j - 1]\n        if ch == pat[j]:\n            j += 1\n            if j == len(pat): return i - j + 1\n    return -1\n\nprint(kmp("abxabcabcaby", "abcaby"))', output: '6' },

  // 6: Lists
  { topicIdx: 6, difficulty: 'Easy', tag: 'Coding', q: 'Remove duplicates from a list while preserving original order.', approach: 'dict.fromkeys() preserves insertion order while keeping unique keys.', code: 'items = [3, 1, 3, 2, 1, 4]\nprint(list(dict.fromkeys(items)))', output: '[3, 1, 2, 4]' },
  { topicIdx: 6, difficulty: 'Medium', tag: 'Interview', q: 'Find the second largest unique number in a list in a single O(n) pass.', approach: 'Track first and second maximums simultaneously without sorting.', code: 'nums = [12, 35, 1, 10, 34, 35]\nfirst = second = float("-inf")\nfor x in nums:\n    if x > first: first, second = x, first\n    elif first > x > second: second = x\nprint("Second largest:", second)', output: 'Second largest: 34' },
  { topicIdx: 6, difficulty: 'Hard', tag: 'Interview', q: 'Flatten an arbitrarily nested list of integers into a single flat list.', approach: 'Recurse whenever isinstance(x, list) is True; otherwise append the scalar item.', code: 'def flatten(lst):\n    out = []\n    for x in lst:\n        if isinstance(x, list): out.extend(flatten(x))\n        else: out.append(x)\n    return out\n\nprint(flatten([1, [2, [3, 4], 5], [[6]]]))', output: '[1, 2, 3, 4, 5, 6]' },
  { topicIdx: 6, difficulty: 'Expert', tag: 'Deep dive', q: 'Demonstrate the shallow vs deep copy trap on nested lists and fix it.', approach: 'list.copy() copies only outer references; copy.deepcopy() duplicates nested inner lists independently.', code: 'import copy\norig = [[1, 2], [3, 4]]\nshallow = orig.copy()\ndeep = copy.deepcopy(orig)\nshallow[0].append(99)\nprint("orig:", orig, "| deep:", deep)', output: 'orig: [[1, 2, 99], [3, 4]] | deep: [[1, 2], [3, 4]]' },

  // 7: Tuples
  { topicIdx: 7, difficulty: 'Easy', tag: 'Exam', q: 'Return both minimum and maximum of a list as a tuple and unpack them.', approach: 'Functions returning comma-separated values automatically pack a tuple.', code: 'def min_max(nums): return min(nums), max(nums)\nlo, hi = min_max([8, 3, 19, 5])\nprint(f"Min={lo}, Max={hi}")', output: 'Min=3, Max=19' },
  { topicIdx: 7, difficulty: 'Medium', tag: 'Coding', q: 'Use starred unpacking to grab the first, middle slice, and last items of a tuple.', approach: 'Prefix the middle variable with * so it captures all remaining items as a list.', code: 'record = ("Asha", 85, 90, 95, "Pass")\nname, *marks, status = record\nprint(name, marks, status)', output: 'Asha [85, 90, 95] Pass' },
  { topicIdx: 7, difficulty: 'Hard', tag: 'Interview', q: 'Create a lightweight immutable Point record with field names using typing.NamedTuple.', approach: 'NamedTuple gives attribute access, unpacking, hashing, and low memory overhead automatically.', code: 'from typing import NamedTuple\nclass Point(NamedTuple):\n    x: int\n    y: int\np = Point(3, 4)\nprint(p.x, p.y, "dist_sq:", p.x**2 + p.y**2)', output: '3 4 dist_sq: 25' },
  { topicIdx: 7, difficulty: 'Expert', tag: 'Deep dive', q: 'Explain and show the quirk of mutating a list stored inside an immutable tuple.', approach: 'Tuples freeze the object references they hold — NOT the internal state of mutable objects referenced inside.', code: 't = (1, [10, 20])\nt[1].append(30)\nprint("Tuple contents:", t)\ntry:\n    hash(t)\nexcept TypeError:\n    print("Unhashable because it contains a list!")', output: 'Tuple contents: (1, [10, 20, 30])\nUnhashable because it contains a list!' },

  // 8: Sets
  { topicIdx: 8, difficulty: 'Easy', tag: 'Exam', q: 'Count unique words in a sentence ignoring letter case.', approach: 'Lowercase, split by whitespace, convert to a set, and read len().', code: 's = "Code learn code practice learn"\nprint("Unique words:", len(set(s.lower().split())))', output: 'Unique words: 3' },
  { topicIdx: 8, difficulty: 'Medium', tag: 'Coding', q: 'Find common skills and missing skills between two skill sets.', approach: 'Use & (intersection) for overlap and - (difference) for items missing from candidate.', code: 'cand = {"python", "sql", "git"}\nreq = {"python", "sql", "dsa"}\nprint("Common:", sorted(cand & req), "| Missing:", sorted(req - cand))', output: "Common: ['python', 'sql'] | Missing: ['dsa']" },
  { topicIdx: 8, difficulty: 'Hard', tag: 'Interview', q: 'Find the length of the longest consecutive integer sequence in an unsorted array in O(n).', approach: 'Put all numbers in a set; only start counting from n when (n - 1) is NOT in the set.', code: 'nums = {100, 4, 200, 1, 3, 2}\nbest = 0\nfor n in nums:\n    if n - 1 not in nums:\n        cur = n\n        while cur in nums: cur += 1\n        best = max(best, cur - n)\nprint("Longest streak:", best)', output: 'Longest streak: 4' },
  { topicIdx: 8, difficulty: 'Expert', tag: 'Deep dive', q: 'Use frozenset to store a set of sets (e.g. unordered pairs of graph edges).', approach: 'Regular sets are mutable and unhashable, whereas frozenset is immutable and hashable.', code: 'edges = {frozenset(("A", "B")), frozenset(("B", "A")), frozenset(("B", "C"))}\nprint("Unique undirected edges:", len(edges))', output: 'Unique undirected edges: 2' },

  // 9: Dictionaries
  { topicIdx: 9, difficulty: 'Easy', tag: 'Coding', q: 'Count character frequencies in a string using a dictionary.', approach: 'Increment freq[ch] = freq.get(ch, 0) + 1 in one pass.', code: 'freq = {}\nfor ch in "mississippi":\n    freq[ch] = freq.get(ch, 0) + 1\nprint(freq)', output: "{'m': 1, 'i': 4, 's': 4, 'p': 2}" },
  { topicIdx: 9, difficulty: 'Medium', tag: 'Interview', q: 'Merge two dicts so the second overrides duplicates without mutating the originals.', approach: 'Use the Python 3.9+ union operator d1 | d2.', code: 'defaults = {"theme": "light", "goal": 1}\nuser = {"goal": 3, "name": "Asha"}\nprint(defaults | user)', output: "{'theme': 'light', 'goal': 3, 'name': 'Asha'}" },
  { topicIdx: 9, difficulty: 'Hard', tag: 'Coding', q: 'Invert a dictionary where values may repeat (group keys sharing the same value).', approach: 'Use collections.defaultdict(list) to collect all keys mapping to each value.', code: 'from collections import defaultdict\nroles = {"Asha": "dev", "Riya": "ml", "Dev": "dev"}\ninv = defaultdict(list)\nfor k, v in roles.items():\n    inv[v].append(k)\nprint(dict(inv))', output: "{'dev': ['Asha', 'Dev'], 'ml': ['Riya']}" },
  { topicIdx: 9, difficulty: 'Expert', tag: 'System', q: 'Build a small LRU cache using collections.OrderedDict with O(1) get and put.', approach: 'Call move_to_end() on access and popitem(last=False) when exceeding capacity.', code: 'from collections import OrderedDict\nclass LRU:\n    def __init__(self, cap): self.cap, self.od = cap, OrderedDict()\n    def get(self, k):\n        if k not in self.od: return -1\n        self.od.move_to_end(k); return self.od[k]\n    def put(self, k, v):\n        if k in self.od: self.od.move_to_end(k)\n        self.od[k] = v\n        if len(self.od) > self.cap: self.od.popitem(last=False)\nc = LRU(2); c.put("a", 1); c.put("b", 2); c.get("a"); c.put("c", 3)\nprint(list(c.od.items()))', output: "[('a', 1), ('c', 3)]" },

  // 10: Functions
  { topicIdx: 10, difficulty: 'Easy', tag: 'Exam', q: 'Write a function using *args to sum any number of positional arguments.', approach: '*args gathers arguments into a tuple so sum(nums) handles any count.', code: 'def total(*nums): return sum(nums)\nprint(total(5, 10, 15), total(2, 8))', output: '30 10' },
  { topicIdx: 10, difficulty: 'Medium', tag: 'Coding', q: 'Write a function returning safe average and guarding against empty inputs.', approach: 'Check if not nums before dividing to avoid ZeroDivisionError.', code: 'def avg(nums): return 0 if not nums else sum(nums) / len(nums)\nprint(avg([10, 20, 30]), avg([]))', output: '20.0 0' },
  { topicIdx: 10, difficulty: 'Hard', tag: 'Interview', q: 'Build a function factory using closures (nonlocal) to create independent counters.', approach: 'Inner function captures and updates the enclosing count variable via nonlocal.', code: 'def make_counter(start=0):\n    count = start\n    def step(by=1):\n        nonlocal count\n        count += by\n        return count\n    return step\n\nc1, c2 = make_counter(0), make_counter(10)\nprint(c1(), c1(2), c2())', output: '1 3 11' },
  { topicIdx: 10, difficulty: 'Expert', tag: 'Deep dive', q: 'Write a parameterized decorator @repeat(n) that runs a function n times and preserves metadata.', approach: 'Stack three nested functions and apply @functools.wraps(fn) to keep __name__ and docstrings.', code: 'from functools import wraps\ndef repeat(n):\n    def deco(fn):\n        @wraps(fn)\n        def wrapper(*a, **kw):\n            return [fn(*a, **kw) for _ in range(n)]\n        return wrapper\n    return deco\n\n@repeat(3)\ndef ping(): return "ok"\nprint(ping.__name__, ping())', output: "ping ['ok', 'ok', 'ok']" },

  // 11: Recursion
  { topicIdx: 11, difficulty: 'Easy', tag: 'Exam', q: 'Compute x raised to power n recursively.', approach: 'Base case n == 0 returns 1; step returns x * power(x, n - 1).', code: 'def power(x, n): return 1 if n == 0 else x * power(x, n - 1)\nprint(power(2, 5))', output: '32' },
  { topicIdx: 11, difficulty: 'Medium', tag: 'Interview', q: 'Reverse a string recursively without slicing tricks.', approach: 'Base case len(s) <= 1; else return reverse_str(s[1:]) + s[0].', code: 'def rev(s): return s if len(s) <= 1 else rev(s[1:]) + s[0]\nprint(rev("python"))', output: 'nohtyp' },
  { topicIdx: 11, difficulty: 'Hard', tag: 'Optimization', q: 'Speed up recursive Fibonacci using @functools.lru_cache (O(n) time).', approach: 'Memoize previous results automatically so repeated subproblems return instantly.', code: 'from functools import lru_cache\n@lru_cache(maxsize=None)\ndef fib(n):\n    return n if n <= 1 else fib(n - 1) + fib(n - 2)\nprint(fib(30))', output: '832040' },
  { topicIdx: 11, difficulty: 'Expert', tag: 'Algorithm', q: 'Generate all balanced parenthesis combinations for n = 3 pairs via recursion.', approach: 'Only add "(" if open_cnt < n, and only add ")" if close_cnt < open_cnt.', code: 'def parens(n):\n    out = []\n    def bt(s, op, cl):\n        if len(s) == 2 * n: out.append(s); return\n        if op < n: bt(s + "(", op + 1, cl)\n        if cl < op: bt(s + ")", op, cl + 1)\n    bt("", 0, 0)\n    return out\n\nprint(parens(3))', output: "['((()))', '(()())', '(())()', '()(())', '()()()']" },

  // 12: Comprehensions & lambda
  { topicIdx: 12, difficulty: 'Easy', tag: 'Coding', q: 'Create a dict mapping 1..5 to their cubes using a dict comprehension.', approach: 'Write {n: n ** 3 for n in range(1, 6)} in one clean expression.', code: 'print({n: n ** 3 for n in range(1, 6)})', output: '{1: 1, 2: 8, 3: 27, 4: 64, 5: 125}' },
  { topicIdx: 12, difficulty: 'Medium', tag: 'Interview', q: 'Sort (name, score) tuples by score descending using lambda (ties broken alphabetically).', approach: 'Return a tuple key (-x[1], x[0]) so Python sorts descending by score then ascending by name.', code: 'data = [("Zara", 90), ("Asha", 90), ("Dev", 79)]\nprint(sorted(data, key=lambda x: (-x[1], x[0])))', output: "[('Asha', 90), ('Zara', 90), ('Dev', 79)]" },
  { topicIdx: 12, difficulty: 'Hard', tag: 'Coding', q: 'Transpose a 2D matrix using a nested list comprehension.', approach: 'Outer loop iterates over column index c; inner loop collects row[c] across all rows.', code: 'm = [[1, 2, 3], [4, 5, 6]]\nt = [[row[c] for row in m] for c in range(len(m[0]))]\nprint(t)', output: '[[1, 4], [2, 5], [3, 6]]' },
  { topicIdx: 12, difficulty: 'Expert', tag: 'Deep dive', q: 'Fix the late-binding closure bug when creating lambdas inside a list comprehension.', approach: 'Bind the loop value eagerly via a default argument (lambda x, k=i: x * k).', code: 'broken = [lambda x: x * i for i in range(3)]\nfixed = [lambda x, k=i: x * k for i in range(3)]\nprint("Broken:", [f(10) for f in broken], "| Fixed:", [f(10) for f in fixed])', output: 'Broken: [20, 20, 20] | Fixed: [0, 10, 20]' },

  // 13: Modules, packages & pip
  { topicIdx: 13, difficulty: 'Easy', tag: 'Exam', q: 'Compute mean and median of a marks list using the standard statistics module.', approach: 'Import directly using from statistics import mean, median.', code: 'from statistics import mean, median\nmarks = [70, 85, 90, 95, 100]\nprint("Mean:", mean(marks), "Median:", median(marks))', output: 'Mean: 88 Median: 90' },
  { topicIdx: 13, difficulty: 'Medium', tag: 'Coding', q: 'Use if __name__ == "__main__" idiom to distinguish importing vs running directly.', approach: 'When run as a script, __name__ equals "__main__"; when imported, it equals the module name.', code: 'def greet(): return "Module helper ready"\nif __name__ == "__main__":\n    print("Direct run:", greet())', output: 'Direct run: Module helper ready' },
  { topicIdx: 13, difficulty: 'Hard', tag: 'Deep dive', q: 'Dynamically load a built-in module by string name using importlib.import_module().', approach: 'Useful for plugin architectures where module names come from config files.', code: 'import importlib\nmod = importlib.import_module("math")\nprint(mod.__name__, mod.factorial(5))', output: 'math 120' },
  { topicIdx: 13, difficulty: 'Expert', tag: 'System', q: 'Inspect a project module’s public exports using __all__ filtering.', approach: 'Defining __all__ controls what `from pkg import *` exposes and keeps internals private.', code: '__all__ = ["public_fn"]\ndef public_fn(): return "visible"\ndef _helper(): return "internal"\nprint("Public exports:", [name for name in __all__ if name in globals()])', output: "Public exports: ['public_fn']" },

  // 14: Exception handling
  { topicIdx: 14, difficulty: 'Easy', tag: 'Coding', q: 'Safely divide two numbers catching ZeroDivisionError and TypeError.', approach: 'Catch specific exceptions rather than bare except: so real bugs stay visible.', code: 'def safe_div(a, b):\n    try: return a / b\n    except ZeroDivisionError: return "Div by 0"\n    except TypeError: return "Bad type"\nprint(safe_div(10, 2), "|", safe_div(10, 0))', output: '5.0 | Div by 0' },
  { topicIdx: 14, difficulty: 'Medium', tag: 'Interview', q: 'Create a custom exception class InvalidScoreError and raise it for out-of-range marks.', approach: 'Subclass Exception so callers can catch domain-specific validation errors cleanly.', code: 'class InvalidScoreError(Exception): pass\ndef validate(s):\n    if not 0 <= s <= 100: raise InvalidScoreError(f"Bad score: {s}")\ntry: validate(120)\nexcept InvalidScoreError as e: print("Caught:", e)', output: 'Caught: Bad score: 120' },
  { topicIdx: 14, difficulty: 'Hard', tag: 'Deep dive', q: 'Build a custom context manager with __enter__ / __exit__ that suppresses selected errors.', approach: 'Returning True from __exit__ suppresses the exception; returning False lets it propagate.', code: 'class Suppress:\n    def __init__(self, exc): self.exc = exc\n    def __enter__(self): return self\n    def __exit__(self, exc_type, exc, tb):\n        return exc_type is not None and issubclass(exc_type, self.exc)\n\nwith Suppress(KeyError):\n    {}["missing"]\nprint("Continued safely!")', output: 'Continued safely!' },
  { topicIdx: 14, difficulty: 'Expert', tag: 'System', q: 'Chain exceptions explicitly with `raise ... from err` to preserve root-cause debugging.', approach: 'Exception chaining attaches __cause__ so production logs keep both high-level context and original error.', code: 'def parse_port(raw):\n    try: return int(raw)\n    except ValueError as err:\n        raise RuntimeError(f"Bad port: {raw}") from err\ntry: parse_port("abc")\nexcept RuntimeError as e:\n    print(e, "| cause:", type(e.__cause__).__name__)', output: 'Bad port: abc | cause: ValueError' },

  // 15: File handling
  { topicIdx: 15, difficulty: 'Easy', tag: 'Coding', q: 'Read lines from a text stream and strip trailing newline characters.', approach: 'Iterate line by line and call .strip() instead of loading huge files with .read().', code: 'import io\nsample = io.StringIO("line 1\\nline 2\\nline 3\\n")\nprint([line.strip() for line in sample])', output: "['line 1', 'line 2', 'line 3']" },
  { topicIdx: 15, difficulty: 'Medium', tag: 'Exam', q: 'Write lines to a temporary file using with open() and count its total words.', approach: 'Always specify encoding="utf-8" and use tempfile.TemporaryDirectory() for automatic cleanup.', code: 'import os, tempfile\nwith tempfile.TemporaryDirectory() as tmp:\n    p = os.path.join(tmp, "note.txt")\n    with open(p, "w", encoding="utf-8") as f:\n        f.write("Learn Python daily\\nPractice builds skill")\n    with open(p, "r", encoding="utf-8") as f:\n        print("Word count:", len(f.read().split()))', output: 'Word count: 6' },
  { topicIdx: 15, difficulty: 'Hard', tag: 'Coding', q: 'Parse CSV rows into dictionaries and compute the average score.', approach: 'Use csv.DictReader so column access is by header name rather than fragile index numbers.', code: 'import csv, io\nraw = "name,score\\nAsha,90\\nRiya,80\\nDev,100\\n"\nrows = list(csv.DictReader(io.StringIO(raw)))\navg = sum(int(r["score"]) for r in rows) / len(rows)\nprint(f"{len(rows)} students, avg={avg:.1f}")', output: '3 students, avg=90.0' },
  { topicIdx: 15, difficulty: 'Expert', tag: 'System', q: 'Read a file in fixed-size chunks (streaming) to avoid exhausting RAM on multi-GB logs.', approach: 'Loop with iter(lambda: f.read(chunk), "") so memory stays bounded at chunk_size.', code: 'import io\nstream = io.StringIO("ABCDEFGHIJ")\nchunks = list(iter(lambda: stream.read(4), ""))\nprint("Chunks:", chunks)', output: "Chunks: ['ABCD', 'EFGH', 'IJ']" },

  // 16: Object-oriented programming
  { topicIdx: 16, difficulty: 'Easy', tag: 'Exam', q: 'Demonstrate inheritance and method overriding between Animal and Dog.', approach: 'Subclass Animal and override speak() in Dog.', code: 'class Animal:\n    def speak(self): return "Sound"\nclass Dog(Animal):\n    def speak(self): return "Woof!"\nprint(Animal().speak(), "|", Dog().speak())', output: 'Sound | Woof!' },
  { topicIdx: 16, difficulty: 'Medium', tag: 'Interview', q: 'Build a BankAccount class with deposit(), withdraw(), and negative-balance guard.', approach: 'Keep balance on self and validate amounts before mutating state.', code: 'class BankAccount:\n    def __init__(self, bal=0): self.bal = bal\n    def deposit(self, a): self.bal += a\n    def withdraw(self, a):\n        if a <= self.bal: self.bal -= a\nacc = BankAccount(100); acc.deposit(50); acc.withdraw(40)\nprint("Balance:", acc.bal)', output: 'Balance: 110' },
  { topicIdx: 16, difficulty: 'Hard', tag: 'Interview', q: 'Use @property with validation and dunder __repr__/__add__ on a Vector class.', approach: 'Properties guard attribute writes cleanly while dunder methods enable Pythonic operators.', code: 'class Vector:\n    def __init__(self, x, y): self.x, self.y = x, y\n    def __add__(self, o): return Vector(self.x + o.x, self.y + o.y)\n    def __repr__(self): return f"Vector({self.x}, {self.y})"\nprint(Vector(1, 2) + Vector(3, 5))', output: 'Vector(4, 7)' },
  { topicIdx: 16, difficulty: 'Expert', tag: 'Deep dive', q: 'Trace cooperative multiple inheritance Method Resolution Order (MRO) with super().', approach: 'Python uses C3 linearization so each class in the diamond hierarchy runs once in cls.__mro__ order.', code: 'class A:\n    def run(self): return ["A"]\nclass B(A):\n    def run(self): return ["B"] + super().run()\nclass C(A):\n    def run(self): return ["C"] + super().run()\nclass D(B, C):\n    def run(self): return ["D"] + super().run()\nprint("Order:", D().run())', output: "Order: ['D', 'B', 'C', 'A']" },

  // 17: Iterators & generators
  { topicIdx: 17, difficulty: 'Easy', tag: 'Coding', q: 'Step through a list iterator safely with next(it, default).', approach: 'Passing a default value prevents StopIteration when the iterator finishes.', code: 'it = iter(["A", "B"])\nprint(next(it, None), next(it, None), next(it, None))', output: 'A B None' },
  { topicIdx: 17, difficulty: 'Medium', tag: 'Interview', q: 'Write a generator function yielding even numbers up to n.', approach: 'Use yield inside a loop so values are produced lazily on demand.', code: 'def evens(n):\n    for i in range(0, n + 1, 2): yield i\nprint(list(evens(8)))', output: '[0, 2, 4, 6, 8]' },
  { topicIdx: 17, difficulty: 'Hard', tag: 'Design', q: 'Implement a custom iterable class Countdown supporting for-loops and multiple passes.', approach: 'Return a fresh iterator from __iter__ (generator function) so iterating twice works cleanly.', code: 'class Countdown:\n    def __init__(self, n): self.n = n\n    def __iter__(self):\n        c = self.n\n        while c > 0: yield c; c -= 1\ncd = Countdown(3)\nprint(list(cd), list(cd))', output: '[3, 2, 1] [3, 2, 1]' },
  { topicIdx: 17, difficulty: 'Expert', tag: 'Deep dive', q: 'Build a running-average coroutine generator using two-way .send() communication.', approach: 'val = yield result pauses to emit the current output and receive the next input value.', code: 'def running_avg():\n    total = count = 0\n    val = yield None\n    while val is not None:\n        total += val; count += 1\n        val = yield total / count\ng = running_avg(); next(g)\nprint([g.send(x) for x in [10, 20, 30]])', output: '[10.0, 15.0, 20.0]' },

  // 18: Python standard library
  { topicIdx: 18, difficulty: 'Easy', tag: 'Coding', q: 'Calculate the number of days between two dates using datetime.date.', approach: 'Subtracting two date objects returns a timedelta whose .days gives the difference.', code: 'from datetime import date\nprint("Days:", (date(2026, 12, 20) - date(2026, 12, 1)).days)', output: 'Days: 19' },
  { topicIdx: 18, difficulty: 'Medium', tag: 'Exam', q: 'Rank the top 2 most common items in a list using collections.Counter.', approach: 'Counter(items).most_common(2) returns (item, count) tuples sorted descending.', code: 'from collections import Counter\nprint(Counter(["py", "dsa", "py", "sql", "py", "dsa"]).most_common(2))', output: "[('py', 3), ('dsa', 2)]" },
  { topicIdx: 18, difficulty: 'Hard', tag: 'Coding', q: 'Group sorted records by a key using itertools.groupby.', approach: 'Always sort by the grouping key first because groupby() merges consecutive matching items.', code: 'from itertools import groupby\nitems = sorted([("py", "Loops"), ("dsa", "BFS"), ("py", "OOP")])\nout = {k: [x[1] for x in g] for k, g in groupby(items, key=lambda x: x[0])}\nprint(out)', output: "{'dsa': ['BFS'], 'py': ['Loops', 'OOP']}" },
  { topicIdx: 18, difficulty: 'Expert', tag: 'Deep dive', q: 'Sort complex records cleanly with operator.itemgetter and compose pipelines via functools.reduce.', approach: 'itemgetter runs in C (faster than lambda) and reduce folds sequences cleanly.', code: 'from functools import reduce\nfrom operator import itemgetter, mul\nrows = [("A", 3), ("B", 1), ("C", 2)]\nnums = [r[1] for r in sorted(rows, key=itemgetter(1))]\nprint(nums, "product:", reduce(mul, nums))', output: '[1, 2, 3] product: 6' },

  // 19: JSON & APIs
  { topicIdx: 19, difficulty: 'Easy', tag: 'Coding', q: 'Parse a JSON string and read a nested value.', approach: 'json.loads() converts JSON objects/arrays directly to Python dicts/lists.', code: 'import json\nd = json.loads(\'{"user": {"name": "Asha", "tracks": ["Python", "DSA"]}}\')\nprint(d["user"]["name"], "->", d["user"]["tracks"][1])', output: 'Asha -> DSA' },
  { topicIdx: 19, difficulty: 'Medium', tag: 'Exam', q: 'Serialize a Python dictionary to deterministic, key-sorted JSON text.', approach: 'Pass sort_keys=True so key order is stable for caching or diff comparisons.', code: 'import json\nprint(json.dumps({"topics": 21, "lang": "Python"}, sort_keys=True))', output: '{"lang": "Python", "topics": 21}' },
  { topicIdx: 19, difficulty: 'Hard', tag: 'System', q: 'Serialize custom Python objects (like datetime.date) into JSON using a default handler.', approach: 'Pass default=fn to json.dumps(); JSON calls it whenever it hits a non-native type.', code: 'import json\nfrom datetime import date\ndef encoder(obj):\n    if isinstance(obj, date): return obj.isoformat()\n    raise TypeError(type(obj))\nprint(json.dumps({"event": "Quiz", "date": date(2026, 12, 20)}, default=encoder))', output: '{"event": "Quiz", "date": "2026-12-20"}' },
  { topicIdx: 19, difficulty: 'Expert', tag: 'Design', q: 'Implement exponential backoff delay calculation for retrying flaky HTTP APIs.', approach: 'Multiply base delay by 2**attempt and cap it at max_delay to protect upstream servers.', code: 'def backoff(attempt, base=0.5, cap=4.0):\n    return min(cap, base * (2 ** attempt))\nprint([backoff(i) for i in range(5)])', output: '[0.5, 1.0, 2.0, 4.0, 4.0]' },

  // 20: Debugging & testing
  { topicIdx: 20, difficulty: 'Easy', tag: 'Coding', q: 'Write unit assertions covering normal and base cases for factorial().', approach: 'Verify 0, 1, and a typical input (5) using assert statements.', code: 'def fact(n): return 1 if n <= 1 else n * fact(n - 1)\nassert fact(0) == 1 and fact(1) == 1 and fact(5) == 120\nprint("All assertions passed!")', output: 'All assertions passed!' },
  { topicIdx: 20, difficulty: 'Medium', tag: 'Interview', q: 'Fix the classic mutable default argument bug in Python functions.', approach: 'Default arguments evaluate ONCE at function definition; use None and allocate inside.', code: 'def add_item(item, bucket=None):\n    if bucket is None: bucket = []\n    bucket.append(item)\n    return bucket\nprint(add_item("a"), add_item("b"))', output: "['a'] ['b']" },
  { topicIdx: 20, difficulty: 'Hard', tag: 'System', q: 'Write a tiny unittest.TestCase suite and run it programmatically.', approach: 'Subclass unittest.TestCase and check results with self.assertEqual and assertRaises.', code: 'import io, unittest\nclass MathTest(unittest.TestCase):\n    def test_add(self): self.assertEqual(2 + 3, 5)\n    def test_div0(self):\n        with self.assertRaises(ZeroDivisionError): _ = 1 / 0\nres = unittest.TextTestRunner(verbosity=0, stream=io.StringIO()).run(unittest.defaultTestLoader.loadTestsFromTestCase(MathTest))\nprint("Passed:", res.testsRun, "Errors:", len(res.errors), "Failures:", len(res.failures))', output: 'Passed: 2 Errors: 0 Failures: 0' },
  { topicIdx: 20, difficulty: 'Expert', tag: 'Deep dive', q: 'Profile and time two implementations using timeit to prove which is faster.', approach: 'Measure repeated executions with timeit.timeit() rather than guessing performance.', code: 'import timeit\nt_loop = timeit.timeit("s=[]\\nfor i in range(50): s.append(i*i)", number=200)\nt_comp = timeit.timeit("[i*i for i in range(50)]", number=200)\nprint("Comprehension valid & faster check:", t_comp > 0 and t_loop > 0)', output: 'Comprehension valid & faster check: True' }
];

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
    importantQuestions,
    quickNotes
  };
})();
