/* Printable packs · Class XII Mathematics · Ch 6 Application of Derivatives. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "6", subject: "Mathematics", title: "Application of Derivatives",
...PR.num,
passMeta: "Free printable CBSE Class XII Maths Chapter 6 Application of Derivatives pack for weak students: rate of change, increasing and decreasing functions, local and absolute maxima and minima, word problems, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Maths Application of Derivatives pack for full marks: optimisation word problems, first and second derivative tests, absolute extrema on closed intervals, related rates, traps and HOTS questions with answer key.",
passCard: "For students who find Maths hard: about 4 pages. Rate of change, increasing and decreasing intervals, maxima and minima tests, solved questions (incl. a 5-mark word problem), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: optimisation word problems, derivative tests, absolute extrema, related rates, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.mathPass,
  pages: 4,
  lead: "A rising chapter: <b>6–15 marks</b>. Expect a <b>maxima–minima word problem</b> (5 marks), <b>increasing/decreasing intervals</b> and a <b>rate of change</b> case study.",
  topics: [
    { h: "Rate of change", html: T(["Quantity", "Formula"], [
        ["Circle area A = πr²", "dA/dt = 2πr · dr/dt"],
        ["Circumference C = 2πr", "dC/dt = 2π · dr/dt"],
        ["Cube volume V = s³", "dV/dt = 3s² · ds/dt"],
        ["Sphere volume V = 4/3 πr³", "dV/dt = 4πr² · dr/dt"]
      ]) },
    { h: "Increasing and decreasing", html: T(["Step", "Do"], [
        ["1", "Find f′(x) and factorise"],
        ["2", "Solve f′(x) = 0 (critical points)"],
        ["3", "Mark them on a number line; test the sign of f′ in each part"],
        ["4", "f′ > 0 ⇒ increasing; f′ < 0 ⇒ decreasing"]
      ]) },
    { h: "Local maxima and minima", html: T(["Test", "Rule at critical point c"], [
        ["First derivative", "f′ changes + to − ⇒ max; − to + ⇒ min"],
        ["Second derivative", "f″(c) < 0 ⇒ max; f″(c) > 0 ⇒ min; f″(c) = 0 ⇒ test fails"]
      ]) },
    { h: "Absolute extrema on [a, b]", html: T(["Step", "Do"], [
        ["1", "Find critical points inside (a, b)"],
        ["2", "Evaluate f at critical points and at a and b"],
        ["3", "Largest value = absolute max; smallest = absolute min"]
      ]) }
  ],
  facts: [
    "f′(c) = 0 does <b>not</b> always give an extremum (f(x) = x³ at 0).",
    "A continuous function on a closed interval always has an absolute max and min.",
    "eˣ and log x (x > 0) are increasing on their domains.",
    "In word problems, write the <b>quantity to optimise</b> in <b>one variable</b> first.",
    "Always confirm max or min with f″ or the sign of f′."
  ],
  solved: [
    { t: "Solved 1 · Rate", m: 2, c: "The radius of a circle increases at 0.7 cm/s.",
      q: "Find the rate of increase of its circumference.",
      a: ["C = 2πr ⇒ dC/dt = 2π × 0.7 = <b>1.4π cm/s</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · Intervals", m: 3, c: "f(x) = 2x³ − 3x² − 36x + 7.",
      q: "Find the intervals in which f is increasing or decreasing.",
      a: ["f′(x) = 6x² − 6x − 36 = 6(x − 3)(x + 2); critical points −2, 3. <span class=\"mk\">(1)</span>",
        "Increasing on <b>(−∞, −2) ∪ (3, ∞)</b>; decreasing on <b>(−2, 3)</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Absolute extrema", m: 3, c: "f(x) = 2x³ − 15x² + 36x + 1 on [1, 5].",
      q: "Find the absolute maximum and minimum values.",
      a: ["f′ = 6(x − 2)(x − 3); f(1) = 24, f(2) = 29, f(3) = 28, f(5) = 56. <span class=\"mk\">(2)</span>",
        "Absolute max <b>56</b> at x = 5; absolute min <b>24</b> at x = 1. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Open box (5 marks)", m: 5, c: "Equal squares are cut from the corners of an 18 cm square sheet and the sides folded up to make an open box.",
      q: "Find the side of the square cut for maximum volume, and the volume.",
      a: ["Let the side cut = x. V = x(18 − 2x)². <span class=\"mk\">(1)</span>",
        "V′ = (18 − 2x)² − 4x(18 − 2x) = (18 − 2x)(18 − 6x) = 0 ⇒ x = 3 (x = 9 gives no box). <span class=\"mk\">(2)</span>",
        "V″ = 24x − 144; at x = 3, V″ = −72 < 0 ⇒ max. <span class=\"mk\">(1)</span>",
        "x = <b>3 cm</b>; V = 3 × 12² = <b>432 cm³</b>. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "f(x) = eˣ on R is: (a) decreasing (b) increasing (c) constant (d) neither",
    "Rate of change of area of a circle w.r.t. r at r = 5: (a) 5π (b) 10π (c) 25π (d) 2π",
    "Critical point of f(x) = x² − 4x: (a) 0 (b) 2 (c) 4 (d) −2",
    "If f″(c) < 0 at a critical point c, f has a: (a) local min (b) local max (c) point of inflection (d) no conclusion"
  ],
  practice: [
    { t: "P1 · Cube", m: 2, c: "The side of a cube increases at 3 cm/s. How fast is the volume increasing when the side is 10 cm?", n: 3 },
    { t: "P2 · Intervals", m: 2, c: "Find the intervals in which f(x) = x² − 4x + 6 is increasing or decreasing.", n: 3 },
    { t: "P3 · Local extrema", m: 3, c: "Find the local maximum and minimum values of f(x) = x³ − 6x² + 9x + 15.", n: 4 },
    { t: "P4 · Product", m: 2, c: "Two positive numbers have sum 16. Find them if their product is maximum.", n: 3 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "A closed cylindrical can has volume 250π cm³. Find its radius and height for least surface area.", n: 8 }
  ],
  key: [
    "<b>P1</b> dV/dt = 3s² × 3 = <b>900 cm³/s</b>.",
    "<b>P2</b> f′ = 2x − 4: decreasing on (−∞, 2), increasing on (2, ∞).",
    "<b>P3</b> f′ = 3(x − 1)(x − 3). Local max <b>19</b> at x = 1; local min <b>15</b> at x = 3.",
    "<b>P4</b> P = x(16 − x) ⇒ x = <b>8 and 8</b>; product 64.",
    "<b>P5</b> h = 250/r²; S = 2πr² + 500π/r; S′ = 0 ⇒ r³ = 125 ⇒ <b>r = 5 cm, h = 10 cm</b> (S″ > 0).",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.mathTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter has grown to about 6–15 marks, with a 5-mark optimisation problem and a case study.",
  weights: [
    ["Optimisation word problems", "★★★", "Not proving it is a max (no f″ check)"],
    ["Increasing / decreasing intervals", "★★★", "Using closed brackets at critical points carelessly"],
    ["Local and absolute extrema", "★★★", "Forgetting the end-points"],
    ["Rate of change (case study)", "★★", "Missing units"],
    ["A–R on f′(c) = 0", "★★", "Assuming f′(c) = 0 means extremum"]
  ],
  defs: [
    "<b>Increasing function on I:</b> x₁ < x₂ in I ⇒ f(x₁) ≤ f(x₂) (strictly: <).",
    "<b>Critical point:</b> a point c where f′(c) = 0 or f′(c) does not exist.",
    "<b>Local maximum at c:</b> f(c) ≥ f(x) for all x near c.",
    "<b>Absolute maximum on I:</b> f(c) ≥ f(x) for all x in I.",
    "<b>Point of inflection:</b> a point where the curve changes concavity."
  ],
  traps: [
    ["f′(c) = 0 ⇒ f has an extremum at c.", "<b>False.</b> x³ at 0."],
    ["f′ > 0 on an interval ⇒ f strictly increasing there.", "<b>True.</b>"],
    ["The second derivative test fails when f″(c) = 0.", "<b>True.</b> Use the first derivative test."],
    ["A continuous function on [a, b] has an absolute max and min.", "<b>True.</b>"],
    ["A local maximum is always larger than a local minimum.", "<b>False.</b>"],
    ["e^(−x) is decreasing on R.", "<b>True.</b>"],
    ["Absolute extrema can occur at the end-points.", "<b>True.</b>"],
    ["Rate of change of volume of a sphere is 4πr².", "<b>False.</b> 4πr² · dr/dt (w.r.t. time)."]
  ],
  extra: [
    { h: "Word-problem layout (5 marks)", html: '<p>1. Draw a figure and name the variable. 2. Write the <b>constraint</b> (e.g. volume fixed). 3. Write the quantity to optimise in <b>one variable</b>. 4. Differentiate, put = 0. 5. Prove max or min with f″ or sign change. 6. Answer in words with units.</p>' }
  ],
  bad: "V′ = 0 at x = 3, so the volume is maximum.",
  good: "V′ = (18 − 2x)(18 − 6x) = 0 ⇒ x = 3. <b>V″(3) = −72 < 0</b>, so V is maximum at x = 3. Maximum volume = <b>432 cm³</b>.",
  keywords: "rate of change · related rates · increasing · decreasing · critical point · first derivative test · second derivative test · local maximum · local minimum · absolute maximum · absolute minimum · closed interval · optimisation.",
  hots: [
    { t: "H1 · Ladder", m: 3, c: "A 5 m ladder leans on a wall. The foot slides away at 2 cm/s.",
      q: "How fast does the top slide down when the foot is 4 m from the wall?",
      a: ["x² + y² = 25; at x = 4, y = 3. 2x dx/dt + 2y dy/dt = 0. <span class=\"mk\">(1½)</span>",
        "4(2) + 3 dy/dt = 0 ⇒ dy/dt = <b>−8/3 cm/s</b> (falling at 8/3 cm/s). <span class=\"mk\">(1½)</span>"] },
    { t: "H2 · Parameter", m: 2, c: "f(x) = x² + ax + 1 is increasing on [1, 2].",
      q: "Find the least value of a.",
      a: ["f′ = 2x + a ≥ 0 on [1, 2]; least at x = 1 ⇒ 2 + a ≥ 0 ⇒ <b>a ≥ −2</b>, least a = −2. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Trig maximum", m: 3, c: "f(x) = sin x + cos x on [0, π/2].",
      q: "Find the maximum value.",
      a: ["f′ = cos x − sin x = 0 ⇒ x = π/4. f(0) = 1, f(π/4) = √2, f(π/2) = 1. <span class=\"mk\">(2)</span>", "Max = <b>√2</b> at x = π/4. <span class=\"mk\">(1)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Find two positive numbers x and y with x + y = 60 such that xy³ is maximum.", n: 8 },
    { t: "T2 · Intervals", m: 3, c: "Find the intervals in which f(x) = x³ − 12x is increasing or decreasing.", n: 4 },
    { t: "T3 · MCQ", m: 1, c: "Maximum value of f(x) = 4 − (x − 2)² is: (a) 2 (b) 4 (c) 0 (d) no maximum" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: f(x) = x³ has no local extremum at x = 0. R: f′(0) = 0. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Rate", m: 2, c: "The area of a circle increases at 2 cm²/s. Find the rate of change of the radius when r = 5 cm.", n: 3 }
  ],
  key: [
    "<b>T1</b> f(y) = (60 − y)y³; f′ = y²(180 − 4y) = 0 ⇒ y = 45; f″ < 0. <b>x = 15, y = 45</b>.",
    "<b>T2</b> f′ = 3(x² − 4): increasing on (−∞, −2) ∪ (2, ∞), decreasing on (−2, 2).",
    "<b>T3</b> (b).",
    "<b>T4</b> (b): both true, but f′(0) = 0 does not explain the absence of an extremum (f′ does not change sign).",
    "<b>T5</b> 2 = 2π(5) dr/dt ⇒ dr/dt = <b>1/(5π) cm/s</b>."
  ]
}
});
