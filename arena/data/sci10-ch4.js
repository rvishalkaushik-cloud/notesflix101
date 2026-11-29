/* Revision Arena · Class X Science · Chapter 4 · Carbon and its Compounds (rationalised syllabus). Original cases; every equation balanced. Textbook-safe examples only. */
NFArena.register({
  id: "sci10-ch4", cls: "X", subject: "Science", unit: "Chemistry · Chapter", num: "4",
  title: "Carbon and its Compounds",
  tagline: "Covalent bonding and electron-dot structures, why carbon is so versatile, allotropes, hydrocarbons, isomers, homologous series and functional groups, reactions of carbon compounds, ethanol and ethanoic acid, and soaps and detergents.",
  notesLink: "../#sci10-ch4",
  concepts: {
    cov: { n: "Covalent bonding and electron-dot structures", s: "bond" },
    vers: { n: "Versatility of carbon and allotropes", s: "bond" },
    hc: { n: "Saturated and unsaturated hydrocarbons, isomers", s: "series" },
    homo: { n: "Homologous series and functional groups", s: "series" },
    react: { n: "Chemical properties of carbon compounds", s: "react" },
    eth: { n: "Ethanol and ethanoic acid", s: "react" },
    soap: { n: "Soaps and detergents", s: "soap" }
  },
  overview: {
    text: "Carbon (2, 4) can neither easily gain nor lose four electrons, so it forms <b>covalent bonds</b> by <b>sharing electrons</b>. Its <b>tetravalency</b> and <b>catenation</b> (bonding with other carbon atoms in chains, branches and rings) give millions of compounds. Carbon exists as <b>diamond, graphite and fullerene</b>. Compounds of carbon and hydrogen are <b>hydrocarbons</b> — saturated (single bonds) or unsaturated (double/triple). Families with the same <b>functional group</b> form <b>homologous series</b> differing by CH₂. Carbon compounds undergo combustion, oxidation, addition and substitution. <b>Ethanol</b> and <b>ethanoic acid</b> are important examples, and <b>soaps</b> and <b>detergents</b> clean by forming micelles.",
    points: [
      "Single, double, triple bonds: H₂ (H–H), O₂ (O=O), N₂ (N≡N).",
      "Alkanes CₙH₂ₙ₊₂, alkenes CₙH₂ₙ, alkynes CₙH₂ₙ₋₂.",
      "Successive members of a homologous series differ by CH₂ (14 u).",
      "Esterification: ethanoic acid + ethanol → ester (sweet smell) + water."
    ],
    map: {
      center: "Carbon",
      branches: [
        { t: "Bonding", c: ["Sharing electrons", "Electron-dot", "Diamond, graphite, C₆₀"] },
        { t: "Families", c: ["Alkanes, alkenes, alkynes", "Isomers", "Functional groups"] },
        { t: "Reactions", c: ["Combustion", "Oxidation", "Addition", "Substitution"] },
        { t: "Everyday", c: ["Ethanol", "Ethanoic acid", "Esters", "Soaps, micelles"] }
      ]
    }
  },
  sections: [
    {
      id: "bond", title: "Bonding and versatility", sub: "Why carbon is special", icon: "⚛️", color: "#2F6BFF",
      quick: [
        "Carbon (atomic number 6, 2, 4) cannot easily form C⁴⁻ (the nucleus cannot hold 10 electrons) or C⁴⁺ (too much energy to remove 4 electrons). So it <b>shares electrons</b>, forming <b>covalent bonds</b>.",
        "Electron-dot structures: H₂ has a <b>single</b> bond (H–H); O₂ a <b>double</b> bond (O=O); N₂ a <b>triple</b> bond (N≡N). CH₄: four C–H single bonds. CO₂: O=C=O (two double bonds). NH₃: three N–H bonds and one lone pair. H₂O: two O–H bonds and two lone pairs.",
        "Covalent compounds generally have <b>low melting and boiling points</b> and are <b>poor conductors</b> of electricity, because there are no ions.",
        "<b>Versatility</b>: <b>catenation</b> — carbon bonds with other carbon atoms to form long chains, branched chains and rings; <b>tetravalency</b> — it bonds with four other atoms (C, H, O, N, S, Cl…). Its <b>small size</b> makes these bonds strong and stable.",
        "<b>Allotropes</b> (different forms of the same element): <b>diamond</b> — each C bonded to four others in a rigid 3-D network, the hardest natural substance, non-conductor; <b>graphite</b> — each C bonded to three others in hexagonal layers, slippery and a good conductor.",
        "<b>Fullerene</b>: C₆₀ (Buckminsterfullerene) has carbon atoms arranged like a football."
      ],
      cards: [
        { t: "Worked: bond count", tag: "numerical", b: "<p>Ethane C₂H₆: 6 C–H + 1 C–C = <b>7</b> covalent bonds. Propane C₃H₈: 8 + 2 = <b>10</b>.</p>" }
      ],
      exam: ["Draw electron-dot structures of CH₄, CO₂ and N₂.", "Why does graphite conduct electricity but diamond does not?"]
    },
    {
      id: "series", title: "Hydrocarbons and families", sub: "Chains, rings and functional groups", icon: "🔗", color: "#12B5A6",
      quick: [
        "<b>Saturated hydrocarbons (alkanes)</b> have only single C–C bonds: methane CH₄, ethane C₂H₆, propane C₃H₈ (CₙH₂ₙ₊₂). <b>Unsaturated</b> ones have double bonds (<b>alkenes</b>, CₙH₂ₙ: ethene C₂H₄) or triple bonds (<b>alkynes</b>, CₙH₂ₙ₋₂: ethyne C₂H₂).",
        "Carbon atoms can form <b>straight chains, branched chains and rings</b>: cyclohexane C₆H₁₂ is a saturated ring; benzene C₆H₆ has alternating double bonds.",
        "<b>Structural isomers</b> have the same molecular formula but different structures: butane (straight) and 2-methylpropane (branched) are both <b>C₄H₁₀</b>.",
        "<b>Functional groups</b> give characteristic properties: halo (–Cl, –Br), alcohol (–OH), aldehyde (–CHO), ketone (>C=O), carboxylic acid (–COOH).",
        "Naming (3 carbons): chloropropane, propanol, propanal, propanone, propanoic acid; propene for a C=C double bond.",
        "A <b>homologous series</b> has the same functional group; successive members differ by <b>–CH₂–</b> (14 u). Physical properties (boiling point) change gradually; chemical properties stay similar."
      ],
      cards: [
        { t: "Worked: formulae", tag: "numerical", b: "<p>Alkane with 5 C: <b>C₅H₁₂</b>; alkene with 4 C: <b>C₄H₈</b>; alkyne with 3 C: <b>C₃H₄</b>.</p>" }
      ],
      exam: ["Draw the two isomers of butane.", "Name the functional group and the compound for given structures."]
    },
    {
      id: "react", title: "Reactions, ethanol and ethanoic acid", sub: "What carbon compounds do", icon: "🔥", color: "#FF8A1F",
      quick: [
        "<b>Combustion</b>: CH₄ + 2O₂ → CO₂ + 2H₂O + heat + light. Saturated hydrocarbons usually burn with a <b>clean blue flame</b>; unsaturated ones give a <b>yellow, sooty</b> flame. A sooty flame on a gas stove means its air holes are blocked.",
        "<b>Oxidation</b>: alkaline potassium permanganate or acidified potassium dichromate (oxidising agents) convert <b>ethanol to ethanoic acid</b>.",
        "<b>Addition</b>: unsaturated compounds add hydrogen in the presence of a <b>nickel</b> (or palladium) catalyst — <b>hydrogenation</b> of vegetable oils gives vegetable ghee. Oils with unsaturated fatty acids are healthier than saturated animal fats.",
        "<b>Substitution</b>: in sunlight, chlorine replaces hydrogen in alkanes: CH₄ + Cl₂ → CH₃Cl + HCl.",
        "<b>Ethanol</b> (C₂H₅OH) is a liquid, a good solvent (tinctures, cough syrups). With sodium: 2Na + 2C₂H₅OH → 2C₂H₅ONa + H₂. Heating with excess concentrated H₂SO₄ removes water and gives ethene. Drinking alcohol harms health; methanol is poisonous, so industrial alcohol is <b>denatured</b>.",
        "<b>Ethanoic acid</b> (CH₃COOH): 5–8% solution is <b>vinegar</b>; pure acid freezes in winter (glacial acetic acid). It is a <b>weak acid</b>. <b>Esterification</b>: CH₃COOH + C₂H₅OH → (acid) CH₃COOC₂H₅ + H₂O — esters smell sweet (perfumes, flavours). <b>Saponification</b>: ester + NaOH → alcohol + sodium salt of the acid. With carbonates: 2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂."
      ],
      cards: [
        { t: "Flame hook", tag: "hook", b: "<p><b>“Blue = saturated and clean; yellow = unsaturated and sooty.”</b></p>" }
      ],
      exam: ["Write equations for combustion, addition and substitution.", "Describe esterification and saponification."]
    },
    {
      id: "soap", title: "Soaps and detergents", sub: "How cleaning works", icon: "🧼", color: "#7B4DFF",
      quick: [
        "<b>Soaps</b> are sodium or potassium salts of <b>long-chain carboxylic acids</b>.",
        "A soap molecule has two ends: an <b>ionic (hydrophilic)</b> end that dissolves in water and a long <b>hydrocarbon (hydrophobic)</b> tail that dissolves in oil.",
        "In water, soap molecules form clusters called <b>micelles</b>: the tails point inward, trapping oily dirt in the centre, and the ionic ends face the water.",
        "Rinsing washes the micelles away, removing the dirt. Micelles do not join together because their ionic surfaces repel each other.",
        "<b>Hard water</b> contains calcium and magnesium salts; these react with soap to form an insoluble <b>scum</b>, so more soap is needed.",
        "<b>Detergents</b> are ammonium or sulphonate salts of long-chain carboxylic acids; they do not form scum and work well even in hard water."
      ],
      cards: [
        { t: "Micelle hook", tag: "hook", b: "<p><b>“Tails grab oil, heads hold water.”</b></p>" }
      ],
      exam: ["Explain the cleansing action of soap with a micelle diagram.", "Why do detergents work in hard water?"]
    }
  ],
  flashcards: [
    { k: "Bond", c: "cov", q: "Type of bond in N₂?", a: "Triple covalent bond." },
    { k: "Bond", c: "cov", q: "Lone pairs on oxygen in H₂O?", a: "Two." },
    { k: "Property", c: "cov", q: "Why are covalent compounds poor conductors?", a: "They have no ions." },
    { k: "Versatility", c: "vers", q: "Property of carbon to bond with other carbon atoms?", a: "Catenation." },
    { k: "Allotrope", c: "vers", q: "Which carbon allotrope conducts electricity?", a: "Graphite." },
    { k: "Allotrope", c: "vers", q: "Formula of Buckminsterfullerene?", a: "C₆₀." },
    { k: "Formula", c: "hc", q: "General formula of alkanes?", a: "CₙH₂ₙ₊₂." },
    { k: "Formula", c: "hc", q: "Formula of ethyne?", a: "C₂H₂." },
    { k: "Isomer", c: "hc", q: "Molecular formula of butane and its isomer?", a: "C₄H₁₀." },
    { k: "Series", c: "homo", q: "Difference between successive homologues?", a: "CH₂ (14 u)." },
    { k: "Group", c: "homo", q: "Functional group of aldehydes?", a: "–CHO." },
    { k: "Name", c: "homo", q: "Name CH₃CH₂COOH.", a: "Propanoic acid." },
    { k: "Reaction", c: "react", q: "Catalyst in hydrogenation of oils?", a: "Nickel (or palladium)." },
    { k: "Reaction", c: "react", q: "Condition for substitution of methane by chlorine?", a: "Sunlight." },
    { k: "Ethanol", c: "eth", q: "Product of oxidising ethanol?", a: "Ethanoic acid." },
    { k: "Acid", c: "eth", q: "Common name of dilute ethanoic acid?", a: "Vinegar." },
    { k: "Reaction", c: "eth", q: "What is formed in esterification?", a: "An ester and water." },
    { k: "Soap", c: "soap", q: "What do soap molecules form in water?", a: "Micelles." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Drawing molecules",
      text: "<p>A student must show bonding in methane and nitrogen using electron-dot structures.</p>",
      qs: [
        { q: "Describe the bonding in CH₄.", m: 2, type: "Covalent", c: "cov", hint: "Four pairs.", points: [{ p: "Carbon shares its 4 valence electrons", m: 1, k: ["shares", "4"] }, { p: "Four C–H single covalent bonds", m: 1, k: ["four", "single"] }], structure: ["Sharing, bonds."], model: "<p>Carbon has 4 valence electrons; it <b>shares</b> one with each of four hydrogen atoms, forming <b>four C–H single covalent bonds</b>, so every atom has a stable arrangement.</p>" },
        { q: "What type of bond is in N₂?", m: 1, type: "Multiple bond", c: "cov", hint: "Three pairs.", points: [{ p: "Triple bond (three shared pairs)", m: 1, k: ["triple"] }], structure: ["One line."], model: "<p>A <b>triple</b> covalent bond — each nitrogen shares three electrons, giving N≡N.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Pencil and ring",
      text: "<p>A student notes that both a pencil 'lead' and a diamond ring are made of carbon, yet one is soft and conducts electricity while the other is hard and does not.</p>",
      qs: [
        { q: "What are such different forms of one element called?", m: 1, type: "Allotropes", c: "vers", hint: "Allo-.", points: [{ p: "Allotropes", m: 1, k: ["allotrope"] }], structure: ["One word."], model: "<p><b>Allotropes</b> of carbon.</p>" },
        { q: "Explain their different properties from structure.", m: 2, type: "Structure", c: "vers", hint: "3 vs 4 bonds.", points: [{ p: "Diamond: each C bonded to 4 in rigid 3-D network ⇒ hard, non-conductor", m: 1, k: ["four", "rigid", "3-d"] }, { p: "Graphite: each C bonded to 3 in layers; free electrons ⇒ soft, conducts", m: 1, k: ["three", "layers", "conduct"] }], structure: ["Diamond, graphite."], model: "<p>In <b>diamond</b>, each carbon is bonded to <b>four</b> others in a rigid 3-D network, making it very hard and a non-conductor. In <b>graphite</b>, each carbon is bonded to <b>three</b> others in hexagonal <b>layers</b> that slide over each other (soft), and the remaining electrons let it <b>conduct</b> electricity.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Vegetable ghee",
      text: "<p>A food factory passes hydrogen through vegetable oil in the presence of a metal catalyst to make solid vegetable ghee.</p>",
      qs: [
        { q: "Name the reaction and the catalyst.", m: 2, type: "Addition", c: "react", hint: "Hydrogen adds.", points: [{ p: "Addition reaction (hydrogenation)", m: 1, k: ["addition", "hydrogenation"] }, { p: "Nickel catalyst", m: 1, k: ["nickel", "palladium"] }], structure: ["Reaction, catalyst."], model: "<p>An <b>addition reaction</b> called <b>hydrogenation</b>, with a <b>nickel</b> (or palladium) catalyst.</p>" },
        { q: "Why are vegetable oils generally considered healthier than animal fats?", m: 2, type: "Health", c: "react", hint: "Unsaturated.", points: [{ p: "Oils contain unsaturated fatty acids", m: 1, k: ["unsaturated"] }, { p: "Animal fats are saturated, linked to heart problems", m: 1, k: ["saturated", "heart"] }], structure: ["Oils, fats."], model: "<p>Vegetable oils mostly contain <b>unsaturated</b> fatty acids, which are healthier. Animal fats contain <b>saturated</b> fatty acids, which are considered harmful for the heart if eaten in excess.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "A fruity smell",
      text: "<p>In a teacher's demonstration, ethanoic acid and ethanol are warmed with a few drops of concentrated sulphuric acid, and a sweet smell appears.</p>",
      qs: [
        { q: "Name the reaction and write its equation.", m: 2, type: "Esterification", c: "eth", hint: "Ester.", points: [{ p: "Esterification", m: 1, k: ["esterification"] }, { p: "CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O", m: 1, k: ["ch₃cooc₂h₅", "ch3cooc2h5"] }], structure: ["Name, equation."], model: "<p><b>Esterification</b>: <b>CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O</b> (acid catalyst). The sweet-smelling product is ethyl ethanoate, an ester.</p>" },
        { q: "What happens when the ester is heated with sodium hydroxide, and what is this used for?", m: 2, type: "Saponification", c: "eth", hint: "Soap-making.", points: [{ p: "Converts back to alcohol + sodium ethanoate", m: 1, k: ["ch₃coona", "ch3coona", "sodium ethanoate"] }, { p: "Saponification — used to make soap", m: 1, k: ["saponification", "soap"] }], structure: ["Products, use."], model: "<p>The ester is converted back to <b>ethanol</b> and <b>sodium ethanoate</b>: CH₃COOC₂H₅ + NaOH → C₂H₅OH + CH₃COONa. This reaction is <b>saponification</b>, used in <b>making soap</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Laundry in a hard-water town",
      text: "<p>Residents of a town with hard water find that soap forms a white curdy layer and hardly lathers, but a detergent cleans clothes well.</p>",
      qs: [
        { q: "Explain how soap removes oily dirt.", m: 3, type: "Micelles", c: "soap", hint: "Two ends.", points: [{ p: "Soap molecule: ionic hydrophilic head, hydrocarbon hydrophobic tail", m: 1, k: ["hydrophilic", "hydrophobic", "head", "tail"] }, { p: "Tails dissolve in oil; micelles form with oil at centre", m: 1, k: ["micelle"] }, { p: "Ionic ends face water; rinsing washes micelles away", m: 1, k: ["rinse", "water"] }], structure: ["Molecule, micelle, removal."], model: "<p>A soap molecule has an <b>ionic, water-loving head</b> and a long <b>hydrocarbon, oil-loving tail</b>. In water the tails dissolve in the oily dirt while the heads stay in water, forming <b>micelles</b> with the oil trapped at the centre.</p><p>The ionic surfaces keep micelles suspended in water, so <b>rinsing</b> carries the dirt away.</p>" },
        { q: "Why does soap fail in hard water but a detergent works?", m: 1, type: "Hard water", c: "soap", hint: "Ca²⁺, Mg²⁺.", points: [{ p: "Ca/Mg salts form insoluble scum with soap; detergents don't", m: 1, k: ["scum", "calcium", "magnesium"] }], structure: ["One line."], model: "<p>Calcium and magnesium salts in hard water react with soap to form an insoluble <b>scum</b>, wasting soap. <b>Detergents</b> do not form scum with these ions, so they still clean.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "cov", q: "The bond between two oxygen atoms in O₂ is a:", o: ["Double covalent bond", "Single covalent bond", "Triple covalent bond", "Ionic bond"], a: 0, hint: "O=O.", why: "<b>Double</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "hc", q: "Which is an unsaturated hydrocarbon?", o: ["C₂H₄", "CH₄", "C₂H₆", "C₃H₈"], a: 0, hint: "Double bond.", why: "<b>Ethene</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "eth", q: "Vinegar is a dilute solution of:", o: ["Ethanoic acid", "Ethanol", "Methanol", "Hydrochloric acid"], a: 0, hint: "5–8%.", why: "<b>Ethanoic acid</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "homo", q: "The functional group in propanone is:", o: ["Ketone (>C=O)", "Aldehyde (–CHO)", "Alcohol (–OH)", "Carboxylic acid (–COOH)"], a: 0, hint: "-one.", why: "<b>Ketone</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "react", q: "CH₄ + Cl₂ → CH₃Cl + HCl in sunlight is a:", o: ["Substitution reaction", "Addition reaction", "Combustion", "Esterification"], a: 0, hint: "H replaced.", why: "<b>Substitution</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "vers", q: "The property of carbon to form long chains is:", o: ["Catenation", "Tetravalency", "Allotropy", "Isomerism"], a: 0, hint: "Chain.", why: "<b>Catenation</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "cov", q: "The number of covalent bonds in propane (C₃H₈) is:", o: ["10", "8", "11", "3"], a: 0, hint: "8 C–H + 2 C–C.", why: "<b>10</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "homo", q: "The next homologue of C₂H₅OH is:", o: ["C₃H₇OH", "CH₃OH", "C₃H₈", "C₂H₄O"], a: 0, hint: "Add CH₂.", why: "<b>C₃H₇OH</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "vers", q: "Graphite is a good conductor of electricity.", r: "Each carbon in graphite is bonded to only three others, leaving electrons free to move.", a: 0, hint: "Layers.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "soap", q: "Soap does not lather well in hard water.", r: "Calcium and magnesium ions form an insoluble scum with soap.", a: 0, hint: "Scum.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "cov", q: "Covalent compounds have high melting points.", r: "Covalent compounds are formed by sharing of electrons.", a: 3, hint: "Weak intermolecular forces.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "hc", q: "Butane and 2-methylpropane are isomers.", a: true, hint: "C₄H₁₀.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "react", q: "Unsaturated hydrocarbons burn with a clean blue flame.", a: false, hint: "Sooty.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "homo", q: "Successive members of a homologous series differ by 14 u.", a: true, hint: "CH₂.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "homo", q: "Match the functional group with its formula.", pairs: [["Alcohol", "–OH"], ["Aldehyde", "–CHO"], ["Carboxylic acid", "–COOH"], ["Halo (chloro)", "–Cl"]], hint: "Groups.", why: "Standard groups." },
    { id: "q16", t: "match", d: "M", m: 4, c: "hc", q: "Match the compound with its formula.", pairs: [["Ethane", "C₂H₆"], ["Ethene", "C₂H₄"], ["Ethyne", "C₂H₂"], ["Cyclohexane", "C₆H₁₂"]], hint: "Bonds.", why: "Standard formulae." },
    { id: "q17", t: "match", d: "M", m: 4, c: "react", q: "Match the reaction with its example.", pairs: [["Combustion", "CH₄ + 2O₂ → CO₂ + 2H₂O"], ["Substitution", "CH₄ + Cl₂ → CH₃Cl + HCl"], ["Addition", "Oil + H₂ (Ni) → ghee"], ["Oxidation", "Ethanol → ethanoic acid (KMnO₄)"]], hint: "Types.", why: "Standard examples." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "vers", q: "Carbon has a valency of ______.", acc: ["4", "four"], hint: "Tetra.", why: "<b>4</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "hc", q: "The formula of an alkene with 4 carbon atoms is ______.", acc: ["c4h8", "c₄h₈"], hint: "CₙH₂ₙ.", why: "<b>C₄H₈</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "react", q: "Hydrogenation of oils is carried out using a ______ catalyst.", acc: ["nickel", "ni", "palladium"], hint: "Metal.", why: "<b>Nickel</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "cov", q: "The number of covalent bonds in butane (C₄H₁₀) is ______.", acc: ["13", "thirteen"], hint: "10 + 3.", why: "<b>13</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "soap", q: "What are the clusters formed by soap molecules in water called?", acc: ["micelles", "micelle"], hint: "Spheres.", why: "<b>Micelles</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "eth", q: "What is the reaction of an ester with NaOH called?", acc: ["saponification"], hint: "Soap.", why: "<b>Saponification</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "vers", q: "Give two reasons for the large number of carbon compounds, and name three allotropes of carbon.", hint: "Catenation, tetravalency.", why: "", points: [{ p: "Catenation: chains, branches, rings", m: 1, k: ["catenation"] }, { p: "Tetravalency; small size gives strong bonds", m: 1, k: ["tetravalen", "small"] }, { p: "Diamond, graphite, fullerene", m: 1, k: ["diamond", "graphite", "fullerene"] }], model: "<p>(i) <b>Catenation</b>: carbon bonds with other carbon atoms to form long chains, branched chains and rings. (ii) <b>Tetravalency</b>: it can bond with four other atoms of carbon or other elements; its <b>small size</b> makes these bonds strong and stable.</p><p>Allotropes: <b>diamond</b>, <b>graphite</b> and <b>fullerene</b> (C₆₀).</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "eth", q: "How would you distinguish ethanol from ethanoic acid using a chemical test? Write the equation.", hint: "Carbonate.", why: "", points: [{ p: "Add sodium hydrogencarbonate/carbonate", m: 1, k: ["hydrogencarbonate", "nahco₃", "carbonate"] }, { p: "Ethanoic acid gives brisk effervescence (CO₂); ethanol does not", m: 1, k: ["effervescence", "co₂"] }, { p: "CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂", m: 1, k: ["ch₃coona", "ch3coona"] }], model: "<p>Add a little <b>sodium hydrogencarbonate</b> to each. <b>Ethanoic acid</b> gives brisk <b>effervescence</b> of CO₂, which turns lime water milky; <b>ethanol</b> shows no reaction.</p><p><b>CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂</b>.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "react", q: "Explain combustion, oxidation, addition and substitution reactions of carbon compounds with one example each.", hint: "Four reactions.", why: "", points: [{ p: "Combustion: CH₄ + 2O₂ → CO₂ + 2H₂O + heat", m: 1, k: ["combustion", "co₂"] }, { p: "Oxidation: ethanol → ethanoic acid (alk. KMnO₄)", m: 1, k: ["oxidation", "kmno₄", "kmno4"] }, { p: "Addition: hydrogenation with Ni", m: 1, k: ["addition", "nickel"] }, { p: "Substitution: CH₄ + Cl₂ → CH₃Cl + HCl (sunlight)", m: 1, k: ["substitution", "ch₃cl", "ch3cl"] }], model: "<p><b>Combustion</b>: burning in oxygen: CH₄ + 2O₂ → CO₂ + 2H₂O + heat + light. <b>Oxidation</b>: alkaline KMnO₄ or acidified K₂Cr₂O₇ converts <b>ethanol to ethanoic acid</b>.</p><p><b>Addition</b>: unsaturated compounds add hydrogen with a <b>nickel</b> catalyst (oils → vegetable ghee). <b>Substitution</b>: in sunlight, Cl replaces H: <b>CH₄ + Cl₂ → CH₃Cl + HCl</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "homo", q: "What is a homologous series? Write the first three members of the alkene series and state two characteristics of such a series.", hint: "CₙH₂ₙ.", why: "", points: [{ p: "Same functional group, differ by CH₂", m: 1, k: ["ch₂", "functional group"] }, { p: "Ethene C₂H₄, propene C₃H₆", m: 1, k: ["c₂h₄", "c₃h₆"] }, { p: "Butene C₄H₈", m: 1, k: ["c₄h₈"] }, { p: "Similar chemical properties; gradual change in physical properties", m: 1, k: ["similar", "gradual"] }], model: "<p>A <b>homologous series</b> is a family of compounds with the <b>same functional group</b> in which successive members differ by <b>–CH₂–</b> (14 u). Alkenes: <b>ethene C₂H₄, propene C₃H₆, butene C₄H₈</b>.</p><p>Characteristics: members show <b>similar chemical properties</b>, and <b>physical properties</b> such as boiling point change <b>gradually</b> with increasing molecular mass.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "soap", q: "(a) What are soaps? Explain the structure of a soap molecule and the formation of micelles. (b) Why are detergents preferred in hard water? (c) Name the reaction used to make soap.", hint: "Head, tail.", why: "", points: [{ p: "(a) Na/K salts of long-chain carboxylic acids", m: 1, k: ["long-chain", "carboxylic"] }, { p: "(a) Ionic hydrophilic end, hydrocarbon hydrophobic tail", m: 1, k: ["hydrophilic", "hydrophobic"] }, { p: "(a) Tails trap oil inside micelle; heads face water", m: 1, k: ["micelle", "oil"] }, { p: "(a) Rinsing removes micelles with dirt", m: 1, k: ["rins"] }, { p: "(b) Hard water ions form scum with soap; detergents do not", m: 1, k: ["scum", "detergent"] }, { p: "(c) Saponification", m: 1, k: ["saponification"] }], model: "<p>(a) <b>Soaps</b> are sodium or potassium salts of <b>long-chain carboxylic acids</b>. Each molecule has an <b>ionic, hydrophilic</b> end (dissolves in water) and a long <b>hydrocarbon, hydrophobic</b> tail (dissolves in oil). In water, the molecules arrange themselves into <b>micelles</b> — the tails point inward and trap oily dirt at the centre, while the ionic ends face the water. The micelles stay suspended and are <b>washed away on rinsing</b>, carrying the dirt.</p><p>(b) Hard water has <b>calcium and magnesium</b> salts that react with soap to form an insoluble <b>scum</b>, wasting soap. <b>Detergents</b> (ammonium or sulphonate salts) do not form scum, so they work well in hard water.</p><p>(c) Soap is made by <b>saponification</b> — heating fats or oils (esters) with sodium hydroxide.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "react", q: "A cook notices a yellow, sooty flame on her gas stove and black marks on vessels. The likely reason is:", o: ["The air holes are blocked, so burning is incomplete", "The gas is too pure", "The stove is new", "The vessels are wet"], a: 0, hint: "Incomplete combustion.", why: "<b>Blocked air holes</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "eth", q: "A perfume maker wants a sweet-smelling compound from ethanol. She should react it with:", o: ["Ethanoic acid in the presence of an acid catalyst", "Sodium metal", "Chlorine in sunlight", "Hydrogen with nickel"], a: 0, hint: "Ester.", why: "<b>Esterification</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "hc", passage: "A model kit shows a chain of three carbon atoms joined by single bonds, with hydrogens filling all other bonds.", q: "The compound is:", o: ["Propane", "Propene", "Ethane", "Butane"], a: 0, hint: "C₃, single.", why: "<b>Propane</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "hc", passage: "Same model.", q: "Its molecular formula is:", o: ["C₃H₈", "C₃H₆", "C₃H₄", "C₂H₆"], a: 0, hint: "CₙH₂ₙ₊₂.", why: "<b>C₃H₈</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "homo", passage: "An –OH group replaces a hydrogen at the end carbon.", q: "The new compound is named:", o: ["Propanol", "Propanal", "Propanone", "Propanoic acid"], a: 0, hint: "-ol.", why: "<b>Propanol</b>." }
  ],
  find: {
    mcq: [
      { s: "Atoms share electron pairs.", o: ["Covalent bond", "Ionic bond", "Metallic bond", "Hydrogen ion"], a: 0, c: "cov", d: "E", why: "<b>Covalent</b>." },
      { s: "N≡N.", o: ["Triple covalent bond", "Double bond", "Single bond", "Ionic bond"], a: 0, c: "cov", d: "M", why: "<b>Triple</b>." },
      { s: "Carbon atoms join into rings and chains.", o: ["Catenation", "Allotropy", "Saponification", "Substitution"], a: 0, c: "vers", d: "E", why: "<b>Catenation</b>." },
      { s: "Football-shaped carbon molecule.", o: ["Fullerene (C₆₀)", "Diamond", "Graphite", "Benzene"], a: 0, c: "vers", d: "M", why: "<b>Fullerene</b>." },
      { s: "Same formula C₄H₁₀, different shape.", o: ["Structural isomers", "Allotropes", "Homologues", "Micelles"], a: 0, c: "hc", d: "C", why: "<b>Isomers</b>." },
      { s: "Only single C–C bonds.", o: ["Saturated hydrocarbon", "Unsaturated hydrocarbon", "Ester", "Soap"], a: 0, c: "hc", d: "C", why: "<b>Saturated</b>." },
      { s: "Methanol, ethanol, propanol…", o: ["Homologous series", "Allotropes", "Isomers", "Micelles"], a: 0, c: "homo", d: "M", why: "<b>Homologous</b>." },
      { s: "–CHO at the end of a chain.", o: ["Aldehyde functional group", "Ketone", "Alcohol", "Acid"], a: 0, c: "homo", d: "E", why: "<b>Aldehyde</b>." },
      { s: "Oil + H₂ over nickel.", o: ["Addition (hydrogenation)", "Substitution", "Combustion", "Esterification"], a: 0, c: "react", d: "M", why: "<b>Addition</b>." },
      { s: "Chlorine replaces hydrogen in sunlight.", o: ["Substitution", "Addition", "Oxidation", "Saponification"], a: 0, c: "react", d: "E", why: "<b>Substitution</b>." },
      { s: "Clean blue flame from the stove.", o: ["Complete combustion of saturated fuel", "Addition", "Esterification", "Micelle"], a: 0, c: "react", d: "M", why: "<b>Combustion</b>." },
      { s: "Sweet smell from acid and alcohol.", o: ["Esterification", "Saponification", "Hydrogenation", "Substitution"], a: 0, c: "eth", d: "E", why: "<b>Esterification</b>." },
      { s: "5–8% solution on salads.", o: ["Vinegar (ethanoic acid)", "Ethanol", "Soap", "Detergent"], a: 0, c: "eth", d: "M", why: "<b>Vinegar</b>." },
      { s: "Ethanol turns into ethanoic acid with KMnO₄.", o: ["Oxidation", "Reduction", "Addition", "Substitution"], a: 0, c: "eth", d: "C", why: "<b>Oxidation</b>." },
      { s: "Oil trapped inside a ball of soap molecules.", o: ["Micelle", "Ester", "Isomer", "Allotrope"], a: 0, c: "soap", d: "M", why: "<b>Micelle</b>." },
      { s: "Cleans even in hard water.", o: ["Detergent", "Soap", "Ester", "Vinegar"], a: 0, c: "soap", d: "E", why: "<b>Detergent</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Electron-dot of CH₄.", "Covalent bonding and electron-dot structures", "cov"], ["Diamond and graphite.", "Versatility of carbon and allotropes", "vers"], ["Butane and its isomer.", "Saturated and unsaturated hydrocarbons, isomers", "hc"], ["Differ by CH₂.", "Homologous series and functional groups", "homo"], ["Esterification.", "Ethanol and ethanoic acid", "eth"], ["Micelles.", "Soaps and detergents", "soap"]] }
    ],
    wrong: [
      { stmts: ["H₂ has a single bond.", "O₂ has a double bond.", "N₂ has a double bond.", "CO₂ has two double bonds."], a: 2, c: "cov", why: "N₂ has a <b>triple</b> bond." },
      { stmts: ["Alkanes are CₙH₂ₙ₊₂.", "Alkenes are CₙH₂ₙ.", "Alkynes are CₙH₂ₙ₊₂.", "Ethyne is C₂H₂."], a: 2, c: "hc", why: "Alkynes are <b>CₙH₂ₙ₋₂</b>." },
      { stmts: ["Soaps form micelles.", "Soap forms scum in hard water.", "Detergents form scum in hard water.", "Saponification makes soap."], a: 2, c: "soap", why: "Detergents do <b>not</b> form scum." }
    ],
    para: [
      { target: "Chemical properties of carbon compounds", c: "react", sents: ["A factory supervisor checked the oil plant.", "Hydrogen was bubbled through the oil over a nickel catalyst to make it solid.", "The plant was noisy.", "Lunch was at noon."], a: 1, why: "<b>Hydrogenation</b>." },
      { target: "Soaps and detergents", c: "soap", sents: ["A student washed a greasy shirt.", "Soap molecules surrounded the grease with their tails inside, and rinsing carried it away.", "The bucket was blue.", "It was Sunday."], a: 1, why: "<b>Micelles</b>." },
      { target: "Versatility of carbon and allotropes", c: "vers", sents: ["A jeweller and an artist both used carbon.", "One cut a hard, sparkling stone, the other drew with a soft, grey pencil.", "The shop was bright.", "Customers waited."], a: 1, why: "<b>Allotropes</b>." }
    ],
    explain: [
      { s: "Carbon forms covalent bonds.", o: ["Gaining or losing 4 electrons is very difficult", "It has 8 valence electrons", "It is a metal", "It forms ions easily"], a: 0, c: "cov", why: "<b>Hard to gain/lose 4</b>." },
      { s: "Diamond is extremely hard.", o: ["Each carbon is bonded to four others in a rigid network", "It has free electrons", "It is in layers", "It is a metal"], a: 0, c: "vers", why: "<b>Rigid network</b>." },
      { s: "Ethanoic acid gives fizz with baking soda.", o: ["It is an acid that releases CO₂ from carbonates", "It is an alcohol", "It is a base", "It is an ester"], a: 0, c: "eth", why: "<b>Acid + carbonate</b>." },
      { s: "Micelles stay suspended in water.", o: ["Their ionic surfaces repel each other", "They are heavy", "They are neutral", "They dissolve oil only"], a: 0, c: "soap", why: "<b>Repulsion</b>." }
    ]
  }
});
