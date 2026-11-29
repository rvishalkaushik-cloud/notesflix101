/* Revision Arena · Class X Mathematics · Chapter 2 · Polynomials (rationalised: no division algorithm). Original examples; every zero checked by substitution. */
NFArena.register({
  id: "maths10-ch2", cls: "X", subject: "Mathematics", unit: "Chapter", num: "2",
  title: "Polynomials",
  tagline: "Degree and types of polynomials, zeros and their graphs, the relationship between zeros and coefficients of a quadratic, forming a quadratic from its zeros, and α–β shortcuts.",
  notesLink: "../#maths10-ch2",
  concepts: {
    deg: { n: "Degree and types of polynomials", s: "basic" },
    zero: { n: "Zeros of a polynomial", s: "basic" },
    graph: { n: "Geometrical meaning of zeros", s: "graph" },
    rel: { n: "Relationship between zeros and coefficients", s: "rel" },
    form: { n: "Forming a quadratic from its zeros", s: "rel" },
    split: { n: "Finding zeros by splitting the middle term", s: "apply" },
    sym: { n: "Expressions in α and β", s: "apply" }
  },
  overview: {
    text: "A <b>polynomial</b> in x has whole-number powers of x; its highest power is its <b>degree</b> (linear 1, quadratic 2, cubic 3). A number k is a <b>zero</b> of p(x) if <b>p(k) = 0</b>. On a graph, the zeros are the x-coordinates where y = p(x) meets the <b>x-axis</b>; a polynomial of degree n has <b>at most n zeros</b>. For ax² + bx + c with zeros α and β: <b>α + β = −b/a</b> and <b>αβ = c/a</b>. A quadratic with sum S and product P of zeros is <b>k(x² − Sx + P)</b>.",
    points: [
      "Zero of ax + b is −b/a.",
      "A parabola meets the x-axis at 2, 1 or 0 points, so a quadratic has 2, 1 or 0 real zeros.",
      "Sum of zeros = −(coefficient of x)/(coefficient of x²).",
      "α² + β² = (α + β)² − 2αβ."
    ],
    map: {
      center: "Polynomials",
      branches: [
        { t: "Basics", c: ["Degree", "Linear, quadratic, cubic", "p(k) = 0"] },
        { t: "Graphs", c: ["Meets x-axis", "Parabola", "At most n zeros"] },
        { t: "Relations", c: ["α + β = −b/a", "αβ = c/a", "x² − Sx + P"] },
        { t: "Apply", c: ["Split middle term", "α² + β²", "1/α + 1/β"] }
      ]
    }
  },
  sections: [
    {
      id: "basic", title: "Degree and zeros", sub: "Types and the zero test", icon: "🔢", color: "#2F6BFF",
      quick: [
        "The <b>degree</b> is the highest power of x with a non-zero coefficient: 2x³ − x + 1 has degree 3.",
        "Types: <b>linear</b> (degree 1, ax + b), <b>quadratic</b> (degree 2, ax² + bx + c, a ≠ 0), <b>cubic</b> (degree 3). A non-zero constant has degree 0; the zero polynomial's degree is not defined.",
        "Expressions such as 1/x or √x + 2 are <b>not</b> polynomials, because the powers of x are not whole numbers.",
        "k is a <b>zero</b> of p(x) if p(k) = 0. For p(x) = x² − 5x + 6: p(2) = 4 − 10 + 6 = 0 and p(3) = 9 − 15 + 6 = 0, so 2 and 3 are zeros.",
        "The zero of a linear polynomial ax + b is <b>−b/a</b>: the zero of 3x − 6 is 2.",
        "If a zero is given, substitute it to find an unknown coefficient: if 3 is a zero of x² + kx − 12, then 9 + 3k − 12 = 0, so <b>k = 1</b>."
      ],
      cards: [
        { t: "Worked: test a zero", tag: "numerical", b: "<p>Is −1 a zero of 2x² + x − 1? 2 − 1 − 1 = <b>0</b> ⇒ yes.</p>" }
      ],
      exam: ["Find the degree and type of given polynomials.", "Find k when one zero is given."]
    },
    {
      id: "graph", title: "Zeros on a graph", sub: "Where the curve meets the x-axis", icon: "📈", color: "#12B5A6",
      quick: [
        "The zeros of p(x) are the <b>x-coordinates</b> of the points where the graph of y = p(x) meets the <b>x-axis</b>.",
        "A linear polynomial's graph is a straight line that meets the x-axis at exactly <b>one</b> point: one zero.",
        "A quadratic's graph is a <b>parabola</b>: it opens <b>upward</b> if a > 0 and <b>downward</b> if a < 0.",
        "A parabola can cut the x-axis at <b>two</b> points (2 zeros), <b>touch</b> it at one point (2 equal zeros, counted as 1 point), or <b>not meet</b> it (no real zeros).",
        "A cubic can have up to 3 zeros. In general, a polynomial of degree n has <b>at most n zeros</b>.",
        "So, to count zeros from a graph, just count the points where the curve meets the x-axis."
      ],
      cards: [
        { t: "Graph hook", tag: "hook", b: "<p><b>“Count the crossings, find the zeros.”</b></p>" }
      ],
      exam: ["Read the number of zeros from a given graph.", "State why a quadratic cannot have 3 zeros."]
    },
    {
      id: "rel", title: "Zeros and coefficients", sub: "Sum and product rules", icon: "⚖️", color: "#FF8A1F",
      quick: [
        "For p(x) = ax² + bx + c with zeros α and β: <b>α + β = −b/a</b> and <b>αβ = c/a</b>.",
        "Check with x² − 5x + 6 (zeros 2, 3): sum 5 = −(−5)/1 ✓; product 6 = 6/1 ✓.",
        "Check with 6x² − 7x − 3 (zeros 3/2, −1/3): sum 3/2 − 1/3 = 7/6 = −(−7)/6 ✓; product −1/2 = −3/6 ✓.",
        "To <b>form</b> a quadratic whose zeros have sum S and product P: <b>p(x) = k(x² − Sx + P)</b>, k any non-zero real number.",
        "Example: S = −3, P = 2 ⇒ x² + 3x + 2 (zeros −1 and −2).",
        "Example with fractions: S = 1/4, P = −1 ⇒ x² − x/4 − 1; multiply by 4 ⇒ <b>4x² − x − 4</b>."
      ],
      cards: [
        { t: "Worked: form", tag: "numerical", b: "<p>Zeros 2 + √3 and 2 − √3: S = 4, P = 4 − 3 = 1 ⇒ <b>x² − 4x + 1</b>.</p>" }
      ],
      exam: ["Find zeros and verify the relationship with coefficients.", "Form a quadratic with given sum and product."]
    },
    {
      id: "apply", title: "Finding zeros and using α, β", sub: "Splitting and shortcuts", icon: "🧮", color: "#7B4DFF",
      quick: [
        "<b>Splitting the middle term</b>: for ax² + bx + c, find two numbers whose product is ac and sum is b.",
        "6x² − 7x − 3: ac = −18; numbers −9 and 2 ⇒ 6x² − 9x + 2x − 3 = 3x(2x − 3) + 1(2x − 3) = (2x − 3)(3x + 1); zeros <b>3/2 and −1/3</b>.",
        "4x² − 4x + 1 = (2x − 1)² ⇒ zeros 1/2, 1/2 (equal zeros; the parabola just touches the x-axis).",
        "x² − 3 = (x − √3)(x + √3) ⇒ zeros ±√3; sum 0, product −3.",
        "<b>α² + β² = (α + β)² − 2αβ</b>. For x² − 5x + 6: 25 − 12 = <b>13</b> (check: 4 + 9 = 13).",
        "<b>1/α + 1/β = (α + β)/αβ</b> = 5/6 for the same polynomial; <b>(α − β)² = (α + β)² − 4αβ</b> = 25 − 24 = 1."
      ],
      cards: [
        { t: "Worked: shortcut", tag: "numerical", b: "<p>For 2x² − 8x + 6: α + β = 4, αβ = 3 ⇒ α² + β² = 16 − 6 = <b>10</b>.</p>" }
      ],
      exam: ["Find the zeros by splitting the middle term.", "Find α² + β² or 1/α + 1/β without solving."]
    }
  ],
  flashcards: [
    { k: "Degree", c: "deg", q: "Degree of 5x³ − 2x + 7?", a: "3." },
    { k: "Type", c: "deg", q: "Name a polynomial of degree 2.", a: "Quadratic polynomial." },
    { k: "Type", c: "deg", q: "Is 1/x + 2 a polynomial?", a: "No — power of x is negative." },
    { k: "Zero", c: "zero", q: "When is k a zero of p(x)?", a: "When p(k) = 0." },
    { k: "Zero", c: "zero", q: "Zero of 3x − 6?", a: "2." },
    { k: "Zero", c: "zero", q: "If 3 is a zero of x² + kx − 12, find k.", a: "k = 1." },
    { k: "Graph", c: "graph", q: "Shape of a quadratic's graph?", a: "Parabola." },
    { k: "Graph", c: "graph", q: "A parabola does not meet the x-axis. Number of real zeros?", a: "0." },
    { k: "Graph", c: "graph", q: "Maximum zeros of a cubic?", a: "3." },
    { k: "Graph", c: "graph", q: "If a < 0, the parabola opens…?", a: "Downward." },
    { k: "Rule", c: "rel", q: "Sum of zeros of ax² + bx + c?", a: "−b/a." },
    { k: "Rule", c: "rel", q: "Product of zeros of ax² + bx + c?", a: "c/a." },
    { k: "Form", c: "form", q: "Quadratic with sum S and product P?", a: "k(x² − Sx + P)." },
    { k: "Form", c: "form", q: "Quadratic with zeros −1 and −2?", a: "x² + 3x + 2." },
    { k: "Split", c: "split", q: "Zeros of x² − 5x + 6?", a: "2 and 3." },
    { k: "Split", c: "split", q: "Zeros of 4x² − 4x + 1?", a: "1/2 and 1/2." },
    { k: "Shortcut", c: "sym", q: "α² + β² in terms of sum and product?", a: "(α + β)² − 2αβ." },
    { k: "Shortcut", c: "sym", q: "1/α + 1/β in terms of sum and product?", a: "(α + β)/αβ." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Testing zeros",
      text: "<p>A student is given p(x) = x² − 7x + 10 and asked whether 2, 5 and −2 are zeros.</p>",
      qs: [
        { q: "Which of these are zeros?", m: 2, type: "Zero test", c: "zero", hint: "Substitute.", points: [{ p: "p(2) = 4 − 14 + 10 = 0; p(5) = 25 − 35 + 10 = 0", m: 1, k: ["p(2) = 0", "p(5) = 0", "0"] }, { p: "p(−2) = 4 + 14 + 10 = 28 ≠ 0 ⇒ 2 and 5 only", m: 1, k: ["28", "2 and 5"] }], structure: ["Substitute each."], model: "<p>p(2) = 4 − 14 + 10 = 0 ✓; p(5) = 25 − 35 + 10 = 0 ✓; p(−2) = 4 + 14 + 10 = 28 ✗. Zeros: <b>2 and 5</b>.</p>" },
        { q: "Verify the sum and product of zeros.", m: 1, type: "Relation", c: "rel", hint: "−b/a, c/a.", points: [{ p: "Sum 7 = −(−7)/1; product 10 = 10/1", m: 1, k: ["7", "10"] }], structure: ["One line."], model: "<p>Sum 2 + 5 = <b>7</b> = −(−7)/1; product 2 × 5 = <b>10</b> = 10/1 ✓.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Reading a graph",
      text: "<p>The graph of y = p(x) for some polynomial cuts the x-axis at x = −2, x = 1 and x = 4.</p>",
      qs: [
        { q: "How many zeros does p(x) have, and what are they?", m: 2, type: "Graph", c: "graph", hint: "Count crossings.", points: [{ p: "3 zeros", m: 1, k: ["3", "three"] }, { p: "−2, 1, 4", m: 1, k: ["−2", "-2", "4"] }], structure: ["Count, values."], model: "<p><b>3 zeros</b>: <b>−2, 1 and 4</b>, the x-coordinates where the curve meets the x-axis.</p>" },
        { q: "What is the least possible degree of p(x)?", m: 1, type: "Degree", c: "graph", hint: "At most n zeros.", points: [{ p: "3 (cubic)", m: 1, k: ["3", "cubic"] }], structure: ["One line."], model: "<p>At least <b>3</b> (a cubic), since a degree-n polynomial has at most n zeros.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Build the quadratic",
      text: "<p>A teacher asks for a quadratic polynomial whose zeros have sum −1/4 and product 1/4.</p>",
      qs: [
        { q: "Write the polynomial with integer coefficients.", m: 2, type: "Form", c: "form", hint: "x² − Sx + P.", points: [{ p: "x² + x/4 + 1/4", m: 1, k: ["x/4", "1/4"] }, { p: "× 4 ⇒ 4x² + x + 1", m: 1, k: ["4x² + x + 1", "4x^2 + x + 1"] }], structure: ["Form, clear fractions."], model: "<p>p(x) = x² − (−1/4)x + 1/4 = x² + x/4 + 1/4. Multiplying by 4: <b>4x² + x + 1</b>.</p>" },
        { q: "Check the sum and product using its coefficients.", m: 2, type: "Check", c: "rel", hint: "a = 4.", points: [{ p: "Sum = −b/a = −1/4", m: 1, k: ["−1/4", "-1/4"] }, { p: "Product = c/a = 1/4", m: 1, k: ["1/4"] }], structure: ["Sum, product."], model: "<p>Sum = −b/a = <b>−1/4</b> ✓; product = c/a = <b>1/4</b> ✓.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Splitting the middle",
      text: "<p>Find the zeros of 3x² − x − 4.</p>",
      qs: [
        { q: "Factorise by splitting the middle term and write the zeros.", m: 2, type: "Split", c: "split", hint: "ac = −12.", points: [{ p: "−x = −4x + 3x ⇒ (x + 1)(3x − 4)", m: 1, k: ["(x + 1)(3x − 4)", "(3x − 4)(x + 1)"] }, { p: "Zeros −1 and 4/3", m: 1, k: ["−1", "-1", "4/3"] }], structure: ["Factorise, zeros."], model: "<p>ac = −12; numbers −4 and 3. 3x² − 4x + 3x − 4 = x(3x − 4) + 1(3x − 4) = <b>(x + 1)(3x − 4)</b>. Zeros: <b>−1 and 4/3</b>.</p>" },
        { q: "Verify the relationship with coefficients.", m: 2, type: "Verify", c: "rel", hint: "−b/a = 1/3.", points: [{ p: "Sum −1 + 4/3 = 1/3 = −(−1)/3", m: 1, k: ["1/3"] }, { p: "Product −4/3 = c/a", m: 1, k: ["−4/3", "-4/3"] }], structure: ["Sum, product."], model: "<p>Sum = −1 + 4/3 = <b>1/3</b> = −(−1)/3 ✓. Product = −1 × 4/3 = <b>−4/3</b> = −4/3 ✓.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Without solving",
      text: "<p>α and β are the zeros of p(x) = x² − 6x + 4.</p>",
      qs: [
        { q: "Find α² + β² and 1/α + 1/β.", m: 2, type: "Shortcut", c: "sym", hint: "S = 6, P = 4.", points: [{ p: "α² + β² = 36 − 8 = 28", m: 1, k: ["28"] }, { p: "1/α + 1/β = 6/4 = 3/2", m: 1, k: ["3/2", "1.5"] }], structure: ["Two values."], model: "<p>α + β = 6, αβ = 4. α² + β² = 6² − 2(4) = <b>28</b>; 1/α + 1/β = 6/4 = <b>3/2</b>.</p>" },
        { q: "Form a quadratic whose zeros are 2α and 2β.", m: 2, type: "Form", c: "form", hint: "New S, P.", points: [{ p: "New sum 12, product 16", m: 1, k: ["12", "16"] }, { p: "x² − 12x + 16", m: 1, k: ["x² − 12x + 16", "x^2 - 12x + 16"] }], structure: ["S and P, polynomial."], model: "<p>Sum = 2(α + β) = 12; product = 4αβ = 16. Polynomial: <b>x² − 12x + 16</b>.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "deg", q: "The degree of 7x² − 3x⁴ + 2 is:", o: ["4", "2", "7", "0"], a: 0, hint: "Highest power.", why: "<b>4</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "zero", q: "The zero of 2x + 5 is:", o: ["−5/2", "5/2", "−2/5", "5"], a: 0, hint: "−b/a.", why: "<b>−5/2</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "graph", q: "The graph of a quadratic polynomial is a:", o: ["Parabola", "Straight line", "Circle", "Ellipse"], a: 0, hint: "U shape.", why: "<b>Parabola</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "rel", q: "The sum of zeros of 2x² − 8x + 5 is:", o: ["4", "−4", "5/2", "8"], a: 0, hint: "−b/a.", why: "8/2 = <b>4</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "rel", q: "The product of zeros of 3x² + 5x − 6 is:", o: ["−2", "2", "−5/3", "5/3"], a: 0, hint: "c/a.", why: "−6/3 = <b>−2</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "form", q: "A quadratic with zeros 4 and −3 is:", o: ["x² − x − 12", "x² + x − 12", "x² − 7x + 12", "x² + 7x − 12"], a: 0, hint: "S = 1, P = −12.", why: "<b>x² − x − 12</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "sym", q: "If α, β are zeros of x² − 4x + 3, then α² + β² equals:", o: ["10", "16", "7", "22"], a: 0, hint: "16 − 6.", why: "<b>10</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "zero", q: "If 2 is a zero of x² + kx + 6, then k is:", o: ["−5", "5", "−3", "3"], a: 0, hint: "4 + 2k + 6 = 0.", why: "<b>−5</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "graph", q: "A quadratic polynomial can have at most two zeros.", r: "A polynomial of degree n has at most n zeros.", a: 0, hint: "n = 2.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "rel", q: "The zeros of x² − 9 have sum 0.", r: "For x² − 9, b = 0, so −b/a = 0.", a: 0, hint: "±3.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "deg", q: "√x + 3 is a polynomial.", r: "In a polynomial, every power of x is a whole number.", a: 3, hint: "Power 1/2.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "graph", q: "If a > 0, the parabola y = ax² + bx + c opens upward.", a: true, hint: "Cup.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "deg", q: "A cubic polynomial has degree 2.", a: false, hint: "3.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "split", q: "x² − 3 has zeros √3 and −√3.", a: true, hint: "Difference of squares.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "deg", q: "Match the polynomial with its type.", pairs: [["4x − 7", "Linear"], ["x² + 2x − 1", "Quadratic"], ["x³ − x", "Cubic"], ["9", "Constant"]], hint: "Degree.", why: "Standard types." },
    { id: "q16", t: "match", d: "M", m: 4, c: "split", q: "Match the polynomial with its zeros.", pairs: [["x² − 5x + 6", "2, 3"], ["x² + 3x + 2", "−1, −2"], ["4x² − 4x + 1", "1/2, 1/2"], ["x² − 16", "4, −4"]], hint: "Factorise.", why: "Standard results." },
    { id: "q17", t: "match", d: "M", m: 4, c: "sym", q: "For x² − 5x + 6 (α + β = 5, αβ = 6), match the expression with its value.", pairs: [["α² + β²", "13"], ["1/α + 1/β", "5/6"], ["(α − β)²", "1"], ["α²β + αβ²", "30"]], hint: "Use S, P.", why: "Standard results." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "rel", q: "For ax² + bx + c, the product of zeros is ______.", acc: ["c/a"], hint: "Constant over leading.", why: "<b>c/a</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "graph", q: "A cubic polynomial has at most ______ zeros.", acc: ["3", "three"], hint: "Degree.", why: "<b>3</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "form", q: "The quadratic with sum of zeros 0 and product −5 is x² ______.", acc: ["− 5", "-5", "−5", "- 5"], hint: "x² − 0x + (−5).", why: "<b>x² − 5</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "sym", q: "If α, β are zeros of x² − 7x + 12, then (α − β)² = ______.", acc: ["1"], hint: "49 − 48.", why: "<b>1</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "zero", q: "What is p(k) equal to when k is a zero of p(x)?", acc: ["0", "zero"], hint: "Definition.", why: "<b>0</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "graph", q: "How many zeros does a quadratic have if its graph touches the x-axis at exactly one point?", acc: ["2 equal zeros", "two equal zeros", "1", "one", "2"], hint: "Repeated.", why: "Two <b>equal</b> zeros (one point)." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "split", q: "Find the zeros of 6x² − 7x − 3 and verify the relationship between the zeros and coefficients.", hint: "ac = −18.", why: "", points: [{ p: "(2x − 3)(3x + 1)", m: 1, k: ["(2x − 3)(3x + 1)", "(3x + 1)(2x − 3)"] }, { p: "Zeros 3/2 and −1/3", m: 1, k: ["3/2", "−1/3", "-1/3"] }, { p: "Sum 7/6 = −b/a; product −1/2 = c/a", m: 1, k: ["7/6", "−1/2", "-1/2"] }], model: "<p>ac = −18; numbers −9 and 2: 6x² − 9x + 2x − 3 = 3x(2x − 3) + 1(2x − 3) = <b>(2x − 3)(3x + 1)</b>. Zeros: <b>3/2 and −1/3</b>.</p><p>Sum = 3/2 − 1/3 = <b>7/6</b> = −(−7)/6 ✓. Product = (3/2)(−1/3) = <b>−1/2</b> = −3/6 ✓.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "zero", q: "If one zero of 2x² + kx − 6 is 2, find k and the other zero.", hint: "Substitute, then product.", why: "", points: [{ p: "8 + 2k − 6 = 0 ⇒ k = −1", m: 1, k: ["k = −1", "k = -1", "−1"] }, { p: "Product = −6/2 = −3", m: 1, k: ["−3", "-3"] }, { p: "Other zero = −3/2", m: 1, k: ["−3/2", "-3/2"] }], model: "<p>p(2) = 0 ⇒ 8 + 2k − 6 = 0 ⇒ <b>k = −1</b>. So p(x) = 2x² − x − 6.</p><p>Product of zeros = c/a = −6/2 = −3, so 2 × β = −3 ⇒ <b>β = −3/2</b>. Check: 2(9/4) + 3/2 − 6 = 0 ✓.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "form", q: "Find a quadratic polynomial whose zeros are 3 + √2 and 3 − √2. Verify by finding its zeros' sum and product from the coefficients.", hint: "Conjugates.", why: "", points: [{ p: "Sum = 6", m: 1, k: ["6"] }, { p: "Product = 9 − 2 = 7", m: 1, k: ["7"] }, { p: "x² − 6x + 7", m: 1, k: ["x² − 6x + 7", "x^2 - 6x + 7"] }, { p: "−b/a = 6, c/a = 7 ✓", m: 1, k: ["−b/a", "c/a"] }], model: "<p>Sum = (3 + √2) + (3 − √2) = <b>6</b>; product = 9 − 2 = <b>7</b>.</p><p>Polynomial: <b>x² − 6x + 7</b>. Check: −b/a = 6 ✓, c/a = 7 ✓.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "sym", q: "If α and β are the zeros of 2x² − 5x + 3, find (a) α² + β², (b) 1/α + 1/β, (c) α³ + β³.", hint: "S = 5/2, P = 3/2.", why: "", points: [{ p: "S = 5/2, P = 3/2", m: 1, k: ["5/2", "3/2"] }, { p: "α² + β² = 25/4 − 3 = 13/4", m: 1, k: ["13/4"] }, { p: "1/α + 1/β = (5/2)/(3/2) = 5/3", m: 1, k: ["5/3"] }, { p: "α³ + β³ = S³ − 3PS = 125/8 − 45/4 = 35/8", m: 1, k: ["35/8"] }], model: "<p>α + β = 5/2, αβ = 3/2.</p><p>(a) α² + β² = (5/2)² − 2(3/2) = 25/4 − 3 = <b>13/4</b>. (b) 1/α + 1/β = (5/2)/(3/2) = <b>5/3</b>. (c) α³ + β³ = (α + β)³ − 3αβ(α + β) = 125/8 − 3(3/2)(5/2) = 125/8 − 90/8 = <b>35/8</b>. Check with zeros 1 and 3/2: 1 + 27/8 = 35/8 ✓.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "graph", q: "(a) Explain the geometrical meaning of the zeros of a polynomial. (b) Describe the three possible cases for the graph of a quadratic. (c) Find the zeros of x² + 2x − 8, state how its graph meets the x-axis, and verify the sum and product.", hint: "Crossings.", why: "", points: [{ p: "(a) Zeros = x-coordinates where y = p(x) meets x-axis", m: 1, k: ["x-axis", "x-coordinate"] }, { p: "(b) Two points, one point (touch), no point", m: 1, k: ["two", "touch", "no"] }, { p: "(b) Hence 2, 1 (equal) or 0 real zeros", m: 1, k: ["equal", "0"] }, { p: "(c) (x + 4)(x − 2); zeros −4, 2", m: 1, k: ["−4", "-4", "2"] }, { p: "(c) Cuts x-axis at (−4, 0) and (2, 0)", m: 1, k: ["(−4, 0)", "(2, 0)", "two points"] }, { p: "(c) Sum −2 = −b/a; product −8 = c/a", m: 1, k: ["−2", "−8", "-8"] }], model: "<p>(a) The zeros of p(x) are the <b>x-coordinates of the points where the graph of y = p(x) meets the x-axis</b>.</p><p>(b) A quadratic's graph is a parabola. It may <b>cut the x-axis at two distinct points</b> (two zeros), <b>touch it at one point</b> (two equal zeros), or <b>not meet it</b> (no real zeros).</p><p>(c) x² + 2x − 8 = x² + 4x − 2x − 8 = <b>(x + 4)(x − 2)</b>, so the zeros are <b>−4 and 2</b>; the parabola cuts the x-axis at <b>(−4, 0) and (2, 0)</b>. Sum = −2 = −b/a ✓; product = −8 = c/a ✓.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "graph", q: "A ball's height h(t) = −5t² + 20t is zero when it is launched and when it lands. It lands at:", o: ["t = 4", "t = 2", "t = 20", "t = 5"], a: 0, hint: "−5t(t − 4).", why: "Zeros 0 and <b>4</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "form", q: "A designer wants a curve y = x² + bx + c crossing the x-axis at x = 1 and x = 6. The values of b and c are:", o: ["b = −7, c = 6", "b = 7, c = 6", "b = −7, c = −6", "b = 6, c = 7"], a: 0, hint: "x² − 7x + 6.", why: "<b>b = −7, c = 6</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "split", passage: "A garden path follows y = x² − 4x + 3.", q: "The zeros of the polynomial are:", o: ["1 and 3", "−1 and −3", "1 and −3", "4 and 3"], a: 0, hint: "(x − 1)(x − 3).", why: "<b>1 and 3</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "graph", passage: "Same path.", q: "The parabola opens:", o: ["Upward", "Downward", "Left", "Right"], a: 0, hint: "a = 1 > 0.", why: "<b>Upward</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "sym", passage: "Same polynomial, zeros α and β.", q: "The value of α² + β² is:", o: ["10", "16", "6", "8"], a: 0, hint: "16 − 6.", why: "<b>10</b>." }
  ],
  find: {
    mcq: [
      { s: "Highest power of x is 3.", o: ["Cubic polynomial (degree)", "Zero test", "Sum rule", "Forming a quadratic"], a: 0, c: "deg", d: "E", why: "<b>Degree</b>." },
      { s: "1/x is ruled out.", o: ["Not a polynomial (negative power)", "Cubic", "Zero", "Parabola"], a: 0, c: "deg", d: "M", why: "<b>Not a polynomial</b>." },
      { s: "p(3) = 0.", o: ["3 is a zero", "3 is the degree", "3 is the sum", "3 is a coefficient"], a: 0, c: "zero", d: "E", why: "<b>Zero</b>." },
      { s: "Find k given one zero.", o: ["Substitute the zero", "Count crossings", "Use LCM", "Draw a circle"], a: 0, c: "zero", d: "M", why: "<b>Substitution</b>." },
      { s: "Curve meets the x-axis at three points.", o: ["Three zeros (graph)", "Degree 2", "No zeros", "Sum rule"], a: 0, c: "graph", d: "E", why: "<b>Geometrical meaning</b>." },
      { s: "Parabola only touches the axis.", o: ["Two equal zeros", "No zeros", "Three zeros", "Linear"], a: 0, c: "graph", d: "M", why: "<b>Equal zeros</b>." },
      { s: "Degree n allows no more than n.", o: ["Maximum number of zeros", "Sum of zeros", "Product of zeros", "Degree zero"], a: 0, c: "graph", d: "C", why: "<b>At most n zeros</b>." },
      { s: "α + β = −b/a.", o: ["Relationship of zeros and coefficients", "Graph meaning", "Degree", "Splitting"], a: 0, c: "rel", d: "E", why: "<b>Sum rule</b>." },
      { s: "Product is c/a.", o: ["Product of zeros", "Sum of zeros", "Degree", "Constant polynomial"], a: 0, c: "rel", d: "M", why: "<b>Product rule</b>." },
      { s: "k(x² − Sx + P).", o: ["Forming a quadratic", "Finding degree", "Testing a zero", "Graph"], a: 0, c: "form", d: "M", why: "<b>Form</b>." },
      { s: "Sum 1/4, product −1 gives 4x² − x − 4.", o: ["Forming a quadratic with fractions", "Splitting", "Degree", "Graph"], a: 0, c: "form", d: "C", why: "<b>Form</b>." },
      { s: "Numbers with product ac and sum b.", o: ["Splitting the middle term", "Sum rule", "Graph", "Degree"], a: 0, c: "split", d: "E", why: "<b>Splitting</b>." },
      { s: "(2x − 3)(3x + 1).", o: ["Factorised quadratic for finding zeros", "Cubic", "Linear", "Constant"], a: 0, c: "split", d: "M", why: "<b>Splitting</b>." },
      { s: "(α + β)² − 2αβ.", o: ["α² + β² shortcut", "1/α + 1/β", "Degree", "Zero"], a: 0, c: "sym", d: "M", why: "<b>α² + β²</b>." },
      { s: "(α + β)/αβ.", o: ["1/α + 1/β", "α² + β²", "Sum", "Degree"], a: 0, c: "sym", d: "C", why: "<b>1/α + 1/β</b>." },
      { s: "α²β + αβ² = αβ(α + β).", o: ["Symmetric expression in α, β", "Graph", "Degree", "Constant"], a: 0, c: "sym", d: "E", why: "<b>Shortcut</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Highest power.", "Degree and types of polynomials", "deg"], ["p(k) = 0.", "Zeros of a polynomial", "zero"], ["Meets the x-axis.", "Geometrical meaning of zeros", "graph"], ["−b/a and c/a.", "Relationship between zeros and coefficients", "rel"], ["x² − Sx + P.", "Forming a quadratic from its zeros", "form"], ["α² + β².", "Expressions in α and β", "sym"]] }
    ],
    wrong: [
      { stmts: ["Sum of zeros = −b/a.", "Product of zeros = c/a.", "Sum of zeros = b/a.", "Zero of ax + b is −b/a."], a: 2, c: "rel", why: "Sum is <b>−b/a</b>." },
      { stmts: ["A quadratic has at most 2 zeros.", "A cubic has at most 3 zeros.", "A linear polynomial can have 2 zeros.", "A parabola may not meet the x-axis."], a: 2, c: "graph", why: "A linear polynomial has <b>exactly one</b> zero." },
      { stmts: ["x² − 5x + 6 has zeros 2, 3.", "x² + 3x + 2 has zeros −1, −2.", "4x² − 4x + 1 has zeros 1, −1.", "x² − 16 has zeros ±4."], a: 2, c: "split", why: "Its zeros are <b>1/2, 1/2</b>." }
    ],
    para: [
      { target: "Geometrical meaning of zeros", c: "graph", sents: ["A student plotted y = x² − 1 on graph paper.", "The curve crossed the x-axis at −1 and 1, which are its zeros.", "His pencil was sharp.", "The bell rang soon after."], a: 1, why: "<b>Geometrical meaning</b>." },
      { target: "Forming a quadratic from its zeros", c: "form", sents: ["A puzzle gave the sum and product of two hidden numbers.", "Using x² − Sx + P, Riya wrote a quadratic with exactly those zeros.", "She liked puzzles.", "It was a holiday."], a: 1, why: "<b>Forming</b>." },
      { target: "Finding zeros by splitting the middle term", c: "split", sents: ["The class had to solve 2x² + 5x + 2 = 0.", "They split 5x as 4x + x and factorised to (2x + 1)(x + 2).", "The board was full.", "Lunch was next."], a: 1, why: "<b>Splitting</b>." }
    ],
    explain: [
      { s: "A quadratic cannot have three zeros.", o: ["Degree 2 allows at most 2 zeros", "It is linear", "It has no graph", "It has no constant"], a: 0, c: "graph", why: "<b>At most n</b>." },
      { s: "x² − 9 has zeros adding to 0.", o: ["b = 0, so −b/a = 0", "c = 0", "a = 0", "It is cubic"], a: 0, c: "rel", why: "<b>b = 0</b>." },
      { s: "We can multiply x² − x/4 − 1 by 4.", o: ["k(x² − Sx + P) works for any non-zero k", "Zeros change", "Degree changes", "It becomes cubic"], a: 0, c: "form", why: "<b>Non-zero multiple</b>." },
      { s: "α² + β² found without solving.", o: ["(α + β)² − 2αβ uses only S and P", "Graph is used", "Degree is used", "It is impossible"], a: 0, c: "sym", why: "<b>Identity</b>." }
    ]
  }
});
