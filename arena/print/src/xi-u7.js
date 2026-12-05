/* Printable packs · Class XI BST · Unit 7 Sources of Business Finance. Original cases. */
module.exports = ({ T }) => ({
num: "7", unit: "Unit", cls: "XI", title: "Sources of Business Finance",
passMeta: "Free printable CBSE Class XI Business Studies Sources of Business Finance pack for weak students: owners' vs borrowed funds, shares, debentures, retained earnings, trade credit, ADR, GDR, factoring, with solved and practice cases.",
topMeta: "Free printable CBSE Class XI Business Studies Sources of Business Finance pack for full marks: equity vs preference vs debentures, short-term sources, international sources, choosing a source, traps and HOTS cases with answer key.",
passCard: "For students who find BST hard: about 4 pages. Shares, debentures, retained earnings, short-term and international sources as clue tables, solved cases (incl. a 6-mark case), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: equity vs preference vs debentures, short-term and international sources, choosing a source, a trap sheet, HOTS cases and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  pages: 4,
  lead: "Most questions ask you to <b>identify the source</b> from clues or <b>compare shares and debentures</b>. Learn the clue table.",
  topics: [
    { h: "Identify the source", html: T(["If the case says…", "Source"], [
        ["\"owners of the company; vote; dividend not fixed\"", "Equity shares"],
        ["\"fixed dividend; paid before equity; no vote\"", "Preference shares"],
        ["\"loan to the company; fixed interest; creditors\"", "Debentures"],
        ["\"profits kept back in the business\"", "Retained earnings"],
        ["\"supplier lets us pay after 60 days\"", "Trade credit"],
        ["\"sold our receivables to a firm for cash\"", "Factoring"],
        ["\"public deposits for 1–3 years\"", "Public deposits"],
        ["\"shares listed in the USA via a depository\"", "ADR (in Europe: GDR)"]
      ]) },
    { h: "Equity vs preference vs debentures", html: T(["Basis", "Equity", "Preference", "Debentures"], [
        ["Status", "Owners", "Owners (special)", "Creditors"],
        ["Return", "Dividend (varies)", "Fixed dividend", "Fixed interest"],
        ["Voting", "Yes", "No (usually)", "No"],
        ["Repayment", "Only on winding up", "Before equity", "Before all shares"],
        ["Risk", "Highest", "Moderate", "Lowest"]
      ]) },
    { h: "By period", html: T(["Period", "Sources"], [
        ["Long term (5+ years)", "Equity, preference, debentures, retained earnings, loans from financial institutions"],
        ["Medium term (1–5 years)", "Public deposits, bank loans, lease financing"],
        ["Short term (up to 1 year)", "Trade credit, factoring, commercial paper, bank overdraft"]
      ]) },
    { h: "International sources", html: T(["Source", "Meaning"], [
        ["Commercial banks abroad", "Loans in foreign currency"],
        ["International agencies", "World Bank, IFC, ADB"],
        ["ADR", "American Depository Receipt: traded in the USA"],
        ["GDR", "Global Depository Receipt: traded outside the USA (mainly Europe)"],
        ["FCCB", "Foreign Currency Convertible Bond: can be turned into equity"]
      ]) }
  ],
  facts: [
    "<b>Owners' funds</b>: equity, retained earnings. <b>Borrowed funds</b>: debentures, loans, public deposits.",
    "<b>Retained earnings</b> are called <b>self-financing</b> or <b>ploughing back of profits</b>.",
    "<b>Commercial paper</b> is an unsecured promissory note for 90 to 364 days.",
    "<b>Lease</b>: lessee uses an asset owned by the lessor for rent.",
    "Debenture interest is a <b>charge</b> on profit, paid even in a loss."
  ],
  solved: [
    { t: "Solved 1 · Identify", m: 3, c: "A firm keeps back ₹20 lakh of its profit instead of paying dividend, and uses it to buy machinery.",
      q: "Identify the source and give two merits.",
      a: ["<b>Retained earnings</b>. <span class=\"mk\">(1)</span>", "No cost of raising funds; no dilution of control; available at once. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · Factoring", m: 3, c: "A garment exporter sells its unpaid customer bills to a financial firm and gets 80% in cash at once.",
      q: "Identify the source and explain it.",
      a: ["<b>Factoring</b>. <span class=\"mk\">(1)</span>", "The factor collects the receivables and gives cash now, for a fee; it saves the firm the cost and effort of collection. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · ADR", m: 3, c: "An Indian IT company lists receipts for its shares on the New York Stock Exchange to raise dollars.",
      q: "Identify the source and one feature.",
      a: ["<b>American Depository Receipt (ADR)</b>. <span class=\"mk\">(1)</span>", "Issued in the USA, traded like a share there; only US investors can buy it. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 4 · Choose a source (6 marks)", m: 6, c: "A company needs ₹200 crore for 10 years. Its owners do not want to lose control, and it has steady profits.",
      q: "Should it issue equity shares or debentures? Give three reasons.",
      a: ["<b>Debentures</b>. <span class=\"mk\">(1½)</span>",
        "No dilution of <b>control</b> (debenture holders don't vote); <b>steady profits</b> mean fixed interest can be paid; interest is <b>tax-deductible</b>, so cost is lower; suits a <b>long period</b>. <span class=\"mk\">(1½ × 3)</span>"] }
  ],
  mcq: [
    "Holders of which security are owners with voting rights? (a) Debentures (b) Equity shares (c) Preference shares (d) Public deposits",
    "Ploughing back of profits means: (a) trade credit (b) retained earnings (c) factoring (d) lease",
    "GDRs are traded: (a) only in India (b) only in the USA (c) outside the USA, e.g. Europe (d) nowhere",
    "Commercial paper is a: (a) long-term (b) short-term (c) medium-term (d) permanent source"
  ],
  practice: [
    { t: "P1 · Preference shares", m: 3, c: "State three features of preference shares.", n: 4 },
    { t: "P2 · Trade credit", m: 3, c: "Explain trade credit and give two merits.", n: 4 },
    { t: "P3 · Lease", m: 3, c: "A hospital uses an MRI machine owned by a finance firm for a yearly rent. Identify the source and two merits.", n: 3 },
    { t: "P4 · Public deposits", m: 3, c: "State three merits of public deposits for a company.", n: 4 },
    { t: "P5 · Comparison (6 marks)", m: 6, c: "Distinguish between equity shares and debentures on any six bases.", n: 9 }
  ],
  key: [
    "<b>P1</b> Fixed dividend; preference in dividend and repayment over equity; no voting rights (usually); may be cumulative or convertible.",
    "<b>P2</b> Credit given by one trader to another for buying goods. Merits: convenient, continuous, no security needed, increases sales.",
    "<b>P3</b> <b>Lease financing</b>. Merits: no large capital outlay; risk of obsolescence lies with lessor; lease rent is tax-deductible.",
    "<b>P4</b> Simple procedure; lower cost than bank loans; no charge on assets; no dilution of control.",
    "<b>P5</b> Status (owner/creditor); return (dividend/interest); voting; repayment; security; risk; convertibility.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (c) · 4 (b)"
  ]
},
top: {
  weights: [
    ["Identify the source (cases)", "★★★", "Calling retained earnings borrowed funds"],
    ["Equity vs preference vs debentures", "★★★", "Saying debenture holders vote"],
    ["Short-term sources (trade credit, factoring, CP)", "★★★", "Calling CP a secured source"],
    ["International sources (ADR, GDR, FCCB)", "★★", "Swapping ADR and GDR"],
    ["Factors in choosing a source", "★★", "Ignoring control and cost"]
  ],
  weightNote: "Class XI has no board exam; this follows the CBSE Class XI syllabus, school exam papers modelled on CBSE sample patterns, and NCERT exercises.",
  defs: [
    "<b>Business finance:</b> funds required to start and run a business.",
    "<b>Equity shares:</b> shares whose holders are the real owners, with voting rights and a residual claim on profit and assets.",
    "<b>Debenture:</b> an instrument acknowledging a loan to a company, with a fixed rate of interest.",
    "<b>Retained earnings:</b> the part of net profit not distributed as dividend but kept for reinvestment.",
    "<b>Commercial paper:</b> an unsecured promissory note issued by a firm for 90 to 364 days."
  ],
  traps: [
    ["Debenture holders have voting rights.", "<b>False.</b> They are creditors."],
    ["Retained earnings are borrowed funds.", "<b>False.</b> Owners' funds."],
    ["Preference shareholders get dividend before equity shareholders.", "<b>True.</b>"],
    ["Commercial paper is secured by assets.", "<b>False.</b> Unsecured."],
    ["ADRs can be bought only by US investors.", "<b>True.</b>"],
    ["Interest on debentures is paid only if there is profit.", "<b>False.</b> It is a charge, paid even in a loss."],
    ["Trade credit is a long-term source.", "<b>False.</b> Short term."],
    ["Equity shares carry the highest risk.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Factors in choosing a source", html: T(["Factor", "Question to ask"], [
        ["Cost", "What does it cost to raise and service?"],
        ["Financial strength", "Can we pay fixed interest?"],
        ["Form of organisation", "Can we issue shares at all?"],
        ["Purpose and time period", "Long or short term need?"],
        ["Risk profile", "How much risk can we bear?"],
        ["Control", "Will owners lose control?"],
        ["Tax benefits", "Is interest deductible?"],
        ["Flexibility", "Can we repay early?"]
      ]) }
  ],
  bad: "Debentures are better because they are cheap.",
  good: "Debentures suit this firm because <b>owners keep control</b> (no voting), <b>interest is tax-deductible</b> (lower cost) and <b>steady profits</b> can service fixed interest over the long term.",
  keywords: "owners' funds · borrowed funds · equity shares · preference shares · debentures · retained earnings · ploughing back · public deposits · trade credit · factoring · lease financing · commercial paper · loans from banks and financial institutions · ADR · GDR · FCCB · cost · control · risk · tax benefit.",
  hots: [
    { t: "H1 · Three sources", m: 4, c: "(i) A shopkeeper buys stock and pays after 30 days. (ii) A firm issues a 180-day unsecured note. (iii) A firm sells shares to European investors through receipts.",
      q: "Identify each source and its period.",
      a: ["(i) <b>Trade credit</b> (short) (ii) <b>Commercial paper</b> (short) (iii) <b>GDR</b> (long-term, international). <span class=\"mk\">(4)</span>"] },
    { t: "H2 · Preference or equity?", m: 3, c: "Investors want a fixed return and first claim on repayment but don't care about voting.",
      q: "Which shares suit them? Why?",
      a: ["<b>Preference shares</b>: fixed dividend, preference over equity in dividend and repayment, usually no voting rights. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Retained earnings limit", m: 4, c: "Shareholders complain that the company keeps too much profit back.",
      q: "Explain two limitations of retained earnings.",
      a: ["Shareholders get <b>less dividend</b> and may be unhappy. <span class=\"mk\">(2)</span>", "Profits are uncertain, so it is <b>not a dependable</b> source; excess retention may lead to misuse. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain any six factors affecting the choice of a source of finance.", n: 9 },
    { t: "T2 · Equity", m: 4, c: "Explain two merits and two limitations of equity shares.", n: 6 },
    { t: "T3 · MCQ", m: 1, c: "Which is NOT a short-term source? (a) Trade credit (b) Factoring (c) Commercial paper (d) Equity shares" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Debentures are a cheaper source than equity. R: Interest on debentures is tax-deductible. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · International", m: 3, c: "Explain ADR, GDR and FCCB.", n: 4 }
  ],
  key: [
    "<b>T1</b> Cost; financial strength; form of organisation; purpose and time period; risk profile; control; effect on creditworthiness; flexibility; tax benefits.",
    "<b>T2</b> Merits: no fixed burden, permanent capital, no charge on assets. Limitations: dilution of control, costly to issue, high return expected.",
    "<b>T3</b> (d).",
    "<b>T4</b> (a).",
    "<b>T5</b> ADR: receipts traded in the USA. GDR: receipts traded outside the USA. FCCB: foreign-currency bond convertible into equity."
  ]
}
});
