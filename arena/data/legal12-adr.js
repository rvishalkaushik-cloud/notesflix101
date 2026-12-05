/* Revision Arena · Class XII Legal Studies · Unit 2 · Alternative Dispute Resolution. Facts follow the site's own notes. People and firms in cases are invented. */
NFArena.register({
  id: "legal12-adr", cls: "XII", subject: "Legal Studies", unit: "Unit 2 · Alternative Dispute Resolution", num: "2",
  title: "Alternative Dispute Resolution",
  tagline: "Adversarial and inquisitorial systems, meaning and advantages of ADR, arbitration under the 1996 Act, conciliation and mediation (Mediation Act, 2023 partly in force), Lok Adalats, the Ombudsman and the Lokpal.",
  notesLink: "../#legal12-adr",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Legal Studies hard: about 4 pages. Arbitration, mediation, conciliation, negotiation and Lok Adalat as clue tables, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.", url:"print/legal12-adr-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: arbitration vs mediation vs conciliation, the 1996 Act, Mediation Act 2023, Lok Adalats, Section 89 CPC, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/legal12-adr-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    systems: { n: "Adversarial and inquisitorial systems", s: "sys" },
    adr: { n: "Meaning and advantages of ADR", s: "sys" },
    arb: { n: "Arbitration", s: "arb" },
    concil: { n: "Conciliation", s: "med" },
    med: { n: "Mediation", s: "med" },
    lok: { n: "Lok Adalat", s: "lok" },
    omb: { n: "Ombudsman and Lokpal", s: "omb" }
  },
  overview: {
    text: "Indian courts carry a huge <b>backlog</b>; litigation brings <b>delay, cost and bitterness</b>. <b>Alternative Dispute Resolution (ADR)</b> settles disputes outside regular courts with a <b>neutral</b> person — faster, cheaper, private and friendlier. India follows the <b>adversarial</b> system (judge as umpire); ADR moves from a fight to <b>cooperation</b>. <b>s.89 CPC</b> lets courts refer cases to arbitration, conciliation, mediation or Lok Adalat.",
    points: [
      "Methods (A-CLAMN): Arbitration, Conciliation, Lok Adalat, Mediation, Negotiation.",
      "Arbitration and Conciliation Act, 1996: written agreement (s.7), award (s.31), challenge (s.34), enforced like a decree (s.36).",
      "Lok Adalat (LSA Act, 1987): award = civil court decree, final, no appeal, court fee refunded (s.21).",
      "Lokpal and Lokayuktas Act, 2013: anti-corruption ombudsmen for the Union and States."
    ],
    map: {
      center: "ADR",
      branches: [
        { t: "Systems", c: ["Adversarial", "Inquisitorial", "s.89 CPC"] },
        { t: "Arbitration", c: ["s.7 agreement", "Award", "s.34 / s.36"] },
        { t: "Settlement", c: ["Conciliation", "Mediation", "Negotiation"] },
        { t: "Forums", c: ["Lok Adalat", "Ombudsman", "Lokpal"] }
      ]
    }
  },
  sections: [
    {
      id: "sys", title: "Courts and ADR", sub: "Two systems, one alternative", icon: "🥊", color: "#2F6BFF",
      quick: [
        "Problems with litigation: <b>delay</b> (years), <b>cost</b> (fees), <b>bitterness</b> (parties become enemies) and a <b>backlog</b> of crores of pending cases.",
        "<b>Adversarial system</b> (India, UK, USA): two sides contest, lawyers drive the case under strict rules of evidence, and the judge is a <b>neutral umpire</b>. <b>Inquisitorial system</b> (France, Germany): the judge <b>actively investigates</b>, questions witnesses and gathers facts.",
        "<b>ADR</b> means settling disputes <b>outside regular courts</b> with the help of a <b>neutral</b> — one who does not take sides. It is <b>faster, cheaper, private, flexible</b> and <b>preserves relationships</b>.",
        "Legal support: <b>s.89 of the Code of Civil Procedure</b> (1999 amendment) lets courts refer cases to arbitration, conciliation, mediation or Lok Adalat; <b>Art 39A</b> (equal justice and free legal aid) also supports ADR."
      ],
      cards: [
        { t: "Systems hook", tag: "hook", b: "<p><b>Adversarial = cricket match with an umpire · Inquisitorial = detective · ADR = two friends talking it out with a wise elder.</b></p>" }
      ],
      exam: ["Distinguish between the adversarial and inquisitorial systems.", "State three advantages of ADR."]
    },
    {
      id: "arb", title: "Arbitration", sub: "Arbitration and Conciliation Act, 1996", icon: "🧑‍⚖️", color: "#7B4DFF",
      quick: [
        "<b>Arbitration</b> is a private process in which parties refer their dispute to an <b>arbitrator</b>, whose decision — the <b>award</b> — is <b>binding</b>. It is governed by the <b>Arbitration and Conciliation Act, 1996</b>, based on the <b>UNCITRAL Model Law</b>.",
        "It needs a <b>written arbitration agreement (s.7)</b>, often a clause in a contract. The number of arbitrators must be <b>odd</b> — usually 1 or 3.",
        "The award must be made within <b>12 months of completion of pleadings (s.29A)</b>, extendable by <b>6 months</b> by consent. The award is made under <b>s.31</b>.",
        "The award is <b>enforced like a court decree (s.36)</b> and can be challenged only on <b>limited grounds (s.34)</b>.",
        "Process: arbitration agreement → appointment of arbitrator(s) → hearing → award → enforcement or challenge."
      ],
      cards: [
        { t: "Arbitration hook", tag: "hook", b: "<p><b>“A private match with your own chosen referee — and his decision counts like the official result.”</b> s.7 · s.29A · s.34 · s.36.</p>" }
      ],
      exam: ["What is arbitration? State its key features.", "How is an arbitral award enforced or challenged?"]
    },
    {
      id: "med", title: "Mediation and conciliation", sub: "Parties decide", icon: "🤝", color: "#12B5A6",
      quick: [
        "In <b>mediation</b> and <b>conciliation</b>, a neutral helps the parties reach <b>their own settlement</b>; the neutral <b>does not impose</b> a decision. A <b>conciliator may propose terms</b>; a <b>mediator mainly facilitates</b>. (An arbitrator decides.)",
        "<b>Conciliation</b>: Part III of the 1996 Act (<b>ss.61–81</b>); a signed settlement agreement has the <b>status of an arbitral award (s.74)</b>.",
        "<b>Mediation</b>: voluntary and <b>confidential</b>; used in family disputes, commercial disputes (<b>pre-institution mediation, Commercial Courts Act s.12A</b>) and court-annexed mediation centres. What is said in mediation cannot be used later in court.",
        "<b>Mediation Act, 2023</b>: enacted in September 2023, but <b>only some provisions are in force</b> — the key enforcement sections had not been notified as of 2026.",
        "<b>Negotiation</b>: the parties talk directly, with no neutral."
      ],
      cards: [
        { t: "Who decides hook", tag: "hook", b: "<p><b>Arbitrator decides · conciliator proposes · mediator facilitates · negotiators talk directly.</b></p>" }
      ],
      exam: ["Distinguish between arbitration and mediation.", "What is conciliation? What is the status of a conciliation settlement?"]
    },
    {
      id: "lok", title: "Lok Adalat", sub: "People's court", icon: "🏛️", color: "#FF8A1F",
      quick: [
        "<b>Lok Adalat</b> (“people's court”) under the <b>Legal Services Authorities Act, 1987 (ss.19–22)</b> settles <b>pending</b> or <b>pre-litigation</b> cases by <b>compromise</b>.",
        "Its <b>award is deemed a decree of a civil court</b>, <b>final and binding</b> on the parties; <b>no appeal</b> lies against it (<b>s.21</b>); the <b>court fee is refunded</b>.",
        "<b>Permanent Lok Adalat (s.22B)</b>: for <b>public utility services</b> — transport, power, water, telecom, hospitals. Unlike an ordinary Lok Adalat, it can <b>decide on merits</b> if no settlement is reached.",
        "Lok Adalats are like a “settlement fair” — many cases (e.g. bank loan recoveries) end in one day."
      ],
      cards: [
        { t: "Lok Adalat hook", tag: "hook", b: "<p><b>“Compromise · Decree · No appeal · Fee back.”</b></p>" }
      ],
      exam: ["What is a Lok Adalat? State its features.", "Distinguish between a Lok Adalat and a Permanent Lok Adalat."]
    },
    {
      id: "omb", title: "Ombudsman and Lokpal", sub: "Watchdogs against maladministration", icon: "🕵️", color: "#E0457B",
      quick: [
        "An <b>Ombudsman</b> investigates citizens' complaints against public bodies for <b>maladministration</b>. The idea comes from <b>Sweden (1809)</b>.",
        "Indian examples: the <b>Banking Ombudsman</b> (now the <b>RBI Integrated Ombudsman Scheme</b>).",
        "<b>Lokpal</b> (Union) and <b>Lokayuktas</b> (States) under the <b>Lokpal and Lokayuktas Act, 2013</b> are anti-corruption ombudsmen. The Lokpal can inquire into corruption complaints against public servants, including the <b>Prime Minister (with safeguards)</b>.",
        "Ombudsman decisions are usually <b>recommendatory</b> — a citizens' complaint officer “with teeth”."
      ],
      cards: [
        { t: "Ombudsman hook", tag: "hook", b: "<p><b>Sweden 1809 → Banking Ombudsman → Lokpal (Union) & Lokayuktas (States), 2013.</b></p>" }
      ],
      exam: ["What is an Ombudsman?", "Distinguish between the Lokpal and the Lokayuktas."]
    }
  ],
  flashcards: [
    { k: "Systems", c: "systems", q: "Which system does India follow?", a: "Adversarial — judge as neutral umpire." },
    { k: "Systems", c: "systems", q: "Inquisitorial system — where and how?", a: "France, Germany; the judge actively investigates." },
    { k: "ADR", c: "adr", q: "Which CPC section lets courts refer cases to ADR?", a: "Section 89 (1999 amendment)." },
    { k: "ADR", c: "adr", q: "Three advantages of ADR?", a: "Faster, cheaper, private (also flexible, keeps relationships)." },
    { k: "Arbitration", c: "arb", q: "Which Act governs arbitration?", a: "Arbitration and Conciliation Act, 1996." },
    { k: "Arbitration", c: "arb", q: "Section requiring a written agreement?", a: "Section 7." },
    { k: "Arbitration", c: "arb", q: "Time limit for an award?", a: "12 months from completion of pleadings, +6 by consent (s.29A)." },
    { k: "Arbitration", c: "arb", q: "Challenge vs enforcement sections?", a: "Challenge s.34; enforcement s.36." },
    { k: "Arbitration", c: "arb", q: "Number of arbitrators?", a: "Odd — usually 1 or 3." },
    { k: "Conciliation", c: "concil", q: "Status of a signed conciliation settlement?", a: "Same as an arbitral award (s.74)." },
    { k: "Mediation", c: "med", q: "Who decides in mediation?", a: "The parties themselves." },
    { k: "Mediation", c: "med", q: "Status of the Mediation Act, 2023?", a: "Only some provisions in force; key sections not notified (2026)." },
    { k: "Mediation", c: "med", q: "Pre-institution mediation for commercial suits?", a: "Commercial Courts Act, s.12A." },
    { k: "Lok Adalat", c: "lok", q: "Lok Adalat — which Act?", a: "Legal Services Authorities Act, 1987." },
    { k: "Lok Adalat", c: "lok", q: "Can you appeal a Lok Adalat award?", a: "No — it is final (s.21)." },
    { k: "Lok Adalat", c: "lok", q: "What can a Permanent Lok Adalat do that a Lok Adalat cannot?", a: "Decide on merits (public utilities, s.22B)." },
    { k: "Ombudsman", c: "omb", q: "Origin of the Ombudsman?", a: "Sweden, 1809." },
    { k: "Ombudsman", c: "omb", q: "Lokpal Act year?", a: "2013 — Lokpal (Union) and Lokayuktas (States)." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Two partners fall out",
      text: "<p>Two partners of a small bakery disagree over profit sharing. They want a quick, private solution and to keep working together.</p>",
      qs: [
        { q: "Why might they prefer ADR to a court case? Give two reasons.", m: 2, type: "Advantages", c: "adr", hint: "Speed, privacy, relationship.", points: [{ p: "Faster and cheaper than litigation", m: 1, k: ["faster", "cheaper", "quick", "cost"] }, { p: "Private and preserves the relationship", m: 1, k: ["private", "relationship", "confidential"] }], structure: ["Two reasons."], model: "<p>ADR is <b>faster and cheaper</b> than a court case, and it is <b>private</b> and <b>preserves relationships</b> — the partners can keep working together.</p>" },
        { q: "Which ADR method lets them talk directly without any neutral?", m: 1, type: "Method", c: "adr", hint: "N.", points: [{ p: "Negotiation", m: 1, k: ["negotiation"] }], structure: ["One word."], model: "<p><b>Negotiation</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "The courtroom styles",
      text: "<p>In Court X, lawyers lead evidence and cross-examine while the judge listens. In Court Y, the judge herself questions witnesses and collects facts.</p>",
      qs: [
        { q: "Name the system in each court.", m: 2, type: "Systems", c: "systems", hint: "Umpire vs investigator.", points: [{ p: "Court X — adversarial", m: 1, k: ["adversarial"] }, { p: "Court Y — inquisitorial", m: 1, k: ["inquisitorial"] }], structure: ["Two labels."], model: "<p>Court X is <b>adversarial</b> (judge as umpire); Court Y is <b>inquisitorial</b> (judge investigates).</p>" },
        { q: "Which system does India follow?", m: 1, type: "India", c: "systems", hint: "Like the UK.", points: [{ p: "Adversarial", m: 1, k: ["adversarial"] }], structure: ["One word."], model: "<p><b>Adversarial</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "The café contract",
      text: "<p>Maya's café contract with a furniture supplier, Dev, says: “Any dispute shall be settled by arbitration by a sole arbitrator.” Dev claims ₹8 lakh; Maya says the furniture was faulty.</p>",
      qs: [
        { q: "Explain how this dispute will be resolved under the 1996 Act and how the result is enforced.", m: 3, type: "Arbitration process", c: "arb", hint: "s.7 → s.31 → s.36.", points: [{ p: "Written arbitration clause = arbitration agreement (s.7)", m: 1, k: ["s.7", "agreement", "clause", "7"] }, { p: "Sole arbitrator hears both sides and gives a binding award within 12 months of pleadings (s.29A)", m: 1, k: ["award", "binding", "12 months", "29a"] }, { p: "Award enforced like a decree (s.36); challenge only on limited grounds (s.34)", m: 1, k: ["36", "decree", "34"] }], structure: ["Agreement, award, enforcement."], model: "<p>The clause is a written <b>arbitration agreement (s.7)</b>. A <b>sole arbitrator</b> (an odd number) hears both sides and makes a <b>binding award</b>, normally within <b>12 months</b> of completion of pleadings (s.29A). The award is <b>enforced like a court decree (s.36)</b> and can be challenged only on limited grounds (<b>s.34</b>).</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Custody talk",
      text: "<p>A separating couple, with a trained neutral's help, agree on their child's custody themselves. The neutral did not suggest any terms.</p>",
      qs: [
        { q: "Identify the ADR method and explain how it differs from arbitration.", m: 3, type: "Mediation", c: "med", hint: "Who decides.", points: [{ p: "Mediation — the neutral only facilitates", m: 1, k: ["mediation", "facilitat"] }, { p: "Parties decide themselves; voluntary and confidential", m: 1, k: ["parties", "voluntary", "confidential"] }, { p: "In arbitration the arbitrator decides and the award is binding", m: 1, k: ["arbitrator decides", "binding", "award"] }], structure: ["Method, feature, contrast."], model: "<p>This is <b>mediation</b>: the neutral only <b>facilitates</b>, and the <b>parties decide</b> for themselves; the process is <b>voluntary and confidential</b>. In <b>arbitration</b>, by contrast, the <b>arbitrator decides</b> and the award is <b>binding</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "500 loan cases",
      text: "<p>A bank and 500 small borrowers have loan-recovery cases pending in a district court. The court wants them settled quickly and cheaply.</p>",
      qs: [
        { q: "Suggest a forum and explain its features.", m: 3, type: "Lok Adalat", c: "lok", hint: "Settlement fair.", points: [{ p: "Lok Adalat under the LSA Act, 1987 — settles pending cases by compromise", m: 1, k: ["lok adalat", "1987", "compromise"] }, { p: "Award = civil court decree, final and binding, no appeal (s.21)", m: 1, k: ["decree", "no appeal", "final", "21"] }, { p: "Court fee refunded; many cases settled in a day; cheap and quick", m: 1, k: ["fee", "refund", "one day", "quick"] }], structure: ["Forum, award, benefits."], model: "<p>A <b>Lok Adalat</b> under the <b>Legal Services Authorities Act, 1987</b>. It settles pending cases by <b>compromise</b>; its award is <b>deemed a civil court decree</b>, <b>final and binding</b>, with <b>no appeal</b> (s.21). The <b>court fee is refunded</b>, and hundreds of cases can be settled in a single sitting.</p>" }
      ]
    },
    {
      id: "c6", lvl: 3, title: "Quote the lines",
      text: "<p>A bus passenger says: <i>\"my complaint about the city bus service went to a special people's forum, and when talks failed, it decided the matter itself\"</i>. A citizen says: <i>\"I complained about a senior public servant's bribe to the anti-corruption body set up for the Union by the 2013 Act\"</i>.</p>",
      qs: [
        { q: "Identify the forum in each quote. Quote the lines and explain each.", m: 4, type: "Identify + quote + explain", c: "lok", ans: "Permanent Lok Adalat (s.22B); Lokpal (Lokpal and Lokayuktas Act, 2013)", keys: ["permanent lok adalat"], alt: "lokpal",
          hint: "Public utility · Union anti-corruption.",
          points: [{ p: "<b>Permanent Lok Adalat</b> identified, with the quote about the bus service", m: 1, k: ["permanent lok adalat"] }, { p: "Explanation: s.22B LSA Act; public utility services; can decide on merits if no settlement", m: 1, k: ["22b", "public utilit", "merits"] }, { p: "<b>Lokpal</b> identified, with the quote about the 2013 Act", m: 1, k: ["lokpal"] }, { p: "Explanation: Lokpal and Lokayuktas Act, 2013; Union-level anti-corruption ombudsman; Lokayuktas for States", m: 1, k: ["2013", "union", "lokayukta", "ombudsman", "corruption"] }],
          structure: ["Quote 1: forum, quote, explanation.", "Quote 2: forum, quote, explanation."],
          model: "<p>(i) <b>Permanent Lok Adalat</b>: <i>\"my complaint about the city bus service went to a special people's forum, and when talks failed, it decided the matter itself\"</i>. Under <b>s.22B of the LSA Act, 1987</b>, Permanent Lok Adalats handle <b>public utility services</b> (transport, power, water, telecom, hospitals) and can <b>decide on merits</b> if no settlement is reached.</p><p>(ii) <b>Lokpal</b>: <i>\"I complained about a senior public servant's bribe to the anti-corruption body set up for the Union by the 2013 Act\"</i>. The <b>Lokpal and Lokayuktas Act, 2013</b> created the <b>Lokpal</b> for the Union and <b>Lokayuktas</b> for the States — ombudsmen that inquire into corruption complaints against public servants.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "systems", q: "India follows the:", o: ["Adversarial system", "Inquisitorial system", "No system", "Mixed system only"], a: 0, hint: "Umpire.", why: "<b>Adversarial</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "arb", q: "Arbitration in India is governed by the:", o: ["Arbitration and Conciliation Act, 1996", "Mediation Act, 2023", "CPC, 1908", "LSA Act, 1987"], a: 0, hint: "1996.", why: "<b>1996 Act</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "lok", q: "Against a Lok Adalat award:", o: ["No appeal lies", "Appeal lies to the High Court", "Appeal lies to the Supreme Court", "Appeal lies to the Lokpal"], a: 0, hint: "Final.", why: "<b>No appeal</b> (s.21)." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "concil", q: "A signed conciliation settlement has the status of:", o: ["An arbitral award", "A crime", "A writ", "A statute"], a: 0, hint: "s.74.", why: "<b>Arbitral award</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "adr", q: "Which CPC section lets courts refer cases to ADR?", o: ["Section 89", "Section 7", "Section 21", "Section 36"], a: 0, hint: "1999 amendment.", why: "<b>s.89</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "omb", q: "The Ombudsman idea comes from:", o: ["Sweden (1809)", "France (1789)", "UK (1215)", "USA (1787)"], a: 0, hint: "Scandinavia.", why: "<b>Sweden, 1809</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "arb", q: "An arbitral award is enforced under:", o: ["s.36 — like a court decree", "s.34 — like an appeal", "s.7 — like an agreement", "s.89 CPC"], a: 0, hint: "Enforce.", why: "<b>s.36</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "lok", q: "A Permanent Lok Adalat can decide on merits in disputes about:", o: ["Public utility services", "Murder cases", "Constitutional validity", "Patent grants"], a: 0, hint: "s.22B.", why: "<b>Public utilities</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "lok", q: "An appeal lies against a Lok Adalat award to the High Court.", r: "A Lok Adalat award is final and binding on the parties.", a: 3, hint: "No appeal.", why: "A is false; R is true." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "med", q: "Statements made in mediation cannot later be used in court.", r: "Mediation is confidential.", a: 0, hint: "Confidentiality.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "arb", q: "The number of arbitrators must be even.", r: "An arbitration agreement must be in writing.", a: 3, hint: "Odd.", why: "A is false; R is true (s.7)." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "arb", q: "An arbitration agreement must be in writing.", a: true, hint: "s.7.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "med", q: "A mediator imposes a binding decision on the parties.", a: false, hint: "Facilitates.", why: "False: the <b>parties</b> decide." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "med", q: "The Mediation Act, 2023 is fully in force.", a: false, hint: "Partly.", why: "False: only <b>some provisions</b> are in force." },
    { id: "q15", t: "match", d: "E", m: 4, c: "adr", q: "Match the ADR method with who decides.", pairs: [["Arbitration", "Arbitrator"], ["Mediation", "Parties"], ["Conciliation", "Parties, on terms the conciliator proposes"], ["Lok Adalat", "Parties by compromise"]], hint: "Who decides.", why: "Decision-makers in ADR." },
    { id: "q16", t: "match", d: "M", m: 4, c: "arb", q: "Match the section of the 1996 Act with its subject.", pairs: [["s.7", "Arbitration agreement"], ["s.29A", "Time limit for award"], ["s.34", "Challenge to award"], ["s.36", "Enforcement as a decree"]], hint: "Arbitration map.", why: "Key sections." },
    { id: "q17", t: "match", d: "M", m: 4, c: "omb", q: "Match the body with its basis.", pairs: [["Lok Adalat", "LSA Act, 1987"], ["Lokpal", "Lokpal and Lokayuktas Act, 2013"], ["Conciliation", "Part III, 1996 Act"], ["Pre-institution mediation", "Commercial Courts Act, s.12A"]], hint: "Laws.", why: "Legal bases." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "lok", q: "Lok Adalats are set up under the Legal Services Authorities Act, ______.", acc: ["1987"], hint: "1980s.", why: "<b>1987</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "arb", q: "An arbitral award should be made within ______ months of completion of pleadings.", acc: ["12", "twelve"], hint: "A year.", why: "<b>12</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "lok", q: "In a Lok Adalat settlement, the court fee is ______.", acc: ["refunded", "returned"], hint: "Back.", why: "<b>Refunded</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "arb", q: "The 1996 Act is based on the ______ Model Law.", acc: ["uncitral"], hint: "UN body.", why: "<b>UNCITRAL</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "adr", q: "Expand ADR.", acc: ["alternative dispute resolution"], hint: "Alternative…", why: "<b>Alternative Dispute Resolution</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "omb", q: "What is the State-level counterpart of the Lokpal called?", acc: ["lokayukta", "lokayuktas"], hint: "L…", why: "<b>Lokayukta</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "adr", q: "State three advantages of ADR.", hint: "Speed, cost, privacy, relationship.", why: "", points: [{ p: "Faster than courts", m: 1, k: ["fast", "quick", "speed"] }, { p: "Cheaper", m: 1, k: ["cheap", "cost"] }, { p: "Private/confidential, flexible, preserves relationships", m: 1, k: ["private", "confidential", "relationship", "flexible"] }], model: "<p>(i) <b>Speed</b>: disputes are settled in weeks or months, not years.</p><p>(ii) <b>Low cost</b>: fewer fees and procedures; in Lok Adalats the court fee is refunded.</p><p>(iii) <b>Privacy and relationships</b>: proceedings are confidential and flexible, and parties can stay on good terms.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "systems", q: "Distinguish between the adversarial and inquisitorial systems.", hint: "Judge's role, who leads, examples.", why: "", points: [{ p: "Adversarial: judge a neutral umpire; inquisitorial: judge investigates", m: 1, k: ["umpire", "investigat"] }, { p: "Adversarial: lawyers lead evidence under strict rules; inquisitorial: judge questions witnesses", m: 1, k: ["lawyers", "question"] }, { p: "Examples: India, UK, USA vs France, Germany", m: 1, k: ["india", "france", "germany"] }], model: "<p>(i) <b>Judge's role</b>: in the adversarial system the judge is a <b>neutral umpire</b>; in the inquisitorial system the judge <b>actively investigates</b>.</p><p>(ii) <b>Who leads</b>: lawyers drive the case under strict rules of evidence vs the judge questions witnesses and gathers facts.</p><p>(iii) <b>Examples</b>: India, UK, USA (adversarial) vs France, Germany (inquisitorial).</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "med", q: "Distinguish between arbitration and mediation (four points).", hint: "Decision, binding, law, nature.", why: "", points: [{ p: "Arbitrator decides vs parties decide", m: 1, k: ["arbitrator", "parties"] }, { p: "Binding award vs voluntary settlement", m: 1, k: ["binding", "voluntary"] }, { p: "Law: 1996 Act vs court rules / Mediation Act 2023 (partly in force)", m: 1, k: ["1996", "2023"] }, { p: "Adjudicatory, needs written agreement vs facilitative, confidential", m: 1, k: ["written", "confidential", "facilitat"] }], model: "<p>(i) <b>Who decides</b>: the <b>arbitrator</b> decides; in mediation the <b>parties</b> decide.</p><p>(ii) <b>Outcome</b>: a <b>binding award</b>, enforced like a decree (s.36) vs a <b>voluntary settlement</b> binding once agreed and recorded.</p><p>(iii) <b>Law</b>: the Arbitration and Conciliation Act, <b>1996</b> vs court rules and the Mediation Act, <b>2023</b> (only partly in force).</p><p>(iv) <b>Nature</b>: arbitration is adjudicatory and needs a <b>written agreement (s.7)</b>; mediation is facilitative and <b>confidential</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "lok", q: "Explain the features of a Lok Adalat.", hint: "Act, compromise, decree, no appeal, fee.", why: "", points: [{ p: "LSA Act, 1987 (ss.19–22); pending or pre-litigation cases", m: 1, k: ["1987", "pre-litigation", "pending"] }, { p: "Settles by compromise", m: 1, k: ["compromise"] }, { p: "Award deemed a civil court decree; final, no appeal (s.21)", m: 1, k: ["decree", "no appeal", "final"] }, { p: "Court fee refunded; quick and cheap", m: 1, k: ["fee", "refund"] }], model: "<p>(i) Set up under the <b>Legal Services Authorities Act, 1987</b> (ss.19–22); takes <b>pending</b> or <b>pre-litigation</b> cases.</p><p>(ii) Settles disputes by <b>compromise</b> between the parties.</p><p>(iii) Its award is <b>deemed a decree of a civil court</b>, <b>final and binding</b>; <b>no appeal</b> lies (s.21).</p><p>(iv) The <b>court fee is refunded</b>, making it quick and cheap.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "adr", q: "Explain the various methods of ADR in India.", hint: "A-CLAMN + ombudsman.", why: "", points: [{ p: "Meaning: settling disputes outside courts with a neutral; s.89 CPC", m: 1, k: ["outside", "neutral", "89"] }, { p: "Arbitration: binding award; 1996 Act, ss.7, 34, 36", m: 1, k: ["arbitration", "award"] }, { p: "Conciliation: conciliator proposes; settlement = award (s.74)", m: 1, k: ["conciliation", "74"] }, { p: "Mediation: parties decide; confidential; Mediation Act 2023 partly in force", m: 1, k: ["mediation"] }, { p: "Lok Adalat: compromise, decree, no appeal; LSA Act 1987", m: 1, k: ["lok adalat"] }, { p: "Negotiation; Ombudsman / Lokpal for maladministration", m: 1, k: ["negotiation", "ombudsman", "lokpal"] }], model: "<p><b>ADR</b> settles disputes outside regular courts with a neutral; <b>s.89 CPC</b> lets courts refer cases to it. Methods (<b>A-CLAMN</b>):</p><p>(i) <b>Arbitration</b>: an arbitrator gives a <b>binding award</b> under the 1996 Act — written agreement (s.7), challenge (s.34), enforcement (s.36).</p><p>(ii) <b>Conciliation</b>: the conciliator <b>proposes terms</b>; a signed settlement has the status of an arbitral award (s.74).</p><p>(iii) <b>Lok Adalat</b>: settles by compromise; award is a decree, final, no appeal, fee refunded (LSA Act, 1987).</p><p>(iv) <b>Mediation</b>: the mediator facilitates; the parties decide; confidential; Mediation Act, 2023 only partly in force.</p><p>(v) <b>Negotiation</b>: parties talk directly.</p><p>Also, the <b>Ombudsman</b> and <b>Lokpal/Lokayuktas</b> (2013) handle complaints of maladministration and corruption.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "lok", q: "A hospital overcharges a patient and talks fail. The forum that can decide on merits is:", o: ["Permanent Lok Adalat", "Ordinary Lok Adalat", "Mediation centre", "Negotiation"], a: 0, hint: "Public utility.", why: "<b>Permanent Lok Adalat</b> (s.22B)." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "arb", q: "Three arbitrators were appointed in March; pleadings were completed on 1 June 2027. Without any extension, the award is due by:", o: ["1 June 2028", "1 December 2027", "1 March 2028", "1 June 2027"], a: 0, hint: "12 months from pleadings.", why: "<b>12 months</b> after completion of pleadings (s.29A)." },
    { id: "q31", t: "case", d: "E", m: 1, c: "lok", passage: "At a Lok Adalat in a district court, a bank and a borrower agree that ₹1,20,000 will be paid in three instalments. The award is recorded.", q: "What is the legal status of this award?", o: ["Deemed a decree of a civil court", "Only a suggestion", "A criminal sentence", "Valid for one month"], a: 0, hint: "Decree.", why: "<b>Civil court decree</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "lok", passage: "Same situation.", q: "What happens to the court fee paid earlier?", o: ["It is refunded", "It is doubled", "It is forfeited", "It goes to the bank"], a: 0, hint: "Back.", why: "<b>Refunded</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "lok", passage: "Same situation.", q: "Each instalment is ₹:", o: ["40,000", "30,000", "60,000", "1,20,000"], a: 0, hint: "1,20,000 ÷ 3.", why: "₹1,20,000 ÷ 3 = <b>₹40,000</b>." },
    { id: "q34", t: "st2", d: "E", m: 1, c: "adr", q: "Read the statements about ADR.", s1: "ADR is usually faster than litigation.", s2: "ADR proceedings are usually private.", a: 0, hint: "Advantages.", why: "Both are true." },
    { id: "q35", t: "st2", d: "M", m: 1, c: "arb", q: "Read the statements about arbitration.", s1: "An arbitral award can be challenged on any ground.", s2: "An oral arbitration agreement is enough.", a: 1, hint: "s.34; s.7.", why: "Both are false: only <b>limited grounds</b> (s.34) and the agreement must be <b>written</b> (s.7)." },
    { id: "q36", t: "st2", d: "C", m: 1, c: "omb", q: "Read the statements about ombudsmen.", s1: "Lokayuktas work at the Union level.", s2: "The Lokpal can inquire into complaints against the Prime Minister, with safeguards.", a: 3, hint: "State level.", why: "Statement I is false (States). Statement II is true." },
    { id: "q37", t: "seq", d: "M", m: 1, c: "arb", q: "Arrange the arbitration process.", items: ["Arbitration agreement (s.7)", "Appointment of arbitrator(s)", "Hearing", "Award (s.31)", "Enforcement (s.36)"], hint: "Agreement first.", why: "Agreement → appointment → hearing → award → enforcement." },
    { id: "q38", t: "seq", d: "C", m: 1, c: "omb", q: "Arrange in chronological order.", items: ["Ombudsman idea in Sweden", "Legal Services Authorities Act", "Arbitration and Conciliation Act", "Lokpal and Lokayuktas Act", "Mediation Act enacted"], hint: "1809 → 2023.", why: "1809, 1987, 1996, 2013, 2023." },
    { id: "q39", t: "pic", d: "E", m: 1, c: "med", svg: `<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three panels. Panel P: a figure in the middle announces a decision through a loudspeaker between two people. Panel Q: a figure in the middle holds out a paper of suggested terms. Panel R: a figure in the middle sits back while the two people shake hands."><rect width="560" height="240" fill="#f6f8ff"/><g stroke="#333" stroke-width="2" fill="#fff"><rect x="10" y="15" width="175" height="210" rx="10"/><rect x="193" y="15" width="175" height="210" rx="10"/><rect x="376" y="15" width="175" height="210" rx="10"/></g><g font-family="Arial" font-size="15" font-weight="800" text-anchor="middle"><text x="97" y="40">P</text><text x="280" y="40">Q</text><text x="463" y="40">R</text></g><g fill="#9fd0ff" stroke="#333" stroke-width="2"><circle cx="45" cy="120" r="13"/><circle cx="150" cy="120" r="13"/><circle cx="228" cy="120" r="13"/><circle cx="333" cy="120" r="13"/><circle cx="430" cy="120" r="13"/><circle cx="496" cy="120" r="13"/></g><g fill="#ffd27a" stroke="#333" stroke-width="2"><circle cx="97" cy="95" r="15"/><circle cx="280" cy="95" r="15"/><circle cx="463" cy="185" r="13"/></g><text x="97" y="150" font-size="24" text-anchor="middle">📣</text><rect x="262" y="125" width="36" height="44" fill="#fff8e1" stroke="#333"/><g stroke="#999"><line x1="267" y1="135" x2="293" y2="135"/><line x1="267" y1="145" x2="293" y2="145"/><line x1="267" y1="155" x2="293" y2="155"/></g><text x="463" y="140" font-size="26" text-anchor="middle">🤝</text></svg>`, cap: "Three neutrals at work (the middle figure is the neutral)", q: "Which panel shows mediation?", o: ["R — the parties settle; the neutral only helps", "P — the neutral announces a decision", "Q — the neutral proposes terms", "None of them"], a: 0, hint: "Parties decide.", why: "R is <b>mediation</b>; P is arbitration (the neutral decides); Q is conciliation (proposes terms)." },
    { id: "q40", t: "pic", d: "M", m: 1, c: "lok", svg: `<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A stamped paper labelled Award. Below it, three signs: a refund coin arrow, a closed door marked Appeal with a lock, and a gavel marked Decree."><rect width="560" height="240" fill="#f6f8ff"/><rect x="210" y="15" width="140" height="90" rx="6" fill="#fff8e1" stroke="#333" stroke-width="2"/><text x="280" y="50" font-family="Arial" font-size="16" font-weight="800" text-anchor="middle">AWARD</text><circle cx="320" cy="80" r="14" fill="#ffcdd2" stroke="#c62828" stroke-width="2"/><g stroke="#333" stroke-width="2"><rect x="50" y="135" width="130" height="80" rx="10" fill="#e8f5e9"/><rect x="215" y="135" width="130" height="80" rx="10" fill="#ffebee"/><rect x="380" y="135" width="130" height="80" rx="10" fill="#e3f2fd"/></g><text x="115" y="175" font-size="26" text-anchor="middle">🪙↩</text><text x="115" y="205" font-family="Arial" font-size="12" font-weight="700" text-anchor="middle">Fee back</text><text x="280" y="175" font-size="26" text-anchor="middle">🚪🔒</text><text x="280" y="205" font-family="Arial" font-size="12" font-weight="700" text-anchor="middle">Appeal</text><text x="445" y="175" font-size="26" text-anchor="middle">⚖️</text><text x="445" y="205" font-family="Arial" font-size="12" font-weight="700" text-anchor="middle">Decree</text></svg>`, cap: "Three features of one forum's award", q: "Which forum's award is shown?", o: ["Lok Adalat", "Arbitral tribunal", "NHRC", "Lokpal"], a: 0, hint: "Fee refunded.", why: "<b>Lok Adalat</b>: fee refunded, no appeal, deemed decree." },
    { id: "q41", t: "mcq", d: "M", m: 1, c: "adr", q: "Which of these are ADR methods?", list: ["Arbitration", "Mediation", "Criminal trial", "Lok Adalat"], o: ["(i), (ii) and (iv)", "(i) and (iii)", "(iii) only", "All of these"], a: 0, hint: "Outside courts.", why: "A criminal trial is <b>not</b> ADR." },
    { id: "q42", t: "mcq", d: "C", m: 1, c: "lok", q: "Which of the following is <b>NOT</b> a feature of an ordinary Lok Adalat?", o: ["It decides on merits if parties do not agree", "Its award is a decree", "No appeal lies", "Court fee is refunded"], a: 0, hint: "Only Permanent LA.", why: "Only a <b>Permanent Lok Adalat</b> decides on merits." },
    { id: "q43", t: "sa4", d: "M", m: 4, any: 4, c: "arb", q: "Explain any four features of arbitration under the 1996 Act.", hint: "s.7, odd number, s.29A, s.34, s.36.", why: "", points: [{ p: "Written arbitration agreement (s.7)", m: 1, k: ["written", "s.7", "agreement"] }, { p: "Odd number of arbitrators (1 or 3)", m: 1, k: ["odd"] }, { p: "Award within 12 months of pleadings (s.29A), +6 by consent", m: 1, k: ["12 months", "29a"] }, { p: "Binding award, enforced like a decree (s.36)", m: 1, k: ["decree", "36", "binding"] }, { p: "Challenge only on limited grounds (s.34)", m: 1, k: ["34", "limited"] }, { p: "Based on UNCITRAL Model Law; private", m: 1, k: ["uncitral", "private"] }], model: "<p>(i) It needs a <b>written arbitration agreement</b> (s.7), often a clause in a contract.</p><p>(ii) The tribunal has an <b>odd number</b> of arbitrators, usually 1 or 3.</p><p>(iii) The award must be made within <b>12 months</b> of completion of pleadings (s.29A), extendable by 6 months by consent.</p><p>(iv) The <b>award is binding</b> and enforced like a court decree (s.36); it can be challenged only on limited grounds (s.34).</p>" }
  ],
  find: {
    mcq: [
      { s: "Judge as a neutral umpire.", o: ["Adversarial system", "Inquisitorial system", "Mediation", "Lokpal"], a: 0, c: "systems", d: "E", why: "<b>Adversarial</b>." },
      { s: "Judge questions witnesses herself.", o: ["Inquisitorial system", "Adversarial system", "Lok Adalat", "Arbitration"], a: 0, c: "systems", d: "M", why: "<b>Inquisitorial</b>." },
      { s: "Settling outside regular courts.", o: ["ADR", "Litigation", "Writ", "Appeal"], a: 0, c: "adr", d: "E", why: "<b>ADR</b>." },
      { s: "Court refers a suit to mediation.", o: ["s.89 CPC", "s.36", "s.21", "s.7"], a: 0, c: "adr", d: "C", why: "<b>s.89 CPC</b>." },
      { s: "Neutral gives a binding award.", o: ["Arbitration", "Mediation", "Negotiation", "Conciliation"], a: 0, c: "arb", d: "E", why: "<b>Arbitration</b>." },
      { s: "Award challenged on limited grounds.", o: ["s.34", "s.36", "s.7", "s.89"], a: 0, c: "arb", d: "M", why: "<b>s.34</b>." },
      { s: "Contract clause for disputes.", o: ["Arbitration agreement (s.7)", "Lok Adalat award", "Writ", "Lokpal"], a: 0, c: "arb", d: "M", why: "<b>s.7</b>." },
      { s: "Neutral proposes settlement terms.", o: ["Conciliation", "Arbitration", "Negotiation", "Inquisitorial trial"], a: 0, c: "concil", d: "E", why: "<b>Conciliation</b>." },
      { s: "Settlement treated like an arbitral award.", o: ["Conciliation (s.74)", "Lok Adalat", "Ombudsman", "Writ"], a: 0, c: "concil", d: "C", why: "<b>s.74</b>." },
      { s: "Couple decides custody with a facilitator.", o: ["Mediation", "Arbitration", "Lokpal", "Trial"], a: 0, c: "med", d: "E", why: "<b>Mediation</b>." },
      { s: "Act of 2023 only partly notified.", o: ["Mediation Act", "Arbitration Act", "LSA Act", "Lokpal Act"], a: 0, c: "med", d: "M", why: "<b>Mediation Act, 2023</b>." },
      { s: "People's court; award final.", o: ["Lok Adalat", "Arbitral tribunal", "NHRC", "Lokayukta"], a: 0, c: "lok", d: "E", why: "<b>Lok Adalat</b>." },
      { s: "Water-supply dispute decided on merits.", o: ["Permanent Lok Adalat", "Mediation", "Negotiation", "Ombudsman"], a: 0, c: "lok", d: "M", why: "<b>s.22B</b>." },
      { s: "Complaint about bank service deficiency.", o: ["Ombudsman (RBI scheme)", "Lok Adalat", "Arbitration", "Lokpal"], a: 0, c: "omb", d: "E", why: "<b>Banking ombudsman</b>." },
      { s: "Union anti-corruption ombudsman.", o: ["Lokpal", "Lokayukta", "NHRC", "NCW"], a: 0, c: "omb", d: "M", why: "<b>Lokpal</b>." },
      { s: "State anti-corruption ombudsman.", o: ["Lokayukta", "Lokpal", "NCSC", "Lok Adalat"], a: 0, c: "omb", d: "C", why: "<b>Lokayukta</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Judge as umpire.", "Adversarial and inquisitorial systems", "systems"], ["s.89 CPC.", "Meaning and advantages of ADR", "adr"], ["Section 36.", "Arbitration", "arb"], ["Section 74.", "Conciliation", "concil"], ["No appeal; fee refunded.", "Lok Adalat", "lok"], ["Sweden 1809.", "Ombudsman and Lokpal", "omb"]] }
    ],
    wrong: [
      { stmts: ["India is adversarial.", "France is inquisitorial.", "In the adversarial system the judge investigates.", "ADR moves towards cooperation."], a: 2, c: "systems", why: "In the adversarial system the judge is an <b>umpire</b>." },
      { stmts: ["Arbitral award is binding.", "Arbitrators are odd in number.", "Arbitration needs no agreement.", "Award is enforced under s.36."], a: 2, c: "arb", why: "A <b>written agreement</b> is needed (s.7)." },
      { stmts: ["Lok Adalat award is a decree.", "No appeal lies.", "Court fee is doubled.", "It settles by compromise."], a: 2, c: "lok", why: "The fee is <b>refunded</b>." }
    ],
    para: [
      { target: "Arbitration", c: "arb", sents: ["The meeting room had a view.", "The retired judge chosen by both companies heard them and issued an award they were bound to follow.", "Coffee was cold.", "The printer jammed."], a: 1, why: "<b>Binding award</b>." },
      { target: "Mediation", c: "med", sents: ["The centre had bright walls.", "The neutral only helped the neighbours talk, and they themselves agreed how to share the wall's repair cost.", "A fan was running.", "The clock was slow."], a: 1, why: "<b>Parties decide</b>." },
      { target: "Lok Adalat", c: "lok", sents: ["The court compound was crowded.", "Hundreds of loan cases ended that Saturday by compromise, and the borrowers got their court fees back.", "Vendors sold tea.", "It was sunny."], a: 1, why: "<b>Lok Adalat</b>." }
    ],
    explain: [
      { s: "Business partners chose ADR over a suit.", o: ["Faster, cheaper, private, keeps relationships", "Courts refuse business cases", "ADR is compulsory", "Judges are absent"], a: 0, c: "adr", why: "<b>Advantages</b>." },
      { s: "No appeal was allowed after the Lok Adalat.", o: ["Its award is final (s.21)", "Appeals are expensive", "It is a criminal court", "The judge refused"], a: 0, c: "lok", why: "<b>Finality</b>." },
      { s: "Things said in mediation were not admitted in court.", o: ["Mediation is confidential", "Mediators are lawyers", "Courts dislike mediation", "It was arbitration"], a: 0, c: "med", why: "<b>Confidentiality</b>." },
      { s: "The arbitral award could be executed like a court order.", o: ["s.36 — enforced as a decree", "s.7 — agreement", "s.89 CPC", "Art 32"], a: 0, c: "arb", why: "<b>s.36</b>." }
    ]
  },
  anims: [
    { id: "a1", t: "Why ADR?", icon: "🤝", scenes: [
      { k: "title", h: "Alternative Dispute Resolution", sub: "Settle it without a long fight", say: "Crores of cases wait in courts; many can be settled faster outside." },
      { k: "compare", h: "Two court systems", left: { h: "Adversarial", items: ["India, UK, USA", "Judge = umpire"] }, right: { h: "Inquisitorial", items: ["France, Germany", "Judge = investigator"] }, say: "India follows the adversarial system; ADR moves from contest to cooperation." } ] },
    { id: "a2", t: "Arbitration", icon: "🧑‍⚖️", scenes: [
      { k: "flow", h: "Arbitration steps", items: [{ t: "Agreement", s: "s.7" }, { t: "Appoint arbitrator" }, { t: "Hearing" }, { t: "Award", s: "s.31" }, { t: "Enforce", s: "s.36" }], say: "A written agreement leads to a hearing and a binding award enforced like a decree." } ] },
    { id: "a3", t: "Who decides?", icon: "💡", scenes: [
      { k: "bullets", h: "A-CLAMN", items: [{ i: "🧑‍⚖️", t: "Arbitration", s: "arbitrator decides" }, { i: "💡", t: "Conciliation", s: "conciliator proposes" }, { i: "🏛️", t: "Lok Adalat", s: "compromise, decree" }, { i: "🤝", t: "Mediation", s: "parties decide" }, { i: "🗣️", t: "Negotiation", s: "parties talk directly" }], say: "Each method differs in who decides." } ] },
    { id: "a4", t: "Lok Adalat", icon: "🏛️", scenes: [
      { k: "hub", h: "Lok Adalat award", center: "LSA Act 1987", items: [{ t: "Compromise" }, { t: "Civil court decree" }, { t: "No appeal (s.21)" }, { t: "Fee refunded" }], say: "A Lok Adalat settles by compromise; its award is a final decree with fees refunded." },
      { k: "quote", h: "Talks failed?<br>A Permanent Lok Adalat can decide.", icon: "🚌", say: "For public utility services, section 22B." } ] },
    { id: "a5", t: "Watchdogs", icon: "🕵️", scenes: [
      { k: "flow", h: "Ombudsman journey", items: [{ t: "Sweden", s: "1809" }, { t: "Banking Ombudsman", s: "RBI scheme" }, { t: "Lokpal", s: "Union, 2013" }, { t: "Lokayuktas", s: "States" }], say: "From Sweden's ombudsman to India's Lokpal and Lokayuktas." } ] }
  ]
});
