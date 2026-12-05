/* Revision Arena · Class XII Physics · Chapter 4 · Moving Charges and Magnetism (rationalised: no cyclotron). Original examples; every number recomputed with μ₀ = 4π × 10⁻⁷ T m/A. */
NFArena.register({
  id: "p12-ch4", cls: "XII", subject: "Physics", unit: "Chapter", num: "4",
  title: "Moving Charges and Magnetism",
  tagline: "Lorentz force, motion in a magnetic field, Biot–Savart law, Ampere's law, solenoid, forces between currents, torque on a loop and the moving coil galvanometer.",
  notesLink: "../#p12-ch4",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Physics hard: about 4 pages. Force, field and torque formulas as tables, solved numericals (incl. a 5-mark derivation), MCQs and practice. Free to view, print and download as PDF.", url:"print/p12-ch4-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: Biot–Savart and Ampere derivations, torque on a loop, meter conversions, velocity selector, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/p12-ch4-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    lorentz: { n: "Lorentz force on a moving charge", s: "force" },
    circle: { n: "Circular motion in a magnetic field", s: "force" },
    biot: { n: "Biot–Savart law and the circular loop", s: "sources" },
    ampere: { n: "Ampere's circuital law (wire, solenoid)", s: "sources" },
    wireforce: { n: "Force on a current-carrying conductor", s: "currents" },
    parallel: { n: "Force between parallel currents", s: "currents" },
    torque: { n: "Torque on a current loop and magnetic moment", s: "galvo" },
    galvo: { n: "Moving coil galvanometer and conversions", s: "galvo" }
  },
  overview: {
    text: "A moving charge feels the <b>Lorentz force</b> F = q(v × B), which is perpendicular to v, so it does no work and bends the path into a <b>circle</b> of radius r = mv/(qB). Currents create magnetic fields: the <b>Biot–Savart law</b> gives the field of a loop (μ₀I/2R at the centre) and <b>Ampere's law</b> gives the field of a long wire (μ₀I/2πr) and a solenoid (μ₀nI). A current in a field feels F = IL × B; parallel currents attract. A coil in a field feels a <b>torque</b> τ = NIAB sin θ, which is how a <b>moving coil galvanometer</b> works.",
    points: [
      "F = qvB sin θ; r = mv/(qB); T = 2πm/(qB), independent of speed.",
      "Long wire: B = μ₀I/(2πr); loop centre: μ₀NI/(2R); solenoid: μ₀nI.",
      "Parallel wires: F/L = μ₀I₁I₂/(2πd); like currents attract.",
      "τ = NIAB sin θ = mB sin θ with m = NIA; ammeter: shunt S = I_gG/(I − I_g); voltmeter: R = V/I_g − G."
    ],
    map: {
      center: "Magnetic effects of current",
      branches: [
        { t: "Force on charge", c: ["q(v × B)", "No work", "Circle r = mv/qB"] },
        { t: "Sources", c: ["Biot–Savart", "Loop", "Ampere's law", "Wire, solenoid"] },
        { t: "Currents", c: ["F = IL × B", "Parallel wires", "Definition of ampere"] },
        { t: "Galvanometer", c: ["τ = NIAB sin θ", "Radial field", "Ammeter, voltmeter"] }
      ]
    }
  },
  sections: [
    {
      id: "force", title: "Lorentz force and circular motion", sub: "Charges in a magnetic field", icon: "🌀", color: "#2F6BFF",
      quick: [
        "<b>F = q(v × B)</b>, |F| = qvB sin θ. Zero if the charge is at rest or moves along B.",
        "Proton at 2 × 10⁶ m/s perpendicular to 0.5 T: F = 1.6 × 10⁻¹⁹ × 2 × 10⁶ × 0.5 = 1.6 × 10⁻¹³ N.",
        "F ⊥ v, so the magnetic force <b>does no work</b> and the speed stays constant.",
        "v ⊥ B: uniform circular motion with <b>r = mv/(qB)</b>. That proton: r = 1.67 × 10⁻²⁷ × 2 × 10⁶/(1.6 × 10⁻¹⁹ × 0.5) ≈ 4.2 cm.",
        "Period <b>T = 2πm/(qB)</b> and frequency qB/(2πm) do not depend on speed.",
        "If v has a component along B, the path is a <b>helix</b>. With an electric field too: F = q(E + v × B)."
      ],
      cards: [
        { t: "Right-hand hook", tag: "hook", b: "<p><b>“Fingers v, curl to B, thumb gives F (for +q).”</b> Reverse for electrons.</p>" }
      ],
      exam: ["State the direction using v × B.", "Note: the speed does not change."]
    },
    {
      id: "sources", title: "Fields from currents", sub: "Biot–Savart and Ampere", icon: "🧲", color: "#12B5A6",
      quick: [
        "<b>Biot–Savart</b>: dB = (μ₀/4π) I dl sin θ/r², μ₀ = 4π × 10⁻⁷ T m/A.",
        "Centre of a circular coil of N turns: <b>B = μ₀NI/(2R)</b>. N = 50, I = 2 A, R = 0.1 m: B = 2π × 10⁻⁴ ≈ 6.28 × 10⁻⁴ T.",
        "On the axis of a loop: B = μ₀IR²/[2(R² + x²)^(3/2)].",
        "<b>Ampere's law</b>: ∮B·dl = μ₀I<sub>enclosed</sub>.",
        "Long straight wire: <b>B = μ₀I/(2πr)</b>. 10 A at 5 cm: B = 2 × 10⁻⁷ × 10/0.05 = 4 × 10⁻⁵ T.",
        "Long solenoid: <b>B = μ₀nI</b> inside (uniform), nearly zero outside. n = 1000 turns/m, I = 2 A: B = 8π × 10⁻⁴ ≈ 2.51 × 10⁻³ T."
      ],
      cards: [
        { t: "Worked: wire field", tag: "numerical", b: "<p>B = μ₀I/(2πr) = (4π × 10⁻⁷ × 10)/(2π × 0.05) = <b>4 × 10⁻⁵ T</b>.</p>" }
      ],
      exam: ["Use n = turns per metre for a solenoid.", "Give B direction by the right-hand thumb rule."]
    },
    {
      id: "currents", title: "Forces on currents", sub: "Wires in fields", icon: "⚡", color: "#FF8A1F",
      quick: [
        "Force on a straight conductor: <b>F = I L × B</b>, |F| = BIL sin θ. 5 A, 0.2 m, 0.4 T at 90°: F = 0.4 N.",
        "Direction by <b>Fleming's left-hand rule</b>: field (first finger), current (second finger), force (thumb).",
        "Parallel wires: <b>F/L = μ₀I₁I₂/(2πd)</b>. 10 A each, 0.1 m apart: F/L = 2 × 10⁻⁴ N/m.",
        "<b>Like</b> (same-direction) currents <b>attract</b>; opposite currents repel.",
        "<b>Ampere</b>: the current in two long parallel wires 1 m apart in vacuum giving 2 × 10⁻⁷ N per metre.",
        "A closed loop in a uniform field feels zero net force but may feel a torque."
      ],
      cards: [
        { t: "Opposite of charges", tag: "hook", b: "<p><b>“Like currents attract; like charges repel.”</b></p>" }
      ],
      exam: ["State attract/repel with the reason.", "Give F per unit length for wires."]
    },
    {
      id: "galvo", title: "Torque on a loop and the galvanometer", sub: "Turning current into deflection", icon: "🎛️", color: "#7B4DFF",
      quick: [
        "<b>τ = NIAB sin θ</b> (θ between the normal and B). <b>Magnetic moment m = NIA</b>, so τ = m × B.",
        "N = 50, A = 0.01 m², I = 2 A, B = 0.2 T, plane parallel to B (θ = 90°): τ = 0.2 N m; m = 1 A m².",
        "A current loop behaves like a <b>magnetic dipole</b>. U = −m·B.",
        "<b>Moving coil galvanometer</b>: a coil in a <b>radial</b> field so θ = 90° always; NIAB = kφ ⇒ φ ∝ I.",
        "Current sensitivity φ/I = NAB/k; voltage sensitivity φ/V = NAB/(kG).",
        "<b>Ammeter</b>: small shunt S = I<sub>g</sub>G/(I − I<sub>g</sub>) in parallel. <b>Voltmeter</b>: large R = V/I<sub>g</sub> − G in series."
      ],
      cards: [
        { t: "Worked: conversions", tag: "numerical", b: "<p>G = 20 Ω, I<sub>g</sub> = 5 mA. Ammeter of 1 A: S = 0.005 × 20/0.995 ≈ <b>0.1 Ω</b>. Voltmeter of 10 V: R = 10/0.005 − 20 = <b>1980 Ω</b>.</p>" }
      ],
      exam: ["Explain why the field is radial.", "Shunt in parallel, high resistance in series."]
    }
  ],
  flashcards: [
    { k: "Formula", c: "lorentz", q: "Magnetic force on a moving charge?", a: "F = q(v × B), qvB sin θ." },
    { k: "Fact", c: "lorentz", q: "Work done by a magnetic force?", a: "Zero." },
    { k: "Formula", c: "circle", q: "Radius of circular path?", a: "r = mv/(qB)." },
    { k: "Formula", c: "circle", q: "Period of circular motion?", a: "T = 2πm/(qB), independent of v." },
    { k: "Shape", c: "circle", q: "Path when v has a component along B?", a: "Helix." },
    { k: "Law", c: "biot", q: "Biot–Savart law?", a: "dB = (μ₀/4π) I dl sin θ/r²." },
    { k: "Formula", c: "biot", q: "Field at centre of N-turn coil?", a: "μ₀NI/(2R)." },
    { k: "Law", c: "ampere", q: "Ampere's circuital law?", a: "∮B·dl = μ₀I_enclosed." },
    { k: "Formula", c: "ampere", q: "Field of a long straight wire?", a: "μ₀I/(2πr)." },
    { k: "Formula", c: "ampere", q: "Field inside a long solenoid?", a: "μ₀nI." },
    { k: "Formula", c: "wireforce", q: "Force on a current in a field?", a: "F = IL × B, BIL sin θ." },
    { k: "Rule", c: "wireforce", q: "Rule for force direction on a wire?", a: "Fleming's left-hand rule." },
    { k: "Formula", c: "parallel", q: "Force per length between parallel wires?", a: "μ₀I₁I₂/(2πd)." },
    { k: "Rule", c: "parallel", q: "Same-direction currents…", a: "Attract." },
    { k: "Formula", c: "torque", q: "Torque on a coil?", a: "NIAB sin θ." },
    { k: "Formula", c: "torque", q: "Magnetic moment of a coil?", a: "m = NIA." },
    { k: "Formula", c: "galvo", q: "Shunt to make an ammeter?", a: "S = I_gG/(I − I_g)." },
    { k: "Formula", c: "galvo", q: "Series resistance to make a voltmeter?", a: "R = V/I_g − G." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A proton enters a field",
      text: "<p>A proton (m = 1.67 × 10⁻²⁷ kg) moves at 2 × 10⁶ m/s perpendicular to a uniform 0.5 T field.</p>",
      qs: [
        { q: "Find the force on it and the radius of its path.", m: 2, type: "Lorentz", c: "circle", hint: "qvB; mv/qB.", points: [{ p: "F = 1.6 × 10⁻¹⁹ × 2 × 10⁶ × 0.5 = 1.6 × 10⁻¹³ N", m: 1, k: ["1.6 × 10⁻¹³"] }, { p: "r = mv/(qB) ≈ 0.042 m", m: 1, k: ["0.042", "4.2 cm"] }], structure: ["F, r."], model: "<p>F = qvB = <b>1.6 × 10⁻¹³ N</b>. r = mv/(qB) = 3.34 × 10⁻²¹/8 × 10⁻²⁰ ≈ <b>0.042 m</b> (4.2 cm).</p>" },
        { q: "Does the field change the proton's speed? Why?", m: 1, type: "Reason", c: "lorentz", hint: "F ⊥ v.", points: [{ p: "No: F is perpendicular to v, so no work is done", m: 1, k: ["no", "perpendicular", "no work"] }], structure: ["One line."], model: "<p><b>No.</b> The force is always perpendicular to v, so it does <b>no work</b>; only the direction changes.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "A power cable",
      text: "<p>A long straight cable carries 10 A.</p>",
      qs: [
        { q: "Find the magnetic field 5 cm from it.", m: 2, type: "Wire", c: "ampere", hint: "μ₀I/2πr.", points: [{ p: "B = μ₀I/(2πr) = 2 × 10⁻⁷ × 10/0.05", m: 1, k: ["2 × 10⁻⁷", "μ₀i/2πr"] }, { p: "= 4 × 10⁻⁵ T", m: 1, k: ["4 × 10⁻⁵"] }], structure: ["Formula, value."], model: "<p>B = μ₀I/(2πr) = 2 × 10⁻⁷ × 10/0.05 = <b>4 × 10⁻⁵ T</b>.</p>" },
        { q: "What is the field at 10 cm?", m: 1, type: "Ratio", c: "ampere", hint: "B ∝ 1/r.", points: [{ p: "Half: 2 × 10⁻⁵ T", m: 1, k: ["2 × 10⁻⁵"] }], structure: ["One line."], model: "<p>B ∝ 1/r, so at double the distance B = <b>2 × 10⁻⁵ T</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Two parallel rails",
      text: "<p>Two long parallel wires 10 cm apart each carry 10 A in the same direction.</p>",
      qs: [
        { q: "Find the force per metre between them and say whether they attract or repel.", m: 2, type: "Parallel currents", c: "parallel", hint: "μ₀I₁I₂/2πd.", points: [{ p: "F/L = 2 × 10⁻⁷ × 100/0.1 = 2 × 10⁻⁴ N/m", m: 1, k: ["2 × 10⁻⁴"] }, { p: "Attract (same direction)", m: 1, k: ["attract"] }], structure: ["Value, nature."], model: "<p>F/L = μ₀I₁I₂/(2πd) = 2 × 10⁻⁷ × 10 × 10/0.1 = <b>2 × 10⁻⁴ N/m</b>, <b>attractive</b> since the currents are in the same direction.</p>" },
        { q: "Use this idea to define one ampere.", m: 2, type: "Definition", c: "parallel", hint: "1 m, 2 × 10⁻⁷ N/m.", points: [{ p: "Two long parallel wires 1 m apart in vacuum", m: 1, k: ["1 m apart", "vacuum"] }, { p: "Equal currents giving 2 × 10⁻⁷ N per metre: each current is 1 A", m: 1, k: ["2 × 10⁻⁷"] }], structure: ["Set-up, value."], model: "<p>One ampere is the current which, flowing in each of two <b>long parallel wires 1 m apart in vacuum</b>, produces a force of <b>2 × 10⁻⁷ N per metre</b> between them.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "A coil in a motor",
      text: "<p>A rectangular coil of 50 turns and area 0.01 m² carries 2 A in a uniform 0.2 T field.</p>",
      qs: [
        { q: "Find the magnetic moment and the maximum torque.", m: 2, type: "Torque", c: "torque", hint: "m = NIA.", points: [{ p: "m = 50 × 2 × 0.01 = 1 A m²", m: 1, k: ["1 a m²", "1 am²"] }, { p: "τ_max = mB = 0.2 N m", m: 1, k: ["0.2"] }], structure: ["m, τ."], model: "<p>m = NIA = <b>1 A m²</b>. Maximum torque when the plane is parallel to B: τ = mB = <b>0.2 N m</b>.</p>" },
        { q: "In which position is the torque zero?", m: 1, type: "Position", c: "torque", hint: "θ = 0.", points: [{ p: "When the plane of the coil is perpendicular to B (m along B)", m: 1, k: ["perpendicular", "m along b"] }], structure: ["One line."], model: "<p>When the <b>plane is perpendicular to B</b> (normal along B, θ = 0°).</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Building meters",
      text: "<p>A galvanometer has resistance 20 Ω and gives full-scale deflection at 5 mA.</p>",
      qs: [
        { q: "How will you convert it into an ammeter of range 0–1 A?", m: 3, type: "Ammeter", c: "galvo", hint: "Shunt in parallel.", points: [{ p: "Connect a small shunt S in parallel", m: 1, k: ["parallel", "shunt"] }, { p: "S = I_gG/(I − I_g) = 0.005 × 20/0.995", m: 1, k: ["0.995", "0.1"] }, { p: "S ≈ 0.1 Ω", m: 1, k: ["0.1"] }], structure: ["Method, formula, value."], model: "<p>Connect a <b>low-resistance shunt in parallel</b>. S = I<sub>g</sub>G/(I − I<sub>g</sub>) = 0.005 × 20/0.995 ≈ <b>0.1 Ω</b>.</p>" },
        { q: "How will you convert it into a voltmeter of range 0–10 V?", m: 2, type: "Voltmeter", c: "galvo", hint: "Series resistance.", points: [{ p: "Large resistance in series", m: 1, k: ["series"] }, { p: "R = 10/0.005 − 20 = 1980 Ω", m: 1, k: ["1980"] }], structure: ["Method, value."], model: "<p>Connect a <b>high resistance in series</b>: R = V/I<sub>g</sub> − G = 2000 − 20 = <b>1980 Ω</b>.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "lorentz", q: "A charge moving parallel to a magnetic field experiences:", o: ["No magnetic force", "Maximum force", "Force along B", "Force opposite to v"], a: 0, hint: "sin 0°.", why: "<b>No force</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "ampere", q: "The field inside a long solenoid is:", o: ["μ₀nI", "μ₀I/(2πr)", "μ₀I/(2R)", "Zero"], a: 0, hint: "Ampere's law.", why: "<b>μ₀nI</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "parallel", q: "Two parallel wires carrying currents in the same direction:", o: ["Attract", "Repel", "Do not interact", "Rotate"], a: 0, hint: "Like currents.", why: "<b>Attract</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "ampere", q: "Field 5 cm from a long wire carrying 10 A:", o: ["4 × 10⁻⁵ T", "2 × 10⁻⁵ T", "4 × 10⁻⁷ T", "2 × 10⁻⁴ T"], a: 0, hint: "2 × 10⁻⁷ I/r.", why: "<b>4 × 10⁻⁵ T</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "wireforce", q: "A 0.2 m wire carrying 5 A at right angles to 0.4 T feels:", o: ["0.4 N", "4 N", "0.04 N", "10 N"], a: 0, hint: "BIL.", why: "<b>0.4 N</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "circle", q: "Doubling the speed of a charge in a uniform field (v ⊥ B):", o: ["Doubles r, period unchanged", "Halves r", "Doubles the period", "Leaves r unchanged"], a: 0, hint: "r = mv/qB.", why: "<b>r doubles; T unchanged</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "galvo", q: "A galvanometer (G = 20 Ω, I_g = 5 mA) becomes a 10 V voltmeter with series resistance:", o: ["1980 Ω", "2000 Ω", "0.1 Ω", "200 Ω"], a: 0, hint: "V/I_g − G.", why: "<b>1980 Ω</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "biot", q: "The field at the centre of a 50-turn coil of radius 0.1 m carrying 2 A is about:", o: ["6.3 × 10⁻⁴ T", "1.3 × 10⁻⁵ T", "6.3 × 10⁻⁶ T", "2 × 10⁻⁴ T"], a: 0, hint: "μ₀NI/2R.", why: "2π × 10⁻⁴ ≈ <b>6.3 × 10⁻⁴ T</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "lorentz", q: "A magnetic field cannot change the kinetic energy of a charged particle.", r: "The magnetic force is always perpendicular to the velocity.", a: 0, hint: "No work.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "galvo", q: "A galvanometer uses a radial magnetic field.", r: "In a radial field the plane of the coil is always parallel to B, so deflection ∝ current.", a: 0, hint: "sin 90°.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "galvo", q: "An ammeter has a very high resistance.", r: "An ammeter is connected in series in a circuit.", a: 3, hint: "Low resistance.", why: "A is false (low resistance); R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "circle", q: "The period of a charge's circular motion in a magnetic field depends on its speed.", a: false, hint: "2πm/qB.", why: "False." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "ampere", q: "The field outside a long ideal solenoid is nearly zero.", a: true, hint: "Field lines inside.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "torque", q: "A current loop in a uniform magnetic field feels zero net force.", a: true, hint: "Forces cancel.", why: "True (but may feel a torque)." },
    { id: "q15", t: "match", d: "E", m: 4, c: "ampere", q: "Match the source with its magnetic field.", pairs: [["Long straight wire", "μ₀I/(2πr)"], ["Centre of N-turn coil", "μ₀NI/(2R)"], ["Inside long solenoid", "μ₀nI"], ["Outside long solenoid", "≈ 0"]], hint: "Standard.", why: "Standard results." },
    { id: "q16", t: "match", d: "M", m: 4, c: "torque", q: "Match the quantity with its formula.", pairs: [["Magnetic moment", "NIA"], ["Torque on coil", "NIAB sin θ"], ["Radius of path", "mv/(qB)"], ["Force on wire", "BIL sin θ"]], hint: "Standard.", why: "Standard results." },
    { id: "q17", t: "match", d: "M", m: 4, c: "galvo", q: "Match the instrument with how it is made from a galvanometer.", pairs: [["Ammeter", "Low shunt in parallel"], ["Voltmeter", "High resistance in series"], ["Ideal ammeter resistance", "Zero"], ["Ideal voltmeter resistance", "Infinite"]], hint: "Conversions.", why: "Standard." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "biot", q: "μ₀ = 4π × 10^______ T m/A.", acc: ["-7", "−7"], hint: "Permeability.", why: "<b>−7</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "parallel", q: "Two wires 0.1 m apart with 10 A each feel ______ × 10⁻⁴ N per metre.", acc: ["2"], hint: "μ₀I²/2πd.", why: "<b>2</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "torque", q: "50 turns, 0.01 m², 2 A give m = ______ A m².", acc: ["1"], hint: "NIA.", why: "<b>1</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "lorentz", q: "A proton at 2 × 10⁶ m/s ⊥ 0.5 T feels ______ × 10⁻¹³ N.", acc: ["1.6"], hint: "qvB.", why: "<b>1.6</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "wireforce", q: "Which rule gives the direction of force on a current-carrying wire in a field?", acc: ["fleming's left-hand rule", "fleming left hand rule", "left hand rule", "fleming's left hand rule"], hint: "Motor rule.", why: "<b>Fleming's left-hand rule</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "circle", q: "Name the path of a charge whose velocity has components along and across B.", acc: ["helix", "helical"], hint: "Spring shape.", why: "<b>Helix</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "circle", q: "Show that a charge moving perpendicular to a uniform field moves in a circle, and derive its radius and period.", hint: "qvB = mv²/r.", why: "", points: [{ p: "F = qvB ⊥ v acts as centripetal force", m: 1, k: ["centripetal", "perpendicular"] }, { p: "qvB = mv²/r ⇒ r = mv/(qB)", m: 1, k: ["mv/(qb)", "mv/qb"] }, { p: "T = 2πr/v = 2πm/(qB)", m: 1, k: ["2πm/(qb)", "2πm/qb"] }], model: "<p>The force qvB is always perpendicular to v, so it provides a constant <b>centripetal force</b>: qvB = mv²/r ⇒ <b>r = mv/(qB)</b>.</p><p>T = 2πr/v = <b>2πm/(qB)</b>, independent of speed.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "ampere", q: "State Ampere's circuital law and use it to find the field of a long straight wire.", hint: "Circle of radius r.", why: "", points: [{ p: "∮B·dl = μ₀I_enclosed", m: 1, k: ["μ₀i", "∮"] }, { p: "Circle of radius r: B(2πr) = μ₀I", m: 1, k: ["2πr"] }, { p: "B = μ₀I/(2πr)", m: 1, k: ["μ₀i/(2πr)", "μ₀i/2πr"] }], model: "<p><b>Ampere's law</b>: the line integral of B round a closed loop equals μ₀ times the current enclosed: ∮B·dl = μ₀I.</p><p>Take a circle of radius r around the wire; B is tangential and constant on it: B(2πr) = μ₀I ⇒ <b>B = μ₀I/(2πr)</b>.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "parallel", q: "Derive the force per unit length between two long parallel current-carrying wires and define the ampere.", hint: "Field of one, force on other.", why: "", points: [{ p: "Field of wire 1 at wire 2: B₁ = μ₀I₁/(2πd)", m: 1, k: ["μ₀i₁/(2πd)"] }, { p: "Force on length L of wire 2: F = B₁I₂L", m: 1, k: ["b₁i₂l"] }, { p: "F/L = μ₀I₁I₂/(2πd); attractive for like currents", m: 1, k: ["μ₀i₁i₂/(2πd)", "attract"] }, { p: "1 A: 2 × 10⁻⁷ N/m at 1 m apart", m: 1, k: ["2 × 10⁻⁷"] }], model: "<p>Wire 1 produces B₁ = μ₀I₁/(2πd) at wire 2. A length L of wire 2 feels F = B₁I₂L, so <b>F/L = μ₀I₁I₂/(2πd)</b>; it is attractive for currents in the same direction.</p><p><b>One ampere</b>: the current in each of two long parallel wires 1 m apart in vacuum that gives a force of 2 × 10⁻⁷ N per metre.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "galvo", q: "A galvanometer of 20 Ω gives full-scale deflection at 5 mA. Convert it into (a) an ammeter of 0–1 A and (b) a voltmeter of 0–10 V, showing the circuit in each case.", hint: "Shunt; series R.", why: "", points: [{ p: "(a) Shunt in parallel: S = I_gG/(I − I_g)", m: 1, k: ["parallel"] }, { p: "(a) S ≈ 0.1 Ω", m: 1, k: ["0.1"] }, { p: "(b) Resistance in series: R = V/I_g − G", m: 1, k: ["series"] }, { p: "(b) R = 1980 Ω", m: 1, k: ["1980"] }], model: "<p>(a) A <b>shunt in parallel</b> carries the extra current: S = I<sub>g</sub>G/(I − I<sub>g</sub>) = 0.1/0.995 ≈ <b>0.1 Ω</b>.</p><p>(b) A <b>high resistance in series</b>: R = V/I<sub>g</sub> − G = 2000 − 20 = <b>1980 Ω</b>.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "torque", q: "(a) Derive the torque on a rectangular current loop in a uniform magnetic field. (b) Explain the working of a moving coil galvanometer and why a radial field is used. (c) A 50-turn coil of area 0.01 m² carries 2 A in 0.2 T; find the maximum torque.", hint: "Couple on two sides.", why: "", points: [{ p: "(a) Forces on the two sides perpendicular to B are equal and opposite, forming a couple", m: 1, k: ["couple"] }, { p: "(a) τ = IAB sin θ; for N turns NIAB sin θ", m: 1, k: ["niab sin θ"] }, { p: "(b) Coil in radial field: τ = NIAB, balanced by spring torque kφ", m: 1, k: ["kφ", "spring"] }, { p: "(b) φ = (NAB/k)I ⇒ deflection ∝ current; radial field keeps θ = 90°", m: 1, k: ["∝ i", "radial"] }, { p: "(c) τ_max = NIAB = 50 × 2 × 0.01 × 0.2", m: 1, k: ["50 × 2 × 0.01 × 0.2"] }, { p: "(c) = 0.2 N m", m: 1, k: ["0.2"] }], model: "<p>(a) For a rectangular loop of sides a and b, the two sides of length b (perpendicular to B) feel forces IbB in opposite directions. They form a <b>couple</b> with arm a sin θ: τ = IbB × a sin θ = IAB sin θ; for N turns <b>τ = NIAB sin θ</b>.</p><p>(b) In a galvanometer the coil sits in a <b>radial field</b>, so its plane is always parallel to B and τ = NIAB. A spring gives restoring torque kφ. At equilibrium NIAB = kφ ⇒ <b>φ = (NAB/k)I</b>, so deflection is proportional to current and the scale is linear.</p><p>(c) τ<sub>max</sub> = 50 × 2 × 0.01 × 0.2 = <b>0.2 N m</b>.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "ampere", q: "An MRI machine uses a long coil carrying a large current because inside a solenoid the field is:", o: ["Strong and uniform", "Zero", "Weak and changing", "Radial"], a: 0, hint: "μ₀nI.", why: "<b>Strong, uniform</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "circle", q: "Charged particles from the Sun spiral along Earth's field lines near the poles. Their path is a:", o: ["Helix", "Straight line", "Circle in the equatorial plane", "Parabola"], a: 0, hint: "v has a component along B.", why: "<b>Helix</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "wireforce", passage: "A loudspeaker coil sits in a magnet's field and carries a changing current.", q: "The coil moves because of:", o: ["Force on a current-carrying conductor in a field", "Gravity", "Electrostatic attraction", "Heating"], a: 0, hint: "BIL.", why: "<b>BIL force</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "wireforce", passage: "The coil's wire is 0.2 m long in a 0.4 T field and carries 5 A at right angles.", q: "Force on the coil:", o: ["0.4 N", "1 N", "0.04 N", "2 N"], a: 0, hint: "BIL.", why: "<b>0.4 N</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "wireforce", passage: "The current in the loudspeaker coil reverses direction.", q: "The force:", o: ["Reverses direction", "Stays the same", "Becomes zero", "Doubles"], a: 0, hint: "F ∝ I.", why: "<b>Reverses</b>, so the cone vibrates." }
  ],
  find: {
    mcq: [
      { s: "q(v × B).", o: ["Lorentz force", "Ampere's law", "Biot–Savart", "Torque"], a: 0, c: "lorentz", d: "E", why: "<b>Lorentz</b>." },
      { s: "Speed stays the same while direction changes.", o: ["Magnetic force does no work", "Electric force", "Torque", "Ampere"], a: 0, c: "lorentz", d: "M", why: "<b>No work</b>." },
      { s: "r = mv/(qB).", o: ["Circular motion in a field", "Wire field", "Solenoid", "Galvanometer"], a: 0, c: "circle", d: "E", why: "<b>Circle</b>." },
      { s: "Period independent of speed.", o: ["Circular motion in a field", "Ampere", "Torque", "Shunt"], a: 0, c: "circle", d: "C", why: "<b>T = 2πm/qB</b>." },
      { s: "dB = (μ₀/4π) I dl sin θ/r².", o: ["Biot–Savart law", "Ampere's law", "Lorentz", "Torque"], a: 0, c: "biot", d: "E", why: "<b>Biot–Savart</b>." },
      { s: "μ₀NI/(2R) at the centre.", o: ["Circular coil field", "Solenoid", "Wire", "Torque"], a: 0, c: "biot", d: "M", why: "<b>Loop</b>." },
      { s: "∮B·dl = μ₀I.", o: ["Ampere's circuital law", "Biot–Savart", "Lorentz", "Torque"], a: 0, c: "ampere", d: "E", why: "<b>Ampere</b>." },
      { s: "Uniform strong field inside, nearly zero outside.", o: ["Solenoid", "Straight wire", "Loop centre", "Galvanometer"], a: 0, c: "ampere", d: "M", why: "<b>Solenoid</b>." },
      { s: "BIL sin θ.", o: ["Force on a conductor", "Torque", "Lorentz on charge", "Parallel wires"], a: 0, c: "wireforce", d: "E", why: "<b>Force on wire</b>." },
      { s: "Loudspeaker cone pushed by its coil.", o: ["Force on a current in a field", "Ampere", "Biot–Savart", "Helix"], a: 0, c: "wireforce", d: "M", why: "<b>BIL</b>." },
      { s: "μ₀I₁I₂/(2πd).", o: ["Force between parallel currents", "Torque", "Solenoid", "Loop"], a: 0, c: "parallel", d: "E", why: "<b>Parallel wires</b>." },
      { s: "Basis for defining one ampere.", o: ["Force between parallel currents", "Torque", "Galvanometer", "Lorentz"], a: 0, c: "parallel", d: "C", why: "<b>Parallel wires</b>." },
      { s: "NIAB sin θ.", o: ["Torque on a loop", "Force on wire", "Solenoid", "Wire field"], a: 0, c: "torque", d: "E", why: "<b>Torque</b>." },
      { s: "m = NIA.", o: ["Magnetic moment of a coil", "Mobility", "Field of wire", "Shunt"], a: 0, c: "torque", d: "M", why: "<b>Magnetic moment</b>." },
      { s: "Radial field gives a linear scale.", o: ["Moving coil galvanometer", "Solenoid", "Parallel wires", "Helix"], a: 0, c: "galvo", d: "M", why: "<b>Galvanometer</b>." },
      { s: "0.1 Ω connected in parallel.", o: ["Conversion to an ammeter", "Voltmeter", "Solenoid", "Lorentz"], a: 0, c: "galvo", d: "C", why: "<b>Ammeter</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["qvB sin θ.", "Lorentz force on a moving charge", "lorentz"], ["mv/(qB).", "Circular motion in a magnetic field", "circle"], ["μ₀NI/(2R).", "Biot–Savart law and the circular loop", "biot"], ["μ₀nI.", "Ampere's circuital law (wire, solenoid)", "ampere"], ["Like currents attract.", "Force between parallel currents", "parallel"], ["Shunt in parallel.", "Moving coil galvanometer and conversions", "galvo"]] }
    ],
    wrong: [
      { stmts: ["Magnetic force does no work.", "r = mv/(qB).", "The period depends on speed.", "F = 0 if v ∥ B."], a: 2, c: "circle", why: "T = 2πm/qB, <b>independent</b> of speed." },
      { stmts: ["Wire: μ₀I/(2πr).", "Solenoid: μ₀nI.", "Like currents repel.", "Loop centre: μ₀NI/(2R)."], a: 2, c: "parallel", why: "Like currents <b>attract</b>." },
      { stmts: ["Ammeter: shunt in parallel.", "Voltmeter: high R in series.", "A voltmeter has very low resistance.", "τ = NIAB sin θ."], a: 2, c: "galvo", why: "A voltmeter has <b>high</b> resistance." }
    ],
    para: [
      { target: "Moving coil galvanometer and conversions", c: "galvo", sents: ["A lab galvanometer could only read 5 mA.", "The teacher fitted a tiny resistor across it so that it could read up to 1 A.", "The meter had a glass face.", "Class ended at noon."], a: 1, why: "<b>Ammeter conversion</b>." },
      { target: "Circular motion in a magnetic field", c: "circle", sents: ["A beam of protons entered a region of uniform field at right angles.", "The protons curved into circles of radius mv/(qB).", "The lab was underground.", "The walls were grey."], a: 1, why: "<b>Circular path</b>." },
      { target: "Force between parallel currents", c: "parallel", sents: ["Two long busbars in a substation carried large currents in the same direction.", "Engineers fixed them firmly because the bars pull towards each other.", "The substation was fenced.", "It was raining."], a: 1, why: "<b>Like currents attract</b>." }
    ],
    explain: [
      { s: "A magnetic field cannot speed up a charge.", o: ["F ⊥ v, so no work is done", "B is zero", "Charge is neutral", "Ampere's law"], a: 0, c: "lorentz", why: "<b>No work</b>." },
      { s: "The galvanometer scale is evenly spaced.", o: ["Radial field makes deflection ∝ current", "Spring is weak", "Coil is light", "Field is zero"], a: 0, c: "galvo", why: "<b>Radial field</b>." },
      { s: "The field halves at twice the distance from a wire.", o: ["B ∝ 1/r", "B ∝ 1/r²", "B ∝ r", "B is uniform"], a: 0, c: "ampere", why: "<b>μ₀I/(2πr)</b>." },
      { s: "Busbars with opposite currents push apart.", o: ["Opposite currents repel", "Like currents repel", "Lorentz force is zero", "Torque"], a: 0, c: "parallel", why: "<b>Opposite currents repel</b>." }
    ]
  }
});
