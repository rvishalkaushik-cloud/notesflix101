/* Printable packs · Class XII Accountancy · Ch 9 Accounting Ratios. Original questions; every figure checked. */
module.exports = ({ T, PR }) => ({
num: "9", title: "Accounting Ratios", subject: "Accountancy",
...PR.num,
passMeta: "Free printable CBSE Class XII Accountancy Chapter 9 Accounting Ratios pack for weak students: liquidity, solvency, activity and profitability ratio formulas, effect of transactions, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Accountancy Accounting Ratios pack for full marks: missing-figure problems, ROI and capital employed, effect of transactions, traps and HOTS questions with answer key.",
passCard: "For students who find Accounts hard: just 4 pages. All the ratio formulas in four tables, the effect-of-transactions trick, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: missing-figure problems, ROI and capital employed, effect of transactions, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.numPass,
  pages: 4,
  lead: "Ratio questions test <b>formulas</b> and the <b>effect of a transaction</b>. Learn the <b>four formula tables</b> below; nearly every question uses one of them.",
  topics: [
    { h: "Liquidity ratios", html: T(["Ratio", "Formula", "Ideal"], [
        ["Current ratio", "Current assets ÷ Current liabilities", "2:1"],
        ["Quick (liquid) ratio", "Quick assets ÷ Current liabilities", "1:1"]
      ]) + '\n  <p style="font-size:13px"><b>Quick assets = Current assets − Inventories − Prepaid expenses.</b> Working capital = CA − CL.</p>' },
    { h: "Solvency ratios", html: T(["Ratio", "Formula"], [
        ["Debt-equity", "Long-term debts ÷ Shareholders' funds"],
        ["Total assets to debt", "Total assets ÷ Long-term debts"],
        ["Proprietary", "Shareholders' funds ÷ Total assets"],
        ["Interest coverage", "Profit before interest and tax ÷ Interest on long-term debt"]
      ]) },
    { h: "Activity (turnover) ratios", html: T(["Ratio", "Formula"], [
        ["Inventory turnover", "Cost of revenue from operations ÷ Average inventory"],
        ["Trade receivables turnover", "Credit revenue from operations ÷ Average trade receivables"],
        ["Trade payables turnover", "Net credit purchases ÷ Average trade payables"],
        ["Working capital turnover", "Revenue from operations ÷ Working capital"]
      ]) + '\n  <p style="font-size:13px">Average = (Opening + Closing) ÷ 2. Cost of revenue = Revenue − Gross profit.</p>' },
    { h: "Profitability ratios", html: T(["Ratio", "Formula (× 100)"], [
        ["Gross profit ratio", "Gross profit ÷ Revenue from operations"],
        ["Operating ratio", "(Cost of revenue + Operating expenses) ÷ Revenue from operations"],
        ["Operating profit ratio", "Operating profit ÷ Revenue from operations (= 100 − Operating ratio)"],
        ["Net profit ratio", "Net profit ÷ Revenue from operations"],
        ["Return on investment", "Profit before interest and tax ÷ Capital employed"]
      ]) }
  ],
  facts: [
    "Ratios are grouped as <b>liquidity, solvency, activity, profitability</b>.",
    "<b>Inventories and prepaid expenses</b> are not quick assets.",
    "<b>Capital employed</b> = Shareholders' funds + Long-term debts (or Non-current assets + Working capital).",
    "If current ratio is <b>more than 1</b>, an equal rise in CA and CL <b>reduces</b> it.",
    "Turnover ratios are expressed in <b>times</b>; profitability ratios in <b>%</b>."
  ],
  solved: [
    { t: "Solved 1 · Missing figures", m: 3, c: "Current ratio is 2.5:1 and working capital is ₹90,000.",
      q: "Calculate current assets and current liabilities.",
      a: ["CA − CL = 90,000 and CA = 2.5 CL, so 1.5 CL = 90,000. <span class=\"mk\">(1)</span>", "CL = <b>₹60,000</b>; CA = <b>₹1,50,000</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · Quick ratio", m: 3, c: "Current assets ₹1,50,000 include inventories ₹36,000 and prepaid expenses ₹4,000. Current liabilities ₹55,000.",
      q: "Calculate the quick ratio.",
      a: ["Quick assets = 1,50,000 − 36,000 − 4,000 = ₹1,10,000. <span class=\"mk\">(1½)</span>", "Quick ratio = 1,10,000 ÷ 55,000 = <b>2:1</b>. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 3 · Inventory turnover", m: 3, c: "Revenue from operations ₹6,00,000; gross profit 25% on revenue. Opening inventory ₹80,000; closing ₹1,00,000.",
      q: "Calculate the inventory turnover ratio.",
      a: ["Cost of revenue = 6,00,000 − 1,50,000 = ₹4,50,000. Average inventory = ₹90,000. <span class=\"mk\">(2)</span>", "ITR = 4,50,000 ÷ 90,000 = <b>5 times</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Solvency ratios (6 marks)", m: 6, c: "Equity share capital ₹4,00,000; reserves ₹1,00,000; 10% debentures ₹3,00,000; current liabilities ₹1,00,000. Total assets ₹9,00,000. Profit before interest and tax ₹1,50,000.",
      q: "Calculate (i) debt-equity (ii) proprietary (iii) total assets to debt (iv) interest coverage ratio.",
      a: ["Shareholders' funds = ₹5,00,000; long-term debt = ₹3,00,000; interest = 10% of 3,00,000 = ₹30,000.",
        "(i) 3,00,000 ÷ 5,00,000 = <b>0.6:1</b> (ii) 5,00,000 ÷ 9,00,000 = <b>0.56:1</b> (iii) 9,00,000 ÷ 3,00,000 = <b>3:1</b> (iv) 1,50,000 ÷ 30,000 = <b>5 times</b>. <span class=\"mk\">(1½ × 4)</span>"] }
  ],
  mcq: [
    "The ideal current ratio is: (a) 1:1 (b) 2:1 (c) 0.5:1 (d) 3:1",
    "Quick assets exclude: (a) trade receivables (b) inventories (c) cash (d) marketable securities",
    "Debt-equity ratio is a: (a) liquidity (b) solvency (c) activity (d) profitability ratio",
    "Current ratio is 2:1. Paying a trade payable in cash will: (a) increase it (b) decrease it (c) not change it (d) make it 1:1"
  ],
  practice: [
    { t: "P1 · Working capital", m: 3, c: "Current ratio is 3:1 and current liabilities are ₹40,000. Calculate current assets and working capital.", n: 3 },
    { t: "P2 · Current and quick ratio", m: 3, c: "Current assets ₹2,00,000 (including inventories ₹50,000); current liabilities ₹1,00,000. Calculate the current ratio and quick ratio.", n: 3 },
    { t: "P3 · Receivables turnover", m: 3, c: "Credit revenue from operations ₹4,80,000; opening trade receivables ₹50,000; closing ₹70,000. Calculate the trade receivables turnover ratio and the average collection period in months.", n: 4 },
    { t: "P4 · GP and NP ratio", m: 3, c: "Revenue from operations ₹5,00,000; cost of revenue ₹3,50,000; net profit ₹60,000. Calculate the gross profit ratio and net profit ratio.", n: 3 },
    { t: "P5 · Effect on current ratio (6 marks)", m: 6, c: "The current ratio is 2:1. State, with reason, whether each will increase, decrease or not change it: (i) goods bought on credit (ii) cash collected from a debtor (iii) bills payable paid (iv) old machine sold for cash (v) short-term loan raised (vi) inventory sold at a profit for cash.", n: 8 }
  ],
  key: [
    "<b>P1</b> CA = ₹1,20,000; working capital = <b>₹80,000</b>.",
    "<b>P2</b> Current ratio <b>2:1</b>; quick ratio 1,50,000 ÷ 1,00,000 = <b>1.5:1</b>.",
    "<b>P3</b> Average receivables 60,000; TRTR = <b>8 times</b>; collection period = 12 ÷ 8 = <b>1.5 months</b>.",
    "<b>P4</b> GP ratio = 1,50,000 ÷ 5,00,000 = <b>30%</b>; NP ratio = <b>12%</b>.",
    "<b>P5</b> (i) decrease (equal rise in CA and CL) (ii) no change (one CA replaces another) (iii) increase (equal fall in CA and CL) (iv) increase (CA rises) (v) decrease (equal rise) (vi) increase (CA rises by the profit).",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (a)"
  ]
},
top: {
  ...PR.numTop,
  split: "<b>Marks split used in CBSE marking schemes:</b> ½ mark for the <b>formula</b>, ½–1 for the <b>working</b> (each figure), ½ for the <b>answer with its unit</b> (:1, times, %). For effect questions, the <b>reason</b> carries marks.",
  weights: [
    ["Missing-figure problems (current, quick, ITR)", "★★★", "Forgetting to remove prepaid expenses from quick assets"],
    ["Effect of transactions", "★★★", "Saying 'no change' when CA and CL both change"],
    ["Solvency ratios incl. interest coverage", "★★★", "Using profit after tax in interest coverage"],
    ["Profitability ratios incl. ROI", "★★", "Using net profit after tax for ROI"],
    ["Meaning, objectives and limitations", "★★", "Mixing up objectives and limitations"]
  ],
  weightNote: "Based on the 2024, 2025 and 2026 board papers, the 2025-26 and 2026-27 CBSE sample papers and the long-term pattern. Ratios usually carry about 4–6 marks.",
  defs: [
    "<b>Accounting ratio:</b> a mathematical relationship between two accounting figures, expressed as a pure ratio, times or a percentage.",
    "<b>Liquidity ratios</b> measure short-term solvency; <b>solvency ratios</b> measure long-term solvency; <b>activity ratios</b> measure efficiency in using resources; <b>profitability ratios</b> measure the earning power.",
    "<b>Capital employed:</b> Shareholders' funds + Non-current liabilities (= Non-current assets + Working capital).",
    "<b>Operating expenses:</b> office, administration, selling and distribution expenses, plus employee benefits and depreciation.",
    "<b>Limitations:</b> based on historical data; ignore price-level changes; ignore qualitative factors; affected by window dressing."
  ],
  traps: [
    ["A very high current ratio is always good.", "<b>False.</b> It may mean idle funds."],
    ["Prepaid expenses are quick assets.", "<b>False.</b> They are excluded."],
    ["ROI = Profit before interest and tax ÷ Capital employed × 100.", "<b>True.</b>"],
    ["Operating ratio + Operating profit ratio = 100%.", "<b>True.</b>"],
    ["Interest coverage uses profit after tax.", "<b>False.</b> Profit <b>before</b> interest and tax."],
    ["Inventory turnover = Revenue from operations ÷ Average inventory.", "<b>False.</b> Cost of revenue ÷ Average inventory."],
    ["Issuing equity shares for cash lowers the debt-equity ratio.", "<b>True.</b> Equity rises, debt is unchanged."],
    ["Proprietary ratio = Shareholders' funds ÷ Total assets.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Effect of a transaction: the quick method", html: T(["What happens", "Current ratio above 1", "Current ratio below 1"], [
        ["CA and CL rise by the same amount", "Decreases", "Increases"],
        ["CA and CL fall by the same amount", "Increases", "Decreases"],
        ["Only CA rises / only CL falls", "Increases", "Increases"],
        ["One CA changes into another CA", "No change", "No change"]
      ]) }
  ],
  bad: "Interest coverage = Net profit after tax ₹90,000 ÷ Interest ₹30,000 = 3 times.",
  good: "Interest coverage = <b>Profit before interest and tax</b> ₹1,50,000 ÷ Interest on long-term debt ₹30,000 = <b>5 times</b>. Write the formula first: it carries ½ mark even if the figures go wrong.",
  keywords: "liquidity · solvency · activity · profitability · current assets · quick assets · prepaid expenses · working capital · shareholders' funds · long-term debts · capital employed · profit before interest and tax · cost of revenue from operations · average inventory · credit revenue · times · percentage · window dressing.",
  hots: [
    { t: "H1 · Find the inventory", m: 4, c: "Current ratio 2.5:1; quick ratio 1.5:1; current liabilities ₹80,000. There are no prepaid expenses.",
      q: "Calculate the inventory.",
      a: ["CA = 2.5 × 80,000 = ₹2,00,000; quick assets = 1.5 × 80,000 = ₹1,20,000. <span class=\"mk\">(2)</span>", "Inventory = 2,00,000 − 1,20,000 = <b>₹80,000</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Opening and closing inventory", m: 3, c: "Cost of revenue ₹6,00,000; inventory turnover 6 times; closing inventory is ₹40,000 more than opening.",
      q: "Find opening and closing inventory.",
      a: ["Average inventory = 6,00,000 ÷ 6 = ₹1,00,000, so opening + closing = ₹2,00,000. <span class=\"mk\">(1½)</span>", "Opening = <b>₹80,000</b>; closing = <b>₹1,20,000</b>. <span class=\"mk\">(1½)</span>"] },
    { t: "H3 · Return on investment", m: 4, c: "Profit after tax ₹1,05,000; tax ₹45,000; 10% debentures ₹5,00,000; shareholders' funds ₹15,00,000.",
      q: "Calculate ROI.",
      a: ["PBT = 1,50,000; interest = 50,000; PBIT = ₹2,00,000. Capital employed = 15,00,000 + 5,00,000 = ₹20,00,000. <span class=\"mk\">(2)</span>", "ROI = 2,00,000 ÷ 20,00,000 × 100 = <b>10%</b>. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Revenue from operations ₹10,00,000; cost of revenue ₹6,00,000; operating expenses ₹1,50,000; profit before interest and tax ₹2,50,000; interest ₹50,000; average inventory ₹1,00,000; capital employed ₹20,00,000. Calculate: gross profit ratio, operating ratio, operating profit ratio, inventory turnover, interest coverage and ROI.", n: 9 },
    { t: "T2 · Effect on debt-equity", m: 4, c: "Debt-equity ratio is 1:1. State the effect of: (i) issue of equity shares for cash (ii) redemption of debentures in cash (iii) conversion of debentures into equity shares (iv) raising a long-term loan.", n: 6 },
    { t: "T3 · MCQ", m: 1, c: "Which is a quick asset? (a) Inventory (b) Prepaid insurance (c) Trade receivables (d) Advance tax" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: A current ratio of 5:1 may not be good for a business. R: Funds may be lying idle in current assets. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Limitations", m: 3, c: "State any three limitations of ratio analysis.", n: 4 }
  ],
  key: [
    "<b>T1</b> GP ratio 40%; operating ratio (6,00,000 + 1,50,000) ÷ 10,00,000 = 75%; operating profit ratio 25%; ITR 6 times; interest coverage 5 times; ROI 12.5%.",
    "<b>T2</b> (i) decreases (ii) decreases (iii) decreases (iv) increases.",
    "<b>T3</b> (c).",
    "<b>T4</b> (a).",
    "<b>T5</b> Any three: based on historical data; ignores price-level changes; ignores qualitative factors; affected by window dressing; different accounting policies limit comparison."
  ]
}
});
