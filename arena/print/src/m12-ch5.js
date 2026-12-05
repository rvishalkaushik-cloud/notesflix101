/* Printable packs · Class XII Mathematics · Ch 5 Continuity and Differentiability. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "5", subject: "Mathematics", title: "Continuity and Differentiability",
...PR.num,
passMeta: "Free printable CBSE Class XII Maths Chapter 5 Continuity and Differentiability pack for weak students: continuity at a point, chain rule, implicit, logarithmic and parametric differentiation, second derivative, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Maths Continuity and Differentiability pack for full marks: finding constants for continuity, x^x type logarithmic differentiation, parametric forms, second-order proofs, traps and HOTS questions with answer key.",
passCard: "For students who find Maths hard: about 4 pages. The continuity test, a derivatives table, and the implicit, log and parametric methods, solved questions (incl. a 5-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: continuity constants, logarithmic and parametric differentiation, second-order proofs, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.mathPass,
  pages: 4,
  lead: "This chapter carries <b>8–10 marks</b>. Expect a <b>continuity constant</b>, an <b>implicit or log differentiation</b>, a <b>parametric</b> question and a <b>second-derivative proof</b>.",
  topics: [
    { h: "Continuity at x = a", html: T(["Step", "Write"], [
        ["Left-hand limit", "LHL = lim (x→a⁻) f(x)"],
        ["Right-hand limit", "RHL = lim (x→a⁺) f(x)"],
        ["Value", "f(a)"],
        ["Continuous if", "LHL = RHL = f(a)"]
      ]) },
    { h: "Derivatives to know", html: T(["f(x)", "f′(x)", "f(x)", "f′(x)"], [
        ["xⁿ", "nxⁿ⁻¹", "sin⁻¹x", "1/√(1 − x²)"],
        ["eˣ", "eˣ", "cos⁻¹x", "−1/√(1 − x²)"],
        ["log x", "1/x", "tan⁻¹x", "1/(1 + x²)"],
        ["sin x", "cos x", "tan x", "sec²x"],
        ["cos x", "−sin x", "sec x", "sec x tan x"]
      ]) },
    { h: "Methods", html: T(["When you see…", "Method"], [
        ["f(g(x))", "Chain rule: f′(g(x)) · g′(x)"],
        ["x and y mixed (x² + xy + y² = 1)", "Implicit: differentiate both sides, collect dy/dx"],
        ["Variable power (x^x, (sin x)^x)", "Take log, then differentiate"],
        ["x = f(t), y = g(t)", "Parametric: dy/dx = (dy/dt)/(dx/dt)"]
      ]) },
    { h: "Second derivative proofs", html: T(["Step", "Tip"], [
        ["Find y′", "Simplify before differentiating again"],
        ["Clear fractions", "Multiply through (e.g. x y′ = …)"],
        ["Differentiate again", "Use product rule on x y′"],
        ["Substitute", "Show the given expression = 0"]
      ]) }
  ],
  facts: [
    "Every <b>differentiable</b> function is continuous, but not every continuous function is differentiable.",
    "|x| is continuous at 0 but <b>not differentiable</b> there.",
    "Polynomials, sin x, cos x, eˣ are continuous everywhere; log x for x > 0.",
    "d/dx(log|x|) = 1/x.",
    "For the greatest integer function [x], there is a break at every integer."
  ],
  solved: [
    { t: "Solved 1 · Find k", m: 3, c: "f(x) = kx + 1 if x ≤ 5; 3x − 5 if x > 5. f is continuous at x = 5.",
      q: "Find k.",
      a: ["LHL = f(5) = 5k + 1; RHL = 15 − 5 = 10. <span class=\"mk\">(2)</span>", "5k + 1 = 10 ⇒ <b>k = 9/5</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Chain rule", m: 2, c: "y = sin(x² + 5).",
      q: "Find dy/dx.",
      a: ["dy/dx = cos(x² + 5) · 2x = <b>2x cos(x² + 5)</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Implicit", m: 3, c: "x² + xy + y² = 100.",
      q: "Find dy/dx.",
      a: ["2x + (y + x dy/dx) + 2y dy/dx = 0. <span class=\"mk\">(2)</span>", "dy/dx = <b>−(2x + y)/(x + 2y)</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Second-order proof (5 marks)", m: 5, c: "y = 3 cos(log x) + 4 sin(log x).",
      q: "Show that x²y″ + xy′ + y = 0.",
      a: ["y′ = [−3 sin(log x) + 4 cos(log x)] / x ⇒ <b>x y′ = −3 sin(log x) + 4 cos(log x)</b>. <span class=\"mk\">(2)</span>",
        "Differentiate: x y″ + y′ = [−3 cos(log x) − 4 sin(log x)] / x = −y/x. <span class=\"mk\">(2)</span>",
        "Multiply by x: <b>x²y″ + xy′ + y = 0</b>. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "d/dx(sin⁻¹x) = (a) 1/√(1 + x²) (b) 1/√(1 − x²) (c) −1/√(1 − x²) (d) 1/(1 + x²)",
    "f(x) = |x| at x = 0 is: (a) differentiable (b) continuous, not differentiable (c) discontinuous (d) neither",
    "d/dx(e^(2x)) = (a) e^(2x) (b) 2e^(2x) (c) e^(2x)/2 (d) 2xe^(2x)",
    "d/dx(log sin x) = (a) tan x (b) cot x (c) 1/sin x (d) cos x"
  ],
  practice: [
    { t: "P1 · Find k", m: 2, c: "f(x) = kx² if x ≤ 2; 3 if x > 2 is continuous at x = 2. Find k.", n: 3 },
    { t: "P2 · Chain rule", m: 2, c: "Differentiate cos(√x).", n: 2 },
    { t: "P3 · Parametric", m: 2, c: "x = at², y = 2at. Find dy/dx.", n: 3 },
    { t: "P4 · Log", m: 3, c: "Differentiate y = x^(sin x).", n: 4 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "y = e^(a cos⁻¹x). Show that (1 − x²)y″ − xy′ − a²y = 0.", n: 8 }
  ],
  key: [
    "<b>P1</b> 4k = 3 ⇒ <b>k = 3/4</b>.",
    "<b>P2</b> <b>−sin√x / (2√x)</b>.",
    "<b>P3</b> dy/dx = 2a/(2at) = <b>1/t</b>.",
    "<b>P4</b> log y = sin x log x ⇒ dy/dx = <b>x^(sin x)[cos x log x + (sin x)/x]</b>.",
    "<b>P5</b> y′ = −ay/√(1 − x²) ⇒ (1 − x²)y′² = a²y². Differentiate: −2xy′² + 2(1 − x²)y′y″ = 2a²yy′; divide by 2y′.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.mathTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 8–10 marks.",
  weights: [
    ["Continuity constants (piecewise)", "★★★", "Using only one side"],
    ["Logarithmic differentiation", "★★★", "d/dx(x^x) = x·x^(x−1)"],
    ["Second-derivative proofs", "★★★", "Not clearing the fraction first"],
    ["Parametric differentiation", "★★", "Inverting dy/dt over dx/dt"],
    ["Continuity vs differentiability (A–R)", "★★", "Saying continuous ⇒ differentiable"]
  ],
  defs: [
    "<b>Continuous at a:</b> lim (x→a) f(x) exists and equals f(a).",
    "<b>Differentiable at a:</b> the left and right derivatives at a exist and are equal.",
    "<b>Implicit function:</b> y defined by an equation in x and y not solved for y.",
    "<b>Logarithmic differentiation:</b> taking logs before differentiating, for products or variable powers.",
    "<b>Parametric form:</b> x and y each given as functions of a parameter t."
  ],
  traps: [
    ["Every continuous function is differentiable.", "<b>False.</b> |x| at 0."],
    ["Every differentiable function is continuous.", "<b>True.</b>"],
    ["d/dx(x^x) = x · x^(x − 1).", "<b>False.</b> x^x(1 + log x)."],
    ["The greatest integer function is discontinuous at every integer.", "<b>True.</b>"],
    ["d/dx(cos⁻¹x) = 1/√(1 − x²).", "<b>False.</b> Negative sign."],
    ["d/dx(log|x|) = 1/x.", "<b>True.</b>"],
    ["Parametric: dy/dx = (dx/dt)/(dy/dt).", "<b>False.</b> (dy/dt)/(dx/dt)."],
    ["A rational function is continuous where its denominator is non-zero.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Simplify first with substitution", html: T(["Expression", "Substitute", "Result"], [
        ["sin⁻¹(2x/(1 + x²)), |x| ≤ 1", "x = tan θ", "2 tan⁻¹x ⇒ 2/(1 + x²)"],
        ["cos⁻¹((1 − x²)/(1 + x²)), 0 ≤ x", "x = tan θ", "2 tan⁻¹x ⇒ 2/(1 + x²)"],
        ["tan⁻¹(2x/(1 − x²)), |x| < 1", "x = tan θ", "2 tan⁻¹x ⇒ 2/(1 + x²)"]
      ]) }
  ],
  bad: "f is continuous at 5 because RHL = 10.",
  good: "LHL = lim (x→5⁻) (kx + 1) = 5k + 1; RHL = lim (x→5⁺) (3x − 5) = 10; f(5) = 5k + 1. For continuity <b>LHL = RHL = f(5)</b> ⇒ 5k + 1 = 10 ⇒ k = 9/5.",
  keywords: "continuity · left-hand limit · right-hand limit · differentiability · chain rule · product rule · quotient rule · implicit differentiation · logarithmic differentiation · parametric · second derivative · inverse trigonometric derivatives.",
  hots: [
    { t: "H1 · Two constants", m: 3, c: "f(x) = ax + 1 if x ≤ 3; bx + 3 if x > 3, continuous at 3.",
      q: "Find the relation between a and b.",
      a: ["3a + 1 = 3b + 3 ⇒ <b>a − b = 2/3</b>. <span class=\"mk\">(3)</span>"] },
    { t: "H2 · Substitute first", m: 3, c: "y = sin⁻¹(2x/(1 + x²)), |x| < 1.",
      q: "Find dy/dx.",
      a: ["Put x = tan θ: 2x/(1 + x²) = sin 2θ, so y = 2θ = 2 tan⁻¹x. <span class=\"mk\">(2)</span>", "dy/dx = <b>2/(1 + x²)</b>. <span class=\"mk\">(1)</span>"] },
    { t: "H3 · Parametric", m: 3, c: "x = a cos³θ, y = a sin³θ.",
      q: "Find dy/dx.",
      a: ["dx/dθ = −3a cos²θ sin θ; dy/dθ = 3a sin²θ cos θ. <span class=\"mk\">(2)</span>", "dy/dx = <b>−tan θ</b>. <span class=\"mk\">(1)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "y = (tan⁻¹x)². Show that (x² + 1)²y″ + 2x(x² + 1)y′ = 2.", n: 8 },
    { t: "T2 · Implicit with logs", m: 3, c: "x^y = e^(x − y). Show dy/dx = log x / (1 + log x)².", n: 5 },
    { t: "T3 · MCQ", m: 1, c: "f(x) = [x] (greatest integer) is discontinuous at: (a) no point (b) all integers (c) x = 0 only (d) all reals" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: |x| is continuous but not differentiable at x = 0. R: Its left derivative −1 ≠ right derivative 1 at 0. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Second derivative", m: 2, c: "Find d²y/dx² for y = x³ log x.", n: 3 }
  ],
  key: [
    "<b>T1</b> y′ = 2 tan⁻¹x/(1 + x²) ⇒ (1 + x²)y′ = 2 tan⁻¹x. Differentiate: (1 + x²)y″ + 2xy′ = 2/(1 + x²); multiply by (1 + x²).",
    "<b>T2</b> y log x = x − y ⇒ y = x/(1 + log x); differentiate by the quotient rule.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> y′ = 3x² log x + x²; y″ = <b>6x log x + 5x</b>."
  ]
}
});
