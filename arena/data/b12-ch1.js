/* Revision Arena · Class XII Biology · Chapter 1 · Sexual Reproduction in Flowering Plants (rationalised syllabus). Original cases and wording. */
NFArena.register({
  id: "b12-ch1", cls: "XII", subject: "Biology", unit: "Chapter", num: "1",
  title: "Sexual Reproduction in Flowering Plants",
  tagline: "Stamen and pistil, formation of pollen and embryo sac, pollination and outbreeding devices, double fertilisation, endosperm, embryo, seed and fruit, apomixis and polyembryony.",
  notesLink: "../#b12-ch1",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Biology hard: about 4 pages. Anther, pollen, embryo sac, pollination and double fertilisation as tables, solved questions (incl. a 5-mark diagram question), MCQs and practice. Free to view, print and download as PDF.", url:"print/b12-ch1-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: labelled diagrams, ploidy questions, double fertilisation, outbreeding devices, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/b12-ch1-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    stamen: { n: "Stamen, microsporogenesis and pollen", s: "male" },
    pistil: { n: "Pistil, ovule and megasporogenesis", s: "female" },
    sac: { n: "Embryo sac (female gametophyte)", s: "female" },
    pollin: { n: "Types and agents of pollination", s: "pollination" },
    outbreed: { n: "Outbreeding devices and pollen–pistil interaction", s: "pollination" },
    fert: { n: "Double fertilisation", s: "post" },
    endo: { n: "Endosperm and embryo development", s: "post" },
    seed: { n: "Seed and fruit", s: "post" },
    apo: { n: "Apomixis and polyembryony", s: "post" }
  },
  overview: {
    text: "The flower is the site of sexual reproduction. In the <b>anther</b>, meiosis of microspore mother cells gives pollen grains (male gametophytes). In the <b>ovule</b>, meiosis of the megaspore mother cell gives four megaspores, one of which forms the 7-celled, 8-nucleate <b>embryo sac</b>. <b>Pollination</b> carries pollen to the stigma; the pollen tube delivers two male gametes, giving <b>double fertilisation</b>: one fuses with the egg (zygote, 2n) and the other with the two polar nuclei (primary endosperm nucleus, 3n). The ovule becomes the <b>seed</b> and the ovary the <b>fruit</b>.",
    points: [
      "Microsporangium wall: epidermis, endothecium, middle layers, tapetum (nourishes pollen).",
      "Pollen wall: tough exine (sporopollenin) with germ pores, thin intine.",
      "Embryo sac: 3 antipodals, 2 synergids + egg (egg apparatus), central cell with 2 polar nuclei.",
      "Syngamy + triple fusion = double fertilisation, unique to flowering plants."
    ],
    map: {
      center: "Flowering plant reproduction",
      branches: [
        { t: "Male", c: ["Anther wall", "Microsporogenesis", "Pollen grain"] },
        { t: "Female", c: ["Ovule parts", "Megasporogenesis", "Embryo sac"] },
        { t: "Pollination", c: ["Auto, geito, xeno", "Wind, water, insects", "Outbreeding devices"] },
        { t: "After fertilisation", c: ["Double fertilisation", "Endosperm 3n", "Seed, fruit", "Apomixis"] }
      ]
    }
  },
  sections: [
    {
      id: "male", title: "Stamen and pollen", sub: "The male side", icon: "🌼", color: "#2F6BFF",
      quick: [
        "A stamen has a filament and a <b>bilobed, dithecous anther</b> with four microsporangia (pollen sacs).",
        "Microsporangium wall: epidermis, <b>endothecium</b>, middle layers and <b>tapetum</b>, whose cells nourish developing pollen.",
        "<b>Microsporogenesis</b>: each microspore mother cell (2n) divides by meiosis into a <b>tetrad</b> of four microspores (n), which mature into pollen grains.",
        "Pollen wall: outer <b>exine</b> of sporopollenin (very resistant), with <b>germ pores</b>; inner <b>intine</b> of cellulose and pectin.",
        "A mature pollen grain has a large <b>vegetative cell</b> and a small <b>generative cell</b>, which divides into two male gametes (shed at 2- or 3-celled stage).",
        "Pollen viability varies: some cereals lose it in about half an hour, others keep it for months; pollen can be stored in liquid nitrogen at −196 °C (pollen banks)."
      ],
      cards: [
        { t: "Worked: counting", tag: "numerical", b: "<p>To produce 400 pollen grains, 400 ÷ 4 = <b>100 microspore mother cells</b> must undergo meiosis.</p>" },
        { t: "Wall hook", tag: "hook", b: "<p><b>“Exine is the armour, intine the lining.”</b> Sporopollenin makes pollen last as fossils.</p>" }
      ],
      exam: ["Label the four wall layers in a diagram.", "State the function of the tapetum."]
    },
    {
      id: "female", title: "Pistil, ovule and embryo sac", sub: "The female side", icon: "🌸", color: "#12B5A6",
      quick: [
        "A pistil has <b>stigma</b>, <b>style</b> and <b>ovary</b>; inside the ovary are ovules attached by a funicle.",
        "Ovule parts: <b>integuments</b> (leaving a pore, the micropyle), <b>nucellus</b>, chalaza at the base, and the embryo sac.",
        "<b>Megasporogenesis</b>: the megaspore mother cell (2n) undergoes meiosis to form four megaspores; usually <b>one is functional</b> and three degenerate.",
        "The functional megaspore's nucleus divides by mitosis <b>three times</b> (2 → 4 → 8 nuclei) to form the <b>embryo sac</b>.",
        "Mature embryo sac: <b>7 cells, 8 nuclei</b>: egg apparatus (egg + 2 synergids) at the micropylar end, 3 antipodals at the chalazal end, and a large central cell with 2 polar nuclei.",
        "Synergids have <b>filiform apparatus</b> that guides the pollen tube."
      ],
      cards: [
        { t: "Sac hook", tag: "hook", b: "<p><b>“7 cells, 8 nuclei.”</b> The central cell holds two polar nuclei.</p>" }
      ],
      exam: ["Draw and label a mature embryo sac.", "Distinguish microsporogenesis from megasporogenesis."]
    },
    {
      id: "pollination", title: "Pollination", sub: "Getting pollen to the stigma", icon: "🐝", color: "#FF8A1F",
      quick: [
        "<b>Autogamy</b>: pollen to stigma of the same flower. Cleistogamous flowers never open and ensure self-pollination.",
        "<b>Geitonogamy</b>: another flower of the same plant (genetically like selfing). <b>Xenogamy</b>: a flower of a different plant (brings genetic variation).",
        "<b>Wind</b>: light, dry, non-sticky pollen; feathery stigma; well-exposed stamens (grasses, maize). <b>Water</b>: a few aquatic plants such as <i>Vallisneria</i>.",
        "<b>Insects/animals</b>: large, colourful, scented or nectar-rich flowers; sticky pollen. Some offer rewards; some (like the yucca–moth pair) depend on each other.",
        "<b>Outbreeding devices</b>: pollen and stigma ripen at different times, anther and stigma at different positions, <b>self-incompatibility</b>, and unisexual flowers (dioecy).",
        "<b>Pollen–pistil interaction</b>: the pistil recognises compatible pollen, which germinates and grows a tube; incompatible pollen is blocked. Breeders use <b>emasculation</b> and <b>bagging</b> for artificial hybridisation."
      ],
      cards: [
        { t: "Worked: breeding plan", tag: "numerical", b: "<p>To cross two bisexual tomato varieties, the breeder removes anthers from the female parent before they shed (<b>emasculation</b>), covers the flower (<b>bagging</b>), dusts chosen pollen when the stigma is ready, and re-bags it.</p>" }
      ],
      exam: ["Give adaptations with one example per agent.", "Explain why geitonogamy is genetically like autogamy."]
    },
    {
      id: "post", title: "Double fertilisation and after", sub: "Endosperm, embryo, seed, fruit", icon: "🌱", color: "#7B4DFF",
      quick: [
        "The pollen tube enters a synergid and releases two male gametes: one fuses with the egg (<b>syngamy</b>, zygote 2n), the other with the two polar nuclei (<b>triple fusion</b>, primary endosperm nucleus 3n). Together: <b>double fertilisation</b>.",
        "<b>Endosperm</b> forms before the embryo and feeds it. It is often <b>free-nuclear</b> first, later cellular (tender coconut water is free-nuclear endosperm; the white kernel is cellular).",
        "Dicot embryo: two cotyledons, plumule and radicle. Monocot embryo: one <b>scutellum</b>, with coleoptile and coleorhiza sheaths.",
        "<b>Seeds</b>: albuminous (endosperm stays, e.g. wheat, castor) or non-albuminous (used up, e.g. pea, groundnut). Remnant nucellus is <b>perisperm</b> (black pepper).",
        "<b>Fruit</b>: ovary wall becomes pericarp. <b>False fruits</b> develop partly from the thalamus (apple, strawberry). <b>Parthenocarpic</b> fruits form without fertilisation (banana).",
        "<b>Apomixis</b>: seeds without fertilisation (some grasses); keeps hybrid vigour. <b>Polyembryony</b>: more than one embryo in a seed (citrus, mango)."
      ],
      cards: [
        { t: "Ploidy hook", tag: "hook", b: "<p><b>“Egg + 1 = embryo (2n); polar + polar + 1 = endosperm (3n).”</b></p>" },
        { t: "Worked: chromosomes", tag: "numerical", b: "<p>If a plant's leaf cell has 24 chromosomes (2n), its pollen has <b>12</b>, embryo <b>24</b> and endosperm <b>36</b>.</p>" }
      ],
      exam: ["Show both fusions in one labelled diagram.", "Give examples of albuminous and non-albuminous seeds."]
    }
  ],
  flashcards: [
    { k: "Structure", c: "stamen", q: "How many microsporangia in a typical anther?", a: "Four." },
    { k: "Function", c: "stamen", q: "Role of the tapetum?", a: "Nourishes developing pollen grains." },
    { k: "Material", c: "stamen", q: "What is the exine made of?", a: "Sporopollenin." },
    { k: "Cells", c: "stamen", q: "Two cells of a mature pollen grain?", a: "Vegetative cell and generative cell." },
    { k: "Process", c: "pistil", q: "How many megaspores are functional usually?", a: "One." },
    { k: "Part", c: "pistil", q: "Opening in the integuments?", a: "Micropyle." },
    { k: "Structure", c: "sac", q: "Cells and nuclei in a mature embryo sac?", a: "7 cells, 8 nuclei." },
    { k: "Function", c: "sac", q: "Function of filiform apparatus?", a: "Guides the pollen tube into the synergid." },
    { k: "Type", c: "pollin", q: "Geitonogamy?", a: "Pollen from another flower of the same plant." },
    { k: "Type", c: "pollin", q: "Which pollination gives genetic variation?", a: "Xenogamy." },
    { k: "Example", c: "pollin", q: "A water-pollinated plant?", a: "Vallisneria." },
    { k: "Device", c: "outbreed", q: "Self-incompatibility?", a: "Genetic block that stops pollen from fertilising the same plant." },
    { k: "Technique", c: "outbreed", q: "Emasculation?", a: "Removing anthers before they shed pollen." },
    { k: "Process", c: "fert", q: "What is triple fusion?", a: "Male gamete + two polar nuclei → PEN (3n)." },
    { k: "Ploidy", c: "endo", q: "Ploidy of endosperm?", a: "Triploid (3n)." },
    { k: "Example", c: "endo", q: "Tender coconut water is…", a: "Free-nuclear endosperm." },
    { k: "Example", c: "seed", q: "A false fruit?", a: "Apple (or strawberry)." },
    { k: "Definition", c: "apo", q: "Apomixis?", a: "Formation of seeds without fertilisation." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A pollen count",
      text: "<p>A student counts about 400 pollen grains in one anther of a flower in the school garden.</p>",
      qs: [
        { q: "How many microspore mother cells underwent meiosis? Explain.", m: 2, type: "Microsporogenesis", c: "stamen", hint: "1 → 4.", points: [{ p: "Each MMC gives a tetrad of 4 microspores", m: 1, k: ["4", "tetrad"] }, { p: "400 ÷ 4 = 100 cells", m: 1, k: ["100"] }], structure: ["Rule, answer."], model: "<p>Each microspore mother cell divides by <b>meiosis</b> into a <b>tetrad of four</b> microspores. So 400 ÷ 4 = <b>100</b> mother cells.</p>" },
        { q: "Why are pollen grains well preserved as fossils?", m: 1, type: "Pollen wall", c: "stamen", hint: "Exine.", points: [{ p: "Exine of sporopollenin resists heat, acids and enzymes", m: 1, k: ["sporopollenin"] }], structure: ["One line."], model: "<p>Their exine is made of <b>sporopollenin</b>, one of the most resistant organic materials, which survives heat, acids and decay.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Inside an ovule",
      text: "<p>Under a microscope, a student sees a sac with three cells at one end, three at the other, and a large central cell with two nuclei.</p>",
      qs: [
        { q: "Name the structure and the groups of cells seen.", m: 2, type: "Embryo sac", c: "sac", hint: "7 cells.", points: [{ p: "Embryo sac (female gametophyte)", m: 1, k: ["embryo sac"] }, { p: "Egg apparatus (egg + 2 synergids), 3 antipodals, central cell with 2 polar nuclei", m: 1, k: ["synergid", "antipodal", "polar"] }], structure: ["Name, parts."], model: "<p>It is the <b>embryo sac</b>. At the micropylar end: the <b>egg apparatus</b> (egg + 2 synergids); at the chalazal end: <b>3 antipodals</b>; in the middle: the <b>central cell</b> with 2 polar nuclei.</p>" },
        { q: "How many mitotic divisions formed it from the functional megaspore?", m: 1, type: "Development", c: "pistil", hint: "1 → 8.", points: [{ p: "Three (2 → 4 → 8 nuclei)", m: 1, k: ["three", "3"] }], structure: ["One line."], model: "<p><b>Three</b> free-nuclear mitotic divisions: 1 → 2 → 4 → 8 nuclei.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "A breeder's cross",
      text: "<p>A breeder wants to cross a tall, disease-resistant wheat with a high-yield variety. Wheat flowers are bisexual.</p>",
      qs: [
        { q: "Describe the steps of artificial hybridisation she must follow.", m: 3, type: "Hybridisation", c: "outbreed", hint: "Emasculate, bag, pollinate.", points: [{ p: "Emasculation: remove anthers of the female parent before dehiscence", m: 1, k: ["emasculation", "remove anthers"] }, { p: "Bagging: cover flower to stop unwanted pollen", m: 1, k: ["bagging", "bag"] }, { p: "Dust chosen pollen on the receptive stigma and re-bag", m: 1, k: ["dust", "re-bag", "rebag"] }], structure: ["Three steps."], model: "<p>(1) <b>Emasculation</b>: remove the anthers of the chosen female parent before they shed pollen. (2) <b>Bagging</b>: cover the flower with a bag to keep out unwanted pollen. (3) When the stigma is receptive, <b>dust pollen</b> from the chosen male parent and <b>re-bag</b> the flower until fruit sets.</p>" },
        { q: "Why is xenogamy preferred to geitonogamy for crop improvement?", m: 1, type: "Variation", c: "pollin", hint: "Genetic difference.", points: [{ p: "It brings genetically different pollen, creating variation", m: 1, k: ["variation", "genetically different"] }], structure: ["One line."], model: "<p>Xenogamy brings pollen from a <b>genetically different</b> plant, creating new combinations of traits; geitonogamy is genetically the same as selfing.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Why some plants avoid selfing",
      text: "<p>In a sunflower field, the anthers of each floret shed pollen a day before its own stigma becomes receptive. In papaya, male and female flowers are on separate plants.</p>",
      qs: [
        { q: "Name the outbreeding device in each case.", m: 2, type: "Outbreeding", c: "outbreed", hint: "Timing, dioecy.", points: [{ p: "Sunflower: pollen release and stigma receptivity not synchronised (dichogamy)", m: 1, k: ["timing", "not synchron", "dichogamy"] }, { p: "Papaya: dioecy (unisexual plants)", m: 1, k: ["dioecy", "unisexual"] }], structure: ["Two devices."], model: "<p>Sunflower: <b>pollen release and stigma receptivity are not synchronised</b>. Papaya: the plant is <b>dioecious</b>, so it cannot self-pollinate at all.</p>" },
        { q: "Which device prevents both autogamy and geitonogamy?", m: 1, type: "Outbreeding", c: "outbreed", hint: "Separate plants.", points: [{ p: "Dioecy", m: 1, k: ["dioecy"] }], structure: ["One line."], model: "<p><b>Dioecy</b> (as in papaya) prevents both, because a plant bears only one kind of flower.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Counting chromosomes in a seed",
      text: "<p>A plant has 2n = 24. After double fertilisation a seed forms with an embryo, endosperm and seed coat.</p>",
      qs: [
        { q: "Give the chromosome number of the egg, zygote, primary endosperm nucleus and nucellus, with reasons.", m: 4, type: "Ploidy", c: "fert", hint: "n = 12.", points: [{ p: "Egg: 12 (haploid gamete)", m: 1, k: ["12"] }, { p: "Zygote: 24 (egg + male gamete)", m: 1, k: ["24"] }, { p: "PEN: 36 (2 polar nuclei + male gamete)", m: 1, k: ["36"] }, { p: "Nucellus: 24 (maternal tissue)", m: 1, k: ["24", "maternal"] }], structure: ["Four values."], model: "<p>n = 12. <b>Egg: 12</b> (gamete). <b>Zygote: 24</b> (egg 12 + male gamete 12, syngamy). <b>PEN: 36</b> (two polar nuclei 12 + 12 + male gamete 12, triple fusion). <b>Nucellus: 24</b>, because it is diploid maternal tissue.</p>" },
        { q: "Why is apomixis attractive to seed companies?", m: 1, type: "Apomixis", c: "apo", hint: "Hybrid vigour.", points: [{ p: "Apomictic hybrids keep hybrid traits without segregation, so farmers need not buy new seed each year", m: 1, k: ["segregat", "every year", "hybrid"] }], structure: ["One line."], model: "<p>Seeds formed by apomixis are genetically like the parent, so a hybrid's <b>vigour does not segregate</b> and farmers could re-sow their own seed instead of buying hybrid seed every year.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "stamen", q: "The innermost wall layer of the microsporangium that nourishes pollen is the:", o: ["Tapetum", "Endothecium", "Epidermis", "Middle layer"], a: 0, hint: "Nourishing layer.", why: "<b>Tapetum</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "sac", q: "A typical mature embryo sac is:", o: ["7-celled, 8-nucleate", "8-celled, 8-nucleate", "7-celled, 7-nucleate", "8-celled, 7-nucleate"], a: 0, hint: "Central cell has 2 nuclei.", why: "<b>7 cells, 8 nuclei</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "endo", q: "Endosperm in flowering plants is usually:", o: ["Triploid", "Diploid", "Haploid", "Tetraploid"], a: 0, hint: "Triple fusion.", why: "<b>Triploid</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "pollin", q: "Transfer of pollen to another flower of the same plant is:", o: ["Geitonogamy", "Xenogamy", "Autogamy", "Cleistogamy"], a: 0, hint: "Neighbour flower.", why: "<b>Geitonogamy</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "seed", q: "Which is a false fruit?", o: ["Apple", "Mango", "Tomato", "Pea"], a: 0, hint: "Thalamus.", why: "<b>Apple</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "endo", q: "Tender coconut water is:", o: ["Free-nuclear endosperm", "Cellular endosperm", "Perisperm", "Nucellus"], a: 0, hint: "Many free nuclei.", why: "<b>Free-nuclear endosperm</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "fert", q: "If 2n = 16, the number of chromosomes in the primary endosperm nucleus is:", o: ["24", "16", "8", "32"], a: 0, hint: "3n.", why: "<b>24</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "pistil", q: "Meiosis in the megaspore mother cell gives how many megaspores, and how many survive usually?", o: ["4, 1", "4, 4", "2, 1", "8, 1"], a: 0, hint: "Tetrad.", why: "<b>4 formed, 1 functional</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "pollin", q: "Geitonogamy is genetically similar to autogamy.", r: "In geitonogamy, pollen comes from the same plant.", a: 0, hint: "Same genotype.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "stamen", q: "Pollen grains are well preserved as fossils.", r: "Exine contains sporopollenin, which resists degradation.", a: 0, hint: "Resistant wall.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "apo", q: "Apomictic seeds show genetic variation like sexual seeds.", r: "Apomixis produces seeds without fertilisation.", a: 3, hint: "Clones.", why: "A is false (they are clones); R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "fert", q: "Double fertilisation involves syngamy and triple fusion.", a: true, hint: "Two fusions.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "pollin", q: "Wind-pollinated flowers are usually large and brightly coloured.", a: false, hint: "Insect flowers are.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "seed", q: "Pea and groundnut have albuminous seeds.", a: false, hint: "Endosperm used up.", why: "False: non-albuminous." },
    { id: "q15", t: "match", d: "E", m: 4, c: "sac", q: "Match the embryo sac cell with its position or role.", pairs: [["Egg", "Female gamete at micropylar end"], ["Synergids", "Filiform apparatus guides pollen tube"], ["Antipodals", "Three cells at chalazal end"], ["Central cell", "Two polar nuclei"]], hint: "Embryo sac.", why: "Embryo sac structure." },
    { id: "q16", t: "match", d: "M", m: 4, c: "pollin", q: "Match the pollinating agent with an adaptation.", pairs: [["Wind", "Light, non-sticky pollen"], ["Water", "Pollen carried on water surface"], ["Insects", "Bright colour, scent, nectar"], ["Cleistogamy", "Flowers never open"]], hint: "Adaptations.", why: "Standard adaptations." },
    { id: "q17", t: "match", d: "M", m: 4, c: "seed", q: "Match the term with an example.", pairs: [["Parthenocarpic fruit", "Banana"], ["Polyembryony", "Citrus"], ["Perisperm", "Black pepper"], ["Albuminous seed", "Castor"]], hint: "Examples.", why: "Standard examples." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "stamen", q: "The outer wall of a pollen grain is the ______.", acc: ["exine"], hint: "Sporopollenin.", why: "<b>Exine</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "fert", q: "Fusion of a male gamete with the egg is called ______.", acc: ["syngamy", "fertilisation", "fertilization"], hint: "Gamete fusion.", why: "<b>Syngamy</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "endo", q: "The single cotyledon of a grass embryo is called the ______.", acc: ["scutellum"], hint: "Shield.", why: "<b>Scutellum</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "stamen", q: "To form 100 pollen grains, ______ meiotic divisions are needed.", acc: ["25"], hint: "Each gives 4.", why: "<b>25</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "outbreed", q: "Name the removal of anthers from a bisexual flower before they shed pollen.", acc: ["emasculation"], hint: "Breeding step.", why: "<b>Emasculation</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "apo", q: "What is the occurrence of more than one embryo in a seed called?", acc: ["polyembryony"], hint: "Citrus.", why: "<b>Polyembryony</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "stamen", q: "Describe the structure of a microsporangium and the role of each wall layer.", hint: "Four layers.", why: "", points: [{ p: "Epidermis and endothecium: protection and help in dehiscence", m: 1, k: ["epidermis", "endothecium"] }, { p: "Middle layers: degenerate as pollen matures", m: 1, k: ["middle"] }, { p: "Tapetum: nourishes developing pollen", m: 1, k: ["tapetum", "nourish"] }], model: "<p>A microsporangium is surrounded by four wall layers. The outer <b>epidermis</b>, <b>endothecium</b> and <b>middle layers</b> protect it and help the anther split (dehisce) to release pollen. The innermost <b>tapetum</b> has dense cytoplasm and often more than one nucleus; it <b>nourishes</b> the developing pollen grains. The centre holds <b>sporogenous tissue</b> that forms microspore mother cells.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "outbreed", q: "List three outbreeding devices with an example of how each works.", hint: "Timing, position, incompatibility.", why: "", points: [{ p: "Pollen release and stigma receptivity not synchronised", m: 1, k: ["timing", "synchron"] }, { p: "Anther and stigma at different positions", m: 1, k: ["position"] }, { p: "Self-incompatibility or unisexual flowers/dioecy", m: 1, k: ["self-incompatib", "dioecy", "unisexual"] }], model: "<p>(1) <b>Timing</b>: pollen is released before or after the stigma is receptive. (2) <b>Position</b>: anther and stigma are placed so that the plant's own pollen cannot reach its stigma. (3) <b>Self-incompatibility</b>: a genetic mechanism stops the plant's own pollen from germinating or growing on its pistil; also <b>dioecy</b> (separate male and female plants, e.g. papaya).</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "sac", q: "Describe the development of a mature embryo sac from a megaspore mother cell.", hint: "Meiosis then 3 mitoses.", why: "", points: [{ p: "MMC (2n) undergoes meiosis: 4 megaspores", m: 1, k: ["meiosis", "4"] }, { p: "One functional megaspore; three degenerate", m: 1, k: ["functional", "degenerate"] }, { p: "Three free-nuclear mitoses: 8 nuclei", m: 1, k: ["8", "three"] }, { p: "Cell walls form: egg apparatus, antipodals, central cell with 2 polar nuclei", m: 1, k: ["egg apparatus", "antipodal", "polar"] }], model: "<p>A diploid <b>megaspore mother cell</b> in the nucellus divides by <b>meiosis</b> into four haploid megaspores. Usually <b>one is functional</b> and three degenerate.</p><p>Its nucleus undergoes <b>three free-nuclear mitoses</b>, giving 8 nuclei, four at each end. Walls then form: three cells at the micropylar end become the <b>egg apparatus</b> (egg + 2 synergids), three at the chalazal end become <b>antipodals</b>, and the two remaining <b>polar nuclei</b> move to the large central cell. Result: a <b>7-celled, 8-nucleate</b> embryo sac.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "pollin", q: "Compare wind-pollinated and insect-pollinated flowers, giving two adaptations of each and why they suit the agent.", hint: "Light pollen vs rewards.", why: "", points: [{ p: "Wind: light, dry, non-sticky pollen in large amounts", m: 1, k: ["light", "non-sticky"] }, { p: "Wind: feathery stigma, exposed stamens", m: 1, k: ["feathery", "exposed"] }, { p: "Insects: large, colourful, scented, nectar", m: 1, k: ["colour", "nectar", "scent"] }, { p: "Insects: sticky pollen that clings to the visitor", m: 1, k: ["sticky"] }], model: "<p><b>Wind-pollinated</b>: light, dry, non-sticky pollen made in huge amounts (so some reaches a stigma by chance); well-exposed stamens and large <b>feathery stigmas</b> to catch pollen from the air.</p><p><b>Insect-pollinated</b>: large, <b>colourful, scented</b> flowers with <b>nectar</b> to attract visitors; <b>sticky</b> pollen that clings to the insect's body and is carried to the next flower.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "fert", q: "(a) Explain double fertilisation. (b) Describe the development of the endosperm and its types. (c) Distinguish between albuminous and non-albuminous seeds with examples. (d) A plant has 2n = 20; give the chromosome numbers in pollen, embryo and endosperm.", hint: "Two fusions.", why: "", points: [{ p: "(a) Pollen tube enters a synergid, releases two male gametes", m: 1, k: ["synergid", "two male"] }, { p: "(a) Syngamy → zygote (2n); triple fusion → PEN (3n)", m: 1, k: ["syngamy", "triple fusion"] }, { p: "(b) PEN divides; often free-nuclear first, later cellular; feeds embryo", m: 1, k: ["free-nuclear", "cellular"] }, { p: "(c) Albuminous retain endosperm (wheat, castor)", m: 1, k: ["albuminous", "wheat", "castor"] }, { p: "(c) Non-albuminous use it up (pea, groundnut)", m: 1, k: ["non-albuminous", "pea", "groundnut"] }, { p: "(d) Pollen 10, embryo 20, endosperm 30", m: 1, k: ["10", "20", "30"] }], model: "<p>(a) The pollen tube enters the embryo sac through a <b>synergid</b> and releases <b>two male gametes</b>. One fuses with the egg (<b>syngamy</b>) to form the diploid zygote. The other fuses with the two polar nuclei (<b>triple fusion</b>) to form the triploid primary endosperm nucleus. Two fusions in one embryo sac = <b>double fertilisation</b>.</p><p>(b) The PEN divides repeatedly, usually first as <b>free nuclei</b>, and later walls form (<b>cellular</b> endosperm). Endosperm develops before the embryo and <b>feeds</b> it.</p><p>(c) <b>Albuminous</b> seeds keep part of the endosperm when mature (wheat, maize, castor). <b>Non-albuminous</b> seeds use it up during development, storing food in cotyledons instead (pea, groundnut).</p><p>(d) n = 10: <b>pollen 10</b>, <b>embryo 20</b>, <b>endosperm 30</b>.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "seed", q: "Seedless bananas sold in markets are an example of:", o: ["Parthenocarpy", "Apomixis", "Polyembryony", "Double fertilisation"], a: 0, hint: "Fruit without fertilisation.", why: "<b>Parthenocarpy</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "stamen", q: "A gene bank stores pollen for decades at:", o: ["−196 °C in liquid nitrogen", "Room temperature", "4 °C in a fridge", "100 °C"], a: 0, hint: "Cryopreservation.", why: "<b>Liquid nitrogen</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "pollin", passage: "Maize has tassels high on the plant that release clouds of pollen, and long silky styles.", q: "Maize is pollinated by:", o: ["Wind", "Insects", "Water", "Birds"], a: 0, hint: "Silky stigmas.", why: "<b>Wind</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "pollin", passage: "The tassels (male) and cobs (female) are on the same plant.", q: "Pollen from a tassel to a cob of the same plant is:", o: ["Geitonogamy", "Autogamy", "Xenogamy", "Cleistogamy"], a: 0, hint: "Same plant, different flower.", why: "<b>Geitonogamy</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "endo", passage: "Each maize grain has a single shield-shaped cotyledon and a large food store.", q: "The food store is the:", o: ["Endosperm (triploid)", "Cotyledon (diploid)", "Perisperm", "Nucellus"], a: 0, hint: "Albuminous.", why: "<b>Endosperm</b>." }
  ],
  find: {
    mcq: [
      { s: "Inner wall layer that feeds developing pollen.", o: ["Tapetum", "Exine", "Nucellus", "Synergid"], a: 0, c: "stamen", d: "E", why: "<b>Tapetum</b>." },
      { s: "One mother cell gives a tetrad of four.", o: ["Microsporogenesis", "Double fertilisation", "Apomixis", "Pollination"], a: 0, c: "stamen", d: "M", why: "<b>Microsporogenesis</b>." },
      { s: "One of four megaspores survives.", o: ["Megasporogenesis", "Microsporogenesis", "Triple fusion", "Polyembryony"], a: 0, c: "pistil", d: "E", why: "<b>Megasporogenesis</b>." },
      { s: "Micropyle, nucellus and chalaza.", o: ["Ovule", "Anther", "Pollen", "Fruit"], a: 0, c: "pistil", d: "M", why: "<b>Ovule</b>." },
      { s: "Egg apparatus at one end, antipodals at the other.", o: ["Embryo sac", "Pollen grain", "Seed", "Anther"], a: 0, c: "sac", d: "E", why: "<b>Embryo sac</b>." },
      { s: "Filiform apparatus guides the tube.", o: ["Synergids of the embryo sac", "Tapetum", "Exine", "Scutellum"], a: 0, c: "sac", d: "C", why: "<b>Synergids</b>." },
      { s: "Pollen reaches another plant's stigma.", o: ["Xenogamy", "Autogamy", "Geitonogamy", "Apomixis"], a: 0, c: "pollin", d: "E", why: "<b>Xenogamy</b>." },
      { s: "Light, dry pollen and feathery stigma.", o: ["Wind pollination", "Insect pollination", "Water pollination", "Cleistogamy"], a: 0, c: "pollin", d: "M", why: "<b>Wind</b>." },
      { s: "Pollen and stigma mature at different times.", o: ["Outbreeding device", "Apomixis", "Parthenocarpy", "Triple fusion"], a: 0, c: "outbreed", d: "M", why: "<b>Outbreeding</b>." },
      { s: "The pistil rejects its own pollen.", o: ["Self-incompatibility", "Cleistogamy", "Autogamy", "Polyembryony"], a: 0, c: "outbreed", d: "C", why: "<b>Self-incompatibility</b>." },
      { s: "Syngamy plus triple fusion.", o: ["Double fertilisation", "Apomixis", "Pollination", "Emasculation"], a: 0, c: "fert", d: "E", why: "<b>Double fertilisation</b>." },
      { s: "A male gamete meets two polar nuclei.", o: ["Triple fusion", "Syngamy", "Pollination", "Apomixis"], a: 0, c: "fert", d: "M", why: "<b>Triple fusion</b>." },
      { s: "Triploid tissue that feeds the embryo.", o: ["Endosperm", "Nucellus", "Pericarp", "Tapetum"], a: 0, c: "endo", d: "E", why: "<b>Endosperm</b>." },
      { s: "Fruit grows from the thalamus too.", o: ["False fruit", "Parthenocarpy", "Albuminous seed", "Perisperm"], a: 0, c: "seed", d: "M", why: "<b>False fruit</b>." },
      { s: "Seed forms without fertilisation.", o: ["Apomixis", "Parthenocarpy", "Geitonogamy", "Syngamy"], a: 0, c: "apo", d: "M", why: "<b>Apomixis</b>." },
      { s: "Several seedlings from one citrus seed.", o: ["Polyembryony", "Apomixis only", "Parthenocarpy", "Xenogamy"], a: 0, c: "apo", d: "C", why: "<b>Polyembryony</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Tapetum.", "Stamen, microsporogenesis and pollen", "stamen"], ["7 cells, 8 nuclei.", "Embryo sac (female gametophyte)", "sac"], ["Xenogamy.", "Types and agents of pollination", "pollin"], ["Self-incompatibility.", "Outbreeding devices and pollen–pistil interaction", "outbreed"], ["Triple fusion.", "Double fertilisation", "fert"], ["Seeds without fertilisation.", "Apomixis and polyembryony", "apo"]] }
    ],
    wrong: [
      { stmts: ["The tapetum nourishes pollen.", "Exine is made of sporopollenin.", "A microspore mother cell gives two pollen grains.", "Pollen has a vegetative and a generative cell."], a: 2, c: "stamen", why: "It gives <b>four</b>." },
      { stmts: ["Embryo sac is 7-celled, 8-nucleate.", "Synergids have filiform apparatus.", "Antipodals are at the micropylar end.", "The central cell has two polar nuclei."], a: 2, c: "sac", why: "Antipodals are at the <b>chalazal</b> end." },
      { stmts: ["Endosperm is triploid.", "Pea seeds are albuminous.", "Coconut water is free-nuclear endosperm.", "Apple is a false fruit."], a: 1, c: "seed", why: "Pea seeds are <b>non-albuminous</b>." }
    ],
    para: [
      { target: "Double fertilisation", c: "fert", sents: ["A pollen tube reached the embryo sac and burst inside a synergid.", "One male gamete fused with the egg while the other fused with the two polar nuclei.", "The flower was yellow.", "Bees buzzed nearby."], a: 1, why: "<b>Double fertilisation</b>." },
      { target: "Outbreeding devices and pollen–pistil interaction", c: "outbreed", sents: ["A gardener noticed her plant's own pollen never set seed.", "The pistil recognised its own pollen and stopped the tubes from growing.", "The pot was clay.", "It rained all week."], a: 1, why: "<b>Self-incompatibility</b>." },
      { target: "Apomixis and polyembryony", c: "apo", sents: ["A lemon seed sprouted into three seedlings.", "Extra embryos had formed from nucellus cells besides the zygote.", "The seedlings were planted outside.", "The lemon tree was old."], a: 1, why: "<b>Polyembryony</b>." }
    ],
    explain: [
      { s: "Endosperm cells have 3n chromosomes.", o: ["Two polar nuclei fuse with one male gamete", "The egg divides three times", "Meiosis fails", "Nucellus fuses"], a: 0, c: "fert", why: "<b>Triple fusion</b>." },
      { s: "Pollen survives millions of years in rocks.", o: ["Exine contains sporopollenin", "Pollen is alive", "Intine is thick", "Tapetum protects it"], a: 0, c: "stamen", why: "<b>Sporopollenin</b>." },
      { s: "Breeders bag emasculated flowers.", o: ["To prevent unwanted pollen reaching the stigma", "To warm them", "To speed fruit growth", "To stop photosynthesis"], a: 0, c: "outbreed", why: "<b>Avoid contamination</b>." },
      { s: "Grass flowers are dull with no scent.", o: ["Wind pollination needs no attraction", "They are self-incompatible", "They are apomictic", "They lack pollen"], a: 0, c: "pollin", why: "<b>Wind pollination</b>." }
    ]
  }
});
