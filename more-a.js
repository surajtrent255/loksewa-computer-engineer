// Extra examples per subtopic, Section A (topics 1-5). Shown in a collapsible "More examples" box.
window.MORE = window.MORE || {};
(function () {
  function M(code, list) { window.MORE[code] = list; }

  M("1.1", [
    "Sending an e-mail: SMTP (application) -> TCP (transport) -> IP (network) -> Ethernet or Wi-Fi (link) -> signals on the cable (physical); the receiver unwraps the layers in reverse.",
    "Encapsulation: a 100-byte message gets a 20-byte TCP header, then a 20-byte IP header, then a link header and trailer, so more bytes travel than the message itself.",
    "Phone call versus WhatsApp message: the call reserves a path (circuit switching) while the message is split into packets that share the network (packet switching)."
  ]);
  M("1.2", [
    "Even parity: data 1011001 has four 1s, so the parity bit is 0 (total stays even); if one bit flips in transit the count becomes odd and the receiver detects it.",
    "A switch has MAC table: port 1 = A, port 2 = B. A frame from A to B goes only out of port 2; a frame to an unknown MAC is flooded to all ports and the switch then learns the answer.",
    "ARP at work: PC 192.168.1.10 wants 192.168.1.20, broadcasts 'who has .20?', and the owner replies with its MAC address, which is then cached."
  ]);
  M("1.3", [
    "Dijkstra in OSPF: from router A with links A-B = 2, A-C = 5, B-C = 1, the cheapest path to C is A-B-C with cost 3 (not the direct cost 5).",
    "Fragmentation: a 4000-byte datagram crossing a link with MTU 1500 (20-byte header) is split into three fragments of 1480, 1480 and 1020 data bytes.",
    "IPv4 192.168.1.5 with mask 255.255.255.0: the network is 192.168.1.0 and the host part is 5; the network holds 254 usable hosts."
  ]);
  M("1.4", [
    "TCP handshake: client sends SYN, server replies SYN-ACK, client sends ACK; only then is data sent.",
    "DNS queries and video calls use UDP because a late or lost packet is better skipped than waited for; a file download uses TCP because every byte must arrive in order.",
    "Congestion window: starts at 1 MSS, doubles each round trip in slow start (1, 2, 4, 8, 16), then grows by 1 per round trip after the threshold; on loss the threshold is halved."
  ]);
  M("1.5", [
    "Typing www.example.com: the browser asks DNS for the IP, opens a TCP connection to port 80/443, sends 'GET /' and shows the returned HTML.",
    "Sending mail from a Gmail account to Yahoo: your client -> your SMTP server -> receiver's SMTP server; the receiver reads it with IMAP or POP3.",
    "Socket: a chat server listens on 192.168.1.5:5000; each client creates a socket and connects to that IP and port to send messages."
  ]);
  M("1.6", [
    "Google search is a distributed system: thousands of servers answer one query, yet the user sees a single website.",
    "A web-hosting cluster of 5 servers behind a load balancer: if one server fails, the other four continue serving users.",
    "Bank branches in Kathmandu and Pokhara use the same accounts database over the network: that is a distributed application."
  ]);

  M("2.1", [
    "Sequential circuit: a 2-bit counter has states 00 -> 01 -> 10 -> 11 -> 00; the state diagram has four circles and arrows for each clock pulse.",
    "Harvard example: an 8051/AVR microcontroller fetches the next instruction from flash memory while reading a sensor value from RAM at the same time.",
    "RISC versus CISC: adding two memory numbers takes LOAD, LOAD, ADD, STORE in RISC (ARM) but a single ADD mem, mem in a CISC (x86)."
  ]);
  M("2.2", [
    "Instruction cycle for ADD R1, R2: fetch it from the address in the PC, decode (opcode ADD), execute (R1 = R1 + R2), then PC moves to the next instruction.",
    "Bus use: to read memory the CPU puts the address 0x2000 on the address bus, activates READ on the control bus and gets the data on the data bus.",
    "Data representation: -5 in 8-bit two's complement is 11111011; the character 'A' is 65 (01000001) in ASCII."
  ]);
  M("2.3", [
    "A 16-bit instruction with a 4-bit opcode and three 4-bit register fields can encode 16 operations on registers R0 to R15, for example ADD R1, R2, R3.",
    "Logical instructions: 10110110 AND 00001111 = 00000110 (masking the lower nibble); XOR with itself clears a register to 0.",
    "Arithmetic: MUL R1, R2 on R1 = 6 and R2 = 7 gives 42; DIV gives the quotient and remainder."
  ]);
  M("2.4", [
    "Immediate: MOV R1, #10 loads 10 directly; Direct: MOV R1, [2000] reads the value stored at address 2000.",
    "Indexed: with base address 1000 and index register 3, the effective address is 1003, which is how you step through an array element by element.",
    "Indirect: if memory location 500 contains 800, the operand is fetched from address 800 (like following a pointer)."
  ]);
  M("2.5", [
    "Keyboard: with interrupts, the CPU runs a word processor and is interrupted only when a key is pressed, instead of polling the keyboard thousands of times a second.",
    "Disk read with DMA: the CPU sets the DMA controller with source, destination and count (4 KB), then continues; DMA interrupts it when the block has been copied.",
    "Memory-mapped I/O: a printer's status register at address 0xFF00 is read with an ordinary LOAD instruction."
  ]);
  M("2.6", [
    "Two's complement subtraction 7 - 5 in 4 bits: 0111 + 1011 (which is -5) = 1 0010, discard the carry to get 0010 = 2.",
    "Overflow: adding 100 + 50 in an 8-bit signed number gives 150, which exceeds 127, so the result looks negative; the overflow flag is set.",
    "IEEE 754: 1.5 in single precision is sign 0, exponent 127 (01111111), mantissa .1000... (since 1.5 = 1.1 binary)."
  ]);
  M("2.7", [
    "Hit ratio example: cache access 10 ns, memory access 100 ns, hit ratio 0.9 gives average time = 0.9 x 10 + 0.1 x 100 = 19 ns.",
    "Virtual memory: a 2 GB program runs on a PC with 1 GB of RAM because only the pages in use are kept in RAM and the rest stay on disk.",
    "Memory hierarchy: a CPU register is read in under 1 ns, cache in about 2 ns, RAM in about 100 ns and an HDD in about 10 ms."
  ]);
  M("2.8", [
    "Segmentation: segment 2000H with offset 0050H gives physical address 20000H + 0050H = 20050H.",
    "Interrupt type 3 (breakpoint) is found at vector address 3 x 4 = 0000CH in the interrupt vector table.",
    "8255 PPI: configured so Port A is output to LEDs and Port B is input from switches, by writing a control word to the control register."
  ]);

  M("3.1", [
    "Convert decimal 13 to binary: 13/2 = 6 r1, 6/2 = 3 r0, 3/2 = 1 r1, 1/2 = 0 r1; reading upward gives 1101.",
    "Hexadecimal: binary 1010 1111 is AF in hex (A = 1010, F = 1111) and 175 in decimal.",
    "A mercury thermometer is analog (any value), a digital clock display shows discrete values, and a switch has only two states, on and off."
  ]);
  M("3.2", [
    "Truth table for AND: 00 -> 0, 01 -> 0, 10 -> 0, 11 -> 1; for OR: 00 -> 0 and the other three -> 1.",
    "NAND as universal gate: connect both inputs of a NAND together to get a NOT gate.",
    "A car buzzer rings when the door is open AND the key is in: that is an AND gate."
  ]);
  M("3.3", [
    "Simplify F = AB + AB' = A(B + B') = A, so the circuit needs no gates at all.",
    "A 2-variable K-map with 1s in the cells for A'B and AB groups into the single term B.",
    "A seven-segment decoder is a combinational circuit: each BCD digit gives the same segment pattern every time, with no memory."
  ]);
  M("3.4", [
    "A D flip-flop copies D to Q at the rising clock edge; if D = 1 before the edge, Q becomes 1 and stays so until the next edge.",
    "A T flip-flop with T = 1 toggles on every clock, so it halves the clock frequency (a divide-by-2 circuit).",
    "JK flip-flop: J = 1, K = 0 sets Q to 1; J = 0, K = 1 resets it to 0; J = K = 1 toggles; J = K = 0 holds."
  ]);
  M("3.5", [
    "Half adder: 1 + 1 gives sum 0 and carry 1; full adder: 1 + 1 + carry 1 gives sum 1 and carry 1.",
    "A 4-bit ripple adder adds 0111 (7) and 0101 (5): the result is 1100 (12), with the carry rippling through the stages.",
    "Subtraction 9 - 4 using an adder: 1001 + 1100 (two's complement of 4) = 1 0101; drop the carry to get 0101 = 5."
  ]);
  M("3.6", [
    "A 4:1 multiplexer with select lines S1S0 = 10 passes input I2 to the output.",
    "A 3-to-8 decoder: input 101 activates output line 5 (all other lines are 0); it is used to select one memory chip out of eight.",
    "A priority encoder tells a CPU which interrupt has the highest priority when several arrive together."
  ]);
  M("3.7", [
    "A 4-bit binary up counter counts 0000 to 1111 (0 to 15) and then returns to 0: it is a modulus-16 counter.",
    "A 4-bit shift register holding 1011 shifted right once with 0 entering gives 0101 (this divides by 2).",
    "A decade (mod-10) counter in a digital clock counts 0 to 9 and then resets, driving the seconds display."
  ]);
  M("3.8", [
    "A TTL gate works from 5 V and takes noticeable power; a CMOS gate in a calculator draws almost nothing when idle, so the battery lasts for years.",
    "ECL is used in very fast systems such as old supercomputers because its transistors never saturate.",
    "Fan-out of 10 means one TTL gate output can drive up to 10 gate inputs of the same family."
  ]);
  M("3.9", [
    "An 8-bit ADC with Vref = 5 V has 256 levels, so each step is 5/256 = 19.5 mV; an input of 2.5 V gives the code 128.",
    "A temperature sensor gives 0 to 1 V; an amplifier scales it to 0 to 5 V, the ADC converts it, and the microcontroller shows the temperature.",
    "Audio CD: sampled at 44.1 kHz with 16 bits, which satisfies Nyquist for the 20 kHz audible range."
  ]);
  M("3.10", [
    "A 1K x 8 memory has 1024 locations of 8 bits and needs 10 address lines (2^10 = 1024).",
    "DRAM in a PC's main memory is refreshed every few milliseconds; SRAM in the CPU cache needs no refresh.",
    "Flash memory in a pen drive keeps photos even when it is unplugged, because it is non-volatile."
  ]);

  M("4.1.1", [
    "Series 4 ohm and 6 ohm across 20 V: total 10 ohm, so I = 2 A; the voltage drops are 8 V and 12 V (they add to 20 V).",
    "Parallel 6 ohm and 3 ohm: equivalent = (6 x 3)/(6 + 3) = 2 ohm, so on 12 V the total current is 6 A.",
    "Thevenin: a 12 V source with 4 ohm in series with a parallel 6 ohm load branch reduces to Vth and Rth that make load calculations simple."
  ]);
  M("4.1.2", [
    "Mains 230 V RMS has a peak of 230 x 1.414 = 325 V.",
    "A 100 ohm resistor in series with an inductor of reactance 100 ohm has impedance sqrt(100^2 + 100^2) = 141 ohm.",
    "Resonance: L = 1 mH and C = 1 uF resonate at f = 1/(2 pi sqrt(LC)) = about 5.03 kHz."
  ]);
  M("4.1.3", [
    "A step-down transformer with N1 = 1000 and N2 = 50 changes 230 V to 11.5 V (a mobile charger).",
    "An ideal transformer 230 V / 23 V that delivers 2 A at 23 V takes 0.2 A from the 230 V supply, since power in = power out.",
    "A power transformer with 500 W in and 475 W out has an efficiency of 95%."
  ]);
  M("4.1.4", [
    "RC with R = 10 kilo-ohm and C = 1 uF has tau = 10 ms; the capacitor reaches 63% of the supply in 10 ms and about 99% in 50 ms.",
    "A low-pass RC filter with R = 1.6 kilo-ohm and C = 0.1 uF has cut-off f = 1/(2 pi RC) = about 1 kHz, so it removes hiss above that.",
    "A high-pass filter in an audio amplifier input blocks the DC from the source but passes the music."
  ]);
  M("4.2.1", [
    "Half-wave rectifier: a diode on a 10 V peak AC input passes only the positive half-cycles, giving about 9.3 V peaks after the 0.7 V drop.",
    "A 5.1 V Zener with a series resistor keeps the output at 5.1 V even when the input varies from 9 V to 12 V.",
    "A transistor used as a switch: base current turns the transistor fully on and a relay or LED lights; no base current switches it off."
  ]);
  M("4.2.2", [
    "A transistor with beta = 100 and base current 20 uA gives a collector current of 2 mA.",
    "At IE = 2.6 mA the r-e model gives re = 26 mV / 2.6 mA = 10 ohm.",
    "Datasheets give h-parameters such as hfe = 150, which is the small-signal current gain."
  ]);
  M("4.2.3", [
    "With Vcc = 12 V and Q-point at about Vce = 6 V, the signal can swing up and down by about 6 V before clipping.",
    "A voltage-divider bias with R1 = 10 kilo-ohm and R2 = 2.2 kilo-ohm sets VB = 12 x 2.2 / 12.2 = 2.16 V; then VE is about 1.46 V.",
    "A common-emitter amplifier with gain 100 turns a 10 mV microphone signal into a 1 V output."
  ]);
  M("4.2.4", [
    "An audio amplifier with -3 dB points at 20 Hz and 20 kHz has a bandwidth of about 20 kHz.",
    "If a mid-band gain is 100, the gain at the -3 dB point is 100 / 1.414 = 70.7.",
    "Miller effect: a 5 pF feedback capacitor across an amplifier of gain -100 acts like 505 pF at the input, which lowers the high-frequency response."
  ]);
  M("4.2.5", [
    "A Class B push-pull amplifier gives about 78.5% maximum efficiency versus 25% to 50% for Class A, which is why speakers use B or AB.",
    "A Wien-bridge oscillator makes a 1 kHz sine wave by feedback and is used in audio test generators.",
    "Negative feedback in an audio amplifier lowers gain from 1000 to 100 but makes the gain stable and reduces distortion."
  ]);
  M("4.2.6", [
    "Inverting amplifier with Rf = 100 kilo-ohm and Rin = 10 kilo-ohm has gain -10, so 0.5 V in gives -5 V out.",
    "Non-inverting amplifier with R1 = 1 kilo-ohm and Rf = 9 kilo-ohm has gain 1 + 9 = 10.",
    "A voltage follower (gain 1) is used as a buffer between a high-impedance sensor and the next stage."
  ]);

  M("5.1", [
    "FM radio: the studio (source) -> FM transmitter -> air (channel with noise) -> your receiver -> loudspeaker (destination).",
    "Mobile call: voice is digitised, coded, modulated and transmitted; at the other phone the steps are reversed.",
    "Noise example: lightning crackle in AM radio is noise added to the channel."
  ]);
  M("5.2", [
    "AM: a 1 kHz tone on a 1 MHz carrier; the carrier's amplitude rises and falls 1000 times per second.",
    "FM broadcast: stations are placed at 88 to 108 MHz; deviation up to 75 kHz gives better quality than AM.",
    "PCM telephone: 4 kHz voice sampled at 8 kHz with 8 bits per sample gives 64 kbps."
  ]);
  M("5.3", [
    "Hamming distance between 10110 and 10011 is 2, because they differ in the 3rd and 5th bit positions.",
    "CRC: data 1101 with generator 101 is divided in binary; the remainder is appended and the receiver checks that the division leaves 0.",
    "Hamming (7,4) corrects any single-bit error: if the check shows position 5, flip bit 5."
  ]);
  M("5.4", [
    "SNR 30 dB means signal power is 1000 times the noise power (10 log10 1000 = 30).",
    "BER of 10^-3 means about one wrong bit in every 1000 bits received.",
    "Shannon: B = 3 kHz and SNR = 1000 give C = 3000 x log2(1001), about 30 kbps, the limit for a telephone line."
  ]);
})();
