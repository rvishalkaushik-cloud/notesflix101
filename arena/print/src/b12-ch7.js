/* Printable packs · Class XII Biology · Ch 7 Human Health and Disease. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "7", subject: "Biology", title: "Human Health and Disease",
...PR.theory,
passMeta: "Free printable CBSE Class XII Biology Chapter 7 Human Health and Disease pack for weak students: common diseases and their pathogens, malaria life cycle, innate and acquired immunity, antibodies, vaccination, allergy, AIDS, cancer and drugs.",
topMeta: "Free printable CBSE Class XII Biology Human Health and Disease pack for full marks: Plasmodium life cycle, humoral vs cell-mediated immunity, antibody structure, HIV replication, cancer, drug abuse, traps and HOTS questions with answer key.",
passCard: "For students who find Biology hard: about 4 pages. Diseases table, immunity, AIDS, cancer and drugs as tables, solved questions (incl. a 5-mark malaria question), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: Plasmodium cycle, types of immunity, antibody diagram, HIV replication, cancer, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.bioPass,
  pages: 4,
  lead: "This is the <b>highest-scoring Biology chapter (about 9 marks)</b>. Learn the <b>diseases table</b>, the <b>malaria cycle</b>, <b>types of immunity</b> and <b>AIDS</b>.",
  topics: [
    { h: "Diseases and pathogens", html: T(["Disease", "Pathogen", "Note"], [
        ["Typhoid", "Salmonella typhi", "Widal test"],
        ["Pneumonia", "Streptococcus pneumoniae, Haemophilus influenzae", "Alveoli fill with fluid"],
        ["Common cold", "Rhinoviruses", "Nose and respiratory passage"],
        ["Malaria", "Plasmodium (vector: female Anopheles)", "Haemozoin causes chills"],
        ["Amoebiasis", "Entamoeba histolytica", "Houseflies carry cysts"],
        ["Filariasis", "Wuchereria (vector: Culex)", "Elephantiasis"],
        ["Ringworm", "Microsporum, Trichophyton, Epidermophyton", "Fungal; dry scaly lesions"]
      ]) },
    { h: "Immunity", html: T(["Type", "Detail"], [
        ["Innate", "Physical, physiological, cellular, cytokine barriers"],
        ["Acquired", "Has memory; B cells (antibodies, humoral), T cells (cell-mediated)"],
        ["Active", "Body makes antibodies (infection, vaccine)"],
        ["Passive", "Ready antibodies given (colostrum IgA, antitoxin)"],
        ["Antibody", "H₂L₂: two heavy and two light chains"]
      ]) },
    { h: "AIDS", html: T(["Item", "Detail"], [
        ["Cause", "HIV, a retrovirus"],
        ["Spread", "Sexual contact, infected blood, shared needles, mother to child"],
        ["Attacks", "Helper T cells (via macrophages, which act as HIV factories)"],
        ["Test", "ELISA"],
        ["Treatment", "Anti-retroviral drugs prolong life; no cure"]
      ]) },
    { h: "Cancer and drugs", html: T(["Item", "Detail"], [
        ["Benign vs malignant", "Stays in place vs spreads (metastasis)"],
        ["Carcinogens", "X-rays, UV, tobacco smoke; oncogenic viruses"],
        ["Treatment", "Surgery, radiation, chemotherapy, immunotherapy (α-interferon)"],
        ["Opioids", "Heroin (smack): from morphine by acetylation; depressant"],
        ["Cannabinoids, cocaine", "Affect heart / interfere with dopamine transport"]
      ]) }
  ],
  facts: [
    "<b>Sporozoites</b> are the infective stage of Plasmodium for humans.",
    "<b>Allergy</b>: IgE antibodies; mast cells release histamine and serotonin.",
    "<b>Autoimmunity</b>: the body attacks self-cells (rheumatoid arthritis).",
    "Bone marrow and thymus are <b>primary</b> lymphoid organs.",
    "Cancer cells lose <b>contact inhibition</b>."
  ],
  solved: [
    { t: "Solved 1 · Test", m: 1, c: "A patient has a sustained high fever, weakness and stomach pain.",
      q: "Which test confirms typhoid?",
      a: ["<b>Widal test</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Antibody", m: 2, c: "An antibody molecule.",
      q: "Describe its structure.",
      a: ["Y-shaped; <b>two heavy and two light chains (H₂L₂)</b> joined by disulphide bonds; antigen-binding sites at the tips. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Active vs passive", m: 3, c: "Types of acquired immunity.",
      q: "Distinguish active and passive immunity with one example each.",
      a: ["Active: the body <b>makes its own antibodies</b>; slow but lasting (vaccination). <span class=\"mk\">(1½)</span>", "Passive: <b>ready-made antibodies</b> given; quick but short (colostrum IgA, anti-tetanus serum). <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 4 · Malaria (5 marks)", m: 5, c: "Plasmodium.",
      q: "Describe its life cycle in humans and in the mosquito. Why do malaria patients get chills and high fever?",
      a: ["Female Anopheles bite injects <b>sporozoites</b>; they multiply in <b>liver cells</b>, then attack <b>RBCs</b>. <span class=\"mk\">(1½)</span>",
        "RBCs burst and release <b>haemozoin</b>, which causes chills and high fever every 3–4 days. <span class=\"mk\">(1)</span>",
        "Some parasites form <b>gametocytes</b>; a mosquito takes them in with blood. <span class=\"mk\">(1)</span>",
        "Fertilisation in the mosquito gut; sporozoites form and move to the <b>salivary glands</b>. (Draw the cycle.) <span class=\"mk\">(1½)</span>"] }
  ],
  mcq: [
    "Vector of malaria: (a) male Anopheles (b) female Anopheles (c) Culex (d) Aedes",
    "HIV mainly attacks: (a) B cells (b) helper T cells (c) RBCs (d) platelets",
    "Antibody in colostrum: (a) IgE (b) IgA (c) IgG (d) IgM",
    "Chemical released in allergy: (a) insulin (b) histamine (c) haemozoin (d) interferon"
  ],
  practice: [
    { t: "P1 · Metastasis", m: 1, c: "Define metastasis.", n: 1 },
    { t: "P2 · Lymphoid organs", m: 2, c: "Name the primary and two secondary lymphoid organs.", n: 2 },
    { t: "P3 · HIV", m: 2, c: "Give the sequence of events after HIV enters the body.", n: 3 },
    { t: "P4 · Heroin", m: 1, c: "How is heroin obtained?", n: 1 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Describe the four barriers of innate immunity. Distinguish humoral and cell-mediated immunity.", n: 9 }
  ],
  key: [
    "<b>P1</b> Spread of cancer cells from the tumour to distant sites through blood.",
    "<b>P2</b> Primary: <b>bone marrow, thymus</b>; secondary: spleen, lymph nodes (also tonsils, Peyer's patches).",
    "<b>P3</b> Enters macrophages → RNA to DNA (reverse transcriptase) → viral DNA in host DNA → new viruses → attack helper T cells.",
    "<b>P4</b> <b>Acetylation of morphine</b> (from opium poppy latex).",
    "<b>P5</b> Physical (skin, mucus), physiological (acid, saliva, tears), cellular (neutrophils, macrophages, NK cells), cytokine (interferons). Humoral: B cells/antibodies; cell-mediated: T cells.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.bioTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 9 marks: diseases and pathogens, malaria cycle, immunity, AIDS and cancer.",
  weights: [
    ["Plasmodium life cycle", "★★★", "Missing the liver stage"],
    ["Immunity: types and barriers", "★★★", "Swapping active and passive"],
    ["AIDS: HIV replication", "★★★", "Saying HIV attacks B cells"],
    ["Diseases and pathogens", "★★", "Wrong scientific names"],
    ["Cancer and drugs", "★★", "No carcinogen examples"]
  ],
  defs: [
    "<b>Pathogen:</b> an organism that causes disease.",
    "<b>Vaccination:</b> introducing inactivated or weakened pathogens to produce memory cells.",
    "<b>Allergy:</b> exaggerated immune response to certain antigens (allergens).",
    "<b>Autoimmunity:</b> the immune system attacking the body's own cells.",
    "<b>Metastasis:</b> spread of malignant cells to distant sites."
  ],
  traps: [
    ["Malaria is spread by male Anopheles.", "<b>False.</b> Female."],
    ["HIV is a retrovirus.", "<b>True.</b>"],
    ["Colostrum gives active immunity.", "<b>False.</b> Passive."],
    ["Ringworm is caused by a fungus.", "<b>True.</b>"],
    ["Benign tumours spread to other organs.", "<b>False.</b>"],
    ["Bone marrow is a secondary lymphoid organ.", "<b>False.</b> Primary."],
    ["Interferons protect uninfected cells from viruses.", "<b>True.</b>"],
    ["AIDS can be cured by antibiotics.", "<b>False.</b>"]
  ],
  extra: [
    { h: "Organ transplant rejection", html: '<p>The body tells \'self\' from \'non-self\'. Grafts from unmatched donors are rejected by <b>cell-mediated immunity</b> (T cells). Tissue and blood matching are needed, and patients take <b>immunosuppressants</b> for life.</p>' }
  ],
  bad: "Malaria causes fever because the mosquito bite is poisonous.",
  good: "Plasmodium multiplies in RBCs; when they burst they release the toxin <b>haemozoin</b>, which causes <b>chills and high fever every 3–4 days</b>.",
  keywords: "pathogen · Salmonella typhi · Widal test · Plasmodium · sporozoite · gametocyte · haemozoin · Entamoeba · Wuchereria · innate immunity · acquired immunity · B and T lymphocytes · antibody H₂L₂ · active and passive immunity · vaccination · allergy · histamine · autoimmunity · HIV · retrovirus · ELISA · metastasis · carcinogen.",
  hots: [
    { t: "H1 · Vaccination", m: 2, c: "A vaccinated child does not get measles when exposed.",
      q: "Explain.",
      a: ["The vaccine produced <b>memory B and T cells</b>; on exposure they mount a quick, strong secondary response. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Transplant", m: 2, c: "A kidney from an unrelated donor is rejected.",
      q: "Which immunity causes this? How is it prevented?",
      a: ["<b>Cell-mediated immunity</b> (T cells); tissue matching and <b>immunosuppressants</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Macrophages", m: 2, c: "Macrophages are called HIV factories.",
      q: "Why?",
      a: ["HIV multiplies inside macrophages, which keep <b>producing new viruses</b> without being killed. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Describe AIDS: cause, modes of transmission, how HIV multiplies in the body, diagnosis and prevention.", n: 9 },
    { t: "T2 · Ringworm", m: 1, c: "Name two fungi that cause ringworm.", n: 1 },
    { t: "T3 · MCQ", m: 1, c: "Widal test is used for: (a) typhoid (b) malaria (c) AIDS (d) pneumonia" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Colostrum gives passive immunity to the newborn. R: It contains IgA antibodies. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Infective stage", m: 1, c: "Name the infective stage of Plasmodium for humans.", n: 1 }
  ],
  key: [
    "<b>T1</b> HIV (retrovirus); sex, blood, needles, mother to child; macrophage → reverse transcription → helper T cells fall; ELISA; safe blood, condoms, awareness.",
    "<b>T2</b> <b>Microsporum, Trichophyton</b> (or Epidermophyton).",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> <b>Sporozoite</b>."
  ]
}
});
