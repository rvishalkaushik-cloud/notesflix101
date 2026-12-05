/* Printable packs · Class XII Entrepreneurship · Unit 6 Resource Mobilization. Original cases. */
module.exports = ({ T }) => ({
num: "6", unit: "Unit", subject: "Entrepreneurship", title: "Resource Mobilization",
passMeta: "Free printable CBSE Class XII Entrepreneurship Unit 6 Resource Mobilization pack for weak students: fixed and working capital, owned vs borrowed funds, angel investors, venture capital, crowdfunding, IPO, government schemes, with solved and practice cases.",
topMeta: "Free printable CBSE Class XII Entrepreneurship Resource Mobilization pack for full marks: angel investors vs venture capital, stages of VC funding, crowdfunding types, IPO and the stock market, government schemes, traps and HOTS cases with answer key.",
passCard: "For students who find Entrepreneurship hard: about 4 pages. Types of capital, angel investors, venture capital, crowdfunding, IPO and government schemes as clue tables, solved cases (incl. a 6-mark case), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: angel investors vs venture capital, VC stages, crowdfunding types, IPO and the stock market, government schemes, a trap sheet, HOTS cases and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  pages: 4,
  lead: "Cases here ask you to <b>identify the source of funds</b> or the <b>stage of venture capital</b>. Learn the clue tables.",
  topics: [
    { h: "Identify the source", html: T(["If the case says…", "Source"], [
        ["\"a rich individual invests early for equity and mentors\"", "Angel investor"],
        ["\"a fund invests in a high-growth startup for equity, plans exit in 5–7 years\"", "Venture capital"],
        ["\"5,000 people each gave small amounts online\"", "Crowdfunding"],
        ["\"company sold shares to the public for the first time\"", "Initial Public Offer (IPO)"],
        ["\"loan up to ₹20 lakh to a micro unit without collateral\"", "MUDRA loan (PMMY)"],
        ["\"own savings, family and friends\"", "Bootstrapping / owned funds"]
      ]) },
    { h: "Fixed vs working capital", html: T(["Basis", "Fixed capital", "Working capital"], [
        ["Used for", "Land, building, machines", "Raw material, wages, daily expenses"],
        ["Period", "Long term", "Short term"],
        ["Sources", "Equity, long-term loans, VC", "Trade credit, bank overdraft, short loans"]
      ]) },
    { h: "Stages of venture capital", html: T(["Stage", "Money used for"], [
        ["Seed", "Proving the idea, prototype"],
        ["Start-up (early)", "Starting production and first sales"],
        ["Expansion (growth)", "Scaling up, new markets"],
        ["Mezzanine / bridge", "Preparing for IPO or sale"],
        ["Exit", "VC sells its stake (IPO, sale to another firm)"]
      ]) },
    { h: "Government support", html: T(["Scheme", "Help"], [
        ["Startup India", "Recognition, tax benefits, Fund of Funds"],
        ["MUDRA (PMMY)", "Loans for micro units: Shishu, Kishor, Tarun, Tarun Plus"],
        ["Stand-Up India", "Bank loans ₹10 lakh–₹1 crore for SC/ST and women"],
        ["CGTMSE", "Collateral-free credit guarantee for MSMEs"]
      ]) }
  ],
  facts: [
    "<b>Owned funds</b>: owner's capital, equity, retained profit. <b>Borrowed funds</b>: loans, debentures.",
    "<b>Angel investors</b> invest their own money; <b>VCs</b> invest a pooled fund.",
    "<b>Crowdfunding</b> types: donation, reward, equity, debt (peer-to-peer lending).",
    "An <b>IPO</b> is the first public sale of a company's shares; listed shares then trade on the stock exchange.",
    "<b>SEBI</b> regulates the securities market."
  ],
  solved: [
    { t: "Solved 1 · Angel investor", m: 3, c: "A retired executive invests ₹25 lakh in Pooja's ed-tech idea for 10% equity and meets her monthly to guide her.",
      q: "Identify the source and two features.",
      a: ["<b>Angel investor</b>. <span class=\"mk\">(1)</span>", "Invests own money at an early stage; takes equity; offers mentoring and contacts. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · Crowdfunding", m: 3, c: "A team raises ₹15 lakh online from 3,000 people for a low-cost hearing aid; supporters get the first devices.",
      q: "Identify the source and its type.",
      a: ["<b>Crowdfunding</b> <span class=\"mk\">(1½)</span>", "of the <b>reward-based</b> type (supporters get the product). <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 3 · Stage of VC", m: 3, c: "A food-delivery startup with steady sales in two cities gets ₹50 crore from a fund to enter 20 more cities.",
      q: "Identify the stage of venture capital.",
      a: ["<b>Expansion (growth) stage</b>: the business is proven and needs funds to scale into new markets. <span class=\"mk\">(3)</span>"] },
    { t: "Solved 4 · Angel vs VC (6 marks)", m: 6, c: "Startup P got its first ₹30 lakh from an individual. Three years later it got ₹40 crore from a fund for a 25% stake.",
      q: "Identify both sources and give four differences.",
      a: ["First: <b>angel investor</b>; later: <b>venture capital</b>. <span class=\"mk\">(2)</span>",
        "Differences: own money vs pooled fund; earlier vs later stage; smaller vs larger amounts; mentoring style vs formal board role and strict exit plan. <span class=\"mk\">(1 × 4)</span>"] }
  ],
  mcq: [
    "Money from many people in small amounts online is: (a) VC (b) crowdfunding (c) IPO (d) angel funding",
    "The first sale of a company's shares to the public is: (a) FPO (b) IPO (c) rights issue (d) bonus issue",
    "Buying raw material needs: (a) fixed capital (b) working capital (c) venture capital (d) seed capital",
    "The securities market in India is regulated by: (a) RBI (b) SEBI (c) NABARD (d) SIDBI"
  ],
  practice: [
    { t: "P1 · Owned vs borrowed", m: 3, c: "State three differences between owned and borrowed funds.", n: 4 },
    { t: "P2 · Seed stage", m: 3, c: "A startup gets ₹20 lakh to build a prototype. Identify the stage and one feature.", n: 3 },
    { t: "P3 · IPO", m: 3, c: "State three benefits of an IPO for a growing company.", n: 3 },
    { t: "P4 · MUDRA", m: 3, c: "Name the categories of MUDRA loans and their purpose.", n: 3 },
    { t: "P5 · Venture capital (6 marks)", m: 6, c: "Explain the features and stages of venture capital.", n: 8 }
  ],
  key: [
    "<b>P1</b> Ownership vs creditors; no fixed return vs fixed interest; no repayment vs must be repaid; no security vs often secured.",
    "<b>P2</b> <b>Seed stage</b>: high risk, small amount, used to prove the idea.",
    "<b>P3</b> Large funds; liquidity for early investors (exit); public image and credibility; easier future fund-raising.",
    "<b>P4</b> Shishu, Kishor, Tarun, Tarun Plus: loans for non-farm micro enterprises without collateral.",
    "<b>P5</b> Features: equity, high risk/high return, long term, active role, exit. Stages: seed, start-up, expansion, mezzanine, exit.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  weightNote: "Based on the CBSE Entrepreneurship sample papers (2023-24 to 2026-27), recent board papers and the current syllabus. Stars show how often an area is asked.",
  weights: [
    ["Angel investors and venture capital (cases)", "★★★", "Calling an angel a VC"],
    ["Stages of venture capital", "★★★", "Mixing seed and start-up stages"],
    ["Crowdfunding and its types", "★★", "Missing the type"],
    ["IPO and stock market", "★★", "Confusing IPO and FPO"],
    ["Fixed vs working capital; government schemes", "★★", "No example of each"]
  ],
  defs: [
    "<b>Angel investor:</b> a wealthy individual who invests personal money in an early-stage business in exchange for equity.",
    "<b>Venture capital:</b> funds invested by professional firms in high-risk, high-growth businesses for equity.",
    "<b>Crowdfunding:</b> raising small amounts of money from a large number of people, usually online.",
    "<b>IPO:</b> the first offer of a company's shares to the general public.",
    "<b>Working capital:</b> funds needed to run day-to-day operations."
  ],
  traps: [
    ["Angel investors invest a pooled fund.", "<b>False.</b> Their own money."],
    ["VCs plan an exit after some years.", "<b>True.</b>"],
    ["An IPO is a company's second public issue.", "<b>False.</b> First; later ones are FPOs."],
    ["Buying machinery needs working capital.", "<b>False.</b> Fixed capital."],
    ["Reward crowdfunding gives supporters a product or perk.", "<b>True.</b>"],
    ["SEBI regulates the stock market.", "<b>True.</b>"],
    ["Venture capital is a low-risk investment.", "<b>False.</b> High risk, high return."],
    ["Bank loans are owned funds.", "<b>False.</b> Borrowed."]
  ],
  extra: [
    { h: "Types of crowdfunding", html: T(["Type", "Supporter gets"], [
        ["Donation", "Nothing material; social cause"],
        ["Reward", "Product, perk or thank-you"],
        ["Equity", "Shares in the business"],
        ["Debt (P2P lending)", "Repayment with interest"]
      ]) }
  ],
  bad: "It is venture capital because money was given.",
  good: "It is an <b>angel investor</b>: an <b>individual</b> investing <b>own money</b> at an <b>early stage</b> for equity, and mentoring the founder. (A VC invests a pooled fund, usually later and in larger amounts.)",
  keywords: "fixed capital · working capital · owned funds · borrowed funds · bootstrapping · angel investor · venture capital · seed · start-up · expansion · mezzanine · exit · crowdfunding · donation · reward · equity · debt · IPO · stock exchange · SEBI · Startup India · MUDRA · Stand-Up India · CGTMSE.",
  hots: [
    { t: "H1 · Four sources", m: 4, c: "(i) Owner uses ₹5 lakh savings. (ii) Bank gives ₹8 lakh under a micro-loan scheme without collateral. (iii) A fund invests ₹10 crore before the company lists. (iv) 50,000 people buy shares in the company's first public issue.",
      q: "Identify each.",
      a: ["(i) <b>Bootstrapping / owned funds</b> (ii) <b>MUDRA loan</b> (iii) <b>Venture capital, mezzanine stage</b> (iv) <b>IPO</b>. <span class=\"mk\">(1 × 4)</span>"] },
    { t: "H2 · Which crowdfunding?", m: 3, c: "(i) Donors fund a village library and get thank-you notes. (ii) Investors get 2% shares in a café.",
      q: "Identify each type.",
      a: ["(i) <b>Donation-based</b> (ii) <b>Equity-based</b> crowdfunding. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Capital need", m: 4, c: "A bakery needs ₹12 lakh for ovens and ₹3 lakh for flour, wages and electricity for three months.",
      q: "Classify the two needs and suggest a source for each.",
      a: ["₹12 lakh: <b>fixed capital</b> → term loan / owner's equity / MUDRA Tarun. <span class=\"mk\">(2)</span>", "₹3 lakh: <b>working capital</b> → trade credit / bank overdraft / cash credit. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain six sources of funds available to a new entrepreneur.", n: 9 },
    { t: "T2 · Angel vs VC", m: 4, c: "Distinguish between angel investors and venture capitalists on four bases.", n: 5 },
    { t: "T3 · MCQ", m: 1, c: "Funding used to prepare a company for an IPO is the: (a) seed (b) start-up (c) mezzanine (d) expansion stage" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Venture capitalists take an active role in the firm. R: They hold equity and want the firm to grow before exit. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Stock exchange", m: 3, c: "State three functions of a stock exchange.", n: 4 }
  ],
  key: [
    "<b>T1</b> Own savings; family and friends; bank loans / MUDRA; angel investors; venture capital; crowdfunding; government schemes; IPO.",
    "<b>T2</b> Own vs pooled money; early vs later stage; smaller vs larger amounts; informal mentoring vs formal board role.",
    "<b>T3</b> (c).",
    "<b>T4</b> (a).",
    "<b>T5</b> Provides liquidity; price discovery; safety of transactions (SEBI rules); helps companies raise capital; economic barometer."
  ]
}
});
