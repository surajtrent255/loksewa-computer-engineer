// One-line definitions for every concept named in a subtopic title. Format: "Term|definition"
window.DEFS = window.DEFS || {};
(function () {
  function D(code, list) { window.DEFS[code] = list.map(function (x) { var i = x.indexOf("|"); return [x.slice(0, i), x.slice(i + 1)]; }); }

  D("1.1", [
    "Protocol stack|A layered set of protocols in which each layer serves the one above and uses the one below to move data between computers.",
    "Protocol|An agreed set of rules for the format, order and meaning of messages exchanged between devices.",
    "Circuit switching|A switching method in which a dedicated end-to-end path is reserved for the whole conversation (old telephone network).",
    "Packet switching|A switching method in which data is cut into packets that travel independently, share links, and are stored and forwarded by each router."
  ]);
  D("1.2", [
    "Link layer|The layer that moves a frame between two directly connected nodes over one link.",
    "Error detection|A technique that adds redundant bits (parity, checksum, CRC) so the receiver can tell that a frame was corrupted.",
    "MAC address|The 48-bit hardware address of a network card, used to deliver frames on the local network.",
    "ARP|Address Resolution Protocol: finds the MAC address that belongs to a known IP address on the same LAN.",
    "Ethernet|The dominant wired LAN technology, which sends data in frames addressed by MAC addresses.",
    "CSMA/CD|A medium-access method in which a station listens before sending and, if two collide, stops, waits a random time and retries (classic Ethernet).",
    "Hub|A device that repeats every incoming bit to all its ports (one collision domain).",
    "Bridge|A device that joins two LAN segments and forwards frames only when needed, using MAC addresses.",
    "Switch|A multi-port bridge that learns MAC addresses and sends each frame only out of the correct port.",
    "Wireless LAN|A LAN that uses radio (Wi-Fi, IEEE 802.11) and avoids collisions with CSMA/CA.",
    "PPP|Point-to-Point Protocol: a link-layer protocol for a direct line between two nodes, such as dial-up or DSL.",
    "WAN|Wide Area Network: a network spanning cities or countries, built from leased lines and routers."
  ]);
  D("1.3", [
    "Network layer|The layer that carries packets from source host to destination host across many networks.",
    "Datagram network|A packet-switched network in which each packet is routed independently using the destination address, with no call set-up (the Internet).",
    "Virtual circuit|A packet-switched service in which a path is set up first and every packet of the call follows it, identified by a VC number (ATM, MPLS).",
    "Routing|Choosing the best path for packets from source to destination.",
    "IP|Internet Protocol: gives each host a logical address and delivers packets on a best-effort basis.",
    "Fragmentation|The process of splitting a packet into smaller pieces so it fits the link's maximum transmission unit (MTU); the pieces are reassembled at the destination.",
    "ICMP|Internet Control Message Protocol: carries error and diagnostic messages such as ping and 'destination unreachable'.",
    "RIP|Routing Information Protocol: a distance-vector protocol that uses hop count (maximum 15).",
    "OSPF|Open Shortest Path First: a link-state protocol where every router builds the map and runs Dijkstra's algorithm.",
    "Router|A device that forwards packets between networks using its routing table.",
    "IPv6|The 128-bit successor of the 32-bit IPv4, giving a vast address space and a simpler header."
  ]);
  D("1.4", [
    "Transport layer|The layer that provides process-to-process delivery between applications, identified by port numbers.",
    "UDP|User Datagram Protocol: a connectionless, unreliable, low-overhead transport service.",
    "TCP|Transmission Control Protocol: a connection-oriented, reliable, ordered byte-stream service.",
    "Flow control|A mechanism that stops a fast sender from overwhelming a slow receiver (sliding window).",
    "Congestion control|A mechanism that slows senders down when the network itself is overloaded (slow start, congestion avoidance)."
  ]);
  D("1.5", [
    "Application layer|The top layer where network programs such as browsers and mail clients run their protocols.",
    "Web (HTTP)|HyperText Transfer Protocol: the request-response protocol used by browsers to fetch pages from web servers.",
    "FTP|File Transfer Protocol: copies files between hosts using a control connection (port 21) and a data connection.",
    "E-mail|Electronic mail: messages sent between users over a network, sent with SMTP and collected with POP3 or IMAP.",
    "DNS|Domain Name System: a distributed database that translates names such as example.com into IP addresses.",
    "Socket|One endpoint of a two-way connection, identified by an IP address plus a port number."
  ]);
  D("1.6", [
    "Distributed system|Independent computers connected by a network that work together and appear to the user as one system.",
    "Cluster|A group of linked computers that work together as a single system for speed or availability."
  ]);

  D("2.1", [
    "Sequential circuit|A digital circuit whose output depends on the present inputs and on stored past state (it has memory).",
    "State table|A table listing, for each present state and input, the next state and output.",
    "State diagram|A graph in which circles are states and labelled arrows are transitions.",
    "Von Neumann architecture|A computer architecture in which one memory and one bus hold both instructions and data.",
    "Harvard architecture|A computer architecture with separate memories and buses for instructions and data, so both can be fetched at the same time.",
    "RISC|Reduced Instruction Set Computer: few, simple, fixed-length instructions, usually one per clock.",
    "CISC|Complex Instruction Set Computer: many powerful, variable-length instructions that may take several clocks."
  ]);
  D("2.2", [
    "Addressing method|The rule used to find where an operand is (immediate, direct, indirect, register, indexed).",
    "Data representation|How numbers, characters and instructions are encoded in bits (two's complement, IEEE 754, ASCII).",
    "Computer arithmetic|How the ALU performs add, subtract, multiply and divide on binary numbers.",
    "Operational concepts|The basic way a computer works: fetch instructions from memory, decode them, execute them, store results.",
    "Bus structure|The shared set of wires (address, data, control) that connects CPU, memory and I/O.",
    "Instruction cycle|The repeated fetch, decode, execute (and store) sequence that runs every instruction."
  ]);
  D("2.3", [
    "Processing unit|The CPU part (ALU, registers, control unit) that executes instructions.",
    "Instruction format|The layout of an instruction's bits: opcode plus operand or address fields.",
    "Arithmetic instruction|An instruction that does maths such as ADD, SUB, MUL, DIV.",
    "Logical instruction|An instruction that works bit by bit, such as AND, OR, XOR, NOT, shift."
  ]);
  D("2.4", [
    "Addressing mode|The way an instruction specifies where its operand is.",
    "Immediate mode|An addressing mode in which the operand is inside the instruction itself.",
    "Direct mode|An addressing mode in which the instruction holds the memory address of the operand.",
    "Indirect mode|An addressing mode in which the instruction holds the address of a location that holds the operand's address.",
    "Register mode|An addressing mode in which the operand is in a CPU register.",
    "Indexed mode|An addressing mode in which the effective address is the base address plus the contents of an index register."
  ]);
  D("2.5", [
    "Programmed I/O|An I/O method in which the CPU keeps checking (polling) the device status and moves every data item itself.",
    "Memory-mapped I/O|An I/O scheme in which device registers share the memory address space, so ordinary load and store instructions reach them.",
    "Interrupt|A signal that makes the CPU pause its program, run a service routine, then resume.",
    "DMA|Direct Memory Access: a controller moves blocks of data between device and memory without using the CPU for each item."
  ]);
  D("2.6", [
    "Two's complement|The standard way to store signed integers: invert the bits and add 1 to negate.",
    "Overflow|A condition in which a result is too large for the number of bits available.",
    "Booth's algorithm|A method that multiplies signed binary numbers by treating runs of 1s as one subtract and one add.",
    "IEEE 754|The standard floating-point format: sign bit, exponent and mantissa."
  ]);
  D("2.7", [
    "Memory hierarchy|Layers of memory from small, fast and costly (registers, cache) to large, slow and cheap (disk).",
    "Cache memory|A small fast memory between CPU and main memory that holds recently used data.",
    "Hit ratio|The fraction of memory accesses found in the cache.",
    "Virtual memory|A technique that makes a program see a large memory by using disk as the backing store.",
    "Main memory|The RAM that holds running programs and data."
  ]);
  D("2.8", [
    "8086/8088|Intel's 16-bit microprocessors with a 20-bit address bus (1 MB memory).",
    "Segmentation|A memory scheme in which memory is divided into 64 KB segments; physical address = segment x 16 + offset.",
    "Interrupt (8086)|A request that makes the 8086 pause and run a service routine; there are 256 types, found through a vector table in the first 1 KB of memory.",
    "Interfacing|Connecting memory chips and I/O devices to the microprocessor through buses and decoders.",
    "8255 PPI|Programmable Peripheral Interface chip that gives three 8-bit parallel I/O ports."
  ]);

  D("3.1", [
    "Analog system|A system that works with continuous signals whose value can be anything in a range (a voltmeter, a microphone).",
    "Digital system|A system that works with discrete signals that have only a few fixed levels, normally 0 and 1.",
    "Number system|A way of writing numbers with a fixed set of digits and a base (binary 2, octal 8, decimal 10, hexadecimal 16).",
    "Binary|Base-2 number system that uses only 0 and 1.",
    "Radix conversion|Changing a number from one base to another."
  ]);
  D("3.2", [
    "Logic gate|A basic digital circuit that produces one output from one or more binary inputs.",
    "AND gate|A logic gate whose output is 1 only when all inputs are 1.",
    "OR gate|A logic gate whose output is 1 when at least one input is 1.",
    "NOT gate|A logic gate whose output is the opposite of its input (inverter).",
    "NAND / NOR|Gates made by an AND or an OR followed by NOT; each is a universal gate that can build any other gate.",
    "XOR gate|A logic gate whose output is 1 when its inputs are different."
  ]);
  D("3.3", [
    "Combinational circuit|A circuit whose output depends only on the present inputs (no memory).",
    "Boolean algebra|The algebra of 0 and 1 with AND, OR and NOT, used to simplify logic.",
    "Karnaugh map|A grid that groups adjacent 1s to simplify a Boolean function visually.",
    "Minterm|A product term that is 1 for exactly one input combination.",
    "Sum of products|A function written as an OR of AND terms."
  ]);
  D("3.4", [
    "Sequential logic|Circuits whose output depends on present inputs and on stored past state.",
    "Latch|A basic memory element that stores one bit and changes with its input level.",
    "Flip-flop|A clocked one-bit memory that changes state only on a clock edge (SR, D, JK, T).",
    "Clock|A regular pulse signal that synchronises all state changes.",
    "Race-around condition|A fault of a level-triggered JK flip-flop with J = K = 1, in which the output toggles repeatedly during one clock pulse."
  ]);
  D("3.5", [
    "Half adder|A circuit that adds two bits and gives sum and carry.",
    "Full adder|A circuit that adds two bits plus a carry-in and gives sum and carry-out.",
    "Ripple-carry adder|An adder made of full adders chained so each carry ripples to the next stage; simple but slow.",
    "Carry look-ahead adder|An adder that computes carries in parallel, so it adds faster.",
    "Subtractor|A circuit that subtracts, usually built from an adder using two's complement."
  ]);
  D("3.6", [
    "MSI|Medium-Scale Integration: chips with about 12 to 100 gates, such as multiplexers and decoders.",
    "Multiplexer|A circuit that selects one of many inputs and sends it to a single output (data selector).",
    "Demultiplexer|A circuit that sends one input to one of many outputs.",
    "Decoder|A circuit that turns an n-bit code into one active line out of 2^n lines.",
    "Encoder|A circuit that turns one active input line into its binary code.",
    "Comparator|A circuit that compares two binary numbers and tells which is larger or whether they are equal."
  ]);
  D("3.7", [
    "Register|A group of flip-flops that stores a multi-bit word.",
    "Shift register|A register that moves its stored bits one place at each clock pulse.",
    "Counter|A sequential circuit that goes through a fixed sequence of states, counting clock pulses.",
    "Asynchronous (ripple) counter|A counter in which each flip-flop is clocked by the previous one, so changes ripple through.",
    "Synchronous counter|A counter in which all flip-flops share the same clock and change together.",
    "Modulus|The number of distinct states a counter cycles through."
  ]);
  D("3.8", [
    "Logic family|A group of digital ICs built with the same technology and compatible voltage levels.",
    "TTL|Transistor-Transistor Logic: a bipolar logic family that is fast, runs on 5 V and uses more power.",
    "CMOS|Complementary MOS logic: a logic family with very low power and high noise immunity.",
    "ECL|Emitter-Coupled Logic: the fastest logic family because its transistors never saturate, but it uses the most power.",
    "Fan-out|The number of gate inputs one output can drive reliably.",
    "Noise margin|How much unwanted voltage a gate input can tolerate without a wrong output."
  ]);
  D("3.9", [
    "ADC|Analog-to-Digital Converter: a circuit that samples an analog voltage and turns it into a binary number.",
    "DAC|Digital-to-Analog Converter: a circuit that turns a binary number into a proportional voltage.",
    "Sampling|Measuring a signal at regular time intervals.",
    "Quantization|Rounding each sample to the nearest of a fixed set of levels.",
    "Resolution|The smallest change an ADC or DAC can represent (1 LSB, = Vref / 2^n)."
  ]);
  D("3.10", [
    "RAM|Random Access Memory: read and write memory that loses its data when power is off.",
    "ROM|Read-Only Memory: non-volatile memory programmed once.",
    "SRAM|Static RAM: RAM built from flip-flop cells; it is fast, needs no refresh and is used for cache.",
    "DRAM|Dynamic RAM: RAM with one transistor and capacitor per bit; it needs periodic refresh and is used for main memory.",
    "EEPROM / Flash|Electrically erasable and rewritable non-volatile memory (pen drives, SSDs).",
    "Volatile memory|Memory that loses its contents when power is removed."
  ]);

  D("4.1.1", [
    "Ohm's law|V = I x R: the voltage across a resistor equals current times resistance.",
    "KCL|Kirchhoff's Current Law: the total current entering a node equals the total leaving it.",
    "KVL|Kirchhoff's Voltage Law: the algebraic sum of voltages around any closed loop is zero.",
    "Thevenin's theorem|Any linear network seen from two terminals equals one voltage source in series with one resistance.",
    "Norton's theorem|Any linear network seen from two terminals equals one current source in parallel with one resistance.",
    "Superposition|In a linear circuit with several sources, the response is the sum of the responses to each source acting alone.",
    "Maximum power transfer|A source delivers most power to a load when the load resistance equals the source resistance."
  ]);
  D("4.1.2", [
    "Alternating current|Current that changes direction periodically, usually sinusoidally.",
    "RMS value|The equivalent DC value that gives the same heating; Vrms = Vpeak / sqrt(2).",
    "Reactance|The opposition of an inductor (XL = 2 pi f L) or capacitor (XC = 1 / 2 pi f C) to AC.",
    "Impedance|The total opposition to AC, combining resistance and reactance (Z = sqrt(R^2 + X^2)).",
    "Power factor|The ratio of real power to apparent power, equal to cos(phi).",
    "Resonance|The condition in which inductive and capacitive reactances cancel, at f0 = 1 / (2 pi sqrt(LC))."
  ]);
  D("4.1.3", [
    "Magnetic circuit|The closed path of magnetic flux in a core, analogous to an electric circuit.",
    "Reluctance|The opposition a magnetic path offers to flux (like resistance).",
    "Transformer|A device that changes AC voltage level using mutual induction between two coils.",
    "Turns ratio|The ratio of primary to secondary turns, N1 / N2, which equals the voltage ratio V1 / V2.",
    "Efficiency|Output power divided by input power."
  ]);
  D("4.1.4", [
    "Transient|The temporary response of a circuit between one steady state and another.",
    "Time constant|The time (tau = RC or L/R) a circuit takes to complete about 63.2% of its change.",
    "Filter|A circuit that passes some frequencies and blocks others.",
    "Low-pass filter|A filter that passes frequencies below the cut-off and attenuates higher ones.",
    "High-pass filter|A filter that passes frequencies above the cut-off and attenuates lower ones.",
    "Cut-off frequency|The frequency at which the output power falls to half (-3 dB)."
  ]);
  D("4.2.1", [
    "Semiconductor|A material (silicon, germanium) whose conductivity lies between a conductor and an insulator.",
    "Doping|Adding impurities to a semiconductor to make it n-type (extra electrons) or p-type (extra holes).",
    "PN junction diode|A two-terminal device that conducts easily in forward bias and blocks in reverse bias.",
    "Rectifier|A diode circuit that converts AC to pulsating DC.",
    "Zener diode|A diode designed to conduct in reverse breakdown and hold a constant voltage.",
    "Transistor (BJT)|A three-terminal device (emitter, base, collector) in which a small base current controls a large collector current."
  ]);
  D("4.2.2", [
    "Transistor model|A simplified equivalent circuit used to predict a transistor's behaviour.",
    "h-parameter model|A small-signal model that describes a transistor with four parameters (hie, hre, hfe, hoe).",
    "r-e model|A small-signal model that uses the emitter resistance re = 26 mV / IE.",
    "Current gain (beta)|The ratio of collector current to base current, IC / IB."
  ]);
  D("4.2.3", [
    "Biasing|Setting the DC voltages and currents so a transistor works in the right region.",
    "Q-point|The quiescent (DC) operating point of the transistor on its load line.",
    "Voltage-divider bias|A biasing circuit using two base resistors that keeps the Q-point stable.",
    "Amplification|Increasing the amplitude of a signal without changing its shape.",
    "Thermal runaway|A destructive condition in which rising temperature increases current, which raises temperature further."
  ]);
  D("4.2.4", [
    "Small-signal amplifier|An amplifier whose signal is so small that the transistor behaves linearly.",
    "Frequency response|A graph of gain against frequency.",
    "Bandwidth|The range between the lower and upper -3 dB frequencies.",
    "Miller effect|The effect by which a feedback capacitance across an inverting amplifier appears multiplied by (1 + gain) at the input."
  ]);
  D("4.2.5", [
    "Large-signal (power) amplifier|An amplifier that delivers significant power to a load, such as a speaker.",
    "Class A / B / AB / C|Classes defined by the portion of the cycle the transistor conducts: 360, 180, slightly over 180, and under 180 degrees.",
    "Feedback|Returning part of the output to the input.",
    "Negative feedback|Feedback that opposes the input; it reduces gain but improves stability and bandwidth.",
    "Oscillator|A circuit that produces a repeating output signal without any input, using positive feedback.",
    "Barkhausen criterion|The condition for oscillation: a loop gain of 1 and a total phase shift of 0 or 360 degrees."
  ]);
  D("4.2.6", [
    "Operational amplifier|A high-gain differential DC amplifier with two inputs and one output.",
    "Virtual ground|The inverting input of an op-amp with negative feedback, which sits at almost 0 V although it is not connected to ground.",
    "Inverting amplifier|An op-amp circuit with gain = -Rf / Rin, whose output is inverted (180 degrees out of phase) from the input.",
    "Non-inverting amplifier|An op-amp circuit with gain = 1 + Rf / R1, whose output is in phase with the input.",
    "CMRR|Common-mode rejection ratio: how well the op-amp rejects a signal common to both inputs."
  ]);

  D("5.1", [
    "Communication system|A system that sends information from a source to a destination through a channel.",
    "Transmitter|The part of a communication system that converts the message into a signal suited to the channel (encoding, modulation).",
    "Channel|The medium that carries the signal (wire, fibre, radio).",
    "Noise|Unwanted random signals that corrupt the message.",
    "Receiver|The part of a communication system that recovers the original message from the received signal (demodulation, decoding)."
  ]);
  D("5.2", [
    "Modulation|The process of changing a property of a high-frequency carrier in proportion to the message signal.",
    "Amplitude modulation (AM)|Modulation in which the carrier's amplitude varies with the message.",
    "Frequency modulation (FM)|Modulation in which the carrier's frequency varies with the message.",
    "ASK / FSK / PSK|Digital modulation methods that change the carrier's amplitude (ASK), frequency (FSK) or phase (PSK) to represent bits.",
    "PCM|Pulse Code Modulation: sample, quantise and encode an analog signal into binary numbers.",
    "Nyquist rate|The minimum sampling rate, twice the highest signal frequency."
  ]);
  D("5.3", [
    "Error detection|Checking received data to find out whether it contains errors (parity, checksum, CRC).",
    "Error correction|Repairing errors in received data without retransmission, using extra redundancy (Hamming code).",
    "Parity bit|One extra bit that makes the number of 1s even (or odd).",
    "Hamming distance|The number of bit positions in which two code words differ.",
    "CRC|Cyclic Redundancy Check: a remainder from polynomial division sent with the data to detect errors."
  ]);
  D("5.4", [
    "SNR|Signal-to-noise ratio: signal power divided by noise power, often in dB.",
    "BER|Bit error rate: the fraction of received bits that are wrong.",
    "Channel capacity|The maximum error-free bit rate, C = B log2(1 + SNR) (Shannon).",
    "Eb/N0|Energy per bit divided by noise power density; the standard way to compare modulation schemes."
  ]);
})();
