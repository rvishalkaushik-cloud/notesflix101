/* Revision Arena · Class X Science · Chapter 10 · The Human Eye and the Colourful World (rationalised syllabus). Original cases; lens-power numericals recomputed. */
NFArena.register({
  id: "sci10-ch10", cls: "X", subject: "Science", unit: "Physics · Chapter", num: "10",
  title: "The Human Eye and the Colourful World",
  tagline: "Parts of the eye, power of accommodation, myopia, hypermetropia and presbyopia with their correction, refraction and dispersion through a prism, the rainbow, atmospheric refraction and scattering of light.",
  notesLink: "../#sci10-ch10",
  concepts: {
    eye: { n: "Structure of the human eye", s: "eye" },
    accom: { n: "Power of accommodation", s: "eye" },
    defect: { n: "Defects of vision and their correction", s: "defect" },
    prism: { n: "Refraction through a prism", s: "prism" },
    disp: { n: "Dispersion and the rainbow", s: "prism" },
    atmos: { n: "Atmospheric refraction", s: "sky" },
    scat: { n: "Scattering of light", s: "sky" }
  },
  overview: {
    text: "The <b>eye</b> forms a real, inverted image on the <b>retina</b>; the brain reads it upright. The <b>ciliary muscles</b> change the focal length of the eye lens (<b>accommodation</b>), so a normal eye sees from its <b>near point, 25 cm</b>, to its <b>far point, infinity</b>. <b>Myopia</b> is corrected with a <b>concave</b> lens, <b>hypermetropia</b> with a <b>convex</b> lens and <b>presbyopia</b> often with <b>bifocal</b> lenses. A <b>prism</b> bends light and <b>disperses</b> white light into the <b>VIBGYOR spectrum</b>; raindrops do the same to make a <b>rainbow</b>. The atmosphere bends starlight (<b>twinkling</b>, early sunrise) and <b>scatters</b> light (blue sky, red sunset, <b>Tyndall effect</b>).",
    points: [
      "Most refraction happens at the cornea.",
      "Violet deviates most, red least.",
      "Myopic far point 2 m → f = −2 m → P = −0.5 D.",
      "Fine particles scatter blue light more than red."
    ],
    map: {
      center: "Eye and light",
      branches: [
        { t: "Eye", c: ["Cornea, iris", "Lens, retina", "Accommodation"] },
        { t: "Defects", c: ["Myopia", "Hypermetropia", "Presbyopia"] },
        { t: "Prism", c: ["Deviation", "VIBGYOR", "Rainbow"] },
        { t: "Sky", c: ["Twinkling", "Early sunrise", "Blue sky, red sunset"] }
      ]
    }
  },
  sections: [
    {
      id: "eye", title: "The human eye", sub: "Parts and accommodation", icon: "👁️", color: "#2F6BFF",
      quick: [
        "<b>Cornea</b>: thin transparent front bulge where light enters; <b>most of the refraction</b> takes place here.",
        "<b>Iris</b>: coloured muscular diaphragm behind the cornea that controls the size of the <b>pupil</b>, and so the amount of light entering. In bright light the pupil becomes small; in dim light it opens wide.",
        "<b>Eye lens</b>: convex, made of a jelly-like material; it fine-tunes the focus. <b>Ciliary muscles</b> hold it and change its curvature.",
        "<b>Retina</b>: light-sensitive screen with cells that send electrical signals through the <b>optic nerve</b> to the brain. The image on the retina is <b>real and inverted</b>.",
        "<b>Power of accommodation</b>: the eye lens can change its focal length. For far objects the ciliary muscles relax and the lens becomes <b>thin</b> (longer f); for near objects they contract and the lens becomes <b>thick</b> (shorter f).",
        "<b>Near point</b> of a normal young eye ≈ <b>25 cm</b> (least distance of distinct vision); <b>far point</b> = <b>infinity</b>."
      ],
      cards: [
        { t: "Eye hook", tag: "hook", b: "<p><b>“Cornea bends, iris guards, lens adjusts, retina records.”</b></p>" }
      ],
      exam: ["Name the parts of the eye and state their functions.", "What is meant by power of accommodation?"]
    },
    {
      id: "defect", title: "Defects of vision", sub: "Causes and correction", icon: "👓", color: "#12B5A6",
      quick: [
        "<b>Myopia (near-sightedness)</b>: near objects clear, far objects blurred; the image of a distant object forms <b>in front of the retina</b>. Causes: too much curvature of the eye lens or an <b>elongated eyeball</b>. Correction: a <b>concave lens</b> of suitable power.",
        "<b>Myopia numerical</b>: far point 2 m → lens must form the image of infinity at 2 m, so f = −2 m and <b>P = −0.5 D</b>. Far point 80 cm → f = −0.8 m, P = −1.25 D.",
        "<b>Hypermetropia (far-sightedness)</b>: far objects clear, near objects blurred; near point is farther than 25 cm and the image forms <b>behind the retina</b>. Causes: focal length of the lens <b>too long</b> or eyeball <b>too short</b>. Correction: a <b>convex lens</b>.",
        "<b>Hypermetropia numerical</b>: near point 1 m. For u = −0.25 m, v = −1 m: 1/f = 1/v − 1/u = −1 + 4 = 3 → f ≈ 0.33 m, <b>P = +3 D</b>.",
        "<b>Presbyopia</b>: with age the ciliary muscles <b>weaken</b> and the lens loses flexibility, so the near point moves away. Often both near and far vision are affected; <b>bifocal lenses</b> (concave upper part, convex lower part) are used.",
        "Regular eye check-ups and good light while reading help catch defects early."
      ],
      cards: [
        { t: "Defect hook", tag: "hook", b: "<p><b>“My-opia: minus (concave). Hyper: plus (convex). Presby: both (bifocal).”</b></p>" }
      ],
      exam: ["Draw diagrams for a myopic eye and its correction.", "A hypermetropic eye has a near point of 1 m. Find the power of the lens needed."]
    },
    {
      id: "prism", title: "Prism and dispersion", sub: "Bending and colours", icon: "🌈", color: "#FF8A1F",
      quick: [
        "A <b>glass prism</b> has two inclined refracting surfaces; the angle between them is the <b>angle of the prism</b>.",
        "Light bends towards the base at both faces; the angle between the incident ray produced and the emergent ray is the <b>angle of deviation</b>.",
        "<b>Dispersion</b>: white light splits into its component colours — <b>VIBGYOR</b> (violet, indigo, blue, green, yellow, orange, red). The band is a <b>spectrum</b>.",
        "Different colours bend by <b>different amounts</b>: <b>violet bends the most</b>, <b>red the least</b>.",
        "<b>Newton</b> placed a second, identical prism upside down after the first; the colours <b>recombined</b> into white light, showing that sunlight is made of seven colours.",
        "<b>Rainbow</b>: tiny water droplets act like small prisms — they refract and disperse sunlight, <b>internally reflect</b> it, and refract it again as it leaves. A rainbow is seen in the sky <b>opposite the Sun</b>."
      ],
      cards: [
        { t: "Colour hook", tag: "hook", b: "<p><b>“VIBGYOR: violet bends most, red bends least.”</b></p>" }
      ],
      exam: ["Why does white light split into colours through a prism?", "Explain the formation of a rainbow with a diagram."]
    },
    {
      id: "sky", title: "Light in the atmosphere", sub: "Refraction and scattering", icon: "🌅", color: "#7B4DFF",
      quick: [
        "<b>Atmospheric refraction</b>: air layers of different temperature and density have slightly different refractive indices, so light bends as it passes through them.",
        "<b>Twinkling of stars</b>: a star is a point source; its light is refracted by the changing atmosphere, so its apparent position and brightness flicker. <b>Planets</b> are much closer and act as extended sources, so the flicker averages out and they <b>do not twinkle</b>.",
        "<b>Advanced sunrise and delayed sunset</b>: because of refraction, the Sun is seen about <b>2 minutes before</b> it actually rises and about 2 minutes after it actually sets.",
        "<b>Tyndall effect</b>: a beam of light becomes visible when it is scattered by tiny particles (dust, smoke, fine droplets), e.g. sunlight through a forest canopy.",
        "<b>Blue sky</b>: fine particles in air scatter shorter wavelengths (<b>blue</b>) much more than longer ones (red). Without an atmosphere, the sky would look <b>dark</b>, as it does to astronauts at great heights.",
        "<b>Red sunrise and sunset</b>: near the horizon, sunlight crosses a much <b>thicker layer</b> of air; most blue is scattered away, so mainly <b>red</b> reaches us. Red light is least scattered, so it is used for <b>danger signals</b>."
      ],
      cards: [
        { t: "Sky hook", tag: "hook", b: "<p><b>“Bent air makes stars twinkle; scattered blue makes the sky blue.”</b></p>" }
      ],
      exam: ["Why do stars twinkle but planets do not?", "Why does the sky appear blue and the setting Sun red?"]
    }
  ],
  flashcards: [
    { k: "Eye", c: "eye", q: "Screen on which image forms?", a: "Retina." },
    { k: "Eye", c: "eye", q: "Part that controls pupil size?", a: "Iris." },
    { k: "Eye", c: "eye", q: "Where does most refraction occur?", a: "At the cornea." },
    { k: "Eye", c: "eye", q: "Nerve carrying signals to brain?", a: "Optic nerve." },
    { k: "Accommodation", c: "accom", q: "Near point of a normal eye?", a: "About 25 cm." },
    { k: "Accommodation", c: "accom", q: "Muscles that change lens curvature?", a: "Ciliary muscles." },
    { k: "Defects", c: "defect", q: "Lens used to correct myopia?", a: "Concave lens." },
    { k: "Defects", c: "defect", q: "Lens used to correct hypermetropia?", a: "Convex lens." },
    { k: "Defects", c: "defect", q: "Where does the image form in myopia?", a: "In front of the retina." },
    { k: "Defects", c: "defect", q: "Lens type for presbyopia with both defects?", a: "Bifocal lens." },
    { k: "Prism", c: "prism", q: "Angle between incident and emergent ray directions?", a: "Angle of deviation." },
    { k: "Dispersion", c: "disp", q: "Colour that bends most in a prism?", a: "Violet." },
    { k: "Dispersion", c: "disp", q: "What did Newton's inverted prism show?", a: "Colours recombine into white light." },
    { k: "Dispersion", c: "disp", q: "Three processes in a raindrop?", a: "Refraction, dispersion, internal reflection." },
    { k: "Atmosphere", c: "atmos", q: "Why do stars twinkle?", a: "Atmospheric refraction of starlight." },
    { k: "Atmosphere", c: "atmos", q: "How early is the Sun seen at sunrise?", a: "About 2 minutes." },
    { k: "Scattering", c: "scat", q: "Scattering by colloidal particles?", a: "Tyndall effect." },
    { k: "Scattering", c: "scat", q: "Why are danger lights red?", a: "Red is least scattered." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Walking into a dark hall",
      text: "<p>A student walks from bright sunlight into a dark auditorium. At first she sees nothing; after a while she can see the seats.</p>",
      qs: [
        { q: "Which part of the eye adjusts, and how?", m: 2, type: "Iris and pupil", c: "eye", hint: "Size of the opening.", points: [{ p: "Iris", m: 1, k: ["iris"] }, { p: "Pupil widens to let in more light", m: 1, k: ["pupil", "widen", "larger", "more light"] }], structure: ["Part, change."], model: "<p>The <b>iris</b> relaxes so the <b>pupil widens</b>, letting more light into the eye. This takes some time, so she sees after a while.</p>" },
        { q: "Where is the image formed, and what is its nature?", m: 1, type: "Retina", c: "eye", hint: "Screen.", points: [{ p: "On the retina; real, inverted", m: 1, k: ["retina", "inverted"] }], structure: ["One line."], model: "<p>On the <b>retina</b>; it is <b>real and inverted</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "The last bench",
      text: "<p>A boy on the last bench can read his book easily but cannot read the blackboard.</p>",
      qs: [
        { q: "Name the defect and where the image forms.", m: 2, type: "Myopia", c: "defect", hint: "Near-sighted.", points: [{ p: "Myopia", m: 1, k: ["myopia", "near-sighted"] }, { p: "Image forms in front of the retina", m: 1, k: ["in front"] }], structure: ["Defect, image."], model: "<p><b>Myopia</b>; the image of the distant blackboard forms <b>in front of the retina</b>.</p>" },
        { q: "Which lens corrects it?", m: 1, type: "Correction", c: "defect", hint: "Diverging.", points: [{ p: "Concave lens", m: 1, k: ["concave"] }], structure: ["One line."], model: "<p>A <b>concave lens</b> of suitable power.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Grandfather's new glasses",
      text: "<p>A 65-year-old man finds it hard to read the newspaper and also cannot see distant signboards clearly. His optician gives him spectacles with two different parts.</p>",
      qs: [
        { q: "Name the defect and its cause.", m: 2, type: "Presbyopia", c: "defect", hint: "Age.", points: [{ p: "Presbyopia", m: 1, k: ["presbyopia"] }, { p: "Weak ciliary muscles, less flexible lens", m: 1, k: ["ciliary", "flexib", "weak"] }], structure: ["Defect, cause."], model: "<p><b>Presbyopia</b>: with age the <b>ciliary muscles weaken</b> and the eye lens loses <b>flexibility</b>, so the near point moves away.</p>" },
        { q: "Describe the lens he is given.", m: 2, type: "Bifocal", c: "defect", hint: "Two parts.", points: [{ p: "Bifocal lens", m: 1, k: ["bifocal"] }, { p: "Upper concave (distance), lower convex (reading)", m: 1, k: ["upper", "lower", "concave", "convex"] }], structure: ["Name, parts."], model: "<p>A <b>bifocal lens</b>: the <b>upper part is concave</b> for distant vision and the <b>lower part is convex</b> for reading.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "After the rain",
      text: "<p>After an evening shower, children see a rainbow in the eastern sky while the Sun is low in the west.</p>",
      qs: [
        { q: "Explain how the rainbow forms.", m: 3, type: "Rainbow", c: "disp", hint: "Droplets.", points: [{ p: "Droplets refract and disperse sunlight", m: 1, k: ["refract", "dispers"] }, { p: "Internal reflection inside drop", m: 1, k: ["internal"] }, { p: "Refracted again on leaving → colours reach the eye", m: 1, k: ["again", "leaving", "emerg"] }], structure: ["Three steps."], model: "<p>Tiny water <b>droplets</b> act like prisms. Sunlight entering a drop is <b>refracted and dispersed</b> into colours, then <b>internally reflected</b> at the back of the drop, and <b>refracted again</b> as it comes out, sending the colours to the observer.</p>" },
        { q: "Why is it seen opposite the Sun?", m: 1, type: "Direction", c: "disp", hint: "Back of the drop.", points: [{ p: "Light is reflected back from the drops towards the observer", m: 1, k: ["reflect", "back"] }], structure: ["One line."], model: "<p>Light is sent <b>back</b> towards the Sun's side by internal reflection, so we see it with the Sun <b>behind us</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "A mountain trek",
      text: "<p>A trekker who wears glasses notes that her far point is 80 cm. At a high camp, she sees stars twinkling and planets shining steadily.</p>",
      qs: [
        { q: "Find the power of the lens she needs and name its type.", m: 2, type: "Power", c: "defect", hint: "f = −far point.", points: [{ p: "Myopia; concave lens with f = −0.8 m", m: 1, k: ["concave", "-0.8", "0.8"] }, { p: "P = 1/(−0.8) = −1.25 D", m: 1, k: ["-1.25", "1.25"] }], structure: ["Lens, power."], model: "<p>She is <b>myopic</b>. A <b>concave lens</b> must form the image of distant objects at her far point, so f = −80 cm = −0.8 m and P = 1/f = <b>−1.25 D</b>.</p>" },
        { q: "Why do stars twinkle while planets do not?", m: 2, type: "Twinkling", c: "atmos", hint: "Point vs extended.", points: [{ p: "Starlight refracted by changing atmosphere; star is a point source", m: 1, k: ["refraction", "point"] }, { p: "Planets are closer, extended sources; flicker averages out", m: 1, k: ["extended", "average"] }], structure: ["Stars, planets."], model: "<p>A star is a <b>point source</b> far away; its light is <b>refracted</b> by moving air layers, so its brightness and position flicker. <b>Planets</b> are much closer and behave like a collection of point sources (<b>extended</b>), so the changes <b>average out</b>.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "eye", q: "The image in the human eye is formed on the:", o: ["Retina", "Cornea", "Iris", "Pupil"], a: 0, hint: "Screen.", why: "<b>Retina</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "defect", q: "Myopia is corrected using a:", o: ["Concave lens", "Convex lens", "Plane glass", "Prism"], a: 0, hint: "Diverging.", why: "<b>Concave lens</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "scat", q: "The sky appears blue because of:", o: ["Scattering of light", "Reflection by oceans", "Dispersion by clouds", "Total refraction"], a: 0, hint: "Fine particles.", why: "<b>Scattering</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "accom", q: "The near point of a normal young eye is about:", o: ["25 cm", "2.5 cm", "25 m", "Infinity"], a: 0, hint: "Reading distance.", why: "<b>25 cm</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "eye", q: "The size of the pupil is controlled by the:", o: ["Iris", "Retina", "Ciliary muscles", "Optic nerve"], a: 0, hint: "Coloured part.", why: "<b>Iris</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "disp", q: "In a prism, the colour that deviates the most is:", o: ["Violet", "Red", "Yellow", "Green"], a: 0, hint: "Shortest wavelength.", why: "<b>Violet</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "defect", q: "A myopic person has a far point of 2 m. The power of the lens needed is:", o: ["−0.5 D", "+0.5 D", "−2 D", "+2 D"], a: 0, hint: "f = −2 m.", why: "P = 1/(−2) = <b>−0.5 D</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "atmos", q: "Planets do not twinkle because they:", o: ["Act as extended sources, so the flicker averages out", "Make their own light", "Are outside the atmosphere's effect", "Are always behind clouds"], a: 0, hint: "Closer.", why: "<b>Extended sources</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "accom", q: "A normal eye can see both near and far objects clearly.", r: "The ciliary muscles change the focal length of the eye lens.", a: 0, hint: "Accommodation.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "scat", q: "The Sun looks reddish at sunrise.", r: "Its light crosses a thicker layer of air, and most blue light is scattered away.", a: 0, hint: "Long path.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "defect", q: "Hypermetropia is corrected using a concave lens.", r: "In hypermetropia, the image of a near object forms behind the retina.", a: 3, hint: "Convex.", why: "A is false (convex lens); R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "eye", q: "Most of the refraction of light in the eye takes place at the cornea.", a: true, hint: "Front surface.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "disp", q: "White light splits into seven colours on passing through a prism.", a: true, hint: "VIBGYOR.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "atmos", q: "Because of atmospheric refraction, the Sun is seen about 2 minutes before actual sunrise.", a: true, hint: "Advanced sunrise.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "eye", q: "Match the part of the eye with its function.", pairs: [["Cornea", "Transparent front bulge"], ["Iris", "Controls pupil size"], ["Retina", "Light-sensitive screen"], ["Optic nerve", "Carries signals to brain"]], hint: "Parts.", why: "Standard functions." },
    { id: "q16", t: "match", d: "M", m: 4, c: "defect", q: "Match the condition with its correction.", pairs: [["Myopia", "Concave lens"], ["Hypermetropia", "Convex lens"], ["Presbyopia (both defects)", "Bifocal lens"], ["Normal eye", "No lens needed"]], hint: "Lenses.", why: "Standard corrections." },
    { id: "q17", t: "match", d: "M", m: 4, c: "scat", q: "Match the observation with its cause.", pairs: [["Blue sky", "Scattering by fine particles"], ["Red sunset", "Long path through air"], ["Twinkling stars", "Atmospheric refraction"], ["Rainbow", "Dispersion in raindrops"]], hint: "Sky.", why: "Standard causes." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "accom", q: "The least distance of distinct vision for a normal eye is about ______ cm.", acc: ["25"], hint: "Near point.", why: "<b>25 cm</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "disp", q: "The band of colours formed by a prism is called a ______.", acc: ["spectrum"], hint: "VIBGYOR.", why: "<b>Spectrum</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "accom", q: "The ______ muscles change the curvature of the eye lens.", acc: ["ciliary"], hint: "Hold the lens.", why: "<b>Ciliary</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "defect", q: "A hypermetropic eye has a near point of 50 cm. To read at 25 cm it needs a lens of power ______ D.", acc: ["2", "+2", "+2.0", "2.0"], hint: "1/f = 1/v − 1/u.", why: "u = −0.25 m, v = −0.5 m: 1/f = −2 + 4 = 2 → <b>+2 D</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "scat", q: "What is the scattering of light by colloidal particles called?", acc: ["tyndall effect", "tyndall"], hint: "Beam visible.", why: "<b>Tyndall effect</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "defect", q: "Name the defect caused by weakening of the ciliary muscles in old age.", acc: ["presbyopia"], hint: "Age.", why: "<b>Presbyopia</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "defect", q: "What is myopia? State two causes and how it is corrected.", hint: "Far blurred.", why: "", points: [{ p: "Cannot see far objects clearly; image in front of retina", m: 1, k: ["far", "in front"] }, { p: "Causes: excessive curvature of lens; elongated eyeball", m: 1, k: ["curvature", "elongat"] }, { p: "Corrected by concave lens", m: 1, k: ["concave"] }], model: "<p><b>Myopia</b> (near-sightedness): a person sees near objects clearly but not distant ones, because the image of a distant object forms <b>in front of the retina</b>.</p><p>Causes: <b>excessive curvature</b> of the eye lens, or an <b>elongated eyeball</b>. It is corrected with a <b>concave lens</b> of suitable power, which diverges the rays so the image moves back onto the retina.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "atmos", q: "Explain why stars twinkle. Why do planets not twinkle?", hint: "Point source.", why: "", points: [{ p: "Atmospheric refraction with changing layers", m: 1, k: ["refraction"] }, { p: "Point source: apparent position and brightness flicker", m: 1, k: ["point", "flicker", "brightness"] }, { p: "Planets extended sources; variations average out", m: 1, k: ["extended", "average"] }], model: "<p>Starlight passes through air layers whose refractive index keeps changing, so it undergoes <b>atmospheric refraction</b> by varying amounts. Because a star is a distant <b>point source</b>, its apparent position and <b>brightness flicker</b> — it twinkles.</p><p><b>Planets</b> are much nearer and appear as <b>extended sources</b>, like many point sources together. Their variations <b>average out</b>, so they do not twinkle.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "disp", q: "What is dispersion? Why does it occur in a prism, and how did Newton show that white light is made of seven colours?", hint: "Different bending.", why: "", points: [{ p: "Splitting of white light into its colours", m: 1, k: ["splitting", "colours"] }, { p: "VIBGYOR spectrum", m: 1, k: ["vibgyor", "spectrum"] }, { p: "Colours bend by different amounts; violet most, red least", m: 1, k: ["different", "violet", "red"] }, { p: "Second inverted prism recombines into white", m: 1, k: ["inverted", "recombin"] }], model: "<p><b>Dispersion</b> is the splitting of white light into its component colours, forming a <b>spectrum</b>: VIBGYOR.</p><p>It occurs because different colours <b>bend by different amounts</b> in glass: <b>violet the most</b>, <b>red the least</b>. Newton placed a second identical prism <b>upside down</b> after the first; the colours <b>recombined</b> into white light, showing sunlight is made of seven colours.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "scat", q: "Explain: (i) the clear sky is blue; (ii) the Sun looks red at sunset; (iii) the sky looks dark to astronauts at great heights; (iv) danger signals are red.", hint: "Scattering.", why: "", points: [{ p: "(i) Fine particles scatter blue more", m: 1, k: ["blue", "scatter"] }, { p: "(ii) Long path; blue scattered away, red reaches", m: 1, k: ["long", "thick"] }, { p: "(iii) No atmosphere to scatter light", m: 1, k: ["no atmosphere"] }, { p: "(iv) Red least scattered, seen from far", m: 1, k: ["least"] }], model: "<p>(i) Very fine particles in air scatter short wavelengths (<b>blue</b>) much more than red, so the sky looks blue. (ii) At sunset the light travels through a <b>thicker layer of air</b>; most blue is scattered away, and mainly <b>red</b> reaches us.</p><p>(iii) At great heights there is almost <b>no atmosphere</b> to scatter sunlight, so the sky looks dark. (iv) Red light is <b>least scattered</b> by fog or smoke, so it can be seen from a distance.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "defect", q: "(a) What is hypermetropia? Give two causes. (b) The near point of a hypermetropic eye is 1 m. Find the power of the lens needed to read at 25 cm. (c) Why do some elderly people need bifocal lenses?", hint: "Convex lens.", why: "", points: [{ p: "(a) Near objects blurred; image behind retina; near point > 25 cm", m: 1, k: ["near", "behind"] }, { p: "(a) Focal length too long / eyeball too short", m: 1, k: ["too long", "too short", "small"] }, { p: "(b) u = −0.25 m, v = −1 m; 1/f = −1 + 4 = 3", m: 1, k: ["3", "1/f"] }, { p: "(b) P = +3 D, convex lens", m: 1, k: ["+3", "3 d", "convex"] }, { p: "(c) Presbyopia, may have both myopia and hypermetropia", m: 1, k: ["presbyopia", "both"] }, { p: "(c) Upper concave, lower convex", m: 1, k: ["upper", "lower"] }], model: "<p>(a) <b>Hypermetropia</b> (far-sightedness): distant objects are clear but near objects are blurred; the near point is farther than 25 cm and the image forms <b>behind the retina</b>. Causes: the eye lens has <b>too long a focal length</b>, or the <b>eyeball is too short</b>.</p><p>(b) The lens must form an image of an object at 25 cm at the near point, 1 m. u = −0.25 m, v = −1 m. 1/f = 1/v − 1/u = −1 + 4 = 3 m⁻¹, so f ≈ 0.33 m and <b>P = +3 D</b> (convex lens).</p><p>(c) In <b>presbyopia</b>, weakened ciliary muscles may leave a person with <b>both</b> near- and far-sightedness. A <b>bifocal lens</b> has a <b>concave upper part</b> for distance and a <b>convex lower part</b> for reading.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "accom", q: "A child holds a book 10 cm from her eyes and soon feels strain. This is because the book is:", o: ["Closer than the near point", "Beyond the far point", "At the far point", "Exactly at 25 cm"], a: 0, hint: "Least distance.", why: "<b>Closer than 25 cm</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "scat", q: "If the Earth had no atmosphere, the daytime sky would appear:", o: ["Dark", "Blue", "Red", "White"], a: 0, hint: "Nothing to scatter.", why: "<b>Dark</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "disp", passage: "Students pass a narrow beam of white light through a glass prism and see a coloured band on a white screen.", q: "This phenomenon is:", o: ["Dispersion", "Reflection", "Scattering", "Accommodation"], a: 0, hint: "Splitting.", why: "<b>Dispersion</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "disp", passage: "Same activity.", q: "The colour that deviates the least is:", o: ["Red", "Violet", "Blue", "Green"], a: 0, hint: "Longest wavelength.", why: "<b>Red</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "prism", passage: "A second identical prism is placed upside down right after the first.", q: "The light emerging from the second prism is:", o: ["White", "Violet only", "Red only", "A wider spectrum"], a: 0, hint: "Newton.", why: "Colours recombine into <b>white</b>." }
  ],
  find: {
    mcq: [
      { s: "Light-sensitive screen at the back of the eye.", o: ["Retina", "Cornea", "Iris", "Lens"], a: 0, c: "eye", d: "E", why: "<b>Retina</b>." },
      { s: "Pupil shrinks in bright sunlight.", o: ["Iris action", "Accommodation", "Dispersion", "Myopia"], a: 0, c: "eye", d: "M", why: "<b>Iris</b>." },
      { s: "Lens thickens to read a book.", o: ["Accommodation", "Dispersion", "Scattering", "Twinkling"], a: 0, c: "accom", d: "E", why: "<b>Accommodation</b>." },
      { s: "Clear vision from 25 cm to infinity.", o: ["Range of a normal eye", "Myopia", "Presbyopia", "Hypermetropia"], a: 0, c: "accom", d: "M", why: "<b>Normal eye</b>." },
      { s: "Elongated eyeball; distant objects blurred.", o: ["Myopia", "Hypermetropia", "Presbyopia", "Normal vision"], a: 0, c: "defect", d: "C", why: "<b>Myopia</b>." },
      { s: "Near point at 1 m needs +3 D.", o: ["Hypermetropia correction", "Myopia correction", "Bifocal only", "Dispersion"], a: 0, c: "defect", d: "C", why: "<b>Hypermetropia</b>." },
      { s: "Glasses with concave top and convex bottom.", o: ["Bifocal lens for presbyopia", "Prism", "Concave lens only", "Plane glass"], a: 0, c: "defect", d: "M", why: "<b>Bifocal</b>." },
      { s: "Two inclined faces bend light towards the base.", o: ["Refraction through a prism", "Scattering", "Reflection", "Accommodation"], a: 0, c: "prism", d: "E", why: "<b>Prism</b>." },
      { s: "Angle between incident and emergent directions.", o: ["Angle of deviation", "Angle of prism", "Near point", "Focal length"], a: 0, c: "prism", d: "M", why: "<b>Deviation</b>." },
      { s: "White light becomes VIBGYOR.", o: ["Dispersion", "Scattering", "Accommodation", "Twinkling"], a: 0, c: "disp", d: "E", why: "<b>Dispersion</b>." },
      { s: "Colourful arc opposite the Sun after rain.", o: ["Rainbow", "Tyndall effect", "Twinkling", "Mirage"], a: 0, c: "disp", d: "M", why: "<b>Rainbow</b>." },
      { s: "Stars flicker at night.", o: ["Atmospheric refraction", "Dispersion", "Accommodation", "Myopia"], a: 0, c: "atmos", d: "E", why: "<b>Refraction</b>." },
      { s: "Sun seen before it actually rises.", o: ["Advanced sunrise (refraction)", "Scattering", "Dispersion", "Reflection"], a: 0, c: "atmos", d: "M", why: "<b>Advanced sunrise</b>." },
      { s: "Sunbeams visible through a dusty window.", o: ["Tyndall effect", "Dispersion", "Twinkling", "Accommodation"], a: 0, c: "scat", d: "C", why: "<b>Tyndall</b>." },
      { s: "Red Sun near the horizon.", o: ["Scattering over a long path", "Dispersion by a prism", "Myopia", "Accommodation"], a: 0, c: "scat", d: "M", why: "<b>Scattering</b>." },
      { s: "Blue sky on a clear day.", o: ["Scattering of light", "Reflection by sea", "Dispersion", "Refraction by lens"], a: 0, c: "scat", d: "E", why: "<b>Scattering</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Ciliary muscles.", "Power of accommodation", "accom"], ["Concave lens.", "Defects of vision and their correction", "defect"], ["Angle of deviation.", "Refraction through a prism", "prism"], ["VIBGYOR.", "Dispersion and the rainbow", "disp"], ["Twinkling stars.", "Atmospheric refraction", "atmos"], ["Tyndall effect.", "Scattering of light", "scat"]] }
    ],
    wrong: [
      { stmts: ["The iris controls the pupil.", "The image on the retina is inverted.", "The near point of a normal eye is at infinity.", "The optic nerve carries signals to the brain."], a: 2, c: "accom", why: "The near point is about <b>25 cm</b>; the far point is infinity." },
      { stmts: ["Myopia uses a concave lens.", "Hypermetropia uses a convex lens.", "Presbyopia may need bifocals.", "Myopia forms the image behind the retina."], a: 3, c: "defect", why: "In myopia the image forms <b>in front of</b> the retina." },
      { stmts: ["Violet bends most in a prism.", "Red bends least.", "The sky is blue because red scatters most.", "Rainbows need sunlight and water drops."], a: 2, c: "scat", why: "<b>Blue</b> scatters most." }
    ],
    para: [
      { target: "Defects of vision and their correction", c: "defect", sents: ["A teacher noticed a student squinting at the board.", "The optician found he needed a concave lens of −1.0 D for distant vision.", "The classroom was bright.", "He liked football."], a: 1, why: "<b>Myopia correction</b>." },
      { target: "Dispersion and the rainbow", c: "disp", sents: ["A family drove home after a storm.", "Sunlight behind them lit up a bright arc of seven colours in the clouds ahead.", "The road was wet.", "Music played on the radio."], a: 1, why: "<b>Rainbow</b>." },
      { target: "Scattering of light", c: "scat", sents: ["Hikers sat on a hill at dusk.", "The Sun turned deep red as its light crossed the thick air near the horizon.", "They ate sandwiches.", "A dog barked."], a: 1, why: "<b>Scattering</b>." }
    ],
    explain: [
      { s: "We can read a book and then look at a distant hill clearly.", o: ["Ciliary muscles change the lens focal length", "The retina moves", "The pupil changes colour", "The cornea shrinks"], a: 0, c: "accom", why: "<b>Accommodation</b>." },
      { s: "A prism splits white light.", o: ["Different colours bend by different amounts", "Glass adds colours", "Light reflects inside", "Red light is absorbed"], a: 0, c: "disp", why: "<b>Different bending</b>." },
      { s: "Sunset is seen a little after the Sun actually sets.", o: ["Atmospheric refraction bends sunlight", "Scattering adds light", "Clouds reflect it", "The Earth stops"], a: 0, c: "atmos", why: "<b>Refraction</b>." },
      { s: "Traffic danger lights are red.", o: ["Red is least scattered by fog and smoke", "Red bends most", "Red is cheapest", "Eyes see only red at night"], a: 0, c: "scat", why: "<b>Least scattered</b>." }
    ]
  }
});
