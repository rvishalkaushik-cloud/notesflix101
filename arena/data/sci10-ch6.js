/* Revision Arena · Class X Science · Chapter 6 · Control and Coordination (rationalised syllabus). Original cases. */
NFArena.register({
  id: "sci10-ch6", cls: "X", subject: "Science", unit: "Biology · Chapter", num: "6",
  title: "Control and Coordination",
  tagline: "Neurons and nerve impulses, reflex actions and the reflex arc, the human brain and its protection, coordination in plants (movements, tropisms and plant hormones) and hormones in animals with feedback control.",
  notesLink: "../#sci10-ch6",
  concepts: {
    neuron: { n: "Neurons, nerve impulses and synapse", s: "nerve" },
    reflex: { n: "Reflex action and reflex arc", s: "nerve" },
    brain: { n: "Human brain and its protection", s: "brain" },
    move: { n: "Plant movements and tropisms", s: "plant" },
    phorm: { n: "Plant hormones", s: "plant" },
    ahorm: { n: "Hormones in animals", s: "horm" },
    feed: { n: "Feedback mechanism", s: "horm" }
  },
  overview: {
    text: "Living things respond to changes around them. In animals, the <b>nervous system</b> carries fast electrical <b>impulses</b> along <b>neurons</b>, passing across <b>synapses</b> as chemicals. Quick, automatic <b>reflex actions</b> are controlled by the <b>spinal cord</b>; thinking and voluntary actions by the <b>brain</b>, which is protected by the skull and fluid. Plants have no nervous system: they respond by <b>movements</b> and growth (<b>tropisms</b>) controlled by <b>plant hormones</b>. Animals also use <b>hormones</b> from endocrine glands, whose amounts are kept right by <b>feedback</b>.",
    points: [
      "Impulse path: dendrite → cell body → axon → nerve ending → synapse.",
      "Reflex arc: receptor → sensory neuron → spinal cord → motor neuron → effector.",
      "Cerebellum keeps balance and posture; medulla controls involuntary actions.",
      "Auxin makes shoots bend towards light; iodine is needed for thyroxin."
    ],
    map: {
      center: "Coordination",
      branches: [
        { t: "Nerves", c: ["Neuron", "Synapse", "Reflex arc"] },
        { t: "Brain", c: ["Forebrain", "Midbrain", "Hindbrain", "Skull, fluid"] },
        { t: "Plants", c: ["Mimosa", "Tropisms", "Auxin, gibberellin", "Cytokinin, ABA"] },
        { t: "Hormones", c: ["Adrenaline", "Thyroxin", "Insulin", "Feedback"] }
      ]
    }
  },
  sections: [
    {
      id: "nerve", title: "Neurons and reflexes", sub: "Fast messages", icon: "⚡", color: "#2F6BFF",
      quick: [
        "<b>Receptors</b> in sense organs detect changes: <b>gustatory</b> receptors (taste on the tongue), <b>olfactory</b> receptors (smell in the nose).",
        "A <b>neuron</b> has <b>dendrites</b> (receive information), a <b>cell body</b>, and a long <b>axon</b> that carries the electrical <b>impulse</b> to its nerve ending.",
        "At the end of the axon the impulse releases <b>chemicals</b> that cross a tiny gap, the <b>synapse</b>, and start an impulse in the next neuron or a muscle.",
        "A <b>reflex action</b> is a sudden, automatic response, e.g. pulling your hand away from a hot pan. It happens without thinking, protecting the body.",
        "<b>Reflex arc</b>: <b>receptor</b> → <b>sensory neuron</b> → <b>relay neuron in the spinal cord</b> → <b>motor neuron</b> → <b>effector</b> (muscle). Information also reaches the brain, but the response is already made.",
        "The <b>central nervous system</b> is the brain and spinal cord; the <b>peripheral nervous system</b> is the cranial and spinal nerves linking them to the rest of the body."
      ],
      cards: [
        { t: "Arc hook", tag: "hook", b: "<p><b>“Receive, sense, relay, move, act.”</b></p>" }
      ],
      exam: ["Draw and label a neuron.", "Trace the reflex arc for touching a hot object."]
    },
    {
      id: "brain", title: "The human brain", sub: "Control centre", icon: "🧠", color: "#12B5A6",
      quick: [
        "The brain has three main parts: <b>forebrain</b>, <b>midbrain</b> and <b>hindbrain</b>.",
        "The <b>forebrain</b> (cerebrum) is the main thinking part. It has areas that receive sensory information (sight, hearing, smell, touch), areas that control voluntary muscles, and areas that link the two; it also has a centre for hunger.",
        "The <b>hindbrain</b> includes the <b>cerebellum</b>, which controls <b>posture, balance</b> and the precision of voluntary actions (walking straight, riding a bicycle, picking up a pencil).",
        "The <b>medulla</b> and <b>pons</b> in the hindbrain control many <b>involuntary actions</b> such as blood pressure, salivation and vomiting. The midbrain also controls some involuntary actions.",
        "<b>Protection</b>: the brain sits in a bony box, the <b>skull</b>, inside a fluid-filled covering that acts as a <b>shock absorber</b>; the <b>vertebral column</b> protects the spinal cord.",
        "Muscles move when the impulse reaches them: muscle cells contain special <b>proteins</b> that change their shape and arrangement, making the cell shorter."
      ],
      cards: [
        { t: "Brain hook", tag: "hook", b: "<p><b>“Fore = think, cerebellum = balance, medulla = automatic.”</b></p>" }
      ],
      exam: ["State the functions of the forebrain, cerebellum and medulla.", "How is the brain protected?"]
    },
    {
      id: "plant", title: "Coordination in plants", sub: "Movement without nerves", icon: "🌱", color: "#FF8A1F",
      quick: [
        "Plants have no nervous system; cells communicate by <b>electrical-chemical</b> means and respond by changing shape or by growth.",
        "<b>Touch-sensitive plant</b> (<i>Mimosa pudica</i>): leaves fold quickly when touched because cells <b>change shape by changing the amount of water</b> in them — no growth is involved.",
        "<b>Tropisms</b> are slow, directional <b>growth</b> movements: <b>phototropism</b> (shoots bend towards light), <b>geotropism</b> (roots grow downwards with gravity, shoots upwards), <b>hydrotropism</b> (roots towards water), <b>chemotropism</b> (pollen tube grows towards the ovule). Tendrils coil around supports on touch.",
        "<b>Auxin</b>, made at the shoot tip, moves to the shaded side and makes those cells grow longer, so the shoot <b>bends towards light</b>.",
        "<b>Gibberellins</b> help stems grow; <b>cytokinins</b> promote <b>cell division</b> (high in fruits and seeds).",
        "<b>Abscisic acid</b> <b>inhibits growth</b>; it causes wilting of leaves and is a stress hormone."
      ],
      cards: [
        { t: "Hormone hook", tag: "hook", b: "<p><b>“Auxin bends, gibberellin lengthens, cytokinin divides, abscisic acid stops.”</b></p>" }
      ],
      exam: ["Distinguish the movement of Mimosa leaves from phototropism.", "Explain how auxin causes a shoot to bend towards light."]
    },
    {
      id: "horm", title: "Hormones in animals", sub: "Chemical messengers", icon: "🧪", color: "#7B4DFF",
      quick: [
        "<b>Hormones</b> are chemicals made by <b>endocrine glands</b> and carried by blood to target organs; they act more slowly but more widely than nerves.",
        "<b>Adrenaline</b> (adrenal glands) prepares the body for emergencies: the heart beats faster, breathing speeds up and more blood goes to muscles.",
        "<b>Thyroxin</b> (thyroid) controls carbohydrate, protein and fat metabolism; making it needs <b>iodine</b>. Lack of iodine causes <b>goitre</b> (swollen neck), so <b>iodised salt</b> is advised.",
        "<b>Growth hormone</b> from the <b>pituitary</b> controls growth: too little in childhood causes dwarfism, too much gigantism. The hypothalamus sends releasing hormones to the pituitary.",
        "<b>Testosterone</b> (testes) and <b>oestrogen</b> (ovaries) bring about the changes of puberty. <b>Insulin</b> (pancreas) controls blood sugar; too little insulin causes <b>diabetes</b>.",
        "<b>Feedback mechanism</b>: the timing and amount of hormone release are controlled by the body's needs. When blood sugar rises, the pancreas releases more insulin; when it falls, insulin release drops."
      ],
      cards: [
        { t: "Gland hook", tag: "hook", b: "<p><b>“Adrenal—alarm, thyroid—iodine, pancreas—sugar, pituitary—growth.”</b></p>" }
      ],
      exam: ["Why is iodised salt advised?", "Explain feedback control of insulin release."]
    }
  ],
  flashcards: [
    { k: "Neuron", c: "neuron", q: "Part of a neuron that receives information?", a: "Dendrites." },
    { k: "Neuron", c: "neuron", q: "Gap between two neurons?", a: "Synapse." },
    { k: "Neuron", c: "neuron", q: "How does an impulse cross a synapse?", a: "As chemicals released by the nerve ending." },
    { k: "Reflex", c: "reflex", q: "Where are reflex arcs formed?", a: "In the spinal cord." },
    { k: "Reflex", c: "reflex", q: "Effector in a reflex arc?", a: "Muscle (or gland)." },
    { k: "Brain", c: "brain", q: "Part of brain that keeps balance?", a: "Cerebellum." },
    { k: "Brain", c: "brain", q: "Part controlling blood pressure and vomiting?", a: "Medulla (hindbrain)." },
    { k: "Brain", c: "brain", q: "Main thinking part of the brain?", a: "Forebrain (cerebrum)." },
    { k: "Brain", c: "brain", q: "What protects the spinal cord?", a: "Vertebral column." },
    { k: "Plant", c: "move", q: "How do Mimosa leaves fold?", a: "Cells change shape by changing water content." },
    { k: "Plant", c: "move", q: "Growth of pollen tube towards ovule?", a: "Chemotropism." },
    { k: "Plant", c: "move", q: "Roots growing downwards?", a: "Positive geotropism." },
    { k: "Hormone", c: "phorm", q: "Plant hormone for bending towards light?", a: "Auxin." },
    { k: "Hormone", c: "phorm", q: "Plant hormone that inhibits growth?", a: "Abscisic acid." },
    { k: "Hormone", c: "ahorm", q: "Mineral needed to make thyroxin?", a: "Iodine." },
    { k: "Hormone", c: "ahorm", q: "Hormone deficient in diabetes?", a: "Insulin." },
    { k: "Hormone", c: "ahorm", q: "Emergency hormone?", a: "Adrenaline." },
    { k: "Feedback", c: "feed", q: "What does the pancreas do when blood sugar rises?", a: "Releases more insulin." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A hot tawa",
      text: "<p>While cooking, a boy accidentally touches a hot tawa and pulls his hand back before he even feels the pain.</p>",
      qs: [
        { q: "Name this response and say why it is useful.", m: 2, type: "Reflex", c: "reflex", hint: "Automatic.", points: [{ p: "Reflex action", m: 1, k: ["reflex"] }, { p: "Quick automatic response protects from injury", m: 1, k: ["protect", "quick", "injury"] }], structure: ["Name, use."], model: "<p>A <b>reflex action</b>: a quick, automatic response that <b>protects</b> the body from injury without waiting for the brain to think.</p>" },
        { q: "Trace the path of the message.", m: 1, type: "Reflex arc", c: "reflex", hint: "Five parts.", points: [{ p: "Receptor → sensory neuron → spinal cord → motor neuron → muscle", m: 1, k: ["sensory", "spinal cord", "motor"] }], structure: ["One line."], model: "<p>Heat receptor in skin → <b>sensory neuron</b> → relay neuron in <b>spinal cord</b> → <b>motor neuron</b> → arm <b>muscle</b> (effector).</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Learning to cycle",
      text: "<p>A girl learning to ride a bicycle slowly gets better at keeping her balance and steering straight.</p>",
      qs: [
        { q: "Which part of the brain controls this?", m: 1, type: "Brain", c: "brain", hint: "Hindbrain.", points: [{ p: "Cerebellum", m: 1, k: ["cerebellum"] }], structure: ["One word."], model: "<p>The <b>cerebellum</b> in the hindbrain.</p>" },
        { q: "Name two other actions it controls and one function of the medulla.", m: 2, type: "Functions", c: "brain", hint: "Posture; involuntary.", points: [{ p: "Posture, walking straight, picking up a pencil", m: 1, k: ["posture", "walking", "pencil"] }, { p: "Medulla: blood pressure / salivation / vomiting", m: 1, k: ["blood pressure", "salivation", "vomiting"] }], structure: ["Cerebellum, medulla."], model: "<p>The cerebellum also controls <b>posture</b> and precise movements like <b>walking straight</b> or <b>picking up a pencil</b>. The <b>medulla</b> controls involuntary actions such as <b>blood pressure, salivation and vomiting</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "A plant on the windowsill",
      text: "<p>A potted plant kept near a window slowly bends its shoot towards the light, while its roots grow downwards.</p>",
      qs: [
        { q: "Name both movements.", m: 2, type: "Tropisms", c: "move", hint: "Light, gravity.", points: [{ p: "Shoot: positive phototropism", m: 1, k: ["phototropism"] }, { p: "Roots: positive geotropism", m: 1, k: ["geotropism", "gravitropism"] }], structure: ["Shoot, root."], model: "<p>The shoot shows <b>positive phototropism</b> (towards light); the roots show <b>positive geotropism</b> (towards gravity).</p>" },
        { q: "Explain how the shoot bends.", m: 2, type: "Auxin", c: "phorm", hint: "Shaded side.", points: [{ p: "Auxin from shoot tip moves to shaded side", m: 1, k: ["auxin", "shaded"] }, { p: "Cells on shaded side grow longer ⇒ bends to light", m: 1, k: ["longer", "elongat"] }], structure: ["Hormone, effect."], model: "<p><b>Auxin</b> made at the shoot tip diffuses to the <b>shaded side</b>. It makes cells there <b>grow longer</b>, so the shoot bends towards the light.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Swollen necks in a hill village",
      text: "<p>A health worker finds many people in a hill village with swollen necks. Their salt is not iodised.</p>",
      qs: [
        { q: "Name the condition and its cause.", m: 2, type: "Goitre", c: "ahorm", hint: "Thyroid.", points: [{ p: "Goitre", m: 1, k: ["goitre", "goiter"] }, { p: "Iodine deficiency → thyroid cannot make thyroxin", m: 1, k: ["iodine", "thyroxin"] }], structure: ["Name, cause."], model: "<p><b>Goitre</b>: lack of <b>iodine</b> means the thyroid cannot make enough <b>thyroxin</b>, and the gland swells.</p>" },
        { q: "What should be advised, and what does thyroxin do?", m: 2, type: "Prevention", c: "ahorm", hint: "Salt.", points: [{ p: "Use iodised salt", m: 1, k: ["iodised", "iodized"] }, { p: "Thyroxin regulates carbohydrate, protein, fat metabolism", m: 1, k: ["metabolism"] }], structure: ["Advice, role."], model: "<p>Use <b>iodised salt</b>. Thyroxin regulates <b>carbohydrate, protein and fat metabolism</b> for balanced growth.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Before a big match",
      text: "<p>Just before a final, a goalkeeper feels her heart pounding and breathing faster. Later, after lunch, her blood sugar rises and then returns to normal.</p>",
      qs: [
        { q: "Which hormone causes the pre-match changes, from which gland, and how does it help?", m: 3, type: "Adrenaline", c: "ahorm", hint: "Emergency.", points: [{ p: "Adrenaline from adrenal glands", m: 1, k: ["adrenaline", "adrenal"] }, { p: "Heart beats faster, more O₂ to muscles", m: 1, k: ["heart", "muscles"] }, { p: "Breathing rate rises; body ready for action", m: 1, k: ["breathing", "ready"] }], structure: ["Hormone, gland, effects."], model: "<p><b>Adrenaline</b> from the <b>adrenal glands</b>. It makes the <b>heart beat faster</b>, sending more oxygen to the <b>muscles</b>, and increases the <b>breathing rate</b>, preparing the body for quick action.</p>" },
        { q: "How is her blood sugar brought back to normal?", m: 1, type: "Feedback", c: "feed", hint: "Insulin.", points: [{ p: "Pancreas releases more insulin (feedback)", m: 1, k: ["insulin", "pancreas", "feedback"] }], structure: ["One line."], model: "<p>Rising sugar is sensed by the <b>pancreas</b>, which releases more <b>insulin</b>; as sugar falls, insulin release falls — a <b>feedback mechanism</b>.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "neuron", q: "The part of a neuron that carries the impulse away from the cell body is the:", o: ["Axon", "Dendrite", "Synapse", "Nucleus"], a: 0, hint: "Long fibre.", why: "<b>Axon</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "brain", q: "Balance and posture are controlled by the:", o: ["Cerebellum", "Cerebrum", "Medulla", "Spinal cord"], a: 0, hint: "Hindbrain.", why: "<b>Cerebellum</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "ahorm", q: "Iodine is needed by the body to make:", o: ["Thyroxin", "Insulin", "Adrenaline", "Growth hormone"], a: 0, hint: "Thyroid.", why: "<b>Thyroxin</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "phorm", q: "Which plant hormone inhibits growth?", o: ["Abscisic acid", "Auxin", "Gibberellin", "Cytokinin"], a: 0, hint: "Wilting.", why: "<b>Abscisic acid</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "move", q: "The growth of a pollen tube towards the ovule is:", o: ["Chemotropism", "Phototropism", "Geotropism", "Hydrotropism"], a: 0, hint: "Chemical.", why: "<b>Chemotropism</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "reflex", q: "Reflex arcs are formed in the:", o: ["Spinal cord", "Cerebrum", "Cerebellum", "Pituitary"], a: 0, hint: "Fast route.", why: "<b>Spinal cord</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "move", q: "The folding of Mimosa leaves on touch is due to:", o: ["Change in water content of cells", "Growth of cells", "Action of auxin", "Nerve impulses"], a: 0, hint: "No growth.", why: "<b>Water content change</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "ahorm", q: "Deficiency of growth hormone in childhood causes:", o: ["Dwarfism", "Goitre", "Diabetes", "Gigantism"], a: 0, hint: "Pituitary.", why: "<b>Dwarfism</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "phorm", q: "A shoot bends towards light.", r: "Auxin collects on the shaded side and makes those cells grow longer.", a: 0, hint: "Auxin.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "ahorm", q: "Iodised salt is advised in our diet.", r: "Iodine is needed for making thyroxin.", a: 0, hint: "Goitre.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "reflex", q: "Reflex actions need thinking by the forebrain.", r: "Reflex arcs are formed in the spinal cord.", a: 3, hint: "Automatic.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "neuron", q: "An impulse crosses a synapse as a chemical signal.", a: true, hint: "Chemicals.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "move", q: "Plants have a nervous system.", a: false, hint: "Hormones.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "brain", q: "The brain is protected by a fluid-filled covering inside the skull.", a: true, hint: "Shock absorber.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "ahorm", q: "Match the gland with its hormone.", pairs: [["Thyroid", "Thyroxin"], ["Pancreas", "Insulin"], ["Adrenal", "Adrenaline"], ["Pituitary", "Growth hormone"]], hint: "Glands.", why: "Standard pairs." },
    { id: "q16", t: "match", d: "M", m: 4, c: "phorm", q: "Match the plant hormone with its role.", pairs: [["Auxin", "Bending towards light"], ["Gibberellin", "Stem growth"], ["Cytokinin", "Cell division"], ["Abscisic acid", "Inhibits growth, wilting"]], hint: "Plant hormones.", why: "Standard roles." },
    { id: "q17", t: "match", d: "M", m: 4, c: "move", q: "Match the stimulus with the tropism.", pairs: [["Light", "Phototropism"], ["Gravity", "Geotropism"], ["Water", "Hydrotropism"], ["Chemicals", "Chemotropism"]], hint: "Tropisms.", why: "Standard pairs." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "neuron", q: "The junction between two neurons is called a ______.", acc: ["synapse"], hint: "Gap.", why: "<b>Synapse</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "ahorm", q: "Lack of insulin causes ______.", acc: ["diabetes"], hint: "Sugar.", why: "<b>Diabetes</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "brain", q: "Involuntary actions such as salivation are controlled by the ______.", acc: ["medulla", "hindbrain"], hint: "Hindbrain part.", why: "<b>Medulla</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "ahorm", q: "The hormone that prepares the body for an emergency is ______.", acc: ["adrenaline"], hint: "Fight or flight.", why: "<b>Adrenaline</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "ahorm", q: "Name the condition caused by iodine deficiency.", acc: ["goitre", "goiter"], hint: "Neck.", why: "<b>Goitre</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "move", q: "Name the touch-sensitive plant studied in this chapter.", acc: ["mimosa", "mimosa pudica", "touch-me-not", "chhui-mui"], hint: "Chhui-mui.", why: "<b>Mimosa pudica</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "reflex", q: "What is a reflex arc? Describe its components with an example.", hint: "Five parts.", why: "", points: [{ p: "Pathway of a reflex action", m: 1, k: ["pathway"] }, { p: "Receptor → sensory neuron → relay in spinal cord", m: 1, k: ["receptor", "sensory", "spinal"] }, { p: "→ motor neuron → effector; e.g. hot object", m: 1, k: ["motor", "effector"] }], model: "<p>A <b>reflex arc</b> is the <b>pathway</b> followed by a reflex action. Touching a hot object: the <b>receptor</b> in the skin detects heat and sends an impulse along a <b>sensory neuron</b> to a <b>relay neuron in the spinal cord</b>.</p><p>The relay neuron passes it to a <b>motor neuron</b>, which carries it to the arm muscle (<b>effector</b>), which pulls the hand away.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "move", q: "Distinguish the movement of Mimosa leaves from the bending of a shoot towards light.", hint: "Growth or not.", why: "", points: [{ p: "Mimosa: quick, not growth; water content change", m: 1, k: ["water", "not growth", "quick"] }, { p: "Phototropism: slow, growth movement", m: 1, k: ["growth", "slow"] }, { p: "Phototropism directional, controlled by auxin", m: 1, k: ["auxin", "direction"] }], model: "<p><b>Mimosa</b> leaves fold <b>quickly</b> on touch; there is <b>no growth</b> — cells change shape by changing the amount of <b>water</b> in them.</p><p>Bending towards light (<b>phototropism</b>) is a <b>slow growth movement</b> in a definite direction, caused by <b>auxin</b> making cells on the shaded side grow longer.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "brain", q: "Describe the three main parts of the human brain and their functions, and how the brain is protected.", hint: "Fore, mid, hind.", why: "", points: [{ p: "Forebrain: thinking, sensory and motor areas, hunger", m: 1, k: ["thinking", "forebrain"] }, { p: "Midbrain: some involuntary actions", m: 1, k: ["midbrain"] }, { p: "Hindbrain: cerebellum (balance), medulla/pons (involuntary)", m: 1, k: ["cerebellum", "medulla"] }, { p: "Skull and fluid-filled covering", m: 1, k: ["skull", "fluid"] }], model: "<p>The <b>forebrain</b> is the main thinking part, with areas for receiving sensations, controlling voluntary muscles, and linking them; it also controls hunger. The <b>midbrain</b> controls some involuntary actions.</p><p>The <b>hindbrain</b> has the <b>cerebellum</b> (posture, balance, precise movements) and the <b>medulla and pons</b> (involuntary actions like blood pressure, salivation, vomiting). The brain is protected by the bony <b>skull</b> and a <b>fluid-filled</b> covering that absorbs shocks.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "phorm", q: "Name four plant hormones and give one function of each.", hint: "A, G, C, ABA.", why: "", points: [{ p: "Auxin: cell elongation, phototropism", m: 1, k: ["auxin"] }, { p: "Gibberellin: stem growth", m: 1, k: ["gibberellin"] }, { p: "Cytokinin: cell division", m: 1, k: ["cytokinin"] }, { p: "Abscisic acid: inhibits growth, wilting", m: 1, k: ["abscisic"] }], model: "<p><b>Auxin</b>: made at the shoot tip; makes cells grow longer, causing bending towards light. <b>Gibberellins</b>: help the stem grow.</p><p><b>Cytokinins</b>: promote cell division; present in high amounts in fruits and seeds. <b>Abscisic acid</b>: inhibits growth and causes wilting of leaves.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "ahorm", q: "(a) What are hormones? How is hormonal control different from nervous control? (b) Give the gland and function of thyroxin, insulin and growth hormone. (c) Explain the feedback mechanism with an example.", hint: "Endocrine.", why: "", points: [{ p: "(a) Chemicals from endocrine glands carried by blood", m: 1, k: ["endocrine", "blood"] }, { p: "(a) Slower, longer-lasting, reach all cells vs fast, local nerves", m: 1, k: ["slower", "fast"] }, { p: "(b) Thyroid—thyroxin—metabolism; needs iodine", m: 1, k: ["thyroid", "metabolism"] }, { p: "(b) Pancreas—insulin—blood sugar", m: 1, k: ["pancreas", "sugar"] }, { p: "(b) Pituitary—growth hormone—growth", m: 1, k: ["pituitary", "growth"] }, { p: "(c) High sugar → more insulin; low → less", m: 1, k: ["feedback", "insulin"] }], model: "<p>(a) <b>Hormones</b> are chemical messengers secreted by <b>endocrine glands</b> directly into the <b>blood</b>, which carries them to target organs. Nervous control is <b>fast</b> and reaches only cells connected by nerves; hormonal control is <b>slower</b> but reaches all cells and its effects last longer.</p><p>(b) <b>Thyroxin</b> (thyroid) regulates carbohydrate, protein and fat <b>metabolism</b>; it needs iodine. <b>Insulin</b> (pancreas) regulates <b>blood sugar</b>. <b>Growth hormone</b> (pituitary) controls <b>growth</b> and development.</p><p>(c) In a <b>feedback mechanism</b>, the amount of hormone depends on the body's need. When blood sugar <b>rises</b>, cells of the pancreas sense it and release <b>more insulin</b>; as sugar <b>falls</b>, insulin release <b>decreases</b>.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "brain", q: "After a head injury, a person cannot walk straight or keep balance, but thinks clearly. The part most likely affected is the:", o: ["Cerebellum", "Forebrain", "Medulla", "Spinal cord"], a: 0, hint: "Balance.", why: "<b>Cerebellum</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "phorm", q: "A farmer wants to slow down growth and help crops survive a drought. The hormone involved naturally is:", o: ["Abscisic acid", "Auxin", "Gibberellin", "Cytokinin"], a: 0, hint: "Stress hormone.", why: "<b>Abscisic acid</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "neuron", passage: "A diagram shows a nerve cell with branched ends, a cell body and a long fibre.", q: "The branched ends that receive information are:", o: ["Dendrites", "Axon", "Synapse", "Nerve ending"], a: 0, hint: "Receive.", why: "<b>Dendrites</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "neuron", passage: "Same diagram.", q: "The impulse travels along the long fibre as:", o: ["An electrical signal", "A hormone", "Blood flow", "Water movement"], a: 0, hint: "Electric.", why: "<b>Electrical</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "neuron", passage: "Same diagram, the impulse reaches the next cell.", q: "At the synapse, the signal is carried by:", o: ["Chemicals", "Electrons only", "Light", "Bone"], a: 0, hint: "Release.", why: "<b>Chemicals</b>." }
  ],
  find: {
    mcq: [
      { s: "Branched ends receive the message.", o: ["Dendrites (neuron)", "Axon", "Synapse", "Spinal cord"], a: 0, c: "neuron", d: "E", why: "<b>Dendrites</b>." },
      { s: "Chemicals cross a tiny gap.", o: ["Synapse", "Reflex", "Tropism", "Feedback"], a: 0, c: "neuron", d: "M", why: "<b>Synapse</b>." },
      { s: "Hand jerks back from a flame.", o: ["Reflex action", "Phototropism", "Feedback", "Hormone action"], a: 0, c: "reflex", d: "E", why: "<b>Reflex</b>." },
      { s: "Sensory → spinal cord → motor neuron.", o: ["Reflex arc", "Brain", "Tropism", "Hormone"], a: 0, c: "reflex", d: "M", why: "<b>Reflex arc</b>." },
      { s: "Main thinking and voluntary control.", o: ["Forebrain", "Medulla", "Cerebellum", "Pons"], a: 0, c: "brain", d: "C", why: "<b>Forebrain</b>." },
      { s: "Steady walking and riding a bicycle.", o: ["Cerebellum", "Forebrain", "Spinal cord", "Pituitary"], a: 0, c: "brain", d: "C", why: "<b>Cerebellum</b>." },
      { s: "Bony box and shock-absorbing fluid.", o: ["Protection of the brain", "Reflex arc", "Synapse", "Feedback"], a: 0, c: "brain", d: "M", why: "<b>Protection</b>." },
      { s: "Leaves fold on touch without growth.", o: ["Mimosa (water change)", "Phototropism", "Auxin action", "Geotropism"], a: 0, c: "move", d: "E", why: "<b>Mimosa</b>." },
      { s: "Roots grow towards moist soil.", o: ["Hydrotropism", "Phototropism", "Chemotropism", "Reflex"], a: 0, c: "move", d: "M", why: "<b>Hydrotropism</b>." },
      { s: "Shaded side grows longer.", o: ["Auxin action", "Abscisic acid", "Insulin", "Thyroxin"], a: 0, c: "phorm", d: "E", why: "<b>Auxin</b>." },
      { s: "Promotes cell division in fruits.", o: ["Cytokinin", "Abscisic acid", "Auxin", "Adrenaline"], a: 0, c: "phorm", d: "M", why: "<b>Cytokinin</b>." },
      { s: "Heart pounds before an exam.", o: ["Adrenaline", "Insulin", "Thyroxin", "Auxin"], a: 0, c: "ahorm", d: "E", why: "<b>Adrenaline</b>." },
      { s: "Swollen neck in an iodine-poor area.", o: ["Goitre (thyroxin)", "Diabetes", "Dwarfism", "Reflex"], a: 0, c: "ahorm", d: "M", why: "<b>Goitre</b>." },
      { s: "Too little hormone in childhood keeps height short.", o: ["Growth hormone deficiency", "Insulin excess", "Auxin", "Synapse"], a: 0, c: "ahorm", d: "C", why: "<b>Growth hormone</b>." },
      { s: "More sugar → more insulin; less sugar → less insulin.", o: ["Feedback mechanism", "Reflex arc", "Tropism", "Synapse"], a: 0, c: "feed", d: "M", why: "<b>Feedback</b>." },
      { s: "Hormone amount matched to the body's need.", o: ["Feedback control", "Reflex", "Phototropism", "Catenation"], a: 0, c: "feed", d: "E", why: "<b>Feedback</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Axon and synapse.", "Neurons, nerve impulses and synapse", "neuron"], ["Spinal cord shortcut.", "Reflex action and reflex arc", "reflex"], ["Cerebellum.", "Human brain and its protection", "brain"], ["Chemotropism.", "Plant movements and tropisms", "move"], ["Abscisic acid.", "Plant hormones", "phorm"], ["Iodised salt.", "Hormones in animals", "ahorm"]] }
    ],
    wrong: [
      { stmts: ["Dendrites receive information.", "Axon carries impulses away.", "Synapse is inside the nucleus.", "Chemicals cross the synapse."], a: 2, c: "neuron", why: "A synapse is the <b>gap between neurons</b>." },
      { stmts: ["Cerebellum controls balance.", "Medulla controls vomiting.", "Forebrain controls only reflexes.", "Skull protects the brain."], a: 2, c: "brain", why: "The forebrain is the <b>thinking</b> part." },
      { stmts: ["Thyroxin needs iodine.", "Insulin lowers blood sugar.", "Adrenaline slows the heart.", "Growth hormone is from the pituitary."], a: 2, c: "ahorm", why: "Adrenaline makes the heart <b>beat faster</b>." }
    ],
    para: [
      { target: "Plant movements and tropisms", c: "move", sents: ["A gardener planted a creeper near a wall.", "Its tendrils coiled around the support as they touched it.", "The wall was yellow.", "It rained in the evening."], a: 1, why: "<b>Tendril movement</b>." },
      { target: "Hormones in animals", c: "ahorm", sents: ["A doctor checked a patient's blood report.", "The pancreas was not making enough insulin, so blood sugar stayed high.", "The clinic had a fan.", "The patient was polite."], a: 1, why: "<b>Insulin / diabetes</b>." },
      { target: "Human brain and its protection", c: "brain", sents: ["A cyclist wore a helmet on a busy road.", "The skull and the fluid around his brain further cushioned it in a minor fall.", "His bike was red.", "Traffic was slow."], a: 1, why: "<b>Brain protection</b>." }
    ],
    explain: [
      { s: "Reflexes are faster than thought-out actions.", o: ["The spinal cord responds without waiting for the brain", "Muscles move by themselves", "Hormones act instantly", "The forebrain is skipped always"], a: 0, c: "reflex", why: "<b>Spinal shortcut</b>." },
      { s: "Shoots bend towards a window.", o: ["Auxin makes shaded-side cells grow longer", "Leaves lose water", "Roots push them", "Abscisic acid acts"], a: 0, c: "phorm", why: "<b>Auxin</b>." },
      { s: "People in hilly areas are advised iodised salt.", o: ["Their diet may lack iodine for thyroxin", "They need more insulin", "They have no thyroid", "Salt cures diabetes"], a: 0, c: "ahorm", why: "<b>Iodine</b>." },
      { s: "Insulin falls when sugar falls.", o: ["Feedback matches release to need", "Pancreas stops working", "Adrenaline takes over", "Thyroid controls it"], a: 0, c: "feed", why: "<b>Feedback</b>." }
    ]
  }
});
