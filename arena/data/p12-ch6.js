/* Revision Arena · Class XII Physics · Chapter 6 · Electromagnetic Induction (rationalised syllabus). Original examples; every number recomputed with μ₀ = 4π × 10⁻⁷ T m/A. */
NFArena.register({
  id: "p12-ch6", cls: "XII", subject: "Physics", unit: "Chapter", num: "6",
  title: "Electromagnetic Induction",
  tagline: "Magnetic flux, Faraday's law, Lenz's law and energy, motional emf, self-inductance, mutual inductance and the energy stored in an inductor.",
  notesLink: "../#p12-ch6",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Physics hard: about 4 pages. Faraday, Lenz, motional emf and inductance formulas as tables, solved numericals (incl. a 5-mark derivation), MCQs and practice. Free to view, print and download as PDF.", url:"print/p12-ch6-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: motional emf with force and power, rotating rod, inductance derivations, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/p12-ch6-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    flux: { n: "Magnetic flux", s: "faraday" },
    faraday: { n: "Faraday's law of induction", s: "faraday" },
    lenz: { n: "Lenz's law and conservation of energy", s: "lenz" },
    motional: { n: "Motional emf", s: "lenz" },
    self: { n: "Self-inductance", s: "induct" },
    mutual: { n: "Mutual inductance", s: "induct" },
    energy: { n: "Energy stored in an inductor", s: "induct" }
  },
  overview: {
    text: "When the <b>magnetic flux</b> Φ = BA cos θ linked with a circuit changes, an emf is induced: <b>ε = −N dΦ/dt</b> (Faraday). The minus sign is <b>Lenz's law</b>: the induced current opposes the change that causes it, which is how energy is conserved. A rod moving through a field gets a <b>motional emf</b> ε = Blv. A coil opposes changes in its own current (<b>self-inductance</b>, ε = −L dI/dt) and a changing current in one coil induces an emf in a nearby coil (<b>mutual inductance</b>). An inductor stores energy ½LI².",
    points: [
      "Φ = BA cos θ (weber); ε = −N ΔΦ/Δt.",
      "Lenz's law follows from conservation of energy.",
      "Motional emf: ε = Blv; rotating rod: ε = ½Bωl².",
      "Solenoid: L = μ₀N²A/l; U = ½LI²; mutual ε₂ = −M dI₁/dt."
    ],
    map: {
      center: "Electromagnetic induction",
      branches: [
        { t: "Flux", c: ["Φ = BA cos θ", "Weber"] },
        { t: "Faraday & Lenz", c: ["ε = −N dΦ/dt", "Oppose the change", "Energy conservation"] },
        { t: "Motional", c: ["ε = Blv", "Force BIl", "Rotating rod ½Bωl²"] },
        { t: "Inductance", c: ["Self L", "Mutual M", "½LI²"] }
      ]
    }
  },
  sections: [
    {
      id: "faraday", title: "Flux and Faraday's law", sub: "Changing flux makes emf", icon: "🌀", color: "#2F6BFF",
      quick: [
        "<b>Magnetic flux</b> Φ = B·A = BA cos θ (θ between B and the normal). Unit: weber (Wb) = T m².",
        "B = 0.5 T through A = 0.02 m² with θ = 0°: Φ = 0.01 Wb. Turned so the plane is parallel to B (θ = 90°): Φ = 0.",
        "Faraday's experiments: a moving magnet, a moving coil or a changing current nearby all induce current.",
        "<b>Faraday's law</b>: ε = −N dΦ/dt. The emf lasts only while the flux changes.",
        "100 turns, flux falls from 0.01 Wb to 0 in 0.1 s: ε = 100 × 0.01/0.1 = 10 V.",
        "Flux can change by changing B, the area A or the angle θ."
      ],
      cards: [
        { t: "Change hook", tag: "hook", b: "<p><b>“No change, no emf.”</b> A steady flux, however large, induces nothing.</p>" }
      ],
      exam: ["Write Φ with the cos θ term.", "Include N for a coil."]
    },
    {
      id: "lenz", title: "Lenz's law and motional emf", sub: "Opposing the change", icon: "↩️", color: "#12B5A6",
      quick: [
        "<b>Lenz's law</b>: the induced current flows so as to <b>oppose the change</b> in flux that produces it.",
        "N pole moved towards a coil: the near face of the coil becomes an N pole (repels). Moved away: it becomes S (attracts).",
        "Lenz's law is a consequence of <b>conservation of energy</b>: work must be done against the opposing force.",
        "<b>Motional emf</b>: a rod of length l moving at v perpendicular to B: <b>ε = Blv</b>.",
        "B = 0.5 T, l = 0.2 m, v = 10 m/s: ε = 1 V. With R = 2 Ω: I = 0.5 A, opposing force BIl = 0.05 N, power Fv = 0.5 W = I²R ✓.",
        "Rod of length l rotating at ω about one end in B: <b>ε = ½Bωl²</b>. B = 0.5 T, ω = 20 rad/s, l = 1 m: ε = 5 V."
      ],
      cards: [
        { t: "Worked: energy check", tag: "numerical", b: "<p>Mechanical power to keep the rod moving = Fv = 0.05 × 10 = 0.5 W; electrical power = I²R = 0.25 × 2 = 0.5 W ✓. <b>Energy is conserved.</b></p>" }
      ],
      exam: ["State which face becomes N or S.", "Link Lenz's law to energy."]
    },
    {
      id: "induct", title: "Self and mutual inductance", sub: "Coils opposing changes in current", icon: "🔁", color: "#FF8A1F",
      quick: [
        "<b>Self-inductance</b>: NΦ = LI and ε = −L dI/dt (unit henry, H). L = 0.5 H with dI/dt = 10 A/s gives |ε| = 5 V.",
        "Long solenoid: <b>L = μ₀N²A/l</b>. N = 500, A = 10⁻³ m², l = 0.5 m: L = 2π × 10⁻⁴ ≈ 6.3 × 10⁻⁴ H. A core multiplies L by μ<sub>r</sub>.",
        "Inductance acts like <b>inertia</b> for current: it opposes both growth and decay.",
        "<b>Mutual inductance</b>: N₂Φ₂ = MI₁ and ε₂ = −M dI₁/dt. M = 0.2 H, dI₁/dt = 50 A/s ⇒ |ε₂| = 10 V.",
        "Two coaxial solenoids: M = μ₀n₁n₂A l (A and l of the inner coil). M₁₂ = M₂₁.",
        "<b>Energy stored</b>: U = ½LI². L = 0.5 H, I = 4 A ⇒ U = 4 J."
      ],
      cards: [
        { t: "Inertia hook", tag: "hook", b: "<p><b>“L is to current what mass is to velocity.”</b> ½LI² looks like ½mv².</p>" }
      ],
      exam: ["Use magnitude for emf, mention the minus sign.", "State what M depends on: geometry, separation, medium."]
    }
  ],
  flashcards: [
    { k: "Formula", c: "flux", q: "Magnetic flux?", a: "Φ = BA cos θ." },
    { k: "Unit", c: "flux", q: "SI unit of flux?", a: "Weber (T m²)." },
    { k: "Law", c: "faraday", q: "Faraday's law?", a: "ε = −N dΦ/dt." },
    { k: "Example", c: "faraday", q: "100 turns, ΔΦ = 0.01 Wb in 0.1 s: ε?", a: "10 V." },
    { k: "Law", c: "lenz", q: "Lenz's law?", a: "Induced current opposes the change in flux." },
    { k: "Basis", c: "lenz", q: "Lenz's law follows from…", a: "Conservation of energy." },
    { k: "Example", c: "lenz", q: "N pole pushed towards a coil: near face becomes…", a: "N pole (repels)." },
    { k: "Formula", c: "motional", q: "Motional emf of a rod?", a: "ε = Blv." },
    { k: "Formula", c: "motional", q: "Emf of a rod rotating about one end?", a: "½Bωl²." },
    { k: "Formula", c: "self", q: "Self-induced emf?", a: "ε = −L dI/dt." },
    { k: "Formula", c: "self", q: "Self-inductance of a long solenoid?", a: "μ₀N²A/l." },
    { k: "Unit", c: "self", q: "SI unit of inductance?", a: "Henry (H)." },
    { k: "Idea", c: "self", q: "Self-inductance is the electrical analogue of…", a: "Inertia (mass)." },
    { k: "Formula", c: "mutual", q: "Mutually induced emf?", a: "ε₂ = −M dI₁/dt." },
    { k: "Formula", c: "mutual", q: "M of coaxial solenoids?", a: "μ₀n₁n₂Al." },
    { k: "Fact", c: "mutual", q: "Is M₁₂ = M₂₁?", a: "Yes." },
    { k: "Formula", c: "energy", q: "Energy stored in an inductor?", a: "½LI²." },
    { k: "Example", c: "energy", q: "L = 0.5 H, I = 4 A: energy?", a: "4 J." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A coil pulled out of a field",
      text: "<p>A 100-turn coil of area 0.02 m² lies with its plane perpendicular to a 0.5 T field. It is pulled out of the field in 0.1 s.</p>",
      qs: [
        { q: "Find the flux through one turn initially.", m: 1, type: "Flux", c: "flux", hint: "BA cos 0°.", points: [{ p: "Φ = 0.5 × 0.02 = 0.01 Wb", m: 1, k: ["0.01"] }], structure: ["One line."], model: "<p>Φ = BA cos 0° = <b>0.01 Wb</b>.</p>" },
        { q: "Find the average induced emf.", m: 2, type: "Faraday", c: "faraday", hint: "NΔΦ/Δt.", points: [{ p: "ε = N ΔΦ/Δt = 100 × 0.01/0.1", m: 1, k: ["100 × 0.01"] }, { p: "= 10 V", m: 1, k: ["10"] }], structure: ["Formula, value."], model: "<p>ε = NΔΦ/Δt = 100 × 0.01/0.1 = <b>10 V</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Magnet and coil",
      text: "<p><b>Arnav</b> pushes the north pole of a bar magnet towards a coil connected to a galvanometer, then pulls it away.</p>",
      qs: [
        { q: "What pole does the near face of the coil become in each case?", m: 2, type: "Lenz", c: "lenz", hint: "Oppose motion.", points: [{ p: "Approaching: near face becomes N (repels)", m: 1, k: ["n", "repel"] }, { p: "Receding: near face becomes S (attracts)", m: 1, k: ["s", "attract"] }], structure: ["Two cases."], model: "<p>Approaching: the near face becomes <b>N</b>, repelling the magnet. Receding: it becomes <b>S</b>, attracting it back. Either way the coil <b>opposes the change</b>.</p>" },
        { q: "Why does Arnav have to do work to move the magnet?", m: 1, type: "Energy", c: "lenz", hint: "Conservation.", points: [{ p: "The coil opposes motion; his work becomes electrical energy (Lenz/energy conservation)", m: 1, k: ["oppose", "energy"] }], structure: ["One line."], model: "<p>The induced current <b>opposes</b> the motion, so he must do work against it; that work appears as <b>electrical energy</b> (conservation of energy).</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "A sliding rod",
      text: "<p>A 0.2 m metal rod slides at 10 m/s on rails in a 0.5 T field perpendicular to the rails. The circuit resistance is 2 Ω.</p>",
      qs: [
        { q: "Find the emf, current and the force needed to keep the rod moving.", m: 3, type: "Motional emf", c: "motional", hint: "Blv.", points: [{ p: "ε = Blv = 1 V", m: 1, k: ["1 v"] }, { p: "I = 0.5 A", m: 1, k: ["0.5"] }, { p: "F = BIl = 0.05 N", m: 1, k: ["0.05"] }], structure: ["ε, I, F."], model: "<p>ε = Blv = 0.5 × 0.2 × 10 = <b>1 V</b>; I = ε/R = <b>0.5 A</b>; opposing force BIl = 0.5 × 0.5 × 0.2 = <b>0.05 N</b>, so 0.05 N is needed to keep v constant.</p>" },
        { q: "Show that energy is conserved.", m: 2, type: "Energy", c: "lenz", hint: "Fv vs I²R.", points: [{ p: "Mechanical power Fv = 0.5 W", m: 1, k: ["0.5 w"] }, { p: "Electrical power I²R = 0.5 W: equal", m: 1, k: ["0.5", "equal"] }], structure: ["Two powers."], model: "<p>Mechanical power = Fv = 0.05 × 10 = <b>0.5 W</b>. Heat in R = I²R = 0.25 × 2 = <b>0.5 W</b>. They are equal: energy is conserved.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "A coil that resists change",
      text: "<p>A solenoid has 500 turns, area 10⁻³ m² and length 0.5 m. A different coil has L = 0.5 H.</p>",
      qs: [
        { q: "Find the self-inductance of the solenoid.", m: 2, type: "Self-inductance", c: "self", hint: "μ₀N²A/l.", points: [{ p: "L = 4π × 10⁻⁷ × 250000 × 10⁻³/0.5", m: 1, k: ["250000", "μ₀n²a/l"] }, { p: "≈ 6.3 × 10⁻⁴ H", m: 1, k: ["6.3 × 10⁻⁴", "6.28"] }], structure: ["Formula, value."], model: "<p>L = μ₀N²A/l = 4π × 10⁻⁷ × 2.5 × 10⁵ × 10⁻³/0.5 = 2π × 10⁻⁴ ≈ <b>6.3 × 10⁻⁴ H</b>.</p>" },
        { q: "The current in the 0.5 H coil rises at 10 A/s up to 4 A. Find the induced emf and the final energy stored.", m: 2, type: "Emf and energy", c: "energy", hint: "L dI/dt; ½LI².", points: [{ p: "|ε| = 0.5 × 10 = 5 V", m: 1, k: ["5 v", "5"] }, { p: "U = ½ × 0.5 × 16 = 4 J", m: 1, k: ["4 j", "4"] }], structure: ["ε, U."], model: "<p>|ε| = L dI/dt = <b>5 V</b> (opposing the rise). U = ½LI² = ½ × 0.5 × 16 = <b>4 J</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Wireless charging",
      text: "<p>A phone charger uses two coils with mutual inductance 0.2 H. The current in the base coil changes at 50 A/s. Separately, a 1 m rod spins at 20 rad/s about one end in a 0.5 T field.</p>",
      qs: [
        { q: "Find the emf induced in the phone's coil and explain why a steady current would not charge it.", m: 3, type: "Mutual", c: "mutual", hint: "M dI/dt.", points: [{ p: "|ε₂| = M dI₁/dt = 0.2 × 50", m: 1, k: ["0.2 × 50"] }, { p: "= 10 V", m: 1, k: ["10"] }, { p: "A steady current gives constant flux, so no emf", m: 1, k: ["steady", "no change", "constant"] }], structure: ["Formula, value, reason."], model: "<p>|ε₂| = M dI₁/dt = 0.2 × 50 = <b>10 V</b>. A <b>steady</b> current gives a constant flux in the phone's coil, and <b>no change in flux means no emf</b>, so the base coil must carry a changing (AC) current.</p>" },
        { q: "Find the emf between the ends of the spinning rod.", m: 2, type: "Rotating rod", c: "motional", hint: "½Bωl².", points: [{ p: "ε = ½ × 0.5 × 20 × 1²", m: 1, k: ["½bωl²", "0.5 × 20"] }, { p: "= 5 V", m: 1, k: ["5"] }], structure: ["Formula, value."], model: "<p>ε = ½Bωl² = ½ × 0.5 × 20 × 1 = <b>5 V</b>.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "flux", q: "The SI unit of magnetic flux is:", o: ["Weber", "Tesla", "Henry", "Gauss"], a: 0, hint: "T m².", why: "<b>Weber</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "lenz", q: "Lenz's law is a consequence of conservation of:", o: ["Energy", "Charge", "Momentum", "Mass"], a: 0, hint: "Work against opposition.", why: "<b>Energy</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "self", q: "The SI unit of inductance is:", o: ["Henry", "Weber", "Tesla", "Farad"], a: 0, hint: "Joseph Henry.", why: "<b>Henry</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "faraday", q: "A 100-turn coil's flux falls by 0.01 Wb per turn in 0.1 s. The average emf is:", o: ["10 V", "1 V", "0.1 V", "100 V"], a: 0, hint: "NΔΦ/Δt.", why: "<b>10 V</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "motional", q: "A 0.2 m rod moves at 10 m/s perpendicular to 0.5 T. The emf is:", o: ["1 V", "10 V", "0.1 V", "2 V"], a: 0, hint: "Blv.", why: "<b>1 V</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "energy", q: "Energy stored in a 0.5 H inductor carrying 4 A:", o: ["4 J", "2 J", "8 J", "1 J"], a: 0, hint: "½LI².", why: "<b>4 J</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "self", q: "If the number of turns of a solenoid is doubled (same length and area), its self-inductance becomes:", o: ["4 times", "2 times", "Half", "Unchanged"], a: 0, hint: "L ∝ N².", why: "<b>4 times</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "flux", q: "A coil's plane is turned from perpendicular to parallel to B. The flux:", o: ["Falls from BA to 0", "Rises from 0 to BA", "Stays BA", "Becomes −BA"], a: 0, hint: "cos 0° → cos 90°.", why: "<b>BA → 0</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "faraday", q: "A steady current in one coil induces no emf in a nearby coil.", r: "An emf is induced only when the linked flux changes.", a: 0, hint: "Faraday.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "lenz", q: "When a magnet falls through a copper tube it falls slower than in free fall.", r: "Induced currents in the tube oppose the magnet's motion.", a: 0, hint: "Lenz.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "mutual", q: "Mutual inductance between two coils depends on the current in them.", r: "Mutual inductance depends on the geometry, separation and medium.", a: 3, hint: "Geometry only.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "faraday", q: "An emf is induced only while the magnetic flux is changing.", a: true, hint: "Faraday.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "self", q: "Self-inductance opposes only the growth of current, not its decay.", a: false, hint: "Both.", why: "False: it opposes any change." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "mutual", q: "M₁₂ = M₂₁ for two coils.", a: true, hint: "Reciprocity.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "faraday", q: "Match the quantity with its formula.", pairs: [["Magnetic flux", "BA cos θ"], ["Induced emf", "−N dΦ/dt"], ["Motional emf", "Blv"], ["Self-induced emf", "−L dI/dt"]], hint: "Standard.", why: "Standard results." },
    { id: "q16", t: "match", d: "M", m: 4, c: "self", q: "Match the quantity with its formula.", pairs: [["L of solenoid", "μ₀N²A/l"], ["M of coaxial solenoids", "μ₀n₁n₂Al"], ["Energy in inductor", "½LI²"], ["Rotating rod emf", "½Bωl²"]], hint: "Standard.", why: "Standard results." },
    { id: "q17", t: "match", d: "M", m: 4, c: "motional", q: "For the sliding rod (B = 0.5 T, l = 0.2 m, v = 10 m/s, R = 2 Ω), match.", pairs: [["Emf", "1 V"], ["Current", "0.5 A"], ["Opposing force", "0.05 N"], ["Power", "0.5 W"]], hint: "Compute.", why: "Computed." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "flux", q: "1 Wb = 1 T ______.", acc: ["m²", "m2", "m^2"], hint: "BA.", why: "<b>m²</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "self", q: "L = 0.5 H with dI/dt = 10 A/s gives emf of magnitude ______ V.", acc: ["5"], hint: "L dI/dt.", why: "<b>5</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "mutual", q: "M = 0.2 H and dI₁/dt = 50 A/s give |ε₂| = ______ V.", acc: ["10"], hint: "M dI/dt.", why: "<b>10</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "motional", q: "A 1 m rod spinning at 20 rad/s about one end in 0.5 T has emf ______ V.", acc: ["5"], hint: "½Bωl².", why: "<b>5</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "lenz", q: "Which law gives the direction of induced current?", acc: ["lenz", "lenz's law", "lenz law"], hint: "Opposition.", why: "<b>Lenz's law</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "self", q: "Write the formula for the self-inductance of a long solenoid.", acc: ["μ₀n²a/l", "mu0 n^2 a / l", "μ0n²a/l", "μ₀N²A/l"], hint: "N², A, l.", why: "<b>μ₀N²A/l</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "motional", q: "Derive the expression for motional emf in a rod of length l moving with velocity v perpendicular to a uniform field B.", hint: "Flux change or Lorentz force.", why: "", points: [{ p: "Area swept per second = lv", m: 1, k: ["lv", "area"] }, { p: "dΦ/dt = B × lv", m: 1, k: ["blv", "dφ/dt"] }, { p: "ε = Blv", m: 1, k: ["blv"] }], model: "<p>Let the rod be at distance x along the rails; enclosed area = lx, so Φ = Blx.</p><p>dΦ/dt = Bl dx/dt = Blv.</p><p>So the emf is <b>ε = Blv</b>. (Equivalently, each charge feels qvB along the rod, and work per charge over l is vBl.)</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "lenz", q: "State Lenz's law and show that it is consistent with conservation of energy.", hint: "What if it were reversed?", why: "", points: [{ p: "Induced current opposes the change in flux", m: 1, k: ["oppose"] }, { p: "Work must be done against this opposition", m: 1, k: ["work"] }, { p: "If it aided the change, energy would be created from nothing (perpetual motion)", m: 1, k: ["perpetual", "created", "nothing"] }], model: "<p><b>Lenz's law</b>: the induced current always opposes the change in flux that causes it.</p><p>So we must <b>do work</b> against the opposing force (e.g. pushing a magnet towards a coil); this work becomes electrical energy.</p><p>If the induced current helped the change, the magnet would accelerate by itself and energy would be <b>created from nothing</b>, violating conservation of energy.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "self", q: "Derive the self-inductance of a long solenoid of N turns, length l and area A, and evaluate it for N = 500, A = 10⁻³ m², l = 0.5 m.", hint: "B = μ₀nI.", why: "", points: [{ p: "B = μ₀(N/l)I", m: 1, k: ["μ₀n i", "μ₀(n/l)i"] }, { p: "NΦ = N × BA = μ₀N²AI/l", m: 1, k: ["nφ", "n²"] }, { p: "L = NΦ/I = μ₀N²A/l", m: 1, k: ["μ₀n²a/l"] }, { p: "L ≈ 6.3 × 10⁻⁴ H", m: 1, k: ["6.3 × 10⁻⁴", "6.28"] }], model: "<p>Inside, B = μ₀nI = μ₀(N/l)I. Flux linkage NΦ = N × BA = μ₀N²AI/l.</p><p>L = NΦ/I = <b>μ₀N²A/l</b>.</p><p>With the values: L = 4π × 10⁻⁷ × 2.5 × 10⁵ × 10⁻³/0.5 = 2π × 10⁻⁴ ≈ <b>6.3 × 10⁻⁴ H</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "energy", q: "Show that the energy stored in an inductor is ½LI², and find the energy in a 0.5 H coil carrying 4 A.", hint: "Work against back emf.", why: "", points: [{ p: "Back emf L dI/dt; power = I × L dI/dt", m: 1, k: ["l di/dt", "back emf"] }, { p: "dW = LI dI", m: 1, k: ["li di"] }, { p: "W = ∫₀^I LI dI = ½LI²", m: 1, k: ["½li²"] }, { p: "U = ½ × 0.5 × 16 = 4 J", m: 1, k: ["4"] }], model: "<p>While the current grows, the source works against the back emf L dI/dt. Power = I × L dI/dt, so dW = LI dI.</p><p>W = ∫₀^I LI dI = <b>½LI²</b>, stored in the magnetic field.</p><p>For L = 0.5 H, I = 4 A: U = <b>4 J</b>.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "mutual", q: "(a) Define mutual inductance and derive M for two long coaxial solenoids. (b) Two coils have M = 0.2 H. Find the emf in the second when the current in the first changes from 0 to 5 A in 0.1 s. (c) State two factors on which M depends.", hint: "Flux of inner coil.", why: "", points: [{ p: "(a) N₂Φ₂ = MI₁, ε₂ = −M dI₁/dt", m: 1, k: ["mi₁", "m di"] }, { p: "(a) Outer solenoid field B = μ₀n₂I₂ links inner coil of area A, length l", m: 1, k: ["μ₀n₂i₂"] }, { p: "(a) M = μ₀n₁n₂Al", m: 1, k: ["μ₀n₁n₂al"] }, { p: "(b) dI/dt = 50 A/s", m: 1, k: ["50"] }, { p: "(b) |ε₂| = 0.2 × 50 = 10 V", m: 1, k: ["10"] }, { p: "(c) Geometry/turns, separation/orientation, medium (μr)", m: 1, k: ["geometry", "medium", "separation"] }], model: "<p>(a) <b>Mutual inductance</b> M is the flux linked with one coil per unit current in the other: N₁Φ₁ = MI₂, and ε₁ = −M dI₂/dt.</p><p>For an inner solenoid (n₁ turns/m, area A, length l) inside an outer one (n₂ turns/m) carrying I₂: B = μ₀n₂I₂. Flux linkage of the inner coil = (n₁l)(μ₀n₂I₂)A, so <b>M = μ₀n₁n₂Al</b>.</p><p>(b) dI/dt = 5/0.1 = 50 A/s ⇒ |ε₂| = 0.2 × 50 = <b>10 V</b>.</p><p>(c) M depends on the <b>number of turns and geometry</b>, the <b>separation and orientation</b> of the coils, and the <b>medium</b> (μ<sub>r</sub> of any core).</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "lenz", q: "A metal detector at an airport works mainly because a changing field:", o: ["Induces currents in metal objects", "Heats the body", "Makes metal radioactive", "Stops all current"], a: 0, hint: "Induction.", why: "<b>Induces currents</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "mutual", q: "Wireless phone charging needs an alternating current in the base coil because:", o: ["Only a changing current changes the flux in the phone's coil", "DC is too dangerous", "AC has no field", "The phone's coil is a capacitor"], a: 0, hint: "Faraday.", why: "<b>Changing flux</b> is needed." },
    { id: "q31", t: "case", d: "E", m: 1, c: "faraday", passage: "A student moves a magnet into a coil and the galvanometer deflects.", q: "If she holds the magnet still inside the coil, the galvanometer:", o: ["Reads zero", "Keeps deflecting", "Deflects the other way", "Breaks"], a: 0, hint: "No change.", why: "<b>Zero</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "faraday", passage: "She now moves the magnet in twice as fast.", q: "The deflection is:", o: ["Larger", "Smaller", "Same", "Zero"], a: 0, hint: "dΦ/dt larger.", why: "<b>Larger</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "lenz", passage: "She drops the magnet through a long copper pipe instead.", q: "Compared with free fall, it falls:", o: ["More slowly", "Faster", "At the same rate", "Not at all"], a: 0, hint: "Opposing currents.", why: "<b>More slowly</b> (Lenz)." }
  ],
  find: {
    mcq: [
      { s: "BA cos θ.", o: ["Magnetic flux", "Induced emf", "Inductance", "Energy"], a: 0, c: "flux", d: "E", why: "<b>Flux</b>." },
      { s: "Turning the coil changes Φ even though B is constant.", o: ["Flux depends on angle", "Lenz", "Inductance", "Energy"], a: 0, c: "flux", d: "M", why: "<b>cos θ</b>." },
      { s: "ε = −N dΦ/dt.", o: ["Faraday's law", "Lenz's law", "Ampere's law", "Ohm's law"], a: 0, c: "faraday", d: "E", why: "<b>Faraday</b>." },
      { s: "Galvanometer reads zero when the magnet is still.", o: ["No change in flux, no emf", "Lenz", "Self-induction", "Mutual"], a: 0, c: "faraday", d: "M", why: "<b>Faraday</b>." },
      { s: "Induced current opposes the change.", o: ["Lenz's law", "Faraday's law", "Gauss", "Ohm"], a: 0, c: "lenz", d: "E", why: "<b>Lenz</b>." },
      { s: "Magnet falls slowly through a copper pipe.", o: ["Lenz's law", "Mutual inductance", "Self-inductance", "Flux"], a: 0, c: "lenz", d: "M", why: "<b>Lenz</b>." },
      { s: "Blv.", o: ["Motional emf", "Self-inductance", "Flux", "Energy"], a: 0, c: "motional", d: "E", why: "<b>Motional</b>." },
      { s: "½Bωl² for a spinning rod.", o: ["Motional emf", "Mutual inductance", "Energy", "Flux"], a: 0, c: "motional", d: "C", why: "<b>Motional</b>." },
      { s: "−L dI/dt.", o: ["Self-induced emf", "Mutual emf", "Motional emf", "Flux"], a: 0, c: "self", d: "E", why: "<b>Self</b>." },
      { s: "Electrical inertia of a coil.", o: ["Self-inductance", "Mutual inductance", "Flux", "Lenz"], a: 0, c: "self", d: "M", why: "<b>Self</b>." },
      { s: "μ₀N²A/l.", o: ["Self-inductance of solenoid", "Mutual inductance", "Energy", "Flux"], a: 0, c: "self", d: "C", why: "<b>Self</b>." },
      { s: "Changing current in one coil induces emf in another.", o: ["Mutual inductance", "Self-inductance", "Motional emf", "Lenz"], a: 0, c: "mutual", d: "E", why: "<b>Mutual</b>." },
      { s: "Wireless charger base and phone coils.", o: ["Mutual inductance", "Self-inductance", "Motional emf", "Flux"], a: 0, c: "mutual", d: "M", why: "<b>Mutual</b>." },
      { s: "μ₀n₁n₂Al.", o: ["Mutual inductance of coaxial solenoids", "Self-inductance", "Energy", "Flux"], a: 0, c: "mutual", d: "C", why: "<b>Mutual</b>." },
      { s: "½LI².", o: ["Energy stored in an inductor", "Flux", "Mutual", "Motional emf"], a: 0, c: "energy", d: "E", why: "<b>Energy</b>." },
      { s: "Energy held in the magnetic field of a coil.", o: ["Energy stored in an inductor", "Lenz", "Flux", "Motional emf"], a: 0, c: "energy", d: "M", why: "<b>Energy</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["BA cos θ.", "Magnetic flux", "flux"], ["−N dΦ/dt.", "Faraday's law of induction", "faraday"], ["Opposes the change.", "Lenz's law and conservation of energy", "lenz"], ["Blv.", "Motional emf", "motional"], ["−M dI₁/dt.", "Mutual inductance", "mutual"], ["½LI².", "Energy stored in an inductor", "energy"]] }
    ],
    wrong: [
      { stmts: ["Φ = BA cos θ.", "ε = −N dΦ/dt.", "A large steady flux induces a large emf.", "Lenz's law gives the direction."], a: 2, c: "faraday", why: "Only a <b>changing</b> flux induces emf." },
      { stmts: ["L of solenoid ∝ N².", "Energy = ½LI².", "Self-inductance opposes only growth of current.", "Unit of L is henry."], a: 2, c: "self", why: "It opposes <b>any change</b>." },
      { stmts: ["M₁₂ = M₂₁.", "M depends on geometry.", "M depends on current.", "ε₂ = −M dI₁/dt."], a: 2, c: "mutual", why: "M does <b>not</b> depend on current." }
    ],
    para: [
      { target: "Lenz's law and conservation of energy", c: "lenz", sents: ["A strong magnet was dropped into a vertical copper pipe.", "It drifted down slowly because the currents it set up in the pipe pushed against its motion.", "The pipe was shiny.", "The lab was busy."], a: 1, why: "<b>Lenz</b>." },
      { target: "Mutual inductance", c: "mutual", sents: ["A phone lay on a charging pad.", "The changing current in the pad's coil induced an emf in the coil inside the phone.", "The pad was white.", "It was late evening."], a: 1, why: "<b>Mutual</b>." },
      { target: "Motional emf", c: "motional", sents: ["A metal rod slid along two rails in a magnetic field.", "A voltmeter across the rails read Blv as it moved.", "The rails were copper.", "The bench was long."], a: 1, why: "<b>Motional emf</b>." }
    ],
    explain: [
      { s: "Pushing a magnet into a coil feels harder when the coil circuit is closed.", o: ["Induced current opposes the motion (Lenz)", "The magnet is heavier", "Flux is zero", "Mutual inductance"], a: 0, c: "lenz", why: "<b>Lenz</b>." },
      { s: "Doubling turns makes L four times.", o: ["L ∝ N²", "L ∝ N", "L ∝ 1/N", "L is fixed"], a: 0, c: "self", why: "<b>N²</b>." },
      { s: "Moving the magnet faster gives a bigger deflection.", o: ["Rate of change of flux is larger", "Flux is larger", "Lenz fails", "Resistance falls"], a: 0, c: "faraday", why: "<b>dΦ/dt</b>." },
      { s: "Mechanical power to slide the rod equals I²R.", o: ["Energy is conserved", "Lenz fails", "No current flows", "Flux is zero"], a: 0, c: "lenz", why: "<b>Energy conservation</b>." }
    ]
  }
});
