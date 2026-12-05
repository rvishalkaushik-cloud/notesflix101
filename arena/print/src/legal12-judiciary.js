/* Printable packs · Class XII Legal Studies · Unit 1 Judiciary. Original questions. */
module.exports = ({ T, PR }) => ({
num: "1", unit: "Unit", subject: "Legal Studies", title: "Judiciary",
...PR.theory,
passMeta: "Free printable CBSE Class XII Legal Studies Unit 1 Judiciary pack for weak students: structure of courts, appointment and removal of judges, writs, tribunals, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Legal Studies Judiciary pack for full marks: collegium, impeachment procedure, independence of judiciary, writs, courts vs tribunals, traps and HOTS questions with answer key.",
passCard: "For students who find Legal Studies hard: about 4 pages. Court structure, appointment and removal of judges, writs and tribunals as clue tables, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: collegium, impeachment, judicial independence, writs, courts vs tribunals, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.theoryPass,
  pages: 4,
  lead: "Questions ask about <b>appointment and removal of judges</b>, <b>which writ applies</b>, and <b>courts vs tribunals</b>. Learn the article numbers in the tables.",
  topics: [
    { h: "Appointment and removal of judges", html: T(["Point", "Supreme Court", "High Court"], [
        ["Article", "Art 124", "Art 217"],
        ["Appointed by", "President, on collegium recommendation", "President, after consulting CJI, Governor and HC Chief Justice (collegium)"],
        ["Retirement age", "65 years", "62 years"],
        ["Removal", "Art 124(4): address by each House with special majority on proved misbehaviour or incapacity", "Same procedure (Art 217 read with 124(4))"]
      ]) },
    { h: "Which writ?", html: T(["If the case says…", "Writ"], [
        ["\"person detained illegally; produce the body\"", "Habeas corpus"],
        ["\"official refuses to do a public duty\"", "Mandamus"],
        ["\"higher court stops a lower court acting beyond jurisdiction (case pending)\"", "Prohibition"],
        ["\"higher court quashes an order already passed without jurisdiction\"", "Certiorari"],
        ["\"by what authority do you hold this public office?\"", "Quo warranto"]
      ]) + '\n  <p style="font-size:13px">Writs are issued by the Supreme Court under <b>Art 32</b> and by High Courts under <b>Art 226</b>.</p>' },
    { h: "Structure of courts", html: T(["Level", "Courts"], [
        ["Apex", "Supreme Court (Art 124)"],
        ["State", "High Courts (Art 214)"],
        ["District (civil)", "District Judge → Civil Judge (Senior Division) → Civil Judge (Junior Division)"],
        ["District (criminal)", "Sessions Judge → Chief Judicial Magistrate → Judicial Magistrate"]
      ]) },
    { h: "Courts vs tribunals", html: T(["Basis", "Courts", "Tribunals"], [
        ["Created by", "Constitution / statute", "Statute under Art 323A / 323B"],
        ["Members", "Judges only", "Judicial + technical/administrative members"],
        ["Procedure", "Strict CPC / BNSS", "Flexible, natural justice"],
        ["Subject", "All matters", "Special subjects (service, tax, company)"]
      ]) }
  ],
  facts: [
    "<b>Collegium</b> = CJI + four senior-most SC judges recommends SC appointments (Third Judges Case, 1998).",
    "The <b>NJAC</b> Act was struck down in 2015 (Fourth Judges Case).",
    "<b>Judges (Inquiry) Act, 1968</b> lays down the procedure to investigate charges against a judge.",
    "<b>Art 50</b>: separation of judiciary from executive.",
    "<b>Lok Adalats</b> and <b>tribunals</b> reduce the burden on regular courts."
  ],
  solved: [
    { t: "Solved 1 · Writ", m: 3, c: "Ravi is arrested and kept in a police lock-up for five days without being produced before a magistrate.",
      q: "Which writ can his family seek, and from which courts?",
      a: ["<b>Habeas corpus</b> ('produce the body') against illegal detention. <span class=\"mk\">(2)</span>", "From the Supreme Court (Art 32) or the High Court (Art 226). <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Appointment", m: 3, c: "A vacancy arises in the Supreme Court.",
      q: "Explain how the new judge is appointed.",
      a: ["The <b>collegium</b> (CJI + four senior-most judges) recommends a name. <span class=\"mk\">(1½)</span>", "The <b>President</b> appoints under <b>Art 124(2)</b>; the government may return a name once, but a reiterated name is binding by convention. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 3 · Tribunal", m: 3, c: "A central government employee's promotion dispute goes to the Central Administrative Tribunal, not a civil court.",
      q: "Give three reasons why tribunals are used.",
      a: ["<b>Expertise</b> (technical members); <b>speed</b> and less formality; <b>lower cost</b>; reduce burden on courts. Any three. <span class=\"mk\">(1 × 3)</span>"] },
    { t: "Solved 4 · Removal (6 marks)", m: 6, c: "Allegations of misconduct are made against a High Court judge.",
      q: "Explain the procedure for removing the judge.",
      a: ["Motion signed by <b>100 Lok Sabha</b> or <b>50 Rajya Sabha</b> members given to the Speaker/Chairman. <span class=\"mk\">(1½)</span>",
        "If admitted, a <b>three-member inquiry committee</b> (an SC judge, an HC Chief Justice, a distinguished jurist) investigates under the Judges (Inquiry) Act, 1968. <span class=\"mk\">(1½)</span>",
        "If found guilty, each House passes the motion by <b>special majority</b> (majority of total membership and two-thirds of those present and voting) in the same session. <span class=\"mk\">(1½)</span>",
        "The <b>President</b> then passes the order of removal. Grounds: <b>proved misbehaviour or incapacity</b>. <span class=\"mk\">(1½)</span>"] }
  ],
  mcq: [
    "Writs by the Supreme Court are issued under: (a) Art 226 (b) Art 32 (c) Art 124 (d) Art 50",
    "Retirement age of a High Court judge is: (a) 60 (b) 62 (c) 65 (d) 70",
    "Quashing an order already passed by a lower court is: (a) prohibition (b) certiorari (c) mandamus (d) quo warranto",
    "Administrative tribunals are set up under Art: (a) 323A (b) 32 (c) 226 (d) 39A"
  ],
  practice: [
    { t: "P1 · Mandamus", m: 3, c: "A municipal officer refuses to issue a birth certificate though all documents are given. Which writ applies? Explain.", n: 3 },
    { t: "P2 · Quo warranto", m: 3, c: "Explain the writ of quo warranto with an example.", n: 3 },
    { t: "P3 · Hierarchy", m: 3, c: "Draw or describe the hierarchy of criminal courts in a district.", n: 4 },
    { t: "P4 · Independence", m: 3, c: "State three provisions that ensure independence of the judiciary.", n: 4 },
    { t: "P5 · Writs (6 marks)", m: 6, c: "Explain the five writs with an example each.", n: 8 }
  ],
  key: [
    "<b>P1</b> <b>Mandamus</b>: orders a public official to perform a public duty he is legally bound to do.",
    "<b>P2</b> Asks a person 'by what authority' he holds a public office; e.g. a person appointed to a post without the required qualification.",
    "<b>P3</b> Sessions Judge → Chief Judicial Magistrate → Judicial Magistrate (first and second class); appeals go to the High Court.",
    "<b>P4</b> Security of tenure (removal only by Parliament's special process); salaries charged on the Consolidated Fund; separation from executive (Art 50); power of contempt; conduct of judges not discussed in legislature.",
    "<b>P5</b> Habeas corpus, mandamus, prohibition, certiorari, quo warranto, each with an example.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (a)"
  ]
},
top: {
  weightNote: "Based on the CBSE Legal Studies sample papers (2023-24 to 2026-27), recent board papers and the syllabus. Judiciary carries about 8 marks.",
  weights: [
    ["Appointment and removal of judges", "★★★", "Saying the President can remove a judge alone"],
    ["Writs (cases)", "★★★", "Mixing prohibition and certiorari"],
    ["Courts vs tribunals", "★★★", "Giving only one difference"],
    ["Structure of courts", "★★", "Wrong order of district courts"],
    ["Independence of judiciary", "★★", "No constitutional article"]
  ],
  defs: [
    "<b>Collegium:</b> a body of the Chief Justice of India and the four senior-most Supreme Court judges that recommends appointments and transfers of judges.",
    "<b>Writ:</b> a formal written order issued by a superior court commanding an authority to act or not act.",
    "<b>Habeas corpus:</b> 'to have the body': an order to produce a detained person so the court can examine the legality of detention.",
    "<b>Tribunal:</b> a quasi-judicial body set up by statute to decide disputes in a special field.",
    "<b>Impeachment (removal):</b> the special parliamentary process for removing a judge on proved misbehaviour or incapacity."
  ],
  traps: [
    ["The President can remove a Supreme Court judge on the advice of the PM.", "<b>False.</b> Only after addresses by both Houses with special majority."],
    ["High Courts can issue writs for legal rights also, not only fundamental rights.", "<b>True.</b> Art 226 is wider than Art 32."],
    ["Certiorari is issued while the case is still pending.", "<b>False.</b> That is prohibition; certiorari quashes a decision already made."],
    ["An SC judge retires at 65.", "<b>True.</b>"],
    ["Tribunals are bound by the strict rules of the CPC.", "<b>False.</b> They follow natural justice and flexible procedure."],
    ["The NJAC replaced the collegium permanently.", "<b>False.</b> NJAC was struck down in 2015."],
    ["Mandamus can be issued against the President.", "<b>False.</b> Not against the President or Governors."],
    ["Habeas corpus can be filed by a relative or friend.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Judges Cases (collegium origin)", html: T(["Case", "Held"], [
        ["First Judges Case (1981)", "Executive primacy in appointments"],
        ["Second Judges Case (1993)", "Primacy of CJI's opinion; collegium born"],
        ["Third Judges Case (1998)", "Collegium of CJI + four senior-most judges"],
        ["Fourth Judges Case (2015)", "NJAC struck down; collegium continues"]
      ]) }
  ],
  bad: "The judge can be removed by the President if Parliament wants.",
  good: "A judge can be removed only on <b>proved misbehaviour or incapacity</b>: motion admitted, <b>inquiry committee</b> under the Judges (Inquiry) Act, 1968, then <b>special majority</b> in <b>both Houses</b> in the same session, and the <b>President's order</b> (Art 124(4)).",
  keywords: "Art 124 · Art 217 · Art 32 · Art 226 · collegium · Judges Cases · NJAC · impeachment · special majority · proved misbehaviour · incapacity · Judges (Inquiry) Act 1968 · independence of judiciary · Art 50 · habeas corpus · mandamus · prohibition · certiorari · quo warranto · tribunal · Art 323A · 323B.",
  hots: [
    { t: "H1 · Three writs", m: 3, c: "(i) A district court is about to hear a case outside its jurisdiction. (ii) The court already decided such a case last month. (iii) A person under-age is appointed as a state election commissioner.",
      q: "Identify the writ in each.",
      a: ["(i) <b>Prohibition</b> (ii) <b>Certiorari</b> (iii) <b>Quo warranto</b>. <span class=\"mk\">(1 × 3)</span>"] },
    { t: "H2 · Art 32 vs 226", m: 4, c: "A trader's licence is cancelled without a hearing. It affects a legal right, not a fundamental right.",
      q: "Which court should he approach for a writ, and why?",
      a: ["The <b>High Court under Art 226</b>. <span class=\"mk\">(2)</span>", "Art 226 allows writs for fundamental rights <b>and</b> 'for any other purpose' (legal rights); Art 32 is only for fundamental rights. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Independence", m: 4, c: "A state government cuts the salary of High Court judges after an adverse ruling.",
      q: "Can it do so? Explain with two safeguards.",
      a: ["<b>No.</b> <span class=\"mk\">(1)</span>", "Judges' salaries are charged on the Consolidated Fund and cannot be reduced to their disadvantage after appointment (except in a financial emergency); security of tenure protects them. <span class=\"mk\">(3)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain the appointment, qualifications and removal of Supreme Court judges.", n: 9 },
    { t: "T2 · Tribunals", m: 4, c: "Distinguish between courts and tribunals on four bases.", n: 5 },
    { t: "T3 · MCQ", m: 1, c: "The collegium for SC appointments consists of the CJI and: (a) two (b) three (c) four (d) five senior-most judges" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: High Courts have wider writ jurisdiction than the Supreme Court. R: Art 226 allows writs for any other purpose besides fundamental rights. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Hierarchy", m: 3, c: "Describe the hierarchy of civil courts in a district.", n: 4 }
  ],
  key: [
    "<b>T1</b> Art 124; collegium recommends, President appoints; qualifications: citizen and 5 years as HC judge, 10 years as HC advocate, or distinguished jurist; retire at 65; removal under Art 124(4) with Judges (Inquiry) Act.",
    "<b>T2</b> Origin; members; procedure; subject matter; appeal route.",
    "<b>T3</b> (c).",
    "<b>T4</b> (a).",
    "<b>T5</b> District Judge → Civil Judge (Senior Division) → Civil Judge (Junior Division)."
  ]
}
});
