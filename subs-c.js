/* Section C: topics 11-15. */
(function () {
  var S = window.addSub;

  /* ---------- 11. Artificial Intelligence ---------- */
  S("11.1", "Search",
    "A*: f = g + h = how far I have come + how far I think is left; the guess must never be over-optimistic about the cost.",
    [
      "Uninformed search: BFS (complete, optimal for equal costs), DFS (low memory), uniform cost, depth-limited, iterative deepening.",
      "Informed search: greedy best-first uses h only; A* uses g + h and is optimal when h is admissible.",
      "An admissible heuristic never overestimates the true cost; a consistent one obeys the triangle inequality.",
      "Local search: hill climbing (can stick at local maxima), simulated annealing, genetic algorithms.",
      "Problem formulation: initial state, actions, goal test, path cost."
    ]);
  S("11.2", "Natural language processing",
    "NLP climbs a ladder: words, then grammar, then meaning, then context.",
    [
      "Stages: lexical (tokens), syntactic (parsing), semantic (meaning), pragmatic/discourse (context).",
      "Grammars (CFG, ATN) build parse trees; ambiguity is the main difficulty.",
      "Applications: machine translation, speech recognition, chatbots, sentiment analysis, summarisation.",
      "Statistical methods: n-grams and HMMs; modern methods: neural networks and transformers.",
      "The Turing test judges a machine by its conversation."
    ]);
  S("11.3", "Game playing",
    "Minimax: I (MAX) pick what is best for me, you (MIN) pick what is worst for me.",
    [
      "Two-player, zero-sum, perfect-information games such as chess and tic-tac-toe.",
      "Minimax: MAX takes the highest value, MIN the lowest; depth is limited with an evaluation function.",
      "Alpha-beta pruning returns the same answer but skips branches; best case O(b^(d/2)).",
      "Good move ordering improves pruning.",
      "Games with chance use expectimax; modern programs use Monte Carlo tree search."
    ]);
  S("11.4", "Learning",
    "Supervised = learning with a teacher, unsupervised = finding groups alone, reinforcement = training a dog with treats.",
    [
      "Supervised learning (labelled data): classification and regression with decision trees, KNN, SVM, naive Bayes, neural networks.",
      "Unsupervised learning: clustering (k-means) and dimensionality reduction.",
      "Reinforcement learning: an agent learns a policy from rewards (Q-learning).",
      "Overfitting vs underfitting; split data into train, validation and test sets; measure accuracy, precision, recall.",
      "A neural network has layers of neurons whose weights are tuned by backpropagation."
    ]);
  S("11.5", "Automated reasoning",
    "Facts plus rules give new facts: modus ponens, 'if P then Q; P; therefore Q'.",
    [
      "Propositional logic handles true/false statements; first-order logic adds objects, predicates and quantifiers.",
      "Inference methods: modus ponens, resolution (proof by refutation) and unification.",
      "Forward chaining is data-driven; backward chaining is goal-driven (Prolog).",
      "Resolution works on CNF; a knowledge base plus an inference engine forms an expert system.",
      "Uncertainty is handled by Bayesian networks, fuzzy logic or certainty factors."
    ]);
  S("11.6", "Planning",
    "A plan is a recipe: actions with preconditions and effects that lead from start to goal.",
    [
      "Planning finds a sequence of actions from the initial state to the goal.",
      "STRIPS describes an action by preconditions, an add list and a delete list.",
      "Forward (state-space) planning vs backward (goal regression) planning.",
      "Partial-order planning avoids fixing action order early; hierarchical task network (HTN) planning decomposes tasks.",
      "The frame problem is representing what does not change after an action."
    ]);
  S("11.7", "Vision and robotics",
    "The robot loop: sense, think, act.",
    [
      "Vision pipeline: image acquisition, preprocessing, edge detection, segmentation, feature extraction, recognition.",
      "Applications: face recognition, OCR, medical imaging, autonomous driving.",
      "Robot hardware: sensors (camera, lidar, ultrasonic), actuators (motors) and a controller.",
      "Key problems: localisation, mapping (SLAM), path planning, manipulation.",
      "Robot types: industrial manipulators, mobile robots, humanoids."
    ]);

  /* ---------- 12. Theory of Computation ---------- */
  S("12.1", "BNF, languages, grammars",
    "A grammar is a set of rewriting rules that grows sentences from a start symbol.",
    [
      "Grammar G = (V, T, P, S): variables, terminals, productions, start symbol.",
      "BNF writes productions as <expr> ::= <expr> + <term> | <term>.",
      "The language L(G) is the set of terminal strings derivable from S; derivations are leftmost or rightmost.",
      "Chomsky hierarchy: Type 3 regular, Type 2 context-free, Type 1 context-sensitive, Type 0 unrestricted.",
      "Basics: alphabet, string, empty string epsilon, and Sigma* = all strings."
    ]);
  S("12.2", "DFA and NFA, regular expressions, regular grammars",
    "DFA has exactly one road per symbol; NFA may guess several roads; both accept the same regular languages.",
    [
      "DFA = (Q, Sigma, delta, q0, F) with exactly one move per state and symbol; an NFA allows several moves or epsilon moves.",
      "Subset construction converts an NFA to a DFA; n NFA states can give up to 2^n DFA states.",
      "Regular expression operators: union, concatenation and star; they have the same power as finite automata.",
      "Regular grammar (right-linear): A -> aB or A -> a.",
      "DFA minimisation merges equivalent states."
    ]);
  S("12.3", "Closure, homomorphism",
    "Closure means: apply the operation and you stay inside the family.",
    [
      "Regular languages are closed under union, intersection, complement, concatenation, star and reversal.",
      "They are also closed under homomorphism and inverse homomorphism.",
      "Closure proofs build a new automaton (product construction for intersection).",
      "Closure properties help prove non-regularity indirectly.",
      "Emptiness, finiteness, membership and equivalence are decidable for regular languages."
    ]);
  S("12.4", "Pigeonhole principle, pumping lemma",
    "More pigeons than holes means a hole repeats: a long string must repeat a state, giving a loop you can pump.",
    [
      "Pigeonhole: n + 1 items in n boxes means some box holds two.",
      "A string longer than the number of states must revisit a state, forming a loop.",
      "Pumping lemma: s = xyz with |y| >= 1, |xy| <= p and x y^i z in L for all i >= 0.",
      "It proves non-regularity (a^n b^n, prime lengths, ww).",
      "It is only a necessary condition; it can never prove a language is regular."
    ]);
  S("12.5", "CFGs, parsing and ambiguity, pushdown automata, NPDA and CFG",
    "A PDA is a finite automaton plus a stack, so it can count.",
    [
      "CFG productions A -> alpha; derivation trees; a grammar is ambiguous if some string has two parse trees.",
      "Normal forms: Chomsky (CNF) and Greibach (GNF); first remove epsilon, unit and useless productions.",
      "A PDA accepts by final state or by empty stack; NPDA is more powerful than DPDA; NPDA and CFG are equivalent.",
      "CFLs are closed under union, concatenation and star but not under intersection or complement.",
      "The CYK algorithm parses a CNF grammar in O(n^3)."
    ]);
  S("12.6", "Pumping lemma (for CFLs)",
    "For context-free languages two parts pump together: u v^i w x^i y.",
    [
      "Any long string s = uvwxy with |vwx| <= p, |vx| >= 1 and u v^i w x^i y in L for all i >= 0.",
      "Used to show a^n b^n c^n and ww are not context-free.",
      "Proof is by contradiction: choose s and test every possible split.",
      "It is necessary but not sufficient.",
      "The regular lemma pumps one part; the CFL lemma pumps two parts in step."
    ]);
  S("12.7", "Turing machines",
    "A Turing machine is a finite brain with an infinite tape and a head that reads, writes and moves.",
    [
      "TM = (Q, Sigma, Gamma, delta, q0, qaccept, qreject) with delta: (state, symbol) to (state, symbol, L or R).",
      "It accepts recursively enumerable languages and decides recursive languages.",
      "Variants (multi-tape, nondeterministic, multi-head) are equal in power to the basic TM.",
      "A TM can simulate any algorithm; a universal TM runs other TMs.",
      "It is the standard model of what a computer can compute."
    ]);
  S("12.8", "Recursively enumerable languages, unrestricted grammars",
    "RE means the machine accepts every yes-instance but may run forever on a no-instance.",
    [
      "RE languages are accepted by a TM that may loop on rejection; recursive languages are decided by a TM that always halts.",
      "Unrestricted (Type 0) grammars generate exactly the RE languages.",
      "Recursive languages are a subset of RE; recursive is closed under complement, RE is not.",
      "A language is recursive if and only if both it and its complement are RE.",
      "A linear bounded automaton corresponds to context-sensitive (Type 1) languages."
    ]);
  S("12.9", "Chomsky hierarchy, undecidable problems, Church's thesis",
    "More memory, more power: none (FA) < one stack (PDA) < tape (TM).",
    [
      "Type 3 inside Type 2 inside Type 1 inside Type 0, recognised by FA, PDA, LBA and TM respectively.",
      "The halting problem is undecidable (diagonal argument).",
      "Other undecidable problems: Post correspondence problem, Rice's theorem, ambiguity of CFGs.",
      "Church-Turing thesis: anything effectively computable can be computed by a Turing machine.",
      "Reduction proves undecidability: if A reduces to B and A is undecidable, so is B."
    ]);
  S("12.10", "Complexity theory, P and NP",
    "P is easy to solve, NP is easy to check, NP-complete is the hardest in NP (like a sudoku: checking is quick).",
    [
      "P: solvable in polynomial time by a deterministic TM; NP: verifiable in polynomial time (solvable by a nondeterministic TM).",
      "P is a subset of NP; whether P = NP is still open.",
      "NP-complete: in NP and every NP problem reduces to it; SAT was the first (Cook-Levin).",
      "NP-complete examples: 3-SAT, clique, vertex cover, Hamiltonian cycle, TSP (decision), subset sum.",
      "NP-hard: at least as hard as NP-complete problems but may not be in NP (halting problem)."
    ]);

  /* ---------- 13. Compiler Design ---------- */
  S("13.1", "The structure of a compiler",
    "Compiling is proofreading an essay: words, grammar, meaning, draft, polish, final copy.",
    [
      "Phases: lexical analysis, syntax analysis, semantic analysis, intermediate code, code optimization, code generation.",
      "Front end (analysis, machine independent) and back end (synthesis, machine dependent).",
      "The symbol table and error handler are used by every phase.",
      "A compiler translates the whole program; an interpreter executes line by line; an assembler translates assembly.",
      "Tools: Lex/Flex and Yacc/Bison; also passes, bootstrapping and cross compilers."
    ]);
  S("13.2", "Lexical analyzer",
    "Lexeme is the actual word 'count', token is its category 'identifier', pattern is the rule for that category.",
    [
      "It reads characters and outputs tokens: identifiers, keywords, constants, operators.",
      "It removes whitespace and comments, reports lexical errors and enters names in the symbol table.",
      "Tokens are described by regular expressions and recognised by finite automata.",
      "Input buffering with two buffers and sentinels speeds up scanning.",
      "The longest-match rule and keyword priority resolve ambiguity."
    ]);
  S("13.3", "Top-down parsing / bottom-up parsing",
    "LL expands from the start symbol down; LR reduces from the tokens up.",
    [
      "Top-down: recursive descent and predictive LL(1); needs no left recursion and left factoring; uses FIRST and FOLLOW sets.",
      "Bottom-up: shift-reduce parsing; a handle is the right side of a production that can be reduced.",
      "LR family: LR(0), SLR, LALR, CLR(1); LR(1) is the most powerful; Yacc/Bison build LALR parsers.",
      "Operator-precedence parsing handles expressions.",
      "Error recovery: panic mode and phrase-level recovery."
    ]);
  S("13.4", "Syntax directed translation",
    "Synthesized attributes flow up from children; inherited attributes come down from the parent.",
    [
      "Grammar rules carry semantic rules (SDD) or embedded actions (SDT).",
      "A synthesized attribute is computed from the children; an inherited one from the parent or siblings.",
      "S-attributed definitions use only synthesized attributes; L-attributed ones also allow limited inheritance.",
      "Uses: expression evaluation, building syntax trees, type checking.",
      "The dependency graph decides the evaluation order."
    ]);
  S("13.5", "Types and type checking",
    "The type checker is a grammar teacher for types: you cannot add a string to a number.",
    [
      "Type expressions describe types such as int, array, pointer and function.",
      "Static checking happens at compile time; dynamic checking at run time.",
      "Type equivalence is by name or by structure; coercion converts implicitly, casting converts explicitly.",
      "Overloading and polymorphic functions need type inference with unification.",
      "Type errors are reported by the semantic analysis phase."
    ]);
  S("13.6", "Run-time storage administration",
    "Memory has three zones: static (fixed), stack (calls), heap (on demand).",
    [
      "Static allocation (globals) is fixed at compile time; the stack holds activation records; the heap serves dynamic allocation.",
      "An activation record holds locals, parameters, return address and control/access links; it is pushed on call and popped on return.",
      "Parameter passing: by value, by reference, copy-restore, by name.",
      "Scope is static (lexical) or dynamic; access links or a display locate non-local variables.",
      "Garbage collection reclaims unreachable heap objects."
    ]);
  S("13.7", "Intermediate code generation",
    "Draft code is simple three-address steps such as t1 = b * c.",
    [
      "Forms: syntax tree, DAG, postfix and three-address code.",
      "Three-address code is stored as quadruples (op, arg1, arg2, result), triples or indirect triples.",
      "It is machine independent, which eases optimization and retargeting.",
      "It is generated for expressions, assignments, boolean expressions, control flow, arrays and procedure calls.",
      "Backpatching fills in jump targets after they become known."
    ]);
  S("13.8", "Data-flow analysis and code optimization",
    "Optimization cuts waste without changing the answer.",
    [
      "Machine-independent optimizations: constant folding, common subexpression elimination, dead code elimination, copy propagation.",
      "Loop optimizations: loop-invariant code motion, strength reduction, induction-variable elimination.",
      "Work on basic blocks and the control-flow graph; data-flow problems: reaching definitions, live variables, available expressions.",
      "Peephole optimization improves short windows of generated code.",
      "Register allocation is done by graph colouring."
    ]);
  S("13.9", "Architecture and recent development on compilers",
    "A modern compiler is a front end plus a shared IR plus many back ends.",
    [
      "JIT (just-in-time) compilation is used in the JVM and .NET.",
      "LLVM-style intermediate representation separates language front ends from target back ends.",
      "Parallelising compilers and auto-vectorisation exploit multicore and SIMD hardware.",
      "Compilers for GPUs and domain-specific languages; link-time optimization.",
      "Cross compilers and optimisation for energy use and security (stack protection)."
    ]);

  /* ---------- 14. Computer Graphics ---------- */
  S("14.1", "Graphics concepts",
    "Raster is a grid of pixels like a photo; vector is lines like a drawing.",
    [
      "A raster display stores a grid of pixels in a frame buffer; a vector display draws lines directly.",
      "Resolution, aspect ratio, refresh rate; frame buffer size = width x height x bits per pixel.",
      "Colour models: RGB (additive), CMY/CMYK (subtractive), HSV.",
      "Display technologies: CRT, LCD, LED, plasma.",
      "Applications: CAD, games, visualisation, GUI, simulation."
    ]);
  S("14.2", "Input devices and techniques",
    "Input devices turn human actions into coordinates.",
    [
      "Locators: mouse, trackball, joystick, touch screen, digitizer/tablet, light pen.",
      "Keyboard for text, scanner for images, data glove and motion capture for 3D.",
      "Interaction techniques: pointing, rubber-banding, dragging, picking, menus.",
      "Logical input classes: locator, stroke, valuator, choice, pick, string.",
      "Feedback and constraints such as grid snapping improve accuracy."
    ]);
  S("14.3", "Basic raster graphics algorithms and primitives",
    "Bresenham picks each next pixel with an integer error term: no floats, no rounding.",
    [
      "DDA steps along the larger axis with floating-point increments and rounding.",
      "Bresenham line: p0 = 2dy - dx; if p < 0 plot (x+1, y) and p += 2dy; else plot (x+1, y+1) and p += 2dy - 2dx.",
      "Midpoint circle algorithm uses 8-way symmetry; ellipse uses 4-way symmetry.",
      "Primitives: point, line, circle, polygon, text.",
      "Anti-aliasing reduces jagged edges."
    ]);
  S("14.4", "Scan conversion",
    "Scan conversion turns geometry into pixels, row by row.",
    [
      "It converts shapes to pixel intensities in the frame buffer.",
      "Polygon filling: scan-line (edge table, active edge list), flood fill, boundary fill.",
      "Inside-outside tests: even-odd rule and winding number rule.",
      "Flood fill uses 4-connected or 8-connected neighbours.",
      "Characters are generated from bitmap or outline fonts."
    ]);
  S("14.5", "Graphics hardware",
    "The frame buffer is the canvas; the video controller is the painter that keeps refreshing it.",
    [
      "A raster system has a CPU, display processor/GPU, frame buffer, video controller and monitor.",
      "Refresh rate (for example 60 Hz); interlaced vs non-interlaced scanning.",
      "A GPU is a massively parallel pipeline for transformation, shading and rasterization.",
      "A colour look-up table (palette) reduces frame-buffer size.",
      "Hard-copy devices: plotters and printers."
    ]);
  S("14.6", "2D geometrical transformations and viewing",
    "Homogeneous 3x3 matrices let translate, rotate and scale be multiplied together.",
    [
      "Basic transformations: translation (tx, ty), scaling (sx, sy), rotation (theta), reflection, shear.",
      "Homogeneous coordinates (x, y, 1) make translation a matrix; composite transforms are matrix products and the order matters.",
      "Rotation about a point = translate to origin, rotate, translate back.",
      "Window-to-viewport mapping converts world to device coordinates.",
      "Clipping: Cohen-Sutherland (4-bit outcode: Top, Bottom, Right, Left), Liang-Barsky, Sutherland-Hodgman for polygons."
    ]);
  S("14.7", "3D geometry and viewing",
    "Add one axis and use 4x4 matrices.",
    [
      "3D transformations use 4x4 homogeneous matrices, with rotation about the x, y or z axis.",
      "Viewing pipeline: model, world, view, projection, screen coordinates.",
      "The camera is defined by eye position, look-at point and up vector.",
      "Clipping is done against the view volume (frustum or box).",
      "3D object representations: polygon meshes, Bezier and spline surfaces, solids."
    ]);
  S("14.8", "Hierarchical modeling",
    "The parent moves and the children follow.",
    [
      "Models are trees (scene graphs) of parts; a child's transformation is relative to its parent.",
      "Transformations are concatenated down the hierarchy using a matrix stack (push and pop).",
      "Examples: robot arm, solar system.",
      "Instancing reuses one symbol many times with different transformations.",
      "It saves storage and simplifies animation."
    ]);
  S("14.9", "Projections",
    "Perspective is the eye or camera (far looks small); orthographic is the engineer's drawing (true size).",
    [
      "Parallel projection (orthographic, oblique: cavalier and cabinet) preserves size and parallel lines.",
      "Perspective projection makes distant objects smaller and has vanishing points (1-point, 2-point, 3-point).",
      "Perspective uses a centre of projection; parallel uses a direction of projection.",
      "Orthographic gives top, front and side views; isometric is an axonometric projection.",
      "Projection matrices are in homogeneous form; perspective divides by w."
    ]);
  S("14.10", "Hidden surface removal",
    "Z-buffer: for every pixel remember the nearest thing seen so far.",
    [
      "Back-face culling removes polygons facing away from the viewer (normal . view test).",
      "Z-buffer (depth buffer) compares depth per pixel: simple but memory heavy.",
      "Painter's algorithm sorts polygons far to near and draws in that order; cyclic overlap is a problem.",
      "Other methods: scan-line, area subdivision (Warnock), BSP tree.",
      "Object-space vs image-space algorithms."
    ]);
  S("14.11", "Shading and rendering",
    "Gouraud blends colours across a polygon; Phong blends surface normals and relights each pixel.",
    [
      "Illumination model: ambient + diffuse (Lambert, N.L) + specular (Phong, (R.V)^n).",
      "Flat shading: one colour per polygon; Gouraud interpolates vertex intensities; Phong interpolates normals (better highlights, costlier).",
      "Ray tracing follows rays from the eye to give reflection, refraction and shadows; radiosity handles diffuse inter-reflection.",
      "Texture mapping and bump mapping add surface detail.",
      "Transparency and fog add realism."
    ]);

  /* ---------- 15. Emerging Technology and Electives ---------- */
  S("15.1", "Modeling and simulation",
    "Simulation is a rehearsal of reality on a computer.",
    [
      "A model is a simplified representation; simulation runs it over time.",
      "Types: discrete-event, continuous, Monte Carlo, agent-based.",
      "Steps: define the problem, build the model, verify and validate, run experiments, analyse results.",
      "Needs random number generators (LCG) and statistical analysis.",
      "Used when real experiments are costly or dangerous (weather, networks, traffic)."
    ]);
  S("15.2", "Parallel and distributed computing",
    "Flynn: Single or Multiple Instruction stream x Single or Multiple Data stream gives SISD, SIMD, MISD, MIMD.",
    [
      "Parallel computing: many processors cooperate on one task; distributed computing: independent computers over a network.",
      "Amdahl's law: S = 1 / ((1 - P) + P/N); the serial part limits speedup.",
      "Architectures: SMP, NUMA, clusters, grids, GPUs.",
      "Programming models: threads, OpenMP, MPI, MapReduce.",
      "Issues: synchronisation, load balancing, communication overhead."
    ]);
  S("15.3", "High speed networks",
    "ATM uses small fixed 53-byte cells so switching can be fast.",
    [
      "ATM: fixed 53-byte cells (5 header + 48 payload), virtual circuits, QoS.",
      "Technologies: Gigabit/10G Ethernet, Fibre Channel, SONET/SDH, Frame Relay.",
      "MPLS labels packets for fast forwarding.",
      "QoS techniques: IntServ, DiffServ, traffic shaping (leaky bucket, token bucket).",
      "Wireless: 4G LTE, 5G, Wi-Fi 6."
    ]);
  S("15.4", "Artificial neural network and computer vision",
    "A neuron is a weighted vote plus a threshold.",
    [
      "Neuron: output = f(sum of wi xi + b); activations are step, sigmoid, ReLU.",
      "Perceptron (single layer, linearly separable problems); multilayer network trained by backpropagation with gradient descent.",
      "CNN for images: convolution, pooling, fully connected layers.",
      "Vision tasks: classification, detection, segmentation, tracking.",
      "Overfitting is reduced with regularisation, dropout and more data."
    ]);
  S("15.5", "Adaptive web technology",
    "A web that adapts to you: your profile changes what you see.",
    [
      "Adaptive hypermedia changes content, navigation and presentation according to a user model.",
      "User profiles come from explicit input or observed behaviour (clicks).",
      "Recommender systems: content-based and collaborative filtering.",
      "Techniques: personalisation, adaptive navigation, cookies.",
      "Concerns: privacy and filter bubbles."
    ]);
  S("15.6", "Software architecture",
    "Architecture is the building plan drawn before the bricks.",
    [
      "It defines the components, connectors and constraints of a system.",
      "Styles: layered, client-server, pipe-and-filter, MVC, event-driven, microservices, SOA.",
      "Quality attributes: performance, scalability, security, modifiability.",
      "Documented through views (4+1 view model) and UML.",
      "Trade-offs between qualities are analysed (for example ATAM)."
    ]);
  S("15.7", "Distributed object technology (ORB, DCOM)",
    "An ORB is a post office for objects: you call, it delivers across machines and languages.",
    [
      "CORBA: the ORB lets objects invoke methods across networks, languages and operating systems using IDL, client stubs and server skeletons.",
      "DCOM is Microsoft's extension of COM across a network (Windows-based).",
      "Both use proxies/stubs, marshalling and a registry.",
      "Alternatives: Java RMI, SOAP web services, REST.",
      "The main goal is location transparency of objects."
    ]);
  S("15.8", "Speech signal processing",
    "Sound becomes numbers, numbers become features, features become words.",
    [
      "Steps: sampling (8-16 kHz), pre-emphasis, framing, feature extraction (MFCC), recognition.",
      "Recognition models: HMM, DTW, neural networks.",
      "Speech synthesis (text-to-speech): concatenative, parametric, neural.",
      "Also speaker recognition and speech coding (LPC).",
      "Challenges: background noise and accents."
    ]);
  S("15.9", "Cryptography and network security",
    "Encrypt with the receiver's PUBLIC key; sign with your own PRIVATE key.",
    [
      "Symmetric (DES 56-bit key, AES 128/192/256) is fast; asymmetric (RSA, ECC) handles key exchange and signatures.",
      "Hashes (MD5, SHA) give integrity; a digital signature gives authentication and non-repudiation.",
      "CIA triad; attacks: sniffing, spoofing, man-in-the-middle, DoS, phishing.",
      "Protocols: SSL/TLS, IPsec, SSH, PGP; VPN.",
      "Firewalls (packet filter, proxy, stateful), IDS/IPS and PKI certificates."
    ]);
  S("15.10", "E-commerce",
    "B2B, B2C, C2C, G2C: who sells to whom.",
    [
      "Models: B2B, B2C, C2C, G2C/G2B, m-commerce.",
      "Payment: cards, e-wallets, internet banking, payment gateways.",
      "Security: SSL, digital signatures, SET.",
      "Components: catalogue, shopping cart, payment, order fulfilment.",
      "Issues: trust, fraud and the legal framework (in Nepal the Electronic Transactions Act 2063)."
    ]);
  S("15.11", "Software project management",
    "Time, cost and scope form a triangle you must balance.",
    [
      "Estimation: COCOMO and function points; scheduling: Gantt, PERT/CPM and the critical path.",
      "Team organisation, staffing and communication.",
      "Risk, quality and configuration management.",
      "Monitoring with earned value and status reports.",
      "Tools: MS Project, Jira."
    ]);
  S("15.12", "Embedded systems",
    "An embedded system is a computer hidden inside a device with one job.",
    [
      "Dedicated function, real-time constraints, limited memory and power.",
      "Components: microcontroller (8051, AVR, ARM), sensors, actuators, ADC/DAC.",
      "RTOS (for example FreeRTOS); hard vs soft real time; interrupt-driven design.",
      "Interfaces: UART, SPI, I2C, GPIO.",
      "Examples: washing machine, ATM, pacemaker, IoT devices."
    ]);
  S("15.13", "Image processing",
    "An image is a matrix of numbers that you can filter.",
    [
      "A digital image is a 2D array of pixels created by sampling and quantisation.",
      "Enhancement: histogram equalisation, contrast stretching; filters: low-pass smooths, high-pass sharpens, median removes salt-and-pepper noise.",
      "Edge detection: Sobel, Prewitt, Canny; segmentation: thresholding, region growing.",
      "Compression: lossless (RLE, Huffman) vs lossy (JPEG using DCT).",
      "Morphology: erosion and dilation."
    ]);
  S("15.14", "Multimedia",
    "Multimedia is text + audio + image + video, compressed to fit.",
    [
      "Media types: text, images, audio, video, animation, with interactivity.",
      "Compression: lossless (Huffman, LZW) and lossy (JPEG, MP3, MPEG).",
      "Formats: JPEG, PNG, MP3, MP4, WAV.",
      "Video uses frames (I, P, B in MPEG) and a frame rate; streaming uses RTP/RTSP.",
      "Needs QoS: enough bandwidth, low delay and low jitter."
    ]);
  S("15.15", "Expert system",
    "An expert system is an expert in a box: knowledge base + inference engine + user interface.",
    [
      "Components: knowledge base, inference engine, working memory, explanation facility, user interface, knowledge acquisition module.",
      "Rule-based IF-THEN knowledge with forward and backward chaining.",
      "Uncertainty is handled by certainty factors or fuzzy logic.",
      "Examples: MYCIN (medical diagnosis), DENDRAL; tools: CLIPS, Prolog.",
      "Limitations: narrow domain and the knowledge-acquisition bottleneck."
    ]);
  S("15.16", "GIS / Remote sensing / GPS",
    "GPS needs 4 satellites because x, y, z and the clock error are 4 unknowns, so 4 equations.",
    [
      "GIS captures, stores, analyses and displays spatial data as raster and vector layers.",
      "Remote sensing gathers information from a distance with satellite or aerial sensors (passive vs active).",
      "GPS uses trilateration from satellite signals; at least 4 satellites give 3D position and time.",
      "Applications: land use, disaster management, navigation, agriculture, urban planning.",
      "Data: coordinates, map projections, attribute tables; software such as QGIS and ArcGIS."
    ]);
})();
