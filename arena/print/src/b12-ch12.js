/* Printable packs · Class XII Biology · Ch 12 Ecosystem (rationalised syllabus). Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "12", subject: "Biology", title: "Ecosystem",
...PR.theory,
passMeta: "Free printable CBSE Class XII Biology Chapter 12 Ecosystem pack for weak students: ecosystem structure, productivity (GPP and NPP), decomposition, energy flow and the 10 percent law, food chains and webs, and ecological pyramids.",
topMeta: "Free printable CBSE Class XII Biology Ecosystem pack for full marks: steps of decomposition, energy flow numericals, upright and inverted pyramids, grazing vs detritus food chains, traps and HOTS questions with answer key.",
passCard: "For students who find Biology hard: about 4 pages. Productivity, decomposition, energy flow and pyramids as tables, solved questions (incl. a 5-mark decomposition question), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: decomposition steps, energy-flow numericals, pyramids, food chains, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.bioPass,
  pages: 4,
  lead: "This chapter carries about <b>4 marks</b>. Learn <b>GPP vs NPP</b>, the <b>steps of decomposition</b>, the <b>10% law</b> and <b>ecological pyramids</b>.",
  topics: [
    { h: "Productivity", html: T(["Term", "Meaning"], [
        ["Primary production", "Biomass made by plants by photosynthesis per unit area"],
        ["GPP", "Gross primary productivity: total rate of production"],
        ["NPP", "NPP = GPP − R (respiration loss); available to consumers"],
        ["Secondary productivity", "Rate of new organic matter formed by consumers"]
      ]) },
    { h: "Decomposition", html: T(["Step", "What happens"], [
        ["Fragmentation", "Detritivores (earthworm) break detritus into small pieces"],
        ["Leaching", "Water-soluble nutrients go down into the soil"],
        ["Catabolism", "Bacterial and fungal enzymes break detritus into simpler substances"],
        ["Humification", "Forms humus: dark, amorphous, resistant to decay"],
        ["Mineralisation", "Humus releases inorganic nutrients"]
      ]) },
    { h: "Energy flow", html: T(["Item", "Fact"], [
        ["Direction", "Unidirectional: sun → producers → consumers"],
        ["PAR", "Plants use only 2–10% of photosynthetically active radiation"],
        ["10% law", "Only about 10% of energy passes to the next trophic level"],
        ["Food chains", "Grazing (GFC) starts with producers; detritus (DFC) with dead matter"]
      ]) },
    { h: "Ecological pyramids", html: T(["Pyramid", "Shape"], [
        ["Energy", "Always upright"],
        ["Number", "Usually upright; inverted for a tree with insects"],
        ["Biomass", "Usually upright; inverted in the sea (phytoplankton < fish)"]
      ]) }
  ],
  facts: [
    "Decomposition is faster in <b>warm, moist</b> conditions and slower with lignin, chitin or low oxygen.",
    "<b>Detritus</b>: dead leaves, bark, flowers, dead animals and faeces.",
    "Man can be at <b>more than one trophic level</b> (primary or higher consumer).",
    "Pyramids do not show <b>saprophytes</b> or food webs.",
    "<b>Standing crop</b>: mass of living material at a trophic level at a given time."
  ],
  solved: [
    { t: "Solved 1 · NPP", m: 1, c: "A forest has GPP 500 g/m²/yr and respiration loss 150 g/m²/yr.",
      q: "Find NPP.",
      a: ["NPP = 500 − 150 = <b>350 g/m²/yr</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · 10% law", m: 2, c: "Producers trap 10 000 J.",
      q: "How much energy reaches the tertiary consumer?",
      a: ["10 000 → 1000 (primary) → 100 (secondary) <span class=\"mk\">(1)</span>", "→ <b>10 J</b> (tertiary). <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Inverted pyramid", m: 3, c: "A pond ecosystem.",
      q: "Why is the pyramid of biomass in the sea inverted? Can a pyramid of energy be inverted?",
      a: ["Phytoplankton have a small <b>standing crop</b> but reproduce very fast. <span class=\"mk\">(1)</span>", "So the biomass of fish exceeds that of phytoplankton at any one time. <span class=\"mk\">(1)</span>", "Energy pyramid is <b>never inverted</b>: energy is lost at every step. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Decomposition (5 marks)", m: 5, c: "Decomposition of detritus.",
      q: "Explain its steps and two factors that affect its rate.",
      a: ["<b>Fragmentation</b> by detritivores; <b>leaching</b> of soluble nutrients. <span class=\"mk\">(1½)</span>",
        "<b>Catabolism</b> by bacterial and fungal enzymes. <span class=\"mk\">(1)</span>",
        "<b>Humification</b> (humus) and <b>mineralisation</b> (inorganic nutrients released). <span class=\"mk\">(1½)</span>",
        "Rate is faster with <b>nitrogen and sugars</b>, warmth and moisture; slower with <b>lignin, chitin</b>, low temperature or no oxygen. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "Pyramid that is always upright: (a) number (b) biomass (c) energy (d) all",
    "Humus is: (a) easily decomposed (b) resistant to decomposition (c) inorganic (d) a detritivore",
    "NPP equals: (a) GPP + R (b) GPP − R (c) R − GPP (d) GPP × R",
    "Earthworm in decomposition does: (a) fragmentation (b) leaching (c) mineralisation (d) photosynthesis"
  ],
  practice: [
    { t: "P1 · Detritus", m: 1, c: "What is detritus?", n: 1 },
    { t: "P2 · GFC vs DFC", m: 2, c: "Distinguish grazing and detritus food chains.", n: 2 },
    { t: "P3 · Standing crop", m: 2, c: "Define standing crop. How is it measured?", n: 2 },
    { t: "P4 · PAR", m: 1, c: "What percentage of PAR do plants capture?", n: 1 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Explain energy flow in an ecosystem with the 10% law. Draw upright pyramids of number and energy, and an inverted pyramid of biomass.", n: 9 }
  ],
  key: [
    "<b>P1</b> Dead plant and animal remains, including faeces.",
    "<b>P2</b> GFC starts with producers; DFC starts with dead organic matter (decomposers).",
    "<b>P3</b> Mass of living material at a trophic level at a time; measured as biomass or number.",
    "<b>P4</b> <b>2–10%</b>.",
    "<b>P5</b> Unidirectional flow; ~10% passes on. Draw grassland pyramids and the sea biomass pyramid.",
    "<b>MCQs</b> 1 (c) · 2 (b) · 3 (b) · 4 (a)"
  ]
},
top: {
  ...PR.bioTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 4 marks: decomposition, productivity, energy flow and pyramids.",
  weights: [
    ["Decomposition steps", "★★★", "Wrong order or missing humification"],
    ["Pyramids (upright and inverted)", "★★★", "Saying an energy pyramid can be inverted"],
    ["Energy flow and 10% law", "★★★", "Wrong numericals"],
    ["GPP and NPP", "★★", "Mixing up GPP and NPP"],
    ["Food chains", "★★", "No example"]
  ],
  defs: [
    "<b>Productivity:</b> rate of biomass production per unit area per unit time.",
    "<b>Net primary productivity:</b> GPP minus respiration losses.",
    "<b>Humification:</b> formation of dark, amorphous humus resistant to microbial action.",
    "<b>Trophic level:</b> the position of an organism in a food chain.",
    "<b>Ecological pyramid:</b> graphical representation of number, biomass or energy at successive trophic levels."
  ],
  traps: [
    ["Energy flow is cyclic.", "<b>False.</b> Unidirectional."],
    ["The pyramid of energy is always upright.", "<b>True.</b>"],
    ["Decomposition is faster in cold, dry soil.", "<b>False.</b>"],
    ["Mineralisation releases inorganic nutrients from humus.", "<b>True.</b>"],
    ["NPP is greater than GPP.", "<b>False.</b>"],
    ["Pyramids include saprophytes.", "<b>False.</b>"],
    ["A tree with many insects gives an inverted pyramid of number.", "<b>True.</b>"],
    ["Man is only a primary consumer.", "<b>False.</b>"]
  ],
  extra: [
    { h: "Why food chains are short", html: '<p>About 90% of energy is lost (mostly as heat in respiration) at each step. After 4–5 levels, too little energy remains to support another level, so food chains are usually short.</p>' }
  ],
  bad: "In the sea, the pyramid of energy is inverted like the pyramid of biomass.",
  good: "Only the <b>biomass</b> pyramid is inverted (phytoplankton have a small standing crop but a high turnover). The <b>energy</b> pyramid is <b>always upright</b> because energy is lost at each transfer.",
  keywords: "productivity · GPP · NPP · respiration loss · secondary productivity · detritus · fragmentation · leaching · catabolism · humification · mineralisation · PAR · 10% law · trophic level · grazing food chain · detritus food chain · standing crop · pyramid of number · pyramid of biomass · pyramid of energy.",
  hots: [
    { t: "H1 · Tropics vs tundra", m: 2, c: "Leaf litter on a rainforest floor disappears faster than in the tundra.",
      q: "Why?",
      a: ["Rainforest is <b>warm and moist</b>, ideal for decomposers; tundra is cold, which slows microbial activity. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Lignin", m: 2, c: "Sawdust rots more slowly than mango peel.",
      q: "Why?",
      a: ["Sawdust has <b>lignin and cellulose</b> (resistant); peel is rich in <b>sugars and nitrogen</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Energy", m: 1, c: "A hawk gets 2 J at the 4th trophic level (10% law).",
      q: "How much did the producers fix?",
      a: ["2 × 10³ = <b>2000 J</b>. <span class=\"mk\">(1)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Define productivity. Distinguish GPP and NPP. Explain why the pyramid of energy is always upright while those of number and biomass can be inverted, with examples.", n: 9 },
    { t: "T2 · Leaching", m: 1, c: "What is leaching in decomposition?", n: 1 },
    { t: "T3 · MCQ", m: 1, c: "Pyramid of biomass in the sea is: (a) upright (b) inverted (c) spindle (d) absent" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Energy pyramid is always upright. R: Energy is lost as heat at each trophic level. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Level", m: 1, c: "At which trophic level is a human who eats fish that ate zooplankton?", n: 1 }
  ],
  key: [
    "<b>T1</b> Rate of biomass production; NPP = GPP − R; energy always lost; tree–insects (number), sea (biomass).",
    "<b>T2</b> Water-soluble nutrients going down into the soil and getting precipitated as salts.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> <b>4th</b> (phytoplankton → zooplankton → fish → man)."
  ]
}
});
