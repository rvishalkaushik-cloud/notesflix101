/* Revision Arena · Class XII Physics · Chapter 8 · Electromagnetic Waves. Original examples; every number recomputed with c = 3 × 10⁸ m/s. */
NFArena.register({
  id: "p12-ch8", cls: "XII", subject: "Physics", unit: "Chapter", num: "8",
  title: "Electromagnetic Waves",
  tagline: "Displacement current, the Ampere–Maxwell law, properties of EM waves, and the electromagnetic spectrum with its uses.",
  notesLink: "../#p12-ch8",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Physics hard: about 4 pages. Displacement current, EM wave properties and the spectrum table with uses, solved questions, MCQs and practice. Free to view, print and download as PDF.", url:"print/p12-ch8-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: displacement current, wave equations, spectrum order and uses, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/p12-ch8-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    disp: { n: "Displacement current", s: "disp" },
    maxwell: { n: "Ampere–Maxwell law and sources of EM waves", s: "disp" },
    nature: { n: "Nature of EM waves", s: "waves" },
    speed: { n: "Speed, wavelength and frequency", s: "waves" },
    radio: { n: "Radio waves and microwaves", s: "spectrum" },
    light: { n: "Infrared, visible and ultraviolet", s: "spectrum" },
    xgamma: { n: "X-rays and gamma rays", s: "spectrum" }
  },
  overview: {
    text: "Maxwell saw that a <b>changing electric field</b> produces a magnetic field, just like a current. He called this the <b>displacement current</b> i<sub>d</sub> = ε₀ dΦ<sub>E</sub>/dt. Together with Faraday's law, it means changing E and B fields can sustain each other and travel as an <b>electromagnetic wave</b>. EM waves are <b>transverse</b> (E ⊥ B ⊥ direction), travel at c = 1/√(μ₀ε₀) = 3 × 10⁸ m/s in vacuum, need <b>no medium</b>, and carry energy and momentum. They form a <b>spectrum</b> from radio waves to gamma rays.",
    points: [
      "i_d = ε₀ dΦ_E/dt; ∮B·dl = μ₀(i_c + i_d).",
      "Produced by accelerated (oscillating) charges.",
      "c = fλ = E₀/B₀ = 1/√(μ₀ε₀).",
      "Order of increasing frequency: radio, micro, IR, visible, UV, X, gamma."
    ],
    map: {
      center: "EM waves",
      branches: [
        { t: "Displacement current", c: ["ε₀ dΦ_E/dt", "Capacitor gap", "Ampere–Maxwell"] },
        { t: "Nature", c: ["Transverse", "E ⊥ B", "No medium", "c = 3 × 10⁸ m/s"] },
        { t: "Long λ", c: ["Radio", "Microwave", "Infrared"] },
        { t: "Short λ", c: ["Visible", "UV", "X-ray", "Gamma"] }
      ]
    }
  },
  sections: [
    {
      id: "disp", title: "Displacement current", sub: "Maxwell's missing term", icon: "⚡", color: "#2F6BFF",
      quick: [
        "Ampere's law alone fails for a charging capacitor: no conduction current crosses the gap, yet a magnetic field exists there.",
        "Maxwell added the <b>displacement current</b> <b>i<sub>d</sub> = ε₀ dΦ<sub>E</sub>/dt</b>, due to the changing electric flux.",
        "<b>Ampere–Maxwell law</b>: ∮B·dl = μ₀(i<sub>c</sub> + i<sub>d</sub>).",
        "While a capacitor charges with 2 A in the wires, the displacement current in the gap is also 2 A: total current is continuous.",
        "For a capacitor, i<sub>d</sub> = C dV/dt. C = 2 μF, dV/dt = 1000 V/s ⇒ i<sub>d</sub> = 2 mA.",
        "<b>Accelerated charges</b> (e.g. an oscillating charge in an antenna) produce EM waves; a charge at rest or in uniform motion does not radiate."
      ],
      cards: [
        { t: "Symmetry hook", tag: "hook", b: "<p><b>“Changing B makes E (Faraday); changing E makes B (Maxwell).”</b> Together they make light.</p>" }
      ],
      exam: ["Explain the capacitor-gap problem.", "Write the Ampere–Maxwell law."]
    },
    {
      id: "waves", title: "Properties of EM waves", sub: "Transverse, self-sustaining", icon: "🌊", color: "#12B5A6",
      quick: [
        "E and B oscillate in phase, <b>perpendicular to each other and to the direction</b> of travel: EM waves are <b>transverse</b>.",
        "They need <b>no medium</b> and travel at <b>c = 1/√(μ₀ε₀) ≈ 3 × 10⁸ m/s</b> in vacuum; in a medium v = c/n (glass, n = 1.5: 2 × 10⁸ m/s).",
        "<b>E₀/B₀ = c</b>. E₀ = 30 V/m ⇒ B₀ = 10⁻⁷ T.",
        "<b>c = fλ</b>. f = 3 MHz ⇒ λ = 100 m; λ = 500 nm ⇒ f = 6 × 10¹⁴ Hz.",
        "They carry <b>energy</b> (shared equally by E and B fields) and <b>momentum</b>, so they exert radiation pressure.",
        "The frequency stays the same when a wave enters a new medium; the speed and wavelength change."
      ],
      cards: [
        { t: "Worked: microwave oven", tag: "numerical", b: "<p>f = 2.45 GHz ⇒ λ = 3 × 10⁸/2.45 × 10⁹ ≈ <b>12.2 cm</b>.</p>" }
      ],
      exam: ["Draw E and B perpendicular with the direction of travel.", "Give c in terms of μ₀ and ε₀."]
    },
    {
      id: "spectrum", title: "The electromagnetic spectrum", sub: "From radio to gamma", icon: "🌈", color: "#FF8A1F",
      quick: [
        "<b>Radio waves</b> (λ > 0.1 m): AM/FM radio, TV, mobile phones. Produced by accelerating charges in antennas.",
        "<b>Microwaves</b> (0.1 m to 1 mm): radar, satellite links, microwave ovens (heat water molecules).",
        "<b>Infrared</b> (1 mm to 700 nm): remote controls, night vision, physiotherapy, greenhouse effect; from hot bodies.",
        "<b>Visible</b> (700 nm red to 400 nm violet): the narrow band our eyes detect.",
        "<b>Ultraviolet</b> (400 nm to 1 nm): sterilising water and instruments, LASIK; mostly absorbed by the <b>ozone layer</b>.",
        "<b>X-rays</b> (1 nm to 10⁻³ nm): medical imaging, crystal study. <b>Gamma rays</b> (< 10⁻³ nm): from nuclei; cancer treatment, sterilising food."
      ],
      cards: [
        { t: "Order hook", tag: "hook", b: "<p><b>“Rabbits Mate In Very Unusual eXpensive Gardens.”</b> Radio → Micro → IR → Visible → UV → X → Gamma (rising frequency).</p>" }
      ],
      exam: ["Give one source and one use for each band.", "Arrange bands by λ or f as asked."]
    }
  ],
  flashcards: [
    { k: "Formula", c: "disp", q: "Displacement current?", a: "i_d = ε₀ dΦ_E/dt." },
    { k: "Idea", c: "disp", q: "Why was displacement current needed?", a: "To explain B in the gap of a charging capacitor." },
    { k: "Formula", c: "disp", q: "Displacement current in a capacitor?", a: "C dV/dt." },
    { k: "Law", c: "maxwell", q: "Ampere–Maxwell law?", a: "∮B·dl = μ₀(i_c + i_d)." },
    { k: "Source", c: "maxwell", q: "What produces EM waves?", a: "Accelerated (oscillating) charges." },
    { k: "Property", c: "nature", q: "Are EM waves transverse or longitudinal?", a: "Transverse." },
    { k: "Property", c: "nature", q: "Do EM waves need a medium?", a: "No." },
    { k: "Formula", c: "speed", q: "Speed of EM waves in vacuum?", a: "1/√(μ₀ε₀) ≈ 3 × 10⁸ m/s." },
    { k: "Formula", c: "speed", q: "Relation between E₀ and B₀?", a: "E₀/B₀ = c." },
    { k: "Example", c: "speed", q: "λ for 3 MHz?", a: "100 m." },
    { k: "Use", c: "radio", q: "One use of microwaves?", a: "Radar (or ovens, satellite links)." },
    { k: "Use", c: "radio", q: "One use of radio waves?", a: "Radio/TV broadcasting, mobile phones." },
    { k: "Use", c: "light", q: "One use of infrared?", a: "Remote controls (or night vision, physiotherapy)." },
    { k: "Range", c: "light", q: "Wavelength range of visible light?", a: "About 400–700 nm." },
    { k: "Fact", c: "light", q: "What protects us from most solar UV?", a: "The ozone layer." },
    { k: "Use", c: "xgamma", q: "One use of X-rays?", a: "Medical imaging." },
    { k: "Source", c: "xgamma", q: "Source of gamma rays?", a: "Radioactive nuclei / nuclear reactions." },
    { k: "Order", c: "xgamma", q: "Highest-frequency EM waves?", a: "Gamma rays." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A charging capacitor",
      text: "<p>A parallel-plate capacitor is being charged by a current of 2 A in the connecting wires.</p>",
      qs: [
        { q: "What is the displacement current between the plates?", m: 1, type: "Displacement", c: "disp", hint: "Continuity.", points: [{ p: "2 A", m: 1, k: ["2 a", "2"] }], structure: ["One line."], model: "<p><b>2 A</b>: the displacement current in the gap equals the conduction current in the wires.</p>" },
        { q: "Why did Maxwell need the idea of displacement current here?", m: 2, type: "Reason", c: "maxwell", hint: "Ampere's law.", points: [{ p: "No conduction current crosses the gap, yet B exists there", m: 1, k: ["no current", "gap"] }, { p: "A changing electric flux in the gap acts as a current: i_d = ε₀ dΦ_E/dt", m: 1, k: ["changing", "electric flux"] }], structure: ["Problem, fix."], model: "<p>Ampere's law gave different answers for surfaces through the wire and through the gap, because <b>no conduction current crosses the gap</b>. Maxwell added the <b>changing electric flux</b> term i<sub>d</sub> = ε₀ dΦ<sub>E</sub>/dt so the total current is continuous.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "A radio station",
      text: "<p>An FM station broadcasts at 100 MHz.</p>",
      qs: [
        { q: "Find the wavelength.", m: 1, type: "c = fλ", c: "speed", hint: "λ = c/f.", points: [{ p: "λ = 3 × 10⁸/10⁸ = 3 m", m: 1, k: ["3 m", "3"] }], structure: ["One line."], model: "<p>λ = c/f = 3 × 10⁸/10⁸ = <b>3 m</b>.</p>" },
        { q: "Name the band and state how such waves are produced.", m: 2, type: "Source", c: "radio", hint: "Antenna.", points: [{ p: "Radio waves", m: 1, k: ["radio"] }, { p: "By charges accelerating (oscillating) in an antenna", m: 1, k: ["accelerat", "oscillat", "antenna"] }], structure: ["Band, source."], model: "<p>They are <b>radio waves</b>, produced by charges <b>oscillating (accelerating)</b> in the transmitting antenna.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Fields in a light wave",
      text: "<p>A plane EM wave in vacuum has an electric field amplitude of 30 V/m and a wavelength of 500 nm.</p>",
      qs: [
        { q: "Find the magnetic field amplitude and the frequency.", m: 2, type: "Wave", c: "speed", hint: "B₀ = E₀/c.", points: [{ p: "B₀ = 30/(3 × 10⁸) = 10⁻⁷ T", m: 1, k: ["10⁻⁷"] }, { p: "f = c/λ = 6 × 10¹⁴ Hz", m: 1, k: ["6 × 10¹⁴"] }], structure: ["B₀, f."], model: "<p>B₀ = E₀/c = <b>10⁻⁷ T</b>; f = c/λ = 3 × 10⁸/5 × 10⁻⁷ = <b>6 × 10¹⁴ Hz</b>.</p>" },
        { q: "The wave enters glass (n = 1.5). What happens to its speed, wavelength and frequency?", m: 2, type: "Medium", c: "nature", hint: "f fixed.", points: [{ p: "Speed falls to 2 × 10⁸ m/s; λ falls to about 333 nm", m: 1, k: ["2 × 10⁸", "333"] }, { p: "Frequency stays 6 × 10¹⁴ Hz", m: 1, k: ["same", "unchanged"] }], structure: ["Changes."], model: "<p>v = c/n = <b>2 × 10⁸ m/s</b>; λ = 500/1.5 ≈ <b>333 nm</b>; frequency <b>unchanged</b> at 6 × 10¹⁴ Hz.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "A hospital's EM toolkit",
      text: "<p>A hospital uses X-rays for imaging, gamma rays for treating tumours, UV lamps for sterilising instruments and infrared lamps in physiotherapy.</p>",
      qs: [
        { q: "Arrange these four in order of increasing wavelength.", m: 2, type: "Order", c: "xgamma", hint: "Gamma shortest.", points: [{ p: "Gamma < X-rays < UV < infrared", m: 2, k: ["gamma", "x", "uv", "infrared"] }], structure: ["Order."], model: "<p><b>Gamma rays < X-rays < ultraviolet < infrared</b> (increasing wavelength).</p>" },
        { q: "Why is infrared suitable for physiotherapy?", m: 1, type: "Use", c: "light", hint: "Heating.", points: [{ p: "IR is absorbed by tissues and produces gentle heating", m: 1, k: ["heat"] }], structure: ["One line."], model: "<p>Infrared is readily absorbed by water in tissues and produces <b>gentle heating</b> that relaxes muscles.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "The ozone shield",
      text: "<p>Scientists warn that thinning of the ozone layer can harm people and crops.</p>",
      qs: [
        { q: "Which radiation does ozone absorb, and why is that important?", m: 2, type: "UV", c: "light", hint: "Short λ.", points: [{ p: "Ultraviolet", m: 1, k: ["ultraviolet", "uv"] }, { p: "Excess UV damages skin, eyes and DNA", m: 1, k: ["skin", "dna", "eyes"] }], structure: ["Band, effect."], model: "<p>Ozone absorbs most of the Sun's <b>ultraviolet</b> radiation. Too much UV causes <b>skin damage, eye damage and DNA harm</b> in living things.</p>" },
        { q: "Explain why welders wear special glass goggles.", m: 1, type: "UV", c: "light", hint: "Arc emits UV.", points: [{ p: "The welding arc emits strong UV; the glass absorbs it", m: 1, k: ["uv", "absorb"] }], structure: ["One line."], model: "<p>The arc gives out intense <b>UV</b>; special glass goggles <b>absorb</b> it and protect the eyes.</p>" },
        { q: "What property of EM waves allows the Sun's radiation to reach Earth through space?", m: 1, type: "Property", c: "nature", hint: "Medium.", points: [{ p: "EM waves need no medium", m: 1, k: ["no medium", "vacuum"] }], structure: ["One line."], model: "<p>EM waves <b>need no medium</b>; they travel through the vacuum of space.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "nature", q: "EM waves are:", o: ["Transverse", "Longitudinal", "Both", "Neither"], a: 0, hint: "E ⊥ direction.", why: "<b>Transverse</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "xgamma", q: "Which has the shortest wavelength?", o: ["Gamma rays", "X-rays", "UV", "Microwaves"], a: 0, hint: "Highest f.", why: "<b>Gamma</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "radio", q: "Radar uses:", o: ["Microwaves", "X-rays", "Gamma rays", "UV"], a: 0, hint: "cm wavelengths.", why: "<b>Microwaves</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "speed", q: "An EM wave of 3 MHz has wavelength:", o: ["100 m", "1 m", "10 m", "1000 m"], a: 0, hint: "c/f.", why: "<b>100 m</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "speed", q: "E₀ = 30 V/m in vacuum gives B₀ =", o: ["10⁻⁷ T", "9 × 10⁹ T", "10⁻⁸ T", "10 T"], a: 0, hint: "E₀/c.", why: "<b>10⁻⁷ T</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "maxwell", q: "EM waves are produced by:", o: ["Accelerated charges", "Charges at rest", "Charges in uniform motion", "Neutral atoms at rest"], a: 0, hint: "Radiation.", why: "<b>Accelerated charges</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "disp", q: "A 2 μF capacitor's voltage rises at 1000 V/s. The displacement current is:", o: ["2 mA", "2 A", "0.5 mA", "2 μA"], a: 0, hint: "C dV/dt.", why: "<b>2 mA</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "nature", q: "When light enters glass from air, which stays the same?", o: ["Frequency", "Speed", "Wavelength", "Direction always"], a: 0, hint: "Source sets f.", why: "<b>Frequency</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "nature", q: "EM waves can travel through vacuum.", r: "EM waves are self-sustaining oscillations of E and B fields.", a: 0, hint: "No medium.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "light", q: "The ozone layer is vital for life on Earth.", r: "Ozone absorbs most harmful ultraviolet radiation from the Sun.", a: 0, hint: "UV.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "maxwell", q: "A charge moving with uniform velocity radiates EM waves.", r: "Only accelerated charges produce EM waves.", a: 3, hint: "Acceleration.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "speed", q: "All EM waves travel at the same speed in vacuum.", a: true, hint: "c.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "radio", q: "Microwave ovens heat food by ultraviolet rays.", a: false, hint: "Microwaves.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "nature", q: "EM waves carry momentum and can exert pressure.", a: true, hint: "Radiation pressure.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "light", q: "Match the radiation with a use.", pairs: [["Infrared", "TV remote"], ["Ultraviolet", "Sterilising water"], ["X-rays", "Detecting bone fractures"], ["Gamma rays", "Treating tumours"]], hint: "Uses.", why: "Standard uses." },
    { id: "q16", t: "match", d: "M", m: 4, c: "speed", q: "Match the frequency with its wavelength (in vacuum).", pairs: [["3 MHz", "100 m"], ["100 MHz", "3 m"], ["2.45 GHz", "≈ 12 cm"], ["6 × 10¹⁴ Hz", "500 nm"]], hint: "λ = c/f.", why: "Computed." },
    { id: "q17", t: "match", d: "M", m: 4, c: "xgamma", q: "Match the radiation with its source.", pairs: [["Radio waves", "Oscillating charges in antennas"], ["Infrared", "Hot bodies"], ["X-rays", "Fast electrons hitting a metal target"], ["Gamma rays", "Radioactive nuclei"]], hint: "Sources.", why: "Standard sources." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "speed", q: "c = 1/√(μ₀ ______).", acc: ["ε₀", "epsilon0", "e0", "ε0"], hint: "Permittivity.", why: "<b>ε₀</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "light", q: "Visible light has wavelengths from about 400 nm to ______ nm.", acc: ["700"], hint: "Red end.", why: "<b>700</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "disp", q: "i_d = ε₀ d______/dt.", acc: ["φe", "Φ_E", "phi_e", "Φe", "φ_e"], hint: "Electric flux.", why: "<b>Φ_E</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "speed", q: "In glass of n = 1.5, EM waves travel at ______ × 10⁸ m/s.", acc: ["2"], hint: "c/n.", why: "<b>2</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "disp", q: "Who introduced the idea of displacement current?", acc: ["maxwell", "james clerk maxwell"], hint: "Scottish physicist.", why: "<b>Maxwell</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "radio", q: "Name the EM waves used in mobile phones and Wi-Fi.", acc: ["microwaves", "microwave", "radio waves", "radio"], hint: "GHz.", why: "<b>Microwaves</b> (upper radio band)." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "nature", q: "State three properties of EM waves.", hint: "Transverse, speed, medium.", why: "", points: [{ p: "Transverse: E ⊥ B ⊥ direction", m: 1, k: ["transverse", "perpendicular"] }, { p: "Travel at c = 1/√(μ₀ε₀) in vacuum; no medium needed", m: 1, k: ["no medium", "3 × 10⁸"] }, { p: "Carry energy and momentum; E₀/B₀ = c", m: 1, k: ["energy", "momentum"] }], model: "<p>(1) They are <b>transverse</b>: E and B are perpendicular to each other and to the direction of travel.</p><p>(2) They travel at <b>c = 1/√(μ₀ε₀) ≈ 3 × 10⁸ m/s</b> in vacuum and need <b>no medium</b>.</p><p>(3) They carry <b>energy and momentum</b>; E₀/B₀ = c.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "disp", q: "What is displacement current? Show that it equals the conduction current in a charging parallel-plate capacitor.", hint: "Φ_E = q/ε₀.", why: "", points: [{ p: "i_d = ε₀ dΦ_E/dt", m: 1, k: ["ε₀ dφ"] }, { p: "Φ_E = EA = (q/ε₀A)A = q/ε₀", m: 1, k: ["q/ε₀"] }, { p: "i_d = ε₀ d(q/ε₀)/dt = dq/dt = i_c", m: 1, k: ["dq/dt"] }], model: "<p><b>Displacement current</b> is the current-like term due to a changing electric flux: i<sub>d</sub> = ε₀ dΦ<sub>E</sub>/dt.</p><p>Between the plates E = q/(ε₀A), so Φ<sub>E</sub> = EA = q/ε₀.</p><p>i<sub>d</sub> = ε₀ d(q/ε₀)/dt = <b>dq/dt = i<sub>c</sub></b>.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "speed", q: "A plane EM wave in vacuum has E₀ = 30 V/m and λ = 500 nm. Find B₀, f, and the speed, wavelength and frequency in glass (n = 1.5).", hint: "B₀ = E₀/c.", why: "", points: [{ p: "B₀ = 10⁻⁷ T", m: 1, k: ["10⁻⁷"] }, { p: "f = 6 × 10¹⁴ Hz", m: 1, k: ["6 × 10¹⁴"] }, { p: "In glass: v = 2 × 10⁸ m/s, λ ≈ 333 nm", m: 1, k: ["2 × 10⁸", "333"] }, { p: "f unchanged", m: 1, k: ["unchanged", "same"] }], model: "<p>B₀ = E₀/c = <b>10⁻⁷ T</b>; f = c/λ = <b>6 × 10¹⁴ Hz</b>.</p><p>In glass: v = c/n = <b>2 × 10⁸ m/s</b>; λ = 500/1.5 ≈ <b>333 nm</b>; f <b>unchanged</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "xgamma", q: "Arrange radio waves, X-rays, infrared, ultraviolet and gamma rays in increasing order of frequency, and give one use of any three.", hint: "Radio lowest.", why: "", points: [{ p: "Radio < infrared < ultraviolet < X-rays < gamma", m: 2, k: ["radio", "infrared", "ultraviolet", "x-rays", "gamma"] }, { p: "Radio: broadcasting; IR: remote; UV: sterilisation", m: 1, k: ["broadcast", "remote", "steril"] }, { p: "X-rays: imaging; gamma: cancer therapy", m: 1, k: ["imaging", "cancer"] }], model: "<p>Increasing frequency: <b>radio < infrared < ultraviolet < X-rays < gamma rays</b>.</p><p>Uses: radio – broadcasting; infrared – remote controls; UV – sterilising water; X-rays – imaging bones; gamma – treating cancer.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "maxwell", q: "(a) Explain the inconsistency in Ampere's law for a charging capacitor and how Maxwell removed it. (b) Write the Ampere–Maxwell law. (c) Explain how this leads to EM waves and state how they are produced. (d) A 2 μF capacitor is charged so that V rises at 1000 V/s; find the displacement current.", hint: "Two surfaces.", why: "", points: [{ p: "(a) Surface through the wire encloses i_c; surface through the gap encloses none, yet B is the same", m: 1, k: ["gap", "surface"] }, { p: "(a) Maxwell added i_d = ε₀ dΦ_E/dt", m: 1, k: ["ε₀ dφ"] }, { p: "(b) ∮B·dl = μ₀(i_c + i_d)", m: 1, k: ["μ₀(i_c + i_d)", "i_c + i_d"] }, { p: "(c) Changing E makes B and changing B makes E: self-sustaining wave", m: 1, k: ["changing e", "self"] }, { p: "(c) Produced by accelerated charges", m: 1, k: ["accelerat"] }, { p: "(d) i_d = C dV/dt = 2 mA", m: 1, k: ["2 ma", "2 × 10⁻³"] }], model: "<p>(a) For a loop round the wire, a flat surface through the wire encloses current i<sub>c</sub>, but a pot-shaped surface through the capacitor gap encloses <b>no conduction current</b>, though B round the loop is the same. Maxwell added a <b>displacement current</b> i<sub>d</sub> = ε₀ dΦ<sub>E</sub>/dt in the gap, equal to i<sub>c</sub>.</p><p>(b) <b>∮B·dl = μ₀(i<sub>c</sub> + i<sub>d</sub>)</b>.</p><p>(c) A changing E field produces B (Maxwell), and a changing B field produces E (Faraday). These fields regenerate each other and travel as an <b>EM wave</b> at c. Such waves are produced by <b>accelerated (oscillating) charges</b>.</p><p>(d) i<sub>d</sub> = C dV/dt = 2 × 10⁻⁶ × 1000 = <b>2 mA</b>.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "light", q: "Night-vision cameras detect people in the dark mainly using:", o: ["Infrared", "Ultraviolet", "X-rays", "Microwaves"], a: 0, hint: "Body heat.", why: "<b>Infrared</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "radio", q: "A microwave oven heats food mainly because microwaves:", o: ["Make water molecules vibrate and rotate", "Ionise food", "Are radioactive", "Carry electric current"], a: 0, hint: "Water absorbs.", why: "<b>Water molecules</b> absorb energy." },
    { id: "q31", t: "case", d: "E", m: 1, c: "radio", passage: "A student lists devices at home: TV remote, Wi-Fi router, FM radio, bulb.", q: "Which uses radio waves?", o: ["FM radio", "TV remote", "Bulb", "None"], a: 0, hint: "Broadcast.", why: "<b>FM radio</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "light", passage: "In the same list, the TV remote sends signals using:", q: "Radiation used:", o: ["Infrared", "Ultraviolet", "Gamma", "X-rays"], a: 0, hint: "Invisible, low energy.", why: "<b>Infrared</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "speed", passage: "The Wi-Fi router works at about 2.4 GHz.", q: "Its wavelength is about:", o: ["12.5 cm", "1.25 m", "1.25 cm", "125 m"], a: 0, hint: "c/f.", why: "3 × 10⁸/2.4 × 10⁹ = <b>12.5 cm</b>." }
  ],
  find: {
    mcq: [
      { s: "ε₀ dΦ_E/dt.", o: ["Displacement current", "Conduction current", "Faraday's law", "Speed of light"], a: 0, c: "disp", d: "E", why: "<b>Displacement current</b>." },
      { s: "Magnetic field exists in a capacitor gap with no charges flowing.", o: ["Displacement current", "Ohm's law", "Radio waves", "X-rays"], a: 0, c: "disp", d: "M", why: "<b>Displacement current</b>." },
      { s: "∮B·dl = μ₀(i_c + i_d).", o: ["Ampere–Maxwell law", "Gauss's law", "Faraday's law", "Snell's law"], a: 0, c: "maxwell", d: "E", why: "<b>Ampere–Maxwell</b>." },
      { s: "Charges oscillating in an antenna.", o: ["Source of EM waves", "Gamma rays", "Displacement current only", "Refraction"], a: 0, c: "maxwell", d: "M", why: "<b>Accelerated charges</b>." },
      { s: "E ⊥ B ⊥ direction.", o: ["Transverse nature of EM waves", "Longitudinal", "Displacement", "Spectrum"], a: 0, c: "nature", d: "E", why: "<b>Transverse</b>." },
      { s: "Sunlight reaches us through empty space.", o: ["EM waves need no medium", "Sound", "Displacement current", "Gamma decay"], a: 0, c: "nature", d: "M", why: "<b>No medium</b>." },
      { s: "Frequency unchanged when light enters glass.", o: ["Wave properties in a medium", "Ozone", "Radar", "Antenna"], a: 0, c: "nature", d: "C", why: "<b>f fixed by source</b>." },
      { s: "1/√(μ₀ε₀).", o: ["Speed of EM waves", "Displacement current", "Frequency", "Impedance"], a: 0, c: "speed", d: "E", why: "<b>c</b>." },
      { s: "E₀/B₀.", o: ["Speed of light c", "Frequency", "Wavelength", "Energy"], a: 0, c: "speed", d: "M", why: "<b>c</b>." },
      { s: "Radar and microwave ovens.", o: ["Microwaves", "Gamma", "UV", "Visible"], a: 0, c: "radio", d: "C", why: "<b>Microwaves</b>." },
      { s: "FM broadcast at 100 MHz.", o: ["Radio waves", "X-rays", "UV", "Infrared"], a: 0, c: "radio", d: "E", why: "<b>Radio</b>." },
      { s: "Remote controls and night vision.", o: ["Infrared", "UV", "X-rays", "Gamma"], a: 0, c: "light", d: "E", why: "<b>Infrared</b>." },
      { s: "Absorbed by the ozone layer.", o: ["Ultraviolet", "Infrared", "Radio", "Microwave"], a: 0, c: "light", d: "M", why: "<b>UV</b>." },
      { s: "Seeing broken bones.", o: ["X-rays", "Radio", "Infrared", "Microwave"], a: 0, c: "xgamma", d: "E", why: "<b>X-rays</b>." },
      { s: "Emitted by radioactive nuclei.", o: ["Gamma rays", "X-rays", "UV", "Radio"], a: 0, c: "xgamma", d: "M", why: "<b>Gamma</b>." },
      { s: "Highest-frequency radiation, used to kill tumour cells.", o: ["Gamma rays", "UV", "Microwave", "Infrared"], a: 0, c: "xgamma", d: "C", why: "<b>Gamma</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["ε₀ dΦ_E/dt.", "Displacement current", "disp"], ["μ₀(i_c + i_d).", "Ampere–Maxwell law and sources of EM waves", "maxwell"], ["E ⊥ B ⊥ v.", "Nature of EM waves", "nature"], ["c = fλ.", "Speed, wavelength and frequency", "speed"], ["Radar.", "Radio waves and microwaves", "radio"], ["Tumour treatment.", "X-rays and gamma rays", "xgamma"]] }
    ],
    wrong: [
      { stmts: ["EM waves are transverse.", "EM waves need a medium.", "c = 1/√(μ₀ε₀).", "E₀/B₀ = c."], a: 1, c: "nature", why: "They need <b>no</b> medium." },
      { stmts: ["Radio waves have the longest wavelength.", "Gamma rays have the highest frequency.", "Visible light is longer than infrared.", "UV is absorbed by ozone."], a: 2, c: "light", why: "Infrared is <b>longer</b> than visible." },
      { stmts: ["Accelerated charges radiate.", "i_d = ε₀ dΦ_E/dt.", "A charge in uniform motion radiates.", "i_d equals i_c in a charging capacitor."], a: 2, c: "maxwell", why: "Only <b>accelerated</b> charges radiate." }
    ],
    para: [
      { target: "Displacement current", c: "disp", sents: ["A compass placed near the gap of a charging capacitor still deflected.", "Maxwell explained this by a current-like effect of the changing electric field between the plates.", "The capacitor was large.", "The room was quiet."], a: 1, why: "<b>Displacement current</b>." },
      { target: "Infrared, visible and ultraviolet", c: "light", sents: ["A clinic cleaned water with a special lamp.", "The lamp's short-wavelength invisible radiation killed germs.", "The lamp was purple-tinted.", "Patients waited outside."], a: 1, why: "<b>UV</b>." },
      { target: "Speed, wavelength and frequency", c: "speed", sents: ["A student checked an FM station's frequency.", "She divided 3 × 10⁸ m/s by 100 MHz to get a 3 m wavelength.", "Her phone was charging.", "It was raining."], a: 1, why: "<b>c = fλ</b>." }
    ],
    explain: [
      { s: "Light and radio waves both reach us from distant stars.", o: ["EM waves need no medium", "Space is filled with air", "They are sound waves", "Ozone carries them"], a: 0, c: "nature", why: "<b>No medium</b>." },
      { s: "Welders wear dark special goggles.", o: ["The arc emits strong UV", "To see infrared", "To block radio", "Gamma emission"], a: 0, c: "light", why: "<b>UV</b>." },
      { s: "Gamma rays are dangerous to living cells.", o: ["They have very high energy (frequency)", "They are slow", "They are long-wavelength", "They are sound"], a: 0, c: "xgamma", why: "<b>High energy</b>." },
      { s: "A steady current in a straight wire does not radiate.", o: ["Charges are not accelerating", "No field exists", "The wire is neutral", "Ozone absorbs it"], a: 0, c: "maxwell", why: "<b>No acceleration</b>." }
    ]
  }
});
