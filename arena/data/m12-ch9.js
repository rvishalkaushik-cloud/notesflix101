/* Revision Arena · Class XII Mathematics · Chapter 9 · Differential Equations (rationalised: no formation of differential equations). Original examples; every solution checked by substituting back. */
NFArena.register({
  id: "m12-ch9", cls: "XII", subject: "Mathematics", unit: "Chapter", num: "9",
  title: "Differential Equations",
  tagline: "Order and degree, general and particular solutions, variables separable, homogeneous and linear first-order equations.",
  notesLink: "../#m12-ch9",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Maths hard: about 4 pages. Order and degree, and the three solving methods as clue tables, solved questions (incl. a 5-mark one), MCQs and practice. Free to view, print and download as PDF.", url:"print/m12-ch9-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: choosing the method, integrating factor, y = vx, particular solutions, growth problems, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/m12-ch9-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    order: { n: "Order and degree", s: "basics" },
    soln: { n: "General and particular solutions", s: "basics" },
    sep: { n: "Variables separable", s: "separable" },
    growth: { n: "Growth and decay models", s: "separable" },
    homfn: { n: "Homogeneous function test", s: "homogeneous" },
    hom: { n: "Homogeneous equations (y = vx)", s: "homogeneous" },
    linear: { n: "Linear equation dy/dx + Py = Q", s: "linear" },
    ifac: { n: "Integrating factor", s: "linear" }
  },
  overview: {
    text: "A <b>differential equation</b> links x, y and derivatives of y. Its <b>order</b> is the highest derivative present; its <b>degree</b> is the power of that highest derivative when the equation is a polynomial in the derivatives. A <b>general solution</b> has as many arbitrary constants as the order; a <b>particular solution</b> fixes them using given conditions. We solve three first-order types: <b>variables separable</b>, <b>homogeneous</b> and <b>linear</b>.",
    points: [
      "Separable: bring all y-terms with dy and x-terms with dx, then integrate both sides.",
      "Homogeneous: dy/dx = F(y/x); put y = vx, dy/dx = v + x dv/dx.",
      "Linear: dy/dx + Py = Q, IF = e^(∫P dx), y · IF = ∫Q · IF dx + C.",
      "Always check a solution by substituting it back."
    ],
    map: {
      center: "Differential equations",
      branches: [
        { t: "Basics", c: ["Order", "Degree (if polynomial in derivatives)", "General vs particular"] },
        { t: "Separable", c: ["f(y) dy = g(x) dx", "Growth and decay", "Initial condition"] },
        { t: "Homogeneous", c: ["F(λx, λy) = λⁿF", "y = vx", "Separate v and x"] },
        { t: "Linear", c: ["dy/dx + Py = Q", "IF = e^∫P", "dx/dy + P₁x = Q₁"] }
      ]
    }
  },
  sections: [
    {
      id: "basics", title: "Order, degree and solutions", sub: "Reading an equation", icon: "🔢", color: "#2F6BFF",
      quick: [
        "<b>Order</b> = order of the highest derivative. <b>Degree</b> = power of that highest derivative, after the equation is made a polynomial in derivatives.",
        "(d²y/dx²)³ + (dy/dx)² + y = 0: order 2, degree 3.",
        "d³y/dx³ + 2 d²y/dx² + dy/dx = 0: order 3, degree 1.",
        "dy/dx + sin(dy/dx) = 0: order 1, <b>degree not defined</b> (not a polynomial in dy/dx).",
        "A <b>general solution</b> has as many arbitrary constants as the order; a <b>particular solution</b> has none.",
        "Check: y = e^(2x) satisfies y″ − 4y = 0, since y″ = 4e^(2x)."
      ],
      cards: [
        { t: "Worked: particular solution", tag: "numerical", b: "<p>dy/dx = 2x, y(0) = 3: y = x² + C; y(0) = 3 ⇒ C = 3 ⇒ <b>y = x² + 3</b>.</p>" },
        { t: "Degree trap", tag: "hook", b: "<p><b>“Sin, log or eˣ of a derivative ⇒ no degree.”</b> The order is still defined.</p>" }
      ],
      exam: ["State order and degree separately.", "Write the general solution with C before applying the condition."]
    },
    {
      id: "separable", title: "Variables separable", sub: "Separate and integrate", icon: "↔️", color: "#12B5A6",
      quick: [
        "If dy/dx = g(x) h(y), write <b>dy/h(y) = g(x) dx</b> and integrate both sides.",
        "dy/dx = xy ⇒ dy/y = x dx ⇒ log|y| = x²/2 + C ⇒ y = A e^(x²/2).",
        "dy/dx = (1 + y²)/(1 + x²) ⇒ tan⁻¹y = tan⁻¹x + C.",
        "dy/dx = e^(x − y) = eˣ/eʸ ⇒ eʸ dy = eˣ dx ⇒ eʸ = eˣ + C.",
        "<b>Growth/decay</b>: dP/dt = kP ⇒ P = P₀ e^(kt) (k > 0 growth, k < 0 decay).",
        "If P doubles in T years, k = (log 2)/T, and P is 4P₀ after 2T years."
      ],
      cards: [
        { t: "Worked: population", tag: "numerical", b: "<p>P(0) = 1000, doubles in 5 years ⇒ P = 1000 e^(kt), e^(5k) = 2. After 10 years: 1000 (e^(5k))² = <b>4000</b>.</p>" }
      ],
      exam: ["Only one constant C after integrating both sides.", "Write log|y|, not log y."]
    },
    {
      id: "homogeneous", title: "Homogeneous equations", sub: "Substitute y = vx", icon: "⚖️", color: "#FF8A1F",
      quick: [
        "F(x, y) is <b>homogeneous of degree n</b> if F(λx, λy) = λⁿ F(x, y). x² + xy is degree 2; x² + y is not homogeneous.",
        "dy/dx = f(x, y)/g(x, y) is homogeneous if f and g are homogeneous of the <b>same degree</b>.",
        "Method: y = vx, dy/dx = v + x dv/dx; then separate v and x.",
        "dy/dx = (x + y)/x: v + x dv/dx = 1 + v ⇒ dv = dx/x ⇒ v = log|x| + C ⇒ <b>y = x log|x| + Cx</b>.",
        "(x² + y²) dx = 2xy dy gives <b>x² − y² = Cx</b>.",
        "Replace v by y/x at the end."
      ],
      cards: [
        { t: "Worked: check by substituting", tag: "numerical", b: "<p>y = x log|x| + Cx ⇒ y′ = log|x| + 1 + C. And (x + y)/x = 1 + log|x| + C ✓.</p>" }
      ],
      exam: ["Show F(λx, λy) = λⁿF(x, y) to prove homogeneity.", "Substitute y = vx clearly."]
    },
    {
      id: "linear", title: "Linear first-order equations", sub: "The integrating factor", icon: "📐", color: "#7B4DFF",
      quick: [
        "Standard form: <b>dy/dx + P y = Q</b>, P and Q functions of x (or constants).",
        "<b>IF = e^(∫P dx)</b>; solution: <b>y × IF = ∫(Q × IF) dx + C</b>.",
        "dy/dx + y = eˣ: IF = eˣ ⇒ y eˣ = e^(2x)/2 + C ⇒ y = eˣ/2 + C e^(−x).",
        "dy/dx + y tan x = sec x: IF = sec x ⇒ y sec x = tan x + C ⇒ y = sin x + C cos x.",
        "x dy/dx + 2y = x² (x > 0): divide by x first ⇒ P = 2/x, IF = x² ⇒ y = x²/4 + C/x².",
        "If it is linear in x: <b>dx/dy + P₁x = Q₁</b>, IF = e^(∫P₁ dy), x × IF = ∫Q₁ × IF dy + C."
      ],
      cards: [
        { t: "Worked: with a condition", tag: "numerical", b: "<p>dy/dx + 2y = 4, y(0) = 0: IF = e^(2x) ⇒ y e^(2x) = 2e^(2x) + C ⇒ y = 2 + C e^(−2x); C = −2 ⇒ <b>y = 2 − 2e^(−2x)</b>.</p>" },
        { t: "IF hook", tag: "hook", b: "<p><b>“Divide first, then e to the integral of P.”</b> The coefficient of dy/dx must be 1.</p>" }
      ],
      exam: ["Write P and Q before finding the IF.", "e^(log f) = f: simplify the IF."]
    }
  ],
  flashcards: [
    { k: "Definition", c: "order", q: "Order of a differential equation?", a: "Order of the highest derivative present." },
    { k: "Definition", c: "order", q: "When is the degree not defined?", a: "When it is not a polynomial in the derivatives (e.g. sin(dy/dx))." },
    { k: "Example", c: "order", q: "Order and degree of (y″)³ + (y′)² + y = 0?", a: "Order 2, degree 3." },
    { k: "Rule", c: "soln", q: "Number of arbitrary constants in the general solution?", a: "Equal to the order." },
    { k: "Definition", c: "soln", q: "Particular solution?", a: "A solution with no arbitrary constants (fixed by conditions)." },
    { k: "Method", c: "sep", q: "Variables separable method?", a: "f(y) dy = g(x) dx, then integrate both sides." },
    { k: "Example", c: "sep", q: "Solve dy/dx = xy.", a: "y = A e^(x²/2)." },
    { k: "Example", c: "sep", q: "Solve dy/dx = e^(x − y).", a: "eʸ = eˣ + C." },
    { k: "Model", c: "growth", q: "Solution of dP/dt = kP?", a: "P = P₀ e^(kt)." },
    { k: "Test", c: "homfn", q: "F(x, y) is homogeneous of degree n if…", a: "F(λx, λy) = λⁿ F(x, y)." },
    { k: "Method", c: "hom", q: "Substitution for a homogeneous equation?", a: "y = vx, dy/dx = v + x dv/dx." },
    { k: "Example", c: "hom", q: "Solve dy/dx = (x + y)/x.", a: "y = x log|x| + Cx." },
    { k: "Form", c: "linear", q: "Standard linear form?", a: "dy/dx + Py = Q." },
    { k: "Formula", c: "ifac", q: "Integrating factor?", a: "e^(∫P dx)." },
    { k: "Formula", c: "linear", q: "Solution of a linear equation?", a: "y × IF = ∫Q × IF dx + C." },
    { k: "Example", c: "ifac", q: "IF of dy/dx + y tan x = sec x?", a: "sec x." },
    { k: "Example", c: "ifac", q: "IF of dy/dx + (1/x) y = x² (x > 0)?", a: "x." },
    { k: "Form", c: "linear", q: "Linear in x form?", a: "dx/dy + P₁x = Q₁, IF = e^(∫P₁ dy)." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Bacteria in a dish",
      text: "<p>The number of bacteria N grows at a rate proportional to N. At t = 0 there are 500 bacteria, and the count doubles every 3 hours.</p>",
      qs: [
        { q: "Write and solve the differential equation.", m: 2, type: "Separable", c: "growth", hint: "dN/dt = kN.", points: [{ p: "dN/dt = kN ⇒ dN/N = k dt", m: 1, k: ["dn/dt = kn", "dn/n"] }, { p: "N = 500 e^(kt)", m: 1, k: ["500 e", "500e"] }], structure: ["Equation, solve."], model: "<p>dN/dt = kN ⇒ dN/N = k dt ⇒ log N = kt + C. N(0) = 500 ⇒ <b>N = 500 e^(kt)</b>.</p>" },
        { q: "How many bacteria are there after 9 hours?", m: 1, type: "Apply", c: "growth", hint: "Three doublings.", points: [{ p: "e^(3k) = 2 ⇒ N(9) = 500 × 2³ = 4000", m: 1, k: ["4000"] }], structure: ["One line."], model: "<p>e^(3k) = 2, so N(9) = 500 (e^(3k))³ = 500 × 8 = <b>4000</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Reading the equation",
      text: "<p><b>Ira</b> is sorting three equations for a quiz: (i) (d²y/dx²)³ + (dy/dx)² + y = 0, (ii) d³y/dx³ + 2 d²y/dx² + dy/dx = 0, (iii) dy/dx + sin(dy/dx) = 0.</p>",
      qs: [
        { q: "State the order and degree of each.", m: 3, type: "Order/degree", c: "order", hint: "Highest derivative; its power.", points: [{ p: "(i) order 2, degree 3", m: 1, k: ["order 2", "degree 3"] }, { p: "(ii) order 3, degree 1", m: 1, k: ["order 3", "degree 1"] }, { p: "(iii) order 1, degree not defined", m: 1, k: ["not defined"] }], structure: ["Three answers."], model: "<p>(i) <b>order 2, degree 3</b>. (ii) <b>order 3, degree 1</b>. (iii) <b>order 1; degree not defined</b>, because sin(dy/dx) is not a polynomial in dy/dx.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Spot the type",
      text: "<p>A student must solve dy/dx = (1 + y²)/(1 + x²) and dy/dx = (x + y)/x.</p>",
      qs: [
        { q: "Solve the first equation.", m: 2, type: "Separable", c: "sep", hint: "Separate.", points: [{ p: "dy/(1 + y²) = dx/(1 + x²)", m: 1, k: ["dy/(1 + y²)", "separate"] }, { p: "tan⁻¹y = tan⁻¹x + C", m: 1, k: ["tan⁻¹y = tan⁻¹x", "tan^-1"] }], structure: ["Separate, integrate."], model: "<p>dy/(1 + y²) = dx/(1 + x²) ⇒ <b>tan⁻¹y = tan⁻¹x + C</b>.</p>" },
        { q: "Show the second is homogeneous and solve it.", m: 3, type: "Homogeneous", c: "hom", hint: "y = vx.", points: [{ p: "(x + y)/x = 1 + y/x: a function of y/x", m: 1, k: ["y/x", "homogeneous"] }, { p: "y = vx ⇒ v + x dv/dx = 1 + v ⇒ dv = dx/x", m: 1, k: ["dv = dx/x", "y = vx"] }, { p: "y = x log|x| + Cx", m: 1, k: ["x log|x| + cx", "xlog|x|+cx"] }], structure: ["Test, substitute, solve."], model: "<p>(x + y)/x = 1 + y/x, a function of y/x, so it is homogeneous.</p><p>Put y = vx: v + x dv/dx = 1 + v ⇒ dv = dx/x ⇒ v = log|x| + C.</p><p>So <b>y = x log|x| + Cx</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "A filling tank",
      text: "<p>Salt in a tank changes by dS/dt + 2S = 4 (kg, minutes). Initially the tank has no salt.</p>",
      qs: [
        { q: "Find S(t).", m: 3, type: "Linear", c: "linear", hint: "IF = e^(2t).", points: [{ p: "P = 2, Q = 4; IF = e^(2t)", m: 1, k: ["e^(2t)", "e²ᵗ"] }, { p: "S e^(2t) = 2e^(2t) + C ⇒ S = 2 + C e^(−2t)", m: 1, k: ["2 + c e", "2+ce"] }, { p: "S(0) = 0 ⇒ C = −2 ⇒ S = 2 − 2e^(−2t)", m: 1, k: ["2 − 2e", "2-2e"] }], structure: ["IF, solve, condition."], model: "<p>Linear with P = 2, Q = 4: IF = e^(2t).</p><p>S e^(2t) = ∫4e^(2t) dt = 2e^(2t) + C ⇒ S = 2 + C e^(−2t). S(0) = 0 ⇒ C = −2.</p><p><b>S = 2 − 2e^(−2t)</b>.</p>" },
        { q: "What value does S approach after a long time?", m: 1, type: "Interpret", c: "linear", hint: "e^(−2t) → 0.", points: [{ p: "S → 2 kg", m: 1, k: ["2"] }], structure: ["One line."], model: "<p>As t grows, e^(−2t) → 0, so <b>S → 2 kg</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "A tougher homogeneous equation",
      text: "<p>In an olympiad round: solve (x² + y²) dx = 2xy dy, and solve x dy/dx + 2y = x² for x > 0.</p>",
      qs: [
        { q: "Solve (x² + y²) dx = 2xy dy.", m: 3, type: "Homogeneous", c: "hom", hint: "dy/dx = (1 + v²)/(2v).", points: [{ p: "y = vx: x dv/dx = (1 − v²)/(2v)", m: 1, k: ["(1 − v²)/(2v)", "1-v^2"] }, { p: "2v dv/(1 − v²) = dx/x ⇒ −log|1 − v²| = log|x| + c", m: 1, k: ["log|1 − v²|", "log|1-v^2|"] }, { p: "x² − y² = Cx", m: 1, k: ["x² − y² = cx", "x^2-y^2=cx"] }], structure: ["Substitute, separate, simplify."], model: "<p>dy/dx = (x² + y²)/(2xy). Put y = vx: v + x dv/dx = (1 + v²)/(2v) ⇒ x dv/dx = (1 − v²)/(2v).</p><p>2v dv/(1 − v²) = dx/x ⇒ −log|1 − v²| = log|x| + c ⇒ x(1 − v²) = C.</p><p>With v = y/x: <b>x² − y² = Cx</b>.</p>" },
        { q: "Solve x dy/dx + 2y = x² (x > 0).", m: 2, type: "Linear", c: "ifac", hint: "Divide by x first.", points: [{ p: "dy/dx + (2/x) y = x; IF = x²", m: 1, k: ["x²", "x^2", "2/x"] }, { p: "x² y = x⁴/4 + C ⇒ y = x²/4 + C/x²", m: 1, k: ["x²/4 + c/x²", "x^2/4"] }], structure: ["Standard form, solve."], model: "<p>Divide by x: dy/dx + (2/x) y = x. IF = e^(2 log x) = x².</p><p>x² y = ∫x³ dx = x⁴/4 + C ⇒ <b>y = x²/4 + C/x²</b>.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "order", q: "The order of d²y/dx² + 3(dy/dx)⁴ + y = 0 is:", o: ["2", "4", "1", "3"], a: 0, hint: "Highest derivative.", why: "<b>2</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "order", q: "The degree of (d²y/dx²)² + (dy/dx)³ = 0 is:", o: ["2", "3", "1", "Not defined"], a: 0, hint: "Power of y″.", why: "<b>2</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "soln", q: "The general solution of a third-order equation has how many arbitrary constants?", o: ["3", "1", "2", "0"], a: 0, hint: "Equal to order.", why: "<b>3</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "ifac", q: "The integrating factor of dy/dx + y/x = x² (x > 0) is:", o: ["x", "1/x", "eˣ", "log x"], a: 0, hint: "e^(log x).", why: "<b>x</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "sep", q: "The solution of dy/dx = e^(x − y) is:", o: ["eʸ = eˣ + C", "e^(−y) = eˣ + C", "y = x + C", "eˣ eʸ = C"], a: 0, hint: "Separate.", why: "<b>eʸ = eˣ + C</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "homfn", q: "Which function is homogeneous?", o: ["x² + xy", "x² + y", "x + sin y", "eˣ + y"], a: 0, hint: "Same degree terms.", why: "<b>x² + xy</b> (degree 2)." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "ifac", q: "The IF of dy/dx + y tan x = sec x is:", o: ["sec x", "cos x", "tan x", "e^(tan x)"], a: 0, hint: "e^(log sec x).", why: "<b>sec x</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "linear", q: "The solution of dy/dx − y/x = x (x > 0) is:", o: ["y = x² + Cx", "y = x²/2 + C", "y = x + C/x", "y = Cx²"], a: 0, hint: "IF = 1/x.", why: "y/x = x + C ⇒ <b>y = x² + Cx</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "order", q: "The degree of dy/dx + sin(dy/dx) = 0 is not defined.", r: "The equation is not a polynomial in dy/dx.", a: 0, hint: "sin of a derivative.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "hom", q: "dy/dx = (x + y)/x is solved by putting y = vx.", r: "dy/dx = (x + y)/x is a linear equation.", a: 1, hint: "It is both.", why: "Both true (it is also linear: y′ − y/x = 1), but R does not explain A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "soln", q: "y = e^(2x) is a solution of y″ − 4y = 0.", r: "The general solution of a second-order equation has one arbitrary constant.", a: 2, hint: "Two constants.", why: "A true; R false (it has two)." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "soln", q: "A particular solution contains no arbitrary constant.", a: true, hint: "Fixed by conditions.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "linear", q: "In dy/dx + Py = Q, IF = e^(∫Q dx).", a: false, hint: "Uses P.", why: "False: e^(∫P dx)." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "homfn", q: "x² + y is a homogeneous function.", a: false, hint: "Degrees differ.", why: "False." },
    { id: "q15", t: "match", d: "E", m: 4, c: "order", q: "Match the equation with its order and degree.", pairs: [["(y″)³ + (y′)² + y = 0", "Order 2, degree 3"], ["y‴ + 2y″ + y′ = 0", "Order 3, degree 1"], ["y′ + sin(y′) = 0", "Order 1, degree not defined"], ["(y′)² = x", "Order 1, degree 2"]], hint: "Highest derivative.", why: "Read the highest derivative and its power." },
    { id: "q16", t: "match", d: "M", m: 4, c: "sep", q: "Match the equation with its solution.", pairs: [["dy/dx = xy", "y = A e^(x²/2)"], ["dy/dx = e^(x − y)", "eʸ = eˣ + C"], ["dy/dx = (1 + y²)/(1 + x²)", "tan⁻¹y = tan⁻¹x + C"], ["dy/dx = 2x, y(0) = 3", "y = x² + 3"]], hint: "Separate.", why: "Each by separation of variables." },
    { id: "q17", t: "match", d: "M", m: 4, c: "ifac", q: "Match the linear equation with its integrating factor.", pairs: [["dy/dx + y = eˣ", "eˣ"], ["dy/dx + y tan x = sec x", "sec x"], ["dy/dx + (2/x) y = x", "x²"], ["dy/dx − y/x = x", "1/x"]], hint: "e^(∫P).", why: "IF = e^(∫P dx)." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "order", q: "The order of d³y/dx³ + y = 0 is ______.", acc: ["3", "three"], hint: "Highest derivative.", why: "<b>3</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "hom", q: "For a homogeneous equation we substitute y = ______.", acc: ["vx"], hint: "v times x.", why: "<b>vx</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "ifac", q: "The IF of dy/dx + 2y = 4 is e^(______).", acc: ["2x"], hint: "∫2 dx.", why: "<b>2x</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "growth", q: "A quantity obeying dP/dt = kP doubles in 4 years. After 12 years it is ______ times the initial value.", acc: ["8", "eight"], hint: "Three doublings.", why: "2³ = <b>8</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "linear", q: "Name the factor used to solve a linear differential equation.", acc: ["integrating factor", "if"], hint: "IF.", why: "<b>Integrating factor</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "sep", q: "Solve dy/dx = xy (write y in terms of x and A).", acc: ["y = a e^(x²/2)", "y=ae^(x^2/2)", "y = ae^(x²/2)", "y=a e^(x^2/2)"], hint: "log|y| = x²/2 + C.", why: "<b>y = A e^(x²/2)</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "linear", q: "Solve dy/dx + y = eˣ.", hint: "IF = eˣ.", why: "", points: [{ p: "P = 1, Q = eˣ, IF = eˣ", m: 1, k: ["if = eˣ", "if = e^x"] }, { p: "y eˣ = ∫e^(2x) dx = e^(2x)/2 + C", m: 1, k: ["e^(2x)/2", "e²ˣ/2"] }, { p: "y = eˣ/2 + C e^(−x)", m: 1, k: ["eˣ/2 + c e", "e^x/2"] }], model: "<p>P = 1, Q = eˣ, IF = e^(∫1 dx) = eˣ.</p><p>y eˣ = ∫eˣ · eˣ dx = e^(2x)/2 + C ⇒ <b>y = eˣ/2 + C e^(−x)</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "linear", q: "Find the particular solution of dy/dx + y tan x = sec x, given y = 2 when x = 0.", hint: "IF = sec x.", why: "", points: [{ p: "IF = e^(∫tan x dx) = sec x", m: 1, k: ["sec x"] }, { p: "y sec x = ∫sec²x dx = tan x + C ⇒ y = sin x + C cos x", m: 1, k: ["sin x + c cos x"] }, { p: "y(0) = 2 ⇒ C = 2 ⇒ y = sin x + 2 cos x", m: 1, k: ["sin x + 2 cos x"] }], model: "<p>IF = e^(∫tan x dx) = e^(log sec x) = sec x.</p><p>y sec x = ∫sec x · sec x dx = tan x + C ⇒ y = sin x + C cos x.</p><p>y(0) = 2 ⇒ C = 2 ⇒ <b>y = sin x + 2 cos x</b>.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "sep", q: "Find the particular solution of dy/dx = (1 + y²)/(1 + x²), given y = 1 when x = 0.", hint: "tan⁻¹ on both sides.", why: "", points: [{ p: "dy/(1 + y²) = dx/(1 + x²)", m: 1, k: ["separate", "dy/(1 + y²)"] }, { p: "tan⁻¹y = tan⁻¹x + C", m: 1, k: ["tan⁻¹y = tan⁻¹x"] }, { p: "x = 0, y = 1 ⇒ C = π/4", m: 1, k: ["π/4"] }, { p: "tan⁻¹y = tan⁻¹x + π/4, i.e. y = (1 + x)/(1 − x)", m: 1, k: ["(1 + x)/(1 − x)", "(1+x)/(1-x)", "+ π/4"] }], model: "<p>Separate: dy/(1 + y²) = dx/(1 + x²) ⇒ tan⁻¹y = tan⁻¹x + C.</p><p>x = 0, y = 1: π/4 = 0 + C ⇒ C = π/4.</p><p><b>tan⁻¹y = tan⁻¹x + π/4</b>; taking tan of both sides, y = (1 + x)/(1 − x).</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "hom", q: "Show that (x² + y²) dx = 2xy dy is homogeneous and solve it.", hint: "y = vx.", why: "", points: [{ p: "F(x, y) = (x² + y²)/(2xy); F(λx, λy) = F(x, y) ⇒ degree 0", m: 1, k: ["λ", "degree 0", "homogeneous"] }, { p: "y = vx ⇒ x dv/dx = (1 − v²)/(2v)", m: 1, k: ["(1 − v²)/(2v)", "1-v^2"] }, { p: "∫2v/(1 − v²) dv = ∫dx/x ⇒ −log|1 − v²| = log|x| + c", m: 1, k: ["log|1 − v²|"] }, { p: "x² − y² = Cx", m: 1, k: ["x² − y² = cx", "x^2-y^2=cx"] }], model: "<p>dy/dx = (x² + y²)/(2xy) = F(x, y), and F(λx, λy) = λ⁰F(x, y): homogeneous of degree 0.</p><p>y = vx: v + x dv/dx = (1 + v²)/(2v) ⇒ x dv/dx = (1 − v²)/(2v).</p><p>∫2v/(1 − v²) dv = ∫dx/x ⇒ −log|1 − v²| = log|x| + c ⇒ x(1 − v²) = C.</p><p><b>x² − y² = Cx</b>.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "linear", q: "(a) Solve x dy/dx + 2y = x² (x > 0). (b) Find the particular solution of dy/dx + 2y = 4 with y(0) = 0, and its limiting value as x → ∞.", hint: "Standard form first.", why: "", points: [{ p: "(a) dy/dx + (2/x) y = x", m: 1, k: ["2/x"] }, { p: "(a) IF = e^(2 log x) = x²", m: 1, k: ["x²", "x^2"] }, { p: "(a) x² y = x⁴/4 + C ⇒ y = x²/4 + C/x²", m: 1, k: ["x²/4 + c/x²", "x^2/4"] }, { p: "(b) IF = e^(2x); y = 2 + C e^(−2x)", m: 1, k: ["e^(2x)", "2 + c e"] }, { p: "(b) y(0) = 0 ⇒ y = 2 − 2e^(−2x)", m: 1, k: ["2 − 2e", "2-2e"] }, { p: "(b) y → 2", m: 1, k: ["→ 2", "tends to 2", "2"] }], model: "<p>(a) Divide by x: dy/dx + (2/x) y = x. IF = e^(∫2/x dx) = x². x² y = ∫x³ dx = x⁴/4 + C ⇒ <b>y = x²/4 + C/x²</b>.</p><p>(b) IF = e^(2x): y e^(2x) = ∫4e^(2x) dx = 2e^(2x) + C ⇒ y = 2 + C e^(−2x). y(0) = 0 ⇒ C = −2 ⇒ <b>y = 2 − 2e^(−2x)</b>. As x → ∞, e^(−2x) → 0, so <b>y → 2</b>.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "growth", q: "A deposit grows continuously at dA/dt = 0.05A. Its value after t years is:", o: ["A₀ e^(0.05t)", "A₀(1 + 0.05t)", "A₀ + 0.05t", "0.05 A₀ t"], a: 0, hint: "dA/dt = kA.", why: "<b>A₀ e^(0.05t)</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "growth", q: "A medicine level falls by dM/dt = −kM and halves in 6 hours. After 18 hours the level is:", o: ["1/8 of the start", "1/3 of the start", "1/6 of the start", "Zero"], a: 0, hint: "Three halvings.", why: "(1/2)³ = <b>1/8</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "order", passage: "An engineer writes the motion of a spring as d²x/dt² + 9x = 0.", q: "The order and degree are:", o: ["2 and 1", "1 and 2", "2 and 2", "9 and 1"], a: 0, hint: "x″.", why: "<b>Order 2, degree 1</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "soln", passage: "The engineer tries x = sin 3t in d²x/dt² + 9x = 0.", q: "Is it a solution?", o: ["Yes: x″ = −9 sin 3t", "No: x″ = 9 sin 3t", "No: it needs two constants", "Only at t = 0"], a: 0, hint: "Differentiate twice.", why: "x″ + 9x = −9 sin 3t + 9 sin 3t = 0: <b>yes</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "linear", passage: "A cooling liquid obeys dT/dt + T = 20 (°C, minutes).", q: "The temperature after a very long time approaches:", o: ["20 °C", "0 °C", "Infinity", "−20 °C"], a: 0, hint: "T = 20 + Ce^(−t).", why: "<b>20 °C</b>." }
  ],
  find: {
    mcq: [
      { s: "The highest derivative in the equation is d³y/dx³.", o: ["Order 3", "Degree 3", "Particular solution", "IF"], a: 0, c: "order", d: "E", why: "<b>Order</b>." },
      { s: "sin(dy/dx) appears, so this number cannot be found.", o: ["Degree", "Order", "IF", "Constant C"], a: 0, c: "order", d: "M", why: "<b>Degree</b> not defined." },
      { s: "A solution with C = 3 fixed using y(0) = 3.", o: ["Particular solution", "General solution", "Integrating factor", "Order"], a: 0, c: "soln", d: "E", why: "<b>Particular</b>." },
      { s: "A solution with two arbitrary constants for a second-order equation.", o: ["General solution", "Particular solution", "Degree", "Homogeneous function"], a: 0, c: "soln", d: "M", why: "<b>General</b>." },
      { s: "dy/y = x dx, then integrate both sides.", o: ["Variables separable", "Linear", "Homogeneous", "Formation"], a: 0, c: "sep", d: "E", why: "<b>Separable</b>." },
      { s: "eʸ dy = eˣ dx.", o: ["Variables separable", "Linear", "Homogeneous", "IF"], a: 0, c: "sep", d: "M", why: "<b>Separable</b>." },
      { s: "P = P₀ e^(kt).", o: ["Growth/decay model", "Linear IF", "Homogeneous", "Degree"], a: 0, c: "growth", d: "E", why: "<b>Growth</b>." },
      { s: "Halves every 6 hours.", o: ["Decay model", "Homogeneous", "Order", "IF"], a: 0, c: "growth", d: "M", why: "<b>Decay</b>." },
      { s: "F(λx, λy) = λ²F(x, y).", o: ["Homogeneous function of degree 2", "Linear equation", "Order 2", "Degree 2"], a: 0, c: "homfn", d: "M", why: "<b>Homogeneous function</b>." },
      { s: "Put y = vx.", o: ["Homogeneous equation", "Linear equation", "Separable only", "Growth"], a: 0, c: "hom", d: "E", why: "<b>Homogeneous</b>." },
      { s: "x² − y² = Cx.", o: ["Solution of (x² + y²) dx = 2xy dy", "Solution of dy/dx = xy", "IF", "Order"], a: 0, c: "hom", d: "C", why: "<b>Homogeneous</b> example." },
      { s: "dy/dx + Py = Q.", o: ["Linear equation", "Homogeneous", "Separable", "Degree"], a: 0, c: "linear", d: "E", why: "<b>Linear</b>." },
      { s: "y × IF = ∫Q × IF dx + C.", o: ["Linear solution", "Separable", "Homogeneous", "Order"], a: 0, c: "linear", d: "M", why: "<b>Linear</b>." },
      { s: "e^(∫P dx).", o: ["Integrating factor", "General solution", "Degree", "Order"], a: 0, c: "ifac", d: "E", why: "<b>IF</b>." },
      { s: "sec x for dy/dx + y tan x = sec x.", o: ["Integrating factor", "Particular solution", "Homogeneous", "Order"], a: 0, c: "ifac", d: "C", why: "<b>IF</b>." },
      { s: "dx/dy + P₁x = Q₁.", o: ["Linear equation in x", "Homogeneous", "Separable", "Degree"], a: 0, c: "linear", d: "C", why: "<b>Linear in x</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Highest derivative present.", "Order and degree", "order"], ["C fixed by y(0).", "General and particular solutions", "soln"], ["f(y) dy = g(x) dx.", "Variables separable", "sep"], ["F(λx, λy) = λⁿF.", "Homogeneous function test", "homfn"], ["y = vx.", "Homogeneous equations (y = vx)", "hom"], ["e^(∫P dx).", "Integrating factor", "ifac"]] }
    ],
    wrong: [
      { stmts: ["Order of y″ + y = 0 is 2.", "Degree of (y″)² + y′ = 0 is 2.", "Degree of y′ + sin(y′) = 0 is 1.", "A particular solution has no arbitrary constants."], a: 2, c: "order", why: "Degree is <b>not defined</b>." },
      { stmts: ["IF of dy/dx + y = eˣ is eˣ.", "IF of dy/dx + y tan x = sec x is sec x.", "IF of dy/dx + y/x = x² is x².", "IF of dy/dx − y/x = x is 1/x."], a: 2, c: "ifac", why: "It is <b>x</b>." },
      { stmts: ["x² + xy is homogeneous of degree 2.", "x² + y is homogeneous.", "y = vx is used for homogeneous equations.", "dy/dx = (x + y)/x is homogeneous."], a: 1, c: "homfn", why: "x² + y is <b>not</b> homogeneous." }
    ],
    para: [
      { target: "Integrating factor", c: "ifac", sents: ["Dev wrote the equation as dy/dx + Py = Q.", "He multiplied both sides by e^(∫P dx) so that the left side became a single derivative.", "His pen ran out.", "The test was in room 12."], a: 1, why: "<b>IF</b>." },
      { target: "Variables separable", c: "sep", sents: ["A rate equation dy/dx = xy appeared in a biology problem.", "Priya moved y to the dy side and x to the dx side before integrating.", "The lab was cold.", "The bell rang."], a: 1, why: "<b>Separable</b>." },
      { target: "Homogeneous equations (y = vx)", c: "hom", sents: ["The equation was dy/dx = (x² + y²)/(2xy).", "Arjun replaced y by vx and dy/dx by v + x dv/dx.", "He used graph paper.", "It was Monday."], a: 1, why: "<b>Homogeneous</b>." }
    ],
    explain: [
      { s: "dy/dx + sin(dy/dx) = 0 has order 1 but no degree.", o: ["It is not a polynomial in dy/dx", "Order is 0", "It has no solution", "It is homogeneous"], a: 0, c: "order", why: "<b>Not a polynomial</b> in the derivative." },
      { s: "We divide x dy/dx + 2y = x² by x first.", o: ["The coefficient of dy/dx must be 1 to read P", "To remove x²", "To make it homogeneous", "To find the order"], a: 0, c: "linear", why: "<b>Standard form</b>." },
      { s: "dy/dx = (x + y)/x suits y = vx.", o: ["It is a function of y/x", "It is separable already", "It is second order", "It has no degree"], a: 0, c: "hom", why: "<b>Homogeneous</b>." },
      { s: "The salt level tends to 2 kg.", o: ["e^(−2t) → 0 as t grows", "C = 2", "The IF is 2", "The order is 2"], a: 0, c: "linear", why: "<b>Exponential term dies out</b>." }
    ]
  }
});
