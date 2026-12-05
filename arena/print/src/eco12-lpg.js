/* Printable packs · Class XII Economics · Liberalisation, Privatisation and Globalisation. Original questions. */
module.exports = ({ T, PR }) => ({
num: "6", title: "Liberalisation, Privatisation and Globalisation", subject: "Economics",
...PR.theory,
passMeta: "Free printable CBSE Class XII Economics LPG reforms pack for weak students: the 1991 crisis, liberalisation measures, privatisation and disinvestment, globalisation, WTO, appraisal, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Economics LPG pack for full marks: reform measures sector by sector, Navratnas, outsourcing, WTO, GST and demonetisation, appraisal of reforms, traps and HOTS questions with answer key.",
passCard: "For students who find Economics hard: just 4 pages. The 1991 crisis, L, P and G measures as clue tables, WTO, and the plus and minus of reforms, with solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: reform measures sector by sector, Navratnas, outsourcing, WTO, GST and demonetisation, appraisal of reforms, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.theoryPass,
  pages: 4,
  lead: "Questions come from <b>4 areas</b>: <b>why 1991 happened</b>, the <b>L, P and G</b> measures, <b>WTO and outsourcing</b>, and the <b>appraisal</b> (good and bad effects). Learn the clue words.",
  topics: [
    { h: "The 1991 crisis", html: T(["Cause", "What it means"], [
        ["High fiscal deficit", "Government spent far more than it earned; huge borrowing"],
        ["BoP crisis", "Forex reserves fell to about two weeks of imports"],
        ["High inflation", "Prices rising fast"],
        ["Gulf war (1990)", "Oil prices shot up"],
        ["Help from IMF and World Bank", "Loans given on condition of reforms (stabilisation + structural adjustment)"]
      ]) },
    { h: "Liberalisation measures", html: T(["Sector", "Reform"], [
        ["Industrial", "Licensing abolished except a few (alcohol, cigarettes, hazardous chemicals, defence items, drugs)"],
        ["Financial", "CRR and SLR reduced; private and foreign banks allowed"],
        ["Tax", "Lower income and corporate tax rates; simpler indirect taxes (later GST)"],
        ["Foreign exchange", "Rupee devalued (1991); rate left more to the market"],
        ["Trade", "Import licensing and tariffs cut; export duties removed"]
      ]) },
    { h: "Privatisation and globalisation", html: T(["Term", "Meaning"], [
        ["Privatisation", "Transfer of ownership or management from public to private sector"],
        ["Disinvestment", "Government sells part of its shares in PSUs"],
        ["Navratna / Maharatna", "PSUs given more freedom to compete"],
        ["Globalisation", "Integrating the economy with the world economy"],
        ["Outsourcing", "A firm buys services (call centres, IT) from outside, often abroad"],
        ["WTO (1995)", "Replaced GATT (1948); rules-based trade, lower tariffs"]
      ]) },
    { h: "Appraisal of reforms", html: T(["Positive", "Negative"], [
        ["Faster GDP growth (mainly services)", "Neglect of agriculture; lower public investment"],
        ["Forex reserves rose", "Jobless growth"],
        ["More FDI and exports", "Small industries hurt by cheap imports"],
        ["Consumer choice improved", "Disinvestment of PSUs at low prices"]
      ]) }
  ],
  facts: [
    "The <b>New Economic Policy</b> was announced in <b>July 1991</b>.",
    "<b>WTO</b> was set up in <b>1995</b>, replacing <b>GATT</b> (1948).",
    "<b>GST</b> came into force on <b>1 July 2017</b>.",
    "<b>Demonetisation</b>: ₹500 and ₹1,000 notes withdrawn on <b>8 November 2016</b>.",
    "Reforms are sometimes summed up as <b>stabilisation</b> (short-term) and <b>structural</b> (long-term) measures."
  ],
  solved: [
    { t: "Solved 1 · Identify the reform", m: 3, c: "After 1991, a firm could start making soaps without government permission, and private banks were allowed to open branches.",
      q: "Identify the reform and the two measures.",
      a: ["<b>Liberalisation</b>. <span class=\"mk\">(1)</span>", "(i) <b>Industrial delicensing</b>: no licence to produce most goods. (ii) <b>Financial sector reform</b>: private banks allowed. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · Outsourcing", m: 3, c: "A US bank runs its customer helpline from Bengaluru.",
      q: "Name the practice and give two reasons India attracts it.",
      a: ["<b>Outsourcing</b>. <span class=\"mk\">(1)</span>", "India has <b>cheap skilled English-speaking workers</b> and <b>good IT and telecom</b> links. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · WTO", m: 3, c: "State three objectives of the WTO.",
      q: "",
      a: ["Set rules for world trade; reduce tariffs and non-tariff barriers; give all countries equal access to markets; expand trade in goods and services; settle trade disputes. Any three. <span class=\"mk\">(1 × 3)</span>"] },
    { t: "Solved 4 · Appraisal (6 marks)", m: 6, c: "\"Reforms helped growth but not everyone.\" Evaluate the economic reforms of 1991.",
      q: "",
      a: ["<b>Gains:</b> GDP grew faster, led by services; forex reserves rose strongly; more FDI and exports; better consumer goods. <span class=\"mk\">(3)</span>",
        "<b>Problems:</b> agriculture neglected (less public investment, fewer subsidies); <b>jobless growth</b>; small industries hurt by imports; disinvestment of PSUs at low values. <span class=\"mk\">(3)</span>"] }
  ],
  mcq: [
    "The New Economic Policy was introduced in: (a) 1985 (b) 1991 (c) 1995 (d) 2000",
    "The WTO was set up in: (a) 1948 (b) 1991 (c) 1995 (d) 2001",
    "Disinvestment means the government: (a) buys private firms (b) sells part of its PSU shares (c) closes PSUs (d) gives loans to PSUs",
    "GST came into effect on: (a) 1 April 2016 (b) 8 November 2016 (c) 1 July 2017 (d) 1 April 2018"
  ],
  practice: [
    { t: "P1 · Crisis", m: 3, c: "Explain any three causes of the economic crisis of 1991.", n: 4 },
    { t: "P2 · Financial reforms", m: 3, c: "Explain two reforms in the financial sector after 1991.", n: 4 },
    { t: "P3 · Navratna", m: 3, c: "What is a Navratna company? Why was this status given?", n: 3 },
    { t: "P4 · Agriculture", m: 3, c: "Give two reasons why reforms are said to have hurt agriculture.", n: 4 },
    { t: "P5 · NEP (6 marks)", m: 6, c: "Explain the three components of the New Economic Policy: liberalisation, privatisation and globalisation.", n: 8 }
  ],
  key: [
    "<b>P1</b> High fiscal deficit; BoP crisis and low forex reserves; high inflation; Gulf war oil shock; poor performance of PSUs.",
    "<b>P2</b> CRR and SLR reduced; private and foreign banks allowed; interest rates freed; FII investment in markets allowed.",
    "<b>P3</b> A profit-making PSU given greater financial and operational freedom to compete globally.",
    "<b>P4</b> Lower public investment in irrigation and infrastructure; fewer fertiliser subsidies; shift to cash crops for export; cheap imports.",
    "<b>P5</b> L: removing restrictions (delicensing, financial, tax, trade reforms). P: public to private ownership, disinvestment. G: integration with the world economy, outsourcing, WTO.",
    "<b>MCQs</b> 1 (b) · 2 (c) · 3 (b) · 4 (c)"
  ]
},
top: {
  weights: [
    ["Appraisal of reforms (often 6 marks)", "★★★", "Writing only positives"],
    ["Liberalisation measures by sector", "★★★", "Saying all industries were delicensed"],
    ["Globalisation, outsourcing, WTO", "★★★", "Dating WTO to 1948"],
    ["The 1991 crisis", "★★", "Missing the IMF / World Bank conditions"],
    ["Privatisation, disinvestment, Navratnas; GST, demonetisation", "★★", "Confusing disinvestment with nationalisation"]
  ],
  weightNote: "Based on the 2024, 2025 and 2026 board papers, the 2025-26 and 2026-27 CBSE sample papers and the long-term pattern. With 1950-90, this unit carries about 12 marks; the appraisal is a favourite 6-marker.",
  defs: [
    "<b>Liberalisation:</b> removing unnecessary government controls and restrictions on economic activity.",
    "<b>Privatisation:</b> transfer of ownership or management of public sector enterprises to the private sector.",
    "<b>Globalisation:</b> integration of the domestic economy with the world economy through trade, investment and technology.",
    "<b>Outsourcing:</b> a firm hiring regular services from external sources, often from other countries.",
    "<b>Stabilisation measures</b> are short-term (control inflation, BoP); <b>structural reforms</b> are long-term (improve efficiency)."
  ],
  traps: [
    ["GATT was replaced by the WTO in 1995.", "<b>True.</b>"],
    ["Outsourcing grew because of globalisation.", "<b>True.</b>"],
    ["After 1991 all industries were delicensed.", "<b>False.</b> A few stayed licensed (alcohol, tobacco, defence, hazardous chemicals, drugs)."],
    ["Disinvestment means the government buys shares of private firms.", "<b>False.</b> It sells its PSU shares."],
    ["India took IMF and World Bank loans with reform conditions.", "<b>True.</b>"],
    ["Demonetisation took place in 2017.", "<b>False.</b> 8 November 2016."],
    ["Growth after 1991 was led mainly by agriculture.", "<b>False.</b> Services."],
    ["CRR and SLR were reduced under financial reforms.", "<b>True.</b>"]
  ],
  extra: [
    { h: "GST and demonetisation (one-liners)", html: T(["Reform", "Aim"], [
        ["GST (2017)", "One nation, one tax: replaced many indirect taxes, removed cascading, a common national market"],
        ["Demonetisation (2016)", "Curb black money, counterfeit notes and terror funding; push digital payments"]
      ]) }
  ],
  bad: "Reforms were good as GDP increased.",
  good: "Reforms raised <b>GDP growth</b> (led by <b>services</b>) and <b>forex reserves</b>, but critics point to <b>neglect of agriculture</b>, <b>jobless growth</b> and harm to <b>small-scale industries</b>. A balanced answer gives both sides.",
  keywords: "fiscal deficit · BoP crisis · IMF · World Bank · stabilisation · structural reforms · liberalisation · delicensing · financial sector reform · tax reform · devaluation · privatisation · disinvestment · Navratna · Maharatna · globalisation · outsourcing · WTO · GATT · jobless growth · GST · demonetisation.",
  hots: [
    { t: "H1 · Which reform?", m: 4, c: "(i) The government sells 10% of its shares in an oil PSU. (ii) An Indian firm sets up a plant in Africa. (iii) A licence is no longer needed to make TVs.",
      q: "Identify the reform in each and explain one.",
      a: ["(i) <b>Privatisation</b> (disinvestment) (ii) <b>Globalisation</b> (iii) <b>Liberalisation</b> (industrial delicensing). <span class=\"mk\">(3)</span>", "Explanation of any one. <span class=\"mk\">(1)</span>"] },
    { t: "H2 · Jobless growth", m: 3, c: "GDP grew 7% a year after 2000, but employment grew far less.",
      q: "Name the situation and give one reason.",
      a: ["<b>Jobless growth</b>. Growth was led by capital- and skill-intensive services and industries, so output rose without many new jobs. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Small firms", m: 4, c: "Toy makers in a small town lose orders after cheap imports flood the market.",
      q: "Link this to reforms and suggest a remedy.",
      a: ["<b>Globalisation and trade liberalisation</b> cut tariffs, so cheap imports compete with small firms that lack scale and technology. <span class=\"mk\">(2)</span>", "Remedy: credit, technology and marketing support for small firms; quality standards; anti-dumping duties where imports are unfairly cheap. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "\"The reforms of 1991 were a response to a crisis.\" Explain the crisis and the main reform measures taken.", n: 9 },
    { t: "T2 · Globalisation", m: 4, c: "Explain how outsourcing and the WTO are linked to globalisation.", n: 6 },
    { t: "T3 · MCQ", m: 1, c: "Which industry still needs a licence after 1991? (a) Textiles (b) Cigarettes (c) Soaps (d) Bicycles" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: India approached the IMF in 1991. R: India's foreign exchange reserves had fallen to a very low level. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · GST", m: 3, c: "Explain any three benefits of GST.", n: 4 }
  ],
  key: [
    "<b>T1</b> Crisis: fiscal deficit, low forex reserves, inflation, Gulf war. Measures: delicensing, financial and tax reforms, devaluation and trade reforms, disinvestment, opening to FDI.",
    "<b>T2</b> Outsourcing: firms buy services globally due to IT links and cheap skills. WTO: lowers trade barriers, integrates markets.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> Removes cascading of taxes; one national market; better compliance and wider tax base; lower logistics costs; transparency."
  ]
}
});
