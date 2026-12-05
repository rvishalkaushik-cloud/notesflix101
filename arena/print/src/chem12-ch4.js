/* Printable packs · Class XII Chemistry · Ch 4 The d- and f-Block Elements. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "4", subject: "Chemistry", title: "The d- and f-Block Elements",
...PR.num,
passMeta: "Free printable CBSE Class XII Chemistry Chapter 4 d- and f-Block Elements pack for weak students: transition metal properties, oxidation states, colour, magnetic moment, catalysis, K₂Cr₂O₇ and KMnO₄ reactions, lanthanoid contraction and actinoids.",
topMeta: "Free printable CBSE Class XII Chemistry d- and f-Block pack for full marks: reasoning questions, magnetic moment, E° trends, ionic equations of dichromate and permanganate, lanthanoid contraction consequences, traps and HOTS questions with answer key.",
passCard: "For students who find Chemistry hard: about 4 pages. Transition metal properties with reasons, magnetic moment, key ionic equations and lanthanoids vs actinoids as tables, solved questions, MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: 'give reasons' answers, magnetic moment, E° trends, ionic equations, lanthanoid contraction, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.chemPass,
  pages: 4,
  lead: "This chapter carries about <b>7 marks</b>, mostly <b>'give reasons'</b> questions. Learn the <b>reason for each property</b>, <b>µ = √(n(n + 2))</b> and the <b>KMnO₄ / K₂Cr₂O₇ equations</b>.",
  topics: [
    { h: "Transition metal properties", html: T(["Property", "Reason"], [
        ["Variable oxidation states", "ns and (n−1)d electrons have similar energy"],
        ["Coloured ions", "d–d transitions (unpaired d electrons)"],
        ["Paramagnetism", "Unpaired electrons"],
        ["Catalytic activity", "Variable oxidation states, form complexes, large surface"],
        ["Interstitial compounds, alloys", "Small atoms (H, C, N) fit in lattice; similar radii"]
      ]) },
    { h: "Magnetic moment", html: T(["Ion (d count)", "Unpaired n", "µ = √(n(n + 2)) BM"], [
        ["Sc³⁺, Zn²⁺ (d⁰, d¹⁰)", "0", "0 (colourless)"],
        ["Cu²⁺ (d⁹)", "1", "1.73"],
        ["Fe²⁺ (d⁶)", "4", "4.90"],
        ["Mn²⁺, Fe³⁺ (d⁵)", "5", "5.92"]
      ]) },
    { h: "Oxidising agents (acidic medium)", html: T(["Reagent", "Half-equation"], [
        ["Dichromate", "Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O"],
        ["Permanganate", "MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O"],
        ["Chromate ⇌ dichromate", "2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O (pH-dependent)"]
      ]) },
    { h: "Lanthanoids vs actinoids", html: T(["Feature", "Lanthanoids", "Actinoids"], [
        ["Filling", "4f", "5f"],
        ["Oxidation states", "Mainly +3", "+3 to +7 (more varied)"],
        ["Radioactivity", "Mostly not (except Pm)", "All radioactive"],
        ["Contraction", "Lanthanoid contraction", "Actinoid contraction (larger)"]
      ]) }
  ],
  facts: [
    "<b>Zn, Cd, Hg</b> are not regarded as transition elements (d¹⁰ in atom and common ion).",
    "Mn shows the <b>highest oxidation state (+7)</b> in the 3d series.",
    "Cr: [Ar]3d⁵4s¹; Cu: [Ar]3d¹⁰4s¹ (half-filled / full stability).",
    "<b>Lanthanoid contraction</b>: steady fall in size from La to Lu due to poor shielding by 4f electrons.",
    "Higher oxides are acidic (Mn₂O₇); lower oxides are basic (MnO)."
  ],
  solved: [
    { t: "Solved 1 · Zinc", m: 1, c: "Zinc is a d-block element.",
      q: "Why is it not called a transition element?",
      a: ["Its d orbitals are <b>completely filled (d¹⁰)</b> in the atom and in Zn²⁺. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Magnetic moment", m: 2, c: "Fe²⁺ (Z of Fe = 26).",
      q: "Find the spin-only magnetic moment.",
      a: ["Fe²⁺ = [Ar]3d⁶: 4 unpaired electrons. <span class=\"mk\">(1)</span>", "µ = √(4 × 6) = √24 ≈ <b>4.90 BM</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Reasons", m: 3, c: "Transition metals and their compounds.",
      q: "Why are they (a) coloured (b) good catalysts (c) paramagnetic?",
      a: ["(a) Unpaired d electrons absorb visible light for <b>d–d transitions</b>. <span class=\"mk\">(1)</span>", "(b) <b>Variable oxidation states</b> and ability to form intermediate complexes; large surface area. <span class=\"mk\">(1)</span>", "(c) <b>Unpaired electrons</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Lanthanoid contraction (5 marks)", m: 5, c: "The lanthanoid series.",
      q: "What is lanthanoid contraction? Give its cause and two consequences. Compare lanthanoids and actinoids (two points).",
      a: ["Steady decrease in atomic and ionic radii from La to Lu. <span class=\"mk\">(1)</span>",
        "Cause: <b>poor shielding</b> by 4f electrons, so effective nuclear charge rises. <span class=\"mk\">(1)</span>",
        "Consequences: <b>Zr and Hf have almost equal radii</b> (similar chemistry, hard to separate); basicity of Ln(OH)₃ decreases from La to Lu. <span class=\"mk\">(2)</span>",
        "Actinoids show more oxidation states and are all radioactive; lanthanoids mainly +3. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "Colourless ion: (a) Cu²⁺ (b) Sc³⁺ (c) Fe³⁺ (d) Mn²⁺",
    "Highest oxidation state of Mn: (a) +4 (b) +6 (c) +7 (d) +8",
    "Common oxidation state of lanthanoids: (a) +2 (b) +3 (c) +4 (d) +5",
    "Cu⁺ (d¹⁰) is: (a) coloured, paramagnetic (b) colourless, diamagnetic (c) coloured, diamagnetic (d) colourless, paramagnetic"
  ],
  practice: [
    { t: "P1 · Configuration", m: 1, c: "Write the electronic configuration of Cr (Z = 24).", n: 1 },
    { t: "P2 · Magnetic moment", m: 2, c: "Find the spin-only magnetic moment of Mn²⁺ (Z of Mn = 25).", n: 2 },
    { t: "P3 · Colour", m: 2, c: "Why is CuSO₄·5H₂O blue but ZnSO₄ colourless?", n: 2 },
    { t: "P4 · Dichromate", m: 2, c: "Write the half-equation for Cr₂O₇²⁻ acting as an oxidising agent in acid.", n: 2 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Write ionic equations for acidified KMnO₄ oxidising (a) Fe²⁺ (b) oxalate ion. Give three general properties of transition elements with reasons.", n: 9 }
  ],
  key: [
    "<b>P1</b> <b>[Ar] 3d⁵ 4s¹</b>.",
    "<b>P2</b> d⁵, 5 unpaired: µ = √35 ≈ <b>5.92 BM</b>.",
    "<b>P3</b> Cu²⁺ (d⁹) has an unpaired electron for d–d transitions; Zn²⁺ (d¹⁰) has none.",
    "<b>P4</b> <b>Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O</b>.",
    "<b>P5</b> (a) MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O (b) 2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O. Properties: variable oxidation states, coloured ions, catalysts (with reasons).",
    "<b>MCQs</b> 1 (b) · 2 (c) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.chemTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 7 marks: 'give reasons' questions, magnetic moment, ionic equations and lanthanoid contraction.",
  weights: [
    ["'Give reasons' on properties", "★★★", "Stating the fact without the reason"],
    ["Lanthanoid contraction and consequences", "★★★", "Missing the Zr/Hf consequence"],
    ["KMnO₄ / K₂Cr₂O₇ ionic equations", "★★★", "Unbalanced H⁺ or charge"],
    ["Magnetic moment", "★★", "Counting electrons of the atom, not the ion"],
    ["E° trends (Mn³⁺/Mn²⁺, Cr³⁺/Cr²⁺)", "★★", "Not linking to d⁵ or t₂g³ stability"]
  ],
  defs: [
    "<b>Transition element:</b> an element with an incompletely filled d subshell in its atom or common ions.",
    "<b>Lanthanoid contraction:</b> steady decrease in size of lanthanoid atoms and ions with increasing atomic number.",
    "<b>Interstitial compound:</b> formed when small atoms like H, C or N occupy voids in a metal lattice.",
    "<b>Alloy:</b> a homogeneous mixture of metals (or a metal with a non-metal).",
    "<b>Spin-only magnetic moment:</b> µ = √(n(n + 2)) BM, n = unpaired electrons."
  ],
  traps: [
    ["Zn is a typical transition element.", "<b>False.</b> d¹⁰."],
    ["Mn₂O₇ is basic.", "<b>False.</b> Acidic."],
    ["Zr and Hf have nearly equal radii.", "<b>True.</b> Lanthanoid contraction."],
    ["All actinoids are radioactive.", "<b>True.</b>"],
    ["Sc³⁺ is coloured.", "<b>False.</b> d⁰."],
    ["Mn²⁺ is very stable because of the d⁵ configuration.", "<b>True.</b>"],
    ["Dichromate is orange; chromate is yellow.", "<b>True.</b>"],
    ["Lanthanoids show more oxidation states than actinoids.", "<b>False.</b>"]
  ],
  extra: [
    { h: "E° reasoning", html: '<p><b>E°(Mn³⁺/Mn²⁺) is highly positive</b>: Mn²⁺ is d⁵ (half-filled, stable), so Mn³⁺ readily gains an electron.<br><b>E°(Cr³⁺/Cr²⁺) is negative</b>: Cr³⁺ is t₂g³ (stable), so Cr²⁺ is a strong reducing agent.<br><b>E°(Cu²⁺/Cu) is positive</b>: high enthalpy of atomisation and low hydration energy, so Cu does not liberate H₂ from acids.</p>' }
  ],
  bad: "Transition metals are coloured because they are metals.",
  good: "They have <b>unpaired d electrons</b>; in a ligand field the d orbitals split and an electron absorbs visible light to jump between them (<b>d–d transition</b>). The colour seen is the complementary colour.",
  keywords: "transition element · d–d transition · variable oxidation state · paramagnetism · spin-only magnetic moment · catalytic property · interstitial compound · alloy · potassium dichromate · potassium permanganate · lanthanoid contraction · actinoids · 4f and 5f orbitals.",
  hots: [
    { t: "H1 · Mn³⁺", m: 2, c: "E°(Mn³⁺/Mn²⁺) = +1.57 V is much higher than E°(Fe³⁺/Fe²⁺).",
      q: "Why?",
      a: ["Mn²⁺ is <b>d⁵</b> (extra-stable half-filled), so Mn³⁺ is easily reduced to it. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Actinoid states", m: 2, c: "Actinoids show a wide range of oxidation states.",
      q: "Why?",
      a: ["5f, 6d and 7s orbitals are <b>close in energy</b>, so different numbers of electrons can be lost. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Oxides", m: 2, c: "MnO and Mn₂O₇.",
      q: "Compare their nature and give the reason.",
      a: ["MnO (+2) is <b>basic</b>; Mn₂O₇ (+7) is <b>acidic</b>: higher oxidation state makes the oxide more covalent and acidic. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Compare lanthanoids and actinoids under four headings. Explain lanthanoid contraction and give two consequences.", n: 9 },
    { t: "T2 · Unpaired", m: 2, c: "An ion has µ = 2.84 BM. How many unpaired electrons does it have?", n: 2 },
    { t: "T3 · MCQ", m: 1, c: "Most unpaired electrons: (a) Mn²⁺ (b) Fe²⁺ (c) Cu²⁺ (d) Zn²⁺" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Zr and Hf have nearly identical radii. R: This is a result of lanthanoid contraction. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Oxidation state", m: 1, c: "Find the oxidation state of Cr in K₂Cr₂O₇.", n: 1 }
  ],
  key: [
    "<b>T1</b> 4f/5f; +3 vs +3 to +7; mostly non-radioactive vs all radioactive; smaller vs larger contraction. Contraction: poor 4f shielding; Zr ≈ Hf size, falling basicity.",
    "<b>T2</b> √(n(n + 2)) = 2.84 ⇒ <b>n = 2</b>.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> <b>+6</b>."
  ]
}
});
