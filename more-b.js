// Extra examples per subtopic, Section B (topics 6-10).
(function () {
  function M(code, list) { window.MORE[code] = list; }

  M("6.1", [
    "int holds 2 or 4 bytes of whole numbers, float holds decimals like 3.14, char holds one character such as 'A'.",
    "Stack ADT: push(5), push(8), pop() returns 8; the same ADT can be built with an array or a linked list and users see no difference.",
    "A structure Student {int roll; char name[20]; float marks;} is a derived type that groups different primitive types."
  ]);
  M("6.2", [
    "int x = 5; x = x + 3; leaves x = 8 (the right side is evaluated first, then stored).",
    "Selection: if (marks >= 40) print Pass; else print Fail. Iteration: for (i = 1; i <= 5; i++) prints 1 to 5.",
    "Operator precedence: 2 + 3 * 4 is 14, not 20, because * is done before +."
  ]);
  M("6.3", [
    "Call by value: swap(a, b) in C swaps only copies; call by reference (pointers) swaps the real variables.",
    "Recursion: factorial(4) = 4 x factorial(3) = 4 x 3 x 2 x 1 = 24, with the base case factorial(0) = 1.",
    "A function int max(int a, int b) is written once and reused to find the larger of any two numbers."
  ]);
  M("6.4", [
    "Class Car with colour and speed; objects: myCar (red, 80) and yourCar (blue, 60).",
    "Inheritance: Dog and Cat inherit eat() and sleep() from Animal and each adds its own speak().",
    "Polymorphism: Shape* s = new Circle(); s->area() calls Circle's area, and with Rectangle it would call Rectangle's."
  ]);
  M("6.5", [
    "Singleton: one Logger object shared by the whole application so every module writes to the same file.",
    "Observer: when a stock price changes, all the screens that subscribed to it update automatically.",
    "Framework: in Android or Spring you write only your parts (activities or controllers), and the framework calls them at the right time."
  ]);

  M("7.1", [
    "Linear search of n items is O(n) in the worst case, O(1) in the best case and about n/2 on average; binary search is O(log n).",
    "Nested loops each running n times give O(n^2): for n = 1000 that is about one million steps.",
    "f(n) = 3n + 5 is O(n) because 3n + 5 <= 4n for n >= 5; it is also Theta(n)."
  ]);
  M("7.2", [
    "Stack: checking brackets in ( [ ] ) by pushing openers and popping on closers; undo in an editor works the same way.",
    "Queue: a printer queue serves documents in the order they were submitted.",
    "Array versus linked list: reading element 50 is O(1) in an array but needs 50 steps in a linked list; inserting at the front is O(1) in a list but shifts everything in an array."
  ]);
  M("7.3", [
    "Insert 50, 30, 70, 20, 40 into a BST: 30 and 70 under 50, 20 and 40 under 30; in-order traversal gives 20 30 40 50 70.",
    "AVL rotation: inserting 10, 20, 30 in order makes a right-leaning chain; a left rotation at 10 gives 20 at the root with 10 and 30 as children.",
    "File-system folders and the HTML DOM are trees; a heap used by priority queues is a tree stored in an array."
  ]);
  M("7.4", [
    "Greedy: coin change with 25, 10, 5, 1 for 30 gives 25 + 5 (two coins) by always taking the largest coin.",
    "Divide and conquer: binary search in a sorted list of 1024 items needs at most 10 comparisons.",
    "Dynamic programming: Fibonacci with a saved table needs n additions instead of an exponential number of repeated calls."
  ]);
  M("7.5", [
    "Hash function k mod 10: keys 15, 25, 37 go to positions 5, 5, 7, so 15 and 25 collide at position 5.",
    "Linear probing: if slot 5 is taken, key 25 goes to slot 6; chaining would instead put 25 in a list at slot 5.",
    "A Python dictionary or a Java HashMap gives roughly constant-time lookup by key, such as finding a student by roll number."
  ]);
  M("7.6", [
    "BFS from A in the graph A-B, A-C, B-D, C-D visits A, B, C, D (level by level).",
    "Dijkstra: A-B = 2, B-C = 1, A-C = 5; shortest A to C is 3 (via B).",
    "Social network: people are vertices and friendships are edges; a road map is a weighted graph where weights are distances."
  ]);
  M("7.7", [
    "Bubble sort of 5, 3, 8, 1: pass 1 gives 3, 5, 1, 8; pass 2 gives 3, 1, 5, 8; pass 3 gives 1, 3, 5, 8.",
    "Merge sort of 38 27 43 3: split into (38 27) and (43 3), sort each to (27 38) and (3 43), merge to 3 27 38 43.",
    "Quick sort with pivot 4 on 7 2 9 4: smaller items (2) go left and larger (7, 9) go right of 4."
  ]);

  M("8.1", [
    "Waterfall suits a fixed-requirement project such as a payroll system; a changing mobile app suits iterative or prototype models.",
    "Spiral model for a large defence software: each loop starts by finding and reducing the biggest risks.",
    "Prototype: show the client a clickable mock-up of the login and search screens before building the real system."
  ]);
  M("8.2", [
    "Basic COCOMO organic mode: Effort = 2.4 x (KLOC)^1.05; for 32 KLOC that is about 91 person-months.",
    "A Gantt chart shows 'Design: week 1 to 3, Coding: week 3 to 8, Testing: week 8 to 10'.",
    "CPM: tasks A (3 days) then B (5 days) in series, with C (4 days) in parallel with B; the critical path is A-B = 8 days."
  ]);
  M("8.3", [
    "Functional: 'The system shall allow a student to register for a course.' Non-functional: 'Registration must respond within 3 seconds.'",
    "An SRS for a library system lists use cases such as issue book, return book and search catalogue.",
    "Elicitation: interview librarians, observe how they handle returns, and show a prototype to refine the needs."
  ]);
  M("8.4", [
    "High cohesion: a module that only calculates tax; low cohesion: a module that calculates tax, prints reports and sends e-mail.",
    "Low coupling: modules that communicate only through function parameters rather than shared global variables.",
    "DFD level 0 for a bank: Customer -> [Banking system] -> Statement, with a data store Accounts."
  ]);
  M("8.5", [
    "Black-box test: for a function accepting ages 18 to 60, test 17, 18, 60 and 61 (boundary values).",
    "White-box test: make sure every branch of an if-else and every loop path is executed at least once.",
    "Fault tolerance: an airplane has three computers and uses the majority answer, so one failed computer does not matter."
  ]);
  M("8.6", [
    "Corrective: fixing a crash in the payment screen; Adaptive: updating an app for a new Android version.",
    "Perfective: adding a dark mode requested by users; Preventive: rewriting a messy module so it is easier to change.",
    "Maintenance often takes 60% or more of a system's total life-cycle cost."
  ]);
  M("8.7", [
    "Formal methods (Z or B notation) were used to specify the control software of metro signalling.",
    "CASE tools: UML modelling tools, code generators and automated test tools.",
    "CMM level 1 is ad-hoc and chaotic; level 3 is defined and documented; level 5 is optimising and continuously improving."
  ]);

  M("9.1", [
    "SQL: SELECT name FROM Student WHERE marks > 60 ORDER BY name; returns the names of students with more than 60 marks.",
    "ER model: Student (roll, name) enrols in Course (code, title); the relationship 'enrols' is many-to-many, so it becomes a third table.",
    "Functional dependency: roll -> name; in table (roll, course, name) the name repeats for each course, so we split it (normalization)."
  ]);
  M("9.2", [
    "Bank transfer of Rs 500 from A to B: debit A and credit B must both happen, or neither (atomicity).",
    "Lost update: two users read balance 100 and each add 50; without locks the final value is 150 instead of 200.",
    "Two-phase locking: a transaction acquires locks on both accounts first and releases them only after its last access."
  ]);
  M("9.3", [
    "A crash after the log shows 'T1 commit' but before data reached disk: recovery redoes T1; if T2 has no commit record it is undone.",
    "Checkpoint every 5 minutes means recovery needs to read the log only from the last checkpoint.",
    "Write-ahead rule: the log record 'balance changed 100 -> 150' is written to disk before the balance page itself."
  ]);
  M("9.4", [
    "Query: SELECT * FROM A JOIN B ON A.id = B.id WHERE A.city = 'Pokhara'; the optimizer applies the selection on A first so fewer rows are joined.",
    "Index scan versus full scan: finding one student by roll number in 1 million rows reads a few pages with an index and thousands without.",
    "Relational algebra: pi_name(sigma_marks>60(Student)) means select rows with marks > 60, then project the name."
  ]);
  M("9.5", [
    "A B+ tree index on roll number lets a query for roll 5023 read about 3 disk pages even for a million records.",
    "A hash index on student ID gives near-instant WHERE id = 102 but cannot answer WHERE id BETWEEN 100 AND 200.",
    "A secondary index on 'city' helps find all students from Butwal without sorting the whole file by city."
  ]);
  M("9.6", [
    "A bank keeps Kathmandu customers' rows at the Kathmandu site and Pokhara customers' rows at the Pokhara site (horizontal fragmentation).",
    "Replication: the product catalogue is copied at three data centres so a shopper is served from the nearest one.",
    "Two-phase commit: the coordinator asks 3 sites to prepare; if one answers 'no', all three roll back."
  ]);
  M("9.7", [
    "A supermarket warehouse stores 5 years of sales by product, store and date so managers can ask 'sales per region per month'.",
    "Association rule: {bread, milk} -> {butter} with 70% confidence used to place items close together.",
    "ETL: extract sales from branch databases, transform currency and date formats, and load them into the warehouse each night."
  ]);
  M("9.8", [
    "GRANT SELECT ON Student TO teacher; gives teachers read access, while only the admin may UPDATE.",
    "SQL injection: typing ' OR '1'='1 into a login field can bypass the password check if the input is pasted into the query; prepared statements prevent it.",
    "Passwords should be stored as salted hashes, and sensitive columns such as card numbers encrypted."
  ]);

  M("10.1", [
    "Browser: one process with threads for the UI, network loading and each tab, all sharing the same memory.",
    "Deadlock example: P1 holds the printer and wants the scanner, P2 holds the scanner and wants the printer; neither can continue.",
    "Semaphore initialised to 1 protects a shared counter; each process does wait(S), updates the counter, then signal(S)."
  ]);
  M("10.2", [
    "FCFS with bursts P1 = 24, P2 = 3, P3 = 3: waiting times 0, 24, 27 and the average is 17 ms.",
    "SJF on the same bursts runs P2, P3, P1: waiting times 0, 3, 6 and the average is 3 ms.",
    "Round robin with quantum 4: a process with burst 10 gets 4 ms, waits, then 4 ms, then the last 2 ms."
  ]);
  M("10.3", [
    "Paging: with a 4 KB page, logical address 8200 lies in page 2 (8192 to 12287) at offset 8.",
    "Page replacement FIFO with 3 frames on the reference string 1 2 3 4 1 2 causes a page fault on all 6 references (final frames hold 4, 1, 2).",
    "Thrashing: when too many programs run on little RAM, the system spends all its time swapping pages in and out and slows down."
  ]);
  M("10.4", [
    "Disk head at track 53 with requests 98, 183, 37, 122, 14: FCFS moves in request order; SSTF goes to 37 first (nearest).",
    "File allocation: a contiguous file is fast to read but hard to grow; indexed allocation (Unix inode) grows easily.",
    "A directory tree: /home/user/docs/report.txt shows a path through nested directories to a file."
  ]);
  M("10.5", [
    "A web client sends a request message to a server and waits for the reply: this is message passing with client/server roles.",
    "RPC: a mobile app calls getBalance(account) which actually runs on the bank's server; stubs send and receive the messages.",
    "A cluster of 10 machines runs a web service; if one fails the others take over its load."
  ]);
  M("10.6", [
    "Two-factor authentication: password (what you know) plus an SMS code (what you have).",
    "Buffer overflow: a program copies a 100-character input into a 50-byte array, overwriting the return address, which an attacker may use to run code.",
    "A worm such as the Morris worm spread across the Internet by itself; a virus needs a user to run an infected file."
  ]);
})();
