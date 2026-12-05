/* Revision Arena · Class XII Biology · Chapter 13 · Biodiversity and Conservation (rationalised syllabus). Original cases; every number recomputed. */
NFArena.register({
  id: "b12-ch13", cls: "XII", subject: "Biology", unit: "Chapter", num: "13",
  title: "Biodiversity and Conservation",
  tagline: "Levels and numbers of biodiversity, latitudinal gradients and the species–area relationship, why diversity matters, causes of loss (the Evil Quartet), and in situ and ex situ conservation.",
  notesLink: "../#b12-ch13",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Biology hard: about 4 pages. Levels, patterns, losses and conservation as tables, solved questions (incl. a 5-mark Evil Quartet question), MCQs and practice. Free to view, print and download as PDF.", url:"print/b12-ch13-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: species–area relationship, tropics, Evil Quartet, rivet popper, in-situ and ex-situ conservation, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/b12-ch13-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    levels: { n: "Levels of biodiversity", s: "what" },
    count: { n: "Global and Indian species counts", s: "what" },
    lat: { n: "Latitudinal gradient", s: "pattern" },
    sparea: { n: "Species–area relationship", s: "pattern" },
    role: { n: "Importance of species diversity", s: "pattern" },
    loss: { n: "Causes of biodiversity loss (Evil Quartet)", s: "loss" },
    extinct: { n: "Extinctions and co-extinctions", s: "loss" },
    insitu: { n: "Why conserve and in situ conservation", s: "save" },
    exsitu: { n: "Ex situ conservation and global efforts", s: "save" }
  },
  overview: {
    text: "<b>Biodiversity</b> exists at three levels: <b>genetic, species</b> and <b>ecological</b>. About <b>1.5 million</b> species have been described, though Robert May estimated about <b>7 million</b> exist. India has only <b>2.4%</b> of the world's land but about <b>8.1%</b> of its species. Diversity is highest near the <b>equator</b> and rises with area (<b>log S = log C + Z log A</b>). Rich communities are more stable (<b>rivet popper hypothesis</b>). The main causes of loss are the <b>Evil Quartet</b>. We conserve biodiversity <b>in situ</b> (hotspots, protected areas, sacred groves) and <b>ex situ</b> (zoos, seed banks, cryopreservation).",
    points: [
      "Insects are about 70% of all recorded animal species.",
      "Z is 0.1–0.2 for most regions; 0.6–1.2 for very large areas like continents.",
      "Evil Quartet: habitat loss, over-exploitation, alien species, co-extinctions.",
      "India has 3 of the 34 hotspots: Western Ghats–Sri Lanka, Indo-Burma, Himalaya."
    ],
    map: {
      center: "Biodiversity",
      branches: [
        { t: "What", c: ["Genetic", "Species", "Ecological", "1.5 m described"] },
        { t: "Patterns", c: ["Latitudinal gradient", "Species–area", "Rivet popper"] },
        { t: "Loss", c: ["Habitat loss", "Over-exploitation", "Alien species", "Co-extinction"] },
        { t: "Conserve", c: ["Hotspots", "Sacred groves", "Seed banks", "Rio 1992"] }
      ]
    }
  },
  sections: [
    {
      id: "what", title: "What biodiversity is", sub: "Levels and numbers", icon: "🌏", color: "#2F6BFF",
      quick: [
        "The term <b>biodiversity</b> was popularised by Edward Wilson. <b>Genetic diversity</b>: variation within a species — e.g. <i>Rauwolfia vomitoria</i> in the Himalaya differs in the strength of its drug <b>reserpine</b>; India has over 50,000 strains of rice and about 1000 varieties of mango.",
        "<b>Species diversity</b>: variety of species in an area — the Western Ghats have more amphibian species than the Eastern Ghats. <b>Ecological diversity</b>: variety of ecosystems — India's deserts, rainforests, mangroves, coral reefs, wetlands and alpine meadows give it far more than a country like Norway.",
        "IUCN (2004): slightly more than <b>1.5 million</b> species described. <b>Robert May</b> estimated global diversity at about <b>7 million</b> species.",
        "More than 70% of recorded species are animals; <b>insects</b> make up about 70% of animals (7 of every 10). Plants (including algae, fungi, bryophytes, gymnosperms, angiosperms) are no more than 22%. Fungi alone outnumber fishes, amphibians, reptiles and mammals combined.",
        "Estimates for prokaryotes are uncertain because many cannot be cultured in the lab; biochemical and molecular methods suggest millions of microbial species.",
        "<b>India</b>: 2.4% of world land, <b>8.1% of global species</b>; one of <b>12 mega-diversity</b> countries; nearly 45,000 plant species and about twice as many animal species are recorded."
      ],
      cards: [
        { t: "Worked: estimate", tag: "numerical", b: "<p>About 1.5 million described of about 7 million ⇒ only about <b>21%</b> of species are known.</p>" }
      ],
      exam: ["Explain the three levels of biodiversity with examples.", "Why is India called mega-diverse?"]
    },
    {
      id: "pattern", title: "Patterns and importance", sub: "Where and why diversity is high", icon: "📐", color: "#12B5A6",
      quick: [
        "<b>Latitudinal gradient</b>: diversity decreases from the <b>equator to the poles</b>. Colombia near the equator has about 1400 bird species, New York (41° N) about 105, Greenland (71° N) about 56; India has over 1200.",
        "The tropics are richer because they were <b>not glaciated</b> and stayed undisturbed for millions of years, are <b>less seasonal</b> and more constant, and receive <b>more solar energy</b>, so productivity is higher.",
        "<b>Species–area relationship</b> (Alexander von Humboldt): species richness rises with area, but only up to a point. Equation: <b>log S = log C + Z log A</b> (or S = CA<sup>Z</sup>), where S = species richness, A = area, Z = slope, C = Y-intercept.",
        "Z lies between <b>0.1 and 0.2</b> for most groups and regions; for very large areas such as whole continents the slope is much steeper, <b>0.6–1.2</b>.",
        "<b>Stability</b>: David Tilman's outdoor plots showed that plots with more species had less year-to-year variation in total biomass; richer communities are more productive and stable.",
        "<b>Rivet popper hypothesis</b> (Paul Ehrlich): an ecosystem is like an aeroplane, and species are its rivets. Losing a few may not matter at first, but losing key ones (rivets on the wings) can make the ecosystem collapse."
      ],
      cards: [
        { t: "Worked: species–area", tag: "numerical", b: "<p>S = CA<sup>Z</sup>, Z = 0.2. If area increases 32 times, S rises 32<sup>0.2</sup> = <b>2 times</b>.</p>" }
      ],
      exam: ["Give three reasons for high tropical diversity.", "Explain the rivet popper hypothesis."]
    },
    {
      id: "loss", title: "Loss of biodiversity", sub: "The Evil Quartet", icon: "⚠️", color: "#FF8A1F",
      quick: [
        "The IUCN Red List (2004) records <b>784 extinctions</b> in the last 500 years (338 vertebrates, 359 invertebrates, 87 plants). Recent examples: <b>dodo</b> (Mauritius), <b>quagga</b> (Africa), <b>thylacine</b> (Australia), <b>Steller's sea cow</b> (Russia), and three tiger subspecies (Bali, Javan, Caspian).",
        "Present extinction rates are estimated to be <b>100–1000 times</b> faster than before humans — a possible <b>sixth mass extinction</b>, caused largely by human activity.",
        "<b>1. Habitat loss and fragmentation</b>: the most important cause. Tropical rainforests once covered 14% of Earth's land; now they cover no more than 6%. Fragmentation hurts animals needing large territories and migratory species.",
        "<b>2. Over-exploitation</b>: overuse driven by greed, e.g. Steller's sea cow and the passenger pigeon; many marine fish are over-harvested.",
        "<b>3. Alien species invasions</b>: the <b>Nile perch</b> introduced into Lake Victoria led to the extinction of over 200 cichlid fish species. Invasive weeds such as <i>Parthenium</i> (carrot grass), <i>Lantana</i> and <b>water hyacinth</b> (<i>Eichhornia</i>) harm native species; the <b>African catfish</b> (<i>Clarias gariepinus</i>) threatens India's native catfishes.",
        "<b>4. Co-extinctions</b>: when one species dies out, species that depend on it also die out — e.g. parasites that live only on one host fish, or a plant and its specific pollinator."
      ],
      cards: [
        { t: "Quartet hook", tag: "hook", b: "<p><b>“HOAC”</b> — Habitat loss, Over-exploitation, Alien species, Co-extinctions.</p>" },
        { t: "Worked: Red List", tag: "numerical", b: "<p>338 + 359 + 87 = <b>784</b> recorded extinctions in 500 years.</p>" }
      ],
      exam: ["Explain the Evil Quartet with one example each.", "What is co-extinction?"]
    },
    {
      id: "save", title: "Conservation", sub: "Why and how we protect", icon: "🛡️", color: "#7B4DFF",
      quick: [
        "<b>Narrowly utilitarian</b>: direct economic benefits — food, firewood, fibre, construction material, industrial products and <b>medicines</b> (over 25% of drugs come from plants; about 25,000 plant species are used in traditional medicine). Searching nature for useful products is <b>bioprospecting</b>.",
        "<b>Broadly utilitarian</b>: ecosystem services — the <b>Amazon</b> forest is estimated to produce about <b>20% of the oxygen</b> in Earth's atmosphere; pollination, flood and erosion control, and aesthetic pleasure. <b>Ethical</b>: every species has intrinsic value and we have a moral duty to pass it on.",
        "<b>In situ conservation</b> (on site): <b>biodiversity hotspots</b> — regions with very high species richness and endemism. First 25, now <b>34</b> hotspots, together covering less than 2% of Earth's land. India has three: <b>Western Ghats and Sri Lanka, Indo-Burma, Himalaya</b>.",
        "<b>Protected areas</b>: biosphere reserves, national parks and wildlife sanctuaries. <b>Sacred groves</b> protected by communities: Khasi and Jaintia Hills (Meghalaya), Aravalli Hills (Rajasthan), Western Ghats (Karnataka, Maharashtra), and Sarguja, Chanda and Bastar areas (central India).",
        "<b>Ex situ conservation</b> (off site): threatened species kept in <b>zoos, botanical gardens</b> and wildlife safari parks; <b>cryopreservation</b> of gametes; in vitro fertilisation; tissue culture; and <b>seed banks</b> storing seeds of commercially important plants for long periods.",
        "Global efforts: the <b>Earth Summit</b> at Rio de Janeiro (<b>1992</b>) called on nations to conserve biodiversity and use it sustainably; at the <b>World Summit on Sustainable Development</b>, Johannesburg (<b>2002</b>), 190 countries pledged to reduce the rate of biodiversity loss by 2010."
      ],
      cards: [
        { t: "Situ hook", tag: "hook", b: "<p><b>In situ = in its home; ex situ = exit home.</b></p>" }
      ],
      exam: ["Distinguish in situ and ex situ conservation with examples.", "Name India's three biodiversity hotspots."]
    }
  ],
  flashcards: [
    { k: "Level", c: "levels", q: "Variation in reserpine in Rauwolfia shows?", a: "Genetic diversity." },
    { k: "Level", c: "levels", q: "Variety of ecosystems in a region?", a: "Ecological diversity." },
    { k: "Number", c: "count", q: "Species described so far (IUCN 2004)?", a: "Slightly more than 1.5 million." },
    { k: "Number", c: "count", q: "Robert May's global estimate?", a: "About 7 million species." },
    { k: "Number", c: "count", q: "India's share of land and of species?", a: "2.4% land; 8.1% species." },
    { k: "Pattern", c: "lat", q: "Where is biodiversity highest?", a: "Near the equator (tropics)." },
    { k: "Equation", c: "sparea", q: "Species–area equation?", a: "log S = log C + Z log A." },
    { k: "Value", c: "sparea", q: "Usual value of Z?", a: "0.1–0.2 (0.6–1.2 for continents)." },
    { k: "Scientist", c: "sparea", q: "Who described the species–area relationship?", a: "Alexander von Humboldt." },
    { k: "Hypothesis", c: "role", q: "Who proposed the rivet popper hypothesis?", a: "Paul Ehrlich." },
    { k: "Cause", c: "loss", q: "Most important cause of biodiversity loss?", a: "Habitat loss and fragmentation." },
    { k: "Alien", c: "loss", q: "Fish that wiped out cichlids in Lake Victoria?", a: "Nile perch." },
    { k: "Alien", c: "loss", q: "Alien fish threatening Indian catfishes?", a: "African catfish (Clarias gariepinus)." },
    { k: "Extinct", c: "extinct", q: "Extinct bird of Mauritius?", a: "Dodo." },
    { k: "Extinct", c: "extinct", q: "Recorded extinctions in 500 years (IUCN 2004)?", a: "784." },
    { k: "Value", c: "insitu", q: "Share of atmospheric oxygen from the Amazon?", a: "About 20%." },
    { k: "Hotspot", c: "insitu", q: "Number of biodiversity hotspots worldwide?", a: "34." },
    { k: "Ex situ", c: "exsitu", q: "Storage of gametes at very low temperature?", a: "Cryopreservation." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A medicinal plant survey",
      text: "<p>Botanists collect <i>Rauwolfia</i> plants from different Himalayan valleys and find that the amount of the drug reserpine varies from place to place.</p>",
      qs: [
        { q: "Which level of biodiversity does this show?", m: 1, type: "Levels", c: "levels", hint: "Within a species.", points: [{ p: "Genetic diversity", m: 1, k: ["genetic"] }], structure: ["One line."], model: "<p><b>Genetic diversity</b> — variation within one species.</p>" },
        { q: "Name the other two levels with an example each.", m: 2, type: "Levels", c: "levels", hint: "Species, ecological.", points: [{ p: "Species diversity: Western Ghats amphibians", m: 1, k: ["species", "western ghats"] }, { p: "Ecological diversity: India's many ecosystems", m: 1, k: ["ecological", "ecosystem"] }], structure: ["Two levels."], model: "<p><b>Species diversity</b>: the Western Ghats have more amphibian species than the Eastern Ghats. <b>Ecological diversity</b>: India's deserts, rainforests, mangroves, reefs and wetlands.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Birds across the globe",
      text: "<p>A birdwatching club compares species lists: a tropical country near the equator has about 1400 species, a city at 41° N about 105, and an Arctic land at 71° N about 56.</p>",
      qs: [
        { q: "Name the pattern.", m: 1, type: "Pattern", c: "lat", hint: "Latitude.", points: [{ p: "Latitudinal gradient: diversity falls from equator to poles", m: 1, k: ["latitudinal", "equator"] }], structure: ["One line."], model: "<p>The <b>latitudinal gradient</b>: diversity decreases from the equator towards the poles.</p>" },
        { q: "Give two reasons for it.", m: 2, type: "Reasons", c: "lat", hint: "Glaciation, sunlight.", points: [{ p: "Tropics undisturbed/not glaciated; less seasonal", m: 1, k: ["glaciat", "undisturbed", "seasonal"] }, { p: "More solar energy, higher productivity", m: 1, k: ["solar", "productiv"] }], structure: ["Two reasons."], model: "<p>(i) The tropics were <b>not glaciated</b> and remained undisturbed for millions of years, and are <b>less seasonal</b>. (ii) They get <b>more solar energy</b>, so productivity is higher.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Islands of different sizes",
      text: "<p>A study of islands finds that species richness follows S = CA<sup>Z</sup> with Z = 0.2.</p>",
      qs: [
        { q: "Write the logarithmic form and say what Z is.", m: 2, type: "Species–area", c: "sparea", hint: "Straight line.", points: [{ p: "log S = log C + Z log A", m: 1, k: ["log s", "log c"] }, { p: "Z = slope (regression coefficient)", m: 1, k: ["slope", "regression"] }], structure: ["Equation, Z."], model: "<p><b>log S = log C + Z log A</b>; Z is the <b>slope</b> of the line (regression coefficient).</p>" },
        { q: "If one island is 32 times larger than another, how many times more species should it have?", m: 2, type: "Numerical", c: "sparea", hint: "32^0.2.", points: [{ p: "32^0.2 = (2^5)^0.2", m: 1, k: ["32", "2^5"] }, { p: "= 2 times", m: 1, k: ["2"] }], structure: ["Working, answer."], model: "<p>Ratio = 32<sup>0.2</sup> = (2<sup>5</sup>)<sup>0.2</sup> = 2<sup>1</sup> = <b>2 times</b> as many species.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "A fish in a big lake",
      text: "<p>A large predatory fish is introduced into a big African lake to improve fishing. Within decades, over 200 native fish species disappear.</p>",
      qs: [
        { q: "Name the introduced fish and the cause of loss it represents.", m: 2, type: "Alien species", c: "loss", hint: "Lake Victoria.", points: [{ p: "Nile perch", m: 1, k: ["nile perch"] }, { p: "Alien species invasion", m: 1, k: ["alien", "invasion", "exotic"] }], structure: ["Fish, cause."], model: "<p>The <b>Nile perch</b> in Lake Victoria; an example of <b>alien species invasion</b>, which wiped out over 200 cichlid species.</p>" },
        { q: "Give one Indian example of an invasive species.", m: 2, type: "Example", c: "loss", hint: "Weed or fish.", points: [{ p: "Parthenium / Lantana / water hyacinth / African catfish", m: 1, k: ["parthenium", "lantana", "hyacinth", "catfish"] }, { p: "Harms native species", m: 1, k: ["native", "threat", "harm"] }], structure: ["Name, effect."], model: "<p><b>Water hyacinth</b> (or <i>Parthenium</i>, <i>Lantana</i>, African catfish) spreads rapidly and <b>harms native species</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Saving a forest and its seeds",
      text: "<p>A tribal community has protected a forest patch for generations for religious reasons. Meanwhile, a national institute stores seeds of rare local crop varieties at very low temperatures.</p>",
      qs: [
        { q: "Classify each effort and name the forest patch type.", m: 2, type: "Conservation", c: "insitu", hint: "In/ex situ.", points: [{ p: "Forest: in situ; sacred grove", m: 1, k: ["in situ", "sacred grove"] }, { p: "Seed storage: ex situ (seed bank)", m: 1, k: ["ex situ", "seed bank"] }], structure: ["Forest, seeds."], model: "<p>The forest is a <b>sacred grove</b> — <b>in situ</b> conservation. Storing seeds is <b>ex situ</b> conservation in a <b>seed bank</b>.</p>" },
        { q: "Give two reasons to conserve such biodiversity.", m: 2, type: "Reasons", c: "insitu", hint: "Utilitarian, ethical.", points: [{ p: "Narrowly utilitarian: food, medicine, products", m: 1, k: ["food", "medicine", "utilitarian"] }, { p: "Broadly utilitarian (oxygen, pollination) or ethical", m: 1, k: ["oxygen", "pollination", "ethical"] }], structure: ["Two reasons."], model: "<p><b>Narrowly utilitarian</b>: these varieties give food, medicines and genes for crop improvement. <b>Broadly utilitarian / ethical</b>: forests provide ecosystem services such as oxygen and pollination, and every species has intrinsic value.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "count", q: "India's share of global species diversity is about:", o: ["8.1%", "2.4%", "22%", "70%"], a: 0, hint: "Not land.", why: "<b>8.1%</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "loss", q: "The most important cause of biodiversity loss is:", o: ["Habitat loss and fragmentation", "Co-extinction", "Over-exploitation", "Alien species"], a: 0, hint: "Rainforests.", why: "<b>Habitat loss</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "exsitu", q: "Which is an ex situ method?", o: ["Seed bank", "National park", "Sacred grove", "Biosphere reserve"], a: 0, hint: "Off site.", why: "<b>Seed bank</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "role", q: "The rivet popper hypothesis was proposed by:", o: ["Paul Ehrlich", "Robert May", "David Tilman", "Edward Wilson"], a: 0, hint: "Aeroplane.", why: "<b>Paul Ehrlich</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "sparea", q: "For very large areas such as continents, Z lies in the range:", o: ["0.6–1.2", "0.1–0.2", "0.01–0.02", "2–3"], a: 0, hint: "Steeper.", why: "<b>0.6–1.2</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "extinct", q: "The thylacine became extinct in:", o: ["Australia", "Mauritius", "Africa", "Russia"], a: 0, hint: "Tasmanian wolf.", why: "<b>Australia</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "sparea", q: "With S = CA^Z and Z = 0.1, increasing area 1024 times multiplies species by:", o: ["2", "10", "4", "102.4"], a: 0, hint: "1024 = 2¹⁰.", why: "(2¹⁰)^0.1 = <b>2</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "insitu", q: "Which is NOT one of India's biodiversity hotspots?", o: ["Eastern Ghats", "Western Ghats and Sri Lanka", "Indo-Burma", "Himalaya"], a: 0, hint: "Three only.", why: "<b>Eastern Ghats</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "lat", q: "Tropical regions have greater species diversity than temperate regions.", r: "Tropical regions receive more solar energy and are less seasonal.", a: 0, hint: "Reasons.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "extinct", q: "Extinction of a host fish can cause extinction of its parasites.", r: "Parasites that depend only on one host die with it (co-extinction).", a: 0, hint: "Dependence.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "count", q: "Plants form the majority of recorded species.", r: "Insects make up about 70% of recorded animal species.", a: 3, hint: "Animals dominate.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "exsitu", q: "Cryopreservation is an ex situ method.", a: true, hint: "Low temperature.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "lat", q: "Biodiversity increases from the equator to the poles.", a: false, hint: "Reverse.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "insitu", q: "Biodiversity hotspots cover less than 2% of Earth's land area.", a: true, hint: "Small but rich.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "extinct", q: "Match the extinct species with its region.", pairs: [["Dodo", "Mauritius"], ["Quagga", "Africa"], ["Thylacine", "Australia"], ["Steller's sea cow", "Russia"]], hint: "Regions.", why: "Standard pairs." },
    { id: "q16", t: "match", d: "M", m: 4, c: "loss", q: "Match the invasive species with what it is.", pairs: [["Nile perch", "Introduced fish in Lake Victoria"], ["Parthenium", "Carrot grass weed"], ["Eichhornia", "Water hyacinth"], ["Clarias gariepinus", "African catfish"]], hint: "Aliens.", why: "Standard pairs." },
    { id: "q17", t: "match", d: "M", m: 4, c: "insitu", q: "Match the sacred grove region with its state.", pairs: [["Khasi and Jaintia Hills", "Meghalaya"], ["Aravalli Hills", "Rajasthan"], ["Western Ghats groves", "Karnataka and Maharashtra"], ["Sarguja, Chanda, Bastar", "Central India"]], hint: "Groves.", why: "Standard pairs." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "count", q: "India is one of the ______ mega-diversity countries of the world.", acc: ["12", "twelve"], hint: "A dozen.", why: "<b>12</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "insitu", q: "There are ______ biodiversity hotspots in the world.", acc: ["34", "thirty-four", "thirty four"], hint: "25 + 9.", why: "<b>34</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "exsitu", q: "The Earth Summit on biodiversity was held at Rio de Janeiro in ______.", acc: ["1992"], hint: "Early 90s.", why: "<b>1992</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "extinct", q: "IUCN (2004) lists 338 vertebrate, 359 invertebrate and 87 plant extinctions: a total of ______.", acc: ["784"], hint: "Add.", why: "<b>784</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "levels", q: "Who popularised the term biodiversity?", acc: ["edward wilson", "e. o. wilson", "wilson"], hint: "Sociobiologist.", why: "<b>Edward Wilson</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "insitu", q: "What is the search for useful products from nature called?", acc: ["bioprospecting"], hint: "Prospecting.", why: "<b>Bioprospecting</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "role", q: "Explain the rivet popper hypothesis and Tilman's findings on stability.", hint: "Aeroplane.", why: "", points: [{ p: "Ecosystem = aeroplane; species = rivets", m: 1, k: ["aeroplane", "rivet"] }, { p: "Loss of key species (wing rivets) can cause collapse", m: 1, k: ["key", "wing", "collapse"] }, { p: "Tilman: more species ⇒ less year-to-year biomass variation, more productive", m: 1, k: ["tilman", "variation", "stable"] }], model: "<p>Paul Ehrlich compared an <b>ecosystem to an aeroplane</b> and its <b>species to rivets</b>. Removing a few rivets may not matter, but continued loss weakens the plane; losing <b>key rivets</b> (like those on the wings) can cause it to crash — the ecosystem collapses.</p><p><b>David Tilman</b> found that plots with <b>more species</b> showed <b>less year-to-year variation</b> in total biomass and were more productive, so diversity gives stability.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "insitu", q: "Give the narrowly utilitarian, broadly utilitarian and ethical arguments for conserving biodiversity.", hint: "Three reasons.", why: "", points: [{ p: "Narrow: food, fibre, medicines (bioprospecting)", m: 1, k: ["food", "medicine", "narrow"] }, { p: "Broad: ecosystem services, Amazon ~20% oxygen, pollination", m: 1, k: ["oxygen", "20", "pollination"] }, { p: "Ethical: every species has intrinsic value", m: 1, k: ["ethical", "intrinsic"] }], model: "<p>(i) <b>Narrowly utilitarian</b>: nature gives direct economic benefits — food, firewood, fibre, construction material, industrial products and medicines; bioprospecting seeks new useful products.</p><p>(ii) <b>Broadly utilitarian</b>: ecosystem services such as oxygen (the Amazon produces about <b>20%</b> of atmospheric oxygen), pollination and aesthetic value. (iii) <b>Ethical</b>: every species has <b>intrinsic value</b>, and we have a moral duty to preserve it for future generations.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "loss", q: "Describe the four causes of biodiversity loss with an example each.", hint: "Evil Quartet.", why: "", points: [{ p: "Habitat loss/fragmentation: rainforests 14% → 6%", m: 1, k: ["habitat", "rainforest", "fragment"] }, { p: "Over-exploitation: Steller's sea cow, passenger pigeon", m: 1, k: ["over-exploitation", "steller", "pigeon"] }, { p: "Alien species: Nile perch, Parthenium", m: 1, k: ["alien", "nile perch", "parthenium"] }, { p: "Co-extinction: host and its parasite", m: 1, k: ["co-extinction", "parasite", "host"] }], model: "<p>(i) <b>Habitat loss and fragmentation</b>: rainforests have shrunk from 14% to no more than 6% of Earth's land. (ii) <b>Over-exploitation</b>: overhunting drove Steller's sea cow and the passenger pigeon to extinction.</p><p>(iii) <b>Alien species invasions</b>: the Nile perch caused the loss of over 200 cichlids in Lake Victoria; <i>Parthenium</i> and water hyacinth harm natives in India. (iv) <b>Co-extinctions</b>: when a host species dies out, parasites that depend only on it also become extinct.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "sparea", q: "Explain the species–area relationship with its equation. Using S = CA^Z with Z = 0.2, compare species in two areas where one is 243 times the other.", hint: "243 = 3⁵.", why: "", points: [{ p: "Richness rises with area, up to a limit (Humboldt)", m: 1, k: ["area", "humboldt"] }, { p: "log S = log C + Z log A; Z = slope", m: 1, k: ["log s", "slope"] }, { p: "Z 0.1–0.2; 0.6–1.2 for continents", m: 1, k: ["0.1", "0.6"] }, { p: "243^0.2 = 3 times", m: 1, k: ["3"] }], model: "<p>Alexander von <b>Humboldt</b> observed that species richness increases with the explored <b>area</b>, but only up to a limit. On a log–log plot this is a straight line: <b>log S = log C + Z log A</b>, where Z is the <b>slope</b>. Z is usually <b>0.1–0.2</b>, but <b>0.6–1.2</b> for very large areas such as continents.</p><p>Ratio = 243<sup>0.2</sup> = (3<sup>5</sup>)<sup>0.2</sup> = <b>3</b>, so the larger area should have about <b>3 times</b> as many species.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "exsitu", q: "(a) Distinguish in situ from ex situ conservation. (b) Describe hotspots, protected areas and sacred groves. (c) Name three ex situ methods and two global efforts.", hint: "On site / off site.", why: "", points: [{ p: "(a) In situ: in natural habitat; ex situ: outside it", m: 1, k: ["natural habitat", "outside"] }, { p: "(b) Hotspots: high richness + endemism; 34; India 3", m: 1, k: ["endemism", "34"] }, { p: "(b) Protected areas: biosphere reserves, national parks, sanctuaries", m: 1, k: ["national park", "sanctuar", "biosphere"] }, { p: "(b) Sacred groves: community-protected (Khasi, Aravalli)", m: 1, k: ["sacred grove", "khasi", "aravalli"] }, { p: "(c) Zoos/botanical gardens, seed banks, cryopreservation", m: 1, k: ["zoo", "seed bank", "cryopreserv"] }, { p: "(c) Rio 1992; Johannesburg 2002", m: 1, k: ["1992", "2002"] }], model: "<p>(a) <b>In situ</b> conservation protects species <b>in their natural habitat</b>, conserving the whole ecosystem; <b>ex situ</b> conservation keeps threatened species <b>outside</b> their habitat in special settings.</p><p>(b) <b>Biodiversity hotspots</b> are regions with very high species richness and <b>endemism</b>; there are <b>34</b>, three in India (Western Ghats–Sri Lanka, Indo-Burma, Himalaya). <b>Protected areas</b> include biosphere reserves, national parks and wildlife sanctuaries. <b>Sacred groves</b> are forest patches protected by communities for religious reasons, e.g. Khasi and Jaintia Hills (Meghalaya) and the Aravalli Hills (Rajasthan).</p><p>(c) Ex situ: <b>zoos and botanical gardens</b>, <b>seed banks</b>, and <b>cryopreservation</b> of gametes (also in vitro fertilisation and tissue culture). Global efforts: the <b>Earth Summit, Rio de Janeiro (1992)</b> and the <b>World Summit on Sustainable Development, Johannesburg (2002)</b>.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "loss", q: "A new highway splits a tiger reserve into two small patches. The main threat to tigers is:", o: ["Habitat fragmentation", "Co-extinction", "Alien invasion", "Cryopreservation"], a: 0, hint: "Large territory.", why: "<b>Fragmentation</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "role", q: "A farmer finds that a field with many grass species gives a steadier yield every year than a single-crop field. This supports:", o: ["Diversity increases ecosystem stability", "Species–area rule fails", "Co-extinction", "Latitudinal gradient"], a: 0, hint: "Tilman.", why: "<b>Stability</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "count", passage: "A textbook says about 1.5 million species are described, but the true number may be about 7 million.", q: "The 7 million estimate was given by:", o: ["Robert May", "Paul Ehrlich", "Humboldt", "Tilman"], a: 0, hint: "Ecologist.", why: "<b>Robert May</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "count", passage: "Same textbook: insects form about 70% of recorded animals.", q: "Out of every 10 recorded animal species, insects number about:", o: ["7", "3", "5", "9"], a: 0, hint: "70%.", why: "<b>7</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "count", passage: "If 1.5 million of an estimated 7 million species are described,", q: "the percentage still undescribed is about:", o: ["79%", "21%", "50%", "93%"], a: 0, hint: "1 − 1.5/7.", why: "5.5/7 ≈ <b>79%</b>." }
  ],
  find: {
    mcq: [
      { s: "Different reserpine levels in one plant species.", o: ["Genetic diversity", "Species diversity", "Ecological diversity", "Co-extinction"], a: 0, c: "levels", d: "E", why: "<b>Genetic</b>." },
      { s: "Many ecosystems in one country.", o: ["Ecological diversity", "Genetic diversity", "Species–area", "Rivet popper"], a: 0, c: "levels", d: "M", why: "<b>Ecological</b>." },
      { s: "2.4% land, 8.1% species.", o: ["India's biodiversity share", "Hotspot coverage", "Amazon oxygen", "Z value"], a: 0, c: "count", d: "E", why: "<b>India</b>." },
      { s: "Seven of every ten animals.", o: ["Insects dominate species counts", "Fungi", "Mammals", "Fishes"], a: 0, c: "count", d: "M", why: "<b>Insects</b>." },
      { s: "Bird species fall from equator to Arctic.", o: ["Latitudinal gradient", "Species–area", "Co-extinction", "Ex situ"], a: 0, c: "lat", d: "E", why: "<b>Latitudinal</b>." },
      { s: "Tropics never glaciated and less seasonal.", o: ["Reasons for tropical richness", "Causes of loss", "Ex situ methods", "Hotspot criteria"], a: 0, c: "lat", d: "M", why: "<b>Tropical richness</b>." },
      { s: "log S = log C + Z log A.", o: ["Species–area relationship", "Hardy–Weinberg", "10% law", "Logistic growth"], a: 0, c: "sparea", d: "C", why: "<b>Species–area</b>." },
      { s: "Plane loses rivets until it crashes.", o: ["Rivet popper hypothesis", "Gause's principle", "Evil Quartet", "Species–area"], a: 0, c: "role", d: "M", why: "<b>Rivet popper</b>." },
      { s: "Rainforest cut into small patches.", o: ["Habitat loss and fragmentation", "Over-exploitation", "Alien species", "Seed bank"], a: 0, c: "loss", d: "E", why: "<b>Habitat loss</b>." },
      { s: "Introduced fish wipes out cichlids.", o: ["Alien species invasion", "Co-extinction", "Over-exploitation", "Sacred grove"], a: 0, c: "loss", d: "M", why: "<b>Alien species</b>." },
      { s: "Sea cow hunted to the last one.", o: ["Over-exploitation", "Alien invasion", "Fragmentation", "Cryopreservation"], a: 0, c: "loss", d: "C", why: "<b>Over-exploitation</b>." },
      { s: "Parasite dies with its only host.", o: ["Co-extinction", "Over-exploitation", "Ex situ conservation", "Latitudinal gradient"], a: 0, c: "extinct", d: "M", why: "<b>Co-extinction</b>." },
      { s: "Dodo, quagga, thylacine.", o: ["Recent extinctions", "Hotspots", "Invasive species", "Sacred groves"], a: 0, c: "extinct", d: "E", why: "<b>Extinctions</b>." },
      { s: "Rich in species and endemics, under 2% of land.", o: ["Biodiversity hotspots (in situ)", "Seed banks", "Zoos", "Botanical gardens"], a: 0, c: "insitu", d: "M", why: "<b>Hotspots</b>." },
      { s: "Gametes kept frozen for future use.", o: ["Cryopreservation (ex situ)", "Sacred grove", "National park", "Biosphere reserve"], a: 0, c: "exsitu", d: "C", why: "<b>Cryopreservation</b>." },
      { s: "Rio 1992 pledge.", o: ["Global conservation effort", "Species–area", "Alien species", "Genetic diversity"], a: 0, c: "exsitu", d: "E", why: "<b>Earth Summit</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Rauwolfia reserpine.", "Levels of biodiversity", "levels"], ["Equator to poles.", "Latitudinal gradient", "lat"], ["Z = 0.1–0.2.", "Species–area relationship", "sparea"], ["Nile perch.", "Causes of biodiversity loss (Evil Quartet)", "loss"], ["Sacred groves.", "Why conserve and in situ conservation", "insitu"], ["Seed bank.", "Ex situ conservation and global efforts", "exsitu"]] }
    ],
    wrong: [
      { stmts: ["About 1.5 million species are described.", "Insects are about 70% of animals.", "India has 8.1% of world land.", "India is mega-diverse."], a: 2, c: "count", why: "India has <b>2.4%</b> of land (8.1% of species)." },
      { stmts: ["Habitat loss is the main cause.", "Nile perch is an alien species.", "Co-extinction involves dependent species.", "Over-exploitation saved the passenger pigeon."], a: 3, c: "loss", why: "Over-exploitation <b>wiped out</b> the passenger pigeon." },
      { stmts: ["Zoos are ex situ.", "Sacred groves are in situ.", "Seed banks are in situ.", "Cryopreservation is ex situ."], a: 2, c: "exsitu", why: "Seed banks are <b>ex situ</b>." }
    ],
    para: [
      { target: "Causes of biodiversity loss (Evil Quartet)", c: "loss", sents: ["A lake once had hundreds of colourful fish species.", "After a big predator fish was introduced, most of them vanished.", "Boats were painted blue.", "Tourists bought fish curry."], a: 1, why: "<b>Alien species</b>." },
      { target: "Why conserve and in situ conservation", c: "insitu", sents: ["Villagers never cut trees in one forest patch.", "They protect it as a sacred grove, keeping many rare plants and animals safe.", "A festival is held there.", "The road is narrow."], a: 1, why: "<b>Sacred grove</b>." },
      { target: "Species–area relationship", c: "sparea", sents: ["Students surveyed plants on islands of different sizes.", "Bigger islands had more species, rising in a straight line on a log–log graph.", "The boat ride was rough.", "They ate sandwiches."], a: 1, why: "<b>Species–area</b>." }
    ],
    explain: [
      { s: "Tropical forests are richer than tundra.", o: ["More solar energy and stable climate", "Fewer predators", "Less rainfall", "More glaciation"], a: 0, c: "lat", why: "<b>Energy, stability</b>." },
      { s: "Losing a pollinator can kill off a plant.", o: ["Co-extinction of dependent species", "Species–area effect", "Over-exploitation", "Ex situ protection"], a: 0, c: "extinct", why: "<b>Co-extinction</b>." },
      { s: "Hotspots get priority for protection.", o: ["High richness and endemism in small area", "They are deserts", "No species live there", "They are oceans"], a: 0, c: "insitu", why: "<b>Richness + endemism</b>." },
      { s: "Seed banks help future farming.", o: ["They store genetic diversity of crops", "They grow forests", "They stop invasions", "They raise Z"], a: 0, c: "exsitu", why: "<b>Store genes</b>." }
    ]
  }
});
