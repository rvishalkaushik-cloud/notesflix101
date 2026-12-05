/* Printable packs · Class XII Chemistry · Ch 5 Coordination Compounds. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "5", subject: "Chemistry", title: "Coordination Compounds",
...PR.num,
passMeta: "Free printable CBSE Class XII Chemistry Chapter 5 Coordination Compounds pack for weak students: ligands, coordination number, IUPAC naming, isomerism, valence bond theory, crystal field theory, colour and magnetism.",
topMeta: "Free printable CBSE Class XII Chemistry Coordination Compounds pack for full marks: naming and formulas, geometrical and optical isomers, VBT hybridisation, CFT splitting and spin, spectrochemical series, traps and HOTS questions with answer key.",
passCard: "For students who find Chemistry hard: about 4 pages. Terms, naming rules, isomerism, VBT and CFT as tables, solved questions (incl. a 5-mark CFT question), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: naming, isomer counting, VBT and CFT with magnetism, spectrochemical series, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.chemPass,
  pages: 4,
  lead: "This chapter carries about <b>7 marks</b>. Learn the <b>terms</b>, <b>IUPAC naming</b>, the <b>types of isomerism</b>, and how to predict <b>hybridisation and magnetism</b> using VBT and CFT.",
  topics: [
    { h: "Terms", html: T(["Term", "Meaning / example"], [
        ["Ligand", "Donor of electron pair (NH₃, Cl⁻, CN⁻)"],
        ["Denticity", "Donor atoms per ligand: en = 2, EDTA⁴⁻ = 6"],
        ["Ambidentate", "Can bind through two atoms: NO₂⁻/ONO⁻, SCN⁻/NCS⁻"],
        ["Coordination number", "Number of donor atoms bonded to the metal"],
        ["Chelate", "Ring formed by a polydentate ligand (more stable)"]
      ]) },
    { h: "Naming rules", html: T(["Step", "Rule"], [
        ["1", "Cation first, then anion"],
        ["2", "Ligands alphabetically, before the metal (prefixes di, tri not counted)"],
        ["3", "Anionic ligands end in -o: chlorido, cyanido, oxalato"],
        ["4", "Anionic complex: metal ends in -ate (ferrate, cuprate)"],
        ["5", "Oxidation state in Roman numerals: cobalt(III)"]
      ]) },
    { h: "Isomerism", html: T(["Type", "Example"], [
        ["Geometrical (cis/trans)", "[Pt(NH₃)₂Cl₂] square planar"],
        ["Optical", "[Co(en)₃]³⁺ (non-superimposable mirror images)"],
        ["Linkage", "–NO₂ vs –ONO"],
        ["Ionisation", "[Co(NH₃)₅Br]SO₄ and [Co(NH₃)₅SO₄]Br"]
      ]) },
    { h: "VBT and CFT", html: T(["Idea", "Result"], [
        ["sp³", "Tetrahedral (e.g. [NiCl₄]²⁻)"],
        ["dsp²", "Square planar (e.g. [Ni(CN)₄]²⁻)"],
        ["d²sp³ (inner) / sp³d² (outer)", "Octahedral; low spin / high spin"],
        ["CFT octahedral", "d splits into t₂g (lower) and e_g (higher) by Δo"],
        ["Δo > P (strong ligand)", "Low spin (pairing); Δo < P: high spin"]
      ]) }
  ],
  facts: [
    "Spectrochemical series (weak → strong): <b>I⁻ &lt; Br⁻ &lt; Cl⁻ &lt; F⁻ &lt; OH⁻ &lt; H₂O &lt; NH₃ &lt; en &lt; CN⁻ &lt; CO</b>.",
    "Colour comes from <b>d–d transitions</b> of electrons from t₂g to e_g.",
    "Chelates are more stable than complexes of monodentate ligands (chelate effect).",
    "Oxidation state of the metal in [Ni(CO)₄] is <b>0</b>.",
    "Counter ions outside the bracket ionise in water."
  ],
  solved: [
    { t: "Solved 1 · Denticity", m: 1, c: "EDTA⁴⁻.",
      q: "What is its denticity?",
      a: ["<b>Hexadentate</b> (6). <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Naming", m: 2, c: "[Co(NH₃)₅Cl]Cl₂.",
      q: "Write its IUPAC name and the oxidation state of Co.",
      a: ["x + 0 − 1 = +2 ⇒ Co is +3. <span class=\"mk\">(1)</span>", "<b>Pentaamminechloridocobalt(III) chloride</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · VBT", m: 3, c: "[CoF₆]³⁻ and [Co(NH₃)₆]³⁺ (Co³⁺ is d⁶).",
      q: "Give the hybridisation and magnetic nature of each.",
      a: ["F⁻ is weak: no pairing ⇒ <b>sp³d² (outer orbital), 4 unpaired, paramagnetic</b>. <span class=\"mk\">(1½)</span>", "NH₃ pairs the electrons ⇒ <b>d²sp³ (inner orbital), diamagnetic</b>. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 4 · Crystal field theory (5 marks)", m: 5, c: "[Fe(CN)₆]⁴⁻ and [Fe(H₂O)₆]²⁺ (Fe²⁺ is d⁶).",
      q: "Draw the octahedral splitting. Give the configuration, number of unpaired electrons and magnetic moment of each. Explain the difference.",
      a: ["In an octahedral field, d splits into lower <b>t₂g</b> (3) and higher <b>e_g</b> (2), separated by Δo. <span class=\"mk\">(1)</span>",
        "[Fe(CN)₆]⁴⁻: CN⁻ strong, Δo > P ⇒ <b>t₂g⁶ e_g⁰</b>, 0 unpaired, µ = 0 (diamagnetic). <span class=\"mk\">(1½)</span>",
        "[Fe(H₂O)₆]²⁺: H₂O weak, Δo < P ⇒ <b>t₂g⁴ e_g²</b>, 4 unpaired, µ ≈ 4.90 BM. <span class=\"mk\">(1½)</span>",
        "Strength of the ligand decides whether electrons pair (low spin) or not (high spin). <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "Coordination number of Fe in [Fe(C₂O₄)₃]³⁻: (a) 3 (b) 6 (c) 4 (d) 2",
    "An ambidentate ligand: (a) NH₃ (b) NO₂⁻ (c) en (d) H₂O",
    "Strongest field ligand: (a) Cl⁻ (b) H₂O (c) NH₃ (d) CO",
    "Oxidation state of Ni in [Ni(CO)₄]: (a) +2 (b) 0 (c) +4 (d) −2"
  ],
  practice: [
    { t: "P1 · Chelate", m: 1, c: "Define a chelate ligand with one example.", n: 1 },
    { t: "P2 · Formula", m: 2, c: "Write the formula of tetraamminediaquacobalt(III) chloride.", n: 1 },
    { t: "P3 · Isomers", m: 2, c: "Draw the geometrical isomers of [Pt(NH₃)₂Cl₂].", n: 3 },
    { t: "P4 · Oxidation state", m: 2, c: "Find the oxidation state and coordination number of the metal in [Cr(en)₃]³⁺.", n: 1 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Using VBT, explain why [Ni(CN)₄]²⁻ is square planar and diamagnetic while [NiCl₄]²⁻ is tetrahedral and paramagnetic (Ni²⁺ is d⁸).", n: 9 }
  ],
  key: [
    "<b>P1</b> A ligand that binds through two or more donor atoms to form a ring, e.g. en.",
    "<b>P2</b> <b>[Co(NH₃)₄(H₂O)₂]Cl₃</b>.",
    "<b>P3</b> <b>cis</b> (Cl's adjacent) and <b>trans</b> (Cl's opposite).",
    "<b>P4</b> <b>+3</b>; CN = <b>6</b>.",
    "<b>P5</b> CN⁻ strong: pairs the two 3d electrons ⇒ <b>dsp²</b>, square planar, 0 unpaired. Cl⁻ weak: no pairing ⇒ <b>sp³</b>, tetrahedral, 2 unpaired.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (d) · 4 (b)"
  ]
},
top: {
  ...PR.chemTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 7 marks: naming, isomerism, and VBT or CFT with magnetism.",
  weights: [
    ["IUPAC naming and formulas", "★★★", "Ligand order and -ate ending"],
    ["CFT: splitting, spin, colour", "★★★", "Not comparing Δo with P"],
    ["VBT: hybridisation, magnetism", "★★★", "Inner vs outer orbital confusion"],
    ["Isomerism", "★★", "Missing optical isomers of cis forms"],
    ["Terms (denticity, ambidentate)", "★★", "Calling en monodentate"]
  ],
  defs: [
    "<b>Coordination entity:</b> a central metal atom or ion bonded to a fixed number of ligands.",
    "<b>Coordination number:</b> the number of ligand donor atoms directly bonded to the metal.",
    "<b>Crystal field splitting energy (Δo):</b> energy gap between t₂g and e_g orbitals in an octahedral field.",
    "<b>Spectrochemical series:</b> ligands arranged in order of increasing field strength.",
    "<b>Homoleptic complex:</b> a complex with only one kind of ligand."
  ],
  traps: [
    ["en is a monodentate ligand.", "<b>False.</b> Bidentate."],
    ["[Ni(CO)₄] has Ni in +2 state.", "<b>False.</b> 0."],
    ["Strong field ligands give low-spin complexes.", "<b>True.</b>"],
    ["[Co(en)₃]³⁺ shows optical isomerism.", "<b>True.</b>"],
    ["Tetrahedral complexes show geometrical isomerism.", "<b>False.</b>"],
    ["CN⁻ is a weaker field ligand than H₂O.", "<b>False.</b>"],
    ["In naming, anionic complexes end in -ate.", "<b>True.</b>"],
    ["A d¹⁰ complex is coloured due to d–d transitions.", "<b>False.</b>"]
  ],
  extra: [
    { h: "Ionisation isomers: tell them apart", html: '<p>[Co(NH₃)₅Br]SO₄ gives free SO₄²⁻: <b>white precipitate with BaCl₂</b>.<br>[Co(NH₃)₅SO₄]Br gives free Br⁻: <b>pale yellow precipitate with AgNO₃</b>.</p>' }
  ],
  bad: "Name: chloridopentaamminecobalt(III) chloride.",
  good: "Ligands go <b>alphabetically</b> ignoring prefixes: a(mmine) before c(hlorido). So <b>pentaamminechloridocobalt(III) chloride</b>.",
  keywords: "coordination entity · central metal · ligand · denticity · ambidentate · chelate · coordination number · IUPAC nomenclature · geometrical isomerism · optical isomerism · linkage isomerism · ionisation isomerism · valence bond theory · inner and outer orbital · crystal field theory · t₂g and e_g · Δo · pairing energy · spectrochemical series.",
  hots: [
    { t: "H1 · Colour", m: 2, c: "[Ti(H₂O)₆]³⁺ is violet.",
      q: "Explain using CFT.",
      a: ["Ti³⁺ is d¹ (t₂g¹). The electron absorbs green-yellow light to jump to e_g; the <b>complementary violet</b> colour is seen. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Optical", m: 1, c: "[Co(en)₃]³⁺.",
      q: "How many optical isomers?",
      a: ["<b>Two</b> (d and l). <span class=\"mk\">(1)</span>"] },
    { t: "H3 · Ions in water", m: 2, c: "[Co(NH₃)₆]Cl₃ and [Co(NH₃)₅Cl]Cl₂.",
      q: "How many ions does each give, and how many moles of AgCl with excess AgNO₃?",
      a: ["4 ions, <b>3 AgCl</b>; 3 ions, <b>2 AgCl</b>. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Using CFT, write the d⁴ configuration in octahedral complexes with (a) a weak field ligand (b) a strong field ligand. Give unpaired electrons and magnetic moment in each and explain the role of Δo and P.", n: 9 },
    { t: "T2 · Naming", m: 2, c: "Name K₃[Fe(CN)₆].", n: 1 },
    { t: "T3 · MCQ", m: 1, c: "Weakest field ligand: (a) I⁻ (b) CN⁻ (c) NH₃ (d) H₂O" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: [Fe(CN)₆]³⁻ is weakly paramagnetic, while [Fe(H₂O)₆]³⁺ is strongly paramagnetic. R: CN⁻ is a strong field ligand and causes pairing. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Ions", m: 1, c: "How many ions does [Co(NH₃)₆]Cl₃ give in water?", n: 1 }
  ],
  key: [
    "<b>T1</b> Weak (Δo < P): <b>t₂g³ e_g¹</b>, 4 unpaired, µ ≈ 4.90 BM. Strong (Δo > P): <b>t₂g⁴</b>, 2 unpaired, µ ≈ 2.83 BM.",
    "<b>T2</b> <b>Potassium hexacyanidoferrate(III)</b>.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> <b>4</b>."
  ]
}
});
