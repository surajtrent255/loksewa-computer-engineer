// "Explain in simple words" text for the 15 main-topic definitions. Format: "Term|explanation".
window.TEXPL = {};
(function () {
  function T(id, list) { window.TEXPL[id] = list.map(function (x) { var i = x.indexOf("|"); return [x.slice(0, i), x.slice(i + 1)]; }); }
  T(1, ["Computer network|When two or more computers are linked, they can send files, share a printer or an Internet connection. Your home Wi-Fi is a small network; a bank connecting its branches is a bigger one.",
        "Internet|Millions of separate networks joined together, all speaking the same language, TCP/IP. That is why a phone on Wi-Fi in Nepal can load a website hosted in another country."]);
  T(2, ["Computer architecture|What the programmer sees: the instructions available, the registers and how data is represented. It is like the specification of a car: what controls the driver has.",
        "Computer organization|How that specification is built in hardware: the ALU, buses, control signals and memory. It is like the engine and gearbox behind the controls.",
        "Microprocessor|The CPU squeezed onto one chip. Add memory and I/O chips and you have a complete computer."]);
  T(3, ["Digital design|The craft of building circuits out of gates and flip-flops that work with 0 and 1. Calculators, computers and phones are all digital designs."]);
  T(4, ["Electrical engineering basics|The rules about how voltage pushes current through resistors, coils and capacitors, for both DC (battery) and AC (mains), and how transformers change voltage.",
        "Electronics|Devices such as diodes, transistors and op-amps that control tiny currents to amplify, switch or shape signals. All radios, phones and computers are built from them."]);
  T(5, ["Electronic communication|Carrying a message (voice, data, video) as electrical or radio signals through wires, fibre or the air from a sender to a receiver.",
        "Modulation|A voice is too low in frequency to broadcast far. Modulation puts it onto a high-frequency carrier, like putting a letter inside an aeroplane to travel far, and the receiver takes it out again."]);
  T(6, ["Structured programming|Write the program using only sequence, if-else choices and loops, and split the work into functions. It avoids tangled 'goto' jumps, so programs are easier to follow. C is the main example.",
        "Object-oriented programming|Model the program as objects, like real things (Student, Account), each with data and actions. Ideas: encapsulation, inheritance and polymorphism. Examples: C++ and Java."]);
  T(7, ["Data structure|The way you arrange data in memory so that finding, adding and removing are quick. A shelf with labelled boxes is quicker to use than a heap of papers; likewise a tree or hash table beats an unordered list.",
        "Algorithm|The step-by-step method that works on the data. A good data structure plus a good algorithm gives a fast program."]);
  T(8, ["Software engineering|Building software the way engineers build a bridge: with planning, design, testing and teamwork, rather than just coding at random, so it is reliable and delivered on time.",
        "Software|Not only the code: also the data and documents (manuals, design) that go with it."]);
  T(9, ["Database|Data kept in an organised way so it can be found easily, like a library catalogue instead of loose cards.",
        "DBMS|The software that manages a database for you: it stores the data, answers queries, controls who can see what and protects against crashes. Examples: MySQL, Oracle, PostgreSQL."]);
  T(10, ["Operating system|The manager between the user and the hardware. It shares the CPU and memory between programs, manages files and devices, and protects one program from another.",
         "Kernel|The most important core of the operating system, always in memory, that directly controls the CPU, memory and devices."]);
  T(11, ["Artificial intelligence|Making computers do things that would need intelligence if a person did them, such as playing chess, understanding speech, recognising faces or driving a car."]);
  T(12, ["Theory of computation|Asks what a computer can and cannot do in principle. It uses simple models (finite automata, pushdown automata, Turing machines) to classify problems as easy, hard or impossible.",
         "Automaton|A simple imaginary machine that reads a string symbol by symbol and finally says accept or reject. A vending machine's logic is similar."]);
  T(13, ["Compiler design|Studies how a program in C or Java is translated step by step (scan, parse, check, optimise, generate) into machine code.",
         "Compiler|The translator that converts the whole high-level program into machine code before it is run, like translating a whole book before giving it to the reader."]);
  T(14, ["Computer graphics|Everything to do with creating pictures by computer: drawing lines and shapes, moving and rotating objects, 3D views, lighting and colour. It is used in games, films, CAD and every user interface."]);
  T(15, ["Emerging technology|Newer, fast-growing areas that extend a computer engineer's work, such as AI, cryptography, parallel computing, embedded systems and GIS.",
         "Elective topics|Special-interest areas that complete the syllabus: simulation, high-speed networks, e-commerce, multimedia, speech and image processing, and others."]);
})();
