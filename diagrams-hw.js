/* Realistic hardware figures (gate level, registers, block diagrams). Each is placed BEFORE the older simple diagram of that subtopic. */
(function () {
  function pre(code, spec) {
    var d = window.DIAG[code];
    window.DIAG[code] = d ? [spec].concat(Array.isArray(d) ? d : [d]) : spec;
  }
  function W(a, b, o) { var w = { p: [a, b] }; if (o) for (var k in o) w[k] = o[k]; return w; }

  pre("3.3", { t: "circuit", w: 560, h: 220,
    terms: [{ id: "A", x: 30, y: 40 }, { id: "B", x: 30, y: 80 }, { id: "C", x: 30, y: 170 }, { id: "F", x: 470, y: 125, side: "r" }],
    gates: [{ id: "g1", g: "AND", x: 150, y: 45 }, { id: "n1", g: "NOT", x: 160, y: 150 }, { id: "o1", g: "OR", x: 320, y: 105 }],
    wires: [W("A.p", "g1.in0", { mx: 90 }), W("B.p", "g1.in1", { mx: 90 }), W("g1.out", "o1.in0"), W("C.p", "n1.in"), W("n1.out", "o1.in1"), W("o1.out", "F.p")],
    texts: [{ x: 216, y: 57, t: "AB" }, { x: 250, y: 162, t: "C'" }, { x: 470, y: 152, t: "F = AB + C'" , cls: "d-text b" }, { x: 280, y: 205, t: "Output depends only on the present inputs: no memory, no feedback" }],
    c: "Combinational circuit: gates only, e.g. F = AB + C'" });

  pre("3.4", { t: "circuit", w: 620, h: 250,
    terms: [{ id: "X", x: 80, y: 80, t: "X (input)" }, { id: "CK", x: 80, y: 130, t: "Clock" }, { id: "Q", x: 530, y: 90, side: "r", t: "Q (output)" }],
    gates: [{ id: "x1", g: "XOR", x: 150, y: 70 }],
    ffs: [{ id: "f", x: 300, y: 70, t: "D flip-flop (memory)" }],
    wires: [W("X.p", "x1.in0"), W("x1.out", "f.D"), W("CK.p", "f.CLK"), W("f.Q", "Q.p", { dots: [[450, 90]] }),
      { p: [[450, 90], [450, 200], [120, 200], [120, 100], "x1.in1"] }],
    texts: [{ x: 171, y: 58, t: "combinational logic" }, { x: 246, y: 80, t: "next state" }, { x: 280, y: 218, t: "feedback: present state (Q) goes back into the logic" }, { x: 332, y: 175, t: "stores the state" }],
    c: "Sequential circuit: logic + flip-flop memory + feedback (here X = 1 makes Q toggle)" });

  pre("3.5", { t: "circuit", w: 640, h: 330,
    terms: [{ id: "A", x: 30, y: 50 }, { id: "B", x: 30, y: 100 }, { id: "Ci", x: 30, y: 290, t: "Cin" }, { id: "S", x: 470, y: 120, side: "r", t: "Sum" }, { id: "Co", x: 580, y: 215, side: "r", t: "Cout" }],
    gates: [{ id: "x1", g: "XOR", x: 130, y: 60 }, { id: "a1", g: "AND", x: 130, y: 150 }, { id: "x2", g: "XOR", x: 300, y: 100 }, { id: "a2", g: "AND", x: 300, y: 200 }, { id: "o", g: "OR", x: 430, y: 195 }],
    wires: [W("A.p", "x1.in0", { mx: 80 }), W("A.p", "a1.in0", { mx: 80, dots: [[80, 70]] }), W("B.p", "x1.in1", { mx: 60 }), W("B.p", "a1.in1", { mx: 60, dots: [[60, 90]] }),
      W("x1.out", "x2.in0", { mx: 230 }), W("x1.out", "a2.in0", { mx: 230, dots: [[230, 110]] }),
      W("Ci.p", "x2.in1", { mx: 270 }), W("Ci.p", "a2.in1", { mx: 270, dots: [[270, 230]] }),
      W("x2.out", "S.p"), W("a1.out", "o.in0", { mx: 400 }), W("a2.out", "o.in1", { mx: 385 }), W("o.out", "Co.p")],
    texts: [{ x: 200, y: 72, t: "A⊕B" }, { x: 205, y: 165, t: "AB" }, { x: 470, y: 146, t: "Sum = A⊕B⊕Cin", cls: "d-text b" }, { x: 500, y: 250, t: "Cout = AB + Cin(A⊕B)", cls: "d-text b" }, { x: 320, y: 318, t: "Full adder = 2 XOR + 2 AND + 1 OR" }],
    c: "Full adder at gate level (a half adder is just the first XOR and AND)" });

  pre("3.6", { t: "circuit", w: 560, h: 260,
    terms: [{ id: "I0", x: 30, y: 40 }, { id: "I1", x: 30, y: 130 }, { id: "S", x: 30, y: 215 }, { id: "Y", x: 500, y: 115, side: "r" }],
    gates: [{ id: "n1", g: "NOT", x: 110, y: 195 }, { id: "a1", g: "AND", x: 240, y: 50 }, { id: "a2", g: "AND", x: 240, y: 130 }, { id: "o1", g: "OR", x: 370, y: 95 }],
    wires: [W("I0.p", "a1.in0", { mx: 190 }), W("I1.p", "a2.in0", { mx: 190 }), W("S.p", "n1.in", { dots: [[80, 215]] }), { p: [[80, 215], [80, 160], "a2.in1"] }, W("n1.out", "a1.in1", { mx: 215 }), W("a1.out", "o1.in0", { mx: 325 }), W("a2.out", "o1.in1", { mx: 325 }), W("o1.out", "Y.p")],
    texts: [{ x: 280, y: 248, t: "Y = S'·I0 + S·I1   (S = 0 gives I0, S = 1 gives I1)", cls: "d-text b" }, { x: 175, y: 207, t: "S'" }],
    c: "2:1 multiplexer at gate level (S = select line); a decoder and encoder are built from the same AND/OR/NOT gates" });

  var X = [120, 240, 360, 480];
  pre("3.7", { t: "circuit", w: 700, h: 260,
    terms: [{ id: "SI", x: 90, y: 90, t: "Serial in" }, { id: "CK", x: 90, y: 200, t: "Clock" }, { id: "SO", x: 600, y: 90, side: "r", t: "Serial out" }],
    ffs: X.map(function (x, i) { return { id: "f" + i, x: x, y: 70, t: "FF" + i }; }),
    wires: [W("SI.p", "f0.D"), W("f0.Q", "f1.D"), W("f1.Q", "f2.D"), W("f2.Q", "f3.D"), W("f3.Q", "SO.p"),
      { p: ["CK.p", [X[3] - 20, 200]], dots: X.slice(0, 3).map(function (x) { return [x - 20, 200]; }).concat([[X[3] - 20, 200]]) }]
      .concat(X.map(function (x, i) { return { p: [[x - 20, 200], [x - 20, 130], "f" + i + ".CLK"] }; })),
    texts: [{ x: 350, y: 240, t: "On every clock pulse each bit moves one place to the right" }],
    c: "4-bit shift register: four D flip-flops, Q of one feeds D of the next, one common clock" });

  pre("2.6", { t: "circuit", w: 640, h: 230,
    boxes: [{ id: "s", x: 20, y: 60, w: 50, h: 50, t: "Sign|1 bit", alt: 1 }, { id: "e", x: 70, y: 60, w: 200, h: 50, t: "Exponent|8 bits, bias 127" }, { id: "m", x: 270, y: 60, w: 350, h: 50, t: "Mantissa (fraction)|23 bits", alt: 1 }],
    texts: [{ x: 45, y: 50, t: "bit 31" }, { x: 170, y: 50, t: "bits 30 .. 23" }, { x: 445, y: 50, t: "bits 22 .. 0" },
      { x: 45, y: 135, t: "1", cls: "d-text b" }, { x: 170, y: 135, t: "1 0 0 0 0 0 0 1", cls: "d-text b" }, { x: 445, y: 135, t: "1 0 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0", cls: "d-text b" },
      { x: 45, y: 160, t: "negative" }, { x: 170, y: 160, t: "129 = 127 + 2" }, { x: 445, y: 160, t: ".101 (the leading 1 is hidden)" },
      { x: 320, y: 200, t: "-6.5 = (-1)^1 × 1.101 × 2^2", cls: "d-text b" }],
    c: "IEEE 754 single precision: the 32-bit pattern of -6.5" });

  pre("2.8", { t: "circuit", w: 640, h: 330,
    boxes: [{ id: "biu", x: 20, y: 20, w: 290, h: 200, t: "" }, { id: "eu", x: 340, y: 20, w: 280, h: 200, t: "" },
      { id: "seg", x: 40, y: 55, w: 120, h: 50, t: "Segment regs|CS DS SS ES", alt: 1 }, { id: "ip", x: 170, y: 55, w: 120, h: 50, t: "Instr. pointer|IP", alt: 1 },
      { id: "add", x: 40, y: 112, w: 250, h: 40, t: "Address adder|segment x 16 + offset" }, { id: "q", x: 40, y: 160, w: 250, h: 45, t: "Instruction queue|6 bytes (8088: 4)", alt: 1 },
      { id: "cu", x: 360, y: 55, w: 240, h: 40, t: "Control unit|decodes instructions" }, { id: "alu", x: 360, y: 105, w: 115, h: 50, t: "ALU|add, and, shift", alt: 1 }, { id: "fl", x: 485, y: 105, w: 115, h: 50, t: "Flags|Z S C O", alt: 1 },
      { id: "gr", x: 360, y: 165, w: 115, h: 45, t: "AX BX CX DX" }, { id: "pi", x: 485, y: 165, w: 115, h: 45, t: "SP BP SI DI" },
      { id: "bus", x: 20, y: 270, w: 600, h: 40, t: "System bus: 20-bit address, 16-bit data (memory and I/O)", alt: 1 }],
    wires: [{ p: [[165, 220], [165, 270]], arrow: 1 }, { p: [[480, 220], [480, 270]], arrow: 1 }, W("q.e2", "cu.w", { mx: 325, arrow: 1 })],
    texts: [{ x: 165, y: 40, t: "BIU: Bus Interface Unit (fetches ahead)", cls: "d-text b" }, { x: 480, y: 40, t: "EU: Execution Unit (executes)", cls: "d-text b" }],
    c: "8086 internal blocks: the BIU fills the queue while the EU executes (pipelining)" });
})();
