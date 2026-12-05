/* Revision Arena · Class XII Biology · Chapter 12 · Ecosystem (rationalised syllabus: structure, productivity, decomposition, energy flow, pyramids). Original cases; every energy number recomputed. */
NFArena.register({
  id: "b12-ch12", cls: "XII", subject: "Biology", unit: "Chapter", num: "12",
  title: "Ecosystem",
  tagline: "Ecosystem structure and function, primary productivity (GPP and NPP), the five steps of decomposition, energy flow and the 10% law, food chains and webs, trophic levels and ecological pyramids.",
  notesLink: "../#b12-ch12",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Biology hard: about 4 pages. Productivity, decomposition, energy flow and pyramids as tables, solved questions (incl. a 5-mark decomposition question), MCQs and practice. Free to view, print and download as PDF.", url:"print/b12-ch12-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: decomposition steps, energy-flow numericals, pyramids, food chains, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/b12-ch12-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    struct: { n: "Ecosystem structure and function", s: "struct" },
    prod: { n: "Primary productivity (GPP and NPP)", s: "struct" },
    decomp: { n: "Decomposition", s: "decomp" },
    factor: { n: "Factors affecting decomposition", s: "decomp" },
    energy: { n: "Energy flow and the 10% law", s: "energy" },
    chain: { n: "Food chains, food webs and trophic levels", s: "energy" },
    pyramid: { n: "Ecological pyramids", s: "pyr" }
  },
  overview: {
    text: "An <b>ecosystem</b> is a functional unit of nature where living organisms interact with each other and with the physical environment. Producers make organic matter by photosynthesis: total output is <b>GPP</b>, and what remains after respiration is <b>NPP = GPP − R</b>. Dead matter (<b>detritus</b>) is broken down by <b>decomposition</b> in five steps. <b>Energy flows one way</b> from the sun through trophic levels, and only about <b>10%</b> passes to each next level. These relations are shown as <b>pyramids of number, biomass and energy</b>; the energy pyramid is always upright.",
    points: [
      "NPP = GPP − respiration losses.",
      "Decomposition: fragmentation, leaching, catabolism, humification, mineralisation.",
      "Plants capture only 2–10% of PAR; PAR is under 50% of sunlight.",
      "Pyramid of numbers inverted for a tree; pyramid of biomass inverted in the sea."
    ],
    map: {
      center: "Ecosystem",
      branches: [
        { t: "Structure", c: ["Biotic + abiotic", "Stratification", "Pond model"] },
        { t: "Productivity", c: ["GPP", "NPP = GPP − R", "Secondary productivity"] },
        { t: "Decomposition", c: ["Fragmentation", "Leaching", "Humification", "Mineralisation"] },
        { t: "Energy", c: ["10% law", "GFC, DFC", "Food web", "Pyramids"] }
      ]
    }
  },
  sections: [
    {
      id: "struct", title: "Structure and productivity", sub: "Parts of an ecosystem and its output", icon: "🌳", color: "#2F6BFF",
      quick: [
        "Ecosystems may be <b>terrestrial</b> (forest, grassland, desert) or <b>aquatic</b> (pond, lake, wetland, river, estuary); crop fields and aquaria are <b>man-made</b> ecosystems.",
        "Structure: <b>biotic</b> (producers, consumers, decomposers) and <b>abiotic</b> components. <b>Stratification</b> is the vertical layering of species — trees on top, then shrubs, then herbs and grasses.",
        "A <b>pond</b> is a simple, self-sustaining example: abiotic water, soil and nutrients; producers (phytoplankton, algae, plants); consumers (zooplankton, fish); decomposers (bacteria, fungi). Four functions: productivity, decomposition, energy flow, nutrient cycling.",
        "<b>Primary production</b>: biomass or organic matter made per unit area over a period by plants in photosynthesis, expressed in g m⁻² or kcal m⁻². Its rate is <b>productivity</b> (g m⁻² yr⁻¹ or kcal m⁻² yr⁻¹).",
        "<b>GPP</b> (gross primary productivity): rate of production of organic matter in photosynthesis. Some is used in respiration (R). <b>NPP = GPP − R</b> is available to consumers. <b>Secondary productivity</b> is the rate of new organic matter formed by consumers.",
        "Productivity depends on plant species, environment and nutrients. Annual NPP of the whole biosphere is about <b>170 billion tons</b> (dry weight); oceans cover about 70% of the surface but give only about <b>55 billion tons</b>."
      ],
      cards: [
        { t: "Worked: NPP", tag: "numerical", b: "<p>GPP = 2000 kcal m⁻² yr⁻¹, R = 800 ⇒ <b>NPP = 1200</b> kcal m⁻² yr⁻¹ (60% of GPP).</p>" }
      ],
      exam: ["Distinguish GPP and NPP with an equation.", "Why is ocean productivity low despite its huge area?"]
    },
    {
      id: "decomp", title: "Decomposition", sub: "Recycling the dead", icon: "🍂", color: "#12B5A6",
      quick: [
        "<b>Decomposers</b> break complex organic matter into inorganic substances such as CO₂, water and nutrients. The raw material is <b>detritus</b>: dead leaves, bark, flowers, dead animals and faecal matter.",
        "<b>Fragmentation</b>: <b>detritivores</b> such as earthworms break detritus into smaller particles.",
        "<b>Leaching</b>: water-soluble inorganic nutrients go down into the soil and settle as unavailable salts.",
        "<b>Catabolism</b>: bacterial and fungal <b>enzymes</b> break detritus down into simpler inorganic substances.",
        "<b>Humification</b>: forms <b>humus</b>, a dark, amorphous, colloidal substance that resists microbes and decomposes very slowly; it is a reservoir of nutrients. <b>Mineralisation</b>: humus is further broken down by microbes, releasing inorganic nutrients.",
        "Decomposition is <b>slower</b> if detritus is rich in <b>lignin and chitin</b>, and <b>quicker</b> if rich in nitrogen and water-soluble substances like sugars. <b>Warm, moist</b> conditions speed it; <b>low temperature and anaerobiosis</b> slow it, so organic matter builds up."
      ],
      cards: [
        { t: "Step hook", tag: "hook", b: "<p><b>“Fragment, Leach, Catabolise, Humify, Mineralise”</b> — F-L-C-H-M.</p>" }
      ],
      exam: ["Describe the steps of decomposition.", "Why is decomposition slow in cold, waterlogged soil?"]
    },
    {
      id: "energy", title: "Energy flow and food chains", sub: "One-way traffic", icon: "☀️", color: "#FF8A1F",
      quick: [
        "The <b>sun</b> is the only source of energy for all ecosystems (except deep-sea hydrothermal ones). Of incident sunlight, <b>less than 50%</b> is photosynthetically active radiation (<b>PAR</b>); plants capture only <b>2–10% of PAR</b>.",
        "Energy flows in <b>one direction</b>: sun → producers → consumers. It is not recycled; at each step much is lost as heat (second law of thermodynamics).",
        "<b>10% law</b> (Lindeman): only about <b>10%</b> of the energy at one trophic level passes to the next.",
        "<b>Grazing food chain (GFC)</b>: grass → goat → man. <b>Detritus food chain (DFC)</b> starts with dead organic matter and decomposers (saprotrophs) such as fungi and bacteria. In aquatic ecosystems the GFC is the main channel; in terrestrial forests more energy flows through the DFC.",
        "Chains link into a <b>food web</b>. <b>Trophic levels</b>: producers (1st), herbivores/primary consumers (2nd), primary carnivores (3rd), secondary carnivores (4th).",
        "<b>Standing crop</b>: the mass of living material at a trophic level at a given time, measured as biomass or number per unit area."
      ],
      cards: [
        { t: "Worked: 10% law", tag: "numerical", b: "<p>Producers 20,000 J → herbivores 2000 J → primary carnivores 200 J → secondary carnivores <b>20 J</b>.</p>" },
        { t: "Worked: PAR", tag: "numerical", b: "<p>Sunlight 1,00,000 J; PAR ≈ 50,000 J; 2% captured ⇒ <b>1000 J</b> in plants.</p>" }
      ],
      exam: ["Explain the 10% law with a numerical example.", "Distinguish GFC and DFC."]
    },
    {
      id: "pyr", title: "Ecological pyramids", sub: "Shapes of a food chain", icon: "🔺", color: "#7B4DFF",
      quick: [
        "An <b>ecological pyramid</b> shows a property of each trophic level, with producers at the base and top carnivores at the apex. Three kinds: <b>number, biomass, energy</b>.",
        "<b>Pyramid of numbers</b>: usually upright (grassland: many grasses, fewer herbivores, very few carnivores). In a <b>tree</b> ecosystem it is <b>inverted</b>: one tree supports many insects.",
        "<b>Pyramid of biomass</b>: usually upright on land. In the <b>sea</b> it is <b>inverted</b>, because the standing crop of fast-reproducing phytoplankton is small compared with the fish that eat it.",
        "<b>Pyramid of energy</b>: <b>always upright</b>, because energy decreases at each higher level and some is always lost as heat.",
        "Limitations: they ignore a species that belongs to two or more trophic levels, assume a simple food chain (not a web), and do not give a place to <b>saprophytes</b>, though decomposers are vital.",
        "Each bar of a pyramid of energy is in units such as kcal m⁻² yr⁻¹; each bar is about one-tenth of the one below."
      ],
      cards: [
        { t: "Pyramid hook", tag: "hook", b: "<p><b>“Tree flips numbers, sea flips biomass, energy never flips.”</b></p>" }
      ],
      exam: ["Why is the pyramid of energy always upright?", "Give one example each of an inverted pyramid of numbers and of biomass."]
    }
  ],
  flashcards: [
    { k: "Term", c: "struct", q: "Vertical layering of plants in a forest?", a: "Stratification." },
    { k: "Example", c: "struct", q: "Two man-made ecosystems?", a: "Crop field and aquarium." },
    { k: "Equation", c: "prod", q: "Relation between GPP and NPP?", a: "NPP = GPP − R." },
    { k: "Number", c: "prod", q: "Annual NPP of the biosphere?", a: "About 170 billion tons (dry weight)." },
    { k: "Term", c: "prod", q: "Rate of new organic matter formed by consumers?", a: "Secondary productivity." },
    { k: "Step", c: "decomp", q: "First step of decomposition?", a: "Fragmentation by detritivores." },
    { k: "Step", c: "decomp", q: "Nutrients carried down into soil as salts?", a: "Leaching." },
    { k: "Step", c: "decomp", q: "Dark colloidal substance formed?", a: "Humus (humification)." },
    { k: "Step", c: "decomp", q: "Release of inorganic nutrients from humus?", a: "Mineralisation." },
    { k: "Factor", c: "factor", q: "Substances that slow decomposition?", a: "Lignin and chitin." },
    { k: "Factor", c: "factor", q: "Conditions that slow decomposition?", a: "Low temperature and anaerobiosis." },
    { k: "Number", c: "energy", q: "Fraction of PAR captured by plants?", a: "2–10%." },
    { k: "Law", c: "energy", q: "Who gave the 10% law?", a: "Lindeman." },
    { k: "Chain", c: "chain", q: "Chain that begins with dead matter?", a: "Detritus food chain (DFC)." },
    { k: "Term", c: "chain", q: "Mass of living material at a level at a time?", a: "Standing crop." },
    { k: "Pyramid", c: "pyramid", q: "Pyramid that is always upright?", a: "Pyramid of energy." },
    { k: "Pyramid", c: "pyramid", q: "Where is the pyramid of biomass inverted?", a: "In the sea (aquatic)." },
    { k: "Pyramid", c: "pyramid", q: "Where is the pyramid of numbers inverted?", a: "In a tree ecosystem." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A field's output",
      text: "<p>In a wheat field, plants make 3000 kcal m⁻² of organic matter in a year and use 1200 kcal m⁻² in respiration.</p>",
      qs: [
        { q: "Find the NPP.", m: 2, type: "Productivity", c: "prod", hint: "GPP − R.", points: [{ p: "NPP = GPP − R", m: 1, k: ["gpp − r", "gpp - r"] }, { p: "3000 − 1200 = 1800 kcal m⁻² yr⁻¹", m: 1, k: ["1800"] }], structure: ["Formula, value."], model: "<p>NPP = GPP − R = 3000 − 1200 = <b>1800 kcal m⁻² yr⁻¹</b>.</p>" },
        { q: "Who uses the NPP?", m: 1, type: "Use", c: "prod", hint: "Next level.", points: [{ p: "Consumers (herbivores) and decomposers", m: 1, k: ["consumer", "herbivore", "decomposer"] }], structure: ["One line."], model: "<p>NPP is the biomass available to <b>consumers (herbivores) and decomposers</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "A compost pit",
      text: "<p>A school makes a compost pit with dead leaves and kitchen waste. Earthworms are added, and the pile is kept moist.</p>",
      qs: [
        { q: "Name the first step of decomposition and the organisms doing it.", m: 2, type: "Decomposition", c: "decomp", hint: "Worms.", points: [{ p: "Fragmentation", m: 1, k: ["fragmentation"] }, { p: "Detritivores such as earthworms", m: 1, k: ["detritivore", "earthworm"] }], structure: ["Step, organism."], model: "<p><b>Fragmentation</b> by <b>detritivores</b> such as earthworms, which break detritus into small pieces.</p>" },
        { q: "Why keep the pile moist and warm?", m: 1, type: "Factors", c: "factor", hint: "Microbes.", points: [{ p: "Warm, moist conditions speed microbial decomposition", m: 1, k: ["warm", "moist", "faster", "microb"] }], structure: ["One line."], model: "<p><b>Warm, moist</b> conditions favour microbial activity, so decomposition is <b>faster</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "A grassland chain",
      text: "<p>In a grassland, producers fix 50,000 J of energy. The chain is grass → grasshopper → frog → snake → hawk.</p>",
      qs: [
        { q: "Using the 10% law, find the energy at the snake and hawk levels.", m: 2, type: "10% law", c: "energy", hint: "Divide by 10 each step.", points: [{ p: "Snake (4th level): 50 J", m: 1, k: ["50"] }, { p: "Hawk (5th level): 5 J", m: 1, k: ["5"] }], structure: ["Snake, hawk."], model: "<p>Grass 50,000 J → grasshopper 5000 J → frog 500 J → <b>snake 50 J</b> → <b>hawk 5 J</b>.</p>" },
        { q: "Why are food chains rarely longer than 4–5 levels?", m: 2, type: "Reason", c: "energy", hint: "Energy loss.", points: [{ p: "About 90% energy lost at each step (heat, respiration)", m: 1, k: ["90", "lost", "heat"] }, { p: "Too little energy left to support another level", m: 1, k: ["too little", "not enough", "insufficient"] }], structure: ["Loss, effect."], model: "<p>About <b>90% of energy is lost</b> at each transfer, mainly as heat in respiration, so after 4–5 levels <b>too little energy remains</b> to support another level.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "A banyan tree",
      text: "<p>A single large banyan tree supports thousands of insects, which are eaten by a few dozen birds.</p>",
      qs: [
        { q: "Describe the shape of the pyramid of numbers.", m: 2, type: "Pyramid", c: "pyramid", hint: "One tree.", points: [{ p: "Inverted (or spindle) at the base", m: 1, k: ["inverted", "spindle"] }, { p: "One producer supports many herbivores", m: 1, k: ["one tree", "many insects", "single"] }], structure: ["Shape, reason."], model: "<p>It is <b>inverted</b> at the base (spindle-shaped overall): <b>one tree</b> supports <b>many insects</b>, which support fewer birds.</p>" },
        { q: "Would the pyramid of energy also be inverted? Why?", m: 2, type: "Energy", c: "pyramid", hint: "Always upright.", points: [{ p: "No, always upright", m: 1, k: ["no", "upright"] }, { p: "Energy decreases at each level; lost as heat", m: 1, k: ["decrease", "heat", "lost"] }], structure: ["Answer, reason."], model: "<p><b>No.</b> The pyramid of energy is <b>always upright</b>, because energy <b>decreases</b> at each higher level as some is lost as heat.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Cold bogs and warm forests",
      text: "<p>A peat bog in a cold region is waterlogged and has thick layers of undecomposed plant matter. A tropical rainforest floor has very little leaf litter.</p>",
      qs: [
        { q: "Explain the difference in decomposition.", m: 3, type: "Factors", c: "factor", hint: "Temperature, oxygen.", points: [{ p: "Bog: low temperature slows microbes", m: 1, k: ["low temperature", "cold"] }, { p: "Bog: waterlogged, anaerobic, little oxygen", m: 1, k: ["anaerob", "oxygen", "waterlogged"] }, { p: "Rainforest: warm, moist, aerobic ⇒ fast decomposition", m: 1, k: ["warm", "moist", "fast"] }], structure: ["Bog ×2, forest."], model: "<p>In the bog, <b>low temperature</b> slows microbial enzymes, and <b>waterlogging makes it anaerobic</b>, so decomposition is very slow and matter accumulates.</p><p>The rainforest is <b>warm, moist and well aerated</b>, so decomposers work fast and litter disappears quickly.</p>" },
        { q: "Which chemical makes woody litter slow to decompose even in a forest?", m: 1, type: "Chemistry", c: "factor", hint: "Wood.", points: [{ p: "Lignin (and chitin in animal remains)", m: 1, k: ["lignin", "chitin"] }], structure: ["One word."], model: "<p><b>Lignin</b> (chitin does the same for animal remains).</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "prod", q: "Net primary productivity equals:", o: ["GPP − R", "GPP + R", "R − GPP", "GPP × R"], a: 0, hint: "Minus respiration.", why: "<b>GPP − R</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "pyramid", q: "Which pyramid is always upright?", o: ["Energy", "Number", "Biomass", "All of these"], a: 0, hint: "Heat loss.", why: "<b>Energy</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "decomp", q: "Earthworms help decomposition mainly by:", o: ["Fragmentation", "Leaching", "Mineralisation", "Photosynthesis"], a: 0, hint: "Breaking up.", why: "<b>Fragmentation</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "energy", q: "Plants capture what percentage of PAR?", o: ["2–10%", "50%", "90%", "100%"], a: 0, hint: "Small.", why: "<b>2–10%</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "chain", q: "In a terrestrial forest, more energy flows through the:", o: ["Detritus food chain", "Grazing food chain", "Parasitic chain", "No chain"], a: 0, hint: "Litter.", why: "<b>DFC</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "pyramid", q: "The pyramid of biomass in the sea is inverted because:", o: ["Phytoplankton standing crop is small", "Fish are producers", "Energy increases upward", "There are no herbivores"], a: 0, hint: "Fast turnover.", why: "<b>Small phytoplankton biomass</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "energy", q: "If producers hold 10,000 kJ, a secondary carnivore receives about:", o: ["10 kJ", "100 kJ", "1000 kJ", "1 kJ"], a: 0, hint: "Three transfers.", why: "10,000 → 1000 → 100 → <b>10 kJ</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "factor", q: "Decomposition is fastest when detritus is rich in:", o: ["Nitrogen and sugars", "Lignin", "Chitin", "Waxes"], a: 0, hint: "Easy food.", why: "<b>Nitrogen and sugars</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "energy", q: "Energy flow in an ecosystem is unidirectional.", r: "Energy lost as heat cannot be reused by producers.", a: 0, hint: "Thermodynamics.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "decomp", q: "Humus acts as a reservoir of nutrients.", r: "Humus decomposes very slowly.", a: 0, hint: "Slow release.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "pyramid", q: "Pyramids of energy can be inverted.", r: "Energy decreases at successive trophic levels.", a: 3, hint: "Never.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "struct", q: "An aquarium is a man-made ecosystem.", a: true, hint: "Artificial.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "factor", q: "Low temperature speeds up decomposition.", a: false, hint: "Slows.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "prod", q: "Oceans produce most of the biosphere's annual NPP.", a: false, hint: "55 of 170.", why: "False." },
    { id: "q15", t: "match", d: "E", m: 4, c: "decomp", q: "Match the step of decomposition with its description.", pairs: [["Fragmentation", "Detritivores break detritus"], ["Leaching", "Soluble nutrients move down into soil"], ["Catabolism", "Enzymes degrade detritus"], ["Mineralisation", "Humus releases inorganic nutrients"]], hint: "F-L-C-H-M.", why: "Standard steps." },
    { id: "q16", t: "match", d: "M", m: 4, c: "chain", q: "Match the trophic level with its member.", pairs: [["First", "Grass"], ["Second", "Goat"], ["Third", "Frog eating insects"], ["Fourth", "Snake eating frogs"]], hint: "Producer first.", why: "Standard levels." },
    { id: "q17", t: "match", d: "M", m: 4, c: "pyramid", q: "Match the case with the pyramid shape.", pairs: [["Grassland numbers", "Upright"], ["Tree ecosystem numbers", "Inverted"], ["Sea biomass", "Inverted biomass"], ["Any energy pyramid", "Always upright"]], hint: "Shapes.", why: "Standard shapes." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "decomp", q: "The dark, colloidal product of humification is ______.", acc: ["humus"], hint: "Soil store.", why: "<b>Humus</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "struct", q: "Vertical distribution of different species in layers is called ______.", acc: ["stratification"], hint: "Layers.", why: "<b>Stratification</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "energy", q: "The 10% law of energy transfer was given by ______.", acc: ["lindeman"], hint: "Ecologist.", why: "<b>Lindeman</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "prod", q: "If GPP = 2500 and NPP = 1600 kcal m⁻² yr⁻¹, respiration loss is ______ kcal m⁻² yr⁻¹.", acc: ["900"], hint: "GPP − NPP.", why: "<b>900</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "chain", q: "What is the network of interconnected food chains called?", acc: ["food web"], hint: "Web.", why: "<b>Food web</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "chain", q: "What is the mass of living material at a trophic level at a given time called?", acc: ["standing crop"], hint: "Crop.", why: "<b>Standing crop</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "prod", q: "Define primary productivity. Distinguish GPP from NPP and state the factors affecting productivity.", hint: "Rate.", why: "", points: [{ p: "Rate of biomass production by plants per unit area per time", m: 1, k: ["rate", "per unit area"] }, { p: "GPP total photosynthesis; NPP = GPP − R", m: 1, k: ["gpp", "npp"] }, { p: "Factors: plant species, environment, nutrients, photosynthetic capacity", m: 1, k: ["species", "nutrient", "environment"] }], model: "<p><b>Primary productivity</b> is the rate at which plants produce biomass (organic matter) per unit area over a time period, e.g. kcal m⁻² yr⁻¹.</p><p><b>GPP</b> is the total rate of organic matter made in photosynthesis; part is used in respiration, so <b>NPP = GPP − R</b>, which is available to consumers. Productivity depends on the <b>plant species</b> and their photosynthetic capacity, <b>environmental factors</b> (light, temperature, water) and <b>nutrient availability</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "pyramid", q: "Give three limitations of ecological pyramids.", hint: "Species, web, saprophytes.", why: "", points: [{ p: "Ignore species at two or more trophic levels", m: 1, k: ["two or more", "more than one"] }, { p: "Assume a simple food chain, not a web", m: 1, k: ["food chain", "web"] }, { p: "No place for saprophytes/decomposers", m: 1, k: ["saprophyte", "decomposer"] }], model: "<p>(i) They do not account for a species that belongs to <b>two or more trophic levels</b>. (ii) They assume a <b>simple food chain</b>, which rarely exists, and ignore <b>food webs</b>. (iii) They give <b>no place to saprophytes</b> (decomposers), though these play a vital role.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "decomp", q: "Describe the five steps of decomposition.", hint: "F-L-C-H-M.", why: "", points: [{ p: "Fragmentation by detritivores", m: 1, k: ["fragmentation"] }, { p: "Leaching of soluble nutrients", m: 1, k: ["leaching"] }, { p: "Catabolism by microbial enzymes", m: 1, k: ["catabolism"] }, { p: "Humification and mineralisation", m: 1, k: ["humification", "mineralisation"] }], model: "<p>(i) <b>Fragmentation</b>: detritivores such as earthworms break detritus into small particles. (ii) <b>Leaching</b>: water-soluble inorganic nutrients move down into the soil and settle as unavailable salts.</p><p>(iii) <b>Catabolism</b>: bacterial and fungal enzymes break detritus into simpler inorganic substances. (iv) <b>Humification</b>: humus, a dark, colloidal, slowly decomposed substance, accumulates. (v) <b>Mineralisation</b>: microbes slowly degrade humus, releasing inorganic nutrients.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "energy", q: "Sunlight of 2,00,000 J reaches a field. PAR is 50% of it, and plants capture 2% of PAR. Using the 10% law, find the energy at the producer, herbivore and primary carnivore levels.", hint: "Step by step.", why: "", points: [{ p: "PAR = 1,00,000 J", m: 1, k: ["100000", "1,00,000", "100,000"] }, { p: "Producers = 2% of PAR = 2000 J", m: 1, k: ["2000"] }, { p: "Herbivores = 200 J", m: 1, k: ["200"] }, { p: "Primary carnivores = 20 J", m: 1, k: ["20"] }], model: "<p>PAR = 50% of 2,00,000 J = <b>1,00,000 J</b>. Producers capture 2% of PAR = <b>2000 J</b>.</p><p>By the 10% law: herbivores get <b>200 J</b> and primary carnivores get <b>20 J</b>.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "pyramid", q: "(a) What are ecological pyramids? Describe the three types. (b) Explain, with examples, why the pyramid of numbers and of biomass may be inverted but the pyramid of energy never is.", hint: "Tree, sea, heat.", why: "", points: [{ p: "(a) Graphical relation between trophic levels; producers at base", m: 1, k: ["trophic", "base"] }, { p: "(a) Number, biomass, energy — what each shows", m: 1, k: ["number", "biomass", "energy"] }, { p: "(b) Numbers inverted in a tree ecosystem", m: 1, k: ["tree"] }, { p: "(b) Biomass inverted in the sea (phytoplankton vs fish)", m: 1, k: ["sea", "phytoplankton"] }, { p: "(b) Energy decreases each level; lost as heat", m: 1, k: ["heat", "decrease"] }, { p: "(b) So energy pyramid is always upright", m: 1, k: ["always upright"] }], model: "<p>(a) An <b>ecological pyramid</b> is a graph of the relationship between trophic levels, with <b>producers at the base</b> and top carnivores at the apex. <b>Pyramid of numbers</b> shows the number of individuals at each level; <b>pyramid of biomass</b> shows the dry mass of the standing crop; <b>pyramid of energy</b> shows the energy flowing through each level per unit area per year.</p><p>(b) In a <b>tree ecosystem</b>, one tree feeds many insects, so the pyramid of numbers is <b>inverted</b>. In the <b>sea</b>, the small standing crop of fast-reproducing <b>phytoplankton</b> supports a larger biomass of fish, so the pyramid of biomass is <b>inverted</b>. Energy, however, <b>decreases</b> at every transfer because much is <b>lost as heat</b> in respiration, so each level always has less than the one below: the pyramid of energy is <b>always upright</b>.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "energy", q: "Why can more people be fed if they eat grain directly instead of meat from grain-fed animals?", o: ["Eating at a lower trophic level avoids ~90% energy loss", "Meat has no energy", "Grain grows faster", "Animals add energy"], a: 0, hint: "10% law.", why: "<b>Less energy loss</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "factor", q: "A city composts garden waste faster in summer than in winter. The main reason is:", o: ["Higher temperature speeds microbial activity", "More lignin in summer", "Less oxygen in summer", "Leaching stops"], a: 0, hint: "Warmth.", why: "<b>Warmth</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "chain", passage: "In a pond, phytoplankton → zooplankton → small fish → large fish.", q: "Zooplankton occupy the:", o: ["Second trophic level", "First trophic level", "Third trophic level", "Fourth trophic level"], a: 0, hint: "Herbivores.", why: "<b>Second</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "energy", passage: "Phytoplankton fix 8000 kJ.", q: "Small fish receive about:", o: ["80 kJ", "800 kJ", "8 kJ", "8000 kJ"], a: 0, hint: "Two transfers.", why: "<b>80 kJ</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "pyramid", passage: "The fish biomass is larger than the phytoplankton biomass at any moment.", q: "The pyramid of biomass here is:", o: ["Inverted", "Upright", "Spindle-shaped", "Flat"], a: 0, hint: "Sea.", why: "<b>Inverted</b>." }
  ],
  find: {
    mcq: [
      { s: "Trees, then shrubs, then herbs in layers.", o: ["Stratification (structure)", "Decomposition", "10% law", "Food web"], a: 0, c: "struct", d: "E", why: "<b>Stratification</b>." },
      { s: "Pond with producers, consumers, decomposers.", o: ["Ecosystem structure", "Pyramid of energy", "Leaching", "Humification"], a: 0, c: "struct", d: "M", why: "<b>Structure</b>." },
      { s: "Total organic matter made in photosynthesis.", o: ["GPP", "NPP", "Standing crop", "Humus"], a: 0, c: "prod", d: "E", why: "<b>GPP</b>." },
      { s: "What is left after respiration.", o: ["NPP", "GPP", "PAR", "Detritus"], a: 0, c: "prod", d: "M", why: "<b>NPP</b>." },
      { s: "Earthworms break up leaves.", o: ["Fragmentation", "Mineralisation", "Leaching", "Catabolism"], a: 0, c: "decomp", d: "E", why: "<b>Fragmentation</b>." },
      { s: "Enzymes turn detritus into simple substances.", o: ["Catabolism", "Leaching", "Fragmentation", "Stratification"], a: 0, c: "decomp", d: "M", why: "<b>Catabolism</b>." },
      { s: "Slow-to-rot dark colloid in soil.", o: ["Humification (humus)", "Mineralisation", "Leaching", "PAR"], a: 0, c: "decomp", d: "C", why: "<b>Humus</b>." },
      { s: "Lignin-rich wood rots slowly.", o: ["Chemical factor affecting decomposition", "10% law", "Food web", "Stratification"], a: 0, c: "factor", d: "M", why: "<b>Factor</b>." },
      { s: "Cold, waterlogged bog keeps dead plants.", o: ["Low temperature and anaerobiosis", "High nitrogen", "Warm moisture", "Fragmentation"], a: 0, c: "factor", d: "C", why: "<b>Slow decomposition</b>." },
      { s: "Only one-tenth passes upward.", o: ["10% law", "GPP", "Humification", "Stratification"], a: 0, c: "energy", d: "E", why: "<b>10% law</b>." },
      { s: "Plants capture 2–10% of PAR.", o: ["Energy flow", "Decomposition", "Pyramid of numbers", "Food web"], a: 0, c: "energy", d: "M", why: "<b>Energy flow</b>." },
      { s: "Grass → goat → man.", o: ["Grazing food chain", "Detritus food chain", "Pyramid of biomass", "Leaching"], a: 0, c: "chain", d: "E", why: "<b>GFC</b>." },
      { s: "Chain begins with dead leaves and fungi.", o: ["Detritus food chain", "Grazing food chain", "Energy pyramid", "Stratification"], a: 0, c: "chain", d: "M", why: "<b>DFC</b>." },
      { s: "One tree, thousands of insects.", o: ["Inverted pyramid of numbers", "Upright energy pyramid", "Food web", "GPP"], a: 0, c: "pyramid", d: "M", why: "<b>Inverted numbers</b>." },
      { s: "Fish outweigh phytoplankton.", o: ["Inverted pyramid of biomass", "Inverted energy pyramid", "Upright numbers", "Humus"], a: 0, c: "pyramid", d: "C", why: "<b>Inverted biomass</b>." },
      { s: "Each bar is about a tenth of the one below.", o: ["Pyramid of energy", "Pyramid of numbers (tree)", "Food web", "Stratification"], a: 0, c: "pyramid", d: "E", why: "<b>Energy pyramid</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Stratification.", "Ecosystem structure and function", "struct"], ["NPP = GPP − R.", "Primary productivity (GPP and NPP)", "prod"], ["Humus.", "Decomposition", "decomp"], ["Lignin, cold.", "Factors affecting decomposition", "factor"], ["Lindeman.", "Energy flow and the 10% law", "energy"], ["Always upright.", "Ecological pyramids", "pyramid"]] }
    ],
    wrong: [
      { stmts: ["NPP = GPP − R.", "Oceans give most of the biosphere's NPP.", "Productivity is a rate.", "GPP includes respiration loss."], a: 1, c: "prod", why: "Oceans give only about <b>55 of 170</b> billion tons." },
      { stmts: ["Fragmentation is by detritivores.", "Leaching moves nutrients down.", "Humus decomposes very fast.", "Mineralisation releases nutrients."], a: 2, c: "decomp", why: "Humus decomposes <b>very slowly</b>." },
      { stmts: ["Energy flow is one-way.", "About 10% passes to next level.", "Energy pyramid can be inverted.", "DFC dominates in forests."], a: 2, c: "pyramid", why: "Energy pyramid is <b>always upright</b>." }
    ],
    para: [
      { target: "Decomposition", c: "decomp", sents: ["Fallen leaves covered the school garden.", "Over months, worms and microbes turned them into dark, crumbly humus.", "The garden had a swing.", "Students played cricket."], a: 1, why: "<b>Decomposition</b>." },
      { target: "Energy flow and the 10% law", c: "energy", sents: ["A teacher drew a grassland chain.", "She showed that hawks got only a tiny share of the energy grass had trapped from sunlight.", "The board was green.", "It was the last period."], a: 1, why: "<b>10% law</b>." },
      { target: "Primary productivity (GPP and NPP)", c: "prod", sents: ["Scientists measured a rice field.", "They subtracted what plants used in respiration from total photosynthesis to find what was left for consumers.", "The field was near a river.", "Farmers waved."], a: 1, why: "<b>NPP</b>." }
    ],
    explain: [
      { s: "Food chains rarely exceed five levels.", o: ["Energy decreases about 90% per step", "Animals stop eating", "Plants die", "Decomposers block them"], a: 0, c: "energy", why: "<b>Energy loss</b>." },
      { s: "Bogs store thick peat.", o: ["Cold and anaerobic conditions slow decomposition", "Too much nitrogen", "Earthworms are many", "Leaching is fast"], a: 0, c: "factor", why: "<b>Slow decomposition</b>." },
      { s: "The energy pyramid never inverts.", o: ["Energy is lost as heat at each level", "Producers are fewer", "Biomass rises upward", "Saprophytes add energy"], a: 0, c: "pyramid", why: "<b>Heat loss</b>." },
      { s: "Herbivores get less than the plants' GPP.", o: ["Plants use part in respiration (NPP < GPP)", "Herbivores refuse food", "GPP includes soil", "Sunlight increases"], a: 0, c: "prod", why: "<b>NPP = GPP − R</b>." }
    ]
  }
});
