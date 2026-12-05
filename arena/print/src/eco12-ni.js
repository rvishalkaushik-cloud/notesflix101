/* Printable packs · Class XII Economics · National Income and Related Aggregates. Original questions; every figure checked. */
module.exports = ({ T, PR }) => ({
num: "1", title: "National Income and Related Aggregates", subject: "Economics",
...PR.num,
passMeta: "Free printable CBSE Class XII Economics National Income pack for weak students: aggregates, value added, income and expenditure methods, items included or excluded, real GDP, with solved and practice numericals.",
topMeta: "Free printable CBSE Class XII Economics National Income pack for full marks: precautions, NFIA traps, GDP and welfare, deflator, trap sheet and HOTS numericals with answer key.",
passCard: "For students who find Economics hard: just 4 pages. The aggregates ladder, three methods, what to include or exclude, real GDP, solved numericals (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: precautions for each method, NFIA and NIT traps, GDP and welfare, the deflator, a trap sheet, HOTS numericals and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.numPass,
  pages: 4,
  lead: "Almost every National Income question is a <b>numerical</b> on the aggregates ladder or one of the <b>3 methods</b>, plus a few <b>include/exclude</b> items. Learn these 4 tables.",
  topics: [
    { h: "The aggregates ladder", html: T(["To go from…", "Do this"], [
        ["Gross → Net", "<b>− Depreciation</b> (consumption of fixed capital)"],
        ["Market price (MP) → Factor cost (FC)", "<b>− Net indirect taxes</b> (indirect taxes − subsidies)"],
        ["Domestic → National", "<b>+ NFIA</b> (net factor income from abroad)"],
        ["<b>National income</b>", "= <b>NNP at FC</b>"]
      ]) },
    { h: "Value added method", html: T(["Step", "Formula"], [
        ["Value of output", "Sales + Change in stock"],
        ["Gross value added at MP", "Value of output − Intermediate consumption"],
        ["NDP at FC", "GVA at MP − Depreciation − Net indirect taxes"]
      ]) + '\n  <p style="font-size:13px">Counting only <b>value added</b> avoids <b>double counting</b> (counting intermediate goods twice).</p>' },
    { h: "Income and expenditure methods", html: T(["Income method (gives NDP at FC)", "Expenditure method (gives GDP at MP)"], [
        ["Compensation of employees", "Private final consumption expenditure"],
        ["Rent + Interest + Profit (operating surplus)", "Government final consumption expenditure"],
        ["Mixed income of self-employed", "Gross domestic capital formation"],
        ["", "Net exports (exports − imports)"]
      ]) },
    { h: "Include or exclude?", html: T(["Item", "In national income?"], [
        ["Old-age pension, scholarship, gifts (transfer payments)", "<b>No</b>"],
        ["Sale of a second-hand car", "<b>No</b> (but the dealer's commission: <b>yes</b>)"],
        ["Imputed rent of an owner-occupied house", "<b>Yes</b>"],
        ["Services of a homemaker", "<b>No</b>"],
        ["Interest on national debt", "<b>No</b> (transfer)"],
        ["Free services by the employer (e.g. housing)", "<b>Yes</b> (compensation in kind)"]
      ]) }
  ],
  facts: [
    "<b>Income is a flow</b>; wealth and capital are <b>stocks</b>.",
    "<b>Final goods</b> are used for consumption or investment; <b>intermediate goods</b> are used up in production.",
    "A <b>normal resident</b> lives in a country and has a centre of interest there for at least a year.",
    "<b>GDP deflator</b> = Nominal GDP ÷ Real GDP × 100.",
    "If NFIA is <b>negative</b>, domestic income is <b>greater</b> than national income."
  ],
  solved: [
    { t: "Solved 1 · Aggregates", m: 3, c: "GDP at MP ₹6,000 crore; depreciation ₹400 crore; net indirect taxes ₹500 crore; NFIA (−) ₹100 crore.",
      q: "Calculate national income.",
      a: ["NNP at FC = GDP at MP − Depreciation − NIT + NFIA <span class=\"mk\">(1)</span>", "= 6,000 − 400 − 500 + (−100) = <b>₹5,000 crore</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · Value added", m: 3, c: "Firm A grows cotton worth ₹500 (no inputs) and sells it to Firm B. Firm B makes cloth and sells it to consumers for ₹900.",
      q: "Find the value added by each firm and the GDP.",
      a: ["Value added: A = ₹500; B = 900 − 500 = ₹400. <span class=\"mk\">(2)</span>", "GDP = 500 + 400 = <b>₹900</b> (= value of final goods). <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Real GDP", m: 3, c: "Nominal GDP is ₹2,400 crore and the GDP deflator is 120.",
      q: "Calculate real GDP.",
      a: ["Real GDP = Nominal GDP ÷ Deflator × 100 <span class=\"mk\">(1)</span>", "= 2,400 ÷ 120 × 100 = <b>₹2,000 crore</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 4 · Two methods (6 marks)", m: 6, c: "(₹ crore) Compensation of employees 800; rent 200; interest 150; profit 350; mixed income 300; PFCE 1,500; GFCE 300; GDCF 400; net exports (−)100; depreciation 150; net indirect taxes 150; NFIA (−)50.",
      q: "Calculate national income by the income method and the expenditure method.",
      a: ["<b>Income method:</b> NDP at FC = 800 + 200 + 150 + 350 + 300 = 1,800. NNP at FC = 1,800 + (−50) = <b>₹1,750 crore</b>. <span class=\"mk\">(3)</span>",
        "<b>Expenditure method:</b> GDP at MP = 1,500 + 300 + 400 − 100 = 2,100. NNP at FC = 2,100 − 150 − 150 − 50 = <b>₹1,750 crore</b>. Both methods agree. <span class=\"mk\">(3)</span>"] }
  ],
  mcq: [
    "National income is: (a) NNP at MP (b) NNP at FC (c) GDP at MP (d) NDP at FC",
    "Which is a flow? (a) Wealth (b) Capital (c) Income (d) Stock of money",
    "Old-age pension is a: (a) factor income (b) transfer payment (c) capital receipt (d) mixed income",
    "NFIA is added to convert: (a) domestic to national (b) MP to FC (c) gross to net (d) nominal to real"
  ],
  practice: [
    { t: "P1 · Aggregates", m: 3, c: "GNP at MP ₹8,000 crore; depreciation ₹500 crore; net indirect taxes ₹700 crore. Calculate NNP at FC.", n: 3 },
    { t: "P2 · Value added", m: 3, c: "A farmer sells wheat for ₹200 to a miller. The miller sells flour for ₹350 to a baker. The baker sells bread for ₹600 to consumers. Find the value added at each stage.", n: 4 },
    { t: "P3 · Include or exclude", m: 3, c: "Give reasons: (i) scholarship to students (ii) imputed rent of an owner-occupied house (iii) sale of a second-hand car.", n: 4 },
    { t: "P4 · Deflator", m: 3, c: "Nominal GDP is ₹3,300 crore and real GDP is ₹3,000 crore. Calculate the GDP deflator.", n: 3 },
    { t: "P5 · Expenditure method (6 marks)", m: 6, c: "(₹ crore) PFCE 4,000; GFCE 800; net domestic capital formation 600; depreciation 200; net exports (−)100; net indirect taxes 400; NFIA 50. Calculate GDP at MP and national income.", n: 8 }
  ],
  key: [
    "<b>P1</b> 8,000 − 500 − 700 = <b>₹6,800 crore</b>.",
    "<b>P2</b> Farmer 200; miller 150; baker 250; total 600 = value of bread.",
    "<b>P3</b> (i) Excluded: transfer payment. (ii) Included: a productive service. (iii) Excluded: already counted when new; only commission is included.",
    "<b>P4</b> 3,300 ÷ 3,000 × 100 = <b>110</b>.",
    "<b>P5</b> GDCF = 800. GDP at MP = 4,000 + 800 + 800 − 100 = <b>₹5,500 crore</b>. NNP at FC = 5,500 − 200 − 400 + 50 = <b>₹4,950 crore</b>.",
    "<b>MCQs</b> 1 (b) · 2 (c) · 3 (b) · 4 (a)"
  ]
},
top: {
  ...PR.numTop,
  split: "<b>Marks split used in CBSE marking schemes:</b> 1 mark for the <b>correct formula</b>, 1–2 for <b>substitution</b>, ½–1 for the <b>answer with unit</b> (₹ crore). In 6-mark questions, two methods usually carry 3 marks each, or 4 marks for the numerical and 2 for precautions.",
  weights: [
    ["Aggregates and the 3 methods (numericals)", "★★★", "Adding NFIA when asked for domestic income"],
    ["Value added method with precautions", "★★★", "Counting intermediate consumption"],
    ["Include or exclude items", "★★★", "Including transfer payments or second-hand sales"],
    ["Real vs nominal GDP; GDP and welfare", "★★", "Calling GDP a perfect index of welfare"],
    ["Basic concepts: stock/flow, final/intermediate", "★★", "Classifying by the good, not by its use"]
  ],
  weightNote: "Based on the 2024, 2025 and 2026 board papers, the 2025-26 and 2026-27 CBSE sample papers and the long-term pattern. National income carries about 10 marks of the 40 in Macroeconomics.",
  defs: [
    "<b>National income:</b> the sum of factor incomes earned by the <b>normal residents</b> of a country during a year (NNP at FC).",
    "<b>Domestic territory:</b> the political frontiers plus ships and aircraft operated by residents, fishing vessels and oil rigs in its waters, and its embassies and military bases abroad.",
    "<b>NFIA:</b> factor income earned by residents from abroad − factor income paid to non-residents.",
    "<b>Double counting:</b> counting the value of a commodity more than once; avoided by the value added method or by counting only final goods.",
    "<b>Real GDP:</b> GDP at constant (base year) prices; <b>nominal GDP:</b> at current prices."
  ],
  traps: [
    ["Transfer payments are included in national income.", "<b>False.</b> No production takes place."],
    ["The sale of second-hand goods is included in GDP.", "<b>False.</b> Only the commission is."],
    ["Interest on national debt is a factor income.", "<b>False.</b> It is a transfer payment."],
    ["Domestic income exceeds national income when NFIA is negative.", "<b>True.</b>"],
    ["India's embassy in Paris is part of India's domestic territory.", "<b>True.</b>"],
    ["A higher GDP always means higher welfare.", "<b>False.</b> Distribution, non-monetary exchange and externalities matter."],
    ["Own-account production of goods is included.", "<b>True.</b>"],
    ["Services of a homemaker are included in national income.", "<b>False.</b> No market value is recorded."]
  ],
  extra: [
    { h: "Why GDP is not a perfect index of welfare", html: T(["Reason", "What it means"], [
        ["Distribution of GDP", "If income goes to a few, most people may not be better off."],
        ["Non-monetary exchanges", "Homemakers' work and barter are left out."],
        ["Externalities", "Pollution (negative) or a public park (positive) is not counted."],
        ["Composition of GDP", "More weapons and fewer food items may not raise welfare."]
      ]) }
  ],
  bad: "Precaution: avoid double counting.",
  good: "Precautions (value added method): ① count only <b>value added</b>, not the value of output, to avoid <b>double counting</b>; ② exclude the <b>sale of second-hand goods</b> (include the commission); ③ include <b>own-account production</b> (e.g. a farmer keeping part of his crop).",
  keywords: "normal resident · domestic territory · factor income · NFIA · net indirect taxes · depreciation · NNP at FC · value added · intermediate consumption · double counting · compensation of employees · operating surplus · mixed income · PFCE · GFCE · GDCF · net exports · transfer payments · imputed rent · real GDP · GDP deflator · externalities.",
  hots: [
    { t: "H1 · Find NFIA", m: 4, c: "National income ₹5,000 crore; NDP at MP ₹5,600 crore; net indirect taxes ₹500 crore.",
      q: "Calculate NFIA.",
      a: ["NDP at FC = 5,600 − 500 = ₹5,100 crore. <span class=\"mk\">(2)</span>", "NFIA = NNP at FC − NDP at FC = 5,000 − 5,100 = <b>(−) ₹100 crore</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Real growth", m: 3, c: "Nominal GDP: Year 1 ₹1,000 crore (price index 100); Year 2 ₹1,320 crore (price index 120).",
      q: "Find the real growth rate.",
      a: ["Real GDP in Year 2 = 1,320 ÷ 120 × 100 = ₹1,100 crore. <span class=\"mk\">(1½)</span>", "Real growth = (1,100 − 1,000) ÷ 1,000 × 100 = <b>10%</b> (nominal growth of 32% is mostly prices). <span class=\"mk\">(1½)</span>"] },
    { t: "H3 · Externality", m: 4, c: "A new factory adds ₹50 crore to GDP but pours waste into the river used by villagers.",
      q: "Is GDP a good index of welfare here? Explain.",
      a: ["No. The pollution is a <b>negative externality</b>: it harms villagers' health and income but no one pays for it, so it is not subtracted from GDP. <span class=\"mk\">(2)</span>", "GDP rises by ₹50 crore while welfare may fall. So GDP <b>overstates</b> welfare. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "(₹ crore) Compensation of employees 1,200; rent 300; interest 250; profit 600 (of which dividends 200); mixed income 450; NFIA (−)50; depreciation 100; net indirect taxes 200. Calculate national income and GDP at MP.", n: 8 },
    { t: "T2 · Double counting", m: 4, c: "Explain the problem of double counting with an example and give two ways to avoid it.", n: 6 },
    { t: "T3 · MCQ", m: 1, c: "Which is included in national income? (a) Lottery winnings (b) Imputed rent of own house (c) Purchase of shares (d) Pocket money" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Capital gains are not included in national income. R: They do not arise from current production. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Precautions", m: 3, c: "State three precautions while estimating national income by the income method.", n: 4 }
  ],
  key: [
    "<b>T1</b> NDP at FC = 1,200 + 300 + 250 + 600 + 450 = 2,800 (dividends are part of profit; do not add again). National income = 2,800 − 50 = <b>₹2,750 crore</b>. GDP at MP = 2,800 + 100 + 200 = <b>₹3,100 crore</b>.",
    "<b>T2</b> Example: wheat → flour → bread counted at each stage. Avoid by (i) value added method (ii) counting only final goods.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> Exclude transfer payments; exclude capital gains; exclude income from sale of second-hand goods and illegal activities; include income in kind and imputed rent."
  ]
}
});
