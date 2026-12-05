/* Printable packs · Class XII Physics · Ch 4 Moving Charges and Magnetism. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "4", subject: "Physics", title: "Moving Charges and Magnetism",
...PR.num,
passMeta: "Free printable CBSE Class XII Physics Chapter 4 Moving Charges and Magnetism pack for weak students: Lorentz force, motion in a magnetic field, Biot–Savart law, Ampere's law, solenoid, force between wires, torque on a loop and galvanometer conversion.",
topMeta: "Free printable CBSE Class XII Physics Moving Charges and Magnetism pack for full marks: Biot–Savart and Ampere's law derivations, torque on a loop, galvanometer to ammeter and voltmeter, velocity selector, traps and HOTS questions with answer key.",
passCard: "For students who find Physics hard: about 4 pages. Force, field and torque formulas as tables, solved numericals (incl. a 5-mark derivation), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: Biot–Savart and Ampere derivations, torque on a loop, meter conversions, velocity selector, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.physPass,
  pages: 4,
  lead: "This chapter carries about <b>6 marks</b>. Learn the <b>Lorentz force</b>, field of a <b>loop, wire and solenoid</b>, <b>torque on a loop</b> and how a <b>galvanometer</b> becomes an ammeter or voltmeter.",
  topics: [
    { h: "Force on charges and wires", html: T(["Item", "Formula"], [
        ["Lorentz force", "F = q(E + v × B); magnetic part qvB sin θ"],
        ["Circular motion (v ⊥ B)", "r = mv/qB, T = 2πm/qB"],
        ["Force on a wire", "F = I l × B = BIl sin θ"],
        ["Parallel wires (per metre)", "F = µ₀I₁I₂/2πd; same direction attract"]
      ]) },
    { h: "Magnetic field of currents", html: T(["Source", "B"], [
        ["Biot–Savart", "dB = (µ₀/4π) I dl sin θ/r²"],
        ["Centre of circular loop (N turns)", "µ₀NI/2R"],
        ["Axis of loop", "µ₀IR²/2(R² + x²)^(3/2)"],
        ["Long straight wire", "µ₀I/2πr"],
        ["Long solenoid (inside)", "µ₀nI (n = turns per metre)"]
      ]) },
    { h: "Torque and dipole", html: T(["Item", "Formula"], [
        ["Magnetic moment of loop", "m = NIA"],
        ["Torque on loop", "τ = NIAB sin θ = m × B"],
        ["Moving coil galvanometer", "NIAB = kφ (radial field)"]
      ]) },
    { h: "Galvanometer conversion", html: T(["Into", "Connect", "Value"], [
        ["Ammeter (range I)", "Low shunt S in parallel", "S = I_gG/(I − I_g)"],
        ["Voltmeter (range V)", "High R in series", "R = V/I_g − G"]
      ]) }
  ],
  facts: [
    "Magnetic force is perpendicular to v, so it does <b>no work</b>; speed stays constant.",
    "Charge moving <b>parallel</b> to B feels no force.",
    "Field lines around a straight wire are <b>circles</b> (right-hand thumb rule).",
    "µ₀ = 4π × 10⁻⁷ T m A⁻¹; 1 tesla = 1 N A⁻¹ m⁻¹.",
    "An ideal ammeter has zero resistance; an ideal voltmeter has infinite resistance."
  ],
  solved: [
    { t: "Solved 1 · Force", m: 1, c: "A charge moves parallel to a magnetic field.",
      q: "What force acts on it?",
      a: ["F = qvB sin 0° = <b>zero</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Radius", m: 2, c: "A proton moves at 2 × 10⁶ m/s perpendicular to B = 0.1 T (m = 1.67 × 10⁻²⁷ kg).",
      q: "Find the radius of its path.",
      a: ["r = mv/qB = 1.67 × 10⁻²⁷ × 2 × 10⁶/(1.6 × 10⁻¹⁹ × 0.1). <span class=\"mk\">(1)</span>", "<b>r ≈ 0.21 m</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Ammeter", m: 3, c: "A galvanometer of resistance 50 Ω gives full-scale deflection at 2 mA.",
      q: "How will you convert it into an ammeter of range 0–2 A?",
      a: ["Connect a low resistance S (shunt) in <b>parallel</b>. <span class=\"mk\">(1)</span>",
        "S = I_gG/(I − I_g) = 0.002 × 50/1.998. <span class=\"mk\">(1)</span>",
        "<b>S ≈ 0.05 Ω</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Circular loop (5 marks)", m: 5, c: "A circular loop of radius R carries current I.",
      q: "Use the Biot–Savart law to find B on its axis at distance x. Find B at the centre of a 100-turn coil of radius 10 cm carrying 1 A.",
      a: ["dB = (µ₀/4π) I dl/(R² + x²) (dl ⊥ r). Draw the loop with dB components. <span class=\"mk\">(1)</span>",
        "Perpendicular components cancel in pairs; axial components add: dB cos φ, cos φ = R/√(R² + x²). <span class=\"mk\">(1)</span>",
        "B = (µ₀/4π) IR × 2πR/(R² + x²)^(3/2) = <b>µ₀IR²/2(R² + x²)^(3/2)</b>. <span class=\"mk\">(1)</span>",
        "At centre (x = 0, N turns): B = µ₀NI/2R = 4π × 10⁻⁷ × 100 × 1/0.2 ≈ <b>6.28 × 10⁻⁴ T</b>. <span class=\"mk\">(2)</span>"] }
  ],
  mcq: [
    "SI unit of magnetic field: (a) weber (b) tesla (c) henry (d) gauss",
    "Field inside a long solenoid is: (a) zero (b) uniform (c) maximum at ends (d) radial",
    "Two parallel wires with currents in the same direction: (a) repel (b) attract (c) no force (d) rotate",
    "Work done by the magnetic force on a moving charge: (a) qvB (b) zero (c) maximum (d) negative"
  ],
  practice: [
    { t: "P1 · Straight wire", m: 2, c: "Find B at 4 cm from a long straight wire carrying 2 A.", n: 2 },
    { t: "P2 · Solenoid", m: 2, c: "A solenoid 0.5 m long has 500 turns and carries 2 A. Find B inside.", n: 2 },
    { t: "P3 · Two wires", m: 2, c: "Two long parallel wires 10 cm apart carry 10 A each in the same direction. Find the force per metre and its nature.", n: 2 },
    { t: "P4 · Voltmeter", m: 2, c: "A galvanometer (G = 20 Ω) gives full-scale deflection at 1 mA. Convert it into a voltmeter of range 0–10 V.", n: 3 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Derive the torque on a rectangular current loop in a uniform field. Find τ for N = 50, A = 0.02 m², I = 2 A, B = 0.5 T, θ = 30°.", n: 8 }
  ],
  key: [
    "<b>P1</b> B = µ₀I/2πr = 2 × 10⁻⁷ × 2/0.04 = <b>10⁻⁵ T</b>.",
    "<b>P2</b> n = 1000 m⁻¹; B = µ₀nI ≈ <b>2.5 × 10⁻³ T</b>.",
    "<b>P3</b> F/l = 2 × 10⁻⁷ × 100/0.1 = <b>2 × 10⁻⁴ N/m</b>, attractive.",
    "<b>P4</b> R = V/I_g − G = 10 000 − 20 = <b>9980 Ω in series</b>.",
    "<b>P5</b> Forces on the two sides form a couple: τ = BIl × b sin θ = NIAB sin θ. τ = 50 × 2 × 0.02 × 0.5 × 0.5 = <b>0.5 N m</b>.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.physTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 6 marks: a Biot–Savart or Ampere derivation, torque on a loop, and meter conversions.",
  weights: [
    ["Biot–Savart: loop on axis/centre", "★★★", "Not showing the cancellation of components"],
    ["Ampere's law: wire, solenoid", "★★★", "Wrong choice of Amperian loop"],
    ["Torque on loop, galvanometer", "★★★", "Using cos θ instead of sin θ"],
    ["Ammeter/voltmeter conversion", "★★", "Shunt in series"],
    ["Charge in a magnetic field", "★★", "Saying the force changes speed"]
  ],
  defs: [
    "<b>Lorentz force:</b> F = q(E + v × B), the total force on a charge in electric and magnetic fields.",
    "<b>Biot–Savart law:</b> dB = (µ₀/4π) I dl × r̂/r².",
    "<b>Ampere's circuital law:</b> ∮B·dl = µ₀ I_enclosed.",
    "<b>One ampere:</b> the current in two parallel wires 1 m apart that gives a force of 2 × 10⁻⁷ N per metre.",
    "<b>Current sensitivity:</b> deflection per unit current, φ/I = NAB/k."
  ],
  traps: [
    ["Magnetic force can increase a charge's speed.", "<b>False.</b> It does no work."],
    ["Time period of circular motion depends on speed.", "<b>False.</b> T = 2πm/qB."],
    ["Field outside an ideal solenoid is nearly zero.", "<b>True.</b>"],
    ["Antiparallel currents attract.", "<b>False.</b> They repel."],
    ["A shunt is a low resistance in parallel.", "<b>True.</b>"],
    ["Torque on a loop is maximum when its plane is perpendicular to B.", "<b>False.</b> Maximum when the plane is parallel to B (m ⊥ B)."],
    ["Field at the centre of a loop is µ₀I/2R.", "<b>True.</b>"],
    ["An electron and a proton with equal speeds in the same B have equal radii.", "<b>False.</b> r ∝ m."]
  ],
  extra: [
    { h: "Velocity selector", html: '<p>With E ⊥ B ⊥ v, the electric and magnetic forces cancel when qE = qvB, so only particles with <b>v = E/B</b> pass undeflected, whatever their charge or mass.</p>' }
  ],
  bad: "B inside solenoid = µ₀NI.",
  good: "Use n = turns <b>per unit length</b>: <b>B = µ₀nI</b>, where n = N/L. (Amperian rectangle: only the inside side contributes, B·L = µ₀nLI.)",
  keywords: "Lorentz force · right-hand rule · cyclotron frequency · Biot–Savart law · Ampere's circuital law · Amperian loop · solenoid · toroid · magnetic moment · torque · moving coil galvanometer · radial field · shunt · ammeter · voltmeter.",
  hots: [
    { t: "H1 · Equal kinetic energy", m: 3, c: "An electron and a proton with equal kinetic energy enter the same B at right angles.",
      q: "Which has the larger radius?",
      a: ["r = mv/qB = √(2mK)/qB. <span class=\"mk\">(1)</span>", "Same K and q ⇒ r ∝ √m ⇒ <b>proton's radius is larger</b> (about 43 times). <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Velocity selector", m: 2, c: "E = 3 × 10⁴ V/m and B = 0.02 T are crossed.",
      q: "What speed passes undeflected?",
      a: ["v = E/B = <b>1.5 × 10⁶ m/s</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Toroid", m: 2, c: "A toroid has N turns and mean radius r, carrying current I.",
      q: "Find B inside and outside.",
      a: ["Inside: B × 2πr = µ₀NI ⇒ <b>µ₀NI/2πr</b>; outside: <b>zero</b>. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "State Ampere's circuital law. Use it to derive B due to a long straight wire and inside a long solenoid. Find B for a solenoid of 1000 turns per metre carrying 3 A.", n: 9 },
    { t: "T2 · Force", m: 2, c: "A proton moves at 4 × 10⁵ m/s at right angles to B = 0.5 T. Find the force on it.", n: 2 },
    { t: "T3 · MCQ", m: 1, c: "The time period of a charged particle moving in a uniform B depends on: (a) speed (b) radius (c) q/m (d) kinetic energy" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: The magnetic force on a moving charge does no work. R: The force is always perpendicular to the velocity. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Coil", m: 2, c: "A 50-turn coil of radius 5 cm carries 0.5 A. Find B at its centre.", n: 2 }
  ],
  key: [
    "<b>T1</b> ∮B·dl = µ₀I. Wire: B·2πr = µ₀I ⇒ µ₀I/2πr. Solenoid: BL = µ₀nLI ⇒ µ₀nI = 4π × 10⁻⁷ × 1000 × 3 ≈ <b>3.8 × 10⁻³ T</b>.",
    "<b>T2</b> F = qvB = <b>3.2 × 10⁻¹⁴ N</b>.",
    "<b>T3</b> (c).",
    "<b>T4</b> (a).",
    "<b>T5</b> B = µ₀NI/2R ≈ <b>3.1 × 10⁻⁴ T</b>."
  ]
}
});
