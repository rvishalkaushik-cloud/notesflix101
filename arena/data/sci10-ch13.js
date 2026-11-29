/* Revision Arena · Class X Science · Chapter 13 · Our Environment (rationalised syllabus). Original cases; energy numbers recomputed. */
NFArena.register({
  id: "sci10-ch13", cls: "X", subject: "Science", unit: "Biology · Chapter", num: "13",
  title: "Our Environment",
  tagline: "Ecosystems and their components, food chains and webs, trophic levels and the 10% law of energy flow, biological magnification, ozone layer depletion and managing garbage.",
  notesLink: "../#sci10-ch13",
  concepts: {
    eco: { n: "Ecosystem and its components", s: "eco" },
    chain: { n: "Food chains, webs and trophic levels", s: "food" },
    energy: { n: "Energy flow and the 10% law", s: "food" },
    magn: { n: "Biological magnification", s: "impact" },
    ozone: { n: "Ozone layer and its depletion", s: "impact" },
    waste: { n: "Managing garbage", s: "waste" }
  },
  overview: {
    text: "An <b>ecosystem</b> is made of living (<b>biotic</b>) and non-living (<b>abiotic</b>) parts interacting together. <b>Producers</b> make food from sunlight; <b>consumers</b> eat others; <b>decomposers</b> recycle nutrients. Feeding steps form <b>food chains</b> and interlinked <b>food webs</b>, each step being a <b>trophic level</b>. Only about <b>10%</b> of energy passes to the next level, so energy flow is <b>one-way</b> and chains are short. Non-biodegradable chemicals build up along chains (<b>biological magnification</b>). <b>CFCs</b> thin the <b>ozone layer</b> that shields us from UV rays. <b>Garbage</b> is biodegradable or non-biodegradable and must be reduced, segregated, reused and recycled.",
    points: [
      "10 000 J (producers) → 1000 J → 100 J → 10 J.",
      "Plants capture only about 1% of sunlight falling on leaves.",
      "Top consumers, including humans, carry the highest pesticide levels.",
      "O₃ absorbs harmful UV radiation high in the atmosphere."
    ],
    map: {
      center: "Environment",
      branches: [
        { t: "Ecosystem", c: ["Biotic, abiotic", "Natural, artificial", "Decomposers"] },
        { t: "Food", c: ["Food chain, web", "Trophic levels", "10% law"] },
        { t: "Impact", c: ["Magnification", "Ozone, CFCs", "UV"] },
        { t: "Garbage", c: ["Biodegradable", "Non-biodegradable", "3 Rs"] }
      ]
    }
  },
  sections: [
    {
      id: "eco", title: "Ecosystem", sub: "Living and non-living", icon: "🌳", color: "#2F6BFF",
      quick: [
        "An <b>ecosystem</b> is a self-sustaining unit in which all the living organisms of an area interact with each other and with the non-living environment.",
        "<b>Biotic components</b>: plants, animals and microorganisms. <b>Abiotic components</b>: temperature, rainfall, wind, soil, minerals, water and light.",
        "<b>Natural ecosystems</b>: forests, ponds, lakes, grasslands. <b>Artificial (human-made) ecosystems</b>: gardens, crop fields, aquariums.",
        "<b>Producers</b> (green plants, some bacteria such as blue-green algae) make food by photosynthesis using sunlight.",
        "<b>Consumers</b> depend on others for food: <b>herbivores</b> (plants), <b>carnivores</b> (animals), <b>omnivores</b> (both) and <b>parasites</b>.",
        "<b>Decomposers</b> (bacteria and fungi) break down dead plants and animals into simple substances, returning nutrients to the soil for reuse."
      ],
      cards: [
        { t: "Ecosystem hook", tag: "hook", b: "<p><b>“Producers make, consumers take, decomposers return.”</b></p>" }
      ],
      exam: ["Distinguish biotic and abiotic components with examples.", "What would happen if all decomposers disappeared?"]
    },
    {
      id: "food", title: "Food chains and energy", sub: "Trophic levels", icon: "🦗", color: "#12B5A6",
      quick: [
        "A <b>food chain</b> is a series of organisms in which each eats the one before: grass → grasshopper → frog → snake → eagle.",
        "Each step is a <b>trophic level</b>: T1 producers, T2 herbivores (primary consumers), T3 small carnivores (secondary consumers), T4 large carnivores (tertiary consumers).",
        "In nature, food chains are linked into a <b>food web</b>, because most organisms eat, and are eaten by, more than one kind.",
        "Green plants capture only about <b>1%</b> of the sunlight that falls on their leaves and change it into food energy.",
        "<b>10% law</b>: only about <b>10%</b> of the energy at one level passes to the next; the rest is used for life processes or lost as heat. Example: 10 000 J → 1000 J → 100 J → 10 J.",
        "So energy flow is <b>unidirectional</b> (it does not return to the Sun or the plants), food chains usually have only <b>3–4 levels</b>, and fewer individuals live at higher levels."
      ],
      cards: [
        { t: "Energy hook", tag: "hook", b: "<p><b>“Each step keeps one-tenth.”</b></p>" }
      ],
      exam: ["What are trophic levels? Give a four-step food chain.", "Why are food chains generally limited to three or four steps?"]
    },
    {
      id: "impact", title: "Human impact", sub: "Chemicals and ozone", icon: "☁️", color: "#FF8A1F",
      quick: [
        "Pesticides and other non-biodegradable chemicals sprayed on crops wash into soil and water and are taken up by plants and animals.",
        "<b>Biological magnification</b>: such chemicals are not broken down or excreted, so their concentration <b>increases at each higher trophic level</b>. Humans, at the top of many chains, collect the <b>highest</b> amounts.",
        "<b>Ozone (O₃)</b> is a molecule of three oxygen atoms. At ground level it is a poison, but in the <b>upper atmosphere</b> it forms a layer that <b>absorbs harmful ultraviolet (UV) radiation</b>.",
        "Ozone forms when UV splits O₂ into free oxygen atoms (O₂ → O + O), which join O₂ (O + O₂ → O₃).",
        "Its amount fell sharply from the 1980s, mainly because of <b>chlorofluorocarbons (CFCs)</b> used in refrigerators and fire extinguishers. UV exposure can cause <b>skin cancer</b> and harm living things.",
        "In 1987 the United Nations Environment Programme reached an agreement to <b>freeze CFC production</b> at 1986 levels; newer refrigerators are CFC-free."
      ],
      cards: [
        { t: "Ozone hook", tag: "hook", b: "<p><b>“Ozone up high: shield. CFCs: hole.”</b></p>" }
      ],
      exam: ["Explain biological magnification with an example.", "How is the ozone layer formed and why is its depletion harmful?"]
    },
    {
      id: "waste", title: "Managing garbage", sub: "Reduce, reuse, recycle", icon: "♻️", color: "#7B4DFF",
      quick: [
        "<b>Biodegradable</b> substances can be broken down by bacteria and other decomposers: fruit and vegetable peels, paper, cotton, leaves, wood.",
        "<b>Non-biodegradable</b> substances cannot be broken down by biological processes; they stay for a long time and harm the environment: plastics, polythene, glass, metal cans, some pesticides.",
        "Changing lifestyles and packaging have greatly <b>increased the amount of garbage</b>, much of it non-biodegradable.",
        "Garbage should be <b>segregated</b> at home: wet (biodegradable) waste for <b>composting</b> into manure, dry waste for recycling.",
        "The <b>3 Rs</b>: <b>Reduce</b> use (carry cloth bags), <b>Reuse</b> items (glass jars), <b>Recycle</b> paper, plastic and metal.",
        "Choices like disposable cups have trade-offs: even biodegradable options use soil, water or energy, so reducing waste overall matters most."
      ],
      cards: [
        { t: "Garbage hook", tag: "hook", b: "<p><b>“Wet bin to compost, dry bin to recycle.”</b></p>" }
      ],
      exam: ["Distinguish biodegradable and non-biodegradable substances with examples.", "Suggest ways to reduce garbage at home."]
    }
  ],
  flashcards: [
    { k: "Ecosystem", c: "eco", q: "Two parts of an ecosystem?", a: "Biotic and abiotic components." },
    { k: "Ecosystem", c: "eco", q: "Example of an artificial ecosystem?", a: "Crop field, garden or aquarium." },
    { k: "Ecosystem", c: "eco", q: "Role of decomposers?", a: "Break down dead matter, return nutrients." },
    { k: "Ecosystem", c: "eco", q: "Examples of decomposers?", a: "Bacteria and fungi." },
    { k: "Food", c: "chain", q: "First trophic level?", a: "Producers (green plants)." },
    { k: "Food", c: "chain", q: "What is a food web?", a: "Interlinked food chains." },
    { k: "Food", c: "chain", q: "Trophic level of a herbivore?", a: "Second (primary consumer)." },
    { k: "Energy", c: "energy", q: "Energy passed to the next level?", a: "About 10%." },
    { k: "Energy", c: "energy", q: "Sunlight captured by green plants?", a: "About 1%." },
    { k: "Energy", c: "energy", q: "Direction of energy flow?", a: "Unidirectional (one-way)." },
    { k: "Energy", c: "energy", q: "Why are food chains short?", a: "Too little energy left after 3–4 levels." },
    { k: "Magnification", c: "magn", q: "What is biological magnification?", a: "Rise of harmful chemicals at higher trophic levels." },
    { k: "Magnification", c: "magn", q: "Who has the highest concentration?", a: "Top consumers, including humans." },
    { k: "Ozone", c: "ozone", q: "What does the ozone layer absorb?", a: "Harmful UV radiation." },
    { k: "Ozone", c: "ozone", q: "Main chemicals depleting ozone?", a: "CFCs (chlorofluorocarbons)." },
    { k: "Ozone", c: "ozone", q: "Year of the UNEP agreement on CFCs?", a: "1987." },
    { k: "Garbage", c: "waste", q: "Example of non-biodegradable waste?", a: "Plastic, polythene or glass." },
    { k: "Garbage", c: "waste", q: "What are the 3 Rs?", a: "Reduce, reuse, recycle." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A school pond",
      text: "<p>Students study the school pond. They find algae, water weeds, insect larvae, small fish, frogs, bacteria in the mud, and note the water temperature and sunlight.</p>",
      qs: [
        { q: "Classify what they found into biotic and abiotic components.", m: 2, type: "Components", c: "eco", hint: "Living vs non-living.", points: [{ p: "Biotic: algae, weeds, larvae, fish, frogs, bacteria", m: 1, k: ["biotic", "algae", "fish"] }, { p: "Abiotic: water, temperature, sunlight, mud", m: 1, k: ["abiotic", "temperature", "sunlight"] }], structure: ["Two lists."], model: "<p><b>Biotic</b>: algae, water weeds, insect larvae, fish, frogs, bacteria. <b>Abiotic</b>: water, mud, temperature, sunlight.</p>" },
        { q: "Is the pond a natural or artificial ecosystem? What do the bacteria do?", m: 1, type: "Decomposers", c: "eco", hint: "Recycle.", points: [{ p: "Natural; bacteria decompose dead matter, recycle nutrients", m: 1, k: ["natural", "decompos"] }], structure: ["One line."], model: "<p>A <b>natural</b> ecosystem; the bacteria are <b>decomposers</b> that break down dead matter and return nutrients.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "A grassland food chain",
      text: "<p>In a grassland, grasshoppers eat grass, frogs eat grasshoppers, snakes eat frogs and eagles eat snakes.</p>",
      qs: [
        { q: "Write the food chain and name the trophic level of the frog.", m: 2, type: "Food chain", c: "chain", hint: "Third step.", points: [{ p: "Grass → grasshopper → frog → snake → eagle", m: 1, k: ["grass", "eagle"] }, { p: "Frog: third trophic level (secondary consumer)", m: 1, k: ["third", "secondary"] }], structure: ["Chain, level."], model: "<p>Grass → grasshopper → frog → snake → eagle. The frog is at the <b>third trophic level</b> (secondary consumer).</p>" },
        { q: "Why are real feeding relationships better shown as a web?", m: 1, type: "Food web", c: "chain", hint: "Many foods.", points: [{ p: "Organisms eat and are eaten by more than one kind", m: 1, k: ["more than one", "interlink"] }], structure: ["One line."], model: "<p>Most animals eat, and are eaten by, <b>more than one kind</b>, so chains are <b>interlinked</b> into a web.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Energy down the chain",
      text: "<p>In a field, the grass stores 10 000 J of energy. Rabbits eat the grass, foxes eat the rabbits, and a wolf eats the foxes.</p>",
      qs: [
        { q: "Using the 10% law, find the energy at each level.", m: 2, type: "10% law", c: "energy", hint: "Divide by 10.", points: [{ p: "Rabbits 1000 J, foxes 100 J", m: 1, k: ["1000", "100"] }, { p: "Wolf 10 J", m: 1, k: ["10 j", "10"] }], structure: ["Three values."], model: "<p>Rabbits: <b>1000 J</b>; foxes: <b>100 J</b>; wolf: <b>10 J</b>.</p>" },
        { q: "Why does so little energy reach the wolf?", m: 2, type: "Loss", c: "energy", hint: "Life processes.", points: [{ p: "Most energy used for life processes at each level", m: 1, k: ["life processes", "respiration"] }, { p: "Lost as heat; flow is one-way", m: 1, k: ["heat", "one-way", "unidirectional"] }], structure: ["Two points."], model: "<p>At each level, about 90% of the energy is <b>used in life processes</b> such as respiration and movement, and is <b>lost as heat</b>. Energy does not flow back, so less and less reaches each higher level.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Pesticides in the lake",
      text: "<p>Farms around a lake spray a long-lasting pesticide. Tests show tiny traces in the water, more in small fish, still more in large fish, and the highest levels in fish-eating birds.</p>",
      qs: [
        { q: "Name this phenomenon and explain it.", m: 2, type: "Magnification", c: "magn", hint: "Builds up.", points: [{ p: "Biological magnification", m: 1, k: ["biological magnification"] }, { p: "Non-biodegradable chemical accumulates and concentrates at each level", m: 1, k: ["non-biodegradable", "accumulat", "concentrat"] }], structure: ["Name, cause."], model: "<p><b>Biological magnification</b>: the pesticide is <b>non-biodegradable</b> and is not excreted, so it <b>accumulates</b> and its concentration <b>increases</b> at each higher trophic level.</p>" },
        { q: "Why are humans at risk?", m: 2, type: "Humans", c: "magn", hint: "Top.", points: [{ p: "Humans are at the top of many food chains", m: 1, k: ["top"] }, { p: "So they collect the highest concentration", m: 1, k: ["highest", "maximum"] }], structure: ["Two points."], model: "<p>Humans are at the <b>top</b> of many food chains, so they collect the <b>highest concentration</b> of such chemicals in their bodies.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Old fridge, new rules",
      text: "<p>A family replaces an old refrigerator that used CFCs. The same week, their housing society starts separate bins for wet and dry waste.</p>",
      qs: [
        { q: "Why are CFC-based appliances being phased out? What does the ozone layer do?", m: 2, type: "Ozone", c: "ozone", hint: "UV shield.", points: [{ p: "CFCs deplete the ozone layer", m: 1, k: ["deplete", "cfc"] }, { p: "Ozone absorbs harmful UV radiation (skin cancer risk)", m: 1, k: ["uv", "ultraviolet"] }], structure: ["Problem, role."], model: "<p><b>CFCs</b> released into the air reach the upper atmosphere and <b>deplete the ozone layer</b>. That layer <b>absorbs harmful UV radiation</b>, which can cause skin cancer and harm living things.</p>" },
        { q: "How do separate bins help manage garbage?", m: 2, type: "Garbage", c: "waste", hint: "Compost and recycle.", points: [{ p: "Wet biodegradable waste → compost", m: 1, k: ["compost", "biodegradable"] }, { p: "Dry non-biodegradable waste → recycled", m: 1, k: ["recycl", "non-biodegradable"] }], structure: ["Wet, dry."], model: "<p><b>Wet, biodegradable</b> waste (peels, leftovers) can be <b>composted</b> into manure. <b>Dry, non-biodegradable</b> waste (plastic, glass, metal) can be sent for <b>recycling</b>, so less goes to landfills.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "eco", q: "Which of these is an artificial ecosystem?", o: ["Crop field", "Forest", "Pond", "Grassland"], a: 0, hint: "Human-made.", why: "<b>Crop field</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "chain", q: "Producers in an ecosystem are:", o: ["Green plants", "Herbivores", "Fungi", "Carnivores"], a: 0, hint: "Make food.", why: "<b>Green plants</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "ozone", q: "The ozone layer protects us from:", o: ["Ultraviolet radiation", "Infrared radiation", "Radio waves", "Visible light"], a: 0, hint: "UV.", why: "<b>UV radiation</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "eco", q: "Decomposers include:", o: ["Bacteria and fungi", "Grass and trees", "Frogs and snakes", "Deer and goats"], a: 0, hint: "Break down.", why: "<b>Bacteria and fungi</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "energy", q: "The energy passed from one trophic level to the next is about:", o: ["10%", "1%", "50%", "90%"], a: 0, hint: "Law.", why: "<b>10%</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "waste", q: "Which is non-biodegradable?", o: ["Polythene bag", "Banana peel", "Paper", "Cotton cloth"], a: 0, hint: "Plastic.", why: "<b>Polythene</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "energy", q: "Producers in a food chain hold 10 000 J. The energy available at the third trophic level is:", o: ["100 J", "1000 J", "10 J", "3000 J"], a: 0, hint: "T1 → T2 → T3.", why: "10 000 → 1000 → <b>100 J</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "magn", q: "In a food chain contaminated by a pesticide, the highest concentration is found in:", o: ["The top consumer", "The producers", "The water", "The herbivores"], a: 0, hint: "Builds up.", why: "<b>Top consumer</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "energy", q: "Food chains usually have only three or four trophic levels.", r: "The energy available falls greatly at each successive level.", a: 0, hint: "10%.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "ozone", q: "The use of CFCs has been restricted worldwide.", r: "CFCs deplete the ozone layer that absorbs harmful UV radiation.", a: 0, hint: "1987.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "waste", q: "Plastics are biodegradable.", r: "Microorganisms cannot break down most plastics.", a: 3, hint: "Last for years.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "energy", q: "The flow of energy in an ecosystem is unidirectional.", a: true, hint: "One-way.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "eco", q: "An aquarium is a natural ecosystem.", a: false, hint: "Human-made.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "ozone", q: "In the upper atmosphere, ozone forms when UV radiation splits oxygen molecules.", a: true, hint: "O₂ → O + O.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "chain", q: "Match the organism with its role in a grassland.", pairs: [["Grass", "Producer"], ["Grasshopper", "Primary consumer"], ["Frog", "Secondary consumer"], ["Fungi", "Decomposer"]], hint: "Roles.", why: "Standard roles." },
    { id: "q16", t: "match", d: "M", m: 4, c: "waste", q: "Match the item with its description.", pairs: [["Fruit peel", "Biodegradable"], ["Polythene", "Non-biodegradable"], ["Composting", "Turns kitchen waste into manure"], ["Recycling", "Remakes paper, plastic and metal"]], hint: "Garbage.", why: "Standard terms." },
    { id: "q17", t: "match", d: "M", m: 4, c: "eco", q: "Match the term with its example.", pairs: [["Biotic component", "Plants and animals"], ["Abiotic component", "Temperature and soil"], ["Natural ecosystem", "Forest"], ["Artificial ecosystem", "Garden"]], hint: "Ecosystem.", why: "Standard examples." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "chain", q: "Each step of a food chain is called a ______ level.", acc: ["trophic"], hint: "Feeding.", why: "<b>Trophic</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "energy", q: "Green plants capture about ______% of the sunlight falling on their leaves.", acc: ["1", "one"], hint: "Very little.", why: "<b>1%</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "ozone", q: "The chemical formula of ozone is ______.", acc: ["o3", "o₃"], hint: "Three atoms.", why: "<b>O₃</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "energy", q: "If producers hold 20 000 J, secondary consumers receive about ______ J.", acc: ["200"], hint: "Two steps.", why: "20 000 → 2000 → <b>200 J</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "waste", q: "What are substances broken down by microorganisms called?", acc: ["biodegradable", "biodegradable substances"], hint: "Bio.", why: "<b>Biodegradable</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "ozone", q: "Name the chemicals mainly responsible for ozone depletion.", acc: ["cfcs", "cfc", "chlorofluorocarbons", "chlorofluorocarbon"], hint: "Refrigerants.", why: "<b>CFCs</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "chain", q: "Distinguish a food chain from a food web, with an example of each. Why is a food web more stable?", hint: "Linked chains.", why: "", points: [{ p: "Food chain: single linear series, e.g. grass → deer → lion", m: 1, k: ["linear", "series"] }, { p: "Food web: many interlinked chains", m: 1, k: ["interlinked", "network"] }, { p: "Web offers alternative food sources", m: 1, k: ["alternative", "other food"] }], model: "<p>A <b>food chain</b> is a single <b>linear series</b> of organisms, each eating the one before, e.g. grass → deer → lion. A <b>food web</b> is a network of <b>interlinked food chains</b>, since most organisms eat and are eaten by several kinds.</p><p>A web is more stable because if one food source falls, consumers have <b>alternative food sources</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "magn", q: "What is biological magnification? Explain with an example and say why humans are most affected.", hint: "Pesticides.", why: "", points: [{ p: "Increase in concentration of harmful chemicals at higher trophic levels", m: 1, k: ["increase", "concentration", "trophic"] }, { p: "Example: pesticide in water → fish → birds", m: 1, k: ["pesticide", "fish"] }, { p: "Humans at top → highest amount", m: 1, k: ["top", "highest"] }], model: "<p><b>Biological magnification</b> is the progressive <b>increase in concentration</b> of non-biodegradable chemicals at each higher <b>trophic level</b>.</p><p>Example: a <b>pesticide</b> washes into a lake; small amounts are in plankton, more in small fish, more in large fish and most in fish-eating birds. Humans eat at the <b>top</b> of many such chains, so they collect the <b>highest</b> concentration.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "energy", q: "State the 10% law. In a chain grass → goat → lion, the grass holds 50 000 J. Find the energy reaching the goat and the lion, and give two consequences of this law.", hint: "Divide by 10.", why: "", points: [{ p: "Only about 10% of energy passes to the next level", m: 1, k: ["10%"] }, { p: "Goat 5000 J", m: 1, k: ["5000"] }, { p: "Lion 500 J", m: 1, k: ["500"] }, { p: "Short chains; fewer organisms at top / one-way flow", m: 1, k: ["short", "fewer", "one-way"] }], model: "<p><b>10% law</b>: only about <b>10%</b> of the energy at one trophic level is passed to the next; the rest is used for life processes or lost as heat.</p><p>Goat: 10% of 50 000 = <b>5000 J</b>. Lion: 10% of 5000 = <b>500 J</b>. Consequences: food chains are <b>short</b> (3–4 levels); there are <b>fewer organisms</b> at higher levels; energy flow is <b>one-way</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "ozone", q: "How is ozone formed in the upper atmosphere? Why is the ozone layer important, what is damaging it, and what step was taken to protect it?", hint: "UV, CFCs, 1987.", why: "", points: [{ p: "UV splits O₂ → O + O; O + O₂ → O₃", m: 1, k: ["o2", "o3", "uv"] }, { p: "Absorbs harmful UV; prevents skin cancer", m: 1, k: ["uv", "skin cancer"] }, { p: "CFCs from refrigerants and fire extinguishers", m: 1, k: ["cfc"] }, { p: "1987 UNEP agreement to freeze CFC production", m: 1, k: ["1987", "unep", "freeze"] }], model: "<p>High in the atmosphere, <b>UV radiation splits O₂</b> into free oxygen atoms (O₂ → O + O), which combine with O₂ to form <b>ozone</b> (O + O₂ → O₃).</p><p>The ozone layer <b>absorbs harmful UV radiation</b>, which can cause <b>skin cancer</b> and harm living things. It has been thinned mainly by <b>CFCs</b> used in refrigerants and fire extinguishers. In <b>1987</b>, the <b>UNEP</b> reached an agreement to <b>freeze CFC production</b> at 1986 levels.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "waste", q: "(a) Distinguish biodegradable and non-biodegradable substances with two examples each. (b) Why is non-biodegradable waste a problem? (c) Suggest three ways to manage household garbage. (d) What role do decomposers play?", hint: "3 Rs.", why: "", points: [{ p: "(a) Biodegradable: broken by microbes — peels, paper", m: 1, k: ["biodegradable", "peel", "paper"] }, { p: "(a) Non-biodegradable: plastics, glass", m: 1, k: ["plastic", "glass"] }, { p: "(b) Persists, pollutes soil and water, can enter food chains", m: 1, k: ["persist", "pollut", "food chain"] }, { p: "(c) Segregate; compost wet waste", m: 1, k: ["segregat", "compost"] }, { p: "(c) Reduce, reuse, recycle", m: 1, k: ["reduce", "reuse", "recycle"] }, { p: "(d) Decomposers break down dead matter and return nutrients", m: 1, k: ["decompos", "nutrient"] }], model: "<p>(a) <b>Biodegradable</b> substances are broken down by bacteria and other decomposers — e.g. <b>fruit peels, paper</b>. <b>Non-biodegradable</b> substances are not broken down by biological processes — e.g. <b>plastics, glass</b>.</p><p>(b) Non-biodegradable waste <b>persists</b> for a long time, <b>pollutes</b> soil and water, blocks drains, harms animals that swallow it, and some chemicals enter <b>food chains</b>.</p><p>(c) <b>Segregate</b> wet and dry waste; <b>compost</b> kitchen waste into manure; follow the <b>3 Rs</b> — reduce (cloth bags), reuse (jars), recycle (paper, plastic, metal).</p><p>(d) <b>Decomposers</b> (bacteria, fungi) break down dead plants, animals and biodegradable waste into simple substances, <b>returning nutrients</b> to the soil and keeping the ecosystem clean.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "eco", q: "If all decomposers in a forest disappeared, the most likely result would be:", o: ["Dead matter piles up and nutrients are not recycled", "Plants grow faster", "More oxygen is produced", "Carnivores increase"], a: 0, hint: "Recycling stops.", why: "<b>Nutrients locked up</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "magn", q: "A long-lasting pesticide is sprayed near a lake. Which will show the highest concentration of it?", o: ["Fish-eating birds", "Water plants", "Small fish", "Lake water"], a: 0, hint: "Top.", why: "<b>Fish-eating birds</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "chain", passage: "A pond food chain: algae → water fleas → small fish → heron.", q: "The producer in this chain is:", o: ["Algae", "Water fleas", "Small fish", "Heron"], a: 0, hint: "Photosynthesis.", why: "<b>Algae</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "chain", passage: "Same chain.", q: "The heron is at the:", o: ["Fourth trophic level", "Second trophic level", "Third trophic level", "First trophic level"], a: 0, hint: "Count.", why: "<b>Fourth</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "energy", passage: "Same chain; the algae hold 50 000 J of energy.", q: "Energy reaching the heron is about:", o: ["50 J", "500 J", "5000 J", "5 J"], a: 0, hint: "Three steps.", why: "50 000 → 5000 → 500 → <b>50 J</b>." }
  ],
  find: {
    mcq: [
      { s: "Living and non-living parts interacting together.", o: ["Ecosystem", "Food chain", "Ozone layer", "Garbage"], a: 0, c: "eco", d: "E", why: "<b>Ecosystem</b>." },
      { s: "Temperature, rainfall and soil.", o: ["Abiotic components", "Biotic components", "Consumers", "Decomposers"], a: 0, c: "eco", d: "M", why: "<b>Abiotic</b>." },
      { s: "Grass → deer → tiger.", o: ["Food chain", "Food web", "Magnification", "Ozone"], a: 0, c: "chain", d: "E", why: "<b>Food chain</b>." },
      { s: "Many chains linked together.", o: ["Food web", "Trophic level", "Ecosystem", "10% law"], a: 0, c: "chain", d: "M", why: "<b>Food web</b>." },
      { s: "Herbivores occupy this second step.", o: ["Second trophic level", "First trophic level", "Decomposer level", "Top level"], a: 0, c: "chain", d: "C", why: "<b>T2</b>." },
      { s: "Only one-tenth moves up each step.", o: ["10% law of energy flow", "Biological magnification", "Ozone depletion", "Recycling"], a: 0, c: "energy", d: "C", why: "<b>10% law</b>." },
      { s: "Energy never returns to the plants.", o: ["Unidirectional energy flow", "Food web", "Magnification", "Composting"], a: 0, c: "energy", d: "M", why: "<b>One-way</b>." },
      { s: "Fungi rot a fallen log.", o: ["Decomposers at work", "Producers", "Herbivores", "Ozone"], a: 0, c: "eco", d: "E", why: "<b>Decomposers</b>." },
      { s: "Few lions, many deer, lots of grass.", o: ["Less energy at higher levels", "Biological magnification", "Ozone depletion", "Garbage"], a: 0, c: "energy", d: "M", why: "<b>Energy pyramid</b>." },
      { s: "Pesticide highest in top predators.", o: ["Biological magnification", "10% law", "Ozone formation", "Decomposition"], a: 0, c: "magn", d: "E", why: "<b>Magnification</b>." },
      { s: "Chemical not excreted, piles up in fat.", o: ["Non-biodegradable chemical build-up", "Composting", "Ozone", "Food web"], a: 0, c: "magn", d: "M", why: "<b>Build-up</b>." },
      { s: "Shield of O₃ high above.", o: ["Ozone layer", "Food web", "Ecosystem", "Compost"], a: 0, c: "ozone", d: "E", why: "<b>Ozone</b>." },
      { s: "Old refrigerant gases thin the shield.", o: ["CFCs depleting ozone", "Decomposers", "10% law", "Composting"], a: 0, c: "ozone", d: "M", why: "<b>CFCs</b>." },
      { s: "Rise in skin cancer risk from UV.", o: ["Ozone depletion", "Magnification", "Food web", "Recycling"], a: 0, c: "ozone", d: "C", why: "<b>Ozone depletion</b>." },
      { s: "Kitchen peels turned into manure.", o: ["Composting biodegradable waste", "Recycling plastic", "Magnification", "Ozone"], a: 0, c: "waste", d: "M", why: "<b>Composting</b>." },
      { s: "Polythene stays for years.", o: ["Non-biodegradable waste", "Biodegradable waste", "Producer", "Decomposer"], a: 0, c: "waste", d: "E", why: "<b>Non-biodegradable</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Biotic and abiotic.", "Ecosystem and its components", "eco"], ["Trophic levels.", "Food chains, webs and trophic levels", "chain"], ["10 000 → 1000 → 100.", "Energy flow and the 10% law", "energy"], ["Pesticide in eagles.", "Biological magnification", "magn"], ["CFCs.", "Ozone layer and its depletion", "ozone"], ["3 Rs.", "Managing garbage", "waste"]] }
    ],
    wrong: [
      { stmts: ["Producers are green plants.", "Decomposers are bacteria and fungi.", "Energy flows back from consumers to plants.", "Food webs are interlinked chains."], a: 2, c: "energy", why: "Energy flow is <b>one-way</b>." },
      { stmts: ["Ozone absorbs UV.", "CFCs deplete ozone.", "Ozone at ground level is harmless and useful.", "UNEP agreed to freeze CFCs in 1987."], a: 2, c: "ozone", why: "At ground level ozone is a <b>poison</b>." },
      { stmts: ["Paper is biodegradable.", "Plastic is non-biodegradable.", "Glass breaks down quickly in soil.", "Wet waste can be composted."], a: 2, c: "waste", why: "Glass is <b>non-biodegradable</b>." }
    ],
    para: [
      { target: "Biological magnification", c: "magn", sents: ["Scientists tested birds living near farms.", "Their bodies held far more pesticide than the fish they ate.", "The birds were noisy.", "The farm grew rice."], a: 1, why: "<b>Magnification</b>." },
      { target: "Energy flow and the 10% law", c: "energy", sents: ["A teacher drew a chain on the board.", "She showed that grass with 10 000 J supports a goat with only about 1000 J.", "The chalk was white.", "Students took notes."], a: 1, why: "<b>10% law</b>." },
      { target: "Managing garbage", c: "waste", sents: ["A society held a meeting in the park.", "They decided to place green bins for wet waste and blue bins for dry waste.", "Snacks were served.", "It was sunny."], a: 1, why: "<b>Segregation</b>." }
    ],
    explain: [
      { s: "Top predators are few in number.", o: ["Little energy reaches the top level", "They eat plants", "They live longer", "They are producers"], a: 0, c: "energy", why: "<b>10% law</b>." },
      { s: "Humans have the highest pesticide levels.", o: ["They are at the top of food chains", "They breathe pesticides only", "They are producers", "They lack decomposers"], a: 0, c: "magn", why: "<b>Top of chain</b>." },
      { s: "CFC-free refrigerators are promoted.", o: ["To protect the ozone layer", "To save water", "To increase UV", "To feed decomposers"], a: 0, c: "ozone", why: "<b>Ozone</b>." },
      { s: "Forests do not fill up with dead leaves.", o: ["Decomposers break them down", "Wind removes them", "Herbivores eat all", "Sunlight burns them"], a: 0, c: "eco", why: "<b>Decomposers</b>." }
    ]
  }
});
