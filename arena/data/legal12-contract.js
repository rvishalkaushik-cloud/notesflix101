/* Revision Arena · Class XII Legal Studies · Unit 3A · Law of Contract (Indian Contract Act, 1872; Specific Relief Act, 1963 as amended in 2018). Facts follow the site's own Part 1–3 notes; real cases only as cited there. */
NFArena.register({
  id: "legal12-contract", cls: "XII", subject: "Legal Studies", unit: "Unit 3A · Law of Contract", num: "3A",
  title: "Law of Contract",
  tagline: "Agreement and contract, offer and acceptance, the Section 10 essentials, capacity, free consent and consideration, void and voidable agreements, discharge and remedies for breach.",
  notesLink: "../#legal12-contract",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Legal Studies hard: about 4 pages. Essentials of a contract, offer and acceptance, consideration, free consent and remedies as clue tables, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.", url:"print/legal12-contract-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: Contract Act sections, landmark cases, free consent, minor's agreements, breach and remedies, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/legal12-contract-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    agree: { n: "Agreement and contract", s: "form" },
    offer: { n: "Offer and invitation to offer", s: "form" },
    accept: { n: "Acceptance and its communication", s: "form" },
    ess: { n: "Essentials of a valid contract (s.10)", s: "ess" },
    cap: { n: "Capacity to contract", s: "ess" },
    consent: { n: "Free consent", s: "consent" },
    consid: { n: "Consideration", s: "consent" },
    void: { n: "Void, voidable and illegal agreements", s: "consent" },
    disch: { n: "Discharge of contract", s: "end" },
    remedy: { n: "Breach and remedies", s: "end" }
  },
  overview: {
    text: "The <b>Indian Contract Act, 1872</b> (still in force) decides when a promise becomes one a court will enforce. <b>Offer + acceptance = agreement</b>; an <b>agreement enforceable by law is a contract</b> (s.2(h)). Section 10 lists the gates: <b>free consent of competent parties, lawful consideration, lawful object</b>, not declared void. A contract ends by performance, agreement, impossibility, lapse of time, law or <b>breach</b> — and breach brings remedies such as damages (s.73) and specific performance.",
    points: [
      "s.2(h): contract = agreement enforceable by law; s.2(e): agreement = promises forming consideration for each other.",
      "s.4: acceptance by post binds the proposer when posted; the acceptor when it reaches the proposer.",
      "Mohori Bibee v. Dharmodas Ghose (PC, 1903): a minor's agreement is void ab initio.",
      "Since 1 October 2018, specific performance shall be enforced by the court, subject to the Act's bars."
    ],
    map: {
      center: "Law of Contract",
      branches: [
        { t: "Formation", c: ["Offer s.2(a)", "Acceptance s.2(b)", "Communication s.4"] },
        { t: "Validity", c: ["s.10 gates", "Capacity s.11", "Free consent s.14", "Consideration s.2(d)"] },
        { t: "Kinds", c: ["Valid", "Void", "Voidable", "Illegal"] },
        { t: "End", c: ["Discharge", "Frustration s.56", "Damages s.73", "Specific performance"] }
      ]
    }
  },
  sections: [
    {
      id: "form", title: "Making a contract", sub: "Agreement, offer, acceptance", icon: "🤝", color: "#2F6BFF",
      quick: [
        "A <b>contract</b> is an <b>agreement enforceable by law</b> (s.2(h)). An <b>agreement</b> is every promise and every set of promises forming consideration for each other (s.2(e)). So <b>all contracts are agreements, but all agreements are not contracts</b> — a promise to go for a movie is a social agreement, not a contract.",
        "<b>Offer / proposal</b> (s.2(a)): when one person signifies to another his willingness to do or abstain from doing anything, with a view to obtaining that person's assent. It must intend legal relations, have definite terms and be communicated; it may be express or implied (s.9).",
        "An <b>invitation to offer</b> is not an offer: price tags, menus, catalogues, tender notices and auction announcements only invite offers. Compare Harvey v Facey (PC, 1893) — a reply stating the lowest price was only information.",
        "Kinds of offer: <b>general</b> (to the public, accepted by doing the act — Carlill v Carbolic Smoke Ball Co., 1893), <b>specific</b>, <b>cross offers</b> (no contract until one is accepted), <b>counter offer</b> (rejects the original) and <b>standing offer</b>.",
        "<b>Acceptance</b> (s.2(b)) must be <b>absolute and unqualified</b> (s.7), in the usual or prescribed manner, <b>communicated</b> (silence is not acceptance), by the offeree, with knowledge of the offer — <b>Lalman Shukla v. Gauri Dutt</b> (Allahabad HC, 1913): a servant who found the boy without knowing of the reward could not claim it.",
        "<b>s.4</b>: communication of acceptance is complete against the proposer when put in course of transmission, and against the acceptor when it comes to the proposer's knowledge. <b>s.5</b>: a proposal may be revoked before acceptance is complete against the proposer; an acceptance before it is complete against the acceptor. For telephone contracts, the contract is made where acceptance is heard — <b>Bhagwandas Goverdhandas Kedia v. Girdharilal Parshottamdas</b> (SC, 1966)."
      ],
      cards: [
        { t: "Path hook", tag: "hook", b: "<p><b>“Proposal → accepted → promise → agreement → contract (if enforceable).”</b></p>" }
      ],
      exam: ["“All contracts are agreements but all agreements are not contracts.” Explain.", "State the rules of a valid acceptance."]
    },
    {
      id: "ess", title: "Section 10 gates", sub: "Essentials and capacity", icon: "🚪", color: "#12B5A6",
      quick: [
        "<b>s.10</b>: all agreements are contracts if made by the <b>free consent</b> of <b>competent parties</b>, for a <b>lawful consideration</b> and with a <b>lawful object</b>, and not expressly declared void.",
        "Essentials: offer and acceptance; <b>intention to create legal relations</b> (domestic and social arrangements are presumed not to be binding — compare Balfour v Balfour, 1919); free consent; capacity; lawful consideration; lawful object (s.23); not expressly declared void; <b>certainty</b> (s.29) and <b>possibility</b> of performance (s.56); legal formalities where required.",
        "<b>Capacity (s.11)</b>: every person is competent who is of the <b>age of majority</b>, of <b>sound mind</b> (s.12) and <b>not disqualified</b> by any law. A minor is a person below 18.",
        "<b>Mohori Bibee v. Dharmodas Ghose</b> (Privy Council, 1903): a minor mortgaged his house for a ₹20,000 loan; the lender's agent knew he was a minor. Held: an agreement with a minor is <b>void ab initio</b>; the minor need not repay, and estoppel did not apply.",
        "A minor cannot ratify the agreement on becoming major, but can be a beneficiary. A person who supplies <b>necessaries</b> to a minor is reimbursed from the <b>minor's property</b>, not personally (s.68). A person of unsound mind may contract during a lucid interval."
      ],
      cards: [
        { t: "Gates hook", tag: "hook", b: "<p><b>“Only Intelligent Children Find Clever Legal Clues”</b> — Offer, Intention, Capacity, Free consent, Consideration, Lawful object, Certainty.</p>" }
      ],
      exam: ["Discuss the essentials of a valid contract under Section 10.", "State the principle laid down in Mohori Bibee v. Dharmodas Ghose."]
    },
    {
      id: "consent", title: "Consent and consideration", sub: "The yes and the price", icon: "⚖️", color: "#7B4DFF",
      quick: [
        "<b>Consent</b> (s.13): agreeing upon the same thing in the same sense. It is <b>free</b> (s.14) when not caused by <b>coercion</b> (s.15 — an act forbidden by the criminal law, now read as the BNS, 2023, or unlawful detention of property), <b>undue influence</b> (s.16), <b>fraud</b> (s.17 — a knowing lie), <b>misrepresentation</b> (s.18 — an innocent false statement) or <b>mistake</b>.",
        "Effect: coercion, fraud, misrepresentation → <b>voidable</b> at the option of the victim (s.19); undue influence → voidable (s.19A). Mistake of fact by <b>both</b> parties about an essential fact → <b>void</b> (s.20); mistake by one party → not voidable (s.22); mistake of Indian law → no excuse (s.21).",
        "<b>Consideration</b> (s.2(d)): something done, abstained from or promised <b>at the desire of the promisor</b>, by the <b>promisee or any other person</b>. It may be past, present or future; it need not be adequate but must be real and lawful.",
        "<b>Chinnaya v. Ramayya</b> (Madras HC, 1882): a mother gifted property to her daughter on condition she pay an annuity to the mother's sister; the daughter promised in writing. Held: consideration can move from a third person, so the sister could sue. A service done without the promisor's desire is not consideration (Durga Prasad v. Baldeo, Allahabad, 1880).",
        "<b>s.25</b>: an agreement without consideration is void, except (1) a written, registered promise out of <b>natural love and affection</b> between near relatives, (2) a promise to compensate for <b>past voluntary service</b>, (3) a written, signed promise to pay a <b>time-barred debt</b>.",
        "<b>Void</b> (s.2(g)): not enforceable by law. <b>Voidable</b> (s.2(i)): enforceable at the option of one party. Expressly void: restraint of marriage (s.26), trade (s.27), legal proceedings (s.28), uncertain (s.29), wagering (s.30), impossible acts (s.56). <b>Every illegal agreement is void, but every void agreement is not illegal.</b>"
      ],
      cards: [
        { t: "Consent hook", tag: "hook", b: "<p><b>“CUFMM”</b> — Coercion, Undue influence, Fraud, Misrepresentation, Mistake. <b>“LPT”</b> — s.25 exceptions: Love, Past help, Time-barred debt.</p>" }
      ],
      exam: ["Explain the factors that vitiate free consent and their effect.", "Explain the essentials of valid consideration with a case."]
    },
    {
      id: "end", title: "How contracts end", sub: "Types and discharge", icon: "🏁", color: "#FF8A1F",
      quick: [
        "Types: by <b>validity</b> (valid, void, voidable, illegal, unenforceable), by <b>formation</b> (express, implied, <b>quasi</b> — obligations imposed by law, ss.68–72, e.g. money paid by mistake must be repaid, s.72 — and <b>e-contracts</b>, recognised by s.10A of the IT Act, 2000) and by <b>performance</b> (executed, executory, unilateral, bilateral). A <b>contingent contract</b> depends on an uncertain collateral event (s.31).",
        "<b>Discharge</b> means the parties are freed from their obligations: by <b>performance</b> (actual or attempted — tender, s.38), <b>agreement</b> (novation, rescission, alteration — s.62; remission — s.63), <b>impossibility</b> (s.56), <b>lapse of time</b> (Limitation Act, 1963), <b>operation of law</b> (death in personal contracts, insolvency, merger) and <b>breach</b> (actual or anticipatory, s.39).",
        "<b>Frustration (s.56)</b>: a contract to do an act which later becomes impossible or unlawful becomes void. In <b>Satyabrata Ghose v. Mugneeram Bangur</b> (SC, 1953), wartime requisition of part of the land only delayed development; “impossible” is used in a <b>practical</b>, not literal sense, and the contract was not frustrated.",
        "Frustration applies to destruction of the subject matter, death or illness in personal service and change of law — <b>not</b> to higher cost, commercial difficulty, strikes or mere delay."
      ],
      cards: [
        { t: "Discharge hook", tag: "hook", b: "<p><b>“PAIL-OB”</b> — Performance, Agreement, Impossibility, Lapse of time, Operation of law, Breach.</p>" }
      ],
      exam: ["State the modes of discharge of a contract.", "Explain the doctrine of frustration with Satyabrata Ghose."]
    },
    {
      id: "remedy", title: "Breach and remedies", sub: "Damages and more", icon: "🛠️", color: "#E0457B",
      quick: [
        "<b>Breach</b> is failure to perform without lawful excuse — <b>actual</b> (on or during performance) or <b>anticipatory</b> (refusal before the due date, s.39).",
        "<b>s.73</b>: the injured party gets compensation for loss which <b>naturally arose in the usual course of things</b>, or which the parties <b>knew, when they made the contract,</b> to be likely — <b>not for remote and indirect loss</b>. This follows Hadley v Baxendale (English, 1854).",
        "Kinds of damages: <b>ordinary</b> (natural loss — market price on breach date minus contract price × quantity), <b>special</b> (loss from special facts told at contract time), <b>nominal</b> (right breached, no real loss), <b>exemplary</b> (rare in contract). <b>s.74</b>: where a sum is named for breach, reasonable compensation not exceeding it. The injured party must <b>mitigate</b> loss.",
        "Remedies: <b>rescission</b> with compensation (s.75); <b>damages</b> (ss.73–74); <b>specific performance</b> under the Specific Relief Act, 1963 — since <b>1 October 2018</b> the court <b>shall</b> enforce it, subject only to the Act's bars (e.g. ss.11(2), 14, 16); <b>injunction</b> to stop breach of a negative promise; <b>quantum meruit</b> — reasonable payment for work done when completion is prevented.",
        "Courts do not force personal service (a painter refusing to paint a portrait) — the remedy there is damages."
      ],
      cards: [
        { t: "Damages hook", tag: "hook", b: "<p><b>“Oh, SNE(eze)!”</b> — Ordinary, Special, Nominal, Exemplary damages. Remote loss → nothing (s.73).</p>" }
      ],
      exam: ["Explain the rule of remoteness of damages under s.73.", "Explain the remedies available for breach of contract."]
    }
  ],
  flashcards: [
    { k: "Contract", c: "agree", q: "Define a contract (s.2(h)).", a: "An agreement enforceable by law." },
    { k: "Agreement", c: "agree", q: "Define an agreement (s.2(e)).", a: "Every promise and every set of promises forming consideration for each other." },
    { k: "Offer", c: "offer", q: "Is a price tag an offer?", a: "No — it is an invitation to offer; the customer makes the offer." },
    { k: "Offer", c: "offer", q: "Which case shows a general offer accepted by doing the act?", a: "Carlill v. Carbolic Smoke Ball Co. (1893)." },
    { k: "Acceptance", c: "accept", q: "Is silence acceptance?", a: "No — acceptance must be communicated." },
    { k: "Acceptance", c: "accept", q: "Principle of Lalman Shukla v. Gauri Dutt (1913)?", a: "Acceptance needs knowledge of the offer; no reward without knowing of it." },
    { k: "Acceptance", c: "accept", q: "Where is a telephone contract made?", a: "Where acceptance is heard by the proposer — Bhagwandas Kedia (SC, 1966)." },
    { k: "Essentials", c: "ess", q: "Which section lists what agreements are contracts?", a: "Section 10." },
    { k: "Capacity", c: "cap", q: "Who is competent to contract (s.11)?", a: "A person of the age of majority, of sound mind, not disqualified by law." },
    { k: "Capacity", c: "cap", q: "Effect of an agreement with a minor?", a: "Void ab initio — Mohori Bibee v. Dharmodas Ghose (1903)." },
    { k: "Consent", c: "consent", q: "Effect of consent caused by fraud?", a: "Voidable at the option of the deceived party (s.19)." },
    { k: "Consent", c: "consent", q: "Effect of a mistake of fact by both parties?", a: "The agreement is void (s.20)." },
    { k: "Consideration", c: "consid", q: "Can consideration move from a third person?", a: "Yes — Chinnaya v. Ramayya (Madras HC, 1882)." },
    { k: "Consideration", c: "consid", q: "Three exceptions in s.25?", a: "Love and affection (written, registered), past voluntary service, time-barred debt (written, signed)." },
    { k: "Void", c: "void", q: "Is every void agreement illegal?", a: "No — every illegal agreement is void, but not every void agreement is illegal." },
    { k: "Discharge", c: "disch", q: "Which section deals with frustration?", a: "Section 56." },
    { k: "Remedy", c: "remedy", q: "What is anticipatory breach?", a: "Refusal to perform before the due date (s.39)." },
    { k: "Remedy", c: "remedy", q: "Since when is specific performance the rule?", a: "Since 1 October 2018 (Specific Relief (Amendment) Act, 2018)." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "The movie promise",
      text: "<p>Tanya promised her friend Ira that she would come to the cinema on Friday. She did not turn up. Ira, upset, wants to sue for the cost of the ticket she bought.</p>",
      qs: [
        { q: "Is there a contract? Give the reason.", m: 2, type: "Agreement vs contract", c: "agree", hint: "Social promise.", points: [{ p: "No contract — only a social agreement", m: 1, k: ["no contract", "social", "agreement only", "not a contract"] }, { p: "No intention to create legal relations, so not enforceable by law", m: 1, k: ["intention", "legal relation", "enforceable"] }], structure: ["Answer, reason."], model: "<p>There is <b>no contract</b>. It is a social agreement with <b>no intention to create legal relations</b>, so it is not enforceable by law (s.2(h)).</p>" },
        { q: "Complete: all contracts are agreements, but ______.", m: 1, type: "Maxim", c: "agree", hint: "Not every agreement.", points: [{ p: "all agreements are not contracts", m: 1, k: ["all agreements are not contracts", "not all agreements"] }], structure: ["One line."], model: "<p>…<b>all agreements are not contracts</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "The ₹4,000 phone",
      text: "<p>Kabir, aged 16, borrowed ₹4,000 from a shopkeeper who knew his age, and signed a promise to repay in a month. He has not repaid.</p>",
      qs: [
        { q: "Can the shopkeeper recover the money from Kabir? Name the case.", m: 2, type: "Minor", c: "cap", hint: "Void ab initio.", points: [{ p: "No — an agreement with a minor is void ab initio (s.11)", m: 1, k: ["no", "void ab initio", "minor", "void"] }, { p: "Mohori Bibee v. Dharmodas Ghose (1903)", m: 1, k: ["mohori bibee", "dharmodas"] }], structure: ["Answer, case."], model: "<p><b>No.</b> Kabir is a minor, so the agreement is <b>void ab initio</b> — <b>Mohori Bibee v. Dharmodas Ghose</b> (Privy Council, 1903).</p>" },
        { q: "Can Kabir ratify it at 18?", m: 1, type: "Ratification", c: "cap", hint: "Void cannot be revived.", points: [{ p: "No — a void agreement cannot be ratified", m: 1, k: ["no", "cannot", "ratif"] }], structure: ["One line."], model: "<p><b>No</b> — a void agreement cannot be ratified; he may make a fresh contract.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "The lost dog reward",
      text: "<p>Meher put up posters offering ₹3,000 to anyone who returned her lost dog. Arnav, who had never seen the posters, found the dog and returned it. Later he saw a poster and claimed the reward.</p>",
      qs: [
        { q: "Identify the kind of offer and decide Arnav's claim with a decided case.", m: 3, type: "General offer + knowledge", c: "accept", hint: "Lalman Shukla.", points: [{ p: "Reward poster is a general offer", m: 1, k: ["general offer"] }, { p: "Acceptance requires knowledge of the offer; Arnav did not know", m: 1, k: ["knowledge", "did not know", "unaware"] }, { p: "Claim fails — Lalman Shukla v. Gauri Dutt (Allahabad HC, 1913)", m: 1, k: ["lalman", "gauri dutt"] }], structure: ["Offer type, rule, case."], model: "<p>The poster is a <b>general offer</b>, accepted by doing the act. But acceptance requires <b>knowledge of the offer</b>; Arnav did not know of it when he returned the dog, so there was no acceptance. His claim fails — <b>Lalman Shukla v. Gauri Dutt</b> (Allahabad HC, 1913).</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "The refurbished laptop",
      text: "<p>A dealer told Pooja a laptop was brand new, knowing it was refurbished. Separately, Raghav honestly told Sam that his used scooter had never been in an accident, not knowing the earlier owner had crashed it.</p>",
      qs: [
        { q: "Identify the factor spoiling consent in each case and its effect.", m: 3, type: "Fraud vs misrepresentation", c: "consent", hint: "Knowing vs honest.", points: [{ p: "Dealer: fraud (s.17) — knowing false statement", m: 1, k: ["fraud"] }, { p: "Raghav: misrepresentation (s.18) — innocent false statement", m: 1, k: ["misrepresentation"] }, { p: "Both voidable at the victim's option (s.19); fraud also allows damages", m: 1, k: ["voidable", "s.19", "19", "damages"] }], structure: ["Two labels, effect."], model: "<p>The dealer committed <b>fraud</b> (s.17) — a deliberate lie. Raghav made a <b>misrepresentation</b> (s.18) — a false statement he honestly believed. Both contracts are <b>voidable</b> at the option of the deceived party (s.19); for fraud the victim may also claim <b>damages</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "The cement contract",
      text: "<p>Varun agreed to supply 800 bags of cement to Leela at ₹360 per bag on 1 May. On 20 April he said he would not supply. On 1 May the market price was ₹410 per bag. Leela had not told Varun that she would lose a ₹60,000 order if delivery failed.</p>",
      qs: [
        { q: "Identify the breach, calculate damages and decide whether Leela can recover the ₹60,000.", m: 3, type: "s.73 damages", c: "remedy", hint: "(410 − 360) × 800.", points: [{ p: "Anticipatory breach (s.39)", m: 1, k: ["anticipatory"] }, { p: "Ordinary damages (₹410 − ₹360) × 800 = ₹40,000", m: 1, k: ["40000", "40,000"] }, { p: "₹60,000 not recoverable — special loss not communicated; too remote (s.73, Hadley v Baxendale)", m: 1, k: ["remote", "not communicated", "hadley", "special"] }], structure: ["Breach, sum, special loss."], model: "<p>(a) Refusal before the due date is an <b>anticipatory breach</b> (s.39). (b) Ordinary damages = (₹410 − ₹360) × 800 = <b>₹40,000</b>. (c) The ₹60,000 is a <b>special loss</b> that was not made known when contracting, so it is <b>too remote</b> under s.73 (Hadley v Baxendale) and cannot be recovered.</p>" }
      ]
    },
    {
      id: "c6", lvl: 3, title: "Quote the lines",
      text: "<p>A seller's lawyer writes: <i>\"steel prices have doubled since the agreement, so performing the contract is now impossible and my client is free\"</i>. The buyer's lawyer replies: <i>\"my client has paid in full for the flat and asks the court to order the seller to execute the sale deed\"</i>.</p>",
      qs: [
        { q: "Identify the legal concept in each quote. Quote the lines and explain each.", m: 4, type: "Identify + quote + explain", c: "disch", ans: "Frustration claim (s.56) — fails, since higher cost is not frustration; specific performance", keys: ["frustration", "s.56", "56"], alt: "specific performance",
          hint: "Higher cost ≠ impossibility · order to perform.",
          points: [{ p: "<b>Frustration / supervening impossibility (s.56)</b> identified, with the quote about prices", m: 1, k: ["frustration", "56", "impossib"] }, { p: "Explanation: impossibility is practical; higher cost or commercial difficulty does not frustrate (Satyabrata Ghose, SC 1953) — the claim fails", m: 1, k: ["practical", "cost", "satyabrata", "not frustrat", "fails"] }, { p: "<b>Specific performance</b> identified, with the quote about the sale deed", m: 1, k: ["specific performance"] }, { p: "Explanation: since 1 Oct 2018 the court shall enforce it under the Specific Relief Act, subject to its bars", m: 1, k: ["2018", "shall", "specific relief", "rule"] }],
          structure: ["Quote 1: concept, quote, explanation.", "Quote 2: concept, quote, explanation."],
          model: "<p>(i) <b>Frustration (s.56)</b>: <i>\"steel prices have doubled since the agreement, so performing the contract is now impossible and my client is free\"</i>. “Impossible” in s.56 is used in a <b>practical</b> sense — <b>higher cost or commercial difficulty does not frustrate</b> a contract (Satyabrata Ghose v. Mugneeram Bangur, SC 1953). The seller's plea fails.</p><p>(ii) <b>Specific performance</b>: <i>\"my client has paid in full for the flat and asks the court to order the seller to execute the sale deed\"</i>. Under the Specific Relief Act, 1963, as amended from <b>1 October 2018</b>, the court <b>shall</b> enforce specific performance, subject only to the Act's bars — so the buyer can normally get the flat transferred.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "agree", q: "Under s.2(h) of the Indian Contract Act, 1872, a contract is:", o: ["An agreement enforceable by law", "Any promise", "Any agreement", "An offer"], a: 0, hint: "Enforceable.", why: "<b>An agreement enforceable by law.</b>" },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "offer", q: "A menu card in a restaurant is:", o: ["An invitation to offer", "A general offer", "A counter offer", "An acceptance"], a: 0, hint: "The customer orders.", why: "<b>Invitation to offer</b>; your order is the offer." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "cap", q: "An agreement with a minor is:", o: ["Void ab initio", "Voidable", "Valid", "Illegal and punishable"], a: 0, hint: "Mohori Bibee.", why: "<b>Void ab initio.</b>" },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "accept", q: "Under s.4, acceptance by post is complete against the proposer when:", o: ["The letter is posted", "The proposer reads it", "The offer is made", "The acceptor signs it"], a: 0, hint: "Course of transmission.", why: "When it is <b>put in course of transmission</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "consent", q: "Consent caused by undue influence makes a contract:", o: ["Voidable", "Void", "Valid", "Illegal"], a: 0, hint: "s.19A.", why: "<b>Voidable</b> (s.19A)." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "consid", q: "Which case held that consideration may move from a third person?", o: ["Chinnaya v. Ramayya", "Mohori Bibee v. Dharmodas Ghose", "Lalman Shukla v. Gauri Dutt", "Satyabrata Ghose v. Mugneeram Bangur"], a: 0, hint: "Annuity to the aunt.", why: "<b>Chinnaya v. Ramayya</b> (Madras HC, 1882)." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "disch", q: "In Satyabrata Ghose v. Mugneeram Bangur (1953), the Supreme Court held that “impossible” in s.56 means:", o: ["Practically impossible, not literally", "Only physically impossible", "More expensive", "Delayed by a strike"], a: 0, hint: "Practical sense.", why: "<b>Practical</b>, not literal impossibility." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "remedy", q: "Under s.73, compensation is NOT given for:", o: ["Remote and indirect loss", "Loss arising naturally", "Loss both parties knew was likely", "Ordinary loss"], a: 0, hint: "Hadley v Baxendale.", why: "<b>Remote and indirect loss</b> is excluded." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "offer", q: "A price tag on a shirt is not an offer.", r: "An invitation to offer cannot be accepted to form a contract.", a: 0, hint: "Customer offers.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "cap", q: "A minor can be admitted to the benefits of a partnership.", r: "An agreement with a minor is void ab initio.", a: 1, hint: "Both true, different points.", why: "Both true, but R does not explain A (as in the notes)." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "disch", q: "A contract is discharged when it becomes more expensive to perform.", r: "Under s.56, impossibility must be practical, destroying the basis of the contract.", a: 3, hint: "Cost ≠ frustration.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "accept", q: "Mere silence of the offeree amounts to acceptance.", a: false, hint: "Communication.", why: "False: acceptance must be <b>communicated</b>." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "agree", q: "The Indian Contract Act, 1872 is still in force.", a: true, hint: "Not replaced in 2024.", why: "True — only the criminal laws were replaced in 2024." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "void", q: "Every void agreement is illegal.", a: false, hint: "Reverse.", why: "False: every <b>illegal</b> agreement is void, not vice versa." },
    { id: "q15", t: "match", d: "E", m: 4, c: "agree", q: "Match the section with its subject.", pairs: [["s.2(a)", "Proposal"], ["s.10", "What agreements are contracts"], ["s.11", "Competence to contract"], ["s.56", "Impossibility / frustration"]], hint: "Key sections.", why: "Important provisions." },
    { id: "q16", t: "match", d: "M", m: 4, c: "consent", q: "Match the factor with its effect.", pairs: [["Coercion", "Voidable (s.19)"], ["Mistake of fact by both parties", "Void (s.20)"], ["Mistake by one party", "Not voidable (s.22)"], ["Mistake of Indian law", "No excuse (s.21)"]], hint: "CUFMM.", why: "Effects of factors on consent." },
    { id: "q17", t: "match", d: "M", m: 4, c: "remedy", q: "Match the remedy with its use.", pairs: [["Specific performance", "Order to do the promised act"], ["Injunction", "Stop breach of a negative promise"], ["Quantum meruit", "Payment for work done"], ["Rescission", "Treat contract as ended (s.75)"]], hint: "Toolkit.", why: "Remedies for breach." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "cap", q: "A person below ______ years is a minor.", acc: ["18", "eighteen"], hint: "Majority.", why: "<b>18</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "remedy", q: "Refusal to perform before the due date is ______ breach.", acc: ["anticipatory"], hint: "A…", why: "<b>Anticipatory</b> (s.39)." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "void", q: "An agreement enforceable at the option of one party only is ______.", acc: ["voidable"], hint: "s.2(i).", why: "<b>Voidable</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "remedy", q: "Specific performance became the rule from 1 October ______.", acc: ["2018"], hint: "Amendment year.", why: "<b>2018</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "consent", q: "Which section defines free consent?", acc: ["14", "s.14", "section 14"], hint: "After s.13.", why: "<b>Section 14</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "remedy", q: "Which English case is the basis of the remoteness rule in s.73?", acc: ["hadley v baxendale", "hadley v. baxendale", "hadley"], hint: "Mill crankshaft.", why: "<b>Hadley v Baxendale</b> (1854)." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "accept", q: "State any three rules of a valid acceptance.", hint: "Absolute, manner, communicated.", why: "", points: [{ p: "Absolute and unqualified (s.7)", m: 1, k: ["absolute", "unqualified"] }, { p: "In the usual or prescribed manner (s.7)", m: 1, k: ["manner", "prescribed", "usual"] }, { p: "Communicated — silence is not acceptance (or: by the offeree, with knowledge of offer, while offer in force)", m: 1, k: ["communicat", "silence", "knowledge"] }], model: "<p>(i) It must be <b>absolute and unqualified</b> (s.7(1)); any change is a counter offer.</p><p>(ii) It must be expressed in the <b>usual and reasonable or prescribed manner</b> (s.7(2)).</p><p>(iii) It must be <b>communicated</b> to the proposer — mere silence is not acceptance; it must also be given by the offeree, with knowledge of the offer, while the offer is in force.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "consid", q: "Explain the essentials of valid consideration.", hint: "Desire, anyone, time, adequacy.", why: "", points: [{ p: "At the desire of the promisor", m: 1, k: ["desire"] }, { p: "May move from the promisee or any other person; past, present or future", m: 1, k: ["any other person", "third", "past", "future"] }, { p: "Need not be adequate but must be real and lawful", m: 1, k: ["adequate", "real", "lawful"] }], model: "<p>(i) It must move <b>at the desire of the promisor</b> — not voluntarily (Durga Prasad v. Baldeo).</p><p>(ii) It may move from the <b>promisee or any other person</b> (Chinnaya v. Ramayya) and may be <b>past, present or future</b>.</p><p>(iii) It <b>need not be adequate</b> but must be <b>real and lawful</b> (s.25 Expl. 2, s.23).</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "disch", q: "Explain any four modes of discharge of a contract.", hint: "PAIL-OB.", why: "", points: [{ p: "Performance — actual or attempted (tender, s.38)", m: 1, k: ["performance", "tender"] }, { p: "Agreement — novation, rescission, alteration, remission (ss.62–63)", m: 1, k: ["novation", "rescission", "alteration", "agreement"] }, { p: "Impossibility — frustration (s.56)", m: 1, k: ["impossib", "frustration", "56"] }, { p: "Lapse of time / operation of law / breach", m: 1, k: ["lapse", "operation of law", "breach", "death", "insolvency"] }], model: "<p>(i) <b>Performance</b> — actual, or attempted by a valid tender (s.38).</p><p>(ii) <b>Agreement</b> — novation, rescission, alteration (s.62) and remission (s.63).</p><p>(iii) <b>Impossibility</b> — supervening impossibility or frustration (s.56).</p><p>(iv) <b>Lapse of time</b> (Limitation Act, 1963), <b>operation of law</b> (death in personal contracts, insolvency) or <b>breach</b> (actual or anticipatory).</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "cap", q: "State the principle of Mohori Bibee v. Dharmodas Ghose and the rules regarding a minor's agreement.", hint: "Void, no ratification, estoppel, necessaries.", why: "", points: [{ p: "Minor's agreement is void ab initio (Privy Council, 1903)", m: 1, k: ["void ab initio", "mohori"] }, { p: "Minor cannot be made liable or ratify on majority", m: 1, k: ["ratif", "liable"] }, { p: "Estoppel does not apply where the other party knew of minority", m: 1, k: ["estoppel"] }, { p: "Necessaries: supplier reimbursed from minor's property (s.68); minor can be a beneficiary", m: 1, k: ["necessar", "68", "beneficiar"] }], model: "<p>(i) In <b>Mohori Bibee v. Dharmodas Ghose</b> (Privy Council, 1903), an agreement with a minor was held <b>void ab initio</b>; the minor need not repay the loan.</p><p>(ii) A minor cannot be made liable and cannot <b>ratify</b> the agreement on attaining majority.</p><p>(iii) <b>Estoppel</b> did not apply because the lender's agent knew of the minority.</p><p>(iv) A supplier of <b>necessaries</b> is reimbursed from the minor's property (s.68); a minor can be a beneficiary or promisee.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "remedy", q: "Explain the remedies available to an aggrieved party for breach of contract.", hint: "Rescission, damages, specific performance, injunction, quantum meruit.", why: "", points: [{ p: "Rescission + compensation (s.75)", m: 1, k: ["rescission", "75"] }, { p: "Damages under ss.73–74: natural or contemplated loss, not remote", m: 1, k: ["73", "damages", "remote"] }, { p: "Kinds of damages: ordinary, special, nominal, exemplary", m: 1, k: ["ordinary", "special", "nominal", "exemplary"] }, { p: "Specific performance — shall be enforced since 1 Oct 2018 (Specific Relief Act)", m: 1, k: ["specific performance", "2018"] }, { p: "Injunction for negative promises", m: 1, k: ["injunction"] }, { p: "Quantum meruit for work done", m: 1, k: ["quantum meruit"] }], model: "<p>(i) <b>Rescission</b>: the injured party may treat the contract as ended and claim compensation (s.75).</p><p>(ii) <b>Damages</b> (ss.73–74): compensation for loss arising naturally or contemplated by the parties, not remote loss — Hadley v Baxendale. Kinds: <b>ordinary, special, nominal, exemplary</b>; where a sum is named, reasonable compensation up to it (s.74).</p><p>(iii) <b>Specific performance</b> under the Specific Relief Act, 1963: since <b>1 October 2018</b> the court shall enforce it, subject to the Act's bars.</p><p>(iv) <b>Injunction</b>: an order to stop a breach of a negative promise.</p><p>(v) <b>Quantum meruit</b>: reasonable payment for work done when completion is prevented.</p><p>The choice depends on the nature of the breach.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "accept", q: "A firm in Delhi offered on a phone call to buy rice from a mill in Karnal; the mill accepted on the call. Where was the contract made?", o: ["Delhi, where the acceptance was heard", "Karnal, where acceptance was spoken", "Wherever the goods are", "Nowhere — phone contracts are invalid"], a: 0, hint: "Bhagwandas Kedia.", why: "Where the proposer <b>hears</b> the acceptance — Delhi." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "remedy", q: "A painter refuses to paint the portrait he promised. The best remedy is:", o: ["Damages", "Specific performance", "Injunction to force painting", "Arrest of the painter"], a: 0, hint: "Personal service.", why: "Courts do not force personal service — <b>damages</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "consid", passage: "Rohan, out of love, promises in a written and registered document to give his sister ₹1 lakh for her studies. Nothing is given in return.", q: "Is the promise valid?", o: ["Yes — s.25 exception for natural love and affection", "No — no consideration at all", "Only if the sister repays", "Only if made orally"], a: 0, hint: "LPT.", why: "Valid under <b>s.25(1)</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "consid", passage: "Same situation.", q: "Which conditions make this exception apply?", o: ["Writing, registration, near relation, love and affection", "Only an oral promise", "A promise to a stranger", "A promise made under threat"], a: 0, hint: "Four conditions.", why: "<b>Written, registered, near relation, love and affection.</b>" },
    { id: "q33", t: "case", d: "C", m: 1, c: "consid", passage: "Same situation.", q: "Without such an exception, an agreement without consideration is:", o: ["Void (s.25)", "Voidable", "Valid", "Illegal and punishable"], a: 0, hint: "No consideration.", why: "<b>Void</b> under s.25." },
    { id: "q34", t: "st2", d: "E", m: 1, c: "offer", q: "Read the statements about offers.", s1: "A tender notice is an invitation to offer.", s2: "A counter offer rejects the original offer.", a: 0, hint: "Kinds.", why: "Both are true." },
    { id: "q35", t: "st2", d: "M", m: 1, c: "cap", q: "Read the statements about capacity.", s1: "A minor can ratify his agreement on attaining majority.", s2: "A person supplying necessaries to a minor can sue the minor personally.", a: 1, hint: "Void; s.68.", why: "Both are false. No ratification, and the supplier is reimbursed only from the minor's <b>property</b>." },
    { id: "q36", t: "st2", d: "C", m: 1, c: "remedy", q: "Read the statements about remedies.", s1: "Specific performance is now a discretionary relief rarely granted.", s2: "Under s.74, the court awards reasonable compensation not exceeding the sum named for breach.", a: 3, hint: "2018 change.", why: "Statement I is false (since 2018 the court <b>shall</b> enforce it). Statement II is true." },
    { id: "q37", t: "seq", d: "M", m: 1, c: "agree", q: "Arrange the steps from proposal to contract.", items: ["Proposal made", "Proposal accepted (promise)", "Agreement formed", "Agreement enforceable by law = contract"], hint: "Path.", why: "Proposal → promise → agreement → contract." },
    { id: "q38", t: "seq", d: "C", m: 1, c: "accept", q: "An offer is made by letter. Arrange the events in order.", items: ["A posts the offer letter", "B reads the offer", "B posts the acceptance — complete against A", "Letter reaches A — complete against B"], hint: "s.4.", why: "Acceptance binds A on posting and B on receipt." },
    { id: "q39", t: "pic", d: "E", m: 1, c: "ess", svg: `<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="An agreement scroll moves along a row of five gates labelled Offer and acceptance, Capacity, Free consent, Consideration and Lawful object. The capacity gate is marked with a red cross and a note: party aged 16."><rect width="560" height="250" fill="#f6f8ff"/><rect x="20" y="40" width="80" height="56" rx="8" fill="#ffe3b3" stroke="#333" stroke-width="2"/><text x="60" y="65" font-family="Arial" font-size="12" font-weight="800" text-anchor="middle">Agreement</text><text x="60" y="82" font-family="Arial" font-size="11" text-anchor="middle">scroll</text><g stroke="#333" stroke-width="2"><rect x="120" y="120" width="76" height="80" rx="6" fill="#c9f0c0"/><rect x="206" y="120" width="76" height="80" rx="6" fill="#ffc9c9"/><rect x="292" y="120" width="76" height="80" rx="6" fill="#e6e6e6"/><rect x="378" y="120" width="76" height="80" rx="6" fill="#e6e6e6"/><rect x="464" y="120" width="76" height="80" rx="6" fill="#e6e6e6"/></g><g font-family="Arial" font-size="11" font-weight="700" text-anchor="middle"><text x="158" y="150">Offer and</text><text x="158" y="165">acceptance</text><text x="244" y="158">Capacity</text><text x="330" y="150">Free</text><text x="330" y="165">consent</text><text x="416" y="158">Consideration</text><text x="502" y="150">Lawful</text><text x="502" y="165">object</text></g><text x="158" y="190" font-size="20" text-anchor="middle" fill="#1a7f37" font-family="Arial">✓</text><text x="244" y="192" font-size="22" text-anchor="middle" fill="#c62828" font-family="Arial" font-weight="800">✗</text><rect x="196" y="60" width="96" height="36" rx="8" fill="#fff" stroke="#c62828" stroke-width="2"/><text x="244" y="83" font-family="Arial" font-size="12" font-weight="700" text-anchor="middle" fill="#c62828">Party aged 16</text><line x1="244" y1="96" x2="244" y2="118" stroke="#c62828" stroke-width="2"/></svg>`, cap: "Running an agreement through the s.10 gates", q: "The agreement fails at the capacity gate because one party is 16. What is its status?", o: ["Void ab initio", "Voidable at the minor's option", "Valid contract", "Illegal and punishable"], a: 0, hint: "Mohori Bibee.", why: "A minor's agreement is <b>void ab initio</b> (s.11; Mohori Bibee v. Dharmodas Ghose)." },
    { id: "q40", t: "pic", d: "M", m: 1, c: "remedy", svg: `<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A bar chart for 1,000 bags of cement. Bar A, contract price, 380 rupees per bag. Bar B, market price on the breach date, 430 rupees per bag. A note says the buyer did not tell the supplier about a penalty from his own client."><rect width="560" height="250" fill="#f6f8ff"/><text x="280" y="26" font-family="Arial" font-size="14" font-weight="800" text-anchor="middle">1,000 bags of cement · price per bag</text><line x1="60" y1="210" x2="340" y2="210" stroke="#333" stroke-width="2"/><g stroke="#333" stroke-width="2"><rect x="90" y="58" width="80" height="152" fill="#9fd0ff"/><rect x="220" y="38" width="80" height="172" fill="#ffd27a"/></g><g font-family="Arial" text-anchor="middle"><text x="130" y="52" font-size="13" font-weight="800">₹380</text><text x="260" y="32" font-size="13" font-weight="800" fill="#7a4b00"></text><text x="130" y="230" font-size="12" font-weight="700">A: contract</text><text x="260" y="230" font-size="12" font-weight="700">B: market on breach</text><text x="260" y="130" font-size="13" font-weight="800">₹430</text></g><rect x="360" y="70" width="185" height="96" rx="10" fill="#fff" stroke="#333" stroke-width="2"/><g font-family="Arial" font-size="12" text-anchor="middle"><text x="452" y="96" font-weight="800">Penalty to buyer's</text><text x="452" y="114" font-weight="800">own client: ₹30,000</text><text x="452" y="140">Not told to the</text><text x="452" y="156">supplier at contract time</text></g></svg>`, cap: "A supplier breaks a cement contract (figures invented)", q: "What damages can the buyer recover under s.73?", o: ["₹50,000 only — the penalty is too remote", "₹80,000 including the penalty", "₹30,000 only", "Nothing at all"], a: 0, hint: "(430 − 380) × 1,000.", why: "Ordinary damages = (₹430 − ₹380) × 1,000 = <b>₹50,000</b>; the uncommunicated penalty is <b>remote</b> (s.73)." },
    { id: "q41", t: "mcq", d: "M", m: 1, c: "void", q: "Which of these agreements are expressly declared void by the Act?", list: ["Agreement in restraint of marriage", "Wagering agreement", "Agreement caused by fraud", "Agreement to do an impossible act"], o: ["(i), (ii) and (iv)", "(i) and (iii)", "(iii) only", "All of these"], a: 0, hint: "Fraud makes it voidable.", why: "Fraud makes a contract <b>voidable</b>, not void." },
    { id: "q42", t: "mcq", d: "C", m: 1, c: "disch", q: "Which of the following does <b>NOT</b> frustrate a contract under s.56?", o: ["A sharp rise in the cost of performance", "Destruction of the subject matter", "Death of a singer in a personal-service contract", "A change of law making the act unlawful"], a: 0, hint: "Hardship.", why: "Higher cost is <b>commercial difficulty</b>, not frustration." },
    { id: "q43", t: "sa4", d: "M", m: 4, any: 4, c: "consent", q: "Explain any four factors that spoil free consent and their effect on a contract.", hint: "CUFMM.", why: "", points: [{ p: "Coercion (s.15) — voidable (s.19)", m: 1, k: ["coercion"] }, { p: "Undue influence (s.16) — voidable (s.19A)", m: 1, k: ["undue influence"] }, { p: "Fraud (s.17) — voidable plus damages", m: 1, k: ["fraud"] }, { p: "Misrepresentation (s.18) — voidable", m: 1, k: ["misrepresentation"] }, { p: "Mistake — bilateral of fact void (s.20); unilateral not voidable (s.22); of Indian law no excuse (s.21)", m: 1, k: ["mistake"] }], model: "<p>(i) <b>Coercion</b> (s.15): an act forbidden by the criminal law (now read as the BNS) or unlawful detention of property — <b>voidable</b> (s.19).</p><p>(ii) <b>Undue influence</b> (s.16): a party in a dominant position takes unfair advantage — <b>voidable</b> (s.19A).</p><p>(iii) <b>Fraud</b> (s.17): a deliberate deception — voidable, plus damages.</p><p>(iv) <b>Misrepresentation</b> (s.18): an innocent false statement — voidable. (Also: <b>mistake</b> of fact by both parties makes the agreement void, s.20.)</p>" }
  ],
  find: {
    mcq: [
      { s: "Agreement enforceable by law.", o: ["Contract", "Proposal", "Invitation to offer", "Wager"], a: 0, c: "agree", d: "E", why: "<b>Contract</b> s.2(h)." },
      { s: "Friends plan a picnic together.", o: ["Social agreement, not a contract", "Valid contract", "Voidable contract", "Quasi contract"], a: 0, c: "agree", d: "M", why: "<b>No legal intention</b>." },
      { s: "Goods on a shelf with price tags.", o: ["Invitation to offer", "General offer", "Acceptance", "Counter offer"], a: 0, c: "offer", d: "E", why: "<b>Invitation</b>." },
      { s: "Reward announced to the public.", o: ["General offer", "Specific offer", "Cross offer", "Invitation"], a: 0, c: "offer", d: "M", why: "<b>General offer</b>." },
      { s: "Reply: I accept, but deliver free.", o: ["Counter offer", "Absolute acceptance", "Standing offer", "Cross offer"], a: 0, c: "accept", d: "E", why: "<b>Counter offer</b> s.7." },
      { s: "Contract made where acceptance is heard.", o: ["Telephone contract rule", "Post rule", "Silence rule", "Quantum meruit"], a: 0, c: "accept", d: "C", why: "<b>Bhagwandas Kedia</b>." },
      { s: "Free consent, competent parties, lawful consideration and object.", o: ["Section 10 essentials", "Section 56", "Section 73", "Section 2(a)"], a: 0, c: "ess", d: "E", why: "<b>s.10</b>." },
      { s: "\"I will sell you some oil.\"", o: ["Void for uncertainty (s.29)", "Valid", "Voidable", "Quasi contract"], a: 0, c: "ess", d: "C", why: "<b>Uncertain</b>." },
      { s: "Loan to a 15-year-old.", o: ["Void ab initio", "Voidable", "Valid", "Illegal"], a: 0, c: "cap", d: "E", why: "<b>Minor</b>." },
      { s: "A drunk person who cannot understand the deal.", o: ["Not of sound mind at that time", "Fully competent", "Disqualified by law", "Minor"], a: 0, c: "cap", d: "M", why: "<b>s.12</b>." },
      { s: "Car sold after a threat to harm the owner's son.", o: ["Coercion — voidable", "Free consent", "Undue influence — void", "Mistake"], a: 0, c: "consent", d: "E", why: "<b>Coercion</b>." },
      { s: "Both parties sell a cow already dead.", o: ["Mutual mistake — void", "Fraud", "Coercion", "Valid"], a: 0, c: "consent", d: "C", why: "<b>s.20</b>." },
      { s: "Annuity promise to the aunt enforced.", o: ["Consideration from a third person", "Minor's agreement", "Frustration", "Wager"], a: 0, c: "consid", d: "M", why: "<b>Chinnaya</b>." },
      { s: "₹1,000 if India wins the toss.", o: ["Wagering agreement — void", "Contingent contract", "Quasi contract", "Valid"], a: 0, c: "void", d: "M", why: "<b>s.30</b>." },
      { s: "Concert hall burns down before the show.", o: ["Frustration", "Anticipatory breach", "Novation", "Fraud"], a: 0, c: "disch", d: "E", why: "<b>s.56</b>." },
      { s: "Market price minus contract price.", o: ["Ordinary damages", "Nominal damages", "Exemplary damages", "Injunction"], a: 0, c: "remedy", d: "M", why: "<b>Ordinary damages</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Price tag and menu.", "Offer and invitation to offer", "offer"], ["Lalman Shukla.", "Acceptance and its communication", "accept"], ["Mohori Bibee.", "Capacity to contract", "cap"], ["CUFMM.", "Free consent", "consent"], ["Satyabrata Ghose.", "Discharge of contract", "disch"], ["Hadley v Baxendale.", "Breach and remedies", "remedy"]] }
    ],
    wrong: [
      { stmts: ["A menu is an invitation to offer.", "Silence is not acceptance.", "A counter offer accepts the original offer.", "Acceptance must be absolute."], a: 2, c: "accept", why: "A counter offer <b>rejects</b> the original offer." },
      { stmts: ["Fraud makes a contract voidable.", "Coercion makes it voidable.", "Mutual mistake of fact makes it voidable.", "Undue influence makes it voidable."], a: 2, c: "consent", why: "Mutual mistake of fact makes it <b>void</b> (s.20)." },
      { stmts: ["Death can end a personal contract.", "Novation replaces a contract.", "Higher cost frustrates a contract.", "Breach can discharge a contract."], a: 2, c: "disch", why: "Higher cost is <b>not</b> frustration." }
    ],
    para: [
      { target: "Acceptance and its communication", c: "accept", sents: ["The office opened early.", "Neha posted her acceptance on Monday, so the seller was bound from that moment though the letter arrived on Thursday.", "It rained all week.", "The courier was busy."], a: 1, why: "<b>s.4 post rule</b>." },
      { target: "Consideration", c: "consid", sents: ["The garden was beautiful.", "The grandfather's gift of land was the price for the granddaughter's promise to pay her uncle each month.", "Birds sang.", "Lunch was served."], a: 1, why: "<b>Third-party consideration</b>." },
      { target: "Breach and remedies", c: "remedy", sents: ["The trucks were parked outside.", "The court ordered the seller to execute the sale deed instead of only paying money.", "The judge wore glasses.", "The hall was crowded."], a: 1, why: "<b>Specific performance</b>." }
    ],
    explain: [
      { s: "A social promise is not enforced.", o: ["No intention to create legal relations", "No offer", "Minor involved", "No writing"], a: 0, c: "agree", why: "<b>Intention</b>." },
      { s: "Lalman Shukla could not claim the reward.", o: ["He did not know of the offer", "He was a minor", "The offer was illegal", "The boy was not found"], a: 0, c: "accept", why: "<b>Knowledge</b>." },
      { s: "Satyabrata Ghose's contract survived.", o: ["Requisition only delayed development", "Land was destroyed", "Buyer was a minor", "Price rose"], a: 0, c: "disch", why: "<b>Practical impossibility test</b>." },
      { s: "Uncommunicated special loss is not paid.", o: ["It is too remote under s.73", "It was illegal", "Damages are never paid", "Contracts end on breach"], a: 0, c: "remedy", why: "<b>Remoteness</b>." }
    ]
  },
  anims: [
    { id: "a1", t: "From offer to contract", icon: "🤝", scenes: [
      { k: "title", h: "Law of Contract", sub: "When does a promise become enforceable?", say: "The Indian Contract Act, 1872 decides when a promise becomes one a court will enforce." },
      { k: "flow", h: "The path", items: [{ t: "Proposal", s: "s.2(a)" }, { t: "Acceptance", s: "s.2(b)" }, { t: "Agreement", s: "s.2(e)" }, { t: "Contract", s: "s.2(h)" }], say: "A proposal, once accepted, becomes a promise; promises for each other form an agreement; an agreement enforceable by law is a contract." } ] },
    { id: "a2", t: "The seven gates", icon: "🚪", scenes: [
      { k: "hub", h: "Section 10 essentials", center: "Valid contract", items: [{ t: "Offer + acceptance" }, { t: "Legal intention" }, { t: "Capacity" }, { t: "Free consent" }, { t: "Consideration" }, { t: "Lawful object" }, { t: "Certain, possible" }], say: "An agreement must pass every gate in section 10; fail one and it is void, voidable or no contract at all." },
      { k: "quote", h: "A minor's agreement is<br>void ab initio.", icon: "🧒", say: "Mohori Bibee versus Dharmodas Ghose, Privy Council, 1903." } ] },
    { id: "a3", t: "Five villains of consent", icon: "🦹", scenes: [
      { k: "bullets", h: "CUFMM", items: [{ i: "🔫", t: "Coercion", s: "s.15 → voidable" }, { i: "🧘", t: "Undue influence", s: "s.16 → voidable" }, { i: "🎭", t: "Fraud", s: "s.17 → voidable + damages" }, { i: "🙊", t: "Misrepresentation", s: "s.18 → voidable" }, { i: "🐄", t: "Mutual mistake", s: "s.20 → void" }], say: "Coercion, undue influence, fraud, misrepresentation and mistake spoil free consent." } ] },
    { id: "a4", t: "How contracts end", icon: "🏁", scenes: [
      { k: "flow", h: "PAIL-OB", items: [{ t: "Performance" }, { t: "Agreement" }, { t: "Impossibility", s: "s.56" }, { t: "Lapse of time" }, { t: "Operation of law" }, { t: "Breach" }], say: "Contracts end by performance, agreement, impossibility, lapse of time, operation of law or breach." },
      { k: "compare", h: "Frustrated or not?", left: { h: "Frustrated", items: ["Subject matter destroyed", "Singer falls ill", "Act becomes unlawful"] }, right: { h: "Not frustrated", items: ["Higher cost", "Strike or delay", "Temporary requisition"] }, say: "Impossibility is judged in a practical sense: hardship or delay does not frustrate a contract." } ] },
    { id: "a5", t: "Damages and remedies", icon: "🛠️", scenes: [
      { k: "bars", h: "Cement breach (invented ₹)", items: [{ t: "Contract price × 1,000", v: 88, l: "₹3,80,000", c: "var(--cyan)" }, { t: "Market price × 1,000", v: 100, l: "₹4,30,000", c: "var(--orange)" }, { t: "Ordinary damages", v: 12, l: "₹50,000", c: "var(--green)" }], say: "Ordinary damages equal the market price on the breach date minus the contract price, times the quantity." },
      { k: "hub", h: "Remedy toolkit", center: "Breach", items: [{ t: "Rescission s.75" }, { t: "Damages s.73" }, { t: "Specific performance" }, { t: "Injunction" }, { t: "Quantum meruit" }], say: "Since 2018, specific performance is the rule, not the exception." } ] }
  ]
});
