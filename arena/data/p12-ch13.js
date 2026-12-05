/* Revision Arena · Class XII Physics · Chapter 13 · Nuclei (rationalised: no radioactivity/decay law). Original examples; 1 u = 931.5 MeV, R₀ = 1.2 fm. */
NFArena.register({
  id: "p12-ch13", cls: "XII", subject: "Physics", unit: "Chapter", num: "13",
  title: "Nuclei",
  tagline: "Composition and size of nuclei, mass–energy, mass defect and binding energy, the binding-energy curve, nuclear force, and fission and fusion.",
  notesLink: "../#p12-ch13",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Physics hard: about 4 pages. Nuclear size, mass defect, binding energy and fission/fusion as tables, solved numericals (incl. a 5-mark question), MCQs and practice. Free to view, print and download as PDF.", url:"print/p12-ch13-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: binding energy numericals, the BE/A curve, fusion Q-value, energy from fission, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/p12-ch13-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    comp: { n: "Composition and notation", s: "structure" },
    size: { n: "Size and density of nuclei", s: "structure" },
    defect: { n: "Mass defect and binding energy", s: "binding" },
    curve: { n: "Binding energy per nucleon curve", s: "binding" },
    force: { n: "Nuclear force", s: "force" },
    fission: { n: "Nuclear fission", s: "energy" },
    fusion: { n: "Nuclear fusion", s: "energy" }
  },
  overview: {
    text: "A nucleus <sup>A</sup><sub>Z</sub>X has Z protons and A − Z neutrons (<b>nucleons</b>). Its radius is <b>R = R₀A<sup>1/3</sup></b> (R₀ ≈ 1.2 fm), so all nuclei have about the same huge <b>density</b>. A nucleus weighs less than its separate nucleons: this <b>mass defect</b> Δm, via E = Δmc², is the <b>binding energy</b>. The <b>binding energy per nucleon</b> peaks near iron (≈ 8.8 MeV), so energy is released when heavy nuclei split (<b>fission</b>) or light nuclei join (<b>fusion</b>). Nucleons are held by the strong, short-range <b>nuclear force</b>.",
    points: [
      "1 u = 1.66 × 10⁻²⁷ kg = 931.5 MeV/c².",
      "Δm = [Zm_p + (A − Z)m_n] − M; BE = Δm × 931.5 MeV (Δm in u).",
      "BE/A is low for light nuclei, peaks near A ≈ 56, falls slowly for heavy nuclei.",
      "Fission of ²³⁵U releases about 200 MeV; fusion powers the Sun."
    ],
    map: {
      center: "Nuclei",
      branches: [
        { t: "Structure", c: ["Z, N, A", "Isotopes, isobars, isotones", "R = R₀A^(1/3)", "Constant density"] },
        { t: "Binding", c: ["Mass defect", "E = mc²", "BE/A curve"] },
        { t: "Force", c: ["Strongest", "Short range", "Charge independent"] },
        { t: "Energy", c: ["Fission (heavy)", "Fusion (light)", "Reactors, stars"] }
      ]
    }
  },
  sections: [
    {
      id: "structure", title: "Composition and size", sub: "What a nucleus is made of", icon: "⚛️", color: "#2F6BFF",
      quick: [
        "<sup>A</sup><sub>Z</sub>X: Z = atomic number (protons), A = mass number (nucleons), N = A − Z neutrons. <sup>235</sup><sub>92</sub>U has 92 protons and 143 neutrons.",
        "<b>Isotopes</b>: same Z, different A (¹H, ²H). <b>Isobars</b>: same A, different Z (³H, ³He). <b>Isotones</b>: same N (¹⁴C and ¹⁶O, N = 8).",
        "Atomic mass unit: 1 u = 1/12 of the mass of a ¹²C atom = 1.66 × 10⁻²⁷ kg.",
        "<b>R = R₀A<sup>1/3</sup></b>, R₀ ≈ 1.2 fm (1 fm = 10⁻¹⁵ m). ²⁷Al: R = 1.2 × 3 = 3.6 fm; A = 216: R = 7.2 fm.",
        "Volume ∝ A and mass ∝ A, so <b>nuclear density is the same</b> for all nuclei, about 2.3 × 10¹⁷ kg/m³.",
        "The nucleus is about 10⁵ times smaller than the atom."
      ],
      cards: [
        { t: "Cube-root hook", tag: "hook", b: "<p><b>“Eight times the nucleons, only twice the radius.”</b> R ∝ A<sup>1/3</sup>.</p>" }
      ],
      exam: ["Show that density is independent of A.", "Give one example each of isotopes, isobars, isotones."]
    },
    {
      id: "binding", title: "Mass defect and binding energy", sub: "Mass turned into glue", icon: "🔗", color: "#12B5A6",
      quick: [
        "<b>E = mc²</b>: 1 u ↔ 931.5 MeV; 1 g of mass ↔ 9 × 10¹³ J.",
        "<b>Mass defect</b> Δm = [Zm<sub>p</sub> + (A − Z)m<sub>n</sub>] − M<sub>nucleus</sub>.",
        "<b>Binding energy</b> BE = Δm c² = Δm (u) × 931.5 MeV: energy needed to pull the nucleus apart into free nucleons.",
        "⁴He: 2(1.007825) + 2(1.008665) − 4.002603 = 0.030377 u ⇒ BE ≈ 28.3 MeV, BE/A ≈ 7.07 MeV.",
        "Deuteron: 1.007825 + 1.008665 − 2.014102 = 0.002388 u ⇒ BE ≈ 2.22 MeV (1.11 MeV per nucleon).",
        "<b>BE/A curve</b>: rises steeply for light nuclei, flat at about 8.5 MeV for A ≈ 30–170, peak ≈ 8.8 MeV near ⁵⁶Fe, falls to about 7.6 MeV for uranium."
      ],
      cards: [
        { t: "Curve hook", tag: "hook", b: "<p><b>“Iron sits on top of the hill.”</b> Moving towards A ≈ 56 from either side releases energy.</p>" }
      ],
      exam: ["Use atomic masses consistently (H atoms with neutral atom).", "Sketch the BE/A curve and mark fission and fusion regions."]
    },
    {
      id: "force", title: "The nuclear force", sub: "What holds protons together", icon: "💪", color: "#FF8A1F",
      quick: [
        "Protons repel each other, so a much stronger attraction must bind the nucleus: the <b>nuclear (strong) force</b>.",
        "It is the <b>strongest</b> fundamental force, far stronger than Coulomb repulsion at nuclear distances.",
        "It is <b>short-range</b>: strong up to a few fm, negligible beyond; it becomes <b>repulsive</b> below about 0.8 fm.",
        "It is <b>charge-independent</b>: p–p, n–n and p–n forces are nearly equal.",
        "It <b>saturates</b>: each nucleon interacts only with its near neighbours, which is why BE/A is nearly constant for medium nuclei.",
        "It is not a central inverse-square force like gravity or Coulomb's force."
      ],
      cards: [
        { t: "Force hook", tag: "hook", b: "<p><b>“Strong, short, same for all, saturating.”</b></p>" }
      ],
      exam: ["List four properties.", "Link saturation to the flat part of the BE/A curve."]
    },
    {
      id: "energy", title: "Fission and fusion", sub: "Releasing nuclear energy", icon: "☀️", color: "#7B4DFF",
      quick: [
        "<b>Fission</b>: a heavy nucleus splits into two medium nuclei, e.g. ²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3n + about 200 MeV.",
        "Products have higher BE/A (≈ 8.5 MeV vs 7.6 MeV), so energy is released: about 0.9 MeV × 235 ≈ 200 MeV.",
        "Extra neutrons can cause a <b>chain reaction</b>: controlled in a reactor (moderator, control rods), uncontrolled in a bomb.",
        "Fission of 1 kg of ²³⁵U: (6.02 × 10²³/0.235) × 200 MeV ≈ 8.2 × 10¹³ J.",
        "<b>Fusion</b>: light nuclei combine into a heavier one, e.g. ²H + ³H → ⁴He + n + 17.6 MeV.",
        "Fusion needs very high temperatures (~10⁷ K) to overcome Coulomb repulsion (thermonuclear). The Sun fuses hydrogen into helium: 4 ¹H → ⁴He + 2e⁺ + 2ν + 26.7 MeV."
      ],
      cards: [
        { t: "Worked: reactor fuel", tag: "numerical", b: "<p>A 1000 MW plant needs 10⁹ J/s ÷ (200 × 1.6 × 10⁻¹³ J) ≈ <b>3.1 × 10¹⁹ fissions per second</b>.</p>" }
      ],
      exam: ["Write balanced equations (A and Z conserved).", "Explain why fusion needs high temperature."]
    }
  ],
  flashcards: [
    { k: "Notation", c: "comp", q: "Neutrons in ²³⁵₉₂U?", a: "143." },
    { k: "Definition", c: "comp", q: "Isotopes?", a: "Same Z, different A." },
    { k: "Definition", c: "comp", q: "Isobars?", a: "Same A, different Z." },
    { k: "Definition", c: "comp", q: "Isotones?", a: "Same number of neutrons." },
    { k: "Formula", c: "size", q: "Nuclear radius?", a: "R = R₀A^(1/3), R₀ ≈ 1.2 fm." },
    { k: "Fact", c: "size", q: "How does nuclear density depend on A?", a: "It is independent of A (~2.3 × 10¹⁷ kg/m³)." },
    { k: "Unit", c: "defect", q: "1 u in MeV?", a: "931.5 MeV." },
    { k: "Definition", c: "defect", q: "Mass defect?", a: "Mass of separate nucleons minus mass of nucleus." },
    { k: "Definition", c: "defect", q: "Binding energy?", a: "Energy to separate a nucleus into free nucleons; Δm c²." },
    { k: "Example", c: "defect", q: "BE of ⁴He?", a: "≈ 28.3 MeV (7.07 MeV per nucleon)." },
    { k: "Fact", c: "curve", q: "Where does BE/A peak?", a: "Near ⁵⁶Fe (≈ 8.8 MeV)." },
    { k: "Idea", c: "curve", q: "Why do fission and fusion release energy?", a: "Products have higher BE/A." },
    { k: "Property", c: "force", q: "Range of the nuclear force?", a: "Short: a few femtometres." },
    { k: "Property", c: "force", q: "Is the nuclear force charge-dependent?", a: "No: p–p, n–n, p–n nearly equal." },
    { k: "Example", c: "fission", q: "Energy per fission of ²³⁵U?", a: "About 200 MeV." },
    { k: "Idea", c: "fission", q: "What sustains a chain reaction?", a: "Neutrons released in each fission." },
    { k: "Example", c: "fusion", q: "Energy in ²H + ³H fusion?", a: "17.6 MeV." },
    { k: "Fact", c: "fusion", q: "Why does fusion need high temperature?", a: "To overcome Coulomb repulsion between nuclei." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "How big is a nucleus?",
      text: "<p>An aluminium nucleus has A = 27 and a heavier nucleus has A = 216. Take R₀ = 1.2 fm.</p>",
      qs: [
        { q: "Find the radius of each nucleus.", m: 2, type: "Size", c: "size", hint: "R₀A^(1/3).", points: [{ p: "Al: 1.2 × 3 = 3.6 fm", m: 1, k: ["3.6"] }, { p: "A = 216: 1.2 × 6 = 7.2 fm", m: 1, k: ["7.2"] }], structure: ["Two radii."], model: "<p>R = R₀A<sup>1/3</sup>: Al: 1.2 × 27<sup>1/3</sup> = <b>3.6 fm</b>; A = 216: 1.2 × 6 = <b>7.2 fm</b>.</p>" },
        { q: "Compare their densities.", m: 1, type: "Density", c: "size", hint: "ρ ∝ A/R³.", points: [{ p: "Equal: ρ ∝ A/(R₀³A) is independent of A", m: 1, k: ["equal", "same", "independent"] }], structure: ["One line."], model: "<p>Mass ∝ A and volume ∝ R³ ∝ A, so the densities are <b>equal</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Reading nuclear symbols",
      text: "<p>A student lists ¹²C, ¹⁴C, ¹⁴N and ¹⁶O (Z = 6, 6, 7, 8).</p>",
      qs: [
        { q: "Identify a pair of isotopes, a pair of isobars and a pair of isotones.", m: 3, type: "Composition", c: "comp", hint: "Compare Z, A, N.", points: [{ p: "Isotopes: ¹²C, ¹⁴C (same Z)", m: 1, k: ["¹²c", "¹⁴c", "isotopes"] }, { p: "Isobars: ¹⁴C, ¹⁴N (same A)", m: 1, k: ["¹⁴n", "isobars"] }, { p: "Isotones: ¹⁴C, ¹⁶O (N = 8)", m: 1, k: ["¹⁶o", "isotones"] }], structure: ["Three pairs."], model: "<p><b>Isotopes</b>: ¹²C and ¹⁴C (Z = 6). <b>Isobars</b>: ¹⁴C and ¹⁴N (A = 14). <b>Isotones</b>: ¹⁴C (N = 8) and ¹⁶O (N = 8).</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Binding a helium nucleus",
      text: "<p>Atomic masses: ¹H = 1.007825 u, n = 1.008665 u, ⁴He = 4.002603 u.</p>",
      qs: [
        { q: "Find the mass defect of ⁴He.", m: 2, type: "Mass defect", c: "defect", hint: "2H + 2n − He.", points: [{ p: "2(1.007825) + 2(1.008665) = 4.032980 u", m: 1, k: ["4.03298"] }, { p: "Δm = 0.030377 u", m: 1, k: ["0.030377", "0.0304"] }], structure: ["Sum, defect."], model: "<p>2(1.007825) + 2(1.008665) = 4.032980 u. Δm = 4.032980 − 4.002603 = <b>0.030377 u</b>.</p>" },
        { q: "Find its binding energy and BE per nucleon.", m: 2, type: "BE", c: "defect", hint: "× 931.5.", points: [{ p: "BE = 0.030377 × 931.5 ≈ 28.3 MeV", m: 1, k: ["28.3"] }, { p: "BE/A ≈ 7.07 MeV", m: 1, k: ["7.07", "7.1"] }], structure: ["BE, BE/A."], model: "<p>BE = 0.030377 × 931.5 ≈ <b>28.3 MeV</b>; BE/A = 28.3/4 ≈ <b>7.07 MeV</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "A nuclear power plant",
      text: "<p>A reactor uses ²³⁵U, each fission releasing about 200 MeV.</p>",
      qs: [
        { q: "Explain, using the BE/A curve, why fission releases energy.", m: 2, type: "BE curve", c: "curve", hint: "7.6 → 8.5 MeV.", points: [{ p: "U has BE/A ≈ 7.6 MeV; products ≈ 8.5 MeV", m: 1, k: ["7.6", "8.5"] }, { p: "Products are more tightly bound; difference ≈ 0.9 × 235 ≈ 200 MeV released", m: 1, k: ["tightly", "200"] }], structure: ["Values, reason."], model: "<p>Uranium has BE/A ≈ 7.6 MeV, while the medium-mass products have ≈ 8.5 MeV. The products are <b>more tightly bound</b>, so about 0.9 MeV × 235 ≈ <b>200 MeV</b> is released.</p>" },
        { q: "Estimate the energy released by complete fission of 1 kg of ²³⁵U.", m: 2, type: "Energy", c: "fission", hint: "Number of nuclei × 200 MeV.", points: [{ p: "N = 6.02 × 10²³/0.235 ≈ 2.56 × 10²⁴", m: 1, k: ["2.56 × 10²⁴"] }, { p: "E ≈ 2.56 × 10²⁴ × 3.2 × 10⁻¹¹ J ≈ 8.2 × 10¹³ J", m: 1, k: ["8.2 × 10¹³", "8.2"] }], structure: ["N, E."], model: "<p>N = 1000/235 × 6.02 × 10²³ ≈ 2.56 × 10²⁴ nuclei. 200 MeV = 3.2 × 10⁻¹¹ J. E ≈ <b>8.2 × 10¹³ J</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "The power of the Sun",
      text: "<p>In the Sun, four hydrogen nuclei fuse into one helium nucleus with a release of about 26.7 MeV. On Earth, scientists try deuterium–tritium fusion: ²H + ³H → ⁴He + n + 17.6 MeV.</p>",
      qs: [
        { q: "Why does fusion release energy, and why does it need temperatures of about 10⁷ K?", m: 3, type: "Fusion", c: "fusion", hint: "BE/A and Coulomb barrier.", points: [{ p: "Light nuclei have low BE/A; ⁴He is much more tightly bound", m: 1, k: ["bea", "tightly", "binding"] }, { p: "Nuclei must come within a few fm for the nuclear force to act", m: 1, k: ["few fm", "nuclear force"] }, { p: "High temperature gives enough KE to overcome Coulomb repulsion", m: 1, k: ["coulomb", "repulsion", "kinetic"] }], structure: ["Energy, range, temperature."], model: "<p>Light nuclei have <b>low BE/A</b>; ⁴He (≈ 7.1 MeV per nucleon) is far more tightly bound, so the mass difference is released as energy.</p><p>The <b>nuclear force acts only within a few fm</b>, but positive nuclei <b>repel</b>. Only at ~10⁷ K do nuclei move fast enough to overcome this <b>Coulomb barrier</b>: hence thermonuclear fusion.</p>" },
        { q: "State two properties of the nuclear force that this process depends on.", m: 2, type: "Force", c: "force", hint: "Range, strength.", points: [{ p: "Short range (a few fm)", m: 1, k: ["short range"] }, { p: "Much stronger than Coulomb force at that range", m: 1, k: ["strong", "stronger"] }], structure: ["Two properties."], model: "<p>(1) It is <b>short-range</b>, acting only within a few fm. (2) At that range it is <b>much stronger</b> than the Coulomb repulsion, so once nuclei touch they bind.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "comp", q: "The number of neutrons in ²³⁵₉₂U is:", o: ["143", "92", "235", "327"], a: 0, hint: "A − Z.", why: "<b>143</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "defect", q: "1 atomic mass unit is equivalent to:", o: ["931.5 MeV", "1 MeV", "9 × 10¹⁶ J", "1.6 × 10⁻¹⁹ J"], a: 0, hint: "Standard.", why: "<b>931.5 MeV</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "curve", q: "Binding energy per nucleon is maximum for nuclei near:", o: ["Iron (A ≈ 56)", "Hydrogen", "Uranium", "Helium"], a: 0, hint: "Peak.", why: "<b>Iron</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "size", q: "The radius of a nucleus with A = 27 is about (R₀ = 1.2 fm):", o: ["3.6 fm", "32.4 fm", "1.2 fm", "10.8 fm"], a: 0, hint: "27^(1/3) = 3.", why: "<b>3.6 fm</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "defect", q: "A mass defect of 0.002388 u corresponds to a binding energy of about:", o: ["2.22 MeV", "22.2 MeV", "0.22 MeV", "931.5 MeV"], a: 0, hint: "× 931.5.", why: "<b>2.22 MeV</b> (deuteron)." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "size", q: "If A increases 8 times, the nuclear radius:", o: ["Doubles", "Becomes 8 times", "Becomes 4 times", "Stays the same"], a: 0, hint: "A^(1/3).", why: "<b>Doubles</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "force", q: "The nuclear force is:", o: ["Short-range and charge-independent", "Long-range and inverse-square", "Only between protons", "Weaker than gravity"], a: 0, hint: "Properties.", why: "<b>Short-range, charge-independent</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "fission", q: "Energy from complete fission of 1 kg of ²³⁵U (200 MeV each) is about:", o: ["8 × 10¹³ J", "8 × 10⁹ J", "9 × 10¹⁶ J", "2 × 10⁸ J"], a: 0, hint: "2.56 × 10²⁴ × 3.2 × 10⁻¹¹.", why: "<b>≈ 8 × 10¹³ J</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "size", q: "All nuclei have nearly the same density.", r: "Nuclear volume is proportional to the mass number A.", a: 0, hint: "R³ ∝ A.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "curve", q: "Both fission of heavy nuclei and fusion of light nuclei release energy.", r: "In both, the products have a higher binding energy per nucleon.", a: 0, hint: "Towards iron.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "force", q: "The nuclear force obeys an inverse-square law.", r: "The nuclear force is the strongest fundamental force.", a: 3, hint: "Short-range.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "comp", q: "Isotopes have the same number of protons.", a: true, hint: "Same Z.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "defect", q: "A nucleus weighs more than its separate nucleons.", a: false, hint: "Mass defect.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "fusion", q: "Fusion in the Sun converts hydrogen into helium.", a: true, hint: "Stars.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "comp", q: "Match the term with its meaning.", pairs: [["Isotopes", "Same Z, different A"], ["Isobars", "Same A, different Z"], ["Isotones", "Same neutron number"], ["Nucleons", "Protons and neutrons"]], hint: "Definitions.", why: "Definitions." },
    { id: "q16", t: "match", d: "M", m: 4, c: "defect", q: "Match the nucleus with its approximate binding energy.", pairs: [["²H (deuteron)", "2.22 MeV"], ["⁴He", "28.3 MeV"], ["Peak BE/A (⁵⁶Fe)", "≈ 8.8 MeV per nucleon"], ["²³⁵U (BE/A)", "≈ 7.6 MeV per nucleon"]], hint: "Values.", why: "Standard values." },
    { id: "q17", t: "match", d: "M", m: 4, c: "fission", q: "Match the process with an example.", pairs: [["Fission", "²³⁵U + n → Ba + Kr + 3n"], ["Fusion", "²H + ³H → ⁴He + n"], ["Chain reaction", "Neutrons trigger further fissions"], ["Thermonuclear reaction", "Fusion at ~10⁷ K in the Sun"]], hint: "Processes.", why: "Standard examples." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "size", q: "R = R₀ A^______.", acc: ["1/3", "⅓"], hint: "Cube root.", why: "<b>1/3</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "defect", q: "The binding energy per nucleon of ⁴He (BE 28.3 MeV) is ______ MeV.", acc: ["7.07", "7.1", "7.075"], hint: "÷ 4.", why: "<b>7.07</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "fission", q: "Each fission of ²³⁵U releases about ______ MeV.", acc: ["200"], hint: "Standard.", why: "<b>200</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "size", q: "A nucleus with A = 64 has radius ______ fm (R₀ = 1.2 fm).", acc: ["4.8"], hint: "64^(1/3) = 4.", why: "<b>4.8</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "force", q: "Name the force that holds nucleons together.", acc: ["nuclear force", "strong force", "strong nuclear force"], hint: "Strongest.", why: "<b>Nuclear (strong) force</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "fusion", q: "Name the process that powers the Sun.", acc: ["fusion", "nuclear fusion", "thermonuclear fusion"], hint: "H → He.", why: "<b>Nuclear fusion</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "size", q: "Show that nuclear density is independent of mass number and find its order of magnitude.", hint: "ρ = A m_u/(4/3 π R₀³ A).", why: "", points: [{ p: "Mass ≈ A × 1.66 × 10⁻²⁷ kg; volume = (4/3)πR₀³A", m: 1, k: ["(4/3)π", "r₀³a"] }, { p: "ρ = m_u/((4/3)πR₀³): A cancels", m: 1, k: ["cancels", "independent"] }, { p: "ρ ≈ 2.3 × 10¹⁷ kg/m³", m: 1, k: ["10¹⁷", "2.3"] }], model: "<p>Mass ≈ A × 1.66 × 10⁻²⁷ kg; volume = (4/3)πR³ = (4/3)πR₀³A.</p><p>ρ = 1.66 × 10⁻²⁷/[(4/3)π(1.2 × 10⁻¹⁵)³]: <b>A cancels</b>, so ρ is the same for all nuclei.</p><p>ρ ≈ <b>2.3 × 10¹⁷ kg/m³</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "force", q: "State four properties of the nuclear force.", hint: "Strength, range, charge, saturation.", why: "", points: [{ p: "Strongest force; much stronger than Coulomb at nuclear distances", m: 1, k: ["strongest"] }, { p: "Short-range (few fm); repulsive below ~0.8 fm", m: 1, k: ["short range"] }, { p: "Charge-independent and saturating", m: 1, k: ["charge independent", "saturat"] }], model: "<p>(1) It is the <b>strongest</b> force, much stronger than Coulomb repulsion within the nucleus. (2) It is <b>short-range</b>: effective only up to a few fm, and repulsive below about 0.8 fm. (3) It is <b>charge-independent</b>: p–p, n–n, p–n nearly equal. (4) It <b>saturates</b>: each nucleon attracts only its nearest neighbours.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "defect", q: "Calculate the mass defect, binding energy and BE per nucleon of ⁴He. (¹H = 1.007825 u, n = 1.008665 u, ⁴He = 4.002603 u)", hint: "× 931.5.", why: "", points: [{ p: "2 × 1.007825 + 2 × 1.008665 = 4.032980 u", m: 1, k: ["4.03298"] }, { p: "Δm = 0.030377 u", m: 1, k: ["0.030377"] }, { p: "BE ≈ 28.3 MeV", m: 1, k: ["28.3"] }, { p: "BE/A ≈ 7.07 MeV", m: 1, k: ["7.07"] }], model: "<p>Mass of 2 H atoms + 2 neutrons = 2.015650 + 2.017330 = 4.032980 u.</p><p>Δm = 4.032980 − 4.002603 = <b>0.030377 u</b>.</p><p>BE = 0.030377 × 931.5 ≈ <b>28.3 MeV</b>; BE/A ≈ <b>7.07 MeV</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "curve", q: "Draw (describe) the binding energy per nucleon curve and use it to explain the release of energy in fission and fusion.", hint: "Peak near 56.", why: "", points: [{ p: "Steep rise for light nuclei; peaks ≈ 8.8 MeV near A = 56", m: 1, k: ["56", "8.8"] }, { p: "Nearly flat for A ≈ 30–170; falls to ≈ 7.6 MeV for U", m: 1, k: ["flat", "7.6"] }, { p: "Fission: heavy → medium, BE/A rises ⇒ energy released", m: 1, k: ["fission"] }, { p: "Fusion: light → heavier, BE/A rises ⇒ energy released", m: 1, k: ["fusion"] }], model: "<p>BE/A rises steeply for light nuclei (with a local peak at ⁴He), reaches a <b>maximum of about 8.8 MeV near A = 56</b>, stays nearly flat (~8.5 MeV) for A ≈ 30–170, and falls slowly to <b>about 7.6 MeV</b> for uranium.</p><p><b>Fission</b>: a heavy nucleus splits into two medium nuclei with higher BE/A, releasing the difference. <b>Fusion</b>: light nuclei join into a nucleus with much higher BE/A, also releasing energy. Both move <b>towards the peak</b>.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "fission", q: "(a) Explain nuclear fission with an example and how a chain reaction is controlled in a reactor. (b) Estimate the energy released by 1 kg of ²³⁵U (200 MeV per fission). (c) How many fissions per second are needed for a 1000 MW reactor?", hint: "Moderator, control rods.", why: "", points: [{ p: "(a) ²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3n + ~200 MeV", m: 1, k: ["ba", "kr", "3n"] }, { p: "(a) Released neutrons cause further fissions: chain reaction", m: 1, k: ["chain"] }, { p: "(a) Moderator slows neutrons; control rods (cadmium/boron) absorb extra neutrons", m: 1, k: ["moderator", "control rods"] }, { p: "(b) N ≈ 2.56 × 10²⁴; E ≈ 8.2 × 10¹³ J", m: 1, k: ["8.2 × 10¹³"] }, { p: "(c) 200 MeV = 3.2 × 10⁻¹¹ J", m: 1, k: ["3.2 × 10⁻¹¹"] }, { p: "(c) 10⁹/3.2 × 10⁻¹¹ ≈ 3.1 × 10¹⁹ per second", m: 1, k: ["3.1 × 10¹⁹"] }], model: "<p>(a) In <b>fission</b> a heavy nucleus absorbs a slow neutron and splits into two medium nuclei, e.g. ²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3n + about 200 MeV. The released neutrons can split more nuclei: a <b>chain reaction</b>. In a reactor a <b>moderator</b> (water, graphite) slows neutrons, and <b>control rods</b> (cadmium, boron) absorb extra neutrons so that on average one neutron per fission causes another.</p><p>(b) N = (1000/235) × 6.02 × 10²³ ≈ 2.56 × 10²⁴; E = N × 200 MeV ≈ <b>8.2 × 10¹³ J</b>.</p><p>(c) 200 MeV = 3.2 × 10⁻¹¹ J; fissions per second = 10⁹/3.2 × 10⁻¹¹ ≈ <b>3.1 × 10¹⁹</b>.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "fusion", q: "Fusion power on Earth is hard to achieve mainly because:", o: ["Very high temperatures are needed to overcome repulsion", "Hydrogen is rare", "Fusion releases no energy", "Neutrons are not produced"], a: 0, hint: "Coulomb barrier.", why: "<b>High temperature</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "defect", q: "If 1 g of matter were fully converted into energy, the energy would be about:", o: ["9 × 10¹³ J", "9 × 10¹⁶ J", "3 × 10⁸ J", "931.5 J"], a: 0, hint: "mc² with m = 10⁻³ kg.", why: "<b>9 × 10¹³ J</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "comp", passage: "Heavy water contains deuterium, ²H.", q: "Deuterium is an isotope of:", o: ["Hydrogen", "Helium", "Oxygen", "Lithium"], a: 0, hint: "Z = 1.", why: "<b>Hydrogen</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "fission", passage: "Heavy water is used in some reactors as a moderator.", q: "A moderator's job is to:", o: ["Slow down fast neutrons", "Absorb all neutrons", "Speed up neutrons", "Cool the turbines only"], a: 0, hint: "Slow neutrons fission better.", why: "<b>Slow neutrons</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "fission", passage: "Engineers push cadmium rods deeper into the core.", q: "The reaction rate:", o: ["Decreases", "Increases", "Is unchanged", "Becomes explosive"], a: 0, hint: "Cadmium absorbs neutrons.", why: "<b>Decreases</b>." }
  ],
  find: {
    mcq: [
      { s: "Same Z, different A.", o: ["Isotopes", "Isobars", "Isotones", "Nucleons"], a: 0, c: "comp", d: "E", why: "<b>Isotopes</b>." },
      { s: "¹⁴C and ¹⁴N.", o: ["Isobars", "Isotopes", "Isotones", "Fission products"], a: 0, c: "comp", d: "M", why: "<b>Isobars</b>." },
      { s: "R = R₀A^(1/3).", o: ["Nuclear size", "Binding energy", "Fission", "Fusion"], a: 0, c: "size", d: "E", why: "<b>Size</b>." },
      { s: "All nuclei have about 2.3 × 10¹⁷ kg/m³.", o: ["Constant nuclear density", "Mass defect", "Fusion", "Chain reaction"], a: 0, c: "size", d: "M", why: "<b>Density</b>." },
      { s: "Nucleus lighter than its separate nucleons.", o: ["Mass defect", "Isobars", "Fusion", "Nuclear force"], a: 0, c: "defect", d: "E", why: "<b>Mass defect</b>." },
      { s: "Δm × 931.5 MeV.", o: ["Binding energy", "Radius", "Density", "Chain reaction"], a: 0, c: "defect", d: "M", why: "<b>BE</b>." },
      { s: "Peak near iron at about 8.8 MeV.", o: ["BE per nucleon curve", "Radius formula", "Isotopes", "Chain reaction"], a: 0, c: "curve", d: "E", why: "<b>BE/A curve</b>." },
      { s: "Moving towards A ≈ 56 from either side releases energy.", o: ["BE per nucleon curve", "Nuclear force", "Isobars", "Moderator"], a: 0, c: "curve", d: "C", why: "<b>BE/A curve</b>." },
      { s: "Holds protons together despite repulsion.", o: ["Nuclear force", "Gravity", "Coulomb force", "Magnetic force"], a: 0, c: "force", d: "E", why: "<b>Nuclear force</b>." },
      { s: "Same for p–p, n–n and p–n.", o: ["Charge independence of nuclear force", "Isotopes", "Fusion", "Mass defect"], a: 0, c: "force", d: "M", why: "<b>Charge independence</b>." },
      { s: "Each nucleon attracts only its neighbours.", o: ["Saturation of nuclear force", "Long range", "Fusion", "Fission"], a: 0, c: "force", d: "C", why: "<b>Saturation</b>." },
      { s: "Heavy nucleus splits into two medium ones.", o: ["Fission", "Fusion", "Isotopes", "Mass defect"], a: 0, c: "fission", d: "E", why: "<b>Fission</b>." },
      { s: "Control rods absorb neutrons.", o: ["Controlled chain reaction", "Fusion", "Isobars", "Nuclear density"], a: 0, c: "fission", d: "M", why: "<b>Fission control</b>." },
      { s: "Light nuclei combine at very high temperature.", o: ["Fusion", "Fission", "Mass defect", "Nuclear size"], a: 0, c: "fusion", d: "E", why: "<b>Fusion</b>." },
      { s: "²H + ³H → ⁴He + n + 17.6 MeV.", o: ["Fusion", "Fission", "Isotones", "Chain reaction"], a: 0, c: "fusion", d: "M", why: "<b>Fusion</b>." },
      { s: "The Sun turns hydrogen into helium.", o: ["Thermonuclear fusion", "Fission", "Mass defect only", "Isobars"], a: 0, c: "fusion", d: "C", why: "<b>Fusion</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Same Z.", "Composition and notation", "comp"], ["R₀A^(1/3).", "Size and density of nuclei", "size"], ["Δm c².", "Mass defect and binding energy", "defect"], ["Peak near iron.", "Binding energy per nucleon curve", "curve"], ["Short-range, strongest.", "Nuclear force", "force"], ["Chain reaction.", "Nuclear fission", "fission"]] }
    ],
    wrong: [
      { stmts: ["R ∝ A^(1/3).", "Nuclear density is constant.", "A nucleus with 8 times the nucleons has 8 times the radius.", "1 fm = 10⁻¹⁵ m."], a: 2, c: "size", why: "Radius only <b>doubles</b>." },
      { stmts: ["BE/A peaks near iron.", "Fusion of light nuclei releases energy.", "Fission of iron releases energy.", "Uranium has BE/A ≈ 7.6 MeV."], a: 2, c: "curve", why: "Iron is at the <b>peak</b>; splitting it absorbs energy." },
      { stmts: ["Nuclear force is short-range.", "It is charge-independent.", "It is an inverse-square force.", "It saturates."], a: 2, c: "force", why: "It is <b>not</b> inverse-square." }
    ],
    para: [
      { target: "Nuclear fission", c: "fission", sents: ["Inside a reactor, slow neutrons hit uranium-235 nuclei.", "Each nucleus split into two smaller nuclei and released more neutrons and about 200 MeV.", "The control room had screens.", "Staff wore white coats."], a: 1, why: "<b>Fission</b>." },
      { target: "Mass defect and binding energy", c: "defect", sents: ["A student added up the masses of two protons and two neutrons.", "The total was 0.03 u more than the helium nucleus, which she converted to 28 MeV.", "She used a calculator.", "The bell rang."], a: 1, why: "<b>Mass defect</b>." },
      { target: "Nuclear fusion", c: "fusion", sents: ["Deep inside the Sun the temperature is about 15 million kelvin.", "There, hydrogen nuclei collide fast enough to join and form helium.", "Sunlight takes 8 minutes to reach Earth.", "The Sun is a star."], a: 1, why: "<b>Fusion</b>." }
    ],
    explain: [
      { s: "Fusion needs millions of kelvin.", o: ["Nuclei must overcome Coulomb repulsion to come within range of the nuclear force", "Hydrogen is a gas", "Fusion absorbs energy", "Neutrons repel"], a: 0, c: "fusion", why: "<b>Coulomb barrier</b>." },
      { s: "Uranium splitting releases energy but iron splitting does not.", o: ["Products of U have higher BE/A; products of Fe have lower", "Iron is magnetic", "Uranium is heavier only", "Iron has no neutrons"], a: 0, c: "curve", why: "<b>BE/A curve</b>." },
      { s: "Nuclei stay together though protons repel.", o: ["The nuclear force is far stronger at short range", "Gravity holds them", "Electrons hold them", "Neutrons are charged"], a: 0, c: "force", why: "<b>Strong force</b>." },
      { s: "A big nucleus is not much wider than a small one.", o: ["R ∝ A^(1/3)", "R ∝ A", "R ∝ A²", "R is fixed"], a: 0, c: "size", why: "<b>Cube root</b>." }
    ]
  }
});
