/* Printable packs · Class XII Physics · Ch 12 Atoms. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "12", subject: "Physics", title: "Atoms",
...PR.num,
passMeta: "Free printable CBSE Class XII Physics Chapter 12 Atoms pack for weak students: Rutherford's alpha scattering, Bohr's postulates, radius and energy of orbits, hydrogen spectrum and spectral series, with solved numericals and practice.",
topMeta: "Free printable CBSE Class XII Physics Atoms pack for full marks: Bohr model derivations, energy level diagrams, wavelengths of spectral lines, distance of closest approach, number of lines, traps and HOTS questions with answer key.",
passCard: "For students who find Physics hard: about 4 pages. Rutherford and Bohr results, orbit formulas and the spectral series table, solved numericals (incl. a 5-mark derivation), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: Bohr derivations, energy level diagrams, spectral line wavelengths, closest approach, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.physPass,
  pages: 4,
  lead: "This chapter carries about <b>4 marks</b>. Learn <b>Bohr's postulates</b>, <b>Eₙ = −13.6/n² eV</b>, <b>rₙ = 0.529n² Å</b> and the <b>five spectral series</b>.",
  topics: [
    { h: "Rutherford's model", html: T(["Observation", "Conclusion"], [
        ["Most α-particles pass straight through", "Atom is mostly empty space"],
        ["A few deflected by large angles", "Positive charge concentrated in a tiny nucleus"],
        ["Very few (≈ 1 in 8000) bounce back", "Nucleus is heavy and very small"],
        ["Closest approach", "r₀ = 2kZe²/K"]
      ]) },
    { h: "Bohr's postulates", html: T(["Postulate", "Statement"], [
        ["1. Stationary orbits", "Electrons revolve in certain orbits without radiating"],
        ["2. Quantised angular momentum", "mvr = nh/2π"],
        ["3. Frequency condition", "hν = E_i − E_f on a jump"]
      ]) },
    { h: "Hydrogen-like atom (Z)", html: T(["Quantity", "Formula"], [
        ["Radius", "rₙ = 0.529 n²/Z Å"],
        ["Energy", "Eₙ = −13.6 Z²/n² eV"],
        ["Speed", "vₙ ∝ Z/n"],
        ["KE and PE", "KE = −E, PE = 2E"]
      ]) },
    { h: "Spectral series of hydrogen", html: T(["Series", "Lower level n₁", "Region"], [
        ["Lyman", "1", "Ultraviolet"],
        ["Balmer", "2", "Visible"],
        ["Paschen", "3", "Infrared"],
        ["Brackett / Pfund", "4 / 5", "Infrared"],
        ["Formula", "1/λ = R(1/n₁² − 1/n₂²)", "R = 1.097 × 10⁷ m⁻¹"]
      ]) }
  ],
  facts: [
    "Ground state energy of hydrogen = <b>−13.6 eV</b>; ionisation energy = 13.6 eV.",
    "The negative sign means the electron is <b>bound</b>.",
    "Number of lines from level n to ground = <b>n(n − 1)/2</b>.",
    "Bohr's model works only for <b>one-electron</b> (hydrogen-like) atoms.",
    "Use λ (nm) = 1240/ΔE (eV)."
  ],
  solved: [
    { t: "Solved 1 · Series", m: 1, c: "Hydrogen spectral series.",
      q: "Which series lies in the visible region?",
      a: ["<b>Balmer series</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Ionisation", m: 2, c: "A hydrogen electron is in n = 2.",
      q: "How much energy is needed to ionise it?",
      a: ["E₂ = −13.6/4 = −3.4 eV ⇒ <b>3.4 eV</b> needed. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Transition", m: 3, c: "An electron jumps from n = 3 to n = 2 in hydrogen.",
      q: "Find the photon energy and wavelength.",
      a: ["ΔE = 13.6(1/4 − 1/9) ≈ <b>1.89 eV</b>. <span class=\"mk\">(1½)</span>", "λ = 1240/1.89 ≈ <b>656 nm</b> (red, Balmer). <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 4 · Bohr model (5 marks)", m: 5, c: "Hydrogen atom.",
      q: "State Bohr's postulates. Derive the radius of the nth orbit and the energy. Find r₃ and E₃.",
      a: ["Postulates: stationary orbits; mvr = nh/2π; hν = E_i − E_f. <span class=\"mk\">(1)</span>",
        "mv²/r = ke²/r² and mvr = nh/2π ⇒ <b>rₙ = n²h²/(4π²mke²)</b> ∝ n². <span class=\"mk\">(1½)</span>",
        "E = KE + PE = ke²/2r − ke²/r = −ke²/2r ⇒ <b>Eₙ = −13.6/n² eV</b>. <span class=\"mk\">(1½)</span>",
        "r₃ = 0.529 × 9 ≈ <b>4.76 Å</b>; E₃ = −13.6/9 ≈ <b>−1.51 eV</b>. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "Most α-particles pass undeflected because the atom is: (a) heavy (b) mostly empty (c) negatively charged (d) solid",
    "Lyman series lies in: (a) visible (b) infrared (c) ultraviolet (d) X-ray",
    "Ground state energy of hydrogen: (a) 13.6 eV (b) −13.6 eV (c) −3.4 eV (d) 0",
    "Ratio r₂ : r₁ for hydrogen: (a) 2 : 1 (b) 4 : 1 (c) 1 : 4 (d) 1 : 2"
  ],
  practice: [
    { t: "P1 · Angular momentum", m: 1, c: "Find the angular momentum of an electron in the second Bohr orbit.", n: 1 },
    { t: "P2 · He⁺", m: 2, c: "Find the ionisation energy of He⁺ (Z = 2) from its ground state.", n: 2 },
    { t: "P3 · Balmer limit", m: 2, c: "Find the shortest wavelength in the Balmer series.", n: 2 },
    { t: "P4 · KE and PE", m: 2, c: "Find the KE and PE of the electron in the ground state of hydrogen.", n: 2 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Draw the energy level diagram of hydrogen showing the Lyman, Balmer and Paschen series. Find the longest wavelength of the Lyman series.", n: 9 }
  ],
  key: [
    "<b>P1</b> L = 2h/2π = <b>h/π</b>.",
    "<b>P2</b> 13.6 × 4 = <b>54.4 eV</b>.",
    "<b>P3</b> n₂ → ∞: 1/λ = R/4 ⇒ <b>λ ≈ 365 nm</b>.",
    "<b>P4</b> KE = <b>+13.6 eV</b>; PE = <b>−27.2 eV</b>.",
    "<b>P5</b> Longest Lyman: 2 → 1, 1/λ = R(1 − 1/4) = 3R/4 ⇒ <b>λ ≈ 122 nm</b>.",
    "<b>MCQs</b> 1 (b) · 2 (c) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.physTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 4 marks: Bohr model derivation or spectral line numericals, plus Rutherford MCQs.",
  weights: [
    ["Bohr: radius and energy derivation", "★★★", "Forgetting to combine both equations"],
    ["Spectral line wavelengths", "★★★", "Wrong n₁ for the series"],
    ["Energy level diagram", "★★★", "Arrows pointing up for emission"],
    ["Rutherford experiment conclusions", "★★", "Not linking observation to conclusion"],
    ["Closest approach, number of lines", "★★", "Using n² instead of n(n − 1)/2"]
  ],
  defs: [
    "<b>Stationary orbit:</b> an allowed orbit in which the electron does not radiate energy.",
    "<b>Ionisation energy:</b> energy needed to remove an electron from the ground state.",
    "<b>Excitation energy:</b> energy needed to raise an electron to a higher level.",
    "<b>Distance of closest approach:</b> the least distance an α-particle reaches from the nucleus in a head-on approach.",
    "<b>Impact parameter:</b> perpendicular distance of the initial α-particle velocity from the centre of the nucleus."
  ],
  traps: [
    ["Electrons in Bohr orbits radiate continuously.", "<b>False.</b> Stationary orbits."],
    ["Energy of an electron increases as n increases.", "<b>True.</b> It becomes less negative."],
    ["Balmer lines are in the ultraviolet.", "<b>False.</b> Visible."],
    ["Total energy = −KE.", "<b>True.</b>"],
    ["Bohr's model explains helium's spectrum.", "<b>False.</b>"],
    ["Speed of electron is greatest in n = 1.", "<b>True.</b> v ∝ 1/n."],
    ["From n = 4, six lines are possible.", "<b>True.</b>"],
    ["Most α-particles bounce back.", "<b>False.</b> Very few."]
  ],
  extra: [
    { h: "Spectral line method", html: '<p>1. Identify n₁ (series) and n₂.<br>2. ΔE = 13.6(1/n₁² − 1/n₂²) eV.<br>3. λ (nm) = 1240/ΔE.<br><b>Longest</b> λ in a series: n₂ = n₁ + 1. <b>Shortest</b> (series limit): n₂ = ∞.</p>' }
  ],
  bad: "Energy of electron in n = 3 is 13.6/9 = 1.51 eV.",
  good: "Eₙ = <b>−</b>13.6/n² ⇒ E₃ = <b>−1.51 eV</b>. The minus sign shows the electron is bound; 1.51 eV is the energy needed to free it from n = 3.",
  keywords: "alpha-particle scattering · nucleus · impact parameter · distance of closest approach · Bohr's postulates · stationary orbit · quantisation of angular momentum · Bohr radius · energy level · ground state · excited state · ionisation energy · Lyman · Balmer · Paschen · Rydberg constant.",
  hots: [
    { t: "H1 · Closest approach", m: 3, c: "A 5 MeV α-particle approaches a gold nucleus (Z = 79) head on.",
      q: "Find the distance of closest approach.",
      a: ["K = k(2e)(Ze)/r₀ ⇒ r₀ = 2kZe²/K. <span class=\"mk\">(1)</span>", "r₀ = 2 × 9 × 10⁹ × 79 × (1.6 × 10⁻¹⁹)²/(5 × 1.6 × 10⁻¹³) ≈ <b>4.6 × 10⁻¹⁴ m</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Number of lines", m: 1, c: "Hydrogen atoms are excited to n = 4.",
      q: "How many emission lines are possible?",
      a: ["n(n − 1)/2 = <b>6</b>. <span class=\"mk\">(1)</span>"] },
    { t: "H3 · Limitations", m: 2, c: "Bohr's model.",
      q: "Give two limitations.",
      a: ["Works only for one-electron atoms; cannot explain the relative intensities of lines (or fine structure). <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Derive Eₙ = −13.6/n² eV for hydrogen using Bohr's postulates. Find the wavelength for the n = 4 → n = 2 transition and name the series.", n: 9 },
    { t: "T2 · Speed ratio", m: 2, c: "Find the ratio of the electron's speed in the first and third orbits of hydrogen.", n: 2 },
    { t: "T3 · MCQ", m: 1, c: "The Balmer series lies in the: (a) visible (b) ultraviolet (c) infrared (d) microwave region" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Most α-particles pass undeflected through a gold foil. R: Most of the atom is empty space. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Excitation", m: 2, c: "Find the energy needed to excite a hydrogen electron from n = 1 to n = 3.", n: 2 }
  ],
  key: [
    "<b>T1</b> ΔE = 13.6(1/4 − 1/16) = 2.55 eV ⇒ λ = 1240/2.55 ≈ <b>486 nm</b>, <b>Balmer</b>.",
    "<b>T2</b> v ∝ 1/n ⇒ <b>3 : 1</b>.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> 13.6(1 − 1/9) ≈ <b>12.1 eV</b>."
  ]
}
});
