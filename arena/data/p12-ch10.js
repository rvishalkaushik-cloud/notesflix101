/* Revision Arena · Class XII Physics · Chapter 10 · Wave Optics (rationalised: Huygens principle, interference/YDSE, single-slit diffraction qualitative; polarisation not included). Original examples; every number recomputed. */
NFArena.register({
  id: "p12-ch10", cls: "XII", subject: "Physics", unit: "Chapter", num: "10",
  title: "Wave Optics",
  tagline: "Wavefronts and Huygens principle, reflection and refraction by wave theory, coherent sources, interference and Young's double-slit experiment, and single-slit diffraction.",
  notesLink: "../#p12-ch10",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Physics hard: about 4 pages. Huygens, YDSE, diffraction and polarisation formulas as tables, solved numericals (incl. a 5-mark derivation), MCQs and practice. Free to view, print and download as PDF.", url:"print/p12-ch10-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: Huygens construction, fringe width derivation, intensity ratios, diffraction and polaroids, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/p12-ch10-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    wavefront: { n: "Wavefronts and Huygens principle", s: "huygens" },
    laws: { n: "Reflection and refraction by Huygens principle", s: "huygens" },
    coherent: { n: "Coherent sources and interference", s: "interf" },
    ydse: { n: "Young's double-slit experiment and fringe width", s: "interf" },
    intensity: { n: "Intensity in interference", s: "interf" },
    diffr: { n: "Single-slit diffraction", s: "diffr" }
  },
  overview: {
    text: "A <b>wavefront</b> is a surface of points vibrating in the same phase. <b>Huygens principle</b>: every point on a wavefront is a source of secondary wavelets, and the new wavefront is their forward envelope. It explains reflection and refraction and gives n = c/v. Light from two <b>coherent</b> sources (constant phase difference) <b>interferes</b>: bright fringes where the path difference is nλ, dark fringes where it is (n + ½)λ. In <b>Young's double-slit experiment</b> the fringe width is <b>β = λD/d</b>. A single slit gives <b>diffraction</b> with a broad central maximum of width 2λD/a.",
    points: [
      "Light slows in a denser medium: v = c/n, λ' = λ/n, frequency unchanged.",
      "Bright: Δ = nλ; dark: Δ = (n + ½)λ; phase difference φ = (2π/λ)Δ.",
      "β = λD/d; position of nth bright fringe y = nλD/d.",
      "Single slit: first minima at a sin θ = ±λ; central maximum width 2λD/a."
    ],
    map: {
      center: "Wave optics",
      branches: [
        { t: "Huygens", c: ["Wavefront", "Secondary wavelets", "Laws of reflection/refraction"] },
        { t: "Interference", c: ["Coherent sources", "Path difference", "Bright/dark"] },
        { t: "YDSE", c: ["β = λD/d", "Medium: β/n", "I_max/I_min"] },
        { t: "Diffraction", c: ["Single slit", "a sin θ = λ", "Central max 2λD/a"] }
      ]
    }
  },
  sections: [
    {
      id: "huygens", title: "Wavefronts and Huygens principle", sub: "Light as a wave", icon: "🌊", color: "#2F6BFF",
      quick: [
        "<b>Wavefront</b>: locus of points in the same phase. A point source gives <b>spherical</b> wavefronts; a distant source gives <b>plane</b> wavefronts. Rays are perpendicular to wavefronts.",
        "<b>Huygens principle</b>: each point of a wavefront sends out secondary wavelets at the wave speed; the forward envelope is the new wavefront.",
        "Reflection by Huygens: the wavelet geometry gives <b>angle of incidence = angle of reflection</b>.",
        "Refraction: in time t the wavelet travels v₁t in medium 1 and v₂t in medium 2, giving <b>sin i/sin r = v₁/v₂ = n₂/n₁</b> (Snell's law).",
        "So light is <b>slower</b> in a denser medium (v = c/n); the wave theory's prediction was later confirmed by experiment.",
        "On refraction, frequency stays the same while <b>λ' = λ/n</b>. 600 nm light in glass (n = 1.5) has λ' = 400 nm."
      ],
      cards: [
        { t: "Wavelet hook", tag: "hook", b: "<p><b>“Every point is a new little source.”</b> The envelope of their wavelets is the next wavefront.</p>" }
      ],
      exam: ["Draw incident and refracted wavefronts with wavelets.", "State that v₂ < v₁ when bending towards the normal."]
    },
    {
      id: "interf", title: "Interference and YDSE", sub: "Adding coherent waves", icon: "〰️", color: "#12B5A6",
      quick: [
        "<b>Coherent sources</b>: same frequency and a <b>constant phase difference</b>. Two separate bulbs are not coherent, so they give no steady fringes.",
        "Constructive: path difference <b>Δ = nλ</b>; destructive: <b>Δ = (n + ½)λ</b>. Phase difference φ = (2π/λ)Δ.",
        "In YDSE, Δ = d sin θ ≈ yd/D; bright fringes at y = nλD/d; <b>fringe width β = λD/d</b>.",
        "λ = 600 nm, D = 1.2 m, d = 0.3 mm: β = (6 × 10⁻⁷ × 1.2)/(3 × 10⁻⁴) = 2.4 mm. 3rd bright at 7.2 mm; 2nd dark at 3.6 mm.",
        "In water (n = 4/3): β' = β/n = 1.8 mm. Increasing d narrows fringes; increasing D widens them.",
        "<b>Intensity</b>: I = 4I₀ cos²(φ/2) for equal sources. For I₁ = I and I₂ = 4I: I<sub>max</sub>/I<sub>min</sub> = (1 + 2)²/(1 − 2)² = 9."
      ],
      cards: [
        { t: "Worked: white light", tag: "numerical", b: "<p>With white light the central fringe is <b>white</b> (Δ = 0 for every colour); the next fringes are coloured, violet nearest the centre since β ∝ λ.</p>" }
      ],
      exam: ["Convert mm and nm to metres.", "Explain why sources must be coherent."]
    },
    {
      id: "diffr", title: "Single-slit diffraction", sub: "Light bending round edges", icon: "🔦", color: "#FF8A1F",
      quick: [
        "<b>Diffraction</b>: bending of light into the geometric shadow; noticeable when the slit width a is comparable to λ.",
        "Single slit: a bright <b>central maximum</b> with weaker secondary maxima on each side.",
        "First minima where <b>a sin θ = ±λ</b>; angular half-width θ ≈ λ/a.",
        "<b>Width of central maximum = 2λD/a</b>. λ = 500 nm, a = 0.1 mm, D = 1 m: width = 1 cm.",
        "Narrower slit ⇒ wider central maximum. Longer λ ⇒ wider pattern.",
        "Difference from interference: in diffraction fringes are <b>not equally bright</b> and the central one is twice as wide."
      ],
      cards: [
        { t: "Worked: half-width", tag: "numerical", b: "<p>θ ≈ λ/a = 5 × 10⁻⁷/10⁻⁴ = <b>5 × 10⁻³ rad</b>; on a screen 1 m away, half-width 5 mm, full width 1 cm.</p>" },
        { t: "Slit hook", tag: "hook", b: "<p><b>“Squeeze the slit, spread the light.”</b></p>" }
      ],
      exam: ["Sketch the intensity pattern with a broad central peak.", "Give two differences between interference and diffraction."]
    }
  ],
  flashcards: [
    { k: "Definition", c: "wavefront", q: "Wavefront?", a: "Locus of points vibrating in the same phase." },
    { k: "Shape", c: "wavefront", q: "Wavefront from a distant source?", a: "Plane." },
    { k: "Principle", c: "wavefront", q: "Huygens principle?", a: "Each point is a source of secondary wavelets; their envelope is the new wavefront." },
    { k: "Result", c: "laws", q: "Snell's law from Huygens?", a: "sin i/sin r = v₁/v₂." },
    { k: "Rule", c: "laws", q: "What stays the same on refraction?", a: "Frequency." },
    { k: "Formula", c: "laws", q: "Wavelength in a medium?", a: "λ/n." },
    { k: "Definition", c: "coherent", q: "Coherent sources?", a: "Same frequency and constant phase difference." },
    { k: "Condition", c: "coherent", q: "Constructive interference?", a: "Path difference nλ." },
    { k: "Condition", c: "coherent", q: "Destructive interference?", a: "Path difference (n + ½)λ." },
    { k: "Formula", c: "ydse", q: "Fringe width?", a: "β = λD/d." },
    { k: "Example", c: "ydse", q: "β for 600 nm, D = 1.2 m, d = 0.3 mm?", a: "2.4 mm." },
    { k: "Rule", c: "ydse", q: "YDSE in water: fringe width…", a: "Becomes β/n (narrower)." },
    { k: "Fact", c: "ydse", q: "Central fringe with white light?", a: "White." },
    { k: "Formula", c: "intensity", q: "Resultant intensity (equal sources)?", a: "4I₀ cos²(φ/2)." },
    { k: "Example", c: "intensity", q: "I_max/I_min for intensities I and 4I?", a: "9." },
    { k: "Condition", c: "diffr", q: "First minimum of a single slit?", a: "a sin θ = λ." },
    { k: "Formula", c: "diffr", q: "Width of central maximum?", a: "2λD/a." },
    { k: "Rule", c: "diffr", q: "Narrower slit: central maximum…", a: "Wider." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A school YDSE",
      text: "<p>In a lab, light of wavelength 600 nm passes through two slits 0.3 mm apart onto a screen 1.2 m away.</p>",
      qs: [
        { q: "Find the fringe width.", m: 2, type: "Fringe width", c: "ydse", hint: "λD/d.", points: [{ p: "β = 6 × 10⁻⁷ × 1.2/3 × 10⁻⁴", m: 1, k: ["λd/d", "1.2"] }, { p: "= 2.4 × 10⁻³ m = 2.4 mm", m: 1, k: ["2.4"] }], structure: ["Formula, value."], model: "<p>β = λD/d = (6 × 10⁻⁷ × 1.2)/(3 × 10⁻⁴) = <b>2.4 mm</b>.</p>" },
        { q: "Find the distance of the 3rd bright fringe from the centre.", m: 1, type: "Position", c: "ydse", hint: "3β.", points: [{ p: "3 × 2.4 = 7.2 mm", m: 1, k: ["7.2"] }], structure: ["One line."], model: "<p>y₃ = 3β = <b>7.2 mm</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Two torches",
      text: "<p><b>Ishaan</b> shines two identical torches on a wall and sees no interference fringes.</p>",
      qs: [
        { q: "Why are no fringes seen?", m: 2, type: "Coherence", c: "coherent", hint: "Phase.", points: [{ p: "Two separate sources are not coherent", m: 1, k: ["not coherent", "incoherent"] }, { p: "Their phase difference changes rapidly, so the pattern averages out", m: 1, k: ["phase", "changes", "random"] }], structure: ["Reason, effect."], model: "<p>The torches are <b>independent sources</b>; their phase difference changes randomly millions of times a second, so they are <b>not coherent</b> and any pattern averages to uniform brightness.</p>" },
        { q: "How does Young's set-up get coherent sources?", m: 1, type: "Method", c: "coherent", hint: "One source, two slits.", points: [{ p: "Light from one source is split by two slits", m: 1, k: ["one source", "split"] }], structure: ["One line."], model: "<p>Both slits are lit by the <b>same single source</b>, so they act as two coherent sources.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Fringes under water",
      text: "<p>The YDSE apparatus (β = 2.4 mm in air) is immersed in water (n = 4/3). Separately, one slit is made wider so its intensity becomes 4 times the other's.</p>",
      qs: [
        { q: "Find the new fringe width in water and explain.", m: 2, type: "Medium", c: "ydse", hint: "λ' = λ/n.", points: [{ p: "λ' = λ/n so β' = β/n", m: 1, k: ["β/n", "λ/n"] }, { p: "β' = 2.4 × 3/4 = 1.8 mm", m: 1, k: ["1.8"] }], structure: ["Reason, value."], model: "<p>In water the wavelength becomes λ/n, so <b>β' = β/n = 2.4 × 3/4 = 1.8 mm</b>.</p>" },
        { q: "Find the ratio of maximum to minimum intensity with the widened slit.", m: 2, type: "Intensity", c: "intensity", hint: "(√I₁ ± √I₂)².", points: [{ p: "Amplitudes ratio 1 : 2", m: 1, k: ["1 : 2", "1:2"] }, { p: "I_max/I_min = (1 + 2)²/(2 − 1)² = 9", m: 1, k: ["9"] }], structure: ["Amplitudes, ratio."], model: "<p>Amplitudes ∝ √I: 1 : 2. I<sub>max</sub>/I<sub>min</sub> = (1 + 2)²/(2 − 1)² = <b>9 : 1</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Light through a narrow slit",
      text: "<p>Green light (500 nm) passes through a single slit of width 0.1 mm onto a screen 1 m away.</p>",
      qs: [
        { q: "Find the angular half-width and the width of the central maximum.", m: 2, type: "Diffraction", c: "diffr", hint: "λ/a; 2λD/a.", points: [{ p: "θ = λ/a = 5 × 10⁻³ rad", m: 1, k: ["5 × 10⁻³", "0.005"] }, { p: "Width = 2λD/a = 1 cm", m: 1, k: ["1 cm", "0.01"] }], structure: ["θ, width."], model: "<p>θ ≈ λ/a = <b>5 × 10⁻³ rad</b>. Width = 2λD/a = 2 × 5 × 10⁻⁷ × 1/10⁻⁴ = <b>1 cm</b>.</p>" },
        { q: "What happens to the pattern if the slit is made half as wide?", m: 1, type: "Effect", c: "diffr", hint: "∝ 1/a.", points: [{ p: "Central maximum doubles to 2 cm", m: 1, k: ["2 cm", "doubles", "wider"] }], structure: ["One line."], model: "<p>Width ∝ 1/a, so it <b>doubles to 2 cm</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Wavefronts entering glass",
      text: "<p>A plane wavefront of 600 nm light in air meets a glass surface (n = 1.5) at an angle.</p>",
      qs: [
        { q: "Using Huygens principle, explain why the refracted wavefront bends towards the normal.", m: 3, type: "Huygens", c: "laws", hint: "Slower wavelets.", points: [{ p: "Wavelets from points on the surface start at different times", m: 1, k: ["different times", "wavelets"] }, { p: "In glass wavelets travel slower (v = c/n), so cover less distance", m: 1, k: ["slower", "less"] }, { p: "The envelope tilts, giving sin i/sin r = v₁/v₂ = n: bends towards normal", m: 1, k: ["envelope", "towards the normal"] }], structure: ["Wavelets, speed, result."], model: "<p>The wavefront reaches different points of the surface at different times, and each point sends a wavelet into the glass. Wavelets in glass travel at v = c/1.5, so they cover <b>less distance</b> than the part still in air. The forward <b>envelope</b> is tilted closer to the surface, and the geometry gives sin i/sin r = v<sub>air</sub>/v<sub>glass</sub> = 1.5: the ray bends <b>towards the normal</b>.</p>" },
        { q: "Find the wavelength, frequency and speed of the light in glass.", m: 2, type: "Medium", c: "laws", hint: "f unchanged.", points: [{ p: "λ' = 400 nm; v = 2 × 10⁸ m/s", m: 1, k: ["400", "2 × 10⁸"] }, { p: "f = 5 × 10¹⁴ Hz (unchanged)", m: 1, k: ["5 × 10¹⁴"] }], structure: ["λ, v, f."], model: "<p>λ' = 600/1.5 = <b>400 nm</b>; v = c/n = <b>2 × 10⁸ m/s</b>; f = c/λ = 3 × 10⁸/6 × 10⁻⁷ = <b>5 × 10¹⁴ Hz</b>, the same in both media.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "wavefront", q: "The wavefront from a very distant source is:", o: ["Plane", "Spherical", "Cylindrical", "Elliptical"], a: 0, hint: "Large radius.", why: "<b>Plane</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "coherent", q: "For sustained interference the sources must be:", o: ["Coherent", "Very bright", "White", "Far apart"], a: 0, hint: "Constant phase.", why: "<b>Coherent</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "ydse", q: "Fringe width in YDSE is:", o: ["λD/d", "λd/D", "D/λd", "λ/dD"], a: 0, hint: "β.", why: "<b>λD/d</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "ydse", q: "If the slit separation is doubled, the fringe width:", o: ["Halves", "Doubles", "Is unchanged", "Becomes four times"], a: 0, hint: "β ∝ 1/d.", why: "<b>Halves</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "coherent", q: "Dark fringes occur where the path difference is:", o: ["(n + ½)λ", "nλ", "2nλ", "Zero"], a: 0, hint: "Opposite phase.", why: "<b>(n + ½)λ</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "diffr", q: "In single-slit diffraction, a narrower slit makes the central maximum:", o: ["Wider", "Narrower", "Brighter and narrower", "Disappear"], a: 0, hint: "2λD/a.", why: "<b>Wider</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "intensity", q: "Two coherent sources have intensities I and 4I. I_max/I_min =", o: ["9", "4", "5/3", "25/9"], a: 0, hint: "(1 + 2)²/(1)².", why: "<b>9</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "laws", q: "600 nm light enters glass (n = 1.5). Its wavelength in glass is:", o: ["400 nm", "900 nm", "600 nm", "300 nm"], a: 0, hint: "λ/n.", why: "<b>400 nm</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "ydse", q: "Fringe width decreases when the YDSE apparatus is immersed in water.", r: "The wavelength of light is smaller in water.", a: 0, hint: "β ∝ λ.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "coherent", q: "Two sodium lamps do not produce an interference pattern.", r: "Independent sources do not have a constant phase difference.", a: 0, hint: "Coherence.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "diffr", q: "In single-slit diffraction all bright fringes have equal intensity.", r: "Diffraction is caused by superposition of wavelets from different parts of the same wavefront.", a: 3, hint: "Central is brightest.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "laws", q: "The frequency of light changes when it enters glass.", a: false, hint: "Fixed by source.", why: "False." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "ydse", q: "With white light, the central fringe in YDSE is white.", a: true, hint: "Δ = 0 for all colours.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "diffr", q: "Diffraction is most noticeable when the slit width is comparable to the wavelength.", a: true, hint: "a ~ λ.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "coherent", q: "Match the condition with its result.", pairs: [["Path difference nλ", "Bright fringe"], ["Path difference (n + ½)λ", "Dark fringe"], ["Phase difference 0", "Maximum intensity"], ["Phase difference π", "Minimum intensity"]], hint: "Constructive/destructive.", why: "From superposition." },
    { id: "q16", t: "match", d: "M", m: 4, c: "ydse", q: "For λ = 600 nm, D = 1.2 m, d = 0.3 mm, match.", pairs: [["Fringe width", "2.4 mm"], ["3rd bright fringe", "7.2 mm"], ["2nd dark fringe", "3.6 mm"], ["Fringe width in water", "1.8 mm"]], hint: "Compute.", why: "Computed." },
    { id: "q17", t: "match", d: "M", m: 4, c: "diffr", q: "Match the change with its effect on the single-slit central maximum.", pairs: [["Slit width halved", "Width doubles"], ["Wavelength increased", "Width increases"], ["Screen moved farther", "Width increases in proportion to D"], ["Slit made much wider than λ", "Pattern shrinks to a sharp image"]], hint: "2λD/a.", why: "From 2λD/a." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "wavefront", q: "Rays are ______ to wavefronts.", acc: ["perpendicular", "normal"], hint: "90°.", why: "<b>Perpendicular</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "ydse", q: "λ = 600 nm, D = 1.2 m, d = 0.3 mm gives β = ______ mm.", acc: ["2.4"], hint: "λD/d.", why: "<b>2.4</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "diffr", q: "First minimum of a single slit occurs at a sin θ = ______.", acc: ["λ", "lambda"], hint: "One wavelength.", why: "<b>λ</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "diffr", q: "λ = 500 nm, a = 0.1 mm, D = 1 m: central maximum width = ______ cm.", acc: ["1"], hint: "2λD/a.", why: "<b>1</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "wavefront", q: "Whose principle says every point on a wavefront is a source of secondary wavelets?", acc: ["huygens", "huygen", "huygens'"], hint: "Dutch scientist.", why: "<b>Huygens</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "coherent", q: "Define coherent sources in one line.", acc: ["same frequency and constant phase difference", "constant phase difference", "same frequency constant phase"], hint: "Phase.", why: "<b>Same frequency and constant phase difference</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "laws", q: "Use Huygens principle to prove the law of reflection.", hint: "Equal wavelet radii.", why: "", points: [{ p: "Plane wavefront AB meets surface at A; B reaches C after time t (BC = vt)", m: 1, k: ["bc = vt", "wavefront"] }, { p: "Wavelet from A has radius AE = vt; reflected wavefront CE is tangent", m: 1, k: ["ae = vt", "tangent"] }, { p: "Triangles ABC and AEC are congruent ⇒ i = r", m: 1, k: ["congruent", "i = r"] }], model: "<p>A plane wavefront AB strikes the mirror at A. In time t, point B travels BC = vt to the mirror. Meanwhile the wavelet from A grows to radius AE = vt. The reflected wavefront is the tangent CE.</p><p>Triangles ABC and AEC are right-angled with common hypotenuse AC and BC = AE, so they are <b>congruent</b> ⇒ ∠i = ∠r: <b>angle of incidence = angle of reflection</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "diffr", q: "Give three differences between interference and single-slit diffraction patterns.", hint: "Source, width, intensity.", why: "", points: [{ p: "Interference: two coherent sources; diffraction: wavelets from one wavefront", m: 1, k: ["two sources", "one wavefront"] }, { p: "Interference fringes equal width; diffraction central max twice as wide", m: 1, k: ["equal width", "twice"] }, { p: "Interference bright fringes equal intensity; diffraction intensity falls away from centre", m: 1, k: ["equal intensity", "falls"] }], model: "<p>(1) <b>Interference</b> is from two coherent sources; <b>diffraction</b> is from secondary wavelets of different parts of one wavefront.</p><p>(2) Interference fringes have <b>equal width</b>; in diffraction the central maximum is <b>twice as wide</b> as the others.</p><p>(3) Interference bright fringes have <b>equal intensity</b>; in diffraction the <b>intensity falls</b> quickly away from the centre.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "ydse", q: "In YDSE, λ = 600 nm, d = 0.3 mm and D = 1.2 m. Find β, the position of the 3rd bright and 2nd dark fringes, and β when the set-up is in water (n = 4/3).", hint: "β = λD/d.", why: "", points: [{ p: "β = 2.4 mm", m: 1, k: ["2.4"] }, { p: "3rd bright: 7.2 mm", m: 1, k: ["7.2"] }, { p: "2nd dark: 1.5β = 3.6 mm", m: 1, k: ["3.6"] }, { p: "In water: 1.8 mm", m: 1, k: ["1.8"] }], model: "<p>β = λD/d = <b>2.4 mm</b>. 3rd bright: y = 3β = <b>7.2 mm</b>. 2nd dark: y = (2 − ½)β = 1.5β = <b>3.6 mm</b>. In water: β/n = <b>1.8 mm</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "intensity", q: "Show that the resultant intensity of two coherent waves of equal intensity I₀ and phase difference φ is 4I₀ cos²(φ/2), and state the intensity at φ = 0 and φ = π.", hint: "Add amplitudes.", why: "", points: [{ p: "y₁ = a cos ωt, y₂ = a cos(ωt + φ)", m: 1, k: ["cos(ωt + φ)"] }, { p: "Resultant amplitude 2a cos(φ/2)", m: 1, k: ["2a cos(φ/2)"] }, { p: "I ∝ amplitude² ⇒ I = 4I₀ cos²(φ/2)", m: 1, k: ["4i₀ cos²"] }, { p: "φ = 0: 4I₀; φ = π: 0", m: 1, k: ["4i₀", "0"] }], model: "<p>y₁ = a cos ωt, y₂ = a cos(ωt + φ). Sum = 2a cos(φ/2) cos(ωt + φ/2), so the resultant amplitude is 2a cos(φ/2).</p><p>Intensity ∝ amplitude²: I = 4a² cos²(φ/2) = <b>4I₀ cos²(φ/2)</b>.</p><p>φ = 0: <b>I = 4I₀</b> (bright). φ = π: <b>I = 0</b> (dark).</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "laws", q: "(a) State Huygens principle. (b) Use it to derive Snell's law for refraction from a rarer to a denser medium. (c) Show that the frequency is unchanged and find the wavelength and speed of 600 nm light in glass of n = 1.5.", hint: "Wavelets in two media.", why: "", points: [{ p: "(a) Each point a source of secondary wavelets; new wavefront is forward envelope", m: 1, k: ["secondary wavelets", "envelope"] }, { p: "(b) B travels BC = v₁t; wavelet from A radius AE = v₂t", m: 1, k: ["v₁t", "v₂t"] }, { p: "(b) sin i = v₁t/AC, sin r = v₂t/AC ⇒ sin i/sin r = v₁/v₂ = n₂/n₁", m: 1, k: ["v₁/v₂"] }, { p: "(c) f fixed by source; λ' = λ/n", m: 1, k: ["frequency", "λ/n"] }, { p: "(c) λ' = 400 nm", m: 1, k: ["400"] }, { p: "(c) v = 2 × 10⁸ m/s", m: 1, k: ["2 × 10⁸"] }], model: "<p>(a) <b>Huygens principle</b>: every point on a wavefront acts as a source of secondary wavelets moving at the wave speed; the forward envelope of these wavelets gives the new wavefront.</p><p>(b) A plane wavefront AB meets the boundary at A. While B moves BC = v₁t in medium 1, the wavelet from A moves AE = v₂t in medium 2. The refracted wavefront is the tangent CE. Then sin i = BC/AC = v₁t/AC and sin r = AE/AC = v₂t/AC ⇒ <b>sin i/sin r = v₁/v₂ = n₂/n₁</b> (Snell's law). Since v₂ < v₁, r < i.</p><p>(c) The wavelets are driven by the incoming wave, so the <b>frequency stays the same</b>. λ' = λ/n = <b>400 nm</b>; v = c/n = <b>2 × 10⁸ m/s</b>.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "coherent", q: "The colours seen in a soap bubble are mainly due to:", o: ["Interference of light from the two film surfaces", "Dispersion by a prism", "Total internal reflection", "Photoelectric effect"], a: 0, hint: "Thin film.", why: "<b>Interference</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "diffr", q: "We hear sound round a corner but cannot see round it because:", o: ["Sound's wavelength is comparable to the gap; light's is far smaller", "Light is faster", "Sound is transverse", "Light needs a medium"], a: 0, hint: "a ~ λ.", why: "<b>Wavelength comparison</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "ydse", passage: "A student uses red light in YDSE and gets fringes 2 mm apart.", q: "With blue light (shorter λ), the fringes become:", o: ["Narrower", "Wider", "The same", "Vanish"], a: 0, hint: "β ∝ λ.", why: "<b>Narrower</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "ydse", passage: "She moves the screen twice as far away with red light.", q: "Fringe width becomes:", o: ["4 mm", "1 mm", "2 mm", "8 mm"], a: 0, hint: "β ∝ D.", why: "<b>4 mm</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "coherent", passage: "She covers one slit completely.", q: "The pattern on the screen becomes:", o: ["A single-slit diffraction pattern", "Brighter interference fringes", "Completely dark", "Unchanged"], a: 0, hint: "One slit left.", why: "<b>Single-slit diffraction</b>." }
  ],
  find: {
    mcq: [
      { s: "Surface of points vibrating in the same phase.", o: ["Wavefront", "Ray", "Fringe", "Slit"], a: 0, c: "wavefront", d: "E", why: "<b>Wavefront</b>." },
      { s: "Each point is a source of secondary wavelets.", o: ["Huygens principle", "Snell's law", "Fringe width", "Diffraction"], a: 0, c: "wavefront", d: "M", why: "<b>Huygens</b>." },
      { s: "Spherical wavefronts become plane far from the source.", o: ["Wavefront shapes", "Interference", "Diffraction", "Coherence"], a: 0, c: "wavefront", d: "C", why: "<b>Wavefronts</b>." },
      { s: "sin i/sin r = v₁/v₂ from wavelets.", o: ["Refraction by Huygens principle", "Fringe width", "Coherence", "Diffraction"], a: 0, c: "laws", d: "E", why: "<b>Refraction</b>." },
      { s: "λ' = λ/n with f unchanged.", o: ["Light entering a denser medium", "Diffraction", "Coherence", "Fringe width"], a: 0, c: "laws", d: "M", why: "<b>Medium</b>." },
      { s: "Same frequency, constant phase difference.", o: ["Coherent sources", "Wavefront", "Diffraction", "Fringe"], a: 0, c: "coherent", d: "E", why: "<b>Coherent</b>." },
      { s: "Two torches give no fringes.", o: ["Incoherent sources", "Diffraction", "Huygens", "Refraction"], a: 0, c: "coherent", d: "M", why: "<b>Incoherent</b>." },
      { s: "Colours of a soap film.", o: ["Interference", "Refraction", "Wavefront", "Single slit"], a: 0, c: "coherent", d: "C", why: "<b>Interference</b>." },
      { s: "λD/d.", o: ["Fringe width", "Central max width", "Critical angle", "Path difference"], a: 0, c: "ydse", d: "E", why: "<b>β</b>." },
      { s: "Fringes narrow when the apparatus is put in water.", o: ["YDSE in a medium", "Diffraction", "Coherence", "Huygens"], a: 0, c: "ydse", d: "M", why: "<b>β/n</b>." },
      { s: "4I₀ cos²(φ/2).", o: ["Intensity in interference", "Fringe width", "Diffraction", "Snell"], a: 0, c: "intensity", d: "M", why: "<b>Intensity</b>." },
      { s: "I_max/I_min = 9 for intensities I and 4I.", o: ["Intensity in interference", "Diffraction", "Wavefront", "Refraction"], a: 0, c: "intensity", d: "C", why: "<b>Intensity ratio</b>." },
      { s: "a sin θ = λ.", o: ["Single-slit diffraction minimum", "YDSE bright fringe", "Snell", "Coherence"], a: 0, c: "diffr", d: "E", why: "<b>Diffraction</b>." },
      { s: "2λD/a.", o: ["Width of central maximum", "Fringe width", "Path difference", "Wavelength in glass"], a: 0, c: "diffr", d: "M", why: "<b>Central max</b>." },
      { s: "Sound bends round a door but light does not.", o: ["Diffraction depends on λ vs gap", "Interference", "Refraction", "Coherence"], a: 0, c: "diffr", d: "C", why: "<b>Diffraction</b>." },
      { s: "Covering one slit leaves a broad central band.", o: ["Single-slit diffraction", "YDSE", "Coherence", "Huygens"], a: 0, c: "diffr", d: "C", why: "<b>Single slit</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Secondary wavelets.", "Wavefronts and Huygens principle", "wavefront"], ["sin i/sin r = v₁/v₂.", "Reflection and refraction by Huygens principle", "laws"], ["Constant phase difference.", "Coherent sources and interference", "coherent"], ["λD/d.", "Young's double-slit experiment and fringe width", "ydse"], ["4I₀ cos²(φ/2).", "Intensity in interference", "intensity"], ["2λD/a.", "Single-slit diffraction", "diffr"]] }
    ],
    wrong: [
      { stmts: ["β = λD/d.", "β increases with D.", "β increases with d.", "β decreases in water."], a: 2, c: "ydse", why: "β <b>decreases</b> as d increases." },
      { stmts: ["Coherent sources have a constant phase difference.", "Two separate bulbs are coherent.", "Bright fringes: Δ = nλ.", "Dark fringes: Δ = (n + ½)λ."], a: 1, c: "coherent", why: "Separate bulbs are <b>not</b> coherent." },
      { stmts: ["Central maximum width = 2λD/a.", "A narrower slit gives a wider pattern.", "All diffraction maxima are equally bright.", "First minimum: a sin θ = λ."], a: 2, c: "diffr", why: "The central maximum is <b>much brighter</b>." }
    ],
    para: [
      { target: "Young's double-slit experiment and fringe width", c: "ydse", sents: ["A beam passed through two narrow slits close together.", "Equally spaced bright and dark bands appeared on the screen, 2.4 mm apart.", "The lab was dark.", "The laser was red."], a: 1, why: "<b>YDSE</b>." },
      { target: "Single-slit diffraction", c: "diffr", sents: ["Light went through one very thin slit.", "A broad bright band appeared in the middle with fainter bands on either side.", "The slit was cut in foil.", "The screen was white."], a: 1, why: "<b>Diffraction</b>." },
      { target: "Coherent sources and interference", c: "coherent", sents: ["Two separate lamps lit the same wall.", "No steady pattern appeared because their phase difference kept changing.", "The lamps were new.", "It was evening."], a: 1, why: "<b>Coherence</b>." }
    ],
    explain: [
      { s: "Fringes are narrower under water.", o: ["λ is smaller in water, and β ∝ λ", "D decreases", "d increases", "Light speeds up"], a: 0, c: "ydse", why: "<b>λ/n</b>." },
      { s: "The central fringe is white in white light.", o: ["Path difference is zero for all colours", "Only white diffracts", "Red is absorbed", "It is a shadow"], a: 0, c: "ydse", why: "<b>Δ = 0</b>." },
      { s: "Light bends towards the normal entering glass.", o: ["Wavelets travel slower in glass", "Glass reflects light", "Frequency rises", "Light speeds up"], a: 0, c: "laws", why: "<b>Slower wavelets</b>." },
      { s: "A narrower slit spreads light more.", o: ["Central width 2λD/a ∝ 1/a", "Less light enters", "λ changes", "Coherence is lost"], a: 0, c: "diffr", why: "<b>∝ 1/a</b>." }
    ]
  }
});
