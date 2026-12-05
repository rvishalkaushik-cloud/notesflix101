/* Revision Arena · Class XII Physics · Chapter 1 · Electric Charges and Fields. Original examples; every number recomputed with k = 9 × 10⁹ N m² C⁻² and ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻². */
NFArena.register({
  id: "p12-ch1", cls: "XII", subject: "Physics", unit: "Chapter", num: "1",
  title: "Electric Charges and Fields",
  tagline: "Charge and its properties, Coulomb's law, electric field and field lines, dipoles, electric flux and Gauss's law with its applications.",
  notesLink: "../#p12-ch1",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Physics hard: about 4 pages. Coulomb's law, field and dipole formulas, Gauss's law results as tables, solved numericals (incl. a 5-mark derivation), MCQs and practice. Free to view, print and download as PDF.", url:"print/p12-ch1-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: Gauss's law derivations, dipole results, neutral points and flux tricks, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/p12-ch1-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    charge: { n: "Properties of charge", s: "charge" },
    coulomb: { n: "Coulomb's law and superposition", s: "charge" },
    field: { n: "Electric field", s: "field" },
    lines: { n: "Electric field lines", s: "field" },
    dipole: { n: "Electric dipole and its field", s: "dipole" },
    torque: { n: "Dipole in a uniform field", s: "dipole" },
    flux: { n: "Electric flux", s: "gauss" },
    gauss: { n: "Gauss's law and its applications", s: "gauss" }
  },
  overview: {
    text: "Charge is <b>quantised</b> (q = ne), <b>conserved</b> and <b>additive</b>. Two point charges attract or repel by <b>Coulomb's law</b> F = kq₁q₂/r². A charge sets up an <b>electric field</b> E = F/q₀, drawn with <b>field lines</b>. A pair of equal and opposite charges is a <b>dipole</b> (p = q × 2a), which feels a torque in a field. The <b>flux</b> of E through any closed surface equals q<sub>enclosed</sub>/ε₀ (<b>Gauss's law</b>), which gives the fields of a long wire, a large sheet and a shell quickly.",
    points: [
      "k = 1/(4πε₀) = 9 × 10⁹ N m² C⁻²; e = 1.6 × 10⁻¹⁹ C.",
      "Point charge: E = kq/r²; dipole: E<sub>axial</sub> = 2kp/r³, E<sub>equatorial</sub> = kp/r³ (far away).",
      "Torque on a dipole: τ = pE sin θ; net force in a uniform field is zero.",
      "Wire: E = λ/(2πε₀r); sheet: E = σ/(2ε₀); shell: kQ/r² outside, 0 inside."
    ],
    map: {
      center: "Electrostatics I",
      branches: [
        { t: "Charge", c: ["Quantisation q = ne", "Conservation", "Additivity", "Induction"] },
        { t: "Coulomb", c: ["F = kq₁q₂/r²", "Superposition", "Neutral point"] },
        { t: "Field", c: ["E = F/q₀", "Field lines", "Dipole fields", "Torque pE sin θ"] },
        { t: "Gauss", c: ["Φ = E·A", "Φ = q/ε₀", "Wire, sheet, shell"] }
      ]
    }
  },
  sections: [
    {
      id: "charge", title: "Charge and Coulomb's law", sub: "Force between point charges", icon: "⚡", color: "#2F6BFF",
      quick: [
        "<b>Quantisation</b>: q = ne, n an integer, e = 1.6 × 10⁻¹⁹ C. 1 C needs 1/(1.6 × 10⁻¹⁹) = 6.25 × 10¹⁸ electrons.",
        "<b>Conservation</b>: total charge of an isolated system stays the same. <b>Additivity</b>: total charge is the algebraic sum.",
        "Charging by <b>induction</b>: bring a charged rod near, earth the far side, remove the earth, then the rod.",
        "<b>Coulomb's law</b>: F = k q₁q₂/r², k = 9 × 10⁹ N m² C⁻². 2 μC and 3 μC at 0.3 m: F = 9 × 10⁹ × 6 × 10⁻¹²/0.09 = 0.6 N.",
        "Halve the distance ⇒ force becomes 4 times. In a medium of dielectric constant K, F becomes F/K.",
        "<b>Superposition</b>: the net force on a charge is the vector sum of forces from each other charge."
      ],
      cards: [
        { t: "Worked: neutral point", tag: "numerical", b: "<p>+4 μC and +1 μC are 0.3 m apart. Field is zero at x from the 4 μC charge where 4/x² = 1/(0.3 − x)² ⇒ 2(0.3 − x) = x ⇒ <b>x = 0.2 m</b>.</p>" },
        { t: "Square law hook", tag: "hook", b: "<p><b>“Double the gap, quarter the force.”</b></p>" }
      ],
      exam: ["Convert μC and cm to SI before substituting.", "State direction (attractive/repulsive)."]
    },
    {
      id: "field", title: "Electric field and field lines", sub: "Force per unit charge", icon: "🧲", color: "#12B5A6",
      quick: [
        "<b>E = F/q₀</b> (N/C), a vector. For a point charge, <b>E = kq/r²</b>, radially outward for +q.",
        "4 nC at 0.2 m: E = 9 × 10⁹ × 4 × 10⁻⁹/0.04 = 900 N/C.",
        "Force on a charge in a field: F = qE. 2 μC in 5 × 10⁴ N/C feels 0.1 N.",
        "Field lines start on + charges and end on − charges (or at infinity).",
        "Two field lines <b>never cross</b> (the field would have two directions there); they form <b>no closed loops</b> in electrostatics.",
        "Closer lines mean a stronger field; the tangent to a line gives the direction of E."
      ],
      cards: [
        { t: "Worked: direction", tag: "numerical", b: "<p>An electron in a field of 900 N/C pointing east feels F = eE = 1.44 × 10⁻¹⁶ N towards the <b>west</b> (opposite to E).</p>" }
      ],
      exam: ["Draw field lines with arrows.", "Mention ‘never intersect’ with the reason."]
    },
    {
      id: "dipole", title: "Electric dipole", sub: "Equal and opposite charges", icon: "➕➖", color: "#FF8A1F",
      quick: [
        "<b>Dipole moment p = q × 2a</b>, directed from −q to +q. 5 μC charges 2 cm apart: p = 1 × 10⁻⁷ C m.",
        "Far field on the <b>axis</b>: E = 2kp/r³ (along p). On the <b>equatorial line</b>: E = kp/r³ (opposite to p).",
        "For p = 1 × 10⁻⁷ C m at r = 0.1 m: axial 1.8 × 10⁶ N/C, equatorial 9 × 10⁵ N/C (ratio 2 : 1).",
        "A dipole field falls as <b>1/r³</b>, faster than a point charge (1/r²).",
        "In a uniform field: <b>net force = 0</b>, <b>torque τ = p × E</b>, |τ| = pE sin θ.",
        "p = 1 × 10⁻⁷ C m, E = 2 × 10⁵ N/C, θ = 30°: τ = 0.01 N m. Stable at θ = 0°, unstable at 180°."
      ],
      cards: [
        { t: "Dipole hook", tag: "hook", b: "<p><b>“Axis is twice the equator.”</b> At the same distance, E<sub>axial</sub> = 2 E<sub>equatorial</sub>.</p>" }
      ],
      exam: ["Draw p from − to +.", "Write τ = pE sin θ with θ between p and E."]
    },
    {
      id: "gauss", title: "Electric flux and Gauss's law", sub: "Counting field lines", icon: "🌐", color: "#7B4DFF",
      quick: [
        "<b>Flux</b> Φ = E·A = EA cos θ (N m²/C). E = 200 N/C, A = 0.05 m², θ = 60°: Φ = 5 N m²/C.",
        "<b>Gauss's law</b>: Φ through a closed surface = q<sub>enclosed</sub>/ε₀. For 8.85 nC: Φ = 1000 N m²/C.",
        "Charge q at the centre of a cube: flux through one face = q/(6ε₀).",
        "<b>Infinite line</b> (λ): E = λ/(2πε₀r) = 2kλ/r. λ = 2 μC/m, r = 0.1 m: E = 3.6 × 10⁵ N/C.",
        "<b>Infinite plane sheet</b> (σ): E = σ/(2ε₀), the same at all distances. σ = 8.85 × 10⁻¹⁰ C/m²: E = 50 N/C.",
        "<b>Thin spherical shell</b>: E = kQ/r² outside (as if all charge at the centre), <b>E = 0 inside</b>."
      ],
      cards: [
        { t: "Worked: Gaussian surface", tag: "numerical", b: "<p>For a long wire use a <b>cylinder</b>: flux only through the curved surface, E(2πrL) = λL/ε₀ ⇒ E = λ/(2πε₀r).</p>" }
      ],
      exam: ["Name and draw the Gaussian surface.", "Flux depends only on enclosed charge, not on charges outside."]
    }
  ],
  flashcards: [
    { k: "Property", c: "charge", q: "Quantisation of charge?", a: "q = ne, n an integer." },
    { k: "Constant", c: "charge", q: "Charge of an electron?", a: "−1.6 × 10⁻¹⁹ C." },
    { k: "Example", c: "charge", q: "Electrons in 1 C?", a: "6.25 × 10¹⁸." },
    { k: "Law", c: "coulomb", q: "Coulomb's law?", a: "F = kq₁q₂/r², k = 9 × 10⁹ N m² C⁻²." },
    { k: "Rule", c: "coulomb", q: "Distance halved: force becomes…", a: "4 times." },
    { k: "Principle", c: "coulomb", q: "Superposition principle?", a: "Net force is the vector sum of individual forces." },
    { k: "Formula", c: "field", q: "Field of a point charge?", a: "E = kq/r²." },
    { k: "Unit", c: "field", q: "SI unit of electric field?", a: "N/C (or V/m)." },
    { k: "Property", c: "lines", q: "Why do field lines never cross?", a: "The field would have two directions at one point." },
    { k: "Property", c: "lines", q: "Do electrostatic field lines form closed loops?", a: "No." },
    { k: "Formula", c: "dipole", q: "Dipole moment?", a: "p = q × 2a, from − to +." },
    { k: "Formula", c: "dipole", q: "Axial field of a short dipole?", a: "2kp/r³." },
    { k: "Formula", c: "dipole", q: "Equatorial field of a short dipole?", a: "kp/r³, opposite to p." },
    { k: "Formula", c: "torque", q: "Torque on a dipole?", a: "τ = pE sin θ." },
    { k: "Formula", c: "flux", q: "Electric flux?", a: "Φ = EA cos θ." },
    { k: "Law", c: "gauss", q: "Gauss's law?", a: "Φ = q_enclosed/ε₀." },
    { k: "Formula", c: "gauss", q: "Field of an infinite plane sheet?", a: "σ/(2ε₀)." },
    { k: "Formula", c: "gauss", q: "Field inside a charged spherical shell?", a: "Zero." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Two charged beads",
      text: "<p>Two small beads carry +2 μC and +3 μC and sit 30 cm apart in air.</p>",
      qs: [
        { q: "Find the force between them and state its nature.", m: 2, type: "Coulomb", c: "coulomb", hint: "SI units.", points: [{ p: "F = 9 × 10⁹ × 2 × 10⁻⁶ × 3 × 10⁻⁶ / (0.3)²", m: 1, k: ["0.09", "9 × 10⁹"] }, { p: "F = 0.6 N, repulsive", m: 1, k: ["0.6", "repulsive"] }], structure: ["Substitute, value."], model: "<p>F = kq₁q₂/r² = 9 × 10⁹ × 6 × 10⁻¹²/0.09 = <b>0.6 N</b>, <b>repulsive</b> (like charges).</p>" },
        { q: "What is the force if the distance is made 15 cm?", m: 1, type: "Square law", c: "coulomb", hint: "r halved.", points: [{ p: "4 × 0.6 = 2.4 N", m: 1, k: ["2.4"] }], structure: ["One line."], model: "<p>r halved ⇒ F × 4 = <b>2.4 N</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Counting electrons",
      text: "<p>A comb rubbed on dry hair gains a charge of −3.2 × 10⁻⁹ C.</p>",
      qs: [
        { q: "How many extra electrons does it carry?", m: 1, type: "Quantisation", c: "charge", hint: "n = q/e.", points: [{ p: "n = 3.2 × 10⁻⁹/1.6 × 10⁻¹⁹ = 2 × 10¹⁰", m: 1, k: ["2 × 10¹⁰", "2x10^10"] }], structure: ["One line."], model: "<p>n = q/e = 3.2 × 10⁻⁹/1.6 × 10⁻¹⁹ = <b>2 × 10¹⁰ electrons</b>.</p>" },
        { q: "Can a body carry a charge of 2.4 × 10⁻¹⁹ C? Explain.", m: 2, type: "Quantisation", c: "charge", hint: "Integer n?", points: [{ p: "n = 2.4/1.6 = 1.5, not an integer", m: 1, k: ["1.5"] }, { p: "So no: charge must be an integer multiple of e", m: 1, k: ["no", "integer"] }], structure: ["Check, conclude."], model: "<p>n = 2.4 × 10⁻¹⁹/1.6 × 10⁻¹⁹ = 1.5, not an integer. <b>No</b>: charge is quantised, q = ne.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "A molecule in a field",
      text: "<p>A dipole has charges ±5 μC separated by 2 cm. It is placed in a uniform field of 2 × 10⁵ N/C at 30° to the field.</p>",
      qs: [
        { q: "Find the dipole moment and the torque on it.", m: 2, type: "Torque", c: "torque", hint: "p = q × 2a.", points: [{ p: "p = 5 × 10⁻⁶ × 0.02 = 1 × 10⁻⁷ C m", m: 1, k: ["1 × 10⁻⁷", "10^-7"] }, { p: "τ = pE sin 30° = 0.01 N m", m: 1, k: ["0.01"] }], structure: ["p, τ."], model: "<p>p = 5 × 10⁻⁶ × 0.02 = <b>1 × 10⁻⁷ C m</b>. τ = pE sin θ = 10⁻⁷ × 2 × 10⁵ × 0.5 = <b>0.01 N m</b>.</p>" },
        { q: "What is the net force on the dipole, and in which position is it stable?", m: 2, type: "Equilibrium", c: "torque", hint: "Uniform field.", points: [{ p: "Net force = 0 (equal and opposite forces)", m: 1, k: ["zero", "0"] }, { p: "Stable when p is along E (θ = 0°)", m: 1, k: ["θ = 0", "0°", "along"] }], structure: ["Force, stability."], model: "<p>The forces qE and −qE cancel: <b>net force = 0</b>. It is in <b>stable equilibrium at θ = 0°</b> (p along E).</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Fields from a wire and a sheet",
      text: "<p>A long straight wire has λ = 2 μC/m. A large flat sheet has σ = 8.85 × 10⁻¹⁰ C/m².</p>",
      qs: [
        { q: "Find the field 10 cm from the wire.", m: 2, type: "Gauss (line)", c: "gauss", hint: "2kλ/r.", points: [{ p: "E = 2kλ/r = 2 × 9 × 10⁹ × 2 × 10⁻⁶/0.1", m: 1, k: ["2kλ/r", "2 × 9 × 10⁹"] }, { p: "= 3.6 × 10⁵ N/C", m: 1, k: ["3.6 × 10⁵", "3.6x10^5"] }], structure: ["Formula, value."], model: "<p>E = λ/(2πε₀r) = 2kλ/r = 2 × 9 × 10⁹ × 2 × 10⁻⁶/0.1 = <b>3.6 × 10⁵ N/C</b>.</p>" },
        { q: "Find the field near the sheet and say how it changes with distance.", m: 2, type: "Gauss (sheet)", c: "gauss", hint: "σ/2ε₀.", points: [{ p: "E = 8.85 × 10⁻¹⁰/(2 × 8.85 × 10⁻¹²) = 50 N/C", m: 1, k: ["50"] }, { p: "Independent of distance", m: 1, k: ["independent", "same"] }], structure: ["Value, comment."], model: "<p>E = σ/(2ε₀) = <b>50 N/C</b>, the <b>same at all distances</b> from a large sheet.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Where is the field zero?",
      text: "<p>Charges +4 μC at A and +1 μC at B are 30 cm apart.</p>",
      qs: [
        { q: "Find the point on AB where the electric field is zero.", m: 3, type: "Superposition", c: "field", hint: "Between them, nearer B.", points: [{ p: "Between A and B, distance x from A", m: 1, k: ["between"] }, { p: "k(4)/x² = k(1)/(0.3 − x)²", m: 1, k: ["4/x²", "(0.3 − x)"] }, { p: "x = 0.2 m (20 cm from A)", m: 1, k: ["0.2", "20 cm"] }], structure: ["Set-up, equation, answer."], model: "<p>For like charges the field cancels between them. At x from A: 4/x² = 1/(0.3 − x)² ⇒ 2(0.3 − x) = x ⇒ <b>x = 0.2 m</b>, i.e. 20 cm from A (10 cm from B).</p>" },
        { q: "Find the total flux through a closed surface that encloses both charges.", m: 2, type: "Gauss", c: "flux", hint: "q/ε₀.", points: [{ p: "q = 5 μC", m: 1, k: ["5 μc", "5 × 10⁻⁶"] }, { p: "Φ = 5 × 10⁻⁶/8.85 × 10⁻¹² ≈ 5.65 × 10⁵ N m²/C", m: 1, k: ["5.65 × 10⁵", "5.6 × 10⁵"] }], structure: ["q, Φ."], model: "<p>q<sub>enclosed</sub> = 5 μC. Φ = q/ε₀ = 5 × 10⁻⁶/8.85 × 10⁻¹² ≈ <b>5.65 × 10⁵ N m²/C</b>.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "charge", q: "The smallest charge that can exist freely is:", o: ["1.6 × 10⁻¹⁹ C", "1 C", "9 × 10⁹ C", "0.5e"], a: 0, hint: "e.", why: "<b>e = 1.6 × 10⁻¹⁹ C</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "coulomb", q: "If the distance between two charges is doubled, the force becomes:", o: ["1/4 times", "1/2 times", "2 times", "4 times"], a: 0, hint: "1/r².", why: "<b>1/4</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "field", q: "The SI unit of electric field is:", o: ["N/C", "C/N", "N m²/C", "C m"], a: 0, hint: "F/q.", why: "<b>N/C</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "field", q: "The field 0.2 m from a 4 nC charge is:", o: ["900 N/C", "180 N/C", "90 N/C", "1800 N/C"], a: 0, hint: "kq/r².", why: "<b>900 N/C</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "dipole", q: "At the same distance, axial field : equatorial field of a short dipole is:", o: ["2 : 1", "1 : 2", "1 : 1", "4 : 1"], a: 0, hint: "2kp/r³ vs kp/r³.", why: "<b>2 : 1</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "flux", q: "A charge q is at the centre of a cube. The flux through one face is:", o: ["q/(6ε₀)", "q/ε₀", "6q/ε₀", "0"], a: 0, hint: "Six equal faces.", why: "<b>q/(6ε₀)</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "gauss", q: "The field due to an infinite plane sheet of charge:", o: ["Is independent of distance", "Varies as 1/r", "Varies as 1/r²", "Is zero"], a: 0, hint: "σ/2ε₀.", why: "<b>Independent of distance</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "torque", q: "A dipole in a uniform field experiences:", o: ["A torque but no net force", "A net force but no torque", "Both", "Neither"], a: 0, hint: "Equal, opposite forces.", why: "<b>Torque, no net force</b> (unless aligned)." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "lines", q: "Two electric field lines never intersect.", r: "At a point of intersection the field would have two directions.", a: 0, hint: "Uniqueness.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "gauss", q: "The field inside a charged thin spherical shell is zero.", r: "A Gaussian surface inside the shell encloses no charge.", a: 0, hint: "Gauss.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "flux", q: "The flux through a closed surface depends on charges outside it.", r: "Field lines from outside charges enter and leave the surface.", a: 3, hint: "Net zero.", why: "A is false; R is true (they enter and leave, so net flux is 0)." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "charge", q: "Charge is conserved in an isolated system.", a: true, hint: "Law.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "lines", q: "Electrostatic field lines form closed loops.", a: false, hint: "Start on +, end on −.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "dipole", q: "The dipole field falls off as 1/r³ at large distances.", a: true, hint: "Faster than point charge.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "field", q: "Match the source with its field.", pairs: [["Point charge", "kq/r²"], ["Infinite line (λ)", "λ/(2πε₀r)"], ["Infinite sheet (σ)", "σ/(2ε₀)"], ["Inside a charged shell", "0"]], hint: "Gauss results.", why: "Standard results." },
    { id: "q16", t: "match", d: "M", m: 4, c: "dipole", q: "Match the quantity with its formula.", pairs: [["Dipole moment", "q × 2a"], ["Torque on dipole", "pE sin θ"], ["Axial field (short dipole)", "2kp/r³"], ["Equatorial field (short dipole)", "kp/r³"]], hint: "Dipole results.", why: "Standard results." },
    { id: "q17", t: "match", d: "M", m: 4, c: "coulomb", q: "Match the change with the new Coulomb force (starting at F).", pairs: [["Distance halved", "4F"], ["Distance doubled", "F/4"], ["Both charges and distance doubled", "F"], ["One charge doubled", "2F"]], hint: "F ∝ q₁q₂/r².", why: "F ∝ q₁q₂/r²." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "coulomb", q: "In Coulomb's law, k = ______ × 10⁹ N m² C⁻².", acc: ["9"], hint: "1/4πε₀.", why: "<b>9</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "charge", q: "The number of electrons in 1 C is ______ × 10¹⁸.", acc: ["6.25"], hint: "1/e.", why: "<b>6.25</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "flux", q: "E = 200 N/C through A = 0.05 m² at 60° to the normal gives Φ = ______ N m²/C.", acc: ["5"], hint: "EA cos 60°.", why: "<b>5</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "torque", q: "Torque on p = 10⁻⁷ C m in E = 2 × 10⁵ N/C at 30° is ______ N m.", acc: ["0.01"], hint: "pE sin θ.", why: "<b>0.01</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "gauss", q: "Name the law: flux through a closed surface = q/ε₀.", acc: ["gauss", "gauss's law", "gauss law"], hint: "German mathematician.", why: "<b>Gauss's law</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "dipole", q: "In which direction does the dipole moment point?", acc: ["from negative to positive", "negative to positive", "from − to +", "- to +", "from -q to +q"], hint: "Convention.", why: "<b>From −q to +q</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "coulomb", q: "Two charges +2 μC and +3 μC are 30 cm apart in air. Find the force between them. What would it be in a medium of dielectric constant 3?", hint: "F/K.", why: "", points: [{ p: "F = 9 × 10⁹ × 6 × 10⁻¹²/0.09", m: 1, k: ["0.09"] }, { p: "F = 0.6 N (repulsive)", m: 1, k: ["0.6"] }, { p: "In medium: 0.6/3 = 0.2 N", m: 1, k: ["0.2"] }], model: "<p>F = kq₁q₂/r² = 9 × 10⁹ × (2 × 10⁻⁶)(3 × 10⁻⁶)/(0.3)² = <b>0.6 N</b>, repulsive.</p><p>In a medium of K = 3: F′ = F/K = <b>0.2 N</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "dipole", q: "A short dipole has p = 1 × 10⁻⁷ C m. Find the field at 10 cm from its centre (a) on the axis and (b) on the equatorial line.", hint: "2kp/r³, kp/r³.", why: "", points: [{ p: "r³ = 10⁻³ m³", m: 1, k: ["10⁻³", "0.001"] }, { p: "(a) 2 × 9 × 10⁹ × 10⁻⁷/10⁻³ = 1.8 × 10⁶ N/C", m: 1, k: ["1.8 × 10⁶"] }, { p: "(b) 9 × 10⁵ N/C, opposite to p", m: 1, k: ["9 × 10⁵", "opposite"] }], model: "<p>r = 0.1 m, r³ = 10⁻³ m³.</p><p>(a) E<sub>axial</sub> = 2kp/r³ = 2 × 9 × 10⁹ × 10⁻⁷/10⁻³ = <b>1.8 × 10⁶ N/C</b>, along p.</p><p>(b) E<sub>eq</sub> = kp/r³ = <b>9 × 10⁵ N/C</b>, opposite to p.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "gauss", q: "Using Gauss's law, derive the field of an infinitely long straight wire of linear charge density λ, and find it at 10 cm when λ = 2 μC/m.", hint: "Cylindrical surface.", why: "", points: [{ p: "Gaussian cylinder of radius r, length L", m: 1, k: ["cylinder"] }, { p: "Flux only through curved surface: E × 2πrL", m: 1, k: ["2πrl", "curved"] }, { p: "E × 2πrL = λL/ε₀ ⇒ E = λ/(2πε₀r)", m: 1, k: ["λ/(2πε₀r)"] }, { p: "E = 3.6 × 10⁵ N/C", m: 1, k: ["3.6 × 10⁵"] }], model: "<p>Take a coaxial cylinder of radius r and length L. E is radial, so flux through the flat ends is zero; through the curved surface it is E(2πrL).</p><p>Charge enclosed = λL. Gauss: E(2πrL) = λL/ε₀ ⇒ <b>E = λ/(2πε₀r)</b>.</p><p>With λ = 2 × 10⁻⁶ C/m, r = 0.1 m: E = 2kλ/r = <b>3.6 × 10⁵ N/C</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "torque", q: "Derive the torque on a dipole in a uniform field and find the work needed to turn a dipole (p = 10⁻⁷ C m) from θ = 0° to θ = 180° in E = 2 × 10⁵ N/C.", hint: "W = pE(cos θ₁ − cos θ₂).", why: "", points: [{ p: "Forces +qE and −qE form a couple", m: 1, k: ["couple"] }, { p: "τ = qE × 2a sin θ = pE sin θ", m: 1, k: ["pe sin θ"] }, { p: "W = pE(cos 0° − cos 180°) = 2pE", m: 1, k: ["2pe"] }, { p: "W = 2 × 10⁻⁷ × 2 × 10⁵ = 0.04 J", m: 1, k: ["0.04"] }], model: "<p>+q feels qE along E; −q feels qE opposite. These equal and opposite forces form a <b>couple</b> with arm 2a sin θ, so τ = qE(2a sin θ) = <b>pE sin θ</b>.</p><p>Work to rotate from θ₁ to θ₂: W = pE(cos θ₁ − cos θ₂). From 0° to 180°: W = 2pE = 2 × 10⁻⁷ × 2 × 10⁵ = <b>0.04 J</b>.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "gauss", q: "(a) State Gauss's law. (b) Use it to find the field of a uniformly charged thin spherical shell (charge Q, radius R) at a point outside and a point inside. (c) A shell of radius 10 cm carries 2 nC. Find E at 20 cm and at 5 cm from its centre.", hint: "Spherical Gaussian surface.", why: "", points: [{ p: "(a) Φ through any closed surface = q_enclosed/ε₀", m: 1, k: ["q/ε₀", "enclosed"] }, { p: "(b) Outside: E × 4πr² = Q/ε₀", m: 1, k: ["4πr²"] }, { p: "(b) E = kQ/r² (r > R)", m: 1, k: ["kq/r²"] }, { p: "(b) Inside: enclosed charge 0 ⇒ E = 0", m: 1, k: ["0", "zero"] }, { p: "(c) At 20 cm: 9 × 10⁹ × 2 × 10⁻⁹/0.04 = 450 N/C", m: 1, k: ["450"] }, { p: "(c) At 5 cm: 0", m: 1, k: ["0", "zero"] }], model: "<p>(a) The total electric flux through any closed surface equals the charge enclosed divided by ε₀: Φ = q<sub>enc</sub>/ε₀.</p><p>(b) <b>Outside</b> (r > R): a concentric sphere of radius r; by symmetry E is radial and the same everywhere on it, so E(4πr²) = Q/ε₀ ⇒ <b>E = kQ/r²</b>. <b>Inside</b> (r < R): the sphere encloses no charge ⇒ <b>E = 0</b>.</p><p>(c) At 20 cm: E = 9 × 10⁹ × 2 × 10⁻⁹/(0.2)² = <b>450 N/C</b>. At 5 cm (inside): <b>E = 0</b>.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "gauss", q: "Passengers in a car are safe from a lightning strike mainly because:", o: ["The field inside a closed conductor is zero", "Rubber tyres insulate", "Glass stops charge", "Air is a conductor"], a: 0, hint: "Shielding.", why: "<b>Electrostatic shielding</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "field", q: "A dust particle of charge 2 μC sits in a field of 5 × 10⁴ N/C. The force on it is:", o: ["0.1 N", "10 N", "0.01 N", "2.5 × 10¹⁰ N"], a: 0, hint: "qE.", why: "<b>0.1 N</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "charge", passage: "A glass rod rubbed with silk becomes positively charged.", q: "This happens because the rod:", o: ["Loses electrons", "Gains protons", "Gains electrons", "Loses protons"], a: 0, hint: "Electrons move.", why: "<b>Loses electrons</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "charge", passage: "The silk in the case above becomes:", q: "Charge on the silk:", o: ["Equal and negative", "Positive", "Zero", "Twice the rod's"], a: 0, hint: "Conservation.", why: "<b>Equal and negative</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "charge", passage: "The charged rod is brought near (not touching) a neutral metal sphere on an insulating stand.", q: "The sphere is:", o: ["Attracted, by induction", "Repelled", "Unaffected", "Charged positive permanently"], a: 0, hint: "Induced charges.", why: "<b>Attracted</b>: nearer side becomes negative." }
  ],
  find: {
    mcq: [
      { s: "q = ne.", o: ["Quantisation of charge", "Conservation", "Coulomb's law", "Gauss's law"], a: 0, c: "charge", d: "E", why: "<b>Quantisation</b>." },
      { s: "Glass loses electrons and silk gains the same number.", o: ["Conservation of charge", "Quantisation", "Superposition", "Flux"], a: 0, c: "charge", d: "M", why: "<b>Conservation</b>." },
      { s: "F = kq₁q₂/r².", o: ["Coulomb's law", "Gauss's law", "Dipole field", "Flux"], a: 0, c: "coulomb", d: "E", why: "<b>Coulomb</b>." },
      { s: "Add the force from each charge as vectors.", o: ["Superposition", "Gauss's law", "Quantisation", "Induction"], a: 0, c: "coulomb", d: "M", why: "<b>Superposition</b>." },
      { s: "Force per unit positive test charge.", o: ["Electric field", "Flux", "Dipole moment", "Torque"], a: 0, c: "field", d: "E", why: "<b>Field</b>." },
      { s: "Field cancels 20 cm from the 4 μC charge.", o: ["Superposition of fields (neutral point)", "Gauss's law", "Dipole torque", "Quantisation"], a: 0, c: "field", d: "C", why: "<b>Neutral point</b>." },
      { s: "Lines never cross and never form loops.", o: ["Electric field lines", "Equipotentials", "Flux", "Dipole"], a: 0, c: "lines", d: "E", why: "<b>Field lines</b>." },
      { s: "Lines crowd together where the field is strong.", o: ["Electric field lines", "Gauss's law", "Coulomb", "Dipole moment"], a: 0, c: "lines", d: "M", why: "<b>Field lines</b>." },
      { s: "q × 2a, from − to +.", o: ["Dipole moment", "Torque", "Flux", "Field"], a: 0, c: "dipole", d: "E", why: "<b>Dipole moment</b>." },
      { s: "2kp/r³ along the axis.", o: ["Dipole field", "Point charge field", "Sheet field", "Wire field"], a: 0, c: "dipole", d: "M", why: "<b>Dipole field</b>." },
      { s: "τ = pE sin θ.", o: ["Dipole in a uniform field", "Coulomb", "Gauss", "Flux"], a: 0, c: "torque", d: "E", why: "<b>Torque</b>." },
      { s: "No net force but a turning effect.", o: ["Dipole in a uniform field", "Point charge", "Shell", "Sheet"], a: 0, c: "torque", d: "C", why: "<b>Dipole</b>." },
      { s: "EA cos θ.", o: ["Electric flux", "Torque", "Coulomb force", "Dipole moment"], a: 0, c: "flux", d: "E", why: "<b>Flux</b>." },
      { s: "q/(6ε₀) through one face of a cube.", o: ["Electric flux and Gauss's law", "Coulomb", "Torque", "Quantisation"], a: 0, c: "flux", d: "M", why: "<b>Flux</b>." },
      { s: "E(2πrL) = λL/ε₀.", o: ["Gauss's law for a line charge", "Coulomb", "Dipole field", "Torque"], a: 0, c: "gauss", d: "M", why: "<b>Gauss (line)</b>." },
      { s: "Zero field inside a charged shell.", o: ["Gauss's law for a shell", "Dipole", "Superposition only", "Quantisation"], a: 0, c: "gauss", d: "C", why: "<b>Gauss (shell)</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["q = ne.", "Properties of charge", "charge"], ["F ∝ 1/r².", "Coulomb's law and superposition", "coulomb"], ["Never cross.", "Electric field lines", "lines"], ["2kp/r³.", "Electric dipole and its field", "dipole"], ["pE sin θ.", "Dipole in a uniform field", "torque"], ["Φ = q/ε₀.", "Gauss's law and its applications", "gauss"]] }
    ],
    wrong: [
      { stmts: ["Charge is quantised.", "Charge is conserved.", "A body can carry 0.5e.", "Charges add algebraically."], a: 2, c: "charge", why: "Charge must be an <b>integer</b> multiple of e." },
      { stmts: ["E_axial = 2kp/r³.", "E_equatorial = kp/r³.", "A dipole feels a net force in a uniform field.", "τ = pE sin θ."], a: 2, c: "torque", why: "Net force is <b>zero</b>." },
      { stmts: ["Sheet: E = σ/(2ε₀).", "Wire: E = λ/(2πε₀r).", "Inside a charged shell: E = kQ/r².", "Flux = q_enc/ε₀."], a: 2, c: "gauss", why: "Inside a shell <b>E = 0</b>." }
    ],
    para: [
      { target: "Gauss's law and its applications", c: "gauss", sents: ["A student had to find the field of a long charged wire.", "She imagined a cylinder around it and equated the flux to the enclosed charge over ε₀.", "Her lab coat was white.", "The class was on Friday."], a: 1, why: "<b>Gauss</b>." },
      { target: "Dipole in a uniform field", c: "torque", sents: ["A water molecule sat in a strong uniform field.", "It turned to line up with the field although it did not move as a whole.", "The beaker was glass.", "The room was warm."], a: 1, why: "<b>Torque, no net force</b>." },
      { target: "Properties of charge", c: "charge", sents: ["A comb gained a tiny negative charge.", "Arjun divided it by 1.6 × 10⁻¹⁹ C and got a whole number of electrons.", "The comb was black.", "His hair was dry."], a: 1, why: "<b>Quantisation</b>." }
    ],
    explain: [
      { s: "A car body protects passengers in a thunderstorm.", o: ["Field inside a closed conductor is zero", "Tyres are rubber", "Lightning avoids metal", "Air inside is ionised"], a: 0, c: "gauss", why: "<b>Shielding</b>." },
      { s: "The field of a large sheet does not weaken as you move away.", o: ["E = σ/(2ε₀) has no r", "Sheets have no charge", "Field lines cross", "Flux is zero"], a: 0, c: "gauss", why: "<b>No r</b> in the formula." },
      { s: "The force drops to a quarter when the gap doubles.", o: ["Coulomb force ∝ 1/r²", "Charge is lost", "Field lines cross", "Dipole torque"], a: 0, c: "coulomb", why: "<b>Inverse square</b>." },
      { s: "Flux through a closed surface ignores charges outside it.", o: ["Their field lines enter and leave, giving zero net flux", "They have no field", "Gauss's law fails", "Charge is quantised"], a: 0, c: "flux", why: "<b>In = out</b>." }
    ]
  }
});
