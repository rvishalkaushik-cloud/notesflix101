/* Revision Arena · Class XII Physics · Chapter 11 · Dual Nature of Radiation and Matter (rationalised: no Davisson–Germer details). Original examples; h = 6.63 × 10⁻³⁴ J s, hc = 1240 eV nm, e = 1.6 × 10⁻¹⁹ C. */
NFArena.register({
  id: "p12-ch11", cls: "XII", subject: "Physics", unit: "Chapter", num: "11",
  title: "Dual Nature of Radiation and Matter",
  tagline: "Electron emission, the photoelectric effect and its laws, Einstein's equation, photons, and de Broglie's matter waves.",
  notesLink: "../#p12-ch11",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Physics hard: about 4 pages. Photoelectric laws, Einstein's equation and de Broglie formulas as tables, solved numericals (incl. a 5-mark question), MCQs and practice. Free to view, print and download as PDF.", url:"print/p12-ch11-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: photoelectric graphs, intensity vs frequency, photon count, de Broglie problems, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/p12-ch11-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    emission: { n: "Electron emission and work function", s: "photo" },
    laws: { n: "Experimental laws of the photoelectric effect", s: "photo" },
    wave: { n: "Why wave theory fails", s: "einstein" },
    einstein: { n: "Einstein's photoelectric equation", s: "einstein" },
    photon: { n: "Photons: energy and momentum", s: "einstein" },
    debroglie: { n: "de Broglie wavelength", s: "matter" }
  },
  overview: {
    text: "Electrons need a minimum energy, the <b>work function</b> φ₀, to leave a metal. In the <b>photoelectric effect</b>, light of frequency above a <b>threshold</b> ν₀ ejects electrons instantly; their maximum kinetic energy rises with frequency but not with intensity, while the number of electrons (photocurrent) rises with intensity. Wave theory cannot explain this. Einstein treated light as <b>photons</b> of energy hν: <b>K<sub>max</sub> = hν − φ₀ = eV₀</b>. Matter too has wave nature: a particle of momentum p has <b>de Broglie wavelength λ = h/p</b>.",
    points: [
      "E = hν = hc/λ; with λ in nm, E (eV) = 1240/λ.",
      "eV₀ = hν − φ₀; threshold ν₀ = φ₀/h, λ₀ = hc/φ₀.",
      "Photocurrent ∝ intensity; V₀ depends only on ν and the metal.",
      "Electron through V volts: λ = 1.227/√V nm."
    ],
    map: {
      center: "Dual nature",
      branches: [
        { t: "Emission", c: ["Work function", "Thermionic, field, photo"] },
        { t: "Photoelectric laws", c: ["Threshold ν₀", "No time lag", "Kmax ∝ ν, not I", "Current ∝ I"] },
        { t: "Einstein", c: ["Photon hν", "eV₀ = hν − φ₀", "Slope h/e"] },
        { t: "Matter waves", c: ["λ = h/p", "h/√(2mK)", "1.227/√V nm"] }
      ]
    }
  },
  sections: [
    {
      id: "photo", title: "Photoelectric effect: observations", sub: "What the experiment shows", icon: "💡", color: "#2F6BFF",
      quick: [
        "<b>Work function φ₀</b>: least energy needed to free an electron from a metal surface (in eV). Emission can be thermionic, field or photoelectric.",
        "Below the <b>threshold frequency ν₀</b>, no electrons are emitted, however intense the light.",
        "Above ν₀, emission is <b>instantaneous</b> (no time lag, < 10⁻⁹ s).",
        "<b>Photocurrent ∝ intensity</b> (number of photons per second); saturation current rises with intensity.",
        "<b>Stopping potential V₀</b> (and K<sub>max</sub> = eV₀) increases linearly with frequency and does <b>not</b> depend on intensity.",
        "Graph of V₀ against ν: a straight line with slope h/e, cutting the ν-axis at ν₀."
      ],
      cards: [
        { t: "Two-knob hook", tag: "hook", b: "<p><b>“Intensity turns up the number; frequency turns up the speed.”</b></p>" }
      ],
      exam: ["Draw current–voltage graphs for two intensities and two frequencies.", "State the four laws in points."]
    },
    {
      id: "einstein", title: "Photons and Einstein's equation", sub: "Light as particles", icon: "⚛️", color: "#12B5A6",
      quick: [
        "Wave theory says energy depends on intensity and builds up over time: it predicts no threshold and a time lag, so it <b>fails</b>.",
        "<b>Photon</b>: a packet of energy E = hν = hc/λ, momentum p = h/λ, zero rest mass, speed c. 620 nm ⇒ E = 2.0 eV; 663 nm ⇒ p = 10⁻²⁷ kg m/s.",
        "<b>Einstein's equation</b>: <b>K<sub>max</sub> = hν − φ₀ = eV₀</b>. One photon gives all its energy to one electron.",
        "Metal with φ₀ = 2.0 eV and light of 400 nm (3.1 eV): K<sub>max</sub> = 1.1 eV, V₀ = 1.1 V.",
        "Threshold: λ₀ = hc/φ₀ = 1240/2.0 = 620 nm; ν₀ = φ₀/h ≈ 4.83 × 10¹⁴ Hz.",
        "Number of photons per second = P/E. A 1 mW beam of 620 nm (3.2 × 10⁻¹⁹ J each) sends about 3.1 × 10¹⁵ photons/s."
      ],
      cards: [
        { t: "Worked: no emission", tag: "numerical", b: "<p>A metal of φ₀ = 4.5 eV under 400 nm light (3.1 eV): hν < φ₀, so <b>no electrons</b> are emitted at any intensity.</p>" }
      ],
      exam: ["Write eV₀ = hν − φ₀ before substituting.", "Use 1240/λ(nm) for photon energy in eV."]
    },
    {
      id: "matter", title: "Matter waves", sub: "Particles behave like waves", icon: "🌀", color: "#FF8A1F",
      quick: [
        "<b>de Broglie</b>: every moving particle has a wavelength <b>λ = h/p = h/(mv)</b>.",
        "In terms of kinetic energy: <b>λ = h/√(2mK)</b>; for a charge q accelerated through V, λ = h/√(2mqV).",
        "Electron through V volts: <b>λ = 1.227/√V nm</b>. 100 V ⇒ 0.123 nm; 400 V ⇒ 0.061 nm.",
        "A 0.1 kg ball at 10 m/s: λ = 6.63 × 10⁻³⁴ m, far too small to notice, so wave nature shows only for tiny particles.",
        "Same kinetic energy: the lighter particle has the longer λ (λ ∝ 1/√m). An electron's λ is about 43 times a proton's.",
        "Electron wavelengths are comparable to atomic spacing, so electrons <b>diffract</b> from crystals; this confirmed matter waves."
      ],
      cards: [
        { t: "Matter wave hook", tag: "hook", b: "<p><b>“Big and fast: tiny λ. Small and slow: noticeable λ.”</b></p>" }
      ],
      exam: ["Choose the form of λ that fits the data given.", "Explain why we don't see wave nature of everyday objects."]
    }
  ],
  flashcards: [
    { k: "Definition", c: "emission", q: "Work function?", a: "Minimum energy needed to remove an electron from a metal surface." },
    { k: "Types", c: "emission", q: "Three ways of electron emission?", a: "Thermionic, field, photoelectric." },
    { k: "Law", c: "laws", q: "Below the threshold frequency…", a: "No photoemission, whatever the intensity." },
    { k: "Law", c: "laws", q: "Photocurrent depends on…", a: "Intensity of light." },
    { k: "Law", c: "laws", q: "Stopping potential depends on…", a: "Frequency (and metal), not intensity." },
    { k: "Law", c: "laws", q: "Time lag in photoemission?", a: "None (instantaneous)." },
    { k: "Idea", c: "wave", q: "Why does wave theory fail?", a: "It predicts no threshold, a time lag and Kmax depending on intensity." },
    { k: "Formula", c: "einstein", q: "Einstein's photoelectric equation?", a: "Kmax = hν − φ₀ = eV₀." },
    { k: "Formula", c: "einstein", q: "Threshold wavelength?", a: "λ₀ = hc/φ₀." },
    { k: "Graph", c: "einstein", q: "Slope of V₀ vs ν graph?", a: "h/e." },
    { k: "Example", c: "einstein", q: "φ₀ = 2 eV, 400 nm light: V₀?", a: "1.1 V." },
    { k: "Formula", c: "photon", q: "Photon energy?", a: "E = hν = hc/λ." },
    { k: "Shortcut", c: "photon", q: "Photon energy in eV for λ in nm?", a: "1240/λ." },
    { k: "Formula", c: "photon", q: "Photon momentum?", a: "p = h/λ." },
    { k: "Formula", c: "debroglie", q: "de Broglie wavelength?", a: "λ = h/p = h/mv." },
    { k: "Formula", c: "debroglie", q: "de Broglie λ from kinetic energy?", a: "h/√(2mK)." },
    { k: "Shortcut", c: "debroglie", q: "Electron through V volts?", a: "λ = 1.227/√V nm." },
    { k: "Fact", c: "debroglie", q: "Why no wave nature for a cricket ball?", a: "λ is far too small (~10⁻³⁴ m)." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A photocell in a lab",
      text: "<p>A metal of work function 2.0 eV is lit by light of wavelength 400 nm.</p>",
      qs: [
        { q: "Find the photon energy and the maximum kinetic energy of the electrons.", m: 2, type: "Einstein", c: "einstein", hint: "1240/λ.", points: [{ p: "E = 1240/400 = 3.1 eV", m: 1, k: ["3.1"] }, { p: "Kmax = 3.1 − 2.0 = 1.1 eV", m: 1, k: ["1.1"] }], structure: ["E, Kmax."], model: "<p>E = 1240/400 = <b>3.1 eV</b>; K<sub>max</sub> = hν − φ₀ = <b>1.1 eV</b>.</p>" },
        { q: "Find the stopping potential and the threshold wavelength.", m: 2, type: "Threshold", c: "einstein", hint: "λ₀ = 1240/φ₀.", points: [{ p: "V₀ = 1.1 V", m: 1, k: ["1.1 v", "1.1"] }, { p: "λ₀ = 1240/2 = 620 nm", m: 1, k: ["620"] }], structure: ["V₀, λ₀."], model: "<p>eV₀ = 1.1 eV ⇒ <b>V₀ = 1.1 V</b>; λ₀ = 1240/2.0 = <b>620 nm</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Turning up the lamp",
      text: "<p><b>Mira</b> doubles the intensity of the light falling on a photocell, keeping the colour the same.</p>",
      qs: [
        { q: "What happens to the photocurrent and the stopping potential?", m: 2, type: "Laws", c: "laws", hint: "Number vs energy.", points: [{ p: "Photocurrent doubles (twice as many photons)", m: 1, k: ["doubles", "increase"] }, { p: "Stopping potential unchanged (same photon energy)", m: 1, k: ["unchanged", "same"] }], structure: ["Two effects."], model: "<p>The <b>photocurrent doubles</b>, because twice as many photons eject twice as many electrons. The <b>stopping potential is unchanged</b>, because each photon still has the same energy hν.</p>" },
        { q: "Why does this contradict the wave picture of light?", m: 1, type: "Wave theory", c: "wave", hint: "Energy ∝ intensity.", points: [{ p: "Wave theory says brighter light gives electrons more energy, so V₀ should rise", m: 1, k: ["more energy", "intensity"] }], structure: ["One line."], model: "<p>Wave theory says energy carried depends on <b>intensity</b>, so brighter light should give each electron more energy and raise V₀, which is <b>not observed</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Counting photons",
      text: "<p>A 1 mW laser pointer emits light of wavelength 620 nm.</p>",
      qs: [
        { q: "Find the energy of one photon in joules and the number of photons emitted per second.", m: 2, type: "Photons", c: "photon", hint: "2 eV.", points: [{ p: "E = 2.0 eV = 3.2 × 10⁻¹⁹ J", m: 1, k: ["3.2 × 10⁻¹⁹"] }, { p: "n = 10⁻³/3.2 × 10⁻¹⁹ ≈ 3.1 × 10¹⁵ per second", m: 1, k: ["3.1 × 10¹⁵", "3.125"] }], structure: ["E, n."], model: "<p>E = 1240/620 = 2.0 eV = <b>3.2 × 10⁻¹⁹ J</b>. n = P/E = 10⁻³/3.2 × 10⁻¹⁹ ≈ <b>3.1 × 10¹⁵ photons/s</b>.</p>" },
        { q: "Find the momentum of one photon.", m: 1, type: "Momentum", c: "photon", hint: "h/λ.", points: [{ p: "p = 6.63 × 10⁻³⁴/6.2 × 10⁻⁷ ≈ 1.07 × 10⁻²⁷ kg m/s", m: 1, k: ["1.07 × 10⁻²⁷", "10⁻²⁷"] }], structure: ["One line."], model: "<p>p = h/λ = 6.63 × 10⁻³⁴/6.2 × 10⁻⁷ ≈ <b>1.07 × 10⁻²⁷ kg m/s</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "An electron microscope",
      text: "<p>Electrons in a microscope are accelerated through 100 V; in a better model, through 400 V.</p>",
      qs: [
        { q: "Find the de Broglie wavelength in each case.", m: 2, type: "de Broglie", c: "debroglie", hint: "1.227/√V nm.", points: [{ p: "100 V: 1.227/10 = 0.123 nm", m: 1, k: ["0.123"] }, { p: "400 V: 1.227/20 ≈ 0.061 nm", m: 1, k: ["0.061"] }], structure: ["Two values."], model: "<p>100 V: λ = 1.227/√100 = <b>0.123 nm</b>. 400 V: λ = 1.227/20 ≈ <b>0.061 nm</b>.</p>" },
        { q: "Why does a higher voltage give a sharper image?", m: 1, type: "Resolution", c: "debroglie", hint: "Smaller λ.", points: [{ p: "Smaller λ resolves finer detail", m: 1, k: ["smaller", "detail", "resolution"] }], structure: ["One line."], model: "<p>A higher voltage gives a <b>smaller wavelength</b>, and a smaller wavelength can <b>resolve finer detail</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Reading a V₀–ν graph",
      text: "<p>A student plots stopping potential against frequency for a metal. The line cuts the ν-axis at 4.83 × 10¹⁴ Hz and passes through (7.25 × 10¹⁴ Hz, 1.0 V).</p>",
      qs: [
        { q: "Find the work function in eV and the value of h from the slope.", m: 3, type: "Graph", c: "einstein", hint: "Slope = h/e.", points: [{ p: "φ₀ = hν₀ ≈ 2.0 eV", m: 1, k: ["2.0", "2 ev"] }, { p: "Slope = 1.0/(2.42 × 10¹⁴) ≈ 4.13 × 10⁻¹⁵ V s", m: 1, k: ["4.13 × 10⁻¹⁵", "2.42"] }, { p: "h = e × slope ≈ 6.6 × 10⁻³⁴ J s", m: 1, k: ["6.6 × 10⁻³⁴", "6.63"] }], structure: ["φ₀, slope, h."], model: "<p>Slope = ΔV₀/Δν = 1.0/(7.25 − 4.83) × 10¹⁴ = 1.0/2.42 × 10¹⁴ ≈ <b>4.13 × 10⁻¹⁵ V s</b> = h/e ⇒ <b>h ≈ 6.6 × 10⁻³⁴ J s</b>.</p><p>φ₀ = hν₀ = 6.63 × 10⁻³⁴ × 4.83 × 10¹⁴ ≈ 3.2 × 10⁻¹⁹ J = <b>2.0 eV</b>.</p>" },
        { q: "How would the graph look for a metal with a larger work function?", m: 1, type: "Graph", c: "einstein", hint: "Same slope.", points: [{ p: "Parallel line (same slope h/e), shifted right (larger ν₀)", m: 1, k: ["parallel", "same slope", "shifted"] }], structure: ["One line."], model: "<p>A <b>parallel line</b> (same slope h/e) shifted to the <b>right</b>, since ν₀ is larger.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "photon", q: "The energy of a photon of wavelength 620 nm is:", o: ["2.0 eV", "3.1 eV", "1.24 eV", "6.2 eV"], a: 0, hint: "1240/620.", why: "<b>2.0 eV</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "laws", q: "The photoelectric current depends on:", o: ["Intensity of light", "Frequency only", "Work function only", "Stopping potential"], a: 0, hint: "Number of photons.", why: "<b>Intensity</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "debroglie", q: "The de Broglie wavelength is:", o: ["h/p", "p/h", "hp", "h/mc²"], a: 0, hint: "Momentum.", why: "<b>h/p</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "einstein", q: "φ₀ = 2.0 eV, light of 3.1 eV. Stopping potential:", o: ["1.1 V", "5.1 V", "2.0 V", "3.1 V"], a: 0, hint: "hν − φ₀.", why: "<b>1.1 V</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "einstein", q: "The slope of the stopping potential vs frequency graph is:", o: ["h/e", "e/h", "h", "φ₀/e"], a: 0, hint: "eV₀ = hν − φ₀.", why: "<b>h/e</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "debroglie", q: "An electron is accelerated through 100 V. Its de Broglie wavelength is about:", o: ["0.123 nm", "1.23 nm", "12.3 nm", "0.0123 nm"], a: 0, hint: "1.227/√V.", why: "<b>0.123 nm</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "debroglie", q: "An electron and a proton have the same kinetic energy. The electron's de Broglie wavelength is:", o: ["Longer", "Shorter", "Equal", "Zero"], a: 0, hint: "λ ∝ 1/√m.", why: "<b>Longer</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "einstein", q: "Threshold wavelength of a metal with φ₀ = 2.48 eV is:", o: ["500 nm", "620 nm", "400 nm", "248 nm"], a: 0, hint: "1240/2.48.", why: "<b>500 nm</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "laws", q: "Stopping potential does not depend on the intensity of light.", r: "Each photon's energy depends only on its frequency.", a: 0, hint: "hν.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "wave", q: "Photoemission starts without any time lag.", r: "Wave theory predicts a time lag at low intensity.", a: 1, hint: "Both true.", why: "Both true, but R does not explain A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "debroglie", q: "A moving cricket ball shows clear wave behaviour.", r: "Every moving particle has a de Broglie wavelength.", a: 3, hint: "λ tiny.", why: "A is false (λ ~10⁻³⁴ m); R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "laws", q: "No electrons are emitted below the threshold frequency, however bright the light.", a: true, hint: "Threshold.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "photon", q: "A photon has a rest mass.", a: false, hint: "Zero.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "einstein", q: "Different metals give V₀–ν lines of the same slope.", a: true, hint: "h/e.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "photon", q: "Match the wavelength with the photon energy.", pairs: [["620 nm", "2.0 eV"], ["400 nm", "3.1 eV"], ["1240 nm", "1.0 eV"], ["310 nm", "4.0 eV"]], hint: "1240/λ.", why: "E = 1240/λ." },
    { id: "q16", t: "match", d: "M", m: 4, c: "laws", q: "Match the change with its effect on the photoelectric effect.", pairs: [["Intensity doubled", "Photocurrent doubles"], ["Frequency raised", "Stopping potential rises"], ["Frequency below ν₀", "No emission"], ["Metal with larger φ₀", "Larger threshold frequency"]], hint: "Laws.", why: "From the laws." },
    { id: "q17", t: "match", d: "M", m: 4, c: "debroglie", q: "Match the formula with what it gives.", pairs: [["hc/λ", "Photon energy"], ["h/λ", "Photon momentum"], ["h/√(2mK)", "de Broglie wavelength"], ["hc/φ₀", "Threshold wavelength"]], hint: "Standard.", why: "Standard results." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "einstein", q: "Kmax = hν − ______.", acc: ["φ₀", "φ0", "phi0", "work function"], hint: "Work function.", why: "<b>φ₀</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "einstein", q: "A metal of φ₀ = 2 eV has threshold wavelength ______ nm.", acc: ["620"], hint: "1240/2.", why: "<b>620</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "debroglie", q: "An electron through 400 V has λ ≈ ______ nm.", acc: ["0.061", "0.0613", "0.06"], hint: "1.227/20.", why: "<b>0.061</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "photon", q: "A 1 mW, 620 nm beam emits about ______ × 10¹⁵ photons per second.", acc: ["3.1", "3.125", "3.13"], hint: "10⁻³/3.2 × 10⁻¹⁹.", why: "<b>3.1</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "emission", q: "Name the minimum energy needed to free an electron from a metal.", acc: ["work function", "threshold energy"], hint: "φ₀.", why: "<b>Work function</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "photon", q: "Who explained the photoelectric effect using photons?", acc: ["einstein", "albert einstein"], hint: "1905.", why: "<b>Einstein</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "wave", q: "State three features of the photoelectric effect that wave theory cannot explain, and how the photon picture explains each.", hint: "Threshold, time lag, Kmax.", why: "", points: [{ p: "Threshold frequency: a photon needs hν ≥ φ₀", m: 1, k: ["threshold"] }, { p: "No time lag: one photon gives its energy at once", m: 1, k: ["time lag", "at once"] }, { p: "Kmax depends on ν not intensity: energy per photon is hν", m: 1, k: ["frequency", "intensity"] }], model: "<p>(1) <b>Threshold frequency</b>: wave theory allows any light to eject electrons eventually; with photons, emission needs hν ≥ φ₀.</p><p>(2) <b>No time lag</b>: wave theory needs time to build up energy; a single photon transfers its energy at once.</p><p>(3) <b>K<sub>max</sub> depends on ν, not intensity</b>: each photon carries hν; intensity only changes the number of photons.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "debroglie", q: "Derive λ = 1.227/√V nm for an electron accelerated through V volts.", hint: "eV = p²/2m.", why: "", points: [{ p: "eV = ½mv² = p²/2m ⇒ p = √(2meV)", m: 1, k: ["√(2mev)"] }, { p: "λ = h/√(2meV)", m: 1, k: ["h/√(2mev)"] }, { p: "Substituting constants: 1.227 × 10⁻⁹/√V m", m: 1, k: ["1.227"] }], model: "<p>Gain in KE: eV = p²/(2m) ⇒ p = √(2meV). So λ = h/p = h/√(2meV).</p><p>With h = 6.63 × 10⁻³⁴, m = 9.11 × 10⁻³¹ kg, e = 1.6 × 10⁻¹⁹ C: λ = 1.227 × 10⁻⁹/√V m = <b>1.227/√V nm</b>.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "einstein", q: "Light of wavelength 400 nm falls on a metal of work function 2.0 eV. Find the photon energy, Kmax, the stopping potential and the threshold frequency.", hint: "1240/λ.", why: "", points: [{ p: "E = 3.1 eV", m: 1, k: ["3.1"] }, { p: "Kmax = 1.1 eV", m: 1, k: ["1.1 ev"] }, { p: "V₀ = 1.1 V", m: 1, k: ["1.1 v"] }, { p: "ν₀ = φ₀/h ≈ 4.83 × 10¹⁴ Hz", m: 1, k: ["4.83 × 10¹⁴", "4.8"] }], model: "<p>E = 1240/400 = <b>3.1 eV</b>; K<sub>max</sub> = 3.1 − 2.0 = <b>1.1 eV</b>; <b>V₀ = 1.1 V</b>; ν₀ = φ₀/h = 3.2 × 10⁻¹⁹/6.63 × 10⁻³⁴ ≈ <b>4.83 × 10¹⁴ Hz</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "laws", q: "Describe (in words) the photocurrent–anode potential graphs for (a) two intensities at the same frequency and (b) two frequencies at the same intensity. Explain each.", hint: "Saturation and stopping potential.", why: "", points: [{ p: "(a) Higher intensity: higher saturation current", m: 1, k: ["saturation"] }, { p: "(a) Same stopping potential (same photon energy)", m: 1, k: ["same stopping"] }, { p: "(b) Higher frequency: larger stopping potential", m: 1, k: ["larger stopping", "higher frequency"] }, { p: "(b) Saturation current about the same (same number of photons)", m: 1, k: ["same saturation", "same number"] }], model: "<p>(a) For two intensities I₂ > I₁ at the same ν: the curve for I₂ reaches a <b>higher saturation current</b> (more photons, more electrons), but both meet the voltage axis at the <b>same stopping potential</b> (same photon energy).</p><p>(b) For two frequencies ν₂ > ν₁ at the same intensity: the ν₂ curve cuts the axis at a <b>larger negative stopping potential</b> (more energetic electrons), while the <b>saturation currents are about equal</b> (similar number of electrons).</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "debroglie", q: "(a) State de Broglie's hypothesis and write λ for a particle of mass m and kinetic energy K. (b) Find λ for an electron accelerated through 100 V and for a 0.1 kg ball moving at 10 m/s, and comment. (c) An electron and a proton have equal kinetic energies; find the ratio of their wavelengths (m_p/m_e ≈ 1836).", hint: "λ = h/√(2mK).", why: "", points: [{ p: "(a) Moving matter has wave nature, λ = h/p", m: 1, k: ["h/p", "wave"] }, { p: "(a) λ = h/√(2mK)", m: 1, k: ["h/√(2mk)"] }, { p: "(b) Electron: 0.123 nm", m: 1, k: ["0.123"] }, { p: "(b) Ball: 6.63 × 10⁻³⁴ m, far too small to observe", m: 1, k: ["6.63 × 10⁻³⁴", "too small"] }, { p: "(c) λ_e/λ_p = √(m_p/m_e)", m: 1, k: ["√(m_p/m_e)"] }, { p: "(c) ≈ 43", m: 1, k: ["43", "42.8"] }], model: "<p>(a) De Broglie proposed that moving particles have an associated wave of wavelength <b>λ = h/p</b>. With K = p²/2m: <b>λ = h/√(2mK)</b>.</p><p>(b) Electron through 100 V: λ = 1.227/√100 = <b>0.123 nm</b>, comparable to atomic spacing, so it can diffract. Ball: λ = 6.63 × 10⁻³⁴/(0.1 × 10) = <b>6.63 × 10⁻³⁴ m</b>, far too small to detect.</p><p>(c) For equal K, λ ∝ 1/√m ⇒ λ<sub>e</sub>/λ<sub>p</sub> = √(m<sub>p</sub>/m<sub>e</sub>) = √1836 ≈ <b>43</b>.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "laws", q: "Automatic doors and burglar alarms use photocells because:", o: ["Breaking the light beam stops the photocurrent", "Light heats the cell", "They store charge", "They emit X-rays"], a: 0, hint: "Current ∝ light.", why: "<b>Photocurrent stops</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "debroglie", q: "Electron microscopes resolve much finer detail than light microscopes because:", o: ["Electron wavelengths are much shorter", "Electrons are faster than light", "Electrons are charged", "They use lenses of glass"], a: 0, hint: "λ small.", why: "<b>Shorter λ</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "einstein", passage: "Red light (700 nm, 1.77 eV) shines on a metal of work function 2.0 eV.", q: "Electrons are:", o: ["Not emitted", "Emitted with 0.23 eV", "Emitted with 3.77 eV", "Emitted after a delay"], a: 0, hint: "hν < φ₀.", why: "<b>Not emitted</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "einstein", passage: "The red light is made ten times brighter.", q: "Now electrons are:", o: ["Still not emitted", "Emitted", "Emitted slowly", "Emitted with more energy"], a: 0, hint: "Threshold.", why: "<b>Still not emitted</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "einstein", passage: "The red light is replaced by violet light (400 nm).", q: "The maximum kinetic energy of the electrons is:", o: ["1.1 eV", "3.1 eV", "0 eV", "2.0 eV"], a: 0, hint: "3.1 − 2.0.", why: "<b>1.1 eV</b>." }
  ],
  find: {
    mcq: [
      { s: "Minimum energy to free an electron from a metal.", o: ["Work function", "Stopping potential", "Threshold wavelength", "de Broglie wavelength"], a: 0, c: "emission", d: "E", why: "<b>Work function</b>." },
      { s: "Electrons boil off a heated filament.", o: ["Thermionic emission", "Photoemission", "Field emission", "Diffraction"], a: 0, c: "emission", d: "M", why: "<b>Thermionic</b>." },
      { s: "Brighter light: more current, same V₀.", o: ["Photoelectric laws", "de Broglie", "Work function", "Bohr"], a: 0, c: "laws", d: "E", why: "<b>Laws</b>." },
      { s: "Red light never ejects electrons from this metal, however bright.", o: ["Threshold frequency", "Saturation current", "de Broglie", "Thermionic"], a: 0, c: "laws", d: "M", why: "<b>Threshold</b>." },
      { s: "Electrons leave the instant light falls.", o: ["No time lag", "Work function", "de Broglie", "Saturation"], a: 0, c: "laws", d: "C", why: "<b>No time lag</b>." },
      { s: "Predicts energy builds up over time with dim light.", o: ["Wave theory (which fails)", "Photon theory", "de Broglie", "Bohr"], a: 0, c: "wave", d: "M", why: "<b>Wave theory</b>." },
      { s: "Predicts Kmax should rise with intensity.", o: ["Wave theory (which fails)", "Einstein's equation", "Photon momentum", "de Broglie"], a: 0, c: "wave", d: "C", why: "<b>Wave theory</b>." },
      { s: "Kmax = hν − φ₀.", o: ["Einstein's photoelectric equation", "de Broglie", "Bohr", "Snell"], a: 0, c: "einstein", d: "E", why: "<b>Einstein</b>." },
      { s: "Slope h/e of a V₀–ν line.", o: ["Einstein's equation", "de Broglie", "Work function only", "Thermionic"], a: 0, c: "einstein", d: "M", why: "<b>Einstein</b>." },
      { s: "λ₀ = hc/φ₀.", o: ["Threshold wavelength", "de Broglie", "Photon momentum", "Stopping potential"], a: 0, c: "einstein", d: "C", why: "<b>Threshold λ</b>." },
      { s: "E = hc/λ, 1240/λ eV.", o: ["Photon energy", "de Broglie", "Work function", "Saturation"], a: 0, c: "photon", d: "E", why: "<b>Photon</b>." },
      { s: "p = h/λ for light.", o: ["Photon momentum", "Work function", "de Broglie of electron", "Saturation"], a: 0, c: "photon", d: "M", why: "<b>Photon momentum</b>." },
      { s: "λ = h/mv.", o: ["de Broglie wavelength", "Photon energy", "Work function", "Threshold"], a: 0, c: "debroglie", d: "E", why: "<b>de Broglie</b>." },
      { s: "1.227/√V nm.", o: ["Electron de Broglie wavelength", "Photon energy", "Stopping potential", "Threshold"], a: 0, c: "debroglie", d: "M", why: "<b>de Broglie</b>." },
      { s: "Electron beams diffract from a crystal.", o: ["Wave nature of matter", "Photoelectric effect", "Thermionic emission", "Work function"], a: 0, c: "debroglie", d: "M", why: "<b>Matter waves</b>." },
      { s: "Electron's λ is about 43 times a proton's at equal K.", o: ["λ ∝ 1/√m (de Broglie)", "Photon energy", "Einstein", "Thermionic"], a: 0, c: "debroglie", d: "C", why: "<b>de Broglie</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["φ₀.", "Electron emission and work function", "emission"], ["Current ∝ intensity.", "Experimental laws of the photoelectric effect", "laws"], ["Predicts a time lag.", "Why wave theory fails", "wave"], ["eV₀ = hν − φ₀.", "Einstein's photoelectric equation", "einstein"], ["p = h/λ for light.", "Photons: energy and momentum", "photon"], ["λ = h/mv.", "de Broglie wavelength", "debroglie"]] }
    ],
    wrong: [
      { stmts: ["Photocurrent ∝ intensity.", "V₀ rises with intensity.", "Below ν₀ there is no emission.", "There is no time lag."], a: 1, c: "laws", why: "V₀ is <b>independent</b> of intensity." },
      { stmts: ["E = 1240/λ eV.", "Photons have zero rest mass.", "Photon momentum = hλ.", "Kmax = hν − φ₀."], a: 2, c: "photon", why: "p = <b>h/λ</b>." },
      { stmts: ["λ = h/p.", "Electron through 100 V: 0.123 nm.", "Heavier particles at the same K have longer λ.", "λ = h/√(2mK)."], a: 2, c: "debroglie", why: "Heavier ⇒ <b>shorter</b> λ." }
    ],
    para: [
      { target: "Einstein's photoelectric equation", c: "einstein", sents: ["Violet light fell on a metal plate.", "The fastest electrons had energy equal to the photon energy minus the metal's work function.", "The plate was polished.", "The lab had blinds."], a: 1, why: "<b>Einstein</b>." },
      { target: "de Broglie wavelength", c: "debroglie", sents: ["A beam of electrons was fired at a thin crystal.", "A diffraction pattern appeared because each electron behaved like a wave of length h/p.", "The screen glowed green.", "It was a new machine."], a: 1, why: "<b>de Broglie</b>." },
      { target: "Experimental laws of the photoelectric effect", c: "laws", sents: ["Mira made her lamp brighter.", "The photocell's current doubled but the stopping voltage stayed the same.", "The lamp was white.", "She wrote neatly."], a: 1, why: "<b>Laws</b>." }
    ],
    explain: [
      { s: "Bright red light ejects no electrons, but dim violet light does.", o: ["Photon energy depends on frequency, not intensity", "Red light is weaker", "Violet light is louder", "Metals absorb red"], a: 0, c: "einstein", why: "<b>hν vs φ₀</b>." },
      { s: "We never notice the wave nature of a football.", o: ["Its λ = h/mv is far too small", "It has no momentum", "Waves need light", "It is neutral"], a: 0, c: "debroglie", why: "<b>Tiny λ</b>." },
      { s: "All metals give V₀–ν lines of equal slope.", o: ["Slope is h/e, a universal constant ratio", "Work functions are equal", "Intensity is equal", "ν₀ is equal"], a: 0, c: "einstein", why: "<b>h/e</b>." },
      { s: "The photocurrent stops when a reverse potential V₀ is applied.", o: ["Even the fastest electrons (eV₀ = Kmax) are turned back", "Light switches off", "Work function rises", "Photons stop"], a: 0, c: "laws", why: "<b>eV₀ = Kmax</b>." }
    ]
  }
});
