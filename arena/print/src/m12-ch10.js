/* Printable packs · Class XII Mathematics · Ch 10 Vector Algebra. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "10", subject: "Mathematics", title: "Vector Algebra",
...PR.num,
passMeta: "Free printable CBSE Class XII Maths Chapter 10 Vector Algebra pack for weak students: magnitude, unit vectors, section formula, dot product, angle and projection, cross product and area, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Maths Vector Algebra pack for full marks: projections, perpendicular unit vectors, area of triangle and parallelogram, collinearity, |a + b| type results, traps and HOTS questions with answer key.",
passCard: "For students who find Maths hard: about 4 pages. Dot and cross product rules, angle, projection and area formulas, solved questions, MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: projections, perpendicular unit vectors, areas, collinearity and |a ± b| results, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.mathPass,
  pages: 4,
  lead: "Vectors carry about <b>5–6 marks</b> in short questions. Learn the <b>dot product</b> (angle, projection, perpendicular) and the <b>cross product</b> (area, perpendicular vector).",
  topics: [
    { h: "Basics", html: T(["Item", "Formula"], [
        ["a = a₁i + a₂j + a₃k", "|a| = √(a₁² + a₂² + a₃²)"],
        ["Unit vector", "â = a/|a|"],
        ["AB (from A to B)", "Position vector of B − position vector of A"],
        ["Section formula (m : n, internal)", "(m b + n a)/(m + n)"]
      ]) },
    { h: "Dot product", html: T(["Use", "Formula"], [
        ["Definition", "a · b = |a||b| cos θ = a₁b₁ + a₂b₂ + a₃b₃"],
        ["Angle", "cos θ = a · b / (|a||b|)"],
        ["Projection of a on b", "a · b / |b|"],
        ["Perpendicular", "a · b = 0"],
        ["i · i = j · j = k · k = 1", "i · j = j · k = k · i = 0"]
      ]) },
    { h: "Cross product", html: T(["Use", "Formula"], [
        ["Definition", "a × b = |a||b| sin θ n̂ (determinant of i, j, k / a / b)"],
        ["Area of parallelogram (sides a, b)", "|a × b|"],
        ["Area of triangle ABC", "½ |AB × AC|"],
        ["Unit vector ⊥ to a and b", "±(a × b)/|a × b|"],
        ["i × j = k, j × k = i, k × i = j", "b × a = −(a × b)"]
      ]) },
    { h: "Collinear and parallel", html: T(["Condition", "Test"], [
        ["a ∥ b", "a = λb or a × b = 0"],
        ["A, B, C collinear", "AB = λ BC"]
      ]) }
  ],
  facts: [
    "The <b>zero vector</b> has magnitude 0 and arbitrary direction.",
    "|a × b|² + (a · b)² = |a|²|b|².",
    "|a + b|² = |a|² + |b|² + 2 a · b.",
    "If |a + b| = |a − b| then a ⊥ b.",
    "Direction cosines of a: (a₁, a₂, a₃)/|a|."
  ],
  solved: [
    { t: "Solved 1 · Unit vector", m: 2, c: "a = 2i − j + 2k.",
      q: "Find |a| and the unit vector along a.",
      a: ["|a| = √(4 + 1 + 4) = <b>3</b>; â = <b>(2i − j + 2k)/3</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · Angle", m: 2, c: "a = i + 2j + 3k, b = 3i − 2j + k.",
      q: "Find the angle between them.",
      a: ["a · b = 3 − 4 + 3 = 2; |a| = |b| = √14. <span class=\"mk\">(1)</span>", "cos θ = 2/14 = 1/7 ⇒ <b>θ = cos⁻¹(1/7)</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Projection", m: 2, c: "a = 2i + 3j + 2k, b = i + 2j + k.",
      q: "Find the projection of a on b.",
      a: ["a · b = 2 + 6 + 2 = 10; |b| = √6 ⇒ projection = <b>10/√6</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 4 · Area (long answer, 4 marks)", m: 4, c: "A(1, 1, 2), B(2, 3, 5), C(1, 5, 5).",
      q: "Find the area of triangle ABC.",
      a: ["AB = i + 2j + 3k, AC = 4j + 3k. <span class=\"mk\">(1)</span>",
        "AB × AC = (6 − 12)i − (3 − 0)j + (4 − 0)k = −6i − 3j + 4k. <span class=\"mk\">(2)</span>",
        "Area = ½ √(36 + 9 + 16) = <b>½ √61 sq units</b>. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "i · i = (a) 0 (b) 1 (c) i (d) k",
    "i × j = (a) k (b) −k (c) 0 (d) 1",
    "If a · b = 0 for non-zero a, b, they are: (a) parallel (b) perpendicular (c) equal (d) collinear",
    "|a × b| equals the area of the: (a) triangle on a, b (b) parallelogram on a, b (c) square (d) circle"
  ],
  practice: [
    { t: "P1 · Unit vector", m: 1, c: "Find the unit vector along 3i + 4k.", n: 2 },
    { t: "P2 · Perpendicular", m: 2, c: "Find λ if 2i + λj + k is perpendicular to i − 2j + 3k.", n: 2 },
    { t: "P3 · Parallelogram", m: 3, c: "Find the area of the parallelogram with adjacent sides i − j + 3k and 2i − 7j + k.", n: 4 },
    { t: "P4 · Section", m: 2, c: "Find the position vector of the point dividing the join of 2a + b and a − 3b internally in the ratio 1 : 2.", n: 3 },
    { t: "P5 · Long answer (4 marks)", m: 4, c: "|a| = 2, |b| = 3, a · b = 4. Find |a − b| and |a × b|.", n: 5 }
  ],
  key: [
    "<b>P1</b> <b>(3i + 4k)/5</b>.",
    "<b>P2</b> 2 − 2λ + 3 = 0 ⇒ <b>λ = 5/2</b>.",
    "<b>P3</b> Cross = 20i + 5j − 5k; area = √450 = <b>15√2 sq units</b>.",
    "<b>P4</b> [1(a − 3b) + 2(2a + b)]/3 = <b>(5a − b)/3</b>.",
    "<b>P5</b> |a − b|² = 4 + 9 − 8 = 5 ⇒ <b>√5</b>; |a × b|² = 36 − 16 = 20 ⇒ <b>2√5</b>.",
    "<b>MCQs</b> 1 (b) · 2 (a) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.mathTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. Vectors carry about 5–6 marks, mostly 2–3 mark questions and MCQs.",
  weights: [
    ["Angle and projection (dot product)", "★★★", "Dividing by |a| instead of |b| for projection on b"],
    ["Area by cross product", "★★★", "Forgetting ½ for a triangle"],
    ["Unit vector perpendicular to two vectors", "★★★", "Missing ±"],
    ["|a ± b| results", "★★", "Dropping the 2a · b term"],
    ["Collinearity and section formula", "★★", "Wrong direction of AB"]
  ],
  defs: [
    "<b>Vector:</b> a quantity with magnitude and direction.",
    "<b>Unit vector:</b> a vector of magnitude 1.",
    "<b>Scalar (dot) product:</b> a · b = |a||b| cos θ.",
    "<b>Vector (cross) product:</b> a × b = |a||b| sin θ n̂, where n̂ is perpendicular to a and b (right-hand rule).",
    "<b>Projection of a on b:</b> the length a · b / |b|."
  ],
  traps: [
    ["a · b = b · a.", "<b>True.</b>"],
    ["a × b = b × a.", "<b>False.</b> b × a = −(a × b)."],
    ["i × i = 0.", "<b>True.</b>"],
    ["|a × b| = |a||b| cos θ.", "<b>False.</b> sin θ."],
    ["Projection of a on b = a · b / |b|.", "<b>True.</b>"],
    ["The zero vector has a definite direction.", "<b>False.</b> Arbitrary."],
    ["a × b = 0 for non-zero vectors ⇒ a ∥ b.", "<b>True.</b>"],
    ["Area of triangle ABC = |AB × AC|.", "<b>False.</b> ½|AB × AC|."]
  ],
  extra: [
    { h: "Cross product by determinant", html: '<p>a × b = | i j k ; a₁ a₂ a₃ ; b₁ b₂ b₃ | = (a₂b₃ − a₃b₂) i − (a₁b₃ − a₃b₁) j + (a₁b₂ − a₂b₁) k.<br>Watch the <b>minus sign</b> on the j term.</p>' }
  ],
  bad: "Area of triangle = |AB × AC| = √61.",
  good: "Area of triangle = <b>½</b>|AB × AC| = ½√61 sq units. (|AB × AC| alone is the area of the parallelogram.)",
  keywords: "vector · magnitude · unit vector · position vector · section formula · dot product · angle · projection · perpendicular · cross product · area of parallelogram · area of triangle · right-hand rule · collinear · direction cosines.",
  hots: [
    { t: "H1 · Proof", m: 2, c: "|a + b| = |a − b|.",
      q: "Show that a ⊥ b.",
      a: ["Square: |a|² + |b|² + 2a · b = |a|² + |b|² − 2a · b ⇒ 4a · b = 0 ⇒ <b>a ⊥ b</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Triangle of vectors", m: 3, c: "a + b + c = 0, |a| = 3, |b| = 5, |c| = 7.",
      q: "Find the angle between a and b.",
      a: ["c = −(a + b) ⇒ 49 = 9 + 25 + 2a · b ⇒ a · b = 15/2. <span class=\"mk\">(2)</span>", "cos θ = (15/2)/15 = ½ ⇒ <b>θ = 60°</b>. <span class=\"mk\">(1)</span>"] },
    { t: "H3 · Collinear", m: 2, c: "A(1, 2, 7), B(2, 6, 3), C(3, 10, −1).",
      q: "Show that A, B, C are collinear.",
      a: ["AB = i + 4j − 4k = BC ⇒ AB ∥ BC with B common ⇒ <b>collinear</b>. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 4 marks", m: 4, c: "a = i + j + k, b = i + 2j + 3k. Find a unit vector perpendicular to both a + b and a − b.", n: 6 },
    { t: "T2 · Angle", m: 2, c: "Find the angle between i − 2j + 3k and 3i − 2j + k.", n: 3 },
    { t: "T3 · MCQ", m: 1, c: "(i × j) · k = (a) 0 (b) 1 (c) −1 (d) k" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: i × j = k. R: i, j, k form a right-handed system. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Angle", m: 2, c: "|a| = √3, |b| = 2, a · b = √6. Find the angle between a and b.", n: 2 }
  ],
  key: [
    "<b>T1</b> (a + b) × (a − b) = −2i + 4j − 2k; unit vector = <b>±(−i + 2j − k)/√6</b>.",
    "<b>T2</b> cos θ = 10/14 = 5/7 ⇒ <b>θ = cos⁻¹(5/7)</b>.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> cos θ = √6/(2√3) = 1/√2 ⇒ <b>π/4</b>."
  ]
}
});
