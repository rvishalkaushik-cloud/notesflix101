/* Revision Arena · Class X Science · Chapter 12 · Magnetic Effects of Electric Current (rationalised: no electric motor, no electromagnetic induction). Original cases. */
NFArena.register({
  id: "sci10-ch12", cls: "X", subject: "Science", unit: "Physics · Chapter", num: "12",
  title: "Magnetic Effects of Electric Current",
  tagline: "Magnetic field and field lines, the field of a straight wire, a loop and a solenoid, electromagnets, the force on a current-carrying conductor and Fleming's left-hand rule, and domestic electric circuits with safety devices.",
  notesLink: "../#sci10-ch12",
  concepts: {
    field: { n: "Magnetic field and field lines", s: "field" },
    straight: { n: "Field of a straight conductor", s: "current" },
    loop: { n: "Field of a loop and a solenoid", s: "current" },
    force: { n: "Force on a current-carrying conductor", s: "force" },
    domestic: { n: "Domestic electric circuits", s: "home" },
    safety: { n: "Earthing, fuse and short circuits", s: "home" }
  },
  overview: {
    text: "A magnet has a <b>magnetic field</b> around it, shown by <b>field lines</b> that run from N to S outside the magnet. An <b>electric current</b> also produces a magnetic field (Oersted): concentric circles round a straight wire (<b>right-hand thumb rule</b>), nearly straight lines at the centre of a loop, and a bar-magnet-like field for a <b>solenoid</b>, which with a soft iron core becomes an <b>electromagnet</b>. A current-carrying conductor in a magnetic field feels a <b>force</b>, given by <b>Fleming's left-hand rule</b>. Homes get 220 V AC through <b>live, neutral and earth</b> wires; <b>earthing</b>, <b>fuses</b> and MCBs protect against shocks, <b>overloading</b> and <b>short circuits</b>.",
    points: [
      "Field lines never cross; closer lines mean a stronger field.",
      "Field of a wire grows with current and falls with distance.",
      "Force is largest when current ⊥ field, zero when parallel.",
      "A 2 kW appliance on 220 V draws about 9.1 A — too much for a 5 A circuit."
    ],
    map: {
      center: "Magnetic effects",
      branches: [
        { t: "Field", c: ["Field lines", "Compass", "N to S"] },
        { t: "Current", c: ["Straight wire", "Loop", "Solenoid"] },
        { t: "Force", c: ["Perpendicular max", "Fleming's LHR"] },
        { t: "Home", c: ["Live, neutral, earth", "Fuse, MCB", "Short circuit"] }
      ]
    }
  },
  sections: [
    {
      id: "field", title: "Magnetic field", sub: "Field lines", icon: "🧲", color: "#2F6BFF",
      quick: [
        "A <b>compass needle</b> is a small bar magnet; its north-seeking end points north. It is used to find the direction of a magnetic field.",
        "The space around a magnet where its force can be felt is the <b>magnetic field</b>. It has both <b>size and direction</b>.",
        "<b>Field lines</b> outside a magnet run from the <b>north pole to the south pole</b>; inside the magnet they run from S to N, so they are <b>closed curves</b>.",
        "Where field lines are <b>closer together</b>, the field is <b>stronger</b> (near the poles).",
        "<b>No two field lines cross</b>: if they did, the compass at that point would have to point in two directions at once.",
        "Iron filings sprinkled around a magnet line up along the field lines and show the pattern."
      ],
      cards: [
        { t: "Field hook", tag: "hook", b: "<p><b>“Out of North, into South; never cross, closer is stronger.”</b></p>" }
      ],
      exam: ["List the properties of magnetic field lines.", "Why do two field lines never intersect?"]
    },
    {
      id: "current", title: "Field due to current", sub: "Wire, loop, solenoid", icon: "🌀", color: "#12B5A6",
      quick: [
        "<b>Oersted</b> (1820) found that a current in a wire deflects a nearby compass needle: <b>current produces a magnetic field</b>.",
        "<b>Straight wire</b>: field lines are <b>concentric circles</b> around the wire. The field is stronger with <b>more current</b> and weaker <b>farther from the wire</b>.",
        "<b>Right-hand thumb rule</b>: hold the wire in your right hand with the <b>thumb along the current</b>; the curled <b>fingers show the field direction</b>.",
        "<b>Circular loop</b>: near the wire the lines are circles; at the <b>centre they are nearly straight</b>. The field grows with the current and with the <b>number of turns</b>, as each turn adds to it.",
        "<b>Solenoid</b> (a long coil of many turns): field like a <b>bar magnet</b>, with one end acting as N and the other as S; inside, the lines are parallel, so the field is <b>uniform</b>.",
        "<b>Electromagnet</b>: a solenoid with a <b>soft iron core</b> becomes a strong magnet while current flows. Its strength rises with current, number of turns and the core."
      ],
      cards: [
        { t: "Thumb hook", tag: "hook", b: "<p><b>“Thumb = current, fingers = field.”</b></p>" }
      ],
      exam: ["Draw the field pattern of a straight current-carrying wire.", "How can a solenoid be used to make an electromagnet?"]
    },
    {
      id: "force", title: "Force on a conductor", sub: "Fleming's left-hand rule", icon: "✋", color: "#FF8A1F",
      quick: [
        "A current-carrying conductor placed in a magnetic field experiences a <b>force</b>, just as a magnet does. Ampère suggested the magnet feels an equal and opposite force.",
        "The force (and the motion) <b>reverses</b> if the direction of the <b>current</b> or of the <b>field</b> is reversed.",
        "The force is <b>largest</b> when the current is <b>perpendicular</b> to the field and <b>zero</b> when the current is <b>parallel</b> to it.",
        "<b>Fleming's left-hand rule</b>: stretch the thumb, forefinger and middle finger of the left hand at right angles. <b>Forefinger → field</b>, <b>middle finger → current</b>, <b>thumb → force (motion)</b>.",
        "This force is used in devices such as <b>loudspeakers</b> and electric measuring meters.",
        "Tiny currents in the heart and brain also produce magnetic fields; <b>MRI</b> scans use magnetism to make images of the inside of the body."
      ],
      cards: [
        { t: "Fleming hook", tag: "hook", b: "<p><b>“F-B-I on the left hand: Force (thumb), B field (forefinger), I current (middle).”</b></p>" }
      ],
      exam: ["State Fleming's left-hand rule.", "When is the force on a current-carrying conductor maximum and when is it zero?"]
    },
    {
      id: "home", title: "Domestic circuits", sub: "Wiring and safety", icon: "🏠", color: "#7B4DFF",
      quick: [
        "Mains supply in India: <b>AC at 220 V, 50 Hz</b>. The <b>live wire</b> (red insulation) is at high potential, the <b>neutral wire</b> (black) is near zero; the p.d. between them is 220 V.",
        "The <b>earth wire</b> (green) is joined to a metal plate buried deep in the ground and to the <b>metal body</b> of appliances like irons, fridges and toasters. If live wire touches the body, current flows safely to earth instead of through a person.",
        "Two separate circuits are common: a <b>15 A</b> circuit for high-power appliances (geysers, ACs, ovens) and a <b>5 A</b> circuit for bulbs and fans.",
        "All appliances are joined in <b>parallel</b>, each with its own switch, so each gets 220 V.",
        "<b>Short-circuit</b>: live and neutral touch directly (damaged insulation, faulty appliance) → resistance nearly zero, current becomes very large. <b>Overloading</b>: too many appliances on one socket, or a voltage surge.",
        "A <b>fuse</b> (in series with the live wire) or an <b>MCB</b> cuts off the supply when current is too high, protecting wiring and appliances."
      ],
      cards: [
        { t: "Wiring hook", tag: "hook", b: "<p><b>“Red = live, black = neutral, green = earth.”</b></p>" }
      ],
      exam: ["What is the function of the earth wire?", "Distinguish between short-circuiting and overloading."]
    }
  ],
  flashcards: [
    { k: "Field", c: "field", q: "Direction of field lines outside a magnet?", a: "From north pole to south pole." },
    { k: "Field", c: "field", q: "What do closer field lines show?", a: "A stronger field." },
    { k: "Field", c: "field", q: "Why don't field lines cross?", a: "A compass would point two ways at one point." },
    { k: "Wire", c: "straight", q: "Shape of field lines round a straight wire?", a: "Concentric circles." },
    { k: "Wire", c: "straight", q: "Who found that current makes a magnetic field?", a: "Oersted." },
    { k: "Wire", c: "straight", q: "Rule for field direction round a wire?", a: "Right-hand thumb rule." },
    { k: "Solenoid", c: "loop", q: "Field inside a long solenoid?", a: "Uniform (parallel lines)." },
    { k: "Solenoid", c: "loop", q: "Solenoid with soft iron core?", a: "Electromagnet." },
    { k: "Solenoid", c: "loop", q: "How to strengthen a loop's field?", a: "More current or more turns." },
    { k: "Force", c: "force", q: "Middle finger in Fleming's left-hand rule?", a: "Current." },
    { k: "Force", c: "force", q: "When is the force on a wire zero?", a: "When current is parallel to the field." },
    { k: "Force", c: "force", q: "What reverses the force?", a: "Reversing current or field." },
    { k: "Home", c: "domestic", q: "Mains voltage and frequency in India?", a: "220 V, 50 Hz." },
    { k: "Home", c: "domestic", q: "Colour of live wire insulation?", a: "Red." },
    { k: "Home", c: "domestic", q: "Circuit rating for geysers and ACs?", a: "15 A." },
    { k: "Safety", c: "safety", q: "Purpose of the earth wire?", a: "Leaks current safely to earth, preventing shock." },
    { k: "Safety", c: "safety", q: "What is short-circuiting?", a: "Live and neutral touch; current becomes huge." },
    { k: "Safety", c: "safety", q: "How is a fuse connected?", a: "In series with the live wire." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "The swinging compass",
      text: "<p>During a lab activity, a compass placed under a straight copper wire swings when the switch is closed, and swings the other way when the battery is reversed.</p>",
      qs: [
        { q: "What does this show?", m: 1, type: "Oersted", c: "straight", hint: "Current and magnetism.", points: [{ p: "Current produces a magnetic field", m: 1, k: ["magnetic field", "current produces"] }], structure: ["One line."], model: "<p>An electric <b>current produces a magnetic field</b> around the wire.</p>" },
        { q: "Why does the needle swing the other way, and which rule gives the field direction?", m: 2, type: "Direction", c: "straight", hint: "Thumb.", points: [{ p: "Reversing current reverses the field", m: 1, k: ["revers"] }, { p: "Right-hand thumb rule", m: 1, k: ["right-hand thumb", "right hand thumb"] }], structure: ["Reason, rule."], model: "<p>Reversing the current <b>reverses the field</b>. The direction is given by the <b>right-hand thumb rule</b>: thumb along the current, fingers curl along the field.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "The scrapyard crane",
      text: "<p>A crane in a scrapyard lifts iron scrap with a large coil wound on an iron core, and drops it when the operator switches off the current.</p>",
      qs: [
        { q: "Name this device and explain why it drops the scrap.", m: 2, type: "Electromagnet", c: "loop", hint: "Only while current flows.", points: [{ p: "Electromagnet (solenoid with soft iron core)", m: 1, k: ["electromagnet"] }, { p: "Magnetism lasts only while current flows", m: 1, k: ["switch", "only while", "current stops"] }], structure: ["Name, reason."], model: "<p>An <b>electromagnet</b>: a solenoid with a <b>soft iron core</b>. It is magnetic <b>only while current flows</b>, so switching off releases the scrap.</p>" },
        { q: "Give one way to make it lift heavier loads.", m: 1, type: "Strength", c: "loop", hint: "Turns or current.", points: [{ p: "Increase current or number of turns", m: 1, k: ["current", "turns"] }], structure: ["One line."], model: "<p>Increase the <b>current</b> or the <b>number of turns</b> in the coil.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "A wire that jumps",
      text: "<p>A short aluminium rod hangs horizontally between the poles of a U-shaped magnet. When current flows through it, the rod is pushed outward.</p>",
      qs: [
        { q: "Why does the rod move? Name the rule that predicts the direction.", m: 2, type: "Force", c: "force", hint: "Left hand.", points: [{ p: "Current-carrying conductor in a field feels a force", m: 1, k: ["force"] }, { p: "Fleming's left-hand rule", m: 1, k: ["left-hand", "left hand"] }], structure: ["Cause, rule."], model: "<p>A <b>current-carrying conductor</b> in a magnetic field experiences a <b>force</b>. Its direction is given by <b>Fleming's left-hand rule</b>.</p>" },
        { q: "What happens if the poles of the magnet are swapped? When would the rod not move at all?", m: 2, type: "Conditions", c: "force", hint: "Parallel.", points: [{ p: "Rod moves the opposite way", m: 1, k: ["opposite", "inward", "revers"] }, { p: "No force if current parallel to field", m: 1, k: ["parallel"] }], structure: ["Two answers."], model: "<p>Swapping the poles <b>reverses the field</b>, so the rod moves <b>the opposite way</b>. If the rod were placed <b>parallel</b> to the field, it would feel <b>no force</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Shock from a washing machine",
      text: "<p>A woman feels a mild shock on touching the metal body of an old washing machine. The electrician finds that the earth connection is loose.</p>",
      qs: [
        { q: "Explain how a proper earth wire would have protected her.", m: 2, type: "Earthing", c: "safety", hint: "Low-resistance path.", points: [{ p: "Metal body joined to earth wire", m: 1, k: ["metal body", "earth"] }, { p: "Leaked current flows to earth, body stays at earth potential", m: 1, k: ["low resistance", "to earth", "earth potential"] }], structure: ["Connection, effect."], model: "<p>The earth wire joins the <b>metal body</b> to a plate deep in the ground. If the live wire touches the body, the current takes this <b>low-resistance path to earth</b>, so the body stays at <b>earth potential</b> and the user gets no severe shock.</p>" },
        { q: "State the colour of the earth wire insulation.", m: 1, type: "Colour", c: "domestic", hint: "Grass.", points: [{ p: "Green", m: 1, k: ["green"] }], structure: ["One word."], model: "<p><b>Green</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "The kitchen that went dark",
      text: "<p>A family plugs a 2 kW oven into a 5 A socket circuit at 220 V. Within minutes the fuse blows. A week later, a frayed cable sparks and the MCB trips.</p>",
      qs: [
        { q: "Find the current drawn by the oven and explain why the fuse blew.", m: 2, type: "Overloading", c: "safety", hint: "I = P/V.", points: [{ p: "I = 2000/220 ≈ 9.1 A", m: 1, k: ["9.1", "9.09"] }, { p: "More than 5 A rating → overloading → fuse melts", m: 1, k: ["5 a", "overload", "melt"] }], structure: ["Current, reason."], model: "<p>I = P/V = 2000 ÷ 220 ≈ <b>9.1 A</b>. This is more than the <b>5 A</b> rating, so the circuit is <b>overloaded</b> and the fuse wire <b>melts</b>, cutting the supply. The oven should use a <b>15 A</b> circuit.</p>" },
        { q: "What caused the second event, and why is it dangerous?", m: 2, type: "Short circuit", c: "safety", hint: "Live meets neutral.", points: [{ p: "Short-circuit: live and neutral touch", m: 1, k: ["short", "touch"] }, { p: "Resistance near zero, very large current → heat, fire", m: 1, k: ["large current", "fire", "heat"] }], structure: ["Cause, danger."], model: "<p>A <b>short-circuit</b>: through the frayed insulation, the <b>live and neutral wires touched</b>. Resistance became almost zero, so a <b>very large current</b> flowed, which can overheat wires and cause a <b>fire</b>; the MCB tripped to prevent this.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "field", q: "Outside a bar magnet, magnetic field lines go from:", o: ["North pole to south pole", "South pole to north pole", "Centre to both poles", "Nowhere; they are straight"], a: 0, hint: "N to S.", why: "<b>N to S</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "straight", q: "The rule that gives the direction of the field around a straight current-carrying wire is:", o: ["Right-hand thumb rule", "Fleming's left-hand rule", "Snell's law", "Ohm's law"], a: 0, hint: "Thumb.", why: "<b>Right-hand thumb rule</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "domestic", q: "The earth wire in domestic wiring has insulation of colour:", o: ["Green", "Red", "Black", "Blue"], a: 0, hint: "Ground.", why: "<b>Green</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "field", q: "Two magnetic field lines never intersect because:", o: ["The field would have two directions at one point", "They repel each other", "They are always parallel", "Magnets have only one pole"], a: 0, hint: "Compass.", why: "<b>Two directions impossible</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "loop", q: "The magnetic field inside a long current-carrying solenoid is:", o: ["Uniform", "Zero", "Circular", "Strongest at one end only"], a: 0, hint: "Parallel lines.", why: "<b>Uniform</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "force", q: "The force on a current-carrying conductor in a magnetic field is maximum when the current is:", o: ["Perpendicular to the field", "Parallel to the field", "At 30° to the field", "Zero"], a: 0, hint: "Right angle.", why: "<b>Perpendicular</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "force", q: "In Fleming's left-hand rule, the middle finger points along the:", o: ["Current", "Magnetic field", "Force", "Motion of the magnet"], a: 0, hint: "F-B-I.", why: "<b>Current</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "safety", q: "A 2 kW oven runs on 220 V. The current it draws is about:", o: ["9.1 A", "0.11 A", "440 A", "4.4 A"], a: 0, hint: "P/V.", why: "2000 ÷ 220 ≈ <b>9.1 A</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "straight", q: "A compass needle near a current-carrying wire gets deflected.", r: "An electric current produces a magnetic field around it.", a: 0, hint: "Oersted.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "safety", q: "Metal bodies of electric appliances are earthed.", r: "The earth wire gives leaked current a low-resistance path to the ground, preventing shock.", a: 0, hint: "Safety.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "force", q: "A current-carrying wire placed parallel to a magnetic field feels the largest force.", r: "The force depends on the angle between the current and the field.", a: 3, hint: "Parallel = zero.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "field", q: "Magnetic field lines are closed curves.", a: true, hint: "S to N inside.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "safety", q: "A fuse is connected in series with the live wire.", a: true, hint: "Breaks the path.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "loop", q: "Placing a soft iron core inside a solenoid makes a stronger magnet.", a: true, hint: "Electromagnet.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "domestic", q: "Match the item with its feature.", pairs: [["Live wire", "Red insulation"], ["Neutral wire", "Black insulation"], ["Earth wire", "Green insulation"], ["Fuse", "Melts on excess current"]], hint: "Wiring.", why: "Standard features." },
    { id: "q16", t: "match", d: "M", m: 4, c: "loop", q: "Match the source with its field pattern.", pairs: [["Straight wire", "Concentric circles"], ["Solenoid", "Like a bar magnet"], ["Centre of a circular loop", "Nearly straight lines"], ["Outside a bar magnet", "Curves from N to S"]], hint: "Patterns.", why: "Standard patterns." },
    { id: "q17", t: "match", d: "M", m: 4, c: "force", q: "Match each part of Fleming's left-hand rule.", pairs: [["Forefinger", "Magnetic field"], ["Middle finger", "Current"], ["Thumb", "Force or motion"], ["Reversing the current", "Force reverses"]], hint: "Left hand.", why: "Standard rule." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "domestic", q: "The potential difference between live and neutral wires in Indian homes is ______ V.", acc: ["220"], hint: "Mains.", why: "<b>220 V</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "loop", q: "A solenoid with a soft iron core is called an ______.", acc: ["electromagnet"], hint: "Crane.", why: "<b>Electromagnet</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "domestic", q: "The frequency of AC mains supply in India is ______ Hz.", acc: ["50"], hint: "Cycles per second.", why: "<b>50 Hz</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "force", q: "The force on a current-carrying conductor is zero when the angle between the current and the field is ______ degrees.", acc: ["0", "180", "0°", "180°"], hint: "Parallel.", why: "<b>0° (or 180°)</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "straight", q: "Who first showed that an electric current produces a magnetic field?", acc: ["oersted", "hans christian oersted", "ørsted", "orsted"], hint: "1820.", why: "<b>Oersted</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "safety", q: "What is it called when the live and neutral wires come into direct contact?", acc: ["short circuit", "short-circuit", "short circuiting", "short-circuiting"], hint: "Huge current.", why: "<b>Short-circuit</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "field", q: "What is a magnetic field? State three properties of magnetic field lines.", hint: "Closed, never cross.", why: "", points: [{ p: "Region around a magnet where its force is felt; has size and direction", m: 1, k: ["region", "force", "direction"] }, { p: "Lines go N to S outside, closed curves", m: 1, k: ["n to s", "closed"] }, { p: "Never intersect; closer lines = stronger field", m: 1, k: ["intersect", "cross", "closer", "stronger"] }], model: "<p>A <b>magnetic field</b> is the region around a magnet in which its force can be detected; it has both <b>magnitude and direction</b>.</p><p>Field lines (i) emerge from the <b>N pole and enter the S pole</b> outside the magnet and are <b>closed curves</b>; (ii) <b>never intersect</b>; (iii) are <b>closer together</b> where the field is <b>stronger</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "straight", q: "Describe the field pattern around a straight current-carrying wire. State the rule for its direction and two factors on which its strength depends.", hint: "Circles.", why: "", points: [{ p: "Concentric circles centred on the wire", m: 1, k: ["concentric"] }, { p: "Right-hand thumb rule", m: 1, k: ["right-hand thumb", "right hand thumb"] }, { p: "Stronger with more current; weaker with distance", m: 1, k: ["current", "distance"] }], model: "<p>The field lines are <b>concentric circles</b> centred on the wire, in planes perpendicular to it.</p><p>Direction: <b>right-hand thumb rule</b> — thumb along the current, curled fingers along the field. Strength <b>increases with current</b> and <b>decreases with distance</b> from the wire.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "loop", q: "What is a solenoid? Describe its magnetic field and explain how it can be made into an electromagnet. Give two ways to increase its strength.", hint: "Coil.", why: "", points: [{ p: "Long coil of many circular turns of insulated wire", m: 1, k: ["coil", "turns"] }, { p: "Field like a bar magnet; uniform inside", m: 1, k: ["bar magnet", "uniform"] }, { p: "Soft iron core inside → electromagnet", m: 1, k: ["soft iron"] }, { p: "More current; more turns", m: 1, k: ["current", "turns"] }], model: "<p>A <b>solenoid</b> is a long coil of many circular <b>turns</b> of insulated copper wire. When current flows, its field is like that of a <b>bar magnet</b>: one end acts as N, the other as S, and the field inside is <b>uniform</b> (parallel lines).</p><p>Placing a <b>soft iron core</b> inside makes a strong <b>electromagnet</b> that works only while current flows. Its strength increases with <b>more current</b> and <b>more turns</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "force", q: "State Fleming's left-hand rule. How does the force on a conductor depend on the direction of current and field? Describe a simple activity to show this force.", hint: "Rod between magnet poles.", why: "", points: [{ p: "Thumb, forefinger, middle finger at right angles", m: 1, k: ["right angles", "perpendicular"] }, { p: "Forefinger field, middle current, thumb force", m: 1, k: ["forefinger", "middle", "thumb"] }, { p: "Reversing current or field reverses force; max when perpendicular", m: 1, k: ["revers", "perpendicular"] }, { p: "Rod between poles of U-magnet moves when current passes", m: 1, k: ["rod", "u-shaped", "magnet"] }], model: "<p><b>Fleming's left-hand rule</b>: stretch the thumb, forefinger and middle finger of the left hand <b>mutually perpendicular</b>. If the <b>forefinger</b> points along the field and the <b>middle finger</b> along the current, the <b>thumb</b> gives the force (motion).</p><p>Reversing the <b>current or the field</b> reverses the force; the force is <b>largest when current is perpendicular</b> to the field. Activity: hang a light aluminium <b>rod between the poles of a U-shaped magnet</b> and pass current; the rod moves, and moves the other way when the current is reversed.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "domestic", q: "(a) Describe the wires in a domestic circuit and the supply they carry. (b) Why are two separate circuits of 5 A and 15 A used? (c) What is the function of the earth wire? (d) Distinguish between overloading and short-circuiting, and name a device that protects against both.", hint: "Live, neutral, earth.", why: "", points: [{ p: "(a) Live (red) and neutral (black), 220 V AC, 50 Hz", m: 1, k: ["live", "neutral", "220"] }, { p: "(b) 15 A for high-power appliances, 5 A for bulbs and fans", m: 1, k: ["15 a", "5 a"] }, { p: "(c) Earth (green) joins metal bodies to ground; prevents shock", m: 1, k: ["earth", "shock"] }, { p: "(d) Overloading: too many appliances or surge", m: 1, k: ["overload", "too many"] }, { p: "(d) Short-circuit: live touches neutral, huge current", m: 1, k: ["short", "touch"] }, { p: "(d) Fuse / MCB in series cuts supply", m: 1, k: ["fuse", "mcb"] }], model: "<p>(a) Mains come through a <b>live wire</b> (red insulation) and a <b>neutral wire</b> (black), with a p.d. of <b>220 V</b> AC at <b>50 Hz</b>. Appliances are joined in parallel between them.</p><p>(b) A <b>15 A</b> circuit feeds high-power appliances like geysers, ovens and ACs; a <b>5 A</b> circuit feeds bulbs and fans. This keeps currents within safe limits for each set of wires.</p><p>(c) The <b>earth wire</b> (green) joins the metal bodies of appliances to a plate buried in the ground. Any leaked current flows safely to earth, so the user does not get a severe <b>shock</b>.</p><p>(d) <b>Overloading</b> happens when too many appliances are run on one circuit or the voltage surges, so current exceeds the safe value. <b>Short-circuiting</b> happens when the live and neutral wires touch directly; resistance drops almost to zero and a huge current flows. A <b>fuse</b> or an <b>MCB</b>, connected in series with the live wire, cuts off the supply in both cases.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "field", q: "A student wants to find the direction of a magnetic field at a point near a magnet. She should use:", o: ["A small compass needle", "A voltmeter", "A glass prism", "A thermometer"], a: 0, hint: "Tiny magnet.", why: "<b>Compass</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "safety", q: "A 2 kW heater is plugged into a 5 A circuit at 220 V. The most likely result is:", o: ["The fuse blows due to overloading", "The heater runs at half power safely", "The voltage doubles", "Nothing; 5 A is enough"], a: 0, hint: "≈ 9.1 A.", why: "<b>Overloading, fuse blows</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "force", passage: "A light aluminium rod is placed between the poles of a U-shaped magnet. When current flows, the rod moves.", q: "The rod moves because:", o: ["A current-carrying conductor in a field feels a force", "The rod becomes hot", "The magnet loses its magnetism", "Air pushes the rod"], a: 0, hint: "Force.", why: "<b>Force on current</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "force", passage: "Same setup.", q: "If the direction of current is reversed, the rod:", o: ["Moves in the opposite direction", "Stops forever", "Moves the same way faster", "Melts"], a: 0, hint: "Reverse.", why: "<b>Opposite</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "force", passage: "Same setup.", q: "The rule used to predict the direction of the rod's motion is:", o: ["Fleming's left-hand rule", "Right-hand thumb rule", "Ohm's law", "Snell's law"], a: 0, hint: "Left hand.", why: "<b>Fleming's LHR</b>." }
  ],
  find: {
    mcq: [
      { s: "Iron filings form curves from pole to pole.", o: ["Magnetic field lines", "Electric current", "Short circuit", "Fuse"], a: 0, c: "field", d: "E", why: "<b>Field lines</b>." },
      { s: "Lines crowd together near the poles.", o: ["Stronger field there", "Weaker field", "No field", "Current flows"], a: 0, c: "field", d: "M", why: "<b>Stronger</b>." },
      { s: "Compass swings near a live wire.", o: ["Field of a straight conductor", "Fleming's rule", "Earthing", "Fuse"], a: 0, c: "straight", d: "E", why: "<b>Wire's field</b>." },
      { s: "Thumb along current, fingers curl.", o: ["Right-hand thumb rule", "Fleming's left-hand rule", "Ohm's law", "10% law"], a: 0, c: "straight", d: "M", why: "<b>Thumb rule</b>." },
      { s: "Field weakens away from the wire.", o: ["Field strength falls with distance", "Field grows with distance", "Field is uniform", "No field"], a: 0, c: "straight", d: "C", why: "<b>Distance</b>." },
      { s: "Coil behaves like a bar magnet.", o: ["Solenoid", "Straight wire", "Fuse", "Earth wire"], a: 0, c: "loop", d: "C", why: "<b>Solenoid</b>." },
      { s: "Soft iron core makes a strong temporary magnet.", o: ["Electromagnet", "Permanent magnet", "Compass", "Fuse"], a: 0, c: "loop", d: "M", why: "<b>Electromagnet</b>." },
      { s: "Rod between magnet poles jumps when current flows.", o: ["Force on a current-carrying conductor", "Earthing", "Field lines", "Overloading"], a: 0, c: "force", d: "E", why: "<b>Force</b>." },
      { s: "Forefinger field, middle finger current.", o: ["Fleming's left-hand rule", "Right-hand thumb rule", "Snell's law", "Joule's law"], a: 0, c: "force", d: "M", why: "<b>Fleming</b>." },
      { s: "Speaker cone vibrates in a magnet's field.", o: ["Force on current in a field", "Short circuit", "Earthing", "Compass"], a: 0, c: "force", d: "E", why: "<b>Force</b>." },
      { s: "Red, black and green insulated wires.", o: ["Domestic circuit wiring", "Solenoid", "Field lines", "Fleming's rule"], a: 0, c: "domestic", d: "M", why: "<b>Domestic wiring</b>." },
      { s: "220 V, 50 Hz supply in homes.", o: ["Domestic AC mains", "Battery DC", "Solenoid field", "Compass"], a: 0, c: "domestic", d: "E", why: "<b>Mains</b>." },
      { s: "Geyser on a separate higher-rated circuit.", o: ["15 A power circuit", "5 A lighting circuit", "Earth wire", "Solenoid"], a: 0, c: "domestic", d: "M", why: "<b>15 A</b>." },
      { s: "Metal body joined to a plate buried in the ground.", o: ["Earthing", "Fuse", "Short circuit", "Solenoid"], a: 0, c: "safety", d: "C", why: "<b>Earthing</b>." },
      { s: "Too many heaters on one socket.", o: ["Overloading", "Earthing", "Field lines", "Electromagnet"], a: 0, c: "safety", d: "M", why: "<b>Overloading</b>." },
      { s: "Frayed cable sparks as live meets neutral.", o: ["Short-circuit", "Earthing", "Fleming's rule", "Solenoid"], a: 0, c: "safety", d: "E", why: "<b>Short-circuit</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Never cross.", "Magnetic field and field lines", "field"], ["Concentric circles.", "Field of a straight conductor", "straight"], ["Uniform inside a coil.", "Field of a loop and a solenoid", "loop"], ["Left-hand rule.", "Force on a current-carrying conductor", "force"], ["220 V, 50 Hz.", "Domestic electric circuits", "domestic"], ["Green wire to ground.", "Earthing, fuse and short circuits", "safety"]] }
    ],
    wrong: [
      { stmts: ["Field lines are closed curves.", "Field lines never cross.", "Field lines run from S to N outside a magnet.", "Closer lines mean a stronger field."], a: 2, c: "field", why: "Outside, they run <b>N to S</b>." },
      { stmts: ["Force is maximum when current ⊥ field.", "Reversing current reverses force.", "Force is maximum when current is parallel to field.", "Thumb shows force in Fleming's rule."], a: 2, c: "force", why: "Parallel gives <b>zero</b> force." },
      { stmts: ["Earth wire is green.", "Fuse is in series with live wire.", "Appliances are joined in series at home.", "Short-circuit causes huge current."], a: 2, c: "domestic", why: "Home appliances are in <b>parallel</b>." }
    ],
    para: [
      { target: "Field of a loop and a solenoid", c: "loop", sents: ["A scrapyard worker started the crane.", "Its iron-cored coil became magnetic only while current flowed, lifting the scrap.", "The yard was dusty.", "A truck waited."], a: 1, why: "<b>Electromagnet</b>." },
      { target: "Earthing, fuse and short circuits", c: "safety", sents: ["An electrician checked an old house.", "He found the fuse wire had melted because too many heaters ran on one line.", "The house had blue doors.", "Tea was served."], a: 1, why: "<b>Overloading, fuse</b>." },
      { target: "Force on a current-carrying conductor", c: "force", sents: ["Students set up a magnet and a rod.", "When current flowed, the rod was pushed sideways out of the magnet.", "The bell rang.", "It was cloudy."], a: 1, why: "<b>Force</b>." }
    ],
    explain: [
      { s: "A compass placed near a battery wire deflects only when the switch is on.", o: ["Current produces a magnetic field", "The battery is a magnet", "The wire is hot", "Earth's field disappears"], a: 0, c: "straight", why: "<b>Current → field</b>." },
      { s: "An electromagnet drops its load when switched off.", o: ["Soft iron loses magnetism without current", "The coil melts", "Gravity increases", "Field lines cross"], a: 0, c: "loop", why: "<b>Temporary magnet</b>." },
      { s: "Appliances with metal bodies have three-pin plugs.", o: ["The third pin connects the body to earth", "It doubles the voltage", "It stores charge", "It replaces the fuse"], a: 0, c: "safety", why: "<b>Earthing</b>." },
      { s: "The rod reverses when the magnet is flipped.", o: ["Reversing the field reverses the force", "The rod gets heavier", "Current stops", "Air resistance changes"], a: 0, c: "force", why: "<b>Field reversed</b>." }
    ]
  }
});
