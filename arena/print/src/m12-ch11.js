/* Printable packs · Class XII Mathematics · Ch 11 Three Dimensional Geometry. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "11", subject: "Mathematics", title: "Three Dimensional Geometry",
...PR.num,
passMeta: "Free printable CBSE Class XII Maths Chapter 11 Three Dimensional Geometry pack for weak students: direction cosines and ratios, equation of a line, angle between lines, shortest distance between skew lines, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Maths 3D Geometry pack for full marks: shortest distance between skew and parallel lines, foot of perpendicular, image of a point, perpendicular lines, traps and HOTS questions with answer key.",
passCard: "For students who find Maths hard: about 4 pages. Direction cosines, line equations, angle between lines and the shortest-distance formula, solved questions (incl. a 5-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: shortest distance, foot of perpendicular, image of a point, perpendicular lines, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.mathPass,
  pages: 4,
  lead: "This chapter carries <b>7–9 marks</b>. The 5-mark favourite is the <b>shortest distance between two skew lines</b> or the <b>foot of the perpendicular</b>. Learn the formula and the layout.",
  topics: [
    { h: "Direction cosines and ratios", html: T(["Item", "Formula"], [
        ["Direction cosines l, m, n", "l² + m² + n² = 1"],
        ["From direction ratios a, b, c", "l = a/√(a² + b² + c²), etc."],
        ["Line through (x₁, y₁, z₁), (x₂, y₂, z₂)", "DRs: x₂ − x₁, y₂ − y₁, z₂ − z₁"],
        ["x-axis", "DCs 1, 0, 0"]
      ]) },
    { h: "Equation of a line", html: T(["Given", "Vector form", "Cartesian form"], [
        ["Point a, direction b", "r = a + λb", "(x − x₁)/a = (y − y₁)/b = (z − z₁)/c"],
        ["Two points a, b", "r = a + λ(b − a)", "(x − x₁)/(x₂ − x₁) = …"]
      ]) },
    { h: "Angle between lines", html: T(["Item", "Formula"], [
        ["cos θ", "|a₁a₂ + b₁b₂ + c₁c₂| / (√(a₁² + b₁² + c₁²) √(a₂² + b₂² + c₂²))"],
        ["Perpendicular", "a₁a₂ + b₁b₂ + c₁c₂ = 0"],
        ["Parallel", "a₁/a₂ = b₁/b₂ = c₁/c₂"]
      ]) },
    { h: "Shortest distance", html: T(["Lines", "Formula"], [
        ["Skew: r = a₁ + λb₁, r = a₂ + μb₂", "|(a₂ − a₁) · (b₁ × b₂)| / |b₁ × b₂|"],
        ["Parallel: r = a₁ + λb, r = a₂ + μb", "|b × (a₂ − a₁)| / |b|"],
        ["Intersecting lines", "Shortest distance = 0"]
      ]) }
  ],
  facts: [
    "<b>Skew lines</b> are neither parallel nor intersecting (they lie in different planes).",
    "To use the Cartesian form, coefficients of x, y, z must be <b>1</b>: rewrite (1 − x)/3 as (x − 1)/(−3).",
    "Any point on (x − x₁)/a = (y − y₁)/b = (z − z₁)/c is (x₁ + aλ, y₁ + bλ, z₁ + cλ).",
    "Foot of perpendicular: make PQ · b = 0 for the general point Q.",
    "Image of P in a line = 2(foot) − P."
  ],
  solved: [
    { t: "Solved 1 · DCs", m: 1, c: "A line has direction ratios 2, −1, −2.",
      q: "Find its direction cosines.",
      a: ["√(4 + 1 + 4) = 3 ⇒ <b>2/3, −1/3, −2/3</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Equation", m: 2, c: "Line through (5, 2, −4) parallel to 3i + 2j − 8k.",
      q: "Write its vector and Cartesian equations.",
      a: ["r = 5i + 2j − 4k + λ(3i + 2j − 8k). <span class=\"mk\">(1)</span>", "<b>(x − 5)/3 = (y − 2)/2 = (z + 4)/(−8)</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Angle", m: 2, c: "(x − 2)/2 = (y − 1)/5 = (z + 3)/(−3) and (x + 2)/(−1) = (y − 4)/8 = (z − 5)/4.",
      q: "Find the angle between the lines.",
      a: ["a₁a₂ + b₁b₂ + c₁c₂ = −2 + 40 − 12 = 26; √38 and 9. <span class=\"mk\">(1)</span>", "<b>θ = cos⁻¹(26/(9√38))</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Shortest distance (5 marks)", m: 5, c: "r = i + 2j + k + λ(i − j + k) and r = 2i − j − k + μ(2i + j + 2k).",
      q: "Find the shortest distance between the lines.",
      a: ["a₂ − a₁ = i − 3j − 2k. <span class=\"mk\">(1)</span>",
        "b₁ × b₂ = |i j k; 1 −1 1; 2 1 2| = −3i + 0j + 3k; |b₁ × b₂| = 3√2. <span class=\"mk\">(2)</span>",
        "(a₂ − a₁) · (b₁ × b₂) = −3 + 0 − 6 = −9. <span class=\"mk\">(1)</span>",
        "SD = |−9| / 3√2 = <b>3/√2 units</b>. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "If l, m, n are direction cosines, l² + m² + n² = (a) 0 (b) 1 (c) 2 (d) 3",
    "Direction cosines of the x-axis: (a) 0, 1, 0 (b) 1, 0, 0 (c) 0, 0, 1 (d) 1, 1, 1",
    "Lines are perpendicular if: (a) a₁/a₂ = b₁/b₂ = c₁/c₂ (b) a₁a₂ + b₁b₂ + c₁c₂ = 0 (c) a₁ + a₂ = 0 (d) none",
    "Skew lines are: (a) parallel (b) intersecting (c) neither parallel nor intersecting (d) the same line"
  ],
  practice: [
    { t: "P1 · DCs", m: 2, c: "Find the direction cosines of the line through (−2, 4, −5) and (1, 2, 3).", n: 3 },
    { t: "P2 · Parallel line", m: 2, c: "Find the Cartesian equation of the line through (−2, 4, −5) parallel to (x + 3)/3 = (y − 4)/5 = (z + 8)/6.", n: 2 },
    { t: "P3 · Perpendicular", m: 3, c: "Find p if (1 − x)/3 = (7y − 14)/(2p) = (z − 3)/2 and (7 − 7x)/(3p) = (y − 5)/1 = (6 − z)/5 are perpendicular.", n: 5 },
    { t: "P4 · Two points", m: 2, c: "Find the vector equation of the line through (1, 2, 3) and (3, 4, 5).", n: 2 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Find the shortest distance between (x + 1)/7 = (y + 1)/(−6) = (z + 1)/1 and (x − 3)/1 = (y − 5)/(−2) = (z − 7)/1.", n: 8 }
  ],
  key: [
    "<b>P1</b> DRs 3, −2, 8; √77 ⇒ <b>3/√77, −2/√77, 8/√77</b>.",
    "<b>P2</b> <b>(x + 2)/3 = (y − 4)/5 = (z + 5)/6</b>.",
    "<b>P3</b> DRs −3, 2p/7, 2 and −3p/7, 1, −5: 9p/7 + 2p/7 − 10 = 0 ⇒ <b>p = 70/11</b>.",
    "<b>P4</b> <b>r = i + 2j + 3k + λ(2i + 2j + 2k)</b>.",
    "<b>P5</b> a₂ − a₁ = 4i + 6j + 8k; b₁ × b₂ = −4i − 6j − 8k; SD = 116/√116 = <b>2√29 units</b>.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (c)"
  ]
},
top: {
  ...PR.mathTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 7–9 marks, often with a 5-mark shortest-distance or foot-of-perpendicular question.",
  weights: [
    ["Shortest distance between skew lines", "★★★", "Sign slip in b₁ × b₂"],
    ["Foot of perpendicular / image of a point", "★★★", "Not using PQ · b = 0"],
    ["Angle and perpendicular lines", "★★★", "Not making x, y, z coefficients 1 first"],
    ["Direction cosines (MCQ)", "★★", "Forgetting the ± sign"],
    ["Parallel-lines distance", "★★", "Using the skew-lines formula"]
  ],
  defs: [
    "<b>Direction cosines:</b> cosines of the angles a line makes with the positive x, y and z axes.",
    "<b>Direction ratios:</b> numbers proportional to the direction cosines.",
    "<b>Skew lines:</b> lines in space that are neither parallel nor intersecting.",
    "<b>Shortest distance:</b> the length of the common perpendicular between two lines.",
    "<b>Foot of perpendicular:</b> the point on a line where the perpendicular from a given point meets it."
  ],
  traps: [
    ["l² + m² + n² = 1 for direction ratios.", "<b>False.</b> Only for direction cosines."],
    ["Shortest distance between intersecting lines is 0.", "<b>True.</b>"],
    ["(1 − x)/3 has direction ratio 3 for x.", "<b>False.</b> −3."],
    ["Lines with DRs 1, 2, 3 and 2, 4, 6 are parallel.", "<b>True.</b>"],
    ["A line making equal angles with the axes has DCs ±1/√3 each.", "<b>True.</b>"],
    ["Parallel lines have a non-zero shortest distance unless they coincide.", "<b>True.</b>"],
    ["Image of P in a line = foot − P.", "<b>False.</b> 2(foot) − P."],
    ["Direction ratios are unique.", "<b>False.</b> Any multiple works."]
  ],
  extra: [
    { h: "Foot of perpendicular: layout", html: '<p>1. General point Q on the line: (x₁ + aλ, y₁ + bλ, z₁ + cλ).<br>2. Direction of PQ = Q − P.<br>3. PQ ⊥ line ⇒ (Q − P) · (a, b, c) = 0 ⇒ find λ.<br>4. Substitute λ to get the foot; length of perpendicular = |PQ|; image = 2Q − P.</p>' }
  ],
  bad: "SD = (a₂ − a₁) · (b₁ × b₂) = −9.",
  good: "SD = <b>|</b>(a₂ − a₁) · (b₁ × b₂)<b>|</b> / |b₁ × b₂| = 9/(3√2) = <b>3/√2 units</b>. A distance is never negative, and you must divide by |b₁ × b₂|.",
  keywords: "direction cosines · direction ratios · l² + m² + n² = 1 · vector equation of line · Cartesian equation · angle between lines · perpendicular lines · parallel lines · skew lines · shortest distance · b₁ × b₂ · foot of perpendicular · image of a point.",
  hots: [
    { t: "H1 · Foot", m: 4, c: "Find the foot of the perpendicular from P(0, 2, 3) to the line (x + 3)/5 = (y − 1)/2 = (z + 4)/3.",
      q: "Also find the image of P.",
      a: ["Q = (5λ − 3, 2λ + 1, 3λ − 4); PQ · (5, 2, 3) = 0 ⇒ 38λ − 38 = 0 ⇒ λ = 1. <span class=\"mk\">(2)</span>",
        "Foot <b>(2, 3, −1)</b>; image = 2(2, 3, −1) − (0, 2, 3) = <b>(4, 4, −5)</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Parallel lines", m: 3, c: "r = i + 2j − 4k + λ(2i + 3j + 6k) and r = 3i + 3j − 5k + μ(2i + 3j + 6k).",
      q: "Find the distance between them.",
      a: ["a₂ − a₁ = 2i + j − k; b × (a₂ − a₁) = −9i + 14j − 4k, magnitude √293. <span class=\"mk\">(2)</span>", "d = <b>√293/7 units</b>. <span class=\"mk\">(1)</span>"] },
    { t: "H3 · Equal angles", m: 2, c: "A line makes equal angles with the three axes.",
      q: "Find its direction cosines.",
      a: ["l = m = n ⇒ 3l² = 1 ⇒ <b>±1/√3, ±1/√3, ±1/√3</b> (same sign). <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Find the foot of the perpendicular from (1, 6, 3) to x/1 = (y − 1)/2 = (z − 2)/3, the length of the perpendicular, and the image of the point.", n: 8 },
    { t: "T2 · Angle", m: 2, c: "Find the angle between x/2 = y/2 = z/1 and (x − 5)/4 = (y − 2)/1 = (z − 3)/8.", n: 3 },
    { t: "T3 · MCQ", m: 1, c: "Direction ratios of (x − 1)/2 = (3 − y)/4 = z: (a) 2, 4, 1 (b) 2, −4, 1 (c) 1, 3, 0 (d) 2, 4, 0" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Lines with DRs 1, 2, 3 and 2, 4, 6 are parallel. R: Their direction ratios are proportional. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Equation", m: 2, c: "Write the vector equation of the line (x − 5)/3 = (y + 4)/7 = (z − 6)/2.", n: 2 }
  ],
  key: [
    "<b>T1</b> Q = (λ, 2λ + 1, 3λ + 2); λ = 1 ⇒ foot <b>(1, 3, 5)</b>; length √13; image <b>(1, 0, 7)</b>.",
    "<b>T2</b> cos θ = 18/(3 × 9) = 2/3 ⇒ <b>θ = cos⁻¹(2/3)</b>.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> <b>r = 5i − 4j + 6k + λ(3i + 7j + 2k)</b>."
  ]
}
});
