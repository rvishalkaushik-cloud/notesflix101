/* Printable packs · Class XII Biology · Ch 9 Biotechnology: Principles and Processes. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "9", subject: "Biology", title: "Biotechnology: Principles and Processes",
...PR.theory,
passMeta: "Free printable CBSE Class XII Biology Chapter 9 Biotechnology Principles and Processes pack for weak students: restriction enzymes, vectors and pBR322, selectable markers, competent hosts, gel electrophoresis, PCR and bioreactors.",
topMeta: "Free printable CBSE Class XII Biology Biotechnology Principles pack for full marks: pBR322 diagram, insertional inactivation and blue-white selection, steps of recombinant DNA technology, PCR cycles, traps and HOTS questions with answer key.",
passCard: "For students who find Biology hard: about 4 pages. Tools, vectors, gel electrophoresis and PCR as tables, solved questions (incl. a 5-mark pBR322 question), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: pBR322, insertional inactivation, rDNA steps, PCR and downstream processing, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.bioPass,
  pages: 4,
  lead: "This chapter carries about <b>6 marks</b>. Learn the <b>tools</b> (enzymes, vectors, host), the <b>pBR322 diagram</b>, <b>gel electrophoresis</b> and the <b>three PCR steps</b>.",
  topics: [
    { h: "Tools", html: T(["Tool", "Key fact"], [
        ["Restriction endonuclease", "Cuts at a palindromic site; EcoRI: GAATTC, sticky ends"],
        ["DNA ligase", "Joins DNA fragments"],
        ["Vector", "Carries the gene; needs ori, selectable marker, cloning sites"],
        ["Competent host", "CaCl₂ treatment + heat shock (42 °C), or microinjection, gene gun"]
      ]) },
    { h: "pBR322", html: T(["Part", "Role"], [
        ["ori", "Starts replication; controls copy number"],
        ["amp^R, tet^R", "Antibiotic resistance genes (selectable markers)"],
        ["BamHI site in tet^R", "Insert here ⇒ tetracycline resistance lost"],
        ["rop", "Codes for proteins in plasmid replication"]
      ]) },
    { h: "Gel electrophoresis", html: T(["Step", "Detail"], [
        ["Matrix", "Agarose gel"],
        ["Movement", "DNA (negative) moves to the anode; smaller fragments move farther"],
        ["Seeing bands", "Ethidium bromide + UV light (orange bands)"],
        ["Elution", "Cut out band and extract DNA"]
      ]) },
    { h: "PCR", html: T(["Step", "Temperature / action"], [
        ["Denaturation", "~94 °C: strands separate"],
        ["Annealing", "~55 °C: primers bind"],
        ["Extension", "~72 °C: Taq polymerase builds new strands"],
        ["Copies", "2ⁿ after n cycles"]
      ]) }
  ],
  facts: [
    "EcoRI: <b>E</b>scherichia (genus), <b>co</b>li (species), <b>R</b>Y13 (strain), <b>I</b> (first found).",
    "A vector should have <b>one recognition site</b> for the chosen enzyme.",
    "<b>Taq polymerase</b> (from Thermus aquaticus) is heat-stable.",
    "<b>Blue-white selection</b>: insert in lacZα ⇒ white (recombinant) colonies.",
    "Bioreactors: <b>stirred-tank</b> type mixes and supplies oxygen; then downstream processing."
  ],
  solved: [
    { t: "Solved 1 · EcoRI", m: 1, c: "A restriction enzyme from E. coli.",
      q: "Write the recognition sequence of EcoRI.",
      a: ["<b>5′-GAATTC-3′</b> (cuts between G and A). <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Electrophoresis", m: 2, c: "Gel electrophoresis.",
      q: "Why does DNA move towards the anode, and which fragments move farthest?",
      a: ["DNA is <b>negatively charged</b> (phosphate groups); <b>smaller fragments</b> move farther through the gel. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · PCR", m: 3, c: "Polymerase chain reaction.",
      q: "Name its three steps and what happens in each.",
      a: ["<b>Denaturation</b>: heat separates the strands. <span class=\"mk\">(1)</span>", "<b>Annealing</b>: primers bind to each strand. <span class=\"mk\">(1)</span>", "<b>Extension</b>: Taq polymerase extends the primers. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · pBR322 (5 marks)", m: 5, c: "The vector pBR322.",
      q: "Draw and label it. Explain how insertional inactivation helps to pick recombinants.",
      a: ["Diagram: ori, rop, amp^R, tet^R; sites EcoRI, BamHI, SalI, PstI, PvuI, ClaI, HindIII. <span class=\"mk\">(2)</span>",
        "Insert the gene at the <b>BamHI site in tet^R</b>; tet^R is inactivated. <span class=\"mk\">(1)</span>",
        "Recombinants grow on <b>ampicillin</b> but <b>not on tetracycline</b>; non-recombinants grow on both. <span class=\"mk\">(1)</span>",
        "Replica plating identifies them (or blue-white selection with lacZα). <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "Taq polymerase is obtained from: (a) E. coli (b) Thermus aquaticus (c) Agrobacterium (d) yeast",
    "'Molecular scissors' are: (a) ligases (b) restriction endonucleases (c) polymerases (d) helicases",
    "DNA bands in gels are seen using: (a) iodine (b) ethidium bromide and UV (c) safranin (d) X-rays",
    "Copy number of a plasmid is controlled by: (a) ori (b) amp^R (c) rop only (d) tet^R"
  ],
  practice: [
    { t: "P1 · Palindrome", m: 1, c: "What is a palindromic sequence? Give one example.", n: 2 },
    { t: "P2 · Competent", m: 2, c: "How are bacterial cells made competent to take up DNA?", n: 2 },
    { t: "P3 · Downstream", m: 2, c: "What is downstream processing?", n: 2 },
    { t: "P4 · Elution", m: 1, c: "What is elution?", n: 1 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "List and explain the steps of recombinant DNA technology.", n: 9 }
  ],
  key: [
    "<b>P1</b> Reads the same on both strands in the 5′→3′ direction: <b>GAATTC / CTTAAG</b>.",
    "<b>P2</b> Treat with <b>CaCl₂</b>, chill on ice, <b>heat shock at 42 °C</b>, back on ice.",
    "<b>P3</b> Separation, purification and formulation of the product, with quality testing.",
    "<b>P4</b> Extraction of DNA bands from the gel.",
    "<b>P5</b> Isolate DNA → cut with restriction enzyme → amplify gene (PCR) → ligate into vector → transfer into host → culture and extract product.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (a)"
  ]
},
top: {
  ...PR.bioTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 6 marks: pBR322 and selection, PCR, gel electrophoresis and rDNA steps.",
  weights: [
    ["pBR322 and insertional inactivation", "★★★", "Saying recombinants grow on tetracycline"],
    ["PCR", "★★★", "Missing the role of Taq"],
    ["Gel electrophoresis", "★★★", "DNA moving to cathode"],
    ["Steps of rDNA technology", "★★", "Wrong order"],
    ["Restriction enzymes", "★★", "Not explaining sticky ends"]
  ],
  defs: [
    "<b>Restriction endonuclease:</b> an enzyme that cuts DNA at a specific recognition sequence.",
    "<b>Sticky ends:</b> single-stranded overhangs that pair with complementary ends.",
    "<b>Vector:</b> a DNA molecule that carries foreign DNA into a host and replicates there.",
    "<b>Selectable marker:</b> a gene that helps identify transformants, e.g. antibiotic resistance.",
    "<b>Insertional inactivation:</b> loss of function of a gene when foreign DNA is inserted into it."
  ],
  traps: [
    ["DNA moves to the cathode in electrophoresis.", "<b>False.</b> Anode."],
    ["Taq polymerase is heat-stable.", "<b>True.</b>"],
    ["Recombinants with insert in tet^R survive on tetracycline.", "<b>False.</b>"],
    ["White colonies in blue-white selection are recombinants.", "<b>True.</b>"],
    ["Ligase cuts DNA.", "<b>False.</b> Joins."],
    ["After 5 PCR cycles one DNA gives 32 copies.", "<b>True.</b>"],
    ["ori controls copy number.", "<b>True.</b>"],
    ["A vector should have many sites for the same enzyme.", "<b>False.</b> One."]
  ],
  extra: [
    { h: "Blue-white selection", html: '<p>Vector carries <b>lacZα</b> (β-galactosidase) in which the gene is inserted. On a plate with a chromogenic substrate (X-gal): non-recombinants make β-galactosidase and give <b>blue</b> colonies; recombinants lose it and stay <b>white</b>.</p>' }
  ],
  bad: "Recombinant colonies grow on both ampicillin and tetracycline.",
  good: "With the insert in <b>tet^R</b>, recombinants are <b>ampicillin-resistant but tetracycline-sensitive</b>: they grow on ampicillin plates but <b>not</b> on tetracycline plates (found by replica plating).",
  keywords: "restriction endonuclease · palindrome · sticky ends · DNA ligase · cloning vector · ori · selectable marker · pBR322 · insertional inactivation · blue-white selection · competent host · heat shock · gel electrophoresis · ethidium bromide · elution · PCR · Taq polymerase · bioreactor · downstream processing.",
  hots: [
    { t: "H1 · One site", m: 2, c: "A vector has two EcoRI sites.",
      q: "Why is this a problem?",
      a: ["Cutting would give <b>several fragments</b> and lose part of the vector; cloning becomes hard. One site is preferred. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Selection", m: 2, c: "A gene is inserted at the BamHI site of pBR322.",
      q: "How will you find the recombinants?",
      a: ["Recombinants grow on <b>ampicillin</b> but not <b>tetracycline</b> (tet^R inactivated). <span class=\"mk\">(2)</span>"] },
    { t: "H3 · PCR count", m: 1, c: "One DNA molecule goes through 30 PCR cycles.",
      q: "About how many copies are made?",
      a: ["2³⁰ ≈ <b>10⁹</b>. <span class=\"mk\">(1)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Explain PCR with a labelled diagram of one cycle. Describe gel electrophoresis and how DNA bands are seen and recovered.", n: 9 },
    { t: "T2 · Name", m: 1, c: "What do the letters in 'EcoRI' stand for?", n: 1 },
    { t: "T3 · MCQ", m: 1, c: "Taq polymerase is: (a) heat-stable (b) heat-sensitive (c) a ligase (d) a restriction enzyme" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: In blue-white selection, recombinant colonies are white. R: The insert inactivates the β-galactosidase gene. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · PCR", m: 1, c: "How many DNA molecules are made from one after 5 PCR cycles?", n: 1 }
  ],
  key: [
    "<b>T1</b> Denaturation, annealing, extension (Taq); agarose gel, DNA to anode, small fragments farther, ethidium bromide + UV, elution.",
    "<b>T2</b> Escherichia, coli, strain RY13, first enzyme.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> <b>32</b>."
  ]
}
});
