/* Printable packs · Class XII Economics · Government Budget and the Economy. Original questions; every figure checked. */
module.exports = ({ T, PR }) => ({
num: "4", title: "Government Budget and the Economy", subject: "Economics",
...PR.num,
passMeta: "Free printable CBSE Class XII Economics Government Budget pack for weak students: objectives, revenue vs capital receipts and expenditure, revenue, fiscal and primary deficits, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Economics Government Budget pack for full marks: classification tests, deficit numericals and their meaning, objective cases, traps and HOTS questions with answer key.",
passCard: "For students who find Economics hard: just 4 pages. Budget objectives as clue words, the receipt and expenditure tests, deficit formulas, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: classification tests, deficit numericals and what each deficit means, objective cases, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.numPass,
  pages: 4,
  lead: "Budget questions are <b>objective cases</b>, <b>classify the item</b>, or a <b>deficit numerical</b>. Learn the 2 tests and the 3 deficit formulas.",
  topics: [
    { h: "Objectives of the budget", html: T(["If the case says…", "Objective"], [
        ["\"tax on cigarettes, subsidy on solar panels\"", "Reallocation of resources"],
        ["\"higher tax on the rich, free meals for the poor\"", "Redistribution of income and wealth"],
        ["\"control inflation / reduce unemployment\"", "Economic stability"],
        ["\"running railways, power plants\"", "Management of public enterprises"],
        ["\"build roads, ports, power for growth\"", "Economic growth"]
      ]) },
    { h: "Receipts: revenue or capital?", html: T(["Test", "Capital receipt if it…", "Examples"], [
        ["Creates a liability?", "Yes → capital", "Borrowings, loans from IMF"],
        ["Reduces an asset?", "Yes → capital", "Disinvestment, recovery of loans"],
        ["Neither?", "Revenue receipt", "Taxes (GST, income tax), fees, fines, dividends from PSUs"]
      ]) },
    { h: "Expenditure: revenue or capital?", html: T(["Test", "Capital expenditure if it…", "Examples"], [
        ["Creates an asset?", "Yes → capital", "Building a dam, buying shares, giving loans"],
        ["Reduces a liability?", "Yes → capital", "Repayment of loans"],
        ["Neither?", "Revenue expenditure", "Salaries, interest, subsidies, pensions, grants to states"]
      ]) },
    { h: "Deficits (formulas)", html: T(["Deficit", "Formula", "Shows"], [
        ["Revenue deficit", "Revenue expenditure − Revenue receipts", "Govt is dissaving"],
        ["Fiscal deficit", "Total expenditure − (Revenue receipts + Non-debt capital receipts)", "Total <b>borrowing</b> needed"],
        ["Primary deficit", "Fiscal deficit − Interest payments", "Borrowing for current needs, excluding past debt"]
      ]) }
  ],
  facts: [
    "The budget covers a <b>financial year</b> (1 April to 31 March), as required by Article 112.",
    "<b>Direct tax</b> (income tax, corporation tax): burden cannot be shifted. <b>Indirect tax</b> (GST, customs): can be shifted.",
    "A <b>tax</b> is compulsory and gives no direct benefit in return.",
    "<b>Non-debt capital receipts</b>: recovery of loans and disinvestment.",
    "If primary deficit is zero, borrowing is only for <b>interest payments</b>."
  ],
  solved: [
    { t: "Solved 1 · Classify", m: 3, c: "Classify with reason: (i) disinvestment (ii) GST collected (iii) loan from the World Bank (iv) dividend from a PSU (v) interest paid (vi) construction of a dam.",
      q: "",
      a: ["(i) Capital receipt: reduces assets (ii) Revenue receipt: tax (iii) Capital receipt: creates liability <span class=\"mk\">(1½)</span>", "(iv) Revenue receipt: non-tax (v) Revenue expenditure: no asset (vi) Capital expenditure: creates an asset <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 2 · Deficits", m: 3, c: "(₹ crore) Revenue receipts 800; revenue expenditure 1,000; capital receipts 400 (of which borrowings 300); capital expenditure 200; interest payments 150.",
      q: "Calculate revenue, fiscal and primary deficit.",
      a: ["Revenue deficit = 1,000 − 800 = <b>200</b>. Total expenditure = 1,200; non-debt capital receipts = 100. <span class=\"mk\">(1)</span>", "Fiscal deficit = 1,200 − (800 + 100) = <b>300</b> (= borrowings). Primary deficit = 300 − 150 = <b>150</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Objective", m: 3, c: "The government raises the tax on sugary drinks and gives a subsidy on millets.",
      q: "Identify and explain the objective.",
      a: ["<b>Reallocation of resources</b>. <span class=\"mk\">(1)</span>", "Taxes discourage producing harmful goods; subsidies encourage producing socially useful goods, so resources move to where society wants them. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 4 · Two objectives (6 marks)", m: 6, c: "Explain how the government budget is used for (a) redistribution of income and (b) economic stability.",
      q: "",
      a: ["<b>(a) Redistribution:</b> higher taxes on the rich (progressive income tax, luxury GST) and spending on the poor (free food, scholarships, subsidies) reduce inequality. <span class=\"mk\">(3)</span>",
        "<b>(b) Stability:</b> in inflation, a <b>surplus budget</b> (more taxes, less spending) lowers demand; in deflation, a <b>deficit budget</b> (less tax, more spending) raises demand and employment. <span class=\"mk\">(3)</span>"] }
  ],
  mcq: [
    "Which is a capital receipt? (a) GST (b) Disinvestment (c) Fees (d) Fines",
    "Primary deficit = (a) Fiscal deficit − Interest (b) Revenue deficit − Interest (c) Fiscal deficit + Interest (d) RE − RR",
    "Which is a direct tax? (a) GST (b) Customs duty (c) Income tax (d) Excise duty",
    "Fiscal deficit equals the government's: (a) borrowings (b) revenue deficit (c) interest (d) disinvestment"
  ],
  practice: [
    { t: "P1 · Classify", m: 3, c: "Classify as revenue/capital receipt or expenditure: (i) salaries of staff (ii) recovery of loans from states (iii) purchase of shares (iv) fines (v) subsidies (vi) repayment of borrowings.", n: 4 },
    { t: "P2 · Deficits", m: 3, c: "(₹ crore) Revenue expenditure 900; revenue receipts 650; fiscal deficit 500; interest payments 200. Find revenue deficit and primary deficit.", n: 3 },
    { t: "P3 · Objective", m: 3, c: "The government gives free bicycles to poor girls and pays for it by taxing high incomes. Identify and explain the objective.", n: 3 },
    { t: "P4 · Burden", m: 3, c: "Why is a high fiscal deficit called a burden on future generations?", n: 4 },
    { t: "P5 · Expenditure (6 marks)", m: 6, c: "Distinguish between revenue and capital expenditure with two examples each, and explain what a revenue deficit tells us.", n: 8 }
  ],
  key: [
    "<b>P1</b> (i) Revenue expenditure (ii) Capital receipt (iii) Capital expenditure (iv) Revenue receipt (v) Revenue expenditure (vi) Capital expenditure.",
    "<b>P2</b> Revenue deficit = <b>250</b>; primary deficit = 500 − 200 = <b>300</b>.",
    "<b>P3</b> Redistribution of income: taxing the rich and spending on the poor reduces inequality.",
    "<b>P4</b> Borrowing must be repaid with interest later; future taxes rise or future spending is cut.",
    "<b>P5</b> Revenue: no asset, no liability reduction (salaries, subsidies). Capital: creates asset or reduces liability (roads, loan repayment). Revenue deficit means the govt is borrowing to meet day-to-day expenses (dissaving).",
    "<b>MCQs</b> 1 (b) · 2 (a) · 3 (c) · 4 (a)"
  ]
},
top: {
  ...PR.numTop,
  split: "<b>Marks split used in CBSE marking schemes:</b> classification needs the <b>reason</b> (½ for type, ½ for reason). Deficit numericals: formula, working and answer. Objective cases: <b>name + explain with the case line</b>.",
  weights: [
    ["Objectives (case-based)", "★★★", "Calling a tax on harmful goods redistribution"],
    ["Revenue vs capital receipts and expenditure", "★★★", "Classifying without giving the test"],
    ["Deficit numericals and meaning", "★★★", "Adding borrowings to receipts in the fiscal deficit"],
    ["Direct vs indirect tax", "★★", "Calling GST a direct tax"],
    ["Balanced, surplus, deficit budget", "★★", "Using a surplus budget to fight deflation"]
  ],
  weightNote: "Based on the 2024, 2025 and 2026 board papers, the 2025-26 and 2026-27 CBSE sample papers and the long-term pattern. The budget carries about 6 marks, usually as 3–4 mark questions.",
  defs: [
    "<b>Government budget:</b> an annual statement of the estimated receipts and expenditure of the government for a financial year.",
    "<b>Capital receipts:</b> receipts that either <b>create a liability</b> or <b>reduce an asset</b> of the government.",
    "<b>Capital expenditure:</b> expenditure that either <b>creates an asset</b> or <b>reduces a liability</b>.",
    "<b>Fiscal deficit:</b> total expenditure minus total receipts excluding borrowings; it equals the government's borrowing requirement.",
    "<b>Primary deficit:</b> fiscal deficit minus interest payments; it shows borrowing for current needs."
  ],
  traps: [
    ["Borrowings are revenue receipts.", "<b>False.</b> They create a liability: capital."],
    ["Recovery of loans is a capital receipt.", "<b>True.</b> It reduces an asset."],
    ["Grants to state governments are capital expenditure.", "<b>False.</b> No asset for the Centre: revenue expenditure."],
    ["Primary deficit is zero when borrowing equals interest payments.", "<b>True.</b>"],
    ["Subsidies are capital expenditure.", "<b>False.</b> Revenue expenditure."],
    ["GST is a direct tax.", "<b>False.</b> Indirect; the burden can be shifted."],
    ["Revenue deficit shows dissaving by the government.", "<b>True.</b>"],
    ["A surplus budget is used to correct deficient demand.", "<b>False.</b> It corrects excess demand."]
  ],
  extra: [
    { h: "What each deficit tells you", html: T(["Deficit", "Implication"], [
        ["Revenue deficit", "Government uses capital receipts (borrowing, disinvestment) for consumption needs; future debt rises."],
        ["Fiscal deficit", "Total borrowing; leads to higher interest and debt burden, and possibly inflation."],
        ["Primary deficit", "Borrowing excluding interest; shows the fiscal effort for the present."]
      ]) }
  ],
  bad: "Disinvestment is a capital receipt.",
  good: "Disinvestment is a <b>capital receipt</b> because it <b>reduces the assets</b> of the government (its shares in a PSU are sold).",
  keywords: "financial year · Article 112 · reallocation of resources · redistribution · economic stability · public enterprises · revenue receipts · tax and non-tax · capital receipts · creates a liability · reduces an asset · non-debt capital receipts · revenue expenditure · capital expenditure · revenue deficit · fiscal deficit · primary deficit · borrowing · dissaving · direct tax · indirect tax.",
  hots: [
    { t: "H1 · Full deficit sum", m: 4, c: "(₹ crore) Tax revenue 900; non-tax revenue 300; revenue expenditure 1,500; recovery of loans 100; disinvestment 50; borrowings 400; capital expenditure 250; interest payments 200.",
      q: "Find revenue, fiscal and primary deficit.",
      a: ["Revenue receipts = 1,200; RD = 1,500 − 1,200 = <b>300</b>. Total expenditure = 1,750. <span class=\"mk\">(2)</span>", "FD = 1,750 − (1,200 + 150) = <b>400</b> (= borrowings). PD = 400 − 200 = <b>200</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · GST", m: 3, c: "A shopkeeper adds 18% GST to the bill and the customer pays it.",
      q: "Is GST direct or indirect? Explain.",
      a: ["<b>Indirect tax</b>: it is levied on the seller, but the burden is <b>shifted</b> to the buyer through the price. Impact and incidence fall on different persons. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Disinvestment to cut deficit", m: 4, c: "The government plans to raise ₹50,000 crore through disinvestment to reduce the fiscal deficit.",
      q: "Evaluate the plan.",
      a: ["It is a <b>non-debt capital receipt</b>, so it does reduce the fiscal deficit without new borrowing. <span class=\"mk\">(2)</span>", "But it is <b>one-time</b> and reduces public assets (and future dividends); it does not fix the gap between revenue and expenditure. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain any three objectives of the government budget.", n: 9 },
    { t: "T2 · Deficits", m: 4, c: "(₹ crore) Revenue receipts 2,000; revenue expenditure 2,600; capital expenditure 900; recovery of loans 100; interest payments 500. Find revenue, fiscal and primary deficit.", n: 5 },
    { t: "T3 · MCQ", m: 1, c: "Which is a revenue expenditure? (a) Building a school (b) Purchase of land (c) Payment of pensions (d) Loan to a state" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Borrowing is a capital receipt. R: It creates a liability for the government. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Taxes", m: 3, c: "Distinguish between direct and indirect taxes with one example each.", n: 4 }
  ],
  key: [
    "<b>T1</b> Any three: reallocation of resources; redistribution of income; economic stability; management of public enterprises; economic growth. Each with how the budget achieves it.",
    "<b>T2</b> RD = 600. TE = 3,500; FD = 3,500 − (2,000 + 100) = <b>1,400</b>. PD = 1,400 − 500 = <b>900</b>.",
    "<b>T3</b> (c).",
    "<b>T4</b> (a).",
    "<b>T5</b> Direct: burden cannot be shifted; impact and incidence on the same person (income tax). Indirect: burden can be shifted (GST)."
  ]
}
});
