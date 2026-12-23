// Definitions for Section B (topics 6-10). Format: "Term|definition"
(function () {
  function D(code, list) { window.DEFS[code] = list.map(function (x) { var i = x.indexOf("|"); return [x.slice(0, i), x.slice(i + 1)]; }); }

  D("6.1", [
    "Data type|A set of values together with the operations allowed on them (int, float, char).",
    "ADT|Abstract Data Type: a model of data plus its operations with the implementation hidden (stack, queue); a data structure is one way to implement it.",
    "Primitive type|A built-in basic type such as int, char or float.",
    "Derived type|A type built from other types, such as an array, structure or pointer."
  ]);
  D("6.2", [
    "Variable|A named memory location that holds a value that can change.",
    "Operator|A symbol that performs an operation on operands (+, *, &&, ==).",
    "Assignment|Storing a value in a variable (x = 5).",
    "Control structure|A construct that decides the order of execution: sequence, selection (if, switch) and iteration (for, while).",
    "Loop|A control structure that repeats statements while a condition holds."
  ]);
  D("6.3", [
    "Function (procedure)|A named block of code that does one task and can be called from other places.",
    "Parameter|A variable in the function definition that receives a value.",
    "Call by value|A parameter-passing method in which a copy of the argument is passed, so the original is unchanged.",
    "Call by reference|A parameter-passing method in which the address of the argument is passed, so the function can change the original.",
    "Recursion|A function that calls itself on a smaller version of the problem."
  ]);
  D("6.4", [
    "Class|A blueprint that defines the data and methods of a kind of object.",
    "Object|An instance of a class, with its own data.",
    "Encapsulation|Bundling data and methods together and hiding the data behind a public interface.",
    "Inheritance|A mechanism by which a new class acquires the data and methods of an existing class.",
    "Object composition|Building a class from objects of other classes (a 'has-a' relationship).",
    "Polymorphism|The ability of one interface to take many forms: the same call behaves differently depending on the object's type."
  ]);
  D("6.5", [
    "Design pattern|A proven, reusable solution to a common software design problem (Singleton, Observer, Factory).",
    "Framework|A reusable skeleton of code that calls your code and controls the program's flow.",
    "Singleton|A pattern that allows only one instance of a class.",
    "Observer|A pattern where many objects are notified automatically when one object changes."
  ]);

  D("7.1", [
    "Abstract data type|A mathematical model of data together with the operations allowed on it, defined without saying how it is stored; a data structure is one way to implement it (the stack ADT can use an array or a linked list).",
    "Time complexity|The number of basic steps an algorithm takes, written as a function T(n) of the input size n.",
    "Space complexity|The extra memory an algorithm needs, written as a function S(n) of the input size n.",
    "Big-O (O)|f(n) = O(g(n)) means f grows no faster than g: f(n) <= c.g(n) for large n, so g is an upper bound.",
    "Big-Omega (Omega)|f(n) = Omega(g(n)) means f grows at least as fast as g: f(n) >= c.g(n) for large n, so g is a lower bound.",
    "Theta|f(n) = Theta(g(n)) means f is both O(g) and Omega(g): it grows at the same rate as g (a tight bound).",
    "Best / average / worst case|The fewest, the average and the most steps an algorithm takes over inputs of size n; each case can be given its own O, Omega or Theta bound."
  ]);
  D("7.2", [
    "Array|A fixed-size block of same-type elements, accessed by index in O(1).",
    "Linked list|Nodes joined by pointers; easy insertion and deletion but no direct indexing.",
    "Stack|A LIFO structure: push and pop at the top only.",
    "Queue|A FIFO structure: insert at the rear, remove from the front.",
    "Circular queue|A queue whose rear wraps around to the start of the array to reuse space."
  ]);
  D("7.3", [
    "Tree|A hierarchical structure of nodes with one root and no cycles.",
    "Binary tree|A tree where each node has at most two children.",
    "Binary search tree|A binary tree where left < node < right, so in-order traversal is sorted.",
    "AVL tree|A self-balancing BST in which the height difference of the two subtrees of any node is at most 1.",
    "2-3 tree|A balanced search tree whose nodes have 2 or 3 children and all leaves are at the same depth.",
    "Red-black tree|A balanced BST that colours nodes red or black to keep height O(log n).",
    "Splay tree|A BST that moves each accessed node to the root, so frequently used items stay near the top."
  ]);
  D("7.4", [
    "Greedy method|An algorithm design method that always picks the best local choice, hoping it gives a global optimum (Prim, Kruskal, Huffman).",
    "Divide and conquer|An algorithm design method that splits a problem into smaller parts, solves each and combines the answers (merge sort).",
    "Dynamic programming|An algorithm design method that solves overlapping subproblems once and stores the answers (knapsack, LCS).",
    "Backtracking|An algorithm design method that builds a solution step by step and undoes a step when it leads to a dead end (N-queens).",
    "Branch and bound|An algorithm design method that explores a search tree but prunes branches that cannot beat the best solution found."
  ]);
  D("7.5", [
    "Hashing|Computing an array index directly from a key with a hash function for O(1) average search.",
    "Hash function|A function that maps a key to a table index.",
    "Collision|Two different keys mapping to the same index.",
    "Chaining|A collision-resolution method that keeps a linked list at each index.",
    "Open addressing|A collision-resolution method that probes for another empty slot in the table."
  ]);
  D("7.6", [
    "Graph|A set of vertices connected by edges.",
    "Digraph|A graph whose edges have a direction.",
    "BFS|Breadth-first search: a graph traversal that visits nodes level by level using a queue.",
    "DFS|Depth-first search: a graph traversal that goes as deep as possible, then backtracks, using a stack or recursion.",
    "Spanning tree|A subgraph that connects all vertices with no cycle.",
    "Shortest path|The route of least total weight between two vertices (Dijkstra)."
  ]);
  D("7.7", [
    "Sorting|Arranging items in a defined order, such as ascending.",
    "Bubble / insertion / selection sort|Simple O(n^2) sorts based on swapping neighbours, inserting into place, or picking the minimum.",
    "Merge sort|A sorting algorithm that divides the list, sorts the halves and merges them: O(n log n) always, and stable.",
    "Quick sort|A sorting algorithm that partitions around a pivot and sorts each side: O(n log n) average, O(n^2) worst.",
    "Heap sort|A sorting algorithm that builds a heap and repeatedly removes the maximum: O(n log n), in place.",
    "Stable sort|A sort that keeps equal items in their original order."
  ]);

  D("8.1", [
    "Software process|The set of activities used to build software.",
    "Waterfall model|A software process model made of a linear sequence of phases, each finished before the next begins.",
    "Prototype model|A software process model in which a quick working sample is built to clarify requirements and then refined.",
    "Spiral model|A software process model made of repeated cycles of planning, risk analysis, building and evaluation.",
    "Risk-driven approach|An approach in which the next step is chosen according to the biggest project risk."
  ]);
  D("8.2", [
    "Project management|Planning, organising, tracking and controlling a project to meet time, cost and quality goals.",
    "COCOMO|A model that estimates effort from the size of the code (KLOC).",
    "Function point|A size measure based on the functions the software gives the user.",
    "Gantt chart|A bar chart that shows tasks against time.",
    "PERT / CPM|Network techniques that find the critical path, the longest chain of tasks that sets the project length."
  ]);
  D("8.3", [
    "Requirement|A statement of what the system must do or the quality it must have.",
    "Functional requirement|What the system should do (features).",
    "Non-functional requirement|How well it should do it (speed, security, usability).",
    "SRS|Software Requirements Specification: the document that records all requirements.",
    "Requirements elicitation|Gathering requirements from users by interviews, surveys and observation."
  ]);
  D("8.4", [
    "Software design|Planning the structure of the system before coding.",
    "Cohesion|How closely the parts inside one module belong together (aim high).",
    "Coupling|How much modules depend on each other (aim low).",
    "DFD|Data Flow Diagram: shows how data moves between processes, stores and external entities.",
    "UML|Unified Modeling Language: a standard set of diagrams for modelling software."
  ]);
  D("8.5", [
    "Coding standard|Agreed rules for naming, layout and structure of code.",
    "Modularity|Dividing a program into independent modules.",
    "Static analysis|Examining code without running it to find defects.",
    "Black-box testing|Testing against inputs and outputs without looking at the code.",
    "White-box testing|Testing using knowledge of the code's internal paths.",
    "Fault tolerance|The ability of a system to keep working despite faults."
  ]);
  D("8.6", [
    "Software maintenance|Modifying software after delivery.",
    "Corrective maintenance|Fixing bugs found after release.",
    "Adaptive maintenance|Changing software to work in a new environment.",
    "Perfective maintenance|Adding or improving features.",
    "Preventive maintenance|Restructuring code to prevent future problems."
  ]);
  D("8.7", [
    "Formal methods|Mathematical techniques for specifying and proving software correct.",
    "CASE|Computer-Aided Software Engineering: tools that automate software development tasks.",
    "ISO 9001|An international standard for quality management systems.",
    "SEI-CMM|Capability Maturity Model: five levels rating how mature an organisation's software process is."
  ]);

  D("9.1", [
    "Database|An organised collection of related data.",
    "Relational model|Data stored in tables (relations) made of rows (tuples) and columns (attributes).",
    "ER model|Entity-Relationship model: describes data as entities, attributes and relationships.",
    "SQL|Structured Query Language: the standard language to define, query and update relational data.",
    "Functional dependency|X -> Y means each value of X determines exactly one value of Y.",
    "Normalization|Organising tables to remove redundancy and update anomalies.",
    "File structure|How records are stored on disk (heap, sorted, hashed, indexed)."
  ]);
  D("9.2", [
    "Transaction|A logical unit of work that must be done completely or not at all.",
    "ACID|Atomicity, Consistency, Isolation, Durability: the four transaction properties.",
    "Concurrency control|Managing simultaneous transactions so they do not interfere.",
    "Serializability|The property of a concurrent schedule that its result equals that of some serial schedule, which makes it correct.",
    "Two-phase locking|A protocol where a transaction first acquires locks (growing) and then only releases them (shrinking)."
  ]);
  D("9.3", [
    "Crash recovery|Restoring the database to a consistent state after a failure.",
    "Log (journal)|A record of every change, kept so it can be redone or undone.",
    "Write-ahead logging|A rule that the log record must reach disk before the changed data does.",
    "Checkpoint|A point at which the system saves its state so recovery need not start from the beginning.",
    "Undo / redo|The two recovery operations: undo reverses uncommitted changes, and redo reapplies committed ones."
  ]);
  D("9.4", [
    "Query processing|The steps from an SQL query to its result: parse, optimise, execute.",
    "Query optimization|Choosing the cheapest execution plan for a query.",
    "Relational algebra|A set of operators (select, project, join) that queries are translated into.",
    "Join|Combining rows of two tables that satisfy a condition.",
    "Cost estimation|Predicting disk I/O and CPU use of a plan."
  ]);
  D("9.5", [
    "Index|A data structure that finds rows quickly without scanning the whole table.",
    "Hash-based index|An index that uses a hash function on the key; very fast for equality search only.",
    "Tree-based index (B+ tree)|An index built as a balanced tree (B+ tree) that supports equality, range and sorted access.",
    "Primary index|An index on the field by which the file is sorted.",
    "Clustered / secondary index|Clustered keeps rows in index order; a secondary index is an extra index on another field."
  ]);
  D("9.6", [
    "Distributed database|A database stored on several computers at different sites but seen as one.",
    "Fragmentation|Splitting a table into parts stored at different sites.",
    "Replication|Keeping copies of the same data at several sites.",
    "Two-phase commit|A protocol (prepare, then commit) that makes all sites commit or all abort.",
    "Object-oriented database|A database that stores data as objects with classes and inheritance."
  ]);
  D("9.7", [
    "Data warehouse|A large, subject-oriented store of historical data from many sources for analysis.",
    "OLAP|Online Analytical Processing: fast multidimensional analysis such as roll-up and drill-down.",
    "Data mining|Discovering useful patterns in large data sets.",
    "Association rule|A pattern like 'people who buy bread also buy butter'.",
    "ETL|Extract, Transform, Load: the process that fills a data warehouse."
  ]);
  D("9.8", [
    "Database security|Protecting data from unauthorised access, change and loss.",
    "Authentication|Proving who the user is.",
    "Authorization|Deciding what an authenticated user may do (GRANT, REVOKE).",
    "SQL injection|An attack that inserts malicious SQL through user input.",
    "Encryption|Scrambling data so only holders of the key can read it."
  ]);

  D("10.1", [
    "Process|A program in execution, with its own address space.",
    "Thread|A lightweight unit of execution inside a process that shares its memory.",
    "SMP|Symmetric Multiprocessing: several identical CPUs share one memory and one OS.",
    "Microkernel|An OS design that keeps only the minimum in the kernel and runs other services in user space.",
    "Concurrency|Several activities making progress during overlapping time.",
    "Mutual exclusion|The requirement that only one process may be in its critical section at a time.",
    "Semaphore|An integer variable used with wait and signal to control access to shared resources.",
    "Deadlock|A set of processes each waiting for a resource held by another, so none can proceed."
  ]);
  D("10.2", [
    "Scheduling|Deciding which ready process gets the CPU next.",
    "FCFS|First Come First Served: a scheduling algorithm in which processes run in order of arrival.",
    "SJF|Shortest Job First: a scheduling algorithm that runs the process with the shortest next CPU burst.",
    "Round robin|A scheduling algorithm in which each process gets a fixed time quantum in turn.",
    "Priority scheduling|A scheduling algorithm in which the process with the highest priority runs first.",
    "Turnaround / waiting time|Turnaround is completion minus arrival; waiting is time spent in the ready queue."
  ]);
  D("10.3", [
    "Memory management|The OS task of allocating and protecting memory among processes.",
    "Paging|A memory-management scheme in which memory is split into fixed-size pages and frames, avoiding external fragmentation.",
    "Segmentation|A memory-management scheme in which memory is split into variable-size logical segments (code, data, stack).",
    "Virtual memory|A technique that lets programs larger than RAM run by keeping only the needed pages in memory.",
    "Page fault|An access to a page that is not in memory, which the OS must load from disk.",
    "Page replacement|Choosing which page to remove when memory is full (FIFO, LRU, optimal)."
  ]);
  D("10.4", [
    "I/O device|Hardware that moves data in or out of the computer.",
    "Device driver|The OS software that controls one kind of device.",
    "Disk scheduling|Ordering disk requests to reduce head movement (FCFS, SSTF, SCAN, C-SCAN).",
    "File|A named collection of related data stored on disk.",
    "Directory|A structure that lists files and where they are.",
    "File system implementation|How files are stored on disk: allocation (contiguous, linked, indexed) and free-space tracking."
  ]);
  D("10.5", [
    "Message passing|Processes communicate by sending and receiving messages instead of sharing memory.",
    "RPC|Remote Procedure Call: calling a procedure on another machine as if it were local.",
    "Client/server|A model where clients request services and servers provide them.",
    "Cluster|Linked computers working together as one system.",
    "Distributed OS|An OS that manages many computers and presents them as one."
  ]);
  D("10.6", [
    "Authentication|Verifying the identity of a user (password, token, biometric).",
    "Authorization|Granting or denying a user access to a resource.",
    "Buffer overflow|A flaw in which writing past the end of a buffer overwrites other memory and can make the computer run attacker code.",
    "Virus / worm / Trojan|Virus attaches to files, a worm spreads by itself over a network, a Trojan hides inside apparently useful software.",
    "Trusted system|A system that can be relied on to enforce its security policy (the reference monitor)."
  ]);
})();
