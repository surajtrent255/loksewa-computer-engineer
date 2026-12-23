/* One-page concept sheets (every defined term in one figure), Section A. Appended to each subtopic's diagrams. */
(function () {
  function C(code, title, rows) {
    var spec = { t: "cmap", title: title, rows: rows, c: "One-page summary of " + code + ": every term and how they differ" };
    var d = window.DIAG[code];
    window.DIAG[code] = d ? (Array.isArray(d) ? d.concat([spec]) : [d, spec]) : spec;
  }
  window.CMAP_C = C;

  C("1.1", "Protocol stack and switching", [
    { n: "to move data across the network we need switching", g: [["Protocol stack (layers)", 0, ["Protocol stack|layers; each serves the one above and uses the one below", "Protocol|agreed rules for format, order and meaning of messages (one set per layer)"]]] },
    { s: "vs", g: [["Switching = moving data from an incoming link to the right outgoing link", 3, ["Switching|the basic job of every network node"]]] },
    { s: "vs", g: [["Circuit switching", 1, ["Circuit switching|dedicated end-to-end path reserved for the whole call", "Example|old telephone network", "Weakness|line idle while you are silent"]], ["Packet switching", 2, ["Packet switching|data cut into packets, links shared, stored and forwarded", "Example|the Internet", "Strength|efficient, survives failures"]]] }
  ]);
  C("1.2", "Link layer at a glance", [
    { n: "carried by", g: [["Link layer", 0, ["Link layer|moves a frame between two directly connected nodes", "Error detection|extra bits (parity, checksum, CRC) reveal a corrupted frame"]], ["Addressing", 3, ["MAC address|48-bit hardware address of the card", "ARP|asks 'who has this IP?' and learns the MAC"]]] },
    { n: "LAN devices, from dumbest to smartest", g: [["Ethernet LAN", 0, ["Ethernet|dominant wired LAN; frames addressed by MAC", "CSMA/CD|listen, send, on collision stop, wait random time, retry"]]] },
    { s: "vs", n: "other link types", g: [["Hub", 1, ["Hub|repeats every bit to all ports", "Domain|one big collision domain"]], ["Bridge", 3, ["Bridge|joins two LAN segments; forwards only when needed (by MAC)"]], ["Switch", 2, ["Switch|multi-port bridge; learns MACs; frame goes only to the right port"]]] },
    { g: [["Wireless LAN", 0, ["Wireless LAN|Wi-Fi radio, avoids collisions (CSMA/CA)"]], ["PPP", 1, ["PPP|link layer for a direct point-to-point line (dial-up, serial)"]], ["WAN", 2, ["WAN|network across cities and countries, built from many links"]]] }
  ]);
  C("1.3", "Network layer at a glance", [
    { n: "two service models", g: [["Network layer", 0, ["Network layer|delivers packets from source host to destination host across many links", "IP|logical addressing and packet format", "IPv6|128-bit successor of 32-bit IPv4", "Fragmentation|split a big packet to fit a link's MTU"]]] },
    { s: "vs", n: "paths are chosen and used by", g: [["Datagram network", 1, ["Datagram network|each packet routed separately by its destination address (Internet)"]], ["Virtual circuit", 2, ["Virtual circuit|path set up first; packets carry a short label (ATM, MPLS)"]]] },
    { n: "routing protocols and helper", g: [["Routing", 3, ["Routing|choosing the best path (algorithms build the table)", "Router|device that forwards packets using its routing table"]]] },
    { s: "vs", g: [["RIP", 0, ["RIP|distance vector; counts hops; max 15"]], ["OSPF", 2, ["OSPF|link state; each router knows the whole map; Dijkstra"]], ["ICMP", 1, ["ICMP|error and diagnostic messages (ping, unreachable)"]]] }
  ]);
  C("1.4", "Transport layer: process to process", [
    { n: "two transport services", g: [["Transport layer", 0, ["Transport layer|delivers data between applications (processes) using port numbers"]]] },
    { s: "vs", n: "TCP also controls the rate", g: [["UDP", 1, ["UDP|connectionless, unreliable, tiny header", "Use|video call, DNS, games"]], ["TCP", 2, ["TCP|connection-oriented, reliable, ordered (3-way handshake, ACKs)", "Use|web, e-mail, file transfer"]]] },
    { s: "vs", g: [["Flow control", 0, ["Flow control|do not overrun the RECEIVER (window size)"]], ["Congestion control", 3, ["Congestion control|do not overload the NETWORK (slow start, cwnd)"]]] }
  ]);
  C("1.5", "Application layer services", [
    { n: "main services", g: [["Application layer", 0, ["Application layer|protocols the user's programs speak; sits on top of transport"]]] },
    { n: "supported by", g: [["Web (HTTP)", 0, ["Web (HTTP)|request-response, browser to web server, port 80/443"]], ["FTP", 1, ["FTP|copies files; separate control and data connections, port 21"]], ["E-mail", 2, ["E-mail|SMTP sends, POP3/IMAP retrieve"]]] },
    { s: "and", g: [["DNS", 3, ["DNS|name to IP address (www.x.com to 203.0.113.5)"]], ["Socket", 0, ["Socket|the program's door to the network: IP + port"]]] }
  ]);
  C("1.6", "Distributed system versus cluster", [
    { s: "vs", g: [["Distributed system", 0, ["Distributed system|independent computers, linked by a network, that appear as one system", "Aim|sharing resources, scalability, fault tolerance"]], ["Cluster", 2, ["Cluster|group of similar, closely connected computers working as one machine", "Aim|speed and availability (load balanced)"]]] },
  ]);
  C("2.1", "Basic structures", [
    { n: "described in two ways", g: [["Sequential circuit", 0, ["Sequential circuit|output depends on inputs AND stored past state (has memory)"]]] },
    { s: "same machine, two views", n: "memory organisation", g: [["State table", 1, ["State table|rows: present state and input; columns: next state and output"]], ["State diagram", 2, ["State diagram|circles = states, arrows = transitions labelled input/output"]]] },
    { s: "vs", n: "instruction set style", g: [["Von Neumann", 0, ["Von Neumann architecture|ONE memory and bus for code and data", "Drawback|bottleneck: fetch and data access cannot overlap"]], ["Harvard", 1, ["Harvard architecture|SEPARATE instruction and data memories and buses", "Gain|parallel fetch and data access"]]] },
    { s: "vs", g: [["RISC", 2, ["RISC|few simple fixed-length instructions, 1 per clock, many registers (ARM)"]], ["CISC", 3, ["CISC|many powerful variable-length instructions, fewer per program (x86)"]]] }
  ]);
  C("2.2", "Computer organisation concepts", [
    { n: "run by", g: [["Operational concepts", 0, ["Operational concepts|how a computer runs a program: fetch, decode, execute, store"]]] },
    { s: "controlled by", g: [["Instruction cycle", 1, ["Instruction cycle|repeating fetch - decode - execute - store"]], ["Bus structure", 2, ["Bus structure|address, data and control lines joining CPU, memory and I/O"]]] },
    { n: "what the CPU works on", g: [["Data and operands", 3, ["Data representation|numbers, characters and instructions stored as binary", "Computer arithmetic|add, subtract, multiply, divide done by the ALU", "Addressing method|the way an instruction names where an operand is"]]] }
  ]);
  C("2.3", "Processing unit and instructions", [
    { n: "executes instructions that have a", g: [["Processing unit", 0, ["Processing unit|CPU = control unit + ALU + registers"]]] },
    { n: "two kinds of instruction", g: [["Instruction format", 3, ["Instruction format|layout of an instruction: opcode, mode, operand fields"]]] },
    { s: "vs", g: [["Arithmetic instruction", 1, ["Arithmetic instruction|ADD, SUB, MUL, DIV, INC: compute numbers"]], ["Logical instruction", 2, ["Logical instruction|AND, OR, XOR, NOT, SHIFT: work bit by bit"]]] }
  ]);
  C("2.4", "Addressing modes compared", [
    { n: "five common modes", g: [["Addressing mode", 3, ["Addressing mode|rule that says where the operand of an instruction is found"]]] },
    { g: [["Immediate", 0, ["Immediate mode|value is inside the instruction: MOV A,#5 (0 memory reads)"]], ["Register", 2, ["Register mode|operand is in a register: MOV A,B (0 memory reads, fastest)"]], ["Direct", 1, ["Direct mode|instruction holds the address: MOV A,[1000] (1 read)"]]] },
    { g: [["Indirect", 3, ["Indirect mode|instruction holds address of the address (pointer) (2 reads)"]], ["Indexed", 0, ["Indexed mode|base address + index register: arrays, tables"]]] }
  ]);
  C("2.5", "Input/Output organisation", [
    { n: "two ways to address devices", g: [["I/O organization", 3, ["Input/Output organization|how the CPU talks to devices"]]] },
    { s: "vs", n: "three transfer methods, least to most efficient", g: [["Memory-mapped I/O", 0, ["Memory-mapped I/O|device registers share the memory address space; ordinary LOAD/STORE"]], ["Isolated I/O", 1, ["Isolated I/O|separate I/O address space with IN/OUT instructions"]]] },
    { s: "vs", g: [["Programmed I/O", 1, ["Programmed I/O|CPU polls the device in a loop; wastes CPU time"]], ["Interrupt", 0, ["Interrupt|device signals when ready; CPU runs an ISR, then resumes"]], ["DMA", 2, ["DMA|controller moves whole blocks device<->memory; CPU only starts and finishes"]]] }
  ]);
  C("2.6", "Computer arithmetic", [
    { n: "two kinds of numbers", g: [["Computer arithmetic", 3, ["Computer arithmetic|how the ALU adds, subtracts, multiplies and handles numbers"]]] },
    { g: [["Integers", 0, ["Two's complement|invert bits and add 1; one zero, subtraction becomes addition", "Overflow|result does not fit in the available bits (carry-in differs from carry-out)", "Booth's algorithm|multiplies signed numbers by skipping runs of 1s"]], ["Real numbers", 1, ["IEEE 754|sign | exponent | mantissa; single = 1+8+23 bits, bias 127"]]] }
  ]);
  C("2.7", "Memory system", [
    { n: "organised as", g: [["Memory system", 3, ["Memory system|all storage the CPU uses, arranged to look big and fast"]]] },
    { n: "the main levels", g: [["Memory hierarchy", 0, ["Memory hierarchy|registers - cache - main memory - disk", "Why it works|locality of reference"]]] },
    { g: [["Cache memory", 1, ["Cache memory|small fast SRAM between CPU and RAM", "Hit ratio|hits / total accesses; higher is better"]], ["Main memory", 2, ["Main memory|RAM (DRAM): holds running programs and data"]], ["Virtual memory", 3, ["Virtual memory|disk extends RAM; paging gives each program a large address space"]]] }
  ]);
  C("2.8", "8086 microprocessor", [
    { n: "memory addressing", g: [["Microprocessor", 3, ["Microprocessor|a CPU on a single chip"]], ["8086/8088", 0, ["8086/8088|16-bit Intel CPU; 8088 has an 8-bit external bus; 20-bit address = 1 MB"]]] },
    { n: "talking to the outside world", g: [["Segmentation", 1, ["Segmentation|memory split into 64 KB segments; physical = segment x 16 + offset"]]] },
    { n: "software side", g: [["Interrupt (8086)", 2, ["Interrupt (8086)|256 types, vector table in the first 1 KB"]], ["Interfacing", 0, ["Interfacing|connecting memory and I/O chips to the CPU buses"]], ["8255 PPI", 1, ["8255 PPI|chip giving three 8-bit parallel ports (A, B, C)"]]] },
    { g: [["Programming (8086)", 3, ["Programming (8086)|assembly: MOV, ADD, JMP... assembled to machine code"]]] }
  ]);
})();
