/* Printable packs · Class XII Chemistry · Ch 7 Alcohols, Phenols and Ethers. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "7", subject: "Chemistry", title: "Alcohols, Phenols and Ethers",
...PR.num,
passMeta: "Free printable CBSE Class XII Chemistry Chapter 7 Alcohols, Phenols and Ethers pack for weak students: preparation, acidity of phenol, Lucas test, Reimer–Tiemann and Kolbe reactions, Williamson synthesis and cleavage of ethers.",
topMeta: "Free printable CBSE Class XII Chemistry Alcohols, Phenols and Ethers pack for full marks: acidity order with substituents, distinguishing tests, conversions, Williamson synthesis choices, reasoning questions, traps and HOTS questions with answer key.",
passCard: "For students who find Chemistry hard: about 4 pages. Preparations, tests and named reactions as tables, solved questions (incl. a 5-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: acidity order, distinguishing tests, conversions, Williamson choices, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.chemPass,
  pages: 4,
  lead: "This chapter carries about <b>6 marks</b>. Learn <b>why phenol is acidic</b>, the <b>Lucas test</b>, <b>Reimer–Tiemann</b>, <b>Kolbe</b> and <b>Williamson</b> reactions.",
  topics: [
    { h: "Preparation of alcohols", html: T(["From", "Reagent → product"], [
        ["Alkene", "H₂O/H⁺ → Markovnikov alcohol"],
        ["Alkene", "B₂H₆ then H₂O₂/OH⁻ (hydroboration) → anti-Markovnikov alcohol"],
        ["Aldehyde / ketone", "NaBH₄ or H₂/Pd → 1° / 2° alcohol"],
        ["Grignard + HCHO / RCHO / R₂CO", "1° / 2° / 3° alcohol"]
      ]) },
    { h: "Phenol: acidity and reactions", html: T(["Item", "Detail"], [
        ["Acidity", "Phenoxide ion is resonance stabilised"],
        ["Order", "p-nitrophenol > phenol > p-cresol > ethanol"],
        ["Bromine water", "2,4,6-tribromophenol (white ppt)"],
        ["Reimer–Tiemann", "Phenol + CHCl₃ + NaOH → salicylaldehyde"],
        ["Kolbe", "Sodium phenoxide + CO₂, then H⁺ → salicylic acid"]
      ]) },
    { h: "Tests", html: T(["Test", "Result"], [
        ["Lucas (conc. HCl + ZnCl₂)", "3°: turbid at once; 2°: in ~5 min; 1°: no turbidity at room temperature"],
        ["Neutral FeCl₃", "Phenol: violet colour"],
        ["Iodoform (I₂/NaOH)", "Alcohols with CH₃CH(OH)– give yellow CHI₃"]
      ]) },
    { h: "Ethers", html: T(["Reaction", "Detail"], [
        ["Williamson synthesis", "R–ONa + R′–X → R–O–R′ (R′–X must be 1°)"],
        ["Cleavage by HI", "Anisole + HI → phenol + CH₃I"],
        ["Dehydration of ethanol", "443 K, conc. H₂SO₄ → ethene; 413 K → ethoxyethane"]
      ]) }
  ],
  facts: [
    "Alcohols have <b>higher boiling points</b> than ethers of similar mass (H-bonding).",
    "o-Nitrophenol is <b>steam volatile</b> (intramolecular H-bond); p-nitrophenol is not.",
    "Electron-withdrawing groups (–NO₂) <b>increase</b> phenol's acidity; electron-donating groups (–CH₃) decrease it.",
    "Phenol + Zn dust → <b>benzene</b>.",
    "Phenol + conc. HNO₃ → <b>picric acid</b> (2,4,6-trinitrophenol)."
  ],
  solved: [
    { t: "Solved 1 · Acidity", m: 1, c: "Phenol and ethanol.",
      q: "Why is phenol more acidic?",
      a: ["The <b>phenoxide ion is stabilised by resonance</b>; ethoxide is not. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Lucas test", m: 2, c: "Butan-1-ol, butan-2-ol and 2-methylpropan-2-ol.",
      q: "How does the Lucas test tell them apart?",
      a: ["3° (2-methylpropan-2-ol): turbid <b>at once</b>; 2° (butan-2-ol): in about <b>5 minutes</b>; 1°: <b>no turbidity</b> at room temperature. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Williamson", m: 3, c: "tert-Butyl methyl ether is to be made by Williamson synthesis.",
      q: "Which pair of reagents should be used, and why?",
      a: ["Use <b>(CH₃)₃CONa + CH₃Br</b>. <span class=\"mk\">(1)</span>", "With CH₃ONa + (CH₃)₃CBr, the 3° halide undergoes <b>elimination</b> to give 2-methylpropene. <span class=\"mk\">(1)</span>", "Williamson works by SN2, which needs a 1° halide. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Phenol reactions (5 marks)", m: 5, c: "Phenol.",
      q: "Write the Reimer–Tiemann and Kolbe reactions. Arrange p-nitrophenol, phenol, p-cresol and ethanol in increasing acidity, with reasons.",
      a: ["Reimer–Tiemann: phenol + CHCl₃ + aq. NaOH, then H⁺ → <b>salicylaldehyde</b> (o-hydroxybenzaldehyde). <span class=\"mk\">(1½)</span>",
        "Kolbe: sodium phenoxide + CO₂ (4–7 atm, 400 K), then H⁺ → <b>salicylic acid</b>. <span class=\"mk\">(1½)</span>",
        "<b>Ethanol &lt; p-cresol &lt; phenol &lt; p-nitrophenol</b>. <span class=\"mk\">(1)</span>",
        "–NO₂ withdraws electrons and stabilises phenoxide; –CH₃ donates and destabilises it; ethoxide has no resonance. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "Phenol with bromine water gives: (a) o-bromophenol (b) 2,4,6-tribromophenol (c) p-bromophenol (d) bromobenzene",
    "Lucas reagent: (a) conc. HCl + ZnCl₂ (b) I₂ + NaOH (c) FeCl₃ (d) CHCl₃ + NaOH",
    "Anisole + HI gives: (a) iodobenzene + methanol (b) phenol + CH₃I (c) benzene (d) toluene",
    "Ethanol + conc. H₂SO₄ at 443 K gives: (a) ethoxyethane (b) ethene (c) ethanal (d) ethanoic acid"
  ],
  practice: [
    { t: "P1 · Name", m: 1, c: "Write the IUPAC name of CH₃CH(OH)CH₃.", n: 1 },
    { t: "P2 · Steam volatility", m: 2, c: "Why is o-nitrophenol steam volatile but p-nitrophenol is not?", n: 2 },
    { t: "P3 · Boiling point", m: 2, c: "Why does ethanol boil higher than methoxymethane?", n: 2 },
    { t: "P4 · Hydroboration", m: 2, c: "Give the product of propene with B₂H₆ followed by H₂O₂/OH⁻.", n: 1 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Give tests to distinguish (a) ethanol and phenol (b) propan-1-ol and propan-2-ol. Convert (c) phenol to salicylic acid (d) phenol to picric acid (e) phenol to benzene.", n: 9 }
  ],
  key: [
    "<b>P1</b> <b>Propan-2-ol</b>.",
    "<b>P2</b> o-isomer has <b>intramolecular</b> H-bonds (no association); p-isomer has intermolecular H-bonds.",
    "<b>P3</b> Ethanol molecules are joined by <b>hydrogen bonds</b>.",
    "<b>P4</b> <b>Propan-1-ol</b>.",
    "<b>P5</b> (a) neutral FeCl₃: phenol violet (b) iodoform: propan-2-ol yellow ppt (c) Kolbe (d) conc. HNO₃ (e) Zn dust, heat.",
    "<b>MCQs</b> 1 (b) · 2 (a) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.chemTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 6 marks: named reactions, acidity order, tests and conversions.",
  weights: [
    ["Acidity of phenols with substituents", "★★★", "Reversing the effect of –NO₂"],
    ["Reimer–Tiemann, Kolbe, Williamson", "★★★", "Missing conditions"],
    ["Distinguishing tests", "★★★", "Giving a test both compounds pass"],
    ["Ether cleavage by HI", "★★", "Writing iodobenzene from anisole"],
    ["Preparation (hydroboration, Grignard)", "★★", "Wrong regiochemistry"]
  ],
  defs: [
    "<b>Hydroboration–oxidation:</b> addition of B₂H₆ to an alkene followed by H₂O₂/OH⁻, giving an anti-Markovnikov alcohol.",
    "<b>Williamson synthesis:</b> preparation of ethers from an alkoxide and a primary alkyl halide.",
    "<b>Reimer–Tiemann reaction:</b> phenol with CHCl₃ and NaOH gives salicylaldehyde.",
    "<b>Kolbe reaction:</b> sodium phenoxide with CO₂ gives salicylic acid.",
    "<b>Lucas test:</b> distinguishes 1°, 2° and 3° alcohols by the time taken to give turbidity with HCl/ZnCl₂."
  ],
  traps: [
    ["Phenol is less acidic than ethanol.", "<b>False.</b>"],
    ["–CH₃ at para increases phenol's acidity.", "<b>False.</b> Decreases."],
    ["Anisole + HI gives iodobenzene.", "<b>False.</b> Phenol + CH₃I."],
    ["1° alcohols give immediate turbidity with Lucas reagent.", "<b>False.</b> 3° do."],
    ["Phenol gives violet colour with neutral FeCl₃.", "<b>True.</b>"],
    ["Williamson synthesis works best with 3° halides.", "<b>False.</b> 1°."],
    ["o-Nitrophenol has intramolecular H-bonding.", "<b>True.</b>"],
    ["Ethanol gives the iodoform test.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Why the anisole C–O bond breaks on the methyl side", html: '<p>The O–C₆H₅ bond has partial double-bond character (resonance) and the phenyl carbon resists SN2, so I⁻ attacks the <b>methyl</b> carbon: products are <b>phenol and CH₃I</b>.</p>' }
  ],
  bad: "Phenol is acidic because it has an –OH group.",
  good: "Phenol loses H⁺ to form <b>phenoxide</b>, whose negative charge is <b>delocalised over the ring by resonance</b>; this stabilises the ion. Alkoxide ions have no such resonance, so alcohols are weaker acids.",
  keywords: "alcohol · phenol · ether · hydroboration–oxidation · Grignard reagent · acidity · phenoxide · resonance · Lucas test · iodoform test · Reimer–Tiemann · Kolbe · Williamson synthesis · picric acid · intramolecular hydrogen bond · cleavage of ethers.",
  hots: [
    { t: "H1 · Anisole", m: 2, c: "Anisole is heated with HI.",
      q: "Why are phenol and CH₃I formed, not iodobenzene and methanol?",
      a: ["The O–aryl bond is stronger (partial double bond) and I⁻ attacks the less hindered <b>methyl carbon</b> by SN2. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Grignard", m: 2, c: "CH₃MgBr reacts with (a) HCHO (b) CH₃COCH₃, followed by hydrolysis.",
      q: "Name the products.",
      a: ["(a) <b>Ethanol</b> (1°) (b) <b>2-methylpropan-2-ol</b> (3°). <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Separation", m: 2, c: "A mixture of o- and p-nitrophenol.",
      q: "How can they be separated?",
      a: ["By <b>steam distillation</b>: o-nitrophenol is steam volatile. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Explain the effect of electron-withdrawing and electron-donating groups on the acidity of phenol. Arrange: phenol, o-nitrophenol, 2,4,6-trinitrophenol, p-methylphenol in increasing acidity.", n: 9 },
    { t: "T2 · Williamson", m: 2, c: "Write the Williamson synthesis of ethoxyethane.", n: 1 },
    { t: "T3 · MCQ", m: 1, c: "3° alcohols with Lucas reagent: (a) turbidity at once (b) turbidity in 5 min (c) no turbidity (d) violet colour" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Phenol is more acidic than ethanol. R: Phenoxide ion is stabilised by resonance. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Product", m: 1, c: "Give the product of heating phenol with zinc dust.", n: 1 }
  ],
  key: [
    "<b>T1</b> EWG stabilise phenoxide (more acidic); EDG destabilise. <b>p-methylphenol &lt; phenol &lt; o-nitrophenol &lt; 2,4,6-trinitrophenol</b>.",
    "<b>T2</b> <b>C₂H₅ONa + C₂H₅Br → C₂H₅OC₂H₅ + NaBr</b>.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> <b>Benzene</b>."
  ]
}
});
