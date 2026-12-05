/* Printable packs · Class XII Physics · Ch 6 Electromagnetic Induction. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "6", subject: "Physics", title: "Electromagnetic Induction",
...PR.num,
passMeta: "Free printable CBSE Class XII Physics Chapter 6 Electromagnetic Induction pack for weak students: magnetic flux, Faraday's and Lenz's laws, motional emf, self and mutual inductance, energy in an inductor, with solved numericals and practice.",
topMeta: "Free printable CBSE Class XII Physics Electromagnetic Induction pack for full marks: motional emf with force and power, rotating rod, self-inductance of a solenoid, mutual inductance of coaxial solenoids, traps and HOTS questions with answer key.",
passCard: "For students who find Physics hard: about 4 pages. Faraday, Lenz, motional emf and inductance formulas as tables, solved numericals (incl. a 5-mark derivation), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: motional emf with force and power, rotating rod, inductance derivations, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.physPass,
  pages: 4,
  lead: "This chapter carries about <b>4–6 marks</b>. Learn <b>Faraday's law</b>, <b>Lenz's law</b>, <b>e = Blv</b> and the inductance formulas for a <b>solenoid</b>.",
  topics: [
    { h: "Flux and Faraday's law", html: T(["Item", "Formula"], [
        ["Magnetic flux", "φ = BA cos θ, unit weber (Wb)"],
        ["Faraday's law", "e = −N dφ/dt"],
        ["Average emf", "e = −N Δφ/Δt"],
        ["Induced current", "I = e/R"]
      ]) },
    { h: "Lenz's law", html: T(["Idea", "Meaning"], [
        ["Statement", "Induced current opposes the change in flux that causes it"],
        ["Why", "Conservation of energy"],
        ["Magnet pushed into coil", "Near face of coil becomes like pole (repels)"]
      ]) },
    { h: "Motional emf", html: T(["Case", "emf"], [
        ["Rod of length l moving at v ⊥ B", "e = Blv"],
        ["Force to keep it moving", "F = BIl = B²l²v/R"],
        ["Power", "P = Fv = e²/R"],
        ["Rod rotating about one end", "e = ½Bωl²"]
      ]) },
    { h: "Inductance", html: T(["Item", "Formula"], [
        ["Self-induced emf", "e = −L dI/dt"],
        ["Long solenoid", "L = µ₀N²A/l = µ₀n²Al"],
        ["Mutual emf", "e₂ = −M dI₁/dt"],
        ["Coaxial solenoids", "M = µ₀n₁n₂πr₁²l"],
        ["Energy in inductor", "U = ½LI²"]
      ]) }
  ],
  facts: [
    "An emf is induced only when the <b>flux changes</b>, not when it is merely large.",
    "Inductance acts like <b>inertia</b> for current: it opposes change.",
    "1 henry = 1 V s A⁻¹; 1 weber = 1 T m².",
    "M depends on geometry and the medium (core), not on current.",
    "The direction of motional emf comes from <b>Fleming's right-hand rule</b>."
  ],
  solved: [
    { t: "Solved 1 · Lenz's law", m: 1, c: "Lenz's law gives the direction of induced current.",
      q: "Which conservation law does it follow from?",
      a: ["<b>Conservation of energy</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Motional emf", m: 2, c: "A rod 0.5 m long moves at 4 m/s perpendicular to B = 0.2 T.",
      q: "Find the emf.",
      a: ["e = Blv = 0.2 × 0.5 × 4 = <b>0.4 V</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Faraday", m: 3, c: "A 200-turn coil of resistance 4 Ω. Flux per turn falls from 5 × 10⁻³ Wb to 10⁻³ Wb in 0.1 s.",
      q: "Find the emf and current.",
      a: ["e = NΔφ/Δt = 200 × 4 × 10⁻³/0.1. <span class=\"mk\">(1)</span>", "<b>e = 8 V</b>. <span class=\"mk\">(1)</span>", "I = 8/4 = <b>2 A</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Self-inductance (5 marks)", m: 5, c: "A long solenoid of length l, area A and N turns.",
      q: "Derive its self-inductance. Find L and the energy at 2 A for N = 500, l = 0.5 m, A = 2 × 10⁻³ m².",
      a: ["B = µ₀nI = µ₀NI/l. <span class=\"mk\">(1)</span>",
        "Total flux linkage Nφ = N × BA = µ₀N²AI/l. <span class=\"mk\">(1)</span>",
        "L = Nφ/I = <b>µ₀N²A/l</b>. <span class=\"mk\">(1)</span>",
        "L = 4π × 10⁻⁷ × 250 000 × 2 × 10⁻³/0.5 ≈ <b>1.26 × 10⁻³ H</b>; U = ½LI² ≈ <b>2.5 × 10⁻³ J</b>. <span class=\"mk\">(2)</span>"] }
  ],
  mcq: [
    "SI unit of magnetic flux: (a) tesla (b) weber (c) henry (d) gauss",
    "SI unit of inductance: (a) henry (b) ohm (c) farad (d) weber",
    "An emf is induced in a coil when: (a) flux is large (b) flux changes (c) flux is zero (d) current is steady",
    "Energy stored in an inductor: (a) LI (b) ½LI² (c) L²I (d) ½L²I"
  ],
  practice: [
    { t: "P1 · Faraday", m: 1, c: "State Faraday's law of electromagnetic induction.", n: 2 },
    { t: "P2 · Self-induced emf", m: 2, c: "Current in a 0.5 H inductor falls from 4 A to 0 in 0.1 s. Find the emf.", n: 2 },
    { t: "P3 · Energy", m: 2, c: "Find the energy stored in a 2 H inductor carrying 3 A.", n: 2 },
    { t: "P4 · Mutual", m: 2, c: "Two coils have M = 1.5 H. Current in one changes at 4 A/s. Find the emf in the other.", n: 2 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "A rod slides on rails of a closed circuit of resistance R in a field B. Derive the emf, current, force needed and power. Find all four for l = 0.2 m, v = 5 m/s, B = 0.5 T, R = 2 Ω.", n: 9 }
  ],
  key: [
    "<b>P1</b> The induced emf equals the rate of change of magnetic flux linked with the circuit.",
    "<b>P2</b> e = L ΔI/Δt = 0.5 × 40 = <b>20 V</b>.",
    "<b>P3</b> U = ½ × 2 × 9 = <b>9 J</b>.",
    "<b>P4</b> e = M dI/dt = <b>6 V</b>.",
    "<b>P5</b> e = Blv = <b>0.5 V</b>; I = <b>0.25 A</b>; F = BIl = <b>0.025 N</b>; P = Fv = I²R = <b>0.125 W</b>.",
    "<b>MCQs</b> 1 (b) · 2 (a) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.physTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 4–6 marks: motional emf, Lenz's law reasoning, and inductance derivations.",
  weights: [
    ["Motional emf, force and power", "★★★", "Forgetting the force needed to keep v constant"],
    ["Lenz's law reasoning", "★★★", "Giving the direction without the reason"],
    ["Self/mutual inductance of solenoids", "★★★", "Using N instead of n = N/l"],
    ["Faraday numericals", "★★", "Forgetting N turns"],
    ["Energy in inductor", "★★", "Writing LI² without ½"]
  ],
  defs: [
    "<b>Magnetic flux:</b> φ = B·A, the number of field lines through an area.",
    "<b>Lenz's law:</b> the induced current flows so as to oppose the change in flux producing it.",
    "<b>Self-inductance:</b> flux linkage per unit current in the same coil, L = Nφ/I.",
    "<b>Mutual inductance:</b> flux linkage in one coil per unit current in the other.",
    "<b>One henry:</b> the inductance in which a current change of 1 A/s induces 1 V."
  ],
  traps: [
    ["A large steady flux induces a large emf.", "<b>False.</b> Only a changing flux induces emf."],
    ["Lenz's law follows from conservation of energy.", "<b>True.</b>"],
    ["A magnet dropped through a copper ring falls with acceleration g.", "<b>False.</b> Less than g."],
    ["L of a solenoid depends on the current.", "<b>False.</b> Only geometry and core."],
    ["Inserting an iron core increases L.", "<b>True.</b>"],
    ["e = Blv needs v ⊥ B and l ⊥ v.", "<b>True.</b>"],
    ["M₁₂ = M₂₁.", "<b>True.</b>"],
    ["The weber is the unit of magnetic field.", "<b>False.</b> Of flux."]
  ],
  extra: [
    { h: "Lenz's law answers for full marks", html: '<p>Say three things: (1) the <b>change</b> in flux (increasing/decreasing, which direction), (2) the induced current must <b>oppose</b> it, (3) the resulting <b>direction</b> (clockwise/anticlockwise as seen from a stated side) or pole formed.</p>' }
  ],
  bad: "The induced current is anticlockwise.",
  good: "The magnet's N pole approaches, so flux into the coil <b>increases</b>. By Lenz's law the induced current <b>opposes</b> this, so the near face becomes an N pole: the current is <b>anticlockwise as seen from the magnet</b>.",
  keywords: "magnetic flux · weber · Faraday's law · Lenz's law · conservation of energy · motional emf · Fleming's right-hand rule · self-inductance · mutual inductance · henry · flux linkage · energy stored · back emf.",
  hots: [
    { t: "H1 · Falling magnet", m: 2, c: "A magnet falls through a vertical copper ring.",
      q: "Is its acceleration more or less than g? Why?",
      a: ["<b>Less than g</b>: currents induced in the ring oppose its motion both when approaching and leaving (Lenz's law). <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Rotating rod", m: 3, c: "A 1 m rod rotates at 20 rad/s about one end, perpendicular to B = 0.5 T.",
      q: "Find the emf between its ends.",
      a: ["e = ½Bωl² (each element dr has emf Bωr dr). <span class=\"mk\">(2)</span>", "e = ½ × 0.5 × 20 × 1 = <b>5 V</b>. <span class=\"mk\">(1)</span>"] },
    { t: "H3 · Flux", m: 2, c: "A square loop of side 10 cm is in B = 0.5 T; its normal makes 60° with B.",
      q: "Find the flux.",
      a: ["φ = BA cos θ = 0.5 × 0.01 × 0.5 = <b>2.5 × 10⁻³ Wb</b>. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Derive the mutual inductance of two long coaxial solenoids of length l (inner radius r₁, turns per metre n₁ outer and n₂ inner). Find M for n₁ = 1000, n₂ = 2000, r₁ = 1 cm, l = 0.5 m.", n: 8 },
    { t: "T2 · Coil", m: 2, c: "A 50-turn coil of area 0.01 m² is in a field that rises from 0 to 0.4 T in 0.2 s. Find the emf.", n: 2 },
    { t: "T3 · MCQ", m: 1, c: "Self-induced emf in a coil is: (a) L dI/dt, opposing the change (b) LI (c) ½LI² (d) zero for AC" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: A magnet falling through a copper ring has acceleration less than g. R: The induced current in the ring opposes the magnet's motion. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Energy", m: 2, c: "An inductor stores 0.25 J at 0.5 A. Find L.", n: 2 }
  ],
  key: [
    "<b>T1</b> B₁ = µ₀n₁I₁; flux in inner = n₂l × B₁πr₁² ⇒ M = µ₀n₁n₂πr₁²l ≈ <b>3.9 × 10⁻⁴ H</b>.",
    "<b>T2</b> e = NAΔB/Δt = 50 × 0.01 × 2 = <b>1 V</b>.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> L = 2U/I² = 0.5/0.25 = <b>2 H</b>."
  ]
}
});
