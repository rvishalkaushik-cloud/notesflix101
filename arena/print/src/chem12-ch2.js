/* Printable packs · Class XII Chemistry · Ch 2 Electrochemistry. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "2", subject: "Chemistry", title: "Electrochemistry",
...PR.num,
passMeta: "Free printable CBSE Class XII Chemistry Chapter 2 Electrochemistry pack for weak students: galvanic cells, standard electrode potential, Nernst equation, Gibbs energy, conductivity, molar conductivity, Kohlrausch's law and Faraday's laws.",
topMeta: "Free printable CBSE Class XII Chemistry Electrochemistry pack for full marks: Nernst equation numericals, equilibrium constant from E°, Kohlrausch's law for weak electrolytes, degree of dissociation, electrolysis, traps and HOTS questions with answer key.",
passCard: "For students who find Chemistry hard: about 4 pages. Cell, Nernst, conductance and Faraday formulas as tables, solved numericals (incl. a 5-mark Nernst question), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: Nernst and K numericals, Kohlrausch's law, Λm graphs, electrolysis, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.chemPass,
  pages: 4,
  lead: "Electrochemistry is the <b>highest-scoring Chemistry chapter (about 9 marks)</b>. Learn <b>E°cell</b>, the <b>Nernst equation</b>, <b>ΔG° = −nFE°</b>, <b>Λm = κ × 1000/C</b> and <b>Kohlrausch's law</b>.",
  topics: [
    { h: "Galvanic cell", html: T(["Item", "Fact / formula"], [
        ["Anode", "Oxidation, negative electrode (left in cell notation)"],
        ["Cathode", "Reduction, positive electrode (right)"],
        ["E°cell", "E°cathode − E°anode"],
        ["Salt bridge", "Completes circuit, keeps solutions neutral"],
        ["Daniell cell", "Zn | Zn²⁺ || Cu²⁺ | Cu, E° = 1.10 V"]
      ]) },
    { h: "Nernst and energy", html: T(["Item", "Formula (298 K)"], [
        ["Nernst equation", "E = E° − (0.059/n) log Q"],
        ["Gibbs energy", "ΔG° = −nFE°"],
        ["Equilibrium constant", "log K = nE°/0.059"],
        ["Faraday constant", "F = 96 500 C mol⁻¹"]
      ]) },
    { h: "Conductance", html: T(["Item", "Formula"], [
        ["Conductivity", "κ = G × (l/A); l/A = cell constant"],
        ["Molar conductivity", "Λm = κ × 1000/C (S cm² mol⁻¹)"],
        ["Strong electrolyte", "Λm = Λ°m − A√C (small rise on dilution)"],
        ["Kohlrausch's law", "Λ°m = ν₊λ°₊ + ν₋λ°₋"],
        ["Degree of dissociation", "α = Λm/Λ°m"]
      ]) },
    { h: "Electrolysis", html: T(["Law", "Statement"], [
        ["Faraday's first law", "Mass deposited ∝ charge passed (Q = It)"],
        ["Charge per mole", "n F coulombs for Mⁿ⁺ → M"]
      ]) }
  ],
  facts: [
    "A <b>positive E°cell</b> means the cell reaction is spontaneous (ΔG° negative).",
    "Higher E° (reduction) = <b>stronger oxidising agent</b>.",
    "Conductivity <b>falls</b> on dilution; molar conductivity <b>rises</b>.",
    "For weak electrolytes Λ°m cannot be found by extrapolation; use Kohlrausch's law.",
    "Cell notation: anode | anode ion || cathode ion | cathode."
  ],
  solved: [
    { t: "Solved 1 · Unit", m: 1, c: "Molar conductivity.",
      q: "Give its SI unit.",
      a: ["<b>S m² mol⁻¹</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · E°cell", m: 2, c: "E°(Cu²⁺/Cu) = +0.34 V, E°(Zn²⁺/Zn) = −0.76 V.",
      q: "Find E° of the Daniell cell.",
      a: ["E° = E°cathode − E°anode = 0.34 − (−0.76) = <b>1.10 V</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Gibbs energy", m: 3, c: "The Daniell cell (n = 2, E° = 1.10 V).",
      q: "Find ΔG° and say whether the reaction is spontaneous.",
      a: ["ΔG° = −nFE° = −2 × 96 500 × 1.10. <span class=\"mk\">(1)</span>", "<b>ΔG° = −212.3 kJ mol⁻¹</b>. <span class=\"mk\">(1)</span>", "Negative ⇒ <b>spontaneous</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Nernst equation (5 marks)", m: 5, c: "Zn | Zn²⁺ (0.1 M) || Cu²⁺ (0.01 M) | Cu at 298 K; E° = 1.10 V.",
      q: "Write the electrode and cell reactions, the Nernst equation, and find E_cell.",
      a: ["Anode: Zn → Zn²⁺ + 2e⁻. Cathode: Cu²⁺ + 2e⁻ → Cu. Cell: Zn + Cu²⁺ → Zn²⁺ + Cu. <span class=\"mk\">(1½)</span>",
        "E = E° − (0.059/2) log([Zn²⁺]/[Cu²⁺]). <span class=\"mk\">(1)</span>",
        "E = 1.10 − 0.0295 log(0.1/0.01) = 1.10 − 0.0295 × 1. <span class=\"mk\">(1½)</span>",
        "<b>E ≈ 1.07 V</b>. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "In a galvanic cell, the anode is: (a) positive (b) negative (c) neutral (d) the cathode",
    "On dilution, molar conductivity: (a) decreases (b) increases (c) stays same (d) becomes zero",
    "The salt bridge: (a) supplies electrons (b) keeps solutions electrically neutral (c) is the anode (d) stores charge",
    "1 faraday is about: (a) 96 500 C (b) 9650 C (c) 1.6 × 10⁻¹⁹ C (d) 6.02 × 10²³ C"
  ],
  practice: [
    { t: "P1 · Cell constant", m: 1, c: "Define cell constant and give its unit.", n: 1 },
    { t: "P2 · Molar conductivity", m: 2, c: "A 0.2 M solution has κ = 0.0248 S cm⁻¹. Find Λm.", n: 2 },
    { t: "P3 · Dissociation", m: 2, c: "λ°(H⁺) = 349.6 and λ°(CH₃COO⁻) = 40.9 S cm² mol⁻¹. If Λm of an acetic acid solution is 39.05 S cm² mol⁻¹, find α.", n: 3 },
    { t: "P4 · Faraday", m: 2, c: "How much charge is needed to deposit 1 mol of Cu from Cu²⁺?", n: 1 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Derive the relation between E°cell and K. Find K for a cell with n = 2 and E° = 0.46 V at 298 K.", n: 8 }
  ],
  key: [
    "<b>P1</b> l/A (length/area of electrodes); unit <b>cm⁻¹</b> or m⁻¹.",
    "<b>P2</b> Λm = 0.0248 × 1000/0.2 = <b>124 S cm² mol⁻¹</b>.",
    "<b>P3</b> Λ°m = 390.5 ⇒ α = 39.05/390.5 = <b>0.1</b>.",
    "<b>P4</b> 2F = <b>193 000 C</b>.",
    "<b>P5</b> At equilibrium E = 0 and Q = K ⇒ log K = nE°/0.059 = 15.59 ⇒ <b>K ≈ 3.9 × 10¹⁵</b>.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (a)"
  ]
},
top: {
  ...PR.chemTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. Electrochemistry carries about 9 marks: a Nernst numerical, conductance and Kohlrausch's law, and ΔG° or K.",
  weights: [
    ["Nernst equation numericals", "★★★", "Writing Q upside down"],
    ["Molar conductivity and Kohlrausch's law", "★★★", "Forgetting × 1000 with C in mol/L"],
    ["ΔG° and K from E°", "★★★", "Using n wrongly or J vs kJ"],
    ["Λm vs √C graph", "★★", "Extrapolating for a weak electrolyte"],
    ["Faraday's laws", "★★", "Not using n for the ion's charge"]
  ],
  defs: [
    "<b>Standard electrode potential:</b> potential of an electrode with all species at unit concentration (1 M, 1 bar) at 298 K, relative to SHE.",
    "<b>Conductivity κ:</b> conductance of a solution between electrodes 1 cm² in area and 1 cm apart.",
    "<b>Molar conductivity:</b> conductivity of the volume containing one mole of electrolyte.",
    "<b>Kohlrausch's law:</b> Λ°m of an electrolyte is the sum of the limiting molar conductivities of its ions.",
    "<b>Faraday's first law:</b> mass deposited is proportional to the charge passed."
  ],
  traps: [
    ["Conductivity rises on dilution.", "<b>False.</b> It falls; Λm rises."],
    ["E° depends on the amount of electrode material.", "<b>False.</b> Intensive."],
    ["A positive E°cell gives a negative ΔG°.", "<b>True.</b>"],
    ["Λ°m of acetic acid can be found by extrapolation.", "<b>False.</b> Use Kohlrausch's law."],
    ["The anode in a galvanic cell is positive.", "<b>False.</b> Negative."],
    ["In the Nernst equation, Q = [products]/[reactants] (solids omitted).", "<b>True.</b>"],
    ["Higher reduction potential = stronger reducing agent.", "<b>False.</b> Stronger oxidising agent."],
    ["E° of SHE is taken as 0 V.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Λm vs √C graph", html: '<p><b>Strong electrolyte (KCl):</b> nearly straight line, small rise on dilution; extrapolate to C = 0 to get Λ°m.<br><b>Weak electrolyte (CH₃COOH):</b> steep rise at low C because α increases; the curve cannot be extrapolated.</p>' }
  ],
  bad: "E = E° − 0.059 log([Cu²⁺]/[Zn²⁺]).",
  good: "Cell: Zn + Cu²⁺ → Zn²⁺ + Cu, so Q = [Zn²⁺]/[Cu²⁺] and n = 2: <b>E = E° − (0.059/2) log([Zn²⁺]/[Cu²⁺])</b>.",
  keywords: "galvanic cell · anode · cathode · salt bridge · electrode potential · standard hydrogen electrode · E°cell · Nernst equation · Gibbs energy · equilibrium constant · conductance · conductivity · cell constant · molar conductivity · Kohlrausch's law · degree of dissociation · Faraday's laws · electrolysis.",
  hots: [
    { t: "H1 · Graph", m: 2, c: "Λm of KCl and CH₃COOH is plotted against √C.",
      q: "How do the curves differ, and why?",
      a: ["KCl: small linear rise (ions move more freely on dilution). CH₃COOH: <b>steep rise</b> at low C because <b>α increases</b> on dilution. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Kohlrausch", m: 3, c: "Λ°m: CH₃COONa = 91.0, HCl = 426.2, NaCl = 126.5 S cm² mol⁻¹.",
      q: "Find Λ°m(CH₃COOH).",
      a: ["Λ°(CH₃COOH) = Λ°(CH₃COONa) + Λ°(HCl) − Λ°(NaCl). <span class=\"mk\">(2)</span>", "= 91.0 + 426.2 − 126.5 = <b>390.7 S cm² mol⁻¹</b>. <span class=\"mk\">(1)</span>"] },
    { t: "H3 · Displacement", m: 2, c: "E°(Ag⁺/Ag) = +0.80 V, E°(Cu²⁺/Cu) = +0.34 V.",
      q: "Can copper displace silver from AgNO₃ solution?",
      a: ["Cell Cu | Cu²⁺ || Ag⁺ | Ag: E° = 0.80 − 0.34 = +0.46 V > 0 ⇒ <b>yes</b>. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Write the Nernst equation and find E_cell for Mg | Mg²⁺ (0.001 M) || Cu²⁺ (0.0001 M) | Cu. E°(Mg²⁺/Mg) = −2.37 V, E°(Cu²⁺/Cu) = +0.34 V.", n: 8 },
    { t: "T2 · ΔG°", m: 2, c: "Find ΔG° for a cell with n = 2 and E° = 0.46 V.", n: 2 },
    { t: "T3 · MCQ", m: 1, c: "SI unit of conductivity: (a) S m⁻¹ (b) S m² mol⁻¹ (c) Ω m (d) S" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Λm of a weak electrolyte rises sharply on dilution. R: Its degree of dissociation increases on dilution. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Electrolysis", m: 2, c: "A current of 2 A is passed through CuSO₄ solution for 965 s. Find the mass of Cu deposited (Cu = 63.5).", n: 3 }
  ],
  key: [
    "<b>T1</b> E° = 2.71 V; E = 2.71 − (0.059/2) log(0.001/0.0001) = <b>2.68 V</b>.",
    "<b>T2</b> ΔG° = −2 × 96 500 × 0.46 ≈ <b>−88.8 kJ mol⁻¹</b>.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> Q = 1930 C = 0.02 F ⇒ 0.01 mol Cu = <b>0.635 g</b>."
  ]
}
});
