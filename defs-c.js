// Definitions for Section C (topics 11-15). Format: "Term|definition"
(function () {
  function D(code, list) { window.DEFS[code] = list.map(function (x) { var i = x.indexOf("|"); return [x.slice(0, i), x.slice(i + 1)]; }); }

  D("11.1", [
    "Search|Finding a sequence of actions that leads from a start state to a goal state.",
    "Uninformed search|Search that uses no knowledge of the goal's direction (BFS, DFS).",
    "Heuristic search|Search guided by an estimate of the cost to the goal (greedy, A*).",
    "A* algorithm|A search algorithm that expands the node with the least f(n) = g(n) + h(n): cost so far plus estimated cost to go.",
    "Heuristic|An informed estimate of how close a state is to the goal."
  ]);
  D("11.2", [
    "Natural language processing|Making computers understand and generate human language.",
    "Parsing|Analysing a sentence to find its grammatical structure.",
    "Syntax|The structure (grammar) of a sentence.",
    "Semantics|The meaning of a sentence.",
    "Pragmatics|Meaning in context, including the speaker's intent."
  ]);
  D("11.3", [
    "Game playing|Programs that choose moves in games against an opponent.",
    "Minimax|A game-search algorithm that assumes the opponent plays best: MAX picks the highest value, MIN the lowest.",
    "Alpha-beta pruning|An optimisation of minimax that skips branches that cannot change the result, giving the same answer faster.",
    "Evaluation function|A score for how good a non-final game position is."
  ]);
  D("11.4", [
    "Machine learning|Programs that improve at a task from data or experience.",
    "Supervised learning|Learning from labelled examples to predict labels (classification, regression).",
    "Unsupervised learning|Finding structure in unlabelled data (clustering).",
    "Reinforcement learning|Learning by trial and error to maximise reward.",
    "Overfitting|A condition in which a model memorises the training data and performs poorly on new data."
  ]);
  D("11.5", [
    "Automated reasoning|Using a computer to derive conclusions from stored facts and rules.",
    "Propositional logic|Logic of true/false statements joined by AND, OR, NOT and IMPLIES.",
    "Predicate logic|Logic with objects, predicates and quantifiers (for all, there exists).",
    "Resolution|An inference rule that proves a statement by deriving a contradiction from its negation.",
    "Modus ponens|An inference rule: from P and P -> Q, conclude Q."
  ]);
  D("11.6", [
    "Planning|Finding a sequence of actions that achieves a goal from an initial state.",
    "STRIPS|A planning language that describes actions by preconditions, add list and delete list.",
    "State-space planning|Searching through states by applying actions.",
    "Partial-order planning|Planning where the order of actions is fixed only when necessary."
  ]);
  D("11.7", [
    "Computer vision|Making computers extract meaning from images and video.",
    "Robotics|Designing machines that sense, decide and act in the physical world.",
    "Edge detection|Finding sharp changes in brightness that mark object boundaries.",
    "Sensor|A device that measures the environment (camera, lidar, sonar).",
    "Actuator|A device that makes the robot move (motor, gripper)."
  ]);

  D("12.1", [
    "Language|A set of strings over an alphabet.",
    "Grammar|A set of rules (G = V, T, P, S) that generates the strings of a language.",
    "BNF|Backus-Naur Form: a notation for writing grammar rules like <expr> ::= <expr> + <term>.",
    "Alphabet|A finite set of symbols.",
    "Derivation|A sequence of applications of production rules, from the start symbol, that produces a string."
  ]);
  D("12.2", [
    "DFA|Deterministic finite automaton: a finite automaton with exactly one move for each state and input symbol.",
    "NFA|Non-deterministic finite automaton: a finite automaton that may have several or no moves for a state and symbol.",
    "Regular expression|A compact pattern that describes a regular language using union, concatenation and star.",
    "Regular grammar|A grammar whose rules are A -> aB or A -> a; it generates exactly the regular languages."
  ]);
  D("12.3", [
    "Closure property|A property of a class of languages: applying an operation to languages in the class gives a language that is still in the class.",
    "Regular language closure|Regular languages are closed under union, concatenation, star, complement and intersection.",
    "Homomorphism|A mapping that replaces each symbol of a string by a string; regular languages are closed under it."
  ]);
  D("12.4", [
    "Pigeonhole principle|If more than n items are put into n boxes, some box holds at least two.",
    "Pumping lemma (regular)|Any long string in a regular language can be split x y z so that x y^i z is also in the language.",
    "Use of the lemma|A proof method: to show a language is NOT regular, assume it is regular and show that no split of a long string can be pumped."
  ]);
  D("12.5", [
    "CFG|Context-free grammar: every rule has a single non-terminal on the left (A -> alpha).",
    "Parsing|Finding the derivation or parse tree of a string for a grammar.",
    "Ambiguity|A grammar is ambiguous if some string has two different parse trees.",
    "PDA|Pushdown automaton: a finite automaton with a stack.",
    "NPDA|Non-deterministic PDA; it is equivalent in power to a CFG."
  ]);
  D("12.6", [
    "Pumping lemma (CFL)|Any long string s in a context-free language can be split u v w x y so that u v^i w x^i y is in the language.",
    "Condition|The two requirements of the context-free pumping lemma: |v x| > 0 and |v w x| <= p.",
    "Use|The way the context-free pumping lemma is applied: to prove that a language such as a^n b^n c^n is not context-free."
  ]);
  D("12.7", [
    "Turing machine|A finite control with an infinite tape that reads, writes and moves left or right; the model of any algorithm.",
    "Tape|The infinite memory of a Turing machine, divided into cells.",
    "Halting|The event in which a Turing machine reaches an accepting or rejecting state and stops.",
    "Universal Turing machine|A Turing machine that can simulate any other Turing machine."
  ]);
  D("12.8", [
    "Recursively enumerable language|A language for which a Turing machine accepts every string in it (it may loop on others).",
    "Recursive language|A language for which a Turing machine always halts with accept or reject (decidable).",
    "Unrestricted grammar|A type 0 grammar with no limits on rules; it generates exactly the recursively enumerable languages."
  ]);
  D("12.9", [
    "Chomsky hierarchy|Four grammar types: regular (3), context-free (2), context-sensitive (1), unrestricted (0).",
    "Undecidable problem|A problem for which no algorithm can always give a correct yes or no answer.",
    "Halting problem|Deciding whether a given program halts on a given input; it is undecidable.",
    "Church's thesis|Anything that can be computed by an algorithm can be computed by a Turing machine."
  ]);
  D("12.10", [
    "Complexity theory|The study of how much time and space problems need.",
    "Class P|The class of problems solvable in polynomial time by a deterministic machine.",
    "Class NP|The class of problems whose solution can be verified in polynomial time.",
    "NP-complete|The class of the hardest problems in NP; if one of them has a polynomial algorithm, all of NP does.",
    "P versus NP|The open question whether every problem verifiable quickly can also be solved quickly."
  ]);

  D("13.1", [
    "Compiler|A program that translates a whole source program into target (machine) code.",
    "Front end|The analysis part of a compiler: lexical, syntax and semantic analysis, plus intermediate code.",
    "Back end|The synthesis part of a compiler: optimisation and code generation.",
    "Symbol table|A table that stores the names in the program and their attributes.",
    "Interpreter|A program that executes source code statement by statement without producing a target program."
  ]);
  D("13.2", [
    "Lexical analyzer (scanner)|Reads the characters of the source and groups them into tokens.",
    "Token|A basic unit such as a keyword, identifier, number or operator.",
    "Lexeme|The actual character string that matches a token.",
    "Pattern|The rule (often a regular expression) that describes the lexemes of a token."
  ]);
  D("13.3", [
    "Top-down parsing|A parsing method that builds the parse tree from the start symbol down to the tokens (recursive descent, LL(1)).",
    "Bottom-up parsing|A parsing method that builds the tree from the tokens up to the start symbol by reductions (shift-reduce, LR).",
    "LL(1) parser|A top-down parser that reads left to right and builds a leftmost derivation, using one lookahead symbol.",
    "LR parser|A bottom-up parser that reads left to right and builds a rightmost derivation in reverse."
  ]);
  D("13.4", [
    "Syntax-directed translation|Attaching semantic rules to grammar productions so translation happens during parsing.",
    "Attribute|A value attached to a grammar symbol.",
    "Synthesized attribute|An attribute whose value is computed from the children of a node.",
    "Inherited attribute|An attribute whose value is computed from the parent or siblings of a node."
  ]);
  D("13.5", [
    "Type checking|Verifying that operations are applied to compatible types.",
    "Static typing|A type system in which types are checked at compile time.",
    "Dynamic typing|A type system in which types are checked at run time.",
    "Type conversion|Changing a value from one type to another, implicitly (coercion) or explicitly (cast)."
  ]);
  D("13.6", [
    "Run-time storage|Organising memory for a running program: code, static data, stack and heap.",
    "Activation record|The stack frame of a function call, holding parameters, locals and the return address.",
    "Stack allocation|Allocation of memory for function calls on the stack; it is freed automatically on return.",
    "Heap allocation|Allocation of memory requested at run time; it is released explicitly or by garbage collection."
  ]);
  D("13.7", [
    "Intermediate code|A machine-independent representation between source and target code.",
    "Three-address code|Instructions with at most three operands, such as t1 = a + b.",
    "Syntax tree|A tree that shows the structure of an expression or statement.",
    "Quadruple|A record (operator, arg1, arg2, result) that stores three-address code."
  ]);
  D("13.8", [
    "Code optimization|Improving code to run faster or use less memory without changing its meaning.",
    "Data-flow analysis|Collecting information about how values flow through a program, to enable optimisation.",
    "Common sub-expression elimination|An optimisation that computes a repeated expression only once.",
    "Dead-code elimination|An optimisation that removes code whose result is never used.",
    "Loop optimization|An optimisation that moves unchanging calculations out of loops or reduces their cost."
  ]);
  D("13.9", [
    "JIT compilation|Just-in-time compilation: translating bytecode to machine code while the program runs.",
    "Cross compiler|A compiler that runs on one machine and produces code for another.",
    "Bytecode|A compact intermediate code executed by a virtual machine (JVM).",
    "Compiler-compiler|A tool such as Yacc that generates a parser from a grammar."
  ]);

  D("14.1", [
    "Computer graphics|Creating and manipulating pictures using a computer.",
    "Pixel|The smallest addressable dot of a raster image.",
    "Raster display|A display that draws the picture as a grid of pixels.",
    "Resolution|The number of pixels across and down the display.",
    "Frame buffer|Memory that holds the colour of every pixel on the screen."
  ]);
  D("14.2", [
    "Input device|Hardware that lets the user give input to graphics (mouse, light pen, tablet).",
    "Locator|An input device or technique that gives a position (mouse, tablet).",
    "Picking|Selecting a displayed object by pointing at it.",
    "Rubber-banding|A technique that shows a line or shape stretching live as the pointer moves."
  ]);
  D("14.3", [
    "Raster graphics|Pictures made of pixels.",
    "Output primitive|A basic shape the system can draw: point, line, circle, polygon.",
    "DDA algorithm|A line-drawing algorithm that steps in small equal increments using floating-point arithmetic.",
    "Bresenham's algorithm|A line-drawing algorithm that uses only integer additions and a decision parameter.",
    "Midpoint circle algorithm|A circle-drawing algorithm that uses symmetry and an integer decision variable."
  ]);
  D("14.4", [
    "Scan conversion|Turning geometric shapes into the pixels that represent them.",
    "Scan-line fill|A polygon-filling method that fills row by row between pairs of edge crossings.",
    "Flood / boundary fill|A region-filling method that spreads from a seed pixel to its neighbours.",
    "Aliasing|The jagged-edge distortion caused by sampling a smooth shape on a pixel grid.",
    "Anti-aliasing|A technique that smooths jagged edges by blending pixel colours."
  ]);
  D("14.5", [
    "CRT|Cathode Ray Tube: an electron beam strikes phosphor to make light.",
    "LCD|Liquid Crystal Display: light passes through liquid-crystal pixels.",
    "Refresh rate|How many times per second the screen is redrawn.",
    "GPU|Graphics Processing Unit: a processor specialised for graphics calculations.",
    "Vector display|Draws lines directly rather than as pixels."
  ]);
  D("14.6", [
    "Translation|A transformation that moves an object by adding an offset (dx, dy) to every point.",
    "Scaling|A transformation that makes an object bigger or smaller by multiplying coordinates by factors.",
    "Rotation|A transformation that turns an object by an angle about a point.",
    "Homogeneous coordinates|A coordinate representation (x, y, 1) that makes all transformations matrix multiplications.",
    "Window and viewport|The window selects the world region to show; the viewport is where it appears on the screen.",
    "Clipping|Removing the parts of a picture outside the window (Cohen-Sutherland for lines)."
  ]);
  D("14.7", [
    "3D transformation|Translation, scaling and rotation in three dimensions using 4 x 4 matrices.",
    "Viewing pipeline|The steps that take 3D world coordinates to a 2D screen image.",
    "View volume|The 3D region that is visible and projected to the screen.",
    "Camera (eye) coordinates|A coordinate system with the viewer at the origin looking along an axis."
  ]);
  D("14.8", [
    "Hierarchical modeling|Building complex objects from parts arranged in a tree, where moving a parent moves its children.",
    "Scene graph|A tree of objects and transformations that describes a whole scene.",
    "Instance|A reused copy of a basic object placed with its own transformation."
  ]);
  D("14.9", [
    "Projection|Mapping 3D points onto a 2D plane.",
    "Parallel (orthographic) projection|A projection in which the projectors are parallel, so sizes are preserved.",
    "Perspective projection|A projection in which the projectors meet at the eye, so far objects look smaller.",
    "Vanishing point|The point where parallel lines appear to meet in perspective."
  ]);
  D("14.10", [
    "Hidden surface removal|Finding which surfaces are visible and which are blocked by others.",
    "Z-buffer (depth buffer)|A buffer that stores the depth of each pixel and keeps the nearest surface.",
    "Back-face culling|A technique that discards polygons that face away from the viewer.",
    "Painter's algorithm|A hidden-surface algorithm that draws surfaces from farthest to nearest so near ones cover far ones."
  ]);
  D("14.11", [
    "Shading|Calculating the colour of a surface from light and material.",
    "Rendering|Producing the final image from a 3D model, lights and camera.",
    "Flat shading|A shading method that uses one colour for each whole polygon.",
    "Gouraud shading|A shading method that computes colour at the vertices and interpolates across the polygon.",
    "Phong shading|A shading method that interpolates normals across the polygon and lights each pixel, giving smooth highlights.",
    "Ray tracing|A rendering technique that follows rays of light from the eye through each pixel to find reflections, shadows and refraction."
  ]);

  D("15.1", [
    "Model|A simplified representation of a real system.",
    "Simulation|Running a model over time to study how the system behaves.",
    "Discrete-event simulation|A simulation that changes state only at specific event times.",
    "Monte Carlo method|A method that uses repeated random sampling to estimate results."
  ]);
  D("15.2", [
    "Parallel computing|Many processors working on one problem at the same time.",
    "Distributed computing|Separate computers connected by a network cooperating on a task.",
    "Amdahl's law|A law stating that speed-up is limited by the serial part: S = 1 / ((1 - P) + P / N).",
    "Flynn's classification|A classification of computers into SISD, SIMD, MISD and MIMD by the number of instruction and data streams."
  ]);
  D("15.3", [
    "High-speed network|A network with very high bandwidth (hundreds of Mbps to Gbps).",
    "ATM|Asynchronous Transfer Mode: switching of small fixed 53-byte cells.",
    "Gigabit Ethernet|Ethernet running at 1 Gbps.",
    "Optical fibre|A cable that carries data as light with very high bandwidth and low loss."
  ]);
  D("15.4", [
    "Artificial neural network|A network of simple connected units (neurons) with weights that learn from examples.",
    "Perceptron|The simplest neuron: weighted sum of inputs passed through a threshold.",
    "Backpropagation|A training method that sends the output error backwards to adjust the weights.",
    "Computer vision|Enabling computers to understand images and video."
  ]);
  D("15.5", [
    "Adaptive web technology|Web systems that change content or layout to suit each user.",
    "Personalization|Tailoring content to a user's profile and behaviour.",
    "Recommender system|Suggests items a user is likely to want, based on similar users or items.",
    "User profile|A record of a user's interests and behaviour."
  ]);
  D("15.6", [
    "Software architecture|The high-level structure of a system: its components and how they connect.",
    "Layered architecture|An architecture in which components are arranged in layers and each layer uses the layer below.",
    "Client-server architecture|An architecture in which clients request services from central servers.",
    "MVC|Model-View-Controller: separates data, display and user input handling."
  ]);
  D("15.7", [
    "Distributed object|An object that can be called from another machine across a network.",
    "ORB|Object Request Broker: the middleware that finds remote objects and passes calls between them.",
    "CORBA|A standard for ORBs that lets objects in different languages communicate.",
    "DCOM|Microsoft's Distributed Component Object Model for calling components on other machines."
  ]);
  D("15.8", [
    "Speech signal processing|Analysing and generating speech signals with a computer.",
    "Speech recognition|Converting spoken words into text.",
    "Speech synthesis|Producing artificial speech from text.",
    "Formant|A resonance frequency of the vocal tract that identifies a vowel."
  ]);
  D("15.9", [
    "Cryptography|The science of protecting information by encoding it.",
    "Symmetric encryption|Encryption in which the same secret key encrypts and decrypts (DES, AES).",
    "Asymmetric encryption|Encryption in which a public key encrypts and a private key decrypts (RSA).",
    "Digital signature|A value made with the sender's private key that proves origin and integrity.",
    "Hash function|A one-way function that turns any data into a fixed-size digest (SHA).",
    "Firewall|A system that filters network traffic by rules."
  ]);
  D("15.10", [
    "E-commerce|Buying and selling goods and services over the Internet.",
    "B2B / B2C|Business-to-business and business-to-consumer commerce.",
    "Payment gateway|A service that securely authorises online card payments.",
    "SSL/TLS|Protocols that encrypt the connection between browser and server."
  ]);
  D("15.11", [
    "Software project management|Planning, scheduling, estimating and controlling a software project.",
    "Work breakdown structure|A division of a project into smaller tasks.",
    "Critical path|The longest sequence of dependent tasks that decides the project duration.",
    "Risk management|Identifying, assessing and reducing threats to the project."
  ]);
  D("15.12", [
    "Embedded system|A computer built into a device to perform one dedicated function.",
    "Microcontroller|A single chip with CPU, memory and I/O for control tasks.",
    "RTOS|Real-time operating system: guarantees tasks finish within deadlines.",
    "Firmware|Software stored permanently in the device's ROM or flash."
  ]);
  D("15.13", [
    "Digital image|A grid of pixels, each with an intensity or colour value.",
    "Image enhancement|Improving an image's look, such as contrast or sharpness.",
    "Histogram equalization|A technique that spreads pixel intensities to increase contrast.",
    "Segmentation|Dividing an image into meaningful regions.",
    "Image compression|Reducing the file size of an image (JPEG lossy, PNG lossless)."
  ]);
  D("15.14", [
    "Multimedia|Combination of text, images, audio, video and animation.",
    "Compression|Reducing data size, lossless (exact) or lossy (some detail lost).",
    "MPEG|A family of standards for compressing video and audio.",
    "Streaming|A method of playing media while it downloads rather than after."
  ]);
  D("15.15", [
    "Expert system|A program that uses an expert's knowledge to give advice in a narrow field.",
    "Knowledge base|The stored facts and rules of the expert system.",
    "Inference engine|The part that applies rules to the facts to reach conclusions.",
    "Forward chaining|A reasoning method that starts from known facts and applies rules to reach conclusions.",
    "Backward chaining|A reasoning method that starts from a goal and works back to the facts that support it."
  ]);
  D("15.16", [
    "GIS|Geographic Information System: stores, analyses and displays data tied to locations.",
    "Remote sensing|Collecting information about the earth from a distance with satellites or aircraft.",
    "GPS|Global Positioning System: gives position from the timing of signals from satellites.",
    "Raster / vector data|Raster stores the map as a grid of cells; vector stores points, lines and polygons."
  ]);
})();
