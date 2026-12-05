/* Printable packs · Class XII Biology · Ch 2 Human Reproduction. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "2", subject: "Biology", title: "Human Reproduction",
...PR.theory,
passMeta: "Free printable CBSE Class XII Biology Chapter 2 Human Reproduction pack for weak students: male and female reproductive systems, spermatogenesis, oogenesis, menstrual cycle, fertilisation, implantation, placenta, parturition and lactation.",
topMeta: "Free printable CBSE Class XII Biology Human Reproduction pack for full marks: gametogenesis flow charts, hormones of the menstrual cycle, sperm and Graafian follicle diagrams, placental hormones, traps and HOTS questions with answer key.",
passCard: "For students who find Biology hard: about 4 pages. Gametogenesis, menstrual cycle hormones and pregnancy events as tables, solved questions (incl. a 5-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: gametogenesis flow charts, cycle hormones, labelled diagrams, placental hormones, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.bioPass,
  pages: 4,
  lead: "This chapter carries about <b>6 marks</b>. Learn <b>spermatogenesis vs oogenesis</b>, the <b>menstrual cycle hormones</b>, and the <b>sperm</b> and <b>Graafian follicle</b> diagrams.",
  topics: [
    { h: "Gametogenesis", html: T(["Stage", "Spermatogenesis", "Oogenesis"], [
        ["Starts", "Puberty", "Before birth (in the fetus)"],
        ["Primary cell (2n)", "Primary spermatocyte", "Primary oocyte (arrested in prophase I)"],
        ["After meiosis I (n)", "2 secondary spermatocytes", "Secondary oocyte + first polar body"],
        ["Product per primary cell", "4 sperms", "1 ovum + polar bodies"]
      ]) },
    { h: "Cells and hormones", html: T(["Cell / gland", "Role"], [
        ["Leydig (interstitial) cells", "Secrete androgens (testosterone)"],
        ["Sertoli cells", "Nourish developing sperms"],
        ["Graafian follicle", "Secretes oestrogen; releases secondary oocyte"],
        ["Corpus luteum", "Secretes progesterone (keeps endometrium)"]
      ]) },
    { h: "Menstrual cycle (≈ 28 days)", html: T(["Phase (days)", "Events"], [
        ["Menstrual (1–5)", "Endometrium breaks down"],
        ["Follicular (5–13)", "FSH: follicle grows; oestrogen rebuilds endometrium"],
        ["Ovulation (≈ 14)", "LH surge releases the secondary oocyte"],
        ["Luteal (15–28)", "Corpus luteum makes progesterone; if no fertilisation it degenerates"]
      ]) },
    { h: "Pregnancy", html: T(["Event", "Key fact"], [
        ["Fertilisation", "Ampullary region of the fallopian tube"],
        ["Cleavage → blastocyst", "Trophoblast + inner cell mass (becomes embryo)"],
        ["Implantation", "Blastocyst embeds in the endometrium"],
        ["Placental hormones", "hCG, hPL, oestrogen, progesterone"],
        ["Parturition", "Foetal ejection reflex; oxytocin causes contractions"]
      ]) }
  ],
  facts: [
    "Testes lie in the <b>scrotum</b>, 2–2.5 °C below body temperature, needed for spermatogenesis.",
    "The <b>acrosome</b> of the sperm has enzymes to penetrate the ovum.",
    "The sex of the baby is decided by the <b>sperm</b> (X or Y).",
    "<b>Colostrum</b> contains IgA antibodies (passive immunity).",
    "Menopause: cycle stops around 50 years; menarche: first menstruation."
  ],
  solved: [
    { t: "Solved 1 · Fertilisation site", m: 1, c: "Human fertilisation.",
      q: "Where does it occur?",
      a: ["<b>Ampullary region</b> of the fallopian tube. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Ovulation", m: 2, c: "A sharp rise of one hormone in mid-cycle.",
      q: "Name it and its effect.",
      a: ["<b>LH surge</b> (around day 14) causes rupture of the Graafian follicle: <b>ovulation</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Compare", m: 3, c: "Spermatogenesis and oogenesis.",
      q: "Give three differences.",
      a: ["Starts at puberty vs before birth. <span class=\"mk\">(1)</span>", "4 sperms vs 1 ovum (+ polar bodies) per primary cell. <span class=\"mk\">(1)</span>", "Continuous vs cyclic with arrested stages. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Menstrual cycle (5 marks)", m: 5, c: "A 28-day menstrual cycle.",
      q: "Describe its phases with the hormones that control them. What happens if fertilisation occurs?",
      a: ["Menstrual (1–5): endometrium sheds because progesterone falls. <span class=\"mk\">(1)</span>",
        "Follicular (5–13): <b>FSH</b> grows follicles; follicles secrete <b>oestrogen</b>, which rebuilds the endometrium. <span class=\"mk\">(1)</span>",
        "Ovulation (≈ 14): <b>LH surge</b> releases the secondary oocyte. <span class=\"mk\">(1)</span>",
        "Luteal (15–28): corpus luteum secretes <b>progesterone</b> to keep the endometrium. <span class=\"mk\">(1)</span>",
        "If fertilised: hCG keeps the corpus luteum, progesterone stays high, so menstruation stops. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "Leydig cells secrete: (a) FSH (b) androgens (c) progesterone (d) oestrogen",
    "The corpus luteum mainly secretes: (a) oestrogen (b) progesterone (c) LH (d) hCG",
    "Hormone produced only during pregnancy: (a) FSH (b) hCG (c) LH (d) oxytocin",
    "The acrosome contains: (a) DNA (b) enzymes (c) mitochondria (d) yolk"
  ],
  practice: [
    { t: "P1 · Count", m: 1, c: "How many sperms form from 100 primary spermatocytes?", n: 1 },
    { t: "P2 · Count", m: 1, c: "How many ova form from 100 primary oocytes?", n: 1 },
    { t: "P3 · Sertoli", m: 2, c: "Give the function of Sertoli cells.", n: 2 },
    { t: "P4 · Colostrum", m: 2, c: "Why must a newborn be fed colostrum?", n: 2 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Draw a labelled diagram of a human sperm. Show spermatogenesis as a flow chart with the ploidy at each stage.", n: 9 }
  ],
  key: [
    "<b>P1</b> <b>400</b>.",
    "<b>P2</b> <b>100</b>.",
    "<b>P3</b> Nourish developing germ cells (sperms).",
    "<b>P4</b> It contains <b>IgA antibodies</b> that protect the newborn.",
    "<b>P5</b> Head (acrosome, nucleus), middle piece (mitochondria), tail. Spermatogonium (2n) → primary spermatocyte (2n) → secondary spermatocytes (n) → spermatids (n) → sperms (n).",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.bioTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 6 marks: gametogenesis, menstrual cycle hormones and diagrams.",
  weights: [
    ["Gametogenesis flow charts", "★★★", "Wrong ploidy at a stage"],
    ["Menstrual cycle hormones", "★★★", "Saying FSH causes ovulation"],
    ["Diagrams: sperm, Graafian follicle, seminiferous tubule", "★★★", "Missing labels"],
    ["Pregnancy and placenta", "★★", "Forgetting hCG's role"],
    ["Male and female accessory glands", "★★", "Mixing their secretions"]
  ],
  defs: [
    "<b>Spermiogenesis:</b> transformation of spermatids into sperms.",
    "<b>Spermiation:</b> release of sperms from the seminiferous tubules.",
    "<b>Ovulation:</b> release of the secondary oocyte from the Graafian follicle.",
    "<b>Implantation:</b> embedding of the blastocyst in the endometrium.",
    "<b>Parturition:</b> the process of giving birth."
  ],
  traps: [
    ["Oogenesis starts at puberty.", "<b>False.</b> Before birth."],
    ["The ovum released in humans is a secondary oocyte.", "<b>True.</b>"],
    ["FSH causes ovulation.", "<b>False.</b> LH surge."],
    ["Fertilisation occurs in the uterus.", "<b>False.</b> Ampulla."],
    ["The inner cell mass forms the embryo.", "<b>True.</b>"],
    ["Corpus luteum secretes progesterone.", "<b>True.</b>"],
    ["Mother's egg decides the sex of the baby.", "<b>False.</b>"],
    ["Oxytocin causes uterine contractions.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Chromosome numbers in humans", html: T(["Cell", "Chromosomes"], [
        ["Spermatogonium, primary spermatocyte, primary oocyte", "46"], ["Secondary spermatocyte, spermatid, sperm, secondary oocyte, ovum", "23"], ["Zygote", "46"]
      ]) }
  ],
  bad: "Ovulation happens because of FSH.",
  good: "FSH grows the follicle; the <b>LH surge</b> around day 14 ruptures the Graafian follicle and releases the <b>secondary oocyte</b> (ovulation).",
  keywords: "seminiferous tubule · Leydig cell · Sertoli cell · spermatogenesis · spermiogenesis · oogenesis · primary oocyte · polar body · Graafian follicle · ovulation · corpus luteum · FSH · LH surge · oestrogen · progesterone · ampulla · blastocyst · implantation · placenta · hCG · parturition · colostrum.",
  hots: [
    { t: "H1 · Pregnancy", m: 2, c: "Menstruation stops during pregnancy.",
      q: "Why?",
      a: ["hCG keeps the corpus luteum active; high <b>progesterone</b> maintains the endometrium and stops new ovulation. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Sex of baby", m: 2, c: "A family blames the mother for having only daughters.",
      q: "Explain scientifically.",
      a: ["All ova carry X; sperms carry X or Y. An X-sperm gives a girl, so the <b>father's sperm decides the sex</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Scrotum", m: 2, c: "Testes lie outside the abdomen.",
      q: "Why?",
      a: ["Spermatogenesis needs a temperature about <b>2–2.5 °C lower</b> than the body. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Show oogenesis as a flow chart with ploidy. Draw a labelled Graafian follicle. Give two differences from spermatogenesis.", n: 9 },
    { t: "T2 · Chromosomes", m: 2, c: "Give the chromosome number in a secondary oocyte, a spermatid and a primary spermatocyte.", n: 1 },
    { t: "T3 · MCQ", m: 1, c: "Hormone causing ovulation: (a) LH (b) FSH (c) progesterone (d) hCG" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Menstruation occurs when fertilisation does not take place. R: The corpus luteum degenerates, progesterone falls and the endometrium breaks down. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Blastocyst", m: 1, c: "Which part of the blastocyst becomes the embryo?", n: 1 }
  ],
  key: [
    "<b>T1</b> Oogonium (2n) → primary oocyte (2n) → secondary oocyte (n) + 1st polar body → ovum (n) + 2nd polar body. Follicle: ovum, zona pellucida, corona radiata, antrum, theca.",
    "<b>T2</b> <b>23, 23, 46</b>.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> <b>Inner cell mass</b>."
  ]
}
});
