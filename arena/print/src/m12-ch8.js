/* Printable packs · Class XII Mathematics · Ch 8 Application of Integrals. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "8", subject: "Mathematics", title: "Application of Integrals",
...PR.num,
passMeta: "Free printable CBSE Class XII Maths Chapter 8 Application of Integrals pack for weak students: area under a curve, area of circle and ellipse, area between a line and a parabola, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Maths Application of Integrals pack for full marks: area between two curves, intersection points, symmetry, regions with inequalities, traps and HOTS questions with answer key.",
passCard: "For students who find Maths hard: about 4 pages. Area under curves, circle and ellipse areas, and area between a line and a curve, solved questions (incl. a 5-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: area between curves, intersections, symmetry, regions with inequalities, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.mathPass,
  pages: 4,
  lead: "Every area question follows the same plan: <b>sketch</b>, find the <b>intersection points</b>, write the <b>integral (upper − lower)</b>, then evaluate. Learn the plan.",
  topics: [
    { h: "Area formulas", html: T(["Region", "Area"], [
        ["Under y = f(x) from a to b (above x-axis)", "∫ₐᵇ y dx"],
        ["Between y = f(x) and x-axis, curve below axis", "|∫ₐᵇ y dx|"],
        ["Bounded by x = g(y), y-axis, y = c to d", "∫꜀ᵈ x dy"],
        ["Between two curves", "∫ₐᵇ (upper − lower) dx"]
      ]) },
    { h: "Standard areas", html: T(["Curve", "Area"], [
        ["Circle x² + y² = a²", "πa²"],
        ["Ellipse x²/a² + y²/b² = 1", "πab"],
        ["Parabolas y² = 4ax and x² = 4ay", "16a²/3"],
        ["∫₀ᵃ √(a² − x²) dx", "πa²/4"]
      ]) },
    { h: "The 5-step plan", html: T(["Step", "Do"], [
        ["1", "Sketch the curves and shade the region"],
        ["2", "Solve the equations together for intersection points"],
        ["3", "Decide upper and lower curves (or right and left)"],
        ["4", "Use symmetry if possible (×2 or ×4)"],
        ["5", "Integrate and write the answer in square units"]
      ]) },
    { h: "Useful integral", html: T(["Integral", "Result"], [
        ["∫ √(a² − x²) dx", "(x/2)√(a² − x²) + (a²/2) sin⁻¹(x/a) + C"],
        ["∫ √x dx", "(2/3) x^(3/2) + C"]
      ]) }
  ],
  facts: [
    "Area is always <b>positive</b>; take the modulus of a negative integral.",
    "Split the integral where the curve crosses the x-axis.",
    "A circle and an ellipse are symmetric about both axes: compute one quadrant × 4.",
    "Write the answer in <b>square units</b>.",
    "A neat <b>sketch</b> earns a mark in most marking schemes."
  ],
  solved: [
    { t: "Solved 1 · Under a curve", m: 2, c: "Find the area bounded by y = x², the x-axis and x = 1, x = 2.",
      q: "",
      a: ["∫₁² x² dx = [x³/3]₁² = 8/3 − 1/3 = <b>7/3 sq units</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · Root curve", m: 2, c: "Find the area under y = √x from x = 0 to x = 4.",
      q: "",
      a: ["∫₀⁴ √x dx = [(2/3) x^(3/2)]₀⁴ = (2/3)(8) = <b>16/3 sq units</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Ellipse", m: 3, c: "Find the area of the ellipse x²/16 + y²/9 = 1.",
      q: "",
      a: ["y = (3/4)√(16 − x²); area = 4 ∫₀⁴ (3/4)√(16 − x²) dx. <span class=\"mk\">(1½)</span>",
        "= 3 [ (x/2)√(16 − x²) + 8 sin⁻¹(x/4) ]₀⁴ = 3(8 · π/2) = <b>12π sq units</b>. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 4 · Line and parabola (5 marks)", m: 5, c: "Find the area bounded by y = x² and y = x + 2.",
      q: "",
      a: ["Sketch. Intersections: x² = x + 2 ⇒ x = −1, 2. Line is above the parabola between them. <span class=\"mk\">(2)</span>",
        "Area = ∫₋₁² (x + 2 − x²) dx = [x²/2 + 2x − x³/3]₋₁² <span class=\"mk\">(1)</span>",
        "= (2 + 4 − 8/3) − (1/2 − 2 + 1/3) = 10/3 + 7/6 = <b>9/2 sq units</b>. <span class=\"mk\">(2)</span>"] }
  ],
  mcq: [
    "Area under y = cos x from 0 to π/2: (a) 0 (b) 1 (c) 2 (d) π/2",
    "Area of the ellipse x²/a² + y²/b² = 1: (a) πa² (b) πab (c) 2πab (d) πb²",
    "Area bounded by y = x³, the x-axis, x = −1 and x = 1: (a) 0 (b) 1/4 (c) 1/2 (d) 1",
    "Area of the circle x² + y² = 9: (a) 3π (b) 9π (c) 81π (d) 6π"
  ],
  practice: [
    { t: "P1 · Under a curve", m: 2, c: "Find the area under y = x² from x = 0 to x = 3.", n: 2 },
    { t: "P2 · Parabola", m: 3, c: "Find the area bounded by y² = 4x and the line x = 1.", n: 3 },
    { t: "P3 · Sine", m: 3, c: "Find the area between y = sin x and the x-axis from 0 to 2π.", n: 3 },
    { t: "P4 · Exponential", m: 2, c: "Find the area under y = eˣ from x = 0 to x = 1.", n: 2 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Find the area between the parabolas y² = 4ax and x² = 4ay (a > 0).", n: 8 }
  ],
  key: [
    "<b>P1</b> <b>9 sq units</b>.",
    "<b>P2</b> 2∫₀¹ 2√x dx = <b>8/3 sq units</b>.",
    "<b>P3</b> 2 ∫₀^π sin x dx = <b>4 sq units</b>.",
    "<b>P4</b> <b>e − 1 sq units</b>.",
    "<b>P5</b> Meet at (0, 0) and (4a, 4a); ∫₀^(4a) (√(4ax) − x²/(4a)) dx = <b>16a²/3 sq units</b>.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (c) · 4 (b)"
  ]
},
top: {
  ...PR.mathTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 4–6 marks, usually one area question.",
  weights: [
    ["Area between a line and a curve", "★★★", "Upper and lower curves swapped"],
    ["Area of circle/ellipse by integration", "★★★", "Forgetting × 4"],
    ["Curves crossing the x-axis", "★★", "Not splitting the integral"],
    ["Regions given by inequalities", "★★", "No sketch"],
    ["Intersection points", "★★", "Algebra slips"]
  ],
  defs: [
    "<b>Area under a curve:</b> the area between y = f(x), the x-axis and the lines x = a, x = b.",
    "<b>Area between two curves:</b> ∫ₐᵇ [f(x) − g(x)] dx where f ≥ g on [a, b].",
    "<b>Elementary strip:</b> a thin vertical (or horizontal) rectangle of width dx (or dy).",
    "<b>Symmetric region:</b> a region that is a mirror image about an axis.",
    "<b>Square units:</b> the unit of area."
  ],
  traps: [
    ["The area bounded by y = sin x from 0 to 2π is 0.", "<b>False.</b> 4; the integral is 0."],
    ["Area of an ellipse is πab.", "<b>True.</b>"],
    ["Area is always positive.", "<b>True.</b>"],
    ["Area between curves is ∫(lower − upper).", "<b>False.</b> Upper − lower."],
    ["∫₀ᵃ √(a² − x²) dx = πa²/4.", "<b>True.</b>"],
    ["Intersection points give the limits of integration.", "<b>True.</b>"],
    ["You can skip the sketch in a 5-mark area question.", "<b>False.</b> It carries marks."],
    ["Area between y² = 4ax and x² = 4ay is 16a²/3.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Vertical or horizontal strips?", html: '<p>Use <b>vertical strips</b> (dx) when the region is between two curves y = f(x) and y = g(x). Use <b>horizontal strips</b> (dy) when it is easier to write x in terms of y, e.g. a region bounded by x = y² and a vertical line.</p>' }
  ],
  bad: "Area = ∫₋₁² (x² − x − 2) dx = −9/2.",
  good: "Between x = −1 and 2 the <b>line is above</b> the parabola, so area = ∫₋₁² [(x + 2) − x²] dx = <b>9/2 sq units</b>. Area is never negative.",
  keywords: "area under curve · area between curves · upper curve · lower curve · intersection points · symmetry · circle · ellipse · parabola · vertical strip · horizontal strip · square units · ∫√(a² − x²).",
  hots: [
    { t: "H1 · Inequality region", m: 4, c: "Find the area of {(x, y) : x² + y² ≤ 4, x + y ≥ 2}.",
      q: "",
      a: ["Circle radius 2 cut by the chord from (2, 0) to (0, 2). Area = quarter circle − triangle. <span class=\"mk\">(2)</span>",
        "= π(2²)/4 − ½(2)(2) = <b>π − 2 sq units</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Modulus", m: 3, c: "Find the area bounded by y = |x| and y = 2.",
      q: "",
      a: ["∫₋₂² (2 − |x|) dx = 2∫₀² (2 − x) dx = 2[2x − x²/2]₀² = <b>4 sq units</b>. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Sector", m: 5, c: "Find the area in the first quadrant bounded by the x-axis, y = x and the circle x² + y² = 32.",
      q: "",
      a: ["Line meets circle at (4, 4); circle meets x-axis at (4√2, 0). <span class=\"mk\">(1)</span>",
        "Area = ∫₀⁴ x dx + ∫₄^(4√2) √(32 − x²) dx = 8 + (4π − 8). <span class=\"mk\">(3)</span>",
        "= <b>4π sq units</b> (a sector of angle π/4). <span class=\"mk\">(1)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Find the area bounded by y = x² and y = 4 − x².", n: 8 },
    { t: "T2 · Line", m: 2, c: "Find the area bounded by y = x, the x-axis and x = 2.", n: 2 },
    { t: "T3 · MCQ", m: 1, c: "Area bounded by y = 2x, the x-axis and x = 3: (a) 6 (b) 9 (c) 3 (d) 18" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: The area bounded by y = sin x and the x-axis from 0 to 2π is 0. R: ∫₀^(2π) sin x dx = 0. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Circle", m: 3, c: "Using integration, find the area of the circle x² + y² = 16.", n: 4 }
  ],
  key: [
    "<b>T1</b> Meet at x = ±√2; ∫₋√2^√2 (4 − 2x²) dx = <b>16√2/3 sq units</b>.",
    "<b>T2</b> <b>2 sq units</b>.",
    "<b>T3</b> (b).",
    "<b>T4</b> (d): the area is 4, not 0.",
    "<b>T5</b> 4∫₀⁴ √(16 − x²) dx = <b>16π sq units</b>."
  ]
}
});
