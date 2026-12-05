/* Printable packs · Class XII Physics · Ch 5 Magnetism and Matter. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "5", subject: "Physics", title: "Magnetism and Matter",
...PR.num,
passMeta: "Free printable CBSE Class XII Physics Chapter 5 Magnetism and Matter pack for weak students: bar magnet as a dipole, torque and potential energy, Gauss's law for magnetism, magnetisation, and dia, para and ferromagnetic materials.",
topMeta: "Free printable CBSE Class XII Physics Magnetism and Matter pack for full marks: dipole field ratios, work in rotating a magnet, B = µ₀(H + M), susceptibility and permeability, Curie's law, traps and HOTS questions with answer key.",
passCard: "For students who find Physics hard: about 4 pages. Dipole formulas, H, M, χ and µ, and the dia/para/ferro table, solved numericals (incl. a 5-mark question), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: dipole energy and work, H–M–B numericals, classifying materials, Curie's law, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.physPass,
  pages: 4,
  lead: "This chapter carries about <b>5 marks</b>. Learn the <b>bar magnet as a dipole</b> (field, torque, energy), the terms <b>H, M, χ, µ</b>, and the <b>dia/para/ferro</b> comparison table.",
  topics: [
    { h: "Bar magnet as a dipole", html: T(["Item", "Formula"], [
        ["Axial field", "B = (µ₀/4π) 2m/r³"],
        ["Equatorial field", "B = (µ₀/4π) m/r³ (opposite to m)"],
        ["Torque", "τ = mB sin θ"],
        ["Potential energy", "U = −mB cos θ"],
        ["Work to turn from θ₁ to θ₂", "W = mB(cos θ₁ − cos θ₂)"]
      ]) },
    { h: "Magnetic terms", html: T(["Term", "Formula"], [
        ["Magnetic intensity", "H = nI (solenoid), unit A/m"],
        ["Magnetisation", "M = magnetic moment per volume, A/m"],
        ["Total field", "B = µ₀(H + M)"],
        ["Susceptibility", "χ = M/H (no unit)"],
        ["Relative permeability", "µᵣ = 1 + χ; µ = µ₀µᵣ"]
      ]) },
    { h: "Classifying materials", html: T(["Property", "Diamagnetic", "Paramagnetic", "Ferromagnetic"], [
        ["χ", "Small, negative", "Small, positive", "Large, positive"],
        ["µᵣ", "< 1", "> 1 (slightly)", "≫ 1"],
        ["In non-uniform field", "Moves to weaker", "Moves to stronger", "Strongly attracted"],
        ["Examples", "Bi, Cu, water", "Al, Na, O₂", "Fe, Co, Ni"]
      ]) },
    { h: "Laws", html: T(["Law", "Statement"], [
        ["Gauss's law for magnetism", "Net magnetic flux through a closed surface = 0"],
        ["Curie's law (paramagnets)", "χ = C/T"],
        ["Curie temperature", "Above it, a ferromagnet becomes paramagnetic"]
      ]) }
  ],
  facts: [
    "Magnetic field lines form <b>closed loops</b>; no isolated monopole exists.",
    "A <b>superconductor</b> is a perfect diamagnet (χ = −1): Meissner effect.",
    "Stable equilibrium: θ = 0 (U = −mB). Unstable: θ = 180° (U = +mB).",
    "At the same distance, axial field = <b>2 ×</b> equatorial field.",
    "Diamagnetism is present in all materials but is very weak."
  ],
  solved: [
    { t: "Solved 1 · Gauss's law", m: 1, c: "A closed surface encloses the N pole of a magnet.",
      q: "What is the net magnetic flux through it?",
      a: ["<b>Zero</b>: magnetic monopoles do not exist. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Torque", m: 2, c: "A magnet of moment 0.4 A m² is at 30° to B = 0.2 T.",
      q: "Find the torque.",
      a: ["τ = mB sin θ = 0.4 × 0.2 × 0.5 = <b>0.04 N m</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Material", m: 3, c: "A material has µᵣ = 600 in H = 1000 A/m.",
      q: "Find χ, M and B.",
      a: ["χ = µᵣ − 1 = <b>599</b>. <span class=\"mk\">(1)</span>", "M = χH = <b>5.99 × 10⁵ A/m</b>. <span class=\"mk\">(1)</span>", "B = µ₀µᵣH = 4π × 10⁻⁷ × 600 × 1000 ≈ <b>0.75 T</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Materials (5 marks)", m: 5, c: "A solenoid with 1000 turns per metre carries 2 A. Its core has µᵣ = 400.",
      q: "Compare dia-, para- and ferromagnetic materials (three points). Find H and B in the core, and classify the core.",
      a: ["χ: small negative / small positive / large positive. <span class=\"mk\">(1)</span>",
        "Behaviour in non-uniform field: move to weaker / stronger / strongly attracted. Field lines: expelled / slightly concentrated / strongly concentrated. <span class=\"mk\">(2)</span>",
        "H = nI = <b>2000 A/m</b>; B = µ₀µᵣH = 4π × 10⁻⁷ × 400 × 2000 ≈ <b>1.0 T</b>. <span class=\"mk\">(1½)</span>",
        "µᵣ ≫ 1 ⇒ <b>ferromagnetic</b>. <span class=\"mk\">(½)</span>"] }
  ],
  mcq: [
    "Susceptibility of a diamagnetic material is: (a) large positive (b) small positive (c) small negative (d) zero",
    "Magnetic field lines: (a) start at N and end at S (b) form closed loops (c) cross each other (d) are always straight",
    "A superconductor is a perfect: (a) paramagnet (b) ferromagnet (c) diamagnet (d) conductor of flux",
    "Above the Curie temperature, a ferromagnet becomes: (a) diamagnetic (b) paramagnetic (c) superconducting (d) unchanged"
  ],
  practice: [
    { t: "P1 · Curie's law", m: 1, c: "State Curie's law.", n: 1 },
    { t: "P2 · Axial field", m: 2, c: "Find B on the axial line 10 cm from a short magnet of moment 0.5 A m².", n: 2 },
    { t: "P3 · Energy", m: 2, c: "A magnet of moment 2 A m² is in B = 0.1 T. Find its potential energy in the stable and unstable positions.", n: 2 },
    { t: "P4 · Compare", m: 2, c: "Give two differences between diamagnetic and paramagnetic materials.", n: 3 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Derive the torque and potential energy of a magnetic dipole in a uniform field. Find the work needed to turn a magnet of moment 0.32 A m² from aligned to antiparallel in B = 0.15 T.", n: 8 }
  ],
  key: [
    "<b>P1</b> Susceptibility of a paramagnet is inversely proportional to absolute temperature: <b>χ = C/T</b>.",
    "<b>P2</b> B = 10⁻⁷ × 2 × 0.5/0.001 = <b>10⁻⁴ T</b>.",
    "<b>P3</b> Stable: <b>−0.2 J</b>; unstable: <b>+0.2 J</b>.",
    "<b>P4</b> χ negative vs positive; dia moves to weaker field, para to stronger.",
    "<b>P5</b> τ = mB sin θ; W = ∫mB sin θ dθ ⇒ U = −mB cos θ. W = 2mB = <b>0.096 J</b>.",
    "<b>MCQs</b> 1 (c) · 2 (b) · 3 (c) · 4 (b)"
  ]
},
top: {
  ...PR.physTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 5 marks: classification of materials, dipole energy and H–M–B numericals.",
  weights: [
    ["Dia/para/ferro comparison", "★★★", "Giving examples in the wrong class"],
    ["Dipole torque, energy, work", "★★★", "Sign of U; using sin in U"],
    ["H, M, χ, µ numericals", "★★★", "Using µᵣ for χ"],
    ["Gauss's law for magnetism (MCQ/A–R)", "★★", "Saying flux equals pole strength"],
    ["Curie's law and Curie temperature", "★★", "Applying Curie's law to ferromagnets below T_c"]
  ],
  defs: [
    "<b>Magnetisation M:</b> net magnetic moment per unit volume of a material.",
    "<b>Magnetic intensity H:</b> H = B₀/µ₀, the field due to free currents.",
    "<b>Magnetic susceptibility χ:</b> ratio M/H.",
    "<b>Relative permeability µᵣ:</b> µ/µ₀ = 1 + χ.",
    "<b>Curie temperature:</b> temperature above which a ferromagnet becomes paramagnetic."
  ],
  traps: [
    ["Magnetic monopoles exist at the ends of a bar magnet.", "<b>False.</b>"],
    ["Net magnetic flux through any closed surface is zero.", "<b>True.</b>"],
    ["Diamagnetic substances are weakly attracted by a magnet.", "<b>False.</b> Weakly repelled."],
    ["Copper is paramagnetic.", "<b>False.</b> Diamagnetic."],
    ["χ of a paramagnet falls as temperature rises.", "<b>True.</b> χ = C/T."],
    ["U = −mB cos θ is minimum at θ = 0.", "<b>True.</b> Stable."],
    ["χ has the unit A/m.", "<b>False.</b> No unit."],
    ["A superconductor has χ = +1.", "<b>False.</b> χ = −1."]
  ],
  extra: [
    { h: "Why each class behaves so", html: '<p><b>Dia:</b> atoms have no net moment; an applied field induces a small opposite moment.<br><b>Para:</b> atoms have permanent moments that partly align with the field; thermal motion opposes this.<br><b>Ferro:</b> moments align in <b>domains</b>; a field grows or turns domains, giving strong magnetisation.</p>' }
  ],
  bad: "Work to rotate a magnet from 0° to 180° = mB.",
  good: "W = mB(cos θ₁ − cos θ₂) = mB(cos 0° − cos 180°) = <b>2mB</b>.",
  keywords: "magnetic dipole moment · axial and equatorial field · torque · potential energy · Gauss's law for magnetism · magnetisation · magnetic intensity · susceptibility · permeability · diamagnetic · paramagnetic · ferromagnetic · domains · Curie's law · Curie temperature · Meissner effect.",
  hots: [
    { t: "H1 · Diamagnet in a field", m: 2, c: "A diamagnetic rod is hung between the poles of a strong magnet.",
      q: "How does it settle, and why?",
      a: ["It settles <b>perpendicular</b> to the field: induced moments oppose B, so it moves from stronger to weaker field. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Ratio", m: 2, c: "A short magnet; two points at the same distance on its axial and equatorial lines.",
      q: "Find the ratio of the fields.",
      a: ["(2m/r³)/(m/r³) = <b>2 : 1</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Curie's law", m: 3, c: "A paramagnetic salt has χ = 3 × 10⁻⁴ at 300 K.",
      q: "Find χ at 200 K.",
      a: ["χ ∝ 1/T ⇒ χ₂ = χ₁ × T₁/T₂ = 3 × 10⁻⁴ × 300/200. <span class=\"mk\">(2)</span>", "<b>χ = 4.5 × 10⁻⁴</b>. <span class=\"mk\">(1)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Compare dia-, para- and ferromagnetic materials under four headings. A sample in H = 5000 A/m gets M = 1.5 A/m. Find χ and µᵣ and classify it.", n: 9 },
    { t: "T2 · Permeability", m: 2, c: "A core gives B = 0.6 T in H = 1000 A/m. Find µ and µᵣ.", n: 2 },
    { t: "T3 · MCQ", m: 1, c: "For a diamagnetic material: (a) µᵣ < 1 (b) µᵣ = 1 (c) µᵣ slightly > 1 (d) µᵣ ≫ 1" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Magnetic field lines are closed loops. R: Isolated magnetic monopoles do not exist. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Moment", m: 2, c: "A magnet at 30° to B = 0.16 T feels a torque of 0.032 N m. Find its magnetic moment.", n: 2 }
  ],
  key: [
    "<b>T1</b> χ = M/H = <b>3 × 10⁻⁴</b>; µᵣ = <b>1.0003</b> ⇒ <b>paramagnetic</b>.",
    "<b>T2</b> µ = B/H = <b>6 × 10⁻⁴ T m/A</b>; µᵣ = µ/µ₀ ≈ <b>477</b>.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> m = τ/(B sin θ) = 0.032/0.08 = <b>0.4 A m²</b>."
  ]
}
});
