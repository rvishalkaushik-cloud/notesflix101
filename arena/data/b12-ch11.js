/* Revision Arena · Class XII Biology · Chapter 11 · Organisms and Populations (rationalised syllabus: populations only). Original cases; every rate recomputed. */
NFArena.register({
  id: "b12-ch11", cls: "XII", subject: "Biology", unit: "Chapter", num: "11",
  title: "Organisms and Populations",
  tagline: "Population attributes (birth and death rates, sex ratio, age pyramids, density), population growth and its equation, exponential and logistic growth, life history variation, and the six kinds of population interactions.",
  notesLink: "../#b12-ch11",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Biology hard: about 4 pages. Population attributes, growth models and interactions as tables, solved questions (incl. a 5-mark growth-curve question), MCQs and practice. Free to view, print and download as PDF.", url:"print/b12-ch11-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: growth equations and curves, interactions, competition and Gause's principle, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/b12-ch11-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    attr: { n: "Population attributes", s: "attr" },
    pyr: { n: "Age pyramids", s: "attr" },
    growth: { n: "Population growth equation", s: "growth" },
    expo: { n: "Exponential growth", s: "growth" },
    logi: { n: "Logistic growth and carrying capacity", s: "growth" },
    life: { n: "Life history variation", s: "growth" },
    mutual: { n: "Mutualism, commensalism and amensalism", s: "inter" },
    comp: { n: "Competition", s: "inter" },
    pred: { n: "Predation and parasitism", s: "prey" }
  },
  overview: {
    text: "A <b>population</b> is a group of individuals of one species living in an area. It has attributes an individual does not: <b>birth rate, death rate, sex ratio, age structure</b> and <b>density</b>. Population size changes by births and immigration (increase) and deaths and emigration (decrease): <b>N<sub>t+1</sub> = N<sub>t</sub> + [(B + I) − (D + E)]</b>. With unlimited resources growth is <b>exponential (J-shaped)</b>; with limited resources it is <b>logistic (S-shaped)</b>, levelling off at the <b>carrying capacity K</b>. Populations interact through <b>mutualism, competition, predation, parasitism, commensalism</b> and <b>amensalism</b>.",
    points: [
      "Birth and death rates are per capita: number born or dying ÷ population.",
      "Expanding pyramid = triangle; stable = bell; declining = urn.",
      "Exponential: dN/dt = rN. Logistic: dN/dt = rN(K − N)/K.",
      "Mutualism +/+, competition −/−, predation and parasitism +/−, commensalism +/0, amensalism −/0."
    ],
    map: {
      center: "Population",
      branches: [
        { t: "Attributes", c: ["Birth rate", "Death rate", "Sex ratio", "Age pyramid"] },
        { t: "Growth", c: ["Nₜ₊₁ equation", "J-curve", "S-curve", "K"] },
        { t: "Interactions +", c: ["Mutualism", "Commensalism"] },
        { t: "Interactions −", c: ["Competition", "Predation", "Parasitism", "Amensalism"] }
      ]
    }
  },
  sections: [
    {
      id: "attr", title: "Population attributes", sub: "What a group has that an individual lacks", icon: "📊", color: "#2F6BFF",
      quick: [
        "<b>Birth rate</b> = number of births ÷ population, per unit time. If a pond has 20 lotus plants and 8 new ones arise in a year, birth rate = 8/20 = <b>0.4 per plant per year</b>.",
        "<b>Death rate</b> = number of deaths ÷ population. If 4 of 40 fruit flies die in a week, death rate = 4/40 = <b>0.1 per fly per week</b>.",
        "<b>Sex ratio</b>: proportion of males and females, e.g. 60% females and 40% males.",
        "<b>Age pyramid</b>: bars for pre-reproductive, reproductive and post-reproductive groups. <b>Expanding</b> (triangular, broad base), <b>stable</b> (bell-shaped) and <b>declining</b> (urn-shaped, narrow base).",
        "<b>Population density</b> (N) need not be a count: it may be <b>percent cover</b> or <b>biomass</b> (e.g. 200 small plants vs one huge banyan), or a <b>relative</b> measure such as fish per trap.",
        "Indirect estimates: tiger numbers from <b>pug marks</b> and faecal pellets in national parks; bacteria counted from colonies on plates."
      ],
      cards: [
        { t: "Worked: rates", tag: "numerical", b: "<p>A deer herd of 250 has 50 births and 25 deaths in a year ⇒ birth rate <b>0.2</b>, death rate <b>0.1</b> per deer per year.</p>" }
      ],
      exam: ["Draw the three age pyramids and state what each means.", "Calculate birth and death rates from given data."]
    },
    {
      id: "growth", title: "Population growth", sub: "J-curves, S-curves and K", icon: "📈", color: "#12B5A6",
      quick: [
        "Four basic processes change density: <b>natality (B)</b> and <b>immigration (I)</b> increase it; <b>mortality (D)</b> and <b>emigration (E)</b> decrease it. <b>N<sub>t+1</sub> = N<sub>t</sub> + [(B + I) − (D + E)]</b>.",
        "<b>Exponential growth</b> (unlimited resources): <b>dN/dt = (b − d) × N = rN</b>, where r is the <b>intrinsic rate of natural increase</b>. Integrated form: N<sub>t</sub> = N<sub>0</sub>e<sup>rt</sup>. Graph: <b>J-shaped</b>.",
        "r differs by species: about 0.015 for the Norway rat and 0.12 for the flour beetle; for India in 1981 it was 0.0205.",
        "<b>Logistic growth</b> (Verhulst–Pearl; limited resources): <b>dN/dt = rN(K − N)/K</b>. Graph: <b>S-shaped (sigmoid)</b> — lag phase, acceleration, deceleration, then an asymptote at <b>K</b>.",
        "<b>Carrying capacity (K)</b>: the largest population that an environment's resources can support. Logistic growth is more realistic because no population has unlimited resources.",
        "<b>Life history variation</b>: organisms evolve to maximise reproductive fitness. Some breed <b>once</b> (Pacific salmon, bamboo), others many times (most birds and mammals); some make many small young (oysters, pelagic fishes), others few large young (birds, mammals)."
      ],
      cards: [
        { t: "Worked: growth", tag: "numerical", b: "<p>r = 0.1, N = 200, K = 1000. Exponential dN/dt = <b>20</b>; logistic dN/dt = 0.1 × 200 × 800/1000 = <b>16</b>.</p>" },
        { t: "Worked: equation", tag: "numerical", b: "<p>N<sub>t</sub> = 500, B = 60, I = 10, D = 40, E = 20 ⇒ N<sub>t+1</sub> = 500 + 70 − 60 = <b>510</b>.</p>" }
      ],
      exam: ["Draw and compare J and S growth curves.", "Use the logistic equation with given r, N and K."]
    },
    {
      id: "inter", title: "Mutualism, competition and others", sub: "Living together", icon: "🤝", color: "#FF8A1F",
      quick: [
        "<b>Mutualism (+/+)</b>: both gain. <b>Lichens</b> (fungus + alga or cyanobacterium), <b>mycorrhizae</b> (fungus + plant roots), and <b>fig and its wasp</b> (the wasp pollinates; the fig gives its larvae food and shelter).",
        "Some orchids such as <i>Ophrys</i> use <b>sexual deceit</b>: a flower petal looks like a female bee, so males 'pseudocopulate' and carry pollen.",
        "<b>Competition (−/−)</b>: both lose when they share a limited resource. It can occur between unrelated species: flamingoes and fishes in South American lakes compete for zooplankton.",
        "<b>Gause's competitive exclusion principle</b>: two closely related species competing for the same resource cannot coexist indefinitely; the weaker is eliminated. After goats were introduced on a Galápagos island, the Abingdon tortoise vanished within a decade. Larger barnacles (<i>Balanus</i>) excluded smaller <i>Chthamalus</i> on rocky coasts.",
        "<b>Resource partitioning</b> lets competitors coexist: MacArthur showed five warbler species on the same tree feeding at different heights and times.",
        "<b>Commensalism (+/0)</b>: orchid on a mango branch, barnacles on a whale, cattle egret feeding near grazing cattle, clownfish in a sea anemone. <b>Amensalism (−/0)</b>: one is harmed, the other unaffected."
      ],
      cards: [
        { t: "Sign hook", tag: "hook", b: "<p><b>Mutualism ++, competition −−, predation/parasitism +−, commensalism +0, amensalism −0.</b></p>" }
      ],
      exam: ["State Gause's principle with one example.", "Give two examples each of mutualism and commensalism."]
    },
    {
      id: "prey", title: "Predation and parasitism", sub: "One gains, one loses", icon: "🦅", color: "#7B4DFF",
      quick: [
        "<b>Predation (+/−)</b>: transfers energy to higher trophic levels and keeps prey populations under control. Herbivores eating plants is also predation in a broad sense.",
        "When the <b>prickly pear cactus</b> spread out of control in Australia, a cactus-eating moth from its native range brought it under control — the basis of <b>biological pest control</b>.",
        "Predators maintain species diversity: removing the starfish <i>Pisaster</i> from a rocky intertidal area led to over 10 invertebrate species becoming locally extinct within a year.",
        "Prey defences: <b>camouflage</b> (some frogs), <b>distasteful chemicals</b> (the Monarch butterfly takes them from a weed eaten as a caterpillar), <b>thorns</b> (<i>Acacia</i>, cactus) and toxic <b>cardiac glycosides</b> (<i>Calotropis</i>).",
        "<b>Parasitism (+/−)</b>: the parasite lives on or in the host for food and shelter. Parasites are often host-specific and co-evolve with hosts; they may lose unnecessary organs and gain hooks and suckers. Ectoparasites: lice on humans, ticks on dogs, copepods on fish, <i>Cuscuta</i> on hedge plants. Endoparasites live inside, e.g. the human liver fluke, which needs a snail and a fish as intermediate hosts.",
        "<b>Brood parasitism</b>: the cuckoo lays eggs in a crow's nest; its eggs look like the host's, so the crow hatches and raises the young."
      ],
      cards: [
        { t: "Defence hook", tag: "hook", b: "<p><b>“Hide, taste bad, poke, poison.”</b> — camouflage, distasteful, thorns, toxins.</p>" }
      ],
      exam: ["Explain how predators help maintain diversity.", "Describe brood parasitism with an example."]
    }
  ],
  flashcards: [
    { k: "Rate", c: "attr", q: "Birth rate if 8 new plants appear among 20 in a year?", a: "0.4 per plant per year." },
    { k: "Rate", c: "attr", q: "Death rate if 4 of 40 flies die in a week?", a: "0.1 per fly per week." },
    { k: "Measure", c: "attr", q: "How are tiger numbers estimated?", a: "Pug marks and faecal pellets." },
    { k: "Pyramid", c: "pyr", q: "Shape of an expanding population's age pyramid?", a: "Triangular (broad base)." },
    { k: "Pyramid", c: "pyr", q: "Shape of a declining population's pyramid?", a: "Urn-shaped." },
    { k: "Equation", c: "growth", q: "Population growth equation?", a: "Nₜ₊₁ = Nₜ + [(B + I) − (D + E)]." },
    { k: "Growth", c: "expo", q: "Exponential growth equation?", a: "dN/dt = rN." },
    { k: "Growth", c: "expo", q: "Shape of exponential growth curve?", a: "J-shaped." },
    { k: "Growth", c: "logi", q: "Logistic growth equation?", a: "dN/dt = rN(K − N)/K." },
    { k: "Term", c: "logi", q: "What is K?", a: "Carrying capacity." },
    { k: "Life", c: "life", q: "Organisms that breed only once?", a: "Pacific salmon, bamboo." },
    { k: "Mutual", c: "mutual", q: "Fungus + alga partnership?", a: "Lichen (mutualism)." },
    { k: "Mutual", c: "mutual", q: "Orchid using sexual deceit?", a: "Ophrys." },
    { k: "Comp", c: "comp", q: "Gause's principle?", a: "Competitive exclusion: closely related competitors cannot coexist indefinitely." },
    { k: "Comp", c: "comp", q: "Mechanism allowing competitors to coexist?", a: "Resource partitioning." },
    { k: "Pred", c: "pred", q: "Toxin in Calotropis?", a: "Cardiac glycosides." },
    { k: "Para", c: "pred", q: "Bird showing brood parasitism?", a: "Cuckoo (koel)." },
    { k: "Para", c: "pred", q: "Plant parasite on hedges?", a: "Cuscuta." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A pond survey",
      text: "<p>A class counts 50 frogs in a pond in June. By the next June 15 young frogs have been added by births and 5 frogs have died. No frogs entered or left.</p>",
      qs: [
        { q: "Find the birth rate and death rate.", m: 2, type: "Rates", c: "attr", hint: "Per capita.", points: [{ p: "Birth rate = 15/50 = 0.3 per frog per year", m: 1, k: ["0.3"] }, { p: "Death rate = 5/50 = 0.1 per frog per year", m: 1, k: ["0.1"] }], structure: ["Birth, death."], model: "<p>Birth rate = 15/50 = <b>0.3</b> per frog per year; death rate = 5/50 = <b>0.1</b> per frog per year.</p>" },
        { q: "What is the population next June?", m: 1, type: "Equation", c: "growth", hint: "Nₜ₊₁.", points: [{ p: "50 + 15 − 5 = 60", m: 1, k: ["60"] }], structure: ["One line."], model: "<p>N<sub>t+1</sub> = 50 + (15 + 0) − (5 + 0) = <b>60</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Two countries",
      text: "<p>Country P has many children and few elderly people. Country Q has fewer children than adults of reproductive age.</p>",
      qs: [
        { q: "Name the shape of each country's age pyramid.", m: 2, type: "Pyramids", c: "pyr", hint: "Base width.", points: [{ p: "P: expanding, triangular", m: 1, k: ["expanding", "triangular"] }, { p: "Q: declining, urn-shaped", m: 1, k: ["declining", "urn"] }], structure: ["P, Q."], model: "<p>P: <b>expanding</b> (triangular, broad base). Q: <b>declining</b> (urn-shaped, narrow base).</p>" },
        { q: "What would a bell-shaped pyramid show?", m: 1, type: "Stable", c: "pyr", hint: "Balance.", points: [{ p: "Stable population", m: 1, k: ["stable"] }], structure: ["One line."], model: "<p>A <b>stable</b> population, with pre-reproductive and reproductive groups of similar size.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Yeast in a flask",
      text: "<p>Yeast in a flask of fresh sugar solution first grows slowly, then very fast, then slows and stays at about the same number.</p>",
      qs: [
        { q: "Name the growth pattern and its curve.", m: 2, type: "Logistic", c: "logi", hint: "Levels off.", points: [{ p: "Logistic growth", m: 1, k: ["logistic"] }, { p: "S-shaped (sigmoid) curve", m: 1, k: ["s-shaped", "sigmoid"] }], structure: ["Pattern, curve."], model: "<p><b>Logistic growth</b>, giving an <b>S-shaped (sigmoid)</b> curve: lag, acceleration, deceleration and asymptote.</p>" },
        { q: "Why does the number stop rising? Name the level reached.", m: 2, type: "K", c: "logi", hint: "Resources.", points: [{ p: "Sugar and space limited; waste builds up", m: 1, k: ["limited", "resources", "waste"] }, { p: "Carrying capacity (K)", m: 1, k: ["carrying capacity", "k"] }], structure: ["Reason, term."], model: "<p>Food (sugar) and space are <b>limited</b> and wastes accumulate, so growth slows until the population reaches the <b>carrying capacity (K)</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Goats on an island",
      text: "<p>Goats are released on an island where a native tortoise eats the same plants. Within ten years the tortoises have disappeared.</p>",
      qs: [
        { q: "Name the interaction and the principle it shows.", m: 2, type: "Competition", c: "comp", hint: "Gause.", points: [{ p: "Interspecific competition", m: 1, k: ["competition"] }, { p: "Gause's competitive exclusion principle", m: 1, k: ["gause", "competitive exclusion"] }], structure: ["Interaction, principle."], model: "<p><b>Competition</b> for the same food; it illustrates <b>Gause's competitive exclusion principle</b>: the superior goats eliminated the tortoises.</p>" },
        { q: "How could two competitors coexist?", m: 2, type: "Partitioning", c: "comp", hint: "Warblers.", points: [{ p: "Resource partitioning", m: 1, k: ["resource partitioning", "partition"] }, { p: "Feed at different times / places / foods", m: 1, k: ["different", "time", "height"] }], structure: ["Term, how."], model: "<p>By <b>resource partitioning</b>: using the resource at <b>different times, places or in different ways</b>, as warblers feed at different heights of one tree.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "A crow's surprise",
      text: "<p>A crow sits on eggs in its nest and later feeds chicks that grow up very differently. Meanwhile, in a garden, a leafless yellow vine wraps around a hedge and the hedge weakens.</p>",
      qs: [
        { q: "Name and explain the interaction in the crow's nest.", m: 2, type: "Brood parasitism", c: "pred", hint: "Cuckoo.", points: [{ p: "Brood parasitism (cuckoo)", m: 1, k: ["brood", "cuckoo", "koel"] }, { p: "Parasite's eggs resemble host's; host raises the young", m: 1, k: ["resemble", "similar", "host"] }], structure: ["Name, how."], model: "<p><b>Brood parasitism</b>: a cuckoo laid eggs in the crow's nest. Its eggs <b>resemble</b> the crow's, so the crow incubates them and raises the cuckoo chicks.</p>" },
        { q: "Identify the vine and the type of parasite, and state the effect on each partner.", m: 2, type: "Parasitism", c: "pred", hint: "No leaves.", points: [{ p: "Cuscuta, an ectoparasite (plant parasite)", m: 1, k: ["cuscuta"] }, { p: "Parasite gains (+), hedge harmed (−)", m: 1, k: ["+", "harm", "gains"] }], structure: ["Name, effects."], model: "<p>The vine is <b><i>Cuscuta</i></b>, a leafless parasitic plant living on the hedge's surface (<b>ectoparasite</b>). It draws nutrients from the hedge: the <b>parasite gains (+)</b> and the <b>host is harmed (−)</b>.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "expo", q: "Exponential growth gives a curve that is:", o: ["J-shaped", "S-shaped", "Bell-shaped", "Flat"], a: 0, hint: "Unlimited.", why: "<b>J-shaped</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "mutual", q: "Lichen is an example of:", o: ["Mutualism", "Parasitism", "Competition", "Amensalism"], a: 0, hint: "Fungus + alga.", why: "<b>Mutualism</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "pyr", q: "An urn-shaped age pyramid indicates a population that is:", o: ["Declining", "Expanding", "Stable", "Exploding"], a: 0, hint: "Narrow base.", why: "<b>Declining</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "logi", q: "In dN/dt = rN(K − N)/K, growth stops when:", o: ["N = K", "N = 0", "N = K/2", "r = 1"], a: 0, hint: "K − N = 0.", why: "<b>N = K</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "mutual", q: "Cattle egret and grazing cattle show:", o: ["Commensalism", "Mutualism", "Parasitism", "Predation"], a: 0, hint: "+/0.", why: "<b>Commensalism</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "pred", q: "The Monarch butterfly is distasteful to predators because:", o: ["It stores a chemical from a weed eaten as a caterpillar", "It has thorns", "It is camouflaged", "It is poisonous from birth"], a: 0, hint: "Caterpillar diet.", why: "<b>Chemical from weed</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "attr", q: "In a population of 400, 60 births and 20 deaths occur in a year. The net per-capita growth rate is:", o: ["0.1", "0.15", "0.05", "0.2"], a: 0, hint: "(60 − 20)/400.", why: "40/400 = <b>0.1</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "comp", q: "Resource partitioning by warblers was shown by:", o: ["MacArthur", "Gause", "Connell", "Verhulst"], a: 0, hint: "Warblers.", why: "<b>MacArthur</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "logi", q: "Logistic growth is more realistic than exponential growth.", r: "No population has unlimited resources.", a: 0, hint: "K.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "pred", q: "Predators help maintain species diversity.", r: "They reduce competition among prey species.", a: 0, hint: "Pisaster.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "comp", q: "Competition occurs only between closely related species.", r: "Flamingoes and fishes compete for zooplankton.", a: 3, hint: "Unrelated too.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "life", q: "Bamboo breeds only once in its lifetime.", a: true, hint: "Life history.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "growth", q: "Immigration decreases population density.", a: false, hint: "I adds.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "mutual", q: "Fig and wasp have a mutualistic relationship.", a: true, hint: "Pollination.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "mutual", q: "Match the interaction with its sign.", pairs: [["Mutualism", "+ / +"], ["Competition", "− / −"], ["Commensalism", "+ / 0"], ["Amensalism", "− / 0"]], hint: "Signs.", why: "Standard signs." },
    { id: "q16", t: "match", d: "M", m: 4, c: "pred", q: "Match the example with the interaction.", pairs: [["Cuckoo and crow", "Brood parasitism"], ["Orchid on mango", "Commensalism"], ["Ophrys and bee", "Sexual deceit (mutualism)"], ["Moth and prickly pear", "Predation for pest control"]], hint: "Examples.", why: "Standard pairs." },
    { id: "q17", t: "match", d: "M", m: 4, c: "growth", q: "Match the symbol with its meaning.", pairs: [["B", "Natality"], ["D", "Mortality"], ["I", "Immigration"], ["K", "Carrying capacity"]], hint: "Equation.", why: "Standard symbols." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "logi", q: "The logistic growth curve is ______-shaped.", acc: ["s", "sigmoid"], hint: "Letter.", why: "<b>S</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "expo", q: "In dN/dt = rN, r is the intrinsic rate of natural ______.", acc: ["increase"], hint: "Growth.", why: "<b>Increase</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "pred", q: "Calotropis protects itself with toxic cardiac ______.", acc: ["glycosides", "glycoside"], hint: "Heart.", why: "<b>Glycosides</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "logi", q: "With r = 0.2, N = 300 and K = 600, logistic dN/dt = ______.", acc: ["30"], hint: "0.2 × 300 × 0.5.", why: "<b>30</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "comp", q: "Who proposed the competitive exclusion principle?", acc: ["gause"], hint: "Russian.", why: "<b>Gause</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "pred", q: "Name the starfish whose removal caused many local extinctions.", acc: ["pisaster"], hint: "Intertidal.", why: "<b>Pisaster</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "pyr", q: "Draw and explain the three types of age pyramids for human populations.", hint: "Triangle, bell, urn.", why: "", points: [{ p: "Expanding: triangular, many pre-reproductive", m: 1, k: ["expanding", "triangular"] }, { p: "Stable: bell-shaped", m: 1, k: ["stable", "bell"] }, { p: "Declining: urn-shaped, few pre-reproductive", m: 1, k: ["declining", "urn"] }], model: "<p>Each pyramid stacks bars for <b>pre-reproductive</b>, <b>reproductive</b> and <b>post-reproductive</b> age groups.</p><p>(i) <b>Expanding</b>: triangular, broad base — many young, population growing. (ii) <b>Stable</b>: bell-shaped — young and reproductive groups similar, size steady. (iii) <b>Declining</b>: urn-shaped — fewer young than adults, population shrinking.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "comp", q: "State Gause's principle. Give one example of competitive exclusion and one of resource partitioning.", hint: "Tortoise; warblers.", why: "", points: [{ p: "Closely related species competing for same resource cannot coexist; inferior eliminated", m: 1, k: ["cannot co", "eliminated"] }, { p: "Goats vs Abingdon tortoise / Balanus vs Chthamalus", m: 1, k: ["tortoise", "balanus", "goat"] }, { p: "MacArthur's warblers feeding at different heights", m: 1, k: ["warbler", "macarthur"] }], model: "<p><b>Gause's principle</b>: two closely related species competing for the same limiting resource cannot coexist indefinitely; the competitively inferior one is eventually eliminated.</p><p>Exclusion: after <b>goats</b> were introduced on a Galápagos island, the <b>Abingdon tortoise</b> became extinct within a decade (or <i>Balanus</i> excluding <i>Chthamalus</i>). Partitioning: <b>MacArthur</b> found five <b>warbler</b> species on the same tree avoiding competition by feeding at different heights and times.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "logi", q: "Compare exponential and logistic growth with equations and curves.", hint: "J vs S.", why: "", points: [{ p: "Exponential: unlimited resources; dN/dt = rN", m: 1, k: ["unlimited", "rn"] }, { p: "J-shaped curve", m: 1, k: ["j-shaped", "j shaped"] }, { p: "Logistic: limited resources; dN/dt = rN(K − N)/K", m: 1, k: ["limited", "k − n", "k-n"] }, { p: "S-shaped curve with asymptote at K", m: 1, k: ["s-shaped", "sigmoid", "asymptote"] }], model: "<p><b>Exponential</b>: occurs when resources are <b>unlimited</b>; each individual reproduces fully. <b>dN/dt = rN</b>; population rises ever faster, giving a <b>J-shaped</b> curve.</p><p><b>Logistic</b>: resources are <b>limited</b>, so growth slows as N nears the carrying capacity K. <b>dN/dt = rN(K − N)/K</b>; the curve is <b>S-shaped</b> — lag, acceleration, deceleration, and an <b>asymptote at K</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "pred", q: "List four defences of prey against predators with examples, and state one role of predators in nature.", hint: "Camouflage…", why: "", points: [{ p: "Camouflage (frogs)", m: 1, k: ["camouflage"] }, { p: "Distasteful chemicals (Monarch butterfly)", m: 1, k: ["monarch", "distasteful"] }, { p: "Thorns (Acacia, cactus) / toxins (Calotropis)", m: 1, k: ["thorn", "calotropis", "glycoside"] }, { p: "Role: control prey, keep diversity, pass energy", m: 1, k: ["control", "diversity", "energy"] }], model: "<p>(i) <b>Camouflage</b>: some frogs blend with the background. (ii) <b>Distastefulness</b>: the Monarch butterfly stores a chemical from a weed it ate as a caterpillar. (iii) <b>Thorns</b> on <i>Acacia</i> and cactus. (iv) <b>Toxins</b>: <i>Calotropis</i> makes cardiac glycosides.</p><p>Predators <b>keep prey numbers in check</b>, <b>maintain species diversity</b> by reducing competition among prey, and pass energy to higher trophic levels.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "attr", q: "(a) Explain three attributes of a population with examples. (b) Write the population growth equation and use it: Nₜ = 800, B = 120, I = 30, D = 60, E = 50. (c) Find the birth and death rates for this population.", hint: "Per capita.", why: "", points: [{ p: "(a) Birth/death rate per capita with example", m: 1, k: ["birth rate", "death rate"] }, { p: "(a) Sex ratio and age pyramid / density", m: 1, k: ["sex ratio", "age", "density"] }, { p: "(b) Nₜ₊₁ = Nₜ + [(B + I) − (D + E)]", m: 1, k: ["(b + i)", "b + i"] }, { p: "(b) 800 + 150 − 110 = 840", m: 1, k: ["840"] }, { p: "(c) Birth rate 120/800 = 0.15", m: 1, k: ["0.15"] }, { p: "(c) Death rate 60/800 = 0.075", m: 1, k: ["0.075"] }], model: "<p>(a) <b>Birth rate</b>: births per individual per unit time (8 new lotus plants among 20 ⇒ 0.4 per year). <b>Death rate</b>: deaths per individual (4 of 40 flies in a week ⇒ 0.1). <b>Sex ratio</b> (e.g. 60% females) and <b>age structure</b> shown as a pyramid; <b>density</b> may be a count, percent cover or biomass.</p><p>(b) <b>N<sub>t+1</sub> = N<sub>t</sub> + [(B + I) − (D + E)]</b> = 800 + (120 + 30) − (60 + 50) = 800 + 150 − 110 = <b>840</b>.</p><p>(c) Birth rate = 120/800 = <b>0.15</b>; death rate = 60/800 = <b>0.075</b> per individual per unit time.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "pred", q: "An introduced weed spreads out of control. A scientist suggests bringing its natural insect enemy. This is:", o: ["Biological control based on predation", "Competitive exclusion", "Commensalism", "Brood parasitism"], a: 0, hint: "Prickly pear.", why: "<b>Biological control</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "logi", q: "A fish pond already has as many fish as its food can support. Adding more fish will most likely:", o: ["Increase deaths or emigration until back near K", "Double the population permanently", "Raise K", "Stop all births forever"], a: 0, hint: "Carrying capacity.", why: "<b>Population returns near K</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "expo", passage: "Bacteria in a fresh broth have plenty of food and space.", q: "Their early growth is:", o: ["Exponential", "Logistic at K", "Declining", "Zero"], a: 0, hint: "Unlimited.", why: "<b>Exponential</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "expo", passage: "Same broth: N = 1000 and r = 0.3 per hour.", q: "Exponential dN/dt is:", o: ["300 per hour", "30 per hour", "3000 per hour", "0.3 per hour"], a: 0, hint: "rN.", why: "<b>300</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "logi", passage: "Later K = 5000 and N = 4000, r still 0.3.", q: "Logistic dN/dt is:", o: ["240 per hour", "1200 per hour", "960 per hour", "60 per hour"], a: 0, hint: "0.3 × 4000 × 0.2.", why: "<b>240</b>." }
  ],
  find: {
    mcq: [
      { s: "Births per individual per year.", o: ["Birth rate (population attribute)", "Carrying capacity", "Mutualism", "Competition"], a: 0, c: "attr", d: "E", why: "<b>Birth rate</b>." },
      { s: "Tigers counted from pug marks.", o: ["Estimating population density", "Age pyramid", "Logistic growth", "Commensalism"], a: 0, c: "attr", d: "M", why: "<b>Density</b>." },
      { s: "Broad-based triangular graph.", o: ["Expanding age pyramid", "Declining pyramid", "J-curve", "S-curve"], a: 0, c: "pyr", d: "E", why: "<b>Expanding</b>." },
      { s: "Fewer young than adults; urn shape.", o: ["Declining age pyramid", "Expanding pyramid", "Stable pyramid", "Logistic curve"], a: 0, c: "pyr", d: "M", why: "<b>Declining</b>." },
      { s: "Nₜ + [(B + I) − (D + E)].", o: ["Population growth equation", "Logistic equation", "Gause's principle", "10% law"], a: 0, c: "growth", d: "C", why: "<b>Growth equation</b>." },
      { s: "Numbers soar without limit.", o: ["Exponential growth", "Logistic growth", "Competitive exclusion", "Amensalism"], a: 0, c: "expo", d: "E", why: "<b>Exponential</b>." },
      { s: "Growth levels off at K.", o: ["Logistic growth", "Exponential growth", "Brood parasitism", "Partitioning"], a: 0, c: "logi", d: "M", why: "<b>Logistic</b>." },
      { s: "Salmon breed once and die.", o: ["Life history variation", "Competition", "Commensalism", "Carrying capacity"], a: 0, c: "life", d: "M", why: "<b>Life history</b>." },
      { s: "Fungus and roots both benefit.", o: ["Mutualism (mycorrhiza)", "Parasitism", "Amensalism", "Predation"], a: 0, c: "mutual", d: "E", why: "<b>Mutualism</b>." },
      { s: "Orchid grows on a mango branch.", o: ["Commensalism", "Mutualism", "Parasitism", "Competition"], a: 0, c: "mutual", d: "M", why: "<b>Commensalism</b>." },
      { s: "One harmed, the other unaffected.", o: ["Amensalism", "Commensalism", "Mutualism", "Predation"], a: 0, c: "mutual", d: "C", why: "<b>Amensalism</b>." },
      { s: "Goats wipe out a tortoise species.", o: ["Competitive exclusion", "Mutualism", "Brood parasitism", "Commensalism"], a: 0, c: "comp", d: "M", why: "<b>Competitive exclusion</b>." },
      { s: "Warblers feed at different heights.", o: ["Resource partitioning", "Predation", "Logistic growth", "Commensalism"], a: 0, c: "comp", d: "C", why: "<b>Partitioning</b>." },
      { s: "Moth controls spreading cactus.", o: ["Predation used for biocontrol", "Mutualism", "Commensalism", "Competition"], a: 0, c: "pred", d: "E", why: "<b>Predation</b>." },
      { s: "Crow raises another bird's chicks.", o: ["Brood parasitism", "Mutualism", "Commensalism", "Amensalism"], a: 0, c: "pred", d: "M", why: "<b>Brood parasitism</b>." },
      { s: "Liver fluke needs a snail and a fish.", o: ["Endoparasitism with intermediate hosts", "Commensalism", "Mutualism", "Competition"], a: 0, c: "pred", d: "C", why: "<b>Endoparasite</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Sex ratio.", "Population attributes", "attr"], ["Urn shape.", "Age pyramids", "pyr"], ["dN/dt = rN.", "Exponential growth", "expo"], ["Carrying capacity K.", "Logistic growth and carrying capacity", "logi"], ["Gause.", "Competition", "comp"], ["Cuscuta.", "Predation and parasitism", "pred"]] }
    ],
    wrong: [
      { stmts: ["Birth rate is per capita.", "Emigration lowers density.", "Immigration lowers density.", "Sex ratio is a population attribute."], a: 2, c: "growth", why: "Immigration <b>raises</b> density." },
      { stmts: ["Exponential curve is J-shaped.", "Logistic curve is S-shaped.", "Logistic growth ignores K.", "K is carrying capacity."], a: 2, c: "logi", why: "Logistic growth <b>depends on K</b>." },
      { stmts: ["Lichen is mutualism.", "Cuckoo shows brood parasitism.", "Commensalism harms both.", "Competition is −/−."], a: 2, c: "mutual", why: "Commensalism is <b>+/0</b>." }
    ],
    para: [
      { target: "Logistic growth and carrying capacity", c: "logi", sents: ["Deer were released into a fenced forest.", "Their numbers rose quickly, then levelled off as food became scarce.", "The fence was green.", "Visitors took photos."], a: 1, why: "<b>Logistic growth</b>." },
      { target: "Competition", c: "comp", sents: ["Two kinds of barnacles settled on a rock.", "The larger kind crowded out the smaller one from the lower zone.", "Waves were loud.", "Gulls flew overhead."], a: 1, why: "<b>Competition</b>." },
      { target: "Mutualism, commensalism and amensalism", c: "mutual", sents: ["A wasp entered a fig.", "It pollinated the flowers while laying eggs, and the fig fed its larvae.", "The fig tree was old.", "Children played below."], a: 1, why: "<b>Mutualism</b>." }
    ],
    explain: [
      { s: "Populations rarely grow exponentially for long.", o: ["Resources are limited", "r is always zero", "Births stop", "K is infinite"], a: 0, c: "logi", why: "<b>Limited resources</b>." },
      { s: "Removing a predator can reduce diversity.", o: ["Prey compete and some are excluded", "Prey become extinct at once", "Plants die", "Water dries"], a: 0, c: "pred", why: "<b>Competition among prey</b>." },
      { s: "Two warbler species share one tree.", o: ["They partition resources", "They are identical", "They are parasites", "They never feed"], a: 0, c: "comp", why: "<b>Partitioning</b>." },
      { s: "A triangular pyramid shows future growth.", o: ["Many young will enter reproductive age", "Many elderly", "Few births", "Equal groups"], a: 0, c: "pyr", why: "<b>Many young</b>." }
    ]
  }
});
