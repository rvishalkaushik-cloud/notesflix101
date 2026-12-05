/* Revision Arena · Class XII Legal Studies · Unit 4B · Forms of Legal Entities. Facts follow the site's own notes; real case only as cited there. Businesses in cases are invented. */
NFArena.register({
  id: "legal12-entities", cls: "XII", subject: "Legal Studies", unit: "Unit 4B · Forms of Legal Entities", num: "4B",
  title: "Forms of Legal Entities",
  tagline: "Natural and legal persons, sole proprietorship and HUF, partnership, LLP, company (Salomon and lifting the corporate veil), and not-for-profit forms: trust, society, cooperative and Section 8 company.",
  notesLink: "../#legal12-entities",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Legal Studies hard: about 4 pages. Every form of legal entity with its Act and liability as clue tables, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.", url:"print/legal12-entities-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: separate legal entity, lifting the corporate veil, partnership vs LLP vs company, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/legal12-entities-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    person: { n: "Natural and legal persons", s: "basics" },
    sole: { n: "Sole proprietorship and HUF", s: "firm" },
    part: { n: "Partnership", s: "firm" },
    llp: { n: "Limited liability partnership", s: "llp" },
    company: { n: "Company and its kinds", s: "co" },
    veil: { n: "Separate entity and lifting the veil", s: "co" },
    nonprofit: { n: "Not-for-profit forms", s: "np" }
  },
  overview: {
    text: "Law recognises <b>natural persons</b> (human beings) and <b>legal (artificial) persons</b> such as companies and LLPs, which can own property, contract, sue and be sued in their own name. The form of a business decides <b>liability</b> (limited or unlimited), <b>life</b> (perpetual succession or not), <b>registration</b> and <b>number of members</b>. Sole traders and firms carry <b>unlimited liability</b>; LLPs and companies give <b>limited liability</b>.",
    points: [
      "Partnership: s.4, Indian Partnership Act, 1932; 2–50 partners; unlimited, joint and several liability.",
      "LLP: LLP Act, 2008; body corporate; liability limited to agreed contribution; min 2 partners, no maximum.",
      "Company: Companies Act, 2013; SLAP — Separate entity, Limited liability, Artificial person, Perpetual succession.",
      "Salomon v. A. Salomon & Co. Ltd. (House of Lords, 1897): a company is a person separate from its members."
    ],
    map: {
      center: "Legal entities",
      branches: [
        { t: "Unlimited", c: ["Sole trader", "HUF", "Partnership 1932"] },
        { t: "Limited", c: ["LLP 2008", "Company 2013"] },
        { t: "Company", c: ["OPC", "Private", "Public", "Section 8"] },
        { t: "Non-profit", c: ["Trust 1882", "Society 1860", "Cooperative"] }
      ]
    }
  },
  sections: [
    {
      id: "basics", title: "Persons and choices", sub: "Why the form matters", icon: "🧑‍⚖️", color: "#2F6BFF",
      quick: [
        "Law recognises two kinds of persons: <b>natural persons</b> (human beings) and <b>legal (artificial) persons</b> such as companies and LLPs. A legal person can <b>own property, sign contracts, sue and be sued in its own name</b>, separate from the humans behind it.",
        "A <b>legal entity</b> is something the law treats as having its own rights and duties.",
        "Every business form answers four questions: is liability <b>limited or unlimited</b>? Is there <b>perpetual succession</b> (does it continue if owners die or change)? Is <b>registration</b> compulsory? How many <b>members</b> can it have?",
        "<b>Unlimited liability</b> means the owner's personal property (house, savings) can be used to pay business debts. Choosing the right form protects the owner's home if the business fails."
      ],
      cards: [
        { t: "Form hook", tag: "hook", b: "<p><b>“Liability · Life · Registration · Members”</b> — the four questions every form answers.</p>" }
      ],
      exam: ["Distinguish between a natural person and a legal person.", "Why does the choice of business form matter?"]
    },
    {
      id: "firm", title: "Sole trader and partnership", sub: "Unlimited-liability forms", icon: "🤝", color: "#12B5A6",
      quick: [
        "<b>Sole proprietorship</b>: one owner; no separate law; <b>no separate entity</b>; <b>unlimited liability</b>; it ends with the owner. A <b>Hindu Undivided Family (HUF)</b> business is managed by the <b>Karta</b>.",
        "<b>Partnership (s.4, Indian Partnership Act, 1932)</b>: the relation between persons who have agreed to share the profits of a business carried on by <b>all or any of them acting for all</b>. Essentials: an <b>agreement</b>, a <b>business</b>, <b>sharing of profits</b> and <b>mutual agency</b> (the real test).",
        "Partners: <b>minimum 2, maximum 50</b> (Companies (Misc.) Rules, 2014, under s.464 of the Companies Act, 2013). The agreement is usually written as a <b>partnership deed</b>.",
        "<b>Registration is optional</b>, but an <b>unregistered firm cannot sue third parties</b> to enforce contracts (<b>s.69</b>). Partners' liability is <b>unlimited, joint and several</b>. A firm is <b>not a separate legal entity</b>."
      ],
      cards: [
        { t: "Partnership hook", tag: "hook", b: "<p><b>“A three-legged race — if one partner falls, all fall.”</b> Test = mutual agency.</p>" }
      ],
      exam: ["Define partnership and state its essentials.", "What is the effect of non-registration of a firm?"]
    },
    {
      id: "llp", title: "Limited liability partnership", sub: "LLP Act, 2008", icon: "🔒", color: "#7B4DFF",
      quick: [
        "An <b>LLP</b> is a <b>body corporate</b> formed under the <b>LLP Act, 2008</b> — a hybrid with a partnership's <b>flexibility</b> and a company's <b>limited liability</b>.",
        "It is a <b>legal entity separate from its partners</b>, with <b>perpetual succession</b>; it continues even if all partners change.",
        "Partners' liability is <b>limited to their agreed contribution</b>, and a partner is <b>not liable for another partner's wrongful acts</b>.",
        "<b>Minimum 2 partners, no maximum</b>; at least <b>2 designated partners</b>, one of them resident in India. <b>Registration with the Registrar is compulsory</b>; internal matters follow the <b>LLP agreement</b>."
      ],
      cards: [
        { t: "LLP hook", tag: "hook", b: "<p><b>“A partnership wearing a company's safety helmet.”</b></p>" }
      ],
      exam: ["Distinguish between a partnership firm and an LLP.", "State the features of an LLP."]
    },
    {
      id: "co", title: "Company", sub: "Companies Act, 2013", icon: "🏢", color: "#FF8A1F",
      quick: [
        "A <b>company</b> is an <b>artificial person</b> incorporated under the Companies Act. Features (<b>SLAP</b>): <b>Separate legal entity</b>, <b>Limited liability</b> (members liable only up to unpaid share capital), <b>Artificial person</b> (acts through directors), <b>Perpetual succession</b>; also a common seal (now optional) and transferable shares.",
        "Kinds: <b>One Person Company</b> (one member); <b>private</b> company (min 2, max 200 members, restricts transfer of shares); <b>public</b> company (min 7, freely transferable shares); <b>Section 8</b> company (charity, education, art; profits not distributed).",
        "<b>Salomon v. A. Salomon & Co. Ltd.</b> (House of Lords, 1897; followed in India): Aron Salomon, a boot-maker, turned his business into a company, holding almost all shares (family held one each to reach the then minimum of seven) and lending to it on secured debentures. On liquidation, unsecured creditors said the company was just Salomon. Held: the company is a <b>separate person</b>; Salomon, as a <b>secured creditor</b>, was entitled to be paid.",
        "<b>Lifting the corporate veil</b>: courts look behind the company at the real people in cases of <b>fraud</b>, <b>tax evasion</b> or where the company is a <b>sham or façade</b>."
      ],
      cards: [
        { t: "Company hook", tag: "hook", b: "<p><b>“A company gets a SLAP of rights.”</b> The veil is a mask — courts pull it off for fraud, evasion or a sham.</p>" }
      ],
      exam: ["Explain the principle in Salomon v. Salomon & Co.", "When can courts lift the corporate veil?"]
    },
    {
      id: "np", title: "Not-for-profit forms", sub: "Trust, society, cooperative", icon: "🏫", color: "#E0457B",
      quick: [
        "<b>Trust</b>: property held by <b>trustees</b> for the benefit of <b>beneficiaries</b>; private trusts fall under the <b>Indian Trusts Act, 1882</b>. Like a guardian holding money for a child.",
        "<b>Society</b>: at least <b>7 persons</b> register under the <b>Societies Registration Act, 1860</b> for literary, scientific or charitable purposes. It is an association of members — like a club.",
        "<b>Cooperative society</b>: <b>voluntary</b> and <b>democratic</b> (“<b>one member, one vote</b>”), formed for the <b>mutual economic benefit</b> of members — neighbours pooling resources.",
        "<b>Section 8 company</b> (Companies Act, 2013): promotes charity, education, art etc.; profits are applied only to its objects and <b>no dividend</b> is paid to members."
      ],
      cards: [
        { t: "Non-profit hook", tag: "hook", b: "<p><b>Trust = guardian · Society = club (7+) · Cooperative = one member, one vote · Section 8 = no dividend.</b></p>" }
      ],
      exam: ["Distinguish between a trust and a society.", "What is a Section 8 company?"]
    }
  ],
  flashcards: [
    { k: "Person", c: "person", q: "Two kinds of persons in law?", a: "Natural persons (humans) and legal/artificial persons (companies, LLPs)." },
    { k: "Person", c: "person", q: "What is perpetual succession?", a: "The entity continues even if owners die or change." },
    { k: "Sole", c: "sole", q: "Liability of a sole proprietor?", a: "Unlimited — personal property can pay business debts." },
    { k: "Sole", c: "sole", q: "Who manages an HUF business?", a: "The Karta." },
    { k: "Partnership", c: "part", q: "Which section defines partnership?", a: "s.4, Indian Partnership Act, 1932." },
    { k: "Partnership", c: "part", q: "The real test of partnership?", a: "Mutual agency — business carried on by all or any acting for all." },
    { k: "Partnership", c: "part", q: "Minimum and maximum partners?", a: "2 and 50." },
    { k: "Partnership", c: "part", q: "Effect of non-registration (s.69)?", a: "The firm cannot sue third parties to enforce contracts." },
    { k: "LLP", c: "llp", q: "LLP is governed by?", a: "LLP Act, 2008." },
    { k: "LLP", c: "llp", q: "Partners' liability in an LLP?", a: "Limited to their agreed contribution." },
    { k: "LLP", c: "llp", q: "How many designated partners?", a: "At least 2, one resident in India." },
    { k: "Company", c: "company", q: "Members in a private company?", a: "Minimum 2, maximum 200; share transfer restricted." },
    { k: "Company", c: "company", q: "Minimum members in a public company?", a: "7." },
    { k: "Company", c: "company", q: "What is an OPC?", a: "A company with only one member." },
    { k: "Veil", c: "veil", q: "Principle of Salomon (1897)?", a: "A company is a legal person separate from its members." },
    { k: "Veil", c: "veil", q: "Three grounds to lift the veil?", a: "Fraud, tax evasion, sham or façade." },
    { k: "Non-profit", c: "nonprofit", q: "Minimum persons to register a society?", a: "7, under the Societies Registration Act, 1860." },
    { k: "Non-profit", c: "nonprofit", q: "Voting rule in a cooperative?", a: "One member, one vote." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "The tailor's shop",
      text: "<p>Ramesh runs a small tailoring shop alone. The shop owes ₹3 lakh to suppliers and its assets are worth only ₹1 lakh.</p>",
      qs: [
        { q: "Identify the form and state whether Ramesh's house can be used to pay the debts.", m: 2, type: "Sole proprietorship", c: "sole", hint: "Unlimited.", points: [{ p: "Sole proprietorship", m: 1, k: ["sole"] }, { p: "Yes — unlimited liability, so personal property can be used", m: 1, k: ["unlimited", "yes", "personal"] }], structure: ["Form, liability."], model: "<p>It is a <b>sole proprietorship</b>. Liability is <b>unlimited</b>, so Ramesh's personal property, including his house, can be used to pay the remaining ₹2 lakh.</p>" },
        { q: "Is the shop a separate legal entity?", m: 1, type: "Entity", c: "sole", hint: "No separate law.", points: [{ p: "No", m: 1, k: ["no"] }], structure: ["One word."], model: "<p><b>No</b> — a sole proprietorship is not separate from its owner.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "The unregistered firm",
      text: "<p>Three friends run a café as partners under a written deed but never registered the firm. A customer owes the café ₹60,000 for catering and refuses to pay.</p>",
      qs: [
        { q: "Can the firm sue the customer? Give the section.", m: 2, type: "s.69", c: "part", hint: "Unregistered.", points: [{ p: "No — an unregistered firm cannot sue third parties to enforce contracts", m: 1, k: ["no", "cannot", "unregistered"] }, { p: "s.69, Indian Partnership Act, 1932", m: 1, k: ["69"] }], structure: ["Answer, section."], model: "<p><b>No.</b> Under <b>s.69 of the Indian Partnership Act, 1932</b>, an unregistered firm cannot sue a third party to enforce a contract. The partners should register the firm.</p>" },
        { q: "What is the partners' liability for the café's debts?", m: 1, type: "Liability", c: "part", hint: "Three words.", points: [{ p: "Unlimited, joint and several", m: 1, k: ["joint and several", "unlimited"] }], structure: ["One line."], model: "<p><b>Unlimited, joint and several.</b></p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Two architects",
      text: "<p>Asha and Vikram set up an LLP for their architecture practice, each agreeing to contribute ₹5 lakh. Vikram negligently approves a faulty design and the client claims ₹30 lakh.</p>",
      qs: [
        { q: "Is Asha personally liable for Vikram's wrongful act? Explain with features of an LLP.", m: 3, type: "LLP liability", c: "llp", hint: "Contribution.", points: [{ p: "LLP is a body corporate, separate from partners (LLP Act, 2008)", m: 1, k: ["body corporate", "separate", "2008"] }, { p: "Partners' liability limited to agreed contribution", m: 1, k: ["contribution", "limited"] }, { p: "A partner is not liable for another partner's wrongful act — Asha not personally liable", m: 1, k: ["not liable", "another partner", "wrongful"] }], structure: ["Entity, limit, conclusion."], model: "<p>An LLP is a <b>body corporate</b> separate from its partners (LLP Act, 2008). Partners' liability is <b>limited to their agreed contribution</b>, and a partner is <b>not liable for another partner's wrongful acts</b>. So Asha is <b>not personally liable</b>; the claim lies against the LLP (and Vikram for his own wrong).</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "The shell companies",
      text: "<p>A businessman sets up five companies with no real business, whose only purpose is to move his income around so that he pays no tax. When questioned, he says each company is a separate person.</p>",
      qs: [
        { q: "Will the court respect the separate entity? Explain the doctrine and grounds.", m: 3, type: "Lifting the veil", c: "veil", hint: "Mask off.", points: [{ p: "Normally a company is separate (Salomon, 1897)", m: 1, k: ["salomon", "separate"] }, { p: "Court will lift the corporate veil", m: 1, k: ["lift", "veil"] }, { p: "Grounds here: tax evasion and sham/façade (also fraud)", m: 1, k: ["tax evasion", "sham", "façade", "facade", "fraud"] }], structure: ["Rule, exception, grounds."], model: "<p>Normally a company is a <b>separate legal entity</b> (Salomon, 1897). But courts <b>lift the corporate veil</b> and look at the real people behind it when the company is used for <b>tax evasion</b>, <b>fraud</b> or is a mere <b>sham or façade</b>. These shell companies are shams to evade tax, so the court will <b>not</b> respect the separate entity.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "The food-delivery start-up",
      text: "<p>Three friends want to start a food-delivery business. They want to protect their personal savings, raise money from outsiders later, and keep the business running even if one of them leaves.</p>",
      qs: [
        { q: "Advise them: partnership, LLP or private company? Give reasons.", m: 3, type: "Choose the form", c: "company", hint: "Liability, succession, funds.", points: [{ p: "Partnership unsuitable — unlimited, joint and several liability; no separate entity", m: 1, k: ["unlimited", "partnership"] }, { p: "LLP or private company both give limited liability and perpetual succession", m: 1, k: ["limited", "perpetual"] }, { p: "Private company better for outside investors (shares; 2–200 members); LLP simpler", m: 1, k: ["private company", "shares", "investor", "200"] }], structure: ["Reject, compare, recommend."], model: "<p>A <b>partnership</b> would expose their savings — liability is <b>unlimited, joint and several</b>, and the firm is not a separate entity. An <b>LLP</b> and a <b>private company</b> both give <b>limited liability</b> and <b>perpetual succession</b>, so the business continues if one leaves. Since they want outside investors later, a <b>private company</b> (2–200 members, issues shares) suits best; an LLP is simpler if they stay small.</p>" }
      ]
    },
    {
      id: "c6", lvl: 3, title: "Quote the lines",
      text: "<p>A judge says: <i>\"the company is at law a different person altogether from its members, so the founder who lent it money on security may be repaid before unsecured creditors\"</i>. A village group says: <i>\"we dairy farmers pooled our milk for our own mutual benefit, and each of us has exactly one vote whatever our share\"</i>.</p>",
      qs: [
        { q: "Identify the concept in each quote. Quote the lines and explain each.", m: 4, type: "Identify + quote + explain", c: "veil", ans: "Separate legal entity (Salomon v. Salomon, 1897); cooperative society", keys: ["separate legal entity", "salomon", "separate entity"], alt: "cooperative",
          hint: "Different person · one member one vote.",
          points: [{ p: "<b>Separate legal entity</b> identified, with the quote about a different person", m: 1, k: ["separate legal entity", "separate entity", "salomon"] }, { p: "Explanation: Salomon v. Salomon & Co. (HL, 1897) — company distinct from members; Salomon as secured creditor paid", m: 1, k: ["1897", "secured", "salomon", "distinct"] }, { p: "<b>Cooperative society</b> identified, with the quote about one vote", m: 1, k: ["cooperative", "co-operative"] }, { p: "Explanation: voluntary, democratic (one member, one vote), for mutual economic benefit", m: 1, k: ["one member", "mutual", "democratic", "voluntary"] }],
          structure: ["Quote 1: concept, quote, explanation.", "Quote 2: concept, quote, explanation."],
          model: "<p>(i) <b>Separate legal entity</b>: <i>\"the company is at law a different person altogether from its members, so the founder who lent it money on security may be repaid before unsecured creditors\"</i>. In <b>Salomon v. A. Salomon & Co. Ltd.</b> (House of Lords, 1897) the company was held distinct from its members; Salomon, as a <b>secured creditor</b>, was entitled to repayment.</p><p>(ii) <b>Cooperative society</b>: <i>\"we dairy farmers pooled our milk for our own mutual benefit, and each of us has exactly one vote whatever our share\"</i>. A cooperative is <b>voluntary</b> and <b>democratic</b> — <b>one member, one vote</b> — and works for the <b>mutual economic benefit</b> of its members.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "part", q: "Partnership is defined in s.4 of the:", o: ["Indian Partnership Act, 1932", "LLP Act, 2008", "Companies Act, 2013", "Indian Contract Act, 1872"], a: 0, hint: "1932.", why: "<b>Indian Partnership Act, 1932</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "veil", q: "The separate legal entity principle comes from:", o: ["Salomon v. Salomon & Co.", "Carlill v. Carbolic", "Donoghue v. Stevenson", "Rylands v. Fletcher"], a: 0, hint: "Boot-maker.", why: "<b>Salomon</b> (1897)." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "nonprofit", q: "The Societies Registration Act was passed in:", o: ["1860", "1882", "1932", "2008"], a: 0, hint: "Oldest.", why: "<b>1860</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "llp", q: "In an LLP, a partner's liability is limited to:", o: ["The agreed contribution", "Unpaid share capital", "Nothing — unlimited", "The firm's profits"], a: 0, hint: "LLP agreement.", why: "<b>Agreed contribution</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "company", q: "Maximum members of a private company:", o: ["200", "50", "7", "No limit"], a: 0, hint: "Two hundred.", why: "<b>200</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "sole", q: "An HUF business is managed by the:", o: ["Karta", "Trustee", "Designated partner", "Director"], a: 0, hint: "Family head.", why: "<b>Karta</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "part", q: "The real test of a partnership is:", o: ["Mutual agency", "Sharing of losses only", "Registration", "Common ownership of property"], a: 0, hint: "All or any acting for all.", why: "<b>Mutual agency</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "company", q: "A Section 8 company:", o: ["Applies profits to its objects; pays no dividend", "Has one member only", "Has unlimited liability", "Is a partnership"], a: 0, hint: "Charity.", why: "<b>No dividend</b> to members." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "part", q: "A partnership firm is a separate legal entity.", r: "Partners are jointly and severally liable for the firm's debts.", a: 3, hint: "Firm is not separate.", why: "A is false; R is true." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "llp", q: "An LLP continues even if all its partners change.", r: "An LLP is a body corporate with perpetual succession.", a: 0, hint: "Body corporate.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "veil", q: "Courts may ignore a company's separate entity in cases of fraud.", r: "A company can never be sued in its own name.", a: 2, hint: "Legal person.", why: "A is true; R is false." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "sole", q: "A sole proprietor can lose personal property to pay business debts.", a: true, hint: "Unlimited.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "llp", q: "Registration of an LLP is optional.", a: false, hint: "Registrar.", why: "False: it is <b>compulsory</b>." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "company", q: "A public company needs at least 7 members.", a: true, hint: "Seven.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "person", q: "Match the form with its Act.", pairs: [["Partnership", "1932"], ["LLP", "2008"], ["Company", "2013"], ["Private trust", "Indian Trusts Act, 1882"]], hint: "Years.", why: "Governing laws." },
    { id: "q16", t: "match", d: "M", m: 4, c: "company", q: "Match the form with its members.", pairs: [["One Person Company", "1 member"], ["Private company", "2 to 200"], ["Partnership", "2 to 50"], ["Public company", "At least 7"]], hint: "Numbers.", why: "Membership limits." },
    { id: "q17", t: "match", d: "M", m: 4, c: "nonprofit", q: "Match the non-profit form with its feature.", pairs: [["Trust", "Trustees hold property for beneficiaries"], ["Society", "7+ persons, charitable or literary purpose"], ["Cooperative", "One member, one vote"], ["Section 8 company", "No dividend to members"]], hint: "Guardian, club, vote, charity.", why: "Not-for-profit forms." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "part", q: "The maximum number of partners in a firm is ______.", acc: ["50", "fifty"], hint: "Half a hundred.", why: "<b>50</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "part", q: "An unregistered firm cannot sue third parties under section ______.", acc: ["69"], hint: "Sixties.", why: "<b>s.69</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "person", q: "An entity that continues despite change of owners has perpetual ______.", acc: ["succession"], hint: "S…", why: "<b>Succession</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "veil", q: "Looking behind a company at the real people is called lifting the corporate ______.", acc: ["veil"], hint: "Mask.", why: "<b>Veil</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "company", q: "Expand OPC.", acc: ["one person company"], hint: "Single member.", why: "<b>One Person Company</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "llp", q: "How many designated partners must an LLP have at least?", acc: ["2", "two"], hint: "One resident.", why: "<b>Two</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "veil", q: "Explain the principle in Salomon v. Salomon & Co.", hint: "Facts, issue, holding.", why: "", points: [{ p: "Facts: Salomon turned his boot business into a company, held almost all shares, lent on secured debentures", m: 1, k: ["boot", "shares", "debenture"] }, { p: "Liquidation: unsecured creditors said the company was Salomon himself", m: 1, k: ["liquidation", "unsecured"] }, { p: "Held: company is a separate legal person; Salomon paid as secured creditor", m: 1, k: ["separate", "secured"] }], model: "<p>(i) Aron Salomon converted his boot-making business into a company, holding almost all the shares (family held one each), and lent money to it on <b>secured debentures</b>.</p><p>(ii) On liquidation, <b>unsecured creditors</b> argued the company was just Salomon himself.</p><p>(iii) The House of Lords (1897) held that the company is a <b>separate legal person</b> from its members; Salomon, as a <b>secured creditor</b>, was entitled to be paid first.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "part", q: "State the essentials of a partnership.", hint: "Agreement, business, profit, agency.", why: "", points: [{ p: "Agreement between two or more persons", m: 1, k: ["agreement"] }, { p: "To carry on a business and share its profits", m: 1, k: ["business", "profit"] }, { p: "Mutual agency — carried on by all or any acting for all", m: 1, k: ["mutual agency", "acting for all"] }], model: "<p>(i) An <b>agreement</b> between two or more persons (maximum 50).</p><p>(ii) To carry on a <b>business</b> and <b>share its profits</b>.</p><p>(iii) <b>Mutual agency</b>: the business is carried on by all or any of them acting for all — the real test (s.4, Partnership Act, 1932).</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "llp", q: "Distinguish between a partnership firm and an LLP (four points).", hint: "Law, entity, liability, registration.", why: "", points: [{ p: "Law: 1932 Act vs 2008 Act", m: 1, k: ["1932", "2008"] }, { p: "Separate entity: no vs yes (body corporate)", m: 1, k: ["separate", "body corporate"] }, { p: "Liability: unlimited vs limited to contribution", m: 1, k: ["unlimited", "contribution"] }, { p: "Registration optional vs compulsory; members 2–50 vs min 2, no max; succession", m: 1, k: ["registration", "compulsory", "perpetual", "no max"] }], model: "<p>(i) <b>Law</b>: a firm is governed by the Partnership Act, <b>1932</b>; an LLP by the LLP Act, <b>2008</b>.</p><p>(ii) <b>Entity</b>: a firm is <b>not</b> separate from its partners; an LLP is a <b>body corporate</b>.</p><p>(iii) <b>Liability</b>: <b>unlimited, joint and several</b> in a firm; <b>limited to agreed contribution</b> in an LLP.</p><p>(iv) <b>Registration and size</b>: optional for a firm (2–50 partners); <b>compulsory</b> for an LLP (min 2, no maximum), which has perpetual succession.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "company", q: "Explain the features of a company (SLAP).", hint: "Four letters.", why: "", points: [{ p: "Separate legal entity (Salomon)", m: 1, k: ["separate"] }, { p: "Limited liability — up to unpaid share capital", m: 1, k: ["limited", "unpaid"] }, { p: "Artificial person — created by law, acts through directors", m: 1, k: ["artificial", "directors"] }, { p: "Perpetual succession — continues despite members' death", m: 1, k: ["perpetual"] }], model: "<p>(i) <b>Separate legal entity</b>: distinct from its members (Salomon, 1897).</p><p>(ii) <b>Limited liability</b>: members are liable only up to the unpaid amount on their shares.</p><p>(iii) <b>Artificial person</b>: created by law; it acts through its directors.</p><p>(iv) <b>Perpetual succession</b>: it continues regardless of members' death or change. (Also: transferable shares; common seal now optional.)</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "company", q: "Compare sole proprietorship, partnership, LLP and company on liability, entity, registration, members and succession. Which suits a growing start-up?", hint: "Use the comparison table.", why: "", points: [{ p: "Sole proprietorship: one owner, unlimited, no entity, ends with owner", m: 1, k: ["sole", "one owner"] }, { p: "Partnership: 2–50, unlimited joint and several, registration optional", m: 1, k: ["partnership", "50", "joint"] }, { p: "LLP: body corporate, limited to contribution, registration compulsory, min 2 no max", m: 1, k: ["llp", "contribution"] }, { p: "Company: SLAP; private 2–200, public min 7, OPC 1", m: 1, k: ["company", "200", "7"] }, { p: "Succession: perpetual for LLP and company only", m: 1, k: ["perpetual"] }, { p: "Advice: private company (or LLP) for limited liability and raising funds", m: 1, k: ["private company", "start-up", "funds", "advice"] }], model: "<p>(i) <b>Sole proprietorship</b>: one owner, no separate law or entity, <b>unlimited liability</b>, ends with the owner.</p><p>(ii) <b>Partnership</b> (1932 Act): 2–50 partners, <b>unlimited, joint and several</b> liability, registration optional (s.69 bars suits if unregistered), no separate entity.</p><p>(iii) <b>LLP</b> (2008 Act): body corporate, liability <b>limited to contribution</b>, registration compulsory, min 2 partners, no maximum.</p><p>(iv) <b>Company</b> (2013 Act): separate legal entity, limited liability, artificial person; OPC 1 member, private 2–200, public min 7.</p><p>(v) <b>Succession</b>: only the LLP and company have <b>perpetual succession</b>.</p><p>(vi) <b>Advice</b>: a growing start-up should prefer a <b>private company</b> (limited liability, can issue shares to investors); an LLP suits a small professional team.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "nonprofit", q: "A group of 9 retired teachers wants to register an association to run a free library. The most suitable form is:", o: ["Society under the 1860 Act", "Public company", "Partnership", "LLP"], a: 0, hint: "Literary purpose, 7+.", why: "A <b>society</b> (7+ persons, literary/charitable)." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "company", q: "A single entrepreneur wants limited liability with a company structure. The best choice is:", o: ["One Person Company", "Partnership", "Society", "Public company"], a: 0, hint: "One member.", why: "<b>OPC</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "veil", passage: "Aron Salomon turned his boot-making business into a company, held almost all the shares, and lent it money on secured debentures. The company went into liquidation.", q: "What did unsecured creditors argue?", o: ["The company was just Salomon himself", "The debentures were forged", "Salomon was a minor", "The company never existed"], a: 0, hint: "Same person.", why: "That the company was <b>Salomon himself</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "veil", passage: "Same case.", q: "What did the House of Lords hold?", o: ["The company is a separate person; Salomon could be repaid as a secured creditor", "Salomon must pay all debts personally", "The company was a partnership", "The debentures were void"], a: 0, hint: "Separate entity.", why: "<b>Separate legal entity</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "veil", passage: "Same case.", q: "Why did Salomon's family hold one share each?", o: ["To meet the then minimum of seven members", "To avoid tax", "To make it a society", "To create a trust"], a: 0, hint: "Old minimum.", why: "To reach the <b>seven-member minimum</b> then in force." },
    { id: "q34", t: "st2", d: "E", m: 1, c: "company", q: "Read the statements about companies.", s1: "A company can sue and be sued in its own name.", s2: "A private company restricts the transfer of its shares.", a: 0, hint: "Basics.", why: "Both are true." },
    { id: "q35", t: "st2", d: "M", m: 1, c: "part", q: "Read the statements about partnership.", s1: "Registration of a firm is compulsory.", s2: "Partners' liability in a firm is limited to capital.", a: 1, hint: "Optional; unlimited.", why: "Both are false: registration is <b>optional</b> and liability is <b>unlimited</b>." },
    { id: "q36", t: "st2", d: "C", m: 1, c: "nonprofit", q: "Read the statements about non-profit forms.", s1: "A cooperative distributes votes in proportion to shares held.", s2: "A society needs at least 7 persons to register.", a: 3, hint: "One member, one vote.", why: "Statement I is false. Statement II is true." },
    { id: "q37", t: "seq", d: "M", m: 1, c: "person", q: "Arrange the chapter's journey in order.", items: ["Sole proprietorship and partnership", "Limited liability partnership", "Company and the corporate veil", "Trusts, societies and cooperatives"], hint: "Small → shared → limited → corporate → non-profit.", why: "As in the notes." },
    { id: "q38", t: "seq", d: "C", m: 1, c: "company", q: "Arrange the forms by the minimum number of members, smallest first.", items: ["One Person Company (1)", "Private company (2)", "Public company (7)"], hint: "1, 2, 7.", why: "OPC 1 → private 2 → public 7." },
    { id: "q39", t: "pic", d: "E", m: 1, c: "veil", svg: `<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A building wearing a mask. A judge's hand lifts the mask, revealing one person behind it holding bags marked Tax. Five small empty buildings stand beside it."><rect width="560" height="240" fill="#f6f8ff"/><rect x="200" y="50" width="160" height="160" fill="#cfd8dc" stroke="#333" stroke-width="2"/><g fill="#90a4ae" stroke="#333" stroke-width="1"><rect x="220" y="70" width="30" height="24"/><rect x="310" y="70" width="30" height="24"/></g><path d="M215 110 Q280 70 345 110 Q330 160 280 165 Q230 160 215 110 Z" fill="#ffd27a" stroke="#333" stroke-width="2" transform="rotate(-18 280 120) translate(-10 -30)"/><circle cx="280" cy="150" r="16" fill="#ffccbc" stroke="#333" stroke-width="2"/><path d="M280 166 L280 200 M280 178 L258 190 M280 178 L302 190" stroke="#333" stroke-width="3" fill="none"/><rect x="236" y="186" width="22" height="18" rx="3" fill="#a5d6a7" stroke="#333"/><rect x="302" y="186" width="22" height="18" rx="3" fill="#a5d6a7" stroke="#333"/><text x="247" y="199" font-family="Arial" font-size="8" text-anchor="middle" font-weight="800">TAX</text><text x="313" y="199" font-family="Arial" font-size="8" text-anchor="middle" font-weight="800">TAX</text><path d="M380 40 q30 -10 40 20 l-30 30" fill="#fff" stroke="#333" stroke-width="2"/><text x="420" y="30" font-size="22">⚖️</text><g fill="#eceff1" stroke="#333" stroke-width="1.5"><rect x="30" y="150" width="30" height="60"/><rect x="70" y="150" width="30" height="60"/><rect x="110" y="150" width="30" height="60"/><rect x="440" y="150" width="30" height="60"/><rect x="480" y="150" width="30" height="60"/></g><text x="85" y="140" font-family="Arial" font-size="11" text-anchor="middle" font-weight="700">empty shells</text></svg>`, cap: "A judge looks behind a company's mask", q: "Which doctrine does the picture show?", o: ["Lifting the corporate veil", "Perpetual succession", "Mutual agency", "One member, one vote"], a: 0, hint: "Mask off.", why: "<b>Lifting the corporate veil</b> — here for tax evasion through shell companies." },
    { id: "q40", t: "pic", d: "M", m: 1, c: "llp", svg: `<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two panels. Panel X: two partners stand on a house; a debt arrow points at the house. Panel Y: two partners stand under a shield marked Contribution; the debt arrow stops at the shield."><rect width="560" height="240" fill="#f6f8ff"/><g stroke="#333" stroke-width="2"><rect x="15" y="15" width="255" height="210" rx="10" fill="#ffe9e9"/><rect x="290" y="15" width="255" height="210" rx="10" fill="#e9f8e5"/></g><g font-family="Arial" font-size="15" font-weight="800" text-anchor="middle"><text x="35" y="40">X</text><text x="310" y="40">Y</text></g><rect x="90" y="140" width="100" height="70" fill="#ffe3b3" stroke="#333" stroke-width="2"/><path d="M80 142 L140 105 L200 142 Z" fill="#e57373" stroke="#333" stroke-width="2"/><text x="140" y="185" font-family="Arial" font-size="11" text-anchor="middle" font-weight="700">own house</text><g fill="#9fd0ff" stroke="#333" stroke-width="2"><circle cx="70" cy="80" r="12"/><circle cx="210" cy="80" r="12"/><circle cx="380" cy="150" r="12"/><circle cx="454" cy="150" r="12"/></g><path d="M40 60 L120 140" stroke="#c62828" stroke-width="4" marker-end="url(#a)"/><text x="40" y="56" font-family="Arial" font-size="12" font-weight="800" fill="#c62828">DEBT</text><path d="M330 70 Q417 40 504 70 L504 110 Q417 140 330 110 Z" fill="#c9f0c0" stroke="#333" stroke-width="2"/><text x="417" y="95" font-family="Arial" font-size="12" text-anchor="middle" font-weight="800">Contribution</text><path d="M417 30 L417 55" stroke="#c62828" stroke-width="4"/><text x="417" y="26" font-family="Arial" font-size="12" font-weight="800" text-anchor="middle" fill="#c62828">DEBT</text><defs><marker id="a" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#c62828"/></marker></defs></svg>`, cap: "Two business forms facing the same debt", q: "Which forms are X and Y?", o: ["X partnership firm; Y LLP", "X LLP; Y partnership firm", "X company; Y sole trader", "X trust; Y society"], a: 0, hint: "Shield = contribution.", why: "X: <b>firm</b>, unlimited liability reaches the house. Y: <b>LLP</b>, liability limited to contribution." },
    { id: "q41", t: "mcq", d: "M", m: 1, c: "veil", q: "On which grounds may courts lift the corporate veil?", list: ["Fraud", "Tax evasion", "The company made a loss", "The company is a sham"], o: ["(i), (ii) and (iv)", "(i) and (iii)", "(iii) only", "All of these"], a: 0, hint: "Loss is normal business.", why: "A loss is <b>not</b> a ground." },
    { id: "q42", t: "mcq", d: "C", m: 1, c: "person", q: "Which of the following is <b>NOT</b> a separate legal entity?", o: ["Partnership firm", "LLP", "Private company", "One Person Company"], a: 0, hint: "1932 Act.", why: "A <b>firm</b> is not separate from its partners." },
    { id: "q43", t: "sa4", d: "M", m: 4, any: 4, c: "nonprofit", q: "Explain any four not-for-profit legal forms or their features.", hint: "Trust, society, cooperative, Section 8.", why: "", points: [{ p: "Trust — trustees hold property for beneficiaries; Indian Trusts Act, 1882", m: 1, k: ["trust"] }, { p: "Society — 7+ persons; Societies Registration Act, 1860", m: 1, k: ["society", "1860"] }, { p: "Cooperative — voluntary, democratic, one member one vote, mutual benefit", m: 1, k: ["cooperative", "co-operative", "one member"] }, { p: "Section 8 company — charitable objects, no dividend", m: 1, k: ["section 8"] }], model: "<p>(i) <b>Trust</b>: property held by <b>trustees</b> for <b>beneficiaries</b>; private trusts under the Indian Trusts Act, 1882.</p><p>(ii) <b>Society</b>: at least <b>7 persons</b> register under the Societies Registration Act, 1860 for literary, scientific or charitable purposes.</p><p>(iii) <b>Cooperative society</b>: voluntary, democratic — <b>one member, one vote</b> — for members' mutual economic benefit.</p><p>(iv) <b>Section 8 company</b>: promotes charity, education or art; profits applied to its objects, <b>no dividend</b>.</p>" }
  ],
  find: {
    mcq: [
      { s: "A company sued in its own name.", o: ["Legal person", "Natural person", "Sole trader", "HUF"], a: 0, c: "person", d: "E", why: "<b>Legal person</b>." },
      { s: "Continues after the owners change.", o: ["Perpetual succession", "Unlimited liability", "Mutual agency", "Fair dealing"], a: 0, c: "person", d: "M", why: "<b>Perpetual succession</b>." },
      { s: "One owner, unlimited liability.", o: ["Sole proprietorship", "LLP", "Company", "Trust"], a: 0, c: "sole", d: "E", why: "<b>Sole trader</b>." },
      { s: "Karta runs the family shop.", o: ["HUF business", "LLP", "Society", "OPC"], a: 0, c: "sole", d: "M", why: "<b>HUF</b>." },
      { s: "Each partner binds all others.", o: ["Mutual agency", "Perpetual succession", "Veil", "Trust"], a: 0, c: "part", d: "E", why: "<b>Mutual agency</b>." },
      { s: "Unregistered firm cannot sue a debtor.", o: ["s.69 Partnership Act", "s.4", "s.464", "s.8"], a: 0, c: "part", d: "C", why: "<b>s.69</b>." },
      { s: "Body corporate with partners.", o: ["LLP", "Firm", "HUF", "Society"], a: 0, c: "llp", d: "E", why: "<b>LLP</b>." },
      { s: "Not liable for a co-partner's negligence.", o: ["LLP partner", "Firm partner", "Sole trader", "Karta"], a: 0, c: "llp", d: "M", why: "<b>LLP</b>." },
      { s: "Single member, limited liability.", o: ["One Person Company", "Sole trader", "Partnership", "Trust"], a: 0, c: "company", d: "E", why: "<b>OPC</b>." },
      { s: "Minimum seven, shares freely transferable.", o: ["Public company", "Private company", "LLP", "Firm"], a: 0, c: "company", d: "M", why: "<b>Public company</b>." },
      { s: "Boot-maker's company is a separate person.", o: ["Salomon principle", "Mutual agency", "Fair dealing", "Novartis"], a: 0, c: "veil", d: "E", why: "<b>Salomon</b>." },
      { s: "Court ignores a sham company.", o: ["Lifting the veil", "Perpetual succession", "Registration", "Dividend"], a: 0, c: "veil", d: "M", why: "<b>Veil lifted</b>." },
      { s: "Trustees hold property for a child.", o: ["Trust", "Society", "Company", "LLP"], a: 0, c: "nonprofit", d: "E", why: "<b>Trust</b>." },
      { s: "Farmers pool produce; one vote each.", o: ["Cooperative", "Public company", "Trust", "Firm"], a: 0, c: "nonprofit", d: "M", why: "<b>Cooperative</b>." },
      { s: "Charity company paying no dividend.", o: ["Section 8 company", "OPC", "LLP", "Firm"], a: 0, c: "nonprofit", d: "M", why: "<b>Section 8</b>." },
      { s: "Seven people register a reading club.", o: ["Society (1860 Act)", "Partnership", "LLP", "Trust"], a: 0, c: "nonprofit", d: "C", why: "<b>Society</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Sues in its own name.", "Natural and legal persons", "person"], ["Karta.", "Sole proprietorship and HUF", "sole"], ["Mutual agency.", "Partnership", "part"], ["Agreed contribution.", "Limited liability partnership", "llp"], ["Salomon 1897.", "Separate entity and lifting the veil", "veil"], ["One member, one vote.", "Not-for-profit forms", "nonprofit"]] }
    ],
    wrong: [
      { stmts: ["A firm needs at least 2 partners.", "A firm can have 50 partners.", "A firm is a separate legal entity.", "Partners' liability is unlimited."], a: 2, c: "part", why: "A firm is <b>not</b> a separate entity." },
      { stmts: ["An LLP is a body corporate.", "An LLP has perpetual succession.", "An LLP can have at most 50 partners.", "LLP registration is compulsory."], a: 2, c: "llp", why: "An LLP has <b>no maximum</b>." },
      { stmts: ["A trust is held by trustees.", "A society needs 7 persons.", "A Section 8 company pays dividends.", "A cooperative is democratic."], a: 2, c: "nonprofit", why: "A Section 8 company pays <b>no dividend</b>." }
    ],
    para: [
      { target: "Separate entity and lifting the veil", c: "veil", sents: ["The office had blue walls.", "The court looked past the paper companies and held the owner personally responsible for the tax he had dodged.", "Lunch was late.", "The lift was repaired."], a: 1, why: "<b>Veil lifted</b>." },
      { target: "Partnership", c: "part", sents: ["The café had six tables.", "When one friend signed a supply contract for the café, the other two were bound by it as well.", "Rain fell all day.", "Music was soft."], a: 1, why: "<b>Mutual agency</b>." },
      { target: "Limited liability partnership", c: "llp", sents: ["The studio was bright.", "When the design firm failed, each architect lost only the amount they had agreed to contribute.", "Plants were watered.", "The phone rang."], a: 1, why: "<b>Limited to contribution</b>." }
    ],
    explain: [
      { s: "Salomon was repaid before unsecured creditors.", o: ["He was a secured creditor of a separate company", "He was a minor", "The company was a firm", "Creditors were partners"], a: 0, c: "veil", why: "<b>Separate entity</b>." },
      { s: "A sole trader's house was sold for shop debts.", o: ["Unlimited liability", "Perpetual succession", "Limited liability", "Section 8"], a: 0, c: "sole", why: "<b>Unlimited</b>." },
      { s: "An LLP survived all partners leaving.", o: ["Perpetual succession as a body corporate", "It is a society", "It had 50 partners", "It was unregistered"], a: 0, c: "llp", why: "<b>Body corporate</b>." },
      { s: "A firm lost its suit against a customer.", o: ["It was unregistered (s.69)", "It had 2 partners", "It was an LLP", "It was a trust"], a: 0, c: "part", why: "<b>s.69</b>." }
    ]
  },
  anims: [
    { id: "a1", t: "Which form?", icon: "🏢", scenes: [
      { k: "title", h: "Forms of Legal Entities", sub: "Alone, with friends, or as a company?", say: "The form you choose decides liability, life, registration and size." },
      { k: "compare", h: "Natural vs legal person", left: { h: "Natural", items: ["Human being", "Born, dies"] }, right: { h: "Legal", items: ["Company, LLP", "Created by law", "Sues in own name"] }, say: "A legal person can own property and sue in its own name, separate from its members." } ] },
    { id: "a2", t: "Unlimited forms", icon: "🤝", scenes: [
      { k: "flow", h: "Partnership essentials", items: [{ t: "Agreement" }, { t: "Business" }, { t: "Share profits" }, { t: "Mutual agency", s: "the real test" }], say: "Partnership needs an agreement, a business, sharing of profits and mutual agency." },
      { k: "quote", h: "If one partner falls,<br>all fall.", icon: "🏃", say: "Partners' liability is unlimited, joint and several." } ] },
    { id: "a3", t: "LLP: the hybrid", icon: "🔒", scenes: [
      { k: "hub", h: "LLP Act, 2008", center: "LLP", items: [{ t: "Body corporate" }, { t: "Limited to contribution" }, { t: "Perpetual succession" }, { t: "Min 2, no max" }, { t: "Registration compulsory" }], say: "An LLP mixes a partnership's flexibility with a company's limited liability." } ] },
    { id: "a4", t: "Company: SLAP", icon: "🎭", scenes: [
      { k: "bullets", h: "SLAP", items: [{ i: "🏢", t: "Separate legal entity", s: "Salomon, 1897" }, { i: "🔒", t: "Limited liability" }, { i: "🤖", t: "Artificial person" }, { i: "♾️", t: "Perpetual succession" }], say: "A company is separate, limited, artificial and perpetual." },
      { k: "bars", h: "Minimum members", items: [{ t: "OPC", v: 14, l: "1", c: "var(--cyan)" }, { t: "Private", v: 29, l: "2", c: "var(--green)" }, { t: "Public", v: 100, l: "7", c: "var(--orange)" }], say: "An OPC needs one member, a private company two, and a public company seven." } ] },
    { id: "a5", t: "Not for profit", icon: "🏫", scenes: [
      { k: "hub", h: "Non-profit forms", center: "Purpose, not profit", items: [{ t: "Trust 1882" }, { t: "Society 1860" }, { t: "Cooperative" }, { t: "Section 8 company" }], say: "Charities, schools and cooperatives use trusts, societies, cooperatives and Section 8 companies." } ] }
  ]
});
