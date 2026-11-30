/* Revision Arena · Class X SST · Geography Chapter 5 · Minerals and Energy Resources (rationalised syllabus). Original cases; facts checked against NCERT. */
NFArena.register({
  id: "sst10-geo5", cls: "X", subject: "Social Science (SST)", unit: "Geography · Chapter", num: "5",
  title: "Minerals and Energy Resources",
  tagline: "What minerals and ores are, how they are classified and where they occur, the hazards of mining and how to conserve minerals, and India's conventional and non-conventional energy sources.",
  notesLink: "../#sst10-geo5",
  concepts: {
    mineral: { n: "Minerals and ores", s: "minerals" },
    classify: { n: "Classification of minerals", s: "minerals" },
    occur: { n: "Modes of occurrence", s: "occur" },
    mining: { n: "Hazards of mining", s: "save" },
    conserve: { n: "Conservation of minerals", s: "save" },
    conv: { n: "Conventional energy: coal, petroleum, gas, electricity", s: "conv" },
    nonconv: { n: "Non-conventional energy", s: "nonconv" },
    energysave: { n: "Conservation of energy", s: "nonconv" }
  },
  overview: {
    text: "A <b>mineral</b> is a homogeneous, naturally occurring substance with a definable internal structure; an <b>ore</b> is an accumulation of a mineral mixed with other elements. Minerals are <b>metallic</b> (<b>ferrous</b> like iron ore and manganese; <b>non-ferrous</b> like copper and bauxite; precious like gold), <b>non-metallic</b> (mica, salt, limestone) and <b>energy minerals</b> (coal, petroleum, natural gas). They occur in <b>veins and lodes</b> in igneous and metamorphic rocks, in <b>beds</b> in sedimentary rocks, as residual mass (bauxite), as <b>placer deposits</b> in sands, and in ocean waters. Mining harms miners' health and the environment, so minerals — finite and non-renewable — must be conserved by <b>recycling</b> and <b>substitutes</b>. Energy is <b>conventional</b> (coal, petroleum, natural gas, electricity) or <b>non-conventional</b> (solar, wind, tidal, geothermal, biogas, nuclear).",
    points: [
      "Ferrous: iron ore, manganese. Non-ferrous: copper, bauxite, lead, tin.",
      "Placer deposits: gold, silver, tin, platinum in river sands.",
      "Coal types: lignite, bituminous, anthracite (highest quality).",
      "Non-conventional: solar, wind, tidal, geothermal, biogas, nuclear."
    ],
    map: {
      center: "Minerals and energy",
      branches: [
        { t: "Minerals", c: ["Ores", "Metallic, non-metallic", "Energy minerals"] },
        { t: "Occurrence", c: ["Veins, lodes", "Beds", "Placer", "Ocean"] },
        { t: "Mining", c: ["Health hazards", "Pollution", "Conservation"] },
        { t: "Energy", c: ["Coal, oil, gas", "Hydel, thermal", "Solar, wind, tidal, geothermal"] }
      ]
    }
  },
  sections: [
    {
      id: "minerals", title: "Minerals and their types", sub: "Ores and classification", icon: "⛏️", color: "#2F6BFF",
      quick: [
        "Geologists define a <b>mineral</b> as a homogeneous, naturally occurring substance with a definable internal structure. Minerals are found in varied forms, from the hardest diamond to the softest talc.",
        "Rocks are combinations of homogeneous substances called minerals. An <b>ore</b> is an accumulation of any mineral mixed with other elements; its concentration must be high enough to make extraction commercially viable.",
        "<b>Metallic minerals</b>: <b>ferrous</b> (containing iron) — iron ore, manganese, nickel, cobalt; <b>non-ferrous</b> — copper, lead, tin, bauxite; and <b>precious</b> — gold, silver, platinum.",
        "<b>Non-metallic minerals</b>: mica, salt, potash, sulphur, granite, limestone, marble and sandstone.",
        "<b>Energy minerals</b>: coal, petroleum and natural gas.",
        "Iron ore types: <b>magnetite</b> is the finest iron ore with up to 70% iron and excellent magnetic qualities; <b>haematite</b> is the most important industrial iron ore by quantity used, with 50–60% iron. <b>Mica</b> has excellent insulating properties and is used in electric and electronic industries; <b>limestone</b> is the basic raw material for cement."
      ],
      cards: [
        { t: "Types hook", tag: "hook", b: "<p><b>“Ferrous = iron family; non-ferrous = copper, bauxite; non-metallic = mica, limestone; energy = coal, oil, gas.”</b></p>" }
      ],
      exam: ["Distinguish between ferrous and non-ferrous minerals.", "What is an ore?"]
    },
    {
      id: "occur", title: "Where minerals occur", sub: "Modes of occurrence", icon: "🪨", color: "#12B5A6",
      quick: [
        "In <b>igneous and metamorphic rocks</b>, minerals occur in cracks, crevices, faults or joints. Smaller occurrences are called <b>veins</b> and larger ones <b>lodes</b>. They form when minerals in liquid or gaseous form are forced upwards and solidify. Major metallic minerals like <b>tin, copper, zinc and lead</b> are obtained from veins and lodes.",
        "In <b>sedimentary rocks</b>, minerals occur in <b>beds or layers</b>, formed by deposition, accumulation and concentration in horizontal strata. <b>Coal</b> and some forms of iron ore are formed this way; <b>gypsum, potash salt and sodium salt</b> form by evaporation, especially in arid regions.",
        "Minerals also form by the <b>decomposition of surface rocks</b> and removal of soluble constituents, leaving a residual mass of weathered material containing ores. <b>Bauxite</b> is formed this way.",
        "<b>Placer deposits</b>: some minerals occur as alluvial deposits in the sands of valley floors and the base of hills. They are minerals not corroded by water: <b>gold, silver, tin and platinum</b>.",
        "<b>Ocean waters</b> contain vast quantities of minerals, but most are too widely diffused to be of economic use. Common salt, magnesium and bromine are largely derived from ocean waters; ocean beds are rich in manganese nodules.",
        "In north-east India, coal is often mined by families digging long narrow tunnels, known as <b>'rat hole' mining</b>, as in Jowai and Cherapunjee in Meghalaya."
      ],
      cards: [
        { t: "Occurrence hook", tag: "hook", b: "<p><b>“Veins-lodes in hard rock, beds in sediments, bauxite left behind, placer gold in sand, salt from the sea.”</b></p>" }
      ],
      exam: ["Explain the modes of occurrence of minerals.", "What are placer deposits?"]
    },
    {
      id: "save", title: "Mining and conservation", sub: "Costs and care", icon: "🛡️", color: "#FF8A1F",
      quick: [
        "Mining is a 'killer industry'. Miners inhale <b>dust and noxious fumes</b>, making them vulnerable to <b>pulmonary diseases</b>. The risks of <b>collapsing mine roofs, inundation and fires</b> in coal mines are a constant threat.",
        "Water sources in the region get <b>contaminated</b>. Dumping of waste and slurry leads to <b>degradation of land and soil</b>, and increases stream and river pollution.",
        "Strict safety regulations and implementation of environmental laws are essential to prevent mining from becoming a killer industry.",
        "Minerals are <b>finite and non-renewable</b>. The geological processes of mineral formation are so slow that the rate of replenishment is infinitely small compared with the present rate of consumption.",
        "Continued extraction of ores leads to <b>increasing costs</b> as extraction goes deeper and quality falls.",
        "Conservation: use minerals in a <b>planned and sustainable</b> manner; improve technologies to use <b>low-grade ores</b> at low cost; <b>recycle</b> metals using scrap; and use <b>substitutes</b> for scarce minerals."
      ],
      cards: [
        { t: "Mining hook", tag: "hook", b: "<p><b>“Dust, collapse, floods, fires — and finite stocks: recycle, substitute, plan.”</b></p>" }
      ],
      exam: ["Why is mining called a 'killer industry'?", "Suggest ways to conserve minerals."]
    },
    {
      id: "conv", title: "Conventional energy", sub: "Coal, oil, gas, electricity", icon: "🏭", color: "#7B4DFF",
      quick: [
        "Energy can be generated from fuel minerals like coal, petroleum, natural gas and uranium, and from electricity. <b>Conventional sources</b>: firewood, cattle dung cake, coal, petroleum, natural gas and electricity (hydel and thermal).",
        "<b>Coal</b> is the most abundantly available fossil fuel in India. Types by degree of compression: <b>peat</b> (low carbon, high moisture), <b>lignite</b> (low-grade brown coal; Neyveli in Tamil Nadu), <b>bituminous</b> (most popular in commercial use; metallurgical coal for smelting iron), and <b>anthracite</b> (highest quality hard coal).",
        "Indian coal occurs in rock series of two geological ages: <b>Gondwana</b> (a little over 200 million years old), mainly in the <b>Damodar valley</b> (Jharia, Raniganj, Bokaro), and <b>tertiary</b> deposits (about 55 million years old) in the north-eastern states.",
        "<b>Petroleum</b> occurs in <b>anticlines and fault traps</b> in tertiary rock formations. Major areas: <b>Mumbai High</b>, <b>Gujarat</b> (Ankleshwar) and <b>Assam</b> (Digboi, Naharkatiya, Moran-Hugrijan; Digboi is the oldest oil-producing state's field). Petroleum refineries act as a 'nodal industry' for synthetic textiles, fertilisers and chemicals.",
        "<b>Natural gas</b> is found with or without petroleum; it is a clean fuel because it emits low carbon dioxide. Large reserves are in the <b>Krishna–Godavari basin</b>. Compressed natural gas (CNG) is popular as a vehicle fuel.",
        "<b>Electricity</b>: <b>hydroelectricity</b> uses fast-flowing water, a renewable resource (e.g. Bhakra Nangal, Damodar Valley Corporation, Kopili Hydel Project); <b>thermal electricity</b> burns coal, petroleum or natural gas, which are non-renewable."
      ],
      cards: [
        { t: "Conventional hook", tag: "hook", b: "<p><b>“Peat → lignite → bituminous → anthracite; oil in anticlines; gas in K–G basin.”</b></p>" }
      ],
      exam: ["Describe the types of coal found in India.", "Distinguish between hydel and thermal electricity."]
    },
    {
      id: "nonconv", title: "Non-conventional energy", sub: "Clean and renewable", icon: "☀️", color: "#E0457B",
      quick: [
        "Rising use of fossil fuels has caused shortages and environmental problems, so India is turning to <b>non-conventional sources</b> such as solar, wind, tidal, geothermal, biogas and nuclear energy.",
        "<b>Nuclear (atomic) energy</b> is obtained by altering the structure of atoms. <b>Uranium and thorium</b> are found in Jharkhand and the Aravalli ranges of Rajasthan; the <b>monazite sands of Kerala</b> are rich in thorium.",
        "<b>Solar energy</b>: India is a tropical country with enormous possibilities. Photovoltaic technology converts sunlight into electricity. A large solar plant at <b>Madhapur, near Bhuj</b> in Gujarat is used to sterilise milk cans.",
        "<b>Wind power</b>: India is among the leading wind-power countries. The largest wind farm cluster runs from <b>Nagercoil to Madurai</b> in Tamil Nadu; wind farms also exist in Andhra Pradesh, Karnataka, Gujarat, Kerala, Maharashtra and Lakshadweep, and Jaisalmer in Rajasthan.",
        "<b>Biogas</b> from shrubs, farm, animal and human waste is used in rural areas; plants using cattle dung are called <b>'gobar gas plants'</b> and give energy and improved manure. <b>Tidal energy</b>: the <b>Gulf of Khambhat</b>, the <b>Gulf of Kachchh</b> in Gujarat and the <b>Sundarbans</b> in West Bengal offer ideal conditions.",
        "<b>Geothermal energy</b> uses heat from the Earth's interior; experimental projects are in the <b>Parvati valley</b> near <b>Manikarn</b> (Himachal Pradesh) and the <b>Puga valley</b> (Ladakh).",
        "<b>Conserving energy</b>: use public transport, switch off electricity when not in use, use power-saving devices, and use non-conventional sources. As the saying goes, 'energy saved is energy produced'."
      ],
      cards: [
        { t: "Clean energy hook", tag: "hook", b: "<p><b>“Bhuj sun, Nagercoil wind, Khambhat tides, Manikarn heat, gobar gas.”</b></p>" }
      ],
      exam: ["Why is there a need to develop non-conventional sources of energy?", "Describe any two non-conventional sources of energy in India."]
    }
  ],
  flashcards: [
    { k: "Minerals", c: "mineral", q: "What is an ore?", a: "A mineral accumulation mixed with other elements, worth extracting." },
    { k: "Minerals", c: "classify", q: "Two ferrous minerals?", a: "Iron ore and manganese." },
    { k: "Minerals", c: "classify", q: "Two non-ferrous minerals?", a: "Copper and bauxite (lead, tin)." },
    { k: "Minerals", c: "classify", q: "Two non-metallic minerals?", a: "Mica and limestone (salt, potash)." },
    { k: "Minerals", c: "classify", q: "Finest iron ore?", a: "Magnetite (up to 70% iron)." },
    { k: "Occurrence", c: "occur", q: "Smaller and larger mineral occurrences in hard rocks?", a: "Veins and lodes." },
    { k: "Occurrence", c: "occur", q: "Mineral formed as a residual mass of weathered rock?", a: "Bauxite." },
    { k: "Occurrence", c: "occur", q: "Minerals in placer deposits?", a: "Gold, silver, tin, platinum." },
    { k: "Occurrence", c: "occur", q: "Minerals derived from ocean water?", a: "Common salt, magnesium, bromine." },
    { k: "Mining", c: "mining", q: "Disease risk for miners?", a: "Pulmonary (lung) diseases from dust and fumes." },
    { k: "Mining", c: "conserve", q: "Two ways to conserve minerals?", a: "Recycling metals and using substitutes." },
    { k: "Energy", c: "conv", q: "Highest quality hard coal?", a: "Anthracite." },
    { k: "Energy", c: "conv", q: "Where is lignite found?", a: "Neyveli, Tamil Nadu." },
    { k: "Energy", c: "conv", q: "Major Gondwana coal fields?", a: "Jharia, Raniganj, Bokaro (Damodar valley)." },
    { k: "Energy", c: "conv", q: "Basin with large natural gas reserves?", a: "Krishna–Godavari basin." },
    { k: "Clean", c: "nonconv", q: "Sands rich in thorium?", a: "Monazite sands of Kerala." },
    { k: "Clean", c: "nonconv", q: "Largest wind farm cluster?", a: "Nagercoil to Madurai, Tamil Nadu." },
    { k: "Clean", c: "nonconv", q: "Geothermal project in Himachal Pradesh?", a: "Parvati valley near Manikarn." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Two metals",
      text: "<p>A factory buys two raw materials: one is a reddish rock rich in iron for steel; the other is a whitish rock used to make aluminium.</p>",
      qs: [
        { q: "Classify the two minerals as ferrous or non-ferrous.", m: 2, type: "Classification", c: "classify", hint: "Iron or not.", points: [{ p: "Iron ore: ferrous", m: 1, k: ["ferrous"] }, { p: "Bauxite (for aluminium): non-ferrous", m: 1, k: ["non-ferrous", "bauxite"] }], structure: ["Two labels."], model: "<p><b>Iron ore</b> is a <b>ferrous</b> mineral; <b>bauxite</b>, used for aluminium, is <b>non-ferrous</b>.</p>" },
        { q: "How is bauxite formed?", m: 1, type: "Formation", c: "occur", hint: "Weathering.", points: [{ p: "Decomposition of surface rocks leaving a residual mass", m: 1, k: ["decompos", "residual", "weather"] }], structure: ["One line."], model: "<p>By the <b>decomposition</b> of surface rocks, which leaves a <b>residual mass</b> of weathered material.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Gold in the river",
      text: "<p>Villagers along a hill stream wash the sand in wide pans and sometimes find tiny flakes of gold.</p>",
      qs: [
        { q: "What kind of deposit is this?", m: 1, type: "Placer", c: "occur", hint: "Sands.", points: [{ p: "Placer deposit", m: 1, k: ["placer"] }], structure: ["One word."], model: "<p>A <b>placer deposit</b>.</p>" },
        { q: "Name two other minerals found this way, and why they survive in water.", m: 2, type: "Placer minerals", c: "occur", hint: "Not corroded.", points: [{ p: "Silver, tin, platinum", m: 1, k: ["silver", "tin", "platinum"] }, { p: "They are not corroded by water", m: 1, k: ["corrod"] }], structure: ["Minerals, reason."], model: "<p><b>Silver, tin and platinum</b>; they are <b>not corroded by water</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "The cough of the miners",
      text: "<p>In a mining town, many workers suffer from long coughs. Nearby wells have turned grey, and heaps of waste slurry line the river bank.</p>",
      qs: [
        { q: "Explain three harmful effects of mining seen here.", m: 3, type: "Hazards", c: "mining", hint: "Health, water, land.", points: [{ p: "Dust and fumes cause pulmonary diseases among miners", m: 1, k: ["dust", "pulmonary", "lung", "fume"] }, { p: "Water sources contaminated", m: 1, k: ["water", "contaminat"] }, { p: "Waste and slurry degrade land and pollute rivers", m: 1, k: ["slurry", "waste", "land", "river"] }], structure: ["Three effects."], model: "<p>(i) Miners inhale <b>dust and noxious fumes</b> and suffer <b>pulmonary diseases</b>. (ii) <b>Water sources</b> are contaminated.</p><p>(iii) Dumping of <b>waste and slurry</b> degrades land and soil and increases <b>river pollution</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Coal of two ages",
      text: "<p>A geologist explains that coal in Jharkhand's Damodar valley is about 200 million years old, while coal in Meghalaya is much younger.</p>",
      qs: [
        { q: "Name the two geological ages of Indian coal.", m: 2, type: "Coal ages", c: "conv", hint: "G and T.", points: [{ p: "Gondwana coal (Damodar valley)", m: 1, k: ["gondwana"] }, { p: "Tertiary coal (north-east)", m: 1, k: ["tertiary"] }], structure: ["Two ages."], model: "<p><b>Gondwana</b> coal (over 200 million years old) in the Damodar valley, and <b>tertiary</b> coal (about 55 million years old) in the north-east.</p>" },
        { q: "Name one Gondwana coal field.", m: 1, type: "Field", c: "conv", hint: "Jharkhand/WB.", points: [{ p: "Jharia / Raniganj / Bokaro", m: 1, k: ["jharia", "raniganj", "bokaro"] }], structure: ["One name."], model: "<p><b>Jharia</b> (also Raniganj, Bokaro).</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "A village switches on",
      text: "<p>A village in Kutch dries its milk cans with heat from a solar plant, runs a cattle-dung gas plant for cooking, and sees wind turbines along the coast.</p>",
      qs: [
        { q: "Identify three non-conventional sources used here and give one advantage of such sources.", m: 3, type: "Non-conventional", c: "nonconv", hint: "Sun, dung, wind.", points: [{ p: "Solar energy (as at Madhapur near Bhuj)", m: 1, k: ["solar"] }, { p: "Biogas (gobar gas) and wind energy", m: 1, k: ["biogas", "gobar", "wind"] }, { p: "Renewable, clean, cheap / reduce fossil fuel use", m: 1, k: ["renewable", "clean", "pollut", "fossil"] }], structure: ["Sources, advantage."], model: "<p>The village uses <b>solar energy</b> (like the plant at Madhapur near Bhuj that sterilises milk cans), <b>biogas</b> from a gobar gas plant, and <b>wind energy</b>.</p><p>Such sources are <b>renewable and clean</b>, and reduce dependence on scarce fossil fuels.</p>" }
      ]
    },
    {
      id: "c6", lvl: 3, title: "Quote the lines",
      text: "<p>A factory report says: <i>\"we now melt down old cans and car parts to make new aluminium and steel\"</i>. A science fair poster shows <i>\"miners who dig narrow tunnels into hillsides to pull out coal in small baskets\"</i> in Meghalaya.</p>",
      qs: [
        { q: "Identify the conservation method in the first quote and the type of mining in the second. Quote the lines and explain each.", m: 4, type: "Identify + quote + explain", c: "conserve", ans: "Recycling of metals; rat-hole mining", keys: ["recycl"], alt: "rat",
          hint: "Old metal reused · narrow tunnels in Meghalaya.",
          points: [{ p: "<b>Recycling of metals</b> identified, with the quote about melting old cans and parts", m: 1, k: ["recycl", "scrap"] }, { p: "Explanation: minerals are finite and non-renewable; recycling scrap saves ores and energy", m: 1, k: ["finite", "non-renewable", "save", "conserv"] }, { p: "<b>Rat-hole mining</b> identified, with the quote about narrow tunnels", m: 1, k: ["rat"] }, { p: "Explanation: families dig long narrow tunnels for coal in Meghalaya (Jowai, Cherapunjee); unsafe and harmful", m: 1, k: ["tunnel", "jowai", "cherapunjee", "unsafe", "danger", "family"] }],
          structure: ["Quote 1: name, quote, explanation.", "Quote 2: name, quote, explanation."],
          model: "<p>(i) <b>Recycling of metals</b>: <i>\"we now melt down old cans and car parts to make new aluminium and steel\"</i>. Minerals are <b>finite and non-renewable</b>; recycling scrap metal conserves ores and reduces the need for new mining.</p><p>(ii) <b>Rat-hole mining</b>: <i>\"miners who dig narrow tunnels into hillsides to pull out coal in small baskets\"</i>. In Meghalaya (e.g. Jowai and Cherapunjee), families dig long, narrow tunnels to extract coal; the method is unsafe for workers and harms the environment.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "classify", q: "Which of these is a ferrous mineral?", o: ["Manganese", "Copper", "Bauxite", "Mica"], a: 0, hint: "Iron family.", why: "<b>Manganese</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "conv", q: "The highest quality hard coal is:", o: ["Anthracite", "Lignite", "Peat", "Bituminous"], a: 0, hint: "Hardest.", why: "<b>Anthracite</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "occur", q: "Gold, silver and platinum found in river sands are:", o: ["Placer deposits", "Veins", "Lodes", "Beds"], a: 0, hint: "Alluvial.", why: "<b>Placer deposits</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "occur", q: "Bauxite is formed by:", o: ["Decomposition of surface rocks leaving a residual mass", "Evaporation in arid regions", "Lava cooling in cracks", "Deposits in ocean beds"], a: 0, hint: "Weathering.", why: "<b>Residual weathering</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "conv", q: "Lignite is mainly found at:", o: ["Neyveli", "Jharia", "Digboi", "Raniganj"], a: 0, hint: "Tamil Nadu.", why: "<b>Neyveli</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "nonconv", q: "The monazite sands of Kerala are rich in:", o: ["Thorium", "Gold", "Coal", "Copper"], a: 0, hint: "Nuclear fuel.", why: "<b>Thorium</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "conv", q: "Petroleum in India is mostly found in:", o: ["Anticlines and fault traps in tertiary rocks", "Veins in granite", "Placer deposits", "Lateritic soils"], a: 0, hint: "Traps.", why: "<b>Anticlines and fault traps</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "nonconv", q: "Experimental geothermal projects are located at:", o: ["Parvati valley (Manikarn) and Puga valley", "Nagercoil and Madurai", "Gulf of Khambhat and Kachchh", "Jharia and Raniganj"], a: 0, hint: "Hot springs.", why: "<b>Manikarn and Puga</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "conserve", q: "Minerals must be conserved.", r: "Minerals are finite and non-renewable, and their formation is very slow.", a: 0, hint: "Finite.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "conv", q: "Natural gas is called a clean fuel.", r: "It emits low carbon dioxide on burning.", a: 0, hint: "Emissions.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "conv", q: "Thermal electricity uses renewable resources.", r: "Hydroelectricity uses fast-flowing water.", a: 3, hint: "Coal, oil, gas.", why: "A is false (thermal uses non-renewable fuels); R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "classify", q: "Mica is a non-metallic mineral.", a: true, hint: "Insulator.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "nonconv", q: "Gobar gas plants use cattle dung to produce biogas.", a: true, hint: "Dung.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "classify", q: "Haematite is the finest iron ore with up to 70% iron.", a: false, hint: "Magnetite.", why: "False: <b>magnetite</b> is the finest; haematite is the most important industrially." },
    { id: "q15", t: "match", d: "E", m: 4, c: "classify", q: "Match the mineral with its group.", pairs: [["Iron ore", "Ferrous"], ["Copper", "Non-ferrous"], ["Limestone", "Non-metallic"], ["Petroleum", "Energy mineral"]], hint: "Groups.", why: "Standard groups." },
    { id: "q16", t: "match", d: "M", m: 4, c: "nonconv", q: "Match the energy source with its location.", pairs: [["Solar plant", "Madhapur near Bhuj"], ["Wind farms", "Nagercoil to Madurai"], ["Tidal energy", "Gulf of Khambhat"], ["Geothermal", "Parvati valley, Manikarn"]], hint: "Places.", why: "Standard pairs." },
    { id: "q17", t: "match", d: "M", m: 4, c: "occur", q: "Match the mode of occurrence with its minerals.", pairs: [["Veins and lodes", "Tin, copper, zinc, lead"], ["Beds in sedimentary rocks", "Coal, gypsum, potash"], ["Residual weathering", "Bauxite"], ["Ocean water", "Salt, magnesium, bromine"]], hint: "Occurrence.", why: "Standard pairs." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "classify", q: "______ is the basic raw material for the cement industry.", acc: ["limestone"], hint: "Sedimentary rock.", why: "<b>Limestone</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "classify", q: "Magnetite contains up to ______% iron.", acc: ["70"], hint: "Highest.", why: "<b>70%</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "conv", q: "Large reserves of natural gas are found in the ______ basin.", acc: ["krishna-godavari", "krishna godavari", "krishna–godavari", "kg"], hint: "Two rivers.", why: "<b>Krishna–Godavari</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "occur", q: "Smaller mineral occurrences in cracks of igneous rocks are called ______.", acc: ["veins", "vein"], hint: "Larger ones are lodes.", why: "<b>Veins</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "conv", q: "Name the most popular type of coal used commercially.", acc: ["bituminous"], hint: "B…", why: "<b>Bituminous</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "occur", q: "What is coal mining through long narrow tunnels in Meghalaya called?", acc: ["rat hole mining", "rat-hole mining", "rat hole"], hint: "Animal.", why: "<b>Rat-hole mining</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "mining", q: "Why is mining called a 'killer industry'?", hint: "Health, accidents, environment.", why: "", points: [{ p: "Dust and noxious fumes cause pulmonary diseases", m: 1, k: ["dust", "pulmonary", "fume", "lung"] }, { p: "Risk of roof collapse, inundation and fire", m: 1, k: ["collapse", "inundat", "fire", "flood"] }, { p: "Contaminated water, degraded land, polluted rivers", m: 1, k: ["water", "land", "river", "pollut"] }], model: "<p>Miners inhale <b>dust and noxious fumes</b>, making them vulnerable to <b>pulmonary diseases</b>. The risk of <b>collapsing mine roofs, inundation and fires</b> is constant in coal mines.</p><p>Mining also <b>contaminates water sources</b>, and dumping of waste and slurry <b>degrades land</b> and pollutes rivers.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "conv", q: "Distinguish between hydroelectricity and thermal electricity.", hint: "Source, renewable.", why: "", points: [{ p: "Hydel: fast-flowing water; thermal: coal, petroleum, natural gas", m: 1, k: ["water", "coal"] }, { p: "Hydel uses a renewable source; thermal uses non-renewable fossil fuels", m: 1, k: ["renewable"] }, { p: "Examples: Bhakra Nangal, Damodar Valley; thermal plants pollute more", m: 1, k: ["bhakra", "damodar", "pollut", "kopili"] }], model: "<p><b>Hydroelectricity</b> is generated by <b>fast-flowing water</b>, a <b>renewable</b> resource (e.g. Bhakra Nangal, Damodar Valley Corporation, Kopili).</p><p><b>Thermal electricity</b> is generated by burning <b>coal, petroleum and natural gas</b>, which are <b>non-renewable</b> and pollute the environment more.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "occur", q: "Explain four modes of occurrence of minerals.", hint: "Veins, beds, residual, placer, ocean.", why: "", points: [{ p: "Veins and lodes in igneous and metamorphic rocks (tin, copper, zinc, lead)", m: 1, k: ["vein", "lode"] }, { p: "Beds or layers in sedimentary rocks (coal, gypsum, potash)", m: 1, k: ["bed", "layer", "sedimentary"] }, { p: "Residual mass from decomposition of surface rocks (bauxite)", m: 1, k: ["residual", "bauxite", "decompos"] }, { p: "Placer deposits in sands; ocean waters", m: 1, k: ["placer", "ocean", "sand"] }], model: "<p>(i) In <b>igneous and metamorphic rocks</b>, minerals fill cracks and joints as <b>veins and lodes</b> (tin, copper, zinc, lead). (ii) In <b>sedimentary rocks</b>, they occur in <b>beds or layers</b> (coal, some iron ore; gypsum and potash by evaporation).</p><p>(iii) <b>Decomposition</b> of surface rocks leaves a <b>residual mass</b> containing ores such as <b>bauxite</b>. (iv) <b>Placer deposits</b> of gold, silver, tin and platinum occur in sands of valley floors; <b>ocean waters</b> give salt, magnesium and bromine.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "nonconv", q: "Why do we need non-conventional sources of energy? Describe any two.", hint: "Shortage, pollution; solar, wind.", why: "", points: [{ p: "Growing demand; fossil fuels are limited and getting costlier", m: 1, k: ["limited", "shortage", "demand", "cost"] }, { p: "Fossil fuels cause pollution; non-conventional sources are clean and renewable", m: 1, k: ["pollut", "clean", "renewable"] }, { p: "Source 1 described (e.g. solar: photovoltaic; Madhapur near Bhuj)", m: 1, k: ["solar", "wind", "tidal", "geothermal", "biogas", "nuclear"] }, { p: "Source 2 described (e.g. wind: Nagercoil–Madurai)", m: 1, k: ["nagercoil", "bhuj", "khambhat", "manikarn", "gobar", "thorium"] }], model: "<p>Demand for energy is rising, while <b>fossil fuels are limited</b> and growing costlier; their use also causes serious <b>pollution</b>. Non-conventional sources are <b>renewable and clean</b>.</p><p>(i) <b>Solar energy</b>: photovoltaic technology turns sunlight into electricity; a large solar plant at <b>Madhapur near Bhuj</b> sterilises milk cans. (ii) <b>Wind power</b>: the largest wind farm cluster runs from <b>Nagercoil to Madurai</b> in Tamil Nadu.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "conv", q: "(a) Describe the types of coal and the geological ages of coal in India. (b) Where are petroleum and natural gas found in India? (c) Why is conservation of energy important?", hint: "Peat to anthracite; Gondwana, tertiary; Mumbai High; K–G basin.", why: "", points: [{ p: "(a) Peat, lignite (Neyveli), bituminous (metallurgical), anthracite (best)", m: 1, k: ["lignite", "bituminous", "anthracite"] }, { p: "(a) Gondwana coal (Damodar valley: Jharia, Raniganj, Bokaro) and tertiary coal (north-east)", m: 1, k: ["gondwana", "tertiary", "damodar"] }, { p: "(b) Petroleum in anticlines and fault traps; Mumbai High", m: 1, k: ["anticline", "mumbai high"] }, { p: "(b) Gujarat (Ankleshwar) and Assam (Digboi)", m: 1, k: ["ankleshwar", "digboi", "assam", "gujarat"] }, { p: "(b) Natural gas: Krishna–Godavari basin; clean fuel; CNG", m: 1, k: ["krishna", "godavari", "cng"] }, { p: "(c) Fossil fuels finite and polluting; use public transport, save power, switch to renewables", m: 1, k: ["finite", "public transport", "save", "renewable", "conserv"] }], model: "<p>(a) By degree of compression, coal is <b>peat</b>, <b>lignite</b> (low-grade brown coal at Neyveli), <b>bituminous</b> (most popular; metallurgical coal for iron smelting) and <b>anthracite</b> (highest quality). Indian coal is of two ages: <b>Gondwana</b> (over 200 million years old) in the Damodar valley — Jharia, Raniganj, Bokaro — and <b>tertiary</b> (about 55 million years old) in the north-east.</p><p>(b) <b>Petroleum</b> occurs in <b>anticlines and fault traps</b> of tertiary rocks; major areas are <b>Mumbai High</b>, <b>Gujarat</b> (Ankleshwar) and <b>Assam</b> (Digboi, Naharkatiya). <b>Natural gas</b> occurs with or without petroleum; large reserves are in the <b>Krishna–Godavari basin</b>. It is a clean fuel, used as CNG.</p><p>(c) Fossil fuels are <b>finite</b> and polluting, while demand keeps rising. We should use <b>public transport</b>, switch off electricity when not needed, use power-saving devices and turn to <b>renewable</b> sources — energy saved is energy produced.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "conserve", q: "A town collects old aluminium cans to make new ones. This conserves minerals through:", o: ["Recycling", "Placer mining", "Rat-hole mining", "Evaporation"], a: 0, hint: "Reuse metal.", why: "<b>Recycling</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "nonconv", q: "A coastal district has a narrow gulf with very high tides. The most suitable energy source is:", o: ["Tidal energy", "Geothermal energy", "Lignite", "Monazite"], a: 0, hint: "Tides.", why: "<b>Tidal energy</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "classify", passage: "An electronics factory buys thin, shiny sheets that split easily and do not conduct electricity, mined from the Koderma–Gaya–Hazaribagh belt.", q: "The mineral is:", o: ["Mica", "Bauxite", "Limestone", "Copper"], a: 0, hint: "Insulator.", why: "<b>Mica</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "classify", passage: "Same mineral.", q: "It is classified as:", o: ["Non-metallic", "Ferrous", "Non-ferrous metallic", "Energy mineral"], a: 0, hint: "Not a metal.", why: "<b>Non-metallic</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "classify", passage: "Same mineral.", q: "It is valued in electrical industries mainly for its:", o: ["Excellent insulating properties", "Magnetic properties", "High iron content", "Use as fuel"], a: 0, hint: "Does not conduct.", why: "<b>Insulation</b>." },
    { id: "q34", t: "st2", d: "E", m: 1, c: "classify", q: "Read the statements about minerals.", s1: "Copper and bauxite are non-ferrous minerals.", s2: "Mica is an energy mineral.", a: 2, hint: "Insulator.", why: "Statement I is true. Statement II is false: mica is a <b>non-metallic</b> mineral." },
    { id: "q35", t: "st2", d: "M", m: 1, c: "nonconv", q: "Read the statements about energy in India.", s1: "The monazite sands of Kerala are rich in thorium.", s2: "A solar plant at Madhapur near Bhuj is used to sterilise milk cans.", a: 0, hint: "Both examples.", why: "Both are true." },
    { id: "q36", t: "st2", d: "C", m: 1, c: "conv", q: "Read the statements about coal.", s1: "Lignite is the highest quality hard coal.", s2: "Tertiary coal is found mainly in the Damodar valley.", a: 1, hint: "Anthracite; north-east.", why: "Both are false. <b>Anthracite</b> is the highest quality; tertiary coal is in the <b>north-east</b> (Damodar valley has Gondwana coal)." },
    { id: "q37", t: "seq", d: "M", m: 1, c: "conv", q: "Arrange the types of coal from the lowest to the highest carbon content and quality.", items: ["Peat", "Lignite", "Bituminous", "Anthracite"], hint: "Soft → hard.", why: "With greater compression and age: peat → lignite → bituminous → anthracite." },
    { id: "q38", t: "seq", d: "C", m: 1, c: "occur", q: "Arrange the formation of a vein deposit in order.", items: ["Minerals exist in molten or gaseous form deep below", "They are forced upwards through cracks in rocks", "They cool and solidify in cracks, crevices and joints", "Small deposits form veins; large ones form lodes"], hint: "Liquid → rise → solidify → vein/lode.", why: "Molten or gaseous minerals rise through cracks, cool and solidify, forming veins and lodes." },
    { id: "q39", t: "pic", d: "E", m: 1, c: "occur", svg: `<svg viewBox="0 0 540 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A cross-section of the ground. On the left, hard rock has thin gold-coloured lines running through cracks. On the right, a river at the foot of a hill has shiny specks in its sand."><rect width="540" height="230" fill="#f6f8ff"/><rect x="20" y="40" width="240" height="160" fill="#c9c3d9" stroke="#333" stroke-width="2"/><g stroke="#e0a800" stroke-width="4" fill="none"><path d="M40 70 L110 110 L150 100 L230 150"/><path d="M60 170 L130 140 L200 180"/></g><text x="140" y="222" text-anchor="middle" font-family="Arial" font-size="12" font-weight="700">A: hard rock with cracks</text><path d="M290 200 L330 60 L380 200 Z" fill="#c8f0c0" stroke="#333" stroke-width="2"/><path d="M380 180 C420 170 470 190 520 178 V200 H380 Z" fill="#7cc6ff" stroke="#333" stroke-width="2"/><g fill="#ffd84d" stroke="#333" stroke-width="1"><circle cx="410" cy="192" r="3"/><circle cx="440" cy="195" r="3"/><circle cx="470" cy="190" r="3"/><circle cx="495" cy="194" r="3"/></g><text x="440" y="222" text-anchor="middle" font-family="Arial" font-size="12" font-weight="700">B: sand at foot of hill</text></svg>`, cap: "Two ways minerals are found", q: "What are the deposits at A and B called?", o: ["A: veins and lodes; B: placer deposits", "A: beds; B: residual mass", "A: placer; B: veins", "A: ocean salts; B: beds"], a: 0, hint: "Cracks vs river sand.", why: "Minerals in cracks of hard rock form <b>veins and lodes</b>; minerals in river sands at the base of hills are <b>placer deposits</b>." },
    { id: "q40", t: "pic", d: "M", m: 1, c: "nonconv", svg: `<svg viewBox="0 0 540 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four panels: panel 1 shows a sun above panels; panel 2 shows wind turbines; panel 3 shows sea tides rising and falling in a narrow gulf; panel 4 shows steam rising from hot springs among mountains."><rect width="540" height="230" fill="#f6f8ff"/><g stroke="#333" stroke-width="2" fill="#fff"><rect x="10" y="20" width="120" height="170" rx="8"/><rect x="142" y="20" width="120" height="170" rx="8"/><rect x="274" y="20" width="120" height="170" rx="8"/><rect x="406" y="20" width="120" height="170" rx="8"/></g><circle cx="70" cy="60" r="18" fill="#ffd84d" stroke="#333" stroke-width="1.5"/><path d="M35 140 L105 140 L95 115 L45 115 Z" fill="#7cc6ff" stroke="#333" stroke-width="1.5"/><g stroke="#333" stroke-width="2" fill="none"><path d="M202 150 V80 M202 80 L182 60 M202 80 L225 70 M202 80 L200 105"/></g><path d="M290 120 C310 105 330 135 350 120 C365 110 375 125 380 120" stroke="#2f6bff" stroke-width="3" fill="none"/><path d="M290 140 C310 125 330 155 350 140 C365 130 375 145 380 140" stroke="#2f6bff" stroke-width="3" fill="none"/><path d="M420 150 L450 90 L480 150 Z M460 150 L490 100 L515 150 Z" fill="#c8f0c0" stroke="#333" stroke-width="1.5"/><g stroke="#999" stroke-width="3" fill="none"><path d="M465 85 C460 70 470 60 465 45"/><path d="M480 88 C475 73 485 63 480 48"/></g><g font-family="Arial" font-size="13" font-weight="800" text-anchor="middle"><text x="70" y="212">P</text><text x="202" y="212">Q</text><text x="334" y="212">R</text><text x="466" y="212">S</text></g></svg>`, cap: "Four clean energy sources", q: "Which panel shows the kind of energy being tried in the Parvati valley near Manikarn?", o: ["S (geothermal)", "P (solar)", "Q (wind)", "R (tidal)"], a: 0, hint: "Heat from inside the Earth.", why: "Steam from hot springs shows <b>geothermal</b> energy, tried at Manikarn (Parvati valley) and in the Puga valley." },
    { id: "q41", t: "mcq", d: "M", m: 1, c: "nonconv", q: "Which of the following are non-conventional sources of energy?", list: ["Solar energy", "Tidal energy", "Coal", "Biogas"], o: ["(i), (ii) and (iv)", "(i) and (iii)", "(ii) and (iii)", "All of these"], a: 0, hint: "One is a fossil fuel.", why: "Solar, tidal and biogas are non-conventional; <b>coal</b> is conventional." },
    { id: "q42", t: "mcq", d: "C", m: 1, c: "conserve", q: "Which of the following is <b>NOT</b> a way to conserve minerals?", o: ["Mining ores as fast as possible", "Recycling metals", "Using substitutes", "Improving technology for low-grade ores"], a: 0, hint: "Planned use.", why: "Rapid mining <b>depletes</b> minerals; the others conserve them." },
    { id: "q43", t: "sa4", d: "M", m: 4, any: 4, c: "energysave", q: "Suggest any four measures to conserve energy.", hint: "Transport, switches, devices, renewables, insulation.", why: "", points: [{ p: "Use public transport instead of individual vehicles", m: 1, k: ["public transport", "bus", "metro"] }, { p: "Switch off electricity when not in use", m: 1, k: ["switch off", "not in use"] }, { p: "Use power-saving devices (LED, star-rated appliances)", m: 1, k: ["power-saving", "power saving", "led", "efficient"] }, { p: "Use non-conventional sources: solar, wind, biogas", m: 1, k: ["solar", "wind", "non-conventional", "biogas"] }, { p: "Check leaks and wastage; regular servicing of vehicles and machines", m: 1, k: ["servic", "leak", "wastage"] }], model: "<p>(i) Use <b>public transport</b> instead of individual vehicles. (ii) <b>Switch off</b> lights and fans when not in use.</p><p>(iii) Use <b>power-saving devices</b> such as LED bulbs and star-rated appliances. (iv) Use <b>non-conventional sources</b> like solar water heaters and biogas.</p><p>(Also: avoid wastage and service vehicles and machines regularly.)</p>" }
  ],
  find: {
    mcq: [
      { s: "Naturally occurring with a definite internal structure.", o: ["Mineral", "Fossil", "Soil", "Rock"], a: 0, c: "mineral", d: "E", why: "<b>Mineral</b>." },
      { s: "Mineral mixed with other elements, worth mining.", o: ["Ore", "Placer", "Vein", "Bed"], a: 0, c: "mineral", d: "M", why: "<b>Ore</b>." },
      { s: "Iron ore and manganese.", o: ["Ferrous minerals", "Non-ferrous minerals", "Non-metallic minerals", "Energy minerals"], a: 0, c: "classify", d: "E", why: "<b>Ferrous</b>." },
      { s: "Limestone for cement.", o: ["Non-metallic mineral", "Ferrous mineral", "Energy mineral", "Placer"], a: 0, c: "classify", d: "M", why: "<b>Non-metallic</b>." },
      { s: "Copper threads in granite cracks.", o: ["Veins and lodes", "Beds", "Placer", "Ocean"], a: 0, c: "occur", d: "M", why: "<b>Veins</b>." },
      { s: "Gypsum left by evaporation.", o: ["Sedimentary beds", "Veins", "Placer", "Residual"], a: 0, c: "occur", d: "C", why: "<b>Beds</b>." },
      { s: "Gold flakes in river sand.", o: ["Placer deposit", "Lode", "Bed", "Ocean water"], a: 0, c: "occur", d: "E", why: "<b>Placer</b>." },
      { s: "Miners coughing from dust.", o: ["Hazards of mining", "Recycling", "Biogas", "Placer"], a: 0, c: "mining", d: "E", why: "<b>Hazards</b>." },
      { s: "Scrap metal melted for reuse.", o: ["Conservation by recycling", "Rat-hole mining", "Thermal power", "Lode"], a: 0, c: "conserve", d: "M", why: "<b>Recycling</b>." },
      { s: "Jharia and Raniganj coal.", o: ["Gondwana coal", "Tertiary coal", "Lignite", "Peat"], a: 0, c: "conv", d: "M", why: "<b>Gondwana</b>." },
      { s: "Oil trapped in arched rock layers.", o: ["Anticlines (petroleum)", "Placer", "Veins", "Monazite"], a: 0, c: "conv", d: "C", why: "<b>Anticlines</b>." },
      { s: "CNG from the K–G basin.", o: ["Natural gas", "Coal", "Geothermal", "Tidal"], a: 0, c: "conv", d: "E", why: "<b>Natural gas</b>." },
      { s: "Turbines from Nagercoil to Madurai.", o: ["Wind energy", "Tidal energy", "Solar energy", "Hydel"], a: 0, c: "nonconv", d: "M", why: "<b>Wind</b>." },
      { s: "Gulf of Khambhat's rising sea.", o: ["Tidal energy", "Geothermal", "Biogas", "Lignite"], a: 0, c: "nonconv", d: "M", why: "<b>Tidal</b>." },
      { s: "Steam from Manikarn's springs.", o: ["Geothermal energy", "Wind energy", "Thermal power", "Solar"], a: 0, c: "nonconv", d: "C", why: "<b>Geothermal</b>." },
      { s: "Bus instead of car; lights off.", o: ["Conservation of energy", "Rat-hole mining", "Placer", "Anthracite"], a: 0, c: "energysave", d: "E", why: "<b>Saving energy</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Copper, bauxite.", "Classification of minerals", "classify"], ["Placer gold.", "Modes of occurrence", "occur"], ["Pulmonary disease.", "Hazards of mining", "mining"], ["Scrap and substitutes.", "Conservation of minerals", "conserve"], ["Anthracite.", "Conventional energy: coal, petroleum, gas, electricity", "conv"], ["Gobar gas.", "Non-conventional energy", "nonconv"]] }
    ],
    wrong: [
      { stmts: ["Iron ore is ferrous.", "Bauxite is non-ferrous.", "Mica is ferrous.", "Limestone is non-metallic."], a: 2, c: "classify", why: "Mica is <b>non-metallic</b>." },
      { stmts: ["Anthracite is the best coal.", "Lignite is found at Neyveli.", "Gondwana coal is in the north-east.", "Natural gas is in the K–G basin."], a: 2, c: "conv", why: "Gondwana coal is in the <b>Damodar valley</b>; the north-east has tertiary coal." },
      { stmts: ["Monazite sands are rich in thorium.", "Bhuj has a solar plant.", "Manikarn has tidal energy.", "Nagercoil has wind farms."], a: 2, c: "nonconv", why: "Manikarn has <b>geothermal</b> energy." }
    ],
    para: [
      { target: "Hazards of mining", c: "mining", sents: ["A retired miner in Dhanbad sat on his porch.", "Years of breathing coal dust had left him with a painful lung disease.", "His porch faced the road.", "A rickshaw passed."], a: 1, why: "<b>Hazards</b>." },
      { target: "Non-conventional energy", c: "nonconv", sents: ["A farmer in Gujarat fed the morning's cow dung into a tank.", "By evening, the gas from it lit his family's stove.", "His cows were brown.", "The sky turned orange."], a: 1, why: "<b>Biogas</b>." },
      { target: "Conservation of minerals", c: "conserve", sents: ["A scrap dealer loaded his cart.", "He sold the old iron and aluminium to a factory that melts it into new metal.", "His cart had a squeaky wheel.", "It was a hot day."], a: 1, why: "<b>Recycling</b>." }
    ],
    explain: [
      { s: "Minerals must be conserved.", o: ["They are finite and form very slowly", "They grow back yearly", "They are found everywhere", "They have no use"], a: 0, c: "conserve", why: "<b>Finite</b>." },
      { s: "Gold survives in river sand.", o: ["It is not corroded by water", "It floats", "It dissolves in water", "It is light"], a: 0, c: "occur", why: "<b>Not corroded</b>." },
      { s: "Natural gas is a clean fuel.", o: ["It emits low carbon dioxide", "It has no energy", "It is solid", "It is radioactive"], a: 0, c: "conv", why: "<b>Low CO₂</b>." },
      { s: "India pushes solar and wind power.", o: ["Fossil fuels are limited and polluting", "Coal is unlimited", "Sunlight is scarce", "Wind is banned"], a: 0, c: "nonconv", why: "<b>Limited fossil fuels</b>." }
    ]
  },
  anims: [
    { id: "a1", t: "Kinds of minerals", icon: "⛏️", scenes: [
      { k: "title", h: "Minerals", sub: "Natural substances with a definite structure", say: "A mineral is a homogeneous, naturally occurring substance with a definable internal structure. Ores are minerals mixed with other elements." },
      { k: "hub", h: "Classification", center: "Minerals", items: [{ t: "Ferrous", s: "Iron ore, manganese" }, { t: "Non-ferrous", s: "Copper, bauxite, lead" }, { t: "Precious", s: "Gold, silver, platinum" }, { t: "Non-metallic", s: "Mica, salt, limestone" }, { t: "Energy", s: "Coal, petroleum, gas" }], say: "Minerals are metallic — ferrous, non-ferrous and precious — non-metallic, or energy minerals." } ] },
    { id: "a2", t: "Where minerals hide", icon: "🪨", scenes: [
      { k: "bullets", h: "Modes of occurrence", items: [{ i: "⚡", t: "Veins and lodes", s: "Igneous, metamorphic rocks: tin, copper, zinc, lead" }, { i: "📚", t: "Beds and layers", s: "Sedimentary rocks: coal, gypsum, potash" }, { i: "🏜️", t: "Residual mass", s: "Weathered rock: bauxite" }, { i: "🏞️", t: "Placer deposits", s: "River sands: gold, silver, tin, platinum" }, { i: "🌊", t: "Ocean water", s: "Salt, magnesium, bromine" }], say: "Minerals occur in veins and lodes, in beds of sedimentary rock, as residual mass, as placer deposits in sands, and in ocean water." } ] },
    { id: "a3", t: "Mining: the cost", icon: "⚠️", scenes: [
      { k: "compare", h: "Hazards and remedies", left: { h: "Hazards", items: ["Dust, fumes, lung disease", "Roof collapse, floods, fires", "Polluted water", "Degraded land"] }, right: { h: "Conservation", items: ["Planned, sustainable use", "Technology for low-grade ores", "Recycle scrap metals", "Use substitutes"] }, say: "Mining harms miners and the environment, and minerals are finite, so we must use them carefully, recycle metals and find substitutes." } ] },
    { id: "a4", t: "Coal ranks", icon: "🔥", scenes: [
      { k: "bars", h: "Quality of coal (carbon content)", items: [{ t: "Peat", v: 25, l: "Low", c: "var(--yel)" }, { t: "Lignite", v: 45, l: "Brown coal, Neyveli", c: "var(--orange)" }, { t: "Bituminous", v: 75, l: "Most used", c: "var(--cyan)" }, { t: "Anthracite", v: 100, l: "Highest quality", c: "var(--green)" }], say: "Coal ranges from peat with low carbon, to lignite, to bituminous coal used most widely, to anthracite, the highest quality hard coal." } ] },
    { id: "a5", t: "Clean energy", icon: "☀️", scenes: [
      { k: "hub", h: "Non-conventional sources", center: "Clean energy", items: [{ t: "Solar", s: "Madhapur, Bhuj" }, { t: "Wind", s: "Nagercoil–Madurai" }, { t: "Tidal", s: "Gulf of Khambhat" }, { t: "Geothermal", s: "Manikarn, Puga" }, { t: "Biogas", s: "Gobar gas" }, { t: "Nuclear", s: "Thorium in monazite" }], say: "India is developing solar, wind, tidal, geothermal, biogas and nuclear energy, which are cleaner and more sustainable." },
      { k: "quote", h: "Energy saved is<br>energy produced.", icon: "💡", say: "Every unit of energy we save is as good as a unit produced, so we must use energy wisely." } ] }
  ]
});
