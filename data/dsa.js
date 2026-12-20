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
    [0, 'Which Big-O growth rate is the fastest as n grows large?', ['O(n²)', 'O(n log n)', 'O(log n)', 'O(n)'], 2, 'O(log n) grows much more slowly than linear or quadratic time.'],
    [0, 'What is the time complexity of two nested loops each running n times?', ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], 2, 'n iterations inside n iterations yields O(n²) total steps.'],
    [1, 'What is the time complexity of accessing an array element by index?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 0, 'Contiguous memory lets you compute the address in constant O(1) time.'],
    [1, 'Why are prefix sums useful?', ['They sort an array in O(1)', 'They answer range-sum queries in O(1)', 'They remove duplicates', 'They double array capacity'], 1, 'Subtracting two prefix entries gives any subarray sum immediately.'],
    [2, 'Why should you prefer "".join(parts) over += in a loop in Python?', ['join() sorts characters', 'Strings are immutable so += copies repeatedly', 'join() uses less syntax only', '+= only accepts ints'], 1, 'Repeated string concatenation allocates new strings each turn; join() runs in O(n).'],
    [2, 'What is the cleanest O(n) way to check if two strings are anagrams?', ['Nested loops', 'Comparing character frequency maps', 'Reversing both strings', 'Checking only their lengths'], 1, 'Two strings are anagrams iff every character has the same count in both.'],
    [3, 'What prevents a recursive function from hitting RecursionError?', ['A while loop', 'A hash map', 'A base case', 'Sorting input'], 2, 'A base case stops further recursive calls and starts returning values.'],
    [3, 'Where are pending recursive function calls stored?', ['The call stack', 'A priority queue', 'Disk cache', 'A min-heap'], 0, 'Each active recursive call pushes a frame onto the call stack.'],
    [4, 'Which data structure solves Two Sum in a single O(n) pass?', ['Sorted array + nested loop', 'Hash map (dictionary)', 'Queue', 'Binary tree'], 1, 'A dict stores seen numbers -> index so complement lookup takes O(1) average time.'],
    [4, 'What is the average lookup time of a Python set or dict?', ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], 2, 'Hashing maps keys directly to buckets for O(1) average lookup.'],
    [5, 'When does a fixed-size sliding window outperform nested loops?', ['Computing a value over contiguous subarrays of length k', 'Sorting random strings', 'Building a graph', 'Searching an unsorted set'], 0, 'You add the entering element and subtract the leaving one in O(1) per step.'],
    [5, 'What is the typical time complexity of a two-pointer scan?', ['O(n)', 'O(n²)', 'O(2ⁿ)', 'O(log n)'], 0, 'Each pointer advances across the array at most n times total.'],
    [6, 'What requirement must hold to run standard binary search?', ['All numbers are unique', 'Array has even length', 'Data is sorted (or monotonic)', 'Values are positive'], 2, 'Binary search discards half the range only when order guarantees where target lies.'],
    [6, 'What is the time complexity of binary search on n sorted items?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 1, 'Halving the search space each iteration takes log₂(n) steps.'],
    [7, 'What is the worst-case time complexity of Merge Sort?', ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], 1, 'Merge Sort always splits in half and merges linearly: O(n log n).'],
    [7, 'What does "stable" sorting mean?', ['Uses zero memory', 'Never throws errors', 'Keeps equal elements in their original relative order', 'Runs in O(1)'], 2, 'Stable sorts preserve input order among keys that tie.'],
    [8, 'What is the time complexity of inserting at the head of a linked list?', ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], 0, 'Point the new node to head and update head in constant time.'],
    [8, 'Which technique detects a cycle in a linked list using O(1) space?', ['Sorting nodes', 'Floyd’s fast and slow pointers', 'Using a second linked list', 'Binary search'], 1, 'If a cycle exists, a fast pointer (2 steps) will eventually meet a slow pointer (1 step).'],
    [9, 'Which ordering principle does a stack follow?', ['FIFO (First-In, First-Out)', 'LIFO (Last-In, First-Out)', 'Sorted order', 'Random order'], 1, 'The last item pushed onto a stack is the first item popped off.'],
    [9, 'Which Python type gives O(1) queue popleft()?', ['list', 'tuple', 'collections.deque', 'set'], 2, 'deque supports O(1) pushes/pops at both ends, whereas list.pop(0) is O(n).'],
    [10, 'Which traversal visits a valid BST in sorted ascending order?', ['Preorder', 'Inorder', 'Postorder', 'Level-order'], 1, 'Inorder visits Left -> Root -> Right, yielding sorted values for a BST.'],
    [10, 'What is the search time of a skewed (unbalanced) BST of n nodes?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 2, 'A skewed BST degenerates into a linked list of height n.'],
    [11, 'By default, Python’s heapq module implements what?', ['Max-heap', 'Min-heap', 'Sorted list', 'Hash map'], 1, 'heapq keeps the smallest element at index 0.'],
    [11, 'How fast is pushing an element onto a binary heap of size n?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 1, 'Sifting up along the heap height takes O(log n) swaps.'],
    [12, 'Which traversal guarantees the shortest path in an unweighted graph?', ['DFS', 'BFS', 'Inorder', 'Greedy sort'], 1, 'BFS explores layer by layer in distance order from the source.'],
    [12, 'What is the time complexity of BFS/DFS using an adjacency list?', ['O(V + E)', 'O(V²)', 'O(log V)', 'O(E²)'], 0, 'Every vertex and edge is visited at most once (with a visited set).'],
    [13, 'To maximize non-overlapping meetings, how should you sort intervals?', ['By start time descending', 'By end time ascending', 'By duration descending', 'Alphabetically'], 1, 'Picking the interval that finishes earliest leaves the most room for later ones.'],
    [13, 'True or False: A greedy choice always produces the global optimum.', ['Always true', 'False — only when the greedy property holds', 'Only for graphs', 'Only for strings'], 1, 'Some optimization problems (like general coin change) require DP instead of greedy.'],
    [14, 'What are the two key properties that make a problem fit DP?', ['Hashing and sorting', 'Overlapping subproblems & optimal substructure', 'FIFO queues & pointers', 'Unique keys & immutability'], 1, 'DP reuses optimal answers to repeated smaller subproblems.'],
    [14, 'What is the difference between memoization and tabulation?', ['Memoization is top-down recursion + cache; tabulation is bottom-up iteration', 'Memoization uses queues; tabulation uses stacks', 'They are unrelated to DP', 'Tabulation cannot solve Fibonacci'], 0, 'Both cache subproblem answers to avoid exponential recomputation.']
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
    quickNotes
  };
})();
