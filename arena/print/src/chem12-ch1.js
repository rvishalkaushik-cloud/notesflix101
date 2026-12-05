/* Printable packs · Class XII Chemistry · Ch 1 Solutions. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "1", subject: "Chemistry", title: "Solutions",
...PR.num,
passMeta: "Free printable CBSE Class XII Chemistry Chapter 1 Solutions pack for weak students: concentration terms, Henry's law, Raoult's law, ideal and non-ideal solutions, colligative properties and van't Hoff factor, with solved numericals and practice.",
topMeta: "Free printable CBSE Class XII Chemistry Solutions pack for full marks: molar mass from colligative properties, abnormal molar mass, van't Hoff factor, vapour composition, reverse osmosis, traps and HOTS questions with answer key.",
passCard: "For students who find Chemistry hard: about 4 pages. Concentration terms, Raoult's and Henry's laws and the four colligative formulas as tables, solved numericals (incl. a 5-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: molar mass numericals, abnormal molar mass, vapour composition, reverse osmosis, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.chemPass,
  pages: 4,
  lead: "This chapter carries about <b>7 marks</b>, mostly numericals. Learn <b>molality</b>, <b>Raoult's law</b> and the <b>four colligative formulas with i</b>.",
  topics: [
    { h: "Concentration terms", html: T(["Term", "Formula"], [
        ["Molarity (M)", "moles of solute / litres of solution"],
        ["Molality (m)", "moles of solute / kg of solvent (temperature-independent)"],
        ["Mole fraction", "x_A = n_A/(n_A + n_B); x_A + x_B = 1"],
        ["Mass %", "mass of solute/mass of solution × 100"]
      ]) },
    { h: "Laws", html: T(["Law", "Statement"], [
        ["Henry's law", "p = K_H x (gas solubility ∝ its partial pressure)"],
        ["Raoult's law (volatile)", "p_A = p°_A x_A; p_total = p_A + p_B"],
        ["Ideal solution", "Obeys Raoult's law; ΔH_mix = 0, ΔV_mix = 0"],
        ["Positive deviation", "Weaker A–B forces (ethanol + acetone)"],
        ["Negative deviation", "Stronger A–B forces (chloroform + acetone)"]
      ]) },
    { h: "Colligative properties", html: T(["Property", "Formula"], [
        ["Relative lowering of VP", "(p° − p)/p° = x_solute"],
        ["Elevation of boiling point", "ΔT_b = iK_b m"],
        ["Depression of freezing point", "ΔT_f = iK_f m"],
        ["Osmotic pressure", "π = iCRT"],
        ["Molar mass from ΔT", "M = K × w × 1000/(ΔT × W)"]
      ]) },
    { h: "van't Hoff factor i", html: T(["Case", "i"], [
        ["Non-electrolyte (glucose, urea)", "1"],
        ["NaCl, KCl (full dissociation)", "2"],
        ["CaCl₂, K₂SO₄", "3"],
        ["Association (acetic acid in benzene)", "< 1 (≈ 0.5)"]
      ]) }
  ],
  facts: [
    "Colligative properties depend on the <b>number</b> of solute particles, not their nature.",
    "<b>Osmotic pressure</b> is best for molar masses of proteins and polymers.",
    "Gases are <b>less soluble</b> in water at higher temperature.",
    "Azeotropes boil at constant temperature and cannot be separated by fractional distillation.",
    "R = 0.0821 L atm K⁻¹ mol⁻¹ (or 8.314 J K⁻¹ mol⁻¹)."
  ],
  solved: [
    { t: "Solved 1 · Method", m: 1, c: "A biochemist needs the molar mass of a protein.",
      q: "Which colligative property is best?",
      a: ["<b>Osmotic pressure</b>: large value even for dilute solutions, measured at room temperature. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Molality", m: 2, c: "18 g glucose (M = 180 g/mol) is dissolved in 500 g water.",
      q: "Find the molality.",
      a: ["n = 18/180 = 0.1 mol. <span class=\"mk\">(1)</span>", "m = 0.1/0.5 = <b>0.2 mol/kg</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Boiling point", m: 3, c: "Same glucose solution; K_b (water) = 0.52 K kg/mol.",
      q: "Find the boiling point.",
      a: ["ΔT_b = iK_b m = 1 × 0.52 × 0.2. <span class=\"mk\">(1)</span>", "ΔT_b = <b>0.104 K</b>. <span class=\"mk\">(1)</span>", "Boiling point = 373.15 + 0.104 ≈ <b>373.25 K</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Raoult's law and molar mass (5 marks)", m: 5, c: "5 g of a non-volatile non-electrolyte in 100 g benzene lowers its freezing point by 0.40 K. K_f (benzene) = 5.12 K kg/mol.",
      q: "State Raoult's law, explain positive and negative deviations with one example each, and find the molar mass of the solute.",
      a: ["Raoult's law: partial vapour pressure of each volatile component = its mole fraction × its pure vapour pressure. <span class=\"mk\">(1)</span>",
        "Positive deviation: A–B forces weaker, VP higher than predicted (ethanol + acetone). Negative: A–B forces stronger, VP lower (chloroform + acetone). <span class=\"mk\">(2)</span>",
        "M = K_f × w × 1000/(ΔT_f × W) = 5.12 × 5 × 1000/(0.40 × 100). <span class=\"mk\">(1)</span>",
        "<b>M = 640 g/mol</b>. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "Colligative properties depend on: (a) nature of solute (b) number of solute particles (c) colour (d) solvent only",
    "van't Hoff factor for NaCl (complete dissociation): (a) 1 (b) 2 (c) 3 (d) 0.5",
    "Henry's law relates gas solubility to: (a) temperature (b) partial pressure (c) volume (d) density",
    "A solution that boils at constant temperature with constant composition: (a) ideal (b) azeotrope (c) saturated (d) isotonic"
  ],
  practice: [
    { t: "P1 · Molality", m: 1, c: "Define molality. Why is it preferred to molarity?", n: 2 },
    { t: "P2 · Osmotic pressure", m: 2, c: "Find the osmotic pressure of a 0.1 M glucose solution at 300 K (R = 0.0821 L atm K⁻¹ mol⁻¹).", n: 2 },
    { t: "P3 · Henry's law", m: 2, c: "Why do aquatic animals feel more comfortable in cold water than in warm water?", n: 2 },
    { t: "P4 · van't Hoff", m: 1, c: "Find i for K₂SO₄ (complete dissociation).", n: 1 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Define colligative properties and list the four. Find the depression in freezing point of a 0.1 molal NaCl solution (i = 2, K_f = 1.86 K kg/mol).", n: 8 }
  ],
  key: [
    "<b>P1</b> Moles of solute per kg of solvent; it does not change with temperature.",
    "<b>P2</b> π = CRT = 0.1 × 0.0821 × 300 ≈ <b>2.46 atm</b>.",
    "<b>P3</b> K_H rises with temperature, so O₂ is <b>more soluble in cold water</b>.",
    "<b>P4</b> <b>i = 3</b>.",
    "<b>P5</b> RLVP, ΔT_b, ΔT_f, π. ΔT_f = 2 × 1.86 × 0.1 = <b>0.372 K</b>.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.chemTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. Solutions carries about 7 marks: a colligative numerical, Raoult's law and deviations, and van't Hoff factor questions.",
  weights: [
    ["Molar mass from ΔT_f / ΔT_b / π", "★★★", "Using grams of solution instead of solvent"],
    ["Raoult's law and deviations", "★★★", "Swapping positive and negative examples"],
    ["van't Hoff factor, abnormal molar mass", "★★★", "Forgetting i for electrolytes"],
    ["Henry's law applications", "★★", "Saying solubility rises with temperature"],
    ["Vapour composition", "★★", "Using liquid mole fraction for the vapour"]
  ],
  defs: [
    "<b>Molality:</b> number of moles of solute per kilogram of solvent.",
    "<b>Raoult's law:</b> for a solution of volatile liquids, the partial vapour pressure of each component equals its mole fraction times its pure vapour pressure.",
    "<b>Colligative property:</b> a property that depends only on the number of solute particles.",
    "<b>Osmotic pressure:</b> the extra pressure applied to a solution to stop the flow of solvent into it through a semipermeable membrane.",
    "<b>van't Hoff factor:</b> i = normal molar mass/abnormal molar mass."
  ],
  traps: [
    ["Molarity is temperature-independent.", "<b>False.</b> Molality is."],
    ["0.1 m NaCl and 0.1 m glucose have the same ΔT_f.", "<b>False.</b> NaCl has i = 2."],
    ["Acetic acid in benzene shows i < 1.", "<b>True.</b> It dimerises."],
    ["Reverse osmosis needs pressure greater than π.", "<b>True.</b>"],
    ["Chloroform + acetone shows positive deviation.", "<b>False.</b> Negative (H-bonding)."],
    ["Gas solubility increases with temperature.", "<b>False.</b>"],
    ["Isotonic solutions have equal osmotic pressure.", "<b>True.</b>"],
    ["Colligative properties depend on the solute's identity.", "<b>False.</b>"]
  ],
  extra: [
    { h: "Molar mass numerical layout", html: '<p>Write: given w (solute, g), W (solvent, g), ΔT and K. Formula M = K × w × 1000/(ΔT × W). Substitute with units. If an electrolyte, include <b>i</b>: M_observed = M_normal/i.</p>' }
  ],
  bad: "m = moles of solute/litre of solution.",
  good: "That is <b>molarity</b>. <b>Molality</b> m = moles of solute per <b>kilogram of solvent</b>; it is used in ΔT_b and ΔT_f because it does not change with temperature.",
  keywords: "molarity · molality · mole fraction · Henry's law · Raoult's law · ideal solution · positive deviation · negative deviation · azeotrope · colligative property · relative lowering of vapour pressure · elevation of boiling point · depression of freezing point · osmotic pressure · reverse osmosis · van't Hoff factor · abnormal molar mass.",
  hots: [
    { t: "H1 · Abnormal molar mass", m: 2, c: "Acetic acid's molar mass measured in benzene is about 120 g/mol, nearly double the formula value (60).",
      q: "Explain.",
      a: ["Acetic acid <b>dimerises</b> through hydrogen bonds in benzene; fewer particles ⇒ i ≈ 0.5 ⇒ measured molar mass doubles. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Reverse osmosis", m: 2, c: "Sea water is made drinkable.",
      q: "How does reverse osmosis do this?",
      a: ["A pressure <b>greater than the osmotic pressure</b> is applied on the sea water side, so pure water flows out through the membrane. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Order", m: 2, c: "0.1 m solutions of glucose, NaCl and CaCl₂.",
      q: "Arrange in increasing boiling point.",
      a: ["i = 1, 2, 3 ⇒ <b>glucose &lt; NaCl &lt; CaCl₂</b>. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "State Raoult's law for two volatile liquids. Liquids A and B have p°_A = 450 mm Hg and p°_B = 700 mm Hg. Find the total vapour pressure when x_A = 0.4, and the mole fraction of A in the vapour.", n: 8 },
    { t: "T2 · Molarity", m: 2, c: "4 g NaOH (M = 40) is dissolved to make 250 mL of solution. Find the molarity.", n: 2 },
    { t: "T3 · MCQ", m: 1, c: "Largest ΔT_f for 0.1 m solutions: (a) glucose (b) NaCl (c) CaCl₂ (d) urea" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Osmotic pressure is used to find molar masses of proteins. R: It is measured at room temperature and is large even for dilute solutions. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · van't Hoff", m: 1, c: "Find i for Al₂(SO₄)₃ (complete dissociation).", n: 1 }
  ],
  key: [
    "<b>T1</b> p = 0.4 × 450 + 0.6 × 700 = <b>600 mm Hg</b>; y_A = 180/600 = <b>0.3</b>.",
    "<b>T2</b> 0.1 mol/0.25 L = <b>0.4 M</b>.",
    "<b>T3</b> (c).",
    "<b>T4</b> (a).",
    "<b>T5</b> 2 + 3 = <b>5</b>."
  ]
}
});
