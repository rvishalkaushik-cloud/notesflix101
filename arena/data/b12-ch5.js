/* Revision Arena · Class XII Biology · Chapter 5 · Molecular Basis of Inheritance (rationalised syllabus). Original cases; every base-pair number recomputed. */
NFArena.register({
  id: "b12-ch5", cls: "XII", subject: "Biology", unit: "Chapter", num: "5",
  title: "Molecular Basis of Inheritance",
  tagline: "DNA structure and packaging, the search for the genetic material, replication, transcription, the genetic code, translation, the lac operon, the Human Genome Project and DNA fingerprinting.",
  notesLink: "../#b12-ch5",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Biology hard: about 4 pages. DNA, replication, transcription, genetic code and lac operon as tables, solved questions (incl. a 5-mark lac operon), MCQs and practice. Free to view, print and download as PDF.", url:"print/b12-ch5-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: replication fork, transcription and processing, lac operon, key experiments, Chargaff numericals, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/b12-ch5-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    dna: { n: "Structure of DNA and Chargaff's rules", s: "dna" },
    pack: { n: "Packaging of DNA", s: "dna" },
    search: { n: "Search for the genetic material", s: "dna" },
    rep: { n: "DNA replication", s: "flow" },
    trans: { n: "Transcription", s: "flow" },
    code: { n: "Genetic code", s: "code" },
    transl: { n: "Translation", s: "code" },
    reg: { n: "Regulation of gene expression (lac operon)", s: "code" },
    hgp: { n: "Human Genome Project and DNA fingerprinting", s: "genome" }
  },
  overview: {
    text: "DNA is a long polymer of <b>deoxyribonucleotides</b> arranged as an antiparallel <b>double helix</b> (Watson and Crick, 1953). Experiments by Griffith, Avery–MacLeod–McCarty and <b>Hershey–Chase</b> proved DNA is the genetic material. DNA copies itself <b>semi-conservatively</b> (Meselson–Stahl), is <b>transcribed</b> into RNA, and the RNA is <b>translated</b> into protein using a triplet <b>genetic code</b>. Genes are switched on and off, as in the <b>lac operon</b>. The <b>Human Genome Project</b> sequenced about 3 × 10⁹ bp, and <b>DNA fingerprinting</b> uses repetitive DNA to identify people.",
    points: [
      "Chargaff: A = T, G = C, so purines = pyrimidines.",
      "One turn = 10 bp = 3.4 nm; rise per bp = 0.34 nm.",
      "Hershey–Chase: ³²P (DNA) entered bacteria, ³⁵S (protein) did not.",
      "64 codons: 61 for amino acids, 3 stop (UAA, UAG, UGA); AUG = start."
    ],
    map: {
      center: "DNA → RNA → Protein",
      branches: [
        { t: "DNA", c: ["Double helix", "Chargaff", "Nucleosome", "Hershey–Chase"] },
        { t: "Copy and read", c: ["Semi-conservative", "Okazaki fragments", "Promoter–gene–terminator", "Splicing"] },
        { t: "Code and protein", c: ["Triplet code", "tRNA adapter", "Ribosome", "Lac operon"] },
        { t: "Genome", c: ["HGP", "SNPs", "VNTR", "DNA fingerprinting"] }
      ]
    }
  },
  sections: [
    {
      id: "dna", title: "DNA: structure and proof", sub: "What genes are made of", icon: "🧬", color: "#2F6BFF",
      quick: [
        "A nucleotide = <b>nitrogenous base + pentose sugar + phosphate</b>. Base joins sugar by an <b>N-glycosidic</b> bond; nucleotides join by <b>3′–5′ phosphodiester</b> bonds.",
        "Purines: adenine, guanine. Pyrimidines: cytosine, thymine (DNA), uracil (RNA). <b>A=T (2 H-bonds), G≡C (3 H-bonds)</b>.",
        "Watson–Crick model (from Wilkins and Franklin's X-ray data): two <b>antiparallel</b> strands, right-handed helix, <b>pitch 3.4 nm, ~10 bp per turn, 0.34 nm per bp</b>.",
        "<b>Packaging</b>: negatively charged DNA wraps round a positively charged <b>histone octamer</b> to form a <b>nucleosome</b> (~200 bp). Loose, active <b>euchromatin</b>; dense, inactive <b>heterochromatin</b>.",
        "<b>Griffith</b> (1928): heat-killed S strain + live R strain of <i>Streptococcus pneumoniae</i> killed mice — a 'transforming principle'. <b>Avery, MacLeod, McCarty</b> showed it was DNA (DNase stopped it).",
        "<b>Hershey–Chase</b> (1952): phages grown with ³²P (labels DNA) or ³⁵S (labels protein). Only ³²P entered bacteria ⇒ <b>DNA is the genetic material</b>. RNA was probably the first genetic material; DNA is more stable."
      ],
      cards: [
        { t: "Worked: Chargaff", tag: "numerical", b: "<p>A = 20% ⇒ T = 20%; G + C = 60% ⇒ <b>G = C = 30%</b>.</p>" },
        { t: "Worked: length", tag: "numerical", b: "<p>Human diploid DNA ≈ 6.6 × 10⁹ bp × 0.34 × 10⁻⁹ m ≈ <b>2.2 m</b>.</p>" }
      ],
      exam: ["Draw a labelled dinucleotide showing the phosphodiester bond.", "Explain why ³⁵S and ³²P were chosen."]
    },
    {
      id: "flow", title: "Replication and transcription", sub: "Copying and reading DNA", icon: "📝", color: "#12B5A6",
      quick: [
        "<b>Semi-conservative</b> replication: each new DNA has one old and one new strand. <b>Meselson and Stahl</b> (1958) grew <i>E. coli</i> in ¹⁵N, moved it to ¹⁴N and separated DNA in a CsCl density gradient.",
        "After 1 generation (20 min): all DNA <b>hybrid</b> (¹⁵N/¹⁴N). After 2 generations (40 min): <b>half hybrid, half light</b>.",
        "<b>DNA polymerase</b> works only 5′ → 3′: the <b>leading strand</b> is continuous; the <b>lagging strand</b> is made as <b>Okazaki fragments</b> joined by <b>DNA ligase</b>. It starts at the <b>origin of replication</b>, in the S phase.",
        "A transcription unit = <b>promoter – structural gene – terminator</b>. The template strand runs 3′ → 5′; the <b>coding strand</b> has the same sequence as the RNA (T in place of U).",
        "Bacteria: one RNA polymerase; <b>σ factor</b> starts, <b>ρ factor</b> stops. Eukaryotes: RNA pol I (rRNA), II (hnRNA → mRNA), III (tRNA, 5S rRNA, snRNA).",
        "hnRNA processing: <b>splicing</b> removes introns and joins exons; <b>capping</b> adds methyl guanosine triphosphate at 5′; <b>tailing</b> adds a poly-A tail at 3′."
      ],
      cards: [
        { t: "Worked: Meselson–Stahl", tag: "numerical", b: "<p>After 3 generations (60 min): 8 DNA molecules — 2 hybrid, 6 light ⇒ <b>25% hybrid : 75% light</b>.</p>" }
      ],
      exam: ["Show the three generations of Meselson–Stahl as bands.", "Write the RNA from a given coding strand."]
    },
    {
      id: "code", title: "Code, translation and regulation", sub: "From RNA to protein", icon: "🔤", color: "#FF8A1F",
      quick: [
        "Genetic code: <b>triplet</b> (Gamow), confirmed by Nirenberg (cell-free system) and Khorana (synthetic RNA). <b>64 codons</b>: 61 code amino acids, 3 <b>stop</b> (UAA, UAG, UGA).",
        "Features: <b>unambiguous</b> (one codon → one amino acid), <b>degenerate</b> (some amino acids have many codons), <b>comma-less</b>, nearly <b>universal</b>. <b>AUG</b> codes methionine and is the start codon.",
        "<b>tRNA</b> is the adapter: clover-leaf in 2-D, inverted L in 3-D; an <b>anticodon</b> loop and an amino-acid acceptor end.",
        "Translation: amino acids are <b>charged</b> onto tRNA using ATP; the ribosome's large subunit has two tRNA sites. In bacteria <b>23S rRNA</b> acts as a ribozyme that forms peptide bonds. Untranslated regions (UTRs) lie at both ends of mRNA.",
        "<b>Lac operon</b> (Jacob and Monod): regulator gene <b>i</b> makes a repressor; structural genes <b>z</b> (β-galactosidase), <b>y</b> (permease), <b>a</b> (transacetylase).",
        "No lactose: repressor binds the <b>operator</b> ⇒ genes off. Lactose (the <b>inducer</b>) binds the repressor and frees the operator ⇒ genes on. This is <b>negative regulation</b>."
      ],
      cards: [
        { t: "Worked: codons", tag: "numerical", b: "<p>mRNA AUG GCU UUA UAA → <b>3 amino acids</b> (Met–Ala–Leu), then stop.</p>" },
        { t: "Operon hook", tag: "hook", b: "<p><b>“i blocks, lactose unlocks; z, y, a get to work.”</b></p>" }
      ],
      exam: ["Draw the lac operon with and without lactose.", "Explain any three features of the genetic code."]
    },
    {
      id: "genome", title: "Genomes and fingerprints", sub: "Reading the whole book", icon: "🔍", color: "#7B4DFF",
      quick: [
        "<b>Human Genome Project</b> (1990–2003): goals were to find all genes, sequence about <b>3 × 10⁹ bp</b>, store data and address ethical issues.",
        "Methods: <b>ESTs</b> (expressed sequence tags) find expressed genes; <b>sequence annotation</b> sequences everything. DNA was cloned in <b>BAC</b> and <b>YAC</b> vectors.",
        "Findings: about 3164.7 million bp; gene number estimated ~30,000 in the original report; <b>less than 2%</b> codes for proteins; 99.9% of bases are the same in all people; chromosome 1 has the most genes, Y the fewest; about 1.4 million <b>SNPs</b>.",
        "<b>DNA fingerprinting</b> (Alec Jeffreys) compares <b>repetitive DNA</b>, especially <b>VNTRs</b> (variable number tandem repeats) in satellite DNA.",
        "Steps: isolate DNA → cut with restriction enzymes → separate by gel electrophoresis → transfer to a membrane (<b>Southern blotting</b>) → hybridise with a labelled VNTR probe → autoradiography.",
        "Uses: forensics, paternity disputes, studying population and genetic diversity. A child shares about half its bands with each parent."
      ],
      cards: [
        { t: "Fingerprint hook", tag: "hook", b: "<p><b>“Cut, run, blot, probe, photo.”</b> — the five steps of fingerprinting.</p>" }
      ],
      exam: ["List the steps of DNA fingerprinting.", "Give four salient features of the human genome."]
    }
  ],
  flashcards: [
    { k: "Bond", c: "dna", q: "Bond joining base to sugar?", a: "N-glycosidic bond." },
    { k: "Rule", c: "dna", q: "Chargaff's rule?", a: "A = T and G = C; purines = pyrimidines." },
    { k: "Number", c: "dna", q: "Distance between two base pairs?", a: "0.34 nm." },
    { k: "Number", c: "dna", q: "Base pairs per helix turn?", a: "About 10 (pitch 3.4 nm)." },
    { k: "Packaging", c: "pack", q: "Nucleosome core?", a: "Histone octamer with ~200 bp DNA wrapped round." },
    { k: "Chromatin", c: "pack", q: "Transcriptionally active chromatin?", a: "Euchromatin." },
    { k: "Experiment", c: "search", q: "Labels used by Hershey and Chase?", a: "³²P for DNA, ³⁵S for protein." },
    { k: "Experiment", c: "search", q: "Who first identified the transforming principle as DNA?", a: "Avery, MacLeod and McCarty." },
    { k: "Mode", c: "rep", q: "Mode of DNA replication?", a: "Semi-conservative." },
    { k: "Fragment", c: "rep", q: "Short pieces on the lagging strand?", a: "Okazaki fragments." },
    { k: "Unit", c: "trans", q: "Three parts of a transcription unit?", a: "Promoter, structural gene, terminator." },
    { k: "Processing", c: "trans", q: "Removal of introns?", a: "Splicing." },
    { k: "Code", c: "code", q: "Stop codons?", a: "UAA, UAG, UGA." },
    { k: "Code", c: "code", q: "Start codon and its amino acid?", a: "AUG; methionine." },
    { k: "Adapter", c: "transl", q: "Adapter molecule in translation?", a: "tRNA." },
    { k: "Enzyme", c: "transl", q: "Ribozyme for peptide bonds in bacteria?", a: "23S rRNA." },
    { k: "Operon", c: "reg", q: "Inducer of the lac operon?", a: "Lactose (allolactose)." },
    { k: "Genome", c: "hgp", q: "Repeats used in DNA fingerprinting?", a: "VNTRs." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A lab sample",
      text: "<p>A student analyses a double-stranded DNA sample and finds that 22% of its bases are thymine.</p>",
      qs: [
        { q: "Find the percentage of A, G and C.", m: 2, type: "Chargaff", c: "dna", hint: "A = T.", points: [{ p: "A = 22%", m: 1, k: ["22"] }, { p: "G = C = 28%", m: 1, k: ["28"] }], structure: ["A, then G and C."], model: "<p>A = T = <b>22%</b>. A + T = 44%, so G + C = 56% and <b>G = C = 28%</b>.</p>" },
        { q: "Which pair, A–T or G–C, holds the strands more strongly, and why?", m: 1, type: "Reason", c: "dna", hint: "H-bonds.", points: [{ p: "G–C: three hydrogen bonds vs two", m: 1, k: ["three", "3"] }], structure: ["One line."], model: "<p><b>G–C</b>, because it has <b>three hydrogen bonds</b> while A–T has two.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Labelled viruses",
      text: "<p>A research group repeats a classic experiment: one batch of bacteriophages is grown with radioactive phosphorus and another with radioactive sulphur. Each batch infects bacteria, which are then blended and spun.</p>",
      qs: [
        { q: "Where is the radioactivity found in each batch?", m: 2, type: "Hershey–Chase", c: "search", hint: "Pellet vs supernatant.", points: [{ p: "³²P: inside bacteria (pellet)", m: 1, k: ["32p", "pellet", "bacteria"] }, { p: "³⁵S: in the supernatant (outside)", m: 1, k: ["35s", "supernatant", "outside"] }], structure: ["P, S."], model: "<p><b>³²P</b> (DNA) is found <b>inside the bacteria</b> (pellet). <b>³⁵S</b> (protein coat) stays <b>outside</b>, in the supernatant.</p>" },
        { q: "What does this prove?", m: 1, type: "Conclusion", c: "search", hint: "What entered?", points: [{ p: "DNA, not protein, is the genetic material", m: 1, k: ["dna", "genetic material"] }], structure: ["One line."], model: "<p>Only DNA entered the bacteria, so <b>DNA, not protein, is the genetic material</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Heavy and light DNA",
      text: "<p>Bacteria grown for many generations in ¹⁵N are moved to a ¹⁴N medium. DNA is extracted every generation and spun in a CsCl gradient.</p>",
      qs: [
        { q: "Describe the bands after the first and second generations.", m: 2, type: "Meselson–Stahl", c: "rep", hint: "Hybrid first.", points: [{ p: "Gen 1: one hybrid band", m: 1, k: ["hybrid", "intermediate"] }, { p: "Gen 2: equal hybrid and light bands", m: 1, k: ["light", "half", "equal"] }], structure: ["Gen 1, Gen 2."], model: "<p>Gen 1: a single <b>hybrid</b> (¹⁵N/¹⁴N) band. Gen 2: <b>equal hybrid and light</b> (¹⁴N/¹⁴N) bands.</p>" },
        { q: "What fraction of DNA will be hybrid after the fourth generation?", m: 2, type: "Numerical", c: "rep", hint: "2 of 2⁴.", points: [{ p: "16 molecules, 2 hybrid", m: 1, k: ["16", "2"] }, { p: "2/16 = 1/8 = 12.5%", m: 1, k: ["1/8", "12.5"] }], structure: ["Count, fraction."], model: "<p>One molecule gives 2⁴ = <b>16</b> molecules; only the <b>2</b> carrying the original strands are hybrid ⇒ <b>1/8 (12.5%)</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Reading a gene",
      text: "<p>The coding strand of a short gene reads 5′-ATG TTC GGA TGA-3′.</p>",
      qs: [
        { q: "Write the mRNA and the template strand.", m: 2, type: "Transcription", c: "trans", hint: "T → U.", points: [{ p: "mRNA 5′-AUG UUC GGA UGA-3′", m: 1, k: ["aug uuc gga uga", "auguucggauga"] }, { p: "Template 3′-TAC AAG CCT ACT-5′", m: 1, k: ["tac aag cct act", "tacaagcctact"] }], structure: ["mRNA, template."], model: "<p>mRNA: <b>5′-AUG UUC GGA UGA-3′</b> (same as coding strand, U for T). Template: <b>3′-TAC AAG CCT ACT-5′</b>.</p>" },
        { q: "How many amino acids does it code, and why?", m: 2, type: "Genetic code", c: "code", hint: "UGA.", points: [{ p: "3 amino acids (AUG, UUC, GGA)", m: 1, k: ["3", "three"] }, { p: "UGA is a stop codon", m: 1, k: ["stop", "uga"] }], structure: ["Count, reason."], model: "<p><b>3 amino acids</b> (Met–Phe–Gly), because the fourth codon <b>UGA is a stop codon</b> and codes no amino acid.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "A switch in bacteria",
      text: "<p>A strain of <i>E. coli</i> is grown first in glucose only and then in lactose only. A mutant strain has a faulty <i>i</i> gene that makes no working repressor.</p>",
      qs: [
        { q: "Explain what happens to the lac genes in the normal strain in each medium.", m: 3, type: "Lac operon", c: "reg", hint: "Repressor and inducer.", points: [{ p: "Glucose only: repressor binds operator; z, y, a off", m: 1, k: ["operator", "off", "repressor"] }, { p: "Lactose: inducer binds repressor; repressor leaves operator", m: 1, k: ["inducer", "binds repressor"] }, { p: "RNA polymerase transcribes z, y, a; enzymes made", m: 1, k: ["rna polymerase", "transcribe", "β-galactosidase", "beta-galactosidase"] }], structure: ["Glucose, lactose, result."], model: "<p><b>Glucose only</b>: the repressor (from <i>i</i>) binds the <b>operator</b>, so RNA polymerase cannot transcribe z, y, a — genes <b>off</b>.</p><p><b>Lactose</b>: lactose acts as the <b>inducer</b>, binds the repressor and changes its shape so it leaves the operator. <b>RNA polymerase</b> now transcribes z, y, a and β-galactosidase, permease and transacetylase are made.</p>" },
        { q: "Predict the behaviour of the mutant strain.", m: 1, type: "Prediction", c: "reg", hint: "No repressor.", points: [{ p: "Genes always on, even without lactose", m: 1, k: ["always", "constitutive", "on"] }], structure: ["One line."], model: "<p>With no working repressor the operator is never blocked, so the lac genes are <b>always on</b>, even without lactose.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "dna", q: "The distance between two consecutive base pairs in B-DNA is:", o: ["0.34 nm", "3.4 nm", "34 nm", "0.034 nm"], a: 0, hint: "Rise.", why: "<b>0.34 nm</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "code", q: "Which of these is a stop codon?", o: ["UAG", "AUG", "UUU", "GGA"], a: 0, hint: "Three stops.", why: "<b>UAG</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "pack", q: "Histones are rich in:", o: ["Lysine and arginine", "Aspartate and glutamate", "Glycine and alanine", "Cysteine and methionine"], a: 0, hint: "Positive charge.", why: "<b>Lysine and arginine</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "dna", q: "If a DNA has 30% guanine, its adenine content is:", o: ["20%", "30%", "40%", "70%"], a: 0, hint: "G + C = 60.", why: "<b>20%</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "trans", q: "In eukaryotes, hnRNA is made by:", o: ["RNA polymerase II", "RNA polymerase I", "RNA polymerase III", "DNA polymerase"], a: 0, hint: "Pol II.", why: "<b>RNA polymerase II</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "reg", q: "In the lac operon, the z gene codes for:", o: ["β-galactosidase", "Permease", "Transacetylase", "Repressor"], a: 0, hint: "Splits lactose.", why: "<b>β-galactosidase</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "rep", q: "In Meselson–Stahl's experiment, after 3 generations in ¹⁴N, the ratio of hybrid to light DNA is:", o: ["1 : 3", "1 : 1", "1 : 7", "3 : 1"], a: 0, hint: "2 : 6.", why: "2 hybrid : 6 light = <b>1 : 3</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "hgp", q: "DNA fingerprinting is mainly based on:", o: ["VNTRs in repetitive DNA", "Coding exons", "rRNA genes", "Mitochondrial ATP"], a: 0, hint: "Satellite DNA.", why: "<b>VNTRs</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "rep", q: "The lagging strand is synthesised discontinuously.", r: "DNA polymerase can add nucleotides only in the 5′ → 3′ direction.", a: 0, hint: "Okazaki.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "search", q: "DNA is a better genetic material than RNA.", r: "DNA is more stable, lacking the reactive 2′-OH group.", a: 0, hint: "Stability.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "code", q: "The genetic code is ambiguous.", r: "Many amino acids are coded by more than one codon.", a: 3, hint: "Degenerate ≠ ambiguous.", why: "A is false (the code is unambiguous); R is true (degeneracy)." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "pack", q: "Heterochromatin is transcriptionally inactive.", a: true, hint: "Dense.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "transl", q: "AUG codes for methionine.", a: true, hint: "Start.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "hgp", q: "More than 50% of the human genome codes for proteins.", a: false, hint: "Under 2%.", why: "False." },
    { id: "q15", t: "match", d: "E", m: 4, c: "search", q: "Match the scientist with the work.", pairs: [["Griffith", "Transforming principle"], ["Hershey and Chase", "Radioactive phages"], ["Meselson and Stahl", "Semi-conservative replication"], ["Jacob and Monod", "Lac operon"]], hint: "Classic experiments.", why: "Standard pairs." },
    { id: "q16", t: "match", d: "M", m: 4, c: "trans", q: "Match the RNA polymerase with its product.", pairs: [["RNA pol I", "28S, 18S, 5.8S rRNA"], ["RNA pol II", "hnRNA"], ["RNA pol III", "tRNA and 5S rRNA"], ["Bacterial RNA pol with σ", "All bacterial RNAs"]], hint: "Eukaryotes have three.", why: "Standard roles." },
    { id: "q17", t: "match", d: "M", m: 4, c: "reg", q: "Match the lac gene with its product.", pairs: [["i", "Repressor"], ["z", "β-galactosidase"], ["y", "Permease"], ["a", "Transacetylase"]], hint: "i, z, y, a.", why: "Standard products." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "rep", q: "Short DNA pieces formed on the lagging strand are called ______ fragments.", acc: ["okazaki"], hint: "Japanese scientist.", why: "<b>Okazaki</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "code", q: "Of the 64 codons, ______ code for amino acids.", acc: ["61", "sixty-one", "sixty one"], hint: "64 − 3.", why: "<b>61</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "transl", q: "In bacteria, the ______ rRNA acts as a ribozyme in peptide-bond formation.", acc: ["23s", "23 s"], hint: "Large subunit.", why: "<b>23S</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "dna", q: "A DNA of 1000 bp with 300 A–T pairs has ______ hydrogen bonds in all.", acc: ["2700"], hint: "300×2 + 700×3.", why: "600 + 2100 = <b>2700</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "trans", q: "What is the addition of a poly-A tail to hnRNA called?", acc: ["tailing", "polyadenylation"], hint: "3′ end.", why: "<b>Tailing</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "hgp", q: "Name the blotting technique used in DNA fingerprinting.", acc: ["southern blotting", "southern blot", "southern"], hint: "A person's name.", why: "<b>Southern blotting</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "search", q: "Describe the Hershey–Chase experiment and its conclusion.", hint: "³²P, ³⁵S.", why: "", points: [{ p: "Phages grown with ³²P (DNA) and ³⁵S (protein)", m: 1, k: ["32p", "35s"] }, { p: "Infection, blending, centrifugation", m: 1, k: ["blend", "centrifug"] }, { p: "³²P in bacteria ⇒ DNA is genetic material", m: 1, k: ["dna is", "genetic material"] }], model: "<p>Bacteriophages were grown in media with <b>³²P</b> (labels DNA, which has phosphorus) or <b>³⁵S</b> (labels protein, which has sulphur).</p><p>Each batch infected <i>E. coli</i>; the mixture was <b>blended</b> to remove the phage coats and <b>centrifuged</b>. Bacteria infected by ³²P phages were radioactive, while ³⁵S stayed in the supernatant. So the material entering bacteria was <b>DNA, proving DNA is the genetic material</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "hgp", q: "List the steps of DNA fingerprinting.", hint: "Cut, run, blot, probe, photo.", why: "", points: [{ p: "Isolate DNA; digest with restriction enzymes", m: 1, k: ["isolat", "restriction"] }, { p: "Gel electrophoresis; Southern blot onto membrane", m: 1, k: ["electrophoresis", "southern"] }, { p: "Hybridise with labelled VNTR probe; autoradiography", m: 1, k: ["probe", "vntr", "autoradiograph"] }], model: "<p>(i) <b>Isolate DNA</b> and cut it with <b>restriction enzymes</b>. (ii) Separate fragments by <b>gel electrophoresis</b> and transfer them to a nylon or nitrocellulose membrane (<b>Southern blotting</b>). (iii) <b>Hybridise</b> with a labelled <b>VNTR probe</b> and detect the bands by <b>autoradiography</b>; the band pattern is the fingerprint.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "rep", q: "Describe the Meselson–Stahl experiment and explain how it proved semi-conservative replication.", hint: "¹⁵N → ¹⁴N.", why: "", points: [{ p: "E. coli in ¹⁵NH₄Cl for many generations → heavy DNA", m: 1, k: ["15n", "heavy"] }, { p: "Moved to ¹⁴N; DNA separated in CsCl gradient", m: 1, k: ["14n", "cscl"] }, { p: "Gen 1 all hybrid", m: 1, k: ["hybrid"] }, { p: "Gen 2: half hybrid, half light ⇒ semi-conservative", m: 1, k: ["light", "semi-conservative"] }], model: "<p><i>E. coli</i> was grown for many generations in <b>¹⁵NH₄Cl</b> so all DNA became <b>heavy</b>. It was then moved to <b>¹⁴N</b>, and DNA was extracted at intervals and centrifuged in a <b>CsCl density gradient</b>.</p><p>After 20 min (1 generation) all DNA was <b>hybrid</b>; after 40 min (2 generations) DNA was <b>half hybrid, half light</b>. This fits only <b>semi-conservative</b> replication, where each daughter DNA keeps one parental strand.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "code", q: "Explain four features of the genetic code with an example each.", hint: "Triplet, degenerate…", why: "", points: [{ p: "Triplet: 3 bases per amino acid; 64 codons", m: 1, k: ["triplet", "64"] }, { p: "Unambiguous and specific: one codon, one amino acid", m: 1, k: ["unambiguous"] }, { p: "Degenerate: e.g. several codons for one amino acid", m: 1, k: ["degenerate"] }, { p: "Universal / comma-less; AUG start, UAA/UAG/UGA stop", m: 1, k: ["universal", "comma"] }], model: "<p>(i) <b>Triplet</b>: three bases code one amino acid, giving 64 codons. (ii) <b>Unambiguous</b>: each codon codes only one amino acid (UUU always phenylalanine). (iii) <b>Degenerate</b>: some amino acids have more than one codon (UUA and CUU both code leucine). (iv) <b>Comma-less and nearly universal</b>: read continuously, and the same codons work from bacteria to humans; AUG is the start, UAA, UAG, UGA stop.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "trans", q: "(a) Describe a transcription unit. (b) Explain transcription in bacteria. (c) How is hnRNA processed in eukaryotes, and why?", hint: "Promoter, σ, ρ, splicing.", why: "", points: [{ p: "(a) Promoter, structural gene, terminator", m: 1, k: ["promoter", "terminator"] }, { p: "(a) Template 3′→5′; coding strand like RNA", m: 1, k: ["template", "coding strand"] }, { p: "(b) RNA polymerase with σ binds promoter (initiation)", m: 1, k: ["σ", "sigma", "initiation"] }, { p: "(b) Elongation; ρ factor ends it (termination)", m: 1, k: ["ρ", "rho", "termination"] }, { p: "(c) Splicing removes introns, joins exons", m: 1, k: ["splicing", "introns"] }, { p: "(c) Capping at 5′, tailing at 3′ ⇒ functional mRNA", m: 1, k: ["capping", "tailing"] }], model: "<p>(a) A transcription unit has a <b>promoter</b> (upstream, where RNA polymerase binds), a <b>structural gene</b> and a <b>terminator</b>. The <b>template strand</b> (3′ → 5′) is copied; the <b>coding strand</b> has the same sequence as the RNA, with T in place of U.</p><p>(b) In bacteria one RNA polymerase does it all. <b>Initiation</b>: the enzyme with the <b>σ factor</b> binds the promoter. <b>Elongation</b>: it adds ribonucleotides 5′ → 3′. <b>Termination</b>: the <b>ρ factor</b> releases the RNA at the terminator.</p><p>(c) Eukaryotic genes are split, so hnRNA has introns and exons. <b>Splicing</b> removes introns and joins exons; <b>capping</b> adds methyl guanosine triphosphate at the 5′ end and <b>tailing</b> adds poly-A at the 3′ end. This gives a stable, functional mRNA that can leave the nucleus.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "hgp", q: "A court must settle a dispute over a child's father. The best test is:", o: ["DNA fingerprinting", "Blood pressure", "Karyotype only", "Urine test"], a: 0, hint: "VNTR bands.", why: "<b>DNA fingerprinting</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "code", q: "A point mutation changes codon UAC to UAA in an mRNA. The protein will most likely be:", o: ["Shorter (early stop)", "Longer", "Unchanged", "Twice as long"], a: 0, hint: "UAA.", why: "UAA is a stop ⇒ <b>shorter protein</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "transl", passage: "An mRNA reads 5′-AUG CCU GAA UGG UAG-3′.", q: "The number of amino acids coded is:", o: ["4", "5", "3", "15"], a: 0, hint: "UAG stops.", why: "<b>4</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "transl", passage: "Same mRNA.", q: "The anticodon of the tRNA carrying the first amino acid is:", o: ["UAC", "AUG", "TAC", "CAU"], a: 0, hint: "Complement of AUG.", why: "<b>UAC</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "trans", passage: "Same mRNA.", q: "The coding strand of DNA for the first codon is:", o: ["ATG", "TAC", "AUG", "UAC"], a: 0, hint: "U → T.", why: "<b>ATG</b>." }
  ],
  find: {
    mcq: [
      { s: "A = T and G = C in all DNA.", o: ["Chargaff's rules", "Semi-conservative replication", "Lac operon", "Genetic code"], a: 0, c: "dna", d: "E", why: "<b>Chargaff</b>." },
      { s: "Two antiparallel strands, 10 bp per turn.", o: ["Watson–Crick double helix", "Nucleosome", "Okazaki fragment", "Operon"], a: 0, c: "dna", d: "M", why: "<b>Double helix</b>." },
      { s: "DNA wrapped round a histone octamer.", o: ["Nucleosome", "Ribosome", "Operon", "Codon"], a: 0, c: "pack", d: "E", why: "<b>Nucleosome</b>." },
      { s: "Dense, inactive chromatin.", o: ["Heterochromatin", "Euchromatin", "Ribozyme", "Exon"], a: 0, c: "pack", d: "M", why: "<b>Heterochromatin</b>." },
      { s: "Heat-killed bacteria change live harmless ones.", o: ["Transformation (Griffith)", "Translation", "Transcription", "Splicing"], a: 0, c: "search", d: "E", why: "<b>Transformation</b>." },
      { s: "Only ³²P enters the host.", o: ["Hershey–Chase experiment", "Meselson–Stahl", "Miller's experiment", "Lac operon"], a: 0, c: "search", d: "M", why: "<b>Hershey–Chase</b>." },
      { s: "Each new DNA keeps one old strand.", o: ["Semi-conservative replication", "Conservative replication", "Transcription", "Splicing"], a: 0, c: "rep", d: "C", why: "<b>Semi-conservative</b>." },
      { s: "Short pieces joined by ligase.", o: ["Okazaki fragments (lagging strand)", "Exons", "Codons", "VNTRs"], a: 0, c: "rep", d: "M", why: "<b>Okazaki</b>." },
      { s: "Promoter, structural gene, terminator.", o: ["Transcription unit", "Operon only", "Nucleosome", "Codon"], a: 0, c: "trans", d: "E", why: "<b>Transcription unit</b>." },
      { s: "Introns cut out, exons joined.", o: ["Splicing", "Capping", "Charging", "Replication"], a: 0, c: "trans", d: "M", why: "<b>Splicing</b>." },
      { s: "UUA and CUU both mean leucine.", o: ["Degeneracy of the code", "Ambiguity", "Mutation", "Linkage"], a: 0, c: "code", d: "M", why: "<b>Degenerate</b>." },
      { s: "UAA, UAG, UGA.", o: ["Stop codons", "Start codons", "Anticodons", "Introns"], a: 0, c: "code", d: "C", why: "<b>Stop codons</b>." },
      { s: "Amino acid attached to tRNA using ATP.", o: ["Charging (aminoacylation)", "Splicing", "Capping", "Ligation"], a: 0, c: "transl", d: "E", why: "<b>Charging</b>." },
      { s: "Lactose frees the operator.", o: ["Induction of the lac operon", "Repression", "Replication", "Splicing"], a: 0, c: "reg", d: "M", why: "<b>Induction</b>." },
      { s: "About 1.4 million single-base differences mapped.", o: ["Human Genome Project (SNPs)", "Lac operon", "Okazaki fragments", "Griffith"], a: 0, c: "hgp", d: "C", why: "<b>HGP</b>." },
      { s: "Band pattern of VNTRs.", o: ["DNA fingerprinting", "Karyotyping", "Splicing", "Translation"], a: 0, c: "hgp", d: "E", why: "<b>Fingerprinting</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["A = T, G = C.", "Structure of DNA and Chargaff's rules", "dna"], ["Histone octamer.", "Packaging of DNA", "pack"], ["³²P phages.", "Search for the genetic material", "search"], ["¹⁵N to ¹⁴N.", "DNA replication", "rep"], ["UAA, UAG, UGA.", "Genetic code", "code"], ["i, z, y, a genes.", "Regulation of gene expression (lac operon)", "reg"]] }
    ],
    wrong: [
      { stmts: ["A–T has two H-bonds.", "G–C has three H-bonds.", "One helix turn is 34 nm.", "Strands are antiparallel."], a: 2, c: "dna", why: "One turn is <b>3.4 nm</b>." },
      { stmts: ["DNA polymerase works 5′ → 3′.", "Leading strand is continuous.", "Replication is conservative.", "Ligase joins Okazaki fragments."], a: 2, c: "rep", why: "Replication is <b>semi-conservative</b>." },
      { stmts: ["AUG is the start codon.", "There are 64 codons.", "The code is ambiguous.", "UGA is a stop codon."], a: 2, c: "code", why: "The code is <b>unambiguous</b>." }
    ],
    para: [
      { target: "Transcription", c: "trans", sents: ["A biology class watched an animation of a cell.", "An enzyme bound to the promoter and copied one strand of a gene into RNA.", "The lights were dimmed.", "The bell rang."], a: 1, why: "<b>Transcription</b>." },
      { target: "Translation", c: "transl", sents: ["A model ribosome sat on the table.", "tRNAs with matching anticodons brought amino acids that were joined into a chain.", "Students drew diagrams.", "Lunch was late."], a: 1, why: "<b>Translation</b>." },
      { target: "Human Genome Project and DNA fingerprinting", c: "hgp", sents: ["Police collected a hair from the scene.", "Its VNTR band pattern matched one suspect exactly.", "The station was noisy.", "A reporter waited outside."], a: 1, why: "<b>DNA fingerprinting</b>." }
    ],
    explain: [
      { s: "G–C-rich DNA separates at a higher temperature.", o: ["G–C has three hydrogen bonds", "G–C is heavier", "G–C has more sugar", "G–C is single-stranded"], a: 0, c: "dna", why: "<b>Three H-bonds</b>." },
      { s: "The lagging strand is made in pieces.", o: ["DNA polymerase works only 5′ → 3′", "It has no template", "Ligase is absent", "It is RNA"], a: 0, c: "rep", why: "<b>5′ → 3′ only</b>." },
      { s: "One amino acid can have several codons.", o: ["The code is degenerate", "The code is ambiguous", "Codons overlap", "tRNA is missing"], a: 0, c: "code", why: "<b>Degeneracy</b>." },
      { s: "Lac genes stay off in glucose.", o: ["Repressor binds the operator", "Lactose binds DNA", "No RNA polymerase exists", "Genes are deleted"], a: 0, c: "reg", why: "<b>Repressor on operator</b>." }
    ]
  }
});
