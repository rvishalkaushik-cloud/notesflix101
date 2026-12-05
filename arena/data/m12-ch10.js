/* Revision Arena · Class XII Mathematics · Chapter 10 · Vector Algebra. Original examples; every dot and cross product recomputed. */
NFArena.register({
  id: "m12-ch10", cls: "XII", subject: "Mathematics", unit: "Chapter", num: "10",
  title: "Vector Algebra",
  tagline: "Vectors and their types, components, addition, section formula, scalar (dot) product, projection and vector (cross) product.",
  notesLink: "../#m12-ch10",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Maths hard: about 4 pages. Dot and cross product rules, angle, projection and area formulas, solved questions, MCQs and practice. Free to view, print and download as PDF.", url:"print/m12-ch10-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: projections, perpendicular unit vectors, areas, collinearity and |a ± b| results, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/m12-ch10-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    types: { n: "Types of vectors", s: "basics" },
    comp: { n: "Components, magnitude and direction cosines", s: "basics" },
    add: { n: "Addition and scalar multiples", s: "addition" },
    section: { n: "Section formula and collinearity", s: "addition" },
    dot: { n: "Scalar (dot) product", s: "dot" },
    proj: { n: "Projection of a vector", s: "dot" },
    cross: { n: "Vector (cross) product", s: "cross" },
    area: { n: "Area using the cross product", s: "cross" }
  },
  overview: {
    text: "A <b>vector</b> has magnitude and direction. In components, a = a₁î + a₂ĵ + a₃k̂ with |a| = √(a₁² + a₂² + a₃²). Vectors add by the <b>triangle law</b>. The <b>dot product</b> a·b = |a||b| cos θ is a number and finds angles and projections; the <b>cross product</b> a × b = |a||b| sin θ n̂ is a vector perpendicular to both and gives <b>areas</b>.",
    points: [
      "Unit vector â = a/|a|; direction cosines are a₁/|a|, a₂/|a|, a₃/|a|.",
      "a ⊥ b ⇔ a·b = 0; a ∥ b ⇔ a × b = 0.",
      "î·î = 1, î·ĵ = 0; î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ.",
      "Area of parallelogram = |a × b|; area of triangle = ½|a × b|."
    ],
    map: {
      center: "Vectors",
      branches: [
        { t: "Basics", c: ["Zero, unit, equal, collinear", "Components", "Direction cosines"] },
        { t: "Addition", c: ["Triangle law", "Parallelogram law", "Section formula"] },
        { t: "Dot product", c: ["|a||b| cos θ", "Angle", "Projection", "Perpendicular test"] },
        { t: "Cross product", c: ["Determinant", "⊥ to both", "Area", "Parallel test"] }
      ]
    }
  },
  sections: [
    {
      id: "basics", title: "Vectors and components", sub: "Magnitude and direction", icon: "➡️", color: "#2F6BFF",
      quick: [
        "<b>Types</b>: zero vector (magnitude 0), unit vector (magnitude 1), co-initial (same start), collinear (parallel to one line), equal (same magnitude and direction), negative.",
        "a = a₁î + a₂ĵ + a₃k̂ ⇒ |a| = √(a₁² + a₂² + a₃²). a = 2î + 3ĵ − 6k̂ has |a| = √49 = 7.",
        "Unit vector â = a/|a| = (2/7)î + (3/7)ĵ − (6/7)k̂.",
        "<b>Direction cosines</b> l, m, n = a₁/|a|, a₂/|a|, a₃/|a|, and l² + m² + n² = 1.",
        "Vector joining A(x₁, y₁, z₁) to B(x₂, y₂, z₂): AB = (x₂ − x₁)î + (y₂ − y₁)ĵ + (z₂ − z₁)k̂.",
        "A(1, 2, 3), B(4, 6, 3): AB = 3î + 4ĵ, |AB| = 5."
      ],
      cards: [
        { t: "Worked: vector of given length", tag: "numerical", b: "<p>A vector of magnitude 14 along 2î + 3ĵ − 6k̂: 14 × (2î + 3ĵ − 6k̂)/7 = <b>4î + 6ĵ − 12k̂</b>.</p>" }
      ],
      exam: ["Write |a| before the unit vector.", "Check l² + m² + n² = 1."]
    },
    {
      id: "addition", title: "Addition and section formula", sub: "Triangle law", icon: "🔺", color: "#12B5A6",
      quick: [
        "<b>Triangle law</b>: AB + BC = AC. <b>Parallelogram law</b>: the diagonal from the common point is a + b.",
        "Add component-wise; λa multiplies every component by λ (λ < 0 reverses direction).",
        "a and b are <b>collinear</b> if b = λa, i.e. a₁/b₁ = a₂/b₂ = a₃/b₃.",
        "<b>Section formula</b> (internal, m : n): r = (m b + n a)/(m + n). <b>Midpoint</b>: (a + b)/2.",
        "External division m : n: r = (m b − n a)/(m − n).",
        "Points A, B, C are collinear if AB = λ BC. E.g. î + 2ĵ + 3k̂, 2î + 3ĵ + 4k̂, 3î + 4ĵ + 5k̂: AB = BC = î + ĵ + k̂."
      ],
      cards: [
        { t: "Worked: section formula", tag: "numerical", b: "<p>a = 2î + 4ĵ, b = 4î − 2ĵ + 6k̂. Midpoint = (6î + 2ĵ + 6k̂)/2 = <b>3î + ĵ + 3k̂</b>.</p>" }
      ],
      exam: ["State internal or external division.", "Write the ratio the right way round: m goes with b."]
    },
    {
      id: "dot", title: "Scalar (dot) product", sub: "Angles and projections", icon: "•", color: "#FF8A1F",
      quick: [
        "<b>a·b = |a||b| cos θ = a₁b₁ + a₂b₂ + a₃b₃</b> (a scalar).",
        "cos θ = a·b/(|a||b|). For î + ĵ and ĵ + k̂: a·b = 1, |a||b| = 2 ⇒ θ = 60°.",
        "<b>a ⊥ b ⇔ a·b = 0</b>. 2î + λĵ + k̂ ⊥ î − 2ĵ + 3k̂ ⇒ 2 − 2λ + 3 = 0 ⇒ λ = 5/2.",
        "<b>Projection of a on b</b> = a·b/|b|. Projection of 2î + 3ĵ + 2k̂ on î + 2ĵ + k̂ = 10/√6.",
        "|a + b|² = |a|² + |b|² + 2a·b; (a + b)·(a − b) = |a|² − |b|².",
        "a·a = |a|²; the dot product is commutative: a·b = b·a."
      ],
      cards: [
        { t: "Worked: angle", tag: "numerical", b: "<p>a = î + 2ĵ + 2k̂, b = 2î − ĵ + 2k̂: a·b = 2 − 2 + 4 = 4, |a| = |b| = 3 ⇒ <b>cos θ = 4/9</b>.</p>" },
        { t: "Dot vs cross", tag: "hook", b: "<p><b>“Dot gives a number; cross gives an arrow.”</b></p>" }
      ],
      exam: ["Show a·b, |a| and |b| separately.", "Projection of a on b divides by |b|, not |a|."]
    },
    {
      id: "cross", title: "Vector (cross) product", sub: "Perpendicular vectors and areas", icon: "✖️", color: "#7B4DFF",
      quick: [
        "<b>a × b = |a||b| sin θ n̂</b>, n̂ perpendicular to both (right-hand rule).",
        "Determinant form: a × b = |î ĵ k̂; a₁ a₂ a₃; b₁ b₂ b₃|.",
        "î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ; î × î = 0; <b>b × a = −(a × b)</b>.",
        "(î + 2ĵ + 2k̂) × (2î − ĵ + 2k̂) = 6î + 2ĵ − 5k̂, magnitude √65. Check: |a|²|b|² − (a·b)² = 81 − 16 = 65 ✓.",
        "Unit vector perpendicular to a and b: ±(a × b)/|a × b|. <b>a ∥ b ⇔ a × b = 0</b>.",
        "Area of parallelogram with adjacent sides a, b = |a × b|; triangle ABC = ½|AB × AC|."
      ],
      cards: [
        { t: "Worked: area of a triangle", tag: "numerical", b: "<p>A(1, 1, 1), B(1, 2, 3), C(2, 3, 1): AB = ĵ + 2k̂, AC = î + 2ĵ. AB × AC = −4î + 2ĵ − k̂, |…| = √21 ⇒ area = <b>√21/2</b> sq units.</p>" }
      ],
      exam: ["Expand the determinant with the minus sign on ĵ.", "Area answers need ‘sq units’."]
    }
  ],
  flashcards: [
    { k: "Definition", c: "types", q: "Unit vector?", a: "A vector of magnitude 1." },
    { k: "Definition", c: "types", q: "Collinear vectors?", a: "Vectors parallel to the same line (b = λa)." },
    { k: "Formula", c: "comp", q: "|a₁î + a₂ĵ + a₃k̂| = ?", a: "√(a₁² + a₂² + a₃²)." },
    { k: "Example", c: "comp", q: "|2î + 3ĵ − 6k̂|?", a: "7." },
    { k: "Rule", c: "comp", q: "l² + m² + n² = ?", a: "1." },
    { k: "Law", c: "add", q: "Triangle law?", a: "AB + BC = AC." },
    { k: "Formula", c: "section", q: "Internal division m : n?", a: "(m b + n a)/(m + n)." },
    { k: "Formula", c: "section", q: "Midpoint of a and b?", a: "(a + b)/2." },
    { k: "Formula", c: "dot", q: "a·b in components?", a: "a₁b₁ + a₂b₂ + a₃b₃." },
    { k: "Test", c: "dot", q: "Condition for a ⊥ b?", a: "a·b = 0." },
    { k: "Formula", c: "proj", q: "Projection of a on b?", a: "a·b/|b|." },
    { k: "Identity", c: "dot", q: "(a + b)·(a − b) = ?", a: "|a|² − |b|²." },
    { k: "Rule", c: "cross", q: "î × ĵ = ?", a: "k̂." },
    { k: "Rule", c: "cross", q: "b × a = ?", a: "−(a × b)." },
    { k: "Test", c: "cross", q: "Condition for a ∥ b?", a: "a × b = 0." },
    { k: "Formula", c: "cross", q: "Unit vector ⊥ to a and b?", a: "±(a × b)/|a × b|." },
    { k: "Formula", c: "area", q: "Area of parallelogram with sides a, b?", a: "|a × b|." },
    { k: "Formula", c: "area", q: "Area of triangle ABC?", a: "½|AB × AC|." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A drone's flight",
      text: "<p>A drone flies from A(1, 2, 3) to B(4, 6, 3) (metres).</p>",
      qs: [
        { q: "Find the displacement vector AB and its length.", m: 2, type: "Components", c: "comp", hint: "B − A.", points: [{ p: "AB = 3î + 4ĵ + 0k̂", m: 1, k: ["3î + 4ĵ", "3i + 4j"] }, { p: "|AB| = 5 m", m: 1, k: ["5"] }], structure: ["Vector, magnitude."], model: "<p>AB = (4 − 1)î + (6 − 2)ĵ + (3 − 3)k̂ = <b>3î + 4ĵ</b>; |AB| = √(9 + 16) = <b>5 m</b>.</p>" },
        { q: "Write the unit vector in the direction of flight.", m: 1, type: "Unit vector", c: "comp", hint: "Divide by 5.", points: [{ p: "(3/5)î + (4/5)ĵ", m: 1, k: ["3/5", "4/5"] }], structure: ["One line."], model: "<p>AB/|AB| = <b>(3/5)î + (4/5)ĵ</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Are they in a line?",
      text: "<p>Three poles stand at points with position vectors î + 2ĵ + 3k̂, 2î + 3ĵ + 4k̂ and 3î + 4ĵ + 5k̂.</p>",
      qs: [
        { q: "Show that the poles are collinear.", m: 2, type: "Collinearity", c: "section", hint: "AB and BC.", points: [{ p: "AB = î + ĵ + k̂; BC = î + ĵ + k̂", m: 1, k: ["î + ĵ + k̂", "i + j + k"] }, { p: "AB = BC with B common ⇒ collinear", m: 1, k: ["collinear", "common"] }], structure: ["Two vectors, conclusion."], model: "<p>AB = (2 − 1)î + (3 − 2)ĵ + (4 − 3)k̂ = î + ĵ + k̂; BC = î + ĵ + k̂.</p><p>AB = BC (parallel) and they share point B, so the poles are <b>collinear</b>.</p>" },
        { q: "Which point is the midpoint of the other two?", m: 1, type: "Midpoint", c: "section", hint: "(a + c)/2.", points: [{ p: "(a + c)/2 = 2î + 3ĵ + 4k̂ = B", m: 1, k: ["b", "2î + 3ĵ + 4k̂"] }], structure: ["One line."], model: "<p>(a + c)/2 = (4î + 6ĵ + 8k̂)/2 = 2î + 3ĵ + 4k̂: <b>B is the midpoint</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Work done by a force",
      text: "<p>A force F = 2î + 3ĵ + 2k̂ (N) moves a box through d = î + 2ĵ + k̂ (m). Work done = F·d.</p>",
      qs: [
        { q: "Find the work done.", m: 1, type: "Dot product", c: "dot", hint: "Multiply components.", points: [{ p: "F·d = 2 + 6 + 2 = 10 J", m: 1, k: ["10"] }], structure: ["One line."], model: "<p>F·d = 2(1) + 3(2) + 2(1) = <b>10 J</b>.</p>" },
        { q: "Find the projection of F on d.", m: 2, type: "Projection", c: "proj", hint: "F·d/|d|.", points: [{ p: "|d| = √6", m: 1, k: ["√6", "sqrt6"] }, { p: "Projection = 10/√6", m: 1, k: ["10/√6", "5√6/3"] }], structure: ["|d|, projection."], model: "<p>|d| = √(1 + 4 + 1) = √6. Projection of F on d = F·d/|d| = <b>10/√6</b> (= 5√6/3) N.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "A tilted solar panel",
      text: "<p>Two edges of a parallelogram-shaped solar panel are a = î + 2ĵ + 2k̂ and b = 2î − ĵ + 2k̂ (metres).</p>",
      qs: [
        { q: "Find a × b.", m: 2, type: "Cross product", c: "cross", hint: "Determinant.", points: [{ p: "î(4 + 2) − ĵ(2 − 4) + k̂(−1 − 4)", m: 1, k: ["determinant", "4 + 2"] }, { p: "a × b = 6î + 2ĵ − 5k̂", m: 1, k: ["6î + 2ĵ − 5k̂", "6i+2j-5k"] }], structure: ["Expand, simplify."], model: "<p>a × b = î(2·2 − 2·(−1)) − ĵ(1·2 − 2·2) + k̂(1·(−1) − 2·2) = <b>6î + 2ĵ − 5k̂</b>.</p>" },
        { q: "Find the area of the panel and the angle between its edges.", m: 2, type: "Area", c: "area", hint: "|a × b|; a·b.", points: [{ p: "Area = |a × b| = √65 m²", m: 1, k: ["√65"] }, { p: "a·b = 4, |a| = |b| = 3 ⇒ cos θ = 4/9", m: 1, k: ["4/9"] }], structure: ["Area, angle."], model: "<p>Area = √(36 + 4 + 25) = <b>√65 m²</b>. a·b = 2 − 2 + 4 = 4, |a| = |b| = 3, so <b>cos θ = 4/9</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "A triangular garden plot",
      text: "<p>The corners of a garden plot are A(1, 1, 1), B(1, 2, 3) and C(2, 3, 1).</p>",
      qs: [
        { q: "Find the area of triangle ABC.", m: 3, type: "Area", c: "area", hint: "½|AB × AC|.", points: [{ p: "AB = ĵ + 2k̂, AC = î + 2ĵ", m: 1, k: ["ĵ + 2k̂", "î + 2ĵ"] }, { p: "AB × AC = −4î + 2ĵ − k̂", m: 1, k: ["−4î + 2ĵ − k̂", "-4i+2j-k"] }, { p: "Area = √21/2 sq units", m: 1, k: ["√21/2"] }], structure: ["Sides, cross, area."], model: "<p>AB = ĵ + 2k̂, AC = î + 2ĵ.</p><p>AB × AC = î(1·0 − 2·2) − ĵ(0·0 − 2·1) + k̂(0·2 − 1·1) = −4î + 2ĵ − k̂.</p><p>|AB × AC| = √21 ⇒ area = <b>√21/2 sq units</b>.</p>" },
        { q: "Find a unit vector perpendicular to the plane of the plot.", m: 2, type: "Unit normal", c: "cross", hint: "Divide by √21.", points: [{ p: "±(−4î + 2ĵ − k̂)/√21", m: 2, k: ["/√21", "√21"] }], structure: ["One line."], model: "<p>A perpendicular unit vector is <b>±(−4î + 2ĵ − k̂)/√21</b>.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "comp", q: "The magnitude of 2î + 3ĵ − 6k̂ is:", o: ["7", "49", "−1", "11"], a: 0, hint: "√(4 + 9 + 36).", why: "<b>7</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "cross", q: "ĵ × k̂ =", o: ["î", "−î", "k̂", "0"], a: 0, hint: "Cyclic order.", why: "<b>î</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "dot", q: "î·î + ĵ·k̂ =", o: ["1", "0", "2", "î"], a: 0, hint: "1 + 0.", why: "<b>1</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "dot", q: "The angle between î + ĵ and ĵ + k̂ is:", o: ["60°", "45°", "90°", "30°"], a: 0, hint: "cos θ = 1/2.", why: "<b>60°</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "dot", q: "If 2î + λĵ + k̂ ⊥ î − 2ĵ + 3k̂, then λ =", o: ["5/2", "−5/2", "2", "3"], a: 0, hint: "2 − 2λ + 3 = 0.", why: "<b>5/2</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "dot", q: "If |a| = 3, |b| = 4 and a ⊥ b, then |a + b| =", o: ["5", "7", "1", "12"], a: 0, hint: "|a + b|² = 9 + 16.", why: "<b>5</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "cross", q: "|a × b|² + (a·b)² equals:", o: ["|a|²|b|²", "0", "|a| + |b|", "2a·b"], a: 0, hint: "sin² + cos² = 1.", why: "<b>|a|²|b|²</b> (Lagrange's identity)." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "section", q: "The position vector of the point dividing a and b internally in the ratio 2 : 1 is:", o: ["(2b + a)/3", "(2a + b)/3", "(a + b)/2", "2b − a"], a: 0, hint: "(m b + n a)/(m + n).", why: "<b>(2b + a)/3</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "cross", q: "a × b = −(b × a).", r: "The cross product is not commutative.", a: 0, hint: "Anti-commutative.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "dot", q: "If a·b = 0 for non-zero a and b, they are perpendicular.", r: "a·b = |a||b| sin θ.", a: 2, hint: "cos θ.", why: "A true; R false (it is cos θ)." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "area", q: "The area of the triangle with adjacent sides a and b is ½|a × b|.", r: "|a × b| is the area of the parallelogram with adjacent sides a and b.", a: 0, hint: "Half the parallelogram.", why: "Both true, and R explains A." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "types", q: "A unit vector has magnitude 1.", a: true, hint: "Definition.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "cross", q: "The cross product of two vectors is a scalar.", a: false, hint: "It is a vector.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "comp", q: "The direction cosines of î + ĵ + k̂ are 1/√3, 1/√3, 1/√3.", a: true, hint: "|a| = √3.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "cross", q: "Match the product with its value.", pairs: [["î × ĵ", "k̂"], ["k̂ × î", "ĵ"], ["î × î", "0 (zero vector)"], ["ĵ × î", "−k̂"]], hint: "Cyclic î → ĵ → k̂.", why: "Cyclic order gives +, reverse gives −." },
    { id: "q16", t: "match", d: "M", m: 4, c: "dot", q: "Match the condition with its meaning (non-zero vectors).", pairs: [["a·b = 0", "a ⊥ b"], ["a × b = 0", "a ∥ b"], ["a·b = |a||b|", "Same direction"], ["|â| = 1", "Unit vector"]], hint: "cos θ, sin θ.", why: "From the definitions." },
    { id: "q17", t: "match", d: "M", m: 4, c: "area", q: "Match the task with its formula.", pairs: [["Angle between a and b", "cos θ = a·b/(|a||b|)"], ["Projection of a on b", "a·b/|b|"], ["Area of parallelogram", "|a × b|"], ["Midpoint of a and b", "(a + b)/2"]], hint: "Standard results.", why: "Each is a standard result." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "comp", q: "|3î + 4ĵ| = ______.", acc: ["5"], hint: "√(9 + 16).", why: "<b>5</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "dot", q: "(î + 2ĵ + 2k̂)·(2î − ĵ + 2k̂) = ______.", acc: ["4"], hint: "2 − 2 + 4.", why: "<b>4</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "dot", q: "If |a| = 5 and |b| = 3, then (a + b)·(a − b) = ______.", acc: ["16"], hint: "|a|² − |b|².", why: "25 − 9 = <b>16</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "cross", q: "If |a| = 2, |b| = 3 and the angle between them is 30°, then |a × b| = ______.", acc: ["3"], hint: "6 sin 30°.", why: "<b>3</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "types", q: "What is a vector of magnitude zero called?", acc: ["zero vector", "null vector", "zero", "null"], hint: "0.", why: "<b>Zero (null) vector</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "comp", q: "Write a vector of magnitude 14 along 2î + 3ĵ − 6k̂.", acc: ["4î + 6ĵ − 12k̂", "4i+6j-12k", "4i + 6j - 12k", "4î+6ĵ−12k̂"], hint: "14 × unit vector.", why: "<b>4î + 6ĵ − 12k̂</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "proj", q: "Find the projection of a = 2î + 3ĵ + 2k̂ on b = î + 2ĵ + k̂, and the angle between them.", hint: "a·b/|b|.", why: "", points: [{ p: "a·b = 2 + 6 + 2 = 10", m: 1, k: ["10"] }, { p: "Projection = 10/√6", m: 1, k: ["10/√6"] }, { p: "|a| = √17 ⇒ cos θ = 10/(√17 √6) = 10/√102", m: 1, k: ["√102", "10/√102"] }], model: "<p>a·b = 2 + 6 + 2 = 10, |b| = √6, |a| = √17.</p><p>Projection of a on b = <b>10/√6</b>.</p><p>cos θ = 10/(√17 × √6) = <b>10/√102</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "cross", q: "Find a unit vector perpendicular to both a = î + 2ĵ + 2k̂ and b = 2î − ĵ + 2k̂.", hint: "(a × b)/|a × b|.", why: "", points: [{ p: "a × b = 6î + 2ĵ − 5k̂", m: 1, k: ["6î + 2ĵ − 5k̂", "6i+2j-5k"] }, { p: "|a × b| = √65", m: 1, k: ["√65"] }, { p: "±(6î + 2ĵ − 5k̂)/√65", m: 1, k: ["/√65"] }], model: "<p>a × b = î(4 + 2) − ĵ(2 − 4) + k̂(−1 − 4) = 6î + 2ĵ − 5k̂; |a × b| = √65.</p><p>Required unit vectors: <b>±(6î + 2ĵ − 5k̂)/√65</b>.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "section", q: "Find the position vector of the point R dividing the join of P(î + 2ĵ − k̂) and Q(−î + ĵ + k̂) in the ratio 2 : 1 (a) internally, (b) externally.", hint: "(m q ± n p)/(m ± n).", why: "", points: [{ p: "(a) r = (2q + p)/3", m: 1, k: ["(2q + p)/3"] }, { p: "(a) = (−î + 4ĵ + k̂)/3", m: 1, k: ["(−î + 4ĵ + k̂)/3", "-i+4j+k"] }, { p: "(b) r = 2q − p", m: 1, k: ["2q − p", "2q-p"] }, { p: "(b) = −3î + 0ĵ + 3k̂", m: 1, k: ["−3î + 3k̂", "-3i+3k"] }], model: "<p>(a) r = (2q + p)/3 = (−2î + 2ĵ + 2k̂ + î + 2ĵ − k̂)/3 = <b>(−î + 4ĵ + k̂)/3</b>.</p><p>(b) r = (2q − p)/(2 − 1) = −2î + 2ĵ + 2k̂ − î − 2ĵ + k̂ = <b>−3î + 3k̂</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "area", q: "Find the area of the triangle with vertices A(1, 1, 1), B(1, 2, 3) and C(2, 3, 1).", hint: "½|AB × AC|.", why: "", points: [{ p: "AB = ĵ + 2k̂, AC = î + 2ĵ", m: 1, k: ["ĵ + 2k̂"] }, { p: "AB × AC = −4î + 2ĵ − k̂", m: 1, k: ["−4î + 2ĵ − k̂", "-4i+2j-k"] }, { p: "|AB × AC| = √21", m: 1, k: ["√21"] }, { p: "Area = √21/2 sq units", m: 1, k: ["√21/2"] }], model: "<p>AB = ĵ + 2k̂, AC = î + 2ĵ. AB × AC = −4î + 2ĵ − k̂. |AB × AC| = √(16 + 4 + 1) = √21. Area = <b>√21/2 sq units</b>.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "cross", q: "For a = î + 2ĵ + 2k̂ and b = 2î − ĵ + 2k̂, find (a) a·b and the angle between them, (b) the projection of a on b, (c) a × b, (d) the area of the parallelogram with adjacent sides a and b, and verify |a × b|² = |a|²|b|² − (a·b)².", hint: "Compute each in turn.", why: "", points: [{ p: "(a) a·b = 4, |a| = |b| = 3", m: 1, k: ["4", "3"] }, { p: "(a) θ = cos⁻¹(4/9)", m: 1, k: ["4/9"] }, { p: "(b) Projection = 4/3", m: 1, k: ["4/3"] }, { p: "(c) a × b = 6î + 2ĵ − 5k̂", m: 1, k: ["6î + 2ĵ − 5k̂", "6i+2j-5k"] }, { p: "(d) Area = √65 sq units", m: 1, k: ["√65"] }, { p: "Verify: 65 = 81 − 16 ✓", m: 1, k: ["81 − 16", "65"] }], model: "<p>(a) a·b = 2 − 2 + 4 = 4; |a| = |b| = 3; <b>θ = cos⁻¹(4/9)</b>.</p><p>(b) Projection of a on b = a·b/|b| = <b>4/3</b>.</p><p>(c) a × b = î(4 + 2) − ĵ(2 − 4) + k̂(−1 − 4) = <b>6î + 2ĵ − 5k̂</b>.</p><p>(d) Area = |a × b| = √(36 + 4 + 25) = <b>√65 sq units</b>. Check: |a|²|b|² − (a·b)² = 81 − 16 = 65 ✓.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "dot", q: "A force 3î + 4ĵ (N) moves an object through 2î (m). The work done is:", o: ["6 J", "8 J", "10 J", "14 J"], a: 0, hint: "F·d.", why: "<b>6 J</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "cross", q: "A force F acts at position r; the torque is r × F. For r = î and F = ĵ, the torque is:", o: ["k̂", "−k̂", "0", "î + ĵ"], a: 0, hint: "î × ĵ.", why: "<b>k̂</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "comp", passage: "A hiker walks 3 km east and 4 km north, written as 3î + 4ĵ.", q: "Her distance from the start is:", o: ["5 km", "7 km", "1 km", "12 km"], a: 0, hint: "Magnitude.", why: "<b>5 km</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "add", passage: "She then walks −3î (3 km west).", q: "Her final displacement is:", o: ["4ĵ", "6î + 4ĵ", "−4ĵ", "3î"], a: 0, hint: "Add components.", why: "<b>4ĵ</b> (4 km north)." },
    { id: "q33", t: "case", d: "C", m: 1, c: "dot", passage: "Her first walk 3î + 4ĵ and her final displacement 4ĵ are compared.", q: "The cosine of the angle between them is:", o: ["4/5", "3/5", "0", "1"], a: 0, hint: "16/(5 × 4).", why: "<b>4/5</b>." }
  ],
  find: {
    mcq: [
      { s: "A vector of magnitude exactly 1.", o: ["Unit vector", "Zero vector", "Equal vector", "Position vector"], a: 0, c: "types", d: "E", why: "<b>Unit vector</b>." },
      { s: "b = λa for some scalar λ.", o: ["Collinear vectors", "Perpendicular vectors", "Unit vectors", "Zero vectors"], a: 0, c: "types", d: "M", why: "<b>Collinear</b>." },
      { s: "√(a₁² + a₂² + a₃²).", o: ["Magnitude", "Dot product", "Projection", "Cross product"], a: 0, c: "comp", d: "E", why: "<b>Magnitude</b>." },
      { s: "l² + m² + n² = 1.", o: ["Direction cosines", "Section formula", "Cross product", "Triangle law"], a: 0, c: "comp", d: "M", why: "<b>Direction cosines</b>." },
      { s: "AB + BC = AC.", o: ["Triangle law", "Section formula", "Dot product", "Area"], a: 0, c: "add", d: "E", why: "<b>Triangle law</b>." },
      { s: "Walk east, then west: add components.", o: ["Vector addition", "Cross product", "Projection", "Direction cosines"], a: 0, c: "add", d: "M", why: "<b>Addition</b>." },
      { s: "(m b + n a)/(m + n).", o: ["Section formula", "Projection", "Cross product", "Magnitude"], a: 0, c: "section", d: "E", why: "<b>Section formula</b>." },
      { s: "AB = BC with B common, so A, B, C lie on a line.", o: ["Collinearity of points", "Perpendicularity", "Area", "Projection"], a: 0, c: "section", d: "C", why: "<b>Collinear points</b>." },
      { s: "a₁b₁ + a₂b₂ + a₃b₃.", o: ["Dot product", "Cross product", "Magnitude", "Section formula"], a: 0, c: "dot", d: "E", why: "<b>Dot product</b>." },
      { s: "Work = F·d.", o: ["Dot product", "Cross product", "Triangle law", "Area"], a: 0, c: "dot", d: "M", why: "<b>Dot product</b>." },
      { s: "a·b/|b|.", o: ["Projection", "Angle", "Area", "Unit vector"], a: 0, c: "proj", d: "M", why: "<b>Projection</b>." },
      { s: "Component of a force along a direction.", o: ["Projection", "Cross product", "Section formula", "Zero vector"], a: 0, c: "proj", d: "C", why: "<b>Projection</b>." },
      { s: "Determinant with î, ĵ, k̂ in the first row.", o: ["Cross product", "Dot product", "Projection", "Magnitude"], a: 0, c: "cross", d: "E", why: "<b>Cross product</b>." },
      { s: "Torque r × F.", o: ["Cross product", "Dot product", "Section formula", "Projection"], a: 0, c: "cross", d: "M", why: "<b>Cross product</b>." },
      { s: "|a × b|.", o: ["Area of parallelogram", "Projection", "Dot product", "Magnitude of a"], a: 0, c: "area", d: "E", why: "<b>Area</b>." },
      { s: "½|AB × AC|.", o: ["Area of triangle", "Midpoint", "Angle", "Projection"], a: 0, c: "area", d: "C", why: "<b>Triangle area</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Magnitude 1.", "Types of vectors", "types"], ["l, m, n.", "Components, magnitude and direction cosines", "comp"], ["(a + b)/2.", "Section formula and collinearity", "section"], ["|a||b| cos θ.", "Scalar (dot) product", "dot"], ["a·b/|b|.", "Projection of a vector", "proj"], ["½|AB × AC|.", "Area using the cross product", "area"]] }
    ],
    wrong: [
      { stmts: ["î × ĵ = k̂.", "ĵ × k̂ = î.", "k̂ × ĵ = î.", "î × î = 0."], a: 2, c: "cross", why: "k̂ × ĵ = <b>−î</b>." },
      { stmts: ["a·b = b·a.", "a ⊥ b ⇔ a·b = 0.", "Projection of a on b = a·b/|a|.", "a·a = |a|²."], a: 2, c: "proj", why: "It is <b>a·b/|b|</b>." },
      { stmts: ["|2î + 3ĵ − 6k̂| = 7.", "Midpoint of a and b is (a + b)/2.", "The cross product is a scalar.", "a ∥ b ⇔ a × b = 0."], a: 2, c: "cross", why: "It is a <b>vector</b>." }
    ],
    para: [
      { target: "Scalar (dot) product", c: "dot", sents: ["A trolley was pushed by a slanted force.", "Engineers multiplied matching components of force and displacement and added them to get the work.", "The trolley was blue.", "The shift ended at six."], a: 1, why: "<b>Dot product</b>." },
      { target: "Area using the cross product", c: "area", sents: ["A surveyor recorded three corners of a plot in 3-D.", "She took half the magnitude of AB × AC.", "She carried a red umbrella.", "The plot was near a school."], a: 1, why: "<b>Area</b>." },
      { target: "Section formula and collinearity", c: "section", sents: ["Three poles were marked by position vectors.", "Tara found AB and BC equal, so the poles lay on one line.", "The poles were wooden.", "It was a holiday."], a: 1, why: "<b>Collinearity</b>." }
    ],
    explain: [
      { s: "b × a points opposite to a × b.", o: ["Cross product is anti-commutative", "Dot product is commutative", "They are collinear", "b is a unit vector"], a: 0, c: "cross", why: "<b>Anti-commutative</b>." },
      { s: "(2î + λĵ + k̂)·(î − 2ĵ + 3k̂) = 0 fixes λ.", o: ["Perpendicular vectors have zero dot product", "Parallel vectors", "Unit vectors", "Section formula"], a: 0, c: "dot", why: "<b>Perpendicularity</b>." },
      { s: "The triangle area is half of |AB × AC|.", o: ["The triangle is half the parallelogram", "AB is a unit vector", "The dot product is zero", "The vectors are parallel"], a: 0, c: "area", why: "<b>Half the parallelogram</b>." },
      { s: "Dividing a by |a| gives a vector of length 1.", o: ["Unit vector in the direction of a", "Zero vector", "Projection", "Cross product"], a: 0, c: "comp", why: "<b>Unit vector</b>." }
    ]
  }
});
