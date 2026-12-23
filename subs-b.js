/* Section B: topics 6-10. */
(function () {
  var S = window.addSub;

  /* ---------- 6. Structured and OO programming ---------- */
  S("6.1", "Data types, ADT",
    "An ADT is a vending machine: you know the buttons (operations), not the machinery inside.",
    [
      "A data type is a set of values plus operations: primitive (int, float, char), derived (array, pointer) and user-defined (struct, enum).",
      "An ADT defines data and operations while hiding the representation (stack, queue, list, set).",
      "The interface (what it does) is separated from the implementation (how), so the implementation can change freely.",
      "Example: Stack ADT has push, pop, peek, isEmpty; Queue ADT has enqueue and dequeue.",
      "Type checking is static (compile time) or dynamic (run time)."
    ]);
  S("6.2", "Operators, variables, assignments, control structures",
    "Every program is built from three blocks: sequence, selection, loop.",
    [
      "Operator groups: arithmetic, relational, logical, bitwise, assignment, ternary; precedence and associativity set the evaluation order.",
      "A variable has name, type, value, scope and lifetime; C storage classes are auto, static, register and extern.",
      "Assignment copies a value; beware = (assign) versus == (compare); compound forms such as += shorten code.",
      "Selection: if-else and switch; iteration: for, while, do-while (do-while runs at least once); break and continue alter loops.",
      "Structured programming avoids goto and uses only these control structures."
    ]);
  S("6.3", "Procedure / function",
    "A function is a recipe card: give ingredients (arguments), get a dish (return value).",
    [
      "A function has a declaration (prototype), a definition and calls; it gives reuse and modularity.",
      "Pass by value sends a copy (original safe); pass by reference or pointer lets the function change the original.",
      "Recursion: a function calls itself; it needs a base case and uses the call stack.",
      "Local variables live on the stack; a static local keeps its value between calls.",
      "C++ adds function overloading, default arguments and inline functions."
    ]);
  S("6.4", "Class definitions, encapsulation, inheritance, object composition, polymorphism",
    "A-PIE: Abstraction, Polymorphism, Inheritance, Encapsulation.",
    [
      "A class is a blueprint and an object is an instance; constructors initialise objects and destructors clean up.",
      "Encapsulation: keep data private and expose public methods (access specifiers private, protected, public).",
      "Inheritance models 'is-a' (single, multilevel, multiple, hierarchical); composition models 'has-a' by placing objects inside objects.",
      "Compile-time polymorphism is overloading; run-time polymorphism is overriding via virtual functions (late binding).",
      "Abstract class has a pure virtual function and cannot be instantiated; also static members and friend functions."
    ]);
  S("6.5", "Pattern and framework",
    "A pattern is a proven recipe; a framework is a ready kitchen that calls you ('don't call us, we'll call you').",
    [
      "A design pattern is a reusable solution to a common design problem in a given context.",
      "Creational patterns: Singleton (one instance), Factory, Builder, Prototype.",
      "Structural patterns: Adapter, Decorator, Facade, Proxy, Composite.",
      "Behavioural patterns: Observer, Strategy, Iterator, Command, State.",
      "A framework is a reusable semi-complete application skeleton with inversion of control (Spring, .NET); a library is called by you, a framework calls you."
    ]);

  /* ---------- 7. Data structures ---------- */
  S("7.1", "General concepts: ADT, time and space analysis, Big-O and Theta, best/average/worst",
    "Big-O is the ceiling (at most), Omega is the floor (at least), Theta is both (tight).",
    [
      "Efficiency is measured as time and space as functions of input size n.",
      "Growth order: 1 < log n < n < n log n < n^2 < n^3 < 2^n < n!.",
      "Big-O is an upper bound, Omega a lower bound, Theta a tight bound; drop constants and lower-order terms.",
      "Best, average and worst case; linear search is O(1), O(n), O(n).",
      "Recurrences are solved by substitution or the master theorem (merge sort: T(n) = 2T(n/2) + n gives O(n log n))."
    ]);
  S("7.2", "Linear data structures",
    "Stack = pile of plates (LIFO); queue = ticket line (FIFO).",
    [
      "Array: O(1) access, O(n) insert or delete in the middle, fixed size.",
      "Linked list (singly, doubly, circular): O(1) insert/delete at a known node, O(n) search, dynamic size.",
      "Stack: push/pop at the top; used for recursion, undo, expression evaluation, infix to postfix and bracket matching.",
      "Queue: enqueue at rear, dequeue at front; variants are circular queue, deque and priority queue.",
      "Queues drive BFS and scheduling; stacks drive DFS and function calls."
    ]);
  S("7.3", "Trees: binary, BST, balancing, AVL, 2-3, red-black, splay",
    "Traversal letter N shows where the Node goes: Pre = N first, In = N in the middle, Post = N last.",
    [
      "Binary tree: at most 2^l nodes at level l and 2^(h+1) - 1 nodes in height h; traversals NLR, LNR, LRN and level-order.",
      "BST: left < root < right; inorder traversal gives sorted order; operations cost O(h), worst O(n) when skewed.",
      "AVL tree: balance factor in {-1, 0, 1}; rotations LL, RR, LR, RL keep height O(log n).",
      "Red-black tree: root black, red node has black children, equal black height on every path; 2-3 tree: nodes with 2 or 3 children and all leaves at the same depth.",
      "Splay tree moves each accessed node to the root, giving amortised O(log n)."
    ]);
  S("7.4", "Algorithm design techniques",
    "Greedy takes the best bite now; divide and conquer splits, solves, merges; DP remembers sub-answers.",
    [
      "Greedy: take the best local choice (Prim, Kruskal, Dijkstra, Huffman, fractional knapsack).",
      "Divide and conquer: merge sort, quick sort, binary search; a priority queue (heap) supports greedy selection.",
      "Dynamic programming needs overlapping subproblems and optimal substructure (0/1 knapsack, LCS, matrix chain, Floyd-Warshall).",
      "Exhaustive search or backtracking tries all options with pruning (N-queens, subset sum).",
      "Recursion: base case plus recursive case; every call uses stack space."
    ]);
  S("7.5", "Hashing",
    "Hashing is a library call number: the key gives the shelf in one step.",
    [
      "A hash function maps a key to a table index (division method h(k) = k mod m).",
      "Collisions are resolved by chaining (a list per slot) or open addressing (linear probing, quadratic probing, double hashing).",
      "Load factor = n/m; search is O(1) on average and O(n) in the worst case.",
      "Linear probing suffers primary clustering; quadratic probing suffers secondary clustering.",
      "A good hash is uniform and fast; choose m prime; rehash when the load factor gets high."
    ]);
  S("7.6", "Graphs and digraphs",
    "BFS = ripples in a pond (queue); DFS = walk a maze to a dead end then back (stack).",
    [
      "Graph G = (V, E); a digraph has directed edges; terms: degree, path, cycle, connected, DAG.",
      "Adjacency matrix: O(V^2) space, O(1) edge test; adjacency list: O(V + E) space.",
      "BFS finds shortest paths in unweighted graphs; DFS gives topological order, cycle detection and components; both run in O(V + E).",
      "MST: Prim and Kruskal; shortest path: Dijkstra (non-negative weights), Bellman-Ford (negative edges), Floyd-Warshall (all pairs).",
      "A topological order exists only for a DAG."
    ]);
  S("7.7", "Sorting",
    "Nested loops give n squared; divide and conquer gives n log n.",
    [
      "Bubble, insertion, selection are O(n^2); insertion sort is O(n) on nearly sorted data.",
      "Merge sort is O(n log n) always, stable, with O(n) extra space; quick sort averages O(n log n) but is O(n^2) in the worst case and sorts in place.",
      "Heap sort is O(n log n), in place, not stable.",
      "Any comparison sort needs Omega(n log n); counting and radix sort are linear for limited key ranges.",
      "A stable sort keeps equal elements in their original order."
    ]);

  /* ---------- 8. Software engineering ---------- */
  S("8.1", "Software process: lifecycle models, risk-driven approaches",
    "Waterfall flows one way, prototype shows a draft, spiral circles around risk, agile ships small pieces often.",
    [
      "SDLC phases: requirements, design, implementation, testing, deployment, maintenance.",
      "Waterfall is sequential and simple but needs stable requirements; the V-model pairs each phase with a test level.",
      "Prototyping and incremental/RAD suit unclear requirements; Agile/Scrum uses sprints, a backlog and daily stand-ups.",
      "Spiral is risk-driven: every loop has objectives, risk analysis, engineering and evaluation.",
      "Process maturity (CMM) measures how well the process is managed."
    ]);
  S("8.2", "Software project management",
    "Plan the work, work the plan, watch the risks.",
    [
      "Planning covers scope, work breakdown structure, schedule (Gantt, PERT/CPM) and resources.",
      "Cost models: COCOMO (organic, semi-detached, embedded), function points and lines of code.",
      "Risk management: identify, analyse (probability x impact), plan a response, monitor.",
      "Configuration management (baselines, change control) and version control (Git) track changes; quality assurance enforces standards.",
      "Metrics: LOC, function points, cyclomatic complexity V(G) = E - N + 2, defect density."
    ]);
  S("8.3", "Software requirements",
    "Ask, analyse, write, check: elicit, analyse, specify, validate.",
    [
      "Elicitation methods: interviews, questionnaires, observation, prototypes, workshops (JAD).",
      "Functional requirements say what the system does; non-functional cover performance, security, usability.",
      "Analysis tools: DFD, ER diagram, use cases, data dictionary, decision tables.",
      "The SRS (IEEE 830) must be complete, consistent, unambiguous, verifiable and traceable.",
      "Static specification (data, structure) vs dynamic specification (behaviour); reviews and inspections validate requirements."
    ]);
  S("8.4", "Software design",
    "Good design = high cohesion inside modules and low coupling between them.",
    [
      "Design for reuse (generic modules, libraries) and for change (information hiding, loose coupling).",
      "Cohesion (strength inside a module) and coupling (links between modules); functional cohesion is best, content coupling is worst.",
      "Architectural (high-level) design vs detailed (low-level) design; top-down and bottom-up approaches.",
      "Notations: UML (class, sequence, use case), DFD, structure charts, flowcharts, pseudocode.",
      "Evaluation and validation: design reviews, walkthroughs, prototypes, traceability to requirements."
    ]);
  S("8.5", "Implementation: standards, modularity, static analysis, testing, fault tolerance",
    "Test small to big: brick (unit), wall (integration), house (system), handing over the keys (acceptance).",
    [
      "Coding standards cover naming, comments and modularity; static analysis finds defects without running the code.",
      "Testing levels: unit, integration (top-down, bottom-up, big-bang), system, acceptance.",
      "Black-box testing (equivalence classes, boundary values) vs white-box testing (statement, branch, path coverage).",
      "Regression testing re-runs old tests after a change; tools include JUnit and Selenium.",
      "Fault tolerance uses redundancy (N-version programming), exception handling and recovery blocks."
    ]);
  S("8.6", "Maintenance",
    "Maintenance verbs are the types: Correct, Adapt, Perfect, Prevent.",
    [
      "Maintenance is modifying software after delivery and usually takes the largest share of lifetime cost.",
      "Types: corrective (fix bugs), adaptive (new environment), perfective (new features or speed), preventive (restructure to avoid future faults).",
      "Maintenance problems: poor documentation, staff turnover, ripple effects of changes.",
      "Planning for maintenance: change control, impact analysis, regression testing.",
      "Reengineering, reverse engineering and refactoring extend the life of old software."
    ]);
  S("8.7", "SE issues: formal methods, CASE, ISO, SEI-CMM",
    "SEI-CMM levels in one story: chaos, repeat, define, measure, optimise (levels 1 to 5).",
    [
      "Formal methods (Z, VDM) use mathematical specification to prove correctness.",
      "CASE tools automate analysis, design, coding, testing and documentation (upper, lower and integrated CASE).",
      "ISO 9001 certifies a quality management system; ISO/IEC 12207 defines software lifecycle processes.",
      "SEI-CMM levels: 1 Initial, 2 Repeatable, 3 Defined, 4 Managed, 5 Optimizing.",
      "The paradigm (structured, object-oriented, component-based, agile) affects productivity and maintainability."
    ]);

  /* ---------- 9. DBMS ---------- */
  S("9.1", "Introduction: relational model, ER model, SQL, functional dependency, file structure",
    "Normal forms: the key, the whole key, and nothing but the key.",
    [
      "Relational model: relation (table), tuple (row), attribute (column), domain; keys are super, candidate, primary and foreign.",
      "ER model: entity, attribute, relationship; cardinality 1:1, 1:N, M:N; weak entities.",
      "SQL: DDL (CREATE, ALTER), DML (SELECT, INSERT, UPDATE, DELETE), DCL (GRANT, REVOKE), TCL; WHERE filters rows, HAVING filters groups.",
      "Functional dependency X -> Y drives normalization: 1NF, 2NF, 3NF, BCNF; Armstrong's axioms are reflexivity, augmentation, transitivity.",
      "File structures: heap, sequential, indexed and hashed files organised in blocks of records."
    ]);
  S("9.2", "Transaction management and concurrency control",
    "ACID: All-or-nothing, Correct state, Isolated, Durable.",
    [
      "A transaction is a logical unit of work; states: active, partially committed, committed, failed, aborted.",
      "Concurrency problems: lost update, dirty read, unrepeatable read, phantom.",
      "Serializability (conflict and view); a precedence graph with no cycle means conflict serializable.",
      "Two-phase locking (growing then shrinking phase) with shared and exclusive locks; also timestamp ordering.",
      "Deadlock: detect with a wait-for graph or prevent with wait-die and wound-wait."
    ]);
  S("9.3", "Crash recovery",
    "Write-ahead log: write the diary before you change the house.",
    [
      "Failures: transaction (logical), system (power loss), media (disk crash).",
      "Log records <T, X, old, new>; write-ahead logging forces the log to disk before the data.",
      "Deferred update needs only redo; immediate update needs undo and redo; checkpoints limit recovery work.",
      "Shadow paging keeps a copy of the page table and needs no log.",
      "ARIES recovery runs analysis, redo and undo."
    ]);
  S("9.4", "Query processing and optimization",
    "The optimizer is a GPS: it picks the cheapest route to the same answer.",
    [
      "Steps: parse, translate to relational algebra, optimize, execute the plan.",
      "Heuristic rules: do selections and projections early and combine selections with joins.",
      "Cost-based optimization uses statistics (table size, indexes, selectivity).",
      "Join algorithms: nested loop, sort-merge, hash join.",
      "Equivalent algebra expressions give the same result at different costs."
    ]);
  S("9.5", "Indexing: hash based, tree based",
    "An index is the back-of-book index: find the page without reading the whole book.",
    [
      "Primary, clustering and secondary indexes; dense (entry per record) vs sparse (entry per block).",
      "B+ tree: balanced, data pointers in linked leaf nodes, best for range queries.",
      "Hash index: O(1) equality search but no range queries; static and extendible/linear hashing.",
      "An index speeds reads but slows inserts and updates and uses extra space.",
      "Multilevel indexes cut disk accesses to the height of the tree."
    ]);
  S("9.6", "Distributed database systems and OO database",
    "Distributed DB is a chain of shops sharing one catalogue; an OODB stores objects as they are.",
    [
      "A distributed DB stores data at several sites but appears as one; techniques: fragmentation (horizontal, vertical), replication, allocation.",
      "Transparency: location, replication, fragmentation; atomic commit uses two-phase commit (2PC).",
      "Advantages: availability, local control, scalability; challenges: consistency and cost.",
      "An OODB stores objects with attributes, methods, identity and inheritance, avoiding the impedance mismatch.",
      "Object-relational databases add complex types to tables."
    ]);
  S("9.7", "Data mining and data warehousing",
    "The warehouse is the storeroom of history; mining is digging for gold in it.",
    [
      "A data warehouse is subject-oriented, integrated, time-variant and non-volatile; data arrives through ETL (extract, transform, load).",
      "OLAP (analytical, historical) vs OLTP (transactional, current); star and snowflake schemas use fact and dimension tables.",
      "Data mining finds patterns: association (market basket), classification, clustering, prediction, outlier detection.",
      "KDD steps: selection, preprocessing, transformation, mining, evaluation.",
      "The Apriori algorithm finds frequent itemsets using support and confidence."
    ]);
  S("9.8", "Security management system",
    "CIA triad: Confidentiality, Integrity, Availability.",
    [
      "Authentication (who are you), authorisation (what may you do), accounting (what did you do).",
      "SQL access control uses GRANT, REVOKE, roles and views that hide columns.",
      "Threats: SQL injection, privilege abuse, inference attacks; defence: parameterised queries.",
      "Encrypt data at rest and in transit; keep backups and audit trails.",
      "Access models: DAC (owner decides), MAC (labels), RBAC (roles)."
    ]);

  /* ---------- 10. Operating system ---------- */
  S("10.1", "Processes and threads, SMP, microkernels, concurrency, mutual exclusion, deadlock",
    "Deadlock = four-way traffic jam: every car holds its lane, the lane is exclusive, nobody reverses, all wait in a circle.",
    [
      "A process is a program in execution with its own memory and PCB; states: new, ready, running, waiting, terminated.",
      "A thread is lightweight: it shares code, data and files but has its own stack and registers, so context switches are cheaper.",
      "SMP: several identical processors share memory under one OS; a microkernel keeps only essential services in the kernel and runs the rest in user space.",
      "A critical section needs mutual exclusion, progress and bounded waiting; tools: semaphores (P = wait, V = signal), mutex, monitors.",
      "Deadlock conditions: mutual exclusion, hold and wait, no preemption, circular wait; handle by prevention, avoidance (Banker's algorithm), detection and recovery."
    ]);
  S("10.2", "Scheduling",
    "SJF (shortest job first) gives the least waiting time, but long jobs may starve.",
    [
      "FCFS (convoy effect), SJF/SRTF (optimal average waiting, starvation), Round Robin (time quantum), priority (aging fixes starvation).",
      "Criteria: CPU utilisation, throughput, turnaround time, waiting time, response time.",
      "Turnaround = completion - arrival; waiting = turnaround - burst.",
      "Multilevel queue and multilevel feedback queue combine policies.",
      "Context switches are overhead; scheduling may be preemptive or non-preemptive."
    ]);
  S("10.3", "Memory management",
    "Paging tears a book into equal pages; segmentation keeps chapters of unequal size.",
    [
      "Contiguous allocation (first, best, worst fit) causes external fragmentation.",
      "Paging uses fixed-size frames, a page table and a TLB (internal fragmentation only); segmentation uses variable-size logical units (external fragmentation).",
      "Virtual memory with demand paging loads a page from disk on a page fault.",
      "Page replacement: FIFO (Belady's anomaly), Optimal, LRU.",
      "Thrashing means too much paging; the working-set model prevents it."
    ]);
  S("10.4", "Input/output and files: devices, I/O software, disks, directories, file system implementation",
    "SCAN is an elevator: serve everything in one direction, then reverse.",
    [
      "I/O organisation: device controllers, drivers, interrupt handlers; DMA for blocks; buffering, caching, spooling.",
      "Disk access time = seek + rotational latency + transfer; scheduling: FCFS, SSTF, SCAN, C-SCAN, LOOK.",
      "A file has attributes and operations; directories can be single-level, two-level, tree or acyclic graph.",
      "File allocation: contiguous, linked, indexed (inode); free space by bitmap or linked list.",
      "RAID levels improve speed and fault tolerance."
    ]);
  S("10.5", "Distributed systems: message passing, RPC, client/server, clusters",
    "RPC is calling a function on another computer as if it were local.",
    [
      "Message passing (send/receive, synchronous or asynchronous) is the basis of communication.",
      "RPC: the client stub marshals parameters and sends a request; the server stub runs the procedure and replies, hiding the network.",
      "Client/server computing: clients request services (file, database, web) from servers.",
      "Clusters: groups of computers acting as one for load balancing and failover.",
      "Issues: clock synchronisation, distributed mutual exclusion, distributed deadlock, fault tolerance."
    ]);
  S("10.6", "Security: authentication, authorization, system flaws and attacks, trusted systems",
    "Authenticate (who), authorise (what), audit (what did you do).",
    [
      "Authentication: password, token, biometrics, two-factor; store hashed and salted passwords.",
      "Authorisation: access matrix, ACL (per object) and capability list (per subject).",
      "Flaws and attacks: buffer overflow, virus, worm, trojan horse, logic bomb, denial of service.",
      "Trusted system: reference monitor, trusted computing base (TCB), Bell-LaPadula model.",
      "Defences: firewalls, least privilege, patching, encryption, audit logs."
    ]);
})();
