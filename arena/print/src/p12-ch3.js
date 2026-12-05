/* Printable packs · Class XII Physics · Ch 3 Current Electricity. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "3", subject: "Physics", title: "Current Electricity",
...PR.num,
passMeta: "Free printable CBSE Class XII Physics Chapter 3 Current Electricity pack for weak students: drift velocity, Ohm's law, resistivity, cells and internal resistance, Kirchhoff's laws and Wheatstone bridge, with solved numericals and practice.",
topMeta: "Free printable CBSE Class XII Physics Current Electricity pack for full marks: I = neAvd derivation, Kirchhoff network problems, cells in series and parallel, temperature dependence, traps and HOTS questions with answer key.",
passCard: "For students who find Physics hard: about 4 pages. Drift velocity, Ohm's law, cells and Kirchhoff's laws as tables, solved numericals (incl. a 5-mark question), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: drift-velocity derivation, Kirchhoff networks, combining cells, temperature effects, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.physPass,
  pages: 4,
  lead: "This chapter carries about <b>6 marks</b>. Learn <b>I = neAv_d</b>, <b>R = ρl/A</b>, <b>V = E − Ir</b> and <b>Kirchhoff's two laws</b>. Most numericals use only these.",
  topics: [
    { h: "Current and drift", html: T(["Item", "Formula"], [
        ["Current", "I = q/t, unit ampere"],
        ["Drift velocity", "v_d = eEτ/m (~10⁻⁴ m/s)"],
        ["Current and drift", "I = neAv_d"],
        ["Current density", "j = I/A = σE"],
        ["Mobility", "µ = v_d/E"]
      ]) },
    { h: "Resistance", html: T(["Item", "Formula"], [
        ["Ohm's law", "V = IR"],
        ["Resistance", "R = ρl/A"],
        ["Resistivity", "ρ = m/(ne²τ), unit Ω m"],
        ["Temperature (metals)", "R_T = R₀(1 + αΔT)"],
        ["Power", "P = VI = I²R = V²/R"]
      ]) },
    { h: "Cells", html: T(["Item", "Formula"], [
        ["Terminal voltage (discharging)", "V = E − Ir"],
        ["Current", "I = E/(R + r)"],
        ["n cells in series", "E_eq = nE, r_eq = nr"],
        ["Two cells in parallel", "E_eq = (E₁r₂ + E₂r₁)/(r₁ + r₂), r_eq = r₁r₂/(r₁ + r₂)"]
      ]) },
    { h: "Kirchhoff's laws", html: T(["Law", "Statement", "Based on"], [
        ["Junction rule", "ΣI in = ΣI out at a junction", "Conservation of charge"],
        ["Loop rule", "ΣE = ΣIR around a closed loop", "Conservation of energy"],
        ["Wheatstone bridge", "Balanced when P/Q = R/S", "No current in galvanometer"]
      ]) }
  ],
  facts: [
    "Resistivity depends on <b>material and temperature</b>, not length or area.",
    "For metals, resistance <b>rises</b> with temperature; for semiconductors it <b>falls</b>.",
    "Stretching a wire to n times length makes R → <b>n²R</b> (volume constant).",
    "Series: same current; parallel: same voltage.",
    "Ohm's law fails for diodes and other non-ohmic devices."
  ],
  solved: [
    { t: "Solved 1 · Resistivity", m: 1, c: "A wire is cut into two equal halves.",
      q: "What happens to its resistivity?",
      a: ["<b>No change</b>; resistivity depends only on material and temperature. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Drift velocity", m: 2, c: "A copper wire of cross-section 1 mm² carries 1.5 A; n = 8.5 × 10²⁸ m⁻³.",
      q: "Find the drift velocity.",
      a: ["v_d = I/neA = 1.5/(8.5 × 10²⁸ × 1.6 × 10⁻¹⁹ × 10⁻⁶). <span class=\"mk\">(1)</span>", "<b>v_d ≈ 1.1 × 10⁻⁴ m/s</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Cell", m: 3, c: "A cell of emf 12 V and internal resistance 0.5 Ω is joined to 5.5 Ω.",
      q: "Find the current and terminal voltage.",
      a: ["I = E/(R + r) = 12/6 = <b>2 A</b>. <span class=\"mk\">(1½)</span>", "V = E − Ir = 12 − 1 = <b>11 V</b>. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 4 · Wheatstone bridge (5 marks)", m: 5, c: "Four resistances P, Q, R, S form a Wheatstone bridge with a galvanometer G.",
      q: "State Kirchhoff's laws and derive the balance condition. Find S if P = 10 Ω, Q = 20 Ω, R = 15 Ω and the bridge is balanced.",
      a: ["Junction rule: ΣI = 0 at a junction. Loop rule: ΣE = ΣIR in a closed loop. (Draw the bridge.) <span class=\"mk\">(1)</span>",
        "At balance I_g = 0: current I₁ through P and Q, I₂ through R and S. <span class=\"mk\">(1)</span>",
        "Loop with G: I₁P = I₂R; other loop: I₁Q = I₂S. Dividing: <b>P/Q = R/S</b>. <span class=\"mk\">(2)</span>",
        "S = QR/P = 20 × 15/10 = <b>30 Ω</b>. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "SI unit of resistivity: (a) Ω (b) Ω m (c) Ω/m (d) S",
    "Kirchhoff's junction rule follows from conservation of: (a) energy (b) charge (c) momentum (d) mass",
    "When temperature rises, the resistance of a metal: (a) falls (b) rises (c) stays same (d) becomes zero",
    "Order of drift velocity of electrons: (a) 10⁸ m/s (b) 10⁻⁴ m/s (c) 10³ m/s (d) 1 m/s"
  ],
  practice: [
    { t: "P1 · Stretching", m: 1, c: "A wire of resistance R is stretched to double its length. Find its new resistance.", n: 2 },
    { t: "P2 · Combination", m: 2, c: "Three 6 Ω resistors in parallel are joined in series with 2 Ω. Find the total resistance.", n: 2 },
    { t: "P3 · Cell", m: 2, c: "A cell of emf 2 V and internal resistance 0.5 Ω is joined to 3.5 Ω. Find the current and terminal voltage.", n: 3 },
    { t: "P4 · Power", m: 2, c: "Find the resistance of a 100 W, 220 V bulb.", n: 2 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Derive I = neAv_d and ρ = m/(ne²τ). Find v_d in a wire of area 2 mm² carrying 3.2 A, if n = 10²⁹ m⁻³.", n: 8 }
  ],
  key: [
    "<b>P1</b> <b>4R</b>.",
    "<b>P2</b> 2 + 2 = <b>4 Ω</b>.",
    "<b>P3</b> I = 2/4 = <b>0.5 A</b>; V = 2 − 0.25 = <b>1.75 V</b>.",
    "<b>P4</b> R = V²/P = 220²/100 = <b>484 Ω</b>.",
    "<b>P5</b> Charge through a section in time t: q = neAv_d t ⇒ I = neAv_d; v_d = eEτ/m ⇒ ρ = m/(ne²τ). v_d = 3.2/(10²⁹ × 1.6 × 10⁻¹⁹ × 2 × 10⁻⁶) = <b>10⁻⁴ m/s</b>.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.physTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 6 marks: a drift-velocity derivation or Kirchhoff network, plus cell numericals.",
  weights: [
    ["Kirchhoff's laws networks", "★★★", "Inconsistent sign convention in loops"],
    ["Drift velocity and resistivity derivation", "★★★", "Skipping the definition of relaxation time"],
    ["Cells: internal resistance, combinations", "★★★", "Using V = E + Ir when discharging"],
    ["Wheatstone bridge", "★★", "Not stating I_g = 0 at balance"],
    ["Temperature dependence (MCQ/A–R)", "★★", "Mixing metals and semiconductors"]
  ],
  defs: [
    "<b>Drift velocity:</b> average velocity with which free electrons drift opposite to the field.",
    "<b>Relaxation time:</b> average time between two successive collisions of a free electron.",
    "<b>Resistivity:</b> resistance of a conductor of unit length and unit cross-section.",
    "<b>emf:</b> potential difference across the terminals of a cell when no current is drawn.",
    "<b>Mobility:</b> drift velocity per unit electric field."
  ],
  traps: [
    ["Resistivity of a wire halves when it is cut in half.", "<b>False.</b> Unchanged."],
    ["Terminal voltage can exceed emf.", "<b>True.</b> While charging: V = E + Ir."],
    ["Drift velocity is of the order of the speed of light.", "<b>False.</b> ~10⁻⁴ m/s."],
    ["Kirchhoff's loop rule is based on conservation of energy.", "<b>True.</b>"],
    ["Resistance of a semiconductor rises with temperature.", "<b>False.</b> It falls."],
    ["In parallel, the equivalent resistance is less than the smallest.", "<b>True.</b>"],
    ["Ohm's law holds for all conductors.", "<b>False.</b>"],
    ["A balanced Wheatstone bridge depends on the cell's emf.", "<b>False.</b>"]
  ],
  extra: [
    { h: "Kirchhoff layout for full marks", html: '<p>1. Draw the circuit and mark currents with arrows (guess the direction).<br>2. Use the junction rule to reduce unknowns.<br>3. Write one loop equation per independent loop, stating the direction of travel.<br>4. Solve; a negative answer means the current flows the other way.</p>' }
  ],
  bad: "V = E + Ir = 12 + 1 = 13 V.",
  good: "The cell is <b>supplying</b> current, so V = E − Ir = 12 − 2 × 0.5 = <b>11 V</b>. Use E + Ir only while the cell is being charged.",
  keywords: "electric current · drift velocity · relaxation time · mobility · current density · Ohm's law · resistivity · conductivity · temperature coefficient · emf · internal resistance · terminal voltage · Kirchhoff's junction rule · loop rule · Wheatstone bridge.",
  hots: [
    { t: "H1 · Cells in parallel", m: 3, c: "Cell 1: 2 V, 1 Ω. Cell 2: 4 V, 2 Ω. They are joined in parallel (like terminals together).",
      q: "Find the equivalent emf and internal resistance.",
      a: ["E_eq = (E₁r₂ + E₂r₁)/(r₁ + r₂) = (4 + 4)/3 = <b>8/3 V</b>. <span class=\"mk\">(2)</span>", "r_eq = 2/3 Ω. <span class=\"mk\">(1)</span>"] },
    { t: "H2 · Temperature", m: 2, c: "A wire has R = 10 Ω at 20 °C and α = 0.004 °C⁻¹.",
      q: "Find R at 120 °C.",
      a: ["R = 10(1 + 0.004 × 100) = <b>14 Ω</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · V–I graph of a cell", m: 2, c: "Terminal voltage V is plotted against current I for a cell.",
      q: "What do the intercept and slope give?",
      a: ["V = E − Ir: V-intercept = <b>emf E</b>; slope = <b>−r</b>. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Branch 1: cell E₁ = 6 V in series with R₁ = 2 Ω. Branch 2: cell E₂ = 4 V in series with R₂ = 4 Ω. Branch 3: R₃ = 4 Ω. All three branches join nodes A and B, with both cells' positive terminals towards A. Use Kirchhoff's laws to find the current in each branch.", n: 9 },
    { t: "T2 · Resistance", m: 2, c: "A wire 2 m long has cross-section 10⁻⁶ m² and ρ = 5 × 10⁻⁷ Ω m. Find R.", n: 2 },
    { t: "T3 · MCQ", m: 1, c: "At the same current, the area of a wire is doubled. Drift velocity: (a) halves (b) doubles (c) same (d) four times" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: The resistance of a metal wire increases with temperature. R: Relaxation time decreases with temperature. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Bridge", m: 2, c: "P = 2 Ω, Q = 4 Ω, R = 6 Ω, S = 12 Ω. Is the bridge balanced? What is the galvanometer current?", n: 2 }
  ],
  key: [
    "<b>T1</b> Let V_A − V_B = V: (6 − V)/2 + (4 − V)/4 = V/4 ⇒ V = 4 V. Currents: <b>1 A</b> in branch 1, <b>0</b> in branch 2, <b>1 A</b> in R₃.",
    "<b>T2</b> R = ρl/A = <b>1 Ω</b>.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> 2/4 = 6/12 ⇒ <b>balanced</b>; galvanometer current <b>zero</b>."
  ]
}
});
