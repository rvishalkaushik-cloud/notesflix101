/* Revision Arena · Class XII Biology · Chapter 10 · Biotechnology and its Applications (rationalised syllabus). Original cases; no brand names. */
NFArena.register({
  id: "b12-ch10", cls: "XII", subject: "Biology", unit: "Chapter", num: "10",
  title: "Biotechnology and its Applications",
  tagline: "GM crops (Bt cotton and RNAi pest resistance), genetically engineered insulin, gene therapy for ADA deficiency, molecular diagnosis, transgenic animals, and ethical issues including GEAC and biopiracy.",
  notesLink: "../#b12-ch10",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Biology hard: about 4 pages. Bt crops, RNAi, insulin, gene therapy and ethics as tables, solved questions (incl. a 5-mark Bt cotton question), MCQs and practice. Free to view, print and download as PDF.", url:"print/b12-ch10-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: Bt toxin action, RNAi, insulin production, gene therapy, transgenic animals and biopiracy, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/b12-ch10-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    gmo: { n: "Genetically modified crops", s: "agri" },
    bt: { n: "Bt cotton and Bt toxin", s: "agri" },
    rnai: { n: "RNA interference and pest resistance", s: "agri" },
    insulin: { n: "Genetically engineered insulin", s: "med" },
    gene: { n: "Gene therapy", s: "med" },
    diag: { n: "Molecular diagnosis", s: "med" },
    trans: { n: "Transgenic animals", s: "animal" },
    ethics: { n: "Ethical issues, GEAC and biopiracy", s: "ethics" }
  },
  overview: {
    text: "Biotechnology is applied in <b>agriculture</b>, <b>medicine</b>, diagnostics, food processing and waste treatment. <b>GM crops</b> resist pests and stress: <b>Bt cotton</b> carries <i>cry</i> genes whose toxin kills bollworms, and <b>RNAi</b> protects tobacco from nematodes. <b>Human insulin</b> is made by joining separately produced A and B chains. <b>Gene therapy</b> was first used in 1990 for <b>ADA deficiency</b>. <b>PCR</b> and <b>ELISA</b> detect disease early. <b>Transgenic animals</b> help study disease and make medicines. India's <b>GEAC</b> checks the safety of GM research, and patents on traditional resources raise concerns of <b>biopiracy</b>.",
    points: [
      "Bt toxin is an inactive protoxin that becomes active in the alkaline insect gut.",
      "RNAi: dsRNA silences the nematode's own mRNA.",
      "Insulin = A chain + B chain linked by disulphide bridges; C-peptide is removed.",
      "Over 95% of transgenic animals are mice."
    ],
    map: {
      center: "Applications",
      branches: [
        { t: "Agriculture", c: ["GM crops", "Bt cotton", "RNAi tobacco", "Golden rice"] },
        { t: "Medicine", c: ["Insulin", "Gene therapy (ADA)", "PCR, ELISA"] },
        { t: "Animals", c: ["Transgenic mice", "α-1-antitrypsin", "Vaccine testing"] },
        { t: "Ethics", c: ["GEAC", "Patents", "Biopiracy"] }
      ]
    }
  },
  sections: [
    {
      id: "agri", title: "Biotechnology in agriculture", sub: "GM crops and pest resistance", icon: "🌱", color: "#2F6BFF",
      quick: [
        "Three options to raise food output: agrochemical-based farming, organic farming and <b>GM crop</b>-based farming. Plants, bacteria, fungi or animals whose genes are altered are <b>GMOs</b>.",
        "GM crops: tolerance to <b>abiotic stress</b> (cold, drought, salt, heat), less need for chemical pesticides, fewer <b>post-harvest losses</b>, better mineral use, and higher <b>nutrition</b> (e.g. vitamin-A-enriched <b>golden rice</b>).",
        "<i>Bacillus thuringiensis</i> makes <b>Bt toxin</b> as inactive <b>protoxin</b> crystals. In the <b>alkaline gut</b> of an insect the crystals dissolve and become active; the toxin binds midgut cells, makes pores, and the cells swell and burst — the insect dies.",
        "The toxin is coded by <b><i>cry</i> genes</b>. <b>cryIAc</b> and <b>cryIIAb</b> control <b>cotton bollworms</b>; <b>cryIAb</b> controls the <b>corn borer</b>. The bacterium itself is not harmed because the toxin stays inactive inside it.",
        "<b>RNA interference (RNAi)</b>: the nematode <i>Meloidogyne incognita</i> infects tobacco roots. Nematode-specific genes were put into tobacco using <i>Agrobacterium</i>, producing both <b>sense and antisense RNA</b>.",
        "These form <b>double-stranded RNA</b>, which <b>silences</b> (blocks translation of) a specific nematode mRNA. The parasite cannot survive in the transgenic plant, so the crop is protected."
      ],
      cards: [
        { t: "Bt hook", tag: "hook", b: "<p><b>“Crystal in, alkali on, pore made, pest gone.”</b></p>" }
      ],
      exam: ["Explain how Bt toxin kills insects but not the bacterium.", "Describe RNAi protection against nematodes."]
    },
    {
      id: "med", title: "Biotechnology in medicine", sub: "Insulin, gene therapy, diagnosis", icon: "💉", color: "#12B5A6",
      quick: [
        "Insulin was earlier taken from the pancreas of slaughtered cattle and pigs; animal insulin caused allergy in some patients. <b>Recombinant DNA</b> lets bacteria make <b>human insulin</b>.",
        "Insulin has two short chains, <b>A and B</b>, linked by <b>disulphide bridges</b>. In the body it is made as <b>pro-insulin</b> with an extra <b>C-peptide</b>, which is removed when insulin matures.",
        "In 1983 an American company made two DNA sequences for the A and B chains, put them into plasmids of <i>E. coli</i>, produced the chains separately and joined them by disulphide bonds to form <b>human insulin</b>.",
        "<b>Gene therapy</b> corrects a gene defect by putting a normal gene into a person's cells. The first clinical use (1990) treated a 4-year-old girl with <b>ADA (adenosine deaminase) deficiency</b>, an immune disorder.",
        "Her <b>lymphocytes</b> were grown outside the body, a functional <b>ADA cDNA</b> was introduced with a <b>retroviral vector</b>, and the cells were returned. Since lymphocytes are not immortal, infusion is repeated; putting the gene into <b>early embryonic or bone-marrow cells</b> could give a permanent cure. Other options: bone-marrow transplant, enzyme replacement therapy.",
        "<b>Molecular diagnosis</b> finds disease before symptoms: <b>PCR</b> detects very low amounts of pathogen DNA (e.g. HIV) and gene mutations in cancer; labelled <b>probes</b> with autoradiography find mutated genes; <b>ELISA</b> detects antigens or antibodies."
      ],
      cards: [
        { t: "Insulin count", tag: "numerical", b: "<p>2 chains (A, B) joined by disulphide bridges; C-peptide removed from pro-insulin ⇒ <b>mature insulin = A + B</b>.</p>" }
      ],
      exam: ["Describe the production of human insulin by rDNA technology.", "Explain gene therapy for ADA deficiency."]
    },
    {
      id: "animal", title: "Transgenic animals", sub: "Animals with foreign genes", icon: "🐁", color: "#FF8A1F",
      quick: [
        "<b>Transgenic animals</b> carry a foreign gene. Rats, rabbits, pigs, sheep, cows and fish have been made, but <b>over 95% are mice</b>.",
        "Uses: study <b>normal physiology</b> and development; study <b>disease</b> (models for cancer, cystic fibrosis, rheumatoid arthritis, Alzheimer's); make <b>biological products</b> such as <b>α-1-antitrypsin</b> for emphysema.",
        "In 1997 the first transgenic cow, <b>Rosie</b>, gave milk with a human protein (<b>α-lactalbumin</b>, about 2.4 g per litre), more nutritionally balanced for human babies than ordinary cow milk.",
        "Transgenic mice are used to test <b>vaccine safety</b> (e.g. polio vaccine) and <b>chemical safety</b> (toxicity testing) faster than with ordinary animals.",
        "Transgenic animals also help make <b>human proteins</b> more cheaply than extraction from human blood or tissues.",
        "Making a transgenic animal: the desired gene is introduced (e.g. by <b>microinjection</b> into a fertilised egg); the embryo develops in a foster mother and offspring are checked for the gene."
      ],
      cards: [
        { t: "Animal count", tag: "numerical", b: "<p>Rosie's milk: about <b>2.4 g</b> of human α-lactalbumin per litre.</p>" }
      ],
      exam: ["Give four uses of transgenic animals.", "Why are mice used for vaccine safety tests?"]
    },
    {
      id: "ethics", title: "Ethics, GEAC and biopiracy", sub: "Using biotechnology responsibly", icon: "⚖️", color: "#7B4DFF",
      quick: [
        "Changing organisms can have <b>unpredictable effects</b> on people and the environment, so moral standards and rules are needed.",
        "In India the <b>GEAC (Genetic Engineering Approval Committee)</b> decides on the validity of GM research and the <b>safety of introducing GM organisms</b> for public services.",
        "<b>Patents</b> are granted for inventions; some companies have taken patents on products and technologies that use genetic resources and traditional knowledge.",
        "<b>Biopiracy</b>: the use of bio-resources or traditional knowledge of a country by multinational companies or others <b>without proper authorisation or fair payment</b>.",
        "India has about <b>27 documented varieties of basmati</b>; in 1997 an American company obtained a foreign patent on basmati-type rice. Patents were also sought on uses of <b>turmeric</b> and <b>neem</b>.",
        "Developing nations rich in biodiversity and traditional knowledge want <b>fair benefit-sharing</b>; India amended its patent law to protect such resources."
      ],
      cards: [
        { t: "Ethics hook", tag: "hook", b: "<p><b>“GEAC guards safety; patents need permission.”</b></p>" }
      ],
      exam: ["What is biopiracy? Give one Indian example.", "State the role of GEAC."]
    }
  ],
  flashcards: [
    { k: "Term", c: "gmo", q: "What is a GMO?", a: "An organism whose genes are altered by manipulation." },
    { k: "Crop", c: "gmo", q: "GM rice enriched with vitamin A?", a: "Golden rice." },
    { k: "Bt", c: "bt", q: "Source of Bt toxin?", a: "Bacillus thuringiensis." },
    { k: "Bt", c: "bt", q: "Form of Bt toxin inside the bacterium?", a: "Inactive protoxin (crystals)." },
    { k: "Bt", c: "bt", q: "What activates Bt toxin in the insect?", a: "Alkaline pH of the gut." },
    { k: "Bt", c: "bt", q: "cry genes controlling cotton bollworms?", a: "cryIAc and cryIIAb." },
    { k: "RNAi", c: "rnai", q: "Nematode controlled by RNAi in tobacco?", a: "Meloidogyne incognita." },
    { k: "RNAi", c: "rnai", q: "Molecule that silences the target mRNA?", a: "Double-stranded RNA (dsRNA)." },
    { k: "Insulin", c: "insulin", q: "Bonds joining insulin chains?", a: "Disulphide bridges." },
    { k: "Insulin", c: "insulin", q: "Extra peptide removed from pro-insulin?", a: "C-peptide." },
    { k: "Insulin", c: "insulin", q: "Year human insulin was first made by rDNA?", a: "1983." },
    { k: "Therapy", c: "gene", q: "Disease treated in the first gene therapy (1990)?", a: "ADA (adenosine deaminase) deficiency." },
    { k: "Therapy", c: "gene", q: "Vector used to deliver ADA cDNA?", a: "Retroviral vector." },
    { k: "Diagnosis", c: "diag", q: "Technique to detect very low amounts of viral DNA?", a: "PCR." },
    { k: "Diagnosis", c: "diag", q: "Test based on antigen–antibody interaction?", a: "ELISA." },
    { k: "Animal", c: "trans", q: "Protein from transgenic animals used for emphysema?", a: "α-1-antitrypsin." },
    { k: "Animal", c: "trans", q: "First transgenic cow and its milk protein?", a: "Rosie; human α-lactalbumin." },
    { k: "Ethics", c: "ethics", q: "Indian body that approves GM research?", a: "GEAC (Genetic Engineering Approval Committee)." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A cotton field",
      text: "<p>A farmer switches to Bt cotton after years of heavy bollworm damage and pesticide use.</p>",
      qs: [
        { q: "What gives Bt cotton its pest resistance?", m: 2, type: "Bt", c: "bt", hint: "cry genes.", points: [{ p: "cry genes from Bacillus thuringiensis", m: 1, k: ["cry", "thuringiensis"] }, { p: "cryIAc and cryIIAb make Bt toxin against bollworms", m: 1, k: ["cryiac", "cryiiab", "bollworm"] }], structure: ["Source, genes."], model: "<p>It carries <b><i>cry</i> genes</b> from <i>Bacillus thuringiensis</i>; <b>cryIAc and cryIIAb</b> code a toxin that kills <b>cotton bollworms</b>.</p>" },
        { q: "Give one benefit to the farmer.", m: 1, type: "Benefit", c: "gmo", hint: "Sprays.", points: [{ p: "Less chemical pesticide use / lower cost / higher yield", m: 1, k: ["pesticide", "cost", "yield"] }], structure: ["One line."], model: "<p><b>Less chemical pesticide</b> is needed, cutting cost and pollution.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Healthy tobacco roots",
      text: "<p>A research farm grows transgenic tobacco that remains healthy in soil heavily infested with root-knot nematodes.</p>",
      qs: [
        { q: "Name the technique and the nematode.", m: 2, type: "RNAi", c: "rnai", hint: "Silencing.", points: [{ p: "RNA interference (RNAi)", m: 1, k: ["rnai", "interference"] }, { p: "Meloidogyne incognita", m: 1, k: ["meloidogyne"] }], structure: ["Technique, pest."], model: "<p><b>RNA interference (RNAi)</b> against the nematode <b><i>Meloidogyne incognita</i></b>.</p>" },
        { q: "How was the gene introduced?", m: 1, type: "Vector", c: "rnai", hint: "Bacterium.", points: [{ p: "Using Agrobacterium vectors", m: 1, k: ["agrobacterium"] }], structure: ["One line."], model: "<p>Nematode-specific genes were introduced into tobacco using <b><i>Agrobacterium</i></b> vectors.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "A safer insulin",
      text: "<p>A diabetic patient once had allergic reactions to insulin taken from animals. Her doctor switches her to human insulin made by bacteria.</p>",
      qs: [
        { q: "Why might animal insulin cause allergy, and why is human insulin better?", m: 2, type: "Reason", c: "insulin", hint: "Foreign protein.", points: [{ p: "Animal insulin is a foreign protein to humans", m: 1, k: ["foreign", "allergy"] }, { p: "Recombinant human insulin is identical to the body's own", m: 1, k: ["human", "identical"] }], structure: ["Problem, solution."], model: "<p>Animal insulin differs slightly and is treated as a <b>foreign protein</b>, causing allergy. <b>Recombinant human insulin</b> is the same as the body's own.</p>" },
        { q: "Outline how human insulin was made.", m: 2, type: "Process", c: "insulin", hint: "A and B separately.", points: [{ p: "DNA for A and B chains put into E. coli plasmids", m: 1, k: ["a and b", "plasmid", "e. coli"] }, { p: "Chains made separately, joined by disulphide bonds", m: 1, k: ["disulphide", "joined", "combined"] }], structure: ["Genes, joining."], model: "<p>DNA sequences for the <b>A and B chains</b> were put into <b>plasmids of <i>E. coli</i></b>. The bacteria made the two chains <b>separately</b>; they were extracted and <b>joined by disulphide bonds</b> to form human insulin.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Early warning",
      text: "<p>A hospital suspects a patient has HIV, but the infection is so recent that symptoms and antibodies are hard to detect.</p>",
      qs: [
        { q: "Which technique can find the virus at this stage, and why?", m: 2, type: "Diagnosis", c: "diag", hint: "Amplify.", points: [{ p: "PCR", m: 1, k: ["pcr"] }, { p: "Amplifies very low amounts of viral nucleic acid", m: 1, k: ["amplif", "low"] }], structure: ["Name, reason."], model: "<p><b>PCR</b>, because it <b>amplifies very low amounts</b> of viral genetic material to detectable levels long before symptoms appear.</p>" },
        { q: "Name another test based on antigen–antibody reaction.", m: 2, type: "Diagnosis", c: "diag", hint: "Four letters.", points: [{ p: "ELISA", m: 1, k: ["elisa"] }, { p: "Detects antigens or antibodies made against the pathogen", m: 1, k: ["antigen", "antibod"] }], structure: ["Name, basis."], model: "<p><b>ELISA</b> (enzyme-linked immunosorbent assay) detects pathogen <b>antigens or the antibodies</b> made against them.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "A child with weak immunity",
      text: "<p>A young child keeps getting serious infections. Tests show her cells cannot make the enzyme adenosine deaminase.</p>",
      qs: [
        { q: "Explain how gene therapy can help her.", m: 3, type: "Gene therapy", c: "gene", hint: "Lymphocytes, retrovirus.", points: [{ p: "Lymphocytes taken from blood and cultured outside", m: 1, k: ["lymphocyte", "cultur"] }, { p: "Functional ADA cDNA introduced with a retroviral vector", m: 1, k: ["ada", "cdna", "retrovir"] }, { p: "Cells returned to the patient", m: 1, k: ["returned", "infused", "back"] }], structure: ["Take, insert, return."], model: "<p>Her <b>lymphocytes</b> are taken from the blood and grown in culture. A <b>functional ADA cDNA</b> is introduced into them using a <b>retroviral vector</b>, and the corrected cells are <b>returned</b> to her body, where they make ADA.</p>" },
        { q: "Why must this be repeated, and how could it become permanent?", m: 1, type: "Limit", c: "gene", hint: "Not immortal.", points: [{ p: "Lymphocytes are not immortal; gene into early embryonic / bone-marrow cells for permanent cure", m: 1, k: ["not immortal", "embryonic", "bone marrow"] }], structure: ["One line."], model: "<p>Lymphocytes are <b>not immortal</b>, so infusions are repeated. Introducing the gene into cells at an <b>early embryonic stage</b> (or bone-marrow stem cells) could give a <b>permanent cure</b>.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "bt", q: "Bt toxin is produced by:", o: ["Bacillus thuringiensis", "Agrobacterium tumefaciens", "E. coli", "Thermus aquaticus"], a: 0, hint: "Bt.", why: "<b>Bacillus thuringiensis</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "gene", q: "The first clinical gene therapy was for:", o: ["ADA deficiency", "Diabetes", "Haemophilia", "Cancer"], a: 0, hint: "1990.", why: "<b>ADA deficiency</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "trans", q: "Most transgenic animals are:", o: ["Mice", "Cows", "Pigs", "Fish"], a: 0, hint: "Over 95%.", why: "<b>Mice</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "bt", q: "The cry gene that controls corn borer is:", o: ["cryIAb", "cryIAc", "cryIIAb", "cryIIIA"], a: 0, hint: "Corn.", why: "<b>cryIAb</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "rnai", q: "RNAi protects tobacco against:", o: ["Meloidogyne incognita", "Cotton bollworm", "Corn borer", "Aphids"], a: 0, hint: "Nematode.", why: "<b>Meloidogyne</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "insulin", q: "In mature insulin, the A and B chains are linked by:", o: ["Disulphide bridges", "Peptide bonds only", "Hydrogen bonds only", "Phosphodiester bonds"], a: 0, hint: "S–S.", why: "<b>Disulphide bridges</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "bt", q: "Bt toxin does not kill the bacterium itself because:", o: ["It exists as an inactive protoxin", "The bacterium has no gut", "It is made outside", "Bacteria are alkaline"], a: 0, hint: "Inactive form.", why: "<b>Inactive protoxin</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "trans", q: "α-1-antitrypsin from transgenic animals is used to treat:", o: ["Emphysema", "Diabetes", "AIDS", "Malaria"], a: 0, hint: "Lungs.", why: "<b>Emphysema</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "bt", q: "Bt toxin kills insects that eat Bt cotton.", r: "The alkaline gut of the insect activates the protoxin.", a: 0, hint: "Activation.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "diag", q: "PCR helps detect HIV before symptoms appear.", r: "PCR amplifies very small amounts of nucleic acid.", a: 0, hint: "Amplify.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "gene", q: "One infusion of corrected lymphocytes cures ADA deficiency permanently.", r: "Lymphocytes are not immortal cells.", a: 3, hint: "Repeat.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "gmo", q: "Golden rice is enriched with vitamin A.", a: true, hint: "β-carotene.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "ethics", q: "GEAC checks the safety of releasing GM organisms in India.", a: true, hint: "Committee.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "insulin", q: "The C-peptide is present in mature insulin.", a: false, hint: "Removed.", why: "False." },
    { id: "q15", t: "match", d: "E", m: 4, c: "gmo", q: "Match the application with its example.", pairs: [["Pest-resistant crop", "Bt cotton"], ["Nutrition-enhanced crop", "Golden rice"], ["Nematode-resistant crop", "RNAi tobacco"], ["Human milk protein", "Transgenic cow Rosie"]], hint: "Applications.", why: "Standard pairs." },
    { id: "q16", t: "match", d: "M", m: 4, c: "bt", q: "Match the Bt item with its description.", pairs: [["cryIAc", "Cotton bollworm"], ["cryIAb", "Corn borer"], ["Bt protoxin", "Activated by alkaline gut"], ["Bacillus thuringiensis", "Source of cry genes"]], hint: "Targets.", why: "Standard pairs." },
    { id: "q17", t: "match", d: "M", m: 4, c: "diag", q: "Match the technique with its use.", pairs: [["PCR", "Amplifies low amounts of DNA"], ["ELISA", "Antigen–antibody detection"], ["Labelled probe", "Finds mutated gene by autoradiography"], ["Retroviral vector", "Carries gene in gene therapy"]], hint: "Techniques.", why: "Standard uses." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "bt", q: "Genes coding for Bt toxin are called ______ genes.", acc: ["cry"], hint: "Crystal.", why: "<b>cry</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "insulin", q: "Pro-insulin contains an extra stretch called the ______ peptide.", acc: ["c", "c-peptide"], hint: "Letter.", why: "<b>C</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "gene", q: "ADA stands for adenosine ______.", acc: ["deaminase"], hint: "Enzyme.", why: "<b>Deaminase</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "rnai", q: "In RNAi, sense and antisense RNA form ______-stranded RNA.", acc: ["double", "ds"], hint: "Two strands.", why: "<b>Double</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "ethics", q: "What is the unauthorised use of a country's bio-resources by others called?", acc: ["biopiracy"], hint: "Piracy.", why: "<b>Biopiracy</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "trans", q: "Name the first transgenic cow.", acc: ["rosie"], hint: "1997.", why: "<b>Rosie</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "bt", q: "Explain how Bt toxin kills insects.", hint: "Protoxin, alkali, pores.", why: "", points: [{ p: "Protoxin crystals eaten by insect", m: 1, k: ["protoxin", "crystal"] }, { p: "Alkaline gut pH dissolves and activates toxin", m: 1, k: ["alkaline", "activat"] }, { p: "Binds midgut cells, creates pores → swelling, lysis, death", m: 1, k: ["pore", "midgut", "lysis"] }], model: "<p><i>B. thuringiensis</i> makes Bt toxin as inactive <b>protoxin crystals</b>. When an insect eats them, the <b>alkaline pH of its gut</b> dissolves the crystals and <b>activates</b> the toxin.</p><p>The active toxin binds the surface of <b>midgut epithelial cells</b> and creates <b>pores</b>, so the cells swell and burst (lysis) and the insect dies.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "rnai", q: "Describe how RNAi makes tobacco resistant to nematodes.", hint: "Sense + antisense.", why: "", points: [{ p: "Nematode-specific genes introduced via Agrobacterium", m: 1, k: ["agrobacterium", "nematode-specific"] }, { p: "Sense and antisense RNA form dsRNA", m: 1, k: ["sense", "antisense", "dsrna"] }, { p: "dsRNA silences nematode mRNA; parasite cannot survive", m: 1, k: ["silenc", "mrna", "survive"] }], model: "<p>Using <b><i>Agrobacterium</i></b> vectors, <b>nematode-specific genes</b> were introduced into tobacco so that the plant made both <b>sense and antisense RNA</b>.</p><p>These two complementary RNAs formed <b>double-stranded RNA</b>, which started RNAi and <b>silenced</b> a specific mRNA of <i>Meloidogyne incognita</i>. The nematode could not survive in the transgenic plant.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "insulin", q: "Describe the structure of insulin and how human insulin was produced by rDNA technology.", hint: "A, B, C.", why: "", points: [{ p: "Two chains A and B with disulphide bridges", m: 1, k: ["a and b", "disulphide"] }, { p: "Made as pro-insulin with C-peptide; C removed", m: 1, k: ["pro-insulin", "c-peptide"] }, { p: "DNA for A and B chains in E. coli plasmids (1983)", m: 1, k: ["plasmid", "1983", "e. coli"] }, { p: "Chains produced separately, extracted, joined", m: 1, k: ["separately", "joined", "combined"] }], model: "<p>Insulin has two short polypeptide chains, <b>A and B</b>, linked by <b>disulphide bridges</b>. In the body it is first made as <b>pro-insulin</b> with an extra <b>C-peptide</b>, which is removed during maturation.</p><p>In <b>1983</b> an American company prepared two DNA sequences for the A and B chains and put them into <b>plasmids of <i>E. coli</i></b>. The chains were produced <b>separately</b>, extracted and <b>joined by disulphide bonds</b> to give human insulin.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "trans", q: "Give four uses of transgenic animals with examples.", hint: "Physiology, disease, products, safety.", why: "", points: [{ p: "Normal physiology and development", m: 1, k: ["physiology", "development"] }, { p: "Disease models (cancer, cystic fibrosis, Alzheimer's)", m: 1, k: ["disease", "cancer", "alzheimer"] }, { p: "Biological products (α-1-antitrypsin; Rosie's milk)", m: 1, k: ["antitrypsin", "rosie"] }, { p: "Vaccine and chemical safety testing", m: 1, k: ["vaccine", "toxicity", "safety"] }], model: "<p>(i) <b>Normal physiology and development</b>: e.g. studying how genes control growth. (ii) <b>Study of disease</b>: models for cancer, cystic fibrosis, rheumatoid arthritis and Alzheimer's.</p><p>(iii) <b>Biological products</b>: <b>α-1-antitrypsin</b> for emphysema; the cow <b>Rosie</b> gave milk with human α-lactalbumin. (iv) <b>Vaccine safety</b> (e.g. polio vaccine tested on transgenic mice) and <b>chemical safety (toxicity) testing</b>.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "gmo", q: "(a) List four advantages of GM crops. (b) Explain the production and action of Bt cotton. (c) What ethical safeguards exist in India, and what is biopiracy?", hint: "Advantages, cry, GEAC.", why: "", points: [{ p: "(a) Abiotic stress tolerance; less pesticide", m: 1, k: ["stress", "pesticide"] }, { p: "(a) Fewer post-harvest losses; better nutrition / mineral use", m: 1, k: ["post-harvest", "nutrition", "mineral"] }, { p: "(b) cryIAc, cryIIAb from B. thuringiensis into cotton", m: 1, k: ["cryiac", "cryiiab", "thuringiensis"] }, { p: "(b) Protoxin activated in alkaline gut; pores; insect dies", m: 1, k: ["alkaline", "pore", "protoxin"] }, { p: "(c) GEAC decides on GM research and release", m: 1, k: ["geac"] }, { p: "(c) Biopiracy: unauthorised use/patents (basmati, turmeric, neem)", m: 1, k: ["biopiracy", "basmati", "patent"] }], model: "<p>(a) GM crops: (i) tolerate <b>abiotic stress</b> (cold, drought, salt, heat); (ii) need <b>less chemical pesticide</b>; (iii) reduce <b>post-harvest losses</b>; (iv) use minerals better and have <b>enhanced nutrition</b> (golden rice).</p><p>(b) <b><i>cry</i> genes</b> (cryIAc, cryIIAb) from <i>Bacillus thuringiensis</i> were introduced into cotton. The plant makes Bt toxin as an <b>inactive protoxin</b>. When a bollworm eats it, the <b>alkaline gut</b> activates the toxin, which binds midgut cells, <b>forms pores</b>, makes the cells burst and kills the insect.</p><p>(c) India's <b>GEAC</b> judges the validity of GM research and the safety of releasing GM organisms for public use. <b>Biopiracy</b> is the use of a nation's bio-resources or traditional knowledge by others without permission or fair payment, e.g. foreign patents on <b>basmati rice</b>, turmeric and neem.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "gmo", q: "A dry region needs crops that survive with little water. Biotechnology can best help by:", o: ["Developing drought-tolerant GM crops", "Using more pesticide", "Growing only Bt cotton", "Importing insulin"], a: 0, hint: "Abiotic stress.", why: "<b>Drought-tolerant crops</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "ethics", q: "A foreign company patents a traditional Indian rice variety without permission. This is an example of:", o: ["Biopiracy", "Gene therapy", "RNAi", "Molecular diagnosis"], a: 0, hint: "Bio-resource misuse.", why: "<b>Biopiracy</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "gene", passage: "A 4-year-old has a defective gene for an immune enzyme. Doctors plan to give her corrected blood cells.", q: "The enzyme missing is:", o: ["Adenosine deaminase", "Insulin", "Lysozyme", "Amylase"], a: 0, hint: "ADA.", why: "<b>ADA</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "gene", passage: "Same child.", q: "The cells corrected and returned are:", o: ["Lymphocytes", "RBCs", "Neurons", "Platelets"], a: 0, hint: "Immune cells.", why: "<b>Lymphocytes</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "gene", passage: "Same child.", q: "The gene is introduced into her cells using a:", o: ["Retroviral vector", "Gene gun", "Ti plasmid", "Bacteriophage only"], a: 0, hint: "Virus.", why: "<b>Retroviral vector</b>." }
  ],
  find: {
    mcq: [
      { s: "Crops altered to resist drought and pests.", o: ["GM crops", "Organic farming", "Biopiracy", "ELISA"], a: 0, c: "gmo", d: "E", why: "<b>GM crops</b>." },
      { s: "Rice enriched with vitamin A.", o: ["Golden rice (GM crop)", "Bt cotton", "RNAi tobacco", "Basmati patent"], a: 0, c: "gmo", d: "M", why: "<b>Golden rice</b>." },
      { s: "Bollworms die after eating cotton leaves.", o: ["Bt cotton", "RNAi tobacco", "Golden rice", "Gene therapy"], a: 0, c: "bt", d: "E", why: "<b>Bt cotton</b>." },
      { s: "Crystals turn toxic in an alkaline gut.", o: ["Bt protoxin activation", "Insulin folding", "dsRNA silencing", "ELISA"], a: 0, c: "bt", d: "M", why: "<b>Bt toxin</b>." },
      { s: "Toxin stays harmless inside the bacterium.", o: ["Inactive protoxin", "Active toxin", "Insulin", "Antitrypsin"], a: 0, c: "bt", d: "C", why: "<b>Protoxin</b>." },
      { s: "Sense and antisense RNA block a parasite gene.", o: ["RNA interference", "Gene therapy", "PCR", "Biopiracy"], a: 0, c: "rnai", d: "M", why: "<b>RNAi</b>." },
      { s: "Two chains joined by disulphide bridges.", o: ["Insulin", "Bt toxin", "Antibody only", "ADA"], a: 0, c: "insulin", d: "E", why: "<b>Insulin</b>." },
      { s: "C-peptide removed during maturation.", o: ["Pro-insulin → insulin", "Protoxin → toxin", "dsRNA", "cDNA"], a: 0, c: "insulin", d: "M", why: "<b>Pro-insulin</b>." },
      { s: "Normal gene put into a patient's cells.", o: ["Gene therapy", "Molecular diagnosis", "RNAi", "Bt cotton"], a: 0, c: "gene", d: "E", why: "<b>Gene therapy</b>." },
      { s: "Corrected lymphocytes returned to the child.", o: ["Gene therapy for ADA deficiency", "Insulin production", "ELISA", "Biopiracy"], a: 0, c: "gene", d: "M", why: "<b>ADA gene therapy</b>." },
      { s: "Virus found before any symptoms.", o: ["Molecular diagnosis (PCR)", "Gene therapy", "Transgenic cow", "GEAC"], a: 0, c: "diag", d: "M", why: "<b>PCR diagnosis</b>." },
      { s: "Radioactive probe finds a mutated gene.", o: ["Molecular diagnosis", "RNAi", "Bt toxin", "Biopiracy"], a: 0, c: "diag", d: "C", why: "<b>Probe diagnosis</b>." },
      { s: "Mice used to test polio vaccine safety.", o: ["Transgenic animals", "GM crops", "Gene therapy", "ELISA"], a: 0, c: "trans", d: "E", why: "<b>Transgenic animals</b>." },
      { s: "Cow's milk with human α-lactalbumin.", o: ["Transgenic animal (Rosie)", "Golden rice", "Insulin", "RNAi"], a: 0, c: "trans", d: "M", why: "<b>Rosie</b>." },
      { s: "Foreign patents on basmati and neem.", o: ["Biopiracy", "Gene therapy", "GEAC approval", "RNAi"], a: 0, c: "ethics", d: "C", why: "<b>Biopiracy</b>." },
      { s: "Indian committee for GM safety.", o: ["GEAC", "WHO", "ELISA", "ADA"], a: 0, c: "ethics", d: "E", why: "<b>GEAC</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["cryIAc.", "Bt cotton and Bt toxin", "bt"], ["Meloidogyne.", "RNA interference and pest resistance", "rnai"], ["A and B chains.", "Genetically engineered insulin", "insulin"], ["ADA deficiency.", "Gene therapy", "gene"], ["PCR and ELISA.", "Molecular diagnosis", "diag"], ["GEAC.", "Ethical issues, GEAC and biopiracy", "ethics"]] }
    ],
    wrong: [
      { stmts: ["Bt toxin is a protoxin in the bacterium.", "It is activated in an alkaline gut.", "It kills the bacterium that makes it.", "cryIAb controls corn borer."], a: 2, c: "bt", why: "It does <b>not</b> harm the bacterium (inactive form)." },
      { stmts: ["Insulin has A and B chains.", "Chains are linked by disulphide bridges.", "Mature insulin keeps the C-peptide.", "Human insulin was made in E. coli."], a: 2, c: "insulin", why: "The C-peptide is <b>removed</b>." },
      { stmts: ["Most transgenic animals are mice.", "α-1-antitrypsin treats emphysema.", "Rosie was a transgenic sheep.", "Transgenic mice test vaccine safety."], a: 2, c: "trans", why: "Rosie was a <b>cow</b>." }
    ],
    para: [
      { target: "RNA interference and pest resistance", c: "rnai", sents: ["A farmer's tobacco roots used to swell and rot.", "New plants made RNA that silenced a vital gene of the root nematode.", "His tractor was old.", "The market was far."], a: 1, why: "<b>RNAi</b>." },
      { target: "Molecular diagnosis", c: "diag", sents: ["A lab received a blood sample.", "Technicians amplified a tiny amount of viral DNA to confirm an infection early.", "The lab had blue walls.", "It was raining."], a: 1, why: "<b>PCR diagnosis</b>." },
      { target: "Transgenic animals", c: "trans", sents: ["A research farm kept special cows.", "One cow's milk carried a human protein because a human gene had been added.", "The farm had a pond.", "Visitors came on Sundays."], a: 1, why: "<b>Transgenic animal</b>." }
    ],
    explain: [
      { s: "Bt cotton needs fewer pesticide sprays.", o: ["The plant makes its own insect toxin", "Cotton has no pests", "Sprays are banned", "Toxin is in the soil"], a: 0, c: "bt", why: "<b>Own toxin</b>." },
      { s: "Recombinant insulin causes fewer allergies.", o: ["It is identical to human insulin", "It has no protein", "It is a vitamin", "It is taken orally"], a: 0, c: "insulin", why: "<b>Identical to human</b>." },
      { s: "ADA gene therapy is repeated periodically.", o: ["Lymphocytes are not immortal", "The gene is lost from DNA", "ADA is toxic", "Retroviruses multiply"], a: 0, c: "gene", why: "<b>Not immortal</b>." },
      { s: "GEAC reviews GM crops before release.", o: ["To check safety for people and environment", "To raise prices", "To stop all research", "To patent seeds abroad"], a: 0, c: "ethics", why: "<b>Safety check</b>." }
    ]
  }
});
