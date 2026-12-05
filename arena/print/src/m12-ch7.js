/* Printable packs · Class XII Mathematics · Ch 7 Integrals. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "7", subject: "Mathematics", title: "Integrals",
...PR.num,
passMeta: "Free printable CBSE Class XII Maths Chapter 7 Integrals pack for weak students: standard integrals, substitution, partial fractions, integration by parts, definite integrals and their properties, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Maths Integrals pack for full marks: ILATE, partial fractions with repeated factors, eˣ(f + f′) form, properties of definite integrals, modulus integrals, traps and HOTS questions with answer key.",
passCard: "For students who find Maths hard: about 4 pages. A standard-integrals table, substitution, partial fractions, by parts and definite-integral properties, solved questions (incl. a 5-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: ILATE, partial fractions, the eˣ(f + f′) form, definite-integral properties, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.mathPass,
  pages: 4,
  lead: "Decide the <b>method</b> first: substitution, partial fractions, or by parts. For definite integrals, look for a <b>property</b> before integrating.",
  topics: [
    { h: "Standard integrals", html: T(["∫ f(x) dx", "Result", "∫ f(x) dx", "Result"], [
        ["xⁿ (n ≠ −1)", "xⁿ⁺¹/(n + 1)", "1/x", "log|x|"],
        ["eˣ", "eˣ", "sec²x", "tan x"],
        ["sin x", "−cos x", "cos x", "sin x"],
        ["1/(1 + x²)", "tan⁻¹x", "1/√(1 − x²)", "sin⁻¹x"],
        ["1/(x² − a²)", "(1/2a) log|(x − a)/(x + a)|", "1/(x² + a²)", "(1/a) tan⁻¹(x/a)"]
      ]) + '\n  <p style="font-size:13px">Add <b>+ C</b> to every indefinite integral.</p>' },
    { h: "Choose the method", html: T(["If the integrand has…", "Method"], [
        ["A function and its derivative (2x and 1 + x²)", "Substitution"],
        ["A rational function with factorable denominator", "Partial fractions"],
        ["A product of two different types (x eˣ, x log x)", "By parts (ILATE)"],
        ["eˣ[f(x) + f′(x)]", "Answer eˣ f(x) + C"]
      ]) },
    { h: "By parts and partial fractions", html: T(["Rule", "Formula"], [
        ["By parts", "∫ u v dx = u ∫v dx − ∫ (u′ ∫v dx) dx"],
        ["ILATE (choose u)", "Inverse trig, Log, Algebraic, Trig, Exponential"],
        ["1/((x − a)(x − b))", "A/(x − a) + B/(x − b)"],
        ["Repeated factor (x − a)²", "A/(x − a) + B/(x − a)²"]
      ]) },
    { h: "Properties of definite integrals", html: T(["Property", "Use"], [
        ["∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx", "sin/(sin + cos) type: add the two forms"],
        ["∫₋ₐᵃ f = 0 if f is odd", "x³, sin x, x cos x"],
        ["∫₋ₐᵃ f = 2∫₀ᵃ f if f is even", "x², cos x, |x|"],
        ["∫ₐᵇ f = ∫ₐᶜ f + ∫꜀ᵇ f", "Modulus and piecewise functions"]
      ]) }
  ],
  facts: [
    "∫ tan x dx = log|sec x| + C; ∫ cot x dx = log|sin x| + C.",
    "∫ sec x dx = log|sec x + tan x| + C.",
    "∫ eˣ[f(x) + f′(x)] dx = eˣ f(x) + C.",
    "Definite integrals have <b>no + C</b>.",
    "Always change the <b>limits</b> when you substitute in a definite integral."
  ],
  solved: [
    { t: "Solved 1 · Substitution", m: 2, c: "∫ 2x/(1 + x²) dx.",
      q: "",
      a: ["Put t = 1 + x², dt = 2x dx ⇒ ∫ dt/t = <b>log(1 + x²) + C</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · By parts", m: 2, c: "∫ x eˣ dx.",
      q: "",
      a: ["u = x, v = eˣ: x eˣ − ∫ eˣ dx = <b>x eˣ − eˣ + C</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Partial fractions", m: 3, c: "∫ dx/((x + 1)(x + 2)).",
      q: "",
      a: ["1/((x + 1)(x + 2)) = 1/(x + 1) − 1/(x + 2). <span class=\"mk\">(1½)</span>",
        "= log|x + 1| − log|x + 2| + C = <b>log|(x + 1)/(x + 2)| + C</b>. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 4 · Property (5 marks)", m: 5, c: "Evaluate I = ∫₀^(π/2) sin x/(sin x + cos x) dx.",
      q: "",
      a: ["Using ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx: I = ∫₀^(π/2) cos x/(cos x + sin x) dx. <span class=\"mk\">(2)</span>",
        "Add: 2I = ∫₀^(π/2) 1 dx = π/2. <span class=\"mk\">(2)</span>",
        "<b>I = π/4</b>. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "∫ eˣ[f(x) + f′(x)] dx = (a) eˣ f′(x) + C (b) eˣ f(x) + C (c) f(x) + C (d) eˣ + C",
    "∫₋₁¹ x³ dx = (a) 1/2 (b) 0 (c) 1/4 (d) 2",
    "∫ sec²x dx = (a) tan x + C (b) sec x + C (c) −tan x + C (d) sec x tan x + C",
    "∫ dx/x = (a) log x + C (b) log|x| + C (c) 1/x² + C (d) x + C"
  ],
  practice: [
    { t: "P1 · Substitution", m: 2, c: "∫ sin³x cos x dx.", n: 2 },
    { t: "P2 · By parts", m: 3, c: "∫ x log x dx.", n: 3 },
    { t: "P3 · Standard", m: 2, c: "∫ dx/(x² − 9).", n: 2 },
    { t: "P4 · Definite", m: 3, c: "∫₀¹ x e^(x²) dx.", n: 3 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "∫ (x² + 1)/((x − 1)²(x + 3)) dx.", n: 8 }
  ],
  key: [
    "<b>P1</b> <b>sin⁴x/4 + C</b>.",
    "<b>P2</b> <b>(x²/2) log x − x²/4 + C</b>.",
    "<b>P3</b> <b>(1/6) log|(x − 3)/(x + 3)| + C</b>.",
    "<b>P4</b> t = x²: ½∫₀¹ eᵗ dt = <b>(e − 1)/2</b>.",
    "<b>P5</b> = 3/(8(x − 1)) + 1/(2(x − 1)²) + 5/(8(x + 3)); integral = <b>(3/8) log|x − 1| − 1/(2(x − 1)) + (5/8) log|x + 3| + C</b>.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (a) · 4 (b)"
  ]
},
top: {
  ...PR.mathTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. Integrals carry about 8–10 marks with Application of Integrals; a definite-integral property question is common.",
  weights: [
    ["Definite integral properties", "★★★", "Not adding the two forms of I"],
    ["Partial fractions", "★★★", "Wrong form for repeated factors"],
    ["By parts (ILATE)", "★★★", "Choosing u badly (eˣ as u)"],
    ["Substitution", "★★", "Not changing limits"],
    ["Modulus integrals", "★★", "Not splitting where the inside changes sign"]
  ],
  defs: [
    "<b>Antiderivative:</b> F is an antiderivative of f if F′(x) = f(x).",
    "<b>Indefinite integral:</b> ∫ f(x) dx = F(x) + C.",
    "<b>Definite integral:</b> ∫ₐᵇ f(x) dx = F(b) − F(a).",
    "<b>Odd function:</b> f(−x) = −f(x).",
    "<b>Even function:</b> f(−x) = f(x)."
  ],
  traps: [
    ["∫ f · g dx = ∫ f dx · ∫ g dx.", "<b>False.</b>"],
    ["∫₋ₐᵃ f(x) dx = 0 when f is odd.", "<b>True.</b>"],
    ["∫ dx/x = log x + C for all x ≠ 0.", "<b>False.</b> log|x| + C."],
    ["d/dx ∫ f(x) dx = f(x).", "<b>True.</b>"],
    ["∫ tan x dx = log|sec x| + C.", "<b>True.</b>"],
    ["A definite integral needs + C.", "<b>False.</b>"],
    ["∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx.", "<b>True.</b>"],
    ["∫₀^(2π) sin x dx gives the area under sin x.", "<b>False.</b> It gives 0; area needs |sin x|."]
  ],
  extra: [
    { h: "Completing the square", html: T(["Form", "Rewrite as", "Then"], [
        ["1/(x² + 4x + 8)", "1/((x + 2)² + 2²)", "(1/2) tan⁻¹((x + 2)/2) + C"],
        ["1/(x² − 6x + 5)", "1/((x − 3)² − 2²)", "(1/4) log|(x − 5)/(x − 1)| + C"],
        ["1/√(2x − x²)", "1/√(1 − (x − 1)²)", "sin⁻¹(x − 1) + C"]
      ]) }
  ],
  bad: "∫ x eˣ dx = (x²/2) eˣ + C.",
  good: "By parts with <b>u = x</b> (algebraic before exponential in ILATE): ∫ x eˣ dx = x eˣ − ∫ 1 · eˣ dx = <b>eˣ(x − 1) + C</b>. Check: d/dx[eˣ(x − 1)] = x eˣ.",
  keywords: "antiderivative · indefinite integral · + C · substitution · partial fractions · integration by parts · ILATE · eˣ(f + f′) · definite integral · properties · odd function · even function · ∫₀ᵃ f(a − x) · completing the square.",
  hots: [
    { t: "H1 · Classic property", m: 5, c: "Evaluate ∫₀^π x sin x/(1 + cos²x) dx.",
      q: "",
      a: ["I = ∫₀^π (π − x) sin x/(1 + cos²x) dx ⇒ 2I = π ∫₀^π sin x/(1 + cos²x) dx. <span class=\"mk\">(2)</span>",
        "Put t = cos x: 2I = π ∫₋₁¹ dt/(1 + t²) = π[tan⁻¹t]₋₁¹ = π(π/2). <span class=\"mk\">(2)</span>",
        "<b>I = π²/4</b>. <span class=\"mk\">(1)</span>"] },
    { t: "H2 · eˣ form", m: 2, c: "∫ eˣ(1/x − 1/x²) dx.",
      q: "",
      a: ["f(x) = 1/x, f′(x) = −1/x² ⇒ <b>eˣ/x + C</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Modulus", m: 3, c: "Evaluate ∫₋₁² |x³ − x| dx.",
      q: "",
      a: ["x³ − x ≥ 0 on [−1, 0] and [1, 2]; ≤ 0 on [0, 1]. Split: 1/4 + 1/4 + 9/4. <span class=\"mk\">(2)</span>", "= <b>11/4</b>. <span class=\"mk\">(1)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Evaluate ∫₀^(π/4) log(1 + tan x) dx.", n: 8 },
    { t: "T2 · Square", m: 2, c: "∫ dx/(x² + 4x + 8).", n: 3 },
    { t: "T3 · MCQ", m: 1, c: "∫₀^(π/2) cos x dx = (a) 0 (b) 1 (c) −1 (d) π/2" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: ∫₋π/2^(π/2) sin⁵x dx = 0. R: sin⁵x is an odd function. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · By parts twice", m: 3, c: "∫ x² eˣ dx.", n: 4 }
  ],
  key: [
    "<b>T1</b> Replace x by π/4 − x: 1 + tan(π/4 − x) = 2/(1 + tan x). So 2I = ∫₀^(π/4) log 2 dx ⇒ <b>I = (π/8) log 2</b>.",
    "<b>T2</b> <b>(1/2) tan⁻¹((x + 2)/2) + C</b>.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> <b>eˣ(x² − 2x + 2) + C</b>."
  ]
}
});
