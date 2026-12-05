/* Printable packs · Class XII Mathematics · Ch 3 Matrices. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "3", subject: "Mathematics", title: "Matrices",
...PR.num,
passMeta: "Free printable CBSE Class XII Maths Chapter 3 Matrices pack for weak students: types of matrices, operations, transpose, symmetric and skew-symmetric matrices, A² − kA + mI type questions, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Maths Matrices pack for full marks: sum of symmetric and skew-symmetric parts, matrix equations, inverse from a quadratic relation, transpose properties, traps and HOTS questions with answer key.",
passCard: "For students who find Maths hard: about 4 pages. Matrix types, operations, transpose rules and the symmetric + skew-symmetric split, solved questions (incl. a 5-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: the symmetric + skew split, matrix equations, inverse from A² − kA + mI = 0, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.mathPass,
  pages: 4,
  lead: "Most questions ask you to <b>multiply matrices</b>, <b>split a matrix into symmetric and skew-symmetric parts</b>, or <b>verify an equation like A² − 5A = 2I</b>. Practise the multiplication rule until it is automatic.",
  topics: [
    { h: "Types of matrices", html: T(["Type", "Condition"], [
        ["Square", "Rows = columns"],
        ["Diagonal", "Square; all non-diagonal entries 0"],
        ["Scalar", "Diagonal with equal diagonal entries"],
        ["Identity I", "Diagonal entries 1, others 0"],
        ["Symmetric", "A′ = A"],
        ["Skew-symmetric", "A′ = −A (diagonal entries are 0)"]
      ]) },
    { h: "Operations", html: T(["Operation", "Rule"], [
        ["A + B", "Same order; add corresponding entries"],
        ["AB", "Columns of A = rows of B; (m × n)(n × p) = m × p"],
        ["Entry of AB", "(row i of A) · (column j of B)"],
        ["AB vs BA", "In general AB ≠ BA"]
      ]) },
    { h: "Transpose rules", html: T(["Rule", "Note"], [
        ["(A′)′ = A", "—"],
        ["(A + B)′ = A′ + B′", "—"],
        ["(kA)′ = kA′", "—"],
        ["(AB)′ = B′A′", "Order reverses"]
      ]) },
    { h: "Symmetric + skew-symmetric split", html: T(["Part", "Formula"], [
        ["Symmetric part P", "½(A + A′)"],
        ["Skew-symmetric part Q", "½(A − A′)"],
        ["Check", "P + Q = A, P′ = P, Q′ = −Q"]
      ]) }
  ],
  facts: [
    "Order m × n has <b>mn</b> entries.",
    "If A is m × n and B is n × p, then AB is <b>m × p</b>.",
    "AB = O does <b>not</b> mean A = O or B = O.",
    "If A² − kA + mI = O (m ≠ 0), then <b>A⁻¹ = (kI − A)/m</b>.",
    "The inverse of a square matrix, if it exists, is <b>unique</b>."
  ],
  solved: [
    { t: "Solved 1 · Split", m: 3, c: "Express A = [[3, 5], [1, −1]] as the sum of a symmetric and a skew-symmetric matrix.",
      q: "",
      a: ["A′ = [[3, 1], [5, −1]]. P = ½(A + A′) = ½[[6, 6], [6, −2]] = <b>[[3, 3], [3, −1]]</b>. <span class=\"mk\">(1½)</span>",
        "Q = ½(A − A′) = ½[[0, 4], [−4, 0]] = <b>[[0, 2], [−2, 0]]</b>; P + Q = A. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 2 · Verify", m: 3, c: "A = [[1, 2], [3, 4]].",
      q: "Show that A² − 5A = 2I.",
      a: ["A² = [[1·1 + 2·3, 1·2 + 2·4], [3·1 + 4·3, 3·2 + 4·4]] = [[7, 10], [15, 22]]. <span class=\"mk\">(1½)</span>",
        "A² − 5A = [[7 − 5, 10 − 10], [15 − 15, 22 − 20]] = [[2, 0], [0, 2]] = <b>2I</b>. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 3 · Equal matrices", m: 2, c: "[[x + y, 2], [5, x − y]] = [[6, 2], [5, 2]].",
      q: "Find x and y.",
      a: ["x + y = 6 and x − y = 2 ⇒ <b>x = 4, y = 2</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 4 · Inverse from an equation (5 marks)", m: 5, c: "A = [[2, −1], [−1, 2]].",
      q: "Show that A² − 4A + 3I = O and hence find A⁻¹.",
      a: ["A² = [[4 + 1, −2 − 2], [−2 − 2, 1 + 4]] = [[5, −4], [−4, 5]]. <span class=\"mk\">(1½)</span>",
        "A² − 4A + 3I = [[5 − 8 + 3, −4 + 4], [−4 + 4, 5 − 8 + 3]] = O. <span class=\"mk\">(1½)</span>",
        "Multiply by A⁻¹: A − 4I + 3A⁻¹ = O ⇒ A⁻¹ = (4I − A)/3 = <b>⅓[[2, 1], [1, 2]]</b>. <span class=\"mk\">(2)</span>"] }
  ],
  mcq: [
    "If A is 2 × 3 and B is 3 × 4, AB is: (a) 3 × 3 (b) 2 × 4 (c) 4 × 2 (d) not defined",
    "Diagonal entries of a skew-symmetric matrix are: (a) 1 (b) 0 (c) any (d) equal",
    "Number of 2 × 2 matrices with entries 0 or 1: (a) 4 (b) 8 (c) 16 (d) 32",
    "(AB)′ = (a) A′B′ (b) B′A′ (c) AB (d) BA"
  ],
  practice: [
    { t: "P1 · Construct", m: 2, c: "Construct the 2 × 2 matrix with aᵢⱼ = (i + 2j)²/2.", n: 3 },
    { t: "P2 · Skew", m: 2, c: "Show that A = [[0, 2, −3], [−2, 0, 4], [3, −4, 0]] is skew-symmetric.", n: 3 },
    { t: "P3 · Verify", m: 3, c: "A = [[1, 2], [2, 1]]. Show that A² − 2A = 3I.", n: 4 },
    { t: "P4 · AB ≠ BA", m: 3, c: "A = [[1, 2], [0, 1]], B = [[1, 0], [3, 1]]. Find AB and BA.", n: 4 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Express A = [[3, −2, −4], [3, −2, −5], [−1, 1, 2]] as the sum of a symmetric and a skew-symmetric matrix.", n: 8 }
  ],
  key: [
    "<b>P1</b> [[9/2, 25/2], [8, 18]].",
    "<b>P2</b> A′ = [[0, −2, 3], [2, 0, −4], [−3, 4, 0]] = −A.",
    "<b>P3</b> A² = [[5, 4], [4, 5]]; A² − 2A = [[3, 0], [0, 3]] = 3I.",
    "<b>P4</b> AB = [[7, 2], [3, 1]], BA = [[1, 2], [3, 7]]; AB ≠ BA.",
    "<b>P5</b> P = [[3, ½, −5/2], [½, −2, −2], [−5/2, −2, 2]], Q = [[0, −5/2, −3/2], [5/2, 0, −3], [3/2, 3, 0]].",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (c) · 4 (b)"
  ]
},
top: {
  ...PR.mathTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. Matrices and Determinants together carry about 10 marks; matrices alone is mostly MCQs, A–R and 2–3 mark questions.",
  weights: [
    ["Symmetric + skew-symmetric split", "★★★", "Forgetting the ½"],
    ["Verify A² − kA + mI = O / find A⁻¹", "★★★", "Multiplying entries instead of row × column"],
    ["Order of a product (MCQ)", "★★★", "Writing n × n for (m × n)(n × p)"],
    ["Transpose properties", "★★", "(AB)′ = A′B′"],
    ["Equality of matrices", "★★", "Not equating every entry"]
  ],
  defs: [
    "<b>Matrix:</b> a rectangular array of numbers in rows and columns.",
    "<b>Symmetric matrix:</b> a square matrix A with A′ = A.",
    "<b>Skew-symmetric matrix:</b> a square matrix A with A′ = −A.",
    "<b>Identity matrix:</b> a square matrix with 1s on the diagonal and 0s elsewhere.",
    "<b>Invertible matrix:</b> a square matrix A for which there exists B with AB = BA = I."
  ],
  traps: [
    ["AB = BA for all square matrices.", "<b>False.</b>"],
    ["(AB)′ = A′B′.", "<b>False.</b> B′A′."],
    ["Diagonal entries of a skew-symmetric matrix are 0.", "<b>True.</b>"],
    ["AB = O ⇒ A = O or B = O.", "<b>False.</b>"],
    ["Every square matrix is uniquely a sum of a symmetric and a skew-symmetric matrix.", "<b>True.</b>"],
    ["A scalar matrix is a diagonal matrix.", "<b>True.</b>"],
    ["A matrix with 12 entries can have 6 possible orders.", "<b>True.</b> 1×12, 2×6, 3×4, 4×3, 6×2, 12×1."],
    ["If A is symmetric, then A² is symmetric.", "<b>True.</b> (A²)′ = (A′)² = A²."]
  ],
  extra: [
    { h: "Inverse from a quadratic relation", html: '<p>If A² − kA + mI = O with m ≠ 0, multiply by A⁻¹: A − kI + mA⁻¹ = O ⇒ <b>A⁻¹ = (kI − A)/m</b>.<br>For a 2 × 2 matrix, k = sum of diagonal entries (trace) and m = |A|.</p>' }
  ],
  bad: "A² = [[4, 1], [1, 4]] (squaring each entry).",
  good: "A² = A · A: each entry is <b>row of A × column of A</b>. For A = [[2, −1], [−1, 2]], the (1,1) entry is 2·2 + (−1)(−1) = 5, so A² = [[5, −4], [−4, 5]].",
  keywords: "matrix · order · square · diagonal · scalar · identity · zero matrix · transpose · symmetric · skew-symmetric · matrix multiplication · AB ≠ BA · (AB)′ = B′A′ · invertible matrix · inverse · trace.",
  hots: [
    { t: "H1 · Find α", m: 2, c: "A = [[cos α, −sin α], [sin α, cos α]] and A + A′ = I.",
      q: "Find α in (0, π/2).",
      a: ["A + A′ = [[2 cos α, 0], [0, 2 cos α]] = I ⇒ cos α = ½ ⇒ <b>α = π/3</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Proof", m: 3, c: "A and B are symmetric matrices of the same order.",
      q: "Show that AB − BA is skew-symmetric.",
      a: ["(AB − BA)′ = B′A′ − A′B′ = BA − AB = −(AB − BA). Hence skew-symmetric. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Inverse", m: 4, c: "A = [[3, −4], [1, −1]].",
      q: "Show A² − 2A + I = O and find A⁻¹.",
      a: ["A² = [[5, −8], [2, −3]]; A² − 2A + I = [[5 − 6 + 1, −8 + 8], [2 − 2, −3 + 2 + 1]] = O. <span class=\"mk\">(2)</span>",
        "A⁻¹ = 2I − A = <b>[[−1, 4], [−1, 3]]</b>. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Express A = [[1, 5], [−1, 2]] as P + Q (P symmetric, Q skew). Then show A² − 3A + 7I = O.", n: 8 },
    { t: "T2 · Inverse", m: 3, c: "A = [[2, 3], [1, 2]]. Show A² − 4A + I = O and find A⁻¹.", n: 5 },
    { t: "T3 · MCQ", m: 1, c: "If A is skew-symmetric of order 3, then A′ + A = (a) 2A (b) O (c) I (d) A²" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: [[0, 2], [−2, 0]] is skew-symmetric. R: A matrix is skew-symmetric if A′ = −A. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Orders", m: 1, c: "How many orders are possible for a matrix with 18 entries?", n: 2 }
  ],
  key: [
    "<b>T1</b> P = [[1, 2], [2, 2]], Q = [[0, 3], [−3, 0]]. A² = [[−4, 15], [−3, −1]]; A² − 3A + 7I = O.",
    "<b>T2</b> A² = [[7, 12], [4, 7]]; A² − 4A + I = O; A⁻¹ = 4I − A = <b>[[2, −3], [−1, 2]]</b>.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> 1×18, 2×9, 3×6, 6×3, 9×2, 18×1 = <b>6</b>."
  ]
}
});
