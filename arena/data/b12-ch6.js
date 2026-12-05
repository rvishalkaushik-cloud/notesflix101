/* Revision Arena · Class XII Biology · Chapter 6 · Evolution (rationalised syllabus). Original cases; every Hardy–Weinberg number recomputed. */
NFArena.register({
  id: "b12-ch6", cls: "XII", subject: "Biology", unit: "Chapter", num: "6",
  title: "Evolution",
  tagline: "Origin of life and Miller's experiment, evidences of evolution, adaptive radiation, Darwin's natural selection, mutation, Hardy–Weinberg equilibrium and its disturbing factors, a brief history of life and the story of human evolution.",
  notesLink: "../#b12-ch6",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Biology hard: about 4 pages. Evidences, theories, Hardy–Weinberg and human evolution as tables, solved questions (incl. a 5-mark one), MCQs and practice. Free to view, print and download as PDF.", url:"print/b12-ch6-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: Hardy–Weinberg numericals, selection graphs, divergent vs convergent evolution, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/b12-ch6-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    origin: { n: "Origin of life and Miller's experiment", s: "origin" },
    evid: { n: "Evidences of evolution", s: "origin" },
    adapt: { n: "Adaptive radiation and convergent evolution", s: "theory" },
    select: { n: "Darwin's theory and natural selection", s: "theory" },
    mutat: { n: "Mutation theory (de Vries) and Lamarck", s: "theory" },
    hw: { n: "Hardy–Weinberg principle", s: "hw" },
    factors: { n: "Factors affecting Hardy–Weinberg equilibrium", s: "hw" },
    history: { n: "Brief history of life", s: "human" },
    human: { n: "Origin and evolution of man", s: "human" }
  },
  overview: {
    text: "Life arose about <b>4 billion years</b> ago from non-living molecules (<b>Oparin and Haldane</b>); <b>Miller</b> made amino acids in a flask that imitated the early Earth. Fossils, <b>homologous</b> and <b>analogous</b> organs, biochemistry and observed changes such as <b>industrial melanism</b> are evidence of evolution. <b>Darwin</b> explained it by <b>natural selection</b> of variations; <b>de Vries</b> stressed sudden <b>mutations</b>. In an unchanging population allele frequencies stay fixed (<b>Hardy–Weinberg</b>, p² + 2pq + q² = 1); gene flow, drift, mutation, recombination and selection disturb this balance. Humans evolved in Africa through <b>Australopithecus, Homo habilis, H. erectus</b> to <b>Homo sapiens</b>.",
    points: [
      "Homologous organs ⇒ divergent evolution; analogous organs ⇒ convergent evolution.",
      "Darwin's finches and Australian marsupials show adaptive radiation.",
      "p + q = 1 and p² + 2pq + q² = 1.",
      "Brain size: H. habilis 650–800 cc, H. erectus ~900 cc, Neanderthal ~1400 cc."
    ],
    map: {
      center: "Evolution",
      branches: [
        { t: "Origin", c: ["Oparin–Haldane", "Miller 1953", "Fossils", "Homology"] },
        { t: "Theories", c: ["Lamarck", "Darwin", "de Vries", "Adaptive radiation"] },
        { t: "Populations", c: ["Hardy–Weinberg", "Gene flow, drift", "Founder effect", "3 types of selection"] },
        { t: "History", c: ["Lobefins → amphibians", "Dinosaurs", "Dryopithecus", "Homo sapiens"] }
      ]
    }
  },
  sections: [
    {
      id: "origin", title: "Origin of life and evidences", sub: "How we know life changed", icon: "🌋", color: "#2F6BFF",
      quick: [
        "Earth formed about <b>4.5 billion years</b> ago; life appeared roughly <b>4 billion years</b> ago. Theories of <b>special creation</b> and <b>spontaneous generation</b> were rejected (Louis Pasteur showed life comes only from pre-existing life).",
        "<b>Oparin and Haldane</b>: the first life came from non-living organic molecules (chemical evolution) in a reducing atmosphere.",
        "<b>S. L. Miller</b> (1953): CH₄, H₂, NH₃ and water vapour at 800 °C with electric discharge in a closed flask formed <b>amino acids</b>.",
        "<b>Palaeontology</b>: fossils in rock layers of different ages show that life forms changed over time.",
        "<b>Homologous organs</b> (same structure, different function: forelimbs of whale, bat, cheetah, human; thorn of <i>Bougainvillea</i> and tendril of <i>Cucurbita</i>) ⇒ <b>divergent evolution</b>. <b>Analogous organs</b> (same function, different structure: wings of butterfly and bird, eyes of octopus and mammals, potato and sweet potato) ⇒ <b>convergent evolution</b>.",
        "Evolution seen in action: <b>industrial melanism</b> in peppered moths (dark moths rose after soot darkened tree trunks), and resistance to <b>antibiotics, herbicides and pesticides</b> — anthropogenic evolution."
      ],
      cards: [
        { t: "Organ hook", tag: "hook", b: "<p><b>“HOmologous = same Origin; ANalogous = same ActioN.”</b></p>" }
      ],
      exam: ["Give two examples each of homologous and analogous organs.", "Explain industrial melanism as evidence of natural selection."]
    },
    {
      id: "theory", title: "Theories and adaptive radiation", sub: "Why life changes", icon: "🐦", color: "#12B5A6",
      quick: [
        "<b>Lamarck</b>: use and disuse of organs; acquired characters are inherited (giraffe's neck). Not accepted, as acquired traits do not pass to offspring.",
        "<b>Darwin</b> (with <b>Wallace</b>): variations exist; populations overproduce; resources are limited; individuals best suited survive and reproduce more — <b>natural selection</b>. Fitness means <b>reproductive fitness</b>.",
        "<b>Hugo de Vries</b> (evening primrose, <i>Oenothera</i>): large sudden <b>mutations</b> cause evolution (<b>saltation</b>); Darwin's variations were small and directional.",
        "<b>Adaptive radiation</b>: many forms evolving from one ancestor in a region, spreading into new habitats. <b>Darwin's finches</b> (Galápagos) evolved different beaks; <b>Australian marsupials</b> radiated from one stock.",
        "More than one adaptive radiation in an isolated area ⇒ <b>convergent evolution</b>: placental mammals in Australia look like matching marsupials (placental wolf and Tasmanian wolf).",
        "Key idea: nature <b>selects</b> from variation that already exists; it does not create a trait because an organism needs it."
      ],
      cards: [
        { t: "Darwin in one line", tag: "hook", b: "<p><b>“Vary, overproduce, struggle, survive, reproduce.”</b></p>" }
      ],
      exam: ["Contrast Darwin's and de Vries's views of variation.", "Explain adaptive radiation with Darwin's finches."]
    },
    {
      id: "hw", title: "Hardy–Weinberg and its disturbers", sub: "Evolution in numbers", icon: "⚖️", color: "#FF8A1F",
      quick: [
        "<b>Hardy–Weinberg principle</b>: allele frequencies in a population stay <b>constant</b> from generation to generation if nothing disturbs them (genetic equilibrium).",
        "For alleles A (frequency p) and a (q): <b>p + q = 1</b>; genotype frequencies <b>p² (AA) + 2pq (Aa) + q² (aa) = 1</b>.",
        "Five factors disturb it: <b>gene migration (gene flow)</b>, <b>genetic drift</b>, <b>mutation</b>, <b>genetic recombination</b> and <b>natural selection</b>. A change in allele frequency = <b>evolution</b>.",
        "<b>Genetic drift</b>: chance change in allele frequency, strongest in small populations. When a small group founds a new population with different frequencies it is the <b>founder effect</b>.",
        "Natural selection can be <b>stabilising</b> (more individuals near the mean), <b>directional</b> (one extreme favoured) or <b>disruptive</b> (both extremes favoured).",
        "Mutation and recombination add new variation; selection decides which variants increase."
      ],
      cards: [
        { t: "Worked: carriers", tag: "numerical", b: "<p>16% show a recessive trait ⇒ q² = 0.16, <b>q = 0.4</b>, p = 0.6. Carriers 2pq = 2 × 0.6 × 0.4 = <b>0.48</b> (48%).</p>" },
        { t: "Worked: rare allele", tag: "numerical", b: "<p>1 in 100 is aa ⇒ q = 0.1, p = 0.9 ⇒ AA = 0.81, Aa = 0.18, aa = 0.01 (total 1.00).</p>" }
      ],
      exam: ["Find p, q and 2pq from a given q².", "Name the five factors and explain founder effect."]
    },
    {
      id: "human", title: "History of life and human evolution", sub: "From oceans to us", icon: "🦴", color: "#7B4DFF",
      quick: [
        "First cellular forms appeared about <b>2000 million years</b> ago. Invertebrates arose by about 500 million years ago; jawless fish ~350 mya.",
        "<b>Lobefins</b> (e.g. the <b>coelacanth</b>, found off South Africa in 1938) gave rise to the first <b>amphibians</b>; amphibians gave rise to <b>reptiles</b>, which laid shelled eggs.",
        "About <b>200 mya</b> reptiles dominated, including dinosaurs (e.g. <i>Tyrannosaurus</i>); dinosaurs disappeared about <b>65 mya</b>. Mammals, birds and flowering plants then spread.",
        "About <b>15 mya</b>: <b>Dryopithecus</b> (more ape-like) and <b>Ramapithecus</b> (more man-like). About <b>2 mya</b>: <b>Australopithecines</b> on East African grasslands, using stone weapons, eating fruit.",
        "<b>Homo habilis</b> (first human-like, 650–800 cc brain, probably no meat) → <b>Homo erectus</b> (~1.5 mya, ~900 cc, ate meat) → <b>Neanderthal man</b> (1400 cc, 1,00,000–40,000 years ago, buried the dead).",
        "<b>Homo sapiens</b> arose in Africa and spread across continents; modern humans appeared during the ice age (75,000–10,000 years ago). Cave art ~18,000 years ago; agriculture ~10,000 years ago."
      ],
      cards: [
        { t: "Brain-size ladder", tag: "numerical", b: "<p>650–800 cc (habilis) → 900 cc (erectus) → 1400 cc (Neanderthal).</p>" }
      ],
      exam: ["Arrange hominids in order with brain size.", "Trace the origin of amphibians from lobefins."]
    }
  ],
  flashcards: [
    { k: "Scientist", c: "origin", q: "Who proposed chemical origin of life?", a: "Oparin and Haldane." },
    { k: "Experiment", c: "origin", q: "What did Miller's experiment produce?", a: "Amino acids." },
    { k: "Gases", c: "origin", q: "Gases in Miller's flask?", a: "CH₄, H₂, NH₃ and water vapour." },
    { k: "Organs", c: "evid", q: "Homologous organs indicate?", a: "Divergent evolution." },
    { k: "Organs", c: "evid", q: "Analogous organs indicate?", a: "Convergent evolution." },
    { k: "Example", c: "evid", q: "Example of anthropogenic evolution?", a: "Antibiotic or herbicide resistance." },
    { k: "Example", c: "adapt", q: "Classic example of adaptive radiation?", a: "Darwin's finches (Galápagos)." },
    { k: "Example", c: "adapt", q: "Convergent pair in Australia?", a: "Placental wolf and Tasmanian (marsupial) wolf." },
    { k: "Term", c: "select", q: "Darwinian fitness means?", a: "Reproductive fitness." },
    { k: "Scientist", c: "select", q: "Who reached Darwin's conclusion independently?", a: "Alfred Wallace." },
    { k: "Theory", c: "mutat", q: "Plant studied by de Vries?", a: "Evening primrose (Oenothera)." },
    { k: "Theory", c: "mutat", q: "Lamarck's idea?", a: "Use and disuse; inheritance of acquired characters." },
    { k: "Formula", c: "hw", q: "Hardy–Weinberg genotype equation?", a: "p² + 2pq + q² = 1." },
    { k: "Factor", c: "factors", q: "Chance change of allele frequency?", a: "Genetic drift." },
    { k: "Factor", c: "factors", q: "Founder effect?", a: "Drift when a small group starts a new population." },
    { k: "Fish", c: "history", q: "Living lobefin discovered in 1938?", a: "Coelacanth." },
    { k: "Hominid", c: "human", q: "Brain size of Homo erectus?", a: "About 900 cc." },
    { k: "Hominid", c: "human", q: "Which hominid buried its dead?", a: "Neanderthal man." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A flask of early Earth",
      text: "<p>A science club sets up a sealed flask with methane, ammonia, hydrogen and water vapour, heats it and passes electric sparks through it for a week.</p>",
      qs: [
        { q: "Whose experiment is this, and what will they find?", m: 2, type: "Origin", c: "origin", hint: "1953.", points: [{ p: "S. L. Miller's experiment", m: 1, k: ["miller"] }, { p: "Amino acids (simple organic molecules) form", m: 1, k: ["amino acids", "organic"] }], structure: ["Name, result."], model: "<p>It repeats <b>S. L. Miller's</b> 1953 experiment. Simple organic molecules such as <b>amino acids</b> form.</p>" },
        { q: "Which hypothesis does it support?", m: 1, type: "Hypothesis", c: "origin", hint: "Chemical evolution.", points: [{ p: "Oparin–Haldane chemical evolution", m: 1, k: ["oparin", "haldane", "chemical evolution"] }], structure: ["One line."], model: "<p>It supports <b>Oparin and Haldane's</b> idea of <b>chemical evolution</b>: life's molecules formed from non-living matter.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Arms and wings",
      text: "<p>A student compares a bat's wing, a whale's flipper and her own arm, then a bird's wing and a butterfly's wing.</p>",
      qs: [
        { q: "Classify the two groups of organs.", m: 2, type: "Evidence", c: "evid", hint: "Structure vs function.", points: [{ p: "Bat wing, flipper, arm: homologous", m: 1, k: ["homologous"] }, { p: "Bird and butterfly wings: analogous", m: 1, k: ["analogous"] }], structure: ["Group 1, group 2."], model: "<p>Bat wing, whale flipper and human arm share the same bone plan but do different jobs: <b>homologous</b>. Bird and butterfly wings do the same job with different structures: <b>analogous</b>.</p>" },
        { q: "What type of evolution does each group show?", m: 1, type: "Pattern", c: "evid", hint: "Divergent/convergent.", points: [{ p: "Homologous ⇒ divergent; analogous ⇒ convergent", m: 1, k: ["divergent", "convergent"] }], structure: ["One line."], model: "<p>Homologous organs show <b>divergent</b> evolution; analogous organs show <b>convergent</b> evolution.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Moths on dark trees",
      text: "<p>In an industrial region, records show that light-coloured moths outnumbered dark ones before factories came. Decades later, when soot had darkened tree trunks, dark moths were far more common.</p>",
      qs: [
        { q: "Explain the change using natural selection.", m: 2, type: "Selection", c: "select", hint: "Predators.", points: [{ p: "Dark moths camouflaged on dark trunks; birds ate light ones", m: 1, k: ["camouflag", "predator", "birds"] }, { p: "Dark moths survived and reproduced more", m: 1, k: ["survive", "reproduce"] }], structure: ["Cause, outcome."], model: "<p>On soot-darkened trunks the <b>dark moths were hidden</b> from birds while light ones were eaten. Dark moths <b>survived and reproduced more</b>, so their proportion rose.</p>" },
        { q: "What type of selection is this, and was the dark form newly created?", m: 2, type: "Type", c: "select", hint: "One extreme.", points: [{ p: "Directional selection", m: 1, k: ["directional"] }, { p: "No: dark moths existed before; selection changed their frequency", m: 1, k: ["existed", "already", "frequency"] }], structure: ["Type, reason."], model: "<p><b>Directional selection</b>. The dark form was not created by soot; it <b>already existed</b> in small numbers, and selection only raised its frequency.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Counting carriers",
      text: "<p>In a village of 2,000 people at Hardy–Weinberg equilibrium, 9% show a recessive trait (aa).</p>",
      qs: [
        { q: "Find p and q.", m: 2, type: "Hardy–Weinberg", c: "hw", hint: "q² = 0.09.", points: [{ p: "q = √0.09 = 0.3", m: 1, k: ["0.3"] }, { p: "p = 1 − 0.3 = 0.7", m: 1, k: ["0.7"] }], structure: ["q, p."], model: "<p>q² = 0.09 ⇒ <b>q = 0.3</b>; p = 1 − q = <b>0.7</b>.</p>" },
        { q: "How many people are expected to be carriers (Aa)?", m: 2, type: "Numerical", c: "hw", hint: "2pq.", points: [{ p: "2pq = 2 × 0.7 × 0.3 = 0.42", m: 1, k: ["0.42", "42"] }, { p: "0.42 × 2000 = 840", m: 1, k: ["840"] }], structure: ["2pq, count."], model: "<p>2pq = 2 × 0.7 × 0.3 = <b>0.42</b>; carriers = 0.42 × 2000 = <b>840</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "An island colony",
      text: "<p>A storm carries 12 lizards from a large mainland population to an empty island. On the mainland a rare tail colour has frequency 0.02; by chance, 3 of the 12 colonists carry it. Generations later the island population differs clearly from the mainland.</p>",
      qs: [
        { q: "Name and explain the process that made the island different.", m: 3, type: "Factors", c: "factors", hint: "Small group.", points: [{ p: "Founder effect (a kind of genetic drift)", m: 1, k: ["founder"] }, { p: "Small sample has different allele frequencies by chance", m: 1, k: ["chance", "small"] }, { p: "New population grows with these frequencies; Hardy–Weinberg balance disturbed", m: 1, k: ["frequenc", "disturb", "equilibrium"] }], structure: ["Name, cause, effect."], model: "<p>This is the <b>founder effect</b>, a kind of <b>genetic drift</b>. The 12 colonists were a <b>small, chance sample</b>, so their allele frequencies differed from the mainland's (the rare colour was much more common among them).</p><p>The island population grew from these founders, so it carries the new frequencies; the original <b>Hardy–Weinberg equilibrium is disturbed</b>, which is evolution.</p>" },
        { q: "Name two other factors that could change allele frequencies on the island.", m: 1, type: "Recall", c: "factors", hint: "Five factors.", points: [{ p: "Any two: gene flow, mutation, recombination, natural selection", m: 1, k: ["gene flow", "mutation", "recombination", "selection", "migration"] }], structure: ["Two names."], model: "<p>Any two of: <b>gene flow</b> (if more lizards arrive), <b>mutation</b>, <b>genetic recombination</b>, <b>natural selection</b>.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "origin", q: "Miller's experiment produced:", o: ["Amino acids", "Nucleic acids", "Living cells", "Proteins"], a: 0, hint: "Simple molecules.", why: "<b>Amino acids</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "evid", q: "Thorn of Bougainvillea and tendril of Cucurbita are:", o: ["Homologous organs", "Analogous organs", "Vestigial organs", "Fossils"], a: 0, hint: "Same origin.", why: "<b>Homologous</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "adapt", q: "Darwin's finches illustrate:", o: ["Adaptive radiation", "Industrial melanism", "Founder effect only", "Saltation"], a: 0, hint: "Galápagos.", why: "<b>Adaptive radiation</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "mutat", q: "de Vries based his mutation theory on:", o: ["Evening primrose", "Pea", "Fruit fly", "Snapdragon"], a: 0, hint: "Oenothera.", why: "<b>Evening primrose</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "human", q: "The brain capacity of Homo habilis was about:", o: ["650–800 cc", "900 cc", "1400 cc", "350 cc"], a: 0, hint: "Smallest Homo.", why: "<b>650–800 cc</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "evid", q: "Eyes of octopus and mammals are an example of:", o: ["Convergent evolution", "Divergent evolution", "Adaptive radiation", "Genetic drift"], a: 0, hint: "Analogous.", why: "<b>Convergent</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "hw", q: "If q² = 0.25 in a population at equilibrium, the frequency of heterozygotes is:", o: ["0.50", "0.25", "0.75", "0.05"], a: 0, hint: "q = p = 0.5.", why: "2 × 0.5 × 0.5 = <b>0.50</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "factors", q: "Selection favouring both extremes of a trait is:", o: ["Disruptive selection", "Stabilising selection", "Directional selection", "Genetic drift"], a: 0, hint: "Two peaks.", why: "<b>Disruptive</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "select", q: "Antibiotic-resistant bacteria increase when antibiotics are overused.", r: "Antibiotics select resistant variants already present in the population.", a: 0, hint: "Selection.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "adapt", q: "Australian placental and marsupial wolves look alike.", r: "They evolved by convergent evolution in similar habitats.", a: 0, hint: "Convergence.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "mutat", q: "Lamarck's theory is accepted today.", r: "Lamarck proposed inheritance of acquired characters.", a: 3, hint: "Rejected.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "factors", q: "Genetic drift has a stronger effect in small populations.", a: true, hint: "Chance.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "human", q: "Neanderthal man buried the dead.", a: true, hint: "Rituals.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "hw", q: "In Hardy–Weinberg equilibrium, allele frequencies change every generation.", a: false, hint: "Constant.", why: "False." },
    { id: "q15", t: "match", d: "E", m: 4, c: "mutat", q: "Match the scientist with the idea.", pairs: [["Lamarck", "Use and disuse of organs"], ["Darwin", "Natural selection"], ["de Vries", "Saltation by mutation"], ["Oparin", "Chemical origin of life"]], hint: "Theories.", why: "Standard pairs." },
    { id: "q16", t: "match", d: "M", m: 4, c: "human", q: "Match the hominid with its feature.", pairs: [["Ramapithecus", "More man-like, ~15 mya"], ["Australopithecus", "Stone weapons, East African grasslands"], ["Homo erectus", "~900 cc, ate meat"], ["Neanderthal man", "~1400 cc, buried dead"]], hint: "Ladder.", why: "Standard features." },
    { id: "q17", t: "match", d: "M", m: 4, c: "factors", q: "Match the term with its meaning.", pairs: [["Gene flow", "Alleles move with migrants"], ["Genetic drift", "Chance change in allele frequency"], ["Founder effect", "Few colonists start a population"], ["Stabilising selection", "Mean value favoured"]], hint: "Disturbers.", why: "Standard meanings." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "evid", q: "Rise of dark peppered moths in polluted areas is called industrial ______.", acc: ["melanism"], hint: "Dark pigment.", why: "<b>Melanism</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "hw", q: "In the Hardy–Weinberg equation, 2pq gives the frequency of ______.", acc: ["heterozygotes", "heterozygous", "aa", "carriers", "heterozygote"], hint: "Aa.", why: "<b>Heterozygotes</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "history", q: "The first amphibians evolved from ______ fish.", acc: ["lobefin", "lobefins", "lobe-finned", "lobe finned"], hint: "Coelacanth.", why: "<b>Lobefin</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "hw", q: "If 4% of a population is aa, the frequency of allele A is ______.", acc: ["0.8"], hint: "q = 0.2.", why: "<b>0.8</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "select", q: "What does 'fitness' mean in Darwin's theory?", acc: ["reproductive fitness", "reproductive"], hint: "Offspring.", why: "<b>Reproductive fitness</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "history", q: "Name the living lobefin fish found in 1938.", acc: ["coelacanth"], hint: "South Africa.", why: "<b>Coelacanth</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "evid", q: "Distinguish homologous and analogous organs with examples, and name the evolution each shows.", hint: "Origin vs function.", why: "", points: [{ p: "Homologous: same origin/structure, different function (forelimbs)", m: 1, k: ["same origin", "forelimb", "homologous"] }, { p: "Analogous: same function, different structure (wings of bird, butterfly)", m: 1, k: ["same function", "analogous", "wing"] }, { p: "Homologous ⇒ divergent; analogous ⇒ convergent", m: 1, k: ["divergent", "convergent"] }], model: "<p><b>Homologous organs</b> have the same basic structure and origin but different functions, e.g. forelimbs of whale, bat, cheetah and human. They show <b>divergent evolution</b>.</p><p><b>Analogous organs</b> perform the same function but differ in structure and origin, e.g. wings of a bird and a butterfly, or potato (stem) and sweet potato (root). They show <b>convergent evolution</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "factors", q: "Explain the three types of natural selection with a graph-style description.", hint: "Mean, one end, both ends.", why: "", points: [{ p: "Stabilising: more individuals near the mean; peak narrows", m: 1, k: ["stabilis", "mean"] }, { p: "Directional: one extreme favoured; peak shifts", m: 1, k: ["directional", "shift"] }, { p: "Disruptive: both extremes favoured; two peaks", m: 1, k: ["disruptive", "two peaks", "both"] }], model: "<p>(i) <b>Stabilising</b>: individuals with the mean value are favoured; the curve becomes taller and narrower around the mean. (ii) <b>Directional</b>: one extreme is favoured; the peak <b>shifts</b> that way (dark moths). (iii) <b>Disruptive</b>: both extremes are favoured over the mean; the curve splits into <b>two peaks</b>.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "select", q: "State the main points of Darwin's theory of natural selection.", hint: "Five steps.", why: "", points: [{ p: "Variation exists among individuals and is heritable", m: 1, k: ["variation"] }, { p: "Overproduction, limited resources ⇒ struggle for existence", m: 1, k: ["overproduc", "struggle"] }, { p: "Fittest (best adapted) survive and reproduce more", m: 1, k: ["survive", "reproduce", "fittest"] }, { p: "Over generations, new forms arise (branching descent)", m: 1, k: ["generations", "new species", "branching"] }], model: "<p>(i) Individuals <b>vary</b>, and much variation is heritable. (ii) Populations <b>overproduce</b> while resources are limited, so there is a <b>struggle for existence</b>.</p><p>(iii) Individuals with useful variations <b>survive and reproduce more</b> — they have greater reproductive fitness. (iv) Over many generations such changes build up and <b>new kinds of organisms</b> arise (branching descent).</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "hw", q: "In a population of 500 at equilibrium, 20 individuals are aa. Find p, q and the expected numbers of AA and Aa.", hint: "q² = 0.04.", why: "", points: [{ p: "q² = 20/500 = 0.04 ⇒ q = 0.2", m: 1, k: ["0.04", "0.2"] }, { p: "p = 0.8", m: 1, k: ["0.8"] }, { p: "AA = 0.64 × 500 = 320", m: 1, k: ["320"] }, { p: "Aa = 0.32 × 500 = 160", m: 1, k: ["160"] }], model: "<p>q² = 20/500 = 0.04 ⇒ <b>q = 0.2</b>, <b>p = 0.8</b>.</p><p>AA = p² × 500 = 0.64 × 500 = <b>320</b>; Aa = 2pq × 500 = 0.32 × 500 = <b>160</b>; aa = 20. Check: 320 + 160 + 20 = 500.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "human", q: "(a) Trace human evolution from Dryopithecus to Homo sapiens. (b) Give the brain size of three hominids. (c) Mention two cultural milestones of modern humans.", hint: "15 mya → ice age.", why: "", points: [{ p: "(a) Dryopithecus (ape-like) and Ramapithecus (man-like) ~15 mya", m: 1, k: ["dryopithecus", "ramapithecus"] }, { p: "(a) Australopithecines ~2 mya, East Africa", m: 1, k: ["australopith"] }, { p: "(a) H. habilis → H. erectus (~1.5 mya) → Neanderthal → H. sapiens (Africa)", m: 1, k: ["habilis", "erectus", "sapiens"] }, { p: "(b) habilis 650–800 cc; erectus ~900 cc", m: 1, k: ["650", "900"] }, { p: "(b) Neanderthal ~1400 cc", m: 1, k: ["1400"] }, { p: "(c) Cave art ~18,000 years; agriculture ~10,000 years", m: 1, k: ["cave", "agriculture"] }], model: "<p>(a) About <b>15 mya</b> lived <b>Dryopithecus</b> (more ape-like) and <b>Ramapithecus</b> (more man-like). About <b>2 mya</b> <b>Australopithecines</b> lived on East African grasslands, hunting with stone weapons. Then came <b>Homo habilis</b>, the first human-like being, then <b>Homo erectus</b> (~1.5 mya), then <b>Neanderthal man</b> in the Near East and Central Asia (1,00,000–40,000 years ago). <b>Homo sapiens</b> arose in Africa and spread across continents, with modern humans appearing in the ice age (75,000–10,000 years ago).</p><p>(b) <b>H. habilis</b> 650–800 cc; <b>H. erectus</b> about 900 cc; <b>Neanderthal</b> about 1400 cc.</p><p>(c) <b>Prehistoric cave art</b> about 18,000 years ago; <b>agriculture</b> and settled life about 10,000 years ago.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "select", q: "Farmers spray the same weedicide for years, and it slowly stops working. The best explanation is:", o: ["Resistant weeds were selected and multiplied", "Weeds learned to resist", "The weedicide created new genes on purpose", "Soil absorbed the weedicide"], a: 0, hint: "Selection of existing variants.", why: "<b>Selection of resistant variants</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "factors", q: "A new highway splits a forest so frogs on the two sides can no longer meet. This mainly stops:", o: ["Gene flow", "Mutation", "Photosynthesis", "Recombination within each frog"], a: 0, hint: "Migration.", why: "<b>Gene flow</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "hw", passage: "In a plant population at equilibrium, 1% of plants have white flowers (aa).", q: "The value of q is:", o: ["0.1", "0.01", "0.9", "0.5"], a: 0, hint: "√0.01.", why: "<b>0.1</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "hw", passage: "Same population.", q: "The frequency of heterozygous plants is:", o: ["0.18", "0.81", "0.09", "0.01"], a: 0, hint: "2 × 0.9 × 0.1.", why: "<b>0.18</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "hw", passage: "The population has 10,000 plants.", q: "The expected number of AA plants is:", o: ["8100", "1800", "9000", "100"], a: 0, hint: "0.81 × 10,000.", why: "<b>8100</b>." }
  ],
  find: {
    mcq: [
      { s: "Amino acids made in a sparking flask.", o: ["Miller's experiment", "Hershey–Chase", "Industrial melanism", "Founder effect"], a: 0, c: "origin", d: "E", why: "<b>Miller</b>." },
      { s: "Life arose from non-living organic molecules.", o: ["Chemical evolution (Oparin–Haldane)", "Special creation", "Spontaneous generation", "Saltation"], a: 0, c: "origin", d: "M", why: "<b>Chemical evolution</b>." },
      { s: "Same bones, different jobs.", o: ["Homologous organs", "Analogous organs", "Vestigial organs", "Fossils"], a: 0, c: "evid", d: "E", why: "<b>Homologous</b>." },
      { s: "Dark moths rose on sooty trees.", o: ["Industrial melanism", "Adaptive radiation", "Genetic drift", "Mutation theory"], a: 0, c: "evid", d: "M", why: "<b>Industrial melanism</b>." },
      { s: "Many beak shapes from one ancestor.", o: ["Adaptive radiation", "Convergent evolution", "Gene flow", "Lamarckism"], a: 0, c: "adapt", d: "E", why: "<b>Adaptive radiation</b>." },
      { s: "Unrelated animals in similar habitats look alike.", o: ["Convergent evolution", "Divergent evolution", "Genetic drift", "Saltation"], a: 0, c: "adapt", d: "M", why: "<b>Convergent</b>." },
      { s: "Best-adapted individuals leave more offspring.", o: ["Natural selection", "Mutation", "Gene flow", "Lamarckism"], a: 0, c: "select", d: "C", why: "<b>Natural selection</b>." },
      { s: "Big, sudden changes cause new species.", o: ["Mutation theory (saltation)", "Natural selection", "Use and disuse", "Gene flow"], a: 0, c: "mutat", d: "M", why: "<b>de Vries</b>." },
      { s: "Giraffe's neck lengthened by stretching.", o: ["Lamarck's use and disuse", "Natural selection", "Mutation", "Drift"], a: 0, c: "mutat", d: "E", why: "<b>Lamarck</b>." },
      { s: "p² + 2pq + q² = 1.", o: ["Hardy–Weinberg principle", "Chargaff's rule", "Mendel's law", "Miller's result"], a: 0, c: "hw", d: "M", why: "<b>Hardy–Weinberg</b>." },
      { s: "Allele frequencies stay fixed with no disturbance.", o: ["Genetic equilibrium", "Genetic drift", "Founder effect", "Selection"], a: 0, c: "hw", d: "M", why: "<b>Equilibrium</b>." },
      { s: "A few colonists carry unusual allele frequencies.", o: ["Founder effect", "Gene flow", "Stabilising selection", "Mutation"], a: 0, c: "factors", d: "C", why: "<b>Founder effect</b>." },
      { s: "Migrants bring new alleles.", o: ["Gene flow", "Genetic drift", "Saltation", "Homology"], a: 0, c: "factors", d: "E", why: "<b>Gene flow</b>." },
      { s: "Coelacanth and the first land vertebrates.", o: ["Lobefins → amphibians", "Reptiles → birds", "Dinosaurs → mammals", "Fish → insects"], a: 0, c: "history", d: "M", why: "<b>Lobefins</b>." },
      { s: "About 1400 cc brain, buried dead.", o: ["Neanderthal man", "Homo habilis", "Australopithecus", "Ramapithecus"], a: 0, c: "human", d: "C", why: "<b>Neanderthal</b>." },
      { s: "First human-like being, 650–800 cc.", o: ["Homo habilis", "Homo erectus", "Homo sapiens", "Dryopithecus"], a: 0, c: "human", d: "E", why: "<b>H. habilis</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Sparks in a flask.", "Origin of life and Miller's experiment", "origin"], ["Whale flipper, bat wing.", "Evidences of evolution", "evid"], ["Darwin's finches.", "Adaptive radiation and convergent evolution", "adapt"], ["Reproductive fitness.", "Darwin's theory and natural selection", "select"], ["p² + 2pq + q².", "Hardy–Weinberg principle", "hw"], ["Homo erectus, 900 cc.", "Origin and evolution of man", "human"]] }
    ],
    wrong: [
      { stmts: ["Bird and butterfly wings are analogous.", "Forelimbs of whale and bat are homologous.", "Analogous organs show divergent evolution.", "Industrial melanism shows natural selection."], a: 2, c: "evid", why: "Analogous organs show <b>convergent</b> evolution." },
      { stmts: ["p + q = 1.", "2pq is the heterozygote frequency.", "Drift is weaker in small populations.", "Gene flow disturbs equilibrium."], a: 2, c: "factors", why: "Drift is <b>stronger</b> in small populations." },
      { stmts: ["H. habilis: 650–800 cc.", "H. erectus: about 900 cc.", "Neanderthal: about 400 cc.", "H. sapiens arose in Africa."], a: 2, c: "human", why: "Neanderthal: about <b>1400 cc</b>." }
    ],
    para: [
      { target: "Adaptive radiation and convergent evolution", c: "adapt", sents: ["A naturalist visited a group of islands.", "Small birds there had many beak shapes, all evolved from one seed-eating ancestor.", "The boat was slow.", "It was very hot."], a: 1, why: "<b>Adaptive radiation</b>." },
      { target: "Factors affecting Hardy–Weinberg equilibrium", c: "factors", sents: ["A flood stranded a few deer on a hill.", "Their small group, by chance, carried a rare coat allele, which became common in later generations.", "The hill had grass.", "Rain stopped after a week."], a: 1, why: "<b>Founder effect / drift</b>." },
      { target: "Brief history of life", c: "history", sents: ["A museum guide pointed at a fossil.", "She explained how lobe-finned fish crawled onto land and gave rise to the first amphibians.", "The museum shop was busy.", "Tickets were cheap."], a: 1, why: "<b>History of life</b>." }
    ],
    explain: [
      { s: "Bacteria become resistant after heavy antibiotic use.", o: ["Resistant variants are selected", "Antibiotics create resistance genes", "Bacteria learn", "Antibiotics expire"], a: 0, c: "select", why: "<b>Selection</b>." },
      { s: "A small isolated population differs from its parent population.", o: ["Genetic drift / founder effect", "Hardy–Weinberg equilibrium", "Homology", "Saltation only"], a: 0, c: "factors", why: "<b>Drift</b>." },
      { s: "Lamarck's theory was rejected.", o: ["Acquired characters are not inherited", "Giraffes have short necks", "Organs never change", "He studied plants only"], a: 0, c: "mutat", why: "<b>Acquired traits not inherited</b>." },
      { s: "Potato and sweet potato store food alike.", o: ["They are analogous (stem vs root)", "They are homologous", "Same origin", "Both are roots"], a: 0, c: "evid", why: "<b>Analogous</b>." }
    ]
  }
});
