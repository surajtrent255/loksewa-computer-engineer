// "Explain in simple words" text for Section B (topics 6-10). Format: "Term|explanation".
(function () {
  function E(code, list) { window.EXPL[code] = list.map(function (x) { var i = x.indexOf("|"); return [x.slice(0, i), x.slice(i + 1)]; }); }

  E("6.1", [
    "Data type|Tells the computer what kind of value a variable holds and what you may do with it. An int holds whole numbers and can be added; a char holds a letter.",
    "ADT|Think of a TV remote: you know the buttons (operations) but not the circuits inside. An ADT lists the operations (push, pop) and hides how they work. A data structure is one way to build it.",
    "Primitive type|The basic types built into the language: int, float, char and so on.",
    "Derived type|Types made by combining others: arrays, structures, pointers."
  ]);
  E("6.2", [
    "Variable|A named box in memory that holds a value. You can put a new value in later.",
    "Operator|A symbol that tells the computer to do something with values: + adds, == compares, && means 'and'.",
    "Assignment|Putting a value into a variable: x = 5 means 'store 5 in x'. The right side is worked out first.",
    "Control structure|Decides which line runs next. Sequence runs lines in order, selection (if/switch) chooses a path and iteration (loops) repeats.",
    "Loop|Repeats a block of code while a condition is true, so you do not write the same lines many times."
  ]);
  E("6.3", [
    "Function (procedure)|A named mini-program for one job, such as calculating a square root. You write it once and call it whenever needed, which keeps programs short and tidy.",
    "Parameter|The 'slot' in a function that receives the input. The value you actually give when calling is the argument.",
    "Call by value|The function gets a photocopy of the value, so changes inside do not affect the original.",
    "Call by reference|The function gets the address of the original, so it can change the original value (used in swap).",
    "Recursion|A function that solves a problem by calling itself on a smaller piece, such as factorial(n) = n x factorial(n-1), until a simple base case is reached."
  ]);
  E("6.4", [
    "Class|A blueprint, like a house plan. It says what data and actions every object of that kind will have.",
    "Object|An actual thing built from the blueprint, such as one particular car with its own colour and speed.",
    "Encapsulation|Data and the functions that use it are packed together, and the data is hidden (private) so outsiders can only use it through safe methods, like a capsule.",
    "Inheritance|A new class gets everything of an existing class and adds or changes some. A Dog class inherits from Animal, so you do not rewrite the common parts.",
    "Object composition|Building a big object out of smaller ones: a Car 'has an' Engine. It is a 'has-a' relation, while inheritance is 'is-a'.",
    "Polymorphism|One name, many behaviours. Calling speak() on a Dog gives 'bark' and on a Cat gives 'meow', and the right one runs automatically."
  ]);
  E("6.5", [
    "Design pattern|A tried and tested recipe for a design problem that keeps appearing, with a name so programmers can talk about it quickly.",
    "Framework|A ready-made skeleton of a program. You fill in your own parts and the framework calls them at the right time (Spring, Django). A library, in contrast, is called by you.",
    "Singleton|Guarantees only one object of a class exists, such as a single database connection or logger.",
    "Observer|When one object changes, everything that has subscribed to it is told automatically, as when followers get a notification."
  ]);

  E("7.1", [
    "Abstract data type|Think of a stack of plates: you only know you can put a plate on top and take one from the top. How plates are really stored does not matter. An ADT describes only the operations; the actual storage (array or list) is a data structure.",
    "Time complexity|Counts how the number of steps grows as the input gets bigger, not seconds on one computer. Finding a name by checking every entry in a list of n names takes about n steps.",
    "Space complexity|The same idea for memory: how much extra space the algorithm needs as the input grows.",
    "Big-O (O)|The ceiling: 'it will not be worse than this'. If an algorithm is O(n^2), then for large inputs it grows no faster than n^2.",
    "Big-Omega (Omega)|The floor: 'it will not be better than this'. It is a lower bound on the growth.",
    "Theta|Ceiling and floor are the same, so the growth rate is pinned down exactly. Theta(n) means it grows like n, no more and no less.",
    "Best / average / worst case|For searching a list, the best case is finding it at the first position, the worst is at the end or not present, and the average is somewhere in between. Worst case is quoted most because it is a guarantee."
  ]);
  E("7.2", [
    "Linear data structure|Items are arranged one after another in a line, each with one before and one after (except the ends): array, linked list, stack, queue.",
    "Array|A row of equal-size slots in memory. You can jump to any slot directly by its index, but inserting in the middle means shifting items.",
    "Linked list|Each item (node) holds data and a pointer to the next. Inserting or deleting is easy (change pointers), but to reach the 5th item you must walk from the start.",
    "Stack|Last in, first out, like a pile of plates. Push adds on top and pop removes from the top. Used for undo, function calls and bracket checking.",
    "Queue|First in, first out, like a ticket line. Items join at the rear and leave from the front. Used in printing and scheduling.",
    "Circular queue|The rear wraps round to the start of the array when it reaches the end, so freed space at the front is reused."
  ]);
  E("7.3", [
    "Tree|A hierarchy like a family tree or folder structure: one root at the top, and each node has children below it, with no loops.",
    "Binary tree|A tree in which each node has at most two children (left and right).",
    "Binary search tree|A binary tree arranged so that everything on the left is smaller and everything on the right is larger, so searching is like binary search: each step discards half.",
    "AVL tree|A BST that fixes itself with rotations whenever the left and right heights of any node differ by more than 1, so search stays O(log n).",
    "2-3 tree|A search tree whose nodes hold 1 or 2 keys (so 2 or 3 children) and in which all leaves are at the same level, so it stays perfectly balanced.",
    "Red-black tree|A BST in which each node is coloured red or black and some colour rules are kept. The rules guarantee the tree is never badly lopsided.",
    "Splay tree|After each access the used node is moved to the root by rotations, so frequently used items are found quickly."
  ]);
  E("7.4", [
    "Algorithm|A clear list of steps that solves a problem and ends, like a recipe. It must be correct and finish.",
    "Greedy method|At each step pick the choice that looks best right now and never go back. It works for problems like minimum spanning tree and Huffman coding.",
    "Divide and conquer|Break the problem into smaller copies of itself, solve each and combine the answers. Merge sort and binary search work this way.",
    "Dynamic programming|When the same sub-problems appear again and again, solve each once and save the answer in a table instead of recomputing. Examples: Fibonacci, knapsack.",
    "Backtracking|Try a choice, go forward, and if it gets stuck, undo the last choice and try another, like finding the way out of a maze.",
    "Branch and bound|Like backtracking for optimisation: estimate the best possible result of a branch and drop it if it cannot beat the best answer already found."
  ]);
  E("7.5", [
    "Hashing|Instead of searching, calculate where the item should be stored from the key itself, so lookup takes about one step on average.",
    "Hash function|The formula that turns a key into a table position (often the remainder of the key divided by the table size). A good one spreads keys evenly.",
    "Collision|Two different keys give the same position, like two guests assigned the same seat.",
    "Chaining|Each table position holds a linked list, so all keys that collide are simply kept in that list.",
    "Open addressing|If the position is taken, look for another free position in the table itself by a rule (linear probing: try the next slot)."
  ]);
  E("7.6", [
    "Graph|Dots (vertices) joined by lines (edges). It models networks such as cities and roads or friends on social media.",
    "Digraph|A graph whose edges are one-way arrows, like one-way streets or 'follows' on social media.",
    "BFS|Explores all neighbours first, then their neighbours, level by level using a queue. It finds the fewest-edge path.",
    "DFS|Goes as far as possible down one path, then backs up and tries another, using a stack or recursion.",
    "Spanning tree|A set of edges that connects all vertices without any loop. The minimum spanning tree has the least total weight (Prim, Kruskal).",
    "Shortest path|The route between two vertices with the smallest total weight, found by Dijkstra's algorithm."
  ]);
  E("7.7", [
    "Sorting|Putting items in order, such as numbers ascending. It makes searching faster.",
    "Bubble / insertion / selection sort|Simple methods that take about n x n steps: bubble swaps neighbours repeatedly, insertion inserts each item into the sorted part, selection picks the smallest each time.",
    "Merge sort|Split the list in half, sort each half and merge them. It is always O(n log n) and stable but needs extra space.",
    "Quick sort|Choose a pivot, put smaller items on its left and larger on its right, and repeat on each side. It is very fast on average but O(n^2) in the worst case.",
    "Heap sort|Build a heap (largest item on top), take the top off again and again. It is O(n log n) and sorts in place.",
    "Stable sort|Items with equal keys stay in their original order after sorting."
  ]);

  E("8.1", [
    "Software process|The set of steps a team follows to build software: understand, design, code, test, deliver and maintain.",
    "Waterfall model|Phases follow each other like a waterfall: requirements, design, coding, testing, maintenance, with no going back. It suits well-understood projects.",
    "Prototype model|Build a quick rough version for the user to try, collect feedback and then build the real thing. It helps when requirements are unclear.",
    "Spiral model|Development goes round and round; each loop includes planning, risk analysis, building and review. It suits big, risky projects.",
    "Risk-driven approach|Look first at what is most likely to go wrong and tackle that before anything else."
  ]);
  E("8.2", [
    "Project management|Making sure the project is finished on time, within the budget and to the right quality, by planning, scheduling, tracking and fixing problems.",
    "COCOMO|A formula that predicts effort (person-months) from the estimated size in thousands of lines of code, Effort = a x (KLOC)^b.",
    "Function point|Measures software size by the features users see (inputs, outputs, files) rather than by lines of code.",
    "Gantt chart|A bar chart with tasks down the side and time across the top, showing when each task starts and ends.",
    "PERT / CPM|Network diagrams of task dependencies. The longest path (critical path) decides the minimum project time, so those tasks must not be delayed."
  ]);
  E("8.3", [
    "Requirement|A statement of what the customer needs the system to do or be.",
    "Functional requirement|A specific function: 'the system shall let a user reset a password'.",
    "Non-functional requirement|A quality of the system: 'pages must load in 2 seconds', 'data must be encrypted'.",
    "SRS|The agreed document listing all requirements clearly, so developers, testers and the customer all work from the same list.",
    "Requirements elicitation|The activity of finding out what users need, through interviews, questionnaires, observation and prototypes."
  ]);
  E("8.4", [
    "Software design|Planning how the software will be built (modules, data, interfaces) before writing code, like an architect's drawing before building a house.",
    "Cohesion|How strongly the things inside one module belong together. High cohesion (one clear job) is good.",
    "Coupling|How much one module depends on others. Low coupling is good because a change in one module does not break the others.",
    "DFD|A diagram showing how data flows: from external entities into processes, stores and out again. It does not show the order or control.",
    "UML|A standard set of diagrams (use case, class, sequence and so on) for describing software, so everyone reads the same notation."
  ]);
  E("8.5", [
    "Implementation|Turning the design into real, working code.",
    "Coding standard|Team rules for naming, indentation and comments so everyone's code looks alike and is easy to read.",
    "Modularity|Splitting the program into small independent parts that can be written, tested and changed separately.",
    "Static analysis|Checking the code with tools or by reading, without running it, to find mistakes early.",
    "Testing|Running the software with inputs to find defects before delivery.",
    "Black-box testing|Test as a user: give inputs and check outputs without looking at the code.",
    "White-box testing|Test with knowledge of the code, making sure every path, branch and statement is exercised.",
    "Fault tolerance|The system keeps working, perhaps in a reduced way, even when a part fails, using backups and redundancy."
  ]);
  E("8.6", [
    "Software maintenance|Software needs work after it is delivered: bugs to fix, new environments and new demands. Maintenance often costs more than the original development.",
    "Corrective maintenance|Fixing faults found after release.",
    "Adaptive maintenance|Changing the software so it keeps working in a new environment, such as a new operating system or law.",
    "Perfective maintenance|Adding features or improving performance at the user's request.",
    "Preventive maintenance|Cleaning up the code so future problems and changes are easier."
  ]);
  E("8.7", [
    "Formal methods|Using mathematics to state what the software must do and to prove that it does, for safety-critical systems.",
    "CASE|Software tools that help build software, such as diagram editors, code generators and test tools.",
    "ISO 9001|An international standard for quality systems. A company that follows it shows that it has documented, controlled processes.",
    "SEI-CMM|Rates a company's software process on five levels from 1 (chaotic) to 5 (continuously improving)."
  ]);

  E("9.1", [
    "Database|A neatly organised collection of related data that many users and programs can share, such as a college's student records.",
    "Relational model|Data is kept in tables. Each row is a record and each column is a property. Tables are linked through common values (keys).",
    "ER model|A diagram-based way to plan a database: entities (things), attributes (their properties) and relationships between them.",
    "SQL|The standard language to ask questions of a relational database (SELECT), add data (INSERT), change it (UPDATE) and delete it (DELETE).",
    "Functional dependency|X -> Y means that if you know X you can find exactly one Y. It describes which attribute determines another.",
    "Normalization|Splitting tables step by step (1NF, 2NF, 3NF, BCNF) to remove repeated data and the errors it causes.",
    "File structure|How records are physically laid out on disk, which decides how fast they can be found: heap (unordered), sorted, hashed or indexed."
  ]);
  E("9.2", [
    "Transaction|A group of steps that must be treated as one unit, such as transferring money: debit one account and credit the other. Either both happen or neither.",
    "ACID|The four promises of a transaction: Atomic (all or nothing), Consistent (rules stay true), Isolated (not disturbed by others), Durable (permanent once committed).",
    "Concurrency control|Many users work at the same time, and this makes sure their transactions do not spoil each other's data.",
    "Serializability|A mixed-up (concurrent) schedule is acceptable if its result is the same as running the transactions one after another.",
    "Two-phase locking|Lock everything you need first (growing phase), then only release locks (shrinking phase). It guarantees serializable schedules."
  ]);
  E("9.3", [
    "Crash recovery|After a power failure or crash the database must come back to a correct state, with committed work kept and unfinished work removed.",
    "Log (journal)|A diary of every change made, written before the change. After a crash it is read to redo or undo changes.",
    "Write-ahead logging|The rule that the log entry must be saved to disk before the data it describes is changed. It makes recovery possible.",
    "Checkpoint|A saved snapshot point. After a crash recovery need only look at the log after the last checkpoint.",
    "Undo / redo|Undo cancels the changes of transactions that did not finish; redo repeats the changes of transactions that finished but were not yet written."
  ]);
  E("9.4", [
    "Query processing|The steps from SQL to answer: check it, convert it to relational algebra, choose a plan and run it.",
    "Query optimization|There are many ways to run the same query. The optimizer estimates the cost of each plan and picks the cheapest, for example by doing selections before joins.",
    "Relational algebra|A set of operations on tables (select, project, join, union) that SQL is turned into.",
    "Join|Combines rows from two tables where a condition is met, such as matching student ID in both tables.",
    "Cost estimation|Predicting the disk reads and CPU work of a plan, using statistics about table sizes."
  ]);
  E("9.5", [
    "Index|Like the index of a book: instead of scanning every page, you look up the key and go straight to the right place.",
    "Hash-based index|Applies a hash function to the key to find the bucket directly. Very fast for exact matches, no use for ranges.",
    "Tree-based index (B+ tree)|A balanced tree with the keys sorted in the leaves. It handles exact, range and ordered searches with few disk reads.",
    "Primary index|An index built on the field that the file is sorted by.",
    "Clustered / secondary index|In a clustered index the table rows are stored in index order; a secondary index is an extra index on some other field."
  ]);
  E("9.6", [
    "Distributed database|The data is spread over computers in different places, yet users see one database. It gives local speed and survives the loss of a site.",
    "Fragmentation|Cutting a table into pieces (by rows or by columns) and keeping each piece where it is used most.",
    "Replication|Keeping copies of the same data in several places, for speed and for safety, but the copies must be kept consistent.",
    "Two-phase commit|The coordinator first asks all sites 'can you commit?'; only if all say yes does it tell them to commit, otherwise all abort.",
    "Object-oriented database|Stores data as objects with their methods, as in OOP, which suits complex data such as CAD and multimedia."
  ]);
  E("9.7", [
    "Data warehouse|A big, separate store of historical data collected from many systems, organised for analysis and reports rather than for daily transactions.",
    "OLAP|Fast analysis of data viewed as a multidimensional cube, with roll-up (summarise) and drill-down (see details).",
    "Data mining|Using algorithms to discover hidden, useful patterns in big data, such as which customers are likely to leave.",
    "Association rule|A pattern of the form 'if A then B', such as customers who buy bread often also buy butter.",
    "ETL|Extract data from sources, Transform it into a common format and Load it into the warehouse."
  ]);
  E("9.8", [
    "Database security|Keeping the data safe from people who should not see or change it, and from loss.",
    "Authentication|Proving who you are, by password, fingerprint or token.",
    "Authorization|After you are identified, deciding what you are allowed to do. SQL uses GRANT and REVOKE.",
    "SQL injection|An attacker types SQL code into a form field so the database runs it. Using parameterised queries prevents it.",
    "Encryption|Scrambling data so that a thief who steals it cannot read it without the key."
  ]);

  E("10.1", [
    "Process|A program that is running, with its own memory, registers and state. One program can have many processes.",
    "Thread|A lightweight path of execution inside a process. Threads of the same process share its memory, so they are cheaper to create and switch.",
    "SMP|A computer with several identical processors, all sharing the same memory and run by one OS, so any processor can run any task.",
    "Microkernel|The kernel is kept tiny (scheduling, memory, messages) and other services run as ordinary programs. It is more reliable but a bit slower.",
    "Concurrency|Many tasks are in progress during the same period, either by taking turns on one CPU or by running on several.",
    "Mutual exclusion|Only one process at a time may use a shared resource (the critical section), like one person in a phone booth.",
    "Semaphore|A counter with two atomic operations, wait (decrease, block if 0) and signal (increase). It controls access to shared resources.",
    "Deadlock|Process A holds resource 1 and waits for 2, process B holds 2 and waits for 1, so neither can ever move. It needs mutual exclusion, hold and wait, no pre-emption and circular wait."
  ]);
  E("10.2", [
    "Scheduling|When several processes are ready, the OS must decide which one gets the CPU next. The aim is good throughput and quick response.",
    "FCFS|Serve in order of arrival, like a queue at a counter. Simple, but a long job at the front delays everyone.",
    "SJF|Choose the process with the shortest CPU time next. It gives the smallest average waiting time but long jobs may starve.",
    "Round robin|Each process gets a short time slice (quantum) in turn, so everyone gets a fair share. It is used in time-sharing systems.",
    "Priority scheduling|The highest-priority process runs first. Low-priority ones may starve unless their priority rises with waiting (aging).",
    "Turnaround / waiting time|Turnaround is the total time from arrival to completion; waiting time is the time spent in the ready queue (turnaround minus burst)."
  ]);
  E("10.3", [
    "Memory management|The OS decides which process gets which part of memory, keeps them from interfering and reuses memory when they finish.",
    "Paging|Memory is cut into equal blocks: frames in RAM and pages in the program. Any page can go in any frame, which removes external fragmentation.",
    "Segmentation|Memory is divided by meaning (code, data, stack), and the segments have different sizes.",
    "Virtual memory|The OS keeps only the needed pages in RAM and the rest on disk, so programs larger than RAM can run.",
    "Page fault|The program touches a page not in RAM. The OS fetches it from disk, which is slow, so too many faults slow the system badly.",
    "Page replacement|When RAM is full, a page must be thrown out to make room. FIFO removes the oldest, LRU removes the least recently used, and Optimal removes the one not needed for longest."
  ]);
  E("10.4", [
    "I/O device|Anything that sends data to or receives data from the computer: keyboard, printer, disk, network card.",
    "Device driver|A small program that knows the details of a particular device and gives the OS a uniform way to use it.",
    "Disk scheduling|Requests to different tracks are reordered to reduce the time the disk head spends moving. SSTF goes to the nearest request and SCAN sweeps like a lift.",
    "File|A named collection of related information kept on disk, such as a document or program.",
    "Directory|Like a folder: it records the names of files and where each is stored.",
    "File system implementation|How files are stored in disk blocks: contiguous, linked or indexed allocation, together with a record of which blocks are free."
  ]);
  E("10.5", [
    "Message passing|Processes on different machines cannot share memory, so they communicate by sending messages with send() and receive().",
    "RPC|A client calls a function that really runs on another computer, but the code looks like an ordinary call. Stubs hide the sending of messages.",
    "Client/server|The server provides a service (files, web pages) and many clients ask for it.",
    "Cluster|Several computers working as a team to provide more power or higher availability.",
    "Distributed OS|One operating system that runs on many computers and makes them look like one machine to the user."
  ]);
  E("10.6", [
    "Authentication|Checking that users are who they claim to be: something you know (password), have (card) or are (fingerprint).",
    "Authorization|Deciding which resources an authenticated user may use and how (read, write, execute).",
    "Buffer overflow|A program writes more data into a fixed-size space than it can hold and overwrites nearby memory, which an attacker can use to run their own code.",
    "Virus / worm / Trojan|A virus attaches itself to other files and spreads when they are run; a worm spreads by itself across networks; a Trojan pretends to be a useful program but does harm.",
    "System flaw|A weakness in the design or code of a system that an attacker can exploit.",
    "Trusted system|A system whose security mechanisms (such as a reference monitor) are strong enough to be relied on to enforce the security rules."
  ]);
})();
