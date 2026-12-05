/* Printable packs · Class XII Chemistry · Ch 6 Haloalkanes and Haloarenes. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "6", subject: "Chemistry", title: "Haloalkanes and Haloarenes",
...PR.num,
passMeta: "Free printable CBSE Class XII Chemistry Chapter 6 Haloalkanes and Haloarenes pack for weak students: preparation, Finkelstein and Swarts reactions, SN1 and SN2, elimination, Wurtz and Fittig reactions, reactivity of haloarenes.",
topMeta: "Free printable CBSE Class XII Chemistry Haloalkanes and Haloarenes pack for full marks: SN1 vs SN2 mechanisms, stereochemistry, Saytzeff rule, conversions, reasoning questions, traps and HOTS questions with answer key.",
passCard: "For students who find Chemistry hard: about 4 pages. Named reactions, SN1 vs SN2 and haloarene reactions as tables, solved questions (incl. a 5-mark mechanism question), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: SN1/SN2 mechanisms and stereochemistry, Saytzeff rule, conversions and reasons, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.chemPass,
  pages: 4,
  lead: "This chapter carries about <b>6 marks</b>. Learn the <b>named reactions</b>, <b>SN1 vs SN2</b> order and stereochemistry, and why <b>haloarenes resist nucleophilic substitution</b>.",
  topics: [
    { h: "Named reactions", html: T(["Reaction", "Equation"], [
        ["Finkelstein", "R–Cl + NaI → R–I + NaCl (dry acetone)"],
        ["Swarts", "CH₃Br + AgF → CH₃F + AgBr"],
        ["Wurtz", "2R–X + 2Na → R–R + 2NaX (dry ether)"],
        ["Wurtz–Fittig", "C₆H₅X + RX + 2Na → C₆H₅R + 2NaX"],
        ["Fittig", "2C₆H₅X + 2Na → C₆H₅–C₆H₅ + 2NaX"]
      ]) },
    { h: "Preparation of haloalkanes", html: T(["From", "Reagent"], [
        ["Alcohol", "SOCl₂ (best: SO₂, HCl escape), PCl₅, PBr₃, HX/ZnCl₂"],
        ["Alkene (Markovnikov)", "HBr → 2-bromo product"],
        ["Alkene (peroxide)", "HBr + peroxide → 1-bromo product (anti-Markovnikov)"]
      ]) },
    { h: "SN1 vs SN2", html: T(["Feature", "SN2", "SN1"], [
        ["Steps", "One (concerted)", "Two (carbocation)"],
        ["Order", "Second", "First"],
        ["Reactivity", "1° > 2° > 3°", "3° > 2° > 1°"],
        ["Stereochemistry", "Inversion", "Racemisation"],
        ["Favoured by", "Strong nucleophile, aprotic solvent", "Polar protic solvent"]
      ]) },
    { h: "Haloarenes", html: T(["Feature", "Reason / result"], [
        ["Less reactive to nucleophiles", "C–X has partial double bond (resonance); sp² carbon"],
        ["Electrophilic substitution", "Ortho and para directing (but deactivating)"],
        ["Activated by –NO₂ at o/p", "Nucleophilic substitution becomes easier"]
      ]) }
  ],
  facts: [
    "<b>Saytzeff rule</b>: in elimination, the more substituted alkene is the main product.",
    "KCN gives <b>nitrile</b> (R–CN); AgCN gives <b>isonitrile</b> (R–NC).",
    "Grignard reagents must be made in <b>dry ether</b> (they react with water).",
    "Chloroform is kept in dark bottles to stop formation of poisonous <b>phosgene</b>.",
    "p-Dichlorobenzene has a higher melting point than o/m isomers (symmetry, better packing)."
  ],
  solved: [
    { t: "Solved 1 · Name it", m: 1, c: "CH₃CH₂Cl + NaI → CH₃CH₂I + NaCl (dry acetone).",
      q: "Name the reaction.",
      a: ["<b>Finkelstein reaction</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Haloarenes", m: 2, c: "Chlorobenzene and chloroethane with aqueous NaOH.",
      q: "Why does chlorobenzene react much less readily?",
      a: ["Resonance gives the C–Cl bond <b>partial double-bond character</b>; also the carbon is sp² (shorter, stronger bond), and the phenyl cation is unstable. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Order", m: 3, c: "1-bromobutane, 2-bromobutane and 2-bromo-2-methylpropane.",
      q: "Arrange them in order of reactivity for SN1 and for SN2, with reasons.",
      a: ["SN1: <b>3° > 2° > 1°</b> (carbocation stability). <span class=\"mk\">(1½)</span>", "SN2: <b>1° > 2° > 3°</b> (less steric hindrance to backside attack). <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 4 · Mechanisms (5 marks)", m: 5, c: "(CH₃)₃CBr in water, and CH₃Br with OH⁻.",
      q: "Show the mechanism each follows and its stereochemical result.",
      a: ["(CH₃)₃CBr: <b>SN1</b>. Step 1 (slow): C–Br breaks to give (CH₃)₃C⁺. Step 2: H₂O attacks the planar carbocation, then H⁺ is lost. <span class=\"mk\">(2)</span>",
        "Attack from both faces ⇒ <b>racemisation</b> (for a chiral substrate). <span class=\"mk\">(½)</span>",
        "CH₃Br + OH⁻: <b>SN2</b>. OH⁻ attacks from the back as Br⁻ leaves, through a transition state with five groups around C. <span class=\"mk\">(2)</span>",
        "Result: <b>inversion of configuration</b> (Walden inversion). <span class=\"mk\">(½)</span>"] }
  ],
  mcq: [
    "Swarts reaction uses: (a) NaI (b) AgF (c) Na (d) KCN",
    "Major product of 2-bromobutane with alcoholic KOH: (a) but-1-ene (b) but-2-ene (c) butan-2-ol (d) butane",
    "Chlorobenzene with Cl₂/FeCl₃ gives: (a) m-dichlorobenzene (b) o- and p-dichlorobenzene (c) phenol (d) benzene",
    "A chiral molecule: (a) 2-chloropropane (b) 2-chlorobutane (c) chloromethane (d) 1-chlorobutane"
  ],
  practice: [
    { t: "P1 · Wurtz", m: 1, c: "Write the Wurtz reaction for bromoethane.", n: 1 },
    { t: "P2 · Solubility", m: 2, c: "Why are haloalkanes immiscible with water though they are polar?", n: 2 },
    { t: "P3 · KCN vs AgCN", m: 2, c: "Give the products of bromoethane with KCN and with AgCN.", n: 2 },
    { t: "P4 · Chirality", m: 2, c: "Which of 1-chlorobutane and 2-chlorobutane is chiral? Why?", n: 2 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Convert: (a) ethanol to bromoethane (b) propene to 1-bromopropane (c) chlorobenzene to biphenyl (d) bromoethane to ethanol (e) benzene to chlorobenzene.", n: 9 }
  ],
  key: [
    "<b>P1</b> 2C₂H₅Br + 2Na → C₄H₁₀ + 2NaBr (dry ether).",
    "<b>P2</b> Energy released by new attractions with water is less than that needed to break water's H-bonds.",
    "<b>P3</b> KCN: <b>C₂H₅CN</b> (propanenitrile); AgCN: <b>C₂H₅NC</b> (ethyl isocyanide).",
    "<b>P4</b> <b>2-chlorobutane</b>: C-2 has four different groups.",
    "<b>P5</b> (a) PBr₃ (b) HBr, peroxide (c) Na, dry ether (Fittig) (d) aq. KOH (e) Cl₂, FeCl₃.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.chemTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 6 marks: SN1/SN2, named reactions, conversions and reasoning.",
  weights: [
    ["SN1 vs SN2: order, mechanism, stereo", "★★★", "Swapping inversion and racemisation"],
    ["Named reactions", "★★★", "Missing dry acetone / dry ether"],
    ["Haloarene reactivity reasons", "★★★", "Only saying 'resonance'"],
    ["Elimination (Saytzeff)", "★★", "Choosing the less substituted alkene"],
    ["Conversions", "★★", "Wrong reagent (aq vs alc KOH)"]
  ],
  defs: [
    "<b>Nucleophilic substitution:</b> replacement of a leaving group by a nucleophile.",
    "<b>Chiral carbon:</b> a carbon bonded to four different groups.",
    "<b>Racemic mixture:</b> an equimolar mixture of two enantiomers; optically inactive.",
    "<b>Saytzeff rule:</b> in dehydrohalogenation the alkene with more alkyl groups on the double bond is preferred.",
    "<b>Enantiomers:</b> non-superimposable mirror images."
  ],
  traps: [
    ["aq. KOH with RX gives an alkene.", "<b>False.</b> Alcohol; alc. KOH gives alkene."],
    ["SN2 gives racemisation.", "<b>False.</b> Inversion."],
    ["3° halides react fastest by SN1.", "<b>True.</b>"],
    ["Chlorobenzene is meta directing.", "<b>False.</b> Ortho/para."],
    ["AgCN with RX gives isocyanide.", "<b>True.</b>"],
    ["2-chlorobutane is chiral.", "<b>True.</b>"],
    ["SOCl₂ is preferred because by-products are gases.", "<b>True.</b>"],
    ["Grignard reagents can be made in water.", "<b>False.</b>"]
  ],
  extra: [
    { h: "Reagent pairs to remember", html: T(["Reagent", "Gives"], [
        ["aq. KOH", "Alcohol (substitution)"], ["alc. KOH", "Alkene (elimination)"], ["KCN / AgCN", "Nitrile / isonitrile"], ["KNO₂ / AgNO₂", "Alkyl nitrite / nitroalkane"]
      ]) }
  ],
  bad: "Chlorobenzene is less reactive because of resonance.",
  good: "Resonance gives the C–Cl bond <b>partial double-bond character</b> (harder to break); the carbon is <b>sp²</b> (bond shorter and stronger); the <b>phenyl cation</b> is unstable; and the electron-rich ring <b>repels</b> the nucleophile.",
  keywords: "haloalkane · haloarene · Finkelstein · Swarts · Wurtz · Fittig · Wurtz–Fittig · SN1 · SN2 · carbocation · inversion · racemisation · chirality · enantiomers · Saytzeff rule · dehydrohalogenation · Grignard reagent · ortho-para directing.",
  hots: [
    { t: "H1 · Melting point", m: 2, c: "Dichlorobenzene isomers.",
      q: "Why does the para isomer melt higher than ortho and meta?",
      a: ["p-isomer is <b>symmetrical</b> and packs better in the crystal lattice. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Elimination", m: 2, c: "2-bromo-2-methylpropane and 1-bromobutane with alc. KOH.",
      q: "Which eliminates more easily? Why?",
      a: ["<b>2-bromo-2-methylpropane</b>: 3°, more β-hydrogens and forms a more substituted (stable) alkene. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Grignard", m: 2, c: "A student makes CH₃MgBr in moist ether.",
      q: "What goes wrong?",
      a: ["CH₃MgBr + H₂O → <b>CH₄</b> + Mg(OH)Br: the reagent is destroyed. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Compare SN1 and SN2 reactions under five headings, with one example of each.", n: 9 },
    { t: "T2 · Swarts", m: 2, c: "Write the Swarts reaction.", n: 1 },
    { t: "T3 · MCQ", m: 1, c: "Fastest SN2: (a) CH₃Br (b) (CH₃)₃CBr (c) (CH₃)₂CHBr (d) CH₃CH₂CH(Br)CH₃" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Nucleophilic substitution in chlorobenzene is difficult. R: The C–Cl bond has partial double-bond character due to resonance. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Storage", m: 1, c: "Why is chloroform stored in dark coloured, filled bottles?", n: 1 }
  ],
  key: [
    "<b>T1</b> Steps, order, reactivity order, stereochemistry, solvent (see table).",
    "<b>T2</b> <b>CH₃Br + AgF → CH₃F + AgBr</b>.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> Light and air oxidise it to poisonous <b>phosgene (COCl₂)</b>."
  ]
}
});
