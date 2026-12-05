/* Printable packs · Class XII Mathematics · Ch 4 Determinants. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "4", subject: "Mathematics", title: "Determinants",
...PR.num,
passMeta: "Free printable CBSE Class XII Maths Chapter 4 Determinants pack for weak students: evaluating determinants, area of a triangle, minors and cofactors, adjoint and inverse, solving equations by the matrix method, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Maths Determinants pack for full marks: matrix method for three equations, consistency, |adj A| and |kA| results, collinearity, traps and HOTS questions with answer key.",
passCard: "For students who find Maths hard: about 4 pages. Determinant rules, area of a triangle, adjoint and inverse, the matrix method, solved questions (incl. a 5-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: the matrix method, consistency tests, |adj A| and |kA| results, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.mathPass,
  pages: 4,
  lead: "The <b>5-mark question</b> in most papers: <b>solve three equations by the matrix method</b>. Learn the steps: |A|, cofactors, adj A, A⁻¹, then X = A⁻¹B.",
  topics: [
    { h: "Evaluating", html: T(["Size", "Rule"], [
        ["2 × 2", "|[[a, b], [c, d]]| = ad − bc"],
        ["3 × 3", "Expand along a row: a₁₁A₁₁ + a₁₂A₁₂ + a₁₃A₁₃"],
        ["Cofactor", "Aᵢⱼ = (−1)^(i + j) Mᵢⱼ"]
      ]) },
    { h: "Key results (A is n × n)", html: T(["Result", "Formula"], [
        ["|kA|", "kⁿ|A|"],
        ["|AB|", "|A||B|"],
        ["|A′|", "|A|"],
        ["|adj A|", "|A|ⁿ⁻¹"],
        ["|A⁻¹|", "1/|A|"],
        ["A⁻¹", "adj A / |A| (only if |A| ≠ 0)"]
      ]) },
    { h: "Area and collinearity", html: T(["Item", "Formula"], [
        ["Area of triangle", "½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|"],
        ["Collinear points", "The determinant = 0"]
      ]) },
    { h: "Matrix method for AX = B", html: T(["Case", "Result"], [
        ["|A| ≠ 0", "Unique solution X = A⁻¹B (consistent)"],
        ["|A| = 0, (adj A)B ≠ O", "No solution (inconsistent)"],
        ["|A| = 0, (adj A)B = O", "Infinitely many or no solution"]
      ]) }
  ],
  facts: [
    "Only <b>square</b> matrices have determinants.",
    "If two rows (or columns) are identical or proportional, the determinant is <b>0</b>.",
    "A is <b>singular</b> if |A| = 0, non-singular if |A| ≠ 0.",
    "adj A = <b>transpose</b> of the cofactor matrix.",
    "A(adj A) = (adj A)A = |A| I."
  ],
  solved: [
    { t: "Solved 1 · Area", m: 2, c: "Find the area of the triangle with vertices (1, 0), (6, 0) and (4, 3).",
      q: "",
      a: ["½ |1(0 − 3) + 6(3 − 0) + 4(0 − 0)| = ½ |−3 + 18| = <b>7.5 square units</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · Results", m: 2, c: "A is a 3 × 3 matrix with |A| = 4.",
      q: "Find |adj A| and |2A|.",
      a: ["|adj A| = |A|² = <b>16</b>. <span class=\"mk\">(1)</span>", "|2A| = 2³ × 4 = <b>32</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Find x", m: 2, c: "|[[x, 2], [18, x]]| = |[[6, 2], [18, 6]]|.",
      q: "Find x.",
      a: ["x² − 36 = 36 − 36 = 0 ⇒ <b>x = ±6</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 4 · Matrix method (5 marks)", m: 5, c: "Solve: x + y + z = 6, y + 3z = 11, x − 2y + z = 0.",
      q: "",
      a: ["A = [[1, 1, 1], [0, 1, 3], [1, −2, 1]], |A| = 1(1 + 6) − 1(0 − 3) + 1(0 − 1) = <b>9</b> ≠ 0, so a unique solution. <span class=\"mk\">(1)</span>",
        "Cofactors: A₁₁ = 7, A₁₂ = 3, A₁₃ = −1; A₂₁ = −3, A₂₂ = 0, A₂₃ = 3; A₃₁ = 2, A₃₂ = −3, A₃₃ = 1. <span class=\"mk\">(2)</span>",
        "adj A = [[7, −3, 2], [3, 0, −3], [−1, 3, 1]]; X = (1/9)(adj A)B with B = [6, 11, 0]. <span class=\"mk\">(1)</span>",
        "X = (1/9)[42 − 33, 18 − 0, −6 + 33] = (1/9)[9, 18, 27] ⇒ <b>x = 1, y = 2, z = 3</b>. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "If A is 3 × 3, |kA| = (a) k|A| (b) k²|A| (c) k³|A| (d) 3k|A|",
    "A is singular if: (a) |A| = 1 (b) |A| = 0 (c) A = I (d) A′ = A",
    "|A′| = (a) −|A| (b) |A| (c) 1/|A| (d) |A|²",
    "If |A| = 3 for a 2 × 2 matrix, |adj A| = (a) 3 (b) 9 (c) 1/3 (d) 6"
  ],
  practice: [
    { t: "P1 · Evaluate", m: 2, c: "Evaluate |[[2, −1, 3], [1, 0, 2], [3, 1, −1]]|.", n: 3 },
    { t: "P2 · Area", m: 2, c: "Find k if the area of the triangle with vertices (k, 0), (4, 0), (0, 2) is 4 square units.", n: 3 },
    { t: "P3 · Inverse", m: 2, c: "Find the inverse of [[2, 3], [1, 4]].", n: 3 },
    { t: "P4 · Collinear", m: 3, c: "Show that (a, b + c), (b, c + a), (c, a + b) are collinear.", n: 4 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Solve by the matrix method: 2x + 3y + 3z = 5, x − 2y + z = −4, 3x − y − 2z = 3.", n: 9 }
  ],
  key: [
    "<b>P1</b> 2(0 − 2) + 1(−1 − 6) + 3(1 − 0) = <b>−8</b>.",
    "<b>P2</b> ½|−2k + 8| = 4 ⇒ <b>k = 0 or 8</b>.",
    "<b>P3</b> |A| = 5; A⁻¹ = (1/5)[[4, −3], [−1, 2]].",
    "<b>P4</b> C₂ → C₂ + C₁ makes column 2 all (a + b + c); two columns proportional ⇒ 0.",
    "<b>P5</b> |A| = 40; <b>x = 1, y = 2, z = −1</b>.",
    "<b>MCQs</b> 1 (c) · 2 (b) · 3 (b) · 4 (a)"
  ]
},
top: {
  ...PR.mathTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. Matrices and Determinants together carry about 10 marks; the matrix-method question is a regular 5-marker.",
  weights: [
    ["Matrix method (3 equations)", "★★★", "Sign errors in cofactors"],
    ["|kA|, |adj A|, |AB| results (MCQ)", "★★★", "|kA| = k|A|"],
    ["Inverse by adjoint", "★★★", "Forgetting to transpose the cofactor matrix"],
    ["Area and collinearity", "★★", "Dropping the modulus"],
    ["Consistency of a system", "★★", "Saying |A| = 0 always means no solution"]
  ],
  defs: [
    "<b>Minor Mᵢⱼ:</b> the determinant left after deleting row i and column j.",
    "<b>Cofactor Aᵢⱼ:</b> (−1)^(i + j) Mᵢⱼ.",
    "<b>Adjoint of A:</b> the transpose of the matrix of cofactors.",
    "<b>Singular matrix:</b> a square matrix whose determinant is 0.",
    "<b>Consistent system:</b> a system of equations that has at least one solution."
  ],
  traps: [
    ["|A + B| = |A| + |B|.", "<b>False.</b>"],
    ["|adj A| = |A|ⁿ⁻¹.", "<b>True.</b>"],
    ["|kA| = k|A| for a 3 × 3 matrix.", "<b>False.</b> k³|A|."],
    ["If two rows are identical, |A| = 0.", "<b>True.</b>"],
    ["|A| = 0 always means the system has no solution.", "<b>False.</b> Check (adj A)B."],
    ["A⁻¹ exists if and only if |A| ≠ 0.", "<b>True.</b>"],
    ["|A⁻¹| = 1/|A|.", "<b>True.</b>"],
    ["A determinant can be found for a 2 × 3 matrix.", "<b>False.</b>"]
  ],
  extra: [
    { h: "Matrix-method layout (5 marks)", html: '<p>1. Write A, X, B. 2. Find |A| and state it is ≠ 0. 3. Find all nine cofactors. 4. Write adj A (transpose!). 5. A⁻¹ = adj A / |A|. 6. X = A⁻¹B; multiply carefully. 7. <b>Check</b> the answer in one equation.</p>' }
  ],
  bad: "adj A = [[7, 3, −1], [−3, 0, 3], [2, −3, 1]] (cofactor matrix not transposed).",
  good: "adj A is the <b>transpose</b> of the cofactor matrix: adj A = [[7, −3, 2], [3, 0, −3], [−1, 3, 1]]. Then A⁻¹ = (1/9) adj A.",
  keywords: "determinant · minor · cofactor · adjoint · inverse · singular · non-singular · |kA| = kⁿ|A| · |adj A| = |A|ⁿ⁻¹ · area of triangle · collinear · matrix method · AX = B · consistent · inconsistent.",
  hots: [
    { t: "H1 · Results", m: 2, c: "A is 3 × 3 with |A| = 5.",
      q: "Find |3 adj A|.",
      a: ["|adj A| = 5² = 25; |3 adj A| = 3³ × 25 = <b>675</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Consistency", m: 3, c: "x + y = 2, 2x + 2y = 3.",
      q: "Is the system consistent?",
      a: ["|A| = 2 − 2 = 0. adj A = [[2, −1], [−2, 1]]; (adj A)B = [4 − 3, −4 + 3] = [1, −1] ≠ O. <span class=\"mk\">(2)</span>",
        "Hence <b>inconsistent</b>. <span class=\"mk\">(1)</span>"] },
    { t: "H3 · Word problem", m: 3, c: "3 pens and 2 notebooks cost ₹110; 2 pens and 5 notebooks cost ₹165.",
      q: "Find the price of each using matrices.",
      a: ["A = [[3, 2], [2, 5]], |A| = 11, A⁻¹ = (1/11)[[5, −2], [−2, 3]]. <span class=\"mk\">(1½)</span>",
        "X = (1/11)[550 − 330, −220 + 495] = [20, 25]: pen <b>₹20</b>, notebook <b>₹25</b>. <span class=\"mk\">(1½)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "A = [[1, 2, −3], [2, 3, 2], [3, −3, −4]]. Find A⁻¹ and solve x + 2y − 3z = −4, 2x + 3y + 2z = 2, 3x − 3y − 4z = 11.", n: 9 },
    { t: "T2 · Area", m: 3, c: "Find the area of the triangle with vertices (−2, −3), (3, 2), (−1, −8).", n: 3 },
    { t: "T3 · MCQ", m: 1, c: "If A is 2 × 2 and |A| = −2, then |A · adj A| = (a) −2 (b) 4 (c) −8 (d) 2" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: |[[1, 2], [2, 4]]| = 0. R: The rows are proportional. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Cofactors", m: 2, c: "Write the minors and cofactors of [[2, −3], [4, 5]].", n: 3 }
  ],
  key: [
    "<b>T1</b> |A| = 67. <b>x = 3, y = −2, z = 1</b>.",
    "<b>T2</b> ½|−2(2 + 8) + 3(−8 + 3) − 1(−3 − 2)| = ½|−20 − 15 + 5| = <b>15</b>.",
    "<b>T3</b> A · adj A = |A| I ⇒ |(−2)I| = (−2)² = 4 → (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> M₁₁ = 5, M₁₂ = 4, M₂₁ = −3, M₂₂ = 2; A₁₁ = 5, A₁₂ = −4, A₂₁ = 3, A₂₂ = 2."
  ]
}
});
