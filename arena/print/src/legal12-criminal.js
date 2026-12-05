/* Printable packs · Class XII Legal Studies · Unit 4C Criminal Laws in India. New criminal laws in force from 1 July 2024. Original questions. */
module.exports = ({ T, PR }) => ({
num: "4C", unit: "Unit", subject: "Legal Studies", title: "Criminal Laws in India",
...PR.theory,
passMeta: "Free printable CBSE Class XII Legal Studies Criminal Laws pack for weak students: BNS, BNSS and BSA, elements and stages of crime, FIR, bail, rights of the accused, juvenile justice, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Legal Studies Criminal Laws pack for full marks: Bharatiya Nyaya Sanhita, BNSS and BSA, actus reus and mens rea, cognizable vs non-cognizable, Zero FIR, rights of the accused, traps and HOTS questions with answer key.",
passCard: "For students who find Legal Studies hard: about 4 pages. The new criminal laws, elements and stages of crime, FIR, bail and rights of the accused as clue tables, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: BNS, BNSS and BSA, actus reus and mens rea, cognizable vs non-cognizable, Zero FIR, rights of the accused, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.theoryPass,
  pages: 4,
  lead: "From <b>1 July 2024</b>, three new laws replaced the old ones. Questions ask about the <b>elements and stages of crime</b>, <b>FIR</b>, <b>bail</b> and <b>rights of the accused</b>.",
  topics: [
    { h: "Old laws and new laws", html: T(["Old law", "New law (from 1 July 2024)", "Deals with"], [
        ["Indian Penal Code, 1860", "Bharatiya Nyaya Sanhita, 2023 (BNS)", "Offences and punishments"],
        ["Code of Criminal Procedure, 1973", "Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS)", "Procedure: FIR, arrest, bail, trial"],
        ["Indian Evidence Act, 1872", "Bharatiya Sakshya Adhiniyam, 2023 (BSA)", "Evidence, including electronic records"]
      ]) },
    { h: "Elements and stages of crime", html: T(["Item", "Meaning"], [
        ["Human being", "Act done by a person"],
        ["Mens rea", "Guilty mind (intention or knowledge)"],
        ["Actus reus", "Guilty act or illegal omission"],
        ["Injury", "Harm to a person, body, mind, reputation or property"],
        ["Stages", "Intention → preparation → attempt → commission"]
      ]) + '\n  <p style="font-size:13px">Intention alone is not punished; preparation is punished only for grave offences (e.g. waging war, dacoity); attempt and commission are punishable.</p>' },
    { h: "Types of offences", html: T(["Type", "Meaning"], [
        ["Cognizable", "Police can arrest without warrant (murder, robbery)"],
        ["Non-cognizable", "Arrest needs a warrant (defamation, simple hurt)"],
        ["Bailable", "Bail is a right"],
        ["Non-bailable", "Bail at court's discretion"],
        ["Compoundable", "Can be settled between parties"]
      ]) },
    { h: "FIR and rights of the accused", html: T(["Point", "Detail"], [
        ["FIR", "BNSS s.173 (old CrPC s.154): first information of a cognizable offence"],
        ["Zero FIR", "Can be filed at any police station, regardless of area"],
        ["e-FIR", "Electronic filing allowed; signed within 3 days"],
        ["Art 20", "No ex post facto law; no double jeopardy; no self-incrimination"],
        ["Art 21, 22", "Life and personal liberty; told grounds of arrest, lawyer, produced before magistrate within 24 hours"]
      ]) }
  ],
  facts: [
    "BNS added <b>community service</b> as a punishment for petty offences.",
    "BNS defines <b>organised crime</b> and <b>terrorist act</b> as offences.",
    "Sedition (old s.124A) is replaced by an offence on acts <b>endangering sovereignty, unity and integrity</b> (BNS s.152).",
    "<b>Juvenile Justice Act, 2015</b>: children 16–18 accused of heinous offences may be tried as adults after assessment.",
    "<b>D.K. Basu v State of West Bengal</b> (1997) laid down arrest guidelines."
  ],
  solved: [
    { t: "Solved 1 · Stage", m: 3, c: "Raj buys a knife planning to stab his rival, waits outside his house, lunges at him but is stopped by neighbours.",
      q: "Identify the stages reached and whether he is punishable.",
      a: ["Intention, preparation (buying knife) and <b>attempt</b> (lunging). <span class=\"mk\">(2)</span>", "<b>Punishable for attempt to murder</b>, though the crime was not completed. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Zero FIR", m: 3, c: "A tourist robbed in Goa reaches the nearest police station, which says the area is not under it.",
      q: "What can she insist on?",
      a: ["A <b>Zero FIR</b> under the BNSS: any police station must register an FIR for a cognizable offence regardless of jurisdiction, <span class=\"mk\">(2)</span>", "and transfer it to the station concerned. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Mens rea", m: 3, c: "A driver following all rules hits a child who suddenly runs onto the road; there was no way to stop.",
      q: "Is he guilty of a crime?",
      a: ["<b>No.</b> There is no <b>mens rea</b> (no intention, knowledge or negligence). <span class=\"mk\">(2)</span>", "It is an <b>accident</b> without criminal intent, a general exception under the BNS. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Rights of the accused (6 marks)", m: 6, c: "Police arrest Ajay at night, refuse to say why, deny him a lawyer and keep him for three days without producing him before a magistrate.",
      q: "Which rights are violated? Explain.",
      a: ["<b>Right to know the grounds of arrest</b> (Art 22(1)). <span class=\"mk\">(1½)</span>",
        "<b>Right to consult a lawyer</b> of his choice (Art 22(1)). <span class=\"mk\">(1½)</span>",
        "<b>Production before a magistrate within 24 hours</b> (Art 22(2); BNSS). <span class=\"mk\">(1½)</span>",
        "<b>Right to personal liberty</b> (Art 21) and D.K. Basu guidelines (inform a relative, arrest memo). Remedy: <b>habeas corpus</b>. <span class=\"mk\">(1½)</span>"] }
  ],
  mcq: [
    "The IPC was replaced by the: (a) BNSS (b) BNS (c) BSA (d) BNA",
    "The new criminal laws came into force on: (a) 1 Jan 2024 (b) 1 July 2024 (c) 26 Jan 2025 (d) 1 April 2023",
    "Guilty mind is called: (a) actus reus (b) mens rea (c) res judicata (d) habeas corpus",
    "An offence where police can arrest without warrant is: (a) bailable (b) cognizable (c) compoundable (d) non-cognizable"
  ],
  practice: [
    { t: "P1 · BSA", m: 3, c: "State three changes made by the Bharatiya Sakshya Adhiniyam.", n: 3 },
    { t: "P2 · Bail", m: 3, c: "Distinguish between bailable and non-bailable offences.", n: 3 },
    { t: "P3 · Double jeopardy", m: 3, c: "A person acquitted of theft is tried again for the same theft. Which right is violated?", n: 3 },
    { t: "P4 · Juvenile", m: 3, c: "State three features of the Juvenile Justice Act, 2015.", n: 3 },
    { t: "P5 · Elements (6 marks)", m: 6, c: "Explain the elements and stages of a crime with examples.", n: 8 }
  ],
  key: [
    "<b>P1</b> Electronic and digital records treated as documents/primary evidence; wider definition of evidence; updated rules on secondary evidence; old colonial terms removed.",
    "<b>P2</b> Bailable: bail as of right; non-bailable: bail at court's discretion, for serious offences.",
    "<b>P3</b> <b>Art 20(2)</b>: protection against double jeopardy.",
    "<b>P4</b> Child = under 18; Juvenile Justice Boards; 16–18 heinous offences may be tried as adults after assessment; reformative approach; adoption rules.",
    "<b>P5</b> Human being, mens rea, actus reus, injury; intention, preparation, attempt, commission.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  weightNote: "Based on the CBSE Legal Studies sample papers (2023-24 to 2026-27), recent board papers and the syllabus. From 2024-25 answers should use the new laws (BNS, BNSS, BSA).",
  weights: [
    ["New criminal laws (BNS, BNSS, BSA)", "★★★", "Still writing IPC/CrPC only"],
    ["Elements and stages of crime", "★★★", "Saying intention alone is punishable"],
    ["Rights of the accused", "★★★", "No article numbers"],
    ["FIR, Zero FIR, bail", "★★", "Mixing cognizable and bailable"],
    ["Juvenile justice", "★★", "Wrong age rule"]
  ],
  defs: [
    "<b>Crime:</b> an act or omission forbidden by law and punishable by the State.",
    "<b>Mens rea:</b> the guilty mind: intention, knowledge or recklessness behind an act.",
    "<b>Actus reus:</b> the physical act or illegal omission that forms the crime.",
    "<b>FIR:</b> the first information of a cognizable offence recorded by the police (BNSS s.173).",
    "<b>Bail:</b> release of an accused from custody on security, pending trial."
  ],
  traps: [
    ["The IPC still applies to offences committed after 1 July 2024.", "<b>False.</b> The BNS applies."],
    ["Mere intention to commit a crime is punishable.", "<b>False.</b>"],
    ["Zero FIR can be filed at any police station.", "<b>True.</b>"],
    ["An accused must be produced before a magistrate within 24 hours.", "<b>True.</b> Art 22(2)."],
    ["In non-bailable offences bail can never be given.", "<b>False.</b> At the court's discretion."],
    ["Electronic records are admissible under the BSA.", "<b>True.</b>"],
    ["Art 20(3) protects against self-incrimination.", "<b>True.</b>"],
    ["Community service is a punishment under the BNS.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Crime vs tort", html: T(["Basis", "Crime", "Tort"], [
        ["Nature", "Public wrong", "Private wrong"],
        ["Parties", "State vs accused", "Plaintiff vs defendant"],
        ["Remedy", "Punishment", "Damages"],
        ["Law", "BNS (codified)", "Mostly uncodified"]
      ]) }
  ],
  bad: "He will be punished under IPC section 302.",
  good: "For an offence after <b>1 July 2024</b>, murder is punished under the <b>Bharatiya Nyaya Sanhita, 2023</b> (which replaced the IPC); procedure follows the <b>BNSS</b> and evidence the <b>BSA</b>.",
  keywords: "BNS 2023 · BNSS 2023 · BSA 2023 · 1 July 2024 · IPC · CrPC · Evidence Act · mens rea · actus reus · stages of crime · attempt · cognizable · non-cognizable · bailable · non-bailable · compoundable · FIR · Zero FIR · e-FIR · Art 20 · Art 21 · Art 22 · D.K. Basu · Juvenile Justice Act 2015 · community service.",
  hots: [
    { t: "H1 · Classify", m: 4, c: "(i) Pickpocketing in a market. (ii) Defaming a neighbour. (iii) A 17-year-old commits a heinous offence. (iv) Someone plans a theft but takes no step.",
      q: "State the type or legal position of each.",
      a: ["(i) <b>Cognizable</b> theft (ii) <b>Non-cognizable</b>, needs a warrant/complaint <span class=\"mk\">(2)</span>", "(iii) JJ Act: may be <b>tried as adult</b> after assessment (iv) <b>Not punishable</b>: only intention. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Self-incrimination", m: 3, c: "Police force an accused to sign a confession.",
      q: "Is the confession usable? Give the article.",
      a: ["<b>No.</b> <b>Art 20(3)</b>: no person accused of an offence shall be compelled to be a witness against himself; a confession to police is also inadmissible under the BSA. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Why new laws?", m: 4, c: "A student asks why India replaced 150-year-old laws.",
      q: "Give four aims of the new criminal laws.",
      a: ["Remove colonial legacy; <b>victim-centric</b> justice; use of <b>technology</b> (e-FIR, video trials, forensic evidence); time-bound procedures; new offences like organised crime; community service. Any four. <span class=\"mk\">(1 × 4)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain the rights of an arrested person under the Constitution and the BNSS.", n: 9 },
    { t: "T2 · Cognizable", m: 4, c: "Distinguish between cognizable and non-cognizable offences with examples.", n: 5 },
    { t: "T3 · MCQ", m: 1, c: "Procedure for arrest and bail is now in the: (a) BNS (b) BNSS (c) BSA (d) IPC" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: A person cannot be punished under a law made after the act was done. R: Art 20(1) prohibits ex post facto criminal laws. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · FIR", m: 3, c: "State three features of an FIR.", n: 3 }
  ],
  key: [
    "<b>T1</b> Grounds of arrest; lawyer; produced within 24 hours; inform relative; medical exam; no self-incrimination; free legal aid; bail in bailable offences.",
    "<b>T2</b> Arrest without/with warrant; serious/less serious; investigation without/with magistrate's order; examples.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> For cognizable offences; written and signed by informant; copy free to informant; can be Zero FIR or e-FIR."
  ]
}
});
