window.LEARNPATH_TRACKS = window.LEARNPATH_TRACKS || {};

(function () {
  const topics = [
    {
      title: 'SQL basics & SELECT',
      desc: 'Query tables, pick columns, alias expressions, and remove duplicates.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: 'SQL (Structured Query Language) retrieves and manages data in relational databases. Every read query starts with SELECT to pick columns (or expressions) and FROM to choose the table.',
      notes: [
        'Prefer explicit column lists over SELECT * in production queries.',
        'Use AS to give readable column aliases and DISTINCT to deduplicate rows.',
        'Statements end with a semicolon (;); keywords are case-insensitive by convention.'
      ],
      code: 'CREATE TABLE students (id INT, name TEXT, city TEXT);\nINSERT INTO students VALUES (1, \'Asha\', \'Pune\'), (2, \'Dev\', \'Delhi\'), (3, \'Riya\', \'Pune\');\nSELECT DISTINCT city AS student_city FROM students ORDER BY city;',
      output: 'Delhi\nPune',
      tip: 'Write SQL keywords in UPPERCASE and table/column names in snake_case for instant readability.',
      keys: ['select', 'distinct', 'alias', 'sql basics', 'as']
    },
    {
      title: 'WHERE filtering & operators',
      desc: 'Filter rows with comparisons, AND/OR, BETWEEN, IN, LIKE, and IS NULL.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: 'The WHERE clause filters individual rows before any grouping or sorting. Combining conditions cleanly avoids returning unnecessary data.',
      notes: [
        'AND binds tighter than OR — always group mixed conditions with parentheses.',
        'Use IS NULL / IS NOT NULL because NULL = NULL evaluates to UNKNOWN, not TRUE.',
        'BETWEEN is inclusive on both ends; LIKE uses % (any length) and _ (one char).'
      ],
      code: 'CREATE TABLE items (name TEXT, price INT, stock INT);\nINSERT INTO items VALUES (\'Pen\', 20, 50), (\'Book\', 180, 10), (\'Bag\', 950, NULL);\nSELECT name FROM items WHERE price BETWEEN 15 AND 200 AND stock IS NOT NULL ORDER BY price;',
      output: 'Pen\nBook',
      tip: 'Never write `col = NULL`; SQL treats NULL as missing/unknown, so always use `IS NULL`.',
      keys: ['where', 'between', 'like', 'in', 'null', 'is null']
    },
    {
      title: 'ORDER BY, LIMIT & OFFSET',
      desc: 'Sort results across multiple columns and paginate cleanly.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: 'ORDER BY sorts the final result set ascending (ASC, default) or descending (DESC). LIMIT and OFFSET fetch a slice of rows for leaderboards and pagination.',
      notes: [
        'Multi-column sorting breaks ties left to right: ORDER BY score DESC, name ASC.',
        'Without ORDER BY, database row order is never guaranteed.',
        'Use LIMIT n OFFSET m to implement page k with OFFSET (k - 1) * page_size.'
      ],
      code: 'CREATE TABLE scores (name TEXT, score INT);\nINSERT INTO scores VALUES (\'Dev\', 80), (\'Asha\', 95), (\'Riya\', 95), (\'Sam\', 70);\nSELECT name, score FROM scores ORDER BY score DESC, name ASC LIMIT 2;',
      output: 'Asha|95\nRiya|95',
      tip: 'Always include a unique tie-breaker column (like id) in ORDER BY when paginating.',
      keys: ['order by', 'limit', 'offset', 'sort', 'pagination']
    },
    {
      title: 'Aggregate functions',
      desc: 'Summarize data with COUNT, SUM, AVG, MIN, and MAX.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: 'Aggregate functions collapse many rows into a single summary value. They are the backbone of dashboards, reports, and KPI queries.',
      notes: [
        'COUNT(*) counts all rows; COUNT(col) skips NULL values in that column.',
        'SUM, AVG, MIN, and MAX automatically ignore NULLs.',
        'Use COALESCE(val, 0) if a NULL average or sum should display as 0.'
      ],
      code: 'CREATE TABLE sales (amt INT);\nINSERT INTO sales VALUES (100), (200), (NULL), (300);\nSELECT COUNT(*), COUNT(amt), SUM(amt), AVG(amt) FROM sales;',
      output: '4|3|600|200.0',
      tip: 'AVG over (100, 200, NULL, 300) divides by 3 non-NULL rows (= 200), not 4.',
      keys: ['count', 'sum', 'avg', 'min', 'max', 'aggregate']
    },
    {
      title: 'GROUP BY & HAVING',
      desc: 'Bucket rows by category and filter aggregated groups.',
      level: 'Basics',
      difficulty: 'Medium',
      lesson: 'GROUP BY splits rows sharing identical values into groups so aggregates run per bucket. HAVING filters those groups AFTER aggregation, unlike WHERE which filters rows BEFORE.',
      notes: [
        'Logical order: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY.',
        'Every non-aggregated column in SELECT should appear in GROUP BY.',
        'Put row-level filters in WHERE first so the engine groups fewer rows.'
      ],
      code: 'CREATE TABLE emp (dept TEXT, sal INT);\nINSERT INTO emp VALUES (\'IT\', 90), (\'IT\', 110), (\'HR\', 70);\nSELECT dept, SUM(sal) AS total FROM emp GROUP BY dept HAVING COUNT(*) >= 2;',
      output: 'IT|200',
      tip: 'Remember: WHERE filters individual rows; HAVING filters grouped summaries.',
      keys: ['group by', 'having', 'bucket', 'grouped']
    },
    {
      title: 'INNER & OUTER JOINs',
      desc: 'Combine related tables using INNER, LEFT, RIGHT, and FULL joins.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: 'Relational databases split data across normalized tables. JOINs reconnect rows by matching key columns (usually foreign key = primary key).',
      notes: [
        'INNER JOIN returns only rows with matches in both tables.',
        'LEFT JOIN keeps every left-table row and fills unmatched right columns with NULL.',
        'Use LEFT JOIN ... WHERE right.id IS NULL to find unmatched ("missing") records.'
      ],
      code: 'CREATE TABLE users (id INT, name TEXT);\nCREATE TABLE orders (uid INT, amt INT);\nINSERT INTO users VALUES (1, \'Asha\'), (2, \'Dev\');\nINSERT INTO orders VALUES (1, 500);\nSELECT u.name, COALESCE(o.amt, 0) FROM users u LEFT JOIN orders o ON u.id = o.uid ORDER BY u.id;',
      output: 'Asha|500\nDev|0',
      tip: 'Watch out for accidental duplicate rows when joining a 1-to-many table before calling SUM().',
      keys: ['join', 'inner join', 'left join', 'outer join', 'foreign key']
    },
    {
      title: 'SELF JOIN & CROSS JOIN',
      desc: 'Join a table to itself for hierarchies, or pair every combination.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: 'A SELF JOIN aliases the same table twice to compare rows against other rows (like employee → manager). A CROSS JOIN creates a Cartesian product of all pairs.',
      notes: [
        'Always give distinct aliases (e.g. e and m) in a self join.',
        'Self joins model trees, consecutive dates, and pairwise comparisons.',
        'A CROSS JOIN of m and n rows produces m × n rows — use carefully.'
      ],
      code: 'CREATE TABLE staff (id INT, name TEXT, mgr_id INT);\nINSERT INTO staff VALUES (1, \'Boss\', NULL), (2, \'Asha\', 1);\nSELECT e.name, m.name FROM staff e JOIN staff m ON e.mgr_id = m.id;',
      output: 'Asha|Boss',
      tip: 'Switch JOIN to LEFT JOIN in an org chart query if you still want the CEO row (NULL manager).',
      keys: ['self join', 'cross join', 'manager', 'cartesian']
    },
    {
      title: 'Subqueries & EXISTS',
      desc: 'Nest queries inside WHERE, SELECT, or FROM clauses cleanly.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: 'A subquery is a query inside another query. Non-correlated subqueries run once; correlated subqueries reference the outer row and pair cleanly with EXISTS.',
      notes: [
        'Scalar subqueries return 1 row × 1 column; multi-row subqueries work with IN / EXISTS.',
        'EXISTS stops scanning as soon as the first matching row is found.',
        'Prefer NOT EXISTS over NOT IN if the subquery column can ever contain NULL.'
      ],
      code: 'CREATE TABLE emp (name TEXT, sal INT);\nINSERT INTO emp VALUES (\'Asha\', 90), (\'Dev\', 60), (\'Riya\', 80);\nSELECT name FROM emp WHERE sal > (SELECT AVG(sal) FROM emp) ORDER BY name;',
      output: 'Asha\nRiya',
      tip: '`x NOT IN (1, NULL)` evaluates to UNKNOWN for every row — use `NOT EXISTS` to stay safe.',
      keys: ['subquery', 'exists', 'not exists', 'nested query', 'correlated']
    },
    {
      title: 'CTEs & Recursive CTEs',
      desc: 'Break complex queries into readable named steps with WITH.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: 'Common Table Expressions (CTEs) defined via WITH name AS (...) make multi-step logic readable and self-documenting. WITH RECURSIVE walks hierarchies and generates sequences.',
      notes: [
        'A CTE exists only for the single query that follows it.',
        'Recursive CTEs need a base query, UNION ALL, and a terminating recursive step.',
        'Chain multiple CTEs separated by commas instead of deeply nested subqueries.'
      ],
      code: 'WITH RECURSIVE nums(n) AS (\n  SELECT 1 UNION ALL SELECT n + 1 FROM nums WHERE n < 5\n)\nSELECT SUM(n) FROM nums;',
      output: '15',
      tip: 'CTEs are the cleanest way to structure interview queries that require ranking then filtering.',
      keys: ['cte', 'with', 'recursive cte', 'common table expression']
    },
    {
      title: 'Set operations & CASE',
      desc: 'Stack query results with UNION/INTERSECT/EXCEPT and branch with CASE.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: 'Set operators combine outputs vertically (matching column counts and types). CASE WHEN adds conditional if/elif/else logic inside SELECT, ORDER BY, or aggregates.',
      notes: [
        'UNION removes duplicates (extra sort cost); UNION ALL keeps all rows (faster).',
        'INTERSECT returns shared rows; EXCEPT returns rows in the first query only.',
        'Conditional aggregation: SUM(CASE WHEN cond THEN 1 ELSE 0 END).'
      ],
      code: 'CREATE TABLE marks (name TEXT, score INT);\nINSERT INTO marks VALUES (\'Asha\', 92), (\'Dev\', 55);\nSELECT name, CASE WHEN score >= 80 THEN \'A\' ELSE \'B\' END AS grade FROM marks ORDER BY name;',
      output: 'Asha|A\nDev|B',
      tip: 'Use UNION ALL by default whenever you know duplicates are impossible or desired.',
      keys: ['union', 'union all', 'intersect', 'except', 'case when']
    },
    {
      title: 'Window functions',
      desc: 'Rank, compute running totals, and compare neighbor rows with OVER().',
      level: 'Advanced',
      difficulty: 'Hard',
      lesson: 'Window functions calculate values across related rows WITHOUT collapsing them like GROUP BY. They use OVER (PARTITION BY ... ORDER BY ...).',
      notes: [
        'ROW_NUMBER() is always unique; RANK() leaves gaps on ties; DENSE_RANK() has no gaps.',
        'LAG(col) / LEAD(col) read previous or next row values without self-joins.',
        'Window functions cannot sit in WHERE directly — wrap them in a CTE first.'
      ],
      code: 'CREATE TABLE s (name TEXT, pts INT);\nINSERT INTO s VALUES (\'A\', 90), (\'B\', 90), (\'C\', 70);\nSELECT name, DENSE_RANK() OVER (ORDER BY pts DESC) AS dr FROM s ORDER BY name;',
      output: 'A|1\nB|1\nC|2',
      tip: 'Master ROW_NUMBER, DENSE_RANK, LAG/LEAD, and running SUM — they dominate SQL interviews.',
      keys: ['window function', 'over', 'partition by', 'row_number', 'rank', 'dense_rank', 'lag', 'lead']
    },
    {
      title: 'DDL, constraints & DML',
      desc: 'Design tables safely with keys, CHECK, UNIQUE, INSERT, UPDATE, DELETE.',
      level: 'Advanced',
      difficulty: 'Medium',
      lesson: 'DDL (CREATE, ALTER, DROP) defines schema structure and constraints. DML (INSERT, UPDATE, DELETE) modifies rows while preserving integrity rules.',
      notes: [
        'PRIMARY KEY = UNIQUE + NOT NULL; FOREIGN KEY enforces valid parent references.',
        'CHECK constraints validate business rules directly inside the database.',
        'Always verify a SELECT with the same WHERE clause before running UPDATE or DELETE.'
      ],
      code: 'CREATE TABLE acct (id INT PRIMARY KEY, bal INT CHECK (bal >= 0));\nINSERT INTO acct VALUES (1, 500);\nUPDATE acct SET bal = bal - 150 WHERE id = 1;\nSELECT bal FROM acct;',
      output: '350',
      tip: 'DELETE removes filtered rows (logged); TRUNCATE empties fast; DROP deletes the table itself.',
      keys: ['ddl', 'dml', 'constraint', 'primary key', 'check', 'update', 'delete', 'truncate']
    },
    {
      title: 'Normalization & schema design',
      desc: 'Reduce redundancy and update anomalies using 1NF, 2NF, and 3NF.',
      level: 'Advanced',
      difficulty: 'Hard',
      lesson: 'Normalization organizes tables so each fact lives in one place, preventing insertion, update, and deletion anomalies.',
      notes: [
        '1NF: atomic values in every cell (no comma-separated lists).',
        '2NF: 1NF + no partial dependency on part of a composite primary key.',
        '3NF: 2NF + no transitive dependency (non-key column depending on another non-key).'
      ],
      code: 'CREATE TABLE orders (oid INT PRIMARY KEY, cid INT);\nCREATE TABLE order_items (oid INT, sku TEXT, qty INT, PRIMARY KEY (oid, sku));\nINSERT INTO orders VALUES (10, 1);\nINSERT INTO order_items VALUES (10, \'PY\', 2), (10, \'SQL\', 1);\nSELECT SUM(qty) FROM order_items WHERE oid = 10;',
      output: '3',
      tip: 'Normalize for OLTP write reliability; selectively denormalize only after profiling slow reads.',
      keys: ['normalization', '1nf', '2nf', '3nf', 'bcnf', 'schema']
    },
    {
      title: 'Indexes & query performance',
      desc: 'Speed up lookups with B-Tree indexes and read EXPLAIN QUERY PLAN.',
      level: 'Advanced',
      difficulty: 'Hard',
      lesson: 'Indexes store sorted lookup keys (usually B-Trees) pointing to rows so queries avoid full table scans. They accelerate reads at the cost of extra disk space and slightly slower writes.',
      notes: [
        'Composite index (a, b) serves lookups on (a) and (a, b) — leftmost prefix rule.',
        'Wrapping an indexed column in a function (e.g. LOWER(col)) can skip the index.',
        'Always inspect EXPLAIN QUERY PLAN to confirm index usage vs full scan.'
      ],
      code: 'CREATE TABLE logs (id INT PRIMARY KEY, user_id INT, msg TEXT);\nCREATE INDEX idx_logs_user ON logs(user_id);\nINSERT INTO logs VALUES (1, 42, \'login\'), (2, 7, \'logout\');\nSELECT msg FROM logs WHERE user_id = 42;',
      output: 'login',
      tip: 'Create covering indexes sparingly — every extra index slows down INSERT, UPDATE, and DELETE.',
      keys: ['index', 'b-tree', 'explain', 'performance', 'query plan', 'scan']
    },
    {
      title: 'Transactions & ACID',
      desc: 'Keep multi-step updates atomic and safe under failures.',
      level: 'Advanced',
      difficulty: 'Hard',
      lesson: 'A transaction groups multiple statements into one all-or-nothing unit. ACID guarantees Atomicity, Consistency, Isolation, and Durability.',
      notes: [
        'Use BEGIN, COMMIT (save all changes), and ROLLBACK (undo everything on error).',
        'Bank transfers are the classic example: debit A and credit B atomically.',
        'Isolation levels (Read Committed, Repeatable Read, Serializable) trade speed vs safety.'
      ],
      code: 'CREATE TABLE w (id INT PRIMARY KEY, bal INT);\nINSERT INTO w VALUES (1, 100), (2, 50);\nBEGIN;\nUPDATE w SET bal = bal - 30 WHERE id = 1;\nUPDATE w SET bal = bal + 30 WHERE id = 2;\nCOMMIT;\nSELECT id, bal FROM w ORDER BY id;',
      output: '1|70\n2|80',
      tip: 'If the second step fails inside a transaction, ROLLBACK prevents half-finished corrupted data.',
      keys: ['transaction', 'acid', 'commit', 'rollback', 'isolation', 'atomicity']
    }
  ];

  const questions = [
    // 0: SQL basics
    [0, 'Which keyword removes duplicate rows from a SELECT result?', ['UNIQUE', 'DISTINCT', 'DIFFERENT', 'FILTER'], 1, 'DISTINCT returns only unique output rows.', 'SELECT DISTINCT city FROM students;'],
    [0, 'Which keyword renames a column in query output?', ['RENAME', 'ALIAS', 'AS', 'LABEL'], 2, 'AS assigns a temporary alias to a column or table.', 'SELECT name AS student_name FROM students;'],
    [0, 'Why is selecting explicit columns preferred over SELECT *?', ['SELECT * is illegal in SQL', 'Avoids extra I/O, network data, and breakage if schema changes', 'Explicit columns run without indexes', 'It always removes duplicates'], 1, 'Selecting only needed columns is faster and safer.', 'SELECT id, name FROM users;  -- better than SELECT *'],
    [0, 'Which clause specifies the source table of a query?', ['WHERE', 'FROM', 'TABLE', 'IN'], 1, 'FROM names the table(s) being queried.', 'SELECT title FROM courses;'],
    // 1: WHERE
    [1, 'How do you correctly check for missing (NULL) emails in SQL?', ['email = NULL', 'email == NULL', 'email IS NULL', 'email LIKE NULL'], 2, 'Equality with NULL always evaluates to UNKNOWN.', 'SELECT * FROM users WHERE email IS NULL;'],
    [1, 'In LIKE patterns, what does the % wildcard match?', ['Exactly one character', 'Zero or more characters', 'Digits only', 'Uppercase letters only'], 1, '% matches any sequence of 0+ characters; _ matches 1 character.', "WHERE name LIKE 'A%'  -- starts with A"],
    [1, 'Is BETWEEN 10 AND 20 inclusive of 10 and 20?', ['Yes, includes both endpoints', 'No, excludes both', 'Includes 10 only', 'Includes 20 only'], 0, 'SQL BETWEEN includes both boundary values.', 'WHERE age BETWEEN 18 AND 25  -- age >= 18 AND age <= 25'],
    [1, 'Which operator binds tighter when parentheses are omitted?', ['OR', 'AND', 'They are equal', 'LIKE'], 1, 'AND has higher precedence than OR, so always parenthesize mixed filters.', "WHERE (role='admin' OR role='mod') AND active=1"],
    // 2: ORDER BY / LIMIT
    [2, 'What is the default sort direction of ORDER BY?', ['DESC', 'ASC', 'Random', 'By primary key'], 1, 'ORDER BY sorts ascending (ASC) unless DESC is written.', 'ORDER BY score DESC, name ASC'],
    [2, 'Which clause skips the first 10 rows when paginating?', ['SKIP 10', 'START 10', 'OFFSET 10', 'DROP 10'], 2, 'LIMIT sets page size and OFFSET skips preceding rows.', 'SELECT * FROM posts ORDER BY id LIMIT 10 OFFSET 10;'],
    [2, 'Is row order guaranteed if a SELECT omits ORDER BY?', ['Yes, always insertion order', 'No, the engine may return rows in any order', 'Yes, always primary key order', 'Only with DISTINCT'], 1, 'Without ORDER BY, SQL makes no ordering guarantee.', 'Always add ORDER BY for deterministic pages/exports.'],
    [2, 'What does LIMIT 3 OFFSET 2 return from [10,20,30,40,50,60]?', ['[10, 20, 30]', '[20, 30, 40]', '[30, 40, 50]', '[40, 50, 60]'], 2, 'Skips 2 rows (10, 20), then returns 3 rows (30, 40, 50).', 'OFFSET 2 skips index 0,1 -> LIMIT 3 takes 30,40,50'],
    // 3: Aggregates
    [3, 'Which statement about COUNT(*) vs COUNT(col) is true?', ['They are identical', 'COUNT(col) skips NULLs while COUNT(*) counts all rows', 'COUNT(*) ignores zeros', 'COUNT(col) only counts distinct values'], 1, 'COUNT(col) only counts rows where col IS NOT NULL.', 'Rows: (1), (NULL), (3)\nCOUNT(*)=3, COUNT(col)=2'],
    [3, 'What does AVG(x) return for rows (10, NULL, 20)?', ['10', '15', '0', 'NULL'], 1, 'Aggregates ignore NULLs, so (10 + 20) / 2 = 15.', 'SUM=30, non-NULL count=2 -> AVG=15.0'],
    [3, 'Which function replaces NULL with a fallback value like 0?', ['IFERROR', 'COALESCE', 'REPLACE_NULL', 'DEFAULT'], 1, 'COALESCE(a, b, ...) returns the first non-NULL argument.', 'SELECT COALESCE(bonus, 0) FROM emp;'],
    [3, 'How do you count the number of unique users in an orders table?', ['COUNT(user_id)', 'UNIQUE COUNT(user_id)', 'COUNT(DISTINCT user_id)', 'SUM(DISTINCT user_id)'], 2, 'Place DISTINCT inside COUNT() to count unique non-NULL values.', 'SELECT COUNT(DISTINCT user_id) FROM orders;'],
    // 4: GROUP BY / HAVING
    [4, 'What is the main difference between WHERE and HAVING?', ['None', 'WHERE filters rows before grouping; HAVING filters groups after aggregation', 'HAVING is faster on primary keys', 'WHERE only works on strings'], 1, 'Aggregates like COUNT(*) > 5 belong in HAVING, not WHERE.', 'FROM -> WHERE -> GROUP BY -> HAVING -> SELECT'],
    [4, 'Which clause executes FIRST logically in SQL?', ['SELECT', 'ORDER BY', 'FROM', 'HAVING'], 2, 'SQL reads the FROM/JOIN sources before filtering or projecting.', 'Order: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT'],
    [4, 'Which query correctly finds departments with > 3 employees?', ['SELECT dept FROM e WHERE COUNT(*)>3 GROUP BY dept', 'SELECT dept FROM e GROUP BY dept HAVING COUNT(*)>3', 'SELECT dept FROM e HAVING COUNT(*)>3', 'SELECT dept, COUNT(*)>3 FROM e'], 1, 'Aggregate conditions must sit inside HAVING after GROUP BY.', 'GROUP BY dept HAVING COUNT(*) > 3'],
    [4, 'Can you use an alias defined in SELECT inside WHERE in standard SQL?', ['Yes always', 'No, WHERE runs logically before SELECT', 'Only in SQLite', 'Only for numbers'], 1, 'Because WHERE evaluates before SELECT, aliases are not yet defined.', 'Repeat the expression in WHERE or wrap in a CTE.'],
    // 5: JOINs
    [5, 'Which join keeps ALL rows from the left table even with no match?', ['INNER JOIN', 'LEFT JOIN', 'CROSS JOIN', 'NATURAL ONLY'], 1, 'LEFT JOIN fills unmatched right-side columns with NULL.', 'SELECT * FROM users u LEFT JOIN orders o ON u.id = o.uid;'],
    [5, 'How do you find users who have NEVER placed an order?', ['INNER JOIN orders WHERE amt = 0', 'LEFT JOIN orders ... WHERE o.uid IS NULL', 'CROSS JOIN orders', 'GROUP BY user_id HAVING o.uid'], 1, 'Anti-join pattern: LEFT JOIN then keep rows where right key IS NULL.', 'SELECT u.id FROM users u LEFT JOIN orders o ON u.id=o.uid WHERE o.uid IS NULL;'],
    [5, 'What does INNER JOIN return?', ['All rows from both tables', 'Only rows with matching join keys in both tables', 'Unmatched rows only', 'Cartesian product'], 1, 'INNER JOIN keeps strictly matched pairs.', 'Rows without a partner in either table are omitted.'],
    [5, 'Joining 1 user to 3 orders before SUM(user_wallet) causes what bug?', ['Syntax error', 'Fan-out / double-counting the wallet 3 times', 'Deletes orders', 'Ignores NULLs'], 1, 'Aggregate the many-side table in a CTE before joining to avoid inflated sums.', 'Pre-aggregate orders by user_id first, then JOIN users.'],
    // 6: Self / Cross join
    [6, 'To pair every employee with their manager inside one `emp` table, use:', ['UNION', 'SELF JOIN with two aliases', 'GROUP BY', 'TRUNCATE'], 1, 'Alias emp twice (e and m) and join ON e.mgr_id = m.id.', 'FROM emp e LEFT JOIN emp m ON e.mgr_id = m.id'],
    [6, 'A CROSS JOIN between a 4-row table and a 5-row table returns how many rows?', ['9', '20', '4', '5'], 1, 'CROSS JOIN builds the Cartesian product: 4 × 5 = 20 rows.', '4 * 5 = 20 pairs'],
    [6, 'Why are table aliases required in a SELF JOIN?', ['Performance only', 'To disambiguate columns from the two references of the same table', 'Only for LEFT JOIN', 'SQLite requires it for all tables'], 1, 'Without distinct aliases, `emp.id` would be ambiguous.', 'SELECT e.name, m.name FROM emp e JOIN emp m ...'],
    [6, 'Which join has NO ON condition?', ['INNER JOIN', 'LEFT JOIN', 'CROSS JOIN', 'SELF JOIN'], 2, 'CROSS JOIN unconditionally pairs every row with every other row.', 'SELECT * FROM sizes CROSS JOIN colors;'],
    // 7: Subqueries / EXISTS
    [7, 'Which operator checks whether a correlated subquery returns at least one row?', ['IN', 'EXISTS', 'ANY', 'CONTAINS'], 1, 'EXISTS short-circuits to TRUE on the first matching row.', 'WHERE EXISTS (SELECT 1 FROM orders o WHERE o.uid = u.id)'],
    [7, 'Why can `NOT IN (SELECT col FROM t)` unexpectedly return zero rows?', ['If col contains even one NULL value', 'Because NOT IN only works on ints', 'Because subqueries must return 1 row', 'It sorts descending'], 0, 'x != NULL is UNKNOWN, making the whole NOT IN predicate UNKNOWN.', 'Use NOT EXISTS instead of NOT IN when NULLs are possible.'],
    [7, 'A subquery returning a single row and single column is called a:', ['Table subquery', 'Scalar subquery', 'Cartesian subquery', 'Recursive subquery'], 1, 'Scalar subqueries can appear in SELECT or with =, >, <.', 'WHERE salary > (SELECT AVG(salary) FROM emp)'],
    [7, 'What makes a subquery "correlated"?', ['It uses JOINs', 'It references a column from the outer query', 'It returns NULLs', 'It uses UNION'], 1, 'Correlated subqueries depend on values of the current outer row.', 'e.dept_id inside the inner WHERE references outer table e.'],
    // 8: CTEs
    [8, 'Which keyword introduces a Common Table Expression (CTE)?', ['TEMP', 'WITH', 'LET', 'DEF'], 1, 'WITH cte_name AS (SELECT ...) defines a named inline result set.', 'WITH top AS (SELECT * FROM emp WHERE sal > 90) SELECT * FROM top;'],
    [8, 'What two parts are required in a WITH RECURSIVE CTE?', ['Two JOINs', 'Anchor (base) member and recursive member joined by UNION ALL', 'Index and view', 'GROUP BY and HAVING'], 1, 'The anchor seeds initial rows and the recursive step terminates via WHERE.', 'SELECT 1 UNION ALL SELECT n+1 FROM nums WHERE n < 5'],
    [8, 'How long does a CTE exist?', ['Forever like a table', 'For the duration of that single SQL statement', 'Until browser closes', 'Only inside transactions'], 1, 'CTEs are statement-scoped; use CREATE VIEW to persist a query.', 'Each query defines its own WITH block.'],
    [8, 'Why prefer CTEs over deeply nested subqueries?', ['Readability and easier step-by-step debugging', 'CTEs automatically add indexes', 'Nested subqueries are illegal', 'CTEs skip ACID'], 0, 'Reading top-to-bottom beats parsing 4 layers of nested SELECTs.', 'WITH step1 AS (...), step2 AS (...) SELECT * FROM step2;'],
    // 9: Set ops & CASE
    [9, 'What is the difference between UNION and UNION ALL?', ['UNION ALL removes duplicates', 'UNION removes duplicates; UNION ALL keeps all rows (faster)', 'UNION requires indexes', 'They are identical'], 1, 'UNION performs deduplication overhead; UNION ALL just appends.', 'Prefer UNION ALL unless deduplication is needed.'],
    [9, 'Which set operator returns rows present in query A but NOT in query B?', ['INTERSECT', 'EXCEPT (MINUS in Oracle)', 'UNION', 'CROSS'], 1, 'EXCEPT subtracts the second result set from the first.', 'SELECT id FROM a EXCEPT SELECT id FROM b;'],
    [9, 'How do you count rows matching a condition inside one GROUP BY pass?', ['SUM(CASE WHEN cond THEN 1 ELSE 0 END)', 'COUNT(WHERE cond)', 'IF GROUP(cond)', 'CASE SUM()'], 0, 'Conditional aggregation avoids running multiple separate queries.', 'SUM(CASE WHEN status=\'paid\' THEN 1 ELSE 0 END) AS paid_cnt'],
    [9, 'What does CASE return if no WHEN matches and ELSE is omitted?', ['0', 'Empty string', 'NULL', 'Error'], 2, 'SQL CASE falls back to NULL when no ELSE branch is specified.', 'CASE WHEN x > 0 THEN \'pos\' END  -- NULL if x <= 0'],
    // 10: Window functions
    [10, 'How do RANK() and DENSE_RANK() differ on tied scores (90, 90, 80)?', ['Both give 1,1,3', 'RANK gives 1,1,3 (gap); DENSE_RANK gives 1,1,2 (no gap)', 'DENSE_RANK gives 1,2,3', 'RANK cannot handle ties'], 1, 'DENSE_RANK keeps consecutive rank numbers after ties.', '90->1, 90->1, 80->RANK:3 / DENSE_RANK:2'],
    [10, 'Which window function reads the previous row’s value?', ['PREV()', 'LAG()', 'SHIFT()', 'BACK()'], 1, 'LAG(col, 1) accesses the prior row; LEAD(col, 1) accesses the next.', 'LAG(sal) OVER (ORDER BY month) AS prev_sal'],
    [10, 'Do window functions collapse rows like GROUP BY?', ['Yes', 'No — every original row stays in the output', 'Only with PARTITION BY', 'Only with SUM'], 1, 'Window functions attach computed values alongside each row.', 'GROUP BY reduces rows; OVER() preserves row count.'],
    [10, 'Can you filter `WHERE ROW_NUMBER() OVER (...) = 1` directly?', ['Yes', 'No — wrap it in a CTE or subquery first', 'Only with HAVING', 'Only on integers'], 1, 'Window functions run after WHERE, so filter on the alias in an outer query.', 'WITH r AS (SELECT *, ROW_NUMBER() OVER (...) rn FROM t) SELECT * FROM r WHERE rn = 1;'],
    // 11: DDL/DML
    [11, 'Which command removes all rows quickly and usually cannot be rolled back per-row?', ['DELETE', 'TRUNCATE', 'ALTER', 'SELECT'], 1, 'TRUNCATE resets the whole table; DELETE removes rows using WHERE.', 'DDL: CREATE, ALTER, DROP, TRUNCATE'],
    [11, 'What two constraints does PRIMARY KEY automatically enforce?', ['CHECK and DEFAULT', 'UNIQUE and NOT NULL', 'FOREIGN KEY and INDEX', 'NULL and ORDER BY'], 1, 'Every primary key value must be unique and non-NULL.', 'id INT PRIMARY KEY'],
    [11, 'Which statement modifies existing rows?', ['ALTER TABLE', 'UPDATE', 'CHANGE ROW', 'INSERT'], 1, 'ALTER changes schema structure; UPDATE changes row data.', 'UPDATE users SET active = 0 WHERE id = 5;'],
    [11, 'What happens if you run DELETE FROM users; with no WHERE clause?', ['Error', 'Deletes every row in users', 'Deletes only row 1', 'Drops table schema'], 1, 'Omitting WHERE deletes all rows in the table!', 'Always test with SELECT first or wrap in a transaction.'],
    // 12: Normalization
    [12, 'First Normal Form (1NF) requires:', ['No indexes', 'Atomic (indivisible) column values with no repeating groups', 'Only numeric columns', 'Zero foreign keys'], 1, 'Store one phone number/tag per row rather than "a,b,c".', 'Avoid comma-separated values inside one column.'],
    [12, 'Second Normal Form (2NF) eliminates:', ['All joins', 'Partial dependencies on part of a composite key', 'Primary keys', 'NULL values'], 1, 'Every non-key attribute must depend on the ENTIRE composite key.', 'Split (oid, sku, customer_name) -> move customer_name to orders!'],
    [12, 'Third Normal Form (3NF) eliminates:', ['Atomic values', 'Transitive dependencies between non-key columns', 'Foreign keys', 'Indexes'], 1, 'Non-key attributes should depend only on the key (the whole key, nothing but the key).', 'If zip_code -> city, store zip_code -> city in a separate table.'],
    [12, 'When is deliberate denormalization justified?', ['Always', 'Read-heavy analytics/caching after measuring slow joins', 'Never', 'To replace primary keys'], 1, 'Normalize for integrity first; denormalize selectively for proven read bottlenecks.', 'Materialized views and OLAP star schemas are common examples.'],
    // 13: Indexes
    [13, 'Which data structure backs most relational database indexes?', ['Stack', 'Balanced B-Tree / B+Tree', 'Linked list', 'Queue'], 1, 'B+Trees support O(log n) point lookups AND fast range scans.', 'B+Tree leaves link sequentially for BETWEEN / ORDER BY.'],
    [13, 'Given composite index `(a, b)`, which WHERE clause CANNOT efficiently use it?', ['WHERE a = 1', 'WHERE a = 1 AND b = 2', 'WHERE b = 2 alone', 'WHERE a > 5'], 2, 'Leftmost prefix rule: queries must constrain leading column `a` first.', 'Index (a, b) serves (a) and (a, b), not (b) alone.'],
    [13, 'What is a downside of adding too many indexes?', ['Reads get slower', 'INSERT/UPDATE/DELETE slow down and disk usage rises', 'SQL syntax breaks', 'Tables lose ACID'], 1, 'Every write must keep every affected index synchronized.', 'Index columns queried heavily in WHERE, JOIN, and ORDER BY.'],
    [13, 'Which command shows whether a query uses an index or full table scan?', ['SHOW TABLE', 'EXPLAIN / EXPLAIN QUERY PLAN', 'DESCRIBE INDEX', 'TRACE ONLY'], 1, 'EXPLAIN inspects the optimizer execution plan.', 'EXPLAIN QUERY PLAN SELECT * FROM logs WHERE user_id = 42;'],
    // 14: Transactions & ACID
    [14, 'What does the "A" in ACID stand for?', ['Availability', 'Atomicity', 'Aggregation', 'Async'], 1, 'Atomicity means all statements in a transaction succeed together or fail together.', 'Debit A + Credit B -> both commit or both roll back.'],
    [14, 'Which command permanently saves changes made inside a transaction?', ['SAVE', 'COMMIT', 'ROLLBACK', 'FLUSH'], 1, 'COMMIT persists the transaction; ROLLBACK discards it.', 'BEGIN; ... COMMIT;'],
    [14, 'Which command undoes uncommitted changes after an error?', ['UNDO', 'RESET', 'ROLLBACK', 'DROP'], 2, 'ROLLBACK restores the database state to before BEGIN.', 'If step 2 fails -> ROLLBACK;'],
    [14, 'Which ACID property guarantees committed data survives a power crash?', ['Isolation', 'Durability', 'Atomicity', 'Consistency'], 1, 'Write-ahead logging (WAL) guarantees committed data persists across crashes.', 'A=Atomic, C=Consistent, I=Isolated, D=Durable']
  ];

  const quickNotes = {
    basics: {
      label: 'Query Order',
      topicIdx: 4,
      items: [
        ['Execution order', '<code>FROM</code> → <code>WHERE</code> → <code>GROUP BY</code> → <code>HAVING</code> → <code>SELECT</code> → <code>ORDER BY</code> → <code>LIMIT</code>.'],
        ['NULL rule', 'Use <code>IS NULL</code> / <code>COALESCE(col, 0)</code>; never <code>= NULL</code>.'],
        ['Wildcards', '<code>%</code> matches 0+ chars; <code>_</code> matches exactly 1 char.'],
        ['Pagination', 'Always add a tie-breaker in <code>ORDER BY</code> with <code>LIMIT/OFFSET</code>.']
      ]
    },
    joins: {
      label: 'JOINs',
      topicIdx: 5,
      items: [
        ['INNER vs LEFT', '<code>INNER</code> keeps matches; <code>LEFT</code> keeps all left rows.'],
        ['Anti-join', '<code>LEFT JOIN ... WHERE r.id IS NULL</code> finds missing records.'],
        ['Self join', 'Alias the same table twice (<code>e</code>, <code>m</code>) for hierarchies.'],
        ['Fan-out trap', 'Aggregate many-side tables in a CTE before joining to sum safely.']
      ]
    },
    windows: {
      label: 'Windows & CTE',
      topicIdx: 10,
      items: [
        ['Ranking', '<code>ROW_NUMBER</code> (1,2,3) · <code>RANK</code> (1,1,3) · <code>DENSE_RANK</code> (1,1,2).'],
        ['Neighbors', '<code>LAG(col)</code> reads previous row; <code>LEAD(col)</code> reads next row.'],
        ['Filtering', 'Wrap window output in a <code>WITH</code> CTE to filter by rank.'],
        ['Recursive CTE', 'Base query + <code>UNION ALL</code> + terminating step.']
      ]
    },
    design: {
      label: 'Design',
      topicIdx: 12,
      items: [
        ['1NF', 'Atomic single value per cell; no CSV strings in columns.'],
        ['2NF / 3NF', 'No partial key deps (2NF); no transitive non-key deps (3NF).'],
        ['Indexes', 'Composite <code>(a, b)</code> uses leftmost prefix rule.'],
        ['EXPLAIN', 'Check <code>EXPLAIN QUERY PLAN</code> to spot full table scans.']
      ]
    },
    acid: {
      label: 'ACID & DML',
      topicIdx: 14,
      items: [
        ['ACID', 'Atomicity · Consistency · Isolation · Durability.'],
        ['Transactions', '<code>BEGIN</code> → statements → <code>COMMIT</code> or <code>ROLLBACK</code>.'],
        ['UNION vs ALL', '<code>UNION ALL</code> skips dedup sort and is faster.'],
        ['Conditional sum', '<code>SUM(CASE WHEN cond THEN 1 ELSE 0 END)</code>.']
      ]
    }
  };

  const importantQuestions = [
    // 0: SQL basics
    { topicIdx: 0, difficulty: 'Easy', tag: 'Exam', q: 'Select distinct cities sorted alphabetically from a students table.', approach: 'Combine DISTINCT with ORDER BY ASC.', code: 'CREATE TABLE students (name TEXT, city TEXT);\nINSERT INTO students VALUES (\'Asha\', \'Pune\'), (\'Dev\', \'Delhi\'), (\'Riya\', \'Pune\');\nSELECT DISTINCT city FROM students ORDER BY city;', output: 'Delhi\nPune' },
    { topicIdx: 0, difficulty: 'Medium', tag: 'Coding', q: 'Return full name formatted as "First Last" with an alias and uppercase city.', approach: 'Concatenate with || (SQLite/PostgreSQL) and apply UPPER().', code: 'CREATE TABLE u (first TEXT, last TEXT, city TEXT);\nINSERT INTO u VALUES (\'Asha\', \'Rao\', \'pune\');\nSELECT first || \' \' || last AS full_name, UPPER(city) FROM u;', output: 'Asha Rao|PUNE' },
    { topicIdx: 0, difficulty: 'Hard', tag: 'Interview', q: 'Deduplicate pairs of (city, role) while showing a derived boolean flag for senior roles.', approach: 'DISTINCT applies to the entire projected column tuple, not just one column.', code: 'CREATE TABLE t (city TEXT, role TEXT);\nINSERT INTO t VALUES (\'Pune\', \'Lead\'), (\'Pune\', \'Lead\'), (\'Pune\', \'Dev\');\nSELECT DISTINCT city, role, (role = \'Lead\') AS is_lead FROM t ORDER BY role;', output: 'Pune|Dev|0\nPune|Lead|1' },
    { topicIdx: 0, difficulty: 'Expert', tag: 'Optimization', q: 'Normalize whitespace and case before deduplicating messy city entries.', approach: 'Wrap TRIM(LOWER(city)) inside DISTINCT so " Pune" and "pune" merge into one value.', code: 'CREATE TABLE c (city TEXT);\nINSERT INTO c VALUES (\' Pune \'), (\'pune\'), (\'DELHI\');\nSELECT DISTINCT TRIM(LOWER(city)) AS clean_city FROM c ORDER BY clean_city;', output: 'delhi\npune' },
    // 1: WHERE
    { topicIdx: 1, difficulty: 'Easy', tag: 'Coding', q: 'Find all products priced strictly between 100 and 500 inclusive.', approach: 'Use BETWEEN 100 AND 500.', code: 'CREATE TABLE p (name TEXT, price INT);\nINSERT INTO p VALUES (\'Pen\', 20), (\'Book\', 200), (\'Lamp\', 500);\nSELECT name FROM p WHERE price BETWEEN 100 AND 500 ORDER BY price;', output: 'Book\nLamp' },
    { topicIdx: 1, difficulty: 'Medium', tag: 'Interview', q: 'Fetch users who have NULL emails OR belong to Mumbai, AND are active.', approach: 'Parenthesize the OR condition so AND applies to both branches.', code: 'CREATE TABLE u (name TEXT, city TEXT, email TEXT, active INT);\nINSERT INTO u VALUES (\'Asha\', \'Pune\', NULL, 1), (\'Dev\', \'Mumbai\', \'d@x.com\', 0), (\'Riya\', \'Mumbai\', \'r@x.com\', 1);\nSELECT name FROM u WHERE active = 1 AND (email IS NULL OR city = \'Mumbai\') ORDER BY name;', output: 'Asha\nRiya' },
    { topicIdx: 1, difficulty: 'Hard', tag: 'Exam', q: 'Escape literal % wildcards when searching discount labels containing "50%".', approach: 'Define an ESCAPE character (like \\) in LIKE so % matches literally.', code: 'CREATE TABLE promos (label TEXT);\nINSERT INTO promos VALUES (\'500 off\'), (\'50% off\'), (\'50x deal\');\nSELECT label FROM promos WHERE label LIKE \'%50\\%%\' ESCAPE \'\\\';', output: '50% off' },
    { topicIdx: 1, difficulty: 'Expert', tag: 'Deep dive', q: 'Prove three-valued logic (TRUE/FALSE/UNKNOWN) with NULL comparisons in WHERE.', approach: 'Neither col = 5 nor col != 5 returns a row where col IS NULL.', code: 'CREATE TABLE v (id INT, x INT);\nINSERT INTO v VALUES (1, 5), (2, 8), (3, NULL);\nSELECT (SELECT COUNT(*) FROM v WHERE x = 5) AS eq,\n       (SELECT COUNT(*) FROM v WHERE x != 5) AS neq,\n       (SELECT COUNT(*) FROM v WHERE x IS NULL) AS isn;', output: '1|1|1' },
    // 2: ORDER BY / LIMIT
    { topicIdx: 2, difficulty: 'Easy', tag: 'Coding', q: 'List the top 2 highest-scoring students, breaking ties alphabetically.', approach: 'ORDER BY score DESC, name ASC LIMIT 2.', code: 'CREATE TABLE s (name TEXT, score INT);\nINSERT INTO s VALUES (\'Zara\', 90), (\'Asha\', 90), (\'Dev\', 85);\nSELECT name, score FROM s ORDER BY score DESC, name ASC LIMIT 2;', output: 'Asha|90\nZara|90' },
    { topicIdx: 2, difficulty: 'Medium', tag: 'Interview', q: 'Fetch the 2nd highest distinct salary using ORDER BY, LIMIT, and OFFSET.', approach: 'Apply DISTINCT first, sort DESC, skip 1 row with OFFSET 1.', code: 'CREATE TABLE e (sal INT);\nINSERT INTO e VALUES (100), (100), (80), (60);\nSELECT DISTINCT sal FROM e ORDER BY sal DESC LIMIT 1 OFFSET 1;', output: '80' },
    { topicIdx: 2, difficulty: 'Hard', tag: 'Coding', q: 'Force NULL values to appear LAST when sorting ascending.', approach: 'Sort by (col IS NULL) ASC before col ASC (0 for non-NULL, 1 for NULL).', code: 'CREATE TABLE t (name TEXT, rank INT);\nINSERT INTO t VALUES (\'A\', NULL), (\'B\', 2), (\'C\', 1);\nSELECT name FROM t ORDER BY (rank IS NULL) ASC, rank ASC;', output: 'C\nB\nA' },
    { topicIdx: 2, difficulty: 'Expert', tag: 'Optimization', q: 'Use keyset (cursor) pagination instead of OFFSET to fetch rows after id=2.', approach: 'Filter WHERE id > last_seen_id so deep pages stay O(log n) with an index.', code: 'CREATE TABLE p (id INT PRIMARY KEY, title TEXT);\nINSERT INTO p VALUES (1,\'A\'),(2,\'B\'),(3,\'C\'),(4,\'D\');\nSELECT id, title FROM p WHERE id > 2 ORDER BY id LIMIT 2;', output: '3|C\n4|D' },
    // 3: Aggregates
    { topicIdx: 3, difficulty: 'Easy', tag: 'Exam', q: 'Show total rows, non-NULL emails, and sum of fees.', approach: 'COUNT(*) vs COUNT(col) distinguishes missing values.', code: 'CREATE TABLE u (email TEXT, fee INT);\nINSERT INTO u VALUES (\'a@x\', 100), (NULL, 200), (\'c@x\', 300);\nSELECT COUNT(*), COUNT(email), SUM(fee) FROM u;', output: '3|2|600' },
    { topicIdx: 3, difficulty: 'Medium', tag: 'Coding', q: 'Compute rounded average treating NULL prices as 0 (unlike default AVG).', approach: 'Wrap price in COALESCE(price, 0) inside AVG().', code: 'CREATE TABLE p (price INT);\nINSERT INTO p VALUES (100), (NULL), (200);\nSELECT ROUND(AVG(price), 1), ROUND(AVG(COALESCE(price, 0)), 1) FROM p;', output: '150.0|100.0' },
    { topicIdx: 3, difficulty: 'Hard', tag: 'Interview', q: 'Count distinct active customers without a subquery.', approach: 'Use COUNT(DISTINCT CASE WHEN active=1 THEN cid END).', code: 'CREATE TABLE o (cid INT, active INT);\nINSERT INTO o VALUES (1,1),(1,1),(2,0),(3,1);\nSELECT COUNT(DISTINCT CASE WHEN active = 1 THEN cid END) FROM o;', output: '2' },
    { topicIdx: 3, difficulty: 'Expert', tag: 'Analysis', q: 'Calculate weighted average score across exams with different weights.', approach: 'Compute SUM(score * weight) * 1.0 / SUM(weight).', code: 'CREATE TABLE ex (score INT, wt INT);\nINSERT INTO ex VALUES (80, 1), (95, 3);\nSELECT ROUND(SUM(score * wt) * 1.0 / SUM(wt), 2) FROM ex;', output: '91.25' },
    // 4: GROUP BY / HAVING
    { topicIdx: 4, difficulty: 'Easy', tag: 'Exam', q: 'Count how many students are in each track.', approach: 'GROUP BY track and COUNT(*).', code: 'CREATE TABLE s (track TEXT);\nINSERT INTO s VALUES (\'Py\'), (\'DSA\'), (\'Py\');\nSELECT track, COUNT(*) FROM s GROUP BY track ORDER BY track;', output: 'DSA|1\nPy|2' },
    { topicIdx: 4, difficulty: 'Medium', tag: 'Interview', q: 'Find duplicate emails appearing more than once.', approach: 'GROUP BY email HAVING COUNT(*) > 1.', code: 'CREATE TABLE u (email TEXT);\nINSERT INTO u VALUES (\'a@x\'), (\'b@x\'), (\'a@x\');\nSELECT email FROM u GROUP BY email HAVING COUNT(*) > 1;', output: 'a@x' },
    { topicIdx: 4, difficulty: 'Hard', tag: 'Interview', q: 'Find departments where average salary exceeds 75 ONLY considering full-time staff.', approach: 'Filter full-time rows in WHERE first, then filter group avg in HAVING.', code: 'CREATE TABLE e (dept TEXT, type TEXT, sal INT);\nINSERT INTO e VALUES (\'IT\',\'FT\',90),(\'IT\',\'IN\',20),(\'HR\',\'FT\',60);\nSELECT dept, AVG(sal) FROM e WHERE type = \'FT\' GROUP BY dept HAVING AVG(sal) > 75;', output: 'IT|90.0' },
    { topicIdx: 4, difficulty: 'Expert', tag: 'Algorithm', q: 'Find users who purchased EVERY available product category.', approach: 'Match COUNT(DISTINCT cat) in HAVING against total categories.', code: 'CREATE TABLE cats (cat TEXT);\nCREATE TABLE buys (uid INT, cat TEXT);\nINSERT INTO cats VALUES (\'A\'),(\'B\');\nINSERT INTO buys VALUES (1,\'A\'),(1,\'B\'),(1,\'A\'),(2,\'A\');\nSELECT uid FROM buys GROUP BY uid HAVING COUNT(DISTINCT cat) = (SELECT COUNT(*) FROM cats);', output: '1' },
    // 5: JOINs
    { topicIdx: 5, difficulty: 'Easy', tag: 'Coding', q: 'List each user and their order total (show 0 if no orders).', approach: 'LEFT JOIN users to orders and wrap amt in COALESCE(SUM(amt), 0).', code: 'CREATE TABLE u (id INT, name TEXT);\nCREATE TABLE o (uid INT, amt INT);\nINSERT INTO u VALUES (1,\'Asha\'),(2,\'Dev\');\nINSERT INTO o VALUES (1,50),(1,70);\nSELECT u.name, COALESCE(SUM(o.amt), 0) FROM u LEFT JOIN o ON u.id = o.uid GROUP BY u.id, u.name ORDER BY u.id;', output: 'Asha|120\nDev|0' },
    { topicIdx: 5, difficulty: 'Medium', tag: 'Interview', q: 'Find customers who have never placed an order (anti-join).', approach: 'LEFT JOIN orders and filter WHERE o.uid IS NULL.', code: 'CREATE TABLE u (id INT, name TEXT);\nCREATE TABLE o (uid INT);\nINSERT INTO u VALUES (1,\'Asha\'),(2,\'Dev\');\nINSERT INTO o VALUES (1);\nSELECT u.name FROM u LEFT JOIN o ON u.id = o.uid WHERE o.uid IS NULL;', output: 'Dev' },
    { topicIdx: 5, difficulty: 'Hard', tag: 'Interview', q: 'Avoid double-counting budgets when joining departments to multiple employees and projects.', approach: 'Aggregate each child table separately before joining back to parent.', code: 'CREATE TABLE d (id INT, name TEXT);\nCREATE TABLE e (did INT, sal INT);\nCREATE TABLE p (did INT, cost INT);\nINSERT INTO d VALUES (1,\'Eng\');\nINSERT INTO e VALUES (1,100),(1,120);\nINSERT INTO p VALUES (1,50),(1,30);\nSELECT d.name, es.tot_sal, ps.tot_cost FROM d\nJOIN (SELECT did, SUM(sal) tot_sal FROM e GROUP BY did) es ON d.id = es.did\nJOIN (SELECT did, SUM(cost) tot_cost FROM p GROUP BY did) ps ON d.id = ps.did;', output: 'Eng|220|80' },
    { topicIdx: 5, difficulty: 'Expert', tag: 'System', q: 'Emulate FULL OUTER JOIN in SQLite using LEFT JOIN + UNION + reversed LEFT JOIN.', approach: 'Union unmatched right rows onto a standard LEFT JOIN.', code: 'CREATE TABLE a (id INT, va TEXT);\nCREATE TABLE b (id INT, vb TEXT);\nINSERT INTO a VALUES (1,\'x\'),(2,\'y\');\nINSERT INTO b VALUES (2,\'m\'),(3,\'n\');\nSELECT a.id, a.va, b.vb FROM a LEFT JOIN b ON a.id=b.id\nUNION\nSELECT b.id, a.va, b.vb FROM b LEFT JOIN a ON a.id=b.id WHERE a.id IS NULL ORDER BY 1;', output: '1|x|\n2|y|m\n3||n' },
    // 6: Self / Cross join
    { topicIdx: 6, difficulty: 'Easy', tag: 'Exam', q: 'Print all combinations of sizes and colors using CROSS JOIN.', approach: 'CROSS JOIN pairs every row in sizes with every row in colors.', code: 'CREATE TABLE s (sz TEXT); CREATE TABLE c (col TEXT);\nINSERT INTO s VALUES (\'S\'),(\'M\'); INSERT INTO c VALUES (\'Red\'),(\'Blue\');\nSELECT sz, col FROM s CROSS JOIN c ORDER BY sz, col;', output: 'M|Blue\nM|Red\nS|Blue\nS|Red' },
    { topicIdx: 6, difficulty: 'Medium', tag: 'Interview', q: 'Find employees who earn more than their manager.', approach: 'Self-join emp e to emp m ON e.mgr_id = m.id and compare salaries.', code: 'CREATE TABLE emp (id INT, name TEXT, sal INT, mgr_id INT);\nINSERT INTO emp VALUES (1,\'Boss\',100,NULL),(2,\'Asha\',120,1),(3,\'Dev\',80,1);\nSELECT e.name FROM emp e JOIN emp m ON e.mgr_id = m.id WHERE e.sal > m.sal;', output: 'Asha' },
    { topicIdx: 6, difficulty: 'Hard', tag: 'Coding', q: 'Generate unique unordered pairs of students (avoiding A-A and duplicate B-A).', approach: 'Self-join with a.name < b.name.', code: 'CREATE TABLE s (name TEXT);\nINSERT INTO s VALUES (\'Asha\'),(\'Dev\'),(\'Riya\');\nSELECT a.name || \' - \' || b.name FROM s a JOIN s b ON a.name < b.name ORDER BY 1;', output: 'Asha - Dev\nAsha - Riya\nDev - Riya' },
    { topicIdx: 6, difficulty: 'Expert', tag: 'Analysis', q: 'Detect consecutive days with temperature higher than the previous day via self-join.', approach: 'Join on julianday(t1.dt) - julianday(t2.dt) = 1.', code: 'CREATE TABLE w (dt TEXT, temp INT);\nINSERT INTO w VALUES (\'2026-01-01\',20),(\'2026-01-02\',25),(\'2026-01-03\',22);\nSELECT a.dt FROM w a JOIN w b ON julianday(a.dt) - julianday(b.dt) = 1 WHERE a.temp > b.temp;', output: '2026-01-02' },
    // 7: Subqueries
    { topicIdx: 7, difficulty: 'Easy', tag: 'Exam', q: 'Select employees earning above the company average.', approach: 'Compare sal > (SELECT AVG(sal) FROM emp).', code: 'CREATE TABLE e (name TEXT, sal INT);\nINSERT INTO e VALUES (\'Asha\',90),(\'Dev\',50),(\'Riya\',70);\nSELECT name FROM e WHERE sal > (SELECT AVG(sal) FROM e);', output: 'Asha' },
    { topicIdx: 7, difficulty: 'Medium', tag: 'Interview', q: 'Use EXISTS to return departments that have at least one employee.', approach: 'EXISTS stops as soon as one matching employee is found.', code: 'CREATE TABLE d (id INT, name TEXT);\nCREATE TABLE e (did INT);\nINSERT INTO d VALUES (1,\'IT\'),(2,\'Ops\'); INSERT INTO e VALUES (1);\nSELECT d.name FROM d WHERE EXISTS (SELECT 1 FROM e WHERE e.did = d.id);', output: 'IT' },
    { topicIdx: 7, difficulty: 'Hard', tag: 'Interview', q: 'Safely exclude IDs present in a nullable blocklist table.', approach: 'Use NOT EXISTS instead of NOT IN so NULL entries do not break filtering.', code: 'CREATE TABLE u (id INT);\nCREATE TABLE blk (id INT);\nINSERT INTO u VALUES (1),(2),(3);\nINSERT INTO blk VALUES (2),(NULL);\nSELECT id FROM u WHERE NOT EXISTS (SELECT 1 FROM blk WHERE blk.id = u.id) ORDER BY id;', output: '1\n3' },
    { topicIdx: 7, difficulty: 'Expert', tag: 'Analysis', q: 'Find employees earning the max salary in their own department using a correlated subquery.', approach: 'Compare e.sal against MAX(e2.sal) scoped to e2.dept = e.dept.', code: 'CREATE TABLE e (name TEXT, dept TEXT, sal INT);\nINSERT INTO e VALUES (\'A\',\'IT\',100),(\'B\',\'IT\',80),(\'C\',\'HR\',70);\nSELECT name FROM e WHERE sal = (SELECT MAX(e2.sal) FROM e e2 WHERE e2.dept = e.dept) ORDER BY name;', output: 'A\nC' },
    // 8: CTEs
    { topicIdx: 8, difficulty: 'Easy', tag: 'Coding', q: 'Use a simple CTE to compute total revenue and return orders above half the average.', approach: 'Define stats CTE, then filter in the main SELECT.', code: 'CREATE TABLE o (id INT, amt INT);\nINSERT INTO o VALUES (1,100),(2,300);\nWITH s AS (SELECT AVG(amt) avg_amt FROM o)\nSELECT id FROM o, s WHERE o.amt > s.avg_amt;', output: '2' },
    { topicIdx: 8, difficulty: 'Medium', tag: 'Interview', q: 'Generate numbers 1 to 5 using a recursive CTE and compute their squares.', approach: 'Anchor SELECT 1 UNION ALL SELECT n+1 WHERE n < 5.', code: 'WITH RECURSIVE r(n) AS (SELECT 1 UNION ALL SELECT n+1 FROM r WHERE n < 5)\nSELECT n, n*n FROM r;', output: '1|1\n2|4\n3|9\n4|16\n5|25' },
    { topicIdx: 8, difficulty: 'Hard', tag: 'Interview', q: 'Walk an org hierarchy recursively to compute each employee’s depth level from CEO.', approach: 'Start depth=0 at mgr_id IS NULL and join children with depth + 1.', code: 'CREATE TABLE emp (id INT, name TEXT, mgr INT);\nINSERT INTO emp VALUES (1,\'CEO\',NULL),(2,\'VP\',1),(3,\'Dev\',2);\nWITH RECURSIVE tree(id, name, lvl) AS (\n  SELECT id, name, 0 FROM emp WHERE mgr IS NULL\n  UNION ALL\n  SELECT e.id, e.name, t.lvl + 1 FROM emp e JOIN tree t ON e.mgr = t.id\n)\nSELECT name, lvl FROM tree ORDER BY lvl;', output: 'CEO|0\nVP|1\nDev|2' },
    { topicIdx: 8, difficulty: 'Expert', tag: 'Algorithm', q: 'Find the shortest hop distance from node 1 to 4 in a DAG using a recursive CTE.', approach: 'Track node and hops in the recursive step and aggregate MIN(hops).', code: 'CREATE TABLE edges (u INT, v INT);\nINSERT INTO edges VALUES (1,2),(2,3),(3,4),(1,3);\nWITH RECURSIVE path(n, hops) AS (\n  SELECT 1, 0 UNION ALL SELECT e.v, p.hops + 1 FROM edges e JOIN path p ON e.u = p.n\n)\nSELECT MIN(hops) FROM path WHERE n = 4;', output: '2' },
    // 9: Set ops & CASE
    { topicIdx: 9, difficulty: 'Easy', tag: 'Coding', q: 'Bucket numeric marks into Pass/Fail using CASE WHEN.', approach: 'Simple conditional expression inside SELECT.', code: 'CREATE TABLE m (name TEXT, sc INT);\nINSERT INTO m VALUES (\'Asha\',85),(\'Dev\',32);\nSELECT name, CASE WHEN sc >= 40 THEN \'Pass\' ELSE \'Fail\' END FROM m ORDER BY name;', output: 'Asha|Pass\nDev|Fail' },
    { topicIdx: 9, difficulty: 'Medium', tag: 'Interview', q: 'Pivot order status counts into separate columns (paid vs pending) in one scan.', approach: 'Use conditional aggregation SUM(CASE WHEN ... THEN 1 ELSE 0 END).', code: 'CREATE TABLE o (st TEXT);\nINSERT INTO o VALUES (\'paid\'),(\'paid\'),(\'pending\');\nSELECT SUM(CASE WHEN st=\'paid\' THEN 1 ELSE 0 END),\n       SUM(CASE WHEN st=\'pending\' THEN 1 ELSE 0 END) FROM o;', output: '2|1' },
    { topicIdx: 9, difficulty: 'Hard', tag: 'Exam', q: 'Find users who appear in Table A AND Table B using INTERSECT, and only A using EXCEPT.', approach: 'Set operators deduplicate and match columns cleanly.', code: 'CREATE TABLE a (n TEXT); CREATE TABLE b (n TEXT);\nINSERT INTO a VALUES (\'x\'),(\'y\'); INSERT INTO b VALUES (\'y\'),(\'z\');\nSELECT \'I\', n FROM a INTERSECT SELECT \'I\', n FROM b\nUNION ALL\nSELECT \'E\', n FROM a EXCEPT SELECT \'E\', n FROM b;', output: 'E|x\nI|y' },
    { topicIdx: 9, difficulty: 'Expert', tag: 'Optimization', q: 'Sort rows in a custom business priority order (High -> Medium -> Low).', approach: 'Use a CASE expression inside ORDER BY.', code: 'CREATE TABLE t (prio TEXT);\nINSERT INTO t VALUES (\'Low\'),(\'High\'),(\'Med\');\nSELECT prio FROM t ORDER BY CASE prio WHEN \'High\' THEN 1 WHEN \'Med\' THEN 2 ELSE 3 END;', output: 'High\nMed\nLow' },
    // 10: Window functions
    { topicIdx: 10, difficulty: 'Easy', tag: 'Coding', q: 'Compute a running cumulative sum ordered by day.', approach: 'SUM(amt) OVER (ORDER BY day) defaults to unbounded preceding to current row.', code: 'CREATE TABLE s (d INT, amt INT);\nINSERT INTO s VALUES (1,10),(2,20),(3,15);\nSELECT d, SUM(amt) OVER (ORDER BY d) FROM s;', output: '1|10\n2|30\n3|45' },
    { topicIdx: 10, difficulty: 'Medium', tag: 'Interview', q: 'Fetch the top earner per department using ROW_NUMBER() inside a CTE.', approach: 'PARTITION BY dept ORDER BY sal DESC, then filter rn = 1.', code: 'CREATE TABLE e (name TEXT, dept TEXT, sal INT);\nINSERT INTO e VALUES (\'A\',\'IT\',100),(\'B\',\'IT\',90),(\'C\',\'HR\',80);\nWITH r AS (SELECT name, dept, ROW_NUMBER() OVER (PARTITION BY dept ORDER BY sal DESC) rn FROM e)\nSELECT dept, name FROM r WHERE rn = 1 ORDER BY dept;', output: 'HR|C\nIT|A' },
    { topicIdx: 10, difficulty: 'Hard', tag: 'Interview', q: 'Compute day-over-day revenue change using LAG().', approach: 'Subtract LAG(rev) OVER (ORDER BY day) from current rev.', code: 'CREATE TABLE r (d INT, rev INT);\nINSERT INTO r VALUES (1,100),(2,140),(3,125);\nSELECT d, rev - LAG(rev, 1, rev) OVER (ORDER BY d) FROM r;', output: '1|0\n2|40\n3|-15' },
    { topicIdx: 10, difficulty: 'Expert', tag: 'Algorithm', q: 'Group consecutive "islands" of active days into streaks using the row_number gap trick.', approach: 'Subtract ROW_NUMBER() from the day index — consecutive days share the exact same key.', code: 'CREATE TABLE a (d INT);\nINSERT INTO a VALUES (1),(2),(3),(6),(7);\nWITH g AS (SELECT d, d - ROW_NUMBER() OVER (ORDER BY d) grp FROM a)\nSELECT MIN(d), MAX(d), COUNT(*) FROM g GROUP BY grp ORDER BY 1;', output: '1|3|3\n6|7|2' },
    // 11: DDL / DML
    { topicIdx: 11, difficulty: 'Easy', tag: 'Exam', q: 'Create a table with PRIMARY KEY, DEFAULT, and NOT NULL, then insert a row.', approach: 'Omitted columns receive their DEFAULT value automatically.', code: 'CREATE TABLE users (id INT PRIMARY KEY, name TEXT NOT NULL, role TEXT DEFAULT \'student\');\nINSERT INTO users (id, name) VALUES (1, \'Asha\');\nSELECT * FROM users;', output: '1|Asha|student' },
    { topicIdx: 11, difficulty: 'Medium', tag: 'Coding', q: 'Perform an UPSERT (insert or update on conflict) in SQLite/PostgreSQL.', approach: 'Use ON CONFLICT(key) DO UPDATE SET col = excluded.col.', code: 'CREATE TABLE kv (k TEXT PRIMARY KEY, v INT);\nINSERT INTO kv VALUES (\'xp\', 10);\nINSERT INTO kv VALUES (\'xp\', 50) ON CONFLICT(k) DO UPDATE SET v = kv.v + excluded.v;\nSELECT * FROM kv;', output: 'xp|60' },
    { topicIdx: 11, difficulty: 'Hard', tag: 'System', q: 'Enforce foreign key integrity with ON DELETE CASCADE.', approach: 'Enable PRAGMA foreign_keys = ON in SQLite so deleting a parent cleans children.', code: 'PRAGMA foreign_keys = ON;\nCREATE TABLE p (id INT PRIMARY KEY);\nCREATE TABLE c (id INT, pid INT REFERENCES p(id) ON DELETE CASCADE);\nINSERT INTO p VALUES (1); INSERT INTO c VALUES (10, 1);\nDELETE FROM p WHERE id = 1;\nSELECT COUNT(*) FROM c;', output: '0' },
    { topicIdx: 11, difficulty: 'Expert', tag: 'Design', q: 'Use a CHECK constraint to block invalid state transitions/negative inventory.', approach: 'Constraint failure raises an integrity error while keeping existing rows intact.', code: 'CREATE TABLE inv (sku TEXT PRIMARY KEY, qty INT CHECK (qty >= 0));\nINSERT INTO inv VALUES (\'BOOK\', 5);\nUPDATE inv SET qty = qty - 2 WHERE sku = \'BOOK\';\nSELECT qty FROM inv;', output: '3' },
    // 12: Normalization
    { topicIdx: 12, difficulty: 'Easy', tag: 'Concept', q: 'Normalize a table storing comma-separated skills into 1NF.', approach: 'Move each skill into its own row in a child table.', code: 'CREATE TABLE skills (uid INT, skill TEXT);\nINSERT INTO skills VALUES (1,\'Python\'),(1,\'SQL\'),(2,\'Java\');\nSELECT uid, COUNT(*) FROM skills GROUP BY uid ORDER BY uid;', output: '1|2\n2|1' },
    { topicIdx: 12, difficulty: 'Medium', tag: 'Design', q: 'Model a many-to-many relationship (students ↔ courses) via a junction table.', approach: 'Use composite PRIMARY KEY (student_id, course_id).', code: 'CREATE TABLE enroll (sid INT, cid INT, PRIMARY KEY (sid, cid));\nINSERT INTO enroll VALUES (1,101),(1,102),(2,101);\nSELECT cid, COUNT(*) FROM enroll GROUP BY cid ORDER BY cid;', output: '101|2\n102|1' },
    { topicIdx: 12, difficulty: 'Hard', tag: 'Design', q: 'Remove transitive dependency (city -> state) into a separate lookup table (3NF).', approach: 'Store only city_id on users so updating a state name touches 1 row.', code: 'CREATE TABLE cities (cid INT PRIMARY KEY, city TEXT, st TEXT);\nCREATE TABLE u (id INT, cid INT);\nINSERT INTO cities VALUES (1,\'Pune\',\'MH\'); INSERT INTO u VALUES (10,1);\nSELECT u.id, c.city, c.st FROM u JOIN cities c ON u.cid = c.cid;', output: '10|Pune|MH' },
    { topicIdx: 12, difficulty: 'Expert', tag: 'System', q: 'Preserve historical order prices separately from live catalog prices.', approach: 'Snapshot unit_price onto order_items so future catalog edits never rewrite past invoices.', code: 'CREATE TABLE prod (id INT, price INT);\nCREATE TABLE oi (oid INT, pid INT, unit_price INT);\nINSERT INTO prod VALUES (1, 100); INSERT INTO oi VALUES (99, 1, 100);\nUPDATE prod SET price = 150 WHERE id = 1;\nSELECT o.unit_price, p.price FROM oi o JOIN prod p ON o.pid = p.id;', output: '100|150' },
    // 13: Indexes
    { topicIdx: 13, difficulty: 'Easy', tag: 'Concept', q: 'Create a single-column index and query with equality.', approach: 'CREATE INDEX idx_name ON tbl(col).', code: 'CREATE TABLE u (id INT PRIMARY KEY, email TEXT);\nCREATE INDEX idx_email ON u(email);\nINSERT INTO u VALUES (1,\'a@x.com\');\nSELECT id FROM u WHERE email = \'a@x.com\';', output: '1' },
    { topicIdx: 13, difficulty: 'Medium', tag: 'Optimization', q: 'Inspect a query plan with EXPLAIN QUERY PLAN to confirm index lookup.', approach: 'SQLite prints SEARCH ... USING INDEX when the index is hit.', code: 'CREATE TABLE u (id INT PRIMARY KEY, city TEXT);\nCREATE INDEX idx_city ON u(city);\nEXPLAIN QUERY PLAN SELECT id FROM u WHERE city = \'Pune\';', output: '3|0|0|SEARCH u USING INDEX idx_city (city=?)' },
    { topicIdx: 13, difficulty: 'Hard', tag: 'Optimization', q: 'Design a composite index `(dept, sal)` matching equality + range filter order.', approach: 'Put equality column first (`dept`), then range/sort column (`sal`).', code: 'CREATE TABLE e (id INT PRIMARY KEY, dept TEXT, sal INT);\nCREATE INDEX idx_ds ON e(dept, sal);\nINSERT INTO e VALUES (1,\'IT\',90),(2,\'IT\',60),(3,\'HR\',95);\nSELECT id FROM e WHERE dept = \'IT\' AND sal >= 80;', output: '1' },
    { topicIdx: 13, difficulty: 'Expert', tag: 'Deep dive', q: 'Use a partial index covering only active rows to shrink index size.', approach: 'Append WHERE active = 1 to CREATE INDEX.', code: 'CREATE TABLE jobs (id INT PRIMARY KEY, active INT, prio INT);\nCREATE INDEX idx_active_jobs ON jobs(prio) WHERE active = 1;\nINSERT INTO jobs VALUES (1,1,5),(2,0,9);\nSELECT id FROM jobs WHERE active = 1 AND prio = 5;', output: '1' },
    // 14: Transactions & ACID
    { topicIdx: 14, difficulty: 'Easy', tag: 'Concept', q: 'Execute an atomic balance transfer wrapped in BEGIN ... COMMIT.', approach: 'Both UPDATEs become visible together only after COMMIT.', code: 'CREATE TABLE w (id INT PRIMARY KEY, b INT);\nINSERT INTO w VALUES (1,100),(2,50);\nBEGIN; UPDATE w SET b=b-20 WHERE id=1; UPDATE w SET b=b+20 WHERE id=2; COMMIT;\nSELECT id, b FROM w ORDER BY id;', output: '1|80\n2|70' },
    { topicIdx: 14, difficulty: 'Medium', tag: 'Interview', q: 'Demonstrate ROLLBACK reverting an accidental update.', approach: 'Uncommitted changes disappear cleanly when ROLLBACK runs.', code: 'CREATE TABLE w (id INT PRIMARY KEY, b INT);\nINSERT INTO w VALUES (1,100);\nBEGIN; UPDATE w SET b=0 WHERE id=1; ROLLBACK;\nSELECT b FROM w;', output: '100' },
    { topicIdx: 14, difficulty: 'Hard', tag: 'System', q: 'Use SAVEPOINT to partially undo a nested step while keeping earlier work.', approach: 'ROLLBACK TO sp1 preserves statements executed before sp1.', code: 'CREATE TABLE t (x INT);\nBEGIN;\nINSERT INTO t VALUES (1);\nSAVEPOINT sp1;\nINSERT INTO t VALUES (2);\nROLLBACK TO sp1;\nCOMMIT;\nSELECT x FROM t;', output: '1' },
    { topicIdx: 14, difficulty: 'Expert', tag: 'System', q: 'Guard against race-condition overdrafts using an atomic conditional UPDATE.', approach: 'Check `AND bal >= amount` inside the UPDATE WHERE clause itself.', code: 'CREATE TABLE w (id INT PRIMARY KEY, bal INT);\nINSERT INTO w VALUES (1, 40);\nUPDATE w SET bal = bal - 50 WHERE id = 1 AND bal >= 50;\nSELECT bal FROM w;', output: '40' }
  ];

  window.LEARNPATH_TRACKS.sql = {
    id: 'sql',
    name: 'SQL',
    shortName: 'SQL',
    lang: 'sql',
    tagline: 'Master queries, joins, window functions, and schema design.',
    learnTitle: 'Explore SQL',
    learnSub: 'Interview-ready relational database concepts with verified SQLite queries.',
    tutorTitle: 'SQL tutor',
    tutorSub: 'Ask about any of the 15 SQL topics, JOINs, window functions, or indexes.',
    tutorIntro: 'Hi! I cover all 15 SQL topics in LearnPath. Ask about JOINs, GROUP BY, CTEs, window functions, indexes, ACID, or type "what next?".',
    tutorPlaceholder: 'Ask about any SQL topic (e.g. left join, having, rank, index)...',
    tutorFallback: 'Try asking about SELECT, WHERE, GROUP BY, HAVING, JOIN, subquery, CTE, UNION, window functions, normalization, indexes, or ACID transactions.',
    notesTitle: 'Built-in SQL cheat sheet',
    notesSub: 'Execution order, joins, window functions, and ACID right inside LearnPath.',
    codeFilename: 'query.sql',
    docsBtnLabel: 'Docs ↗',
    docsModalLabel: 'SQLite docs ↗',
    defaultCheatKey: 'basics',
    levelLabels: { Basics: 'Beginner SQL', Core: 'Core SQL', Advanced: 'Advanced SQL' },
    shortLevelLabels: { Basics: 'Beginner', Core: 'Core', Advanced: 'Advanced' },
    promptChips: [
      ['What next?', 'What should I learn next?'],
      ['GROUP BY', 'Explain GROUP BY vs HAVING'],
      ['LEFT JOIN', 'Explain LEFT JOIN'],
      ['Window', 'Explain window functions'],
      ['Indexes', 'Explain B-Tree indexes'],
      ['ACID', 'Explain ACID transactions']
    ],
    resources: [
      { label: 'SQLBolt Interactive', url: 'https://sqlbolt.com/' },
      { label: 'SQLite Documentation', url: 'https://www.sqlite.org/docs.html' },
      { label: 'PostgreSQL Tutorial', url: 'https://www.postgresql.org/docs/current/tutorial.html' },
      { label: 'Mode SQL Tutorial', url: 'https://mode.com/sql-tutorial/' },
      { label: 'LeetCode SQL 50', url: 'https://leetcode.com/studyplan/top-sql-50/' }
    ],
    getDocsUrl: (topic) => `https://www.sqlite.org/search?q=${encodeURIComponent(topic.title)}`,
    getYtQuery: (topic) => `${topic.title} SQL tutorial`,
    topics,
    questions,
    importantQuestions,
    quickNotes
  };
})();
