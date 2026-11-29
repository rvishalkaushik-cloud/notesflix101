/* Revision Arena · Class X Science · Chapter 2 · Acids, Bases and Salts (rationalised syllabus). Original cases; every equation balanced. Textbook-safe examples only. */
NFArena.register({
  id: "sci10-ch2", cls: "X", subject: "Science", unit: "Chemistry · Chapter", num: "2",
  title: "Acids, Bases and Salts",
  tagline: "Indicators, reactions of acids and bases, H⁺ and OH⁻ ions in water, the pH scale and its importance, and everyday salts — common salt, bleaching powder, baking soda, washing soda and plaster of Paris.",
  notesLink: "../#sci10-ch2",
  concepts: {
    ind: { n: "Acid–base indicators", s: "ind" },
    react: { n: "Reactions of acids and bases", s: "ind" },
    ions: { n: "Acids and bases in water (H⁺ and OH⁻)", s: "ph" },
    ph: { n: "pH scale and its importance", s: "ph" },
    salt: { n: "Salts and their pH", s: "salts" },
    nacl: { n: "Common salt, chlor-alkali process and bleaching powder", s: "salts" },
    soda: { n: "Baking soda, washing soda and water of crystallisation", s: "use" },
    pop: { n: "Plaster of Paris", s: "use" }
  },
  overview: {
    text: "<b>Acids</b> taste sour, turn blue litmus red and give <b>H⁺ (H₃O⁺) ions</b> in water; <b>bases</b> taste bitter, feel soapy, turn red litmus blue and those soluble in water (<b>alkalis</b>) give <b>OH⁻ ions</b>. Acids react with metals (H₂), carbonates (CO₂) and bases (<b>neutralisation</b>: salt + water). The <b>pH scale</b> (0–14) measures how acidic or basic a solution is: 7 neutral, below 7 acidic, above 7 basic. <b>Salts</b> such as common salt, bleaching powder, baking soda, washing soda and plaster of Paris are made from acids and bases and have many uses.",
    points: [
      "Phenolphthalein: colourless in acid, pink in base. Methyl orange: red in acid, yellow in base.",
      "Acid + metal carbonate → salt + water + CO₂ (turns lime water milky).",
      "Always add acid to water, slowly, with stirring.",
      "Tooth decay starts when mouth pH falls below about 5.5."
    ],
    map: {
      center: "Acids & bases",
      branches: [
        { t: "Indicators", c: ["Litmus", "Turmeric", "Phenolphthalein", "Olfactory"] },
        { t: "Reactions", c: ["+ metal → H₂", "+ carbonate → CO₂", "Neutralisation", "Oxides"] },
        { t: "pH", c: ["0–14", "Digestion", "Tooth decay", "Stings, soil"] },
        { t: "Salts", c: ["Chlor-alkali", "Bleaching powder", "Baking/washing soda", "POP"] }
      ]
    }
  },
  sections: [
    {
      id: "ind", title: "Indicators and reactions", sub: "How acids and bases behave", icon: "🧪", color: "#2F6BFF",
      quick: [
        "<b>Indicators</b> change colour with acids or bases. <b>Litmus</b> (from lichen): acid turns blue litmus red; base turns red litmus blue. <b>Turmeric</b> turns reddish-brown with bases.",
        "Synthetic indicators: <b>phenolphthalein</b> — colourless in acid, <b>pink</b> in base; <b>methyl orange</b> — <b>red</b> in acid, <b>yellow</b> in base. <b>Olfactory indicators</b> (onion, vanilla, clove) lose their smell in a basic solution.",
        "<b>Acid + metal → salt + hydrogen</b>: Zn + H₂SO₄ → ZnSO₄ + H₂ (the gas burns with a pop). Some bases also react with zinc: 2NaOH + Zn → Na₂ZnO₂ + H₂ (sodium zincate).",
        "<b>Acid + metal carbonate/hydrogencarbonate → salt + water + CO₂</b>: Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂; NaHCO₃ + HCl → NaCl + H₂O + CO₂. CO₂ turns lime water milky: Ca(OH)₂ + CO₂ → CaCO₃ + H₂O; excess CO₂ clears it again by forming soluble Ca(HCO₃)₂.",
        "<b>Neutralisation</b>: acid + base → salt + water: NaOH + HCl → NaCl + H₂O.",
        "<b>Metal oxides are basic</b>: CuO + 2HCl → CuCl₂ + H₂O (solution turns blue-green). <b>Non-metal oxides are acidic</b>: Ca(OH)₂ + CO₂ → CaCO₃ + H₂O."
      ],
      cards: [
        { t: "Indicator hook", tag: "hook", b: "<p><b>“Phenol goes pink for bases; methyl orange goes red for acids.”</b></p>" }
      ],
      exam: ["Write equations for acid + metal and acid + carbonate.", "Why are metal oxides called basic oxides?"]
    },
    {
      id: "ph", title: "Ions in water and pH", sub: "Measuring strength", icon: "🌡️", color: "#12B5A6",
      quick: [
        "Acids give <b>H⁺ ions</b> in water, which join water to form <b>hydronium ions</b>: HCl + H₂O → H₃O⁺ + Cl⁻. Bases soluble in water (<b>alkalis</b>) give <b>OH⁻</b>: NaOH → Na⁺ + OH⁻.",
        "Acid solutions conduct electricity because they contain ions; glucose or alcohol solutions do not, so not every hydrogen compound is an acid. Dry HCl gas does not change dry litmus — ions form only in water.",
        "Mixing an acid or a base with water is <b>exothermic</b>. <b>Always add acid to water</b> slowly with stirring, never water to concentrated acid, which can splash and burn.",
        "<b>pH scale</b> 0–14: pH 7 neutral; below 7 acidic (lower = more acidic, more H⁺); above 7 basic (higher = more OH⁻). <b>Universal indicator</b> shows different colours across the scale. <b>Strong acids</b> give more H⁺ ions than weak acids of the same concentration.",
        "Our body works in a narrow pH range (about 7.0–7.8). The stomach makes HCl for digestion; too much causes acidity, relieved by <b>antacids</b> such as milk of magnesia (Mg(OH)₂). Tooth enamel corrodes when mouth pH falls <b>below 5.5</b>; basic toothpaste helps.",
        "A bee or nettle sting injects methanoic acid; a mild base such as baking soda soothes it. Plants need soil of a suitable pH; rain with pH below 5.6 is <b>acid rain</b>, harmful to aquatic life."
      ],
      cards: [
        { t: "pH hook", tag: "hook", b: "<p><b>“Below 7 sour, above 7 soapy, at 7 just water.”</b></p>" }
      ],
      exam: ["Explain why HCl solution conducts but glucose solution does not.", "Give two uses of pH in daily life."]
    },
    {
      id: "salts", title: "Salts and common salt", sub: "Families and the chlor-alkali process", icon: "🧂", color: "#FF8A1F",
      quick: [
        "A <b>salt</b> forms when an acid reacts with a base. Salts with the same positive or negative radical form a <b>family</b>: NaCl and Na₂SO₄ (sodium family); NaCl and KCl (chloride family).",
        "<b>pH of salts</b>: strong acid + strong base → <b>neutral</b> salt (NaCl, pH 7); strong acid + weak base → <b>acidic</b> salt (NH₄Cl); weak acid + strong base → <b>basic</b> salt (Na₂CO₃, CH₃COONa).",
        "<b>Common salt (NaCl)</b> comes from seawater by evaporation and from deposits of <b>rock salt</b>. It is a raw material for many chemicals.",
        "<b>Chlor-alkali process</b>: electricity through brine: <b>2NaCl(aq) + 2H₂O(l) → 2NaOH(aq) + Cl₂(g) + H₂(g)</b>. Chlorine forms at the anode, hydrogen at the cathode, and NaOH near the cathode.",
        "Uses: NaOH — soaps, detergents, paper, degreasing metals; Cl₂ — water treatment, PVC, disinfectants; H₂ — fuels, margarine, ammonia for fertilisers.",
        "<b>Bleaching powder</b>: Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O. Used to bleach cotton and linen and wood pulp, as an oxidising agent, and to <b>disinfect drinking water</b>."
      ],
      cards: [
        { t: "Chlor-alkali hook", tag: "hook", b: "<p><b>“Brine in; chlorine, alkali and hydrogen out.”</b></p>" }
      ],
      exam: ["Write the chlor-alkali equation and name the products.", "Predict whether a salt is acidic, basic or neutral."]
    },
    {
      id: "use", title: "Sodas and plaster of Paris", sub: "Salts at home and in industry", icon: "🍞", color: "#7B4DFF",
      quick: [
        "<b>Baking soda (NaHCO₃)</b>: NaCl + H₂O + CO₂ + NH₃ → NH₄Cl + NaHCO₃. On heating, <b>2NaHCO₃ → Na₂CO₃ + H₂O + CO₂</b>; the CO₂ makes cakes rise. <b>Baking powder</b> = baking soda + a mild acid (tartaric acid), so no bitter taste remains.",
        "Baking soda is also an <b>antacid</b> and is used in soda-acid fire extinguishers.",
        "<b>Washing soda (Na₂CO₃·10H₂O)</b>: made by recrystallising sodium carbonate: Na₂CO₃ + 10H₂O → Na₂CO₃·10H₂O. Uses: glass, soap and paper industries, household cleaning, and removing permanent hardness of water.",
        "<b>Water of crystallisation</b>: fixed water molecules in a salt crystal. Blue copper sulphate CuSO₄·5H₂O turns <b>white</b> on heating as water is lost, and blue again when water is added. Gypsum is CaSO₄·2H₂O.",
        "<b>Plaster of Paris</b>: heating gypsum at 373 K gives <b>CaSO₄·½H₂O</b>: CaSO₄·2H₂O → CaSO₄·½H₂O + 1½H₂O. With water it sets back into hard gypsum.",
        "Uses of plaster of Paris: supporting fractured bones, making toys and decorative items, and smoothing walls. It must be stored in a moisture-proof container."
      ],
      cards: [
        { t: "Worked: water", tag: "numerical", b: "<p>In CuSO₄·5H₂O (≈ 250 g per formula mass), water = 5 × 18 = 90 ⇒ about <b>36%</b> by mass.</p>" }
      ],
      exam: ["Why is baking powder preferred over baking soda for cakes?", "How is plaster of Paris made and why must it be kept dry?"]
    }
  ],
  flashcards: [
    { k: "Indicator", c: "ind", q: "Colour of phenolphthalein in a base?", a: "Pink." },
    { k: "Indicator", c: "ind", q: "Colour of methyl orange in an acid?", a: "Red." },
    { k: "Indicator", c: "ind", q: "Name an olfactory indicator.", a: "Onion, vanilla or clove." },
    { k: "Reaction", c: "react", q: "Gas given off when an acid reacts with a carbonate?", a: "Carbon dioxide." },
    { k: "Reaction", c: "react", q: "Products of acid + base?", a: "Salt and water (neutralisation)." },
    { k: "Reaction", c: "react", q: "Nature of metal oxides?", a: "Basic." },
    { k: "Ions", c: "ions", q: "Ion formed when acids dissolve in water?", a: "H₃O⁺ (hydronium)." },
    { k: "Safety", c: "ions", q: "How should an acid be diluted?", a: "Add acid slowly to water with stirring." },
    { k: "pH", c: "ph", q: "pH of a neutral solution?", a: "7." },
    { k: "pH", c: "ph", q: "Below what mouth pH does tooth decay start?", a: "About 5.5." },
    { k: "pH", c: "ph", q: "Remedy for a bee sting?", a: "Baking soda (mild base)." },
    { k: "Salt", c: "salt", q: "pH nature of Na₂CO₃ solution?", a: "Basic." },
    { k: "Salt", c: "salt", q: "pH nature of NH₄Cl solution?", a: "Acidic." },
    { k: "Process", c: "nacl", q: "Products of the chlor-alkali process?", a: "NaOH, Cl₂ and H₂." },
    { k: "Salt", c: "nacl", q: "Formula of bleaching powder?", a: "CaOCl₂." },
    { k: "Soda", c: "soda", q: "Formula of washing soda?", a: "Na₂CO₃·10H₂O." },
    { k: "Soda", c: "soda", q: "What is baking powder?", a: "Baking soda + tartaric acid." },
    { k: "POP", c: "pop", q: "Formula of plaster of Paris?", a: "CaSO₄·½H₂O." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Three unlabelled bottles",
      text: "<p>A lab assistant has three bottles: distilled water, an acid and a base. Only red litmus paper is available.</p>",
      qs: [
        { q: "How can the base be identified?", m: 1, type: "Indicator", c: "ind", hint: "Red → blue.", points: [{ p: "Base turns red litmus blue", m: 1, k: ["blue"] }], structure: ["One line."], model: "<p>Dip red litmus in each: the <b>base turns it blue</b>.</p>" },
        { q: "How can the acid then be told apart from water?", m: 2, type: "Indicator", c: "ind", hint: "Use the blue paper.", points: [{ p: "Use the blue litmus just made", m: 1, k: ["blue litmus"] }, { p: "Acid turns it red; water leaves it blue", m: 1, k: ["red"] }], structure: ["Method, result."], model: "<p>Take the <b>blue litmus</b> formed with the base and dip it in the other two: the <b>acid turns it red</b>, while water leaves it blue.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Fizzing in the kitchen",
      text: "<p>A student adds lemon juice to a pinch of baking soda and sees fizzing. She passes the gas through lime water.</p>",
      qs: [
        { q: "Name the gas and the change in lime water.", m: 2, type: "Carbonate", c: "react", hint: "Milky.", points: [{ p: "Carbon dioxide", m: 1, k: ["carbon dioxide", "co₂", "co2"] }, { p: "Lime water turns milky (CaCO₃ forms)", m: 1, k: ["milky", "caco₃", "caco3"] }], structure: ["Gas, test."], model: "<p><b>Carbon dioxide</b>. It turns lime water <b>milky</b>: Ca(OH)₂ + CO₂ → CaCO₃ + H₂O.</p>" },
        { q: "Write the general equation for this type of reaction.", m: 1, type: "General", c: "react", hint: "Acid + hydrogencarbonate.", points: [{ p: "Acid + metal hydrogencarbonate → salt + water + CO₂", m: 1, k: ["salt + water", "co₂"] }], structure: ["One line."], model: "<p><b>Acid + metal hydrogencarbonate → salt + water + carbon dioxide</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Sweets and toothache",
      text: "<p>A dentist tells a child who eats many sweets that bacteria in the mouth produce acids after meals.</p>",
      qs: [
        { q: "Explain how this leads to tooth decay.", m: 2, type: "pH", c: "ph", hint: "5.5.", points: [{ p: "Bacteria break down sugar to acids; mouth pH falls", m: 1, k: ["sugar", "acid", "falls"] }, { p: "Below pH 5.5, enamel (calcium phosphate) corrodes", m: 1, k: ["5.5", "enamel"] }], structure: ["Cause, effect."], model: "<p>Bacteria break down sugar left in the mouth to form <b>acids</b>, lowering the mouth's pH. When it falls <b>below about 5.5</b>, tooth <b>enamel</b> (calcium hydroxyapatite) starts to corrode.</p>" },
        { q: "How does brushing with toothpaste help?", m: 2, type: "Prevention", c: "ph", hint: "Basic.", points: [{ p: "Toothpastes are basic", m: 1, k: ["basic"] }, { p: "Neutralise excess acid and remove food", m: 1, k: ["neutralis", "neutraliz"] }], structure: ["Nature, effect."], model: "<p>Toothpastes are generally <b>basic</b>, so they <b>neutralise</b> the excess acid and also remove food particles.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "A salt factory",
      text: "<p>A factory passes electricity through brine (concentrated NaCl solution) to make three useful products.</p>",
      qs: [
        { q: "Write the balanced equation and name the process.", m: 2, type: "Chlor-alkali", c: "nacl", hint: "Brine.", points: [{ p: "2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂", m: 1, k: ["2naoh", "cl₂", "cl2"] }, { p: "Chlor-alkali process", m: 1, k: ["chlor-alkali", "chlor alkali"] }], structure: ["Equation, name."], model: "<p><b>2NaCl(aq) + 2H₂O(l) → 2NaOH(aq) + Cl₂(g) + H₂(g)</b> — the <b>chlor-alkali process</b> (chlorine + alkali).</p>" },
        { q: "Which product is used to make bleaching powder, and how?", m: 2, type: "Bleaching powder", c: "nacl", hint: "Slaked lime.", points: [{ p: "Chlorine", m: 1, k: ["chlorine", "cl₂"] }, { p: "Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O", m: 1, k: ["caocl₂", "caocl2"] }], structure: ["Product, equation."], model: "<p><b>Chlorine</b>, passed over dry slaked lime: <b>Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "A broken arm and a cake",
      text: "<p>A doctor sets a child's broken arm in a white cast that hardens after wetting. At home, her mother uses baking powder to make a soft cake.</p>",
      qs: [
        { q: "Name the substance in the cast, how it is made, and why it hardens.", m: 3, type: "POP", c: "pop", hint: "Gypsum at 373 K.", points: [{ p: "Plaster of Paris, CaSO₄·½H₂O", m: 1, k: ["plaster of paris", "caso₄·½h₂o"] }, { p: "Heating gypsum at 373 K", m: 1, k: ["gypsum", "373"] }, { p: "Takes up water and sets back to gypsum CaSO₄·2H₂O", m: 1, k: ["water", "gypsum", "2h₂o"] }], structure: ["Name, preparation, setting."], model: "<p>The cast is <b>plaster of Paris, CaSO₄·½H₂O</b>. It is made by heating <b>gypsum (CaSO₄·2H₂O) at 373 K</b>. On mixing with water it <b>takes up water and sets</b> into a hard mass of gypsum.</p>" },
        { q: "Why does baking powder make the cake soft without a bitter taste?", m: 1, type: "Baking powder", c: "soda", hint: "Tartaric acid.", points: [{ p: "CO₂ makes it rise; tartaric acid neutralises the Na₂CO₃ formed", m: 1, k: ["co₂", "tartaric", "neutralis"] }], structure: ["One line."], model: "<p>On heating, it releases <b>CO₂</b>, which makes the cake rise and soft; the <b>tartaric acid</b> neutralises the sodium carbonate that would otherwise taste bitter.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "ind", q: "Phenolphthalein in a basic solution is:", o: ["Pink", "Colourless", "Red", "Yellow"], a: 0, hint: "Bases.", why: "<b>Pink</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "ph", q: "A solution with pH 2 is:", o: ["Strongly acidic", "Neutral", "Weakly basic", "Strongly basic"], a: 0, hint: "Low pH.", why: "<b>Strongly acidic</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "soda", q: "The chemical formula of baking soda is:", o: ["NaHCO₃", "Na₂CO₃", "NaCl", "CaOCl₂"], a: 0, hint: "Hydrogencarbonate.", why: "<b>NaHCO₃</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "react", q: "When zinc reacts with sodium hydroxide, the products are:", o: ["Na₂ZnO₂ and H₂", "ZnO and Na", "NaCl and Zn", "Zn(OH)₂ only"], a: 0, hint: "Sodium zincate.", why: "<b>Sodium zincate + H₂</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "salt", q: "Which salt gives a basic solution in water?", o: ["Na₂CO₃", "NaCl", "NH₄Cl", "KNO₃"], a: 0, hint: "Weak acid + strong base.", why: "<b>Na₂CO₃</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "nacl", q: "In the chlor-alkali process, chlorine is formed at the:", o: ["Anode", "Cathode", "Both electrodes", "Neither electrode"], a: 0, hint: "Negative ions go there.", why: "<b>Anode</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "pop", q: "Plaster of Paris is obtained by heating gypsum at:", o: ["373 K", "273 K", "573 K", "1273 K"], a: 0, hint: "100 °C.", why: "<b>373 K</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "ions", q: "Dry HCl gas does not change the colour of dry blue litmus because:", o: ["H⁺ ions form only in the presence of water", "HCl is a base", "Litmus needs heat", "HCl is neutral"], a: 0, hint: "Ions need water.", why: "<b>No H⁺ without water</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "ions", q: "Water should never be added to concentrated acid.", r: "The process is highly exothermic and the mixture may splash.", a: 0, hint: "Safety.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "react", q: "Copper oxide dissolves in dilute hydrochloric acid.", r: "Metal oxides are basic and react with acids to form salt and water.", a: 0, hint: "Basic oxide.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "ions", q: "All compounds containing hydrogen are acids.", r: "Acids produce H⁺ ions in aqueous solution.", a: 3, hint: "Glucose.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "ph", q: "Lime water has a pH greater than 7.", a: true, hint: "Base.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "ind", q: "Turmeric turns reddish-brown in acids.", a: false, hint: "In bases.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "soda", q: "Blue copper sulphate crystals turn white on heating.", a: true, hint: "Lose water.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "soda", q: "Match the compound with its formula.", pairs: [["Baking soda", "NaHCO₃"], ["Washing soda", "Na₂CO₃·10H₂O"], ["Bleaching powder", "CaOCl₂"], ["Plaster of Paris", "CaSO₄·½H₂O"]], hint: "Formulae.", why: "Standard formulae." },
    { id: "q16", t: "match", d: "M", m: 4, c: "ind", q: "Match the indicator with its colour in a base.", pairs: [["Phenolphthalein", "Pink"], ["Methyl orange", "Yellow"], ["Red litmus", "Blue"], ["Turmeric", "Reddish-brown"]], hint: "Bases.", why: "Standard colours." },
    { id: "q17", t: "match", d: "M", m: 4, c: "nacl", q: "Match the substance with a use.", pairs: [["Bleaching powder", "Disinfecting drinking water"], ["Washing soda", "Removing permanent hardness of water"], ["Plaster of Paris", "Supporting fractured bones"], ["Baking soda", "Antacid"]], hint: "Uses.", why: "Standard uses." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "ph", q: "A neutral solution has a pH of ______.", acc: ["7", "seven"], hint: "Middle.", why: "<b>7</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "ions", q: "Acids form ______ ions when dissolved in water.", acc: ["h3o+", "h₃o⁺", "hydronium", "h+", "h⁺"], hint: "Hydronium.", why: "<b>H₃O⁺</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "soda", q: "The number of water molecules in one formula unit of washing soda is ______.", acc: ["10", "ten"], hint: "Decahydrate.", why: "<b>10</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "soda", q: "On heating, 2NaHCO₃ → Na₂CO₃ + H₂O + ______.", acc: ["co2", "co₂", "carbon dioxide"], hint: "Makes cakes rise.", why: "<b>CO₂</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "react", q: "Name the reaction between an acid and a base.", acc: ["neutralisation", "neutralization"], hint: "Salt + water.", why: "<b>Neutralisation</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "ph", q: "Name the acid injected by a bee sting.", acc: ["methanoic acid", "formic acid", "methanoic"], hint: "Simplest carboxylic acid.", why: "<b>Methanoic acid</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "react", q: "Write balanced equations for the reaction of dilute HCl with (a) zinc, (b) sodium carbonate, (c) sodium hydroxide.", hint: "Three reaction types.", why: "", points: [{ p: "Zn + 2HCl → ZnCl₂ + H₂", m: 1, k: ["zncl₂", "zncl2"] }, { p: "Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂", m: 1, k: ["2nacl", "co₂", "co2"] }, { p: "NaOH + HCl → NaCl + H₂O", m: 1, k: ["nacl + h₂o", "nacl + h2o"] }], model: "<p>(a) <b>Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g)</b>. (b) <b>Na₂CO₃(s) + 2HCl(aq) → 2NaCl(aq) + H₂O(l) + CO₂(g)</b>.</p><p>(c) <b>NaOH(aq) + HCl(aq) → NaCl(aq) + H₂O(l)</b> — neutralisation.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "salt", q: "Explain, with examples, why some salt solutions are acidic, some basic and some neutral.", hint: "Parent acid and base.", why: "", points: [{ p: "Strong acid + strong base → neutral (NaCl)", m: 1, k: ["nacl", "neutral"] }, { p: "Strong acid + weak base → acidic (NH₄Cl)", m: 1, k: ["nh₄cl", "nh4cl", "acidic"] }, { p: "Weak acid + strong base → basic (Na₂CO₃)", m: 1, k: ["na₂co₃", "na2co3", "basic"] }], model: "<p>The pH of a salt solution depends on the strength of the acid and base it came from. <b>Strong acid + strong base</b> gives a <b>neutral</b> salt such as NaCl (pH 7).</p><p><b>Strong acid + weak base</b> gives an <b>acidic</b> salt such as NH₄Cl (pH < 7). <b>Weak acid + strong base</b> gives a <b>basic</b> salt such as Na₂CO₃ or CH₃COONa (pH > 7).</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "nacl", q: "Describe the chlor-alkali process and give one use of each product.", hint: "Brine, electrodes.", why: "", points: [{ p: "Electricity through brine", m: 1, k: ["brine", "electric"] }, { p: "2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂", m: 1, k: ["2naoh", "cl₂", "cl2"] }, { p: "Cl₂ at anode, H₂ at cathode, NaOH near cathode", m: 1, k: ["anode", "cathode"] }, { p: "Uses: NaOH soaps; Cl₂ water treatment/PVC; H₂ fuel/ammonia", m: 1, k: ["soap", "pvc", "fuel", "ammonia"] }], model: "<p>Electricity is passed through <b>brine</b> (concentrated aqueous NaCl): <b>2NaCl(aq) + 2H₂O(l) → 2NaOH(aq) + Cl₂(g) + H₂(g)</b>. <b>Chlorine</b> is given off at the <b>anode</b>, <b>hydrogen</b> at the <b>cathode</b>, and <b>sodium hydroxide</b> solution forms near the cathode.</p><p>Uses: NaOH — <b>soaps and detergents</b>, paper; Cl₂ — <b>water treatment</b>, PVC, bleaching powder; H₂ — <b>fuels</b>, margarine, ammonia for fertilisers.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "pop", q: "What is water of crystallisation? Explain it with copper sulphate and gypsum, and show how gypsum gives plaster of Paris.", hint: "Hydrated salts.", why: "", points: [{ p: "Fixed number of water molecules in a crystal", m: 1, k: ["fixed", "water molecules"] }, { p: "CuSO₄·5H₂O blue → white on heating, blue again with water", m: 1, k: ["white", "5h₂o", "5h2o"] }, { p: "Gypsum CaSO₄·2H₂O", m: 1, k: ["2h₂o", "2h2o"] }, { p: "373 K: CaSO₄·2H₂O → CaSO₄·½H₂O + 1½H₂O", m: 1, k: ["373", "½h₂o"] }], model: "<p><b>Water of crystallisation</b> is the fixed number of water molecules present in one formula unit of a salt crystal. Blue copper sulphate is <b>CuSO₄·5H₂O</b>; on heating it loses this water and turns <b>white</b>, and becomes blue again when water is added.</p><p><b>Gypsum</b> is CaSO₄·2H₂O. Heating it at <b>373 K</b> gives plaster of Paris: <b>CaSO₄·2H₂O → CaSO₄·½H₂O + 1½H₂O</b>.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "ph", q: "(a) What is the pH scale? How does pH relate to H⁺ ion concentration? (b) Explain the role of pH in digestion, tooth decay and soil. (c) Why is a bee sting treated with baking soda, and what is acid rain?", hint: "0–14.", why: "", points: [{ p: "(a) Scale 0–14; 7 neutral, <7 acid, >7 base", m: 1, k: ["0", "14", "7"] }, { p: "(a) Higher H⁺ concentration → lower pH", m: 1, k: ["lower", "h⁺", "h+"] }, { p: "(b) Stomach HCl; excess relieved by antacids", m: 1, k: ["antacid", "hcl"] }, { p: "(b) Tooth decay below pH 5.5; soil pH for crops", m: 1, k: ["5.5", "soil"] }, { p: "(c) Methanoic acid neutralised by mild base", m: 1, k: ["methanoic", "neutralis"] }, { p: "(c) Acid rain pH < 5.6, harms aquatic life", m: 1, k: ["5.6", "acid rain"] }], model: "<p>(a) The <b>pH scale</b> runs from <b>0 to 14</b> and measures the H⁺ ion concentration of a solution. pH 7 is neutral, below 7 acidic and above 7 basic. The <b>higher the H⁺ concentration, the lower the pH</b>.</p><p>(b) <b>Digestion</b>: the stomach makes HCl; excess acid causes pain, relieved by <b>antacids</b> such as milk of magnesia. <b>Tooth decay</b> starts when mouth pH falls below <b>5.5</b>; basic toothpaste neutralises the acid. <b>Soil</b>: plants grow best in a particular pH range, so farmers test and correct soil pH.</p><p>(c) A bee sting injects <b>methanoic acid</b>; rubbing a mild base like <b>baking soda neutralises</b> it and eases pain. <b>Acid rain</b> has pH below <b>5.6</b>; when it flows into rivers it lowers their pH and makes survival of aquatic life difficult.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "ph", q: "A farmer finds his field soil is too acidic for his crop. He should add:", o: ["Quicklime or slaked lime", "Vinegar", "Lemon juice", "Dilute HCl"], a: 0, hint: "Base.", why: "<b>Lime</b> neutralises acidity." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "nacl", q: "A town's water supply needs disinfecting cheaply. The salt most suitable is:", o: ["Bleaching powder", "Baking soda", "Washing soda", "Plaster of Paris"], a: 0, hint: "Chlorine.", why: "<b>Bleaching powder</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "ph", passage: "A student tests four liquids with universal indicator: A pH 1, B pH 7, C pH 9, D pH 13.", q: "Which is neutral?", o: ["B", "A", "C", "D"], a: 0, hint: "pH 7.", why: "<b>B</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "ph", passage: "Same liquids.", q: "Which is most strongly basic?", o: ["D", "C", "B", "A"], a: 0, hint: "Highest pH.", why: "<b>D</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "ph", passage: "Same liquids.", q: "Which has the highest concentration of H⁺ ions?", o: ["A", "B", "C", "D"], a: 0, hint: "Lowest pH.", why: "<b>A</b>." }
  ],
  find: {
    mcq: [
      { s: "Blue paper turns red.", o: ["Acid–base indicator (litmus)", "pH scale", "Chlor-alkali", "POP"], a: 0, c: "ind", d: "E", why: "<b>Indicator</b>." },
      { s: "Onion smell vanishes in a base.", o: ["Olfactory indicator", "Neutralisation", "Water of crystallisation", "Bleaching"], a: 0, c: "ind", d: "M", why: "<b>Olfactory</b>." },
      { s: "Acid and base give salt and water.", o: ["Neutralisation", "Decomposition", "Chlor-alkali", "Setting of POP"], a: 0, c: "react", d: "E", why: "<b>Neutralisation</b>." },
      { s: "Fizzing gas turns lime water milky.", o: ["Acid + carbonate reaction", "Acid + metal", "pH change", "Bleaching"], a: 0, c: "react", d: "M", why: "<b>CO₂</b>." },
      { s: "CuO dissolves in acid.", o: ["Metal oxides are basic", "Non-metal oxides are acidic", "POP setting", "Chlor-alkali"], a: 0, c: "react", d: "C", why: "<b>Basic oxide</b>." },
      { s: "HCl gives H₃O⁺ in water.", o: ["Acids in water", "pH of salts", "Washing soda", "POP"], a: 0, c: "ions", d: "C", why: "<b>Ions</b>." },
      { s: "Add acid to water, never the reverse.", o: ["Safe dilution", "Neutralisation", "Chlor-alkali", "Crystallisation"], a: 0, c: "ions", d: "M", why: "<b>Dilution</b>." },
      { s: "Scale from 0 to 14.", o: ["pH scale", "Litmus", "Hardness", "Reactivity series"], a: 0, c: "ph", d: "E", why: "<b>pH</b>." },
      { s: "Enamel corrodes below 5.5.", o: ["pH and tooth decay", "Chlor-alkali", "POP", "Indicators"], a: 0, c: "ph", d: "M", why: "<b>Tooth decay</b>." },
      { s: "NH₄Cl solution is acidic.", o: ["pH of salts", "Indicator", "POP", "Baking soda"], a: 0, c: "salt", d: "E", why: "<b>Salt pH</b>." },
      { s: "NaCl and Na₂SO₄ belong together.", o: ["Family of salts", "pH scale", "Indicators", "Neutralisation"], a: 0, c: "salt", d: "M", why: "<b>Family</b>." },
      { s: "Brine gives NaOH, Cl₂, H₂.", o: ["Chlor-alkali process", "Solvay process", "POP making", "Neutralisation"], a: 0, c: "nacl", d: "E", why: "<b>Chlor-alkali</b>." },
      { s: "Chlorine passed over dry slaked lime.", o: ["Making bleaching powder", "Making POP", "Making baking soda", "Making washing soda"], a: 0, c: "nacl", d: "M", why: "<b>Bleaching powder</b>." },
      { s: "Blue crystals turn white on heating.", o: ["Loss of water of crystallisation", "Neutralisation", "Bleaching", "pH change"], a: 0, c: "soda", d: "C", why: "<b>Crystallisation water</b>." },
      { s: "Cake rises with a mild acid added.", o: ["Baking powder", "Washing soda", "POP", "Bleaching powder"], a: 0, c: "soda", d: "M", why: "<b>Baking powder</b>." },
      { s: "White cast sets hard on wetting.", o: ["Plaster of Paris", "Bleaching powder", "Washing soda", "Baking soda"], a: 0, c: "pop", d: "E", why: "<b>POP</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Phenolphthalein.", "Acid–base indicators", "ind"], ["H₃O⁺.", "Acids and bases in water (H⁺ and OH⁻)", "ions"], ["Tooth decay at 5.5.", "pH scale and its importance", "ph"], ["NH₄Cl is acidic.", "Salts and their pH", "salt"], ["CaOCl₂.", "Common salt, chlor-alkali process and bleaching powder", "nacl"], ["CaSO₄·½H₂O.", "Plaster of Paris", "pop"]] }
    ],
    wrong: [
      { stmts: ["Phenolphthalein is pink in bases.", "Methyl orange is red in acids.", "Turmeric turns red in acids.", "Litmus comes from lichen."], a: 2, c: "ind", why: "Turmeric changes colour in <b>bases</b>." },
      { stmts: ["pH 7 is neutral.", "Lower pH means more H⁺.", "pH 12 is acidic.", "Acid rain has pH below 5.6."], a: 2, c: "ph", why: "pH 12 is <b>basic</b>." },
      { stmts: ["Baking soda is NaHCO₃.", "Washing soda is Na₂CO₃·10H₂O.", "Plaster of Paris is CaSO₄·2H₂O.", "Bleaching powder is CaOCl₂."], a: 2, c: "pop", why: "POP is <b>CaSO₄·½H₂O</b>; gypsum is ·2H₂O." }
    ],
    para: [
      { target: "Reactions of acids and bases", c: "react", sents: ["A chef dropped baking soda into vinegar.", "It fizzed, giving off carbon dioxide, salt and water.", "The kitchen was busy.", "Music was playing."], a: 1, why: "<b>Acid + hydrogencarbonate</b>." },
      { target: "pH scale and its importance", c: "ph", sents: ["A gardener tested her soil with a kit.", "The soil was too acidic, so she added lime to raise its pH.", "Her gloves were green.", "Birds sang."], a: 1, why: "<b>Soil pH</b>." },
      { target: "Baking soda, washing soda and water of crystallisation", c: "soda", sents: ["A student heated blue crystals in a dry test tube.", "They turned white and drops of water appeared, then turned blue again when water was added.", "The burner hissed.", "It was the last class."], a: 1, why: "<b>Water of crystallisation</b>." }
    ],
    explain: [
      { s: "Glucose solution does not conduct electricity.", o: ["It does not form ions in water", "It is a strong acid", "It is basic", "It has H₃O⁺"], a: 0, c: "ions", why: "<b>No ions</b>." },
      { s: "Antacids relieve stomach pain.", o: ["They neutralise excess acid", "They add acid", "They are salts of strong acids", "They raise H⁺"], a: 0, c: "ph", why: "<b>Neutralise</b>." },
      { s: "Na₂CO₃ solution is basic.", o: ["Salt of a weak acid and a strong base", "Salt of a strong acid", "It has no water", "It is neutral"], a: 0, c: "salt", why: "<b>Weak acid + strong base</b>." },
      { s: "POP is stored in moisture-proof bags.", o: ["Moisture would make it set into gypsum", "It is explosive", "It melts", "It turns pink"], a: 0, c: "pop", why: "<b>Sets with water</b>." }
    ]
  }
});
