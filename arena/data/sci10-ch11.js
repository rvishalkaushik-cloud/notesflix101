/* Revision Arena · Class X Science · Chapter 11 · Electricity (rationalised syllabus). Original cases; every numerical recomputed. */
NFArena.register({
  id: "sci10-ch11", cls: "X", subject: "Science", unit: "Physics · Chapter", num: "11",
  title: "Electricity",
  tagline: "Charge, current and potential difference, Ohm's law, factors affecting resistance and resistivity, resistors in series and parallel, the heating effect of current, and electric power and energy.",
  notesLink: "../#sci10-ch11",
  concepts: {
    charge: { n: "Charge, current and potential difference", s: "basics" },
    ohm: { n: "Ohm's law", s: "ohm" },
    resist: { n: "Factors affecting resistance", s: "ohm" },
    comb: { n: "Series and parallel combinations", s: "comb" },
    heat: { n: "Heating effect of current", s: "heatpow" },
    power: { n: "Electric power and energy", s: "heatpow" }
  },
  overview: {
    text: "<b>Electric current</b> is the rate of flow of charge, <b>I = Q/t</b> (ampere). Charge flows when there is a <b>potential difference</b>, <b>V = W/Q</b> (volt), kept up by a cell. <b>Ohm's law</b>: <b>V = IR</b> at constant temperature. A conductor's <b>resistance</b> depends on its length, area, material and temperature: <b>R = ρl/A</b>. Resistors in <b>series</b> add (R = R₁ + R₂ + R₃); in <b>parallel</b>, 1/R = 1/R₁ + 1/R₂ + 1/R₃. Current produces heat, <b>H = I²Rt</b>, used in heaters, bulbs and fuses. <b>Power P = VI = I²R = V²/R</b>; energy is billed in <b>kWh</b> (1 kWh = 3.6 × 10⁶ J).",
    points: [
      "300 C in 5 min → I = 300/300 = 1 A.",
      "6 Ω ∥ 3 Ω → 2 Ω.",
      "2 A through 10 Ω for 30 s → H = 1200 J.",
      "100 W, 220 V bulb → R = 220²/100 = 484 Ω."
    ],
    map: {
      center: "Electricity",
      branches: [
        { t: "Basics", c: ["I = Q/t", "V = W/Q", "Ammeter, voltmeter"] },
        { t: "Resistance", c: ["V = IR", "R = ρl/A", "Resistivity"] },
        { t: "Circuits", c: ["Series", "Parallel", "Household wiring"] },
        { t: "Heat & power", c: ["H = I²Rt", "P = VI", "kWh"] }
      ]
    }
  },
  sections: [
    {
      id: "basics", title: "Charge, current, voltage", sub: "The basics", icon: "🔋", color: "#2F6BFF",
      quick: [
        "<b>Electric current</b> is the rate of flow of charge: <b>I = Q/t</b>. SI unit: <b>ampere (A)</b> = 1 coulomb per second. Small currents: mA (10⁻³ A), µA (10⁻⁶ A).",
        "Charge on an electron = 1.6 × 10⁻¹⁹ C, so <b>1 C ≈ 6.25 × 10¹⁸ electrons</b>. Conventional current flows opposite to electron flow.",
        "<b>Potential difference</b> between two points is the work done to move a unit charge between them: <b>V = W/Q</b>. SI unit: <b>volt (V)</b> = 1 joule per coulomb. A <b>cell or battery</b> maintains it.",
        "Current is measured by an <b>ammeter</b> joined in <b>series</b>; potential difference by a <b>voltmeter</b> joined in <b>parallel</b> across the component.",
        "Circuit symbols include the cell, battery, plug key or switch, wire joint, resistor, variable resistor (rheostat), ammeter, voltmeter and bulb.",
        "<b>Example</b>: 300 C passes in 5 minutes → I = 300 ÷ 300 s = <b>1 A</b>. A cell does 12 J of work moving 2 C → V = 12/2 = <b>6 V</b>."
      ],
      cards: [
        { t: "Basics hook", tag: "hook", b: "<p><b>“Ammeter in line, voltmeter alongside.”</b></p>" }
      ],
      exam: ["Define 1 ampere and 1 volt.", "How are an ammeter and a voltmeter connected in a circuit?"]
    },
    {
      id: "ohm", title: "Ohm's law and resistance", sub: "V = IR", icon: "Ω", color: "#12B5A6",
      quick: [
        "<b>Ohm's law</b>: the current through a metallic conductor is directly proportional to the potential difference across it, at constant temperature: <b>V ∝ I</b>, so <b>V = IR</b>.",
        "The <b>V–I graph</b> is a straight line through the origin; its slope gives R. SI unit of resistance: <b>ohm (Ω)</b> = 1 V/A.",
        "<b>Factors</b>: R is directly proportional to <b>length</b> (R ∝ l) and inversely proportional to <b>area of cross-section</b> (R ∝ 1/A); it also depends on the <b>material</b> and <b>temperature</b>.",
        "<b>R = ρl/A</b>, where ρ is the <b>resistivity</b> (unit Ω m), a property of the material that does not depend on size or shape.",
        "Metals and alloys have low resistivity; <b>alloys</b> have higher resistivity than their metals and do not oxidise easily at high temperature, so they are used in <b>heating elements</b> (nichrome). Copper and aluminium are used for wires; insulators like glass and rubber have very high resistivity.",
        "<b>Example</b>: ρ = 1.6 × 10⁻⁸ Ω m, l = 10 m, A = 1 × 10⁻⁶ m² → R = 1.6 × 10⁻⁸ × 10 ÷ 10⁻⁶ = <b>0.16 Ω</b>. Doubling the diameter makes A four times, so R becomes one-fourth."
      ],
      cards: [
        { t: "Resistance hook", tag: "hook", b: "<p><b>“Longer wire, more resistance; thicker wire, less.”</b></p>" }
      ],
      exam: ["State Ohm's law and draw the V–I graph.", "On what factors does the resistance of a conductor depend?"]
    },
    {
      id: "comb", title: "Series and parallel", sub: "Combining resistors", icon: "🔗", color: "#FF8A1F",
      quick: [
        "<b>Series</b>: resistors joined end to end. The <b>same current</b> flows through each; the total voltage is shared: V = V₁ + V₂ + V₃. Equivalent resistance <b>R = R₁ + R₂ + R₃</b> (more than the largest).",
        "<b>Example</b>: 5 Ω, 10 Ω and 15 Ω in series with 12 V → R = 30 Ω, I = 12/30 = <b>0.4 A</b>; voltages 2 V, 4 V and 6 V.",
        "<b>Parallel</b>: resistors joined between the same two points. Each has the <b>same voltage</b>; the current divides: I = I₁ + I₂ + I₃. <b>1/R = 1/R₁ + 1/R₂ + 1/R₃</b> (less than the smallest).",
        "<b>Example</b>: 6 Ω ∥ 3 Ω → 1/R = 1/6 + 1/3 = 1/2 → <b>R = 2 Ω</b>.",
        "<b>Mixed</b>: 2 Ω in series with (6 Ω ∥ 3 Ω) → 2 + 2 = 4 Ω; with 8 V, I = 8/4 = 2 A.",
        "<b>Household circuits use parallel</b>: each appliance gets the full mains voltage, takes its own current, and can be switched on or off <b>independently</b>; in series, if one part fails, the whole circuit breaks."
      ],
      cards: [
        { t: "Combination hook", tag: "hook", b: "<p><b>“Series: same current, add R. Parallel: same voltage, add 1/R.”</b></p>" }
      ],
      exam: ["Derive the equivalent resistance of three resistors in series.", "Why are household appliances connected in parallel?"]
    },
    {
      id: "heatpow", title: "Heat, power and energy", sub: "Using electricity", icon: "💡", color: "#7B4DFF",
      quick: [
        "<b>Joule's law of heating</b>: heat produced in a resistor <b>H = I²Rt</b> — proportional to the square of the current, the resistance and the time.",
        "<b>Example</b>: 2 A through 10 Ω for 30 s → H = 2² × 10 × 30 = <b>1200 J</b>.",
        "<b>Uses</b>: electric iron, toaster, heater (nichrome elements); <b>bulbs</b> — the <b>tungsten</b> filament (melting point 3380 °C) glows white-hot, and the bulb is filled with inert nitrogen or argon; <b>fuse</b> — a wire of low melting point joined in <b>series</b> that melts and breaks the circuit when current is too large.",
        "<b>Electric power</b> is the rate of using electrical energy: <b>P = VI = I²R = V²/R</b>. SI unit: <b>watt (W)</b>; 1 kW = 1000 W.",
        "<b>Example</b>: a 100 W, 220 V bulb draws I = 100/220 ≈ 0.45 A and has R = 220²/100 = <b>484 Ω</b>.",
        "<b>Energy</b> = power × time. Commercial unit: <b>kilowatt hour (kWh)</b>: 1 kWh = 1000 W × 3600 s = <b>3.6 × 10⁶ J</b>. A 1 kW heater used 3 h a day for 30 days uses 1 × 3 × 30 = 90 kWh."
      ],
      cards: [
        { t: "Power hook", tag: "hook", b: "<p><b>“Heat: I²Rt. Power: VI. Bill: kWh.”</b></p>" }
      ],
      exam: ["Derive H = I²Rt.", "Calculate the energy used by a 1.5 kW geyser in 2 hours, in kWh and joules."]
    }
  ],
  flashcards: [
    { k: "Basics", c: "charge", q: "Formula for current?", a: "I = Q/t." },
    { k: "Basics", c: "charge", q: "SI unit of potential difference?", a: "Volt (J/C)." },
    { k: "Basics", c: "charge", q: "How is a voltmeter connected?", a: "In parallel across the component." },
    { k: "Basics", c: "charge", q: "Electrons in 1 coulomb?", a: "About 6.25 × 10¹⁸." },
    { k: "Ohm", c: "ohm", q: "Ohm's law?", a: "V = IR at constant temperature." },
    { k: "Ohm", c: "ohm", q: "Shape of the V–I graph?", a: "Straight line through the origin." },
    { k: "Resistance", c: "resist", q: "Formula linking R and resistivity?", a: "R = ρl/A." },
    { k: "Resistance", c: "resist", q: "SI unit of resistivity?", a: "Ohm metre (Ω m)." },
    { k: "Resistance", c: "resist", q: "Why is nichrome used in heaters?", a: "High resistivity, does not oxidise easily." },
    { k: "Combination", c: "comb", q: "Equivalent of R₁, R₂, R₃ in series?", a: "R₁ + R₂ + R₃." },
    { k: "Combination", c: "comb", q: "What stays the same in parallel?", a: "Potential difference." },
    { k: "Combination", c: "comb", q: "6 Ω ∥ 3 Ω?", a: "2 Ω." },
    { k: "Combination", c: "comb", q: "Why parallel wiring at home?", a: "Full voltage to each, independent switching." },
    { k: "Heat", c: "heat", q: "Joule's law of heating?", a: "H = I²Rt." },
    { k: "Heat", c: "heat", q: "Filament metal in bulbs?", a: "Tungsten." },
    { k: "Heat", c: "heat", q: "How is a fuse connected?", a: "In series." },
    { k: "Power", c: "power", q: "Three formulae for power?", a: "P = VI = I²R = V²/R." },
    { k: "Power", c: "power", q: "1 kWh in joules?", a: "3.6 × 10⁶ J." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A torch cell",
      text: "<p>A torch draws 30 C of charge through its bulb in one minute. The cell does 45 J of work moving this charge.</p>",
      qs: [
        { q: "Find the current.", m: 1, type: "I = Q/t", c: "charge", hint: "t in seconds.", points: [{ p: "I = 30/60 = 0.5 A", m: 1, k: ["0.5"] }], structure: ["One line."], model: "<p>I = Q/t = 30 C ÷ 60 s = <b>0.5 A</b>.</p>" },
        { q: "Find the potential difference of the cell, and say how you would measure it.", m: 2, type: "V = W/Q", c: "charge", hint: "Work per charge.", points: [{ p: "V = 45/30 = 1.5 V", m: 1, k: ["1.5"] }, { p: "Voltmeter in parallel across the cell", m: 1, k: ["voltmeter", "parallel"] }], structure: ["Value, method."], model: "<p>V = W/Q = 45 J ÷ 30 C = <b>1.5 V</b>. Measure it with a <b>voltmeter connected in parallel</b> across the cell.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Festival lights",
      text: "<p>A string of small bulbs joined in series goes completely dark when one bulb fuses. In the same house, the fan keeps running when the TV is switched off.</p>",
      qs: [
        { q: "Why does the whole string go dark?", m: 1, type: "Series", c: "comb", hint: "One path.", points: [{ p: "Series has one path; break stops current everywhere", m: 1, k: ["one path", "break", "series"] }], structure: ["One line."], model: "<p>In <b>series</b> there is only <b>one path</b>; when one bulb breaks, current stops through all.</p>" },
        { q: "How are the fan and TV connected, and give two advantages.", m: 2, type: "Parallel", c: "comb", hint: "Independent.", points: [{ p: "In parallel", m: 1, k: ["parallel"] }, { p: "Full voltage to each; independent switching", m: 1, k: ["full voltage", "same voltage", "independent"] }], structure: ["Connection, advantages."], model: "<p>They are joined in <b>parallel</b>: each gets the <b>full mains voltage</b> and can be switched on or off <b>independently</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "An electric iron",
      text: "<p>An electric iron is rated 1100 W, 220 V.</p>",
      qs: [
        { q: "Find the current it draws and its resistance.", m: 2, type: "P = VI", c: "power", hint: "I = P/V.", points: [{ p: "I = 1100/220 = 5 A", m: 1, k: ["5"] }, { p: "R = V/I = 44 Ω", m: 1, k: ["44"] }], structure: ["I, R."], model: "<p>I = P/V = 1100 ÷ 220 = <b>5 A</b>. R = V/I = 220 ÷ 5 = <b>44 Ω</b>.</p>" },
        { q: "How much heat does it produce in 1 minute?", m: 2, type: "H = I²Rt", c: "heat", hint: "60 s.", points: [{ p: "H = 5² × 44 × 60", m: 1, k: ["25", "44", "60"] }, { p: "= 66 000 J", m: 1, k: ["66000", "66 000", "66,000"] }], structure: ["Formula, value."], model: "<p>H = I²Rt = 25 × 44 × 60 = <b>66 000 J</b> (= P × t = 1100 × 60).</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Choosing the right wire",
      text: "<p>An electrician has two wires of the same material: one 2 m long, the other 4 m long with the same thickness. A heater maker asks why nichrome is used for heating coils.</p>",
      qs: [
        { q: "Compare their resistances.", m: 2, type: "R ∝ l", c: "resist", hint: "Length.", points: [{ p: "R ∝ length", m: 1, k: ["length", "proportional"] }, { p: "4 m wire has twice the resistance", m: 1, k: ["twice", "double", "2"] }], structure: ["Rule, result."], model: "<p>For the same material and area, <b>R ∝ l</b>, so the 4 m wire has <b>twice</b> the resistance of the 2 m wire.</p>" },
        { q: "Why is nichrome chosen for heating elements?", m: 2, type: "Alloys", c: "resist", hint: "Two reasons.", points: [{ p: "High resistivity", m: 1, k: ["high resistivity"] }, { p: "Does not oxidise or burn at high temperature", m: 1, k: ["oxidise", "oxidize", "burn"] }], structure: ["Two reasons."], model: "<p>Nichrome is an alloy with <b>high resistivity</b>, so it heats up well, and it <b>does not oxidise</b> (burn) readily at high temperatures.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "The summer bill",
      text: "<p>A family runs a 1.5 kW air conditioner for 6 hours a day for 30 days. The rate is ₹7 per unit.</p>",
      qs: [
        { q: "Find the energy used in kWh and in joules, and the cost.", m: 3, type: "Energy", c: "power", hint: "kW × h.", points: [{ p: "E = 1.5 × 6 × 30 = 270 kWh", m: 1, k: ["270"] }, { p: "= 270 × 3.6 × 10⁶ = 9.72 × 10⁸ J", m: 1, k: ["9.72"] }, { p: "Cost = 270 × 7 = ₹1890", m: 1, k: ["1890"] }], structure: ["kWh, J, cost."], model: "<p>E = P × t = 1.5 kW × (6 × 30) h = <b>270 kWh</b> (units). In joules: 270 × 3.6 × 10⁶ = <b>9.72 × 10⁸ J</b>. Cost = 270 × ₹7 = <b>₹1890</b>.</p>" },
        { q: "The AC runs on 220 V. What current does it draw (to one decimal place)?", m: 1, type: "I = P/V", c: "power", hint: "1500/220.", points: [{ p: "I = 1500/220 ≈ 6.8 A", m: 1, k: ["6.8"] }], structure: ["One line."], model: "<p>I = P/V = 1500 ÷ 220 ≈ <b>6.8 A</b>.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "charge", q: "The SI unit of electric current is:", o: ["Ampere", "Volt", "Ohm", "Coulomb"], a: 0, hint: "A.", why: "<b>Ampere</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "ohm", q: "The SI unit of resistance is:", o: ["Ohm", "Ampere", "Watt", "Volt"], a: 0, hint: "Ω.", why: "<b>Ohm</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "charge", q: "Potential difference is measured with a:", o: ["Voltmeter", "Ammeter", "Galvanometer only", "Rheostat"], a: 0, hint: "Volt.", why: "<b>Voltmeter</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "charge", q: "300 C of charge flows through a wire in 5 minutes. The current is:", o: ["1 A", "60 A", "1500 A", "0.6 A"], a: 0, hint: "t = 300 s.", why: "300 ÷ 300 = <b>1 A</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "ohm", q: "A 44 Ω resistor is connected across 220 V. The current is:", o: ["5 A", "0.2 A", "9680 A", "176 A"], a: 0, hint: "I = V/R.", why: "220 ÷ 44 = <b>5 A</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "comb", q: "The equivalent resistance of 6 Ω and 3 Ω in parallel is:", o: ["2 Ω", "9 Ω", "18 Ω", "4.5 Ω"], a: 0, hint: "1/6 + 1/3.", why: "1/R = 1/2 → <b>2 Ω</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "resist", q: "A wire is stretched to twice its length (volume unchanged). Its resistance becomes:", o: ["4 times", "2 times", "Half", "Same"], a: 0, hint: "l doubles, A halves.", why: "R ∝ l/A → 2 ÷ ½ = <b>4 times</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "power", q: "The resistance of a 100 W, 220 V bulb is:", o: ["484 Ω", "2.2 Ω", "22 000 Ω", "0.45 Ω"], a: 0, hint: "V²/P.", why: "220² ÷ 100 = <b>484 Ω</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "comb", q: "Household appliances are connected in parallel.", r: "In parallel, each appliance gets the full voltage and can be switched independently.", a: 0, hint: "Wiring.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "heat", q: "A fuse wire is made of a material with a low melting point.", r: "It must melt and break the circuit when the current becomes too large.", a: 0, hint: "Safety.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "resist", q: "The resistivity of a wire increases when its length is increased.", r: "The resistance of a wire is directly proportional to its length.", a: 3, hint: "Material property.", why: "A is false (resistivity depends on material and temperature); R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "charge", q: "An ammeter is always connected in series.", a: true, hint: "In line.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "power", q: "1 kWh = 3.6 × 10⁶ J.", a: true, hint: "1000 × 3600.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "resist", q: "Alloys generally have lower resistivity than the metals they are made from.", a: false, hint: "Heaters.", why: "False: alloys have higher resistivity." },
    { id: "q15", t: "match", d: "E", m: 4, c: "charge", q: "Match the quantity with its SI unit.", pairs: [["Current", "Ampere"], ["Potential difference", "Volt"], ["Resistance", "Ohm"], ["Power", "Watt"]], hint: "Units.", why: "Standard units." },
    { id: "q16", t: "match", d: "M", m: 4, c: "comb", q: "Match the item with its feature.", pairs: [["Series circuit", "Same current through each part"], ["Parallel circuit", "Same voltage across each part"], ["Ammeter", "Joined in series"], ["Voltmeter", "Joined in parallel"]], hint: "Circuits.", why: "Standard features." },
    { id: "q17", t: "match", d: "M", m: 4, c: "power", q: "Match the quantity with its formula.", pairs: [["Heat produced", "I²Rt"], ["Power from V and I", "VI"], ["Power from V and R", "V²/R"], ["Resistance from resistivity", "ρl/A"]], hint: "Formulae.", why: "Standard formulae." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "ohm", q: "According to Ohm's law, V = I × ______.", acc: ["r", "resistance"], hint: "Ω.", why: "<b>R</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "comb", q: "Resistors of 5 Ω, 10 Ω and 15 Ω in series have an equivalent resistance of ______ Ω.", acc: ["30"], hint: "Add.", why: "<b>30 Ω</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "heat", q: "A current of 2 A through 10 Ω for 30 s produces ______ J of heat.", acc: ["1200"], hint: "I²Rt.", why: "4 × 10 × 30 = <b>1200 J</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "power", q: "A 1 kW heater used 3 hours a day for 30 days consumes ______ kWh.", acc: ["90"], hint: "kW × h.", why: "1 × 3 × 30 = <b>90 kWh</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "charge", q: "Name a device that maintains a potential difference in a circuit.", acc: ["cell", "battery", "electric cell"], hint: "Torch.", why: "A <b>cell</b> or battery." },
    { id: "q23", t: "short", d: "M", m: 1, c: "heat", q: "Name the metal used for bulb filaments.", acc: ["tungsten"], hint: "High melting point.", why: "<b>Tungsten</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "ohm", q: "State Ohm's law. Sketch the V–I graph. A resistor carries 0.5 A when 6 V is applied; find its resistance.", hint: "V = IR.", why: "", points: [{ p: "I ∝ V at constant temperature", m: 1, k: ["proportional", "constant temperature"] }, { p: "Graph: straight line through origin", m: 1, k: ["straight line", "origin"] }, { p: "R = 6/0.5 = 12 Ω", m: 1, k: ["12"] }], model: "<p><b>Ohm's law</b>: the current through a metallic conductor is <b>directly proportional</b> to the potential difference across it, provided the <b>temperature stays constant</b>: V = IR.</p><p>The V–I graph is a <b>straight line through the origin</b>. R = V/I = 6 ÷ 0.5 = <b>12 Ω</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "resist", q: "On what factors does the resistance of a wire depend? Find the resistance of a 10 m wire of area 1 × 10⁻⁶ m² and resistivity 1.6 × 10⁻⁸ Ω m.", hint: "R = ρl/A.", why: "", points: [{ p: "R ∝ length, R ∝ 1/area", m: 1, k: ["length", "area"] }, { p: "Depends on material (resistivity) and temperature", m: 1, k: ["material", "temperature"] }, { p: "R = 1.6 × 10⁻⁸ × 10 / 10⁻⁶ = 0.16 Ω", m: 1, k: ["0.16"] }], model: "<p>Resistance is directly proportional to <b>length</b> and inversely proportional to <b>area of cross-section</b>; it also depends on the <b>material</b> (its resistivity) and <b>temperature</b>: R = ρl/A.</p><p>R = (1.6 × 10⁻⁸ × 10) ÷ (1 × 10⁻⁶) = 1.6 × 10⁻⁷ ÷ 10⁻⁶ = <b>0.16 Ω</b>.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "comb", q: "Resistors of 5 Ω, 10 Ω and 15 Ω are connected in series to a 12 V battery. Find the equivalent resistance, the current, and the potential difference across each resistor.", hint: "Same current.", why: "", points: [{ p: "R = 5 + 10 + 15 = 30 Ω", m: 1, k: ["30"] }, { p: "I = 12/30 = 0.4 A", m: 1, k: ["0.4"] }, { p: "V₁ = 2 V, V₂ = 4 V", m: 1, k: ["2 v", "4 v"] }, { p: "V₃ = 6 V; total 12 V", m: 1, k: ["6 v", "12"] }], model: "<p>In series, R = 5 + 10 + 15 = <b>30 Ω</b>. I = V/R = 12 ÷ 30 = <b>0.4 A</b>, the same through each resistor.</p><p>V₁ = 0.4 × 5 = <b>2 V</b>; V₂ = 0.4 × 10 = <b>4 V</b>; V₃ = 0.4 × 15 = <b>6 V</b>. Check: 2 + 4 + 6 = 12 V.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "comb", q: "A 2 Ω resistor is joined in series with a parallel pair of 6 Ω and 3 Ω across an 8 V supply. Find the total resistance, total current and the current through the 6 Ω resistor.", hint: "Parallel first.", why: "", points: [{ p: "6 ∥ 3 = 2 Ω", m: 1, k: ["2"] }, { p: "Total R = 2 + 2 = 4 Ω", m: 1, k: ["4"] }, { p: "I = 8/4 = 2 A; voltage across pair = 2 × 2 = 4 V", m: 1, k: ["2 a", "4 v"] }, { p: "I through 6 Ω = 4/6 ≈ 0.67 A", m: 1, k: ["0.67", "2/3"] }], model: "<p>Parallel pair: 1/R = 1/6 + 1/3 = 1/2 → <b>2 Ω</b>. Total R = 2 + 2 = <b>4 Ω</b>. Total current I = 8 ÷ 4 = <b>2 A</b>.</p><p>Voltage across the parallel pair = 2 A × 2 Ω = 4 V. Current through 6 Ω = 4 ÷ 6 = <b>2/3 A ≈ 0.67 A</b> (and 4/3 A through 3 Ω; together 2 A).</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "power", q: "(a) Define electric power and write it in three forms. (b) A bulb is rated 100 W, 220 V. Find the current it draws and its resistance. (c) Find the energy it uses in 10 hours in kWh and joules. (d) Why is tungsten used for its filament?", hint: "P = VI.", why: "", points: [{ p: "(a) Rate of using electrical energy", m: 1, k: ["rate"] }, { p: "(a) P = VI = I²R = V²/R", m: 1, k: ["vi", "i²r", "v²/r"] }, { p: "(b) I = 100/220 ≈ 0.45 A", m: 1, k: ["0.45"] }, { p: "(b) R = 220²/100 = 484 Ω", m: 1, k: ["484"] }, { p: "(c) 100 W × 10 h = 1 kWh = 3.6 × 10⁶ J", m: 1, k: ["1 kwh", "3.6"] }, { p: "(d) Very high melting point (3380 °C), glows white-hot", m: 1, k: ["melting", "3380"] }], model: "<p>(a) <b>Electric power</b> is the rate at which electrical energy is used: P = W/t. Using V = IR, <b>P = VI = I²R = V²/R</b>. Unit: watt.</p><p>(b) I = P/V = 100 ÷ 220 ≈ <b>0.45 A</b>. R = V²/P = 48 400 ÷ 100 = <b>484 Ω</b>.</p><p>(c) E = P × t = 0.1 kW × 10 h = <b>1 kWh</b> = <b>3.6 × 10⁶ J</b>.</p><p>(d) <b>Tungsten</b> has a very high melting point (3380 °C), so it can glow white-hot without melting; the bulb is filled with inert gas to make the filament last longer.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "heat", q: "A company making room heaters should choose a coil material with:", o: ["High resistivity that does not oxidise easily", "Very low resistivity", "Low melting point", "High conductivity like copper"], a: 0, hint: "Nichrome.", why: "<b>High resistivity, no oxidation</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "comb", q: "Two bulbs are joined in series to a battery. If one bulb fuses, the other:", o: ["Goes off", "Glows brighter", "Glows the same", "Glows dimmer"], a: 0, hint: "One path.", why: "<b>Goes off</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "ohm", passage: "A circuit has a 6 V battery, a 3 Ω resistor, an ammeter and a switch.", q: "When the switch is closed, the ammeter reads:", o: ["2 A", "18 A", "0.5 A", "3 A"], a: 0, hint: "V/R.", why: "6 ÷ 3 = <b>2 A</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "power", passage: "Same circuit.", q: "The power used in the resistor is:", o: ["12 W", "18 W", "2 W", "36 W"], a: 0, hint: "VI.", why: "6 × 2 = <b>12 W</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "heat", passage: "Same circuit, switched on for 1 minute.", q: "The heat produced in the resistor is:", o: ["720 J", "12 J", "360 J", "72 J"], a: 0, hint: "P × t.", why: "12 W × 60 s = <b>720 J</b>." }
  ],
  find: {
    mcq: [
      { s: "Charge flowing per second.", o: ["Electric current", "Resistance", "Power", "Resistivity"], a: 0, c: "charge", d: "E", why: "<b>Current</b>." },
      { s: "Work done per unit charge.", o: ["Potential difference", "Current", "Resistance", "Heat"], a: 0, c: "charge", d: "M", why: "<b>V = W/Q</b>." },
      { s: "Straight-line V–I graph through the origin.", o: ["Ohm's law", "Joule's law", "Parallel rule", "kWh"], a: 0, c: "ohm", d: "E", why: "<b>Ohm's law</b>." },
      { s: "Doubling voltage doubles current.", o: ["Ohm's law", "Series rule", "Heating effect", "Resistivity"], a: 0, c: "ohm", d: "M", why: "<b>V ∝ I</b>." },
      { s: "Thicker wire, lower resistance.", o: ["Resistance depends on area", "Ohm's law", "Power", "Parallel wiring"], a: 0, c: "resist", d: "C", why: "<b>R ∝ 1/A</b>." },
      { s: "Property of material in Ω m.", o: ["Resistivity", "Resistance", "Current", "Power"], a: 0, c: "resist", d: "C", why: "<b>Resistivity</b>." },
      { s: "Nichrome chosen for heater coils.", o: ["High resistivity alloy", "Low resistivity metal", "Insulator", "Fuse wire"], a: 0, c: "resist", d: "M", why: "<b>Alloy</b>." },
      { s: "Resistances simply add up.", o: ["Series combination", "Parallel combination", "Ohm's law", "Resistivity"], a: 0, c: "comb", d: "E", why: "<b>Series</b>." },
      { s: "Equivalent resistance less than the smallest.", o: ["Parallel combination", "Series combination", "Heating", "Power"], a: 0, c: "comb", d: "M", why: "<b>Parallel</b>." },
      { s: "Fan and lights switched on separately at home.", o: ["Parallel wiring", "Series wiring", "Fuse", "Rheostat"], a: 0, c: "comb", d: "E", why: "<b>Parallel</b>." },
      { s: "Heat grows with the square of current.", o: ["Joule's law of heating", "Ohm's law", "Resistivity", "Parallel rule"], a: 0, c: "heat", d: "M", why: "<b>H = I²Rt</b>." },
      { s: "Thin wire melts when current is too high.", o: ["Fuse", "Filament", "Heater coil", "Voltmeter"], a: 0, c: "heat", d: "E", why: "<b>Fuse</b>." },
      { s: "Filament glows white-hot in an inert gas.", o: ["Heating effect in a bulb", "Magnetic effect", "Chemical effect", "Resistivity"], a: 0, c: "heat", d: "M", why: "<b>Bulb</b>." },
      { s: "V²/R gives this.", o: ["Electric power", "Current", "Charge", "Resistivity"], a: 0, c: "power", d: "C", why: "<b>Power</b>." },
      { s: "Unit on the electricity bill.", o: ["Kilowatt hour", "Watt", "Volt", "Ampere"], a: 0, c: "power", d: "M", why: "<b>kWh</b>." },
      { s: "Joule per second.", o: ["Watt (power)", "Volt", "Ohm", "Coulomb"], a: 0, c: "power", d: "E", why: "<b>Watt</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["I = Q/t.", "Charge, current and potential difference", "charge"], ["V–I straight line.", "Ohm's law", "ohm"], ["R = ρl/A.", "Factors affecting resistance", "resist"], ["1/R = 1/R₁ + 1/R₂.", "Series and parallel combinations", "comb"], ["Fuse wire.", "Heating effect of current", "heat"], ["kWh.", "Electric power and energy", "power"]] }
    ],
    wrong: [
      { stmts: ["Ammeters go in series.", "Voltmeters go in parallel.", "1 A = 1 C per minute.", "A cell maintains potential difference."], a: 2, c: "charge", why: "1 A = 1 C per <b>second</b>." },
      { stmts: ["Series: same current.", "Parallel: same voltage.", "Series total is less than the smallest resistor.", "Homes use parallel wiring."], a: 2, c: "comb", why: "Series total is <b>more</b> than the largest." },
      { stmts: ["H = I²Rt.", "Fuse is joined in series.", "Tungsten has a low melting point.", "Heater coils use nichrome."], a: 2, c: "heat", why: "Tungsten has a very <b>high</b> melting point." }
    ],
    para: [
      { target: "Series and parallel combinations", c: "comb", sents: ["An electrician wired a new flat.", "He connected every socket across the same two mains wires so each got 220 V.", "The walls were cream.", "Lunch was late."], a: 1, why: "<b>Parallel</b>." },
      { target: "Electric power and energy", c: "power", sents: ["A father checked the monthly bill.", "It showed 270 units, each unit being one kilowatt hour.", "The envelope was white.", "It rained."], a: 1, why: "<b>kWh</b>." },
      { target: "Factors affecting resistance", c: "resist", sents: ["A student tested two copper wires.", "The longer one, of the same thickness, showed twice the resistance.", "The lab was noisy.", "Her friend sneezed."], a: 1, why: "<b>R ∝ l</b>." }
    ],
    explain: [
      { s: "A voltmeter is connected in parallel.", o: ["It must measure voltage across the component", "It needs all the current", "It has zero resistance", "It stores charge"], a: 0, c: "charge", why: "<b>Across the part</b>." },
      { s: "Copper is used for connecting wires.", o: ["It has very low resistivity", "It melts easily", "It is an insulator", "It glows when hot"], a: 0, c: "resist", why: "<b>Low resistivity</b>." },
      { s: "A fuse protects appliances.", o: ["It melts and breaks the circuit at high current", "It raises the voltage", "It stores heat", "It lowers resistance"], a: 0, c: "heat", why: "<b>Melts</b>." },
      { s: "A 2 kW heater costs more to run than a 100 W bulb.", o: ["It uses energy at a much higher rate", "It has lower voltage", "It draws no current", "Its resistance is infinite"], a: 0, c: "power", why: "<b>More power</b>." }
    ]
  }
});
