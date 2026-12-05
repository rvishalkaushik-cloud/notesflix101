/* Printable packs · Class XII Biology · Ch 10 Biotechnology and its Applications. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "10", subject: "Biology", title: "Biotechnology and its Applications",
...PR.theory,
passMeta: "Free printable CBSE Class XII Biology Chapter 10 Biotechnology and its Applications pack for weak students: Bt cotton, RNA interference, genetically engineered insulin, gene therapy for ADA deficiency, molecular diagnosis, transgenic animals, GEAC and biopiracy.",
topMeta: "Free printable CBSE Class XII Biology Biotechnology Applications pack for full marks: cry genes and protoxin activation, RNAi against Meloidogyne incognita, insulin A and B chains, ADA gene therapy, ethical issues, traps and HOTS questions with answer key.",
passCard: "For students who find Biology hard: about 4 pages. Bt crops, RNAi, insulin, gene therapy and ethics as tables, solved questions (incl. a 5-mark Bt cotton question), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: Bt toxin action, RNAi, insulin production, gene therapy, transgenic animals and biopiracy, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.bioPass,
  pages: 4,
  lead: "This chapter carries about <b>5 marks</b>. Learn <b>Bt cotton</b>, <b>RNAi</b>, <b>insulin</b>, <b>ADA gene therapy</b> and the terms <b>GEAC</b> and <b>biopiracy</b>.",
  topics: [
    { h: "Agriculture", html: T(["Item", "Key fact"], [
        ["Bt toxin", "From Bacillus thuringiensis; cry genes (cryIAc, cryIIAb: cotton bollworm; cryIAb: corn borer)"],
        ["How it kills", "Inactive protoxin → alkaline gut pH activates it → binds midgut cells → pores → insect dies"],
        ["RNAi (pest-resistant tobacco)", "Nematode Meloidogyne incognita; sense and antisense RNA form dsRNA that silences its mRNA"],
        ["GM crop benefits", "Pest resistance, less pesticide, less post-harvest loss, better nutrition (Golden rice)"]
      ]) },
    { h: "Medicine", html: T(["Item", "Key fact"], [
        ["Insulin", "Two chains A and B linked by disulphide bridges; C-peptide removed in maturation"],
        ["GE insulin", "Eli Lilly (1983): A and B chains made separately in E. coli, then joined"],
        ["Gene therapy (1990)", "ADA deficiency: functional ADA cDNA into lymphocytes; periodic infusion"],
        ["Permanent cure", "ADA gene put into cells at early embryonic stages"],
        ["Molecular diagnosis", "PCR, ELISA, probes with autoradiography"]
      ]) },
    { h: "Transgenic animals", html: T(["Use", "Example"], [
        ["Study of disease / normal physiology", "Transgenic mice"],
        ["Biological products", "Rosie the cow (1997): milk with human α-lactalbumin"],
        ["Vaccine and chemical safety testing", "Transgenic mice instead of monkeys"]
      ]) },
    { h: "Ethics", html: T(["Term", "Meaning"], [
        ["GEAC", "Genetic Engineering Appraisal Committee: decides on GM research and release in India"],
        ["Biopiracy", "Using bio-resources or traditional knowledge without authorisation or compensation"],
        ["Example", "Basmati rice patent (1997) by an American company"]
      ]) }
  ],
  facts: [
    "Bt toxin does <b>not</b> kill the bacterium because it is stored as an <b>inactive protoxin</b>.",
    "<b>Golden rice</b> is rich in vitamin A (β-carotene).",
    "Proinsulin contains an extra <b>C-peptide</b>.",
    "The first gene therapy patient was a <b>4-year-old girl</b> with ADA deficiency (1990).",
    "India has about <b>27 documented varieties of basmati</b> and 2 lakh rice varieties."
  ],
  solved: [
    { t: "Solved 1 · Cry", m: 1, c: "Bt cotton.",
      q: "Name the genes that protect cotton from bollworms.",
      a: ["<b>cryIAc and cryIIAb</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Insulin", m: 2, c: "Making human insulin by rDNA.",
      q: "What was the main challenge, and how was it solved?",
      a: ["Insulin is made as <b>pro-insulin</b> with a C-peptide that must be removed. <span class=\"mk\">(1)</span>", "Eli Lilly made <b>chains A and B separately</b> in E. coli and joined them by <b>disulphide bonds</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · ADA", m: 3, c: "A child with severe combined immunodeficiency due to ADA deficiency.",
      q: "Describe the gene therapy and why it is not a permanent cure.",
      a: ["Lymphocytes from the patient are grown outside the body. <span class=\"mk\">(1)</span>", "A functional <b>ADA cDNA</b> is introduced (retroviral vector) and the cells are returned. <span class=\"mk\">(1)</span>", "Lymphocytes are not immortal, so <b>periodic infusion</b> is needed. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Bt cotton (5 marks)", m: 5, c: "Bt cotton.",
      q: "Explain how it resists pests and why the toxin does not harm the plant or the bacterium.",
      a: ["<b>Bacillus thuringiensis</b> makes Bt toxin (cry proteins); cry genes are put into cotton. <span class=\"mk\">(1)</span>",
        "The toxin exists as an <b>inactive protoxin</b>, so it harms neither the bacterium nor the plant. <span class=\"mk\">(1)</span>",
        "In the insect gut, the <b>alkaline pH</b> dissolves the crystals and activates the toxin. <span class=\"mk\">(1½)</span>",
        "Active toxin binds <b>midgut epithelial cells</b>, makes pores, causes swelling and lysis; the insect dies. <span class=\"mk\">(1½)</span>"] }
  ],
  mcq: [
    "RNAi was used against: (a) Meloidogyne incognita (b) bollworm (c) corn borer (d) aphids",
    "Rosie the cow produced milk with: (a) human insulin (b) human α-lactalbumin (c) vitamin A (d) ADA",
    "Bt toxin is activated by: (a) acidic pH (b) alkaline pH (c) light (d) heat",
    "Indian body that approves GM organisms: (a) GEAC (b) ICMR (c) WHO (d) IARI"
  ],
  practice: [
    { t: "P1 · Biopiracy", m: 1, c: "Define biopiracy.", n: 1 },
    { t: "P2 · RNAi", m: 2, c: "How does RNAi protect tobacco from nematodes?", n: 2 },
    { t: "P3 · Transgenic", m: 2, c: "Give two uses of transgenic animals.", n: 2 },
    { t: "P4 · Golden rice", m: 1, c: "What is special about Golden rice?", n: 1 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Describe the production of human insulin by rDNA technology. Explain the process and purpose of gene therapy for ADA deficiency.", n: 9 }
  ],
  key: [
    "<b>P1</b> Use of bio-resources by companies without proper authorisation or compensation.",
    "<b>P2</b> Nematode-specific genes put in via Agrobacterium make <b>dsRNA</b> that silences the nematode's mRNA; the parasite cannot survive.",
    "<b>P3</b> Study of disease; making biological products; vaccine and chemical safety testing.",
    "<b>P4</b> Rich in <b>vitamin A</b> (β-carotene).",
    "<b>P5</b> Separate DNA for A and B chains into E. coli plasmids, produce, extract, join by disulphide bonds. ADA: lymphocytes + ADA cDNA, returned; periodic; early embryo for a permanent cure.",
    "<b>MCQs</b> 1 (a) · 2 (b) · 3 (b) · 4 (a)"
  ]
},
top: {
  ...PR.bioTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 5 marks: Bt crops, RNAi, insulin, gene therapy and ethics.",
  weights: [
    ["Bt cotton and protoxin", "★★★", "Saying the toxin is active in the bacterium"],
    ["RNAi", "★★★", "Not naming the nematode"],
    ["GE insulin", "★★★", "Forgetting the C-peptide"],
    ["Gene therapy (ADA)", "★★", "Not saying why it is not permanent"],
    ["GEAC, biopiracy, transgenics", "★★", "No example"]
  ],
  defs: [
    "<b>GMO:</b> an organism whose genes have been altered by manipulation.",
    "<b>RNA interference:</b> silencing of a specific mRNA by a complementary dsRNA.",
    "<b>Gene therapy:</b> correcting a gene defect by introducing a functional gene.",
    "<b>Transgenic animal:</b> an animal with a foreign gene in its DNA.",
    "<b>Biopiracy:</b> unauthorised use of bio-resources and traditional knowledge without benefit sharing."
  ],
  traps: [
    ["Bt toxin is active inside the bacterium.", "<b>False.</b> Inactive protoxin."],
    ["cryIAb controls corn borer.", "<b>True.</b>"],
    ["Insulin is made directly with C-peptide removed in E. coli.", "<b>False.</b> Chains made separately."],
    ["ADA deficiency gene therapy was first done in 1990.", "<b>True.</b>"],
    ["RNAi uses double-stranded RNA.", "<b>True.</b>"],
    ["Rosie's milk had human insulin.", "<b>False.</b> α-lactalbumin."],
    ["GEAC is an international body.", "<b>False.</b> Indian."],
    ["Golden rice is rich in vitamin A.", "<b>True.</b>"]
  ],
  extra: [
    { h: "RNAi in tobacco", html: '<p>Nematode-specific genes introduced by <b>Agrobacterium</b> produce both <b>sense and antisense RNA</b>. These pair into <b>dsRNA</b>, which binds and silences the nematode\'s mRNA. The parasite cannot survive in the transgenic host.</p>' }
  ],
  bad: "Bt toxin is poisonous to all insects and to the plant too.",
  good: "Bt toxin is an <b>inactive protoxin</b>; only the <b>alkaline gut</b> of specific insects activates it, so it is safe for the bacterium, the plant and humans.",
  keywords: "Bacillus thuringiensis · cry genes · protoxin · alkaline pH · midgut · RNA interference · Meloidogyne incognita · dsRNA · Agrobacterium · pro-insulin · C-peptide · Eli Lilly · ADA deficiency · gene therapy · cDNA · transgenic animals · α-lactalbumin · GEAC · biopiracy · Golden rice.",
  hots: [
    { t: "H1 · Safe for humans", m: 2, c: "People eat Bt brinjal-like crops.",
      q: "Why is Bt toxin not harmful to humans?",
      a: ["Our stomach is <b>acidic</b>, not alkaline, and our gut cells lack the <b>specific receptors</b> for the toxin. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Permanent cure", m: 2, c: "Doctors want a lifelong cure for ADA deficiency.",
      q: "What would they do?",
      a: ["Introduce the ADA gene into <b>bone-marrow / early embryonic cells</b> so all descendant cells carry it. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Early diagnosis", m: 2, c: "A doctor suspects HIV before symptoms appear.",
      q: "Which technique detects very low amounts of viral DNA/RNA?",
      a: ["<b>PCR</b>: amplifies tiny amounts of nucleic acid. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Explain RNAi for pest-resistant tobacco. Describe three uses of transgenic animals and two ethical concerns of GM organisms.", n: 9 },
    { t: "T2 · Basmati", m: 1, c: "Give one example of biopiracy related to India.", n: 1 },
    { t: "T3 · MCQ", m: 1, c: "Pro-insulin differs from insulin by having: (a) C-peptide (b) A chain (c) B chain (d) disulphide bonds" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Bt toxin does not kill the bacterium. R: The toxin exists as an inactive protoxin. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Gene", m: 1, c: "Which gene product controls the cotton bollworm?", n: 1 }
  ],
  key: [
    "<b>T1</b> dsRNA silencing of nematode mRNA; disease study, biological products, safety testing; ecological risk, biopiracy, animal welfare.",
    "<b>T2</b> <b>Basmati rice</b> patent by an American company (1997).",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> <b>cryIAc</b> (and cryIIAb)."
  ]
}
});
