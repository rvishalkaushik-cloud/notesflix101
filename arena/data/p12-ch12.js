/* Revision Arena · Class XII Physics · Chapter 12 · Atoms (rationalised syllabus). Original examples; E_n = −13.6/n² eV, hc = 1240 eV nm, ke² = 1.44 eV nm. */
NFArena.register({
  id: "p12-ch12", cls: "XII", subject: "Physics", unit: "Chapter", num: "12",
  title: "Atoms",
  tagline: "Alpha-particle scattering and the nuclear model, Bohr's model of hydrogen, energy levels, and the hydrogen spectrum.",
  notesLink: "../#p12-ch12",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Physics hard: about 4 pages. Rutherford and Bohr results, orbit formulas and the spectral series table, solved numericals (incl. a 5-mark derivation), MCQs and practice. Free to view, print and download as PDF.", url:"print/p12-ch12-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: Bohr derivations, energy level diagrams, spectral line wavelengths, closest approach, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/p12-ch12-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    scatter: { n: "Alpha-particle scattering", s: "rutherford" },
    closest: { n: "Closest approach and impact parameter", s: "rutherford" },
    failure: { n: "Limitations of Rutherford's model", s: "bohr" },
    bohr: { n: "Bohr's postulates", s: "bohr" },
    levels: { n: "Radii, speeds and energy levels", s: "bohr" },
    spectrum: { n: "Hydrogen spectrum and series", s: "spectrum" },
    debroglie: { n: "de Broglie explanation of quantisation", s: "spectrum" }
  },
  overview: {
    text: "<b>Rutherford's alpha-scattering</b> experiment showed that most of an atom is empty, with its positive charge and mass packed into a tiny <b>nucleus</b>. The nuclear model could not explain atomic stability or line spectra. <b>Bohr</b> proposed stationary orbits with angular momentum mvr = nh/2π, and photons emitted when an electron jumps between levels: hν = E<sub>i</sub> − E<sub>f</sub>. For hydrogen, <b>E<sub>n</sub> = −13.6/n² eV</b> and <b>r<sub>n</sub> = 0.53n² Å</b>, which explains the <b>Lyman, Balmer and Paschen</b> series.",
    points: [
      "Most alphas pass straight; very few bounce back ⇒ tiny, dense, positive nucleus.",
      "Closest approach: r₀ = 2kZe²/K.",
      "Bohr: mvr = nh/2π; r_n ∝ n²; v_n ∝ 1/n; E_n = −13.6/n² eV.",
      "1/λ = R(1/n_f² − 1/n_i²); Lyman to n = 1 (UV), Balmer to n = 2 (visible), Paschen to n = 3 (IR)."
    ],
    map: {
      center: "Atoms",
      branches: [
        { t: "Rutherford", c: ["Gold foil", "Tiny nucleus", "Closest approach", "Impact parameter"] },
        { t: "Problems", c: ["Electron should spiral in", "Continuous spectrum predicted"] },
        { t: "Bohr", c: ["Stationary orbits", "mvr = nh/2π", "hν = ΔE", "−13.6/n² eV"] },
        { t: "Spectrum", c: ["Lyman (UV)", "Balmer (visible)", "Paschen (IR)", "n(n − 1)/2 lines"] }
      ]
    }
  },
  sections: [
    {
      id: "rutherford", title: "Rutherford's nuclear model", sub: "Alpha particles and gold foil", icon: "🎯", color: "#2F6BFF",
      quick: [
        "Alpha particles were fired at thin gold foil. <b>Most passed straight through</b>; a few deflected; about 1 in 8000 turned back by more than 90°.",
        "Conclusion: the atom is mostly <b>empty space</b>; all positive charge and nearly all mass are in a tiny <b>nucleus</b> (~10⁻¹⁵ m) inside an atom of ~10⁻¹⁰ m.",
        "Electrons revolve round the nucleus, held by electrostatic attraction (planetary model).",
        "<b>Distance of closest approach</b> (head-on): K = 2kZe²/r₀ ⇒ r₀ = 2kZe²/K. For a 7.7 MeV alpha and gold (Z = 79): r₀ ≈ 3 × 10⁻¹⁴ m.",
        "<b>Impact parameter</b> b: perpendicular distance of the alpha's initial path from the nucleus. Small b ⇒ large scattering angle; b = 0 ⇒ bounces straight back.",
        "The nucleus must be smaller than r₀, which gave an upper limit on its size."
      ],
      cards: [
        { t: "Football hook", tag: "hook", b: "<p><b>“A fly in a stadium.”</b> The nucleus is as small in the atom as a fly in a football stadium.</p>" }
      ],
      exam: ["State observations and conclusions separately.", "Use ke² = 1.44 eV nm for quick sums."]
    },
    {
      id: "bohr", title: "Bohr's model of hydrogen", sub: "Quantised orbits", icon: "⚛️", color: "#12B5A6",
      quick: [
        "<b>Rutherford's model fails</b>: an orbiting electron accelerates, should radiate energy, spiral into the nucleus, and give a <b>continuous</b> spectrum.",
        "<b>Bohr's postulates</b>: (1) electrons move in certain <b>stationary orbits</b> without radiating; (2) <b>mvr = nh/2π</b>; (3) a photon is emitted or absorbed when an electron jumps: <b>hν = E<sub>i</sub> − E<sub>f</sub></b>.",
        "Radius <b>r<sub>n</sub> = 0.53n² Å</b>: r₃/r₁ = 9. Speed v<sub>n</sub> ≈ 2.2 × 10⁶/n m/s.",
        "Energy <b>E<sub>n</sub> = −13.6/n² eV</b>: E₁ = −13.6 eV, E₂ = −3.4 eV, E₃ = −1.51 eV, E₄ = −0.85 eV.",
        "Negative energy means the electron is <b>bound</b>. Ionisation energy from the ground state = 13.6 eV; from n = 2 it is 3.4 eV.",
        "KE = −E and PE = 2E: in the ground state KE = 13.6 eV, PE = −27.2 eV."
      ],
      cards: [
        { t: "Square hook", tag: "hook", b: "<p><b>“Radius grows as n², energy shrinks as 1/n².”</b></p>" }
      ],
      exam: ["Write all three postulates.", "Show energy as negative with the reason."]
    },
    {
      id: "spectrum", title: "The hydrogen spectrum", sub: "Lines from jumps", icon: "🌈", color: "#FF8A1F",
      quick: [
        "Photon from a jump: ΔE = E<sub>i</sub> − E<sub>f</sub>, λ (nm) = 1240/ΔE (eV). <b>Rydberg</b>: 1/λ = R(1/n<sub>f</sub>² − 1/n<sub>i</sub>²), R ≈ 1.097 × 10⁷ m⁻¹.",
        "<b>Lyman</b> (to n = 1, UV): 2 → 1 gives 10.2 eV, λ ≈ 122 nm. Series limit (∞ → 1): 91.2 nm.",
        "<b>Balmer</b> (to n = 2, visible): 3 → 2 gives 1.89 eV, λ ≈ 656 nm (red Hα); 4 → 2 gives 2.55 eV, λ ≈ 486 nm.",
        "<b>Paschen</b> (to n = 3, infrared): 4 → 3 gives 0.66 eV, λ ≈ 1.88 μm. Brackett (n = 4) and Pfund (n = 5) lie further in the IR.",
        "From level n, the number of possible spectral lines = <b>n(n − 1)/2</b>: n = 4 gives 6 lines.",
        "<b>de Broglie's view</b>: a stationary orbit holds a whole number of electron waves, 2πr = nλ, which gives mvr = nh/2π."
      ],
      cards: [
        { t: "Series hook", tag: "hook", b: "<p><b>“Lyman Ultraviolet, Balmer Bright, Paschen's in the dark (IR).”</b></p>" }
      ],
      exam: ["Name the series and region for each transition.", "Shortest λ in a series is its series limit (from ∞)."]
    }
  ],
  flashcards: [
    { k: "Observation", c: "scatter", q: "What did most alpha particles do in gold foil?", a: "Passed straight through." },
    { k: "Conclusion", c: "scatter", q: "Why did a few alphas bounce back?", a: "A tiny, dense, positive nucleus repelled them." },
    { k: "Size", c: "scatter", q: "Order of size of a nucleus?", a: "~10⁻¹⁵ m (fm)." },
    { k: "Formula", c: "closest", q: "Distance of closest approach?", a: "r₀ = 2kZe²/K." },
    { k: "Definition", c: "closest", q: "Impact parameter?", a: "Perpendicular distance of the initial path from the nucleus." },
    { k: "Rule", c: "closest", q: "Small impact parameter gives…", a: "Large scattering angle." },
    { k: "Problem", c: "failure", q: "Why does Rutherford's model fail?", a: "Accelerating electron should radiate and spiral in; predicts continuous spectrum." },
    { k: "Postulate", c: "bohr", q: "Bohr's quantisation condition?", a: "mvr = nh/2π." },
    { k: "Postulate", c: "bohr", q: "Frequency condition?", a: "hν = E_i − E_f." },
    { k: "Formula", c: "levels", q: "Energy of nth level of hydrogen?", a: "−13.6/n² eV." },
    { k: "Formula", c: "levels", q: "Radius of nth orbit?", a: "0.53n² Å." },
    { k: "Example", c: "levels", q: "Ionisation energy of hydrogen?", a: "13.6 eV." },
    { k: "Rule", c: "levels", q: "KE and PE in terms of total energy E?", a: "KE = −E, PE = 2E." },
    { k: "Series", c: "spectrum", q: "Balmer series ends on…", a: "n = 2 (visible)." },
    { k: "Series", c: "spectrum", q: "Lyman series lies in…", a: "Ultraviolet (ends on n = 1)." },
    { k: "Example", c: "spectrum", q: "Wavelength of 3 → 2 line?", a: "≈ 656 nm (red)." },
    { k: "Formula", c: "spectrum", q: "Number of lines from level n?", a: "n(n − 1)/2." },
    { k: "Idea", c: "debroglie", q: "de Broglie condition for orbits?", a: "2πr = nλ." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Gold foil results",
      text: "<p>In a scattering experiment, alpha particles hit a thin gold foil. A detector counts most of them straight ahead, a few at small angles, and a very few bouncing back.</p>",
      qs: [
        { q: "What does each observation tell us about the atom?", m: 3, type: "Scattering", c: "scatter", hint: "Empty, small, dense.", points: [{ p: "Most pass straight: atom is mostly empty space", m: 1, k: ["empty"] }, { p: "Small deflections: positive charge is concentrated", m: 1, k: ["concentrated", "positive"] }, { p: "Very few back: tiny, massive nucleus", m: 1, k: ["tiny", "nucleus", "massive"] }], structure: ["Three conclusions."], model: "<p>Most pass straight: the atom is <b>mostly empty space</b>. Some deflect: the <b>positive charge is concentrated</b>. A very few bounce back: the charge and mass sit in a <b>tiny, dense nucleus</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Hydrogen energy ladder",
      text: "<p>A student draws the first four energy levels of hydrogen.</p>",
      qs: [
        { q: "Write the energies of n = 1 to 4.", m: 2, type: "Levels", c: "levels", hint: "−13.6/n².", points: [{ p: "−13.6, −3.4 eV", m: 1, k: ["−13.6", "−3.4", "-3.4"] }, { p: "−1.51, −0.85 eV", m: 1, k: ["−1.51", "−0.85", "-1.51"] }], structure: ["Four values."], model: "<p>E₁ = <b>−13.6 eV</b>, E₂ = <b>−3.4 eV</b>, E₃ = <b>−1.51 eV</b>, E₄ = <b>−0.85 eV</b>.</p>" },
        { q: "How much energy is needed to ionise an electron already in n = 2?", m: 1, type: "Ionisation", c: "levels", hint: "0 − E₂.", points: [{ p: "3.4 eV", m: 1, k: ["3.4"] }], structure: ["One line."], model: "<p>0 − (−3.4) = <b>3.4 eV</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "The red line of hydrogen",
      text: "<p>A hydrogen discharge tube glows red. The red light comes from electrons falling from n = 3 to n = 2.</p>",
      qs: [
        { q: "Find the photon energy and wavelength, and name the series.", m: 3, type: "Spectrum", c: "spectrum", hint: "ΔE, 1240/ΔE.", points: [{ p: "ΔE = −1.51 − (−3.4) = 1.89 eV", m: 1, k: ["1.89"] }, { p: "λ = 1240/1.89 ≈ 656 nm", m: 1, k: ["656"] }, { p: "Balmer series (visible)", m: 1, k: ["balmer"] }], structure: ["ΔE, λ, series."], model: "<p>ΔE = E₃ − E₂ = −1.51 + 3.4 = <b>1.89 eV</b>; λ = 1240/1.89 ≈ <b>656 nm</b>; it ends on n = 2, so it is in the <b>Balmer series</b> (visible red).</p>" },
        { q: "How many different lines can atoms excited to n = 4 emit?", m: 1, type: "Lines", c: "spectrum", hint: "n(n − 1)/2.", points: [{ p: "4 × 3/2 = 6", m: 1, k: ["6"] }], structure: ["One line."], model: "<p>n(n − 1)/2 = 4 × 3/2 = <b>6 lines</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "How close can an alpha get?",
      text: "<p>A 7.7 MeV alpha particle heads straight at a gold nucleus (Z = 79). Use ke² = 1.44 eV nm.</p>",
      qs: [
        { q: "Find the distance of closest approach.", m: 2, type: "Closest approach", c: "closest", hint: "r₀ = 2kZe²/K.", points: [{ p: "r₀ = 2 × 79 × 1.44 eV nm/7.7 × 10⁶ eV", m: 1, k: ["2 × 79", "1.44"] }, { p: "≈ 2.95 × 10⁻⁵ nm ≈ 3 × 10⁻¹⁴ m", m: 1, k: ["3 × 10⁻¹⁴", "2.95"] }], structure: ["Formula, value."], model: "<p>At closest approach all KE becomes PE: K = k(2e)(Ze)/r₀ ⇒ r₀ = 2Z(ke²)/K = 2 × 79 × 1.44/7.7 × 10⁶ nm ≈ 2.95 × 10⁻⁵ nm ≈ <b>3 × 10⁻¹⁴ m</b>.</p>" },
        { q: "What does this tell us about the size of the gold nucleus?", m: 1, type: "Meaning", c: "closest", hint: "Upper limit.", points: [{ p: "The nucleus must be smaller than about 3 × 10⁻¹⁴ m", m: 1, k: ["smaller", "upper limit"] }], structure: ["One line."], model: "<p>The alpha never touches the nucleus, so its radius is <b>less than about 3 × 10⁻¹⁴ m</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Why atoms don't collapse",
      text: "<p>A student argues: “An electron circling a nucleus is accelerating, so it must radiate and fall in. Atoms should collapse.”</p>",
      qs: [
        { q: "Which model has this problem, and what else does it predict wrongly?", m: 2, type: "Limitation", c: "failure", hint: "Spectrum.", points: [{ p: "Rutherford's model", m: 1, k: ["rutherford"] }, { p: "It predicts a continuous spectrum, but hydrogen shows lines", m: 1, k: ["continuous", "line"] }], structure: ["Model, prediction."], model: "<p>This is the flaw of <b>Rutherford's model</b>. It also predicts a <b>continuous spectrum</b>, while atoms actually emit <b>sharp lines</b>.</p>" },
        { q: "How do Bohr's postulates and de Broglie's idea solve the problem?", m: 3, type: "Bohr", c: "debroglie", hint: "Stationary orbits, 2πr = nλ.", points: [{ p: "Bohr: stationary orbits where electrons do not radiate", m: 1, k: ["stationary", "do not radiate"] }, { p: "Radiation only on jumps: hν = Ei − Ef gives lines", m: 1, k: ["hν", "jump"] }, { p: "de Broglie: orbit fits whole waves, 2πr = nλ ⇒ mvr = nh/2π", m: 1, k: ["2πr = nλ", "standing"] }], structure: ["Postulate, lines, waves."], model: "<p>Bohr said electrons occupy <b>stationary orbits</b> in which they <b>do not radiate</b>. Energy is emitted only when an electron <b>jumps</b>, as a photon of hν = E<sub>i</sub> − E<sub>f</sub>, giving discrete lines.</p><p>De Broglie explained why: an orbit is allowed only if a <b>whole number of electron waves</b> fits round it, 2πr = nλ = nh/mv ⇒ <b>mvr = nh/2π</b>.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "scatter", q: "In Rutherford's experiment, most alpha particles:", o: ["Passed straight through", "Bounced back", "Were absorbed", "Turned by 90°"], a: 0, hint: "Empty space.", why: "<b>Passed straight</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "levels", q: "The ground-state energy of hydrogen is:", o: ["−13.6 eV", "−3.4 eV", "+13.6 eV", "0"], a: 0, hint: "n = 1.", why: "<b>−13.6 eV</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "spectrum", q: "The Balmer series lies in the:", o: ["Visible region", "Ultraviolet", "Infrared", "X-ray region"], a: 0, hint: "Ends on n = 2.", why: "<b>Visible</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "levels", q: "The radius of the third Bohr orbit compared with the first is:", o: ["9 times", "3 times", "1/9", "27 times"], a: 0, hint: "n².", why: "<b>9 times</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "spectrum", q: "The photon emitted in the 2 → 1 transition has energy:", o: ["10.2 eV", "13.6 eV", "3.4 eV", "1.89 eV"], a: 0, hint: "13.6 − 3.4.", why: "<b>10.2 eV</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "spectrum", q: "Atoms excited to n = 5 can emit how many different lines?", o: ["10", "5", "4", "15"], a: 0, hint: "5 × 4/2.", why: "<b>10</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "levels", q: "The kinetic energy of the electron in hydrogen's ground state is:", o: ["13.6 eV", "−13.6 eV", "27.2 eV", "−27.2 eV"], a: 0, hint: "KE = −E.", why: "<b>13.6 eV</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "closest", q: "For an alpha particle aimed head-on (impact parameter zero) at a nucleus, the scattering angle is:", o: ["180°", "90°", "0°", "45°"], a: 0, hint: "Bounces back.", why: "<b>180°</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "levels", q: "The total energy of an electron in a hydrogen atom is negative.", r: "The electron is bound to the nucleus.", a: 0, hint: "Bound state.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "failure", q: "Rutherford's model cannot explain the stability of atoms.", r: "An accelerating charge radiates energy.", a: 0, hint: "Spiral in.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "spectrum", q: "The Lyman series lies in the visible region.", r: "Lyman lines end on the n = 1 level.", a: 3, hint: "UV.", why: "A is false (UV); R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "bohr", q: "In Bohr's stationary orbits, the electron does not radiate.", a: true, hint: "Postulate.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "scatter", q: "The nucleus occupies most of the atom's volume.", a: false, hint: "Tiny.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "spectrum", q: "The 3 → 2 transition gives red light of about 656 nm.", a: true, hint: "Hα.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "spectrum", q: "Match the series with the final level and region.", pairs: [["Lyman", "n = 1, ultraviolet"], ["Balmer", "n = 2, visible"], ["Paschen", "n = 3, infrared"], ["Brackett", "n = 4, infrared"]], hint: "Final level.", why: "Standard series." },
    { id: "q16", t: "match", d: "M", m: 4, c: "levels", q: "Match the level with its energy.", pairs: [["n = 1", "−13.6 eV"], ["n = 2", "−3.4 eV"], ["n = 3", "−1.51 eV"], ["n = 4", "−0.85 eV"]], hint: "−13.6/n².", why: "Computed." },
    { id: "q17", t: "match", d: "M", m: 4, c: "spectrum", q: "Match the transition with its wavelength.", pairs: [["2 → 1", "≈ 122 nm"], ["3 → 2", "≈ 656 nm"], ["4 → 2", "≈ 486 nm"], ["4 → 3", "≈ 1880 nm"]], hint: "1240/ΔE.", why: "Computed." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "bohr", q: "Bohr's condition: mvr = n h / ______.", acc: ["2π", "2pi"], hint: "ħ.", why: "<b>2π</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "levels", q: "Ionisation energy from n = 2 of hydrogen is ______ eV.", acc: ["3.4"], hint: "13.6/4.", why: "<b>3.4</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "spectrum", q: "The Lyman series limit (∞ → 1) is about ______ nm.", acc: ["91.2", "91"], hint: "1240/13.6.", why: "<b>91.2</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "levels", q: "The potential energy of the electron in the ground state is ______ eV.", acc: ["−27.2", "-27.2"], hint: "2E.", why: "<b>−27.2</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "scatter", q: "Which metal foil did Geiger and Marsden use for alpha scattering?", acc: ["gold"], hint: "Very thin, heavy.", why: "<b>Gold</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "closest", q: "Define impact parameter.", acc: ["perpendicular distance of the initial velocity from the nucleus", "perpendicular distance", "perpendicular distance from the nucleus"], hint: "Aim offset.", why: "<b>Perpendicular distance of the alpha's initial path from the nucleus</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "bohr", q: "State Bohr's three postulates for the hydrogen atom.", hint: "Orbits, quantisation, frequency.", why: "", points: [{ p: "Electrons revolve in certain stationary orbits without radiating", m: 1, k: ["stationary", "without radiating"] }, { p: "Angular momentum mvr = nh/2π", m: 1, k: ["nh/2π"] }, { p: "Photon emitted/absorbed on a jump: hν = E_i − E_f", m: 1, k: ["hν = e"] }], model: "<p>(1) The electron revolves only in certain <b>stationary orbits</b> in which it <b>does not radiate</b> energy.</p><p>(2) In these orbits its angular momentum is quantised: <b>mvr = nh/2π</b>.</p><p>(3) When it jumps from a higher to a lower orbit it emits a photon of energy <b>hν = E<sub>i</sub> − E<sub>f</sub></b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "spectrum", q: "Find the wavelength of the photon emitted when an electron falls from n = 4 to n = 2 in hydrogen, and name the series and region.", hint: "E₄ − E₂.", why: "", points: [{ p: "ΔE = −0.85 − (−3.4) = 2.55 eV", m: 1, k: ["2.55"] }, { p: "λ = 1240/2.55 ≈ 486 nm", m: 1, k: ["486"] }, { p: "Balmer series, visible (blue-green)", m: 1, k: ["balmer", "visible"] }], model: "<p>ΔE = E₄ − E₂ = −0.85 + 3.4 = <b>2.55 eV</b>; λ = 1240/2.55 ≈ <b>486 nm</b>; <b>Balmer series</b>, visible (blue-green).</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "closest", q: "A 7.7 MeV alpha particle approaches a gold nucleus (Z = 79) head-on. Derive and evaluate the distance of closest approach, and explain what it shows. (ke² = 1.44 eV nm)", hint: "K = PE.", why: "", points: [{ p: "At closest approach KE = PE", m: 1, k: ["ke = pe", "all ke"] }, { p: "K = k(2e)(Ze)/r₀ ⇒ r₀ = 2kZe²/K", m: 1, k: ["2kze²/k"] }, { p: "r₀ ≈ 3 × 10⁻¹⁴ m", m: 1, k: ["3 × 10⁻¹⁴"] }, { p: "Nucleus is smaller than this", m: 1, k: ["smaller"] }], model: "<p>The alpha stops momentarily where all its kinetic energy has become electrostatic potential energy: K = k(2e)(Ze)/r₀ ⇒ <b>r₀ = 2kZe²/K</b>.</p><p>r₀ = 2 × 79 × 1.44 eV nm/7.7 × 10⁶ eV ≈ 2.95 × 10⁻⁵ nm ≈ <b>3 × 10⁻¹⁴ m</b>.</p><p>So the gold nucleus has a radius <b>less than about 3 × 10⁻¹⁴ m</b>, very small compared with the atom (~10⁻¹⁰ m).</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "levels", q: "Using Bohr's model, show that the radius of the nth orbit is proportional to n², and state the speed and energy dependence on n.", hint: "Combine mv²/r = ke²/r² and mvr = nh/2π.", why: "", points: [{ p: "mv²/r = ke²/r²", m: 1, k: ["mv²/r"] }, { p: "mvr = nh/2π ⇒ v = nh/(2πmr)", m: 1, k: ["nh/2π"] }, { p: "r = n²h²/(4π²mke²) ∝ n²", m: 1, k: ["n²"] }, { p: "v ∝ 1/n; E ∝ −1/n²", m: 1, k: ["1/n", "1/n²"] }], model: "<p>Centripetal force from Coulomb attraction: mv²/r = ke²/r² … (1). Bohr: mvr = nh/2π ⇒ v = nh/(2πmr) … (2).</p><p>Put (2) in (1): m(n²h²/4π²m²r²) = ke²/r ⇒ <b>r = n²h²/(4π²mke²) ∝ n²</b> (r₁ = 0.53 Å).</p><p>Then v = 2πke²/(nh) ⇒ <b>v ∝ 1/n</b>, and E = −ke²/(2r) ⇒ <b>E ∝ −1/n²</b> (−13.6/n² eV).</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "spectrum", q: "(a) Draw (describe) the energy-level diagram of hydrogen for n = 1 to 4 and show the Lyman, Balmer and Paschen transitions. (b) Find the wavelengths of the first line of the Lyman series and of the Balmer series. (c) Find the shortest wavelength of the Balmer series. (d) Explain why the hydrogen spectrum is a line spectrum.", hint: "1240/ΔE.", why: "", points: [{ p: "(a) Levels −13.6, −3.4, −1.51, −0.85 eV; arrows to n = 1 (Lyman), 2 (Balmer), 3 (Paschen)", m: 1, k: ["−13.6", "lyman", "balmer"] }, { p: "(b) Lyman 2 → 1: 10.2 eV ⇒ ≈ 122 nm", m: 1, k: ["122", "10.2"] }, { p: "(b) Balmer 3 → 2: 1.89 eV ⇒ ≈ 656 nm", m: 1, k: ["656"] }, { p: "(c) Balmer limit ∞ → 2: 3.4 eV", m: 1, k: ["3.4 ev"] }, { p: "(c) λ = 1240/3.4 ≈ 365 nm", m: 1, k: ["365"] }, { p: "(d) Only discrete energy levels ⇒ only definite photon energies", m: 1, k: ["discrete", "definite"] }], model: "<p>(a) Horizontal levels at −13.6 (n = 1), −3.4 (n = 2), −1.51 (n = 3) and −0.85 eV (n = 4), with 0 eV at the top. Downward arrows ending on n = 1 form the <b>Lyman</b> series, on n = 2 the <b>Balmer</b> series, and on n = 3 the <b>Paschen</b> series.</p><p>(b) First Lyman line, 2 → 1: ΔE = 10.2 eV ⇒ λ = 1240/10.2 ≈ <b>122 nm</b> (UV). First Balmer line, 3 → 2: ΔE = 1.89 eV ⇒ λ ≈ <b>656 nm</b> (red).</p><p>(c) The shortest Balmer line is the series limit ∞ → 2: ΔE = 3.4 eV ⇒ λ = 1240/3.4 ≈ <b>365 nm</b>.</p><p>(d) The electron can have only <b>discrete energies</b>, so jumps release photons of only <b>definite energies</b> and wavelengths: a <b>line spectrum</b>.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "spectrum", q: "Astronomers identify hydrogen in distant stars mainly by:", o: ["Its characteristic spectral lines", "Its colour alone", "Its mass", "Its temperature"], a: 0, hint: "Fingerprint.", why: "<b>Spectral lines</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "spectrum", q: "A hydrogen street-sign tube glows red mainly because of the transition:", o: ["3 → 2", "2 → 1", "4 → 3", "∞ → 1"], a: 0, hint: "656 nm.", why: "<b>3 → 2</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "levels", passage: "An electron in hydrogen absorbs a photon and jumps from n = 1 to n = 2.", q: "The photon's energy was:", o: ["10.2 eV", "3.4 eV", "13.6 eV", "1.89 eV"], a: 0, hint: "−3.4 − (−13.6).", why: "<b>10.2 eV</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "levels", passage: "Instead, a 13.6 eV photon is absorbed by the ground-state atom.", q: "The result is:", o: ["The atom is ionised", "The electron goes to n = 2", "Nothing happens", "The nucleus breaks"], a: 0, hint: "Ionisation energy.", why: "<b>Ionisation</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "levels", passage: "A 12 eV photon meets a ground-state hydrogen atom.", q: "It is:", o: ["Not absorbed (no level at −1.6 eV)", "Absorbed to n = 3", "Absorbed to n = 2", "Ionises the atom"], a: 0, hint: "Needs exactly 10.2 or 12.09 eV.", why: "<b>Not absorbed</b>: −13.6 + 12 = −1.6 eV is not a level." }
  ],
  find: {
    mcq: [
      { s: "Most alphas pass through gold foil undeflected.", o: ["Atom is mostly empty space", "Nucleus is large", "Electrons are heavy", "Bohr orbits"], a: 0, c: "scatter", d: "E", why: "<b>Scattering</b>." },
      { s: "About 1 in 8000 alphas turn back.", o: ["Tiny dense nucleus", "Empty space", "Line spectrum", "Stationary orbit"], a: 0, c: "scatter", d: "M", why: "<b>Nucleus</b>." },
      { s: "r₀ = 2kZe²/K.", o: ["Distance of closest approach", "Bohr radius", "Impact parameter", "Rydberg"], a: 0, c: "closest", d: "E", why: "<b>Closest approach</b>." },
      { s: "Smaller aim offset gives larger deflection.", o: ["Impact parameter", "Bohr postulate", "Ionisation", "Balmer"], a: 0, c: "closest", d: "M", why: "<b>Impact parameter</b>." },
      { s: "Upper limit on the size of a gold nucleus.", o: ["Distance of closest approach", "Bohr radius", "Lyman limit", "Rydberg"], a: 0, c: "closest", d: "C", why: "<b>Closest approach</b>." },
      { s: "An orbiting electron should spiral into the nucleus.", o: ["Limitation of Rutherford's model", "Bohr postulate", "Balmer series", "Impact parameter"], a: 0, c: "failure", d: "E", why: "<b>Rutherford's flaw</b>." },
      { s: "Model predicts a continuous spectrum, but lines are seen.", o: ["Limitation of Rutherford's model", "Bohr model", "Lyman series", "de Broglie"], a: 0, c: "failure", d: "M", why: "<b>Rutherford's flaw</b>." },
      { s: "mvr = nh/2π.", o: ["Bohr's quantisation", "Rutherford", "Rydberg", "Impact parameter"], a: 0, c: "bohr", d: "E", why: "<b>Bohr</b>." },
      { s: "Electron in an allowed orbit does not radiate.", o: ["Bohr's stationary orbits", "Rutherford", "Ionisation", "Scattering"], a: 0, c: "bohr", d: "M", why: "<b>Bohr</b>." },
      { s: "−13.6/n² eV.", o: ["Energy levels of hydrogen", "Bohr radius", "Closest approach", "Rydberg constant"], a: 0, c: "levels", d: "E", why: "<b>Levels</b>." },
      { s: "0.53n² Å.", o: ["Bohr orbit radius", "Closest approach", "Wavelength", "Impact parameter"], a: 0, c: "levels", d: "M", why: "<b>Radius</b>." },
      { s: "A 12 eV photon passes a ground-state H atom unabsorbed.", o: ["Discrete energy levels", "Rutherford", "Scattering", "Impact parameter"], a: 0, c: "levels", d: "C", why: "<b>Discrete levels</b>." },
      { s: "Lines ending on n = 2, visible.", o: ["Balmer series", "Lyman series", "Paschen series", "Pfund series"], a: 0, c: "spectrum", d: "E", why: "<b>Balmer</b>." },
      { s: "n(n − 1)/2 lines from level n.", o: ["Hydrogen spectrum", "Bohr radius", "Scattering", "Closest approach"], a: 0, c: "spectrum", d: "M", why: "<b>Spectrum</b>." },
      { s: "2πr = nλ.", o: ["de Broglie explanation of orbits", "Rydberg formula", "Closest approach", "Impact parameter"], a: 0, c: "debroglie", d: "M", why: "<b>de Broglie</b>." },
      { s: "Electron waves form a standing wave round the orbit.", o: ["de Broglie explanation of quantisation", "Balmer", "Rutherford", "Ionisation"], a: 0, c: "debroglie", d: "C", why: "<b>de Broglie</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Gold foil.", "Alpha-particle scattering", "scatter"], ["r₀ = 2kZe²/K.", "Closest approach and impact parameter", "closest"], ["Spiral into nucleus.", "Limitations of Rutherford's model", "failure"], ["mvr = nh/2π.", "Bohr's postulates", "bohr"], ["−13.6/n² eV.", "Radii, speeds and energy levels", "levels"], ["Balmer, 656 nm.", "Hydrogen spectrum and series", "spectrum"]] }
    ],
    wrong: [
      { stmts: ["Most alphas pass straight.", "The nucleus is tiny.", "The nucleus fills most of the atom.", "A few alphas bounce back."], a: 2, c: "scatter", why: "The nucleus is <b>tiny</b>." },
      { stmts: ["E₁ = −13.6 eV.", "r ∝ n².", "v ∝ n.", "E ∝ −1/n²."], a: 2, c: "levels", why: "v ∝ <b>1/n</b>." },
      { stmts: ["Lyman: UV.", "Balmer: visible.", "Paschen: ultraviolet.", "n = 4 gives 6 lines."], a: 2, c: "spectrum", why: "Paschen is <b>infrared</b>." }
    ],
    para: [
      { target: "Alpha-particle scattering", c: "scatter", sents: ["Geiger and Marsden aimed alpha particles at very thin gold foil.", "A few bounced straight back, which Rutherford said was like a shell rebounding from tissue paper.", "The lab was dark.", "They counted flashes all night."], a: 1, why: "<b>Scattering</b>." },
      { target: "Hydrogen spectrum and series", c: "spectrum", sents: ["A hydrogen tube was viewed through a spectroscope.", "Separate coloured lines appeared, the brightest red one at about 656 nm.", "The tube hummed.", "The room was cold."], a: 1, why: "<b>Spectrum</b>." },
      { target: "Bohr's postulates", c: "bohr", sents: ["A physicist proposed that electrons move only in certain allowed orbits.", "In these orbits angular momentum is nh/2π and no energy is radiated.", "He worked in Copenhagen.", "He liked football."], a: 1, why: "<b>Bohr</b>." }
    ],
    explain: [
      { s: "Hydrogen gives a line spectrum, not a rainbow band.", o: ["Electrons have only discrete energy levels", "Hydrogen is a gas", "The nucleus is small", "Light is a wave"], a: 0, c: "spectrum", why: "<b>Discrete levels</b>." },
      { s: "Total energy of the bound electron is negative.", o: ["Work is needed to free it", "It moves backwards", "The nucleus is negative", "It has no KE"], a: 0, c: "levels", why: "<b>Bound</b>." },
      { s: "A head-on alpha comes back along its path.", o: ["Impact parameter zero gives 180° scattering", "It hits an electron", "It is absorbed", "It is neutral"], a: 0, c: "closest", why: "<b>b = 0</b>." },
      { s: "Only certain orbits are allowed.", o: ["A whole number of electron waves must fit, 2πr = nλ", "Nucleus is tiny", "Electrons repel", "Light is a particle"], a: 0, c: "debroglie", why: "<b>Standing waves</b>." }
    ]
  }
});
