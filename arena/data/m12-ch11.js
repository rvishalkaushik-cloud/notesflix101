/* Revision Arena · Class XII Mathematics · Chapter 11 · Three Dimensional Geometry (rationalised: lines only; no planes, no coplanarity). Original examples; every distance recomputed. */
NFArena.register({
  id: "m12-ch11", cls: "XII", subject: "Mathematics", unit: "Chapter", num: "11",
  title: "Three Dimensional Geometry",
  tagline: "Direction cosines and ratios, vector and Cartesian equations of a line, angle between lines, and the shortest distance between lines.",
  notesLink: "../#m12-ch11",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Maths hard: about 4 pages. Direction cosines, line equations, angle between lines and the shortest-distance formula, solved questions (incl. a 5-mark one), MCQs and practice. Free to view, print and download as PDF.", url:"print/m12-ch11-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: shortest distance, foot of perpendicular, image of a point, perpendicular lines, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/m12-ch11-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    dc: { n: "Direction cosines", s: "direction" },
    dr: { n: "Direction ratios", s: "direction" },
    veq: { n: "Vector equation of a line", s: "line" },
    ceq: { n: "Cartesian equation of a line", s: "line" },
    angle: { n: "Angle between two lines", s: "angle" },
    perp: { n: "Perpendicular and parallel lines", s: "angle" },
    skew: { n: "Shortest distance between skew lines", s: "distance" },
    par: { n: "Distance between parallel lines", s: "distance" }
  },
  overview: {
    text: "A line in space is fixed by a <b>point</b> and a <b>direction</b>. Its direction is given by <b>direction cosines</b> l, m, n (with l² + m² + n² = 1) or by any proportional <b>direction ratios</b> a, b, c. We write lines in <b>vector</b> form r = a + λb and <b>Cartesian</b> form (x − x₁)/a = (y − y₁)/b = (z − z₁)/c, find the <b>angle</b> between two lines, and the <b>shortest distance</b> between lines that do not meet.",
    points: [
      "DCs from DRs: divide each by √(a² + b² + c²).",
      "Angle: cos θ = |b₁·b₂|/(|b₁||b₂|).",
      "Skew lines: d = |(b₁ × b₂)·(a₂ − a₁)|/|b₁ × b₂|.",
      "Parallel lines: d = |b × (a₂ − a₁)|/|b|."
    ],
    map: {
      center: "Lines in space",
      branches: [
        { t: "Direction", c: ["l, m, n", "l² + m² + n² = 1", "DRs a, b, c"] },
        { t: "Equations", c: ["r = a + λb", "Two-point form", "Cartesian ↔ vector"] },
        { t: "Angle", c: ["cos θ formula", "⊥: a₁a₂ + b₁b₂ + c₁c₂ = 0", "∥: proportional DRs"] },
        { t: "Distance", c: ["Skew lines", "Parallel lines", "Intersecting ⇒ 0"] }
      ]
    }
  },
  sections: [
    {
      id: "direction", title: "Direction cosines and ratios", sub: "Describing a direction", icon: "🧭", color: "#2F6BFF",
      quick: [
        "If a line makes angles α, β, γ with the x-, y-, z-axes, its <b>direction cosines</b> are l = cos α, m = cos β, n = cos γ, and <b>l² + m² + n² = 1</b>.",
        "<b>Direction ratios</b> a, b, c are any numbers proportional to l, m, n.",
        "From DRs: l = ±a/√(a² + b² + c²), and similarly m, n. DRs 2, −1, −2 ⇒ DCs 2/3, −1/3, −2/3.",
        "Line through P(x₁, y₁, z₁) and Q(x₂, y₂, z₂): DRs x₂ − x₁, y₂ − y₁, z₂ − z₁.",
        "Through (1, 2, 3) and (3, 5, 9): DRs 2, 3, 6; length √49 = 7; DCs 2/7, 3/7, 6/7.",
        "Equal angles with all axes: l = m = n = ±1/√3. The x-axis has DCs 1, 0, 0."
      ],
      cards: [
        { t: "Worked: check DCs", tag: "numerical", b: "<p>(2/7)² + (3/7)² + (6/7)² = (4 + 9 + 36)/49 = 1 ✓.</p>" },
        { t: "DC vs DR", tag: "hook", b: "<p><b>“Cosines are unit; ratios are any multiple.”</b></p>" }
      ],
      exam: ["Show √(a² + b² + c²).", "State ± for DCs when no direction is fixed."]
    },
    {
      id: "line", title: "Equation of a line", sub: "Vector and Cartesian forms", icon: "📏", color: "#12B5A6",
      quick: [
        "Through point a, parallel to b: <b>r = a + λb</b> (λ any real number).",
        "Cartesian: <b>(x − x₁)/a = (y − y₁)/b = (z − z₁)/c</b>, with a, b, c the DRs.",
        "Through (1, 2, 3) parallel to 3î + 2ĵ − 2k̂: r = î + 2ĵ + 3k̂ + λ(3î + 2ĵ − 2k̂); (x − 1)/3 = (y − 2)/2 = (z − 3)/(−2).",
        "Through two points a, b: <b>r = a + λ(b − a)</b>; Cartesian (x − x₁)/(x₂ − x₁) = …",
        "Cartesian → vector: (x − 5)/3 = (y + 4)/7 = (z − 6)/2 ⇒ point (5, −4, 6), DRs 3, 7, 2 ⇒ r = 5î − 4ĵ + 6k̂ + λ(3î + 7ĵ + 2k̂).",
        "Make the coefficient of x, y, z equal to 1 before reading DRs: (2x − 1)/4 = (y + 1)/3 = z/2 becomes (x − ½)/2 = (y + 1)/3 = z/2."
      ],
      cards: [
        { t: "Worked: general point", tag: "numerical", b: "<p>On (x − 1)/2 = (y − 2)/3 = (z − 3)/6 = λ, a general point is (2λ + 1, 3λ + 2, 6λ + 3).</p>" }
      ],
      exam: ["Read the point with the opposite sign: x + 4 means x₁ = −4.", "Name the point and direction before writing the equation."]
    },
    {
      id: "angle", title: "Angle between two lines", sub: "Using the directions only", icon: "∠", color: "#FF8A1F",
      quick: [
        "<b>cos θ = |a₁a₂ + b₁b₂ + c₁c₂| / (√(a₁² + b₁² + c₁²) √(a₂² + b₂² + c₂²))</b>.",
        "With DCs: cos θ = |l₁l₂ + m₁m₂ + n₁n₂|.",
        "DRs 1, 1, 0 and 0, 1, 1: cos θ = 1/(√2 √2) = 1/2 ⇒ θ = 60°.",
        "DRs 1, 2, 2 and 2, −1, 2: cos θ = 4/9.",
        "<b>Perpendicular</b>: a₁a₂ + b₁b₂ + c₁c₂ = 0. (k, 2, 3) ⊥ (2, −1, 2) ⇒ 2k − 2 + 6 = 0 ⇒ k = −2.",
        "<b>Parallel</b>: a₁/a₂ = b₁/b₂ = c₁/c₂."
      ],
      cards: [
        { t: "Angle hook", tag: "hook", b: "<p><b>“The angle ignores the points.”</b> Only the direction vectors matter.</p>" }
      ],
      exam: ["Take the modulus so θ is acute.", "Write the final angle as cos⁻¹(…)."]
    },
    {
      id: "distance", title: "Shortest distance between lines", sub: "Skew and parallel lines", icon: "↕️", color: "#7B4DFF",
      quick: [
        "<b>Skew lines</b>: neither parallel nor intersecting (they lie in different planes).",
        "For r = a₁ + λb₁ and r = a₂ + μb₂: <b>d = |(b₁ × b₂)·(a₂ − a₁)| / |b₁ × b₂|</b>.",
        "If d = 0, the lines <b>intersect</b>.",
        "For parallel lines r = a₁ + λb and r = a₂ + μb: <b>d = |b × (a₂ − a₁)| / |b|</b>.",
        "Simple check: the x-axis (r = λî) and the line r = 3k̂ + μĵ are 3 units apart (b₁ × b₂ = k̂).",
        "In Cartesian form, read a₁, b₁, a₂, b₂ from each equation first."
      ],
      cards: [
        { t: "Worked: skew lines", tag: "numerical", b: "<p>r = î + 2ĵ + 3k̂ + λ(î − ĵ + k̂), r = 2î − ĵ − k̂ + μ(2î + ĵ + 2k̂). b₁ × b₂ = −3î + 3k̂, |…| = 3√2. a₂ − a₁ = î − 3ĵ − 4k̂. (b₁ × b₂)·(a₂ − a₁) = −3 − 12 = −15. <b>d = 15/(3√2) = 5/√2</b>.</p>" },
        { t: "Worked: parallel lines", tag: "numerical", b: "<p>r = λ(2î + ĵ + 2k̂), r = 3î + 3ĵ + μ(2î + ĵ + 2k̂). b × (a₂ − a₁) = −6î + 6ĵ + 3k̂, |…| = 9, |b| = 3 ⇒ <b>d = 3</b>.</p>" }
      ],
      exam: ["Write b₁ × b₂ as a determinant.", "Take the modulus of the numerator."]
    }
  ],
  flashcards: [
    { k: "Rule", c: "dc", q: "l² + m² + n² = ?", a: "1." },
    { k: "Example", c: "dc", q: "DCs of the x-axis?", a: "1, 0, 0." },
    { k: "Example", c: "dc", q: "DCs of a line equally inclined to the axes?", a: "±1/√3, ±1/√3, ±1/√3." },
    { k: "Method", c: "dr", q: "DCs from DRs a, b, c?", a: "Divide each by √(a² + b² + c²)." },
    { k: "Example", c: "dr", q: "DCs for DRs 2, −1, −2?", a: "2/3, −1/3, −2/3." },
    { k: "Method", c: "dr", q: "DRs of the line through P and Q?", a: "x₂ − x₁, y₂ − y₁, z₂ − z₁." },
    { k: "Formula", c: "veq", q: "Vector equation through a, parallel to b?", a: "r = a + λb." },
    { k: "Formula", c: "veq", q: "Vector equation through a and b?", a: "r = a + λ(b − a)." },
    { k: "Formula", c: "ceq", q: "Cartesian equation through (x₁, y₁, z₁) with DRs a, b, c?", a: "(x − x₁)/a = (y − y₁)/b = (z − z₁)/c." },
    { k: "Reading", c: "ceq", q: "Point on (x + 4)/3 = (y − 1)/2 = z/5?", a: "(−4, 1, 0)." },
    { k: "Formula", c: "angle", q: "cos θ between lines with DCs?", a: "|l₁l₂ + m₁m₂ + n₁n₂|." },
    { k: "Example", c: "angle", q: "Angle between DRs 1, 1, 0 and 0, 1, 1?", a: "60°." },
    { k: "Test", c: "perp", q: "Condition for perpendicular lines?", a: "a₁a₂ + b₁b₂ + c₁c₂ = 0." },
    { k: "Test", c: "perp", q: "Condition for parallel lines?", a: "a₁/a₂ = b₁/b₂ = c₁/c₂." },
    { k: "Definition", c: "skew", q: "Skew lines?", a: "Neither parallel nor intersecting." },
    { k: "Formula", c: "skew", q: "SD between skew lines?", a: "|(b₁ × b₂)·(a₂ − a₁)|/|b₁ × b₂|." },
    { k: "Rule", c: "skew", q: "SD = 0 means…", a: "The lines intersect." },
    { k: "Formula", c: "par", q: "Distance between parallel lines?", a: "|b × (a₂ − a₁)|/|b|." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A zip line",
      text: "<p>A zip line runs straight from a platform at A(1, 2, 3) to a landing point B(3, 5, 9) (metres).</p>",
      qs: [
        { q: "Find the direction ratios and direction cosines of the zip line.", m: 2, type: "DRs and DCs", c: "dr", hint: "B − A.", points: [{ p: "DRs 2, 3, 6", m: 1, k: ["2, 3, 6"] }, { p: "√49 = 7 ⇒ DCs 2/7, 3/7, 6/7", m: 1, k: ["2/7", "3/7", "6/7"] }], structure: ["DRs, DCs."], model: "<p>DRs: 3 − 1, 5 − 2, 9 − 3 = <b>2, 3, 6</b>. √(4 + 9 + 36) = 7, so DCs are <b>2/7, 3/7, 6/7</b>.</p>" },
        { q: "Write the vector and Cartesian equations of the zip line.", m: 2, type: "Equations", c: "ceq", hint: "Point A, direction 2, 3, 6.", points: [{ p: "r = î + 2ĵ + 3k̂ + λ(2î + 3ĵ + 6k̂)", m: 1, k: ["λ(2î + 3ĵ + 6k̂)", "2i+3j+6k"] }, { p: "(x − 1)/2 = (y − 2)/3 = (z − 3)/6", m: 1, k: ["(x − 1)/2", "(x-1)/2"] }], structure: ["Vector, Cartesian."], model: "<p><b>r = î + 2ĵ + 3k̂ + λ(2î + 3ĵ + 6k̂)</b>; Cartesian: <b>(x − 1)/2 = (y − 2)/3 = (z − 3)/6</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Reading an equation",
      text: "<p><b>Neel</b> is given the line (x − 5)/3 = (y + 4)/7 = (z − 6)/2.</p>",
      qs: [
        { q: "Write a point on the line, its direction ratios and its vector equation.", m: 3, type: "Convert", c: "veq", hint: "Opposite signs for the point.", points: [{ p: "Point (5, −4, 6)", m: 1, k: ["(5, −4, 6)", "5, -4, 6"] }, { p: "DRs 3, 7, 2", m: 1, k: ["3, 7, 2"] }, { p: "r = 5î − 4ĵ + 6k̂ + λ(3î + 7ĵ + 2k̂)", m: 1, k: ["5î − 4ĵ + 6k̂", "5i-4j+6k"] }], structure: ["Point, DRs, equation."], model: "<p>Point <b>(5, −4, 6)</b>; DRs <b>3, 7, 2</b>; vector form <b>r = 5î − 4ĵ + 6k̂ + λ(3î + 7ĵ + 2k̂)</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Two support cables",
      text: "<p>Two cables of a bridge model have direction ratios 1, 2, 2 and 2, −1, 2. A third cable has direction ratios k, 2, 3.</p>",
      qs: [
        { q: "Find the angle between the first two cables.", m: 2, type: "Angle", c: "angle", hint: "cos θ formula.", points: [{ p: "a₁a₂ + b₁b₂ + c₁c₂ = 2 − 2 + 4 = 4", m: 1, k: ["4"] }, { p: "cos θ = 4/(3 × 3) = 4/9 ⇒ θ = cos⁻¹(4/9)", m: 1, k: ["4/9"] }], structure: ["Dot, angle."], model: "<p>1·2 + 2·(−1) + 2·2 = 4; √9 · √9 = 9. <b>θ = cos⁻¹(4/9)</b>.</p>" },
        { q: "Find k if the third cable is perpendicular to the second.", m: 1, type: "Perpendicular", c: "perp", hint: "Sum of products = 0.", points: [{ p: "2k − 2 + 6 = 0 ⇒ k = −2", m: 1, k: ["−2", "-2"] }], structure: ["One line."], model: "<p>k·2 + 2·(−1) + 3·2 = 0 ⇒ 2k + 4 = 0 ⇒ <b>k = −2</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Parallel rails",
      text: "<p>Two straight rails are modelled by r = λ(2î + ĵ + 2k̂) and r = 3î + 3ĵ + μ(2î + ĵ + 2k̂) (metres).</p>",
      qs: [
        { q: "Why are the rails parallel?", m: 1, type: "Parallel", c: "perp", hint: "Same b.", points: [{ p: "Both have direction 2î + ĵ + 2k̂", m: 1, k: ["same direction", "2î + ĵ + 2k̂"] }], structure: ["One line."], model: "<p>Both lines have the <b>same direction vector</b> 2î + ĵ + 2k̂.</p>" },
        { q: "Find the distance between the rails.", m: 2, type: "Distance", c: "par", hint: "|b × (a₂ − a₁)|/|b|.", points: [{ p: "b × (3î + 3ĵ) = −6î + 6ĵ + 3k̂, magnitude 9", m: 1, k: ["9", "−6î + 6ĵ + 3k̂"] }, { p: "|b| = 3 ⇒ d = 3 m", m: 1, k: ["3"] }], structure: ["Cross, divide."], model: "<p>a₂ − a₁ = 3î + 3ĵ. b × (a₂ − a₁) = |î ĵ k̂; 2 1 2; 3 3 0| = −6î + 6ĵ + 3k̂, magnitude √81 = 9. |b| = 3, so <b>d = 3 m</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Two flight paths",
      text: "<p>Two drones fly along r = î + 2ĵ + 3k̂ + λ(î − ĵ + k̂) and r = 2î − ĵ − k̂ + μ(2î + ĵ + 2k̂) (km).</p>",
      qs: [
        { q: "Find the shortest distance between the flight paths.", m: 3, type: "Skew lines", c: "skew", hint: "|(b₁ × b₂)·(a₂ − a₁)|/|b₁ × b₂|.", points: [{ p: "b₁ × b₂ = −3î + 3k̂, |b₁ × b₂| = 3√2", m: 1, k: ["−3î + 3k̂", "3√2"] }, { p: "a₂ − a₁ = î − 3ĵ − 4k̂; dot = −3 − 12 = −15", m: 1, k: ["−15", "-15", "15"] }, { p: "d = 15/(3√2) = 5/√2 km", m: 1, k: ["5/√2"] }], structure: ["Cross, dot, divide."], model: "<p>b₁ × b₂ = |î ĵ k̂; 1 −1 1; 2 1 2| = î(−2 − 1) − ĵ(2 − 2) + k̂(1 + 2) = −3î + 3k̂, |b₁ × b₂| = 3√2.</p><p>a₂ − a₁ = î − 3ĵ − 4k̂; (b₁ × b₂)·(a₂ − a₁) = −3 + 0 − 12 = −15.</p><p><b>d = 15/(3√2) = 5/√2 km</b>.</p>" },
        { q: "Can the drones collide? Give a reason.", m: 1, type: "Interpret", c: "skew", hint: "d ≠ 0.", points: [{ p: "No: d ≠ 0, so the paths never meet", m: 1, k: ["no", "never meet", "≠ 0"] }], structure: ["One line."], model: "<p><b>No.</b> The shortest distance is not zero, so the paths do not intersect (they are skew).</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "dc", q: "The direction cosines of the y-axis are:", o: ["0, 1, 0", "1, 0, 0", "0, 0, 1", "1, 1, 1"], a: 0, hint: "Angles 90°, 0°, 90°.", why: "<b>0, 1, 0</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "dr", q: "The DCs of a line with DRs 2, −1, −2 are:", o: ["2/3, −1/3, −2/3", "2, −1, −2", "2/9, −1/9, −2/9", "1/3, 1/3, 1/3"], a: 0, hint: "Divide by 3.", why: "<b>2/3, −1/3, −2/3</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "ceq", q: "A point on (x + 4)/3 = (y − 1)/2 = z/5 is:", o: ["(−4, 1, 0)", "(4, −1, 0)", "(3, 2, 5)", "(−4, −1, 5)"], a: 0, hint: "Opposite signs.", why: "<b>(−4, 1, 0)</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "angle", q: "The angle between lines with DRs 1, 1, 0 and 0, 1, 1 is:", o: ["60°", "45°", "90°", "30°"], a: 0, hint: "cos θ = 1/2.", why: "<b>60°</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "perp", q: "Lines with DRs k, 2, 3 and 2, −1, 2 are perpendicular if k =", o: ["−2", "2", "1", "−1"], a: 0, hint: "2k − 2 + 6 = 0.", why: "<b>−2</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "dc", q: "If a line makes angles 90°, 60° and θ with the x-, y- and z-axes, then θ =", o: ["30°", "60°", "45°", "90°"], a: 0, hint: "0 + 1/4 + cos²θ = 1.", why: "cos²θ = 3/4 ⇒ <b>30°</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "skew", q: "The shortest distance between r = λî and r = 3k̂ + μĵ is:", o: ["3", "0", "1", "√3"], a: 0, hint: "b₁ × b₂ = k̂.", why: "k̂·3k̂ = 3 ⇒ <b>3</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "ceq", q: "The DRs of (2x − 1)/4 = (y + 1)/3 = z/2 are:", o: ["2, 3, 2", "4, 3, 2", "2, 3, 1", "1, 3, 2"], a: 0, hint: "Make x's coefficient 1.", why: "(x − ½)/2 ⇒ DRs <b>2, 3, 2</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "dc", q: "Direction cosines of a line can be 1/2, 1/2, 1/2.", r: "For DCs, l² + m² + n² = 1.", a: 3, hint: "Sum is 3/4.", why: "A is false (sum 3/4 ≠ 1); R is true." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "skew", q: "If the shortest distance between two lines is 0, they intersect.", r: "Skew lines lie in different planes.", a: 1, hint: "Both true, different points.", why: "Both true, but R does not explain A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "angle", q: "The angle between two lines does not depend on the points through which they pass.", r: "cos θ depends only on the direction ratios.", a: 0, hint: "Formula uses b₁, b₂.", why: "Both true, and R explains A." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "dr", q: "Direction ratios of a line are unique.", a: false, hint: "Any multiple.", why: "False." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "veq", q: "r = a + λb passes through the point with position vector a.", a: true, hint: "λ = 0.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "skew", q: "Skew lines can be parallel.", a: false, hint: "Definition.", why: "False." },
    { id: "q15", t: "match", d: "E", m: 4, c: "dc", q: "Match the line with its direction cosines.", pairs: [["x-axis", "1, 0, 0"], ["z-axis", "0, 0, 1"], ["DRs 2, 3, 6", "2/7, 3/7, 6/7"], ["Equally inclined to the axes", "1/√3, 1/√3, 1/√3"]], hint: "Unit length.", why: "DCs satisfy l² + m² + n² = 1." },
    { id: "q16", t: "match", d: "M", m: 4, c: "ceq", q: "Match the Cartesian line with a point on it.", pairs: [["(x − 5)/3 = (y + 4)/7 = (z − 6)/2", "(5, −4, 6)"], ["(x + 1)/2 = (y − 3)/1 = z/4", "(−1, 3, 0)"], ["x/1 = (y − 2)/5 = (z + 2)/3", "(0, 2, −2)"], ["(x − 1)/2 = (y − 2)/3 = (z − 3)/6", "(1, 2, 3)"]], hint: "Opposite signs.", why: "Read x₁, y₁, z₁." },
    { id: "q17", t: "match", d: "M", m: 4, c: "skew", q: "Match the situation with the formula.", pairs: [["Angle between lines", "|b₁·b₂|/(|b₁||b₂|)"], ["SD between skew lines", "|(b₁ × b₂)·(a₂ − a₁)|/|b₁ × b₂|"], ["Distance between parallel lines", "|b × (a₂ − a₁)|/|b|"], ["Line through a and b", "r = a + λ(b − a)"]], hint: "Standard results.", why: "Each is a standard result." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "dc", q: "For any line, l² + m² + n² = ______.", acc: ["1"], hint: "Unit.", why: "<b>1</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "dr", q: "The DRs of the line through (1, 2, 3) and (3, 5, 9) are 2, 3, ______.", acc: ["6"], hint: "9 − 3.", why: "<b>6</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "par", q: "The distance between r = λ(2î + ĵ + 2k̂) and r = 3î + 3ĵ + μ(2î + ĵ + 2k̂) is ______.", acc: ["3"], hint: "9/3.", why: "<b>3</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "skew", q: "If the SD between two non-parallel lines is 0, the lines are ______.", acc: ["intersecting", "intersect", "meeting"], hint: "They meet.", why: "<b>Intersecting</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "skew", q: "What are lines that are neither parallel nor intersecting called?", acc: ["skew lines", "skew"], hint: "Different planes.", why: "<b>Skew lines</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "angle", q: "cos θ between lines with DRs 1, 2, 2 and 2, −1, 2?", acc: ["4/9"], hint: "4/(3 × 3).", why: "<b>4/9</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "ceq", q: "Find the vector and Cartesian equations of the line through (1, 2, 3) parallel to 3î + 2ĵ − 2k̂.", hint: "r = a + λb.", why: "", points: [{ p: "a = î + 2ĵ + 3k̂, b = 3î + 2ĵ − 2k̂", m: 1, k: ["a = î + 2ĵ + 3k̂"] }, { p: "r = î + 2ĵ + 3k̂ + λ(3î + 2ĵ − 2k̂)", m: 1, k: ["λ(3î + 2ĵ − 2k̂)", "3i+2j-2k"] }, { p: "(x − 1)/3 = (y − 2)/2 = (z − 3)/(−2)", m: 1, k: ["(x − 1)/3", "(z − 3)/(−2)", "(x-1)/3"] }], model: "<p>a = î + 2ĵ + 3k̂, b = 3î + 2ĵ − 2k̂.</p><p>Vector: <b>r = î + 2ĵ + 3k̂ + λ(3î + 2ĵ − 2k̂)</b>.</p><p>Cartesian: <b>(x − 1)/3 = (y − 2)/2 = (z − 3)/(−2)</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "angle", q: "Find the angle between the lines (x − 2)/2 = (y − 1)/5 = (z + 3)/(−3) and (x + 2)/(−1) = (y − 4)/8 = (z − 5)/4.", hint: "Use DRs only.", why: "", points: [{ p: "DRs 2, 5, −3 and −1, 8, 4", m: 1, k: ["2, 5, −3", "−1, 8, 4"] }, { p: "Sum = −2 + 40 − 12 = 26; √38 × √81 = 9√38", m: 1, k: ["26", "9√38"] }, { p: "θ = cos⁻¹(26/(9√38))", m: 1, k: ["26/(9√38)"] }], model: "<p>DRs: 2, 5, −3 and −1, 8, 4.</p><p>2(−1) + 5(8) + (−3)(4) = −2 + 40 − 12 = 26. √(4 + 25 + 9) = √38, √(1 + 64 + 16) = 9.</p><p><b>θ = cos⁻¹(26/(9√38))</b>.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "par", q: "Find the distance between the parallel lines r = λ(2î + ĵ + 2k̂) and r = 3î + 3ĵ + μ(2î + ĵ + 2k̂).", hint: "|b × (a₂ − a₁)|/|b|.", why: "", points: [{ p: "a₂ − a₁ = 3î + 3ĵ", m: 1, k: ["3î + 3ĵ", "3i+3j"] }, { p: "b × (a₂ − a₁) = −6î + 6ĵ + 3k̂", m: 1, k: ["−6î + 6ĵ + 3k̂", "-6i+6j+3k"] }, { p: "|…| = 9, |b| = 3", m: 1, k: ["9", "3"] }, { p: "d = 3 units", m: 1, k: ["3"] }], model: "<p>b = 2î + ĵ + 2k̂, a₂ − a₁ = 3î + 3ĵ.</p><p>b × (a₂ − a₁) = î(0 − 6) − ĵ(0 − 6) + k̂(6 − 3) = −6î + 6ĵ + 3k̂, magnitude √81 = 9; |b| = 3.</p><p><b>d = 9/3 = 3 units</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "skew", q: "Find the shortest distance between r = î + 2ĵ + 3k̂ + λ(î − ĵ + k̂) and r = 2î − ĵ − k̂ + μ(2î + ĵ + 2k̂).", hint: "Skew-line formula.", why: "", points: [{ p: "b₁ × b₂ = −3î + 3k̂", m: 1, k: ["−3î + 3k̂", "-3i+3k"] }, { p: "|b₁ × b₂| = 3√2", m: 1, k: ["3√2"] }, { p: "(b₁ × b₂)·(a₂ − a₁) = −15", m: 1, k: ["−15", "-15"] }, { p: "d = 5/√2 units", m: 1, k: ["5/√2", "5√2/2"] }], model: "<p>b₁ × b₂ = −3î + 0ĵ + 3k̂, |b₁ × b₂| = 3√2. a₂ − a₁ = î − 3ĵ − 4k̂.</p><p>(b₁ × b₂)·(a₂ − a₁) = −3 + 0 − 12 = −15.</p><p><b>d = 15/(3√2) = 5/√2 units</b>.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "skew", q: "Lines L₁: (x − 1)/1 = (y − 2)/(−1) = (z − 3)/1 and L₂: (x − 2)/2 = (y + 1)/1 = (z + 1)/2. (a) Write both in vector form. (b) Find the angle between them. (c) Find the shortest distance and state whether they intersect.", hint: "Same lines as the drone case.", why: "", points: [{ p: "(a) L₁: r = î + 2ĵ + 3k̂ + λ(î − ĵ + k̂)", m: 1, k: ["î + 2ĵ + 3k̂", "i+2j+3k"] }, { p: "(a) L₂: r = 2î − ĵ − k̂ + μ(2î + ĵ + 2k̂)", m: 1, k: ["2î − ĵ − k̂", "2i-j-k"] }, { p: "(b) b₁·b₂ = 2 − 1 + 2 = 3; |b₁||b₂| = √3 × 3", m: 1, k: ["3", "√3"] }, { p: "(b) θ = cos⁻¹(1/√3)", m: 1, k: ["1/√3"] }, { p: "(c) d = 5/√2", m: 1, k: ["5/√2"] }, { p: "(c) d ≠ 0 ⇒ they do not intersect (skew)", m: 1, k: ["skew", "do not intersect"] }], model: "<p>(a) <b>L₁: r = î + 2ĵ + 3k̂ + λ(î − ĵ + k̂)</b>; <b>L₂: r = 2î − ĵ − k̂ + μ(2î + ĵ + 2k̂)</b>.</p><p>(b) b₁·b₂ = 2 − 1 + 2 = 3; |b₁| = √3, |b₂| = 3 ⇒ cos θ = 3/(3√3) = 1/√3 ⇒ <b>θ = cos⁻¹(1/√3)</b>.</p><p>(c) b₁ × b₂ = −3î + 3k̂, a₂ − a₁ = î − 3ĵ − 4k̂, so d = |−3 − 12|/(3√2) = <b>5/√2</b>. Since d ≠ 0, the lines are <b>skew</b> and do not intersect.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "dc", q: "A laser beam makes equal angles with the three axes. Its direction cosines are:", o: ["±1/√3 each", "1, 1, 1", "1/3 each", "1/2 each"], a: 0, hint: "3l² = 1.", why: "<b>±1/√3</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "skew", q: "Two straight pipes have shortest distance 0 and are not parallel. A plumber concludes they:", o: ["Meet at a point", "Are skew", "Are parallel", "Are perpendicular"], a: 0, hint: "SD = 0.", why: "<b>They intersect</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "veq", passage: "A ball rolls along r = 2î + ĵ + λ(î + 3k̂).", q: "At λ = 0 the ball is at:", o: ["(2, 1, 0)", "(1, 0, 3)", "(3, 1, 3)", "(0, 0, 0)"], a: 0, hint: "r = a.", why: "<b>(2, 1, 0)</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "dr", passage: "The ball's path in the case above.", q: "Its direction ratios are:", o: ["1, 0, 3", "2, 1, 0", "3, 1, 3", "1, 3, 0"], a: 0, hint: "Coefficient of λ.", why: "<b>1, 0, 3</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "perp", passage: "A second ball rolls along a line with DRs 3, 5, −1.", q: "Are the two paths perpendicular?", o: ["Yes: 3 + 0 − 3 = 0", "No: sum is 6", "No: they are parallel", "Cannot tell"], a: 0, hint: "1·3 + 0·5 + 3·(−1).", why: "<b>Yes</b>." }
  ],
  find: {
    mcq: [
      { s: "cos α, cos β, cos γ of a line.", o: ["Direction cosines", "Direction ratios", "Shortest distance", "Vector equation"], a: 0, c: "dc", d: "E", why: "<b>DCs</b>." },
      { s: "l² + m² + n² = 1.", o: ["Direction cosines", "Skew lines", "Parallel lines", "Cartesian form"], a: 0, c: "dc", d: "M", why: "<b>DCs</b>." },
      { s: "Any numbers proportional to l, m, n.", o: ["Direction ratios", "Direction cosines", "Angle", "Distance"], a: 0, c: "dr", d: "E", why: "<b>DRs</b>." },
      { s: "x₂ − x₁, y₂ − y₁, z₂ − z₁.", o: ["Direction ratios of a line through two points", "Shortest distance", "Angle", "DCs of an axis"], a: 0, c: "dr", d: "M", why: "<b>DRs</b>." },
      { s: "r = a + λb.", o: ["Vector equation of a line", "Cartesian equation", "Angle formula", "SD formula"], a: 0, c: "veq", d: "E", why: "<b>Vector form</b>." },
      { s: "r = a + λ(b − a).", o: ["Line through two points", "Parallel lines", "Skew lines", "Angle"], a: 0, c: "veq", d: "M", why: "<b>Two-point vector form</b>." },
      { s: "(x − x₁)/a = (y − y₁)/b = (z − z₁)/c.", o: ["Cartesian equation of a line", "Vector equation", "SD", "DCs"], a: 0, c: "ceq", d: "E", why: "<b>Cartesian</b>." },
      { s: "Make the coefficient of x equal to 1 before reading DRs.", o: ["Cartesian equation of a line", "Shortest distance", "Direction cosines", "Parallel lines"], a: 0, c: "ceq", d: "C", why: "<b>Cartesian</b> standard form." },
      { s: "|l₁l₂ + m₁m₂ + n₁n₂|.", o: ["cos of the angle between lines", "Shortest distance", "DCs", "DRs"], a: 0, c: "angle", d: "M", why: "<b>Angle</b>." },
      { s: "Only direction vectors are used; points are ignored.", o: ["Angle between two lines", "Shortest distance", "Line through two points", "Parallel distance"], a: 0, c: "angle", d: "C", why: "<b>Angle</b>." },
      { s: "a₁a₂ + b₁b₂ + c₁c₂ = 0.", o: ["Perpendicular lines", "Parallel lines", "Skew lines", "Intersecting lines"], a: 0, c: "perp", d: "E", why: "<b>Perpendicular</b>." },
      { s: "a₁/a₂ = b₁/b₂ = c₁/c₂.", o: ["Parallel lines", "Perpendicular lines", "Skew lines", "DCs"], a: 0, c: "perp", d: "M", why: "<b>Parallel</b>." },
      { s: "Lines that never meet and are not parallel.", o: ["Skew lines", "Parallel lines", "Perpendicular lines", "Coincident lines"], a: 0, c: "skew", d: "E", why: "<b>Skew</b>." },
      { s: "|(b₁ × b₂)·(a₂ − a₁)|/|b₁ × b₂|.", o: ["SD between skew lines", "Distance between parallel lines", "Angle", "DCs"], a: 0, c: "skew", d: "M", why: "<b>Skew SD</b>." },
      { s: "|b × (a₂ − a₁)|/|b|.", o: ["Distance between parallel lines", "SD between skew lines", "Angle", "Line equation"], a: 0, c: "par", d: "M", why: "<b>Parallel distance</b>." },
      { s: "Two rails with the same direction vector, 3 m apart.", o: ["Distance between parallel lines", "Skew lines", "Angle", "DCs"], a: 0, c: "par", d: "C", why: "<b>Parallel lines</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["l² + m² + n² = 1.", "Direction cosines", "dc"], ["2, 3, 6 from B − A.", "Direction ratios", "dr"], ["r = a + λb.", "Vector equation of a line", "veq"], ["cos θ = |b₁·b₂|/(|b₁||b₂|).", "Angle between two lines", "angle"], ["|(b₁ × b₂)·(a₂ − a₁)|/|b₁ × b₂|.", "Shortest distance between skew lines", "skew"], ["|b × (a₂ − a₁)|/|b|.", "Distance between parallel lines", "par"]] }
    ],
    wrong: [
      { stmts: ["DCs of the x-axis are 1, 0, 0.", "l² + m² + n² = 1.", "1/2, 1/2, 1/2 can be DCs.", "DRs are not unique."], a: 2, c: "dc", why: "Their squares add to <b>3/4</b>, not 1." },
      { stmts: ["A point on (x + 4)/3 = (y − 1)/2 = z/5 is (−4, 1, 0).", "The DRs of that line are 3, 2, 5.", "r = a + λb passes through a.", "The DRs of (2x − 1)/4 = y/3 = z/2 are 4, 3, 2."], a: 3, c: "ceq", why: "Make x's coefficient 1: DRs are <b>2, 3, 2</b>." },
      { stmts: ["SD = 0 for intersecting lines.", "Skew lines are parallel.", "Parallel lines have proportional DRs.", "The angle uses only directions."], a: 1, c: "skew", why: "Skew lines are <b>not</b> parallel." }
    ],
    para: [
      { target: "Shortest distance between skew lines", c: "skew", sents: ["Two drones flew on straight paths that never met and were not parallel.", "Air control computed |(b₁ × b₂)·(a₂ − a₁)|/|b₁ × b₂| to find their closest gap.", "The drones were white.", "The test ran at dawn."], a: 1, why: "<b>Skew SD</b>." },
      { target: "Direction cosines", c: "dc", sents: ["A laser was pointed into a room.", "Its cosines with the three axes were found and their squares added to 1.", "The room had blue walls.", "The laser was borrowed."], a: 1, why: "<b>DCs</b>." },
      { target: "Perpendicular and parallel lines", c: "perp", sents: ["Two cables were checked in a bridge model.", "The engineer found a₁a₂ + b₁b₂ + c₁c₂ = 0 for their direction ratios.", "The model was made of balsa.", "It took a week."], a: 1, why: "<b>Perpendicular</b>." }
    ],
    explain: [
      { s: "We read the point (−4, 1, 0) from (x + 4)/3 = (y − 1)/2 = z/5.", o: ["x − x₁ = x + 4 gives x₁ = −4", "The DRs are −4, 1, 0", "It is skew", "The line is parallel to x-axis"], a: 0, c: "ceq", why: "<b>Opposite sign</b> for the point." },
      { s: "The drones cannot collide.", o: ["The shortest distance is not zero", "They are parallel", "They are perpendicular", "The DCs add to 1"], a: 0, c: "skew", why: "<b>SD ≠ 0</b>." },
      { s: "2, 4, 4 and 1, 2, 2 describe the same direction.", o: ["DRs are proportional, not unique", "They are DCs", "They are perpendicular", "They are skew"], a: 0, c: "dr", why: "<b>DRs</b> can be any multiple." },
      { s: "The angle between lines is the same however we shift them.", o: ["cos θ uses only direction vectors", "SD is zero", "The lines are skew", "DCs are unique"], a: 0, c: "angle", why: "<b>Points are not used</b>." }
    ]
  }
});
