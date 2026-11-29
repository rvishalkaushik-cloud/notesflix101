/* Revision Arena · Class X Science · Chapter 9 · Light: Reflection and Refraction (rationalised syllabus). Original cases; every numerical recomputed. */
NFArena.register({
  id: "sci10-ch9", cls: "X", subject: "Science", unit: "Physics · Chapter", num: "9",
  title: "Light: Reflection and Refraction",
  tagline: "Laws of reflection, plane and spherical mirrors, image formation and the mirror formula, refraction and refractive index, the glass slab, lenses, the lens formula, magnification and power.",
  notesLink: "../#sci10-ch9",
  concepts: {
    refl: { n: "Laws of reflection and plane mirror", s: "mirror" },
    sph: { n: "Spherical mirrors and their images", s: "mirror" },
    mform: { n: "Mirror formula and magnification", s: "mcalc" },
    refr: { n: "Refraction and refractive index", s: "refr" },
    lens: { n: "Lenses and their images", s: "lens" },
    lform: { n: "Lens formula and power", s: "lens" }
  },
  overview: {
    text: "Light travels in straight lines. At a shiny surface it <b>reflects</b>: angle of incidence = angle of reflection. A <b>plane mirror</b> gives a virtual, erect, same-size image. <b>Concave</b> and <b>convex</b> mirrors form images that depend on the object position; we find them with the <b>mirror formula 1/v + 1/u = 1/f</b> and <b>magnification m = −v/u</b>, using the New Cartesian <b>sign convention</b>. When light passes from one medium to another it <b>refracts</b> (bends); <b>Snell's law</b> says sin i / sin r is constant, and <b>refractive index n = c/v</b>. <b>Convex</b> and <b>concave lenses</b> follow the <b>lens formula 1/v − 1/u = 1/f</b>, <b>m = v/u</b> and <b>power P = 1/f</b> (f in metres, unit dioptre).",
    points: [
      "R = 2f for spherical mirrors.",
      "Concave mirror and convex lens: f negative / positive respectively in the sign convention.",
      "Air → glass: light slows down and bends towards the normal.",
      "f = −25 cm → P = 1/(−0.25 m) = −4 D."
    ],
    map: {
      center: "Light",
      branches: [
        { t: "Reflection", c: ["Two laws", "Plane mirror", "Concave, convex"] },
        { t: "Mirror maths", c: ["1/v + 1/u = 1/f", "m = −v/u", "Signs"] },
        { t: "Refraction", c: ["Snell's law", "n = c/v", "Glass slab"] },
        { t: "Lenses", c: ["Convex, concave", "1/v − 1/u = 1/f", "P = 1/f"] }
      ]
    }
  },
  sections: [
    {
      id: "mirror", title: "Reflection and mirrors", sub: "Plane and spherical", icon: "🪞", color: "#2F6BFF",
      quick: [
        "<b>Laws of reflection</b>: (i) angle of incidence = angle of reflection; (ii) the incident ray, the normal at the point of incidence and the reflected ray lie in the <b>same plane</b>.",
        "<b>Plane mirror</b> image: <b>virtual and erect</b>, same size, as far behind the mirror as the object is in front, and <b>laterally inverted</b>.",
        "<b>Spherical mirrors</b>: <b>concave</b> (reflecting surface curved inwards, converging) and <b>convex</b> (curved outwards, diverging). Terms: pole P, centre of curvature C, radius R, principal axis, principal focus F, focal length f, with <b>R = 2f</b>.",
        "<b>Concave mirror images</b>: object at infinity → at F, point-sized; beyond C → between F and C, diminished; at C → at C, same size; between C and F → beyond C, enlarged (all real, inverted); at F → at infinity; between P and F → behind mirror, <b>virtual, erect, enlarged</b>.",
        "<b>Convex mirror</b>: image always behind the mirror between P and F, <b>virtual, erect, diminished</b>.",
        "<b>Uses</b>: concave — torches, headlights, shaving mirrors, dentists' mirrors, solar furnaces; convex — <b>rear-view mirrors</b> (erect image, wider field of view)."
      ],
      cards: [
        { t: "Mirror hook", tag: "hook", b: "<p><b>“Concave can do anything; convex is always small and upright.”</b></p>" }
      ],
      exam: ["Draw ray diagrams for a concave mirror with the object beyond C and between P and F.", "Why are convex mirrors used as rear-view mirrors?"]
    },
    {
      id: "mcalc", title: "Mirror formula", sub: "Signs and numbers", icon: "📐", color: "#12B5A6",
      quick: [
        "<b>New Cartesian sign convention</b>: distances measured from the <b>pole</b>; distances in the direction of incident light (to the right) are <b>positive</b>, against it <b>negative</b>; heights above the principal axis positive, below negative.",
        "The object is placed to the left, so <b>u is always negative</b>. For a concave mirror f is <b>negative</b>; for a convex mirror f is <b>positive</b>.",
        "<b>Mirror formula</b>: <b>1/v + 1/u = 1/f</b>.",
        "<b>Magnification</b>: <b>m = h′/h = −v/u</b>. Negative m → real, inverted; positive m → virtual, erect. |m| > 1 enlarged, < 1 diminished.",
        "<b>Example</b>: concave, f = −10 cm, u = −15 cm: 1/v = −1/10 + 1/15 = −1/30 → v = −30 cm; m = −(−30)/(−15) = −2 → real, inverted, twice the size.",
        "<b>Example</b>: convex, f = +20 cm, u = −20 cm: 1/v = 1/20 + 1/20 = 1/10 → v = +10 cm; m = −10/(−20) = +0.5 → virtual, erect, half size."
      ],
      cards: [
        { t: "Formula hook", tag: "hook", b: "<p><b>“Mirror adds (1/v + 1/u), lens subtracts (1/v − 1/u).”</b></p>" }
      ],
      exam: ["State the sign convention for spherical mirrors.", "Find image position and nature: concave mirror f = 15 cm, object at 30 cm."]
    },
    {
      id: "refr", title: "Refraction", sub: "Bending of light", icon: "🌊", color: "#FF8A1F",
      quick: [
        "<b>Refraction</b> is the change in direction of light when it passes from one transparent medium into another, because its <b>speed changes</b>. Examples: a pencil in water looks bent; a pool looks shallower than it is.",
        "Going from a rarer to a <b>denser</b> medium (air → glass), light slows down and bends <b>towards the normal</b>; denser → rarer, it bends <b>away from the normal</b>. A ray along the normal does not bend.",
        "<b>Laws of refraction</b>: (i) incident ray, refracted ray and normal lie in one plane; (ii) <b>Snell's law</b>: sin i / sin r = constant for a given pair of media and colour of light.",
        "<b>Refractive index</b>: n = speed of light in vacuum / speed in the medium = <b>c/v</b>. Glass n ≈ 1.5 → v = 3 × 10⁸ / 1.5 = <b>2 × 10⁸ m/s</b>. Diamond (2.42) has one of the highest values.",
        "Optical density is not mass density: a medium with higher n is <b>optically denser</b> (e.g. kerosene is optically denser than water but lighter).",
        "<b>Glass slab</b>: light bends towards the normal on entering and away on leaving; the <b>emergent ray is parallel</b> to the incident ray but <b>laterally displaced</b>."
      ],
      cards: [
        { t: "Bending hook", tag: "hook", b: "<p><b>“Slow down, bend toward; speed up, bend away.”</b></p>" }
      ],
      exam: ["Why does the emergent ray from a glass slab run parallel to the incident ray?", "Find the speed of light in a medium of refractive index 1.5."]
    },
    {
      id: "lens", title: "Lenses and power", sub: "Convex and concave", icon: "🔍", color: "#7B4DFF",
      quick: [
        "A <b>convex lens</b> is thicker in the middle and <b>converges</b> light; a <b>concave lens</b> is thicker at the edges and <b>diverges</b> it. Terms: optical centre O, principal foci F₁ and F₂, focal length f.",
        "<b>Convex lens images</b>: object at infinity → at F₂; beyond 2F₁ → between F₂ and 2F₂, diminished; at 2F₁ → at 2F₂, same size; between F₁ and 2F₁ → beyond 2F₂, enlarged (all real, inverted); at F₁ → at infinity; between F₁ and O → same side, <b>virtual, erect, enlarged</b> (magnifying glass).",
        "<b>Concave lens</b>: image always between F₁ and O, <b>virtual, erect, diminished</b>.",
        "<b>Lens formula</b>: <b>1/v − 1/u = 1/f</b>; <b>m = h′/h = v/u</b>. Convex lens f positive, concave lens f negative.",
        "<b>Example</b>: convex, f = +10 cm, u = −15 cm: 1/v = 1/10 − 1/15 = 1/30 → v = +30 cm; m = 30/(−15) = −2 → real, inverted, enlarged.",
        "<b>Power P = 1/f</b> (f in metres), unit <b>dioptre (D)</b>. Convex lens positive, concave negative: f = +0.5 m → +2 D; f = −25 cm → −4 D. Powers of lenses in contact add."
      ],
      cards: [
        { t: "Power hook", tag: "hook", b: "<p><b>“Short focal length, strong lens: P = 1/f in metres.”</b></p>" }
      ],
      exam: ["Draw the ray diagram for a convex lens used as a magnifying glass.", "Find the power of a concave lens of focal length 25 cm."]
    }
  ],
  flashcards: [
    { k: "Reflection", c: "refl", q: "First law of reflection?", a: "Angle of incidence = angle of reflection." },
    { k: "Reflection", c: "refl", q: "Nature of a plane mirror image?", a: "Virtual, erect, same size, laterally inverted." },
    { k: "Mirrors", c: "sph", q: "Relation between R and f?", a: "R = 2f." },
    { k: "Mirrors", c: "sph", q: "Mirror used in vehicle headlights?", a: "Concave mirror." },
    { k: "Mirrors", c: "sph", q: "Image in a convex mirror?", a: "Virtual, erect, diminished." },
    { k: "Mirrors", c: "sph", q: "Object position for virtual image in concave mirror?", a: "Between P and F." },
    { k: "Formula", c: "mform", q: "Mirror formula?", a: "1/v + 1/u = 1/f." },
    { k: "Formula", c: "mform", q: "Mirror magnification?", a: "m = −v/u = h′/h." },
    { k: "Formula", c: "mform", q: "Sign of f for a concave mirror?", a: "Negative." },
    { k: "Refraction", c: "refr", q: "Air to glass: towards or away from normal?", a: "Towards the normal." },
    { k: "Refraction", c: "refr", q: "Snell's law?", a: "sin i / sin r = constant." },
    { k: "Refraction", c: "refr", q: "Refractive index in terms of speed?", a: "n = c / v." },
    { k: "Refraction", c: "refr", q: "Emergent ray from a glass slab?", a: "Parallel to incident ray, laterally shifted." },
    { k: "Lenses", c: "lens", q: "Lens that converges light?", a: "Convex lens." },
    { k: "Lenses", c: "lens", q: "Image by a concave lens?", a: "Virtual, erect, diminished." },
    { k: "Power", c: "lform", q: "Lens formula?", a: "1/v − 1/u = 1/f." },
    { k: "Power", c: "lform", q: "SI unit of power of a lens?", a: "Dioptre (D)." },
    { k: "Power", c: "lform", q: "Power of a lens of f = +50 cm?", a: "+2 D." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Getting ready for school",
      text: "<p>A girl stands 1.5 m in front of a plane mirror on her cupboard and notices that her right hand appears as the left hand of her image.</p>",
      qs: [
        { q: "How far is the image from the girl?", m: 1, type: "Plane mirror", c: "refl", hint: "Behind the mirror.", points: [{ p: "1.5 m behind mirror → 3 m from her", m: 1, k: ["3 m", "3"] }], structure: ["One line."], model: "<p>The image is 1.5 m behind the mirror, so <b>3 m</b> from her.</p>" },
        { q: "State two features of this image.", m: 2, type: "Nature", c: "refl", hint: "Left-right.", points: [{ p: "Virtual and erect, same size", m: 1, k: ["virtual", "erect"] }, { p: "Laterally inverted", m: 1, k: ["lateral"] }], structure: ["Two features."], model: "<p>The image is <b>virtual, erect and the same size</b>, and <b>laterally inverted</b> (left and right swap).</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "A bus driver's mirror",
      text: "<p>A bus has a mirror bulging outwards near the driver, showing a wide view of the traffic behind, though the vehicles look smaller.</p>",
      qs: [
        { q: "Name the mirror and the nature of the image.", m: 2, type: "Convex", c: "sph", hint: "Bulging out.", points: [{ p: "Convex mirror", m: 1, k: ["convex"] }, { p: "Virtual, erect, diminished", m: 1, k: ["virtual", "erect", "diminished"] }], structure: ["Mirror, image."], model: "<p>A <b>convex mirror</b>; the image is <b>virtual, erect and diminished</b>.</p>" },
        { q: "Why is it preferred over a plane mirror here?", m: 1, type: "Use", c: "sph", hint: "View.", points: [{ p: "Wider field of view", m: 1, k: ["wider", "field"] }], structure: ["One line."], model: "<p>It gives an erect image with a much <b>wider field of view</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Lab bench with a concave mirror",
      text: "<p>In a lab, a candle is placed 30 cm in front of a concave mirror of focal length 15 cm.</p>",
      qs: [
        { q: "Find the image distance.", m: 2, type: "Mirror formula", c: "mform", hint: "1/v + 1/u = 1/f.", points: [{ p: "u = −30, f = −15: 1/v = −1/15 + 1/30", m: 1, k: ["1/v", "-1/15"] }, { p: "v = −30 cm (30 cm in front)", m: 1, k: ["-30", "30 cm"] }], structure: ["Formula, value."], model: "<p>u = −30 cm, f = −15 cm. 1/v = 1/f − 1/u = −1/15 + 1/30 = −1/30, so <b>v = −30 cm</b>: the image is 30 cm in front of the mirror (at C).</p>" },
        { q: "Find the magnification and describe the image.", m: 2, type: "Magnification", c: "mform", hint: "m = −v/u.", points: [{ p: "m = −(−30)/(−30) = −1", m: 1, k: ["-1"] }, { p: "Real, inverted, same size", m: 1, k: ["real", "inverted", "same size"] }], structure: ["m, nature."], model: "<p>m = −v/u = −(−30)/(−30) = <b>−1</b>. The image is <b>real, inverted and the same size</b> as the candle.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "The bent straw",
      text: "<p>A straw in a glass of water looks broken at the surface. Water has refractive index 4/3; the speed of light in air is 3 × 10⁸ m/s.</p>",
      qs: [
        { q: "Explain why the straw looks bent.", m: 2, type: "Refraction", c: "refr", hint: "Water → air.", points: [{ p: "Light from the underwater part refracts at the surface", m: 1, k: ["refract"] }, { p: "Bends away from normal → part appears raised", m: 1, k: ["away", "raised", "shallower"] }], structure: ["Cause, effect."], model: "<p>Light from the part under water <b>refracts</b> as it passes from water to air, bending <b>away from the normal</b>. The eye traces the rays back, so that part seems <b>raised</b>, and the straw looks bent.</p>" },
        { q: "Find the speed of light in water.", m: 2, type: "n = c/v", c: "refr", hint: "v = c/n.", points: [{ p: "v = c/n = 3 × 10⁸ ÷ (4/3)", m: 1, k: ["c/n", "4/3"] }, { p: "= 2.25 × 10⁸ m/s", m: 1, k: ["2.25"] }], structure: ["Formula, value."], model: "<p>v = c/n = (3 × 10⁸) ÷ (4/3) = 3 × 10⁸ × 3/4 = <b>2.25 × 10⁸ m/s</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "A watchmaker's lens",
      text: "<p>A watchmaker holds a convex lens of focal length 20 cm at 10 cm from a tiny screw.</p>",
      qs: [
        { q: "Find the image distance and magnification, and describe the image.", m: 3, type: "Lens formula", c: "lform", hint: "1/v − 1/u = 1/f.", points: [{ p: "1/v = 1/20 + 1/(−10) = −1/20", m: 1, k: ["-1/20", "1/20"] }, { p: "v = −20 cm; m = v/u = +2", m: 1, k: ["-20", "+2", "2"] }, { p: "Virtual, erect, enlarged, same side", m: 1, k: ["virtual", "erect", "enlarged"] }], structure: ["v, m, nature."], model: "<p>f = +20 cm, u = −10 cm. 1/v = 1/f + 1/u = 1/20 − 1/10 = −1/20, so <b>v = −20 cm</b> (same side as the screw). m = v/u = (−20)/(−10) = <b>+2</b>: the image is <b>virtual, erect and twice the size</b> — the lens works as a magnifying glass.</p>" },
        { q: "Find the power of the lens.", m: 1, type: "Power", c: "lform", hint: "f in metres.", points: [{ p: "P = 1/0.2 m = +5 D", m: 1, k: ["+5", "5 d", "5"] }], structure: ["One line."], model: "<p>P = 1/f = 1/(+0.20 m) = <b>+5 D</b>.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "refl", q: "If the angle of incidence is 40°, the angle of reflection is:", o: ["40°", "50°", "80°", "20°"], a: 0, hint: "First law.", why: "<b>40°</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "sph", q: "The mirror used as a rear-view mirror in vehicles is:", o: ["Convex", "Concave", "Plane", "Cylindrical"], a: 0, hint: "Wide view.", why: "<b>Convex</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "lform", q: "The SI unit of power of a lens is:", o: ["Dioptre", "Metre", "Watt", "Newton"], a: 0, hint: "D.", why: "<b>Dioptre</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "sph", q: "A concave mirror gives a virtual, erect, enlarged image when the object is:", o: ["Between P and F", "At C", "Beyond C", "At F"], a: 0, hint: "Shaving mirror.", why: "<b>Between P and F</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "refr", q: "A ray going from air into glass bends:", o: ["Towards the normal", "Away from the normal", "Along the surface", "Not at all, always"], a: 0, hint: "Slows down.", why: "<b>Towards the normal</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "lform", q: "The power of a concave lens of focal length 25 cm is:", o: ["−4 D", "+4 D", "−0.25 D", "+25 D"], a: 0, hint: "f = −0.25 m.", why: "P = 1/(−0.25) = <b>−4 D</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "mform", q: "An object is 20 cm in front of a convex mirror of focal length 20 cm. The image is:", o: ["10 cm behind the mirror", "20 cm behind the mirror", "10 cm in front of the mirror", "At infinity"], a: 0, hint: "1/v = 1/20 + 1/20.", why: "1/v = 1/20 − 1/(−20) = 1/10 → v = <b>+10 cm</b>, behind the mirror." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "lens", q: "For a convex lens, an object at 2F₁ forms an image:", o: ["At 2F₂, real, inverted, same size", "At F₂, point-sized", "Beyond 2F₂, enlarged", "On the same side, virtual"], a: 0, hint: "Symmetric.", why: "<b>At 2F₂, same size</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "refr", q: "The emergent ray from a rectangular glass slab is parallel to the incident ray.", r: "The bending at the two parallel faces is equal and opposite.", a: 0, hint: "Two faces.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "sph", q: "Convex mirrors are used as rear-view mirrors.", r: "They always form erect, diminished images and give a wider field of view.", a: 0, hint: "Wide view.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "lens", q: "A concave lens can form a real image of a real object.", r: "A concave lens always diverges light.", a: 3, hint: "Always virtual.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "refl", q: "The image formed by a plane mirror is virtual and erect.", a: true, hint: "Behind the mirror.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "sph", q: "For a spherical mirror, the radius of curvature is twice the focal length.", a: true, hint: "R = 2f.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "refr", q: "Light travels faster in glass than in air.", a: false, hint: "n > 1.", why: "False: it is slower in glass." },
    { id: "q15", t: "match", d: "E", m: 4, c: "sph", q: "Match the device with its common use.", pairs: [["Concave mirror", "Torch reflector"], ["Convex mirror", "Rear-view mirror"], ["Plane mirror", "Dressing mirror"], ["Convex lens", "Magnifying glass"]], hint: "Uses.", why: "Standard uses." },
    { id: "q16", t: "match", d: "M", m: 4, c: "lform", q: "Match the quantity with its formula.", pairs: [["Mirror formula", "1/v + 1/u = 1/f"], ["Lens formula", "1/v − 1/u = 1/f"], ["Mirror magnification", "m = −v/u"], ["Power of a lens", "P = 1/f"]], hint: "Formulae.", why: "Standard formulae." },
    { id: "q17", t: "match", d: "M", m: 4, c: "lens", q: "Match the object position (convex lens) with the image position.", pairs: [["Beyond 2F₁", "Between F₂ and 2F₂"], ["At 2F₁", "At 2F₂"], ["At F₁", "At infinity"], ["Between F₁ and O", "Same side as the object"]], hint: "Ray diagrams.", why: "Standard positions." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "refr", q: "Refractive index = speed of light in vacuum ÷ speed of light in the ______.", acc: ["medium"], hint: "Material.", why: "<b>Medium</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "mform", q: "A spherical mirror has a radius of curvature of 30 cm. Its focal length is ______ cm.", acc: ["15"], hint: "f = R/2.", why: "<b>15</b> cm." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "refr", q: "The speed of light in glass of refractive index 1.5 is ______ × 10⁸ m/s.", acc: ["2", "2.0"], hint: "3 ÷ 1.5.", why: "<b>2 × 10⁸ m/s</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "lform", q: "A lens of power +2.5 D has a focal length of ______ cm.", acc: ["40", "+40"], hint: "1/2.5 m.", why: "f = 1/2.5 = 0.4 m = <b>40 cm</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "sph", q: "Name the mirror used by dentists to see large images of teeth.", acc: ["concave", "concave mirror"], hint: "Enlarges.", why: "<b>Concave mirror</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "refr", q: "Name the law that states sin i / sin r = constant.", acc: ["snell's law", "snells law", "snell law", "snell's law of refraction"], hint: "Dutch scientist.", why: "<b>Snell's law</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "mform", q: "An object is placed 15 cm in front of a concave mirror of focal length 10 cm. Find the position, magnification and nature of the image.", hint: "Signs.", why: "", points: [{ p: "u = −15, f = −10: 1/v = −1/10 + 1/15 = −1/30", m: 1, k: ["-1/30", "1/v"] }, { p: "v = −30 cm, in front of mirror", m: 1, k: ["-30"] }, { p: "m = −(−30)/(−15) = −2: real, inverted, enlarged", m: 1, k: ["-2", "real", "inverted"] }], model: "<p>u = −15 cm, f = −10 cm. 1/v = 1/f − 1/u = −1/10 + 1/15 = (−3 + 2)/30 = −1/30, so <b>v = −30 cm</b>: 30 cm in front of the mirror.</p><p>m = −v/u = −(−30)/(−15) = <b>−2</b>. The image is <b>real, inverted and twice the size</b> of the object.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "refr", q: "Explain refraction through a rectangular glass slab. Why is the emergent ray parallel to the incident ray?", hint: "Two faces.", why: "", points: [{ p: "At first face air → glass: bends towards normal", m: 1, k: ["towards"] }, { p: "At second face glass → air: bends away from normal", m: 1, k: ["away"] }, { p: "Equal and opposite bending → emergent ray parallel, laterally displaced", m: 1, k: ["parallel", "lateral"] }], model: "<p>At the first face light passes from air into glass, slows down and bends <b>towards the normal</b>. At the second face it passes from glass into air and bends <b>away from the normal</b>.</p><p>The two faces are parallel, so the bending at them is <b>equal and opposite</b>. The emergent ray is therefore <b>parallel</b> to the incident ray, but shifted sideways — a <b>lateral displacement</b>.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "lform", q: "An object is placed 15 cm from a convex lens of focal length 10 cm. Find the image distance, magnification, nature of the image and power of the lens.", hint: "1/v − 1/u = 1/f.", why: "", points: [{ p: "1/v = 1/10 + 1/(−15) = 1/30", m: 1, k: ["1/30"] }, { p: "v = +30 cm, other side of lens", m: 1, k: ["+30", "30 cm"] }, { p: "m = 30/(−15) = −2: real, inverted, enlarged", m: 1, k: ["-2", "real", "inverted"] }, { p: "P = 1/0.10 m = +10 D", m: 1, k: ["+10", "10 d"] }], model: "<p>f = +10 cm, u = −15 cm. 1/v = 1/f + 1/u = 1/10 − 1/15 = (3 − 2)/30 = 1/30, so <b>v = +30 cm</b>, on the other side of the lens.</p><p>m = v/u = 30/(−15) = <b>−2</b>: the image is <b>real, inverted and twice as large</b>. Power P = 1/f = 1/(0.10 m) = <b>+10 D</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "sph", q: "Describe the image formed by a concave mirror when the object is (i) beyond C, (ii) at C, (iii) between C and F, (iv) between P and F.", hint: "Four cases.", why: "", points: [{ p: "(i) Between F and C: real, inverted, diminished", m: 1, k: ["diminished"] }, { p: "(ii) At C: real, inverted, same size", m: 1, k: ["same size"] }, { p: "(iii) Beyond C: real, inverted, enlarged", m: 1, k: ["beyond c", "enlarged"] }, { p: "(iv) Behind mirror: virtual, erect, enlarged", m: 1, k: ["virtual", "erect"] }], model: "<p>(i) Object <b>beyond C</b> → image between F and C, <b>real, inverted, diminished</b>. (ii) Object <b>at C</b> → image at C, <b>real, inverted, same size</b>.</p><p>(iii) Object <b>between C and F</b> → image beyond C, <b>real, inverted, enlarged</b>. (iv) Object <b>between P and F</b> → image behind the mirror, <b>virtual, erect, enlarged</b>.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "lens", q: "(a) Distinguish a convex lens from a concave lens and define power of a lens. (b) An object is placed 30 cm from a concave lens of focal length 15 cm. Find the image position, magnification and nature. (c) Find the power of this lens.", hint: "f negative.", why: "", points: [{ p: "(a) Convex thicker at centre, converging; concave thicker at edges, diverging", m: 1, k: ["converg", "diverg"] }, { p: "(a) Power = 1/f (m), dioptre", m: 1, k: ["1/f", "dioptre"] }, { p: "(b) 1/v = −1/15 + (−1/30) = −1/10", m: 1, k: ["-1/10"] }, { p: "(b) v = −10 cm, same side", m: 1, k: ["-10"] }, { p: "(b) m = (−10)/(−30) = +1/3: virtual, erect, diminished", m: 1, k: ["1/3", "virtual", "erect"] }, { p: "(c) P = 1/(−0.15) ≈ −6.67 D", m: 1, k: ["-6.67", "6.67"] }], model: "<p>(a) A <b>convex lens</b> is thicker in the middle and <b>converges</b> light; a <b>concave lens</b> is thicker at the edges and <b>diverges</b> light. <b>Power</b> is the reciprocal of focal length in metres, P = 1/f; its unit is the <b>dioptre</b>.</p><p>(b) f = −15 cm, u = −30 cm. 1/v = 1/f + 1/u = −1/15 − 1/30 = (−2 − 1)/30 = −1/10, so <b>v = −10 cm</b>, on the same side as the object. m = v/u = (−10)/(−30) = <b>+1/3</b>: the image is <b>virtual, erect and one-third the size</b>.</p><p>(c) P = 1/f = 1/(−0.15 m) ≈ <b>−6.67 D</b>.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "lens", q: "To use a convex lens as a magnifying glass, the object should be placed:", o: ["Between F₁ and the optical centre", "At 2F₁", "Beyond 2F₁", "At F₁"], a: 0, hint: "Virtual, enlarged.", why: "<b>Between F₁ and O</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "mform", q: "A person wants an erect, enlarged image of his face for shaving. He should use:", o: ["A concave mirror with his face within its focal length", "A convex mirror at any distance", "A concave mirror with his face beyond C", "A plane mirror held far away"], a: 0, hint: "Between P and F.", why: "<b>Concave, face within f</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "refr", passage: "A table lists refractive indices: water 1.33, glass 1.5, diamond 2.42.", q: "The optically densest medium in the table is:", o: ["Diamond", "Glass", "Water", "Air"], a: 0, hint: "Highest n.", why: "<b>Diamond</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "refr", passage: "Same table.", q: "A ray passing from water into diamond bends:", o: ["Towards the normal", "Away from the normal", "Along the surface", "Back into water always"], a: 0, hint: "Into denser.", why: "<b>Towards the normal</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "refr", passage: "Same table; speed of light in vacuum is 3 × 10⁸ m/s.", q: "The speed of light in diamond is about:", o: ["1.24 × 10⁸ m/s", "2.42 × 10⁸ m/s", "7.26 × 10⁸ m/s", "2 × 10⁸ m/s"], a: 0, hint: "c ÷ 2.42.", why: "3 ÷ 2.42 ≈ <b>1.24 × 10⁸ m/s</b>." }
  ],
  find: {
    mcq: [
      { s: "Angle of incidence equals angle of reflection.", o: ["Law of reflection", "Snell's law", "Lens formula", "Power"], a: 0, c: "refl", d: "E", why: "<b>Reflection</b>." },
      { s: "Your right hand appears as the image's left hand.", o: ["Lateral inversion (plane mirror)", "Refraction", "Magnification", "Dispersion"], a: 0, c: "refl", d: "M", why: "<b>Plane mirror</b>." },
      { s: "Headlight reflector sends a strong parallel beam.", o: ["Concave mirror", "Convex mirror", "Concave lens", "Glass slab"], a: 0, c: "sph", d: "E", why: "<b>Concave mirror</b>." },
      { s: "Image always small and upright behind the mirror.", o: ["Convex mirror", "Concave mirror at C", "Convex lens", "Plane mirror"], a: 0, c: "sph", d: "M", why: "<b>Convex mirror</b>." },
      { s: "Object at C gives an image at C.", o: ["Concave mirror, same-size real image", "Convex mirror", "Concave lens", "Plane mirror"], a: 0, c: "sph", d: "C", why: "<b>Concave at C</b>." },
      { s: "1/v + 1/u = 1/f.", o: ["Mirror formula", "Lens formula", "Snell's law", "Power formula"], a: 0, c: "mform", d: "C", why: "<b>Mirror formula</b>." },
      { s: "Negative m means real and inverted.", o: ["Mirror magnification sign", "Refractive index", "Power", "Lateral shift"], a: 0, c: "mform", d: "M", why: "<b>Magnification</b>." },
      { s: "Pencil in water looks bent.", o: ["Refraction", "Reflection", "Magnification", "Power"], a: 0, c: "refr", d: "E", why: "<b>Refraction</b>." },
      { s: "n = c / v.", o: ["Refractive index", "Mirror formula", "Power", "Focal length"], a: 0, c: "refr", d: "M", why: "<b>Refractive index</b>." },
      { s: "Thicker at the middle, brings rays together.", o: ["Convex lens", "Concave lens", "Convex mirror", "Glass slab"], a: 0, c: "lens", d: "E", why: "<b>Convex lens</b>." },
      { s: "Image always virtual, erect and diminished through a lens.", o: ["Concave lens", "Convex lens", "Concave mirror", "Plane mirror"], a: 0, c: "lens", d: "M", why: "<b>Concave lens</b>." },
      { s: "Measured in dioptres.", o: ["Power of a lens", "Refractive index", "Magnification", "Angle"], a: 0, c: "lform", d: "E", why: "<b>Power</b>." },
      { s: "1/v − 1/u = 1/f.", o: ["Lens formula", "Mirror formula", "Snell's law", "R = 2f"], a: 0, c: "lform", d: "M", why: "<b>Lens formula</b>." },
      { s: "f = −50 cm gives −2 D.", o: ["Power of a concave lens", "Convex lens power", "Mirror magnification", "Refractive index"], a: 0, c: "lform", d: "C", why: "<b>Concave lens power</b>." },
      { s: "Emergent ray parallel but shifted.", o: ["Glass slab refraction", "Plane mirror", "Convex lens", "Total reflection"], a: 0, c: "refr", d: "M", why: "<b>Glass slab</b>." },
      { s: "Reading glass held close to small print.", o: ["Convex lens as magnifier", "Concave lens", "Convex mirror", "Plane mirror"], a: 0, c: "lens", d: "E", why: "<b>Magnifier</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Angles equal.", "Laws of reflection and plane mirror", "refl"], ["Rear-view mirror.", "Spherical mirrors and their images", "sph"], ["m = −v/u.", "Mirror formula and magnification", "mform"], ["Snell's law.", "Refraction and refractive index", "refr"], ["Magnifying glass.", "Lenses and their images", "lens"], ["Dioptre.", "Lens formula and power", "lform"]] }
    ],
    wrong: [
      { stmts: ["R = 2f.", "Convex mirrors give erect images.", "A concave mirror never forms a virtual image.", "Concave mirrors are used in torches."], a: 2, c: "sph", why: "Between P and F it forms a <b>virtual</b> image." },
      { stmts: ["Light slows down in glass.", "Air → glass bends towards the normal.", "Refractive index = v / c.", "A ray along the normal does not bend."], a: 2, c: "refr", why: "n = <b>c / v</b>." },
      { stmts: ["Convex lens has positive f.", "Concave lens has negative power.", "Power = f in metres.", "Lens m = v/u."], a: 2, c: "lform", why: "Power = <b>1/f</b>." }
    ],
    para: [
      { target: "Refraction and refractive index", c: "refr", sents: ["Children stood beside a clear swimming pool.", "The pool looked shallower than it really was because light bent as it left the water.", "The tiles were blue.", "A whistle blew."], a: 1, why: "<b>Refraction</b>." },
      { target: "Spherical mirrors and their images", c: "sph", sents: ["A dentist checked a patient's teeth.", "She used a small mirror curved inwards that showed an enlarged, upright image.", "The chair was white.", "Music played softly."], a: 1, why: "<b>Concave mirror</b>." },
      { target: "Lens formula and power", c: "lform", sents: ["An optician read a prescription.", "It said −2.0 D, so he chose a diverging lens of focal length 50 cm.", "The shop was cool.", "It was evening."], a: 1, why: "<b>Power</b>." }
    ],
    explain: [
      { s: "Rear-view mirrors are convex.", o: ["They give erect images with a wide view", "They make images larger", "They form real images", "They are cheaper only"], a: 0, c: "sph", why: "<b>Wide view</b>." },
      { s: "Light bends on entering glass.", o: ["Its speed changes", "Its colour changes", "Glass reflects all light", "Its frequency doubles"], a: 0, c: "refr", why: "<b>Speed change</b>." },
      { s: "A short focal length lens is called powerful.", o: ["P = 1/f, so small f gives large P", "It is heavier", "It is always concave", "It reflects more"], a: 0, c: "lform", why: "<b>P = 1/f</b>." },
      { s: "A plane mirror image cannot be caught on a screen.", o: ["It is virtual", "It is real but faint", "It is inverted", "It is too large"], a: 0, c: "refl", why: "<b>Virtual</b>." }
    ]
  }
});
