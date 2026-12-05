/* Printable packs · Class XII Physics · Ch 7 Alternating Current. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "7", subject: "Physics", title: "Alternating Current",
...PR.num,
passMeta: "Free printable CBSE Class XII Physics Chapter 7 Alternating Current pack for weak students: rms values, reactance, series LCR circuit, impedance, resonance, power factor and transformer, with solved numericals and practice.",
topMeta: "Free printable CBSE Class XII Physics Alternating Current pack for full marks: phasor diagrams, impedance and phase angle, resonance, wattless current, transformer losses, traps and HOTS questions with answer key.",
passCard: "For students who find Physics hard: about 4 pages. rms values, reactance, impedance, resonance and transformer formulas as tables, solved numericals (incl. a 5-mark LCR question), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: phasors, impedance, resonance, power factor, wattless current and transformers, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.physPass,
  pages: 4,
  lead: "This chapter carries <b>2–5 marks</b>. Learn <b>rms</b>, <b>X_L and X_C</b>, the <b>impedance triangle</b>, <b>resonance</b> and the <b>transformer ratio</b>.",
  topics: [
    { h: "rms values", html: T(["Item", "Formula"], [
        ["Voltage", "v = V₀ sin ωt, ω = 2πf"],
        ["rms current", "I_rms = I₀/√2 ≈ 0.707 I₀"],
        ["rms voltage", "V_rms = V₀/√2 (220 V mains → V₀ ≈ 311 V)"]
      ]) },
    { h: "Single elements", html: T(["Element", "Reactance", "Phase"], [
        ["Resistor R", "R", "V and I in phase"],
        ["Inductor L", "X_L = ωL", "I lags V by π/2"],
        ["Capacitor C", "X_C = 1/ωC", "I leads V by π/2"]
      ]) },
    { h: "Series LCR", html: T(["Item", "Formula"], [
        ["Impedance", "Z = √(R² + (X_L − X_C)²)"],
        ["Current", "I = V/Z"],
        ["Phase angle", "tan φ = (X_L − X_C)/R"],
        ["Resonance", "X_L = X_C, ω₀ = 1/√(LC), Z = R, I maximum"],
        ["Power", "P = V_rms I_rms cos φ; cos φ = R/Z"]
      ]) },
    { h: "Transformer", html: T(["Item", "Formula"], [
        ["Ratio", "V_s/V_p = N_s/N_p = I_p/I_s (ideal)"],
        ["Step-up", "N_s > N_p"],
        ["Losses", "Copper (I²R), eddy currents, hysteresis, flux leakage"]
      ]) }
  ],
  facts: [
    "Average power in a <b>pure L or pure C</b> is zero (cos 90° = 0).",
    "A capacitor <b>blocks DC</b> (X_C → ∞ when f = 0).",
    "Power factor at resonance = <b>1</b>.",
    "A transformer works on <b>mutual induction</b>; it does not work on DC.",
    "Laminated cores reduce eddy current loss."
  ],
  solved: [
    { t: "Solved 1 · Power", m: 1, c: "AC flows through a pure inductor.",
      q: "What is the average power?",
      a: ["<b>Zero</b>, since φ = 90° and cos φ = 0. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Peak value", m: 2, c: "Mains supply is 220 V rms.",
      q: "Find the peak voltage.",
      a: ["V₀ = √2 × V_rms = 1.414 × 220 ≈ <b>311 V</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Inductor", m: 3, c: "A 0.5 H inductor is connected to 220 V, 50 Hz.",
      q: "Find X_L and the rms current.",
      a: ["X_L = 2πfL = 2π × 50 × 0.5 ≈ <b>157 Ω</b>. <span class=\"mk\">(1½)</span>", "I = 220/157 ≈ <b>1.4 A</b>. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 4 · Series LCR (5 marks)", m: 5, c: "Series LCR: R = 30 Ω, X_L = 80 Ω, X_C = 40 Ω, supply 200 V rms.",
      q: "Draw the phasor diagram, derive Z, and find Z, I, power factor and power.",
      a: ["Phasors: V_R along I; V_L ahead by 90°; V_C behind by 90°. V² = V_R² + (V_L − V_C)² ⇒ <b>Z = √(R² + (X_L − X_C)²)</b>. <span class=\"mk\">(2)</span>",
        "Z = √(900 + 1600) = <b>50 Ω</b>; I = 200/50 = <b>4 A</b>. <span class=\"mk\">(1½)</span>",
        "cos φ = R/Z = <b>0.6</b>; P = 200 × 4 × 0.6 = <b>480 W</b>. <span class=\"mk\">(1½)</span>"] }
  ],
  mcq: [
    "In a pure capacitor, current: (a) lags V by π/2 (b) leads V by π/2 (c) is in phase (d) leads by π",
    "At resonance in series LCR, impedance is: (a) zero (b) R (c) maximum (d) X_L + X_C",
    "A transformer works on: (a) self-induction (b) mutual induction (c) DC (d) eddy currents",
    "A capacitor in a DC circuit (steady state): (a) passes current (b) blocks current (c) acts as a wire (d) heats"
  ],
  practice: [
    { t: "P1 · Power factor", m: 1, c: "What is the power factor of a series LCR circuit at resonance?", n: 1 },
    { t: "P2 · Reactance", m: 2, c: "Find X_C for a 10 µF capacitor at 50 Hz.", n: 2 },
    { t: "P3 · Resonance", m: 2, c: "Find the resonant frequency for L = 0.1 H and C = 10 µF.", n: 2 },
    { t: "P4 · Transformer", m: 2, c: "A transformer steps 220 V down to 11 V. The primary has 1000 turns. Find the secondary turns.", n: 2 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Series LCR: R = 40 Ω, X_L = 100 Ω, X_C = 70 Ω, 100 V rms. Find Z, I, the phase angle (lead or lag), power factor and power.", n: 8 }
  ],
  key: [
    "<b>P1</b> <b>1</b>.",
    "<b>P2</b> X_C = 1/(2π × 50 × 10⁻⁵) ≈ <b>318 Ω</b>.",
    "<b>P3</b> ω₀ = 1/√(LC) = 1000 rad/s ⇒ f₀ ≈ <b>159 Hz</b>.",
    "<b>P4</b> N_s = 1000 × 11/220 = <b>50</b>.",
    "<b>P5</b> Z = √(1600 + 900) = <b>50 Ω</b>; I = <b>2 A</b>; tan φ = 30/40 ⇒ φ ≈ 37°, <b>current lags</b>; cos φ = <b>0.8</b>; P = <b>160 W</b>.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.physTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 2–5 marks: a series LCR or resonance question, plus transformer or rms MCQs.",
  weights: [
    ["Series LCR: Z, φ, power", "★★★", "Adding X_L and X_C instead of subtracting"],
    ["Resonance", "★★★", "Saying current is minimum"],
    ["Phase in L and C (MCQ/A–R)", "★★★", "Swapping lead and lag"],
    ["Transformer and losses", "★★", "Saying it steps up power"],
    ["rms values", "★★", "Using peak in power formulas"]
  ],
  defs: [
    "<b>rms value:</b> the steady DC value that gives the same heating in a resistor.",
    "<b>Inductive reactance:</b> X_L = ωL, the opposition of an inductor to AC.",
    "<b>Impedance:</b> total opposition of an LCR circuit, Z = V/I.",
    "<b>Resonance:</b> the condition X_L = X_C, where current is maximum.",
    "<b>Power factor:</b> cos φ = R/Z."
  ],
  traps: [
    ["Current lags voltage in a capacitor.", "<b>False.</b> It leads by π/2."],
    ["Average power in a pure inductor is zero.", "<b>True.</b>"],
    ["At resonance, current is minimum.", "<b>False.</b> Maximum (Z = R)."],
    ["A transformer can step up DC.", "<b>False.</b>"],
    ["A step-up transformer increases power.", "<b>False.</b> Power stays same (ideal)."],
    ["X_C decreases as frequency rises.", "<b>True.</b>"],
    ["AC ammeters read rms values.", "<b>True.</b>"],
    ["Power factor can exceed 1.", "<b>False.</b>"]
  ],
  extra: [
    { h: "Wattless current", html: '<p>If current I_rms lags V by φ, split it into I cos φ (in phase, does work) and <b>I sin φ</b> (90° out of phase). The second part gives <b>zero average power</b>, so it is called wattless current.</p>' }
  ],
  bad: "Z = R + X_L + X_C = 30 + 80 + 40 = 150 Ω.",
  good: "V_L and V_C are opposite in phase, so they subtract, and V_R is at 90° to them: <b>Z = √(R² + (X_L − X_C)²)</b> = √(30² + 40²) = <b>50 Ω</b>.",
  keywords: "alternating current · rms value · peak value · phasor · inductive reactance · capacitive reactance · impedance · phase angle · series LCR · resonance · power factor · wattless current · transformer · turns ratio · eddy current loss · lamination.",
  hots: [
    { t: "H1 · Bulb and capacitor", m: 2, c: "A bulb and a capacitor are in series with an AC source.",
      q: "What happens to the bulb's brightness if C is increased?",
      a: ["X_C = 1/ωC falls ⇒ Z falls ⇒ current rises ⇒ bulb becomes <b>brighter</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Resonant circuit", m: 3, c: "Series LCR: L = 1 H, C = 4 µF, R = 100 Ω, 200 V rms.",
      q: "Find ω₀, f₀ and the current at resonance.",
      a: ["ω₀ = 1/√(4 × 10⁻⁶) = <b>500 rad/s</b>; f₀ ≈ <b>79.6 Hz</b>. <span class=\"mk\">(2)</span>", "I = V/R = <b>2 A</b>. <span class=\"mk\">(1)</span>"] },
    { t: "H3 · Efficiency", m: 2, c: "A transformer takes 1000 W and delivers 900 W.",
      q: "Find its efficiency and name two losses.",
      a: ["η = 900/1000 = <b>90%</b>; copper (I²R) loss and eddy current loss. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Derive the resonant frequency of a series LCR circuit and explain why current is maximum there. Find f₀ and the resonant current for L = 0.1 H, C = 1 µF, R = 50 Ω, 100 V rms.", n: 8 },
    { t: "T2 · rms", m: 2, c: "i = 5 sin(100πt) A. Find I_rms and the frequency.", n: 2 },
    { t: "T3 · MCQ", m: 1, c: "In a pure inductor, current: (a) lags V by π/2 (b) leads V by π/2 (c) is in phase (d) lags by π" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: A capacitor blocks DC. R: X_C = 1/ωC is infinite when ω = 0. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Transformer", m: 2, c: "Ideal step-up transformer: N_p = 100, N_s = 2000, V_p = 220 V, I_s = 0.1 A. Find V_s and I_p.", n: 2 }
  ],
  key: [
    "<b>T1</b> Z = R when X_L = X_C ⇒ ω₀ = 1/√(LC); Z is minimum so I is maximum. ω₀ = 1/√(10⁻⁷) ≈ 3162 rad/s ⇒ f₀ ≈ <b>503 Hz</b>; I = V/R = <b>2 A</b>.",
    "<b>T2</b> I_rms = 5/√2 ≈ <b>3.54 A</b>; f = <b>50 Hz</b>.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> V_s = <b>4400 V</b>; I_p = 0.1 × 20 = <b>2 A</b>."
  ]
}
});
