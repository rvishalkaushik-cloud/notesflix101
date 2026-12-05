/* Printable packs · Class XII Mathematics · Ch 2 Inverse Trigonometric Functions. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "2", subject: "Mathematics", title: "Inverse Trigonometric Functions",
...PR.num,
passMeta: "Free printable CBSE Class XII Maths Chapter 2 Inverse Trigonometric Functions pack for weak students: domains and principal value branches, principal values, sin⁻¹(sin x) type questions, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Maths Inverse Trigonometric Functions pack for full marks: principal value branches, negative-argument rules, sin⁻¹(sin x) outside the range, domain questions, traps and HOTS questions with answer key.",
passCard: "For students who find Maths hard: about 4 pages. One table of domains and ranges, the negative-argument rules, solved questions, MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: principal branches, sin⁻¹(sin x) outside the range, domain questions, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.mathPass,
  pages: 4,
  lead: "This chapter carries about <b>3 marks</b>, mostly MCQs and 2-mark principal value questions. Learn <b>one table</b> of ranges and the <b>negative-argument rules</b>.",
  topics: [
    { h: "Domain and principal value branch", html: T(["Function", "Domain", "Range (principal branch)"], [
        ["sin⁻¹x", "[−1, 1]", "[−π/2, π/2]"],
        ["cos⁻¹x", "[−1, 1]", "[0, π]"],
        ["tan⁻¹x", "R", "(−π/2, π/2)"],
        ["cot⁻¹x", "R", "(0, π)"],
        ["sec⁻¹x", "R − (−1, 1)", "[0, π] − {π/2}"],
        ["cosec⁻¹x", "R − (−1, 1)", "[−π/2, π/2] − {0}"]
      ]) },
    { h: "Negative argument", html: T(["Rule", "Example"], [
        ["sin⁻¹(−x) = −sin⁻¹x", "sin⁻¹(−1/2) = −π/6"],
        ["tan⁻¹(−x) = −tan⁻¹x", "tan⁻¹(−√3) = −π/3"],
        ["cosec⁻¹(−x) = −cosec⁻¹x", "cosec⁻¹(−2) = −π/6"],
        ["cos⁻¹(−x) = π − cos⁻¹x", "cos⁻¹(−1/2) = 2π/3"],
        ["cot⁻¹(−x) = π − cot⁻¹x", "cot⁻¹(−1) = 3π/4"],
        ["sec⁻¹(−x) = π − sec⁻¹x", "sec⁻¹(−2) = 2π/3"]
      ]) },
    { h: "Standard values to know", html: T(["x", "sin⁻¹x", "cos⁻¹x", "tan⁻¹x"], [
        ["0", "0", "π/2", "0"],
        ["1/2", "π/6", "π/3", "—"],
        ["1/√2", "π/4", "π/4", "—"],
        ["√3/2", "π/3", "π/6", "—"],
        ["1", "π/2", "0", "π/4"],
        ["√3", "—", "—", "π/3"]
      ]) },
    { h: "sin⁻¹(sin x) type", html: T(["Expression", "Equals x only if", "Otherwise"], [
        ["sin⁻¹(sin x)", "x ∈ [−π/2, π/2]", "Find angle in range with the same sine"],
        ["cos⁻¹(cos x)", "x ∈ [0, π]", "Find angle in range with the same cosine"],
        ["tan⁻¹(tan x)", "x ∈ (−π/2, π/2)", "Add or subtract π"]
      ]) }
  ],
  facts: [
    "sin⁻¹x is <b>not</b> (sin x)⁻¹ = 1/sin x.",
    "sin⁻¹x + cos⁻¹x = π/2 and tan⁻¹x + cot⁻¹x = π/2.",
    "sin⁻¹(1/x) = cosec⁻¹x and cos⁻¹(1/x) = sec⁻¹x.",
    "The graph of y = sin⁻¹x is the mirror image of y = sin x (restricted) in the line y = x.",
    "Always check the answer lies in the <b>principal range</b>."
  ],
  solved: [
    { t: "Solved 1 · Principal value", m: 2, c: "Find the principal value of cos⁻¹(−1/2).",
      q: "",
      a: ["cos⁻¹(−x) = π − cos⁻¹x ⇒ π − π/3 = <b>2π/3</b>, which lies in [0, π]. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · Sum", m: 2, c: "Evaluate tan⁻¹(1) + cos⁻¹(−1/2) + sin⁻¹(−1/2).",
      q: "",
      a: ["= π/4 + 2π/3 − π/6 <span class=\"mk\">(1)</span>",
        "= (3π + 8π − 2π)/12 = <b>3π/4</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Domain", m: 2, c: "Find the domain of sin⁻¹(2x − 1).",
      q: "",
      a: ["−1 ≤ 2x − 1 ≤ 1 ⇒ 0 ≤ 2x ≤ 2 ⇒ <b>0 ≤ x ≤ 1</b>, i.e. [0, 1]. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 4 · Outside the range (4 marks)", m: 4, c: "Evaluate: (i) sin⁻¹(sin 3π/5) (ii) cos⁻¹(cos 7π/6) (iii) tan⁻¹(tan 3π/4).",
      q: "",
      a: ["(i) 3π/5 ∉ [−π/2, π/2]; sin(3π/5) = sin(π − 3π/5) = sin(2π/5) ⇒ <b>2π/5</b>. <span class=\"mk\">(1½)</span>",
        "(ii) 7π/6 ∉ [0, π]; cos(7π/6) = cos(2π − 7π/6) = cos(5π/6) ⇒ <b>5π/6</b>. <span class=\"mk\">(1½)</span>",
        "(iii) tan(3π/4) = tan(3π/4 − π) = tan(−π/4) ⇒ <b>−π/4</b>. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "Range of cos⁻¹x is: (a) [−π/2, π/2] (b) [0, π] (c) (0, π) (d) [0, 2π]",
    "Principal value of tan⁻¹(−√3): (a) 2π/3 (b) −π/3 (c) π/3 (d) −π/6",
    "sin⁻¹(sin 2π/3) = (a) 2π/3 (b) π/3 (c) −π/3 (d) π/6",
    "Domain of sec⁻¹x: (a) [−1, 1] (b) R (c) R − (−1, 1) (d) (0, π)"
  ],
  practice: [
    { t: "P1 · Value", m: 1, c: "Find the principal value of cot⁻¹(−1).", n: 2 },
    { t: "P2 · Value", m: 1, c: "Find the principal value of cosec⁻¹(−√2).", n: 2 },
    { t: "P3 · Domain", m: 2, c: "Find the domain of cos⁻¹(x² − 4).", n: 3 },
    { t: "P4 · Sum", m: 2, c: "Evaluate sec⁻¹(2) + cosec⁻¹(2).", n: 3 },
    { t: "P5 · Long answer (4 marks)", m: 4, c: "Evaluate (i) sin⁻¹(sin 13π/7) (ii) cos⁻¹(cos 13π/6) (iii) sin(π/3 − sin⁻¹(−1/2)).", n: 6 }
  ],
  key: [
    "<b>P1</b> π − π/4 = <b>3π/4</b>.",
    "<b>P2</b> <b>−π/4</b>.",
    "<b>P3</b> −1 ≤ x² − 4 ≤ 1 ⇒ 3 ≤ x² ≤ 5 ⇒ <b>[−√5, −√3] ∪ [√3, √5]</b>.",
    "<b>P4</b> π/3 + π/6 = <b>π/2</b>.",
    "<b>P5</b> (i) 13π/7 − 2π = <b>−π/7</b> (ii) 13π/6 − 2π = <b>π/6</b> (iii) sin(π/3 + π/6) = sin(π/2) = <b>1</b>.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (c)"
  ]
},
top: {
  ...PR.mathTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 3 marks: MCQs, assertion–reason and 2-mark principal value questions.",
  weights: [
    ["Principal values with negative arguments", "★★★", "Writing −π/3 for cos⁻¹(−1/2)"],
    ["sin⁻¹(sin x) outside the range", "★★★", "Writing x straight away"],
    ["Domain of composite inverse functions", "★★", "Forgetting to solve both inequalities"],
    ["Ranges and graphs (MCQ)", "★★", "Mixing open and closed brackets"],
    ["Sum/difference of principal values", "★★", "Adding before checking each range"]
  ],
  defs: [
    "<b>Principal value branch:</b> the restricted range in which the inverse trigonometric function is single-valued.",
    "<b>Principal value:</b> the value of an inverse trigonometric function that lies in its principal branch.",
    "<b>sin⁻¹x:</b> the angle θ ∈ [−π/2, π/2] such that sin θ = x, for x ∈ [−1, 1].",
    "<b>cos⁻¹x:</b> the angle θ ∈ [0, π] such that cos θ = x, for x ∈ [−1, 1].",
    "<b>tan⁻¹x:</b> the angle θ ∈ (−π/2, π/2) such that tan θ = x, for x ∈ R."
  ],
  traps: [
    ["sin⁻¹x = 1/sin x.", "<b>False.</b>"],
    ["The range of tan⁻¹x is an open interval.", "<b>True.</b> (−π/2, π/2)."],
    ["cos⁻¹(cos x) = x for every real x.", "<b>False.</b> Only for x ∈ [0, π]."],
    ["sec⁻¹(1/2) is not defined.", "<b>True.</b> 1/2 ∈ (−1, 1)."],
    ["cos⁻¹(−x) = −cos⁻¹x.", "<b>False.</b> π − cos⁻¹x."],
    ["cot⁻¹(−√3) = 5π/6.", "<b>True.</b> π − π/6."],
    ["π/2 is in the range of sec⁻¹x.", "<b>False.</b>"],
    ["sin⁻¹x + cos⁻¹x = π/2 for x ∈ [−1, 1].", "<b>True.</b>"]
  ],
  extra: [
    { h: "Quick method for sin⁻¹(sin x) and cos⁻¹(cos x)", html: '<p>1. Is x already in the principal range? If yes, the answer is x.<br>2. If not, use sin(π − x) = sin x, sin(x − 2π) = sin x for sine; cos(2π − x) = cos x, cos(−x) = cos x for cosine; tan(x ± π) = tan x for tangent.<br>3. Pick the angle that lands <b>inside</b> the principal range.</p>' }
  ],
  bad: "cos⁻¹(cos 7π/6) = 7π/6.",
  good: "7π/6 ∉ [0, π]. cos(7π/6) = cos(2π − 7π/6) = cos(5π/6), and 5π/6 ∈ [0, π]. Hence cos⁻¹(cos 7π/6) = <b>5π/6</b>.",
  keywords: "inverse trigonometric function · principal value · principal value branch · domain · range · sin⁻¹ · cos⁻¹ · tan⁻¹ · cot⁻¹ · sec⁻¹ · cosec⁻¹ · negative argument · sin⁻¹x + cos⁻¹x = π/2 · graph.",
  hots: [
    { t: "H1 · Complement", m: 2, c: "If sin⁻¹x = π/5, find cos⁻¹x.",
      q: "",
      a: ["cos⁻¹x = π/2 − π/5 = <b>3π/10</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Equation", m: 3, c: "Solve sin⁻¹(1 − x) − 2 sin⁻¹x = π/2.",
      q: "",
      a: ["sin⁻¹(1 − x) = π/2 + 2 sin⁻¹x ⇒ 1 − x = cos(2 sin⁻¹x) = 1 − 2x². <span class=\"mk\">(1½)</span>",
        "2x² − x = 0 ⇒ x = 0 or 1/2. Check: x = 1/2 gives π/6 − π/3 ≠ π/2. So <b>x = 0</b>. <span class=\"mk\">(1½)</span>"] },
    { t: "H3 · Largest value", m: 2, c: "Find the maximum value of sin⁻¹x + cos⁻¹x + tan⁻¹x for x ∈ [−1, 1].",
      q: "",
      a: ["= π/2 + tan⁻¹x, greatest at x = 1: π/2 + π/4 = <b>3π/4</b>. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 4 marks", m: 4, c: "Evaluate (i) tan⁻¹(tan 7π/6) (ii) sin⁻¹(sin 5π/6) (iii) cos⁻¹(cos(−π/3)) (iv) sec⁻¹(−2).", n: 6 },
    { t: "T2 · Domain", m: 2, c: "Find the domain of sin⁻¹(x/3 − 1).", n: 3 },
    { t: "T3 · MCQ", m: 1, c: "Principal value of sin⁻¹(sin(−7π/6)): (a) −7π/6 (b) π/6 (c) −π/6 (d) 5π/6" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: cos⁻¹(−1/2) = 2π/3. R: cos⁻¹(−x) = π − cos⁻¹x for x ∈ [−1, 1]. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Value", m: 2, c: "Evaluate cos⁻¹(1/2) + 2 sin⁻¹(1/2).", n: 3 }
  ],
  key: [
    "<b>T1</b> (i) π/6 (ii) π/6 (iii) π/3 (iv) 2π/3.",
    "<b>T2</b> −1 ≤ x/3 − 1 ≤ 1 ⇒ <b>0 ≤ x ≤ 6</b>.",
    "<b>T3</b> sin(−7π/6) = 1/2 ⇒ π/6 → (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> π/3 + π/3 = <b>2π/3</b>."
  ]
}
});
