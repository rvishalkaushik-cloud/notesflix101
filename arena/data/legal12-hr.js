/* Revision Arena · Class XII Legal Studies · Unit 5 · Human Rights and Quasi-Judicial Bodies. Facts follow the site's own notes; real case only as cited there. People in cases are invented. */
NFArena.register({
  id: "legal12-hr", cls: "XII", subject: "Legal Studies", unit: "Unit 5 · Human Rights", num: "5",
  title: "Human Rights in India",
  tagline: "Meaning and features of human rights and the UDHR, protection in the Constitution and courts (Art 21, Art 32, D.K. Basu), the NHRC and State commissions, and the national commissions for women, children, minorities, SCs, STs and backward classes.",
  notesLink: "../#legal12-hr",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Legal Studies hard: about 4 pages. UDHR, fundamental rights and duties, NHRC and protection of vulnerable groups as clue tables, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.", url:"print/legal12-hr-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: Protection of Human Rights Act 1993, NHRC composition and functions, Art 51A duties, landmark cases, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/legal12-hr-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    meaning: { n: "Meaning and features of human rights", s: "meaning" },
    udhr: { n: "UDHR and international covenants", s: "meaning" },
    const: { n: "Constitutional protection", s: "const" },
    dkbasu: { n: "D.K. Basu and custodial rights", s: "const" },
    nhrc: { n: "NHRC and State commissions", s: "nhrc" },
    stat: { n: "Statutory commissions", s: "comm" },
    consti: { n: "Constitutional commissions", s: "comm" }
  },
  overview: {
    text: "<b>Human rights</b> are rights every person has simply because they are human — <b>universal, inalienable, indivisible and interdependent</b>. The <b>UDHR</b> was adopted by the UN General Assembly on <b>10 December 1948</b> (Human Rights Day). India protects them through the <b>Constitution</b> (Part III, enforced by Arts 32 and 226), active <b>courts</b>, the <b>Protection of Human Rights Act, 1993</b> (which set up the <b>NHRC</b>), and special <b>commissions</b> for particular groups.",
    points: [
      "PHRA s.2(1)(d): human rights = rights relating to life, liberty, equality and dignity.",
      "Art 32 — Dr Ambedkar's “heart and soul” of the Constitution; Art 21 widened to dignity, privacy, health, environment.",
      "D.K. Basu v. State of West Bengal (SC, 1996): guidelines against custodial violence.",
      "NHRC: chair = former CJI or SC judge; civil-court powers; 1-year limit; recommends, does not punish."
    ],
    map: {
      center: "Human rights",
      branches: [
        { t: "Meaning", c: ["Universal", "Inalienable", "UDHR 1948"] },
        { t: "Constitution", c: ["Part III", "Art 21", "Art 32 / 226"] },
        { t: "NHRC", c: ["PHRA 1993", "SHRCs", "HR Courts"] },
        { t: "Commissions", c: ["NCW", "NCPCR", "NCM", "NCSC", "NCST", "NCBC"] }
      ]
    }
  },
  sections: [
    {
      id: "meaning", title: "Meaning and the UDHR", sub: "Rights you are born with", icon: "🕊️", color: "#2F6BFF",
      quick: [
        "<b>Human rights</b> are basic rights and freedoms belonging to every person from birth — regardless of nationality, religion, caste, sex or language. A foreign tourist in India also has the right to life.",
        "Features: <b>universal</b> (for all), <b>inalienable</b> (cannot be taken or sold), <b>indivisible</b> (all equal) and <b>interdependent</b> (linked — losing one harms others).",
        "In India, <b>s.2(1)(d) of the Protection of Human Rights Act, 1993</b> defines human rights as rights relating to <b>life, liberty, equality and dignity</b> guaranteed by the Constitution or international covenants and enforceable by Indian courts.",
        "The <b>UDHR</b> (10 December 1948) has <b>30 articles</b>. With the two International Covenants of <b>1966</b> — <b>ICCPR</b> (civil and political) and <b>ICESCR</b> (economic, social and cultural) — it forms the <b>International Bill of Rights</b>. India became a party to both covenants in <b>1979</b>.",
        "Families of rights: <b>civil and political</b> (first generation — life, vote, speech) and <b>economic, social and cultural</b> (second generation — work, food, health, education, language and culture)."
      ],
      cards: [
        { t: "Features hook", tag: "hook", b: "<p><b>“Human rights are like oxygen”</b> — everyone needs them (universal), no one can sell theirs (inalienable), losing one harms the rest (interdependent).</p>" }
      ],
      exam: ["What are human rights? State their features.", "What is the International Bill of Rights?"]
    },
    {
      id: "const", title: "Constitution and courts", sub: "Part III, Art 21, Art 32", icon: "📜", color: "#7B4DFF",
      quick: [
        "Most human rights are <b>Fundamental Rights in Part III</b>, enforceable through <b>writs</b> in the Supreme Court (<b>Art 32</b>) and High Courts (<b>Art 226</b>). Art 32 covers fundamental rights only; Art 226 covers fundamental and other legal rights.",
        "Key articles: <b>Art 14</b> equality, <b>Art 19</b> freedoms, <b>Art 21</b> life and personal liberty, <b>Art 22</b> rights on arrest, <b>Art 32</b> constitutional remedies — itself a fundamental right, which Dr Ambedkar called the “<b>heart and soul</b>” of the Constitution.",
        "Courts have widened <b>Art 21</b> to include dignity, livelihood, <b>privacy</b> (K.S. Puttaswamy, 2017), speedy trial, health, education and a clean environment.",
        "<b>Art 22</b>: an arrested person must be told the <b>grounds of arrest</b>, may consult a <b>lawyer of choice</b>, and must be produced before a <b>magistrate within 24 hours</b>.",
        "<b>D.K. Basu v. State of West Bengal</b> (Supreme Court, 18 December 1996): D.K. Basu, executive chairman of Legal Aid Services, West Bengal, wrote to the Chief Justice about deaths in police custody; the letter was treated as a <b>PIL</b>. The Court laid down <b>guidelines against custodial violence</b> — police to carry clear identification, prepare an <b>arrest memo</b> attested by a witness and signed by the arrestee, <b>inform a relative or friend</b>, allow a <b>medical examination</b>, and let the arrestee meet a lawyer."
      ],
      cards: [
        { t: "Art 32 hook", tag: "hook", b: "<p><b>“Art 32 is the emergency button”</b> — press it when a fundamental right is violated, and the Supreme Court responds.</p>" }
      ],
      exam: ["How does the Constitution protect human rights?", "State the safeguards laid down in D.K. Basu."]
    },
    {
      id: "nhrc", title: "NHRC and SHRCs", sub: "Protection of Human Rights Act, 1993", icon: "🏛️", color: "#12B5A6",
      quick: [
        "The <b>National Human Rights Commission</b> was set up in <b>1993</b> under the <b>Protection of Human Rights Act, 1993</b>. It is a <b>statutory, quasi-judicial</b> body in New Delhi that <b>inquires</b> into violations and <b>recommends</b> action. The Act also set up <b>State Human Rights Commissions</b> and <b>Human Rights Courts</b> in districts.",
        "<b>Chairperson</b>: a person who has been <b>Chief Justice of India or a Judge of the Supreme Court</b> (after the <b>2019 amendment</b>). Members are appointed by the <b>President</b> on the recommendation of a <b>committee headed by the Prime Minister</b>.",
        "Powers: while inquiring it has the <b>powers of a civil court</b> — summon witnesses, call for documents; it can <b>visit jails</b> and spread human-rights awareness.",
        "Limits: it <b>cannot inquire into a matter more than one year old</b>; its recommendations are <b>not binding</b>, though the government must report the action taken. It <b>cannot punish</b> anyone.",
        "A <b>quasi-judicial body</b> has some court-like powers (summon, inquire) but is not a court."
      ],
      cards: [
        { t: "NHRC hook", tag: "hook", b: "<p><b>“A watchdog with a loud bark and a strong report — but the government holds the leash.”</b></p>" }
      ],
      exam: ["Explain the composition, powers and limitations of the NHRC.", "Why is the NHRC called a quasi-judicial body?"]
    },
    {
      id: "comm", title: "Other national commissions", sub: "WC-MAST-B", icon: "🏢", color: "#FF8A1F",
      quick: [
        "<b>Statutory</b> commissions (created by an Act): <b>NCW</b> — women (National Commission for Women Act, <b>1990</b>); <b>NCM</b> — minorities (NCM Act, <b>1992</b>); <b>NCPCR</b> — children (Commissions for Protection of Child Rights Act, <b>2005</b>).",
        "<b>Constitutional</b> commissions (created by the Constitution): <b>NCSC</b> — Scheduled Castes (<b>Art 338</b>); <b>NCST</b> — Scheduled Tribes (<b>Art 338A</b>, 89th Amendment, <b>2003</b>); <b>NCBC</b> — backward classes (<b>Art 338B</b>, 102nd Amendment, <b>2018</b>).",
        "All of them can <b>investigate complaints</b> and have the <b>powers of a civil court</b> while inquiring.",
        "The <b>NCPCR</b> monitors the <b>Right to Education Act, 2009</b> and the <b>POCSO Act, 2012</b> — so a school refusing admission under the RTE quota is a matter for the NCPCR.",
        "Think of the NHRC as the general physician; the other commissions are specialists for particular groups."
      ],
      cards: [
        { t: "Commissions hook", tag: "hook", b: "<p><b>“WC-MAST-B”</b> — Women, Children, Minorities (statutory) · And SC, ST, Backward (constitutional).</p>" }
      ],
      exam: ["Distinguish between statutory and constitutional commissions with examples.", "State the functions of the NCPCR."]
    },
    {
      id: "review", title: "Courts vs commissions", sub: "Who decides, who recommends", icon: "⚖️", color: "#E0457B",
      quick: [
        "A <b>court</b> decides and enforces; the <b>NHRC</b> and other commissions <b>inquire and recommend</b>. That is why the NHRC cannot send anyone to jail.",
        "Protection works in layers: <b>Constitution</b> (rights) + <b>courts</b> (writs under Arts 32 and 226) + <b>commissions</b> (inquiry, recommendation, awareness).",
        "<b>Custodial violence</b> is violence against a person in police or jail custody; it violates <b>Arts 21 and 22</b>. A victim's family can approach the courts by writ (e.g. <b>habeas corpus</b>) and complain to the NHRC within one year.",
        "Practical pathway for a complaint to the NHRC: state the facts and date (within one year), the rights violated (Arts 21, 22), and ask the Commission to <b>inquire, call for a report</b> and <b>recommend compensation and action</b>."
      ],
      cards: [
        { t: "Layers hook", tag: "hook", b: "<p><b>Rights → Courts → Commissions.</b> Courts decide; commissions recommend.</p>" }
      ],
      exam: ["Distinguish between the NHRC and a court.", "How can a victim of custodial violence seek a remedy?"]
    }
  ],
  flashcards: [
    { k: "Meaning", c: "meaning", q: "Four features of human rights?", a: "Universal, inalienable, indivisible, interdependent." },
    { k: "Meaning", c: "meaning", q: "Which section of PHRA defines human rights?", a: "s.2(1)(d) — life, liberty, equality and dignity." },
    { k: "UDHR", c: "udhr", q: "When was the UDHR adopted?", a: "10 December 1948 (Human Rights Day)." },
    { k: "UDHR", c: "udhr", q: "How many articles does the UDHR have?", a: "30." },
    { k: "UDHR", c: "udhr", q: "International Bill of Rights?", a: "UDHR + ICCPR + ICESCR (1966)." },
    { k: "UDHR", c: "udhr", q: "When did India join ICCPR and ICESCR?", a: "1979." },
    { k: "Constitution", c: "const", q: "Writ jurisdiction of the Supreme Court and High Courts?", a: "Art 32 (SC) and Art 226 (HC)." },
    { k: "Constitution", c: "const", q: "Which article did Ambedkar call the heart and soul?", a: "Article 32." },
    { k: "Constitution", c: "const", q: "Privacy under Art 21 — which case?", a: "K.S. Puttaswamy (2017)." },
    { k: "D.K. Basu", c: "dkbasu", q: "What did D.K. Basu (1996) deal with?", a: "Guidelines against custodial violence." },
    { k: "D.K. Basu", c: "dkbasu", q: "How did the case start?", a: "A letter to the CJI treated as a PIL." },
    { k: "NHRC", c: "nhrc", q: "Who can be NHRC Chairperson?", a: "A former Chief Justice of India or Supreme Court judge." },
    { k: "NHRC", c: "nhrc", q: "Time limit for NHRC inquiries?", a: "Matters not more than one year old." },
    { k: "NHRC", c: "nhrc", q: "Are NHRC recommendations binding?", a: "No — recommendatory; government must report action." },
    { k: "Statutory", c: "stat", q: "NCW Act year?", a: "1990." },
    { k: "Statutory", c: "stat", q: "Which commission monitors RTE and POCSO?", a: "NCPCR (2005 Act)." },
    { k: "Constitutional", c: "consti", q: "NCST — article and amendment?", a: "Art 338A, 89th Amendment, 2003." },
    { k: "Constitutional", c: "consti", q: "NCBC — article and amendment?", a: "Art 338B, 102nd Amendment, 2018." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "The tourist",
      text: "<p>Lena, a tourist from abroad, is injured in an attack in Jaipur. A bystander says she has no rights in India because she is not a citizen.</p>",
      qs: [
        { q: "Is the bystander right? Name the feature of human rights involved.", m: 2, type: "Universal", c: "meaning", hint: "For all.", points: [{ p: "No — human rights belong to every person", m: 1, k: ["no", "every person", "all"] }, { p: "Universal", m: 1, k: ["universal"] }], structure: ["Answer, feature."], model: "<p><b>No.</b> Human rights are <b>universal</b> — every person has them simply by being human, whatever their nationality.</p>" },
        { q: "Which article protects her life in India?", m: 1, type: "Art 21", c: "const", hint: "Life and liberty.", points: [{ p: "Article 21", m: 1, k: ["21"] }], structure: ["One line."], model: "<p><b>Article 21</b> — available to all persons, not just citizens.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "The RTE seat",
      text: "<p>A private school refuses admission to children from poor families under the RTE quota.</p>",
      qs: [
        { q: "Which national commission should the parents approach? Name its Act.", m: 2, type: "Which commission", c: "stat", hint: "Children.", points: [{ p: "NCPCR", m: 1, k: ["ncpcr", "child rights"] }, { p: "Commissions for Protection of Child Rights Act, 2005", m: 1, k: ["2005"] }], structure: ["Body, Act."], model: "<p>The <b>NCPCR</b>, set up under the <b>Commissions for Protection of Child Rights Act, 2005</b>; it monitors the Right to Education Act, 2009.</p>" },
        { q: "Is the NCPCR statutory or constitutional?", m: 1, type: "Type", c: "stat", hint: "Act.", points: [{ p: "Statutory", m: 1, k: ["statutory"] }], structure: ["One word."], model: "<p><b>Statutory</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "The night arrest",
      text: "<p>Ravi was arrested at night. His family was not informed, no arrest memo was made, and he was not medically examined. He was produced before a magistrate after 30 hours.</p>",
      qs: [
        { q: "Which safeguards were violated? Name the case and articles.", m: 3, type: "D.K. Basu", c: "dkbasu", hint: "Memo, family, medical.", points: [{ p: "D.K. Basu guidelines: arrest memo, informing a relative, medical examination", m: 1, k: ["arrest memo", "relative", "family", "medical"] }, { p: "Art 22: magistrate within 24 hours — 30 hours is a violation", m: 1, k: ["24", "22", "magistrate"] }, { p: "D.K. Basu v. State of West Bengal (SC, 1996); Art 21 dignity", m: 1, k: ["d.k. basu", "dk basu", "basu", "21"] }], structure: ["Guidelines, 24-hour rule, case."], model: "<p>The police broke the <b>D.K. Basu guidelines</b> (SC, 1996): no <b>arrest memo</b>, no <b>information to a relative</b>, no <b>medical examination</b>. They also breached <b>Art 22</b>, which requires production before a <b>magistrate within 24 hours</b> — Ravi was produced after 30. His <b>Art 21</b> right to life with dignity was violated.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "The old complaint",
      text: "<p>Kiran complains to the NHRC in 2027 about police beating her uncle in 2024. She also asks the NHRC to send the officers to jail.</p>",
      qs: [
        { q: "Can the NHRC act? Explain its limits.", m: 3, type: "NHRC limits", c: "nhrc", hint: "One year; recommends.", points: [{ p: "Cannot inquire into matters more than one year old — this one is older", m: 1, k: ["one year", "1 year", "older"] }, { p: "Cannot punish or jail anyone; only recommends", m: 1, k: ["cannot punish", "recommend", "not binding"] }, { p: "She can go to court (Art 32/226 writ) for relief", m: 1, k: ["32", "226", "court", "writ"] }], structure: ["Time limit, power, alternative."], model: "<p>(i) The NHRC <b>cannot inquire into a matter more than one year old</b>; the 2024 incident is outside its limit. (ii) Even otherwise it <b>cannot jail</b> anyone — it inquires and <b>recommends</b>; its recommendations are not binding. (iii) Kiran can approach the <b>High Court (Art 226)</b> or <b>Supreme Court (Art 32)</b> for relief.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Four complaints",
      text: "<p>(a) A tribal village's land rights are ignored. (b) A woman faces harassment at work. (c) A minority institution is denied recognition. (d) A backward-class student is refused a reserved seat.</p>",
      qs: [
        { q: "Send any three to the right commission and say whether it is statutory or constitutional.", m: 3, type: "Which commission", c: "consti", hint: "WC-MAST-B.", points: [{ p: "(a) NCST — constitutional, Art 338A", m: 1, k: ["ncst", "338a"] }, { p: "(b) NCW — statutory, 1990 Act; (c) NCM — statutory, 1992 Act", m: 1, k: ["ncw", "ncm"] }, { p: "(d) NCBC — constitutional, Art 338B", m: 1, k: ["ncbc", "338b"] }], structure: ["Three routings."], model: "<p>(a) <b>NCST</b> — constitutional (Art 338A). (b) <b>NCW</b> — statutory (1990 Act). (c) <b>NCM</b> — statutory (1992 Act). (d) <b>NCBC</b> — constitutional (Art 338B).</p>" }
      ]
    },
    {
      id: "c6", lvl: 3, title: "Quote the lines",
      text: "<p>A teacher says: <i>\"these rights belong to every person simply by being human; no one can sell them, give them away or have them taken\"</i>. A lawyer adds: <i>\"if the State violates your fundamental right, you may go straight to the Supreme Court — and that remedy is itself a fundamental right\"</i>.</p>",
      qs: [
        { q: "Identify the concept in each quote. Quote the lines and explain each.", m: 4, type: "Identify + quote + explain", c: "const", ans: "Human rights — universal and inalienable; Article 32 (right to constitutional remedies)", keys: ["universal", "inalienable"], alt: "article 32",
          hint: "Born with · heart and soul.",
          points: [{ p: "<b>Universal and inalienable</b> human rights identified, with the quote about every person", m: 1, k: ["universal", "inalienable"] }, { p: "Explanation: rights by being human; UDHR 1948; PHRA s.2(1)(d) — life, liberty, equality, dignity", m: 1, k: ["udhr", "1948", "2(1)(d)", "dignity"] }, { p: "<b>Article 32</b> identified, with the quote about going to the Supreme Court", m: 1, k: ["32"] }, { p: "Explanation: right to constitutional remedies; writs; Ambedkar's “heart and soul”", m: 1, k: ["heart and soul", "writ", "remedies", "ambedkar"] }],
          structure: ["Quote 1: concept, quote, explanation.", "Quote 2: concept, quote, explanation."],
          model: "<p>(i) <b>Universal and inalienable human rights</b>: <i>\"these rights belong to every person simply by being human; no one can sell them, give them away or have them taken\"</i>. Human rights are <b>universal</b> and <b>inalienable</b>, as recognised in the <b>UDHR (1948)</b>; in India PHRA <b>s.2(1)(d)</b> defines them as rights relating to life, liberty, equality and dignity.</p><p>(ii) <b>Article 32</b>: <i>\"if the State violates your fundamental right, you may go straight to the Supreme Court — and that remedy is itself a fundamental right\"</i>. Art 32 gives the <b>right to constitutional remedies</b> through writs; Dr Ambedkar called it the <b>heart and soul</b> of the Constitution.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "udhr", q: "The UDHR was adopted on:", o: ["10 December 1948", "24 October 1945", "15 August 1947", "26 January 1950"], a: 0, hint: "Human Rights Day.", why: "<b>10 December 1948</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "nhrc", q: "The NHRC was set up under the Act of:", o: ["1993", "1990", "2005", "1950"], a: 0, hint: "PHRA.", why: "<b>1993</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "const", q: "The “heart and soul” of the Constitution is:", o: ["Article 32", "Article 14", "Article 51A", "Article 368"], a: 0, hint: "Remedies.", why: "<b>Article 32</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "dkbasu", q: "D.K. Basu v. State of West Bengal (1996) concerns:", o: ["Custodial violence", "Privacy", "Environment", "Reservation"], a: 0, hint: "Police custody.", why: "<b>Custodial violence</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "consti", q: "The NCST was created by the:", o: ["89th Amendment, 2003", "102nd Amendment, 2018", "NCW Act, 1990", "42nd Amendment"], a: 0, hint: "Art 338A.", why: "<b>89th Amendment</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "stat", q: "Which commission monitors the POCSO Act?", o: ["NCPCR", "NCW", "NCM", "NCSC"], a: 0, hint: "Children.", why: "<b>NCPCR</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "nhrc", q: "The NHRC Chairperson must have been:", o: ["Chief Justice of India or a Supreme Court judge", "A High Court judge only", "A Member of Parliament", "A senior police officer"], a: 0, hint: "2019 amendment.", why: "<b>Former CJI or SC judge</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "const", q: "Art 226 differs from Art 32 because Art 226:", o: ["Covers fundamental and other legal rights", "Covers only fundamental rights", "Is in Part IV", "Cannot issue writs"], a: 0, hint: "Wider.", why: "Art 226 covers <b>fundamental and legal rights</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "nhrc", q: "The NHRC can punish a police officer for custodial violence.", r: "The NHRC is a recommendatory, quasi-judicial body.", a: 3, hint: "Recommends.", why: "A is false; R is true." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "udhr", q: "The UDHR, ICCPR and ICESCR together form the International Bill of Rights.", r: "The two Covenants of 1966 turn UDHR rights into treaty obligations.", a: 0, hint: "Bill of Rights.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "consti", q: "The NCW is a constitutional body.", r: "The NCSC is created by Article 338.", a: 3, hint: "NCW is statutory.", why: "A is false (1990 Act); R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "meaning", q: "Human rights can be sold or given away.", a: false, hint: "Inalienable.", why: "False." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "dkbasu", q: "D.K. Basu began as a letter to the Chief Justice.", a: true, hint: "PIL.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "nhrc", q: "The NHRC can inquire into a violation that happened five years ago.", a: false, hint: "One year.", why: "False: only matters within <b>one year</b>." },
    { id: "q15", t: "match", d: "E", m: 4, c: "stat", q: "Match the commission with its basis.", pairs: [["NCW", "1990 Act"], ["NCM", "1992 Act"], ["NCPCR", "2005 Act"], ["NCSC", "Article 338"]], hint: "Years and articles.", why: "Statutory vs constitutional bases." },
    { id: "q16", t: "match", d: "M", m: 4, c: "const", q: "Match the article with its content.", pairs: [["Art 14", "Equality"], ["Art 21", "Life and personal liberty"], ["Art 22", "Rights on arrest"], ["Art 32", "Constitutional remedies"]], hint: "Part III.", why: "Key articles." },
    { id: "q17", t: "match", d: "M", m: 4, c: "consti", q: "Match the commission with the group it protects.", pairs: [["NCST", "Scheduled Tribes"], ["NCBC", "Backward classes"], ["NCW", "Women"], ["NCPCR", "Children"]], hint: "WC-MAST-B.", why: "Groups protected." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "udhr", q: "The UDHR has ______ articles.", acc: ["30", "thirty"], hint: "Three tens.", why: "<b>30</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "udhr", q: "India became a party to the ICCPR and ICESCR in ______.", acc: ["1979"], hint: "Late 1970s.", why: "<b>1979</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "const", q: "The right to privacy was recognised in K.S. ______ (2017).", acc: ["puttaswamy"], hint: "P…", why: "<b>Puttaswamy</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "consti", q: "The NCBC was given constitutional status by Article ______.", acc: ["338b", "338 b"], hint: "338 + letter.", why: "<b>338B</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "udhr", q: "Expand UDHR.", acc: ["universal declaration of human rights"], hint: "Universal…", why: "<b>Universal Declaration of Human Rights</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "nhrc", q: "Who heads the committee that recommends NHRC appointments?", acc: ["prime minister", "the prime minister", "pm"], hint: "Head of government.", why: "The <b>Prime Minister</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "nhrc", q: "State any three functions or powers of the NHRC.", hint: "Inquire, visit, recommend.", why: "", points: [{ p: "Inquires into violations (on complaint or on its own)", m: 1, k: ["inquir"] }, { p: "Civil-court powers: summon witnesses, call for documents; visits jails", m: 1, k: ["summon", "civil court", "jail"] }, { p: "Recommends compensation/action; spreads human-rights awareness", m: 1, k: ["recommend", "awareness", "compensation"] }], model: "<p>(i) It <b>inquires</b> into violations of human rights, on a complaint or on its own.</p><p>(ii) It has <b>powers of a civil court</b> while inquiring — summoning witnesses and calling for documents — and can <b>visit jails</b>.</p><p>(iii) It <b>recommends</b> compensation and action against wrongdoers, and spreads human-rights <b>awareness</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "dkbasu", q: "State any three safeguards laid down in D.K. Basu v. State of West Bengal.", hint: "Memo, relative, medical, lawyer.", why: "", points: [{ p: "Arrest memo attested by a witness and signed by the arrestee", m: 1, k: ["arrest memo", "memo"] }, { p: "Inform a relative or friend of the arrest", m: 1, k: ["relative", "friend", "family"] }, { p: "Medical examination; meet a lawyer; police to carry identification", m: 1, k: ["medical", "lawyer", "identification"] }], model: "<p>(i) Police must prepare an <b>arrest memo</b>, attested by a witness and signed by the arrestee.</p><p>(ii) A <b>relative or friend</b> must be informed of the arrest and place of detention.</p><p>(iii) The arrestee must be <b>medically examined</b> and allowed to meet a <b>lawyer</b>; arresting officers must carry clear <b>identification</b>.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "consti", q: "Distinguish between statutory and constitutional commissions with two examples each.", hint: "Act vs Constitution.", why: "", points: [{ p: "Statutory: created by an Act of Parliament", m: 1, k: ["act", "statutory"] }, { p: "Examples: NHRC (1993), NCW (1990), NCM (1992), NCPCR (2005)", m: 1, k: ["nhrc", "ncw", "ncm", "ncpcr"] }, { p: "Constitutional: created by the Constitution", m: 1, k: ["constitution"] }, { p: "Examples: NCSC (Art 338), NCST (338A), NCBC (338B)", m: 1, k: ["ncsc", "ncst", "ncbc", "338"] }], model: "<p>(i) A <b>statutory</b> commission is created by an <b>Act of Parliament</b>.</p><p>(ii) Examples: <b>NHRC</b> (PHRA, 1993), <b>NCW</b> (1990), NCM (1992), NCPCR (2005).</p><p>(iii) A <b>constitutional</b> commission is created by the <b>Constitution</b> itself, so it can be changed only by amendment.</p><p>(iv) Examples: <b>NCSC</b> (Art 338), <b>NCST</b> (Art 338A, 2003), NCBC (Art 338B, 2018).</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "const", q: "How does the Constitution of India protect human rights?", hint: "Part III, Art 21, Art 22, Arts 32/226.", why: "", points: [{ p: "Fundamental Rights in Part III (Arts 14, 19, 21)", m: 1, k: ["part iii", "fundamental"] }, { p: "Art 21 widened — dignity, privacy, health, environment", m: 1, k: ["21", "privacy", "dignity"] }, { p: "Art 22 safeguards on arrest", m: 1, k: ["22", "arrest"] }, { p: "Enforcement by writs — Art 32 (SC), Art 226 (HC)", m: 1, k: ["32", "226", "writ"] }], model: "<p>(i) <b>Part III</b> guarantees Fundamental Rights such as equality (Art 14) and freedoms (Art 19).</p><p>(ii) <b>Art 21</b> has been widened by courts to include dignity, livelihood, privacy, health and a clean environment.</p><p>(iii) <b>Art 22</b> protects arrested persons — grounds of arrest, lawyer of choice, magistrate within 24 hours.</p><p>(iv) Rights are enforced by <b>writs</b> in the Supreme Court (<b>Art 32</b>) and High Courts (<b>Art 226</b>).</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "nhrc", q: "Explain the composition, powers and limitations of the NHRC.", hint: "Chair, appointment, powers, limits.", why: "", points: [{ p: "Set up under PHRA 1993; statutory, quasi-judicial; New Delhi", m: 1, k: ["1993", "statutory", "quasi"] }, { p: "Chairperson: former CJI or SC judge (2019 amendment)", m: 1, k: ["chief justice", "supreme court"] }, { p: "Appointed by President on recommendation of PM-headed committee", m: 1, k: ["president", "prime minister"] }, { p: "Powers: civil-court powers, summon, documents, visit jails", m: 1, k: ["civil court", "summon", "jail"] }, { p: "Limitation: no matter older than one year", m: 1, k: ["one year", "1 year"] }, { p: "Limitation: recommendations not binding; cannot punish", m: 1, k: ["not binding", "recommend", "cannot punish"] }], model: "<p><b>Composition</b>: The NHRC was set up in 1993 under the <b>Protection of Human Rights Act, 1993</b> as a statutory, quasi-judicial body. Its <b>Chairperson</b> must have been the <b>Chief Justice of India or a Supreme Court judge</b> (after the 2019 amendment). Members are appointed by the <b>President</b> on the recommendation of a committee headed by the <b>Prime Minister</b>.</p><p><b>Powers</b>: it inquires into violations; while inquiring it has the <b>powers of a civil court</b> — summoning witnesses, calling for documents; it can <b>visit jails</b> and spread awareness; it recommends compensation and action.</p><p><b>Limitations</b>: it cannot inquire into matters <b>more than one year old</b>; its recommendations are <b>not binding</b> (the government must only report action taken); it <b>cannot punish</b> anyone.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "consti", q: "A Scheduled Caste worker is denied wages by a contractor. The specialist body to approach is:", o: ["NCSC (Art 338)", "NCPCR", "NCM", "NCW"], a: 0, hint: "SC.", why: "<b>NCSC</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "const", q: "A man is held in police custody with no charge. The writ his family should seek is:", o: ["Habeas corpus", "Mandamus", "Quo warranto", "Certiorari"], a: 0, hint: "Produce the body.", why: "<b>Habeas corpus</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "dkbasu", passage: "The executive chairman of Legal Aid Services, West Bengal, wrote to the Chief Justice of India about news reports of deaths in police custody. The Court treated the letter as a writ petition.", q: "Which case is this?", o: ["D.K. Basu v. State of West Bengal", "Lalita Kumari v. Govt of UP", "K.S. Puttaswamy v. UOI", "Salomon v. Salomon"], a: 0, hint: "1996.", why: "<b>D.K. Basu</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "dkbasu", passage: "Same case.", q: "Treating a letter as a writ petition is an example of:", o: ["Public interest litigation", "Arbitration", "Lok Adalat", "Mediation"], a: 0, hint: "PIL.", why: "<b>PIL</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "dkbasu", passage: "Same case.", q: "Which constitutional rights do these guidelines mainly protect?", o: ["Articles 21 and 22", "Articles 14 and 15", "Article 51A", "Article 368"], a: 0, hint: "Life; arrest.", why: "<b>Arts 21 and 22</b>." },
    { id: "q34", t: "st2", d: "E", m: 1, c: "meaning", q: "Read the statements about human rights.", s1: "Human rights are universal.", s2: "Human rights are interdependent.", a: 0, hint: "Features.", why: "Both are true." },
    { id: "q35", t: "st2", d: "M", m: 1, c: "nhrc", q: "Read the statements about the NHRC.", s1: "The NHRC is a constitutional body.", s2: "NHRC recommendations bind the government.", a: 1, hint: "Act; recommendatory.", why: "Both are false: it is <b>statutory</b> and its recommendations are <b>not binding</b>." },
    { id: "q36", t: "st2", d: "C", m: 1, c: "udhr", q: "Read the statements about international instruments.", s1: "The ICCPR deals with economic and social rights.", s2: "The UDHR was adopted by the UN General Assembly.", a: 3, hint: "ICCPR = civil, political.", why: "Statement I is false. Statement II is true." },
    { id: "q37", t: "seq", d: "M", m: 1, c: "udhr", q: "Arrange in chronological order.", items: ["UDHR adopted", "ICCPR and ICESCR adopted", "India joins the two Covenants", "Protection of Human Rights Act passed"], hint: "1948 → 1966 → 1979 → 1993.", why: "1948, 1966, 1979, 1993." },
    { id: "q38", t: "seq", d: "C", m: 1, c: "consti", q: "Arrange these commissions by the year their basis was created.", items: ["NCW (1990)", "NCM (1992)", "NCPCR (2005)", "NCBC constitutional status (2018)"], hint: "Oldest first.", why: "1990, 1992, 2005, 2018." },
    { id: "q39", t: "pic", d: "E", m: 1, c: "nhrc", svg: `<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A building labelled Commission. An arrow from it carries a paper marked Report and recommendation to a government building. A crossed-out jail icon is shown beside the commission."><rect width="560" height="240" fill="#f6f8ff"/><rect x="40" y="80" width="150" height="120" fill="#cfe3ff" stroke="#333" stroke-width="2"/><path d="M30 82 L115 40 L200 82 Z" fill="#9fb8e8" stroke="#333" stroke-width="2"/><text x="115" y="150" font-family="Arial" font-size="14" font-weight="800" text-anchor="middle">Commission</text><rect x="360" y="80" width="160" height="120" fill="#e0e0e0" stroke="#333" stroke-width="2"/><path d="M350 82 L440 40 L530 82 Z" fill="#bdbdbd" stroke="#333" stroke-width="2"/><text x="440" y="150" font-family="Arial" font-size="14" font-weight="800" text-anchor="middle">Government</text><path d="M200 140 L350 140" stroke="#333" stroke-width="3"/><path d="M340 132 L352 140 L340 148" fill="none" stroke="#333" stroke-width="3"/><rect x="235" y="105" width="80" height="26" rx="4" fill="#fff" stroke="#333"/><text x="275" y="122" font-family="Arial" font-size="10" font-weight="700" text-anchor="middle">Recommend</text><g transform="translate(250 170)"><rect width="50" height="40" fill="#fff" stroke="#333" stroke-width="2"/><path d="M12 0 V40 M25 0 V40 M38 0 V40" stroke="#333" stroke-width="2"/><path d="M-5 -5 L55 45" stroke="#c62828" stroke-width="4"/></g></svg>`, cap: "What a human-rights commission can and cannot do", q: "Why is the jail crossed out next to the commission?", o: ["It can only recommend; it cannot punish", "Jails are closed", "It is a criminal court", "It has no powers at all"], a: 0, hint: "Watchdog.", why: "The NHRC <b>recommends</b>; it cannot send anyone to jail." },
    { id: "q40", t: "pic", d: "M", m: 1, c: "dkbasu", svg: `<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A checklist on a clipboard in a police station with four lines: arrest memo signed, relative informed, medical check, lawyer allowed. The first three boxes are empty and the fourth is ticked."><rect width="560" height="240" fill="#f6f8ff"/><rect x="150" y="20" width="260" height="210" rx="10" fill="#fff8e1" stroke="#333" stroke-width="2"/><rect x="245" y="10" width="70" height="22" rx="5" fill="#8d6e63" stroke="#333"/><g font-family="Arial" font-size="14" font-weight="700"><text x="210" y="75">Arrest memo signed</text><text x="210" y="115">Relative informed</text><text x="210" y="155">Medical check</text><text x="210" y="195">Lawyer allowed</text></g><g fill="#fff" stroke="#333" stroke-width="2"><rect x="175" y="60" width="22" height="22"/><rect x="175" y="100" width="22" height="22"/><rect x="175" y="140" width="22" height="22"/><rect x="175" y="180" width="22" height="22"/></g><path d="M179 191 l6 7 l10 -14" stroke="#1a7f37" stroke-width="4" fill="none"/><text x="480" y="130" font-size="44" text-anchor="middle">🚓</text></svg>`, cap: "An arrest checklist after one night's arrest", q: "Which judgment's safeguards did the police mostly skip?", o: ["D.K. Basu v. State of West Bengal", "Novartis v. UOI", "Salomon v. Salomon", "Suraj Lamp v. State of Haryana"], a: 0, hint: "Custodial safeguards.", why: "Three of the <b>D.K. Basu</b> safeguards are unticked." },
    { id: "q41", t: "mcq", d: "M", m: 1, c: "stat", q: "Which of these are statutory commissions?", list: ["NCW", "NCSC", "NCM", "NCPCR"], o: ["(i), (iii) and (iv)", "(ii) only", "(i) and (ii)", "All of these"], a: 0, hint: "Created by Acts.", why: "NCSC is <b>constitutional</b> (Art 338)." },
    { id: "q42", t: "mcq", d: "C", m: 1, c: "meaning", q: "Which of the following is <b>NOT</b> a feature of human rights?", o: ["Transferable by sale", "Universal", "Indivisible", "Interdependent"], a: 0, hint: "Inalienable.", why: "Human rights are <b>inalienable</b>." },
    { id: "q43", t: "sa4", d: "M", m: 4, any: 4, c: "consti", q: "Explain any four national commissions (other than the NHRC) that protect specific groups.", hint: "WC-MAST-B.", why: "", points: [{ p: "NCW — women, NCW Act 1990", m: 1, k: ["ncw", "women"] }, { p: "NCPCR — children, 2005 Act; monitors RTE and POCSO", m: 1, k: ["ncpcr", "children"] }, { p: "NCM — minorities, 1992 Act", m: 1, k: ["ncm", "minorit"] }, { p: "NCSC — Scheduled Castes, Art 338", m: 1, k: ["ncsc"] }, { p: "NCST — Scheduled Tribes, Art 338A (2003)", m: 1, k: ["ncst"] }, { p: "NCBC — backward classes, Art 338B (2018)", m: 1, k: ["ncbc"] }], model: "<p>(i) <b>NCW</b>: protects women; statutory, NCW Act, 1990.</p><p>(ii) <b>NCPCR</b>: protects children; statutory, 2005 Act; monitors the RTE Act, 2009 and POCSO Act, 2012.</p><p>(iii) <b>NCSC</b>: Scheduled Castes; constitutional, Art 338.</p><p>(iv) <b>NCST</b>: Scheduled Tribes; constitutional, Art 338A (89th Amendment, 2003). (Also: NCM — minorities, 1992 Act; NCBC — backward classes, Art 338B, 2018.) All have civil-court powers while inquiring.</p>" }
  ],
  find: {
    mcq: [
      { s: "Rights for every person, everywhere.", o: ["Universal", "Transferable", "Optional", "Local"], a: 0, c: "meaning", d: "E", why: "<b>Universal</b>." },
      { s: "Cannot be sold or taken away.", o: ["Inalienable", "Indivisible", "Statutory", "Optional"], a: 0, c: "meaning", d: "M", why: "<b>Inalienable</b>." },
      { s: "Adopted 10 December 1948.", o: ["UDHR", "ICCPR", "PHRA", "Constitution"], a: 0, c: "udhr", d: "E", why: "<b>UDHR</b>." },
      { s: "Treaty on civil and political rights, 1966.", o: ["ICCPR", "ICESCR", "UDHR", "TRIPS"], a: 0, c: "udhr", d: "C", why: "<b>ICCPR</b>." },
      { s: "Right to privacy within life and liberty.", o: ["Article 21", "Article 14", "Article 338", "Article 51A"], a: 0, c: "const", d: "E", why: "<b>Art 21</b>." },
      { s: "Approach the Supreme Court directly.", o: ["Article 32", "Article 226", "Article 22", "Article 19"], a: 0, c: "const", d: "M", why: "<b>Art 32</b>." },
      { s: "Grounds of arrest and lawyer of choice.", o: ["Article 22", "Article 32", "Article 14", "Article 338"], a: 0, c: "const", d: "M", why: "<b>Art 22</b>." },
      { s: "Arrest memo and informing a relative.", o: ["D.K. Basu guidelines", "Lalita Kumari", "Novartis", "Suraj Lamp"], a: 0, c: "dkbasu", d: "E", why: "<b>D.K. Basu</b>." },
      { s: "Letter to CJI treated as a petition.", o: ["Public interest litigation", "Arbitration", "Lok Adalat", "Ombudsman"], a: 0, c: "dkbasu", d: "C", why: "<b>PIL</b>." },
      { s: "Quasi-judicial body under PHRA 1993.", o: ["NHRC", "NCSC", "Lok Adalat", "Supreme Court"], a: 0, c: "nhrc", d: "E", why: "<b>NHRC</b>." },
      { s: "Cannot look at matters over a year old.", o: ["NHRC limit", "Court rule", "UDHR rule", "Art 32"], a: 0, c: "nhrc", d: "M", why: "<b>One-year limit</b>." },
      { s: "Commission for women, 1990.", o: ["NCW", "NCM", "NCST", "NCBC"], a: 0, c: "stat", d: "E", why: "<b>NCW</b>." },
      { s: "Monitors RTE admissions.", o: ["NCPCR", "NCW", "NCSC", "NHRC only"], a: 0, c: "stat", d: "M", why: "<b>NCPCR</b>." },
      { s: "Article 338A commission.", o: ["NCST", "NCSC", "NCBC", "NCW"], a: 0, c: "consti", d: "E", why: "<b>NCST</b>." },
      { s: "Backward classes, 102nd Amendment.", o: ["NCBC", "NCM", "NCST", "NCPCR"], a: 0, c: "consti", d: "M", why: "<b>NCBC</b>." },
      { s: "Scheduled Castes, Article 338.", o: ["NCSC", "NCST", "NCW", "NCM"], a: 0, c: "consti", d: "C", why: "<b>NCSC</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Inalienable.", "Meaning and features of human rights", "meaning"], ["30 articles, 1948.", "UDHR and international covenants", "udhr"], ["Heart and soul.", "Constitutional protection", "const"], ["Arrest memo.", "D.K. Basu and custodial rights", "dkbasu"], ["One-year limit.", "NHRC and State commissions", "nhrc"], ["Article 338A.", "Constitutional commissions", "consti"]] }
    ],
    wrong: [
      { stmts: ["The UDHR has 30 articles.", "The UDHR was adopted in 1948.", "The UDHR is an Act of Parliament.", "10 December is Human Rights Day."], a: 2, c: "udhr", why: "The UDHR is a <b>UN declaration</b>." },
      { stmts: ["The NHRC has civil-court powers.", "The NHRC can visit jails.", "The NHRC can jail officers.", "The NHRC was set up in 1993."], a: 2, c: "nhrc", why: "It <b>cannot punish</b>." },
      { stmts: ["NCW is statutory.", "NCSC is constitutional.", "NCPCR is constitutional.", "NCBC is in Art 338B."], a: 2, c: "stat", why: "NCPCR is <b>statutory</b> (2005)." }
    ],
    para: [
      { target: "D.K. Basu and custodial rights", c: "dkbasu", sents: ["The station had a new gate.", "The officer prepared a signed arrest memo and phoned the detained man's sister before questioning began.", "Tea was served.", "It rained."], a: 1, why: "<b>Safeguards followed</b>." },
      { target: "NHRC and State commissions", c: "nhrc", sents: ["The office was in New Delhi.", "After its inquiry, the Commission asked the State to pay compensation and report what action it had taken.", "The lift was slow.", "Files were blue."], a: 1, why: "<b>Recommendation</b>." },
      { target: "Statutory commissions", c: "stat", sents: ["The school had a big playground.", "After the complaint, the children's commission asked the school to admit the RTE-quota students.", "Bells rang.", "Lunch was at noon."], a: 1, why: "<b>NCPCR</b>." }
    ],
    explain: [
      { s: "A tourist has the right to life in India.", o: ["Human rights are universal; Art 21 covers all persons", "Tourists are citizens", "Only for Indians", "UDHR is Indian law"], a: 0, c: "meaning", why: "<b>Universal</b>." },
      { s: "The NHRC refused a 2019 incident in 2026.", o: ["One-year limit", "It is a court", "NHRC was abolished", "It was a tort"], a: 0, c: "nhrc", why: "<b>Time limit</b>." },
      { s: "NCSC cannot be abolished by an ordinary Act.", o: ["It is constitutional (Art 338)", "It is a company", "It is temporary", "It is under the UDHR"], a: 0, c: "consti", why: "<b>Constitutional</b>." },
      { s: "Police had to inform the arrested man's family.", o: ["D.K. Basu guidelines", "Mediation rules", "Novartis", "Contract law"], a: 0, c: "dkbasu", why: "<b>Custodial safeguards</b>." }
    ]
  },
  anims: [
    { id: "a1", t: "Born with rights", icon: "🕊️", scenes: [
      { k: "title", h: "Human Rights", sub: "Every human, every right", say: "Human rights belong to every person simply because they are human." },
      { k: "hub", h: "Features", center: "Human rights", items: [{ t: "Universal" }, { t: "Inalienable" }, { t: "Indivisible" }, { t: "Interdependent" }], say: "They are universal, inalienable, indivisible and interdependent." } ] },
    { id: "a2", t: "International Bill of Rights", icon: "🌍", scenes: [
      { k: "flow", h: "Timeline", items: [{ t: "UDHR", s: "1948" }, { t: "ICCPR + ICESCR", s: "1966" }, { t: "India joins", s: "1979" }, { t: "PHRA", s: "1993" }], say: "The UDHR of 1948 and the two Covenants of 1966 form the International Bill of Rights; India passed its own Act in 1993." } ] },
    { id: "a3", t: "Constitution and courts", icon: "📜", scenes: [
      { k: "bullets", h: "Key articles", items: [{ i: "⚖️", t: "Art 14", s: "Equality" }, { i: "❤️", t: "Art 21", s: "Life, dignity, privacy" }, { i: "🔒", t: "Art 22", s: "Arrest rights" }, { i: "🏛️", t: "Art 32 / 226", s: "Writs" }], say: "Fundamental Rights are enforced by writs in the Supreme Court and High Courts." },
      { k: "quote", h: "Inform the family,<br>make an arrest memo.", icon: "👮", say: "D.K. Basu versus State of West Bengal, 1996, laid down safeguards against custodial violence." } ] },
    { id: "a4", t: "The NHRC", icon: "🏛️", scenes: [
      { k: "compare", h: "NHRC vs court", left: { h: "NHRC", items: ["Inquires", "Recommends", "1-year limit"] }, right: { h: "Court", items: ["Hears", "Decides", "Enforces"] }, say: "The NHRC inquires and recommends; a court decides and enforces." } ] },
    { id: "a5", t: "Specialist commissions", icon: "🏢", scenes: [
      { k: "compare", h: "Two kinds", left: { h: "Statutory", items: ["NCW 1990", "NCM 1992", "NCPCR 2005"] }, right: { h: "Constitutional", items: ["NCSC Art 338", "NCST Art 338A", "NCBC Art 338B"] }, say: "Some commissions come from Acts; others from the Constitution itself." } ] }
  ]
});
