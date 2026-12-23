// Real-world application per subtopic. Section B: topics 6-10.
window.APPS = window.APPS || {};
window.TAPPS = window.TAPPS || {};
(function () {
  function A(c, t) { window.APPS[c] = t; }
  window.TAPPS["6"] = "All software is written this way: mobile apps, websites, banking systems, games and school or hospital management software are built from types, functions and classes.";
  window.TAPPS["7"] = "Fast software depends on the right data structure: contacts list, undo button, browser history, maps, search and sorting in every app.";
  window.TAPPS["8"] = "Software engineering is how big projects like the Nepal passport system, eSewa or a bank's core system are planned, built, tested and maintained on time.";
  window.TAPPS["9"] = "Databases store the data of nearly every organisation: bank accounts, citizen records, e-commerce orders, hospital and school records, ticket booking.";
  window.TAPPS["10"] = "The operating system runs every computer and phone (Windows, Linux, Android): it shares CPU, memory and files among programs safely.";

  A("6.1", "A banking app uses int for the count of transactions, float for the balance, string for the name and a record (struct) for one customer.");
  A("6.2", "A shopping cart: variables hold the total, an if checks for a discount, and a loop adds every item's price.");
  A("6.3", "A function calculateTax(income) is written once and reused for every employee in a payroll program; call by reference lets swap() change the caller's values.");
  A("6.4", "A school system has a Person class; Student and Teacher inherit from it; each overrides showDetails() (polymorphism) and hides marks as private data (encapsulation).");
  A("6.5", "Singleton keeps one database connection for the whole app; Observer sends a notification to all followers when a page posts; Android and Spring are frameworks.");
  A("7.1", "Choosing between a sort that takes n^2 and one that takes n log n decides whether a list of one million records sorts in seconds or hours.");
  A("7.2", "Stack: the Undo button and browser Back; queue: printer jobs and ticket counters; linked list: music playlist; array: marks of students.");
  A("7.3", "A file system's folders are a tree; databases use balanced trees (B-trees) to find a record fast; a BST keeps a sorted phone book.");
  A("7.4", "Google Maps uses shortest-path (greedy/dynamic) ideas; merge sort uses divide and conquer; a timetable or sudoku solver uses backtracking.");
  A("7.5", "A hash table lets a login system find a username instantly; compilers use it for the symbol table; password systems store hashes, not the passwords.");
  A("7.6", "Google Maps and a bus-route planner treat places as vertices and roads as edges; Facebook friends are a graph; Dijkstra finds the shortest route.");
  A("7.7", "Sorting a list of students by marks, products by price on an online shop, and search results by relevance.");
  A("8.1", "A bank building a new system uses the waterfall model when the requirements are fixed; a start-up uses prototype or spiral when the idea is changing.");
  A("8.2", "A project manager of an e-governance portal uses a Gantt chart, COCOMO and a risk plan to estimate cost and deadline.");
  A("8.3", "Before building a hospital system, analysts write an SRS listing 'register patient', 'print bill' and that pages must load in 2 seconds.");
  A("8.4", "Architects draw DFD and UML diagrams for an online shop; good design has high cohesion and low coupling so one change does not break everything.");
  A("8.5", "A company follows a coding standard, reviews code, runs unit tests and black-box tests before releasing a mobile banking app.");
  A("8.6", "Fixing a bug in the app (corrective), supporting a new Android version (adaptive), adding a feature (perfective), and cleaning code (preventive).");
  A("8.7", "Aircraft and metro software use formal methods; CASE tools generate diagrams and code; a company with ISO 9001 or CMM level 3 wins international contracts.");
  A("9.1", "A school database with Student, Course and Result tables; SQL finds the top ten students; normalisation avoids storing the same address many times.");
  A("9.2", "Transferring money: debit and credit must both happen or neither (ACID); locks stop two buyers booking the same airline seat.");
  A("9.3", "After a power cut a bank's database uses its log to undo half-done transfers and redo finished ones, so no money is lost.");
  A("9.4", "When you search a product on Daraz, the DBMS chooses the cheapest plan (use the index, join order) to answer in milliseconds.");
  A("9.5", "An index on the citizenship number lets the system find one person among millions without scanning the whole table, like a book's index.");
  A("9.6", "A bank with branches in many cities stores data in several places (distributed DB); CAD and multimedia systems use object-oriented databases.");
  A("9.7", "A supermarket data warehouse finds that customers who buy bread also buy butter (association rules) and plans shelves and offers.");
  A("9.8", "A bank database allows the teller to view balances but only the manager to change limits; passwords, roles and encryption protect customer data.");
  A("10.1", "Your phone runs music, chat and maps together as processes and threads; the OS prevents two threads corrupting the same data and avoids deadlock.");
  A("10.2", "A computer lab server uses round robin so each user gets a fair share of the CPU; real-time systems use priority scheduling for urgent tasks.");
  A("10.3", "Paging and virtual memory let a phone with 4 GB RAM run many apps; the OS swaps unused pages to storage.");
  A("10.4", "Saving a file: the file system finds free blocks on the disk; disk scheduling orders the read/write requests; drivers let the OS talk to a printer.");
  A("10.5", "Cloud storage and online banking use client/server and RPC; clusters of servers share the load of a busy website.");
  A("10.6", "Login with a password or fingerprint (authentication), file permissions (authorization), antivirus and updates against buffer-overflow attacks and malware.");
})();
