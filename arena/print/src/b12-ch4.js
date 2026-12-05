/* Printable packs · Class XII Biology · Ch 4 Principles of Inheritance and Variation. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "4", subject: "Biology", title: "Principles of Inheritance and Variation",
...PR.theory,
passMeta: "Free printable CBSE Class XII Biology Chapter 4 Principles of Inheritance and Variation pack for weak students: Mendel's laws, monohybrid and dihybrid crosses, test cross, incomplete dominance, codominance, sex determination, Mendelian and chromosomal disorders.",
topMeta: "Free printable CBSE Class XII Biology Inheritance and Variation pack for full marks: Punnett squares, blood group crosses, X-linked inheritance, pedigree analysis, linkage, chromosomal disorders, traps and HOTS questions with answer key.",
passCard: "For students who find Biology hard: about 4 pages. Mendel's ratios, dominance types, sex determination and disorders as tables, solved crosses (incl. a 5-mark dihybrid), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: Punnett squares, X-linked crosses, pedigrees, linkage, disorders, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.bioPass,
  pages: 4,
  lead: "Genetics carries about <b>8 marks</b>. Learn the <b>ratios</b>, how to draw a <b>Punnett square</b>, the <b>X-linked cross</b> and the <b>disorders table</b>.",
  topics: [
    { h: "Mendel's ratios", html: T(["Cross", "Phenotype ratio", "Genotype ratio"], [
        ["Monohybrid F₂ (Tt × Tt)", "3 : 1", "1 : 2 : 1"],
        ["Dihybrid F₂ (RrYy × RrYy)", "9 : 3 : 3 : 1", "9 genotypes"],
        ["Monohybrid test cross (Tt × tt)", "1 : 1", "1 : 1"],
        ["Dihybrid test cross", "1 : 1 : 1 : 1", "1 : 1 : 1 : 1"]
      ]) },
    { h: "Beyond Mendel", html: T(["Pattern", "Example"], [
        ["Incomplete dominance", "Snapdragon: red × white → pink; F₂ 1 : 2 : 1"],
        ["Codominance", "AB blood group (Iᴬ and Iᴮ both expressed)"],
        ["Multiple alleles", "Iᴬ, Iᴮ, i for ABO"],
        ["Pleiotropy", "One gene, many effects (phenylketonuria)"],
        ["Linkage", "Genes on the same chromosome inherited together (Morgan, Drosophila)"]
      ]) },
    { h: "Sex determination", html: T(["Type", "Female", "Male"], [
        ["XX–XY (humans, Drosophila)", "XX", "XY"],
        ["XX–XO (grasshopper)", "XX", "XO"],
        ["ZW–ZZ (birds)", "ZW", "ZZ"]
      ]) },
    { h: "Disorders", html: T(["Disorder", "Type"], [
        ["Haemophilia, colour blindness", "X-linked recessive"],
        ["Sickle-cell anaemia", "Autosomal recessive (Glu → Val at 6th position of β-globin)"],
        ["Phenylketonuria, thalassaemia", "Autosomal recessive"],
        ["Down syndrome", "Trisomy 21 (47)"],
        ["Klinefelter / Turner", "47, XXY / 45, XO"]
      ]) }
  ],
  facts: [
    "Law of <b>dominance</b>, law of <b>segregation</b>, law of <b>independent assortment</b>.",
    "A <b>test cross</b> crosses with the homozygous recessive to find an unknown genotype.",
    "X-linked recessive traits show up more in <b>males</b> (only one X).",
    "Number of gamete types = <b>2ⁿ</b> (n = heterozygous gene pairs).",
    "Aneuploidy (gain/loss of a chromosome) is due to <b>non-disjunction</b>."
  ],
  solved: [
    { t: "Solved 1 · Ratio", m: 1, c: "Dihybrid cross in pea.",
      q: "Give the F₂ phenotypic ratio.",
      a: ["<b>9 : 3 : 3 : 1</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Test cross", m: 2, c: "A tall pea plant of unknown genotype.",
      q: "How will you find whether it is TT or Tt?",
      a: ["Cross with dwarf (tt). All tall ⇒ <b>TT</b>; 1 tall : 1 dwarf ⇒ <b>Tt</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Blood groups", m: 3, c: "Father: blood group A (heterozygous). Mother: blood group B (heterozygous).",
      q: "Give the possible blood groups of the children and their ratio.",
      a: ["Iᴬi × Iᴮi; gametes Iᴬ, i and Iᴮ, i. <span class=\"mk\">(1)</span>", "Children: IᴬIᴮ, Iᴬi, Iᴮi, ii. <span class=\"mk\">(1)</span>", "<b>AB : A : B : O = 1 : 1 : 1 : 1</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Dihybrid cross (5 marks)", m: 5, c: "Pea: round yellow (RRYY) × wrinkled green (rryy).",
      q: "Show the F₁ and F₂ with a Punnett square. State the law it proves.",
      a: ["F₁: <b>RrYy</b> (round yellow). Gametes: RY, Ry, rY, ry. <span class=\"mk\">(1)</span>",
        "4 × 4 Punnett square (draw it). <span class=\"mk\">(2)</span>",
        "F₂: <b>9 round yellow : 3 round green : 3 wrinkled yellow : 1 wrinkled green</b>; 9 genotypes. <span class=\"mk\">(1)</span>",
        "<b>Law of independent assortment</b>: alleles of different genes separate independently during gamete formation. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "Down syndrome is due to: (a) trisomy 21 (b) monosomy X (c) XXY (d) trisomy 18",
    "Colour blindness is: (a) autosomal dominant (b) X-linked recessive (c) Y-linked (d) autosomal recessive",
    "F₂ phenotypic ratio in incomplete dominance: (a) 3 : 1 (b) 1 : 2 : 1 (c) 9 : 3 : 3 : 1 (d) 1 : 1",
    "In birds, the female is: (a) ZZ (b) ZW (c) XX (d) XO"
  ],
  practice: [
    { t: "P1 · Genotype", m: 1, c: "Write the genotype of a person with AB blood group.", n: 1 },
    { t: "P2 · X-linked", m: 2, c: "A colour-blind man marries a woman with normal vision (not a carrier). What about their sons and daughters?", n: 3 },
    { t: "P3 · Snapdragon", m: 2, c: "Cross red (RR) and white (rr) snapdragon. Give the F₁ and F₂ phenotypes and ratio.", n: 3 },
    { t: "P4 · Klinefelter", m: 1, c: "Give the karyotype of Klinefelter's syndrome.", n: 1 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Explain sickle-cell anaemia: cause, inheritance pattern and symptoms. Two carriers marry; show the cross and the chance of an affected child.", n: 9 }
  ],
  key: [
    "<b>P1</b> <b>IᴬIᴮ</b>.",
    "<b>P2</b> Sons: all <b>normal</b>; daughters: all <b>carriers</b> (normal vision).",
    "<b>P3</b> F₁ all <b>pink (Rr)</b>; F₂ <b>red : pink : white = 1 : 2 : 1</b>.",
    "<b>P4</b> <b>47, XXY</b>.",
    "<b>P5</b> GAG → GUG: Glu → Val in β-globin; autosomal recessive; sickle-shaped RBCs. HbᴬHbˢ × HbᴬHbˢ ⇒ <b>25% affected</b>.",
    "<b>MCQs</b> 1 (a) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.bioTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. Genetics carries about 8 marks: crosses with Punnett squares, X-linked inheritance, pedigrees and disorders.",
  weights: [
    ["Monohybrid/dihybrid/test crosses", "★★★", "No gametes or Punnett square shown"],
    ["X-linked inheritance (haemophilia, colour blindness)", "★★★", "Giving sons the father's X"],
    ["Blood groups (codominance, multiple alleles)", "★★★", "Calling AB incomplete dominance"],
    ["Chromosomal disorders", "★★", "Wrong karyotype"],
    ["Linkage and sex determination", "★★", "Confusing linkage with independent assortment"]
  ],
  defs: [
    "<b>Allele:</b> alternative form of a gene at the same locus.",
    "<b>Test cross:</b> crossing an organism with the homozygous recessive parent to find its genotype.",
    "<b>Codominance:</b> both alleles express fully in the heterozygote.",
    "<b>Linkage:</b> physical association of genes on a chromosome, so they are inherited together.",
    "<b>Aneuploidy:</b> gain or loss of one or more chromosomes due to non-disjunction."
  ],
  traps: [
    ["AB blood group shows incomplete dominance.", "<b>False.</b> Codominance."],
    ["Sons inherit X-linked genes from their father.", "<b>False.</b> From mother."],
    ["Test cross ratio for a monohybrid is 1 : 1.", "<b>True.</b>"],
    ["Turner's syndrome is 47, XXY.", "<b>False.</b> 45, XO."],
    ["Haemophilia is more common in males.", "<b>True.</b>"],
    ["Tightly linked genes show low recombination.", "<b>True.</b>"],
    ["Grasshopper males are XO.", "<b>True.</b>"],
    ["Sickle-cell anaemia is X-linked.", "<b>False.</b> Autosomal recessive."]
  ],
  extra: [
    { h: "Pedigree symbols", html: '<p>□ male · ○ female · ■/● affected · half-shaded: carrier · horizontal line: mating · double line: consanguineous mating · vertical line to offspring. If two unaffected parents have an affected child, the trait is <b>recessive</b>.</p>' }
  ],
  bad: "Haemophilic father × normal mother ⇒ sons are haemophilic.",
  good: "Sons get their <b>X from the mother</b> and Y from the father. A non-carrier mother gives normal X, so <b>all sons are normal</b>; all daughters are <b>carriers</b>.",
  keywords: "gene · allele · dominant · recessive · homozygous · heterozygous · Punnett square · law of segregation · independent assortment · test cross · incomplete dominance · codominance · multiple alleles · pleiotropy · linkage · recombination · sex determination · pedigree · X-linked · aneuploidy · non-disjunction.",
  hots: [
    { t: "H1 · Linkage", m: 2, c: "Morgan found 1.3% recombinants for one gene pair and 37.2% for another in Drosophila.",
      q: "What does this show?",
      a: ["The first pair is <b>tightly linked</b> (close together); the second is <b>loosely linked</b> (far apart). <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Haemophilic daughters", m: 2, c: "Haemophilic women are very rare.",
      q: "Why?",
      a: ["A daughter must get the allele from <b>both</b> parents: a haemophilic father and a carrier mother, which is rare. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Gametes", m: 1, c: "Genotype AaBbCc.",
      q: "How many kinds of gametes?",
      a: ["2³ = <b>8</b>. <span class=\"mk\">(1)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "A carrier woman for haemophilia marries a normal man. Show the cross and the expected sons and daughters. Why do such disorders skip generations?", n: 9 },
    { t: "T2 · Ratio", m: 1, c: "Give the genotypic ratio of a monohybrid F₂.", n: 1 },
    { t: "T3 · MCQ", m: 1, c: "Turner's syndrome karyotype: (a) 45, XO (b) 47, XXY (c) 47, +21 (d) 46, XY" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: ABO blood groups show codominance. R: In the AB group, both Iᴬ and Iᴮ are expressed. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Gametes", m: 1, c: "How many types of gametes does AaBb make?", n: 1 }
  ],
  key: [
    "<b>T1</b> XᴴXʰ × XᴴY: daughters <b>50% normal, 50% carriers</b>; sons <b>50% normal, 50% haemophilic</b>. Carrier females pass it on without showing it.",
    "<b>T2</b> <b>1 : 2 : 1</b>.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> <b>4</b>."
  ]
}
});
