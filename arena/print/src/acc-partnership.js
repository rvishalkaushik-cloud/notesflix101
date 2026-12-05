/* Printable packs · Class XII Accountancy · Ch 1 Partnership Fundamentals. Original questions; every figure checked. */
module.exports = ({ T, PR }) => ({
num: "1", title: "Partnership Fundamentals", subject: "Accountancy",
...PR.num,
passMeta: "Free printable CBSE Class XII Accountancy Chapter 1 Partnership Fundamentals pack for weak students: Section 13 rules, P&L Appropriation Account, interest on drawings, past adjustments and guarantee, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Accountancy Partnership Fundamentals pack for full marks: charge vs appropriation, insufficient profit, product method, past adjustments, guarantee, traps and HOTS questions with answer key.",
passCard: "For students who find Accounts hard: about 5 pages. Section 13 rules, the P&L Appropriation Account, interest on drawings, past adjustments and guarantee of profit, with solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: charge vs appropriation, insufficient profits, product method, past adjustments and guarantees, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.numPass,
  pages: 5,
  lead: "Most marks here come from <b>4 things</b>: rules when there is no deed, the <b>P&L Appropriation Account</b>, <b>interest on drawings</b>, and <b>past adjustments / guarantee</b>. Learn the formats and the clue words.",
  topics: [
    { h: "No deed? Section 13 rules", html: T(["Item", "Rule when there is no deed"], [
        ["Profit sharing", "<b>Equally</b>"],
        ["Interest on capital", "<b>Not allowed</b>"],
        ["Interest on drawings", "<b>Not charged</b>"],
        ["Salary / commission to partner", "<b>Not allowed</b>"],
        ["Interest on partner's <b>loan</b>", "<b>6% p.a.</b> (a charge, given even in a loss)"]
      ]) },
    { h: "P&L Appropriation Account (format)", html: T(["Dr (what is given out)", "Cr (what comes in)"], [
        ["To Interest on Capital", "By Net Profit (from P&L A/c)"],
        ["To Partner's Salary / Commission", "By Interest on Drawings"],
        ["To Transfer to Reserve", ""],
        ["To Profit transferred to partners (in ratio)", ""]
      ]) + '\n  <p style="font-size:13px"><b>Charge</b> (in P&L A/c, given even in loss): interest on partner\'s loan, rent to a partner. <b>Appropriation</b> (in P&L Appropriation A/c, only out of profit): interest on capital, salary, commission.</p>' },
    { h: "Interest on drawings: average period", html: T(["Equal drawings made…", "Average period"], [
        ["at the <b>beginning</b> of each month", "<b>6½ months</b>"],
        ["in the <b>middle</b> of each month", "<b>6 months</b>"],
        ["at the <b>end</b> of each month", "<b>5½ months</b>"],
        ["at the <b>beginning</b> of each quarter", "<b>7½ months</b>"],
        ["at the <b>end</b> of each quarter", "<b>4½ months</b>"],
        ["date not given", "<b>6 months</b> on the total"]
      ]) + '\n  <p style="font-size:13px"><b>Interest = Total drawings × Rate/100 × Average period/12.</b></p>' },
    { h: "Past adjustments and guarantee", html: T(["Situation", "What to do"], [
        ["Interest / salary <b>omitted</b> last year", "Make a table: what each <b>should get</b> minus what each <b>gave up</b> in profit ratio. Net (−) partner is debited, net (+) partner credited."],
        ["Partner is <b>guaranteed</b> a minimum profit", "If his share is less, the <b>deficiency</b> is borne by the guarantors (in the agreed ratio)."],
        ["Profit is <b>less</b> than interest on capital", "Divide the profit in the <b>ratio of interest on capital</b>."]
      ]) }
  ],
  facts: [
    "Partnership is defined in <b>Section 4</b> of the Indian Partnership Act, <b>1932</b>.",
    "Maximum partners: <b>50</b> (Companies Act 2013 / Rules 2014). Minimum: <b>2</b>.",
    "A partnership deed may be <b>oral or written</b>; written is better.",
    "Under <b>fixed capital</b> method, interest, salary, profit and drawings go to the <b>current account</b>.",
    "Interest on drawings is <b>credited</b> to the P&L Appropriation Account (a gain for the firm)."
  ],
  solved: [
    { t: "Solved 1 · Insufficient profit", m: 3, c: "A and B have capitals of ₹2,00,000 and ₹1,00,000. The deed allows interest on capital at 10% p.a. Profit for the year before interest is ₹24,000.",
      q: "Show how the profit will be distributed.",
      a: ["Interest due: A ₹20,000, B ₹10,000 = ₹30,000. Profit is only ₹24,000, so it is shared in the <b>ratio of interest, 2:1</b>. <span class=\"mk\">(1)</span>", "A gets <b>₹16,000</b> and B gets <b>₹8,000</b> as interest on capital. Nothing is left to share as profit. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · Interest on drawings", m: 3, c: "Ravi withdrew ₹5,000 at the <b>beginning</b> of every month. Interest on drawings is 12% p.a.",
      q: "Calculate interest on Ravi's drawings.",
      a: ["Total drawings = 5,000 × 12 = ₹60,000. Average period (beginning of month) = 6½ months. <span class=\"mk\">(1)</span>", "Interest = 60,000 × 12/100 × 6.5/12 = <b>₹3,900</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · No deed", m: 3, c: "X and Y have no partnership deed. X gave a loan of ₹50,000 to the firm on 1 April. Y wants a salary of ₹2,000 a month because he works full time.",
      q: "Who is right? Give the treatment.",
      a: ["X gets interest on loan at <b>6% p.a. = ₹3,000</b>. It is a <b>charge</b>, debited to the P&L Account, even if there is a loss. <span class=\"mk\">(1½)</span>", "Y gets <b>no salary</b>: Section 13 does not allow salary without a deed. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 4 · Appropriation with guarantee (6 marks)", m: 6, c: "P, Q and R share profits 2:2:1. Q gets a salary of ₹10,000 a year. R is guaranteed a minimum profit of ₹30,000; any deficiency is borne by P and Q equally. Net profit is ₹1,00,000.",
      q: "Prepare the Profit and Loss Appropriation Account.",
      a: ["Divisible profit = 1,00,000 − 10,000 = ₹90,000 → P 36,000, Q 36,000, R 18,000. R's deficiency = 30,000 − 18,000 = ₹12,000, borne by P and Q ₹6,000 each. <span class=\"mk\">(2)</span>",
        T(["Dr", "₹", "Cr", "₹"], [
          ["To Q's Salary", "10,000", "By Net Profit", "1,00,000"],
          ["To Profit: P (36,000 − 6,000)", "30,000", "", ""],
          ["To Profit: Q (36,000 − 6,000)", "30,000", "", ""],
          ["To Profit: R (18,000 + 12,000)", "30,000", "", ""],
          ["<b>Total</b>", "<b>1,00,000</b>", "<b>Total</b>", "<b>1,00,000</b>"]
        ]) + ' <span class="mk">(4)</span>'] }
  ],
  mcq: [
    "Without a deed, interest on a partner's loan is: (a) 5% (b) 6% (c) 10% (d) not allowed",
    "Drawings made at the end of each month: average period is (a) 6½ (b) 6 (c) 5½ (d) 12 months",
    "Without a deed, profits are shared: (a) in capital ratio (b) equally (c) 2:1 (d) as per work done",
    "Interest on capital is: (a) a charge (b) an appropriation (c) a loss (d) an asset"
  ],
  practice: [
    { t: "P1 · Interest on capital", m: 3, c: "A and B (equal partners) have capitals of ₹3,00,000 and ₹2,00,000. Interest on capital is 8% p.a. Profit before interest is ₹60,000. Calculate interest on capital and each partner's share of profit.", n: 4 },
    { t: "P2 · Interest on drawings", m: 3, c: "Meena withdrew ₹4,000 at the <b>end</b> of every month. Rate is 10% p.a. Calculate interest on drawings.", n: 3 },
    { t: "P3 · Quarterly drawings", m: 3, c: "Karan withdrew ₹15,000 at the <b>beginning</b> of each quarter. Rate is 8% p.a. Calculate interest on drawings.", n: 3 },
    { t: "P4 · Past adjustment", m: 3, c: "X and Y share profits 3:2 with capitals of ₹1,00,000 each. Interest on capital at 10% was omitted. Profit of ₹50,000 was already distributed. Pass the adjustment entry.", n: 4 },
    { t: "P5 · Appropriation (6 marks)", m: 6, c: "A, B and C share profits 3:2:1. Capitals: ₹2,00,000, ₹1,50,000, ₹1,00,000. Interest on capital 5% p.a. B's salary ₹12,000; C's commission ₹6,000. Interest on drawings: A ₹2,000, B ₹1,500. Net profit ₹1,51,000. Prepare the P&L Appropriation Account.", n: 9 }
  ],
  key: [
    "<b>P1</b> IOC: A ₹24,000, B ₹16,000. Balance 60,000 − 40,000 = ₹20,000 → ₹10,000 each.",
    "<b>P2</b> 48,000 × 10/100 × 5.5/12 = <b>₹2,200</b>.",
    "<b>P3</b> 60,000 × 8/100 × 7.5/12 = <b>₹3,000</b>.",
    "<b>P4</b> Should get IOC: X 10,000, Y 10,000. Gave up (20,000 in 3:2): X 12,000, Y 8,000. Net: X −2,000, Y +2,000. Entry: <b>X's Capital A/c Dr ₹2,000 To Y's Capital A/c ₹2,000</b>.",
    "<b>P5</b> IOC: 10,000 + 7,500 + 5,000 = 22,500. Divisible = 1,51,000 + 3,500 − 22,500 − 12,000 − 6,000 = <b>₹1,14,000</b> → A 57,000, B 38,000, C 19,000. Totals both sides ₹1,54,500.",
    "<b>MCQs</b> 1 (b) · 2 (c) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.numTop,
  split: "<b>Marks split used in CBSE marking schemes:</b> each correct <b>item in the account</b> carries ½–1 mark; working notes carry marks; a correct entry needs the right <b>debit, credit and amount</b>. A missing narration can cost ½ mark.",
  weights: [
    ["P&L Appropriation Account (incl. insufficient profit)", "★★★", "Putting interest on loan in the appropriation account"],
    ["Past adjustments", "★★★", "Passing separate entries instead of one net entry"],
    ["Guarantee of profit", "★★★", "Using the wrong ratio for the deficiency"],
    ["Interest on drawings (average period, product method)", "★★", "Using 12 months instead of the time actually used"],
    ["Fixed vs fluctuating capital; Section 13", "★★", "Allowing interest on capital without a deed"]
  ],
  weightNote: "Based on the 2024, 2025 and 2026 board papers, the 2025-26 and 2026-27 CBSE sample papers and the long-term pattern. Partnership fundamentals carries about 8–10 marks; with goodwill, admission and retirement it is the largest block of Part A.",
  defs: [
    "<b>Partnership (Sec 4, 1932 Act):</b> the relation between persons who have <b>agreed to share the profits</b> of a business <b>carried on by all or any of them acting for all</b>.",
    "<b>Partnership deed:</b> the written agreement of the terms of partnership (ratio, interest, salary, capital, admission and retirement rules).",
    "<b>Fixed capital:</b> capital account stays the same unless capital is added or withdrawn; all other items go to the <b>current account</b>. <b>Fluctuating:</b> all items go to the capital account.",
    "<b>Charge vs appropriation:</b> a charge is debited to the P&L A/c and is allowed even in a loss; an appropriation is a distribution of profit and needs profit.",
    "<b>Guarantee of profit:</b> an assurance of a minimum share; the shortfall is borne by the guarantor partner(s) or the firm."
  ],
  traps: [
    ["Interest on a partner's loan is debited to the P&L Appropriation Account.", "<b>False.</b> It is a <b>charge</b>: P&L Account."],
    ["Without a deed, interest on capital is allowed at 6%.", "<b>False.</b> No interest on capital without a deed."],
    ["The maximum number of partners in a firm is 20.", "<b>False.</b> 50 (Companies Act 2013 / Rules 2014)."],
    ["Under the fixed capital method, interest on capital is credited to the capital account.", "<b>False.</b> It goes to the <b>current account</b>."],
    ["A partnership deed must be written and registered.", "<b>False.</b> It may be oral; registration is optional."],
    ["Drawings in the middle of each month: average period is 6 months.", "<b>True.</b>"],
    ["When there is a loss, interest on capital is still allowed if it is an appropriation.", "<b>False.</b> Appropriations need profit."],
    ["Interest on drawings is credited to the P&L Appropriation Account.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Fixed vs fluctuating capital", html: T(["Basis", "Fixed", "Fluctuating"], [
        ["Accounts kept", "Capital A/c + Current A/c", "Only Capital A/c"],
        ["Balance", "Unchanged (except fresh capital or withdrawal)", "Changes every year"],
        ["Debit balance", "Capital never; current may", "Capital may show debit balance"]
      ]) },
    { h: "Product method (dates given, unequal amounts)", html: '<div class="box"><p>Interest = <b>Sum of products × Rate/100 × 1/12</b> (products in months). Product = amount × months remaining till year end.</p></div>' }
  ],
  bad: "Interest on X's loan ₹3,000 shown in the P&L Appropriation A/c; R's deficiency shared by P, Q and R.",
  good: "Interest on X's loan ₹3,000 is a <b>charge</b>: shown in the <b>P&L Account</b>. R's deficiency of ₹12,000 is borne <b>only by the guarantors</b> (P and Q) in the agreed ratio, and shown as a deduction from their shares in the appropriation account.",
  keywords: "charge against profit · appropriation of profit · Section 13 · 6% on loan · equal sharing · fixed capital · current account · fluctuating capital · average period 6½ / 6 / 5½ · product method · past adjustment · net effect · adjustment entry · guarantee · deficiency · guarantor · insufficient profit · ratio of interest on capital.",
  hots: [
    { t: "H1 · Guarantee by partners", m: 4, c: "A, B and C share profits 2:2:1. C is guaranteed ₹20,000; any deficiency is borne by A and B in their profit ratio. Profit is ₹75,000.",
      q: "Show the distribution of profit.",
      a: ["C's share = 75,000 × 1/5 = 15,000; deficiency ₹5,000 borne by A and B 2:2 = ₹2,500 each. <span class=\"mk\">(2)</span>", "A = 30,000 − 2,500 = <b>₹27,500</b>; B = <b>₹27,500</b>; C = <b>₹20,000</b>. Total ₹75,000. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Product method", m: 3, c: "Neha withdrew ₹10,000 on 1 July and ₹6,000 on 1 October. Books close on 31 March. Rate is 10% p.a.",
      q: "Calculate interest on drawings by the product method.",
      a: ["Products: 10,000 × 9 = 90,000; 6,000 × 6 = 36,000; total 1,26,000. <span class=\"mk\">(1½)</span>", "Interest = 1,26,000 × 10/100 × 1/12 = <b>₹1,050</b>. <span class=\"mk\">(1½)</span>"] },
    { t: "H3 · Loss year", m: 3, c: "X and Y share equally. Before interest on X's loan of ₹40,000, the firm has a loss of ₹10,000. The deed allows interest on capital at 10%, but only out of profits.",
      q: "Calculate each partner's share of loss.",
      a: ["Interest on loan at 6% = ₹2,400 is a <b>charge</b>, so the loss becomes ₹12,400. <span class=\"mk\">(1½)</span>", "No interest on capital (no profit). Loss ₹6,200 each. <span class=\"mk\">(1½)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "A and B share 3:2. Fluctuating capitals on 1 April: ₹1,00,000 and ₹80,000. Interest on capital 10%; A's salary ₹1,500 per month; drawings A ₹20,000, B ₹15,000; interest on drawings A ₹1,000, B ₹750. Profit before these items ₹1,10,000. Prepare the P&L Appropriation A/c and the partners' capital accounts.", n: 10 },
    { t: "T2 · Past adjustment", m: 4, c: "P, Q and R share equally. Capitals: ₹1,50,000, ₹1,00,000, ₹50,000. Interest on capital at 10% was omitted; ₹60,000 profit was already distributed. Pass the adjustment entry with a table.", n: 6 },
    { t: "T3 · Assertion–Reason", m: 1, c: "A: Interest on a partner's loan is allowed even when the firm suffers a loss. R: Interest on a partner's loan is a charge against profit. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T4 · Average period", m: 1, c: "Equal drawings at the end of each quarter: the average period is (a) 7½ (b) 6 (c) 4½ (d) 5½ months" },
    { t: "T5 · Section 13", m: 3, c: "State any three provisions of the Indian Partnership Act, 1932 that apply when there is no partnership deed.", n: 4 }
  ],
  key: [
    "<b>T1</b> IOC A 10,000, B 8,000; salary A 18,000; IOD 1,750. Divisible = 1,10,000 + 1,750 − 18,000 − 18,000 = 75,750 → A 45,450, B 30,300. Capital balances: A 1,00,000 + 10,000 + 18,000 + 45,450 − 20,000 − 1,000 = <b>₹1,52,450</b>; B 80,000 + 8,000 + 30,300 − 15,000 − 750 = <b>₹1,02,550</b>.",
    "<b>T2</b> Should get: P 15,000, Q 10,000, R 5,000. Gave up (30,000 equally): 10,000 each. Net: P +5,000, Q nil, R −5,000. <b>R's Capital A/c Dr ₹5,000 To P's Capital A/c ₹5,000</b>.",
    "<b>T3</b> (a).",
    "<b>T4</b> (c).",
    "<b>T5</b> Any three: profits shared equally; no interest on capital; no interest on drawings; no salary or commission; interest on loan at 6% p.a."
  ]
}
});
