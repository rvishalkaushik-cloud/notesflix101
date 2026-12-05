/* Printable packs · Class XII Biology · Ch 8 Microbes in Human Welfare. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "8", subject: "Biology", title: "Microbes in Human Welfare",
...PR.theory,
passMeta: "Free printable CBSE Class XII Biology Chapter 8 Microbes in Human Welfare pack for weak students: microbes in household and industrial products, sewage treatment and BOD, biogas, biocontrol agents and biofertilisers.",
topMeta: "Free printable CBSE Class XII Biology Microbes in Human Welfare pack for full marks: microbe–product matching, secondary sewage treatment, flocs and activated sludge, biogas plant, IPM and biofertilisers, traps and HOTS questions with answer key.",
passCard: "For students who find Biology hard: about 4 pages. Microbe–product tables, sewage treatment, biogas and biocontrol, solved questions (incl. a 5-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: microbe–product matching, sewage treatment steps, biogas, IPM and biofertilisers, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.bioPass,
  pages: 4,
  lead: "This chapter carries about <b>3 marks</b>, mostly <b>microbe–product matching</b>. Learn the two tables below, <b>sewage treatment</b> and <b>biogas</b>.",
  topics: [
    { h: "Household and industrial products", html: T(["Product", "Microbe"], [
        ["Curd", "Lactobacillus (LAB)"],
        ["Bread, ethanol", "Saccharomyces cerevisiae (yeast)"],
        ["Swiss cheese (holes)", "Propionibacterium sharmanii"],
        ["Penicillin", "Penicillium notatum (Fleming)"],
        ["Citric / acetic / butyric / lactic acid", "Aspergillus niger / Acetobacter aceti / Clostridium butylicum / Lactobacillus"]
      ]) },
    { h: "Bioactive molecules", html: T(["Molecule", "Source", "Use"], [
        ["Streptokinase", "Streptococcus", "Clot buster"],
        ["Cyclosporin A", "Trichoderma polysporum", "Immunosuppressant"],
        ["Statins", "Monascus purpureus", "Lower blood cholesterol"],
        ["Lipases", "Microbes", "Detergents (remove oily stains)"]
      ]) },
    { h: "Sewage treatment", html: T(["Stage", "What happens"], [
        ["Primary", "Physical: filtration and sedimentation; primary sludge settles"],
        ["Secondary (biological)", "Aeration; aerobic microbes form flocs; BOD falls"],
        ["Activated sludge", "Part returned as inoculum; rest to anaerobic digesters"],
        ["Anaerobic digesters", "Bacteria make biogas (CH₄, H₂S, CO₂)"]
      ]) },
    { h: "Biogas, biocontrol, biofertilisers", html: T(["Item", "Example"], [
        ["Biogas", "Methanogens (Methanobacterium) in cattle dung; mainly methane"],
        ["Biocontrol", "Ladybird (aphids), dragonflies (mosquitoes), Bt, Trichoderma, baculoviruses (NPV)"],
        ["Free-living N₂ fixers", "Azotobacter, Azospirillum"],
        ["Symbiotic N₂ fixer", "Rhizobium (legume root nodules)"],
        ["Cyanobacteria / mycorrhiza", "Anabaena, Nostoc / Glomus (phosphorus uptake)"]
      ]) }
  ],
  facts: [
    "<b>LAB</b> also add vitamin B₁₂ to curd and check harmful microbes in the stomach.",
    "<b>BOD</b>: oxygen used by microbes to oxidise organic matter in 1 L water; high BOD = more polluted.",
    "<b>Flocs</b>: masses of bacteria with fungal filaments in the aeration tank.",
    "<b>Baculoviruses</b> are species-specific, good for IPM.",
    "Biogas technology was developed in India mainly by <b>IARI and KVIC</b>."
  ],
  solved: [
    { t: "Solved 1 · Cheese", m: 1, c: "Swiss cheese has large holes.",
      q: "Which microbe causes them?",
      a: ["<b>Propionibacterium sharmanii</b> (releases CO₂). <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · BOD", m: 2, c: "Two water samples: BOD 10 mg/L and 300 mg/L.",
      q: "Which is more polluted? Why?",
      a: ["<b>300 mg/L</b>: more organic matter means microbes use more oxygen. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Biogas", m: 3, c: "A village biogas plant.",
      q: "Name the microbes, where they occur naturally, and the main gas formed.",
      a: ["<b>Methanogens</b> (e.g. Methanobacterium). <span class=\"mk\">(1)</span>", "Found in cattle <b>rumen</b> and dung, and in anaerobic sludge. <span class=\"mk\">(1)</span>", "Mainly <b>methane</b> (with CO₂, H₂S). <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Sewage treatment (5 marks)", m: 5, c: "Municipal sewage.",
      q: "Describe primary and secondary treatment. What are flocs and activated sludge?",
      a: ["Primary: <b>filtration</b> removes floating debris; grit settles; solids settle as <b>primary sludge</b>; the liquid is the primary effluent. <span class=\"mk\">(1½)</span>",
        "Secondary: effluent is <b>aerated</b>; aerobic microbes grow as <b>flocs</b> and use up organic matter, so <b>BOD falls</b>. <span class=\"mk\">(1½)</span>",
        "Settled flocs = <b>activated sludge</b>; part is returned as inoculum. <span class=\"mk\">(1)</span>",
        "The rest goes to <b>anaerobic digesters</b>, where bacteria make biogas. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "Statins are obtained from: (a) Monascus purpureus (b) Trichoderma (c) Streptococcus (d) Aspergillus",
    "Clot buster: (a) cyclosporin A (b) streptokinase (c) lipase (d) statin",
    "Bt toxin comes from: (a) Bacillus thuringiensis (b) Bacillus subtilis (c) E. coli (d) Rhizobium",
    "Glomus is a: (a) N₂-fixing bacterium (b) mycorrhizal fungus (c) cyanobacterium (d) virus"
  ],
  practice: [
    { t: "P1 · LAB", m: 1, c: "How do LAB improve the nutritional value of curd?", n: 1 },
    { t: "P2 · Cyclosporin", m: 2, c: "Name the source and use of cyclosporin A.", n: 2 },
    { t: "P3 · Biocontrol", m: 2, c: "Name two biocontrol agents and what they control.", n: 2 },
    { t: "P4 · Citric acid", m: 1, c: "Which microbe is used to make citric acid?", n: 1 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Describe a biogas plant and its working. Explain three kinds of biofertilisers with examples.", n: 9 }
  ],
  key: [
    "<b>P1</b> They increase <b>vitamin B₁₂</b>.",
    "<b>P2</b> <b>Trichoderma polysporum</b>; immunosuppressant in organ transplants.",
    "<b>P3</b> Ladybird → aphids; dragonfly → mosquitoes (also Bt → caterpillars).",
    "<b>P4</b> <b>Aspergillus niger</b>.",
    "<b>P5</b> Concrete tank, slurry of dung, floating cover rises with gas, outlet for spent slurry. Biofertilisers: bacteria (Rhizobium, Azotobacter), cyanobacteria (Anabaena), mycorrhiza (Glomus).",
    "<b>MCQs</b> 1 (a) · 2 (b) · 3 (a) · 4 (b)"
  ]
},
top: {
  ...PR.bioTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 3 marks: microbe–product matching, sewage treatment and biocontrol/biofertilisers.",
  weights: [
    ["Microbe–product matching", "★★★", "Wrong scientific names"],
    ["Sewage treatment, BOD, flocs", "★★★", "Saying primary treatment is biological"],
    ["Biocontrol and IPM", "★★", "Not explaining why baculoviruses are good"],
    ["Biofertilisers", "★★", "Calling Glomus a bacterium"],
    ["Biogas", "★★", "Missing methanogens"]
  ],
  defs: [
    "<b>BOD:</b> amount of oxygen consumed if all organic matter in one litre of water were oxidised by bacteria.",
    "<b>Flocs:</b> masses of bacteria with fungal filaments forming mesh-like structures.",
    "<b>Activated sludge:</b> sediment of bacterial flocs from secondary treatment.",
    "<b>Biocontrol:</b> use of biological methods to control plant diseases and pests.",
    "<b>Biofertilisers:</b> organisms that enrich soil nutrients."
  ],
  traps: [
    ["Primary treatment of sewage is biological.", "<b>False.</b> Physical."],
    ["High BOD means cleaner water.", "<b>False.</b>"],
    ["Methanogens are anaerobic.", "<b>True.</b>"],
    ["Penicillin was discovered by Fleming.", "<b>True.</b>"],
    ["Cyclosporin A is used as an antibiotic.", "<b>False.</b> Immunosuppressant."],
    ["Baculoviruses are narrow-spectrum insecticides.", "<b>True.</b>"],
    ["Azotobacter is a symbiotic N₂ fixer.", "<b>False.</b> Free-living."],
    ["Statins inhibit cholesterol synthesis.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Why biocontrol suits IPM", html: '<p>Chemical pesticides kill useful and harmful insects, pollute soil and water, and pests become resistant. Biocontrol agents like <b>baculoviruses</b> are <b>species-specific</b>, do not harm non-target organisms, and fit an ecologically sensitive integrated pest management programme.</p>' }
  ],
  bad: "Primary treatment uses bacteria to clean sewage.",
  good: "<b>Primary</b> treatment is <b>physical</b>: filtration and sedimentation. <b>Secondary</b> treatment is <b>biological</b>: aerobic microbes (flocs) reduce the BOD.",
  keywords: "lactic acid bacteria · Saccharomyces cerevisiae · Propionibacterium · penicillin · streptokinase · cyclosporin A · statins · primary treatment · secondary treatment · BOD · flocs · activated sludge · anaerobic digester · methanogens · biogas · biocontrol · Bacillus thuringiensis · baculovirus · IPM · biofertiliser · Rhizobium · mycorrhiza.",
  hots: [
    { t: "H1 · Dough", m: 2, c: "Dough with baker's yeast puffs up.",
      q: "Why?",
      a: ["Yeast <b>ferments</b> sugars and releases <b>CO₂</b>, which makes the dough rise. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · BOD trend", m: 2, c: "BOD is measured before and after secondary treatment.",
      q: "What change is expected? Why?",
      a: ["BOD <b>falls a lot</b>: flocs consume organic matter during aeration. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Mycorrhiza", m: 2, c: "Plants with Glomus grow better in poor soil.",
      q: "Give two benefits.",
      a: ["Better <b>phosphorus uptake</b>; resistance to root pathogens and drought (also tolerance to salinity). <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Name the microbe and use for: an antibiotic, a clot buster, an immunosuppressant, a cholesterol-lowering agent and a detergent enzyme.", n: 9 },
    { t: "T2 · Flocs", m: 1, c: "What are flocs?", n: 1 },
    { t: "T3 · MCQ", m: 1, c: "Methanogens produce: (a) methane (b) ethanol (c) lactic acid (d) oxygen" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Part of the activated sludge is pumped back into the aeration tank. R: It serves as the inoculum. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · N₂ fixer", m: 1, c: "Name one free-living nitrogen-fixing bacterium.", n: 1 }
  ],
  key: [
    "<b>T1</b> Penicillium notatum (penicillin); Streptococcus (streptokinase); Trichoderma polysporum (cyclosporin A); Monascus purpureus (statins); lipases (detergents).",
    "<b>T2</b> Masses of bacteria and fungal filaments in the aeration tank.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> <b>Azotobacter</b> (or Azospirillum)."
  ]
}
});
