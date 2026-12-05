/* Revision Arena · Class XII Physics · Chapter 9 · Ray Optics and Optical Instruments (rationalised). New Cartesian sign convention; every answer recomputed. */
NFArena.register({
  id: "p12-ch9", cls: "XII", subject: "Physics", unit: "Chapter", num: "9",
  title: "Ray Optics and Optical Instruments",
  tagline: "Mirrors, refraction and total internal reflection, refraction at curved surfaces, lenses and power, prisms, and the microscope and telescope.",
  notesLink: "../#p12-ch9",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Physics hard: about 4 pages. Mirror, lens, prism and instrument formulas as tables, solved numericals (incl. a 5-mark derivation), MCQs and practice. Free to view, print and download as PDF.", url:"print/p12-ch9-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: sign convention, spherical-surface refraction, lens maker's formula, prism, microscope and telescope, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/p12-ch9-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    mirror: { n: "Spherical mirrors and mirror formula", s: "mirror" },
    refr: { n: "Refraction and Snell's law", s: "refr" },
    tir: { n: "Total internal reflection", s: "refr" },
    curved: { n: "Refraction at a spherical surface", s: "lens" },
    lens: { n: "Thin lens formula and lens maker's formula", s: "lens" },
    power: { n: "Power and combination of lenses", s: "lens" },
    prism: { n: "Refraction through a prism", s: "inst" },
    inst: { n: "Microscopes and telescopes", s: "inst" }
  },
  overview: {
    text: "Using the <b>New Cartesian sign convention</b> (distances measured from the pole or optical centre; along the incident light +, against it −), the <b>mirror formula</b> is 1/v + 1/u = 1/f and the <b>lens formula</b> is 1/v − 1/u = 1/f. Light bends at a boundary by <b>Snell's law</b> n₁ sin i = n₂ sin r, and is totally reflected inside a denser medium beyond the <b>critical angle</b> (sin C = 1/n). The <b>lens maker's formula</b> links f to n and R; <b>power</b> P = 1/f (dioptre) adds for lenses in contact. A <b>prism</b> deviates light; <b>microscopes</b> and <b>telescopes</b> combine lenses for large magnification.",
    points: [
      "Mirror: f = R/2, m = −v/u. Lens: m = v/u.",
      "Apparent depth = real depth/n.",
      "1/f = (n − 1)(1/R₁ − 1/R₂); P = 1/f (m).",
      "Prism: n = sin[(A + D_m)/2]/sin(A/2). Telescope: m = f_o/f_e; microscope: m ≈ (L/f_o)(D/f_e)."
    ],
    map: {
      center: "Ray optics",
      branches: [
        { t: "Mirrors", c: ["Sign convention", "1/v + 1/u = 1/f", "m = −v/u"] },
        { t: "Refraction", c: ["Snell's law", "Apparent depth", "TIR, fibres"] },
        { t: "Lenses", c: ["Curved surface", "Lens maker", "1/v − 1/u = 1/f", "Power"] },
        { t: "Instruments", c: ["Prism", "Simple microscope", "Compound microscope", "Telescope"] }
      ]
    }
  },
  sections: [
    {
      id: "mirror", title: "Spherical mirrors", sub: "Reflection and the mirror formula", icon: "🪞", color: "#2F6BFF",
      quick: [
        "Sign convention: object on the left, distances measured from the pole; along incident light +, against −; heights up +, down −.",
        "<b>f = R/2</b>. Concave mirror: f negative; convex mirror: f positive.",
        "<b>Mirror formula 1/v + 1/u = 1/f</b>; <b>m = −v/u</b>.",
        "Concave, f = −15 cm, u = −30 cm: 1/v = −1/15 + 1/30 ⇒ v = −30 cm, m = −1 (real, inverted, same size).",
        "Concave, f = −10 cm, u = −5 cm: v = +10 cm, m = +2 (virtual, erect, magnified: shaving mirror).",
        "Convex, f = +20 cm, u = −20 cm: v = +10 cm, m = +0.5 (virtual, erect, smaller: rear-view mirror)."
      ],
      cards: [
        { t: "Sign hook", tag: "hook", b: "<p><b>“Real is negative for mirrors.”</b> A real image in front of a mirror has v < 0.</p>" }
      ],
      exam: ["Write u with its sign before substituting.", "State nature: real/virtual, erect/inverted, size."]
    },
    {
      id: "refr", title: "Refraction and total internal reflection", sub: "Bending at a boundary", icon: "💧", color: "#12B5A6",
      quick: [
        "<b>n = c/v</b>. <b>Snell's law</b>: n₁ sin i = n₂ sin r. Air to glass (n = 1.5) at 30°: sin r = 1/3, r ≈ 19.5°.",
        "<b>Apparent depth = real depth/n</b>. A coin under 12 cm of water (n = 4/3) appears 9 cm deep.",
        "<b>Total internal reflection</b>: light going from denser to rarer medium with i > C is fully reflected.",
        "<b>sin C = 1/n</b>. Glass (n = 1.5): C ≈ 41.8°; diamond (n = 2.42): C ≈ 24.4°.",
        "Uses: <b>optical fibres</b> (light guided by repeated TIR), sparkle of diamonds, prisms in binoculars, mirage.",
        "Frequency does not change on refraction; speed and wavelength do (λ' = λ/n)."
      ],
      cards: [
        { t: "Worked: fibre", tag: "numerical", b: "<p>A fibre core has n = 1.5. Light must hit the wall at more than <b>41.8°</b> to the normal to stay trapped.</p>" }
      ],
      exam: ["Name both conditions for TIR.", "Draw the critical-angle ray along the surface."]
    },
    {
      id: "lens", title: "Lenses and power", sub: "Thin lenses in practice", icon: "🔍", color: "#FF8A1F",
      quick: [
        "Single curved surface: <b>n₂/v − n₁/u = (n₂ − n₁)/R</b>. Air to glass, R = +20 cm, u = −60 cm: v = +180 cm.",
        "<b>Lens maker's formula</b>: 1/f = (n − 1)(1/R₁ − 1/R₂). Biconvex, R₁ = +20 cm, R₂ = −20 cm, n = 1.5 ⇒ f = 20 cm.",
        "<b>Lens formula 1/v − 1/u = 1/f</b>; <b>m = v/u</b>. Convex f = 20 cm, u = −30 cm ⇒ v = +60 cm, m = −2 (real, inverted).",
        "Convex f = 20 cm, u = −10 cm ⇒ v = −20 cm, m = +2 (virtual: magnifying glass). Concave f = −20 cm, u = −20 cm ⇒ v = −10 cm, m = +0.5.",
        "<b>Power P = 1/f</b> (f in metres), unit dioptre (D). f = 20 cm ⇒ +5 D; concave 50 cm ⇒ −2 D.",
        "Lenses in contact: <b>P = P₁ + P₂</b>. +5 D and −2 D ⇒ +3 D (f ≈ 33.3 cm). A glass lens in water has a longer f (20 cm becomes 80 cm for n = 1.5 in n = 4/3)."
      ],
      cards: [
        { t: "Worked: lens in water", tag: "numerical", b: "<p>(n<sub>g</sub>/n<sub>w</sub> − 1) = (1.5/1.333 − 1) = 0.125, versus 0.5 in air: f becomes 0.5/0.125 = <b>4 times</b>, i.e. 80 cm.</p>" }
      ],
      exam: ["Give R₂ its sign (negative for the second surface of a biconvex lens).", "Convert cm to m for power."]
    },
    {
      id: "inst", title: "Prism and optical instruments", sub: "Deviation and magnification", icon: "🔭", color: "#7B4DFF",
      quick: [
        "Prism: A = r₁ + r₂, δ = i + e − A. At <b>minimum deviation</b> i = e and r₁ = r₂ = A/2.",
        "<b>n = sin[(A + D<sub>m</sub>)/2]/sin(A/2)</b>. A = 60°, D<sub>m</sub> = 30° ⇒ n = sin 45°/sin 30° ≈ 1.414.",
        "Thin prism: <b>δ = (n − 1)A</b>. A = 5°, n = 1.5 ⇒ δ = 2.5°.",
        "<b>Simple microscope</b> (f = 5 cm, D = 25 cm): m = 1 + D/f = 6 at the near point; D/f = 5 at infinity.",
        "<b>Compound microscope</b>: m ≈ (L/f<sub>o</sub>)(D/f<sub>e</sub>). L = 16 cm, f<sub>o</sub> = 1 cm, f<sub>e</sub> = 2.5 cm ⇒ m ≈ 160.",
        "<b>Refracting telescope</b> (normal adjustment): m = f<sub>o</sub>/f<sub>e</sub>, length f<sub>o</sub> + f<sub>e</sub>. f<sub>o</sub> = 100 cm, f<sub>e</sub> = 5 cm ⇒ m = 20, length 105 cm. Reflecting telescopes avoid chromatic aberration and use large mirrors."
      ],
      cards: [
        { t: "Instrument hook", tag: "hook", b: "<p><b>“Microscope: short objective. Telescope: long objective.”</b></p>" }
      ],
      exam: ["Draw ray diagrams with arrows.", "State normal adjustment means final image at infinity."]
    }
  ],
  flashcards: [
    { k: "Formula", c: "mirror", q: "Mirror formula?", a: "1/v + 1/u = 1/f." },
    { k: "Formula", c: "mirror", q: "Magnification of a mirror?", a: "m = −v/u." },
    { k: "Rule", c: "mirror", q: "Relation between f and R?", a: "f = R/2." },
    { k: "Law", c: "refr", q: "Snell's law?", a: "n₁ sin i = n₂ sin r." },
    { k: "Formula", c: "refr", q: "Apparent depth?", a: "Real depth/n." },
    { k: "Formula", c: "tir", q: "Critical angle?", a: "sin C = 1/n." },
    { k: "Conditions", c: "tir", q: "Two conditions for TIR?", a: "Denser to rarer, and i > C." },
    { k: "Use", c: "tir", q: "One use of TIR?", a: "Optical fibres." },
    { k: "Formula", c: "curved", q: "Refraction at a curved surface?", a: "n₂/v − n₁/u = (n₂ − n₁)/R." },
    { k: "Formula", c: "lens", q: "Lens formula?", a: "1/v − 1/u = 1/f." },
    { k: "Formula", c: "lens", q: "Lens maker's formula?", a: "1/f = (n − 1)(1/R₁ − 1/R₂)." },
    { k: "Formula", c: "lens", q: "Magnification of a lens?", a: "m = v/u." },
    { k: "Formula", c: "power", q: "Power of a lens?", a: "P = 1/f (f in m), dioptre." },
    { k: "Rule", c: "power", q: "Lenses in contact?", a: "P = P₁ + P₂." },
    { k: "Formula", c: "prism", q: "Refractive index from a prism?", a: "sin[(A + Dm)/2]/sin(A/2)." },
    { k: "Formula", c: "prism", q: "Deviation by a thin prism?", a: "δ = (n − 1)A." },
    { k: "Formula", c: "inst", q: "Magnification of a telescope (normal)?", a: "f_o/f_e." },
    { k: "Formula", c: "inst", q: "Magnification of a compound microscope?", a: "≈ (L/f_o)(D/f_e)." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A shaving mirror",
      text: "<p>A concave mirror of focal length 10 cm is used for shaving. The face is 5 cm from it.</p>",
      qs: [
        { q: "Find the image position and magnification.", m: 2, type: "Mirror", c: "mirror", hint: "u = −5, f = −10.", points: [{ p: "1/v = −1/10 + 1/5 = 1/10 ⇒ v = +10 cm", m: 1, k: ["+10", "10 cm"] }, { p: "m = −v/u = +2", m: 1, k: ["+2", "2"] }], structure: ["v, m."], model: "<p>u = −5 cm, f = −10 cm. 1/v = 1/f − 1/u = −1/10 + 1/5 = 1/10 ⇒ <b>v = +10 cm</b>. m = −v/u = <b>+2</b>.</p>" },
        { q: "Describe the image.", m: 1, type: "Nature", c: "mirror", hint: "Signs.", points: [{ p: "Virtual, erect, twice the size, behind the mirror", m: 1, k: ["virtual", "erect"] }], structure: ["One line."], model: "<p><b>Virtual, erect and magnified (2×)</b>, 10 cm behind the mirror.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "A coin in a bucket",
      text: "<p>A coin lies at the bottom of a bucket filled with water (n = 4/3) to a depth of 12 cm.</p>",
      qs: [
        { q: "How deep does the coin appear?", m: 1, type: "Apparent depth", c: "refr", hint: "Real/n.", points: [{ p: "12/(4/3) = 9 cm", m: 1, k: ["9"] }], structure: ["One line."], model: "<p>Apparent depth = 12/(4/3) = <b>9 cm</b>.</p>" },
        { q: "Find the critical angle for water and say what happens to light from the coin striking the surface at 60°.", m: 2, type: "TIR", c: "tir", hint: "sin C = 3/4.", points: [{ p: "sin C = 3/4 ⇒ C ≈ 48.6°", m: 1, k: ["48.6", "3/4"] }, { p: "60° > C ⇒ total internal reflection", m: 1, k: ["total internal", "tir"] }], structure: ["C, result."], model: "<p>sin C = 1/n = 3/4 ⇒ <b>C ≈ 48.6°</b>. At 60° (> C) the light is <b>totally internally reflected</b> back into the water.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Making a lens",
      text: "<p>A biconvex lens is ground with both radii 20 cm from glass of n = 1.5.</p>",
      qs: [
        { q: "Find its focal length and power.", m: 2, type: "Lens maker", c: "lens", hint: "R₁ = +20, R₂ = −20.", points: [{ p: "1/f = 0.5(1/20 + 1/20) = 1/20 ⇒ f = 20 cm", m: 1, k: ["20 cm", "1/20"] }, { p: "P = 1/0.2 = +5 D", m: 1, k: ["+5", "5 d"] }], structure: ["f, P."], model: "<p>1/f = (n − 1)(1/R₁ − 1/R₂) = 0.5(1/20 − (−1/20)) = 1/20 ⇒ <b>f = 20 cm</b>; P = 1/0.2 m = <b>+5 D</b>.</p>" },
        { q: "An object is 30 cm from this lens. Find the image.", m: 2, type: "Lens formula", c: "lens", hint: "u = −30.", points: [{ p: "1/v = 1/20 − 1/30 = 1/60 ⇒ v = +60 cm", m: 1, k: ["60"] }, { p: "m = v/u = −2: real, inverted, magnified", m: 1, k: ["−2", "-2", "real"] }], structure: ["v, m."], model: "<p>1/v = 1/f + 1/u = 1/20 − 1/30 = 1/60 ⇒ <b>v = +60 cm</b>; m = v/u = <b>−2</b> (real, inverted, twice the size).</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Spectacles and combinations",
      text: "<p>An optician combines a convex lens of +5 D with a concave lens of focal length 50 cm in contact.</p>",
      qs: [
        { q: "Find the power and focal length of the combination.", m: 2, type: "Combination", c: "power", hint: "P = P₁ + P₂.", points: [{ p: "Concave: −2 D; total +3 D", m: 1, k: ["+3", "3 d"] }, { p: "f = 1/3 m ≈ 33.3 cm (converging)", m: 1, k: ["33.3"] }], structure: ["P, f."], model: "<p>Concave lens: P = 1/(−0.5) = −2 D. Total P = 5 − 2 = <b>+3 D</b> ⇒ f = 1/3 m ≈ <b>33.3 cm</b> (converging).</p>" },
        { q: "The +5 D lens (n = 1.5) is dipped in water (n = 4/3). Find its new focal length.", m: 2, type: "Lens in medium", c: "lens", hint: "(n_g/n_w − 1).", points: [{ p: "(1.5/(4/3) − 1) = 0.125 vs 0.5", m: 1, k: ["0.125"] }, { p: "f = 4 × 20 = 80 cm", m: 1, k: ["80"] }], structure: ["Factor, f."], model: "<p>In water, (n<sub>g</sub>/n<sub>w</sub> − 1) = 1.125 − 1 = 0.125, a quarter of 0.5. So f becomes <b>4 × 20 = 80 cm</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Looking near and far",
      text: "<p>A student builds (i) a compound microscope with f<sub>o</sub> = 1 cm, f<sub>e</sub> = 2.5 cm and tube length 16 cm, and (ii) a telescope with f<sub>o</sub> = 100 cm and f<sub>e</sub> = 5 cm. Take D = 25 cm.</p>",
      qs: [
        { q: "Find the magnifying power of the microscope (final image at infinity).", m: 2, type: "Microscope", c: "inst", hint: "(L/f_o)(D/f_e).", points: [{ p: "m ≈ (16/1)(25/2.5)", m: 1, k: ["16", "25/2.5"] }, { p: "= 160", m: 1, k: ["160"] }], structure: ["Formula, value."], model: "<p>m ≈ (L/f<sub>o</sub>)(D/f<sub>e</sub>) = 16 × 10 = <b>160</b>.</p>" },
        { q: "Find the magnifying power and length of the telescope in normal adjustment, and explain why its objective has a large focal length and aperture.", m: 3, type: "Telescope", c: "inst", hint: "f_o/f_e.", points: [{ p: "m = 100/5 = 20", m: 1, k: ["20"] }, { p: "Length = 105 cm", m: 1, k: ["105"] }, { p: "Large f_o gives high magnification; large aperture gathers more light and improves resolution", m: 1, k: ["light", "resolution", "magnification"] }], structure: ["m, length, reason."], model: "<p>m = f<sub>o</sub>/f<sub>e</sub> = <b>20</b>; length = f<sub>o</sub> + f<sub>e</sub> = <b>105 cm</b>.</p><p>A <b>long f<sub>o</sub></b> gives higher magnification; a <b>large aperture</b> collects more light, so faint objects are visible and fine detail is resolved.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "mirror", q: "The focal length of a mirror of radius of curvature 30 cm is:", o: ["15 cm", "30 cm", "60 cm", "7.5 cm"], a: 0, hint: "R/2.", why: "<b>15 cm</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "power", q: "A convex lens of focal length 20 cm has power:", o: ["+5 D", "−5 D", "+0.05 D", "+20 D"], a: 0, hint: "1/0.2.", why: "<b>+5 D</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "tir", q: "Optical fibres work on the principle of:", o: ["Total internal reflection", "Dispersion", "Diffraction", "Interference"], a: 0, hint: "Trapped light.", why: "<b>TIR</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "mirror", q: "A convex mirror (f = +20 cm) has an object at 20 cm. The image is at:", o: ["+10 cm", "−10 cm", "+20 cm", "Infinity"], a: 0, hint: "1/v = 1/f − 1/u.", why: "<b>+10 cm</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "tir", q: "The critical angle for glass of n = 1.5 is about:", o: ["41.8°", "48.6°", "30°", "60°"], a: 0, hint: "sin⁻¹(2/3).", why: "<b>41.8°</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "lens", q: "A convex lens (f = 20 cm) forms an image of an object at 10 cm. The image is:", o: ["Virtual, at 20 cm, m = +2", "Real, at 20 cm", "Virtual, at 10 cm", "At infinity"], a: 0, hint: "Inside f.", why: "<b>Virtual, v = −20 cm, m = +2</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "prism", q: "A 60° prism gives minimum deviation 30°. Its refractive index is:", o: ["√2", "1.5", "√3", "2"], a: 0, hint: "sin 45°/sin 30°.", why: "<b>√2 ≈ 1.414</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "lens", q: "A glass lens (n = 1.5) of f = 20 cm in air is placed in water (n = 4/3). Its focal length becomes:", o: ["80 cm", "20 cm", "40 cm", "15 cm"], a: 0, hint: "Factor 4.", why: "<b>80 cm</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "tir", q: "Diamonds sparkle brilliantly.", r: "Diamond has a very small critical angle, so light undergoes repeated total internal reflection.", a: 0, hint: "C ≈ 24°.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "inst", q: "A telescope's objective has a large aperture.", r: "A large aperture collects more light and gives better resolution.", a: 0, hint: "Light gathering.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "refr", q: "The frequency of light changes when it enters water.", r: "The speed of light decreases in water.", a: 3, hint: "f fixed.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "mirror", q: "A convex mirror always forms a virtual, erect, diminished image.", a: true, hint: "Rear-view mirror.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "power", q: "A concave lens has positive power.", a: false, hint: "Diverging.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "tir", q: "TIR can occur when light goes from air into glass.", a: false, hint: "Denser to rarer.", why: "False." },
    { id: "q15", t: "match", d: "E", m: 4, c: "mirror", q: "Match the device with the optical part used.", pairs: [["Shaving mirror", "Concave mirror"], ["Rear-view mirror", "Convex mirror"], ["Magnifying glass", "Convex lens"], ["Endoscope", "Optical fibres"]], hint: "Everyday uses.", why: "Standard uses." },
    { id: "q16", t: "match", d: "M", m: 4, c: "lens", q: "Match the formula with its name.", pairs: [["1/v + 1/u = 1/f", "Mirror formula"], ["1/v − 1/u = 1/f", "Lens formula"], ["(n − 1)(1/R₁ − 1/R₂)", "Lens maker's formula"], ["n₂/v − n₁/u = (n₂ − n₁)/R", "Single curved surface"]], hint: "Signs.", why: "Standard formulas." },
    { id: "q17", t: "match", d: "M", m: 4, c: "inst", q: "Match the instrument with its magnifying power.", pairs: [["Simple microscope (near point)", "1 + D/f"], ["Simple microscope (infinity)", "D/f"], ["Compound microscope", "(L/f_o)(D/f_e)"], ["Telescope (normal)", "f_o/f_e"]], hint: "Standard.", why: "Standard results." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "tir", q: "sin C = 1/______.", acc: ["n", "μ"], hint: "Refractive index.", why: "<b>n</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "refr", q: "A coin under 12 cm of water (n = 4/3) appears ______ cm deep.", acc: ["9"], hint: "Real/n.", why: "<b>9</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "power", q: "+5 D and −2 D lenses in contact give ______ D.", acc: ["+3", "3"], hint: "Add.", why: "<b>+3</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "prism", q: "A thin prism of angle 5° and n = 1.5 deviates light by ______°.", acc: ["2.5"], hint: "(n − 1)A.", why: "<b>2.5</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "power", q: "Name the SI unit of power of a lens.", acc: ["dioptre", "diopter", "d"], hint: "m⁻¹.", why: "<b>Dioptre</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "inst", q: "Magnifying power of a telescope with f_o = 100 cm and f_e = 5 cm (normal adjustment)?", acc: ["20"], hint: "f_o/f_e.", why: "<b>20</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "mirror", q: "An object is placed 30 cm in front of a concave mirror of focal length 15 cm. Find the position, magnification and nature of the image.", hint: "u = −30, f = −15.", why: "", points: [{ p: "1/v = −1/15 + 1/30 = −1/30", m: 1, k: ["−1/30", "-1/30"] }, { p: "v = −30 cm; m = −1", m: 1, k: ["−30", "-30", "−1"] }, { p: "Real, inverted, same size, at C", m: 1, k: ["real", "inverted", "same size"] }], model: "<p>u = −30 cm, f = −15 cm. 1/v = 1/f − 1/u = −1/15 + 1/30 = −1/30 ⇒ <b>v = −30 cm</b>.</p><p>m = −v/u = <b>−1</b>: the image is <b>real, inverted and the same size</b>, at the centre of curvature.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "curved", q: "Light from a point 60 cm away in air falls on a convex glass surface (n = 1.5, R = 20 cm). Find where the image forms.", hint: "n₂/v − n₁/u = (n₂ − n₁)/R.", why: "", points: [{ p: "1.5/v − 1/(−60) = 0.5/20", m: 1, k: ["0.5/20", "1.5/v"] }, { p: "1.5/v = 1/40 − 1/60 = 1/120", m: 1, k: ["1/120"] }, { p: "v = 180 cm inside the glass (real)", m: 1, k: ["180"] }], model: "<p>n₁ = 1, n₂ = 1.5, u = −60 cm, R = +20 cm. 1.5/v + 1/60 = 0.5/20 = 1/40 ⇒ 1.5/v = 1/40 − 1/60 = 1/120 ⇒ <b>v = +180 cm</b>, a real image inside the glass.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "lens", q: "Derive the lens maker's formula (outline) and use it for a biconvex lens with R = 20 cm on both sides and n = 1.5.", hint: "Two surfaces.", why: "", points: [{ p: "Surface 1: n/v₁ − 1/u = (n − 1)/R₁", m: 1, k: ["(n − 1)/r₁"] }, { p: "Surface 2: 1/v − n/v₁ = (1 − n)/R₂", m: 1, k: ["(1 − n)/r₂"] }, { p: "Add: 1/v − 1/u = (n − 1)(1/R₁ − 1/R₂) = 1/f", m: 1, k: ["(n − 1)(1/r₁ − 1/r₂)"] }, { p: "f = 20 cm", m: 1, k: ["20"] }], model: "<p>At the first surface, the image I₁ forms at v₁: n/v₁ − 1/u = (n − 1)/R₁. I₁ is the object for the second surface: 1/v − n/v₁ = (1 − n)/R₂.</p><p>Adding: 1/v − 1/u = (n − 1)(1/R₁ − 1/R₂). For u = ∞, v = f: <b>1/f = (n − 1)(1/R₁ − 1/R₂)</b>.</p><p>With R₁ = +20, R₂ = −20, n = 1.5: 1/f = 0.5 × 2/20 ⇒ <b>f = 20 cm</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "prism", q: "Derive the relation n = sin[(A + D_m)/2]/sin(A/2) for a prism and find n for A = 60°, D_m = 30°.", hint: "At minimum deviation r₁ = r₂.", why: "", points: [{ p: "A = r₁ + r₂; δ = i + e − A", m: 1, k: ["r₁ + r₂", "i + e − a"] }, { p: "At D_m: i = e, r = A/2, i = (A + D_m)/2", m: 1, k: ["a/2", "(a + d_m)/2"] }, { p: "n = sin i/sin r = sin[(A + D_m)/2]/sin(A/2)", m: 1, k: ["sin"] }, { p: "n = sin 45°/sin 30° = √2", m: 1, k: ["√2", "1.414"] }], model: "<p>In the prism, A = r₁ + r₂ and δ = i + e − A. At minimum deviation the ray passes symmetrically: i = e, r₁ = r₂ = A/2, so D<sub>m</sub> = 2i − A ⇒ i = (A + D<sub>m</sub>)/2.</p><p>Snell: <b>n = sin[(A + D<sub>m</sub>)/2]/sin(A/2)</b>.</p><p>For A = 60°, D<sub>m</sub> = 30°: n = sin 45°/sin 30° = <b>√2 ≈ 1.414</b>.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "inst", q: "(a) Draw (describe) the ray diagram of a compound microscope with the final image at the near point and derive its magnifying power. (b) A microscope has f_o = 1 cm, f_e = 2.5 cm and tube length 16 cm. Find m for the final image at infinity. (c) Why must both lenses have short focal lengths?", hint: "m = m_o × m_e.", why: "", points: [{ p: "(a) Objective forms real, inverted, magnified image within f_e of eyepiece", m: 1, k: ["real", "inverted"] }, { p: "(a) Eyepiece acts as simple microscope giving virtual final image at D", m: 1, k: ["virtual", "simple microscope"] }, { p: "(a) m = m_o m_e = (v_o/u_o)(1 + D/f_e) ≈ (L/f_o)(1 + D/f_e)", m: 1, k: ["m_o", "1 + d/f_e"] }, { p: "(b) m ≈ (16/1)(25/2.5)", m: 1, k: ["16", "10"] }, { p: "(b) = 160", m: 1, k: ["160"] }, { p: "(c) m ∝ 1/f_o and 1/f_e", m: 1, k: ["1/f", "short"] }], model: "<p>(a) The <b>objective</b> forms a real, inverted, magnified image A′B′ of the tiny object, just inside the focus of the eyepiece. The <b>eyepiece</b> works as a simple magnifier and gives a virtual, enlarged final image at the near point D.</p><p>m = m<sub>o</sub> × m<sub>e</sub> = (v<sub>o</sub>/|u<sub>o</sub>|)(1 + D/f<sub>e</sub>) ≈ <b>(L/f<sub>o</sub>)(1 + D/f<sub>e</sub>)</b>.</p><p>(b) For the final image at infinity: m ≈ (L/f<sub>o</sub>)(D/f<sub>e</sub>) = 16 × 10 = <b>160</b>.</p><p>(c) m increases as f<sub>o</sub> and f<sub>e</sub> decrease, so <b>both are kept short</b> for high magnification.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "tir", q: "Doctors look inside the stomach with an endoscope because it uses:", o: ["Optical fibres (TIR)", "X-rays", "Ultrasound", "A prism"], a: 0, hint: "Light pipes.", why: "<b>Optical fibres</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "refr", q: "A swimming pool looks shallower than it is because:", o: ["Light refracts away from the normal on leaving water", "Water absorbs light", "Light reflects at the bottom", "TIR at the surface"], a: 0, hint: "Apparent depth.", why: "<b>Refraction</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "mirror", passage: "Car rear-view mirrors are convex.", q: "They are used because they give:", o: ["A wide field of view with erect images", "Magnified images", "Real images", "Inverted images"], a: 0, hint: "Diminished, erect.", why: "<b>Wide view</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "mirror", passage: "A car is 20 m behind the convex mirror (f = +1 m).", q: "Its image is about:", o: ["0.95 m behind the mirror", "1 m in front", "20 m behind", "At infinity"], a: 0, hint: "1/v = 1 + 1/20.", why: "v = 20/21 ≈ <b>0.95 m</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "mirror", passage: "The mirror carries the warning 'Objects in mirror are closer than they appear'.", q: "This is because the image is:", o: ["Diminished, so objects look farther away", "Magnified", "Inverted", "Real"], a: 0, hint: "m < 1.", why: "<b>Diminished</b>." }
  ],
  find: {
    mcq: [
      { s: "1/v + 1/u = 1/f.", o: ["Mirror formula", "Lens formula", "Snell's law", "Prism formula"], a: 0, c: "mirror", d: "E", why: "<b>Mirror</b>." },
      { s: "Image is virtual, erect and twice the size in a shaving mirror.", o: ["Concave mirror, object inside f", "Convex mirror", "Lens maker", "TIR"], a: 0, c: "mirror", d: "M", why: "<b>Concave mirror</b>." },
      { s: "n₁ sin i = n₂ sin r.", o: ["Snell's law", "Mirror formula", "Lens maker", "Critical angle"], a: 0, c: "refr", d: "E", why: "<b>Snell</b>." },
      { s: "A pool looks shallower than it is.", o: ["Apparent depth (refraction)", "TIR", "Reflection", "Dispersion"], a: 0, c: "refr", d: "M", why: "<b>Apparent depth</b>." },
      { s: "sin C = 1/n.", o: ["Total internal reflection", "Snell", "Prism", "Power"], a: 0, c: "tir", d: "E", why: "<b>TIR</b>." },
      { s: "Light trapped and guided inside a thin glass thread.", o: ["Optical fibre (TIR)", "Lens", "Mirror", "Prism"], a: 0, c: "tir", d: "M", why: "<b>Fibre</b>." },
      { s: "n₂/v − n₁/u = (n₂ − n₁)/R.", o: ["Refraction at a spherical surface", "Lens formula", "Mirror formula", "Prism"], a: 0, c: "curved", d: "E", why: "<b>Curved surface</b>." },
      { s: "Image formed inside a glass ball by its front surface.", o: ["Refraction at a spherical surface", "TIR", "Telescope", "Power"], a: 0, c: "curved", d: "C", why: "<b>Curved surface</b>." },
      { s: "(n − 1)(1/R₁ − 1/R₂).", o: ["Lens maker's formula", "Mirror formula", "Snell", "Telescope"], a: 0, c: "lens", d: "E", why: "<b>Lens maker</b>." },
      { s: "A lens's focal length grows four times in water.", o: ["Lens maker's formula in a medium", "TIR", "Mirror", "Prism"], a: 0, c: "lens", d: "M", why: "<b>Lens maker</b>." },
      { s: "P = 1/f in dioptre.", o: ["Power of a lens", "Magnification", "Critical angle", "Deviation"], a: 0, c: "power", d: "E", why: "<b>Power</b>." },
      { s: "+5 D and −2 D give +3 D.", o: ["Lenses in contact", "Prism", "Mirror", "TIR"], a: 0, c: "power", d: "M", why: "<b>Combination</b>." },
      { s: "sin[(A + Dm)/2]/sin(A/2).", o: ["Prism refractive index", "Lens maker", "Snell", "Telescope"], a: 0, c: "prism", d: "M", why: "<b>Prism</b>." },
      { s: "δ = (n − 1)A.", o: ["Thin prism deviation", "Lens formula", "Power", "Mirror"], a: 0, c: "prism", d: "C", why: "<b>Thin prism</b>." },
      { s: "f_o/f_e in normal adjustment.", o: ["Telescope", "Microscope", "Prism", "Mirror"], a: 0, c: "inst", d: "E", why: "<b>Telescope</b>." },
      { s: "(L/f_o)(D/f_e) ≈ 160.", o: ["Compound microscope", "Telescope", "Simple microscope", "Prism"], a: 0, c: "inst", d: "C", why: "<b>Compound microscope</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["m = −v/u.", "Spherical mirrors and mirror formula", "mirror"], ["Apparent depth.", "Refraction and Snell's law", "refr"], ["sin C = 1/n.", "Total internal reflection", "tir"], ["1/v − 1/u = 1/f.", "Thin lens formula and lens maker's formula", "lens"], ["P₁ + P₂.", "Power and combination of lenses", "power"], ["f_o/f_e.", "Microscopes and telescopes", "inst"]] }
    ],
    wrong: [
      { stmts: ["f = R/2.", "A convex mirror forms real images.", "m = −v/u for mirrors.", "A concave mirror can form virtual images."], a: 1, c: "mirror", why: "A convex mirror forms <b>virtual</b> images." },
      { stmts: ["sin C = 1/n.", "TIR needs light going from denser to rarer.", "Diamond has a large critical angle.", "Optical fibres use TIR."], a: 2, c: "tir", why: "Diamond's C is <b>small</b> (≈ 24°)." },
      { stmts: ["P = 1/f.", "Concave lens: negative power.", "Powers in contact multiply.", "f = 20 cm gives +5 D."], a: 2, c: "power", why: "Powers <b>add</b>." }
    ],
    para: [
      { target: "Total internal reflection", c: "tir", sents: ["A doctor slid a thin flexible tube down a patient's throat.", "Light travelled along glass fibres inside it, bouncing off the walls without escaping.", "The clinic was clean.", "The patient was calm."], a: 1, why: "<b>TIR</b>." },
      { target: "Power and combination of lenses", c: "power", sents: ["An optician placed two lenses together in a trial frame.", "She added their dioptre values to get the overall power.", "The frame was metal.", "The shop was busy."], a: 1, why: "<b>Combination</b>." },
      { target: "Microscopes and telescopes", c: "inst", sents: ["Students looked at Jupiter's moons from the school roof.", "Their instrument used a long-focus objective and a short-focus eyepiece.", "It was a clear night.", "They brought snacks."], a: 1, why: "<b>Telescope</b>." }
    ],
    explain: [
      { s: "A glass lens is weaker under water.", o: ["(n_g/n_w − 1) is smaller than (n_g − 1)", "Water bends light more", "Lens shape changes", "TIR occurs"], a: 0, c: "lens", why: "<b>Lens maker in a medium</b>." },
      { s: "Objects in a rear-view mirror look farther than they are.", o: ["Convex mirror forms diminished images", "Image is magnified", "Image is real", "TIR"], a: 0, c: "mirror", why: "<b>Diminished</b>." },
      { s: "Light stays inside an optical fibre.", o: ["It hits the walls at angles greater than C", "The fibre is a mirror", "Light slows to zero", "Diffraction"], a: 0, c: "tir", why: "<b>i > C</b>." },
      { s: "A microscope needs short-focus lenses.", o: ["Magnification ∝ 1/f_o and 1/f_e", "To be portable", "To reduce light", "To make images real"], a: 0, c: "inst", why: "<b>m ∝ 1/f</b>." }
    ]
  }
});
