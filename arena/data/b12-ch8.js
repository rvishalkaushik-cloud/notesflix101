/* Revision Arena · Class XII Biology · Chapter 8 · Microbes in Human Welfare (rationalised syllabus). Original cases. */
NFArena.register({
  id: "b12-ch8", cls: "XII", subject: "Biology", unit: "Chapter", num: "8",
  title: "Microbes in Human Welfare",
  tagline: "Microbes in household food, industrial products (beverages, antibiotics, acids, enzymes, bioactive molecules), sewage treatment and BOD, biogas, biocontrol agents and biofertilisers.",
  notesLink: "../#b12-ch8",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Biology hard: about 4 pages. Microbe–product tables, sewage treatment, biogas and biocontrol, solved questions (incl. a 5-mark one), MCQs and practice. Free to view, print and download as PDF.", url:"print/b12-ch8-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: microbe–product matching, sewage treatment steps, biogas, IPM and biofertilisers, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/b12-ch8-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    house: { n: "Microbes in household products", s: "home" },
    bev: { n: "Fermented beverages and antibiotics", s: "industry" },
    chem: { n: "Organic acids, enzymes and bioactive molecules", s: "industry" },
    sewage: { n: "Sewage treatment and BOD", s: "sewage" },
    biogas: { n: "Biogas production", s: "sewage" },
    biocon: { n: "Biocontrol agents", s: "farm" },
    biofert: { n: "Biofertilisers", s: "farm" }
  },
  overview: {
    text: "Microbes are not only germs. <b>Lactobacillus</b> turns milk into curd, <b>yeast</b> raises bread dough, and bacteria ripen cheese. In industry they make <b>beverages</b>, <b>antibiotics</b> such as penicillin, <b>organic acids</b>, <b>enzymes</b> and medicines such as <b>cyclosporin A</b> and <b>statins</b>. In <b>sewage treatment</b> aerobic microbes form <b>flocs</b> that cut the <b>BOD</b>, and anaerobic <b>methanogens</b> make <b>biogas</b>. On farms, <b>biocontrol agents</b> replace chemical pesticides and <b>biofertilisers</b> enrich the soil.",
    points: [
      "Lactobacillus also raises vitamin B₁₂ in curd.",
      "Penicillin: discovered by Fleming from Penicillium notatum.",
      "High BOD = more organic pollution in water.",
      "Biogas is mainly methane, made by methanogens such as Methanobacterium."
    ],
    map: {
      center: "Useful microbes",
      branches: [
        { t: "Home", c: ["Curd", "Dough and bread", "Cheese", "Toddy"] },
        { t: "Industry", c: ["Antibiotics", "Citric acid", "Streptokinase", "Statins"] },
        { t: "Waste", c: ["Primary treatment", "Flocs and BOD", "Activated sludge", "Biogas"] },
        { t: "Farm", c: ["Bt, Trichoderma", "Baculoviruses", "Rhizobium", "Cyanobacteria"] }
      ]
    }
  },
  sections: [
    {
      id: "home", title: "Microbes at home", sub: "Food from fermentation", icon: "🥛", color: "#2F6BFF",
      quick: [
        "<b>Lactic acid bacteria (LAB)</b> such as <i>Lactobacillus</i> turn milk into <b>curd</b>: they make lactic acid, which coagulates and partly digests milk proteins.",
        "A little curd added to fresh milk acts as an <b>inoculum</b> (starter) containing millions of LAB. LAB also <b>increase vitamin B₁₂</b> and check harmful microbes in the stomach.",
        "Dough for <b>idli and dosa</b> is fermented by bacteria; the CO₂ they release makes it puff up. <b>Bread</b> dough is fermented by baker's yeast, <i>Saccharomyces cerevisiae</i>.",
        "<b>Toddy</b>, a traditional drink in south India, is made by fermenting palm sap. Microbes are also used to ferment fish, soybean and bamboo shoots.",
        "<b>Cheese</b>: the large holes in Swiss cheese come from CO₂ released by the bacterium <i>Propionibacterium sharmanii</i>; Roquefort cheese is ripened by specific fungi.",
        "Fermentation improves taste, texture, nutrition and shelf life of foods."
      ],
      cards: [
        { t: "Home hook", tag: "hook", b: "<p><b>“Curd–Lacto, bread–yeast, Swiss holes–Propioni.”</b></p>" }
      ],
      exam: ["Explain how curd is formed and why it is nutritious.", "Name the microbe for Swiss cheese and its role."]
    },
    {
      id: "industry", title: "Microbes in industry", sub: "Large-scale products", icon: "🏭", color: "#12B5A6",
      quick: [
        "Industrial production uses large vessels called <b>fermentors</b>. Brewer's yeast <i>Saccharomyces cerevisiae</i> ferments malted cereals and fruit juices to make <b>ethanol</b> and fermented beverages; some are distilled, some are not.",
        "<b>Antibiotics</b> are chemicals made by some microbes that kill or slow other (disease-causing) microbes. <b>Penicillin</b> was the first, discovered by <b>Alexander Fleming</b>, who saw that the mould <i>Penicillium notatum</i> stopped <i>Staphylococcus</i> growing.",
        "<b>Chain and Florey</b> established penicillin as an effective antibiotic; the three shared the 1945 Nobel Prize. Antibiotics greatly reduced deaths from plague, whooping cough, diphtheria and leprosy.",
        "<b>Organic acids</b>: citric acid — <i>Aspergillus niger</i> (fungus); acetic acid — <i>Acetobacter aceti</i>; butyric acid — <i>Clostridium butylicum</i>; lactic acid — <i>Lactobacillus</i>.",
        "<b>Enzymes</b>: <b>lipases</b> in detergents remove oily stains; <b>pectinases and proteases</b> clear bottled fruit juices; <b>streptokinase</b> (from <i>Streptococcus</i>, now made by genetic engineering) dissolves blood clots in heart-attack patients.",
        "<b>Bioactive molecules</b>: <b>cyclosporin A</b> (from the fungus <i>Trichoderma polysporum</i>) is an immunosuppressant for organ transplants; <b>statins</b> (from the yeast <i>Monascus purpureus</i>) lower blood cholesterol by competitively inhibiting an enzyme of cholesterol synthesis."
      ],
      cards: [
        { t: "Product–microbe pairs", tag: "hook", b: "<p>Citric–<i>Aspergillus</i>, acetic–<i>Acetobacter</i>, butyric–<i>Clostridium</i>, lactic–<i>Lactobacillus</i>.</p>" }
      ],
      exam: ["Name four products with the microbe for each.", "Give the source and use of cyclosporin A and statins."]
    },
    {
      id: "sewage", title: "Sewage treatment and biogas", sub: "Microbes clean water", icon: "💧", color: "#FF8A1F",
      quick: [
        "<b>Sewage</b> is municipal waste water with a lot of organic matter and microbes. It is treated in <b>sewage treatment plants (STPs)</b> before release into rivers.",
        "<b>Primary treatment</b> (physical): sequential filtration removes floating debris; grit (soil, pebbles) settles by sedimentation. Settled solids form <b>primary sludge</b>; the liquid (<b>primary effluent</b>) goes on.",
        "<b>Secondary (biological) treatment</b>: effluent is stirred and air is pumped into large <b>aeration tanks</b>. Aerobic microbes grow into <b>flocs</b> (bacteria with fungal filaments) that eat organic matter and lower the <b>BOD</b>.",
        "<b>BOD</b> (biochemical oxygen demand): the oxygen that would be used if all the organic matter in 1 litre of water were oxidised by bacteria. Higher BOD = more polluted water.",
        "When BOD falls enough, effluent goes to a settling tank where flocs settle as <b>activated sludge</b>. Part is pumped back to the aeration tank as inoculum; the rest goes to <b>anaerobic sludge digesters</b>, where bacteria produce <b>biogas</b> (methane, H₂S, CO₂).",
        "<b>Biogas</b>: methane-rich gas made by <b>methanogens</b> such as <i>Methanobacterium</i>, found in sludge and in the rumen of cattle. A biogas plant has a concrete tank (10–15 ft deep) for cattle dung slurry, a floating cover and an outlet; technology developed in India by IARI and KVIC."
      ],
      cards: [
        { t: "Worked: BOD", tag: "numerical", b: "<p>Sample A: BOD 300 mg/L; sample B: 30 mg/L ⇒ A has about <b>10 times</b> more organic pollution.</p>" }
      ],
      exam: ["Describe primary and secondary sewage treatment.", "Draw and label a biogas plant."]
    },
    {
      id: "farm", title: "Microbes on the farm", sub: "Biocontrol and biofertilisers", icon: "🌾", color: "#7B4DFF",
      quick: [
        "<b>Biocontrol</b>: using living organisms to control pests and diseases instead of chemicals. Ladybird beetles eat <b>aphids</b>; dragonflies eat <b>mosquitoes</b>.",
        "<i>Bacillus thuringiensis</i> (<b>Bt</b>) spores are sprayed on plants; caterpillars that eat them are killed by a toxin released in their gut. Bt toxin genes are also put into crops (Bt cotton).",
        "<i>Trichoderma</i> (free-living fungus of the root zone) controls several plant pathogens. <b>Baculoviruses</b> (genus <i>Nucleopolyhedrovirus</i>) attack insects; they are <b>species-specific</b>, narrow-spectrum and harmless to beneficial insects — ideal for <b>IPM</b> (integrated pest management).",
        "<b>Biofertilisers</b> enrich soil nutrients. <i>Rhizobium</i> fixes nitrogen in root nodules of legumes; free-living <i>Azotobacter</i> and <i>Azospirillum</i> fix nitrogen in soil.",
        "<b>Mycorrhiza</b>: fungi such as <i>Glomus</i> live with plant roots and absorb <b>phosphorus</b>; they also give resistance to root pathogens and drought.",
        "<b>Cyanobacteria</b> (<i>Anabaena, Nostoc, Oscillatoria</i>) fix nitrogen in <b>paddy fields</b> and add organic matter. Biofertilisers reduce chemical fertiliser use and protect the environment."
      ],
      cards: [
        { t: "Farm hook", tag: "hook", b: "<p><b>“Bt kills caterpillars, Glomus grabs phosphorus, Anabaena feeds paddy.”</b></p>" }
      ],
      exam: ["Why are baculoviruses good for IPM?", "Name three types of biofertilisers with examples."]
    }
  ],
  flashcards: [
    { k: "Microbe", c: "house", q: "Bacterium that turns milk into curd?", a: "Lactobacillus (LAB)." },
    { k: "Vitamin", c: "house", q: "Vitamin increased in curd by LAB?", a: "Vitamin B₁₂." },
    { k: "Microbe", c: "house", q: "Microbe for large holes in Swiss cheese?", a: "Propionibacterium sharmanii." },
    { k: "Microbe", c: "house", q: "Yeast used for bread?", a: "Saccharomyces cerevisiae." },
    { k: "Scientist", c: "bev", q: "Who discovered penicillin?", a: "Alexander Fleming." },
    { k: "Source", c: "bev", q: "Mould that makes penicillin?", a: "Penicillium notatum." },
    { k: "Acid", c: "chem", q: "Microbe for citric acid?", a: "Aspergillus niger." },
    { k: "Acid", c: "chem", q: "Microbe for acetic acid?", a: "Acetobacter aceti." },
    { k: "Enzyme", c: "chem", q: "Clot-busting enzyme from Streptococcus?", a: "Streptokinase." },
    { k: "Drug", c: "chem", q: "Immunosuppressant from Trichoderma polysporum?", a: "Cyclosporin A." },
    { k: "Drug", c: "chem", q: "Cholesterol-lowering agent from Monascus purpureus?", a: "Statins." },
    { k: "Term", c: "sewage", q: "What does BOD measure?", a: "Oxygen needed by microbes to oxidise organic matter in 1 L water." },
    { k: "Term", c: "sewage", q: "Masses of bacteria and fungal filaments in aeration tanks?", a: "Flocs." },
    { k: "Microbe", c: "biogas", q: "Bacteria that produce methane?", a: "Methanogens (e.g. Methanobacterium)." },
    { k: "Agent", c: "biocon", q: "Bacterium sprayed to kill caterpillars?", a: "Bacillus thuringiensis (Bt)." },
    { k: "Agent", c: "biocon", q: "Insect viruses used in IPM?", a: "Baculoviruses (Nucleopolyhedrovirus)." },
    { k: "Fertiliser", c: "biofert", q: "Fungus of mycorrhiza that absorbs phosphorus?", a: "Glomus." },
    { k: "Fertiliser", c: "biofert", q: "Cyanobacterium used in paddy fields?", a: "Anabaena (or Nostoc)." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Setting curd at home",
      text: "<p>A grandmother adds a spoon of old curd to warm milk and leaves it overnight. By morning the milk has set into curd.</p>",
      qs: [
        { q: "Which microbes act, and what does the spoon of curd supply?", m: 2, type: "Household", c: "house", hint: "Starter.", points: [{ p: "Lactobacillus / lactic acid bacteria", m: 1, k: ["lactobacillus", "lab", "lactic acid bacteria"] }, { p: "Inoculum (starter) with millions of LAB", m: 1, k: ["inoculum", "starter"] }], structure: ["Microbe, role."], model: "<p><b>Lactic acid bacteria (<i>Lactobacillus</i>)</b>. The spoon of curd is an <b>inoculum</b> (starter) carrying millions of LAB.</p>" },
        { q: "Why is curd more nutritious than milk?", m: 1, type: "Nutrition", c: "house", hint: "Vitamin.", points: [{ p: "LAB increase vitamin B₁₂", m: 1, k: ["b12", "b₁₂", "vitamin"] }], structure: ["One line."], model: "<p>LAB <b>increase vitamin B₁₂</b> and partly digest milk proteins.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "A mould on a plate",
      text: "<p>A scientist notices that bacteria fail to grow around a mould that has accidentally contaminated a culture plate.</p>",
      qs: [
        { q: "Name the historic discovery and the mould.", m: 2, type: "Antibiotic", c: "bev", hint: "Fleming.", points: [{ p: "Penicillin (first antibiotic), by Fleming", m: 1, k: ["penicillin", "fleming"] }, { p: "Penicillium notatum", m: 1, k: ["penicillium"] }], structure: ["Discovery, mould."], model: "<p>It mirrors <b>Fleming's discovery of penicillin</b>, the first antibiotic, produced by the mould <b><i>Penicillium notatum</i></b>.</p>" },
        { q: "What is an antibiotic?", m: 1, type: "Definition", c: "bev", hint: "Against life.", points: [{ p: "Microbial chemical that kills or retards disease-causing microbes", m: 1, k: ["kill", "retard", "microbes"] }], structure: ["One line."], model: "<p>A chemical made by some microbes that <b>kills or slows the growth of other disease-causing microbes</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Two water samples",
      text: "<p>An environmental club tests two samples. River water upstream of a town has a BOD of 20 mg/L; water just below a drain has a BOD of 400 mg/L.</p>",
      qs: [
        { q: "Which sample is more polluted, and by how many times in terms of BOD?", m: 2, type: "BOD", c: "sewage", hint: "Higher BOD.", points: [{ p: "Water below the drain", m: 1, k: ["drain", "downstream", "below"] }, { p: "400 / 20 = 20 times", m: 1, k: ["20"] }], structure: ["Sample, ratio."], model: "<p>The water <b>below the drain</b> is more polluted; its BOD is 400/20 = <b>20 times</b> higher.</p>" },
        { q: "How would secondary treatment lower this BOD?", m: 2, type: "Treatment", c: "sewage", hint: "Aeration.", points: [{ p: "Aeration tanks; aerobic microbes form flocs", m: 1, k: ["aeration", "flocs"] }, { p: "Flocs consume organic matter, reducing BOD", m: 1, k: ["organic matter", "reduce"] }], structure: ["Process, effect."], model: "<p>In <b>aeration tanks</b> air is pumped in and aerobic microbes grow as <b>flocs</b>, which consume the organic matter, so the <b>BOD falls</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "A village energy plan",
      text: "<p>A village with many cattle wants a cheap cooking fuel and good manure. An engineer suggests a biogas plant.</p>",
      qs: [
        { q: "Which microbes make biogas, and what is its main gas?", m: 2, type: "Biogas", c: "biogas", hint: "Anaerobic.", points: [{ p: "Methanogens (e.g. Methanobacterium)", m: 1, k: ["methanogen", "methanobacterium"] }, { p: "Mainly methane (with CO₂, H₂S)", m: 1, k: ["methane"] }], structure: ["Microbe, gas."], model: "<p><b>Methanogens</b> such as <i>Methanobacterium</i>, working anaerobically, make biogas that is mainly <b>methane</b>, with CO₂ and H₂S.</p>" },
        { q: "Why is cattle dung a good input, and what else does the plant give?", m: 2, type: "Use", c: "biogas", hint: "Rumen.", points: [{ p: "Dung already has methanogens from the rumen", m: 1, k: ["rumen", "methanogens"] }, { p: "Spent slurry is used as manure", m: 1, k: ["manure", "fertiliser", "slurry"] }], structure: ["Reason, by-product."], model: "<p>Cattle dung is rich in <b>methanogens</b> from the cattle's <b>rumen</b>. The spent slurry is a good <b>manure</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Going chemical-free",
      text: "<p>A farmer growing cotton and rice wants to cut chemical pesticides and fertilisers without lowering yield.</p>",
      qs: [
        { q: "Suggest two biocontrol methods and explain one.", m: 3, type: "Biocontrol", c: "biocon", hint: "Bt, baculovirus.", points: [{ p: "Bacillus thuringiensis spray (or Bt cotton)", m: 1, k: ["thuringiensis", "bt"] }, { p: "Baculoviruses / Trichoderma / ladybirds", m: 1, k: ["baculovirus", "trichoderma", "ladybird"] }, { p: "Explanation: Bt toxin kills caterpillars in gut, or baculovirus species-specific for IPM", m: 1, k: ["toxin", "gut", "species-specific", "ipm"] }], structure: ["Two methods, explain one."], model: "<p>(i) Spray <b><i>Bacillus thuringiensis</i></b> spores (or grow Bt cotton). (ii) Use <b>baculoviruses</b> or <i>Trichoderma</i>.</p><p>When caterpillars eat Bt, a <b>toxin released in their gut</b> kills them, while other insects are unharmed. Baculoviruses are <b>species-specific</b>, so they suit <b>integrated pest management</b>.</p>" },
        { q: "Name one biofertiliser for each crop.", m: 1, type: "Biofertiliser", c: "biofert", hint: "Paddy.", points: [{ p: "Rice: cyanobacteria (Anabaena/Nostoc); cotton: Azotobacter/mycorrhiza", m: 1, k: ["anabaena", "nostoc", "azotobacter", "glomus", "mycorrhiza"] }], structure: ["Two names."], model: "<p>Rice: <b>cyanobacteria</b> such as <i>Anabaena</i> or <i>Nostoc</i>. Cotton: free-living <b><i>Azotobacter</i></b> or <b>mycorrhiza</b> (<i>Glomus</i>).</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "house", q: "Curd is formed from milk by:", o: ["Lactobacillus", "Aspergillus", "Acetobacter", "Rhizobium"], a: 0, hint: "LAB.", why: "<b>Lactobacillus</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "bev", q: "Penicillin was discovered by:", o: ["Alexander Fleming", "Louis Pasteur", "Robert Koch", "Edward Jenner"], a: 0, hint: "Mould on plate.", why: "<b>Fleming</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "biofert", q: "Which is a symbiotic nitrogen-fixer in legume nodules?", o: ["Rhizobium", "Azotobacter", "Glomus", "Trichoderma"], a: 0, hint: "Nodules.", why: "<b>Rhizobium</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "chem", q: "Citric acid is produced commercially by:", o: ["Aspergillus niger", "Acetobacter aceti", "Clostridium butylicum", "Lactobacillus"], a: 0, hint: "Fungus.", why: "<b>Aspergillus niger</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "chem", q: "Statins are obtained from:", o: ["Monascus purpureus", "Trichoderma polysporum", "Streptococcus", "Penicillium"], a: 0, hint: "Yeast.", why: "<b>Monascus purpureus</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "biocon", q: "Baculoviruses used as biocontrol belong to the genus:", o: ["Nucleopolyhedrovirus", "Bacillus", "Trichoderma", "Glomus"], a: 0, hint: "NPV.", why: "<b>Nucleopolyhedrovirus</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "sewage", q: "The main purpose of secondary sewage treatment is to:", o: ["Reduce BOD by microbial action", "Remove grit", "Add chlorine only", "Increase organic matter"], a: 0, hint: "Flocs.", why: "<b>Reduce BOD</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "chem", q: "Cyclosporin A is used as:", o: ["An immunosuppressant in organ transplants", "A blood-cholesterol lowerer", "A clot buster", "A detergent enzyme"], a: 0, hint: "Transplants.", why: "<b>Immunosuppressant</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "sewage", q: "High BOD indicates heavily polluted water.", r: "More organic matter needs more oxygen for microbial breakdown.", a: 0, hint: "Organic load.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "biocon", q: "Baculoviruses are suitable for integrated pest management.", r: "They are species-specific and do not harm beneficial insects.", a: 0, hint: "Narrow spectrum.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "biogas", q: "Biogas is produced by aerobic bacteria.", r: "Methanogens produce methane from organic waste.", a: 3, hint: "Anaerobic.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "house", q: "Bread dough rises due to CO₂ released by yeast.", a: true, hint: "Fermentation.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "biofert", q: "Mycorrhizal fungi help plants absorb phosphorus.", a: true, hint: "Glomus.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "chem", q: "Lipases are used in detergents to remove oily stains.", a: true, hint: "Fat-digesting.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "chem", q: "Match the acid with the microbe.", pairs: [["Citric acid", "Aspergillus niger"], ["Acetic acid", "Acetobacter aceti"], ["Butyric acid", "Clostridium butylicum"], ["Lactic acid", "Lactobacillus"]], hint: "Pairs.", why: "Standard pairs." },
    { id: "q16", t: "match", d: "M", m: 4, c: "chem", q: "Match the product with its use.", pairs: [["Streptokinase", "Dissolves blood clots"], ["Cyclosporin A", "Prevents transplant rejection"], ["Statins", "Lower blood cholesterol"], ["Pectinase", "Clears fruit juice"]], hint: "Uses.", why: "Standard uses." },
    { id: "q17", t: "match", d: "M", m: 4, c: "biocon", q: "Match the agent with its target.", pairs: [["Ladybird beetle", "Aphids"], ["Dragonfly", "Mosquitoes"], ["Bacillus thuringiensis", "Butterfly caterpillars"], ["Trichoderma", "Plant fungal pathogens"]], hint: "Biocontrol.", why: "Standard pairs." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "house", q: "Large holes in Swiss cheese are due to CO₂ from ______ sharmanii.", acc: ["propionibacterium"], hint: "Bacterium.", why: "<b>Propionibacterium</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "sewage", q: "Masses of bacteria and fungal filaments formed in aeration tanks are called ______.", acc: ["flocs", "floc"], hint: "Mesh-like.", why: "<b>Flocs</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "biogas", q: "Methanogens are also found in the ______ of cattle.", acc: ["rumen"], hint: "Stomach part.", why: "<b>Rumen</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "sewage", q: "A sample with BOD 360 mg/L is ______ times as polluted (by BOD) as one with 40 mg/L.", acc: ["9", "nine"], hint: "360/40.", why: "<b>9</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "biofert", q: "Name a cyanobacterium used as a biofertiliser in paddy fields.", acc: ["anabaena", "nostoc", "oscillatoria"], hint: "Blue-green.", why: "<b>Anabaena</b> (or Nostoc, Oscillatoria)." },
    { id: "q23", t: "short", d: "M", m: 1, c: "chem", q: "Name the enzyme used as a 'clot buster'.", acc: ["streptokinase"], hint: "Streptococcus.", why: "<b>Streptokinase</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "sewage", q: "Describe primary treatment of sewage.", hint: "Physical.", why: "", points: [{ p: "Physical removal of large and small particles", m: 1, k: ["physical"] }, { p: "Sequential filtration removes floating debris; grit removed by sedimentation", m: 1, k: ["filtration", "sedimentation", "grit"] }, { p: "Primary sludge settles; primary effluent goes to secondary treatment", m: 1, k: ["primary sludge", "effluent"] }], model: "<p>Primary treatment is <b>physical</b>. Floating debris is removed by <b>sequential filtration</b>, and grit (soil, small pebbles) by <b>sedimentation</b>.</p><p>Solids that settle form the <b>primary sludge</b>; the liquid above it, the <b>primary effluent</b>, is sent for secondary treatment.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "biocon", q: "What is biological control? Explain the use of Bt and Trichoderma.", hint: "Living agents.", why: "", points: [{ p: "Use of organisms to control pests/diseases instead of chemicals", m: 1, k: ["organisms", "chemical"] }, { p: "Bt spores: toxin released in caterpillar gut kills it", m: 1, k: ["thuringiensis", "toxin", "caterpillar"] }, { p: "Trichoderma: soil fungus controlling plant pathogens", m: 1, k: ["trichoderma", "pathogen"] }], model: "<p><b>Biological control</b> uses natural enemies and microbes to control pests and plant diseases, reducing chemical pesticides.</p><p><b><i>Bacillus thuringiensis</i></b>: dried spores are sprayed on plants; caterpillars that eat them are killed by a <b>toxin released in their gut</b>. <b><i>Trichoderma</i></b>: a free-living fungus of the root zone that controls several <b>plant pathogens</b>.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "sewage", q: "Describe secondary treatment of sewage and the fate of activated sludge.", hint: "Aeration, flocs, digesters.", why: "", points: [{ p: "Primary effluent stirred in aeration tanks with air", m: 1, k: ["aeration"] }, { p: "Aerobic microbes form flocs; BOD falls", m: 1, k: ["flocs", "bod"] }, { p: "Settling tank: activated sludge; part returned as inoculum", m: 1, k: ["activated sludge", "inoculum"] }, { p: "Rest to anaerobic digesters → biogas; effluent released", m: 1, k: ["anaerobic", "digester", "biogas"] }], model: "<p>Primary effluent goes into large <b>aeration tanks</b>, where it is stirred and air is pumped in. Aerobic microbes grow into <b>flocs</b> and consume organic matter, greatly reducing the <b>BOD</b>.</p><p>The effluent then passes to a <b>settling tank</b>; flocs settle as <b>activated sludge</b>. Part is pumped back to the aeration tank as an <b>inoculum</b>; the rest goes to <b>anaerobic sludge digesters</b>, where bacteria produce <b>biogas</b>. The treated effluent is released into rivers.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "biofert", q: "What are biofertilisers? Describe three groups with examples and roles.", hint: "Bacteria, fungi, cyanobacteria.", why: "", points: [{ p: "Organisms that enrich soil nutrients", m: 1, k: ["enrich", "nutrient"] }, { p: "Bacteria: Rhizobium (nodules), Azotobacter, Azospirillum fix N₂", m: 1, k: ["rhizobium", "azotobacter"] }, { p: "Fungi: mycorrhiza (Glomus) absorb phosphorus", m: 1, k: ["glomus", "phosphorus"] }, { p: "Cyanobacteria: Anabaena, Nostoc in paddy", m: 1, k: ["anabaena", "nostoc"] }], model: "<p><b>Biofertilisers</b> are organisms that <b>enrich the nutrient quality of soil</b>.</p><p>(i) <b>Bacteria</b>: <i>Rhizobium</i> fixes nitrogen in legume root nodules; free-living <i>Azotobacter</i> and <i>Azospirillum</i> fix nitrogen in soil. (ii) <b>Fungi</b>: mycorrhizal <i>Glomus</i> absorbs <b>phosphorus</b> and gives resistance to root pathogens and drought. (iii) <b>Cyanobacteria</b>: <i>Anabaena, Nostoc, Oscillatoria</i> fix nitrogen in <b>paddy fields</b> and add organic matter.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "bev", q: "(a) Describe the discovery and importance of penicillin. (b) Name two enzymes and two bioactive molecules made by microbes, with source and use.", hint: "Fleming; streptokinase; statins.", why: "", points: [{ p: "(a) Fleming saw Penicillium notatum stop Staphylococcus", m: 1, k: ["fleming", "staphylococcus"] }, { p: "(a) Chain and Florey established its use; Nobel 1945", m: 1, k: ["chain", "florey", "1945"] }, { p: "(a) Antibiotics cut deaths from many diseases", m: 1, k: ["death", "disease"] }, { p: "(b) Streptokinase (Streptococcus): dissolves clots", m: 1, k: ["streptokinase", "clot"] }, { p: "(b) Lipase / pectinase / protease with use", m: 1, k: ["lipase", "pectinase", "protease"] }, { p: "(b) Cyclosporin A (Trichoderma) and statins (Monascus)", m: 1, k: ["cyclosporin", "statin"] }], model: "<p>(a) <b>Alexander Fleming</b>, working with <i>Staphylococcus</i>, noticed that a mould growing on an unwashed plate stopped the bacteria around it. The mould was <i>Penicillium notatum</i> and the chemical was named <b>penicillin</b>. Its full potential was shown by <b>Ernest Chain and Howard Florey</b>; the three shared the <b>1945 Nobel Prize</b>. Antibiotics greatly reduced deaths from plague, whooping cough, diphtheria and leprosy.</p><p>(b) Enzymes: <b>streptokinase</b> (from <i>Streptococcus</i>) dissolves blood clots in heart-attack patients; <b>lipases</b> remove oily stains in detergents (or pectinases/proteases clear fruit juice). Bioactive molecules: <b>cyclosporin A</b> (from <i>Trichoderma polysporum</i>) prevents organ-transplant rejection; <b>statins</b> (from <i>Monascus purpureus</i>) lower blood cholesterol.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "biocon", q: "A farmer wants to kill only one pest species and spare bees. The best choice is:", o: ["A species-specific baculovirus", "A broad chemical pesticide", "Burning the field", "More chemical fertiliser"], a: 0, hint: "Narrow spectrum.", why: "<b>Baculovirus</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "biogas", q: "Spent slurry from a biogas plant is best used as:", o: ["Manure", "Cooking fuel", "Drinking water", "Plastic"], a: 0, hint: "Nutrient-rich.", why: "<b>Manure</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "sewage", passage: "A treatment plant reduces the BOD of sewage from 500 mg/L to 25 mg/L.", q: "The stage mainly responsible is:", o: ["Secondary (biological) treatment", "Sequential filtration", "Grit removal", "Primary sludge"], a: 0, hint: "Microbes.", why: "<b>Secondary treatment</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "sewage", passage: "Same plant.", q: "The percentage fall in BOD is:", o: ["95%", "50%", "20%", "75%"], a: 0, hint: "475/500.", why: "475/500 = <b>95%</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "biogas", passage: "Its sludge digesters produce gas used to run the plant's pumps.", q: "The digesters work under:", o: ["Anaerobic conditions with methanogens", "Aerobic conditions with flocs", "High light", "Freezing temperature"], a: 0, hint: "Biogas.", why: "<b>Anaerobic</b>." }
  ],
  find: {
    mcq: [
      { s: "Milk sets overnight with a spoon of starter.", o: ["Lactic acid bacteria (curd)", "Yeast (bread)", "Aspergillus", "Methanogens"], a: 0, c: "house", d: "E", why: "<b>LAB</b>." },
      { s: "CO₂ makes holes in a cheese.", o: ["Propionibacterium sharmanii", "Lactobacillus", "Rhizobium", "Penicillium"], a: 0, c: "house", d: "M", why: "<b>Propionibacterium</b>." },
      { s: "Mould stops Staphylococcus growing.", o: ["Penicillin (antibiotic)", "Statin", "Streptokinase", "Biogas"], a: 0, c: "bev", d: "E", why: "<b>Penicillin</b>." },
      { s: "Brewer's yeast ferments malted cereals.", o: ["Fermented beverages", "Biogas", "Biofertiliser", "Sewage treatment"], a: 0, c: "bev", d: "M", why: "<b>Beverages</b>." },
      { s: "Fungus makes citric acid.", o: ["Aspergillus niger", "Acetobacter", "Clostridium", "Glomus"], a: 0, c: "chem", d: "E", why: "<b>Aspergillus</b>." },
      { s: "Detergent enzyme for oily stains.", o: ["Lipase", "Streptokinase", "Pectinase", "Cyclosporin"], a: 0, c: "chem", d: "M", why: "<b>Lipase</b>." },
      { s: "Competitively blocks an enzyme of cholesterol synthesis.", o: ["Statins", "Cyclosporin A", "Penicillin", "Lipase"], a: 0, c: "chem", d: "C", why: "<b>Statins</b>." },
      { s: "Debris filtered, grit settled.", o: ["Primary sewage treatment", "Secondary treatment", "Biogas", "Biocontrol"], a: 0, c: "sewage", d: "M", why: "<b>Primary</b>." },
      { s: "Air pumped in; flocs grow.", o: ["Secondary sewage treatment", "Primary treatment", "Biogas plant", "Fermentor"], a: 0, c: "sewage", d: "E", why: "<b>Secondary</b>." },
      { s: "Oxygen used to oxidise organic matter in 1 L.", o: ["BOD", "Flocs", "Activated sludge", "Methane"], a: 0, c: "sewage", d: "M", why: "<b>BOD</b>." },
      { s: "Methane from dung slurry.", o: ["Biogas production", "Sewage filtration", "Penicillin", "Curd"], a: 0, c: "biogas", d: "M", why: "<b>Biogas</b>." },
      { s: "Anaerobes in cattle rumen.", o: ["Methanogens", "Lactobacillus", "Rhizobium", "Bt"], a: 0, c: "biogas", d: "C", why: "<b>Methanogens</b>." },
      { s: "Ladybirds eat aphids.", o: ["Biocontrol", "Biofertiliser", "Antibiotic", "Fermentation"], a: 0, c: "biocon", d: "E", why: "<b>Biocontrol</b>." },
      { s: "Toxin kills caterpillars in the gut.", o: ["Bacillus thuringiensis", "Trichoderma", "Glomus", "Rhizobium"], a: 0, c: "biocon", d: "M", why: "<b>Bt</b>." },
      { s: "Fungus on roots absorbs phosphorus.", o: ["Mycorrhiza (Glomus)", "Rhizobium", "Anabaena", "Trichoderma"], a: 0, c: "biofert", d: "C", why: "<b>Mycorrhiza</b>." },
      { s: "Blue-green algae enrich paddy fields.", o: ["Cyanobacteria (biofertiliser)", "Methanogens", "Bt", "Yeast"], a: 0, c: "biofert", d: "E", why: "<b>Cyanobacteria</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Curd and B₁₂.", "Microbes in household products", "house"], ["Fleming's mould.", "Fermented beverages and antibiotics", "bev"], ["Statins.", "Organic acids, enzymes and bioactive molecules", "chem"], ["Flocs and BOD.", "Sewage treatment and BOD", "sewage"], ["Bt spores.", "Biocontrol agents", "biocon"], ["Rhizobium nodules.", "Biofertilisers", "biofert"]] }
    ],
    wrong: [
      { stmts: ["Citric acid from Aspergillus niger.", "Acetic acid from Acetobacter aceti.", "Statins from Trichoderma polysporum.", "Streptokinase from Streptococcus."], a: 2, c: "chem", why: "Statins come from <b>Monascus purpureus</b>." },
      { stmts: ["Primary treatment is physical.", "Flocs form in aeration tanks.", "High BOD means clean water.", "Sludge digesters make biogas."], a: 2, c: "sewage", why: "High BOD means <b>polluted</b> water." },
      { stmts: ["Rhizobium fixes nitrogen in nodules.", "Glomus absorbs phosphorus.", "Bt is a biofertiliser for paddy.", "Anabaena fixes nitrogen in paddy fields."], a: 2, c: "biofert", why: "Bt is a <b>biocontrol agent</b>." }
    ],
    para: [
      { target: "Microbes in household products", c: "house", sents: ["A family made idli for breakfast.", "The batter rose overnight because bacteria fermented it and released CO₂.", "The kitchen was small.", "The radio played old songs."], a: 1, why: "<b>Household fermentation</b>." },
      { target: "Biogas production", c: "biogas", sents: ["A farmer collected dung every morning.", "In a closed tank, anaerobic bacteria turned it into methane for his stove.", "His cows were brown.", "The road was muddy."], a: 1, why: "<b>Biogas</b>." },
      { target: "Biocontrol agents", c: "biocon", sents: ["A gardener's roses had aphids.", "She released ladybird beetles, which ate the aphids without any spray.", "Her gate was green.", "It was Sunday."], a: 1, why: "<b>Biocontrol</b>." }
    ],
    explain: [
      { s: "Curd is healthier than plain milk.", o: ["LAB increase vitamin B₁₂", "Curd has more water", "Curd is sterile", "Milk has no protein"], a: 0, c: "house", why: "<b>Vitamin B₁₂</b>." },
      { s: "Transplant patients take cyclosporin A.", o: ["It suppresses the immune response", "It kills bacteria", "It dissolves clots", "It lowers sugar"], a: 0, c: "chem", why: "<b>Immunosuppressant</b>." },
      { s: "BOD falls during secondary treatment.", o: ["Flocs consume organic matter", "Grit is removed", "Water is heated", "Chlorine adds oxygen"], a: 0, c: "sewage", why: "<b>Flocs</b>." },
      { s: "Legume crops need less nitrogen fertiliser.", o: ["Rhizobium in nodules fixes nitrogen", "Legumes need no nitrogen", "Glomus fixes nitrogen", "Bt adds nitrogen"], a: 0, c: "biofert", why: "<b>Rhizobium</b>." }
    ]
  }
});
