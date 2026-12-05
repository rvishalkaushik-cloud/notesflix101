/* Revision Arena · Class XII Physics · Chapter 2 · Electrostatic Potential and Capacitance. Original examples; every number recomputed with k = 9 × 10⁹ N m² C⁻² and ε₀ = 8.85 × 10⁻¹² F/m. */
NFArena.register({
  id: "p12-ch2", cls: "XII", subject: "Physics", unit: "Chapter", num: "2",
  title: "Electrostatic Potential and Capacitance",
  tagline: "Potential and potential difference, equipotentials, potential energy, conductors and dielectrics, capacitors, combinations and stored energy.",
  notesLink: "../#p12-ch2",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Physics hard: about 4 pages. Potential, capacitor and energy formulas as tables, solved numericals (incl. a 5-mark derivation), MCQs and practice. Free to view, print and download as PDF.", url:"print/p12-ch2-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: dielectric slab derivation, charge sharing, zero-potential points, battery on/off cases, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/p12-ch2-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    pot: { n: "Electric potential", s: "potential" },
    equi: { n: "Equipotential surfaces and E–V relation", s: "potential" },
    pe: { n: "Potential energy of charges and dipoles", s: "energy" },
    cond: { n: "Conductors in electrostatics", s: "energy" },
    diel: { n: "Dielectrics and polarisation", s: "capacitor" },
    cap: { n: "Capacitance and the parallel-plate capacitor", s: "capacitor" },
    comb: { n: "Series and parallel combination", s: "combine" },
    energy: { n: "Energy stored in a capacitor", s: "combine" }
  },
  overview: {
    text: "<b>Electric potential</b> V is work done per unit charge in bringing a test charge from infinity: V = kq/r for a point charge. Points at the same potential form <b>equipotential surfaces</b>, always perpendicular to E, and <b>E = −dV/dr</b>. A system of charges stores <b>potential energy</b> U = kq₁q₂/r. Inside a <b>conductor</b>, E = 0 and V is constant. A <b>capacitor</b> stores charge: C = Q/V, C = ε₀A/d for parallel plates, multiplied by K with a <b>dielectric</b>. It stores energy U = ½CV².",
    points: [
      "Work to move q through ΔV: W = qΔV. Uniform field: E = V/d.",
      "Dipole: V = kp cos θ/r²; U = −pE cos θ.",
      "Series: 1/C = 1/C₁ + 1/C₂; parallel: C = C₁ + C₂.",
      "U = ½CV² = Q²/(2C) = ½QV; energy density ½ε₀E²."
    ],
    map: {
      center: "Electrostatics II",
      branches: [
        { t: "Potential", c: ["V = kq/r", "Dipole V", "W = qΔV"] },
        { t: "Equipotentials", c: ["⊥ to E", "No work along", "E = −dV/dr"] },
        { t: "Energy", c: ["U = kq₁q₂/r", "Dipole U = −pE cos θ", "Conductors"] },
        { t: "Capacitors", c: ["C = ε₀A/d", "Dielectric ×K", "Series/parallel", "½CV²"] }
      ]
    }
  },
  sections: [
    {
      id: "potential", title: "Potential and equipotentials", sub: "Work per unit charge", icon: "🔋", color: "#2F6BFF",
      quick: [
        "<b>Potential</b> V = W/q₀ (volt = J/C). For a point charge, <b>V = kq/r</b> (a scalar). 2 nC at 0.3 m: V = 60 V.",
        "<b>Potential difference</b>: W = qΔV. Moving 2 μC through 50 V needs 1 × 10⁻⁴ J.",
        "For many charges, <b>add potentials algebraically</b> (no vectors).",
        "Dipole: V = kp cos θ/r², which is <b>zero everywhere on the equatorial line</b>.",
        "<b>Equipotential surfaces</b> are perpendicular to field lines; no work is done moving a charge along one.",
        "<b>E = −dV/dr</b>: E points towards decreasing V. Uniform field: E = V/d. 100 V across 2 mm gives 5 × 10⁴ V/m."
      ],
      cards: [
        { t: "Worked: two charges", tag: "numerical", b: "<p>+2 nC and −2 nC are 0.6 m apart. At the midpoint: V = k(2 × 10⁻⁹)/0.3 + k(−2 × 10⁻⁹)/0.3 = <b>0</b>, though E there is not zero.</p>" },
        { t: "Scalar hook", tag: "hook", b: "<p><b>“Potential adds like money; field adds like arrows.”</b></p>" }
      ],
      exam: ["Keep the sign of q in V = kq/r.", "Draw equipotentials perpendicular to field lines."]
    },
    {
      id: "energy", title: "Potential energy and conductors", sub: "Energy of arrangements", icon: "⚙️", color: "#12B5A6",
      quick: [
        "Two charges: <b>U = kq₁q₂/r</b>. 2 μC and 3 μC at 0.3 m: U = 0.054/0.3 = 0.18 J. Negative U means the pair is bound.",
        "Three charges: U = k(q₁q₂/r₁₂ + q₂q₃/r₂₃ + q₁q₃/r₁₃).",
        "Dipole in a uniform field: <b>U = −pE cos θ</b>; minimum (−pE) at θ = 0°, maximum (+pE) at 180°.",
        "Work to turn a dipole from 0° to 180°: 2pE. For p = 10⁻⁷ C m, E = 2 × 10⁵ N/C: 0.04 J.",
        "<b>Conductors</b>: E = 0 inside; charge resides on the outer surface; the surface is an equipotential; E just outside is normal, E = σ/ε₀.",
        "<b>Electrostatic shielding</b>: the cavity inside a conductor has no field."
      ],
      cards: [
        { t: "Conductor hook", tag: "hook", b: "<p><b>“Inside zero, surface same, charge outside, field normal.”</b></p>" }
      ],
      exam: ["State the sign of U and what it means.", "List conductor properties as points."]
    },
    {
      id: "capacitor", title: "Capacitors and dielectrics", sub: "Storing charge", icon: "🔲", color: "#FF8A1F",
      quick: [
        "<b>Capacitance</b> C = Q/V (farad). It depends on size, shape, separation and medium, not on Q or V.",
        "<b>Parallel plate</b>: C = ε₀A/d. A = 0.02 m², d = 1 mm: C = 8.85 × 10⁻¹² × 0.02/10⁻³ = 1.77 × 10⁻¹⁰ F = 177 pF.",
        "A <b>dielectric</b> becomes <b>polarised</b> and reduces the field inside: E = E₀/K.",
        "With a dielectric filling the gap: <b>C = Kε₀A/d</b>. K = 5 turns 177 pF into 885 pF.",
        "Battery <b>connected</b>, dielectric inserted: V same; C, Q and U all × K.",
        "Battery <b>disconnected</b>, dielectric inserted: Q same; C × K; V and U ÷ K."
      ],
      cards: [
        { t: "Worked: plate gap", tag: "numerical", b: "<p>Doubling d halves C; doubling A doubles C. A capacitor of 177 pF with d doubled becomes <b>88.5 pF</b>.</p>" }
      ],
      exam: ["Write C = ε₀A/d with units.", "Say whether the battery is connected before reasoning."]
    },
    {
      id: "combine", title: "Combinations and stored energy", sub: "Series, parallel and ½CV²", icon: "🔗", color: "#7B4DFF",
      quick: [
        "<b>Series</b>: same charge on each; 1/C = 1/C₁ + 1/C₂. 3 μF and 6 μF ⇒ 2 μF.",
        "<b>Parallel</b>: same voltage on each; C = C₁ + C₂. 3 μF and 6 μF ⇒ 9 μF.",
        "Series pair (3 μF, 6 μF) on 12 V: Q = 2 μF × 12 V = 24 μC; V₃ = 8 V, V₆ = 4 V (larger C, smaller V).",
        "Mixed: 2 μF ∥ 4 μF = 6 μF, then in series with 3 μF ⇒ 2 μF.",
        "<b>Energy stored</b>: U = ½CV² = Q²/(2C) = ½QV. 2 μF at 100 V: U = 0.01 J.",
        "<b>Energy density</b> in the field: u = ½ε₀E² (J/m³)."
      ],
      cards: [
        { t: "Combination hook", tag: "hook", b: "<p><b>“Capacitors are opposite to resistors.”</b> Series capacitors combine like parallel resistors.</p>" }
      ],
      exam: ["Draw the circuit and mark Q and V.", "Check: series C is less than the smallest."]
    }
  ],
  flashcards: [
    { k: "Formula", c: "pot", q: "Potential of a point charge?", a: "V = kq/r." },
    { k: "Unit", c: "pot", q: "SI unit of potential?", a: "Volt (J/C)." },
    { k: "Formula", c: "pot", q: "Work to move q through ΔV?", a: "W = qΔV." },
    { k: "Formula", c: "pot", q: "Potential of a dipole?", a: "kp cos θ/r²." },
    { k: "Property", c: "equi", q: "Angle between equipotential and field line?", a: "90°." },
    { k: "Relation", c: "equi", q: "E–V relation?", a: "E = −dV/dr (uniform: E = V/d)." },
    { k: "Formula", c: "pe", q: "PE of two point charges?", a: "U = kq₁q₂/r." },
    { k: "Formula", c: "pe", q: "PE of a dipole in a uniform field?", a: "U = −pE cos θ." },
    { k: "Property", c: "cond", q: "Electric field inside a conductor?", a: "Zero." },
    { k: "Property", c: "cond", q: "Where does charge reside on a conductor?", a: "On its outer surface." },
    { k: "Definition", c: "diel", q: "Polarisation of a dielectric?", a: "Induced dipoles align, reducing the field inside." },
    { k: "Formula", c: "diel", q: "Capacitance with dielectric K?", a: "Kε₀A/d." },
    { k: "Formula", c: "cap", q: "Capacitance definition?", a: "C = Q/V." },
    { k: "Formula", c: "cap", q: "Parallel-plate capacitance?", a: "ε₀A/d." },
    { k: "Formula", c: "comb", q: "Series combination?", a: "1/C = 1/C₁ + 1/C₂ + …" },
    { k: "Formula", c: "comb", q: "Parallel combination?", a: "C = C₁ + C₂ + …" },
    { k: "Formula", c: "energy", q: "Energy stored in a capacitor?", a: "½CV² = Q²/2C = ½QV." },
    { k: "Formula", c: "energy", q: "Energy density?", a: "½ε₀E²." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A charged sphere",
      text: "<p>A small sphere carries +2 nC. Point P is 30 cm from it and point Q is 60 cm from it.</p>",
      qs: [
        { q: "Find the potential at P and at Q.", m: 2, type: "Potential", c: "pot", hint: "kq/r.", points: [{ p: "V_P = 9 × 10⁹ × 2 × 10⁻⁹/0.3 = 60 V", m: 1, k: ["60"] }, { p: "V_Q = 30 V", m: 1, k: ["30"] }], structure: ["Two values."], model: "<p>V<sub>P</sub> = 18/0.3 = <b>60 V</b>; V<sub>Q</sub> = 18/0.6 = <b>30 V</b>.</p>" },
        { q: "Find the work done in moving a 2 μC charge from Q to P.", m: 1, type: "Work", c: "pot", hint: "qΔV.", points: [{ p: "W = 2 × 10⁻⁶ × (60 − 30) = 6 × 10⁻⁵ J", m: 1, k: ["6 × 10⁻⁵", "6x10^-5"] }], structure: ["One line."], model: "<p>W = q(V<sub>P</sub> − V<sub>Q</sub>) = 2 × 10⁻⁶ × 30 = <b>6 × 10⁻⁵ J</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "A parallel-plate capacitor",
      text: "<p>Two metal plates of area 0.02 m² are 1 mm apart in air and connected to a 100 V supply.</p>",
      qs: [
        { q: "Find the capacitance and the charge stored.", m: 2, type: "Capacitance", c: "cap", hint: "ε₀A/d.", points: [{ p: "C = 8.85 × 10⁻¹² × 0.02/10⁻³ = 1.77 × 10⁻¹⁰ F", m: 1, k: ["1.77 × 10⁻¹⁰", "177 pf"] }, { p: "Q = CV = 1.77 × 10⁻⁸ C", m: 1, k: ["1.77 × 10⁻⁸"] }], structure: ["C, Q."], model: "<p>C = ε₀A/d = <b>1.77 × 10⁻¹⁰ F</b> (177 pF). Q = CV = 1.77 × 10⁻¹⁰ × 100 = <b>1.77 × 10⁻⁸ C</b>.</p>" },
        { q: "Find the field between the plates.", m: 1, type: "E = V/d", c: "equi", hint: "100 V / 1 mm.", points: [{ p: "E = 100/10⁻³ = 1 × 10⁵ V/m", m: 1, k: ["10⁵", "1 × 10⁵"] }], structure: ["One line."], model: "<p>E = V/d = 100/10⁻³ = <b>1 × 10⁵ V/m</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Two capacitors on a battery",
      text: "<p>Capacitors of 3 μF and 6 μF are joined in series across a 12 V battery.</p>",
      qs: [
        { q: "Find the equivalent capacitance and the charge on each.", m: 2, type: "Series", c: "comb", hint: "Same Q.", points: [{ p: "1/C = 1/3 + 1/6 ⇒ C = 2 μF", m: 1, k: ["2 μf", "2 uf"] }, { p: "Q = 2 μF × 12 V = 24 μC on each", m: 1, k: ["24"] }], structure: ["C, Q."], model: "<p>1/C = 1/3 + 1/6 = 1/2 ⇒ <b>C = 2 μF</b>. Q = CV = <b>24 μC</b> on each capacitor.</p>" },
        { q: "Find the voltage across each and the total energy stored.", m: 2, type: "Energy", c: "energy", hint: "V = Q/C.", points: [{ p: "V₃ = 24/3 = 8 V; V₆ = 24/6 = 4 V", m: 1, k: ["8 v", "4 v"] }, { p: "U = ½ × 2 × 10⁻⁶ × 144 = 1.44 × 10⁻⁴ J", m: 1, k: ["1.44 × 10⁻⁴", "144"] }], structure: ["Voltages, energy."], model: "<p>V<sub>3</sub> = <b>8 V</b>, V<sub>6</sub> = <b>4 V</b> (they add to 12 V). U = ½CV² = ½ × 2 × 10⁻⁶ × 12² = <b>1.44 × 10⁻⁴ J</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Sliding in a dielectric",
      text: "<p>A 2 μF air capacitor is charged to 100 V. A slab of dielectric constant K = 4 then fills the gap.</p>",
      qs: [
        { q: "If the battery stays connected, find the new C, Q and U.", m: 2, type: "Connected", c: "diel", hint: "V fixed.", points: [{ p: "C = 8 μF; Q = 800 μC", m: 1, k: ["8 μf", "800"] }, { p: "U = ½ × 8 × 10⁻⁶ × 10⁴ = 0.04 J", m: 1, k: ["0.04"] }], structure: ["C, Q, U."], model: "<p>V stays 100 V. C = 4 × 2 = <b>8 μF</b>, Q = CV = <b>800 μC</b>, U = ½CV² = <b>0.04 J</b> (4 times the original 0.01 J).</p>" },
        { q: "If the battery is disconnected first, find the new V and U.", m: 2, type: "Isolated", c: "diel", hint: "Q fixed.", points: [{ p: "Q = 200 μC fixed; V = Q/C = 200/8 = 25 V", m: 1, k: ["25"] }, { p: "U = ½QV = ½ × 2 × 10⁻⁴ × 25 = 2.5 × 10⁻³ J", m: 1, k: ["2.5 × 10⁻³", "0.0025"] }], structure: ["V, U."], model: "<p>Q stays 2 × 10⁻⁶ × 100 = 200 μC. New C = 8 μF ⇒ V = 200/8 = <b>25 V</b>. U = ½QV = <b>2.5 × 10⁻³ J</b> (one-quarter of 0.01 J).</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Three charges and a dipole",
      text: "<p>Charges +2 μC and +3 μC are 30 cm apart. Separately, a dipole p = 10⁻⁷ C m sits in a uniform field E = 2 × 10⁵ N/C.</p>",
      qs: [
        { q: "Find the potential energy of the two-charge system and the work needed to bring them from 30 cm to 15 cm apart.", m: 3, type: "PE", c: "pe", hint: "U = kq₁q₂/r.", points: [{ p: "U(0.3) = 0.054/0.3 = 0.18 J", m: 1, k: ["0.18"] }, { p: "U(0.15) = 0.36 J", m: 1, k: ["0.36"] }, { p: "Work = 0.36 − 0.18 = 0.18 J", m: 1, k: ["0.18"] }], structure: ["Two U, difference."], model: "<p>kq₁q₂ = 9 × 10⁹ × 6 × 10⁻¹² = 0.054. U at 0.3 m = <b>0.18 J</b>; at 0.15 m = <b>0.36 J</b>. Work needed = ΔU = <b>0.18 J</b>.</p>" },
        { q: "Find the dipole's potential energy at θ = 0° and at θ = 180°.", m: 2, type: "Dipole PE", c: "pe", hint: "−pE cos θ.", points: [{ p: "θ = 0°: U = −pE = −0.02 J", m: 1, k: ["−0.02", "-0.02"] }, { p: "θ = 180°: U = +0.02 J", m: 1, k: ["0.02"] }], structure: ["Two values."], model: "<p>pE = 10⁻⁷ × 2 × 10⁵ = 0.02 J. At 0°: <b>U = −0.02 J</b> (stable, lowest). At 180°: <b>U = +0.02 J</b> (unstable, highest).</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "pot", q: "Electric potential is a:", o: ["Scalar", "Vector", "Tensor", "Unit vector"], a: 0, hint: "Work per charge.", why: "<b>Scalar</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "cap", q: "The SI unit of capacitance is:", o: ["Farad", "Volt", "Coulomb", "Henry"], a: 0, hint: "C/V.", why: "<b>Farad</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "cond", q: "The electric field inside a charged conductor in electrostatic equilibrium is:", o: ["Zero", "Maximum", "σ/ε₀", "Infinite"], a: 0, hint: "Free charges.", why: "<b>Zero</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "comb", q: "3 μF and 6 μF in series give:", o: ["2 μF", "9 μF", "18 μF", "4.5 μF"], a: 0, hint: "Product/sum.", why: "<b>2 μF</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "energy", q: "A 2 μF capacitor at 100 V stores:", o: ["0.01 J", "0.02 J", "0.1 J", "2 × 10⁻⁴ J"], a: 0, hint: "½CV².", why: "<b>0.01 J</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "equi", q: "The work done in moving a charge along an equipotential surface is:", o: ["Zero", "qV", "Maximum", "Depends on path"], a: 0, hint: "ΔV = 0.", why: "<b>Zero</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "diel", q: "A charged capacitor is disconnected and a dielectric (K) is inserted. Its energy:", o: ["Becomes U/K", "Becomes KU", "Stays U", "Becomes U/K²"], a: 0, hint: "Q fixed, Q²/2C.", why: "<b>U/K</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "pot", q: "On the equatorial line of a dipole, the potential is:", o: ["Zero", "kp/r²", "Maximum", "kp/r³"], a: 0, hint: "cos 90°.", why: "<b>Zero</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "equi", q: "Equipotential surfaces are perpendicular to electric field lines.", r: "No work is done in moving a charge along an equipotential surface.", a: 0, hint: "W = qE·d = 0.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "diel", q: "Inserting a dielectric increases capacitance.", r: "The dielectric reduces the field between the plates for the same charge.", a: 0, hint: "Lower V for same Q.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "pot", q: "If E = 0 at a point, then V must be zero there.", r: "E = −dV/dr.", a: 3, hint: "Inside a shell.", why: "A is false (V can be constant and non-zero); R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "cap", q: "Capacitance depends on the charge on the plates.", a: false, hint: "Geometry and medium.", why: "False." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "cond", q: "The surface of a charged conductor is an equipotential.", a: true, hint: "E inside zero.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "comb", q: "In parallel, every capacitor has the same voltage.", a: true, hint: "Same two points.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "pot", q: "Match the quantity with its formula.", pairs: [["Potential of point charge", "kq/r"], ["PE of two charges", "kq₁q₂/r"], ["Dipole PE in uniform field", "−pE cos θ"], ["Field from potential", "−dV/dr"]], hint: "Standard.", why: "Standard results." },
    { id: "q16", t: "match", d: "M", m: 4, c: "comb", q: "For 3 μF and 6 μF, match the setting with the value.", pairs: [["Series C", "2 μF"], ["Parallel C", "9 μF"], ["Series charge on 12 V", "24 μC"], ["Voltage on 3 μF in series on 12 V", "8 V"]], hint: "Series rules.", why: "Computed." },
    { id: "q17", t: "match", d: "M", m: 4, c: "diel", q: "Dielectric K inserted with battery disconnected. Match the quantity with its change.", pairs: [["Charge Q", "Unchanged"], ["Capacitance C", "× K"], ["Voltage V", "÷ K"], ["Energy U", "÷ K (same factor as V)"]], hint: "Q fixed.", why: "Q fixed ⇒ V = Q/C and U = Q²/2C both fall by K." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "cap", q: "C = ______ / V.", acc: ["q", "Q"], hint: "Definition.", why: "<b>Q</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "pot", q: "The potential 0.3 m from a 2 nC charge is ______ V.", acc: ["60"], hint: "kq/r.", why: "<b>60</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "cap", q: "A = 0.02 m², d = 1 mm in air gives C = ______ pF.", acc: ["177"], hint: "ε₀A/d.", why: "<b>177</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "comb", q: "2 μF ∥ 4 μF, in series with 3 μF, gives ______ μF.", acc: ["2"], hint: "6 and 3 in series.", why: "<b>2</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "cond", q: "What is the protection of a region from external fields by a conductor called?", acc: ["electrostatic shielding", "shielding"], hint: "Car in lightning.", why: "<b>Electrostatic shielding</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "energy", q: "Write the energy density of an electric field.", acc: ["½ε₀e²", "1/2 ε₀ e²", "1/2 e0 e^2", "½ε₀E²", "(1/2)ε₀E²"], hint: "Per volume.", why: "<b>½ε₀E²</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "pe", q: "Charges +2 μC and +3 μC are 30 cm apart. Find the potential energy of the system and the work needed to halve the separation.", hint: "U = kq₁q₂/r.", why: "", points: [{ p: "U = 9 × 10⁹ × 6 × 10⁻¹²/0.3 = 0.18 J", m: 1, k: ["0.18"] }, { p: "At 0.15 m: U = 0.36 J", m: 1, k: ["0.36"] }, { p: "Work = 0.18 J", m: 1, k: ["0.18"] }], model: "<p>U = kq₁q₂/r = 0.054/0.3 = <b>0.18 J</b>. At 0.15 m, U = 0.054/0.15 = 0.36 J. Work = ΔU = <b>0.18 J</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "cond", q: "State three properties of a conductor in electrostatic equilibrium.", hint: "Inside, surface, charge.", why: "", points: [{ p: "E = 0 inside", m: 1, k: ["zero", "e = 0"] }, { p: "Charge resides on the outer surface; E just outside is normal (σ/ε₀)", m: 1, k: ["surface", "normal"] }, { p: "The conductor is an equipotential (V same inside and on surface)", m: 1, k: ["equipotential", "constant"] }], model: "<p>(1) <b>E = 0</b> inside the conductor. (2) Excess <b>charge resides on the outer surface</b>, and E just outside is <b>normal</b> to it, of magnitude σ/ε₀. (3) The whole conductor is an <b>equipotential</b>.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "cap", q: "Derive C = ε₀A/d for a parallel-plate capacitor and evaluate it for A = 0.02 m², d = 1 mm. What is C if the gap is filled with a medium of K = 5?", hint: "E = σ/ε₀.", why: "", points: [{ p: "Between plates E = σ/ε₀ = Q/(Aε₀)", m: 1, k: ["σ/ε₀", "q/aε₀"] }, { p: "V = Ed = Qd/(Aε₀) ⇒ C = Q/V = ε₀A/d", m: 1, k: ["ε₀a/d"] }, { p: "C = 1.77 × 10⁻¹⁰ F (177 pF)", m: 1, k: ["177", "1.77"] }, { p: "With K = 5: 885 pF", m: 1, k: ["885"] }], model: "<p>Each plate has surface charge σ = Q/A. Between the plates the fields add: E = σ/ε₀ = Q/(Aε₀). So V = Ed = Qd/(Aε₀) and <b>C = Q/V = ε₀A/d</b>.</p><p>C = 8.85 × 10⁻¹² × 0.02/10⁻³ = <b>177 pF</b>. With K = 5: <b>885 pF</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "energy", q: "Show that the energy stored in a capacitor is ½CV², and find the energy stored when a 2 μF capacitor is charged to 100 V and the energy density if E = 10⁵ V/m.", hint: "dW = (q/C) dq.", why: "", points: [{ p: "dW = V dq = (q/C) dq", m: 1, k: ["q/c", "dq"] }, { p: "W = ∫₀^Q (q/C) dq = Q²/(2C) = ½CV²", m: 1, k: ["q²/2c", "½cv²"] }, { p: "U = ½ × 2 × 10⁻⁶ × 10⁴ = 0.01 J", m: 1, k: ["0.01"] }, { p: "u = ½ × 8.85 × 10⁻¹² × 10¹⁰ = 0.044 J/m³", m: 1, k: ["0.044", "4.4 × 10⁻²"] }], model: "<p>When the charge is q, V = q/C; moving dq more needs dW = (q/C) dq. Total W = ∫₀^Q (q/C) dq = Q²/(2C) = <b>½CV²</b>.</p><p>U = ½ × 2 × 10⁻⁶ × 100² = <b>0.01 J</b>. Energy density u = ½ε₀E² = ½ × 8.85 × 10⁻¹² × 10¹⁰ ≈ <b>0.044 J/m³</b>.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "comb", q: "(a) Derive the formulas for capacitors in series and in parallel. (b) For 2 μF and 4 μF in parallel, joined in series with 3 μF across 18 V, find the equivalent capacitance, the charge drawn, and the voltage across the 3 μF capacitor and across the parallel pair.", hint: "6 μF in series with 3 μF.", why: "", points: [{ p: "(a) Series: same Q, V = V₁ + V₂ ⇒ 1/C = 1/C₁ + 1/C₂", m: 1, k: ["same q", "1/c"] }, { p: "(a) Parallel: same V, Q = Q₁ + Q₂ ⇒ C = C₁ + C₂", m: 1, k: ["same v", "c₁ + c₂", "c1 + c2"] }, { p: "(b) Parallel pair = 6 μF", m: 1, k: ["6 μf", "6 uf"] }, { p: "(b) 6 and 3 in series ⇒ 2 μF", m: 1, k: ["2 μf", "2 uf"] }, { p: "(b) Q = 2 × 18 = 36 μC", m: 1, k: ["36"] }, { p: "(b) V₃ = 12 V; V_pair = 6 V", m: 1, k: ["12 v", "6 v"] }], model: "<p>(a) <b>Series</b>: each has the same Q; V = V₁ + V₂ = Q/C₁ + Q/C₂ = Q/C ⇒ <b>1/C = 1/C₁ + 1/C₂</b>. <b>Parallel</b>: each has the same V; Q = Q₁ + Q₂ = (C₁ + C₂)V ⇒ <b>C = C₁ + C₂</b>.</p><p>(b) 2 ∥ 4 = <b>6 μF</b>; 6 in series with 3: 1/C = 1/6 + 1/3 = 1/2 ⇒ <b>C = 2 μF</b>. Q = 2 × 18 = <b>36 μC</b>. V<sub>3</sub> = 36/3 = <b>12 V</b>; V<sub>pair</sub> = 36/6 = <b>6 V</b> (12 + 6 = 18 ✓).</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "energy", q: "A camera flash stores energy in a 100 μF capacitor charged to 300 V. The energy is:", o: ["4.5 J", "9 J", "0.03 J", "45 J"], a: 0, hint: "½CV².", why: "½ × 10⁻⁴ × 9 × 10⁴ = <b>4.5 J</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "diel", q: "A touch-screen sensor detects a finger because the finger:", o: ["Changes the local capacitance", "Adds a battery", "Removes all charge", "Blocks light"], a: 0, hint: "Acts like a dielectric/conductor.", why: "<b>Changes capacitance</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "cap", passage: "A student makes a capacitor from two foil sheets separated by paper.", q: "To increase its capacitance she should:", o: ["Use thinner paper", "Use thicker paper", "Use smaller sheets", "Remove the paper"], a: 0, hint: "C ∝ 1/d.", why: "<b>Thinner paper</b> (smaller d)." },
    { id: "q32", t: "case", d: "M", m: 1, c: "diel", passage: "She replaces air with paper (K ≈ 3).", q: "The capacitance becomes about:", o: ["3 times", "1/3", "9 times", "Unchanged"], a: 0, hint: "× K.", why: "<b>3 times</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "energy", passage: "She charges it with a battery that stays connected and then doubles the voltage.", q: "The stored energy becomes:", o: ["4 times", "2 times", "Half", "Unchanged"], a: 0, hint: "U ∝ V².", why: "<b>4 times</b>." }
  ],
  find: {
    mcq: [
      { s: "Work done per unit charge from infinity.", o: ["Electric potential", "Electric field", "Capacitance", "Flux"], a: 0, c: "pot", d: "E", why: "<b>Potential</b>." },
      { s: "Potentials of charges are simply added with signs.", o: ["Potential is a scalar", "Field superposition", "Gauss's law", "Capacitance"], a: 0, c: "pot", d: "M", why: "<b>Scalar</b>." },
      { s: "Surfaces at right angles to field lines.", o: ["Equipotential surfaces", "Gaussian surfaces", "Conductors", "Dielectrics"], a: 0, c: "equi", d: "E", why: "<b>Equipotentials</b>." },
      { s: "E = V/d between plates.", o: ["E–V relation", "Capacitance", "Energy density", "Dipole PE"], a: 0, c: "equi", d: "M", why: "<b>E = −dV/dr</b>." },
      { s: "kq₁q₂/r for a pair of charges.", o: ["Potential energy of charges", "Potential", "Field", "Capacitance"], a: 0, c: "pe", d: "E", why: "<b>PE</b>." },
      { s: "−pE cos θ.", o: ["PE of a dipole", "Torque", "Capacitance", "Flux"], a: 0, c: "pe", d: "M", why: "<b>Dipole PE</b>." },
      { s: "Field zero inside, charge on the surface.", o: ["Conductors in electrostatics", "Dielectrics", "Capacitors", "Equipotentials"], a: 0, c: "cond", d: "E", why: "<b>Conductors</b>." },
      { s: "Passengers safe inside a car in lightning.", o: ["Electrostatic shielding by conductors", "Dielectric", "Capacitance", "Energy density"], a: 0, c: "cond", d: "C", why: "<b>Shielding</b>." },
      { s: "Induced dipoles align and weaken the field inside.", o: ["Polarisation of a dielectric", "Conduction", "Shielding", "Equipotential"], a: 0, c: "diel", d: "M", why: "<b>Polarisation</b>." },
      { s: "C becomes K times when the gap is filled.", o: ["Dielectric", "Series combination", "Conductor", "Equipotential"], a: 0, c: "diel", d: "E", why: "<b>Dielectric</b>." },
      { s: "ε₀A/d.", o: ["Parallel-plate capacitance", "Energy", "Potential", "Field"], a: 0, c: "cap", d: "E", why: "<b>Capacitance</b>." },
      { s: "Thinner paper gives a bigger C.", o: ["C ∝ 1/d", "C ∝ d", "U ∝ V²", "V = kq/r"], a: 0, c: "cap", d: "C", why: "<b>C ∝ 1/d</b>." },
      { s: "1/C = 1/C₁ + 1/C₂.", o: ["Series combination", "Parallel combination", "Energy", "Dielectric"], a: 0, c: "comb", d: "E", why: "<b>Series</b>." },
      { s: "Same voltage across each capacitor.", o: ["Parallel combination", "Series combination", "Dielectric", "Conductor"], a: 0, c: "comb", d: "M", why: "<b>Parallel</b>." },
      { s: "½CV².", o: ["Energy stored", "Capacitance", "Potential", "Charge"], a: 0, c: "energy", d: "E", why: "<b>Energy</b>." },
      { s: "Camera flash dumps 4.5 J in a moment.", o: ["Energy stored in a capacitor", "Shielding", "Equipotential", "Polarisation"], a: 0, c: "energy", d: "C", why: "<b>Stored energy</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["kq/r.", "Electric potential", "pot"], ["⊥ to field lines.", "Equipotential surfaces and E–V relation", "equi"], ["Inside field zero.", "Conductors in electrostatics", "cond"], ["E reduced to E₀/K.", "Dielectrics and polarisation", "diel"], ["1/C = 1/C₁ + 1/C₂.", "Series and parallel combination", "comb"], ["½CV².", "Energy stored in a capacitor", "energy"]] }
    ],
    wrong: [
      { stmts: ["V = kq/r.", "Potential is a vector.", "W = qΔV.", "V of a dipole is zero on the equatorial line."], a: 1, c: "pot", why: "Potential is a <b>scalar</b>." },
      { stmts: ["C = ε₀A/d.", "C increases with a dielectric.", "C depends on the charge Q.", "Series C is less than the smallest."], a: 2, c: "cap", why: "C depends on <b>geometry and medium</b>, not Q." },
      { stmts: ["Battery connected, dielectric in: Q × K.", "Battery disconnected, dielectric in: V ÷ K.", "Battery disconnected, dielectric in: U × K.", "U = ½CV²."], a: 2, c: "diel", why: "With Q fixed, <b>U ÷ K</b>." }
    ],
    para: [
      { target: "Series and parallel combination", c: "comb", sents: ["A technician had a 3 μF and a 6 μF capacitor but needed 2 μF.", "He joined them end to end so the same charge sat on each.", "His bench was tidy.", "The radio was on."], a: 1, why: "<b>Series</b>." },
      { target: "Dielectrics and polarisation", c: "diel", sents: ["A student slid a sheet of plastic between two charged plates.", "The molecules in the plastic lined up slightly and the voltage across the plates fell.", "The plastic was blue.", "It was cold outside."], a: 1, why: "<b>Polarisation</b>." },
      { target: "Equipotential surfaces and E–V relation", c: "equi", sents: ["A charge was carried around a circle centred on a point charge.", "No work was done because every point on the circle had the same potential.", "The circle was drawn in chalk.", "The bell rang."], a: 1, why: "<b>Equipotential</b>." }
    ],
    explain: [
      { s: "V is zero at the midpoint of +q and −q, but E is not.", o: ["Potentials cancel as scalars; fields add as vectors in the same direction", "E is always zero where V is zero", "Charges vanish", "It is inside a conductor"], a: 0, c: "pot", why: "<b>Scalar vs vector</b>." },
      { s: "Energy stored falls when a dielectric enters an isolated capacitor.", o: ["Q fixed and C rises, so U = Q²/2C falls", "Battery adds energy", "Charge leaks", "Field rises"], a: 0, c: "diel", why: "<b>Q²/2C</b>." },
      { s: "Two capacitors in series give less capacitance than either.", o: ["Their voltages add for the same charge", "Charges add", "Area increases", "Dielectric added"], a: 0, c: "comb", why: "<b>Same Q, V adds</b>." },
      { s: "A charged conductor's surface is an equipotential.", o: ["E = 0 inside, so no work moving charge within it", "It has no charge", "Field lines are parallel to it", "It is a dielectric"], a: 0, c: "cond", why: "<b>E = 0 inside</b>." }
    ]
  }
});
