/* Revision Arena · Class X SST · Geography Chapter 1 · Resources and Development (rationalised syllabus). Original cases; facts checked against NCERT. */
NFArena.register({
  id: "sst10-geo1", cls: "X", subject: "Social Science (SST)", unit: "Geography · Chapter", num: "1",
  title: "Resources and Development",
  tagline: "Types of resources, resource planning and conservation, land use and land degradation, the soils of India, soil erosion and how to conserve soil.",
  notesLink: "../#sst10-geo1",
  concepts: {
    types: { n: "Classification of resources", s: "types" },
    owner: { n: "Resources by ownership", s: "types" },
    status: { n: "Potential, developed, stock and reserves", s: "types" },
    planning: { n: "Resource planning", s: "plan" },
    conserve: { n: "Conservation and sustainable development", s: "plan" },
    land: { n: "Land resources and land use", s: "land" },
    degrade: { n: "Land degradation and conservation", s: "land" },
    soils: { n: "Soil types of India", s: "soil" },
    erosion: { n: "Soil erosion", s: "erosion" },
    soilcons: { n: "Soil conservation methods", s: "erosion" }
  },
  overview: {
    text: "Everything in our environment that can satisfy our needs, is technologically accessible, economically feasible and culturally acceptable is a <b>resource</b>. Resources are classified by <b>origin</b> (biotic, abiotic), <b>exhaustibility</b> (renewable, non-renewable), <b>ownership</b> (individual, community, national, international) and <b>status of development</b> (potential, developed, stock, reserves). Indiscriminate use led to the <b>Rio Earth Summit (1992)</b> and <b>Agenda 21</b> for <b>sustainable development</b>. India needs careful <b>resource planning</b>. Land is our most important resource; <b>land degradation</b> comes from mining, overgrazing, deforestation and over-irrigation. India's main soils are <b>alluvial, black, red and yellow, laterite, arid</b> and <b>forest</b> soils. <b>Soil erosion</b> is checked by contour ploughing, terrace farming, strip cropping and shelter belts.",
    points: [
      "Gandhi: 'There is enough for everybody's need and not for anybody's greed.'",
      "Rio de Janeiro Earth Summit, June 1992 → Agenda 21.",
      "Relief of India: about 43% plains, 30% mountains, 27% plateaus.",
      "Black soil = regur soil, ideal for cotton; laterite soil from intense leaching."
    ],
    map: {
      center: "Resources",
      branches: [
        { t: "Types", c: ["Origin", "Exhaustibility", "Ownership", "Development"] },
        { t: "Planning", c: ["Inventory", "Structure", "Match national plans", "Agenda 21"] },
        { t: "Land", c: ["Land use", "Degradation", "Conservation"] },
        { t: "Soil", c: ["Six soil types", "Erosion", "Conservation"] }
      ]
    }
  },
  sections: [
    {
      id: "types", title: "Types of resources", sub: "Four ways to classify", icon: "🌍", color: "#2F6BFF",
      quick: [
        "A <b>resource</b> is anything in the environment that satisfies our needs, provided it is technologically accessible, economically feasible and culturally acceptable. Resources are a function of human activities.",
        "<b>On the basis of origin</b>: <b>biotic</b> (from the biosphere and with life, e.g. human beings, flora and fauna, fisheries, livestock) and <b>abiotic</b> (non-living, e.g. rocks and metals).",
        "<b>On the basis of exhaustibility</b>: <b>renewable</b> (can be renewed or reproduced, e.g. solar and wind energy, water, forests) and <b>non-renewable</b> (take millions of years to form, e.g. minerals and fossil fuels; some like metals are recyclable).",
        "<b>On the basis of ownership</b>: <b>individual</b> (plots, houses, wells owned privately), <b>community</b> (grazing grounds, burial grounds, village ponds, public parks), <b>national</b> (all resources within political boundaries; land and oceanic area up to <b>12 nautical miles</b> — the territorial sea), and <b>international</b> (oceanic resources beyond <b>200 nautical miles</b> of the Exclusive Economic Zone, which no country can use without international agreement).",
        "<b>On the basis of status of development</b>: <b>potential</b> (found but not yet used, e.g. wind and solar energy in Rajasthan and Gujarat), <b>developed</b> (surveyed and quality and quantity fixed for use), <b>stock</b> (can satisfy needs but we lack the technology, e.g. hydrogen in water) and <b>reserves</b> (a subset of stock that can be used with existing technology but is kept for the future, e.g. water in dams, forests)."
      ],
      cards: [
        { t: "Types hook", tag: "hook", b: "<p><b>“O-E-O-D: Origin, Exhaustibility, Ownership, Development.”</b></p>" }
      ],
      exam: ["Distinguish between stock and reserves.", "Classify resources on the basis of ownership with examples."]
    },
    {
      id: "plan", title: "Planning and conservation", sub: "Using resources wisely", icon: "🗺️", color: "#12B5A6",
      quick: [
        "Indiscriminate use of resources has caused depletion for the satisfaction of a few people's greed, concentration of resources in a few hands, and global problems such as global warming, ozone depletion, pollution and land degradation.",
        "<b>Sustainable development</b> means development without damaging the environment and without compromising the needs of future generations.",
        "In <b>June 1992</b>, over 100 heads of state met at the first International <b>Earth Summit</b> in <b>Rio de Janeiro</b>, Brazil. They adopted <b>Agenda 21</b>, a declaration to achieve global sustainable development and combat environmental damage, poverty and disease; every local government was to draw up its own local Agenda 21.",
        "<b>Resource planning</b> in India is essential because some regions are rich in some resources but poor in others (e.g. Jharkhand, Madhya Pradesh and Chhattisgarh are rich in minerals and coal; Arunachal Pradesh has water but lacks infrastructure; Rajasthan has solar and wind energy but lacks water; Ladakh has a rich cultural heritage but lacks water, infrastructure and some vital minerals).",
        "Resource planning involves: (i) <b>identification and inventory</b> of resources by surveying, mapping and estimation; (ii) evolving a <b>planning structure</b> with suitable technology, skill and institutions; and (iii) <b>matching</b> the resource development plans with overall national development plans. India has made planned efforts since the First Five Year Plan.",
        "<b>Conservation</b>: Gandhiji said, 'There is enough for everybody's need and not for anybody's greed.' He blamed greedy and selfish individuals and the exploitative nature of modern technology for resource depletion."
      ],
      cards: [
        { t: "Planning hook", tag: "hook", b: "<p><b>“Identify → Structure → Match. Rio 1992 → Agenda 21.”</b></p>" }
      ],
      exam: ["What is Agenda 21?", "Explain the three steps of resource planning in India."]
    },
    {
      id: "land", title: "Land resources", sub: "Use and degradation", icon: "🏞️", color: "#FF8A1F",
      quick: [
        "Land is a natural resource of utmost importance: it supports natural vegetation, wildlife, human life, economic activities, transport and communication. India's land: about <b>43%</b> plains, <b>30%</b> mountains and <b>27%</b> plateaus.",
        "<b>Land use categories</b>: forests; land not available for cultivation (barren and wasteland, land put to non-agricultural uses such as buildings and roads); other uncultivated land (permanent pastures and grazing land, land under miscellaneous tree crops, <b>culturable waste land</b> left uncultivated for more than five agricultural years); <b>fallow land</b> (current fallow — left uncultivated for one year or less; other fallow — for one to five years); and <b>net sown area</b>.",
        "Net sown area varies greatly: over <b>80%</b> of the total area in Punjab and Haryana, but less than <b>10%</b> in Arunachal Pradesh, Mizoram, Manipur and the Andaman and Nicobar Islands. Forest area is far below the desired <b>33%</b> set by the National Forest Policy (1952).",
        "<b>Land degradation</b> is caused by human activities: deforestation, overgrazing, mining and quarrying. Mining has caused severe degradation in <b>Jharkhand, Chhattisgarh, Madhya Pradesh and Odisha</b>; overgrazing in <b>Gujarat, Rajasthan, Madhya Pradesh and Maharashtra</b>; <b>over-irrigation</b> causes waterlogging and salinity in <b>Punjab, Haryana and western Uttar Pradesh</b>. Mineral processing (grinding limestone, soapstone) releases dust that slows water infiltration.",
        "<b>Conservation of land</b>: afforestation, proper management of grazing, planting shelter belts, stabilising sand dunes with thorny bushes, managing wastelands, controlling mining, and treating industrial effluents and wastes before discharge."
      ],
      cards: [
        { t: "Land hook", tag: "hook", b: "<p><b>“43-30-27 relief; mining, grazing, over-watering spoil the land.”</b></p>" }
      ],
      exam: ["Name the states where mining has caused land degradation.", "Suggest measures to solve the problem of land degradation."]
    },
    {
      id: "soil", title: "Soils of India", sub: "Six major types", icon: "🟫", color: "#7B4DFF",
      quick: [
        "Soil is the most important renewable natural resource; it takes millions of years to form a few centimetres of soil. Relief, parent rock, climate, vegetation and time decide its formation.",
        "<b>Alluvial soil</b>: the most widespread soil, covering the northern plains built by the Indus, Ganga and Brahmaputra; also in Rajasthan and Gujarat, and in eastern coastal plains (deltas of the Mahanadi, Godavari, Krishna and Kaveri). Old alluvium is <b>bangar</b> (more kankar nodules); new alluvium is <b>khadar</b> (more fertile, finer). Rich in potash, phosphoric acid and lime; ideal for sugarcane, paddy, wheat and pulses.",
        "<b>Black soil</b>, also called <b>regur soil</b>, is ideal for growing <b>cotton</b>. Formed from lava of the Deccan Trap (basalt), it covers the plateaus of Maharashtra, Saurashtra, Malwa, Madhya Pradesh and Chhattisgarh and extends along the Godavari and Krishna valleys. It is clayey, holds moisture, is rich in calcium carbonate, magnesium, potash and lime, but poor in phosphoric content; it develops deep cracks in hot weather.",
        "<b>Red and yellow soils</b> develop on crystalline igneous rocks in areas of low rainfall in the eastern and southern Deccan plateau, and in parts of Odisha, Chhattisgarh and the Ganga plain. The reddish colour comes from the diffusion of <b>iron</b> in crystalline and metamorphic rocks; it looks yellow when hydrated.",
        "<b>Laterite soil</b> (from the Latin <i>later</i>, brick) develops in areas of high temperature and heavy rainfall through <b>intense leaching</b>. It is low in humus. Found in Karnataka, Kerala, Tamil Nadu, Madhya Pradesh and the hilly areas of Odisha and Assam; with conservation it suits tea and coffee (and cashew nuts in Kerala, Tamil Nadu and Karnataka).",
        "<b>Arid soils</b> range from red to brown, are sandy and saline, low in humus and moisture, with <b>kankar</b> in lower horizons restricting water infiltration; found in Rajasthan and become cultivable after irrigation. <b>Forest soils</b> occur in hilly and mountainous areas; their texture varies with the environment."
      ],
      cards: [
        { t: "Soil hook", tag: "hook", b: "<p><b>“A-B-R-L-A-F: Alluvial, Black, Red, Laterite, Arid, Forest.”</b></p>" }
      ],
      exam: ["Describe the features of black soil.", "Distinguish between khadar and bangar."]
    },
    {
      id: "erosion", title: "Soil erosion and conservation", sub: "Saving the topsoil", icon: "🌾", color: "#E0457B",
      quick: [
        "The denudation of the soil cover and its subsequent washing down is <b>soil erosion</b>. Human activities like deforestation, overgrazing, construction, mining and defective farming methods cause it, along with natural forces of wind, glacier and water.",
        "Running water cuts through clayey soils and makes deep channels called <b>gullies</b>; the land becomes unfit for cultivation and is known as <b>bad land</b>. In the <b>Chambal basin</b>, such land is called <b>ravines</b>.",
        "Sometimes water flows as a sheet over large areas down a slope, washing away the topsoil: <b>sheet erosion</b>. Wind blowing loose soil off flat or sloping land is <b>wind erosion</b>. Ploughing up and down a slope forms channels for quick water flow, causing erosion.",
        "<b>Contour ploughing</b>: ploughing along contour lines decelerates the flow of water down the slopes.",
        "<b>Terrace cultivation</b>: steps cut out on slopes restrict erosion; the western and central Himalayas have well-developed terrace farming.",
        "<b>Strip cropping</b>: large fields are divided into strips, and strips of grass are left to grow between crops to break the force of the wind. <b>Shelter belts</b>: rows of trees planted to check wind; they have helped stabilise sand dunes and the desert in western India."
      ],
      cards: [
        { t: "Erosion hook", tag: "hook", b: "<p><b>“Gully → bad land → ravine; contour, terrace, strip, shelter.”</b></p>" }
      ],
      exam: ["What are gullies and ravines?", "Explain four methods of soil conservation."]
    }
  ],
  flashcards: [
    { k: "Types", c: "types", q: "Two kinds of resources by origin?", a: "Biotic and abiotic." },
    { k: "Types", c: "types", q: "Example of a non-renewable resource?", a: "Minerals or fossil fuels." },
    { k: "Types", c: "owner", q: "Up to how many nautical miles is the territorial sea a national resource?", a: "12 nautical miles." },
    { k: "Types", c: "owner", q: "Oceanic resources beyond 200 nautical miles are…", a: "International resources." },
    { k: "Types", c: "status", q: "Example of a stock resource?", a: "Hydrogen in water (technology lacking)." },
    { k: "Types", c: "status", q: "Potential resources in Rajasthan and Gujarat?", a: "Wind and solar energy." },
    { k: "Planning", c: "conserve", q: "Where and when was the first Earth Summit?", a: "Rio de Janeiro, June 1992." },
    { k: "Planning", c: "conserve", q: "Declaration adopted at the Earth Summit?", a: "Agenda 21." },
    { k: "Planning", c: "planning", q: "First step of resource planning?", a: "Identification and inventory of resources." },
    { k: "Land", c: "land", q: "Share of plains in India's land?", a: "About 43%." },
    { k: "Land", c: "land", q: "What is current fallow?", a: "Land left uncultivated for one year or less." },
    { k: "Land", c: "degrade", q: "Main cause of land degradation in Punjab and Haryana?", a: "Over-irrigation (waterlogging, salinity)." },
    { k: "Soil", c: "soils", q: "Most widespread soil in India?", a: "Alluvial soil." },
    { k: "Soil", c: "soils", q: "Another name for black soil?", a: "Regur soil." },
    { k: "Soil", c: "soils", q: "Why is red soil red?", a: "Diffusion of iron in crystalline and metamorphic rocks." },
    { k: "Soil", c: "soils", q: "Soil formed by intense leaching?", a: "Laterite soil." },
    { k: "Erosion", c: "erosion", q: "Gullied land in the Chambal basin is called…", a: "Ravines." },
    { k: "Erosion", c: "soilcons", q: "Rows of trees planted to check wind?", a: "Shelter belts." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "The village pond",
      text: "<p>In a village, everyone uses the same pond for washing, the same ground for grazing cattle and the same land for burial. A farmer's own tubewell, however, is used only by his family.</p>",
      qs: [
        { q: "Classify the pond and the tubewell by ownership.", m: 2, type: "Ownership", c: "owner", hint: "Shared vs private.", points: [{ p: "Pond and grazing ground: community resources", m: 1, k: ["community"] }, { p: "Tubewell: individual resource", m: 1, k: ["individual", "private"] }], structure: ["Two labels."], model: "<p>The pond, grazing ground and burial ground are <b>community</b> resources; the tubewell is an <b>individual</b> resource.</p>" },
        { q: "Give one example of a national resource.", m: 1, type: "National", c: "owner", hint: "Within boundaries.", points: [{ p: "Minerals, forests, land, water within political boundaries; territorial sea up to 12 nautical miles", m: 1, k: ["mineral", "forest", "12", "territorial", "road", "railway"] }], structure: ["One example."], model: "<p>All minerals, forests and the <b>territorial sea up to 12 nautical miles</b> belong to the nation.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Wind farms of tomorrow",
      text: "<p>A desert district has strong winds and bright sunshine all year, but very few wind turbines or solar panels have been installed so far.</p>",
      qs: [
        { q: "What type of resource are the wind and solar energy here, by status of development?", m: 1, type: "Potential", c: "status", hint: "Not yet used.", points: [{ p: "Potential resources", m: 1, k: ["potential"] }], structure: ["One word."], model: "<p><b>Potential</b> resources: found in the region but not yet fully used.</p>" },
        { q: "Name two states with such resources.", m: 1, type: "States", c: "status", hint: "Western India.", points: [{ p: "Rajasthan and Gujarat", m: 1, k: ["rajasthan", "gujarat"] }], structure: ["Two names."], model: "<p><b>Rajasthan</b> and <b>Gujarat</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "The salty fields",
      text: "<p>Farmers in a canal-irrigated district of north-west India find white crusts on their fields, and water stands in them for weeks. Yields have fallen.</p>",
      qs: [
        { q: "What has caused this problem? Name two states where it is common.", m: 2, type: "Over-irrigation", c: "degrade", hint: "Too much water.", points: [{ p: "Over-irrigation causing waterlogging and salinity/alkalinity", m: 1, k: ["over-irrigation", "over irrigation", "waterlog", "salin"] }, { p: "Punjab, Haryana (western Uttar Pradesh)", m: 1, k: ["punjab", "haryana"] }], structure: ["Cause, states."], model: "<p><b>Over-irrigation</b> has caused <b>waterlogging</b> and increased <b>salinity and alkalinity</b> in the soil. It is common in <b>Punjab, Haryana</b> and western Uttar Pradesh.</p>" },
        { q: "Suggest one measure to prevent it.", m: 1, type: "Remedy", c: "degrade", hint: "Water use.", points: [{ p: "Controlled irrigation / proper drainage / better water management", m: 1, k: ["control", "drain", "manag", "drip"] }], structure: ["One measure."], model: "<p>Use water in <b>controlled</b> amounts and provide proper <b>drainage</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "The cracked field",
      text: "<p>A farmer on the Deccan plateau grows cotton on dark, clayey soil. In summer, deep wide cracks appear in his field, which help air reach deep into the soil.</p>",
      qs: [
        { q: "Name the soil and explain how it was formed.", m: 2, type: "Black soil", c: "soils", hint: "Deccan Trap.", points: [{ p: "Black (regur) soil", m: 1, k: ["black", "regur"] }, { p: "Formed from lava flows of the Deccan Trap (basalt) / climate and parent rock", m: 1, k: ["lava", "deccan trap", "basalt"] }], structure: ["Name, formation."], model: "<p><b>Black soil (regur)</b>. It is formed from the lava flows (basalt) of the <b>Deccan Trap</b>, together with climatic conditions.</p>" },
        { q: "Give one property that makes it good for cotton.", m: 1, type: "Property", c: "soils", hint: "Moisture.", points: [{ p: "High capacity to hold moisture / rich in calcium carbonate, magnesium, potash, lime", m: 1, k: ["moisture", "calcium", "potash", "lime"] }], structure: ["One property."], model: "<p>It is clayey and has a high capacity to <b>hold moisture</b>; it is also rich in calcium carbonate, potash and lime.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Slopes and storms",
      text: "<p>A hill village grows crops on steep slopes and loses its topsoil in every monsoon. A desert village nearby loses its soil to strong winds.</p>",
      qs: [
        { q: "Suggest two methods of soil conservation for the hill village and one for the desert village.", m: 3, type: "Conservation", c: "soilcons", hint: "Steps and trees.", points: [{ p: "Terrace cultivation", m: 1, k: ["terrace"] }, { p: "Contour ploughing", m: 1, k: ["contour"] }, { p: "Shelter belts / strip cropping for the desert village", m: 1, k: ["shelter", "strip"] }], structure: ["Three methods."], model: "<p>Hill village: <b>terrace cultivation</b> — steps cut on slopes restrict erosion; and <b>contour ploughing</b> along contour lines to slow water down the slopes.</p><p>Desert village: <b>shelter belts</b> of trees to break the force of the wind (or strip cropping).</p>" },
        { q: "Name the type of erosion in the desert village.", m: 1, type: "Wind", c: "erosion", hint: "Air.", points: [{ p: "Wind erosion", m: 1, k: ["wind"] }], structure: ["One word."], model: "<p><b>Wind erosion</b>.</p>" }
      ]
    },
    {
      id: "c6", lvl: 3, title: "Quote the lines",
      text: "<p>A report on two districts says: in District X, <i>\"open-cast mines were abandoned after the ore was extracted, leaving deep scars and heaps of overburden\"</i>. In District Y, <i>\"farmers now plough along the lines of the slope and have left strips of grass between crops\"</i>.</p>",
      qs: [
        { q: "Identify the problem in District X and the methods in District Y. Quote the lines and explain each.", m: 4, type: "Identify + quote + explain", c: "degrade", ans: "Land degradation due to mining; contour ploughing and strip cropping", keys: ["mining", "land degradation"], alt: "contour",
          hint: "Abandoned mines · ploughing along slopes, grass strips.",
          points: [{ p: "<b>Land degradation due to mining</b> identified, with the quote about abandoned mines", m: 1, k: ["mining", "land degradation", "degrad"] }, { p: "Explanation: mining sites abandoned after extraction leave deep scars and overburden; common in Jharkhand, Chhattisgarh, MP, Odisha", m: 1, k: ["scar", "overburden", "jharkhand", "abandon"] }, { p: "<b>Contour ploughing and strip cropping</b> identified, with the quote about ploughing along slopes and grass strips", m: 1, k: ["contour", "strip"] }, { p: "Explanation: contour ploughing slows water flow down slopes; grass strips break the force of wind and water", m: 1, k: ["slow", "decelerat", "force", "wind", "flow"] }],
          structure: ["District X: problem, quote, explanation.", "District Y: methods, quote, explanation."],
          model: "<p>(i) <b>Land degradation due to mining</b>: <i>\"open-cast mines were abandoned after the ore was extracted, leaving deep scars and heaps of overburden\"</i>. Mining sites are left after extraction with deep scars and overburden; it has caused severe degradation in Jharkhand, Chhattisgarh, Madhya Pradesh and Odisha.</p><p>(ii) <b>Contour ploughing and strip cropping</b>: <i>\"farmers now plough along the lines of the slope and have left strips of grass between crops\"</i>. Ploughing along contour lines slows the flow of water down the slopes, and grass strips between crops break the force of the wind, reducing soil erosion.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "soils", q: "The most widespread soil in India is:", o: ["Alluvial soil", "Black soil", "Laterite soil", "Arid soil"], a: 0, hint: "Northern plains.", why: "<b>Alluvial</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "conserve", q: "Agenda 21 was adopted at the Earth Summit held in:", o: ["Rio de Janeiro, 1992", "Stockholm, 1972", "Kyoto, 1997", "New Delhi, 1992"], a: 0, hint: "Brazil.", why: "<b>Rio, 1992</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "soils", q: "Black soil is also known as:", o: ["Regur soil", "Khadar", "Bangar", "Laterite"], a: 0, hint: "Cotton soil.", why: "<b>Regur</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "status", q: "Water in a dam that can be used with present technology but is kept for the future is an example of:", o: ["Reserves", "Stock", "Potential resource", "International resource"], a: 0, hint: "Subset of stock.", why: "<b>Reserves</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "degrade", q: "In which states has mining caused severe land degradation?", o: ["Jharkhand, Chhattisgarh, Madhya Pradesh, Odisha", "Punjab, Haryana, Kerala, Goa", "Sikkim, Mizoram, Tripura, Assam", "Gujarat, Rajasthan, Punjab, Bihar"], a: 0, hint: "Mineral belt.", why: "<b>Jharkhand, Chhattisgarh, MP, Odisha</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "erosion", q: "Land made unfit for cultivation by deep gullies in the Chambal basin is called:", o: ["Ravines", "Fallow land", "Terraces", "Sand dunes"], a: 0, hint: "Bad land.", why: "<b>Ravines</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "land", q: "Land left uncultivated for more than five agricultural years is called:", o: ["Culturable waste land", "Current fallow", "Other fallow", "Barren land"], a: 0, hint: "Over five years.", why: "<b>Culturable waste land</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "soils", q: "Laterite soil develops mainly due to:", o: ["Intense leaching under high temperature and heavy rain", "Lava flows of the Deccan Trap", "Deposits of the Ganga", "Wind-blown sand"], a: 0, hint: "Latin 'later' = brick.", why: "<b>Intense leaching</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "soils", q: "Black soil is ideal for growing cotton.", r: "Black soil has a high capacity to hold moisture.", a: 0, hint: "Moisture.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "degrade", q: "Over-irrigation leads to land degradation in Punjab and Haryana.", r: "It causes waterlogging and raises salinity and alkalinity in the soil.", a: 0, hint: "Too much water.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "status", q: "Hydrogen in water is a reserve resource.", r: "We do not yet have the technology to use hydrogen in water widely.", a: 3, hint: "Stock or reserve?", why: "A is false: it is a <b>stock</b>; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "types", q: "Forests and wildlife are biotic resources.", a: true, hint: "Living.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "land", q: "Plains make up about 43% of India's land area.", a: true, hint: "Largest share.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "soils", q: "Khadar is old alluvium with many kankar nodules.", a: false, hint: "New or old?", why: "False: <b>bangar</b> is old alluvium; khadar is new." },
    { id: "q15", t: "match", d: "E", m: 4, c: "soils", q: "Match the soil with its feature.", pairs: [["Alluvial", "Most widespread, northern plains"], ["Black", "Ideal for cotton, holds moisture"], ["Laterite", "Intense leaching, low humus"], ["Arid", "Sandy, saline, kankar below"]], hint: "Soils.", why: "Standard features." },
    { id: "q16", t: "match", d: "M", m: 4, c: "types", q: "Match the resource with its category.", pairs: [["Village pond", "Community resource"], ["Oceanic resources beyond 200 nautical miles", "International resource"], ["Solar energy in Rajasthan", "Potential resource"], ["Coal", "Non-renewable resource"]], hint: "Categories.", why: "Standard examples." },
    { id: "q17", t: "match", d: "M", m: 4, c: "soilcons", q: "Match the conservation method with its description.", pairs: [["Contour ploughing", "Ploughing along contour lines"], ["Terrace cultivation", "Steps cut on hill slopes"], ["Strip cropping", "Grass strips between crop strips"], ["Shelter belts", "Rows of trees to check wind"]], hint: "Methods.", why: "Standard methods." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "conserve", q: "The first International Earth Summit was held in Rio de Janeiro in the year ______.", acc: ["1992"], hint: "Early 1990s.", why: "<b>1992</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "owner", q: "The territorial sea of a country extends up to ______ nautical miles from the coast.", acc: ["12", "twelve"], hint: "Not 200.", why: "<b>12</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "land", q: "The National Forest Policy (1952) set a desired forest cover of ______% of the geographical area.", acc: ["33"], hint: "One-third.", why: "<b>33%</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "land", q: "Land left uncultivated for one year or less is called ______ fallow.", acc: ["current"], hint: "This year.", why: "<b>Current</b> fallow." },
    { id: "q22", t: "short", d: "E", m: 1, c: "soils", q: "Which soil gets its colour from the diffusion of iron in crystalline and metamorphic rocks?", acc: ["red soil", "red and yellow soil", "red", "red and yellow"], hint: "Colour.", why: "<b>Red soil</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "conserve", q: "Who said, 'There is enough for everybody's need and not for anybody's greed'?", acc: ["gandhi", "gandhiji", "mahatma gandhi"], hint: "Father of the Nation.", why: "<b>Gandhiji</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "planning", q: "Explain the three steps of resource planning in India.", hint: "Identify, structure, match.", why: "", points: [{ p: "Identification and inventory: surveying, mapping, qualitative and quantitative estimation", m: 1, k: ["identif", "inventory", "survey"] }, { p: "Evolving a planning structure with suitable technology, skill and institutions", m: 1, k: ["structure", "technology", "institution"] }, { p: "Matching resource development plans with national development plans", m: 1, k: ["match", "national"] }], model: "<p>(i) <b>Identification and inventory</b> of resources across regions through surveying, mapping and qualitative and quantitative estimation.</p><p>(ii) Evolving a <b>planning structure</b> with appropriate technology, skill and institutional set-up. (iii) <b>Matching</b> the resource development plans with overall <b>national development plans</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "status", q: "Distinguish between stock and reserves with examples.", hint: "Technology.", why: "", points: [{ p: "Stock: can satisfy needs but we lack the technology to use it", m: 1, k: ["stock", "technology", "lack"] }, { p: "Example of stock: hydrogen and oxygen in water", m: 1, k: ["hydrogen", "water"] }, { p: "Reserves: subset of stock, usable with existing technology but kept for the future, e.g. water in dams, forests", m: 1, k: ["reserve", "subset", "future", "dam"] }], model: "<p><b>Stock</b> refers to materials that can satisfy human needs, but we lack the technology to use them; e.g. <b>hydrogen and oxygen in water</b> could provide energy.</p><p><b>Reserves</b> are a <b>subset of stock</b> that can be used with existing technology but are kept for the future; e.g. <b>water in dams</b> and forests.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "soils", q: "Describe four features of black soil.", hint: "Regur, lava, moisture, cracks.", why: "", points: [{ p: "Also called regur; ideal for cotton", m: 1, k: ["regur", "cotton"] }, { p: "Formed from lava of the Deccan Trap (basalt); Maharashtra, Saurashtra, Malwa, MP, Chhattisgarh", m: 1, k: ["lava", "deccan", "maharashtra", "malwa"] }, { p: "Clayey; high capacity to hold moisture; deep cracks in hot weather", m: 1, k: ["clay", "moisture", "crack"] }, { p: "Rich in calcium carbonate, magnesium, potash, lime; poor in phosphoric content", m: 1, k: ["calcium", "potash", "lime", "phosph"] }], model: "<p>(i) Black soil is also called <b>regur</b> and is ideal for growing <b>cotton</b>. (ii) It is formed from the <b>lava flows of the Deccan Trap</b> and covers the plateaus of Maharashtra, Saurashtra, Malwa, Madhya Pradesh and Chhattisgarh.</p><p>(iii) It is made of very fine, <b>clayey</b> material, holds <b>moisture</b> well and develops deep <b>cracks</b> in hot weather, which help aeration. (iv) It is rich in <b>calcium carbonate, magnesium, potash and lime</b>, but poor in phosphoric content.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "degrade", q: "Explain four human activities responsible for land degradation, naming the affected states where possible.", hint: "Mining, grazing, irrigation, industry.", why: "", points: [{ p: "Mining: Jharkhand, Chhattisgarh, MP, Odisha", m: 1, k: ["mining", "jharkhand"] }, { p: "Overgrazing: Gujarat, Rajasthan, MP, Maharashtra", m: 1, k: ["overgrazing", "grazing"] }, { p: "Over-irrigation: waterlogging and salinity in Punjab, Haryana, western UP", m: 1, k: ["irrigation", "punjab"] }, { p: "Deforestation; mineral processing dust; industrial effluents", m: 1, k: ["deforest", "dust", "effluent", "industr"] }], model: "<p>(i) <b>Mining</b> leaves deep scars and overburden, as in Jharkhand, Chhattisgarh, Madhya Pradesh and Odisha. (ii) <b>Overgrazing</b> has degraded land in Gujarat, Rajasthan, Madhya Pradesh and Maharashtra.</p><p>(iii) <b>Over-irrigation</b> causes waterlogging and raises salinity and alkalinity in Punjab, Haryana and western Uttar Pradesh. (iv) <b>Deforestation</b>, dust from mineral processing and <b>industrial effluents</b> also degrade land.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "soilcons", q: "(a) What is soil erosion? (b) Explain its types. (c) Describe four methods of soil conservation.", hint: "Gullies, sheet, wind; contour, terrace, strip, shelter.", why: "", points: [{ p: "(a) Removal of the soil cover and its washing down; caused by deforestation, overgrazing, mining and natural forces", m: 1, k: ["denudation", "washing", "removal"] }, { p: "(b) Gully erosion: gullies, bad land, ravines in Chambal", m: 1, k: ["gull", "ravine", "bad land"] }, { p: "(b) Sheet erosion and wind erosion", m: 1, k: ["sheet", "wind"] }, { p: "(c) Contour ploughing", m: 1, k: ["contour"] }, { p: "(c) Terrace cultivation; strip cropping", m: 1, k: ["terrace", "strip"] }, { p: "(c) Shelter belts / plugging gullies / afforestation", m: 1, k: ["shelter", "plug", "afforest"] }], model: "<p>(a) The <b>denudation of the soil cover</b> and its subsequent washing down is soil erosion. Human activities like deforestation, overgrazing, construction and mining, and natural forces like wind, glaciers and water, cause it.</p><p>(b) Running water cuts through clayey soil, making deep channels called <b>gullies</b>; such land becomes <b>bad land</b>, called <b>ravines</b> in the Chambal basin. Water flowing as a sheet over a slope washes away topsoil (<b>sheet erosion</b>); wind blows loose soil off flat or sloping land (<b>wind erosion</b>).</p><p>(c) <b>Contour ploughing</b> along contour lines slows water down slopes. <b>Terrace cultivation</b> on hill slopes restricts erosion. <b>Strip cropping</b> leaves grass strips between crops to break the wind. <b>Shelter belts</b> of trees check wind and have stabilised sand dunes in western India.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "planning", q: "A state is rich in coal and minerals but lacks water. According to resource planning, what does this show?", o: ["Resources are unevenly distributed, so planning is needed", "The state has no resources", "Planning is unnecessary", "Minerals are renewable"], a: 0, hint: "Uneven distribution.", why: "<b>Uneven distribution</b> calls for planning." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "soilcons", q: "A farmer in the Himalayas grows rice on steep slopes and wants to stop topsoil loss. The best method is:", o: ["Terrace cultivation", "Shelter belts in the desert", "Over-irrigation", "Ploughing up and down the slope"], a: 0, hint: "Steps.", why: "<b>Terraces</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "soils", passage: "A coffee planter in Karnataka adds manure and fertilisers to a deep red soil that is poor in humus and formed under heavy rain and high temperature.", q: "The soil is:", o: ["Laterite soil", "Alluvial soil", "Arid soil", "Black soil"], a: 0, hint: "Leaching.", why: "<b>Laterite</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "soils", passage: "Same soil.", q: "Why is it low in humus?", o: ["Intense leaching and decomposers killed by high temperature", "Too little rainfall", "It is formed from river deposits", "It is frozen most of the year"], a: 0, hint: "Heavy rain, heat.", why: "<b>Leaching</b>; heat kills decomposers like bacteria." },
    { id: "q33", t: "case", d: "C", m: 1, c: "soils", passage: "Same soil.", q: "In which states is it found?", o: ["Karnataka, Kerala, Tamil Nadu, MP; hilly Odisha and Assam", "Punjab and Haryana only", "Rajasthan only", "Uttar Pradesh and Bihar only"], a: 0, hint: "South and hills.", why: "<b>South India and hilly east</b>." },
    { id: "q34", t: "st2", d: "E", m: 1, c: "owner", q: "Read the statements about resources by ownership.", s1: "Oceanic resources beyond 200 nautical miles of the Exclusive Economic Zone are international resources.", s2: "Village ponds and public parks are individual resources.", a: 2, hint: "Shared use.", why: "Statement I is true. Statement II is false: village ponds and public parks are <b>community</b> resources." },
    { id: "q35", t: "st2", d: "M", m: 1, c: "soils", q: "Read the statements about alluvial soil.", s1: "Bangar is old alluvium with a higher concentration of kankar nodules.", s2: "Khadar is new alluvium and is more fertile.", a: 0, hint: "Old vs new.", why: "Both are true." },
    { id: "q36", t: "st2", d: "C", m: 1, c: "land", q: "Read the statements about land use in India.", s1: "Net sown area is more than 80% of the total area in Arunachal Pradesh.", s2: "Mountains make up about 43% of India's land area.", a: 1, hint: "Punjab; plains.", why: "Both are false. Net sown area is over 80% in <b>Punjab and Haryana</b> (below 10% in Arunachal); <b>plains</b> make up about 43% (mountains about 30%)." },
    { id: "q37", t: "seq", d: "M", m: 1, c: "planning", q: "Arrange the steps of resource planning in the correct order.", items: ["Identification and inventory of resources", "Evolving a planning structure with technology, skill and institutions", "Matching resource plans with national development plans"], hint: "Know → organise → align.", why: "First identify and list resources, then build a planning structure, then match it with national plans." },
    { id: "q38", t: "seq", d: "C", m: 1, c: "erosion", q: "Arrange the stages of gully erosion in the order in which they develop.", items: ["Running water flows down a slope", "Water cuts deep channels (gullies) into clayey soil", "Gullies widen and spread across the land", "Land becomes unfit for farming (bad land, ravines)"], hint: "Water → gullies → spread → bad land.", why: "Running water cuts gullies, which spread until the land becomes bad land; in the Chambal basin, ravines." },
    { id: "q39", t: "pic", d: "E", m: 1, c: "soilcons", svg: `<svg viewBox="0 0 540 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A hill slope cut into a series of flat steps, each step growing green crops, with a stream at the foot of the hill."><rect width="540" height="240" fill="#f6f8ff"/><path d="M40 210 H500 L500 210 Z" stroke="#333" stroke-width="2" fill="none"/><path d="M60 210 V180 H140 V150 H220 V120 H300 V90 H380 V60 H440 V210 Z" fill="#d9a066" stroke="#333" stroke-width="2"/><g stroke="#2e9e5b" stroke-width="3" fill="none"><path d="M70 178 V170 M85 178 V170 M100 178 V170 M115 178 V170 M130 178 V170"/><path d="M150 148 V140 M165 148 V140 M180 148 V140 M195 148 V140 M210 148 V140"/><path d="M230 118 V110 M245 118 V110 M260 118 V110 M275 118 V110 M290 118 V110"/><path d="M310 88 V80 M325 88 V80 M340 88 V80 M355 88 V80 M370 88 V80"/></g><path d="M20 222 C120 214 220 230 320 220 C400 214 460 226 520 220" stroke="#7cc6ff" stroke-width="6" fill="none"/><text x="470" y="140" text-anchor="middle" font-family="Arial" font-size="13" font-weight="800">Hill</text><text x="470" y="158" text-anchor="middle" font-family="Arial" font-size="13" font-weight="800">slope</text></svg>`, cap: "Farming on a hill", q: "Which method of soil conservation does the picture show?", o: ["Terrace cultivation", "Shelter belts", "Strip cropping", "Plugging gullies"], a: 0, hint: "Steps on slopes.", why: "Steps cut on hill slopes make flat surfaces for crops and restrict erosion: <b>terrace cultivation</b>, common in the western and central Himalayas." },
    { id: "q40", t: "pic", d: "M", m: 1, c: "soilcons", svg: `<svg viewBox="0 0 540 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A strong wind blows across a desert from the left. A row of trees stands in its way; behind the trees, crops grow safely and the sand stays in place."><rect width="540" height="230" fill="#f6f8ff"/><g stroke="#999" stroke-width="3" fill="none"><path d="M20 70 H110"/><path d="M100 62 L112 70 L100 78"/><path d="M20 110 H110"/><path d="M100 102 L112 110 L100 118"/><path d="M20 150 H110"/><path d="M100 142 L112 150 L100 158"/></g><text x="65" y="50" text-anchor="middle" font-family="Arial" font-size="13" font-weight="800">Strong wind</text><path d="M10 200 C80 185 120 205 180 195" stroke="#d9a066" stroke-width="10" fill="none"/><g fill="#2e9e5b" stroke="#333" stroke-width="1.5"><circle cx="150" cy="80" r="22"/><circle cx="150" cy="130" r="22"/><circle cx="150" cy="175" r="18"/></g><g stroke="#7a4a1a" stroke-width="5" fill="none"><path d="M150 100 V112 M150 150 V156 M150 192 V205"/></g><text x="150" y="222" text-anchor="middle" font-family="Arial" font-size="12" font-weight="700">Row of trees</text><rect x="230" y="80" width="280" height="120" rx="6" fill="#c8f0c0" stroke="#333" stroke-width="2"/><g stroke="#2e9e5b" stroke-width="3" fill="none"><path d="M260 180 V150 M300 180 V150 M340 180 V150 M380 180 V150 M420 180 V150 M460 180 V150"/></g><text x="370" y="115" text-anchor="middle" font-family="Arial" font-size="13" font-weight="800">Crops safe from wind</text></svg>`, cap: "A green wall in the desert", q: "What are such rows of trees called, and what do they prevent?", o: ["Shelter belts; wind erosion", "Terraces; gully erosion", "Contour bunds; waterlogging", "Strip cropping; salinity"], a: 0, hint: "Wind breakers.", why: "Rows of trees planted to break the wind are <b>shelter belts</b>; they check <b>wind erosion</b> and have stabilised sand dunes in western India." },
    { id: "q41", t: "mcq", d: "M", m: 1, c: "types", q: "Which of the following are renewable resources?", list: ["Solar energy", "Wind energy", "Coal", "Forests"], o: ["(i), (ii) and (iv)", "(i) and (iii)", "(ii) and (iii)", "All of these"], a: 0, hint: "One is a fossil fuel.", why: "Solar energy, wind energy and forests are renewable. <b>Coal</b> is non-renewable." },
    { id: "q42", t: "mcq", d: "C", m: 1, c: "soils", q: "Which of the following is <b>NOT</b> a feature of arid soil?", o: ["High humus and moisture content", "Sandy texture and saline nature", "Kankar layer in lower horizons", "Red to brown colour"], a: 0, hint: "Dry climate.", why: "Arid soil is <b>low</b> in humus and moisture. It is sandy, saline, red to brown, with kankar below." },
    { id: "q43", t: "sa4", d: "M", m: 4, any: 4, c: "degrade", q: "Suggest any four measures to solve the problem of land degradation.", hint: "Afforestation, grazing, shelter belts, dunes, wastelands, mining, effluents.", why: "", points: [{ p: "Afforestation", m: 1, k: ["afforest", "plant"] }, { p: "Proper management of grazing", m: 1, k: ["grazing"] }, { p: "Planting shelter belts", m: 1, k: ["shelter"] }, { p: "Stabilising sand dunes with thorny bushes", m: 1, k: ["sand dune", "thorny"] }, { p: "Proper management of wastelands", m: 1, k: ["wasteland"] }, { p: "Control of mining activities", m: 1, k: ["mining"] }, { p: "Treating industrial effluents and wastes before discharge", m: 1, k: ["effluent", "waste", "treat"] }], model: "<p>(i) <b>Afforestation</b> on a large scale. (ii) <b>Proper management of grazing</b> to prevent overgrazing.</p><p>(iii) Planting <b>shelter belts</b> of trees. (iv) <b>Controlling mining</b> activities and restoring mined land.</p><p>(Also: stabilising sand dunes with thorny bushes; managing wastelands; treating industrial effluents before discharge.)</p>" }
  ],
  find: {
    mcq: [
      { s: "Human beings, flora, fauna and fisheries.", o: ["Biotic resources", "Abiotic resources", "Stock", "International resources"], a: 0, c: "types", d: "E", why: "<b>Biotic</b>." },
      { s: "Minerals that take millions of years to form.", o: ["Non-renewable resources", "Renewable resources", "Potential resources", "Community resources"], a: 0, c: "types", d: "E", why: "<b>Non-renewable</b>." },
      { s: "Burial grounds and village ponds.", o: ["Community resources", "Individual resources", "International resources", "Stock"], a: 0, c: "owner", d: "M", why: "<b>Community</b>." },
      { s: "Ocean beyond 200 nautical miles.", o: ["International resources", "National resources", "Individual resources", "Reserves"], a: 0, c: "owner", d: "M", why: "<b>International</b>." },
      { s: "Energy in water we cannot yet tap.", o: ["Stock", "Reserves", "Developed resources", "Community resources"], a: 0, c: "status", d: "C", why: "<b>Stock</b>." },
      { s: "Survey, map and estimate resources.", o: ["Resource planning (step 1)", "Soil erosion", "Land degradation", "Reserves"], a: 0, c: "planning", d: "M", why: "<b>Inventory</b>." },
      { s: "Leaders meet in Brazil in 1992.", o: ["Earth Summit / Agenda 21", "Five Year Plan", "Forest Policy", "Chipko"], a: 0, c: "conserve", d: "E", why: "<b>Rio</b>." },
      { s: "Enough for need, not for greed.", o: ["Conservation (Gandhi)", "Stock", "Soil types", "Gullies"], a: 0, c: "conserve", d: "M", why: "<b>Gandhi</b>." },
      { s: "Over 80% of land under crops in Punjab.", o: ["Land use pattern", "Soil erosion", "Stock", "Shelter belts"], a: 0, c: "land", d: "M", why: "<b>Net sown area</b>." },
      { s: "Abandoned mines leave deep scars.", o: ["Land degradation", "Terracing", "Alluvial soil", "Reserves"], a: 0, c: "degrade", d: "E", why: "<b>Degradation</b>." },
      { s: "White salt crust after canal water.", o: ["Over-irrigation", "Wind erosion", "Laterite", "Strip cropping"], a: 0, c: "degrade", d: "C", why: "<b>Salinity</b>." },
      { s: "Dark soil with summer cracks.", o: ["Black soil", "Alluvial soil", "Arid soil", "Forest soil"], a: 0, c: "soils", d: "E", why: "<b>Black</b>." },
      { s: "Brick-like soil after heavy rain.", o: ["Laterite soil", "Red soil", "Alluvial soil", "Arid soil"], a: 0, c: "soils", d: "M", why: "<b>Laterite</b>." },
      { s: "Gullied bad land in the Chambal basin.", o: ["Soil erosion (ravines)", "Terraces", "Fallow land", "Reserves"], a: 0, c: "erosion", d: "M", why: "<b>Ravines</b>." },
      { s: "Steps cut on Himalayan slopes.", o: ["Terrace cultivation", "Shelter belts", "Over-irrigation", "Mining"], a: 0, c: "soilcons", d: "E", why: "<b>Terraces</b>." },
      { s: "Grass strips between crop strips.", o: ["Strip cropping", "Contour ploughing", "Gully erosion", "Afforestation"], a: 0, c: "soilcons", d: "C", why: "<b>Strip cropping</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Biotic and abiotic.", "Classification of resources", "types"], ["12 nautical miles.", "Resources by ownership", "owner"], ["Agenda 21.", "Conservation and sustainable development", "conserve"], ["Overgrazing in Gujarat.", "Land degradation and conservation", "degrade"], ["Regur.", "Soil types of India", "soils"], ["Shelter belts.", "Soil conservation methods", "soilcons"]] }
    ],
    wrong: [
      { stmts: ["Alluvial soil is the most widespread.", "Black soil is ideal for cotton.", "Laterite soil is rich in humus.", "Arid soil is sandy and saline."], a: 2, c: "soils", why: "Laterite soil is <b>low</b> in humus." },
      { stmts: ["The Earth Summit was held in Rio in 1992.", "Agenda 21 aims at sustainable development.", "Resource planning begins with matching national plans.", "Gandhi warned against greed."], a: 2, c: "planning", why: "Resource planning begins with <b>identification and inventory</b>." },
      { stmts: ["Terraces suit hill slopes.", "Shelter belts check wind.", "Ploughing up and down slopes prevents erosion.", "Contour ploughing slows water flow."], a: 2, c: "soilcons", why: "Ploughing up and down slopes <b>causes</b> erosion." }
    ],
    para: [
      { target: "Resources by ownership", c: "owner", sents: ["A fisherman sailed far from the coast.", "Beyond 200 nautical miles, no single country owned the fish he saw.", "The sky was clear.", "He had packed rice for lunch."], a: 1, why: "<b>International resources</b>." },
      { target: "Land degradation and conservation", c: "degrade", sents: ["A shepherd led his flock across a dry hillside.", "Years of overgrazing had left the ground bare and cracked.", "His dog barked.", "The sun was setting."], a: 1, why: "<b>Overgrazing</b>." },
      { target: "Soil conservation methods", c: "soilcons", sents: ["A farmer in Rajasthan walked to his field.", "He had planted rows of trees along the western edge to stop the sand from blowing in.", "He wore a red turban.", "Camels rested nearby."], a: 1, why: "<b>Shelter belts</b>." }
    ],
    explain: [
      { s: "Resource planning is essential in India.", o: ["Resources are unevenly distributed across regions", "India has no resources", "All states have equal resources", "Resources never run out"], a: 0, c: "planning", why: "<b>Uneven distribution</b>." },
      { s: "Black soil suits cotton.", o: ["It holds moisture and is rich in lime and potash", "It is sandy", "It is low in moisture", "It forms on glaciers"], a: 0, c: "soils", why: "<b>Moisture</b>." },
      { s: "Laterite soil is low in humus.", o: ["Heavy rain causes leaching and heat kills decomposers", "It forms in deserts", "It is new alluvium", "It is frozen"], a: 0, c: "soils", why: "<b>Leaching</b>." },
      { s: "Punjab's fields became salty.", o: ["Over-irrigation caused waterlogging and salinity", "Mining", "Wind erosion", "Shelter belts"], a: 0, c: "degrade", why: "<b>Over-irrigation</b>." }
    ]
  },
  anims: [
    { id: "a1", t: "Classifying resources", icon: "🌍", scenes: [
      { k: "title", h: "Resources", sub: "Accessible, feasible, acceptable", say: "A resource is anything in our environment that satisfies our needs, is technologically accessible, economically feasible and culturally acceptable." },
      { k: "hub", h: "Four bases of classification", center: "Resources", items: [{ t: "Origin", s: "Biotic, abiotic" }, { t: "Exhaustibility", s: "Renewable, non-renewable" }, { t: "Ownership", s: "Individual, community, national, international" }, { t: "Development", s: "Potential, developed, stock, reserves" }], say: "Resources are classified by origin, exhaustibility, ownership and status of development." } ] },
    { id: "a2", t: "Stock and reserves", icon: "🔋", scenes: [
      { k: "pyramid", h: "From all materials to usable reserves", items: [{ t: "Reserves", s: "Usable now, kept for the future" }, { t: "Stock", s: "Technology not yet available" }, { t: "All materials in the environment" }], say: "Of all the materials in the environment, stock is what could meet our needs but we lack the technology for. Reserves are the part of stock we can use with present technology but keep for the future." } ] },
    { id: "a3", t: "Resource planning", icon: "🗺️", scenes: [
      { k: "flow", h: "Three steps", items: [{ t: "Identify and inventory", s: "Survey, map, estimate" }, { t: "Planning structure", s: "Technology, skill, institutions" }, { t: "Match national plans" }], say: "Resource planning means identifying and listing resources, building a planning structure, and matching resource plans with national development plans." },
      { k: "quote", h: "There is enough for everybody's need<br>and not for anybody's greed.", icon: "🕊️", say: "Gandhiji reminded us that the earth has enough for everyone's needs, but not for anyone's greed." } ] },
    { id: "a4", t: "Soils of India", icon: "🟫", scenes: [
      { k: "bullets", h: "Six major soils", items: [{ i: "🌾", t: "Alluvial", s: "Northern plains; khadar and bangar" }, { i: "⚫", t: "Black (regur)", s: "Deccan Trap; cotton" }, { i: "🔴", t: "Red and yellow", s: "Iron; low-rain Deccan" }, { i: "🧱", t: "Laterite", s: "Leaching; tea, coffee, cashew" }, { i: "🏜️", t: "Arid", s: "Sandy, saline; Rajasthan" }, { i: "🌲", t: "Forest", s: "Hills and mountains" }], say: "India's main soils are alluvial, black, red and yellow, laterite, arid and forest soils, each shaped by rock, climate and relief." } ] },
    { id: "a5", t: "Saving the soil", icon: "🛡️", scenes: [
      { k: "compare", h: "Erosion and its cures", left: { h: "Causes", items: ["Deforestation", "Overgrazing", "Mining, construction", "Ploughing up and down slopes"] }, right: { h: "Remedies", items: ["Contour ploughing", "Terrace cultivation", "Strip cropping", "Shelter belts"] }, say: "Deforestation, overgrazing, mining and wrong ploughing cause soil erosion. Contour ploughing, terraces, strip cropping and shelter belts help conserve the soil." } ] }
  ]
});
