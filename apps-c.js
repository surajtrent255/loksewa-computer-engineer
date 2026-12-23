// Real-world application per subtopic. Section C: topics 11-15.
window.APPS = window.APPS || {};
window.TAPPS = window.TAPPS || {};
(function () {
  function A(c, t) { window.APPS[c] = t; }
  window.TAPPS["11"] = "AI is used in voice assistants, Google Translate, face unlock, spam filters, recommendations on YouTube, chess programs, self-driving cars and medical diagnosis.";
  window.TAPPS["12"] = "It is the theory behind every programming language, search-and-replace, input validation and compilers; it also tells us which problems computers can never solve.";
  window.TAPPS["13"] = "Compilers and interpreters turn the code of every program (C, Java, Python, JavaScript) into something the computer runs, and IDEs use them to show errors.";
  window.TAPPS["14"] = "Computer graphics is in games, movies (animation and VFX), CAD for engineers, maps, mobile screens, medical scans and virtual reality.";
  window.TAPPS["15"] = "These are the modern technologies in daily life: cloud and parallel computing, AI, security, e-commerce, smartphones and embedded devices, GIS maps and multimedia.";

  A("11.1", "GPS navigation and Google Maps search the best route; A* is used for path-finding of game characters and delivery robots.");
  A("11.2", "Google Translate, chatbots, voice assistants and spam filters all read and understand human language.");
  A("11.3", "Chess and Ludo computer players use minimax with alpha-beta pruning to choose the best move.");
  A("11.4", "YouTube and Netflix recommend videos, banks detect fraud and a spam filter learns from past mail: all are machine learning.");
  A("11.5", "A medical expert system or a legal assistant reasons from facts and rules (if fever and rash then measles) to reach a conclusion.");
  A("11.6", "A warehouse robot or a delivery drone plans the order of actions to move goods from shelf to truck.");
  A("11.7", "Face unlock on a phone, number-plate reading on a road, self-driving cars, surgical robots and factory robots.");
  A("12.1", "Programming languages are defined by BNF grammars; a compiler's parser uses them to accept or reject your code.");
  A("12.2", "Regular expressions validate an e-mail or phone number in a form; a DFA drives a vending machine, a turnstile or a text search tool.");
  A("12.3", "Closure properties let tools combine two search patterns (union, intersection) and still get a pattern a machine can match.");
  A("12.4", "The pumping lemma proves that a finite automaton cannot check balanced brackets or count unlimited items, so we need a stack.");
  A("12.5", "Parsers of programming languages and HTML/XML use context-free grammars; a stack (PDA) matches nested brackets.");
  A("12.6", "It shows that some languages, such as a^n b^n c^n, are beyond a stack-based parser, guiding how language designers keep syntax parsable.");
  A("12.7", "The Turing machine is the model of every real computer; it is used to reason about what any program can possibly do.");
  A("12.8", "It defines the languages that some program can recognise even if it may run forever, the limit of what software can verify.");
  A("12.9", "The Chomsky hierarchy classifies the grammar for lexer, parser and full languages; the halting problem shows that no tool can find every bug in every program.");
  A("12.10", "Cryptography relies on hard problems staying hard; route planning and timetable problems are NP-hard, so we use heuristics.");
  A("13.1", "Compiling a C or Java program: lexer, parser, semantic check, code generator and optimiser run in order; gcc and javac are examples.");
  A("13.2", "The IDE colours keywords, numbers and strings differently because the lexical analyzer splits your code into tokens.");
  A("13.3", "The parser of every compiler checks your syntax; when you forget a semicolon the error message comes from the parser.");
  A("13.4", "A calculator program evaluates 3 + 4 * 2 while parsing, and a compiler builds a syntax tree using attributes and translation rules.");
  A("13.5", "The compiler reports an error when you add a string to an integer, or auto-converts int to float; Python checks at run time, Java at compile time.");
  A("13.6", "When a function is called its local variables go on the stack (activation record); objects created with new go on the heap.");
  A("13.7", "Java compiles to bytecode and LLVM to an intermediate form so one compiler front end can target many processors.");
  A("13.8", "The compiler removes dead code and moves a repeated calculation out of a loop so your program runs faster without any change by you.");
  A("13.9", "JIT in browsers and Java makes JavaScript fast; a cross compiler makes Android app code for ARM from a PC; Yacc/Bison create parsers automatically.");
  A("14.1", "Any screen drawing: a game scene, a WhatsApp chat window, a photo editor or a data chart is computer graphics.");
  A("14.2", "Mouse, touch screen, stylus tablet and a game controller are input devices; rubber-banding is how you drag a selection in a paint program.");
  A("14.3", "Drawing a line or circle on a screen (Paint, a game's HUD, a CAD line) uses DDA, Bresenham and midpoint algorithms.");
  A("14.4", "Filling a shape with colour in Paint, and anti-aliasing to smooth jagged edges on text, are scan-conversion tasks.");
  A("14.5", "Phone screens (LCD/OLED), monitors, the GPU and the frame buffer decide how smooth games and video look.");
  A("14.6", "Pinch-to-zoom, rotating and moving a picture in a photo app, and fitting a map in a window (window-to-viewport) use 2D transformations and clipping.");
  A("14.7", "A 3D game camera, a CAD model of a building and a medical 3D scan are rotated and viewed using 3D transformations.");
  A("14.8", "A robot arm or a game character: moving the shoulder moves the arm and the hand too, using hierarchical modelling and scene graphs.");
  A("14.9", "Architects use parallel (orthographic) drawings for plans, and perspective projection gives games a realistic sense of depth.");
  A("14.10", "In a 3D game only the nearest surface is drawn; the Z-buffer and back-face culling avoid wasting time on hidden objects.");
  A("14.11", "Gouraud and Phong shading give a smooth sphere in a game; ray tracing makes realistic reflections in animated movies.");
})();
