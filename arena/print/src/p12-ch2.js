/* Printable packs · Class XII Physics · Ch 2 Electrostatic Potential and Capacitance. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "2", subject: "Physics", title: "Electrostatic Potential and Capacitance",
...PR.num,
passMeta: "Free printable CBSE Class XII Physics Chapter 2 Electrostatic Potential and Capacitance pack for weak students: potential, equipotential surfaces, capacitors in series and parallel, dielectrics and energy stored, with solved numericals and practice.",
topMeta: "Free printable CBSE Class XII Physics Potential and Capacitance pack for full marks: capacitor with dielectric slab, energy and charge sharing, zero-potential points, battery connected vs disconnected, traps and HOTS questions with answer key.",
passCard: "For students who find Physics hard: about 4 pages. Potential, capacitor and energy formulas as tables, solved numericals (incl. a 5-mark derivation), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: dielectric slab derivation, charge sharing, zero-potential points, battery on/off cases, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.physPass,
  pages: 4,
  lead: "This chapter carries about <b>5 marks</b>. Learn the <b>potential formulas</b>, <b>C = ε₀A/d</b> with dielectric, <b>series/parallel</b> rules and <b>energy ½CV²</b>.",
  topics: [
    { h: "Potential", html: T(["Item", "Formula"], [
        ["Point charge", "V = kq/r (scalar, add with signs)"],
        ["Dipole", "V = kp cos θ/r²; zero on equatorial line"],
        ["Work done", "W = q(V_B − V_A)"],
        ["Field and potential", "E = −dV/dr (E points to lower V)"],
        ["Potential energy of two charges", "U = kq₁q₂/r"]
      ]) },
    { h: "Equipotential surfaces", html: T(["Property", "Reason"], [
        ["No work moving charge on it", "ΔV = 0"],
        ["E is perpendicular to it", "Else work would be done"],
        ["Point charge: concentric spheres", "V depends on r only"],
        ["Two surfaces never cross", "V would have two values"]
      ]) },
    { h: "Capacitors", html: T(["Item", "Formula"], [
        ["Parallel plate", "C = ε₀A/d"],
        ["Full dielectric", "C = Kε₀A/d"],
        ["Slab of thickness t", "C = ε₀A/(d − t + t/K)"],
        ["Series", "1/C = 1/C₁ + 1/C₂ + … (same Q)"],
        ["Parallel", "C = C₁ + C₂ + … (same V)"]
      ]) },
    { h: "Energy stored", html: T(["Item", "Formula"], [
        ["Energy", "U = ½CV² = Q²/2C = ½QV"],
        ["Energy density", "u = ½ε₀E²"]
      ]) }
  ],
  facts: [
    "1 farad = 1 coulomb per volt; practical units µF and pF.",
    "Inside a conductor, potential is <b>constant</b> (same as surface).",
    "Battery <b>connected</b>: V constant. Battery <b>removed</b>: Q constant.",
    "A dielectric <b>increases C</b> by the factor K.",
    "In series, the <b>smallest</b> capacitor gets the largest voltage."
  ],
  solved: [
    { t: "Solved 1 · Equipotential", m: 1, c: "A charge is moved along an equipotential surface.",
      q: "How much work is done?",
      a: ["W = qΔV = <b>zero</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Potential", m: 2, c: "A point charge of 4 nC.",
      q: "Find the potential 9 cm away.",
      a: ["V = kq/r = 9 × 10⁹ × 4 × 10⁻⁹/0.09. <span class=\"mk\">(1)</span>", "<b>V = 400 V</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Combination", m: 3, c: "Capacitors 2 µF, 3 µF and 6 µF.",
      q: "Find the equivalent in series and in parallel. In series across 10 V, find the charge on each.",
      a: ["Series: 1/C = 1/2 + 1/3 + 1/6 = 1 ⇒ <b>1 µF</b>. <span class=\"mk\">(1)</span>",
        "Parallel: <b>11 µF</b>. <span class=\"mk\">(1)</span>",
        "Series charge Q = CV = 1 µF × 10 V = <b>10 µC on each</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Capacitor with dielectric (5 marks)", m: 5, c: "A parallel plate capacitor has plate area A and separation d.",
      q: "Derive C, and C with a dielectric K filling the gap. Find C and the energy at 100 V for A = 0.02 m², d = 2 mm, K = 5.",
      a: ["Field between plates E = σ/ε₀ = Q/Aε₀; V = Ed = Qd/Aε₀. <span class=\"mk\">(1)</span>",
        "C = Q/V = <b>ε₀A/d</b>. With dielectric, field becomes E/K, so V becomes V/K ⇒ <b>C = Kε₀A/d</b>. <span class=\"mk\">(2)</span>",
        "C₀ = 8.85 × 10⁻¹² × 0.02/0.002 = 88.5 pF; C = 5 × 88.5 = <b>442.5 pF</b>. <span class=\"mk\">(1)</span>",
        "U = ½CV² = ½ × 442.5 × 10⁻¹² × 10⁴ ≈ <b>2.2 × 10⁻⁶ J</b>. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "SI unit of capacitance: (a) volt (b) farad (c) coulomb (d) henry",
    "E at a point is ___ to the equipotential surface: (a) parallel (b) perpendicular (c) at 45° (d) zero",
    "Two capacitors in parallel: (a) 1/C = 1/C₁ + 1/C₂ (b) C = C₁ + C₂ (c) C = C₁C₂ (d) C = C₁ − C₂",
    "Dielectric inserted with battery connected: charge (a) decreases (b) increases (c) stays same (d) becomes zero"
  ],
  practice: [
    { t: "P1 · Dipole", m: 1, c: "What is the potential at a point on the equatorial line of a dipole?", n: 1 },
    { t: "P2 · Work", m: 2, c: "Find the work done in moving 2 µC from a point at 50 V to a point at 150 V.", n: 2 },
    { t: "P3 · Energy", m: 2, c: "Find the energy stored in a 4 µF capacitor charged to 200 V.", n: 2 },
    { t: "P4 · Combination", m: 2, c: "Two 4 µF capacitors are in series, and this pair is in parallel with a 2 µF capacitor. Find the equivalent capacitance.", n: 2 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Derive the energy stored in a charged capacitor. Find the energy in a 12 pF capacitor charged to 50 V.", n: 8 }
  ],
  key: [
    "<b>P1</b> <b>Zero</b>.",
    "<b>P2</b> W = q(V_B − V_A) = 2 × 10⁻⁶ × 100 = <b>2 × 10⁻⁴ J</b>.",
    "<b>P3</b> U = ½ × 4 × 10⁻⁶ × 4 × 10⁴ = <b>0.08 J</b>.",
    "<b>P4</b> 2 µF + 2 µF = <b>4 µF</b>.",
    "<b>P5</b> dW = (q/C) dq; W = ∫₀^Q (q/C) dq = Q²/2C = ½CV². U = ½ × 12 × 10⁻¹² × 2500 = <b>1.5 × 10⁻⁸ J</b>.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.physTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 5 marks: a capacitor derivation or combination numerical, plus equipotential MCQs.",
  weights: [
    ["Parallel plate capacitor with dielectric", "★★★", "Using K for a partial slab"],
    ["Series/parallel combinations", "★★★", "Adding series capacitors directly"],
    ["Energy stored, battery on/off", "★★★", "Not knowing which of Q or V stays fixed"],
    ["Potential of charges/dipole", "★★", "Adding potentials as vectors"],
    ["Equipotential surfaces (MCQ/A–R)", "★★", "Saying E is along the surface"]
  ],
  defs: [
    "<b>Electric potential:</b> work done per unit positive charge in bringing it from infinity to the point.",
    "<b>Equipotential surface:</b> a surface on which potential is the same everywhere.",
    "<b>Capacitance:</b> C = Q/V, charge per unit potential difference.",
    "<b>Dielectric constant:</b> K = C/C₀ = ε/ε₀.",
    "<b>Energy density:</b> energy per unit volume of the field, ½ε₀E²."
  ],
  traps: [
    ["Potential is a vector.", "<b>False.</b> Scalar."],
    ["E = 0 at a point means V = 0 there.", "<b>False.</b> V can be constant, non-zero."],
    ["With battery removed, inserting a dielectric lowers V.", "<b>True.</b> V/K."],
    ["Series capacitors carry equal charge.", "<b>True.</b>"],
    ["Energy of a capacitor is QV.", "<b>False.</b> ½QV."],
    ["Equipotential surfaces can intersect.", "<b>False.</b>"],
    ["Capacitance depends on the charge given.", "<b>False.</b> Only geometry and medium."],
    ["Potential on the equatorial line of a dipole is zero.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Battery connected vs removed (dielectric K inserted)", html: T(["Quantity", "Battery connected", "Battery removed"], [
        ["C", "KC₀", "KC₀"], ["V", "V₀", "V₀/K"], ["Q", "KQ₀", "Q₀"], ["E", "E₀", "E₀/K"], ["U", "KU₀", "U₀/K"]
      ]) }
  ],
  bad: "C = Kε₀A/d for a slab of thickness t.",
  good: "Only part of the gap has dielectric: V = E₀(d − t) + (E₀/K)t ⇒ <b>C = ε₀A/(d − t + t/K)</b>. Kε₀A/d applies only when the slab fills the gap.",
  keywords: "electric potential · potential difference · equipotential surface · E = −dV/dr · potential energy · capacitance · farad · parallel plate · dielectric · polarisation · dielectric constant · series · parallel · energy stored · energy density.",
  hots: [
    { t: "H1 · Battery removed", m: 3, c: "A charged capacitor is disconnected from the battery and a dielectric of constant K is inserted.",
      q: "What happens to Q, C, V and U?",
      a: ["Q unchanged; C → KC. <span class=\"mk\">(1)</span>", "V → V/K; U = Q²/2C → <b>U/K</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Zero potential", m: 3, c: "Charges +4 × 10⁻⁸ C and −2 × 10⁻⁸ C are 12 cm apart.",
      q: "Find the points on the line joining them where the potential is zero.",
      a: ["Between: 4/x = 2/(12 − x) ⇒ <b>x = 8 cm</b> from the + charge. <span class=\"mk\">(1½)</span>",
        "Outside (beyond the − charge): 4/x = 2/(x − 12) ⇒ <b>x = 24 cm</b> from the + charge. <span class=\"mk\">(1½)</span>"] },
    { t: "H3 · Charge sharing", m: 3, c: "A 2 µF capacitor charged to 100 V is joined to an uncharged 2 µF capacitor.",
      q: "Find the common potential and the energy lost.",
      a: ["V = Q/(C₁ + C₂) = 200 µC/4 µF = <b>50 V</b>. <span class=\"mk\">(1)</span>",
        "Before: ½ × 2 × 10⁻⁶ × 10⁴ = 0.01 J; after: ½ × 4 × 10⁻⁶ × 2500 = 0.005 J. <span class=\"mk\">(1)</span>",
        "Energy lost = <b>0.005 J</b> (as heat and radiation). <span class=\"mk\">(1)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Derive the capacitance of a parallel plate capacitor with a dielectric slab of thickness t (t < d). Find C for A = 0.01 m², d = 4 mm, t = 2 mm, K = 4.", n: 8 },
    { t: "T2 · E from V", m: 2, c: "The potential changes from 10 V to 30 V over 5 cm. Find the magnitude and direction of E.", n: 2 },
    { t: "T3 · MCQ", m: 1, c: "Energy density in an electric field: (a) ½ε₀E² (b) ε₀E² (c) ε₀E/2 (d) E²/2ε₀" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: No work is done in moving a charge on an equipotential surface. R: The electric field is perpendicular to an equipotential surface. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Q and U", m: 2, c: "A 6 µF capacitor is charged to 20 V. Find its charge and energy.", n: 2 }
  ],
  key: [
    "<b>T1</b> C = ε₀A/(d − t + t/K); d − t + t/K = 2.5 mm ⇒ C = 8.85 × 10⁻¹² × 0.01/0.0025 = <b>35.4 pF</b>.",
    "<b>T2</b> |E| = 20/0.05 = <b>400 V/m</b>, from higher (30 V) to lower (10 V) potential.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> Q = <b>120 µC</b>; U = ½ × 6 × 10⁻⁶ × 400 = <b>1.2 × 10⁻³ J</b>."
  ]
}
});
