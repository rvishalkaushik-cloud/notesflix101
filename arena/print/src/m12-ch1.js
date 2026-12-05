/* Printable packs · Class XII Mathematics · Ch 1 Relations and Functions. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "1", subject: "Mathematics", title: "Relations and Functions",
...PR.num,
passMeta: "Free printable CBSE Class XII Maths Chapter 1 Relations and Functions pack for weak students: reflexive, symmetric, transitive and equivalence relations, equivalence classes, one-one and onto functions, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Maths Relations and Functions pack for full marks: proving equivalence relations, equivalence classes, bijections, counting relations and functions, traps and HOTS questions with answer key.",
passCard: "For students who find Maths hard: about 4 pages. The tests for each type of relation and for one-one and onto functions, solved questions (incl. a 5-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: equivalence proofs, equivalence classes, bijections, counting formulas, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.mathPass,
  pages: 4,
  lead: "Board papers almost always ask you to <b>prove a relation is an equivalence relation</b> or a <b>function is one-one and onto</b>. Learn the <b>tests</b> below and write them in the same order every time.",
  topics: [
    { h: "Types of relations (R on set A)", html: T(["Type", "Test to write"], [
        ["Reflexive", "(a, a) ∈ R for every a ∈ A"],
        ["Symmetric", "(a, b) ∈ R ⇒ (b, a) ∈ R"],
        ["Transitive", "(a, b) ∈ R and (b, c) ∈ R ⇒ (a, c) ∈ R"],
        ["Equivalence", "Reflexive + symmetric + transitive"],
        ["Empty / universal", "R = φ / R = A × A"]
      ]) },
    { h: "Equivalence class", html: T(["Idea", "Example"], [
        ["[a] = all elements related to a", "R: a − b divisible by 3 on Z"],
        ["Classes never overlap", "[0] = {…, −3, 0, 3, 6, …}"],
        ["Together they cover A", "[1] = {…, −2, 1, 4, …}, [2] = {…, −1, 2, 5, …}"]
      ]) },
    { h: "One-one and onto", html: T(["Property", "How to prove"], [
        ["One-one (injective)", "Assume f(x₁) = f(x₂), show x₁ = x₂"],
        ["Not one-one", "Find x₁ ≠ x₂ with f(x₁) = f(x₂)"],
        ["Onto (surjective)", "Take any y in codomain, solve y = f(x), show x is in the domain"],
        ["Bijective", "One-one and onto"]
      ]) },
    { h: "Counting (A has m elements, B has n)", html: T(["Count", "Formula"], [
        ["Relations from A to B", "2^(mn)"],
        ["Functions from A to B", "n^m"],
        ["One-one functions (m ≤ n)", "ⁿPₘ"],
        ["Bijections from A to A", "m!"]
      ]) }
  ],
  facts: [
    "The <b>universal relation</b> on any set is an equivalence relation.",
    "The <b>empty relation</b> on a non-empty set is symmetric and transitive but <b>not reflexive</b>.",
    "f(x) = x² on R is <b>neither one-one nor onto</b>.",
    "f(x) = x³ and f(x) = ax + b (a ≠ 0) on R are <b>bijective</b>.",
    "For a finite set A, a function A → A is one-one <b>if and only if</b> it is onto."
  ],
  solved: [
    { t: "Solved 1 · Equivalence", m: 3, c: "R on Z is defined by (a, b) ∈ R if a − b is divisible by 3.",
      q: "Show that R is an equivalence relation and write [0].",
      a: ["<b>Reflexive:</b> a − a = 0 is divisible by 3. <b>Symmetric:</b> if 3 | (a − b) then 3 | (b − a). <span class=\"mk\">(1)</span>",
        "<b>Transitive:</b> a − b = 3k, b − c = 3m ⇒ a − c = 3(k + m). So R is an equivalence relation. <span class=\"mk\">(1)</span>",
        "[0] = {…, −6, −3, 0, 3, 6, …}. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Bijective", m: 3, c: "f : R → R, f(x) = 3x − 5.",
      q: "Show that f is one-one and onto.",
      a: ["<b>One-one:</b> 3x₁ − 5 = 3x₂ − 5 ⇒ x₁ = x₂. <span class=\"mk\">(1½)</span>",
        "<b>Onto:</b> for any y ∈ R, x = (y + 5)/3 ∈ R and f(x) = y. Hence f is bijective. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 3 · Neither", m: 2, c: "f : R → R, f(x) = x².",
      q: "Show that f is neither one-one nor onto.",
      a: ["f(−1) = f(1) = 1 but −1 ≠ 1, so <b>not one-one</b>. <span class=\"mk\">(1)</span>",
        "−1 ∈ R has no pre-image since x² ≥ 0, so <b>not onto</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Classes (5 marks)", m: 5, c: "A = {1, 2, 3, 4, 5}; R = {(a, b) : |a − b| is even}.",
      q: "Show that R is an equivalence relation. Find the equivalence classes.",
      a: ["<b>Reflexive:</b> |a − a| = 0, even. <span class=\"mk\">(1)</span>",
        "<b>Symmetric:</b> |a − b| = |b − a|. <span class=\"mk\">(1)</span>",
        "<b>Transitive:</b> |a − b| even and |b − c| even ⇒ a, b, c all odd or all even ⇒ |a − c| even. <span class=\"mk\">(1½)</span>",
        "Classes: <b>{1, 3, 5}</b> and <b>{2, 4}</b>; no element of one is related to any of the other. <span class=\"mk\">(1½)</span>"] }
  ],
  mcq: [
    "Number of relations on a set with 2 elements: (a) 4 (b) 8 (c) 16 (d) 2",
    "R = {(1,1), (2,2), (3,3), (1,2)} on {1, 2, 3} is: (a) symmetric (b) reflexive and transitive (c) equivalence (d) none",
    "f : N → N, f(x) = 2x is: (a) one-one, not onto (b) onto, not one-one (c) bijective (d) neither",
    "Number of bijections from {1, 2, 3} to itself: (a) 3 (b) 6 (c) 9 (d) 27"
  ],
  practice: [
    { t: "P1 · Check", m: 3, c: "Check whether R = {(a, b) : a ≤ b} on R is reflexive, symmetric and transitive.", n: 4 },
    { t: "P2 · Not onto", m: 2, c: "Show that f : N → N, f(x) = x + 1 is one-one but not onto.", n: 3 },
    { t: "P3 · Lines", m: 3, c: "L₁ R L₂ if L₁ ∥ L₂ (lines in a plane). Show R is an equivalence relation and find all lines related to y = 2x + 4.", n: 4 },
    { t: "P4 · Bijective", m: 3, c: "f : R − {3} → R − {1}, f(x) = (x − 2)/(x − 3). Show f is one-one and onto.", n: 5 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "A = {x ∈ Z : 0 ≤ x ≤ 12}, R = {(a, b) : |a − b| is a multiple of 4}. Show R is an equivalence relation and find the set of elements related to 1.", n: 8 }
  ],
  key: [
    "<b>P1</b> Reflexive (a ≤ a) and transitive; <b>not symmetric</b> (1 ≤ 2 but 2 ≰ 1).",
    "<b>P2</b> x₁ + 1 = x₂ + 1 ⇒ x₁ = x₂. 1 has no pre-image in N, so not onto.",
    "<b>P3</b> Every line is parallel to itself; parallelism is symmetric and transitive. Related lines: <b>y = 2x + c</b>, c ∈ R.",
    "<b>P4</b> Cross-multiplying gives x₁ = x₂. For y ≠ 1, x = (3y − 2)/(y − 1) ≠ 3 and f(x) = y.",
    "<b>P5</b> Check the three properties as in Solved 4. Elements related to 1: <b>{1, 5, 9}</b>.",
    "<b>MCQs</b> 1 (c) · 2 (b) · 3 (a) · 4 (b)"
  ]
},
top: {
  ...PR.mathTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 5 marks, usually one equivalence or bijection proof plus MCQs.",
  weights: [
    ["Equivalence relation proof + classes", "★★★", "Writing 'clearly transitive' without proof"],
    ["One-one and onto proofs", "★★★", "Not checking the pre-image lies in the domain"],
    ["Identify type of relation (MCQ)", "★★★", "Forgetting every (a, a) for reflexive"],
    ["Counting relations and functions", "★★", "Mixing 2^(mn) and n^m"],
    ["Assertion–reason on functions", "★★", "Ignoring the given domain and codomain"]
  ],
  defs: [
    "<b>Equivalence relation:</b> a relation that is reflexive, symmetric and transitive.",
    "<b>Equivalence class [a]:</b> the set of all elements of A related to a.",
    "<b>One-one function:</b> distinct elements of the domain have distinct images.",
    "<b>Onto function:</b> every element of the codomain has at least one pre-image.",
    "<b>Bijective function:</b> a function that is both one-one and onto."
  ],
  traps: [
    ["The empty relation on a non-empty set is reflexive.", "<b>False.</b> It is symmetric and transitive only."],
    ["A relation can be symmetric and transitive but not reflexive.", "<b>True.</b> {(1, 1)} on {1, 2}."],
    ["f(x) = |x| on R is one-one.", "<b>False.</b> f(−2) = f(2)."],
    ["f(x) = x³ on R is bijective.", "<b>True.</b>"],
    ["f : N → N, f(x) = 2x + 1 is onto.", "<b>False.</b> Even numbers have no pre-image."],
    ["Every one-one function from a finite set to itself is onto.", "<b>True.</b>"],
    ["Number of functions from a 3-element set to a 2-element set is 9.", "<b>False.</b> 2³ = 8."],
    ["Equivalence classes of different elements are equal or disjoint.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Proof template (copy this layout)", html: '<p><b>Reflexive:</b> For any a ∈ A, … ⇒ (a, a) ∈ R.<br><b>Symmetric:</b> Let (a, b) ∈ R ⇒ … ⇒ (b, a) ∈ R.<br><b>Transitive:</b> Let (a, b), (b, c) ∈ R ⇒ … ⇒ (a, c) ∈ R.<br><b>Hence</b> R is an equivalence relation.</p><p><b>One-one:</b> Let f(x₁) = f(x₂) ⇒ … ⇒ x₁ = x₂.<br><b>Onto:</b> Let y ∈ codomain; put y = f(x) ⇒ x = … ∈ domain ⇒ f(x) = y.</p>' }
  ],
  bad: "R is reflexive, symmetric and transitive, so it is an equivalence relation.",
  good: "<b>Reflexive:</b> |a − a| = 0 is a multiple of 4. <b>Symmetric:</b> |a − b| = 4k ⇒ |b − a| = 4k. <b>Transitive:</b> a − b = 4k, b − c = 4m ⇒ a − c = 4(k + m). <b>Hence</b> R is an equivalence relation.",
  keywords: "relation · reflexive · symmetric · transitive · equivalence relation · equivalence class · empty relation · universal relation · function · one-one · injective · onto · surjective · bijective · pre-image · domain · codomain · range.",
  hots: [
    { t: "H1 · Counting equivalence relations", m: 2, c: "A = {1, 2, 3}.",
      q: "How many equivalence relations on A contain (1, 2)?",
      a: ["Must contain (1,1), (2,2), (3,3), (1,2), (2,1). Either stop there, or add 3 and get the universal relation. <b>2</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Piecewise", m: 3, c: "f : N → N, f(n) = (n + 1)/2 if n is odd, n/2 if n is even.",
      q: "Is f one-one? Is it onto?",
      a: ["f(1) = 1 = f(2), so <b>not one-one</b>. <span class=\"mk\">(1½)</span>",
        "For any m ∈ N, f(2m) = m, so <b>onto</b>. <span class=\"mk\">(1½)</span>"] },
    { t: "H3 · Ordered pairs", m: 3, c: "R on N × N: (a, b) R (c, d) if a + d = b + c.",
      q: "Show R is an equivalence relation.",
      a: ["Reflexive: a + b = b + a. Symmetric: a + d = b + c ⇒ c + b = d + a. <span class=\"mk\">(1½)</span>",
        "Transitive: a + d = b + c and c + f = d + e. Add: a + f = b + e. <span class=\"mk\">(1½)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "A = R − {2}, B = R − {1}, f(x) = (x − 1)/(x − 2). Show that f : A → B is bijective.", n: 8 },
    { t: "T2 · Check", m: 3, c: "R = {(a, b) : b = a + 1} on {1, 2, 3, 4, 5, 6}. Is R reflexive, symmetric or transitive?", n: 4 },
    { t: "T3 · MCQ", m: 1, c: "Number of reflexive relations on {a, b}: (a) 2 (b) 4 (c) 8 (d) 16" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: f : R → R, f(x) = x² is not one-one. R: f(−2) = f(2). (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Onto count", m: 2, c: "Find the number of onto functions from {1, 2, 3} to {a, b}.", n: 3 }
  ],
  key: [
    "<b>T1</b> One-one: (x₁ − 1)(x₂ − 2) = (x₂ − 1)(x₁ − 2) ⇒ x₁ = x₂. Onto: x = (2y − 1)/(y − 1), y ≠ 1, and x ≠ 2. Hence bijective.",
    "<b>T2</b> <b>None</b>: (1,1) ∉ R; (1,2) ∈ R but (2,1) ∉ R; (1,2), (2,3) ∈ R but (1,3) ∉ R.",
    "<b>T3</b> 2^(4 − 2) = 4 → (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> 2³ − 2 = <b>6</b> (all functions minus the two constant ones)."
  ]
}
});
