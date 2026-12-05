/* Revision Arena · Class XII Legal Studies · Unit 7 · Legal Profession in India. Facts follow the site's own notes; real cases only as cited there. People in cases are invented. */
NFArena.register({
  id: "legal12-prof", cls: "XII", subject: "Legal Studies", unit: "Unit 7 · Legal Profession in India", num: "7",
  title: "Legal Profession in India",
  tagline: "The Advocates Act, 1961 and Bar Councils, enrolment and the right to practise, senior advocates and Advocates-on-Record, professional ethics and misconduct, legal education, women in law and foreign lawyers.",
  notesLink: "../#legal12-prof",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Legal Studies hard: about 4 pages. The Advocates Act, Bar Councils, enrolment, ethics and women in law as clue tables, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.", url:"print/legal12-prof-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: Bar Council functions, AIBE, misconduct and discipline, advertising rules, foreign law firms, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/legal12-prof-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    act: { n: "Advocates Act and Bar Councils", s: "bar" },
    enrol: { n: "Enrolment and right to practise", s: "enrol" },
    senior: { n: "Senior advocates and AoRs", s: "enrol" },
    ethics: { n: "Duties of an advocate", s: "ethics" },
    misconduct: { n: "Professional misconduct", s: "ethics" },
    edu: { n: "Legal education and women in law", s: "change" },
    foreign: { n: "Foreign lawyers", s: "change" }
  },
  overview: {
    text: "An <b>advocate</b> is the client's voice and an adviser — but also an <b>officer of the court</b>, whose duty to justice comes before winning at any cost. The <b>Advocates Act, 1961</b> replaced pleaders, vakils, mukhtars and barristers with <b>one class: advocates</b>, regulated by the <b>Bar Council of India</b> (s.4) and <b>State Bar Councils</b> (s.3).",
    points: [
      "Enrolment (s.24): Indian citizen, 21+, recognised law degree; AIBE to practise; only advocates practise (s.29), in all courts (s.30).",
      "Senior advocates designated under s.16 by the SC/HCs; Indira Jaising (2017) guidelines.",
      "Duties (C-C-O-C) to Court, Client, Opponent, Colleagues; misconduct punished under s.35.",
      "Foreign lawyers: non-litigious work only (BCI Rules 2022, notified 2023); BCI v. A.K. Balaji (2018)."
    ],
    map: {
      center: "Legal profession",
      branches: [
        { t: "Regulators", c: ["BCI s.4", "State Bar Councils s.3"] },
        { t: "Entry", c: ["s.24", "AIBE", "s.29 / s.30"] },
        { t: "Ethics", c: ["C-C-O-C", "No advertising", "s.35"] },
        { t: "Change", c: ["NLSIU 1987", "Women in law", "Foreign lawyers"] }
      ]
    }
  },
  sections: [
    {
      id: "bar", title: "Advocates Act and Bar Councils", sub: "One class of lawyers", icon: "📜", color: "#2F6BFF",
      quick: [
        "Before 1961, pleaders, vakils, mukhtars and barristers practised under different laws (Legal Practitioners Act, 1879; Indian Bar Councils Act, 1926). The <b>All India Bar Committee (1951)</b> led to the <b>Advocates Act, 1961</b>, which created <b>one class of legal practitioners — advocates</b>.",
        "<b>Bar Council of India</b> (constituted under <b>s.4</b>; functions in <b>s.7</b>): lays down standards of professional conduct, promotes <b>legal education</b>, recognises universities, conducts the <b>AIBE</b>, and hears disciplinary <b>appeals</b>.",
        "<b>State Bar Councils</b> (<b>s.3</b>; functions in <b>s.6</b>): <b>admit advocates to the roll</b>, maintain the roll, and decide <b>misconduct</b> cases in the first instance.",
        "The <b>Attorney General</b> is an ex officio member of the BCI; the <b>Advocate General</b> of a State is an ex officio member of its State Bar Council."
      ],
      cards: [
        { t: "Regulators hook", tag: "hook", b: "<p><b>BCI = national headmaster setting rules · State Bar Council = school principal who admits and disciplines.</b></p>" }
      ],
      exam: ["Explain the functions of the Bar Council of India.", "What changes did the Advocates Act, 1961 bring?"]
    },
    {
      id: "enrol", title: "Becoming an advocate", sub: "Enrolment to senior advocate", icon: "🎓", color: "#12B5A6",
      quick: [
        "<b>s.24</b>: a person may be enrolled if they are an <b>Indian citizen</b>, have completed <b>21 years</b> and hold a <b>recognised law degree</b> (3-year or 5-year LLB). Enrolment is with a <b>State Bar Council</b>.",
        "The <b>All India Bar Examination (AIBE)</b>, since <b>2010</b>, must be cleared to practise.",
        "<b>s.29</b>: only enrolled advocates may practise law. <b>s.30</b>: they may practise in <b>all courts</b> in India.",
        "<b>Senior advocates (s.16)</b> are <b>designated by the Supreme Court or a High Court</b>; they cannot file a vakalatnama or draft pleadings alone and appear with an <b>Advocate-on-Record</b> or junior. <b>Indira Jaising v. Supreme Court of India</b> (2017, refined 2023/2024) set a transparent process through a <b>Permanent Committee</b>.",
        "<b>Advocate-on-Record</b> (AoR): passes the Supreme Court's AoR exam; <b>only an AoR can file cases in the Supreme Court</b>."
      ],
      cards: [
        { t: "Path hook", tag: "hook", b: "<p><b>Law degree = driving school · enrolment = licence · AIBE = road test · senior advocate = award for excellent driving.</b></p>" }
      ],
      exam: ["State the eligibility conditions for enrolment as an advocate.", "Distinguish between a senior advocate and an Advocate-on-Record."]
    },
    {
      id: "ethics", title: "Professional ethics", sub: "Duties and misconduct", icon: "⚖️", color: "#7B4DFF",
      quick: [
        "The <b>BCI Rules, Part VI</b> (Standards of Professional Conduct and Etiquette) set out duties to the <b>Court, Client, Opponent and Colleagues</b> (<b>C-C-O-C</b>).",
        "<b>To the court</b>: act with dignity; <b>never mislead the court</b> (e.g. citing an overruled judgment while hiding it) or influence it improperly.",
        "<b>To the client</b>: loyalty; keep <b>confidences</b>; <b>no contingency fee</b> (no fee as a share of the result); account for the client's money; should not refuse a brief without special reason (<b>cab-rank</b> idea).",
        "<b>No advertising or soliciting work</b> (Rule 36) and <b>no touting</b>; fair dealing with the opponent; courtesy to colleagues.",
        "<b>Misconduct (s.35)</b>: a State Bar Council may <b>reprimand, suspend or remove</b> an advocate from the roll; appeal lies to the BCI. <b>V.C. Rangadurai v. D. Gopalan</b> (1979): cheating clients is a serious breach; misconduct was punished."
      ],
      cards: [
        { t: "Duties hook", tag: "hook", b: "<p><b>“C-C-O-C”</b> — Court, Client, Opponent, Colleagues. Ethics are the brakes of a fast car.</p>" }
      ],
      exam: ["Mention any three duties of an advocate towards the client.", "What is professional misconduct? What punishments can be given?"]
    },
    {
      id: "change", title: "A changing profession", sub: "Education, women, foreign lawyers", icon: "🌍", color: "#FF8A1F",
      quick: [
        "The <b>BCI regulates legal education</b> and recognises law colleges. The <b>5-year integrated LLB</b> began with <b>NLSIU Bengaluru (1987)</b>, the first National Law University; <b>CLAT</b> is used for NLU admissions.",
        "Women in law: <b>Cornelia Sorabji</b> — first woman to practise law in India; <b>Justice M. Fathima Beevi (1989)</b> — first woman judge of the Supreme Court.",
        "<b>BCI v. A.K. Balaji</b> (2018): foreign lawyers <b>cannot practise Indian law</b>; they may “<b>fly in, fly out</b>” for casual advice.",
        "<b>BCI Rules for Foreign Lawyers and Foreign Law Firms, 2022</b> (notified <b>March 2023</b>): on <b>reciprocity</b>, foreign lawyers may advise on <b>foreign law, international law and arbitration</b> only — <b>no appearances in Indian courts</b>.",
        "Technology (e-courts) and legal aid are also changing how lawyers work."
      ],
      cards: [
        { t: "Change hook", tag: "hook", b: "<p><b>NLSIU 1987 · Sorabji · Fathima Beevi 1989 · A.K. Balaji 2018 · Foreign Lawyers Rules 2022 (non-litigious).</b></p>" }
      ],
      exam: ["Can foreign lawyers practise in India?", "Write a note on legal education in India."]
    },
    {
      id: "review", title: "Advocate types at a glance", sub: "Advocate · Senior · AoR", icon: "🖤", color: "#E0457B",
      quick: [
        "<b>Advocate</b>: enrolled under <b>s.24</b>; may practise in all courts (<b>s.30</b>).",
        "<b>Senior advocate</b>: designated under <b>s.16</b>; appears with a junior or AoR; does not draft alone.",
        "<b>Advocate-on-Record</b>: passes the SC AoR exam; the only one who can <b>file</b> in the Supreme Court.",
        "<b>BCI vs State Bar Council</b>: standards, education and AIBE vs enrolment and first-level discipline. <b>s.29 vs s.30</b>: only advocates practise vs right to practise in all courts."
      ],
      cards: [
        { t: "Sections hook", tag: "hook", b: "<p><b>s.3 SBC · s.4 BCI · s.16 senior · s.24 enrol · s.29 only advocates · s.30 all courts · s.35 misconduct.</b></p>" }
      ],
      exam: ["Distinguish between the BCI and a State Bar Council.", "Distinguish between s.29 and s.30 of the Advocates Act."]
    }
  ],
  flashcards: [
    { k: "Act", c: "act", q: "Which Act created one class of advocates?", a: "Advocates Act, 1961." },
    { k: "Act", c: "act", q: "Section constituting the BCI?", a: "Section 4." },
    { k: "Act", c: "act", q: "Section constituting State Bar Councils?", a: "Section 3." },
    { k: "Act", c: "act", q: "Who enrols advocates?", a: "State Bar Councils." },
    { k: "Act", c: "act", q: "Ex officio member of the BCI?", a: "The Attorney General." },
    { k: "Enrol", c: "enrol", q: "Three conditions under s.24?", a: "Indian citizen, 21 years, recognised law degree." },
    { k: "Enrol", c: "enrol", q: "Exam needed to practise?", a: "All India Bar Examination (since 2010)." },
    { k: "Enrol", c: "enrol", q: "Right to practise in all courts — section?", a: "Section 30." },
    { k: "Senior", c: "senior", q: "Who designates senior advocates?", a: "The Supreme Court or a High Court (s.16)." },
    { k: "Senior", c: "senior", q: "Who alone can file in the Supreme Court?", a: "An Advocate-on-Record." },
    { k: "Senior", c: "senior", q: "Case setting the senior-designation process?", a: "Indira Jaising v. Supreme Court of India (2017)." },
    { k: "Ethics", c: "ethics", q: "Four duties of an advocate?", a: "To court, client, opponent, colleagues." },
    { k: "Ethics", c: "ethics", q: "Is a contingency fee allowed?", a: "No — a fee as a share of the result is barred." },
    { k: "Ethics", c: "ethics", q: "Can advocates advertise?", a: "No — Rule 36 bars advertising and soliciting." },
    { k: "Misconduct", c: "misconduct", q: "Punishments under s.35?", a: "Reprimand, suspension or removal from the roll." },
    { k: "Education", c: "edu", q: "First National Law University?", a: "NLSIU Bengaluru (1987)." },
    { k: "Education", c: "edu", q: "First woman Supreme Court judge?", a: "Justice M. Fathima Beevi (1989)." },
    { k: "Foreign", c: "foreign", q: "What may foreign lawyers do in India?", a: "Advise on foreign and international law and arbitration; no court appearances." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Eligible or not?",
      text: "<p>Riya, 20, an Indian citizen, has just finished a 5-year LLB. Sam, 24, a foreign citizen, holds an LLB from an Indian university.</p>",
      qs: [
        { q: "Can either be enrolled now under s.24? Give reasons.", m: 2, type: "Eligibility", c: "enrol", hint: "Citizen, 21, degree.", points: [{ p: "Riya — not yet: must have completed 21 years", m: 1, k: ["riya", "21", "age"] }, { p: "Sam — not eligible: must be an Indian citizen", m: 1, k: ["sam", "citizen"] }], structure: ["Two decisions."], model: "<p><b>Riya</b> cannot be enrolled yet — s.24 requires <b>21 years</b>. <b>Sam</b> is not eligible — s.24 requires <b>Indian citizenship</b>.</p>" },
        { q: "After enrolment, what exam must be cleared to practise?", m: 1, type: "AIBE", c: "enrol", hint: "All India.", points: [{ p: "All India Bar Examination", m: 1, k: ["aibe", "all india bar"] }], structure: ["One line."], model: "<p>The <b>All India Bar Examination</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Filing in the Supreme Court",
      text: "<p>A senior advocate wants to file a fresh petition in the Supreme Court alone, without anyone else.</p>",
      qs: [
        { q: "Can he? Who must file it?", m: 2, type: "Senior vs AoR", c: "senior", hint: "AoR.", points: [{ p: "No — a senior advocate does not file or draft alone", m: 1, k: ["no", "cannot"] }, { p: "Only an Advocate-on-Record can file in the SC", m: 1, k: ["advocate-on-record", "aor"] }], structure: ["Answer, who."], model: "<p><b>No.</b> A senior advocate (s.16) does not file or draft alone; <b>only an Advocate-on-Record</b> can file in the Supreme Court.</p>" },
        { q: "Under which section is a senior advocate designated?", m: 1, type: "Section", c: "senior", hint: "Sixteen.", points: [{ p: "Section 16", m: 1, k: ["16"] }], structure: ["One line."], model: "<p><b>Section 16</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "The overruled judgment",
      text: "<p>Advocate Karan cites a judgment he knows has been overruled and hides that fact from the judge to win his client's case.</p>",
      qs: [
        { q: "Is this misconduct? Explain the duty breached and the consequence.", m: 3, type: "Duty to court", c: "misconduct", hint: "Officer of the court.", points: [{ p: "Yes — misleading the court; breach of duty to the court (BCI Rules Part VI)", m: 1, k: ["mislead", "duty to the court", "court"] }, { p: "Advocate is an officer of the court; justice before winning", m: 1, k: ["officer of the court", "justice"] }, { p: "State Bar Council may reprimand, suspend or remove (s.35)", m: 1, k: ["35", "reprimand", "suspend", "remove"] }], structure: ["Breach, principle, punishment."], model: "<p><b>Yes.</b> Karan has <b>misled the court</b>, breaching his duty to the court under the BCI Rules, Part VI. An advocate is an <b>officer of the court</b>; justice comes before winning. Under <b>s.35</b>, the State Bar Council may <b>reprimand, suspend or remove</b> him from the roll.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "The overseas firm",
      text: "<p>A foreign law firm wants to (a) advise an Indian company on an overseas contract under foreign law, and (b) argue a property dispute in an Indian High Court.</p>",
      qs: [
        { q: "Which of these is allowed? Give the rule and a case.", m: 3, type: "Foreign lawyers", c: "foreign", hint: "Non-litigious.", points: [{ p: "(a) Allowed — foreign law advice under the BCI Foreign Lawyers Rules, 2022 (notified 2023), on reciprocity", m: 1, k: ["2022", "foreign law", "allowed"] }, { p: "(b) Not allowed — no appearance in Indian courts", m: 1, k: ["not allowed", "no appearance", "court"] }, { p: "BCI v. A.K. Balaji (2018): cannot practise Indian law; fly in, fly out only", m: 1, k: ["balaji", "fly in"] }], structure: ["Two decisions, case."], model: "<p>(a) <b>Allowed</b>: under the <b>BCI Rules for Foreign Lawyers, 2022</b> (notified March 2023), foreign lawyers may advise on foreign law, international law and arbitration, on reciprocity. (b) <b>Not allowed</b>: they cannot appear in Indian courts. In <b>BCI v. A.K. Balaji</b> (2018) the Supreme Court held that foreign lawyers cannot practise Indian law; they may only “fly in, fly out” for casual advice.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "100% success!",
      text: "<p>Advocate Zoya posts social-media ads promising “100% success” and agrees with a client to take half of whatever damages the court awards. A complaint is filed.</p>",
      qs: [
        { q: "Identify the misconduct and explain the procedure and punishment.", m: 3, type: "Misconduct", c: "misconduct", hint: "Rule 36; contingency fee; s.35.", points: [{ p: "Advertising/soliciting — barred by Rule 36", m: 1, k: ["advertis", "rule 36", "solicit"] }, { p: "Contingency fee (share of result) — barred", m: 1, k: ["contingency", "share", "half"] }, { p: "Complaint to State Bar Council; s.35 reprimand/suspend/remove; appeal to BCI", m: 1, k: ["35", "state bar council", "bci", "suspend"] }], structure: ["Two breaches, procedure."], model: "<p>(i) The ads are <b>advertising and soliciting</b> work, barred by <b>Rule 36</b> of the BCI Rules. (ii) Taking half the damages is a <b>contingency fee</b> — a fee as a share of the result — which is barred. The complaint goes to the <b>State Bar Council</b>, which may <b>reprimand, suspend or remove</b> her under <b>s.35</b>; an appeal lies to the BCI.</p>" }
      ]
    },
    {
      id: "c6", lvl: 3, title: "Quote the lines",
      text: "<p>A judge tells young lawyers: <i>\"your first loyalty is not to winning but to the court and to justice — you are part of how justice is done\"</i>. A law-school notice says: <i>\"the national body sets the standards of conduct, recognises law colleges and conducts the bar examination\"</i>.</p>",
      qs: [
        { q: "Identify the concept in each quote. Quote the lines and explain each.", m: 4, type: "Identify + quote + explain", c: "ethics", ans: "Advocate as an officer of the court (duty to the court); Bar Council of India (s.4, s.7)", keys: ["officer of the court", "duty to the court"], alt: "bar council of india",
          hint: "Officer of the court · national regulator.",
          points: [{ p: "<b>Advocate as officer of the court / duty to the court</b> identified, with the quote about loyalty", m: 1, k: ["officer of the court", "duty to the court"] }, { p: "Explanation: never mislead the court; duty to justice comes first; BCI Rules Part VI", m: 1, k: ["mislead", "part vi", "justice", "honesty"] }, { p: "<b>Bar Council of India</b> identified, with the quote about the national body", m: 1, k: ["bar council of india", "bci"] }, { p: "Explanation: s.4 Advocates Act 1961; s.7 functions — standards, legal education, AIBE, appeals", m: 1, k: ["s.4", "s.7", "1961", "aibe", "education"] }],
          structure: ["Quote 1: concept, quote, explanation.", "Quote 2: concept, quote, explanation."],
          model: "<p>(i) <b>Advocate as an officer of the court</b>: <i>\"your first loyalty is not to winning but to the court and to justice — you are part of how justice is done\"</i>. Under the <b>BCI Rules, Part VI</b>, an advocate must act with dignity and <b>never mislead the court</b>; duty to justice comes before winning.</p><p>(ii) <b>Bar Council of India</b>: <i>\"the national body sets the standards of conduct, recognises law colleges and conducts the bar examination\"</i>. The BCI is constituted under <b>s.4 of the Advocates Act, 1961</b>; under <b>s.7</b> it lays down conduct standards, promotes legal education, recognises universities, conducts the <b>AIBE</b> and hears disciplinary appeals.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "act", q: "The Bar Council of India is set up under:", o: ["s.4 Advocates Act", "s.3 Advocates Act", "s.24", "Art 124"], a: 0, hint: "Four.", why: "<b>s.4</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "enrol", q: "Eligibility for enrolment is laid down in:", o: ["s.24", "s.4", "s.16", "s.35"], a: 0, hint: "Twenty-four.", why: "<b>s.24</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "edu", q: "The first National Law University was:", o: ["NLSIU Bengaluru (1987)", "NLU Delhi", "NALSAR", "Faculty of Law, DU"], a: 0, hint: "Bengaluru.", why: "<b>NLSIU</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "misconduct", q: "Punishment for professional misconduct is under:", o: ["s.35", "s.24", "s.4", "s.16"], a: 0, hint: "Thirties.", why: "<b>s.35</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "senior", q: "Senior advocates are designated by:", o: ["The Supreme Court or a High Court", "The State Bar Council", "The Law Minister", "The President"], a: 0, hint: "s.16.", why: "<b>SC or HC</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "edu", q: "The first woman judge of the Supreme Court was:", o: ["Justice M. Fathima Beevi", "Cornelia Sorabji", "Indira Jaising", "Leila Seth"], a: 0, hint: "1989.", why: "<b>Fathima Beevi</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "foreign", q: "In BCI v. A.K. Balaji (2018), the Supreme Court held that foreign lawyers:", o: ["Cannot practise Indian law but may fly in, fly out for casual advice", "Can argue in all Indian courts", "Can become judges", "Must enrol under s.24"], a: 0, hint: "Fly in, fly out.", why: "<b>No Indian-law practice</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "ethics", q: "A fee calculated as a share of the amount the client wins is:", o: ["A contingency fee — not allowed", "Allowed for senior advocates", "Required by the BCI", "Fair dealing"], a: 0, hint: "Share of result.", why: "<b>Contingency fee</b> — barred." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "foreign", q: "A foreign law firm can argue cases in Indian High Courts under the 2022 BCI Rules.", r: "The 2022 Rules allow foreign lawyers to practise only foreign law, international law and arbitration.", a: 3, hint: "Non-litigious.", why: "A is false; R is true." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "ethics", q: "An advocate must not mislead the court.", r: "An advocate is an officer of the court.", a: 0, hint: "Duty to court.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "act", q: "The Bar Council of India enrols advocates directly.", r: "State Bar Councils maintain the roll of advocates.", a: 3, hint: "Who enrols.", why: "A is false (State Bar Councils enrol); R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "enrol", q: "A person must have completed 21 years to be enrolled.", a: true, hint: "s.24.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "ethics", q: "Advocates may advertise their services on social media.", a: false, hint: "Rule 36.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "senior", q: "Only an Advocate-on-Record can file cases in the Supreme Court.", a: true, hint: "AoR.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "act", q: "Match the section of the Advocates Act with its subject.", pairs: [["s.4", "Bar Council of India"], ["s.24", "Eligibility for enrolment"], ["s.16", "Senior advocates"], ["s.35", "Punishment for misconduct"]], hint: "Sections.", why: "Key sections." },
    { id: "q16", t: "match", d: "M", m: 4, c: "ethics", q: "Match the duty with an example.", pairs: [["Duty to court", "Not citing an overruled case as good law"], ["Duty to client", "Keeping the client's secrets"], ["Duty to opponent", "Dealing fairly with the other side"], ["Duty to colleagues", "Courtesy and no touting"]], hint: "C-C-O-C.", why: "Four duties." },
    { id: "q17", t: "match", d: "M", m: 4, c: "edu", q: "Match the milestone with its year.", pairs: [["Advocates Act", "1961"], ["NLSIU Bengaluru", "1987"], ["Fathima Beevi to the SC", "1989"], ["AIBE begins", "2010"]], hint: "Timeline.", why: "Milestones." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "act", q: "The Advocates Act was passed in ______.", acc: ["1961"], hint: "Early 1960s.", why: "<b>1961</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "enrol", q: "Under s.______, advocates may practise in all courts in India.", acc: ["30"], hint: "Thirty.", why: "<b>s.30</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "edu", q: "______ Sorabji was the first woman to practise law in India.", acc: ["cornelia"], hint: "C…", why: "<b>Cornelia</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "foreign", q: "The BCI Foreign Lawyers Rules were notified in March ______.", acc: ["2023"], hint: "Year after 2022.", why: "<b>2023</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "enrol", q: "Expand AIBE.", acc: ["all india bar examination", "all india bar exam"], hint: "All India…", why: "<b>All India Bar Examination</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "act", q: "Which body enrols an advocate?", acc: ["state bar council", "the state bar council", "state bar councils"], hint: "State level.", why: "The <b>State Bar Council</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "ethics", q: "Mention any three duties of an advocate towards the client.", hint: "Loyalty, secrecy, money, fee.", why: "", points: [{ p: "Loyalty — represent fearlessly within the law", m: 1, k: ["loyal", "fearless"] }, { p: "Keep client confidences", m: 1, k: ["confiden", "secret"] }, { p: "Account for client's money; no contingency fee; not refuse brief without reason", m: 1, k: ["account", "money", "contingency", "refuse"] }], model: "<p>(i) <b>Loyalty</b>: represent the client fearlessly, within the law.</p><p>(ii) <b>Confidentiality</b>: keep the client's secrets.</p><p>(iii) <b>Money and fees</b>: account for the client's money and take <b>no contingency fee</b>; do not refuse a brief without special reason.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "act", q: "Distinguish between the Bar Council of India and a State Bar Council.", hint: "Level, section, functions.", why: "", points: [{ p: "BCI national (s.4) vs SBC state level (s.3)", m: 1, k: ["national", "s.4", "s.3", "state"] }, { p: "BCI: standards, legal education, AIBE (s.7)", m: 1, k: ["standards", "education", "aibe"] }, { p: "SBC: enrols advocates, maintains roll, first-level discipline (s.6); appeal to BCI", m: 1, k: ["enrol", "roll", "discipline"] }], model: "<p>(i) <b>Level</b>: the BCI is national (s.4); each State Bar Council works at State level (s.3).</p><p>(ii) <b>BCI functions</b> (s.7): standards of conduct, legal education, recognition of universities, AIBE, appellate discipline.</p><p>(iii) <b>SBC functions</b> (s.6): enrols advocates, maintains the roll and decides misconduct cases first; appeals go to the BCI.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "act", q: "Explain the functions of the Bar Council of India.", hint: "s.7.", why: "", points: [{ p: "Lays down standards of professional conduct and etiquette", m: 1, k: ["standards", "conduct"] }, { p: "Promotes and regulates legal education; recognises universities", m: 1, k: ["education", "universit"] }, { p: "Conducts the AIBE", m: 1, k: ["aibe"] }, { p: "Hears disciplinary appeals from State Bar Councils", m: 1, k: ["appeal", "disciplinary"] }], model: "<p>(i) Lays down <b>standards of professional conduct</b> and etiquette (BCI Rules, Part VI).</p><p>(ii) Promotes <b>legal education</b> and <b>recognises universities</b> whose degrees qualify for enrolment.</p><p>(iii) Conducts the <b>All India Bar Examination</b>.</p><p>(iv) Hears <b>disciplinary appeals</b> from State Bar Councils (s.7 functions).</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "foreign", q: "Can foreign lawyers practise in India? Explain with the case and Rules.", hint: "A.K. Balaji; 2022 Rules.", why: "", points: [{ p: "Only Indian citizens enrolled under s.24 can practise Indian law (s.29)", m: 1, k: ["s.29", "s.24", "citizen"] }, { p: "BCI v. A.K. Balaji (2018): no Indian-law practice; fly in, fly out", m: 1, k: ["balaji", "fly in"] }, { p: "BCI Foreign Lawyers Rules, 2022 (notified 2023): foreign/international law, arbitration; reciprocity", m: 1, k: ["2022", "2023", "reciprocity", "arbitration"] }, { p: "No appearance in Indian courts — non-litigious only", m: 1, k: ["no appearance", "non-litigious", "court"] }], model: "<p>(i) Only advocates enrolled under <b>s.24</b> (Indian citizens) may practise law in India (<b>s.29</b>).</p><p>(ii) In <b>BCI v. A.K. Balaji</b> (2018) the Supreme Court held that foreign lawyers <b>cannot practise Indian law</b>; they may only “fly in, fly out” for casual advice.</p><p>(iii) The <b>BCI Rules for Foreign Lawyers, 2022</b> (notified March 2023) allow them, on <b>reciprocity</b>, to advise on <b>foreign law, international law and arbitration</b>.</p><p>(iv) They <b>cannot appear in Indian courts</b> — their work is non-litigious only.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "misconduct", q: "What is professional misconduct? Explain the duties of an advocate and the punishment for breach.", hint: "C-C-O-C + s.35.", why: "", points: [{ p: "Meaning: conduct unworthy of an advocate", m: 1, k: ["unworthy", "conduct"] }, { p: "Duty to court: dignity, not mislead", m: 1, k: ["court", "mislead"] }, { p: "Duty to client: loyalty, confidentiality, no contingency fee", m: 1, k: ["client", "confiden", "contingency"] }, { p: "Duties to opponent and colleagues; no advertising (Rule 36), no touting", m: 1, k: ["opponent", "colleague", "advertis", "rule 36"] }, { p: "s.35: State Bar Council may reprimand, suspend or remove; appeal to BCI", m: 1, k: ["35", "reprimand", "suspend", "remove"] }, { p: "V.C. Rangadurai v. D. Gopalan (1979): cheating clients punished", m: 1, k: ["rangadurai"] }], model: "<p><b>Professional misconduct</b> is conduct unworthy of an advocate. The BCI Rules, Part VI set out four duties (<b>C-C-O-C</b>):</p><p>(i) <b>Court</b>: act with dignity; never mislead the court or influence it improperly.</p><p>(ii) <b>Client</b>: loyalty, confidentiality, accounting for money, <b>no contingency fee</b>; do not refuse a brief without special reason.</p><p>(iii) <b>Opponent</b>: fair dealing. (iv) <b>Colleagues</b>: courtesy; <b>no advertising or soliciting</b> (Rule 36) and no touting.</p><p><b>Punishment</b>: under <b>s.35</b>, the State Bar Council may <b>reprimand, suspend or remove</b> the advocate from the roll; an appeal lies to the BCI. In <b>V.C. Rangadurai v. D. Gopalan</b> (1979), cheating clients was treated as a serious breach and punished.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "ethics", q: "An advocate refuses a brief only because the client belongs to an unpopular group. This goes against the:", o: ["Cab-rank idea", "Fly-in-fly-out rule", "Basic structure", "Contingency rule"], a: 0, hint: "Take the next brief.", why: "The <b>cab-rank</b> idea — do not refuse without special reason." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "enrol", q: "Arjun was born on 10 March 2005 and completed his LLB in May 2026. The earliest date he meets the s.24 age condition is:", o: ["10 March 2026", "May 2026", "10 March 2023", "10 March 2027"], a: 0, hint: "Born 2005 + 21.", why: "2005 + 21 = <b>10 March 2026</b> — he already meets it when he graduates." },
    { id: "q31", t: "case", d: "E", m: 1, c: "senior", passage: "A senior lawyer challenged the opaque way senior advocates were designated. The Supreme Court set up a Permanent Committee and points-based guidelines, later refined.", q: "Which case is this?", o: ["Indira Jaising v. Supreme Court of India (2017)", "BCI v. A.K. Balaji (2018)", "V.C. Rangadurai v. D. Gopalan (1979)", "Kesavananda Bharati (1973)"], a: 0, hint: "2017.", why: "<b>Indira Jaising</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "senior", passage: "Same case.", q: "Under which section are senior advocates designated?", o: ["s.16", "s.24", "s.30", "s.35"], a: 0, hint: "Sixteen.", why: "<b>s.16</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "senior", passage: "Same case.", q: "What can a senior advocate NOT do alone?", o: ["File a vakalatnama or draft pleadings", "Argue in court", "Advise clients", "Appear in the Supreme Court"], a: 0, hint: "Needs a junior/AoR.", why: "No <b>filing or drafting alone</b>." },
    { id: "q34", t: "st2", d: "E", m: 1, c: "act", q: "Read the statements about the Advocates Act.", s1: "It created one class of legal practitioners called advocates.", s2: "State Bar Councils enrol advocates.", a: 0, hint: "Basics.", why: "Both are true." },
    { id: "q35", t: "st2", d: "M", m: 1, c: "ethics", q: "Read the statements about ethics.", s1: "Advocates may take half the damages as their fee.", s2: "Advocates may promise “100% success” in ads.", a: 1, hint: "Contingency; Rule 36.", why: "Both are false." },
    { id: "q36", t: "st2", d: "C", m: 1, c: "foreign", q: "Read the statements about foreign lawyers.", s1: "Foreign lawyers can appear in Indian courts after 2023.", s2: "The 2022 Rules work on reciprocity.", a: 3, hint: "Non-litigious.", why: "Statement I is false. Statement II is true." },
    { id: "q37", t: "seq", d: "M", m: 1, c: "enrol", q: "Arrange the path to becoming a senior advocate.", items: ["Law degree", "Enrolment with a State Bar Council (s.24)", "Clear the AIBE", "Practise in courts (s.30)", "Designation as senior advocate (s.16)"], hint: "Degree first.", why: "Degree → enrolment → AIBE → practice → senior." },
    { id: "q38", t: "seq", d: "C", m: 1, c: "act", q: "Arrange the history of the profession's laws.", items: ["Legal Practitioners Act", "Indian Bar Councils Act", "All India Bar Committee report", "Advocates Act"], hint: "1879 → 1961.", why: "1879, 1926, 1951, 1961." },
    { id: "q39", t: "pic", d: "E", m: 1, c: "ethics", svg: `<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="An advocate in a black coat stands at the centre. Four arrows point outward to four labelled boxes: W (judge's bench), X (a client with a locked file), Y (the opposing lawyer), Z (fellow lawyers)."><rect width="560" height="240" fill="#f6f8ff"/><circle cx="280" cy="95" r="22" fill="#ffccbc" stroke="#333" stroke-width="2"/><path d="M250 120 L310 120 L320 200 L240 200 Z" fill="#212121" stroke="#333" stroke-width="2"/><path d="M272 120 L280 140 L288 120" fill="#fff" stroke="#333"/><g stroke="#333" stroke-width="2.5"><line x1="245" y1="110" x2="150" y2="60"/><line x1="315" y1="110" x2="410" y2="60"/><line x1="245" y1="170" x2="150" y2="200"/><line x1="315" y1="170" x2="410" y2="200"/></g><g stroke="#333" stroke-width="2" fill="#fff"><rect x="40" y="30" width="110" height="50" rx="8"/><rect x="410" y="30" width="110" height="50" rx="8"/><rect x="40" y="180" width="110" height="50" rx="8"/><rect x="410" y="180" width="110" height="50" rx="8"/></g><g font-family="Arial" font-size="13" font-weight="800" text-anchor="middle"><text x="95" y="52">W ⚖️</text><text x="95" y="70" font-size="10" font-weight="600">bench</text><text x="465" y="52">X 🔒</text><text x="465" y="70" font-size="10" font-weight="600">client file</text><text x="95" y="202">Y 🧑‍💼</text><text x="95" y="220" font-size="10" font-weight="600">other side</text><text x="465" y="202">Z 👥</text><text x="465" y="220" font-size="10" font-weight="600">fellow lawyers</text></g></svg>`, cap: "One advocate, four directions", q: "What do the four arrows represent?", o: ["Duties to court, client, opponent and colleagues", "Four Bar Councils", "Four courts of appeal", "Four kinds of fees"], a: 0, hint: "C-C-O-C.", why: "The four <b>duties</b> of an advocate." },
    { id: "q40", t: "pic", d: "M", m: 1, c: "foreign", svg: `<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A foreign lawyer with a briefcase. A green path leads to an office labelled Advice on foreign law and arbitration. A red path to a courtroom is blocked by a barrier."><rect width="560" height="240" fill="#f6f8ff"/><circle cx="90" cy="100" r="18" fill="#ffccbc" stroke="#333" stroke-width="2"/><path d="M72 120 L108 120 L112 180 L68 180 Z" fill="#3949ab" stroke="#333" stroke-width="2"/><rect x="110" y="150" width="28" height="20" rx="3" fill="#8d6e63" stroke="#333"/><text x="90" y="80" font-size="20" text-anchor="middle">✈️</text><path d="M140 130 Q260 40 380 60" stroke="#1a7f37" stroke-width="6" fill="none"/><path d="M140 160 Q260 220 380 190" stroke="#c62828" stroke-width="6" fill="none"/><rect x="380" y="30" width="160" height="60" rx="8" fill="#e8f5e9" stroke="#333" stroke-width="2"/><g font-family="Arial" font-size="12" font-weight="700" text-anchor="middle"><text x="460" y="55">Advice: foreign law,</text><text x="460" y="72">arbitration</text></g><rect x="380" y="160" width="160" height="60" rx="8" fill="#ffebee" stroke="#333" stroke-width="2"/><text x="460" y="195" font-family="Arial" font-size="13" font-weight="800" text-anchor="middle">Indian courtroom</text><g transform="translate(330 178)"><rect width="40" height="12" fill="#fff" stroke="#c62828" stroke-width="2"/><path d="M5 0 L15 12 M20 0 L30 12" stroke="#c62828" stroke-width="3"/></g></svg>`, cap: "Two paths for a visiting lawyer", q: "Which rule does the picture show?", o: ["Foreign lawyers may give non-litigious advice but cannot appear in Indian courts", "Foreign lawyers may argue any case", "Foreign lawyers must clear CLAT", "Foreign lawyers can become senior advocates"], a: 0, hint: "2022 Rules.", why: "Under the <b>2022 Rules</b> and A.K. Balaji, work is <b>non-litigious</b> only." },
    { id: "q41", t: "mcq", d: "M", m: 1, c: "misconduct", q: "Which of these are professional misconduct?", list: ["Advertising for clients", "Taking a share of the damages as fee", "Keeping a client's secrets", "Hiding an overruled judgment from the court"], o: ["(i), (ii) and (iv)", "(i) and (iii)", "(iii) only", "All of these"], a: 0, hint: "Secrecy is a duty.", why: "Keeping secrets is a <b>duty</b>, not misconduct." },
    { id: "q42", t: "mcq", d: "C", m: 1, c: "enrol", q: "Which of the following is <b>NOT</b> a condition for enrolment under s.24?", o: ["Practice in a senior's chamber for five years", "Indian citizenship", "Completion of 21 years", "Recognised law degree"], a: 0, hint: "Three conditions only.", why: "No five-year chamber practice is required." },
    { id: "q43", t: "sa4", d: "M", m: 4, any: 4, c: "edu", q: "Explain any four changes in the legal profession and legal education in India.", hint: "NLUs, women, AIBE, foreign lawyers, senior designation.", why: "", points: [{ p: "5-year LLB and NLUs — NLSIU 1987; CLAT", m: 1, k: ["nlsiu", "1987", "clat", "nlu"] }, { p: "Women in law — Sorabji; Fathima Beevi (1989)", m: 1, k: ["sorabji", "fathima"] }, { p: "AIBE since 2010", m: 1, k: ["aibe", "2010"] }, { p: "Foreign lawyers allowed in non-litigious work (2022 Rules, 2023)", m: 1, k: ["foreign", "2022", "2023"] }, { p: "Transparent senior designation — Indira Jaising (2017)", m: 1, k: ["jaising", "senior"] }, { p: "Technology — e-courts, legal aid", m: 1, k: ["e-court", "technology", "legal aid"] }], model: "<p>(i) <b>NLUs</b>: the 5-year integrated LLB began with <b>NLSIU Bengaluru (1987)</b>; CLAT is used for NLU admissions.</p><p>(ii) <b>Women in law</b>: Cornelia Sorabji was the first woman to practise; Justice <b>M. Fathima Beevi</b> became the first woman SC judge in 1989.</p><p>(iii) <b>AIBE</b>: since 2010, new advocates must clear it to practise.</p><p>(iv) <b>Foreign lawyers</b>: the BCI Rules, 2022 (notified 2023) allow non-litigious work on reciprocity. (Also: transparent senior designation after Indira Jaising, 2017; e-courts.)</p>" }
  ],
  find: {
    mcq: [
      { s: "One class: advocates.", o: ["Advocates Act, 1961", "Legal Practitioners Act, 1879", "Bar Councils Act, 1926", "BNSS"], a: 0, c: "act", d: "E", why: "<b>1961 Act</b>." },
      { s: "National regulator of advocates.", o: ["Bar Council of India", "State Bar Council", "Supreme Court", "Law Commission"], a: 0, c: "act", d: "M", why: "<b>BCI</b>." },
      { s: "Admits a new advocate to the roll.", o: ["State Bar Council", "BCI", "Chief Justice", "NLSIU"], a: 0, c: "act", d: "M", why: "<b>SBC</b>." },
      { s: "Citizen, 21, law degree.", o: ["s.24 eligibility", "s.16", "s.35", "s.4"], a: 0, c: "enrol", d: "E", why: "<b>s.24</b>." },
      { s: "Right to practise in every court.", o: ["s.30", "s.29", "s.16", "Art 141"], a: 0, c: "enrol", d: "C", why: "<b>s.30</b>." },
      { s: "Exam after enrolment.", o: ["AIBE", "CLAT", "UPSC", "AoR exam"], a: 0, c: "enrol", d: "E", why: "<b>AIBE</b>." },
      { s: "Designated by a High Court for excellence.", o: ["Senior advocate", "Advocate-on-Record", "Public Prosecutor", "Advocate General"], a: 0, c: "senior", d: "E", why: "<b>s.16</b>." },
      { s: "Only one allowed to file in the SC.", o: ["Advocate-on-Record", "Senior advocate", "Solicitor General", "Junior"], a: 0, c: "senior", d: "M", why: "<b>AoR</b>." },
      { s: "Do not mislead the judge.", o: ["Duty to the court", "Duty to colleagues", "Duty to opponent", "Cab-rank"], a: 0, c: "ethics", d: "E", why: "<b>Court</b>." },
      { s: "Client's secrets kept safe.", o: ["Duty to the client", "Duty to court", "Advertising", "Touting"], a: 0, c: "ethics", d: "M", why: "<b>Client</b>." },
      { s: "Take the next brief offered.", o: ["Cab-rank idea", "Contingency fee", "Fly in fly out", "Reciprocity"], a: 0, c: "ethics", d: "C", why: "<b>Cab-rank</b>." },
      { s: "Billboard: “Best lawyer, call now!”", o: ["Advertising — misconduct", "Allowed", "Fair dealing", "Duty to client"], a: 0, c: "misconduct", d: "E", why: "<b>Rule 36</b>." },
      { s: "Bar Council suspends an advocate.", o: ["s.35 punishment", "s.24", "s.30", "s.4"], a: 0, c: "misconduct", d: "M", why: "<b>s.35</b>." },
      { s: "Five-year LLB pioneer, 1987.", o: ["NLSIU Bengaluru", "DU Faculty of Law", "NLU Delhi", "NALSAR"], a: 0, c: "edu", d: "E", why: "<b>NLSIU</b>." },
      { s: "First woman Supreme Court judge.", o: ["Fathima Beevi", "Cornelia Sorabji", "Indira Jaising", "Leila Seth"], a: 0, c: "edu", d: "M", why: "<b>1989</b>." },
      { s: "Foreign lawyer flies in for casual advice.", o: ["Allowed — A.K. Balaji", "Banned totally", "Must enrol", "Becomes AoR"], a: 0, c: "foreign", d: "M", why: "<b>Fly in, fly out</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Section 4.", "Advocates Act and Bar Councils", "act"], ["Citizen, 21, degree.", "Enrolment and right to practise", "enrol"], ["Section 16.", "Senior advocates and AoRs", "senior"], ["C-C-O-C.", "Duties of an advocate", "ethics"], ["Section 35.", "Professional misconduct", "misconduct"], ["A.K. Balaji.", "Foreign lawyers", "foreign"]] }
    ],
    wrong: [
      { stmts: ["BCI is under s.4.", "SBCs enrol advocates.", "The BCI is a government ministry.", "AG is ex officio BCI member."], a: 2, c: "act", why: "The BCI is a <b>statutory body of advocates</b>." },
      { stmts: ["Age 21 needed.", "Indian citizenship needed.", "Five years' chamber practice needed.", "Law degree needed."], a: 2, c: "enrol", why: "No such condition." },
      { stmts: ["No advertising.", "No contingency fee.", "Clients' secrets may be shared freely.", "Do not mislead the court."], a: 2, c: "ethics", why: "Confidences must be <b>kept</b>." }
    ],
    para: [
      { target: "Professional misconduct", c: "misconduct", sents: ["The bar room was noisy.", "The State Bar Council suspended the lawyer for six months after he kept a client's settlement money.", "Tea was cheap.", "Files piled up."], a: 1, why: "<b>s.35</b>." },
      { target: "Senior advocates and AoRs", c: "senior", sents: ["The corridor was long.", "The senior counsel argued the case, but the petition itself had been filed by an Advocate-on-Record.", "Fans whirred.", "It was noon."], a: 1, why: "<b>Senior + AoR</b>." },
      { target: "Foreign lawyers", c: "foreign", sents: ["The office had glass walls.", "The London firm advised on English contract law and international arbitration but sent no one to argue in Indian courts.", "Coffee was strong.", "Phones rang."], a: 1, why: "<b>Non-litigious</b>." }
    ],
    explain: [
      { s: "An advocate cannot mislead the judge even to win.", o: ["He is an officer of the court", "Judges dislike lawyers", "Fees are fixed", "Courts are private"], a: 0, c: "ethics", why: "<b>Duty to court</b>." },
      { s: "A 20-year-old LLB graduate was not enrolled.", o: ["s.24 needs 21 years", "No degree", "Not a citizen", "No AIBE"], a: 0, c: "enrol", why: "<b>Age</b>." },
      { s: "A foreign firm was stopped from arguing in court.", o: ["Rules allow only non-litigious work", "Courts are closed", "It was an AoR", "It had no degree"], a: 0, c: "foreign", why: "<b>2022 Rules</b>." },
      { s: "An advocate's online ads led to a complaint.", o: ["Advertising is barred (Rule 36)", "Ads cost money", "Ads need a licence", "Only seniors may advertise"], a: 0, c: "misconduct", why: "<b>Rule 36</b>." }
    ]
  },
  anims: [
    { id: "a1", t: "The black coat", icon: "🖤", scenes: [
      { k: "title", h: "Legal Profession", sub: "Advocates Act, 1961", say: "An advocate is the client's voice and an officer of the court." },
      { k: "compare", h: "Who regulates?", left: { h: "Bar Council of India", items: ["s.4 · national", "Standards, education", "AIBE, appeals"] }, right: { h: "State Bar Council", items: ["s.3 · state", "Enrols advocates", "First discipline"] }, say: "The BCI sets standards; State Bar Councils enrol and discipline." } ] },
    { id: "a2", t: "Path to the Bar", icon: "🎓", scenes: [
      { k: "flow", h: "Becoming an advocate", items: [{ t: "Law degree" }, { t: "Enrol", s: "s.24 · citizen, 21" }, { t: "AIBE" }, { t: "Practise", s: "s.30 · all courts" }, { t: "Senior", s: "s.16" }], say: "From law degree to enrolment, the bar exam, practice and perhaps senior designation." } ] },
    { id: "a3", t: "Four duties", icon: "⚖️", scenes: [
      { k: "hub", h: "C-C-O-C", center: "Advocate", items: [{ t: "Court · honesty" }, { t: "Client · loyalty, secrecy" }, { t: "Opponent · fairness" }, { t: "Colleagues · courtesy" }], say: "Every advocate owes duties to the court, client, opponent and colleagues." },
      { k: "quote", h: "No advertising.<br>No share of the winnings.", icon: "🚫", say: "Advertising and contingency fees are professional misconduct, punishable under section 35." } ] },
    { id: "a4", t: "Misconduct", icon: "🕴️", scenes: [
      { k: "pyramid", h: "Section 35 punishments", items: [{ t: "Removal from the roll", s: "most serious" }, { t: "Suspension" }, { t: "Reprimand", s: "least serious" }], say: "A State Bar Council may reprimand, suspend or remove an advocate; appeals go to the BCI." } ] },
    { id: "a5", t: "A changing profession", icon: "🌍", scenes: [
      { k: "bullets", h: "Milestones", items: [{ i: "📜", t: "Advocates Act", s: "1961" }, { i: "🏫", t: "NLSIU Bengaluru", s: "1987" }, { i: "👩‍⚖️", t: "Fathima Beevi", s: "1989" }, { i: "📝", t: "AIBE", s: "2010" }, { i: "🌐", t: "Foreign Lawyers Rules", s: "2022 · notified 2023" }], say: "More law universities, more women, a bar exam, and a careful opening to foreign lawyers." } ] }
  ]
});
