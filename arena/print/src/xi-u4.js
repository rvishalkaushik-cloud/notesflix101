/* Printable packs · Class XI BST · Unit 4 Business Services. Original cases. */
module.exports = ({ T }) => ({
num: "4", unit: "Unit", cls: "XI", title: "Business Services",
passMeta: "Free printable CBSE Class XI Business Studies Business Services pack for weak students: banking services and e-banking, principles of insurance, types of insurance, warehousing, communication and transport, with solved and practice cases.",
topMeta: "Free printable CBSE Class XI Business Studies Business Services pack for full marks: the seven principles of insurance, bank accounts and e-banking, types of warehouses, traps and HOTS cases with answer key.",
passCard: "For students who find BST hard: about 5 pages. Banking, the principles of insurance, types of insurance and warehousing as clue tables, solved cases (incl. a 6-mark case), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: the seven principles of insurance, bank accounts and e-banking, types of warehouses, a trap sheet, HOTS cases and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  pages: 5,
  lead: "The highest-scoring part is the <b>principles of insurance</b> (case-based). Then <b>banking and e-banking</b>, and <b>warehousing</b>. Learn the clue words.",
  topics: [
    { h: "Principles of insurance", html: T(["If the case says…", "Principle"], [
        ["\"hid a heart disease when buying the policy\"", "Utmost good faith"],
        ["\"cannot insure a neighbour's house\"", "Insurable interest"],
        ["\"got only the actual loss, not a profit\"", "Indemnity (not life insurance)"],
        ["\"insurer took over the damaged car after paying\"", "Subrogation"],
        ["\"two insurers shared the claim\"", "Contribution"],
        ["\"loss paid only if caused by the insured risk\"", "Causa proxima (nearest cause)"],
        ["\"insured must try to reduce the loss\"", "Mitigation of loss"]
      ]) },
    { h: "Types of insurance", html: T(["Type", "Covers"], [
        ["Life", "Death or survival to maturity (whole life, endowment, joint life, annuity, children's plans)"],
        ["Health", "Medical expenses"],
        ["Fire", "Loss by fire"],
        ["Marine", "Ship (hull), cargo, freight"],
        ["Others", "Motor, burglary, crop, liability, etc."]
      ]) },
    { h: "Banking and e-banking", html: T(["Item", "Key point"], [
        ["Savings account", "Encourages saving; limited withdrawals; interest paid"],
        ["Current account", "For business; any number of transactions; no interest; overdraft"],
        ["Fixed deposit", "Fixed period; higher interest"],
        ["Bank services", "Overdraft, cash credit, loans, bank draft, bank guarantee"],
        ["E-banking", "NEFT, RTGS, IMPS, UPI, ATM, debit/credit cards; 24×7, lower cost"]
      ]) },
    { h: "Warehousing", html: T(["Type", "Owned / used by"], [
        ["Private", "Owned by a firm for its own goods"],
        ["Public", "Licensed; used by anyone for a fee"],
        ["Bonded", "Imported goods stored before customs duty is paid"],
        ["Government", "Owned by the government (e.g. Central Warehousing Corporation)"],
        ["Cooperative", "Owned by cooperatives for members"]
      ]) + '\n  <p style="font-size:13px"><b>Functions:</b> consolidation, break-bulk, stock piling, value-added services, price stabilisation, financing.</p>' }
  ],
  facts: [
    "<b>Insurance</b> spreads the loss of a few over many who face the same risk.",
    "Life insurance is a contract of <b>assurance</b>, not indemnity.",
    "<b>Bonded warehouses</b> keep imported goods until duty is paid.",
    "<b>Overdraft</b> is given on a current account; <b>cash credit</b> against security.",
    "Transport removes the hindrance of <b>place</b>; warehousing removes <b>time</b>."
  ],
  solved: [
    { t: "Solved 1 · Principle", m: 3, c: "Ravi insured his shop for ₹10 lakh. A fire caused a loss of ₹4 lakh. He claimed ₹10 lakh, but the insurer paid ₹4 lakh.",
      q: "Identify and explain the principle.",
      a: ["<b>Principle of indemnity</b>. <span class=\"mk\">(1)</span>", "Insurance only <b>restores</b> the insured to the position before the loss; he cannot make a profit from it. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · Bank account", m: 3, c: "A trader deposits and withdraws money many times a day and sometimes needs to draw more than his balance.",
      q: "Which account and facility suit him?",
      a: ["<b>Current account</b> (unlimited transactions) <span class=\"mk\">(1½)</span>", "with an <b>overdraft</b> facility (withdraw beyond the balance up to a limit). <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 3 · Warehouse", m: 3, c: "An importer stores machines in a warehouse and pays customs duty in parts as he takes them out.",
      q: "Identify the warehouse and its benefit.",
      a: ["<b>Bonded warehouse</b>. <span class=\"mk\">(1)</span>", "Duty is paid only when goods are released, so the importer need not pay all the duty at once. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 4 · Three principles (6 marks)", m: 6, c: "Meera hid her diabetes when buying a health policy. Separately, her insured car was written off; the insurer paid her and took the wreck. Her shop had two policies and both insurers shared the claim.",
      q: "Identify and explain the three principles.",
      a: ["<b>Utmost good faith</b>: all material facts must be disclosed; hiding diabetes makes the contract voidable. <span class=\"mk\">(2)</span>",
        "<b>Subrogation</b>: after paying, the insurer gets the insured's rights in the damaged property. <span class=\"mk\">(2)</span>",
        "<b>Contribution</b>: when the same risk is insured with more than one insurer, they share the loss. <span class=\"mk\">(2)</span>"] }
  ],
  mcq: [
    "Which principle does NOT apply to life insurance? (a) Utmost good faith (b) Insurable interest (c) Indemnity (d) Causa proxima",
    "Imported goods awaiting customs duty are kept in a: (a) public (b) bonded (c) private (d) cooperative warehouse",
    "RTGS is used for: (a) large-value instant transfers (b) small cash withdrawals (c) cheque clearing only (d) foreign trade only",
    "Interest is usually NOT paid on a: (a) savings account (b) fixed deposit (c) current account (d) recurring deposit"
  ],
  practice: [
    { t: "P1 · Principle", m: 3, c: "A ship sank because rats made holes, letting in sea water. The policy covered sea perils. Identify the principle and decide the claim.", n: 3 },
    { t: "P2 · E-banking", m: 3, c: "State three benefits of e-banking.", n: 4 },
    { t: "P3 · Warehousing functions", m: 3, c: "Explain any three functions of warehousing.", n: 4 },
    { t: "P4 · Insurable interest", m: 3, c: "Can a student insure his college building? Explain.", n: 3 },
    { t: "P5 · Life insurance (6 marks)", m: 6, c: "Explain any three types of life insurance policies.", n: 8 }
  ],
  key: [
    "<b>P1</b> <b>Causa proxima</b>: the nearest cause is sea water entering (a sea peril), so the claim is payable.",
    "<b>P2</b> 24×7 service; lower transaction cost; transfers from anywhere; less cash handling; records kept.",
    "<b>P3</b> Consolidation; break-bulk; stock piling; value-added services; price stabilisation; financing.",
    "<b>P4</b> No. He has <b>no insurable interest</b>: he gains nothing from its existence or loses nothing from its loss.",
    "<b>P5</b> Whole life; endowment; joint life; annuity; children's endowment.",
    "<b>MCQs</b> 1 (c) · 2 (b) · 3 (a) · 4 (c)"
  ]
},
top: {
  weights: [
    ["Principles of insurance (cases)", "★★★", "Applying indemnity to life insurance"],
    ["Banking: accounts, services, e-banking", "★★★", "Saying current accounts earn interest"],
    ["Warehousing: types and functions", "★★★", "Calling a bonded warehouse public"],
    ["Types of insurance", "★★", "Mixing marine hull and cargo cover"],
    ["Communication and transport services", "★★", "Writing vague one-liners"]
  ],
  weightNote: "Class XI has no board exam; this follows the CBSE Class XI syllabus, school exam papers modelled on CBSE sample patterns, and NCERT exercises.",
  defs: [
    "<b>Insurance:</b> a contract in which the insurer, for a premium, agrees to compensate the insured for loss from a specified risk.",
    "<b>Utmost good faith:</b> both parties must disclose all material facts truthfully.",
    "<b>Indemnity:</b> compensation equal to the actual loss, not more; it does not apply to life insurance.",
    "<b>Subrogation:</b> after compensating, the insurer steps into the shoes of the insured for the damaged property.",
    "<b>Warehousing:</b> holding and preserving goods until they are needed, removing the hindrance of time."
  ],
  traps: [
    ["Indemnity applies to life insurance.", "<b>False.</b> Life cannot be valued in money."],
    ["Insurable interest in life insurance must exist at the time of the contract.", "<b>True.</b>"],
    ["A current account pays high interest.", "<b>False.</b> Usually no interest."],
    ["A bonded warehouse keeps goods on which duty has been paid.", "<b>False.</b> Duty not yet paid."],
    ["Contribution applies when one property is insured with two insurers.", "<b>True.</b>"],
    ["Subrogation gives the insured the salvage after a claim.", "<b>False.</b> The insurer gets it."],
    ["UPI allows instant transfers through mobile phones.", "<b>True.</b>"],
    ["Mitigation means the insured can let the loss grow.", "<b>False.</b> He must take steps to reduce it."]
  ],
  extra: [
    { h: "Marine insurance: three kinds", html: T(["Kind", "Covers"], [
        ["Hull", "The ship itself"],
        ["Cargo", "Goods carried"],
        ["Freight", "Freight charges lost if goods are not delivered"]
      ]) }
  ],
  bad: "Meera hid facts so the principle is indemnity.",
  good: "<b>Utmost good faith</b>: the insured must disclose every <b>material fact</b> (like diabetes); hiding it makes the contract <b>voidable</b> at the insurer's option.",
  keywords: "premium · insured · insurer · utmost good faith · insurable interest · indemnity · subrogation · contribution · causa proxima · mitigation · life · fire · marine (hull, cargo, freight) · current account · savings · fixed deposit · overdraft · cash credit · NEFT · RTGS · UPI · warehousing · bonded · public · private · consolidation · break-bulk.",
  hots: [
    { t: "H1 · Two principles", m: 4, c: "Ajay's warehouse caught fire; he did nothing to stop it from spreading. The insurer refused part of the claim.",
      q: "Identify the principle and decide whether the insurer is right.",
      a: ["<b>Mitigation of loss</b>. <span class=\"mk\">(2)</span>", "Yes: the insured must act like a prudent person and try to reduce the loss; the insurer can refuse the part of the loss caused by his negligence. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Which warehouse?", m: 3, c: "A small farmer stores grain in a licensed warehouse open to anyone, paying a rent.",
      q: "Identify the type and one function served.",
      a: ["<b>Public warehouse</b>; function: <b>price stabilisation</b> / financing (warehouse receipt as security). <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Life vs fire", m: 4, c: "\"Fire insurance is a contract of indemnity, but life insurance is not.\"",
      q: "Explain.",
      a: ["In fire insurance, the loss can be measured in money and only the actual loss is paid. <span class=\"mk\">(2)</span>", "Life cannot be valued in money, so the insurer pays the <b>sum assured</b> on death or maturity: it is a contract of <b>assurance</b>. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain any six principles of insurance with an example each.", n: 9 },
    { t: "T2 · Bank services", m: 4, c: "Explain any four services provided by commercial banks.", n: 6 },
    { t: "T3 · MCQ", m: 1, c: "Which principle lets the insurer take over a damaged asset after paying? (a) Contribution (b) Subrogation (c) Indemnity (d) Causa proxima" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Warehousing helps stabilise prices. R: Goods are stored in surplus seasons and released in scarcity. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Marine", m: 3, c: "Explain hull, cargo and freight insurance.", n: 4 }
  ],
  key: [
    "<b>T1</b> Utmost good faith; insurable interest; indemnity; subrogation; contribution; causa proxima; mitigation. Any six with examples.",
    "<b>T2</b> Accepting deposits; lending (overdraft, cash credit, loans, discounting bills); bank draft; bank guarantee; e-banking; lockers.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> Hull: the ship; cargo: goods; freight: freight charges if goods are lost."
  ]
}
});
