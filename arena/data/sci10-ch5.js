/* Revision Arena · Class X Science · Chapter 5 · Life Processes (rationalised syllabus). Original cases; factual and age-appropriate. */
NFArena.register({
  id: "sci10-ch5", cls: "X", subject: "Science", unit: "Biology · Chapter", num: "5",
  title: "Life Processes",
  tagline: "Nutrition (photosynthesis and human digestion), respiration (aerobic and anaerobic, the human respiratory system), transportation (heart, blood vessels, lymph, xylem and phloem) and excretion (kidneys, nephron, dialysis, plant excretion).",
  notesLink: "../#sci10-ch5",
  concepts: {
    photo: { n: "Autotrophic nutrition and photosynthesis", s: "nutri" },
    hetero: { n: "Heterotrophic nutrition and human digestion", s: "nutri" },
    resp: { n: "Aerobic and anaerobic respiration", s: "resp" },
    lungs: { n: "Human respiratory system", s: "resp" },
    heart: { n: "Human heart and double circulation", s: "trans" },
    vessel: { n: "Blood vessels, blood and lymph", s: "trans" },
    plant: { n: "Transport in plants", s: "trans" },
    excr: { n: "Excretion in humans and plants", s: "excr" }
  },
  overview: {
    text: "<b>Life processes</b> are the basic functions that keep organisms alive: <b>nutrition, respiration, transportation and excretion</b>. Green plants make food by <b>photosynthesis</b>; humans digest food with the help of <b>enzymes</b> along the alimentary canal. <b>Respiration</b> breaks down glucose to release energy stored as <b>ATP</b>, with or without oxygen. A four-chambered <b>heart</b> pumps blood in a <b>double circulation</b>; plants move water in <b>xylem</b> and food in <b>phloem</b>. <b>Kidneys</b> filter blood through millions of <b>nephrons</b> to form urine; plants remove wastes in several ways.",
    points: [
      "6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O (sunlight, chlorophyll).",
      "Glucose → pyruvate in cytoplasm; aerobic breakdown in mitochondria gives CO₂, H₂O and most energy.",
      "Right side of the heart carries deoxygenated blood; left side, oxygenated.",
      "Nephron: glomerulus filters; tubule reabsorbs glucose, amino acids, salts and water."
    ],
    map: {
      center: "Life processes",
      branches: [
        { t: "Nutrition", c: ["Photosynthesis", "Stomata", "Enzymes", "Villi"] },
        { t: "Respiration", c: ["Aerobic", "Anaerobic", "ATP", "Alveoli"] },
        { t: "Transport", c: ["4-chambered heart", "Arteries, veins", "Lymph", "Xylem, phloem"] },
        { t: "Excretion", c: ["Nephron", "Dialysis", "Plant wastes"] }
      ]
    }
  },
  sections: [
    {
      id: "nutri", title: "Nutrition", sub: "Making and digesting food", icon: "🌿", color: "#2F6BFF",
      quick: [
        "<b>Autotrophs</b> make their own food. <b>Photosynthesis</b>: <b>6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O</b> (in sunlight, with chlorophyll). Steps: light absorbed by chlorophyll; light energy converted to chemical energy and water split into H and O; CO₂ reduced to carbohydrate.",
        "CO₂ enters through <b>stomata</b>, tiny pores opened and closed by <b>guard cells</b> (they swell when they take in water). Desert plants open stomata at night and store CO₂ for daytime use. A starch test with iodine shows only the green parts of a variegated leaf make starch.",
        "<b>Heterotrophs</b> depend on others: saprophytic (fungi), parasitic (<i>Cuscuta</i>, ticks, tapeworm) or holozoic. <i>Amoeba</i> engulfs food with pseudopodia into a food vacuole; <i>Paramecium</i> uses cilia.",
        "<b>Mouth</b>: salivary amylase breaks starch into sugar. <b>Oesophagus</b>: food moves by <b>peristalsis</b>. <b>Stomach</b>: <b>HCl</b> (acidic medium, kills germs), <b>pepsin</b> (digests proteins) and <b>mucus</b> (protects the lining).",
        "<b>Small intestine</b> (longest part): <b>bile</b> from the liver makes food alkaline and <b>emulsifies</b> fats; pancreatic juice has <b>trypsin</b> (proteins), <b>lipase</b> (fats) and amylase; intestinal juice completes digestion to glucose, amino acids, fatty acids and glycerol.",
        "<b>Villi</b> increase the surface for absorption into blood. The <b>large intestine</b> absorbs water; the anal sphincter controls removal of waste. Herbivores have a longer small intestine to digest cellulose."
      ],
      cards: [
        { t: "Enzyme hook", tag: "hook", b: "<p><b>“Amylase—starch, pepsin & trypsin—protein, lipase—fat.”</b></p>" }
      ],
      exam: ["Write the photosynthesis equation and list its three events.", "Trace the digestion of a protein from mouth to absorption."]
    },
    {
      id: "resp", title: "Respiration", sub: "Releasing energy", icon: "🫁", color: "#12B5A6",
      quick: [
        "In the <b>cytoplasm</b>, glucose (6-carbon) is broken into <b>pyruvate</b> (3-carbon) with a little energy.",
        "<b>Anaerobic</b> in yeast: pyruvate → <b>ethanol + CO₂</b> + energy (fermentation). In muscles during hard exercise (lack of oxygen): pyruvate → <b>lactic acid</b> + energy, causing cramps.",
        "<b>Aerobic</b> in <b>mitochondria</b>: pyruvate + O₂ → <b>CO₂ + H₂O</b> + much more energy.",
        "The energy is stored as <b>ATP</b> (adenosine triphosphate), the 'energy currency' of the cell, used for muscle contraction, nerve impulses and making proteins.",
        "Human respiratory system: <b>nostrils</b> (hairs and mucus filter air) → pharynx → larynx → <b>trachea</b> (rings of cartilage keep it open) → bronchi → bronchioles → <b>alveoli</b>, balloon-like sacs with thin walls and a rich supply of capillaries for gas exchange.",
        "The alveoli give a huge surface (about 80 m² if spread out). <b>Haemoglobin</b> in red blood cells carries oxygen; CO₂ is mostly carried dissolved in plasma. Aquatic animals breathe faster because water holds much less dissolved oxygen than air."
      ],
      cards: [
        { t: "Pathway hook", tag: "hook", b: "<p><b>“Yeast → alcohol; tired muscle → lactic acid; mitochondria → CO₂ + water + lots of ATP.”</b></p>" }
      ],
      exam: ["Show the three pathways of glucose breakdown.", "How are alveoli adapted for gas exchange?"]
    },
    {
      id: "trans", title: "Transportation", sub: "Heart, vessels and plant tubes", icon: "❤️", color: "#FF8A1F",
      quick: [
        "The human <b>heart</b> has four chambers. Deoxygenated blood from the body enters the <b>right atrium</b>, passes to the <b>right ventricle</b> and is pumped to the lungs. Oxygenated blood returns to the <b>left atrium</b>, then the <b>left ventricle</b> pumps it to the body. <b>Valves</b> prevent backflow.",
        "<b>Double circulation</b>: blood passes through the heart twice in each cycle, keeping oxygenated and deoxygenated blood separate — vital for warm-blooded animals that need lots of energy. Fish have a two-chambered heart; amphibians and many reptiles three chambers.",
        "<b>Arteries</b> carry blood away from the heart; they have thick, elastic walls (high pressure). <b>Veins</b> bring blood back; thinner walls and valves. <b>Capillaries</b> are one cell thick for exchange with tissues.",
        "Blood pressure is measured with a sphygmomanometer; normal is about <b>120/80 mm of Hg</b>. <b>Platelets</b> help blood clot at a wound. <b>Lymph</b> (tissue fluid) carries digested fat from the intestine and drains excess fluid back into the blood.",
        "In plants, <b>xylem</b> carries water and minerals from roots to leaves, pulled mainly by <b>transpiration</b> (loss of water vapour from leaves), aided at night by root pressure. Transpiration also helps cool the plant.",
        "<b>Phloem</b> carries food (sucrose) from leaves to other parts — <b>translocation</b> — using energy from ATP, in both directions."
      ],
      cards: [
        { t: "Heart hook", tag: "hook", b: "<p><b>“Right = return (to lungs); Left = leave (to body).”</b></p>" }
      ],
      exam: ["Describe double circulation with a flow chart.", "Compare transport in xylem and phloem."]
    },
    {
      id: "excr", title: "Excretion", sub: "Removing wastes", icon: "🫘", color: "#7B4DFF",
      quick: [
        "The human excretory system: <b>two kidneys</b>, <b>ureters</b>, <b>urinary bladder</b> and <b>urethra</b>. Kidneys remove nitrogenous wastes such as <b>urea</b> from blood.",
        "Each kidney has many filtering units called <b>nephrons</b>. In each nephron, a cluster of capillaries, the <b>glomerulus</b>, sits inside a cup-shaped <b>Bowman's capsule</b> and filters the blood.",
        "As the filtrate passes along the tubule, useful substances — <b>glucose, amino acids, salts and much water</b> — are <b>selectively reabsorbed</b> into the blood.",
        "Of about <b>180 litres</b> of filtrate formed daily, only about <b>1–2 litres</b> leaves as urine; the rest is reabsorbed. Urine is stored in the bladder and released through the urethra.",
        "If the kidneys fail, an <b>artificial kidney</b> (haemodialysis) filters blood through long tubes in a dialysing fluid; it does not reabsorb substances, so it is a support, not a cure.",
        "Plants remove wastes by releasing O₂ and water vapour through stomata, storing wastes in leaves that fall, in old xylem as <b>resins and gums</b>, and in cell vacuoles; some wastes pass into the soil."
      ],
      cards: [
        { t: "Worked: reabsorption", tag: "numerical", b: "<p>180 L filtered, about 1.5 L urine ⇒ roughly <b>99%</b> of the filtrate is reabsorbed.</p>" }
      ],
      exam: ["Draw and label a nephron.", "How do plants get rid of excretory products?"]
    }
  ],
  flashcards: [
    { k: "Equation", c: "photo", q: "Raw materials of photosynthesis?", a: "Carbon dioxide and water." },
    { k: "Structure", c: "photo", q: "Cells that open and close stomata?", a: "Guard cells." },
    { k: "Test", c: "photo", q: "Test that shows starch in a leaf?", a: "Iodine test (blue-black)." },
    { k: "Digestion", c: "hetero", q: "Enzyme in saliva?", a: "Salivary amylase." },
    { k: "Digestion", c: "hetero", q: "Role of bile?", a: "Makes food alkaline and emulsifies fats." },
    { k: "Digestion", c: "hetero", q: "Structures that increase absorption area?", a: "Villi." },
    { k: "Respiration", c: "resp", q: "Products of anaerobic respiration in yeast?", a: "Ethanol and carbon dioxide." },
    { k: "Respiration", c: "resp", q: "Cause of muscle cramps after exercise?", a: "Lactic acid build-up." },
    { k: "Energy", c: "resp", q: "Energy currency of the cell?", a: "ATP." },
    { k: "Lungs", c: "lungs", q: "Site of gas exchange in lungs?", a: "Alveoli." },
    { k: "Lungs", c: "lungs", q: "What keeps the trachea from collapsing?", a: "Rings of cartilage." },
    { k: "Heart", c: "heart", q: "Number of chambers in the human heart?", a: "Four." },
    { k: "Heart", c: "heart", q: "Why is double circulation useful?", a: "Keeps oxygenated and deoxygenated blood separate." },
    { k: "Vessel", c: "vessel", q: "Normal blood pressure?", a: "About 120/80 mm of Hg." },
    { k: "Vessel", c: "vessel", q: "Function of platelets?", a: "Blood clotting." },
    { k: "Plant", c: "plant", q: "Tissue carrying water in plants?", a: "Xylem." },
    { k: "Plant", c: "plant", q: "Transport of food in phloem is called?", a: "Translocation." },
    { k: "Excretion", c: "excr", q: "Filtering unit of the kidney?", a: "Nephron." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A variegated leaf",
      text: "<p>A student keeps a potted plant with green-and-white leaves in sunlight for a day, then tests one leaf with iodine.</p>",
      qs: [
        { q: "Which parts turn blue-black, and what does this show?", m: 2, type: "Starch test", c: "photo", hint: "Chlorophyll.", points: [{ p: "Only green parts turn blue-black", m: 1, k: ["green"] }, { p: "Chlorophyll is needed for photosynthesis (starch formation)", m: 1, k: ["chlorophyll"] }], structure: ["Result, conclusion."], model: "<p>Only the <b>green parts</b> turn blue-black, showing starch was made only there: <b>chlorophyll is needed</b> for photosynthesis.</p>" },
        { q: "Write the balanced equation for photosynthesis.", m: 1, type: "Equation", c: "photo", hint: "6CO₂.", points: [{ p: "6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O", m: 1, k: ["c₆h₁₂o₆", "c6h12o6"] }], structure: ["One line."], model: "<p><b>6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O</b> (sunlight, chlorophyll).</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Bread rising and tired legs",
      text: "<p>A baker's dough with yeast rises and smells slightly of alcohol. After a long race, a runner gets painful leg cramps.</p>",
      qs: [
        { q: "What type of respiration happens in each case, and what is produced?", m: 2, type: "Anaerobic", c: "resp", hint: "No oxygen.", points: [{ p: "Yeast: anaerobic → ethanol + CO₂", m: 1, k: ["ethanol", "co₂", "co2"] }, { p: "Muscle: anaerobic → lactic acid", m: 1, k: ["lactic"] }], structure: ["Yeast, muscle."], model: "<p>Both are <b>anaerobic</b>. In yeast, pyruvate → <b>ethanol + CO₂</b> (the CO₂ makes dough rise). In muscles short of oxygen, pyruvate → <b>lactic acid</b>, causing cramps.</p>" },
        { q: "Where does aerobic respiration finish in a cell?", m: 1, type: "Aerobic", c: "resp", hint: "Powerhouse.", points: [{ p: "Mitochondria", m: 1, k: ["mitochondria"] }], structure: ["One word."], model: "<p>In the <b>mitochondria</b>, giving CO₂, water and much more energy.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "A fatty meal",
      text: "<p>After a meal rich in ghee and dal, digestion continues mainly in the small intestine.</p>",
      qs: [
        { q: "How are the fats digested?", m: 2, type: "Digestion", c: "hetero", hint: "Bile, lipase.", points: [{ p: "Bile emulsifies fats into small globules", m: 1, k: ["bile", "emulsif"] }, { p: "Lipase breaks them into fatty acids and glycerol", m: 1, k: ["lipase", "fatty acids"] }], structure: ["Bile, enzyme."], model: "<p><b>Bile</b> from the liver breaks large fat globules into smaller ones (<b>emulsification</b>); <b>pancreatic lipase</b> then digests them into <b>fatty acids and glycerol</b>.</p>" },
        { q: "How are the proteins in dal digested, and how are products absorbed?", m: 2, type: "Absorption", c: "hetero", hint: "Pepsin, trypsin, villi.", points: [{ p: "Pepsin (stomach) and trypsin (pancreas) digest proteins to amino acids", m: 1, k: ["pepsin", "trypsin", "amino"] }, { p: "Villi absorb them into blood", m: 1, k: ["villi"] }], structure: ["Enzymes, absorption."], model: "<p>Proteins are digested by <b>pepsin</b> in the stomach and <b>trypsin</b> in the small intestine, finally into <b>amino acids</b>. These are absorbed through the <b>villi</b> into the blood.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Following a blood cell",
      text: "<p>A teacher asks students to trace one red blood cell from the right atrium back to the right atrium.</p>",
      qs: [
        { q: "Write the path in order.", m: 2, type: "Circulation", c: "heart", hint: "Lungs then body.", points: [{ p: "Right atrium → right ventricle → lungs → left atrium", m: 1, k: ["right ventricle", "lungs", "left atrium"] }, { p: "→ left ventricle → body → right atrium", m: 1, k: ["left ventricle", "body"] }], structure: ["Two loops."], model: "<p>Right atrium → <b>right ventricle</b> → (pulmonary artery) → <b>lungs</b> → (pulmonary vein) → <b>left atrium</b> → <b>left ventricle</b> → (aorta) → <b>body</b> → (vena cava) → right atrium.</p>" },
        { q: "Why is this called double circulation and why is it useful?", m: 2, type: "Reason", c: "heart", hint: "Twice through heart.", points: [{ p: "Blood passes through heart twice per cycle", m: 1, k: ["twice"] }, { p: "Keeps oxygenated and deoxygenated blood separate; efficient O₂ supply", m: 1, k: ["separate", "efficient"] }], structure: ["Meaning, use."], model: "<p>Blood passes <b>through the heart twice</b> in one complete cycle. This keeps <b>oxygenated and deoxygenated blood separate</b>, giving a highly efficient oxygen supply, which warm-blooded animals need.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Kidney trouble",
      text: "<p>A patient's kidneys are failing, and the doctor recommends regular haemodialysis.</p>",
      qs: [
        { q: "Explain how a healthy nephron forms urine.", m: 3, type: "Nephron", c: "excr", hint: "Filter, reabsorb.", points: [{ p: "Glomerulus in Bowman's capsule filters blood", m: 1, k: ["glomerulus", "bowman"] }, { p: "Glucose, amino acids, salts, water selectively reabsorbed in tubule", m: 1, k: ["reabsorb", "glucose"] }, { p: "Remaining urine with urea goes to ureter and bladder", m: 1, k: ["urea", "bladder", "ureter"] }], structure: ["Filtration, reabsorption, urine."], model: "<p>Blood enters the <b>glomerulus</b>, a capillary cluster inside <b>Bowman's capsule</b>, where it is filtered. As the filtrate flows through the tubule, useful substances — <b>glucose, amino acids, salts and much water</b> — are <b>selectively reabsorbed</b>.</p><p>The remaining fluid, containing <b>urea</b>, is urine; it flows through the <b>ureter</b> to the <b>urinary bladder</b>.</p>" },
        { q: "How is dialysis different from a working kidney?", m: 1, type: "Dialysis", c: "excr", hint: "Reabsorption.", points: [{ p: "Dialysis filters wastes but does not reabsorb", m: 1, k: ["no reabsorption", "not reabsorb", "does not"] }], structure: ["One line."], model: "<p>The dialysis machine removes wastes by filtration through a dialysing fluid but <b>does not reabsorb</b> useful substances as a nephron does.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "photo", q: "Stomata are opened and closed by:", o: ["Guard cells", "Xylem", "Phloem", "Root hairs"], a: 0, hint: "Pair of cells.", why: "<b>Guard cells</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "lungs", q: "Gas exchange in human lungs occurs in the:", o: ["Alveoli", "Trachea", "Bronchi", "Larynx"], a: 0, hint: "Tiny sacs.", why: "<b>Alveoli</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "excr", q: "The filtering unit of the kidney is the:", o: ["Nephron", "Neuron", "Alveolus", "Villus"], a: 0, hint: "Kidney unit.", why: "<b>Nephron</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "hetero", q: "Which enzyme digests proteins in the stomach?", o: ["Pepsin", "Lipase", "Amylase", "Trypsin"], a: 0, hint: "Acidic.", why: "<b>Pepsin</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "resp", q: "In muscle cells short of oxygen, pyruvate is converted to:", o: ["Lactic acid", "Ethanol and CO₂", "CO₂ and water", "Glucose"], a: 0, hint: "Cramps.", why: "<b>Lactic acid</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "heart", q: "Oxygenated blood from the lungs enters the heart through the:", o: ["Left atrium", "Right atrium", "Right ventricle", "Left ventricle"], a: 0, hint: "Left side.", why: "<b>Left atrium</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "plant", q: "The main force pulling water up a tall tree during the day is:", o: ["Transpiration pull", "Root pressure", "Gravity", "Translocation"], a: 0, hint: "Leaves lose water.", why: "<b>Transpiration</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "excr", q: "Of about 180 L of filtrate formed daily, the volume of urine is about:", o: ["1–2 L", "18 L", "90 L", "180 L"], a: 0, hint: "Most reabsorbed.", why: "<b>1–2 L</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "heart", q: "The left ventricle has thicker walls than the right ventricle.", r: "The left ventricle pumps blood to the whole body.", a: 0, hint: "Greater pressure.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "lungs", q: "Aquatic animals breathe faster than terrestrial animals.", r: "Water contains much less dissolved oxygen than air.", a: 0, hint: "Oxygen supply.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "vessel", q: "Veins carry blood away from the heart.", r: "Veins have valves that prevent backflow.", a: 3, hint: "Towards.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "hetero", q: "Bile contains digestive enzymes.", a: false, hint: "Emulsifies only.", why: "False." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "resp", q: "ATP is the energy currency of the cell.", a: true, hint: "Stores energy.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "plant", q: "Phloem transports food using energy from ATP.", a: true, hint: "Translocation.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "hetero", q: "Match the enzyme with the food it digests.", pairs: [["Salivary amylase", "Starch"], ["Pepsin", "Proteins (stomach)"], ["Lipase", "Fats"], ["Trypsin", "Proteins (small intestine)"]], hint: "Enzymes.", why: "Standard pairs." },
    { id: "q16", t: "match", d: "M", m: 4, c: "vessel", q: "Match the structure with its feature.", pairs: [["Artery", "Thick elastic wall, away from heart"], ["Vein", "Valves, towards heart"], ["Capillary", "One cell thick"], ["Lymph", "Carries digested fat"]], hint: "Vessels.", why: "Standard features." },
    { id: "q17", t: "match", d: "M", m: 4, c: "resp", q: "Match the organism or site with its respiration product.", pairs: [["Yeast", "Ethanol + CO₂"], ["Tired muscle", "Lactic acid"], ["Mitochondria", "CO₂ + H₂O + much energy"], ["Cytoplasm (first step)", "Pyruvate"]], hint: "Pathways.", why: "Standard pathways." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "photo", q: "The green pigment that traps sunlight is ______.", acc: ["chlorophyll"], hint: "Green.", why: "<b>Chlorophyll</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "hetero", q: "Finger-like projections in the small intestine are called ______.", acc: ["villi", "villus"], hint: "Absorption.", why: "<b>Villi</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "vessel", q: "Normal blood pressure is about 120/______ mm of Hg.", acc: ["80"], hint: "Diastolic.", why: "<b>80</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "excr", q: "The cluster of capillaries inside Bowman's capsule is the ______.", acc: ["glomerulus"], hint: "Filter.", why: "<b>Glomerulus</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "plant", q: "Name the tissue that carries food in plants.", acc: ["phloem"], hint: "Not xylem.", why: "<b>Phloem</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "hetero", q: "What is the wave-like movement that pushes food along the oesophagus called?", acc: ["peristalsis"], hint: "Muscle waves.", why: "<b>Peristalsis</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "photo", q: "Describe the three events of photosynthesis and explain how stomata help.", hint: "Light, split, reduce.", why: "", points: [{ p: "Light absorbed by chlorophyll", m: 1, k: ["chlorophyll", "absorb"] }, { p: "Light → chemical energy; water split; CO₂ reduced to carbohydrate", m: 1, k: ["split", "reduc"] }, { p: "Stomata let CO₂ in; guard cells control opening", m: 1, k: ["stomata", "guard"] }], model: "<p>(i) <b>Absorption of light</b> by chlorophyll. (ii) <b>Conversion</b> of light energy to chemical energy and <b>splitting of water</b> into hydrogen and oxygen. (iii) <b>Reduction of CO₂</b> to carbohydrates.</p><p><b>Stomata</b> allow CO₂ in and O₂ out; <b>guard cells</b> open them when they swell with water and close them to reduce water loss.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "resp", q: "Compare aerobic and anaerobic respiration under three headings.", hint: "Oxygen, products, energy.", why: "", points: [{ p: "Aerobic needs O₂; anaerobic does not", m: 1, k: ["oxygen"] }, { p: "Aerobic: CO₂ + H₂O; anaerobic: ethanol + CO₂ or lactic acid", m: 1, k: ["lactic", "ethanol"] }, { p: "Aerobic in mitochondria, much more energy", m: 1, k: ["mitochondria", "more energy"] }], model: "<p><b>Oxygen</b>: aerobic needs oxygen; anaerobic does not. <b>Products</b>: aerobic gives CO₂ and water; anaerobic gives ethanol + CO₂ (yeast) or lactic acid (muscles).</p><p><b>Site and energy</b>: aerobic is completed in <b>mitochondria</b> and releases <b>much more energy</b>; anaerobic occurs in the cytoplasm and releases little.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "heart", q: "Describe the structure of the human heart and the path of blood through it.", hint: "Four chambers.", why: "", points: [{ p: "Four chambers: two atria, two ventricles", m: 1, k: ["four", "atria", "ventricles"] }, { p: "Right side: deoxygenated from body to lungs", m: 1, k: ["deoxygenated", "lungs"] }, { p: "Left side: oxygenated from lungs to body", m: 1, k: ["oxygenated", "body"] }, { p: "Valves prevent backflow; thick left ventricle", m: 1, k: ["valves", "backflow"] }], model: "<p>The heart is a muscular organ with <b>four chambers</b>: two upper <b>atria</b> and two lower <b>ventricles</b>. Deoxygenated blood from the body enters the <b>right atrium</b>, passes to the <b>right ventricle</b> and is pumped to the <b>lungs</b>.</p><p>Oxygenated blood returns to the <b>left atrium</b>, passes to the <b>left ventricle</b>, whose thick wall pumps it to the <b>whole body</b>. <b>Valves</b> ensure blood does not flow backwards.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "excr", q: "Describe the structure and working of a nephron, and state how plants get rid of wastes.", hint: "Glomerulus, tubule.", why: "", points: [{ p: "Glomerulus in Bowman's capsule filters blood", m: 1, k: ["glomerulus", "bowman"] }, { p: "Tubule selectively reabsorbs glucose, salts, water", m: 1, k: ["reabsorb"] }, { p: "Urine with urea collects in collecting duct → ureter", m: 1, k: ["urea", "ureter"] }, { p: "Plants: stomata, falling leaves, resins/gums, vacuoles", m: 1, k: ["resins", "gums", "leaves"] }], model: "<p>Each <b>nephron</b> has a cup-shaped <b>Bowman's capsule</b> enclosing a capillary cluster, the <b>glomerulus</b>, which filters blood. The filtrate passes along a long <b>tubule</b>, where <b>glucose, amino acids, salts and water</b> are selectively reabsorbed. The remaining urine, rich in <b>urea</b>, drains into a collecting duct and then the <b>ureter</b>.</p><p><b>Plants</b> release O₂ and water vapour through stomata, store wastes in leaves that fall off, in old xylem as <b>resins and gums</b>, and in cell vacuoles; some are excreted into the soil.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "hetero", q: "(a) Describe the digestion of carbohydrates, proteins and fats in the human alimentary canal. (b) How is digested food absorbed? (c) What is the role of HCl and mucus in the stomach?", hint: "Mouth to intestine.", why: "", points: [{ p: "(a) Carbohydrates: salivary amylase; finished in small intestine", m: 1, k: ["amylase", "starch"] }, { p: "(a) Proteins: pepsin, trypsin → amino acids", m: 1, k: ["pepsin", "trypsin"] }, { p: "(a) Fats: bile emulsifies, lipase → fatty acids + glycerol", m: 1, k: ["bile", "lipase"] }, { p: "(b) Villi increase surface; absorbed into blood", m: 1, k: ["villi"] }, { p: "(c) HCl: acidic medium for pepsin, kills germs", m: 1, k: ["acidic", "germs"] }, { p: "(c) Mucus protects stomach lining from acid", m: 1, k: ["mucus", "lining"] }], model: "<p>(a) <b>Carbohydrates</b>: salivary amylase in the mouth begins breaking starch into sugar; pancreatic amylase and intestinal juice complete it to <b>glucose</b>. <b>Proteins</b>: <b>pepsin</b> in the stomach and <b>trypsin</b> in the small intestine break them down, finally to <b>amino acids</b>. <b>Fats</b>: <b>bile</b> emulsifies them and <b>lipase</b> converts them into <b>fatty acids and glycerol</b>.</p><p>(b) The inner wall of the small intestine has many finger-like <b>villi</b>, which greatly increase the surface area; digested food passes through them into the <b>blood</b> (and fats into lymph).</p><p>(c) <b>HCl</b> makes the stomach acidic, which <b>pepsin needs to work</b>, and kills germs in food. <b>Mucus</b> <b>protects the stomach lining</b> from being damaged by the acid.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "resp", q: "An athlete trains at a high mountain where air has less oxygen. Her body adapts by:", o: ["Making more red blood cells to carry oxygen", "Breathing less", "Stopping aerobic respiration", "Producing more lactic acid at rest"], a: 0, hint: "Haemoglobin.", why: "<b>More RBCs</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "plant", q: "A gardener notices that a plant's soil dries faster on a hot, windy day. The main reason is:", o: ["Transpiration increases, pulling more water up", "Roots stop working", "Phloem stops", "Photosynthesis stops"], a: 0, hint: "Evaporation.", why: "<b>More transpiration</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "vessel", passage: "A doctor measures a patient's blood pressure with a sphygmomanometer and reads 120/80.", q: "This reading is:", o: ["Normal", "Very high", "Very low", "Not measurable"], a: 0, hint: "Standard.", why: "<b>Normal</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "vessel", passage: "Same patient.", q: "The blood vessels with the highest pressure are the:", o: ["Arteries", "Veins", "Capillaries", "Lymph vessels"], a: 0, hint: "From heart.", why: "<b>Arteries</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "vessel", passage: "A small cut on the patient's finger stops bleeding quickly.", q: "The blood component responsible is:", o: ["Platelets", "Red blood cells", "Plasma only", "Lymph"], a: 0, hint: "Clotting.", why: "<b>Platelets</b>." }
  ],
  find: {
    mcq: [
      { s: "Green parts turn blue-black with iodine.", o: ["Photosynthesis needs chlorophyll", "Respiration", "Excretion", "Transpiration"], a: 0, c: "photo", d: "E", why: "<b>Photosynthesis</b>." },
      { s: "Pores close in the afternoon heat.", o: ["Guard cells regulating stomata", "Xylem", "Nephron", "Villi"], a: 0, c: "photo", d: "M", why: "<b>Stomata</b>." },
      { s: "Fungi absorbing food from dead matter.", o: ["Saprophytic nutrition", "Autotrophic", "Parasitic", "Holozoic"], a: 0, c: "hetero", d: "E", why: "<b>Saprophytic</b>." },
      { s: "Bile breaks fat into tiny drops.", o: ["Emulsification in digestion", "Filtration", "Transpiration", "Respiration"], a: 0, c: "hetero", d: "M", why: "<b>Emulsification</b>." },
      { s: "Glucose → pyruvate in cytoplasm.", o: ["First step of respiration", "Photosynthesis", "Digestion", "Excretion"], a: 0, c: "resp", d: "C", why: "<b>Glycolysis</b>." },
      { s: "Leg cramps after a sprint.", o: ["Anaerobic respiration (lactic acid)", "Aerobic respiration", "Photosynthesis", "Excretion"], a: 0, c: "resp", d: "C", why: "<b>Lactic acid</b>." },
      { s: "Rings of cartilage keep the tube open.", o: ["Trachea", "Oesophagus", "Ureter", "Artery"], a: 0, c: "lungs", d: "M", why: "<b>Trachea</b>." },
      { s: "Balloon-like sacs with many capillaries.", o: ["Alveoli", "Villi", "Nephrons", "Stomata"], a: 0, c: "lungs", d: "E", why: "<b>Alveoli</b>." },
      { s: "Blood passes the heart twice per cycle.", o: ["Double circulation", "Translocation", "Transpiration", "Peristalsis"], a: 0, c: "heart", d: "M", why: "<b>Double circulation</b>." },
      { s: "Four chambers with valves.", o: ["Human heart", "Kidney", "Lung", "Stomach"], a: 0, c: "heart", d: "E", why: "<b>Heart</b>." },
      { s: "Tissue fluid carrying digested fat.", o: ["Lymph", "Plasma", "Bile", "Urine"], a: 0, c: "vessel", d: "M", why: "<b>Lymph</b>." },
      { s: "One-cell-thick vessels.", o: ["Capillaries", "Arteries", "Veins", "Trachea"], a: 0, c: "vessel", d: "E", why: "<b>Capillaries</b>." },
      { s: "Water rises as leaves lose vapour.", o: ["Transpiration pull in xylem", "Translocation", "Respiration", "Excretion"], a: 0, c: "plant", d: "M", why: "<b>Transpiration</b>." },
      { s: "Sugar moved from leaf to fruit using ATP.", o: ["Translocation in phloem", "Transpiration", "Filtration", "Photosynthesis"], a: 0, c: "plant", d: "C", why: "<b>Translocation</b>." },
      { s: "Glucose taken back into blood in the tubule.", o: ["Selective reabsorption (nephron)", "Digestion", "Respiration", "Translocation"], a: 0, c: "excr", d: "M", why: "<b>Reabsorption</b>." },
      { s: "Machine filters blood for failed kidneys.", o: ["Dialysis", "Transfusion", "Transpiration", "Photosynthesis"], a: 0, c: "excr", d: "E", why: "<b>Dialysis</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Guard cells.", "Autotrophic nutrition and photosynthesis", "photo"], ["Villi.", "Heterotrophic nutrition and human digestion", "hetero"], ["Lactic acid.", "Aerobic and anaerobic respiration", "resp"], ["Four chambers.", "Human heart and double circulation", "heart"], ["Xylem and phloem.", "Transport in plants", "plant"], ["Nephron.", "Excretion in humans and plants", "excr"]] }
    ],
    wrong: [
      { stmts: ["Pepsin digests proteins.", "Lipase digests fats.", "Bile digests proteins.", "Amylase digests starch."], a: 2, c: "hetero", why: "Bile <b>emulsifies fats</b>; it has no enzymes." },
      { stmts: ["Arteries carry blood away from the heart.", "Veins have valves.", "Capillaries have thick walls.", "Platelets help clotting."], a: 2, c: "vessel", why: "Capillaries are <b>one cell thick</b>." },
      { stmts: ["Xylem carries water.", "Phloem carries food.", "Transpiration pushes food down.", "Translocation uses ATP."], a: 2, c: "plant", why: "Transpiration pulls <b>water up</b>." }
    ],
    para: [
      { target: "Aerobic and anaerobic respiration", c: "resp", sents: ["A baker mixed yeast into dough.", "In the warm, airless bowl the yeast broke down sugar into alcohol and carbon dioxide.", "The shop opened early.", "Customers liked the bread."], a: 1, why: "<b>Anaerobic respiration</b>." },
      { target: "Transport in plants", c: "plant", sents: ["A tall coconut tree stood in the sun.", "Water evaporating from its leaves pulled more water up through its xylem from the roots.", "Children played below.", "A bird sat on top."], a: 1, why: "<b>Transpiration pull</b>." },
      { target: "Excretion in humans and plants", c: "excr", sents: ["A patient visited a hospital every week.", "A machine filtered urea from his blood because his kidneys could not.", "The ward was clean.", "Nurses were kind."], a: 1, why: "<b>Dialysis</b>." }
    ],
    explain: [
      { s: "Desert plants open stomata at night.", o: ["To reduce water loss in daytime heat", "To photosynthesise at night", "To breathe less", "To store water in xylem"], a: 0, c: "photo", why: "<b>Save water</b>." },
      { s: "The small intestine is very long in herbivores.", o: ["Cellulose takes longer to digest", "They eat less", "They have no stomach", "They have no villi"], a: 0, c: "hetero", why: "<b>Cellulose</b>." },
      { s: "Birds and mammals need double circulation.", o: ["They need lots of energy to keep body warm", "They live in water", "They have no lungs", "They have 2-chambered hearts"], a: 0, c: "heart", why: "<b>High energy need</b>." },
      { s: "Only 1–2 L of urine forms from 180 L filtrate.", o: ["Most water and useful substances are reabsorbed", "Kidneys store water", "Bladder absorbs it", "Sweat removes it"], a: 0, c: "excr", why: "<b>Reabsorption</b>." }
    ]
  }
});
