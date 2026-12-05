/* Printable packs · Class XII Mathematics · Ch 12 Linear Programming. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "12", subject: "Mathematics", title: "Linear Programming",
...PR.num,
passMeta: "Free printable CBSE Class XII Maths Chapter 12 Linear Programming pack for weak students: objective function, constraints, feasible region, corner point method, bounded and unbounded regions, word problems, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Maths Linear Programming pack for full marks: formulating word problems, corner point method, checking unbounded regions, multiple optimal solutions, infeasible problems, traps and HOTS questions with answer key.",
passCard: "For students who find Maths hard: about 4 pages. LPP terms, the corner point method step by step, solved questions (incl. a 5-mark word problem), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: formulating word problems, unbounded regions, multiple optima, infeasible problems, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.mathPass,
  pages: 4,
  lead: "One <b>5-mark graph question</b> almost every year. Learn the <b>corner point method</b> and draw a neat graph with every line labelled.",
  topics: [
    { h: "Terms", html: T(["Term", "Meaning"], [
        ["Decision variables", "x, y: quantities to decide"],
        ["Objective function", "Z = ax + by, to maximise or minimise"],
        ["Constraints", "Linear inequalities the variables must satisfy"],
        ["Non-negativity", "x ≥ 0, y ≥ 0"],
        ["Feasible region", "Common region satisfying all constraints"],
        ["Optimal solution", "Feasible point giving the best Z"]
      ]) },
    { h: "Corner point method", html: T(["Step", "Do"], [
        ["1", "Draw each constraint line; shade the correct side (test (0, 0))"],
        ["2", "Find the feasible region and all its corner points"],
        ["3", "Find intersections by solving the equations together"],
        ["4", "Evaluate Z at every corner point (make a table)"],
        ["5", "Bounded: largest/smallest Z is the answer"],
        ["6", "Unbounded: check the open half-plane (see below)"]
      ]) },
    { h: "Unbounded feasible region", html: T(["Finding", "Check"], [
        ["Max candidate M", "Does ax + by > M meet the feasible region? If no, M is the max"],
        ["Min candidate m", "Does ax + by < m meet the feasible region? If no, m is the min"]
      ]) },
    { h: "Special cases", html: T(["Case", "Meaning"], [
        ["Two corners give the same best Z", "Every point on the segment joining them is optimal"],
        ["No feasible region", "No solution (infeasible)"],
        ["Unbounded with no max", "Z can increase without limit"]
      ]) }
  ],
  facts: [
    "<b>Corner point theorem:</b> if the feasible region is bounded, Z has both a max and a min, and each occurs at a corner point.",
    "The feasible region is always <b>convex</b>.",
    "Test the side of a line with the origin unless the line passes through it.",
    "Write a table: corner point | value of Z.",
    "In word problems, define x and y clearly in words first."
  ],
  solved: [
    { t: "Solved 1 · Bounded", m: 3, c: "Maximise Z = 3x + 4y subject to x + y ≤ 4, x, y ≥ 0.",
      q: "",
      a: ["Corners: (0, 0), (4, 0), (0, 4). <span class=\"mk\">(1)</span>", "Z = 0, 12, 16 ⇒ <b>max Z = 16 at (0, 4)</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · Minimise", m: 3, c: "Minimise Z = 200x + 500y subject to x + 2y ≥ 10, 3x + 4y ≤ 24, x, y ≥ 0.",
      q: "",
      a: ["x + 2y = 10 and 3x + 4y = 24 meet at (4, 3). Corners: (0, 5), (4, 3), (0, 6). <span class=\"mk\">(1½)</span>",
        "Z = 2500, 2300, 3000 ⇒ <b>min Z = 2300 at (4, 3)</b>. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 3 · Negative coefficient", m: 3, c: "Minimise Z = −3x + 4y subject to x + 2y ≤ 8, 3x + 2y ≤ 12, x, y ≥ 0.",
      q: "",
      a: ["Corners: (0, 0), (4, 0), (2, 3), (0, 4). <span class=\"mk\">(1)</span>", "Z = 0, −12, 6, 16 ⇒ <b>min Z = −12 at (4, 0)</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 4 · Word problem (5 marks)", m: 5, c: "A firm makes x units of A and y units of B. Each A needs 2 machine-hours and 1 labour-hour; each B needs 1 machine-hour and 2 labour-hours. 50 machine-hours and 40 labour-hours are available. Profit: ₹50 per A, ₹40 per B.",
      q: "Find the production for maximum profit.",
      a: ["Maximise Z = 50x + 40y subject to 2x + y ≤ 50, x + 2y ≤ 40, x, y ≥ 0. <span class=\"mk\">(1½)</span>",
        "Lines meet where 2x + y = 50, x + 2y = 40 ⇒ (20, 10). Corners: (0, 0), (25, 0), (20, 10), (0, 20). <span class=\"mk\">(1½)</span>",
        "Z = 0, 1250, 1400, 800. <span class=\"mk\">(1)</span>",
        "<b>Make 20 of A and 10 of B; max profit ₹1,400</b>. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "In an LPP, the optimal value on a bounded region occurs at: (a) the origin (b) a corner point (c) the centre (d) anywhere",
    "x ≥ 0, y ≥ 0 restricts the region to the: (a) 1st quadrant (b) 2nd (c) 3rd (d) 4th",
    "The objective function is: (a) quadratic (b) linear (c) exponential (d) constant",
    "If the feasible region is unbounded, the maximum: (a) always exists (b) may not exist (c) is 0 (d) is at the origin"
  ],
  practice: [
    { t: "P1 · Maximise", m: 3, c: "Maximise Z = 5x + 3y subject to 3x + 5y ≤ 15, 5x + 2y ≤ 10, x, y ≥ 0.", n: 5 },
    { t: "P2 · Unbounded", m: 3, c: "Minimise Z = 3x + 5y subject to x + 3y ≥ 3, x + y ≥ 2, x, y ≥ 0.", n: 5 },
    { t: "P3 · Terms", m: 2, c: "Define feasible region and optimal solution.", n: 3 },
    { t: "P4 · Infeasible", m: 2, c: "Maximise Z = x + y subject to x − y ≤ −1, −x + y ≤ 0, x, y ≥ 0.", n: 3 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "A diet needs at least 5 units of vitamin and 9 units of mineral. Food X (₹4/kg) gives 1 unit vitamin and 1 unit mineral per kg; food Y (₹6/kg) gives 1 unit vitamin and 3 units mineral per kg. Find the least cost.", n: 9 }
  ],
  key: [
    "<b>P1</b> Corners (0, 0), (2, 0), (20/19, 45/19), (0, 3); <b>max Z = 235/19</b> at (20/19, 45/19).",
    "<b>P2</b> Corners (3, 0), (3/2, 1/2), (0, 2): Z = 9, 7, 10; 3x + 5y < 7 has no feasible point ⇒ <b>min Z = 7</b> at (3/2, 1/2).",
    "<b>P3</b> Common region of all constraints; the feasible point giving the optimal value of Z.",
    "<b>P4</b> y ≥ x + 1 and y ≤ x cannot both hold ⇒ <b>no feasible region</b>, no maximum.",
    "<b>P5</b> Minimise Z = 4x + 6y; x + y ≥ 5, x + 3y ≥ 9. Corners (9, 0), (3, 2), (0, 5): Z = 36, 24, 30. 4x + 6y < 24 has no feasible point ⇒ <b>least cost ₹24</b> (3 kg X, 2 kg Y).",
    "<b>MCQs</b> 1 (b) · 2 (a) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.mathTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. LPP carries about 5 marks, usually one graph question.",
  weights: [
    ["Corner point method (graph)", "★★★", "Missing a corner point"],
    ["Formulating a word problem", "★★★", "Wrong inequality sign (≥ vs ≤)"],
    ["Unbounded region check", "★★★", "Not checking the open half-plane"],
    ["Multiple optimal solutions", "★★", "Giving only one point"],
    ["Terms and theorem (MCQ / A–R)", "★★", "Saying the optimum is inside the region"]
  ],
  defs: [
    "<b>Linear programming problem:</b> optimising a linear function subject to linear inequality constraints.",
    "<b>Objective function:</b> the linear function Z = ax + by to be optimised.",
    "<b>Feasible region:</b> the common region determined by all the constraints including non-negativity.",
    "<b>Corner point:</b> a vertex of the feasible region.",
    "<b>Bounded region:</b> a feasible region that can be enclosed in a circle."
  ],
  traps: [
    ["On a bounded region, Z has both a max and a min.", "<b>True.</b>"],
    ["On an unbounded region, a max always exists.", "<b>False.</b>"],
    ["The optimal value can occur at two corner points.", "<b>True.</b> Then on the whole segment."],
    ["The feasible region must include the origin.", "<b>False.</b>"],
    ["An LPP may have no feasible solution.", "<b>True.</b>"],
    ["The objective function can contain x².", "<b>False.</b> It is linear."],
    ["Non-negativity constraints are x ≥ 0, y ≥ 0.", "<b>True.</b>"],
    ["Feasible region of an LPP is convex.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Presentation for full marks", html: '<p>Label each line with its equation; show the shading; name every corner point with coordinates; show how each intersection was found; give a <b>Z table</b>; for an unbounded region, write the half-plane check in one line; end with a sentence answer (e.g. "20 units of A and 10 of B give the maximum profit ₹1,400").</p>' }
  ],
  bad: "Max Z = 1400.",
  good: "Corner points and Z: (0, 0) → 0, (25, 0) → 1250, <b>(20, 10) → 1400</b>, (0, 20) → 800. Hence the maximum profit is <b>₹1,400</b> when <b>20 units of A and 10 units of B</b> are made.",
  keywords: "linear programming · decision variables · objective function · constraints · non-negativity · feasible region · infeasible · corner point · corner point theorem · bounded · unbounded · optimal solution · multiple optima · half-plane check.",
  hots: [
    { t: "H1 · Multiple optima", m: 4, c: "Maximise Z = 3x + 9y subject to x + 3y ≤ 60, x + y ≥ 10, x ≤ y, x, y ≥ 0.",
      q: "",
      a: ["Corners: (0, 10), (5, 5), (15, 15), (0, 20). Z = 90, 60, 180, 180. <span class=\"mk\">(2)</span>",
        "<b>Max Z = 180</b> at every point on the segment joining (15, 15) and (0, 20). <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Unbounded, no max", m: 3, c: "Maximise Z = x + 2y subject to x + y ≥ 5, x, y ≥ 0.",
      q: "",
      a: ["Feasible region is unbounded; corners (5, 0) → 5 and (0, 5) → 10. <span class=\"mk\">(1½)</span>",
        "x + 2y > 10 contains feasible points (e.g. (0, 6)) ⇒ <b>no maximum</b>. <span class=\"mk\">(1½)</span>"] },
    { t: "H3 · Formulate", m: 2, c: "A carpenter makes x tables and y chairs. A table takes 3 hours and a chair 1 hour; 40 hours are available. He must make at least 5 chairs.",
      q: "Write the constraints.",
      a: ["<b>3x + y ≤ 40, y ≥ 5, x ≥ 0</b>. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Screws A and B: each packet of A needs 4 min on an automatic machine and 6 min on a hand machine; B needs 6 min and 3 min. Each machine runs 4 hours a day. Profit: ₹7 per packet of A, ₹10 per packet of B. Maximise profit.", n: 9 },
    { t: "T2 · Two optima", m: 3, c: "Minimise Z = x + 2y subject to 2x + y ≥ 3, x + 2y ≥ 6, x, y ≥ 0.", n: 4 },
    { t: "T3 · MCQ", m: 1, c: "Corner points (0, 0), (5, 0), (3, 4), (0, 6). Max of Z = 2x + y is: (a) 10 (b) 6 (c) 11 (d) 12" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: On a bounded feasible region, the optimal value of Z occurs at a corner point. R: The corner point theorem. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Corner", m: 2, c: "Find the corner point where x + 2y = 8 and 3x + 2y = 12 meet.", n: 2 }
  ],
  key: [
    "<b>T1</b> Max Z = 7x + 10y; 4x + 6y ≤ 240, 6x + 3y ≤ 240. Corners (0, 0), (40, 0), (30, 20), (0, 40): Z = 0, 280, 410, 400 ⇒ <b>₹410</b> with 30 of A, 20 of B.",
    "<b>T2</b> Z = 6 at (6, 0) and (0, 3); x + 2y < 6 has no feasible point ⇒ <b>min 6</b> on the whole segment joining them.",
    "<b>T3</b> Z = 0, 10, 10, 6 ⇒ 10 → (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> <b>(2, 3)</b>."
  ]
}
});
