// "Explain in simple words" text for Section A (topics 1-5). Format: "Term|explanation". Term must match the Definitions term.
window.EXPL = window.EXPL || {};
(function () {
  function E(code, list) { window.EXPL[code] = list.map(function (x) { var i = x.indexOf("|"); return [x.slice(0, i), x.slice(i + 1)]; }); }

  E("1.1", [
    "Protocol stack|Sending a file over the Internet is too big a job for one program, so the work is split into layers. Each layer does one small job and hands the result to the next, like a courier chain: you pack the parcel, the local office labels it, the truck carries it, and the receiver unpacks it in reverse order.",
    "Protocol|Two computers must agree on how to talk, just as two people must speak the same language. A protocol is that agreement: what a message looks like, who speaks first and what to do if something goes wrong. HTTP, TCP and IP are examples.",
    "Circuit switching|Like an old telephone call: before you speak, the network reserves one line for you from end to end, and nobody else can use it until you hang up. The quality is steady, but the line is wasted during silence.",
    "Packet switching|Your data is chopped into small packets, each with the destination address, and sent on shared links like cars on a road. Routers store a packet and forward it onward. Links are used efficiently, but delay can vary when the road is busy. The Internet works this way.",
    "Switching|Switching means passing data arriving on one wire out of the right other wire. Circuit and packet switching are the two ways of doing it."
  ]);
  E("1.2", [
    "Link layer|It looks after one hop only: getting a frame from one device to the next device on the same cable or Wi-Fi. It does not care about the final destination; that is the network layer's job.",
    "Error detection|Noise can flip bits on a cable. The sender adds extra check bits (such as parity, checksum or CRC) calculated from the data. The receiver recalculates them; if they do not match, the frame is damaged and is discarded.",
    "MAC address|Every network card has a unique 48-bit number burned in at the factory, like a car's chassis number. It identifies the card on the local network, while an IP address identifies the host on the Internet.",
    "ARP|You know a computer's IP address but the LAN needs its MAC address. ARP broadcasts a question to everyone on the LAN asking who owns that IP address, and the owner replies with its MAC address.",
    "Ethernet|The most common wired LAN. Data goes out in frames: destination MAC, source MAC, type, data and a CRC. Today it is normally switched Ethernet over twisted-pair cable.",
    "CSMA/CD|A rule for shared cable: listen first and talk only if quiet (carrier sense). If two talk together (collision), both stop, wait a random time and try again. It is like people in a meeting who stop and retry when they speak at once.",
    "Hub|A dumb repeater: whatever arrives on one port is copied to all the other ports. Everyone hears everything and collisions are common.",
    "Bridge|Connects two LAN segments and learns which MAC addresses are on which side. It forwards a frame across only if the destination is on the other side, so it cuts down needless traffic.",
    "Switch|A smarter, many-port bridge. It builds a MAC table and sends each frame only to the port where the destination sits, so many pairs can talk at the same time without collisions.",
    "Wireless LAN|A LAN without cables, using radio (Wi-Fi, IEEE 802.11). Radios cannot hear a collision while sending, so they try to avoid it first (CSMA/CA).",
    "PPP|A simple protocol for a direct link between exactly two devices, such as your home router and the ISP over DSL. It handles framing, authentication and assigning an IP address.",
    "WAN|A network that covers a large area such as a city, country or the world, built by linking many LANs through routers and leased lines. The Internet is the biggest WAN."
  ]);
  E("1.3", [
    "Network layer|It moves a packet across many networks from the sending host to the receiving host. Routers at each stage look at the destination IP address and decide the next hop.",
    "Datagram network|Each packet carries the full destination address and is routed on its own, like separate letters in the post. Different packets of the same message may take different roads. No set-up is needed. The Internet uses this.",
    "Virtual circuit|First a path is set up, then all packets follow it and carry only a short circuit number, like a telephone call over a packet network. Examples: ATM and MPLS.",
    "Routing|Deciding which way a packet should go. Routers share information with each other and build a routing table that says 'for this destination, use that port'.",
    "IP|The Internet's addressing and delivery protocol. It gives each host a numeric address and does its best to deliver packets, but does not guarantee delivery (best effort).",
    "Fragmentation|Each link has a maximum packet size (MTU). If a packet is bigger, the router cuts it into fragments, and the destination puts them back together, like posting a long letter on several pages.",
    "ICMP|The Internet's error-reporting helper. When a router cannot deliver a packet it sends back an ICMP message such as 'destination unreachable'. The ping and traceroute tools use it.",
    "RIP|A routing protocol where each router tells its neighbours how many hops it needs to reach each network. Routes with fewer hops win, and 15 is the limit. It is simple but suits only small networks.",
    "OSPF|Every router learns the whole map of the network and runs Dijkstra's shortest-path algorithm on it. It reacts quickly to changes and suits large networks.",
    "Router|The device that joins networks. It reads the destination IP of each packet, looks in its routing table and forwards the packet to the best next hop.",
    "IPv6|IPv4 has about 4 billion addresses, which have run out. IPv6 uses 128-bit addresses (an enormous number), has a simpler header and builds in security support."
  ]);
  E("1.4", [
    "Transport layer|The network layer delivers to a computer; the transport layer delivers to the right program on it, using port numbers. It decides whether delivery is reliable (TCP) or just fast (UDP).",
    "UDP|Just send the data with no handshake, no resends and no ordering. It is fast and light, which is good for video calls, DNS and games where a late packet is useless anyway.",
    "TCP|First a three-way handshake sets up a connection. Then data is numbered, acknowledged, resent if lost and delivered in order. Web pages, e-mail and file transfer need this reliability.",
    "Flow control|Protects the receiver. The receiver tells the sender how much it can accept (window size) so a fast sender does not drown a slow receiver.",
    "Congestion control|Protects the network. The sender starts slowly, speeds up while all is well and cuts its rate when packets are lost, so routers are not overloaded."
  ]);
  E("1.5", [
    "Application layer|The layer you actually use. Browsers, e-mail and file-transfer programs use its protocols (HTTP, SMTP, FTP, DNS) and rely on the lower layers to carry the data.",
    "Web (HTTP)|The browser sends a request such as GET /index.html and the server replies with the page. It is a simple question-and-answer protocol that runs over TCP.",
    "FTP|Used to upload and download files. It opens two connections: one for commands (port 21) and one for the actual data.",
    "E-mail|You send mail to your server with SMTP, which relays it to the receiver's server. The receiver then reads it using POP3 (download) or IMAP (view on the server).",
    "DNS|People remember names, computers need numbers. DNS is the Internet's phone book: you give it www.example.com and it returns the IP address. It is a worldwide distributed database.",
    "Socket|One end of a connection, made of an IP address and a port number. A program opens a socket to send or receive data over the network."
  ]);
  E("1.6", [
    "Distributed system|Several separate computers cooperate over a network and the user sees only one system, such as Google search or online banking. Its goals are sharing resources, speed and not failing when one machine breaks.",
    "Cluster|A group of ordinary computers wired together and managed as one big machine, used for more power or for keeping a service running if one computer fails."
  ]);

  E("2.1", [
    "Sequential circuit|Unlike a plain gate circuit, it remembers. Its output depends on the present input and on what happened before (its stored state). A traffic-light controller is an example.",
    "State table|A table that lists every present state and input and says what the next state and output will be. It is the 'rulebook' of a sequential circuit.",
    "State diagram|The same rulebook drawn as a picture: circles are states and arrows are changes, labelled with the input that causes them.",
    "Von Neumann architecture|One memory holds both program and data, and one bus carries both. It is simple and flexible, but fetching an instruction and data cannot happen at the same moment (the 'bottleneck').",
    "Harvard architecture|Program and data have separate memories and buses, so the CPU can fetch the next instruction while accessing data. This is faster and is used in microcontrollers and DSPs.",
    "RISC|Few, simple instructions of the same size, each finishing in about one clock cycle. The compiler does more work, but the hardware is simple and fast (ARM).",
    "CISC|Many powerful instructions that can do a lot in one go, such as moving a whole block of memory. Programs are shorter, but the hardware is more complex (Intel x86)."
  ]);
  E("2.2", [
    "Addressing method|An instruction must say where its data is. The addressing method is the rule: it may be inside the instruction, in a register, or at a memory address given directly or indirectly.",
    "Data representation|Computers store everything as bits. Whole numbers use binary (negative ones as two's complement), real numbers use floating point and letters use codes such as ASCII.",
    "Computer arithmetic|How the ALU adds, subtracts, multiplies and divides binary numbers using adders and shifting circuits.",
    "Operational concepts|The basic working of a computer: the program sits in memory, the CPU fetches an instruction, decodes it, executes it, stores the result and moves to the next.",
    "Bus structure|A bus is a set of shared wires. The address bus says where, the data bus carries the value and the control bus says what to do (read or write).",
    "Instruction cycle|The loop the CPU repeats forever: fetch the instruction from memory, decode what it means, execute it and write back the result."
  ]);
  E("2.3", [
    "Processing unit|The 'brain' of the computer: the ALU does calculations, registers hold working data and the control unit directs everything.",
    "Instruction format|A machine instruction is a string of bits split into fields. The opcode says what to do and the other fields say which registers or memory addresses to use.",
    "Arithmetic instruction|Instructions that do maths on numbers, such as ADD, SUB, MUL and DIV.",
    "Logical instruction|Instructions that work on each bit separately, such as AND, OR, XOR, NOT and shifts. They are used for masking and testing bits."
  ]);
  E("2.4", [
    "Addressing mode|Different ways to tell the CPU where the operand is. Choosing the right mode makes programs shorter and arrays or pointers easier to handle.",
    "Immediate mode|The value is written inside the instruction itself, such as ADD R1, #5. It is fast because no memory read is needed.",
    "Direct mode|The instruction contains the memory address where the value lives, like writing the house number on the letter.",
    "Indirect mode|The instruction gives an address that contains another address, which holds the value. It is like a note saying where the real address is, and is useful for pointers.",
    "Register mode|The operand is in a CPU register, so access is very fast.",
    "Indexed mode|The address is a base address plus an index register, so stepping through an array only means changing the index."
  ]);
  E("2.5", [
    "Input/Output organization|The ways the CPU talks to slow devices such as keyboards and disks: by polling, interrupts or DMA, each trading CPU time against simplicity.",
    "Programmed I/O|The CPU repeatedly asks the device 'ready yet?' (polling) and transfers each item itself. It is simple but wastes CPU time.",
    "Memory-mapped I/O|Device registers are given ordinary memory addresses, so normal load and store instructions can control devices, with no special I/O instructions.",
    "Interrupt|The device taps the CPU on the shoulder when it needs attention. The CPU saves its place, runs a short service routine and then continues, so it does not waste time waiting.",
    "DMA|For big transfers (such as disk to memory), a DMA controller moves the data by itself and interrupts the CPU only at the end, leaving the CPU free for other work."
  ]);
  E("2.6", [
    "Two's complement|The standard way to store negative integers: to get -x, invert all bits of x and add 1. Then subtraction is just addition, so the same adder works for both.",
    "Overflow|When the true answer does not fit in the available bits, so the stored result is wrong (for signed numbers, the sign comes out wrong). The hardware must detect it with a flag.",
    "Booth's algorithm|A quicker way to multiply signed numbers. A long run of 1s in the multiplier is handled with one subtraction and one addition instead of many additions.",
    "IEEE 754|The standard way to store real numbers: 1 sign bit, an exponent and a mantissa, like scientific notation in binary (single precision uses 32 bits).",
    "Computer arithmetic|How the ALU adds, subtracts, multiplies and divides binary numbers; the topics here are how those operations work for integers and floating-point numbers."
  ]);
  E("2.7", [
    "Memory system|Not one memory but a team: tiny fast registers, small fast cache, bigger main memory and huge slow disk. Together they give speed and size at a sensible cost.",
    "Memory hierarchy|A pyramid: the higher you go the faster, smaller and costlier the memory. Programs usually reuse the same data (locality), so the small fast levels catch most accesses.",
    "Cache memory|A small, quick memory placed between CPU and RAM that keeps copies of recently used data. If the CPU finds what it needs there (hit), it avoids the slow trip to RAM.",
    "Hit ratio|The fraction of memory accesses that are found in the cache. The higher it is, the fewer accesses go to the slow memory, so the average access time is low.",
    "Virtual memory|Lets a program behave as if it had a very large memory. Only the needed parts are in RAM and the rest wait on disk until required.",
    "Main memory|The RAM where running programs and their data are kept. It is faster than disk but loses its content when power is off."
  ]);
  E("2.8", [
    "Microprocessor|A whole CPU on a single chip.",
    "8086/8088|Intel's early 16-bit processors that started the x86 family. They have a 20-bit address bus so they can reach 1 MB of memory.",
    "Segmentation|The 8086 cannot address 1 MB with 16-bit registers, so it uses a segment register and an offset: physical address = segment x 16 + offset.",
    "Interrupt (8086)|There are 256 interrupt types, and each has a 4-byte entry in a table at the start of memory that tells the CPU where its service routine is.",
    "Interfacing|Connecting memory chips or devices to the processor using address decoders and buffers so each device responds only at its own address.",
    "8255 PPI|A support chip that gives the processor three 8-bit parallel ports to connect devices such as switches, LEDs and keyboards.",
    "Programming (8086)|Writing assembly programs using instructions such as MOV (copy), ADD, CMP (compare) and JMP (jump), which the 8086 executes directly."
  ]);

  E("3.1", [
    "Analog system|Works with signals that can take any value smoothly, like the position of a clock's second hand or a voltage from a microphone.",
    "Digital system|Works with signals that have only two clear levels, 0 and 1, like a light switch. This makes it resistant to noise and easy to store and copy.",
    "Number system|A way of writing numbers with a fixed set of digits. The base is how many digits there are: decimal 10, binary 2, octal 8, hexadecimal 16.",
    "Binary|Uses only 0 and 1. Each place is worth twice the one to its right (1, 2, 4, 8 ...), so the value of a binary number is the sum of the place values that hold a 1.",
    "Radix conversion|Changing the base of a number. To go from decimal to binary, keep dividing by 2 and read the remainders upward; to go back, add the place values."
  ]);
  E("3.2", [
    "Logic element|The small building blocks of digital circuits. Gates take 0/1 inputs and give a 0/1 output according to a simple rule.",
    "Logic gate|The small building blocks of digital circuits. Gates take 0/1 inputs and give a 0/1 output according to a simple rule.",
    "AND gate|Output is 1 only if every input is 1, like two switches in series: both must be on for the lamp to light.",
    "OR gate|Output is 1 if any input is 1, like two switches in parallel: either one lights the lamp.",
    "NOT gate|Flips the input: 0 becomes 1 and 1 becomes 0.",
    "NAND / NOR|NAND is AND followed by NOT; NOR is OR followed by NOT. Either one alone can build any other gate, so they are called universal gates.",
    "XOR gate|Output is 1 only when the two inputs differ. It is the heart of the adder's sum bit."
  ]);
  E("3.3", [
    "Combinational circuit|The output depends only on the inputs right now, with no memory, like a calculator's adder. Same input always gives the same output.",
    "Boolean algebra|The maths of true/false values with AND, OR and NOT. It lets you simplify a circuit on paper, giving fewer gates and a cheaper circuit.",
    "Karnaugh map|A grid that arranges the truth table so neighbouring cells differ by one bit. Circling groups of 1s gives the simplified expression quickly.",
    "Minterm|An AND term that is 1 for exactly one input combination, such as A.B'.C. Adding minterms gives the standard sum-of-products form.",
    "Sum of products|A function written as several AND terms joined by OR, such as AB + A'C. It maps directly onto an AND-OR circuit."
  ]);
  E("3.4", [
    "Sequential logic|Circuits that remember. Their output depends on current inputs and on stored state, so they can count, store and follow sequences.",
    "Latch|The simplest 1-bit memory, built from two cross-coupled gates. It holds its value until the inputs change it, and responds as soon as the enable level is on.",
    "Flip-flop|A 1-bit memory that changes only at the clock edge, so many of them can change together in step. Types: SR, D, JK and T.",
    "Clock|A steady train of pulses that tells all flip-flops when to update, like a conductor's beat.",
    "Race-around condition|In a level-triggered JK flip-flop with J = K = 1, the output keeps toggling for as long as the clock stays high, so the final value is uncertain. Edge triggering or master-slave solves it."
  ]);
  E("3.5", [
    "Arithmetic circuit|Logic circuits that do maths on binary numbers. The adder is the basic one, and subtracting and multiplying are built from it.",
    "Half adder|Adds two single bits. Sum = A XOR B and carry = A AND B. It has no input for a carry coming from the right.",
    "Full adder|Adds two bits and an incoming carry, so it can be chained. Sum = A XOR B XOR Cin; carry-out is 1 when at least two inputs are 1.",
    "Ripple-carry adder|Several full adders in a row where each stage waits for the carry from the previous one, like passing a bucket along a line. Simple but the delay grows with the number of bits.",
    "Carry look-ahead adder|Works out all the carries at once from the inputs instead of waiting for them to ripple, so it is faster but needs more gates.",
    "Subtractor|Subtraction is done by adding the two's complement: invert the second number, add 1 and use the same adder."
  ]);
  E("3.6", [
    "MSI|Medium-scale integration: a single chip containing tens of gates that does a useful standard job, such as a multiplexer, decoder or counter.",
    "Multiplexer|A data selector, like a railway switch: several inputs, one output, and the select lines choose which input is connected. A 4:1 mux has 2 select lines.",
    "Demultiplexer|The reverse of a mux: one input is sent to one of several outputs chosen by the select lines.",
    "Decoder|Takes an n-bit code and turns on exactly one of 2^n outputs, like a lift panel lighting one floor. Used in memory address decoding.",
    "Encoder|The reverse of a decoder: it takes whichever one input is active and gives its binary code.",
    "Comparator|Compares two binary numbers and gives outputs for A > B, A = B or A < B."
  ]);
  E("3.7", [
    "Register|A row of flip-flops that stores a multi-bit value, such as a byte. Four flip-flops make a 4-bit register.",
    "Shift register|A register that moves its bits one place left or right on every clock pulse. It is used to convert between serial and parallel data and to multiply or divide by 2.",
    "Counter|A group of flip-flops that steps through a set sequence of states on each clock pulse, so it counts pulses.",
    "Asynchronous (ripple) counter|The clock goes only to the first flip-flop and each flip-flop clocks the next. Simple, but the changes ripple and the delays add up.",
    "Synchronous counter|All flip-flops receive the same clock at once, so they change together. It is faster and free from ripple glitches but needs extra gates.",
    "Modulus|How many different states the counter has before it repeats. A mod-N counter counts through N states and then returns to the first."
  ]);
  E("3.8", [
    "Logic family|A set of chips built with the same technology (TTL, CMOS, ECL) so they have matching voltage levels and can be wired together.",
    "TTL|Built from bipolar transistors and run at 5 V. It is fast and rugged but takes more power than CMOS.",
    "CMOS|Built from complementary MOS transistors. It uses almost no power when idle and tolerates noise well, so it is used in most modern chips.",
    "ECL|The transistors never fully switch on, so it is the fastest family, but it consumes the most power.",
    "Fan-out|How many gate inputs one gate output can drive without its voltage levels becoming unreliable.",
    "Noise margin|How much unwanted electrical noise a gate input can tolerate before it misreads 0 as 1 or the reverse. A bigger margin means a more reliable circuit."
  ]);
  E("3.9", [
    "Interfacing|Joining two different things so they can work together, such as the analog world of sensors and the digital world of the computer, using converters and amplifiers.",
    "ADC|Converts a real-world voltage (from a sensor) into a binary number the computer can use. It does this by sampling and quantizing.",
    "DAC|Converts a binary number from the computer into a voltage, which can then drive a speaker or motor.",
    "Sampling|Reading the signal's value at regular instants. The sampling rate must be at least twice the highest frequency (Nyquist) or information is lost.",
    "Quantization|Rounding each sampled value to the nearest of a fixed set of levels. More bits mean more levels and a smaller rounding error.",
    "Resolution|The smallest step an ADC can detect. An n-bit converter has 2^n levels, so the step = Vref / 2^n."
  ]);
  E("3.10", [
    "Memory device|A chip or component that stores binary data. They differ in speed, cost, whether they keep data without power, and whether they can be rewritten.",
    "RAM|Read-write memory where programs and data are kept while they run. It is fast but loses everything when the power goes off.",
    "ROM|Memory that is written once at manufacture and then only read. It keeps its content without power and stores start-up code.",
    "SRAM|Each bit uses a flip-flop. It is very fast and needs no refreshing but is costly and bulky, so it is used for cache.",
    "DRAM|Each bit is a tiny capacitor and a transistor. It is cheap and dense but the charge leaks, so it must be refreshed constantly. It is used as main memory.",
    "EEPROM / Flash|Non-volatile memory that can be erased and rewritten electrically. Pen drives and SSDs use it.",
    "Volatile memory|Memory that forgets when the power is off (RAM). Non-volatile memory (ROM, flash) remembers."
  ]);

  E("4.1.1", [
    "Circuit theory|The set of rules and laws used to calculate the current and voltage anywhere in an electric circuit.",
    "Voltage|The 'push' that drives charge around a circuit, measured in volts. It is like water pressure in a pipe.",
    "Current|The flow of charge, measured in amperes. It is like the amount of water passing per second.",
    "Resistance|How much a component resists the flow of current, measured in ohms. It is like a narrow part of a pipe.",
    "Ohm's law|V = I x R: the voltage across a resistor is the current times the resistance, so any one of the three can be found from the other two. It is the most-used formula in electronics.",
    "KCL|Charge cannot pile up at a junction, so the current flowing into a node equals the current flowing out.",
    "KVL|Going once round any closed loop, the voltage rises (batteries) and drops (resistors) add up to zero.",
    "Thevenin's theorem|Any complicated network, seen from two terminals, can be replaced by one voltage source and one resistor in series. This makes it easy to find the current in a load.",
    "Norton's theorem|The twin of Thevenin: replace the network by one current source with one resistor in parallel.",
    "Superposition|In a linear circuit with several sources, find the effect of each source alone (switch the others off) and add the results.",
    "Maximum power transfer|A load gets the most power from a source when the load resistance equals the source's internal resistance."
  ]);
  E("4.1.2", [
    "Alternating current|Current that keeps reversing direction in a smooth sine wave. Mains electricity is AC.",
    "Frequency|How many complete cycles happen in one second, measured in hertz.",
    "RMS value|The steady DC value that would produce the same heating as the AC. The mains voltage quoted on a plug is the RMS value; the peak is larger by a factor of the square root of 2.",
    "Reactance|The opposition to AC by an inductor (rises with frequency) or a capacitor (falls with frequency). Unlike resistance it stores energy instead of wasting it.",
    "Impedance|The total opposition to AC, combining resistance and reactance. It is like resistance but for AC, measured in ohms.",
    "Power factor|Shows how much of the supplied power does real work. 1 is perfect; a low value means current is wasted going back and forth.",
    "Resonance|In an RLC circuit there is a frequency at which inductive and capacitive reactance cancel, leaving the current at its maximum. Radios use it to tune a station."
  ]);
  E("4.1.3", [
    "Magnetic circuit|The closed path that magnetic flux follows through an iron core, like current round an electric circuit.",
    "Reluctance|How much a magnetic path resists the flux, like resistance for current. Air gaps have high reluctance.",
    "Transformer|Two coils wound on one iron core. AC in the first coil makes a changing flux that induces a voltage in the second, so the voltage is stepped up or down. It works only on AC.",
    "Turns ratio|V1/V2 = N1/N2. A coil with twice the turns gives twice the voltage. Current changes the opposite way because power stays almost the same.",
    "Efficiency|Output power divided by input power. Transformers are very efficient because only small losses occur in the core and windings."
  ]);
  E("4.1.4", [
    "Transient analysis|When a switch is closed, voltage and current do not jump to their final values at once but change gradually. Transient analysis studies that short-lived change.",
    "Transient|The temporary change between two steady states, such as a capacitor charging after the switch is closed.",
    "Time constant|How fast the change happens: tau = RC or L/R. After one tau a charging capacitor reaches 63% of its final voltage, and after 5 tau it is practically complete.",
    "Filter|A circuit that lets some frequencies through and blocks others, like a sieve for signals.",
    "Low-pass filter|Passes slow signals (low frequencies) and weakens fast ones. A resistor with a capacitor to ground makes one.",
    "High-pass filter|Passes fast signals and blocks slow ones and DC. A series capacitor with a resistor to ground makes one.",
    "Cut-off frequency|The frequency where the output falls to 70.7% of the input (-3 dB). It marks the edge between pass and stop."
  ]);
  E("4.2.1", [
    "Semiconductor|A material such as silicon that is neither a good conductor nor an insulator. Its conduction can be controlled, which makes electronics possible.",
    "Doping|Adding a tiny amount of impurity to pure silicon. N-type has extra electrons and p-type has 'holes' (missing electrons).",
    "PN junction diode|A p-type and an n-type piece joined together. Current flows easily in one direction (forward) and hardly at all in the other (reverse), like a one-way valve.",
    "Rectifier|Uses diodes to turn AC into DC, because the diode only lets one half of each cycle through.",
    "Zener diode|A diode made to conduct safely in reverse at a fixed voltage. It is used to hold a steady voltage in a regulator.",
    "Transistor (BJT)|A three-leg device where a small current into the base controls a much larger current from collector to emitter. It works as an amplifier or an electronic switch."
  ]);
  E("4.2.2", [
    "Transistor model|A transistor is non-linear, but for small signals it can be replaced by a simple equivalent circuit of resistors and sources, so ordinary circuit laws can be used.",
    "h-parameter model|Describes the transistor as a black box with four standard numbers (hie, hre, hfe, hoe), which are usually given in the data sheet.",
    "r-e model|A simpler model that treats the base-emitter junction as a small resistance re = 26 mV / IE.",
    "Current gain (beta)|How many times bigger the collector current is than the base current: IC = beta x IB."
  ]);
  E("4.2.3", [
    "Biasing|Giving the transistor the correct steady DC voltages and currents so that it works in the right region before the signal is applied.",
    "Q-point|The quiet DC operating point (no signal). It should sit near the middle of the load line so the signal can swing both ways without distortion.",
    "Voltage-divider bias|Two resistors at the base set a steady base voltage. This keeps the Q-point stable even if beta changes, so it is the most popular bias circuit.",
    "Amplification|Making a signal bigger. A small input controls a bigger supply so the output copy has more voltage or power.",
    "Thermal runaway|Heat raises the current, the larger current makes more heat, and so on until the transistor is damaged. Good biasing prevents it."
  ]);
  E("4.2.4", [
    "Small-signal amplifier|Handles tiny signals (microphone, antenna) so the transistor stays in its straight-line region and the output is a larger exact copy.",
    "Frequency response|A graph showing how the gain changes with frequency. Gain drops at low frequencies (coupling capacitors) and at high frequencies (transistor capacitances).",
    "Bandwidth|The range of frequencies the amplifier passes well, from the lower to the upper half-power (-3 dB) frequency.",
    "Miller effect|A small capacitor between input and output of an inverting amplifier looks much larger at the input (multiplied by 1 + gain), which limits high-frequency gain."
  ]);
  E("4.2.5", [
    "Large-signal (power) amplifier|The last stage that supplies real power to a load such as a loudspeaker. Efficiency and heat matter most.",
    "Class A / B / AB / C|Class A conducts the whole cycle (clean but inefficient); B conducts half the cycle (efficient, needs two transistors in push-pull); AB removes the crossover distortion; C conducts less than half (radio frequency power).",
    "Feedback|Taking a part of the output and feeding it back to the input.",
    "Negative feedback|The fed-back signal opposes the input. Gain falls, but distortion and noise fall, bandwidth grows and the gain becomes stable.",
    "Oscillator|A circuit that makes a signal by itself, with no input, such as a clock or a radio carrier. It uses positive feedback with a tuned circuit.",
    "Barkhausen criterion|To oscillate, the loop gain must be 1 and the total phase shift round the loop 0 or 360 degrees, so the feedback reinforces itself."
  ]);
  E("4.2.6", [
    "Operational amplifier|An IC with two inputs (+ and -) and one output that has enormous gain. Feedback resistors decide the gain, so it can add, subtract, filter and amplify.",
    "Virtual ground|With negative feedback, the op-amp keeps both inputs at the same voltage. In an inverting amplifier the - input is held at about 0 V even though it is not connected to ground.",
    "Inverting amplifier|The signal goes to the - input; gain = -Rf/Rin and the output is flipped upside down.",
    "Non-inverting amplifier|The signal goes to the + input; gain = 1 + Rf/R1 and the output is in phase with the input.",
    "CMRR|Common-mode rejection ratio: the ability to ignore noise that appears equally on both inputs and amplify only the difference. A higher value is better."
  ]);

  E("5.1", [
    "Communication system|Any arrangement that carries a message from a source to a destination: source, transmitter, channel, receiver, destination.",
    "Analog communication|The message (such as voice or music) is sent as a continuous signal, as in AM and FM radio.",
    "Digital communication|The message is first converted to bits, which are then sent. Bits can be cleaned up, checked for errors and encrypted, so quality is better.",
    "Transmitter|Prepares the message for the channel: encodes it and modulates a carrier so it can travel far.",
    "Channel|The path the signal travels through: a copper wire, optical fibre or the air.",
    "Noise|Unwanted random disturbance added by the channel and equipment. It is the main enemy of good reception.",
    "Receiver|Reverses what the transmitter did: it picks up the weak signal, demodulates and decodes it to get back the message."
  ]);
  E("5.2", [
    "Modulation|Low-frequency voice cannot travel far by itself, so it is 'riding' a high-frequency carrier wave. Modulation is the changing of the carrier in step with the message.",
    "Analog modulation|The message is continuous and varies the carrier smoothly: AM (amplitude), FM (frequency), PM (phase).",
    "Digital modulation|The message is bits, and the carrier is switched between a few fixed states: ASK, FSK and PSK.",
    "Amplitude modulation (AM)|The height (amplitude) of the carrier follows the message. It is simple but easily affected by noise.",
    "Frequency modulation (FM)|The frequency of the carrier moves up and down with the message while the amplitude stays constant. It is more resistant to noise, which is why FM radio sounds clearer.",
    "ASK / FSK / PSK|Digital modulation: 1 and 0 are shown by changing the carrier's amplitude (ASK), frequency (FSK) or phase (PSK).",
    "PCM|Sample the analog signal, round each sample to a level (quantize) and write it as a binary number. It is how digital telephony and CDs work.",
    "Nyquist rate|To rebuild a signal without loss, sample at least twice its highest frequency."
  ]);
  E("5.3", [
    "Error detection|Add a few extra bits so the receiver can tell that something went wrong, then ask for a resend.",
    "Error correction|Add enough extra bits that the receiver can find and fix the wrong bit by itself, without a resend (useful for space links and storage).",
    "Parity bit|One extra bit chosen so that the total number of 1s is even (or odd). It detects any single-bit error but cannot say which bit.",
    "Hamming distance|The number of positions where two code words differ. To detect d errors the minimum distance must be d + 1, and to correct t errors it must be 2t + 1.",
    "CRC|The data is treated as a big binary number and divided by a fixed polynomial; the remainder is sent along. The receiver repeats the division and checks the remainder. It catches most burst errors."
  ]);
  E("5.4", [
    "SNR|Signal power divided by noise power, usually in decibels. A high SNR means a clean signal.",
    "BER|The fraction of the bits sent that arrive wrong. A smaller BER means a more reliable link.",
    "Channel capacity|Shannon's limit on error-free speed: C = B log2(1 + SNR). More bandwidth or a better SNR gives a higher possible bit rate.",
    "Eb/N0|Energy per bit compared with noise. It is a fair way to compare modulation schemes: for the same Eb/N0, PSK gives a lower BER than ASK or FSK."
  ]);
})();
