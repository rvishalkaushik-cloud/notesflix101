/* Revision Arena · Class XII Biology · Chapter 7 · Human Health and Disease (rationalised syllabus). Original cases; drug section factual and preventive, no dosing. */
NFArena.register({
  id: "b12-ch7", cls: "XII", subject: "Biology", unit: "Chapter", num: "7",
  title: "Human Health and Disease",
  tagline: "Common infectious diseases and their pathogens, the malaria life cycle, innate and acquired immunity, antibodies, vaccines, allergy and autoimmunity, lymphoid organs, AIDS, cancer, and drug and alcohol abuse in adolescence.",
  notesLink: "../#b12-ch7",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Biology hard: about 4 pages. Diseases table, immunity, AIDS, cancer and drugs as tables, solved questions (incl. a 5-mark malaria question), MCQs and practice. Free to view, print and download as PDF.", url:"print/b12-ch7-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: Plasmodium cycle, types of immunity, antibody diagram, HIV replication, cancer, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/b12-ch7-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    bact: { n: "Bacterial and viral diseases", s: "disease" },
    malaria: { n: "Malaria and the Plasmodium life cycle", s: "disease" },
    para: { n: "Protozoan, helminth and fungal diseases", s: "disease" },
    innate: { n: "Innate immunity", s: "immune" },
    acq: { n: "Acquired immunity and antibodies", s: "immune" },
    vacc: { n: "Vaccination, allergy and autoimmunity", s: "immune" },
    lymph: { n: "Lymphoid organs", s: "immune" },
    aids: { n: "AIDS and cancer", s: "aids" },
    drugs: { n: "Drugs and alcohol abuse", s: "drugs" }
  },
  overview: {
    text: "<b>Health</b> is complete physical, mental and social well-being. Diseases spread by <b>pathogens</b>: bacteria (typhoid, pneumonia), viruses (common cold, dengue), protozoa (<b>malaria</b>, amoebiasis), helminths (ascariasis, filariasis) and fungi (ringworm). The body defends itself by <b>innate</b> (non-specific) and <b>acquired</b> (specific, with memory) immunity; <b>antibodies</b> are H₂L₂ proteins made by B cells. <b>Vaccines</b> give active immunity. <b>HIV</b> destroys helper T cells and causes AIDS; <b>cancer</b> is uncontrolled cell division. Drugs and alcohol harm the body and mind, and prevention starts with awareness and support.",
    points: [
      "Typhoid: Salmonella typhi, confirmed by the Widal test.",
      "Malaria: female Anopheles carries Plasmodium sporozoites; haemozoin causes chill and fever.",
      "Active immunity is slow and lasting; passive immunity is quick and short-lived.",
      "HIV is a retrovirus; ELISA is used to detect infection."
    ],
    map: {
      center: "Health",
      branches: [
        { t: "Diseases", c: ["Typhoid, pneumonia", "Common cold", "Malaria", "Ringworm"] },
        { t: "Immunity", c: ["Innate barriers", "B and T cells", "H₂L₂ antibody", "Vaccines"] },
        { t: "Disorders", c: ["Allergy (IgE)", "Autoimmunity", "AIDS", "Cancer"] },
        { t: "Adolescence", c: ["Opioids", "Cannabinoids", "Alcohol, tobacco", "Prevention"] }
      ]
    }
  },
  sections: [
    {
      id: "disease", title: "Common diseases", sub: "Pathogens and symptoms", icon: "🦠", color: "#2F6BFF",
      quick: [
        "<b>Typhoid</b>: <i>Salmonella typhi</i>, via contaminated food and water; sustained high fever (39–40 °C), weakness, stomach pain; can perforate the intestine. Test: <b>Widal test</b>.",
        "<b>Pneumonia</b>: <i>Streptococcus pneumoniae</i>, <i>Haemophilus influenzae</i>; alveoli fill with fluid; fever, cough, lips and nails may turn grey-blue. <b>Common cold</b>: <b>rhinoviruses</b>; nose and airway, not lungs.",
        "<b>Malaria</b>: <i>Plasmodium</i> (<i>P. vivax</i>, <i>P. malariae</i>, <i>P. falciparum</i> — most serious). Female <b>Anopheles</b> injects <b>sporozoites</b> → multiply in <b>liver</b> → attack <b>RBCs</b>; RBC rupture releases <b>haemozoin</b> → chill and high fever every 3–4 days.",
        "Gametocytes in blood are taken up by the mosquito; fertilisation happens in the mosquito's gut and sporozoites collect in its <b>salivary glands</b>. Man is the intermediate host; the mosquito is the definitive host.",
        "<b>Amoebiasis</b>: <i>Entamoeba histolytica</i>, large intestine; houseflies carry cysts; stools with mucus and blood. <b>Ascariasis</b>: <i>Ascaris</i>, eggs from soil/water; anaemia, intestinal blockage. <b>Filariasis (elephantiasis)</b>: <i>Wuchereria</i>, spread by <b>Culex</b>; swelling of lymphatic vessels.",
        "<b>Ringworm</b>: fungi <i>Microsporum, Trichophyton, Epidermophyton</i>; dry scaly itchy patches, favoured by heat and moisture. <b>Dengue</b> and <b>chikungunya</b> spread by <b>Aedes</b>. Prevention: clean water, hygiene, removing stagnant water, mosquito nets."
      ],
      cards: [
        { t: "Vector hook", tag: "hook", b: "<p><b>“Anopheles–malaria, Aedes–dengue, Culex–filaria.”</b></p>" }
      ],
      exam: ["Draw the life cycle of Plasmodium.", "Name pathogen, vector/route and one symptom for four diseases."]
    },
    {
      id: "immune", title: "Immunity", sub: "How the body fights back", icon: "🛡️", color: "#12B5A6",
      quick: [
        "<b>Innate immunity</b> (present at birth, non-specific): <b>physical</b> (skin, mucus), <b>physiological</b> (stomach acid, saliva, tears), <b>cellular</b> (neutrophils, monocytes, NK cells, macrophages) and <b>cytokine</b> barriers (<b>interferons</b> protect uninfected cells from viruses).",
        "<b>Acquired immunity</b>: specific and has <b>memory</b>. First contact gives a weak <b>primary response</b>; a later contact gives a fast, strong <b>secondary (anamnestic) response</b>.",
        "<b>B lymphocytes</b> make <b>antibodies</b> (humoral immunity); <b>T lymphocytes</b> give <b>cell-mediated immunity</b>, e.g. graft rejection. Each antibody has <b>two heavy and two light chains (H₂L₂)</b>. Types: IgA, IgM, IgE, IgG.",
        "<b>Active immunity</b>: body makes its own antibodies (infection or vaccine) — slow, long-lasting. <b>Passive immunity</b>: ready-made antibodies given — colostrum (IgA), placenta (IgG), anti-tetanus serum — fast, short-lived.",
        "<b>Vaccination</b> gives weakened/inactivated pathogens or antigens, creating memory cells. Hepatitis B vaccine is made in <b>yeast</b> by recombinant DNA. <b>Allergy</b>: exaggerated response to allergens via <b>IgE</b>; mast cells release <b>histamine</b> and serotonin. <b>Autoimmunity</b>: body attacks self, e.g. <b>rheumatoid arthritis</b>.",
        "<b>Primary lymphoid organs</b>: <b>bone marrow</b> and <b>thymus</b> (lymphocytes form and mature). <b>Secondary</b>: spleen, lymph nodes, tonsils, Peyer's patches, appendix. <b>MALT</b> forms about 50% of lymphoid tissue."
      ],
      cards: [
        { t: "Antibody count", tag: "numerical", b: "<p>One antibody = 2 heavy + 2 light = <b>4 polypeptide chains</b>, joined by disulphide bonds.</p>" }
      ],
      exam: ["Draw a labelled antibody molecule.", "Distinguish active and passive immunity with examples."]
    },
    {
      id: "aids", title: "AIDS and cancer", sub: "Two serious diseases", icon: "🎗️", color: "#FF8A1F",
      quick: [
        "<b>AIDS</b> (Acquired Immuno Deficiency Syndrome), first reported in 1981, is caused by <b>HIV</b>, a <b>retrovirus</b> with an RNA genome.",
        "Spread: unprotected sexual contact with an infected person, transfusion of infected blood, <b>sharing needles</b>, and from an infected mother to her child. It does <b>not</b> spread by touch or sharing food.",
        "HIV enters <b>macrophages</b>; <b>reverse transcriptase</b> makes viral DNA, which joins host DNA, so macrophages become 'HIV factories'. HIV then attacks <b>helper T cells</b>; their fall leaves the person open to infections. Test: <b>ELISA</b>; antiretroviral drugs prolong life but do not cure.",
        "<b>Cancer</b>: cells lose <b>contact inhibition</b> and divide uncontrollably. <b>Benign</b> tumours stay in place; <b>malignant</b> tumours invade and spread through blood (<b>metastasis</b>).",
        "<b>Carcinogens</b>: ionising radiation (X-rays, γ-rays), UV rays, chemicals (tobacco smoke), and <b>oncogenic viruses</b>. Cellular <b>proto-oncogenes</b> can become oncogenes.",
        "Detection: <b>biopsy</b> and histopathology, blood tests, radiography, CT, MRI. Treatment: surgery, radiation, chemotherapy, and immunotherapy with <b>α-interferon</b>."
      ],
      cards: [
        { t: "HIV hook", tag: "hook", b: "<p><b>“RNA → DNA by reverse transcriptase; macrophage factory; helper T falls.”</b></p>" }
      ],
      exam: ["Explain the replication of HIV in the body.", "Differentiate benign and malignant tumours."]
    },
    {
      id: "drugs", title: "Drugs and alcohol abuse", sub: "Know the risks, choose safety", icon: "🚭", color: "#7B4DFF",
      quick: [
        "Adolescence (about 12–18 years) is a time of curiosity and peer pressure, when some young people may try tobacco, alcohol or drugs. Knowing the facts helps you say no.",
        "<b>Opioids</b> bind opioid receptors in the brain and gut; <b>heroin</b> is a depressant that slows body functions. <b>Cannabinoids</b> (from <i>Cannabis sativa</i>) affect the heart and blood vessels.",
        "<b>Cocaine</b> (from the coca plant) interferes with <b>dopamine</b> transport and overstimulates the brain. Some plants such as <i>Datura</i> have hallucinogenic properties.",
        "<b>Tobacco</b>: nicotine stimulates the adrenal gland to release adrenaline and noradrenaline, raising blood pressure and heart rate; smoking causes lung cancer, bronchitis and emphysema. <b>Alcohol</b> damages the nervous system and liver (<b>cirrhosis</b>).",
        "Repeated use leads to <b>dependence</b> and <b>withdrawal symptoms</b>. Sharing needles spreads HIV and hepatitis B. Use in pregnancy harms the foetus. Misuse of anabolic steroids by athletes causes serious side effects.",
        "<b>Prevention</b>: avoid undue peer pressure, education and counselling, talk to parents and trusted friends, watch for danger signs (falling grades, isolation, mood changes) and seek <b>professional help</b> early."
      ],
      cards: [
        { t: "Safety first", tag: "hook", b: "<p><b>“Know, say no, tell someone.”</b> Help-seeking is a strength, not a weakness.</p>" }
      ],
      exam: ["List the warning signs of drug or alcohol abuse.", "Suggest four ways to prevent abuse among adolescents."]
    }
  ],
  flashcards: [
    { k: "Pathogen", c: "bact", q: "Pathogen of typhoid?", a: "Salmonella typhi." },
    { k: "Test", c: "bact", q: "Test that confirms typhoid?", a: "Widal test." },
    { k: "Pathogen", c: "bact", q: "Virus causing common cold?", a: "Rhinovirus." },
    { k: "Vector", c: "malaria", q: "Vector of malaria?", a: "Female Anopheles mosquito." },
    { k: "Toxin", c: "malaria", q: "Toxin causing malarial chill and fever?", a: "Haemozoin." },
    { k: "Stage", c: "malaria", q: "Infective stage injected by the mosquito?", a: "Sporozoite." },
    { k: "Pathogen", c: "para", q: "Pathogen of amoebiasis?", a: "Entamoeba histolytica." },
    { k: "Vector", c: "para", q: "Vector of filariasis?", a: "Culex mosquito." },
    { k: "Barrier", c: "innate", q: "Proteins that protect uninfected cells from viruses?", a: "Interferons." },
    { k: "Barrier", c: "innate", q: "Example of a physiological barrier?", a: "Stomach acid (or saliva, tears)." },
    { k: "Structure", c: "acq", q: "Chain formula of an antibody?", a: "H₂L₂." },
    { k: "Cells", c: "acq", q: "Cells responsible for graft rejection?", a: "T lymphocytes." },
    { k: "Immunity", c: "vacc", q: "Antibody in colostrum?", a: "IgA." },
    { k: "Allergy", c: "vacc", q: "Chemical released by mast cells in allergy?", a: "Histamine." },
    { k: "Organ", c: "lymph", q: "Primary lymphoid organs?", a: "Bone marrow and thymus." },
    { k: "Virus", c: "aids", q: "Enzyme HIV uses to make DNA?", a: "Reverse transcriptase." },
    { k: "Test", c: "aids", q: "Common test for HIV infection?", a: "ELISA." },
    { k: "Drug", c: "drugs", q: "Liver disease caused by long alcohol use?", a: "Cirrhosis." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A fever that won't break",
      text: "<p>After drinking unsafe water at a fair, a boy develops a high fever that stays at about 39–40 °C, with weakness and stomach pain. A blood test is advised.</p>",
      qs: [
        { q: "Name the likely disease, pathogen and confirmatory test.", m: 3, type: "Diagnosis", c: "bact", hint: "Water-borne bacteria.", points: [{ p: "Typhoid", m: 1, k: ["typhoid"] }, { p: "Salmonella typhi", m: 1, k: ["salmonella"] }, { p: "Widal test", m: 1, k: ["widal"] }], structure: ["Disease, pathogen, test."], model: "<p>Likely <b>typhoid</b>, caused by <b><i>Salmonella typhi</i></b>, spread by contaminated food and water. It is confirmed by the <b>Widal test</b>.</p>" },
        { q: "Give one way the village can prevent such cases.", m: 1, type: "Prevention", c: "bact", hint: "Water.", points: [{ p: "Safe drinking water / sanitation / hygiene", m: 1, k: ["water", "sanitation", "hygiene", "boil"] }], structure: ["One line."], model: "<p>Provide <b>safe (boiled or treated) drinking water</b> and proper sanitation.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Fever every few days",
      text: "<p>A woman in a marshy area gets chills followed by high fever that returns every three to four days.</p>",
      qs: [
        { q: "Name the disease, the parasite and its vector.", m: 2, type: "Diagnosis", c: "malaria", hint: "Recurring fever.", points: [{ p: "Malaria, Plasmodium", m: 1, k: ["malaria", "plasmodium"] }, { p: "Female Anopheles", m: 1, k: ["anopheles"] }], structure: ["Disease, vector."], model: "<p><b>Malaria</b>, caused by <b><i>Plasmodium</i></b>, spread by the <b>female Anopheles</b> mosquito.</p>" },
        { q: "Why does the fever come in cycles?", m: 2, type: "Reason", c: "malaria", hint: "RBC rupture.", points: [{ p: "Parasites multiply in RBCs and burst them together", m: 1, k: ["rbc", "rupture", "burst"] }, { p: "Release of haemozoin causes chill and fever", m: 1, k: ["haemozoin", "hemozoin"] }], structure: ["Cause, toxin."], model: "<p>The parasites multiply inside <b>RBCs</b> and burst them at about the same time, releasing the toxin <b>haemozoin</b>, which causes chill and high fever; the cycle repeats every 3–4 days.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "A newborn's protection",
      text: "<p>A newborn baby rarely falls sick in the first months. She is breastfed and later given her scheduled vaccines.</p>",
      qs: [
        { q: "What kind of immunity does breastfeeding give, and which antibody is involved?", m: 2, type: "Passive", c: "vacc", hint: "Colostrum.", points: [{ p: "Passive immunity", m: 1, k: ["passive"] }, { p: "IgA in colostrum", m: 1, k: ["iga"] }], structure: ["Type, antibody."], model: "<p><b>Passive immunity</b>: the baby receives ready-made <b>IgA</b> antibodies in the <b>colostrum</b>.</p>" },
        { q: "How do vaccines protect her for years?", m: 2, type: "Active", c: "vacc", hint: "Memory.", points: [{ p: "Antigen triggers her own antibodies (active immunity)", m: 1, k: ["active", "antibodies"] }, { p: "Memory B and T cells give fast secondary response", m: 1, k: ["memory", "secondary"] }], structure: ["Response, memory."], model: "<p>The vaccine's antigens make her body produce its own antibodies (<b>active immunity</b>) and <b>memory B and T cells</b>. On real infection these give a rapid, strong <b>secondary response</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Sneezing in spring",
      text: "<p>Every spring a student sneezes, has watery eyes and a runny nose when flowers bloom. A doctor prescribes medicine to reduce the symptoms.</p>",
      qs: [
        { q: "Explain the cause of these symptoms.", m: 2, type: "Allergy", c: "vacc", hint: "Pollen, IgE.", points: [{ p: "Allergy to pollen; IgE antibodies produced", m: 1, k: ["allergy", "ige", "pollen"] }, { p: "Mast cells release histamine and serotonin", m: 1, k: ["histamine", "mast"] }], structure: ["Cause, chemical."], model: "<p>It is an <b>allergy</b> to pollen. The body makes <b>IgE</b> antibodies; these trigger <b>mast cells</b> to release <b>histamine</b> and serotonin, causing sneezing and watery eyes.</p>" },
        { q: "Name two types of drugs that reduce allergy symptoms.", m: 2, type: "Treatment", c: "vacc", hint: "Anti-…", points: [{ p: "Antihistamines", m: 1, k: ["antihistamine"] }, { p: "Adrenaline or steroids", m: 1, k: ["adrenalin", "steroid"] }], structure: ["Two names."], model: "<p><b>Antihistamines</b> and <b>adrenaline or steroids</b> quickly reduce allergy symptoms.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "A health camp",
      text: "<p>At a school health camp, a counsellor explains how HIV spreads and why teenagers should avoid drugs. A student asks why HIV makes ordinary infections dangerous.</p>",
      qs: [
        { q: "Explain how HIV multiplies and weakens immunity.", m: 3, type: "AIDS", c: "aids", hint: "Retrovirus.", points: [{ p: "Enters macrophages; reverse transcriptase makes viral DNA", m: 1, k: ["macrophage", "reverse transcriptase"] }, { p: "Viral DNA joins host DNA; macrophages make virus", m: 1, k: ["host dna", "factory"] }, { p: "Attacks helper T cells; their number falls", m: 1, k: ["helper t", "t cells"] }], structure: ["Entry, factory, effect."], model: "<p>HIV enters <b>macrophages</b>, where <b>reverse transcriptase</b> copies its RNA into DNA. This DNA joins the host's DNA, so the cells keep producing viruses — an '<b>HIV factory</b>'.</p><p>New viruses attack <b>helper T cells</b>. As helper T cells fall, the immune system cannot respond, so even common infections become serious.</p>" },
        { q: "Name one way drug abuse increases HIV risk.", m: 1, type: "Link", c: "drugs", hint: "Needles.", points: [{ p: "Sharing needles or syringes", m: 1, k: ["needle", "syringe"] }], structure: ["One line."], model: "<p><b>Sharing needles or syringes</b> can pass infected blood from one person to another.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "bact", q: "The Widal test is used to confirm:", o: ["Typhoid", "Malaria", "AIDS", "Pneumonia"], a: 0, hint: "Salmonella.", why: "<b>Typhoid</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "para", q: "Elephantiasis is caused by:", o: ["Wuchereria", "Ascaris", "Entamoeba", "Plasmodium"], a: 0, hint: "Filarial worm.", why: "<b>Wuchereria</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "lymph", q: "Which is a primary lymphoid organ?", o: ["Thymus", "Spleen", "Tonsil", "Lymph node"], a: 0, hint: "Maturation of T cells.", why: "<b>Thymus</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "malaria", q: "In Plasmodium, the stage injected into humans is:", o: ["Sporozoite", "Gametocyte", "Merozoite", "Zygote"], a: 0, hint: "From salivary glands.", why: "<b>Sporozoite</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "acq", q: "Cell-mediated immunity is provided by:", o: ["T lymphocytes", "B lymphocytes", "RBCs", "Platelets"], a: 0, hint: "Graft rejection.", why: "<b>T lymphocytes</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "aids", q: "HIV mainly attacks:", o: ["Helper T cells", "RBCs", "Platelets", "Neurons"], a: 0, hint: "Immunity drops.", why: "<b>Helper T cells</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "vacc", q: "The antibody that crosses the placenta to the foetus is:", o: ["IgG", "IgA", "IgE", "IgM"], a: 0, hint: "Passive immunity.", why: "<b>IgG</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "aids", q: "Spread of cancer cells to distant parts of the body is called:", o: ["Metastasis", "Contact inhibition", "Biopsy", "Mitosis"], a: 0, hint: "Malignant.", why: "<b>Metastasis</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "acq", q: "A second infection by the same pathogen produces a faster response.", r: "Acquired immunity has memory.", a: 0, hint: "Anamnestic.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "innate", q: "Interferons help protect uninfected cells.", r: "Interferons are secreted by virus-infected cells.", a: 0, hint: "Cytokine barrier.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "aids", q: "HIV spreads by shaking hands with an infected person.", r: "HIV spreads through infected blood and body fluids.", a: 3, hint: "Casual contact is safe.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "bact", q: "Common cold mainly infects the lungs.", a: false, hint: "Nose and airway.", why: "False." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "drugs", q: "Long-term alcohol use can damage the liver.", a: true, hint: "Cirrhosis.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "vacc", q: "Rheumatoid arthritis is an autoimmune disease.", a: true, hint: "Self-attack.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "para", q: "Match the disease with its pathogen.", pairs: [["Typhoid", "Salmonella typhi"], ["Amoebiasis", "Entamoeba histolytica"], ["Ringworm", "Trichophyton"], ["Common cold", "Rhinovirus"]], hint: "Pathogens.", why: "Standard pathogens." },
    { id: "q16", t: "match", d: "M", m: 4, c: "acq", q: "Match the antibody with its feature.", pairs: [["IgA", "Present in colostrum"], ["IgE", "Involved in allergy"], ["IgG", "Crosses the placenta"], ["IgM", "First made in primary response"]], hint: "Ig types.", why: "Standard features." },
    { id: "q17", t: "match", d: "M", m: 4, c: "malaria", q: "Match the disease with its vector.", pairs: [["Malaria", "Female Anopheles"], ["Filariasis", "Culex"], ["Dengue", "Aedes"], ["Amoebiasis", "Housefly (carrier)"]], hint: "Vectors.", why: "Standard vectors." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "acq", q: "An antibody molecule is written as ______.", acc: ["h2l2", "h₂l₂"], hint: "Chains.", why: "<b>H₂L₂</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "aids", q: "HIV belongs to the group of viruses called ______.", acc: ["retrovirus", "retroviruses"], hint: "RNA → DNA.", why: "<b>Retrovirus</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "lymph", q: "The mucosa-associated lymphoid tissue (MALT) forms about ______% of lymphoid tissue.", acc: ["50", "fifty"], hint: "Half.", why: "<b>50%</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "malaria", q: "The toxin released when infected RBCs burst in malaria is ______.", acc: ["haemozoin", "hemozoin"], hint: "Causes chill.", why: "<b>Haemozoin</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "drugs", q: "Name the plant source of cannabinoids.", acc: ["cannabis sativa", "cannabis"], hint: "Hemp.", why: "<b>Cannabis sativa</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "aids", q: "Name the interferon used in cancer immunotherapy.", acc: ["alpha interferon", "α-interferon", "alpha-interferon", "α interferon"], hint: "Greek letter.", why: "<b>α-interferon</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "innate", q: "Describe the four types of barriers of innate immunity.", hint: "P, P, C, C.", why: "", points: [{ p: "Physical: skin, mucus of airways", m: 1, k: ["physical", "skin"] }, { p: "Physiological: stomach acid, saliva, tears", m: 1, k: ["physiological", "acid", "saliva"] }, { p: "Cellular (neutrophils, macrophages, NK) and cytokine (interferons)", m: 1, k: ["cellular", "interferon", "cytokine"] }], model: "<p>(i) <b>Physical</b>: skin and the mucus lining of the respiratory, digestive and urinogenital tracts block microbes. (ii) <b>Physiological</b>: stomach acid, saliva and tears destroy or wash away microbes.</p><p>(iii) <b>Cellular</b>: neutrophils, monocytes, NK cells and macrophages engulf and destroy microbes. (iv) <b>Cytokine</b>: virus-infected cells release <b>interferons</b> that protect neighbouring cells.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "drugs", q: "Suggest measures to prevent drug and alcohol abuse among adolescents.", hint: "Five steps.", why: "", points: [{ p: "Avoid undue peer pressure; respect a child's limits", m: 1, k: ["peer pressure"] }, { p: "Education and counselling; talk to parents and peers", m: 1, k: ["education", "counsel", "parents"] }, { p: "Watch danger signs; seek professional help", m: 1, k: ["danger signs", "professional"] }], model: "<p>(i) <b>Avoid undue peer pressure</b>; children should not be pushed beyond their limits. (ii) <b>Education and counselling</b> help them face stress and failure. (iii) <b>Talk to parents and trusted friends</b> for guidance.</p><p>(iv) Teachers and parents should <b>look for danger signs</b> such as falling grades and isolation. (v) <b>Seek professional help</b> from counsellors, doctors and de-addiction programmes.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "acq", q: "Draw and describe the structure of an antibody, and distinguish humoral from cell-mediated immunity.", hint: "H₂L₂.", why: "", points: [{ p: "Y-shaped; two heavy, two light chains (H₂L₂)", m: 1, k: ["h2l2", "heavy", "light"] }, { p: "Antigen-binding sites at the tips", m: 1, k: ["antigen-binding", "antigen binding"] }, { p: "Humoral: B cells, antibodies in blood", m: 1, k: ["humoral", "b cell"] }, { p: "Cell-mediated: T cells, e.g. graft rejection", m: 1, k: ["cell-mediated", "t cell", "graft"] }], model: "<p>An antibody is a <b>Y-shaped</b> protein of four chains — <b>two heavy and two light (H₂L₂)</b> — joined by disulphide bonds. The tips of the arms form <b>antigen-binding sites</b>.</p><p><b>Humoral immunity</b> is due to antibodies made by <b>B cells</b>, circulating in blood and lymph. <b>Cell-mediated immunity</b> is carried out by <b>T cells</b>; it is responsible for <b>graft rejection</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "malaria", q: "Describe the life cycle of Plasmodium in humans and mosquitoes.", hint: "Two hosts.", why: "", points: [{ p: "Mosquito bite injects sporozoites; multiply in liver", m: 1, k: ["sporozoite", "liver"] }, { p: "Attack RBCs; rupture releases haemozoin (fever)", m: 1, k: ["rbc", "haemozoin"] }, { p: "Gametocytes taken up by female Anopheles; fertilisation in gut", m: 1, k: ["gametocyte", "gut"] }, { p: "Sporozoites develop and move to salivary glands", m: 1, k: ["salivary"] }], model: "<p><b>In humans</b>: a female Anopheles bite injects <b>sporozoites</b>, which multiply asexually in <b>liver cells</b>, then invade <b>RBCs</b>. RBCs burst and release <b>haemozoin</b>, causing chill and fever. Some parasites form <b>gametocytes</b>.</p><p><b>In the mosquito</b>: gametocytes taken up with blood <b>fertilise in the gut</b>; the zygote develops on the stomach wall and forms sporozoites, which move to the <b>salivary glands</b>, ready for the next bite.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "aids", q: "(a) How is HIV transmitted, and how does it cause AIDS? (b) What is cancer? Give three causes and three methods of detection or treatment.", hint: "Retrovirus; carcinogens.", why: "", points: [{ p: "(a) Sexual contact, infected blood, shared needles, mother to child", m: 1, k: ["needle", "blood", "mother"] }, { p: "(a) Macrophage, reverse transcriptase, viral DNA in host", m: 1, k: ["macrophage", "reverse transcriptase"] }, { p: "(a) Helper T cells fall; infections set in", m: 1, k: ["helper t"] }, { p: "(b) Loss of contact inhibition; uncontrolled division; metastasis", m: 1, k: ["contact inhibition", "metastasis"] }, { p: "(b) Causes: radiation, chemicals (tobacco), oncogenic viruses", m: 1, k: ["radiation", "tobacco", "virus"] }, { p: "(b) Biopsy, CT/MRI; surgery, radiation, chemotherapy, α-interferon", m: 1, k: ["biopsy", "chemotherapy", "mri"] }], model: "<p>(a) HIV spreads by <b>unprotected sexual contact</b> with an infected person, <b>infected blood</b>, <b>shared needles</b>, and from an <b>infected mother to her child</b>. It enters <b>macrophages</b>, where <b>reverse transcriptase</b> makes viral DNA that joins the host DNA, so the cell keeps making viruses. The viruses attack <b>helper T cells</b>; as they decrease, the person suffers repeated infections — AIDS.</p><p>(b) <b>Cancer</b> is uncontrolled cell division after cells lose <b>contact inhibition</b>; malignant cells may spread by <b>metastasis</b>. Causes: <b>ionising/UV radiation</b>, <b>chemical carcinogens such as tobacco smoke</b>, and <b>oncogenic viruses</b>. Detection: <b>biopsy</b>, <b>CT</b>, <b>MRI</b>; treatment: <b>surgery</b>, <b>radiotherapy</b>, <b>chemotherapy</b> and <b>α-interferon</b>.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "para", q: "A town has many malaria and dengue cases after the rains. The best first step is:", o: ["Remove stagnant water and use nets", "Close schools", "Stop drinking milk", "Give everyone antibiotics"], a: 0, hint: "Mosquito breeding.", why: "<b>Remove stagnant water</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "vacc", q: "A person with a deep wound gets anti-tetanus serum. This is:", o: ["Passive immunisation", "Active immunisation", "Autoimmunity", "Allergy"], a: 0, hint: "Ready-made antibodies.", why: "<b>Passive</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "acq", passage: "A child gets chickenpox once and never again, despite later contact with sick classmates.", q: "This is due to:", o: ["Memory of acquired immunity", "Innate immunity only", "Allergy", "Autoimmunity"], a: 0, hint: "Memory cells.", why: "<b>Immune memory</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "acq", passage: "Same child.", q: "The second response is called:", o: ["Secondary (anamnestic) response", "Primary response", "Allergic response", "Inflammation"], a: 0, hint: "Faster.", why: "<b>Anamnestic</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "lymph", passage: "Her lymphocytes matured before entering the blood.", q: "T lymphocytes mature in the:", o: ["Thymus", "Spleen", "Liver", "Tonsils"], a: 0, hint: "Primary organ.", why: "<b>Thymus</b>." }
  ],
  find: {
    mcq: [
      { s: "Sustained high fever after unsafe water; Widal positive.", o: ["Typhoid", "Malaria", "Ringworm", "Filariasis"], a: 0, c: "bact", d: "E", why: "<b>Typhoid</b>." },
      { s: "Alveoli fill with fluid; nails turn bluish.", o: ["Pneumonia", "Common cold", "Amoebiasis", "Ascariasis"], a: 0, c: "bact", d: "M", why: "<b>Pneumonia</b>." },
      { s: "Haemozoin causes chill every 3–4 days.", o: ["Malaria", "Typhoid", "Dengue", "AIDS"], a: 0, c: "malaria", d: "E", why: "<b>Malaria</b>." },
      { s: "Sporozoites collect in salivary glands.", o: ["Plasmodium in mosquito", "HIV in macrophage", "Ascaris in soil", "Fungus on skin"], a: 0, c: "malaria", d: "M", why: "<b>Plasmodium</b>." },
      { s: "Dry, scaly, itchy skin patches.", o: ["Ringworm", "Typhoid", "Filariasis", "Pneumonia"], a: 0, c: "para", d: "E", why: "<b>Ringworm</b>." },
      { s: "Swollen legs from blocked lymph vessels.", o: ["Filariasis", "Ascariasis", "Malaria", "Typhoid"], a: 0, c: "para", d: "M", why: "<b>Filariasis</b>." },
      { s: "Stomach acid kills swallowed microbes.", o: ["Physiological barrier", "Physical barrier", "Cytokine barrier", "Acquired immunity"], a: 0, c: "innate", d: "C", why: "<b>Physiological</b>." },
      { s: "Virus-infected cells warn neighbours.", o: ["Interferons (cytokine barrier)", "Antibodies", "Histamine", "Haemozoin"], a: 0, c: "innate", d: "M", why: "<b>Interferons</b>." },
      { s: "Y-shaped protein with four chains.", o: ["Antibody", "Interferon", "Histamine", "Haemoglobin"], a: 0, c: "acq", d: "E", why: "<b>Antibody</b>." },
      { s: "Transplanted kidney rejected.", o: ["Cell-mediated immunity", "Humoral only", "Allergy", "Innate barrier"], a: 0, c: "acq", d: "M", why: "<b>Cell-mediated</b>." },
      { s: "Sneezing at pollen; histamine released.", o: ["Allergy", "Autoimmunity", "Passive immunity", "Cancer"], a: 0, c: "vacc", d: "M", why: "<b>Allergy</b>." },
      { s: "Body attacks its own joints.", o: ["Autoimmunity", "Allergy", "AIDS", "Vaccination"], a: 0, c: "vacc", d: "C", why: "<b>Autoimmunity</b>." },
      { s: "Lymphocytes formed in bone marrow.", o: ["Primary lymphoid organ", "Secondary lymphoid organ", "MALT", "Spleen"], a: 0, c: "lymph", d: "E", why: "<b>Primary</b>." },
      { s: "Reverse transcriptase makes viral DNA.", o: ["HIV (AIDS)", "Plasmodium", "Salmonella", "Rhinovirus"], a: 0, c: "aids", d: "M", why: "<b>HIV</b>." },
      { s: "Cells lose contact inhibition.", o: ["Cancer", "Allergy", "Typhoid", "Ringworm"], a: 0, c: "aids", d: "C", why: "<b>Cancer</b>." },
      { s: "Dependence and withdrawal after repeated use.", o: ["Drug or alcohol abuse", "Vaccination", "Innate immunity", "Allergy"], a: 0, c: "drugs", d: "E", why: "<b>Abuse</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Widal test.", "Bacterial and viral diseases", "bact"], ["Haemozoin.", "Malaria and the Plasmodium life cycle", "malaria"], ["Interferons.", "Innate immunity", "innate"], ["H₂L₂.", "Acquired immunity and antibodies", "acq"], ["Thymus.", "Lymphoid organs", "lymph"], ["Peer pressure.", "Drugs and alcohol abuse", "drugs"]] }
    ],
    wrong: [
      { stmts: ["Typhoid is caused by Salmonella typhi.", "Malaria is spread by female Anopheles.", "Filariasis is spread by Aedes.", "Ringworm is a fungal disease."], a: 2, c: "para", why: "Filariasis is spread by <b>Culex</b>." },
      { stmts: ["IgA is in colostrum.", "IgE is involved in allergy.", "Passive immunity is slow and lasting.", "Vaccines give active immunity."], a: 2, c: "vacc", why: "Passive immunity is <b>fast and short-lived</b>." },
      { stmts: ["HIV is a retrovirus.", "HIV attacks helper T cells.", "AIDS spreads by hugging.", "ELISA detects HIV infection."], a: 2, c: "aids", why: "HIV does <b>not</b> spread by casual contact." }
    ],
    para: [
      { target: "Malaria and the Plasmodium life cycle", c: "malaria", sents: ["A family lived near a pond.", "After mosquito bites, the father had chills and fever every three days as parasites burst his RBCs.", "The pond had lotus flowers.", "Their house was blue."], a: 1, why: "<b>Malaria</b>." },
      { target: "Vaccination, allergy and autoimmunity", c: "vacc", sents: ["A girl went to a garden in spring.", "Pollen made her mast cells release histamine, so she sneezed all evening.", "The garden had benches.", "She wore a red cap."], a: 1, why: "<b>Allergy</b>." },
      { target: "AIDS and cancer", c: "aids", sents: ["A doctor studied a lump.", "Its cells divided without control and had begun to spread through the blood.", "The clinic was clean.", "The nurse was kind."], a: 1, why: "<b>Cancer</b>." }
    ],
    explain: [
      { s: "Malarial fever comes in cycles.", o: ["RBCs burst together releasing haemozoin", "The mosquito bites daily", "Liver stops working", "Antibodies cause fever"], a: 0, c: "malaria", why: "<b>Haemozoin release</b>." },
      { s: "A second infection is milder and quicker to clear.", o: ["Memory cells give a secondary response", "Innate barriers grow", "The pathogen weakens", "Allergy develops"], a: 0, c: "acq", why: "<b>Memory</b>." },
      { s: "People with AIDS suffer many infections.", o: ["Helper T cells are destroyed", "RBCs increase", "Antibodies increase", "Skin thickens"], a: 0, c: "aids", why: "<b>Helper T cells fall</b>." },
      { s: "Sharing syringes is very risky.", o: ["It can spread HIV and hepatitis B", "It cures addiction", "It gives immunity", "It is always safe"], a: 0, c: "drugs", why: "<b>Blood-borne infections</b>." }
    ]
  }
});
