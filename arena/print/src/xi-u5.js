/* Printable packs · Class XI BST · Unit 5 Emerging Modes of Business. Original cases. */
module.exports = ({ T }) => ({
num: "5", unit: "Unit", cls: "XI", title: "Emerging Modes of Business",
passMeta: "Free printable CBSE Class XI Business Studies Emerging Modes of Business pack for weak students: e-business vs traditional business, B2B, B2C, C2C, online transactions, security, outsourcing, with solved and practice cases.",
topMeta: "Free printable CBSE Class XI Business Studies Emerging Modes of Business pack for full marks: scope of e-business, online payment and security risks, BPO and KPO, need for outsourcing, traps and HOTS cases with answer key.",
passCard: "For students who find BST hard: about 4 pages. E-business vs traditional business, the B2B / B2C / C2C clue table, online payment, risks and outsourcing, solved cases (incl. a 6-mark case), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: scope of e-business, online payment and security risks, BPO and KPO, the need for outsourcing, a trap sheet, HOTS cases and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  pages: 4,
  lead: "Questions here are about the <b>scope of e-business</b> (B2B, B2C…), <b>e-business vs traditional</b>, <b>online risks</b> and <b>outsourcing</b>. Learn the clue table.",
  topics: [
    { h: "Scope of e-business", html: T(["If the case says…", "Type"], [
        ["\"car maker orders parts online from suppliers\"", "B2B"],
        ["\"a person buys shoes on a shopping app\"", "B2C"],
        ["\"a student sells an old cycle on a resale site\"", "C2C"],
        ["\"company runs an intranet for staff\"", "Intra-B (within business)"],
        ["\"bank's app lets customers complain\"", "C2B"]
      ]) },
    { h: "E-business vs traditional business", html: T(["Basis", "Traditional", "E-business"], [
        ["Formation", "Difficult", "Simple"],
        ["Investment", "High", "Low"],
        ["Location", "Near customers / raw materials", "Anywhere"],
        ["Operating cost", "High", "Low"],
        ["Contact with customers", "Through intermediaries", "Direct"],
        ["Time", "Business hours", "24 × 7"],
        ["Human touch", "More", "Less"]
      ]) },
    { h: "Online transactions and security", html: T(["Stage / risk", "Key point"], [
        ["Registration", "Account with name, address, payment details"],
        ["Ordering", "Shopping cart"],
        ["Payment", "Cash on delivery, cheque, net banking, cards, UPI, digital wallets"],
        ["Transaction risks", "Wrong delivery, non-payment, identity issues"],
        ["Data storage risks", "Hacking, virus, data theft"],
        ["Threat to privacy", "Personal data misused"]
      ]) },
    { h: "Outsourcing", html: T(["Term", "Meaning"], [
        ["Outsourcing", "Contracting out non-core activities to outside specialists"],
        ["BPO", "Business process outsourcing: call centres, payroll, data entry"],
        ["KPO", "Knowledge process outsourcing: research, analytics, legal work"],
        ["Need", "Focus on core work, specialist skills, lower costs, faster growth"]
      ]) }
  ],
  facts: [
    "<b>E-commerce</b> is buying and selling online; <b>e-business</b> is wider (all business functions online).",
    "<b>Digital signatures</b> and <b>encryption</b> make online transactions safer.",
    "<b>Cash on delivery</b> reduces the risk for the buyer.",
    "Outsourcing is usually of <b>non-core</b> activities.",
    "Lack of <b>personal touch</b> is a limitation of e-business."
  ],
  solved: [
    { t: "Solved 1 · Scope", m: 3, c: "A cement firm buys coal online from a supplier, sells cement to builders on its site, and runs an internal portal for staff leave.",
      q: "Identify the three types of e-business.",
      a: ["Buying coal: <b>B2B</b>. Selling cement to builders: <b>B2B</b> (builders are businesses). Staff portal: <b>intra-B</b>. <span class=\"mk\">(1 × 3)</span>"] },
    { t: "Solved 2 · Benefits", m: 3, c: "Neha started selling handmade jewellery online with ₹20,000 and gets orders at midnight from other states.",
      q: "State three benefits of e-business shown.",
      a: ["<b>Ease of formation</b> and <b>low investment</b>; <b>global reach</b>; <b>24 × 7</b> availability. <span class=\"mk\">(1 × 3)</span>"] },
    { t: "Solved 3 · Outsourcing", m: 3, c: "A bank hands over its customer helpline to a specialist firm in another city.",
      q: "Name the practice and give two reasons.",
      a: ["<b>Outsourcing</b> (BPO). <span class=\"mk\">(1)</span>", "Bank can <b>focus on core banking</b>; specialist firm gives <b>better service at lower cost</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 4 · Risks (6 marks)", m: 6, c: "A customer's card details were stolen from a shopping site; another got a fake product; a third found his phone number sold to marketers.",
      q: "Identify the three risks and suggest one safeguard for each.",
      a: ["Card theft: <b>data storage risk</b> (hacking) → <b>encryption</b>, secure servers. <span class=\"mk\">(2)</span>",
        "Fake product: <b>transaction risk</b> → <b>cash on delivery</b>, verified sellers, return policy. <span class=\"mk\">(2)</span>",
        "Phone number sold: <b>threat to privacy</b> → privacy policy, data protection law, consent. <span class=\"mk\">(2)</span>"] }
  ],
  mcq: [
    "A consumer selling an old phone to another consumer online is: (a) B2B (b) B2C (c) C2C (d) intra-B",
    "Which is NOT a benefit of e-business? (a) Low cost (b) 24 × 7 (c) Personal touch (d) Global reach",
    "Research and analytics outsourced to experts is: (a) BPO (b) KPO (c) LPO (d) none",
    "Which reduces payment risk for buyers? (a) Cash on delivery (b) Advance payment (c) Sharing OTP (d) Public Wi-Fi"
  ],
  practice: [
    { t: "P1 · Scope", m: 3, c: "Give one example each of B2B, B2C and C2C.", n: 3 },
    { t: "P2 · Limitations", m: 3, c: "State three limitations of e-business.", n: 4 },
    { t: "P3 · Payment", m: 3, c: "Explain three modes of payment in online shopping.", n: 4 },
    { t: "P4 · KPO", m: 3, c: "Distinguish between BPO and KPO.", n: 3 },
    { t: "P5 · Comparison (6 marks)", m: 6, c: "Distinguish between e-business and traditional business on any six bases.", n: 9 }
  ],
  key: [
    "<b>P1</b> B2B: a firm buying raw material online. B2C: an app selling clothes to people. C2C: a resale site.",
    "<b>P2</b> Low personal touch; delivery delays; security and privacy risks; need for tech skills; people's resistance.",
    "<b>P3</b> Cash on delivery; cheque; net banking; credit/debit cards; UPI; digital wallets. Any three.",
    "<b>P4</b> BPO: routine processes (call centres, payroll). KPO: knowledge-based work (research, analytics).",
    "<b>P5</b> As in the comparison table: formation, investment, location, cost, contact, time, human touch.",
    "<b>MCQs</b> 1 (c) · 2 (c) · 3 (b) · 4 (a)"
  ]
},
top: {
  weights: [
    ["Scope of e-business (cases)", "★★★", "Calling a sale to a business B2C"],
    ["E-business vs traditional business", "★★★", "Listing only 'online vs offline'"],
    ["Online transactions, payment and security", "★★★", "Confusing data storage risk with privacy"],
    ["Outsourcing: meaning and need", "★★", "Saying core activities are outsourced"],
    ["Benefits and limitations of e-business", "★★", "Calling personal touch a benefit"]
  ],
  weightNote: "Class XI has no board exam; this follows the CBSE Class XI syllabus, school exam papers modelled on CBSE sample patterns, and NCERT exercises.",
  defs: [
    "<b>E-business:</b> conduct of industry, trade and commerce using computer networks (internet, intranet, extranet).",
    "<b>E-commerce:</b> buying and selling of goods and services over the internet; a part of e-business.",
    "<b>Outsourcing:</b> contracting out of non-core, recurring business activities to outside specialist agencies.",
    "<b>BPO:</b> outsourcing of business processes such as customer support and accounting.",
    "<b>KPO:</b> outsourcing of knowledge-intensive work such as research, design and analytics."
  ],
  traps: [
    ["E-business and e-commerce mean the same.", "<b>False.</b> E-commerce is a part of e-business."],
    ["Selling to another firm online is B2C.", "<b>False.</b> B2B."],
    ["E-business needs very large investment.", "<b>False.</b> It needs low investment."],
    ["Firms outsource their core activities.", "<b>False.</b> Usually non-core ones."],
    ["Encryption protects data in online transactions.", "<b>True.</b>"],
    ["Cash on delivery reduces buyer risk.", "<b>True.</b>"],
    ["E-business gives a strong personal touch.", "<b>False.</b> That is a limitation."],
    ["Hacking is a data storage risk.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Need for outsourcing", html: T(["Reason", "How it helps"], [
        ["Focus on core areas", "Firm concentrates on what it does best"],
        ["Quest for excellence", "Specialists do non-core work better"],
        ["Cost reduction", "Lower costs through specialists' scale"],
        ["Growth through relationships", "Firms grow by partnering"],
        ["Economic development", "Creates jobs and exports in host countries"]
      ]) }
  ],
  bad: "Outsourcing means giving all work to others.",
  good: "<b>Outsourcing</b> is contracting out <b>non-core, recurring</b> activities to <b>specialist</b> outside agencies so the firm can <b>focus on its core</b> and cut costs.",
  keywords: "e-business · e-commerce · B2B · B2C · C2C · intra-B · C2B · registration · shopping cart · cash on delivery · net banking · UPI · digital wallet · encryption · digital signature · transaction risk · data storage risk · privacy · outsourcing · BPO · KPO · core and non-core.",
  hots: [
    { t: "H1 · Mixed scope", m: 4, c: "A bakery takes cake orders on its app, buys flour from a supplier's portal, lets customers rate it online, and shares rosters on its intranet.",
      q: "Identify the four types.",
      a: ["App orders: <b>B2C</b>; buying flour: <b>B2B</b>; ratings: <b>C2B</b>; rosters: <b>intra-B</b>. <span class=\"mk\">(1 × 4)</span>"] },
    { t: "H2 · Core or not?", m: 3, c: "A pharma firm considers outsourcing (i) cleaning (ii) drug research (iii) payroll.",
      q: "Advise which to outsource and why.",
      a: ["Outsource <b>cleaning</b> and <b>payroll</b> (non-core, routine). Keep <b>drug research</b> in-house as it is core (or outsource only parts under strict control as KPO). <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Trust", m: 4, c: "Many older people refuse to shop online.",
      q: "Give two reasons and two ways firms can win their trust.",
      a: ["Reasons: fear of <b>fraud and data theft</b>; <b>no personal touch</b> / cannot check goods. <span class=\"mk\">(2)</span>", "Ways: <b>cash on delivery</b> and easy returns; <b>secure payment</b> and clear privacy policy; helplines. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain the steps of an online transaction and the security risks involved.", n: 9 },
    { t: "T2 · Need for outsourcing", m: 4, c: "Explain any four reasons for outsourcing.", n: 6 },
    { t: "T3 · MCQ", m: 1, c: "An intranet used only by a firm's staff is: (a) B2B (b) intra-B (c) C2C (d) B2C" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: E-business can be started with low investment. R: It does not need a shop in a prime location. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Benefits", m: 3, c: "State three benefits of e-business.", n: 4 }
  ],
  key: [
    "<b>T1</b> Steps: registration, placing order, payment (modes). Risks: transaction, data storage, privacy; safeguards: encryption, digital signatures, COD.",
    "<b>T2</b> Focus on core; quest for excellence; cost reduction; growth through relationships; economic development.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> Ease of formation; low investment; convenience (24 × 7); speed; global reach; paperless."
  ]
}
});
