/* Revision Arena · Class XII Legal Studies · Unit 4C · Criminal Laws in India (BNS, BNSS, BSA in force from 1 July 2024). Facts follow the site's own notes; real cases only as cited there. People in cases are invented. */
NFArena.register({
  id: "legal12-criminal", cls: "XII", subject: "Legal Studies", unit: "Unit 4C · Criminal Laws in India", num: "4C",
  title: "Criminal Laws in India",
  tagline: "Crime as a public wrong, the new BNS, BNSS and BSA (1 July 2024), elements and stages of crime, general exceptions, FIR to trial with Lalita Kumari, and key changes and landmark rulings.",
  notesLink: "../#legal12-criminal",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Legal Studies hard: about 4 pages. The new criminal laws, elements and stages of crime, FIR, bail and rights of the accused as clue tables, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.", url:"print/legal12-criminal-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: BNS, BNSS and BSA, actus reus and mens rea, cognizable vs non-cognizable, Zero FIR, rights of the accused, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/legal12-criminal-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    crime: { n: "Crime and the new codes", s: "codes" },
    elem: { n: "Elements of crime", s: "elem" },
    stage: { n: "Stages of crime", s: "elem" },
    exc: { n: "General exceptions", s: "exc" },
    fir: { n: "FIR and investigation", s: "proc" },
    bail: { n: "Arrest, bail and trial", s: "proc" },
    change: { n: "Key changes and landmark rulings", s: "change" }
  },
  overview: {
    text: "A <b>crime</b> is a wrong against society: the <b>State</b> investigates, prosecutes and the court <b>punishes</b>. From <b>1 July 2024</b>, the <b>Bharatiya Nyaya Sanhita (BNS)</b> replaced the IPC, 1860; the <b>Bharatiya Nagarik Suraksha Sanhita (BNSS)</b> replaced the CrPC, 1973; and the <b>Bharatiya Sakshya Adhiniyam (BSA)</b> replaced the Indian Evidence Act, 1872. Crimes committed before that date are still tried under the old laws.",
    points: [
      "Elements (HMAI): Human being, Mens rea, Actus reus, Injury.",
      "Stages: intention → preparation → attempt → commission; attempt and commission are punishable.",
      "FIR: BNSS s.173 (Zero FIR, e-FIR); registration mandatory for cognizable offences — Lalita Kumari (SC, 2013).",
      "Murder IPC 302 → BNS 103; theft 379 → 303; cheating 420 → 318; sedition omitted, BNS s.152 added."
    ],
    map: {
      center: "Criminal law",
      branches: [
        { t: "New codes", c: ["BNS (IPC)", "BNSS (CrPC)", "BSA (Evidence)"] },
        { t: "Crime", c: ["HMAI", "Four stages"] },
        { t: "Exceptions", c: ["Child < 7", "Unsound mind", "Private defence"] },
        { t: "Procedure", c: ["FIR s.173", "24-hour rule", "Charge-sheet", "Trial"] }
      ]
    }
  },
  sections: [
    {
      id: "codes", title: "Crime and the new codes", sub: "From IPC to BNS", icon: "📕", color: "#2F6BFF",
      quick: [
        "Theft, murder and cheating harm the victim but also the <b>whole society</b>. So the <b>State</b> investigates through the police, <b>prosecutes</b> in court, and the court <b>punishes</b> the offender — that is why a case is titled “State v. X”. In a tort or breach of contract, the victim sues for compensation.",
        "From <b>1 July 2024</b>: <b>BNS</b> (358 sections) replaced the Indian Penal Code, 1860; <b>BNSS</b> (531 sections) replaced the Code of Criminal Procedure, 1973; <b>BSA</b> (170 sections) replaced the Indian Evidence Act, 1872.",
        "<b>Substantive law</b> defines offences and punishments (BNS). <b>Procedural law</b> says how cases are investigated and tried (BNSS). The BSA governs evidence.",
        "Offences committed <b>before 1 July 2024</b> continue to be tried under the <b>IPC and CrPC</b>; a theft in May 2024 is an IPC offence."
      ],
      cards: [
        { t: "Codes hook", tag: "hook", b: "<p><b>IPC → BNS · CrPC → BNSS · Evidence Act → BSA</b> (1 July 2024).</p>" }
      ],
      exam: ["Which laws replaced the IPC, CrPC and Evidence Act, and from when?", "Distinguish between substantive and procedural criminal law."]
    },
    {
      id: "elem", title: "Elements and stages", sub: "Guilty mind, guilty act", icon: "🧠", color: "#7B4DFF",
      quick: [
        "Elements of a crime (<b>HMAI</b>): a <b>Human being</b> under a legal duty and capable of punishment; <b>Mens rea</b> — guilty mind (intention, knowledge, rashness or negligence); <b>Actus reus</b> — a guilty act or illegal omission; <b>Injury</b> — harm to body, mind, reputation or property.",
        "Maxim: <b><i>actus non facit reum nisi mens sit rea</i></b> — the act does not make one guilty unless the mind is also guilty.",
        "Stages: <b>intention</b> (not punishable) → <b>preparation</b> (generally not punishable; only for a few grave offences such as <b>waging war</b>) → <b>attempt</b> (punishable) → <b>commission</b> (punishable).",
        "Example: planning a bank robbery in your head is not a crime; buying tools mostly is not; breaking the lock is an attempt; taking the money is the crime."
      ],
      cards: [
        { t: "Elements hook", tag: "hook", b: "<p><b>“Hum Main Aap Injured”</b> — Human, Mens rea, Actus reus, Injury.</p>" }
      ],
      exam: ["Explain the essential elements of a crime.", "Explain the stages of a crime."]
    },
    {
      id: "exc", title: "General exceptions", sub: "BNS ss.14–44", icon: "🛡️", color: "#12B5A6",
      quick: [
        "<b>General exceptions</b> are situations where an act that looks like an offence is <b>not a crime</b> (BNS ss.14–44).",
        "<b>Child</b>: an act of a child <b>below 7</b> is never an offence (s.20); a child of <b>7–12</b> commits no offence if of <b>immature understanding</b> (s.21).",
        "<b>Unsound mind</b> (s.22) and <b>involuntary intoxication</b> (s.23); also <b>mistake of fact</b>, <b>accident</b>, <b>necessity</b>, <b>judicial acts</b> (a judge ordering imprisonment) and <b>consent</b> within limits.",
        "<b>Private defence</b> of body and property with <b>reasonable force</b> (ss.34–44); it can extend to causing death in grave cases (s.38)."
      ],
      cards: [
        { t: "Exceptions hook", tag: "hook", b: "<p><b>“The referee's no-foul rulebook”</b> — a toddler's push, a sleepwalker's fall, a punch to stop an attacker.</p>" }
      ],
      exam: ["Explain any four general exceptions under the BNS.", "What is the right of private defence?"]
    },
    {
      id: "proc", title: "FIR to trial", sub: "Procedure under the BNSS", icon: "🚔", color: "#FF8A1F",
      quick: [
        "Path: <b>FIR → investigation and arrest → charge-sheet (s.193) → charges framed → trial → judgment → appeal</b>.",
        "<b>FIR</b> (First Information Report, <b>BNSS s.173</b>) is the first record of a <b>cognizable offence</b>. A <b>Zero FIR</b> can be lodged at any police station regardless of where the offence happened and then transferred; an <b>e-FIR</b> can be filed electronically.",
        "<b>Lalita Kumari v. Government of Uttar Pradesh</b> (Supreme Court Constitution Bench, 12 November 2013): when a girl went missing and police delayed, the Court held that <b>registration of an FIR is mandatory</b> when information discloses a cognizable offence; a preliminary inquiry is allowed only in limited cases.",
        "<b>Cognizable</b>: police may arrest without warrant; <b>non-cognizable</b>: warrant needed. An arrested person must be produced before a <b>magistrate within 24 hours</b> (Art. 22(2)). <b>Bail</b> is a <b>right</b> in bailable offences and at the <b>court's discretion</b> in non-bailable ones.",
        "The accused is <b>presumed innocent</b>; guilt must be proved <b>beyond reasonable doubt</b>."
      ],
      cards: [
        { t: "Procedure hook", tag: "hook", b: "<p><b>“A relay”</b> — police (FIR, investigation) → prosecutor (charges, evidence) → judge (verdict).</p>" }
      ],
      exam: ["What is a Zero FIR?", "Distinguish between cognizable and non-cognizable offences."]
    },
    {
      id: "change", title: "What changed in 2024", sub: "And landmark rulings", icon: "📜", color: "#E0457B",
      quick: [
        "Renumbering: murder <b>IPC 302 → BNS 103</b>; theft <b>379 → 303</b>; cheating <b>420 → 318</b>; defamation <b>499–500 → 356</b>; FIR <b>CrPC 154 → BNSS 173</b>.",
        "<b>Sedition</b> (IPC s.124A) has been <b>omitted</b>; <b>BNS s.152</b> punishes acts endangering the <b>sovereignty, unity and integrity</b> of India.",
        "New: <b>community service</b> as a punishment for minor offences; <b>organised crime</b> and <b>terrorism</b> defined; <b>mob lynching</b> specifically punished (s.103(2)).",
        "Digital procedure: <b>electronic records are documents</b> (BSA); <b>videography of searches</b>; trials can be held electronically; e-FIR.",
        "Courts had already changed older crimes: <b>triple talaq</b> void (Shayara Bano, 2017); consensual same-sex acts decriminalised (<b>Navtej Singh Johar</b>, 2018); adultery struck down (<b>Joseph Shine</b>, 2018)."
      ],
      cards: [
        { t: "Changes hook", tag: "hook", b: "<p><b>“Renovated old house”</b> — same foundation, new room numbers (302→103), some rooms demolished (124A), some built (community service).</p>" }
      ],
      exam: ["Discuss the major changes brought by the new criminal laws.", "What has replaced sedition in the BNS?"]
    }
  ],
  flashcards: [
    { k: "Codes", c: "crime", q: "What replaced the IPC, and from when?", a: "Bharatiya Nyaya Sanhita (BNS), from 1 July 2024." },
    { k: "Codes", c: "crime", q: "What replaced the CrPC?", a: "Bharatiya Nagarik Suraksha Sanhita (BNSS)." },
    { k: "Codes", c: "crime", q: "What replaced the Indian Evidence Act?", a: "Bharatiya Sakshya Adhiniyam (BSA)." },
    { k: "Codes", c: "crime", q: "Which law applies to a theft of May 2024?", a: "The IPC (offence before 1 July 2024)." },
    { k: "Elements", c: "elem", q: "Four elements of crime?", a: "Human being, mens rea, actus reus, injury." },
    { k: "Elements", c: "elem", q: "Mens rea means?", a: "Guilty mind." },
    { k: "Stages", c: "stage", q: "Which stages are punishable?", a: "Attempt and commission (preparation only for a few grave offences)." },
    { k: "Exceptions", c: "exc", q: "Age below which a child commits no offence?", a: "7 (BNS s.20)." },
    { k: "Exceptions", c: "exc", q: "Child of 7–12?", a: "No offence if of immature understanding (s.21)." },
    { k: "Exceptions", c: "exc", q: "Sections on private defence?", a: "BNS ss.34–44." },
    { k: "FIR", c: "fir", q: "FIR section under the BNSS?", a: "Section 173." },
    { k: "FIR", c: "fir", q: "What is a Zero FIR?", a: "An FIR lodged at any police station regardless of jurisdiction, then transferred." },
    { k: "FIR", c: "fir", q: "Principle of Lalita Kumari (2013)?", a: "FIR registration is mandatory for a cognizable offence." },
    { k: "Bail", c: "bail", q: "Time limit to produce an arrested person?", a: "Within 24 hours before a magistrate (Art. 22(2))." },
    { k: "Bail", c: "bail", q: "Bail in a bailable offence?", a: "A right." },
    { k: "Change", c: "change", q: "Murder under the BNS?", a: "Section 103 (earlier IPC 302)." },
    { k: "Change", c: "change", q: "What replaced sedition?", a: "BNS s.152 — acts endangering sovereignty, unity and integrity." },
    { k: "Change", c: "change", q: "A new punishment for minor offences?", a: "Community service." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "The lock-cutter",
      text: "<p>Rahul buys a lock-cutter, planning to steal a bicycle parked outside his school. He is stopped before he goes near the bicycle.</p>",
      qs: [
        { q: "Which stage of crime has Rahul reached? Is it punishable?", m: 2, type: "Stages", c: "stage", hint: "Tools bought.", points: [{ p: "Preparation", m: 1, k: ["preparation"] }, { p: "Generally not punishable (only for a few grave offences)", m: 1, k: ["not punishable", "generally not"] }], structure: ["Stage, rule."], model: "<p>Rahul has reached <b>preparation</b>. Preparation is <b>generally not punishable</b>; only a few grave offences (like waging war) punish it.</p>" },
        { q: "If he had started cutting the lock, which stage?", m: 1, type: "Stages", c: "stage", hint: "Punishable.", points: [{ p: "Attempt", m: 1, k: ["attempt"] }], structure: ["One word."], model: "<p><b>Attempt</b> — punishable.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "The new law",
      text: "<p>A murder was committed in August 2025. The charge-sheet cites “Section 302 IPC” and the FIR was registered “under Section 154 CrPC”.</p>",
      qs: [
        { q: "Correct both references.", m: 2, type: "Old → new", c: "change", hint: "After 1 July 2024.", points: [{ p: "Murder — BNS s.103", m: 1, k: ["103"] }, { p: "FIR — BNSS s.173", m: 1, k: ["173"] }], structure: ["Two corrections."], model: "<p>Since the offence was after 1 July 2024: murder is punished under <b>BNS s.103</b>, and the FIR is under <b>BNSS s.173</b>.</p>" },
        { q: "Which Act now governs evidence such as CCTV footage?", m: 1, type: "BSA", c: "crime", hint: "Sakshya.", points: [{ p: "Bharatiya Sakshya Adhiniyam (BSA)", m: 1, k: ["sakshya", "bsa"] }], structure: ["One line."], model: "<p>The <b>Bharatiya Sakshya Adhiniyam</b>, which treats electronic records as documents.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "The snatched phone",
      text: "<p>Meera went to a police station to report that her phone was snatched. The officer refused to write an FIR, saying he would “inquire first”.</p>",
      qs: [
        { q: "Advise Meera with the law and a decided case.", m: 3, type: "FIR mandatory", c: "fir", hint: "Cognizable.", points: [{ p: "Snatching is a cognizable offence; FIR under BNSS s.173", m: 1, k: ["cognizable", "173"] }, { p: "Registration is mandatory — Lalita Kumari v. Govt of UP (SC, 2013)", m: 1, k: ["lalita kumari", "mandatory"] }, { p: "Preliminary inquiry only in limited cases; she may also file an e-FIR or Zero FIR", m: 1, k: ["preliminary", "e-fir", "zero fir", "limited"] }], structure: ["Offence, rule, case, option."], model: "<p>Snatching is a <b>cognizable offence</b>, so an FIR must be registered under <b>BNSS s.173</b>. In <b>Lalita Kumari v. Government of Uttar Pradesh</b> (SC Constitution Bench, 2013), the Court held that <b>registration of an FIR is mandatory</b> when a cognizable offence is disclosed; a preliminary inquiry is allowed only in limited cases. Meera can insist on the FIR, or use an <b>e-FIR</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Three incidents",
      text: "<p>(a) A 6-year-old pushes a classmate, who falls and is hurt. (b) A judge orders a convicted man to be imprisoned. (c) Kunal punches an attacker who is trying to stab him.</p>",
      qs: [
        { q: "Is any of these an offence? Name the general exception in each.", m: 3, type: "Exceptions", c: "exc", hint: "BNS ss.14–44.", points: [{ p: "(a) Child below 7 — no offence (s.20)", m: 1, k: ["below 7", "child", "20"] }, { p: "(b) Judicial act — no offence", m: 1, k: ["judicial"] }, { p: "(c) Private defence with reasonable force (ss.34–44)", m: 1, k: ["private defence"] }], structure: ["Three labels."], model: "<p>None is an offence. (a) An act of a <b>child below 7</b> is never an offence (BNS s.20). (b) A <b>judicial act</b> is not an offence. (c) Kunal used <b>private defence</b> with reasonable force (ss.34–44).</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "State v. Arjun (fictional)",
      text: "<p>Day 1, 21:00: a shop owner reports a robbery at a police station 20 km from his shop. Day 2, 10:00: police arrest Arjun. Day 3, 11:00: Arjun is still in the lock-up; he has not seen a magistrate. He asks for bail.</p>",
      qs: [
        { q: "Point out what the law requires at each step.", m: 3, type: "Procedure", c: "bail", hint: "Zero FIR, 24 hours, bail.", points: [{ p: "Station must register a Zero FIR (BNSS s.173) and transfer it", m: 1, k: ["zero fir", "173"] }, { p: "Arjun must be produced before a magistrate within 24 hours (Art. 22(2)) — 25 hours is a violation", m: 1, k: ["24 hours", "22", "magistrate"] }, { p: "Robbery is non-bailable: bail at the court's discretion; guilt to be proved beyond reasonable doubt", m: 1, k: ["discretion", "non-bailable", "reasonable doubt"] }], structure: ["FIR, arrest, bail."], model: "<p>(i) The station cannot refuse for lack of jurisdiction — it must register a <b>Zero FIR</b> under <b>BNSS s.173</b> and transfer it. (ii) Arjun must be produced before a <b>magistrate within 24 hours</b> (Art. 22(2)); 25 hours later he still has not been — a violation. (iii) For a non-bailable offence like robbery, bail is at the <b>court's discretion</b>; he is presumed innocent until proved guilty <b>beyond reasonable doubt</b>.</p>" }
      ]
    },
    {
      id: "c6", lvl: 3, title: "Quote the lines",
      text: "<p>A lecturer says: <i>\"the act alone does not make a man guilty — the law also asks what was going on in his mind\"</i>. A guide book written in 2026 says: <i>\"sedition is no longer a crime by that name; the new code instead punishes acts endangering the sovereignty, unity and integrity of India\"</i>.</p>",
      qs: [
        { q: "Identify the concept in each quote. Quote the lines and explain each.", m: 4, type: "Identify + quote + explain", c: "elem", ans: "Mens rea (actus non facit reum nisi mens sit rea); BNS s.152 replacing sedition", keys: ["mens rea", "guilty mind"], alt: "152",
          hint: "Guilty mind · sedition omitted.",
          points: [{ p: "<b>Mens rea</b> (guilty mind) identified, with the quote about the mind", m: 1, k: ["mens rea", "guilty mind"] }, { p: "Explanation: actus non facit reum nisi mens sit rea — crime needs mens rea + actus reus", m: 1, k: ["actus non facit", "actus reus", "both"] }, { p: "<b>BNS s.152</b> (sedition omitted) identified, with the quote about sovereignty", m: 1, k: ["152", "sedition"] }, { p: "Explanation: IPC s.124A omitted; BNS in force from 1 July 2024", m: 1, k: ["124a", "omitted", "1 july 2024", "2024"] }],
          structure: ["Quote 1: concept, quote, explanation.", "Quote 2: concept, quote, explanation."],
          model: "<p>(i) <b>Mens rea</b>: <i>\"the act alone does not make a man guilty — the law also asks what was going on in his mind\"</i>. This is the maxim <b><i>actus non facit reum nisi mens sit rea</i></b>: a crime needs both a guilty mind (mens rea) and a guilty act (actus reus).</p><p>(ii) <b>BNS s.152</b>: <i>\"sedition is no longer a crime by that name; the new code instead punishes acts endangering the sovereignty, unity and integrity of India\"</i>. <b>IPC s.124A (sedition) was omitted</b>; from <b>1 July 2024</b> BNS s.152 covers acts endangering India's sovereignty, unity and integrity.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "crime", q: "The BNS replaced the:", o: ["Indian Penal Code, 1860", "CrPC, 1973", "Indian Evidence Act, 1872", "Constitution"], a: 0, hint: "Substantive.", why: "<b>IPC</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "elem", q: "A guilty mind is called:", o: ["Mens rea", "Actus reus", "Res judicata", "Ratio"], a: 0, hint: "Mind.", why: "<b>Mens rea</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "exc", q: "A child below what age commits no offence?", o: ["7", "12", "16", "18"], a: 0, hint: "s.20.", why: "<b>7</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "fir", q: "An FIR is now registered under:", o: ["BNSS s.173", "CrPC s.154 (in force)", "BSA s.63", "BNS s.103"], a: 0, hint: "Procedure code.", why: "<b>BNSS s.173</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "change", q: "Murder is now punished under:", o: ["BNS s.103", "BNS s.302", "BNSS s.173", "BNS s.318"], a: 0, hint: "Not 302.", why: "<b>BNS s.103</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "bail", q: "In a bailable offence, bail is:", o: ["A right", "At the court's discretion", "Never given", "Given only by police after trial"], a: 0, hint: "Bailable.", why: "<b>A right</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "change", q: "Sedition (IPC s.124A) has been:", o: ["Omitted; BNS s.152 added", "Kept as BNS s.124A", "Moved to the BSA", "Made a civil wrong"], a: 0, hint: "152.", why: "<b>Omitted</b>; s.152 added." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "fir", q: "Lalita Kumari v. Govt of UP (2013) held that:", o: ["FIR registration is mandatory for cognizable offences", "Police must always inquire first", "FIRs are optional", "Only magistrates can register FIRs"], a: 0, hint: "Constitution Bench.", why: "FIR registration is <b>mandatory</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "crime", q: "A murder committed in March 2024 is tried under BNS s.103.", r: "The BNS came into force on 1 July 2024 and does not apply to earlier offences.", a: 3, hint: "Date.", why: "A is false (IPC applies); R is true." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "stage", q: "Attempt to commit a crime is punishable.", r: "Attempt goes beyond preparation towards commission.", a: 0, hint: "Stages.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "crime", q: "A murder case is titled “State v. X”.", r: "In a crime, the victim alone sues for compensation.", a: 2, hint: "State prosecutes.", why: "A is true; R is false." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "stage", q: "A mere intention to commit a crime is punishable.", a: false, hint: "Mind only.", why: "False." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "change", q: "Community service is a new punishment under the BNS.", a: true, hint: "Minor offences.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "fir", q: "A Zero FIR can be registered only at the police station of the area of the offence.", a: false, hint: "Any station.", why: "False: <b>any</b> station, then transferred." },
    { id: "q15", t: "match", d: "E", m: 4, c: "crime", q: "Match the old law with the new.", pairs: [["Indian Penal Code, 1860", "BNS"], ["CrPC, 1973", "BNSS"], ["Indian Evidence Act, 1872", "BSA"], ["IPC s.124A (sedition)", "BNS s.152"]], hint: "1 July 2024.", why: "Replacements." },
    { id: "q16", t: "match", d: "M", m: 4, c: "change", q: "Match the offence with its BNS section.", pairs: [["Murder", "103"], ["Theft", "303"], ["Cheating", "318"], ["Defamation", "356"]], hint: "Renumbered.", why: "New section numbers." },
    { id: "q17", t: "match", d: "M", m: 4, c: "exc", q: "Match the situation with the exception.", pairs: [["Child of 5 pushes a friend", "Child below 7"], ["Judge orders imprisonment", "Judicial act"], ["Punch to stop a stabbing", "Private defence"], ["Drink spiked without knowledge", "Involuntary intoxication"]], hint: "No foul.", why: "General exceptions." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "crime", q: "The new criminal laws came into force on 1 July ______.", acc: ["2024"], hint: "Year.", why: "<b>2024</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "bail", q: "An arrested person must be produced before a magistrate within ______ hours.", acc: ["24", "twenty-four", "twenty four"], hint: "A day.", why: "<b>24</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "elem", q: "A guilty act or illegal omission is called actus ______.", acc: ["reus"], hint: "R…", why: "<b>Reus</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "bail", q: "Guilt must be proved beyond ______ doubt.", acc: ["reasonable"], hint: "R…", why: "<b>Reasonable</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "fir", q: "Expand FIR.", acc: ["first information report"], hint: "First…", why: "<b>First Information Report</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "exc", q: "Which BNS sections deal with private defence?", acc: ["34-44", "34–44", "ss.34-44", "ss.34–44", "34 to 44"], hint: "Thirties to forties.", why: "<b>ss.34–44</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "elem", q: "Explain the essential elements of a crime.", hint: "HMAI.", why: "", points: [{ p: "Human being under a legal duty, capable of punishment", m: 1, k: ["human"] }, { p: "Mens rea — guilty mind; actus reus — guilty act or omission", m: 1, k: ["mens rea", "actus reus"] }, { p: "Injury to body, mind, reputation or property", m: 1, k: ["injury"] }], model: "<p>(i) A <b>human being</b> under a legal duty and capable of being punished.</p><p>(ii) <b>Mens rea</b> (guilty mind — intention, knowledge, rashness, negligence) and <b>actus reus</b> (a guilty act or illegal omission) — <i>actus non facit reum nisi mens sit rea</i>.</p><p>(iii) <b>Injury</b> — harm to body, mind, reputation or property.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "bail", q: "Distinguish between cognizable and non-cognizable offences, and bailable and non-bailable offences.", hint: "Warrant; right vs discretion.", why: "", points: [{ p: "Cognizable: arrest without warrant; FIR registered", m: 1, k: ["without warrant", "cognizable"] }, { p: "Non-cognizable: warrant needed", m: 1, k: ["warrant needed", "non-cognizable"] }, { p: "Bailable: bail a right; non-bailable: court's discretion", m: 1, k: ["right", "discretion"] }], model: "<p>(i) In a <b>cognizable</b> offence, police may <b>arrest without a warrant</b> and must register an FIR.</p><p>(ii) In a <b>non-cognizable</b> offence, a <b>warrant</b> is needed.</p><p>(iii) In a <b>bailable</b> offence bail is a <b>right</b>; in a <b>non-bailable</b> offence it is at the <b>court's discretion</b>.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "stage", q: "Explain the four stages of a crime with an example.", hint: "Intention → commission.", why: "", points: [{ p: "Intention — not punishable", m: 1, k: ["intention"] }, { p: "Preparation — generally not punishable (except grave offences like waging war)", m: 1, k: ["preparation"] }, { p: "Attempt — punishable", m: 1, k: ["attempt"] }, { p: "Commission — punishable; with example", m: 1, k: ["commission"] }], model: "<p>(i) <b>Intention</b>: planning in the mind — not punishable.</p><p>(ii) <b>Preparation</b>: arranging means, like buying tools — generally not punishable, except for grave offences such as waging war.</p><p>(iii) <b>Attempt</b>: a direct move towards the crime, like breaking the lock — punishable.</p><p>(iv) <b>Commission</b>: completing the crime, like taking the money — punishable.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "fir", q: "Explain the Lalita Kumari case and the rules on registering an FIR.", hint: "Mandatory, Zero FIR, e-FIR.", why: "", points: [{ p: "Facts: missing minor girl; police delayed FIR; Constitution Bench (2013)", m: 1, k: ["missing", "constitution bench", "2013"] }, { p: "Held: FIR registration mandatory when cognizable offence disclosed", m: 1, k: ["mandatory"] }, { p: "Preliminary inquiry only in limited cases", m: 1, k: ["preliminary", "limited"] }, { p: "Now BNSS s.173 with Zero FIR and e-FIR", m: 1, k: ["173", "zero", "e-fir"] }], model: "<p>(i) In <b>Lalita Kumari v. Government of Uttar Pradesh</b>, a minor girl went missing and the police did not promptly register an FIR; because courts differed, a <b>Constitution Bench</b> decided it (2013).</p><p>(ii) Held: registration of an FIR is <b>mandatory</b> when information discloses a cognizable offence.</p><p>(iii) A <b>preliminary inquiry</b> is allowed only in limited cases.</p><p>(iv) Today FIRs are registered under <b>BNSS s.173</b>, which also allows a <b>Zero FIR</b> and <b>e-FIR</b>.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "change", q: "Discuss the major changes brought by the new criminal laws of 2023.", hint: "Codes, renumbering, sedition, new offences, digital.", why: "", points: [{ p: "BNS, BNSS, BSA replaced IPC, CrPC, Evidence Act from 1 July 2024", m: 1, k: ["bns", "bnss", "bsa"] }, { p: "Renumbering: murder 302 → 103, theft 379 → 303, cheating 420 → 318", m: 1, k: ["103", "303", "318"] }, { p: "Sedition omitted; BNS s.152 added", m: 1, k: ["sedition", "152"] }, { p: "Community service; organised crime, terrorism defined; mob lynching punished", m: 1, k: ["community service", "mob lynching", "organised"] }, { p: "Digital: e-FIR, Zero FIR, electronic records as documents, videography of searches", m: 1, k: ["e-fir", "electronic", "video"] }, { p: "Old laws still apply to offences before 1 July 2024", m: 1, k: ["before", "old laws", "earlier"] }], model: "<p>(i) From <b>1 July 2024</b>, the <b>BNS</b>, <b>BNSS</b> and <b>BSA</b> replaced the IPC, CrPC and Indian Evidence Act.</p><p>(ii) Offences were <b>renumbered</b>: murder 302 → 103, theft 379 → 303, cheating 420 → 318, defamation → 356.</p><p>(iii) <b>Sedition</b> (s.124A) was omitted; <b>BNS s.152</b> punishes acts endangering sovereignty, unity and integrity.</p><p>(iv) New: <b>community service</b> for minor offences; <b>organised crime</b> and <b>terrorism</b> defined; <b>mob lynching</b> specifically punished.</p><p>(v) <b>Digital procedure</b>: e-FIR and Zero FIR, electronic records as documents, videography of searches, electronic trials.</p><p>(vi) Offences committed <b>before 1 July 2024</b> are still tried under the old laws.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "stage", q: "Sunil breaks the lock of a shop at night but is caught before taking anything. He is guilty of:", o: ["Attempt", "Only intention", "Only preparation", "No offence"], a: 0, hint: "Direct move.", why: "<b>Attempt</b> — punishable." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "exc", q: "A 10-year-old who cannot understand the nature of his act takes a toy from a shop. Under the BNS:", o: ["No offence — immature understanding (s.21)", "Always an offence", "Theft under s.303", "Only a civil wrong"], a: 0, hint: "7–12.", why: "<b>s.21</b> — immature understanding." },
    { id: "q31", t: "case", d: "E", m: 1, c: "fir", passage: "A minor girl went missing. Her father went to the police, who did not promptly register an FIR. Courts had given different views on whether police must register an FIR or may first inquire.", q: "Which case is this?", o: ["Lalita Kumari v. Govt of Uttar Pradesh", "Salomon v. Salomon", "Novartis v. UOI", "Joseph Shine v. UOI"], a: 0, hint: "2013.", why: "<b>Lalita Kumari</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "fir", passage: "Same case.", q: "Which bench decided it?", o: ["A Constitution Bench of the Supreme Court", "A single judge of a High Court", "A magistrate", "The Law Commission"], a: 0, hint: "Five judges.", why: "<b>Constitution Bench</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "fir", passage: "Same case.", q: "What is the rule today, under the new procedure code?", o: ["FIR must be registered under BNSS s.173 for a cognizable offence", "Police may always refuse", "FIRs only by e-mail", "FIRs only for murder"], a: 0, hint: "173.", why: "<b>BNSS s.173</b>, mandatory." },
    { id: "q34", t: "st2", d: "E", m: 1, c: "crime", q: "Read the statements about the new codes.", s1: "The BNSS replaced the CrPC.", s2: "The BSA governs evidence.", a: 0, hint: "Basics.", why: "Both are true." },
    { id: "q35", t: "st2", d: "M", m: 1, c: "exc", q: "Read the statements about exceptions.", s1: "Voluntary drunkenness is a general exception.", s2: "Private defence allows unlimited force in every case.", a: 1, hint: "Involuntary; reasonable.", why: "Both are false: only <b>involuntary</b> intoxication, and force must be <b>reasonable</b>." },
    { id: "q36", t: "st2", d: "C", m: 1, c: "change", q: "Read the statements about changes.", s1: "Sedition is s.124A of the BNS.", s2: "Mob lynching is specifically punished under the BNS.", a: 3, hint: "Omitted.", why: "Statement I is false (omitted). Statement II is true." },
    { id: "q37", t: "seq", d: "M", m: 1, c: "stage", q: "Arrange the stages of a crime.", items: ["Intention", "Preparation", "Attempt", "Commission"], hint: "Mind → act.", why: "Intention → preparation → attempt → commission." },
    { id: "q38", t: "seq", d: "C", m: 1, c: "fir", q: "Arrange the steps of a criminal case.", items: ["FIR registered", "Investigation and arrest", "Charge-sheet filed", "Trial", "Judgment"], hint: "Relay.", why: "FIR → investigation → charge-sheet → trial → judgment." },
    { id: "q39", t: "pic", d: "E", m: 1, c: "elem", svg: `<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A balance with two pans. Left pan holds a brain icon labelled M. Right pan holds a hand icon labelled A. Above, a sign reads Both needed."><rect width="560" height="240" fill="#f6f8ff"/><line x1="280" y1="60" x2="280" y2="210" stroke="#333" stroke-width="4"/><rect x="230" y="205" width="100" height="14" rx="4" fill="#8d6e63" stroke="#333"/><line x1="120" y1="80" x2="440" y2="80" stroke="#333" stroke-width="4"/><g stroke="#333" stroke-width="2" fill="none"><path d="M120 80 L90 150 M120 80 L150 150 M440 80 L410 150 M440 80 L470 150"/></g><path d="M80 150 Q120 175 160 150 Z" fill="#ffd27a" stroke="#333" stroke-width="2"/><path d="M400 150 Q440 175 480 150 Z" fill="#9fd0ff" stroke="#333" stroke-width="2"/><text x="120" y="140" font-size="30" text-anchor="middle">🧠</text><text x="440" y="140" font-size="30" text-anchor="middle">✋</text><g font-family="Arial" font-weight="800" text-anchor="middle"><text x="120" y="195" font-size="16">M</text><text x="440" y="195" font-size="16">A</text></g><rect x="215" y="20" width="130" height="30" rx="8" fill="#fff" stroke="#333" stroke-width="2"/><text x="280" y="40" font-family="Arial" font-size="13" font-weight="800" text-anchor="middle">Both needed</text></svg>`, cap: "Two weights a court puts on the scale", q: "What do M (brain) and A (hand) stand for?", o: ["Mens rea and actus reus", "Murder and assault", "Magistrate and advocate", "Mob lynching and arrest"], a: 0, hint: "Mind and act.", why: "<b>Mens rea</b> (guilty mind) and <b>actus reus</b> (guilty act) — both are needed." },
    { id: "q40", t: "pic", d: "M", m: 1, c: "bail", svg: `<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A clock face with a red arc covering a full day. A police van on the left points to a court building on the right. The label over the arc reads: arrest to court."><rect width="560" height="240" fill="#f6f8ff"/><text x="70" y="140" font-size="50" text-anchor="middle">🚓</text><text x="490" y="140" font-size="50" text-anchor="middle">🏛️</text><circle cx="280" cy="120" r="70" fill="#fff" stroke="#333" stroke-width="3"/><path d="M280 50 A70 70 0 1 1 279.9 50" fill="none" stroke="#e53935" stroke-width="10"/><line x1="280" y1="120" x2="280" y2="70" stroke="#333" stroke-width="4"/><line x1="280" y1="120" x2="315" y2="120" stroke="#333" stroke-width="4"/><text x="280" y="215" font-family="Arial" font-size="14" font-weight="800" text-anchor="middle">arrest → court: ? hours</text><path d="M110 120 L200 120 M360 120 L440 120" stroke="#333" stroke-width="3" stroke-dasharray="6 5"/></svg>`, cap: "From arrest to the magistrate", q: "Within how many hours must an arrested person be produced before a magistrate?", o: ["24 hours (Art. 22(2))", "48 hours", "72 hours", "7 days"], a: 0, hint: "One full turn of the day.", why: "<b>24 hours</b>, Article 22(2)." },
    { id: "q41", t: "mcq", d: "M", m: 1, c: "exc", q: "Which of these are general exceptions under the BNS?", list: ["Act of a child below 7", "Involuntary intoxication", "Revenge for an old quarrel", "Private defence"], o: ["(i), (ii) and (iv)", "(i) and (iii)", "(iii) only", "All of these"], a: 0, hint: "Revenge is no excuse.", why: "Revenge is <b>not</b> an exception." },
    { id: "q42", t: "mcq", d: "C", m: 1, c: "stage", q: "Which stage of crime is generally <b>NOT</b> punishable?", o: ["Preparation", "Attempt", "Commission", "Attempt to murder"], a: 0, hint: "Except grave offences.", why: "<b>Preparation</b> (except a few grave offences)." },
    { id: "q43", t: "sa4", d: "M", m: 4, any: 4, c: "exc", q: "Explain any four general exceptions under the BNS.", hint: "Child, unsound mind, intoxication, judicial act, private defence…", why: "", points: [{ p: "Child below 7 (s.20); 7–12 immature understanding (s.21)", m: 1, k: ["child", "below 7", "20", "21"] }, { p: "Unsound mind (s.22)", m: 1, k: ["unsound"] }, { p: "Involuntary intoxication (s.23)", m: 1, k: ["intoxication"] }, { p: "Mistake of fact / accident / necessity", m: 1, k: ["mistake of fact", "accident", "necessity"] }, { p: "Judicial act", m: 1, k: ["judicial"] }, { p: "Private defence (ss.34–44)", m: 1, k: ["private defence"] }], model: "<p>(i) <b>Child</b>: nothing done by a child below 7 is an offence (s.20); a child of 7–12 of immature understanding commits no offence (s.21).</p><p>(ii) <b>Unsound mind</b> (s.22): a person who cannot know the nature of the act.</p><p>(iii) <b>Involuntary intoxication</b> (s.23): intoxicated without knowledge or against his will.</p><p>(iv) <b>Private defence</b> (ss.34–44): reasonable force to protect body or property. (Also: mistake of fact, accident, necessity, judicial acts.)</p>" }
  ],
  find: {
    mcq: [
      { s: "State prosecutes, court punishes.", o: ["Crime", "Tort", "Breach of contract", "Trust"], a: 0, c: "crime", d: "E", why: "<b>Crime</b>." },
      { s: "Code that defines offences now.", o: ["BNS", "BNSS", "BSA", "CPC"], a: 0, c: "crime", d: "M", why: "<b>BNS</b> — substantive." },
      { s: "Theft of May 2024 is charged under…", o: ["The IPC", "The BNS", "The BSA", "No law"], a: 0, c: "crime", d: "C", why: "<b>Before 1 July 2024</b>." },
      { s: "Intention to cause harm.", o: ["Mens rea", "Actus reus", "Injury", "Bail"], a: 0, c: "elem", d: "E", why: "<b>Mens rea</b>." },
      { s: "Harm to reputation or property.", o: ["Injury", "Mens rea", "FIR", "Charge-sheet"], a: 0, c: "elem", d: "M", why: "<b>Injury</b>." },
      { s: "Buying poison and waiting.", o: ["Preparation", "Commission", "Attempt", "Intention only"], a: 0, c: "stage", d: "E", why: "<b>Preparation</b>." },
      { s: "Firing at someone and missing.", o: ["Attempt", "Preparation", "Intention", "Private defence"], a: 0, c: "stage", d: "M", why: "<b>Attempt</b>." },
      { s: "A sleepwalker's act with no awareness.", o: ["Unsound mind-type exception", "Murder", "Attempt", "Sedition"], a: 0, c: "exc", d: "C", why: "<b>No mens rea</b>." },
      { s: "Pushing away a robber.", o: ["Private defence", "Assault offence", "Sedition", "Judicial act"], a: 0, c: "exc", d: "E", why: "<b>Private defence</b>." },
      { s: "Report at any station, then transferred.", o: ["Zero FIR", "Charge-sheet", "Bail", "Summons"], a: 0, c: "fir", d: "E", why: "<b>Zero FIR</b>." },
      { s: "Police must register the FIR at once.", o: ["Lalita Kumari rule", "Salomon rule", "Fair dealing", "Novartis rule"], a: 0, c: "fir", d: "M", why: "<b>Lalita Kumari</b>." },
      { s: "Police report after investigation.", o: ["Charge-sheet", "FIR", "Judgment", "Bail bond"], a: 0, c: "fir", d: "M", why: "<b>Charge-sheet</b> (s.193)." },
      { s: "Release pending trial as of right.", o: ["Bail in a bailable offence", "Acquittal", "Remand", "Charge"], a: 0, c: "bail", d: "E", why: "<b>Bailable</b>." },
      { s: "Arrest without a warrant allowed.", o: ["Cognizable offence", "Non-cognizable offence", "Civil wrong", "Tort"], a: 0, c: "bail", d: "M", why: "<b>Cognizable</b>." },
      { s: "Minor offender sweeps a park.", o: ["Community service", "Sedition", "Bail", "Zero FIR"], a: 0, c: "change", d: "E", why: "<b>Community service</b>." },
      { s: "CCTV footage counted as a document.", o: ["Electronic records under the BSA", "Hearsay", "Sedition", "Mens rea"], a: 0, c: "change", d: "C", why: "<b>BSA</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["IPC to BNS.", "Crime and the new codes", "crime"], ["HMAI.", "Elements of crime", "elem"], ["Attempt is punishable.", "Stages of crime", "stage"], ["Child below seven.", "General exceptions", "exc"], ["Lalita Kumari.", "FIR and investigation", "fir"], ["Sedition omitted.", "Key changes and landmark rulings", "change"]] }
    ],
    wrong: [
      { stmts: ["BNS replaced the IPC.", "BNSS replaced the CrPC.", "BSA replaced the Contract Act.", "They took effect on 1 July 2024."], a: 2, c: "crime", why: "BSA replaced the <b>Evidence Act</b>." },
      { stmts: ["Intention is not punishable.", "Attempt is punishable.", "Preparation is always punishable.", "Commission is punishable."], a: 2, c: "stage", why: "Preparation is <b>generally not</b> punishable." },
      { stmts: ["Murder is BNS s.103.", "Theft is BNS s.303.", "Sedition is BNS s.124A.", "Cheating is BNS s.318."], a: 2, c: "change", why: "Sedition was <b>omitted</b>." }
    ],
    para: [
      { target: "FIR and investigation", c: "fir", sents: ["The bus was crowded.", "The station 20 km away recorded the robbery complaint at once and sent it on to the station where the shop was.", "It was a hot day.", "The tea stall was closed."], a: 1, why: "<b>Zero FIR</b>." },
      { target: "General exceptions", c: "exc", sents: ["The park had swings.", "The five-year-old's push hurt another child, but the law treats nothing done by such a young child as an offence.", "Birds were chirping.", "Ice cream was sold."], a: 1, why: "<b>Child below 7</b>." },
      { target: "Elements of crime", c: "elem", sents: ["The road was dark.", "He had no idea the bag was not his — without a guilty mind, the court found no crime.", "The bus was late.", "It was raining."], a: 1, why: "<b>No mens rea</b>." }
    ],
    explain: [
      { s: "Murder cases are titled “State v. X”.", o: ["Crime is a public wrong prosecuted by the State", "The victim is the State", "Only States commit murder", "It is a civil suit"], a: 0, c: "crime", why: "<b>Public wrong</b>." },
      { s: "An IPC section is used for a 2023 theft.", o: ["The BNS applies only from 1 July 2024", "The IPC was never repealed", "Theft is not in the BNS", "Courts prefer the IPC"], a: 0, c: "crime", why: "<b>Date of offence</b>." },
      { s: "The officer could not refuse the FIR.", o: ["Registration is mandatory (Lalita Kumari)", "FIRs are optional", "Only judges refuse", "The offence was civil"], a: 0, c: "fir", why: "<b>Mandatory</b>." },
      { s: "Buying tools alone did not lead to a conviction.", o: ["Preparation is generally not punishable", "Tools are legal", "No FIR was filed", "He was a child"], a: 0, c: "stage", why: "<b>Preparation</b>." }
    ]
  },
  anims: [
    { id: "a1", t: "A new era", icon: "📕", scenes: [
      { k: "title", h: "Criminal Laws in India", sub: "BNS · BNSS · BSA from 1 July 2024", say: "On 1 July 2024, India replaced its old criminal codes." },
      { k: "compare", h: "Old vs new", left: { h: "Old", items: ["IPC 1860", "CrPC 1973", "Evidence Act 1872"] }, right: { h: "New", items: ["BNS", "BNSS", "BSA"] }, say: "The BNS replaced the IPC, the BNSS replaced the CrPC, and the BSA replaced the Evidence Act." } ] },
    { id: "a2", t: "What makes a crime", icon: "🧠", scenes: [
      { k: "hub", h: "HMAI", center: "Crime", items: [{ t: "Human being" }, { t: "Mens rea" }, { t: "Actus reus" }, { t: "Injury" }], say: "A crime needs a human being, a guilty mind, a guilty act and injury." },
      { k: "flow", h: "Stages", items: [{ t: "Intention", s: "not punishable" }, { t: "Preparation", s: "generally not" }, { t: "Attempt", s: "punishable" }, { t: "Commission", s: "punishable" }], say: "Intention and preparation are generally not punished; attempt and commission are." } ] },
    { id: "a3", t: "No foul", icon: "🛡️", scenes: [
      { k: "bullets", h: "General exceptions", items: [{ i: "👶", t: "Child below 7", s: "s.20" }, { i: "🧠", t: "Unsound mind", s: "s.22" }, { i: "🍺", t: "Involuntary intoxication", s: "s.23" }, { i: "⚖️", t: "Judicial act" }, { i: "🛡️", t: "Private defence", s: "ss.34–44" }], say: "Some acts that look like offences are not crimes at all." } ] },
    { id: "a4", t: "FIR to verdict", icon: "🚔", scenes: [
      { k: "flow", h: "Case path", items: [{ t: "FIR", s: "BNSS s.173" }, { t: "Arrest", s: "magistrate in 24 h" }, { t: "Charge-sheet", s: "s.193" }, { t: "Trial" }, { t: "Judgment" }], say: "A case moves from FIR to investigation, charge-sheet, trial and judgment." },
      { k: "quote", h: "Registering an FIR<br>is mandatory.", icon: "📝", say: "Lalita Kumari versus Government of Uttar Pradesh, Constitution Bench, 2013." } ] },
    { id: "a5", t: "What changed", icon: "📜", scenes: [
      { k: "bullets", h: "New in 2024", items: [{ i: "🔢", t: "Murder 302 → 103", s: "theft 303, cheating 318" }, { i: "🚫", t: "Sedition omitted", s: "s.152 added" }, { i: "🧹", t: "Community service" }, { i: "👥", t: "Mob lynching punished" }, { i: "💻", t: "e-FIR, e-evidence" }], say: "The new codes renumbered offences, removed sedition, added community service and went digital." } ] }
  ]
});
