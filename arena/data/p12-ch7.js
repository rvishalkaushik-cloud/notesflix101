/* Revision Arena · Class XII Physics · Chapter 7 · Alternating Current (rationalised: no LC oscillations). Original examples; every number recomputed. */
NFArena.register({
  id: "p12-ch7", cls: "XII", subject: "Physics", unit: "Chapter", num: "7",
  title: "Alternating Current",
  tagline: "Peak and rms values, AC through R, L and C, reactance and impedance, series LCR, resonance, power factor, wattless current and the transformer.",
  notesLink: "../#p12-ch7",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Physics hard: about 4 pages. rms values, reactance, impedance, resonance and transformer formulas as tables, solved numericals (incl. a 5-mark LCR question), MCQs and practice. Free to view, print and download as PDF.", url:"print/p12-ch7-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: phasors, impedance, resonance, power factor, wattless current and transformers, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/p12-ch7-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    rms: { n: "Peak and rms values", s: "basics" },
    rlc1: { n: "AC through R, L and C alone", s: "basics" },
    react: { n: "Reactance and phasors", s: "basics" },
    lcr: { n: "Series LCR circuit and impedance", s: "lcr" },
    reson: { n: "Resonance and quality factor", s: "lcr" },
    power: { n: "Power, power factor and wattless current", s: "power" },
    trans: { n: "Transformer", s: "power" }
  },
  overview: {
    text: "An <b>alternating</b> voltage v = V₀ sin ωt has <b>rms value</b> V₀/√2, which is what meters read. In a <b>resistor</b>, V and I are in phase; in an <b>inductor</b>, V leads I by 90° (X<sub>L</sub> = ωL); in a <b>capacitor</b>, I leads V by 90° (X<sub>C</sub> = 1/ωC). In a <b>series LCR</b> circuit the <b>impedance</b> is Z = √(R² + (X<sub>L</sub> − X<sub>C</sub>)²), and at <b>resonance</b> (X<sub>L</sub> = X<sub>C</sub>) Z = R and current is maximum. Average power is P = V<sub>rms</sub>I<sub>rms</sub> cos φ. A <b>transformer</b> changes AC voltage: V<sub>s</sub>/V<sub>p</sub> = N<sub>s</sub>/N<sub>p</sub>.",
    points: [
      "V_rms = V₀/√2 ≈ 0.707 V₀; 220 V mains has a peak of about 311 V.",
      "X_L = 2πfL; X_C = 1/(2πfC); tan φ = (X_L − X_C)/R.",
      "Resonance: ω₀ = 1/√(LC); Q = ω₀L/R.",
      "Power factor cos φ = R/Z; pure L or C: P = 0 (wattless)."
    ],
    map: {
      center: "Alternating current",
      branches: [
        { t: "Values", c: ["Peak V₀", "rms V₀/√2", "Average over cycle"] },
        { t: "R, L, C", c: ["In phase", "V leads (L)", "I leads (C)", "X_L, X_C"] },
        { t: "LCR", c: ["Z", "Phase φ", "Resonance", "Q factor"] },
        { t: "Power", c: ["VI cos φ", "Wattless current", "Transformer", "Transmission"] }
      ]
    }
  },
  sections: [
    {
      id: "basics", title: "AC through R, L and C", sub: "Phase and reactance", icon: "〰️", color: "#2F6BFF",
      quick: [
        "<b>v = V₀ sin ωt</b>, ω = 2πf. <b>V<sub>rms</sub> = V₀/√2</b>, I<sub>rms</sub> = I₀/√2. A peak of 311 V gives 220 V rms.",
        "<b>Resistor</b>: V and I <b>in phase</b>; I<sub>rms</sub> = V<sub>rms</sub>/R.",
        "<b>Inductor</b>: V <b>leads</b> I by π/2; <b>X<sub>L</sub> = ωL</b>. L = 0.1 H at 50 Hz: X<sub>L</sub> = 10π ≈ 31.4 Ω.",
        "<b>Capacitor</b>: I <b>leads</b> V by π/2; <b>X<sub>C</sub> = 1/(ωC)</b>. C = 100 μF at 50 Hz: X<sub>C</sub> ≈ 31.8 Ω.",
        "X<sub>L</sub> rises with frequency (an inductor blocks high f); X<sub>C</sub> falls with frequency (a capacitor blocks DC, f = 0).",
        "<b>Phasors</b>: rotating vectors whose projections give instantaneous values."
      ],
      cards: [
        { t: "Phase hook", tag: "hook", b: "<p><b>“ELI the ICE man.”</b> In L, E (voltage) leads I; in C, I leads E.</p>" }
      ],
      exam: ["Draw phasor diagrams for L and C.", "Write units of reactance (Ω)."]
    },
    {
      id: "lcr", title: "Series LCR and resonance", sub: "Impedance and the tuned circuit", icon: "📻", color: "#12B5A6",
      quick: [
        "<b>Z = √(R² + (X<sub>L</sub> − X<sub>C</sub>)²)</b>; I<sub>rms</sub> = V<sub>rms</sub>/Z.",
        "<b>tan φ = (X<sub>L</sub> − X<sub>C</sub>)/R</b>. X<sub>L</sub> > X<sub>C</sub>: voltage leads (inductive); X<sub>C</sub> > X<sub>L</sub>: current leads (capacitive).",
        "R = 30 Ω, X<sub>L</sub> = 80 Ω, X<sub>C</sub> = 40 Ω: Z = √(900 + 1600) = 50 Ω; on 200 V, I = 4 A.",
        "<b>Resonance</b>: X<sub>L</sub> = X<sub>C</sub> ⇒ <b>ω₀ = 1/√(LC)</b>; Z = R (minimum), current maximum, φ = 0.",
        "L = 0.1 H, C = 10 μF: ω₀ = 1/√(10⁻⁶) = 1000 rad/s, f₀ ≈ 159 Hz.",
        "<b>Quality factor Q = ω₀L/R</b> = 1/(ω₀CR). With R = 10 Ω: Q = 10. Larger Q means sharper tuning (radio receivers)."
      ],
      cards: [
        { t: "Worked: phase angle", tag: "numerical", b: "<p>tan φ = (80 − 40)/30 = 4/3 ⇒ φ ≈ 53°, voltage <b>leading</b>: the circuit is inductive.</p>" }
      ],
      exam: ["Show Z with the subtraction X_L − X_C.", "State three features of resonance."]
    },
    {
      id: "power", title: "Power and the transformer", sub: "Using and moving AC", icon: "🔌", color: "#FF8A1F",
      quick: [
        "<b>P = V<sub>rms</sub>I<sub>rms</sub> cos φ</b>; <b>power factor cos φ = R/Z</b>.",
        "For the LCR above: cos φ = 30/50 = 0.6, P = 200 × 4 × 0.6 = 480 W = I²R ✓.",
        "Pure L or pure C: φ = 90°, cos φ = 0 ⇒ <b>P = 0</b>. The current component I sin φ is the <b>wattless current</b>.",
        "<b>Transformer</b> (works on mutual induction, AC only): <b>V<sub>s</sub>/V<sub>p</sub> = N<sub>s</sub>/N<sub>p</sub> = I<sub>p</sub>/I<sub>s</sub></b> (ideal).",
        "N<sub>p</sub> = 100, N<sub>s</sub> = 2000, V<sub>p</sub> = 220 V ⇒ V<sub>s</sub> = 4400 V (step-up). Losses: copper (I²R), eddy currents (reduced by a laminated core), hysteresis, flux leakage.",
        "Power is transmitted at <b>high voltage</b>: 10 kW at 200 V needs 50 A; at 20 kV only 0.5 A, so I²R loss falls 10⁴ times."
      ],
      cards: [
        { t: "Worked: efficiency", tag: "numerical", b: "<p>A transformer takes 1000 W and delivers 900 W: efficiency = 900/1000 = <b>90%</b>; 100 W is lost as heat in windings and core.</p>" }
      ],
      exam: ["Give the reason for a laminated core.", "Explain why transmission voltage is high."]
    }
  ],
  flashcards: [
    { k: "Formula", c: "rms", q: "rms voltage?", a: "V₀/√2." },
    { k: "Example", c: "rms", q: "Peak of 220 V mains?", a: "≈ 311 V." },
    { k: "Phase", c: "rlc1", q: "Phase in a pure resistor?", a: "V and I in phase." },
    { k: "Phase", c: "rlc1", q: "Phase in a pure inductor?", a: "V leads I by 90°." },
    { k: "Phase", c: "rlc1", q: "Phase in a pure capacitor?", a: "I leads V by 90°." },
    { k: "Formula", c: "react", q: "Inductive reactance?", a: "X_L = ωL = 2πfL." },
    { k: "Formula", c: "react", q: "Capacitive reactance?", a: "X_C = 1/(ωC)." },
    { k: "Fact", c: "react", q: "Why does a capacitor block DC?", a: "X_C → ∞ when f = 0." },
    { k: "Formula", c: "lcr", q: "Impedance of series LCR?", a: "√(R² + (X_L − X_C)²)." },
    { k: "Formula", c: "lcr", q: "Phase angle of LCR?", a: "tan φ = (X_L − X_C)/R." },
    { k: "Formula", c: "reson", q: "Resonant frequency?", a: "ω₀ = 1/√(LC)." },
    { k: "Fact", c: "reson", q: "Impedance at resonance?", a: "Z = R (minimum)." },
    { k: "Formula", c: "reson", q: "Quality factor?", a: "Q = ω₀L/R." },
    { k: "Formula", c: "power", q: "Average AC power?", a: "V_rms I_rms cos φ." },
    { k: "Formula", c: "power", q: "Power factor?", a: "cos φ = R/Z." },
    { k: "Definition", c: "power", q: "Wattless current?", a: "Current in a circuit with zero average power (pure L or C)." },
    { k: "Formula", c: "trans", q: "Transformer ratio?", a: "Vs/Vp = Ns/Np = Ip/Is." },
    { k: "Fact", c: "trans", q: "Why is the core laminated?", a: "To reduce eddy-current losses." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Mains voltage",
      text: "<p>The mains supply in a home is 220 V rms at 50 Hz.</p>",
      qs: [
        { q: "Find the peak voltage and the angular frequency.", m: 2, type: "rms", c: "rms", hint: "V₀ = √2 V_rms.", points: [{ p: "V₀ = 220√2 ≈ 311 V", m: 1, k: ["311"] }, { p: "ω = 2π × 50 ≈ 314 rad/s", m: 1, k: ["314", "100π"] }], structure: ["V₀, ω."], model: "<p>V₀ = √2 × 220 ≈ <b>311 V</b>; ω = 2πf = 100π ≈ <b>314 rad/s</b>.</p>" },
        { q: "Why do appliances need insulation rated above 220 V?", m: 1, type: "Reason", c: "rms", hint: "Peak.", points: [{ p: "The voltage actually reaches about 311 V each cycle", m: 1, k: ["peak", "311"] }], structure: ["One line."], model: "<p>The instantaneous voltage reaches the <b>peak of about 311 V</b> twice each cycle.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Coil and capacitor at 50 Hz",
      text: "<p>A 0.1 H coil and, separately, a 100 μF capacitor are each connected to 220 V, 50 Hz mains.</p>",
      qs: [
        { q: "Find the reactance of each.", m: 2, type: "Reactance", c: "react", hint: "2πfL; 1/2πfC.", points: [{ p: "X_L = 2π × 50 × 0.1 ≈ 31.4 Ω", m: 1, k: ["31.4"] }, { p: "X_C = 1/(2π × 50 × 10⁻⁴) ≈ 31.8 Ω", m: 1, k: ["31.8"] }], structure: ["Two values."], model: "<p>X<sub>L</sub> = 2πfL = 10π ≈ <b>31.4 Ω</b>; X<sub>C</sub> = 1/(2πfC) = 1/(0.0314) ≈ <b>31.8 Ω</b>.</p>" },
        { q: "Find the rms current through the coil and state its phase.", m: 1, type: "Current", c: "rlc1", hint: "V/X_L.", points: [{ p: "I = 220/31.4 ≈ 7 A, lagging V by 90°", m: 1, k: ["7", "lag"] }], structure: ["One line."], model: "<p>I = 220/31.4 ≈ <b>7 A</b>, <b>lagging</b> the voltage by 90°.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "A series LCR circuit",
      text: "<p>A series circuit has R = 30 Ω, X<sub>L</sub> = 80 Ω and X<sub>C</sub> = 40 Ω, connected to 200 V rms.</p>",
      qs: [
        { q: "Find the impedance, current and phase angle.", m: 3, type: "LCR", c: "lcr", hint: "Z = √(R² + (X_L − X_C)²).", points: [{ p: "Z = √(900 + 1600) = 50 Ω", m: 1, k: ["50"] }, { p: "I = 200/50 = 4 A", m: 1, k: ["4"] }, { p: "tan φ = 4/3, φ ≈ 53°, voltage leads", m: 1, k: ["53", "4/3"] }], structure: ["Z, I, φ."], model: "<p>Z = √(30² + 40²) = <b>50 Ω</b>; I = 200/50 = <b>4 A</b>; tan φ = 40/30 = 4/3 ⇒ <b>φ ≈ 53°</b>, voltage leading (inductive).</p>" },
        { q: "Find the power factor and the power used.", m: 2, type: "Power", c: "power", hint: "R/Z.", points: [{ p: "cos φ = 30/50 = 0.6", m: 1, k: ["0.6"] }, { p: "P = 200 × 4 × 0.6 = 480 W", m: 1, k: ["480"] }], structure: ["cos φ, P."], model: "<p>cos φ = R/Z = <b>0.6</b>; P = VI cos φ = <b>480 W</b> (= I²R = 16 × 30 ✓).</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Tuning a radio",
      text: "<p>A radio's tuning circuit has L = 0.1 H, C = 10 μF and R = 10 Ω.</p>",
      qs: [
        { q: "Find the resonant angular frequency and frequency.", m: 2, type: "Resonance", c: "reson", hint: "1/√(LC).", points: [{ p: "ω₀ = 1/√(0.1 × 10⁻⁵) = 1000 rad/s", m: 1, k: ["1000"] }, { p: "f₀ = 1000/2π ≈ 159 Hz", m: 1, k: ["159"] }], structure: ["ω₀, f₀."], model: "<p>ω₀ = 1/√(LC) = 1/√(10⁻⁶) = <b>1000 rad/s</b>; f₀ = ω₀/2π ≈ <b>159 Hz</b>.</p>" },
        { q: "Find the Q factor and say what a larger Q means for tuning.", m: 2, type: "Q factor", c: "reson", hint: "ω₀L/R.", points: [{ p: "Q = 1000 × 0.1/10 = 10", m: 1, k: ["10"] }, { p: "Larger Q: sharper resonance, better selection of one station", m: 1, k: ["sharper", "selective"] }], structure: ["Q, meaning."], model: "<p>Q = ω₀L/R = 100/10 = <b>10</b>. A larger Q gives a <b>sharper</b> peak, so the receiver picks one station more <b>selectively</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Sending power to a village",
      text: "<p>A small plant sends 10 kW to a village through lines of total resistance 2 Ω. It can send it at 200 V or step it up to 20 kV with a transformer.</p>",
      qs: [
        { q: "Compare the line current and power lost in the two cases.", m: 3, type: "Transmission", c: "trans", hint: "I = P/V; I²R.", points: [{ p: "200 V: I = 50 A, loss = 50² × 2 = 5000 W", m: 1, k: ["50 a", "5000"] }, { p: "20 kV: I = 0.5 A, loss = 0.5 W", m: 1, k: ["0.5 a", "0.5 w"] }, { p: "Loss falls 10⁴ times", m: 1, k: ["10⁴", "10000"] }], structure: ["Two cases, ratio."], model: "<p>At 200 V: I = 10,000/200 = 50 A, loss = I²R = 2500 × 2 = <b>5000 W</b> (half the power!).</p><p>At 20 kV: I = 0.5 A, loss = 0.25 × 2 = <b>0.5 W</b>.</p><p>The loss is <b>10⁴ times smaller</b> at high voltage.</p>" },
        { q: "The step-up transformer has 100 primary turns. How many secondary turns are needed to go from 200 V to 20 kV?", m: 2, type: "Transformer", c: "trans", hint: "Ns/Np = Vs/Vp.", points: [{ p: "Ns/Np = 20,000/200 = 100", m: 1, k: ["100"] }, { p: "Ns = 10,000", m: 1, k: ["10,000", "10000"] }], structure: ["Ratio, turns."], model: "<p>N<sub>s</sub>/N<sub>p</sub> = V<sub>s</sub>/V<sub>p</sub> = 100 ⇒ <b>N<sub>s</sub> = 10,000 turns</b>.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "rms", q: "The rms value of an AC of peak 10 A is:", o: ["7.07 A", "10 A", "14.1 A", "5 A"], a: 0, hint: "I₀/√2.", why: "<b>7.07 A</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "rlc1", q: "In a pure inductor, the current:", o: ["Lags the voltage by 90°", "Leads by 90°", "Is in phase", "Lags by 180°"], a: 0, hint: "ELI.", why: "<b>Lags by 90°</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "trans", q: "A transformer works on the principle of:", o: ["Mutual induction", "Self-induction only", "Electrostatic induction", "Ohm's law"], a: 0, hint: "Two coils.", why: "<b>Mutual induction</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "lcr", q: "R = 30 Ω, X_L = 80 Ω, X_C = 40 Ω. Z =", o: ["50 Ω", "150 Ω", "70 Ω", "10 Ω"], a: 0, hint: "√(30² + 40²).", why: "<b>50 Ω</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "reson", q: "L = 0.1 H, C = 10 μF. ω₀ =", o: ["1000 rad/s", "100 rad/s", "10⁴ rad/s", "159 rad/s"], a: 0, hint: "1/√(LC).", why: "<b>1000 rad/s</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "power", q: "Average power in a pure capacitor in an AC circuit is:", o: ["Zero", "VI", "VI/2", "Maximum"], a: 0, hint: "cos 90°.", why: "<b>Zero</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "react", q: "If the frequency is doubled, the reactance of a capacitor:", o: ["Halves", "Doubles", "Is unchanged", "Becomes four times"], a: 0, hint: "1/ωC.", why: "<b>Halves</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "trans", q: "An ideal transformer steps 220 V up to 4400 V. If the primary current is 10 A, the secondary current is:", o: ["0.5 A", "200 A", "10 A", "20 A"], a: 0, hint: "VpIp = VsIs.", why: "<b>0.5 A</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "reson", q: "At resonance, the current in a series LCR circuit is maximum.", r: "At resonance, X_L = X_C and Z = R.", a: 0, hint: "Minimum Z.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "trans", q: "The core of a transformer is laminated.", r: "Lamination reduces eddy currents in the core.", a: 0, hint: "Loss.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "react", q: "A capacitor allows DC to pass easily.", r: "Capacitive reactance falls as frequency rises.", a: 3, hint: "f = 0.", why: "A is false (X_C infinite for DC); R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "rms", q: "AC voltmeters read rms values.", a: true, hint: "Effective value.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "trans", q: "A transformer can step up DC voltage.", a: false, hint: "Needs changing flux.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "power", q: "Power factor at resonance in a series LCR circuit is 1.", a: true, hint: "φ = 0.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "rlc1", q: "Match the element with the phase relation.", pairs: [["Resistor", "V and I in phase"], ["Inductor", "V leads I by 90°"], ["Capacitor", "I leads V by 90°"], ["LCR at resonance", "φ = 0"]], hint: "ELI ICE.", why: "Phase relations." },
    { id: "q16", t: "match", d: "M", m: 4, c: "lcr", q: "For R = 30 Ω, X_L = 80 Ω, X_C = 40 Ω on 200 V, match.", pairs: [["Impedance", "50 Ω"], ["Current", "4 A"], ["Power factor", "0.6"], ["Power", "480 W"]], hint: "Compute.", why: "Computed." },
    { id: "q17", t: "match", d: "M", m: 4, c: "react", q: "Match the quantity with its formula.", pairs: [["X_L", "ωL"], ["X_C", "1/(ωC)"], ["ω₀", "1/√(LC)"], ["Q factor", "ω₀L/R"]], hint: "Standard.", why: "Standard." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "rms", q: "V_rms = V₀ / ______.", acc: ["√2", "root 2", "sqrt2", "1.414"], hint: "0.707.", why: "<b>√2</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "react", q: "X_L of 0.1 H at 50 Hz ≈ ______ Ω.", acc: ["31.4", "10π"], hint: "2πfL.", why: "<b>31.4</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "trans", q: "Np = 100, Ns = 2000, Vp = 220 V gives Vs = ______ V.", acc: ["4400"], hint: "× 20.", why: "<b>4400</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "reson", q: "L = 0.1 H, ω₀ = 1000 rad/s, R = 10 Ω gives Q = ______.", acc: ["10"], hint: "ω₀L/R.", why: "<b>10</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "power", q: "What is the current in a circuit that uses no average power called?", acc: ["wattless current", "wattless"], hint: "No watts.", why: "<b>Wattless current</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "lcr", q: "In a series LCR circuit with X_C > X_L, which leads: current or voltage?", acc: ["current"], hint: "Capacitive.", why: "<b>Current</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "rlc1", q: "Show that the current in a pure inductor lags the voltage by π/2 and write X_L.", hint: "v = L di/dt.", why: "", points: [{ p: "v = V₀ sin ωt = L di/dt", m: 1, k: ["l di/dt"] }, { p: "i = −(V₀/ωL) cos ωt = I₀ sin(ωt − π/2)", m: 1, k: ["π/2", "cos"] }, { p: "I₀ = V₀/ωL ⇒ X_L = ωL", m: 1, k: ["ωl"] }], model: "<p>For a pure inductor, V₀ sin ωt = L di/dt ⇒ di = (V₀/L) sin ωt dt.</p><p>Integrating: i = −(V₀/ωL) cos ωt = I₀ sin(ωt − π/2), so current <b>lags by π/2</b>.</p><p>I₀ = V₀/(ωL), so <b>X<sub>L</sub> = ωL</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "power", q: "Explain wattless current and why a choke coil is preferred to a resistor to reduce current in AC circuits.", hint: "cos φ ≈ 0.", why: "", points: [{ p: "Wattless current: component I sin φ that gives zero average power", m: 1, k: ["i sin φ", "zero power"] }, { p: "In a pure inductor φ = 90°, so P = 0", m: 1, k: ["90°", "p = 0"] }, { p: "Choke limits current with almost no energy loss; a resistor wastes I²R", m: 1, k: ["no loss", "i²r"] }], model: "<p>The <b>wattless current</b> is the part of the current (I sin φ) that is 90° out of phase with V and so gives <b>zero average power</b>.</p><p>A <b>choke</b> (nearly pure inductor) has φ ≈ 90°, so it limits current with almost <b>no power loss</b>, while a resistor would waste energy as I²R heat.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "lcr", q: "A series circuit has R = 30 Ω, X_L = 80 Ω and X_C = 40 Ω on 200 V rms. Find Z, I, φ, the power factor and the power.", hint: "Z = 50 Ω.", why: "", points: [{ p: "Z = 50 Ω", m: 1, k: ["50"] }, { p: "I = 4 A", m: 1, k: ["4"] }, { p: "φ ≈ 53° (voltage leads)", m: 1, k: ["53"] }, { p: "cos φ = 0.6; P = 480 W", m: 1, k: ["0.6", "480"] }], model: "<p>Z = √(30² + (80 − 40)²) = <b>50 Ω</b>; I = 200/50 = <b>4 A</b>; tan φ = 40/30 ⇒ <b>φ ≈ 53°</b>, voltage leading.</p><p>cos φ = 30/50 = <b>0.6</b>; P = 200 × 4 × 0.6 = <b>480 W</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "trans", q: "Describe the principle and working of a transformer and list three energy losses with ways to reduce them.", hint: "Mutual induction.", why: "", points: [{ p: "Principle: mutual induction; changing primary current changes flux in the core", m: 1, k: ["mutual"] }, { p: "Vs/Vp = Ns/Np; step-up if Ns > Np", m: 1, k: ["ns/np"] }, { p: "Losses: copper (thick wire), eddy (laminated core)", m: 1, k: ["eddy", "laminated", "copper"] }, { p: "Hysteresis (soft iron), flux leakage (interleaved windings)", m: 1, k: ["hysteresis", "leakage"] }], model: "<p><b>Principle</b>: mutual induction. AC in the primary sets up a changing flux in the soft-iron core, which links the secondary and induces an emf. For an ideal transformer V<sub>s</sub>/V<sub>p</sub> = N<sub>s</sub>/N<sub>p</sub> (step-up if N<sub>s</sub> > N<sub>p</sub>).</p><p><b>Losses</b>: copper loss (use thick wires), eddy-current loss (laminated core), hysteresis loss (soft iron core), flux leakage (wind the coils on top of each other).</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "reson", q: "(a) Derive the impedance of a series LCR circuit using a phasor diagram. (b) Obtain the resonance condition and state two features of resonance. (c) For L = 0.1 H, C = 10 μF, R = 10 Ω on 100 V rms, find f₀, the current at resonance and Q.", hint: "V_L − V_C perpendicular to V_R.", why: "", points: [{ p: "(a) V_R along I; V_L − V_C at 90°", m: 1, k: ["phasor", "90°"] }, { p: "(a) V² = V_R² + (V_L − V_C)² ⇒ Z = √(R² + (X_L − X_C)²)", m: 1, k: ["√(r² + (x_l − x_c)²)"] }, { p: "(b) X_L = X_C ⇒ ω₀ = 1/√(LC)", m: 1, k: ["1/√(lc)"] }, { p: "(b) Z = R minimum; current maximum; φ = 0", m: 1, k: ["maximum", "z = r"] }, { p: "(c) f₀ ≈ 159 Hz; I = 100/10 = 10 A", m: 1, k: ["159", "10 a"] }, { p: "(c) Q = 10", m: 1, k: ["q = 10", "10"] }], model: "<p>(a) Taking I as reference, V<sub>R</sub> = IR is along I, V<sub>L</sub> = IX<sub>L</sub> leads by 90°, V<sub>C</sub> = IX<sub>C</sub> lags by 90°. Their resultant: V² = V<sub>R</sub>² + (V<sub>L</sub> − V<sub>C</sub>)² ⇒ <b>Z = √(R² + (X<sub>L</sub> − X<sub>C</sub>)²)</b>, tan φ = (X<sub>L</sub> − X<sub>C</sub>)/R.</p><p>(b) Z is least when X<sub>L</sub> = X<sub>C</sub>: ω₀L = 1/(ω₀C) ⇒ <b>ω₀ = 1/√(LC)</b>. At resonance Z = R, <b>current is maximum</b>, and V and I are <b>in phase</b> (power factor 1).</p><p>(c) ω₀ = 1000 rad/s ⇒ <b>f₀ ≈ 159 Hz</b>; I = V/R = <b>10 A</b>; Q = ω₀L/R = <b>10</b>.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "trans", q: "A phone charger brings 220 V down to about 5 V because it contains a:", o: ["Step-down transformer", "Step-up transformer", "Capacitor only", "Resistor only"], a: 0, hint: "Ns < Np.", why: "<b>Step-down transformer</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "trans", q: "Electricity companies transmit power at very high voltage mainly to:", o: ["Reduce I²R loss in the lines", "Increase current", "Increase frequency", "Make it safer at home"], a: 0, hint: "Lower I.", why: "<b>Reduce I²R loss</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "reson", passage: "Turning a radio dial changes the capacitance in its LCR circuit.", q: "A station is heard when the circuit is at:", o: ["Resonance with the station's frequency", "Zero current", "Maximum impedance", "DC"], a: 0, hint: "Tuning.", why: "<b>Resonance</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "reson", passage: "To tune to a higher frequency station, the capacitance must be:", q: "C should be:", o: ["Decreased", "Increased", "Unchanged", "Removed"], a: 0, hint: "ω₀ ∝ 1/√C.", why: "<b>Decreased</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "reson", passage: "Two radios have the same L and C, but one has a smaller resistance.", q: "The radio with smaller R:", o: ["Tunes more sharply (higher Q)", "Cannot tune", "Has lower f₀", "Draws no current"], a: 0, hint: "Q = ω₀L/R.", why: "<b>Higher Q</b>." }
  ],
  find: {
    mcq: [
      { s: "V₀/√2.", o: ["rms value", "Peak value", "Reactance", "Power factor"], a: 0, c: "rms", d: "E", why: "<b>rms</b>." },
      { s: "Mains reaches about 311 V twice a cycle.", o: ["Peak value", "rms", "Resonance", "Wattless"], a: 0, c: "rms", d: "M", why: "<b>Peak</b>." },
      { s: "V leads I by 90°.", o: ["AC through an inductor", "Capacitor", "Resistor", "Resonance"], a: 0, c: "rlc1", d: "E", why: "<b>Inductor</b>." },
      { s: "I leads V by 90°.", o: ["AC through a capacitor", "Inductor", "Resistor", "Transformer"], a: 0, c: "rlc1", d: "M", why: "<b>Capacitor</b>." },
      { s: "ωL.", o: ["Inductive reactance", "Capacitive reactance", "Impedance", "Q"], a: 0, c: "react", d: "E", why: "<b>X_L</b>." },
      { s: "A capacitor blocks a steady current.", o: ["X_C infinite at f = 0", "X_L", "Resonance", "Transformer"], a: 0, c: "react", d: "C", why: "<b>X_C → ∞</b>." },
      { s: "√(R² + (X_L − X_C)²).", o: ["Impedance of LCR", "Reactance", "Q", "Power factor"], a: 0, c: "lcr", d: "E", why: "<b>Impedance</b>." },
      { s: "X_L > X_C so voltage leads.", o: ["Inductive LCR circuit", "Capacitive", "Resonance", "Wattless"], a: 0, c: "lcr", d: "M", why: "<b>Inductive</b>." },
      { s: "X_L = X_C; current maximum.", o: ["Resonance", "Wattless", "Transformer", "rms"], a: 0, c: "reson", d: "E", why: "<b>Resonance</b>." },
      { s: "Sharper peak with smaller R.", o: ["Quality factor", "Power factor", "rms", "Transformer"], a: 0, c: "reson", d: "M", why: "<b>Q</b>." },
      { s: "VI cos φ.", o: ["Average power", "Reactance", "Impedance", "rms"], a: 0, c: "power", d: "E", why: "<b>Power</b>." },
      { s: "Choke limits current with no heat.", o: ["Wattless current", "Resonance", "Transformer", "rms"], a: 0, c: "power", d: "M", why: "<b>Wattless</b>." },
      { s: "R/Z.", o: ["Power factor", "Q factor", "Reactance", "Turns ratio"], a: 0, c: "power", d: "C", why: "<b>cos φ</b>." },
      { s: "Vs/Vp = Ns/Np.", o: ["Transformer", "Resonance", "Reactance", "rms"], a: 0, c: "trans", d: "E", why: "<b>Transformer</b>." },
      { s: "Laminated soft-iron core.", o: ["Transformer (reduce eddy losses)", "Capacitor", "Resonance", "Wattless"], a: 0, c: "trans", d: "M", why: "<b>Transformer</b>." },
      { s: "Lines run at 20 kV to cut losses.", o: ["Power transmission with transformers", "Resonance", "Reactance", "rms"], a: 0, c: "trans", d: "C", why: "<b>Transmission</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["V₀/√2.", "Peak and rms values", "rms"], ["ELI ICE.", "AC through R, L and C alone", "rlc1"], ["√(R² + (X_L − X_C)²).", "Series LCR circuit and impedance", "lcr"], ["1/√(LC).", "Resonance and quality factor", "reson"], ["VI cos φ.", "Power, power factor and wattless current", "power"], ["Ns/Np.", "Transformer", "trans"]] }
    ],
    wrong: [
      { stmts: ["In L, V leads I.", "In C, I leads V.", "In R, V leads I by 90°.", "At resonance φ = 0."], a: 2, c: "rlc1", why: "In R they are <b>in phase</b>." },
      { stmts: ["X_L = ωL.", "X_C = 1/ωC.", "X_C rises with frequency.", "A capacitor blocks DC."], a: 2, c: "react", why: "X_C <b>falls</b> as f rises." },
      { stmts: ["Transformers need AC.", "Lamination reduces eddy loss.", "Step-up transformers raise current.", "Vs/Vp = Ns/Np."], a: 2, c: "trans", why: "Step-up <b>lowers</b> current." }
    ],
    para: [
      { target: "Resonance and quality factor", c: "reson", sents: ["Riya turned the dial of an old radio.", "At one setting the station became loud and clear as X_L and X_C matched.", "The radio was wooden.", "Her grandfather smiled."], a: 1, why: "<b>Resonance</b>." },
      { target: "Transformer", c: "trans", sents: ["The power station's output went into a big humming box.", "Its secondary had 100 times more turns, raising 200 V to 20 kV.", "The box was painted green.", "Birds sat on the wires."], a: 1, why: "<b>Transformer</b>." },
      { target: "Power, power factor and wattless current", c: "power", sents: ["An old tube light used a choke instead of a resistor.", "The choke reduced the current while wasting almost no energy.", "The light flickered once.", "It was a classroom."], a: 1, why: "<b>Wattless current</b>." }
    ],
    explain: [
      { s: "Current is maximum at resonance.", o: ["Z is minimum (= R)", "R is zero", "L is zero", "Voltage doubles"], a: 0, c: "reson", why: "<b>Z = R</b>." },
      { s: "High-voltage lines waste less power.", o: ["Smaller current means smaller I²R", "Higher resistance", "AC has no loss", "Frequency rises"], a: 0, c: "trans", why: "<b>I²R</b>." },
      { s: "A capacitor passes high-frequency signals easily.", o: ["X_C = 1/ωC is small at high ω", "X_C is large", "It is a resistor", "Resonance"], a: 0, c: "react", why: "<b>Small X_C</b>." },
      { s: "A pure inductor uses no average power.", o: ["φ = 90°, so cos φ = 0", "No current flows", "R is large", "It is DC"], a: 0, c: "power", why: "<b>cos 90° = 0</b>." }
    ]
  }
});
