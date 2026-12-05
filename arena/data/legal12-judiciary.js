/* Revision Arena · Class XII Legal Studies · Unit 1 · Judiciary. Facts follow the site's own notes; real cases only as cited there. People in cases are invented. */
NFArena.register({
  id: "legal12-judiciary", cls: "XII", subject: "Legal Studies", unit: "Unit 1 · Judiciary", num: "1",
  title: "Judiciary",
  tagline: "Structure of courts and Supreme Court jurisdiction, independence of the judiciary, appointment (collegium, NJAC) and removal of judges, judicial review and the basic structure (Kesavananda Bharati), law officers and tribunals.",
  notesLink: "../#legal12-judiciary",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Legal Studies hard: about 4 pages. Court structure, appointment and removal of judges, writs and tribunals as clue tables, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.", url:"print/legal12-judiciary-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: collegium, impeachment, judicial independence, writs, courts vs tribunals, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/legal12-judiciary-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    struct: { n: "Structure of courts", s: "struct" },
    juris: { n: "Supreme Court jurisdiction", s: "struct" },
    indep: { n: "Independence of the judiciary", s: "appt" },
    appt: { n: "Appointment of judges", s: "appt" },
    removal: { n: "Removal of judges", s: "removal" },
    review: { n: "Judicial review and basic structure", s: "review" },
    officers: { n: "Law officers and tribunals", s: "off" }
  },
  overview: {
    text: "India has a single <b>integrated judiciary</b>: one <b>Supreme Court</b> (Art 124) at the top, <b>High Courts</b> (Art 214) in the states, and district and subordinate courts below. Supreme Court decisions <b>bind all courts</b> (Art 141). Because courts decide cases against the government, the Constitution protects judges' <b>appointment, tenure, salaries and removal</b>. Through <b>judicial review</b>, courts strike down laws that violate the Constitution — even amendments cannot destroy the <b>basic structure</b>.",
    points: [
      "Supreme Court: CJI + 33 judges (34 total, since 2019); retire at 65. High Courts: 25; judges retire at 62.",
      "SC jurisdiction (OWAA): Original Art 131, Writ Art 32, Appellate Arts 132–134 and 136, Advisory Art 143.",
      "Appointment on collegium recommendation (1993, 1998); NJAC struck down in 2015. Removal: Art 124(4), special majority.",
      "Kesavananda Bharati v. State of Kerala (SC, 13 judges, 24 April 1973, 7:6): basic structure doctrine."
    ],
    map: {
      center: "Judiciary",
      branches: [
        { t: "Structure", c: ["SC Art 124", "HC Art 214", "District courts"] },
        { t: "Judges", c: ["Collegium", "NJAC struck down", "Art 124(4)"] },
        { t: "Review", c: ["Art 13", "Art 32 / 226", "Basic structure"] },
        { t: "Officers", c: ["AG Art 76", "Advocate General Art 165", "Tribunals 323A/B"] }
      ]
    }
  },
  sections: [
    {
      id: "struct", title: "Structure and jurisdiction", sub: "One ladder of courts", icon: "🏛️", color: "#2F6BFF",
      quick: [
        "Hierarchy: <b>Supreme Court</b> (Art 124) → <b>High Courts</b> (Art 214; 25 in all) → <b>District Judge</b> (civil) / <b>Sessions Judge</b> (criminal) → Civil Judges and Judicial Magistrates. One <b>integrated</b> hierarchy applies both Union and State laws.",
        "Supreme Court: <b>CJI + up to 33 judges</b> (34 total, since 2019); judges retire at <b>65</b>. High Court judges retire at <b>62</b>; the High Court's writ power under <b>Art 226</b> is wider than Art 32 (it covers other legal rights too).",
        "Supreme Court jurisdiction (<b>OWAA</b>): <b>Original</b> (Art 131 — Centre–State and inter-state disputes); <b>Writ</b> (Art 32 — fundamental rights); <b>Appellate</b> (Arts 132–134; Art 136 special leave); <b>Advisory</b> (Art 143 — President's reference).",
        "The Supreme Court is a <b>court of record</b> (Art 129) and the law it declares <b>binds all courts</b> in India (Art 141)."
      ],
      cards: [
        { t: "Jurisdiction hook", tag: "hook", b: "<p><b>“OWAA!”</b> — the Supreme Court's four doors: Original, Writ, Appellate, Advisory.</p>" }
      ],
      exam: ["Explain the jurisdiction of the Supreme Court.", "Describe the hierarchy of courts in India."]
    },
    {
      id: "appt", title: "Independence and appointment", sub: "Collegium and NJAC", icon: "👩‍⚖️", color: "#7B4DFF",
      quick: [
        "Pillars of <b>independence</b>: appointment through the <b>collegium</b>; removal only by <b>Parliament</b> with a special majority; <b>salaries charged on the Consolidated Fund of India</b> (not voted by Parliament); no discussion of a judge's conduct in Parliament except on a removal motion.",
        "Supreme Court and High Court judges are <b>appointed by the President</b> on the recommendation of the <b>collegium</b> — for the SC, the <b>CJI and the 4 senior-most judges</b> (Second Judges case, <b>1993</b>; Third Judges case, <b>1998</b>).",
        "The <b>National Judicial Appointments Commission</b> (<b>99th Amendment, 2014</b>) was <b>struck down in 2015</b> (Fourth Judges case) as violating <b>judicial independence</b>, which is part of the basic structure.",
        "Why? Appointing judges is like choosing a referee: if one team (the government) chose alone, the referee might favour it."
      ],
      cards: [
        { t: "Independence hook", tag: "hook", b: "<p><b>“Appoint · Remove · Pay · Protect”</b> — collegium, special majority, Consolidated Fund, no criticism in the House.</p>" }
      ],
      exam: ["What is the collegium system?", "How does the Constitution secure the independence of the judiciary?"]
    },
    {
      id: "removal", title: "Removal of judges", sub: "Art 124(4)", icon: "🗳️", color: "#12B5A6",
      quick: [
        "A judge can be removed only by an <b>order of the President</b> after an <b>address by both Houses of Parliament</b>, on grounds of <b>proved misbehaviour or incapacity</b> (<b>Art 124(4)</b>).",
        "Each House must pass it by a <b>special majority</b>: a <b>majority of total membership</b> and <b>two-thirds of members present and voting</b>.",
        "Procedure — <b>Judges (Inquiry) Act, 1968</b>: a motion signed by <b>100 Lok Sabha</b> or <b>50 Rajya Sabha</b> members → Speaker/Chairman admits it → a <b>3-member inquiry committee</b> → if misbehaviour is proved, both Houses vote → the President orders removal.",
        "In real history, <b>no Supreme Court judge has been removed</b> this way."
      ],
      cards: [
        { t: "Removal hook", tag: "hook", b: "<p><b>“100 or 50 sign → 3 inquire → 2 Houses vote → 1 President orders.”</b></p>" }
      ],
      exam: ["Describe the procedure for removal of a Supreme Court judge.", "What is a special majority?"]
    },
    {
      id: "review", title: "Judicial review", sub: "Basic structure", icon: "📜", color: "#FF8A1F",
      quick: [
        "<b>Judicial review</b> is the power of courts to examine whether a law or executive action is constitutional and to <b>strike it down</b> if not. Sources: <b>Art 13</b> (laws inconsistent with fundamental rights are void), <b>Art 32</b> (SC writs), <b>Art 226</b> (HC writs).",
        "<b>Kesavananda Bharati v. State of Kerala</b> (Supreme Court, <b>13-judge bench</b> — the largest ever, <b>24 April 1973</b>, <b>7:6</b>): the head of a math in Kerala challenged land-reform laws; the case became a challenge to the <b>24th, 25th and 29th Amendments</b>. Held: Parliament can amend any part of the Constitution but <b>not its basic structure</b>.",
        "Basic features include <b>supremacy of the Constitution, democracy, secularism, federalism, separation of powers, judicial review and independence of the judiciary</b>.",
        "Judicial review is itself part of the basic structure (<b>Minerva Mills, 1980</b>; <b>L. Chandra Kumar, 1997</b>)."
      ],
      cards: [
        { t: "Basic structure hook", tag: "hook", b: "<p><b>“Renovate the rooms (amend), but never pull out the foundation (basic structure).”</b></p>" }
      ],
      exam: ["What is judicial review? Explain the basic structure doctrine.", "State any four basic features of the Constitution."]
    },
    {
      id: "off", title: "Law officers and tribunals", sub: "AG, SG, Advocate General", icon: "🧑‍💼", color: "#E0457B",
      quick: [
        "<b>Attorney General</b> (<b>Art 76</b>): India's highest law officer; appointed by the <b>President</b>; must be qualified to be a Supreme Court judge; can <b>speak in Parliament but cannot vote</b> (Art 88).",
        "<b>Solicitor General</b> and Additional Solicitors General assist the AG — they are <b>not constitutional posts</b>. The <b>Advocate General</b> (<b>Art 165</b>) is a State's highest law officer. <b>Public Prosecutors</b> conduct criminal cases for the State (BNSS).",
        "<b>Tribunals</b>: <b>Art 323A</b> (administrative) and <b>Art 323B</b> (other matters), added by the <b>42nd Amendment, 1976</b> — e.g. CAT, NCLT, ITAT. They decide specialised disputes faster; their decisions are subject to <b>High Court review</b> (L. Chandra Kumar, 1997).",
        "Courts have general jurisdiction; tribunals are specialist “clinics” that take load off the courts."
      ],
      cards: [
        { t: "Officers hook", tag: "hook", b: "<p><b>AG = Art 76 (Union) · Advocate General = Art 165 (State) · Tribunals = 323A / 323B.</b></p>" }
      ],
      exam: ["Distinguish between the Attorney General and the Advocate General.", "What are tribunals? Why were they set up?"]
    }
  ],
  flashcards: [
    { k: "Structure", c: "struct", q: "Article creating the Supreme Court?", a: "Article 124." },
    { k: "Structure", c: "struct", q: "Retirement age: SC and HC judges?", a: "65 (SC) and 62 (HC)." },
    { k: "Structure", c: "struct", q: "Total strength of the Supreme Court?", a: "34 — CJI + 33 judges (since 2019)." },
    { k: "Structure", c: "struct", q: "Which article makes SC law binding on all courts?", a: "Article 141." },
    { k: "Jurisdiction", c: "juris", q: "Article for original jurisdiction?", a: "Article 131 — Centre–State disputes." },
    { k: "Jurisdiction", c: "juris", q: "Article for advisory jurisdiction?", a: "Article 143 — President's reference." },
    { k: "Jurisdiction", c: "juris", q: "Special leave petition article?", a: "Article 136." },
    { k: "Independence", c: "indep", q: "Where are judges' salaries charged?", a: "Consolidated Fund of India." },
    { k: "Appointment", c: "appt", q: "SC collegium consists of?", a: "CJI + 4 senior-most judges." },
    { k: "Appointment", c: "appt", q: "When was the NJAC struck down?", a: "2015 (Fourth Judges case)." },
    { k: "Removal", c: "removal", q: "Grounds for removal of a judge?", a: "Proved misbehaviour or incapacity (Art 124(4))." },
    { k: "Removal", c: "removal", q: "Signatures needed for a removal motion?", a: "100 Lok Sabha or 50 Rajya Sabha members." },
    { k: "Removal", c: "removal", q: "Act governing removal procedure?", a: "Judges (Inquiry) Act, 1968." },
    { k: "Review", c: "review", q: "Which article makes inconsistent laws void?", a: "Article 13." },
    { k: "Review", c: "review", q: "Kesavananda Bharati — bench and result?", a: "13 judges, 7:6, 24 April 1973 — basic structure." },
    { k: "Review", c: "review", q: "Cases holding judicial review is basic structure?", a: "Minerva Mills (1980), L. Chandra Kumar (1997)." },
    { k: "Officers", c: "officers", q: "Attorney General — article?", a: "Article 76." },
    { k: "Officers", c: "officers", q: "Tribunal articles and amendment?", a: "Arts 323A, 323B — 42nd Amendment, 1976." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "The river dispute",
      text: "<p>Two states quarrel over a Central scheme for sharing river water and want the Supreme Court to decide directly.</p>",
      qs: [
        { q: "Which jurisdiction of the Supreme Court applies? Give the article.", m: 2, type: "Original", c: "juris", hint: "Centre–State, inter-state.", points: [{ p: "Original jurisdiction", m: 1, k: ["original"] }, { p: "Article 131", m: 1, k: ["131"] }], structure: ["Type, article."], model: "<p><b>Original jurisdiction</b> under <b>Article 131</b> — disputes between the Centre and States or between States.</p>" },
        { q: "Name the SC jurisdiction used when the President seeks the Court's opinion.", m: 1, type: "Advisory", c: "juris", hint: "Art 143.", points: [{ p: "Advisory (Art 143)", m: 1, k: ["advisory", "143"] }], structure: ["One line."], model: "<p><b>Advisory jurisdiction</b>, Art 143.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "The pay cut",
      text: "<p>A minister suggests cutting a judge's salary because she ruled against the government.</p>",
      qs: [
        { q: "Can this be done? Explain one safeguard.", m: 2, type: "Independence", c: "indep", hint: "Charged expenditure.", points: [{ p: "No — salaries are charged on the Consolidated Fund of India", m: 1, k: ["consolidated fund", "charged", "no"] }, { p: "Not voted by Parliament; protects independence", m: 1, k: ["not voted", "independence"] }], structure: ["Answer, reason."], model: "<p><b>No.</b> Judges' salaries are <b>charged on the Consolidated Fund of India</b>; Parliament does not vote on them, so they cannot be cut to punish a judge. This protects <b>judicial independence</b>.</p>" },
        { q: "Who appoints judges, and on whose recommendation?", m: 1, type: "Appointment", c: "appt", hint: "Collegium.", points: [{ p: "President, on the collegium's recommendation", m: 1, k: ["president", "collegium"] }], structure: ["One line."], model: "<p>The <b>President</b>, on the recommendation of the <b>collegium</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "The removal motion",
      text: "<p>Sixty Lok Sabha members sign a motion to remove a Supreme Court judge for alleged misbehaviour.</p>",
      qs: [
        { q: "Is the motion valid? Explain the procedure that must follow.", m: 3, type: "Removal", c: "removal", hint: "100/50, committee, special majority.", points: [{ p: "Not valid — needs 100 Lok Sabha (or 50 Rajya Sabha) members", m: 1, k: ["100", "not valid", "insufficient"] }, { p: "Speaker admits; 3-member inquiry committee (Judges (Inquiry) Act, 1968)", m: 1, k: ["committee", "1968", "three", "3"] }, { p: "Special majority in both Houses; President orders removal (Art 124(4))", m: 1, k: ["special majority", "two-thirds", "president", "124"] }], structure: ["Validity, inquiry, vote."], model: "<p>The motion is <b>not valid</b> — it needs at least <b>100 Lok Sabha</b> (or 50 Rajya Sabha) members. A valid motion is admitted by the Speaker, who forms a <b>3-member inquiry committee</b> (Judges (Inquiry) Act, 1968). If misbehaviour is proved, each House must pass it by a <b>special majority</b> (majority of total membership and two-thirds present and voting), and the <b>President</b> orders removal (Art 124(4)).</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "The online-criticism law",
      text: "<p>A (fictional) law bans students from criticising any government policy online. A student challenges it in court.</p>",
      qs: [
        { q: "Which power of courts will be used? Explain its sources.", m: 3, type: "Judicial review", c: "review", hint: "Art 13, 32, 226.", points: [{ p: "Judicial review — power to strike down unconstitutional laws", m: 1, k: ["judicial review", "strike down"] }, { p: "Art 13: laws inconsistent with fundamental rights are void (here Art 19 speech)", m: 1, k: ["13", "void", "19"] }, { p: "Approach SC under Art 32 or HC under Art 226", m: 1, k: ["32", "226"] }], structure: ["Power, Art 13, forum."], model: "<p>The court will use <b>judicial review</b> — its power to examine a law and <b>strike it down</b> if unconstitutional. Under <b>Art 13</b>, a law inconsistent with fundamental rights (here, freedom of speech under Art 19) is <b>void</b>. The student can approach the Supreme Court under <b>Art 32</b> or a High Court under <b>Art 226</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "The appointment amendment",
      text: "<p>Suppose Parliament passes an amendment letting the government alone pick all Supreme Court judges.</p>",
      qs: [
        { q: "Would it survive judicial review? Support with the doctrine and a decided case.", m: 3, type: "Basic structure", c: "review", hint: "Independence + NJAC.", points: [{ p: "Amendments cannot destroy the basic structure — Kesavananda Bharati (1973)", m: 1, k: ["kesavananda", "basic structure"] }, { p: "Independence of the judiciary is part of the basic structure", m: 1, k: ["independence"] }, { p: "NJAC (99th Amendment) struck down in 2015 on this ground — likely struck down", m: 1, k: ["njac", "2015", "struck down"] }], structure: ["Doctrine, feature, precedent."], model: "<p>Probably <b>not</b>. Under <b>Kesavananda Bharati</b> (1973), Parliament can amend the Constitution but <b>not its basic structure</b>. <b>Independence of the judiciary</b> is a basic feature. In <b>2015</b> the Court struck down the <b>NJAC (99th Amendment, 2014)</b> for violating judicial independence, so such an amendment would likely be struck down too.</p>" }
      ]
    },
    {
      id: "c6", lvl: 3, title: "Quote the lines",
      text: "<p>A teacher says: <i>\"Parliament may change any part of the Constitution, but it cannot pull out the foundation on which the whole document stands\"</i>. A clerk says: <i>\"the government's chief lawyer may speak in either House of Parliament, but he may never cast a vote there\"</i>.</p>",
      qs: [
        { q: "Identify the concept in each quote. Quote the lines and explain each.", m: 4, type: "Identify + quote + explain", c: "review", ans: "Basic structure doctrine (Kesavananda Bharati, 1973); Attorney General (Art 76, Art 88)", keys: ["basic structure", "kesavananda"], alt: "attorney general",
          hint: "Foundation · chief lawyer.",
          points: [{ p: "<b>Basic structure doctrine</b> identified, with the quote about the foundation", m: 1, k: ["basic structure"] }, { p: "Explanation: Kesavananda Bharati (13 judges, 1973, 7:6) — amend any part, not basic features", m: 1, k: ["kesavananda", "1973", "13"] }, { p: "<b>Attorney General</b> identified, with the quote about speaking in Parliament", m: 1, k: ["attorney general"] }, { p: "Explanation: Art 76; appointed by President; speaks but cannot vote (Art 88)", m: 1, k: ["76", "88", "president", "cannot vote"] }],
          structure: ["Quote 1: concept, quote, explanation.", "Quote 2: concept, quote, explanation."],
          model: "<p>(i) <b>Basic structure doctrine</b>: <i>\"Parliament may change any part of the Constitution, but it cannot pull out the foundation on which the whole document stands\"</i>. In <b>Kesavananda Bharati v. State of Kerala</b> (13 judges, 24 April 1973, 7:6), the Court held that Parliament can amend any part but <b>not the basic structure</b>.</p><p>(ii) <b>Attorney General</b>: <i>\"the government's chief lawyer may speak in either House of Parliament, but he may never cast a vote there\"</i>. The AG (<b>Art 76</b>) is India's highest law officer, appointed by the President; under <b>Art 88</b> he may speak in Parliament but <b>cannot vote</b>.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "struct", q: "Supreme Court judges retire at:", o: ["65", "62", "60", "70"], a: 0, hint: "HC is 62.", why: "<b>65</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "review", q: "The basic structure doctrine came from:", o: ["Kesavananda Bharati (1973)", "D.K. Basu (1996)", "Minerva Mills (1980)", "Golaknath (1967)"], a: 0, hint: "13 judges.", why: "<b>Kesavananda Bharati</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "officers", q: "The Attorney General is appointed under:", o: ["Art 76", "Art 124", "Art 165", "Art 323A"], a: 0, hint: "Seventies.", why: "<b>Art 76</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "appt", q: "The NJAC was struck down in:", o: ["2015", "2014", "1993", "1998"], a: 0, hint: "Fourth Judges case.", why: "<b>2015</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "juris", q: "Special leave to appeal is granted under:", o: ["Art 136", "Art 131", "Art 143", "Art 32"], a: 0, hint: "SLP.", why: "<b>Art 136</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "removal", q: "A judge can be removed on grounds of:", o: ["Proved misbehaviour or incapacity", "Unpopular judgments", "Age above 60", "Government's wish"], a: 0, hint: "Art 124(4).", why: "<b>Proved misbehaviour or incapacity</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "officers", q: "Tribunals under Arts 323A and 323B were added by the:", o: ["42nd Amendment, 1976", "44th Amendment, 1978", "99th Amendment, 2014", "24th Amendment, 1971"], a: 0, hint: "1976.", why: "<b>42nd Amendment</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "struct", q: "Article 141 says:", o: ["Law declared by the SC binds all courts", "SC is a court of record", "SC has advisory power", "HCs can issue writs"], a: 0, hint: "Binding.", why: "<b>Binding precedent</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "appt", q: "The NJAC was struck down by the Supreme Court.", r: "Independence of the judiciary is part of the basic structure.", a: 0, hint: "Reason for striking.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "indep", q: "Parliament cannot reduce a sitting judge's salary to punish him.", r: "Judges' salaries are charged on the Consolidated Fund of India.", a: 0, hint: "Charged.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "officers", q: "The Solicitor General is a constitutional post.", r: "The Attorney General is appointed under Article 76.", a: 3, hint: "SG is statutory.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "review", q: "Kesavananda Bharati was decided by a 13-judge bench.", a: true, hint: "Largest.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "removal", q: "Many Supreme Court judges have been removed by Parliament.", a: false, hint: "None.", why: "False: <b>none</b> has been removed this way." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "struct", q: "High Court writ power under Art 226 is wider than the SC's under Art 32.", a: true, hint: "Other legal rights.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "juris", q: "Match the jurisdiction with its article.", pairs: [["Original", "Art 131"], ["Writ", "Art 32"], ["Special leave", "Art 136"], ["Advisory", "Art 143"]], hint: "OWAA.", why: "SC jurisdiction." },
    { id: "q16", t: "match", d: "M", m: 4, c: "officers", q: "Match the post or body with its basis.", pairs: [["Attorney General", "Art 76"], ["Advocate General", "Art 165"], ["Administrative tribunals", "Art 323A"], ["High Courts", "Art 214"]], hint: "Articles.", why: "Constitutional bases." },
    { id: "q17", t: "match", d: "M", m: 4, c: "review", q: "Match the case with its principle.", pairs: [["Kesavananda Bharati (1973)", "Basic structure"], ["Minerva Mills (1980)", "Judicial review is a basic feature"], ["Second Judges case (1993)", "Collegium system"], ["L. Chandra Kumar (1997)", "Tribunal decisions subject to HC review"]], hint: "Landmarks.", why: "Key judgments." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "struct", q: "There are ______ High Courts in India.", acc: ["25", "twenty-five", "twenty five"], hint: "Quarter century.", why: "<b>25</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "removal", q: "A removal motion in the Rajya Sabha needs at least ______ signatures.", acc: ["50", "fifty"], hint: "Half of 100.", why: "<b>50</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "review", q: "Kesavananda Bharati was decided by a margin of 7:______.", acc: ["6", "six"], hint: "One less.", why: "<b>7:6</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "appt", q: "The NJAC was created by the ______ Amendment, 2014.", acc: ["99th", "99", "ninety-ninth"], hint: "Just under 100.", why: "<b>99th</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "appt", q: "Who heads the Supreme Court collegium?", acc: ["chief justice of india", "cji", "the chief justice"], hint: "CJI.", why: "The <b>Chief Justice of India</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "removal", q: "Which Act lays down the procedure for removing judges?", acc: ["judges (inquiry) act", "judges inquiry act", "judges (inquiry) act, 1968", "judges inquiry act 1968"], hint: "1968.", why: "<b>Judges (Inquiry) Act, 1968</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "juris", q: "Explain any three kinds of jurisdiction of the Supreme Court.", hint: "OWAA.", why: "", points: [{ p: "Original (Art 131) — Centre–State / inter-state disputes", m: 1, k: ["original", "131"] }, { p: "Writ (Art 32) — enforcement of fundamental rights", m: 1, k: ["writ", "32"] }, { p: "Appellate (Arts 132–134, 136) or Advisory (Art 143)", m: 1, k: ["appellate", "advisory", "136", "143"] }], model: "<p>(i) <b>Original</b> (Art 131): disputes between the Centre and States, or between States.</p><p>(ii) <b>Writ</b> (Art 32): issues writs to enforce fundamental rights.</p><p>(iii) <b>Appellate</b> (Arts 132–134, special leave under Art 136): hears appeals from High Courts. (Also <b>advisory</b>, Art 143.)</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "appt", q: "What is the collegium system? How did it arise?", hint: "CJI + 4; 1993, 1998; NJAC.", why: "", points: [{ p: "CJI + 4 senior-most judges recommend appointments; President appoints", m: 1, k: ["cji", "four", "4", "president"] }, { p: "Arose from Second Judges case (1993) and Third Judges case (1998)", m: 1, k: ["1993", "1998"] }, { p: "NJAC (99th Amendment, 2014) struck down in 2015 — collegium continues", m: 1, k: ["njac", "2015"] }], model: "<p>(i) Under the <b>collegium</b>, the <b>CJI and the 4 senior-most judges</b> recommend appointments to the Supreme Court; the <b>President</b> appoints.</p><p>(ii) It arose from the <b>Second Judges case (1993)</b> and <b>Third Judges case (1998)</b>.</p><p>(iii) The <b>NJAC</b> (99th Amendment, 2014) tried to replace it but was <b>struck down in 2015</b>, so the collegium continues.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "removal", q: "Describe the procedure for removal of a Supreme Court judge.", hint: "Motion → committee → vote → President.", why: "", points: [{ p: "Motion signed by 100 LS or 50 RS members", m: 1, k: ["100", "50"] }, { p: "Admitted; 3-member inquiry committee (1968 Act)", m: 1, k: ["committee", "1968"] }, { p: "Special majority in each House", m: 1, k: ["special majority", "two-thirds"] }, { p: "President orders removal (Art 124(4)); grounds: proved misbehaviour or incapacity", m: 1, k: ["president", "124", "misbehaviour"] }], model: "<p>(i) A motion is signed by <b>100 Lok Sabha</b> or <b>50 Rajya Sabha</b> members.</p><p>(ii) The Speaker/Chairman admits it and forms a <b>3-member inquiry committee</b> under the Judges (Inquiry) Act, 1968.</p><p>(iii) If <b>misbehaviour or incapacity is proved</b>, each House passes the motion by a <b>special majority</b> — a majority of total membership and two-thirds of those present and voting.</p><p>(iv) The <b>President</b> then orders removal (Art 124(4)).</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "officers", q: "Distinguish between the Attorney General and the Advocate General (four points).", hint: "Level, article, appointment, rights.", why: "", points: [{ p: "AG: Union's highest law officer; Advocate General: State's", m: 1, k: ["union", "state"] }, { p: "Art 76 vs Art 165", m: 1, k: ["76", "165"] }, { p: "Appointed by President vs Governor", m: 1, k: ["president", "governor"] }, { p: "AG speaks in Parliament (Art 88); member of BCI ex officio vs State legislature / State Bar Council", m: 1, k: ["parliament", "88", "legislature", "bar council"] }], model: "<p>(i) <b>Level</b>: the AG is India's highest law officer; the Advocate General is a State's.</p><p>(ii) <b>Article</b>: AG — <b>Art 76</b>; Advocate General — <b>Art 165</b>.</p><p>(iii) <b>Appointment</b>: AG by the <b>President</b>; Advocate General by the <b>Governor</b>.</p><p>(iv) <b>Rights</b>: the AG may speak in <b>Parliament</b> but not vote (Art 88); the Advocate General has similar rights in the <b>State legislature</b>.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "review", q: "What is judicial review? Explain the basic structure doctrine with a decided case.", hint: "Arts 13/32/226; Kesavananda; features.", why: "", points: [{ p: "Meaning: courts examine laws/actions and strike down unconstitutional ones", m: 1, k: ["strike down", "examine", "unconstitutional"] }, { p: "Sources: Art 13, Art 32, Art 226", m: 1, k: ["13", "32", "226"] }, { p: "Kesavananda Bharati: 13 judges, 1973, 7:6; 24th, 25th, 29th Amendments challenged", m: 1, k: ["kesavananda", "1973", "13"] }, { p: "Held: Parliament can amend but not destroy the basic structure", m: 1, k: ["basic structure", "cannot destroy", "not the basic"] }, { p: "Basic features: supremacy, democracy, secularism, federalism, separation of powers, independence", m: 1, k: ["secularism", "federalism", "democracy", "separation"] }, { p: "Judicial review itself basic — Minerva Mills 1980, L. Chandra Kumar 1997; NJAC 2015 example", m: 1, k: ["minerva", "chandra kumar", "njac"] }], model: "<p><b>Judicial review</b> is the power of courts to examine whether a law or executive action is constitutional and to <b>strike it down</b> if not. Its sources are <b>Art 13</b> (inconsistent laws void), <b>Art 32</b> and <b>Art 226</b> (writs).</p><p>In <b>Kesavananda Bharati v. State of Kerala</b> (13 judges, 24 April 1973, 7:6), a math head challenged Kerala land-reform laws and the 24th, 25th and 29th Amendments. The Court held that Parliament can amend any part of the Constitution but <b>cannot destroy its basic structure</b>.</p><p>Basic features include <b>supremacy of the Constitution, democracy, secularism, federalism, separation of powers, judicial review and independence of the judiciary</b>. Judicial review is itself a basic feature (Minerva Mills, 1980; L. Chandra Kumar, 1997), and the NJAC was struck down in 2015 on this reasoning.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "juris", q: "The President asks the Supreme Court for its opinion on a legal question. The Court acts under:", o: ["Art 143 — advisory", "Art 131 — original", "Art 136 — special leave", "Art 32 — writ"], a: 0, hint: "Opinion.", why: "<b>Advisory</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "removal", q: "Lok Sabha has 543 members; 500 are present and voting. For a removal motion, at least how many must vote in favour?", o: ["334", "272", "251", "362"], a: 0, hint: "Majority of total (272) AND two-thirds of 500 (334).", why: "Two-thirds of 500 = 333.3 → <b>334</b>, which also exceeds the 272 majority of total membership." },
    { id: "q31", t: "case", d: "E", m: 1, c: "review", passage: "The head of a math in Kerala challenged land-reform laws limiting its property. The case became a challenge to the 24th, 25th and 29th Amendments, and 13 judges heard it for over five months.", q: "Which case is this?", o: ["Kesavananda Bharati v. State of Kerala", "Minerva Mills v. UOI", "L. Chandra Kumar v. UOI", "D.K. Basu v. State of WB"], a: 0, hint: "1973.", why: "<b>Kesavananda Bharati</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "review", passage: "Same case.", q: "What did the Court hold?", o: ["Parliament cannot destroy the basic structure", "Parliament cannot amend fundamental rights at all", "Courts cannot review amendments", "Land reform is unconstitutional"], a: 0, hint: "Foundation.", why: "<b>Basic structure</b> is beyond amendment." },
    { id: "q33", t: "case", d: "C", m: 1, c: "review", passage: "Same case.", q: "What was the margin of the decision?", o: ["7:6", "13:0", "9:4", "5:4"], a: 0, hint: "Narrowest.", why: "<b>7:6</b>." },
    { id: "q34", t: "st2", d: "E", m: 1, c: "struct", q: "Read the statements about the courts.", s1: "India has an integrated judiciary.", s2: "The Supreme Court is a court of record.", a: 0, hint: "Art 129.", why: "Both are true." },
    { id: "q35", t: "st2", d: "M", m: 1, c: "appt", q: "Read the statements about appointments.", s1: "The NJAC is the present system of appointing judges.", s2: "Judges are appointed by the Prime Minister.", a: 1, hint: "Collegium; President.", why: "Both are false: the <b>collegium</b> system continues and the <b>President</b> appoints." },
    { id: "q36", t: "st2", d: "C", m: 1, c: "officers", q: "Read the statements about tribunals.", s1: "Tribunal decisions cannot be reviewed by any court.", s2: "Arts 323A and 323B were added in 1976.", a: 3, hint: "L. Chandra Kumar.", why: "Statement I is false (HC review). Statement II is true." },
    { id: "q37", t: "seq", d: "M", m: 1, c: "removal", q: "Arrange the removal procedure.", items: ["Motion signed by MPs", "Inquiry committee formed", "Misbehaviour proved", "Special majority in both Houses", "President orders removal"], hint: "Sign → inquire → vote → order.", why: "As under the 1968 Act and Art 124(4)." },
    { id: "q38", t: "seq", d: "C", m: 1, c: "review", q: "Arrange these in chronological order.", items: ["Kesavananda Bharati", "Minerva Mills", "Second Judges case", "L. Chandra Kumar", "NJAC struck down"], hint: "1973 → 2015.", why: "1973, 1980, 1993, 1997, 2015." },
    { id: "q39", t: "pic", d: "E", m: 1, c: "struct", svg: `<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A four-level pyramid. Top level labelled P, second level Q, third level R, bottom level S. Arrows point upward along the side labelled Appeals."><rect width="560" height="240" fill="#f6f8ff"/><path d="M280 20 L330 70 L230 70 Z" fill="#7B4DFF" stroke="#333" stroke-width="2"/><path d="M230 70 L330 70 L380 120 L180 120 Z" fill="#2F6BFF" stroke="#333" stroke-width="2"/><path d="M180 120 L380 120 L430 170 L130 170 Z" fill="#12B5A6" stroke="#333" stroke-width="2"/><path d="M130 170 L430 170 L480 220 L80 220 Z" fill="#FF8A1F" stroke="#333" stroke-width="2"/><g font-family="Arial" font-size="16" font-weight="800" text-anchor="middle" fill="#fff"><text x="280" y="58">P</text><text x="280" y="102">Q</text><text x="280" y="152">R</text><text x="280" y="202">S</text></g><path d="M500 210 L500 40" stroke="#333" stroke-width="3"/><path d="M492 52 L500 38 L508 52" fill="none" stroke="#333" stroke-width="3"/><text x="525" y="130" font-family="Arial" font-size="13" font-weight="700" transform="rotate(-90 525 130)" text-anchor="middle">Appeals</text></svg>`, cap: "The pyramid of Indian courts", q: "What are P and Q?", o: ["P Supreme Court, Q High Courts", "P High Courts, Q Supreme Court", "P District courts, Q Magistrates", "P Tribunals, Q Lok Adalats"], a: 0, hint: "Top of the ladder.", why: "<b>Supreme Court</b> (Art 124) at the top, then <b>High Courts</b> (Art 214)." },
    { id: "q40", t: "pic", d: "M", m: 1, c: "review", svg: `<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A house. Workers repaint the upper rooms freely, labelled Amend. The foundation slab at the bottom is labelled with words like democracy, secularism, federalism, and carries a sign: Do not remove."><rect width="560" height="240" fill="#f6f8ff"/><rect x="150" y="60" width="260" height="120" fill="#ffe3b3" stroke="#333" stroke-width="2"/><path d="M140 62 L280 15 L420 62 Z" fill="#e57373" stroke="#333" stroke-width="2"/><g fill="#9fd0ff" stroke="#333"><rect x="175" y="80" width="50" height="40"/><rect x="255" y="80" width="50" height="40"/><rect x="335" y="80" width="50" height="40"/></g><text x="280" y="150" font-family="Arial" font-size="14" font-weight="800" text-anchor="middle">Amend 🖌️</text><rect x="110" y="180" width="340" height="40" fill="#8d6e63" stroke="#333" stroke-width="2"/><text x="280" y="198" font-family="Arial" font-size="11" font-weight="700" text-anchor="middle" fill="#fff">democracy · secularism · federalism · judicial review</text><text x="280" y="214" font-family="Arial" font-size="11" font-weight="800" text-anchor="middle" fill="#ffeb3b">DO NOT REMOVE</text></svg>`, cap: "Renovating the Constitution", q: "Which doctrine does the foundation slab show?", o: ["Basic structure doctrine", "Collegium system", "Cab-rank rule", "Doctrine of frustration"], a: 0, hint: "Kesavananda.", why: "The <b>basic structure</b> cannot be amended away." },
    { id: "q41", t: "mcq", d: "M", m: 1, c: "indep", q: "Which of these protect the independence of the judiciary?", list: ["Salaries charged on the Consolidated Fund", "Removal only by special majority of Parliament", "Appointment by any minister", "No discussion of a judge's conduct in Parliament except on a removal motion"], o: ["(i), (ii) and (iv)", "(i) and (iii)", "(iii) only", "All of these"], a: 0, hint: "Ministers don't pick.", why: "Appointment by a minister would <b>weaken</b> independence." },
    { id: "q42", t: "mcq", d: "C", m: 1, c: "juris", q: "Which of the following is <b>NOT</b> a jurisdiction of the Supreme Court?", o: ["Legislative jurisdiction", "Original jurisdiction", "Advisory jurisdiction", "Appellate jurisdiction"], a: 0, hint: "OWAA.", why: "Making laws is for <b>Parliament</b>." },
    { id: "q43", t: "sa4", d: "M", m: 4, any: 4, c: "indep", q: "Explain any four ways the Constitution secures the independence of the judiciary.", hint: "Appoint, remove, pay, protect.", why: "", points: [{ p: "Appointment on collegium recommendation, not by government alone", m: 1, k: ["collegium", "appoint"] }, { p: "Removal only by special majority of both Houses (Art 124(4))", m: 1, k: ["removal", "special majority"] }, { p: "Salaries charged on the Consolidated Fund of India", m: 1, k: ["consolidated fund", "salar"] }, { p: "No discussion of conduct in Parliament", m: 1, k: ["discussion", "conduct", "criticism"] }, { p: "Fixed retirement age / security of tenure", m: 1, k: ["tenure", "65", "retire"] }, { p: "Court of record — power to punish contempt (Art 129)", m: 1, k: ["contempt", "court of record", "129"] }], model: "<p>(i) <b>Appointment</b>: judges are appointed by the President on the <b>collegium's</b> recommendation, not by the government alone.</p><p>(ii) <b>Removal</b>: only for proved misbehaviour or incapacity, by a <b>special majority</b> of both Houses (Art 124(4)).</p><p>(iii) <b>Salaries</b>: <b>charged on the Consolidated Fund of India</b>, so they cannot be voted down.</p><p>(iv) <b>Protection</b>: a judge's conduct cannot be discussed in Parliament except on a removal motion. (Also: security of tenure till 65; power to punish contempt as a court of record.)</p>" }
  ],
  find: {
    mcq: [
      { s: "One hierarchy for Union and State laws.", o: ["Integrated judiciary", "Federal judiciary", "Tribunal", "Lok Adalat"], a: 0, c: "struct", d: "E", why: "<b>Integrated</b>." },
      { s: "SC ruling must be followed by a district court.", o: ["Article 141", "Article 76", "Article 13", "Article 323A"], a: 0, c: "struct", d: "M", why: "<b>Art 141</b>." },
      { s: "Two States in a boundary dispute.", o: ["Original jurisdiction", "Writ", "Advisory", "Appellate"], a: 0, c: "juris", d: "E", why: "<b>Art 131</b>." },
      { s: "Appeal by permission from any court.", o: ["Special leave (Art 136)", "Art 143", "Art 131", "Art 76"], a: 0, c: "juris", d: "C", why: "<b>SLP</b>." },
      { s: "Pay not voted by Parliament.", o: ["Charged on the Consolidated Fund", "Lok Adalat", "Collegium", "Tribunal"], a: 0, c: "indep", d: "M", why: "<b>Charged</b>." },
      { s: "CJI and four senior judges recommend.", o: ["Collegium", "NJAC", "Lokpal", "Bar Council"], a: 0, c: "appt", d: "E", why: "<b>Collegium</b>." },
      { s: "99th Amendment body struck down.", o: ["NJAC", "NHRC", "NCLT", "CAT"], a: 0, c: "appt", d: "M", why: "<b>NJAC</b>." },
      { s: "Proved misbehaviour, special majority.", o: ["Removal of a judge", "Appointment", "Advisory opinion", "SLP"], a: 0, c: "removal", d: "E", why: "<b>Art 124(4)</b>." },
      { s: "Three-member inquiry committee.", o: ["Judges (Inquiry) Act, 1968", "Advocates Act", "PHRA", "BNSS"], a: 0, c: "removal", d: "C", why: "<b>1968 Act</b>." },
      { s: "Court strikes down a law violating free speech.", o: ["Judicial review", "Advisory jurisdiction", "Collegium", "Tribunal"], a: 0, c: "review", d: "E", why: "<b>Judicial review</b>." },
      { s: "Amend the rooms, not the foundation.", o: ["Basic structure", "Separation of powers only", "Fair dealing", "Cab-rank rule"], a: 0, c: "review", d: "M", why: "<b>Kesavananda</b>." },
      { s: "Laws inconsistent with fundamental rights are void.", o: ["Article 13", "Article 141", "Article 76", "Article 214"], a: 0, c: "review", d: "M", why: "<b>Art 13</b>." },
      { s: "Speaks in Parliament but cannot vote.", o: ["Attorney General", "Chief Justice", "Speaker", "Advocate"], a: 0, c: "officers", d: "E", why: "<b>AG</b>." },
      { s: "State's highest law officer.", o: ["Advocate General", "Attorney General", "Solicitor General", "Public Prosecutor"], a: 0, c: "officers", d: "M", why: "<b>Art 165</b>." },
      { s: "Specialised body for service disputes of officials.", o: ["Administrative tribunal (323A)", "Lok Adalat", "Collegium", "Bar Council"], a: 0, c: "officers", d: "M", why: "<b>CAT</b>." },
      { s: "Conducts criminal cases for the State.", o: ["Public Prosecutor", "Advocate General", "Collegium", "Ombudsman"], a: 0, c: "officers", d: "C", why: "<b>Public Prosecutor</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Article 141.", "Structure of courts", "struct"], ["OWAA.", "Supreme Court jurisdiction", "juris"], ["Consolidated Fund.", "Independence of the judiciary", "indep"], ["CJI plus four.", "Appointment of judges", "appt"], ["Special majority.", "Removal of judges", "removal"], ["Kesavananda.", "Judicial review and basic structure", "review"]] }
    ],
    wrong: [
      { stmts: ["SC judges retire at 65.", "HC judges retire at 62.", "There are 34 SC judges in all.", "HC judges retire at 65."], a: 3, c: "struct", why: "HC judges retire at <b>62</b>." },
      { stmts: ["Collegium arose in 1993.", "NJAC was struck down in 2015.", "The Prime Minister appoints judges.", "CJI heads the collegium."], a: 2, c: "appt", why: "The <b>President</b> appoints." },
      { stmts: ["AG — Art 76.", "Advocate General — Art 165.", "Solicitor General — Art 76A.", "Tribunals — Arts 323A/B."], a: 2, c: "officers", why: "The SG is <b>not a constitutional post</b>." }
    ],
    para: [
      { target: "Judicial review and basic structure", c: "review", sents: ["The courtroom was packed.", "The judges held that even a constitutional amendment cannot take away the independence of courts.", "Reporters waited outside.", "It was winter."], a: 1, why: "<b>Basic structure</b>." },
      { target: "Removal of judges", c: "removal", sents: ["Parliament had a long session.", "After a three-member committee found the charge unproved, the motion against the judge was dropped.", "The canteen was busy.", "MPs wore coats."], a: 1, why: "<b>Removal procedure</b>." },
      { target: "Supreme Court jurisdiction", c: "juris", sents: ["Delhi was foggy.", "The President sent a question of law to the Supreme Court and asked for its opinion.", "Cars honked.", "Tea was hot."], a: 1, why: "<b>Advisory (Art 143)</b>." }
    ],
    explain: [
      { s: "The NJAC did not survive.", o: ["It violated judicial independence, a basic feature", "It was too expensive", "It had no members", "It was never passed"], a: 0, c: "appt", why: "<b>Basic structure</b>." },
      { s: "A High Court followed a Supreme Court ruling.", o: ["Art 141 makes SC law binding", "Courts copy each other", "The HC was a tribunal", "The SC is advisory"], a: 0, c: "struct", why: "<b>Art 141</b>." },
      { s: "A judge's pay could not be cut for an unpopular verdict.", o: ["Salaries are charged on the Consolidated Fund", "Judges are rich", "Pay is fixed by the CJI", "Courts are private"], a: 0, c: "indep", why: "<b>Charged expenditure</b>." },
      { s: "A tribunal's order was reviewed by a High Court.", o: ["L. Chandra Kumar (1997)", "Tribunals are courts of record", "Art 143", "Kesavananda"], a: 0, c: "officers", why: "<b>HC review</b>." }
    ]
  },
  anims: [
    { id: "a1", t: "One ladder of courts", icon: "🏛️", scenes: [
      { k: "title", h: "The Judiciary", sub: "Guardian of the Constitution", say: "India has one integrated judiciary with the Supreme Court at the top." },
      { k: "pyramid", h: "Hierarchy", items: [{ t: "Supreme Court", s: "Art 124 · retire 65" }, { t: "High Courts (25)", s: "Art 214 · retire 62" }, { t: "District & Sessions", s: "civil · criminal" }, { t: "Subordinate courts", s: "Civil Judge · Magistrate" }], say: "Cases climb from subordinate courts to the Supreme Court, whose law binds all." } ] },
    { id: "a2", t: "Four doors", icon: "🚪", scenes: [
      { k: "hub", h: "OWAA", center: "Supreme Court", items: [{ t: "Original · Art 131" }, { t: "Writ · Art 32" }, { t: "Appellate · Art 136" }, { t: "Advisory · Art 143" }], say: "The Supreme Court has original, writ, appellate and advisory jurisdiction." } ] },
    { id: "a3", t: "Judges in and out", icon: "👩‍⚖️", scenes: [
      { k: "compare", h: "Appointment vs removal", left: { h: "Appointment", items: ["Collegium recommends", "President appoints", "NJAC struck down 2015"] }, right: { h: "Removal", items: ["100 LS / 50 RS sign", "3-member inquiry", "Special majority", "President orders"] }, say: "Judges are appointed on the collegium's advice and removed only by a special majority of Parliament." } ] },
    { id: "a4", t: "Basic structure", icon: "🧱", scenes: [
      { k: "flow", h: "Judicial review", items: [{ t: "Law or amendment" }, { t: "Challenge", s: "Art 32 / 226" }, { t: "Test", s: "Art 13 · basic structure" }, { t: "Valid or struck down" }], say: "Courts test laws and amendments against the Constitution and its basic structure." },
      { k: "quote", h: "Amend any part —<br>but not the basic structure.", icon: "🏛️", say: "Kesavananda Bharati, thirteen judges, 1973, decided seven to six." } ] },
    { id: "a5", t: "Law officers", icon: "🧑‍💼", scenes: [
      { k: "bullets", h: "Who's who", items: [{ i: "🇮🇳", t: "Attorney General", s: "Art 76 · speaks, no vote" }, { i: "📋", t: "Solicitor General", s: "assists AG · not constitutional" }, { i: "🏛️", t: "Advocate General", s: "Art 165 · State" }, { i: "🏢", t: "Tribunals", s: "Arts 323A, 323B" }], say: "The Attorney General is the Union's top lawyer; tribunals decide specialised disputes." } ] }
  ]
});
