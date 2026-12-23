// "Explain in simple words" text for Section C (topics 11-15). Format: "Term|explanation".
(function () {
  function E(code, list) { window.EXPL[code] = list.map(function (x) { var i = x.indexOf("|"); return [x.slice(0, i), x.slice(i + 1)]; }); }

  E("11.1", [
    "Search|Many AI problems (a route, a puzzle) can be solved by trying sequences of moves from the start until the goal is reached. Search is the method for exploring those possibilities.",
    "Uninformed search|The program knows nothing about which direction is promising, so it tries blindly: BFS goes level by level and DFS goes deep first.",
    "Heuristic search|Uses a rule-of-thumb estimate of how close a state is to the goal, so it explores the promising paths first.",
    "A* algorithm|Chooses the node with the lowest f = g + h, where g is the cost already spent and h is the estimated cost still to go. It finds the best path if h never over-estimates.",
    "Heuristic|An educated guess of the remaining distance (or cost) to the goal, used to guide the search."
  ]);
  E("11.2", [
    "Natural language processing|Teaching computers to understand and produce human languages such as English or Nepali, for translation, chatbots and voice assistants.",
    "Parsing|Working out the grammatical structure of a sentence: which word is the subject, verb and object.",
    "Syntax|Whether a sentence is built correctly according to the grammar.",
    "Semantics|What the sentence actually means.",
    "Pragmatics|What the sentence means in the situation: 'Can you pass the salt?' is really a request, not a question about ability."
  ]);
  E("11.3", [
    "Game playing|Games such as chess are searched as trees of moves, and the program picks the move that leads to the best outcome against a clever opponent.",
    "Minimax|MAX (you) picks the move with the highest value and MIN (opponent) picks the lowest. Values are passed up from the leaves to find the best move.",
    "Alpha-beta pruning|While running minimax, it skips branches that cannot affect the final decision. The answer is the same, but far fewer positions are checked.",
    "Evaluation function|When the game is too big to search to the end, a score estimates how good a position is."
  ]);
  E("11.4", [
    "Machine learning|Instead of writing rules by hand, give the computer many examples and let it find the rules itself.",
    "Supervised learning|Learning with a teacher: each training example has the right answer (label). Examples: spam detection and price prediction.",
    "Unsupervised learning|No answers are given. The program finds groups or patterns by itself, such as grouping customers by buying habits.",
    "Reinforcement learning|Learning by trying actions and receiving rewards or penalties, like training a dog or a game-playing program.",
    "Overfitting|The model memorises the training examples, including their noise, so it fails on new data, like a student who memorises answers but cannot solve new questions."
  ]);
  E("11.5", [
    "Automated reasoning|The computer is given facts and rules and works out new facts logically.",
    "Propositional logic|Deals with whole statements that are true or false, linked by AND, OR, NOT and IF-THEN.",
    "Predicate logic|Extends propositional logic with objects, properties and quantifiers: 'for all x, if x is a human then x is mortal'.",
    "Resolution|A proof method: assume the opposite of what you want to prove and show that it leads to a contradiction.",
    "Modus ponens|If 'P' is true and 'if P then Q' is true, then Q is true."
  ]);
  E("11.6", [
    "Planning|Finding the list of actions that takes the world from the present state to the goal state, such as the steps a robot takes to stack blocks.",
    "STRIPS|A way of writing actions: what must be true before (preconditions), what becomes true (add list) and what becomes false (delete list).",
    "State-space planning|Search through the possible states by applying actions until the goal is reached.",
    "Partial-order planning|Does not fix the order of actions unless it matters, so independent actions can be done in any order."
  ]);
  E("11.7", [
    "Computer vision|Making a computer understand pictures, such as recognising faces or reading number plates.",
    "Robotics|Machines that sense the world, decide what to do and act on it.",
    "Edge detection|Finding the lines where brightness changes sharply, which are usually the outlines of objects.",
    "Sensor|The robot's sense organ: camera, lidar, sonar, touch sensor.",
    "Actuator|The robot's muscle: a motor or gripper that makes it move."
  ]);

  E("12.1", [
    "Language|In this subject a language is just a set of strings made from an alphabet.",
    "Grammar|A set of rewriting rules that generates all the strings of a language and only those strings.",
    "BNF|A shorthand for writing grammar rules, widely used to define programming languages: <digit> ::= 0 | 1 | 2.",
    "Alphabet|The finite set of symbols you are allowed to use, such as {0, 1}.",
    "Derivation|Start with the start symbol and keep replacing symbols using the rules until you get a string of terminals."
  ]);
  E("12.2", [
    "DFA|A machine with a fixed number of states that reads a string one symbol at a time. In each state there is exactly one move for each symbol. It accepts if it ends in an accepting state.",
    "NFA|Like a DFA but it may have several choices (or none) for a symbol. It accepts if some path leads to acceptance. It is not more powerful than a DFA but it can be easier to design.",
    "Regular expression|A short formula such as (a|b)*ab that describes a pattern of strings using OR, joining and repeating (*). Text editors and search tools use them.",
    "Regular grammar|A grammar with very restricted rules (A -> aB or A -> a). It describes exactly the languages a DFA can recognise."
  ]);
  E("12.3", [
    "Closure property|If you combine two languages of a type using an operation and always get a language of the same type, the type is closed under the operation.",
    "Regular language closure|Regular languages are closed under union, concatenation, star, complement and intersection, so you can build complex ones from simple ones.",
    "Homomorphism|A rule that replaces every symbol of a string with another string. Regular languages stay regular after it."
  ]);
  E("12.4", [
    "Pigeonhole principle|If you put more items into boxes than there are boxes, some box holds at least 2 items. In automata: a long input visits more states than exist, so some state repeats.",
    "Pumping lemma (regular)|Any long string of a regular language contains a part that can be repeated any number of times (or removed), and the string stays in the language.",
    "Use of the lemma|To show a language is not regular, assume it is, take a long string and show that repeating the 'pumpable' part gives a string outside the language. a^n b^n is a classic example."
  ]);
  E("12.5", [
    "CFG|A grammar in which every rule rewrites a single symbol, A -> something. It can describe nested structures such as balanced brackets and programming-language syntax.",
    "Parsing|Finding out how a string can be derived from the grammar, which builds the parse tree.",
    "Ambiguity|A grammar is ambiguous if one string has two different parse trees, so it can be read in two ways, as in 'a + b * c' without precedence rules.",
    "PDA|A finite automaton with a stack as memory. The stack lets it match things such as the number of a's with b's.",
    "NPDA|The non-deterministic pushdown automaton accepts exactly the context-free languages, the same ones a CFG generates."
  ]);
  E("12.6", [
    "Pumping lemma (CFL)|Any long string of a context-free language can be split into five parts u v w x y, where v and x together can be repeated the same number of times and the string stays in the language.",
    "Condition|The pumped pieces v and x cannot both be empty, and the middle part v w x has length at most p (the pumping length).",
    "Use|Used to prove a language is not context-free: a^n b^n c^n cannot be pumped without upsetting the equal counts."
  ]);
  E("12.7", [
    "Turing machine|A simple model of a computer: a control unit with a tape that is endless. It reads a cell, writes a symbol, moves left or right and changes state. Anything an algorithm can compute, it can compute.",
    "Tape|The unlimited memory, a long row of cells each holding a symbol.",
    "Halting|The machine reaches a final state and stops. Some machines never stop.",
    "Universal Turing machine|One machine that can imitate any other Turing machine when it is given that machine's description as input, which is the idea of a stored-program computer."
  ]);
  E("12.8", [
    "Recursively enumerable language|A Turing machine says 'yes' for every string in the language, but on strings outside it may run forever without answering.",
    "Recursive language|A Turing machine always stops and says yes or no, so membership is decidable.",
    "Unrestricted grammar|Rules have no limits (any string can be rewritten as any string). Such grammars generate exactly the recursively enumerable languages."
  ]);
  E("12.9", [
    "Chomsky hierarchy|Languages ranked by power: regular, context-free, context-sensitive and recursively enumerable, from the weakest machine (finite automaton) to the strongest (Turing machine).",
    "Undecidable problem|No program can answer it correctly for all inputs, however much time it gets.",
    "Halting problem|Given a program and an input, will it ever stop? Turing proved that no algorithm can decide this for every program.",
    "Church's thesis|Whatever can be computed by any reasonable method can be computed by a Turing machine. It is a belief, not a theorem."
  ]);
  E("12.10", [
    "Complexity theory|Asks not only whether a problem can be solved, but how much time and memory it needs.",
    "Class P|The problems that can be solved quickly (in polynomial time), such as sorting and shortest path.",
    "Class NP|Problems where a proposed answer can be checked quickly, even if finding it may be hard, such as Sudoku or the travelling salesman problem.",
    "NP-complete|The hardest problems in NP. If any one of them could be solved quickly, all NP problems could.",
    "P versus NP|The big open question: is every problem whose answer can be checked quickly also quickly solvable? Most experts believe not."
  ]);

  E("13.1", [
    "Compiler|A translator that reads the whole source program and produces an equivalent machine-language program that can be run later.",
    "Front end|The part that understands the source: lexical analysis, syntax analysis, semantic analysis and intermediate code. It depends on the language.",
    "Back end|The part that creates the target code: optimisation and code generation. It depends on the machine.",
    "Symbol table|A table where the compiler records each name (variable, function) with its type and other details, and looks it up in every phase.",
    "Interpreter|Runs the program directly, line by line, without making a separate machine-code file. It is easier to debug but runs slower."
  ]);
  E("13.2", [
    "Lexical analyzer (scanner)|The first phase: it reads the characters and groups them into words (tokens), skipping spaces and comments.",
    "Token|A category of word: keyword, identifier, number, operator.",
    "Lexeme|The actual text matched by a token's pattern; the token names the kind (identifier, number, keyword) and the lexeme is the real characters.",
    "Pattern|The rule that describes which lexemes belong to a token, usually a regular expression such as letter(letter|digit)*."
  ]);
  E("13.3", [
    "Top-down parsing|Start from the start symbol and try to expand the grammar until it matches the input, like building a tree from the root downward (recursive descent, LL(1)).",
    "Bottom-up parsing|Start with the input tokens and combine them into larger groups using the grammar rules in reverse until the start symbol is reached (shift-reduce, LR).",
    "LL(1) parser|Reads the input left to right, builds the leftmost derivation and looks one token ahead to choose the rule.",
    "LR parser|Reads left to right and builds the rightmost derivation in reverse. It is more powerful than LL and is used by tools like Yacc."
  ]);
  E("13.4", [
    "Syntax-directed translation|Each grammar rule is given a small action or formula, so that while the parser recognises the structure, it also computes things such as types or code.",
    "Attribute|An extra value attached to a grammar symbol, such as the type or value of an expression.",
    "Synthesized attribute|Calculated from the children and passed up, like the value of 2+3 coming from 2 and 3.",
    "Inherited attribute|Passed down or sideways from the parent or siblings, like the declared type being passed to each variable in 'int a, b, c'."
  ]);
  E("13.5", [
    "Type checking|The compiler checks that operations make sense for the types involved, and refuses those that do not.",
    "Static typing|Checking is done at compile time, so type errors are found before the program runs (C, Java).",
    "Dynamic typing|Checking is done at run time (Python, JavaScript).",
    "Type conversion|Changing a value from one type to another, either automatically (coercion, int to float) or by the programmer (a cast)."
  ]);
  E("13.6", [
    "Run-time storage|The compiler plans how memory is arranged when the program runs: code area, static data, stack and heap.",
    "Activation record|The block of stack memory made for each function call, holding its parameters, local variables and return address. It disappears when the function returns.",
    "Stack allocation|Memory for function calls is taken from and returned to the top of a stack automatically.",
    "Heap allocation|Memory requested while running (malloc, new) that lasts until freed or collected by the garbage collector."
  ]);
  E("13.7", [
    "Intermediate code|A simple, machine-independent form of the program between the source and the machine code. It allows one front end to be used with many back ends.",
    "Three-address code|Each instruction has at most one operator and three addresses, such as t1 = b * c, then t2 = a + t1.",
    "Syntax tree|A tree that shows the structure of an expression: operators at the nodes and operands as leaves.",
    "Quadruple|A table row (op, arg1, arg2, result) that stores one three-address instruction."
  ]);
  E("13.8", [
    "Code optimization|Making the generated code faster or smaller while keeping its behaviour the same.",
    "Data-flow analysis|Studying how values travel through the program (which assignments reach which uses), to know which optimisations are safe.",
    "Common sub-expression elimination|If a + b is calculated twice, calculate it once and reuse the result.",
    "Dead-code elimination|Remove statements whose results are never used.",
    "Loop optimization|Loops run many times, so move work that does not change (loop-invariant code) outside, or replace slow operations by cheaper ones."
  ]);
  E("13.9", [
    "JIT compilation|Compiling to machine code while the program is running, only for the parts used often, as the Java virtual machine does.",
    "Cross compiler|Runs on one kind of computer but produces code for another, such as building an Android app on a PC.",
    "Bytecode|A compact instruction set for a virtual machine; the same bytecode runs on any computer that has the VM.",
    "Compiler-compiler|A tool that builds parts of a compiler from a description, such as Lex for the scanner and Yacc for the parser."
  ]);

  E("14.1", [
    "Computer graphics|Using a computer to draw, store and change images: games, films, design software and user interfaces.",
    "Pixel|One tiny dot of the picture. The screen is a grid of them.",
    "Raster display|The picture is stored as a grid of pixels, each with its own colour, and the screen draws row by row.",
    "Resolution|The number of pixels across and down. More pixels give a sharper picture.",
    "Frame buffer|A memory area that holds the colour of every pixel; the display reads it again and again to refresh the screen."
  ]);
  E("14.2", [
    "Input device|Lets a person give position, selection or text to a graphics program: mouse, tablet, touch screen, joystick, light pen.",
    "Locator|Gives a position on the screen, such as where you click.",
    "Picking|Choosing an object already on the screen by pointing at it.",
    "Rubber-banding|A line or rectangle that stretches and follows the cursor while you drag, showing what you will get when you release."
  ]);
  E("14.3", [
    "Raster graphics|Pictures stored and drawn as a grid of coloured pixels (photos, screen display).",
    "Output primitive|The simplest shapes from which pictures are built: points, lines, circles, polygons and text.",
    "DDA algorithm|Draws a line by moving a small step along the longer axis each time and rounding the other coordinate. It uses floating-point numbers.",
    "Bresenham's algorithm|Draws the same line using only integer additions and a decision value that says whether to move straight or diagonally. Faster than DDA.",
    "Midpoint circle algorithm|Draws a circle by computing one eighth of it with integers and copying it to the other seven by symmetry."
  ]);
  E("14.4", [
    "Scan conversion|The mathematical shape (a line, a circle) must be turned into the pixels that the screen can show. That conversion is scan conversion.",
    "Scan-line fill|Fills a polygon by going row by row and colouring between pairs of edge crossings.",
    "Flood / boundary fill|Start at a point inside and spread the colour to neighbouring pixels until a boundary (or a different colour) is reached.",
    "Aliasing|Staircase edges on slanted lines because pixels are square and the line is smooth.",
    "Anti-aliasing|Smooths the stair-steps by giving edge pixels an in-between colour."
  ]);
  E("14.5", [
    "Graphics hardware|The devices that produce the picture: the display, the frame buffer and the graphics card.",
    "CRT|An electron beam sweeps the screen and lights coloured phosphor dots. These are the old bulky monitors.",
    "LCD|Liquid crystals act as tiny shutters that let a back light through in different amounts, giving slim, low-power displays.",
    "Refresh rate|How many times per second the whole screen is redrawn. A low rate causes flicker.",
    "GPU|A processor with thousands of small cores for graphics work, which does the same calculation on many pixels at once.",
    "Vector display|Draws the lines directly with the beam instead of filling in pixels, used in early CAD systems."
  ]);
  E("14.6", [
    "Translation|Slide a shape: add the same shift to the x and y of every point.",
    "Scaling|Make a shape bigger or smaller: multiply x and y by scale factors.",
    "Rotation|Turn a shape by an angle about a point, using x' = x cos t - y sin t, y' = x sin t + y cos t.",
    "Homogeneous coordinates|Write a point as (x, y, 1) so that translation, scaling and rotation can all be done by matrix multiplication and combined easily.",
    "Window and viewport|The window is the part of the world you want to see; the viewport is the part of the screen where it appears.",
    "Clipping|Cutting off the parts of the drawing that lie outside the window so that they are not drawn."
  ]);
  E("14.7", [
    "3D transformation|The same moves as in 2D (move, scale, rotate) but with three coordinates, using 4 x 4 matrices.",
    "Viewing pipeline|The sequence of steps that turns a 3D model into a flat picture: model to world, to camera, projection, clipping and screen mapping.",
    "View volume|The box or pyramid of space that the camera can see; everything outside it is clipped.",
    "Camera (eye) coordinates|A coordinate system with the camera at the origin looking along an axis, which makes projection simple."
  ]);
  E("14.8", [
    "Hierarchical modeling|Complex things are built as a tree of parts: moving the parent (a robot arm) moves all its children (forearm, hand, fingers).",
    "Scene graph|The tree structure of objects and their transformations that describes the whole scene.",
    "Instance|A reused copy of a basic object (a wheel) placed at different positions with its own transformation."
  ]);
  E("14.9", [
    "Projection|Turns 3D points into positions on a flat 2D screen, as a camera does.",
    "Parallel (orthographic) projection|All projection lines are parallel, so objects keep their true size. It is used in engineering drawings.",
    "Perspective projection|Projection lines meet at the eye, so far things look smaller, as in real life and photographs.",
    "Vanishing point|The point at which parallel lines seem to meet in the distance, such as railway tracks."
  ]);
  E("14.10", [
    "Hidden surface removal|When many surfaces overlap, only the nearest should be drawn. This step finds what is visible and what is hidden.",
    "Z-buffer (depth buffer)|For each pixel it remembers the distance of the nearest surface drawn so far, and a new surface replaces it only if it is closer.",
    "Back-face culling|Skip polygons that face away from the viewer, because they cannot be seen on a solid object.",
    "Painter's algorithm|Draw from the farthest object to the nearest, so nearer ones paint over farther ones, as a painter would."
  ]);
  E("14.11", [
    "Shading|Working out how bright and what colour each part of a surface is, from the light direction and the surface.",
    "Rendering|The whole process of turning a 3D scene into the final image, including visibility, lighting, shading and textures.",
    "Flat shading|Each polygon gets a single colour, so the surface looks faceted.",
    "Gouraud shading|Colours are calculated at the corners and blended smoothly across the polygon. It is fast and smooth.",
    "Phong shading|The surface direction (normal) is blended across the polygon and lighting is calculated at each pixel, giving realistic highlights.",
    "Ray tracing|Follows rays from the eye through each pixel into the scene to find reflections, refractions and shadows, which gives very realistic images but is slow."
  ]);

  E("15.1", [
    "Model|A simplified copy of the real system that keeps only what matters for the question.",
    "Simulation|Running the model on a computer to see how the real system would behave, without the cost or danger of trying it for real (flight simulators, traffic).",
    "Discrete-event simulation|Time jumps from one event to the next (a customer arrives, a service ends) instead of ticking continuously.",
    "Monte Carlo method|Use many random trials to estimate an answer, such as estimating pi by throwing random points at a square."
  ]);
  E("15.2", [
    "Parallel computing|Several processors in one machine work on parts of the same problem at once to finish sooner.",
    "Distributed computing|Many separate computers connected by a network cooperate on a task, passing messages.",
    "Amdahl's law|If a fraction (1 - P) of the work must run serially, no number of processors can make it faster than 1/(1 - P). Speed-up = 1 / ((1 - P) + P/N).",
    "Flynn's classification|Computers are classed by how many instruction streams and data streams they handle: SISD, SIMD, MISD and MIMD."
  ]);
  E("15.3", [
    "High-speed network|A network that carries data at very high rates, from hundreds of Mbps to many Gbps, needed for video and big data.",
    "ATM|Sends small fixed-size cells of 53 bytes through virtual circuits, which makes delay predictable for voice and video.",
    "Gigabit Ethernet|Ethernet at 1 Gbps, ten times faster than Fast Ethernet.",
    "Optical fibre|Sends data as light pulses through glass, giving very high speed over long distances without interference."
  ]);
  E("15.4", [
    "Artificial neural network|A network of simple units loosely modelled on brain cells. Each connection has a weight, and the weights are adjusted during training until the network gives the right answers.",
    "Perceptron|The simplest neuron: multiply each input by its weight, add them up and output 1 if the sum is above a threshold.",
    "Backpropagation|The training method: compare the output with the correct answer and send the error backwards through the network, adjusting each weight a little.",
    "Computer vision|Teaching computers to understand pictures and video; neural networks are now very good at it."
  ]);
  E("15.5", [
    "Adaptive web technology|A website that changes itself to suit each visitor, in what it shows and how.",
    "Personalization|Showing content that matches a person's interests, such as a news feed tailored to you.",
    "Recommender system|Suggests items you may like, using what similar users liked or what is similar to what you liked.",
    "User profile|The stored record of a user's interests and behaviour that the site uses to adapt."
  ]);
  E("15.6", [
    "Software architecture|The big-picture plan of a system: its main parts and how they connect, decided before detailed design.",
    "Layered architecture|The system is a stack of layers; each layer uses only the layer below (presentation, business, data).",
    "Client-server architecture|Clients send requests and a central server does the work and returns the result.",
    "MVC|Model (data), View (what the user sees) and Controller (handles user actions), kept separate so each can change independently."
  ]);
  E("15.7", [
    "Distributed object|An object living on another computer that you can call as if it were local.",
    "ORB|The middleware 'switchboard' that locates the remote object, delivers the call and returns the result.",
    "CORBA|An open standard for ORBs so that objects written in different languages on different systems can work together.",
    "DCOM|Microsoft's way of letting components on different Windows computers call each other."
  ]);
  E("15.8", [
    "Speech signal processing|Using computers to analyse, recognise and generate the human voice.",
    "Speech recognition|Turns spoken words into text, as voice typing does.",
    "Speech synthesis|Turns text into spoken sound, as a screen reader does.",
    "Formant|A strong frequency band in the voice that depends on the shape of the mouth and throat, which tells vowels apart."
  ]);
  E("15.9", [
    "Network security|Protecting a network and its data from unauthorised access, misuse and attack.",
    "Cryptography|The art of hiding information by encryption so only the intended person can read it.",
    "Symmetric encryption|One shared secret key both locks and unlocks. It is fast, but the key must be shared safely (DES, AES).",
    "Asymmetric encryption|A key pair: the public key (shared with everyone) locks and only the private key (kept secret) unlocks. It solves key sharing (RSA).",
    "Digital signature|The sender encrypts a hash of the message with their private key. Anyone can check it with the public key, proving who sent it and that it was not altered.",
    "Hash function|Turns data of any size into a short fixed-size fingerprint. A tiny change in the data completely changes the fingerprint, and you cannot go backwards.",
    "Firewall|A guard at the network's door that allows or blocks traffic according to rules."
  ]);
  E("15.10", [
    "E-commerce|Buying and selling over the Internet: online shops, ticket booking, digital payments.",
    "B2B / B2C|B2B is a business selling to another business; B2C is a business selling to ordinary customers.",
    "Payment gateway|The secure go-between that passes the customer's card details to the bank and returns approved or declined.",
    "SSL/TLS|Encrypts the connection between browser and server, shown by the padlock and https."
  ]);
  E("15.11", [
    "Software project management|Planning the work, estimating cost and time, assigning people, tracking progress and handling problems, so the software is delivered on time.",
    "Work breakdown structure|Splitting the whole project into smaller and smaller tasks until each can be estimated and assigned.",
    "Critical path|The longest chain of tasks that depend on each other. A delay on it delays the whole project.",
    "Risk management|Listing what could go wrong, rating how likely and how serious, and planning how to prevent or handle it."
  ]);
  E("15.12", [
    "Embedded system|A small computer hidden inside a product to do one job: washing machine, car engine controller, microwave.",
    "Microcontroller|A single chip with a CPU, memory and input/output pins, ideal for embedded control (8051, AVR, ARM Cortex-M).",
    "RTOS|An operating system for tasks with strict deadlines, such as airbag control, where a late answer is a wrong answer.",
    "Firmware|The permanent program stored in the device's memory that makes it work."
  ]);
  E("15.13", [
    "Image processing|Applying operations to an image to improve it or extract information: sharpen, remove noise, find objects.",
    "Digital image|A grid of pixels, each holding a number for brightness (grey image) or three numbers for colour.",
    "Image enhancement|Making an image look better or clearer for people or for later analysis (contrast, brightness, sharpening).",
    "Histogram equalization|Spreads the pixel brightness values more evenly across the full range, which improves the contrast of dull images.",
    "Segmentation|Splitting an image into regions, such as separating the object from the background.",
    "Image compression|Reducing the file size by removing redundancy. Lossless keeps the exact image (PNG); lossy discards details you will hardly notice (JPEG)."
  ]);
  E("15.14", [
    "Multimedia|Using several kinds of media together: text, pictures, sound, video and animation.",
    "Compression|Making files smaller so they store and travel faster. Lossless gives back the exact original; lossy throws away some detail.",
    "MPEG|A family of standards for compressing video and audio (MP3, MPEG-4) by storing only the changes between frames.",
    "Streaming|Playing the video or audio as it arrives, without waiting for the whole file to download."
  ]);
  E("15.15", [
    "Expert system|A program that holds the knowledge of a human expert (a doctor, an engineer) and gives advice or diagnoses in that narrow area.",
    "Knowledge base|The store of facts and IF-THEN rules collected from the expert.",
    "Inference engine|The reasoning part that applies the rules to the facts to reach new conclusions.",
    "Forward chaining|Start from the known facts and keep applying rules to see what can be concluded (data-driven).",
    "Backward chaining|Start from the goal or hypothesis and work backward to see whether the facts support it (goal-driven)."
  ]);
  E("15.16", [
    "GIS|Software that stores maps with information attached to places, so you can ask questions about locations and their surroundings.",
    "Remote sensing|Gathering information about the Earth's surface from a distance, using satellites or aircraft that record reflected or emitted energy.",
    "GPS|A receiver measures its distance from at least four satellites using signal timing and calculates its position (latitude, longitude, height) and the time.",
    "Raster / vector data|Raster represents the map as a grid of cells (like a photo); vector represents it as points, lines and polygons (like a drawing)."
  ]);
})();
