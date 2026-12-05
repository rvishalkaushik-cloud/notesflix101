/* Printable packs · Class XII Chemistry · Ch 3 Chemical Kinetics. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "3", subject: "Chemistry", title: "Chemical Kinetics",
...PR.num,
passMeta: "Free printable CBSE Class XII Chemistry Chapter 3 Chemical Kinetics pack for weak students: rate of reaction, rate law, order and molecularity, zero and first order integrated equations, half-life and Arrhenius equation, with solved numericals.",
topMeta: "Free printable CBSE Class XII Chemistry Chemical Kinetics pack for full marks: first-order numericals, half-life, units of k, pseudo first order, activation energy from two temperatures, graphs, traps and HOTS questions with answer key.",
passCard: "For students who find Chemistry hard: about 4 pages. Rate law, order, integrated equations, half-life and Arrhenius as tables, solved numericals (incl. a 5-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: first-order and half-life numericals, units of k, pseudo first order, activation energy, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.chemPass,
  pages: 4,
  lead: "This chapter carries about <b>7 marks</b>. Learn the <b>first-order equation</b>, <b>t½ = 0.693/k</b>, <b>units of k</b> and the <b>Arrhenius equation</b>. Most numericals use only these.",
  topics: [
    { h: "Rate and order", html: T(["Term", "Meaning"], [
        ["Rate law", "Rate = k[A]^x[B]^y (found by experiment)"],
        ["Order", "x + y (can be 0, fraction or whole number)"],
        ["Molecularity", "Number of species colliding in an elementary step (1, 2, 3; never 0)"],
        ["Pseudo first order", "Second order but one reactant in large excess"]
      ]) },
    { h: "Integrated equations", html: T(["Order", "Equation", "Half-life"], [
        ["Zero", "[A] = [A]₀ − kt", "t½ = [A]₀/2k"],
        ["First", "k = (2.303/t) log([A]₀/[A])", "t½ = 0.693/k (independent of [A]₀)"]
      ]) },
    { h: "Units of k", html: T(["Order", "Unit"], [
        ["Zero", "mol L⁻¹ s⁻¹"],
        ["First", "s⁻¹"],
        ["Second", "L mol⁻¹ s⁻¹"]
      ]) },
    { h: "Temperature", html: T(["Item", "Formula"], [
        ["Arrhenius equation", "k = A e^(−Ea/RT)"],
        ["Two temperatures", "log(k₂/k₁) = Ea/(2.303R) × (T₂ − T₁)/(T₁T₂)"],
        ["Plot", "ln k vs 1/T: slope = −Ea/R"],
        ["Catalyst", "Lowers Ea; does not change ΔH or K"]
      ]) }
  ],
  facts: [
    "For first order, time for 99.9% completion ≈ <b>10 half-lives</b>.",
    "Remaining after n half-lives = <b>(½)ⁿ</b> of the start.",
    "Rate of most reactions roughly <b>doubles</b> for a 10 K rise.",
    "Order is found by <b>experiment</b>; molecularity is <b>theoretical</b>.",
    "R = 8.314 J K⁻¹ mol⁻¹."
  ],
  solved: [
    { t: "Solved 1 · Unit", m: 1, c: "A first-order reaction.",
      q: "What is the unit of k?",
      a: ["<b>s⁻¹</b> (time⁻¹). <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Half-life", m: 2, c: "A first-order reaction has k = 0.0693 min⁻¹.",
      q: "Find t½.",
      a: ["t½ = 0.693/k = 0.693/0.0693 = <b>10 min</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · From completion", m: 3, c: "A first-order reaction is 75% complete in 30 min.",
      q: "Find t½ and k.",
      a: ["75% = two half-lives (100 → 50 → 25). <span class=\"mk\">(1)</span>", "t½ = <b>15 min</b>. <span class=\"mk\">(1)</span>", "k = 0.693/15 ≈ <b>0.0462 min⁻¹</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · First order (5 marks)", m: 5, c: "A first-order reaction has k = 1.155 × 10⁻³ s⁻¹.",
      q: "Derive the integrated rate equation for a first-order reaction. Find t½ and the time for 90% completion.",
      a: ["−d[A]/dt = k[A] ⇒ ∫d[A]/[A] = −k∫dt. <span class=\"mk\">(1)</span>",
        "ln[A] = −kt + ln[A]₀ ⇒ <b>k = (2.303/t) log([A]₀/[A])</b>. <span class=\"mk\">(2)</span>",
        "t½ = 0.693/1.155 × 10⁻³ = <b>600 s</b>. <span class=\"mk\">(1)</span>",
        "90%: [A]₀/[A] = 10 ⇒ t = 2.303/k ≈ <b>1994 s</b>. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "Order of reaction can be: (a) only whole numbers (b) zero or a fraction too (c) only 1 (d) never zero",
    "Molecularity cannot be: (a) 1 (b) 2 (c) 3 (d) zero",
    "Half-life of a first-order reaction: (a) depends on [A]₀ (b) is independent of [A]₀ (c) is zero (d) doubles each time",
    "A catalyst: (a) raises Ea (b) lowers Ea (c) changes ΔH (d) changes K"
  ],
  practice: [
    { t: "P1 · Order", m: 1, c: "Rate = k[A][B]². Find the overall order.", n: 1 },
    { t: "P2 · Unit", m: 1, c: "Write the unit of k for a second-order reaction.", n: 1 },
    { t: "P3 · Zero order", m: 2, c: "A zero-order reaction has [A]₀ = 0.4 M and k = 0.01 M s⁻¹. Find t½.", n: 2 },
    { t: "P4 · Find order", m: 2, c: "Doubling [A] makes the rate four times. What is the order with respect to A?", n: 2 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Write the Arrhenius equation and explain each term. The rate constant doubles from 300 K to 310 K. Find Ea (R = 8.314 J K⁻¹ mol⁻¹).", n: 8 }
  ],
  key: [
    "<b>P1</b> <b>3</b>.",
    "<b>P2</b> <b>L mol⁻¹ s⁻¹</b>.",
    "<b>P3</b> t½ = 0.4/(2 × 0.01) = <b>20 s</b>.",
    "<b>P4</b> 2ˣ = 4 ⇒ <b>second order</b>.",
    "<b>P5</b> log 2 = Ea/(2.303 × 8.314) × 10/(300 × 310) ⇒ <b>Ea ≈ 53.6 kJ mol⁻¹</b>.",
    "<b>MCQs</b> 1 (b) · 2 (d) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.chemTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. Kinetics carries about 7 marks: a first-order or Arrhenius numerical, order vs molecularity, and units of k.",
  weights: [
    ["First-order numericals and t½", "★★★", "Using ln with 2.303 together"],
    ["Arrhenius / activation energy", "★★★", "Temperature not in kelvin"],
    ["Order vs molecularity", "★★★", "Saying molecularity can be zero"],
    ["Units of k, finding order from data", "★★", "Wrong unit for second order"],
    ["Graphs ([A] vs t, ln[A] vs t)", "★★", "Wrong sign of slope"]
  ],
  defs: [
    "<b>Rate of reaction:</b> change in concentration of a reactant or product per unit time.",
    "<b>Order of reaction:</b> sum of the powers of concentration terms in the rate law.",
    "<b>Molecularity:</b> number of reacting species colliding simultaneously in an elementary step.",
    "<b>Half-life:</b> time in which the concentration of a reactant falls to half its initial value.",
    "<b>Activation energy:</b> the minimum extra energy reactants need to form the activated complex."
  ],
  traps: [
    ["Order and molecularity are always equal.", "<b>False.</b>"],
    ["Molecularity can be fractional.", "<b>False.</b>"],
    ["t½ of a zero-order reaction depends on [A]₀.", "<b>True.</b>"],
    ["A catalyst changes the equilibrium constant.", "<b>False.</b>"],
    ["Hydrolysis of an ester in excess water is pseudo first order.", "<b>True.</b>"],
    ["Unit of k for first order is mol L⁻¹ s⁻¹.", "<b>False.</b> s⁻¹."],
    ["Higher Ea means a faster reaction.", "<b>False.</b> Slower."],
    ["After 3 half-lives, 12.5% of the reactant remains.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Graphs to know", html: T(["Order", "Straight-line plot", "Slope"], [
        ["Zero", "[A] vs t", "−k"], ["First", "ln[A] vs t", "−k"], ["First", "log([A]₀/[A]) vs t", "k/2.303"], ["Arrhenius", "ln k vs 1/T", "−Ea/R"]
      ]) }
  ],
  bad: "k = 2.303/t × ln([A]₀/[A]).",
  good: "Use <b>either</b> k = (1/t) ln([A]₀/[A]) <b>or</b> k = (2.303/t) <b>log</b>([A]₀/[A]). The 2.303 converts ln to log; never use both.",
  keywords: "rate of reaction · rate law · rate constant · order · molecularity · elementary reaction · zero order · first order · pseudo first order · integrated rate equation · half-life · Arrhenius equation · activation energy · frequency factor · catalyst · collision theory.",
  hots: [
    { t: "H1 · Pseudo first order", m: 2, c: "CH₃COOC₂H₅ + H₂O → CH₃COOH + C₂H₅OH (acid catalysed, water in large excess).",
      q: "Why is it first order?",
      a: ["[H₂O] hardly changes, so it is absorbed into k: rate = k′[ester]. It is <b>pseudo first order</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · 99.9%", m: 3, c: "A first-order reaction.",
      q: "Show that 99.9% completion takes about 10 half-lives.",
      a: ["t = (2.303/k) log(1000) = 6.909/k. <span class=\"mk\">(1½)</span>", "t½ = 0.693/k ⇒ t/t½ ≈ <b>10</b>. <span class=\"mk\">(1½)</span>"] },
    { t: "H3 · Graph", m: 2, c: "ln k is plotted against 1/T.",
      q: "What are the slope and intercept?",
      a: ["Slope = <b>−Ea/R</b>; intercept = <b>ln A</b>. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "For a first-order reaction, [A] falls from 0.8 M to 0.2 M in 40 min. Find k and t½. Show that t½ does not depend on [A]₀.", n: 8 },
    { t: "T2 · Unit", m: 1, c: "Give the unit of k for a zero-order reaction.", n: 1 },
    { t: "T3 · MCQ", m: 1, c: "A catalyst changes: (a) activation energy (b) ΔH (c) equilibrium constant (d) ΔG" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: t½ of a first-order reaction does not depend on initial concentration. R: t½ = 0.693/k. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Remaining", m: 1, c: "What percentage of a first-order reactant remains after 3 half-lives?", n: 1 }
  ],
  key: [
    "<b>T1</b> k = (2.303/40) log 4 ≈ <b>0.0347 min⁻¹</b>; t½ = 0.693/k = <b>20 min</b>; [A]₀ cancels in t½ = (2.303/k) log 2.",
    "<b>T2</b> <b>mol L⁻¹ s⁻¹</b>.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> <b>12.5%</b>."
  ]
}
});
