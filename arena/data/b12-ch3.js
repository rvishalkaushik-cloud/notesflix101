/* Revision Arena · Class XII Biology · Chapter 3 · Reproductive Health (rationalised syllabus). Original, factual, exam-focused wording. */
NFArena.register({
  id: "b12-ch3", cls: "XII", subject: "Biology", unit: "Chapter", num: "3",
  title: "Reproductive Health",
  tagline: "Meaning of reproductive health, population and birth control, medical termination of pregnancy, sexually transmitted infections, infertility and assisted reproductive technologies.",
  notesLink: "../#b12-ch3",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Biology hard: about 4 pages. Contraceptives, STIs and ART as tables, solved questions (incl. a 5-mark one), MCQs and practice. Free to view, print and download as PDF.", url:"print/b12-ch3-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: how contraceptives act, ART comparisons, STI prevention, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/b12-ch3-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    rh: { n: "Reproductive health and its programmes", s: "health" },
    pop: { n: "Population stabilisation", s: "health" },
    natural: { n: "Natural and barrier methods", s: "contra" },
    iud: { n: "IUDs, pills, injectables and implants", s: "contra" },
    surgical: { n: "Surgical methods and emergency contraception", s: "contra" },
    mtp: { n: "Medical termination of pregnancy", s: "mtp" },
    sti: { n: "Sexually transmitted infections", s: "mtp" },
    art: { n: "Infertility and ARTs", s: "art" }
  },
  overview: {
    text: "<b>Reproductive health</b> means total well-being in the physical, emotional, behavioural and social aspects of reproduction. India's <b>Reproductive and Child Health (RCH)</b> programmes spread awareness, improve services and help stabilise <b>population</b>. <b>Contraceptive methods</b> may be natural, barrier, intra-uterine, hormonal or surgical. <b>MTP</b> is legal under set conditions. <b>STIs</b> can be prevented by safe practices and early treatment. Couples unable to conceive can be helped by <b>assisted reproductive technologies</b> such as IVF, ZIFT, GIFT and ICSI.",
    points: [
      "An ideal contraceptive is user-friendly, easily available, effective, reversible and has few side-effects.",
      "IUDs: non-medicated, copper-releasing (CuT, Cu7, Multiload 375) and hormone-releasing (LNG-20).",
      "Hepatitis B, genital herpes and HIV infection are not completely curable.",
      "ZIFT: embryo up to 8 blastomeres into the fallopian tube; IUT: more than 8 cells into the uterus."
    ],
    map: {
      center: "Reproductive health",
      branches: [
        { t: "Health", c: ["WHO meaning", "RCH programmes", "Population control"] },
        { t: "Contraception", c: ["Natural", "Barrier", "IUD, pills", "Surgical"] },
        { t: "MTP & STIs", c: ["Legal conditions", "Common STIs", "Prevention"] },
        { t: "ARTs", c: ["IVF–ET", "ZIFT, IUT", "GIFT, ICSI", "AI/IUI"] }
      ]
    }
  },
  sections: [
    {
      id: "health", title: "Reproductive health and population", sub: "A healthy society", icon: "🏥", color: "#2F6BFF",
      quick: [
        "WHO: reproductive health is total well-being in all aspects of reproduction: physical, emotional, behavioural and social.",
        "India started national family-planning programmes in 1951; today they are called <b>Reproductive and Child Health (RCH)</b> programmes.",
        "Aims: awareness through media and schools, correct information on reproductive organs and safe practices, care of mothers and infants, and medical help for problems.",
        "<b>Amniocentesis</b> for sex determination is legally <b>banned</b>, to stop female foeticide; it may be used only to detect genetic disorders.",
        "Rapid population growth is linked to falling death rates, lower maternal and infant mortality, and more people of reproductive age.",
        "Steps to stabilise population: promoting small families, contraceptives, and the legal marriageable age of <b>18 years for females and 21 for males</b>."
      ],
      cards: [
        { t: "Ideal method hook", tag: "hook", b: "<p><b>“USEER”</b>: User-friendly, Safe (few side-effects), Easily available, Effective, Reversible.</p>" }
      ],
      exam: ["Write the WHO definition in your own words.", "Give two steps taken for population control."]
    },
    {
      id: "contra", title: "Contraceptive methods", sub: "Preventing unwanted pregnancy", icon: "🛡️", color: "#12B5A6",
      quick: [
        "<b>Natural</b>: periodic abstinence (avoiding the fertile days, about day 10 to 17 of the cycle), coitus interruptus, and <b>lactational amenorrhoea</b> (no ovulation during intense breastfeeding, up to about six months after birth).",
        "<b>Barrier</b>: condoms (male and female), diaphragms, cervical caps and vaults stop sperm from meeting the ovum; condoms also reduce the risk of STIs.",
        "<b>IUDs</b> inserted in the uterus by a doctor: non-medicated (Lippes loop), <b>copper-releasing</b> (CuT, Cu7, Multiload 375: copper reduces sperm motility) and <b>hormone-releasing</b> (Progestasert, LNG-20: make the uterus unsuitable and cervix hostile to sperm).",
        "<b>Oral pills</b> of progestogens or progestogen–oestrogen, taken daily for 21 days, stop ovulation and implantation. <b>Saheli</b> is a once-a-week, non-steroidal pill developed in India.",
        "Hormones can also be given as <b>injections or implants</b> under the skin. <b>Emergency contraceptives</b> (pills or IUD) work if used within 72 hours.",
        "<b>Surgical (sterilisation)</b>: <b>vasectomy</b> (part of vas deferens removed or tied) and <b>tubectomy</b> (part of the fallopian tube removed or tied). Very effective but hard to reverse."
      ],
      cards: [
        { t: "Copper hook", tag: "hook", b: "<p><b>“Copper slows the swimmers.”</b> Cu ions reduce sperm motility and fertilising ability.</p>" }
      ],
      exam: ["Classify methods with one example each.", "Explain how a copper IUD works."]
    },
    {
      id: "mtp", title: "MTP and STIs", sub: "Safe care and prevention", icon: "⚕️", color: "#FF8A1F",
      quick: [
        "<b>MTP</b> (medical termination of pregnancy) is legal in India under the MTP Act. After the 2021 amendment it is allowed up to 20 weeks on one doctor's opinion, and up to 24 weeks for special categories with two doctors' opinion.",
        "MTP is safest in the <b>first trimester</b> (up to 12 weeks). It is used when continuing a pregnancy harms the mother or foetus, or when contraception fails.",
        "Illegal or unsafe MTPs by untrained people are dangerous; misuse for female foeticide is a crime.",
        "<b>STIs</b> (sexually transmitted infections): gonorrhoea, syphilis, genital herpes, chlamydiasis, genital warts, trichomoniasis, <b>hepatitis B</b> and <b>HIV</b>.",
        "Hepatitis B and HIV can also spread through shared needles, transfusion of infected blood, or from infected mother to foetus.",
        "Early detection helps cure most STIs. Prevention: avoid unknown or multiple partners, use condoms, and consult a qualified doctor early. Genital herpes, hepatitis B and HIV are not completely curable."
      ],
      cards: [
        { t: "Prevention hook", tag: "hook", b: "<p><b>“Know, protect, test early.”</b> Awareness, condoms and early medical help prevent complications.</p>" }
      ],
      exam: ["Name STIs that are not fully curable.", "Give two reasons why MTP is allowed."]
    },
    {
      id: "art", title: "Infertility and ARTs", sub: "Helping couples conceive", icon: "🧫", color: "#7B4DFF",
      quick: [
        "<b>Infertility</b>: inability to conceive despite trying; causes may be physical, congenital, diseases, drugs or psychological, in either partner.",
        "<b>IVF–ET</b> (in vitro fertilisation and embryo transfer, 'test-tube baby'): ova and sperm are fused in the lab, and the embryo is transferred.",
        "<b>ZIFT</b>: zygote or early embryo (<b>up to 8 blastomeres</b>) placed in the <b>fallopian tube</b>. <b>IUT</b>: embryo with <b>more than 8 blastomeres</b> placed in the <b>uterus</b>.",
        "<b>GIFT</b>: an ovum from a donor transferred into the fallopian tube of a woman who cannot produce ova but can provide a suitable environment.",
        "<b>ICSI</b>: a sperm injected directly into the ovum in the lab.",
        "<b>Artificial insemination (AI)/IUI</b>: semen from the husband or a donor placed in the vagina or uterus, used when the male partner's sperm count is low."
      ],
      cards: [
        { t: "Eight-cell rule", tag: "hook", b: "<p><b>“Up to 8 → tube (ZIFT); more than 8 → uterus (IUT).”</b></p>" }
      ],
      exam: ["Expand each abbreviation.", "Say where the embryo or gamete is placed in each ART."]
    }
  ],
  flashcards: [
    { k: "Definition", c: "rh", q: "Reproductive health (WHO)?", a: "Total well-being in physical, emotional, behavioural and social aspects of reproduction." },
    { k: "Programme", c: "rh", q: "Current name of India's family-planning programmes?", a: "Reproductive and Child Health (RCH) programmes." },
    { k: "Law", c: "rh", q: "Why is amniocentesis for sex determination banned?", a: "To prevent female foeticide." },
    { k: "Law", c: "pop", q: "Legal marriageable age in India?", a: "18 years for females, 21 for males." },
    { k: "Method", c: "natural", q: "Lactational amenorrhoea?", a: "No ovulation during intense breastfeeding, up to about 6 months after birth." },
    { k: "Method", c: "natural", q: "Which method also protects against STIs?", a: "Condoms." },
    { k: "Example", c: "iud", q: "Copper-releasing IUDs?", a: "CuT, Cu7, Multiload 375." },
    { k: "Example", c: "iud", q: "Hormone-releasing IUDs?", a: "Progestasert, LNG-20." },
    { k: "Example", c: "iud", q: "Once-a-week non-steroidal pill from India?", a: "Saheli." },
    { k: "Mechanism", c: "iud", q: "How do copper IUDs work?", a: "Copper ions reduce sperm motility and fertilising ability." },
    { k: "Time", c: "surgical", q: "Time limit for emergency contraception?", a: "Within 72 hours." },
    { k: "Method", c: "surgical", q: "Vasectomy?", a: "A small part of the vas deferens is removed or tied." },
    { k: "Law", c: "mtp", q: "Safest period for MTP?", a: "First trimester (up to 12 weeks)." },
    { k: "Fact", c: "sti", q: "STIs not completely curable?", a: "Genital herpes, hepatitis B, HIV infection." },
    { k: "Route", c: "sti", q: "Other routes for hepatitis B and HIV?", a: "Shared needles, infected blood, mother to foetus." },
    { k: "ART", c: "art", q: "ZIFT?", a: "Zygote/embryo up to 8 blastomeres placed in the fallopian tube." },
    { k: "ART", c: "art", q: "ICSI?", a: "Sperm injected directly into the ovum." },
    { k: "ART", c: "art", q: "GIFT?", a: "Donor ovum transferred into the fallopian tube." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A school awareness drive",
      text: "<p>A district health team runs a reproductive-health awareness week in a senior secondary school.</p>",
      qs: [
        { q: "What does reproductive health mean, and name the national programme behind this drive.", m: 2, type: "Concept", c: "rh", hint: "WHO; RCH.", points: [{ p: "Total well-being: physical, emotional, behavioural and social aspects of reproduction", m: 1, k: ["well-being", "physical", "social"] }, { p: "Reproductive and Child Health (RCH) programme", m: 1, k: ["rch", "reproductive and child health"] }], structure: ["Meaning, programme."], model: "<p>Reproductive health means <b>total well-being</b> in the <b>physical, emotional, behavioural and social</b> aspects of reproduction. The drive is part of the <b>Reproductive and Child Health (RCH)</b> programmes.</p>" },
        { q: "Give one reason why sex-determination tests are banned.", m: 1, type: "Law", c: "rh", hint: "Sex ratio.", points: [{ p: "To prevent female foeticide and protect the sex ratio", m: 1, k: ["foeticide", "sex ratio"] }], structure: ["One line."], model: "<p>To prevent <b>female foeticide</b> and protect the sex ratio.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Choosing a method",
      text: "<p>A married couple visits a clinic for advice on spacing their children. The doctor explains several options.</p>",
      qs: [
        { q: "List the features of an ideal contraceptive.", m: 2, type: "Ideal method", c: "natural", hint: "USEER.", points: [{ p: "User-friendly, easily available, effective", m: 1, k: ["user-friendly", "available", "effective"] }, { p: "Reversible, with few or no side-effects", m: 1, k: ["reversible", "side-effect"] }], structure: ["Features."], model: "<p>An ideal contraceptive is <b>user-friendly, easily available, effective, reversible</b>, and has <b>few or no side-effects</b>.</p>" },
        { q: "Why might the doctor suggest a copper IUD for spacing?", m: 1, type: "IUD", c: "iud", hint: "Long-acting, reversible.", points: [{ p: "It is long-acting, effective and reversible; copper reduces sperm motility", m: 1, k: ["reversible", "copper", "motility"] }], structure: ["One line."], model: "<p>A copper IUD is <b>long-acting, highly effective and reversible</b>; copper ions reduce sperm motility and fertilising ability.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Classifying methods",
      text: "<p>A student lists: condoms, Saheli, LNG-20, vasectomy, periodic abstinence and Multiload 375.</p>",
      qs: [
        { q: "Group these into natural, barrier, IUD, oral pill and surgical methods.", m: 3, type: "Classification", c: "iud", hint: "Five groups.", points: [{ p: "Natural: periodic abstinence; barrier: condoms", m: 1, k: ["abstinence", "condom"] }, { p: "IUDs: LNG-20, Multiload 375; oral pill: Saheli", m: 1, k: ["lng-20", "multiload", "saheli"] }, { p: "Surgical: vasectomy", m: 1, k: ["vasectomy"] }], structure: ["Groups."], model: "<p><b>Natural</b>: periodic abstinence. <b>Barrier</b>: condoms. <b>IUDs</b>: Multiload 375 (copper) and LNG-20 (hormonal). <b>Oral pill</b>: Saheli. <b>Surgical</b>: vasectomy.</p>" },
        { q: "Which of these is the most difficult to reverse?", m: 1, type: "Reversibility", c: "surgical", hint: "Sterilisation.", points: [{ p: "Vasectomy", m: 1, k: ["vasectomy"] }], structure: ["One line."], model: "<p><b>Vasectomy</b> (a surgical method) has very poor reversibility.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "A health talk on infections",
      text: "<p>A doctor gives a talk to college students on sexually transmitted infections.</p>",
      qs: [
        { q: "Name four STIs, and identify those that cannot be completely cured.", m: 2, type: "STIs", c: "sti", hint: "Viral ones.", points: [{ p: "e.g. gonorrhoea, syphilis, chlamydiasis, genital herpes, hepatitis B, HIV", m: 1, k: ["gonorrhoea", "syphilis", "hiv"] }, { p: "Not fully curable: genital herpes, hepatitis B, HIV", m: 1, k: ["herpes", "hepatitis b", "hiv"] }], structure: ["List, incurable."], model: "<p>Examples: <b>gonorrhoea, syphilis, chlamydiasis, genital herpes, hepatitis B, HIV</b>. <b>Genital herpes, hepatitis B and HIV</b> are not completely curable.</p>" },
        { q: "Suggest two preventive measures.", m: 2, type: "Prevention", c: "sti", hint: "Safe practices.", points: [{ p: "Avoid unknown or multiple partners; use condoms", m: 1, k: ["condom", "partner"] }, { p: "Seek early medical advice; avoid sharing needles", m: 1, k: ["early", "needle", "doctor"] }], structure: ["Two measures."], model: "<p>(1) Avoid unknown or multiple partners and <b>use condoms</b>. (2) <b>Consult a qualified doctor early</b> and never share needles or syringes.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "At a fertility clinic",
      text: "<p>Three couples visit a fertility clinic. Couple A: the man has a very low sperm count. Couple B: the woman cannot produce ova but her uterus and tubes are healthy. Couple C: an embryo of 16 cells has been formed in the lab.</p>",
      qs: [
        { q: "Suggest a suitable ART for each couple with a reason.", m: 3, type: "ARTs", c: "art", hint: "AI/ICSI; GIFT; IUT.", points: [{ p: "A: artificial insemination/IUI or ICSI (sperm placed in uterus or injected into ovum)", m: 1, k: ["artificial insemination", "iui", "icsi"] }, { p: "B: GIFT (donor ovum into her fallopian tube)", m: 1, k: ["gift"] }, { p: "C: IUT (embryo with more than 8 blastomeres into the uterus)", m: 1, k: ["iut"] }], structure: ["Three answers."], model: "<p><b>Couple A</b>: <b>artificial insemination (IUI)</b>, placing collected semen in the uterus, or <b>ICSI</b>, injecting a sperm into the ovum. <b>Couple B</b>: <b>GIFT</b>, transferring a donor ovum into her fallopian tube, where fertilisation can occur naturally. <b>Couple C</b>: <b>IUT</b>, because an embryo with more than 8 blastomeres goes into the <b>uterus</b>.</p>" },
        { q: "Why are ARTs not available to everyone in India?", m: 1, type: "Limits", c: "art", hint: "Cost, expertise.", points: [{ p: "Need specialists and costly equipment; also social and emotional factors", m: 1, k: ["cost", "expensive", "specialist"] }], structure: ["One line."], model: "<p>They need <b>highly skilled specialists and expensive equipment</b>, so they are available in few centres and are costly; social and emotional factors also play a role. Adoption is another option for childless couples.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "iud", q: "Which is a copper-releasing IUD?", o: ["Multiload 375", "LNG-20", "Lippes loop", "Saheli"], a: 0, hint: "Cu.", why: "<b>Multiload 375</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "pop", q: "The legal marriageable age for females in India is:", o: ["18 years", "21 years", "16 years", "20 years"], a: 0, hint: "Law.", why: "<b>18 years</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "surgical", q: "Emergency contraception is effective if used within:", o: ["72 hours", "7 days", "24 days", "12 weeks"], a: 0, hint: "Three days.", why: "<b>72 hours</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "iud", q: "Saheli is:", o: ["A once-a-week non-steroidal oral pill", "A copper IUD", "A barrier method", "A surgical method"], a: 0, hint: "Indian pill.", why: "<b>Weekly non-steroidal pill</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "sti", q: "Which of these STIs is not completely curable?", o: ["Hepatitis B", "Gonorrhoea", "Syphilis", "Trichomoniasis"], a: 0, hint: "Viral.", why: "<b>Hepatitis B</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "art", q: "In ZIFT, the embryo is placed in the:", o: ["Fallopian tube", "Uterus", "Vagina", "Ovary"], a: 0, hint: "Up to 8 cells.", why: "<b>Fallopian tube</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "art", q: "A sperm is injected directly into an ovum in:", o: ["ICSI", "GIFT", "IUT", "AI"], a: 0, hint: "Intra-cytoplasmic.", why: "<b>ICSI</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "natural", q: "Lactational amenorrhoea is effective only:", o: ["Up to about six months after birth with intense breastfeeding", "For two years", "Before puberty", "After menopause"], a: 0, hint: "Short window.", why: "<b>Up to ~6 months</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "natural", q: "Condoms help prevent STIs as well as pregnancy.", r: "Condoms form a physical barrier between partners.", a: 0, hint: "Barrier.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "rh", q: "Amniocentesis for sex determination is banned in India.", r: "It is misused for female foeticide.", a: 0, hint: "Sex ratio.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "surgical", q: "Surgical sterilisation is easily reversible.", r: "Vasectomy blocks the vas deferens.", a: 3, hint: "Poor reversibility.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "mtp", q: "MTP is safest during the first trimester.", a: true, hint: "12 weeks.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "sti", q: "HIV can spread through sharing infected needles.", a: true, hint: "Blood.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "art", q: "In IUT, an embryo with up to 8 blastomeres is placed in the fallopian tube.", a: false, hint: "More than 8, uterus.", why: "False." },
    { id: "q15", t: "match", d: "E", m: 4, c: "iud", q: "Match the method with its type.", pairs: [["CuT", "Copper-releasing IUD"], ["LNG-20", "Hormone-releasing IUD"], ["Diaphragm", "Barrier method"], ["Tubectomy", "Surgical method"]], hint: "Types.", why: "Classification." },
    { id: "q16", t: "match", d: "M", m: 4, c: "art", q: "Match the ART with its description.", pairs: [["ZIFT", "Embryo (≤ 8 cells) into fallopian tube"], ["IUT", "Embryo (> 8 cells) into uterus"], ["GIFT", "Donor ovum into fallopian tube"], ["ICSI", "Sperm injected into ovum"]], hint: "Abbreviations.", why: "ART definitions." },
    { id: "q17", t: "match", d: "M", m: 4, c: "sti", q: "Match the item with the correct fact.", pairs: [["Genital herpes", "Not completely curable"], ["Gonorrhoea", "Curable if detected early"], ["Condom", "Reduces STI risk"], ["Infected mother", "Can pass HIV to foetus"]], hint: "STI facts.", why: "STI facts." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "rh", q: "RCH stands for Reproductive and ______ Health.", acc: ["child"], hint: "Mother and baby.", why: "<b>Child</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "natural", q: "Periodic abstinence avoids the fertile days, about day 10 to day ______ of the cycle.", acc: ["17"], hint: "Around ovulation.", why: "<b>17</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "iud", q: "Oral contraceptive pills are usually taken daily for ______ days.", acc: ["21"], hint: "Three weeks.", why: "<b>21</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "art", q: "An embryo of more than ______ blastomeres is transferred by IUT.", acc: ["8", "eight"], hint: "ZIFT limit.", why: "<b>8</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "surgical", q: "Name the surgical method of sterilisation in males.", acc: ["vasectomy"], hint: "Vas deferens.", why: "<b>Vasectomy</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "art", q: "What is the popular name for IVF–ET?", acc: ["test tube baby", "test-tube baby", "test tube baby programme"], hint: "Lab glassware.", why: "<b>Test-tube baby</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "iud", q: "Explain how IUDs and oral pills prevent pregnancy.", hint: "Copper, hormones.", why: "", points: [{ p: "IUDs increase phagocytosis of sperm in the uterus", m: 1, k: ["phagocytosis"] }, { p: "Copper ions reduce sperm motility; hormonal IUDs make uterus unsuitable and cervix hostile", m: 1, k: ["copper", "motility", "hostile"] }, { p: "Pills (progestogen ± oestrogen) stop ovulation and implantation, alter cervical mucus", m: 1, k: ["ovulation", "implantation"] }], model: "<p><b>IUDs</b> increase phagocytosis of sperm in the uterus. <b>Copper</b> ions also reduce sperm motility and fertilising ability, while <b>hormonal IUDs</b> make the uterus unsuitable for implantation and the cervix hostile to sperm.</p><p><b>Oral pills</b> (progestogens or progestogen–oestrogen) <b>inhibit ovulation and implantation</b> and change cervical mucus to block sperm.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "mtp", q: "What is MTP? Under what conditions is it allowed in India, and why is it safest in the first trimester?", hint: "MTP Act.", why: "", points: [{ p: "Intentional termination of pregnancy before full term", m: 1, k: ["termination"] }, { p: "Legal under conditions (e.g. risk to mother/foetus, contraceptive failure), up to 20 weeks on one doctor's opinion, 24 weeks for special categories", m: 1, k: ["20 weeks", "24 weeks", "conditions"] }, { p: "First trimester: fewer complications for the mother", m: 1, k: ["first trimester", "safer", "complications"] }], model: "<p><b>MTP</b> is the intentional, medical ending of a pregnancy before full term.</p><p>In India it is legal under the <b>MTP Act</b> for reasons such as risk to the mother's health or foetal abnormality: up to <b>20 weeks</b> on one registered doctor's opinion, and up to <b>24 weeks</b> for special categories with two doctors' opinion.</p><p>It is <b>safest in the first trimester</b> (up to 12 weeks), when complications are least.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "natural", q: "Describe natural and barrier methods of contraception, with one advantage and one limitation of each group.", hint: "Abstinence, condoms.", why: "", points: [{ p: "Natural: periodic abstinence, withdrawal, lactational amenorrhoea", m: 1, k: ["abstinence", "lactational"] }, { p: "Natural: no side-effects but high failure rate", m: 1, k: ["no side", "failure"] }, { p: "Barrier: condoms, diaphragms, caps, vaults stop sperm meeting ovum", m: 1, k: ["condom", "diaphragm"] }, { p: "Barrier: condoms also reduce STI risk; must be used correctly every time", m: 1, k: ["sti", "correctly"] }], model: "<p><b>Natural methods</b> avoid sperm meeting the ovum: <b>periodic abstinence</b> (avoiding days 10–17), <b>withdrawal</b>, and <b>lactational amenorrhoea</b> (up to about 6 months of intense breastfeeding). Advantage: <b>no medicines or side-effects</b>. Limitation: <b>high failure rate</b>.</p><p><b>Barrier methods</b> physically block sperm: <b>condoms</b>, diaphragms, cervical caps and vaults. Advantage: condoms also <b>reduce STI risk</b>. Limitation: they must be <b>used correctly every time</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "art", q: "What is infertility? Describe any three ARTs.", hint: "IVF, ZIFT, ICSI, GIFT.", why: "", points: [{ p: "Inability to conceive despite trying; causes in either partner", m: 1, k: ["inability", "either partner"] }, { p: "IVF–ET: fertilisation in lab, embryo transferred", m: 1, k: ["ivf"] }, { p: "ZIFT/IUT: embryo into tube (≤ 8 cells) or uterus (> 8)", m: 1, k: ["zift", "iut"] }, { p: "ICSI or GIFT or AI described correctly", m: 1, k: ["icsi", "gift", "insemination"] }], model: "<p><b>Infertility</b> is the inability to conceive despite trying, with causes in either partner (physical, congenital, disease, drugs, psychological).</p><p><b>IVF–ET</b>: ova and sperm are fused in the lab and the embryo is transferred to the mother. <b>ZIFT/IUT</b>: an early embryo (up to 8 blastomeres) goes into the fallopian tube, a later one (more than 8) into the uterus. <b>ICSI</b>: a single sperm is injected into the ovum. (<b>GIFT</b>: donor ovum into the fallopian tube; <b>AI/IUI</b>: semen placed in the uterus.)</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "rh", q: "(a) Explain the importance of reproductive health and list three steps taken by the government. (b) Classify contraceptive methods with one example each and explain one hormonal method. (c) Why should people avoid unsafe MTP, and how can STIs be prevented?", hint: "RCH, methods, prevention.", why: "", points: [{ p: "(a) Healthy society, safe motherhood, controlled population", m: 1, k: ["healthy", "population"] }, { p: "(a) RCH programmes; awareness via media and schools; ban on sex-determination tests", m: 1, k: ["rch", "awareness", "ban"] }, { p: "(b) Natural, barrier, IUD, oral/hormonal, surgical with examples", m: 1, k: ["natural", "barrier", "iud", "surgical"] }, { p: "(b) Pills/LNG-20 stop ovulation or make uterus unsuitable", m: 1, k: ["ovulation", "lng-20", "pill"] }, { p: "(c) Unsafe MTP by unqualified people risks the mother's life; misuse for foeticide", m: 1, k: ["unsafe", "unqualified", "foeticide"] }, { p: "(c) Prevent STIs: safe practices, condoms, avoid shared needles, early diagnosis", m: 1, k: ["condom", "needle", "early"] }], model: "<p>(a) Reproductive health builds a <b>healthy society</b>: safe motherhood, healthy children and a <b>stable population</b>. Government steps: <b>RCH programmes</b>; <b>awareness</b> through media, schools and health workers; a <b>ban on sex-determination tests</b>; and support for safe delivery, child care and contraceptive services.</p><p>(b) <b>Natural</b> (periodic abstinence), <b>barrier</b> (condoms), <b>IUDs</b> (CuT, LNG-20), <b>hormonal</b> (oral pills, Saheli, injections, implants) and <b>surgical</b> (vasectomy, tubectomy). Oral pills of progestogen–oestrogen <b>stop ovulation and implantation</b> and thicken cervical mucus.</p><p>(c) Unsafe MTPs done by unqualified people can be <b>fatal or cause serious harm</b> to the mother; misusing MTP for female foeticide is illegal. STIs are prevented by <b>avoiding unknown or multiple partners, using condoms, not sharing needles</b>, and getting <b>early medical diagnosis</b> and treatment.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "iud", q: "A health centre recommends a long-acting, reversible method for a woman who wants to delay her second child by three years. A suitable choice is:", o: ["Copper IUD", "Tubectomy", "Vasectomy", "Periodic abstinence only"], a: 0, hint: "Reversible.", why: "<b>Copper IUD</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "sti", q: "Blood banks test donated blood mainly to stop the spread of:", o: ["HIV and hepatitis B", "Gonorrhoea only", "Common cold", "Malaria only"], a: 0, hint: "Blood-borne.", why: "<b>HIV and hepatitis B</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "art", passage: "A couple cannot conceive because the woman's fallopian tubes are blocked.", q: "A suitable ART is:", o: ["IVF with embryo transfer to the uterus", "GIFT", "Lactational amenorrhoea", "Vasectomy"], a: 0, hint: "Bypass the tubes.", why: "<b>IVF–ET (IUT)</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "art", passage: "Their lab embryo reaches the 16-cell stage.", q: "It should be transferred into the:", o: ["Uterus (IUT)", "Fallopian tube (ZIFT)", "Ovary", "Cervix"], a: 0, hint: "> 8 cells.", why: "<b>Uterus</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "art", passage: "In another couple, sperm cannot penetrate the ovum.", q: "The best technique is:", o: ["ICSI", "GIFT", "ZIFT", "AI"], a: 0, hint: "Direct injection.", why: "<b>ICSI</b>." }
  ],
  find: {
    mcq: [
      { s: "Total well-being in all aspects of reproduction.", o: ["Reproductive health", "Infertility", "MTP", "STI"], a: 0, c: "rh", d: "E", why: "<b>Reproductive health</b>." },
      { s: "Ban on prenatal sex-determination tests.", o: ["Reproductive health measures", "ART", "IUD", "Barrier method"], a: 0, c: "rh", d: "M", why: "<b>RH measures</b>." },
      { s: "Raising the legal marriage age.", o: ["Population stabilisation", "MTP", "ART", "IUD"], a: 0, c: "pop", d: "M", why: "<b>Population</b>." },
      { s: "Avoiding the fertile days of the cycle.", o: ["Periodic abstinence", "IUD", "Vasectomy", "ICSI"], a: 0, c: "natural", d: "E", why: "<b>Natural method</b>." },
      { s: "Physical barrier also reducing STI risk.", o: ["Condom", "Saheli", "LNG-20", "Tubectomy"], a: 0, c: "natural", d: "M", why: "<b>Barrier</b>." },
      { s: "Copper ions slow sperm.", o: ["Copper-releasing IUD", "Oral pill", "Vasectomy", "Diaphragm"], a: 0, c: "iud", d: "E", why: "<b>Copper IUD</b>." },
      { s: "Once-a-week non-steroidal pill.", o: ["Saheli", "CuT", "LNG-20", "Condom"], a: 0, c: "iud", d: "M", why: "<b>Saheli</b>." },
      { s: "Hormone-releasing device in the uterus.", o: ["LNG-20", "Lippes loop", "Condom", "Cervical cap"], a: 0, c: "iud", d: "C", why: "<b>LNG-20</b>." },
      { s: "Part of the fallopian tube removed or tied.", o: ["Tubectomy", "Vasectomy", "IUD", "MTP"], a: 0, c: "surgical", d: "E", why: "<b>Tubectomy</b>." },
      { s: "Pill used within 72 hours.", o: ["Emergency contraception", "Saheli", "Lactational amenorrhoea", "ZIFT"], a: 0, c: "surgical", d: "C", why: "<b>Emergency contraception</b>." },
      { s: "Safest in the first 12 weeks.", o: ["MTP", "ZIFT", "IUD insertion", "Vasectomy"], a: 0, c: "mtp", d: "E", why: "<b>MTP</b>." },
      { s: "Hepatitis B, herpes and HIV.", o: ["STIs not fully curable", "Curable STIs", "Contraceptives", "ARTs"], a: 0, c: "sti", d: "M", why: "<b>Incurable STIs</b>." },
      { s: "Shared needles can spread it.", o: ["HIV/hepatitis B infection", "Gonorrhoea only", "Infertility", "MTP"], a: 0, c: "sti", d: "C", why: "<b>Blood-borne STIs</b>." },
      { s: "Test-tube baby technique.", o: ["IVF–ET", "Vasectomy", "IUD", "MTP"], a: 0, c: "art", d: "E", why: "<b>IVF</b>." },
      { s: "Donor ovum into the fallopian tube.", o: ["GIFT", "ZIFT", "IUT", "ICSI"], a: 0, c: "art", d: "M", why: "<b>GIFT</b>." },
      { s: "Embryo of more than 8 cells into the uterus.", o: ["IUT", "ZIFT", "GIFT", "AI"], a: 0, c: "art", d: "C", why: "<b>IUT</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["RCH programmes.", "Reproductive health and its programmes", "rh"], ["Marriage age 18/21.", "Population stabilisation", "pop"], ["Periodic abstinence.", "Natural and barrier methods", "natural"], ["Multiload 375.", "IUDs, pills, injectables and implants", "iud"], ["First trimester.", "Medical termination of pregnancy", "mtp"], ["ZIFT.", "Infertility and ARTs", "art"]] }
    ],
    wrong: [
      { stmts: ["CuT is a copper IUD.", "LNG-20 is hormonal.", "Saheli is a daily steroidal pill.", "Condoms reduce STI risk."], a: 2, c: "iud", why: "Saheli is a <b>weekly non-steroidal</b> pill." },
      { stmts: ["ZIFT: ≤ 8 cells into tube.", "IUT: > 8 cells into uterus.", "GIFT: sperm injected into ovum.", "ICSI: sperm injected into ovum."], a: 2, c: "art", why: "GIFT transfers a <b>donor ovum into the tube</b>." },
      { stmts: ["Gonorrhoea is curable if found early.", "HIV is fully curable.", "Hepatitis B spreads through blood.", "Condoms help prevent STIs."], a: 1, c: "sti", why: "HIV is <b>not</b> fully curable." }
    ],
    para: [
      { target: "Infertility and ARTs", c: "art", sents: ["A couple had tried for years to have a child.", "Doctors fertilised the egg in the lab and placed the 16-cell embryo in the uterus.", "The clinic was in a big city.", "The waiting room had plants."], a: 1, why: "<b>IUT</b>." },
      { target: "IUDs, pills, injectables and implants", c: "iud", sents: ["A young mother wanted to space her children.", "The doctor fitted a small copper device in her uterus that slows sperm.", "The clinic was clean.", "She came by bus."], a: 1, why: "<b>Copper IUD</b>." },
      { target: "Sexually transmitted infections", c: "sti", sents: ["A health camp tested blood samples.", "They warned that shared needles can spread hepatitis B and HIV.", "Volunteers wore caps.", "It was a Sunday."], a: 1, why: "<b>STIs</b>." }
    ],
    explain: [
      { s: "Surgical methods are advised only for those who want no more children.", o: ["They are very hard to reverse", "They fail often", "They spread STIs", "They need daily pills"], a: 0, c: "surgical", why: "<b>Poor reversibility</b>." },
      { s: "Condoms are encouraged even with other methods.", o: ["They also reduce STI risk", "They raise fertility", "They are hormonal", "They are surgical"], a: 0, c: "natural", why: "<b>STI protection</b>." },
      { s: "Sex-determination tests are banned.", o: ["To stop female foeticide", "They cause infertility", "They are costly", "They spread STIs"], a: 0, c: "rh", why: "<b>Prevent foeticide</b>." },
      { s: "ICSI helps when sperm cannot enter the ovum.", o: ["The sperm is injected directly", "The ovum is removed", "The embryo is frozen", "Hormones are given"], a: 0, c: "art", why: "<b>Direct injection</b>." }
    ]
  }
});
