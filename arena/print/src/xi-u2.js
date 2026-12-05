/* Printable packs · Class XI BST · Unit 2 Forms of Business Organisation. Original cases. */
module.exports = ({ T }) => ({
num: "2", unit: "Unit", cls: "XI", title: "Forms of Business Organisation",
passMeta: "Free printable CBSE Class XI Business Studies Forms of Business Organisation pack for weak students: sole proprietorship, partnership, Joint Hindu Family business, cooperative and company compared, with solved and practice cases.",
topMeta: "Free printable CBSE Class XI Business Studies Forms of Business Organisation pack for full marks: comparison tables, types of partners and companies, choice of form, traps and HOTS cases with answer key.",
passCard: "For students who find BST hard: about 4 pages. Sole proprietorship, partnership, JHF business, cooperatives and companies as clue tables, solved cases (incl. a 6-mark case), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: comparison tables, types of partners and companies, choosing a form, a trap sheet, HOTS cases and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  pages: 4,
  lead: "Almost every question here asks you to <b>identify the form</b> from clues or <b>compare forms</b>. Learn the comparison table and the clue words.",
  topics: [
    { h: "Identify the form", html: T(["If the case says…", "Form"], [
        ["\"one owner, takes all profit, unlimited liability\"", "Sole proprietorship"],
        ["\"agreement to share profits; 2 to 50 members\"", "Partnership"],
        ["\"business run by the karta; membership by birth\"", "Joint Hindu Family business"],
        ["\"voluntary association for mutual help; one member, one vote\"", "Cooperative society"],
        ["\"separate legal entity; perpetual succession; limited liability\"", "Joint stock company"]
      ]) },
    { h: "Comparison of forms", html: T(["Basis", "Sole prop.", "Partnership", "Company"], [
        ["Liability", "Unlimited", "Unlimited (joint)", "Limited"],
        ["Legal entity", "No", "No", "Yes, separate"],
        ["Continuity", "Ends with owner", "Ends on death/retirement (unless agreed)", "Perpetual"],
        ["Members", "1", "2 to 50", "Private 2–200; public 7+; OPC 1"],
        ["Formation", "Easy", "Easy (deed)", "Complex (registration)"]
      ]) },
    { h: "Types of partners", html: T(["Partner", "Capital", "Management", "Liability"], [
        ["Active", "Yes", "Yes", "Unlimited"],
        ["Sleeping / dormant", "Yes", "No", "Unlimited"],
        ["Secret", "Yes", "Yes", "Unlimited (not known to public)"],
        ["Nominal", "No", "No", "Unlimited (lends name)"],
        ["Partner by estoppel", "No", "No", "Unlimited (by his own conduct)"]
      ]) },
    { h: "Cooperatives and companies", html: T(["Type", "Key idea"], [
        ["Consumer cooperative", "Cut middlemen; goods at fair prices"],
        ["Producer cooperative", "Small producers buy inputs together"],
        ["Marketing cooperative", "Sell members' output together (e.g. Amul)"],
        ["Credit cooperative", "Loans to members at low interest"],
        ["Private company", "Restricts share transfer; 2–200 members; no public invitation"],
        ["Public company", "Shares freely transferable; min 7 members; invites the public"]
      ]) }
  ],
  facts: [
    "A <b>sole proprietor</b> enjoys all profits and bears all risk.",
    "Partnership is governed by the <b>Indian Partnership Act, 1932</b>.",
    "In a JHF business, the eldest member (<b>karta</b>) has <b>unlimited</b> liability; others' is limited to their share.",
    "Cooperatives follow <b>one member, one vote</b>.",
    "A company has a <b>common seal</b>/<b>digital signature</b> and <b>perpetual succession</b>."
  ],
  solved: [
    { t: "Solved 1 · Identify the form", m: 3, c: "Twelve weavers of a village formed a society, each with one vote, to buy yarn together at lower prices.",
      q: "Identify the form and its type. Give one feature.",
      a: ["<b>Cooperative society</b>; type: <b>producers' cooperative</b>. <span class=\"mk\">(2)</span>", "Feature: <b>one member, one vote</b> (democratic control) / voluntary membership. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Type of partner", m: 3, c: "Mohit invested ₹5 lakh in a firm but takes no part in running it. Rina lends only her name for goodwill.",
      q: "Identify the type of each partner and their liability.",
      a: ["Mohit: <b>sleeping (dormant) partner</b>. Rina: <b>nominal partner</b>. <span class=\"mk\">(2)</span>", "Both have <b>unlimited liability</b> to outsiders. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Company", m: 3, c: "The founder of a company died, but the company continued as before.",
      q: "Which feature is shown? State two more features of a company.",
      a: ["<b>Perpetual succession</b>. <span class=\"mk\">(1)</span>", "<b>Separate legal entity</b>; <b>limited liability</b> (also: transfer of shares, common seal). <span class=\"mk\">(2)</span>"] },
    { t: "Solved 4 · Choice of form (6 marks)", m: 6, c: "Three friends want to start a small café with modest capital, keep control and decide quickly. Later they plan a chain of 200 outlets needing large funds.",
      q: "Suggest a form for each stage and justify with three factors.",
      a: ["Start: <b>partnership</b> (easy formation, more capital than sole owner, shared decisions). <span class=\"mk\">(3)</span>",
        "Expansion: <b>joint stock company</b> (large capital from shares, limited liability, perpetual succession). Factors: capital needed, liability, continuity. <span class=\"mk\">(3)</span>"] }
  ],
  mcq: [
    "Maximum number of members in a private company: (a) 50 (b) 100 (c) 200 (d) unlimited",
    "In a JHF business, unlimited liability is borne by: (a) all members (b) the karta (c) minors (d) no one",
    "A partner who only lends his name is: (a) sleeping (b) secret (c) nominal (d) active",
    "\"One member, one vote\" is a feature of: (a) company (b) partnership (c) cooperative (d) sole proprietorship"
  ],
  practice: [
    { t: "P1 · Sole proprietorship", m: 3, c: "State three merits of a sole proprietorship.", n: 4 },
    { t: "P2 · Partner by estoppel", m: 3, c: "Aman told a supplier he was a partner in a firm, though he was not. The supplier gave credit. Who is Aman? What is his liability?", n: 3 },
    { t: "P3 · Cooperative", m: 3, c: "Explain consumer and credit cooperatives.", n: 4 },
    { t: "P4 · Private vs public", m: 3, c: "State three differences between a private and a public company.", n: 4 },
    { t: "P5 · Comparison (6 marks)", m: 6, c: "Compare sole proprietorship, partnership and company on liability, continuity, legal status, capital, formation and management.", n: 9 }
  ],
  key: [
    "<b>P1</b> Quick decisions; secrecy; direct reward; easy formation and closure; personal touch.",
    "<b>P2</b> <b>Partner by estoppel</b>; liable to the supplier who gave credit on that basis.",
    "<b>P3</b> Consumer: buys in bulk and sells to members at fair prices, cutting middlemen. Credit: collects savings, gives loans to members at low interest.",
    "<b>P4</b> Members (2–200 vs 7+); transfer of shares (restricted vs free); invitation to public (not allowed vs allowed); minimum directors (2 vs 3).",
    "<b>P5</b> As in the comparison table: unlimited/unlimited/limited; ends/ends/perpetual; no/no/separate entity; limited/more/large; easy/easy/complex; owner/partners/board.",
    "<b>MCQs</b> 1 (c) · 2 (b) · 3 (c) · 4 (c)"
  ]
},
top: {
  weights: [
    ["Comparison of forms", "★★★", "Giving partnership a separate legal entity"],
    ["Types of partners (cases)", "★★★", "Confusing nominal with sleeping partner"],
    ["Company features; private vs public", "★★★", "Wrong member limits"],
    ["Cooperatives: features and types", "★★", "Calling Amul a consumer cooperative"],
    ["JHF business; choice of form", "★★", "Saying all coparceners have unlimited liability"]
  ],
  weightNote: "Class XI has no board exam; this follows the CBSE Class XI syllabus, school exam papers modelled on CBSE sample patterns, and NCERT exercises.",
  defs: [
    "<b>Sole proprietorship:</b> a business owned, managed and controlled by one person who gets all profit and bears all risk.",
    "<b>Partnership (Sec 4, 1932):</b> the relation between persons who have agreed to share profits of a business carried on by all or any of them acting for all.",
    "<b>Cooperative society:</b> a voluntary association of persons who join together to protect their common economic interest.",
    "<b>Company:</b> an artificial person created by law, with a separate legal entity, perpetual succession and limited liability.",
    "<b>Partner by estoppel:</b> a person who, by words or conduct, lets others believe he is a partner and becomes liable to them."
  ],
  traps: [
    ["A partnership firm is a separate legal entity.", "<b>False.</b> Only a company is."],
    ["A sleeping partner has limited liability.", "<b>False.</b> Unlimited."],
    ["A private company can invite the public to buy its shares.", "<b>False.</b>"],
    ["A One Person Company has just one member.", "<b>True.</b>"],
    ["In a JHF business, all members have unlimited liability.", "<b>False.</b> Only the karta."],
    ["Amul is a marketing cooperative.", "<b>True.</b>"],
    ["A company ends when its founder dies.", "<b>False.</b> Perpetual succession."],
    ["Registration of a partnership is compulsory.", "<b>False.</b> Optional, but advisable."]
  ],
  extra: [
    { h: "Choosing a form: factors", html: T(["Factor", "Points to"], [
        ["Small capital, quick decisions, secrecy", "Sole proprietorship"],
        ["Moderate capital, shared skills", "Partnership"],
        ["Large capital, limited liability, continuity", "Company"],
        ["Mutual help, service motive", "Cooperative"]
      ]) }
  ],
  bad: "Rina is a sleeping partner because she does not work in the firm.",
  good: "Rina is a <b>nominal partner</b>: she <b>neither contributes capital nor takes part in management</b>; she only lends her name, yet she has <b>unlimited liability</b> to outsiders. A sleeping partner contributes capital.",
  keywords: "sole proprietorship · unlimited liability · partnership deed · Indian Partnership Act 1932 · active, sleeping, secret, nominal partner · partner by estoppel · karta · coparceners · cooperative · one member one vote · service motive · company · separate legal entity · perpetual succession · limited liability · private company · public company · One Person Company.",
  hots: [
    { t: "H1 · Which partner?", m: 4, c: "Karan works in the firm daily but asked that his name not be disclosed to suppliers. Neha says publicly she is a partner though she is not, and a bank lends on that basis.",
      q: "Identify the partners and their liability.",
      a: ["Karan: <b>secret partner</b>, unlimited liability. <span class=\"mk\">(2)</span>", "Neha: <b>partner by estoppel</b>, liable to the bank that relied on her words. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · JHF", m: 3, c: "In a family textile business, the eldest member manages; a newborn grandson becomes a member at birth.",
      q: "Identify the form and two features.",
      a: ["<b>Joint Hindu Family business</b>. Membership by <b>birth</b>; management by the <b>karta</b>, who has unlimited liability (others limited). <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Private or public?", m: 4, c: "A firm with 150 members wants to raise ₹200 crore from the public.",
      q: "Can it do so as a private company? What should it do?",
      a: ["No. A private company <b>cannot invite the public</b> to buy its shares. <span class=\"mk\">(2)</span>", "It must convert into a <b>public company</b> (at least 7 members, 3 directors, free transfer) and issue a prospectus. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain the features of a cooperative society and any two of its types.", n: 9 },
    { t: "T2 · Partnership", m: 4, c: "Explain any four limitations of partnership.", n: 6 },
    { t: "T3 · MCQ", m: 1, c: "Which form has perpetual succession? (a) Sole proprietorship (b) Partnership (c) Company (d) JHF business" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Shareholders' liability is limited. R: A company is a separate legal entity. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Sole proprietorship", m: 3, c: "State three limitations of a sole proprietorship.", n: 4 }
  ],
  key: [
    "<b>T1</b> Features: voluntary membership; legal status (registration); limited liability; democratic control; service motive. Types: consumer, producer, marketing, farmer, credit, housing.",
    "<b>T2</b> Unlimited liability; limited resources; possibility of conflicts; lack of continuity; lack of public confidence.",
    "<b>T3</b> (c).",
    "<b>T4</b> (a).",
    "<b>T5</b> Limited resources; limited life; unlimited liability; limited managerial ability."
  ]
}
});
