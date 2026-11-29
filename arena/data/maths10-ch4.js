/* Revision Arena · Class X Mathematics · Chapter 4 · Quadratic Equations (rationalised: no completing-the-square section). Original examples; every root checked by substitution. */
NFArena.register({
  id: "maths10-ch4", cls: "X", subject: "Mathematics", unit: "Chapter", num: "4",
  title: "Quadratic Equations",
  tagline: "Standard form, spotting a quadratic, roots by factorisation and by the quadratic formula, the discriminant and nature of roots, finding k for equal roots, and word problems.",
  notesLink: "../#maths10-ch4",
  concepts: {
    std: { n: "Standard form and identifying quadratics", s: "basic" },
    fact: { n: "Roots by factorisation", s: "basic" },
    formula: { n: "Quadratic formula", s: "formula" },
    disc: { n: "Discriminant and nature of roots", s: "disc" },
    findk: { n: "Finding k for equal or real roots", s: "disc" },
    word: { n: "Word problems (numbers, area, ages)", s: "word" },
    motion: { n: "Word problems (speed and work)", s: "word" }
  },
  overview: {
    text: "A <b>quadratic equation</b> has the standard form <b>ax² + bx + c = 0, a ≠ 0</b>. Its solutions are called <b>roots</b>; there are at most two. Find roots by <b>factorisation</b> (splitting the middle term) or by the <b>quadratic formula x = (−b ± √D)/2a</b>, where <b>D = b² − 4ac</b> is the <b>discriminant</b>. D tells the <b>nature of roots</b>: D > 0 two distinct real roots, D = 0 two equal real roots, D < 0 no real roots. Many word problems — numbers, areas, ages, speeds — lead to quadratics; always reject answers that do not fit the situation.",
    points: [
      "Simplify first: an equation is quadratic only if the x² term survives.",
      "Equal roots occur when D = 0; each root is −b/2a.",
      "Speed problems: time = distance ÷ speed; form an equation in the times.",
      "Reject negative lengths, ages or speeds."
    ],
    map: {
      center: "ax² + bx + c = 0",
      branches: [
        { t: "Form", c: ["a ≠ 0", "Simplify, then check", "At most 2 roots"] },
        { t: "Solve", c: ["Factorisation", "Formula", "(−b ± √D)/2a"] },
        { t: "D = b² − 4ac", c: ["D > 0 distinct", "D = 0 equal", "D < 0 none", "Find k"] },
        { t: "Words", c: ["Numbers", "Area", "Ages", "Speed, work"] }
      ]
    }
  },
  sections: [
    {
      id: "basic", title: "Form and factorisation", sub: "Spot it, then split it", icon: "🧩", color: "#2F6BFF",
      quick: [
        "<b>Standard form</b>: ax² + bx + c = 0 with a, b, c real and <b>a ≠ 0</b>. The highest power of x is 2.",
        "To check whether an equation is quadratic, <b>expand and simplify</b> both sides. (x + 1)² = 2(x − 3) ⇒ x² + 7 = 0: quadratic. x(x + 1) + 8 = (x + 2)(x − 2) ⇒ x + 12 = 0: <b>not</b> quadratic.",
        "(x + 2)³ = x³ − 4 looks cubic, but x³ cancels: 6x² + 12x + 12 = 0 — it <b>is</b> quadratic.",
        "<b>Factorisation</b>: split the middle term into two parts whose product is ac. 2x² − x − 6 = 2x² − 4x + 3x − 6 = (x − 2)(2x + 3) ⇒ roots <b>2 and −3/2</b>.",
        "A number α is a root if it makes the equation true. Check 2 in 2x² − x − 6: 8 − 2 − 6 = 0 ✓.",
        "If one root is known, substitute it to find a missing coefficient: if 4 is a root of x² + px + 12 = 0, then 16 + 4p + 12 = 0 ⇒ <b>p = −7</b>, and the other root is 3."
      ],
      cards: [
        { t: "Worked: factorise", tag: "numerical", b: "<p>6x² − x − 2 = 6x² − 4x + 3x − 2 = (3x − 2)(2x + 1) ⇒ roots <b>2/3, −1/2</b>.</p>" }
      ],
      exam: ["Check whether given equations are quadratic.", "Find roots by splitting the middle term."]
    },
    {
      id: "formula", title: "The quadratic formula", sub: "Works every time", icon: "🧮", color: "#12B5A6",
      quick: [
        "<b>Quadratic formula</b>: for ax² + bx + c = 0 with D = b² − 4ac ≥ 0, <b>x = (−b ± √D)/2a</b>.",
        "2x² − 7x + 3 = 0: D = 49 − 24 = 25 ⇒ x = (7 ± 5)/4 ⇒ <b>3 and 1/2</b>.",
        "x² + 4x − 5 = 0: D = 16 + 20 = 36 ⇒ x = (−4 ± 6)/2 ⇒ <b>1 and −5</b>.",
        "2x² − 6x + 3 = 0: D = 36 − 24 = 12 ⇒ x = (6 ± 2√3)/4 = <b>(3 ± √3)/2</b> — real but irrational, so factorisation by inspection would be hard.",
        "Always write the equation in standard form first, and take care with the signs of a, b, c.",
        "If D < 0, √D is not a real number, so there are <b>no real roots</b>."
      ],
      cards: [
        { t: "Formula hook", tag: "hook", b: "<p><b>“Minus b, plus-minus root D, all over 2a.”</b></p>" }
      ],
      exam: ["Solve by the quadratic formula.", "Explain when the formula gives no real roots."]
    },
    {
      id: "disc", title: "Discriminant and nature of roots", sub: "Read D before solving", icon: "🔍", color: "#FF8A1F",
      quick: [
        "<b>D = b² − 4ac</b>. <b>D > 0</b>: two distinct real roots. <b>D = 0</b>: two equal real roots, each −b/2a. <b>D < 0</b>: no real roots.",
        "x² − 4x + 4 = 0: D = 16 − 16 = 0 ⇒ equal roots 2, 2.",
        "3x² + 2x + 5 = 0: D = 4 − 60 = −56 < 0 ⇒ no real roots.",
        "3x² − 2√6x + 2 = 0: D = 24 − 24 = 0 ⇒ equal roots √6/3, √6/3.",
        "<b>Finding k for equal roots</b>: put D = 0. kx² − 6x + 1 = 0 ⇒ 36 − 4k = 0 ⇒ <b>k = 9</b>; root = 6/18 = 1/3.",
        "For 2x² + kx + 3 = 0 to have equal roots, k² − 24 = 0 ⇒ <b>k = ±2√6</b>. For real roots, use <b>D ≥ 0</b>."
      ],
      cards: [
        { t: "D hook", tag: "hook", b: "<p><b>“Plus: two; zero: twins; minus: none.”</b></p>" }
      ],
      exam: ["Find the nature of roots without solving.", "Find k for equal roots and the roots."]
    },
    {
      id: "word", title: "Word problems", sub: "Story to quadratic", icon: "📝", color: "#7B4DFF",
      quick: [
        "<b>Numbers</b>: the product of two consecutive positive integers is 306 ⇒ x(x + 1) = 306 ⇒ x² + x − 306 = 0 ⇒ D = 1225 ⇒ x = 17; integers <b>17 and 18</b>.",
        "<b>Area</b>: a rectangle's length is 3 m more than its breadth and its area is 108 m² ⇒ b² + 3b − 108 = 0 ⇒ b = 9 (reject −12) ⇒ <b>9 m × 12 m</b>.",
        "<b>Ages</b>: two friends' ages add to 20, and 4 years ago the product of their ages was 48 ⇒ x² − 20x + 112 = 0 ⇒ D = 400 − 448 < 0 ⇒ <b>the situation is impossible</b>.",
        "<b>Speed</b>: a train covers 480 km; 8 km/h faster, it would take 2 hours less ⇒ 480/x − 480/(x + 8) = 2 ⇒ x² + 8x − 1920 = 0 ⇒ <b>x = 40 km/h</b> (12 h vs 10 h ✓).",
        "<b>Work</b>: two pipes together fill a tank in 6 h; the larger alone takes 5 h less than the smaller ⇒ 1/x + 1/(x − 5) = 1/6 ⇒ x² − 17x + 30 = 0 ⇒ <b>15 h and 10 h</b> (x = 2 rejected).",
        "Always check that each answer makes sense (positive, whole number where needed) and fits the story."
      ],
      cards: [
        { t: "Reject rule", tag: "hook", b: "<p><b>“Negative length, age or speed? Throw it out.”</b></p>" }
      ],
      exam: ["Form and solve a quadratic from a speed problem.", "Decide whether an age situation is possible."]
    }
  ],
  flashcards: [
    { k: "Form", c: "std", q: "Standard form of a quadratic equation?", a: "ax² + bx + c = 0, a ≠ 0." },
    { k: "Check", c: "std", q: "Is x(x + 1) + 8 = (x + 2)(x − 2) quadratic?", a: "No — it simplifies to x + 12 = 0." },
    { k: "Check", c: "std", q: "Is (x + 2)³ = x³ − 4 quadratic?", a: "Yes — 6x² + 12x + 12 = 0." },
    { k: "Roots", c: "fact", q: "Roots of 2x² − x − 6 = 0?", a: "2 and −3/2." },
    { k: "Roots", c: "fact", q: "If 4 is a root of x² + px + 12 = 0, p = ?", a: "−7." },
    { k: "Formula", c: "formula", q: "Quadratic formula?", a: "x = (−b ± √(b² − 4ac))/2a." },
    { k: "Formula", c: "formula", q: "Roots of 2x² − 7x + 3 = 0?", a: "3 and 1/2." },
    { k: "Formula", c: "formula", q: "Roots of 2x² − 6x + 3 = 0?", a: "(3 ± √3)/2." },
    { k: "D", c: "disc", q: "Formula for the discriminant?", a: "D = b² − 4ac." },
    { k: "D", c: "disc", q: "D = 0 means?", a: "Two equal real roots." },
    { k: "D", c: "disc", q: "D < 0 means?", a: "No real roots." },
    { k: "D", c: "disc", q: "Nature of roots of 3x² + 2x + 5 = 0?", a: "No real roots (D = −56)." },
    { k: "k", c: "findk", q: "k for equal roots of kx² − 6x + 1 = 0?", a: "k = 9." },
    { k: "k", c: "findk", q: "k for equal roots of 2x² + kx + 3 = 0?", a: "±2√6." },
    { k: "Word", c: "word", q: "Two consecutive positive integers with product 306?", a: "17 and 18." },
    { k: "Word", c: "word", q: "Rectangle: length = breadth + 3, area 108. Sides?", a: "9 m and 12 m." },
    { k: "Word", c: "motion", q: "480 km; 8 km/h faster saves 2 h. Speed?", a: "40 km/h." },
    { k: "Word", c: "motion", q: "Two pipes: 6 h together, one 5 h faster. Times?", a: "10 h and 15 h." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Is it quadratic?",
      text: "<p>A worksheet lists: (i) (x − 2)² + 1 = 2x − 3, (ii) x(2x + 3) = 2x² + 5.</p>",
      qs: [
        { q: "Simplify each and decide whether it is quadratic.", m: 2, type: "Identify", c: "std", hint: "Expand.", points: [{ p: "(i) x² − 6x + 8 = 0: quadratic", m: 1, k: ["x² − 6x + 8", "x^2 - 6x + 8", "quadratic"] }, { p: "(ii) 3x − 5 = 0: not quadratic", m: 1, k: ["3x − 5", "3x - 5", "not"] }], structure: ["Each equation."], model: "<p>(i) x² − 4x + 4 + 1 = 2x − 3 ⇒ <b>x² − 6x + 8 = 0</b>: quadratic. (ii) 2x² + 3x = 2x² + 5 ⇒ <b>3x − 5 = 0</b>: not quadratic (x² cancels).</p>" },
        { q: "Solve the quadratic one.", m: 1, type: "Factorise", c: "fact", hint: "(x − 2)(x − 4).", points: [{ p: "x = 2 or 4", m: 1, k: ["2", "4"] }], structure: ["One line."], model: "<p>x² − 6x + 8 = (x − 2)(x − 4) = 0 ⇒ <b>x = 2 or 4</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "A garden plot",
      text: "<p>A rectangular garden is 3 m longer than it is wide, and its area is 108 m².</p>",
      qs: [
        { q: "Form the quadratic equation.", m: 1, type: "Frame", c: "word", hint: "b(b + 3).", points: [{ p: "b² + 3b − 108 = 0", m: 1, k: ["b² + 3b − 108", "b^2 + 3b - 108", "x² + 3x − 108"] }], structure: ["One line."], model: "<p>Width b m, length (b + 3) m: b(b + 3) = 108 ⇒ <b>b² + 3b − 108 = 0</b>.</p>" },
        { q: "Find the dimensions.", m: 2, type: "Solve", c: "word", hint: "D = 441.", points: [{ p: "(b + 12)(b − 9) = 0 ⇒ b = 9 (reject −12)", m: 1, k: ["9", "reject"] }, { p: "9 m by 12 m", m: 1, k: ["12"] }], structure: ["Solve, reject, answer."], model: "<p>b² + 12b − 9b − 108 = (b + 12)(b − 9) = 0 ⇒ b = 9 or −12; reject −12. Garden: <b>9 m × 12 m</b> (9 × 12 = 108 ✓).</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Equal roots",
      text: "<p>For the equation kx² − 6x + 1 = 0, a teacher asks for the value of k that gives equal roots.</p>",
      qs: [
        { q: "Find k.", m: 2, type: "Find k", c: "findk", hint: "D = 0.", points: [{ p: "D = 36 − 4k = 0", m: 1, k: ["36 − 4k", "36 - 4k"] }, { p: "k = 9", m: 1, k: ["9"] }], structure: ["D = 0, solve."], model: "<p>D = (−6)² − 4(k)(1) = 36 − 4k = 0 ⇒ <b>k = 9</b>.</p>" },
        { q: "Find the equal roots.", m: 2, type: "Root", c: "disc", hint: "−b/2a.", points: [{ p: "x = 6/(2 × 9)", m: 1, k: ["6/18"] }, { p: "= 1/3 (both roots)", m: 1, k: ["1/3"] }], structure: ["Formula, value."], model: "<p>Each root = −b/2a = 6/18 = <b>1/3</b>. Check: 9(1/9) − 6(1/3) + 1 = 1 − 2 + 1 = 0 ✓.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "A faster train",
      text: "<p>A train travels 480 km at a uniform speed. If its speed were 8 km/h more, it would take 2 hours less.</p>",
      qs: [
        { q: "Form the equation in the speed x.", m: 2, type: "Frame", c: "motion", hint: "Time difference.", points: [{ p: "480/x − 480/(x + 8) = 2", m: 1, k: ["480/x", "480/(x + 8)"] }, { p: "⇒ x² + 8x − 1920 = 0", m: 1, k: ["x² + 8x − 1920", "x^2 + 8x - 1920"] }], structure: ["Times, simplify."], model: "<p>480/x − 480/(x + 8) = 2 ⇒ 480 × 8 = 2x(x + 8) ⇒ <b>x² + 8x − 1920 = 0</b>.</p>" },
        { q: "Find the speed and check.", m: 2, type: "Solve", c: "motion", hint: "D = 7744.", points: [{ p: "D = 64 + 7680 = 7744 = 88² ⇒ x = 40", m: 1, k: ["7744", "40"] }, { p: "Check 12 h vs 10 h", m: 1, k: ["12", "10"] }], structure: ["Solve, check."], model: "<p>D = 64 + 7680 = 7744 = 88² ⇒ x = (−8 + 88)/2 = <b>40 km/h</b> (reject −48). Check: 480/40 = 12 h, 480/48 = 10 h — 2 h less ✓.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Two friends' ages",
      text: "<p>Two friends say: 'Our ages add up to 20. Four years ago, the product of our ages was 48.'</p>",
      qs: [
        { q: "Form the quadratic and use the discriminant to test the claim.", m: 3, type: "Ages", c: "word", hint: "(x − 4)(16 − x).", points: [{ p: "Ages x and 20 − x; (x − 4)(16 − x) = 48", m: 1, k: ["(x − 4)(16 − x)", "16 − x"] }, { p: "⇒ x² − 20x + 112 = 0", m: 1, k: ["x² − 20x + 112", "x^2 - 20x + 112"] }, { p: "D = 400 − 448 = −48 < 0 ⇒ impossible", m: 1, k: ["−48", "-48", "impossible", "not possible"] }], structure: ["Frame, simplify, D."], model: "<p>Let the ages be x and 20 − x. Four years ago: (x − 4)(16 − x) = 48 ⇒ −x² + 20x − 64 = 48 ⇒ <b>x² − 20x + 112 = 0</b>.</p><p>D = 400 − 448 = <b>−48 < 0</b>, so there are no real roots: the situation is <b>not possible</b>.</p>" },
        { q: "What product 4 years ago would make both friends exactly 10?", m: 1, type: "Reverse", c: "disc", hint: "D = 0.", points: [{ p: "(10 − 4)(10 − 4) = 36", m: 1, k: ["36"] }], structure: ["One line."], model: "<p>(10 − 4) × (10 − 4) = <b>36</b>; then x² − 20x + 100 = 0 has D = 0, giving equal ages 10 and 10.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "std", q: "Which is a quadratic equation?", o: ["x² − 3x + 2 = 0", "x³ + x = 1", "2x + 5 = 0", "1/x = 3"], a: 0, hint: "Degree 2.", why: "<b>x² − 3x + 2 = 0</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "fact", q: "The roots of x² − 5x + 6 = 0 are:", o: ["2 and 3", "−2 and −3", "1 and 6", "−1 and 6"], a: 0, hint: "(x − 2)(x − 3).", why: "<b>2, 3</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "disc", q: "The discriminant of 2x² + 3x − 1 = 0 is:", o: ["17", "1", "−1", "9"], a: 0, hint: "9 + 8.", why: "<b>17</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "disc", q: "The equation x² − 6x + 9 = 0 has:", o: ["Two equal real roots", "Two distinct real roots", "No real roots", "Three roots"], a: 0, hint: "D = 0.", why: "<b>Equal roots</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "formula", q: "Using the formula, the roots of x² + 4x − 5 = 0 are:", o: ["1 and −5", "−1 and 5", "2 and −3", "5 and 1"], a: 0, hint: "D = 36.", why: "<b>1, −5</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "fact", q: "If 3 is a root of x² − kx + 6 = 0, then k is:", o: ["5", "−5", "3", "2"], a: 0, hint: "9 − 3k + 6 = 0.", why: "<b>5</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "findk", q: "For which k does x² + kx + 16 = 0 have equal roots?", o: ["±8", "±4", "16", "±16"], a: 0, hint: "k² = 64.", why: "<b>±8</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "std", q: "(x + 2)³ = x³ − 4 simplifies to:", o: ["A quadratic equation", "A cubic equation", "A linear equation", "No equation"], a: 0, hint: "x³ cancels.", why: "6x² + 12x + 12 = 0 ⇒ <b>quadratic</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "disc", q: "x² + x + 1 = 0 has no real roots.", r: "Its discriminant is negative.", a: 0, hint: "1 − 4.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "word", q: "A rectangle of area 108 m² with length 3 m more than breadth has breadth 9 m.", r: "The root −12 is rejected because a length cannot be negative.", a: 0, hint: "b² + 3b − 108.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "std", q: "A quadratic equation can have three distinct roots.", r: "A quadratic equation has at most two roots.", a: 3, hint: "Degree 2.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "std", q: "In ax² + bx + c = 0, a can be zero.", a: false, hint: "Then linear.", why: "False." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "disc", q: "If D > 0, the equation has two distinct real roots.", a: true, hint: "Plus.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "formula", q: "The roots of 2x² − 6x + 3 = 0 are rational.", a: false, hint: "√12.", why: "False — (3 ± √3)/2." },
    { id: "q15", t: "match", d: "E", m: 4, c: "disc", q: "Match the equation with the nature of its roots.", pairs: [["x² − 4x + 4 = 0", "Two equal real roots"], ["x² − 5x + 6 = 0", "Two distinct rational roots"], ["3x² + 2x + 5 = 0", "No real roots"], ["2x² − 6x + 3 = 0", "Two distinct irrational roots"]], hint: "Find D.", why: "Standard results." },
    { id: "q16", t: "match", d: "M", m: 4, c: "fact", q: "Match the equation with its roots.", pairs: [["2x² − x − 6 = 0", "2, −3/2"], ["2x² − 7x + 3 = 0", "3, 1/2"], ["x² + 4x − 5 = 0", "1, −5"], ["3x² − x − 4 = 0", "4/3, −1"]], hint: "Factorise.", why: "Standard results." },
    { id: "q17", t: "match", d: "M", m: 4, c: "word", q: "Match the problem with its answer.", pairs: [["Consecutive integers, product 306", "17 and 18"], ["Number + reciprocal = 10/3", "3 or 1/3"], ["Train 480 km, 8 km/h faster, 2 h less", "40 km/h"], ["Pipes 6 h together, one 5 h faster", "10 h and 15 h"]], hint: "Word problems.", why: "Standard results." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "disc", q: "The discriminant of ax² + bx + c = 0 is ______.", acc: ["b² − 4ac", "b^2 - 4ac", "b²-4ac", "b2-4ac"], hint: "b squared…", why: "<b>b² − 4ac</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "disc", q: "When D = 0, each root equals ______.", acc: ["−b/2a", "-b/2a"], hint: "Formula with √D = 0.", why: "<b>−b/2a</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "formula", q: "The positive root of x² − 2x − 15 = 0 is ______.", acc: ["5"], hint: "(x − 5)(x + 3).", why: "<b>5</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "findk", q: "For equal roots of 4x² + kx + 9 = 0 with k > 0, k = ______.", acc: ["12"], hint: "k² = 144.", why: "<b>12</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "std", q: "What is the maximum number of roots of a quadratic equation?", acc: ["2", "two"], hint: "Degree.", why: "<b>2</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "disc", q: "What is the nature of roots when D < 0?", acc: ["no real roots", "not real", "no real root", "none"], hint: "√ negative.", why: "<b>No real roots</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "formula", q: "Solve 3x² − 5x + 2 = 0 by the quadratic formula and check.", hint: "D = 1.", why: "", points: [{ p: "D = 25 − 24 = 1", m: 1, k: ["d = 1", "1"] }, { p: "x = (5 ± 1)/6", m: 1, k: ["(5 ± 1)/6", "6"] }, { p: "x = 1 or 2/3; check", m: 1, k: ["2/3", "1"] }], model: "<p>a = 3, b = −5, c = 2. D = 25 − 24 = <b>1</b>.</p><p>x = (5 ± 1)/6 ⇒ <b>x = 1 or 2/3</b>. Check: 3 − 5 + 2 = 0 ✓; 3(4/9) − 10/3 + 2 = 4/3 − 10/3 + 6/3 = 0 ✓.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "findk", q: "Find k so that 2x² + kx + 3 = 0 has equal roots, and find the roots for positive k.", hint: "k² = 24.", why: "", points: [{ p: "D = k² − 24 = 0", m: 1, k: ["k² − 24", "k^2 - 24"] }, { p: "k = ±2√6", m: 1, k: ["2√6", "±2√6"] }, { p: "For k = 2√6: root = −2√6/4 = −√6/2", m: 1, k: ["−√6/2", "-√6/2"] }], model: "<p>D = k² − 4(2)(3) = k² − 24 = 0 ⇒ <b>k = ±2√6</b>.</p><p>For k = 2√6: each root = −b/2a = −2√6/4 = <b>−√6/2</b>. Check: 2(6/4) + 2√6(−√6/2) + 3 = 3 − 6 + 3 = 0 ✓.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "word", q: "The sum of a number and its reciprocal is 10/3. Find the number.", hint: "x + 1/x.", why: "", points: [{ p: "x + 1/x = 10/3", m: 1, k: ["1/x"] }, { p: "3x² − 10x + 3 = 0", m: 1, k: ["3x² − 10x + 3", "3x^2 - 10x + 3"] }, { p: "(3x − 1)(x − 3) = 0", m: 1, k: ["(3x − 1)(x − 3)", "(x − 3)(3x − 1)"] }, { p: "x = 3 or 1/3", m: 1, k: ["3", "1/3"] }], model: "<p>x + 1/x = 10/3 ⇒ 3x² + 3 = 10x ⇒ <b>3x² − 10x + 3 = 0</b>.</p><p>3x² − 9x − x + 3 = 3x(x − 3) − 1(x − 3) = <b>(3x − 1)(x − 3)</b> = 0 ⇒ <b>x = 3 or 1/3</b>. Check: 3 + 1/3 = 10/3 ✓.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "motion", q: "Two pipes together fill a tank in 6 hours. The larger pipe alone takes 5 hours less than the smaller. Find the time each takes alone.", hint: "1/x + 1/(x − 5) = 1/6.", why: "", points: [{ p: "1/x + 1/(x − 5) = 1/6", m: 1, k: ["1/x", "1/6"] }, { p: "x² − 17x + 30 = 0", m: 1, k: ["x² − 17x + 30", "x^2 - 17x + 30"] }, { p: "(x − 15)(x − 2) = 0; reject 2", m: 1, k: ["15", "reject"] }, { p: "Smaller 15 h, larger 10 h; check 1/15 + 1/10 = 1/6", m: 1, k: ["10", "1/6"] }], model: "<p>Let the smaller pipe take x h; the larger takes (x − 5) h. In one hour: 1/x + 1/(x − 5) = 1/6 ⇒ 6(2x − 5) = x(x − 5) ⇒ <b>x² − 17x + 30 = 0</b>.</p><p>(x − 15)(x − 2) = 0 ⇒ x = 15 or 2. x = 2 would give a negative time for the larger pipe, so reject it. <b>Smaller: 15 h, larger: 10 h</b>. Check: 1/15 + 1/10 = 2/30 + 3/30 = 1/6 ✓.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "disc", q: "(a) Define the discriminant and state how it decides the nature of roots. (b) Find the nature of roots of 2x² − 4x + 3 = 0, 9x² − 12x + 4 = 0 and x² − x − 12 = 0. (c) Solve the ones that have real roots.", hint: "Compute D each time.", why: "", points: [{ p: "(a) D = b² − 4ac; >0 distinct, =0 equal, <0 none", m: 1, k: ["b² − 4ac", "distinct", "equal"] }, { p: "(b) 2x² − 4x + 3: D = 16 − 24 = −8 ⇒ no real roots", m: 1, k: ["−8", "-8"] }, { p: "(b) 9x² − 12x + 4: D = 144 − 144 = 0 ⇒ equal", m: 1, k: ["144", "equal"] }, { p: "(b) x² − x − 12: D = 1 + 48 = 49 ⇒ distinct", m: 1, k: ["49"] }, { p: "(c) 9x² − 12x + 4: x = 2/3, 2/3", m: 1, k: ["2/3"] }, { p: "(c) x² − x − 12: x = 4, −3", m: 1, k: ["4", "−3", "-3"] }], model: "<p>(a) For ax² + bx + c = 0, the <b>discriminant</b> is D = b² − 4ac. If <b>D > 0</b>, there are two distinct real roots; if <b>D = 0</b>, two equal real roots; if <b>D < 0</b>, no real roots.</p><p>(b) 2x² − 4x + 3 = 0: D = 16 − 24 = <b>−8</b> ⇒ no real roots. 9x² − 12x + 4 = 0: D = 144 − 144 = <b>0</b> ⇒ equal roots. x² − x − 12 = 0: D = 1 + 48 = <b>49</b> ⇒ two distinct real (rational) roots.</p><p>(c) 9x² − 12x + 4 = (3x − 2)² = 0 ⇒ <b>x = 2/3, 2/3</b>. x² − x − 12 = (x − 4)(x + 3) = 0 ⇒ <b>x = 4 or −3</b>.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "word", q: "A farmer wants a square plot of area 196 m² for a nursery. The side of the plot must be:", o: ["14 m", "49 m", "98 m", "7 m"], a: 0, hint: "x² = 196.", why: "<b>14 m</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "motion", q: "A cyclist covers 60 km. Going 5 km/h faster would save 1 hour. Her usual speed is:", o: ["15 km/h", "20 km/h", "12 km/h", "10 km/h"], a: 0, hint: "x² + 5x − 300 = 0.", why: "60/15 = 4 h, 60/20 = 3 h ⇒ <b>15 km/h</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "word", passage: "A school hall's floor is a rectangle whose length is 2 m more than its breadth; its area is 80 m².", q: "The equation is:", o: ["x² + 2x − 80 = 0", "x² − 2x − 80 = 0", "x² + 2x + 80 = 0", "2x + 2 = 80"], a: 0, hint: "x(x + 2) = 80.", why: "<b>x² + 2x − 80 = 0</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "disc", passage: "Same hall.", q: "The discriminant of the equation is:", o: ["324", "320", "−316", "4"], a: 0, hint: "4 + 320.", why: "<b>324</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "word", passage: "Same hall.", q: "The length of the hall is:", o: ["10 m", "8 m", "18 m", "12 m"], a: 0, hint: "x = 8.", why: "Breadth 8 m ⇒ length <b>10 m</b>." }
  ],
  find: {
    mcq: [
      { s: "ax² + bx + c = 0 with a ≠ 0.", o: ["Standard form of a quadratic", "Linear equation", "Discriminant", "Formula"], a: 0, c: "std", d: "E", why: "<b>Standard form</b>." },
      { s: "x² terms cancel after expanding.", o: ["Not a quadratic", "Quadratic", "Cubic", "Equal roots"], a: 0, c: "std", d: "M", why: "<b>Not quadratic</b>." },
      { s: "Split −x as −4x + 3x.", o: ["Factorisation", "Quadratic formula", "Discriminant", "Word problem"], a: 0, c: "fact", d: "E", why: "<b>Factorisation</b>." },
      { s: "Substitute a known root to find p.", o: ["Using a given root", "Discriminant", "Formula", "Speed problem"], a: 0, c: "fact", d: "M", why: "<b>Given root</b>." },
      { s: "(−b ± √D)/2a.", o: ["Quadratic formula", "Factorisation", "Nature of roots", "Standard form"], a: 0, c: "formula", d: "C", why: "<b>Formula</b>." },
      { s: "Roots (3 ± √3)/2.", o: ["Irrational roots via formula", "Equal roots", "No real roots", "Linear"], a: 0, c: "formula", d: "C", why: "<b>Formula</b>." },
      { s: "b² − 4ac is positive.", o: ["Two distinct real roots", "Equal roots", "No real roots", "One root"], a: 0, c: "disc", d: "M", why: "<b>D > 0</b>." },
      { s: "D = 0.", o: ["Two equal real roots", "No real roots", "Distinct roots", "Three roots"], a: 0, c: "disc", d: "E", why: "<b>Equal</b>." },
      { s: "D is negative.", o: ["No real roots", "Equal roots", "Distinct roots", "Rational roots"], a: 0, c: "disc", d: "M", why: "<b>No real roots</b>." },
      { s: "Put b² − 4ac = 0 and solve for k.", o: ["Finding k for equal roots", "Factorisation", "Speed problem", "Standard form"], a: 0, c: "findk", d: "E", why: "<b>Find k</b>." },
      { s: "k² = 24 gives k = ±2√6.", o: ["Finding k for equal roots", "Area problem", "Formula", "Factorisation"], a: 0, c: "findk", d: "M", why: "<b>Find k</b>." },
      { s: "Consecutive integers with product 306.", o: ["Number word problem", "Speed problem", "Find k", "Discriminant"], a: 0, c: "word", d: "E", why: "<b>Number problem</b>." },
      { s: "Breadth −12 is thrown out.", o: ["Rejecting unrealistic roots", "Equal roots", "No real roots", "Formula"], a: 0, c: "word", d: "M", why: "<b>Reject</b>." },
      { s: "Ages lead to D < 0.", o: ["Situation impossible", "Equal ages", "Two ages", "Linear"], a: 0, c: "word", d: "C", why: "<b>Impossible</b>." },
      { s: "480/x − 480/(x + 8) = 2.", o: ["Speed word problem", "Area problem", "Number problem", "Find k"], a: 0, c: "motion", d: "M", why: "<b>Speed</b>." },
      { s: "1/x + 1/(x − 5) = 1/6.", o: ["Work (pipes) problem", "Speed problem", "Area problem", "Discriminant"], a: 0, c: "motion", d: "E", why: "<b>Work</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["a ≠ 0.", "Standard form and identifying quadratics", "std"], ["Split the middle term.", "Roots by factorisation", "fact"], ["(−b ± √D)/2a.", "Quadratic formula", "formula"], ["b² − 4ac.", "Discriminant and nature of roots", "disc"], ["Set D = 0 to find k.", "Finding k for equal or real roots", "findk"], ["Train time saved.", "Word problems (speed and work)", "motion"]] }
    ],
    wrong: [
      { stmts: ["D > 0: two distinct real roots.", "D = 0: two equal real roots.", "D < 0: two equal roots.", "D = b² − 4ac."], a: 2, c: "disc", why: "D < 0 gives <b>no real roots</b>." },
      { stmts: ["x² − 5x + 6 = 0 has roots 2, 3.", "2x² − 7x + 3 = 0 has roots 3, 1/2.", "x² + 4x − 5 = 0 has roots −1, 5.", "2x² − x − 6 = 0 has roots 2, −3/2."], a: 2, c: "fact", why: "Roots are <b>1 and −5</b>." },
      { stmts: ["a can be any real number except 0.", "A quadratic has at most 2 roots.", "x(x + 1) + 8 = (x + 2)(x − 2) is quadratic.", "Simplify before deciding."], a: 2, c: "std", why: "It reduces to <b>x + 12 = 0</b>, linear." }
    ],
    para: [
      { target: "Discriminant and nature of roots", c: "disc", sents: ["A student was asked about x² + x + 1 = 0.", "She computed b² − 4ac = −3 and said the equation has no real roots.", "Her calculator was new.", "It was a sunny day."], a: 1, why: "<b>Discriminant</b>." },
      { target: "Word problems (speed and work)", c: "motion", sents: ["A bus company planned a 480 km route.", "Raising the speed by 8 km/h would cut 2 hours, giving 480/x − 480/(x + 8) = 2.", "The bus was red.", "Passengers slept."], a: 1, why: "<b>Speed problem</b>." },
      { target: "Roots by factorisation", c: "fact", sents: ["The class looked at 6x² − x − 2 = 0.", "They split −x as −4x + 3x and wrote (3x − 2)(2x + 1) = 0.", "The board was white.", "Lunch was soon."], a: 1, why: "<b>Factorisation</b>." }
    ],
    explain: [
      { s: "x² + 1 = 0 has no real solution.", o: ["D = −4 < 0", "a = 0", "It is linear", "It has three roots"], a: 0, c: "disc", why: "<b>D < 0</b>." },
      { s: "The negative breadth is rejected.", o: ["Lengths cannot be negative", "D is negative", "a = 0", "It is irrational"], a: 0, c: "word", why: "<b>Unrealistic</b>." },
      { s: "We set D = 0 for equal roots.", o: ["Then both roots equal −b/2a", "Then roots vanish", "Then a = 0", "Then it is linear"], a: 0, c: "findk", why: "<b>√D = 0</b>." },
      { s: "Simplify before calling an equation quadratic.", o: ["The x² terms might cancel", "Formula needs it", "D needs it", "Roots need it"], a: 0, c: "std", why: "<b>x² may cancel</b>." }
    ]
  }
});
