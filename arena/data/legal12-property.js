/* Revision Arena · Class XII Legal Studies · Unit 3C · Law of Property (Transfer of Property Act, 1882; Registration Act, 1908). Facts follow the site's own notes; real case only as cited there. */
NFArena.register({
  id: "legal12-property", cls: "XII", subject: "Legal Studies", unit: "Unit 3C · Law of Property", num: "3C",
  title: "Law of Property",
  tagline: "Meaning and kinds of property, ownership and possession, transfer between living persons (ss.5–6 TPA), registration and the Suraj Lamp case, and the five modes: sale, mortgage, lease, exchange and gift.",
  notesLink: "../#legal12-property",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Legal Studies hard: about 4 pages. Kinds of property and the modes of transfer as clue tables, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.", url:"print/legal12-property-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: kinds of property, sale, mortgage, lease, gift and exchange with sections, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/legal12-property-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    prop: { n: "Meaning of property", s: "kinds" },
    kinds: { n: "Kinds of property", s: "kinds" },
    own: { n: "Ownership and possession", s: "own" },
    transfer: { n: "Transfer of property (s.5)", s: "transfer" },
    nontr: { n: "What cannot be transferred (s.6)", s: "transfer" },
    reg: { n: "Registration and title", s: "transfer" },
    sale: { n: "Sale and exchange", s: "modes" },
    mort: { n: "Mortgage and lease", s: "modes" },
    gift: { n: "Gift", s: "gift" }
  },
  overview: {
    text: "In law, <b>property</b> is anything over which a person can have rights of ownership, <b>enforceable against the whole world</b> (a right <i>in rem</i>). <b>Ownership</b> is the legal right; <b>possession</b> is physical control — they can be split. Transfers between <b>living persons</b> are governed by the <b>Transfer of Property Act, 1882</b>; passing on death is succession law. Immovable property worth ₹100 or more is sold only by a <b>registered</b> instrument — <b>no registered deed, no title</b>.",
    points: [
      "Kinds: movable/immovable, tangible/intangible, corporeal/incorporeal.",
      "s.5 TPA: transfer = a living person conveys property, now or in future, to living persons (a company counts).",
      "Suraj Lamp & Industries v. State of Haryana (SC, 2011): SA/GPA/Will deals do not transfer ownership.",
      "Five modes (SMLEG): Sale s.54, Mortgage s.58, Lease s.105, Exchange s.118, Gift s.122."
    ],
    map: {
      center: "Law of Property",
      branches: [
        { t: "Kinds", c: ["Movable", "Immovable", "Tangible", "Intangible"] },
        { t: "Rights", c: ["Ownership (de jure)", "Possession (de facto)", "Corpus + animus"] },
        { t: "Transfer", c: ["s.5 living persons", "s.6 exceptions", "Registration"] },
        { t: "Modes", c: ["Sale", "Mortgage", "Lease", "Exchange", "Gift"] }
      ]
    }
  },
  sections: [
    {
      id: "kinds", title: "Property and its kinds", sub: "What can be owned", icon: "🏠", color: "#2F6BFF",
      quick: [
        "<b>Property</b> means anything over which a person can exercise rights of ownership, and those rights can be enforced <b>against the whole world</b> — a <b>right in rem</b>. It is not only land: a bicycle, bank money, shares and a copyright in a song are property.",
        "<b>Immovable property</b>: land, benefits arising out of land and things attached to the earth (General Clauses Act, s.3(26)). Under <b>s.3 TPA</b>, it does <b>not</b> include <b>standing timber, growing crops or grass</b>.",
        "<b>Movable property</b>: everything that is not immovable — vehicles, jewellery, money, goods. Rule of thumb: if you can carry it away without breaking the earth, it is usually movable.",
        "<b>Tangible</b> property can be touched (a phone); <b>intangible</b> cannot (copyright, patents, trademarks, shares, goodwill). Property is also classed as <b>corporeal</b> and <b>incorporeal</b>; a right of way across land is an incorporeal right in immovable property."
      ],
      cards: [
        { t: "Kinds hook", tag: "hook", b: "<p><b>“Attached to the earth? Immovable. Carry it away? Movable.”</b></p>" }
      ],
      exam: ["Define property and explain its kinds.", "What does immovable property not include under s.3 TPA?"]
    },
    {
      id: "own", title: "Ownership and possession", sub: "Right vs control", icon: "🔑", color: "#12B5A6",
      quick: [
        "<b>Ownership</b> is the fullest legal right over a thing — to possess, use, enjoy, transfer, destroy and exclude others. It is <b>de jure</b> (by law) and lasts until transferred or lost.",
        "<b>Possession</b> is physical control with the intention to control: <b>corpus</b> (physical control) + <b>animus</b> (intention to possess). It is <b>de facto</b> (in fact) and can be temporary; it passes by delivery.",
        "They usually go together but can be <b>split</b>: landlord owns, tenant possesses; a borrower pledges gold — he owns, the pledgee possesses; a finder of a wallet possesses, the owner keeps ownership; a car at a service centre (bailment).",
        "“<b>Possession is nine points of the law</b>” — a possessor is protected even against others with weaker claims."
      ],
      cards: [
        { t: "Ownership hook", tag: "hook", b: "<p><b>“Ownership = your name on the bill; possession = the phone in your hand.”</b></p>" }
      ],
      exam: ["Distinguish between ownership and possession.", "Explain corpus and animus."]
    },
    {
      id: "transfer", title: "Transfer of property", sub: "ss.5–6 TPA and registration", icon: "📜", color: "#7B4DFF",
      quick: [
        "<b>s.5 TPA</b>: “transfer of property” means an act by which a <b>living person</b> conveys property, <b>in present or in future</b>, to one or more other living persons, or to himself and others. A <b>company or association</b> counts as a living person. Transfer is <b>inter vivos</b>; passing by will or inheritance is succession law.",
        "<b>s.6</b>: property of any kind may be transferred, except as provided. Not transferable (<b>SPERM-RIP</b>): <b>spes successionis</b> (a mere chance of inheriting), certain <b>pensions</b>, an <b>easement</b> apart from the dominant land, a mere right of <b>re-entry</b>, a right to future <b>maintenance</b>, a mere <b>right to sue</b>, an <b>interest</b> restricted to the owner personally, and a <b>public office</b> or a public officer's salary.",
        "<b>Registration</b>: a sale of immovable property of <b>₹100 or more</b> needs a <b>registered instrument</b> (s.54 TPA; s.17 Registration Act, 1908). Registration means recording the document with the <b>Sub-Registrar</b> so it has legal effect.",
        "<b>Suraj Lamp & Industries v. State of Haryana</b> (Supreme Court, 11 October 2011): buyers were taking flats through a Sale Agreement, General Power of Attorney and Will (<b>SA/GPA/Will</b>) to avoid stamp duty and registration. Held: such transactions <b>do not transfer ownership</b>; immovable property can be transferred only by a <b>registered deed of conveyance</b>. A GPA only authorises the holder to act for the owner."
      ],
      cards: [
        { t: "Registration hook", tag: "hook", b: "<p><b>“No registered deed, no title.”</b></p>" }
      ],
      exam: ["Define transfer of property under s.5 TPA.", "State the principle of Suraj Lamp & Industries v. State of Haryana."]
    },
    {
      id: "modes", title: "Sale, mortgage, lease, exchange", sub: "Four modes", icon: "💰", color: "#FF8A1F",
      quick: [
        "<b>Sale (s.54)</b>: transfer of <b>ownership</b> in exchange for a <b>price</b> paid or promised. Immovable property of ₹100 or more → registered instrument.",
        "<b>Mortgage (s.58)</b>: transfer of an <b>interest</b> in specific <b>immovable property</b> to <b>secure a loan</b>. The borrower is the <b>mortgagor</b>; the lender is the <b>mortgagee</b>. Ownership is not sold.",
        "<b>Lease (s.105)</b>: transfer of a <b>right to enjoy</b> property for a certain time, for <b>rent or a premium</b>. Ownership stays with the <b>lessor</b>; the <b>lessee</b> enjoys it.",
        "<b>Exchange (s.118)</b>: two persons mutually transfer the ownership of one thing for the ownership of another — <b>ownership for ownership</b>, neither being money only. Swapping a Gurgaon flat for a Noida flat is an exchange."
      ],
      cards: [
        { t: "Modes hook", tag: "hook", b: "<p><b>“SMiLE, G!”</b> — Sale, Mortgage, Lease, Exchange, Gift. Sale sells the cake; mortgage pledges it; lease lets you eat slices for a while; exchange swaps cakes; gift gives it away.</p>" }
      ],
      exam: ["Distinguish between sale and lease.", "Explain the modes of transfer under the TPA."]
    },
    {
      id: "gift", title: "Gift", sub: "Ownership for nothing", icon: "🎁", color: "#E0457B",
      quick: [
        "<b>Gift (s.122)</b>: transfer of certain existing movable or immovable property made <b>voluntarily and without consideration</b> by the <b>donor</b> to the <b>donee</b>, and <b>accepted</b> by or on behalf of the donee.",
        "Acceptance must be made <b>during the lifetime of the donor</b> and while he is still capable of giving. If the donor dies before acceptance, the gift is <b>void</b>.",
        "<b>s.123</b>: a gift of <b>immovable property</b> must be made by a <b>registered instrument</b>, signed by or on behalf of the donor and <b>attested by at least two witnesses</b>. A movable gift may be made by registered instrument or by <b>delivery</b>.",
        "The property must be <b>existing</b> — a gift of what the donor “may inherit later” fails (spes successionis). <b>Gift vs will</b>: a gift is a transfer between living persons that takes effect now; a will takes effect only on death (succession)."
      ],
      cards: [
        { t: "Gift hook", tag: "hook", b: "<p><b>“Free, existing, accepted in life, registered with two witnesses.”</b></p>" }
      ],
      exam: ["Explain the essentials of a valid gift.", "Distinguish between a gift and a will."]
    }
  ],
  flashcards: [
    { k: "Property", c: "prop", q: "Define property in law.", a: "Anything capable of ownership, with rights enforceable against the whole world." },
    { k: "Property", c: "prop", q: "What is a right in rem?", a: "A right good against the whole world, like ownership." },
    { k: "Kinds", c: "kinds", q: "Three things not immovable under s.3 TPA?", a: "Standing timber, growing crops, grass." },
    { k: "Kinds", c: "kinds", q: "Is a copyright tangible or intangible?", a: "Intangible property." },
    { k: "Ownership", c: "own", q: "De jure and de facto mean?", a: "De jure = by law (ownership); de facto = in fact (possession)." },
    { k: "Possession", c: "own", q: "Two elements of possession?", a: "Corpus (physical control) and animus (intention to possess)." },
    { k: "Possession", c: "own", q: "Rented flat — who owns, who possesses?", a: "Landlord owns; tenant possesses." },
    { k: "Transfer", c: "transfer", q: "Which section defines transfer of property?", a: "Section 5, TPA 1882." },
    { k: "Transfer", c: "transfer", q: "Is a company a living person for s.5?", a: "Yes." },
    { k: "Transfer", c: "transfer", q: "Is property passing by will governed by the TPA?", a: "No — that is succession law." },
    { k: "s.6", c: "nontr", q: "What is spes successionis?", a: "A mere chance of inheriting — not transferable (s.6)." },
    { k: "s.6", c: "nontr", q: "Can a mere right to sue be transferred?", a: "No (s.6)." },
    { k: "Registration", c: "reg", q: "When must a sale of immovable property be registered?", a: "When its value is ₹100 or more (s.54)." },
    { k: "Registration", c: "reg", q: "Principle of Suraj Lamp (SC, 2011)?", a: "SA/GPA/Will deals do not transfer title; only a registered conveyance does." },
    { k: "Modes", c: "sale", q: "Section for sale? exchange?", a: "Sale s.54; exchange s.118." },
    { k: "Modes", c: "mort", q: "Borrower and lender in a mortgage?", a: "Mortgagor (borrower) and mortgagee (lender)." },
    { k: "Modes", c: "mort", q: "What passes in a lease?", a: "A right to enjoy for a period, for rent; ownership stays with the lessor." },
    { k: "Gift", c: "gift", q: "When must a gift be accepted?", a: "During the donor's lifetime (s.122)." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "The borrowed book",
      text: "<p>Riya lent her chemistry guide to her friend Dev for a week before his test.</p>",
      qs: [
        { q: "Who owns the book and who possesses it? Give the terms.", m: 2, type: "Ownership vs possession", c: "own", hint: "Right vs control.", points: [{ p: "Riya keeps ownership (de jure, legal right)", m: 1, k: ["riya", "owner", "de jure"] }, { p: "Dev has possession (de facto, physical control)", m: 1, k: ["dev", "possess", "de facto"] }], structure: ["Owner, possessor."], model: "<p><b>Riya</b> keeps <b>ownership</b> — the legal right (de jure). <b>Dev</b> has <b>possession</b> — physical control (de facto).</p>" },
        { q: "Name the two elements of possession.", m: 1, type: "Elements", c: "own", hint: "Latin pair.", points: [{ p: "Corpus and animus", m: 1, k: ["corpus", "animus"] }], structure: ["One line."], model: "<p><b>Corpus</b> (physical control) and <b>animus</b> (intention to possess).</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Sold before harvest",
      text: "<p>A farmer agreed to sell the standing wheat crop on his field to a trader, and separately sold a tractor to his cousin.</p>",
      qs: [
        { q: "Classify the crop and the tractor as movable or immovable, with the rule.", m: 2, type: "Kinds", c: "kinds", hint: "s.3 TPA.", points: [{ p: "Growing crop — not immovable under s.3 TPA, so movable", m: 1, k: ["crop", "movable", "s.3", "3"] }, { p: "Tractor — movable (not attached to the earth)", m: 1, k: ["tractor", "movable"] }], structure: ["Two classifications."], model: "<p>Under <b>s.3 TPA</b>, immovable property does not include <b>growing crops</b>, so the crop is <b>movable</b>. The <b>tractor</b> is also <b>movable</b> — it is not attached to the earth.</p>" },
        { q: "Is the field itself movable or immovable?", m: 1, type: "Kinds", c: "kinds", hint: "Land.", points: [{ p: "Immovable", m: 1, k: ["immovable"] }], structure: ["One word."], model: "<p><b>Immovable</b> — land.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Grandfather's house",
      text: "<p>Ishaan, 19, signs a deed selling “the house I will inherit from my grandfather” to a builder for ₹10 lakh. His grandfather is alive. Separately, his aunt agrees to transfer her right to sue a tenant for damages to a friend.</p>",
      qs: [
        { q: "Are these transfers valid? Give the provision and reason for each.", m: 3, type: "s.6 exceptions", c: "nontr", hint: "SPERM-RIP.", points: [{ p: "Ishaan's deal: spes successionis — a mere chance of inheriting", m: 1, k: ["spes", "chance", "inherit"] }, { p: "Mere right to sue — not transferable", m: 1, k: ["right to sue"] }, { p: "Both invalid under s.6 TPA", m: 1, k: ["s.6", "6", "invalid", "void", "not transferable"] }], structure: ["Two labels, section."], model: "<p>(a) Ishaan transfers a <b>spes successionis</b> — a mere chance of inheriting; his grandfather is alive, so he owns nothing yet. (b) The aunt transfers a <b>mere right to sue</b>. Both are <b>not transferable under s.6 TPA</b>, so both transfers are invalid.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Three deals",
      text: "<p>(a) Neha rents her shop to Arun for 3 years at ₹25,000 a month. (b) Farhan transfers his house to a bank to secure a ₹40 lakh loan. (c) Two cousins swap a plot in Rohtak for a flat in Panipat.</p>",
      qs: [
        { q: "Name the mode of transfer in each, with the section.", m: 3, type: "SMLEG", c: "mort", hint: "Rent, loan, swap.", points: [{ p: "(a) Lease, s.105", m: 1, k: ["lease", "105"] }, { p: "(b) Mortgage, s.58", m: 1, k: ["mortgage", "58"] }, { p: "(c) Exchange, s.118", m: 1, k: ["exchange", "118"] }], structure: ["Three labels."], model: "<p>(a) <b>Lease</b> (s.105) — right to enjoy for a period, for rent. (b) <b>Mortgage</b> (s.58) — interest to secure a loan. (c) <b>Exchange</b> (s.118) — ownership for ownership.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "The unaccepted gift",
      text: "<p>Mr. Batra signed a registered gift deed of his flat in favour of his nephew, attested by two witnesses, and posted it to him abroad. Mr. Batra died a week later; the nephew read the deed and accepted it a month after his death.</p>",
      qs: [
        { q: "Is the gift valid? State the essentials of a valid gift and apply them.", m: 3, type: "Gift", c: "gift", hint: "Acceptance timing.", points: [{ p: "Essentials: existing property, voluntary, no consideration (s.122)", m: 1, k: ["consideration", "voluntar", "existing"] }, { p: "Immovable gift: registered, signed, two attesting witnesses (s.123) — satisfied", m: 1, k: ["register", "two witnesses", "123", "attest"] }, { p: "Acceptance must be in the donor's lifetime — here after death, so the gift is void", m: 1, k: ["lifetime", "void", "after death"] }], structure: ["Essentials, application, result."], model: "<p>A gift must be of <b>existing</b> property, <b>voluntary</b> and <b>without consideration</b> (s.122); an immovable gift needs a <b>registered</b> deed signed by the donor and <b>attested by two witnesses</b> (s.123) — these were met. But acceptance must be made <b>during the donor's lifetime</b>. The nephew accepted after Mr. Batra's death, so the gift is <b>void</b>.</p>" }
      ]
    },
    {
      id: "c6", lvl: 3, title: "Quote the lines",
      text: "<p>A property dealer tells a buyer: <i>\"you don't need to pay stamp duty — take the keys, a power of attorney and a will, and the flat is yours\"</i>. Later the buyer's lawyer advises: <i>\"the land and the building on it, which you will own fully for the price you pay, must be conveyed by a deed recorded with the Sub-Registrar\"</i>.</p>",
      qs: [
        { q: "Identify the legal concept in each quote. Quote the lines and explain each.", m: 4, type: "Identify + quote + explain", c: "reg", ans: "SA/GPA/Will transaction — no title (Suraj Lamp); sale of immovable property by registered instrument (s.54)", keys: ["gpa", "power of attorney", "suraj"], alt: "registered",
          hint: "GPA ≠ title · sale needs registration.",
          points: [{ p: "<b>SA/GPA/Will transaction</b> identified, with the quote about keys, power of attorney and will", m: 1, k: ["gpa", "power of attorney", "sa/gpa", "will"] }, { p: "Explanation: does not transfer ownership — Suraj Lamp v. State of Haryana (SC, 2011)", m: 1, k: ["suraj", "not transfer", "no title", "2011"] }, { p: "<b>Sale of immovable property (s.54)</b> identified, with the quote about the Sub-Registrar", m: 1, k: ["sale", "54"] }, { p: "Explanation: ownership for a price; value ₹100 or more needs a registered instrument (s.17 Registration Act)", m: 1, k: ["100", "register", "17"] }],
          structure: ["Quote 1: concept, quote, explanation.", "Quote 2: concept, quote, explanation."],
          model: "<p>(i) <b>SA/GPA/Will transaction</b>: <i>\"you don't need to pay stamp duty — take the keys, a power of attorney and a will, and the flat is yours\"</i>. In <b>Suraj Lamp & Industries v. State of Haryana</b> (SC, 2011) the Court held such deals <b>do not transfer ownership</b>; a GPA only lets the holder act for the owner.</p><p>(ii) <b>Sale (s.54 TPA)</b>: <i>\"the land and the building on it, which you will own fully for the price you pay, must be conveyed by a deed recorded with the Sub-Registrar\"</i>. A sale passes ownership for a price; for immovable property of <b>₹100 or more</b> it needs a <b>registered instrument</b> (s.54; s.17 Registration Act, 1908).</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "kinds", q: "Under s.3 TPA, immovable property does NOT include:", o: ["Standing timber", "A building", "Land", "A right of way"], a: 0, hint: "Timber, crops, grass.", why: "<b>Standing timber</b>, growing crops and grass are excluded." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "own", q: "Physical control over a thing is called:", o: ["Corpus", "Animus", "Title", "Easement"], a: 0, hint: "Body.", why: "<b>Corpus</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "transfer", q: "Transfer of property under s.5 TPA is between:", o: ["Living persons", "A living and a dead person", "Only the State", "Only individuals"], a: 0, hint: "Inter vivos.", why: "<b>Living persons</b> (companies included)." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "sale", q: "Transfer of ownership for a price is:", o: ["Sale", "Lease", "Mortgage", "Gift"], a: 0, hint: "s.54.", why: "<b>Sale</b> (s.54)." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "mort", q: "In a mortgage, the lender is called the:", o: ["Mortgagee", "Mortgagor", "Lessor", "Donee"], a: 0, hint: "-ee receives.", why: "<b>Mortgagee</b>; the borrower is the mortgagor." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "reg", q: "Suraj Lamp & Industries v. State of Haryana (2011) dealt with:", o: ["SA/GPA/Will transactions", "Gifts to minors", "Leases of shops", "Copyright"], a: 0, hint: "GPA sales.", why: "<b>SA/GPA/Will</b> transfers." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "gift", q: "A gift of immovable property must be:", o: ["By registered instrument attested by at least two witnesses", "Oral with delivery", "By a GPA", "By a will"], a: 0, hint: "s.123.", why: "<b>Registered, signed, two witnesses</b> (s.123)." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "nontr", q: "Which of these CAN be transferred under s.6?", o: ["A house the transferor now owns", "A public office", "A mere right to sue", "A chance of inheriting"], a: 0, hint: "Existing property.", why: "Existing property is transferable; the others are barred." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "reg", q: "A General Power of Attorney does not make the attorney the owner of a flat.", r: "Immovable property can be transferred only by a registered deed of conveyance.", a: 0, hint: "Suraj Lamp.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "own", q: "A tenant possesses the rented flat.", r: "A landlord can never own property that someone else possesses.", a: 2, hint: "They can split.", why: "A is true; R is false." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "transfer", q: "A house passing to a grandson under his grandfather's will is governed by s.5 TPA.", r: "The TPA governs transfers between living persons.", a: 3, hint: "Succession.", why: "A is false (succession law); R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "own", q: "Ownership and possession always go together.", a: false, hint: "Landlord–tenant.", why: "False: they can be <b>split</b>." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "kinds", q: "Shares in a company are intangible property.", a: true, hint: "Cannot touch.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "mort", q: "In a lease, ownership passes to the lessee.", a: false, hint: "Right to enjoy.", why: "False: ownership stays with the <b>lessor</b>." },
    { id: "q15", t: "match", d: "E", m: 4, c: "sale", q: "Match the mode with its section.", pairs: [["Sale", "s.54"], ["Mortgage", "s.58"], ["Lease", "s.105"], ["Gift", "s.122"]], hint: "SMLEG.", why: "Sections of the TPA." },
    { id: "q16", t: "match", d: "M", m: 4, c: "sale", q: "Match the mode with its consideration.", pairs: [["Sale", "Price in money"], ["Lease", "Rent or premium"], ["Exchange", "Another property"], ["Gift", "None"]], hint: "What is given back.", why: "Consideration in each mode." },
    { id: "q17", t: "match", d: "M", m: 4, c: "own", q: "Match the situation with who has possession.", pairs: [["Flat on rent", "Tenant"], ["Gold pledged for a loan", "Pledgee (lender)"], ["Wallet found on the road", "Finder"], ["Book lent to a friend", "Friend"]], hint: "Who holds it.", why: "Ownership stays with the original owner each time." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "transfer", q: "The Transfer of Property Act was passed in ______.", acc: ["1882"], hint: "19th century.", why: "<b>1882</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "reg", q: "A sale of immovable property worth ₹______ or more needs a registered instrument.", acc: ["100", "₹100"], hint: "Three digits.", why: "<b>₹100</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "nontr", q: "A mere chance of inheriting is called spes ______.", acc: ["successionis"], hint: "S…", why: "<b>Spes successionis</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "own", q: "Intention to possess is called ______.", acc: ["animus"], hint: "A…", why: "<b>Animus</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "reg", q: "Which Act requires registration of many transfers of immovable property?", acc: ["registration act", "registration act 1908", "registration act, 1908"], hint: "1908.", why: "<b>Registration Act, 1908</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "sale", q: "Which section of the TPA deals with exchange?", acc: ["118", "s.118", "section 118"], hint: "Above 100.", why: "<b>Section 118</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "gift", q: "Explain the essentials of a valid gift.", hint: "Existing, free, accepted, registered.", why: "", points: [{ p: "Existing movable or immovable property, transferred voluntarily and without consideration (s.122)", m: 1, k: ["existing", "voluntar", "without consideration", "no consideration"] }, { p: "Accepted by the donee during the donor's lifetime", m: 1, k: ["accept", "lifetime"] }, { p: "Immovable: registered instrument, signed, attested by two witnesses (s.123)", m: 1, k: ["register", "two witnesses", "123"] }], model: "<p>(i) The property must be <b>existing</b>, and it must be transferred <b>voluntarily and without consideration</b> (s.122).</p><p>(ii) The donee must <b>accept</b> it during the <b>donor's lifetime</b>; otherwise the gift is void.</p><p>(iii) A gift of immovable property needs a <b>registered instrument</b>, signed by the donor and <b>attested by at least two witnesses</b> (s.123).</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "transfer", q: "Define transfer of property under s.5 TPA and state its key features.", hint: "Living, present/future.", why: "", points: [{ p: "Act by which a living person conveys property to other living persons, or to himself and others", m: 1, k: ["living person", "convey"] }, { p: "In present or in future", m: 1, k: ["present", "future"] }, { p: "Company/association counts; inter vivos only — not succession", m: 1, k: ["company", "inter vivos", "succession", "will"] }], model: "<p>(i) <b>s.5</b>: an act by which a <b>living person conveys property</b> to one or more other living persons, or to himself and others.</p><p>(ii) The transfer may be <b>in present or in future</b>.</p><p>(iii) A <b>company or association</b> counts as a living person; transfers are <b>inter vivos</b>, so property passing by will or inheritance is outside the TPA.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "mort", q: "Distinguish between sale and lease (four points).", hint: "What passes, consideration, duration, section.", why: "", points: [{ p: "Sale passes ownership; lease passes only a right to enjoy", m: 1, k: ["ownership", "right to enjoy"] }, { p: "Consideration: price vs rent or premium", m: 1, k: ["price", "rent"] }, { p: "Duration: permanent vs for a certain period", m: 1, k: ["permanent", "period", "time"] }, { p: "Sections: s.54 vs s.105; seller vs lessor/lessee", m: 1, k: ["54", "105"] }], model: "<p>(i) <b>What passes</b>: sale transfers <b>ownership</b>; lease transfers only a <b>right to enjoy</b>.</p><p>(ii) <b>Consideration</b>: a <b>price</b> in sale; <b>rent or premium</b> in lease.</p><p>(iii) <b>Duration</b>: a sale is permanent; a lease is for a <b>certain period</b>, after which possession returns.</p><p>(iv) <b>Section</b>: sale <b>s.54</b>; lease <b>s.105</b>; in a lease ownership stays with the <b>lessor</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "own", q: "Distinguish between ownership and possession (four points).", hint: "Nature, elements, duration, transfer.", why: "", points: [{ p: "Nature: legal right (de jure) vs physical fact (de facto)", m: 1, k: ["de jure", "de facto", "legal right", "fact"] }, { p: "Elements: title recognised by law vs corpus + animus", m: 1, k: ["title", "corpus", "animus"] }, { p: "Duration: lasts until transferred vs can be temporary", m: 1, k: ["temporary", "until"] }, { p: "Transfer: by sale/gift vs by delivery; example landlord vs tenant", m: 1, k: ["delivery", "landlord", "tenant"] }], model: "<p>(i) <b>Nature</b>: ownership is a <b>legal right</b> (de jure); possession is a <b>physical fact</b> (de facto).</p><p>(ii) <b>Elements</b>: ownership is a title recognised by law; possession needs <b>corpus + animus</b>.</p><p>(iii) <b>Duration</b>: ownership lasts until transferred or lost; possession can be <b>temporary</b>.</p><p>(iv) <b>Transfer</b>: ownership passes by sale, gift etc.; possession by <b>delivery</b>. Example: the landlord owns, the tenant possesses.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "sale", q: "Explain the modes of transfer of property under the Transfer of Property Act, 1882.", hint: "SMLEG + registration.", why: "", points: [{ p: "Sale s.54: ownership for a price; immovable ₹100+ registered", m: 1, k: ["sale", "54", "price"] }, { p: "Mortgage s.58: interest in immovable property to secure a loan", m: 1, k: ["mortgage", "58", "loan"] }, { p: "Lease s.105: right to enjoy for a period, for rent", m: 1, k: ["lease", "105", "rent"] }, { p: "Exchange s.118: ownership for ownership", m: 1, k: ["exchange", "118"] }, { p: "Gift s.122: ownership without consideration, accepted in donor's lifetime", m: 1, k: ["gift", "122", "without consideration"] }, { p: "Registration: immovable gift by registered instrument (s.123); Suraj Lamp — no registered deed, no title", m: 1, k: ["123", "register", "suraj"] }], model: "<p>The TPA lays down five main modes (<b>SMLEG</b>):</p><p>(i) <b>Sale (s.54)</b>: transfer of ownership for a price; immovable property of ₹100 or more needs a registered instrument.</p><p>(ii) <b>Mortgage (s.58)</b>: transfer of an interest in specific immovable property to secure a loan; the mortgagor borrows, the mortgagee lends.</p><p>(iii) <b>Lease (s.105)</b>: transfer of a right to enjoy property for a certain time, for rent or premium; ownership stays with the lessor.</p><p>(iv) <b>Exchange (s.118)</b>: ownership of one thing for ownership of another.</p><p>(v) <b>Gift (s.122)</b>: existing property transferred voluntarily without consideration and accepted in the donor's lifetime; an immovable gift needs a registered deed attested by two witnesses (s.123).</p><p>As held in <b>Suraj Lamp</b> (SC, 2011), immovable property passes only by a <b>registered deed</b>; SA/GPA/Will deals do not give title.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "nontr", q: "A tehsildar agrees to transfer his post and salary to his nephew. The transfer is:", o: ["Barred — public office (s.6)", "Valid sale", "Valid gift", "A lease"], a: 0, hint: "SPERM-RIP.", why: "A <b>public office</b> cannot be transferred." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "reg", q: "Mohit paid ₹45 lakh for a flat and got keys, a GPA and a will. The seller later sold it to Pooja by a registered deed. Who owns the flat?", o: ["Pooja", "Mohit", "Both jointly", "The seller still"], a: 0, hint: "Registered deed.", why: "<b>Pooja</b> — only a registered conveyance gives title (Suraj Lamp)." },
    { id: "q31", t: "case", d: "E", m: 1, c: "gift", passage: "Arjun, out of love, transfers his flat to his son Kabir without any payment. Kabir accepts at once. A deed is signed by Arjun, attested by two witnesses and registered.", q: "Which mode of transfer is this?", o: ["Gift", "Sale", "Exchange", "Lease"], a: 0, hint: "No consideration.", why: "<b>Gift</b> (s.122)." },
    { id: "q32", t: "case", d: "M", m: 1, c: "gift", passage: "Same situation.", q: "Which section requires the deed to be registered and attested?", o: ["s.123", "s.54", "s.105", "s.5"], a: 0, hint: "Right after 122.", why: "<b>s.123</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "gift", passage: "Same situation.", q: "What would make this gift void?", o: ["Kabir accepting only after Arjun's death", "The flat being worth over ₹100", "Two witnesses attesting", "Registration"], a: 0, hint: "Timing.", why: "Acceptance must be in the <b>donor's lifetime</b>." },
    { id: "q34", t: "st2", d: "E", m: 1, c: "kinds", q: "Read the statements about kinds of property.", s1: "A copyright is intangible property.", s2: "Land is immovable property.", a: 0, hint: "Basics.", why: "Both are true." },
    { id: "q35", t: "st2", d: "M", m: 1, c: "transfer", q: "Read the statements about transfer.", s1: "A company cannot be a party to a transfer under s.5.", s2: "A mere right to sue can be freely transferred.", a: 1, hint: "s.5, s.6.", why: "Both are false: a company counts as a living person, and a mere right to sue is barred by s.6." },
    { id: "q36", t: "st2", d: "C", m: 1, c: "mort", q: "Read the statements about mortgage and lease.", s1: "A mortgage transfers full ownership to the bank.", s2: "In a lease, ownership stays with the lessor.", a: 3, hint: "Interest vs ownership.", why: "Statement I is false (only an <b>interest</b> passes). Statement II is true." },
    { id: "q37", t: "seq", d: "M", m: 1, c: "transfer", q: "Arrange the chapter's journey in order.", items: ["Meaning and kinds of property", "Ownership and possession", "Transfer of property (ss.5–6)", "Modes of transfer"], hint: "Property → ownership → transfer → modes.", why: "Property → ownership → transfer → five modes." },
    { id: "q38", t: "seq", d: "C", m: 1, c: "reg", q: "Arrange the steps for a valid sale of a flat worth ₹50 lakh.", items: ["Agree on the price", "Prepare the sale deed", "Execute (sign) the deed", "Register it with the Sub-Registrar"], hint: "Registration last.", why: "Registration gives the deed legal effect." },
    { id: "q39", t: "pic", d: "E", m: 1, c: "own", svg: `<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two figures beside a flat. Figure X holds a scroll marked Title. Figure Y stands inside the flat holding the keys."><rect width="560" height="240" fill="#f6f8ff"/><rect x="200" y="50" width="160" height="150" fill="#ffe3b3" stroke="#333" stroke-width="2"/><path d="M190 55 L280 10 L370 55 Z" fill="#e57373" stroke="#333" stroke-width="2"/><rect x="262" y="140" width="36" height="60" fill="#9fd0ff" stroke="#333" stroke-width="2"/><g stroke="#333" stroke-width="3" fill="none" stroke-linecap="round"><circle cx="90" cy="95" r="16" fill="#c9f0c0"/><path d="M90 111 L90 170 M90 170 L76 210 M90 170 L104 210 M90 128 L120 118"/><circle cx="280" cy="80" r="12" fill="#ffd27a"/><path d="M280 92 L280 125 M280 105 L300 96"/></g><rect x="118" y="100" width="44" height="30" rx="4" fill="#fff" stroke="#333" stroke-width="2"/><text x="140" y="120" font-family="Arial" font-size="11" font-weight="800" text-anchor="middle">Title</text><text x="308" y="96" font-size="18">🔑</text><g font-family="Arial" font-size="15" font-weight="800" text-anchor="middle"><text x="90" y="232">X</text><text x="420" y="110">Y (inside)</text></g></svg>`, cap: "A flat, X with the title document, Y living inside with the keys", q: "If Y pays rent to X, what does each have?", o: ["X ownership; Y possession", "X possession; Y ownership", "Both ownership", "Neither has any right"], a: 0, hint: "Landlord–tenant.", why: "X (landlord) has <b>ownership</b>; Y (tenant) has <b>possession</b>." },
    { id: "q40", t: "pic", d: "M", m: 1, c: "reg", svg: `<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two paths to a flat. Path A: three papers labelled Sale Agreement, GPA and Will, ending in a red cross. Path B: one paper labelled Registered sale deed with a Sub-Registrar stamp, ending in a green tick."><rect width="560" height="240" fill="#f6f8ff"/><g stroke="#333" stroke-width="2"><rect x="15" y="15" width="255" height="210" rx="10" fill="#ffe9e9"/><rect x="290" y="15" width="255" height="210" rx="10" fill="#e9f8e5"/></g><g font-family="Arial" font-size="15" font-weight="800" text-anchor="middle"><text x="142" y="40">Path A</text><text x="417" y="40">Path B</text></g><g stroke="#333" stroke-width="1.5" fill="#fff"><rect x="30" y="60" width="70" height="80" rx="4"/><rect x="107" y="60" width="70" height="80" rx="4"/><rect x="184" y="60" width="70" height="80" rx="4"/><rect x="350" y="55" width="134" height="100" rx="4"/></g><g font-family="Arial" font-size="11" font-weight="700" text-anchor="middle"><text x="65" y="95">Sale</text><text x="65" y="110">Agreement</text><text x="142" y="103">GPA</text><text x="219" y="103">Will</text><text x="417" y="85">Registered</text><text x="417" y="100">sale deed</text></g><circle cx="455" cy="130" r="18" fill="#cfe3ff" stroke="#2F6BFF" stroke-width="2"/><text x="455" y="134" font-family="Arial" font-size="8" font-weight="800" text-anchor="middle" fill="#2F6BFF">SUB-REG</text><text x="142" y="195" font-size="34" text-anchor="middle" fill="#c62828" font-family="Arial" font-weight="800">✗</text><text x="417" y="200" font-size="34" text-anchor="middle" fill="#1a7f37" font-family="Arial" font-weight="800">✓</text></svg>`, cap: "Two ways people try to buy a flat", q: "Why does Path A fail to make the buyer the owner?", o: ["Only a registered deed of conveyance transfers title (Suraj Lamp)", "A will is never valid", "GPAs are illegal documents", "The price was too low"], a: 0, hint: "Suraj Lamp, 2011.", why: "SA/GPA/Will deals <b>do not transfer ownership</b>; Path B does." },
    { id: "q41", t: "mcq", d: "M", m: 1, c: "nontr", q: "Which of these cannot be transferred under s.6 TPA?", list: ["Spes successionis", "A public office", "A flat the transferor owns", "A mere right to sue"], o: ["(i), (ii) and (iv)", "(i) and (iii)", "(iii) only", "All of these"], a: 0, hint: "SPERM-RIP.", why: "An owned flat is <b>transferable</b>." },
    { id: "q42", t: "mcq", d: "C", m: 1, c: "kinds", q: "Which of the following is <b>NOT</b> immovable property under the TPA?", o: ["Growing crops", "A house", "A plot of land", "A right of way over land"], a: 0, hint: "s.3.", why: "<b>Growing crops</b> are excluded by s.3." },
    { id: "q43", t: "sa4", d: "M", m: 4, any: 4, c: "nontr", q: "State any four kinds of property that cannot be transferred under s.6 of the TPA.", hint: "SPERM-RIP.", why: "", points: [{ p: "Spes successionis — chance of inheriting", m: 1, k: ["spes", "inherit"] }, { p: "Certain pensions", m: 1, k: ["pension"] }, { p: "Easement apart from the dominant land", m: 1, k: ["easement"] }, { p: "Mere right of re-entry", m: 1, k: ["re-entry"] }, { p: "Right to future maintenance", m: 1, k: ["maintenance"] }, { p: "Mere right to sue", m: 1, k: ["right to sue"] }, { p: "Interest restricted to the owner personally", m: 1, k: ["personal"] }, { p: "Public office or salary of a public officer", m: 1, k: ["public office", "salary"] }], model: "<p>(i) <b>Spes successionis</b> — a mere chance of inheriting.</p><p>(ii) A <b>mere right to sue</b>.</p><p>(iii) A <b>public office</b> or the salary of a public officer.</p><p>(iv) A right to <b>future maintenance</b>. (Also: certain pensions, an easement apart from the dominant land, a mere right of re-entry, an interest restricted to the owner personally.)</p>" }
  ],
  find: {
    mcq: [
      { s: "Rights enforceable against the whole world.", o: ["Right in rem", "Right to sue", "Easement", "Lease"], a: 0, c: "prop", d: "E", why: "<b>Right in rem</b>." },
      { s: "A song you composed.", o: ["Intangible property", "Immovable property", "Not property", "Tangible property"], a: 0, c: "prop", d: "M", why: "<b>Copyright — intangible</b>." },
      { s: "A building attached to the earth.", o: ["Immovable", "Movable", "Intangible", "Incorporeal"], a: 0, c: "kinds", d: "E", why: "<b>Immovable</b>." },
      { s: "Grass growing on a field.", o: ["Not immovable under s.3", "Immovable", "Public office", "Easement"], a: 0, c: "kinds", d: "C", why: "<b>s.3 exclusion</b>." },
      { s: "Landlord's legal right over a flat.", o: ["Ownership", "Possession", "Mortgage", "Gift"], a: 0, c: "own", d: "E", why: "<b>De jure</b>." },
      { s: "Physical control plus intention.", o: ["Possession", "Ownership", "Registration", "Exchange"], a: 0, c: "own", d: "M", why: "<b>Corpus + animus</b>." },
      { s: "Living person conveys property to another.", o: ["Transfer (s.5)", "Succession", "Will", "Partition"], a: 0, c: "transfer", d: "E", why: "<b>s.5</b>." },
      { s: "House left by will.", o: ["Succession law, not TPA", "Sale", "Gift", "Mortgage"], a: 0, c: "transfer", d: "M", why: "<b>Not inter vivos</b>." },
      { s: "Selling a future inheritance.", o: ["Spes successionis — barred", "Valid sale", "Lease", "Exchange"], a: 0, c: "nontr", d: "E", why: "<b>s.6</b>." },
      { s: "Assigning a mere claim for damages.", o: ["Mere right to sue — barred", "Valid gift", "Mortgage", "Lease"], a: 0, c: "nontr", d: "C", why: "<b>s.6</b>." },
      { s: "Deed recorded with the Sub-Registrar.", o: ["Registration", "Possession", "Pledge", "Easement"], a: 0, c: "reg", d: "E", why: "<b>Registration</b>." },
      { s: "Keys, GPA and will instead of a sale deed.", o: ["No title — Suraj Lamp", "Valid sale", "Valid gift", "Lease"], a: 0, c: "reg", d: "M", why: "<b>SA/GPA/Will</b>." },
      { s: "Plot sold for ₹25 lakh by registered deed.", o: ["Sale", "Lease", "Mortgage", "Gift"], a: 0, c: "sale", d: "E", why: "<b>s.54</b>." },
      { s: "House pledged for a home loan.", o: ["Mortgage", "Sale", "Gift", "Exchange"], a: 0, c: "mort", d: "E", why: "<b>s.58</b>." },
      { s: "Shop rented for 3 years.", o: ["Lease", "Sale", "Exchange", "Gift"], a: 0, c: "mort", d: "M", why: "<b>s.105</b>." },
      { s: "Flat given to a daughter free.", o: ["Gift", "Sale", "Lease", "Mortgage"], a: 0, c: "gift", d: "M", why: "<b>s.122</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Standing timber excluded.", "Kinds of property", "kinds"], ["Corpus and animus.", "Ownership and possession", "own"], ["Inter vivos.", "Transfer of property (s.5)", "transfer"], ["SPERM-RIP.", "What cannot be transferred (s.6)", "nontr"], ["Suraj Lamp.", "Registration and title", "reg"], ["Accepted in donor's lifetime.", "Gift", "gift"]] }
    ],
    wrong: [
      { stmts: ["Land is immovable.", "A phone is movable.", "Standing timber is immovable under s.3.", "Shares are intangible."], a: 2, c: "kinds", why: "s.3 <b>excludes</b> standing timber." },
      { stmts: ["A company can transfer property.", "A will is governed by the TPA.", "s.6 bars a mere right to sue.", "Transfer may be in present or future."], a: 1, c: "transfer", why: "A will is <b>succession law</b>." },
      { stmts: ["Sale passes ownership.", "Mortgage secures a loan.", "Lease passes ownership to the lessee.", "Exchange swaps ownership."], a: 2, c: "mort", why: "Lease passes only a <b>right to enjoy</b>." }
    ],
    para: [
      { target: "Registration and title", c: "reg", sents: ["The colony had wide roads.", "The court held that a buyer holding only an agreement, a power of attorney and a will had no title to the flat.", "Neighbours were friendly.", "The lift was new."], a: 1, why: "<b>Suraj Lamp</b>." },
      { target: "Ownership and possession", c: "own", sents: ["It was a sunny morning.", "The car stayed in Ravi's name while it sat at the service centre for a week.", "The mechanic wore blue.", "Tea was served."], a: 1, why: "<b>Owner keeps title; centre possesses</b>." },
      { target: "Gift", c: "gift", sents: ["The family gathered for Diwali.", "The grandmother transferred her house to her grandson without payment, and he accepted it the same day by a registered deed.", "Sweets were shared.", "Lamps were lit."], a: 1, why: "<b>Gift</b>." }
    ],
    explain: [
      { s: "A GPA holder is not the owner.", o: ["Only a registered conveyance transfers title", "GPAs are always forged", "He paid too little", "He is a minor"], a: 0, c: "reg", why: "<b>Suraj Lamp</b>." },
      { s: "Selling a future inheritance is invalid.", o: ["Spes successionis is barred by s.6", "Sales need two witnesses", "Wills are illegal", "Land cannot be sold"], a: 0, c: "nontr", why: "<b>s.6</b>." },
      { s: "The tenant can stay but cannot sell the flat.", o: ["Lease gives only a right to enjoy", "Tenants are minors", "Flats are movable", "Rent is a gift"], a: 0, c: "mort", why: "<b>Lessor keeps ownership</b>." },
      { s: "A gift failed though registered.", o: ["Not accepted in the donor's lifetime", "It was free", "Two witnesses signed", "It was immovable"], a: 0, c: "gift", why: "<b>s.122</b>." }
    ]
  },
  anims: [
    { id: "a1", t: "What is property?", icon: "🏠", scenes: [
      { k: "title", h: "Law of Property", sub: "Kinds, ownership, transfer", say: "Property is anything a person can own, with rights enforceable against the whole world." },
      { k: "hub", h: "Kinds of property", center: "Property", items: [{ t: "Immovable: land" }, { t: "Movable: bike" }, { t: "Tangible: phone" }, { t: "Intangible: copyright" }], say: "Property is movable or immovable, tangible or intangible." } ] },
    { id: "a2", t: "Owning vs holding", icon: "🔑", scenes: [
      { k: "compare", h: "Ownership vs possession", left: { h: "Ownership", items: ["Legal right", "De jure", "Landlord"] }, right: { h: "Possession", items: ["Physical control", "Corpus + animus", "Tenant"] }, say: "Ownership is the right; possession is control — and they can be split." } ] },
    { id: "a3", t: "Transfer rules", icon: "📜", scenes: [
      { k: "flow", h: "A valid transfer", items: [{ t: "Living transferor", s: "s.5" }, { t: "Transferable property", s: "s.6" }, { t: "Registered deed", s: "₹100+" }, { t: "Title passes" }], say: "A living person transfers transferable property, by a registered deed where needed." },
      { k: "quote", h: "No registered deed,<br>no title.", icon: "⚖️", say: "Suraj Lamp versus State of Haryana, Supreme Court, 2011." } ] },
    { id: "a4", t: "SMLEG", icon: "🔁", scenes: [
      { k: "bullets", h: "Five modes of transfer", items: [{ i: "💰", t: "Sale s.54", s: "Ownership for a price" }, { i: "🏦", t: "Mortgage s.58", s: "Interest to secure a loan" }, { i: "🔑", t: "Lease s.105", s: "Right to enjoy, for rent" }, { i: "🔁", t: "Exchange s.118", s: "Ownership for ownership" }, { i: "🎁", t: "Gift s.122", s: "Ownership for nothing" }], say: "Sale, mortgage, lease, exchange and gift." } ] },
    { id: "a5", t: "A valid gift", icon: "🎁", scenes: [
      { k: "pyramid", h: "Gift checklist", items: [{ t: "Registered", s: "Immovable, 2 witnesses" }, { t: "Accepted", s: "In donor's lifetime" }, { t: "Free", s: "No consideration" }, { t: "Existing property", s: "Not a future hope" }], say: "Existing property, given free, accepted in the donor's lifetime, and registered if immovable." } ] }
  ]
});
