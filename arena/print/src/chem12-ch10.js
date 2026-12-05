/* Printable packs · Class XII Chemistry · Ch 10 Biomolecules. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "10", subject: "Chemistry", title: "Biomolecules",
...PR.theory,
passMeta: "Free printable CBSE Class XII Chemistry Chapter 10 Biomolecules pack for weak students: carbohydrates, glucose structure, sucrose, starch and cellulose, amino acids and proteins, denaturation, vitamins and nucleic acids.",
topMeta: "Free printable CBSE Class XII Chemistry Biomolecules pack for full marks: reactions proving glucose structure, anomers, invert sugar, protein structure levels, DNA vs RNA, vitamin deficiencies, traps and HOTS questions with answer key.",
passCard: "For students who find Chemistry hard: about 4 pages. Carbohydrates, proteins, vitamins and nucleic acids as tables, solved questions (incl. a 5-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: glucose reactions, anomers, invert sugar, protein structure, DNA vs RNA, vitamins, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.theoryPass,
  pages: 4,
  lead: "This chapter carries about <b>7 marks</b>, all theory. Learn the <b>glucose reactions</b>, <b>reducing vs non-reducing sugars</b>, <b>protein structure</b>, <b>vitamins</b> and <b>DNA vs RNA</b>.",
  topics: [
    { h: "Carbohydrates", html: T(["Type", "Examples"], [
        ["Monosaccharides", "Glucose, fructose"],
        ["Disaccharides", "Sucrose (glucose + fructose), maltose (2 glucose), lactose (glucose + galactose)"],
        ["Polysaccharides", "Starch (amylose + amylopectin), cellulose, glycogen"],
        ["Reducing sugars", "Free aldehyde/ketone group: glucose, maltose, lactose"],
        ["Non-reducing", "Sucrose (both reducing groups in the glycosidic bond)"]
      ]) },
    { h: "Glucose: reactions and structure", html: T(["Reaction", "Shows"], [
        ["HI, heat → n-hexane", "Six carbons in a straight chain"],
        ["NH₂OH → oxime; HCN → cyanohydrin", "C=O group"],
        ["Br₂ water → gluconic acid", "–CHO group"],
        ["Acetic anhydride → pentaacetate", "Five –OH groups"],
        ["HNO₃ → saccharic acid", "A 1° alcohol group (–CH₂OH)"]
      ]) },
    { h: "Proteins", html: T(["Level", "Meaning"], [
        ["Primary", "Sequence of amino acids (peptide bonds)"],
        ["Secondary", "α-helix or β-pleated sheet (H-bonds)"],
        ["Tertiary", "Overall folding (fibrous / globular)"],
        ["Quaternary", "Arrangement of several polypeptide chains"],
        ["Denaturation", "Loss of 2° and 3° structure (heat, pH); 1° stays"]
      ]) },
    { h: "Vitamins and nucleic acids", html: T(["Item", "Detail"], [
        ["Fat-soluble", "A, D, E, K (stored in body)"],
        ["Water-soluble", "B group, C (must be taken regularly)"],
        ["Deficiencies", "A: night blindness; C: scurvy; D: rickets; K: delayed clotting"],
        ["DNA", "Deoxyribose; A, G, C, T; double helix"],
        ["RNA", "Ribose; A, G, C, U; single strand"]
      ]) }
  ],
  facts: [
    "<b>Glycosidic linkage</b> joins monosaccharide units through an oxygen atom.",
    "α- and β-glucose are <b>anomers</b> (differ at C-1).",
    "Amino acids exist as <b>zwitterions</b> (H₃N⁺–CHR–COO⁻).",
    "<b>Essential amino acids</b> must come from food (e.g. valine, leucine).",
    "Base pairing in DNA: <b>A=T (2 H-bonds), G≡C (3 H-bonds)</b>."
  ],
  solved: [
    { t: "Solved 1 · Term", m: 1, c: "Disaccharides and polysaccharides.",
      q: "What is a glycosidic linkage?",
      a: ["The <b>oxide link (–O–)</b> joining two monosaccharide units. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Sucrose", m: 2, c: "Sucrose does not reduce Tollens' or Fehling's reagent.",
      q: "Why?",
      a: ["Its glycosidic bond joins <b>C-1 of glucose and C-2 of fructose</b>, the two reducing groups, so no free –CHO or C=O is left. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Denaturation", m: 3, c: "An egg is boiled.",
      q: "What happens to the egg-white protein? Which structure survives?",
      a: ["It is <b>denatured</b>: heat breaks H-bonds, so the globular protein unfolds and coagulates. <span class=\"mk\">(2)</span>", "The <b>primary structure</b> (amino acid sequence) stays intact. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Glucose structure (5 marks)", m: 5, c: "Open-chain structure of glucose.",
      q: "Give the reactions that show (a) a straight chain of six carbons (b) a –CHO group (c) five –OH groups (d) a 1° alcohol group. Give one fact the open-chain structure cannot explain.",
      a: ["(a) Glucose + HI, heat → <b>n-hexane</b>. <span class=\"mk\">(1)</span>",
        "(b) Br₂ water → <b>gluconic acid</b> (–CHO oxidised). <span class=\"mk\">(1)</span>",
        "(c) Acetic anhydride → <b>glucose pentaacetate</b>. <span class=\"mk\">(1)</span>",
        "(d) HNO₃ → <b>saccharic acid</b> (both ends oxidised). <span class=\"mk\">(1)</span>",
        "It does <b>not react with NaHSO₃</b> or give Schiff's test, and the pentaacetate does not react with NH₂OH: so glucose is mainly cyclic. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "Monomers of proteins: (a) glucose (b) α-amino acids (c) nucleotides (d) fatty acids",
    "Scurvy is caused by lack of vitamin: (a) A (b) C (c) D (d) K",
    "Sugar in DNA: (a) ribose (b) 2-deoxyribose (c) glucose (d) fructose",
    "Base found only in RNA: (a) thymine (b) uracil (c) adenine (d) guanine"
  ],
  practice: [
    { t: "P1 · Essential", m: 1, c: "What are essential amino acids? Give one example.", n: 2 },
    { t: "P2 · DNA vs RNA", m: 2, c: "Give two differences between DNA and RNA.", n: 3 },
    { t: "P3 · Zwitterion", m: 2, c: "What is a zwitterion? Write it for glycine.", n: 2 },
    { t: "P4 · Vitamins", m: 1, c: "Name two fat-soluble vitamins.", n: 1 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Describe the primary, secondary, tertiary and quaternary structures of proteins. What is denaturation? Differentiate amylose and amylopectin.", n: 9 }
  ],
  key: [
    "<b>P1</b> Amino acids not made by the body, e.g. <b>valine</b>.",
    "<b>P2</b> Deoxyribose vs ribose; thymine vs uracil (also double vs single strand).",
    "<b>P3</b> Dipolar ion with + and − charges: <b>H₃N⁺–CH₂–COO⁻</b>.",
    "<b>P4</b> <b>A and D</b> (also E, K).",
    "<b>P5</b> Levels as in the table; denaturation loses 2°/3°. Amylose: unbranched, water-soluble, α-1,4. Amylopectin: branched (α-1,6 too), insoluble.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.chemTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. Biomolecules carries about 7 marks: glucose reactions, sugars, protein structure, vitamins and nucleic acids.",
  weights: [
    ["Glucose reactions and structure", "★★★", "Missing the product names"],
    ["Proteins: structure and denaturation", "★★★", "Saying primary structure is lost"],
    ["Reducing vs non-reducing sugars", "★★★", "Calling sucrose reducing"],
    ["DNA vs RNA", "★★", "Wrong base for RNA"],
    ["Vitamins and deficiency diseases", "★★", "Swapping water- and fat-soluble"]
  ],
  defs: [
    "<b>Anomers:</b> cyclic forms of a sugar that differ only in configuration at C-1 (α and β).",
    "<b>Invert sugar:</b> the laevorotatory mixture of glucose and fructose formed by hydrolysis of sucrose.",
    "<b>Peptide bond:</b> the –CO–NH– amide link between two amino acids.",
    "<b>Denaturation:</b> loss of biological activity of a protein when its 2° and 3° structures are disrupted.",
    "<b>Nucleotide:</b> base + pentose sugar + phosphate."
  ],
  traps: [
    ["Sucrose is a reducing sugar.", "<b>False.</b>"],
    ["Denaturation breaks peptide bonds.", "<b>False.</b> Primary structure stays."],
    ["Vitamin C is fat-soluble.", "<b>False.</b> Water-soluble."],
    ["α- and β-glucose are anomers.", "<b>True.</b>"],
    ["RNA contains thymine.", "<b>False.</b> Uracil."],
    ["Cellulose is a polymer of β-D-glucose.", "<b>True.</b>"],
    ["G and C are joined by three hydrogen bonds.", "<b>True.</b>"],
    ["Maltose is non-reducing.", "<b>False.</b>"]
  ],
  extra: [
    { h: "Invert sugar", html: '<p>Sucrose is <b>dextrorotatory</b> (+66.5°). On hydrolysis it gives glucose (+52.5°) and fructose (−92.4°). Fructose\'s larger negative rotation makes the mixture <b>laevorotatory</b>, so the sign of rotation is "inverted".</p>' }
  ],
  bad: "Glucose has an aldehyde group because it is a sugar.",
  good: "Glucose is oxidised by <b>bromine water to gluconic acid</b>, a six-carbon acid, which shows a <b>–CHO</b> group; it also forms an <b>oxime</b> with NH₂OH, showing a C=O group.",
  keywords: "carbohydrate · monosaccharide · disaccharide · polysaccharide · reducing sugar · glycosidic linkage · anomers · invert sugar · amino acid · zwitterion · peptide bond · primary · secondary · tertiary · quaternary structure · denaturation · vitamin · nucleotide · DNA · RNA · base pairing.",
  hots: [
    { t: "H1 · Invert sugar", m: 2, c: "Hydrolysis of sucrose.",
      q: "Why is the product called invert sugar?",
      a: ["Sucrose is dextrorotatory; the glucose–fructose mixture is <b>laevorotatory</b>, so the sign of rotation inverts. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Vitamin C", m: 2, c: "Vitamin C must be eaten regularly, but vitamin A need not.",
      q: "Why?",
      a: ["Vitamin C is <b>water-soluble</b> and excreted in urine; vitamin A is <b>fat-soluble</b> and stored in the liver and fat. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · NaHSO₃", m: 2, c: "Glucose does not form an addition product with NaHSO₃.",
      q: "What does this suggest?",
      a: ["The –CHO group is <b>not free</b>: glucose exists mainly in a <b>cyclic hemiacetal</b> form. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Classify carbohydrates with one example each. Explain reducing and non-reducing sugars with examples. Name the products of hydrolysis of sucrose, maltose and lactose.", n: 9 },
    { t: "T2 · Peptide", m: 2, c: "Show the peptide bond in the dipeptide formed from glycine and alanine.", n: 2 },
    { t: "T3 · MCQ", m: 1, c: "Deficiency of vitamin D causes: (a) rickets (b) scurvy (c) night blindness (d) beri-beri" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Sucrose is a non-reducing sugar. R: Its glycosidic bond joins C-1 of glucose and C-2 of fructose. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · H-bonds", m: 1, c: "How many hydrogen bonds join G and C in DNA?", n: 1 }
  ],
  key: [
    "<b>T1</b> Mono (glucose), di (sucrose), poly (starch). Reducing: free –CHO/C=O (glucose, maltose); non-reducing: sucrose. Sucrose → glucose + fructose; maltose → 2 glucose; lactose → glucose + galactose.",
    "<b>T2</b> H₂N–CH₂–<b>CO–NH</b>–CH(CH₃)–COOH (Gly-Ala).",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> <b>3</b>."
  ]
}
});
