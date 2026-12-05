/* Printable packs · Class XII Physics · Ch 10 Wave Optics. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "10", subject: "Physics", title: "Wave Optics",
...PR.num,
passMeta: "Free printable CBSE Class XII Physics Chapter 10 Wave Optics pack for weak students: Huygens' principle, coherent sources, Young's double slit experiment and fringe width, single slit diffraction, polarisation, Malus's and Brewster's laws.",
topMeta: "Free printable CBSE Class XII Physics Wave Optics pack for full marks: Snell's law from Huygens' principle, fringe width derivation, intensity ratios, coinciding fringes, single slit pattern, polaroids, traps and HOTS questions with answer key.",
passCard: "For students who find Physics hard: about 4 pages. Huygens, YDSE, diffraction and polarisation formulas as tables, solved numericals (incl. a 5-mark derivation), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: Huygens construction, fringe width derivation, intensity ratios, diffraction and polaroids, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.physPass,
  pages: 4,
  lead: "This chapter carries about <b>4–5 marks</b>, often a 5-mark derivation. Learn <b>fringe width β = λD/d</b>, the <b>single slit</b> results and <b>Malus's law</b>.",
  topics: [
    { h: "Huygens' principle", html: T(["Idea", "Meaning"], [
        ["Wavefront", "Locus of points vibrating in the same phase"],
        ["Secondary wavelets", "Each point on a wavefront is a new source"],
        ["New wavefront", "Forward envelope of secondary wavelets"],
        ["Refraction result", "sin i/sin r = v₁/v₂ = n₂/n₁"]
      ]) },
    { h: "Interference (YDSE)", html: T(["Item", "Formula"], [
        ["Path difference", "Δ = yd/D"],
        ["Bright fringe", "Δ = nλ, y = nλD/d"],
        ["Dark fringe", "Δ = (2n − 1)λ/2"],
        ["Fringe width", "β = λD/d"],
        ["Resultant intensity", "I = I₁ + I₂ + 2√(I₁I₂) cos φ"]
      ]) },
    { h: "Single slit diffraction", html: T(["Item", "Formula"], [
        ["Minima", "a sin θ = nλ (n = 1, 2, …)"],
        ["Central maximum width", "2λD/a (twice the others)"],
        ["Secondary maxima", "Get weaker away from centre"]
      ]) },
    { h: "Polarisation", html: T(["Law", "Formula"], [
        ["Unpolarised through polaroid", "I = I₀/2"],
        ["Malus's law", "I = I₀ cos² θ"],
        ["Brewster's law", "tan i_p = n; reflected ⊥ refracted"]
      ]) }
  ],
  facts: [
    "<b>Coherent sources</b> have a constant phase difference; two separate bulbs are not coherent.",
    "In a medium of index n, λ → λ/n so β → <b>β/n</b>.",
    "Polarisation proves light is a <b>transverse</b> wave.",
    "Frequency does not change on refraction; speed and wavelength do.",
    "Diffraction is noticeable when the slit width is comparable to λ."
  ],
  solved: [
    { t: "Solved 1 · Wavefront", m: 1, c: "Light comes from a distant star.",
      q: "What is the shape of the wavefront reaching the Earth?",
      a: ["<b>Plane</b> wavefront. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Fringe width", m: 2, c: "YDSE: λ = 600 nm, d = 0.2 mm, D = 1 m.",
      q: "Find the fringe width.",
      a: ["β = λD/d = 600 × 10⁻⁹ × 1/(0.2 × 10⁻³). <span class=\"mk\">(1)</span>", "<b>β = 3 mm</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Two polaroids", m: 3, c: "Unpolarised light of intensity I₀ passes through two polaroids whose axes are at 60°.",
      q: "Find the final intensity.",
      a: ["After first: I₀/2. <span class=\"mk\">(1)</span>", "After second: (I₀/2) cos² 60° = (I₀/2)(1/4). <span class=\"mk\">(1)</span>", "<b>I = I₀/8</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · YDSE (5 marks)", m: 5, c: "Two coherent slits S₁, S₂ are d apart; the screen is at D.",
      q: "Derive the fringe width. Find β and the distance of the 3rd bright fringe for λ = 500 nm, D = 1.5 m, d = 0.5 mm.",
      a: ["Point P at height y: S₂P − S₁P = yd/D (for D ≫ d, y). (Draw the set-up.) <span class=\"mk\">(1)</span>",
        "Bright: yd/D = nλ ⇒ y_n = nλD/d. Dark: y = (2n − 1)λD/2d. <span class=\"mk\">(1)</span>",
        "β = y_{n+1} − y_n = <b>λD/d</b>. <span class=\"mk\">(1)</span>",
        "β = 500 × 10⁻⁹ × 1.5/(0.5 × 10⁻³) = <b>1.5 mm</b>; y₃ = 3β = <b>4.5 mm</b>. <span class=\"mk\">(2)</span>"] }
  ],
  mcq: [
    "Sustained interference needs: (a) bright sources (b) coherent sources (c) white light (d) large slits",
    "Polarisation shows that light is: (a) longitudinal (b) transverse (c) a particle (d) not a wave",
    "At Brewster's angle, reflected and refracted rays are: (a) parallel (b) at 90° (c) at 45° (d) along the normal",
    "Width of the central maximum in single slit diffraction is ___ the other maxima: (a) equal to (b) half (c) twice (d) four times"
  ],
  practice: [
    { t: "P1 · Brewster", m: 1, c: "Find Brewster's angle for a medium of n = √3.", n: 1 },
    { t: "P2 · Single slit", m: 2, c: "λ = 500 nm, slit width 0.1 mm, screen 1 m away. Find the width of the central maximum.", n: 2 },
    { t: "P3 · Huygens", m: 2, c: "State Huygens' principle.", n: 3 },
    { t: "P4 · In water", m: 2, c: "A YDSE set-up is immersed in water (n = 4/3). How does the fringe width change?", n: 2 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Use Huygens' principle to prove Snell's law for refraction of a plane wave. Find the speed of light in glass of n = 1.5.", n: 9 }
  ],
  key: [
    "<b>P1</b> tan i_p = √3 ⇒ <b>60°</b>.",
    "<b>P2</b> 2λD/a = 2 × 5 × 10⁻⁷ × 1/10⁻⁴ = <b>10 mm</b>.",
    "<b>P3</b> Every point on a wavefront is a source of secondary wavelets; their forward envelope is the new wavefront.",
    "<b>P4</b> λ → 3λ/4 ⇒ β becomes <b>3/4</b> of its value.",
    "<b>P5</b> In time t, wavelet in medium 2 travels v₂t while the wave in medium 1 travels v₁t: sin i/sin r = v₁/v₂ = n₂/n₁. v = c/n = <b>2 × 10⁸ m/s</b>.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (c)"
  ]
},
top: {
  ...PR.physTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 4–5 marks: a YDSE or Huygens derivation, or single slit and polarisation questions.",
  weights: [
    ["YDSE: fringe width, positions", "★★★", "Using d for D"],
    ["Huygens' principle: refraction", "★★★", "Diagram without the wavelets"],
    ["Single slit diffraction", "★★★", "Using the YDSE condition for minima"],
    ["Polarisation: Malus, Brewster", "★★", "Forgetting I₀/2 for unpolarised light"],
    ["Intensity ratio", "★★", "Using amplitudes as intensities"]
  ],
  defs: [
    "<b>Wavefront:</b> the locus of points oscillating in the same phase.",
    "<b>Coherent sources:</b> sources with the same frequency and a constant phase difference.",
    "<b>Interference:</b> redistribution of light energy due to superposition of two coherent waves.",
    "<b>Diffraction:</b> bending of light around the edges of an obstacle or aperture.",
    "<b>Polarisation:</b> restricting the vibrations of light to one plane."
  ],
  traps: [
    ["Two independent bulbs produce a steady interference pattern.", "<b>False.</b> Not coherent."],
    ["Fringe width increases if d is increased.", "<b>False.</b> β = λD/d decreases."],
    ["Frequency changes on refraction.", "<b>False.</b>"],
    ["Central maximum in single slit is twice as wide as the others.", "<b>True.</b>"],
    ["Sound waves can be polarised.", "<b>False.</b> Longitudinal."],
    ["Unpolarised light through one polaroid has half intensity.", "<b>True.</b>"],
    ["Fringe width decreases in water.", "<b>True.</b> β/n."],
    ["Crossed polaroids transmit maximum light.", "<b>False.</b> Zero."]
  ],
  extra: [
    { h: "Intensity in interference", html: '<p>Intensity ∝ (amplitude)². If amplitudes are a₁ and a₂: I_max/I_min = <b>(a₁ + a₂)²/(a₁ − a₂)²</b>. If intensities are given, first take square roots to get the amplitude ratio.</p>' }
  ],
  bad: "Bright fringe when path difference = (2n − 1)λ/2.",
  good: "<b>Bright</b> (constructive): Δ = <b>nλ</b>. <b>Dark</b> (destructive): Δ = <b>(2n − 1)λ/2</b>. For single slit the rule flips: minima at a sin θ = nλ.",
  keywords: "wavefront · Huygens' principle · secondary wavelets · coherent sources · interference · path difference · constructive · destructive · fringe width · YDSE · diffraction · single slit · central maximum · polarisation · polaroid · Malus's law · Brewster's law.",
  hots: [
    { t: "H1 · Intensity ratio", m: 2, c: "Two coherent waves have amplitudes in the ratio 3 : 1.",
      q: "Find I_max : I_min.",
      a: ["(3 + 1)²/(3 − 1)² = 16/4 = <b>4 : 1</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Coinciding fringes", m: 3, c: "YDSE with λ₁ = 600 nm and λ₂ = 480 nm; D = 1 m, d = 1 mm.",
      q: "Find the least distance from the centre where bright fringes of both coincide.",
      a: ["n₁ × 600 = n₂ × 480 ⇒ least n₁ = 4, n₂ = 5. <span class=\"mk\">(2)</span>", "y = 4 × 600 × 10⁻⁹ × 1/10⁻³ = <b>2.4 mm</b>. <span class=\"mk\">(1)</span>"] },
    { t: "H3 · Crossed polaroids", m: 2, c: "Two polaroids are crossed (90°).",
      q: "What is the transmitted intensity, and what happens if a third is put between them at 45°?",
      a: ["Crossed: <b>zero</b>. With the middle one: (I₀/2)(½)(½) = <b>I₀/8</b>. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Describe the single slit diffraction pattern; derive the condition for minima and the width of the central maximum. Find it for λ = 600 nm, a = 0.2 mm, D = 2 m.", n: 9 },
    { t: "T2 · Malus", m: 2, c: "Polarised light of intensity I₀ falls on a polaroid whose axis is at 30° to its plane. Find I.", n: 2 },
    { t: "T3 · MCQ", m: 1, c: "In YDSE, if d is doubled, β: (a) halves (b) doubles (c) same (d) four times" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Two independent bulbs do not give a sustained interference pattern. R: They are not coherent sources. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Dark fringe", m: 1, c: "What path difference gives the 3rd dark fringe?", n: 1 }
  ],
  key: [
    "<b>T1</b> Minima: a sin θ = nλ; central width = 2λD/a = 2 × 6 × 10⁻⁷ × 2/(2 × 10⁻⁴) = <b>12 mm</b>.",
    "<b>T2</b> I = I₀ cos² 30° = <b>3I₀/4</b>.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> (2 × 3 − 1)λ/2 = <b>5λ/2</b>."
  ]
}
});
