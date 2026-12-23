// One-line definitions of the 15 main topics. Format: "Term|definition"
window.TDEFS = {};
(function () {
  function T(id, list) { window.TDEFS[id] = list.map(function (x) { var i = x.indexOf("|"); return [x.slice(0, i), x.slice(i + 1)]; }); }
  T(1, ["Computer network|A set of computers and devices connected by links so they can exchange data and share resources.",
        "Internet|A worldwide network of networks that uses the TCP/IP protocols."]);
  T(2, ["Computer architecture|The design of a computer as the programmer sees it: instruction set, registers, addressing modes and data formats.",
        "Computer organization|How the hardware parts (ALU, control unit, memory, buses) are connected and work to realise the architecture.",
        "Microprocessor|A complete CPU built on a single chip."]);
  T(3, ["Digital design|Designing circuits that process information as 0s and 1s using logic gates, flip-flops and memory."]);
  T(4, ["Electrical engineering basics|The study of voltage, current, resistance, AC/DC circuits and transformers.",
        "Electronics|The study of devices such as diodes, transistors and op-amps that control the flow of electrons to process signals."]);
  T(5, ["Electronic communication|Sending information from one place to another as electrical or radio signals.",
        "Modulation|The process of changing a high-frequency carrier in step with the message so it can travel over a channel."]);
  T(6, ["Structured programming|Writing programs from sequence, selection and loops, divided into functions, without arbitrary jumps (C, Pascal).",
        "Object-oriented programming|Organising a program as objects that combine data and methods, using encapsulation, inheritance and polymorphism (C++, Java)."]);
  T(7, ["Data structure|A way of organising and storing data in memory so that it can be used efficiently (array, list, stack, queue, tree, graph).",
        "Algorithm|A finite, step-by-step procedure that solves a problem."]);
  T(8, ["Software engineering|The disciplined, systematic approach to developing, operating and maintaining software on time, within budget and with quality.",
        "Software|Programs plus the data and documents that make a computer do useful work."]);
  T(9, ["Database|An organised collection of related data stored so that it can be easily accessed, managed and updated.",
        "DBMS|Database Management System: software that creates, stores, protects and queries databases (MySQL, Oracle)."]);
  T(10, ["Operating system|System software that manages the hardware and gives programs and users a convenient way to use it (Windows, Linux).",
         "Kernel|The core of the OS that controls the CPU, memory and devices."]);
  T(11, ["Artificial intelligence|The branch of computer science that makes machines do tasks that normally need human intelligence, such as reasoning, learning and understanding language."]);
  T(12, ["Theory of computation|The study of what problems computers can solve (computability) and how efficiently (complexity), using automata, grammars and Turing machines.",
         "Automaton|An abstract machine that reads an input string and accepts or rejects it."]);
  T(13, ["Compiler design|The study of how a compiler translates a high-level program into machine code.",
         "Compiler|A program that translates a whole source program into target code."]);
  T(14, ["Computer graphics|Creating, storing and manipulating pictures and animations using a computer."]);
  T(15, ["Emerging technology|New or fast-developing technologies such as AI, cryptography, parallel computing, embedded systems and GIS.",
         "Elective topics|Extra specialised areas of the syllabus: simulation, networks, security, e-commerce, multimedia and others."]);
})();
