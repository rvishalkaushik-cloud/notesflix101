/* Printable packs · Class XII Chemistry · Ch 8 Aldehydes, Ketones and Carboxylic Acids. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "8", subject: "Chemistry", title: "Aldehydes, Ketones and Carboxylic Acids",
...PR.num,
passMeta: "Free printable CBSE Class XII Chemistry Chapter 8 Aldehydes, Ketones and Carboxylic Acids pack for weak students: named reactions (Rosenmund, Stephen, Etard, Clemmensen, aldol, Cannizzaro, HVZ), distinguishing tests and acidity.",
topMeta: "Free printable CBSE Class XII Chemistry Aldehydes, Ketones and Carboxylic Acids pack for full marks: nucleophilic addition reactivity, identification problems, conversions, acidity order, traps and HOTS questions with answer key.",
passCard: "For students who find Chemistry hard: about 4 pages. All named reactions, tests and acidity rules as tables, solved questions (incl. a 5-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: reactivity reasons, identification problems, conversions and acidity order, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.chemPass,
  pages: 4,
  lead: "This chapter carries about <b>8 marks</b>, the most in organic chemistry. Learn the <b>named reactions table</b>, the <b>three tests</b> (Tollens', Fehling's, iodoform) and the <b>acidity rules</b>.",
  topics: [
    { h: "Preparation (named reactions)", html: T(["Reaction", "Change"], [
        ["Rosenmund", "RCOCl + H₂ (Pd/BaSO₄) → RCHO"],
        ["Stephen", "RCN + SnCl₂/HCl, then H₃O⁺ → RCHO"],
        ["Etard", "Toluene + CrO₂Cl₂, then H₃O⁺ → benzaldehyde"],
        ["Friedel–Crafts acylation", "Benzene + CH₃COCl (AlCl₃) → acetophenone"]
      ]) },
    { h: "Reactions of aldehydes and ketones", html: T(["Reaction", "Change"], [
        ["Clemmensen", "C=O → CH₂ (Zn–Hg/conc. HCl)"],
        ["Wolff–Kishner", "C=O → CH₂ (NH₂NH₂, then KOH/glycol, heat)"],
        ["Aldol", "Aldehyde/ketone with α-H + dil. NaOH → β-hydroxy carbonyl → α,β-unsaturated"],
        ["Cannizzaro", "No α-H + conc. NaOH → alcohol + carboxylate salt"],
        ["Nucleophilic addition", "HCHO > CH₃CHO > CH₃COCH₃ (steric + electronic)"]
      ]) },
    { h: "Tests", html: T(["Test", "Positive for"], [
        ["Tollens' (silver mirror)", "All aldehydes"],
        ["Fehling's (red ppt)", "Aliphatic aldehydes (not benzaldehyde)"],
        ["Iodoform (yellow CHI₃)", "CH₃CO– compounds (and CH₃CH(OH)–)"],
        ["2,4-DNP (orange ppt)", "Aldehydes and ketones"],
        ["NaHCO₃ (effervescence)", "Carboxylic acids"]
      ]) },
    { h: "Carboxylic acids", html: T(["Item", "Detail"], [
        ["HVZ", "RCH₂COOH + X₂/red P → RCHXCOOH"],
        ["Decarboxylation", "RCOONa + NaOH/CaO → R–H"],
        ["Acidity", "Electron-withdrawing groups increase it: CF₃COOH > CCl₃COOH > CH₃COOH"],
        ["High boiling point", "Exist as H-bonded dimers"]
      ]) }
  ],
  facts: [
    "<b>Ketones do not</b> reduce Tollens' or Fehling's reagent.",
    "Ethanal is the <b>only aldehyde</b> that gives the iodoform test.",
    "Carboxylic acids are <b>stronger</b> acids than phenols.",
    "The C=O carbon of –COOH does not give typical nucleophilic addition (resonance).",
    "Benzoic acid nitration gives the <b>meta</b> product."
  ],
  solved: [
    { t: "Solved 1 · Cannizzaro", m: 1, c: "Ethanal, methanal and propanone.",
      q: "Which undergoes the Cannizzaro reaction?",
      a: ["<b>Methanal</b>: it has no α-hydrogen. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Distinguish", m: 2, c: "Ethanal and propanone.",
      q: "Give one test to tell them apart.",
      a: ["<b>Tollens' reagent</b>: ethanal gives a silver mirror; propanone does not. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Acidity", m: 3, c: "CH₃COOH, ClCH₂COOH, FCH₂COOH.",
      q: "Arrange in increasing acidity with a reason.",
      a: ["<b>CH₃COOH &lt; ClCH₂COOH &lt; FCH₂COOH</b>. <span class=\"mk\">(1½)</span>", "Halogens withdraw electrons (–I effect), stabilising the carboxylate ion; F is the most electronegative. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 4 · Named reactions (5 marks)", m: 5, c: "Aldehydes and ketones.",
      q: "Write equations for (a) aldol condensation of ethanal (b) Cannizzaro reaction of benzaldehyde (c) Clemmensen reduction of propanone. Why do aldehydes react faster than ketones in nucleophilic addition?",
      a: ["(a) 2CH₃CHO (dil. NaOH) → CH₃CH(OH)CH₂CHO; heat → <b>CH₃CH=CHCHO</b> (but-2-enal). <span class=\"mk\">(1½)</span>",
        "(b) 2C₆H₅CHO + conc. NaOH → <b>C₆H₅CH₂OH + C₆H₅COONa</b>. <span class=\"mk\">(1)</span>",
        "(c) CH₃COCH₃ + Zn–Hg/conc. HCl → <b>CH₃CH₂CH₃</b>. <span class=\"mk\">(1)</span>",
        "Ketones have two alkyl groups: more <b>steric hindrance</b> and more <b>+I effect</b>, so the carbonyl carbon is less electrophilic. <span class=\"mk\">(1½)</span>"] }
  ],
  mcq: [
    "Rosenmund reduction converts: (a) RCN → RCHO (b) RCOCl → RCHO (c) RCHO → RCH₂OH (d) RCOOH → RCH₃",
    "Etard reaction uses: (a) CrO₂Cl₂ (b) KMnO₄ (c) SnCl₂ (d) Pd/BaSO₄",
    "Most reactive towards nucleophilic addition: (a) HCHO (b) CH₃CHO (c) CH₃COCH₃ (d) C₆H₅COCH₃",
    "Gives the iodoform test: (a) methanal (b) propanal (c) propanone (d) benzaldehyde"
  ],
  practice: [
    { t: "P1 · Name it", m: 1, c: "Name the reaction: RCOCl + H₂ → RCHO + HCl (Pd/BaSO₄).", n: 1 },
    { t: "P2 · Boiling point", m: 2, c: "Why do carboxylic acids boil higher than alcohols of similar mass?", n: 2 },
    { t: "P3 · Distinguish", m: 2, c: "Give a test to distinguish benzaldehyde and acetophenone.", n: 2 },
    { t: "P4 · HVZ", m: 1, c: "Give the product of CH₃COOH with Cl₂/red P.", n: 1 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Convert: (a) propanone to propane (b) ethanoyl chloride to ethanal (c) toluene to benzaldehyde (d) sodium ethanoate to methane (e) ethanal to but-2-enal.", n: 9 }
  ],
  key: [
    "<b>P1</b> <b>Rosenmund reduction</b>.",
    "<b>P2</b> They form <b>H-bonded dimers</b>.",
    "<b>P3</b> Iodoform: acetophenone gives yellow ppt (or Tollens': benzaldehyde gives silver mirror).",
    "<b>P4</b> <b>ClCH₂COOH</b>.",
    "<b>P5</b> (a) Clemmensen (b) Rosenmund (c) Etard (d) soda lime, heat (e) dil. NaOH then heat (aldol).",
    "<b>MCQs</b> 1 (b) · 2 (a) · 3 (a) · 4 (c)"
  ]
},
top: {
  ...PR.chemTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 8 marks: named reactions, tests, identification of an unknown compound and acidity.",
  weights: [
    ["Named reactions with conditions", "★★★", "Missing reagent or condition"],
    ["Identifying an unknown (C, H, O formula + tests)", "★★★", "Not writing the reactions that confirm it"],
    ["Distinguishing tests", "★★★", "Using Fehling's for benzaldehyde"],
    ["Acidity order", "★★", "Forgetting distance of the –I group"],
    ["Reactivity (nucleophilic addition)", "★★", "Only steric, not electronic reason"]
  ],
  defs: [
    "<b>Aldol condensation:</b> reaction of aldehydes or ketones with α-hydrogen in dilute alkali to form β-hydroxy carbonyl compounds.",
    "<b>Cannizzaro reaction:</b> self oxidation–reduction of aldehydes without α-hydrogen in concentrated alkali.",
    "<b>Clemmensen reduction:</b> reduction of C=O to CH₂ by zinc amalgam and conc. HCl.",
    "<b>HVZ reaction:</b> α-halogenation of carboxylic acids with X₂ and red phosphorus.",
    "<b>Decarboxylation:</b> loss of CO₂ from a carboxylic acid salt on heating with soda lime."
  ],
  traps: [
    ["Benzaldehyde gives a positive Fehling's test.", "<b>False.</b>"],
    ["Ethanal gives the iodoform test.", "<b>True.</b>"],
    ["Propanone undergoes Cannizzaro reaction.", "<b>False.</b> It has α-H."],
    ["Ketones are more reactive than aldehydes to nucleophiles.", "<b>False.</b>"],
    ["CF₃COOH is stronger than CH₃COOH.", "<b>True.</b>"],
    ["Carboxylic acids are weaker acids than phenols.", "<b>False.</b>"],
    ["Clemmensen and Wolff–Kishner both give C=O → CH₂.", "<b>True.</b>"],
    ["Benzoic acid nitration gives the para product.", "<b>False.</b> Meta."]
  ],
  extra: [
    { h: "Identification method", html: '<p>1. Use the formula and degree of unsaturation.<br>2. Tests: 2,4-DNP (+) ⇒ C=O; Tollens\' (+) ⇒ aldehyde; iodoform (+) ⇒ CH₃CO–; NaHCO₃ (+) ⇒ –COOH.<br>3. Write the structure, then <b>equations for each test</b>. Marks are given for the equations.</p>' }
  ],
  bad: "Aldehydes are more reactive because they are aldehydes.",
  good: "Aldehydes have <b>one</b> alkyl group: less <b>steric hindrance</b> to the incoming nucleophile and less <b>+I effect</b>, so the carbonyl carbon is <b>more electrophilic</b> than in ketones.",
  keywords: "carbonyl group · nucleophilic addition · Rosenmund · Stephen · Etard · Friedel–Crafts acylation · Clemmensen · Wolff–Kishner · aldol condensation · Cannizzaro · Tollens' test · Fehling's test · iodoform test · 2,4-DNP · HVZ · decarboxylation · –I effect · acidity.",
  hots: [
    { t: "H1 · Reactivity", m: 2, c: "Benzaldehyde vs propanal in nucleophilic addition.",
      q: "Which is less reactive? Why?",
      a: ["<b>Benzaldehyde</b>: the ring's resonance (+R) reduces the positive charge on the carbonyl carbon. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Unknown", m: 2, c: "A compound C₃H₆O gives the iodoform test but not Tollens' test.",
      q: "Identify it.",
      a: ["<b>Propanone</b>, CH₃COCH₃ (has CH₃CO–, is not an aldehyde). <span class=\"mk\">(2)</span>"] },
    { t: "H3 · –COOH carbon", m: 2, c: "The C=O of carboxylic acids.",
      q: "Why does it not give typical aldehyde/ketone reactions with 2,4-DNP?",
      a: ["The lone pair on –OH is <b>delocalised</b> into C=O by resonance, so the carbon is much less electrophilic. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Compound A (C₈H₈O) gives an orange ppt with 2,4-DNP and a yellow ppt with I₂/NaOH, but no silver mirror with Tollens'. On oxidation it gives benzoic acid. Identify A and write the reactions.", n: 9 },
    { t: "T2 · Wolff–Kishner", m: 2, c: "Write the Wolff–Kishner reduction of propanone.", n: 1 },
    { t: "T3 · MCQ", m: 1, c: "Fehling's test is negative for: (a) benzaldehyde (b) ethanal (c) propanal (d) methanal" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Methanal undergoes the Cannizzaro reaction. R: It has no α-hydrogen. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Strongest", m: 1, c: "Which is the strongest acid: CF₃COOH, CCl₃COOH, CH₃COOH?", n: 1 }
  ],
  key: [
    "<b>T1</b> A = <b>acetophenone, C₆H₅COCH₃</b>: 2,4-DNP hydrazone; iodoform gives CHI₃ + C₆H₅COONa; oxidation gives C₆H₅COOH.",
    "<b>T2</b> CH₃COCH₃ + NH₂NH₂ → hydrazone; KOH/ethylene glycol, heat → <b>CH₃CH₂CH₃</b>.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> <b>CF₃COOH</b>."
  ]
}
});
