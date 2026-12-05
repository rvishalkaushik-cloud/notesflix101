/* Printable packs · Class XII Physics · Ch 9 Ray Optics and Optical Instruments. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "9", subject: "Physics", title: "Ray Optics and Optical Instruments",
...PR.num,
passMeta: "Free printable CBSE Class XII Physics Chapter 9 Ray Optics pack for weak students: mirror and lens formulas, total internal reflection, lens maker's formula, power, prism, microscope and telescope, with solved numericals and practice.",
topMeta: "Free printable CBSE Class XII Physics Ray Optics pack for full marks: sign convention, refraction at a spherical surface, lens maker's formula, prism and minimum deviation, microscope and telescope magnification, traps and HOTS questions with answer key.",
passCard: "For students who find Physics hard: about 4 pages. Mirror, lens, prism and instrument formulas as tables, solved numericals (incl. a 5-mark derivation), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: sign convention, spherical-surface refraction, lens maker's formula, prism, microscope and telescope, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.physPass,
  pages: 4,
  lead: "Ray Optics is the <b>highest-scoring Physics chapter (about 10 marks)</b>. Learn the <b>sign convention</b>, <b>mirror/lens formulas</b>, <b>TIR</b>, <b>prism formula</b> and the <b>microscope/telescope</b> diagrams.",
  topics: [
    { h: "Mirrors and lenses (New Cartesian signs)", html: T(["Item", "Formula"], [
        ["Sign convention", "Distances from pole/optical centre; along incident light +, against −"],
        ["Mirror", "1/v + 1/u = 1/f, f = R/2, m = −v/u"],
        ["Lens", "1/v − 1/u = 1/f, m = v/u"],
        ["Power", "P = 1/f (f in m), unit dioptre (D)"],
        ["Lenses in contact", "P = P₁ + P₂, 1/F = 1/f₁ + 1/f₂"]
      ]) },
    { h: "Refraction and TIR", html: T(["Item", "Formula"], [
        ["Snell's law", "n₁ sin i = n₂ sin r"],
        ["Critical angle", "sin C = 1/n (denser to air)"],
        ["TIR conditions", "Denser → rarer, and i > C"],
        ["Spherical surface", "n₂/v − n₁/u = (n₂ − n₁)/R"],
        ["Lens maker's formula", "1/f = (n − 1)(1/R₁ − 1/R₂)"]
      ]) },
    { h: "Prism", html: T(["Item", "Formula"], [
        ["Relation", "A = r₁ + r₂, δ = i + e − A"],
        ["Minimum deviation", "i = e, r₁ = r₂ = A/2"],
        ["Refractive index", "n = sin((A + δ_m)/2)/sin(A/2)"]
      ]) },
    { h: "Optical instruments", html: T(["Instrument", "Magnifying power", "Note"], [
        ["Simple microscope", "m = 1 + D/f (near point)", "D = 25 cm"],
        ["Compound microscope", "m ≈ (L/f_o)(D/f_e)", "Short f_o and f_e"],
        ["Astronomical telescope", "m = f_o/f_e (normal adj.)", "Length = f_o + f_e"]
      ]) }
  ],
  facts: [
    "Signs: <b>convex lens f > 0</b>; concave lens f < 0; <b>concave mirror f < 0</b>.",
    "Real image: m negative (inverted). Virtual: m positive (erect).",
    "Optical fibres, mirages and diamond sparkle use <b>TIR</b>.",
    "A telescope objective has a <b>large aperture</b> for brighter images.",
    "At minimum deviation, the ray inside the prism is <b>parallel to the base</b>."
  ],
  solved: [
    { t: "Solved 1 · Power", m: 1, c: "A lens has focal length −25 cm.",
      q: "Find its power.",
      a: ["P = 1/f = 1/(−0.25) = <b>−4 D</b> (concave). <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Critical angle", m: 2, c: "Glass has n = 1.5.",
      q: "Find the critical angle for glass–air.",
      a: ["sin C = 1/n = 2/3. <span class=\"mk\">(1)</span>", "<b>C ≈ 41.8°</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Lens formula", m: 3, c: "An object is 30 cm in front of a convex lens of f = 20 cm.",
      q: "Find the image position, magnification and nature.",
      a: ["u = −30, f = +20: 1/v = 1/20 − 1/30 = 1/60. <span class=\"mk\">(1)</span>", "<b>v = +60 cm</b> (other side). <span class=\"mk\">(1)</span>", "m = v/u = <b>−2</b>: real, inverted, twice the size. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Lens maker's formula (5 marks)", m: 5, c: "A thin lens of refractive index n with radii R₁ and R₂ is in air.",
      q: "Derive the lens maker's formula. Find f of a biconvex lens with R₁ = 20 cm, R₂ = −20 cm, n = 1.5.",
      a: ["First surface (air → glass): n/v₁ − 1/u = (n − 1)/R₁. (Draw the ray diagram.) <span class=\"mk\">(1)</span>",
        "Second surface (glass → air), image of first is object: 1/v − n/v₁ = (1 − n)/R₂. <span class=\"mk\">(1)</span>",
        "Adding: 1/v − 1/u = (n − 1)(1/R₁ − 1/R₂); for u = ∞, v = f ⇒ <b>1/f = (n − 1)(1/R₁ − 1/R₂)</b>. <span class=\"mk\">(1)</span>",
        "1/f = 0.5 × (1/20 + 1/20) = 1/20 ⇒ <b>f = 20 cm</b>. <span class=\"mk\">(2)</span>"] }
  ],
  mcq: [
    "TIR occurs when light goes: (a) rarer to denser (b) denser to rarer with i > C (c) along the normal (d) through vacuum",
    "Unit of power of a lens: (a) metre (b) dioptre (c) watt (d) radian",
    "Magnifying power of a telescope in normal adjustment: (a) f_o f_e (b) f_o/f_e (c) f_e/f_o (d) f_o + f_e",
    "At minimum deviation, the ray inside an equilateral prism is: (a) along the normal (b) parallel to the base (c) along a face (d) reflected"
  ],
  practice: [
    { t: "P1 · Contact", m: 1, c: "Lenses of +2 D and −1 D are in contact. Find the net power and focal length.", n: 2 },
    { t: "P2 · Prism", m: 2, c: "A prism with A = 60° has δ_m = 30°. Find n.", n: 2 },
    { t: "P3 · Mirror", m: 2, c: "An object is 10 cm in front of a concave mirror of f = 15 cm. Find v, m and the nature of the image.", n: 3 },
    { t: "P4 · Telescope", m: 2, c: "A telescope has f_o = 150 cm and f_e = 5 cm. Find its magnifying power and length in normal adjustment.", n: 2 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Draw the ray diagram of a compound microscope and derive its magnifying power (image at infinity). Find m for L = 15 cm, f_o = 1 cm, f_e = 5 cm.", n: 9 }
  ],
  key: [
    "<b>P1</b> P = <b>+1 D</b>; f = <b>1 m</b>.",
    "<b>P2</b> n = sin 45°/sin 30° = <b>√2 ≈ 1.41</b>.",
    "<b>P3</b> f = −15, u = −10: 1/v = −1/15 + 1/10 ⇒ <b>v = +30 cm</b>; m = −v/u = <b>3</b>: virtual, erect, magnified.",
    "<b>P4</b> m = <b>30</b>; length = <b>155 cm</b>.",
    "<b>P5</b> m = m_o × m_e = (L/f_o)(D/f_e) = 15 × 5 = <b>75</b>.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.physTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. Ray Optics carries about 10 marks: a derivation or instrument ray diagram (5 marks), lens/mirror numericals, and TIR or prism questions.",
  weights: [
    ["Lens/mirror numericals with signs", "★★★", "Sign errors in u and f"],
    ["Lens maker's / spherical surface derivation", "★★★", "Not labelling the diagram"],
    ["Microscope and telescope diagrams", "★★★", "Arrows missing; image position wrong"],
    ["Prism and minimum deviation", "★★", "Using degrees inside sin wrongly"],
    ["TIR applications", "★★", "Not stating both conditions"]
  ],
  defs: [
    "<b>Critical angle:</b> the angle of incidence in the denser medium for which the angle of refraction is 90°.",
    "<b>Total internal reflection:</b> complete reflection when light in a denser medium meets a rarer one at i > C.",
    "<b>Power of a lens:</b> P = 1/f (in metres); unit dioptre.",
    "<b>Angle of minimum deviation:</b> the least deviation produced by a prism, when i = e.",
    "<b>Magnifying power:</b> the ratio of the angle subtended by the image to that by the object (at the eye)."
  ],
  traps: [
    ["TIR can happen when light goes from air to glass.", "<b>False.</b> Denser to rarer only."],
    ["Focal length of a lens is the same in water and air.", "<b>False.</b> It increases in water."],
    ["A virtual image has positive magnification.", "<b>True.</b>"],
    ["Telescope length in normal adjustment = f_o − f_e.", "<b>False.</b> f_o + f_e."],
    ["Power of a concave lens is negative.", "<b>True.</b>"],
    ["A larger objective aperture gives a brighter telescope image.", "<b>True.</b>"],
    ["Critical angle for diamond is large.", "<b>False.</b> About 24°, small."],
    ["A compound microscope needs a long-focus objective.", "<b>False.</b> Short f_o."]
  ],
  extra: [
    { h: "Ray diagram checklist", html: '<p>Use a ruler; put <b>arrows on every ray</b>; mark F, 2F, O (and f_o, f_e); show the final image with dotted lines if virtual; label object, intermediate image and final image; write "image at infinity" for normal adjustment.</p>' }
  ],
  bad: "1/v + 1/u = 1/f ⇒ 1/v = 1/20 − 1/30 for a lens.",
  good: "For a <b>lens</b> use <b>1/v − 1/u = 1/f</b> with u = −30 cm, f = +20 cm: 1/v = 1/20 + 1/(−30) = 1/60 ⇒ <b>v = +60 cm</b>. (1/v + 1/u is the mirror formula.)",
  keywords: "New Cartesian sign convention · mirror formula · lens formula · magnification · power · dioptre · Snell's law · critical angle · total internal reflection · optical fibre · spherical surface · lens maker's formula · prism · angle of minimum deviation · compound microscope · astronomical telescope · normal adjustment.",
  hots: [
    { t: "H1 · Lens in water", m: 3, c: "A glass lens (n = 1.5) has f = 20 cm in air. It is put in water (n = 4/3).",
      q: "Find its new focal length.",
      a: ["1/f_w ÷ 1/f_a = (1.5/(4/3) − 1)/(1.5 − 1) = 0.125/0.5 = 1/4. <span class=\"mk\">(2)</span>", "f_w = 4 × 20 = <b>80 cm</b>. <span class=\"mk\">(1)</span>"] },
    { t: "H2 · Spherical surface", m: 3, c: "A point object in air is 30 cm from a convex glass surface (n = 1.5, R = 20 cm).",
      q: "Find the image.",
      a: ["1.5/v − 1/(−30) = 0.5/20 ⇒ 1.5/v = 1/40 − 1/30 = −1/120. <span class=\"mk\">(2)</span>", "<b>v = −180 cm</b>: virtual, on the object's side. <span class=\"mk\">(1)</span>"] },
    { t: "H3 · Optical fibre", m: 2, c: "Light travels along a bent optical fibre.",
      q: "Explain how.",
      a: ["The core is denser than the cladding; light strikes the boundary at i > C and is <b>totally internally reflected</b> again and again with little loss. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Derive n = sin((A + δ_m)/2)/sin(A/2) for a prism, with a ray diagram. Find δ_m for A = 60° and n = 1.5.", n: 9 },
    { t: "T2 · Combination", m: 2, c: "A convex lens (f = 10 cm) and a concave lens (f = −15 cm) are in contact. Find F and P.", n: 2 },
    { t: "T3 · MCQ", m: 1, c: "For TIR, light must travel from: (a) denser to rarer (b) rarer to denser (c) vacuum to glass (d) any medium" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: A diamond sparkles brilliantly. R: Its critical angle is small, so light undergoes repeated TIR inside it. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Concave lens", m: 2, c: "An object is 15 cm from a concave lens of f = −30 cm. Find v and m.", n: 2 }
  ],
  key: [
    "<b>T1</b> At δ_m: r = A/2, i = (A + δ_m)/2 ⇒ n = sin i/sin r. sin((60 + δ_m)/2) = 0.75 ⇒ <b>δ_m ≈ 37.2°</b>.",
    "<b>T2</b> 1/F = 1/10 − 1/15 = 1/30 ⇒ <b>F = 30 cm</b>; P ≈ <b>+3.3 D</b>.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> 1/v = −1/30 − 1/15 ⇒ <b>v = −10 cm</b>; m = v/u = <b>+2/3</b> (virtual, erect, diminished)."
  ]
}
});
