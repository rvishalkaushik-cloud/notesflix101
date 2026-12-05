/* Printable packs · Class XII Biology · Ch 5 Molecular Basis of Inheritance. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "5", subject: "Biology", title: "Molecular Basis of Inheritance",
...PR.theory,
passMeta: "Free printable CBSE Class XII Biology Chapter 5 Molecular Basis of Inheritance pack for weak students: DNA structure and packaging, Hershey–Chase and Meselson–Stahl experiments, replication, transcription, genetic code, translation, lac operon and DNA fingerprinting.",
topMeta: "Free printable CBSE Class XII Biology Molecular Basis of Inheritance pack for full marks: replication fork, transcription unit, RNA processing, lac operon diagram, Chargaff numericals, experiments that proved DNA, traps and HOTS questions with answer key.",
passCard: "For students who find Biology hard: about 4 pages. DNA, replication, transcription, genetic code and lac operon as tables, solved questions (incl. a 5-mark lac operon), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: replication fork, transcription and processing, lac operon, key experiments, Chargaff numericals, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.bioPass,
  pages: 4,
  lead: "This chapter carries about <b>8 marks</b>. Learn the <b>DNA facts</b>, the two <b>key experiments</b>, <b>replication vs transcription</b>, the <b>genetic code</b> and the <b>lac operon</b>.",
  topics: [
    { h: "DNA", html: T(["Feature", "Fact"], [
        ["Model", "Double helix (Watson and Crick), antiparallel strands"],
        ["Pairing", "A=T (2 H-bonds), G≡C (3 H-bonds); Chargaff: A = T, G = C"],
        ["Dimensions", "0.34 nm between base pairs; 10 bp per turn (3.4 nm pitch)"],
        ["Packaging", "Nucleosome: ~200 bp around a histone octamer"]
      ]) },
    { h: "Key experiments", html: T(["Experiment", "Showed"], [
        ["Griffith (Streptococcus pneumoniae)", "Transforming principle"],
        ["Hershey–Chase (³²P, ³⁵S phage)", "DNA is the genetic material"],
        ["Meselson–Stahl (¹⁵N, E. coli)", "Replication is semiconservative"]
      ]) },
    { h: "Replication and transcription", html: T(["Feature", "Replication", "Transcription"], [
        ["Enzyme", "DNA polymerase (5′→3′), ligase", "RNA polymerase"],
        ["Template", "Both strands", "One strand (3′→5′)"],
        ["Product", "DNA", "mRNA, tRNA, rRNA"],
        ["Special", "Leading continuous; lagging as Okazaki fragments", "Promoter, structural gene, terminator"]
      ]) },
    { h: "Code and regulation", html: T(["Item", "Fact"], [
        ["Codons", "64: 61 code amino acids; AUG start; UAA, UAG, UGA stop"],
        ["Code is", "Triplet, degenerate, unambiguous, nearly universal"],
        ["Eukaryotic mRNA processing", "Splicing (introns out), capping, tailing"],
        ["lac operon", "i gene → repressor; lactose (inducer) inactivates repressor → z, y, a genes expressed"],
        ["DNA fingerprinting", "Uses VNTRs (satellite DNA)"]
      ]) }
  ],
  facts: [
    "RNA was probably the <b>first genetic material</b>; DNA is more stable (no 2′-OH).",
    "The coding strand has the <b>same sequence</b> as mRNA (T in place of U).",
    "Eukaryotes have RNA polymerase I (rRNA), II (hnRNA/mRNA), III (tRNA, 5S rRNA).",
    "The Human Genome Project found about <b>3 × 10⁹ bp</b> and about 20 000–25 000 genes.",
    "Translation happens on <b>ribosomes</b>; tRNA brings amino acids (anticodon)."
  ],
  solved: [
    { t: "Solved 1 · Distance", m: 1, c: "B-DNA.",
      q: "What is the distance between two base pairs?",
      a: ["<b>0.34 nm</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · DNA length", m: 2, c: "A diploid human cell has 6.6 × 10⁹ bp.",
      q: "Find the length of its DNA.",
      a: ["Length = 6.6 × 10⁹ × 0.34 × 10⁻⁹ m. <span class=\"mk\">(1)</span>", "<b>≈ 2.2 m</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Chargaff", m: 3, c: "A double-stranded DNA has 20% adenine.",
      q: "Find the percentages of T, G and C.",
      a: ["T = A = <b>20%</b>. <span class=\"mk\">(1)</span>", "G + C = 60% ⇒ <b>G = C = 30%</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 4 · lac operon (5 marks)", m: 5, c: "The lac operon of E. coli.",
      q: "Draw and explain it in the absence and presence of lactose.",
      a: ["Parts: regulator (i) gene, promoter (p), operator (o), structural genes z (β-galactosidase), y (permease), a (transacetylase). (Draw.) <span class=\"mk\">(2)</span>",
        "No lactose: repressor binds the <b>operator</b>; RNA polymerase is blocked; no transcription. <span class=\"mk\">(1½)</span>",
        "Lactose present: lactose (allolactose) is the <b>inducer</b>; it binds the repressor, which leaves the operator; z, y, a are transcribed. <span class=\"mk\">(1½)</span>"] }
  ],
  mcq: [
    "DNA is the genetic material was proved by: (a) Griffith (b) Hershey and Chase (c) Meselson and Stahl (d) Watson and Crick",
    "Okazaki fragments form on the: (a) leading strand (b) lagging strand (c) mRNA (d) tRNA",
    "Start codon: (a) UAA (b) AUG (c) UGA (d) UAG",
    "Meselson and Stahl used: (a) ³²P (b) ³⁵S (c) ¹⁵N (d) ¹⁴C only"
  ],
  practice: [
    { t: "P1 · Chargaff", m: 1, c: "State Chargaff's rule.", n: 1 },
    { t: "P2 · mRNA", m: 2, c: "The coding strand is 5′-ATGCAT-3′. Write the mRNA.", n: 1 },
    { t: "P3 · Splicing", m: 2, c: "What is splicing? Why is it needed in eukaryotes?", n: 2 },
    { t: "P4 · Nucleosome", m: 1, c: "What is a nucleosome made of?", n: 1 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Draw a transcription unit. Explain transcription in bacteria and the processing of hnRNA in eukaryotes.", n: 9 }
  ],
  key: [
    "<b>P1</b> In ds DNA, A = T and G = C (purines = pyrimidines).",
    "<b>P2</b> <b>5′-AUGCAU-3′</b>.",
    "<b>P3</b> Removal of introns and joining of exons; eukaryotic genes are split.",
    "<b>P4</b> ~200 bp of DNA wrapped around a <b>histone octamer</b>.",
    "<b>P5</b> Promoter – structural gene – terminator; initiation (σ factor), elongation, termination (ρ factor). Processing: splicing, capping (methyl guanosine triphosphate at 5′), tailing (poly-A at 3′).",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (c)"
  ]
},
top: {
  ...PR.bioTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 8 marks: lac operon, replication or transcription, key experiments and Chargaff numericals.",
  weights: [
    ["lac operon", "★★★", "Saying lactose binds the operator"],
    ["Replication fork", "★★★", "Wrong direction of synthesis"],
    ["Transcription and RNA processing", "★★★", "Template vs coding strand mix-up"],
    ["Hershey–Chase, Meselson–Stahl", "★★", "Swapping isotopes"],
    ["Genetic code, DNA fingerprinting", "★★", "Calling the code ambiguous"]
  ],
  defs: [
    "<b>Semiconservative replication:</b> each new DNA has one parental and one new strand.",
    "<b>Transcription unit:</b> promoter, structural gene and terminator.",
    "<b>Codon:</b> a triplet of mRNA bases coding for one amino acid.",
    "<b>Operon:</b> a group of genes under one promoter and operator, regulated together.",
    "<b>VNTR:</b> variable number tandem repeats used in DNA fingerprinting."
  ],
  traps: [
    ["DNA polymerase adds nucleotides in the 3′→5′ direction.", "<b>False.</b> 5′→3′."],
    ["Lactose binds the operator.", "<b>False.</b> It binds the repressor."],
    ["The genetic code is degenerate.", "<b>True.</b>"],
    ["Hershey–Chase used ¹⁵N.", "<b>False.</b> ³²P and ³⁵S."],
    ["AUG codes for methionine and acts as start.", "<b>True.</b>"],
    ["mRNA is complementary to the coding strand.", "<b>False.</b> To the template strand."],
    ["Introns are present in mature eukaryotic mRNA.", "<b>False.</b>"],
    ["After 2 generations in ¹⁴N, half the DNA is hybrid.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Template vs coding strand", html: '<p><b>Template strand (3′→5′):</b> read by RNA polymerase. <b>Coding strand (5′→3′):</b> same sequence as mRNA, with T for U. Example: coding 5′-ATG-3′ → mRNA 5′-AUG-3′; template 3′-TAC-5′.</p>' }
  ],
  bad: "In the lac operon, lactose binds the operator and switches the genes on.",
  good: "The <b>repressor</b> (made by the i gene) normally sits on the operator. Lactose (allolactose) acts as the <b>inducer</b>: it binds the <b>repressor</b>, changing its shape so it leaves the operator; RNA polymerase then transcribes z, y and a.",
  keywords: "double helix · antiparallel · Chargaff's rule · nucleosome · histone · transforming principle · Hershey–Chase · Meselson–Stahl · semiconservative · replication fork · Okazaki fragments · ligase · transcription unit · promoter · splicing · capping · tailing · codon · degenerate · lac operon · inducer · repressor · VNTR · DNA fingerprinting.",
  hots: [
    { t: "H1 · Stability", m: 2, c: "DNA, not RNA, is the main genetic material today.",
      q: "Why?",
      a: ["DNA lacks the reactive <b>2′-OH</b> and has <b>thymine</b> instead of uracil, so it is chemically more stable and less mutable. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Meselson–Stahl", m: 2, c: "¹⁵N-labelled E. coli is grown in ¹⁴N for two generations.",
      q: "What DNA bands appear?",
      a: ["<b>50% hybrid (¹⁵N/¹⁴N) and 50% light (¹⁴N/¹⁴N)</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Nucleosomes", m: 2, c: "A cell has 6.6 × 10⁹ bp and each nucleosome holds about 200 bp.",
      q: "About how many nucleosomes does it have?",
      a: ["6.6 × 10⁹ / 200 ≈ <b>3.3 × 10⁷</b>. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Draw a replication fork. Explain the roles of helicase, DNA polymerase and ligase, and why replication is continuous on one strand and discontinuous on the other.", n: 9 },
    { t: "T2 · Degenerate", m: 1, c: "What does 'the genetic code is degenerate' mean?", n: 1 },
    { t: "T3 · MCQ", m: 1, c: "In the lac operon, the inducer is: (a) lactose (b) glucose (c) repressor (d) RNA polymerase" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Replication is discontinuous on one strand. R: DNA polymerase can add nucleotides only in the 5′→3′ direction. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Chargaff", m: 1, c: "A DNA has 30% adenine. What percentage is cytosine?", n: 1 }
  ],
  key: [
    "<b>T1</b> Helicase unwinds; DNA polymerase extends 5′→3′; ligase joins Okazaki fragments. Leading strand continuous, lagging discontinuous because strands are antiparallel.",
    "<b>T2</b> Some amino acids are coded by <b>more than one codon</b>.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> <b>20%</b>."
  ]
}
});
