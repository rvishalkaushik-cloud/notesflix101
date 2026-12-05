/* Printable packs · Class XII Physics · Ch 11 Dual Nature of Radiation and Matter. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "11", subject: "Physics", title: "Dual Nature of Radiation and Matter",
...PR.num,
passMeta: "Free printable CBSE Class XII Physics Chapter 11 Dual Nature of Radiation and Matter pack for weak students: photoelectric effect, Einstein's equation, work function, stopping potential, photons and de Broglie wavelength, with solved numericals and practice.",
topMeta: "Free printable CBSE Class XII Physics Dual Nature pack for full marks: Einstein's photoelectric equation and graphs, intensity vs frequency effects, photon count, de Broglie wavelength of accelerated electrons, traps and HOTS questions with answer key.",
passCard: "For students who find Physics hard: about 4 pages. Photoelectric laws, Einstein's equation and de Broglie formulas as tables, solved numericals (incl. a 5-mark question), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: photoelectric graphs, intensity vs frequency, photon count, de Broglie problems, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.physPass,
  pages: 4,
  lead: "This chapter carries about <b>4 marks</b>. Learn <b>Einstein's equation</b>, what depends on <b>frequency vs intensity</b>, and <b>λ = h/p</b>. Use <b>E (eV) = 1240/λ (nm)</b> to save time.",
  topics: [
    { h: "Photons", html: T(["Item", "Formula"], [
        ["Energy", "E = hν = hc/λ"],
        ["Shortcut", "E (eV) = 1240/λ (nm)"],
        ["Momentum", "p = h/λ"],
        ["Rest mass", "Zero; speed c"]
      ]) },
    { h: "Photoelectric effect", html: T(["Item", "Formula"], [
        ["Einstein's equation", "K_max = hν − φ₀"],
        ["Stopping potential", "eV₀ = K_max = hν − φ₀"],
        ["Threshold frequency", "ν₀ = φ₀/h; λ₀ = hc/φ₀"],
        ["V₀ vs ν graph", "Straight line, slope h/e, cuts ν-axis at ν₀"]
      ]) },
    { h: "Frequency vs intensity", html: T(["Increase…", "Photocurrent", "K_max / V₀"], [
        ["Intensity (ν fixed)", "Increases", "No change"],
        ["Frequency (above ν₀)", "No change (same intensity)", "Increases"],
        ["Frequency below ν₀", "No emission at all", "—"]
      ]) },
    { h: "Matter waves", html: T(["Item", "Formula"], [
        ["de Broglie wavelength", "λ = h/p = h/mv"],
        ["From kinetic energy", "λ = h/√(2mK)"],
        ["Electron through V volts", "λ = 1.227/√V nm"]
      ]) }
  ],
  facts: [
    "Photoelectric emission is <b>instantaneous</b> (no time lag).",
    "Work function φ₀ depends on the <b>metal</b> (and its surface).",
    "1 eV = 1.6 × 10⁻¹⁹ J; h = 6.63 × 10⁻³⁴ J s.",
    "Same K: lighter particle has <b>longer</b> de Broglie wavelength.",
    "Wave theory could not explain the threshold frequency or instant emission; the photon picture could."
  ],
  solved: [
    { t: "Solved 1 · Stopping potential", m: 1, c: "Intensity of incident light is doubled at the same frequency.",
      q: "What happens to the stopping potential?",
      a: ["<b>No change</b>: it depends only on frequency. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Photon energy", m: 2, c: "Light of wavelength 500 nm.",
      q: "Find the photon energy in eV.",
      a: ["E = 1240/500 = <b>2.48 eV</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Einstein", m: 3, c: "Light of 400 nm falls on a metal of work function 2 eV.",
      q: "Find K_max and the stopping potential.",
      a: ["hν = 1240/400 = 3.1 eV. <span class=\"mk\">(1)</span>", "K_max = 3.1 − 2 = <b>1.1 eV</b>. <span class=\"mk\">(1)</span>", "V₀ = <b>1.1 V</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Photoelectric laws (5 marks)", m: 5, c: "Einstein's photoelectric equation.",
      q: "Write it and use it to explain three laws of photoelectric emission. Draw V₀ vs ν. Find the threshold wavelength for φ₀ = 2.5 eV.",
      a: ["K_max = hν − φ₀: one photon gives all its energy to one electron. <span class=\"mk\">(1)</span>",
        "(i) K_max ∝ (ν − ν₀), independent of intensity. (ii) No emission if hν < φ₀: threshold ν₀ exists. (iii) More intensity = more photons = more electrons = more current. <span class=\"mk\">(2)</span>",
        "Graph: straight line V₀ = (h/e)ν − φ₀/e, slope h/e, ν-intercept ν₀. <span class=\"mk\">(1)</span>",
        "λ₀ = 1240/2.5 = <b>496 nm</b>. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "Photoelectric current depends on: (a) frequency (b) intensity (c) work function only (d) wavelength only",
    "Rest mass of a photon: (a) mₑ (b) zero (c) infinite (d) h/c",
    "If accelerating voltage of an electron increases, its de Broglie wavelength: (a) increases (b) decreases (c) stays same (d) becomes zero",
    "Work function is usually expressed in: (a) volt (b) eV (c) watt (d) hertz"
  ],
  practice: [
    { t: "P1 · Threshold", m: 1, c: "Define threshold frequency.", n: 1 },
    { t: "P2 · de Broglie", m: 2, c: "Find the de Broglie wavelength of an electron accelerated through 100 V.", n: 2 },
    { t: "P3 · Einstein", m: 2, c: "Light of 250 nm falls on a metal with φ₀ = 4.2 eV. Find K_max and V₀.", n: 2 },
    { t: "P4 · Compare", m: 2, c: "An electron and a proton have the same kinetic energy. Which has the longer de Broglie wavelength? Why?", n: 2 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Explain the photoelectric effect using the photon picture and Einstein's equation. Light of 1.5 × 10¹⁵ Hz falls on a metal with φ₀ = 3.6 eV; find K_max.", n: 8 }
  ],
  key: [
    "<b>P1</b> The minimum frequency of light that can eject electrons from a metal.",
    "<b>P2</b> λ = 1.227/√100 = <b>0.123 nm</b>.",
    "<b>P3</b> hν = 4.96 eV ⇒ K_max ≈ <b>0.76 eV</b>; V₀ ≈ <b>0.76 V</b>.",
    "<b>P4</b> λ = h/√(2mK) ⇒ <b>electron</b> (smaller mass).",
    "<b>P5</b> hν = 6.63 × 10⁻³⁴ × 1.5 × 10¹⁵/1.6 × 10⁻¹⁹ ≈ 6.2 eV ⇒ K_max ≈ <b>2.6 eV</b>.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.physTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 4 marks: Einstein's equation numericals, graphs, and de Broglie questions.",
  weights: [
    ["Einstein's equation numericals", "★★★", "Mixing eV and J"],
    ["Graphs: I vs V, V₀ vs ν", "★★★", "Wrong slope or intercept"],
    ["Intensity vs frequency effects (MCQ/A–R)", "★★★", "Saying intensity raises K_max"],
    ["de Broglie wavelength", "★★", "Forgetting √ in h/√(2mK)"],
    ["Photon energy and count", "★★", "Not converting nm to m"]
  ],
  defs: [
    "<b>Work function:</b> minimum energy needed to free an electron from a metal surface.",
    "<b>Stopping potential:</b> the negative potential on the collector that just stops the fastest photoelectrons.",
    "<b>Threshold frequency:</b> the minimum frequency needed for photoelectric emission.",
    "<b>Photon:</b> a quantum of light energy hν.",
    "<b>de Broglie wavelength:</b> λ = h/p for a moving particle."
  ],
  traps: [
    ["Brighter light gives faster photoelectrons.", "<b>False.</b> More electrons, same K_max."],
    ["Emission starts after a time lag for dim light.", "<b>False.</b> Instantaneous."],
    ["Slope of V₀ vs ν is h/e for every metal.", "<b>True.</b>"],
    ["Below ν₀, very intense light ejects electrons.", "<b>False.</b>"],
    ["A photon has zero rest mass.", "<b>True.</b>"],
    ["Heavier particles have longer de Broglie wavelength (same K).", "<b>False.</b> Shorter."],
    ["Saturation current increases with intensity.", "<b>True.</b>"],
    ["Stopping potential depends on intensity.", "<b>False.</b>"]
  ],
  extra: [
    { h: "Reading photoelectric graphs", html: '<p><b>I vs V (same ν, different intensity):</b> different saturation currents, same stopping potential.<br><b>I vs V (same intensity, different ν):</b> same saturation current, larger −V₀ for higher ν.<br><b>V₀ vs ν (two metals):</b> parallel lines (slope h/e); the one with larger ν₀ has larger φ₀.</p>' }
  ],
  bad: "K_max = hν − φ₀ = 3.1 − 2 = 1.1 J.",
  good: "Both energies are in <b>eV</b>: K_max = 3.1 eV − 2 eV = <b>1.1 eV</b> = 1.1 × 1.6 × 10⁻¹⁹ J ≈ 1.76 × 10⁻¹⁹ J. Always keep units consistent.",
  keywords: "photon · photoelectric effect · work function · threshold frequency · threshold wavelength · stopping potential · saturation current · Einstein's photoelectric equation · intensity · Planck's constant · electron volt · de Broglie wavelength · matter waves · wave–particle duality.",
  hots: [
    { t: "H1 · Two metals", m: 2, c: "V₀ is plotted against ν for metals A (ν₀ = 5 × 10¹⁴ Hz) and B (ν₀ = 7 × 10¹⁴ Hz).",
      q: "Compare the lines and the work functions.",
      a: ["Lines are <b>parallel</b> (slope h/e); B has the <b>larger work function</b> (larger ν₀). <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Photon count", m: 3, c: "A 10 W source emits light of 600 nm.",
      q: "How many photons does it emit per second?",
      a: ["E = hc/λ = 6.63 × 10⁻³⁴ × 3 × 10⁸/6 × 10⁻⁷ ≈ 3.3 × 10⁻¹⁹ J. <span class=\"mk\">(1½)</span>", "n = 10/3.3 × 10⁻¹⁹ ≈ <b>3 × 10¹⁹ per second</b>. <span class=\"mk\">(1½)</span>"] },
    { t: "H3 · Same wavelength", m: 2, c: "An electron and a photon have the same wavelength.",
      q: "Compare their momenta.",
      a: ["p = h/λ for both ⇒ <b>equal momenta</b>. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Derive the de Broglie wavelength of an electron accelerated from rest through V volts, and show λ = 1.227/√V nm. Find λ for V = 400 V.", n: 8 },
    { t: "T2 · Speed", m: 2, c: "Photoelectrons have K_max = 2 eV. Find K_max in joules and their maximum speed (mₑ = 9.1 × 10⁻³¹ kg).", n: 3 },
    { t: "T3 · MCQ", m: 1, c: "Stopping potential depends on: (a) frequency (b) intensity (c) both (d) neither" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Photoelectric emission is instantaneous. R: Light energy is delivered in discrete photons, each absorbed by one electron. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Threshold", m: 1, c: "Find the threshold wavelength for a metal of work function 3.1 eV.", n: 1 }
  ],
  key: [
    "<b>T1</b> eV = p²/2m ⇒ λ = h/√(2meV) = 1.227/√V nm; λ = 1.227/20 ≈ <b>0.061 nm</b>.",
    "<b>T2</b> K = <b>3.2 × 10⁻¹⁹ J</b>; v = √(2K/m) ≈ <b>8.4 × 10⁵ m/s</b>.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> λ₀ = 1240/3.1 = <b>400 nm</b>."
  ]
}
});
