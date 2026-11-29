/* Revision Arena · Class X Science · Chapter 3 · Metals and Non-metals (rationalised syllabus). Original cases; every equation balanced. Textbook-safe examples only. */
NFArena.register({
  id: "sci10-ch3", cls: "X", subject: "Science", unit: "Chemistry · Chapter", num: "3",
  title: "Metals and Non-Metals",
  tagline: "Physical properties and exceptions, reactions of metals with oxygen, water, acids and salt solutions, the reactivity series, ionic compounds, extraction and refining of metals, corrosion and alloys.",
  notesLink: "../#sci10-ch3",
  concepts: {
    phys: { n: "Physical properties of metals and non-metals", s: "phys" },
    oxy: { n: "Reactions with oxygen and amphoteric oxides", s: "chem" },
    water: { n: "Reactions with water and acids", s: "chem" },
    series: { n: "Reactivity series and displacement", s: "chem" },
    ionic: { n: "Ionic compounds", s: "ionic" },
    extract: { n: "Extraction of metals", s: "extract" },
    refine: { n: "Electrolytic refining", s: "extract" },
    corr: { n: "Corrosion and alloys", s: "ionic" }
  },
  overview: {
    text: "<b>Metals</b> are generally lustrous, hard, malleable, ductile, sonorous and good conductors; <b>non-metals</b> are usually dull, brittle and poor conductors — with notable exceptions. Metals form <b>basic oxides</b> (some, like Al₂O₃ and ZnO, are <b>amphoteric</b>), react with water and acids to give hydrogen, and displace less reactive metals from salts, as arranged in the <b>reactivity series</b>. Metals lose electrons and non-metals gain them to form <b>ionic compounds</b>. Metals are <b>extracted</b> from ores by methods that depend on reactivity, purified by <b>electrolytic refining</b>, and protected from <b>corrosion</b> by coatings and <b>alloys</b>.",
    points: [
      "Exceptions: mercury is a liquid metal; sodium and potassium are soft; iodine is lustrous; graphite conducts.",
      "Reactivity: K > Na > Ca > Mg > Al > Zn > Fe > Pb > H > Cu > Hg > Ag > Au.",
      "Ionic compounds have high melting points and conduct when molten or dissolved.",
      "Thermit reaction: Fe₂O₃ + 2Al → 2Fe + Al₂O₃ + heat (used to join rail tracks)."
    ],
    map: {
      center: "Metals & non-metals",
      branches: [
        { t: "Properties", c: ["Lustre, malleability", "Conductivity", "Exceptions"] },
        { t: "Reactions", c: ["O₂, water, acids", "Amphoteric oxides", "Reactivity series"] },
        { t: "Bonding", c: ["Electron transfer", "NaCl, MgCl₂", "Ionic properties"] },
        { t: "Metallurgy", c: ["Roasting, calcination", "Reduction", "Refining", "Corrosion, alloys"] }
      ]
    }
  },
  sections: [
    {
      id: "phys", title: "Physical properties", sub: "Rules and exceptions", icon: "🔩", color: "#2F6BFF",
      quick: [
        "Metals are <b>lustrous</b>, generally <b>hard</b>, <b>malleable</b> (beaten into sheets) and <b>ductile</b> (drawn into wires) — 1 g of gold can be drawn into a wire about 2 km long.",
        "Metals are good <b>conductors</b> of heat and electricity: <b>silver and copper</b> are the best; lead and mercury are comparatively poor. Metals are <b>sonorous</b> (ring when struck), so they are used for bells.",
        "Exceptions among metals: <b>sodium and potassium</b> are soft enough to cut with a knife; <b>mercury</b> is a liquid at room temperature; <b>gallium and caesium</b> melt in the palm; sodium and potassium have low melting points.",
        "Non-metals are usually dull, brittle and poor conductors; they may be solids or gases, and <b>bromine</b> is a liquid.",
        "Exceptions among non-metals: <b>iodine</b> is lustrous; <b>diamond</b> (carbon) is the hardest natural substance with a very high melting point; <b>graphite</b> (carbon) conducts electricity.",
        "Physical properties alone cannot always classify an element; chemical properties (nature of oxides) help."
      ],
      cards: [
        { t: "Exception hook", tag: "hook", b: "<p><b>“Hg flows, Na cuts, I shines, graphite conducts, diamond resists.”</b></p>" }
      ],
      exam: ["Give two exceptions to the physical properties of metals.", "Why are copper and aluminium used for electric wires?"]
    },
    {
      id: "chem", title: "Chemical properties and reactivity", sub: "Oxygen, water, acids and salts", icon: "⚡", color: "#12B5A6",
      quick: [
        "<b>With oxygen</b>: metals form oxides: 2Cu + O₂ → 2CuO (black); 4Al + 3O₂ → 2Al₂O₃. Most metal oxides are <b>basic</b>; Al₂O₃ and ZnO are <b>amphoteric</b> (react with both acids and bases): Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O and Al₂O₃ + 2NaOH → 2NaAlO₂ + H₂O.",
        "Sodium and potassium react so vigorously with air that they are <b>kept under kerosene</b>. Magnesium, aluminium, zinc and lead form a protective oxide layer; <b>anodising</b> thickens the oxide layer on aluminium.",
        "<b>With water</b>: 2Na + 2H₂O → 2NaOH + H₂ + heat (violent); calcium reacts less violently and floats on hydrogen bubbles; magnesium reacts with hot water; Al, Zn and Fe react only with <b>steam</b> (3Fe + 4H₂O → Fe₃O₄ + 4H₂). Lead, copper, silver and gold do not react.",
        "<b>With dilute acids</b>: metals above hydrogen give a salt and H₂: Mg + 2HCl → MgCl₂ + H₂. Nitric acid is a strong oxidising agent, so H₂ is usually not obtained (except with Mg and Mn and very dilute acid).",
        "<b>Aqua regia</b> (3 parts conc. HCl : 1 part conc. HNO₃) can dissolve gold and platinum.",
        "<b>Reactivity series</b>: K > Na > Ca > Mg > Al > Zn > Fe > Pb > [H] > Cu > Hg > Ag > Au. A more reactive metal <b>displaces</b> a less reactive one from its salt solution: Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag."
      ],
      cards: [
        { t: "Series hook", tag: "hook", b: "<p><b>“Please Stop Calling Me A Zebra, I Like Her Calling Me A Good Animal”</b> — K Na Ca Mg Al Zn Fe Pb H Cu Hg Ag Au.</p>" }
      ],
      exam: ["Show that Al₂O₃ is amphoteric with equations.", "Arrange metals by reactivity and predict a displacement."]
    },
    {
      id: "ionic", title: "Ionic compounds, corrosion and alloys", sub: "Bonds and protection", icon: "🧲", color: "#FF8A1F",
      quick: [
        "Metals <b>lose</b> electrons to form positive ions; non-metals <b>gain</b> electrons to form negative ions, each reaching a stable octet. Na (2, 8, 1) → Na⁺ (2, 8); Cl (2, 8, 7) → Cl⁻ (2, 8, 8); the ions attract to form <b>NaCl</b>.",
        "In <b>MgCl₂</b>, magnesium (2, 8, 2) gives <b>one electron to each</b> of two chlorine atoms, forming Mg²⁺ and 2Cl⁻ (2 electrons transferred in all).",
        "Properties of <b>ionic compounds</b>: hard, brittle solids; <b>high melting and boiling points</b> (strong attraction); usually <b>soluble in water</b> but not in kerosene or petrol; <b>conduct electricity when molten or dissolved</b> (ions free to move), not as solids.",
        "<b>Corrosion</b>: silver turns black (Ag₂S), copper gets a green coating (basic copper carbonate), iron rusts. Rusting needs both <b>air and water</b>: nails in dry air (with a drying agent) or in boiled water under oil do not rust.",
        "Prevention: <b>painting, oiling, greasing, galvanising</b> (zinc coating), chrome plating, anodising and alloying.",
        "<b>Alloys</b>: steel (iron + carbon), stainless steel (iron + nickel + chromium), brass (copper + zinc), bronze (copper + tin), solder (lead + tin, low melting point, for joining wires); an alloy with mercury is an <b>amalgam</b>. Pure gold is 24 carat; ornaments use <b>22 carat</b> (22 parts gold, 2 parts copper or silver)."
      ],
      cards: [
        { t: "Worked: carat", tag: "numerical", b: "<p>22 carat gold = 22/24 ≈ <b>91.7%</b> gold by mass.</p>" }
      ],
      exam: ["Show the formation of MgCl₂ by electron transfer.", "Why do ionic compounds conduct only when molten or dissolved?"]
    },
    {
      id: "extract", title: "Extraction and refining", sub: "From ore to pure metal", icon: "⛏️", color: "#7B4DFF",
      quick: [
        "<b>Minerals</b> are naturally occurring compounds; those from which a metal can be extracted profitably are <b>ores</b>. Earthy impurities are <b>gangue</b>, removed first by <b>enrichment (concentration)</b> of the ore.",
        "<b>Low-reactivity metals</b> (Hg, Cu) — heat the sulphide ore in air: 2HgS + 3O₂ → 2HgO + 2SO₂, then 2HgO → 2Hg + O₂. Copper: 2Cu₂S + 3O₂ → 2Cu₂O + 2SO₂; 2Cu₂O + Cu₂S → 6Cu + SO₂.",
        "<b>Middle-reactivity metals</b> (Zn, Fe, Pb) — convert ores to oxides: <b>roasting</b> sulphides in excess air (2ZnS + 3O₂ → 2ZnO + 2SO₂) or <b>calcination</b> of carbonates in limited air (ZnCO₃ → ZnO + CO₂); then <b>reduce</b> with carbon: ZnO + C → Zn + CO.",
        "Very reactive metals can also reduce oxides: the <b>thermit reaction</b> Fe₂O₃ + 2Al → 2Fe + Al₂O₃ + heat produces molten iron used to <b>join railway tracks</b>.",
        "<b>High-reactivity metals</b> (Na, Mg, Ca, Al) cannot be reduced by carbon; they are obtained by <b>electrolysis of molten chlorides or oxides</b> — the metal is deposited at the cathode.",
        "<b>Electrolytic refining</b> (e.g. copper): <b>impure metal as anode</b>, a thin strip of <b>pure metal as cathode</b>, and a salt solution of the metal (acidified CuSO₄) as electrolyte. Pure metal deposits on the cathode; insoluble impurities settle below the anode as <b>anode mud</b>."
      ],
      cards: [
        { t: "Extraction hook", tag: "hook", b: "<p><b>“Low: just heat. Middle: oxide then carbon. High: electrolysis.”</b></p>" }
      ],
      exam: ["Distinguish roasting and calcination with equations.", "Draw and label the set-up for electrolytic refining of copper."]
    }
  ],
  flashcards: [
    { k: "Property", c: "phys", q: "Best conductors of electricity among metals?", a: "Silver and copper." },
    { k: "Exception", c: "phys", q: "Metal that is liquid at room temperature?", a: "Mercury." },
    { k: "Exception", c: "phys", q: "Non-metal that conducts electricity?", a: "Graphite." },
    { k: "Exception", c: "phys", q: "Lustrous non-metal?", a: "Iodine." },
    { k: "Oxide", c: "oxy", q: "What is an amphoteric oxide?", a: "One that reacts with both acids and bases (e.g. Al₂O₃, ZnO)." },
    { k: "Storage", c: "oxy", q: "Why is sodium kept under kerosene?", a: "It reacts vigorously with air and moisture." },
    { k: "Water", c: "water", q: "Product of iron with steam?", a: "Fe₃O₄ and H₂." },
    { k: "Acid", c: "water", q: "Why is H₂ not usually obtained with nitric acid?", a: "HNO₃ is a strong oxidising agent." },
    { k: "Acid", c: "water", q: "Composition of aqua regia?", a: "3 parts conc. HCl : 1 part conc. HNO₃." },
    { k: "Series", c: "series", q: "Most reactive common metal in the series?", a: "Potassium." },
    { k: "Series", c: "series", q: "Can copper displace silver from AgNO₃?", a: "Yes — copper is more reactive." },
    { k: "Bond", c: "ionic", q: "Electronic configuration of Na⁺?", a: "2, 8." },
    { k: "Bond", c: "ionic", q: "Why do ionic compounds have high melting points?", a: "Strong attraction between oppositely charged ions." },
    { k: "Ore", c: "extract", q: "Heating a carbonate ore in limited air is called?", a: "Calcination." },
    { k: "Ore", c: "extract", q: "Heating a sulphide ore in excess air is called?", a: "Roasting." },
    { k: "Reaction", c: "extract", q: "Use of the thermit reaction?", a: "Joining railway tracks / cracked machine parts." },
    { k: "Refine", c: "refine", q: "In electrolytic refining, the impure metal is the…?", a: "Anode." },
    { k: "Alloy", c: "corr", q: "Composition of brass?", a: "Copper and zinc." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Choosing metals for a kitchen",
      text: "<p>A cookware maker uses aluminium for pans and copper for the bottoms of some vessels, and a jeweller uses gold for thin wires.</p>",
      qs: [
        { q: "Which properties make aluminium and copper suitable for cooking vessels?", m: 2, type: "Properties", c: "phys", hint: "Heat.", points: [{ p: "Good conductors of heat", m: 1, k: ["conduct", "heat"] }, { p: "High melting points; malleable", m: 1, k: ["melting", "malleable"] }], structure: ["Two properties."], model: "<p>They are <b>good conductors of heat</b>, so food cooks evenly, and they have <b>high melting points</b> and are <b>malleable</b>, so they can be shaped into vessels.</p>" },
        { q: "Which property allows gold to be drawn into very thin wires?", m: 1, type: "Ductility", c: "phys", hint: "Wires.", points: [{ p: "Ductility", m: 1, k: ["ductil"] }], structure: ["One word."], model: "<p><b>Ductility</b> — 1 g of gold can be drawn into a wire about 2 km long.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "A dull aluminium pan",
      text: "<p>An aluminium pan left in air becomes dull but does not keep corroding. The same oxide dissolves in both dilute acid and sodium hydroxide solution.</p>",
      qs: [
        { q: "Why does aluminium stop corroding?", m: 1, type: "Oxide layer", c: "oxy", hint: "Protective.", points: [{ p: "Thin protective layer of Al₂O₃ forms", m: 1, k: ["oxide layer", "al₂o₃", "protective"] }], structure: ["One line."], model: "<p>A thin, tough <b>layer of aluminium oxide</b> forms on the surface and protects the metal beneath from further oxidation.</p>" },
        { q: "What kind of oxide is Al₂O₃? Write both equations.", m: 2, type: "Amphoteric", c: "oxy", hint: "Acid and base.", points: [{ p: "Amphoteric; Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O", m: 1, k: ["amphoteric", "2alcl₃", "2alcl3"] }, { p: "Al₂O₃ + 2NaOH → 2NaAlO₂ + H₂O", m: 1, k: ["naalo₂", "naalo2"] }], structure: ["Type, two equations."], model: "<p>Al₂O₃ is <b>amphoteric</b>. With acid: <b>Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O</b>. With base: <b>Al₂O₃ + 2NaOH → 2NaAlO₂ + H₂O</b> (sodium aluminate).</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Ranking four metals",
      text: "<p>A student puts metals into salt solutions. Zinc displaces iron from FeSO₄; iron displaces copper from CuSO₄; copper displaces silver from AgNO₃; silver does nothing in CuSO₄.</p>",
      qs: [
        { q: "Arrange Zn, Fe, Cu and Ag in decreasing reactivity.", m: 2, type: "Series", c: "series", hint: "Displacer is more reactive.", points: [{ p: "Zn > Fe > Cu > Ag", m: 2, k: ["zn > fe > cu > ag"] }], structure: ["Order."], model: "<p>A metal that displaces another is more reactive: <b>Zn > Fe > Cu > Ag</b>.</p>" },
        { q: "Write the equation for copper in silver nitrate and describe what is seen.", m: 2, type: "Displacement", c: "series", hint: "Blue solution.", points: [{ p: "Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag", m: 1, k: ["2agno₃", "2ag", "cu(no₃)₂"] }, { p: "Shiny silver deposits; solution turns blue", m: 1, k: ["blue", "silver"] }], structure: ["Equation, observation."], model: "<p><b>Cu(s) + 2AgNO₃(aq) → Cu(NO₃)₂(aq) + 2Ag(s)</b>. Shiny <b>silver</b> deposits on the copper and the colourless solution turns <b>blue</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Salt that conducts",
      text: "<p>A student finds that solid common salt does not conduct electricity, but its solution in water does. It does not dissolve in kerosene.</p>",
      qs: [
        { q: "Explain these observations.", m: 2, type: "Ionic", c: "ionic", hint: "Free ions.", points: [{ p: "Solid: ions fixed in lattice, cannot move", m: 1, k: ["fixed", "cannot move"] }, { p: "Solution: ions free to move; insoluble in kerosene (non-polar)", m: 1, k: ["free", "move", "kerosene"] }], structure: ["Solid, solution."], model: "<p>NaCl is ionic. In the <b>solid</b>, the ions are held in fixed positions and <b>cannot move</b>, so it does not conduct. In <b>water</b>, the ions separate and are <b>free to move</b>, so the solution conducts. Ionic compounds dissolve in water but not in solvents like kerosene.</p>" },
        { q: "Show how NaCl forms from its atoms.", m: 2, type: "Electron transfer", c: "ionic", hint: "2,8,1 and 2,8,7.", points: [{ p: "Na (2,8,1) loses 1 e⁻ → Na⁺ (2,8)", m: 1, k: ["na⁺", "na+", "2, 8"] }, { p: "Cl (2,8,7) gains 1 e⁻ → Cl⁻ (2,8,8); ions attract", m: 1, k: ["cl⁻", "cl-", "2, 8, 8"] }], structure: ["Na, Cl."], model: "<p>Sodium (2, 8, 1) <b>loses one electron</b> to become Na⁺ (2, 8). Chlorine (2, 8, 7) <b>gains that electron</b> to become Cl⁻ (2, 8, 8). The oppositely charged ions attract to form <b>Na⁺Cl⁻</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "From ore to pure zinc",
      text: "<p>A mining company has two zinc ores: zinc blende (ZnS) and calamine (ZnCO₃). It wants pure zinc metal.</p>",
      qs: [
        { q: "How is each ore converted to zinc oxide? Give equations.", m: 2, type: "Roast/calcine", c: "extract", hint: "Excess vs limited air.", points: [{ p: "Roasting: 2ZnS + 3O₂ → 2ZnO + 2SO₂", m: 1, k: ["roast", "2zns"] }, { p: "Calcination: ZnCO₃ → ZnO + CO₂", m: 1, k: ["calcin", "znco₃", "znco3"] }], structure: ["Two processes."], model: "<p><b>Roasting</b> (heating strongly in excess air): <b>2ZnS + 3O₂ → 2ZnO + 2SO₂</b>. <b>Calcination</b> (heating strongly in limited air): <b>ZnCO₃ → ZnO + CO₂</b>.</p>" },
        { q: "How is ZnO reduced, and how is the zinc then purified?", m: 2, type: "Reduce/refine", c: "refine", hint: "Carbon; electrolysis.", points: [{ p: "ZnO + C → Zn + CO", m: 1, k: ["zno + c", "zn + co"] }, { p: "Electrolytic refining: impure Zn anode, pure Zn cathode", m: 1, k: ["anode", "cathode", "electrolytic"] }], structure: ["Reduction, refining."], model: "<p>Heat with <b>carbon (coke)</b>: <b>ZnO + C → Zn + CO</b>. The zinc is purified by <b>electrolytic refining</b>: impure zinc as <b>anode</b>, pure zinc strip as <b>cathode</b>, and a zinc salt solution as electrolyte; pure zinc deposits on the cathode.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "phys", q: "Which metal is a liquid at room temperature?", o: ["Mercury", "Sodium", "Gallium", "Zinc"], a: 0, hint: "Hg.", why: "<b>Mercury</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "phys", q: "Which non-metal is a good conductor of electricity?", o: ["Graphite", "Sulphur", "Iodine", "Diamond"], a: 0, hint: "Pencil lead.", why: "<b>Graphite</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "corr", q: "Brass is an alloy of:", o: ["Copper and zinc", "Copper and tin", "Iron and carbon", "Lead and tin"], a: 0, hint: "Not bronze.", why: "<b>Cu + Zn</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "oxy", q: "Which oxide is amphoteric?", o: ["Al₂O₃", "Na₂O", "CO₂", "MgO"], a: 0, hint: "Aluminium.", why: "<b>Al₂O₃</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "water", q: "Which metal reacts only with steam, not with cold water?", o: ["Iron", "Sodium", "Potassium", "Calcium"], a: 0, hint: "Fe₃O₄.", why: "<b>Iron</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "extract", q: "Heating a carbonate ore in limited air is called:", o: ["Calcination", "Roasting", "Refining", "Smelting"], a: 0, hint: "Carbonates.", why: "<b>Calcination</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "series", q: "Which reaction will NOT take place?", o: ["Ag + CuSO₄ → Ag₂SO₄ + Cu", "Zn + FeSO₄ → ZnSO₄ + Fe", "Fe + CuSO₄ → FeSO₄ + Cu", "Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag"], a: 0, hint: "Silver is least reactive here.", why: "Silver cannot displace copper." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "ionic", q: "In forming MgCl₂, the total number of electrons transferred is:", o: ["2", "1", "4", "8"], a: 0, hint: "One to each Cl.", why: "<b>2</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "oxy", q: "Sodium is stored under kerosene.", r: "Sodium reacts vigorously with oxygen and moisture in air.", a: 0, hint: "Safety.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "ionic", q: "Ionic compounds have high melting points.", r: "Strong electrostatic forces hold the oppositely charged ions together.", a: 0, hint: "Strong attraction.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "water", q: "All metals give hydrogen with dilute nitric acid.", r: "Nitric acid is a strong oxidising agent.", a: 3, hint: "It oxidises H₂.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "phys", q: "Iodine is a lustrous non-metal.", a: true, hint: "Exception.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "corr", q: "Iron rusts in dry air.", a: false, hint: "Needs water too.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "refine", q: "In electrolytic refining, pure metal is deposited on the cathode.", a: true, hint: "Thin pure strip.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "corr", q: "Match the alloy with its composition.", pairs: [["Brass", "Copper + zinc"], ["Bronze", "Copper + tin"], ["Solder", "Lead + tin"], ["Stainless steel", "Iron + nickel + chromium"]], hint: "Alloys.", why: "Standard compositions." },
    { id: "q16", t: "match", d: "M", m: 4, c: "extract", q: "Match the metal with its extraction method.", pairs: [["Sodium", "Electrolysis of molten chloride"], ["Zinc", "Roasting/calcination then carbon reduction"], ["Mercury", "Heating sulphide ore in air"], ["Iron (welding rails)", "Thermit reaction with aluminium"]], hint: "Reactivity.", why: "Standard methods." },
    { id: "q17", t: "match", d: "M", m: 4, c: "water", q: "Match the metal with its reaction with water.", pairs: [["Sodium", "Violent with cold water"], ["Calcium", "Less violent; metal floats"], ["Magnesium", "Reacts with hot water"], ["Copper", "No reaction"]], hint: "Reactivity.", why: "Standard results." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "corr", q: "Coating iron with zinc is called ______.", acc: ["galvanisation", "galvanization", "galvanising", "galvanizing"], hint: "Zinc.", why: "<b>Galvanisation</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "extract", q: "Earthy impurities in an ore are called ______.", acc: ["gangue"], hint: "Removed by enrichment.", why: "<b>Gangue</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "water", q: "Aqua regia is made of concentrated HCl and HNO₃ in the ratio ______.", acc: ["3:1", "3 : 1"], hint: "Three to one.", why: "<b>3 : 1</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "corr", q: "22 carat gold contains about ______% gold.", acc: ["91.7", "91.67", "92"], hint: "22/24.", why: "<b>91.7%</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "extract", q: "Name the reaction used to join railway tracks.", acc: ["thermit reaction", "thermit", "thermite"], hint: "Fe₂O₃ + Al.", why: "<b>Thermit reaction</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "refine", q: "What are the impurities that collect below the anode in electrolytic refining called?", acc: ["anode mud"], hint: "Mud.", why: "<b>Anode mud</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "ionic", q: "Show the formation of MgCl₂ by transfer of electrons and state two properties of the compound formed.", hint: "Mg 2,8,2.", why: "", points: [{ p: "Mg (2,8,2) loses 2 e⁻ → Mg²⁺", m: 1, k: ["mg²⁺", "mg2+"] }, { p: "Each Cl (2,8,7) gains 1 e⁻ → Cl⁻; Mg²⁺ + 2Cl⁻", m: 1, k: ["2cl⁻", "2cl-", "cl⁻"] }, { p: "High melting point; conducts when molten/in solution", m: 1, k: ["melting", "conduct"] }], model: "<p>Magnesium (2, 8, 2) <b>loses two electrons</b> to form Mg²⁺ (2, 8). Each of two chlorine atoms (2, 8, 7) <b>gains one electron</b> to form Cl⁻ (2, 8, 8). The ions attract to form <b>Mg²⁺(Cl⁻)₂, i.e. MgCl₂</b>.</p><p>Properties: <b>high melting point</b>; <b>conducts electricity when molten or dissolved</b> in water.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "corr", q: "Describe an experiment to show that both air and water are needed for rusting.", hint: "Three test tubes.", why: "", points: [{ p: "Tube A: nails in water and air ⇒ rust", m: 1, k: ["water and air", "rust"] }, { p: "Tube B: nails in boiled water under oil (no air) ⇒ no rust", m: 1, k: ["boiled", "oil"] }, { p: "Tube C: nails with anhydrous CaCl₂ (dry air) ⇒ no rust", m: 1, k: ["calcium chloride", "cacl₂", "dry"] }], model: "<p>Take three test tubes with clean iron nails. <b>A</b>: nails in ordinary water open to air. <b>B</b>: nails in <b>boiled distilled water</b> with a layer of <b>oil</b> on top (no dissolved air). <b>C</b>: nails with <b>anhydrous calcium chloride</b> (keeps the air dry), corked.</p><p>After a few days only the nails in <b>A rust</b>. B (no air) and C (no water) do not, so rusting needs <b>both air and water</b>.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "series", q: "Describe the reactions of metals with water, giving one equation each for a very reactive metal, a moderately reactive metal and iron, and naming one metal that does not react.", hint: "Na, Mg, Fe.", why: "", points: [{ p: "2Na + 2H₂O → 2NaOH + H₂ (violent)", m: 1, k: ["2naoh"] }, { p: "Mg + 2H₂O(hot) → Mg(OH)₂ + H₂", m: 1, k: ["mg(oh)₂", "mg(oh)2"] }, { p: "3Fe + 4H₂O(steam) → Fe₃O₄ + 4H₂", m: 1, k: ["fe₃o₄", "fe3o4"] }, { p: "Copper/silver/gold: no reaction", m: 1, k: ["copper", "silver", "gold"] }], model: "<p><b>Sodium</b> reacts violently with cold water: <b>2Na + 2H₂O → 2NaOH + H₂ + heat</b>. <b>Magnesium</b> reacts with hot water: <b>Mg + 2H₂O → Mg(OH)₂ + H₂</b> (it floats on the hydrogen bubbles).</p><p><b>Iron</b> reacts only with steam: <b>3Fe + 4H₂O → Fe₃O₄ + 4H₂</b>. Metals such as <b>copper, silver and gold</b> do not react with water at all.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "refine", q: "Explain the electrolytic refining of copper with a labelled description.", hint: "Anode, cathode, electrolyte.", why: "", points: [{ p: "Anode: impure copper", m: 1, k: ["impure", "anode"] }, { p: "Cathode: thin strip of pure copper", m: 1, k: ["pure", "cathode"] }, { p: "Electrolyte: acidified CuSO₄", m: 1, k: ["cuso₄", "cuso4", "acidified"] }, { p: "Pure Cu deposits on cathode; impurities form anode mud", m: 1, k: ["anode mud", "deposit"] }], model: "<p>In electrolytic refining, the <b>impure copper</b> is made the <b>anode</b> and a thin strip of <b>pure copper</b> the <b>cathode</b>. The electrolyte is <b>acidified copper sulphate</b> solution.</p><p>On passing current, copper dissolves from the anode into the solution, and an equal amount of <b>pure copper deposits on the cathode</b>. Soluble impurities stay in solution; insoluble impurities settle below the anode as <b>anode mud</b>.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "extract", q: "(a) How does reactivity decide the method of extracting a metal? (b) Give the steps with equations for extracting mercury from cinnabar. (c) Explain the thermit reaction and its use.", hint: "Low, middle, high.", why: "", points: [{ p: "(a) Low: heating alone; middle: oxide + carbon", m: 1, k: ["carbon", "heating"] }, { p: "(a) High: electrolysis of molten compounds", m: 1, k: ["electrolysis", "molten"] }, { p: "(b) 2HgS + 3O₂ → 2HgO + 2SO₂", m: 1, k: ["2hgs", "2hgo"] }, { p: "(b) 2HgO → 2Hg + O₂", m: 1, k: ["2hg + o₂", "2hg + o2"] }, { p: "(c) Fe₂O₃ + 2Al → 2Fe + Al₂O₃ + heat", m: 1, k: ["fe₂o₃", "2al", "al₂o₃"] }, { p: "(c) Molten iron joins railway tracks", m: 1, k: ["railway", "tracks", "weld"] }], model: "<p>(a) Metals <b>low</b> in the reactivity series (Hg, Cu) are obtained simply by <b>heating</b> their ores. Metals in the <b>middle</b> (Zn, Fe, Pb) are first converted to oxides by roasting or calcination and then <b>reduced with carbon</b>. Metals <b>high</b> in the series (Na, Mg, Ca, Al) are obtained by <b>electrolysis of their molten chlorides or oxides</b>, since carbon cannot reduce them.</p><p>(b) Cinnabar (HgS) is heated in air: <b>2HgS + 3O₂ → 2HgO + 2SO₂</b>; further heating gives <b>2HgO → 2Hg + O₂</b>.</p><p>(c) In the <b>thermit reaction</b>, aluminium (more reactive) reduces iron(III) oxide: <b>Fe₂O₃ + 2Al → 2Fe + Al₂O₃ + heat</b>. So much heat is produced that the iron is <b>molten</b>; it is used to <b>join railway tracks</b> and repair cracked machine parts.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "corr", q: "A bicycle owner wants to stop the chain from rusting. The best simple method is:", o: ["Oiling or greasing it", "Washing it daily", "Painting it with water colour", "Keeping it wet"], a: 0, hint: "Moving parts.", why: "<b>Oil/grease</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "series", q: "A student wants to store copper sulphate solution. Which container is safe?", o: ["A copper vessel", "An iron bucket", "A zinc tank", "An aluminium jug"], a: 0, hint: "No displacement.", why: "Fe, Zn and Al would displace copper." },
    { id: "q31", t: "case", d: "E", m: 1, c: "water", passage: "In a demonstration, a small piece of calcium is placed in water. Bubbles form and the metal starts to float.", q: "The gas evolved is:", o: ["Hydrogen", "Oxygen", "Carbon dioxide", "Chlorine"], a: 0, hint: "Burns with pop.", why: "<b>Hydrogen</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "water", passage: "Same demonstration.", q: "The balanced equation is:", o: ["Ca + 2H₂O → Ca(OH)₂ + H₂", "Ca + H₂O → CaO + H₂", "2Ca + H₂O → Ca₂O + H₂", "Ca + 2H₂O → CaO₂ + 2H₂"], a: 0, hint: "Hydroxide.", why: "<b>Ca + 2H₂O → Ca(OH)₂ + H₂</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "water", passage: "Same demonstration.", q: "Calcium floats because:", o: ["Hydrogen bubbles stick to its surface", "Calcium is lighter than water", "It melts", "Oxygen lifts it"], a: 0, hint: "Bubbles.", why: "<b>Hydrogen bubbles</b>." }
  ],
  find: {
    mcq: [
      { s: "Gold drawn into a 2 km wire.", o: ["Ductility (physical property)", "Amphoteric oxide", "Ionic bond", "Roasting"], a: 0, c: "phys", d: "E", why: "<b>Ductility</b>." },
      { s: "Sodium cut with a knife.", o: ["Exception to hardness of metals", "Malleability", "Roasting", "Corrosion"], a: 0, c: "phys", d: "M", why: "<b>Exception</b>." },
      { s: "Oxide reacts with acids and bases.", o: ["Amphoteric oxide", "Basic oxide", "Acidic oxide", "Neutral oxide"], a: 0, c: "oxy", d: "E", why: "<b>Amphoteric</b>." },
      { s: "Aluminium's oxide layer thickened.", o: ["Anodising", "Galvanising", "Roasting", "Refining"], a: 0, c: "oxy", d: "M", why: "<b>Anodising</b>." },
      { s: "Iron reacts only with steam.", o: ["Reaction of metals with water", "Thermit", "Ionic bond", "Alloy"], a: 0, c: "water", d: "C", why: "<b>Water reaction</b>." },
      { s: "Gold dissolves in a 3 : 1 acid mixture.", o: ["Aqua regia", "Electrolysis", "Calcination", "Amalgam"], a: 0, c: "water", d: "C", why: "<b>Aqua regia</b>." },
      { s: "Copper puts out silver from its salt.", o: ["Displacement by reactivity", "Amphoteric", "Roasting", "Anodising"], a: 0, c: "series", d: "M", why: "<b>Displacement</b>." },
      { s: "K > Na > Ca > Mg > Al.", o: ["Reactivity series", "Electronic configuration", "Alloys", "Ore list"], a: 0, c: "series", d: "E", why: "<b>Series</b>." },
      { s: "Na gives an electron to Cl.", o: ["Ionic bond formation", "Covalent bond", "Alloy", "Corrosion"], a: 0, c: "ionic", d: "M", why: "<b>Ionic</b>." },
      { s: "Conducts only when molten or dissolved.", o: ["Ionic compound", "Metal", "Alloy", "Gangue"], a: 0, c: "ionic", d: "E", why: "<b>Ionic</b>." },
      { s: "Sulphide heated in excess air.", o: ["Roasting", "Calcination", "Refining", "Anodising"], a: 0, c: "extract", d: "M", why: "<b>Roasting</b>." },
      { s: "Aluminium reduces iron oxide with great heat.", o: ["Thermit reaction", "Calcination", "Galvanisation", "Electrolysis"], a: 0, c: "extract", d: "E", why: "<b>Thermit</b>." },
      { s: "Earthy impurities removed first.", o: ["Enrichment of ore (gangue removal)", "Refining", "Alloying", "Anodising"], a: 0, c: "extract", d: "M", why: "<b>Enrichment</b>." },
      { s: "Impure anode, pure cathode, anode mud.", o: ["Electrolytic refining", "Roasting", "Thermit", "Calcination"], a: 0, c: "refine", d: "C", why: "<b>Refining</b>." },
      { s: "Iron + nickel + chromium.", o: ["Stainless steel (alloy)", "Brass", "Amalgam", "Solder"], a: 0, c: "corr", d: "M", why: "<b>Stainless steel</b>." },
      { s: "Silver turns black in air.", o: ["Corrosion", "Anodising", "Refining", "Calcination"], a: 0, c: "corr", d: "E", why: "<b>Corrosion</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Mercury is liquid.", "Physical properties of metals and non-metals", "phys"], ["Al₂O₃ reacts both ways.", "Reactions with oxygen and amphoteric oxides", "oxy"], ["K > Na > Ca.", "Reactivity series and displacement", "series"], ["Na⁺Cl⁻.", "Ionic compounds", "ionic"], ["Roasting and calcination.", "Extraction of metals", "extract"], ["Anode mud.", "Electrolytic refining", "refine"]] }
    ],
    wrong: [
      { stmts: ["Graphite conducts electricity.", "Iodine is lustrous.", "Diamond is a good conductor.", "Bromine is a liquid non-metal."], a: 2, c: "phys", why: "Diamond is a <b>non-conductor</b>." },
      { stmts: ["Roasting is for sulphide ores.", "Calcination is for carbonate ores.", "Sodium is extracted by carbon reduction.", "ZnO + C → Zn + CO."], a: 2, c: "extract", why: "Sodium is obtained by <b>electrolysis</b>." },
      { stmts: ["Brass is copper + zinc.", "Bronze is copper + tin.", "Solder is iron + carbon.", "Amalgam contains mercury."], a: 2, c: "corr", why: "Solder is <b>lead + tin</b>." }
    ],
    para: [
      { target: "Electrolytic refining", c: "refine", sents: ["A factory receives impure copper bars.", "It hangs them as anodes in acidified copper sulphate, and pure copper collects on thin cathode sheets.", "The factory has tall chimneys.", "Workers wear helmets."], a: 1, why: "<b>Refining</b>." },
      { target: "Ionic compounds", c: "ionic", sents: ["A student melted some salt in a crucible.", "The molten salt conducted electricity because its ions could move freely.", "The lab was warm.", "His friend took notes."], a: 1, why: "<b>Ionic</b>." },
      { target: "Corrosion and alloys", c: "corr", sents: ["A jeweller made a necklace.", "She mixed gold with a little copper to make 22-carat gold that is harder than pure gold.", "The shop was small.", "It was festival time."], a: 1, why: "<b>Alloys</b>." }
    ],
    explain: [
      { s: "Electric wires are made of copper.", o: ["It is a very good conductor and ductile", "It is the cheapest metal", "It is a non-metal", "It rusts easily"], a: 0, c: "phys", why: "<b>Conductor, ductile</b>." },
      { s: "Carbon cannot reduce sodium oxide.", o: ["Sodium is more reactive than carbon", "Sodium is a non-metal", "Carbon is too reactive", "Sodium oxide is acidic"], a: 0, c: "extract", why: "<b>More reactive</b>." },
      { s: "Galvanised iron does not rust easily.", o: ["The zinc layer protects it", "Iron becomes gold", "Zinc removes water", "It is an ionic compound"], a: 0, c: "corr", why: "<b>Zinc coating</b>." },
      { s: "Solid NaCl does not conduct.", o: ["Its ions cannot move", "It has no ions", "It is a metal", "It is covalent"], a: 0, c: "ionic", why: "<b>Fixed ions</b>." }
    ]
  }
});
