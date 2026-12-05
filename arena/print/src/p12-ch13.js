/* Printable packs · Class XII Physics · Ch 13 Nuclei. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "13", subject: "Physics", title: "Nuclei",
...PR.num,
passMeta: "Free printable CBSE Class XII Physics Chapter 13 Nuclei pack for weak students: composition and size of the nucleus, nuclear density, mass defect, binding energy, the BE per nucleon curve, nuclear force, fission and fusion.",
topMeta: "Free printable CBSE Class XII Physics Nuclei pack for full marks: binding energy numericals, BE per nucleon curve and stability, Q-value of fusion, energy from fission, nuclear density, traps and HOTS questions with answer key.",
passCard: "For students who find Physics hard: about 4 pages. Nuclear size, mass defect, binding energy and fission/fusion as tables, solved numericals (incl. a 5-mark question), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: binding energy numericals, the BE/A curve, fusion Q-value, energy from fission, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.physPass,
  pages: 4,
  lead: "This chapter carries about <b>4 marks</b>. Learn <b>R = R₀A^(1/3)</b>, <b>mass defect → binding energy</b> (1 u = 931.5 MeV), the <b>BE/A curve</b>, and <b>fission vs fusion</b>.",
  topics: [
    { h: "Nucleus", html: T(["Item", "Fact / formula"], [
        ["Notation", "ᴬ_Z X: Z protons, A − Z neutrons"],
        ["Radius", "R = R₀A^(1/3), R₀ ≈ 1.2 fm"],
        ["Density", "≈ 2.3 × 10¹⁷ kg/m³, same for all nuclei"],
        ["Isotopes / isobars / isotones", "Same Z / same A / same N"]
      ]) },
    { h: "Mass defect and binding energy", html: T(["Item", "Formula"], [
        ["Mass defect", "Δm = [Zm_p + (A − Z)m_n] − M_nucleus"],
        ["Binding energy", "BE = Δm c² = Δm (u) × 931.5 MeV"],
        ["BE per nucleon", "BE/A, a measure of stability"],
        ["Mass–energy", "E = mc²"]
      ]) },
    { h: "BE/A curve", html: T(["Region", "Meaning"], [
        ["Peak ≈ 8.75 MeV near A = 56 (Fe)", "Most stable nuclei"],
        ["Flat for 30 < A < 170", "Nuclear force is short-range (saturation)"],
        ["Low for heavy A > 170", "Fission releases energy"],
        ["Low for light A < 30", "Fusion releases energy"]
      ]) },
    { h: "Nuclear force, fission and fusion", html: T(["Item", "Detail"], [
        ["Nuclear force", "Strongest, short-range (few fm), charge-independent, attractive"],
        ["Fission", "Heavy nucleus splits (e.g. U-235 + n), ≈ 200 MeV"],
        ["Fusion", "Light nuclei join (e.g. in the Sun); needs very high temperature"]
      ]) }
  ],
  facts: [
    "1 u = 1.66 × 10⁻²⁷ kg ≡ <b>931.5 MeV</b>.",
    "Nuclear density is <b>independent of A</b> because R³ ∝ A.",
    "Higher BE/A = <b>more stable</b> nucleus.",
    "Energy is released when nuclei move <b>towards the peak</b> of the BE/A curve.",
    "Fusion needs high temperature to overcome <b>Coulomb repulsion</b>."
  ],
  solved: [
    { t: "Solved 1 · Size", m: 1, c: "Nuclei with A = 27 and A = 125.",
      q: "Find the ratio of their radii.",
      a: ["R ∝ A^(1/3) ⇒ 3 : 5. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Density", m: 2, c: "Nuclear density.",
      q: "Show that it does not depend on A.",
      a: ["ρ = Am/(4/3 πR₀³A) = 3m/(4πR₀³). <span class=\"mk\">(1)</span>", "A cancels ⇒ <b>same for all nuclei</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Binding energy", m: 3, c: "Masses: ⁴He = 4.002603 u, ¹H = 1.007825 u, n = 1.008665 u.",
      q: "Find the binding energy of ⁴He and BE per nucleon.",
      a: ["Δm = 2(1.007825) + 2(1.008665) − 4.002603 = 0.030377 u. <span class=\"mk\">(1)</span>", "BE = 0.030377 × 931.5 ≈ <b>28.3 MeV</b>. <span class=\"mk\">(1)</span>", "BE/A ≈ <b>7.07 MeV</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · BE curve (5 marks)", m: 5, c: "The binding energy per nucleon curve.",
      q: "Draw it and use it to explain why fission and fusion both release energy. Find the energy from complete fission of 1 g of U-235 (200 MeV per fission).",
      a: ["Curve rises steeply, peaks at ≈ 8.75 MeV near A = 56, then falls slowly to ≈ 7.6 MeV for U. <span class=\"mk\">(1)</span>",
        "Fission: a heavy nucleus (low BE/A) splits into middle nuclei (higher BE/A); fusion: light nuclei form a heavier one with higher BE/A. In both, total BE increases and the difference is released. <span class=\"mk\">(2)</span>",
        "Nuclei in 1 g = 6.02 × 10²³/235 ≈ 2.56 × 10²¹. <span class=\"mk\">(1)</span>",
        "E = 2.56 × 10²¹ × 200 MeV ≈ 5.1 × 10²³ MeV ≈ <b>8.2 × 10¹⁰ J</b>. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "Nuclear force is: (a) long-range (b) charge-independent (c) repulsive only (d) weaker than Coulomb force",
    "BE/A is maximum near: (a) H (b) He (c) Fe (d) U",
    "Energy of the Sun comes from: (a) fission (b) fusion (c) chemical burning (d) radioactivity",
    "Nuclear radius varies as: (a) A (b) A² (c) A^(1/3) (d) A^(1/2)"
  ],
  practice: [
    { t: "P1 · Terms", m: 1, c: "Define isotopes and isobars, with one example each.", n: 2 },
    { t: "P2 · Radius", m: 2, c: "Find the radius of a nucleus with A = 64 (R₀ = 1.2 fm).", n: 2 },
    { t: "P3 · Mass–energy", m: 2, c: "Find the energy equivalent of 1 g of matter.", n: 2 },
    { t: "P4 · Nuclear force", m: 2, c: "Write three properties of the nuclear force.", n: 3 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Define mass defect and binding energy. Find the BE and BE per nucleon of ⁷Li (mass 7.016004 u; ¹H = 1.007825 u; n = 1.008665 u).", n: 8 }
  ],
  key: [
    "<b>P1</b> Isotopes: same Z (¹H, ²H). Isobars: same A (¹⁴C, ¹⁴N).",
    "<b>P2</b> R = 1.2 × 64^(1/3) = <b>4.8 fm</b>.",
    "<b>P3</b> E = mc² = 10⁻³ × 9 × 10¹⁶ = <b>9 × 10¹³ J</b>.",
    "<b>P4</b> Strongest force; short range (a few fm); charge-independent (also saturates).",
    "<b>P5</b> Δm = 3(1.007825) + 4(1.008665) − 7.016004 = 0.042131 u; BE ≈ <b>39.2 MeV</b>; BE/A ≈ <b>5.6 MeV</b>.",
    "<b>MCQs</b> 1 (b) · 2 (c) · 3 (b) · 4 (c)"
  ]
},
top: {
  ...PR.physTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 4 marks: binding energy numericals, the BE/A curve, and fission/fusion reasoning.",
  weights: [
    ["Mass defect and BE numericals", "★★★", "Using nuclear and atomic masses inconsistently"],
    ["BE/A curve and its uses", "★★★", "Not labelling the peak"],
    ["Fission vs fusion", "★★★", "Saying fission happens in the Sun"],
    ["Nuclear size and density", "★★", "Saying density depends on A"],
    ["Nuclear force properties", "★★", "Calling it long-range"]
  ],
  defs: [
    "<b>Mass defect:</b> difference between the total mass of the separate nucleons and the mass of the nucleus.",
    "<b>Binding energy:</b> the energy needed to separate a nucleus into its nucleons.",
    "<b>Atomic mass unit:</b> 1/12 of the mass of a carbon-12 atom.",
    "<b>Nuclear fission:</b> splitting of a heavy nucleus into two middle-mass nuclei.",
    "<b>Nuclear fusion:</b> joining of light nuclei to form a heavier nucleus."
  ],
  traps: [
    ["Nuclear density increases with A.", "<b>False.</b> Constant."],
    ["The nucleus is lighter than its separate nucleons.", "<b>True.</b> Mass defect."],
    ["Higher BE/A means a less stable nucleus.", "<b>False.</b>"],
    ["Nuclear force between two neutrons is zero.", "<b>False.</b> Charge-independent."],
    ["Fusion occurs at room temperature.", "<b>False.</b>"],
    ["1 u ≡ 931.5 MeV.", "<b>True.</b>"],
    ["Fission of U-235 releases about 200 MeV.", "<b>True.</b>"],
    ["Isotones have the same mass number.", "<b>False.</b> Same N."]
  ],
  extra: [
    { h: "Q-value from binding energies", html: '<p>Q = (total BE of products) − (total BE of reactants). If masses are given: Q = (mass of reactants − mass of products) × 931.5 MeV. Positive Q means energy is <b>released</b>.</p>' }
  ],
  bad: "BE = Δm c² = 0.030377 × 9 × 10¹⁶ J.",
  good: "Δm is in <b>u</b>, so use 1 u = 931.5 MeV: BE = 0.030377 × 931.5 ≈ <b>28.3 MeV</b>. (For joules, first convert u to kg.)",
  keywords: "nucleon · atomic number · mass number · isotopes · isobars · isotones · nuclear radius · nuclear density · atomic mass unit · mass defect · binding energy · BE per nucleon · nuclear force · fission · fusion · chain reaction · Q-value.",
  hots: [
    { t: "H1 · Why both release energy", m: 2, c: "Heavy nuclei split and light nuclei fuse.",
      q: "Why does each release energy?",
      a: ["Products in both are nearer the peak of the BE/A curve, so they are more tightly bound; the extra BE is released. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Fusion Q", m: 3, c: "²H + ²H → ⁴He. BE(²H) = 2.22 MeV, BE(⁴He) = 28.3 MeV.",
      q: "Find the energy released.",
      a: ["Q = 28.3 − 2 × 2.22. <span class=\"mk\">(2)</span>", "<b>Q ≈ 23.9 MeV</b>. <span class=\"mk\">(1)</span>"] },
    { t: "H3 · Density", m: 2, c: "R₀ = 1.2 fm, nucleon mass 1.66 × 10⁻²⁷ kg.",
      q: "Estimate nuclear density.",
      a: ["ρ = m/(4/3 πR₀³) ≈ <b>2.3 × 10¹⁷ kg/m³</b>. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Show that nuclear density is the same for all nuclei and estimate it. Find the radius of a nucleus with A = 125.", n: 8 },
    { t: "T2 · Deuteron", m: 2, c: "Find the binding energy of the deuteron (²H = 2.014102 u, ¹H = 1.007825 u, n = 1.008665 u).", n: 3 },
    { t: "T3 · MCQ", m: 1, c: "Nuclear forces are: (a) short-range, strong, charge-independent (b) long-range, weak (c) only between protons (d) repulsive at all distances" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Energy is released when two light nuclei fuse. R: The product has a higher binding energy per nucleon. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Ratio", m: 1, c: "Find the ratio of the nuclear densities of nuclei with A = 8 and A = 64.", n: 1 }
  ],
  key: [
    "<b>T1</b> ρ = 3m/(4πR₀³) ≈ 2.3 × 10¹⁷ kg/m³; R = 1.2 × 5 = <b>6 fm</b>.",
    "<b>T2</b> Δm = 0.002388 u ⇒ BE ≈ <b>2.22 MeV</b>.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> <b>1 : 1</b>."
  ]
}
});
