/* Printable packs · Class XII Accountancy · Ch 2 Goodwill. Original questions; every figure checked. */
module.exports = ({ T, PR }) => ({
num: "2", title: "Goodwill", subject: "Accountancy",
...PR.num,
passMeta: "Free printable CBSE Class XII Accountancy Chapter 2 Goodwill pack for weak students: factors, average, weighted, super profit and capitalisation methods, adjusting past profits and the entry on change in ratio, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Accountancy Goodwill pack for full marks: capital employed, normalising profits, all four valuation methods, sacrifice and gain entries, traps and HOTS questions with answer key.",
passCard: "For students who find Accounts hard: about 5 pages. The four valuation methods as a formula table, adjusting past profits and the goodwill entry on change in ratio, with solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: capital employed, normalising profits, all four methods, sacrifice and gain entries, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.numPass,
  pages: 5,
  lead: "Goodwill questions are almost always <b>one of 4 methods</b> plus <b>one adjustment entry</b>. Learn the <b>formula table</b>, how to <b>correct past profits</b>, and who pays whom when the ratio changes.",
  topics: [
    { h: "What goodwill is, and what raises it", html: T(["If the case says…", "Factor"], [
        ["\"shop is on the main market road\"", "Favourable location"],
        ["\"customers trust the brand for 20 years\"", "Reputation / quality"],
        ["\"skilled and loyal managers\"", "Efficient management"],
        ["\"only seller of this product in town\"", "Monopoly / market situation"],
        ["\"has a special licence or patent\"", "Special advantages"]
      ]) + '\n  <p style="font-size:13px">Goodwill is an <b>intangible</b> asset (not fictitious): it can be sold. It must be valued on <b>admission, retirement, death and change in profit-sharing ratio</b>.</p>' },
    { h: "The four methods (formula table)", html: T(["Method", "Goodwill ="], [
        ["Average profit", "Average profit × Number of years' purchase"],
        ["Weighted average profit", "(Σ Profit × Weight ÷ Σ Weights) × Years' purchase"],
        ["Super profit", "(Average profit − Normal profit) × Years' purchase"],
        ["Capitalisation of average profit", "(Average profit × 100 ÷ Normal rate) − Capital employed"],
        ["Capitalisation of super profit", "Super profit × 100 ÷ Normal rate"]
      ]) + '\n  <p style="font-size:13px"><b>Normal profit = Capital employed × Normal rate ÷ 100.</b> <b>Capital employed = Assets (excluding goodwill and non-trade investments) − Outside liabilities.</b></p>' },
    { h: "Correcting past profits first", html: T(["Item in that year's profit", "Do this"], [
        ["Abnormal <b>loss</b> was charged (fire, theft)", "<b>Add</b> it back"],
        ["Abnormal <b>gain</b> was included", "<b>Subtract</b> it"],
        ["Income from non-trade investments included", "<b>Subtract</b> it"],
        ["Partner's remuneration not charged (to be charged in future)", "<b>Subtract</b> it"],
        ["Closing stock <b>undervalued</b>", "<b>Add</b> the difference"],
        ["Closing stock <b>overvalued</b>", "<b>Subtract</b> the difference"]
      ]) },
    { h: "Entry on change in profit-sharing ratio", html: T(["Step", "What to do"], [
        ["1. Sacrifice or gain", "Old share − New share: (+) = sacrifice, (−) = gain"],
        ["2. Amount", "Goodwill × each partner's sacrifice or gain"],
        ["3. Entry", "<b>Gaining Partner's Capital A/c Dr</b> To <b>Sacrificing Partner's Capital A/c</b>"],
        ["Old goodwill already in books", "Write it off in the <b>old ratio</b> first"]
      ]) }
  ],
  facts: [
    "Goodwill is an <b>intangible</b>, not a fictitious, asset.",
    "<b>Self-generated</b> goodwill is not recorded in the books (AS 26).",
    "<b>Weighted average</b> is used when profits show a <b>trend</b> (rising or falling).",
    "<b>Super profit</b> = Average profit − Normal profit.",
    "The <b>gaining</b> partner compensates the <b>sacrificing</b> partner."
  ],
  solved: [
    { t: "Solved 1 · Average profit", m: 3, c: "Profits: 2021-22 ₹36,000; 2022-23 ₹50,000 (including an abnormal gain of ₹8,000); 2023-24 ₹48,000. Goodwill is valued at 2 years' purchase of average profits.",
      q: "Calculate goodwill.",
      a: ["Normal profits: 36,000; 50,000 − 8,000 = 42,000; 48,000. Total ₹1,26,000; average = <b>₹42,000</b>. <span class=\"mk\">(2)</span>", "Goodwill = 42,000 × 2 = <b>₹84,000</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Super profit", m: 3, c: "Capital employed ₹4,00,000; normal rate of return 10%; average profit ₹60,000. Goodwill is 3 years' purchase of super profit.",
      q: "Calculate goodwill.",
      a: ["Normal profit = 4,00,000 × 10% = ₹40,000. Super profit = 60,000 − 40,000 = ₹20,000. <span class=\"mk\">(2)</span>", "Goodwill = 20,000 × 3 = <b>₹60,000</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Capitalisation of average profit", m: 3, c: "Average profit ₹50,000; normal rate 10%; assets ₹5,00,000; outside liabilities ₹1,00,000.",
      q: "Calculate goodwill.",
      a: ["Capitalised value = 50,000 × 100/10 = ₹5,00,000. Capital employed = 5,00,000 − 1,00,000 = ₹4,00,000. <span class=\"mk\">(2)</span>", "Goodwill = 5,00,000 − 4,00,000 = <b>₹1,00,000</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Weighted average + entry (6 marks)", m: 6, c: "A and B share profits 3:2 and decide to share equally from now on. Profits: 2021-22 ₹24,000; 2022-23 ₹30,000; 2023-24 ₹36,000, with weights 1, 2 and 3. Goodwill is 2 years' purchase of weighted average profit.",
      q: "Calculate goodwill and pass the entry.",
      a: [T(["Year", "Profit", "Weight", "Product"], [["2021-22", "24,000", "1", "24,000"], ["2022-23", "30,000", "2", "60,000"], ["2023-24", "36,000", "3", "1,08,000"], ["", "", "<b>6</b>", "<b>1,92,000</b>"]]),
        "Weighted average = 1,92,000 ÷ 6 = ₹32,000; goodwill = 32,000 × 2 = <b>₹64,000</b>. <span class=\"mk\">(3)</span>",
        "A: 3/5 − 1/2 = 1/10 sacrifice; B: 2/5 − 1/2 = 1/10 gain. <b>B's Capital A/c Dr ₹6,400 To A's Capital A/c ₹6,400</b> (adjustment for goodwill on change in ratio). <span class=\"mk\">(3)</span>"] }
  ],
  mcq: [
    "Goodwill is a/an: (a) fictitious asset (b) intangible asset (c) current asset (d) liquid asset",
    "Super profit = (a) Average profit − Normal profit (b) Average profit × Rate (c) Normal − Actual profit (d) Capital × Rate",
    "Goodwill need NOT be valued on: (a) admission (b) retirement (c) change in ratio (d) a partner giving a loan",
    "Normal profit = Capital employed × (a) normal rate of return (b) average rate (c) super profit (d) years' purchase"
  ],
  practice: [
    { t: "P1 · Average profit", m: 3, c: "Profits: ₹60,000; ₹80,000 (after an abnormal loss of ₹10,000); ₹75,000. Goodwill is 3 years' purchase of average profit. Calculate goodwill.", n: 4 },
    { t: "P2 · Super profit", m: 3, c: "Capital employed ₹5,00,000; normal rate 12%; average profit ₹90,000. Goodwill is 2 years' purchase of super profit. Calculate goodwill.", n: 3 },
    { t: "P3 · Capitalisation of super profit", m: 3, c: "Using P2's data, calculate goodwill by capitalising the super profit.", n: 3 },
    { t: "P4 · Change in ratio", m: 3, c: "X and Y share equally and change to 3:2. Goodwill is ₹50,000. Find the sacrifice/gain and pass the entry.", n: 4 },
    { t: "P5 · Weighted average with adjustments (6 marks)", m: 6, c: "Profits: 2021-22 ₹42,000; 2022-23 ₹50,000 (after charging an abnormal loss of ₹4,000); 2023-24 ₹56,000 (including a non-recurring gain of ₹8,000). Weights 1, 2, 3. Goodwill is 2 years' purchase. Calculate goodwill.", n: 8 }
  ],
  key: [
    "<b>P1</b> 60,000 + 90,000 + 75,000 = 2,25,000; average 75,000 × 3 = <b>₹2,25,000</b>.",
    "<b>P2</b> Normal 60,000; super 30,000 × 2 = <b>₹60,000</b>.",
    "<b>P3</b> 30,000 × 100/12 = <b>₹2,50,000</b>.",
    "<b>P4</b> X: 1/2 − 3/5 = 1/10 gain; Y: 1/2 − 2/5 = 1/10 sacrifice. <b>X's Capital A/c Dr ₹5,000 To Y's Capital A/c ₹5,000</b>.",
    "<b>P5</b> Adjusted: 42,000; 54,000; 48,000. Products 42,000 + 1,08,000 + 1,44,000 = 2,94,000 ÷ 6 = 49,000 × 2 = <b>₹98,000</b>.",
    "<b>MCQs</b> 1 (b) · 2 (a) · 3 (d) · 4 (a)"
  ]
},
top: {
  ...PR.numTop,
  split: "<b>Marks split used in CBSE marking schemes:</b> ½–1 mark for <b>each adjusted profit</b>, 1 mark for the <b>average or capital employed</b>, 1 mark for the <b>final goodwill</b>, and 1 mark for a correct entry. Show adjustments in a working note.",
  weights: [
    ["Super profit and capitalisation methods", "★★★", "Including goodwill or non-trade investments in capital employed"],
    ["Adjusting past profits", "★★★", "Adding an abnormal gain instead of subtracting it"],
    ["Entry on change in ratio", "★★★", "Debiting the sacrificing partner"],
    ["Average and weighted average", "★★", "Forgetting to divide by the sum of weights"],
    ["Meaning, nature and factors", "★★", "Calling goodwill a fictitious asset"]
  ],
  weightNote: "Based on the 2024, 2025 and 2026 board papers, the 2025-26 and 2026-27 CBSE sample papers and the long-term pattern. Goodwill is tested inside admission, retirement and change-in-ratio questions as well as on its own.",
  defs: [
    "<b>Goodwill:</b> the value of the <b>reputation</b> of a firm that enables it to earn <b>more than normal profits</b>.",
    "<b>Normal rate of return:</b> the rate earned by similar firms in the same industry under normal conditions.",
    "<b>Capital employed:</b> total assets (excluding goodwill, non-trade investments and fictitious assets) − outside liabilities.",
    "<b>Super profit:</b> excess of average (actual) profit over normal profit.",
    "<b>Sacrificing ratio:</b> old share − new share; <b>gaining ratio:</b> new share − old share."
  ],
  traps: [
    ["Self-generated goodwill is recorded in the books.", "<b>False.</b> AS 26 does not allow it."],
    ["Goodwill is a fictitious asset.", "<b>False.</b> It is an intangible asset; it can be sold."],
    ["Normal profit = Average profit × Normal rate.", "<b>False.</b> Capital employed × Normal rate."],
    ["Non-trade investments are part of capital employed.", "<b>False.</b> Exclude them (and their income from profit)."],
    ["Existing goodwill is written off in the new ratio.", "<b>False.</b> In the <b>old</b> ratio."],
    ["Weighted average is preferred when profits show a trend.", "<b>True.</b>"],
    ["Goodwill by capitalisation of super profit = Super profit × 100 ÷ Normal rate.", "<b>True.</b>"],
    ["The sacrificing partner's capital account is debited.", "<b>False.</b> It is <b>credited</b>; the gaining partner is debited."]
  ],
  extra: [
    { h: "Capital employed: what to include", html: T(["Include", "Exclude"], [
        ["Fixed assets at revalued figures", "Goodwill already in books"],
        ["Trade investments", "Non-trade investments"],
        ["Current assets", "Fictitious assets (e.g. P&L debit balance)"],
        ["Less: all outside liabilities", "Partners' capital and current accounts"]
      ]) }
  ],
  bad: "Capital employed = Total assets ₹6,00,000 − Liabilities ₹1,20,000 = ₹4,80,000.",
  good: "Capital employed = Total assets ₹6,00,000 − Goodwill ₹50,000 − Non-trade investments ₹30,000 − Outside liabilities ₹1,20,000 = <b>₹4,00,000</b>. Average profit is also reduced by the income from non-trade investments.",
  keywords: "intangible asset · reputation · above-normal profits · years' purchase · normal rate of return · capital employed · super profit · capitalised value · weighted average · trend · abnormal loss / gain · non-trade investments · sacrificing ratio · gaining ratio · old ratio · AS 26.",
  hots: [
    { t: "H1 · Capital employed trap", m: 4, c: "Total assets ₹6,00,000 include goodwill ₹50,000 and non-trade investments ₹30,000. Outside liabilities ₹1,20,000. Average profit ₹64,000 includes ₹4,000 income from non-trade investments. Normal rate 10%.",
      q: "Calculate goodwill by capitalising the super profit.",
      a: ["Capital employed = 6,00,000 − 50,000 − 30,000 − 1,20,000 = ₹4,00,000. Average profit = 60,000. <span class=\"mk\">(2)</span>", "Normal profit 40,000; super profit 20,000; goodwill = 20,000 × 100/10 = <b>₹2,00,000</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Existing goodwill", m: 3, c: "A and B share 2:1 and change to equal. Goodwill of ₹30,000 already appears in the books.",
      q: "What entry is passed first?",
      a: ["Write it off in the <b>old ratio</b>: <b>A's Capital A/c Dr ₹20,000, B's Capital A/c Dr ₹10,000 To Goodwill A/c ₹30,000</b>. Then pass the adjustment entry for the change in ratio. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Three partners", m: 4, c: "A, B and C share 3:2:1 and decide to share equally. Goodwill is ₹1,20,000.",
      q: "Find each partner's sacrifice or gain and pass the entry.",
      a: ["A: 3/6 − 2/6 = 1/6 sacrifice; B: 2/6 − 2/6 = nil; C: 1/6 − 2/6 = 1/6 gain. <span class=\"mk\">(2)</span>", "<b>C's Capital A/c Dr ₹20,000 To A's Capital A/c ₹20,000</b>. B is not affected. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Profits: 2021-22 ₹80,000; 2022-23 ₹90,000 (after an abnormal loss of ₹10,000); 2023-24 ₹1,14,000 (closing stock overvalued by ₹6,000). A partner's remuneration of ₹12,000 a year was not charged and will be charged in future. Goodwill is 3 years' purchase of average profit. Calculate goodwill.", n: 9 },
    { t: "T2 · Capitalisation", m: 3, c: "Average profit ₹72,000; normal rate 12%; assets ₹7,00,000; outside liabilities ₹1,50,000. Calculate goodwill by capitalising average profit.", n: 4 },
    { t: "T3 · Assertion–Reason", m: 1, c: "A: Goodwill is valued when the profit-sharing ratio changes. R: The gaining partner must compensate the sacrificing partner. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T4 · MCQ", m: 1, c: "Which is NOT deducted from total assets to find capital employed? (a) Goodwill (b) Non-trade investments (c) Trade payables (d) Trade investments" },
    { t: "T5 · Factors", m: 3, c: "Explain any three factors that affect the value of goodwill.", n: 4 }
  ],
  key: [
    "<b>T1</b> Adjusted: 80,000 − 12,000 = 68,000; 90,000 + 10,000 − 12,000 = 88,000; 1,14,000 − 6,000 − 12,000 = 96,000. Total 2,52,000; average 84,000 × 3 = <b>₹2,52,000</b>.",
    "<b>T2</b> Capitalised value 6,00,000 − capital employed 5,50,000 = <b>₹50,000</b>.",
    "<b>T3</b> (a).",
    "<b>T4</b> (d).",
    "<b>T5</b> Any three: nature of business; location; efficiency of management; market situation (monopoly); special advantages (licence, patent); quality of products and reputation."
  ]
}
});
