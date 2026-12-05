/* Revision Arena · Class XII Physics · Chapter 5 · Magnetism and Matter (rationalised: no elements of Earth's magnetism, no permanent magnets/electromagnets section). Original examples; every number recomputed with μ₀ = 4π × 10⁻⁷ T m/A. */
NFArena.register({
  id: "p12-ch5", cls: "XII", subject: "Physics", unit: "Chapter", num: "5",
  title: "Magnetism and Matter",
  tagline: "Bar magnet and field lines, magnetic dipole in a uniform field, Gauss's law for magnetism, magnetisation and intensity, and dia-, para- and ferromagnetism.",
  notesLink: "../#p12-ch5",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Physics hard: about 4 pages. Dipole formulas, H, M, χ and µ, and the dia/para/ferro table, solved numericals (incl. a 5-mark question), MCQs and practice. Free to view, print and download as PDF.", url:"print/p12-ch5-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: dipole energy and work, H–M–B numericals, classifying materials, Curie's law, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/p12-ch5-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    bar: { n: "Bar magnet and field lines", s: "bar" },
    solenoid: { n: "Bar magnet as an equivalent solenoid", s: "bar" },
    dipole: { n: "Magnetic dipole in a uniform field", s: "dipole" },
    gauss: { n: "Gauss's law for magnetism", s: "dipole" },
    mh: { n: "Magnetisation, intensity, susceptibility", s: "materials" },
    dia: { n: "Diamagnetism", s: "classes" },
    para: { n: "Paramagnetism and Curie's law", s: "classes" },
    ferro: { n: "Ferromagnetism and Curie temperature", s: "classes" }
  },
  overview: {
    text: "A <b>bar magnet</b> behaves like a <b>magnetic dipole</b> with moment m from S to N, just like a current-carrying <b>solenoid</b>. Its field lines are <b>closed loops</b>, so the net magnetic flux through any closed surface is zero (<b>Gauss's law for magnetism</b>: no isolated poles). In a uniform field the dipole feels a <b>torque</b> τ = mB sin θ. Materials are magnetised by H: <b>M = χH</b>, B = μ₀(H + M) and μ<sub>r</sub> = 1 + χ. They are <b>diamagnetic</b> (χ small, negative), <b>paramagnetic</b> (χ small, positive) or <b>ferromagnetic</b> (χ large, positive).",
    points: [
      "τ = mB sin θ; U = −mB cos θ.",
      "Short magnet: B_axial = (μ₀/4π)(2m/r³), B_equatorial = (μ₀/4π)(m/r³).",
      "∮B·dA = 0: magnetic monopoles do not exist.",
      "Paramagnets follow Curie's law χ = C/T; ferromagnets become paramagnetic above the Curie temperature."
    ],
    map: {
      center: "Magnetism and matter",
      branches: [
        { t: "Bar magnet", c: ["Closed field lines", "Equivalent solenoid", "Axial and equatorial field"] },
        { t: "Dipole in B", c: ["τ = mB sin θ", "U = −mB cos θ", "Stable and unstable"] },
        { t: "Gauss", c: ["Net flux zero", "No monopoles"] },
        { t: "Materials", c: ["M, H, χ, μr", "Dia", "Para (Curie law)", "Ferro (domains)"] }
      ]
    }
  },
  sections: [
    {
      id: "bar", title: "The bar magnet", sub: "A magnetic dipole", icon: "🧲", color: "#2F6BFF",
      quick: [
        "Field lines of a magnet are <b>closed loops</b>: outside from N to S, inside from S to N.",
        "Lines never cross; denser lines mean a stronger field; the tangent gives the direction of B.",
        "Cutting a magnet gives two smaller magnets, never an isolated pole.",
        "A bar magnet's field is like that of a <b>finite solenoid</b>: each turn is a tiny current loop (dipole).",
        "Magnetic moment m points from <b>S to N</b> (unit A m²).",
        "Short magnet, m = 2 A m², r = 0.1 m: B<sub>axial</sub> = 10⁻⁷ × 2 × 2/10⁻³ = 4 × 10⁻⁴ T; B<sub>equatorial</sub> = 2 × 10⁻⁴ T."
      ],
      cards: [
        { t: "Loop hook", tag: "hook", b: "<p><b>“Magnetic lines never end; electric lines do.”</b></p>" }
      ],
      exam: ["Draw lines inside the magnet too.", "Compare with the electric dipole: same 2 : 1 ratio."]
    },
    {
      id: "dipole", title: "Dipole in a field and Gauss's law", sub: "Turning and flux", icon: "🔄", color: "#12B5A6",
      quick: [
        "<b>τ = m × B</b>, |τ| = mB sin θ. m = 2 A m², B = 0.3 T, θ = 30°: τ = 0.3 N m.",
        "Net force in a uniform field = 0, so the magnet only turns.",
        "<b>U = −mB cos θ</b>: −mB at θ = 0° (stable), +mB at 180° (unstable).",
        "Work to turn from 0° to 90° = mB; from 0° to 180° = 2mB. For m = 2, B = 0.3: 0.6 J and 1.2 J.",
        "<b>Gauss's law for magnetism</b>: ∮B·dA = 0 through any closed surface.",
        "Reason: field lines are closed; as many lines leave a surface as enter it ⇒ <b>no magnetic monopoles</b>."
      ],
      cards: [
        { t: "Worked: compass needle", tag: "numerical", b: "<p>A needle with m = 0.05 A m² sits at 90° to B = 0.4 × 10⁻⁴ T. τ = mB = <b>2 × 10⁻⁶ N m</b>, turning it towards the field.</p>" }
      ],
      exam: ["State θ between m and B.", "Write ‘no monopoles’ as the meaning of Gauss's law."]
    },
    {
      id: "materials", title: "Magnetisation and intensity", sub: "How materials respond", icon: "📐", color: "#FF8A1F",
      quick: [
        "<b>Magnetisation M</b> = net magnetic moment per unit volume (A/m).",
        "<b>Magnetic intensity H</b>: for a solenoid H = nI (A/m). n = 1000 turns/m, I = 2 A ⇒ H = 2000 A/m.",
        "<b>B = μ₀(H + M)</b>; <b>M = χH</b> (χ = susceptibility, dimensionless).",
        "<b>μ = μ₀μ<sub>r</sub></b>, with <b>μ<sub>r</sub> = 1 + χ</b>.",
        "Core with χ = 999: μ<sub>r</sub> = 1000, B = μ₀μ<sub>r</sub>H = 4π × 10⁻⁷ × 1000 × 2000 ≈ 2.51 T.",
        "The same core: M = χH = 999 × 2000 ≈ 2 × 10⁶ A/m."
      ],
      cards: [
        { t: "Worked: what H does", tag: "hook", b: "<p><b>“H is what the coil supplies; M is what the material adds.”</b> B = μ₀(H + M).</p>" }
      ],
      exam: ["Give units: H and M in A/m, B in T.", "χ has no unit."]
    },
    {
      id: "classes", title: "Dia-, para- and ferromagnetism", sub: "Three kinds of response", icon: "🧪", color: "#7B4DFF",
      quick: [
        "<b>Diamagnetic</b>: χ small and <b>negative</b>, μ<sub>r</sub> slightly < 1; weakly repelled, moves to weaker field. Bismuth, copper, water. Superconductors: χ = −1 (Meissner effect).",
        "<b>Paramagnetic</b>: χ small and <b>positive</b>, μ<sub>r</sub> slightly > 1; weakly attracted. Aluminium, sodium, oxygen.",
        "<b>Curie's law</b> for paramagnets: <b>χ = C/T</b>. If χ = 2.4 × 10⁻⁵ at 300 K, at 200 K χ = 3.6 × 10⁻⁵.",
        "<b>Ferromagnetic</b>: χ very large and positive; strongly attracted. Iron, cobalt, nickel, gadolinium.",
        "Ferromagnets have <b>domains</b> that line up with the field; this is why they magnetise strongly.",
        "Above the <b>Curie temperature</b> a ferromagnet becomes paramagnetic (iron near 1043 K)."
      ],
      cards: [
        { t: "Sign hook", tag: "hook", b: "<p><b>“Dia dislikes, para prefers, ferro falls in love.”</b> χ: negative, small positive, huge positive.</p>" }
      ],
      exam: ["Give one example of each type.", "Mention what happens to field lines inside each."]
    }
  ],
  flashcards: [
    { k: "Property", c: "bar", q: "Shape of magnetic field lines?", a: "Closed loops." },
    { k: "Direction", c: "bar", q: "Magnetic moment points from…", a: "S to N." },
    { k: "Formula", c: "bar", q: "Axial field of a short magnet?", a: "(μ₀/4π)(2m/r³)." },
    { k: "Idea", c: "solenoid", q: "A bar magnet behaves like…", a: "A current-carrying solenoid." },
    { k: "Formula", c: "dipole", q: "Torque on a magnet in B?", a: "τ = mB sin θ." },
    { k: "Formula", c: "dipole", q: "PE of a magnetic dipole?", a: "U = −mB cos θ." },
    { k: "Fact", c: "dipole", q: "Net force on a magnet in a uniform field?", a: "Zero." },
    { k: "Law", c: "gauss", q: "Gauss's law for magnetism?", a: "∮B·dA = 0." },
    { k: "Meaning", c: "gauss", q: "What does Gauss's law for magnetism imply?", a: "No magnetic monopoles." },
    { k: "Definition", c: "mh", q: "Magnetisation M?", a: "Magnetic moment per unit volume." },
    { k: "Formula", c: "mh", q: "Relation between B, H and M?", a: "B = μ₀(H + M)." },
    { k: "Formula", c: "mh", q: "μr in terms of χ?", a: "μr = 1 + χ." },
    { k: "Property", c: "dia", q: "Susceptibility of a diamagnet?", a: "Small and negative." },
    { k: "Example", c: "dia", q: "Perfect diamagnet?", a: "Superconductor (χ = −1)." },
    { k: "Law", c: "para", q: "Curie's law?", a: "χ = C/T for paramagnets." },
    { k: "Example", c: "para", q: "Two paramagnetic materials?", a: "Aluminium, oxygen (sodium)." },
    { k: "Idea", c: "ferro", q: "Why are ferromagnets strongly magnetised?", a: "Domains align with the field." },
    { k: "Fact", c: "ferro", q: "Above the Curie temperature a ferromagnet becomes…", a: "Paramagnetic." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A magnet on a pivot",
      text: "<p>A bar magnet of moment 2 A m² is pivoted in a uniform field of 0.3 T, making 30° with the field.</p>",
      qs: [
        { q: "Find the torque on the magnet.", m: 1, type: "Torque", c: "dipole", hint: "mB sin θ.", points: [{ p: "τ = 2 × 0.3 × sin 30° = 0.3 N m", m: 1, k: ["0.3"] }], structure: ["One line."], model: "<p>τ = mB sin θ = 2 × 0.3 × 0.5 = <b>0.3 N m</b>.</p>" },
        { q: "How much work is needed to turn it from the field direction to the opposite direction?", m: 2, type: "Work", c: "dipole", hint: "2mB.", points: [{ p: "W = mB(cos 0° − cos 180°) = 2mB", m: 1, k: ["2mb"] }, { p: "= 1.2 J", m: 1, k: ["1.2"] }], structure: ["Formula, value."], model: "<p>W = U<sub>180</sub> − U<sub>0</sub> = mB − (−mB) = 2mB = <b>1.2 J</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Where are the poles?",
      text: "<p><b>Tanya</b> breaks a bar magnet into two halves, hoping to get a separate north pole and south pole.</p>",
      qs: [
        { q: "What does she actually get, and which law explains it?", m: 2, type: "Gauss", c: "gauss", hint: "Monopoles.", points: [{ p: "Two smaller magnets, each with N and S", m: 1, k: ["two magnets", "both poles"] }, { p: "Gauss's law for magnetism: net flux zero, no monopoles", m: 1, k: ["gauss", "monopole"] }], structure: ["Result, law."], model: "<p>She gets <b>two smaller magnets</b>, each with its own N and S. <b>Gauss's law for magnetism</b> (∮B·dA = 0) says isolated poles (monopoles) do not exist.</p>" },
        { q: "How do field lines inside a magnet run?", m: 1, type: "Field lines", c: "bar", hint: "Closed loops.", points: [{ p: "From S to N inside, completing closed loops", m: 1, k: ["s to n", "closed"] }], structure: ["One line."], model: "<p>Inside the magnet lines run <b>from S to N</b>, so every line is a <b>closed loop</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "An iron-cored coil",
      text: "<p>A long solenoid has 1000 turns per metre and carries 2 A. An iron core of susceptibility 999 fills it.</p>",
      qs: [
        { q: "Find H and the relative permeability.", m: 2, type: "H and μr", c: "mh", hint: "H = nI; μr = 1 + χ.", points: [{ p: "H = 1000 × 2 = 2000 A/m", m: 1, k: ["2000"] }, { p: "μr = 1 + 999 = 1000", m: 1, k: ["1000"] }], structure: ["H, μr."], model: "<p>H = nI = <b>2000 A/m</b>. μ<sub>r</sub> = 1 + χ = <b>1000</b>.</p>" },
        { q: "Find B inside the core and the magnetisation.", m: 2, type: "B and M", c: "mh", hint: "μ₀μrH.", points: [{ p: "B = 4π × 10⁻⁷ × 1000 × 2000 ≈ 2.51 T", m: 1, k: ["2.51", "2.5"] }, { p: "M = χH ≈ 2 × 10⁶ A/m", m: 1, k: ["2 × 10⁶", "1.998"] }], structure: ["B, M."], model: "<p>B = μ₀μ<sub>r</sub>H = 4π × 10⁻⁷ × 1000 × 2000 ≈ <b>2.51 T</b>. M = χH = 999 × 2000 ≈ <b>2 × 10⁶ A/m</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Three rods in a strong field",
      text: "<p>Rods of bismuth, aluminium and iron are hung between the poles of a strong magnet.</p>",
      qs: [
        { q: "Classify each material and describe how each rod behaves.", m: 3, type: "Classes", c: "ferro", hint: "Sign and size of χ.", points: [{ p: "Bismuth: diamagnetic, turns perpendicular to field / moves to weaker field", m: 1, k: ["diamagnetic", "bismuth"] }, { p: "Aluminium: paramagnetic, weakly lines up with the field", m: 1, k: ["paramagnetic", "aluminium"] }, { p: "Iron: ferromagnetic, strongly attracted and lines up", m: 1, k: ["ferromagnetic", "iron"] }], structure: ["Three lines."], model: "<p><b>Bismuth</b>: diamagnetic (χ < 0), weakly repelled, sets <b>across</b> the field. <b>Aluminium</b>: paramagnetic (small χ > 0), weakly attracted, sets <b>along</b> the field. <b>Iron</b>: ferromagnetic (large χ), <b>strongly</b> attracted along the field.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Heating magnetic materials",
      text: "<p>A paramagnetic salt has χ = 2.4 × 10⁻⁵ at 300 K. Separately, an iron nail is heated to red heat (above 1043 K).</p>",
      qs: [
        { q: "Find the susceptibility of the salt at 200 K and at 600 K.", m: 2, type: "Curie law", c: "para", hint: "χ ∝ 1/T.", points: [{ p: "200 K: 2.4 × 10⁻⁵ × 300/200 = 3.6 × 10⁻⁵", m: 1, k: ["3.6 × 10⁻⁵"] }, { p: "600 K: 1.2 × 10⁻⁵", m: 1, k: ["1.2 × 10⁻⁵"] }], structure: ["Two values."], model: "<p>Curie's law χ = C/T, so χT is constant: C = 7.2 × 10⁻³ K. At 200 K: <b>3.6 × 10⁻⁵</b>; at 600 K: <b>1.2 × 10⁻⁵</b>.</p>" },
        { q: "Explain why the red-hot nail is no longer pulled strongly by a magnet.", m: 3, type: "Curie temperature", c: "ferro", hint: "Domains.", points: [{ p: "Iron's Curie temperature is about 1043 K", m: 1, k: ["curie temperature", "1043"] }, { p: "Thermal agitation breaks up domain alignment", m: 1, k: ["domain", "thermal"] }, { p: "Above it iron becomes paramagnetic: only weakly attracted", m: 1, k: ["paramagnetic"] }], structure: ["Temperature, reason, result."], model: "<p>Above its <b>Curie temperature</b> (≈ 1043 K for iron), thermal agitation destroys the alignment of <b>domains</b>. Iron then behaves as a <b>paramagnet</b>, so a magnet attracts it only weakly. On cooling, it becomes ferromagnetic again.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "bar", q: "Magnetic field lines of a bar magnet:", o: ["Form closed loops", "Start at N and end at S", "Cross each other", "Are parallel everywhere"], a: 0, hint: "No monopoles.", why: "<b>Closed loops</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "dia", q: "Which material is diamagnetic?", o: ["Bismuth", "Iron", "Aluminium", "Nickel"], a: 0, hint: "χ < 0.", why: "<b>Bismuth</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "mh", q: "The SI unit of magnetisation is:", o: ["A/m", "T", "Wb", "A m²"], a: 0, hint: "Moment per volume.", why: "<b>A/m</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "dipole", q: "A magnet (m = 2 A m²) at 30° to B = 0.3 T feels a torque of:", o: ["0.3 N m", "0.6 N m", "0.52 N m", "0.15 N m"], a: 0, hint: "mB sin 30°.", why: "<b>0.3 N m</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "mh", q: "If χ = 499, μr =", o: ["500", "498", "499", "0.002"], a: 0, hint: "1 + χ.", why: "<b>500</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "para", q: "For a paramagnet obeying Curie's law, halving the absolute temperature makes χ:", o: ["Double", "Half", "Unchanged", "Four times"], a: 0, hint: "C/T.", why: "<b>Double</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "dia", q: "A superconductor in a magnetic field shows:", o: ["χ = −1 (perfect diamagnetism)", "χ = 0", "Very large χ", "χ = +1"], a: 0, hint: "Meissner.", why: "<b>χ = −1</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "bar", q: "At the same distance, axial field : equatorial field of a short bar magnet is:", o: ["2 : 1", "1 : 2", "1 : 1", "4 : 1"], a: 0, hint: "2m/r³ vs m/r³.", why: "<b>2 : 1</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "gauss", q: "Net magnetic flux through any closed surface is zero.", r: "Isolated magnetic poles do not exist.", a: 0, hint: "Gauss.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "ferro", q: "Iron becomes paramagnetic above its Curie temperature.", r: "Thermal agitation destroys the alignment of domains.", a: 0, hint: "Domains.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "para", q: "Diamagnetism depends strongly on temperature.", r: "Curie's law applies to paramagnetic substances.", a: 3, hint: "Dia is nearly T-independent.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "bar", q: "A bar magnet's moment points from N to S.", a: false, hint: "S to N.", why: "False." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "dipole", q: "A magnet in a uniform field feels a torque but no net force.", a: true, hint: "Equal and opposite pole forces.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "dia", q: "A diamagnetic material moves from a weaker to a stronger region of field.", a: false, hint: "Stronger to weaker.", why: "False." },
    { id: "q15", t: "match", d: "E", m: 4, c: "ferro", q: "Match the material with its class.", pairs: [["Copper", "Diamagnetic"], ["Aluminium", "Paramagnetic"], ["Cobalt", "Ferromagnetic"], ["Superconductor", "Perfect diamagnet"]], hint: "Sign of χ.", why: "From χ." },
    { id: "q16", t: "match", d: "M", m: 4, c: "mh", q: "Match the symbol with its meaning.", pairs: [["M", "Magnetic moment per unit volume"], ["H", "Magnetic intensity (nI)"], ["χ", "M/H"], ["μr", "1 + χ"]], hint: "Definitions.", why: "Definitions." },
    { id: "q17", t: "match", d: "M", m: 4, c: "dipole", q: "For m = 2 A m² and B = 0.3 T, match.", pairs: [["U at θ = 0°", "−0.6 J"], ["U at θ = 180°", "+0.6 J"], ["Work 0° → 90°", "0.6 J (mB)"], ["Work 0° → 180°", "1.2 J"]], hint: "U = −mB cos θ.", why: "Computed." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "gauss", q: "∮B·dA = ______.", acc: ["0", "zero"], hint: "No monopoles.", why: "<b>0</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "mh", q: "A solenoid with 1000 turns/m and 2 A gives H = ______ A/m.", acc: ["2000"], hint: "nI.", why: "<b>2000</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "para", q: "χ = 2.4 × 10⁻⁵ at 300 K becomes ______ × 10⁻⁵ at 200 K.", acc: ["3.6"], hint: "× 3/2.", why: "<b>3.6</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "bar", q: "Axial field of m = 2 A m² at 0.1 m is ______ × 10⁻⁴ T.", acc: ["4"], hint: "10⁻⁷ × 2m/r³.", why: "<b>4</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "ferro", q: "Name the small regions of aligned atomic moments in a ferromagnet.", acc: ["domains", "magnetic domains", "domain"], hint: "Weiss.", why: "<b>Domains</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "para", q: "Write Curie's law.", acc: ["χ = c/t", "x = c/t", "chi = c/t", "χ=c/t"], hint: "Inverse T.", why: "<b>χ = C/T</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "dipole", q: "A magnet of moment 2 A m² is in a field of 0.3 T. Find (a) the torque at 30°, (b) the PE at 0° and 180°, (c) the work to turn it from 0° to 90°.", hint: "τ, U.", why: "", points: [{ p: "(a) τ = 0.3 N m", m: 1, k: ["0.3"] }, { p: "(b) −0.6 J and +0.6 J", m: 1, k: ["−0.6", "-0.6", "0.6"] }, { p: "(c) W = mB = 0.6 J", m: 1, k: ["0.6"] }], model: "<p>(a) τ = mB sin 30° = <b>0.3 N m</b>. (b) U = −mB cos θ: <b>−0.6 J</b> at 0°, <b>+0.6 J</b> at 180°. (c) W = U<sub>90</sub> − U<sub>0</sub> = 0 − (−0.6) = <b>0.6 J</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "dia", q: "Distinguish between diamagnetic, paramagnetic and ferromagnetic substances on the basis of susceptibility, behaviour in a non-uniform field and one example each.", hint: "Three columns.", why: "", points: [{ p: "Dia: χ small negative; moves to weaker field; bismuth/copper", m: 1, k: ["negative", "weaker"] }, { p: "Para: χ small positive; moves weakly to stronger field; aluminium", m: 1, k: ["small positive", "aluminium"] }, { p: "Ferro: χ very large; strongly attracted; iron", m: 1, k: ["large", "iron"] }], model: "<p><b>Diamagnetic</b>: χ small and negative; moves from stronger to weaker field; e.g. bismuth, copper.</p><p><b>Paramagnetic</b>: χ small and positive; moves weakly towards stronger field; e.g. aluminium, oxygen.</p><p><b>Ferromagnetic</b>: χ very large and positive; strongly attracted; e.g. iron, nickel.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "mh", q: "A solenoid (1000 turns/m, 2 A) has an iron core of χ = 999. Find H, μr, B and M.", hint: "H = nI.", why: "", points: [{ p: "H = 2000 A/m", m: 1, k: ["2000"] }, { p: "μr = 1000", m: 1, k: ["1000"] }, { p: "B = μ₀μrH ≈ 2.51 T", m: 1, k: ["2.51"] }, { p: "M = χH ≈ 2 × 10⁶ A/m", m: 1, k: ["2 × 10⁶"] }], model: "<p>H = nI = <b>2000 A/m</b>; μ<sub>r</sub> = 1 + χ = <b>1000</b>; B = μ₀μ<sub>r</sub>H = 4π × 10⁻⁷ × 1000 × 2000 ≈ <b>2.51 T</b>; M = χH ≈ <b>2 × 10⁶ A/m</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "ferro", q: "Explain ferromagnetism using domains, and state what happens at the Curie temperature.", hint: "Domains align.", why: "", points: [{ p: "Atoms have permanent moments; strong interaction aligns them in domains", m: 1, k: ["domain"] }, { p: "Without a field domains point randomly: no net moment", m: 1, k: ["random"] }, { p: "In a field, domains aligned with B grow and rotate: strong magnetisation", m: 1, k: ["grow", "align"] }, { p: "Above the Curie temperature alignment is lost: paramagnetic", m: 1, k: ["curie", "paramagnetic"] }], model: "<p>In a ferromagnet, atomic moments interact strongly and line up in small regions called <b>domains</b>. Unmagnetised, domains point in random directions, so the net moment is zero.</p><p>In an applied field, domains along B <b>grow</b> and others <b>rotate</b>, giving a very large M.</p><p>Above the <b>Curie temperature</b>, thermal agitation destroys domain alignment and the material becomes <b>paramagnetic</b>.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "gauss", q: "(a) Compare the field lines of a bar magnet with those of an electric dipole. (b) State Gauss's law for magnetism and explain its meaning. (c) A magnet of moment 2 A m² is at 60° to a field of 0.3 T. Find the torque and the work needed to turn it to 180°.", hint: "cos 60° = 0.5.", why: "", points: [{ p: "(a) Magnetic lines are closed loops; electric lines start on + and end on −", m: 1, k: ["closed", "start", "end"] }, { p: "(a) Outside, both patterns look alike", m: 1, k: ["similar", "alike"] }, { p: "(b) ∮B·dA = 0", m: 1, k: ["∮b·da = 0", "zero"] }, { p: "(b) No monopoles; lines entering = lines leaving", m: 1, k: ["monopole"] }, { p: "(c) τ = 2 × 0.3 × sin 60° ≈ 0.52 N m", m: 1, k: ["0.52"] }, { p: "(c) W = mB(cos 60° − cos 180°) = 0.6 × 1.5 = 0.9 J", m: 1, k: ["0.9"] }], model: "<p>(a) Far away, the pattern of a bar magnet looks like that of an electric dipole. But <b>magnetic lines are closed loops</b> (S → N inside), while <b>electric lines start on +q and end on −q</b>.</p><p>(b) <b>∮B·dA = 0</b>: the net magnetic flux through any closed surface is zero, because every line that enters also leaves. So there are <b>no magnetic monopoles</b>.</p><p>(c) τ = mB sin 60° = 0.6 × 0.866 ≈ <b>0.52 N m</b>. W = mB(cos 60° − cos 180°) = 0.6 × 1.5 = <b>0.9 J</b>.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "ferro", q: "Transformer cores are made of soft iron mainly because iron is:", o: ["Ferromagnetic with large permeability", "Diamagnetic", "A good insulator", "Paramagnetic"], a: 0, hint: "Large μr.", why: "<b>Ferromagnetic, large μr</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "dia", q: "A frog can be levitated in a very strong magnetic field because water in it is:", o: ["Diamagnetic and repelled from the strong field", "Ferromagnetic", "Paramagnetic", "A superconductor"], a: 0, hint: "Weakly repelled.", why: "<b>Diamagnetic</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "bar", passage: "A student sprinkles iron filings on paper above a bar magnet.", q: "The filings show the magnet's:", o: ["Field lines", "Domains", "Curie temperature", "Susceptibility"], a: 0, hint: "Pattern.", why: "<b>Field lines</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "bar", passage: "The filings crowd most near the ends.", q: "This shows the field is:", o: ["Strongest near the poles", "Weakest near the poles", "Uniform", "Zero at the poles"], a: 0, hint: "Line density.", why: "<b>Strongest near the poles</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "solenoid", passage: "She replaces the magnet with a long coil carrying current and gets the same pattern.", q: "This shows that:", o: ["A bar magnet is equivalent to a solenoid", "Coils are diamagnetic", "Current has no field", "Filings are paramagnetic only"], a: 0, hint: "Equivalence.", why: "<b>Magnet ≡ solenoid</b>." }
  ],
  find: {
    mcq: [
      { s: "Closed loops from N to S outside.", o: ["Bar magnet field lines", "Electric field lines", "Domains", "Susceptibility"], a: 0, c: "bar", d: "E", why: "<b>Field lines</b>." },
      { s: "Iron filings bunch at the ends.", o: ["Bar magnet field pattern", "Curie law", "Gauss", "Torque"], a: 0, c: "bar", d: "M", why: "<b>Field pattern</b>." },
      { s: "A current coil gives the same pattern as a magnet.", o: ["Equivalent solenoid", "Diamagnetism", "Curie law", "Gauss"], a: 0, c: "solenoid", d: "M", why: "<b>Solenoid</b>." },
      { s: "mB sin θ.", o: ["Torque on a dipole", "Gauss's law", "Curie law", "Magnetisation"], a: 0, c: "dipole", d: "E", why: "<b>Torque</b>." },
      { s: "−mB cos θ.", o: ["PE of a magnetic dipole", "Torque", "Flux", "χ"], a: 0, c: "dipole", d: "M", why: "<b>PE</b>." },
      { s: "∮B·dA = 0.", o: ["Gauss's law for magnetism", "Ampere's law", "Curie law", "Torque"], a: 0, c: "gauss", d: "E", why: "<b>Gauss</b>." },
      { s: "Breaking a magnet never gives a single pole.", o: ["No monopoles (Gauss)", "Curie law", "Domains", "Torque"], a: 0, c: "gauss", d: "C", why: "<b>No monopoles</b>." },
      { s: "Moment per unit volume.", o: ["Magnetisation", "Intensity", "Susceptibility", "Permeability"], a: 0, c: "mh", d: "E", why: "<b>M</b>." },
      { s: "B = μ₀(H + M).", o: ["Magnetisation and intensity", "Gauss", "Curie law", "Torque"], a: 0, c: "mh", d: "M", why: "<b>B, H, M</b>." },
      { s: "Small negative χ; bismuth.", o: ["Diamagnetism", "Paramagnetism", "Ferromagnetism", "Curie temperature"], a: 0, c: "dia", d: "E", why: "<b>Dia</b>." },
      { s: "A superconductor expels the field.", o: ["Perfect diamagnetism", "Paramagnetism", "Ferromagnetism", "Domains"], a: 0, c: "dia", d: "C", why: "<b>Meissner</b>." },
      { s: "Small positive χ; aluminium.", o: ["Paramagnetism", "Diamagnetism", "Ferromagnetism", "Gauss"], a: 0, c: "para", d: "E", why: "<b>Para</b>." },
      { s: "χ = C/T.", o: ["Curie's law (paramagnets)", "Gauss", "Torque", "Ferro"], a: 0, c: "para", d: "M", why: "<b>Curie law</b>." },
      { s: "Very large χ due to domains.", o: ["Ferromagnetism", "Paramagnetism", "Diamagnetism", "Gauss"], a: 0, c: "ferro", d: "E", why: "<b>Ferro</b>." },
      { s: "A red-hot nail is no longer pulled strongly.", o: ["Curie temperature", "Gauss", "Diamagnetism", "Torque"], a: 0, c: "ferro", d: "M", why: "<b>Curie temperature</b>." },
      { s: "Soft iron is chosen for transformer cores.", o: ["Ferromagnetism (large μr)", "Diamagnetism", "Gauss", "Curie law"], a: 0, c: "ferro", d: "C", why: "<b>Ferro</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Closed loops.", "Bar magnet and field lines", "bar"], ["mB sin θ.", "Magnetic dipole in a uniform field", "dipole"], ["No monopoles.", "Gauss's law for magnetism", "gauss"], ["M = χH.", "Magnetisation, intensity, susceptibility", "mh"], ["χ = C/T.", "Paramagnetism and Curie's law", "para"], ["Domains.", "Ferromagnetism and Curie temperature", "ferro"]] }
    ],
    wrong: [
      { stmts: ["Magnetic lines form closed loops.", "m points S to N.", "A magnet can have a single pole.", "∮B·dA = 0."], a: 2, c: "gauss", why: "No <b>monopoles</b>." },
      { stmts: ["Dia: χ negative.", "Para: χ small positive.", "Ferro: χ small negative.", "Superconductor: χ = −1."], a: 2, c: "ferro", why: "Ferro: χ <b>very large positive</b>." },
      { stmts: ["μr = 1 + χ.", "B = μ₀(H + M).", "H for a solenoid = nI.", "Curie's law applies to diamagnets."], a: 3, c: "para", why: "It applies to <b>paramagnets</b>." }
    ],
    para: [
      { target: "Diamagnetism", c: "dia", sents: ["A rod hung between strong magnet poles.", "It swung to lie across the field and was pushed towards the weaker region.", "The rod was dull grey.", "The lab clock was slow."], a: 1, why: "<b>Diamagnetic</b>." },
      { target: "Ferromagnetism and Curie temperature", c: "ferro", sents: ["A blacksmith heated a nail until it glowed red.", "A magnet that easily lifted it before now barely pulled it.", "The forge was hot.", "Sparks flew."], a: 1, why: "<b>Curie temperature</b>." },
      { target: "Gauss's law for magnetism", c: "gauss", sents: ["Students cut a magnet again and again.", "Every piece always had both a north and a south pole.", "They used a hacksaw.", "The bench was old."], a: 1, why: "<b>No monopoles</b>." }
    ],
    explain: [
      { s: "Iron is pulled strongly but aluminium only weakly.", o: ["Iron has domains (ferro); aluminium is paramagnetic", "Aluminium is diamagnetic", "Iron is diamagnetic", "Both have χ = 0"], a: 0, c: "ferro", why: "<b>Domains</b>." },
      { s: "Paramagnets are more magnetised when cold.", o: ["χ = C/T rises as T falls", "Domains form", "They become diamagnetic", "Field lines cross"], a: 0, c: "para", why: "<b>Curie law</b>." },
      { s: "Magnetic flux through a closed surface is zero.", o: ["Field lines are closed loops", "B is zero everywhere", "No magnets exist", "χ = 0"], a: 0, c: "gauss", why: "<b>Closed lines</b>." },
      { s: "A compass needle turns but does not slide in Earth's field.", o: ["Uniform field gives torque, no net force", "No torque", "It is diamagnetic", "Gauss's law"], a: 0, c: "dipole", why: "<b>Torque only</b>." }
    ]
  }
});
