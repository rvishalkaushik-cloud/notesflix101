/* Printable packs · Class XII Physics · Ch 14 Semiconductor Electronics. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "14", subject: "Physics", title: "Semiconductor Electronics",
...PR.num,
passMeta: "Free printable CBSE Class XII Physics Chapter 14 Semiconductor Electronics pack for weak students: energy bands, intrinsic and extrinsic semiconductors, p-n junction, forward and reverse bias, diode characteristics and rectifiers.",
topMeta: "Free printable CBSE Class XII Physics Semiconductors pack for full marks: band diagrams, n-type and p-type carrier numericals, depletion layer and barrier, diode I–V curve, half-wave and full-wave rectifiers, traps and HOTS questions with answer key.",
passCard: "For students who find Physics hard: about 4 pages. Bands, n-type and p-type, p-n junction and rectifiers as tables, solved questions (incl. a 5-mark question), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: band diagrams, carrier numericals, junction formation, diode curves and rectifier waveforms, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.physPass,
  pages: 4,
  lead: "This chapter carries about <b>7 marks</b>. Learn the <b>band gaps</b>, <b>n-type vs p-type</b>, how a <b>p-n junction forms</b>, <b>bias</b> effects, and the <b>full-wave rectifier</b> diagram.",
  topics: [
    { h: "Energy bands", html: T(["Type", "Band gap E_g", "Example"], [
        ["Conductor", "Bands overlap (no gap)", "Copper"],
        ["Semiconductor", "Small, < 3 eV", "Si 1.1 eV, Ge 0.7 eV"],
        ["Insulator", "Large, > 3 eV", "Diamond ≈ 5.4 eV"]
      ]) },
    { h: "Intrinsic and extrinsic", html: T(["Type", "Dopant", "Majority carriers"], [
        ["Intrinsic (pure)", "None", "nₑ = n_h = nᵢ"],
        ["n-type", "Pentavalent (P, As, Sb): donor", "Electrons"],
        ["p-type", "Trivalent (B, Al, In): acceptor", "Holes"],
        ["Mass-action law", "nₑn_h = nᵢ²", "Holds at equilibrium"]
      ]) },
    { h: "p-n junction", html: T(["Process / bias", "Result"], [
        ["Diffusion", "Electrons and holes cross, leave ions behind"],
        ["Depletion layer", "Region with immobile ions, no free carriers"],
        ["Barrier potential", "≈ 0.7 V (Si), 0.3 V (Ge)"],
        ["Forward bias (p to +)", "Barrier and depletion width fall; large current (mA)"],
        ["Reverse bias (p to −)", "Barrier and width rise; tiny current (µA)"]
      ]) },
    { h: "Rectifiers (50 Hz input)", html: T(["Rectifier", "Diodes", "Output frequency"], [
        ["Half-wave", "1", "50 Hz (one half passes)"],
        ["Full-wave (centre-tap)", "2", "100 Hz (both halves used)"]
      ]) }
  ],
  facts: [
    "A doped semiconductor is still <b>electrically neutral</b>.",
    "At 0 K pure silicon behaves as an <b>insulator</b>.",
    "Resistance of a semiconductor <b>falls</b> as temperature rises.",
    "Reverse current is due to <b>minority carriers</b>.",
    "Diffusion current and drift current are equal at equilibrium."
  ],
  solved: [
    { t: "Solved 1 · Carriers", m: 1, c: "An n-type semiconductor.",
      q: "Name its majority carriers.",
      a: ["<b>Electrons</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Band gap", m: 2, c: "Materials with E_g = 0, 1.1 eV and 5.4 eV.",
      q: "Classify them.",
      a: ["0: <b>conductor</b>; 1.1 eV: <b>semiconductor</b>; 5.4 eV: <b>insulator</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Doping", m: 3, c: "Pure Si has nᵢ = 1.5 × 10¹⁶ m⁻³. It is doped with 10²² m⁻³ arsenic atoms.",
      q: "Find nₑ and n_h, and the type.",
      a: ["Each As gives one electron: nₑ ≈ <b>10²² m⁻³</b>. <span class=\"mk\">(1)</span>", "n_h = nᵢ²/nₑ = 2.25 × 10³²/10²² = <b>2.25 × 10¹⁰ m⁻³</b>. <span class=\"mk\">(1)</span>", "<b>n-type</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Junction and rectifier (5 marks)", m: 5, c: "A p-n junction diode.",
      q: "Explain how the depletion layer and barrier form. Draw a full-wave rectifier, explain its working, and give the output frequency for 50 Hz input.",
      a: ["Electrons diffuse from n to p and holes from p to n; they leave behind immobile +ve donor and −ve acceptor ions. <span class=\"mk\">(1)</span>",
        "This charge region (depletion layer) sets up a field opposing further diffusion: the barrier potential. Drift balances diffusion at equilibrium. <span class=\"mk\">(1)</span>",
        "Centre-tap transformer + two diodes D₁, D₂ + load R_L (draw). In one half-cycle D₁ is forward biased; in the other, D₂. Current through R_L is in the same direction both times. <span class=\"mk\">(2)</span>",
        "Output frequency = <b>100 Hz</b>. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "Doping Si with a pentavalent impurity gives: (a) p-type (b) n-type (c) intrinsic (d) insulator",
    "In reverse bias, the depletion layer: (a) narrows (b) widens (c) vanishes (d) stays same",
    "Output frequency of a half-wave rectifier for 50 Hz input: (a) 25 Hz (b) 50 Hz (c) 100 Hz (d) 0",
    "At 0 K, pure silicon is: (a) a conductor (b) an insulator (c) a superconductor (d) n-type"
  ],
  practice: [
    { t: "P1 · Neutral", m: 1, c: "Why is an n-type semiconductor electrically neutral?", n: 2 },
    { t: "P2 · Half-wave", m: 1, c: "Input is 60 Hz. Find the output frequency of a half-wave rectifier.", n: 1 },
    { t: "P3 · Compare", m: 2, c: "Give two differences between intrinsic and extrinsic semiconductors.", n: 3 },
    { t: "P4 · Diode curve", m: 2, c: "Draw the I–V characteristic of a Si diode and mark the knee voltage.", n: 4 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Draw the circuits of half-wave and full-wave rectifiers with input and output waveforms. Explain each. Give the output frequency of each for 50 Hz input.", n: 9 }
  ],
  key: [
    "<b>P1</b> Each donor atom that gives an electron becomes a positive ion; total charge stays zero.",
    "<b>P2</b> <b>60 Hz</b>.",
    "<b>P3</b> Pure vs doped; nₑ = n_h vs nₑ ≠ n_h (also: low vs higher conductivity).",
    "<b>P4</b> Forward current rises sharply after about <b>0.7 V</b>; small reverse current.",
    "<b>P5</b> Half-wave: one diode, conducts in one half: <b>50 Hz</b>. Full-wave: two diodes, both halves: <b>100 Hz</b>.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.physTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 7 marks: p-n junction formation, rectifiers, band diagrams and carrier numericals.",
  weights: [
    ["p-n junction formation, bias", "★★★", "Mixing up diffusion and drift"],
    ["Full-wave rectifier", "★★★", "Diagram without centre-tap or waveforms"],
    ["n-type/p-type and nₑn_h = nᵢ²", "★★★", "Taking holes as majority in n-type"],
    ["Energy band diagrams", "★★", "No labels for CB, VB, E_g"],
    ["Diode I–V characteristic", "★★", "Same scale for forward and reverse current"]
  ],
  defs: [
    "<b>Intrinsic semiconductor:</b> a pure semiconductor with equal numbers of electrons and holes.",
    "<b>Doping:</b> adding a small amount of suitable impurity to a semiconductor.",
    "<b>Depletion region:</b> the region around a junction with no free charge carriers.",
    "<b>Barrier potential:</b> the potential difference across the depletion region.",
    "<b>Rectifier:</b> a circuit that converts AC into DC."
  ],
  traps: [
    ["A p-type semiconductor is positively charged.", "<b>False.</b> Neutral."],
    ["Forward bias reduces the depletion width.", "<b>True.</b>"],
    ["Holes are majority carriers in n-type.", "<b>False.</b>"],
    ["Resistance of Si falls with rise in temperature.", "<b>True.</b>"],
    ["Full-wave output frequency equals input frequency.", "<b>False.</b> Double."],
    ["Reverse saturation current is due to minority carriers.", "<b>True.</b>"],
    ["Ge has a larger band gap than Si.", "<b>False.</b> Si: 1.1 eV, Ge: 0.7 eV."],
    ["nₑn_h = nᵢ² for doped semiconductors in equilibrium.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Diagram checklist", html: '<p><b>Band diagram:</b> label CB, VB, E_g; show donor level just below CB (n-type) or acceptor level just above VB (p-type).<br><b>Rectifier:</b> transformer, diodes with correct orientation, R_L, and input/output waveforms one below the other on the same time axis.</p>' }
  ],
  bad: "In a p-n junction, the electric field helps diffusion.",
  good: "Diffusion builds up ions on both sides; the field of the depletion layer (n to p) <b>opposes diffusion</b> and causes <b>drift</b>. At equilibrium diffusion current = drift current.",
  keywords: "valence band · conduction band · band gap · intrinsic · extrinsic · doping · donor · acceptor · majority and minority carriers · mass-action law · p-n junction · diffusion · drift · depletion layer · barrier potential · forward bias · reverse bias · rectifier.",
  hots: [
    { t: "H1 · p-type numerical", m: 2, c: "Pure Si has nᵢ = 1.5 × 10¹⁶ m⁻³. After doping, n_h = 4.5 × 10²² m⁻³.",
      q: "Find nₑ and the type.",
      a: ["nₑ = nᵢ²/n_h = 2.25 × 10³²/4.5 × 10²² = <b>5 × 10⁹ m⁻³</b>; <b>p-type</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Reverse current", m: 2, c: "Reverse current in a diode is tiny and nearly constant with voltage.",
      q: "Why?",
      a: ["It is carried by the few <b>minority carriers</b>, whose number depends on temperature, not on the applied voltage (until breakdown). <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Si over Ge", m: 2, c: "Silicon is preferred to germanium in most devices.",
      q: "Give one reason.",
      a: ["Si has a larger band gap (1.1 eV), so it has a <b>smaller leakage current</b> and works at higher temperatures. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Draw and explain the energy band diagrams of a conductor, a semiconductor and an insulator, and of n-type and p-type semiconductors. Classify materials with E_g = 0, 1.1 eV and 6 eV.", n: 9 },
    { t: "T2 · Doping", m: 2, c: "nᵢ = 10¹⁶ m⁻³; doped with 10²¹ m⁻³ donor atoms. Find n_h.", n: 2 },
    { t: "T3 · MCQ", m: 1, c: "In forward bias, the depletion layer: (a) narrows (b) widens (c) stays same (d) doubles" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: A p-type semiconductor is electrically neutral. R: Its holes are balanced by negatively charged acceptor ions. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Rectifier", m: 1, c: "Which rectifier gives 100 Hz output for 50 Hz input?", n: 1 }
  ],
  key: [
    "<b>T1</b> Overlap / small gap / large gap; donor level near CB, acceptor level near VB. 0: conductor; 1.1 eV: semiconductor; 6 eV: insulator.",
    "<b>T2</b> n_h = 10³²/10²¹ = <b>10¹¹ m⁻³</b>.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> <b>Full-wave</b>."
  ]
}
});
