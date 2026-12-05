/* Revision Arena · Class XII Legal Studies · Unit 8 · Legal Services. Facts follow the site's own notes; real cases only as cited there. People in cases are invented. */
NFArena.register({
  id: "legal12-ls", cls: "XII", subject: "Legal Studies", unit: "Unit 8 · Legal Services", num: "8",
  title: "Legal Services",
  tagline: "Free legal aid as a constitutional right (Art 39A, Art 21) and landmark cases, the Legal Services Authorities Act, 1987 and NALSA–SLSA–DLSA, eligibility under s.12, and delivery through Lok Adalats, PLVs, LADCS and BNSS s.341.",
  notesLink: "../#legal12-ls",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Legal Studies hard: about 4 pages. Free legal aid, the LSA Act, NALSA to taluk committees, who is eligible and Lok Adalats as clue tables, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.", url:"print/legal12-ls-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: constitutional basis of legal aid, s.12 eligibility, NALSA structure and functions, landmark cases, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/legal12-ls-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    why: { n: "Meaning and need for legal aid", s: "const" },
    const: { n: "Constitutional basis", s: "const" },
    cases: { n: "Landmark legal-aid cases", s: "cases" },
    lsa: { n: "LSA Act and authorities", s: "lsa" },
    elig: { n: "Eligibility (s.12)", s: "elig" },
    deliver: { n: "Delivery of legal services", s: "deliver" }
  },
  overview: {
    text: "Justice should not depend on money. <b>Legal aid</b> means <b>free legal advice and representation</b> for those who cannot afford it — not charity but a <b>right</b>. <b>Art 39A</b> (42nd Amendment, 1976) directs the State to provide free legal aid, and the Supreme Court has read it into <b>Art 21</b>. The <b>Legal Services Authorities Act, 1987</b> (in force <b>9 November 1995</b>) built a nationwide network headed by <b>NALSA</b>.",
    points: [
      "Cases (H-H-K-S): Hoskot 1978, Hussainara Khatoon 1979, Khatri II 1981, Suk Das 1986.",
      "NALSA (s.3) → SLSA (s.6) → DLSA (s.9) → Taluk Legal Services Committee (s.11A).",
      "s.12: SC/ST, trafficking victims, women and children, disabled, disaster victims, industrial workmen, persons in custody, low income.",
      "Delivery: panel lawyers, Lok Adalats, PLVs, legal literacy, LADCS (2022), BNSS s.341 (earlier CrPC s.304)."
    ],
    map: {
      center: "Legal services",
      branches: [
        { t: "Constitution", c: ["Art 39A", "Art 21", "Art 14", "Art 22(1)"] },
        { t: "Cases", c: ["Hoskot", "Hussainara", "Khatri II", "Suk Das"] },
        { t: "Authorities", c: ["NALSA", "SLSA", "DLSA", "Taluk"] },
        { t: "Delivery", c: ["Lok Adalat", "PLVs", "LADCS", "BNSS s.341"] }
      ]
    }
  },
  sections: [
    {
      id: "const", title: "Why legal aid?", sub: "Constitutional promise", icon: "🆓", color: "#2F6BFF",
      quick: [
        "Barriers to justice: <b>lawyer fees</b>, <b>no awareness</b> of rights, and being <b>in custody</b> and unable to hire a lawyer. Without a lawyer, the right to a fair trial is empty.",
        "<b>Legal aid</b> = free legal service — advice, drafting, representation, court fees — to eligible persons. It is a <b>right, not charity</b>.",
        "<b>Art 39A</b> (added by the <b>42nd Amendment, 1976</b>; a Directive Principle): the State shall secure <b>equal justice</b> and provide <b>free legal aid</b> so that no citizen is denied justice for economic or other disabilities.",
        "Other bases: <b>Art 14</b> (equality before law), <b>Art 21</b> (fair procedure — the Supreme Court read legal aid into it, making it enforceable), <b>Art 22(1)</b> (right to consult a lawyer).",
        "<b>Art 39A vs Art 21</b>: a DPSP direction to the State vs an enforceable Fundamental Right."
      ],
      cards: [
        { t: "Ramp hook", tag: "hook", b: "<p><b>“Legal aid is the ramp next to the court steps”</b> — so everyone can climb, not just those with strong legs.</p>" }
      ],
      exam: ["Which Article provides for free legal aid? When was it added?", "Why is legal aid a right and not charity?"]
    },
    {
      id: "cases", title: "Landmark cases", sub: "H-H-K-S", icon: "⚖️", color: "#7B4DFF",
      quick: [
        "<b>M.H. Hoskot v. State of Maharashtra (1978)</b>: a prisoner must get <b>free legal services to file an appeal</b>; this is part of Art 21.",
        "<b>Hussainara Khatoon v. State of Bihar (1979)</b>: thousands of <b>undertrials</b> were jailed in Bihar for years, often longer than the maximum sentence; <b>speedy trial</b> and <b>free legal aid</b> are part of Art 21.",
        "<b>Khatri v. State of Bihar (Khatri II, 1981)</b>: the <b>magistrate must inform the accused</b> of the right to free legal aid at the <b>first production</b>.",
        "<b>Suk Das v. Union Territory of Arunachal Pradesh (1986)</b>: the conviction was <b>set aside</b> because free legal aid was not provided — <b>even though the accused did not ask</b> for it."
      ],
      cards: [
        { t: "Cases hook", tag: "hook", b: "<p><b>“Help Has Kept Spreading”</b> — Hoskot 1978, Hussainara 1979, Khatri 1981, Suk Das 1986.</p>" }
      ],
      exam: ["What was held in Hussainara Khatoon v. State of Bihar?", "Explain the principle in Suk Das (1986)."]
    },
    {
      id: "lsa", title: "LSA Act and authorities", sub: "Four levels", icon: "🏛️", color: "#12B5A6",
      quick: [
        "The <b>Legal Services Authorities Act, 1987</b> came into force on <b>9 November 1995</b> — celebrated as <b>National Legal Services Day</b>. It set up a nationwide network to give free legal services and organise <b>Lok Adalats</b>.",
        "<b>NALSA</b> (<b>s.3</b>): the <b>Chief Justice of India is Patron-in-Chief</b>; the senior-most Supreme Court judge after the CJI is <b>Executive Chairman</b>; it frames policies and schemes.",
        "<b>SLSA</b> (<b>s.6</b>): the <b>Chief Justice of the High Court</b> is Patron-in-Chief; a senior HC judge is Executive Chairman. <b>DLSA</b> (<b>s.9</b>): the <b>District Judge</b> is Chairman. <b>Taluk Legal Services Committee</b> (<b>s.11A</b>) at the local level. The Supreme Court and High Courts also have Legal Services Committees.",
        "Services: advice, drafting, representation, <b>payment of court fees</b>, Lok Adalats and legal awareness."
      ],
      cards: [
        { t: "Structure hook", tag: "hook", b: "<p><b>NALSA = head office · SLSAs = regional offices · DLSAs and taluk committees = local branches.</b></p>" }
      ],
      exam: ["Explain the structure of legal services authorities under the LSA Act.", "When did the LSA Act come into force?"]
    },
    {
      id: "elig", title: "Who can get free legal aid", sub: "Section 12", icon: "✅", color: "#FF8A1F",
      quick: [
        "<b>s.12</b> lists eligible persons: (a) a member of a <b>Scheduled Caste or Scheduled Tribe</b>; (b) a victim of <b>trafficking or begar</b>; (c) a <b>woman or a child</b>; (d) a person with <b>disability</b>.",
        "(e) a victim of <b>mass disaster</b>, ethnic violence, caste atrocity, flood, drought, earthquake or industrial disaster; (f) an <b>industrial workman</b>; (g) a person <b>in custody</b>, including protective, juvenile or psychiatric homes.",
        "(h) a person whose <b>income is below the limit</b> set by the State or Central government (limits vary by State; the Supreme Court committee has its own).",
        "Many categories — women, children, SC/ST, disabled, persons in custody — qualify <b>regardless of income</b>. The applicant must also show a <b>prima facie case</b> (<b>s.13</b>)."
      ],
      cards: [
        { t: "Eligibility hook", tag: "hook", b: "<p><b>“s.12 is the guest list”</b> — some guests are always invited; others must show an income card.</p>" }
      ],
      exam: ["Name any six categories entitled to free legal services under s.12.", "What is the role of s.13?"]
    },
    {
      id: "deliver", title: "How services reach people", sub: "Delivery", icon: "🤝", color: "#E0457B",
      quick: [
        "<b>Panel lawyers</b>, front offices and <b>legal aid clinics</b> in jails and villages give advice and representation.",
        "<b>Lok Adalats</b> (ss.19–22): settle by compromise; award final; <b>no appeal</b>; court fee refunded (s.21).",
        "<b>Para-legal volunteers (PLVs)</b> link communities to legal services; <b>legal literacy camps</b> spread awareness; <b>Tele-Law</b> links rural citizens to lawyers by video at Common Service Centres.",
        "<b>Legal Aid Defense Counsel System (LADCS, 2022)</b>: full-time defence lawyers in districts for accused persons, like public defenders.",
        "<b>BNSS s.341</b> (earlier <b>CrPC s.304</b>): the court shall assign a lawyer at <b>State expense</b> to an accused without sufficient means."
      ],
      cards: [
        { t: "Delivery hook", tag: "hook", b: "<p><b>NALSA = hospital · PLVs = community health workers · Lok Adalats = quick clinics · LADCS = emergency ward for the accused.</b></p>" }
      ],
      exam: ["How do legal services reach people?", "What is LADCS?"]
    }
  ],
  flashcards: [
    { k: "Meaning", c: "why", q: "What is legal aid?", a: "Free legal advice and representation for those who cannot afford it." },
    { k: "Constitution", c: "const", q: "Article for free legal aid?", a: "Article 39A." },
    { k: "Constitution", c: "const", q: "Which amendment added Art 39A?", a: "42nd Amendment, 1976." },
    { k: "Constitution", c: "const", q: "Which Fundamental Right includes legal aid?", a: "Article 21 (fair procedure)." },
    { k: "Cases", c: "cases", q: "Hoskot (1978) held?", a: "Free legal services to file an appeal are part of Art 21." },
    { k: "Cases", c: "cases", q: "Hussainara Khatoon (1979) concerned?", a: "Undertrials in Bihar — speedy trial and legal aid under Art 21." },
    { k: "Cases", c: "cases", q: "Khatri II (1981) held?", a: "Magistrate must inform the accused of the right to legal aid at first production." },
    { k: "Cases", c: "cases", q: "Suk Das (1986) held?", a: "Trial vitiated without legal aid, even if the accused did not ask." },
    { k: "LSA Act", c: "lsa", q: "When did the LSA Act come into force?", a: "9 November 1995 (National Legal Services Day)." },
    { k: "LSA Act", c: "lsa", q: "Patron-in-Chief of NALSA?", a: "The Chief Justice of India." },
    { k: "LSA Act", c: "lsa", q: "Sections for NALSA, SLSA, DLSA, Taluk?", a: "s.3, s.6, s.9, s.11A." },
    { k: "LSA Act", c: "lsa", q: "Who chairs a DLSA?", a: "The District Judge." },
    { k: "Eligibility", c: "elig", q: "Which section lists eligible persons?", a: "Section 12." },
    { k: "Eligibility", c: "elig", q: "Does a wealthy woman qualify?", a: "Yes — women qualify under s.12(c) regardless of income." },
    { k: "Eligibility", c: "elig", q: "What does s.13 require?", a: "A prima facie case." },
    { k: "Delivery", c: "deliver", q: "What is LADCS?", a: "Legal Aid Defense Counsel System (2022) — full-time public defenders." },
    { k: "Delivery", c: "deliver", q: "Lawyer for an accused at State expense?", a: "BNSS s.341 (earlier CrPC s.304)." },
    { k: "Delivery", c: "deliver", q: "Who are PLVs?", a: "Para-legal volunteers who link communities to legal services." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Unpaid wages",
      text: "<p>Lakshmi, a domestic worker, has not been paid for four months and cannot afford a lawyer.</p>",
      qs: [
        { q: "Is she entitled to free legal aid? Give the section and category.", m: 2, type: "Eligibility", c: "elig", hint: "s.12(c).", points: [{ p: "Yes — s.12 of the LSA Act, 1987", m: 1, k: ["12", "yes"] }, { p: "Category: a woman (regardless of income); also low income", m: 1, k: ["woman", "income"] }], structure: ["Answer, category."], model: "<p><b>Yes.</b> Under <b>s.12 of the LSA Act, 1987</b>, she qualifies as a <b>woman</b> (s.12(c)), regardless of income — and also on low income.</p>" },
        { q: "Where should she apply?", m: 1, type: "Forum", c: "lsa", hint: "District level.", points: [{ p: "District Legal Services Authority", m: 1, k: ["dlsa", "district legal services"] }], structure: ["One line."], model: "<p>The <b>District Legal Services Authority</b> (or the taluk committee).</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "The rich applicant",
      text: "<p>Mrs Kapoor, a wealthy businesswoman, applies for free legal aid in a property case. A clerk says she is too rich.</p>",
      qs: [
        { q: "Is the clerk right? Explain.", m: 2, type: "s.12(c)", c: "elig", hint: "Women.", points: [{ p: "No — women are eligible regardless of income (s.12(c))", m: 1, k: ["no", "regardless", "woman"] }, { p: "She must still show a prima facie case (s.13)", m: 1, k: ["prima facie", "13"] }], structure: ["Answer, condition."], model: "<p><b>No.</b> Under <b>s.12(c)</b>, a woman is eligible <b>regardless of income</b>. She must, however, show a <b>prima facie case</b> (s.13).</p>" },
        { q: "Who is NALSA's Patron-in-Chief?", m: 1, type: "Structure", c: "lsa", hint: "CJI.", points: [{ p: "Chief Justice of India", m: 1, k: ["chief justice", "cji"] }], structure: ["One line."], model: "<p>The <b>Chief Justice of India</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Six years an undertrial",
      text: "<p>Gopal was arrested for a petty theft carrying a maximum of 3 years. He has spent 6 years in jail as an undertrial because he could not afford a lawyer or bail.</p>",
      qs: [
        { q: "Which landmark case applies? What rights were violated?", m: 3, type: "Hussainara", c: "cases", hint: "Bihar undertrials.", points: [{ p: "Hussainara Khatoon v. State of Bihar (1979)", m: 1, k: ["hussainara"] }, { p: "Right to speedy trial under Art 21", m: 1, k: ["speedy", "21"] }, { p: "Right to free legal aid (Art 21, Art 39A)", m: 1, k: ["legal aid", "39a"] }], structure: ["Case, two rights."], model: "<p><b>Hussainara Khatoon v. State of Bihar</b> (1979): undertrials jailed for years — sometimes longer than the maximum sentence — had their <b>right to speedy trial</b> violated, which is part of <b>Art 21</b>. The Court also held that <b>free legal aid</b> is part of Art 21 (with Art 39A). Gopal must be released and given a lawyer.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Not told, not asked",
      text: "<p>Ramu, a daily-wage labourer, is produced before a magistrate. He is not told he can have a free lawyer, does not ask for one, and is later convicted without representation.</p>",
      qs: [
        { q: "Discuss his rights and the validity of the trial with cases.", m: 3, type: "Khatri + Suk Das", c: "cases", hint: "Inform; not asked.", points: [{ p: "Magistrate must inform the accused of the right at first production — Khatri II (1981)", m: 1, k: ["khatri", "inform"] }, { p: "Aid must be given even if not asked — Suk Das (1986); conviction vitiated", m: 1, k: ["suk das", "vitiat", "set aside"] }, { p: "Court must assign a lawyer at State expense — BNSS s.341 (earlier CrPC s.304)", m: 1, k: ["341", "304", "state expense"] }], structure: ["Duty, effect, provision."], model: "<p>Under <b>Khatri II</b> (1981), the magistrate had to <b>inform Ramu</b> of his right to free legal aid at his first production. Under <b>Suk Das</b> (1986), aid must be given <b>even if the accused does not ask</b>; without it the trial is <b>vitiated</b> and the conviction can be set aside. <b>BNSS s.341</b> (earlier CrPC s.304) requires the court to assign a lawyer at <b>State expense</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "After the flood",
      text: "<p>A flood destroys homes in a district. Many families have lost documents and face insurance and land disputes; most cannot reach a city lawyer.</p>",
      qs: [
        { q: "How can legal services reach these families? Name the eligibility and three delivery channels.", m: 3, type: "Delivery", c: "deliver", hint: "s.12(e), PLVs, camps.", points: [{ p: "Eligible as victims of a natural disaster — s.12(e)", m: 1, k: ["12(e)", "disaster", "flood"] }, { p: "DLSA/taluk committee organises legal aid camps, PLVs and panel lawyers", m: 1, k: ["plv", "para-legal", "camp", "dlsa", "panel"] }, { p: "Lok Adalats for quick compromise; Tele-Law for video advice", m: 1, k: ["lok adalat", "tele-law"] }], structure: ["Eligibility, channels."], model: "<p>The families qualify as victims of a <b>natural disaster under s.12(e)</b>. The <b>DLSA</b> and <b>taluk committee</b> can send <b>para-legal volunteers</b> and hold <b>legal aid camps</b> with <b>panel lawyers</b> to help replace documents and file claims. <b>Lok Adalats</b> can settle insurance and land disputes quickly by compromise, and <b>Tele-Law</b> can connect villagers to lawyers by video.</p>" }
      ]
    },
    {
      id: "c6", lvl: 3, title: "Quote the lines",
      text: "<p>A judge says: <i>\"a prisoner who cannot pay a lawyer must still be helped, at State cost, to take his appeal to a higher court\"</i>. A notice reads: <i>\"on this day in 1995 the law creating a national network of free legal services came into force\"</i>.</p>",
      qs: [
        { q: "Identify the concept in each quote. Quote the lines and explain each.", m: 4, type: "Identify + quote + explain", c: "cases", ans: "M.H. Hoskot (1978) — legal aid for appeal; LSA Act in force 9 November 1995 (National Legal Services Day)", keys: ["hoskot"], alt: "9 november",
          hint: "Appeal · 9 November.",
          points: [{ p: "<b>M.H. Hoskot v. State of Maharashtra (1978)</b> identified, with the quote about the appeal", m: 1, k: ["hoskot"] }, { p: "Explanation: free legal services to file an appeal are part of Art 21", m: 1, k: ["21", "appeal", "fair procedure"] }, { p: "<b>LSA Act, 1987 in force on 9 November 1995</b> (National Legal Services Day) identified, with the quote", m: 1, k: ["9 november", "1995", "national legal services day"] }, { p: "Explanation: NALSA (s.3), SLSA, DLSA, taluk committees; free services and Lok Adalats", m: 1, k: ["nalsa", "s.3", "slsa", "dlsa", "lok adalat"] }],
          structure: ["Quote 1: concept, quote, explanation.", "Quote 2: concept, quote, explanation."],
          model: "<p>(i) <b>M.H. Hoskot v. State of Maharashtra</b> (1978): <i>\"a prisoner who cannot pay a lawyer must still be helped, at State cost, to take his appeal to a higher court\"</i>. The Supreme Court held that free legal services to file an appeal are part of the fair procedure guaranteed by <b>Art 21</b>.</p><p>(ii) <b>Legal Services Authorities Act, 1987</b>: <i>\"on this day in 1995 the law creating a national network of free legal services came into force\"</i>. The Act came into force on <b>9 November 1995</b> — National Legal Services Day — creating <b>NALSA</b> (s.3), SLSAs (s.6), DLSAs (s.9) and taluk committees (s.11A), which give free legal services and organise Lok Adalats.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "const", q: "Free legal aid is provided for in:", o: ["Art 39A", "Art 32", "Art 51A", "Art 368"], a: 0, hint: "DPSP.", why: "<b>Art 39A</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "const", q: "Art 39A was inserted by the:", o: ["42nd Amendment, 1976", "44th Amendment", "86th Amendment", "1st Amendment"], a: 0, hint: "1976.", why: "<b>42nd Amendment</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "lsa", q: "NALSA is constituted under:", o: ["s.3", "s.6", "s.9", "s.12"], a: 0, hint: "Three.", why: "<b>s.3</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "elig", q: "Eligibility for free legal aid is laid down in:", o: ["s.12", "s.3", "s.19", "s.21"], a: 0, hint: "Twelve.", why: "<b>s.12</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "deliver", q: "A lawyer for an accused at State expense is now provided under:", o: ["BNSS s.341", "BNS s.103", "Art 32", "s.35 Advocates Act"], a: 0, hint: "Earlier CrPC 304.", why: "<b>BNSS s.341</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "lsa", q: "A District Legal Services Authority is chaired by the:", o: ["District Judge", "Collector", "CJI", "Chief Minister"], a: 0, hint: "Judge.", why: "<b>District Judge</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "cases", q: "In Suk Das (1986), the conviction was set aside because:", o: ["Free legal aid was not provided, though the accused did not ask", "The accused was a minor", "The FIR was late", "The judge was biased"], a: 0, hint: "Not asked.", why: "No legal aid → trial <b>vitiated</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "cases", q: "Khatri II (1981) required the magistrate to:", o: ["Inform the accused of the right to free legal aid at first production", "Grant bail in every case", "Appoint a senior advocate", "Refer cases to Lok Adalat"], a: 0, hint: "Inform.", why: "<b>Duty to inform</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "cases", q: "An accused who does not ask for legal aid cannot later complain of its absence.", r: "In Suk Das (1986), the Court held that the State must provide legal aid even if the accused does not ask.", a: 3, hint: "Suk Das.", why: "A is false; R is true." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "const", q: "Free legal aid is enforceable as part of the right to life.", r: "The Supreme Court read legal aid into Art 21 as part of fair procedure.", a: 0, hint: "Art 21.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "elig", q: "Only persons below an income limit can get free legal aid.", r: "Section 12 includes an income-limit category.", a: 3, hint: "Many categories ignore income.", why: "A is false (women, SC/ST etc. qualify regardless); R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "lsa", q: "Legal services can include paying court fees for an eligible person.", a: true, hint: "Services list.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "why", q: "Legal aid is a form of charity, not a right.", a: false, hint: "Art 21.", why: "False: it is a <b>right</b>." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "elig", q: "A child is eligible for free legal aid under s.12.", a: true, hint: "s.12(c).", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "cases", q: "Match the case with its holding.", pairs: [["Hoskot (1978)", "Legal aid to file an appeal"], ["Hussainara Khatoon (1979)", "Undertrials — speedy trial"], ["Khatri II (1981)", "Inform accused at first production"], ["Suk Das (1986)", "No aid → trial vitiated"]], hint: "H-H-K-S.", why: "Landmark cases." },
    { id: "q16", t: "match", d: "M", m: 4, c: "lsa", q: "Match the authority with its section.", pairs: [["NALSA", "s.3"], ["SLSA", "s.6"], ["DLSA", "s.9"], ["Taluk Legal Services Committee", "s.11A"]], hint: "3-6-9-11A.", why: "Four levels." },
    { id: "q17", t: "match", d: "M", m: 4, c: "deliver", q: "Match the delivery channel with its role.", pairs: [["Para-legal volunteers", "Link communities to legal services"], ["LADCS", "Full-time defence lawyers for accused"], ["Tele-Law", "Video advice at Common Service Centres"], ["Lok Adalat", "Settlement by compromise"]], hint: "Who does what.", why: "Delivery channels." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "lsa", q: "National Legal Services Day is on 9 ______.", acc: ["november", "nov"], hint: "Month.", why: "<b>November</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "lsa", q: "The LSA Act came into force in ______.", acc: ["1995"], hint: "Mid-90s.", why: "<b>1995</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "elig", q: "An applicant must also show a prima facie case under section ______.", acc: ["13"], hint: "After 12.", why: "<b>s.13</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "deliver", q: "The Legal Aid Defense Counsel System began in ______.", acc: ["2022"], hint: "Recent.", why: "<b>2022</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "lsa", q: "Expand NALSA.", acc: ["national legal services authority"], hint: "National…", why: "<b>National Legal Services Authority</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "deliver", q: "Which CrPC section did BNSS s.341 replace?", acc: ["304", "s.304", "section 304"], hint: "Three hundreds.", why: "<b>CrPC s.304</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "cases", q: "What was held in Hussainara Khatoon v. State of Bihar?", hint: "Undertrials, speedy trial, legal aid.", why: "", points: [{ p: "Thousands of undertrials jailed for years in Bihar", m: 1, k: ["undertrial", "bihar"] }, { p: "Speedy trial is part of Art 21", m: 1, k: ["speedy", "21"] }, { p: "Free legal aid is part of Art 21; release/aid ordered", m: 1, k: ["legal aid", "release"] }], model: "<p>(i) Thousands of <b>undertrials</b> in Bihar had been in jail for years, some longer than the maximum sentence.</p><p>(ii) The Supreme Court (1979) held that the <b>right to speedy trial</b> is part of <b>Art 21</b>.</p><p>(iii) It also held that <b>free legal aid</b> is part of Art 21, and ordered the release of such undertrials and provision of lawyers.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "elig", q: "Name any six categories of persons entitled to free legal services under s.12.", hint: "Guest list.", why: "", points: [{ p: "SC/ST; trafficking or begar victims", m: 1, k: ["scheduled", "sc", "traffick", "begar"] }, { p: "Women, children, persons with disability", m: 1, k: ["women", "woman", "child", "disab"] }, { p: "Disaster victims, industrial workmen, persons in custody, low income", m: 1, k: ["disaster", "workman", "custody", "income"] }], model: "<p>(i) Members of <b>Scheduled Castes or Scheduled Tribes</b>; (ii) victims of <b>trafficking or begar</b>.</p><p>(iii) <b>Women and children</b>; (iv) persons with <b>disability</b>.</p><p>(v) Victims of <b>mass disaster</b>, ethnic violence or natural calamity; (vi) <b>industrial workmen</b>; also persons <b>in custody</b> and those with <b>income below the prescribed limit</b>.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "lsa", q: "Explain the structure of legal services authorities under the LSA Act, 1987.", hint: "Four levels.", why: "", points: [{ p: "NALSA (s.3): CJI Patron-in-Chief; senior-most SC judge Executive Chairman; policies", m: 1, k: ["nalsa", "cji", "patron"] }, { p: "SLSA (s.6): HC Chief Justice Patron-in-Chief", m: 1, k: ["slsa", "high court"] }, { p: "DLSA (s.9): District Judge chairs", m: 1, k: ["dlsa", "district judge"] }, { p: "Taluk committee (s.11A); SC and HC Legal Services Committees", m: 1, k: ["taluk", "11a", "committee"] }], model: "<p>(i) <b>NALSA</b> (s.3): the <b>CJI</b> is Patron-in-Chief and the senior-most SC judge after the CJI is Executive Chairman; it frames national policy and schemes.</p><p>(ii) <b>SLSA</b> (s.6): the <b>Chief Justice of the High Court</b> is Patron-in-Chief; a senior HC judge is Executive Chairman.</p><p>(iii) <b>DLSA</b> (s.9): the <b>District Judge</b> is Chairman; it delivers services in the district.</p><p>(iv) <b>Taluk Legal Services Committee</b> (s.11A) at the local level; the Supreme Court and High Courts also have Legal Services Committees.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "deliver", q: "How do legal services reach people? Explain four channels.", hint: "Panel lawyers, Lok Adalat, PLVs, LADCS, s.341.", why: "", points: [{ p: "Panel lawyers, front offices, clinics in jails and villages", m: 1, k: ["panel", "clinic", "front office"] }, { p: "Lok Adalats — compromise, no appeal, fee refunded", m: 1, k: ["lok adalat"] }, { p: "PLVs, legal literacy camps, Tele-Law", m: 1, k: ["plv", "para-legal", "literacy", "tele-law"] }, { p: "LADCS (2022) and BNSS s.341 lawyer at State expense", m: 1, k: ["ladcs", "341"] }], model: "<p>(i) <b>Panel lawyers</b>, front offices and <b>legal aid clinics</b> in jails and villages.</p><p>(ii) <b>Lok Adalats</b>: compromise settlements, final awards, no appeal, court fee refunded.</p><p>(iii) <b>Para-legal volunteers</b>, <b>legal literacy camps</b> and <b>Tele-Law</b> video advice.</p><p>(iv) <b>LADCS (2022)</b> full-time defence counsel, and <b>BNSS s.341</b> — a lawyer at State expense for an accused without means.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "const", q: "“Free legal aid is a fundamental right of the poor.” Discuss with the Constitution, cases and the LSA Act.", hint: "Art 39A, Art 21, H-H-K-S, NALSA, s.12.", why: "", points: [{ p: "Art 39A (42nd Amendment, 1976) — DPSP", m: 1, k: ["39a", "42nd", "1976"] }, { p: "Read into Art 21 — fair procedure; Arts 14, 22(1)", m: 1, k: ["21", "14", "22"] }, { p: "Hoskot (1978) and Hussainara (1979)", m: 1, k: ["hoskot", "hussainara"] }, { p: "Khatri II (1981) and Suk Das (1986)", m: 1, k: ["khatri", "suk das"] }, { p: "LSA Act 1987, in force 9 Nov 1995; NALSA/SLSA/DLSA", m: 1, k: ["1987", "1995", "nalsa"] }, { p: "s.12 eligibility; BNSS s.341; LADCS", m: 1, k: ["12", "341", "ladcs"] }], model: "<p><b>Constitution</b>: <b>Art 39A</b>, added by the 42nd Amendment (1976), directs the State to provide free legal aid. The Supreme Court read legal aid into <b>Art 21</b> (fair procedure), supported by Art 14 and Art 22(1) — making it enforceable.</p><p><b>Cases</b>: <b>Hoskot</b> (1978) — legal aid to appeal; <b>Hussainara Khatoon</b> (1979) — undertrials, speedy trial and aid; <b>Khatri II</b> (1981) — magistrate must inform the accused; <b>Suk Das</b> (1986) — trial vitiated without aid even if not asked.</p><p><b>LSA Act, 1987</b> (in force 9 November 1995): NALSA (s.3), SLSA (s.6), DLSA (s.9), taluk committees (s.11A); <b>s.12</b> lists eligible persons.</p><p><b>Delivery</b>: panel lawyers, Lok Adalats, PLVs, LADCS (2022), and <b>BNSS s.341</b> — a lawyer at State expense. Hence free legal aid is a right of the poor, not charity.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "elig", q: "A factory worker injured at work wants to sue his employer but earns well above the income limit. Under s.12 he is:", o: ["Eligible as an industrial workman", "Not eligible — income too high", "Eligible only in criminal cases", "Eligible only if in custody"], a: 0, hint: "s.12(f).", why: "<b>Industrial workman</b> — s.12(f)." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "cases", q: "An undertrial has spent 4 years in jail for an offence with a maximum sentence of 2 years. He has served:", o: ["Twice the maximum sentence", "Half the maximum", "Exactly the maximum", "Less than the maximum"], a: 0, hint: "4 ÷ 2.", why: "4 ÷ 2 = <b>twice</b> — the Hussainara situation." },
    { id: "q31", t: "case", d: "E", m: 1, c: "deliver", passage: "Sunita Devi applies to the District Legal Services Authority, Jaipur, for free help in her maintenance case, attaching papers showing a prima facie case.", q: "Under which section is she eligible?", o: ["s.12 LSA Act", "s.34 Arbitration Act", "Art 51A", "s.35 Advocates Act"], a: 0, hint: "Guest list.", why: "<b>s.12</b> (a woman)." },
    { id: "q32", t: "case", d: "M", m: 1, c: "deliver", passage: "Same situation.", q: "What should the authority do?", o: ["Assign a panel lawyer free of cost", "Charge court fees", "Send her to the Lokpal", "Reject — she must be in custody"], a: 0, hint: "Free.", why: "<b>Assign a panel lawyer</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "deliver", passage: "Same situation.", q: "Which section requires her to show a prima facie case?", o: ["s.13", "s.12", "s.9", "s.21"], a: 0, hint: "After 12.", why: "<b>s.13</b>." },
    { id: "q34", t: "st2", d: "E", m: 1, c: "lsa", q: "Read the statements about the LSA Act.", s1: "It came into force on 9 November 1995.", s2: "The CJI is Patron-in-Chief of NALSA.", a: 0, hint: "Basics.", why: "Both are true." },
    { id: "q35", t: "st2", d: "M", m: 1, c: "const", q: "Read the statements about the Constitution.", s1: "Art 39A is a Fundamental Right in Part III.", s2: "Art 39A was part of the original Constitution of 1950.", a: 1, hint: "DPSP; 1976.", why: "Both are false: Art 39A is a <b>DPSP</b>, added in <b>1976</b>." },
    { id: "q36", t: "st2", d: "C", m: 1, c: "elig", q: "Read the statements about eligibility.", s1: "Persons in custody must prove low income to get legal aid.", s2: "Victims of trafficking are eligible under s.12.", a: 3, hint: "Custody qualifies.", why: "Statement I is false. Statement II is true." },
    { id: "q37", t: "seq", d: "M", m: 1, c: "cases", q: "Arrange the landmark cases in order.", items: ["M.H. Hoskot", "Hussainara Khatoon", "Khatri II", "Suk Das"], hint: "1978 → 1986.", why: "1978, 1979, 1981, 1986." },
    { id: "q38", t: "seq", d: "C", m: 1, c: "lsa", q: "Arrange the legal services authorities from national to local.", items: ["NALSA", "State Legal Services Authority", "District Legal Services Authority", "Taluk Legal Services Committee"], hint: "Top down.", why: "s.3 → s.6 → s.9 → s.11A." },
    { id: "q39", t: "pic", d: "E", m: 1, c: "why", svg: `<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A court building with tall steps on the left and a gentle ramp on the right. A person in a wheelchair and a poor worker use the ramp."><rect width="560" height="240" fill="#f6f8ff"/><rect x="170" y="40" width="220" height="110" fill="#cfd8dc" stroke="#333" stroke-width="2"/><path d="M160 42 L280 5 L400 42 Z" fill="#90a4ae" stroke="#333" stroke-width="2"/><g fill="#eceff1" stroke="#333"><rect x="190" y="150" width="180" height="15"/><rect x="175" y="165" width="210" height="15"/><rect x="160" y="180" width="240" height="15"/><rect x="145" y="195" width="270" height="15"/></g><path d="M400 150 L540 210 L540 215 L400 215 Z" fill="#a5d6a7" stroke="#333" stroke-width="2"/><text x="480" y="175" font-size="26" text-anchor="middle">♿</text><text x="515" y="200" font-size="22" text-anchor="middle">🧑‍🔧</text><text x="280" y="100" font-family="Arial" font-size="16" font-weight="800" text-anchor="middle">COURT</text></svg>`, cap: "Two ways into the court", q: "What does the ramp stand for?", o: ["Free legal aid that lets everyone reach justice", "Court fees", "A higher appeal", "The Bar Council"], a: 0, hint: "Not just strong legs.", why: "The ramp is <b>free legal aid</b> — Art 39A and Art 21." },
    { id: "q40", t: "pic", d: "M", m: 1, c: "lsa", svg: `<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="An organisation chart of four boxes stacked top to bottom: box A headed by the Chief Justice of India, box B by a High Court Chief Justice, box C by a District Judge, box D at taluk level."><rect width="560" height="240" fill="#f6f8ff"/><g stroke="#333" stroke-width="2"><rect x="190" y="10" width="180" height="40" rx="8" fill="#7B4DFF"/><rect x="190" y="65" width="180" height="40" rx="8" fill="#2F6BFF"/><rect x="190" y="120" width="180" height="40" rx="8" fill="#12B5A6"/><rect x="190" y="175" width="180" height="40" rx="8" fill="#FF8A1F"/></g><g stroke="#333" stroke-width="2"><line x1="280" y1="50" x2="280" y2="65"/><line x1="280" y1="105" x2="280" y2="120"/><line x1="280" y1="160" x2="280" y2="175"/></g><g font-family="Arial" font-size="13" font-weight="800" fill="#fff" text-anchor="middle"><text x="280" y="35">A · CJI</text><text x="280" y="90">B · HC Chief Justice</text><text x="280" y="145">C · District Judge</text><text x="280" y="200">D · Taluk level</text></g></svg>`, cap: "A four-level network", q: "What is box C?", o: ["District Legal Services Authority (s.9)", "NALSA (s.3)", "Lok Adalat (s.19)", "Bar Council of India"], a: 0, hint: "District Judge.", why: "C is the <b>DLSA</b>; A NALSA, B SLSA, D taluk committee." },
    { id: "q41", t: "mcq", d: "M", m: 1, c: "elig", q: "Which of these are eligible for free legal aid under s.12 regardless of income?", list: ["A Scheduled Tribe member", "A child", "A rich businessman with no special status", "A person in custody"], o: ["(i), (ii) and (iv)", "(i) and (iii)", "(iii) only", "All of these"], a: 0, hint: "Special categories.", why: "A rich man with no special status needs to meet the <b>income</b> test." },
    { id: "q42", t: "mcq", d: "C", m: 1, c: "lsa", q: "Which of the following is <b>NOT</b> a function of legal services authorities?", o: ["Punishing advocates for misconduct", "Giving legal advice", "Organising Lok Adalats", "Paying court fees for eligible persons"], a: 0, hint: "Bar Council's job.", why: "Disciplining advocates belongs to the <b>Bar Councils</b>." },
    { id: "q43", t: "sa4", d: "M", m: 4, any: 4, c: "cases", q: "Explain any four landmark cases on free legal aid.", hint: "H-H-K-S.", why: "", points: [{ p: "Hoskot (1978) — legal aid to appeal, Art 21", m: 1, k: ["hoskot"] }, { p: "Hussainara Khatoon (1979) — undertrials, speedy trial, aid", m: 1, k: ["hussainara"] }, { p: "Khatri II (1981) — inform at first production", m: 1, k: ["khatri"] }, { p: "Suk Das (1986) — trial vitiated without aid", m: 1, k: ["suk das"] }], model: "<p>(i) <b>M.H. Hoskot v. State of Maharashtra</b> (1978): a prisoner must get free legal services to file an appeal — part of Art 21.</p><p>(ii) <b>Hussainara Khatoon v. State of Bihar</b> (1979): undertrials jailed for years; speedy trial and free legal aid are part of Art 21.</p><p>(iii) <b>Khatri v. State of Bihar</b> (1981): the magistrate must inform the accused of the right to free legal aid at first production.</p><p>(iv) <b>Suk Das v. UT of Arunachal Pradesh</b> (1986): conviction set aside because legal aid was not given, even though the accused did not ask.</p>" }
  ],
  find: {
    mcq: [
      { s: "Free lawyer for those who cannot pay.", o: ["Legal aid", "Bail", "Contingency fee", "Lokpal"], a: 0, c: "why", d: "E", why: "<b>Legal aid</b>." },
      { s: "A right, not a favour.", o: ["Legal aid under Art 21", "Charity", "Gift", "Loan"], a: 0, c: "why", d: "M", why: "<b>Right</b>." },
      { s: "DPSP added in 1976.", o: ["Article 39A", "Article 21", "Article 51A", "Article 32"], a: 0, c: "const", d: "E", why: "<b>Art 39A</b>." },
      { s: "Right to consult a lawyer on arrest.", o: ["Article 22(1)", "Article 39A", "Article 14", "Article 253"], a: 0, c: "const", d: "C", why: "<b>Art 22(1)</b>." },
      { s: "Prisoner helped to file an appeal.", o: ["Hoskot", "Hussainara", "Khatri", "Suk Das"], a: 0, c: "cases", d: "E", why: "<b>Hoskot</b>." },
      { s: "Bihar undertrials released.", o: ["Hussainara Khatoon", "Hoskot", "Vishaka", "Suk Das"], a: 0, c: "cases", d: "E", why: "<b>Hussainara</b>." },
      { s: "Magistrate's duty to tell the accused.", o: ["Khatri II", "Suk Das", "Hoskot", "D.K. Basu"], a: 0, c: "cases", d: "M", why: "<b>Khatri II</b>." },
      { s: "Conviction quashed — no lawyer given.", o: ["Suk Das", "Khatri II", "Hoskot", "Jadhav"], a: 0, c: "cases", d: "M", why: "<b>Suk Das</b>." },
      { s: "CJI as Patron-in-Chief.", o: ["NALSA", "DLSA", "Bar Council", "NHRC"], a: 0, c: "lsa", d: "E", why: "<b>NALSA</b>." },
      { s: "District Judge chairs it.", o: ["DLSA", "SLSA", "NALSA", "Lok Adalat"], a: 0, c: "lsa", d: "M", why: "<b>DLSA</b>." },
      { s: "Act in force on 9 November 1995.", o: ["LSA Act, 1987", "Advocates Act", "PHRA", "BNSS"], a: 0, c: "lsa", d: "C", why: "<b>LSA Act</b>." },
      { s: "Women, children, SC/ST, workmen.", o: ["s.12 eligibility", "s.3", "s.21", "s.35"], a: 0, c: "elig", d: "E", why: "<b>s.12</b>." },
      { s: "Applicant must show a good case.", o: ["Prima facie case (s.13)", "Income certificate only", "Senior advocate", "Bail bond"], a: 0, c: "elig", d: "M", why: "<b>s.13</b>." },
      { s: "Full-time public defenders, 2022.", o: ["LADCS", "PLVs", "NALSA", "Tele-Law"], a: 0, c: "deliver", d: "E", why: "<b>LADCS</b>." },
      { s: "Village volunteer guides people to aid.", o: ["Para-legal volunteer", "Panel judge", "Senior advocate", "Collector"], a: 0, c: "deliver", d: "M", why: "<b>PLV</b>." },
      { s: "Court assigns lawyer at State expense.", o: ["BNSS s.341", "BNS s.103", "Art 32", "s.24 Advocates Act"], a: 0, c: "deliver", d: "C", why: "<b>s.341</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Ramp beside the steps.", "Meaning and need for legal aid", "why"], ["42nd Amendment.", "Constitutional basis", "const"], ["H-H-K-S.", "Landmark legal-aid cases", "cases"], ["Sections 3, 6, 9.", "LSA Act and authorities", "lsa"], ["Section 12.", "Eligibility (s.12)", "elig"], ["LADCS.", "Delivery of legal services", "deliver"]] }
    ],
    wrong: [
      { stmts: ["Hoskot — 1978.", "Hussainara — 1979.", "Khatri II — 1995.", "Suk Das — 1986."], a: 2, c: "cases", why: "Khatri II is <b>1981</b>." },
      { stmts: ["NALSA — s.3.", "SLSA — s.6.", "DLSA — s.12.", "Taluk — s.11A."], a: 2, c: "lsa", why: "DLSA is <b>s.9</b>; s.12 is eligibility." },
      { stmts: ["Women are eligible.", "SC/ST are eligible.", "Persons in custody are eligible.", "Only men below an income limit are eligible."], a: 3, c: "elig", why: "Eligibility is much <b>wider</b>." }
    ],
    para: [
      { target: "Landmark legal-aid cases", c: "cases", sents: ["The jail was crowded.", "Hundreds of men who had waited years without trial were freed after the Supreme Court read speedy trial into the right to life.", "Guards changed shifts.", "It was hot."], a: 1, why: "<b>Hussainara</b>." },
      { target: "Delivery of legal services", c: "deliver", sents: ["The village had a well.", "A trained volunteer from the district authority helped widows fill in pension claims at a weekend legal camp.", "Cows grazed.", "Children played."], a: 1, why: "<b>PLV and camp</b>." },
      { target: "Eligibility (s.12)", c: "elig", sents: ["The office opened at ten.", "The clerk accepted the application because the applicant was a woman, without asking for her income.", "Fans whirred.", "Files were stacked."], a: 1, why: "<b>s.12(c)</b>." }
    ],
    explain: [
      { s: "Ramu's conviction was set aside.", o: ["No legal aid, though he did not ask (Suk Das)", "He was a minor", "The FIR was late", "He had a senior advocate"], a: 0, c: "cases", why: "<b>Suk Das</b>." },
      { s: "Legal aid is enforceable in court.", o: ["It is part of Art 21", "Art 39A is a Fundamental Right", "NALSA is a court", "It is charity"], a: 0, c: "const", why: "<b>Art 21</b>." },
      { s: "A wealthy woman got legal aid.", o: ["Women qualify under s.12(c) regardless of income", "She bribed someone", "She was in custody", "She was a lawyer"], a: 0, c: "elig", why: "<b>s.12(c)</b>." },
      { s: "Courts celebrate 9 November.", o: ["LSA Act came into force in 1995", "UDHR was adopted", "Constitution Day", "NALSA was abolished"], a: 0, c: "lsa", why: "<b>National Legal Services Day</b>." }
    ]
  },
  anims: [
    { id: "a1", t: "Justice for all", icon: "🆓", scenes: [
      { k: "title", h: "Legal Services", sub: "Free legal aid is a right", say: "Justice should not depend on how much money you have." },
      { k: "hub", h: "Constitutional base", center: "Legal aid", items: [{ t: "Art 39A · 1976" }, { t: "Art 21 · fair procedure" }, { t: "Art 14 · equality" }, { t: "Art 22(1) · lawyer" }], say: "Article 39A directs free legal aid, and the Court read it into Article 21." } ] },
    { id: "a2", t: "Four cases", icon: "⚖️", scenes: [
      { k: "flow", h: "H-H-K-S", items: [{ t: "Hoskot", s: "1978 · appeal" }, { t: "Hussainara", s: "1979 · undertrials" }, { t: "Khatri II", s: "1981 · inform" }, { t: "Suk Das", s: "1986 · vitiated" }], say: "Four cases turned legal aid into an enforceable right." },
      { k: "quote", h: "No lawyer, no fair trial —<br>even if the accused never asked.", icon: "❌", say: "Suk Das, 1986." } ] },
    { id: "a3", t: "The network", icon: "🏛️", scenes: [
      { k: "pyramid", h: "LSA Act, 1987", items: [{ t: "NALSA", s: "s.3 · CJI" }, { t: "SLSA", s: "s.6 · HC Chief Justice" }, { t: "DLSA", s: "s.9 · District Judge" }, { t: "Taluk Committee", s: "s.11A" }], say: "From NALSA at the top to taluk committees near people." } ] },
    { id: "a4", t: "Who qualifies", icon: "✅", scenes: [
      { k: "bullets", h: "Section 12", items: [{ i: "🧑‍🤝‍🧑", t: "SC / ST" }, { i: "👩", t: "Women and children" }, { i: "♿", t: "Persons with disability" }, { i: "🔒", t: "Persons in custody" }, { i: "🏭", t: "Industrial workmen" }, { i: "💰", t: "Low income" }], say: "Many qualify regardless of income; others below a set limit." } ] },
    { id: "a5", t: "Reaching people", icon: "🤝", scenes: [
      { k: "hub", h: "Delivery", center: "Free legal services", items: [{ t: "Panel lawyers" }, { t: "Lok Adalats" }, { t: "PLVs & camps" }, { t: "LADCS 2022" }, { t: "BNSS s.341" }, { t: "Tele-Law" }], say: "Panel lawyers, Lok Adalats, volunteers, public defenders and video advice bring justice closer." } ] }
  ]
});
