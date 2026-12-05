/* Revision Arena · Class XII Physics · Chapter 3 · Current Electricity (rationalised: no colour code, potentiometer or meter bridge). Original examples; every number recomputed. */
NFArena.register({
  id: "p12-ch3", cls: "XII", subject: "Physics", unit: "Chapter", num: "3",
  title: "Current Electricity",
  tagline: "Current and drift velocity, Ohm's law and resistivity, temperature dependence, power, emf and internal resistance, cells, Kirchhoff's rules and the Wheatstone bridge.",
  notesLink: "../#p12-ch3",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Physics hard: about 4 pages. Drift velocity, Ohm's law, cells and Kirchhoff's laws as tables, solved numericals (incl. a 5-mark question), MCQs and practice. Free to view, print and download as PDF.", url:"print/p12-ch3-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: drift-velocity derivation, Kirchhoff networks, combining cells, temperature effects, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/p12-ch3-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    current: { n: "Electric current and drift velocity", s: "drift" },
    mobility: { n: "Mobility and conductivity", s: "drift" },
    ohm: { n: "Ohm's law and its limits", s: "ohm" },
    rho: { n: "Resistivity and temperature dependence", s: "ohm" },
    power: { n: "Electrical energy and power", s: "cells" },
    emf: { n: "EMF and internal resistance", s: "cells" },
    cellcomb: { n: "Cells in series and parallel", s: "cells" },
    kirch: { n: "Kirchhoff's rules", s: "kirch" },
    wheat: { n: "Wheatstone bridge", s: "kirch" }
  },
  overview: {
    text: "<b>Current</b> I = q/t comes from free electrons that <b>drift</b> slowly against the field: I = neAv<sub>d</sub>. For ohmic conductors V = IR, with R = ρl/A, and ρ usually rises with temperature for metals. A cell has <b>emf</b> ε and <b>internal resistance</b> r, so its terminal voltage is V = ε − Ir. <b>Kirchhoff's rules</b> (junction and loop) solve any circuit, and a <b>balanced Wheatstone bridge</b> satisfies P/Q = R/S.",
    points: [
      "I = neAv_d; v_d = eEτ/m; mobility μ = v_d/E.",
      "R = ρl/A; R_T = R₀[1 + α(T − T₀)].",
      "P = VI = I²R = V²/R; energy in kWh = kW × hours.",
      "Junction: ΣI = 0 (charge conserved); loop: ΣΔV = 0 (energy conserved)."
    ],
    map: {
      center: "Current electricity",
      branches: [
        { t: "Drift", c: ["I = neAv_d", "Mobility", "σ = ne²τ/m"] },
        { t: "Ohm", c: ["V = IR", "ρ = RA/l", "Temperature", "Non-ohmic devices"] },
        { t: "Cells", c: ["V = ε − Ir", "Series", "Parallel", "Power"] },
        { t: "Kirchhoff", c: ["Junction rule", "Loop rule", "Wheatstone bridge"] }
      ]
    }
  },
  sections: [
    {
      id: "drift", title: "Current and drift velocity", sub: "Slow electrons, fast signals", icon: "➡️", color: "#2F6BFF",
      quick: [
        "<b>I = q/t</b>. 120 C in 1 minute gives 2 A. A current of 1.6 A carries 10¹⁹ electrons per second.",
        "Free electrons in a field gain a small average <b>drift velocity</b> v<sub>d</sub> = eEτ/m opposite to E (τ = relaxation time).",
        "<b>I = neAv<sub>d</sub></b>. Copper: n = 8.5 × 10²⁸ m⁻³, A = 1 mm², I = 1.36 A ⇒ v<sub>d</sub> = 1.36/(8.5 × 10²⁸ × 1.6 × 10⁻¹⁹ × 10⁻⁶) = 1 × 10⁻⁴ m/s.",
        "Drift is slow, but the field travels at nearly the speed of light, so a bulb lights at once.",
        "<b>Mobility</b> μ = v<sub>d</sub>/E (m² V⁻¹ s⁻¹) = eτ/m.",
        "<b>Conductivity</b> σ = 1/ρ = ne²τ/m; current density j = I/A = σE."
      ],
      cards: [
        { t: "Drift hook", tag: "hook", b: "<p><b>“Electrons crawl, the signal flies.”</b> v<sub>d</sub> ~ 10⁻⁴ m/s.</p>" }
      ],
      exam: ["Convert mm² to m² (× 10⁻⁶).", "Mention that drift is opposite to E for electrons."]
    },
    {
      id: "ohm", title: "Ohm's law and resistivity", sub: "What resists the flow", icon: "Ω", color: "#12B5A6",
      quick: [
        "<b>Ohm's law</b>: V = IR at constant temperature and physical conditions.",
        "<b>R = ρl/A</b>; ρ depends on material and temperature only. A 2 m wire of area 1 mm² and R = 0.034 Ω has ρ = 1.7 × 10⁻⁸ Ω m.",
        "Stretching a wire to twice its length (volume fixed) halves A, so R becomes <b>4 times</b>.",
        "Metals: <b>R<sub>T</sub> = R₀[1 + α(T − T₀)]</b>. R₀ = 10 Ω, α = 4 × 10⁻³ °C⁻¹, ΔT = 50 °C ⇒ 12 Ω.",
        "Semiconductors: ρ <b>falls</b> as T rises (more charge carriers). Alloys like nichrome change very little.",
        "<b>Non-ohmic</b>: V–I graph not a straight line, depends on direction (diode) or has more than one I for a V."
      ],
      cards: [
        { t: "Worked: resistivity", tag: "numerical", b: "<p>ρ = RA/l = 0.034 × 10⁻⁶/2 = <b>1.7 × 10⁻⁸ Ω m</b>.</p>" }
      ],
      exam: ["Distinguish R (depends on size) from ρ (material).", "Sketch V–I for ohmic and non-ohmic devices."]
    },
    {
      id: "cells", title: "Power, emf and cells", sub: "Energy sources in circuits", icon: "🔋", color: "#FF8A1F",
      quick: [
        "<b>P = VI = I²R = V²/R</b>. A 100 W, 220 V bulb has R = 220²/100 = 484 Ω and I = 5/11 A ≈ 0.45 A.",
        "Energy (kWh) = power (kW) × time (h). 100 W for 5 h = 0.5 kWh (1 unit = 1 kWh).",
        "<b>EMF</b> ε: work done per unit charge by the cell. <b>Terminal voltage</b> V = ε − Ir while discharging.",
        "ε = 12 V, r = 0.5 Ω, R = 5.5 Ω: I = 12/6 = 2 A, V = 11 V. Short-circuit current ε/r = 24 A.",
        "<b>Series</b> cells: ε = ε₁ + ε₂, r = r₁ + r₂.",
        "<b>Parallel</b> cells: ε<sub>eq</sub> = (ε₁r₂ + ε₂r₁)/(r₁ + r₂), r<sub>eq</sub> = r₁r₂/(r₁ + r₂). 2 V, 1 Ω with 4 V, 2 Ω ⇒ 8/3 V, 2/3 Ω."
      ],
      cards: [
        { t: "Worked: electricity bill", tag: "numerical", b: "<p>A 2 kW heater runs 3 h a day for 30 days: 2 × 3 × 30 = <b>180 kWh</b>. At ₹7 per unit, cost = <b>₹1,260</b>.</p>" },
        { t: "EMF hook", tag: "hook", b: "<p><b>“Terminal voltage pays the inside toll first.”</b> V = ε − Ir.</p>" }
      ],
      exam: ["Write ε and V separately.", "For parallel cells, use the weighted formula."]
    },
    {
      id: "kirch", title: "Kirchhoff's rules and Wheatstone bridge", sub: "Solving networks", icon: "🔀", color: "#7B4DFF",
      quick: [
        "<b>Junction rule</b>: total current in = total current out (conservation of charge).",
        "<b>Loop rule</b>: sum of potential changes round any closed loop = 0 (conservation of energy).",
        "Sign rule: across a resistor in the direction of current, ΔV = −IR; across a cell from − to +, ΔV = +ε.",
        "Two-loop example: 10 V (with 2 Ω) and 4 V (with 1 Ω) both feed a shared 2 Ω. Node voltage 4.5 V ⇒ currents 2.75 A, −0.5 A, 2.25 A.",
        "<b>Wheatstone bridge</b> balanced (no galvanometer current) when <b>P/Q = R/S</b>.",
        "P = 2 Ω, Q = 4 Ω, R = 3 Ω ⇒ S = 6 Ω for balance."
      ],
      cards: [
        { t: "Negative answer", tag: "hook", b: "<p><b>“A minus sign means the guess was backwards.”</b> The magnitude is still right.</p>" }
      ],
      exam: ["Mark assumed current directions first.", "Write one equation per loop and one per junction."]
    }
  ],
  flashcards: [
    { k: "Formula", c: "current", q: "Current in terms of drift velocity?", a: "I = neAv_d." },
    { k: "Formula", c: "current", q: "Drift velocity?", a: "v_d = eEτ/m." },
    { k: "Order", c: "current", q: "Typical drift speed in copper?", a: "~10⁻⁴ m/s." },
    { k: "Definition", c: "mobility", q: "Mobility?", a: "μ = v_d/E." },
    { k: "Formula", c: "mobility", q: "Conductivity?", a: "σ = ne²τ/m = 1/ρ." },
    { k: "Law", c: "ohm", q: "Ohm's law?", a: "V = IR at constant temperature." },
    { k: "Example", c: "ohm", q: "Example of a non-ohmic device?", a: "Diode (or thermistor)." },
    { k: "Formula", c: "rho", q: "Resistance from resistivity?", a: "R = ρl/A." },
    { k: "Rule", c: "rho", q: "Wire stretched to double length: R becomes…", a: "4 times." },
    { k: "Formula", c: "rho", q: "Temperature dependence of R (metal)?", a: "R_T = R₀[1 + αΔT]." },
    { k: "Fact", c: "rho", q: "How does a semiconductor's resistivity change on heating?", a: "It decreases." },
    { k: "Formula", c: "power", q: "Electric power?", a: "VI = I²R = V²/R." },
    { k: "Unit", c: "power", q: "1 kWh = ? J", a: "3.6 × 10⁶ J." },
    { k: "Formula", c: "emf", q: "Terminal voltage while discharging?", a: "V = ε − Ir." },
    { k: "Formula", c: "cellcomb", q: "Two identical cells (ε, r) in parallel?", a: "ε_eq = ε, r_eq = r/2." },
    { k: "Rule", c: "kirch", q: "Junction rule is based on…", a: "Conservation of charge." },
    { k: "Rule", c: "kirch", q: "Loop rule is based on…", a: "Conservation of energy." },
    { k: "Condition", c: "wheat", q: "Balanced Wheatstone bridge?", a: "P/Q = R/S." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Electrons in a copper wire",
      text: "<p>A copper wire of cross-section 1 mm² carries 1.36 A. Copper has 8.5 × 10²⁸ free electrons per m³.</p>",
      qs: [
        { q: "Find the drift velocity of the electrons.", m: 2, type: "Drift", c: "current", hint: "I = neAv_d.", points: [{ p: "v_d = I/(neA)", m: 1, k: ["i/(nea)", "nea"] }, { p: "= 1.36/(8.5 × 10²⁸ × 1.6 × 10⁻¹⁹ × 10⁻⁶) = 1 × 10⁻⁴ m/s", m: 1, k: ["10⁻⁴", "1 × 10⁻⁴"] }], structure: ["Formula, value."], model: "<p>v<sub>d</sub> = I/(neA) = 1.36/(8.5 × 10²⁸ × 1.6 × 10⁻¹⁹ × 10⁻⁶) = 1.36/13,600 = <b>1 × 10⁻⁴ m/s</b>.</p>" },
        { q: "Why does a bulb glow almost at once if drift is so slow?", m: 1, type: "Reason", c: "current", hint: "Field.", points: [{ p: "The field is set up along the wire almost instantly, so all electrons start drifting together", m: 1, k: ["field", "instantly", "together"] }], structure: ["One line."], model: "<p>The <b>electric field</b> spreads through the circuit almost at the speed of light, so electrons everywhere start drifting at once.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "A heater wire",
      text: "<p>A nichrome-like wire has resistance 10 Ω at 0 °C and temperature coefficient 4 × 10⁻³ °C⁻¹.</p>",
      qs: [
        { q: "Find its resistance at 50 °C.", m: 2, type: "Temperature", c: "rho", hint: "R₀(1 + αΔT).", points: [{ p: "R = 10(1 + 4 × 10⁻³ × 50)", m: 1, k: ["1 + 0.2", "4 × 10⁻³ × 50"] }, { p: "= 12 Ω", m: 1, k: ["12"] }], structure: ["Formula, value."], model: "<p>R = R₀(1 + αΔT) = 10(1 + 0.2) = <b>12 Ω</b>.</p>" },
        { q: "If the wire is stretched to twice its length, what is its resistance at 0 °C?", m: 1, type: "Stretching", c: "rho", hint: "l × 2, A ÷ 2.", points: [{ p: "R × 4 = 40 Ω", m: 1, k: ["40"] }], structure: ["One line."], model: "<p>l doubles and A halves (same volume), so R = ρl/A becomes <b>4 × 10 = 40 Ω</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "A tired battery",
      text: "<p>A 12 V battery with internal resistance 0.5 Ω is connected to a 5.5 Ω lamp.</p>",
      qs: [
        { q: "Find the current and the terminal voltage.", m: 2, type: "EMF", c: "emf", hint: "I = ε/(R + r).", points: [{ p: "I = 12/(5.5 + 0.5) = 2 A", m: 1, k: ["2 a", "2"] }, { p: "V = 12 − 2 × 0.5 = 11 V", m: 1, k: ["11"] }], structure: ["I, V."], model: "<p>I = ε/(R + r) = 12/6 = <b>2 A</b>. V = ε − Ir = 12 − 1 = <b>11 V</b>.</p>" },
        { q: "Find the power used by the lamp and the power wasted inside the battery.", m: 2, type: "Power", c: "power", hint: "I²R.", points: [{ p: "Lamp: 2² × 5.5 = 22 W", m: 1, k: ["22"] }, { p: "Battery: 2² × 0.5 = 2 W", m: 1, k: ["2 w"] }], structure: ["Two powers."], model: "<p>Lamp: I²R = 4 × 5.5 = <b>22 W</b>. Inside the battery: I²r = 4 × 0.5 = <b>2 W</b>. (Total 24 W = εI ✓.)</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Balancing a bridge",
      text: "<p>In a Wheatstone bridge, P = 2 Ω, Q = 4 Ω and R = 3 Ω. The fourth arm S is adjusted.</p>",
      qs: [
        { q: "Find S for no current through the galvanometer.", m: 2, type: "Balance", c: "wheat", hint: "P/Q = R/S.", points: [{ p: "P/Q = R/S ⇒ S = RQ/P", m: 1, k: ["p/q = r/s"] }, { p: "S = 3 × 4/2 = 6 Ω", m: 1, k: ["6"] }], structure: ["Condition, value."], model: "<p>Balance: P/Q = R/S ⇒ S = RQ/P = 3 × 4/2 = <b>6 Ω</b>.</p>" },
        { q: "Why does the balance point not depend on the battery's emf?", m: 1, type: "Reason", c: "wheat", hint: "Ratio only.", points: [{ p: "The condition involves only resistance ratios; the potentials at the two middle points are equal whatever the emf", m: 1, k: ["ratio", "equal"] }], structure: ["One line."], model: "<p>At balance the two middle points are at the <b>same potential</b>; this depends only on the <b>ratios</b> P/Q and R/S, not on the emf.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Two batteries, one load",
      text: "<p>A 10 V cell in series with 2 Ω and a 4 V cell in series with 1 Ω are connected in parallel (positive terminals together) across a 2 Ω load.</p>",
      qs: [
        { q: "Using Kirchhoff's rules, find the current in the load.", m: 3, type: "Kirchhoff", c: "kirch", hint: "Node voltage V across the load.", points: [{ p: "Junction: (10 − V)/2 + (4 − V)/1 = V/2", m: 1, k: ["(10 − v)/2", "junction"] }, { p: "18 = 4V ⇒ V = 4.5 V", m: 1, k: ["4.5"] }, { p: "Load current = 4.5/2 = 2.25 A", m: 1, k: ["2.25"] }], structure: ["Equation, V, I."], model: "<p>Let V be the voltage across the load. Branch currents: (10 − V)/2 and (4 − V)/1; load current V/2.</p><p>Junction rule: (10 − V)/2 + (4 − V) = V/2 ⇒ 10 − V + 8 − 2V = V ⇒ <b>V = 4.5 V</b>.</p><p>Load current = <b>2.25 A</b>.</p>" },
        { q: "Find the current in the 4 V cell and explain its sign.", m: 2, type: "Interpret", c: "kirch", hint: "(4 − 4.5)/1.", points: [{ p: "I = (4 − 4.5)/1 = −0.5 A", m: 1, k: ["−0.5", "-0.5", "0.5"] }, { p: "Negative: 0.5 A flows into the 4 V cell (it is being charged)", m: 1, k: ["charged", "opposite", "into"] }], structure: ["Value, meaning."], model: "<p>I = (4 − 4.5)/1 = <b>−0.5 A</b>. The minus sign means 0.5 A flows <b>into</b> the 4 V cell's positive terminal: the stronger cell is <b>charging</b> it. Check: 2.75 − 0.5 = 2.25 ✓.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "current", q: "120 C of charge passes in 1 minute. The current is:", o: ["2 A", "120 A", "0.5 A", "60 A"], a: 0, hint: "q/t.", why: "<b>2 A</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "rho", q: "Resistivity depends on:", o: ["Material and temperature", "Length", "Area", "Current"], a: 0, hint: "Not size.", why: "<b>Material and temperature</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "power", q: "The resistance of a 100 W, 220 V bulb is:", o: ["484 Ω", "2.2 Ω", "22,000 Ω", "48.4 Ω"], a: 0, hint: "V²/P.", why: "<b>484 Ω</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "rho", q: "A wire is stretched to three times its length. Its resistance becomes:", o: ["9 times", "3 times", "1/3", "1/9"], a: 0, hint: "l × 3, A ÷ 3.", why: "<b>9 times</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "emf", q: "A cell of emf 12 V and r = 0.5 Ω is short-circuited. The current is:", o: ["24 A", "6 A", "12 A", "0.5 A"], a: 0, hint: "ε/r.", why: "<b>24 A</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "wheat", q: "In a balanced bridge P = 2 Ω, Q = 4 Ω, R = 3 Ω. Then S =", o: ["6 Ω", "1.5 Ω", "8 Ω", "2.67 Ω"], a: 0, hint: "RQ/P.", why: "<b>6 Ω</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "cellcomb", q: "Cells (2 V, 1 Ω) and (4 V, 2 Ω) in parallel have equivalent emf:", o: ["8/3 V", "3 V", "6 V", "2 V"], a: 0, hint: "(ε₁r₂ + ε₂r₁)/(r₁ + r₂).", why: "(4 + 4)/3 = <b>8/3 V</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "mobility", q: "If the relaxation time of electrons doubles, the conductivity:", o: ["Doubles", "Halves", "Is unchanged", "Becomes four times"], a: 0, hint: "σ = ne²τ/m.", why: "<b>Doubles</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "rho", q: "The resistance of a semiconductor decreases on heating.", r: "Heating increases the number of charge carriers in a semiconductor.", a: 0, hint: "Carriers.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "kirch", q: "Kirchhoff's junction rule is based on conservation of charge.", r: "Kirchhoff's loop rule is based on conservation of energy.", a: 1, hint: "Both true, separate.", why: "Both true, but R does not explain A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "emf", q: "The terminal voltage of a discharging cell is greater than its emf.", r: "Some voltage is dropped across the internal resistance.", a: 3, hint: "V = ε − Ir.", why: "A is false (V < ε); R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "ohm", q: "A diode obeys Ohm's law.", a: false, hint: "Non-linear.", why: "False." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "current", q: "The drift velocity of electrons is of the order of 10⁻⁴ m/s.", a: true, hint: "Slow.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "cellcomb", q: "Two identical cells in parallel have half the internal resistance of one cell.", a: true, hint: "r/2.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "ohm", q: "Match the quantity with its SI unit.", pairs: [["Resistivity", "Ω m"], ["Conductivity", "S/m (Ω⁻¹ m⁻¹)"], ["Mobility", "m² V⁻¹ s⁻¹"], ["Current density", "A/m²"]], hint: "Units.", why: "From definitions." },
    { id: "q16", t: "match", d: "M", m: 4, c: "power", q: "For ε = 12 V, r = 0.5 Ω, R = 5.5 Ω, match.", pairs: [["Current", "2 A"], ["Terminal voltage", "11 V"], ["Power in R", "22 W"], ["Power in r", "2 W"]], hint: "Compute.", why: "Computed values." },
    { id: "q17", t: "match", d: "M", m: 4, c: "kirch", q: "Match the rule with its basis or use.", pairs: [["Junction rule", "Conservation of charge"], ["Loop rule", "Conservation of energy"], ["Wheatstone bridge", "P/Q = R/S"], ["Terminal voltage", "ε − Ir"]], hint: "Theory.", why: "Standard." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "current", q: "I = n e A ______.", acc: ["vd", "v_d", "v d"], hint: "Drift.", why: "<b>v_d</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "rho", q: "R₀ = 10 Ω, α = 4 × 10⁻³ °C⁻¹: at 50 °C above, R = ______ Ω.", acc: ["12"], hint: "10 × 1.2.", why: "<b>12</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "power", q: "A 100 W bulb used for 5 hours consumes ______ kWh.", acc: ["0.5"], hint: "0.1 × 5.", why: "<b>0.5</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "current", q: "1.6 A means ______ electrons pass per second.", acc: ["10^19", "10¹⁹", "1 × 10¹⁹", "1e19"], hint: "1.6/1.6 × 10⁻¹⁹.", why: "<b>10¹⁹</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "emf", q: "What is the voltage across a cell's terminals called when no current is drawn?", acc: ["emf", "electromotive force"], hint: "Open circuit.", why: "<b>EMF</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "mobility", q: "Define mobility in one formula.", acc: ["μ = vd/e", "vd/e", "μ = v_d/e", "v_d/e"], hint: "Per unit field.", why: "<b>μ = v_d/E</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "current", q: "Derive I = neAv_d.", hint: "Charge in length v_d t.", why: "", points: [{ p: "In time t, electrons move v_d t; volume A v_d t", m: 1, k: ["av_d t", "a v_d t", "volume"] }, { p: "Number = nA v_d t; charge = neA v_d t", m: 1, k: ["nav_d t", "nea"] }, { p: "I = q/t = neA v_d", m: 1, k: ["nea v_d", "neav_d"] }], model: "<p>In time t each electron drifts a distance v<sub>d</sub>t, so electrons in a length v<sub>d</sub>t pass a section. Volume = A v<sub>d</sub>t; number = nA v<sub>d</sub>t; charge = neA v<sub>d</sub>t.</p><p>I = q/t = <b>neAv<sub>d</sub></b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "cellcomb", q: "Two cells (2 V, 1 Ω) and (4 V, 2 Ω) are connected in parallel. Find the equivalent emf and internal resistance, and the current through a 2 Ω external resistor.", hint: "Weighted formula.", why: "", points: [{ p: "ε_eq = (2 × 2 + 4 × 1)/3 = 8/3 V", m: 1, k: ["8/3"] }, { p: "r_eq = 2/3 Ω", m: 1, k: ["2/3"] }, { p: "I = (8/3)/(2 + 2/3) = 1 A", m: 1, k: ["1 a", "1"] }], model: "<p>ε<sub>eq</sub> = (ε₁r₂ + ε₂r₁)/(r₁ + r₂) = (4 + 4)/3 = <b>8/3 V</b>; r<sub>eq</sub> = r₁r₂/(r₁ + r₂) = <b>2/3 Ω</b>.</p><p>I = (8/3)/(2 + 2/3) = (8/3)/(8/3) = <b>1 A</b>.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "emf", q: "A 12 V battery of internal resistance 0.5 Ω drives a 5.5 Ω lamp. Find the current, terminal voltage, power in the lamp and efficiency.", hint: "V/ε.", why: "", points: [{ p: "I = 2 A", m: 1, k: ["2"] }, { p: "V = 11 V", m: 1, k: ["11"] }, { p: "P_lamp = 22 W", m: 1, k: ["22"] }, { p: "Efficiency = 22/24 ≈ 91.7%", m: 1, k: ["91.7", "11/12"] }], model: "<p>I = 12/(5.5 + 0.5) = <b>2 A</b>; V = 12 − 1 = <b>11 V</b>; P<sub>lamp</sub> = I²R = <b>22 W</b>; total εI = 24 W ⇒ efficiency = 22/24 = V/ε ≈ <b>91.7%</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "wheat", q: "Derive the balance condition of a Wheatstone bridge using Kirchhoff's rules.", hint: "I_g = 0.", why: "", points: [{ p: "At balance I_g = 0, so P and Q carry I₁; R and S carry I₂", m: 1, k: ["i_g = 0", "ig = 0"] }, { p: "Loop with P, G, R: I₁P = I₂R", m: 1, k: ["i₁p = i₂r", "i1p = i2r"] }, { p: "Loop with Q, G, S: I₁Q = I₂S", m: 1, k: ["i₁q = i₂s", "i1q = i2s"] }, { p: "Divide: P/Q = R/S", m: 1, k: ["p/q = r/s"] }], model: "<p>At balance the galvanometer current is zero, so P and Q carry the same current I₁, and R and S carry I₂.</p><p>Loop through P, G, R: I₁P − I₂R = 0 ⇒ I₁P = I₂R. Loop through Q, G, S: I₁Q = I₂S.</p><p>Dividing: <b>P/Q = R/S</b>.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "kirch", q: "(a) State Kirchhoff's two rules and their basis. (b) A 10 V cell with 2 Ω and a 4 V cell with 1 Ω are joined in parallel (like terminals together) across a 2 Ω load. Find the current in each branch and the power delivered to the load.", hint: "Node voltage.", why: "", points: [{ p: "(a) Junction: ΣI_in = ΣI_out (charge)", m: 1, k: ["charge"] }, { p: "(a) Loop: ΣΔV = 0 (energy)", m: 1, k: ["energy"] }, { p: "(b) (10 − V)/2 + (4 − V) = V/2", m: 1, k: ["(10 − v)/2"] }, { p: "(b) V = 4.5 V", m: 1, k: ["4.5"] }, { p: "(b) I₁ = 2.75 A, I₂ = −0.5 A, I_load = 2.25 A", m: 1, k: ["2.75", "2.25"] }, { p: "(b) P_load = 2.25² × 2 ≈ 10.1 W", m: 1, k: ["10.1", "10.125"] }], model: "<p>(a) <b>Junction rule</b>: currents entering a junction = currents leaving (conservation of charge). <b>Loop rule</b>: the algebraic sum of potential changes round a closed loop is zero (conservation of energy).</p><p>(b) Let V = potential across the load. (10 − V)/2 + (4 − V)/1 = V/2 ⇒ 18 = 4V ⇒ <b>V = 4.5 V</b>.</p><p>I₁ = (10 − 4.5)/2 = <b>2.75 A</b>; I₂ = (4 − 4.5)/1 = <b>−0.5 A</b> (into the 4 V cell); I<sub>load</sub> = <b>2.25 A</b>.</p><p>P<sub>load</sub> = I²R = 2.25² × 2 = <b>10.125 W</b> ≈ 10.1 W.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "power", q: "A 2 kW geyser runs 3 hours daily for 30 days. Units consumed:", o: ["180 kWh", "60 kWh", "6 kWh", "1800 kWh"], a: 0, hint: "kW × h.", why: "<b>180 kWh</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "emf", q: "A car's headlights dim while the starter motor runs because:", o: ["The large current drops more voltage across the battery's internal resistance", "The emf becomes zero", "The bulbs' resistance rises", "Current stops in the lights"], a: 0, hint: "V = ε − Ir.", why: "<b>Larger Ir drop</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "ohm", passage: "A student plots V against I for a wire at constant temperature and gets a straight line through the origin.", q: "The slope of the line gives:", o: ["Resistance", "Current", "Power", "Resistivity"], a: 0, hint: "V/I.", why: "<b>R</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "rho", passage: "She repeats the experiment after heating the wire.", q: "The new straight line is:", o: ["Steeper", "Less steep", "The same", "Curved downwards"], a: 0, hint: "R rises for metals.", why: "<b>Steeper</b> (larger R)." },
    { id: "q33", t: "case", d: "C", m: 1, c: "ohm", passage: "She replaces the wire with a diode.", q: "The V–I graph is:", o: ["Non-linear and different for the two directions", "A straight line", "Horizontal", "Identical in both directions"], a: 0, hint: "Non-ohmic.", why: "<b>Non-linear, direction-dependent</b>." }
  ],
  find: {
    mcq: [
      { s: "I = neAv_d.", o: ["Current and drift velocity", "Ohm's law", "Kirchhoff", "Power"], a: 0, c: "current", d: "E", why: "<b>Drift</b>." },
      { s: "Electrons move ~0.1 mm/s yet the bulb lights at once.", o: ["Drift velocity vs signal speed", "Mobility", "EMF", "Wheatstone"], a: 0, c: "current", d: "M", why: "<b>Drift</b>." },
      { s: "v_d/E.", o: ["Mobility", "Conductivity", "Resistivity", "EMF"], a: 0, c: "mobility", d: "E", why: "<b>Mobility</b>." },
      { s: "ne²τ/m.", o: ["Conductivity", "Mobility", "Drift", "Power"], a: 0, c: "mobility", d: "C", why: "<b>Conductivity</b>." },
      { s: "Straight V–I line through the origin.", o: ["Ohm's law", "Non-ohmic", "EMF", "Kirchhoff"], a: 0, c: "ohm", d: "E", why: "<b>Ohmic</b>." },
      { s: "A diode conducts one way only.", o: ["Limits of Ohm's law (non-ohmic)", "Wheatstone", "Mobility", "Power"], a: 0, c: "ohm", d: "M", why: "<b>Non-ohmic</b>." },
      { s: "R = ρl/A.", o: ["Resistivity", "Mobility", "Kirchhoff", "EMF"], a: 0, c: "rho", d: "E", why: "<b>Resistivity</b>." },
      { s: "R₀[1 + αΔT].", o: ["Temperature dependence of resistance", "Drift", "Power", "Bridge"], a: 0, c: "rho", d: "M", why: "<b>Temperature</b>." },
      { s: "I²R heating in a geyser.", o: ["Electrical energy and power", "Drift", "Mobility", "Bridge"], a: 0, c: "power", d: "E", why: "<b>Power</b>." },
      { s: "Units on the electricity bill.", o: ["kWh (electrical energy)", "Mobility", "EMF", "Ohm"], a: 0, c: "power", d: "M", why: "<b>Energy</b>." },
      { s: "V = ε − Ir.", o: ["EMF and internal resistance", "Kirchhoff", "Ohm", "Drift"], a: 0, c: "emf", d: "E", why: "<b>EMF</b>." },
      { s: "Headlights dim when the starter motor runs.", o: ["Internal resistance drop", "Wheatstone", "Mobility", "Ohm's law"], a: 0, c: "emf", d: "C", why: "<b>Ir drop</b>." },
      { s: "(ε₁r₂ + ε₂r₁)/(r₁ + r₂).", o: ["Cells in parallel", "Cells in series", "Bridge", "Power"], a: 0, c: "cellcomb", d: "M", why: "<b>Parallel cells</b>." },
      { s: "Currents in = currents out at a node.", o: ["Kirchhoff's junction rule", "Loop rule", "Ohm", "Bridge"], a: 0, c: "kirch", d: "E", why: "<b>Junction rule</b>." },
      { s: "A negative answer shows the current flows the other way.", o: ["Kirchhoff's rules", "Mobility", "Power", "Drift"], a: 0, c: "kirch", d: "M", why: "<b>Kirchhoff</b>." },
      { s: "No current through the galvanometer when P/Q = R/S.", o: ["Wheatstone bridge", "Kirchhoff only", "EMF", "Power"], a: 0, c: "wheat", d: "C", why: "<b>Bridge</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["neAv_d.", "Electric current and drift velocity", "current"], ["v_d/E.", "Mobility and conductivity", "mobility"], ["ρl/A.", "Resistivity and temperature dependence", "rho"], ["ε − Ir.", "EMF and internal resistance", "emf"], ["ΣΔV = 0.", "Kirchhoff's rules", "kirch"], ["P/Q = R/S.", "Wheatstone bridge", "wheat"]] }
    ],
    wrong: [
      { stmts: ["Resistivity depends on material.", "R = ρl/A.", "Resistivity depends on length.", "Stretching a wire raises R."], a: 2, c: "rho", why: "ρ does <b>not</b> depend on length." },
      { stmts: ["V = ε − Ir.", "Short-circuit current = ε/r.", "Terminal voltage exceeds emf while discharging.", "Identical cells in parallel: r/2."], a: 2, c: "emf", why: "V is <b>less</b> than ε." },
      { stmts: ["Junction rule: charge conservation.", "Loop rule: energy conservation.", "Wheatstone balance depends on emf.", "Balanced bridge: P/Q = R/S."], a: 2, c: "wheat", why: "Balance depends only on <b>ratios</b>." }
    ],
    para: [
      { target: "EMF and internal resistance", c: "emf", sents: ["Ravi measured 12 V across a battery with nothing connected.", "With a lamp connected the reading fell to 11 V because some voltage was used inside the battery.", "The battery was red.", "It was a holiday."], a: 1, why: "<b>Internal resistance</b>." },
      { target: "Wheatstone bridge", c: "wheat", sents: ["Four resistors were arranged in a diamond with a galvanometer across the middle.", "The student adjusted one resistor until the galvanometer read zero.", "The lab was quiet.", "She used a red pen."], a: 1, why: "<b>Bridge</b>." },
      { target: "Resistivity and temperature dependence", c: "rho", sents: ["A heater coil was tested cold and then hot.", "Its resistance rose from 10 Ω to 12 Ω as it warmed up.", "The coil glowed orange.", "The room had a fan."], a: 1, why: "<b>Temperature dependence</b>." }
    ],
    explain: [
      { s: "A semiconductor conducts better when warm.", o: ["More charge carriers are freed", "Electrons slow down", "Resistivity rises", "Ohm's law holds"], a: 0, c: "rho", why: "<b>More carriers</b>." },
      { s: "The 4 V cell gets a negative current in the circuit with the 10 V cell.", o: ["The higher node voltage pushes current into it, charging it", "It is short-circuited", "Kirchhoff fails", "Its emf is negative"], a: 0, c: "kirch", why: "<b>Charging</b>." },
      { s: "Doubling length and halving area makes R four times.", o: ["R ∝ l/A", "R ∝ A/l", "ρ changes", "Current doubles"], a: 0, c: "rho", why: "<b>R = ρl/A</b>." },
      { s: "Conductivity rises if electrons collide less often.", o: ["Larger τ in σ = ne²τ/m", "Smaller n", "Larger mass", "Larger ρ"], a: 0, c: "mobility", why: "<b>Larger τ</b>." }
    ]
  }
});
