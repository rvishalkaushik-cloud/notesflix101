/* Revision Arena · Class XII Biology · Chapter 4 · Principles of Inheritance and Variation (rationalised syllabus). Original crosses; every ratio recomputed. */
NFArena.register({
  id: "b12-ch4", cls: "XII", subject: "Biology", unit: "Chapter", num: "4",
  title: "Principles of Inheritance and Variation",
  tagline: "Mendel's laws, monohybrid and dihybrid crosses, incomplete dominance, codominance and multiple alleles, chromosomal theory and linkage, sex determination, mutation, pedigree analysis and genetic disorders.",
  notesLink: "../#b12-ch4",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Biology hard: about 4 pages. Mendel's ratios, dominance types, sex determination and disorders as tables, solved crosses (incl. a 5-mark dihybrid), MCQs and practice. Free to view, print and download as PDF.", url:"print/b12-ch4-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: Punnett squares, X-linked crosses, pedigrees, linkage, disorders, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/b12-ch4-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    mono: { n: "Monohybrid cross and Mendel's first two laws", s: "mendel" },
    di: { n: "Dihybrid cross and independent assortment", s: "mendel" },
    dom: { n: "Incomplete dominance, codominance, multiple alleles", s: "beyond" },
    poly: { n: "Pleiotropy and polygenic inheritance", s: "beyond" },
    chrom: { n: "Chromosomal theory and linkage", s: "chrom" },
    sex: { n: "Sex determination", s: "chrom" },
    pedigree: { n: "Mutation and pedigree analysis", s: "disorders" },
    mendis: { n: "Mendelian disorders", s: "disorders" },
    chrdis: { n: "Chromosomal disorders", s: "disorders" }
  },
  overview: {
    text: "Mendel's pea crosses showed that traits are carried by paired <b>factors (genes)</b>. In a <b>monohybrid</b> cross the F₂ shows a <b>3 : 1</b> phenotype and <b>1 : 2 : 1</b> genotype ratio (law of dominance, law of segregation). A <b>dihybrid</b> cross gives <b>9 : 3 : 3 : 1</b> (law of independent assortment). Many traits show <b>incomplete dominance</b>, <b>codominance</b> or <b>multiple alleles</b> (ABO blood groups). Genes sit on chromosomes; genes close together are <b>linked</b>. Sex is decided by sex chromosomes. Changes in genes or chromosome number cause <b>Mendelian</b> or <b>chromosomal disorders</b>, traced with <b>pedigrees</b>.",
    points: [
      "Test cross (with the recessive parent) reveals the genotype: 1 : 1 if heterozygous.",
      "Incomplete dominance: F₂ phenotype = genotype = 1 : 2 : 1.",
      "ABO: Iᴬ, Iᴮ codominant, both dominant over i: 6 genotypes, 4 phenotypes.",
      "Down's: trisomy 21; Klinefelter's: XXY; Turner's: XO (45)."
    ],
    map: {
      center: "Inheritance",
      branches: [
        { t: "Mendel", c: ["3 : 1", "1 : 2 : 1", "9 : 3 : 3 : 1", "Test cross"] },
        { t: "Beyond Mendel", c: ["Incomplete dominance", "Codominance", "Multiple alleles", "Polygenic"] },
        { t: "Chromosomes", c: ["Sutton–Boveri", "Linkage", "XY, XO, ZW, haplodiploid"] },
        { t: "Disorders", c: ["Pedigree", "Haemophilia, sickle-cell", "Down's, Turner's, Klinefelter's"] }
      ]
    }
  },
  sections: [
    {
      id: "mendel", title: "Mendel's laws", sub: "Monohybrid and dihybrid crosses", icon: "🟢", color: "#2F6BFF",
      quick: [
        "Mendel chose <b>pea</b> plants: many contrasting traits, short life cycle, easy self- and cross-pollination. He studied 7 pairs of traits.",
        "Monohybrid: TT (tall) × tt (dwarf) → F₁ all Tt (tall). F₁ selfed → F₂ <b>3 tall : 1 dwarf</b>; genotypes <b>1 TT : 2 Tt : 1 tt</b>.",
        "<b>Law of dominance</b>: in a heterozygote one allele (dominant) expresses itself. <b>Law of segregation</b>: alleles separate at gamete formation; each gamete gets one.",
        "<b>Test cross</b>: cross with the homozygous recessive. Tt × tt → 1 tall : 1 dwarf; TT × tt → all tall.",
        "Dihybrid: RRYY (round yellow) × rryy (wrinkled green) → F₁ RrYy. F₂ = <b>9 round yellow : 3 round green : 3 wrinkled yellow : 1 wrinkled green</b>.",
        "<b>Law of independent assortment</b>: alleles of different genes go into gametes independently. F₂ has 16 combinations, 9 genotypes; P(rryy) = 1/16, P(RrYy) = 4/16."
      ],
      cards: [
        { t: "Worked: back cross", tag: "numerical", b: "<p>RrYy × rryy (dihybrid test cross) → <b>1 : 1 : 1 : 1</b> (RrYy, Rryy, rrYy, rryy).</p>" },
        { t: "Ratio hook", tag: "hook", b: "<p><b>“3 : 1 for one gene, 9 : 3 : 3 : 1 for two.”</b> (3 : 1)² = 9 : 3 : 3 : 1.</p>" }
      ],
      exam: ["Draw a Punnett square with gametes labelled.", "State each law with the cross that shows it."]
    },
    {
      id: "beyond", title: "Beyond simple dominance", sub: "Other patterns", icon: "🌺", color: "#12B5A6",
      quick: [
        "<b>Incomplete dominance</b>: the heterozygote is intermediate. Snapdragon: RR (red) × rr (white) → Rr (pink). F₂: <b>1 red : 2 pink : 1 white</b> (phenotype = genotype).",
        "<b>Codominance</b>: both alleles show fully in the heterozygote. ABO blood group: Iᴬ and Iᴮ together give group <b>AB</b>.",
        "<b>Multiple alleles</b>: more than two alleles of a gene in a population (Iᴬ, Iᴮ, i). Genotypes: IᴬIᴬ, Iᴬi (A); IᴮIᴮ, Iᴮi (B); IᴬIᴮ (AB); ii (O): <b>6 genotypes, 4 phenotypes</b>.",
        "Iᴬi × Iᴮi → AB, A, B, O in <b>1 : 1 : 1 : 1</b>. So group A and group B parents can have a group O child.",
        "<b>Pleiotropy</b>: one gene affects many traits (e.g. phenylketonuria: mental disability, light hair and skin).",
        "<b>Polygenic inheritance</b>: one trait controlled by several genes with additive effect (human skin colour, height): gives a continuous range."
      ],
      cards: [
        { t: "Dominance hook", tag: "hook", b: "<p><b>“Incomplete blends, codominant shows both.”</b> Pink snapdragon vs AB blood.</p>" }
      ],
      exam: ["Show the 1 : 2 : 1 F₂ for snapdragon.", "List all six ABO genotypes."]
    },
    {
      id: "chrom", title: "Chromosomes, linkage and sex", sub: "Genes on chromosomes", icon: "🧬", color: "#FF8A1F",
      quick: [
        "<b>Chromosomal theory</b> (Sutton and Boveri): genes lie on chromosomes; chromosome pairs segregate and assort in meiosis just like Mendel's factors.",
        "<b>Morgan</b> used <i>Drosophila</i> (fruit fly): short life cycle, many offspring, visible traits, easy to breed.",
        "<b>Linkage</b>: genes close together on a chromosome tend to be inherited together. <b>Recombination</b> (crossing over) makes new combinations.",
        "Recombination frequency rises with distance between genes: tightly linked genes show low recombination (about 1%), distant genes high (over 30%). This is used to map genes.",
        "Sex determination: <b>XX–XY</b> in humans and <i>Drosophila</i> (male heterogametic); <b>XX–XO</b> in grasshoppers; <b>ZW–ZZ</b> in birds (female heterogametic).",
        "<b>Haplodiploidy</b> in honey bees: fertilised eggs (2n = 32) become females; unfertilised eggs (n = 16) become males by parthenogenesis."
      ],
      cards: [
        { t: "Worked: human sex ratio", tag: "numerical", b: "<p>Mother XX gives only X eggs; father XY gives X or Y sperm equally ⇒ <b>50% chance</b> of a son or daughter at each birth.</p>" }
      ],
      exam: ["Explain why the father determines a child's sex.", "Compare linked and unlinked genes."]
    },
    {
      id: "disorders", title: "Mutation, pedigree and disorders", sub: "When inheritance goes wrong", icon: "🩺", color: "#7B4DFF",
      quick: [
        "<b>Mutation</b>: sudden change in DNA. A <b>point mutation</b> changes one base (sickle-cell); frameshift mutations add or delete bases. Mutagens include UV rays and some chemicals.",
        "<b>Pedigree analysis</b>: family charts (squares = males, circles = females, shaded = affected) trace how a trait is inherited.",
        "<b>Haemophilia</b>: <b>X-linked recessive</b>; blood does not clot properly. Carrier mother × normal father → 50% of sons affected, 50% of daughters carriers. <b>Colour blindness</b> is also X-linked recessive.",
        "<b>Sickle-cell anaemia</b>: autosomal recessive; Glu → Val at the 6th position of β-globin (GAG → GUG); red cells become sickle-shaped under low oxygen.",
        "<b>Phenylketonuria</b>: autosomal recessive; phenylalanine cannot be converted to tyrosine. <b>Thalassaemia</b>: autosomal recessive; reduced globin chain synthesis.",
        "<b>Chromosomal disorders</b> (errors in number): <b>Down's syndrome</b> (trisomy 21), <b>Klinefelter's</b> (47, XXY; male, often tall, sterile), <b>Turner's</b> (45, XO; female, sterile)."
      ],
      cards: [
        { t: "Worked: carrier mother", tag: "numerical", b: "<p>XᴴXʰ × XᴴY → daughters XᴴXᴴ, XᴴXʰ (none affected, half carriers); sons XᴴY, XʰY (<b>half affected</b>).</p>" },
        { t: "Disorder hook", tag: "hook", b: "<p><b>“21 for Down's, XXY for Klinefelter's, X alone for Turner's.”</b></p>" }
      ],
      exam: ["Read a pedigree: decide dominant/recessive and autosomal/X-linked.", "Write the karyotype of each chromosomal disorder."]
    }
  ],
  flashcards: [
    { k: "Ratio", c: "mono", q: "F₂ phenotypic ratio of a monohybrid cross?", a: "3 : 1." },
    { k: "Ratio", c: "mono", q: "F₂ genotypic ratio of a monohybrid cross?", a: "1 : 2 : 1." },
    { k: "Law", c: "mono", q: "Law of segregation?", a: "Alleles separate during gamete formation; each gamete gets one." },
    { k: "Cross", c: "mono", q: "Test cross?", a: "Crossing with the homozygous recessive to find the genotype." },
    { k: "Ratio", c: "di", q: "F₂ phenotypic ratio of a dihybrid cross?", a: "9 : 3 : 3 : 1." },
    { k: "Law", c: "di", q: "Law of independent assortment?", a: "Alleles of different genes are inherited independently." },
    { k: "Ratio", c: "dom", q: "F₂ ratio with incomplete dominance?", a: "1 : 2 : 1 (phenotype = genotype)." },
    { k: "Example", c: "dom", q: "Example of codominance?", a: "AB blood group (Iᴬ Iᴮ)." },
    { k: "Count", c: "dom", q: "ABO genotypes and phenotypes?", a: "6 genotypes, 4 phenotypes." },
    { k: "Definition", c: "poly", q: "Pleiotropy?", a: "One gene affecting several traits." },
    { k: "Example", c: "poly", q: "Polygenic trait in humans?", a: "Skin colour (or height)." },
    { k: "Scientist", c: "chrom", q: "Who proposed the chromosomal theory?", a: "Sutton and Boveri." },
    { k: "Definition", c: "chrom", q: "Linkage?", a: "Genes close together on a chromosome inherited together." },
    { k: "System", c: "sex", q: "Sex determination in birds?", a: "ZW (female) – ZZ (male)." },
    { k: "System", c: "sex", q: "Sex determination in honey bees?", a: "Haplodiploid: males from unfertilised eggs." },
    { k: "Disorder", c: "mendis", q: "Mode of inheritance of haemophilia?", a: "X-linked recessive." },
    { k: "Disorder", c: "mendis", q: "Cause of sickle-cell anaemia?", a: "Glu → Val at 6th position of β-globin." },
    { k: "Disorder", c: "chrdis", q: "Karyotype of Klinefelter's syndrome?", a: "47, XXY." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Tall and dwarf peas",
      text: "<p>A student crosses a pure tall pea (TT) with a dwarf pea (tt) and selfs the F₁.</p>",
      qs: [
        { q: "Give the F₁ and F₂ results with ratios.", m: 3, type: "Monohybrid", c: "mono", hint: "Punnett.", points: [{ p: "F₁: all Tt, tall", m: 1, k: ["all tall", "tt"] }, { p: "F₂ phenotype 3 tall : 1 dwarf", m: 1, k: ["3 : 1", "3:1"] }, { p: "F₂ genotype 1 TT : 2 Tt : 1 tt", m: 1, k: ["1 : 2 : 1", "1:2:1"] }], structure: ["F₁, F₂."], model: "<p>F₁: all <b>Tt, tall</b>. F₂ (Tt × Tt): <b>3 tall : 1 dwarf</b>; genotypes <b>1 TT : 2 Tt : 1 tt</b>.</p>" },
        { q: "How can she find whether an F₂ tall plant is TT or Tt?", m: 1, type: "Test cross", c: "mono", hint: "Cross with tt.", points: [{ p: "Test cross with tt: all tall ⇒ TT; 1 : 1 ⇒ Tt", m: 1, k: ["test cross", "1 : 1"] }], structure: ["One line."], model: "<p>Do a <b>test cross</b> with tt: all tall offspring ⇒ TT; <b>1 tall : 1 dwarf</b> ⇒ Tt.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Pink flowers",
      text: "<p>A gardener crosses red (RR) and white (rr) snapdragons and gets only pink flowers.</p>",
      qs: [
        { q: "Name the pattern and predict the F₂ ratio.", m: 2, type: "Incomplete dominance", c: "dom", hint: "Intermediate.", points: [{ p: "Incomplete dominance", m: 1, k: ["incomplete"] }, { p: "F₂: 1 red : 2 pink : 1 white", m: 1, k: ["1 : 2 : 1", "1:2:1"] }], structure: ["Pattern, ratio."], model: "<p><b>Incomplete dominance</b>. F₂: <b>1 red (RR) : 2 pink (Rr) : 1 white (rr)</b>; phenotype and genotype ratios are the same.</p>" },
        { q: "How does this differ from codominance?", m: 1, type: "Comparison", c: "dom", hint: "AB blood.", points: [{ p: "In codominance both alleles show fully (AB), not a blend", m: 1, k: ["both", "fully", "ab"] }], structure: ["One line."], model: "<p>In <b>codominance</b> both alleles show <b>fully</b> side by side (as in AB blood group), instead of producing an intermediate blend.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "A blood-group puzzle",
      text: "<p>A father has blood group A and a mother has blood group B. Their first child has group O.</p>",
      qs: [
        { q: "Work out the parents' genotypes.", m: 2, type: "Multiple alleles", c: "dom", hint: "O = ii.", points: [{ p: "Child ii ⇒ each parent carries i", m: 1, k: ["ii"] }, { p: "Father Iᴬi, mother Iᴮi", m: 1, k: ["iᴬi", "iᴮi", "ia i", "ib i"] }], structure: ["Reason, genotypes."], model: "<p>Group O is <b>ii</b>, so each parent must carry i. Father: <b>Iᴬi</b>; mother: <b>Iᴮi</b>.</p>" },
        { q: "What blood groups can their future children have, and in what ratio?", m: 2, type: "Prediction", c: "dom", hint: "Four outcomes.", points: [{ p: "AB, A, B, O", m: 1, k: ["ab", "a", "b", "o"] }, { p: "1 : 1 : 1 : 1 (each 1/4)", m: 1, k: ["1 : 1 : 1 : 1", "1/4", "25%"] }], structure: ["Groups, ratio."], model: "<p>Iᴬi × Iᴮi → IᴬIᴮ (AB), Iᴬi (A), Iᴮi (B), ii (O): <b>1 : 1 : 1 : 1</b>, each 1/4.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Two traits together",
      text: "<p>A breeder crosses a pea with round yellow seeds (RRYY) with one with wrinkled green seeds (rryy), then selfs the F₁.</p>",
      qs: [
        { q: "Give the F₂ phenotypes and ratio.", m: 2, type: "Dihybrid", c: "di", hint: "9 : 3 : 3 : 1.", points: [{ p: "Round yellow, round green, wrinkled yellow, wrinkled green", m: 1, k: ["round yellow", "wrinkled green"] }, { p: "9 : 3 : 3 : 1", m: 1, k: ["9 : 3 : 3 : 1", "9:3:3:1"] }], structure: ["Types, ratio."], model: "<p>F₂: <b>9 round yellow : 3 round green : 3 wrinkled yellow : 1 wrinkled green</b>.</p>" },
        { q: "Out of 1600 F₂ seeds, how many are expected to be wrinkled green, and what does the 9 : 3 : 3 : 1 ratio prove?", m: 2, type: "Prediction", c: "di", hint: "1/16.", points: [{ p: "1600/16 = 100", m: 1, k: ["100"] }, { p: "Law of independent assortment", m: 1, k: ["independent assortment"] }], structure: ["Count, law."], model: "<p>1600 × 1/16 = <b>100 wrinkled green</b>. The ratio shows the <b>law of independent assortment</b>: the two genes are inherited independently.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "A family with haemophilia",
      text: "<p>A woman with normal clotting, whose father had haemophilia, marries a man with normal clotting.</p>",
      qs: [
        { q: "Give the woman's genotype and the expected outcomes for sons and daughters.", m: 3, type: "X-linked", c: "mendis", hint: "She is a carrier.", points: [{ p: "Woman is a carrier: XᴴXʰ", m: 1, k: ["carrier", "xᴴxʰ", "xhxh"] }, { p: "Sons: 50% normal, 50% haemophilic", m: 1, k: ["50%", "half", "sons"] }, { p: "Daughters: none affected; 50% carriers", m: 1, k: ["carrier", "daughters"] }], structure: ["Genotype, sons, daughters."], model: "<p>Her father gave her his only X, carrying h, so she is a <b>carrier, XᴴXʰ</b>. With a normal man (XᴴY): <b>sons</b> are XᴴY or XʰY, so <b>50% haemophilic</b>; <b>daughters</b> are XᴴXᴴ or XᴴXʰ, so <b>none affected, 50% carriers</b>.</p>" },
        { q: "Why is haemophilia far more common in males?", m: 1, type: "Reason", c: "mendis", hint: "One X.", points: [{ p: "Males have one X; one recessive allele is enough. Females need two", m: 1, k: ["one x", "two copies"] }], structure: ["One line."], model: "<p>Males have only <b>one X chromosome</b>, so a single recessive allele causes the disease; females need it on <b>both</b> X chromosomes.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "mono", q: "The F₂ phenotypic ratio of a monohybrid cross with complete dominance is:", o: ["3 : 1", "1 : 2 : 1", "9 : 3 : 3 : 1", "1 : 1"], a: 0, hint: "Mendel.", why: "<b>3 : 1</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "chrdis", q: "Down's syndrome is caused by:", o: ["Trisomy of chromosome 21", "Loss of an X chromosome", "An extra X in males", "A point mutation"], a: 0, hint: "Trisomy.", why: "<b>Trisomy 21</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "sex", q: "In birds, the female is:", o: ["ZW", "ZZ", "XX", "XO"], a: 0, hint: "Female heterogametic.", why: "<b>ZW</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "dom", q: "The number of possible ABO genotypes is:", o: ["6", "4", "3", "9"], a: 0, hint: "Three alleles.", why: "<b>6</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "mono", q: "A test cross of a tall plant gives 50% tall and 50% dwarf. The tall plant was:", o: ["Tt", "TT", "tt", "Cannot say"], a: 0, hint: "1 : 1.", why: "<b>Tt</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "mendis", q: "Sickle-cell anaemia results from substitution of:", o: ["Glutamic acid by valine", "Valine by glutamic acid", "Glycine by alanine", "Lysine by valine"], a: 0, hint: "6th position.", why: "<b>Glu → Val</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "di", q: "In a dihybrid F₂ (AaBb × AaBb), the fraction that is AaBb is:", o: ["1/4", "1/16", "9/16", "1/2"], a: 0, hint: "4/16.", why: "<b>1/4</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "chrdis", q: "A person with karyotype 45, XO has:", o: ["Turner's syndrome", "Klinefelter's syndrome", "Down's syndrome", "Haemophilia"], a: 0, hint: "Missing X.", why: "<b>Turner's</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "dom", q: "Parents with groups A and B can have a child with group O.", r: "Both parents may be heterozygous, carrying allele i.", a: 0, hint: "Iᴬi × Iᴮi.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "mendis", q: "Haemophilia is more common in males than in females.", r: "Haemophilia is caused by an X-linked recessive gene.", a: 0, hint: "One X.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "chrom", q: "Linked genes always assort independently.", r: "Linked genes lie close together on the same chromosome.", a: 3, hint: "Inherited together.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "dom", q: "In incomplete dominance, F₂ phenotypic and genotypic ratios are the same.", a: true, hint: "1 : 2 : 1.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "sex", q: "In humans, the mother determines the sex of the child.", a: false, hint: "X or Y sperm.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "poly", q: "Human skin colour is an example of polygenic inheritance.", a: true, hint: "Many genes.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "mono", q: "Match the cross with its ratio.", pairs: [["Monohybrid F₂ phenotype", "3 : 1"], ["Monohybrid F₂ genotype", "1 : 2 : 1"], ["Dihybrid F₂ phenotype", "9 : 3 : 3 : 1"], ["Dihybrid test cross", "1 : 1 : 1 : 1"]], hint: "Mendel.", why: "Standard ratios." },
    { id: "q16", t: "match", d: "M", m: 4, c: "chrdis", q: "Match the disorder with its cause.", pairs: [["Down's syndrome", "Trisomy 21"], ["Klinefelter's syndrome", "47, XXY"], ["Turner's syndrome", "45, XO"], ["Sickle-cell anaemia", "Point mutation in β-globin"]], hint: "Causes.", why: "Standard causes." },
    { id: "q17", t: "match", d: "M", m: 4, c: "sex", q: "Match the organism with its sex-determination system.", pairs: [["Human", "XX–XY"], ["Grasshopper", "XX–XO"], ["Bird", "ZW–ZZ"], ["Honey bee", "Haplodiploid"]], hint: "Systems.", why: "Standard systems." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "chrom", q: "Morgan worked with the fruit fly ______.", acc: ["drosophila"], hint: "Genus.", why: "<b>Drosophila</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "di", q: "In a dihybrid F₂, the number of different genotypes is ______.", acc: ["9", "nine"], hint: "3 × 3.", why: "<b>9</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "dom", q: "The number of ABO phenotypes is ______.", acc: ["4", "four"], hint: "A, B, AB, O.", why: "<b>4</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "di", q: "Out of 1600 dihybrid F₂ seeds, about ______ are recessive for both traits.", acc: ["100"], hint: "1/16.", why: "<b>100</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "poly", q: "What is the effect of one gene on several traits called?", acc: ["pleiotropy"], hint: "PKU.", why: "<b>Pleiotropy</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "chrom", q: "Who proposed the chromosomal theory of inheritance?", acc: ["sutton and boveri", "sutton boveri", "boveri and sutton"], hint: "Two scientists.", why: "<b>Sutton and Boveri</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "dom", q: "Explain multiple alleles and codominance using the ABO blood groups.", hint: "Iᴬ, Iᴮ, i.", why: "", points: [{ p: "Gene I has three alleles: Iᴬ, Iᴮ, i (multiple alleles)", m: 1, k: ["three alleles", "multiple"] }, { p: "Iᴬ and Iᴮ codominant: IᴬIᴮ shows both (AB)", m: 1, k: ["codominant", "ab"] }, { p: "Both dominant over i; 6 genotypes, 4 phenotypes", m: 1, k: ["6", "4"] }], model: "<p>The ABO gene <b>I</b> has <b>three alleles</b> in the population (Iᴬ, Iᴮ, i): <b>multiple alleles</b>, though each person carries only two.</p><p>Iᴬ and Iᴮ are <b>codominant</b>: IᴬIᴮ makes both A and B sugars, giving group <b>AB</b>. Both are dominant over i. So there are <b>6 genotypes</b> and <b>4 phenotypes</b> (A, B, AB, O).</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "sex", q: "Explain sex determination in humans and in honey bees.", hint: "XY; haplodiploid.", why: "", points: [{ p: "Humans: XX female, XY male; father's sperm X or Y decides", m: 1, k: ["xy", "sperm"] }, { p: "Honey bee: fertilised eggs (2n) → females", m: 1, k: ["fertilised", "female"] }, { p: "Unfertilised eggs (n) → males (parthenogenesis)", m: 1, k: ["unfertilised", "male", "parthenogenesis"] }], model: "<p><b>Humans</b>: females are XX, males XY. All eggs carry X; sperm carry X or Y in equal numbers. An X sperm gives a girl and a Y sperm a boy, so the <b>father's sperm</b> decides.</p><p><b>Honey bees</b> are <b>haplodiploid</b>: fertilised eggs (2n = 32) develop into <b>females</b> (queen or workers); unfertilised eggs (n = 16) develop into <b>males</b> (drones) by parthenogenesis.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "di", q: "Show, with a Punnett square, the F₂ of a cross between RRYY and rryy, and state the law it proves.", hint: "Four gamete types.", why: "", points: [{ p: "F₁ RrYy, gametes RY, Ry, rY, ry", m: 1, k: ["ry", "four gametes"] }, { p: "16 combinations in the Punnett square", m: 1, k: ["16"] }, { p: "9 round yellow : 3 round green : 3 wrinkled yellow : 1 wrinkled green", m: 1, k: ["9 : 3 : 3 : 1"] }, { p: "Law of independent assortment", m: 1, k: ["independent assortment"] }], model: "<p>F₁ (RrYy) makes four equal gamete types: <b>RY, Ry, rY, ry</b>. A 4 × 4 Punnett square gives <b>16 combinations</b>.</p><p>F₂: <b>9 round yellow : 3 round green : 3 wrinkled yellow : 1 wrinkled green</b>. Since seed shape and colour combine in all possible ways, this proves the <b>law of independent assortment</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "pedigree", q: "In a pedigree, two unaffected parents have an affected daughter. What is the mode of inheritance, and why can it not be X-linked recessive?", hint: "Father would be affected.", why: "", points: [{ p: "Unaffected parents, affected child ⇒ recessive", m: 1, k: ["recessive"] }, { p: "Both parents are carriers (Aa)", m: 1, k: ["carriers", "aa"] }, { p: "If X-linked recessive, an affected daughter needs an affected father", m: 1, k: ["affected father", "father"] }, { p: "So the trait is autosomal recessive", m: 1, k: ["autosomal recessive"] }], model: "<p>An affected child from unaffected parents means the trait is <b>recessive</b>, with both parents <b>carriers (Aa)</b>.</p><p>For an X-linked recessive trait, a daughter would need the allele on both X chromosomes, one from her <b>father</b>, who would then be affected. As the father is unaffected, the trait must be <b>autosomal recessive</b> (e.g. sickle-cell anaemia or phenylketonuria).</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "mendis", q: "(a) Distinguish Mendelian from chromosomal disorders with two examples each. (b) Explain the cause of sickle-cell anaemia. (c) A carrier woman for colour blindness marries a colour-blind man. Find the proportions of affected sons and daughters.", hint: "Xᶜ.", why: "", points: [{ p: "(a) Mendelian: mutation in a single gene (haemophilia, sickle-cell)", m: 1, k: ["single gene", "haemophilia"] }, { p: "(a) Chromosomal: abnormal number/structure (Down's, Turner's)", m: 1, k: ["number", "down", "turner"] }, { p: "(b) Glu → Val at 6th position of β-globin; GAG → GUG", m: 1, k: ["glu", "val", "gug"] }, { p: "(b) Sickle-shaped cells under low oxygen; autosomal recessive", m: 1, k: ["sickle", "low oxygen"] }, { p: "(c) XᶜX × XᶜY: daughters 50% colour-blind, 50% carriers", m: 1, k: ["50%", "daughters"] }, { p: "(c) Sons 50% colour-blind, 50% normal", m: 1, k: ["sons", "50%"] }], model: "<p>(a) <b>Mendelian disorders</b> are caused by a mutation in a <b>single gene</b> and follow Mendel's rules (haemophilia, sickle-cell anaemia, phenylketonuria). <b>Chromosomal disorders</b> are caused by an abnormal <b>number or structure</b> of chromosomes (Down's syndrome, Turner's, Klinefelter's).</p><p>(b) Sickle-cell anaemia is <b>autosomal recessive</b>: a point mutation (GAG → GUG) replaces <b>glutamic acid by valine</b> at the 6th position of the β-globin chain. Under low oxygen the haemoglobin polymerises and red cells become <b>sickle-shaped</b>, blocking vessels.</p><p>(c) Woman XᶜX (carrier) × man XᶜY: daughters XᶜXᶜ (colour-blind) or XᶜX (carrier) ⇒ <b>50% of daughters colour-blind</b>; sons XᶜY (colour-blind) or XY (normal) ⇒ <b>50% of sons colour-blind</b>.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "dom", q: "A hospital needs blood urgently for a group AB patient. Which donors can give red cells?", o: ["A, B, AB or O", "AB only", "O only", "A only"], a: 0, hint: "Universal recipient.", why: "<b>All groups</b> (AB is the universal recipient)." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "pedigree", q: "Genetic counsellors draw family pedigrees mainly to:", o: ["Work out how a trait is inherited and predict risk", "Find blood pressure", "Detect viruses", "Measure height"], a: 0, hint: "Family chart.", why: "<b>Predict inheritance risk</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "mono", passage: "Purple flower colour (P) is dominant to white (p) in peas. A student crosses Pp × Pp.", q: "The fraction of white-flowered offspring is:", o: ["1/4", "1/2", "3/4", "0"], a: 0, hint: "pp.", why: "<b>1/4</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "mono", passage: "Same cross: among the purple offspring,", q: "the fraction that is heterozygous is:", o: ["2/3", "1/2", "1/3", "3/4"], a: 0, hint: "2 of 3 purple.", why: "<b>2/3</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "mono", passage: "She has 300 purple F₂ plants.", q: "About how many are expected to be homozygous PP?", o: ["100", "200", "75", "150"], a: 0, hint: "1/3 of purple.", why: "300 × 1/3 = <b>100</b>." }
  ],
  find: {
    mcq: [
      { s: "F₂ of 3 tall : 1 dwarf.", o: ["Monohybrid cross", "Dihybrid cross", "Codominance", "Linkage"], a: 0, c: "mono", d: "E", why: "<b>Monohybrid</b>." },
      { s: "Crossing with the recessive parent to reveal genotype.", o: ["Test cross", "Back cross to dominant", "Linkage", "Pedigree"], a: 0, c: "mono", d: "M", why: "<b>Test cross</b>." },
      { s: "9 : 3 : 3 : 1.", o: ["Dihybrid cross", "Monohybrid", "Incomplete dominance", "Polygenic"], a: 0, c: "di", d: "E", why: "<b>Dihybrid</b>." },
      { s: "Seed shape and colour combine in all ways.", o: ["Independent assortment", "Linkage", "Codominance", "Pleiotropy"], a: 0, c: "di", d: "M", why: "<b>Independent assortment</b>." },
      { s: "Pink flowers from red × white.", o: ["Incomplete dominance", "Codominance", "Polygenic", "Linkage"], a: 0, c: "dom", d: "E", why: "<b>Incomplete dominance</b>." },
      { s: "Blood group AB.", o: ["Codominance", "Incomplete dominance", "Pleiotropy", "Linkage"], a: 0, c: "dom", d: "M", why: "<b>Codominance</b>." },
      { s: "Three alleles Iᴬ, Iᴮ, i.", o: ["Multiple alleles", "Polygenic", "Linkage", "Sex-linked"], a: 0, c: "dom", d: "C", why: "<b>Multiple alleles</b>." },
      { s: "Skin colour shows a continuous range.", o: ["Polygenic inheritance", "Pleiotropy", "Codominance", "Linkage"], a: 0, c: "poly", d: "M", why: "<b>Polygenic</b>." },
      { s: "Genes close together inherited as a unit.", o: ["Linkage", "Independent assortment", "Pleiotropy", "Codominance"], a: 0, c: "chrom", d: "E", why: "<b>Linkage</b>." },
      { s: "Genes are carried on chromosomes.", o: ["Chromosomal theory", "Law of dominance", "Pleiotropy", "Pedigree"], a: 0, c: "chrom", d: "M", why: "<b>Chromosomal theory</b>." },
      { s: "Drones develop from unfertilised eggs.", o: ["Haplodiploid sex determination", "XX–XY", "ZW–ZZ", "XX–XO"], a: 0, c: "sex", d: "M", why: "<b>Haplodiploid</b>." },
      { s: "Females are heterogametic.", o: ["ZW–ZZ system (birds)", "XX–XY", "XX–XO", "Haplodiploid"], a: 0, c: "sex", d: "C", why: "<b>ZW</b>." },
      { s: "Family chart with shaded symbols.", o: ["Pedigree analysis", "Punnett square", "Karyotype", "Test cross"], a: 0, c: "pedigree", d: "E", why: "<b>Pedigree</b>." },
      { s: "Carrier mother, half the sons affected.", o: ["X-linked recessive disorder", "Autosomal dominant", "Trisomy", "Polygenic"], a: 0, c: "mendis", d: "M", why: "<b>X-linked recessive</b>." },
      { s: "One base change makes sickle-shaped cells.", o: ["Point mutation (Mendelian disorder)", "Trisomy", "Linkage", "Codominance"], a: 0, c: "mendis", d: "C", why: "<b>Point mutation</b>." },
      { s: "Extra chromosome 21.", o: ["Chromosomal disorder (Down's)", "Mendelian disorder", "Polygenic trait", "Linkage"], a: 0, c: "chrdis", d: "E", why: "<b>Down's</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["3 : 1.", "Monohybrid cross and Mendel's first two laws", "mono"], ["9 : 3 : 3 : 1.", "Dihybrid cross and independent assortment", "di"], ["Pink snapdragon.", "Incomplete dominance, codominance, multiple alleles", "dom"], ["Morgan's fruit flies.", "Chromosomal theory and linkage", "chrom"], ["ZW birds.", "Sex determination", "sex"], ["Trisomy 21.", "Chromosomal disorders", "chrdis"]] }
    ],
    wrong: [
      { stmts: ["Monohybrid F₂: 3 : 1.", "Test cross Tt × tt: 1 : 1.", "Dihybrid F₂ has 4 genotypes.", "Dihybrid F₂ phenotype: 9 : 3 : 3 : 1."], a: 2, c: "di", why: "It has <b>9</b> genotypes." },
      { stmts: ["AB is codominance.", "Pink snapdragon is incomplete dominance.", "ABO has 4 genotypes.", "ABO has 4 phenotypes."], a: 2, c: "dom", why: "ABO has <b>6</b> genotypes." },
      { stmts: ["Turner's is 45, XO.", "Klinefelter's is 47, XXY.", "Haemophilia is autosomal dominant.", "Down's is trisomy 21."], a: 2, c: "mendis", why: "Haemophilia is <b>X-linked recessive</b>." }
    ],
    para: [
      { target: "Incomplete dominance, codominance, multiple alleles", c: "dom", sents: ["A couple with blood groups A and B had a baby with group O.", "The doctor explained that both parents carried the i allele alongside Iᴬ or Iᴮ.", "The hospital was busy.", "It was raining."], a: 1, why: "<b>Multiple alleles</b>." },
      { target: "Chromosomal theory and linkage", c: "chrom", sents: ["A scientist bred thousands of fruit flies.", "Two eye and body genes stayed together in most offspring because they were close on one chromosome.", "The lab smelled of bananas.", "Flies escaped sometimes."], a: 1, why: "<b>Linkage</b>." },
      { target: "Mendelian disorders", c: "mendis", sents: ["A boy bled for a long time after a small cut.", "His mother was a carrier of an X-linked recessive gene for clotting.", "He liked cricket.", "School was closed."], a: 1, why: "<b>Haemophilia</b>." }
    ],
    explain: [
      { s: "Two group-A and group-B parents have a group-O child.", o: ["Both are heterozygous carrying i", "A mutation occurred", "Blood groups change", "The child is adopted"], a: 0, c: "dom", why: "<b>Iᴬi × Iᴮi</b>." },
      { s: "Haemophilia affects mostly boys.", o: ["Males have only one X chromosome", "It is autosomal", "Girls have no X", "It is polygenic"], a: 0, c: "mendis", why: "<b>One X</b>." },
      { s: "Linked genes give fewer recombinant offspring.", o: ["They lie close and rarely cross over", "They are on different chromosomes", "They are recessive", "They are polygenic"], a: 0, c: "chrom", why: "<b>Close linkage</b>." },
      { s: "F₂ of snapdragon shows three colours.", o: ["Heterozygote is intermediate (incomplete dominance)", "Codominance", "Linkage", "Polygenic"], a: 0, c: "dom", why: "<b>Incomplete dominance</b>." }
    ]
  }
});
