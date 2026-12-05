/* Printable packs · Class XII Physics · Ch 8 Electromagnetic Waves. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "8", subject: "Physics", title: "Electromagnetic Waves",
...PR.num,
passMeta: "Free printable CBSE Class XII Physics Chapter 8 Electromagnetic Waves pack for weak students: displacement current, properties of EM waves, E₀/B₀ = c, the electromagnetic spectrum and uses, with solved questions and practice.",
topMeta: "Free printable CBSE Class XII Physics Electromagnetic Waves pack for full marks: displacement current, Ampere–Maxwell law, wave equations, spectrum order and uses, speed in a medium, traps and HOTS questions with answer key.",
passCard: "For students who find Physics hard: about 4 pages. Displacement current, EM wave properties and the spectrum table with uses, solved questions, MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: displacement current, wave equations, spectrum order and uses, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.physPass,
  pages: 4,
  lead: "This chapter carries about <b>4 marks</b>, mostly 1–3 mark questions. Learn the <b>spectrum order</b> with one <b>use</b> each, <b>E₀ = cB₀</b> and <b>displacement current</b>.",
  topics: [
    { h: "Displacement current", html: T(["Item", "Formula"], [
        ["Displacement current", "I_d = ε₀ dφ_E/dt"],
        ["Ampere–Maxwell law", "∮B·dl = µ₀(I_c + I_d)"],
        ["Charging capacitor", "I_d between plates = conduction current in wires"]
      ]) },
    { h: "Properties of EM waves", html: T(["Property", "Detail"], [
        ["Produced by", "Accelerated (oscillating) charges"],
        ["Nature", "Transverse; E ⊥ B ⊥ direction of travel"],
        ["Speed in vacuum", "c = 1/√(µ₀ε₀) = 3 × 10⁸ m/s"],
        ["Field ratio", "E₀/B₀ = c"],
        ["Medium", "None needed; v = c/n in a medium"]
      ]) },
    { h: "Spectrum (increasing frequency)", html: T(["Wave", "Wavelength", "Use"], [
        ["Radio", "> 0.1 m", "Radio, TV broadcast"],
        ["Microwave", "0.1 m – 1 mm", "Radar, microwave oven"],
        ["Infrared", "1 mm – 700 nm", "Remote control, physiotherapy"],
        ["Visible", "700 – 400 nm", "Seeing"],
        ["Ultraviolet", "400 nm – 1 nm", "Water purifiers, LASIK"],
        ["X-rays", "1 nm – 10⁻³ nm", "Bone fractures"],
        ["Gamma rays", "< 10⁻³ nm", "Cancer treatment"]
      ]) },
    { h: "Key relations", html: T(["Item", "Formula"], [
        ["Wave relation", "c = fλ"],
        ["Direction of travel", "Along E × B"]
      ]) }
  ],
  facts: [
    "All EM waves travel at the <b>same speed c in vacuum</b>.",
    "EM waves carry <b>energy and momentum</b>.",
    "<b>Ozone layer</b> absorbs harmful UV.",
    "Infrared causes the <b>greenhouse effect</b> (heat trapped near the Earth).",
    "Mnemonic for increasing frequency: Radio, Micro, IR, Visible, UV, X, Gamma."
  ],
  solved: [
    { t: "Solved 1 · Speed", m: 1, c: "EM waves in vacuum.",
      q: "Write c in terms of µ₀ and ε₀.",
      a: ["<b>c = 1/√(µ₀ε₀)</b> = 3 × 10⁸ m/s. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Field ratio", m: 2, c: "An EM wave has E₀ = 120 N/C.",
      q: "Find B₀.",
      a: ["B₀ = E₀/c = 120/(3 × 10⁸) = <b>4 × 10⁻⁷ T</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Identify", m: 2, c: "An EM wave has wavelength 3 cm.",
      q: "Find its frequency, name it and give one use.",
      a: ["f = c/λ = 3 × 10⁸/0.03 = <b>10¹⁰ Hz</b>. <span class=\"mk\">(1)</span>", "<b>Microwave</b>; used in radar. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Displacement current (long answer, 3 marks)", m: 3, c: "A capacitor is being charged by a current of 0.5 A.",
      q: "Why did Maxwell introduce displacement current? Find I_d between the plates.",
      a: ["Ampere's law gave different answers for surfaces through the wire and through the gap, where no charge flows. <span class=\"mk\">(1)</span>",
        "Between the plates the changing electric flux acts as a current I_d = ε₀ dφ_E/dt, making ∮B·dl = µ₀(I_c + I_d) consistent. <span class=\"mk\">(1)</span>",
        "I_d = conduction current = <b>0.5 A</b>. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "EM waves are: (a) longitudinal (b) transverse (c) both (d) neither",
    "Highest frequency: (a) X-rays (b) UV (c) gamma rays (d) radio",
    "EM waves are produced by: (a) charges at rest (b) uniformly moving charges (c) accelerated charges (d) magnets",
    "In vacuum, all EM waves have the same: (a) frequency (b) wavelength (c) speed (d) energy"
  ],
  practice: [
    { t: "P1 · Use", m: 1, c: "Which EM waves are used in TV remote controls?", n: 1 },
    { t: "P2 · Frequency", m: 2, c: "Find the frequency of light of wavelength 600 nm.", n: 2 },
    { t: "P3 · Order", m: 2, c: "Arrange in increasing wavelength: microwaves, gamma rays, visible, X-rays.", n: 2 },
    { t: "P4 · Field", m: 2, c: "An EM wave has B₀ = 2 × 10⁻⁸ T. Find E₀.", n: 2 },
    { t: "P5 · Long answer (3 marks)", m: 3, c: "Write three properties of EM waves and name the waves used for (a) killing germs in water (b) checking bone fractures.", n: 5 }
  ],
  key: [
    "<b>P1</b> <b>Infrared</b>.",
    "<b>P2</b> f = 3 × 10⁸/6 × 10⁻⁷ = <b>5 × 10¹⁴ Hz</b>.",
    "<b>P3</b> <b>Gamma &lt; X-rays &lt; visible &lt; microwaves</b>.",
    "<b>P4</b> E₀ = cB₀ = <b>6 V/m</b>.",
    "<b>P5</b> Transverse; speed c in vacuum; no medium needed (or carry energy). (a) <b>UV</b> (b) <b>X-rays</b>.",
    "<b>MCQs</b> 1 (b) · 2 (c) · 3 (c) · 4 (c)"
  ]
},
top: {
  ...PR.physTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 4 marks, mostly 1–3 mark questions on the spectrum, properties and displacement current.",
  weights: [
    ["Spectrum: order, wavelength range, uses", "★★★", "Mixing up UV and IR uses"],
    ["Displacement current", "★★★", "Saying it is a flow of charge"],
    ["Properties, E₀/B₀ = c", "★★★", "Using E₀ = B₀/c"],
    ["Direction of travel (E × B)", "★★", "Wrong order of cross product"],
    ["Speed in a medium", "★★", "Forgetting v = 1/√(µε)"]
  ],
  defs: [
    "<b>Displacement current:</b> I_d = ε₀ dφ_E/dt, the current due to a changing electric flux.",
    "<b>Electromagnetic wave:</b> mutually perpendicular oscillating E and B fields travelling together.",
    "<b>Electromagnetic spectrum:</b> the ordered range of EM waves by wavelength or frequency.",
    "<b>Ampere–Maxwell law:</b> ∮B·dl = µ₀(I_c + ε₀ dφ_E/dt).",
    "<b>Greenhouse effect:</b> warming of the Earth due to infrared trapped by the atmosphere."
  ],
  traps: [
    ["EM waves need a medium.", "<b>False.</b>"],
    ["Displacement current is a flow of charges.", "<b>False.</b> It is a changing electric flux."],
    ["E₀ = cB₀.", "<b>True.</b>"],
    ["X-rays have a longer wavelength than UV.", "<b>False.</b> Shorter."],
    ["A charge moving at constant velocity radiates EM waves.", "<b>False.</b> It must accelerate."],
    ["E, B and direction of travel are mutually perpendicular.", "<b>True.</b>"],
    ["Microwaves are used in radar.", "<b>True.</b>"],
    ["EM waves carry momentum.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Wave equations", html: '<p>For a wave travelling along +x with E along y: E_y = E₀ sin(kx − ωt), B_z = B₀ sin(kx − ωt), with k = 2π/λ, ω = 2πf and <b>c = ω/k = E₀/B₀</b>. Read λ and f directly from k and ω in board questions.</p>' }
  ],
  bad: "Radio waves have the highest frequency because they travel farthest.",
  good: "In increasing frequency: radio &lt; microwave &lt; IR &lt; visible &lt; UV &lt; X-ray &lt; <b>gamma</b>. Distance travelled has nothing to do with frequency.",
  keywords: "displacement current · Ampere–Maxwell law · electromagnetic wave · transverse · speed of light · µ₀ε₀ · E₀/B₀ = c · electromagnetic spectrum · radio · microwave · infrared · visible · ultraviolet · X-rays · gamma rays · greenhouse effect · ozone.",
  hots: [
    { t: "H1 · Ozone", m: 2, c: "The ozone layer is thinning.",
      q: "Why is this harmful?",
      a: ["Ozone absorbs most <b>UV</b>; more UV reaching the ground causes skin cancer and eye damage. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Medium", m: 2, c: "An EM wave enters a non-magnetic medium with εᵣ = 4.",
      q: "Find its speed.",
      a: ["v = c/√(µᵣεᵣ) = 3 × 10⁸/2 = <b>1.5 × 10⁸ m/s</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Direction", m: 1, c: "E is along +y and B along +z.",
      q: "In which direction does the wave travel?",
      a: ["Along E × B = ĵ × k̂ = <b>+x</b>. <span class=\"mk\">(1)</span>"] }
  ],
  practice: [
    { t: "T1 · 3 marks", m: 3, c: "Name the EM waves used for (a) killing germs in water purifiers (b) detecting bone fractures (c) the greenhouse effect. Arrange them in increasing wavelength.", n: 5 },
    { t: "T2 · Field", m: 2, c: "E = 30 sin(kx − ωt) N/C. Find B₀.", n: 2 },
    { t: "T3 · MCQ", m: 1, c: "Displacement current exists: (a) in a wire with steady current (b) between the plates of a charging capacitor (c) only in vacuum (d) in a resistor" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: EM waves need no medium. R: They consist of oscillating E and B fields that sustain each other. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Identify", m: 2, c: "An EM wave has frequency 3 × 10¹⁰ Hz. Find λ and name it.", n: 2 }
  ],
  key: [
    "<b>T1</b> (a) UV (b) X-rays (c) IR. Increasing λ: <b>X-rays &lt; UV &lt; IR</b>.",
    "<b>T2</b> B₀ = 30/3 × 10⁸ = <b>10⁻⁷ T</b>.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> λ = <b>1 cm</b>; <b>microwave</b>."
  ]
}
});
