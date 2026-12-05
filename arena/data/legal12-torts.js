/* Revision Arena · Class XII Legal Studies · Unit 3B · Law of Torts. Facts follow the site's own Part 1–2 notes; real cases only as cited there. Criminal references use the BNS, 2023 (from 1 July 2024). */
NFArena.register({
  id: "legal12-torts", cls: "XII", subject: "Legal Studies", unit: "Unit 3B · Law of Torts", num: "3B",
  title: "Law of Torts",
  tagline: "What a tort is and how it differs from crime and contract, injuria sine damno and damnum sine injuria, intentional torts, defamation, negligence, strict and absolute liability, general defences and remedies.",
  notesLink: "../#legal12-torts",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Legal Studies hard: about 4 pages. Negligence, strict and absolute liability, vicarious liability and defences as clue tables with landmark cases, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.", url:"print/legal12-torts-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: landmark tort cases, strict vs absolute liability, damnum sine injuria, general defences, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/legal12-torts-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    tort: { n: "Meaning and essentials of a tort", s: "tort" },
    maxim: { n: "Injuria sine damno and damnum sine injuria", s: "tort" },
    intent: { n: "Intentional torts", s: "intent" },
    defam: { n: "Defamation", s: "intent" },
    neg: { n: "Negligence", s: "neg" },
    strict: { n: "Strict liability", s: "liab" },
    absolute: { n: "Absolute liability", s: "liab" },
    defence: { n: "General defences and remedies", s: "def" }
  },
  overview: {
    text: "A <b>tort</b> is a <b>civil wrong, other than a breach of contract</b>, for which the usual remedy is <b>unliquidated damages</b>. India has no single Act on torts: the rules come from <b>cases and maxims</b>. The law protects <b>rights, not every loss</b>. Torts may be <b>intentional</b> (assault, battery, false imprisonment, trespass, defamation) or arise from <b>carelessness</b> (negligence) or <b>dangerous activities</b> (strict and absolute liability).",
    points: [
      "Essentials (WAR): Wrongful act, Actual legal damage (violation of a right), Remedy.",
      "Bhim Singh v. State of J&K (SC, 1985): ₹50,000 for illegal detention — injuria sine damno.",
      "Defamation is a tort and also a crime under BNS s.356 (earlier IPC ss.499–500).",
      "M.C. Mehta v. Union of India (SC, 1986): absolute liability — no exceptions, deep-pocket compensation."
    ],
    map: {
      center: "Law of Torts",
      branches: [
        { t: "Basics", c: ["Civil wrong", "Injuria sine damno", "Damnum sine injuria"] },
        { t: "Intentional", c: ["Assault", "Battery", "False imprisonment", "Trespass", "Defamation"] },
        { t: "No intent", c: ["Negligence", "Strict liability", "Absolute liability"] },
        { t: "Answers", c: ["Defences", "Damages", "Injunction"] }
      ]
    }
  },
  sections: [
    {
      id: "tort", title: "What is a tort?", sub: "Essentials and maxims", icon: "⚖️", color: "#2F6BFF",
      quick: [
        "A <b>tort</b> (Latin <i>tortum</i>, twisted) is a civil wrong, other than a breach of contract or trust, for which the remedy is an action for <b>unliquidated damages</b> (Winfield; Salmond). The wrongdoer is the <b>tortfeasor</b>; the victim who sues is the <b>plaintiff</b>.",
        "<b>Essentials</b>: (1) a <b>wrongful act or omission</b> — breach of a duty fixed by law; (2) <b>legal damage</b> — violation of a legal right (actual loss is not essential); (3) a <b>legal remedy</b>, mainly damages, also injunction and restitution.",
        "<b>Tort vs crime</b>: a crime is a public wrong prosecuted by the State and punished (BNS, 2023); a tort is a private wrong for which the victim sues for compensation. <b>Tort vs contract</b>: in tort the duty is fixed by law and owed to people generally; in contract it arises from agreement. One act can be all three.",
        "<b>Injuria sine damno</b>: violation of a legal right without actual loss — <b>actionable per se</b>. Ashby v White (1703): a voter wrongly stopped from voting won though his candidate won. <b>Bhim Singh v. State of J&K</b> (SC, 1985): an MLA illegally detained and kept from the Assembly session was awarded <b>₹50,000</b>.",
        "<b>Damnum sine injuria</b>: actual loss without violation of a legal right — <b>not actionable</b>. Gloucester Grammar School case (1410): a rival school that took pupils by lawful competition was not liable. <b>The law protects rights, not every loss.</b>"
      ],
      cards: [
        { t: "Essentials hook", tag: "hook", b: "<p><b>“Every tort case is a WAR”</b> — Wrongful act, Actual legal damage, Remedy.</p>" }
      ],
      exam: ["Distinguish between tort and crime.", "Explain injuria sine damno with a decided case."]
    },
    {
      id: "intent", title: "Intentional torts", sub: "Assault to defamation", icon: "✋", color: "#E0457B",
      quick: [
        "<b>Assault</b>: an act causing the plaintiff <b>reasonable apprehension of immediate force</b> — no touching needed (raising a fist within reach). A threat over the phone from another city is generally not assault.",
        "<b>Battery</b>: the <b>intentional application of force</b> without lawful justification — even a slight touch in anger. Ordinary social contact is impliedly consented to.",
        "<b>False imprisonment</b>: <b>total restraint</b> of a person's liberty, however short, without lawful justification; the person need not know of it. If a reasonable way out exists, the restraint is not total. Arrest under a valid warrant is lawful. <b>Trespass to land</b>: unlawful entry on land in another's possession. Both are actionable per se.",
        "<b>Defamation</b>: publication of a <b>false</b> statement that lowers a person in the estimation of right-thinking members of society. Essentials: the statement is <b>defamatory</b>, it <b>refers to the plaintiff</b>, and it is <b>published</b> to a third person. A statement made only to the person is not published. Hidden meaning (<b>innuendo</b>) can be defamatory.",
        "<b>Libel</b> = permanent form (writing, print, picture, social-media post); <b>slander</b> = transient (spoken words, gestures). Defences: <b>truth</b> (justification), <b>fair comment</b> on a public matter, <b>privilege</b> (absolute — Parliament, courts; qualified — duty without malice), <b>consent</b>. Defamation is also a crime: <b>BNS s.356</b> (earlier IPC ss.499–500), from 1 July 2024."
      ],
      cards: [
        { t: "Defamation hook", tag: "hook", b: "<p><b>“The False Post Crashed”</b> — defences: Truth, Fair comment, Privilege, Consent.</p>" }
      ],
      exam: ["Distinguish between assault and battery.", "Explain defamation: essentials, kinds and defences."]
    },
    {
      id: "neg", title: "Negligence", sub: "Carelessness has a price", icon: "🩺", color: "#12B5A6",
      quick: [
        "<b>Negligence</b> is the breach of a legal duty to take care which results in damage, undesired by the defendant, to the plaintiff.",
        "Essentials (<b>DBD</b>): (1) the defendant owed a <b>duty of care</b> to the plaintiff; (2) <b>breach</b> — failing to act as a reasonable and prudent person would; (3) <b>damage</b> caused by the breach, not too remote.",
        "<b>Donoghue v Stevenson</b> (House of Lords, 1932): a snail in an opaque ginger-beer bottle — a manufacturer owes a duty of care to the ultimate consumer (the <b>neighbour principle</b>), even without a contract.",
        "<b>Res ipsa loquitur</b> — “the thing speaks for itself”: the accident itself raises an inference of negligence (a swab or mop left inside a patient).",
        "<b>Jacob Mathew v. State of Punjab</b> (SC, 2005): a doctor is liable only if he lacked the requisite skill or did not exercise reasonable skill; a failed treatment by an accepted method is not negligence. For <b>criminal</b> liability negligence must be <b>gross</b> (now BNS s.106, earlier IPC s.304A)."
      ],
      cards: [
        { t: "Negligence hook", tag: "hook", b: "<p><b>“Don't Be Dumb”</b> — Duty, Breach, Damage.</p>" }
      ],
      exam: ["Explain the essentials of negligence.", "What is res ipsa loquitur?"]
    },
    {
      id: "liab", title: "Strict and absolute liability", sub: "Liability without fault", icon: "☣️", color: "#7B4DFF",
      quick: [
        "<b>Strict liability</b> — <b>Rylands v Fletcher</b> (1868): a person who brings onto his land and keeps something likely to do mischief if it escapes is liable for damage caused by its escape, <b>even without negligence</b>. A reservoir burst through old shafts into a neighbour's coal mine.",
        "Essentials: a <b>dangerous thing</b> brought onto the land (water in bulk, gas, electricity, explosives, wild animals); its <b>escape</b>; <b>non-natural use</b> of land.",
        "Exceptions: <b>plaintiff's own default</b>, <b>act of God</b>, <b>act of a third party</b>, <b>consent</b> of the plaintiff, <b>statutory authority</b>.",
        "<b>Absolute liability</b> — <b>M.C. Mehta v. Union of India</b> (SC Constitution Bench, 1986), after the oleum gas leak from the Shriram plant in Delhi (December 1985), a year after Bhopal: an enterprise in a <b>hazardous or inherently dangerous</b> industry owes an <b>absolute and non-delegable duty</b> to the community.",
        "If harm results, the enterprise must compensate everyone affected <b>with no exceptions</b> — not act of God, not act of a third party. Compensation is linked to the <b>magnitude and capacity</b> of the enterprise — the <b>deep pocket</b> theory. No escape is needed: harm from the activity is enough."
      ],
      cards: [
        { t: "Liability hook", tag: "hook", b: "<p><b>“Strict liability has a few escape doors; absolute liability locks them all.”</b></p>" }
      ],
      exam: ["Distinguish between strict and absolute liability.", "Explain absolute liability with M.C. Mehta v. Union of India."]
    },
    {
      id: "def", title: "Defences and remedies", sub: "Shields and tools", icon: "🛡️", color: "#FF8A1F",
      quick: [
        "<b>Volenti non fit injuria</b>: a person who voluntarily consents to a risk cannot complain — a spectator hit by a ball at a cricket match (unless the club was negligent beyond the normal risk).",
        "<b>Act of God</b>: natural forces so unexpected that no human foresight could guard against them. <b>Inevitable accident</b>: an accident that could not be avoided by reasonable care.",
        "<b>Necessity</b> (harm to prevent greater harm), <b>statutory authority</b> (act authorised by law, done without negligence), <b>private defence</b> (reasonable force to protect person or property).",
        "<b>Contributory negligence</b>: the plaintiff's own negligence <b>reduces</b> damages in proportion — damages = full loss × (100 − plaintiff's fault %) ÷ 100. Volenti is a <b>complete</b> defence; contributory negligence is <b>partial</b>.",
        "<b>Remedies</b>: judicial — <b>damages</b> (nominal, compensatory, exemplary), <b>injunction</b>, <b>specific restitution of property</b>; extra-judicial — self-defence, re-entry on land, abatement of nuisance."
      ],
      cards: [
        { t: "Defences hook", tag: "hook", b: "<p><b>“A VAN ISPeCting the accident”</b> — Volenti, Act of God, Necessity, Inevitable accident, Statutory authority, Private defence, Contributory negligence.</p>" }
      ],
      exam: ["Explain any four general defences in tort.", "What remedies are available in tort?"]
    }
  ],
  flashcards: [
    { k: "Tort", c: "tort", q: "Define a tort.", a: "A civil wrong, other than breach of contract or trust, remedied by unliquidated damages." },
    { k: "Tort", c: "tort", q: "Who files a tort case?", a: "The victim (plaintiff), in a civil court." },
    { k: "Tort", c: "tort", q: "Is there a single Act on torts in India?", a: "No — tort law is largely judge-made." },
    { k: "Maxim", c: "maxim", q: "Injuria sine damno means?", a: "Violation of a legal right without actual loss — actionable." },
    { k: "Maxim", c: "maxim", q: "Damnum sine injuria means?", a: "Loss without violation of a legal right — not actionable." },
    { k: "Maxim", c: "maxim", q: "Compensation in Bhim Singh (1985)?", a: "₹50,000 for illegal detention of an MLA." },
    { k: "Intentional", c: "intent", q: "Assault vs battery?", a: "Assault: fear of immediate force; battery: actual contact." },
    { k: "Intentional", c: "intent", q: "What is false imprisonment?", a: "Total restraint of liberty without lawful justification." },
    { k: "Defamation", c: "defam", q: "Libel vs slander?", a: "Libel: permanent form; slander: transient (spoken)." },
    { k: "Defamation", c: "defam", q: "Criminal defamation provision today?", a: "BNS s.356 (earlier IPC ss.499–500)." },
    { k: "Negligence", c: "neg", q: "Three essentials of negligence?", a: "Duty of care, breach, damage." },
    { k: "Negligence", c: "neg", q: "Res ipsa loquitur means?", a: "The thing speaks for itself." },
    { k: "Negligence", c: "neg", q: "Which case gave the neighbour principle?", a: "Donoghue v Stevenson (1932)." },
    { k: "Strict", c: "strict", q: "Which case laid down strict liability?", a: "Rylands v Fletcher (1868)." },
    { k: "Strict", c: "strict", q: "Two exceptions to strict liability?", a: "Act of God, act of a third party (also consent, plaintiff's default, statutory authority)." },
    { k: "Absolute", c: "absolute", q: "Which case laid down absolute liability?", a: "M.C. Mehta v. Union of India (1986)." },
    { k: "Absolute", c: "absolute", q: "What is the deep pocket theory?", a: "Compensation linked to the size and capacity of the enterprise." },
    { k: "Defence", c: "defence", q: "Spectator hit by a ball at a match — defence?", a: "Volenti non fit injuria." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "The rival coaching centre",
      text: "<p>A new coaching centre opened next to Star Tutorials and charged lower fees. Star Tutorials lost many students and wants to sue for damages.</p>",
      qs: [
        { q: "Will Star Tutorials succeed? Name the maxim.", m: 2, type: "Damnum sine injuria", c: "maxim", hint: "Lawful competition.", points: [{ p: "No — no legal right is violated by lawful competition", m: 1, k: ["no", "competition", "no legal right"] }, { p: "Damnum sine injuria (Gloucester Grammar School, 1410)", m: 1, k: ["damnum sine injuria", "gloucester"] }], structure: ["Answer, maxim."], model: "<p><b>No.</b> Lawful competition violates no legal right — this is <b>damnum sine injuria</b>, not actionable (Gloucester Grammar School case, 1410).</p>" },
        { q: "What does the law protect?", m: 1, type: "Principle", c: "maxim", hint: "Rights.", points: [{ p: "Legal rights, not every loss", m: 1, k: ["rights", "not every loss"] }], structure: ["One line."], model: "<p><b>Rights, not every loss.</b></p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Locked in the store room",
      text: "<p>A mall guard suspected Neel of shoplifting and locked him in a store room for an hour without calling the police. Nothing was found on him.</p>",
      qs: [
        { q: "Which tort is committed? Define it.", m: 2, type: "False imprisonment", c: "intent", hint: "Total restraint.", points: [{ p: "False imprisonment", m: 1, k: ["false imprisonment"] }, { p: "Total restraint of liberty without lawful justification", m: 1, k: ["total restraint", "without lawful", "justification"] }], structure: ["Tort, definition."], model: "<p><b>False imprisonment</b> — total restraint of a person's liberty, however short, without lawful justification.</p>" },
        { q: "Must Neel prove financial loss?", m: 1, type: "Per se", c: "intent", hint: "Actionable per se.", points: [{ p: "No — it is actionable per se", m: 1, k: ["no", "per se"] }], structure: ["One line."], model: "<p><b>No</b> — false imprisonment is actionable per se.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "The viral post",
      text: "<p>Aman posted on his public blog, read by thousands, that a local doctor \"sells fake medicines\". It was untrue. The doctor sues.</p>",
      qs: [
        { q: "Identify the tort, its kind and whether Aman can plead truth. Mention the criminal provision.", m: 3, type: "Defamation", c: "defam", hint: "Permanent form.", points: [{ p: "Defamation — false, refers to the doctor, published to others", m: 1, k: ["defamation", "published", "false"] }, { p: "Libel, since a blog post is permanent", m: 1, k: ["libel", "permanent"] }, { p: "Truth is no defence as the statement is false; also a crime under BNS s.356", m: 1, k: ["truth", "356", "bns", "crime"] }], structure: ["Tort, kind, defence, crime."], model: "<p>This is <b>defamation</b>: a false statement about the doctor, published to many readers. A blog post is in permanent form, so it is <b>libel</b>. Aman cannot plead <b>truth</b>, because the statement is false. Defamation is also a <b>crime under BNS s.356</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "The six over the boundary",
      text: "<p>A spectator sitting near the boundary at a club match was hit by a ball hit for six and injured. The club had normal safety arrangements. He sues the club.</p>",
      qs: [
        { q: "Will he succeed? Name and explain the defence.", m: 3, type: "Volenti", c: "defence", hint: "Known risk.", points: [{ p: "Watching a match carries a known, ordinary risk", m: 1, k: ["risk", "known", "ordinary"] }, { p: "He impliedly consented — volenti non fit injuria", m: 1, k: ["volenti"] }, { p: "Club not liable unless negligent beyond the normal", m: 1, k: ["not liable", "negligent"] }], structure: ["Risk, defence, result."], model: "<p>Watching a match carries a <b>known and ordinary risk</b>; the spectator impliedly consented to it. The club can plead <b>volenti non fit injuria</b> and is <b>not liable</b>, unless it was negligent beyond the normal risk.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Four accidents",
      text: "<p>(a) A hospital leaves a surgical mop inside a patient. (b) An unprecedented earthquake bursts a well-maintained private reservoir. (c) A fertiliser plant leaks ammonia after lightning strikes it. (d) A pedestrian jaywalking is hit by a speeding car.</p>",
      qs: [
        { q: "Decide liability in any three of these cases with the rule applied.", m: 3, type: "Liability types", c: "absolute", hint: "Negligence, strict, absolute, contributory.", points: [{ p: "(a) Negligence — res ipsa loquitur", m: 1, k: ["res ipsa", "negligence"] }, { p: "(b) Strict liability but act of God exception → not liable", m: 1, k: ["act of god", "strict"] }, { p: "(c) Absolute liability, no exceptions — plant liable (M.C. Mehta); or (d) driver negligent, damages reduced for contributory negligence", m: 1, k: ["absolute", "mehta", "contributory"] }], structure: ["Three decisions."], model: "<p>(a) <b>Negligence</b> — the mop speaks for itself (<b>res ipsa loquitur</b>). (b) <b>Strict liability</b> applies, but <b>act of God</b> is an exception — not liable. (c) A hazardous industry faces <b>absolute liability</b> with no exceptions — the plant is liable (M.C. Mehta, 1986). (d) The driver is negligent, but damages are <b>reduced</b> for the pedestrian's <b>contributory negligence</b>.</p>" }
      ]
    },
    {
      id: "c6", lvl: 3, title: "Quote the lines",
      text: "<p>A plant's lawyer argues: <i>\"the storm that damaged our pipe was an act of God, so we owe nothing to the residents who fell ill\"</i>. A residents' lawyer replies: <i>\"a large hazardous enterprise must pay in proportion to its size and capacity, whatever caused the leak\"</i>.</p>",
      qs: [
        { q: "Identify the rule each quote relies on. Quote the lines and explain which argument wins.", m: 4, type: "Identify + quote + explain", c: "absolute", ans: "Act of God — an exception to strict liability, not available under absolute liability; absolute liability with deep-pocket compensation (M.C. Mehta)", keys: ["act of god", "strict"], alt: "absolute",
          hint: "Exceptions vs no exceptions.",
          points: [{ p: "<b>Act of God (an exception to strict liability, Rylands v Fletcher)</b> identified, with the quote about the storm", m: 1, k: ["act of god", "strict", "rylands"] }, { p: "Explanation: hazardous industries face absolute liability, where this exception does not apply — the plea fails", m: 1, k: ["not available", "no exception", "fails", "hazardous"] }, { p: "<b>Absolute liability — deep pocket</b> identified, with the quote about size and capacity", m: 1, k: ["absolute", "deep pocket"] }, { p: "Explanation: M.C. Mehta (SC, 1986) — absolute, non-delegable duty; compensation linked to magnitude and capacity; residents' argument wins", m: 1, k: ["mehta", "1986", "capacity", "non-delegable", "wins"] }],
          structure: ["Quote 1: rule, quote, explanation.", "Quote 2: rule, quote, explanation."],
          model: "<p>(i) <b>Act of God — an exception to strict liability</b> (Rylands v Fletcher): <i>\"the storm that damaged our pipe was an act of God, so we owe nothing to the residents who fell ill\"</i>. This exception is <b>not available</b> to a hazardous industry, which faces absolute liability — the plea fails.</p><p>(ii) <b>Absolute liability with deep-pocket compensation</b>: <i>\"a large hazardous enterprise must pay in proportion to its size and capacity, whatever caused the leak\"</i>. In <b>M.C. Mehta v. Union of India</b> (SC, 1986) the Court held such an enterprise owes an <b>absolute and non-delegable duty</b>, with <b>no exceptions</b>, and compensation linked to its <b>magnitude and capacity</b>. The residents' argument wins.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "tort", q: "A tort is best described as:", o: ["A civil wrong other than breach of contract", "A crime against the State", "A breach of contract only", "A criminal offence under the BNS"], a: 0, hint: "Civil.", why: "A <b>civil wrong</b>, other than breach of contract." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "intent", q: "Reasonable fear of immediate force without any contact is:", o: ["Assault", "Battery", "Trespass", "Slander"], a: 0, hint: "No touch.", why: "<b>Assault</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "defam", q: "A defamatory social-media post is:", o: ["Libel", "Slander", "Battery", "Not defamation"], a: 0, hint: "Permanent form.", why: "<b>Libel</b> — permanent form." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "maxim", q: "Bhim Singh v. State of J&K (1985) illustrates:", o: ["Injuria sine damno", "Damnum sine injuria", "Volenti non fit injuria", "Res ipsa loquitur"], a: 0, hint: "Right violated.", why: "<b>Injuria sine damno</b> — ₹50,000 for illegal detention." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "neg", q: "Donoghue v Stevenson (1932) laid down:", o: ["The neighbour principle — duty of care to the consumer", "Absolute liability", "Strict liability", "Defamation defences"], a: 0, hint: "Snail in a bottle.", why: "The <b>neighbour principle</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "strict", q: "Which is NOT an exception to strict liability?", o: ["Carefulness of the defendant", "Act of God", "Act of a third party", "Plaintiff's own default"], a: 0, hint: "No-fault liability.", why: "Being careful is no defence — strict liability is <b>without fault</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "absolute", q: "Absolute liability in India was laid down in:", o: ["M.C. Mehta v. Union of India (1986)", "Rylands v Fletcher (1868)", "Jacob Mathew v. State of Punjab (2005)", "Bhim Singh v. State of J&K (1985)"], a: 0, hint: "Oleum gas.", why: "<b>M.C. Mehta</b> (oleum gas leak)." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "neg", q: "In Jacob Mathew (2005), criminal liability of a doctor requires negligence that is:", o: ["Gross", "Any slight error", "Only a failed treatment", "Proven by the patient's family alone"], a: 0, hint: "Higher degree.", why: "Negligence must be <b>gross</b> for criminal liability." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "maxim", q: "Damnum sine injuria is not actionable.", r: "The law gives a remedy only for the violation of a legal right.", a: 0, hint: "Rights.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "defam", q: "Defamation is both a tort and a crime in India.", r: "BNS s.356 makes defamation an offence.", a: 0, hint: "Criminal provision.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "absolute", q: "An enterprise in a hazardous industry can escape liability by proving an act of God.", r: "Absolute liability does not admit the exceptions under Rylands v Fletcher.", a: 3, hint: "No exceptions.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "intent", q: "A person need not know of the restraint for false imprisonment.", a: true, hint: "Per se.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "neg", q: "A doctor is negligent whenever a treatment fails.", a: false, hint: "Reasonable skill.", why: "False: he is judged by the standard of a reasonably competent doctor." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "absolute", q: "Under absolute liability, escape of the dangerous thing is required.", a: false, hint: "Harm from activity.", why: "False: harm from the activity is enough." },
    { id: "q15", t: "match", d: "E", m: 4, c: "tort", q: "Match the case with its principle.", pairs: [["Ashby v White", "Voter wrongly stopped — injuria sine damno"], ["Gloucester Grammar School", "Lawful competition — damnum sine injuria"], ["Rylands v Fletcher", "Strict liability"], ["M.C. Mehta v. Union of India", "Absolute liability"]], hint: "Cases.", why: "Key cases." },
    { id: "q16", t: "match", d: "M", m: 4, c: "intent", q: "Match the tort with its example.", pairs: [["Assault", "Raising a stick within reach"], ["Battery", "Slapping someone in anger"], ["False imprisonment", "Locking a person in a room"], ["Trespass to land", "Entering a fenced plot without permission"]], hint: "Intentional torts.", why: "One example each." },
    { id: "q17", t: "match", d: "M", m: 4, c: "defence", q: "Match the defence with its meaning.", pairs: [["Volenti non fit injuria", "Consent to the risk"], ["Act of God", "Natural force beyond human foresight"], ["Contributory negligence", "Plaintiff's own fault reduces damages"], ["Statutory authority", "Act authorised by law, done without negligence"]], hint: "VAN ISPC.", why: "General defences." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "tort", q: "The person who commits a tort is called a ______.", acc: ["tortfeasor"], hint: "T…", why: "<b>Tortfeasor</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "neg", q: "Res ipsa loquitur means \"the thing speaks for ______\".", acc: ["itself"], hint: "I…", why: "<b>Itself</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "defam", q: "Criminal defamation is now covered by BNS section ______.", acc: ["356"], hint: "Three digits.", why: "<b>356</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "absolute", q: "Linking compensation to the size of the enterprise is the ______ pocket theory.", acc: ["deep"], hint: "D…", why: "<b>Deep</b> pocket." },
    { id: "q22", t: "short", d: "E", m: 1, c: "defam", q: "What is defamation in spoken form called?", acc: ["slander"], hint: "S…", why: "<b>Slander</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "absolute", q: "Which gas leaked in the case that created absolute liability?", acc: ["oleum", "oleum gas"], hint: "Delhi, 1985.", why: "<b>Oleum</b> gas." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "neg", q: "Explain the essentials of negligence.", hint: "DBD.", why: "", points: [{ p: "Duty of care owed to the plaintiff (Donoghue v Stevenson)", m: 1, k: ["duty"] }, { p: "Breach — failing to act as a reasonable person", m: 1, k: ["breach", "reasonable"] }, { p: "Damage caused by the breach, not too remote", m: 1, k: ["damage", "remote", "caused"] }], model: "<p>(i) The defendant owed the plaintiff a <b>duty of care</b> — the neighbour principle (Donoghue v Stevenson, 1932).</p><p>(ii) The defendant committed a <b>breach</b> by failing to act as a reasonable and prudent person would.</p><p>(iii) The plaintiff suffered <b>damage</b> caused by the breach, which is not too remote.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "maxim", q: "Distinguish between injuria sine damno and damnum sine injuria with cases.", hint: "Right vs loss.", why: "", points: [{ p: "Injuria sine damno: right violated without loss — actionable", m: 1, k: ["right", "without loss", "actionable"] }, { p: "Damnum sine injuria: loss without right violated — not actionable", m: 1, k: ["loss", "not actionable"] }, { p: "Cases: Bhim Singh / Ashby v White vs Gloucester Grammar School", m: 1, k: ["bhim singh", "ashby", "gloucester"] }], model: "<p>(i) <b>Injuria sine damno</b>: violation of a legal right without actual loss — <b>actionable per se</b>.</p><p>(ii) <b>Damnum sine injuria</b>: actual loss without violation of a legal right — <b>not actionable</b>.</p><p>(iii) Cases: <b>Bhim Singh v. State of J&K</b> (SC, 1985) and Ashby v White (1703) for the first; the <b>Gloucester Grammar School</b> case (1410) for the second.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "absolute", q: "Distinguish between strict liability and absolute liability (four points).", hint: "Origin, scope, escape, exceptions, compensation.", why: "", points: [{ p: "Origin: Rylands v Fletcher (1868) vs M.C. Mehta (1986)", m: 1, k: ["rylands", "mehta"] }, { p: "Applies to: escape of dangerous things vs hazardous enterprises", m: 1, k: ["escape", "hazardous"] }, { p: "Exceptions: five allowed vs none", m: 1, k: ["exception", "none", "no exception"] }, { p: "Compensation: ordinary vs deep pocket", m: 1, k: ["deep pocket", "ordinary"] }], model: "<p>(i) <b>Origin</b>: strict liability — Rylands v Fletcher (English, 1868); absolute liability — M.C. Mehta v. Union of India (SC, 1986).</p><p>(ii) <b>Applies to</b>: escape of dangerous things from land vs hazardous or inherently dangerous enterprises; escape is needed only for strict liability.</p><p>(iii) <b>Exceptions</b>: strict liability allows five (act of God, third party, consent, plaintiff's default, statute); absolute liability allows <b>none</b>.</p><p>(iv) <b>Compensation</b>: ordinary measure vs <b>deep pocket</b>, linked to the size and capacity of the enterprise.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "tort", q: "Distinguish between tort and crime (any four points).", hint: "Nature, who sues, remedy, compromise.", why: "", points: [{ p: "Private wrong vs public wrong against society", m: 1, k: ["private", "public"] }, { p: "Victim sues vs State prosecutes", m: 1, k: ["victim", "state", "prosecut"] }, { p: "Damages vs punishment under the BNS", m: 1, k: ["damages", "punish"] }, { p: "Compromise generally possible vs only compoundable offences", m: 1, k: ["compromise", "compound"] }], model: "<p>(i) A tort is a <b>private wrong</b>; a crime is a <b>public wrong</b> against society.</p><p>(ii) In a tort the <b>victim sues</b>; in a crime the <b>State prosecutes</b>.</p><p>(iii) The remedy in tort is <b>damages</b>; for a crime it is <b>punishment</b> under the BNS, 2023.</p><p>(iv) A tort can generally be <b>compromised</b>; only compoundable offences can be compromised in criminal law.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "defam", q: "What is defamation? Explain its essentials, kinds and defences.", hint: "False, refers, published; libel/slander; TFPC.", why: "", points: [{ p: "Definition: false statement lowering reputation among right-thinking people", m: 1, k: ["false", "reputation", "right-thinking"] }, { p: "Essentials: defamatory, refers to plaintiff, published to a third person", m: 1, k: ["refer", "publish", "third"] }, { p: "Kinds: libel (permanent) and slander (transient)", m: 1, k: ["libel", "slander"] }, { p: "Defences: truth and fair comment", m: 1, k: ["truth", "justification", "fair comment"] }, { p: "Defences: privilege (absolute/qualified) and consent", m: 1, k: ["privilege", "consent"] }, { p: "Also a crime: BNS s.356 (earlier IPC ss.499–500)", m: 1, k: ["356", "bns"] }], model: "<p><b>Defamation</b> is the publication of a false statement that tends to lower a person in the estimation of right-thinking members of society.</p><p><b>Essentials</b>: (i) the statement is <b>defamatory</b>; (ii) it <b>refers to the plaintiff</b> (even by innuendo); (iii) it is <b>published</b> to a third person.</p><p><b>Kinds</b>: <b>libel</b> — permanent form (print, picture, social-media post); <b>slander</b> — transient form (spoken words, gestures).</p><p><b>Defences</b>: <b>truth</b> (justification), <b>fair comment</b> on a public matter, <b>privilege</b> — absolute (Parliament, courts) or qualified (duty, no malice) — and <b>consent</b>.</p><p>Defamation is also a <b>crime</b> under <b>BNS s.356</b> (earlier IPC ss.499–500).</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "defence", q: "A court assesses a plaintiff's full loss at ₹10,00,000 and finds him 30% at fault. What damages are awarded?", o: ["₹7,00,000", "₹10,00,000", "₹3,00,000", "Nothing"], a: 0, hint: "Reduce by 30%.", why: "₹10,00,000 × 70% = <b>₹7,00,000</b> (contributory negligence)." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "intent", q: "Ravi threatens Sita over the phone from another city. Is it assault?", o: ["Generally no — no immediate force is possible", "Yes — always assault", "It is battery", "It is false imprisonment"], a: 0, hint: "Immediacy.", why: "Assault needs fear of <b>immediate</b> force." },
    { id: "q31", t: "case", d: "E", m: 1, c: "absolute", passage: "In December 1985, oleum gas leaked from a plant in a crowded part of Delhi, a year after the Bhopal tragedy. A public interest petition was already pending in the Supreme Court.", q: "Which rule did the Court create in this case?", o: ["Absolute liability", "Strict liability", "Volenti non fit injuria", "Res ipsa loquitur"], a: 0, hint: "No exceptions.", why: "<b>Absolute liability</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "absolute", passage: "Same case.", q: "How is compensation measured under this rule?", o: ["By the magnitude and capacity of the enterprise", "Only by actual medical bills", "Fixed at ₹50,000", "By the plaintiff's income only"], a: 0, hint: "Deep pocket.", why: "<b>Deep pocket</b> — size and capacity." },
    { id: "q33", t: "case", d: "C", m: 1, c: "absolute", passage: "Same case.", q: "Why did the Court go beyond Rylands v Fletcher?", o: ["Its exceptions were not enough for modern hazardous industries", "It was repealed", "It applied only to Delhi", "It required a contract"], a: 0, hint: "Indian conditions.", why: "Strict liability's <b>exceptions</b> were inadequate for hazardous industries." },
    { id: "q34", t: "st2", d: "E", m: 1, c: "intent", q: "Read the statements about intentional torts.", s1: "Battery needs actual contact.", s2: "Trespass to land is actionable per se.", a: 0, hint: "Definitions.", why: "Both are true." },
    { id: "q35", t: "st2", d: "M", m: 1, c: "defam", q: "Read the statements about defamation.", s1: "A false statement written only to the person concerned is defamation.", s2: "Truth is never a defence to civil defamation.", a: 1, hint: "Publication; justification.", why: "Both are false: it must be <b>published</b> to a third person, and <b>truth</b> is a defence." },
    { id: "q36", t: "st2", d: "C", m: 1, c: "defence", q: "Read the statements about defences.", s1: "Volenti non fit injuria is a partial defence.", s2: "Contributory negligence reduces damages in proportion to the plaintiff's fault.", a: 3, hint: "Complete vs partial.", why: "Statement I is false (volenti is <b>complete</b>). Statement II is true." },
    { id: "q37", t: "seq", d: "M", m: 1, c: "neg", q: "Arrange the elements a plaintiff must prove in negligence, in order.", items: ["Defendant owed a duty of care", "Defendant breached that duty", "Breach caused damage to the plaintiff"], hint: "DBD.", why: "Duty, breach, damage." },
    { id: "q38", t: "seq", d: "C", m: 1, c: "absolute", q: "Arrange these in chronological order.", items: ["Rylands v Fletcher lays down strict liability", "Bhopal gas tragedy", "Oleum gas leak in Delhi", "M.C. Mehta creates absolute liability"], hint: "1868 → 1984 → 1985 → 1986.", why: "1868, 1984, 1985, 1986." },
    { id: "q39", t: "pic", d: "E", m: 1, c: "intent", svg: `<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two panels. Panel A: a figure raises a fist toward another figure at close range, with a fear symbol and no contact. Panel B: the fist touches the other figure, with an impact star."><rect width="560" height="240" fill="#f6f8ff"/><g stroke="#333" stroke-width="2" fill="#fff"><rect x="15" y="15" width="255" height="210" rx="10"/><rect x="290" y="15" width="255" height="210" rx="10"/></g><g font-family="Arial" font-size="15" font-weight="800" text-anchor="middle"><text x="142" y="40">Panel A</text><text x="417" y="40">Panel B</text></g><g stroke="#333" stroke-width="3" fill="none" stroke-linecap="round"><circle cx="80" cy="85" r="16" fill="#ffd27a"/><path d="M80 101 L80 160 M80 160 L66 200 M80 160 L94 200 M80 118 L118 96"/><circle cx="200" cy="85" r="16" fill="#9fd0ff"/><path d="M200 101 L200 160 M200 160 L186 200 M200 160 L214 200 M200 118 L178 132 M200 118 L222 132"/><circle cx="355" cy="85" r="16" fill="#ffd27a"/><path d="M355 101 L355 160 M355 160 L341 200 M355 160 L369 200 M355 118 L455 100"/><circle cx="475" cy="85" r="16" fill="#9fd0ff"/><path d="M475 101 L475 160 M475 160 L461 200 M475 160 L489 200 M475 118 L497 132"/></g><circle cx="122" cy="94" r="7" fill="#ffd27a" stroke="#333" stroke-width="2"/><circle cx="458" cy="99" r="7" fill="#ffd27a" stroke="#333" stroke-width="2"/><text x="200" y="62" font-family="Arial" font-size="18" font-weight="800" text-anchor="middle" fill="#c62828">!</text><path d="M462 78 l4 10 l10 -4 l-6 9 l9 6 l-11 1 l1 11 l-7 -8 l-8 7 l2 -11 l-10 -3 l10 -4 z" fill="#ff6b6b" stroke="#333" stroke-width="1.5"/></svg>`, cap: "Two moments in a quarrel", q: "Which tort does Panel A show (fist raised, no contact)?", o: ["Assault", "Battery", "False imprisonment", "Trespass to land"], a: 0, hint: "Fear, no touch.", why: "Panel A is <b>assault</b> (reasonable fear of immediate force); Panel B, where contact is made, is <b>battery</b>." },
    { id: "q40", t: "pic", d: "M", m: 1, c: "strict", svg: `<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two columns. Left column, Strict liability, shows a reservoir and five open doors labelled Act of God, Third party, Consent, Plaintiff's fault and Statute. Right column, Absolute liability, shows a chemical plant and a single locked door labelled No exceptions."><rect width="560" height="250" fill="#f6f8ff"/><g stroke="#333" stroke-width="2"><rect x="15" y="15" width="255" height="220" rx="10" fill="#e2f0ff"/><rect x="290" y="15" width="255" height="220" rx="10" fill="#ffe3ef"/></g><g font-family="Arial" font-size="15" font-weight="800" text-anchor="middle"><text x="142" y="40">Liability X</text><text x="417" y="40">Liability Y</text></g><g stroke="#333" stroke-width="1.5" fill="#fff"><rect x="30" y="60" width="104" height="28" rx="6"/><rect x="150" y="60" width="104" height="28" rx="6"/><rect x="30" y="100" width="104" height="28" rx="6"/><rect x="150" y="100" width="104" height="28" rx="6"/><rect x="90" y="140" width="104" height="28" rx="6"/></g><g font-family="Arial" font-size="11" font-weight="700" text-anchor="middle"><text x="82" y="79">Act of God</text><text x="202" y="79">Third party</text><text x="82" y="119">Consent</text><text x="202" y="119">Plaintiff's fault</text><text x="142" y="159">Statute</text></g><text x="142" y="205" font-family="Arial" font-size="12" text-anchor="middle">Five escape doors open</text><rect x="352" y="70" width="130" height="80" rx="8" fill="#555" stroke="#333" stroke-width="2"/><rect x="402" y="104" width="30" height="24" rx="4" fill="#f9b91a" stroke="#333" stroke-width="1.5"/><path d="M408 104 v-8 a9 9 0 0 1 18 0 v8" fill="none" stroke="#333" stroke-width="3"/><text x="417" y="180" font-family="Arial" font-size="14" font-weight="800" text-anchor="middle">No exceptions</text><text x="417" y="205" font-family="Arial" font-size="12" text-anchor="middle">Hazardous enterprises</text></svg>`, cap: "Two kinds of no-fault liability", q: "Which rule is ‘Liability Y’ (one locked door, no exceptions)?", o: ["Absolute liability — M.C. Mehta (1986)", "Strict liability — Rylands v Fletcher", "Negligence", "Vicarious liability"], a: 0, hint: "Locks all doors.", why: "Y is <b>absolute liability</b>; X, with five exceptions, is strict liability." },
    { id: "q41", t: "mcq", d: "M", m: 1, c: "defam", q: "Which of the following are defences to defamation?", list: ["Truth (justification)", "Fair comment", "Res ipsa loquitur", "Privilege"], o: ["(i), (ii) and (iv)", "(i) and (iii)", "(iii) only", "All of these"], a: 0, hint: "TFPC.", why: "Res ipsa loquitur belongs to <b>negligence</b>." },
    { id: "q42", t: "mcq", d: "C", m: 1, c: "defence", q: "Which of the following is <b>NOT</b> a general defence in tort?", o: ["Damnum sine injuria", "Volenti non fit injuria", "Act of God", "Private defence"], a: 0, hint: "A maxim on liability.", why: "Damnum sine injuria explains <b>no liability</b>; it is not one of the general defences." },
    { id: "q43", t: "sa4", d: "M", m: 4, any: 4, c: "defence", q: "Explain any four general defences available in an action for tort.", hint: "VAN ISPC.", why: "", points: [{ p: "Volenti non fit injuria — consent to risk", m: 1, k: ["volenti"] }, { p: "Act of God — natural force beyond foresight", m: 1, k: ["act of god"] }, { p: "Inevitable accident — unavoidable with reasonable care", m: 1, k: ["inevitable"] }, { p: "Necessity — harm to prevent greater harm", m: 1, k: ["necessity"] }, { p: "Statutory authority — authorised by law, no negligence", m: 1, k: ["statutory"] }, { p: "Private defence — reasonable force", m: 1, k: ["private defence"] }, { p: "Contributory negligence — reduces damages", m: 1, k: ["contributory"] }], model: "<p>(i) <b>Volenti non fit injuria</b>: one who freely consents to a risk cannot complain — a spectator at a cricket match.</p><p>(ii) <b>Act of God</b>: natural forces so unexpected that no human foresight could guard against them.</p><p>(iii) <b>Inevitable accident</b>: an accident that could not be avoided by reasonable care.</p><p>(iv) <b>Contributory negligence</b>: the plaintiff's own fault reduces damages in proportion. (Also: necessity, statutory authority, private defence.)</p>" }
  ],
  find: {
    mcq: [
      { s: "Civil wrong, not a contract breach.", o: ["Tort", "Crime", "Contract", "Trust"], a: 0, c: "tort", d: "E", why: "<b>Tort</b>." },
      { s: "Victim sues for damages; State does not prosecute.", o: ["Tort", "Crime", "Wager", "Treaty"], a: 0, c: "tort", d: "M", why: "<b>Tort</b>." },
      { s: "MLA illegally detained gets ₹50,000.", o: ["Injuria sine damno", "Damnum sine injuria", "Volenti", "Res ipsa"], a: 0, c: "maxim", d: "E", why: "<b>Bhim Singh</b>." },
      { s: "Flyover lawfully cuts a dhaba's customers.", o: ["Damnum sine injuria", "Injuria sine damno", "Negligence", "Battery"], a: 0, c: "maxim", d: "C", why: "<b>Loss, no right violated</b>." },
      { s: "Stick raised within striking distance.", o: ["Assault", "Battery", "Slander", "Trespass"], a: 0, c: "intent", d: "E", why: "<b>Assault</b>." },
      { s: "Guard locks a shopper in a room.", o: ["False imprisonment", "Assault", "Libel", "Negligence"], a: 0, c: "intent", d: "M", why: "<b>Total restraint</b>." },
      { s: "False tweet that G cheated in exams.", o: ["Libel", "Slander", "Battery", "Trespass"], a: 0, c: "defam", d: "E", why: "<b>Libel</b>." },
      { s: "Honest review: food was cold.", o: ["Fair comment defence", "Libel", "Slander", "Battery"], a: 0, c: "defam", d: "C", why: "<b>Fair comment</b>." },
      { s: "Open manhole without a barricade.", o: ["Negligence", "Defamation", "Assault", "Absolute liability"], a: 0, c: "neg", d: "E", why: "<b>Breach of duty of care</b>." },
      { s: "Swab left inside a patient.", o: ["Res ipsa loquitur", "Volenti", "Damnum sine injuria", "Slander"], a: 0, c: "neg", d: "M", why: "<b>Res ipsa</b>." },
      { s: "Reservoir bursts into a neighbour's mine.", o: ["Strict liability", "Defamation", "Assault", "Fair comment"], a: 0, c: "strict", d: "E", why: "<b>Rylands</b>." },
      { s: "Unprecedented earthquake breaks a dam.", o: ["Act of God exception", "Absolute liability", "Battery", "Libel"], a: 0, c: "strict", d: "C", why: "<b>Act of God</b>." },
      { s: "Pesticide plant leaks gas into a colony.", o: ["Absolute liability", "Strict liability with exceptions", "Volenti", "Damnum sine injuria"], a: 0, c: "absolute", d: "E", why: "<b>M.C. Mehta</b>." },
      { s: "Bigger enterprise, bigger compensation.", o: ["Deep pocket theory", "Volenti", "Fair comment", "Novation"], a: 0, c: "absolute", d: "M", why: "<b>Deep pocket</b>." },
      { s: "Spectator hit by a six.", o: ["Volenti non fit injuria", "Battery", "Absolute liability", "Libel"], a: 0, c: "defence", d: "E", why: "<b>Consent to risk</b>." },
      { s: "Jaywalker's damages cut by 30%.", o: ["Contributory negligence", "Act of God", "Privilege", "Trespass"], a: 0, c: "defence", d: "M", why: "<b>Partial defence</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["WAR essentials.", "Meaning and essentials of a tort", "tort"], ["Gloucester Grammar School.", "Injuria sine damno and damnum sine injuria", "maxim"], ["Libel and slander.", "Defamation", "defam"], ["Donoghue v Stevenson.", "Negligence", "neg"], ["Rylands v Fletcher.", "Strict liability", "strict"], ["Oleum gas leak.", "Absolute liability", "absolute"]] }
    ],
    wrong: [
      { stmts: ["Assault needs no contact.", "Battery needs contact.", "False imprisonment needs the victim's knowledge at the time.", "Trespass is actionable per se."], a: 2, c: "intent", why: "The person need <b>not</b> know of the restraint." },
      { stmts: ["Libel is permanent.", "Slander is transient.", "A statement told only to the person is published.", "Defamation is also a crime."], a: 2, c: "defam", why: "Publication needs a <b>third person</b>." },
      { stmts: ["Strict liability has exceptions.", "Absolute liability has no exceptions.", "Absolute liability allows an act of God defence.", "Deep pocket links compensation to size."], a: 2, c: "absolute", why: "Absolute liability allows <b>no</b> exceptions." }
    ],
    para: [
      { target: "Negligence", c: "neg", sents: ["The shop had a new signboard.", "The floor was mopped and left wet with no warning sign, and a customer slipped and broke her wrist.", "Music played inside.", "The sale ended on Sunday."], a: 1, why: "<b>Duty, breach, damage</b>." },
      { target: "Absolute liability", c: "absolute", sents: ["The town has a famous temple.", "Gas from the chemical plant made hundreds ill, and the court ordered the company to pay in proportion to its size, whatever the cause.", "Buses ran late.", "It was a cold night."], a: 1, why: "<b>M.C. Mehta rule</b>." },
      { target: "Injuria sine damno and damnum sine injuria", c: "maxim", sents: ["Elections were held in March.", "A voter was wrongly turned away at the booth and won his case, though his candidate had won anyway.", "Ink marks were on fingers.", "The booth was a school."], a: 1, why: "<b>Ashby v White</b>." }
    ],
    explain: [
      { s: "Lawful competition is not a tort.", o: ["No legal right is violated", "No loss occurs", "It is a crime", "Competition is banned"], a: 0, c: "maxim", why: "<b>Damnum sine injuria</b>." },
      { s: "A doctor whose accepted treatment failed was not liable.", o: ["He used reasonable skill (Jacob Mathew)", "Doctors are never liable", "The patient consented to death", "It was an act of God"], a: 0, c: "neg", why: "<b>Standard of care</b>." },
      { s: "The reservoir owner was liable without negligence.", o: ["Strict liability for escape of a dangerous thing", "He defamed the neighbour", "He assaulted the miner", "He was a trespasser"], a: 0, c: "strict", why: "<b>Rylands</b>." },
      { s: "The plant cannot plead act of God.", o: ["Absolute liability allows no exceptions", "Act of God never exists", "The plant is a government body", "Residents consented"], a: 0, c: "absolute", why: "<b>No exceptions</b>." }
    ]
  },
  anims: [
    { id: "a1", t: "What is a tort?", icon: "⚖️", scenes: [
      { k: "title", h: "Law of Torts", sub: "Civil wrongs, decided by cases", say: "A tort is a civil wrong, other than a breach of contract, for which the victim sues for damages." },
      { k: "compare", h: "Tort vs crime", left: { h: "Tort", items: ["Private wrong", "Victim sues", "Damages"] }, right: { h: "Crime", items: ["Public wrong", "State prosecutes", "Punishment (BNS)"] }, say: "In a tort the victim is compensated; in a crime the State punishes." } ] },
    { id: "a2", t: "Rights, not every loss", icon: "🛡️", scenes: [
      { k: "compare", h: "Two maxims", left: { h: "Injuria sine damno", items: ["Right violated", "No loss", "Actionable", "Bhim Singh, 1985"] }, right: { h: "Damnum sine injuria", items: ["Loss suffered", "No right violated", "Not actionable", "Gloucester School"] }, say: "The law protects rights, not every loss." } ] },
    { id: "a3", t: "Intentional torts", icon: "✋", scenes: [
      { k: "flow", h: "From threat to wrong", items: [{ t: "Assault", s: "Fear of force" }, { t: "Battery", s: "Contact" }, { t: "False imprisonment", s: "Total restraint" }, { t: "Trespass", s: "Entry on land" }], say: "Assault is fear of immediate force, battery is contact, false imprisonment is total restraint, and trespass is unlawful entry." },
      { k: "bullets", h: "Defamation", items: [{ i: "📰", t: "Libel", s: "Permanent: post, print" }, { i: "🗣️", t: "Slander", s: "Spoken, transient" }, { i: "🛡️", t: "Defences", s: "Truth, fair comment, privilege, consent" }, { i: "⚖️", t: "Also a crime", s: "BNS s.356" }], say: "Defamation can be libel or slander; it is also a crime under section 356 of the BNS." } ] },
    { id: "a4", t: "Negligence", icon: "🩺", scenes: [
      { k: "pyramid", h: "Don't Be Dumb", items: [{ t: "Damage", s: "Caused by the breach" }, { t: "Breach", s: "Below reasonable care" }, { t: "Duty of care", s: "Neighbour principle" }], say: "Negligence needs a duty of care, its breach and resulting damage." },
      { k: "quote", h: "Res ipsa loquitur —<br>the thing speaks for itself.", icon: "🩹", say: "Some accidents themselves suggest negligence, like a swab left inside a patient." } ] },
    { id: "a5", t: "Strict vs absolute", icon: "☣️", scenes: [
      { k: "compare", h: "No-fault liability", left: { h: "Strict (1868)", items: ["Escape needed", "Five exceptions", "Ordinary compensation"] }, right: { h: "Absolute (1986)", items: ["Hazardous industry", "No exceptions", "Deep pocket"] }, say: "Strict liability has escape doors; absolute liability, created after the oleum gas leak, locks them all." },
      { k: "bars", h: "Contributory negligence (invented ₹)", items: [{ t: "Full loss", v: 100, l: "₹10,00,000", c: "var(--orange)" }, { t: "Plaintiff 30% at fault", v: 30, l: "− ₹3,00,000", c: "var(--wrong)" }, { t: "Damages awarded", v: 70, l: "₹7,00,000", c: "var(--green)" }], say: "When the plaintiff shares the fault, damages are reduced in proportion." } ] }
  ]
});
