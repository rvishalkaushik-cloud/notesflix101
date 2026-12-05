/* Printable packs · Class XII Legal Studies · Unit 2 Alternative Dispute Resolution. Original questions. */
module.exports = ({ T, PR }) => ({
num: "2", unit: "Unit", subject: "Legal Studies", title: "Alternative Dispute Resolution",
...PR.theory,
passMeta: "Free printable CBSE Class XII Legal Studies Unit 2 Alternative Dispute Resolution pack for weak students: arbitration, mediation, conciliation, negotiation, Lok Adalat, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Legal Studies ADR pack for full marks: arbitration vs mediation vs conciliation, Arbitration and Conciliation Act 1996, Mediation Act 2023, Lok Adalats, Section 89 CPC, traps and HOTS questions with answer key.",
passCard: "For students who find Legal Studies hard: about 4 pages. Arbitration, mediation, conciliation, negotiation and Lok Adalat as clue tables, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: arbitration vs mediation vs conciliation, the 1996 Act, Mediation Act 2023, Lok Adalats, Section 89 CPC, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.theoryPass,
  pages: 4,
  lead: "Almost every ADR question asks you to <b>identify the method</b> or <b>compare arbitration, mediation and conciliation</b>. Learn the clue table and the comparison.",
  topics: [
    { h: "Identify the method", html: T(["If the case says…", "Method"], [
        ["\"parties talk directly, no third person\"", "Negotiation"],
        ["\"neutral person helps them reach their own settlement, suggests nothing binding\"", "Mediation"],
        ["\"neutral person proposes terms of settlement\"", "Conciliation"],
        ["\"neutral person hears both and gives a binding award\"", "Arbitration"],
        ["\"camp where a bench settles pending cases by compromise\"", "Lok Adalat"]
      ]) },
    { h: "Arbitration vs mediation vs conciliation", html: T(["Basis", "Arbitration", "Mediation", "Conciliation"], [
        ["Third party role", "Decides", "Facilitates", "Facilitates and proposes terms"],
        ["Outcome", "Binding award", "Settlement only if parties agree", "Settlement agreement"],
        ["Law", "Part I, A&C Act 1996", "Mediation Act 2023", "Part III, A&C Act 1996"],
        ["Enforcement", "Like a court decree (s.36)", "Settlement binding and enforceable as a decree", "Same status as an arbitral award (s.74)"]
      ]) },
    { h: "Lok Adalat", html: T(["Point", "Detail"], [
        ["Law", "Legal Services Authorities Act, 1987"],
        ["Cases", "Pending in court or pre-litigation; compoundable matters"],
        ["Award", "Deemed a decree of a civil court; final, no appeal"],
        ["Fees", "No court fee; fee paid is refunded if settled"],
        ["Permanent Lok Adalat", "For public utility services; can decide on merits"]
      ]) },
    { h: "Merits of ADR", html: T(["Merit", "Why"], [
        ["Speed", "Avoids long court delays"],
        ["Cost", "Cheaper than litigation"],
        ["Privacy", "Confidential proceedings"],
        ["Flexibility", "Parties choose the process and neutral"],
        ["Relationships", "Win–win, preserves business ties"]
      ]) }
  ],
  facts: [
    "<b>Section 89 CPC</b> lets courts refer disputes to arbitration, conciliation, mediation or Lok Adalat.",
    "An <b>arbitration agreement</b> must be in writing (s.7, A&C Act 1996).",
    "An arbitral award can be set aside only on limited grounds (<b>s.34</b>).",
    "The <b>Mediation Act, 2023</b> provides for pre-litigation mediation.",
    "<b>Art 39A</b> backs free legal aid and Lok Adalats."
  ],
  solved: [
    { t: "Solved 1 · Method", m: 3, c: "Two companies appoint a retired judge who hears both, studies documents and gives a decision both must follow.",
      q: "Identify the method and two features.",
      a: ["<b>Arbitration</b>. <span class=\"mk\">(1)</span>", "Based on a written agreement; award is <b>binding</b> and enforceable like a decree; private and quicker than court. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · Mediation vs conciliation", m: 3, c: "In dispute A the neutral person only helps the parties talk. In dispute B the neutral person drafts possible settlement terms.",
      q: "Identify the methods.",
      a: ["A: <b>Mediation</b> (facilitates only). <span class=\"mk\">(1½)</span>", "B: <b>Conciliation</b> (proposes terms). <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 3 · Lok Adalat", m: 3, c: "A motor accident claim pending for four years is settled at a Lok Adalat. The insurer later wants to appeal.",
      q: "Can it appeal? Explain.",
      a: ["<b>No.</b> <span class=\"mk\">(1)</span>", "A Lok Adalat award is <b>deemed a decree of a civil court</b> and is <b>final</b>; no appeal lies against it (LSA Act, 1987). <span class=\"mk\">(2)</span>"] },
    { t: "Solved 4 · Merits (6 marks)", m: 6, c: "A small exporter and a foreign buyer disagree over late delivery. Their contract has a written arbitration clause.",
      q: "Explain six reasons why arbitration suits them better than a court case.",
      a: ["<b>Speed</b>; <b>lower cost</b>; <b>expert arbitrator</b> in trade matters; <b>confidentiality</b>; <b>neutral forum</b> for parties of different countries; <b>enforceable award</b> (New York Convention); <b>flexible procedure</b> and choice of venue/language. Any six. <span class=\"mk\">(1 × 6)</span>"] }
  ],
  mcq: [
    "A binding decision by a neutral third party is given in: (a) negotiation (b) mediation (c) arbitration (d) conciliation",
    "Lok Adalats work under the: (a) A&C Act 1996 (b) LSA Act 1987 (c) CPC only (d) Mediation Act 2023",
    "An arbitral award can be challenged under section: (a) 7 (b) 34 (c) 89 (d) 74",
    "A conciliation settlement has the status of: (a) a contract only (b) an arbitral award (c) a writ (d) a decree of the Supreme Court"
  ],
  practice: [
    { t: "P1 · Negotiation", m: 3, c: "Explain negotiation and state two of its features.", n: 3 },
    { t: "P2 · Section 89", m: 3, c: "What is Section 89 of the CPC? Why was it added?", n: 3 },
    { t: "P3 · Permanent Lok Adalat", m: 3, c: "State three features of a Permanent Lok Adalat.", n: 3 },
    { t: "P4 · Arbitration agreement", m: 3, c: "State three essentials of an arbitration agreement.", n: 3 },
    { t: "P5 · Comparison (6 marks)", m: 6, c: "Distinguish between arbitration, mediation and conciliation.", n: 8 }
  ],
  key: [
    "<b>P1</b> Direct talks between parties without a third person; voluntary, informal, flexible, parties control the outcome.",
    "<b>P2</b> Lets courts refer disputes to ADR (arbitration, conciliation, mediation, Lok Adalat) to reduce pendency and speed justice.",
    "<b>P3</b> For public utility services; can decide on merits if conciliation fails; award final and binding; no court fee.",
    "<b>P4</b> In writing; signed by parties (or in exchange of letters/emails); for a defined legal relationship; clear intention to arbitrate.",
    "<b>P5</b> Role of neutral; binding nature; law; enforcement; formality.",
    "<b>MCQs</b> 1 (c) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  weightNote: "Based on the CBSE Legal Studies sample papers (2023-24 to 2026-27), recent board papers and the syllabus. ADR carries about 8 marks.",
  weights: [
    ["Arbitration vs mediation vs conciliation", "★★★", "Saying a mediator gives a binding decision"],
    ["Lok Adalats", "★★★", "Saying an appeal lies against the award"],
    ["Merits and limits of ADR", "★★★", "Listing merits without explanation"],
    ["Arbitration and Conciliation Act 1996", "★★", "Wrong section numbers"],
    ["Section 89 CPC and Mediation Act 2023", "★★", "Not knowing 2023 Act exists"]
  ],
  defs: [
    "<b>ADR:</b> methods of settling disputes outside regular courts, such as arbitration, mediation, conciliation, negotiation and Lok Adalat.",
    "<b>Arbitration:</b> a private process in which a neutral arbitrator hears the parties and gives a binding award.",
    "<b>Mediation:</b> a voluntary process where a neutral mediator helps parties reach their own settlement.",
    "<b>Conciliation:</b> a process where a conciliator helps the parties and may propose terms of settlement.",
    "<b>Lok Adalat:</b> a 'people's court' under the LSA Act 1987 that settles disputes by compromise; its award is final."
  ],
  traps: [
    ["A mediator decides the dispute.", "<b>False.</b> The parties decide; the mediator facilitates."],
    ["An arbitration agreement can be oral.", "<b>False.</b> It must be in writing (s.7)."],
    ["A Lok Adalat award is final and not appealable.", "<b>True.</b>"],
    ["A conciliator can propose settlement terms.", "<b>True.</b>"],
    ["Criminal non-compoundable offences can be settled in Lok Adalat.", "<b>False.</b> Only compoundable matters."],
    ["An arbitral award is enforced like a court decree.", "<b>True.</b> s.36."],
    ["ADR is always more expensive than court.", "<b>False.</b> Usually cheaper."],
    ["The Mediation Act was passed in 2023.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Limits of ADR", html: T(["Limit", "Why"], [
        ["Not for all disputes", "Criminal, matrimonial status, public law issues"],
        ["Power imbalance", "Weaker party may settle unfairly"],
        ["Arbitration cost", "Fees of senior arbitrators can be high"],
        ["Limited appeal", "Errors hard to correct"]
      ]) }
  ],
  bad: "Mediation is when the mediator gives a decision.",
  good: "In <b>mediation</b> the neutral person <b>only facilitates</b>; the parties reach their own settlement. A <b>binding decision</b> is given only in <b>arbitration</b> (award, s.31, A&C Act 1996).",
  keywords: "ADR · negotiation · mediation · conciliation · arbitration · arbitral award · arbitration agreement · s.7 · s.34 · s.36 · s.74 · A&C Act 1996 · Mediation Act 2023 · Section 89 CPC · Lok Adalat · Permanent Lok Adalat · LSA Act 1987 · Art 39A · deemed decree · confidentiality · speed · cost.",
  hots: [
    { t: "H1 · Three disputes", m: 3, c: "(i) Neighbours settle a wall dispute by talking over tea. (ii) A family business dispute is settled with a counsellor's help; she suggests no terms. (iii) A builder and buyer accept terms drafted by a neutral expert.",
      q: "Identify each method.",
      a: ["(i) <b>Negotiation</b> (ii) <b>Mediation</b> (iii) <b>Conciliation</b>. <span class=\"mk\">(1 × 3)</span>"] },
    { t: "H2 · Set aside", m: 4, c: "An arbitral award is passed without giving one party any chance to present its case.",
      q: "Can the award be challenged? Under which section and ground?",
      a: ["<b>Yes</b>, under <b>s.34</b> of the A&C Act 1996. <span class=\"mk\">(2)</span>", "Ground: the party was <b>unable to present its case</b> (breach of natural justice). <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Lok Adalat limits", m: 4, c: "A murder case is listed for a Lok Adalat.",
      q: "Can the Lok Adalat settle it? Explain with one reason and one example of a suitable case.",
      a: ["<b>No.</b> Murder is a <b>non-compoundable</b> offence; Lok Adalats handle only compoundable matters and civil disputes. <span class=\"mk\">(3)</span>", "Suitable: motor accident claim, bank recovery, electricity bill dispute. <span class=\"mk\">(1)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain the organisation and functions of Lok Adalats.", n: 9 },
    { t: "T2 · Conciliation", m: 4, c: "Explain conciliation under Part III of the A&C Act 1996.", n: 5 },
    { t: "T3 · MCQ", m: 1, c: "A Lok Adalat award is: (a) appealable to the High Court (b) deemed a civil court decree (c) only advisory (d) binding only on one party" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Arbitration is preferred in international trade disputes. R: Arbitral awards are enforceable across many countries under the New York Convention. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Merits", m: 3, c: "State three merits of ADR over litigation.", n: 4 }
  ],
  key: [
    "<b>T1</b> Set up under LSA Act 1987 by NALSA/SLSA/DLSA; bench of a judicial officer and members; cases pending or pre-litigation; compromise; award final, no appeal; no court fee; Permanent Lok Adalats for public utilities.",
    "<b>T2</b> Voluntary; conciliator assists and may propose terms; settlement agreement signed by parties has status of an arbitral award (s.74); confidential.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> Speed; lower cost; privacy; flexibility; preserves relationships."
  ]
}
});
