/* Printable packs · Class XII Biology · Ch 13 Biodiversity and its Conservation. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "13", subject: "Biology", title: "Biodiversity and its Conservation",
...PR.theory,
passMeta: "Free printable CBSE Class XII Biology Chapter 13 Biodiversity and its Conservation pack for weak students: levels of biodiversity, species–area relationship, latitudinal gradient, the Evil Quartet, in-situ and ex-situ conservation, hotspots and sacred groves.",
topMeta: "Free printable CBSE Class XII Biology Biodiversity pack for full marks: species–area equation and slope Z, rivet popper hypothesis, Evil Quartet with examples, why the tropics are rich, conservation methods, traps and HOTS questions with answer key.",
passCard: "For students who find Biology hard: about 4 pages. Levels, patterns, losses and conservation as tables, solved questions (incl. a 5-mark Evil Quartet question), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: species–area relationship, tropics, Evil Quartet, rivet popper, in-situ and ex-situ conservation, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.bioPass,
  pages: 4,
  lead: "This chapter carries about <b>4 marks</b>. Learn the <b>species–area equation</b>, why the <b>tropics</b> are rich, the <b>Evil Quartet</b> and <b>in-situ vs ex-situ</b> conservation.",
  topics: [
    { h: "Levels and numbers", html: T(["Item", "Fact"], [
        ["Genetic diversity", "Rauwolfia vomitoria (reserpine); 50 000 rice, 1000 mango varieties in India"],
        ["Species diversity", "Western Ghats have more amphibians than Eastern Ghats"],
        ["Ecological diversity", "India's deserts, rainforests, mangroves, reefs, wetlands"],
        ["India", "2.4% of world land, about 8.1% of species diversity; 12 megadiversity countries"]
      ]) },
    { h: "Patterns", html: T(["Pattern", "Fact"], [
        ["Latitudinal gradient", "Diversity decreases from the equator to the poles"],
        ["Species–area (Humboldt)", "log S = log C + Z log A"],
        ["Z (slope)", "0.1–0.2 normally; 0.6–1.2 for very large areas (continents)"],
        ["Rivet popper (Ehrlich)", "Losing species, like rivets, weakens the ecosystem"]
      ]) },
    { h: "Evil Quartet (causes of loss)", html: T(["Cause", "Example"], [
        ["Habitat loss and fragmentation", "Tropical rainforests cut from 14% to 6% of land"],
        ["Over-exploitation", "Steller's sea cow, passenger pigeon"],
        ["Alien species invasions", "Nile perch in Lake Victoria; Parthenium, Lantana, water hyacinth; African catfish"],
        ["Co-extinctions", "Host fish and its parasites; plant–pollinator"]
      ]) },
    { h: "Conservation", html: T(["Type", "Examples"], [
        ["In situ (on site)", "Biosphere reserves, national parks, sanctuaries, hotspots, sacred groves"],
        ["Ex situ (off site)", "Zoos, botanical gardens, seed banks, cryopreservation (−196 °C)"],
        ["Hotspots", "34 worldwide; India has Western Ghats–Sri Lanka, Indo-Burma, Himalaya"],
        ["Sacred groves", "Khasi and Jaintia Hills (Meghalaya), Aravalli (Rajasthan), Western Ghats"]
      ]) }
  ],
  facts: [
    "Amazon rainforest: the 'lungs of the planet' with huge diversity.",
    "Nile perch caused the extinction of over <b>200 cichlid fish</b> species.",
    "Hotspots cover less than <b>2%</b> of Earth's land but hold very high diversity.",
    "Earth Summit, Rio de Janeiro: <b>1992</b>; World Summit, Johannesburg: <b>2002</b>.",
    "Recent extinctions: dodo (Mauritius), quagga (Africa), thylacine (Australia), Steller's sea cow (Russia)."
  ],
  solved: [
    { t: "Solved 1 · Z value", m: 1, c: "Species–area relationship.",
      q: "What is the usual range of Z for small regions?",
      a: ["<b>0.1 to 0.2</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Rivet popper", m: 2, c: "Paul Ehrlich's analogy.",
      q: "Explain it.",
      a: ["An aeroplane (ecosystem) is held by rivets (species); removing a few may be safe, but losing <b>more or key rivets</b> makes it unsafe. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Tropics", m: 3, c: "Latitudinal gradient.",
      q: "Give three reasons why the tropics are richer in species.",
      a: ["Tropics remained <b>undisturbed for millions of years</b> (more time for speciation). <span class=\"mk\">(1)</span>", "Climate is <b>less seasonal</b> and more constant; niches specialise. <span class=\"mk\">(1)</span>", "<b>More solar energy</b>, so higher productivity. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Evil Quartet (5 marks)", m: 5, c: "Biodiversity loss.",
      q: "Explain the four causes of biodiversity loss with one example each.",
      a: ["<b>Habitat loss and fragmentation</b>: rainforests cut for farming. <span class=\"mk\">(1¼)</span>",
        "<b>Over-exploitation</b>: Steller's sea cow, passenger pigeon. <span class=\"mk\">(1¼)</span>",
        "<b>Alien species invasions</b>: Nile perch in Lake Victoria. <span class=\"mk\">(1¼)</span>",
        "<b>Co-extinctions</b>: a host fish and its parasites. <span class=\"mk\">(1¼)</span>"] }
  ],
  mcq: [
    "Sacred groves in Meghalaya: (a) Khasi and Jaintia Hills (b) Aravalli (c) Bastar (d) Sarguja",
    "Cryopreservation temperature: (a) −20 °C (b) −196 °C (c) 0 °C (d) −80 °C",
    "Nile perch is an example of: (a) co-extinction (b) alien species invasion (c) over-exploitation (d) habitat loss",
    "Number of biodiversity hotspots in the world: (a) 25 (b) 34 (c) 12 (d) 3"
  ],
  practice: [
    { t: "P1 · Megadiverse", m: 1, c: "How many megadiversity countries are there?", n: 1 },
    { t: "P2 · Genetic diversity", m: 2, c: "Explain genetic diversity with an example from India.", n: 2 },
    { t: "P3 · Co-extinction", m: 2, c: "What is co-extinction? Give one example.", n: 2 },
    { t: "P4 · Ex situ", m: 1, c: "Name two methods of ex-situ conservation.", n: 1 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Write the species–area relationship with a labelled graph and explain Z. Distinguish in-situ and ex-situ conservation with examples.", n: 9 }
  ],
  key: [
    "<b>P1</b> <b>12</b>.",
    "<b>P2</b> Variation in genes within a species, e.g. Rauwolfia vomitoria reserpine levels; 50 000 rice varieties.",
    "<b>P3</b> Extinction of a species leads to that of an obligately associated one, e.g. host fish and its parasites.",
    "<b>P4</b> Zoos, botanical gardens, seed banks, cryopreservation (any two).",
    "<b>P5</b> log S = log C + Z log A; straight line on log-log scale; Z = 0.1–0.2. In situ: national parks, hotspots; ex situ: zoos, seed banks.",
    "<b>MCQs</b> 1 (a) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.bioTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 4 marks: species–area relationship, Evil Quartet, tropics and conservation.",
  weights: [
    ["Evil Quartet", "★★★", "No example for each cause"],
    ["Species–area relationship", "★★★", "Wrong form of the equation"],
    ["In situ vs ex situ", "★★★", "Putting sacred groves under ex situ"],
    ["Latitudinal gradient", "★★", "Only one reason"],
    ["Rivet popper, hotspots", "★★", "Wrong numbers"]
  ],
  defs: [
    "<b>Biodiversity:</b> the variety of life at genetic, species and ecosystem levels.",
    "<b>Endemism:</b> species found only in one region.",
    "<b>Hotspot:</b> a region with very high species richness and endemism, under threat.",
    "<b>In-situ conservation:</b> protecting species in their natural habitat.",
    "<b>Ex-situ conservation:</b> protecting species outside their natural habitat."
  ],
  traps: [
    ["Diversity increases towards the poles.", "<b>False.</b> Decreases."],
    ["Z is 0.1–0.2 for small areas.", "<b>True.</b>"],
    ["Sacred groves are ex-situ conservation.", "<b>False.</b> In situ."],
    ["Steller's sea cow was lost to over-exploitation.", "<b>True.</b>"],
    ["India has about 8.1% of global species diversity.", "<b>True.</b>"],
    ["Seed banks are in-situ conservation.", "<b>False.</b>"],
    ["Hotspots cover about 20% of Earth's land.", "<b>False.</b> Less than 2%."],
    ["Lantana is an alien invasive weed.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Why conserve biodiversity", html: '<p><b>Narrowly utilitarian:</b> food, medicines, timber (bioprospecting). <b>Broadly utilitarian:</b> ecosystem services like oxygen, pollination, flood control. <b>Ethical:</b> every species has intrinsic value and we must pass it on.</p>' }
  ],
  bad: "Biodiversity is lost mainly because animals die naturally.",
  good: "Most current losses are <b>human-caused</b>: the Evil Quartet of habitat loss, over-exploitation, alien species invasions and co-extinctions; the current extinction rate is 100–1000 times faster than pre-human times.",
  keywords: "genetic diversity · species diversity · ecological diversity · megadiversity · latitudinal gradient · species–area relationship · Z · rivet popper · Evil Quartet · habitat fragmentation · over-exploitation · alien species · Nile perch · co-extinction · in situ · ex situ · hotspots · sacred groves · cryopreservation · biosphere reserve.",
  hots: [
    { t: "H1 · Lake Victoria", m: 2, c: "Nile perch was introduced into Lake Victoria.",
      q: "What happened and why?",
      a: ["Over 200 <b>cichlid</b> species died out; the perch was a predator with <b>no natural enemies</b> there. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Pollinator", m: 2, c: "A plant has one specific pollinator insect, which goes extinct.",
      q: "What may happen to the plant?",
      a: ["It may also die out: <b>co-extinction</b>, since it cannot reproduce. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Large Z", m: 1, c: "Z is calculated over whole continents.",
      q: "What range is expected?",
      a: ["<b>0.6 to 1.2</b> (steeper). <span class=\"mk\">(1)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Explain the latitudinal gradient with three reasons. Describe hotspots and sacred groves as in-situ conservation, naming two Indian examples of each.", n: 9 },
    { t: "T2 · Utilitarian", m: 1, c: "Give one narrowly utilitarian reason for conserving biodiversity.", n: 1 },
    { t: "T3 · MCQ", m: 1, c: "The equation log S = log C + Z log A was given by: (a) Humboldt (b) Ehrlich (c) Darwin (d) Myers" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Tropical regions have high species diversity. R: They have remained undisturbed for millions of years. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Extinct", m: 1, c: "Name one animal driven to extinction by over-exploitation.", n: 1 }
  ],
  key: [
    "<b>T1</b> Undisturbed, constant climate, more solar energy; hotspots: Western Ghats, Indo-Burma, Himalaya; groves: Khasi–Jaintia, Aravalli.",
    "<b>T2</b> Products like food, medicine (e.g. 25% of drugs from plants), timber.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> <b>Steller's sea cow</b> (or passenger pigeon)."
  ]
}
});
