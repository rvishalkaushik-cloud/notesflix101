/* Printable packs · Class XII Economics · Balance of Payments. Original questions; every figure checked. */
module.exports = ({ T, PR }) => ({
num: "5", title: "Balance of Payments", subject: "Economics",
...PR.num,
passMeta: "Free printable CBSE Class XII Economics Balance of Payments pack for weak students: current and capital account, BoT, autonomous and accommodating transactions, exchange rate systems, depreciation, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Economics Balance of Payments pack for full marks: classification with debit and credit, BoP deficit, flexible exchange rate, depreciation vs devaluation, traps and HOTS questions with answer key.",
passCard: "For students who find Economics hard: just 4 pages. Where each transaction goes, BoT vs BoP, autonomous vs accommodating, exchange rate systems, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: classification with debit and credit, BoP deficit, flexible exchange rate, depreciation vs devaluation, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.numPass,
  pages: 4,
  lead: "Questions here ask you to <b>place a transaction</b> in the right account, compute <b>BoT</b> or the <b>current account</b>, or explain the <b>exchange rate</b>. Learn these 4 tables.",
  topics: [
    { h: "Current or capital account?", html: T(["Transaction", "Account · side (for India)"], [
        ["Export / import of goods", "Current (visibles) · credit / debit"],
        ["Software or tourism services sold / bought", "Current (invisibles) · credit / debit"],
        ["Remittances from Indians working abroad", "Current (transfers) · credit"],
        ["Interest or dividend paid to foreigners", "Current (income) · debit"],
        ["FDI or FPI into India; loan from abroad", "Capital · credit"],
        ["Indian firm buys a firm abroad; India repays a loan", "Capital · debit"]
      ]) },
    { h: "BoT, current account and BoP", html: T(["Term", "Formula"], [
        ["Balance of trade (BoT)", "Exports of goods − Imports of goods"],
        ["Current account balance", "BoT + Net services + Net income + Net transfers"],
        ["Balance of payments", "Current account + Capital account (+ errors and omissions)"]
      ]) },
    { h: "Autonomous vs accommodating", html: T(["Autonomous", "Accommodating"], [
        ["Made for profit or other economic motives", "Made to cover a BoP gap"],
        ["Independent of the BoP position", "Depend on the BoP position"],
        ["Decide the BoP surplus or deficit", "Settle it (e.g. using forex reserves)"]
      ]) + '\n  <p style="font-size:13px"><b>BoP deficit</b>: autonomous receipts < autonomous payments.</p>' },
    { h: "Exchange rate systems", html: T(["System", "Rate set by"], [
        ["Fixed", "Government / central bank"],
        ["Flexible (floating)", "Demand and supply of foreign exchange"],
        ["Managed floating", "Market, with central bank stepping in to limit swings"]
      ]) + '\n  <p style="font-size:13px"><b>Depreciation</b>: fall in the rupee\'s value in a flexible system (₹80 → ₹85 per $). <b>Devaluation</b>: the government lowers it in a fixed system.</p>' }
  ],
  facts: [
    "<b>BoP</b> is a record of all economic transactions between residents and the rest of the world in a year.",
    "BoP always <b>balances</b> in the accounting sense (with errors and omissions).",
    "<b>Demand for forex</b>: imports, travel abroad, investment abroad, buying assets abroad.",
    "<b>Supply of forex</b>: exports, foreign tourists, foreign investment, remittances.",
    "Rupee depreciation makes Indian <b>exports cheaper</b> and imports dearer."
  ],
  solved: [
    { t: "Solved 1 · Classify", m: 3, c: "Classify for India with debit/credit: (i) import of machinery (ii) borrowing from the World Bank (iii) remittances from NRIs (iv) FDI in an Indian firm (v) an Indian company buys a firm in the UK (vi) payment for software services imported.",
      q: "",
      a: ["(i) Current, debit (ii) Capital, credit (iii) Current, credit <span class=\"mk\">(1½)</span>", "(iv) Capital, credit (v) Capital, debit (vi) Current, debit <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 2 · BoT and current account", m: 3, c: "(₹ crore) Exports of goods 500; imports of goods 700; net services +150; net transfers +50; net income (−)30.",
      q: "Find the BoT and the current account balance.",
      a: ["BoT = 500 − 700 = <b>(−) 200</b> (deficit). <span class=\"mk\">(1½)</span>", "Current account = −200 + 150 + 50 − 30 = <b>(−) 30</b> (deficit). <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 3 · Depreciation", m: 3, c: "The rupee moves from ₹80 to ₹85 per US dollar under a flexible system.",
      q: "Identify the change and its effect on exports.",
      a: ["<b>Depreciation</b> of the rupee (more rupees per dollar). <span class=\"mk\">(1)</span>", "Indian goods become cheaper for foreigners, so <b>exports rise</b>; imports become dearer. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 4 · Flexible exchange rate (6 marks)", m: 6, c: "Explain how the exchange rate is fixed in a flexible system, and what happens when Indians' demand for foreign travel rises.",
      q: "",
      a: ["The equilibrium rate is where the <b>demand for forex</b> (downward sloping: dearer forex → fewer imports) equals the <b>supply of forex</b> (upward sloping: dearer forex → more exports). <span class=\"mk\">(3)</span>",
        "More travel abroad raises demand for forex; the demand curve shifts right, the rate rises (e.g. ₹83 → ₹85 per $): the <b>rupee depreciates</b> and more forex is bought at the new rate. <span class=\"mk\">(3)</span>"] }
  ],
  mcq: [
    "Remittances from abroad are recorded in the: (a) capital account (b) current account (c) both (d) neither",
    "₹ per $ rises from 82 to 84. This is: (a) appreciation (b) depreciation of the rupee (c) devaluation (d) revaluation",
    "Foreign direct investment is recorded in the: (a) current account (b) capital account (c) BoT (d) services",
    "Under managed floating: (a) RBI never intervenes (b) RBI steps in to limit swings (c) the government fixes the rate (d) the rate is set by gold"
  ],
  practice: [
    { t: "P1 · Classify", m: 3, c: "Classify for India: (i) export of tea (ii) foreign tourists spend in India (iii) India repays an IMF loan (iv) interest paid on a foreign loan (v) an NRI buys shares in an Indian firm (vi) gift sent by an Indian to a relative abroad.", n: 4 },
    { t: "P2 · BoT", m: 3, c: "(₹ crore) Exports of goods 1,200; imports of goods 1,500; net invisibles +400. Find the BoT and the current account balance.", n: 3 },
    { t: "P3 · Depreciation vs devaluation", m: 3, c: "Distinguish between depreciation and devaluation.", n: 4 },
    { t: "P4 · Demand for forex", m: 3, c: "Explain any two reasons why people demand foreign exchange.", n: 4 },
    { t: "P5 · BoP deficit (6 marks)", m: 6, c: "Autonomous receipts are ₹900 crore and autonomous payments are ₹1,100 crore. Explain autonomous and accommodating transactions, find the BoP position and say how it is settled.", n: 8 }
  ],
  key: [
    "<b>P1</b> (i) Current, credit (ii) Current, credit (iii) Capital, debit (iv) Current, debit (v) Capital, credit (vi) Current, debit.",
    "<b>P2</b> BoT = (−) 300; current account = (+) 100.",
    "<b>P3</b> Depreciation: market-driven fall in a flexible system. Devaluation: deliberate fall by the government in a fixed system.",
    "<b>P4</b> Import of goods and services; travel abroad; investment abroad; buying assets or sending gifts abroad.",
    "<b>P5</b> BoP deficit of <b>₹200 crore</b>; met by accommodating transactions such as drawing down forex reserves or borrowing from the IMF.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.numTop,
  split: "<b>Marks split used in CBSE marking schemes:</b> classification needs <b>account + side</b>. For exchange-rate questions: meaning, <b>shift of the curve</b>, and the <b>effect on the rate</b>; a diagram with labelled axes gains marks.",
  weights: [
    ["Current vs capital account (classification)", "★★★", "Putting remittances in the capital account"],
    ["Exchange rate systems; depreciation vs devaluation", "★★★", "Calling a market fall devaluation"],
    ["Demand and supply of forex (flexible rate)", "★★★", "Shifting the wrong curve"],
    ["Autonomous vs accommodating; BoP deficit", "★★", "Counting accommodating items in the deficit"],
    ["BoT vs BoP", "★★", "Including services in BoT"]
  ],
  weightNote: "Based on the 2024, 2025 and 2026 board papers, the 2025-26 and 2026-27 CBSE sample papers and the long-term pattern. BoP and forex carry about 6 marks.",
  defs: [
    "<b>Balance of payments:</b> a systematic record of all economic transactions between the residents of a country and the rest of the world in a year.",
    "<b>Current account:</b> records exports and imports of goods and services, factor income and transfers.",
    "<b>Capital account:</b> records transactions that change assets or liabilities of residents (FDI, FPI, loans, banking capital).",
    "<b>Foreign exchange rate:</b> the price of one unit of foreign currency in terms of domestic currency.",
    "<b>Managed floating:</b> the rate is market-determined but the central bank intervenes to reduce sharp movements."
  ],
  traps: [
    ["A BoP surplus means a current account surplus.", "<b>False.</b> The capital account counts too."],
    ["Depreciation is done by the government.", "<b>False.</b> That is devaluation."],
    ["A rise in the exchange rate (₹ per $) makes imports cheaper.", "<b>False.</b> Imports become dearer."],
    ["An Indian buying foreign shares is a capital account debit.", "<b>True.</b>"],
    ["BoT includes trade in services.", "<b>False.</b> Only goods (visibles)."],
    ["In a flexible system, the RBI fixes the rate.", "<b>False.</b> Demand and supply do."],
    ["Remittances by workers abroad are recorded in the current account.", "<b>True.</b>"],
    ["Accommodating transactions are made for profit.", "<b>False.</b> They settle a BoP gap."]
  ],
  extra: [
    { h: "Effects of rupee depreciation", html: T(["Group", "Effect"], [
        ["Exporters", "Gain: goods cheaper abroad, more orders"],
        ["Importers (e.g. oil)", "Lose: imports cost more in rupees"],
        ["Foreign tourists", "India becomes cheaper to visit"],
        ["Prices at home", "Can rise because imported inputs cost more"]
      ]) }
  ],
  bad: "Remittances are capital receipts because money comes into India.",
  good: "Remittances from Indians working abroad are <b>current account, credit (transfers)</b>: they are one-way receipts that do not create a liability or change assets.",
  keywords: "residents · rest of the world · current account · visibles · invisibles · transfers · factor income · capital account · FDI · FPI · BoT · current account deficit · autonomous transactions · accommodating transactions · forex reserves · errors and omissions · exchange rate · fixed · flexible · managed floating · depreciation · devaluation · appreciation · revaluation.",
  hots: [
    { t: "H1 · Full BoP", m: 4, c: "(₹ crore) Exports of goods 800; imports of goods 1,000; net services +120; net transfers +60; net income (−)20; net FDI +150; net FPI (−)50; net loans +40.",
      q: "Find the current account, capital account and overall BoP.",
      a: ["Current account = −200 + 120 + 60 − 20 = <b>(−) 40</b>. Capital account = 150 − 50 + 40 = <b>(+) 140</b>. <span class=\"mk\">(3)</span>", "Overall BoP = <b>(+) 100</b> surplus; reserves rise. <span class=\"mk\">(1)</span>"] },
    { t: "H2 · Travel boom", m: 3, c: "More Indians start holidaying abroad, and the RBI does not step in.",
      q: "What happens to the exchange rate and why?",
      a: ["Demand for forex rises (curve shifts right), so the price of the dollar rises: the <b>rupee depreciates</b>. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Mixed blessing", m: 4, c: "A newspaper says rupee depreciation is 'good for some, bad for others'.",
      q: "Evaluate with two gainers and two losers.",
      a: ["Gainers: <b>exporters</b> (cheaper goods abroad), <b>tourism</b> (India is cheaper for visitors). <span class=\"mk\">(2)</span>", "Losers: <b>oil and other importers</b> (costlier imports), <b>students paying fees abroad</b>; domestic prices may rise. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain the components of the current account and the capital account of the BoP.", n: 9 },
    { t: "T2 · Systems", m: 4, c: "Distinguish between the fixed and flexible exchange rate systems on any four bases.", n: 6 },
    { t: "T3 · MCQ", m: 1, c: "Which increases the supply of foreign exchange in India? (a) Import of oil (b) Indian students abroad (c) Foreign tourists in India (d) Repayment of a foreign loan" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Devaluation happens under a fixed exchange rate system. R: Under a fixed system, the government sets the value of the currency. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · BoT vs BoP", m: 3, c: "Distinguish between balance of trade and balance of payments.", n: 4 }
  ],
  key: [
    "<b>T1</b> Current: visibles (goods), invisibles (services, factor income, transfers). Capital: FDI, FPI, loans (external commercial borrowing), banking capital, changes in reserves.",
    "<b>T2</b> Who sets it (govt vs market); flexibility; need for reserves (high vs low); change called devaluation/revaluation vs depreciation/appreciation.",
    "<b>T3</b> (c).",
    "<b>T4</b> (a).",
    "<b>T5</b> BoT: goods only, narrower, can be in surplus or deficit. BoP: goods, services, income, transfers and capital, wider, always balances in the accounting sense."
  ]
}
});
