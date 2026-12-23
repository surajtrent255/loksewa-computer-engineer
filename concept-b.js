/* Concept sheets, Section A part 2 (topics 3-5). 4.1.4 has its own custom figure. */
(function () {
  var C = window.CMAP_C;

  C("3.1", "Analog, digital and number systems", [
    { s: "vs", n: "digital data is written in a number system", g: [["Analog system", 1, ["Analog system|signal varies continuously (any value), e.g. a dial thermometer, vinyl record"]], ["Digital system", 0, ["Digital system|signal has only discrete levels (0 and 1), e.g. phone, computer", "Strength|noise-resistant, easy to store and copy"]]] },
    { n: "counting with a base", g: [["Number system", 3, ["Number system|way of writing numbers with a base (radix): decimal 10, hex 16, octal 8", "Binary|base 2, digits 0 and 1: the language of digital circuits"]]] },
    { g: [["Radix conversion", 2, ["Radix conversion|changing between bases: divide by the base for integers, multiply for fractions; binary<->hex in groups of 4 bits"]]] }
  ]);
  C("3.2", "Logic elements", [
    { n: "made of", g: [["Logic element", 3, ["Logic element|a basic building block of digital circuits", "Logic gate|a circuit with one or more inputs and one output that does a Boolean operation"]]] },
    { n: "basic gates", g: [["AND gate", 0, ["AND gate|1 only if ALL inputs are 1 (A.B)"]], ["OR gate", 1, ["OR gate|1 if AT LEAST ONE input is 1 (A+B)"]], ["NOT gate", 2, ["NOT gate|output is the opposite (inverter)"]]] },
    { n: "derived gates", g: [["Universal gates", 3, ["NAND / NOR|AND/OR followed by NOT; each alone can build every gate"]], ["Exclusive OR", 1, ["XOR gate|1 only when inputs are DIFFERENT (A xor B); used in adders and parity"]]] }
  ]);
  C("3.3", "Combinational logic design", [
    { n: "design steps: truth table -> simplify -> gates", g: [["Combinational circuit", 0, ["Combinational circuit|output depends only on the present inputs; no memory, no feedback"]]] },
    { g: [["Expressions", 3, ["Minterm|an AND term that is 1 for exactly one input row", "Sum of products|OR of minterms (AND-OR form) written from a truth table"]], ["Simplification", 2, ["Boolean algebra|laws (De Morgan, absorption) used to reduce an expression", "Karnaugh map|grid that groups adjacent 1s (2, 4, 8) for a minimum expression"]]] }
  ]);
  C("3.4", "Sequential logic", [
    { n: "stores state using", g: [["Sequential logic", 0, ["Sequential logic|output depends on present inputs AND the stored past state"]]] },
    { s: "vs", n: "controlled by a signal", g: [["Latch", 1, ["Latch|level-sensitive storage; output follows input while enabled"]], ["Flip-flop", 2, ["Flip-flop|edge-triggered 1-bit storage (SR, D, JK, T); changes only at the clock edge"]]] },
    { g: [["Clock", 3, ["Clock|regular pulse train that synchronises all flip-flops"]], ["Problem", 1, ["Race-around condition|JK flip-flop with J=K=1 toggles again and again while the clock is high; cured by edge triggering or master-slave"]]] }
  ]);
  C("3.5", "Arithmetic circuits", [
    { n: "adding a single bit pair", g: [["Arithmetic circuit", 3, ["Arithmetic circuit|combinational circuit that adds or subtracts binary numbers"]]] },
    { s: "vs", n: "chained to add many bits", g: [["Half adder", 1, ["Half adder|adds 2 bits; Sum = A xor B, Carry = A.B (no carry-in)"]], ["Full adder", 2, ["Full adder|adds 2 bits + carry-in; Sum = A xor B xor Cin"]]] },
    { s: "vs", n: "subtraction", g: [["Ripple-carry adder", 0, ["Ripple-carry adder|full adders in a chain; carry ripples through: simple but SLOW"]], ["Carry look-ahead adder", 2, ["Carry look-ahead adder|computes all carries in parallel: FAST but more gates"]]] },
    { g: [["Subtractor", 1, ["Subtractor|A - B by adding the 2's complement of B (invert + 1) with the same adder"]]] }
  ]);
  C("3.6", "MSI logic circuits", [
    { n: "medium-scale chips", g: [["MSI", 3, ["MSI|Medium-Scale Integration: about 12 to 100 gates per chip, ready-made blocks"]]] },
    { s: "vs", n: "many to one  /  one to many", g: [["Multiplexer", 0, ["Multiplexer|many inputs, ONE output; select lines choose which (data selector)"]], ["Demultiplexer", 1, ["Demultiplexer|ONE input, many outputs; select lines choose which"]]] },
    { s: "vs", n: "code conversion", g: [["Decoder", 2, ["Decoder|n-bit code activates exactly one of 2^n outputs (address decoding)"]], ["Encoder", 3, ["Encoder|one active input produces its binary code (keyboard to code)"]]] },
    { g: [["Comparator", 0, ["Comparator|compares two numbers: outputs A>B, A=B, A<B"]]] }
  ]);
  C("3.7", "Registers and counters", [
    { n: "group of flip-flops", g: [["Register", 0, ["Register|n flip-flops that store an n-bit word"]]] },
    { s: "vs", n: "same hardware idea, counting", g: [["Shift register", 1, ["Shift register|data moves one place each clock: serial<->parallel conversion"]], ["Counter", 2, ["Counter|flip-flops that step through a sequence of states with each clock pulse", "Modulus|number of states in the cycle: mod-n counter counts 0 to n-1"]]] },
    { s: "vs", g: [["Asynchronous counter", 1, ["Asynchronous (ripple) counter|clock feeds only the first flip-flop; others triggered by the previous: SLOW, simple"]], ["Synchronous counter", 2, ["Synchronous counter|one common clock to all flip-flops: FAST, needs more logic"]]] }
  ]);
  C("3.8", "IC logic families", [
    { n: "main families", g: [["Logic family", 3, ["Logic family|set of ICs built with the same technology, so they work together on the same supply"]]] },
    { s: "vs", g: [["TTL", 0, ["TTL|bipolar transistors, fast, 5 V, higher power"]], ["CMOS", 2, ["CMOS|MOSFETs, very low power, high noise immunity (phones, most chips)"]], ["ECL", 1, ["ECL|never saturates: fastest but high power, poor noise margin"]]] },
    { n: "how families are judged", g: [["Parameters", 3, ["Fan-out|how many gate inputs one output can drive", "Noise margin|how much noise an input tolerates without a wrong logic level"]]] }
  ]);
  C("3.9", "Analog-digital interfacing", [
    { n: "two converters", g: [["Interfacing", 3, ["Interfacing|connecting analog devices (sensors, speakers) to a digital system"]]] },
    { s: "vs", n: "ADC steps", g: [["ADC", 0, ["ADC|analog to digital: sensor to computer"]], ["DAC", 1, ["DAC|digital to analog: computer to speaker/motor"]]] },
    { s: "then", g: [["Sampling", 2, ["Sampling|measure the signal at regular times (fs >= 2 x fmax)"]], ["Quantization", 3, ["Quantization|round each sample to the nearest of 2^n levels"]], ["Resolution", 0, ["Resolution|smallest change detected = Vref / 2^n; more bits = finer"]]] }
  ]);
  C("3.10", "Memory devices", [
    { g: [["Memory device", 3, ["Memory device|stores bits of data; classified by volatility, speed and cost"]]] },
    { s: "vs", n: "volatile memory loses data without power", g: [["RAM", 0, ["RAM|read-write, random access, volatile (working memory)", "Volatile memory|loses its contents when power is off"], ], ["ROM", 1, ["ROM|read-only, non-volatile; holds start-up firmware"]], ["EEPROM / Flash", 2, ["EEPROM / Flash|electrically erasable, non-volatile: pen drive, SSD, BIOS"]]] },
    { s: "vs", n: "two kinds of RAM", g: [["SRAM", 0, ["SRAM|flip-flop cell; fast, no refresh, costly: CPU cache"]], ["DRAM", 1, ["DRAM|capacitor cell; slower, needs refresh, cheap, dense: main memory"]]] }
  ]);

  /* ---------------- topic 4 ---------------- */
  C("4.1.1", "Basic circuit theory", [
    { n: "the three basic quantities", g: [["Circuit theory", 3, ["Circuit theory|methods to find voltages and currents in electrical networks"]]] },
    { g: [["Voltage", 0, ["Voltage|electrical pressure (V) that pushes charge"]], ["Current", 1, ["Current|flow of charge (A)"]], ["Resistance", 2, ["Resistance|opposition to current (ohm)"]]] },
    { n: "related by", g: [["Ohm's law", 0, ["Ohm's law|V = I x R"]]] },
    { s: "vs", n: "network theorems", g: [["KCL", 1, ["KCL|currents entering a node = currents leaving"]], ["KVL", 2, ["KVL|voltages around a closed loop add to zero"]]] },
    { g: [["Thevenin's theorem", 0, ["Thevenin's theorem|any network = one voltage source Vth + series Rth"]], ["Norton's theorem", 1, ["Norton's theorem|any network = one current source In + parallel Rn"]], ["Superposition", 2, ["Superposition|total = sum of effects of each source alone (linear circuits)"]], ["Max power", 3, ["Maximum power transfer|load gets most power when RL = Rth"]]] }
  ]);
  C("4.1.2", "AC circuit fundamentals", [
    { n: "described by", g: [["Alternating current", 3, ["Alternating current|current that reverses direction periodically (sine wave)", "Frequency|cycles per second (Hz); Nepal 50 Hz"]]] },
    { g: [["RMS value", 0, ["RMS value|equivalent DC heating value = Vpeak / 1.414"]]] },
    { n: "opposition to AC", g: [["Reactance", 1, ["Reactance|opposition by L or C: XL = 2 pi f L, XC = 1 / (2 pi f C)"]], ["Impedance", 2, ["Impedance|total opposition Z = sqrt(R^2 + X^2) (R + jX)"]]] },
    { g: [["Power factor", 0, ["Power factor|cos(phi) = real power / apparent power; ideal 1"]], ["Resonance", 1, ["Resonance|XL = XC at f0 = 1 / (2 pi sqrt(LC)); circuit is purely resistive"]]] }
  ]);
  C("4.1.3", "Magnetic circuits and transformers", [
    { n: "path of magnetic flux", g: [["Magnetic circuit", 3, ["Magnetic circuit|closed path of flux in an iron core (flux = mmf / reluctance)"]], ["Reluctance", 1, ["Reluctance|opposition to flux (like resistance)"]]] },
    { n: "put to use in", g: [["Transformer", 0, ["Transformer|transfers AC power between coils by mutual induction; changes voltage and current"]]] },
    { g: [["Turns ratio", 2, ["Turns ratio|Vs / Vp = Ns / Np: more secondary turns = step-up"]], ["Efficiency", 1, ["Efficiency|output power / input power; losses: copper and iron (core)"]]] }
  ]);
  C("4.2.1", "Semiconductors, diodes, transistor", [
    { n: "made by", g: [["Semiconductor", 3, ["Semiconductor|conducts between conductor and insulator (silicon, germanium)", "Doping|adding impurities: n-type (extra electrons) or p-type (holes)"]]] },
    { n: "p + n joined", g: [["PN junction diode", 0, ["PN junction diode|conducts in forward bias (>0.7 V Si), blocks in reverse"]]] },
    { s: "vs", n: "two uses of the diode", g: [["Rectifier", 1, ["Rectifier|diodes turn AC into DC (half-wave, full-wave, bridge)"]], ["Zener diode", 2, ["Zener diode|works in reverse breakdown to hold a fixed voltage (regulator)"]]] },
    { n: "add a third layer", g: [["Transistor (BJT)", 0, ["Transistor (BJT)|emitter, base, collector; small base current controls large collector current: switch or amplifier"]]] }
  ]);
  C("4.2.2", "Transistor modelling", [
    { n: "two ways to model", g: [["Transistor model", 3, ["Transistor model|equivalent circuit used to calculate gain and impedance"]]] },
    { s: "vs", g: [["h-parameter model", 0, ["h-parameter model|four hybrid parameters (hi, hr, hf, ho); general, from data sheets"]], ["r-e model", 1, ["r-e model|uses emitter AC resistance re = 26 mV / IE; simple, uses real behaviour"]]] },
    { g: [["Current gain (beta)", 2, ["Current gain (beta)|IC / IB (typically 50 to 300)"]]] }
  ]);
  C("4.2.3", "Biasing and amplification", [
    { n: "fixes the operating point", g: [["Biasing", 3, ["Biasing|DC voltages and currents that put the transistor in the active region"]], ["Q-point", 0, ["Q-point|quiescent (DC) operating point on the load line (VCE, IC)"]]] },
    { n: "most stable method", g: [["Voltage-divider bias", 2, ["Voltage-divider bias|two base resistors + emitter resistor: Q-point stays steady despite beta change"]]] },
    { s: "danger", g: [["Amplification", 0, ["Amplification|small input signal controls a large output: gain = Vout / Vin"]], ["Thermal runaway", 1, ["Thermal runaway|heat raises IC, which raises heat further; prevented by emitter resistor and good bias"]]] }
  ]);
  C("4.2.4", "Small-signal amplifier", [
    { n: "operates at", g: [["Small-signal amplifier", 3, ["Small-signal amplifier|signal is small so the transistor behaves linearly around the Q-point"]]] },
    { n: "gain versus frequency", g: [["Frequency response", 0, ["Frequency response|gain plotted against frequency: low-end fall (coupling capacitors) and high-end fall (internal capacitances)"]], ["Bandwidth", 2, ["Bandwidth|fH - fL, where gain stays within 3 dB of mid-band"]]] },
    { g: [["Miller effect", 1, ["Miller effect|feedback capacitance multiplied by (1 + gain): reduces high-frequency response"]]] }
  ]);
  C("4.2.5", "Power amplifiers, feedback, oscillators", [
    { n: "classes by conduction", g: [["Large-signal (power) amplifier", 3, ["Large-signal (power) amplifier|delivers power to a load such as a speaker; efficiency matters"]]] },
    { g: [["Class A / B / AB / C", 0, ["Class A / B / AB / C|conduction 360 / 180 / 180+ / <180 degrees; efficiency 25-50% / 78% / between / ~90% (class C tuned)"]]] },
    { s: "vs", n: "when feedback adds back to the input", g: [["Feedback", 1, ["Feedback|part of the output returned to the input"]], ["Negative feedback", 2, ["Negative feedback|opposes input: less gain, more stability, less distortion, more bandwidth"]]] },
    { g: [["Oscillator", 0, ["Oscillator|makes a signal with no input using positive feedback", "Barkhausen criterion|loop gain = 1 and phase shift = 0 or 360 degrees"]]] }
  ]);
  C("4.2.6", "Operational amplifier", [
    { n: "ideal properties", g: [["Operational amplifier", 3, ["Operational amplifier|high-gain differential amplifier; ideal: infinite gain, infinite input and zero output impedance"]]] },
    { g: [["Virtual ground", 0, ["Virtual ground|with negative feedback the inverting input sits at the same voltage as the non-inverting one (0 V if grounded)"]], ["CMRR", 1, ["CMRR|ability to reject signals common to both inputs (higher is better)"]]] },
    { s: "vs", g: [["Inverting amplifier", 1, ["Inverting amplifier|gain = -Rf / Rin; output is inverted"]], ["Non-inverting amplifier", 2, ["Non-inverting amplifier|gain = 1 + Rf / R1; output is in phase"]]] }
  ]);

  /* ---------------- topic 5 ---------------- */
  C("5.1", "Communication system", [
    { n: "any system has", g: [["Communication system", 3, ["Communication system|sends information from a source to a destination"]]] },
    { n: "block diagram", g: [["Transmitter", 0, ["Transmitter|encodes and modulates the message"]], ["Channel", 1, ["Channel|medium carrying the signal (wire, air, fibre)"]], ["Receiver", 2, ["Receiver|demodulates and decodes the message"]]] },
    { n: "disturbs the channel", g: [["Noise", 1, ["Noise|unwanted signal added in the channel (thermal, interference)"]]] },
    { s: "vs", g: [["Analog communication", 0, ["Analog communication|continuous signal carries the message (AM/FM radio)"]], ["Digital communication", 2, ["Digital communication|bits carry the message: regenerable, error-corrected (mobile, internet)"]]] }
  ]);
  C("5.2", "Modulation techniques", [
    { n: "message rides on a carrier", g: [["Modulation", 3, ["Modulation|changing a carrier wave's amplitude, frequency or phase according to the message"]]] },
    { s: "vs", g: [["Analog modulation", 0, ["Analog modulation|message is a continuous signal", "Amplitude modulation (AM)|carrier amplitude varies with the message", "Frequency modulation (FM)|carrier frequency varies; noise-resistant"]], ["Digital modulation", 2, ["Digital modulation|message is bits", "ASK / FSK / PSK|amplitude / frequency / phase of carrier switched by bits"]]] },
    { n: "analog to digital first", g: [["PCM", 1, ["PCM|sample, quantise and encode an analog signal into bits", "Nyquist rate|minimum sampling rate = 2 x highest frequency"]]] }
  ]);
  C("5.3", "Error detection and correction", [
    { s: "vs", g: [["Error detection", 0, ["Error detection|only FIND that a bit is wrong (resend needed)", "Parity bit|one extra bit makes the count of 1s even/odd; detects a single error", "CRC|polynomial-division remainder; detects burst errors in frames"]], ["Error correction", 2, ["Error correction|FIND and FIX the wrong bit without resend (Hamming code)", "Hamming distance|number of bit positions that differ; d >= 2 detects, d >= 3 corrects 1 error"]]] }
  ]);
  C("5.4", "System performance", [
    { n: "quality of the received signal", g: [["SNR", 0, ["SNR|signal power / noise power (dB); higher = cleaner"]], ["BER", 1, ["BER|fraction of received bits that are wrong; lower = better"]]] },
    { n: "ties them together", g: [["Eb/N0", 2, ["Eb/N0|energy per bit / noise density; BER falls as it rises"]], ["Channel capacity", 3, ["Channel capacity|C = B log2(1 + SNR): maximum error-free bit rate (Shannon)"]]] }
  ]);
})();
