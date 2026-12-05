/* Printable packs · Class XII Biology · Ch 3 Reproductive Health. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "3", subject: "Biology", title: "Reproductive Health",
...PR.theory,
passMeta: "Free printable CBSE Class XII Biology Chapter 3 Reproductive Health pack for weak students: contraceptive methods, MTP, sexually transmitted infections, infertility and assisted reproductive technologies (IVF, ZIFT, GIFT, ICSI, AI).",
topMeta: "Free printable CBSE Class XII Biology Reproductive Health pack for full marks: how each contraceptive works, ART comparisons, STI prevention, amniocentesis ban, traps and HOTS questions with answer key.",
passCard: "For students who find Biology hard: about 4 pages. Contraceptives, STIs and ART as tables, solved questions (incl. a 5-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: how contraceptives act, ART comparisons, STI prevention, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.bioPass,
  pages: 4,
  lead: "This chapter carries about <b>3 marks</b>. Learn <b>how each contraceptive works</b>, the <b>ART table</b> (IVF, ZIFT, IUT, GIFT, ICSI, AI) and <b>STI prevention</b>.",
  topics: [
    { h: "Contraceptive methods", html: T(["Method", "Example / how it works"], [
        ["Natural", "Periodic abstinence (days 10–17), withdrawal, lactational amenorrhoea"],
        ["Barrier", "Condoms, diaphragms, cervical caps, vaults (stop sperm meeting ovum)"],
        ["IUDs", "Cu-T (Cu ions reduce sperm motility); LNG-20 (hormone-releasing)"],
        ["Oral pills", "Progestogen or progestogen–oestrogen; stop ovulation; Saheli (weekly, non-steroidal)"],
        ["Surgical", "Vasectomy (vas deferens cut), tubectomy (fallopian tube cut)"]
      ]) },
    { h: "MTP and STIs", html: T(["Item", "Key fact"], [
        ["MTP", "Safest in the first trimester (up to 12 weeks)"],
        ["Curable STIs", "Gonorrhoea, syphilis, chlamydiasis, trichomoniasis"],
        ["Not fully curable", "Genital herpes, hepatitis B, HIV"],
        ["Prevention", "Avoid unknown partners, use condoms, see a doctor early"]
      ]) },
    { h: "Assisted reproductive technologies", html: T(["Technique", "What is done"], [
        ["IVF–ET", "Fertilisation in the lab, embryo transferred"],
        ["ZIFT", "Zygote or embryo (up to 8 blastomeres) into fallopian tube"],
        ["IUT", "Embryo with more than 8 blastomeres into uterus"],
        ["GIFT", "Ovum from donor into fallopian tube"],
        ["ICSI", "Sperm injected directly into ovum"],
        ["AI / IUI", "Semen put into vagina or uterus (low sperm count)"]
      ]) },
    { h: "Ideal contraceptive", html: T(["Feature"], [
        ["User-friendly and easily available"], ["Effective and reversible"], ["No or few side effects"], ["Does not interfere with sexual drive"]
      ]) }
  ],
  facts: [
    "<b>Amniocentesis</b> for sex determination is banned in India (to stop female foeticide).",
    "Emergency contraception works if used <b>within 72 hours</b>.",
    "<b>Lactational amenorrhoea</b> works only up to about 6 months after birth.",
    "IUDs are ideal for <b>spacing</b> children.",
    "Surgical methods are <b>terminal</b> (hard to reverse)."
  ],
  solved: [
    { t: "Solved 1 · Saheli", m: 1, c: "An oral contraceptive developed by CDRI, Lucknow.",
      q: "Name it and how often it is taken.",
      a: ["<b>Saheli</b>, a non-steroidal pill taken <b>once a week</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Cu-T", m: 2, c: "Copper-releasing IUD.",
      q: "How does it prevent pregnancy?",
      a: ["Released <b>Cu ions suppress sperm motility</b> and their fertilising capacity; IUDs also increase phagocytosis of sperms. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · ZIFT vs IUT", m: 3, c: "Two embryo transfer methods.",
      q: "Distinguish ZIFT and IUT.",
      a: ["ZIFT: zygote or early embryo with <b>up to 8 blastomeres</b> into the <b>fallopian tube</b>. <span class=\"mk\">(1½)</span>", "IUT: embryo with <b>more than 8 blastomeres</b> into the <b>uterus</b>. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 4 · Contraception (5 marks)", m: 5, c: "Family planning.",
      q: "Classify contraceptive methods with one example each and how it works. Give two features of an ideal contraceptive.",
      a: ["Natural: periodic abstinence (avoid days 10–17). <span class=\"mk\">(1)</span>",
        "Barrier: condom (sperm cannot reach ovum). <span class=\"mk\">(1)</span>",
        "IUD: Cu-T (Cu ions reduce sperm motility). <span class=\"mk\">(1)</span>",
        "Oral pills (stop ovulation and implantation); surgical: vasectomy/tubectomy (block gamete transport). <span class=\"mk\">(1)</span>",
        "Ideal: reversible, few side effects (also user-friendly, effective). <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "Vasectomy cuts the: (a) fallopian tube (b) vas deferens (c) urethra (d) ureter",
    "GIFT transfers: (a) zygote to uterus (b) ovum to fallopian tube (c) sperm to vagina (d) embryo to uterus",
    "Not completely curable STI: (a) gonorrhoea (b) syphilis (c) genital herpes (d) trichomoniasis",
    "Lactational amenorrhoea is effective for up to: (a) 1 month (b) 6 months (c) 2 years (d) 5 years"
  ],
  practice: [
    { t: "P1 · ICSI", m: 1, c: "Expand ICSI.", n: 1 },
    { t: "P2 · Amniocentesis", m: 2, c: "Why is amniocentesis for sex determination banned?", n: 2 },
    { t: "P3 · STIs", m: 2, c: "Give two ways to prevent STIs.", n: 2 },
    { t: "P4 · MTP", m: 1, c: "When is MTP considered safest?", n: 1 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "What is infertility? Describe five assisted reproductive technologies.", n: 9 }
  ],
  key: [
    "<b>P1</b> <b>Intra-cytoplasmic sperm injection</b>.",
    "<b>P2</b> It was misused to detect and abort female foetuses.",
    "<b>P3</b> Avoid sex with unknown/multiple partners; always use condoms.",
    "<b>P4</b> In the <b>first trimester</b> (up to 12 weeks).",
    "<b>P5</b> Inability to conceive after 2 years of unprotected sex; IVF–ET, ZIFT, IUT, GIFT, ICSI, AI (any five).",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (c) · 4 (b)"
  ]
},
top: {
  ...PR.bioTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 3 marks: contraceptives, ART and STIs, often in a case-based question.",
  weights: [
    ["How contraceptives act", "★★★", "Naming without the mechanism"],
    ["ART techniques", "★★★", "Mixing ZIFT, IUT and GIFT"],
    ["STIs and prevention", "★★", "Calling HIV curable"],
    ["MTP and amniocentesis", "★★", "Not stating why it is banned"],
    ["Ideal contraceptive", "★★", "Listing only one feature"]
  ],
  defs: [
    "<b>Reproductive health:</b> total well-being in all aspects of reproduction: physical, emotional, behavioural and social.",
    "<b>MTP:</b> intentional or voluntary termination of pregnancy before full term.",
    "<b>Infertility:</b> inability to conceive after two years of unprotected sexual cohabitation.",
    "<b>Lactational amenorrhoea:</b> absence of menstruation during intense breastfeeding.",
    "<b>Amniocentesis:</b> test of amniotic fluid to detect chromosomal disorders in the foetus."
  ],
  traps: [
    ["Vasectomy is done in females.", "<b>False.</b> Males."],
    ["Cu-T releases copper ions.", "<b>True.</b>"],
    ["HIV and hepatitis B are fully curable.", "<b>False.</b>"],
    ["ZIFT transfers embryos with more than 8 blastomeres.", "<b>False.</b> Up to 8; IUT is more than 8."],
    ["Oral pills inhibit ovulation.", "<b>True.</b>"],
    ["Saheli is a steroidal pill taken daily.", "<b>False.</b> Non-steroidal, weekly."],
    ["Emergency contraceptives work within 72 hours.", "<b>True.</b>"],
    ["Surgical methods are easily reversible.", "<b>False.</b>"]
  ],
  extra: [
    { h: "Where each ART puts what", html: T(["Technique", "What", "Where"], [
        ["ZIFT", "Zygote/embryo ≤ 8 cells", "Fallopian tube"], ["IUT", "Embryo > 8 cells", "Uterus"], ["GIFT", "Donor ovum", "Fallopian tube"], ["IUI", "Semen", "Uterus"]
      ]) }
  ],
  bad: "Cu-T stops ovulation.",
  good: "Cu-T is an IUD: <b>Cu ions suppress sperm motility and fertilising capacity</b>, and IUDs increase phagocytosis of sperms in the uterus. Ovulation still happens.",
  keywords: "reproductive health · contraception · periodic abstinence · lactational amenorrhoea · barrier method · IUD · Cu-T · LNG-20 · oral pills · Saheli · vasectomy · tubectomy · MTP · STI · infertility · IVF · ZIFT · IUT · GIFT · ICSI · artificial insemination · amniocentesis.",
  hots: [
    { t: "H1 · Spacing", m: 2, c: "A couple wants a gap between two children.",
      q: "Which method suits them best? Why?",
      a: ["An <b>IUD</b> (e.g. Cu-T): effective, long-lasting and reversible. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Pills", m: 2, c: "Progestogen–oestrogen pills.",
      q: "Give two ways they prevent pregnancy.",
      a: ["They <b>inhibit ovulation and implantation</b> and change cervical mucus to block sperm. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Low sperm count", m: 2, c: "A man has a very low sperm count.",
      q: "Which ART would help? How?",
      a: ["<b>AI / IUI</b>: his semen is collected and placed in the vagina or uterus (or <b>ICSI</b> for very few sperms). <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Name four STIs (two curable, two not fully curable). Give two symptoms and three ways to prevent STIs. Why is early detection important?", n: 9 },
    { t: "T2 · Emergency", m: 1, c: "Within what time must emergency contraceptives be used?", n: 1 },
    { t: "T3 · MCQ", m: 1, c: "Surgical method in females: (a) tubectomy (b) vasectomy (c) MTP (d) IUD" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Lactational amenorrhoea can act as a natural contraceptive. R: Ovulation and menstruation do not occur during intense breastfeeding. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · IUD", m: 1, c: "Name a hormone-releasing IUD.", n: 1 }
  ],
  key: [
    "<b>T1</b> Curable: gonorrhoea, syphilis; not fully: HIV, hepatitis B. Symptoms: itching, discharge, pain. Prevention: safe sex, condoms, avoid shared needles. Untreated STIs can cause PID, infertility, ectopic pregnancy.",
    "<b>T2</b> <b>72 hours</b>.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> <b>LNG-20</b> (or Progestasert)."
  ]
}
});
