/* Revision Arena · Class X Science · Chapter 1 · Chemical Reactions and Equations (rationalised syllabus). Original cases; every equation balanced and atom-counted. Lab examples are textbook-standard; no procedures beyond school demonstrations. */
NFArena.register({
  id: "sci10-ch1", cls: "X", subject: "Science", unit: "Chemistry · Chapter", num: "1",
  title: "Chemical Reactions and Equations",
  tagline: "Signs of a chemical change, writing and balancing equations with state symbols, combination, decomposition, displacement and double displacement reactions, oxidation and reduction, corrosion and rancidity.",
  notesLink: "../#sci10-ch1",
  concepts: {
    obs: { n: "Signs of a chemical reaction", s: "eqn" },
    eqn: { n: "Writing and balancing chemical equations", s: "eqn" },
    combo: { n: "Combination reactions", s: "types1" },
    decomp: { n: "Decomposition reactions", s: "types1" },
    disp: { n: "Displacement reactions", s: "types2" },
    double: { n: "Double displacement and precipitation", s: "types2" },
    redox: { n: "Oxidation and reduction", s: "redox" },
    effects: { n: "Corrosion and rancidity", s: "redox" }
  },
  overview: {
    text: "In a <b>chemical reaction</b> new substances form; we notice a <b>change in state, colour or temperature, a gas given off or a precipitate</b>. A <b>balanced chemical equation</b> has the same number of atoms of each element on both sides, obeying the <b>law of conservation of mass</b>, with state symbols (s), (l), (g), (aq). Reactions are classified as <b>combination, decomposition, displacement</b> and <b>double displacement</b>. <b>Oxidation</b> is gain of oxygen or loss of hydrogen; <b>reduction</b> is the reverse; together they form <b>redox</b> reactions. Everyday oxidation causes <b>corrosion</b> of metals and <b>rancidity</b> of fats.",
    points: [
      "Burning magnesium: 2Mg + O₂ → 2MgO (dazzling white flame, white ash).",
      "Electrolysis of water gives H₂ and O₂ in a 2 : 1 volume ratio.",
      "Fe + CuSO₄ → FeSO₄ + Cu: a more reactive metal displaces a less reactive one.",
      "Rust is hydrated iron(III) oxide; antioxidants and nitrogen packing slow rancidity."
    ],
    map: {
      center: "Reactions",
      branches: [
        { t: "Equations", c: ["Signs", "Balance atoms", "State symbols"] },
        { t: "Combine / break", c: ["A + B → AB", "Heat, electricity, light", "Exo / endothermic"] },
        { t: "Swap", c: ["Displacement", "Double displacement", "Precipitate"] },
        { t: "Redox", c: ["Gain/loss of O, H", "Corrosion", "Rancidity"] }
      ]
    }
  },
  sections: [
    {
      id: "eqn", title: "Signs and equations", sub: "Observing and writing reactions", icon: "⚗️", color: "#2F6BFF",
      quick: [
        "Signs of a chemical reaction: <b>change in state</b>, <b>change in colour</b>, <b>evolution of a gas</b>, <b>change in temperature</b>, or formation of a <b>precipitate</b>.",
        "A clean magnesium ribbon burns with a dazzling white flame to form white magnesium oxide powder: <b>2Mg(s) + O₂(g) → 2MgO(s)</b>.",
        "Zinc with dilute sulphuric acid gives bubbles of hydrogen and the flask warms: <b>Zn(s) + H₂SO₄(aq) → ZnSO₄(aq) + H₂(g)</b>.",
        "A <b>balanced equation</b> has equal numbers of each kind of atom on both sides, because mass is neither created nor destroyed (<b>law of conservation of mass</b>).",
        "Balance by changing <b>coefficients</b>, never subscripts: 3Fe(s) + 4H₂O(g) → Fe₃O₄(s) + 4H₂(g) has Fe 3 = 3, H 8 = 8, O 4 = 4.",
        "<b>State symbols</b>: (s) solid, (l) liquid, (g) gas, (aq) aqueous solution. Conditions such as heat, light or a catalyst are written over the arrow."
      ],
      cards: [
        { t: "Worked: balance", tag: "numerical", b: "<p>Al + O₂ → Al₂O₃ ⇒ <b>4Al + 3O₂ → 2Al₂O₃</b> (Al 4 = 4, O 6 = 6).</p>" },
        { t: "Worked: mass", tag: "numerical", b: "<p>2H₂ + O₂ → 2H₂O: 4 g + 32 g = <b>36 g</b> of water — mass conserved.</p>" }
      ],
      exam: ["Balance a given skeletal equation with state symbols.", "List four observations that show a chemical change."]
    },
    {
      id: "types1", title: "Combination and decomposition", sub: "Joining and breaking", icon: "🔗", color: "#12B5A6",
      quick: [
        "<b>Combination</b>: two or more substances form one product. Quicklime with water forms slaked lime, releasing a lot of heat: <b>CaO(s) + H₂O(l) → Ca(OH)₂(aq) + heat</b>.",
        "Slaked lime used for whitewashing reacts slowly with CO₂ in air to form a thin, shiny layer of calcium carbonate: <b>Ca(OH)₂ + CO₂ → CaCO₃ + H₂O</b>. Other examples: C + O₂ → CO₂; 2H₂ + O₂ → 2H₂O.",
        "<b>Exothermic</b> reactions release heat (burning, respiration: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy). <b>Endothermic</b> reactions absorb heat.",
        "<b>Decomposition</b>: one substance breaks into simpler ones; it needs energy. <b>Thermal</b>: CaCO₃ → CaO + CO₂ (used to make quicklime); green ferrous sulphate crystals on heating give 2FeSO₄ → Fe₂O₃ + SO₂ + SO₃.",
        "<b>Electrolytic</b>: passing electricity through acidified water gives <b>2H₂O → 2H₂ + O₂</b>; hydrogen collects at the cathode, with <b>twice</b> the volume of oxygen.",
        "<b>Photolytic</b>: white silver chloride turns grey in sunlight: <b>2AgCl → 2Ag + Cl₂</b>; silver bromide behaves similarly and is used in black-and-white photography."
      ],
      cards: [
        { t: "Worked: volumes", tag: "numerical", b: "<p>If 15 mL of O₂ collects in electrolysis of water, H₂ collected = <b>30 mL</b>.</p>" }
      ],
      exam: ["Give one example each of thermal, electrolytic and photolytic decomposition.", "Why is decomposition usually endothermic?"]
    },
    {
      id: "types2", title: "Displacement and double displacement", sub: "Swapping partners", icon: "🔄", color: "#FF8A1F",
      quick: [
        "<b>Displacement</b>: a more reactive element pushes a less reactive one out of its compound.",
        "Iron nails in blue copper sulphate solution turn brownish and the blue colour fades to light green: <b>Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)</b>.",
        "Other examples: Zn + CuSO₄ → ZnSO₄ + Cu; Pb + CuCl₂ → PbCl₂ + Cu. Zinc and lead are more reactive than copper.",
        "<b>Double displacement</b>: two compounds exchange ions. Sodium sulphate and barium chloride solutions give a white precipitate: <b>Na₂SO₄(aq) + BaCl₂(aq) → BaSO₄(s) + 2NaCl(aq)</b>.",
        "A reaction that produces an insoluble solid is a <b>precipitation reaction</b>. Lead nitrate and potassium iodide give a yellow precipitate: Pb(NO₃)₂ + 2KI → PbI₂ + 2KNO₃.",
        "Neutralisation of an acid by a base (e.g. 2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O) is also a double displacement."
      ],
      cards: [
        { t: "Swap hook", tag: "hook", b: "<p><b>“Single swap: A + BC → AC + B. Double swap: AB + CD → AD + CB.”</b></p>" }
      ],
      exam: ["Explain the colour change when iron is put in CuSO₄ solution.", "Distinguish displacement from double displacement."]
    },
    {
      id: "redox", title: "Oxidation, reduction and their effects", sub: "Redox in daily life", icon: "🔥", color: "#7B4DFF",
      quick: [
        "<b>Oxidation</b>: gain of oxygen or loss of hydrogen. <b>Reduction</b>: loss of oxygen or gain of hydrogen. When both happen together the reaction is a <b>redox</b> reaction.",
        "Heating copper powder in air gives black copper oxide: 2Cu + O₂ → 2CuO (copper oxidised). Passing hydrogen over hot CuO: <b>CuO + H₂ → Cu + H₂O</b> — CuO is reduced, H₂ is oxidised.",
        "ZnO + C → Zn + CO: zinc oxide is reduced, carbon is oxidised. The substance that gets oxidised is the <b>reducing agent</b>; the one reduced is the <b>oxidising agent</b>.",
        "<b>Corrosion</b>: a metal attacked by air, moisture or acids. Iron <b>rusts</b> (reddish-brown hydrated iron oxide), silver turns <b>black</b> (silver sulphide), copper gets a <b>green</b> coating (basic copper carbonate).",
        "Corrosion damages bridges, car bodies, railings and ships. Prevention: <b>painting, oiling, greasing, galvanising</b> (zinc coating) and making alloys.",
        "<b>Rancidity</b>: fats and oils get oxidised, giving a bad smell and taste. Prevention: <b>antioxidants</b>, <b>airtight containers</b>, refrigeration, and flushing chip packets with <b>nitrogen</b>."
      ],
      cards: [
        { t: "Redox hook", tag: "hook", b: "<p><b>“OIL RIG for oxygen: Oxidation Is gain of oxygen; Reduction Is loss.”</b></p>" }
      ],
      exam: ["Identify the substances oxidised and reduced in a reaction.", "Explain two ways to prevent rancidity."]
    }
  ],
  flashcards: [
    { k: "Sign", c: "obs", q: "Name three signs of a chemical reaction.", a: "Gas given off, colour change, temperature change (or precipitate, change of state)." },
    { k: "Example", c: "obs", q: "Product of burning magnesium?", a: "Magnesium oxide (white powder)." },
    { k: "Law", c: "eqn", q: "Why must equations be balanced?", a: "Law of conservation of mass." },
    { k: "Balance", c: "eqn", q: "Balance Fe + H₂O → Fe₃O₄ + H₂.", a: "3Fe + 4H₂O → Fe₃O₄ + 4H₂." },
    { k: "Symbol", c: "eqn", q: "What does (aq) mean?", a: "Aqueous solution (dissolved in water)." },
    { k: "Type", c: "combo", q: "CaO + H₂O → Ca(OH)₂ is which type?", a: "Combination (exothermic)." },
    { k: "Use", c: "combo", q: "What gives whitewashed walls their shine?", a: "CaCO₃ formed from Ca(OH)₂ and CO₂." },
    { k: "Type", c: "decomp", q: "Decomposition by sunlight is called?", a: "Photolytic decomposition." },
    { k: "Ratio", c: "decomp", q: "Volume ratio of H₂ to O₂ in electrolysis of water?", a: "2 : 1." },
    { k: "Example", c: "decomp", q: "Products of heating calcium carbonate?", a: "Calcium oxide and carbon dioxide." },
    { k: "Example", c: "disp", q: "Colour change when iron is put in CuSO₄?", a: "Blue fades to light green; brown copper coats iron." },
    { k: "Rule", c: "disp", q: "Which metal displaces which?", a: "More reactive displaces less reactive." },
    { k: "Example", c: "double", q: "Precipitate from Na₂SO₄ + BaCl₂?", a: "White BaSO₄." },
    { k: "Example", c: "double", q: "Colour of PbI₂ precipitate?", a: "Yellow." },
    { k: "Redox", c: "redox", q: "Define oxidation (oxygen/hydrogen).", a: "Gain of oxygen or loss of hydrogen." },
    { k: "Redox", c: "redox", q: "In CuO + H₂ → Cu + H₂O, what is reduced?", a: "CuO." },
    { k: "Effect", c: "effects", q: "What is rancidity?", a: "Oxidation of fats/oils giving bad smell and taste." },
    { k: "Effect", c: "effects", q: "Why are chip packets filled with nitrogen?", a: "To prevent oxidation (rancidity)." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A burning ribbon",
      text: "<p>In a teacher's demonstration, a cleaned magnesium ribbon is held with tongs in a flame. It burns with a dazzling white light and leaves a white powder.</p>",
      qs: [
        { q: "Write the balanced equation with state symbols and name the type.", m: 2, type: "Equation", c: "combo", hint: "Mg + O₂.", points: [{ p: "2Mg(s) + O₂(g) → 2MgO(s)", m: 1, k: ["2mg", "2mgo"] }, { p: "Combination (also oxidation)", m: 1, k: ["combination"] }], structure: ["Equation, type."], model: "<p><b>2Mg(s) + O₂(g) → 2MgO(s)</b>. It is a <b>combination</b> reaction (and magnesium is oxidised).</p>" },
        { q: "Why is the ribbon cleaned with sandpaper first?", m: 1, type: "Reason", c: "obs", hint: "Oxide layer.", points: [{ p: "To remove the oxide layer that stops burning", m: 1, k: ["oxide layer", "layer"] }], structure: ["One line."], model: "<p>To remove the <b>layer of magnesium oxide</b> on its surface, which would stop the metal reacting easily.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Painting a wall white",
      text: "<p>A painter mixes quicklime with water to make a whitewash. The bucket becomes very hot. A few days after painting, the wall looks shiny.</p>",
      qs: [
        { q: "Write the reaction in the bucket and say why it gets hot.", m: 2, type: "Combination", c: "combo", hint: "Exothermic.", points: [{ p: "CaO + H₂O → Ca(OH)₂", m: 1, k: ["ca(oh)₂", "ca(oh)2"] }, { p: "Exothermic — heat released", m: 1, k: ["exothermic", "heat"] }], structure: ["Equation, reason."], model: "<p><b>CaO(s) + H₂O(l) → Ca(OH)₂(aq) + heat</b>. It is an <b>exothermic</b> combination reaction, so heat is given out.</p>" },
        { q: "Why does the wall become shiny?", m: 1, type: "Reason", c: "combo", hint: "CO₂.", points: [{ p: "Ca(OH)₂ + CO₂ → CaCO₃ (shiny layer) + H₂O", m: 1, k: ["caco₃", "caco3"] }], structure: ["One line."], model: "<p>Calcium hydroxide reacts slowly with CO₂ in air to form a thin, shiny layer of <b>calcium carbonate</b>: Ca(OH)₂ + CO₂ → CaCO₃ + H₂O.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Iron nails in blue solution",
      text: "<p>Students place clean iron nails in copper sulphate solution and leave them for 20 minutes.</p>",
      qs: [
        { q: "What changes do they see?", m: 2, type: "Observation", c: "disp", hint: "Two changes.", points: [{ p: "Nails get a brownish coating (copper)", m: 1, k: ["brown", "copper"] }, { p: "Blue solution fades to light green", m: 1, k: ["green", "fades"] }], structure: ["Nail, solution."], model: "<p>The nails become coated with a <b>brownish layer of copper</b>, and the <b>blue</b> solution fades to <b>light green</b> (ferrous sulphate).</p>" },
        { q: "Write the equation and explain why the reaction happens.", m: 2, type: "Displacement", c: "disp", hint: "Reactivity.", points: [{ p: "Fe + CuSO₄ → FeSO₄ + Cu", m: 1, k: ["feso₄", "feso4"] }, { p: "Iron is more reactive than copper", m: 1, k: ["more reactive"] }], structure: ["Equation, reason."], model: "<p><b>Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)</b>. Iron is <b>more reactive</b> than copper, so it displaces copper from its salt — a displacement reaction.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Splitting water",
      text: "<p>In an electrolysis set-up, a current is passed through water with a few drops of acid. Gas collects in two test tubes.</p>",
      qs: [
        { q: "Write the equation and name the type of reaction.", m: 2, type: "Decomposition", c: "decomp", hint: "Electricity.", points: [{ p: "2H₂O → 2H₂ + O₂", m: 1, k: ["2h₂o", "2h2o"] }, { p: "Electrolytic decomposition", m: 1, k: ["electrolytic", "decomposition"] }], structure: ["Equation, type."], model: "<p><b>2H₂O(l) → 2H₂(g) + O₂(g)</b>: an <b>electrolytic decomposition</b> reaction.</p>" },
        { q: "If 24 mL of hydrogen is collected, how much oxygen is collected, and why?", m: 2, type: "Numerical", c: "decomp", hint: "2 : 1.", points: [{ p: "12 mL of oxygen", m: 1, k: ["12"] }, { p: "Equation gives 2 molecules H₂ per 1 O₂ ⇒ 2 : 1 volumes", m: 1, k: ["2 : 1", "2:1", "twice"] }], structure: ["Value, reason."], model: "<p><b>12 mL</b> of oxygen. The equation gives 2 molecules of H₂ for every 1 of O₂, so their volumes are in the ratio <b>2 : 1</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Rusty gates and stale chips",
      text: "<p>A housing society notices rust on iron gates near the sea and complains that opened chip packets taste stale after a few days.</p>",
      qs: [
        { q: "Explain both problems as oxidation and give two ways to prevent rusting.", m: 3, type: "Effects", c: "effects", hint: "Air and moisture.", points: [{ p: "Rusting: iron oxidised by oxygen and moisture to hydrated iron oxide", m: 1, k: ["oxygen", "moisture", "rust"] }, { p: "Prevent: painting/oiling/galvanising", m: 1, k: ["paint", "galvanis", "oil"] }, { p: "Stale chips: rancidity — oxidation of fats/oils", m: 1, k: ["rancid", "fats", "oils"] }], structure: ["Rust, prevention, rancidity."], model: "<p><b>Rusting</b> is the oxidation of iron by oxygen in the presence of moisture, forming reddish-brown hydrated iron oxide; salty sea air speeds it up. Prevent it by <b>painting, oiling or greasing</b>, or by <b>galvanising</b> (coating with zinc).</p><p>Stale chips are due to <b>rancidity</b>: the fats and oils in them are oxidised by air, changing smell and taste.</p>" },
        { q: "How do manufacturers keep chips fresh in sealed packets?", m: 1, type: "Prevention", c: "effects", hint: "Inert gas.", points: [{ p: "Flush packets with nitrogen / add antioxidants", m: 1, k: ["nitrogen", "antioxidant"] }], structure: ["One line."], model: "<p>They fill the packets with <b>nitrogen</b> (an unreactive gas that keeps oxygen out) and may add <b>antioxidants</b>.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "combo", q: "CaO + H₂O → Ca(OH)₂ is an example of:", o: ["Combination reaction", "Decomposition reaction", "Displacement reaction", "Double displacement"], a: 0, hint: "One product.", why: "<b>Combination</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "obs", q: "Which is NOT a sign of a chemical reaction?", o: ["Dissolving sugar in water", "Change in colour", "Evolution of gas", "Formation of precipitate"], a: 0, hint: "Physical change.", why: "<b>Dissolving sugar</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "double", q: "The white precipitate formed by Na₂SO₄ and BaCl₂ is:", o: ["BaSO₄", "NaCl", "BaCl₂", "Na₂SO₄"], a: 0, hint: "Insoluble.", why: "<b>BaSO₄</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "decomp", q: "2AgCl → 2Ag + Cl₂ in sunlight is a:", o: ["Photolytic decomposition", "Thermal decomposition", "Combination", "Displacement"], a: 0, hint: "Light.", why: "<b>Photolytic</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "redox", q: "In CuO + H₂ → Cu + H₂O, the substance oxidised is:", o: ["H₂", "CuO", "Cu", "H₂O"], a: 0, hint: "Gains oxygen.", why: "<b>H₂</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "eqn", q: "The balanced form of Al + O₂ → Al₂O₃ is:", o: ["4Al + 3O₂ → 2Al₂O₃", "2Al + 3O₂ → Al₂O₃", "Al + O₂ → Al₂O₃", "3Al + 4O₂ → 2Al₂O₃"], a: 0, hint: "Count O.", why: "<b>4Al + 3O₂ → 2Al₂O₃</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "disp", q: "Which reaction will NOT occur?", o: ["Cu + FeSO₄ → CuSO₄ + Fe", "Zn + CuSO₄ → ZnSO₄ + Cu", "Fe + CuSO₄ → FeSO₄ + Cu", "Pb + CuCl₂ → PbCl₂ + Cu"], a: 0, hint: "Cu is less reactive.", why: "Copper cannot displace iron." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "decomp", q: "In electrolysis of water, if 40 mL of hydrogen is collected, the oxygen collected is:", o: ["20 mL", "40 mL", "80 mL", "10 mL"], a: 0, hint: "2 : 1.", why: "<b>20 mL</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "eqn", q: "A chemical equation must be balanced.", r: "Mass can neither be created nor destroyed in a chemical reaction.", a: 0, hint: "Conservation.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "disp", q: "Zinc displaces copper from copper sulphate solution.", r: "Zinc is more reactive than copper.", a: 0, hint: "Reactivity.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "decomp", q: "Decomposition reactions usually release heat.", r: "Breaking a compound into simpler substances needs energy.", a: 3, hint: "Endothermic.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "combo", q: "Respiration is an exothermic process.", a: true, hint: "Energy released.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "effects", q: "Rusting of iron needs only dry air.", a: false, hint: "Moisture.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "redox", q: "Loss of hydrogen is oxidation.", a: true, hint: "Definition.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "decomp", q: "Match the reaction with its type.", pairs: [["CaCO₃ → CaO + CO₂", "Thermal decomposition"], ["2H₂O → 2H₂ + O₂", "Electrolytic decomposition"], ["2AgBr → 2Ag + Br₂", "Photolytic decomposition"], ["C + O₂ → CO₂", "Combination"]], hint: "Energy source.", why: "Standard types." },
    { id: "q16", t: "match", d: "M", m: 4, c: "double", q: "Match the reaction with its observation.", pairs: [["Na₂SO₄ + BaCl₂", "White precipitate"], ["Pb(NO₃)₂ + KI", "Yellow precipitate"], ["Fe + CuSO₄", "Blue solution turns light green"], ["Zn + dilute H₂SO₄", "Bubbles of hydrogen"]], hint: "Observations.", why: "Standard observations." },
    { id: "q17", t: "match", d: "M", m: 4, c: "effects", q: "Match the metal or food with what happens.", pairs: [["Iron", "Reddish-brown rust"], ["Silver", "Black coating"], ["Copper", "Green coating"], ["Fried snacks", "Rancidity"]], hint: "Oxidation effects.", why: "Standard effects." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "eqn", q: "The state symbol for a substance dissolved in water is ______.", acc: ["(aq)", "aq"], hint: "Aqueous.", why: "<b>(aq)</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "eqn", q: "In 3Fe + 4H₂O → Fe₃O₄ + 4H₂, the number of hydrogen atoms on each side is ______.", acc: ["8", "eight"], hint: "4 × 2.", why: "<b>8</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "effects", q: "Coating iron with zinc to prevent rusting is called ______.", acc: ["galvanisation", "galvanization", "galvanising", "galvanizing"], hint: "Zinc.", why: "<b>Galvanisation</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "eqn", q: "When balanced, NaOH + H₂SO₄ → Na₂SO₄ + H₂O has ______ molecules of water.", acc: ["2", "two"], hint: "2NaOH.", why: "<b>2</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "double", q: "What is a reaction that forms an insoluble solid called?", acc: ["precipitation reaction", "precipitation"], hint: "Precipitate.", why: "<b>Precipitation</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "redox", q: "What is the substance that gets reduced in a redox reaction called?", acc: ["oxidising agent", "oxidizing agent"], hint: "It oxidises the other.", why: "<b>Oxidising agent</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "decomp", q: "Give one example each of thermal, electrolytic and photolytic decomposition with balanced equations.", hint: "Heat, electricity, light.", why: "", points: [{ p: "Thermal: CaCO₃ → CaO + CO₂", m: 1, k: ["caco₃", "caco3"] }, { p: "Electrolytic: 2H₂O → 2H₂ + O₂", m: 1, k: ["2h₂o", "2h2o"] }, { p: "Photolytic: 2AgCl → 2Ag + Cl₂", m: 1, k: ["2agcl", "agbr"] }], model: "<p><b>Thermal</b>: CaCO₃(s) → CaO(s) + CO₂(g) on heating. <b>Electrolytic</b>: 2H₂O(l) → 2H₂(g) + O₂(g) when electric current is passed.</p><p><b>Photolytic</b>: 2AgCl(s) → 2Ag(s) + Cl₂(g) in sunlight (white silver chloride turns grey).</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "redox", q: "In ZnO + C → Zn + CO, identify the substances oxidised and reduced, and the oxidising and reducing agents.", hint: "Who gains oxygen?", why: "", points: [{ p: "C gains oxygen ⇒ oxidised", m: 1, k: ["c oxidised", "carbon"] }, { p: "ZnO loses oxygen ⇒ reduced", m: 1, k: ["zno reduced", "zno"] }, { p: "Oxidising agent ZnO; reducing agent C", m: 1, k: ["oxidising agent", "reducing agent"] }], model: "<p>Carbon <b>gains oxygen</b> (C → CO), so it is <b>oxidised</b>. Zinc oxide <b>loses oxygen</b> (ZnO → Zn), so it is <b>reduced</b>.</p><p>ZnO, which is reduced, is the <b>oxidising agent</b>; C, which is oxidised, is the <b>reducing agent</b>.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "disp", q: "Distinguish displacement and double displacement reactions with one balanced example each, and state an observation for each.", hint: "Single vs double swap.", why: "", points: [{ p: "Displacement: more reactive element replaces less reactive", m: 1, k: ["more reactive"] }, { p: "Fe + CuSO₄ → FeSO₄ + Cu; blue → light green", m: 1, k: ["feso₄", "green"] }, { p: "Double displacement: exchange of ions", m: 1, k: ["exchange", "ions"] }, { p: "Na₂SO₄ + BaCl₂ → BaSO₄ + 2NaCl; white precipitate", m: 1, k: ["baso₄", "white"] }], model: "<p>In a <b>displacement</b> reaction a more reactive element displaces a less reactive one from its compound: <b>Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)</b>; the blue solution turns <b>light green</b> and brown copper coats the iron.</p><p>In a <b>double displacement</b> reaction two compounds <b>exchange ions</b>: <b>Na₂SO₄(aq) + BaCl₂(aq) → BaSO₄(s) + 2NaCl(aq)</b>; a <b>white precipitate</b> of barium sulphate forms.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "eqn", q: "Balance these and add state symbols: (a) Fe + H₂O(steam) → Fe₃O₄ + H₂; (b) BaCl₂ + K₂SO₄ → BaSO₄ + KCl. Show the atom count for (a).", hint: "Coefficients only.", why: "", points: [{ p: "(a) 3Fe(s) + 4H₂O(g) → Fe₃O₄(s) + 4H₂(g)", m: 1, k: ["3fe", "4h₂o", "4h2o"] }, { p: "(a) Fe 3 = 3, H 8 = 8, O 4 = 4", m: 1, k: ["8", "4"] }, { p: "(b) BaCl₂(aq) + K₂SO₄(aq) → BaSO₄(s) + 2KCl(aq)", m: 1, k: ["2kcl"] }, { p: "BaSO₄ marked (s) as precipitate", m: 1, k: ["(s)", "precipitate"] }], model: "<p>(a) <b>3Fe(s) + 4H₂O(g) → Fe₃O₄(s) + 4H₂(g)</b>. Count: Fe 3 = 3; H 8 = 8; O 4 = 4 ✓.</p><p>(b) <b>BaCl₂(aq) + K₂SO₄(aq) → BaSO₄(s) + 2KCl(aq)</b>. Ba 1 = 1, Cl 2 = 2, K 2 = 2, S 1 = 1, O 4 = 4 ✓; BaSO₄ is an insoluble <b>precipitate</b>, hence (s).</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "effects", q: "(a) Define oxidation and reduction with one redox example. (b) What is corrosion? Describe the corrosion of iron, silver and copper and two harmful effects. (c) What is rancidity and how is it prevented?", hint: "Daily-life redox.", why: "", points: [{ p: "(a) Oxidation: gain O/loss H; reduction: loss O/gain H", m: 1, k: ["gain of oxygen", "loss of oxygen"] }, { p: "(a) CuO + H₂ → Cu + H₂O with roles", m: 1, k: ["cuo", "h₂", "h2"] }, { p: "(b) Corrosion: metal attacked by air, moisture, acids", m: 1, k: ["moisture", "air"] }, { p: "(b) Iron rust brown; silver black; copper green; damages bridges, cars", m: 1, k: ["black", "green", "bridges"] }, { p: "(c) Rancidity: oxidation of fats/oils, bad smell/taste", m: 1, k: ["fats", "oils", "smell"] }, { p: "(c) Antioxidants, airtight containers, nitrogen, refrigeration", m: 1, k: ["antioxidant", "nitrogen", "airtight"] }], model: "<p>(a) <b>Oxidation</b> is the gain of oxygen or loss of hydrogen; <b>reduction</b> is the loss of oxygen or gain of hydrogen. In <b>CuO + H₂ → Cu + H₂O</b>, CuO is reduced to copper and H₂ is oxidised to water.</p><p>(b) <b>Corrosion</b> is the slow attack of a metal by air, moisture or chemicals around it. Iron forms reddish-brown <b>rust</b>; silver gets a <b>black</b> coating; copper gets a <b>green</b> coating. Corrosion weakens <b>bridges, railings, car bodies and ships</b>, causing huge repair costs and safety risks.</p><p>(c) <b>Rancidity</b> is the oxidation of fats and oils in food, giving a bad smell and taste. It is prevented by adding <b>antioxidants</b>, storing food in <b>airtight containers</b>, <b>refrigeration</b>, and flushing packets with <b>nitrogen</b>.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "effects", q: "A bridge near the sea rusts faster than one in a dry region. The main reason is:", o: ["More moisture and salt speed up corrosion", "The sun is brighter", "Iron becomes lighter", "Rust needs no oxygen"], a: 0, hint: "Moisture.", why: "<b>Moisture and salt</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "disp", q: "A farmer stores copper sulphate solution for spraying crops. The safest container to use is:", o: ["A plastic or copper vessel", "An iron bucket", "A zinc bucket", "A galvanised drum"], a: 0, hint: "No displacement.", why: "Iron and zinc would displace copper." },
    { id: "q31", t: "case", d: "E", m: 1, c: "combo", passage: "A student heats copper powder in an open china dish; it turns black.", q: "The black substance is:", o: ["Copper oxide", "Copper sulphate", "Carbon", "Copper carbonate"], a: 0, hint: "Reacts with air.", why: "<b>CuO</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "redox", passage: "Same experiment.", q: "Copper in this reaction is:", o: ["Oxidised", "Reduced", "Neither", "Decomposed"], a: 0, hint: "Gains oxygen.", why: "<b>Oxidised</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "redox", passage: "Hydrogen is then passed over the hot black powder and it turns brown again.", q: "The reaction is:", o: ["CuO + H₂ → Cu + H₂O", "Cu + H₂ → CuH₂", "CuO → Cu + O₂", "Cu + H₂O → CuO + H₂"], a: 0, hint: "Reduction of CuO.", why: "<b>CuO + H₂ → Cu + H₂O</b>." }
  ],
  find: {
    mcq: [
      { s: "Bubbles, warmth and a new substance.", o: ["Signs of a chemical reaction", "Physical change", "Balancing", "Rancidity"], a: 0, c: "obs", d: "E", why: "<b>Signs</b>." },
      { s: "Magnesium burns with a dazzling white flame.", o: ["Observable chemical change", "Dissolving", "Melting", "Evaporation"], a: 0, c: "obs", d: "M", why: "<b>Chemical change</b>." },
      { s: "Same atoms on both sides of the arrow.", o: ["Balanced equation", "Skeletal equation", "Precipitate", "Redox"], a: 0, c: "eqn", d: "E", why: "<b>Balanced</b>." },
      { s: "Change coefficients, never subscripts.", o: ["Rule for balancing", "Rule for redox", "Corrosion", "Displacement"], a: 0, c: "eqn", d: "M", why: "<b>Balancing</b>." },
      { s: "Quicklime + water get hot.", o: ["Exothermic combination", "Thermal decomposition", "Displacement", "Precipitation"], a: 0, c: "combo", d: "C", why: "<b>Combination</b>." },
      { s: "One substance splits into simpler ones.", o: ["Decomposition", "Combination", "Displacement", "Rancidity"], a: 0, c: "decomp", d: "C", why: "<b>Decomposition</b>." },
      { s: "Silver chloride turns grey in sunlight.", o: ["Photolytic decomposition", "Electrolysis", "Combination", "Corrosion"], a: 0, c: "decomp", d: "M", why: "<b>Photolytic</b>." },
      { s: "Two volumes of hydrogen per volume of oxygen.", o: ["Electrolysis of water", "Burning magnesium", "Rusting", "Displacement"], a: 0, c: "decomp", d: "E", why: "<b>Electrolysis</b>." },
      { s: "Iron nail turns brown in blue solution.", o: ["Displacement reaction", "Double displacement", "Decomposition", "Combination"], a: 0, c: "disp", d: "M", why: "<b>Displacement</b>." },
      { s: "Zinc pushes copper out of its salt.", o: ["More reactive displaces less reactive", "Precipitation", "Rancidity", "Photolysis"], a: 0, c: "disp", d: "E", why: "<b>Displacement</b>." },
      { s: "Two solutions mix; white solid forms.", o: ["Double displacement (precipitation)", "Displacement", "Combination", "Decomposition"], a: 0, c: "double", d: "M", why: "<b>Precipitation</b>." },
      { s: "Acid and base exchange partners.", o: ["Double displacement (neutralisation)", "Combination", "Photolysis", "Corrosion"], a: 0, c: "double", d: "E", why: "<b>Double displacement</b>." },
      { s: "CuO loses oxygen; H₂ gains it.", o: ["Redox reaction", "Combination only", "Decomposition only", "Precipitation"], a: 0, c: "redox", d: "M", why: "<b>Redox</b>." },
      { s: "Substance oxidised gives away its partner.", o: ["Reducing agent", "Oxidising agent", "Catalyst", "Precipitate"], a: 0, c: "redox", d: "C", why: "<b>Reducing agent</b>." },
      { s: "Gates turn reddish-brown near the sea.", o: ["Corrosion (rusting)", "Rancidity", "Photolysis", "Neutralisation"], a: 0, c: "effects", d: "M", why: "<b>Corrosion</b>." },
      { s: "Oily snacks smell bad after days.", o: ["Rancidity", "Corrosion", "Electrolysis", "Displacement"], a: 0, c: "effects", d: "E", why: "<b>Rancidity</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Conservation of mass.", "Writing and balancing chemical equations", "eqn"], ["Quicklime + water.", "Combination reactions", "combo"], ["2H₂O → 2H₂ + O₂.", "Decomposition reactions", "decomp"], ["Fe + CuSO₄.", "Displacement reactions", "disp"], ["White BaSO₄.", "Double displacement and precipitation", "double"], ["Nitrogen-filled chip packets.", "Corrosion and rancidity", "effects"]] }
    ],
    wrong: [
      { stmts: ["2Mg + O₂ → 2MgO is balanced.", "3Fe + 4H₂O → Fe₃O₄ + 4H₂ is balanced.", "Al + O₂ → Al₂O₃ is balanced.", "2H₂ + O₂ → 2H₂O is balanced."], a: 2, c: "eqn", why: "It should be <b>4Al + 3O₂ → 2Al₂O₃</b>." },
      { stmts: ["CaCO₃ → CaO + CO₂ is thermal decomposition.", "2AgCl → 2Ag + Cl₂ is photolytic.", "Electrolysis of water gives O₂ and H₂ in 2 : 1.", "Decomposition needs energy."], a: 2, c: "decomp", why: "H₂ : O₂ is <b>2 : 1</b>." },
      { stmts: ["Oxidation is gain of oxygen.", "Reduction is loss of oxygen.", "Gain of hydrogen is oxidation.", "Redox means both happen together."], a: 2, c: "redox", why: "Gain of hydrogen is <b>reduction</b>." }
    ],
    para: [
      { target: "Displacement reactions", c: "disp", sents: ["A student dropped zinc granules into blue copper sulphate solution.", "The blue colour faded and reddish copper appeared on the zinc.", "The lab had big windows.", "Lunch was at one."], a: 1, why: "<b>Displacement</b>." },
      { target: "Decomposition reactions", c: "decomp", sents: ["A lime kiln worker heated limestone.", "It broke down into quicklime and carbon dioxide gas.", "The kiln was old.", "Birds sat on the roof."], a: 1, why: "<b>Thermal decomposition</b>." },
      { target: "Corrosion and rancidity", c: "effects", sents: ["A family left a bag of namkeen open for a week.", "It began to smell and taste bad because the oils were oxidised.", "The kitchen was blue.", "Guests came on Sunday."], a: 1, why: "<b>Rancidity</b>." }
    ],
    explain: [
      { s: "Equations are balanced before use.", o: ["Atoms are neither created nor destroyed", "To make them shorter", "To add colour", "To show heat"], a: 0, c: "eqn", why: "<b>Conservation of mass</b>." },
      { s: "Copper cannot displace iron from FeSO₄.", o: ["Copper is less reactive than iron", "Copper is heavier", "FeSO₄ is insoluble", "Iron is a gas"], a: 0, c: "disp", why: "<b>Less reactive</b>." },
      { s: "A whitewashed wall turns shiny.", o: ["CaCO₃ forms from Ca(OH)₂ and CO₂", "Paint evaporates", "Water freezes", "Iron rusts"], a: 0, c: "combo", why: "<b>CaCO₃ layer</b>." },
      { s: "Painting iron stops rusting.", o: ["Paint keeps out air and moisture", "Paint adds iron", "Paint reduces rust", "Paint is an acid"], a: 0, c: "effects", why: "<b>Barrier</b>." }
    ]
  }
});
