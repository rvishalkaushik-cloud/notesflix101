/* Printable packs · Class XII Legal Studies · Unit 7 Legal Profession in India. Original questions. */
module.exports = ({ T, PR }) => ({
num: "7", unit: "Unit", subject: "Legal Studies", title: "Legal Profession in India",
...PR.theory,
passMeta: "Free printable CBSE Class XII Legal Studies Legal Profession pack for weak students: Advocates Act 1961, Bar Council of India, enrolment, senior advocates, professional ethics, women in law, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Legal Studies Legal Profession pack for full marks: Bar Council functions, AIBE, disciplinary powers, ban on advertising, foreign law firms, legal education, women in the legal profession, traps and HOTS questions with answer key.",
passCard: "For students who find Legal Studies hard: about 4 pages. The Advocates Act, Bar Councils, enrolment, ethics and women in law as clue tables, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: Bar Council functions, AIBE, misconduct and discipline, advertising rules, foreign law firms, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.theoryPass,
  pages: 4,
  lead: "Questions ask about the <b>Advocates Act 1961</b>, <b>Bar Councils</b>, <b>who can enrol</b>, and <b>professional ethics</b>. Learn the tables.",
  topics: [
    { h: "Enrolment as an advocate", html: T(["Condition", "Detail"], [
        ["Citizenship", "Citizen of India (foreigners only on reciprocity)"],
        ["Age", "At least 21 years"],
        ["Qualification", "Law degree from a BCI-recognised university"],
        ["Enrolment", "With a State Bar Council"],
        ["AIBE", "Pass the All India Bar Examination to practise"]
      ]) },
    { h: "Bar Councils", html: T(["Body", "Main functions"], [
        ["Bar Council of India (BCI)", "Standards of conduct and etiquette; legal education; recognise law degrees; conduct AIBE; appellate disciplinary power"],
        ["State Bar Councils", "Enrol advocates; maintain rolls; take disciplinary action for misconduct; protect advocates' rights"]
      ]) },
    { h: "Professional ethics (BCI Rules)", html: T(["Rule", "Meaning"], [
        ["No advertising or soliciting", "Advocates cannot advertise or seek work (Rule 36)"],
        ["Duty to the court", "Act with dignity; not mislead the court"],
        ["Duty to the client", "Confidentiality; no conflict of interest; not withdraw without reason"],
        ["Duty to opponent", "Not negotiate directly with the other side when it has a lawyer"],
        ["No sharing fees with non-advocates", "No contingency fee (share of the result)"]
      ]) },
    { h: "Women in the legal profession", html: T(["Milestone", "Who"], [
        ["First woman to practise law in India", "Cornelia Sorabji"],
        ["First woman High Court judge", "Justice Anna Chandy (Kerala, 1959)"],
        ["First woman Supreme Court judge", "Justice M. Fathima Beevi (1989)"],
        ["Law that opened practice to women", "Legal Practitioners (Women) Act, 1923"]
      ]) }
  ],
  facts: [
    "The <b>Advocates Act, 1961</b> created a single class of legal practitioners: <b>advocates</b>.",
    "<b>Senior advocates</b> are designated by the Supreme Court or a High Court on ability, standing and experience (Indira Jaising v SC, 2017).",
    "An <b>Advocate-on-Record</b> alone can file cases in the Supreme Court.",
    "<b>Misconduct</b> can lead to reprimand, suspension or removal from the roll (s.35).",
    "BCI rules (2023) allow <b>foreign lawyers and firms</b> to practise foreign and international law in India on reciprocity."
  ],
  solved: [
    { t: "Solved 1 · Enrolment", m: 3, c: "Priya, 22, an Indian citizen, has an LLB from a BCI-recognised university and wants to argue cases.",
      q: "What steps must she take?",
      a: ["<b>Enrol</b> with her <b>State Bar Council</b> under the Advocates Act, 1961, <span class=\"mk\">(1½)</span>", "and pass the <b>AIBE</b> to get a certificate of practice. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 2 · Advertising", m: 3, c: "A lawyer posts paid social-media ads saying 'Guaranteed bail in 24 hours'.",
      q: "Is this allowed? Explain.",
      a: ["<b>No.</b> BCI <b>Rule 36</b> bars advertising and soliciting work. <span class=\"mk\">(2)</span>", "Advocates may only have a website with basic information (name, contact, enrolment, areas of practice). <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Misconduct", m: 3, c: "A client complains that her advocate misused money she paid for court fees.",
      q: "To whom can she complain and what can happen?",
      a: ["To the <b>State Bar Council</b> (disciplinary committee) under <b>s.35</b>. <span class=\"mk\">(1½)</span>", "Possible: <b>reprimand, suspension</b> or <b>removal</b> from the roll; appeal to the BCI and then the Supreme Court. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 4 · Bar Council of India (6 marks)", m: 6, c: "A student wants to know who sets the rules for lawyers and law colleges in India.",
      q: "Explain six functions of the Bar Council of India.",
      a: ["Lay down <b>standards of professional conduct and etiquette</b>; <b>legal education</b> standards; <b>recognise</b> law degrees and universities; conduct the <b>AIBE</b>; hear <b>disciplinary appeals</b>; safeguard advocates' <b>rights and interests</b>; manage funds and welfare schemes; supervise State Bar Councils. Any six. <span class=\"mk\">(1 × 6)</span>"] }
  ],
  mcq: [
    "The Advocates Act was passed in: (a) 1950 (b) 1961 (c) 1987 (d) 1993",
    "Minimum age to enrol as an advocate is: (a) 18 (b) 21 (c) 23 (d) 25",
    "The first woman Supreme Court judge was: (a) Anna Chandy (b) Fathima Beevi (c) Leila Seth (d) Cornelia Sorabji",
    "Enrolment of advocates is done by: (a) BCI (b) State Bar Council (c) High Court (d) Law Ministry"
  ],
  practice: [
    { t: "P1 · Senior advocate", m: 3, c: "Who is a senior advocate and how is one designated?", n: 3 },
    { t: "P2 · Duties to client", m: 3, c: "State three duties of an advocate towards a client.", n: 3 },
    { t: "P3 · State Bar Council", m: 3, c: "State three functions of a State Bar Council.", n: 3 },
    { t: "P4 · Foreign firms", m: 3, c: "Explain the position of foreign law firms in India.", n: 3 },
    { t: "P5 · Ethics (6 marks)", m: 6, c: "Explain the professional ethics an advocate must follow.", n: 8 }
  ],
  key: [
    "<b>P1</b> An advocate designated by the SC or an HC for ability, standing at the Bar and special knowledge; through a permanent committee with points-based assessment (Indira Jaising, 2017).",
    "<b>P2</b> Confidentiality; avoid conflict of interest; account for client's money; not withdraw without reasonable notice; fearless representation.",
    "<b>P3</b> Enrolment; maintain rolls; discipline; protect rights; welfare schemes.",
    "<b>P4</b> BCI Rules 2023 allow registration to practise foreign and international law and arbitration on reciprocity, not Indian law in courts.",
    "<b>P5</b> Duties to court, client, opponent, colleagues and society; no advertising; no fee-sharing; free legal aid.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  weightNote: "Based on the CBSE Legal Studies sample papers (2023-24 to 2026-27), recent board papers and the syllabus. Legal Profession carries about 8 marks.",
  weights: [
    ["Bar Councils: functions", "★★★", "Mixing BCI and State Bar functions"],
    ["Enrolment and AIBE", "★★★", "Wrong age or body"],
    ["Professional ethics and misconduct", "★★★", "No rule number"],
    ["Women in the legal profession", "★★", "Wrong 'firsts'"],
    ["Foreign law firms, legal education", "★★", "Saying foreign firms can argue in Indian courts"]
  ],
  defs: [
    "<b>Advocate:</b> a person entered in a roll under the Advocates Act, 1961.",
    "<b>Bar Council of India:</b> a statutory body under the Advocates Act that regulates the legal profession and legal education.",
    "<b>Professional misconduct:</b> conduct unbecoming of an advocate that can attract discipline under s.35.",
    "<b>Senior advocate:</b> an advocate designated by a court for ability and standing, who cannot file pleadings or appear without another advocate.",
    "<b>AIBE:</b> All India Bar Examination conducted by the BCI for a certificate of practice."
  ],
  traps: [
    ["The BCI enrols advocates.", "<b>False.</b> State Bar Councils do."],
    ["Advocates may advertise on hoardings.", "<b>False.</b> Rule 36 bars it."],
    ["Cornelia Sorabji was India's first woman lawyer.", "<b>True.</b>"],
    ["Foreign law firms can argue Indian law cases in Indian courts.", "<b>False.</b>"],
    ["An appeal from a State Bar Council's disciplinary decision lies to the BCI.", "<b>True.</b>"],
    ["Contingency fees are permitted.", "<b>False.</b>"],
    ["The Advocates Act created a single class of practitioners.", "<b>True.</b>"],
    ["Only an Advocate-on-Record can file in the Supreme Court.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Legal education in India", html: T(["Point", "Detail"], [
        ["Regulator", "Bar Council of India"],
        ["Courses", "3-year LLB (after graduation); 5-year integrated LLB"],
        ["National Law Universities", "Admission through CLAT"],
        ["Clinical legal education", "Moot courts, legal aid clinics, internships"]
      ]) }
  ],
  bad: "The Bar Council of India gives licence to lawyers.",
  good: "Advocates are <b>enrolled by State Bar Councils</b>; the <b>BCI</b> sets standards, recognises law degrees, conducts the <b>AIBE</b> and hears disciplinary appeals (Advocates Act, 1961).",
  keywords: "Advocates Act 1961 · advocate · Bar Council of India · State Bar Council · enrolment · AIBE · senior advocate · Advocate-on-Record · professional ethics · Rule 36 · misconduct · s.35 · Cornelia Sorabji · Anna Chandy · Fathima Beevi · Legal Practitioners (Women) Act 1923 · foreign law firms · BCI Rules 2023 · NLU · CLAT.",
  hots: [
    { t: "H1 · Ethics check", m: 4, c: "Advocate A (i) tells the opponent's client directly to settle, though the client has a lawyer; (ii) agrees to take 30% of whatever the client wins; (iii) refuses to disclose a client's secret to the police; (iv) leaves the case a day before the hearing without notice.",
      q: "State whether each is proper.",
      a: ["(i) <b>Improper</b>: must deal through opponent's advocate (ii) <b>Improper</b>: contingency fee <span class=\"mk\">(2)</span>", "(iii) <b>Proper</b>: privileged communication (iv) <b>Improper</b>: withdrawal without reasonable notice. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Discipline route", m: 3, c: "A State Bar Council suspends an advocate for 2 years. He thinks it is unfair.",
      q: "What remedies does he have?",
      a: ["Appeal to the <b>Bar Council of India</b> (s.37), and then to the <b>Supreme Court</b> (s.38). <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Women in law", m: 4, c: "Women were once not allowed to practise law in India.",
      q: "Which law changed this, and name two pioneers?",
      a: ["<b>Legal Practitioners (Women) Act, 1923</b>. <span class=\"mk\">(2)</span>", "Pioneers: <b>Cornelia Sorabji</b>; <b>Justice Anna Chandy</b>; <b>Justice Fathima Beevi</b>. Any two. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain the functions of the Bar Council of India and State Bar Councils.", n: 9 },
    { t: "T2 · Misconduct", m: 4, c: "Explain four examples of professional misconduct and the punishments.", n: 5 },
    { t: "T3 · MCQ", m: 1, c: "Advertising by advocates is barred by BCI Rule: (a) 24 (b) 36 (c) 49 (d) 51" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: An advocate must keep a client's information confidential. R: Communications with a client are privileged. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · AoR", m: 3, c: "Who is an Advocate-on-Record?", n: 3 }
  ],
  key: [
    "<b>T1</b> BCI: standards, education, recognition, AIBE, appeals, welfare. State: enrolment, rolls, discipline, rights, welfare.",
    "<b>T2</b> Misappropriating client money; advertising; contingency fees; misleading the court; conflict of interest. Punishments: reprimand, suspension, removal (s.35).",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> An advocate qualified by the Supreme Court's exam and experience rules, who alone can file and act for parties in the Supreme Court."
  ]
}
});
