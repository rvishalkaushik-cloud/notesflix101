/* Revision Arena · Class XII Mathematics · Chapter 12 · Linear Programming (rationalised: graphical method, up to three non-trivial constraints). Original problems; every corner point and value recomputed. */
NFArena.register({
  id: "m12-ch12", cls: "XII", subject: "Mathematics", unit: "Chapter", num: "12",
  title: "Linear Programming",
  tagline: "Objective function, constraints, feasible region, corner point method, bounded and unbounded regions.",
  notesLink: "../#m12-ch12",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Maths hard: about 4 pages. LPP terms, the corner point method step by step, solved questions (incl. a 5-mark word problem), MCQs and practice. Free to view, print and download as PDF.", url:"print/m12-ch12-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: formulating word problems, unbounded regions, multiple optima, infeasible problems, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/m12-ch12-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    terms: { n: "LPP terms", s: "terms" },
    formulate: { n: "Formulating an LPP", s: "terms" },
    region: { n: "Feasible region", s: "graph" },
    corner: { n: "Corner point method", s: "graph" },
    bounded: { n: "Bounded regions", s: "graph" },
    unbounded: { n: "Unbounded regions", s: "special" },
    multiple: { n: "Multiple optimal solutions", s: "special" },
    infeasible: { n: "Infeasible problems", s: "special" }
  },
  overview: {
    text: "A <b>linear programming problem (LPP)</b> asks for the maximum or minimum of a linear <b>objective function</b> Z = ax + by subject to linear <b>constraints</b> and x, y ≥ 0. The set of points satisfying all constraints is the <b>feasible region</b>. If the optimum exists, it occurs at a <b>corner point</b>, so we draw the region, list its corners and compare Z.",
    points: [
      "Decision variables x, y; constraints are linear inequalities; x, y ≥ 0 are non-negativity constraints.",
      "Bounded region: Z has both a maximum and a minimum, at corner points.",
      "Unbounded region: check the open half-plane (e.g. Z > M) for common points before accepting M.",
      "Two corners with the same optimal Z ⇒ every point on the segment joining them is optimal."
    ],
    map: {
      center: "Linear programming",
      branches: [
        { t: "Terms", c: ["Objective function", "Constraints", "Decision variables", "Non-negativity"] },
        { t: "Graph", c: ["Half-planes", "Feasible region", "Corner points"] },
        { t: "Optimise", c: ["Evaluate Z at corners", "Bounded ⇒ max and min exist"] },
        { t: "Special cases", c: ["Unbounded check", "Multiple optima", "Infeasible"] }
      ]
    }
  },
  sections: [
    {
      id: "terms", title: "Terms and formulation", sub: "Turning words into an LPP", icon: "📝", color: "#2F6BFF",
      quick: [
        "<b>Objective function</b>: the linear expression Z = ax + by to be maximised or minimised.",
        "<b>Decision variables</b>: x and y, the quantities we choose.",
        "<b>Constraints</b>: linear inequalities from limits (hours, money, nutrients); <b>non-negativity</b>: x ≥ 0, y ≥ 0.",
        "A factory makes x chairs (profit ₹40, 2 h) and y stools (profit ₹30, 1 h) with 10 machine hours and room for 6 items: maximise Z = 40x + 30y subject to 2x + y ≤ 10, x + y ≤ 6, x, y ≥ 0.",
        "Diet: minimise cost Z = 6x + 10y with vitamin needs x + 2y ≥ 8, 3x + 2y ≥ 12, x, y ≥ 0.",
        "A <b>feasible solution</b> satisfies all constraints; an <b>optimal solution</b> gives the best Z."
      ],
      cards: [
        { t: "Formulation hook", tag: "hook", b: "<p><b>“Define, Objective, Constrain, Non-negative.”</b> Write these four lines first in every word problem.</p>" }
      ],
      exam: ["Define x and y in words, with units.", "Keep ≤ for limits and ≥ for requirements."]
    },
    {
      id: "graph", title: "Graphical (corner point) method", sub: "Draw, list, compare", icon: "📈", color: "#12B5A6",
      quick: [
        "Draw each constraint as a line (use intercepts), shade the side that satisfies it (test (0, 0)).",
        "The common shaded area in the first quadrant is the <b>feasible region</b>.",
        "Find the <b>corner points</b> (intercepts and intersections of boundary lines).",
        "<b>Corner point theorem</b>: if the region is <b>bounded</b>, Z has both a maximum and a minimum, and each occurs at a corner point.",
        "Example: max Z = 3x + 2y, x + y ≤ 4, x + 3y ≤ 6. Corners (0, 0), (4, 0), (3, 1), (0, 2); Z = 0, 12, 11, 4 ⇒ <b>max 12 at (4, 0)</b>.",
        "Intersection: x + y = 4 and x + 3y = 6 ⇒ 2y = 2 ⇒ (3, 1)."
      ],
      cards: [
        { t: "Worked: factory", tag: "numerical", b: "<p>Z = 40x + 30y; 2x + y ≤ 10, x + y ≤ 6. Corners (0, 0), (5, 0), (4, 2), (0, 6): Z = 0, 200, 220, 180 ⇒ <b>max ₹220 at (4, 2)</b>.</p>" }
      ],
      exam: ["Show a table of corner points and Z values.", "Label the feasible region on the graph."]
    },
    {
      id: "special", title: "Unbounded, multiple and infeasible", sub: "Careful cases", icon: "⚠️", color: "#FF8A1F",
      quick: [
        "<b>Unbounded region</b>: an optimum may not exist. If M is the smallest Z at the corners, draw Z < M; if this open half-plane has <b>no</b> point in common with the region, M is the minimum.",
        "For a maximum on an unbounded region, check Z > M in the same way.",
        "Diet example: corners (8, 0), (2, 3), (0, 6); Z = 6x + 10y = 48, 42, 60. Z < 42 has no common point ⇒ <b>min ₹42 at (2, 3)</b>.",
        "Max Z = x + y with x + y ≥ 2, x, y ≥ 0: region unbounded upwards ⇒ <b>no maximum</b>.",
        "<b>Multiple optima</b>: max Z = 2x + 2y with x + y ≤ 6, 2x + y ≤ 10: Z = 12 at both (4, 2) and (0, 6) ⇒ every point of that segment is optimal.",
        "<b>Infeasible</b>: x + y ≤ 2 and x + y ≥ 5 have no common point ⇒ no feasible region."
      ],
      cards: [
        { t: "Unbounded hook", tag: "hook", b: "<p><b>“Open region? Draw one more line.”</b> The check line Z = M decides if the corner value is really optimal.</p>" }
      ],
      exam: ["Write the open half-plane check in words.", "For multiple optima, name the segment."]
    }
  ],
  flashcards: [
    { k: "Definition", c: "terms", q: "Objective function?", a: "The linear function Z = ax + by to be optimised." },
    { k: "Definition", c: "terms", q: "Non-negativity constraints?", a: "x ≥ 0, y ≥ 0." },
    { k: "Definition", c: "terms", q: "Decision variables?", a: "The variables x, y whose values we choose." },
    { k: "Method", c: "formulate", q: "Four lines to write first in a word problem?", a: "Define x, y; objective; constraints; non-negativity." },
    { k: "Rule", c: "formulate", q: "‘At most 10 hours’ becomes…", a: "… ≤ 10." },
    { k: "Rule", c: "formulate", q: "‘At least 8 units of vitamin A’ becomes…", a: "… ≥ 8." },
    { k: "Definition", c: "region", q: "Feasible region?", a: "The common region satisfying all constraints." },
    { k: "Method", c: "region", q: "How to choose the side of a line to shade?", a: "Test a point such as (0, 0)." },
    { k: "Theorem", c: "corner", q: "Where does the optimum occur?", a: "At a corner point of the feasible region." },
    { k: "Example", c: "corner", q: "Intersection of x + y = 4 and x + 3y = 6?", a: "(3, 1)." },
    { k: "Theorem", c: "bounded", q: "Bounded region: does Z have max and min?", a: "Yes, both, at corner points." },
    { k: "Example", c: "bounded", q: "Max of 3x + 2y on x + y ≤ 4, x + 3y ≤ 6?", a: "12 at (4, 0)." },
    { k: "Method", c: "unbounded", q: "Check for a minimum M on an unbounded region?", a: "Z < M must have no point in common with the region." },
    { k: "Example", c: "unbounded", q: "Max Z = x + y with x + y ≥ 2?", a: "No maximum (unbounded)." },
    { k: "Rule", c: "multiple", q: "Two corners give the same optimal Z. Then…", a: "Every point on the segment joining them is optimal." },
    { k: "Definition", c: "infeasible", q: "Infeasible LPP?", a: "No point satisfies all constraints." },
    { k: "Example", c: "infeasible", q: "x + y ≤ 2 and x + y ≥ 5?", a: "Infeasible." },
    { k: "Definition", c: "terms", q: "Optimal solution?", a: "A feasible solution that gives the best Z." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Chairs and stools",
      text: "<p>A workshop makes chairs (₹40 profit, 2 machine hours each) and stools (₹30 profit, 1 machine hour each). It has 10 machine hours a day and space for at most 6 items.</p>",
      qs: [
        { q: "Formulate the LPP.", m: 2, type: "Formulate", c: "formulate", hint: "x chairs, y stools.", points: [{ p: "Max Z = 40x + 30y", m: 1, k: ["40x + 30y"] }, { p: "2x + y ≤ 10, x + y ≤ 6, x, y ≥ 0", m: 1, k: ["2x + y ≤ 10", "x + y ≤ 6"] }], structure: ["Objective, constraints."], model: "<p>Let x = chairs, y = stools per day. Maximise <b>Z = 40x + 30y</b> subject to <b>2x + y ≤ 10</b>, <b>x + y ≤ 6</b>, x, y ≥ 0.</p>" },
        { q: "Find the best daily plan and the maximum profit.", m: 2, type: "Corner points", c: "corner", hint: "Corners (0, 0), (5, 0), (4, 2), (0, 6).", points: [{ p: "Z = 0, 200, 220, 180 at (0, 0), (5, 0), (4, 2), (0, 6)", m: 1, k: ["220", "200", "180"] }, { p: "4 chairs and 2 stools; ₹220", m: 1, k: ["(4, 2)", "₹220", "4 chairs"] }], structure: ["Table, answer."], model: "<p>2x + y = 10 and x + y = 6 meet at (4, 2). Z: (0, 0) → 0; (5, 0) → 200; (4, 2) → 220; (0, 6) → 180.</p><p>Make <b>4 chairs and 2 stools</b> for a maximum profit of <b>₹220</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Sorting the words",
      text: "<p><b>Sana</b> reads: “Maximise Z = 3x + 2y subject to x + y ≤ 4, x + 3y ≤ 6, x ≥ 0, y ≥ 0.”</p>",
      qs: [
        { q: "Name the objective function, the constraints and the non-negativity conditions.", m: 2, type: "Terms", c: "terms", hint: "Three labels.", points: [{ p: "Objective: Z = 3x + 2y", m: 1, k: ["3x + 2y"] }, { p: "Constraints x + y ≤ 4, x + 3y ≤ 6; non-negativity x, y ≥ 0", m: 1, k: ["x + y ≤ 4", "x ≥ 0"] }], structure: ["Label each."], model: "<p>Objective function: <b>Z = 3x + 2y</b>. Constraints: <b>x + y ≤ 4</b>, <b>x + 3y ≤ 6</b>. Non-negativity: <b>x ≥ 0, y ≥ 0</b>.</p>" },
        { q: "Find the maximum value of Z.", m: 1, type: "Corner points", c: "bounded", hint: "Corners (0,0), (4,0), (3,1), (0,2).", points: [{ p: "Max Z = 12 at (4, 0)", m: 1, k: ["12"] }], structure: ["One line."], model: "<p>Z = 0, 12, 11, 4 at the corners ⇒ <b>maximum 12 at (4, 0)</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "A cheaper diet",
      text: "<p>A dietician mixes foods P (₹6 per unit) and Q (₹10 per unit). Each unit of P gives 1 unit of vitamin A and 3 of vitamin B; each unit of Q gives 2 of A and 2 of B. A patient needs at least 8 units of A and 12 of B.</p>",
      qs: [
        { q: "Formulate the LPP and find the corner points.", m: 2, type: "Formulate", c: "formulate", hint: "Min Z = 6x + 10y.", points: [{ p: "Min Z = 6x + 10y; x + 2y ≥ 8, 3x + 2y ≥ 12, x, y ≥ 0", m: 1, k: ["6x + 10y", "x + 2y ≥ 8", "3x + 2y ≥ 12"] }, { p: "Corners (8, 0), (2, 3), (0, 6)", m: 1, k: ["(2, 3)", "(8, 0)", "(0, 6)"] }], structure: ["LPP, corners."], model: "<p>Minimise <b>Z = 6x + 10y</b> subject to <b>x + 2y ≥ 8</b>, <b>3x + 2y ≥ 12</b>, x, y ≥ 0.</p><p>The lines meet where 2x = 4 ⇒ (2, 3). Corners: <b>(8, 0), (2, 3), (0, 6)</b>.</p>" },
        { q: "Find the minimum cost, justifying it for this unbounded region.", m: 2, type: "Unbounded", c: "unbounded", hint: "Check 6x + 10y < 42.", points: [{ p: "Z = 48, 42, 60 ⇒ smallest 42 at (2, 3)", m: 1, k: ["42"] }, { p: "6x + 10y < 42 has no point in common with the region ⇒ min ₹42", m: 1, k: ["no point in common", "no common point", "< 42"] }], structure: ["Table, check."], model: "<p>Z: (8, 0) → 48; (2, 3) → 42; (0, 6) → 60.</p><p>The region is unbounded, so draw 6x + 10y < 42. This open half-plane has no point in common with the feasible region, so the <b>minimum cost is ₹42</b>, using 2 units of P and 3 of Q.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "A tie at the top",
      text: "<p>With the workshop limits 2x + y ≤ 10, x + y ≤ 6, x, y ≥ 0, a new price list makes the profit Z = 2x + 2y (in ₹ hundreds).</p>",
      qs: [
        { q: "Evaluate Z at the corners and find the maximum.", m: 2, type: "Corner points", c: "corner", hint: "(0, 0), (5, 0), (4, 2), (0, 6).", points: [{ p: "Z = 0, 10, 12, 12", m: 1, k: ["12", "10"] }, { p: "Max 12 at (4, 2) and (0, 6)", m: 1, k: ["(4, 2)", "(0, 6)"] }], structure: ["Table, max."], model: "<p>Z: (0, 0) → 0; (5, 0) → 10; (4, 2) → 12; (0, 6) → 12. <b>Maximum 12</b> at both (4, 2) and (0, 6).</p>" },
        { q: "What does this mean for the workshop?", m: 1, type: "Multiple optima", c: "multiple", hint: "Segment.", points: [{ p: "Every point on the segment joining (4, 2) and (0, 6) gives the maximum", m: 1, k: ["segment", "every point", "infinitely many"] }], structure: ["One line."], model: "<p>There are <b>multiple optimal solutions</b>: every point on the segment joining (4, 2) and (0, 6) gives Z = 12.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "No limit, no plan",
      text: "<p>A trainee writes two problems: (A) Maximise Z = x + y subject to x + y ≥ 2, x, y ≥ 0. (B) Maximise Z = x + y subject to x + y ≤ 2, x + y ≥ 5, x, y ≥ 0.</p>",
      qs: [
        { q: "Explain what happens in problem A.", m: 2, type: "Unbounded", c: "unbounded", hint: "Region extends without end.", points: [{ p: "Feasible region is unbounded; Z can be made as large as we like", m: 1, k: ["unbounded", "as large"] }, { p: "So Z has no maximum", m: 1, k: ["no maximum"] }], structure: ["Region, conclusion."], model: "<p>The region x + y ≥ 2 in the first quadrant is <b>unbounded</b>; for any M, the half-plane x + y > M meets it. So <b>Z has no maximum</b>.</p>" },
        { q: "Explain what happens in problem B.", m: 2, type: "Infeasible", c: "infeasible", hint: "Common region?", points: [{ p: "x + y ≤ 2 and x + y ≥ 5 have no common point", m: 1, k: ["no common", "no point"] }, { p: "No feasible region ⇒ the LPP is infeasible", m: 1, k: ["infeasible"] }], structure: ["Region, conclusion."], model: "<p>No point can have x + y ≤ 2 and x + y ≥ 5 at once, so there is <b>no feasible region</b>: the problem is <b>infeasible</b>.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "terms", q: "In an LPP, the function to be optimised is called the:", o: ["Objective function", "Constraint", "Feasible region", "Corner point"], a: 0, hint: "Z.", why: "<b>Objective function</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "terms", q: "x ≥ 0, y ≥ 0 are called:", o: ["Non-negativity constraints", "Objective functions", "Optimal solutions", "Corner points"], a: 0, hint: "No negative quantities.", why: "<b>Non-negativity</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "corner", q: "The optimal value of Z (if it exists) occurs at:", o: ["A corner point of the feasible region", "The origin always", "The centre of the region", "Outside the region"], a: 0, hint: "Theorem.", why: "<b>A corner point</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "bounded", q: "The maximum of Z = 3x + 2y on x + y ≤ 4, x + 3y ≤ 6, x, y ≥ 0 is:", o: ["12", "11", "4", "10"], a: 0, hint: "At (4, 0).", why: "<b>12</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "corner", q: "The corner point where x + y = 6 meets 2x + y = 10 is:", o: ["(4, 2)", "(2, 4)", "(5, 0)", "(3, 3)"], a: 0, hint: "Subtract.", why: "x = 4, y = 2: <b>(4, 2)</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "region", q: "Which point lies in the region x + y ≤ 4, x + 3y ≤ 6, x, y ≥ 0?", o: ["(1, 1)", "(4, 1)", "(0, 3)", "(5, 0)"], a: 0, hint: "Test each.", why: "(1, 1): 2 ≤ 4, 4 ≤ 6 ✓." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "unbounded", q: "In the diet problem (min Z = 6x + 10y, x + 2y ≥ 8, 3x + 2y ≥ 12), the minimum cost is:", o: ["₹42", "₹48", "₹60", "No minimum"], a: 0, hint: "At (2, 3), checked.", why: "<b>₹42</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "multiple", q: "If Z has the same maximum at two corners A and B of a bounded region, then:", o: ["Every point on AB is optimal", "Only A is optimal", "There is no maximum", "The region is infeasible"], a: 0, hint: "Segment.", why: "<b>Every point on AB</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "bounded", q: "On a bounded feasible region, Z has both a maximum and a minimum.", r: "On a bounded region, the optimum values of Z occur at corner points.", a: 0, hint: "Corner point theorem.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "unbounded", q: "If a feasible region is unbounded, Z can never have a minimum.", r: "On an unbounded region, an optimum may not exist.", a: 3, hint: "Diet problem.", why: "A is false (diet has a minimum); R is true." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "infeasible", q: "The LPP with x + y ≤ 2 and x + y ≥ 5 has no solution.", r: "Its constraints have no common region.", a: 0, hint: "Infeasible.", why: "Both true, and R explains A." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "region", q: "Every point of the feasible region is a feasible solution.", a: true, hint: "Definition.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "terms", q: "In an LPP, the objective function can contain x².", a: false, hint: "Linear.", why: "False: it must be linear." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "unbounded", q: "Max Z = x + y with x + y ≥ 2, x, y ≥ 0 has no maximum.", a: true, hint: "Unbounded.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "terms", q: "Match the term with its meaning.", pairs: [["Objective function", "Z = ax + by to optimise"], ["Constraints", "Linear inequalities that limit x, y"], ["Feasible region", "Common region of all constraints"], ["Optimal solution", "Feasible point giving the best Z"]], hint: "Definitions.", why: "Standard terms." },
    { id: "q16", t: "match", d: "M", m: 4, c: "corner", q: "For Z = 40x + 30y, match the corner with Z.", pairs: [["(0, 0)", "0"], ["(5, 0)", "200"], ["(4, 2)", "220"], ["(0, 6)", "180"]], hint: "Substitute.", why: "Direct substitution." },
    { id: "q17", t: "match", d: "M", m: 4, c: "multiple", q: "Match the situation with its conclusion.", pairs: [["Two corners give the same max", "Multiple optimal solutions"], ["No common region", "Infeasible"], ["Region extends without end, Z > M meets it", "No maximum"], ["Bounded region", "Max and min both exist"]], hint: "Special cases.", why: "From the theory of LPP." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "region", q: "The common region of all constraints is the ______ region.", acc: ["feasible"], hint: "Allowed.", why: "<b>Feasible</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "corner", q: "x + y = 4 and x + 3y = 6 meet at (3, ______).", acc: ["1"], hint: "2y = 2.", why: "<b>1</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "bounded", q: "The maximum of Z = 4x + 3y on 2x + y ≤ 10, x + y ≤ 6, x, y ≥ 0 is ______.", acc: ["22"], hint: "At (4, 2).", why: "16 + 6 = <b>22</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "unbounded", q: "The minimum of Z = 3x + 5y on x + y ≥ 2, x + 3y ≥ 3, x, y ≥ 0 is ______.", acc: ["7"], hint: "At (3/2, 1/2).", why: "<b>7</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "infeasible", q: "What is an LPP with no feasible region called?", acc: ["infeasible", "infeasible problem"], hint: "Not possible.", why: "<b>Infeasible</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "formulate", q: "Write ‘at least 12 units of vitamin B’ as a constraint if x units of P give 3 each and y units of Q give 2 each.", acc: ["3x + 2y ≥ 12", "3x+2y>=12", "3x + 2y >= 12", "3x+2y≥12"], hint: "At least ⇒ ≥.", why: "<b>3x + 2y ≥ 12</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "bounded", q: "Solve graphically: maximise Z = 4x + 3y subject to 2x + y ≤ 10, x + y ≤ 6, x, y ≥ 0.", hint: "Corners (0, 0), (5, 0), (4, 2), (0, 6).", why: "", points: [{ p: "Corners (0, 0), (5, 0), (4, 2), (0, 6)", m: 1, k: ["(4, 2)", "(5, 0)", "(0, 6)"] }, { p: "Z = 0, 20, 22, 18", m: 1, k: ["22", "20", "18"] }, { p: "Max Z = 22 at (4, 2)", m: 1, k: ["22 at (4, 2)", "22"] }], model: "<p>Bounded region with corners (0, 0), (5, 0), (4, 2) and (0, 6); (4, 2) from 2x + y = 10 and x + y = 6.</p><p>Z = 0, 20, 22, 18. <b>Maximum Z = 22 at (4, 2)</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "unbounded", q: "Minimise Z = 3x + 5y subject to x + y ≥ 2, x + 3y ≥ 3, x, y ≥ 0.", hint: "Unbounded region: check.", why: "", points: [{ p: "Corners (3, 0), (3/2, 1/2), (0, 2)", m: 1, k: ["(3/2, 1/2)", "(3, 0)", "(0, 2)"] }, { p: "Z = 9, 7, 10 ⇒ smallest 7", m: 1, k: ["7", "9", "10"] }, { p: "3x + 5y < 7 has no common point with the region ⇒ min 7 at (3/2, 1/2)", m: 1, k: ["no common point", "< 7"] }], model: "<p>The region is unbounded with corners (3, 0), (3/2, 1/2) and (0, 2). [x + y = 2 and x + 3y = 3 ⇒ 2y = 1.]</p><p>Z = 9, 7, 10. Since 3x + 5y < 7 has no point in common with the region, <b>minimum Z = 7 at (3/2, 1/2)</b>.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "formulate", q: "A workshop makes chairs (₹40 profit, 2 machine hours) and stools (₹30 profit, 1 machine hour), with 10 machine hours and room for 6 items. Formulate and solve the LPP.", hint: "Corners (0,0), (5,0), (4,2), (0,6).", why: "", points: [{ p: "Max Z = 40x + 30y", m: 1, k: ["40x + 30y"] }, { p: "2x + y ≤ 10, x + y ≤ 6, x, y ≥ 0", m: 1, k: ["2x + y ≤ 10", "x + y ≤ 6"] }, { p: "Corner values 0, 200, 220, 180", m: 1, k: ["220", "200"] }, { p: "4 chairs, 2 stools; max profit ₹220", m: 1, k: ["₹220", "(4, 2)"] }], model: "<p>Let x chairs and y stools. Maximise <b>Z = 40x + 30y</b> subject to 2x + y ≤ 10, x + y ≤ 6, x, y ≥ 0.</p><p>Corners: (0, 0) → 0, (5, 0) → 200, (4, 2) → 220, (0, 6) → 180.</p><p>Make <b>4 chairs and 2 stools</b>: maximum profit <b>₹220</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "multiple", q: "Maximise Z = 2x + 2y subject to 2x + y ≤ 10, x + y ≤ 6, x, y ≥ 0. Comment on the solution.", hint: "Two corners tie.", why: "", points: [{ p: "Corners (0, 0), (5, 0), (4, 2), (0, 6)", m: 1, k: ["(4, 2)", "(0, 6)"] }, { p: "Z = 0, 10, 12, 12", m: 1, k: ["12", "10"] }, { p: "Max 12 at (4, 2) and (0, 6)", m: 1, k: ["12"] }, { p: "Every point on the segment joining them is optimal", m: 1, k: ["segment", "every point", "multiple"] }], model: "<p>Corners: (0, 0) → 0; (5, 0) → 10; (4, 2) → 12; (0, 6) → 12.</p><p><b>Max Z = 12</b> at (4, 2) and (0, 6). The objective line 2x + 2y = 12 lies along the boundary x + y = 6, so <b>every point on the segment joining (4, 2) and (0, 6) is optimal</b>.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "unbounded", q: "A dietician mixes foods P (₹6 per unit; 1 unit vitamin A, 3 units vitamin B) and Q (₹10 per unit; 2 units A, 2 units B). The mix needs at least 8 units of A and 12 of B. Formulate the LPP, solve it graphically, and justify that the answer is the minimum.", hint: "Corners (8, 0), (2, 3), (0, 6).", why: "", points: [{ p: "x units of P, y of Q; Min Z = 6x + 10y", m: 1, k: ["6x + 10y"] }, { p: "x + 2y ≥ 8, 3x + 2y ≥ 12, x, y ≥ 0", m: 1, k: ["x + 2y ≥ 8", "3x + 2y ≥ 12"] }, { p: "Unbounded region; corners (8, 0), (2, 3), (0, 6)", m: 1, k: ["(2, 3)", "unbounded"] }, { p: "Z = 48, 42, 60", m: 1, k: ["42", "48", "60"] }, { p: "6x + 10y < 42 has no point in common with the region", m: 1, k: ["no common point", "no point in common"] }, { p: "Min cost ₹42: 2 units P, 3 units Q", m: 1, k: ["₹42", "2 units", "3 units"] }], model: "<p>Let x units of P and y of Q. Minimise <b>Z = 6x + 10y</b> subject to <b>x + 2y ≥ 8</b>, <b>3x + 2y ≥ 12</b>, x, y ≥ 0.</p><p>The feasible region is <b>unbounded</b> with corners (8, 0), (2, 3) and (0, 6) [the lines meet where 2x = 4].</p><p>Z: 48, 42, 60. The smallest is 42. The open half-plane 6x + 10y < 42 has no point in common with the region, so <b>minimum cost is ₹42</b> with <b>2 units of P and 3 units of Q</b>.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "formulate", q: "A shop has ₹5000 to buy fans (₹500) and lamps (₹250). The budget constraint is:", o: ["500x + 250y ≤ 5000", "500x + 250y ≥ 5000", "x + y ≤ 5000", "250x + 500y ≤ 5000"], a: 0, hint: "Cost ≤ budget.", why: "<b>500x + 250y ≤ 5000</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "unbounded", q: "A transport plan's feasible region is unbounded and the smallest corner cost is ₹900. Before accepting ₹900 as the minimum you must:", o: ["Check that cost < 900 has no common point with the region", "Check the origin", "Add another variable", "Nothing more"], a: 0, hint: "Open half-plane.", why: "<b>Check Z < 900</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "region", passage: "A bakery's limits are x + y ≤ 4 and x + 3y ≤ 6 with x, y ≥ 0 (x, y in dozens).", q: "Is the feasible region bounded?", o: ["Yes", "No", "It is empty", "Only on the x-axis"], a: 0, hint: "All ≤ in the first quadrant.", why: "<b>Yes</b>, it is enclosed." },
    { id: "q32", t: "case", d: "M", m: 1, c: "corner", passage: "The bakery's corners are (0, 0), (4, 0), (3, 1), (0, 2).", q: "For profit Z = x + 3y, the maximum occurs at:", o: ["(3, 1) and (0, 2) equally", "(4, 0) only", "(0, 0)", "(3, 1) only"], a: 0, hint: "Z = 0, 4, 6, 6.", why: "Z = 6 at both: every point on that segment." },
    { id: "q33", t: "case", d: "C", m: 1, c: "bounded", passage: "For the same bakery, the minimum of Z = x + 3y is:", q: "Minimum Z:", o: ["0 at (0, 0)", "4 at (4, 0)", "6", "No minimum"], a: 0, hint: "Bounded region.", why: "<b>0 at (0, 0)</b>." }
  ],
  find: {
    mcq: [
      { s: "Z = 40x + 30y is to be maximised.", o: ["Objective function", "Constraint", "Feasible region", "Non-negativity"], a: 0, c: "terms", d: "E", why: "<b>Objective</b>." },
      { s: "x ≥ 0, y ≥ 0.", o: ["Non-negativity constraints", "Objective function", "Corner points", "Optimal solution"], a: 0, c: "terms", d: "E", why: "<b>Non-negativity</b>." },
      { s: "Turning ‘10 machine hours’ into 2x + y ≤ 10.", o: ["Formulating an LPP", "Corner point method", "Unbounded check", "Infeasible"], a: 0, c: "formulate", d: "M", why: "<b>Formulation</b>." },
      { s: "Define x, y; write Z; write constraints.", o: ["Formulating an LPP", "Feasible region", "Multiple optima", "Bounded region"], a: 0, c: "formulate", d: "E", why: "<b>Formulation</b>." },
      { s: "The shaded common area in the first quadrant.", o: ["Feasible region", "Objective function", "Optimal solution", "Infeasible"], a: 0, c: "region", d: "E", why: "<b>Feasible region</b>." },
      { s: "Test (0, 0) to choose which side to shade.", o: ["Drawing the feasible region", "Corner point theorem", "Unbounded check", "Multiple optima"], a: 0, c: "region", d: "M", why: "<b>Shading</b>." },
      { s: "Evaluate Z at (0, 0), (5, 0), (4, 2), (0, 6) and compare.", o: ["Corner point method", "Unbounded check", "Formulation", "Infeasible"], a: 0, c: "corner", d: "E", why: "<b>Corner point method</b>." },
      { s: "Solving x + y = 4 and x + 3y = 6 to get (3, 1).", o: ["Finding a corner point", "Objective function", "Infeasible", "Non-negativity"], a: 0, c: "corner", d: "M", why: "<b>Corner point</b>." },
      { s: "Enclosed region: Z has both a max and a min.", o: ["Bounded region", "Unbounded region", "Infeasible", "Multiple optima"], a: 0, c: "bounded", d: "M", why: "<b>Bounded</b>." },
      { s: "The bakery's ≤ constraints give an enclosed region.", o: ["Bounded region", "Unbounded region", "Infeasible", "Objective function"], a: 0, c: "bounded", d: "C", why: "<b>Bounded</b>." },
      { s: "Draw 6x + 10y < 42 to confirm the minimum.", o: ["Unbounded region check", "Bounded region", "Multiple optima", "Formulation"], a: 0, c: "unbounded", d: "M", why: "<b>Unbounded check</b>." },
      { s: "Region x + y ≥ 2 extends without end; Z = x + y has no max.", o: ["Unbounded region", "Infeasible", "Multiple optima", "Bounded region"], a: 0, c: "unbounded", d: "C", why: "<b>Unbounded</b>." },
      { s: "Z = 12 at both (4, 2) and (0, 6).", o: ["Multiple optimal solutions", "Infeasible", "Unbounded", "Non-negativity"], a: 0, c: "multiple", d: "M", why: "<b>Multiple optima</b>." },
      { s: "The objective line lies along a boundary edge.", o: ["Multiple optimal solutions", "Infeasible", "Bounded region", "Formulation"], a: 0, c: "multiple", d: "C", why: "<b>Multiple optima</b>." },
      { s: "x + y ≤ 2 and x + y ≥ 5 at once.", o: ["Infeasible problem", "Unbounded", "Multiple optima", "Bounded"], a: 0, c: "infeasible", d: "E", why: "<b>Infeasible</b>." },
      { s: "No point satisfies every constraint.", o: ["Infeasible problem", "Feasible region", "Optimal solution", "Corner point"], a: 0, c: "infeasible", d: "M", why: "<b>Infeasible</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Z = ax + by.", "LPP terms", "terms"], ["Common shaded area.", "Feasible region", "region"], ["Compare Z at each vertex.", "Corner point method", "corner"], ["Check Z < M in an open region.", "Unbounded regions", "unbounded"], ["Same best Z at two corners.", "Multiple optimal solutions", "multiple"], ["No common region.", "Infeasible problems", "infeasible"]] }
    ],
    wrong: [
      { stmts: ["The objective function is linear.", "x, y ≥ 0 are non-negativity constraints.", "The optimum always occurs at the origin.", "A feasible solution satisfies all constraints."], a: 2, c: "corner", why: "It occurs at <b>a corner point</b>." },
      { stmts: ["A bounded region has both max and min.", "An unbounded region never has a minimum.", "An infeasible LPP has no feasible region.", "Two tied corners give multiple optima."], a: 1, c: "unbounded", why: "It <b>may</b> have one (diet problem)." },
      { stmts: ["Max of 3x + 2y on x + y ≤ 4, x + 3y ≤ 6 is 12.", "The factory's max profit is ₹220.", "The diet minimum is ₹48.", "Min of 3x + 5y on x + y ≥ 2, x + 3y ≥ 3 is 7."], a: 2, c: "unbounded", why: "It is <b>₹42</b>." }
    ],
    para: [
      { target: "Corner point method", c: "corner", sents: ["The manager drew the region for chairs and stools.", "She listed each vertex and worked out the profit at each one.", "Her office was on the first floor.", "Tea was served."], a: 1, why: "<b>Corner points</b>." },
      { target: "Unbounded regions", c: "unbounded", sents: ["The diet region stretched up and to the right without end.", "Before accepting ₹42, the dietician checked that cost < 42 shared no point with it.", "Her clinic was busy.", "It was Thursday."], a: 1, why: "<b>Unbounded check</b>." },
      { target: "Formulating an LPP", c: "formulate", sents: ["A shop owner had ₹5000 and two items to stock.", "He wrote 500x + 250y ≤ 5000 for his budget.", "The shop sold fans and lamps.", "It opened at nine."], a: 1, why: "<b>Formulation</b>." }
    ],
    explain: [
      { s: "We only test corner points, not every point.", o: ["The optimum of a linear Z occurs at a corner", "Corners are easiest to draw", "Inside points are infeasible", "Z is zero inside"], a: 0, c: "corner", why: "<b>Corner point theorem</b>." },
      { s: "₹42 is accepted as the diet minimum.", o: ["6x + 10y < 42 has no point in common with the region", "The region is bounded", "(2, 3) is the origin", "It is the largest corner value"], a: 0, c: "unbounded", why: "<b>Open half-plane check</b>." },
      { s: "The workshop has many best plans for Z = 2x + 2y.", o: ["Z ties at two adjacent corners", "The region is infeasible", "The region is unbounded", "Z is non-linear"], a: 0, c: "multiple", why: "<b>Multiple optima</b>." },
      { s: "The trainee's second problem has no answer.", o: ["Its constraints have no common region", "It is unbounded", "It has multiple optima", "Z is non-linear"], a: 0, c: "infeasible", why: "<b>Infeasible</b>." }
    ]
  }
});
