/* Printable packs · Class XII Biology · Ch 1 Sexual Reproduction in Flowering Plants. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "1", subject: "Biology", title: "Sexual Reproduction in Flowering Plants",
...PR.theory,
passMeta: "Free printable CBSE Class XII Biology Chapter 1 Sexual Reproduction in Flowering Plants pack for weak students: anther and pollen, embryo sac, pollination and outbreeding devices, double fertilisation, endosperm, apomixis.",
topMeta: "Free printable CBSE Class XII Biology Sexual Reproduction in Flowering Plants pack for full marks: labelled embryo sac and anther diagrams, ploidy questions, double fertilisation, outbreeding devices, traps and HOTS questions with answer key.",
passCard: "For students who find Biology hard: about 4 pages. Anther, pollen, embryo sac, pollination and double fertilisation as tables, solved questions (incl. a 5-mark diagram question), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: labelled diagrams, ploidy questions, double fertilisation, outbreeding devices, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.bioPass,
  pages: 4,
  lead: "This chapter carries about <b>7 marks</b>. Learn the <b>embryo sac diagram</b>, <b>anther wall layers</b>, the <b>types of pollination</b> and <b>double fertilisation</b>.",
  topics: [
    { h: "Male side", html: T(["Part", "Key fact"], [
        ["Anther wall (outside → in)", "Epidermis, endothecium, middle layers, tapetum"],
        ["Tapetum", "Nourishes developing pollen"],
        ["Microsporogenesis", "Microspore mother cell (2n) → meiosis → tetrad of microspores (n)"],
        ["Pollen wall", "Exine (sporopollenin, germ pores) + intine (cellulose, pectin)"],
        ["Mature pollen", "Vegetative cell (large) + generative cell (small)"]
      ]) },
    { h: "Female side", html: T(["Part", "Key fact"], [
        ["Megasporogenesis", "Megaspore mother cell → meiosis → 4 megaspores; 1 functional"],
        ["Embryo sac (Polygonum type)", "Monosporic; 7-celled, 8-nucleate"],
        ["Micropylar end", "Egg apparatus: egg + 2 synergids (filiform apparatus)"],
        ["Centre", "Central cell with 2 polar nuclei"],
        ["Chalazal end", "3 antipodals"]
      ]) },
    { h: "Pollination", html: T(["Type", "Meaning"], [
        ["Autogamy", "Same flower (cleistogamous flowers: assured seed set)"],
        ["Geitonogamy", "Another flower of the same plant (genetically like autogamy)"],
        ["Xenogamy", "Flower of a different plant (genetic variation)"],
        ["Outbreeding devices", "Pollen and stigma mature at different times; self-incompatibility; unisexual flowers"]
      ]) },
    { h: "Double fertilisation", html: T(["Event", "Result"], [
        ["Syngamy", "Male gamete + egg → zygote (2n)"],
        ["Triple fusion", "Male gamete + 2 polar nuclei → PEN (3n)"],
        ["PEN", "Develops into endosperm"],
        ["Zygote", "Develops into embryo"]
      ]) }
  ],
  facts: [
    "<b>Sporopollenin</b> is very resistant, so pollen is preserved as fossils.",
    "Coconut water is <b>free-nuclear endosperm</b>; the white kernel is cellular endosperm.",
    "<b>Apomixis</b>: seeds formed without fertilisation (clones of the parent).",
    "<b>Parthenocarpy</b>: fruit without fertilisation (seedless), e.g. banana.",
    "Artificial hybridisation uses <b>emasculation</b> and <b>bagging</b>."
  ],
  solved: [
    { t: "Solved 1 · Ploidy", m: 1, c: "Primary endosperm nucleus.",
      q: "What is its ploidy?",
      a: ["<b>Triploid (3n)</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Tapetum", m: 2, c: "Anther wall layers.",
      q: "Which layer nourishes the pollen? Give one feature of its cells.",
      a: ["<b>Tapetum</b>; its cells have dense cytoplasm and are often <b>multinucleate</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Cleistogamy", m: 3, c: "Some plants produce flowers that never open.",
      q: "Name them. Give one advantage and one disadvantage.",
      a: ["<b>Cleistogamous</b> flowers (e.g. Viola, Oxalis). <span class=\"mk\">(1)</span>", "Advantage: <b>assured seed set</b> even without pollinators. <span class=\"mk\">(1)</span>", "Disadvantage: only self-pollination, so <b>no genetic variation</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Embryo sac (5 marks)", m: 5, c: "A mature embryo sac of an angiosperm.",
      q: "Draw a labelled diagram and explain double fertilisation.",
      a: ["Diagram: micropylar end with egg, 2 synergids (filiform apparatus); central cell with 2 polar nuclei; 3 antipodals at chalazal end. <span class=\"mk\">(2)</span>",
        "Pollen tube enters a synergid and releases two male gametes. <span class=\"mk\">(1)</span>",
        "One fuses with the egg: <b>syngamy</b> → zygote (2n). <span class=\"mk\">(1)</span>",
        "The other fuses with the two polar nuclei: <b>triple fusion</b> → PEN (3n). Two fusions = double fertilisation. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "Exine of pollen is made of: (a) cellulose (b) sporopollenin (c) pectin (d) lignin",
    "Geitonogamy is genetically similar to: (a) xenogamy (b) autogamy (c) apomixis (d) cross-pollination",
    "Triple fusion produces: (a) zygote (b) PEN (c) embryo (d) seed coat",
    "A typical embryo sac is: (a) 8-celled, 7-nucleate (b) 7-celled, 8-nucleate (c) 7-celled, 7-nucleate (d) 8-celled, 8-nucleate"
  ],
  practice: [
    { t: "P1 · Meiosis count", m: 1, c: "How many meiotic divisions are needed to form 100 pollen grains?", n: 1 },
    { t: "P2 · Apomixis", m: 2, c: "Define apomixis. Why is it useful to farmers growing hybrid seeds?", n: 2 },
    { t: "P3 · Outbreeding", m: 2, c: "Give two outbreeding devices.", n: 2 },
    { t: "P4 · Chromosomes", m: 1, c: "A meiocyte has 24 chromosomes. How many are in the endosperm?", n: 1 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Draw a labelled T.S. of a young anther. Describe microsporogenesis and the structure of a mature pollen grain.", n: 9 }
  ],
  key: [
    "<b>P1</b> Each meiosis gives 4 ⇒ <b>25</b>.",
    "<b>P2</b> Seeds without fertilisation; hybrid traits do not segregate, so farmers need not buy new seed every year.",
    "<b>P3</b> Different maturing times of pollen and stigma; self-incompatibility (also unisexual flowers).",
    "<b>P4</b> n = 12 ⇒ endosperm 3n = <b>36</b>.",
    "<b>P5</b> Layers: epidermis, endothecium, middle layers, tapetum. MMC → meiosis → tetrad → pollen with exine (germ pores), intine, vegetative and generative cells.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.bioTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 7 marks: embryo sac or anther diagrams, double fertilisation, pollination and ploidy questions.",
  weights: [
    ["Embryo sac and double fertilisation", "★★★", "Wrong number of cells/nuclei"],
    ["Anther wall and pollen", "★★★", "Missing the tapetum label"],
    ["Pollination types and outbreeding devices", "★★★", "Calling geitonogamy cross-pollination genetically"],
    ["Ploidy of structures", "★★", "Endosperm as 2n"],
    ["Apomixis, polyembryony, parthenocarpy", "★★", "Mixing the three terms"]
  ],
  defs: [
    "<b>Double fertilisation:</b> syngamy and triple fusion together in an embryo sac.",
    "<b>Apomixis:</b> formation of seeds without fertilisation.",
    "<b>Polyembryony:</b> occurrence of more than one embryo in a seed (e.g. citrus).",
    "<b>Self-incompatibility:</b> a genetic mechanism that prevents pollen from fertilising ovules of the same plant.",
    "<b>Emasculation:</b> removal of anthers from a bisexual flower bud before they shed pollen."
  ],
  traps: [
    ["Geitonogamy brings genetically different pollen.", "<b>False.</b> Same plant."],
    ["Endosperm is triploid.", "<b>True.</b>"],
    ["Synergids have the filiform apparatus.", "<b>True.</b>"],
    ["Tapetum is the outermost layer of the anther wall.", "<b>False.</b> Innermost."],
    ["Apomictic seeds are clones of the mother.", "<b>True.</b>"],
    ["Parthenocarpic fruits contain seeds.", "<b>False.</b>"],
    ["Pollen is preserved as fossils due to sporopollenin.", "<b>True.</b>"],
    ["The embryo sac is 8-celled.", "<b>False.</b> 7-celled, 8-nucleate."]
  ],
  extra: [
    { h: "Ploidy at a glance", html: T(["Structure", "Ploidy"], [
        ["Microspore / pollen / egg / synergid / antipodal", "n"], ["Zygote / embryo / nucellus / integuments", "2n"], ["PEN / endosperm", "3n"]
      ]) }
  ],
  bad: "Double fertilisation means two pollen grains fertilise the ovule.",
  good: "One pollen tube brings <b>two male gametes</b>: one fuses with the <b>egg</b> (syngamy → 2n zygote), the other with the <b>two polar nuclei</b> (triple fusion → 3n PEN). The two fusions in one embryo sac are double fertilisation.",
  keywords: "microsporangium · tapetum · microsporogenesis · sporopollenin · germ pore · generative cell · megasporogenesis · Polygonum type · egg apparatus · filiform apparatus · autogamy · geitonogamy · xenogamy · self-incompatibility · syngamy · triple fusion · PEN · apomixis · polyembryony · parthenocarpy.",
  hots: [
    { t: "H1 · Coconut", m: 2, c: "Tender coconut water and kernel.",
      q: "What are they?",
      a: ["Coconut water is <b>free-nuclear endosperm</b>; the white kernel is <b>cellular endosperm</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Hybridisation", m: 3, c: "A breeder wants to cross two varieties of a bisexual flower.",
      q: "Explain emasculation and bagging and why each is done.",
      a: ["<b>Emasculation</b>: remove anthers from the bud before dehiscence to stop self-pollination. <span class=\"mk\">(1½)</span>", "<b>Bagging</b>: cover with butter paper to keep out unwanted pollen; dust chosen pollen on the stigma and re-bag. <span class=\"mk\">(1½)</span>"] },
    { t: "H3 · Fossils", m: 1, c: "Pollen grains are well preserved as fossils.",
      q: "Why?",
      a: ["Their exine has <b>sporopollenin</b>, which resists heat, acids, alkalis and enzymes. <span class=\"mk\">(1)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Explain autogamy, geitonogamy and xenogamy. Describe three devices that flowering plants use to prevent self-pollination.", n: 9 },
    { t: "T2 · Chromosomes", m: 2, c: "A leaf cell has 24 chromosomes. How many are in the zygote, endosperm and synergid?", n: 2 },
    { t: "T3 · MCQ", m: 1, c: "Filiform apparatus is found in: (a) synergids (b) antipodals (c) egg (d) central cell" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Geitonogamy is genetically similar to autogamy. R: In geitonogamy the pollen comes from the same plant. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Apomixis", m: 1, c: "How is an apomictic seedling related genetically to its parent?", n: 1 }
  ],
  key: [
    "<b>T1</b> Same flower / another flower on same plant / different plant. Devices: dichogamy (different maturing times), different positions of anther and stigma, self-incompatibility (also unisexual flowers).",
    "<b>T2</b> Zygote <b>24</b>, endosperm <b>36</b>, synergid <b>12</b>.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> <b>Genetically identical</b> (a clone)."
  ]
}
});
