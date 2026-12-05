/* Printable packs · Class XII Mathematics · Ch 9 Differential Equations. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "9", subject: "Mathematics", title: "Differential Equations",
...PR.num,
passMeta: "Free printable CBSE Class XII Maths Chapter 9 Differential Equations pack for weak students: order and degree, variable separable, homogeneous and linear differential equations, particular solutions, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Maths Differential Equations pack for full marks: identifying the type, integrating factor, homogeneous substitution y = vx, particular solutions, growth problems, traps and HOTS questions with answer key.",
passCard: "For students who find Maths hard: about 4 pages. Order and degree, and the three solving methods as clue tables, solved questions (incl. a 5-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: choosing the method, integrating factor, y = vx, particular solutions, growth problems, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.mathPass,
  pages: 4,
  lead: "First <b>identify the type</b>: variable separable, homogeneous or linear. Then follow its recipe. Order and degree come as 1-mark questions.",
  topics: [
    { h: "Order and degree", html: T(["Term", "Meaning"], [
        ["Order", "Highest derivative present"],
        ["Degree", "Power of the highest derivative, when the equation is a polynomial in derivatives"],
        ["Degree not defined", "If sin(y′), e^(y′), log(y′) etc. appear"]
      ]) },
    { h: "Identify the type", html: T(["If the equation can be written as…", "Type", "Method"], [
        ["f(y) dy = g(x) dx", "Variable separable", "Integrate both sides"],
        ["dy/dx = F(y/x)", "Homogeneous", "Put y = vx, dy/dx = v + x dv/dx"],
        ["dy/dx + P(x) y = Q(x)", "Linear in y", "IF = e^(∫P dx)"],
        ["dx/dy + P(y) x = Q(y)", "Linear in x", "IF = e^(∫P dy)"]
      ]) },
    { h: "Linear equation recipe", html: T(["Step", "Write"], [
        ["1", "Put in the form dy/dx + Py = Q"],
        ["2", "IF = e^(∫P dx)"],
        ["3", "y × IF = ∫ (Q × IF) dx + C"],
        ["4", "Use the given condition for C (particular solution)"]
      ]) },
    { h: "Solutions", html: T(["Kind", "Meaning"], [
        ["General solution", "Has as many arbitrary constants as the order"],
        ["Particular solution", "Constants fixed by given conditions"]
      ]) }
  ],
  facts: [
    "e^(log f(x)) = f(x): use it to simplify the IF.",
    "If P = 1/x, IF = x; if P = 2/x, IF = x²; if P = cot x, IF = sin x.",
    "A homogeneous function f(x, y) of degree 0 satisfies f(λx, λy) = f(x, y).",
    "Growth/decay dP/dt = kP gives P = P₀e^(kt).",
    "Always add the <b>constant C</b> once, after integrating."
  ],
  solved: [
    { t: "Solved 1 · Order and degree", m: 1, c: "(d²y/dx²)³ + (dy/dx)² + sin(dy/dx) + 1 = 0.",
      q: "Write the order and degree.",
      a: ["Order <b>2</b>; degree <b>not defined</b> (sin(dy/dx) appears). <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Separable", m: 3, c: "dy/dx = (1 + x²)(1 + y²).",
      q: "Solve.",
      a: ["dy/(1 + y²) = (1 + x²) dx. <span class=\"mk\">(1)</span>", "<b>tan⁻¹y = x + x³/3 + C</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Linear", m: 3, c: "dy/dx + 2y = e^(−x).",
      q: "Solve.",
      a: ["P = 2, IF = e^(2x). <span class=\"mk\">(1)</span>", "y e^(2x) = ∫ e^(x) dx = eˣ + C ⇒ <b>y = e^(−x) + C e^(−2x)</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 4 · Homogeneous (5 marks)", m: 5, c: "x² dy/dx = x² + xy + y².",
      q: "Solve.",
      a: ["dy/dx = 1 + y/x + (y/x)²: homogeneous. Put y = vx: v + x dv/dx = 1 + v + v². <span class=\"mk\">(2)</span>",
        "x dv/dx = 1 + v² ⇒ dv/(1 + v²) = dx/x. <span class=\"mk\">(1)</span>",
        "tan⁻¹v = log|x| + C ⇒ <b>tan⁻¹(y/x) = log|x| + C</b>. <span class=\"mk\">(2)</span>"] }
  ],
  mcq: [
    "Order of d³y/dx³ + 2(d²y/dx²)² + y = 0: (a) 2 (b) 3 (c) 1 (d) 6",
    "IF of dy/dx + y/x = x²: (a) e^x (b) x (c) log x (d) 1/x",
    "Degree of (dy/dx)² + y = 0: (a) 1 (b) 2 (c) 0 (d) not defined",
    "Number of arbitrary constants in the general solution of a 3rd order DE: (a) 0 (b) 1 (c) 2 (d) 3"
  ],
  practice: [
    { t: "P1 · Order and degree", m: 1, c: "Find the order and degree of d²y/dx² + 3(dy/dx)² = 0.", n: 2 },
    { t: "P2 · Separable", m: 2, c: "Solve dy/dx = e^(x + y).", n: 3 },
    { t: "P3 · Linear", m: 3, c: "Solve x dy/dx + 2y = x².", n: 4 },
    { t: "P4 · Particular", m: 2, c: "Solve dy/dx = 2x, given y = 1 when x = 0.", n: 2 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Solve dy/dx + y/x = x², given y = 1 when x = 1.", n: 8 }
  ],
  key: [
    "<b>P1</b> Order 2, degree 1.",
    "<b>P2</b> e^(−y) dy = eˣ dx ⇒ <b>−e^(−y) = eˣ + C</b>.",
    "<b>P3</b> dy/dx + 2y/x = x; IF = x²; y x² = x⁴/4 + C ⇒ <b>y = x²/4 + C/x²</b>.",
    "<b>P4</b> <b>y = x² + 1</b>.",
    "<b>P5</b> IF = x; xy = x⁴/4 + C; C = 3/4 ⇒ <b>y = x³/4 + 3/(4x)</b>.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (d)"
  ]
},
top: {
  ...PR.mathTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 2–5 marks: a linear or homogeneous equation, plus order/degree MCQs.",
  weights: [
    ["Linear equations (IF)", "★★★", "Not putting the equation in standard form first"],
    ["Homogeneous equations", "★★★", "Forgetting dy/dx = v + x dv/dx"],
    ["Order and degree (MCQ)", "★★★", "Giving a degree when sin(y′) appears"],
    ["Variable separable", "★★", "Losing the modulus in log"],
    ["Particular solutions", "★★", "Not finding C"]
  ],
  defs: [
    "<b>Differential equation:</b> an equation involving derivatives of a dependent variable with respect to an independent variable.",
    "<b>Order:</b> the order of the highest derivative in the equation.",
    "<b>Degree:</b> the highest power of the highest-order derivative, when the equation is a polynomial in derivatives.",
    "<b>General solution:</b> a solution containing as many arbitrary constants as the order.",
    "<b>Integrating factor:</b> e^(∫P dx) for the linear equation dy/dx + Py = Q."
  ],
  traps: [
    ["Degree of y″ + sin(y′) = 0 is 1.", "<b>False.</b> Not defined."],
    ["IF of dy/dx + y cot x = Q is sin x.", "<b>True.</b>"],
    ["A 2nd order DE has two arbitrary constants in its general solution.", "<b>True.</b>"],
    ["dy/dx = (x + y)/x is homogeneous.", "<b>True.</b>"],
    ["IF of dy/dx − y = sin x is eˣ.", "<b>False.</b> e^(−x)."],
    ["Order can be a fraction.", "<b>False.</b>"],
    ["y = eˣ + 1 is a solution of y″ − y′ = 0.", "<b>True.</b>"],
    ["Degree is always defined.", "<b>False.</b>"]
  ],
  extra: [
    { h: "When the equation is linear in x", html: '<p>If dy/dx = 1/(something with x), flip it: dx/dy + P(y) x = Q(y). Then IF = e^(∫P dy) and x × IF = ∫ Q × IF dy + C. Example: (x + 2y²) dy/dx = y ⇒ dx/dy − x/y = 2y.</p>' }
  ],
  bad: "IF = e^(∫ 2/x) = 2x.",
  good: "IF = e^(∫ 2/x dx) = e^(2 log x) = e^(log x²) = <b>x²</b>. Then y·x² = ∫ x · x² dx = x⁴/4 + C.",
  keywords: "differential equation · order · degree · general solution · particular solution · variable separable · homogeneous · y = vx · linear · integrating factor · e^(∫P dx) · growth and decay.",
  hots: [
    { t: "H1 · Particular solution", m: 5, c: "dy/dx + y cot x = 2x + x² cot x, y(π/2) = 0.",
      q: "Solve.",
      a: ["IF = e^(∫cot x dx) = sin x. <span class=\"mk\">(1)</span>",
        "y sin x = ∫ (2x sin x + x² cos x) dx = x² sin x + C. <span class=\"mk\">(2)</span>",
        "y(π/2) = 0 ⇒ C = −π²/4 ⇒ <b>y = x² − (π²/4) cosec x</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Verify", m: 2, c: "Verify that y = eˣ + 1 is a solution of y″ − y′ = 0.",
      q: "",
      a: ["y′ = eˣ, y″ = eˣ ⇒ y″ − y′ = 0. Verified. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Growth", m: 3, c: "A population grows at a rate proportional to its size and doubles in 25 years.",
      q: "In how many years will it triple?",
      a: ["P = P₀e^(kt); e^(25k) = 2 ⇒ k = (log 2)/25. <span class=\"mk\">(1½)</span>",
        "3 = e^(kt) ⇒ t = 25 log 3 / log 2 ≈ <b>39.6 years</b>. <span class=\"mk\">(1½)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Solve (1 + x²) dy/dx + 2xy = 1/(1 + x²), given y = 0 when x = 0.", n: 8 },
    { t: "T2 · Separable", m: 2, c: "Solve dy/dx = (1 + y²)/(1 + x²).", n: 3 },
    { t: "T3 · MCQ", m: 1, c: "IF of dy/dx − y = sin x: (a) eˣ (b) e^(−x) (c) sin x (d) cos x" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: The degree of (y″)² + sin(y′) = 0 is not defined. R: The equation is not a polynomial in its derivatives. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Separable", m: 2, c: "Solve dy/dx = x/y.", n: 2 }
  ],
  key: [
    "<b>T1</b> dy/dx + 2xy/(1 + x²) = 1/(1 + x²)²; IF = 1 + x²; y(1 + x²) = tan⁻¹x + C; C = 0 ⇒ <b>y = tan⁻¹x/(1 + x²)</b>.",
    "<b>T2</b> <b>tan⁻¹y = tan⁻¹x + C</b>.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> y dy = x dx ⇒ <b>y² − x² = C</b>."
  ]
}
});
