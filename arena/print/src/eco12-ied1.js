/* Printable packs · Class XII Economics · Development Experience 1947-90 (with the colonial background). Original questions. */
module.exports = ({ T, PR }) => ({
num: "6", title: "Development Experience 1947-90", subject: "Economics",
...PR.theory,
passMeta: "Free printable CBSE Class XII Economics pack on the Indian economy on the eve of independence and 1950-90 for weak students: colonial agriculture and industry, planning goals, land reforms, Green Revolution, IPR 1956, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Economics pack on India's development experience 1947-90 for full marks: colonial legacy, goals of planning, Green Revolution and subsidies debate, import substitution, traps and HOTS questions with answer key.",
passCard: "For students who find Economics hard: just 4 pages. Colonial agriculture and industry, goals of planning, land reforms, Green Revolution and industrial policy as clue tables, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: colonial legacy, goals of planning, Green Revolution and the subsidies debate, import substitution, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.theoryPass,
  pages: 4,
  lead: "Questions come from <b>4 areas</b>: the colonial economy, the <b>goals of planning</b>, <b>agriculture</b> (land reforms, Green Revolution) and <b>industry and trade</b> (IPR 1956, import substitution). Learn the clue words.",
  topics: [
    { h: "Colonial economy (before 1947)", html: T(["Area", "What happened"], [
        ["Agriculture", "Stagnation: <b>zamindari</b> system, rent-seeking, low technology, forced <b>commercialisation</b> of crops"],
        ["Industry", "<b>De-industrialisation</b>: handicrafts destroyed; India became a raw-material supplier and a market for British goods"],
        ["Foreign trade", "Export of raw materials, import of finished goods; <b>export surplus</b> used to pay British expenses; <b>Suez Canal</b> (1869) tightened control"],
        ["Demography", "High birth and death rates; life expectancy about 32 years; literacy below 16%"]
      ]) },
    { h: "Goals of five-year plans", html: T(["If the case says…", "Goal"], [
        ["\"raise GDP and output\"", "Growth"],
        ["\"adopt new technology; women in jobs\"", "Modernisation"],
        ["\"produce food and machines at home; avoid foreign dependence\"", "Self-reliance"],
        ["\"benefits must reach the poor\"", "Equity"]
      ]) + '\n  <p style="font-size:13px">First plan: <b>1951</b>. Second plan (Mahalanobis): focus on <b>heavy industry</b>.</p>' },
    { h: "Agriculture after 1947", html: T(["Measure", "Key point"], [
        ["Land reforms", "Abolition of intermediaries (zamindars); <b>land ceiling</b>; tenancy reforms"],
        ["Green Revolution", "<b>HYV seeds</b> + fertilisers + irrigation; food self-sufficiency; mainly wheat, Punjab/Haryana first"],
        ["Marketed surplus", "Part of output sold in the market by farmers"],
        ["Subsidies debate", "Help small farmers adopt new technology vs. burden on budget and overuse of inputs"]
      ]) },
    { h: "Industry and trade 1950-90", html: T(["Policy", "Key point"], [
        ["Industrial Policy Resolution 1956", "Three schedules: A (state only), B (state leads, private may join), C (private)"],
        ["Licensing", "Licence needed to start or expand; aimed at balanced regional growth"],
        ["Small-scale industries", "Reserved products; employment; less capital needed"],
        ["Import substitution", "Produce at home instead of importing; <b>tariffs and quotas</b> protect domestic firms"]
      ]) }
  ],
  facts: [
    "India's first five-year plan began in <b>1951</b>.",
    "The <b>permanent settlement</b> (zamindari) was introduced by the British.",
    "The <b>Green Revolution</b> began in the mid-1960s with HYV seeds.",
    "<b>Mixed economy</b>: both public and private sectors.",
    "<b>IPR 1956</b> is the basis of the Second Five-Year Plan."
  ],
  solved: [
    { t: "Solved 1 · Planning goal", m: 3, c: "A plan document says: \"We will produce our own food grains and machines so that we do not depend on other nations.\"",
      q: "Identify and explain the goal.",
      a: ["<b>Self-reliance</b>. <span class=\"mk\">(1)</span>", "It means avoiding imports of goods that can be produced at home, especially food, so that India is not under foreign pressure. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · Colonial agriculture", m: 3, c: "Explain two causes of the stagnation of Indian agriculture under British rule.",
      q: "",
      a: ["<b>Zamindari system</b>: zamindars collected rent but did not invest in land; cultivators had no incentive. <span class=\"mk\">(1½)</span>", "<b>Commercialisation</b>: farmers were forced to grow cash crops for British industry, not food; low technology and irrigation. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 3 · IPR 1956", m: 3, c: "State the three categories of industries under the Industrial Policy Resolution 1956.",
      q: "",
      a: ["<b>Schedule A</b>: owned only by the state. <b>Schedule B</b>: state takes the lead, private sector supplements. <b>Schedule C</b>: left to the private sector. <span class=\"mk\">(1 × 3)</span>"] },
    { t: "Solved 4 · Green Revolution (6 marks)", m: 6, c: "Explain the Green Revolution, its benefits and its risks.",
      q: "",
      a: ["<b>Meaning:</b> large rise in food grain output from <b>HYV seeds</b> with fertilisers, pesticides and assured irrigation, from the mid-1960s. <span class=\"mk\">(2)</span>",
        "<b>Benefits:</b> self-sufficiency in food grains; marketed surplus grew, so prices fell; buffer stocks built. <span class=\"mk\">(2)</span>",
        "<b>Risks:</b> gains limited to wheat and certain regions at first; small farmers could not afford inputs; overuse of chemicals and groundwater. <span class=\"mk\">(2)</span>"] }
  ],
  mcq: [
    "India's first five-year plan started in: (a) 1950 (b) 1951 (c) 1956 (d) 1947",
    "The zamindari system was introduced by: (a) the Mughals (b) the British (c) the Marathas (d) the Planning Commission",
    "HYV seeds are linked to the: (a) White Revolution (b) Green Revolution (c) Blue Revolution (d) Yellow Revolution",
    "Import substitution aimed to: (a) protect domestic industry (b) increase imports (c) end tariffs (d) attract FDI"
  ],
  practice: [
    { t: "P1 · Goal", m: 3, c: "A plan aims at more use of new technology and more women in jobs. Identify and explain the goal.", n: 3 },
    { t: "P2 · De-industrialisation", m: 3, c: "What were the two main motives behind the British policy of de-industrialisation in India?", n: 4 },
    { t: "P3 · Land reforms", m: 3, c: "Explain abolition of intermediaries and land ceiling.", n: 4 },
    { t: "P4 · Small industry", m: 3, c: "Why were certain products reserved for small-scale industries?", n: 3 },
    { t: "P5 · Import substitution (6 marks)", m: 6, c: "Critically evaluate the policy of import substitution followed till 1990.", n: 8 }
  ],
  key: [
    "<b>P1</b> Modernisation: adopting new technology and changing social outlook (e.g. rights of women).",
    "<b>P2</b> Make India a supplier of raw materials for British industry, and a large market for British manufactured goods.",
    "<b>P3</b> Abolition of intermediaries: zamindars removed so tillers own land. Land ceiling: maximum land one person can own; surplus given to the landless.",
    "<b>P4</b> They use less capital and more labour, create employment, and needed protection from large firms.",
    "<b>P5</b> For: protected infant industries, built a diverse industrial base, saved forex. Against: inefficiency and poor quality, high costs, lack of competition, slow growth of exports.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (a)"
  ]
},
top: {
  weights: [
    ["Goals of planning (case-based)", "★★★", "Mixing modernisation with growth"],
    ["Green Revolution and the subsidies debate", "★★★", "Ignoring the risks and regional limits"],
    ["Colonial agriculture, industry and trade", "★★★", "Saying India had an import surplus"],
    ["IPR 1956, licensing, import substitution", "★★", "Mixing up Schedules A, B and C"],
    ["Land reforms; demographic profile", "★★", "Confusing land ceiling with consolidation"]
  ],
  weightNote: "Based on the 2024, 2025 and 2026 board papers, the 2025-26 and 2026-27 CBSE sample papers and the long-term pattern. With LPG reforms, this unit carries about 12 marks.",
  defs: [
    "<b>De-industrialisation:</b> decline of India's handicraft industries under colonial rule without growth of modern industry to replace them.",
    "<b>Commercialisation of agriculture:</b> growing crops for sale (indigo, cotton, jute) rather than for one's own consumption.",
    "<b>Marketed surplus:</b> the portion of agricultural output sold in the market by farmers.",
    "<b>Land ceiling:</b> fixing the maximum size of land that can be owned by an individual.",
    "<b>Import substitution:</b> replacing imports with domestic production, protected by tariffs and quotas."
  ],
  traps: [
    ["The Suez Canal (1869) reduced the cost of trade and tightened British control.", "<b>True.</b>"],
    ["The Second Five-Year Plan focused on agriculture.", "<b>False.</b> Heavy industry (Mahalanobis)."],
    ["Land ceiling means fixing the maximum land an individual can own.", "<b>True.</b>"],
    ["The Green Revolution benefited all crops and regions equally.", "<b>False.</b> Mainly wheat; Punjab, Haryana first."],
    ["Under IPR 1956, Schedule A industries were reserved for the state.", "<b>True.</b>"],
    ["Colonial India had an import surplus.", "<b>False.</b> An export surplus."],
    ["Marketed surplus means the total output of farmers.", "<b>False.</b> Only the part sold."],
    ["A mixed economy has only a public sector.", "<b>False.</b> Both public and private."]
  ],
  extra: [
    { h: "Subsidies debate (both sides)", html: T(["For subsidies", "Against subsidies"], [
        ["Small farmers can afford HYV seeds and fertiliser", "Big farmers gain most"],
        ["Encourage adoption of new technology", "Heavy burden on the budget"],
        ["Keep food prices affordable", "Overuse of fertilisers and water"]
      ]) }
  ],
  bad: "Green Revolution was good because production increased.",
  good: "Green Revolution raised output of <b>food grains</b> (especially wheat) through <b>HYV seeds, fertilisers and irrigation</b>, making India <b>self-sufficient</b> and creating a <b>marketed surplus</b>; but gains were uneven across regions and crops.",
  keywords: "zamindari · permanent settlement · commercialisation · de-industrialisation · export surplus · Suez Canal · occupational structure · growth · modernisation · self-reliance · equity · mixed economy · land ceiling · abolition of intermediaries · HYV seeds · Green Revolution · marketed surplus · subsidies · IPR 1956 · licensing · import substitution · tariffs and quotas.",
  hots: [
    { t: "H1 · Equity vs growth", m: 4, c: "\"Growth alone is not enough; benefits must reach the poor.\"",
      q: "Which goal of planning is stressed? Explain why it is needed alongside growth.",
      a: ["<b>Equity</b>. <span class=\"mk\">(1)</span>", "Growth may only benefit the rich. Equity ensures basic needs (food, housing, education, health) are met for all and inequality falls, so growth becomes inclusive. <span class=\"mk\">(3)</span>"] },
    { t: "H2 · Colonial trade", m: 3, c: "Colonial India ran an export surplus, yet it did not bring gold or forex into India.",
      q: "Explain why.",
      a: ["The surplus was used to pay for the <b>British administration and war expenses</b> and to import invisible services; it drained wealth instead of building reserves. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Protection", m: 4, c: "Indian car makers in the 1970s produced old models at high prices.",
      q: "Link this to the policy of the period.",
      a: ["<b>Import substitution</b> with tariffs, quotas and licensing protected firms from foreign competition. <span class=\"mk\">(2)</span>", "Without competition, there was little pressure to improve quality or cut costs, so consumers got poor products at high prices. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain the state of Indian industry, foreign trade and infrastructure on the eve of independence.", n: 9 },
    { t: "T2 · Goals", m: 4, c: "Explain the four goals of the five-year plans.", n: 6 },
    { t: "T3 · MCQ", m: 1, c: "Which was the main focus of the Second Five-Year Plan? (a) Agriculture (b) Heavy industry (c) Services (d) Exports" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: The Green Revolution created a marketed surplus. R: Farmers produced more than they consumed. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Demography", m: 3, c: "Describe the demographic condition of India under colonial rule.", n: 4 }
  ],
  key: [
    "<b>T1</b> Industry: de-industrialisation, few modern industries (cotton, jute, TISCO 1907). Trade: raw-material exports, finished-goods imports, export surplus drained. Infrastructure: railways, roads, ports built for British interests.",
    "<b>T2</b> Growth; modernisation; self-reliance; equity.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> High birth and death rates; high infant mortality (about 218 per 1,000); life expectancy about 32 years; low literacy (below 16%)."
  ]
}
});
