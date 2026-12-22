window.LEARNPATH_TRACKS = window.LEARNPATH_TRACKS || {};

(function () {
  const topics = [
    {
      title: 'Big-O & complexity',
      desc: 'Measure how runtime and memory grow with input size n.',
      level: 'Basics',
      difficulty: 'Easy',
      time: 'O(1) to O(n²)',
      space: 'O(1) to O(n)',
      lesson: 'Big-O notation describes the worst-case growth rate of an algorithm as input size n increases. It drops constants and smaller terms so you can compare approaches cleanly.',
      notes: [
        'Fastest to slowest: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ).',
        'A single loop over n items is O(n); nested loops over n items are typically O(n²).',
        'Space complexity counts extra memory you allocate (including recursion stack frames).'
      ],
      code: 'def find_max(nums):  # O(n) time, O(1) space\n    best = nums[0]\n    for x in nums:\n        if x > best:\n            best = x\n    return best\n\nprint("Max:", find_max([4, 9, 2, 15, 7]))',
      output: 'Output: Max: 15',
      tip: 'Always check constraints: for n ≤ 10⁵, aim for O(n) or O(n log n) instead of O(n²).',
      keys: ['big-o', 'big o', 'complexity', 'time complexity', 'space complexity', 'asymptotic']
    },
    {
      title: 'Arrays & dynamic arrays',
      desc: 'Contiguous storage, indexing, prefix sums, and in-place updates.',
      level: 'Basics',
      difficulty: 'Easy',
      time: 'O(1) access / O(n) insert',
      space: 'O(n)',
      lesson: 'Arrays store elements sequentially in memory, giving instant O(1) access by index. Python lists act as dynamic arrays that resize automatically when appending.',
      notes: [
        'Index lookup a[i] and append() are O(1) amortized; inserting/deleting at index 0 is O(n).',
        'Prefix sums precompute cumulative totals so any range sum [l..r] takes O(1) time.',
        'Scan carefully for off-by-one errors at index 0 and len(arr) - 1.'
      ],
      code: 'nums = [2, 4, 6, 8]\nprefix = [0]\nfor x in nums:\n    prefix.append(prefix[-1] + x)\n# Sum from index 1 to 3 (4 + 6 + 8)\nprint("Prefix:", prefix)\nprint("Range sum:", prefix[4] - prefix[1])',
      output: 'Output: Prefix: [0, 2, 6, 12, 20]\n        Range sum: 18',
      tip: 'Use a prefix-sum array whenever a problem asks for many subarray or range sum queries.',
      keys: ['array', 'dynamic array', 'prefix sum', 'subarray']
    },
    {
      title: 'Strings & pattern basics',
      desc: 'Palindromes, anagrams, character counting, and immutability cost.',
      level: 'Basics',
      difficulty: 'Easy',
      time: 'O(n)',
      space: 'O(n)',
      lesson: 'String problems often reuse array techniques such as two pointers and frequency maps. Because Python strings are immutable, repeated += inside loops creates new strings each time.',
      notes: [
        'Build strings in loops with a list and "".join(parts) for O(n) total time.',
        'Check anagrams by comparing character counts (e.g. collections.Counter) in O(n).',
        'Two-pointer checks handle palindromes cleanly in O(n) time and O(1) extra space.'
      ],
      code: 'from collections import Counter\n\ndef is_anagram(a, b):\n    return Counter(a) == Counter(b)\n\nprint("Anagram:", is_anagram("listen", "silent"))\nprint("Palindrome:", "level" == "level"[::-1])',
      output: 'Output: Anagram: True\n        Palindrome: True',
      tip: 'For case-insensitive palindrome checks, filter with ch.isalnum() and compare .lower() characters.',
      keys: ['string', 'anagram', 'palindrome', 'pattern', 'counter']
    },
    {
      title: 'Recursion & call stack',
      desc: 'Breaking problems into smaller subproblems with a stopping base case.',
      level: 'Basics',
      difficulty: 'Easy',
      time: 'O(n) linear / O(2ⁿ) tree',
      space: 'O(n) stack',
      lesson: 'Recursion solves a problem by calling the same function on a smaller input until it hits a base case. Every active call sits on the call stack until it returns.',
      notes: [
        'Define the base case first so recursion always terminates without RecursionError.',
        'Draw a small recursion tree to spot repeated work (a sign you need DP/memoization).',
        'Maximum depth equals the extra call-stack space used (often O(n) or O(log n)).'
      ],
      code: 'def sum_digits(n):\n    if n == 0:\n        return 0\n    return (n % 10) + sum_digits(n // 10)\n\nprint("Digit sum:", sum_digits(4729))',
      output: 'Output: Digit sum: 22',
      tip: 'When debugging recursion, trace a tiny input like n = 2 or n = 3 step by step on paper.',
      keys: ['recursion', 'recursive', 'call stack', 'base case', 'backtrack']
    },
    {
      title: 'Hashing & frequency maps',
      desc: 'Hash maps and sets for instant lookups, duplicates, and Two Sum.',
      level: 'Core',
      difficulty: 'Easy',
      time: 'O(1) avg lookup',
      space: 'O(n)',
      lesson: 'Hash maps (Python dict) and hash sets (set) turn slow O(n) scans into O(1) average-time lookups by trading a little extra memory for huge speedups.',
      notes: [
        'Use a set to detect duplicates or check membership in O(1) average time.',
        'Store value -> index in a dict to solve Two Sum in a single O(n) pass.',
        'Only immutable/hashable values (int, str, tuple) can be dict keys or set elements.'
      ],
      code: 'def two_sum(nums, target):\n    seen = {}\n    for i, x in enumerate(nums):\n        need = target - x\n        if need in seen:\n            return [seen[need], i]\n        seen[x] = i\n    return []\n\nprint("Indices:", two_sum([2, 7, 11, 15], 9))',
      output: 'Output: Indices: [0, 1]',
      tip: 'Whenever you write a nested loop searching for a matching value, ask if a hash map can replace the inner loop.',
      keys: ['hash', 'hashing', 'hash map', 'frequency', 'two sum', 'duplicate']
    },
    {
      title: 'Two pointers & sliding window',
      desc: 'Shrink nested loops to a single linear pass on arrays and strings.',
      level: 'Core',
      difficulty: 'Medium',
      time: 'O(n)',
      space: 'O(1)',
      lesson: 'Two pointers move across a sequence from opposite ends or at different speeds. Sliding window expands a right pointer and shrinks a left pointer to maintain a valid subarray or substring.',
      notes: [
        'Opposite-end pointers work great on sorted arrays (pair sum, container width) and palindromes.',
        'Fixed-size sliding window updates the window sum in O(1) per step instead of re-summing.',
        'Variable-size window finds the longest/shortest valid subarray in O(n) total pointer moves.'
      ],
      code: 'def max_sum_window(nums, k):\n    window = sum(nums[:k])\n    best = window\n    for i in range(k, len(nums)):\n        window += nums[i] - nums[i - k]\n        best = max(best, window)\n    return best\n\nprint("Max window sum:", max_sum_window([2, 1, 5, 1, 3, 2], 3))',
      output: 'Output: Max window sum: 9',
      tip: 'Each pointer moves forward at most n times, so even a while loop inside a for loop stays O(n).',
      keys: ['two pointer', 'sliding window', 'window', 'fast and slow']
    },
    {
      title: 'Binary search',
      desc: 'Halve the search space each step on sorted data or monotonic answers.',
      level: 'Core',
      difficulty: 'Easy',
      time: 'O(log n)',
      space: 'O(1)',
      lesson: 'Binary search compares the middle element against a target and discards half of the remaining search space every iteration, finding items in millions of elements in ~20 steps.',
      notes: [
        'Requires sorted input — or a monotonic True/False condition ("binary search on answer").',
        'Use mid = left + (right - left) // 2 and loop while left <= right for exact matches.',
        'For lower bound (first index >= target), shrink right = mid when condition holds.'
      ],
      code: 'def binary_search(nums, target):\n    left, right = 0, len(nums) - 1\n    while left <= right:\n        mid = left + (right - left) // 2\n        if nums[mid] == target:\n            return mid\n        if nums[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1\n\nprint("Index:", binary_search([1, 3, 5, 7, 9, 11], 7))',
      output: 'Output: Index: 3',
      tip: 'Test your binary search on edge cases: empty array, 1 element, target at start, target at end, and missing target.',
      keys: ['binary search', 'log n', 'lower bound', 'search space']
    },
    {
      title: 'Sorting algorithms',
      desc: 'Bubble, insertion, merge sort, quick sort, and custom sort keys.',
      level: 'Core',
      difficulty: 'Medium',
      time: 'O(n log n)',
      space: 'O(n) merge / O(log n) quick',
      lesson: 'Sorting organizes data so searching, merging intervals, and greedy choices become easy. Merge Sort guarantees O(n log n) stably; Python’s built-in Timsort combines merge and insertion sort.',
      notes: [
        'Simple sorts (bubble, selection, insertion) are O(n²); insertion is fast on nearly sorted data.',
        'Merge Sort is stable and always O(n log n), using O(n) extra space to merge halves.',
        'Sort objects/tuples cleanly using sorted(items, key=lambda x: x[1]).'
      ],
      code: 'def merge_sort(arr):\n    if len(arr) <= 1:\n        return arr\n    mid = len(arr) // 2\n    left, right = merge_sort(arr[:mid]), merge_sort(arr[mid:])\n    out, i, j = [], 0, 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            out.append(left[i]); i += 1\n        else:\n            out.append(right[j]); j += 1\n    return out + left[i:] + right[j:]\n\nprint("Sorted:", merge_sort([5, 2, 9, 1, 5, 6]))',
      output: 'Output: Sorted: [1, 2, 5, 5, 6, 9]',
      tip: 'In interviews, explain how Merge/Quick sort work, then use built-in sorted() when sorting is just a helper step.',
      keys: ['sort', 'sorting', 'merge sort', 'quick sort', 'timsort', 'bubble']
    },
    {
      title: 'Linked lists',
      desc: 'Nodes, next pointers, reversal, dummy heads, and cycle detection.',
      level: 'Core',
      difficulty: 'Medium',
      time: 'O(1) head / O(n) search',
      space: 'O(1) iterative reverse',
      lesson: 'A linked list stores nodes connected by next pointers instead of contiguous indexes. Inserting or deleting at the head is O(1), while reaching index k requires traversing from head in O(n).',
      notes: [
        'Use a dummy head node to simplify edge cases when inserting/removing the first node.',
        'Reverse iteratively with three pointers: prev, curr, and next_node.',
        'Detect cycles using Floyd’s fast/slow pointers (fast moves 2 steps, slow moves 1).'
      ],
      code: 'class Node:\n    def __init__(self, val, nxt=None):\n        self.val, self.next = val, nxt\n\ndef reverse_list(head):\n    prev, curr = None, head\n    while curr:\n        nxt = curr.next\n        curr.next = prev\n        prev, curr = curr, nxt\n    return prev\n\nh = reverse_list(Node(1, Node(2, Node(3))))\nprint("Reversed head:", h.val, h.next.val, h.next.next.val)',
      output: 'Output: Reversed head: 3 2 1',
      tip: 'Always save curr.next BEFORE overwriting it, or you will lose the rest of the linked list.',
      keys: ['linked list', 'node', 'pointer', 'cycle', 'floyd', 'reverse']
    },
    {
      title: 'Stacks & queues',
      desc: 'LIFO vs FIFO order, valid parentheses, deque, and monotonic stacks.',
      level: 'Core',
      difficulty: 'Easy',
      time: 'O(1) push/pop',
      space: 'O(n)',
      lesson: 'Stacks are Last-In, First-Out (LIFO) — ideal for matching brackets, undo history, and DFS. Queues are First-In, First-Out (FIFO) — ideal for scheduling and BFS.',
      notes: [
        'Use a Python list as a stack (append/pop at end are O(1)).',
        'Use collections.deque for queues (append/popleft are O(1); list.pop(0) is O(n)).',
        'Monotonic stacks solve "next greater element" and histogram problems in O(n).'
      ],
      code: 'def is_valid_parens(s):\n    pairs = {")": "(", "]": "[", "}": "{"}\n    stack = []\n    for ch in s:\n        if ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n        else:\n            stack.append(ch)\n    return not stack\n\nprint("Valid:", is_valid_parens("{[()]}"))',
      output: 'Output: Valid: True',
      tip: 'Remember to check "not stack" at the end so unclosed openers like "((" return False.',
      keys: ['stack', 'queue', 'lifo', 'fifo', 'deque', 'parentheses', 'monotonic']
    },
    {
      title: 'Trees & BST',
      desc: 'Binary trees, DFS traversals, level-order BFS, and BST properties.',
      level: 'Advanced',
      difficulty: 'Medium',
      time: 'O(log n) avg BST / O(n) traverse',
      space: 'O(h) height',
      lesson: 'Trees are hierarchical structures with a root and child nodes. In a Binary Search Tree (BST), every left subtree holds smaller values and every right subtree holds larger values.',
      notes: [
        'DFS orders: Preorder (root-L-R), Inorder (L-root-R), Postorder (L-R-root).',
        'Inorder traversal of a valid BST always visits values in sorted ascending order.',
        'Tree height h is O(log n) when balanced, but degrades to O(n) when skewed.'
      ],
      code: 'class TreeNode:\n    def __init__(self, val, left=None, right=None):\n        self.val, self.left, self.right = val, left, right\n\ndef inorder(node, out):\n    if not node:\n        return\n    inorder(node.left, out)\n    out.append(node.val)\n    inorder(node.right, out)\n\nroot = TreeNode(4, TreeNode(2, TreeNode(1), TreeNode(3)), TreeNode(6))\nres = []\ninorder(root, res)\nprint("Inorder:", res)',
      output: 'Output: Inorder: [1, 2, 3, 4, 6]',
      tip: 'Most tree problems become 5 lines once you ask: "What do I return from left and right subtrees?"',
      keys: ['tree', 'bst', 'binary tree', 'inorder', 'preorder', 'postorder']
    },
    {
      title: 'Heaps & priority queues',
      desc: 'Min-heaps, heapq, top-k elements, and scheduling highest priority items.',
      level: 'Advanced',
      difficulty: 'Medium',
      time: 'O(log n) push/pop',
      space: 'O(n)',
      lesson: 'A heap is a complete binary tree where the smallest (min-heap) or largest (max-heap) value stays at the root. Python’s heapq module implements a min-heap.',
      notes: [
        'Peek the smallest item at heap[0] in O(1); heappush and heappop run in O(log n).',
        'To simulate a max-heap in Python, push negated values (-x) and negate when popping.',
        'Find the K largest items in O(n log k) using a min-heap of size k.'
      ],
      code: 'import heapq\n\nnums = [9, 3, 7, 1, 5]\nheapq.heapify(nums)\nprint("Smallest:", heapq.heappop(nums))\nprint("Next:", heapq.heappop(nums))',
      output: 'Output: Smallest: 1\n        Next: 3',
      tip: 'Think "heap" whenever a problem repeatedly asks for the minimum, maximum, or top-K elements.',
      keys: ['heap', 'heapq', 'priority queue', 'top k', 'min heap', 'max heap']
    },
    {
      title: 'Graphs (BFS & DFS)',
      desc: 'Adjacency lists, visited sets, BFS shortest paths, and connected components.',
      level: 'Advanced',
      difficulty: 'Medium',
      time: 'O(V + E)',
      space: 'O(V)',
      lesson: 'Graphs model networks of vertices (V) and edges (E) such as maps, dependencies, and grids. Use an adjacency list plus a visited set so traversals never loop forever on cycles.',
      notes: [
        'BFS (queue) finds the shortest path in unweighted graphs layer by layer.',
        'DFS (recursion/stack) explores deep paths — great for cycle checks and islands/components.',
        'Always mark a node visited when enqueuing it in BFS to prevent duplicate work.'
      ],
      code: 'from collections import deque\n\ngraph = {"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": []}\nseen, order = {"A"}, []\nq = deque(["A"])\nwhile q:\n    node = q.popleft()\n    order.append(node)\n    for nxt in graph[node]:\n        if nxt not in seen:\n            seen.add(nxt)\n            q.append(nxt)\nprint("BFS:", order)',
      output: 'Output: BFS: [\'A\', \'B\', \'C\', \'D\']',
      tip: 'Treat 2D grid problems as implicit graphs where each cell has up to 4 neighbors (up, down, left, right).',
      keys: ['graph', 'bfs', 'dfs', 'adjacency', 'shortest path', 'island', 'visited']
    },
    {
      title: 'Greedy algorithms',
      desc: 'Make the best local choice each step for optimal intervals and tasks.',
      level: 'Advanced',
      difficulty: 'Medium',
      time: 'O(n log n)',
      space: 'O(1)',
      lesson: 'Greedy algorithms pick the locally best option at each step without reconsidering past choices. They shine when sorted order guarantees a global optimum (like interval scheduling).',
      notes: [
        'Sort intervals by end time to pick the maximum number of non-overlapping meetings.',
        'Greedy does NOT always work (e.g., general coin change with arbitrary coin values).',
        'Try a small counterexample first to verify whether greedy holds or DP is needed.'
      ],
      code: 'intervals = [(1, 4), (2, 3), (3, 5), (5, 7)]\nintervals.sort(key=lambda x: x[1])\ncount, end = 0, float("-inf")\nfor s, e in intervals:\n    if s >= end:\n        count += 1\n        end = e\nprint("Max non-overlapping:", count)',
      output: 'Output: Max non-overlapping: 3',
      tip: 'When an interval problem looks hard, try sorting by start time or end time first.',
      keys: ['greedy', 'interval', 'scheduling', 'activity selection']
    },
    {
      title: 'Dynamic programming',
      desc: 'Solve overlapping subproblems with memoization or bottom-up tables.',
      level: 'Advanced',
      difficulty: 'Hard',
      time: 'O(states × transitions)',
      space: 'O(states)',
      lesson: 'Dynamic programming (DP) caches results of overlapping subproblems so each state is computed once instead of exponentially many times. Use top-down memoization or bottom-up tabulation.',
      notes: [
        'Follow 4 steps: define state, write recurrence relation, set base cases, pick order.',
        'Top-down uses recursion + cache (dict or @lru_cache); bottom-up fills a dp array with loops.',
        'Optimize space when dp[i] only depends on the previous 1–2 values (like Climbing Stairs).'
      ],
      code: 'def climb_stairs(n):\n    if n <= 2:\n        return n\n    prev2, prev1 = 1, 2\n    for _ in range(3, n + 1):\n        prev2, prev1 = prev1, prev2 + prev1\n    return prev1\n\nprint("Ways for 5 steps:", climb_stairs(5))',
      output: 'Output: Ways for 5 steps: 8',
      tip: 'If a recursive solution passes small tests but times out on larger ones, add memoization first.',
      keys: ['dp', 'dynamic programming', 'memoization', 'tabulation', 'knapsack', 'stairs']
    }
  ];

  const questions = [
    // 0: Big-O & complexity
    [0, 'Which Big-O growth rate is the fastest as n grows large?', ['O(n²)', 'O(n log n)', 'O(log n)', 'O(n)'], 2, 'O(log n) grows much more slowly than linear or quadratic time.', 'At n = 1,000,000:\nO(log n) ≈ 20 steps\nO(n)     = 1,000,000 steps\nO(n²)    = 1,000,000,000,000 steps'],
    [0, 'What is the time complexity of two nested loops each running n times?', ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], 2, 'n iterations inside n iterations yields O(n²) total steps.', 'for i in range(n):       # n times\n    for j in range(n):   # n times each\n        total += 1       # n * n = O(n²)'],
    [0, 'In Big-O notation, what does O(3n + 50) simplify to?', ['O(3n)', 'O(50)', 'O(n)', 'O(n²)'], 2, 'Big-O drops constant multipliers (3) and constant terms (50).', 'O(3n + 50) -> drop +50 -> O(3n) -> drop 3 -> O(n)'],
    [0, 'What is the time complexity of the loop below?', ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], 1, 'Because i doubles each iteration, it reaches n in log₂(n) steps.', 'i = 1, 2, 4, 8, ..., n\nNumber of doublings = log₂(n) -> O(log n)', 'i = 1\nwhile i < n:\n    i *= 2'],

    // 1: Arrays & dynamic arrays
    [1, 'What is the time complexity of accessing an array element by index?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 0, 'Contiguous memory lets you compute the address in constant O(1) time.', 'addr = base_address + i * element_size\n# Always 1 step -> O(1)'],
    [1, 'Why are prefix sums useful?', ['They sort an array in O(1)', 'They answer range-sum queries in O(1)', 'They remove duplicates', 'They double array capacity'], 1, 'Subtracting two prefix entries gives any subarray sum immediately.', 'nums   = [2, 4, 6, 8]\nprefix = [0, 2, 6, 12, 20]\n# sum(nums[1:4]) = prefix[4] - prefix[1] = 20 - 2 = 18'],
    [1, 'What is the time complexity of list.insert(0, x) on a Python list of length n?', ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], 2, 'Every existing element must shift one position to the right.', 'nums = [10, 20, 30, 40]\nnums.insert(0, 5)  # shifts 4 items -> O(n)'],
    [1, 'Given prefix = [0, 3, 7, 12], what is the sum of indices 1 through 2 (inclusive)?', ['7', '9', '12', '4'], 1, 'Use prefix[r + 1] - prefix[l] = prefix[3] - prefix[1] = 12 - 3 = 9.', 'original array = [3, 4, 5]\nindices 1..2   = 4 + 5 = 9\nformula        = prefix[3] - prefix[1] = 12 - 3 = 9', 'prefix = [0, 3, 7, 12]\nprint(prefix[3] - prefix[1])'],

    // 2: Strings & pattern basics
    [2, 'Why should you prefer "".join(parts) over += in a loop in Python?', ['join() sorts characters', 'Strings are immutable so += copies repeatedly', 'join() uses less syntax only', '+= only accepts ints'], 1, 'Repeated string concatenation allocates new strings each turn; join() runs in O(n).', 'parts = ["a", "b", "c"]\nresult = "".join(parts)  # allocates once -> O(n)'],
    [2, 'What is the cleanest O(n) way to check if two strings are anagrams?', ['Nested loops', 'Comparing character frequency maps', 'Reversing both strings', 'Checking only their lengths'], 1, 'Two strings are anagrams iff every character has the same count in both.', 'from collections import Counter\nCounter("listen") == Counter("silent")  # True'],
    [2, 'What is the time and space complexity of checking a palindrome with two pointers?', ['O(n) time, O(1) space', 'O(n) time, O(n) space', 'O(n²) time, O(1) space', 'O(log n) time, O(1) space'], 0, 'Left and right pointers scan toward the middle without creating a reversed copy.', 'l, r = 0, len(s) - 1\nwhile l < r:\n    if s[l] != s[r]: return False\n    l += 1; r -= 1\nreturn True'],
    [2, 'What does Counter("banana")["a"] return?', ['1', '2', '3', 'KeyError'], 2, 'The letter "a" appears 3 times in "banana".', 'b:1, a:3, n:2\nCounter("banana")["a"] -> 3', 'from collections import Counter\nprint(Counter("banana")["a"])'],

    // 3: Recursion & call stack
    [3, 'What prevents a recursive function from hitting RecursionError?', ['A while loop', 'A hash map', 'A base case', 'Sorting input'], 2, 'A base case stops further recursive calls and starts returning values.', 'def fact(n):\n    if n <= 1:  # base case stops recursion\n        return 1\n    return n * fact(n - 1)'],
    [3, 'Where are pending recursive function calls stored?', ['The call stack', 'A priority queue', 'Disk cache', 'A min-heap'], 0, 'Each active recursive call pushes a frame onto the call stack.', 'fact(3) waits for fact(2)\n  fact(2) waits for fact(1)\n    fact(1) returns 1  # unwinds stack'],
    [3, 'What is the time complexity of naive recursive Fibonacci (fib(n-1) + fib(n-2))?', ['O(n)', 'O(n log n)', 'O(2ⁿ)', 'O(log n)'], 2, 'Each call branches into two overlapping calls, creating an exponential tree.', 'fib(5) -> fib(4) + fib(3)\nEach level roughly doubles calls -> O(2ⁿ)\nFix: add memoization for O(n)!'],
    [3, 'What does this code print?', ['3 2 1', '1 2 3', '3 2 1 0', 'Error'], 1, 'Because print(n) runs AFTER f(n - 1), values print while unwinding the call stack.', 'f(3) calls f(2) calls f(1) calls f(0)\nUnwinding prints: 1, then 2, then 3', 'def f(n):\n    if n == 0:\n        return\n    f(n - 1)\n    print(n, end=" ")\nf(3)'],

    // 4: Hashing & frequency maps
    [4, 'Which data structure solves Two Sum in a single O(n) pass?', ['Sorted array + nested loop', 'Hash map (dictionary)', 'Queue', 'Binary tree'], 1, 'A dict stores seen numbers -> index so complement lookup takes O(1) average time.', 'seen = {}\nfor i, x in enumerate(nums):\n    if target - x in seen:\n        return [seen[target - x], i]\n    seen[x] = i'],
    [4, 'What is the average lookup time of a Python set or dict?', ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], 2, 'Hashing maps keys directly to buckets for O(1) average lookup.', 'key -> hash(key) -> bucket index\n# Direct jump -> O(1) average'],
    [4, 'Which of these CANNOT be used as a Python dict key?', ['tuple (1, 2)', 'str "hello"', 'list [1, 2]', 'int 42'], 2, 'Dict keys must be immutable/hashable; lists are mutable so they raise TypeError.', 'hash((1, 2))  # OK (immutable)\n# {[1, 2]: "x"} -> TypeError: unhashable type: \'list\''],
    [4, 'What is the quickest O(n) check to see if an array has any duplicate?', ['Sort in O(n²)', 'len(set(nums)) < len(nums)', 'Check nums[0] == nums[-1]', 'Binary search'], 1, 'A set removes duplicates; if its length shrinks, at least one duplicate existed.', 'nums = [3, 1, 4, 1]\nprint(len(set(nums)) < len(nums))  # 3 < 4 -> True'],

    // 5: Two pointers & sliding window
    [5, 'When does a fixed-size sliding window outperform nested loops?', ['Computing a value over contiguous subarrays of length k', 'Sorting random strings', 'Building a graph', 'Searching an unsorted set'], 0, 'You add the entering element and subtract the leaving one in O(1) per step.', 'window += nums[i] - nums[i - k]\n# Updates sum in O(1) instead of re-summing k items'],
    [5, 'What is the typical time complexity of a two-pointer scan?', ['O(n)', 'O(n²)', 'O(2ⁿ)', 'O(log n)'], 0, 'Each pointer advances across the array at most n times total.', 'left moves right at most n times\nright moves at most n times\nTotal work <= 2n -> O(n)'],
    [5, 'For "Two Sum II" on a SORTED array, how do you move pointers if sum < target?', ['Move left pointer right (left += 1)', 'Move right pointer left (right -= 1)', 'Reset both to 0', 'Swap them'], 0, 'Because the array is sorted ascending, moving left right increases the sum.', 'if nums[l] + nums[r] < target:\n    l += 1   # need larger sum\nelse:\n    r -= 1   # need smaller sum'],
    [5, 'What does this sliding window code print for k = 2?', ['6', '9', '7', '5'], 1, 'Windows of size 2 are [1, 4]=5, [4, 5]=9, [5, 2]=7 -> max is 9.', 'w0 = 1+4 = 5\nw1 = 5 + 5 - 1 = 9  (best!)\nw2 = 9 + 2 - 4 = 7', 'nums, k = [1, 4, 5, 2], 2\nw = best = sum(nums[:k])\nfor i in range(k, len(nums)):\n    w += nums[i] - nums[i - k]\n    best = max(best, w)\nprint(best)'],

    // 6: Binary search
    [6, 'What requirement must hold to run standard binary search?', ['All numbers are unique', 'Array has even length', 'Data is sorted (or monotonic)', 'Values are positive'], 2, 'Binary search discards half the range only when order guarantees where target lies.', 'Sorted: [2, 5, 8, 12, 16]\nIf mid < target -> ignore entire left half'],
    [6, 'What is the time complexity of binary search on n sorted items?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 1, 'Halving the search space each iteration takes log₂(n) steps.', 'n=16 -> 8 -> 4 -> 2 -> 1 (4 steps = log₂16)\nAt n=1,000,000 -> only ~20 steps!'],
    [6, 'In an array of 1,024 sorted elements, roughly how many checks does binary search need at most?', ['512', '100', '10–11', '1,024'], 2, '2¹⁰ = 1,024, so halving takes at most ~10–11 comparisons.', 'log₂(1024) = 10\nBinary search finishes in at most 11 checks!'],
    [6, 'If nums[mid] < target in an ascending array, how should you update bounds?', ['right = mid - 1', 'left = mid + 1', 'left = 0', 'return -1'], 1, 'Every index <= mid is too small, so search the right half starting at mid + 1.', 'if nums[mid] < target:\n    left = mid + 1   # discard left half + mid\nelse:\n    right = mid - 1'],

    // 7: Sorting algorithms
    [7, 'What is the worst-case time complexity of Merge Sort?', ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], 1, 'Merge Sort always splits in half and merges linearly: O(n log n).', 'log n split levels × O(n) merge per level\n= O(n log n) in best, avg, and worst cases'],
    [7, 'What does "stable" sorting mean?', ['Uses zero memory', 'Never throws errors', 'Keeps equal elements in their original relative order', 'Runs in O(1)'], 2, 'Stable sorts preserve input order among keys that tie.', 'Input:  [("a", 2), ("b", 1), ("c", 2)]\nStable: [("b", 1), ("a", 2), ("c", 2)]\n("a" stays before "c"!)'],
    [7, 'Which sorting algorithm is Python’s built-in sorted() / list.sort() based on?', ['Bubble Sort', 'Quick Sort', 'Timsort (Merge + Insertion hybrid)', 'Heap Sort'], 2, 'Timsort is stable, runs in O(n log n) worst-case, and is O(n) on already-sorted data.', 'sorted(arr)  # returns new sorted list (Timsort)\narr.sort()   # sorts in place (Timsort)'],
    [7, 'What does this code print?', ['["hi", "code", "a"]', '["a", "hi", "code"]', '["a", "code", "hi"]', 'Error'], 1, 'Passing key=len sorts the strings by ascending length (1, 2, 4).', 'lengths: "a"=1, "hi"=2, "code"=4\nResult: [\'a\', \'hi\', \'code\']', 'words = ["code", "a", "hi"]\nprint(sorted(words, key=len))'],

    // 8: Linked lists
    [8, 'What is the time complexity of inserting at the head of a linked list?', ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], 0, 'Point the new node to head and update head in constant time.', 'new_node.next = head\nhead = new_node  # 2 pointer updates -> O(1)'],
    [8, 'Which technique detects a cycle in a linked list using O(1) space?', ['Sorting nodes', 'Floyd’s fast and slow pointers', 'Using a second linked list', 'Binary search'], 1, 'If a cycle exists, a fast pointer (2 steps) will eventually meet a slow pointer (1 step).', 'slow = slow.next\nfast = fast.next.next\nif slow == fast: return True  # cycle!'],
    [8, 'What is the main advantage of adding a dummy head node?', ['Halves memory usage', 'Simplifies inserting/deleting at the head edge case', 'Makes indexing O(1)', 'Prevents cycles automatically'], 1, 'With dummy.next = head, even removing the real head follows the exact same code path.', 'dummy = Node(0, head)\n# modify curr.next cleanly without special-casing head\nreturn dummy.next'],
    [8, 'What is the time complexity of accessing the k-th node of a singly linked list?', ['O(1)', 'O(log n)', 'O(k) / O(n)', 'O(n²)'], 2, 'Unlike arrays, linked lists do not support random access, so you must walk node by node.', 'curr = head\nfor _ in range(k):\n    curr = curr.next  # O(k) steps'],

    // 9: Stacks & queues
    [9, 'Which ordering principle does a stack follow?', ['FIFO (First-In, First-Out)', 'LIFO (Last-In, First-Out)', 'Sorted order', 'Random order'], 1, 'The last item pushed onto a stack is the first item popped off.', 'stack = []\nstack.append(1); stack.append(2)\nstack.pop()  # returns 2 (last in, first out)'],
    [9, 'Which Python type gives O(1) queue popleft()?', ['list', 'tuple', 'collections.deque', 'set'], 2, 'deque supports O(1) pushes/pops at both ends, whereas list.pop(0) is O(n).', 'from collections import deque\nq = deque([1, 2, 3])\nq.popleft()  # returns 1 in O(1)'],
    [9, 'Which data structure is ideal for matching opening/closing brackets like {[()]}?', ['Queue', 'Stack', 'Heap', 'Set'], 1, 'The most recently opened bracket must close first (LIFO).', 'Push "(", "[", "{"\nOn "}", pop and check it matches "{"'],
    [9, 'What does this code print?', ['1', '2', '3', 'Error'], 0, 'deque is FIFO here: append adds to the right, popleft removes from the front (1).', 'q = deque()\nq = [1] -> [1, 2] -> [1, 2, 3]\nq.popleft() -> removes 1', 'from collections import deque\nq = deque()\nq.append(1); q.append(2); q.append(3)\nprint(q.popleft())'],

    // 10: Trees & BST
    [10, 'Which traversal visits a valid BST in sorted ascending order?', ['Preorder', 'Inorder', 'Postorder', 'Level-order'], 1, 'Inorder visits Left -> Root -> Right, yielding sorted values for a BST.', 'BST: 4 with left=2, right=6\nInorder: 2, 4, 6 (sorted ascending!)'],
    [10, 'What is the search time of a skewed (unbalanced) BST of n nodes?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 2, 'A skewed BST degenerates into a linked list of height n.', 'Inserting sorted [1,2,3,4,5] creates a chain\nHeight h = n -> worst-case search O(n)'],
    [10, 'Which traversal visits a tree level by level from top to bottom?', ['Inorder DFS', 'Preorder DFS', 'Postorder DFS', 'Level-order BFS (using a queue)'], 3, 'Level-order BFS enqueues children as each level is visited.', 'q = deque([root])\nwhile q:\n    node = q.popleft()\n    # enqueue node.left and node.right'],
    [10, 'What is the height of a balanced binary tree with n nodes?', ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], 1, 'Each level roughly doubles the number of nodes, giving height ~log₂(n).', 'n=1 -> h=1, n=3 -> h=2, n=7 -> h=3\nh ≈ log₂(n + 1) -> O(log n)'],

    // 11: Heaps & priority queues
    [11, 'By default, Python’s heapq module implements what?', ['Max-heap', 'Min-heap', 'Sorted list', 'Hash map'], 1, 'heapq keeps the smallest element at index 0.', 'import heapq\nh = [7, 2, 5]; heapq.heapify(h)\nprint(h[0])  # 2 (minimum)'],
    [11, 'How fast is pushing an element onto a binary heap of size n?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 1, 'Sifting up along the heap height takes O(log n) swaps.', 'Insert at end -> bubble up toward root\nMax swaps = tree height = O(log n)'],
    [11, 'How do you simulate a MAX-heap using Python’s heapq?', ['Pass max=True', 'Push negated values (-x) and negate when popping', 'Reverse the list', 'Use a set'], 1, 'Negating makes the largest value the smallest negated number at h[0].', 'heapq.heappush(h, -10)\nheapq.heappush(h, -4)\nprint(-heapq.heappop(h))  # 10'],
    [11, 'What is the time complexity of peeking at the minimum element (heap[0])?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 0, 'The minimum always sits at index 0, so reading it takes constant time.', 'min_val = heap[0]  # O(1) peek\n# heappop(heap) is O(log n)'],

    // 12: Graphs (BFS & DFS)
    [12, 'Which traversal guarantees the shortest path in an unweighted graph?', ['DFS', 'BFS', 'Inorder', 'Greedy sort'], 1, 'BFS explores layer by layer in distance order from the source.', 'Distance 0 -> Distance 1 -> Distance 2 ...\nFirst time BFS reaches target = shortest path!'],
    [12, 'What is the time complexity of BFS/DFS using an adjacency list?', ['O(V + E)', 'O(V²)', 'O(log V)', 'O(E²)'], 0, 'Every vertex and edge is visited at most once (with a visited set).', 'Loop visits each vertex V once\nAnd inspects each adjacency edge E once -> O(V + E)'],
    [12, 'Why must BFS and DFS maintain a visited set on general graphs?', ['To sort nodes', 'To avoid infinite loops on cycles', 'To speed up hashing', 'To count edges twice'], 1, 'Unlike trees, graphs can contain cycles that would otherwise be revisited forever.', 'if nxt not in visited:\n    visited.add(nxt)\n    queue.append(nxt)'],
    [12, 'Which data structure drives iterative DFS?', ['Queue (FIFO)', 'Stack (LIFO)', 'Min-heap', 'Prefix sum'], 1, 'DFS pushes neighbors onto a stack (or uses the recursion call stack) to go deep first.', 'stack = [start]\nwhile stack:\n    node = stack.pop()  # LIFO goes deep'],

    // 13: Greedy algorithms
    [13, 'To maximize non-overlapping meetings, how should you sort intervals?', ['By start time descending', 'By end time ascending', 'By duration descending', 'Alphabetically'], 1, 'Picking the interval that finishes earliest leaves the most room for later ones.', 'intervals.sort(key=lambda x: x[1])  # sort by end\nPick whenever start >= last_end'],
    [13, 'True or False: A greedy choice always produces the global optimum.', ['Always true', 'False — only when the greedy property holds', 'Only for graphs', 'Only for strings'], 1, 'Some optimization problems (like general coin change) require DP instead of greedy.', 'Counterexample: coins=[1, 3, 4], target=6\nGreedy: 4+1+1 (3 coins)\nOptimal DP: 3+3 (2 coins)'],
    [13, 'With coins [1, 3, 4] and target 6, what is the minimum number of coins?', ['3 (4 + 1 + 1)', '2 (3 + 3)', '4', '1'], 1, 'Greedy picks 4 first giving 3 coins, but the optimal answer uses two 3s (2 coins).', '4 + 1 + 1 = 6 (3 coins - greedy fails)\n3 + 3     = 6 (2 coins - optimal!)'],
    [13, 'What dominates the runtime of most interval-based greedy algorithms?', ['The final loop O(n)', 'Sorting the intervals O(n log n)', 'Hash lookup O(1)', 'Recursion O(2ⁿ)'], 1, 'Sorting runs in O(n log n), which dominates the single O(n) greedy pass.', 'Sort: O(n log n)\nScan: O(n)\nTotal: O(n log n)'],

    // 14: Dynamic programming
    [14, 'What are the two key properties that make a problem fit DP?', ['Hashing and sorting', 'Overlapping subproblems & optimal substructure', 'FIFO queues & pointers', 'Unique keys & immutability'], 1, 'DP reuses optimal answers to repeated smaller subproblems.', '1. Overlapping subproblems (same state solved repeatedly)\n2. Optimal substructure (big answer built from small bests)'],
    [14, 'What is the difference between memoization and tabulation?', ['Memoization is top-down recursion + cache; tabulation is bottom-up iteration', 'Memoization uses queues; tabulation uses stacks', 'They are unrelated to DP', 'Tabulation cannot solve Fibonacci'], 0, 'Both cache subproblem answers to avoid exponential recomputation.', 'Memoization: recursive + dict/@lru_cache (top-down)\nTabulation: loop filling dp[] table (bottom-up)'],
    [14, 'In Climbing Stairs (1 or 2 steps at a time), how many ways reach step 4?', ['3', '4', '5', '6'], 2, 'dp[n] = dp[n-1] + dp[n-2]: dp[1]=1, dp[2]=2, dp[3]=3, dp[4]=5.', 'dp[1] = 1  (1)\ndp[2] = 2  (1+1, 2)\ndp[3] = 2 + 1 = 3\ndp[4] = 3 + 2 = 5 ways'],
    [14, 'When can you optimize a 1D DP array from O(n) space down to O(1)?', ['Never', 'When dp[i] only depends on a fixed few previous states', 'Only with strings', 'Only when sorting first'], 1, 'Keep rolling variables like prev2, prev1 instead of storing the entire dp array.', 'prev2, prev1 = 1, 2\nfor _ in range(3, n + 1):\n    prev2, prev1 = prev1, prev2 + prev1']
  ];

  const quickNotes = {
    complexity: {
      label: 'Complexity',
      topicIdx: 0,
      items: [
        ['O(1) & O(log n)', 'Hash lookup / index access is <code>O(1)</code>; binary search is <code>O(log n)</code>.'],
        ['O(n) & O(n log n)', 'Single scans & two pointers are <code>O(n)</code>; Merge/Timsort are <code>O(n log n)</code>.'],
        ['O(n²) & O(2ⁿ)', 'Nested loops are <code>O(n²)</code>; unmemoized recursion trees often hit <code>O(2ⁿ)</code>.'],
        ['Space note', 'Count extra data structures AND recursion call-stack depth.']
      ]
    },
    arrays: {
      label: 'Arrays & Strings',
      topicIdx: 1,
      items: [
        ['Prefix sum', '<code>prefix[r+1] - prefix[l]</code> gives range sum in <code>O(1)</code>.'],
        ['Frequency map', 'Use <code>Counter(s)</code> or a <code>dict</code> for anagrams & Two Sum.'],
        ['Sliding window', 'Add right item, drop left item to scan subarrays in <code>O(n)</code>.'],
        ['String join', 'Build text with a list + <code>"".join(parts)</code> instead of repeated <code>+=</code>.']
      ]
    },
    search: {
      label: 'Search & Sort',
      topicIdx: 6,
      items: [
        ['Binary search', 'Works on sorted data or monotonic True/False conditions in <code>O(log n)</code>.'],
        ['Midpoint formula', '<code>mid = left + (right - left) // 2</code> avoids overflow bugs.'],
        ['Merge Sort', 'Always <code>O(n log n)</code>, stable, uses <code>O(n)</code> extra memory.'],
        ['Custom sort', '<code>sorted(items, key=lambda x: x[1])</code> sorts by end time or score.']
      ]
    },
    structures: {
      label: 'Structures',
      topicIdx: 9,
      items: [
        ['Linked list', 'Use dummy heads for edge cases; fast/slow pointers detect cycles.'],
        ['Stack (LIFO)', 'Python <code>list</code> (<code>append</code>/<code>pop</code>) — brackets, DFS, undo.'],
        ['Queue (FIFO)', '<code>collections.deque</code> (<code>append</code>/<code>popleft</code>) — BFS.'],
        ['Heap', '<code>heapq</code> gives <code>O(log n)</code> push/pop; negate values for max-heap.']
      ]
    },
    graphs: {
      label: 'Trees, Graphs & DP',
      topicIdx: 14,
      items: [
        ['BST Inorder', 'Left → Root → Right visits BST values in sorted order.'],
        ['BFS vs DFS', 'BFS finds shortest unweighted path; DFS checks components & cycles.'],
        ['Greedy tip', 'Sort intervals by end time, then verify with a quick counterexample.'],
        ['DP recipe', 'Define state → recurrence → base case → cache (memo or table).']
      ]
    }
  };

  const importantQuestions = [
    // 0: Big-O & complexity
    { topicIdx: 0, difficulty: 'Easy', tag: 'Concept', q: 'Compute the sum of 1 to n in O(1) time and O(1) space.', approach: 'Use Gauss’s formula n * (n + 1) // 2 instead of looping n times.', code: 'print(100 * 101 // 2)', output: '5050' },
    { topicIdx: 0, difficulty: 'Medium', tag: 'Analysis', q: 'Compare O(n²) vs O(n) for finding duplicates in an array of n numbers.', approach: 'Nested loops compare every pair O(n²); a hash set tracks seen values in O(n) time.', code: 'def has_dup(nums):\n    seen = set()\n    for x in nums:\n        if x in seen: return True\n        seen.add(x)\n    return False\nprint(has_dup([1, 4, 2, 4]))', output: 'True' },
    { topicIdx: 0, difficulty: 'Hard', tag: 'Analysis', q: 'Analyze a loop whose step size doubles each turn while running an inner loop up to i (1+2+4+...+n).', approach: 'It is a geometric series summing to < 2n, so total time is O(n) — NOT O(n log n)!', code: 'n, ops, i = 16, 0, 1\nwhile i <= n:\n    ops += i\n    i *= 2\nprint(f"ops: {ops} (< 2n = {2 * n})")', output: 'ops: 31 (< 2n = 32)' },
    { topicIdx: 0, difficulty: 'Expert', tag: 'Optimization', q: 'Demonstrate amortized O(1) append cost by simulating dynamic array doubling.', approach: 'Doubling capacity on resize spreads total copy cost O(2n) across n appends = O(1) amortized each.', code: 'cap, copies, n = 1, 0, 16\nfor size in range(1, n + 1):\n    if size > cap:\n        copies += cap\n        cap *= 2\nprint("Total copies:", copies, "Avg/append:", copies / n)', output: 'Total copies: 15 Avg/append: 0.9375' },

    // 1: Arrays & dynamic arrays
    { topicIdx: 1, difficulty: 'Easy', tag: 'Coding', q: 'Move all zeros to the end of an array in-place while preserving non-zero order.', approach: 'Track write index k and swap every non-zero element forward.', code: 'nums = [0, 1, 0, 3, 12]; k = 0\nfor i in range(len(nums)):\n    if nums[i] != 0:\n        nums[k], nums[i] = nums[i], nums[k]; k += 1\nprint(nums)', output: '[1, 3, 12, 0, 0]' },
    { topicIdx: 1, difficulty: 'Medium', tag: 'Interview', q: 'Maximum Subarray (Kadane’s Algorithm): find the largest contiguous subarray sum.', approach: 'Extend the running sum or restart fresh at x if curr + x < x.', code: 'def kadane(nums):\n    cur = best = nums[0]\n    for x in nums[1:]:\n        cur = max(x, cur + x); best = max(best, cur)\n    return best\nprint(kadane([-2, 1, -3, 4, -1, 2, 1, -5, 4]))', output: '6' },
    { topicIdx: 1, difficulty: 'Hard', tag: 'Interview', q: 'Product of Array Except Self without using division in O(n) time and O(1) extra space.', approach: 'Multiply prefix products left-to-right into res, then multiply suffix products right-to-left.', code: 'def prod_except_self(nums):\n    res = [1] * len(nums)\n    pref = suff = 1\n    for i in range(len(nums)):\n        res[i] *= pref; pref *= nums[i]\n    for i in range(len(nums) - 1, -1, -1):\n        res[i] *= suff; suff *= nums[i]\n    return res\nprint(prod_except_self([1, 2, 3, 4]))', output: '[24, 12, 8, 6]' },
    { topicIdx: 1, difficulty: 'Expert', tag: 'Algorithm', q: 'First Missing Positive in O(n) time and O(1) extra space (cyclic index placement).', approach: 'Place every valid value v in [1..n] at index v - 1 via swaps, then scan for the first mismatch.', code: 'def first_missing(nums):\n    n = len(nums)\n    for i in range(n):\n        while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:\n            t = nums[i] - 1\n            nums[i], nums[t] = nums[t], nums[i]\n    for i, v in enumerate(nums):\n        if v != i + 1: return i + 1\n    return n + 1\nprint(first_missing([3, 4, -1, 1]))', output: '2' },

    // 2: Strings & pattern basics
    { topicIdx: 2, difficulty: 'Easy', tag: 'Coding', q: 'Reverse the order of words in a sentence while collapsing extra spaces.', approach: 'split() ignores multiple spaces; reverse with [::-1] and join with " ".', code: 'print(" ".join("  learn   DSA   daily ".split()[::-1]))', output: 'daily DSA learn' },
    { topicIdx: 2, difficulty: 'Medium', tag: 'Interview', q: 'Find the longest common prefix shared by a list of strings.', approach: 'Shrink the candidate prefix from the end until every word starts with it.', code: 'def lcp(strs):\n    p = strs[0]\n    for s in strs[1:]:\n        while not s.startswith(p): p = p[:-1]\n    return p\nprint(lcp(["flower", "flow", "flight"]))', output: 'fl' },
    { topicIdx: 2, difficulty: 'Hard', tag: 'Interview', q: 'Find the longest palindromic substring using expand-around-center (O(n²), O(1) space).', approach: 'Expand around every odd center (i, i) and even center (i, i+1) to find the widest palindrome.', code: 'def longest_pal(s):\n    best = ""\n    def exp(l, r):\n        while l >= 0 and r < len(s) and s[l] == s[r]: l -= 1; r += 1\n        return s[l + 1:r]\n    for i in range(len(s)):\n        best = max(best, exp(i, i), exp(i, i + 1), key=len)\n    return best\nprint(longest_pal("babad"))', output: 'bab' },
    { topicIdx: 2, difficulty: 'Expert', tag: 'Algorithm', q: 'Compute the minimum characters to prepend to make a string a palindrome using KMP LPS.', approach: 'Build LPS of s + "#" + reversed(s); the last LPS value gives the longest palindromic prefix.', code: 'def shortest_pal(s):\n    comb = s + "#" + s[::-1]\n    lps = [0] * len(comb); j = 0\n    for i in range(1, len(comb)):\n        while j and comb[i] != comb[j]: j = lps[j - 1]\n        if comb[i] == comb[j]: j += 1; lps[i] = j\n    return s[lps[-1]:][::-1] + s\nprint(shortest_pal("aacecaaa"), "|", shortest_pal("abcd"))', output: 'aaacecaaa | dcbabcd' },

    // 3: Recursion & call stack
    { topicIdx: 3, difficulty: 'Easy', tag: 'Coding', q: 'Compute the Nth Fibonacci number using memoized recursion (O(n) time).', approach: 'Store computed results in a dict so each subproblem executes only once.', code: 'def fib(n, m=None):\n    m = {} if m is None else m\n    if n <= 1: return n\n    if n not in m: m[n] = fib(n - 1, m) + fib(n - 2, m)\n    return m[n]\nprint(fib(10))', output: '55' },
    { topicIdx: 3, difficulty: 'Medium', tag: 'Interview', q: 'Generate all subsets (power set) of a list using backtracking recursion.', approach: 'Branch into exclude and include choices at each index and pop when backtracking.', code: 'def subsets(nums):\n    res = []\n    def dfs(i, p):\n        if i == len(nums): res.append(p[:]); return\n        dfs(i + 1, p); p.append(nums[i]); dfs(i + 1, p); p.pop()\n    dfs(0, []); return res\nprint(subsets([1, 2]))', output: '[[], [2], [1], [1, 2]]' },
    { topicIdx: 3, difficulty: 'Hard', tag: 'Interview', q: 'Generate all permutations of distinct integers using backtracking.', approach: 'Swap position i with every index j >= i, recurse on i + 1, then swap back.', code: 'def perms(nums):\n    res = []\n    def bt(i):\n        if i == len(nums): res.append(nums[:]); return\n        for j in range(i, len(nums)):\n            nums[i], nums[j] = nums[j], nums[i]\n            bt(i + 1)\n            nums[i], nums[j] = nums[j], nums[i]\n    bt(0); return res\nprint(len(perms([1, 2, 3])), perms([1, 2]))', output: '6 [[1, 2], [2, 1]]' },
    { topicIdx: 3, difficulty: 'Expert', tag: 'Algorithm', q: 'Count valid N-Queens placements for n = 4 using backtracking with column/diagonal sets.', approach: 'Track occupied cols, (r - c) diagonals, and (r + c) anti-diagonals in O(1) lookup sets.', code: 'def n_queens(n):\n    cols, d1, d2 = set(), set(), set()\n    def bt(r):\n        if r == n: return 1\n        tot = 0\n        for c in range(n):\n            if c in cols or r-c in d1 or r+c in d2: continue\n            cols.add(c); d1.add(r-c); d2.add(r+c)\n            tot += bt(r + 1)\n            cols.remove(c); d1.remove(r-c); d2.remove(r+c)\n        return tot\n    return bt(0)\nprint("Solutions for 4-Queens:", n_queens(4))', output: 'Solutions for 4-Queens: 2' },

    // 4: Hashing & frequency maps
    { topicIdx: 4, difficulty: 'Easy', tag: 'Coding', q: 'Find the index of the first non-repeating character in a string.', approach: 'Count frequencies in pass 1 with Counter, then return the first index with count == 1.', code: 'from collections import Counter\ns = "leetcode"; cnt = Counter(s)\nprint(next((i for i, c in enumerate(s) if cnt[c] == 1), -1))', output: '0' },
    { topicIdx: 4, difficulty: 'Medium', tag: 'Interview', q: 'Group anagrams together from a list of strings.', approach: 'Key a defaultdict(list) by tuple(sorted(word)) so anagrams share one bucket.', code: 'from collections import defaultdict\ng = defaultdict(list)\nfor w in ["eat", "tea", "tan", "ate", "nat", "bat"]:\n    g[tuple(sorted(w))].append(w)\nprint(list(g.values()))', output: "[['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]" },
    { topicIdx: 4, difficulty: 'Hard', tag: 'Interview', q: 'Count subarrays whose sum equals k using prefix sum + hash map (O(n)).', approach: 'At each running sum cur, add how many earlier prefixes equalled cur - k.', code: 'def subarray_sum(nums, k):\n    seen, cur, ans = {0: 1}, 0, 0\n    for x in nums:\n        cur += x\n        ans += seen.get(cur - k, 0)\n        seen[cur] = seen.get(cur, 0) + 1\n    return ans\nprint(subarray_sum([1, 2, 3, -2, 5], 3))', output: '4' },
    { topicIdx: 4, difficulty: 'Expert', tag: 'System', q: 'Design an O(1) insert, delete, and getRandom set (RandomizedSet).', approach: 'Pair a list (for O(1) random index access) with a dict mapping value -> index; delete by swapping with the tail.', code: 'class RandSet:\n    def __init__(self): self.a, self.pos = [], {}\n    def insert(self, v):\n        if v in self.pos: return False\n        self.pos[v] = len(self.a); self.a.append(v); return True\n    def remove(self, v):\n        if v not in self.pos: return False\n        i, last = self.pos[v], self.a[-1]\n        self.a[i], self.pos[last] = last, i\n        self.a.pop(); del self.pos[v]; return True\nrs = RandSet(); rs.insert(10); rs.insert(20); rs.insert(30); rs.remove(20)\nprint(sorted(rs.a), len(rs.pos))', output: '[10, 30] 2' },

    // 5: Two pointers & sliding window
    { topicIdx: 5, difficulty: 'Easy', tag: 'Coding', q: 'Best Time to Buy and Sell Stock (single transaction).', approach: 'Track the minimum price seen so far and update max profit at each step.', code: 'def max_profit(prices):\n    lo, best = float("inf"), 0\n    for p in prices: lo = min(lo, p); best = max(best, p - lo)\n    return best\nprint(max_profit([7, 1, 5, 3, 6, 4]))', output: '5' },
    { topicIdx: 5, difficulty: 'Medium', tag: 'Interview', q: 'Longest Substring Without Repeating Characters.', approach: 'Expand right pointer and jump left past any duplicate seen inside the current window.', code: 'def longest_unique(s):\n    last, l, best = {}, 0, 0\n    for r, ch in enumerate(s):\n        if ch in last and last[ch] >= l: l = last[ch] + 1\n        last[ch] = r; best = max(best, r - l + 1)\n    return best\nprint(longest_unique("abcabcbb"))', output: '3' },
    { topicIdx: 5, difficulty: 'Hard', tag: 'Interview', q: 'Trapping Rain Water in O(n) time and O(1) space using two pointers.', approach: 'Move the pointer with the smaller wall height inward; trapped water equals max_side - height.', code: 'def trap(h):\n    l, r, lm, rm, water = 0, len(h) - 1, 0, 0, 0\n    while l < r:\n        if h[l] < h[r]:\n            lm = max(lm, h[l]); water += lm - h[l]; l += 1\n        else:\n            rm = max(rm, h[r]); water += rm - h[r]; r -= 1\n    return water\nprint(trap([0,1,0,2,1,0,1,3,2,1,2,1]))', output: '6' },
    { topicIdx: 5, difficulty: 'Expert', tag: 'Algorithm', q: 'Minimum Window Substring: shortest substring of s containing every char of t.', approach: 'Expand right until all required char counts match, then shrink left greedily while still valid.', code: 'from collections import Counter\ndef min_window(s, t):\n    need, miss, l = Counter(t), len(t), 0\n    best = (0, float("inf"))\n    for r, ch in enumerate(s):\n        if need[ch] > 0: miss -= 1\n        need[ch] -= 1\n        while miss == 0:\n            if r - l < best[1] - best[0]: best = (l, r)\n            need[s[l]] += 1\n            if need[s[l]] > 0: miss += 1\n            l += 1\n    return "" if best[1] == float("inf") else s[best[0]:best[1] + 1]\nprint(min_window("ADOBECODEBANC", "ABC"))', output: 'BANC' },

    // 6: Binary search
    { topicIdx: 6, difficulty: 'Easy', tag: 'Coding', q: 'Search Insert Position in a sorted array.', approach: 'Standard binary search terminates with left pointing directly to the insertion index.', code: 'def search_insert(a, t):\n    l, r = 0, len(a) - 1\n    while l <= r:\n        m = (l + r) // 2\n        if a[m] < t: l = m + 1\n        else: r = m - 1\n    return l\nprint(search_insert([1, 3, 5, 6], 2))', output: '1' },
    { topicIdx: 6, difficulty: 'Medium', tag: 'Interview', q: 'Search in a Rotated Sorted Array in O(log n) time.', approach: 'At least one half (left..mid or mid..right) is always sorted; check if target lies inside it.', code: 'def search_rot(a, t):\n    l, r = 0, len(a) - 1\n    while l <= r:\n        m = (l + r) // 2\n        if a[m] == t: return m\n        if a[l] <= a[m]:\n            if a[l] <= t < a[m]: r = m - 1\n            else: l = m + 1\n        else:\n            if a[m] < t <= a[r]: l = m + 1\n            else: r = m - 1\n    return -1\nprint(search_rot([4, 5, 6, 7, 0, 1, 2], 0))', output: '4' },
    { topicIdx: 6, difficulty: 'Hard', tag: 'Interview', q: 'Binary Search on Answer: minimum eating speed k (Koko Eating Bananas).', approach: 'Search k in [1..max(piles)]; check if total ceil-hours <= h monotonically.', code: 'import math\ndef min_speed(piles, h):\n    l, r = 1, max(piles)\n    while l < r:\n        m = (l + r) // 2\n        if sum(math.ceil(p / m) for p in piles) <= h: r = m\n        else: l = m + 1\n    return l\nprint(min_speed([3, 6, 7, 11], 8))', output: '4' },
    { topicIdx: 6, difficulty: 'Expert', tag: 'Algorithm', q: 'Median of Two Sorted Arrays in O(log(min(m, n))) via partition binary search.', approach: 'Binary-search the cut index in the shorter array so left halves hold <= every right-half element.', code: 'def median_two(a, b):\n    if len(a) > len(b): a, b = b, a\n    m, n = len(a), len(b); half = (m + n + 1) // 2\n    l, r = 0, m\n    while l <= r:\n        i = (l + r) // 2; j = half - i\n        al = a[i-1] if i else float("-inf"); ar = a[i] if i < m else float("inf")\n        bl = b[j-1] if j else float("-inf"); br = b[j] if j < n else float("inf")\n        if al <= br and bl <= ar:\n            return max(al, bl) if (m + n) % 2 else (max(al, bl) + min(ar, br)) / 2\n        if al > br: r = i - 1\n        else: l = i + 1\nprint(median_two([1, 3], [2]), median_two([1, 2], [3, 4]))', output: '2 2.5' },

    // 7: Sorting algorithms
    { topicIdx: 7, difficulty: 'Easy', tag: 'Coding', q: 'Sort Colors (0s, 1s, 2s) in one pass with O(1) space.', approach: 'Dutch National Flag 3-way partition moves 0s left, 1s mid, and 2s right.', code: 'a = [2, 0, 2, 1, 1, 0]; l = m = 0; r = len(a) - 1\nwhile m <= r:\n    if a[m] == 0: a[l], a[m] = a[m], a[l]; l += 1; m += 1\n    elif a[m] == 1: m += 1\n    else: a[m], a[r] = a[r], a[m]; r -= 1\nprint(a)', output: '[0, 0, 1, 1, 2, 2]' },
    { topicIdx: 7, difficulty: 'Medium', tag: 'Interview', q: 'Merge Intervals: combine all overlapping [start, end] ranges.', approach: 'Sort by start time, then extend the previous end whenever start <= prev_end.', code: 'def merge(iv):\n    iv.sort(); out = [iv[0]]\n    for s, e in iv[1:]:\n        if s <= out[-1][1]: out[-1][1] = max(out[-1][1], e)\n        else: out.append([s, e])\n    return out\nprint(merge([[1,3],[2,6],[8,10],[15,18]]))', output: '[[1, 6], [8, 10], [15, 18]]' },
    { topicIdx: 7, difficulty: 'Hard', tag: 'Interview', q: 'Largest Number formed by arranging non-negative integers.', approach: 'Sort stringified numbers using a custom comparator checking whether a+b > b+a.', code: 'from functools import cmp_to_key\ndef largest_num(nums):\n    s = list(map(str, nums))\n    s.sort(key=cmp_to_key(lambda a, b: -1 if a+b > b+a else (1 if a+b < b+a else 0)))\n    ans = "".join(s)\n    return "0" if ans[0] == "0" else ans\nprint(largest_num([3, 30, 34, 5, 9]))', output: '9534330' },
    { topicIdx: 7, difficulty: 'Expert', tag: 'Algorithm', q: 'Count Inversions in an array using Merge Sort in O(n log n) time.', approach: 'Whenever right[j] < left[i] during merge, it forms (len(left) - i) inversions with remaining left elements.', code: 'def count_inv(a):\n    if len(a) <= 1: return a, 0\n    m = len(a) // 2\n    l, cl = count_inv(a[:m]); r, cr = count_inv(a[m:])\n    out, inv, i, j = [], cl + cr, 0, 0\n    while i < len(l) and j < len(r):\n        if l[i] <= r[j]: out.append(l[i]); i += 1\n        else: out.append(r[j]); inv += len(l) - i; j += 1\n    return out + l[i:] + r[j:], inv\nprint("Inversions:", count_inv([2, 4, 1, 3, 5])[1])', output: 'Inversions: 3' },

    // 8: Linked lists
    { topicIdx: 8, difficulty: 'Easy', tag: 'Coding', q: 'Find the middle node of a singly linked list in one pass.', approach: 'Advance fast by 2 nodes and slow by 1; when fast finishes, slow sits at the middle.', code: 'class N:\n    def __init__(self, v, nxt=None): self.v, self.next = v, nxt\nh = N(1, N(2, N(3, N(4, N(5)))))\ns = f = h\nwhile f and f.next: s = s.next; f = f.next.next\nprint("Middle:", s.v)', output: 'Middle: 3' },
    { topicIdx: 8, difficulty: 'Medium', tag: 'Interview', q: 'Merge two sorted singly linked lists using a dummy head.', approach: 'Always link the smaller current node onto tail and return dummy.next.', code: 'class N:\n    def __init__(self, v, nxt=None): self.v, self.next = v, nxt\ndef merge(a, b):\n    d = t = N(0)\n    while a and b:\n        if a.v <= b.v: t.next, a = a, a.next\n        else: t.next, b = b, b.next\n        t = t.next\n    t.next = a or b; return d.next\nh = merge(N(1, N(3)), N(2, N(4))); out = []\nwhile h: out.append(h.v); h = h.next\nprint(out)', output: '[1, 2, 3, 4]' },
    { topicIdx: 8, difficulty: 'Hard', tag: 'Interview', q: 'Detect the exact starting node of a cycle (Floyd’s Algorithm Phase 2).', approach: 'After slow and fast meet inside the cycle, reset one pointer to head and advance both by 1 until they meet.', code: 'class N:\n    def __init__(self, v, nxt=None): self.v, self.next = v, nxt\nn1, n2, n3, n4 = N(1), N(2), N(3), N(4)\nn1.next, n2.next, n3.next, n4.next = n2, n3, n4, n2\ns = f = n1\nwhile f and f.next:\n    s, f = s.next, f.next.next\n    if s is f: break\ns = n1\nwhile s is not f: s, f = s.next, f.next\nprint("Cycle starts at:", s.v)', output: 'Cycle starts at: 2' },
    { topicIdx: 8, difficulty: 'Expert', tag: 'Algorithm', q: 'Reverse nodes of a linked list in groups of k (leaving trailing < k nodes intact).', approach: 'Check if k nodes remain, reverse those k links cleanly, and recursively connect the group tail.', code: 'class N:\n    def __init__(self, v, nxt=None): self.v, self.next = v, nxt\ndef rev_k(head, k):\n    cur = head\n    for _ in range(k):\n        if not cur: return head\n        cur = cur.next\n    prev, node = None, head\n    for _ in range(k):\n        nxt = node.next; node.next = prev; prev, node = node, nxt\n    head.next = rev_k(node, k)\n    return prev\nh = rev_k(N(1, N(2, N(3, N(4, N(5))))), 2); out = []\nwhile h: out.append(h.v); h = h.next\nprint(out)', output: '[2, 1, 4, 3, 5]' },

    // 9: Stacks & queues
    { topicIdx: 9, difficulty: 'Easy', tag: 'Coding', q: 'Design a MinStack with O(1) push, pop, and getMin.', approach: 'Store (value, min_so_far) tuples so popping automatically restores the previous min.', code: 'class MinStack:\n    def __init__(self): self.s = []\n    def push(self, x): self.s.append((x, x if not self.s else min(x, self.s[-1][1])))\n    def pop(self): return self.s.pop()[0]\n    def get_min(self): return self.s[-1][1]\nms = MinStack(); ms.push(5); ms.push(2); ms.push(8); ms.pop()\nprint(ms.get_min())', output: '2' },
    { topicIdx: 9, difficulty: 'Medium', tag: 'Interview', q: 'Next Greater Element using a monotonic decreasing stack.', approach: 'Pop indices while current x exceeds nums[stack[-1]] and fill their answer as x.', code: 'a = [2, 1, 2, 4, 3]; ans = [-1]*len(a); st = []\nfor i, x in enumerate(a):\n    while st and a[st[-1]] < x: ans[st.pop()] = x\n    st.append(i)\nprint(ans)', output: '[4, 2, 4, -1, -1]' },
    { topicIdx: 9, difficulty: 'Hard', tag: 'Interview', q: 'Sliding Window Maximum in O(n) using a monotonic decreasing deque.', approach: 'Drop out-of-window indices from the front and smaller values from the back; front is always max.', code: 'from collections import deque\ndef max_win(a, k):\n    dq, out = deque(), []\n    for i, x in enumerate(a):\n        if dq and dq[0] <= i - k: dq.popleft()\n        while dq and a[dq[-1]] <= x: dq.pop()\n        dq.append(i)\n        if i >= k - 1: out.append(a[dq[0]])\n    return out\nprint(max_win([1,3,-1,-3,5,3,6,7], 3))', output: '[3, 3, 5, 5, 6, 7]' },
    { topicIdx: 9, difficulty: 'Expert', tag: 'Algorithm', q: 'Largest Rectangle in Histogram in O(n) using a monotonic increasing stack.', approach: 'Append a sentinel 0 height to flush all bars; width spans from the previous smaller bar to current index.', code: 'def largest_rect(h):\n    st, best = [], 0\n    for i, cur in enumerate(h + [0]):\n        while st and h[st[-1]] > cur:\n            ht = h[st.pop()]\n            w = i if not st else i - st[-1] - 1\n            best = max(best, ht * w)\n        st.append(i)\n    return best\nprint(largest_rect([2, 1, 5, 6, 2, 3]))', output: '10' },

    // 10: Trees & BST
    { topicIdx: 10, difficulty: 'Easy', tag: 'Coding', q: 'Find the maximum depth (height) of a binary tree.', approach: 'Return 0 for None, else 1 + max(depth(left), depth(right)).', code: 'class N:\n    def __init__(self, v, l=None, r=None): self.v, self.l, self.r = v, l, r\ndef depth(t): return 0 if not t else 1 + max(depth(t.l), depth(t.r))\nprint("Depth:", depth(N(1, N(2, N(4)), N(3))))', output: 'Depth: 3' },
    { topicIdx: 10, difficulty: 'Medium', tag: 'Interview', q: 'Validate whether a binary tree is a strict Binary Search Tree (BST).', approach: 'Propagate tight (lo, hi) bounds down each subtree recursively.', code: 'class N:\n    def __init__(self, v, l=None, r=None): self.v, self.l, self.r = v, l, r\ndef is_bst(t, lo=float("-inf"), hi=float("inf")):\n    if not t: return True\n    return lo < t.v < hi and is_bst(t.l, lo, t.v) and is_bst(t.r, t.v, hi)\nprint(is_bst(N(4, N(2), N(6))), is_bst(N(4, N(5), N(6))))', output: 'True False' },
    { topicIdx: 10, difficulty: 'Hard', tag: 'Interview', q: 'Lowest Common Ancestor (LCA) in a general binary tree.', approach: 'Return node if it matches p or q; if both left and right return non-null, current node is LCA.', code: 'class N:\n    def __init__(self, v, l=None, r=None): self.v, self.l, self.r = v, l, r\ndef lca(root, p, q):\n    if not root or root.v in (p, q): return root\n    L, R = lca(root.l, p, q), lca(root.r, p, q)\n    return root if L and R else (L or R)\nroot = N(3, N(5, N(6), N(2)), N(1))\nprint("LCA(6,2):", lca(root, 6, 2).v)', output: 'LCA(6,2): 5' },
    { topicIdx: 10, difficulty: 'Expert', tag: 'Algorithm', q: 'Binary Tree Maximum Path Sum (may start and end at any node).', approach: 'Track global max using node + max(0, L) + max(0, R), while returning only one branch upward.', code: 'class N:\n    def __init__(self, v, l=None, r=None): self.v, self.l, self.r = v, l, r\ndef max_path(root):\n    best = [float("-inf")]\n    def dfs(t):\n        if not t: return 0\n        L, R = max(0, dfs(t.l)), max(0, dfs(t.r))\n        best[0] = max(best[0], t.v + L + R)\n        return t.v + max(L, R)\n    dfs(root); return best[0]\nprint(max_path(N(-10, N(9), N(20, N(15), N(7)))))', output: '42' },

    // 11: Heaps & priority queues
    { topicIdx: 11, difficulty: 'Easy', tag: 'Coding', q: 'Find the 3 smallest scores from a list using heapq.nsmallest().', approach: 'heapq.nsmallest(k, seq) avoids sorting the entire array when k is small.', code: 'import heapq\nprint(heapq.nsmallest(3, [82, 45, 91, 63, 28, 74]))', output: '[28, 45, 63]' },
    { topicIdx: 11, difficulty: 'Medium', tag: 'Interview', q: 'Find the Kth largest element in an unsorted list in O(n log k).', approach: 'Maintain a min-heap of size k; the top item heap[0] is the Kth largest.', code: 'import heapq\ndef kth(nums, k):\n    h = []\n    for x in nums:\n        heapq.heappush(h, x)\n        if len(h) > k: heapq.heappop(h)\n    return h[0]\nprint(kth([3, 2, 1, 5, 6, 4], 2))', output: '5' },
    { topicIdx: 11, difficulty: 'Hard', tag: 'Interview', q: 'Merge K sorted lists in O(N log k) using a min-heap.', approach: 'Push the head of each list into a min-heap as (val, list_idx, elem_idx) and advance.', code: 'import heapq\ndef merge_k(lists):\n    h = [(lst[0], i, 0) for i, lst in enumerate(lists) if lst]\n    heapq.heapify(h); out = []\n    while h:\n        v, i, j = heapq.heappop(h); out.append(v)\n        if j + 1 < len(lists[i]): heapq.heappush(h, (lists[i][j+1], i, j+1))\n    return out\nprint(merge_k([[1, 4, 5], [1, 3, 4], [2, 6]]))', output: '[1, 1, 2, 3, 4, 4, 5, 6]' },
    { topicIdx: 11, difficulty: 'Expert', tag: 'System', q: 'Find Median from a Data Stream in O(log n) per insert using two heaps.', approach: 'Keep a max-heap (negated) for the lower half and a min-heap for the upper half, balanced within size 1.', code: 'import heapq\nclass MedianStream:\n    def __init__(self): self.lo, self.hi = [], []\n    def add(self, x):\n        heapq.heappush(self.lo, -x)\n        heapq.heappush(self.hi, -heapq.heappop(self.lo))\n        if len(self.hi) > len(self.lo): heapq.heappush(self.lo, -heapq.heappop(self.hi))\n    def med(self): return -self.lo[0] if len(self.lo) > len(self.hi) else (-self.lo[0] + self.hi[0]) / 2\nms = MedianStream()\nprint([ (ms.add(x), ms.med())[1] for x in [5, 15, 1, 3] ])', output: '[5, 10.0, 5, 4.0]' },

    // 12: Graphs (BFS & DFS)
    { topicIdx: 12, difficulty: 'Easy', tag: 'Coding', q: 'Find shortest unweighted path length between two nodes using BFS.', approach: 'Enqueue (node, dist) pairs; first visit to target is guaranteed shortest.', code: 'from collections import deque\ng = {"A":["B","C"],"B":["D"],"C":["E"],"D":["E"],"E":[]}\nq, seen = deque([("A", 0)]), {"A"}\nwhile q:\n    u, d = q.popleft()\n    if u == "E": print("Steps:", d); break\n    for v in g[u]:\n        if v not in seen: seen.add(v); q.append((v, d + 1))', output: 'Steps: 2' },
    { topicIdx: 12, difficulty: 'Medium', tag: 'Interview', q: 'Count connected islands ("1" regions) in a 2D grid via DFS flood-fill.', approach: 'Sink visited land cells to "0" during DFS to avoid an extra visited matrix.', code: 'g = [["1","1","0"],["0","1","0"],["0","0","1"]]; R, C = len(g), len(g[0])\ndef dfs(r, c):\n    if r<0 or c<0 or r>=R or c>=C or g[r][c]!="1": return\n    g[r][c]="0"\n    for dr,dc in [(1,0),(-1,0),(0,1),(0,-1)]: dfs(r+dr, c+dc)\ncnt = 0\nfor r in range(R):\n    for c in range(C):\n        if g[r][c]=="1": cnt += 1; dfs(r, c)\nprint("Islands:", cnt)', output: 'Islands: 2' },
    { topicIdx: 12, difficulty: 'Hard', tag: 'Interview', q: 'Topological Sort (Kahn’s Algorithm) to detect valid course-prerequisite ordering.', approach: 'Repeatedly pop in-degree 0 nodes and decrement neighbor in-degrees; cycle exists if output < V.', code: 'from collections import deque\ndef topo(n, edges):\n    g, deg = [[] for _ in range(n)], [0]*n\n    for u, v in edges: g[u].append(v); deg[v] += 1\n    q = deque([i for i in range(n) if deg[i] == 0]); out = []\n    while q:\n        u = q.popleft(); out.append(u)\n        for v in g[u]:\n            deg[v] -= 1\n            if deg[v] == 0: q.append(v)\n    return out if len(out) == n else []\nprint(topo(4, [(0,1),(0,2),(1,3),(2,3)]))', output: '[0, 1, 2, 3]' },
    { topicIdx: 12, difficulty: 'Expert', tag: 'Algorithm', q: 'Dijkstra’s Shortest Path on a weighted graph with non-negative edges.', approach: 'Pop the closest unfinalized node from a min-heap and relax outgoing edges.', code: 'import heapq\ng = {0:[(1,4),(2,1)], 1:[(3,1)], 2:[(1,2),(3,5)], 3:[]}\ndist = {i: float("inf") for i in g}; dist[0] = 0; h = [(0, 0)]\nwhile h:\n    d, u = heapq.heappop(h)\n    if d > dist[u]: continue\n    for v, w in g[u]:\n        if d + w < dist[v]: dist[v] = d + w; heapq.heappush(h, (dist[v], v))\nprint("Dist to 3:", dist[3])', output: 'Dist to 3: 4' },

    // 13: Greedy algorithms
    { topicIdx: 13, difficulty: 'Easy', tag: 'Coding', q: 'Assign Cookies: maximize satisfied children given greed and cookie sizes.', approach: 'Sort both lists and pair each child with the smallest cookie that satisfies them.', code: 'g, c = sorted([1, 2, 3]), sorted([1, 1, 2]); i = j = 0\nwhile i < len(g) and j < len(c):\n    if c[j] >= g[i]: i += 1\n    j += 1\nprint("Satisfied:", i)', output: 'Satisfied: 2' },
    { topicIdx: 13, difficulty: 'Medium', tag: 'Interview', q: 'Jump Game: determine if you can reach the last index from index 0.', approach: 'Maintain farthest reachable index; return False if current i exceeds it.', code: 'def can_jump(a):\n    r = 0\n    for i, j in enumerate(a):\n        if i > r: return False\n        r = max(r, i + j)\n    return True\nprint(can_jump([2,3,1,1,4]), can_jump([3,2,1,0,4]))', output: 'True False' },
    { topicIdx: 13, difficulty: 'Hard', tag: 'Interview', q: 'Gas Station: find the unique starting station to complete a circular route in O(n).', approach: 'If total gas < total cost, impossible; else reset start whenever running tank drops below 0.', code: 'def can_circuit(gas, cost):\n    if sum(gas) < sum(cost): return -1\n    tank = start = 0\n    for i in range(len(gas)):\n        tank += gas[i] - cost[i]\n        if tank < 0: start = i + 1; tank = 0\n    return start\nprint("Start station:", can_circuit([1,2,3,4,5], [3,4,5,1,2]))', output: 'Start station: 3' },
    { topicIdx: 13, difficulty: 'Expert', tag: 'Algorithm', q: 'Minimum Candy distribution (neighbors with higher ratings get more candies).', approach: 'Two greedy passes: left-to-right ensures rising slopes, right-to-left fixes falling slopes.', code: 'def candy(r):\n    c = [1]*len(r)\n    for i in range(1, len(r)):\n        if r[i] > r[i-1]: c[i] = c[i-1] + 1\n    for i in range(len(r)-2, -1, -1):\n        if r[i] > r[i+1]: c[i] = max(c[i], c[i+1] + 1)\n    return sum(c)\nprint("Total candies:", candy([1, 0, 2]))', output: 'Total candies: 5' },

    // 14: Dynamic programming
    { topicIdx: 14, difficulty: 'Easy', tag: 'Coding', q: 'House Robber: maximize money robbed without taking two adjacent houses.', approach: 'Keep rolling prev2, prev1: either rob x + prev2 or skip and keep prev1.', code: 'def rob(a):\n    p2 = p1 = 0\n    for x in a: p2, p1 = p1, max(p1, p2 + x)\n    return p1\nprint(rob([2, 7, 9, 3, 1]))', output: '12' },
    { topicIdx: 14, difficulty: 'Medium', tag: 'Interview', q: 'Coin Change: minimum number of coins required to make amount.', approach: 'Bottom-up 1D DP: dp[a] = min(dp[a], 1 + dp[a - c]).', code: 'def coin_change(coins, amt):\n    dp = [float("inf")] * (amt + 1); dp[0] = 0\n    for a in range(1, amt + 1):\n        for c in coins:\n            if c <= a: dp[a] = min(dp[a], 1 + dp[a - c])\n    return dp[amt] if dp[amt] != float("inf") else -1\nprint(coin_change([1, 3, 4], 6))', output: '2' },
    { topicIdx: 14, difficulty: 'Hard', tag: 'Interview', q: 'Longest Increasing Subsequence (LIS) in O(n log n) using patience sorting (bisect).', approach: 'Maintain minimal tail value for each sequence length and replace via bisect_left.', code: 'from bisect import bisect_left\ndef lis(nums):\n    tails = []\n    for x in nums:\n        i = bisect_left(tails, x)\n        if i == len(tails): tails.append(x)\n        else: tails[i] = x\n    return len(tails)\nprint("LIS length:", lis([10, 9, 2, 5, 3, 7, 101, 18]))', output: 'LIS length: 4' },
    { topicIdx: 14, difficulty: 'Expert', tag: 'Algorithm', q: 'Edit Distance (Levenshtein): min insert/delete/replace ops to convert word1 to word2.', approach: '2D DP: match takes diagonal dp[i-1][j-1]; mismatch takes 1 + min(insert, delete, replace).', code: 'def edit_dist(a, b):\n    m, n = len(a), len(b)\n    dp = [[0]*(n+1) for _ in range(m+1)]\n    for i in range(m+1): dp[i][0] = i\n    for j in range(n+1): dp[0][j] = j\n    for i in range(1, m+1):\n        for j in range(1, n+1):\n            if a[i-1] == b[j-1]: dp[i][j] = dp[i-1][j-1]\n            else: dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])\n    return dp[m][n]\nprint("Edit distance:", edit_dist("horse", "ros"))', output: 'Edit distance: 3' }
  ];

  window.LEARNPATH_TRACKS.dsa = {
    id: 'dsa',
    name: 'DSA',
    shortName: 'DSA',
    tagline: 'Master algorithms and interview patterns step by step.',
    learnTitle: 'Explore DSA',
    learnSub: 'Placement-ready patterns with Time/Space complexity, Python solutions, and quizzes.',
    tutorTitle: 'DSA tutor',
    tutorSub: 'Ask about any of the 15 DSA topics, Big-O, or what to practice next.',
    tutorIntro: 'Hi! I cover all 15 DSA topics in LearnPath. Ask about Big-O, binary search, hashing, trees, graphs, DP, or type "what next?".',
    tutorPlaceholder: 'Ask about any DSA topic (e.g. sliding window, heap, BFS, DP)...',
    tutorFallback: 'Try asking about any DSA topic (Big-O, arrays, strings, recursion, hashing, two pointers, sliding window, binary search, sorting, linked lists, stacks, queues, trees/BST, heaps, graphs/BFS/DFS, greedy, or DP) — or ask "what next?".',
    notesTitle: 'Built-in DSA cheat sheet',
    notesSub: 'Complexity rules and interview patterns right inside LearnPath.',
    codeFilename: 'solution.py',
    docsBtnLabel: 'Guide ↗',
    docsModalLabel: 'GFG guide ↗',
    defaultCheatKey: 'complexity',
    levelLabels: {
      Basics: 'Foundations',
      Core: 'Core DSA',
      Advanced: 'Advanced DSA'
    },
    shortLevelLabels: {
      Basics: 'Beginner',
      Core: 'Core',
      Advanced: 'Advanced'
    },
    promptChips: [
      ['What next?', 'What should I learn next?'],
      ['Big-O', 'Explain Big-O complexity'],
      ['Binary search', 'Explain binary search'],
      ['Sliding window', 'Explain sliding window'],
      ['Trees & BST', 'Explain BST inorder'],
      ['DP', 'Explain dynamic programming']
    ],
    resources: [
      { label: 'NeetCode Roadmap', url: 'https://neetcode.io/roadmap' },
      { label: 'GeeksforGeeks DSA', url: 'https://www.geeksforgeeks.org/dsa/dsa-tutorial-learn-data-structures-and-algorithms/' },
      { label: 'CP-Algorithms', url: 'https://cp-algorithms.com/' },
      { label: 'VisuAlgo Visualizer', url: 'https://visualgo.net/en' },
      { label: 'LeetCode Study Plans', url: 'https://leetcode.com/studyplan/' }
    ],
    getDocsUrl: (topic) => `https://www.geeksforgeeks.org/?s=${encodeURIComponent(topic.title)}`,
    getYtQuery: (topic) => `${topic.title} DSA tutorial`,
    topics,
    questions,
    importantQuestions,
    quickNotes
  };
})();
