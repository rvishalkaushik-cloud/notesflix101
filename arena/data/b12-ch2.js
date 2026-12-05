/* Revision Arena · Class XII Biology · Chapter 2 · Human Reproduction (rationalised syllabus). Original cases and wording. */
NFArena.register({
  id: "b12-ch2", cls: "XII", subject: "Biology", unit: "Chapter", num: "2",
  title: "Human Reproduction",
  tagline: "Male and female reproductive systems, spermatogenesis and oogenesis, the menstrual cycle, fertilisation and implantation, pregnancy, placenta, parturition and lactation.",
  notesLink: "../#b12-ch2",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Biology hard: about 4 pages. Gametogenesis, menstrual cycle hormones and pregnancy events as tables, solved questions (incl. a 5-mark one), MCQs and practice. Free to view, print and download as PDF.", url:"print/b12-ch2-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: gametogenesis flow charts, cycle hormones, labelled diagrams, placental hormones, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/b12-ch2-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    male: { n: "Male reproductive system", s: "systems" },
    female: { n: "Female reproductive system", s: "systems" },
    sperm: { n: "Spermatogenesis and sperm structure", s: "gameto" },
    oogen: { n: "Oogenesis", s: "gameto" },
    cycle: { n: "Menstrual cycle and its hormones", s: "cycle" },
    fert: { n: "Fertilisation and implantation", s: "pregnancy" },
    placenta: { n: "Pregnancy, placenta and embryonic development", s: "pregnancy" },
    birth: { n: "Parturition and lactation", s: "pregnancy" }
  },
  overview: {
    text: "Humans reproduce sexually and are <b>viviparous</b>. The <b>testes</b> make sperm in seminiferous tubules and testosterone in Leydig cells; the <b>ovaries</b> make ova and the hormones oestrogen and progesterone. <b>Gametogenesis</b>, the <b>menstrual cycle</b> and pregnancy are controlled by GnRH, FSH and LH. Fertilisation happens in the <b>ampulla</b> of the oviduct; the embryo implants in the uterus as a blastocyst, and a <b>placenta</b> nourishes it for about nine months until <b>parturition</b>, after which the mother <b>lactates</b>.",
    points: [
      "One primary spermatocyte → 4 sperm; one primary oocyte → 1 ovum (+ polar bodies).",
      "Menstrual cycle ≈ 28 days; ovulation around day 14 after an LH surge.",
      "Corpus luteum secretes progesterone, which keeps the endometrium ready.",
      "Placenta: exchange organ and endocrine gland (hCG, hPL, oestrogen, progesterone, relaxin)."
    ],
    map: {
      center: "Human reproduction",
      branches: [
        { t: "Organs", c: ["Testes, ducts, glands", "Ovaries, oviduct, uterus"] },
        { t: "Gametes", c: ["Spermatogenesis", "Oogenesis", "Hormone control"] },
        { t: "Cycle", c: ["Menstrual phase", "Follicular phase", "Ovulation", "Luteal phase"] },
        { t: "Pregnancy", c: ["Fertilisation", "Implantation", "Placenta", "Birth, lactation"] }
      ]
    }
  },
  sections: [
    {
      id: "systems", title: "Reproductive systems", sub: "Organs and their roles", icon: "🧬", color: "#2F6BFF",
      quick: [
        "Testes sit in the <b>scrotum</b>, 2–2.5 °C below body temperature, which is needed for sperm formation.",
        "Each testis has lobules with <b>seminiferous tubules</b>, lined by germ cells and <b>Sertoli cells</b> (nourish sperm). <b>Leydig (interstitial) cells</b> between tubules secrete <b>androgens</b> (testosterone).",
        "Male ducts: rete testis → vasa efferentia → <b>epididymis</b> (sperm mature and are stored) → <b>vas deferens</b> → ejaculatory duct → urethra.",
        "Accessory glands: <b>seminal vesicles</b>, <b>prostate</b> and bulbourethral glands add fluid that nourishes sperm and helps lubrication; sperm + secretions = semen.",
        "Female: two <b>ovaries</b> (ova + oestrogen, progesterone), <b>oviducts</b> (infundibulum with fimbriae, ampulla, isthmus), <b>uterus</b> and vagina.",
        "Uterine wall: outer <b>perimetrium</b>, muscular <b>myometrium</b> (contracts in labour) and inner glandular <b>endometrium</b> (changes in each cycle)."
      ],
      cards: [
        { t: "Cell hook", tag: "hook", b: "<p><b>“Sertoli serves, Leydig lends hormone.”</b> Sertoli cells nourish; Leydig cells make testosterone.</p>" }
      ],
      exam: ["Draw and label both systems.", "Give one function for each accessory gland."]
    },
    {
      id: "gameto", title: "Gametogenesis", sub: "Making sperm and ova", icon: "🔬", color: "#12B5A6",
      quick: [
        "<b>Spermatogenesis</b> (starts at puberty): spermatogonia (2n = 46) → primary spermatocytes (46) → meiosis I → secondary spermatocytes (23) → meiosis II → spermatids (23) → <b>spermiogenesis</b> → sperm.",
        "One primary spermatocyte gives <b>4 sperm</b>. Release from Sertoli cells is <b>spermiation</b>.",
        "Control: hypothalamus <b>GnRH</b> → pituitary <b>LH</b> (acts on Leydig cells → androgens) and <b>FSH</b> (acts on Sertoli cells → spermiogenesis).",
        "Sperm: <b>head</b> (nucleus + acrosome with enzymes to enter the egg), <b>middle piece</b> (mitochondria for energy), <b>tail</b> (movement).",
        "<b>Oogenesis</b> starts before birth: oogonia → primary oocytes, which pause in prophase I inside primary follicles. At puberty, a primary oocyte completes meiosis I to give a large <b>secondary oocyte</b> and a small first polar body.",
        "The secondary oocyte (23) is released at ovulation from the <b>Graafian follicle</b>; meiosis II finishes only if a sperm enters, giving the ovum and a second polar body. One primary oocyte → <b>1 ovum</b>."
      ],
      cards: [
        { t: "Worked: counting gametes", tag: "numerical", b: "<p>100 primary spermatocytes → <b>400 sperm</b>. 100 primary oocytes → <b>100 ova</b> (and up to 300 polar bodies).</p>" }
      ],
      exam: ["Draw the flow chart with chromosome numbers.", "Compare spermatogenesis and oogenesis in a table."]
    },
    {
      id: "cycle", title: "The menstrual cycle", sub: "Hormones and phases", icon: "📅", color: "#FF8A1F",
      quick: [
        "The cycle repeats about every <b>28/29 days</b> from <b>menarche</b> (first cycle) to <b>menopause</b> (around 50 years).",
        "<b>Menstrual phase</b> (days 1–5): the endometrium breaks down and flows out, because the egg was not fertilised and progesterone fell.",
        "<b>Follicular (proliferative) phase</b>: FSH and LH rise; follicles grow into a Graafian follicle; it secretes <b>oestrogen</b>, which rebuilds the endometrium.",
        "<b>Ovulation</b> (about day 14): an <b>LH surge</b> makes the Graafian follicle rupture and release the secondary oocyte.",
        "<b>Luteal (secretory) phase</b>: the follicle remains become the <b>corpus luteum</b>, which secretes <b>progesterone</b> to maintain the endometrium for implantation.",
        "No fertilisation: the corpus luteum degenerates, progesterone drops and menstruation begins again. Pregnancy: menstruation stops."
      ],
      cards: [
        { t: "Phase hook", tag: "hook", b: "<p><b>“Flow, grow, go, glow.”</b> Menstrual, follicular, ovulation, luteal (corpus luteum).</p>" }
      ],
      exam: ["Draw hormone curves for FSH, LH, oestrogen, progesterone.", "Link each phase to ovary and uterus changes."]
    },
    {
      id: "pregnancy", title: "Fertilisation to birth", sub: "From zygote to baby", icon: "👶", color: "#7B4DFF",
      quick: [
        "<b>Fertilisation</b> happens in the <b>ampulla</b>; a sperm's acrosome enzymes help it enter the zona pellucida, which then blocks other sperm. Sex is decided by the sperm (X or Y).",
        "<b>Cleavage</b> (mitosis) as the zygote moves down: 2, 4, 8, 16 cells (<b>morula</b>) → <b>blastocyst</b> with an outer trophoblast and an inner cell mass.",
        "<b>Implantation</b>: the blastocyst embeds in the endometrium; trophoblast forms chorionic villi; the inner cell mass becomes the embryo (stem cells).",
        "<b>Placenta</b>: links embryo and mother via the umbilical cord; exchanges O₂, nutrients, CO₂ and wastes; secretes <b>hCG, hPL, oestrogen, progesterone</b> and later <b>relaxin</b>.",
        "Development: heart forms after about 1 month; limbs and digits by the end of month 2; most major organs by 12 weeks; first movements and hair around month 5; birth after about 9 months.",
        "<b>Parturition</b>: the foetal ejection reflex triggers <b>oxytocin</b>, causing strong uterine contractions. <b>Lactation</b>: the first milk, <b>colostrum</b>, carries antibodies (IgA) that protect the newborn."
      ],
      cards: [
        { t: "Placenta hook", tag: "hook", b: "<p><b>“Lung, gut, kidney and gland for the foetus.”</b> The placenta does all four jobs.</p>" }
      ],
      exam: ["List placental hormones.", "Explain why the father decides the baby's sex."]
    }
  ],
  flashcards: [
    { k: "Fact", c: "male", q: "Why are testes in the scrotum?", a: "They need a temperature 2–2.5 °C below body temperature." },
    { k: "Cell", c: "male", q: "Which cells secrete testosterone?", a: "Leydig (interstitial) cells." },
    { k: "Cell", c: "male", q: "Which cells nourish developing sperm?", a: "Sertoli cells." },
    { k: "Organ", c: "male", q: "Where do sperm mature and get stored?", a: "Epididymis." },
    { k: "Layer", c: "female", q: "Muscular layer of the uterus?", a: "Myometrium." },
    { k: "Part", c: "female", q: "Finger-like projections of the oviduct?", a: "Fimbriae." },
    { k: "Count", c: "sperm", q: "Sperm from one primary spermatocyte?", a: "Four." },
    { k: "Part", c: "sperm", q: "Role of the acrosome?", a: "Enzymes help the sperm enter the egg." },
    { k: "Hormone", c: "sperm", q: "Hormone that acts on Sertoli cells?", a: "FSH." },
    { k: "Count", c: "oogen", q: "Ova from one primary oocyte?", a: "One." },
    { k: "Cell", c: "oogen", q: "What is released at ovulation?", a: "Secondary oocyte." },
    { k: "Hormone", c: "cycle", q: "Trigger for ovulation?", a: "LH surge." },
    { k: "Hormone", c: "cycle", q: "Main hormone of the corpus luteum?", a: "Progesterone." },
    { k: "Phase", c: "cycle", q: "Cause of menstruation?", a: "Fall in progesterone when there is no fertilisation." },
    { k: "Site", c: "fert", q: "Where does fertilisation occur?", a: "Ampulla of the oviduct." },
    { k: "Stage", c: "fert", q: "Stage that implants?", a: "Blastocyst." },
    { k: "Hormone", c: "placenta", q: "Hormone detected by pregnancy tests?", a: "hCG." },
    { k: "Hormone", c: "birth", q: "Hormone causing labour contractions?", a: "Oxytocin." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Counting gametes",
      text: "<p>A biology teacher asks: 50 primary spermatocytes and 50 primary oocytes complete gametogenesis.</p>",
      qs: [
        { q: "How many sperm and how many ova are formed? Explain the difference.", m: 3, type: "Gametogenesis", c: "oogen", hint: "4 vs 1.", points: [{ p: "200 sperm (4 each)", m: 1, k: ["200"] }, { p: "50 ova (1 each)", m: 1, k: ["50"] }, { p: "Oogenesis has unequal divisions: polar bodies get little cytoplasm", m: 1, k: ["polar bod", "unequal"] }], structure: ["Two counts, reason."], model: "<p><b>200 sperm</b>, because each primary spermatocyte gives four. <b>50 ova</b>, because each primary oocyte gives one ovum. In oogenesis the cytoplasm divides <b>unequally</b>; the small cells (<b>polar bodies</b>) degenerate, so the single ovum keeps most of the food reserve.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Why the scrotum?",
      text: "<p>A student asks why the testes hang outside the abdomen in the scrotum.</p>",
      qs: [
        { q: "Explain the reason.", m: 1, type: "Male system", c: "male", hint: "Temperature.", points: [{ p: "Sperm formation needs about 2–2.5 °C below body temperature", m: 1, k: ["lower temperature", "2–2.5", "below body"] }], structure: ["One line."], model: "<p>The scrotum keeps the testes <b>2–2.5 °C below body temperature</b>, which is needed for normal sperm production.</p>" },
        { q: "Name the two cell types in testes and their roles.", m: 2, type: "Cells", c: "male", hint: "Sertoli, Leydig.", points: [{ p: "Sertoli cells nourish developing sperm", m: 1, k: ["sertoli"] }, { p: "Leydig cells secrete testosterone", m: 1, k: ["leydig", "testosterone"] }], structure: ["Two cells."], model: "<p><b>Sertoli cells</b> line the seminiferous tubules and <b>nourish</b> germ cells. <b>Leydig cells</b> between tubules secrete <b>androgens (testosterone)</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "A cycle diary",
      text: "<p>A health worker explains the menstrual cycle to a group of college students, using a 28-day calendar.</p>",
      qs: [
        { q: "Describe what happens in the ovary and uterus in the follicular phase and at ovulation.", m: 2, type: "Cycle", c: "cycle", hint: "Oestrogen, LH surge.", points: [{ p: "Follicular: follicles grow under FSH; oestrogen rebuilds endometrium", m: 1, k: ["oestrogen", "follicle"] }, { p: "Ovulation (~day 14): LH surge ruptures Graafian follicle, releasing secondary oocyte", m: 1, k: ["lh surge", "graafian"] }], structure: ["Two stages."], model: "<p><b>Follicular phase</b>: under FSH and LH, primary follicles grow into a <b>Graafian follicle</b>, which secretes <b>oestrogen</b>; the endometrium regrows. <b>Ovulation</b> (about day 14): an <b>LH surge</b> ruptures the Graafian follicle and releases the <b>secondary oocyte</b>.</p>" },
        { q: "Why does menstruation stop during pregnancy?", m: 2, type: "Hormones", c: "cycle", hint: "Progesterone stays high.", points: [{ p: "Corpus luteum (and later placenta) keeps progesterone high", m: 1, k: ["progesterone", "corpus luteum"] }, { p: "The endometrium is maintained, so it does not shed", m: 1, k: ["endometrium", "maintained"] }], structure: ["Hormone, effect."], model: "<p>hCG keeps the <b>corpus luteum</b> active, and later the placenta also secretes <b>progesterone</b>. High progesterone <b>maintains the endometrium</b>, so it does not break down.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "From zygote to implant",
      text: "<p>An embryologist tracks a fertilised egg over its first week.</p>",
      qs: [
        { q: "Trace the stages from zygote to implantation and where they occur.", m: 3, type: "Early development", c: "fert", hint: "Ampulla → uterus.", points: [{ p: "Fertilisation in ampulla; cleavage as it moves down", m: 1, k: ["ampulla", "cleavage"] }, { p: "Morula (8–16 cells) then blastocyst", m: 1, k: ["morula", "blastocyst"] }, { p: "Blastocyst implants in endometrium; trophoblast attaches", m: 1, k: ["implant", "trophoblast"] }], structure: ["Three stages."], model: "<p>The zygote forms in the <b>ampulla</b> and divides by <b>cleavage</b> as it moves down the oviduct, forming a <b>morula</b> (8–16 cells). In the uterus it becomes a <b>blastocyst</b>: an outer <b>trophoblast</b> and an inner cell mass. The trophoblast attaches to the <b>endometrium</b> and the blastocyst embeds (<b>implantation</b>).</p>" },
        { q: "What does the inner cell mass become?", m: 1, type: "Inner cell mass", c: "fert", hint: "Stem cells.", points: [{ p: "The embryo (it contains stem cells that form all tissues)", m: 1, k: ["embryo", "stem cell"] }], structure: ["One line."], model: "<p>It becomes the <b>embryo</b>; its <b>stem cells</b> can form all tissues and organs.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "A pregnancy test and a birth",
      text: "<p>A home pregnancy test detects a hormone in urine. Months later, the baby is born and nursed.</p>",
      qs: [
        { q: "Which hormone does the test detect, where is it made, and what does it do?", m: 2, type: "Placenta", c: "placenta", hint: "Chorionic.", points: [{ p: "hCG (human chorionic gonadotropin), from the placenta/trophoblast", m: 1, k: ["hcg"] }, { p: "Keeps the corpus luteum producing progesterone", m: 1, k: ["corpus luteum", "progesterone"] }], structure: ["Hormone, role."], model: "<p>It detects <b>hCG</b>, made by the trophoblast/placenta. hCG keeps the <b>corpus luteum</b> active so that progesterone stays high in early pregnancy.</p>" },
        { q: "Explain how labour is triggered and why the first milk matters.", m: 3, type: "Birth and lactation", c: "birth", hint: "Foetal ejection reflex; colostrum.", points: [{ p: "Fully developed foetus and placenta send signals: foetal ejection reflex", m: 1, k: ["foetal ejection", "reflex"] }, { p: "Oxytocin released → strong uterine contractions (positive feedback)", m: 1, k: ["oxytocin"] }, { p: "Colostrum has antibodies (IgA) that protect the newborn", m: 1, k: ["colostrum", "antibod", "iga"] }], structure: ["Trigger, hormone, milk."], model: "<p>Signals from the mature foetus and placenta cause mild contractions: the <b>foetal ejection reflex</b>. This makes the pituitary release <b>oxytocin</b>, which causes stronger contractions, which release more oxytocin (<b>positive feedback</b>), until the baby is born.</p><p>The first milk, <b>colostrum</b>, is rich in <b>antibodies (IgA)</b> that protect the newborn from infections.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "male", q: "Testosterone is secreted by:", o: ["Leydig cells", "Sertoli cells", "Spermatogonia", "Prostate"], a: 0, hint: "Interstitial.", why: "<b>Leydig cells</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "fert", q: "Fertilisation in humans normally occurs in the:", o: ["Ampulla", "Uterus", "Vagina", "Ovary"], a: 0, hint: "Oviduct.", why: "<b>Ampulla</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "birth", q: "The hormone that causes uterine contractions during labour is:", o: ["Oxytocin", "Prolactin", "Progesterone", "FSH"], a: 0, hint: "Foetal ejection reflex.", why: "<b>Oxytocin</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "cycle", q: "Ovulation is triggered by a surge of:", o: ["LH", "FSH", "Progesterone", "Oxytocin"], a: 0, hint: "Mid-cycle peak.", why: "<b>LH</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "oogen", q: "The cell released from the ovary at ovulation is a:", o: ["Secondary oocyte", "Primary oocyte", "Mature ovum", "Oogonium"], a: 0, hint: "Meiosis II pending.", why: "<b>Secondary oocyte</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "sperm", q: "The number of chromosomes in a human secondary spermatocyte is:", o: ["23", "46", "92", "22"], a: 0, hint: "After meiosis I.", why: "<b>23</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "placenta", q: "Which hormone is produced only during pregnancy?", o: ["hCG", "Oestrogen", "Progesterone", "LH"], a: 0, hint: "Chorionic.", why: "<b>hCG</b> (also hPL, relaxin)." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "cycle", q: "If fertilisation does not occur, the corpus luteum degenerates, causing:", o: ["Fall in progesterone and menstruation", "Ovulation", "Rise in hCG", "Implantation"], a: 0, hint: "Progesterone withdrawal.", why: "<b>Menstruation</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "oogen", q: "One primary oocyte forms only one ovum.", r: "Meiotic divisions in oogenesis give small polar bodies that degenerate.", a: 0, hint: "Unequal cytoplasm.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "fert", q: "The sex of a baby is determined by the father.", r: "Sperm carry either an X or a Y chromosome, while all ova carry X.", a: 0, hint: "XY.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "sperm", q: "Spermatogenesis starts before birth.", r: "Oogenesis begins in the foetal ovary.", a: 3, hint: "Starts at puberty.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "female", q: "The myometrium contracts strongly during childbirth.", a: true, hint: "Muscle layer.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "sperm", q: "The middle piece of a sperm contains mitochondria.", a: true, hint: "Energy.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "cycle", q: "Progesterone is secreted mainly by the Graafian follicle.", a: false, hint: "Corpus luteum.", why: "False." },
    { id: "q15", t: "match", d: "E", m: 4, c: "male", q: "Match the structure with its function.", pairs: [["Epididymis", "Sperm maturation and storage"], ["Seminal vesicle", "Adds fluid to semen"], ["Sertoli cell", "Nourishes germ cells"], ["Leydig cell", "Secretes androgens"]], hint: "Functions.", why: "Standard functions." },
    { id: "q16", t: "match", d: "M", m: 4, c: "cycle", q: "Match the phase with its main event.", pairs: [["Menstrual phase", "Endometrium breaks down"], ["Follicular phase", "Graafian follicle grows; oestrogen rises"], ["Ovulation", "LH surge releases oocyte"], ["Luteal phase", "Corpus luteum secretes progesterone"]], hint: "Phases.", why: "Cycle events." },
    { id: "q17", t: "match", d: "M", m: 4, c: "placenta", q: "Match the month of pregnancy with the development.", pairs: [["End of month 1", "Heart forms"], ["End of month 2", "Limbs and digits"], ["End of month 3 (12 weeks)", "Most major organs formed"], ["Month 5", "First movements, hair on head"]], hint: "Timeline.", why: "Developmental timeline." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "female", q: "The inner glandular layer of the uterus is the ______.", acc: ["endometrium"], hint: "Sheds monthly.", why: "<b>Endometrium</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "fert", q: "The 8–16-cell stage of the embryo is the ______.", acc: ["morula"], hint: "Mulberry.", why: "<b>Morula</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "birth", q: "The first milk, rich in antibodies, is called ______.", acc: ["colostrum"], hint: "IgA.", why: "<b>Colostrum</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "sperm", q: "60 primary spermatocytes produce ______ sperm.", acc: ["240"], hint: "× 4.", why: "<b>240</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "cycle", q: "What is the first menstruation at puberty called?", acc: ["menarche"], hint: "Starts with 'men'.", why: "<b>Menarche</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "sperm", q: "Name the transformation of spermatids into sperm.", acc: ["spermiogenesis"], hint: "Not spermiation.", why: "<b>Spermiogenesis</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "sperm", q: "Describe spermatogenesis with chromosome numbers at each stage.", hint: "Flow chart.", why: "", points: [{ p: "Spermatogonia (46) → primary spermatocytes (46)", m: 1, k: ["46", "primary"] }, { p: "Meiosis I → secondary spermatocytes (23); meiosis II → spermatids (23)", m: 1, k: ["23", "secondary", "spermatid"] }, { p: "Spermiogenesis → sperm; spermiation releases them", m: 1, k: ["spermiogenesis", "spermiation"] }], model: "<p>At puberty, <b>spermatogonia</b> (2n = 46) in the seminiferous tubules multiply by mitosis; some enlarge into <b>primary spermatocytes</b> (46). Meiosis I gives two <b>secondary spermatocytes</b> (23 each); meiosis II gives four <b>spermatids</b> (23). Spermatids change into <b>sperm</b> by <b>spermiogenesis</b>, and sperm are released from Sertoli cells by <b>spermiation</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "oogen", q: "Give three differences between spermatogenesis and oogenesis.", hint: "Timing, number, cytoplasm.", why: "", points: [{ p: "Spermatogenesis starts at puberty; oogenesis starts before birth", m: 1, k: ["puberty", "before birth"] }, { p: "One primary spermatocyte → 4 sperm; one primary oocyte → 1 ovum", m: 1, k: ["4", "1"] }, { p: "Equal divisions vs unequal with polar bodies", m: 1, k: ["equal", "polar bod"] }], model: "<p>(1) <b>Timing</b>: spermatogenesis begins at puberty and continues lifelong; oogenesis begins before birth and pauses until puberty. (2) <b>Output</b>: one primary spermatocyte gives <b>four sperm</b>; one primary oocyte gives <b>one ovum</b>. (3) <b>Cytoplasm</b>: divisions are equal in spermatogenesis but unequal in oogenesis, producing <b>polar bodies</b>.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "cycle", q: "Describe the phases of the menstrual cycle and the role of hormones in each.", hint: "Four phases.", why: "", points: [{ p: "Menstrual (days 1–5): endometrium sheds after progesterone falls", m: 1, k: ["menstrual", "progesterone"] }, { p: "Follicular: FSH/LH; Graafian follicle; oestrogen regrows endometrium", m: 1, k: ["follicular", "oestrogen"] }, { p: "Ovulation (~day 14): LH surge", m: 1, k: ["lh surge"] }, { p: "Luteal: corpus luteum secretes progesterone to maintain endometrium", m: 1, k: ["luteal", "corpus luteum"] }], model: "<p><b>Menstrual phase</b> (days 1–5): the endometrium breaks down because progesterone has fallen. <b>Follicular phase</b>: FSH and LH from the pituitary make follicles grow into a Graafian follicle, which secretes <b>oestrogen</b>; the endometrium regenerates. <b>Ovulation</b> (about day 14): an <b>LH surge</b> ruptures the follicle and releases the secondary oocyte. <b>Luteal phase</b>: the <b>corpus luteum</b> secretes <b>progesterone</b>, keeping the endometrium ready; if no fertilisation, it degenerates and a new cycle starts.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "placenta", q: "Describe the structure and functions of the placenta.", hint: "Villi, cord, hormones.", why: "", points: [{ p: "Chorionic villi interlock with uterine tissue; joined to embryo by umbilical cord", m: 1, k: ["villi", "umbilical"] }, { p: "Exchange of O₂, nutrients, CO₂ and wastes (blood does not mix)", m: 1, k: ["exchange", "oxygen", "waste"] }, { p: "Endocrine: hCG, hPL, oestrogen, progesterone, relaxin", m: 1, k: ["hcg", "hpl", "relaxin"] }, { p: "Protects the foetus and passes some antibodies", m: 1, k: ["antibod", "protect"] }], model: "<p>The placenta forms where the <b>chorionic villi</b> of the trophoblast interlock with the uterine tissue; it joins the embryo through the <b>umbilical cord</b>.</p><p>It lets <b>oxygen and nutrients</b> pass to the foetus and <b>CO₂ and wastes</b> pass to the mother, without the two bloods mixing. It is also an <b>endocrine organ</b>, secreting <b>hCG, hPL, oestrogen, progesterone</b> and, late in pregnancy, <b>relaxin</b>. It passes some maternal antibodies and acts as a barrier to many harmful substances.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "fert", q: "(a) Describe fertilisation in humans and how polyspermy is prevented. (b) Trace development up to implantation. (c) Explain parturition and the role of hormones. (d) Why is breastfeeding recommended in the first months?", hint: "Ampulla to birth.", why: "", points: [{ p: "(a) Sperm meets secondary oocyte in ampulla; acrosome enzymes; zona changes to block other sperm", m: 1, k: ["acrosome", "zona"] }, { p: "(a) Meiosis II completes; nuclei fuse to form zygote", m: 1, k: ["meiosis ii", "zygote"] }, { p: "(b) Cleavage → morula → blastocyst → implantation in endometrium", m: 1, k: ["morula", "blastocyst", "implant"] }, { p: "(c) Foetal ejection reflex → oxytocin → contractions (positive feedback)", m: 1, k: ["oxytocin", "reflex"] }, { p: "(c) Relaxin softens pelvic ligaments", m: 1, k: ["relaxin"] }, { p: "(d) Colostrum and milk give nutrition and antibodies (IgA)", m: 1, k: ["colostrum", "antibod"] }], model: "<p>(a) In the <b>ampulla</b>, a sperm meets the secondary oocyte. <b>Acrosome</b> enzymes help it pass through the coats; its entry changes the <b>zona pellucida</b> so that no other sperm can enter (blocking polyspermy). Entry triggers completion of <b>meiosis II</b>, and the sperm and ovum nuclei fuse to form the <b>zygote</b>.</p><p>(b) The zygote divides by <b>cleavage</b> as it moves to the uterus: 2, 4, 8 cells, then a <b>morula</b>, then a <b>blastocyst</b> (trophoblast + inner cell mass). The trophoblast attaches to the endometrium and the blastocyst embeds: <b>implantation</b>.</p><p>(c) At full term, signals from the foetus and placenta cause mild contractions (<b>foetal ejection reflex</b>), which trigger <b>oxytocin</b> release; oxytocin causes stronger contractions, releasing more oxytocin (<b>positive feedback</b>), until birth. <b>Relaxin</b> softens pelvic ligaments.</p><p>(d) The first milk, <b>colostrum</b>, carries <b>antibodies (IgA)</b>; breast milk gives complete nutrition and protects against infections.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "placenta", q: "Home pregnancy kits work by detecting in urine:", o: ["hCG", "Oxytocin", "Prolactin", "Testosterone"], a: 0, hint: "Pregnancy-only hormone.", why: "<b>hCG</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "birth", q: "Doctors sometimes give an injection to start labour. It most likely contains:", o: ["Oxytocin", "FSH", "Testosterone", "Insulin"], a: 0, hint: "Contractions.", why: "<b>Oxytocin</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "cycle", passage: "A woman has a regular 28-day cycle; her period starts on day 1.", q: "Ovulation is most likely on about:", o: ["Day 14", "Day 1", "Day 5", "Day 28"], a: 0, hint: "Mid-cycle.", why: "<b>Day 14</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "cycle", passage: "After ovulation in the same woman, the ruptured follicle changes.", q: "It becomes the:", o: ["Corpus luteum", "Graafian follicle", "Morula", "Placenta"], a: 0, hint: "Yellow body.", why: "<b>Corpus luteum</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "cycle", passage: "Her egg is not fertilised that month.", q: "The next event is:", o: ["Corpus luteum degenerates, progesterone falls, menstruation", "Implantation", "LH surge", "hCG rises"], a: 0, hint: "No support.", why: "<b>Menstruation</b> follows." }
  ],
  find: {
    mcq: [
      { s: "Cells between tubules that make testosterone.", o: ["Leydig cells", "Sertoli cells", "Spermatids", "Fimbriae"], a: 0, c: "male", d: "E", why: "<b>Leydig</b>." },
      { s: "Coiled tube where sperm mature.", o: ["Epididymis", "Vas deferens", "Urethra", "Oviduct"], a: 0, c: "male", d: "M", why: "<b>Epididymis</b>." },
      { s: "Finger-like ends of the oviduct catch the oocyte.", o: ["Fimbriae", "Myometrium", "Ampulla", "Cervix"], a: 0, c: "female", d: "E", why: "<b>Fimbriae</b>." },
      { s: "Uterine layer that sheds monthly.", o: ["Endometrium", "Myometrium", "Perimetrium", "Zona"], a: 0, c: "female", d: "M", why: "<b>Endometrium</b>." },
      { s: "Head, middle piece and tail.", o: ["Sperm", "Ovum", "Blastocyst", "Morula"], a: 0, c: "sperm", d: "E", why: "<b>Sperm</b>." },
      { s: "Spermatid changes shape into a sperm.", o: ["Spermiogenesis", "Spermiation", "Oogenesis", "Cleavage"], a: 0, c: "sperm", d: "M", why: "<b>Spermiogenesis</b>." },
      { s: "Small cells that degenerate in oogenesis.", o: ["Polar bodies", "Sertoli cells", "Spermatids", "Trophoblast"], a: 0, c: "oogen", d: "M", why: "<b>Polar bodies</b>." },
      { s: "Meiosis II completes only when a sperm enters.", o: ["Oogenesis", "Spermatogenesis", "Cleavage", "Lactation"], a: 0, c: "oogen", d: "C", why: "<b>Oogenesis</b>." },
      { s: "LH surge releases the oocyte.", o: ["Ovulation", "Menstruation", "Implantation", "Parturition"], a: 0, c: "cycle", d: "E", why: "<b>Ovulation</b>." },
      { s: "Yellow body that keeps the endometrium ready.", o: ["Corpus luteum", "Graafian follicle", "Placenta", "Morula"], a: 0, c: "cycle", d: "M", why: "<b>Corpus luteum</b>." },
      { s: "Sperm meets oocyte in the ampulla.", o: ["Fertilisation", "Implantation", "Ovulation", "Parturition"], a: 0, c: "fert", d: "E", why: "<b>Fertilisation</b>." },
      { s: "Blastocyst embeds in the uterine wall.", o: ["Implantation", "Fertilisation", "Cleavage", "Ovulation"], a: 0, c: "fert", d: "M", why: "<b>Implantation</b>." },
      { s: "Exchange organ that also makes hCG.", o: ["Placenta", "Ovary", "Pituitary", "Epididymis"], a: 0, c: "placenta", d: "E", why: "<b>Placenta</b>." },
      { s: "Heart forms after the first month.", o: ["Embryonic development timeline", "Menstrual cycle", "Spermatogenesis", "Lactation"], a: 0, c: "placenta", d: "C", why: "<b>Development</b>." },
      { s: "Oxytocin and the foetal ejection reflex.", o: ["Parturition", "Ovulation", "Fertilisation", "Menarche"], a: 0, c: "birth", d: "M", why: "<b>Parturition</b>." },
      { s: "First milk rich in IgA.", o: ["Colostrum (lactation)", "Semen", "Amniotic fluid", "Endometrium"], a: 0, c: "birth", d: "C", why: "<b>Colostrum</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Leydig cells.", "Male reproductive system", "male"], ["Myometrium.", "Female reproductive system", "female"], ["4 sperm per spermatocyte.", "Spermatogenesis and sperm structure", "sperm"], ["Polar bodies.", "Oogenesis", "oogen"], ["LH surge.", "Menstrual cycle and its hormones", "cycle"], ["Oxytocin.", "Parturition and lactation", "birth"]] }
    ],
    wrong: [
      { stmts: ["Leydig cells secrete testosterone.", "Sertoli cells nourish sperm.", "Sperm mature in the vas deferens.", "Testes sit 2–2.5 °C below body temperature."], a: 2, c: "male", why: "They mature in the <b>epididymis</b>." },
      { stmts: ["Ovulation follows an LH surge.", "The corpus luteum secretes progesterone.", "Menstruation is caused by rising progesterone.", "The cycle lasts about 28 days."], a: 2, c: "cycle", why: "It follows a <b>fall</b> in progesterone." },
      { stmts: ["Fertilisation occurs in the ampulla.", "The morula implants in the uterus.", "hCG is made by the placenta.", "Oxytocin causes labour contractions."], a: 1, c: "fert", why: "The <b>blastocyst</b> implants." }
    ],
    para: [
      { target: "Menstrual cycle and its hormones", c: "cycle", sents: ["A clinic chart showed a hormone peak in the middle of a 28-day cycle.", "The LH surge on day 14 burst the Graafian follicle and released an oocyte.", "The chart was laminated.", "The nurse was friendly."], a: 1, why: "<b>Cycle</b>." },
      { target: "Pregnancy, placenta and embryonic development", c: "placenta", sents: ["A doctor showed an ultrasound of a growing foetus.", "She explained that the placenta passes oxygen and food to it and makes pregnancy hormones.", "The screen was grey.", "The room was quiet."], a: 1, why: "<b>Placenta</b>." },
      { target: "Spermatogenesis and sperm structure", c: "sperm", sents: ["A slide showed many tiny cells with long tails.", "Each had a head with an acrosome and a middle piece full of mitochondria.", "The microscope was old.", "It was a Tuesday."], a: 1, why: "<b>Sperm</b>." }
    ],
    explain: [
      { s: "Only one ovum forms from a primary oocyte.", o: ["Unequal divisions put most cytoplasm into one cell; polar bodies degenerate", "Meiosis fails", "Ova die", "FSH is low"], a: 0, c: "oogen", why: "<b>Unequal cytokinesis</b>." },
      { s: "The endometrium sheds if no pregnancy occurs.", o: ["The corpus luteum dies and progesterone falls", "LH rises", "Oestrogen rises", "hCG is high"], a: 0, c: "cycle", why: "<b>Progesterone withdrawal</b>." },
      { s: "Only one sperm enters the egg.", o: ["The zona pellucida changes after the first sperm enters", "Sperm are too few", "The egg moves", "Acrosome is absent"], a: 0, c: "fert", why: "<b>Block to polyspermy</b>." },
      { s: "Labour contractions grow stronger and stronger.", o: ["Oxytocin causes contractions that release more oxytocin (positive feedback)", "Progesterone rises", "hCG falls", "Relaxin stops"], a: 0, c: "birth", why: "<b>Positive feedback</b>." }
    ]
  }
});
