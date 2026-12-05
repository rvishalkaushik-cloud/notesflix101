/* Printable packs · Class XII Biology · Ch 11 Organisms and Populations (rationalised: populations only). Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "11", subject: "Biology", title: "Organisms and Populations",
...PR.theory,
passMeta: "Free printable CBSE Class XII Biology Chapter 11 Organisms and Populations pack for weak students: population attributes, birth and death rates, age pyramids, exponential and logistic growth, and population interactions such as predation, competition, parasitism, commensalism and mutualism.",
topMeta: "Free printable CBSE Class XII Biology Organisms and Populations pack for full marks: growth equations dN/dt = rN and logistic growth, J and S curves, interactions table, Gause's principle, resource partitioning, traps and HOTS questions with answer key.",
passCard: "For students who find Biology hard: about 4 pages. Population attributes, growth models and interactions as tables, solved questions (incl. a 5-mark growth-curve question), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: growth equations and curves, interactions, competition and Gause's principle, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.bioPass,
  pages: 4,
  lead: "In the rationalised syllabus this chapter covers <b>populations only</b> (about 4 marks). Learn <b>birth and death rates</b>, <b>age pyramids</b>, the <b>two growth models</b> and the <b>interactions table</b>.",
  topics: [
    { h: "Population attributes", html: T(["Attribute", "Meaning"], [
        ["Birth rate (natality)", "Births per individual per unit time"],
        ["Death rate (mortality)", "Deaths per individual per unit time"],
        ["Sex ratio", "Proportion of males and females"],
        ["Age pyramid", "Expanding (triangle), stable (bell), declining (urn)"]
      ]) },
    { h: "Population change", html: T(["Factor", "Effect"], [
        ["Natality (B), immigration (I)", "Increase N"],
        ["Mortality (D), emigration (E)", "Decrease N"],
        ["Equation", "N<sub>t+1</sub> = N<sub>t</sub> + [(B + I) − (D + E)]"]
      ]) },
    { h: "Growth models", html: T(["Model", "Equation", "Curve"], [
        ["Exponential (unlimited resources)", "dN/dt = rN", "J-shaped"],
        ["Logistic (limited resources)", "dN/dt = rN(K − N)/K", "S-shaped (sigmoid), levels at K"],
        ["r", "Intrinsic rate of natural increase", "—"],
        ["K", "Carrying capacity", "—"]
      ]) },
    { h: "Interactions", html: T(["Interaction", "Species A / B", "Example"], [
        ["Mutualism", "+ / +", "Lichens; fig and wasp; mycorrhiza"],
        ["Competition", "− / −", "Flamingos and fish for zooplankton"],
        ["Predation", "+ / −", "Tiger and deer"],
        ["Parasitism", "+ / −", "Cuscuta on hedge plants"],
        ["Commensalism", "+ / 0", "Orchid on mango; barnacles on whale"],
        ["Amensalism", "− / 0", "Penicillium on bacteria"]
      ]) }
  ],
  facts: [
    "<b>Gause's competitive exclusion principle</b>: two closely related species competing for the same resource cannot coexist indefinitely.",
    "<b>Resource partitioning</b>: MacArthur's warblers fed in different parts of the same tree.",
    "<b>Brood parasitism</b>: cuckoo lays eggs in the crow's nest.",
    "Prickly pear cactus in Australia was controlled by a <b>predator moth</b>.",
    "Abingdon tortoise (Galapagos) died out after <b>goats</b> were introduced: competition."
  ],
  solved: [
    { t: "Solved 1 · Birth rate", m: 1, c: "A pond has 20 lotus plants; 8 new plants appear in a year.",
      q: "Find the birth rate.",
      a: ["8/20 = <b>0.4 offspring per lotus per year</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Death rate", m: 2, c: "4 of 40 fruit flies die in a week in a lab population.",
      q: "Find the death rate.",
      a: ["4/40 = <b>0.1 individuals per fruit fly per week</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Exponential growth", m: 3, c: "A population of 500 has r = 0.2 per year and unlimited resources.",
      q: "Find dN/dt and name the curve.",
      a: ["dN/dt = rN = 0.2 × 500 <span class=\"mk\">(1)</span>", "= <b>100 per year</b>. <span class=\"mk\">(1)</span>", "<b>J-shaped</b> curve. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Growth models (5 marks)", m: 5, c: "Population growth.",
      q: "Compare exponential and logistic growth with equations and labelled curves. Which is more realistic?",
      a: ["Exponential: unlimited resources; <b>dN/dt = rN</b>; <b>J-shaped</b> curve. <span class=\"mk\">(1½)</span>",
        "Logistic: limited resources; <b>dN/dt = rN(K − N)/K</b>; <b>S-shaped</b> curve. <span class=\"mk\">(1½)</span>",
        "Draw both: N vs time; mark <b>K</b> on the logistic curve. <span class=\"mk\">(1)</span>",
        "<b>Logistic</b> is more realistic because resources in nature are finite. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "Orchid growing on a mango branch: (a) parasitism (b) commensalism (c) mutualism (d) amensalism",
    "Logistic growth curve is: (a) J-shaped (b) S-shaped (c) straight line (d) U-shaped",
    "Cuckoo laying eggs in crow's nest: (a) brood parasitism (b) mutualism (c) competition (d) predation",
    "An urn-shaped age pyramid shows a: (a) growing (b) stable (c) declining (d) young population"
  ],
  practice: [
    { t: "P1 · K", m: 1, c: "What is carrying capacity?", n: 1 },
    { t: "P2 · Gause", m: 2, c: "State Gause's competitive exclusion principle.", n: 2 },
    { t: "P3 · Mutualism", m: 2, c: "Explain mutualism with the fig and wasp example.", n: 2 },
    { t: "P4 · Emigration", m: 1, c: "Define emigration.", n: 1 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Explain predation, competition, parasitism, commensalism and mutualism, each with one example.", n: 9 }
  ],
  key: [
    "<b>P1</b> The maximum population a habitat can support (K).",
    "<b>P2</b> Two closely related species competing for the same resources cannot coexist indefinitely; the weaker is eliminated.",
    "<b>P3</b> The wasp pollinates the fig flower while laying eggs; the fig gives the wasp a site and food for larvae.",
    "<b>P4</b> Individuals leaving the habitat during a given time.",
    "<b>P5</b> Tiger–deer; flamingo–fish; Cuscuta–host; orchid–mango; lichen / fig–wasp.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (a) · 4 (c)"
  ]
},
top: {
  ...PR.bioTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 4 marks: growth models, birth and death rates, and interactions.",
  weights: [
    ["Growth models and curves", "★★★", "Wrong equation for logistic growth"],
    ["Population interactions", "★★★", "Wrong +/− signs"],
    ["Birth and death rate numericals", "★★", "Missing units"],
    ["Age pyramids", "★★", "Swapping urn and bell"],
    ["Competition and Gause", "★★", "No example"]
  ],
  defs: [
    "<b>Natality:</b> number of births during a given period added to the initial density.",
    "<b>Carrying capacity (K):</b> the maximum population a habitat can sustain.",
    "<b>Intrinsic rate of natural increase (r):</b> per-capita growth rate under ideal conditions.",
    "<b>Mutualism:</b> interaction in which both species benefit.",
    "<b>Commensalism:</b> one species benefits and the other is neither harmed nor benefited."
  ],
  traps: [
    ["Exponential growth gives an S-shaped curve.", "<b>False.</b> J-shaped."],
    ["Logistic growth stops at K.", "<b>True.</b>"],
    ["Parasitism is + / +.", "<b>False.</b> + / −."],
    ["Barnacles on a whale is commensalism.", "<b>True.</b>"],
    ["Immigration decreases population.", "<b>False.</b>"],
    ["Resource partitioning lets competitors coexist.", "<b>True.</b>"],
    ["Penicillium killing bacteria is amensalism.", "<b>True.</b>"],
    ["An expanding population has an urn-shaped pyramid.", "<b>False.</b> Triangular."]
  ],
  extra: [
    { h: "Predator roles", html: '<p>Predators transfer energy across trophic levels, <b>keep prey populations in check</b>, and help maintain species diversity by reducing competition among prey. Plants defend themselves with thorns and chemicals (e.g. Calotropis makes cardiac glycosides).</p>' }
  ],
  bad: "In logistic growth, the population keeps growing faster and faster.",
  good: "In logistic growth, the rate first rises, then <b>slows as N nears K</b>; at N = K, dN/dt = 0 and the curve <b>levels off</b> (S-shaped).",
  keywords: "population density · natality · mortality · immigration · emigration · age pyramid · exponential growth · dN/dt = rN · J-shaped curve · logistic growth · carrying capacity · S-shaped curve · intrinsic rate · mutualism · competition · Gause's principle · resource partitioning · predation · parasitism · brood parasitism · commensalism · amensalism.",
  hots: [
    { t: "H1 · Goats", m: 2, c: "Goats were introduced to a Galapagos island.",
      q: "Why did the Abingdon tortoise die out within a decade?",
      a: ["Goats were <b>better browsers</b>: interspecific <b>competition</b> for food. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Biocontrol", m: 2, c: "Prickly pear cactus spread across Australia.",
      q: "How was it brought under control?",
      a: ["By introducing a <b>cactus-feeding predator moth</b> from its native area: predation. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · At K", m: 1, c: "A population has reached its carrying capacity.",
      q: "What is dN/dt?",
      a: ["<b>Zero</b>, since (K − N)/K = 0. <span class=\"mk\">(1)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Draw and explain the three types of age pyramids. Write the equation for population change and explain the four factors in it.", n: 9 },
    { t: "T2 · Coexistence", m: 1, c: "How did MacArthur's warblers coexist?", n: 1 },
    { t: "T3 · MCQ", m: 1, c: "Lichen is an example of: (a) mutualism (b) parasitism (c) commensalism (d) amensalism" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Exponential growth is rarely seen in nature for long. R: Resources in nature are limited. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Rate", m: 1, c: "A population of 1000 grows with r = 0.05 per year. Find dN/dt (unlimited resources).", n: 1 }
  ],
  key: [
    "<b>T1</b> Expanding (triangle), stable (bell), declining (urn); N<sub>t+1</sub> = N<sub>t</sub> + [(B + I) − (D + E)].",
    "<b>T2</b> <b>Resource partitioning</b>: they foraged in different parts of the tree.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> <b>50 per year</b>."
  ]
}
});
