/* Printable packs · Class XII Economics · India, Pakistan and China Compared. Original questions. */
module.exports = ({ T, PR }) => ({
num: "8", title: "India, Pakistan and China Compared", subject: "Economics",
...PR.theory,
passMeta: "Free printable CBSE Class XII Economics pack comparing India, Pakistan and China for weak students: development paths, China's reforms, Pakistan's path, indicators, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Economics India, China, Pakistan pack for full marks: dates and reforms, Great Leap Forward, one-child policy, sectoral growth, indicators, traps and HOTS questions with answer key.",
passCard: "For students who find Economics hard: just 4 pages. Dates, China's and Pakistan's paths and the comparison tables, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: dates and reforms, Great Leap Forward, one-child policy, sectoral growth, indicators, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.theoryPass,
  pages: 4,
  lead: "This chapter (about 8 marks) tests <b>dates</b>, <b>China's reforms</b>, <b>Pakistan's path</b> and <b>who is ahead on which indicator</b>. Learn the tables.",
  topics: [
    { h: "Similar starting points", html: T(["Event", "India", "Pakistan", "China"], [
        ["Became independent / republic", "1947", "1947", "1949 (People's Republic)"],
        ["First five-year plan", "1951", "1956", "1953"],
        ["Major reforms", "1991", "1988", "1978"]
      ]) },
    { h: "China's path", html: T(["Step", "What happened"], [
        ["Great Leap Forward (1958)", "Rapid industrialisation; backyard furnaces; <b>communes</b> for collective farming"],
        ["Cultural Revolution (1966-76)", "Students and professionals sent to work in the countryside"],
        ["Reforms (1978)", "Started with <b>agriculture</b> (land to households), then industry; <b>SEZs</b> for FDI; dual pricing"],
        ["One-child policy (1979)", "Slowed population growth; led to a low sex ratio and ageing"]
      ]) },
    { h: "Pakistan's path", html: T(["Feature", "What happened"], [
        ["Mixed economy", "Public and private sectors; import substitution"],
        ["1970s", "Nationalisation of key industries"],
        ["Reforms (1988)", "Denationalisation, private sector encouraged"],
        ["Weaknesses", "Dependence on <b>remittances</b> and <b>foreign aid</b>; volatile agriculture; political instability"]
      ]) },
    { h: "Who is ahead?", html: T(["Indicator", "Best of the three"], [
        ["GDP and growth rate", "<b>China</b>"],
        ["Human development (HDI), life expectancy, literacy", "<b>China</b>"],
        ["Lowest population growth", "<b>China</b>"],
        ["Highest population density", "<b>India</b>"],
        ["Urbanisation", "<b>China</b> highest"],
        ["Growth led by", "China: <b>manufacturing</b>; India and Pakistan: <b>services</b>"]
      ]) }
  ],
  facts: [
    "China's <b>Great Leap Forward</b> began in <b>1958</b>.",
    "China's <b>reforms</b> began in <b>1978</b>; Pakistan's in <b>1988</b>; India's in <b>1991</b>.",
    "China's growth was led by <b>manufacturing</b>.",
    "The <b>one-child policy</b> (1979) cut population growth in China.",
    "Pakistan's growth depended heavily on <b>remittances</b> and <b>foreign aid</b>."
  ],
  solved: [
    { t: "Solved 1 · Identify the programme", m: 3, c: "In 1958, a country asked people to set up small furnaces in their backyards and pooled farms into large communes.",
      q: "Identify the programme and state one result.",
      a: ["<b>Great Leap Forward</b> in China. <span class=\"mk\">(1)</span>", "It aimed at rapid industrialisation, but led to poor-quality output and a severe famine (droughts too), and was abandoned. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · One-child policy", m: 3, c: "State two effects of China's one-child policy.",
      q: "",
      a: ["<b>Lower population growth</b>; <b>fall in the sex ratio</b> (preference for sons); <b>ageing population</b> with fewer young workers. Any two. <span class=\"mk\">(1½ + 1½)</span>"] },
    { t: "Solved 3 · China's growth", m: 3, c: "Give three reasons for China's rapid growth after 1978.",
      q: "",
      a: ["Reforms started in <b>agriculture</b> and raised rural incomes; <b>SEZs</b> attracted FDI; strong base of <b>health, education and infrastructure</b> built earlier. <span class=\"mk\">(1 × 3)</span>"] },
    { t: "Solved 4 · Sectoral comparison (6 marks)", m: 6, c: "Compare the sectoral pattern of growth in India, Pakistan and China.",
      q: "",
      a: ["<b>China</b>: growth led by <b>manufacturing</b>; large shift of workers from agriculture to industry. <span class=\"mk\">(2)</span>",
        "<b>India and Pakistan</b>: growth led by <b>services</b>, while a large share of workers stayed in agriculture. <span class=\"mk\">(2)</span>",
        "Result: China's industrial jobs absorbed surplus farm labour; India and Pakistan saw slower job creation outside farming. <span class=\"mk\">(2)</span>"] }
  ],
  mcq: [
    "The Great Leap Forward was launched in: (a) 1949 (b) 1958 (c) 1966 (d) 1978",
    "China started economic reforms in: (a) 1978 (b) 1988 (c) 1991 (d) 1949",
    "Pakistan started economic reforms in: (a) 1978 (b) 1988 (c) 1991 (d) 2000",
    "Among the three, the highest HDI belongs to: (a) India (b) Pakistan (c) China (d) all equal"
  ],
  practice: [
    { t: "P1 · Communes", m: 3, c: "What was the commune system in China?", n: 3 },
    { t: "P2 · Pakistan", m: 3, c: "Explain two problems in Pakistan's growth path.", n: 4 },
    { t: "P3 · SEZs", m: 3, c: "Why did China set up Special Economic Zones?", n: 3 },
    { t: "P4 · Strategies", m: 3, c: "State two differences between the growth strategies of India and China.", n: 4 },
    { t: "P5 · Demography (6 marks)", m: 6, c: "Compare India, Pakistan and China on population growth, sex ratio, density and urbanisation.", n: 8 }
  ],
  key: [
    "<b>P1</b> Collective farming: people cultivated land together and shared output; started in 1958.",
    "<b>P2</b> Dependence on remittances and foreign aid; volatile agriculture; political instability; slow growth of manufacturing.",
    "<b>P3</b> To attract foreign investment and technology, boost exports and create jobs.",
    "<b>P4</b> China: manufacturing-led, reforms from agriculture first, SEZs. India: services-led, reforms began with industry and trade.",
    "<b>P5</b> Population growth lowest in China; sex ratio low in all three (China affected by one-child policy); density highest in India; urbanisation highest in China.",
    "<b>MCQs</b> 1 (b) · 2 (a) · 3 (b) · 4 (c)"
  ]
},
top: {
  weights: [
    ["China's reforms and their success", "★★★", "Saying China's reforms began with industry"],
    ["Comparison of indicators (growth, HDI, demography)", "★★★", "Giving India the highest HDI"],
    ["Great Leap Forward, Cultural Revolution, one-child policy", "★★★", "Wrong dates"],
    ["Pakistan's path", "★★", "Dating Pakistan's reforms to 1991"],
    ["Lessons for India", "★★", "Writing vague points without indicators"]
  ],
  weightNote: "Based on the 2024, 2025 and 2026 board papers, the 2025-26 and 2026-27 CBSE sample papers and the long-term pattern. This chapter carries about 8 marks; dates often come as match-the-following.",
  defs: [
    "<b>Great Leap Forward (1958):</b> a campaign to industrialise China rapidly, including backyard furnaces and communes.",
    "<b>Cultural Revolution (1966-76):</b> a campaign under Mao in which students and professionals were sent to the countryside.",
    "<b>Special Economic Zones:</b> areas with liberal rules to attract foreign investment and boost exports.",
    "<b>Dual pricing:</b> farmers and firms sold a fixed quota at government prices and the rest at market prices.",
    "<b>Liberty indicators:</b> measures of democratic participation and freedom (not in GDP or HDI)."
  ],
  traps: [
    ["China's growth was led mainly by services.", "<b>False.</b> Manufacturing."],
    ["Pakistan began reforms in 1991.", "<b>False.</b> 1988."],
    ["The Cultural Revolution began in 1966.", "<b>True.</b>"],
    ["China has the highest population density of the three.", "<b>False.</b> India does."],
    ["The one-child policy led to a fall in China's sex ratio.", "<b>True.</b>"],
    ["India's first five-year plan began in 1951.", "<b>True.</b>"],
    ["Pakistan's growth relied partly on remittances.", "<b>True.</b>"],
    ["China's reforms started with industry.", "<b>False.</b> Agriculture first."]
  ],
  extra: [
    { h: "Lessons for India", html: T(["From China", "From Pakistan"], [
        ["Invest early in health, education and infrastructure", "Avoid over-dependence on foreign aid and remittances"],
        ["Manufacturing-led growth absorbs labour", "Political stability matters for growth"],
        ["Reform agriculture first", "Keep agriculture resilient"]
      ]) }
  ],
  bad: "China grew fast because of reforms.",
  good: "China grew fast because reforms (from <b>1978</b>) began with <b>agriculture</b>, then <b>SEZs</b> drew FDI into <b>manufacturing</b>, built on an earlier base of <b>health, education and land reform</b>.",
  keywords: "Great Leap Forward · communes · Cultural Revolution · 1978 reforms · SEZs · dual pricing · one-child policy · sex ratio · ageing · manufacturing-led · services-led · remittances · foreign aid · nationalisation · 1988 reforms · HDI · life expectancy · population density · urbanisation · liberty indicators.",
  hots: [
    { t: "H1 · Match the dates", m: 3, c: "Match: (i) Great Leap Forward (ii) Pakistan's reforms (iii) China's reforms with 1958, 1978, 1988.",
      q: "",
      a: ["(i) <b>1958</b> (ii) <b>1988</b> (iii) <b>1978</b>. <span class=\"mk\">(1 × 3)</span>"] },
    { t: "H2 · Why China leads in HDI", m: 4, c: "China's HDI is far above India's and Pakistan's.",
      q: "Give two reasons.",
      a: ["China invested early in <b>basic health</b> (rural doctors, clinics) and <b>education</b>, before its reforms. <span class=\"mk\">(2)</span>", "Faster growth and poverty reduction raised incomes and life expectancy. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Liberty", m: 3, c: "A student says, \"China is better than India on every indicator.\"",
      q: "Do you agree? Explain.",
      a: ["No. On <b>liberty indicators</b> (democratic rights, freedom of expression), India does better. Development should be judged on both economic and liberty indicators. <span class=\"mk\">(3)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "\"China's reforms were well planned.\" Explain China's development path from 1949 to the reforms of 1978.", n: 9 },
    { t: "T2 · Pakistan", m: 4, c: "Explain the reasons for the slow growth of Pakistan.", n: 6 },
    { t: "T3 · MCQ", m: 1, c: "Which country's growth was led by manufacturing? (a) India (b) Pakistan (c) China (d) all three" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: China has a low sex ratio. R: The one-child policy and preference for sons. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Similarities", m: 3, c: "State three similarities in the development paths of India and Pakistan.", n: 4 }
  ],
  key: [
    "<b>T1</b> 1949 republic; 1953 plan; 1958 GLF with communes; 1966-76 Cultural Revolution; 1978 reforms: household responsibility in farming, SEZs, dual pricing, then industry.",
    "<b>T2</b> Political instability; dependence on remittances and foreign aid; volatile agriculture; low investment in human capital; slow manufacturing growth.",
    "<b>T3</b> (c).",
    "<b>T4</b> (a).",
    "<b>T5</b> Both started planning with a mixed economy; both followed import substitution; both relied on the public sector; both reformed later (1988, 1991); both are services-led."
  ]
}
});
