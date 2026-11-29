/* Revision Arena · Class X Science · Chapter 7 · How do Organisms Reproduce? (rationalised syllabus). Original cases; reproductive-health content kept factual, age-appropriate and preventive as in the NCERT text. */
NFArena.register({
  id: "sci10-ch7", cls: "X", subject: "Science", unit: "Biology · Chapter", num: "7",
  title: "How do Organisms Reproduce?",
  tagline: "DNA copying and variation, asexual reproduction (fission, fragmentation, regeneration, budding, vegetative propagation, spores), sexual reproduction in flowering plants, human reproduction and reproductive health.",
  notesLink: "../#sci10-ch7",
  concepts: {
    dna: { n: "DNA copying and variation", s: "asex" },
    fission: { n: "Fission, fragmentation and regeneration", s: "asex" },
    bud: { n: "Budding, vegetative propagation and spores", s: "asex" },
    flower: { n: "Sexual reproduction in flowering plants", s: "plant" },
    puberty: { n: "Puberty and human reproductive systems", s: "human" },
    fert: { n: "Fertilisation, placenta and menstruation", s: "human" },
    health: { n: "Reproductive health", s: "health" }
  },
  overview: {
    text: "Reproduction makes copies of an organism. It involves <b>copying DNA</b>, which is never perfect, so small <b>variations</b> arise — the basis of evolution and of survival when conditions change. Single organisms reproduce <b>asexually</b> by <b>fission, fragmentation, regeneration, budding, vegetative propagation</b> or <b>spores</b>. <b>Sexual reproduction</b> combines germ cells from two parents, giving more variation. In flowering plants it involves <b>pollination</b> and <b>fertilisation</b>, producing seeds and fruits. In humans, changes at <b>puberty</b> prepare the body; fertilisation occurs in the oviduct and the baby develops in the uterus, nourished through the <b>placenta</b>. <b>Reproductive health</b> includes awareness of diseases and of methods to plan families.",
    points: [
      "Binary fission: Amoeba (any plane), Leishmania (definite plane); multiple fission: Plasmodium.",
      "Vegetative propagation: Bryophyllum buds on leaf margins; layering and grafting.",
      "Ovule → seed; ovary → fruit.",
      "Barrier methods (condoms) prevent pregnancy and also help prevent sexually transmitted diseases."
    ],
    map: {
      center: "Reproduction",
      branches: [
        { t: "Asexual", c: ["Fission", "Regeneration", "Budding", "Spores"] },
        { t: "Plants", c: ["Stamen, carpel", "Pollination", "Fertilisation", "Seed, fruit"] },
        { t: "Humans", c: ["Puberty", "Testes, ovaries", "Placenta", "Menstruation"] },
        { t: "Health", c: ["STDs", "Contraception", "Sex ratio"] }
      ]
    }
  },
  sections: [
    {
      id: "asex", title: "Variation and asexual reproduction", sub: "One parent", icon: "🦠", color: "#2F6BFF",
      quick: [
        "Reproduction involves <b>DNA copying</b>. Copying is not perfectly accurate, so small <b>variations</b> appear. Variations help a population survive if its surroundings change (e.g. some bacteria survive a rise in water temperature) and are the basis of evolution.",
        "<b>Fission</b>: <b>binary fission</b> — <i>Amoeba</i> splits into two in any plane; <i>Leishmania</i> (causes kala-azar) splits in a definite plane because of its flagellum. <b>Multiple fission</b> — <i>Plasmodium</i> (malaria parasite) divides into many cells at once.",
        "<b>Fragmentation</b>: a filament of <i>Spirogyra</i> breaks into pieces and each grows into a new organism.",
        "<b>Regeneration</b>: <i>Planaria</i> and <i>Hydra</i> can grow a whole new body from a cut piece, using specialised cells that divide and develop into different tissues.",
        "<b>Budding</b>: a bud grows out from the parent and separates — <i>Hydra</i>, yeast.",
        "<b>Spore formation</b>: bread mould (<i>Rhizopus</i>) produces spores in round <b>sporangia</b>; spores have thick walls and grow when they land on a moist surface."
      ],
      cards: [
        { t: "Fission hook", tag: "hook", b: "<p><b>“Amoeba any way, Leishmania one way, Plasmodium many at once.”</b></p>" }
      ],
      exam: ["Why is variation useful for a species?", "Distinguish binary and multiple fission with examples."]
    },
    {
      id: "plant", title: "Plants: vegetative and sexual", sub: "Cuttings, flowers and seeds", icon: "🌸", color: "#12B5A6",
      quick: [
        "<b>Vegetative propagation</b>: new plants from roots, stems or leaves — <i>Bryophyllum</i> buds on leaf margins, potato tubers; gardeners use <b>layering</b> and <b>grafting</b> (sugarcane, rose, grapes). Benefits: flowers and fruits sooner, plants that have lost seed-making (banana, orange, rose, jasmine) can be grown, and offspring are identical to the parent.",
        "A <b>flower</b> has sepals, petals, <b>stamens</b> (male: anther with pollen, filament) and the <b>carpel/pistil</b> (female: stigma, style, ovary with ovules). Flowers with one sex are <b>unisexual</b> (papaya, watermelon); with both, <b>bisexual</b> (<i>Hibiscus</i>, mustard).",
        "<b>Pollination</b>: transfer of pollen from anther to stigma — <b>self-pollination</b> (same flower/plant) or <b>cross-pollination</b> (another plant), by wind, water or animals such as insects.",
        "<b>Fertilisation</b>: a pollen tube grows from the stigma through the style to the ovule; the male germ cell fuses with the female germ cell (egg) in the ovule to form a <b>zygote</b>.",
        "After fertilisation, the <b>ovule becomes the seed</b> (containing the embryo), the <b>ovary becomes the fruit</b>, and petals, sepals, stamens, style and stigma usually wither.",
        "On <b>germination</b>, the embryo's <b>plumule</b> forms the shoot, the <b>radicle</b> forms the root, and the <b>cotyledons</b> store food."
      ],
      cards: [
        { t: "Seed hook", tag: "hook", b: "<p><b>“Ovule → seed, ovary → fruit.”</b></p>" }
      ],
      exam: ["Draw and label a longitudinal section of a flower.", "Give three advantages of vegetative propagation."]
    },
    {
      id: "human", title: "Human reproduction", sub: "Puberty to birth", icon: "👶", color: "#FF8A1F",
      quick: [
        "<b>Puberty</b> brings changes as the body becomes able to reproduce. In both boys and girls: thicker hair in armpits and the genital area, oilier skin and sometimes pimples. Girls: breasts develop and <b>menstruation</b> begins. Boys: facial hair appears and the voice begins to crack.",
        "<b>Male system</b>: the <b>testes</b>, in the scrotum (a slightly lower temperature helps sperm form), make sperm and the hormone <b>testosterone</b>. Sperm travel through the <b>vas deferens</b>; secretions of the seminal vesicles and prostate gland are added.",
        "<b>Female system</b>: two <b>ovaries</b> make eggs and hormones; usually one egg is released each month. It passes down the <b>oviduct (fallopian tube)</b> towards the <b>uterus</b>, which opens into the vagina through the cervix.",
        "<b>Fertilisation</b> happens in the <b>oviduct</b>. The zygote divides and the embryo is <b>implanted</b> in the thick, soft lining of the uterus.",
        "The <b>placenta</b>, a disc embedded in the uterine wall with villi on the embryo's side, gives the embryo <b>glucose and oxygen</b> from the mother's blood and removes its wastes. Development takes about nine months.",
        "If the egg is not fertilised, the uterine lining breaks down and comes out as blood and mucus — <b>menstruation</b> — roughly every month, lasting about 2–8 days."
      ],
      cards: [
        { t: "Placenta hook", tag: "hook", b: "<p><b>“Placenta = supply line: food and oxygen in, wastes out.”</b></p>" }
      ],
      exam: ["Describe the role of the placenta.", "Why are the testes located outside the abdominal cavity?"]
    },
    {
      id: "health", title: "Reproductive health", sub: "Awareness and choices", icon: "🩺", color: "#7B4DFF",
      quick: [
        "Reproductive health covers physical, mental and social well-being. Bodily maturity at puberty does not mean a person is emotionally or socially ready for parenthood.",
        "<b>Sexually transmitted diseases (STDs)</b> spread through sexual contact: bacterial — <b>gonorrhoea, syphilis</b>; viral — <b>warts, HIV-AIDS</b>.",
        "<b>Barrier methods</b> such as condoms prevent sperm from reaching the egg and also help prevent the spread of STDs.",
        "<b>Hormonal methods</b> (oral pills) change hormone balance so eggs are not released; they may have side effects. <b>Copper-T or a loop</b> placed in the uterus prevents pregnancy; it may cause irritation.",
        "<b>Surgical methods</b>: in a <b>vasectomy</b> the vas deferens is blocked; in a <b>tubectomy</b> the oviducts are blocked. These are permanent and should be done safely by trained doctors.",
        "Determining the sex of a baby before birth for selection is <b>illegal</b> in India; female foeticide reduces the <b>sex ratio</b>, and a healthy society needs a balanced one."
      ],
      cards: [
        { t: "Health hook", tag: "hook", b: "<p><b>“Know the facts, ask a doctor, respect choices.”</b></p>" }
      ],
      exam: ["Name two bacterial and two viral STDs.", "List the methods of contraception with one feature each."]
    }
  ],
  flashcards: [
    { k: "DNA", c: "dna", q: "Why do variations arise in reproduction?", a: "DNA copying is not perfectly accurate." },
    { k: "DNA", c: "dna", q: "Why are variations useful?", a: "They help species survive changes and drive evolution." },
    { k: "Fission", c: "fission", q: "Organism showing multiple fission?", a: "Plasmodium." },
    { k: "Fission", c: "fission", q: "Disease caused by Leishmania?", a: "Kala-azar." },
    { k: "Fission", c: "fission", q: "Alga that reproduces by fragmentation?", a: "Spirogyra." },
    { k: "Fission", c: "fission", q: "Two organisms showing regeneration?", a: "Planaria and Hydra." },
    { k: "Budding", c: "bud", q: "Two organisms that reproduce by budding?", a: "Hydra and yeast." },
    { k: "Spores", c: "bud", q: "Structures that hold spores in Rhizopus?", a: "Sporangia." },
    { k: "Vegetative", c: "bud", q: "Plant with buds on leaf margins?", a: "Bryophyllum." },
    { k: "Flower", c: "flower", q: "Male part of a flower?", a: "Stamen (anther + filament)." },
    { k: "Flower", c: "flower", q: "What does the ovary become after fertilisation?", a: "Fruit." },
    { k: "Flower", c: "flower", q: "Part of embryo that forms the root?", a: "Radicle." },
    { k: "Human", c: "puberty", q: "Hormone made by testes?", a: "Testosterone." },
    { k: "Human", c: "puberty", q: "Tube carrying sperm from testis?", a: "Vas deferens." },
    { k: "Human", c: "fert", q: "Where does fertilisation take place in humans?", a: "In the oviduct (fallopian tube)." },
    { k: "Human", c: "fert", q: "Structure that nourishes the embryo?", a: "Placenta." },
    { k: "Health", c: "health", q: "Name a viral STD.", a: "HIV-AIDS (or warts)." },
    { k: "Health", c: "health", q: "Contraceptive that also helps prevent STDs?", a: "Condom (barrier method)." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Pond water under a microscope",
      text: "<p>A student watches an Amoeba split into two, and later sees a Spirogyra filament break into pieces, each of which grows.</p>",
      qs: [
        { q: "Name the method in each case.", m: 2, type: "Asexual", c: "fission", hint: "Two methods.", points: [{ p: "Amoeba: binary fission", m: 1, k: ["binary fission"] }, { p: "Spirogyra: fragmentation", m: 1, k: ["fragmentation"] }], structure: ["Two names."], model: "<p><i>Amoeba</i>: <b>binary fission</b>. <i>Spirogyra</i>: <b>fragmentation</b>.</p>" },
        { q: "How is Plasmodium's division different?", m: 1, type: "Multiple fission", c: "fission", hint: "Many at once.", points: [{ p: "Multiple fission — many daughter cells at once", m: 1, k: ["multiple"] }], structure: ["One line."], model: "<p><i>Plasmodium</i> shows <b>multiple fission</b>, dividing into many daughter cells at the same time.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Mouldy bread",
      text: "<p>A slice of moist bread left out for a few days develops a cottony growth with tiny black dots.</p>",
      qs: [
        { q: "Name the organism and the black dots.", m: 2, type: "Spores", c: "bud", hint: "Bread mould.", points: [{ p: "Rhizopus (bread mould)", m: 1, k: ["rhizopus", "bread mould"] }, { p: "Sporangia containing spores", m: 1, k: ["sporangia", "spores"] }], structure: ["Organism, structure."], model: "<p><b><i>Rhizopus</i></b> (bread mould); the black dots are <b>sporangia</b> full of spores.</p>" },
        { q: "Why does moist bread get mouldy faster than dry bread?", m: 1, type: "Reason", c: "bud", hint: "Spores need moisture.", points: [{ p: "Spores germinate on moist surfaces", m: 1, k: ["moist"] }], structure: ["One line."], model: "<p>Spores in the air <b>germinate when they land on a moist</b>, food-rich surface.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "A rose nursery",
      text: "<p>A nursery grows rose and jasmine plants from stem cuttings and by layering, instead of from seeds.</p>",
      qs: [
        { q: "Name this method and give two advantages.", m: 2, type: "Vegetative", c: "bud", hint: "Faster, identical.", points: [{ p: "Vegetative propagation", m: 1, k: ["vegetative"] }, { p: "Earlier flowers/fruits; plants without seeds; identical to parent", m: 1, k: ["earlier", "identical", "seed"] }], structure: ["Name, advantages."], model: "<p><b>Vegetative propagation</b>. The plants flower and fruit <b>earlier</b>, plants that have lost the ability to make seeds (rose, jasmine) can be grown, and the new plants are <b>identical</b> to the parent.</p>" },
        { q: "Name one plant that forms new plants from buds on its leaf margins.", m: 2, type: "Example", c: "bud", hint: "Bryo-.", points: [{ p: "Bryophyllum", m: 2, k: ["bryophyllum"] }], structure: ["One name."], model: "<p><b><i>Bryophyllum</i></b>: buds on its leaf margins fall to the soil and grow into new plants.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "From flower to fruit",
      text: "<p>A student studies a mustard flower and later the pod that forms from it.</p>",
      qs: [
        { q: "Describe how fertilisation occurs.", m: 2, type: "Fertilisation", c: "flower", hint: "Pollen tube.", points: [{ p: "Pollen reaches stigma; pollen tube grows through style to ovule", m: 1, k: ["pollen tube", "style"] }, { p: "Male germ cell fuses with egg → zygote", m: 1, k: ["zygote", "fuses"] }], structure: ["Tube, fusion."], model: "<p>After <b>pollination</b>, a <b>pollen tube</b> grows from the pollen grain on the stigma, through the <b>style</b>, to the <b>ovule</b>. The male germ cell <b>fuses</b> with the female germ cell (egg), forming a <b>zygote</b>.</p>" },
        { q: "What do the ovule and ovary become?", m: 2, type: "Seed and fruit", c: "flower", hint: "Seed, fruit.", points: [{ p: "Ovule → seed", m: 1, k: ["seed"] }, { p: "Ovary → fruit", m: 1, k: ["fruit"] }], structure: ["Two lines."], model: "<p>The <b>ovule becomes the seed</b> (with the embryo inside), and the <b>ovary ripens into the fruit</b> (here, the pod).</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "A school health talk",
      text: "<p>At a school health talk for Class 10, a doctor explains how the baby develops in the mother's body and why awareness about reproductive health matters.</p>",
      qs: [
        { q: "Explain implantation and the role of the placenta.", m: 3, type: "Placenta", c: "fert", hint: "Uterus lining.", points: [{ p: "Zygote divides; embryo implants in thick uterine lining", m: 1, k: ["implant", "uterus"] }, { p: "Placenta: disc in uterine wall with villi", m: 1, k: ["placenta", "villi"] }, { p: "Supplies glucose, oxygen; removes wastes", m: 1, k: ["glucose", "oxygen", "waste"] }], structure: ["Implantation, placenta."], model: "<p>After fertilisation in the oviduct, the zygote divides and the embryo is <b>implanted</b> in the thick, soft lining of the <b>uterus</b>.</p><p>The <b>placenta</b> is a disc embedded in the uterine wall, with <b>villi</b> on the embryo's side, giving a large surface. Through it the embryo receives <b>glucose and oxygen</b> from the mother's blood and passes out its <b>wastes</b>.</p>" },
        { q: "Name one barrier method of contraception and an extra benefit it gives.", m: 1, type: "Health", c: "health", hint: "Barrier.", points: [{ p: "Condom; also helps prevent STDs", m: 1, k: ["condom", "std"] }], structure: ["One line."], model: "<p><b>Condoms</b> — besides preventing pregnancy, they help <b>prevent sexually transmitted diseases</b>.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "fission", q: "Plasmodium reproduces by:", o: ["Multiple fission", "Binary fission", "Budding", "Fragmentation"], a: 0, hint: "Many cells.", why: "<b>Multiple fission</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "bud", q: "Yeast reproduces by:", o: ["Budding", "Fragmentation", "Spores only", "Regeneration"], a: 0, hint: "Outgrowth.", why: "<b>Budding</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "flower", q: "After fertilisation, the ovary develops into the:", o: ["Fruit", "Seed", "Embryo", "Flower"], a: 0, hint: "Ripens.", why: "<b>Fruit</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "fission", q: "Which organism shows regeneration?", o: ["Planaria", "Amoeba", "Yeast", "Rhizopus"], a: 0, hint: "Flatworm.", why: "<b>Planaria</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "fert", q: "In humans, fertilisation normally occurs in the:", o: ["Oviduct", "Uterus", "Ovary", "Vagina"], a: 0, hint: "Fallopian tube.", why: "<b>Oviduct</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "health", q: "Which is a bacterial sexually transmitted disease?", o: ["Gonorrhoea", "HIV-AIDS", "Warts", "Malaria"], a: 0, hint: "Bacteria.", why: "<b>Gonorrhoea</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "fission", q: "Leishmania divides in a definite plane because of:", o: ["Its flagellum", "Its cell wall", "Its spores", "Its buds"], a: 0, hint: "Whip-like.", why: "<b>Flagellum</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "flower", q: "Which flower is unisexual?", o: ["Papaya", "Hibiscus", "Mustard", "Rose"], a: 0, hint: "Separate sexes.", why: "<b>Papaya</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "dna", q: "Sexually produced offspring show more variation.", r: "They get DNA from two parents.", a: 0, hint: "Two sources.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "puberty", q: "The testes are located in the scrotum outside the abdomen.", r: "Sperm formation needs a temperature slightly lower than body temperature.", a: 0, hint: "Cooler.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "bud", q: "Banana and orange are usually grown from seeds.", r: "Some plants have lost the ability to produce viable seeds.", a: 3, hint: "Vegetative.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "dna", q: "DNA copying during reproduction is always perfectly accurate.", a: false, hint: "Variations.", why: "False." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "fert", q: "The placenta supplies oxygen to the developing embryo.", a: true, hint: "Supply line.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "health", q: "Prenatal sex determination for selection is illegal in India.", a: true, hint: "Sex ratio.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "fission", q: "Match the organism with its mode of reproduction.", pairs: [["Amoeba", "Binary fission"], ["Spirogyra", "Fragmentation"], ["Hydra", "Budding / regeneration"], ["Rhizopus", "Spore formation"]], hint: "Modes.", why: "Standard pairs." },
    { id: "q16", t: "match", d: "M", m: 4, c: "flower", q: "Match the flower part with its role.", pairs: [["Anther", "Makes pollen"], ["Stigma", "Receives pollen"], ["Ovary", "Contains ovules"], ["Sepal", "Protects bud"]], hint: "Flower.", why: "Standard roles." },
    { id: "q17", t: "match", d: "M", m: 4, c: "health", q: "Match the method with its type.", pairs: [["Condom", "Barrier method"], ["Oral pills", "Hormonal method"], ["Copper-T", "Device in the uterus"], ["Vasectomy", "Surgical method"]], hint: "Contraception.", why: "Standard types." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "flower", q: "Transfer of pollen from anther to stigma is called ______.", acc: ["pollination"], hint: "Pollen.", why: "<b>Pollination</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "puberty", q: "The male hormone made by the testes is ______.", acc: ["testosterone"], hint: "Hormone.", why: "<b>Testosterone</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "bud", q: "In Rhizopus, spores are produced in round structures called ______.", acc: ["sporangia", "sporangium"], hint: "Spore cases.", why: "<b>Sporangia</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "flower", q: "The part of the embryo that develops into the shoot is the ______.", acc: ["plumule"], hint: "Not radicle.", why: "<b>Plumule</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "fert", q: "What is the monthly breakdown of the uterine lining called?", acc: ["menstruation"], hint: "Monthly.", why: "<b>Menstruation</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "health", q: "Name the surgical method in which the oviducts are blocked.", acc: ["tubectomy"], hint: "Tubes.", why: "<b>Tubectomy</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "dna", q: "Why is DNA copying essential for reproduction, and why are variations important?", hint: "Blueprint.", why: "", points: [{ p: "DNA carries information for body design; copied for new cells", m: 1, k: ["information", "copy"] }, { p: "Copying not exact ⇒ variations", m: 1, k: ["variation", "not exact", "not accurate"] }, { p: "Variations help survival in changing environment; evolution", m: 1, k: ["surviv", "evolution"] }], model: "<p>DNA carries the <b>information</b> for making proteins and so for body design; reproduction must <b>copy DNA</b> so that each new cell or organism gets this blueprint.</p><p>Copying is <b>not perfectly exact</b>, so small <b>variations</b> appear. Variations allow some individuals to <b>survive</b> if conditions change (e.g. a rise in temperature) and over time lead to <b>evolution</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "bud", q: "Give three advantages of vegetative propagation and name two artificial methods.", hint: "Layering, grafting.", why: "", points: [{ p: "Earlier flowers and fruits", m: 1, k: ["earlier"] }, { p: "Seedless plants grown; offspring identical", m: 1, k: ["seed", "identical"] }, { p: "Methods: layering, grafting (cuttings)", m: 1, k: ["layering", "grafting"] }], model: "<p>Advantages: (i) plants bear <b>flowers and fruits earlier</b> than those grown from seed; (ii) plants that have <b>lost the ability to make seeds</b> (banana, orange, rose, jasmine) can be grown; (iii) new plants are <b>genetically identical</b> to the parent, keeping good qualities.</p><p>Artificial methods: <b>layering</b> and <b>grafting</b> (also stem cuttings).</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "flower", q: "Draw and describe a longitudinal section of a bisexual flower, and explain pollination and fertilisation.", hint: "Stamen, carpel.", why: "", points: [{ p: "Parts: sepals, petals, stamens (anther, filament), carpel (stigma, style, ovary)", m: 1, k: ["stamen", "carpel", "stigma"] }, { p: "Pollination: anther → stigma; self or cross", m: 1, k: ["pollination", "self", "cross"] }, { p: "Pollen tube grows through style to ovule", m: 1, k: ["pollen tube"] }, { p: "Male germ cell + egg → zygote", m: 1, k: ["zygote"] }], model: "<p>A bisexual flower has <b>sepals</b>, <b>petals</b>, <b>stamens</b> (each an <b>anther</b> on a <b>filament</b>) and a central <b>carpel</b> made of <b>stigma</b>, <b>style</b> and <b>ovary</b> containing <b>ovules</b>.</p><p><b>Pollination</b> is the transfer of pollen from anther to stigma, within the same flower (self) or to another plant (cross), by wind, water or insects. A <b>pollen tube</b> then grows through the style to an ovule, and the <b>male germ cell fuses with the egg</b> to form a <b>zygote</b> — fertilisation.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "puberty", q: "Describe the human female reproductive system and what happens to an egg that is not fertilised.", hint: "Ovary to uterus.", why: "", points: [{ p: "Two ovaries make eggs and hormones; one egg monthly", m: 1, k: ["ovaries", "monthly"] }, { p: "Oviduct carries egg to uterus", m: 1, k: ["oviduct"] }, { p: "Uterus opens via cervix into vagina", m: 1, k: ["uterus", "cervix"] }, { p: "No fertilisation ⇒ lining breaks down: menstruation", m: 1, k: ["menstruation"] }], model: "<p>The system has two <b>ovaries</b> that make eggs and hormones; usually <b>one egg</b> is released each month. It travels through a thin <b>oviduct (fallopian tube)</b> towards the <b>uterus</b>, a muscular, bag-like organ that opens into the vagina through the <b>cervix</b>.</p><p>Each month the uterine lining thickens to receive an embryo. If the egg is <b>not fertilised</b>, the lining breaks down and comes out as blood and mucus — <b>menstruation</b>, lasting about 2–8 days.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "fission", q: "(a) Describe binary fission, multiple fission, fragmentation and regeneration with an example each. (b) Why can complex organisms not reproduce by regeneration? (c) Name one organism that reproduces by budding and one by spores.", hint: "Four methods.", why: "", points: [{ p: "(a) Binary fission: Amoeba/Leishmania", m: 1, k: ["amoeba", "leishmania"] }, { p: "(a) Multiple fission: Plasmodium", m: 1, k: ["plasmodium"] }, { p: "(a) Fragmentation: Spirogyra", m: 1, k: ["spirogyra"] }, { p: "(a) Regeneration: Planaria/Hydra", m: 1, k: ["planaria", "hydra"] }, { p: "(b) Complex organisms have specialised organ systems; cells cannot rebuild all", m: 1, k: ["specialised", "complex", "organ"] }, { p: "(c) Budding: Hydra/yeast; spores: Rhizopus", m: 1, k: ["yeast", "rhizopus"] }], model: "<p>(a) <b>Binary fission</b>: a single cell splits into two — <i>Amoeba</i> in any plane, <i>Leishmania</i> in a definite plane. <b>Multiple fission</b>: one cell divides into many at once — <i>Plasmodium</i>. <b>Fragmentation</b>: a filament breaks into pieces that each grow — <i>Spirogyra</i>. <b>Regeneration</b>: a body piece grows into a whole organism using specialised dividing cells — <i>Planaria</i>, <i>Hydra</i>.</p><p>(b) Complex organisms have <b>highly specialised cells, tissues and organ systems</b>; a single piece cannot rebuild all of these in the right order, so they rely on sexual reproduction.</p><p>(c) <b>Budding</b>: <i>Hydra</i> or yeast. <b>Spores</b>: <i>Rhizopus</i> (bread mould).</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "bud", q: "A farmer wants all his mango trees to bear fruit exactly like his best tree, and quickly. He should use:", o: ["Grafting", "Seeds", "Spores", "Fragmentation"], a: 0, hint: "Vegetative.", why: "<b>Grafting</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "health", q: "A health campaign wants a method that both prevents pregnancy and helps stop the spread of STDs. It should promote:", o: ["Condoms", "Oral pills", "Copper-T", "Tubectomy"], a: 0, hint: "Barrier.", why: "<b>Condoms</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "flower", passage: "A student cuts a Hibiscus flower lengthwise to see its parts.", q: "The flower is:", o: ["Bisexual", "Unisexual", "Male only", "Female only"], a: 0, hint: "Both parts.", why: "<b>Bisexual</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "flower", passage: "Same flower.", q: "The sticky top of the carpel that receives pollen is the:", o: ["Stigma", "Style", "Anther", "Ovary"], a: 0, hint: "Top.", why: "<b>Stigma</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "flower", passage: "Later, the flower forms seeds.", q: "Each seed develops from:", o: ["An ovule", "The ovary wall", "A petal", "The anther"], a: 0, hint: "Inside ovary.", why: "<b>Ovule</b>." }
  ],
  find: {
    mcq: [
      { s: "Copies of DNA are never perfect.", o: ["Source of variation", "Budding", "Pollination", "Menstruation"], a: 0, c: "dna", d: "E", why: "<b>Variation</b>." },
      { s: "Some bacteria survive warmer water.", o: ["Variation aids survival", "Regeneration", "Fertilisation", "Contraception"], a: 0, c: "dna", d: "M", why: "<b>Variation</b>." },
      { s: "One cell splits into two.", o: ["Binary fission", "Multiple fission", "Budding", "Spores"], a: 0, c: "fission", d: "E", why: "<b>Binary fission</b>." },
      { s: "Malaria parasite divides into many cells.", o: ["Multiple fission", "Fragmentation", "Regeneration", "Budding"], a: 0, c: "fission", d: "M", why: "<b>Multiple fission</b>." },
      { s: "A cut flatworm grows two new bodies.", o: ["Regeneration", "Fission", "Spore formation", "Pollination"], a: 0, c: "fission", d: "C", why: "<b>Regeneration</b>." },
      { s: "Filament breaks; each piece grows.", o: ["Fragmentation", "Budding", "Binary fission", "Grafting"], a: 0, c: "fission", d: "C", why: "<b>Fragmentation</b>." },
      { s: "Outgrowth separates from yeast cell.", o: ["Budding", "Fragmentation", "Spores", "Fission"], a: 0, c: "bud", d: "M", why: "<b>Budding</b>." },
      { s: "Leaf-margin buds grow into plants.", o: ["Vegetative propagation (Bryophyllum)", "Pollination", "Spores", "Fission"], a: 0, c: "bud", d: "E", why: "<b>Vegetative</b>." },
      { s: "Black dots on stale bread.", o: ["Sporangia (spore formation)", "Buds", "Seeds", "Pollen"], a: 0, c: "bud", d: "M", why: "<b>Spores</b>." },
      { s: "Pollen moves from anther to stigma.", o: ["Pollination", "Fertilisation", "Germination", "Budding"], a: 0, c: "flower", d: "E", why: "<b>Pollination</b>." },
      { s: "Pollen tube reaches the ovule.", o: ["Fertilisation in plants", "Pollination", "Germination", "Grafting"], a: 0, c: "flower", d: "M", why: "<b>Fertilisation</b>." },
      { s: "Voice cracks and facial hair appear.", o: ["Puberty changes", "Menstruation", "Fertilisation", "Budding"], a: 0, c: "puberty", d: "E", why: "<b>Puberty</b>." },
      { s: "Sperm move through this tube.", o: ["Vas deferens", "Oviduct", "Ureter", "Placenta"], a: 0, c: "puberty", d: "M", why: "<b>Vas deferens</b>." },
      { s: "Disc with villi feeds the embryo.", o: ["Placenta", "Ovary", "Testis", "Cervix"], a: 0, c: "fert", d: "C", why: "<b>Placenta</b>." },
      { s: "Lining sheds when the egg is not fertilised.", o: ["Menstruation", "Implantation", "Pollination", "Puberty"], a: 0, c: "fert", d: "M", why: "<b>Menstruation</b>." },
      { s: "Gonorrhoea, syphilis, warts, HIV.", o: ["Sexually transmitted diseases", "Contraceptives", "Hormones", "Spores"], a: 0, c: "health", d: "E", why: "<b>STDs</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Imperfect DNA copying.", "DNA copying and variation", "dna"], ["Plasmodium.", "Fission, fragmentation and regeneration", "fission"], ["Bryophyllum.", "Budding, vegetative propagation and spores", "bud"], ["Ovary becomes fruit.", "Sexual reproduction in flowering plants", "flower"], ["Placenta.", "Fertilisation, placenta and menstruation", "fert"], ["Condoms.", "Reproductive health", "health"]] }
    ],
    wrong: [
      { stmts: ["Amoeba shows binary fission.", "Plasmodium shows multiple fission.", "Yeast shows fragmentation.", "Planaria shows regeneration."], a: 2, c: "fission", why: "Yeast shows <b>budding</b>." },
      { stmts: ["Ovule becomes seed.", "Ovary becomes fruit.", "Stigma makes pollen.", "Radicle forms the root."], a: 2, c: "flower", why: "The <b>anther</b> makes pollen." },
      { stmts: ["Fertilisation occurs in the oviduct.", "Embryo implants in the uterus.", "The placenta removes wastes.", "Menstruation happens after fertilisation."], a: 3, c: "fert", why: "Menstruation occurs when the egg is <b>not</b> fertilised." }
    ],
    para: [
      { target: "Budding, vegetative propagation and spores", c: "bud", sents: ["A gardener cut a rose stem and buried it in moist soil.", "In a few weeks it grew roots and became a new plant like the parent.", "The garden had a bench.", "Birds chirped."], a: 1, why: "<b>Vegetative propagation</b>." },
      { target: "Sexual reproduction in flowering plants", c: "flower", sents: ["Bees visited a field of mustard flowers.", "They carried pollen from one flower's anthers to another flower's stigma.", "The farmer smiled.", "The sky was clear."], a: 1, why: "<b>Pollination</b>." },
      { target: "Fission, fragmentation and regeneration", c: "fission", sents: ["A biology student cut a Planaria into pieces.", "Each piece grew into a complete worm within days.", "The lab was cool.", "Her friend took photos."], a: 1, why: "<b>Regeneration</b>." }
    ],
    explain: [
      { s: "Species with variation survive change better.", o: ["Some variants suit new conditions", "All die equally", "Variation stops growth", "DNA is not copied"], a: 0, c: "dna", why: "<b>Some variants fit</b>." },
      { s: "Complex animals cannot regenerate a whole body.", o: ["They have highly specialised organ systems", "They have no cells", "They reproduce by spores", "They lack DNA"], a: 0, c: "fission", why: "<b>Specialisation</b>." },
      { s: "Bananas are grown from suckers.", o: ["They have lost the ability to make viable seeds", "Seeds are poisonous", "They need spores", "They are unisexual"], a: 0, c: "bud", why: "<b>No viable seeds</b>." },
      { s: "The placenta has villi.", o: ["To give a large surface for exchange", "To make hormones only", "To store sperm", "To produce eggs"], a: 0, c: "fert", why: "<b>Surface area</b>." }
    ]
  }
});
