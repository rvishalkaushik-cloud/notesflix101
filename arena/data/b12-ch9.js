/* Revision Arena · Class XII Biology · Chapter 9 · Biotechnology: Principles and Processes (rationalised syllabus). Original cases; PCR copy numbers recomputed. */
NFArena.register({
  id: "b12-ch9", cls: "XII", subject: "Biology", unit: "Chapter", num: "9",
  title: "Biotechnology: Principles and Processes",
  tagline: "Principles of genetic engineering, restriction enzymes, gel electrophoresis, cloning vectors and selection, competent hosts and gene transfer, DNA isolation, PCR, bioreactors and downstream processing.",
  notesLink: "../#b12-ch9",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Biology hard: about 4 pages. Tools, vectors, gel electrophoresis and PCR as tables, solved questions (incl. a 5-mark pBR322 question), MCQs and practice. Free to view, print and download as PDF.", url:"print/b12-ch9-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: pBR322, insertional inactivation, rDNA steps, PCR and downstream processing, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/b12-ch9-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    princ: { n: "Principles of biotechnology and recombinant DNA", s: "tools" },
    re: { n: "Restriction enzymes and ligase", s: "tools" },
    gel: { n: "Gel electrophoresis", s: "tools" },
    vector: { n: "Cloning vectors and selection", s: "vector" },
    host: { n: "Competent host and gene transfer", s: "vector" },
    isolate: { n: "Isolation of DNA", s: "process" },
    pcr: { n: "Polymerase chain reaction (PCR)", s: "process" },
    bior: { n: "Bioreactors and downstream processing", s: "scale" }
  },
  overview: {
    text: "Modern biotechnology rests on <b>genetic engineering</b> (changing DNA) and <b>sterile conditions</b> (growing only the wanted microbe). <b>Cohen and Boyer</b> made the first recombinant DNA in 1972. <b>Restriction enzymes</b> cut DNA at <b>palindromic</b> sites; <b>ligase</b> joins pieces; <b>gel electrophoresis</b> separates them by size. The gene is put into a <b>vector</b> (plasmid) with an ori, a selectable marker and cloning sites, then into a <b>competent host</b>. <b>PCR</b> copies a gene billions of times. Large-scale products are grown in <b>bioreactors</b> and purified by <b>downstream processing</b>.",
    points: [
      "EcoRI recognises GAATTC and cuts between G and A, leaving sticky ends.",
      "In gels, smaller DNA fragments move farther towards the anode.",
      "Recombinant colonies are white in blue-white selection.",
      "PCR: n cycles give 2ⁿ copies from one DNA molecule."
    ],
    map: {
      center: "rDNA technology",
      branches: [
        { t: "Cut and join", c: ["EcoRI", "Palindrome", "Sticky ends", "Ligase"] },
        { t: "Vectors", c: ["ori", "ampR, tetR", "Insertional inactivation", "Ti plasmid"] },
        { t: "Transfer", c: ["CaCl₂ + heat shock", "Microinjection", "Gene gun", "Disarmed pathogens"] },
        { t: "Amplify and scale", c: ["PCR, Taq", "Bioreactor", "Downstream processing"] }
      ]
    }
  },
  sections: [
    {
      id: "tools", title: "Tools: cut, join, separate", sub: "Molecular scissors and glue", icon: "✂️", color: "#2F6BFF",
      quick: [
        "Two core techniques: <b>genetic engineering</b> and maintaining <b>sterile (microbial-contamination-free)</b> conditions. Basic steps: identify the DNA with the useful gene, introduce it into a host, and maintain it so it passes to progeny.",
        "<b>Cohen and Boyer</b> (1972) linked an antibiotic-resistance gene from a plasmid of <i>Salmonella typhimurium</i> into an <i>E. coli</i> plasmid — the first <b>recombinant DNA</b>.",
        "<b>Restriction endonucleases</b> cut DNA at specific sites; <b>exonucleases</b> remove nucleotides from the ends. The first one studied was <i>Hind</i> II. Name <b>EcoRI</b>: E = <i>Escherichia</i>, co = <i>coli</i>, R = strain RY13, I = first isolated.",
        "Each enzyme reads a <b>palindrome</b> (same 5′→3′ on both strands): EcoRI site <b>5′-GAATTC-3′ / 3′-CTTAAG-5′</b>. It cuts between G and A on both strands, leaving single-stranded <b>sticky ends</b>.",
        "Cutting the gene and the vector with the <b>same enzyme</b> gives matching sticky ends, which are joined by <b>DNA ligase</b>.",
        "<b>Gel electrophoresis</b>: DNA (negatively charged) moves through <b>agarose</b> gel towards the <b>anode</b>; <b>smaller fragments move farther</b>. Bands stained with <b>ethidium bromide</b> glow orange under UV; they are cut out and <b>eluted</b>."
      ],
      cards: [
        { t: "Worked: palindrome", tag: "numerical", b: "<p>5′-GAATTC-3′; complementary strand read 5′→3′ is also GAATTC ⇒ <b>palindrome</b>.</p>" }
      ],
      exam: ["Explain EcoRI naming and sticky ends.", "Why do smaller fragments move farther in a gel?"]
    },
    {
      id: "vector", title: "Vectors and hosts", sub: "Carrying the gene", icon: "🧫", color: "#12B5A6",
      quick: [
        "A cloning vector needs: (i) <b>ori</b> — where replication starts; controls copy number; (ii) a <b>selectable marker</b> — usually antibiotic resistance (ampicillin, tetracycline, kanamycin); (iii) <b>cloning sites</b> — preferably one recognition site per enzyme.",
        "<b>pBR322</b>: ori, <b>rop</b> (proteins for replication), <b>amp<sup>R</sup></b> and <b>tet<sup>R</sup></b>. BamHI site lies in tet<sup>R</sup>; PstI and PvuI sites in amp<sup>R</sup>.",
        "<b>Insertional inactivation</b>: inserting the gene into tet<sup>R</sup> destroys tetracycline resistance. Recombinants grow on ampicillin but <b>not</b> on tetracycline.",
        "<b>Blue-white selection</b>: the gene is inserted into the <b>β-galactosidase</b> (lacZ) gene. On a chromogenic substrate, non-recombinant colonies are <b>blue</b>; recombinant colonies are <b>white</b> (colourless).",
        "Natural vectors: <b>Ti plasmid</b> of <i>Agrobacterium tumefaciens</i> (disarmed, carries genes into plants); disarmed <b>retroviruses</b> for animal cells.",
        "<b>Competent host</b>: DNA cannot cross membranes easily. Bacterial cells treated with <b>CaCl₂</b>, chilled on ice, given a <b>heat shock at 42 °C</b> and chilled again take up plasmids. Other methods: <b>microinjection</b> into the nucleus of animal cells; <b>biolistics (gene gun)</b> — gold or tungsten particles coated with DNA for plant cells; disarmed pathogen vectors."
      ],
      cards: [
        { t: "Selection hook", tag: "hook", b: "<p><b>“White is right”</b> — white colonies carry the insert.</p>" }
      ],
      exam: ["Draw pBR322 with its sites and markers.", "Compare insertional inactivation with blue-white selection."]
    },
    {
      id: "process", title: "Isolation and PCR", sub: "Getting and copying the gene", icon: "🔁", color: "#FF8A1F",
      quick: [
        "DNA lies inside cell membranes, mixed with RNA, proteins and lipids. Cells are broken with enzymes: <b>lysozyme</b> (bacteria), <b>cellulase</b> (plants), <b>chitinase</b> (fungi).",
        "RNA is removed with <b>ribonuclease</b>, proteins with <b>protease</b>. Adding <b>chilled ethanol</b> makes purified DNA come out as fine threads that can be spooled.",
        "<b>PCR</b> (polymerase chain reaction) copies a chosen DNA segment in a test tube using two <b>primers</b>, nucleotides and a heat-stable polymerase.",
        "Each cycle: <b>denaturation</b> (high temperature separates strands) → <b>annealing</b> (primers bind) → <b>extension</b> (polymerase builds new strands).",
        "<b>Taq polymerase</b> from the bacterium <i>Thermus aquaticus</i> stays active at high temperature, so it need not be re-added every cycle.",
        "Copies double every cycle: <b>n cycles → 2ⁿ copies</b>. After 30 cycles one molecule gives about 2³⁰ ≈ <b>1 billion</b> copies. The product can be ligated into a vector for cloning."
      ],
      cards: [
        { t: "Worked: PCR", tag: "numerical", b: "<p>1 molecule, 10 cycles ⇒ 2¹⁰ = <b>1024</b> copies. 5 molecules, 20 cycles ⇒ 5 × 2²⁰ = <b>5,242,880</b>.</p>" }
      ],
      exam: ["Describe the three steps of PCR.", "Why is Taq polymerase used?"]
    },
    {
      id: "scale", title: "Bioreactors and downstream processing", sub: "From lab to factory", icon: "⚗️", color: "#7B4DFF",
      quick: [
        "To make a product in large amounts, cells with the recombinant gene are grown in <b>bioreactors</b> (100–1000 litres or more), where conditions are optimal.",
        "A bioreactor controls <b>temperature, pH, oxygen, nutrients and foam</b>, and has sampling ports to take out small volumes for checking.",
        "<b>Stirred-tank bioreactor</b>: usually cylindrical with a curved base; an <b>agitator</b> (stirrer) mixes the medium and spreads oxygen evenly.",
        "<b>Sparged</b> stirred-tank: sterile air bubbles are blown in to increase oxygen transfer.",
        "<b>Downstream processing</b>: <b>separation and purification</b> of the product, then <b>formulation</b> with suitable preservatives.",
        "Medicines must pass <b>clinical trials</b> and strict <b>quality control</b> before sale. Batch vs continuous culture: continuous culture keeps cells in the active log phase by draining used medium and adding fresh medium."
      ],
      cards: [
        { t: "Bioreactor hook", tag: "hook", b: "<p><b>“Stir, sparge, sample; then separate, purify, formulate.”</b></p>" }
      ],
      exam: ["Draw a labelled stirred-tank bioreactor.", "What is downstream processing?"]
    }
  ],
  flashcards: [
    { k: "Scientists", c: "princ", q: "Who made the first recombinant DNA?", a: "Stanley Cohen and Herbert Boyer (1972)." },
    { k: "Core", c: "princ", q: "Two core techniques of modern biotechnology?", a: "Genetic engineering and sterile (aseptic) conditions." },
    { k: "Enzyme", c: "re", q: "Recognition site of EcoRI?", a: "5′-GAATTC-3′." },
    { k: "Name", c: "re", q: "What does 'R' in EcoRI stand for?", a: "Strain RY13." },
    { k: "Term", c: "re", q: "Overhanging single strands after cutting?", a: "Sticky ends." },
    { k: "Enzyme", c: "re", q: "Enzyme that joins DNA fragments?", a: "DNA ligase." },
    { k: "Gel", c: "gel", q: "Matrix used in gel electrophoresis?", a: "Agarose." },
    { k: "Stain", c: "gel", q: "Stain that shows DNA under UV?", a: "Ethidium bromide." },
    { k: "Vector", c: "vector", q: "Role of ori in a vector?", a: "Starts replication; controls copy number." },
    { k: "Vector", c: "vector", q: "Colour of recombinant colonies in blue-white selection?", a: "White (colourless)." },
    { k: "Vector", c: "vector", q: "Plasmid used to transfer genes into plants?", a: "Ti plasmid of Agrobacterium tumefaciens." },
    { k: "Host", c: "host", q: "Chemical used to make bacteria competent?", a: "Calcium chloride (divalent Ca²⁺)." },
    { k: "Host", c: "host", q: "Gene gun method is also called?", a: "Biolistics." },
    { k: "Isolate", c: "isolate", q: "Enzyme to break fungal cell walls?", a: "Chitinase." },
    { k: "Isolate", c: "isolate", q: "What precipitates purified DNA?", a: "Chilled ethanol." },
    { k: "PCR", c: "pcr", q: "Three steps of a PCR cycle?", a: "Denaturation, annealing, extension." },
    { k: "PCR", c: "pcr", q: "Source of Taq polymerase?", a: "Thermus aquaticus." },
    { k: "Scale", c: "bior", q: "Separation and purification after production?", a: "Downstream processing." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Cutting a plasmid",
      text: "<p>A student cuts a circular plasmid and a human gene with the same restriction enzyme, EcoRI, then mixes them with another enzyme.</p>",
      qs: [
        { q: "What site does EcoRI cut, and what ends are formed?", m: 2, type: "Restriction", c: "re", hint: "GAATTC.", points: [{ p: "Palindrome GAATTC, cut between G and A", m: 1, k: ["gaattc"] }, { p: "Sticky ends", m: 1, k: ["sticky"] }], structure: ["Site, ends."], model: "<p>EcoRI recognises the palindrome <b>5′-GAATTC-3′</b> and cuts between G and A on each strand, leaving <b>sticky ends</b>.</p>" },
        { q: "Why use the same enzyme, and what is the second enzyme?", m: 2, type: "Ligation", c: "re", hint: "Matching ends.", points: [{ p: "Same enzyme gives complementary sticky ends", m: 1, k: ["same", "complementary", "match"] }, { p: "DNA ligase joins them", m: 1, k: ["ligase"] }], structure: ["Reason, enzyme."], model: "<p>The same enzyme gives <b>matching (complementary) sticky ends</b> on gene and plasmid, so they pair. <b>DNA ligase</b> then seals the joints to form recombinant DNA.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Reading a gel",
      text: "<p>After cutting a DNA sample, a lab runs it on an agarose gel and stains it. Three bands appear at different distances from the wells.</p>",
      qs: [
        { q: "Towards which electrode does DNA move, and which band is the smallest fragment?", m: 2, type: "Electrophoresis", c: "gel", hint: "Negative charge.", points: [{ p: "Towards the anode (positive)", m: 1, k: ["anode", "positive"] }, { p: "The band farthest from the wells", m: 1, k: ["farthest", "farther"] }], structure: ["Electrode, band."], model: "<p>DNA is negatively charged, so it moves to the <b>anode</b>. The band <b>farthest from the wells</b> is the smallest fragment.</p>" },
        { q: "How are bands seen and recovered?", m: 1, type: "Elution", c: "gel", hint: "EtBr.", points: [{ p: "Ethidium bromide + UV; cut out and eluted", m: 1, k: ["ethidium", "uv", "elut"] }], structure: ["One line."], model: "<p>Stained with <b>ethidium bromide</b>, bands glow orange under <b>UV</b>; they are cut out of the gel and <b>eluted</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Which colonies to pick?",
      text: "<p>A gene is inserted into the tet<sup>R</sup> site of pBR322, and the plasmids are put into <i>E. coli</i>. Bacteria are plated first on ampicillin, then replica-plated on tetracycline.</p>",
      qs: [
        { q: "How will recombinant and non-recombinant bacteria behave?", m: 2, type: "Selection", c: "vector", hint: "tetR broken.", points: [{ p: "Recombinants grow on ampicillin, not tetracycline", m: 1, k: ["not on tetracycline", "ampicillin"] }, { p: "Non-recombinants grow on both", m: 1, k: ["both"] }], structure: ["Recombinant, non-recombinant."], model: "<p><b>Recombinants</b>: tet<sup>R</sup> is broken, so they grow on <b>ampicillin but not on tetracycline</b>. <b>Non-recombinants</b> keep both genes and <b>grow on both</b>. Bacteria with no plasmid grow on neither.</p>" },
        { q: "Name this method and a simpler alternative.", m: 2, type: "Method", c: "vector", hint: "Blue-white.", points: [{ p: "Insertional inactivation", m: 1, k: ["insertional inactivation"] }, { p: "Blue-white selection with β-galactosidase", m: 1, k: ["blue", "white", "galactosidase"] }], structure: ["Name, alternative."], model: "<p>This is <b>insertional inactivation</b> of an antibiotic-resistance gene. A simpler alternative is <b>blue-white selection</b>, inserting into the β-galactosidase gene so recombinants form white colonies on a chromogenic substrate.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "A crime-lab sample",
      text: "<p>A forensic lab has only two DNA molecules from a tiny drop of blood. It uses PCR for 20 cycles.</p>",
      qs: [
        { q: "How many copies of the target DNA will be made?", m: 2, type: "Numerical", c: "pcr", hint: "2 × 2²⁰.", points: [{ p: "2²⁰ = 1,048,576", m: 1, k: ["1048576", "1,048,576"] }, { p: "× 2 = 2,097,152", m: 1, k: ["2097152", "2,097,152"] }], structure: ["Formula, answer."], model: "<p>Each cycle doubles the DNA: 2 × 2²⁰ = 2 × 1,048,576 = <b>2,097,152 copies</b>.</p>" },
        { q: "Why is Taq polymerase essential here?", m: 2, type: "Reason", c: "pcr", hint: "Heat.", points: [{ p: "Each cycle includes high-temperature denaturation", m: 1, k: ["high temperature", "denatur"] }, { p: "Taq (Thermus aquaticus) is heat-stable, not destroyed", m: 1, k: ["heat-stable", "thermostable", "thermus"] }], structure: ["Problem, solution."], model: "<p>Every cycle begins with <b>high-temperature denaturation</b>, which would destroy ordinary polymerases. <b>Taq polymerase</b> from <i>Thermus aquaticus</i> is <b>heat-stable</b>, so it keeps working for all cycles.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Scaling up a protein",
      text: "<p>A biotech start-up has a bacterium that makes a useful human protein in a flask. It now wants to supply hospitals.</p>",
      qs: [
        { q: "Explain how the protein will be produced on a large scale.", m: 3, type: "Bioreactor", c: "bior", hint: "Stirred tank.", points: [{ p: "Grow in bioreactors (100–1000 L) with optimal conditions", m: 1, k: ["bioreactor"] }, { p: "Control of temperature, pH, oxygen, foam; sampling", m: 1, k: ["temperature", "ph", "oxygen", "foam"] }, { p: "Stirred-tank (sparged) for mixing and oxygen", m: 1, k: ["stirred", "sparg", "agitator"] }], structure: ["Vessel, controls, type."], model: "<p>The recombinant bacteria are grown in <b>bioreactors</b> of 100–1000 litres or more, which provide <b>optimal temperature, pH, oxygen, nutrients and foam control</b>, with ports for sampling.</p><p>A <b>stirred-tank (sparged)</b> bioreactor is suitable: an agitator mixes the medium and sterile air bubbles raise oxygen supply.</p>" },
        { q: "What must happen before the protein reaches hospitals?", m: 1, type: "Downstream", c: "bior", hint: "Purify, test.", points: [{ p: "Downstream processing (purify, formulate) + clinical trials and quality control", m: 1, k: ["downstream", "purif", "clinical", "quality"] }], structure: ["One line."], model: "<p><b>Downstream processing</b> — separation, purification and formulation — followed by <b>clinical trials and quality control</b>.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "re", q: "The recognition site of EcoRI is:", o: ["GAATTC", "GGATCC", "AAGCTT", "CTGCAG"], a: 0, hint: "Eco.", why: "<b>GAATTC</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "gel", q: "In agarose gel electrophoresis, DNA moves towards the:", o: ["Anode", "Cathode", "Wells", "Both electrodes"], a: 0, hint: "Negative DNA.", why: "<b>Anode</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "pcr", q: "Taq polymerase is obtained from:", o: ["Thermus aquaticus", "E. coli", "Agrobacterium", "Bacillus thuringiensis"], a: 0, hint: "Hot springs.", why: "<b>Thermus aquaticus</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "vector", q: "In pBR322, the BamHI site lies within:", o: ["tetR gene", "ampR gene", "ori", "rop"], a: 0, hint: "Tetracycline.", why: "<b>tetR</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "host", q: "Bacterial cells are made competent by treating with:", o: ["Calcium chloride", "Sodium chloride", "Ethanol", "Lysozyme"], a: 0, hint: "Divalent cation.", why: "<b>CaCl₂</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "isolate", q: "Which enzyme is used to break bacterial cell walls during DNA isolation?", o: ["Lysozyme", "Cellulase", "Chitinase", "Ligase"], a: 0, hint: "Bacteria.", why: "<b>Lysozyme</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "pcr", q: "Starting with one DNA molecule, the number of copies after 8 PCR cycles is:", o: ["256", "16", "64", "512"], a: 0, hint: "2⁸.", why: "<b>256</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "vector", q: "In blue-white selection, white colonies indicate:", o: ["Recombinant plasmid (lacZ inactivated)", "No plasmid", "Non-recombinant plasmid", "Dead cells"], a: 0, hint: "Insert breaks gene.", why: "<b>Recombinant</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "re", q: "Cutting vector and gene with the same restriction enzyme helps join them.", r: "The same enzyme produces complementary sticky ends.", a: 0, hint: "Matching ends.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "gel", q: "Smaller DNA fragments move farther in an agarose gel.", r: "The gel acts as a sieve that slows larger fragments more.", a: 0, hint: "Sieving.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "pcr", q: "Fresh polymerase must be added in every PCR cycle.", r: "Taq polymerase is stable at high temperature.", a: 3, hint: "Heat-stable.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "princ", q: "Cohen and Boyer made the first recombinant DNA.", a: true, hint: "1972.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "isolate", q: "Chilled ethanol precipitates purified DNA.", a: true, hint: "Threads.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "host", q: "Biolistics uses gold or tungsten particles coated with DNA.", a: true, hint: "Gene gun.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "isolate", q: "Match the enzyme with its use.", pairs: [["Lysozyme", "Breaks bacterial cell wall"], ["Cellulase", "Breaks plant cell wall"], ["Chitinase", "Breaks fungal cell wall"], ["Ligase", "Joins DNA fragments"]], hint: "Enzymes.", why: "Standard uses." },
    { id: "q16", t: "match", d: "M", m: 4, c: "vector", q: "Match the part of pBR322 with its role.", pairs: [["ori", "Starts replication"], ["rop", "Codes proteins for replication"], ["ampR", "Ampicillin resistance"], ["tetR", "Tetracycline resistance"]], hint: "Vector map.", why: "Standard roles." },
    { id: "q17", t: "match", d: "M", m: 4, c: "host", q: "Match the method with the cell type.", pairs: [["Microinjection", "Animal cell nucleus"], ["Biolistics", "Plant cells"], ["CaCl₂ + heat shock", "Bacterial cells"], ["Ti plasmid", "Dicot plants via Agrobacterium"]], hint: "Gene transfer.", why: "Standard methods." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "gel", q: "DNA bands stained with ethidium bromide glow ______ under UV light.", acc: ["orange"], hint: "Colour.", why: "<b>Orange</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "pcr", q: "The PCR step in which primers bind to the template is ______.", acc: ["annealing"], hint: "Second step.", why: "<b>Annealing</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "host", q: "In making bacteria competent, cells are given a heat shock at ______ °C.", acc: ["42"], hint: "Above body temperature.", why: "<b>42 °C</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "pcr", q: "From 3 DNA molecules, 10 PCR cycles give ______ copies.", acc: ["3072", "3,072"], hint: "3 × 1024.", why: "<b>3072</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "re", q: "What is a sequence that reads the same on both strands in the 5′→3′ direction called?", acc: ["palindrome", "palindromic sequence", "palindromic"], hint: "Like 'MADAM'.", why: "<b>Palindrome</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "bior", q: "Name the type of bioreactor in which sterile air bubbles are blown in.", acc: ["sparged stirred-tank", "sparged stirred tank", "sparged", "sparged stirred-tank bioreactor"], hint: "Bubbles.", why: "<b>Sparged stirred-tank</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "vector", q: "List three features required in a cloning vector and explain each.", hint: "ori, marker, sites.", why: "", points: [{ p: "ori: starts replication, controls copy number", m: 1, k: ["ori", "copy number"] }, { p: "Selectable marker: helps identify transformants (antibiotic resistance)", m: 1, k: ["selectable marker", "antibiotic"] }, { p: "Cloning sites: single recognition sites for enzymes", m: 1, k: ["cloning site", "recognition"] }], model: "<p>(i) <b>Origin of replication (ori)</b>: where replication starts; any DNA linked to it is copied, and it controls the <b>copy number</b>. (ii) <b>Selectable marker</b>: a gene such as ampicillin or tetracycline resistance that helps pick out cells carrying the vector.</p><p>(iii) <b>Cloning sites</b>: recognition sites for restriction enzymes, preferably <b>only one</b> per enzyme, so the vector is cut at a single place for inserting the gene.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "isolate", q: "Describe how pure DNA is isolated from a cell.", hint: "Break, remove, precipitate.", why: "", points: [{ p: "Break cell with lysozyme / cellulase / chitinase", m: 1, k: ["lysozyme", "cellulase", "chitinase"] }, { p: "Remove RNA (ribonuclease) and proteins (protease)", m: 1, k: ["ribonuclease", "protease"] }, { p: "Add chilled ethanol; DNA precipitates as threads", m: 1, k: ["chilled ethanol", "precipitat"] }], model: "<p>(i) Break open cells with enzymes — <b>lysozyme</b> (bacteria), <b>cellulase</b> (plant cells) or <b>chitinase</b> (fungi). (ii) Remove RNA with <b>ribonuclease</b> and proteins with <b>protease</b>; other impurities are removed by suitable treatment.</p><p>(iii) Add <b>chilled ethanol</b>: purified DNA separates as fine threads that can be <b>spooled</b> out.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "pcr", q: "Describe the three steps of PCR and state the number of copies after n cycles.", hint: "D, A, E.", why: "", points: [{ p: "Denaturation: high temperature separates strands", m: 1, k: ["denaturation"] }, { p: "Annealing: primers bind to complementary sequences", m: 1, k: ["annealing", "primer"] }, { p: "Extension: Taq polymerase builds new strands", m: 1, k: ["extension", "taq"] }, { p: "2ⁿ copies; ~1 billion after 30 cycles", m: 1, k: ["2ⁿ", "2^n", "billion"] }], model: "<p>(i) <b>Denaturation</b>: heating separates the two DNA strands. (ii) <b>Annealing</b>: two short <b>primers</b> bind to complementary regions flanking the target. (iii) <b>Extension</b>: heat-stable <b>Taq polymerase</b> adds nucleotides to the primers, making new strands.</p><p>Each cycle doubles the target, so n cycles give <b>2ⁿ copies</b>; 30 cycles give about <b>1 billion</b> copies from one molecule.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "host", q: "Why must a host be made 'competent'? Describe three ways to introduce recombinant DNA into hosts.", hint: "Hydrophilic DNA.", why: "", points: [{ p: "DNA is hydrophilic; cannot pass membranes easily", m: 1, k: ["hydrophilic", "membrane"] }, { p: "CaCl₂ treatment, ice, heat shock 42 °C", m: 1, k: ["cacl", "heat shock"] }, { p: "Microinjection into animal cell nucleus", m: 1, k: ["microinjection"] }, { p: "Biolistics (gene gun) for plants / disarmed pathogens", m: 1, k: ["biolistic", "gene gun", "disarmed"] }], model: "<p>DNA is <b>hydrophilic</b> and cannot cross cell membranes easily, so cells must be made <b>competent</b> to take it up.</p><p>(i) <b>Chemical method</b>: bacteria treated with <b>CaCl₂</b>, kept on ice, given a <b>heat shock at 42 °C</b> and chilled again take up plasmids. (ii) <b>Microinjection</b>: DNA is injected directly into the <b>nucleus of an animal cell</b>. (iii) <b>Biolistics (gene gun)</b>: plant cells are bombarded with gold or tungsten particles coated with DNA; disarmed pathogens such as <i>Agrobacterium</i> can also be used.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "re", q: "(a) What are restriction enzymes? Explain the naming of EcoRI. (b) How do they produce sticky ends, and why are these useful? (c) How are the fragments separated and recovered?", hint: "Palindrome, ligase, gel.", why: "", points: [{ p: "(a) Endonucleases cutting DNA at specific recognition sites", m: 1, k: ["endonuclease", "specific"] }, { p: "(a) E = Escherichia, co = coli, R = RY13, I = first", m: 1, k: ["escherichia", "ry13"] }, { p: "(b) Recognise palindrome; cut away from centre, leaving overhangs", m: 1, k: ["palindrom", "overhang"] }, { p: "(b) Sticky ends pair with matching ends; ligase joins → rDNA", m: 1, k: ["ligase", "recombinant"] }, { p: "(c) Agarose gel electrophoresis; smaller move farther to anode", m: 1, k: ["agarose", "anode", "smaller"] }, { p: "(c) Ethidium bromide + UV; cut and elute", m: 1, k: ["ethidium", "elut"] }], model: "<p>(a) <b>Restriction endonucleases</b> are 'molecular scissors' that cut DNA at specific <b>recognition sequences</b>. In <b>EcoRI</b>, E is the genus <i>Escherichia</i>, co the species <i>coli</i>, R the strain <b>RY13</b>, and I shows it was the <b>first</b> enzyme isolated from that strain.</p><p>(b) Each enzyme recognises a <b>palindromic</b> sequence (EcoRI: GAATTC) and cuts both strands a little away from the centre, between the same two bases, leaving single-stranded overhangs — <b>sticky ends</b>. Sticky ends of the gene and the vector, cut by the same enzyme, pair by hydrogen bonds and are sealed by <b>DNA ligase</b>, forming recombinant DNA.</p><p>(c) Fragments are separated by <b>agarose gel electrophoresis</b>: DNA moves to the <b>anode</b> and <b>smaller fragments move farther</b>. Bands stained with <b>ethidium bromide</b> are seen under UV, cut out and <b>eluted</b> for use.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "pcr", q: "A doctor needs to detect a very small amount of viral DNA in a patient's blood. The best first step is:", o: ["Amplify it by PCR", "Run a gel directly", "Add ligase", "Grow it in a bioreactor"], a: 0, hint: "Make copies.", why: "<b>PCR</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "vector", q: "A scientist wants a quick visual way to spot recombinant colonies without replica plating. She should use:", o: ["Blue-white selection", "Two antibiotics", "Gel electrophoresis", "Microinjection"], a: 0, hint: "Colour.", why: "<b>Blue-white</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "gel", passage: "Three DNA fragments of 500, 2000 and 5000 bp are run on an agarose gel.", q: "The fragment that travels farthest is:", o: ["500 bp", "2000 bp", "5000 bp", "All travel equally"], a: 0, hint: "Smallest.", why: "<b>500 bp</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "gel", passage: "Same gel.", q: "The gel is made from:", o: ["Agarose from seaweed", "Starch", "Cellulose", "Gelatin"], a: 0, hint: "Seaweed.", why: "<b>Agarose</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "gel", passage: "The 2000 bp band is needed for cloning.", q: "Removing it from the gel piece is called:", o: ["Elution", "Ligation", "Annealing", "Transformation"], a: 0, hint: "Wash out.", why: "<b>Elution</b>." }
  ],
  find: {
    mcq: [
      { s: "First recombinant DNA, 1972.", o: ["Cohen and Boyer", "Watson and Crick", "Hershey and Chase", "Jacob and Monod"], a: 0, c: "princ", d: "E", why: "<b>Cohen and Boyer</b>." },
      { s: "Genetic engineering plus sterile conditions.", o: ["Principles of biotechnology", "PCR", "Gel electrophoresis", "Downstream processing"], a: 0, c: "princ", d: "M", why: "<b>Principles</b>." },
      { s: "Cuts GAATTC between G and A.", o: ["EcoRI (restriction enzyme)", "Ligase", "Taq polymerase", "Lysozyme"], a: 0, c: "re", d: "E", why: "<b>EcoRI</b>." },
      { s: "Seals matching sticky ends.", o: ["DNA ligase", "Exonuclease", "Protease", "Chitinase"], a: 0, c: "re", d: "M", why: "<b>Ligase</b>." },
      { s: "Small fragments run farthest towards the anode.", o: ["Gel electrophoresis", "PCR", "Biolistics", "Bioreactor"], a: 0, c: "gel", d: "E", why: "<b>Electrophoresis</b>." },
      { s: "Orange bands under UV.", o: ["Ethidium bromide staining", "Blue-white selection", "Elution", "Annealing"], a: 0, c: "gel", d: "M", why: "<b>EtBr</b>." },
      { s: "Insert breaks tetR; cells die on tetracycline.", o: ["Insertional inactivation", "Competence", "Elution", "Denaturation"], a: 0, c: "vector", d: "C", why: "<b>Insertional inactivation</b>." },
      { s: "Recombinant colonies stay white.", o: ["Blue-white selection", "Replica plating with amp", "Microinjection", "PCR"], a: 0, c: "vector", d: "M", why: "<b>Blue-white</b>." },
      { s: "CaCl₂, ice, 42 °C.", o: ["Making bacteria competent", "PCR cycle", "DNA isolation", "Electrophoresis"], a: 0, c: "host", d: "E", why: "<b>Competence</b>." },
      { s: "DNA-coated gold fired into leaves.", o: ["Biolistics (gene gun)", "Microinjection", "Heat shock", "Ti plasmid"], a: 0, c: "host", d: "M", why: "<b>Biolistics</b>." },
      { s: "DNA spooled out with chilled ethanol.", o: ["Isolation of DNA", "PCR", "Ligation", "Elution"], a: 0, c: "isolate", d: "M", why: "<b>Isolation</b>." },
      { s: "Chitinase breaks fungal walls.", o: ["Isolation of DNA", "Restriction digestion", "Bioreactor", "Gene gun"], a: 0, c: "isolate", d: "C", why: "<b>Isolation</b>." },
      { s: "Denature, anneal, extend.", o: ["PCR", "Gel electrophoresis", "Downstream processing", "Ligation"], a: 0, c: "pcr", d: "E", why: "<b>PCR</b>." },
      { s: "Heat-stable enzyme from hot springs.", o: ["Taq polymerase", "Ligase", "EcoRI", "Lysozyme"], a: 0, c: "pcr", d: "M", why: "<b>Taq</b>." },
      { s: "Product purified, formulated, tested.", o: ["Downstream processing", "Upstream cloning", "Annealing", "Insertional inactivation"], a: 0, c: "bior", d: "C", why: "<b>Downstream</b>." },
      { s: "Large stirred vessel for growing cells.", o: ["Bioreactor", "Gel tank", "PCR machine", "Gene gun"], a: 0, c: "bior", d: "E", why: "<b>Bioreactor</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Cohen and Boyer.", "Principles of biotechnology and recombinant DNA", "princ"], ["GAATTC.", "Restriction enzymes and ligase", "re"], ["Agarose and UV.", "Gel electrophoresis", "gel"], ["pBR322.", "Cloning vectors and selection", "vector"], ["Taq polymerase.", "Polymerase chain reaction (PCR)", "pcr"], ["Stirred tank.", "Bioreactors and downstream processing", "bior"]] }
    ],
    wrong: [
      { stmts: ["EcoRI recognises GAATTC.", "Ligase joins DNA pieces.", "Exonucleases cut inside DNA.", "Sticky ends help joining."], a: 2, c: "re", why: "Exonucleases remove nucleotides from the <b>ends</b>." },
      { stmts: ["DNA moves to the anode.", "Larger fragments move farther.", "Agarose is from seaweed.", "Ethidium bromide stains DNA."], a: 1, c: "gel", why: "<b>Smaller</b> fragments move farther." },
      { stmts: ["PCR doubles DNA each cycle.", "Taq is heat-stable.", "Annealing separates strands.", "Extension builds new strands."], a: 2, c: "pcr", why: "<b>Denaturation</b> separates strands." }
    ],
    para: [
      { target: "Cloning vectors and selection", c: "vector", sents: ["A lab plated bacteria on a special medium.", "Colonies carrying the inserted gene stayed white, while others turned blue.", "The incubator hummed.", "It was a Monday."], a: 1, why: "<b>Blue-white selection</b>." },
      { target: "Competent host and gene transfer", c: "host", sents: ["A plant scientist loaded a device.", "Tiny gold particles coated with DNA were shot into leaf cells.", "The greenhouse was warm.", "Her coffee went cold."], a: 1, why: "<b>Biolistics</b>." },
      { target: "Isolation of DNA", c: "isolate", sents: ["Students mashed a banana in a beaker.", "After enzymes and salt, they poured cold ethanol and pulled out white DNA threads.", "The lab smelled sweet.", "The teacher laughed."], a: 1, why: "<b>DNA isolation</b>." }
    ],
    explain: [
      { s: "Gene and plasmid are cut with the same enzyme.", o: ["To get matching sticky ends", "To destroy the plasmid", "To make RNA", "To stain DNA"], a: 0, c: "re", why: "<b>Matching ends</b>." },
      { s: "Recombinants fail to grow on tetracycline.", o: ["Insert inactivated tetR", "They lost ori", "They are fungi", "Tetracycline helps them"], a: 0, c: "vector", why: "<b>Insertional inactivation</b>." },
      { s: "PCR uses Taq polymerase.", o: ["It survives high temperatures", "It cuts DNA", "It joins RNA", "It is cheap only"], a: 0, c: "pcr", why: "<b>Heat-stable</b>." },
      { s: "Bioreactors are stirred.", o: ["To mix medium and spread oxygen", "To kill cells", "To heat DNA", "To make foam"], a: 0, c: "bior", why: "<b>Mixing and aeration</b>." }
    ]
  }
});
