/* Printable packs · Class XII Legal Studies · Unit 4B Forms of Legal Entities. Original questions. */
module.exports = ({ T, PR }) => ({
num: "4B", unit: "Unit", subject: "Legal Studies", title: "Forms of Legal Entities",
...PR.theory,
passMeta: "Free printable CBSE Class XII Legal Studies Forms of Legal Entities pack for weak students: sole proprietorship, partnership, LLP, companies, OPC, cooperative, corporate veil, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Legal Studies Forms of Legal Entities pack for full marks: Salomon v Salomon, lifting the corporate veil, partnership vs LLP vs company, private vs public company, traps and HOTS questions with answer key.",
passCard: "For students who find Legal Studies hard: about 4 pages. Every form of legal entity with its Act and liability as clue tables, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: separate legal entity, lifting the corporate veil, partnership vs LLP vs company, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.theoryPass,
  pages: 4,
  lead: "Questions ask you to <b>identify the entity</b>, its <b>Act</b> and the <b>liability</b> of its members, or to explain the <b>corporate veil</b>. Learn the master table.",
  topics: [
    { h: "Entities at a glance", html: T(["Entity", "Law", "Members", "Liability"], [
        ["Sole proprietorship", "No special Act", "1", "Unlimited"],
        ["Partnership", "Indian Partnership Act 1932", "2 to 50 (Companies Rules)", "Unlimited, joint and several"],
        ["LLP", "LLP Act 2008", "Min 2 partners", "Limited to contribution"],
        ["One Person Company", "Companies Act 2013", "1", "Limited"],
        ["Private company", "Companies Act 2013", "2 to 200", "Limited"],
        ["Public company", "Companies Act 2013", "Min 7, no max", "Limited"],
        ["Cooperative society", "Cooperative Societies Acts", "Min 10 (usual)", "Usually limited"]
      ]) },
    { h: "Separate legal entity", html: T(["Point", "Detail"], [
        ["Rule", "A company is a person in law, separate from its members"],
        ["Case", "<b>Salomon v Salomon & Co (1897)</b>"],
        ["Results", "Owns property, sues and is sued, perpetual succession, common seal (optional now)"]
      ]) },
    { h: "Lifting the corporate veil", html: T(["When courts look behind the company", "Example"], [
        ["Fraud or improper conduct", "Company formed to evade a contract (Gilford Motor v Horne)"],
        ["Tax evasion", "Sham company to avoid tax"],
        ["Enemy character", "Daimler v Continental Tyre (wartime)"],
        ["Statutory provisions", "Misstatement in prospectus, fraudulent trading"]
      ]) },
    { h: "Partnership vs company", html: T(["Basis", "Partnership", "Company"], [
        ["Legal status", "No separate entity", "Separate legal entity"],
        ["Liability", "Unlimited", "Limited"],
        ["Transfer of interest", "Needs consent of all", "Shares freely transferable (public)"],
        ["Continuity", "Affected by death/insolvency", "Perpetual succession"],
        ["Registration", "Optional", "Compulsory"]
      ]) }
  ],
  facts: [
    "A <b>Hindu Undivided Family</b> business is run by the <b>Karta</b>; only the Karta has unlimited liability.",
    "An <b>unregistered partnership</b> cannot sue third parties to enforce contracts (s.69).",
    "<b>Trusts</b> (Indian Trusts Act 1882) and <b>societies</b> (Societies Registration Act 1860) are non-profit entities.",
    "A <b>Section 8 company</b> promotes charity, education, art and does not pay dividends.",
    "Every company must have a <b>Memorandum</b> and <b>Articles of Association</b>."
  ],
  solved: [
    { t: "Solved 1 · Identify", m: 3, c: "Three architects form a firm; each is liable only up to his agreed contribution, and the firm can own property in its own name.",
      q: "Identify the entity and its Act.",
      a: ["<b>Limited Liability Partnership (LLP)</b> <span class=\"mk\">(1½)</span>", "under the <b>LLP Act, 2008</b>: separate legal entity with limited liability. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 2 · Salomon", m: 3, c: "A shoe maker forms a company, holds almost all its shares and lends it money secured by debentures. The company fails; creditors say he and the company are the same.",
      q: "Who is right? Give the case.",
      a: ["The <b>company is separate</b> from him; as a secured debenture holder he is paid first. <span class=\"mk\">(2)</span>", "<b>Salomon v Salomon & Co</b> (1897). <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Lifting veil", m: 3, c: "A former employee bound not to compete forms a company owned by his wife to compete with his old employer.",
      q: "Can the court ignore the company? Give the case.",
      a: ["<b>Yes.</b> The company is a <b>sham</b> to evade a legal obligation; the court lifts the veil. <span class=\"mk\">(2)</span>", "<b>Gilford Motor Co v Horne</b> (1933). <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Choice (6 marks)", m: 6, c: "Ananya wants to start a software firm alone, limit her liability and later bring in investors.",
      q: "Suggest a suitable form, explain three features, and the form she can convert to later.",
      a: ["<b>One Person Company (OPC)</b>. <span class=\"mk\">(1)</span>",
        "Features: <b>single member</b> with a <b>nominee</b>; <b>limited liability</b>; <b>separate legal entity</b> with perpetual succession; fewer compliance burdens. <span class=\"mk\">(3)</span>",
        "Later she can convert to a <b>private company</b> (2+ members) to bring in investors. <span class=\"mk\">(2)</span>"] }
  ],
  mcq: [
    "Salomon v Salomon established: (a) partnership law (b) separate legal entity (c) negligence (d) LLP",
    "The maximum members of a private company is: (a) 50 (b) 100 (c) 200 (d) no limit",
    "Liability of partners in an ordinary partnership is: (a) limited (b) unlimited (c) nil (d) limited to shares",
    "LLPs are governed by the: (a) Partnership Act 1932 (b) LLP Act 2008 (c) Companies Act 1956 (d) Societies Act 1860"
  ],
  practice: [
    { t: "P1 · Sole proprietorship", m: 3, c: "State three features of a sole proprietorship.", n: 3 },
    { t: "P2 · Perpetual succession", m: 3, c: "Explain perpetual succession with an example.", n: 3 },
    { t: "P3 · HUF", m: 3, c: "State three features of a Hindu Undivided Family business.", n: 3 },
    { t: "P4 · Private vs public", m: 3, c: "State three differences between a private and a public company.", n: 4 },
    { t: "P5 · Partnership vs LLP vs company (6 marks)", m: 6, c: "Compare partnership, LLP and company on six bases.", n: 8 }
  ],
  key: [
    "<b>P1</b> Single owner; unlimited liability; no separate entity; full control; easy to form and close.",
    "<b>P2</b> The company continues despite death or exit of members; e.g. a company survives its founders.",
    "<b>P3</b> Governed by Hindu law; membership by birth; Karta manages; Karta's liability unlimited, coparceners' limited to share.",
    "<b>P4</b> Members (200 max vs 7 min); transfer of shares restricted vs free; can't vs can invite public to subscribe.",
    "<b>P5</b> Law; legal status; liability; members; registration; continuity; transfer of interest.",
    "<b>MCQs</b> 1 (b) · 2 (c) · 3 (b) · 4 (b)"
  ]
},
top: {
  weightNote: "Based on the CBSE Legal Studies sample papers (2023-24 to 2026-27), recent board papers and the syllabus. General laws (environment, entities, criminal) carry about 10 marks.",
  weights: [
    ["Identify the entity, its Act and liability", "★★★", "Wrong Act or year"],
    ["Separate legal entity (Salomon)", "★★★", "No case name"],
    ["Lifting the corporate veil", "★★★", "No example"],
    ["Partnership vs LLP vs company", "★★", "One-word points"],
    ["HUF, cooperative, trust, society", "★★", "Mixing trust and society"]
  ],
  defs: [
    "<b>Company:</b> an artificial person created by law with a separate legal entity, perpetual succession and limited liability.",
    "<b>Partnership (s.4, 1932 Act):</b> the relation between persons who agree to share profits of a business carried on by all or any of them acting for all.",
    "<b>LLP:</b> a body corporate formed under the LLP Act 2008, with limited liability of partners and flexibility of a partnership.",
    "<b>Corporate veil:</b> the legal separation between a company and its members.",
    "<b>One Person Company:</b> a company with only one member (Companies Act 2013)."
  ],
  traps: [
    ["A partnership firm is a separate legal entity.", "<b>False.</b> Not separate from its partners."],
    ["An LLP is a separate legal entity.", "<b>True.</b>"],
    ["A public company needs at least seven members.", "<b>True.</b>"],
    ["The corporate veil can never be lifted.", "<b>False.</b> In fraud, evasion, etc."],
    ["In an HUF all members have unlimited liability.", "<b>False.</b> Only the Karta."],
    ["Registration of a partnership is compulsory.", "<b>False.</b> Optional, but an unregistered firm can't sue third parties."],
    ["An OPC must name a nominee.", "<b>True.</b>"],
    ["A Section 8 company distributes dividends.", "<b>False.</b>"]
  ],
  extra: [
    { h: "Trust vs society", html: T(["Basis", "Trust", "Society"], [
        ["Law", "Indian Trusts Act 1882 (private)", "Societies Registration Act 1860"],
        ["Members", "Settlor, trustees, beneficiaries", "Min 7 members"],
        ["Management", "Trustees", "Governing body"],
        ["Purpose", "For beneficiaries", "Literary, scientific, charitable"]
      ]) }
  ],
  bad: "The company and the owner are the same so he must pay.",
  good: "A company is a <b>separate legal entity</b> (<b>Salomon v Salomon</b>), so members are not personally liable for its debts beyond their unpaid share capital; courts lift the veil only for <b>fraud or evasion</b>.",
  keywords: "sole proprietorship · partnership · Indian Partnership Act 1932 · unregistered firm s.69 · LLP Act 2008 · Companies Act 2013 · OPC · private company · public company · Section 8 company · separate legal entity · Salomon v Salomon · perpetual succession · limited liability · lifting the veil · Gilford Motor v Horne · HUF · Karta · cooperative · trust · society.",
  hots: [
    { t: "H1 · Four entities", m: 4, c: "(i) 250 members, shares freely traded on the stock exchange. (ii) A family business run by the eldest male as manager. (iii) 15 farmers jointly sell milk for mutual benefit. (iv) Two partners, liability limited to their contributions.",
      q: "Identify each.",
      a: ["(i) <b>Public company</b> (ii) <b>HUF</b> (Karta) (iii) <b>Cooperative society</b> (iv) <b>LLP</b>. <span class=\"mk\">(1 × 4)</span>"] },
    { t: "H2 · Unregistered firm", m: 3, c: "An unregistered firm sues a customer for ₹2 lakh unpaid bills.",
      q: "Can it sue? Explain.",
      a: ["<b>No.</b> Under <b>s.69</b> of the Partnership Act, an unregistered firm cannot sue a third party to enforce a contract. It should register first. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Enemy character", m: 4, c: "During a war, a company registered in India is controlled entirely by citizens of the enemy country.",
      q: "Can the court treat it as an enemy company? Explain.",
      a: ["<b>Yes</b>, the court can <b>lift the veil</b> to find who controls it. <span class=\"mk\">(2)</span>", "<b>Daimler Co v Continental Tyre</b> (1916): a company may acquire enemy character from its controllers. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain the features of a company and the case of Salomon v Salomon.", n: 9 },
    { t: "T2 · Lifting the veil", m: 4, c: "Explain four situations when the corporate veil is lifted.", n: 5 },
    { t: "T3 · MCQ", m: 1, c: "Only one member is allowed in a/an: (a) LLP (b) private company (c) OPC (d) partnership" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: A company continues after the death of all its directors. R: A company has perpetual succession. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · LLP", m: 3, c: "State three features of an LLP.", n: 4 }
  ],
  key: [
    "<b>T1</b> Artificial person; separate entity; perpetual succession; limited liability; transferability; property; sue and be sued; Salomon facts and ruling.",
    "<b>T2</b> Fraud; tax evasion; enemy character; avoiding legal obligations; statutory cases.",
    "<b>T3</b> (c).",
    "<b>T4</b> (a).",
    "<b>T5</b> Body corporate; limited liability; min two partners, two designated partners; flexible internal agreement; perpetual succession."
  ]
}
});
