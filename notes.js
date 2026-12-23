/* Topic list for Paper II. Subtopic notes live in subs-a.js, subs-b.js, subs-c.js.
   Each subtopic = one memory trick (one-liner) + 5 important points. */
window.SECTIONS = {
  A: { name: "Section A", weight: "34%" },
  B: { name: "Section B", weight: "36%" },
  C: { name: "Section C", weight: "30%" }
};
window.TOPICS = [
  { id: 1, section: "A", title: "Computer Networks" },
  { id: 2, section: "A", title: "Computer Architecture, Organization & Microprocessors" },
  { id: 3, section: "A", title: "Digital Design" },
  { id: 4, section: "A", title: "Basic Electrical & Electronics" },
  { id: 5, section: "A", title: "Principles of Electronic Communications" },
  { id: 6, section: "B", title: "Structured & Object-Oriented Programming" },
  { id: 7, section: "B", title: "Data Structures" },
  { id: 8, section: "B", title: "Software Engineering" },
  { id: 9, section: "B", title: "Database Management System" },
  { id: 10, section: "B", title: "Operating System" },
  { id: 11, section: "C", title: "Artificial Intelligence" },
  { id: 12, section: "C", title: "Theory of Computation" },
  { id: 13, section: "C", title: "Compiler Design" },
  { id: 14, section: "C", title: "Computer Graphics" },
  { id: 15, section: "C", title: "Emerging Technology & Electives" }
];
window.SUBS = [];
window.addSub = function (code, title, trick, pts) {
  window.SUBS.push({ code: code, title: title, trick: trick, pts: pts });
};
