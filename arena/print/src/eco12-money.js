/* Printable packs · Class XII Economics · Money and Banking. Original questions; every figure checked. */
module.exports = ({ T, PR }) => ({
num: "2", title: "Money and Banking", subject: "Economics",
...PR.num,
passMeta: "Free printable CBSE Class XII Economics Money and Banking pack for weak students: functions of money, M1, credit creation and the money multiplier, RBI functions and instruments, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Economics Money and Banking pack for full marks: credit creation tables, repo vs reverse repo, CRR vs SLR, quantitative vs qualitative instruments, traps and HOTS questions with answer key.",
passCard: "For students who find Economics hard: just 4 pages. Functions of money, M1, credit creation, RBI functions and instruments as clue tables, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: credit creation tables, repo vs reverse repo, CRR vs SLR, quantitative vs qualitative instruments, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.numPass,
  pages: 4,
  lead: "This chapter is short and scoring: <b>credit creation</b> numericals, <b>M1</b>, and <b>RBI's tools</b> in a case. Learn these 4 tables.",
  topics: [
    { h: "Barter problems and functions of money", html: T(["Barter problem", "Money solves it as…"], [
        ["Double coincidence of wants", "<b>Medium of exchange</b>"],
        ["No common measure of value", "<b>Unit of account</b> (measure of value)"],
        ["Goods cannot be stored (perishable)", "<b>Store of value</b>"],
        ["Future payments hard to settle", "<b>Standard of deferred payment</b>"]
      ]) },
    { h: "Money supply (M1)", html: '<div class="box"><p><b>M1 = C + DD + OD</b>: currency held by the public + net demand deposits with banks + other deposits with RBI.</p><p style="font-size:13px">Time (fixed) deposits are <b>not</b> in M1. Money supply is a <b>stock</b>.</p></div>' },
    { h: "Credit creation", html: T(["Item", "Formula"], [
        ["Money multiplier", "<b>1 ÷ LRR</b> (legal reserve ratio)"],
        ["Total deposits created", "Initial deposit × 1 ÷ LRR"],
        ["Total credit (loans) created", "Total deposits − Initial deposit"]
      ]) + '\n  <p style="font-size:13px">Banks keep only a part (LRR) as reserve and lend the rest; each loan comes back as a new deposit.</p>' },
    { h: "RBI: functions and tools", html: T(["If the case says…", "It is…"], [
        ["\"RBI prints currency notes\"", "Bank of issue (currency authority)"],
        ["\"RBI manages the government's accounts and debt\"", "Banker to the government"],
        ["\"bank in trouble borrows from RBI\"", "Lender of last resort (banker's bank)"],
        ["\"RBI raises repo rate / CRR / sells securities\"", "Credit control (to fight <b>inflation</b>)"],
        ["\"RBI cuts repo rate / CRR / buys securities\"", "Credit control (to fight <b>deflation</b>)"],
        ["\"RBI advises banks / sets margin\"", "Qualitative tools: moral suasion, margin requirement"]
      ]) }
  ],
  facts: [
    "The <b>RBI</b> was set up in <b>1935</b>; it issues all notes except the ₹1 note.",
    "<b>Repo rate</b>: rate at which RBI <b>lends</b> to banks. <b>Reverse repo</b>: rate at which RBI <b>borrows</b> from banks.",
    "<b>CRR</b> is kept with the <b>RBI</b>; <b>SLR</b> is kept by the bank itself in liquid assets.",
    "<b>Open market operations</b>: RBI buys or sells government securities.",
    "Currency notes are <b>fiat money</b> (legal tender by government order)."
  ],
  solved: [
    { t: "Solved 1 · Credit creation", m: 3, c: "Initial deposit ₹5,000; LRR 20%.",
      q: "Calculate total deposits and credit created.",
      a: ["Money multiplier = 1 ÷ 0.2 = 5. <span class=\"mk\">(1)</span>", "Total deposits = 5,000 × 5 = <b>₹25,000</b>; credit created = 25,000 − 5,000 = <b>₹20,000</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · M1", m: 3, c: "(₹ crore) Currency with the public 2,00,000; net demand deposits 1,50,000; time deposits 3,00,000; other deposits with RBI 5,000.",
      q: "Calculate M1.",
      a: ["M1 = C + DD + OD (time deposits are excluded). <span class=\"mk\">(1)</span>", "= 2,00,000 + 1,50,000 + 5,000 = <b>₹3,55,000 crore</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · RBI tool", m: 3, c: "Prices are rising fast. The RBI raises the repo rate from 6% to 6.5%.",
      q: "Identify the tool and explain its effect.",
      a: ["<b>Repo rate</b>, a quantitative tool. <span class=\"mk\">(1)</span>", "Banks borrow from RBI at a higher cost and raise their own lending rates, so people borrow less, demand falls and <b>inflation is controlled</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 4 · Credit creation process (6 marks)", m: 6, c: "A customer deposits ₹1,000 in a bank. LRR is 10%.",
      q: "Explain the process of credit creation with a table.",
      a: [T(["Round", "Deposit", "Reserve (10%)", "Loan"], [["1", "1,000", "100", "900"], ["2", "900", "90", "810"], ["3", "810", "81", "729"], ["…", "…", "…", "…"], ["Total", "<b>10,000</b>", "<b>1,000</b>", "<b>9,000</b>"]]),
        "Banks keep 10% as reserve and lend 90%. Each loan is spent and redeposited, so deposits keep growing until total reserves equal the initial deposit. Multiplier = 1 ÷ 0.1 = 10; total deposits <b>₹10,000</b>, credit <b>₹9,000</b>. <span class=\"mk\">(3 + 3)</span>"] }
  ],
  mcq: [
    "If LRR is 25%, the money multiplier is: (a) 2 (b) 4 (c) 5 (d) 10",
    "The lender of last resort in India is: (a) SBI (b) RBI (c) NABARD (d) SEBI",
    "Which is a qualitative tool of credit control? (a) CRR (b) Repo rate (c) Moral suasion (d) Open market operations",
    "Double coincidence of wants is a problem of: (a) money (b) barter (c) banking (d) credit"
  ],
  practice: [
    { t: "P1 · Initial deposit", m: 3, c: "LRR is 12.5% and total deposits created are ₹80,000. Find the initial deposit.", n: 3 },
    { t: "P2 · Commercial banks", m: 3, c: "Explain two primary functions of a commercial bank.", n: 4 },
    { t: "P3 · Deflation", m: 3, c: "The economy faces falling demand and prices. Suggest and explain two quantitative measures the RBI can take.", n: 4 },
    { t: "P4 · M1", m: 3, c: "(₹ crore) Currency with public 50,000; demand deposits 30,000; time deposits 40,000; other deposits with RBI 1,000. Calculate M1.", n: 3 },
    { t: "P5 · RBI (6 marks)", m: 6, c: "Explain any three functions of the Reserve Bank of India.", n: 8 }
  ],
  key: [
    "<b>P1</b> Multiplier = 8; initial deposit = 80,000 ÷ 8 = <b>₹10,000</b>.",
    "<b>P2</b> Accepting deposits (demand and time); advancing loans (overdraft, cash credit, term loans).",
    "<b>P3</b> Cut repo rate / bank rate; reduce CRR or SLR; buy securities through open market operations. Any two, with effect: more credit, more demand.",
    "<b>P4</b> 50,000 + 30,000 + 1,000 = <b>₹81,000 crore</b> (time deposits excluded).",
    "<b>P5</b> Any three: bank of issue; banker to the government; banker's bank and lender of last resort; controller of credit; custodian of foreign exchange reserves.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (c) · 4 (b)"
  ]
},
top: {
  ...PR.numTop,
  split: "<b>Marks split used in CBSE marking schemes:</b> for a 3-mark function, ½ for the <b>heading</b> and the rest for the <b>explanation</b>. For credit creation, marks for the <b>table</b>, the <b>multiplier</b> and the <b>conclusion</b>. A case on an RBI tool needs <b>tool + direction + effect on demand</b>.",
  weights: [
    ["Credit creation and money multiplier", "★★★", "Taking the multiplier as 1 ÷ (1 − LRR)"],
    ["RBI functions", "★★★", "Mixing banker's bank with banker to the government"],
    ["Instruments of credit control (cases)", "★★★", "Raising CRR to fight deflation"],
    ["Functions of money; barter problems", "★★", "Calling store of value a solution to double coincidence"],
    ["M1", "★★", "Including time deposits"]
  ],
  weightNote: "Based on the 2024, 2025 and 2026 board papers, the 2025-26 and 2026-27 CBSE sample papers and the long-term pattern. Money and Banking carries about 6 marks, mostly 3–4 mark questions and MCQs.",
  defs: [
    "<b>Money:</b> anything generally accepted as a medium of exchange, measure of value, store of value and standard of deferred payment.",
    "<b>Money supply:</b> the total stock of money held by the public at a point of time (M1 = C + DD + OD).",
    "<b>Legal reserve ratio:</b> the minimum fraction of deposits banks must keep as reserves (CRR + SLR).",
    "<b>Repo rate:</b> rate at which RBI lends short-term funds to banks against securities. <b>Reverse repo:</b> rate at which RBI borrows from banks.",
    "<b>Open market operations:</b> sale and purchase of government securities by RBI in the open market."
  ],
  traps: [
    ["Demand deposits are not part of M1.", "<b>False.</b> They are."],
    ["Raising CRR increases money supply.", "<b>False.</b> It reduces lending capacity."],
    ["Money multiplier = 1 ÷ LRR.", "<b>True.</b>"],
    ["Repo rate is the rate at which RBI borrows from banks.", "<b>False.</b> That is reverse repo."],
    ["Time deposits are part of M1.", "<b>False.</b>"],
    ["RBI buying securities in the open market injects money.", "<b>True.</b>"],
    ["Banks create credit because they keep 100% reserves.", "<b>False.</b> Fractional reserves make it possible."],
    ["Moral suasion is a quantitative tool.", "<b>False.</b> It is qualitative."]
  ],
  extra: [
    { h: "Which tool, which direction?", html: T(["Tool", "To control inflation", "To fight deflation"], [
        ["Repo rate / bank rate", "Raise", "Cut"],
        ["Reverse repo rate", "Raise", "Cut"],
        ["CRR / SLR", "Raise", "Cut"],
        ["Open market operations", "Sell securities", "Buy securities"],
        ["Margin requirement", "Raise", "Lower"]
      ]) }
  ],
  bad: "RBI is the banker's bank because it keeps government accounts.",
  good: "<b>Banker to the government</b>: RBI keeps government accounts, makes payments and manages public debt. <b>Banker's bank</b>: RBI holds banks' cash reserves (CRR) and lends to them as the <b>lender of last resort</b> when they face a shortage.",
  keywords: "medium of exchange · unit of account · store of value · standard of deferred payment · double coincidence of wants · fiat money · M1 · demand deposits · legal reserve ratio · CRR · SLR · money multiplier · credit creation · repo rate · reverse repo · bank rate · open market operations · margin requirement · moral suasion · lender of last resort.",
  hots: [
    { t: "H1 · LRR doubles", m: 4, c: "A bank receives a deposit of ₹10,000. The LRR rises from 10% to 20%.",
      q: "Find the change in total deposits and explain.",
      a: ["At 10%: multiplier 10 → deposits ₹1,00,000. At 20%: multiplier 5 → deposits ₹50,000. <span class=\"mk\">(2)</span>", "Total deposits fall by <b>₹50,000</b>: banks must keep more as reserve, so less is lent and re-deposited. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Excess liquidity", m: 3, c: "Banks have a lot of spare cash, prices are rising, and the RBI wants to absorb the extra money quickly.",
      q: "Suggest one tool and explain.",
      a: ["<b>Raise the reverse repo rate</b> (or sell securities in OMO). Banks earn more by parking funds with RBI, so they lend less; money supply and demand fall, easing inflation. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Two functions", m: 4, c: "Ritu saves in money rather than rice, and a shop lets her pay next month.",
      q: "Identify and explain the two functions of money involved.",
      a: ["<b>Store of value</b>: money does not perish, so savings keep their value. <span class=\"mk\">(2)</span>", "<b>Standard of deferred payment</b>: future payments are fixed in money terms. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain credit creation with an initial deposit of ₹2,000 and LRR of 20%. Show the first three rounds in a table and the total.", n: 9 },
    { t: "T2 · Tools", m: 4, c: "Distinguish between quantitative and qualitative tools of credit control, with two examples each.", n: 6 },
    { t: "T3 · MCQ", m: 1, c: "To control inflation, the RBI will: (a) buy securities (b) cut CRR (c) raise repo rate (d) lower margin requirement" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: A higher LRR reduces credit creation. R: Money multiplier = 1 ÷ LRR. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Barter", m: 3, c: "Explain any three difficulties of the barter system.", n: 4 }
  ],
  key: [
    "<b>T1</b> Rounds: 2,000 (reserve 400, loan 1,600); 1,600 (320, 1,280); 1,280 (256, 1,024). Multiplier 5: total deposits <b>₹10,000</b>, credit <b>₹8,000</b>.",
    "<b>T2</b> Quantitative: affect the total volume of credit (repo, CRR, SLR, OMO). Qualitative: direct credit to selected uses (margin requirement, moral suasion, selective credit control).",
    "<b>T3</b> (c).",
    "<b>T4</b> (a).",
    "<b>T5</b> Lack of double coincidence of wants; no common measure of value; indivisibility of goods; difficulty in storing value; no standard for deferred payments."
  ]
}
});
