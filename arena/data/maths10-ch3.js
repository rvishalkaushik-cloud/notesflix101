/* Revision Arena · Class X Mathematics · Chapter 3 · Pair of Linear Equations in Two Variables (rationalised: no cross-multiplication, no equations reducible to linear). Original examples; every answer checked by substitution. */
NFArena.register({
  id: "maths10-ch3", cls: "X", subject: "Mathematics", unit: "Chapter", num: "3",
  title: "Pair of Linear Equations in Two Variables",
  tagline: "Graphs of two lines, the ratio test for consistency, substitution and elimination methods, and word problems on costs, ages, fractions, digits, fares and speeds.",
  notesLink: "../#maths10-ch3",
  concepts: {
    graph: { n: "Graphical method", s: "graph" },
    ratio: { n: "Consistency and the ratio test", s: "graph" },
    findk: { n: "Finding k for a given type of solution", s: "graph" },
    sub: { n: "Substitution method", s: "method" },
    elim: { n: "Elimination method", s: "method" },
    word: { n: "Word problems (costs, ages, fractions, digits)", s: "word" },
    motion: { n: "Word problems on fares and speeds", s: "motion" }
  },
  overview: {
    text: "A pair of linear equations a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0 represents two straight lines. They may <b>intersect</b> (unique solution), be <b>coincident</b> (infinitely many solutions) or be <b>parallel</b> (no solution). Compare the ratios <b>a₁/a₂, b₁/b₂, c₁/c₂</b> to decide which, without drawing. Solve algebraically by <b>substitution</b> (express one variable and put it in the other equation) or <b>elimination</b> (make one coefficient equal and add or subtract). Always <b>check the answer</b> in both equations.",
    points: [
      "a₁/a₂ ≠ b₁/b₂ ⇒ intersecting, unique solution (consistent).",
      "a₁/a₂ = b₁/b₂ = c₁/c₂ ⇒ coincident, infinitely many (dependent, consistent).",
      "a₁/a₂ = b₁/b₂ ≠ c₁/c₂ ⇒ parallel, no solution (inconsistent).",
      "Getting 0 = 0 means infinitely many solutions; 0 = 7 means none."
    ],
    map: {
      center: "Two lines",
      branches: [
        { t: "Graph", c: ["Intersecting", "Coincident", "Parallel"] },
        { t: "Ratios", c: ["a₁/a₂ ≠ b₁/b₂", "All equal", "c differs", "Find k"] },
        { t: "Algebra", c: ["Substitution", "Elimination", "0 = 0", "0 = 7"] },
        { t: "Word problems", c: ["Costs", "Ages", "Fractions, digits", "Fares, speeds"] }
      ]
    }
  },
  sections: [
    {
      id: "graph", title: "Graphs and consistency", sub: "What two lines can do", icon: "📉", color: "#2F6BFF",
      quick: [
        "Each linear equation in x and y is a straight line; plot two points (e.g. the intercepts) to draw it. 2x + y = 6 meets the axes at (3, 0) and (0, 6).",
        "<b>Intersecting lines</b>: one common point ⇒ <b>unique solution</b>. x + y = 5 and x − y = 1 meet at <b>(3, 2)</b>.",
        "<b>Coincident lines</b>: the same line ⇒ <b>infinitely many solutions</b> (dependent). <b>Parallel lines</b>: never meet ⇒ <b>no solution</b> (inconsistent).",
        "<b>Ratio test</b>: a₁/a₂ ≠ b₁/b₂ ⇒ intersecting. a₁/a₂ = b₁/b₂ = c₁/c₂ ⇒ coincident. a₁/a₂ = b₁/b₂ ≠ c₁/c₂ ⇒ parallel.",
        "Example: x + 2y = 4 and 2x + 4y = 8 ⇒ ratios 1/2, 1/2, 1/2 ⇒ coincident. Change the second to 2x + 4y = 9 ⇒ 1/2, 1/2, 4/9 ⇒ parallel.",
        "<b>Finding k</b>: for kx + 3y = 3 and 12x + ky = 6 to have no solution, k/12 = 3/k ⇒ k = ±6. For k = 6, all three ratios equal 1/2 (coincident), so only <b>k = −6</b> gives no solution."
      ],
      cards: [
        { t: "Ratio hook", tag: "hook", b: "<p><b>“a, b differ → cross; all same → one line; only c differs → parallel.”</b></p>" },
        { t: "Worked: triangle", tag: "numerical", b: "<p>x − y + 1 = 0 and 3x + 2y − 12 = 0 meet at (2, 3); they cut the x-axis at −1 and 4 ⇒ triangle area = ½ × 5 × 3 = <b>7.5</b> sq units.</p>" }
      ],
      exam: ["Decide consistency using ratios.", "Find k for infinitely many or no solutions."]
    },
    {
      id: "method", title: "Substitution and elimination", sub: "Solving step by step", icon: "🔧", color: "#12B5A6",
      quick: [
        "<b>Substitution</b>: from one equation express one variable in terms of the other, substitute into the second, solve, then back-substitute.",
        "Example: 2x + 3y = 13, x − y = −1. From the second, x = y − 1. Then 2(y − 1) + 3y = 13 ⇒ 5y = 15 ⇒ <b>y = 3</b>, <b>x = 2</b>. Check: 4 + 9 = 13 ✓, 2 − 3 = −1 ✓.",
        "<b>Elimination</b>: multiply the equations so one variable has equal (or opposite) coefficients, then subtract (or add) to remove it.",
        "Example: 3x + 2y = 11, 2x + 3y = 4. Multiply by 3 and 2: 9x + 6y = 33, 4x + 6y = 8. Subtract: 5x = 25 ⇒ <b>x = 5</b>; then 15 + 2y = 11 ⇒ <b>y = −2</b>. Check: 10 − 6 = 4 ✓.",
        "If elimination gives a <b>true statement like 0 = 0</b>, there are infinitely many solutions; a <b>false statement like 0 = 7</b> means no solution.",
        "Choose substitution when one variable has coefficient 1 or −1; choose elimination when coefficients are easy to match."
      ],
      cards: [
        { t: "Worked: add and subtract", tag: "numerical", b: "<p>x + y = 7, x − y = 3. Add: 2x = 10 ⇒ <b>x = 5</b>; then <b>y = 2</b>.</p>" }
      ],
      exam: ["Solve by substitution and check.", "Solve by elimination and check."]
    },
    {
      id: "word", title: "Word problems I", sub: "Costs, ages, fractions, digits", icon: "📝", color: "#FF8A1F",
      quick: [
        "Steps: (1) name the two unknowns, (2) write two equations from the two facts, (3) solve, (4) check in the story.",
        "<b>Costs</b>: 2 pens + 3 pencils = ₹38, 3 pens + 2 pencils = ₹47. Adding: 5(p + q) = 85 ⇒ p + q = 17; subtracting: p − q = 9 ⇒ <b>pen ₹13, pencil ₹4</b>.",
        "<b>Ages</b>: a father is three times his son's age; in 10 years he will be twice the son's age. F = 3S and F + 10 = 2(S + 10) ⇒ <b>S = 10, F = 30</b>.",
        "<b>Fractions</b>: x/y becomes 1/2 if 1 is added to the numerator, and 1/3 if 1 is added to the denominator ⇒ y = 2x + 2 and y = 3x − 1 ⇒ <b>3/8</b>.",
        "<b>Digits</b>: a two-digit number's digits add to 9, and reversing it adds 27. With tens digit x and units y: x + y = 9, y − x = 3 ⇒ <b>36</b> (63 − 36 = 27 ✓).",
        "<b>Number pairs</b>: two numbers add to 50 and differ by 14 ⇒ x + y = 50, x − y = 14 ⇒ <b>32 and 18</b>."
      ],
      cards: [
        { t: "Check habit", tag: "hook", b: "<p><b>“Name, frame, solve, check.”</b> Always put answers back into the story.</p>" }
      ],
      exam: ["Form and solve a pair from a cost or age problem.", "Solve a digit or fraction problem."]
    },
    {
      id: "motion", title: "Word problems II", sub: "Fares and speeds", icon: "🚕", color: "#7B4DFF",
      quick: [
        "<b>Fares</b>: total = fixed charge + rate × distance. Let the fixed charge be ₹f and the rate ₹r per km.",
        "A taxi charges ₹105 for 10 km and ₹155 for 15 km: f + 10r = 105, f + 15r = 155. Subtract: 5r = 50 ⇒ <b>r = ₹10</b>, <b>f = ₹5</b>. A 25 km ride then costs 5 + 250 = <b>₹255</b>.",
        "<b>Speeds</b>: distance = speed × time. When two objects move in the <b>same direction</b>, the gap closes at the <b>difference</b> of speeds (u − v).",
        "When they move <b>towards each other</b>, the gap closes at the <b>sum</b> of speeds (u + v).",
        "Places 100 km apart: same direction, meet in 5 h ⇒ 5(u − v) = 100 ⇒ u − v = 20; towards each other, meet in 1 h ⇒ u + v = 100 ⇒ <b>u = 60, v = 40 km/h</b>.",
        "Convert minutes to hours before forming equations: 1 h 12 min = 1.2 h; 45 min = 0.75 h."
      ],
      cards: [
        { t: "Speed hook", tag: "hook", b: "<p><b>“Same way subtract, face-to-face add.”</b></p>" }
      ],
      exam: ["Solve a taxi or rental fare problem.", "Find two speeds from meeting times."]
    }
  ],
  flashcards: [
    { k: "Graph", c: "graph", q: "Intersecting lines give how many solutions?", a: "Exactly one (unique)." },
    { k: "Graph", c: "graph", q: "Parallel lines give how many solutions?", a: "None." },
    { k: "Graph", c: "graph", q: "Where do x + y = 5 and x − y = 1 meet?", a: "(3, 2)." },
    { k: "Ratio", c: "ratio", q: "Condition for a unique solution?", a: "a₁/a₂ ≠ b₁/b₂." },
    { k: "Ratio", c: "ratio", q: "Condition for infinitely many solutions?", a: "a₁/a₂ = b₁/b₂ = c₁/c₂." },
    { k: "Ratio", c: "ratio", q: "Condition for no solution?", a: "a₁/a₂ = b₁/b₂ ≠ c₁/c₂." },
    { k: "Term", c: "ratio", q: "Name for a pair with no solution?", a: "Inconsistent." },
    { k: "k", c: "findk", q: "kx + 3y = 3, 12x + ky = 6 has no solution for k = ?", a: "−6." },
    { k: "Method", c: "sub", q: "First step of substitution?", a: "Express one variable in terms of the other." },
    { k: "Method", c: "sub", q: "Solve 2x + 3y = 13, x − y = −1.", a: "x = 2, y = 3." },
    { k: "Method", c: "elim", q: "Key step of elimination?", a: "Make one variable's coefficients equal, then add/subtract." },
    { k: "Method", c: "elim", q: "Solve x + y = 7, x − y = 3.", a: "x = 5, y = 2." },
    { k: "Result", c: "elim", q: "Getting 0 = 0 means?", a: "Infinitely many solutions." },
    { k: "Result", c: "elim", q: "Getting 0 = 7 means?", a: "No solution." },
    { k: "Word", c: "word", q: "Father 3× son; in 10 years 2×. Ages?", a: "Son 10, father 30." },
    { k: "Word", c: "word", q: "Digits sum 9; reverse adds 27. Number?", a: "36." },
    { k: "Word", c: "motion", q: "Taxi: 10 km ₹105, 15 km ₹155. Rate per km?", a: "₹10 (fixed ₹5)." },
    { k: "Word", c: "motion", q: "u − v = 20, u + v = 100. Speeds?", a: "60 and 40 km/h." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Two paths on a map",
      text: "<p>Two straight cycle tracks on a town map follow x + y = 6 and x − y = 2.</p>",
      qs: [
        { q: "Do the tracks cross? Use the ratio test.", m: 2, type: "Ratio", c: "ratio", hint: "a₁/a₂, b₁/b₂.", points: [{ p: "a₁/a₂ = 1, b₁/b₂ = −1", m: 1, k: ["1", "−1", "-1"] }, { p: "Unequal ⇒ intersecting, unique solution", m: 1, k: ["intersect", "unique"] }], structure: ["Ratios, conclusion."], model: "<p>a₁/a₂ = 1/1 = 1, b₁/b₂ = 1/(−1) = −1. Since 1 ≠ −1, the lines <b>intersect</b>: the tracks cross at one point.</p>" },
        { q: "Find the crossing point.", m: 1, type: "Solve", c: "elim", hint: "Add.", points: [{ p: "(4, 2)", m: 1, k: ["(4, 2)", "x = 4", "4, 2"] }], structure: ["One line."], model: "<p>Adding: 2x = 8 ⇒ x = 4, y = 2. Crossing point <b>(4, 2)</b> (check: 4 + 2 = 6 ✓, 4 − 2 = 2 ✓).</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Stationery shopping",
      text: "<p>Riya buys 2 notebooks and 3 pens for ₹110. Kabir buys 3 notebooks and 2 pens for ₹140 at the same shop.</p>",
      qs: [
        { q: "Form the pair of equations.", m: 1, type: "Frame", c: "word", hint: "n, p.", points: [{ p: "2n + 3p = 110; 3n + 2p = 140", m: 1, k: ["2n + 3p = 110", "3n + 2p = 140"] }], structure: ["Two equations."], model: "<p>Let a notebook cost ₹n and a pen ₹p: <b>2n + 3p = 110</b> and <b>3n + 2p = 140</b>.</p>" },
        { q: "Find the cost of each item.", m: 2, type: "Solve", c: "elim", hint: "Add and subtract.", points: [{ p: "Add: 5(n + p) = 250 ⇒ n + p = 50; subtract: n − p = 30", m: 1, k: ["50", "30"] }, { p: "Notebook ₹40, pen ₹10", m: 1, k: ["40", "10"] }], structure: ["Combine, solve."], model: "<p>Adding: 5n + 5p = 250 ⇒ n + p = 50. Subtracting the first from the second: n − p = 30. So <b>n = 40, p = 10</b>: notebook <b>₹40</b>, pen <b>₹10</b>. Check: 80 + 30 = 110 ✓, 120 + 20 = 140 ✓.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Ages of a mother and daughter",
      text: "<p>Five years ago, a mother was 7 times as old as her daughter. Five years from now, she will be 3 times as old.</p>",
      qs: [
        { q: "Form two equations in M and D (present ages).", m: 2, type: "Frame", c: "word", hint: "Shift by 5.", points: [{ p: "M − 5 = 7(D − 5) ⇒ M − 7D = −30", m: 1, k: ["m − 7d = −30", "m - 7d = -30", "7(d − 5)"] }, { p: "M + 5 = 3(D + 5) ⇒ M − 3D = 10", m: 1, k: ["m − 3d = 10", "m - 3d = 10", "3(d + 5)"] }], structure: ["Two equations."], model: "<p>M − 5 = 7(D − 5) ⇒ <b>M − 7D = −30</b>. M + 5 = 3(D + 5) ⇒ <b>M − 3D = 10</b>.</p>" },
        { q: "Find their present ages.", m: 2, type: "Solve", c: "elim", hint: "Subtract.", points: [{ p: "4D = 40 ⇒ D = 10", m: 1, k: ["d = 10", "10"] }, { p: "M = 40", m: 1, k: ["40"] }], structure: ["D, M."], model: "<p>Subtracting: (M − 3D) − (M − 7D) = 10 − (−30) ⇒ 4D = 40 ⇒ <b>D = 10</b>; M = 10 + 30 = <b>40</b>. Check: 35 = 7 × 5 ✓; 45 = 3 × 15 ✓.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Choosing k",
      text: "<p>The pair 2x + 3y = 7 and (k − 1)x + (k + 2)y = 3k is given.</p>",
      qs: [
        { q: "For what k are there infinitely many solutions?", m: 2, type: "Find k", c: "findk", hint: "All ratios equal.", points: [{ p: "2/(k − 1) = 3/(k + 2) ⇒ 2k + 4 = 3k − 3 ⇒ k = 7", m: 1, k: ["k = 7", "7"] }, { p: "Check 3/(k + 2) = 7/3k: 3/9 = 7/21 = 1/3 ✓", m: 1, k: ["1/3"] }], structure: ["Equate, check."], model: "<p>2/(k − 1) = 3/(k + 2) ⇒ 2k + 4 = 3k − 3 ⇒ <b>k = 7</b>. Check: 2/6 = 3/9 = 7/21 = <b>1/3</b> ✓, so all three ratios are equal.</p>" },
        { q: "What do the two lines look like for this k?", m: 1, type: "Graph", c: "ratio", hint: "Same line.", points: [{ p: "Coincident lines", m: 1, k: ["coincident", "same line"] }], structure: ["One line."], model: "<p>They are <b>coincident</b> — the same line — with infinitely many common points.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Two cars on a highway",
      text: "<p>Towns P and Q are 120 km apart on a highway. Two cars start from P and Q at the same time. If they travel in the same direction, they meet in 6 hours; if they travel towards each other, they meet in 1 hour 12 minutes.</p>",
      qs: [
        { q: "Form the equations for the speeds u (faster) and v.", m: 2, type: "Frame", c: "motion", hint: "1 h 12 min = 1.2 h.", points: [{ p: "Same direction: 6(u − v) = 120 ⇒ u − v = 20", m: 1, k: ["u − v = 20", "u - v = 20"] }, { p: "Towards: 1.2(u + v) = 120 ⇒ u + v = 100", m: 1, k: ["u + v = 100"] }], structure: ["Two equations."], model: "<p>Same direction: the gap closes at (u − v): 6(u − v) = 120 ⇒ <b>u − v = 20</b>. Towards each other: 1.2(u + v) = 120 ⇒ <b>u + v = 100</b>.</p>" },
        { q: "Find both speeds and check.", m: 2, type: "Solve", c: "motion", hint: "Add.", points: [{ p: "u = 60 km/h, v = 40 km/h", m: 1, k: ["60", "40"] }, { p: "Check: 6 × 20 = 120; 1.2 × 100 = 120", m: 1, k: ["120"] }], structure: ["Speeds, check."], model: "<p>Adding: 2u = 120 ⇒ <b>u = 60 km/h</b>; <b>v = 40 km/h</b>. Check: 6 × (60 − 40) = 120 ✓; 1.2 × (60 + 40) = 120 ✓.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "graph", q: "Two lines that intersect at one point give:", o: ["A unique solution", "No solution", "Infinitely many solutions", "Two solutions"], a: 0, hint: "One point.", why: "<b>Unique</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "elim", q: "The solution of x + y = 10 and x − y = 4 is:", o: ["x = 7, y = 3", "x = 3, y = 7", "x = 6, y = 4", "x = 5, y = 5"], a: 0, hint: "Add.", why: "<b>(7, 3)</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "ratio", q: "The pair x + 2y = 3 and 2x + 4y = 6 has:", o: ["Infinitely many solutions", "No solution", "A unique solution", "Exactly two solutions"], a: 0, hint: "All ratios 1/2.", why: "<b>Infinitely many</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "ratio", q: "The lines 3x − y = 2 and 6x − 2y = 5 are:", o: ["Parallel", "Intersecting", "Coincident", "Perpendicular"], a: 0, hint: "c ratio differs.", why: "1/2 = 1/2 ≠ 2/5 ⇒ <b>parallel</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "sub", q: "Solving y = 2x − 1 and 3x + y = 9 gives:", o: ["x = 2, y = 3", "x = 3, y = 5", "x = 1, y = 1", "x = 2, y = 5"], a: 0, hint: "3x + 2x − 1 = 9.", why: "5x = 10 ⇒ <b>(2, 3)</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "graph", q: "The line 2x + 3y = 12 meets the y-axis at:", o: ["(0, 4)", "(6, 0)", "(0, 6)", "(4, 0)"], a: 0, hint: "x = 0.", why: "<b>(0, 4)</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "findk", q: "For which k does kx + 2y = 5 and 3x + y = 1 have a unique solution?", o: ["Any k ≠ 6", "k = 6", "k = 3", "Only k = 0"], a: 0, hint: "k/3 ≠ 2/1.", why: "<b>k ≠ 6</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "word", q: "The sum of two numbers is 50 and their difference is 14. The larger number is:", o: ["32", "36", "18", "25"], a: 0, hint: "(50 + 14)/2.", why: "<b>32</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "ratio", q: "x − 2y = 3 and 3x − 6y = 9 have infinitely many solutions.", r: "a₁/a₂ = b₁/b₂ = c₁/c₂ = 1/3 for this pair.", a: 0, hint: "Check ratios.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "elim", q: "Elimination on a parallel pair gives a false statement such as 0 = 5.", r: "Parallel lines have no common point.", a: 0, hint: "No solution.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "ratio", q: "A consistent pair always has exactly one solution.", r: "A pair with a unique solution is consistent.", a: 3, hint: "Coincident is consistent too.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "graph", q: "Every linear equation in two variables represents a straight line.", a: true, hint: "Linear.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "ratio", q: "Parallel lines give infinitely many solutions.", a: false, hint: "None.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "sub", q: "In substitution, one variable is expressed in terms of the other.", a: true, hint: "First step.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "ratio", q: "Match the condition with the type of lines.", pairs: [["a₁/a₂ ≠ b₁/b₂", "Intersecting"], ["a₁/a₂ = b₁/b₂ = c₁/c₂", "Coincident"], ["a₁/a₂ = b₁/b₂ ≠ c₁/c₂", "Parallel"], ["Elimination gives 0 = 0", "Infinitely many solutions"]], hint: "Ratio test.", why: "Standard results." },
    { id: "q16", t: "match", d: "M", m: 4, c: "elim", q: "Match the pair with its solution.", pairs: [["x + y = 7, x − y = 3", "(5, 2)"], ["2x + 3y = 13, x − y = −1", "(2, 3)"], ["3x + 2y = 11, 2x + 3y = 4", "(5, −2)"], ["x + y = 5, x − y = 1", "(3, 2)"]], hint: "Solve each.", why: "Standard results." },
    { id: "q17", t: "match", d: "M", m: 4, c: "word", q: "Match the problem with its answer.", pairs: [["Digits add to 9; reverse adds 27", "36"], ["Father 3× son; in 10 years 2×", "Son 10, father 30"], ["(x + 1)/y = 1/2; x/(y + 1) = 1/3", "3/8"], ["Taxi 10 km ₹105, 15 km ₹155", "₹10 per km"]], hint: "Word problems.", why: "Standard results." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "ratio", q: "A pair of equations with no solution is called ______.", acc: ["inconsistent"], hint: "Opposite of consistent.", why: "<b>Inconsistent</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "elim", q: "Solving 2x + y = 8 and x − y = 1, the value of x is ______.", acc: ["3"], hint: "Add.", why: "3x = 9 ⇒ <b>3</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "graph", q: "The line x + 2y = 8 meets the x-axis at the point (______, 0).", acc: ["8"], hint: "y = 0.", why: "<b>8</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "findk", q: "For kx + 4y = 8 and 2x + y = 3 to be parallel, k = ______.", acc: ["8"], hint: "k/2 = 4/1.", why: "<b>8</b> (and 8/3 ≠ 4)." },
    { id: "q22", t: "short", d: "E", m: 1, c: "graph", q: "What are lines that lie exactly on top of each other called?", acc: ["coincident", "coincident lines"], hint: "Same line.", why: "<b>Coincident</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "elim", q: "Name the method in which one variable is removed by adding or subtracting equations.", acc: ["elimination", "elimination method"], hint: "Eliminate.", why: "<b>Elimination</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "sub", q: "Solve 3x − y = 7 and 2x + 3y = 1 by substitution and check.", hint: "y = 3x − 7.", why: "", points: [{ p: "y = 3x − 7", m: 1, k: ["y = 3x − 7", "y = 3x - 7"] }, { p: "2x + 9x − 21 = 1 ⇒ x = 2", m: 1, k: ["11x", "x = 2"] }, { p: "y = −1; check 6 + 1 = 7, 4 − 3 = 1", m: 1, k: ["y = −1", "y = -1"] }], model: "<p>From the first, <b>y = 3x − 7</b>. Substituting: 2x + 3(3x − 7) = 1 ⇒ 11x − 21 = 1 ⇒ <b>x = 2</b>.</p><p>Then y = 6 − 7 = <b>−1</b>. Check: 3(2) − (−1) = 7 ✓; 2(2) + 3(−1) = 1 ✓.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "findk", q: "Find k so that kx + 3y = k − 3 and 12x + ky = k has no solution.", hint: "a, b ratios equal; c differs.", why: "", points: [{ p: "k/12 = 3/k ⇒ k² = 36 ⇒ k = ±6", m: 1, k: ["k² = 36", "±6"] }, { p: "k = 6: 3/6 = 1/2 vs (k − 3)/k = 3/6 = 1/2 ⇒ coincident, reject", m: 1, k: ["reject", "coincident"] }, { p: "k = −6: 3/−6 = −1/2, (−9)/(−6) = 3/2 ≠ ⇒ k = −6", m: 1, k: ["k = −6", "k = -6"] }], model: "<p>No solution needs a₁/a₂ = b₁/b₂ ≠ c₁/c₂. So k/12 = 3/k ⇒ k² = 36 ⇒ k = 6 or −6.</p><p>For <b>k = 6</b>: b₁/b₂ = 3/6 = 1/2 and c₁/c₂ = 3/6 = 1/2 — equal, so the lines coincide; reject. For <b>k = −6</b>: b₁/b₂ = 3/(−6) = −1/2, c₁/c₂ = (−9)/(−6) = 3/2 ≠ −1/2 ✓. Hence <b>k = −6</b>.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "elim", q: "Solve 4x + 3y = 24 and 3x − 2y = 1 by elimination and check.", hint: "Make y-coefficients 6.", why: "", points: [{ p: "×2 and ×3: 8x + 6y = 48; 9x − 6y = 3", m: 1, k: ["8x + 6y = 48", "9x − 6y = 3", "9x - 6y = 3"] }, { p: "Add: 17x = 51 ⇒ x = 3", m: 1, k: ["17x", "x = 3"] }, { p: "12 + 3y = 24 ⇒ y = 4", m: 1, k: ["y = 4"] }, { p: "Check: 12 + 12 = 24; 9 − 8 = 1", m: 1, k: ["24", "1"] }], model: "<p>Multiply the first by 2 and the second by 3: <b>8x + 6y = 48</b> and <b>9x − 6y = 3</b>. Adding: 17x = 51 ⇒ <b>x = 3</b>.</p><p>Then 4(3) + 3y = 24 ⇒ 3y = 12 ⇒ <b>y = 4</b>. Check: 12 + 12 = 24 ✓; 9 − 8 = 1 ✓.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "word", q: "A fraction becomes 1/2 when 1 is added to its numerator, and 1/3 when 1 is added to its denominator. Find the fraction and check.", hint: "Two conditions.", why: "", points: [{ p: "(x + 1)/y = 1/2 ⇒ y = 2x + 2", m: 1, k: ["y = 2x + 2", "2x + 2"] }, { p: "x/(y + 1) = 1/3 ⇒ y = 3x − 1", m: 1, k: ["y = 3x − 1", "3x − 1", "3x - 1"] }, { p: "2x + 2 = 3x − 1 ⇒ x = 3, y = 8", m: 1, k: ["x = 3", "y = 8"] }, { p: "Fraction 3/8; check 4/8 = 1/2, 3/9 = 1/3", m: 1, k: ["3/8"] }], model: "<p>Let the fraction be x/y. (x + 1)/y = 1/2 ⇒ <b>y = 2x + 2</b>. x/(y + 1) = 1/3 ⇒ 3x = y + 1 ⇒ <b>y = 3x − 1</b>.</p><p>Equating: 2x + 2 = 3x − 1 ⇒ <b>x = 3</b>, <b>y = 8</b>. Fraction: <b>3/8</b>. Check: 4/8 = 1/2 ✓; 3/9 = 1/3 ✓.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "graph", q: "(a) Solve x − y + 1 = 0 and 3x + 2y − 12 = 0 graphically by finding two points on each line. (b) Find where each line meets the x-axis. (c) Find the area of the triangle formed by the two lines and the x-axis.", hint: "Intercepts.", why: "", points: [{ p: "(a) Line 1: (0, 1), (−1, 0), (2, 3)", m: 1, k: ["(0, 1)", "(−1, 0)", "(-1, 0)"] }, { p: "(a) Line 2: (4, 0), (0, 6), (2, 3)", m: 1, k: ["(4, 0)", "(0, 6)"] }, { p: "(a) Lines meet at (2, 3)", m: 1, k: ["(2, 3)"] }, { p: "(b) x-axis points: (−1, 0) and (4, 0)", m: 1, k: ["(−1, 0)", "(4, 0)"] }, { p: "(c) Base = 5, height = 3", m: 1, k: ["5", "3"] }, { p: "(c) Area = ½ × 5 × 3 = 7.5 sq units", m: 1, k: ["7.5"] }], model: "<p>(a) Line 1, y = x + 1: points <b>(0, 1), (−1, 0), (2, 3)</b>. Line 2, 3x + 2y = 12: points <b>(4, 0), (0, 6), (2, 3)</b>. The lines meet at <b>(2, 3)</b>; check: 2 − 3 + 1 = 0 ✓, 6 + 6 − 12 = 0 ✓.</p><p>(b) They meet the x-axis at <b>(−1, 0)</b> and <b>(4, 0)</b>.</p><p>(c) The triangle has vertices (−1, 0), (4, 0) and (2, 3): base = 4 − (−1) = <b>5</b>, height = <b>3</b>. Area = ½ × 5 × 3 = <b>7.5 square units</b>.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "motion", q: "A taxi charges a fixed ₹30 plus ₹12 per km. A 20 km ride costs:", o: ["₹270", "₹240", "₹300", "₹252"], a: 0, hint: "30 + 240.", why: "<b>₹270</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "word", q: "A school buys 5 chairs and 2 tables for ₹4400, and 3 chairs and 4 tables for ₹5800. One table costs:", o: ["₹1100", "₹400", "₹600", "₹1000"], a: 0, hint: "Chair ₹400.", why: "Chair ₹400, table <b>₹1100</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "word", passage: "At a fair, an adult ticket costs ₹a and a child ticket ₹c. One adult and two children pay ₹160; two adults and one child pay ₹200.", q: "The first equation is:", o: ["a + 2c = 160", "2a + c = 160", "a + c = 160", "a + 2c = 200"], a: 0, hint: "1 adult, 2 children.", why: "<b>a + 2c = 160</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "elim", passage: "Same fair.", q: "The value of a + c is:", o: ["120", "180", "360", "40"], a: 0, hint: "Add: 3a + 3c = 360.", why: "<b>120</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "elim", passage: "Same fair.", q: "An adult ticket costs:", o: ["₹80", "₹40", "₹60", "₹120"], a: 0, hint: "a − c = 40.", why: "a = <b>80</b>, c = 40." }
  ],
  find: {
    mcq: [
      { s: "Two lines cross at one point.", o: ["Unique solution (intersecting)", "No solution", "Coincident", "Inconsistent"], a: 0, c: "graph", d: "E", why: "<b>Intersecting</b>." },
      { s: "Intercepts (3, 0) and (0, 6) are plotted.", o: ["Graphing a line", "Elimination", "Finding k", "Word problem"], a: 0, c: "graph", d: "M", why: "<b>Graphical method</b>." },
      { s: "a₁/a₂ = b₁/b₂ = c₁/c₂.", o: ["Coincident lines", "Parallel lines", "Intersecting lines", "No solution"], a: 0, c: "ratio", d: "E", why: "<b>Coincident</b>." },
      { s: "Only the c-ratio differs.", o: ["Parallel, no solution", "Unique solution", "Coincident", "Infinite"], a: 0, c: "ratio", d: "M", why: "<b>Parallel</b>." },
      { s: "A pair with a unique or infinitely many solutions.", o: ["Consistent pair", "Inconsistent pair", "Parallel pair", "No pair"], a: 0, c: "ratio", d: "C", why: "<b>Consistent</b>." },
      { s: "k² = 36, but k = 6 gives coincident lines.", o: ["Finding k for no solution", "Substitution", "Digit problem", "Graph"], a: 0, c: "findk", d: "C", why: "<b>Find k</b>." },
      { s: "k ≠ 6 gives a unique solution.", o: ["Finding k for a unique solution", "Elimination", "Fraction problem", "Speed problem"], a: 0, c: "findk", d: "M", why: "<b>Find k</b>." },
      { s: "x = y − 1 put into the other equation.", o: ["Substitution method", "Elimination method", "Graphical method", "Ratio test"], a: 0, c: "sub", d: "E", why: "<b>Substitution</b>." },
      { s: "Back-substitute to get the second value.", o: ["Last step of substitution", "Ratio test", "Graph intercept", "Find k"], a: 0, c: "sub", d: "M", why: "<b>Substitution</b>." },
      { s: "Multiply to match y-coefficients, then subtract.", o: ["Elimination method", "Substitution", "Graphical method", "Ratio test"], a: 0, c: "elim", d: "E", why: "<b>Elimination</b>." },
      { s: "Working ends in 0 = 7.", o: ["No solution", "Infinitely many", "Unique", "Coincident"], a: 0, c: "elim", d: "M", why: "<b>No solution</b>." },
      { s: "Pens and pencils cost totals.", o: ["Cost word problem", "Speed problem", "Find k", "Graph"], a: 0, c: "word", d: "E", why: "<b>Cost problem</b>." },
      { s: "Reversed number is 27 more.", o: ["Digit word problem", "Age problem", "Fare problem", "Graph"], a: 0, c: "word", d: "M", why: "<b>Digit problem</b>." },
      { s: "Five years ago, seven times as old.", o: ["Age word problem", "Digit problem", "Ratio test", "Graph"], a: 0, c: "word", d: "C", why: "<b>Age problem</b>." },
      { s: "Fixed charge plus rate per km.", o: ["Fare word problem", "Digit problem", "Ratio test", "Graph"], a: 0, c: "motion", d: "M", why: "<b>Fare problem</b>." },
      { s: "Same direction closes at u − v.", o: ["Relative speed problem", "Age problem", "Fraction problem", "Cost problem"], a: 0, c: "motion", d: "E", why: "<b>Speed problem</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Plot intercepts.", "Graphical method", "graph"], ["a₁/a₂, b₁/b₂, c₁/c₂.", "Consistency and the ratio test", "ratio"], ["k = −6 only.", "Finding k for a given type of solution", "findk"], ["Express x in terms of y.", "Substitution method", "sub"], ["Add or subtract to remove y.", "Elimination method", "elim"], ["Taxi fare per km.", "Word problems on fares and speeds", "motion"]] }
    ],
    wrong: [
      { stmts: ["Intersecting lines: unique solution.", "Coincident lines: infinitely many.", "Parallel lines: infinitely many.", "Parallel pair is inconsistent."], a: 2, c: "ratio", why: "Parallel lines have <b>no</b> solution." },
      { stmts: ["x + y = 7, x − y = 3 gives (5, 2).", "2x + 3y = 13, x − y = −1 gives (2, 3).", "3x + 2y = 11, 2x + 3y = 4 gives (2, 5).", "x + y = 5, x − y = 1 gives (3, 2)."], a: 2, c: "elim", why: "Correct answer is <b>(5, −2)</b>." },
      { stmts: ["0 = 0 means infinitely many solutions.", "0 = 7 means no solution.", "0 = 0 means no solution.", "Always check in both equations."], a: 2, c: "elim", why: "0 = 0 means <b>infinitely many</b>." }
    ],
    para: [
      { target: "Word problems (costs, ages, fractions, digits)", c: "word", sents: ["Aman went to a stationery shop.", "He knew 2 pens and 3 pencils cost ₹38 and 3 pens and 2 pencils cost ₹47, so he set up two equations.", "The shop was crowded.", "It was Saturday."], a: 1, why: "<b>Cost problem</b>." },
      { target: "Consistency and the ratio test", c: "ratio", sents: ["Meera looked at two equations.", "Without drawing, she compared a₁/a₂ and b₁/b₂ and found they were equal while c₁/c₂ was different.", "Her desk was tidy.", "The fan was on."], a: 1, why: "<b>Ratio test</b>." },
      { target: "Word problems on fares and speeds", c: "motion", sents: ["Two friends left two villages at the same time.", "Driving towards each other, they met in one hour, which gave an equation for the sum of their speeds.", "The road was smooth.", "They stopped for tea."], a: 1, why: "<b>Speed problem</b>." }
    ],
    explain: [
      { s: "Parallel lines give no solution.", o: ["They never meet", "They meet twice", "They are the same line", "They are vertical"], a: 0, c: "graph", why: "<b>Never meet</b>." },
      { s: "k = 6 is rejected for 'no solution'.", o: ["All three ratios become equal (coincident)", "k must be negative always", "Ratios become zero", "Lines become vertical"], a: 0, c: "findk", why: "<b>Coincident</b>." },
      { s: "Substitution suits x − y = −1.", o: ["x has coefficient 1, easy to express", "It has no solution", "It is parallel", "It is quadratic"], a: 0, c: "sub", why: "<b>Coefficient 1</b>." },
      { s: "We always substitute back into the story.", o: ["To check the answer fits both facts", "To change the numbers", "To find k", "To draw a graph"], a: 0, c: "word", why: "<b>Check</b>." }
    ]
  }
});
