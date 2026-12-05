/* Printable packs · Class XII Accountancy · Ch 8 Financial Statements of a Company and Their Analysis. Original questions; every figure checked. */
module.exports = ({ T, PR }) => ({
num: "8", title: "Financial Statements of a Company", subject: "Accountancy",
...PR.num,
passMeta: "Free printable CBSE Class XII Accountancy pack on Financial Statements of a Company and their analysis for weak students: Schedule III heads, classification of items, comparative and common-size statements, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Accountancy pack on company financial statements for full marks: Schedule III sub-heads, operating cycle, current maturities, comparative and common-size statements, traps and HOTS questions with answer key.",
passCard: "For students who find Accounts hard: about 5 pages. Schedule III heads, where each item goes, comparative and common-size statements, with solved questions (incl. a 6-mark balance sheet), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: Schedule III sub-heads, operating cycle, current maturities, comparative and common-size statements, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.numPass,
  pages: 5,
  lead: "This chapter gives easy marks: <b>classify items</b> under the right head, and do <b>comparative</b> and <b>common-size</b> statements. Learn the <b>Schedule III skeleton</b> and the classification table.",
  topics: [
    { h: "Balance Sheet skeleton (Schedule III)", html: T(["I. Equity and Liabilities", "II. Assets"], [
        ["1. Shareholders' funds: (a) Share capital (b) Reserves and surplus", "1. Non-current assets: (a) PPE and intangible assets (b) Non-current investments (c) Long-term loans and advances"],
        ["2. Non-current liabilities: (a) Long-term borrowings (b) Long-term provisions", "2. Current assets: (a) Current investments (b) Inventories (c) Trade receivables"],
        ["3. Current liabilities: (a) Short-term borrowings (b) Trade payables (c) Other current liabilities (d) Short-term provisions", "(d) Cash and cash equivalents (e) Short-term loans and advances (f) Other current assets"]
      ]) },
    { h: "Where does it go? (classification)", html: T(["Item", "Head → sub-head"], [
        ["Debentures, long-term bank loan", "Non-current liabilities → Long-term borrowings"],
        ["Bank overdraft, current maturities of long-term debt", "Current liabilities → Short-term borrowings"],
        ["Bills payable, creditors", "Current liabilities → Trade payables"],
        ["Calls in advance, unpaid dividend, interest accrued on debentures", "Current liabilities → Other current liabilities"],
        ["Provision for tax", "Current liabilities → Short-term provisions"],
        ["Securities premium, general reserve, surplus", "Shareholders' funds → Reserves and surplus"],
        ["Loose tools, stores and spares", "Current assets → Inventories"],
        ["Goodwill, patents, trademarks", "Non-current assets → Intangible assets"]
      ]) },
    { h: "Comparative statement", html: T(["Particulars", "Year 1", "Year 2", "Absolute change", "% change"], [
        ["Item", "a", "b", "b − a", "(b − a) ÷ a × 100"]
      ]) + '\n  <p style="font-size:13px">Shows the <b>change over time</b> (horizontal analysis).</p>' },
    { h: "Common-size statement", html: T(["Statement", "Base = 100%"], [
        ["Statement of Profit and Loss", "<b>Revenue from operations</b>"],
        ["Balance Sheet", "<b>Total assets</b> (= total equity and liabilities)"]
      ]) + '\n  <p style="font-size:13px">Each item ÷ base × 100 (vertical analysis).</p>' }
  ],
  facts: [
    "Financial statements of a company are prepared as per <b>Schedule III</b> of the Companies Act, 2013.",
    "<b>Calls in arrears</b> are deducted from subscribed capital (in the note on share capital).",
    "<b>Proposed dividend</b> is not a liability; it is shown in the notes as a contingent item.",
    "Tools of analysis: comparative, common-size, <b>ratio analysis</b>, <b>cash flow statement</b>.",
    "Analysis is limited by <b>historical cost</b>, <b>ignoring price changes</b> and qualitative factors."
  ],
  solved: [
    { t: "Solved 1 · Classify", m: 3, c: "Classify: (i) Calls in advance (ii) Loose tools (iii) Goodwill (iv) Bank overdraft (v) Unpaid dividend (vi) Provision for tax.",
      q: "Give the major head and sub-head.",
      a: ["(i) Current liabilities → Other current liabilities (ii) Current assets → Inventories (iii) Non-current assets → Intangible assets <span class=\"mk\">(1½)</span>", "(iv) Current liabilities → Short-term borrowings (v) Current liabilities → Other current liabilities (vi) Current liabilities → Short-term provisions <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 2 · Comparative P&L", m: 3, c: "Revenue from operations: 2023-24 ₹10,00,000; 2024-25 ₹12,00,000. Expenses: ₹6,00,000 and ₹6,60,000.",
      q: "Prepare a comparative statement of profit and loss.",
      a: [T(["Particulars", "2023-24", "2024-25", "Change", "%"], [["Revenue from operations", "10,00,000", "12,00,000", "2,00,000", "20"], ["Less: Expenses", "6,00,000", "6,60,000", "60,000", "10"], ["Profit before tax", "4,00,000", "5,40,000", "1,40,000", "35"]]) + ' <span class="mk">(3)</span>'] },
    { t: "Solved 3 · Common-size P&L", m: 3, c: "Revenue from operations ₹5,00,000; cost of goods sold ₹3,00,000; other expenses ₹50,000.",
      q: "Prepare a common-size statement of profit and loss.",
      a: [T(["Particulars", "₹", "% of revenue"], [["Revenue from operations", "5,00,000", "100"], ["Cost of goods sold", "3,00,000", "60"], ["Other expenses", "50,000", "10"], ["Profit before tax", "1,50,000", "30"]]) + ' <span class="mk">(3)</span>'] },
    { t: "Solved 4 · Balance Sheet (6 marks)", m: 6, c: "From the following, prepare the Balance Sheet of Sunrise Ltd as per Schedule III: Equity share capital ₹5,00,000; Reserves and surplus ₹1,00,000; 10% Debentures ₹2,00,000; Trade payables ₹80,000; Provision for tax ₹20,000; PPE ₹5,50,000; Non-current investments ₹1,00,000; Inventories ₹90,000; Trade receivables ₹1,00,000; Cash ₹60,000.",
      q: "",
      a: [T(["I. Equity and Liabilities", "₹", "II. Assets", "₹"], [
          ["<b>Shareholders' funds</b>: Share capital", "5,00,000", "<b>Non-current assets</b>: PPE", "5,50,000"],
          ["Reserves and surplus", "1,00,000", "Non-current investments", "1,00,000"],
          ["<b>Non-current liabilities</b>: Long-term borrowings (10% Debentures)", "2,00,000", "<b>Current assets</b>: Inventories", "90,000"],
          ["<b>Current liabilities</b>: Trade payables", "80,000", "Trade receivables", "1,00,000"],
          ["Short-term provisions (tax)", "20,000", "Cash and cash equivalents", "60,000"],
          ["<b>Total</b>", "<b>9,00,000</b>", "<b>Total</b>", "<b>9,00,000</b>"]
        ]) + ' <span class="mk">(½ per item)</span>'] }
  ],
  mcq: [
    "Calls in advance are shown under: (a) Share capital (b) Other current liabilities (c) Reserves (d) Short-term borrowings",
    "The base of a common-size Statement of P&L is: (a) Total assets (b) Revenue from operations (c) Net profit (d) Equity",
    "Debentures redeemable after 3 years are: (a) Long-term borrowings (b) Short-term borrowings (c) Other current liabilities (d) Trade payables",
    "Which is NOT a tool of financial analysis? (a) Comparative statement (b) Ratio analysis (c) Cash flow statement (d) Trial balance"
  ],
  practice: [
    { t: "P1 · Classify", m: 3, c: "Classify under head and sub-head: (i) Patents (ii) Capital reserve (iii) Stores and spares (iv) Cheques in hand (v) Interest accrued on debentures (vi) Current maturities of long-term debt.", n: 4 },
    { t: "P2 · Comparative balance sheet", m: 3, c: "Trade receivables ₹2,00,000 → ₹2,50,000; Cash ₹50,000 → ₹40,000; Inventories ₹1,00,000 → ₹1,30,000. Find the absolute and % change.", n: 4 },
    { t: "P3 · Common-size", m: 3, c: "Revenue from operations ₹8,00,000; cost of goods sold ₹4,80,000; operating expenses ₹80,000. Prepare a common-size statement of profit and loss.", n: 4 },
    { t: "P4 · Limitations", m: 3, c: "State any three limitations of financial analysis.", n: 4 },
    { t: "P5 · Balance Sheet (6 marks)", m: 6, c: "Prepare a Balance Sheet: Share capital ₹8,00,000; General reserve ₹1,50,000; Surplus ₹50,000; 12% Debentures ₹3,00,000; Trade payables ₹1,20,000; Outstanding expenses ₹30,000; PPE ₹9,00,000; Goodwill ₹1,00,000; Inventories ₹1,50,000; Trade receivables ₹1,40,000; Cash ₹1,60,000.", n: 10 }
  ],
  key: [
    "<b>P1</b> (i) Non-current assets → Intangible assets (ii) Shareholders' funds → Reserves and surplus (iii) Current assets → Inventories (iv) Current assets → Cash and cash equivalents (v) Current liabilities → Other current liabilities (vi) Current liabilities → Short-term borrowings.",
    "<b>P2</b> Receivables +50,000 (25%); Cash −10,000 (−20%); Inventories +30,000 (30%).",
    "<b>P3</b> Revenue 100%; COGS 60%; operating expenses 10%; profit before tax ₹2,40,000 = 30%.",
    "<b>P4</b> Any three: based on historical cost; ignores price-level changes; ignores qualitative factors; affected by window dressing; affected by personal judgement in accounting policies.",
    "<b>P5</b> Reserves and surplus 2,00,000; totals ₹14,50,000 on both sides (outstanding expenses under other current liabilities; goodwill under intangible assets).",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (a) · 4 (d)"
  ]
},
top: {
  ...PR.numTop,
  split: "<b>Marks split used in CBSE marking schemes:</b> ½ mark for each correct <b>head</b> and ½ for each <b>sub-head</b>; for statements, marks for each correct <b>line of change</b> and the <b>percentage</b>. Totals must tally.",
  weights: [
    ["Classification under Schedule III", "★★★", "Putting bank overdraft in cash and cash equivalents"],
    ["Comparative statements", "★★★", "Dividing the change by Year 2 instead of Year 1"],
    ["Common-size statements", "★★★", "Using net profit as the base"],
    ["Objectives, tools and limitations", "★★", "Listing ratio analysis as a limitation"],
    ["Statement of P&L format", "★★", "Showing other income inside revenue from operations"]
  ],
  weightNote: "Based on the 2024, 2025 and 2026 board papers, the 2025-26 and 2026-27 CBSE sample papers and the long-term pattern. This chapter usually carries about 4–6 marks.",
  defs: [
    "<b>Financial statements:</b> the Balance Sheet, Statement of Profit and Loss, Cash Flow Statement and notes, prepared as per <b>Schedule III</b>.",
    "<b>Operating cycle:</b> the time between acquiring assets for processing and realising them in cash; if not clear, assumed to be <b>12 months</b>.",
    "<b>Comparative statement:</b> shows figures of two or more years side by side with absolute and percentage change (<b>horizontal</b> analysis).",
    "<b>Common-size statement:</b> shows each item as a percentage of a common base (<b>vertical</b> analysis).",
    "<b>Current maturities of long-term debt:</b> the part of a long-term loan repayable within 12 months; shown under <b>short-term borrowings</b>."
  ],
  traps: [
    ["Proposed dividend is a current liability.", "<b>False.</b> It is shown in the notes (contingent)."],
    ["Calls in arrears are shown under other current liabilities.", "<b>False.</b> Deducted from subscribed capital."],
    ["Unpaid dividend is a short-term provision.", "<b>False.</b> Other current liabilities."],
    ["Loose tools are property, plant and equipment.", "<b>False.</b> Inventories."],
    ["Securities premium is shown under share capital.", "<b>False.</b> Reserves and surplus."],
    ["Bank overdraft is a cash equivalent.", "<b>False.</b> Short-term borrowings."],
    ["The operating cycle can be longer than 12 months.", "<b>True.</b>"],
    ["Interest accrued and due on debentures is an other current liability.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Statement of Profit and Loss (format)", html: T(["Line", "Item"], [
        ["I", "Revenue from operations"], ["II", "Other income"], ["III", "Total income (I + II)"],
        ["IV", "Expenses: cost of materials consumed, purchases of stock-in-trade, change in inventories, employee benefits, finance costs, depreciation, other expenses"],
        ["V", "Profit before tax (III − IV)"], ["VI", "Tax"], ["VII", "Profit for the period"]
      ]) }
  ],
  bad: "Bank loan of ₹3,00,000 repayable in 3 equal annual instalments: Long-term borrowings ₹3,00,000.",
  good: "Long-term borrowings <b>₹2,00,000</b> and Short-term borrowings (current maturities of long-term debt) <b>₹1,00,000</b>, because one instalment falls due within 12 months.",
  keywords: "Schedule III · shareholders' funds · non-current liabilities · current liabilities · PPE and intangible assets · operating cycle · current maturities of long-term debt · other current liabilities · short-term provisions · comparative statement · common-size statement · horizontal and vertical analysis · revenue from operations · total assets · historical cost · window dressing.",
  hots: [
    { t: "H1 · Splitting a loan", m: 3, c: "A bank loan of ₹1,20,000 is repayable in 3 equal annual instalments, the first due within the next 12 months.",
      q: "Show it in the Balance Sheet.",
      a: ["Long-term borrowings <b>₹80,000</b>; short-term borrowings (current maturities of long-term debt) <b>₹40,000</b>. <span class=\"mk\">(3)</span>"] },
    { t: "H2 · Comparative P&L with tax", m: 4, c: "Revenue from operations ₹20,00,000 → ₹25,00,000; other income ₹1,00,000 → ₹50,000; expenses ₹15,00,000 → ₹18,00,000; tax 40%.",
      q: "Prepare a comparative statement of profit and loss.",
      a: [T(["Particulars", "Y1", "Y2", "Change", "%"], [["Total income", "21,00,000", "25,50,000", "4,50,000", "21.43"], ["Expenses", "15,00,000", "18,00,000", "3,00,000", "20"], ["Profit before tax", "6,00,000", "7,50,000", "1,50,000", "25"], ["Tax @ 40%", "2,40,000", "3,00,000", "60,000", "25"], ["Profit after tax", "3,60,000", "4,50,000", "90,000", "25"]]) + ' <span class="mk">(4)</span>'] },
    { t: "H3 · Common-size balance sheet", m: 3, c: "Shareholders' funds ₹6,00,000; long-term borrowings ₹2,50,000; current liabilities ₹1,50,000.",
      q: "Show the common-size percentages.",
      a: ["Total ₹10,00,000 = 100%. Shareholders' funds <b>60%</b>; long-term borrowings <b>25%</b>; current liabilities <b>15%</b>. <span class=\"mk\">(3)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Prepare a comparative balance sheet: Equity share capital ₹5,00,000 → ₹6,00,000; Reserves ₹1,00,000 → ₹1,50,000; Long-term borrowings ₹2,00,000 → ₹1,50,000; Current liabilities ₹1,00,000 → ₹1,00,000; PPE ₹6,00,000 → ₹7,20,000; Current assets ₹3,00,000 → ₹2,80,000.", n: 10 },
    { t: "T2 · Objectives", m: 3, c: "State any three objectives of financial statement analysis.", n: 4 },
    { t: "T3 · MCQ", m: 1, c: "Interest accrued but not due on debentures is shown under: (a) Long-term borrowings (b) Other current liabilities (c) Short-term provisions (d) Trade payables" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Proposed dividend is not shown as a liability in the Balance Sheet. R: It becomes a liability only after approval by shareholders. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Classify", m: 4, c: "Classify: (i) Mining rights (ii) Provision for employee benefits (long-term) (iii) Public deposits (repayable after 2 years) (iv) Advance from customers (v) Short-term loans to employees (vi) Debentures redemption reserve (vii) Bills receivable (viii) Work in progress.", n: 5 }
  ],
  key: [
    "<b>T1</b> Share capital +1,00,000 (20%); Reserves +50,000 (50%); LT borrowings −50,000 (−25%); CL nil; total 9,00,000 → 10,00,000 (+11.11%). PPE +1,20,000 (20%); current assets −20,000 (−6.67%); total +11.11%.",
    "<b>T2</b> Any three: judge profitability; judge solvency (short and long term); compare with other firms and years; help in planning and forecasting; assess efficiency of management.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> (i) Intangible assets (ii) Long-term provisions (iii) Long-term borrowings (iv) Other current liabilities (v) Short-term loans and advances (vi) Reserves and surplus (vii) Trade receivables (viii) Inventories."
  ]
}
});
