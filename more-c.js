// Extra examples per subtopic, Section C (topics 11-15).
(function () {
  function M(code, list) { window.MORE[code] = list; }

  M("11.1", [
    "BFS on an 8-puzzle finds the shortest solution but may check thousands of states; A* with the 'misplaced tiles' heuristic checks far fewer.",
    "Route finding: A* uses straight-line distance to the destination as h(n), so Google-Maps-like search heads towards the goal.",
    "A*: S to A costs 2 with h(A) = 6, S to B costs 3 with h(B) = 2; f(A) = 8 and f(B) = 5, so B is expanded first."
  ]);
  M("11.2", [
    "Parsing 'The cat sat on the mat': noun phrase (The cat) + verb phrase (sat on the mat).",
    "Machine translation: Google Translate converts Nepali text to English using NLP models.",
    "Ambiguity: 'I saw a man with a telescope' can mean either who held the telescope, which is why semantics and pragmatics are needed."
  ]);
  M("11.3", [
    "Tic-tac-toe: minimax explores all moves; a position that wins for MAX scores +1, a loss -1 and a draw 0.",
    "Minimax with leaves 3, 5, 6, 9 under two MIN nodes: MIN picks 3 and 6, and MAX picks the larger, 6.",
    "Alpha-beta: once one MIN branch is known to give at most 3 while MAX already has 6 elsewhere, the rest of that branch is skipped."
  ]);
  M("11.4", [
    "Supervised: training a spam filter with thousands of e-mails labelled spam or not spam.",
    "Unsupervised: a shop groups its customers into segments using k-means on purchases, with no labels given.",
    "Reinforcement: a program learns to play a game by earning +1 for a win and -1 for a loss over many games."
  ]);
  M("11.5", [
    "Modus ponens: 'If it rains, the road is wet. It rains.' So the road is wet.",
    "Predicate logic: 'All humans are mortal' is for all x, Human(x) -> Mortal(x); with Human(Ram) we conclude Mortal(Ram).",
    "Resolution: to prove Q from P and P -> Q, assume not Q, combine the clauses and reach a contradiction."
  ]);
  M("11.6", [
    "Blocks world: to put A on B, the plan is unstack(A, C), putdown(A), pickup(A), stack(A, B).",
    "STRIPS action pickup(X): preconditions ontable(X) and handempty; adds holding(X); deletes ontable(X) and handempty.",
    "A delivery robot plans: go to room 2, pick up parcel, go to office, put the parcel down."
  ]);
  M("11.7", [
    "A self-driving car uses a camera and lidar (sensors), recognises lanes and signs (vision), plans a path and steers (actuators).",
    "Edge detection on a photo gives the outline of a face, which helps in face recognition.",
    "A warehouse robot follows the sense-plan-act loop: detect a shelf, plan a route, move, and then sense again."
  ]);

  M("12.1", [
    "Grammar S -> aSb | ab generates ab, aabb, aaabbb, ...: the language a^n b^n.",
    "BNF for numbers: <number> ::= <digit> | <number> <digit>; <digit> ::= 0 | 1 | ... | 9.",
    "Derivation of aabb: S => aSb => aabb."
  ]);
  M("12.2", [
    "DFA for strings over {0, 1} ending in 01 has 3 states: q0 (start), q1 (just saw 0), q2 (just saw 01, accepting).",
    "Regular expression (a|b)*abb describes all strings of a and b ending in abb.",
    "An NFA for 'contains 11' needs just 3 states; converting it by subset construction gives an equivalent DFA."
  ]);
  M("12.3", [
    "If L1 = strings ending in 0 and L2 = strings starting with 1 are regular, then L1 union L2 and L1 intersection L2 are regular too.",
    "The complement of a regular language 'even number of 0s' is 'odd number of 0s', still regular.",
    "Homomorphism h(0) = 01, h(1) = 1 turns the string 101 into 1011."
  ]);
  M("12.4", [
    "Pigeonhole: a DFA with 5 states reading a string of 6 symbols visits 6 states, so at least one state repeats.",
    "Proving a^n b^n is not regular: the pumped part y consists only of a's, so x y^2 z has more a's than b's and leaves the language.",
    "Language of balanced brackets is not regular since it needs unbounded counting."
  ]);
  M("12.5", [
    "A PDA for a^n b^n pushes one symbol per 'a' and pops one per 'b'; it accepts if the stack is empty at the end.",
    "Ambiguous grammar E -> E + E | E * E | id has two parse trees for id + id * id; adding precedence levels removes the ambiguity.",
    "Balanced parentheses ( ( ) ( ) ) are recognised by a PDA using the stack."
  ]);
  M("12.6", [
    "a^n b^n c^n is not context-free: any pumpable v and x cannot touch all three letters equally, so pumping breaks the equal counts.",
    "Language {ww} (a string repeated twice) is not context-free.",
    "In contrast a^n b^n is context-free (S -> aSb | ab); its a's and b's can be pumped together, so the lemma cannot rule it out."
  ]);
  M("12.7", [
    "A Turing machine that adds 1 to a binary number moves to the right end, then flips trailing 1s to 0 and changes the first 0 to 1.",
    "Palindrome checker: it erases the first symbol, runs to the last, checks that it matches, erases it, and repeats.",
    "A universal Turing machine reads the description of another machine plus its input, which resembles a computer running a program."
  ]);
  M("12.8", [
    "The language of all halting programs is recursively enumerable but not recursive.",
    "Checking whether a number is prime is recursive (always halts); the halting problem is only semi-decidable.",
    "An unrestricted grammar rule such as AB -> BA is allowed, but would not be in a context-free grammar."
  ]);
  M("12.9", [
    "Type 3 (regular): (a|b)*ab; Type 2 (context-free): a^n b^n; Type 1 (context-sensitive): a^n b^n c^n; Type 0: any recursively enumerable language.",
    "Halting problem: a program H that tells if any program stops would, when fed a program that does the opposite of H's answer, lead to a contradiction.",
    "Church-Turing thesis: any algorithm you can write in Python can also be done by a Turing machine."
  ]);
  M("12.10", [
    "P: sorting n numbers in O(n log n). NP: given a Sudoku solution, you can verify it quickly, though finding one may be hard.",
    "Travelling salesman and 3-SAT are NP-complete; no polynomial-time algorithm is known.",
    "If someone found a polynomial algorithm for any NP-complete problem, then P = NP."
  ]);

  M("13.1", [
    "Phases for 'a = b + 5;': the scanner gives id, =, id, +, num; the parser builds a tree; the semantic phase checks types; code is then generated.",
    "gcc compiles a C file to machine code before it runs; Python runs through an interpreter line by line.",
    "Symbol table entry: name = count, type = int, scope = main, address = 1000."
  ]);
  M("13.2", [
    "int count = 10; produces tokens KEYWORD(int), ID(count), ASSIGN(=), NUM(10), SEMI(;).",
    "Pattern for an identifier: letter (letter | digit)*, so x1 is valid and 1x is not.",
    "Comments and spaces are removed by the scanner and never reach the parser."
  ]);
  M("13.3", [
    "Recursive descent for E -> T E', E' -> + T E' | epsilon works top-down, one function per non-terminal.",
    "Shift-reduce on id + id: shift id, reduce to E, shift +, shift id, reduce to E, reduce E + E to E.",
    "Left recursion E -> E + T must be removed before a top-down parser can be used."
  ]);
  M("13.4", [
    "Production E -> E1 + T with the rule E.val = E1.val + T.val computes 2 + 3 = 5 as the tree is built (synthesized attribute).",
    "Declaration 'int a, b;' passes the type int to each variable through an inherited attribute.",
    "Syntax-directed translation can generate three-address code while parsing."
  ]);
  M("13.5", [
    "Type error: adding an integer to a string array in C is rejected at compile time.",
    "Implicit conversion: 3 + 2.5 converts 3 to 3.0 first and gives the float 5.5.",
    "Python allows x = 5 then x = 'hello' because of dynamic typing; Java does not (static typing)."
  ]);
  M("13.6", [
    "A recursive call factorial(3) creates three activation records on the stack, each with its own n and return address.",
    "int *p = malloc(100); takes memory from the heap that lasts until free(p); local variables live on the stack and vanish on return.",
    "Memory layout of a process: code, static data, heap (grows up) and stack (grows down)."
  ]);
  M("13.7", [
    "a = b * c + d becomes t1 = b * c; t2 = t1 + d; a = t2 (three-address code).",
    "Quadruple for t1 = b * c is (*, b, c, t1).",
    "A syntax tree for a + b * c has + at the root, a as left child and * with b and c as the right subtree."
  ]);
  M("13.8", [
    "Common sub-expression: in x = a*b + c and y = a*b - d, compute a*b once.",
    "Loop-invariant code motion: in 'for (...) { y = a*b; ... }' with a and b unchanged, move y = a*b outside the loop.",
    "Dead code: a variable assigned but never read is removed; strength reduction replaces x * 2 with x << 1."
  ]);
  M("13.9", [
    "Java source -> compiled to bytecode -> the JVM runs it, and the JIT turns hot methods into machine code.",
    "A cross compiler on a PC builds firmware for an ARM microcontroller.",
    "Lex generates a scanner from regular expressions and Yacc generates a parser from a grammar."
  ]);

  M("14.1", [
    "A 1920 x 1080 screen has 2,073,600 pixels; with 24 bits per pixel the frame buffer needs about 6.2 MB.",
    "A game with a 60 Hz refresh redraws the screen 60 times per second.",
    "A photograph is a raster image; a company logo drawn as lines and curves (SVG) is vector."
  ]);
  M("14.2", [
    "Locator: click at (120, 80) to place a point; picking: click on a shape to select it.",
    "Rubber-banding: while drawing a line in a paint program, the line stretches with the mouse until you release.",
    "A graphics tablet and stylus give position and pressure for digital drawing."
  ]);
  M("14.3", [
    "Bresenham line from (2, 2) to (8, 5): dx = 6, dy = 3; the lit pixels are (2,2), (3,3), (4,3), (5,4), (6,4), (7,5), (8,5).",
    "DDA: for slope 0.5, x increases by 1 and y by 0.5, rounding y at each pixel.",
    "Midpoint circle with radius 10 computes only one octant and reflects it to the other seven."
  ]);
  M("14.4", [
    "Scan-line fill of a triangle: in each row find the left and right edge crossings and colour between them.",
    "Flood fill: click inside a closed shape in a paint program and the colour spreads until the boundary is met.",
    "Anti-aliasing: a diagonal black line on white gets grey pixels along its edges, which look smoother."
  ]);
  M("14.5", [
    "A CRT monitor sweeps an electron beam over the phosphor; an LCD uses a back light and liquid-crystal shutters.",
    "A 144 Hz gaming monitor redraws the picture 144 times per second, so motion looks smoother than at 60 Hz.",
    "A GPU runs thousands of threads to colour millions of pixels in parallel."
  ]);
  M("14.6", [
    "Translate the point (2, 3) by (4, 5) to get (6, 8).",
    "Rotate (1, 0) by 90 degrees about the origin to get (0, 1).",
    "Scale the triangle (0,0), (2,0), (0,2) by 2 in both directions to get (0,0), (4,0), (0,4)."
  ]);
  M("14.7", [
    "A rotation about the z-axis by 90 degrees turns (1, 0, 0) into (0, 1, 0).",
    "The viewing pipeline: a cube model is placed in the world, seen from the camera, projected and drawn on the screen.",
    "Translating a 3D point (1, 2, 3) by (2, 2, 2) gives (3, 4, 5)."
  ]);
  M("14.8", [
    "Robot arm: rotating the shoulder joint moves the upper arm, forearm, hand and fingers because they are its children in the tree.",
    "A car model with four wheel instances: one wheel object reused four times with different translations.",
    "The solar system: planets rotate about the Sun, and moons rotate about their planets."
  ]);
  M("14.9", [
    "Orthographic front view of a house shows true window sizes; perspective makes a far wall look smaller.",
    "Perspective: a point (x, y, z) projects to (x d / z, y d / z) on a view plane at distance d, so doubling z halves the size.",
    "A railway track seems to meet at a vanishing point on the horizon."
  ]);
  M("14.10", [
    "Z-buffer: a pixel already holding a surface at depth 5 is replaced by a new surface at depth 3 (nearer) but not by one at depth 8.",
    "Back-face culling in a game skips the polygons on the far side of a cube, saving nearly half the drawing work.",
    "Painter's algorithm: draw the mountains first, then the trees, then the house in front."
  ]);
  M("14.11", [
    "Flat shading shows a sphere as visible flat facets; Gouraud and Phong shading make it look smooth.",
    "Phong specular highlight: a shiny red ball shows a small white bright spot where the light reflects towards the eye.",
    "Ray tracing: for each pixel a ray is shot into the scene, and a mirror sphere reflects the objects around it."
  ]);

  M("15.1", [
    "A flight simulator models an aircraft's physics so pilots can practise without risk.",
    "Bank queue simulation: customers arrive at random times, and the model tells how many tellers keep the average wait under 5 minutes.",
    "Monte Carlo: throw random points in a unit square; the fraction inside the quarter circle is about pi/4."
  ]);
  M("15.2", [
    "Amdahl: if 90% of a program can be parallelised on 10 processors, speed-up = 1 / (0.1 + 0.9/10) = 5.26.",
    "Flynn: a GPU is SIMD (one instruction, many data); a multi-core PC is MIMD.",
    "Distributed computing: SETI@home shared the work over volunteers' computers connected by the Internet."
  ]);
  M("15.3", [
    "Gigabit Ethernet moves a 1 GB file in about 8 seconds (1 Gbps = 125 MB/s).",
    "Optical fibre links connect cities and under-sea cables carry most international Internet traffic.",
    "ATM sends 53-byte cells (5 header + 48 data) so voice and video get predictable delay."
  ]);
  M("15.4", [
    "A perceptron for AND: weights 1 and 1, threshold 1.5; it outputs 1 only if both inputs are 1.",
    "A neural network trained on thousands of handwritten digits (MNIST) recognises new digits with over 99% accuracy.",
    "Computer vision: a CNN detects faces in a phone camera."
  ]);
  M("15.5", [
    "Amazon shows 'customers who bought this also bought...' from a recommender system.",
    "A news site shows more sports stories to a reader who mostly clicks on sports.",
    "YouTube's home page changes with your watch history, which is an adaptive web."
  ]);
  M("15.6", [
    "Three-tier web app: browser (presentation), Java server (business logic), MySQL (data).",
    "MVC in a web shop: Model = product data, View = HTML page, Controller = code that handles 'add to cart'.",
    "Client-server: a mobile banking app is a client of the bank's servers."
  ]);
  M("15.7", [
    "CORBA: a Java client calls a C++ object on another machine through an ORB.",
    "DCOM lets a Windows application use a component such as a spreadsheet object on another PC.",
    "A remote object is called with obj.getBalance() and looks like a local call, but the ORB sends it across the network."
  ]);
  M("15.8", [
    "Voice assistants (Google Assistant, Siri) recognise speech, understand the request and answer with synthesised speech.",
    "A screen reader for blind users speaks text on screen using speech synthesis.",
    "Speech recognition splits the sound into short frames and finds features such as formants."
  ]);
  M("15.9", [
    "RSA idea: Ram encrypts a message with Sita's public key; only Sita's private key can decrypt it.",
    "Digital signature: Ram signs a contract by encrypting its hash with his private key; anyone can check it with his public key.",
    "HTTPS uses asymmetric encryption to exchange a key, then fast symmetric encryption (AES) for the data."
  ]);
  M("15.10", [
    "B2C: buying a phone from Daraz; B2B: a shop buying stock from a wholesaler's website.",
    "Payment gateway: you enter card details, the gateway sends them to your bank and returns 'approved' to the shop.",
    "The padlock and https in the browser show that the page uses SSL/TLS encryption."
  ]);
  M("15.11", [
    "Work breakdown: 'Build a web portal' is split into design, database, coding, testing and deployment, each into smaller tasks.",
    "Critical path: tasks A (3 days) -> B (5 days) is 8 days while A -> C (4 days) is 7, so B is critical; delaying B delays the project.",
    "Risk register: 'key developer leaves' has medium probability and high impact, so train a backup person."
  ]);
  M("15.12", [
    "A washing machine's microcontroller reads a water-level sensor and switches the motor and valve.",
    "An RTOS in a car's airbag controller must respond within a few milliseconds.",
    "Firmware on a router is stored in flash and starts when the router is powered on."
  ]);
  M("15.13", [
    "Histogram equalization turns a dark X-ray image into one with clear contrast.",
    "Segmentation: a program separates a tumour region from the rest of an MRI scan.",
    "JPEG (lossy) makes a photo 10 times smaller with little visible change, while PNG (lossless) keeps every pixel exactly."
  ]);
  M("15.14", [
    "An MP3 compresses music by removing sounds the ear can hardly hear, making the file about 10 times smaller.",
    "YouTube streams video: playback starts after a few seconds of buffering, not after the whole download.",
    "A presentation with text, images, audio and animation is multimedia."
  ]);
  M("15.15", [
    "Medical expert system: IF fever AND cough AND chest pain THEN suspect pneumonia (a rule in the knowledge base).",
    "Forward chaining: from facts 'has fever' and 'has rash', rules lead to the conclusion 'measles'.",
    "Backward chaining: to test 'measles?' the system asks whether fever and rash are present."
  ]);
  M("15.16", [
    "GIS layers: roads, rivers and houses on one map; the query 'houses within 100 m of the river' gives flood-risk homes.",
    "GPS needs 4 satellites: 3 give x, y, z and the 4th corrects the receiver clock.",
    "Remote sensing: Landsat satellite images show forest loss over the years."
  ]);
})();
