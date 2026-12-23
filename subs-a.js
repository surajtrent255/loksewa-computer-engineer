/* Section A: topics 1-5. addSub(code, title, one-line trick, [5 important points]) */
(function () {
  var S = window.addSub;

  /* ---------- 1. Computer Networks ---------- */
  S("1.1", "Protocol stack, switching",
    "Post office: Application writes the letter, Transport names the person (port), Network the city (IP), Link the next van (MAC), Physical is the road.",
    [
      "The TCP/IP stack has 5 layers (Application, Transport, Network, Link, Physical); OSI has 7 and adds Presentation and Session.",
      "Each layer uses the layer below and adds its own header (encapsulation); the receiver strips headers in reverse order.",
      "Circuit switching reserves a dedicated path for the whole call (telephone): constant delay but idle capacity is wasted.",
      "Packet switching splits data into packets that share links with store-and-forward: efficient for bursty data but delay varies.",
      "Total delay = processing + queuing + transmission (L/R) + propagation (distance/speed)."
    ]);
  S("1.2", "Link layer: error detection, MAC, ARP, Ethernet, CSMA/CD, hubs/bridges/switches, wireless LAN, PPP, WAN",
    "Link layer is the local postman: it knows only MAC addresses on the same street, so ARP shouts 'who has this IP?' and the owner replies with its MAC.",
    [
      "Services: framing, link access, reliable delivery and error detection/correction between adjacent nodes; error detection uses parity, checksum and CRC (strongest), correction uses Hamming code.",
      "A MAC address is 48 bits and burned into the NIC; ARP maps IP to MAC by a broadcast request and a unicast reply.",
      "Multiple access: channel partitioning (TDMA/FDMA), random access (ALOHA, CSMA) and taking turns (polling, token); Ethernet uses CSMA/CD (listen, send, detect collision, back off exponentially).",
      "A hub repeats bits to all ports (one collision domain), a bridge/switch filters and forwards by learned MAC table (switch = multiport bridge); Wi-Fi uses CSMA/CA because collisions cannot be detected.",
      "PPP is a point-to-point link protocol with framing, LCP and authentication (PAP/CHAP); wide-area protocols include Frame Relay and ATM."
    ]);
  S("1.3", "Network layer: datagram/VC, routing, IP, fragmentation, ICMP, RIP, OSPF, router internals, IPv6",
    "Network layer is GPS: the IP address is the destination and every router checks its map (routing table) at each junction.",
    [
      "Datagram network routes each packet independently with the full destination address; virtual circuit sets up a path first and uses short VC numbers.",
      "RIP is distance-vector (shares tables with neighbours, hop count, max 15, count-to-infinity problem); OSPF is link-state (every router knows the whole map and runs Dijkstra).",
      "IPv4 is 32-bit (classes A-E, subnet mask, CIDR); IPv6 is 128-bit with a simpler header and no router fragmentation.",
      "Fragmentation splits a packet larger than the MTU; the destination reassembles using ID, flags and offset; ICMP reports errors (ping, traceroute).",
      "Router internals: input ports, switching fabric (memory, bus, crossbar), output ports with queues, and the routing processor."
    ]);
  S("1.4", "Transport layer: UDP, TCP, flow and congestion control",
    "UDP is a postcard (send and forget); TCP is registered post (receipt, resend, order); the port number picks the person.",
    [
      "Transport gives process-to-process delivery: multiplexing gathers data from many sockets, demultiplexing hands segments to the right socket by port.",
      "UDP: connectionless, 8-byte header, checksum only, no reliability; TCP: connection-oriented, reliable and ordered with 20-60 byte header.",
      "TCP reliability uses sequence and ACK numbers, timers and retransmission; it opens with a 3-way handshake (SYN, SYN-ACK, ACK) and closes with FIN.",
      "Flow control uses the receiver window (rwnd) so the sender cannot overflow the receiver.",
      "Congestion control: slow start (doubling), congestion avoidance (+1 per RTT), halve ssthresh on loss (AIMD), fast retransmit after 3 duplicate ACKs."
    ]);
  S("1.5", "Application layer: Web, FTP, e-mail, DNS, sockets",
    "Each app has its own language: HTTP browses, SMTP sends mail, POP/IMAP collect it, FTP moves files, DNS is the phonebook.",
    [
      "HTTP (port 80, HTTPS 443) is request/response and stateless; cookies add state; web caches and proxies answer repeated requests locally.",
      "FTP uses two connections: control (21) and data (20); SMTP (25) pushes mail, POP3 (110) downloads it and IMAP (143) keeps it on the server.",
      "DNS (53) translates names to IPs through a hierarchy (root, TLD, authoritative) with recursive/iterative queries and caching.",
      "DNS records: A (IPv4), AAAA (IPv6), MX (mail), CNAME (alias), NS (name server).",
      "Socket programming: a socket = IP + port; TCP uses SOCK_STREAM (connect/accept), UDP uses SOCK_DGRAM (sendto/recvfrom)."
    ]);
  S("1.6", "Distributed system, clusters",
    "Many computers, one face: the user sees one system while work is shared and failures are hidden.",
    [
      "A distributed system is a set of independent computers connected by a network that appears as a single system.",
      "Goals: resource sharing, openness, scalability and transparency (access, location, replication, failure).",
      "Challenges: no global clock, partial failure, concurrency and message delay.",
      "A cluster is a group of tightly coupled computers working as one for performance or high availability (failover).",
      "Cluster types: load-balancing, high-availability and high-performance (Beowulf); middleware such as RPC and message passing connects the nodes."
    ]);

  /* ---------- 2. Computer Architecture ---------- */
  S("2.1", "Basic structures: sequential circuits, state table/diagram, von Neumann / Harvard, RISC / CISC",
    "Von Neumann = one road for code and data; Harvard = two roads; RISC = many quick simple steps; CISC = fewer complex steps.",
    [
      "Sequential circuit output depends on input and stored state; design flow: state diagram, state table, state assignment, flip-flop excitation, logic.",
      "Mealy output depends on state and input; Moore output depends on state only.",
      "Von Neumann: one memory and bus for program and data (stored program, 'von Neumann bottleneck').",
      "Harvard: separate instruction and data memories so both can be fetched at once (DSPs, microcontrollers).",
      "RISC: fixed-length simple instructions, load/store, many registers, easy pipelining; CISC: variable-length complex instructions with microcode."
    ]);
  S("2.2", "Addressing methods and programs, data representation, arithmetic, operational concepts, bus structures, instruction cycle",
    "Instruction cycle is a cook with a recipe: fetch the step, decode what it says, execute it.",
    [
      "Cycle: fetch (PC to MAR, memory to IR, PC + 1), decode, execute, store the result.",
      "Data representation: sign-magnitude, 1's complement, 2's complement (used in practice), BCD, ASCII and IEEE-754 floating point.",
      "Addition and subtraction use 2's complement; overflow occurs when the carries into and out of the sign bit differ.",
      "Bus structures: address bus (one-way), data bus (two-way), control bus; single-bus vs multiple-bus; bus width decides memory size and word size.",
      "Key registers: PC, IR, MAR, MDR, accumulator, general-purpose registers and the flag/status register."
    ]);
  S("2.3", "Processing unit: instruction formats, arithmetic and logical instructions",
    "Instruction = verb + nouns: the opcode is the verb, the operands are the nouns.",
    [
      "An instruction format has an opcode field and address/operand fields (plus mode bits).",
      "By address count: 3-address, 2-address, 1-address (accumulator) and 0-address (stack) machines.",
      "Fixed-length formats decode fast; variable-length formats save code space.",
      "Arithmetic instructions: ADD, SUB, MUL, DIV, INC, DEC; logical: AND, OR, XOR, NOT, shifts and rotates.",
      "The ALU executes them and sets flags (Z, C, S, O); the control unit (hardwired or microprogrammed) generates the signals."
    ]);
  S("2.4", "Addressing modes",
    "The mode says how the operand is found: in the instruction (immediate), at the address (direct), or at an address holding the address (indirect).",
    [
      "Immediate: operand is in the instruction itself (no memory access); Direct: instruction holds the operand's address.",
      "Indirect: instruction holds the address of the address (one extra memory read); register and register-indirect use a register for the operand or its address.",
      "Indexed: EA = base address + index register (arrays); base-register: EA = base + displacement (relocation).",
      "Relative: EA = PC + offset (branches, position independent code).",
      "Stack and auto-increment/decrement modes support push/pop and array walking."
    ]);
  S("2.5", "Input/Output organization: programmed I/O, memory-mapped I/O, interrupts, DMA",
    "Polling = checking the oven every minute; interrupt = the oven rings; DMA = a helper carries the food while you keep working.",
    [
      "Programmed I/O: the CPU polls the device status register, wasting time.",
      "Interrupt-driven I/O: the device signals; the CPU saves state, runs the ISR through a vector and returns; interrupts can be maskable, vectored and prioritised (daisy chain).",
      "DMA: the controller moves a block directly between device and memory; the CPU only sets address and count and handles the final interrupt (burst or cycle-stealing).",
      "Memory-mapped I/O uses ordinary load/store in the shared address space; isolated I/O uses separate IN/OUT instructions.",
      "An I/O interface has ports and status, data and control registers with handshaking."
    ]);
  S("2.6", "Arithmetic",
    "Subtract by adding the 2's complement; Booth's method skips runs of 1s.",
    [
      "Addition is binary addition with carry; subtraction A - B = A + 2's complement of B.",
      "Overflow: two positives give a negative or two negatives give a positive.",
      "Multiplication: shift-and-add; Booth's recoding handles signed numbers and skips strings of 1s.",
      "Division: restoring and non-restoring algorithms.",
      "IEEE-754 single precision = 1 sign + 8 exponent (bias 127) + 23 mantissa bits; value = (-1)^s x 1.m x 2^(e-127)."
    ]);
  S("2.7", "Memory systems",
    "Memory pyramid: the faster, the smaller and dearer: cache is your desk, RAM the shelf, disk the warehouse.",
    [
      "Hierarchy: registers, cache (SRAM), main memory (DRAM), secondary storage; it works because of locality of reference (temporal and spatial).",
      "Cache mapping: direct (one place), fully associative (anywhere), set-associative (one set); replacement LRU/FIFO; write-through vs write-back.",
      "Effective access time = h x tc + (1 - h) x tm, where h is the hit ratio.",
      "Virtual memory uses paging, a page table and a TLB to give an address space larger than RAM.",
      "Interleaving and RAM/ROM types (SRAM, DRAM, EPROM) improve speed and capacity."
    ]);
  S("2.8", "808X and Intel microprocessors: programming and interfacing",
    "Address lines decide memory: 8085 has 16 lines = 64 KB; 8086 has 20 lines = 1 MB.",
    [
      "8085: 8-bit, 40 pins, multiplexed AD0-AD7 (ALE latches the low address byte), 16-bit address bus (64 KB), flags S, Z, AC, P, CY.",
      "8085 interrupts by priority: TRAP (highest, non-maskable), RST 7.5, RST 6.5, RST 5.5, INTR (lowest).",
      "8086: 16-bit, 20-bit address (1 MB), segment registers CS, DS, SS, ES; physical address = segment x 16 + offset; BIU and EU work in parallel (pipelining).",
      "Interfacing chips: 8255 PPI (3 ports), 8259 PIC, 8237 DMAC, 8253/54 timer, 8251 USART.",
      "Assembly programs (sum of an array, largest number) use MOV, ADD, CMP, JMP/conditional jumps and a counter register for the loop."
    ]);

  /* ---------- 3. Digital Design ---------- */
  S("3.1", "Digital and analog systems, number systems",
    "Digital is a staircase of fixed steps; analog is a smooth ramp.",
    [
      "Analog signals vary continuously; digital signals have discrete levels (0/1), are more noise-immune and easy to store.",
      "Decimal to binary by repeated division by 2; binary to octal by grouping 3 bits, to hex by grouping 4 bits.",
      "1's complement flips bits, 2's complement flips and adds 1; n-bit 2's complement range is -2^(n-1) to 2^(n-1) - 1.",
      "Codes: BCD (4 bits per decimal digit), Gray (one bit changes at a time), ASCII, excess-3.",
      "Binary subtraction is done by adding the complement; a parity bit gives simple error detection."
    ]);
  S("3.2", "Logic elements",
    "AND = two switches in series, OR = two switches in parallel, NOT = a reverser; De Morgan: break the bar, change the sign.",
    [
      "Basic gates AND, OR, NOT; derived gates NAND, NOR, XOR, XNOR.",
      "NAND and NOR are universal gates: any logic function can be built from either alone.",
      "XOR is 1 when the inputs differ (odd number of 1s); XNOR is 1 when they are equal.",
      "De Morgan: (AB)' = A' + B' and (A + B)' = A'B'; absorption: A + AB = A.",
      "Gate parameters: propagation delay, fan-in, fan-out; positive vs negative logic."
    ]);
  S("3.3", "Combinational logic circuits",
    "Combinational = calculator: no memory, the output follows the input right now.",
    [
      "Output depends only on present inputs; design: truth table, K-map simplification, gate implementation.",
      "K-map: group adjacent 1s in powers of 2 (1, 2, 4, 8, wrap-around allowed), use don't-cares; SOP uses minterms, POS uses maxterms.",
      "Quine-McCluskey (tabular) method minimises functions with many variables.",
      "Hazards (static and dynamic) are glitches from unequal gate delays; remove them by adding redundant terms.",
      "Examples: adders, comparators, encoders, decoders, multiplexers, parity generators."
    ]);
  S("3.4", "Sequential logic",
    "Sequential = notebook: it remembers the past; JK flip-flop: J Jumps to 1, K Knocks to 0, both = toggle.",
    [
      "Output depends on present input and past state (feedback and memory).",
      "A latch is level-sensitive; a flip-flop is edge-triggered; types: SR (11 invalid), JK (11 toggles), D (copies input), T (toggles).",
      "Race-around in JK is solved by master-slave or edge triggering.",
      "Excitation tables are used for design; D: Q+ = D, T: Q+ = T xor Q.",
      "Synchronous circuits share one clock; asynchronous ones react to input changes; setup and hold times must be met."
    ]);
  S("3.5", "Arithmetic circuits",
    "Full adder = three-way gossip: sum = odd number of 1s, carry = at least two 1s.",
    [
      "Half adder: Sum = A xor B, Carry = A.B; full adder adds carry-in: S = A xor B xor Cin, Cout = AB + Cin(A xor B).",
      "Ripple-carry adder chains full adders; its delay grows with n.",
      "Carry look-ahead computes carries in parallel using generate G = AB and propagate P = A xor B.",
      "Subtractor / adder-subtractor: XOR gates plus carry-in 1 add the 2's complement.",
      "Comparators check A > B, A = B, A < B; array multipliers use AND gates and adders."
    ]);
  S("3.6", "MSI logic circuits",
    "Mux is a railway switch (many tracks in, one out); a decoder lights one lamp for each code.",
    [
      "Multiplexer: 2^n inputs, n select lines, one output; any n-variable function can be built with a 2^(n-1):1 mux.",
      "Demultiplexer: one input to one of 2^n outputs; decoder: n inputs to 2^n one-hot outputs (74138 is 3-to-8).",
      "Encoder: 2^n inputs to an n-bit code; a priority encoder resolves several active inputs.",
      "Other MSI chips: magnitude comparator (7485), parity generator/checker, code converters.",
      "MSI means about 12-100 gates per chip; decoders and muxes implement Boolean functions directly."
    ]);
  S("3.7", "Counters and registers",
    "Counter = odometer; register = a row of flip-flops holding a word; shift register = conveyor belt.",
    [
      "Register: flip-flops storing a word; shift registers are SISO, SIPO, PISO, PIPO.",
      "Ripple (asynchronous) counter: each flip-flop clocks the next - simple but delay accumulates.",
      "Synchronous counter: one common clock; for T flip-flops, bit i toggles when all lower bits are 1.",
      "A mod-N counter has N states and needs n flip-flops with 2^n >= N; reset on count N.",
      "Ring counter: n states with n flip-flops (one-hot); Johnson counter: 2n states with n flip-flops."
    ]);
  S("3.8", "IC logic families",
    "TTL is fast but thirsty, CMOS sips power, ECL is the fastest racer.",
    [
      "TTL (bipolar): fast, higher power, 5 V supply; CMOS: very low static power, high noise immunity, wide supply; ECL: fastest, non-saturating, high power.",
      "Parameters: propagation delay, power dissipation, noise margin, fan-in, fan-out, speed-power product.",
      "Output types: totem-pole, open-collector (wired-AND, needs pull-up) and tri-state (high-Z for buses).",
      "TTL input levels: high >= 2 V, low <= 0.8 V.",
      "A Schmitt-trigger input gives hysteresis and cleans noisy signals."
    ]);
  S("3.9", "Interfacing with analog devices",
    "ADC is a ruler that turns length into numbers; DAC turns numbers back into voltage.",
    [
      "DAC converts a digital code to voltage: weighted-resistor and R-2R ladder types; resolution = Vref / 2^n.",
      "ADC types: flash (fastest, 2^n - 1 comparators), successive approximation (n clocks, very common), dual-slope (accurate, slow), counter/ramp.",
      "Sampling must satisfy fs >= 2 fmax; a sample-and-hold keeps the input steady during conversion.",
      "Quantization error is up to +/- 1/2 LSB; more bits give better resolution.",
      "Op-amp comparators and signal conditioning connect sensors to the ADC."
    ]);
  S("3.10", "Memory devices",
    "SRAM is a light switch (stays set); DRAM is a leaky bucket (must be refilled).",
    [
      "ROM family: mask ROM, PROM (program once), EPROM (UV erase), EEPROM (electrical erase), Flash (block erase).",
      "SRAM: flip-flop cells, fast, no refresh, costly (cache); DRAM: one transistor + capacitor, dense, needs refresh (main memory).",
      "Capacity = 2^(address lines) x data width; address decoding selects chips.",
      "Volatile memory (RAM) loses data without power; non-volatile (ROM, flash) keeps it.",
      "Access time and cycle time describe memory speed."
    ]);

  /* ---------- 4. Basic Electrical & Electronics ---------- */
  S("4.1.1", "Basic circuit theory",
    "Series shares the current, parallel shares the voltage.",
    [
      "Ohm's law V = IR; power P = VI = I^2 R.",
      "KCL: currents at a node sum to zero (charge conserved); KVL: voltages around a loop sum to zero (energy conserved).",
      "Series resistances add; parallel: 1/R = sum of 1/Ri; voltage and current divider rules.",
      "Thevenin (Vth in series with Rth), Norton (In in parallel with Rn) and superposition (linear circuits only).",
      "Maximum power transfer occurs when RL = Rth; mesh and nodal analysis solve larger networks."
    ]);
  S("4.1.2", "AC circuit fundamentals",
    "CIVIL: in C, current (I) leads voltage (V); in L, voltage leads current.",
    [
      "Sine wave: RMS = Vm / sqrt(2) = 0.707 Vm; the average over a full cycle is zero.",
      "XL = 2 pi f L, XC = 1 / (2 pi f C), Z = sqrt(R^2 + (XL - XC)^2).",
      "Phasors show magnitude and phase; power factor = cos(phi); real power P = VI cos(phi).",
      "Series resonance at XL = XC, f0 = 1 / (2 pi sqrt(LC)): impedance is minimum, current maximum; Q = XL / R.",
      "Three-phase star connection: line voltage = sqrt(3) x phase voltage."
    ]);
  S("4.1.3", "Magnetic circuits and transformers",
    "Transformer is a water gearbox: voltage steps up, current steps down, power stays about the same.",
    [
      "Magnetic circuit: mmf = N I and flux = mmf / reluctance (the analogue of V = IR).",
      "A transformer works on mutual induction with AC only: V1/V2 = N1/N2 = I2/I1.",
      "Losses: copper loss (I^2 R) and iron loss (hysteresis + eddy current); efficiency = output / input.",
      "EMF equation: E = 4.44 f N phi_m.",
      "Types: step-up, step-down, auto, isolation, current and potential transformers."
    ]);
  S("4.1.4", "Transient analysis, filters",
    "Time constant: a capacitor reaches 63% in one tau and is practically full in 5 tau.",
    [
      "RC: tau = RC; charging v = V(1 - e^(-t/tau)), discharging v = V e^(-t/tau); RL: tau = L/R.",
      "In one time constant the response reaches 63.2% of the final value; in 5 tau about 99%.",
      "Low-pass filter passes low frequencies, high-pass passes high, band-pass passes a band, band-stop blocks a band.",
      "Cut-off (-3 dB) frequency of an RC filter: fc = 1 / (2 pi R C).",
      "Active filters use op-amps; roll-off is 20 dB per decade for each order."
    ]);
  S("4.2.1", "Semiconductors, diodes and diode circuits, transistors",
    "Diode is a one-way valve: forward conducts (0.7 V silicon), reverse blocks.",
    [
      "Doping with donors gives n-type and with acceptors gives p-type; a PN junction forms a depletion region.",
      "Forward bias conducts above 0.7 V (Si) or 0.3 V (Ge); reverse bias gives tiny leakage until breakdown.",
      "Half-wave rectifier efficiency 40.6%, full-wave 81.2%; a capacitor filter smooths ripple; a Zener in reverse breakdown regulates voltage; clippers and clampers shape waveforms.",
      "BJT: three layers (NPN/PNP) with heavily doped emitter, thin base, large collector; Ie = Ib + Ic and beta = Ic / Ib.",
      "BJT regions: cut-off (switch off), active (amplifier), saturation (switch on); FET is voltage-controlled with very high input impedance."
    ]);
  S("4.2.2", "Transistor modeling",
    "A model swaps the transistor for a simple equivalent circuit that is valid only for small signals.",
    [
      "Small-signal models: hybrid-pi and h-parameters (hie, hfe, hre, hoe).",
      "r-e model: re = 26 mV / IE at room temperature.",
      "Models hold only for small signals around the dc Q-point.",
      "Ebers-Moll is the large-signal model of the BJT.",
      "Input resistance, output resistance, current gain and voltage gain are calculated from the model."
    ]);
  S("4.2.3", "Biasing and amplification",
    "Bias puts the resting point in the middle of the load line so the wave is not clipped.",
    [
      "Biasing sets the Q-point (IC, VCE) on the dc load line in the active region.",
      "Fixed bias is simple but unstable; emitter-stabilised and voltage-divider bias are stable (voltage divider is best).",
      "Thermal runaway: heat raises Ic which raises heat; bias stabilisation prevents it.",
      "Stability factor S = change in Ic / change in Ico; smaller is better.",
      "Configurations: CE (high gain, 180 degree phase shift), CC (gain near 1, high input impedance), CB (low input impedance, good high-frequency response)."
    ]);
  S("4.2.4", "Small signal amplifiers and frequency response",
    "Gain is flat in the middle; coupling capacitors cut the low end and transistor capacitances cut the high end.",
    [
      "Gain A = Vout / Vin; in decibels 20 log10(A).",
      "Bandwidth = fH - fL, where gain falls to 0.707 of midband (-3 dB).",
      "Low-frequency fall-off comes from coupling and bypass capacitors; high-frequency fall-off from junction and stray capacitances (Miller effect).",
      "Multistage amplifiers (RC, direct, transformer coupled): total gain = product of stage gains.",
      "Gain-bandwidth product is roughly constant."
    ]);
  S("4.2.5", "Large signal amplifiers, feedback amplifiers and oscillators",
    "Conduction angle: Class A 360, Class B 180, Class AB slightly above 180, Class C below 180 degrees.",
    [
      "Power amplifier classes: A (360 degrees, efficiency up to 25-50%), B (180 degrees, up to 78.5%, push-pull), AB (removes crossover distortion), C (less than 180 degrees, tuned RF).",
      "Negative feedback lowers gain but improves stability, bandwidth and distortion; positive feedback causes oscillation.",
      "Four feedback topologies: voltage-series, voltage-shunt, current-series, current-shunt.",
      "Barkhausen criterion: loop gain A x beta = 1 and total phase shift 0 (or 360) degrees.",
      "Oscillators: RC phase-shift and Wien bridge (audio), Colpitts and Hartley (LC, RF), crystal (most stable)."
    ]);
  S("4.2.6", "Operational amplifiers",
    "Ideal op-amp has infinite gain and input resistance and zero output resistance, so both inputs sit at the same voltage (virtual short).",
    [
      "Ideal op-amp: A = infinity, Zin = infinity, Zout = 0, infinite bandwidth, CMRR = infinity.",
      "Inverting gain = -Rf / Rin; non-inverting gain = 1 + Rf / Rin; voltage follower gain = 1.",
      "Other circuits: summer, difference amplifier, integrator, differentiator.",
      "Comparator, Schmitt trigger and precision rectifier use open-loop gain or positive feedback.",
      "Specifications: slew rate, CMRR, input offset voltage, gain-bandwidth product (741: about 1 MHz)."
    ]);

  /* ---------- 5. Principles of Electronic Communications ---------- */
  S("5.1", "Block diagram of analog / digital communication system",
    "A message travels like a parcel: pack it (encode and modulate), carry it (channel), unpack it (demodulate and decode).",
    [
      "Elements: source, input transducer, transmitter (modulator), channel, receiver (demodulator), output transducer, destination.",
      "Noise enters in the channel and is the main limit on performance.",
      "A digital system adds a source encoder, channel encoder and their decoders.",
      "Modulation allows small antennas (about wavelength/4), multiplexing and noise reduction.",
      "Channels are wired (twisted pair, coaxial, fibre) or wireless (radio, microwave, satellite); modes are simplex, half-duplex and full-duplex."
    ]);
  S("5.2", "Analog and digital modulation techniques",
    "AM varies Amplitude, FM varies Frequency, PM varies Phase; the letter before M names what changes (same for ASK, FSK, PSK).",
    [
      "AM: m = Vm / Vc <= 1; bandwidth 2 fm; Pt = Pc(1 + m^2/2); DSB-SC and SSB save power and bandwidth.",
      "FM: modulation index = delta f / fm; Carson's bandwidth = 2(delta f + fm); better noise immunity than AM.",
      "Sampling theorem fs >= 2 fmax; PCM = sample, quantize, encode; delta modulation sends 1 bit per sample.",
      "Digital modulation: ASK, FSK, PSK (BPSK, QPSK) and QAM; bit rate = baud rate x bits per symbol.",
      "Multiplexing: FDM shares frequency slices, TDM shares time slots."
    ]);
  S("5.3", "Fundamentals of error detection and correction",
    "To detect e errors you need distance e + 1; to correct e errors you need 2e + 1.",
    [
      "Detection: parity, checksum, CRC; correction: Hamming code, convolutional codes, FEC.",
      "Hamming distance d detects d - 1 errors and corrects floor((d - 1)/2).",
      "Hamming code: parity bits at positions 1, 2, 4, 8...; number of parity bits satisfies 2^r >= m + r + 1.",
      "CRC: divide the message (with zeros appended) by the generator polynomial; the remainder is the check; a zero remainder at the receiver means no error.",
      "ARQ (stop-and-wait, go-back-N, selective repeat) retransmits damaged frames; FEC corrects without retransmission."
    ]);
  S("5.4", "Performance evaluation: SNR and BER",
    "SNR says how loud the signal is compared with the noise; BER says how many bits arrive wrong.",
    [
      "SNR = signal power / noise power; SNR(dB) = 10 log10(S/N).",
      "BER = number of bit errors / total bits sent; it falls as Eb/N0 rises.",
      "PSK performs better than ASK and FSK at the same Eb/N0.",
      "Shannon capacity C = B log2(1 + SNR) is the maximum error-free rate.",
      "Quantization SNR is about 6.02 n + 1.76 dB for n-bit PCM; FM trades extra bandwidth for better SNR than AM."
    ]);
})();
