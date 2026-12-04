/* Printable packs · Class XII BST · Ch 3 Business Environment. Original cases. */
module.exports = ({ T }) => ({
num: "3", title: "Business Environment",
passMeta: "Free printable CBSE Class XII Business Studies Chapter 3 Business Environment pack for students who find BST hard: dimensions, importance and features as clue-word tables, solved case studies including 6-mark cases, and practice cases.",
topMeta: "Free printable CBSE Class XII Business Studies Chapter 3 pack for students aiming at full marks: marking-scheme keywords, 1-mark traps, dimension-spotting, HOTS cases with answer key.",
passCard: "For students who find BST hard: about 5 pages. Dimensions, importance and features of business environment as clue-word tables, solved case studies (incl. a 6-mark case), practice cases and MCQs. Free to view, print and download as PDF.",
topCard: "For full marks: marking-scheme keywords, dimension traps, importance vs features, demonetisation, HOTS cases and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  pages: 5,
  lead: "Almost every question here is <b>“identify the dimension / importance / feature”</b> from a short case. Learn the <b>clue words</b> below. Find the clue, name it, explain in two lines.",
  topics: [
    { h: "Dimensions of business environment", html: T(["If the case says…", "Write this dimension"], [
        ["\"interest rates, inflation, income, budget, GST rate, stock market\"", "Economic environment"],
        ["\"customs, traditions, lifestyle, health awareness, festivals, women working\"", "Social environment"],
        ["\"new machines, AI, online payments, e-commerce, new methods\"", "Technological environment"],
        ["\"government stability, peace, attitude of ministers to business\"", "Political environment"],
        ["\"new law, court order, ban by government, Act, rules\"", "Legal environment"]
      ]) + '\n  <p>⚠ \"Government passed a law\" = <b>legal</b>. \"Stable government / elections\" = <b>political</b>. \"Government cut tax rates\" = <b>economic</b>.</p>' },
    { h: "Importance of business environment", html: T(["If the case says…", "Write this point"], [
        ["\"was the first to spot the demand and launch\"", "Identification of opportunities (first mover advantage)"],
        ["\"noticed a rival coming and prepared early\"", "Identification of threats (early warning signals)"],
        ["\"got finance, raw material, machines from the environment\"", "Tapping useful resources"],
        ["\"adjusted quickly to changing tastes and technology\"", "Coping with rapid changes"],
        ["\"used the information to make plans and policies\"", "Assisting in planning and policy formulation"],
        ["\"kept watching changes, so results got better\"", "Improving performance"]
      ]) },
    { h: "Features of business environment", html: T(["If the case says…", "Write this feature"], [
        ["\"all outside forces taken together\"", "Totality of external forces"],
        ["\"customers, suppliers, rivals\" / \"economy, society, law\"", "Specific and general forces"],
        ["\"health awareness raised demand for organic food\" (one change causes another)", "Inter-relatedness"],
        ["\"keeps changing\"", "Dynamic nature"],
        ["\"cannot predict the future\"", "Uncertainty"],
        ["\"hard to understand all forces together\"", "Complexity"],
        ["\"sarees sell in India, not in the US\"", "Relativity (differs by place)"]
      ]) },
    { h: "Demonetisation (Nov 2016)", stars: "★", html: '<div class="box"><p>₹500 and ₹1,000 notes stopped being legal tender. <b>Features:</b> (1) a <b>tax administration measure</b> against black money; (2) shows the government <b>will not tolerate corruption</b>; (3) <b>channels savings into the formal financial system</b>; (4) aims at a <b>less-cash (digital) economy</b>.</p></div>' }
  ],
  facts: [
    "Business environment = the <b>sum total of all individuals, institutions and other forces</b> outside a business that may affect its performance.",
    "Customers, suppliers and competitors are <b>specific</b> forces; economic, social, legal forces are <b>general</b> forces.",
    "Being first to use an opportunity gives <b>first mover advantage</b>.",
    "A rise in the repo rate making loans costly is an <b>economic</b> change.",
    "A new law banning single-use plastic is a <b>legal</b> change."
  ],
  solved: [
    { t: "Solved 1 · Dimensions", m: 3, c: "More families in cities now want ready-to-cook meals because both parents work. At the same time, a cut in GST on packaged food lowered prices, and food apps make ordering easy.",
      q: "Identify the three dimensions of business environment. Quote the lines.",
      a: ["<b>Social</b>: “both parents work” (lifestyle change). <span class=\"mk\">(1)</span>", "<b>Economic</b>: “cut in GST on packaged food lowered prices”. <span class=\"mk\">(1)</span>", "<b>Technological</b>: “food apps make ordering easy”. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Importance", m: 3, c: "Before anyone else, Zippy Wheels spotted that students wanted cheap electric scooters and launched one. It became the market leader.",
      q: "Identify and explain the importance of business environment highlighted.",
      a: ["<b>Identification of opportunities and getting first mover advantage</b>: “before anyone else … launched one … became the market leader”. Understanding the environment helps a firm spot opportunities early and use them before competitors. <span class=\"mk\">(3)</span>"] },
    { t: "Solved 3 · Features", m: 3, c: "Growing awareness about fitness increased the demand for gym wear and also for protein snacks. Gym-wear makers find that what sells in one city may not sell in another.",
      q: "Identify two features of business environment highlighted.",
      a: ["<b>Inter-relatedness</b>: “awareness about fitness increased the demand for gym wear and also for protein snacks” (one change leads to others). <span class=\"mk\">(1½)</span>", "<b>Relativity</b>: “what sells in one city may not sell in another” (environment differs from place to place). <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 4 · Importance (6-mark case)", m: 6, c: "Sunbeam Solar Ltd. tracks government plans and customer trends closely. When it noticed that a large foreign rival was planning to enter India, it improved quality and cut costs in advance. It raised funds from banks and hired engineers from the market. Using all this information, it prepared a five-year plan.",
      q: "Identify and explain four points of importance of business environment highlighted.",
      a: ["<b>(i) Identification of threats and early warning signals</b>: “noticed that a large foreign rival was planning to enter … improved quality … in advance”. <span class=\"mk\">(1½)</span>",
        "<b>(ii) Tapping useful resources</b>: “raised funds from banks and hired engineers from the market”. Business gets inputs from the environment. <span class=\"mk\">(1½)</span>",
        "<b>(iii) Assisting in planning and policy formulation</b>: “using all this information, it prepared a five-year plan”. <span class=\"mk\">(1½)</span>",
        "<b>(iv) Improving performance</b>: “tracks government plans and customer trends closely”: firms that continuously monitor the environment perform better. <span class=\"mk\">(1½)</span>"] }
  ],
  mcq: [
    "Rising use of UPI payments is a change in the: (a) social (b) technological (c) legal (d) political environment",
    "“Business environment keeps changing” refers to its: (a) relativity (b) dynamic nature (c) complexity (d) uncertainty",
    "Customers and competitors are: (a) general forces (b) specific forces (c) internal forces (d) legal forces",
    "A court order banning firecrackers in a city is a change in the: (a) economic (b) social (c) legal (d) technological environment"
  ],
  practice: [
    { t: "P1 · Dimensions", m: 3, c: "A stable government after the elections, a new law on data privacy, and a rise in people's incomes all affected Shine Mobiles Ltd. Identify the dimensions.", n: 3 },
    { t: "P2 · Importance", m: 3, c: "When customers moved to online shopping, Rangrez Sarees quickly opened an online store and changed its delivery system. Identify and explain the importance highlighted.", n: 3 },
    { t: "P3 · Features", m: 3, c: "A tea company cannot predict how weather, prices and laws will change next year, and finds it hard to understand how all of them together will affect it. Identify two features.", n: 3 },
    { t: "P4 · Demonetisation", m: 3, c: "State any three features of demonetisation.", n: 3 },
    { t: "P5 · Dimensions (6-mark case)", m: 6, c: "Aqua Bottles Ltd. saw these changes in one year: (1) people became more aware of plastic pollution; (2) the government banned single-use plastic bottles; (3) a new machine to make bottles from plant material became available; (4) interest rates on business loans fell.<br>Identify the dimension behind each change and explain how each affects the company.", n: 8 }
  ],
  key: [
    "<b>P1</b> Political (stable government); Legal (law on data privacy); Economic (rise in incomes).",
    "<b>P2</b> Coping with rapid changes (or Improving performance): it adapted quickly to the shift to online shopping.",
    "<b>P3</b> Uncertainty (cannot predict); Complexity (hard to understand them together).",
    "<b>P4</b> Tax administration measure; government will not tolerate corruption/black money; channels savings into the formal system; aims at a less-cash/digital economy.",
    "<b>P5</b> (1) Social: demand for plastic bottles falls. (2) Legal: must stop single-use plastic. (3) Technological: chance to make eco-friendly bottles. (4) Economic: cheaper loans to buy the new machine.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (c)"
  ]
},
top: {
  weights: [
    ["Dimensions (economic, social, technological, political, legal)", "★★★", "Calling a new law \"political\"; calling a tax cut \"legal\""],
    ["Importance", "★★★", "Writing \"opportunities\" without \"first mover advantage\"; mixing threats with coping with change"],
    ["Features", "★★", "Mixing inter-relatedness (one change causes another) with complexity (hard to understand together)"],
    ["Demonetisation", "★", "Calling it an economic \"policy\" only; missing \"tax administration measure\""]
  ],
  weightNote: "Based on the 2024, 2025 and 2026 board papers, the 2025-26 and 2026-27 CBSE sample papers and the long-term pattern since 2015. This chapter usually carries about 4–6 marks.",
  defs: [
    "<b>Business environment:</b> the <b>sum total of all individuals, institutions and other forces</b> that are <b>outside the control</b> of a business enterprise but may affect its performance.",
    "<b>Economic environment:</b> interest rates, inflation, disposable income, stock market indices, value of the rupee.",
    "<b>Social environment:</b> customs, traditions, values, social trends, society's expectations from business.",
    "<b>Technological environment:</b> scientific improvements and innovations that give new ways of producing goods and services.",
    "<b>Political environment:</b> political conditions such as general stability and peace, and the attitude of elected representatives towards business.",
    "<b>Legal environment:</b> legislation passed by Parliament, administrative orders, court judgements, decisions of commissions and agencies."
  ],
  traps: [
    ["A new Act passed by Parliament is a political change.", "<b>False.</b> It is <b>legal</b>."],
    ["Change in the attitude of the government towards business is a legal change.", "<b>False.</b> It is <b>political</b>."],
    ["Business environment can be controlled by the business.", "<b>False.</b> These are <b>external</b> forces outside its control."],
    ["Competitors are a general force.", "<b>False.</b> They are a <b>specific</b> force."],
    ["Environment is the same everywhere.", "<b>False.</b> It is <b>relative</b>."],
    ["Early warning signals help a firm use opportunities first.", "<b>False.</b> Early warning signals relate to <b>threats</b>; first mover advantage relates to <b>opportunities</b>."],
    ["Demonetisation was a tax administration measure.", "<b>True.</b>"],
    ["Inflation is part of the social environment.", "<b>False.</b> It is <b>economic</b>."]
  ],
  extra: [
    { h: "Spot the dimension: tricky pairs", html: T(["Change", "Dimension", "Why"], [
        ["Government reduces corporate tax rate", "Economic", "affects costs and income"],
        ["Government bans a product", "Legal", "an order or law"],
        ["New government is friendly to foreign investors", "Political", "attitude of elected representatives"],
        ["Rising demand for vegan food", "Social", "values and lifestyle"],
        ["Rise in repo rate", "Economic", "interest rates"],
        ["Shift to cashless payments", "Technological", "new ways of doing business"]
      ]) }
  ],
  bad: "Importance: identification of threats. The company saw a threat.",
  good: "<b>Identification of threats and early warning signals</b>: “noticed that a foreign rival was planning to enter India”. Environmental awareness warns a firm of threats in time, so it can take measures (here, improving quality and cutting costs in advance).",
  keywords: "sum total of all individuals, institutions and other forces · outside the control · totality of external forces · specific and general forces · inter-relatedness · dynamic · uncertainty · complexity · relativity · first mover advantage · early warning signals · tapping useful resources · coping with rapid changes · planning and policy formulation · improving performance · tax administration measure · formal financial system · less-cash economy.",
  hots: [
    { t: "H1 · Five dimensions, one story", m: 5, c: "In one year, a bicycle maker saw: a rise in fuel prices that made people prefer cycling; a fitness trend among young people; a new government scheme with tax benefits for e-cycles; GPS-enabled bike-sharing apps; and a peaceful, stable government that welcomed manufacturers.",
      q: "Identify each dimension of the business environment.",
      a: ["Fuel prices: <b>economic</b>. Fitness trend: <b>social</b>. Tax benefits under a scheme: <b>economic</b> (tax policy); accept <b>legal</b> only if the case mentions a law. GPS apps: <b>technological</b>. Stable government: <b>political</b>. <span class=\"mk\">(1 × 5)</span>"] },
    { t: "H2 · Importance vs feature", m: 4, c: "A cosmetics firm said: “Trends change every season and we cannot be sure what will sell next year. But because we study the market, we often launch new products first and adjust quickly when tastes change.”",
      q: "Identify two features and two points of importance.",
      a: ["Features: <b>dynamic nature</b> (“trends change every season”), <b>uncertainty</b> (“cannot be sure”). <span class=\"mk\">(2)</span>", "Importance: <b>identification of opportunities / first mover advantage</b> (“launch new products first”), <b>coping with rapid changes</b> (“adjust quickly”). <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Demonetisation", m: 3, c: "After demonetisation, a small grocer started accepting digital payments and opened a bank account for his savings.",
      q: "Which two features of demonetisation does this reflect?",
      a: ["<b>Less-cash / digital economy</b> (digital payments). <b>Channelising savings into the formal financial system</b> (bank account). <span class=\"mk\">(1½ × 2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain any four points of importance of business environment with a short example each.", n: 9 },
    { t: "T2 · Features", m: 4, c: "Explain four features of business environment.", n: 6 },
    { t: "T3 · Dimension spotting", m: 3, c: "(i) Supreme Court orders all vehicles to meet new emission norms. (ii) Rising number of nuclear families. (iii) Fall in the value of the rupee. Identify the dimensions.", n: 3 },
    { t: "T4 · Statement I/II", m: 1, c: "Statement I: Business environment is relative. Statement II: Competitors are a general force. (a) Both true (b) Both false (c) I true, II false (d) I false, II true" },
    { t: "T5 · Which is NOT?", m: 1, c: "Which is NOT a feature of business environment? (a) Uncertainty (b) Relativity (c) Controllability (d) Complexity" }
  ],
  key: [
    "<b>T1</b> Any four: identification of opportunities (first mover advantage); identification of threats (early warning signals); tapping useful resources; coping with rapid changes; assisting in planning and policy formulation; improving performance.",
    "<b>T2</b> Any four: totality of external forces; specific and general forces; inter-relatedness; dynamic nature; uncertainty; complexity; relativity.",
    "<b>T3</b> (i) Legal (court order). (ii) Social. (iii) Economic.",
    "<b>T4</b> (c).",
    "<b>T5</b> (c)."
  ]
}
});
