/* Revision Arena · Class X Mathematics · Chapter 6 · Coordinate Geometry (rationalised: no area of triangle). Original examples; every coordinate recomputed. */
NFArena.register({
  id: "maths10-ch6", cls: "X", subject: "Mathematics", unit: "Chapter", num: "6",
  title: "Coordinate Geometry",
  tagline: "The distance formula and its uses (collinearity, shapes, unknown points), the section formula, the ratio in which a point or an axis divides a segment, midpoints and trisection points.",
  notesLink: "../#maths10-ch6",
  concepts: {
    dist: { n: "Distance formula", s: "dist" },
    unknown: { n: "Finding an unknown point from distances", s: "dist" },
    shape: { n: "Collinearity and shapes using distances", s: "shape" },
    section: { n: "Section formula", s: "section" },
    ratio: { n: "Finding the ratio of division", s: "section" },
    mid: { n: "Midpoint, trisection and parallelograms", s: "mid" }
  },
  overview: {
    text: "The distance between P(x₁, y₁) and Q(x₂, y₂) is <b>PQ = √[(x₂ − x₁)² + (y₂ − y₁)²]</b>; from the origin it is √(x² + y²). Distances tell us whether points are <b>collinear</b> and whether a figure is <b>isosceles, right-angled, a rhombus or a square</b>. A point dividing AB internally in the ratio m₁ : m₂ is <b>((m₁x₂ + m₂x₁)/(m₁ + m₂), (m₁y₂ + m₂y₁)/(m₁ + m₂))</b> — the <b>section formula</b>. With m₁ = m₂ it gives the <b>midpoint ((x₁ + x₂)/2, (y₁ + y₂)/2)</b>.",
    points: [
      "Collinear: the sum of the two shorter distances equals the longest.",
      "A point on the x-axis is (x, 0); on the y-axis, (0, y).",
      "To find the ratio, take it as k : 1 and solve for k.",
      "Diagonals of a parallelogram bisect each other — same midpoint."
    ],
    map: {
      center: "Coordinates",
      branches: [
        { t: "Distance", c: ["√[(Δx)² + (Δy)²]", "From origin", "Unknown point"] },
        { t: "Shapes", c: ["Collinear", "Isosceles, right", "Rhombus, square"] },
        { t: "Section", c: ["m₁ : m₂", "k : 1 method", "Axis divides"] },
        { t: "Midpoint", c: ["(x₁ + x₂)/2", "Trisection", "Parallelogram"] }
      ]
    }
  },
  sections: [
    {
      id: "dist", title: "Distance formula", sub: "How far apart?", icon: "📏", color: "#2F6BFF",
      quick: [
        "<b>PQ = √[(x₂ − x₁)² + (y₂ − y₁)²]</b>, which comes from Pythagoras' theorem on a right triangle with legs |x₂ − x₁| and |y₂ − y₁|.",
        "(2, 3) and (5, 7): √(3² + 4²) = √25 = <b>5</b>. Distance from the origin to (−6, 8) = √(36 + 64) = <b>10</b>.",
        "The order of points does not matter, since squares remove signs: (x₂ − x₁)² = (x₁ − x₂)².",
        "<b>Unknown coordinate</b>: if (x, 3) is 5 units from (2, −1), then (x − 2)² + 16 = 25 ⇒ x − 2 = ±3 ⇒ <b>x = 5 or −1</b>.",
        "<b>Equidistant point on an axis</b>: the point on the x-axis equidistant from (2, −5) and (−2, 9) is (x, 0) with (x − 2)² + 25 = (x + 2)² + 81 ⇒ −8x = 56 ⇒ <b>(−7, 0)</b>.",
        "Distance between (a, b) and (−a, −b) = √[(2a)² + (2b)²] = <b>2√(a² + b²)</b>."
      ],
      cards: [
        { t: "Worked: check", tag: "numerical", b: "<p>(−7, 0) to (2, −5): √(81 + 25) = √106; to (−2, 9): √(25 + 81) = √106 ✓.</p>" }
      ],
      exam: ["Find the distance between two points.", "Find x if a point is a given distance from another."]
    },
    {
      id: "shape", title: "Collinearity and shapes", sub: "Distances decide the figure", icon: "🔷", color: "#12B5A6",
      quick: [
        "<b>Collinear</b> points lie on one line: the two shorter distances add up to the longest. A(1, 1), B(2, 3), C(3, 5): AB = √5, BC = √5, AC = √20 = 2√5 ⇒ AB + BC = AC ⇒ <b>collinear</b>.",
        "<b>Isosceles triangle</b>: two sides equal. <b>Equilateral</b>: all three equal.",
        "<b>Right triangle</b>: the squares of the two smaller sides add to the square of the largest. (0, 0), (4, 0), (0, 3): sides 4, 3, 5 ⇒ 9 + 16 = 25 ⇒ <b>right-angled</b>.",
        "<b>Rhombus</b>: four equal sides. <b>Square</b>: four equal sides <b>and</b> equal diagonals. <b>Rectangle</b>: opposite sides equal and equal diagonals.",
        "(1, 7), (4, 2), (−1, −1), (−4, 4): every side² = 34 and both diagonals² = 68 ⇒ <b>square</b>.",
        "Work with squared distances where possible to avoid surds, then take square roots only at the end."
      ],
      cards: [
        { t: "Shape hook", tag: "hook", b: "<p><b>“Equal sides → rhombus; plus equal diagonals → square.”</b></p>" }
      ],
      exam: ["Show that three points are collinear.", "Identify the type of quadrilateral from its vertices."]
    },
    {
      id: "section", title: "Section formula", sub: "Dividing a segment", icon: "✂️", color: "#FF8A1F",
      quick: [
        "A point P dividing A(x₁, y₁) and B(x₂, y₂) internally in the ratio m₁ : m₂ (AP : PB) is <b>P((m₁x₂ + m₂x₁)/(m₁ + m₂), (m₁y₂ + m₂y₁)/(m₁ + m₂))</b>.",
        "(−1, 7) and (4, −3) in 2 : 3: x = (8 − 3)/5 = 1, y = (−6 + 21)/5 = 3 ⇒ <b>(1, 3)</b>.",
        "<b>Finding the ratio</b>: take it as k : 1 and use one coordinate. (−4, 6) on the segment from (−6, 10) to (3, −8): (3k − 6)/(k + 1) = −4 ⇒ 7k = 2 ⇒ <b>2 : 7</b>; check y = (−8k + 10)/(k + 1) = 6 ✓.",
        "<b>Divided by the x-axis</b>: the dividing point has y = 0. For (1, −5) and (−4, 5): (5k − 5)/(k + 1) = 0 ⇒ k = 1 ⇒ <b>1 : 1</b>, point (−3/2, 0).",
        "<b>Divided by the y-axis</b>: x = 0. For (5, −6) and (−1, −4): (−k + 5)/(k + 1) = 0 ⇒ k = 5 ⇒ <b>5 : 1</b>, point (0, −13/3).",
        "If k comes out negative, the point divides the segment externally (not in our syllabus) — so check the sign."
      ],
      cards: [
        { t: "Cross-multiply hook", tag: "hook", b: "<p><b>“m₁ goes with the far point x₂, m₂ with the near point x₁.”</b></p>" }
      ],
      exam: ["Find the point dividing a segment in a given ratio.", "Find the ratio in which an axis divides a segment."]
    },
    {
      id: "mid", title: "Midpoint and trisection", sub: "Special divisions", icon: "⚖️", color: "#7B4DFF",
      quick: [
        "<b>Midpoint</b> (ratio 1 : 1) = ((x₁ + x₂)/2, (y₁ + y₂)/2). Midpoint of (2, −3) and (−4, 7) = <b>(−1, 2)</b>.",
        "<b>Points of trisection</b> divide a segment into three equal parts, in the ratios 1 : 2 and 2 : 1.",
        "Trisection of (2, −2) and (−7, 4): 1 : 2 gives ((−7 + 4)/3, (4 − 4)/3) = <b>(−1, 0)</b>; 2 : 1 gives ((−14 + 2)/3, (8 − 2)/3) = <b>(−4, 2)</b>.",
        "<b>Parallelogram</b>: diagonals bisect each other, so both diagonals have the same midpoint. For A(1, 2), B(4, y), C(x, 6), D(3, 5): ((1 + x)/2, 4) = (7/2, (5 + y)/2) ⇒ <b>x = 6, y = 3</b>.",
        "If the midpoint and one end are known, the other end = 2 × midpoint − known end. Midpoint (3, 4), end (1, 2) ⇒ other end <b>(5, 6)</b>.",
        "Dividing into four equal parts: use the midpoint, then the midpoints of each half (ratios 1 : 3, 1 : 1, 3 : 1)."
      ],
      cards: [
        { t: "Worked: other end", tag: "numerical", b: "<p>M(−2, 5) is the midpoint of A(4, 1) and B ⇒ B = (2(−2) − 4, 2(5) − 1) = <b>(−8, 9)</b>.</p>" }
      ],
      exam: ["Find the points of trisection of a segment.", "Find a missing vertex of a parallelogram."]
    }
  ],
  flashcards: [
    { k: "Formula", c: "dist", q: "Distance formula?", a: "√[(x₂ − x₁)² + (y₂ − y₁)²]." },
    { k: "Distance", c: "dist", q: "Distance from origin to (x, y)?", a: "√(x² + y²)." },
    { k: "Distance", c: "dist", q: "Distance between (2, 3) and (5, 7)?", a: "5." },
    { k: "Unknown", c: "unknown", q: "(x, 3) is 5 from (2, −1). x = ?", a: "5 or −1." },
    { k: "Unknown", c: "unknown", q: "Point on x-axis equidistant from (2, −5) and (−2, 9)?", a: "(−7, 0)." },
    { k: "Shape", c: "shape", q: "Test for collinearity using distances?", a: "Sum of two shorter = longest." },
    { k: "Shape", c: "shape", q: "Four equal sides and equal diagonals?", a: "Square." },
    { k: "Shape", c: "shape", q: "Four equal sides, unequal diagonals?", a: "Rhombus." },
    { k: "Shape", c: "shape", q: "Are (1, 1), (2, 3), (3, 5) collinear?", a: "Yes." },
    { k: "Section", c: "section", q: "Section formula x-coordinate?", a: "(m₁x₂ + m₂x₁)/(m₁ + m₂)." },
    { k: "Section", c: "section", q: "Point dividing (−1, 7), (4, −3) in 2 : 3?", a: "(1, 3)." },
    { k: "Ratio", c: "ratio", q: "Ratio method for an unknown ratio?", a: "Take k : 1 and solve for k." },
    { k: "Ratio", c: "ratio", q: "When the x-axis divides a segment, the point has…?", a: "y = 0." },
    { k: "Ratio", c: "ratio", q: "Ratio in which y-axis divides (5, −6), (−1, −4)?", a: "5 : 1." },
    { k: "Mid", c: "mid", q: "Midpoint formula?", a: "((x₁ + x₂)/2, (y₁ + y₂)/2)." },
    { k: "Mid", c: "mid", q: "Trisection ratios?", a: "1 : 2 and 2 : 1." },
    { k: "Mid", c: "mid", q: "Property used to find a parallelogram's fourth vertex?", a: "Diagonals bisect each other." },
    { k: "Mid", c: "mid", q: "Midpoint of (2, −3) and (−4, 7)?", a: "(−1, 2)." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Town map",
      text: "<p>On a town grid (1 unit = 1 km), the school is at S(2, 3) and the library at L(5, 7).</p>",
      qs: [
        { q: "How far is the library from the school?", m: 2, type: "Distance", c: "dist", hint: "3–4–5.", points: [{ p: "√(3² + 4²)", m: 1, k: ["9 + 16", "25"] }, { p: "= 5 km", m: 1, k: ["5"] }], structure: ["Formula, answer."], model: "<p>SL = √[(5 − 2)² + (7 − 3)²] = √(9 + 16) = √25 = <b>5 km</b>.</p>" },
        { q: "Where should a bus stop be placed exactly halfway?", m: 1, type: "Midpoint", c: "mid", hint: "Average.", points: [{ p: "(3.5, 5)", m: 1, k: ["(3.5, 5)", "(7/2, 5)"] }], structure: ["One line."], model: "<p>Midpoint = ((2 + 5)/2, (3 + 7)/2) = <b>(3.5, 5)</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Three trees in a row",
      text: "<p>A gardener plants trees at A(1, 1), B(2, 3) and C(3, 5) and wants to know whether they are in a straight line.</p>",
      qs: [
        { q: "Find AB, BC and AC.", m: 2, type: "Distance", c: "dist", hint: "√5.", points: [{ p: "AB = √5, BC = √5", m: 1, k: ["√5"] }, { p: "AC = √20 = 2√5", m: 1, k: ["2√5", "√20"] }], structure: ["Three distances."], model: "<p>AB = √(1 + 4) = <b>√5</b>; BC = √(1 + 4) = <b>√5</b>; AC = √(4 + 16) = √20 = <b>2√5</b>.</p>" },
        { q: "Are they collinear?", m: 1, type: "Collinear", c: "shape", hint: "Sum.", points: [{ p: "AB + BC = AC ⇒ collinear", m: 1, k: ["collinear", "ab + bc = ac"] }], structure: ["One line."], model: "<p>AB + BC = √5 + √5 = 2√5 = AC ⇒ <b>collinear</b> (B is also the midpoint of AC).</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "A water tank between villages",
      text: "<p>Villages P(2, −5) and Q(−2, 9) want a water tank on the road along the x-axis, equally far from both.</p>",
      qs: [
        { q: "Find the position of the tank.", m: 2, type: "Equidistant", c: "unknown", hint: "(x, 0).", points: [{ p: "(x − 2)² + 25 = (x + 2)² + 81", m: 1, k: ["(x − 2)²", "(x + 2)²"] }, { p: "−8x = 56 ⇒ (−7, 0)", m: 1, k: ["−7", "-7"] }], structure: ["Equation, point."], model: "<p>Let the tank be T(x, 0). TP² = TQ²: (x − 2)² + 25 = (x + 2)² + 81 ⇒ −4x + 29 = 4x + 85 ⇒ −8x = 56 ⇒ x = −7. Tank at <b>(−7, 0)</b>.</p>" },
        { q: "Verify the two distances are equal.", m: 2, type: "Check", c: "dist", hint: "√106.", points: [{ p: "TP = √(81 + 25) = √106", m: 1, k: ["√106"] }, { p: "TQ = √(25 + 81) = √106 ✓", m: 1, k: ["√106"] }], structure: ["Two distances."], model: "<p>TP = √[(2 + 7)² + (−5)²] = √(81 + 25) = <b>√106</b>; TQ = √[(−2 + 7)² + 9²] = √(25 + 81) = <b>√106</b> ✓.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "A pipeline crossing an axis",
      text: "<p>A straight pipeline runs from A(5, −6) to B(−1, −4) and crosses the y-axis.</p>",
      qs: [
        { q: "Find the ratio in which the y-axis divides AB.", m: 2, type: "Ratio", c: "ratio", hint: "x = 0.", points: [{ p: "(−k + 5)/(k + 1) = 0", m: 1, k: ["−k + 5", "-k + 5"] }, { p: "k = 5 ⇒ 5 : 1", m: 1, k: ["5 : 1", "5:1"] }], structure: ["Equation, ratio."], model: "<p>Let the ratio be k : 1. x-coordinate: (k(−1) + 5)/(k + 1) = 0 ⇒ k = 5 ⇒ <b>5 : 1</b>.</p>" },
        { q: "Find the crossing point.", m: 2, type: "Section", c: "section", hint: "y with k = 5.", points: [{ p: "y = (5(−4) + (−6))/6", m: 1, k: ["−26/6", "-26/6"] }, { p: "(0, −13/3)", m: 1, k: ["−13/3", "-13/3"] }], structure: ["y, point."], model: "<p>y = (5 × (−4) + 1 × (−6))/(5 + 1) = −26/6 = −13/3. Crossing point: <b>(0, −13/3)</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "A parallelogram park",
      text: "<p>A park is shaped like a parallelogram ABCD with A(1, 2), B(4, y), C(x, 6) and D(3, 5), taken in order.</p>",
      qs: [
        { q: "Find x and y.", m: 2, type: "Parallelogram", c: "mid", hint: "Diagonals bisect.", points: [{ p: "Mid AC = Mid BD: ((1 + x)/2, 4) = (7/2, (5 + y)/2)", m: 1, k: ["(1 + x)/2", "7/2"] }, { p: "x = 6, y = 3", m: 1, k: ["x = 6", "y = 3"] }], structure: ["Equate, solve."], model: "<p>The diagonals of a parallelogram bisect each other. Mid AC = ((1 + x)/2, (2 + 6)/2) and Mid BD = ((4 + 3)/2, (y + 5)/2). So 1 + x = 7 ⇒ <b>x = 6</b> and 8 = y + 5 ⇒ <b>y = 3</b>.</p>" },
        { q: "Check that opposite sides are equal.", m: 2, type: "Check", c: "shape", hint: "AB, CD; BC, DA.", points: [{ p: "AB = √(9 + 1) = √10 = CD", m: 1, k: ["√10"] }, { p: "BC = √(4 + 9) = √13 = DA", m: 1, k: ["√13"] }], structure: ["Two pairs."], model: "<p>With B(4, 3), C(6, 6): AB = √(9 + 1) = <b>√10</b>, CD = √(9 + 1) = √10; BC = √(4 + 9) = <b>√13</b>, DA = √(4 + 9) = √13 ✓.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "dist", q: "The distance of (−6, 8) from the origin is:", o: ["10", "14", "2", "√28"], a: 0, hint: "√(36 + 64).", why: "<b>10</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "mid", q: "The midpoint of (4, −2) and (−2, 6) is:", o: ["(1, 2)", "(3, 4)", "(2, 1)", "(1, 4)"], a: 0, hint: "Average.", why: "<b>(1, 2)</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "dist", q: "The distance between (0, 3) and (4, 0) is:", o: ["5", "7", "1", "25"], a: 0, hint: "3–4–5.", why: "<b>5</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "section", q: "The point dividing (−1, 7) and (4, −3) in the ratio 2 : 3 is:", o: ["(1, 3)", "(2, 1)", "(3, 1)", "(1.5, 2)"], a: 0, hint: "Section formula.", why: "<b>(1, 3)</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "ratio", q: "The x-axis divides the join of (1, −5) and (−4, 5) in the ratio:", o: ["1 : 1", "1 : 2", "2 : 1", "5 : 4"], a: 0, hint: "y = 0.", why: "<b>1 : 1</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "shape", q: "Points (0, 0), (4, 0) and (0, 3) form a:", o: ["Right triangle", "Equilateral triangle", "Straight line", "Square"], a: 0, hint: "3² + 4² = 5².", why: "<b>Right triangle</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "unknown", q: "If (x, 3) is at distance 5 from (2, −1), the values of x are:", o: ["5 and −1", "3 and 1", "−5 and 1", "4 and 0"], a: 0, hint: "(x − 2)² = 9.", why: "<b>5, −1</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "ratio", q: "The point (−4, 6) divides the join of (−6, 10) and (3, −8) in the ratio:", o: ["2 : 7", "7 : 2", "1 : 3", "2 : 5"], a: 0, hint: "7k = 2.", why: "<b>2 : 7</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "shape", q: "A(1, 1), B(2, 3), C(3, 5) are collinear.", r: "AB + BC = AC for these points.", a: 0, hint: "√5 + √5.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "mid", q: "The fourth vertex of a parallelogram can be found from the other three.", r: "The diagonals of a parallelogram bisect each other.", a: 0, hint: "Same midpoint.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "shape", q: "Any quadrilateral with four equal sides is a square.", r: "A square has four equal sides and equal diagonals.", a: 3, hint: "Rhombus.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "ratio", q: "Every point on the y-axis has x-coordinate 0.", a: true, hint: "(0, y).", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "mid", q: "The midpoint divides a segment in the ratio 1 : 2.", a: false, hint: "1 : 1.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "dist", q: "The distance between (a, b) and (−a, −b) is 2√(a² + b²).", a: true, hint: "(2a)² + (2b)².", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "dist", q: "Match the pair of points with the distance between them.", pairs: [["(2, 3), (5, 7)", "5"], ["(0, 0), (−6, 8)", "10"], ["(1, 1), (2, 3)", "√5"], ["(0, 0), (5, 12)", "13"]], hint: "Pythagoras.", why: "Standard results." },
    { id: "q16", t: "match", d: "M", m: 4, c: "mid", q: "Match the task with its answer.", pairs: [["Midpoint of (2, −3), (−4, 7)", "(−1, 2)"], ["Trisection (1 : 2) of (2, −2), (−7, 4)", "(−1, 0)"], ["Trisection (2 : 1) of (2, −2), (−7, 4)", "(−4, 2)"], ["Other end if midpoint (3, 4), end (1, 2)", "(5, 6)"]], hint: "Average / section.", why: "Standard results." },
    { id: "q17", t: "match", d: "M", m: 4, c: "shape", q: "Match the property with the figure.", pairs: [["Four equal sides, equal diagonals", "Square"], ["Four equal sides, unequal diagonals", "Rhombus"], ["Opposite sides equal, equal diagonals", "Rectangle"], ["Two equal sides only", "Isosceles triangle"]], hint: "Shapes.", why: "Standard properties." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "dist", q: "The distance of (3, 4) from the origin is ______.", acc: ["5"], hint: "3–4–5.", why: "<b>5</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "mid", q: "If (3, 4) is the midpoint of (1, 2) and (x, 6), then x = ______.", acc: ["5"], hint: "(1 + x)/2 = 3.", why: "<b>5</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "ratio", q: "The y-axis divides the join of (5, −6) and (−1, −4) in the ratio ______ : 1.", acc: ["5"], hint: "x = 0.", why: "<b>5</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "unknown", q: "The point on the x-axis equidistant from (2, −5) and (−2, 9) has x = ______.", acc: ["−7", "-7"], hint: "−8x = 56.", why: "<b>−7</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "section", q: "Name the formula used to find the point dividing a segment in a given ratio.", acc: ["section formula", "section"], hint: "Section.", why: "<b>Section formula</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "mid", q: "In what ratios do the points of trisection divide a segment?", acc: ["1 : 2 and 2 : 1", "1:2 and 2:1", "1 : 2, 2 : 1", "1:2, 2:1"], hint: "Thirds.", why: "<b>1 : 2 and 2 : 1</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "mid", q: "Find the points of trisection of the segment joining (2, −2) and (−7, 4).", hint: "1 : 2 and 2 : 1.", why: "", points: [{ p: "P in 1 : 2: ((−7 + 4)/3, (4 − 4)/3)", m: 1, k: ["1 : 2", "1:2"] }, { p: "P = (−1, 0)", m: 1, k: ["(−1, 0)", "(-1, 0)"] }, { p: "Q in 2 : 1 = (−4, 2)", m: 1, k: ["(−4, 2)", "(-4, 2)"] }], model: "<p>P divides AB in <b>1 : 2</b>: P = ((1(−7) + 2(2))/3, (1(4) + 2(−2))/3) = <b>(−1, 0)</b>.</p><p>Q divides AB in <b>2 : 1</b>: Q = ((2(−7) + 1(2))/3, (2(4) + 1(−2))/3) = <b>(−4, 2)</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "ratio", q: "Find the ratio in which (−4, 6) divides the join of A(−6, 10) and B(3, −8), and verify with the y-coordinate.", hint: "k : 1.", why: "", points: [{ p: "(3k − 6)/(k + 1) = −4", m: 1, k: ["3k − 6", "3k - 6"] }, { p: "7k = 2 ⇒ 2 : 7", m: 1, k: ["2 : 7", "2:7"] }, { p: "y = (−8k + 10)/(k + 1) = 6 ✓", m: 1, k: ["6"] }], model: "<p>Let the ratio be k : 1. x: (3k − 6)/(k + 1) = −4 ⇒ 3k − 6 = −4k − 4 ⇒ 7k = 2 ⇒ k = 2/7 ⇒ <b>2 : 7</b>.</p><p>Check y: (−8(2/7) + 10)/(2/7 + 1) = (54/7)/(9/7) = <b>6</b> ✓.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "shape", q: "Show that (1, 7), (4, 2), (−1, −1) and (−4, 4) are the vertices of a square.", hint: "Sides and diagonals.", why: "", points: [{ p: "AB² = 9 + 25 = 34, BC² = 25 + 9 = 34", m: 1, k: ["34"] }, { p: "CD² = 34, DA² = 34", m: 1, k: ["34"] }, { p: "AC² = 4 + 64 = 68, BD² = 64 + 4 = 68", m: 1, k: ["68"] }, { p: "Equal sides and equal diagonals ⇒ square", m: 1, k: ["square"] }], model: "<p>AB² = 3² + (−5)² = 34; BC² = (−5)² + (−3)² = 34; CD² = (−3)² + 5² = 34; DA² = 5² + 3² = 34. All four sides are equal.</p><p>Diagonals: AC² = (−2)² + (−8)² = 68; BD² = (−8)² + 2² = 68, so AC = BD. Four equal sides and equal diagonals ⇒ <b>ABCD is a square</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "mid", q: "A(1, 2), B(4, y), C(x, 6) and D(3, 5) are the vertices of a parallelogram taken in order. Find x and y, and check that AB = CD.", hint: "Diagonals bisect.", why: "", points: [{ p: "Mid AC = ((1 + x)/2, 4)", m: 1, k: ["(1 + x)/2"] }, { p: "Mid BD = (7/2, (y + 5)/2)", m: 1, k: ["7/2"] }, { p: "x = 6, y = 3", m: 1, k: ["x = 6", "y = 3"] }, { p: "AB = √10 = CD", m: 1, k: ["√10"] }], model: "<p>Diagonals of a parallelogram bisect each other: Mid AC = ((1 + x)/2, 4), Mid BD = (7/2, (y + 5)/2).</p><p>So (1 + x)/2 = 7/2 ⇒ <b>x = 6</b>; 4 = (y + 5)/2 ⇒ <b>y = 3</b>. Check: AB = √(3² + 1²) = √10, CD = √((6 − 3)² + (6 − 5)²) = √10 ✓.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "section", q: "(a) State the section formula. (b) Find the ratio in which the x-axis divides the join of A(3, −4) and B(−6, 8), and the point of division. (c) Find the distance of this point from A and from B and verify the ratio.", hint: "y = 0.", why: "", points: [{ p: "(a) ((m₁x₂ + m₂x₁)/(m₁ + m₂), (m₁y₂ + m₂y₁)/(m₁ + m₂))", m: 1, k: ["m₁x₂", "m1x2"] }, { p: "(b) (8k − 4)/(k + 1) = 0 ⇒ k = 1/2 ⇒ 1 : 2", m: 1, k: ["1 : 2", "1:2"] }, { p: "(b) x = (−6/2 + 3)/(3/2) = 0 ⇒ point (0, 0)", m: 1, k: ["(0, 0)"] }, { p: "(c) PA = √(9 + 16) = 5", m: 1, k: ["5"] }, { p: "(c) PB = √(36 + 64) = 10", m: 1, k: ["10"] }, { p: "(c) PA : PB = 5 : 10 = 1 : 2 ✓", m: 1, k: ["1 : 2", "1:2"] }], model: "<p>(a) The point dividing (x₁, y₁) and (x₂, y₂) internally in the ratio m₁ : m₂ is <b>((m₁x₂ + m₂x₁)/(m₁ + m₂), (m₁y₂ + m₂y₁)/(m₁ + m₂))</b>.</p><p>(b) Let the ratio be k : 1. On the x-axis y = 0: (8k − 4)/(k + 1) = 0 ⇒ k = 1/2 ⇒ <b>1 : 2</b>. x = (1(−6) + 2(3))/3 = 0, so the point is <b>(0, 0)</b>, the origin.</p><p>(c) PA = √(3² + 4²) = <b>5</b>; PB = √(6² + 8²) = <b>10</b>. PA : PB = 5 : 10 = <b>1 : 2</b> ✓.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "dist", q: "On a city grid (1 unit = 1 km), a drone flies straight from (1, 2) to (7, 10). It travels:", o: ["10 km", "14 km", "8 km", "6 km"], a: 0, hint: "6–8–10.", why: "<b>10 km</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "section", q: "A rope from post A(0, 0) to post B(9, 6) is to be marked at one-third of the way from A. The mark is at:", o: ["(3, 2)", "(6, 4)", "(4.5, 3)", "(3, 3)"], a: 0, hint: "1 : 2.", why: "<b>(3, 2)</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "dist", passage: "In a sports ground plan, the flag is at F(0, 0) and the goal post at G(6, 8) (units in metres).", q: "The distance FG is:", o: ["10 m", "14 m", "100 m", "48 m"], a: 0, hint: "√(36 + 64).", why: "<b>10 m</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "mid", passage: "Same plan.", q: "A cone is placed at the midpoint of FG at:", o: ["(3, 4)", "(6, 4)", "(4, 3)", "(3, 8)"], a: 0, hint: "Average.", why: "<b>(3, 4)</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "section", passage: "Same plan.", q: "A marker dividing FG in the ratio 3 : 1 is at:", o: ["(4.5, 6)", "(1.5, 2)", "(4, 6)", "(4.5, 2)"], a: 0, hint: "(3 × 6)/4, (3 × 8)/4.", why: "<b>(4.5, 6)</b>." }
  ],
  find: {
    mcq: [
      { s: "√[(x₂ − x₁)² + (y₂ − y₁)²].", o: ["Distance formula", "Section formula", "Midpoint formula", "Ratio method"], a: 0, c: "dist", d: "E", why: "<b>Distance</b>." },
      { s: "Pythagoras on the coordinate plane.", o: ["Basis of the distance formula", "Section formula", "Trisection", "Midpoint"], a: 0, c: "dist", d: "M", why: "<b>Distance</b>." },
      { s: "(x − 2)² + 16 = 25 gives two answers.", o: ["Finding an unknown coordinate", "Midpoint", "Ratio by axis", "Square test"], a: 0, c: "unknown", d: "E", why: "<b>Unknown point</b>." },
      { s: "Point on x-axis at equal distance from two villages.", o: ["Equidistant point (x, 0)", "Midpoint", "Section in 2 : 1", "Collinearity"], a: 0, c: "unknown", d: "M", why: "<b>Equidistant</b>." },
      { s: "Two shorter distances add to the longest.", o: ["Collinear points", "Square", "Midpoint", "Section"], a: 0, c: "shape", d: "C", why: "<b>Collinear</b>." },
      { s: "Equal sides and equal diagonals.", o: ["Square", "Rhombus", "Collinear", "Trisection"], a: 0, c: "shape", d: "C", why: "<b>Square</b>." },
      { s: "3² + 4² = 5² for the sides.", o: ["Right triangle", "Equilateral triangle", "Collinear", "Rhombus"], a: 0, c: "shape", d: "M", why: "<b>Right triangle</b>." },
      { s: "(m₁x₂ + m₂x₁)/(m₁ + m₂).", o: ["Section formula", "Distance formula", "Equidistant point", "Collinearity"], a: 0, c: "section", d: "E", why: "<b>Section</b>." },
      { s: "Point dividing a rope in 2 : 3.", o: ["Section formula use", "Distance", "Square test", "Midpoint"], a: 0, c: "section", d: "M", why: "<b>Section</b>." },
      { s: "Take the ratio as k : 1.", o: ["Finding the ratio of division", "Midpoint", "Distance", "Square"], a: 0, c: "ratio", d: "E", why: "<b>Ratio</b>." },
      { s: "Put y = 0 to find where the x-axis cuts.", o: ["Ratio in which x-axis divides", "Midpoint", "Distance", "Rhombus"], a: 0, c: "ratio", d: "M", why: "<b>Axis ratio</b>." },
      { s: "Average of the coordinates.", o: ["Midpoint", "Section in 2 : 1", "Distance", "Ratio k : 1"], a: 0, c: "mid", d: "E", why: "<b>Midpoint</b>." },
      { s: "Ratios 1 : 2 and 2 : 1.", o: ["Points of trisection", "Midpoint", "Distance", "Collinear"], a: 0, c: "mid", d: "M", why: "<b>Trisection</b>." },
      { s: "Diagonals share a midpoint.", o: ["Fourth vertex of a parallelogram", "Collinearity", "Distance", "Ratio by axis"], a: 0, c: "mid", d: "C", why: "<b>Parallelogram</b>." },
      { s: "Other end = 2 × midpoint − known end.", o: ["Finding an endpoint from a midpoint", "Trisection", "Ratio", "Distance"], a: 0, c: "mid", d: "M", why: "<b>Endpoint</b>." },
      { s: "Distance from (0, 0).", o: ["√(x² + y²)", "Midpoint", "Section", "Ratio"], a: 0, c: "dist", d: "E", why: "<b>From origin</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["√[(Δx)² + (Δy)²].", "Distance formula", "dist"], ["(x, 3) is 5 from (2, −1).", "Finding an unknown point from distances", "unknown"], ["AB + BC = AC.", "Collinearity and shapes using distances", "shape"], ["m₁ : m₂ division.", "Section formula", "section"], ["k : 1 method.", "Finding the ratio of division", "ratio"], ["Trisection points.", "Midpoint, trisection and parallelograms", "mid"]] }
    ],
    wrong: [
      { stmts: ["Distance from origin to (3, 4) is 5.", "Distance is unchanged if points are swapped.", "Distance between (2, 3) and (5, 7) is 7.", "Distance formula uses Pythagoras."], a: 2, c: "dist", why: "It is <b>5</b>." },
      { stmts: ["Midpoint divides in 1 : 1.", "Trisection uses 1 : 2 and 2 : 1.", "On the x-axis, x = 0.", "On the y-axis, x = 0."], a: 2, c: "ratio", why: "On the x-axis, <b>y = 0</b>." },
      { stmts: ["A square has equal diagonals.", "A rhombus has four equal sides.", "Four equal sides always mean a square.", "A rectangle has equal diagonals."], a: 2, c: "shape", why: "It may be a <b>rhombus</b>." }
    ],
    para: [
      { target: "Midpoint, trisection and parallelograms", c: "mid", sents: ["A carpenter had a 9-unit plank on a grid.", "He marked the two points that split it into three equal parts.", "His saw was sharp.", "It was Tuesday."], a: 1, why: "<b>Trisection</b>." },
      { target: "Finding the ratio of division", c: "ratio", sents: ["A river runs along the y-axis on a map.", "Engineers found the ratio in which it cuts the road between two towns by setting x = 0.", "The map was old.", "The office was busy."], a: 1, why: "<b>Ratio by axis</b>." },
      { target: "Collinearity and shapes using distances", c: "shape", sents: ["A student plotted four points on graph paper.", "She showed all four sides and both diagonals were equal, so it was a square.", "Her pencil broke.", "The class laughed."], a: 1, why: "<b>Shapes</b>." }
    ],
    explain: [
      { s: "Order of points does not affect distance.", o: ["Squares remove signs", "Points are always positive", "Distance is negative", "Midpoint is used"], a: 0, c: "dist", why: "<b>Squares</b>." },
      { s: "A point on the x-axis is written (x, 0).", o: ["Its distance above the axis is 0", "x is always 0", "It is the origin", "It is on the y-axis"], a: 0, c: "unknown", why: "<b>y = 0</b>." },
      { s: "We check diagonals to tell a square from a rhombus.", o: ["Only a square has equal diagonals", "Rhombus has unequal sides", "Squares have 3 sides", "Diagonals are always equal"], a: 0, c: "shape", why: "<b>Equal diagonals</b>." },
      { s: "We take the ratio as k : 1.", o: ["It leaves one unknown to solve", "It is always 1 : 1", "Ratios must be integers", "It avoids the formula"], a: 0, c: "ratio", why: "<b>One unknown</b>." }
    ]
  }
});
