/* Printable packs · Class XII Legal Studies · Unit 8 Legal Services. Original questions. */
module.exports = ({ T, PR }) => ({
num: "8", unit: "Unit", subject: "Legal Studies", title: "Legal Services",
...PR.theory,
passMeta: "Free printable CBSE Class XII Legal Studies Legal Services pack for weak students: free legal aid, Art 39A, Legal Services Authorities Act 1987, NALSA, SLSA, DLSA, who is eligible, Lok Adalats, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Legal Studies Legal Services pack for full marks: Art 39A, 21 and 22(1), LSA Act eligibility (s.12), NALSA structure and functions, landmark cases on legal aid, traps and HOTS questions with answer key.",
passCard: "For students who find Legal Studies hard: about 4 pages. Free legal aid, the LSA Act, NALSA to taluk committees, who is eligible and Lok Adalats as clue tables, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: constitutional basis of legal aid, s.12 eligibility, NALSA structure and functions, landmark cases, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.theoryPass,
  pages: 4,
  lead: "Questions ask <b>who is entitled to free legal aid</b>, the <b>structure of legal services authorities</b>, and the <b>constitutional basis</b>. Learn the tables.",
  topics: [
    { h: "Constitutional basis", html: T(["Article", "What it says"], [
        ["Art 39A", "State shall secure equal justice and free legal aid (DPSP, added by 42nd Amendment 1976)"],
        ["Art 21", "Right to life and liberty includes free legal aid and speedy trial (courts)"],
        ["Art 22(1)", "Arrested person's right to consult a lawyer"],
        ["Art 14", "Equality before law"]
      ]) },
    { h: "Who is entitled? (s.12, LSA Act)", html: T(["Category", "Example"], [
        ["SC / ST member", "Any member of a Scheduled Caste or Tribe"],
        ["Victim of trafficking or begar", "Forced labour victim"],
        ["Woman or child", "Any woman or child"],
        ["Person with disability or mental illness", "—"],
        ["Victim of disaster, ethnic violence, caste atrocity", "Flood, riot victims"],
        ["Industrial workman", "—"],
        ["Person in custody", "Including protective homes, juvenile homes"],
        ["Low income", "Below the limit set by the government"]
      ]) },
    { h: "Structure", html: T(["Level", "Authority", "Head"], [
        ["National", "NALSA", "Patron-in-chief: CJI; Executive Chairman: senior-most SC judge after CJI"],
        ["State", "SLSA", "Patron-in-chief: HC Chief Justice; Executive Chairman: senior HC judge"],
        ["District", "DLSA", "District Judge"],
        ["Taluk", "Taluk Legal Services Committee", "Senior civil judge"],
        ["Supreme Court / High Court", "SCLSC / HCLSC", "Sitting judges"]
      ]) },
    { h: "Functions of NALSA", html: T(["Function", "Example"], [
        ["Free legal aid", "Lawyer, court fees, documents"],
        ["Lok Adalats", "Settle disputes by compromise"],
        ["Legal awareness", "Camps, literacy programmes"],
        ["Schemes", "Victim compensation, legal aid clinics, para-legal volunteers"]
      ]) }
  ],
  facts: [
    "The <b>Legal Services Authorities Act</b> was passed in <b>1987</b> and came into force on <b>9 November 1995</b> (National Legal Services Day).",
    "<b>Hussainara Khatoon v State of Bihar</b> (1979): speedy trial and free legal aid are part of Art 21.",
    "<b>M.H. Hoskot v State of Maharashtra</b> (1978): free legal aid for an appeal is part of a fair procedure.",
    "<b>Khatri v State of Bihar</b> (1981): the State must give free legal aid from the first production before a magistrate.",
    "Legal aid covers advice, representation, court fees, and drafting documents."
  ],
  solved: [
    { t: "Solved 1 · Eligibility", m: 3, c: "A woman with a monthly income of ₹1 lakh needs a lawyer in a property case.",
      q: "Is she entitled to free legal aid?",
      a: ["<b>Yes.</b> Under <b>s.12(c)</b> of the LSA Act, every <b>woman</b> is entitled, <span class=\"mk\">(2)</span>", "whatever her income. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Undertrial", m: 3, c: "An undertrial has been in jail for three years because he cannot afford a lawyer.",
      q: "Which case and right support him?",
      a: ["<b>Hussainara Khatoon v State of Bihar</b> (1979): the rights to <b>speedy trial</b> and <b>free legal aid</b> are part of <b>Art 21</b>. <span class=\"mk\">(2)</span>", "As a person in custody he is also entitled under s.12(g). <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Structure", m: 3, c: "A villager wants free legal advice. Which body is closest to him?",
      q: "Name it and its head.",
      a: ["The <b>Taluk Legal Services Committee</b>, <span class=\"mk\">(1½)</span>", "headed by a <b>senior civil judge</b>; above it is the DLSA headed by the District Judge. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 4 · Legal aid (6 marks)", m: 6, c: "A tribal labourer is falsely accused of theft and cannot afford a lawyer.",
      q: "Explain his entitlement to legal aid, the authority he can approach, and three forms of help.",
      a: ["Entitled as a member of a <b>Scheduled Tribe</b> (s.12(a)) and possibly as a person in custody; backed by <b>Art 39A and 21</b>. <span class=\"mk\">(2)</span>",
        "Approach the <b>DLSA</b> or Taluk Committee (or the legal aid clinic in jail). <span class=\"mk\">(1)</span>",
        "Help: <b>free lawyer</b>; payment of <b>court fees and costs</b>; <b>drafting</b> of documents and copies of judgments; legal advice. <span class=\"mk\">(3)</span>"] }
  ],
  mcq: [
    "Free legal aid is a Directive Principle under: (a) Art 21 (b) Art 39A (c) Art 51A (d) Art 32",
    "The patron-in-chief of NALSA is the: (a) President (b) Law Minister (c) Chief Justice of India (d) Attorney General",
    "National Legal Services Day is on: (a) 26 Nov (b) 9 Nov (c) 10 Dec (d) 15 Aug",
    "Who is NOT automatically entitled to free legal aid? (a) A child (b) A woman (c) An SC member (d) A rich businessman"
  ],
  practice: [
    { t: "P1 · Art 39A", m: 3, c: "Explain Art 39A and when it was added.", n: 3 },
    { t: "P2 · DLSA", m: 3, c: "State three functions of a District Legal Services Authority.", n: 3 },
    { t: "P3 · Para-legal volunteers", m: 3, c: "Who are para-legal volunteers and what do they do?", n: 3 },
    { t: "P4 · Hoskot", m: 3, c: "What did the Supreme Court hold in M.H. Hoskot (1978)?", n: 3 },
    { t: "P5 · Eligibility (6 marks)", m: 6, c: "Explain the persons entitled to free legal services under s.12 of the LSA Act.", n: 8 }
  ],
  key: [
    "<b>P1</b> State shall ensure the legal system promotes justice on equal opportunity and provide free legal aid so no citizen is denied justice for economic or other disabilities; added by the 42nd Amendment, 1976.",
    "<b>P2</b> Coordinate taluk committees; organise Lok Adalats; provide legal aid; run legal awareness camps; run jail legal aid clinics.",
    "<b>P3</b> Trained community volunteers who spread legal awareness and connect people with legal services authorities.",
    "<b>P4</b> A prisoner's right to a copy of the judgment and to free legal help for appeal is part of a fair procedure under Art 21.",
    "<b>P5</b> SC/ST; trafficking/begar victims; women and children; persons with disability; disaster/violence victims; industrial workmen; persons in custody; low income.",
    "<b>MCQs</b> 1 (b) · 2 (c) · 3 (b) · 4 (d)"
  ]
},
top: {
  weightNote: "Based on the CBSE Legal Studies sample papers (2023-24 to 2026-27), recent board papers and the syllabus. Legal Services carries about 8 marks.",
  weights: [
    ["Who is entitled (s.12)", "★★★", "Saying women need low income too"],
    ["NALSA, SLSA, DLSA structure", "★★★", "Wrong heads"],
    ["Constitutional basis (Art 39A, 21, 22)", "★★★", "Calling 39A a fundamental right"],
    ["Landmark cases on legal aid", "★★", "No case names"],
    ["Lok Adalats and awareness schemes", "★★", "Vague functions"]
  ],
  defs: [
    "<b>Legal aid:</b> free legal services (advice, representation, court costs) to persons who cannot afford them.",
    "<b>NALSA:</b> National Legal Services Authority, the apex body under the LSA Act 1987 that lays down policies and schemes for legal services.",
    "<b>Lok Adalat:</b> a forum under the LSA Act where disputes are settled by compromise; its award is final.",
    "<b>Art 39A:</b> Directive Principle on equal justice and free legal aid.",
    "<b>Para-legal volunteer:</b> a trained person who helps bridge the gap between people and legal services authorities."
  ],
  traps: [
    ["Art 39A is a fundamental right.", "<b>False.</b> A Directive Principle; but courts read free legal aid into Art 21."],
    ["The CJI is the patron-in-chief of NALSA.", "<b>True.</b>"],
    ["Only poor women get free legal aid.", "<b>False.</b> Every woman is eligible."],
    ["The LSA Act came into force in 1987.", "<b>False.</b> Passed in 1987, in force from 1995."],
    ["A DLSA is headed by the District Judge.", "<b>True.</b>"],
    ["Persons in custody are entitled to free legal aid.", "<b>True.</b>"],
    ["Legal aid covers only court representation.", "<b>False.</b> Also advice, fees, documents."],
    ["Hussainara Khatoon is about undertrials and speedy trial.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Landmark cases on legal aid", html: T(["Case", "Held"], [
        ["M.H. Hoskot v Maharashtra (1978)", "Free legal aid for appeals is part of Art 21"],
        ["Hussainara Khatoon v Bihar (1979)", "Speedy trial and free legal aid are part of Art 21"],
        ["Khatri v Bihar (1981)", "Legal aid from the first production before a magistrate"],
        ["Suk Das v Arunachal Pradesh (1986)", "Trial without offering legal aid is vitiated"]
      ]) }
  ],
  bad: "Free legal aid is a fundamental right under Art 39A.",
  good: "<b>Art 39A</b> is a <b>Directive Principle</b>; the Supreme Court has read free legal aid into the fundamental right under <b>Art 21</b> (<b>Hussainara Khatoon</b>, <b>Hoskot</b>), and the <b>LSA Act 1987</b> gives it statutory form.",
  keywords: "legal aid · Art 39A · Art 21 · Art 22(1) · Art 14 · LSA Act 1987 · 9 November 1995 · s.12 eligibility · NALSA · SLSA · DLSA · Taluk Legal Services Committee · SCLSC · Lok Adalat · para-legal volunteers · legal aid clinics · Hussainara Khatoon · M.H. Hoskot · Khatri · Suk Das.",
  hots: [
    { t: "H1 · Eligible?", m: 4, c: "(i) A 15-year-old boy (ii) A factory workman earning well (iii) A flood victim (iv) A rich male businessman not in custody.",
      q: "State whether each is entitled to free legal aid.",
      a: ["(i) <b>Yes</b> (child) (ii) <b>Yes</b> (industrial workman) <span class=\"mk\">(2)</span>", "(iii) <b>Yes</b> (disaster victim) (iv) <b>No</b>, none of the s.12 categories. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Trial without lawyer", m: 3, c: "A poor accused was tried and convicted without being told he could get a free lawyer.",
      q: "Is the trial valid? Give the case.",
      a: ["<b>No.</b> <b>Suk Das v Arunachal Pradesh</b> (1986): failure to inform and provide free legal aid vitiates the trial under Art 21. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Awareness", m: 4, c: "Most villagers in a district do not know their legal rights.",
      q: "Suggest four steps the DLSA can take.",
      a: ["Legal <b>literacy camps</b>; <b>para-legal volunteers</b>; legal aid <b>clinics</b> in villages and schools; <b>Lok Adalats</b>; radio/street-play awareness. Any four. <span class=\"mk\">(1 × 4)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain the structure and functions of legal services authorities under the LSA Act 1987.", n: 9 },
    { t: "T2 · Cases", m: 4, c: "Explain two landmark cases on free legal aid.", n: 5 },
    { t: "T3 · MCQ", m: 1, c: "The Executive Chairman of NALSA is the: (a) CJI (b) senior-most SC judge after CJI (c) Law Minister (d) Attorney General" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Every woman is entitled to free legal aid. R: s.12(c) of the LSA Act covers women regardless of income. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Legal aid", m: 3, c: "State three forms of legal services provided.", n: 3 }
  ],
  key: [
    "<b>T1</b> NALSA (CJI patron), SLSA, DLSA, Taluk committees, SCLSC/HCLSC; functions: legal aid, Lok Adalats, awareness, schemes, monitoring.",
    "<b>T2</b> Hussainara Khatoon (speedy trial, legal aid), Hoskot (appeal aid), Khatri, Suk Das (any two).",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> Free lawyer; court fees and costs; drafting and copies; legal advice."
  ]
}
});
