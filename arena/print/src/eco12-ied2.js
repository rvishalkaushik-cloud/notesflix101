/* Printable packs · Class XII Economics · Current Challenges facing the Indian Economy (human capital, rural development, employment, environment). Original questions. */
module.exports = ({ T, PR }) => ({
num: "7", title: "Current Challenges facing the Indian Economy", subject: "Economics",
...PR.theory,
passMeta: "Free printable CBSE Class XII Economics pack on human capital, rural development, employment and sustainable development for weak students: clue tables, solved cases, worker-population ratio and practice questions.",
topMeta: "Free printable CBSE Class XII Economics pack on current challenges for full marks: human capital vs physical capital, rural credit and marketing, informalisation and jobless growth, sustainable development strategies, traps and HOTS questions with answer key.",
passCard: "For students who find Economics hard: just 4 pages. Human capital, rural development, employment and environment as clue tables, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: human vs physical capital, rural credit and marketing, informalisation and jobless growth, sustainable development strategies, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.theoryPass,
  pages: 4,
  lead: "This unit carries about <b>20 marks</b>. Questions come from <b>4 topics</b>: human capital, rural development, employment and the environment. Learn the clue words.",
  topics: [
    { h: "Human capital", html: T(["If the case says…", "Source of human capital"], [
        ["\"spent on school and college\"", "Expenditure on education"],
        ["\"vaccination, clean water, hospital\"", "Expenditure on health"],
        ["\"firm trains its workers\"", "On-the-job training"],
        ["\"moved to the city for a better job\"", "Migration"],
        ["\"learnt about jobs and markets online\"", "Expenditure on information"]
      ]) + '\n  <p style="font-size:13px">Human capital is <b>intangible</b> and cannot be sold; physical capital is tangible and can be sold.</p>' },
    { h: "Rural development", html: T(["Area", "Key points"], [
        ["Rural credit", "<b>NABARD</b> (1982), cooperatives, regional rural banks; <b>SHGs</b> and microcredit"],
        ["Agricultural marketing", "Regulated markets, cooperative marketing, <b>MSP</b>, buffer stocks, PDS"],
        ["Diversification", "Into animal husbandry, fisheries, horticulture and non-farm jobs"],
        ["Organic farming", "No chemical fertilisers or pesticides; safe food, soil health; lower yields at first"]
      ]) },
    { h: "Employment", html: T(["Term", "Meaning"], [
        ["Worker-population ratio", "Workers ÷ Population × 100"],
        ["Formal sector", "Regular jobs with social security (public sector, firms with 10+ hired workers)"],
        ["Informal sector", "No social security; most of India's workers"],
        ["Disguised unemployment", "More people than needed on a job (common in farming)"],
        ["Jobless growth", "GDP grows without matching growth in jobs"],
        ["Casualisation", "Shift from self-employment and regular jobs to casual wage work"]
      ]) },
    { h: "Environment and sustainable development", html: T(["Term", "Meaning"], [
        ["Carrying capacity", "Resource extraction stays below regeneration; waste within absorptive capacity"],
        ["Absorptive capacity", "Ability of the environment to absorb degradation"],
        ["Sustainable development", "Meets present needs without harming future generations' ability to meet theirs"],
        ["Strategies", "CNG in transport, solar and wind power, biogas, mini-hydel, traditional knowledge, organic compost, biocomposting"]
      ]) }
  ],
  facts: [
    "<b>NABARD</b> was set up in <b>1982</b> for rural credit.",
    "<b>SHGs</b> pool small savings and lend to members, mostly rural women.",
    "Functions of environment: supplies resources, <b>assimilates waste</b>, sustains life, gives aesthetic services.",
    "<b>CPCB</b> (Central Pollution Control Board) monitors air and water pollution.",
    "Most rural workers are <b>self-employed</b>; urban workers are more often in <b>regular</b> jobs."
  ],
  solved: [
    { t: "Solved 1 · Source of human capital", m: 3, c: "A company sends its engineers on a six-month course to learn a new software, and then requires them to work for two years.",
      q: "Identify the source of human capital and explain it.",
      a: ["<b>On-the-job training</b>. <span class=\"mk\">(1)</span>", "Firms spend on training workers so that productivity rises; the firm gains from the higher productivity over the bond period. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · Worker-population ratio", m: 3, c: "A village has 1,000 people, of whom 400 are working.",
      q: "Calculate the worker-population ratio and say what it shows.",
      a: ["WPR = 400 ÷ 1,000 × 100 = <b>40%</b>. <span class=\"mk\">(1½)</span>", "40 out of every 100 people are actively contributing to production. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 3 · Organic farming", m: 3, c: "Rekha stops using chemical fertilisers and sells her vegetables at a higher price in the city.",
      q: "Explain two benefits of organic farming.",
      a: ["<b>Healthier food</b> without chemical residue; <b>higher income</b> from premium prices and exports. <span class=\"mk\">(1½ + 1½)</span>", "Also: protects soil health, cheaper inputs (local compost)."] },
    { t: "Solved 4 · Sustainable development (6 marks)", m: 6, c: "Explain any three strategies for sustainable development.",
      q: "",
      a: ["<b>Non-conventional energy</b>: solar and wind power replace thermal power, cutting pollution. <span class=\"mk\">(2)</span>",
        "<b>CNG in urban transport</b>: Delhi's switch reduced air pollution. <span class=\"mk\">(2)</span>",
        "<b>Biogas and organic compost</b> in rural areas: use waste, replace firewood and chemicals. <span class=\"mk\">(2)</span>"] }
  ],
  mcq: [
    "NABARD was set up in: (a) 1969 (b) 1982 (c) 1991 (d) 2000",
    "Disguised unemployment is found mainly in: (a) agriculture (b) IT (c) banking (d) the government",
    "Which is a source of human capital? (a) Machinery (b) Migration (c) Land (d) Buildings",
    "Absorptive capacity is the environment's ability to: (a) supply resources (b) absorb degradation (c) give beauty (d) grow crops"
  ],
  practice: [
    { t: "P1 · Human vs physical", m: 3, c: "Give three differences between human capital and physical capital.", n: 4 },
    { t: "P2 · WPR", m: 3, c: "A town has 800 people, 300 of whom are workers. Find the worker-population ratio.", n: 3 },
    { t: "P3 · SHGs", m: 3, c: "Explain the role of self-help groups in rural credit.", n: 4 },
    { t: "P4 · Jobless growth", m: 3, c: "What is jobless growth? Give one reason for it in India.", n: 3 },
    { t: "P5 · Agricultural marketing (6 marks)", m: 6, c: "Explain any three measures taken by the government to improve agricultural marketing.", n: 8 }
  ],
  key: [
    "<b>P1</b> Human capital is intangible, cannot be sold, is inseparable from its owner; physical capital is tangible, can be sold, separable. Human capital gives private and social benefits.",
    "<b>P2</b> 300 ÷ 800 × 100 = <b>37.5%</b>.",
    "<b>P3</b> SHGs encourage small savings, give small loans to members at reasonable rates, reduce dependence on moneylenders, empower women.",
    "<b>P4</b> GDP growth without proportionate job growth; capital-intensive technology, service-led growth.",
    "<b>P5</b> Regulated markets; cooperative marketing; infrastructure (storage, cold chains, roads); MSP and buffer stocks; PDS.",
    "<b>MCQs</b> 1 (b) · 2 (a) · 3 (b) · 4 (b)"
  ]
},
top: {
  weights: [
    ["Rural development: credit, marketing, diversification, organic farming", "★★★", "Writing generic answers without naming NABARD/SHGs/MSP"],
    ["Sustainable development and environment", "★★★", "Confusing absorptive and carrying capacity"],
    ["Human capital formation", "★★★", "Calling human capital tangible"],
    ["Employment: WPR, formal/informal, jobless growth", "★★", "Dividing workers by the labour force"],
    ["Image or data-based questions", "★★", "Not reading the source line in the data"]
  ],
  weightNote: "Based on the 2024, 2025 and 2026 board papers, the 2025-26 and 2026-27 CBSE sample papers and the long-term pattern. This unit carries about 20 marks, with case- and image-based questions.",
  defs: [
    "<b>Human capital:</b> the stock of skill and expertise of a nation at a point of time.",
    "<b>Human development:</b> the idea that education and health are integral to well-being, not just means to higher output.",
    "<b>Worker-population ratio:</b> workers as a percentage of the total population.",
    "<b>Sustainable development:</b> development that meets the needs of the present generation without compromising the ability of future generations to meet their needs (Brundtland Commission).",
    "<b>Environmental crisis:</b> when resource extraction exceeds regeneration and waste exceeds absorptive capacity."
  ],
  traps: [
    ["Human capital is tangible and can be sold.", "<b>False.</b> Intangible; inseparable from its owner."],
    ["WPR = Workers ÷ Labour force × 100.", "<b>False.</b> Divide by population."],
    ["Casual workers get social security benefits.", "<b>False.</b>"],
    ["An environmental crisis arises when extraction exceeds regeneration.", "<b>True.</b>"],
    ["Organic farming uses small amounts of chemical fertiliser.", "<b>False.</b> None."],
    ["SHGs mainly help rural women.", "<b>True.</b>"],
    ["Jobless growth means GDP growth without matching job growth.", "<b>True.</b>"],
    ["The formal sector employs most Indian workers.", "<b>False.</b> The informal sector does."]
  ],
  extra: [
    { h: "Human capital vs human development", html: T(["Human capital", "Human development"], [
        ["Education and health are means to raise productivity", "Education and health are ends in themselves"],
        ["Investment only if it raises output", "Every person has a right to be educated and healthy"]
      ]) }
  ],
  bad: "Sustainable development means using fewer resources.",
  good: "<b>Sustainable development</b> meets the needs of the <b>present</b> without compromising the ability of <b>future generations</b> to meet their own; it keeps extraction below regeneration and waste within absorptive capacity.",
  keywords: "human capital · on-the-job training · migration · human development · NABARD · SHGs · microcredit · regulated markets · MSP · buffer stock · diversification · organic farming · worker-population ratio · formal and informal sector · casualisation · disguised unemployment · jobless growth · absorptive capacity · carrying capacity · sustainable development · CNG · biogas.",
  hots: [
    { t: "H1 · Migration as investment", m: 3, c: "Arjun leaves his village for a factory job in Pune and earns three times more, though rent is high.",
      q: "Why is this called human capital formation?",
      a: ["<b>Migration</b> moves a person to where his skills earn more; the extra earnings exceed the costs of moving and higher living costs, so it is an investment in human capital. <span class=\"mk\">(3)</span>"] },
    { t: "H2 · Image-based", m: 4, c: "A picture shows a factory chimney releasing smoke over a river with dead fish.",
      q: "Which function of the environment is overloaded, and what is the consequence?",
      a: ["The <b>assimilation of waste</b> function is overloaded: waste exceeds <b>absorptive capacity</b>. <span class=\"mk\">(2)</span>", "Result: pollution, loss of biodiversity and health costs, leading to an environmental crisis. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Informalisation", m: 4, c: "A worker on a construction site gets daily wages, no leave and no provident fund.",
      q: "Identify the sector and the type of worker. State one concern.",
      a: ["<b>Informal sector</b>; a <b>casual wage worker</b>. <span class=\"mk\">(2)</span>", "No job security or social security; income uncertain. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain the role of education and health in human capital formation, and why India needs more public spending on both.", n: 9 },
    { t: "T2 · Rural credit", m: 4, c: "Explain the role of NABARD and SHGs in rural credit.", n: 6 },
    { t: "T3 · MCQ", m: 1, c: "Which is NOT a strategy for sustainable development? (a) Solar power (b) CNG buses (c) Burning crop residue (d) Biogas" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Disguised unemployment is common in Indian agriculture. R: More people work on a farm than needed, so their marginal product is zero. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Environment", m: 3, c: "State any three functions of the environment.", n: 4 }
  ],
  key: [
    "<b>T1</b> Education raises skills and earnings; health raises working capacity and years of work. Both have social benefits (spillovers) and many cannot afford them privately, so public spending is needed.",
    "<b>T2</b> NABARD: apex body for rural credit, refinances banks and coordinates. SHGs: savings-based small loans to members, especially women.",
    "<b>T3</b> (c).",
    "<b>T4</b> (a).",
    "<b>T5</b> Supplies renewable and non-renewable resources; assimilates waste; sustains life (genetic and biodiversity); provides aesthetic services."
  ]
}
});
