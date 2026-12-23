// Extra definitions: the umbrella terms named in subtopic titles (put first) and any missing items (put last).
(function () {
  function conv(list) { return list.map(function (x) { var i = x.indexOf("|"); return [x.slice(0, i), x.slice(i + 1)]; }); }
  function first(code, list) { window.DEFS[code] = conv(list).concat(window.DEFS[code] || []); }
  function last(code, list) { window.DEFS[code] = (window.DEFS[code] || []).concat(conv(list)); }

  last("1.1", ["Switching|Moving data from an incoming link to the correct outgoing link inside a network."]);
  first("2.5", ["Input/Output organization|How the CPU, memory and I/O devices are connected and how data is transferred between them."]);
  first("2.6", ["Computer arithmetic|How the ALU adds, subtracts, multiplies and divides binary numbers."]);
  first("2.7", ["Memory system|The combination of all storage levels (registers, cache, main memory, disk) that holds programs and data."]);
  first("2.8", ["Microprocessor|A complete CPU built on a single chip."]);
  last("2.8", ["Programming (8086)|Writing assembly instructions such as MOV, ADD and JMP that the 8086 executes."]);
  first("3.2", ["Logic element|Another name for a logic gate: the basic building block of digital circuits."]);
  first("3.5", ["Arithmetic circuit|A digital circuit that performs arithmetic (add, subtract, multiply) on binary numbers."]);
  first("3.9", ["Interfacing|Connecting two devices or systems so that they can exchange signals correctly."]);
  first("3.10", ["Memory device|A component that stores binary data."]);
  first("4.1.1", [
    "Circuit theory|The rules for finding currents and voltages in networks of sources and components.",
    "Voltage|The electrical pressure (potential difference) that pushes charge, measured in volts.",
    "Current|The rate of flow of charge, measured in amperes.",
    "Resistance|The opposition to current flow, measured in ohms."
  ]);
  last("4.1.2", ["Frequency|The number of cycles per second, in hertz (Hz)."]);
  first("4.1.4", ["Transient analysis|Finding how currents and voltages change with time right after a switch is opened or closed."]);
  first("5.1", [
    "Analog communication|Communication in which the message is sent as a continuously varying signal, such as voice or music, without converting it to bits.",
    "Digital communication|Communication in which the message is first converted to bits and then sent as a digital signal."
  ]);
  first("5.2", [
    "Analog modulation|Modulation in which a continuously varying (analog) message signal changes a property of the carrier, such as AM, FM and PM.",
    "Digital modulation|Modulation in which a digital (binary) message selects one of a few fixed states of the carrier, such as ASK, FSK and PSK."
  ]);
  first("7.2", ["Linear data structure|Elements are arranged in a sequence, each with one predecessor and one successor (array, list, stack, queue)."]);
  first("7.4", ["Algorithm|A finite, step-by-step procedure that solves a problem."]);
  first("8.5", [
    "Implementation|Turning the design into working code.",
    "Testing|Running the software to find defects before delivery."
  ]);
  last("10.6", ["System flaw|A weakness in design or code that an attacker can exploit."]);
  first("14.5", ["Graphics hardware|Devices that create and show images: the display, frame buffer and graphics card."]);
  first("15.9", ["Network security|Protecting data and devices on a network from unauthorised access and attacks."]);
  first("15.13", ["Image processing|Applying operations to images to improve them or extract information."]);
})();
