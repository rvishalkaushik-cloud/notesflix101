/* Revision Arena · Class X Science · Chapter 8 · Heredity (rationalised syllabus, no evolution section). Original cases. */
NFArena.register({
  id: "sci10-ch8", cls: "X", subject: "Science", unit: "Biology · Chapter", num: "8",
  title: "Heredity",
  tagline: "Accumulation of variation, Mendel's experiments with pea plants, monohybrid (3:1) and dihybrid (9:3:3:1) crosses, how genes control traits, chromosomes and gene pairs, and sex determination.",
  notesLink: "../#sci10-ch8",
  concepts: {
    var: { n: "Accumulation of variation", s: "var" },
    mendel: { n: "Mendel and the monohybrid cross", s: "mendel" },
    dihy: { n: "Dihybrid cross and independent inheritance", s: "mendel" },
    trait: { n: "How genes control traits", s: "gene" },
    chrom: { n: "Chromosomes and gene pairs", s: "gene" },
    sexd: { n: "Sex determination in humans", s: "sex" },
    env: { n: "Environmental sex determination", s: "sex" }
  },
  overview: {
    text: "Each generation inherits a <b>common body design</b> plus small <b>variations</b>; sexual reproduction creates more variation than asexual. <b>Gregor Mendel</b> crossed garden pea plants with contrasting traits and found that one trait is <b>dominant</b> and the other <b>recessive</b>, giving a <b>3 : 1</b> ratio in the F2 of a <b>monohybrid cross</b> and <b>9 : 3 : 3 : 1</b> in a <b>dihybrid cross</b>, which shows traits are inherited <b>independently</b>. <b>Genes</b> are sections of DNA that make <b>proteins</b>, often enzymes, which control traits. Genes come in <b>pairs</b>, one from each parent. In humans, sex is set by the <b>X or Y chromosome</b> in the father's sperm; in some animals the <b>environment</b> decides sex.",
    points: [
      "Pure tall (TT) × pure short (tt) → F1 all tall (Tt) → F2 3 tall : 1 short.",
      "F2 genotypes: 1 TT : 2 Tt : 1 tt.",
      "Round yellow × wrinkled green → F2 9 : 3 : 3 : 1, with new combinations.",
      "Mother gives X always; father gives X (girl) or Y (boy)."
    ],
    map: {
      center: "Heredity",
      branches: [
        { t: "Variation", c: ["DNA copying", "Sexual > asexual"] },
        { t: "Mendel", c: ["Pea traits", "3 : 1", "9 : 3 : 3 : 1"] },
        { t: "Genes", c: ["Proteins, enzymes", "Height", "Gene pairs"] },
        { t: "Sex", c: ["XX / XY", "Father's sperm", "Temperature"] }
      ]
    }
  },
  sections: [
    {
      id: "var", title: "Variation", sub: "Copies with differences", icon: "🧬", color: "#2F6BFF",
      quick: [
        "Reproduction gives offspring a <b>common basic body design</b>, but DNA copying is not perfect, so small <b>variations</b> appear.",
        "In <b>asexual reproduction</b> variations are few, arising only from small copying errors; offspring are nearly identical to the parent.",
        "<b>Sexual reproduction</b> combines DNA from <b>two parents</b>, so it produces much <b>more variation</b>.",
        "Variations made in one generation are passed on and new ones added, so variation <b>accumulates</b> over generations.",
        "Not all variations are equally useful: some help an individual <b>survive</b> better in its surroundings (e.g. bacteria that tolerate heat).",
        "<b>Heredity</b> is the passing of traits from parents to offspring; the rules that govern it are the rules of inheritance."
      ],
      cards: [
        { t: "Variation hook", tag: "hook", b: "<p><b>“Two parents, more mix.”</b></p>" }
      ],
      exam: ["Why does sexual reproduction give more variation than asexual?", "How does variation accumulate over generations?"]
    },
    {
      id: "mendel", title: "Mendel's experiments", sub: "Pea plants and ratios", icon: "🌱", color: "#12B5A6",
      quick: [
        "<b>Gregor Mendel</b> worked with <b>garden pea</b> plants, which have clear <b>contrasting traits</b>: tall/short plants, round/wrinkled seeds, yellow/green seeds, violet/white flowers.",
        "<b>Monohybrid cross</b>: pure tall (TT) × pure short (tt). All <b>F1</b> plants are tall (Tt). The trait seen in F1 is <b>dominant</b>; the hidden one is <b>recessive</b>.",
        "Self-pollinating F1 gives an <b>F2</b> of <b>3 tall : 1 short</b> (phenotype). Genotypes are <b>1 TT : 2 Tt : 1 tt</b>.",
        "So each plant carries <b>two copies</b> of the factor (gene) for a trait; a recessive trait shows only when <b>both copies</b> are recessive (tt).",
        "<b>Dihybrid cross</b>: round yellow (RRYY) × wrinkled green (rryy). F1 all round yellow (RrYy).",
        "F2: <b>9 round yellow : 3 round green : 3 wrinkled yellow : 1 wrinkled green</b>. New combinations (round green, wrinkled yellow) show that the two traits are <b>inherited independently</b>."
      ],
      cards: [
        { t: "Ratio hook", tag: "hook", b: "<p><b>“One trait 3 : 1, two traits 9 : 3 : 3 : 1.”</b></p>" }
      ],
      exam: ["Show a monohybrid cross with a checkerboard.", "How does a dihybrid cross prove independent inheritance?"]
    },
    {
      id: "gene", title: "Genes and chromosomes", sub: "How traits are made", icon: "🔬", color: "#FF8A1F",
      quick: [
        "A <b>gene</b> is a section of DNA that carries the information for making a <b>protein</b>.",
        "Many proteins are <b>enzymes</b>, and enzymes control body processes. So genes control traits through proteins.",
        "<b>Height example</b>: plant height depends on the amount of a plant <b>growth hormone</b>, which is made with the help of an enzyme. If the gene gives an efficient enzyme, more hormone forms and the plant is <b>tall</b>; if the gene is altered and the enzyme is less efficient, less hormone forms and the plant is <b>short</b>.",
        "Genes are carried on <b>chromosomes</b>. Body cells have chromosomes in <b>pairs</b>: one copy from the mother, one from the father.",
        "Each <b>germ cell</b> (sperm or egg) takes <b>only one</b> chromosome from each pair, so it has one set of genes.",
        "When two germ cells fuse, the <b>zygote</b> gets the normal number of chromosomes back, keeping the DNA amount constant across generations."
      ],
      cards: [
        { t: "Gene hook", tag: "hook", b: "<p><b>“Gene → protein (enzyme) → trait.”</b></p>" }
      ],
      exam: ["Explain with an example how genes control traits.", "Why does each germ cell carry only one set of genes?"]
    },
    {
      id: "sex", title: "Sex determination", sub: "XX, XY and temperature", icon: "⚥", color: "#7B4DFF",
      quick: [
        "In some animals the <b>environment</b> decides sex: in some reptiles the <b>temperature</b> at which fertilised eggs are kept decides whether the young are male or female.",
        "Some animals such as <b>snails</b> can <b>change sex</b>, so sex is not fixed genetically in them.",
        "In <b>humans</b>, sex is largely genetic. Most chromosomes come as maternal and paternal copies: <b>22 such pairs</b>.",
        "The remaining pair is the <b>sex chromosomes</b>: <b>women XX</b> (a perfect pair), <b>men XY</b> (a normal X and a short Y).",
        "Every egg from the mother carries an <b>X</b>. A sperm carries either <b>X or Y</b>.",
        "X sperm + egg → <b>XX girl</b>; Y sperm + egg → <b>XY boy</b>. So the child's sex depends on the <b>father's sperm</b>, and the chance of a boy or girl is <b>50%</b> each time."
      ],
      cards: [
        { t: "Sex hook", tag: "hook", b: "<p><b>“Mother gives X; father decides with X or Y.”</b></p>" }
      ],
      exam: ["Explain sex determination in humans with a diagram.", "Why is it wrong to blame the mother for the sex of a child?"]
    }
  ],
  flashcards: [
    { k: "Variation", c: "var", q: "Which reproduction gives more variation?", a: "Sexual reproduction." },
    { k: "Variation", c: "var", q: "Why do variations arise?", a: "DNA copying is not perfect." },
    { k: "Mendel", c: "mendel", q: "Plant used by Mendel?", a: "Garden pea." },
    { k: "Mendel", c: "mendel", q: "F1 of TT × tt?", a: "All tall (Tt)." },
    { k: "Mendel", c: "mendel", q: "F2 phenotype ratio of a monohybrid cross?", a: "3 : 1." },
    { k: "Mendel", c: "mendel", q: "F2 genotype ratio of a monohybrid cross?", a: "1 TT : 2 Tt : 1 tt." },
    { k: "Mendel", c: "mendel", q: "When does a recessive trait show?", a: "When both gene copies are recessive." },
    { k: "Dihybrid", c: "dihy", q: "F2 ratio of a dihybrid cross?", a: "9 : 3 : 3 : 1." },
    { k: "Dihybrid", c: "dihy", q: "New combinations in F2 of round yellow × wrinkled green?", a: "Round green and wrinkled yellow." },
    { k: "Dihybrid", c: "dihy", q: "What do new combinations prove?", a: "Traits are inherited independently." },
    { k: "Genes", c: "trait", q: "What is a gene?", a: "A section of DNA that codes for a protein." },
    { k: "Genes", c: "trait", q: "How does a gene make a plant tall?", a: "Efficient enzyme → more growth hormone." },
    { k: "Genes", c: "chrom", q: "How many sets of genes in a germ cell?", a: "One." },
    { k: "Genes", c: "chrom", q: "Where do the two copies of each chromosome come from?", a: "One from each parent." },
    { k: "Sex", c: "sexd", q: "Sex chromosomes of a human male?", a: "XY." },
    { k: "Sex", c: "sexd", q: "Which parent's germ cell decides the child's sex?", a: "Father's sperm (X or Y)." },
    { k: "Sex", c: "env", q: "What decides sex in some reptiles?", a: "Temperature of incubation of eggs." },
    { k: "Sex", c: "env", q: "Name an animal that can change sex.", a: "Snail." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Tall and dwarf peas",
      text: "<p>A school garden club crosses a pure-breeding tall pea plant with a pure-breeding short one and grows the seeds.</p>",
      qs: [
        { q: "What will the F1 plants look like, and what is the tall trait called?", m: 2, type: "Monohybrid", c: "mendel", hint: "Shown in F1.", points: [{ p: "All F1 tall (Tt)", m: 1, k: ["all tall", "tt"] }, { p: "Tall is dominant", m: 1, k: ["dominant"] }], structure: ["F1, term."], model: "<p>All F1 plants are <b>tall</b> (Tt). Tall is the <b>dominant</b> trait; short is recessive.</p>" },
        { q: "If F1 plants self-pollinate, what ratio appears in F2?", m: 1, type: "Ratio", c: "mendel", hint: "Three to one.", points: [{ p: "3 tall : 1 short", m: 1, k: ["3:1", "3 : 1", "3 tall"] }], structure: ["One line."], model: "<p><b>3 tall : 1 short</b> (genotypes 1 TT : 2 Tt : 1 tt).</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "A family argument",
      text: "<p>A family with two daughters blames the mother for not having a son. A Class 10 student explains the science.</p>",
      qs: [
        { q: "Whose germ cell decides the sex of the child? Why?", m: 2, type: "Sex", c: "sexd", hint: "X or Y.", points: [{ p: "Father's sperm", m: 1, k: ["father", "sperm"] }, { p: "Egg always X; sperm X or Y", m: 1, k: ["x or y", "always x"] }], structure: ["Who, why."], model: "<p>The <b>father's sperm</b> decides. Every egg carries an <b>X</b>; a sperm carries either <b>X or Y</b>. X sperm gives a girl (XX), Y sperm a boy (XY).</p>" },
        { q: "What is the chance that their next child is a son?", m: 1, type: "Chance", c: "sexd", hint: "Each time.", points: [{ p: "50% (1 in 2)", m: 1, k: ["50", "half", "1 in 2"] }], structure: ["One line."], model: "<p><b>50%</b>; earlier children do not change the chance.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Round yellow meets wrinkled green",
      text: "<p>A student crosses a pea plant with round yellow seeds (RRYY) with one having wrinkled green seeds (rryy). F1 plants are self-pollinated.</p>",
      qs: [
        { q: "State the F1 seeds and the F2 ratio.", m: 2, type: "Dihybrid", c: "dihy", hint: "Dihybrid ratio.", points: [{ p: "F1 all round yellow (RrYy)", m: 1, k: ["round yellow", "rryy"] }, { p: "F2 9 : 3 : 3 : 1", m: 1, k: ["9:3:3:1", "9 : 3 : 3 : 1"] }], structure: ["F1, F2."], model: "<p>F1: all <b>round yellow</b> (RrYy). F2: <b>9 round yellow : 3 round green : 3 wrinkled yellow : 1 wrinkled green</b>.</p>" },
        { q: "What does the appearance of round green seeds show?", m: 2, type: "Independent", c: "dihy", hint: "New combination.", points: [{ p: "New combinations not in parents", m: 1, k: ["new combination"] }, { p: "Shape and colour inherited independently", m: 1, k: ["independent"] }], structure: ["Observation, conclusion."], model: "<p>Round green is a <b>new combination</b> not present in either parent. It shows that seed shape and seed colour are <b>inherited independently</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Cuttings and seeds",
      text: "<p>A farmer grows sugarcane from stem cuttings and mustard from seeds. The sugarcane plants look almost identical; the mustard plants show many small differences.</p>",
      qs: [
        { q: "Explain the difference.", m: 2, type: "Variation", c: "var", hint: "Two parents.", points: [{ p: "Cuttings: asexual, only small copying errors → little variation", m: 1, k: ["asexual", "little"] }, { p: "Seeds: sexual, DNA from two parents → more variation", m: 1, k: ["sexual", "two parents"] }], structure: ["Asexual, sexual."], model: "<p>Cuttings are <b>asexual</b>: variation arises only from small DNA-copying errors, so plants are nearly identical. Seeds come from <b>sexual reproduction</b>, which combines DNA from <b>two parents</b>, so variation is much greater.</p>" },
        { q: "Why can variation be useful?", m: 2, type: "Use", c: "var", hint: "Survival.", points: [{ p: "Some variants suit changed conditions", m: 1, k: ["suit", "condition", "surviv"] }, { p: "Variations accumulate over generations", m: 1, k: ["accumulat", "generation"] }], structure: ["Two points."], model: "<p>Some variants may <b>survive</b> better if conditions change (heat, disease). Variations are passed on and <b>accumulate</b> over generations.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Short plants and warm eggs",
      text: "<p>In a plant lab, a short pea plant is found to make less growth hormone than a tall one. In a turtle hatchery nearby, the keepers control the sand temperature over the eggs.</p>",
      qs: [
        { q: "Explain how a gene can make a pea plant short.", m: 3, type: "Gene action", c: "trait", hint: "Enzyme, hormone.", points: [{ p: "Gene codes for a protein (enzyme)", m: 1, k: ["protein", "enzyme"] }, { p: "Enzyme helps make growth hormone", m: 1, k: ["hormone"] }, { p: "Altered gene → less efficient enzyme → less hormone → short", m: 1, k: ["less efficient", "less hormone", "short"] }], structure: ["Gene, enzyme, hormone, height."], model: "<p>A <b>gene</b> carries information for a <b>protein</b>, here an <b>enzyme</b> needed to make the plant <b>growth hormone</b>. If the gene is altered, the enzyme works <b>less efficiently</b>, <b>less hormone</b> is made and the plant stays <b>short</b>.</p>" },
        { q: "Why do the turtle keepers control the temperature?", m: 1, type: "Environment", c: "env", hint: "Sex.", points: [{ p: "Incubation temperature decides the sex of the young", m: 1, k: ["temperature", "sex"] }], structure: ["One line."], model: "<p>In some reptiles the <b>temperature</b> at which eggs are kept <b>decides the sex</b> of the hatchlings.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "mendel", q: "Mendel did his experiments on:", o: ["Garden pea", "Mustard", "Fruit fly", "Wheat"], a: 0, hint: "Pea.", why: "<b>Garden pea</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "sexd", q: "The sex chromosomes of a human male are:", o: ["XY", "XX", "YY", "XO"], a: 0, hint: "Short Y.", why: "<b>XY</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "mendel", q: "Pure tall × pure short pea plants give F1 plants that are:", o: ["All tall", "All short", "Half tall, half short", "Medium height"], a: 0, hint: "Dominant.", why: "<b>All tall</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "mendel", q: "The F2 phenotypic ratio of a monohybrid cross is:", o: ["3 : 1", "1 : 2 : 1", "9 : 3 : 3 : 1", "1 : 1"], a: 0, hint: "One trait.", why: "<b>3 : 1</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "dihy", q: "The F2 phenotypic ratio of a dihybrid cross is:", o: ["9 : 3 : 3 : 1", "3 : 1", "1 : 2 : 1", "1 : 1 : 1 : 1"], a: 0, hint: "Two traits.", why: "<b>9 : 3 : 3 : 1</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "trait", q: "Genes control traits by making:", o: ["Proteins", "Carbohydrates", "Fats", "Minerals"], a: 0, hint: "Enzymes.", why: "<b>Proteins</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "mendel", q: "A Tt plant is crossed with a tt plant. The offspring will be:", o: ["1 tall : 1 short", "All tall", "3 tall : 1 short", "All short"], a: 0, hint: "Tt and tt.", why: "Offspring are Tt and tt in equal numbers: <b>1 : 1</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "sexd", q: "The sex of a human child is decided by:", o: ["The chromosome in the father's sperm", "The chromosome in the mother's egg", "The mother's diet", "The temperature"], a: 0, hint: "X or Y.", why: "<b>Father's sperm</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "dihy", q: "In a dihybrid cross, round green seeds appear in F2.", r: "Seed shape and seed colour are inherited independently.", a: 0, hint: "New combinations.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "chrom", q: "Each germ cell carries only one set of genes.", r: "Fusion of two germ cells restores the normal number of chromosomes in the zygote.", a: 0, hint: "Halving.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "var", q: "Asexual reproduction produces more variation than sexual reproduction.", r: "Sexual reproduction combines DNA from two parents.", a: 3, hint: "Two parents.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "sexd", q: "Human females have two X chromosomes.", a: true, hint: "XX.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "env", q: "In some reptiles, the temperature at which eggs are kept decides the sex of the young.", a: true, hint: "Environment.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "mendel", q: "A recessive trait shows only when both copies of the gene are recessive.", a: true, hint: "tt.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "mendel", q: "Match the pea trait with its dominant form.", pairs: [["Plant height", "Tall"], ["Seed shape", "Round"], ["Seed colour", "Yellow"], ["Flower colour", "Violet"]], hint: "Seen in F1.", why: "Dominant forms." },
    { id: "q16", t: "match", d: "M", m: 4, c: "chrom", q: "Match the term with its meaning.", pairs: [["Gene", "DNA section for a protein"], ["Chromosome", "Thread that carries genes"], ["Zygote", "Cell formed by fused germ cells"], ["Germ cell", "Carries one set of genes"]], hint: "Terms.", why: "Standard meanings." },
    { id: "q17", t: "match", d: "M", m: 4, c: "mendel", q: "Match the genotype with the plant it gives.", pairs: [["TT", "Pure tall"], ["Tt", "Hybrid tall"], ["tt", "Short"], ["RrYy", "Round yellow seeds"]], hint: "Dominance.", why: "Dominant hides recessive." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "mendel", q: "The trait that appears in the F1 generation is called ______.", acc: ["dominant"], hint: "Wins.", why: "<b>Dominant</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "mendel", q: "In the F2 of a monohybrid cross, the ratio TT : Tt : tt is ______.", acc: ["1:2:1", "1 : 2 : 1"], hint: "Genotypes.", why: "<b>1 : 2 : 1</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "sexd", q: "The sex chromosomes of a human female are ______.", acc: ["xx"], hint: "Pair.", why: "<b>XX</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "trait", q: "Plant height depends on the amount of a plant growth ______ made with the help of an enzyme.", acc: ["hormone"], hint: "Chemical.", why: "<b>Hormone</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "mendel", q: "Who is called the father of genetics?", acc: ["mendel", "gregor mendel", "gregor johann mendel"], hint: "Monk.", why: "<b>Gregor Mendel</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "var", q: "Which type of reproduction creates more variation?", acc: ["sexual", "sexual reproduction"], hint: "Two parents.", why: "<b>Sexual</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "mendel", q: "Describe a monohybrid cross between pure tall and pure short pea plants up to F2.", hint: "TT × tt.", why: "", points: [{ p: "TT × tt → F1 all tall Tt", m: 1, k: ["tt", "all tall"] }, { p: "F1 selfed → F2 3 tall : 1 short", m: 1, k: ["3 : 1", "3:1"] }, { p: "Genotypes 1 TT : 2 Tt : 1 tt; tall dominant", m: 1, k: ["1 : 2 : 1", "1:2:1", "dominant"] }], model: "<p>Parents: pure tall <b>TT</b> × pure short <b>tt</b>. Gametes T and t give F1 all <b>Tt</b>, which are <b>tall</b>, so tall is dominant.</p><p>F1 self-pollinated (Tt × Tt) gives TT, Tt, Tt, tt: <b>3 tall : 1 short</b> in appearance and <b>1 TT : 2 Tt : 1 tt</b> in genotype.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "trait", q: "How do genes control the characteristics of an organism? Explain with the example of plant height.", hint: "Gene → enzyme → hormone.", why: "", points: [{ p: "Gene is DNA section coding for a protein", m: 1, k: ["protein"] }, { p: "Protein is often an enzyme that controls a process", m: 1, k: ["enzyme"] }, { p: "Efficient enzyme → more growth hormone → tall; less efficient → short", m: 1, k: ["hormone", "tall", "short"] }], model: "<p>A <b>gene</b> is a section of DNA carrying the information to make a <b>protein</b>. Many proteins are <b>enzymes</b> that run body processes.</p><p>Plant height depends on a <b>growth hormone</b> made with an enzyme. An efficient enzyme makes more hormone and the plant is <b>tall</b>; if the gene is altered and the enzyme is less efficient, less hormone forms and the plant is <b>short</b>.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "sexd", q: "Explain how the sex of a child is determined in humans. Why is it wrong to blame the mother?", hint: "XX, XY.", why: "", points: [{ p: "22 pairs plus one pair of sex chromosomes", m: 1, k: ["22", "sex chromosome"] }, { p: "Women XX, men XY", m: 1, k: ["xx", "xy"] }, { p: "Egg always X; sperm X or Y → girl or boy", m: 1, k: ["always x", "x or y"] }, { p: "Father's sperm decides, so the mother is not responsible", m: 1, k: ["father", "not"] }], model: "<p>Humans have <b>22 pairs</b> of chromosomes with maternal and paternal copies, plus one pair of <b>sex chromosomes</b>. Women have <b>XX</b>; men have <b>XY</b>.</p><p>Every egg carries an <b>X</b>. Half the sperm carry X and half carry Y. X sperm + egg → <b>XX girl</b>; Y sperm + egg → <b>XY boy</b>. Since the sperm decides, the <b>mother is not responsible</b> for the child's sex.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "dihy", q: "Describe Mendel's dihybrid cross using seed shape and seed colour, and state what it shows.", hint: "RRYY × rryy.", why: "", points: [{ p: "RRYY × rryy → F1 all round yellow RrYy", m: 1, k: ["round yellow", "rryy"] }, { p: "F2 9 round yellow : 3 round green", m: 1, k: ["9", "round green"] }, { p: "3 wrinkled yellow : 1 wrinkled green", m: 1, k: ["wrinkled yellow", "wrinkled green"] }, { p: "New combinations → independent inheritance", m: 1, k: ["independent"] }], model: "<p>Round yellow (<b>RRYY</b>) × wrinkled green (<b>rryy</b>) gives F1 all <b>round yellow</b> (RrYy): round and yellow are dominant.</p><p>F1 self-pollinated gives F2: <b>9 round yellow : 3 round green : 3 wrinkled yellow : 1 wrinkled green</b>. Round green and wrinkled yellow are <b>new combinations</b>, showing that shape and colour are <b>inherited independently</b>.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "mendel", q: "(a) Why was the garden pea a good choice for Mendel? (b) Explain dominant and recessive traits with a cross. (c) A violet-flowered pea plant may be VV or Vv. How can a cross with a white-flowered plant (vv) tell which it is?", hint: "Test it.", why: "", points: [{ p: "(a) Clear contrasting traits", m: 1, k: ["contrasting"] }, { p: "(a) Easy to grow and pollinate; many offspring", m: 1, k: ["easy", "many", "self"] }, { p: "(b) Dominant shows in F1; recessive hidden", m: 1, k: ["dominant", "recessive"] }, { p: "(b) Recessive reappears in F2 (3 : 1)", m: 1, k: ["f2", "3 : 1", "3:1"] }, { p: "(c) VV × vv → all violet", m: 1, k: ["all violet"] }, { p: "(c) Vv × vv → 1 violet : 1 white", m: 1, k: ["1 : 1", "1:1", "white"] }], model: "<p>(a) Garden pea has many <b>clear contrasting traits</b> (tall/short, round/wrinkled), is easy to grow, can be <b>self- or cross-pollinated</b> by hand and gives many seeds.</p><p>(b) In TT × tt, F1 plants are all tall: the trait that shows is <b>dominant</b> (tall), the hidden one <b>recessive</b> (short). The recessive trait <b>reappears in F2</b> in a 3 : 1 ratio, showing it was carried but hidden.</p><p>(c) Cross the violet plant with <b>vv</b>. If it is <b>VV</b>, all offspring are Vv and <b>all violet</b>. If it is <b>Vv</b>, offspring are Vv and vv in a <b>1 violet : 1 white</b> ratio.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "chrom", q: "A Tt pea plant is crossed with a TT plant. The offspring will be:", o: ["All tall", "3 tall : 1 short", "1 tall : 1 short", "All short"], a: 0, hint: "At least one T.", why: "TT and Tt only: <b>all tall</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "sexd", q: "A couple already has three daughters. The chance that their fourth child is a son is:", o: ["50%", "25%", "75%", "100%"], a: 0, hint: "Each child is separate.", why: "<b>50%</b> each time." },
    { id: "q31", t: "case", d: "E", m: 1, c: "mendel", passage: "A gardener crosses a pure violet-flowered pea plant with a pure white-flowered one.", q: "The F1 plants will have:", o: ["All violet flowers", "All white flowers", "Pink flowers", "Half violet, half white"], a: 0, hint: "Violet dominant.", why: "<b>All violet</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "mendel", passage: "The F1 plants are self-pollinated and give 400 F2 plants.", q: "About how many F2 plants will have white flowers?", o: ["100", "200", "300", "0"], a: 0, hint: "One in four.", why: "1/4 × 400 = <b>100</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "mendel", passage: "Same F2 plants.", q: "What fraction of the violet-flowered F2 plants are pure-breeding (VV)?", o: ["1/3", "1/4", "1/2", "2/3"], a: 0, hint: "1 VV : 2 Vv.", why: "Violet = VV + Vv in 1 : 2, so <b>1/3</b>." }
  ],
  find: {
    mcq: [
      { s: "Two parents mix their DNA.", o: ["More variation (sexual)", "Monohybrid ratio", "Sex chromosomes", "Growth hormone"], a: 0, c: "var", d: "E", why: "<b>Variation</b>." },
      { s: "Small differences pile up generation after generation.", o: ["Accumulation of variation", "Dominance", "Independent inheritance", "Sex change"], a: 0, c: "var", d: "M", why: "<b>Accumulation</b>." },
      { s: "Tall × short gives all tall.", o: ["Dominance in a monohybrid cross", "Dihybrid ratio", "Sex determination", "Temperature effect"], a: 0, c: "mendel", d: "E", why: "<b>Dominance</b>." },
      { s: "3 tall : 1 short in the second generation.", o: ["Monohybrid F2 ratio", "Dihybrid F2 ratio", "XY ratio", "Test cross"], a: 0, c: "mendel", d: "M", why: "<b>3 : 1</b>." },
      { s: "Short plants reappear after hiding in F1.", o: ["Recessive trait", "Dominant trait", "New gene", "Sex chromosome"], a: 0, c: "mendel", d: "C", why: "<b>Recessive</b>." },
      { s: "9 : 3 : 3 : 1 in F2.", o: ["Dihybrid cross", "Monohybrid cross", "Sex ratio", "Gene pair"], a: 0, c: "dihy", d: "C", why: "<b>Dihybrid</b>." },
      { s: "Round green seeds though no parent had them.", o: ["Independent inheritance", "Dominance", "Asexual reproduction", "Sex change"], a: 0, c: "dihy", d: "M", why: "<b>Independent</b>." },
      { s: "DNA section that codes for a protein.", o: ["Gene", "Zygote", "Hormone", "Chromosome pair"], a: 0, c: "trait", d: "E", why: "<b>Gene</b>." },
      { s: "Less efficient enzyme, less hormone, short plant.", o: ["Gene controlling a trait", "Sex determination", "Variation only", "Independent inheritance"], a: 0, c: "trait", d: "M", why: "<b>Gene action</b>." },
      { s: "One copy from mother, one from father.", o: ["Chromosome pairs", "Dominance", "Temperature", "Sex change"], a: 0, c: "chrom", d: "E", why: "<b>Pairs</b>." },
      { s: "Sperm and egg each carry one set.", o: ["Germ cells with single gene set", "Body cells", "Zygote with one set", "Hormones"], a: 0, c: "chrom", d: "M", why: "<b>Germ cells</b>." },
      { s: "XX in women, XY in men.", o: ["Sex chromosomes", "Monohybrid ratio", "Enzymes", "Pea traits"], a: 0, c: "sexd", d: "E", why: "<b>Sex chromosomes</b>." },
      { s: "Y-carrying sperm fertilises the egg.", o: ["A boy is born", "A girl is born", "Twins", "Sex changes later"], a: 0, c: "sexd", d: "M", why: "<b>Boy</b>." },
      { s: "The mother cannot decide the baby's sex.", o: ["Egg always carries X", "Egg carries Y", "Mother has XY", "Sperm has no sex chromosome"], a: 0, c: "sexd", d: "C", why: "<b>Egg = X</b>." },
      { s: "Warmer sand, different sex of hatchlings.", o: ["Environmental sex determination", "Dominance", "Dihybrid cross", "Gene pair"], a: 0, c: "env", d: "M", why: "<b>Temperature</b>." },
      { s: "A snail changes from male to female.", o: ["Sex not fixed genetically", "XY system", "Recessive trait", "Monohybrid cross"], a: 0, c: "env", d: "E", why: "<b>Sex change</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Two parents, more mix.", "Accumulation of variation", "var"], ["3 : 1.", "Mendel and the monohybrid cross", "mendel"], ["9 : 3 : 3 : 1.", "Dihybrid cross and independent inheritance", "dihy"], ["Gene → enzyme → hormone.", "How genes control traits", "trait"], ["XX and XY.", "Sex determination in humans", "sexd"], ["Egg temperature.", "Environmental sex determination", "env"]] }
    ],
    wrong: [
      { stmts: ["Tall is dominant over short.", "F1 of TT × tt is all tall.", "F2 ratio of a monohybrid cross is 9 : 3 : 3 : 1.", "tt plants are short."], a: 2, c: "mendel", why: "Monohybrid F2 is <b>3 : 1</b>." },
      { stmts: ["Women have XX.", "Men have XY.", "The egg decides the child's sex.", "Chance of a boy is 50%."], a: 2, c: "sexd", why: "The <b>sperm</b> decides." },
      { stmts: ["A gene codes for a protein.", "Germ cells carry one set of genes.", "Body cells carry chromosomes in pairs.", "The zygote has half the normal chromosomes."], a: 3, c: "chrom", why: "The zygote gets the <b>full</b> number back." }
    ],
    para: [
      { target: "Dihybrid cross and independent inheritance", c: "dihy", sents: ["A student planted F2 seeds from her pea experiment.", "Some plants had round green seeds and some wrinkled yellow ones, unlike either parent.", "The pots were blue.", "She watered them daily."], a: 1, why: "<b>New combinations</b>." },
      { target: "Sex determination in humans", c: "sexd", sents: ["A doctor explained a family's worry.", "She said the father's sperm, carrying X or Y, decides whether the baby is a girl or a boy.", "The clinic was busy.", "It was Monday."], a: 1, why: "<b>X or Y sperm</b>." },
      { target: "Accumulation of variation", c: "var", sents: ["A breeder grew wheat from seed for many years.", "Each generation showed small new differences added to old ones.", "The barn was old.", "Crows sat on the fence."], a: 1, why: "<b>Accumulation</b>." }
    ],
    explain: [
      { s: "F1 plants of tall × short are all tall.", o: ["Tall is dominant and hides short", "Short genes are lost", "Plants grow in sun", "Only mother's genes act"], a: 0, c: "mendel", why: "<b>Dominance</b>." },
      { s: "New seed combinations appear in F2.", o: ["Traits are inherited independently", "Genes mutate every time", "Parents had them hidden as one gene", "Environment changes seeds"], a: 0, c: "dihy", why: "<b>Independent</b>." },
      { s: "The amount of DNA stays the same each generation.", o: ["Germ cells carry one set and fuse", "DNA is destroyed", "Only one parent gives DNA", "Cells never divide"], a: 0, c: "chrom", why: "<b>Halving and fusion</b>." },
      { s: "A boy or girl is equally likely.", o: ["Half the sperm carry X and half Y", "Eggs carry X or Y", "Mothers decide", "Temperature decides in humans"], a: 0, c: "sexd", why: "<b>50 : 50 sperm</b>." }
    ]
  }
});
