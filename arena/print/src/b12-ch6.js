/* Printable packs · Class XII Biology · Ch 6 Evolution. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "6", subject: "Biology", title: "Evolution",
...PR.theory,
passMeta: "Free printable CBSE Class XII Biology Chapter 6 Evolution pack for weak students: origin of life, evidences of evolution, homologous and analogous organs, Darwin's natural selection, Hardy–Weinberg principle, adaptive radiation and human evolution.",
topMeta: "Free printable CBSE Class XII Biology Evolution pack for full marks: Hardy–Weinberg numericals, types of natural selection with graphs, divergent vs convergent evolution, industrial melanism, traps and HOTS questions with answer key.",
passCard: "For students who find Biology hard: about 4 pages. Evidences, theories, Hardy–Weinberg and human evolution as tables, solved questions (incl. a 5-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: Hardy–Weinberg numericals, selection graphs, divergent vs convergent evolution, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.bioPass,
  pages: 4,
  lead: "This chapter carries about <b>4 marks</b>. Learn <b>homologous vs analogous</b> organs, <b>natural selection</b>, the <b>Hardy–Weinberg</b> equation and <b>adaptive radiation</b>.",
  topics: [
    { h: "Evidences", html: T(["Evidence", "Example"], [
        ["Homologous organs (divergent evolution)", "Forelimbs of whale, bat, cheetah, human"],
        ["Analogous organs (convergent evolution)", "Wings of butterfly and bird; eye of octopus and mammal"],
        ["Industrial melanism", "Dark moths increased on sooty trees in England"],
        ["Fossils", "Show change over geological time"],
        ["Antibiotic / pesticide resistance", "Resistant forms selected in a short time"]
      ]) },
    { h: "Theories", html: T(["Theory", "Key idea"], [
        ["Miller's experiment", "CH₄, NH₃, H₂, water vapour + spark → amino acids"],
        ["Darwin", "Variation + overproduction + natural selection (fitness = reproductive fitness)"],
        ["Hugo de Vries", "Mutations cause large sudden changes (saltation)"]
      ]) },
    { h: "Hardy–Weinberg", html: T(["Item", "Formula / fact"], [
        ["Equation", "p² + 2pq + q² = 1, p + q = 1"],
        ["Meaning", "Allele frequencies stay constant without disturbing factors"],
        ["Factors that change it", "Gene flow, genetic drift, mutation, recombination, natural selection"]
      ]) },
    { h: "Selection and radiation", html: T(["Item", "Example / meaning"], [
        ["Stabilising selection", "Average form favoured"],
        ["Directional selection", "One extreme favoured"],
        ["Disruptive selection", "Both extremes favoured"],
        ["Adaptive radiation", "Darwin's finches; Australian marsupials"],
        ["Human brain size", "Homo habilis 650–800 cc; H. erectus ~900 cc; Neanderthal ~1400 cc"]
      ]) }
  ],
  facts: [
    "<b>Founder effect</b>: a small group starts a new population with different allele frequencies.",
    "Placental mammals and Australian marsupials show <b>convergent evolution</b>.",
    "Natural selection acts on <b>variation that is heritable</b>.",
    "Homologous organs: same <b>structure</b>, different function; analogous: same <b>function</b>, different structure.",
    "Genetic drift has the biggest effect in <b>small populations</b>."
  ],
  solved: [
    { t: "Solved 1 · Homologous", m: 1, c: "Evolution evidence.",
      q: "Give one example of homologous organs.",
      a: ["<b>Forelimbs of a whale, a bat and a human</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Industrial melanism", m: 2, c: "Peppered moths in England before and after industrialisation.",
      q: "Explain the change.",
      a: ["Soot darkened tree trunks; <b>dark moths were camouflaged</b> and escaped birds, so they increased: natural selection. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Hardy–Weinberg", m: 3, c: "In a population 16% are recessive (aa).",
      q: "Find p, q and the frequency of carriers.",
      a: ["q² = 0.16 ⇒ q = <b>0.4</b>. <span class=\"mk\">(1)</span>", "p = <b>0.6</b>. <span class=\"mk\">(1)</span>", "Carriers 2pq = 2 × 0.6 × 0.4 = <b>0.48</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Hardy–Weinberg (5 marks)", m: 5, c: "Genetic equilibrium.",
      q: "State the Hardy–Weinberg principle and write its equation. Explain any four factors that disturb it.",
      a: ["Allele and genotype frequencies in a population remain <b>constant</b> from generation to generation. <span class=\"mk\">(1)</span>",
        "<b>p² + 2pq + q² = 1</b> (p, q = allele frequencies). <span class=\"mk\">(1)</span>",
        "Gene flow (migration) and <b>genetic drift</b> (chance changes, e.g. founder effect). <span class=\"mk\">(1½)</span>",
        "<b>Mutation</b> and <b>natural selection</b> (also recombination). <span class=\"mk\">(1½)</span>"] }
  ],
  mcq: [
    "Miller's experiment used: (a) CH₄, NH₃, H₂, H₂O (b) CO₂, O₂ (c) N₂, O₂ (d) H₂S only",
    "Analogous organs show: (a) divergent evolution (b) convergent evolution (c) no evolution (d) mutation",
    "Darwin's finches are an example of: (a) convergent evolution (b) adaptive radiation (c) mutation (d) genetic drift",
    "Brain capacity of Homo erectus: (a) 650 cc (b) 900 cc (c) 1400 cc (d) 400 cc"
  ],
  practice: [
    { t: "P1 · Convergent", m: 1, c: "Define convergent evolution with an example.", n: 2 },
    { t: "P2 · Hardy–Weinberg", m: 2, c: "If q² = 0.09, find p and the carrier frequency.", n: 2 },
    { t: "P3 · Founder effect", m: 2, c: "What is the founder effect?", n: 2 },
    { t: "P4 · Saltation", m: 1, c: "What did Hugo de Vries mean by saltation?", n: 1 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Explain Darwin's theory of natural selection. Draw and explain stabilising, directional and disruptive selection.", n: 9 }
  ],
  key: [
    "<b>P1</b> Different structures evolving for the same function, e.g. wings of butterfly and bird.",
    "<b>P2</b> q = 0.3 ⇒ <b>p = 0.7</b>; 2pq = <b>0.42</b>.",
    "<b>P3</b> A small group founding a new population has allele frequencies different from the original.",
    "<b>P4</b> A single large mutation causing speciation.",
    "<b>P5</b> Variation, overproduction, struggle, survival of the fittest. Graphs: peak narrows at mean / shifts one way / splits into two peaks.",
    "<b>MCQs</b> 1 (a) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.bioTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. Evolution carries about 4 marks: evidences, Hardy–Weinberg, natural selection and adaptive radiation.",
  weights: [
    ["Homologous vs analogous", "★★★", "Swapping divergent and convergent"],
    ["Hardy–Weinberg numericals", "★★★", "Taking p² for the recessive"],
    ["Types of natural selection (graphs)", "★★★", "Unlabelled graphs"],
    ["Adaptive radiation", "★★", "No named example"],
    ["Human evolution", "★★", "Wrong brain sizes"]
  ],
  defs: [
    "<b>Homologous organs:</b> organs with the same basic structure and origin but different functions.",
    "<b>Analogous organs:</b> organs with similar function but different structure and origin.",
    "<b>Adaptive radiation:</b> evolution of different species from one ancestor, spreading into different habitats.",
    "<b>Genetic drift:</b> random change in allele frequency by chance, strongest in small populations.",
    "<b>Natural selection:</b> differential survival and reproduction of individuals with favourable heritable variations."
  ],
  traps: [
    ["Wings of butterfly and bird are homologous.", "<b>False.</b> Analogous."],
    ["Homologous organs show divergent evolution.", "<b>True.</b>"],
    ["Hardy–Weinberg equilibrium holds in all natural populations.", "<b>False.</b>"],
    ["Antibiotic resistance is evolution by natural selection.", "<b>True.</b>"],
    ["Genetic drift is strongest in large populations.", "<b>False.</b>"],
    ["Darwin's fitness means reproductive fitness.", "<b>True.</b>"],
    ["Homo habilis had a larger brain than H. erectus.", "<b>False.</b>"],
    ["Miller's experiment supported chemical evolution.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Selection graphs", html: '<p>Draw a bell curve (number of individuals vs trait). <b>Stabilising:</b> curve gets taller and narrower at the mean. <b>Directional:</b> peak shifts to one side. <b>Disruptive:</b> two peaks at the extremes. Label axes and show the original curve dotted.</p>' }
  ],
  bad: "Industrial melanism happened because moths turned dark to hide.",
  good: "Dark moths were <b>already present</b> as variants. On soot-darkened trunks they were <b>camouflaged</b>, escaped predation and left more offspring, so their frequency rose: <b>natural selection</b> of an existing variation.",
  keywords: "chemical evolution · Miller's experiment · homologous organs · analogous organs · divergent evolution · convergent evolution · industrial melanism · natural selection · fitness · saltation · Hardy–Weinberg · gene flow · genetic drift · founder effect · stabilising · directional · disruptive selection · adaptive radiation.",
  hots: [
    { t: "H1 · Antibiotics", m: 2, c: "A bacterium becomes resistant to an antibiotic after years of use.",
      q: "Explain in evolutionary terms.",
      a: ["A few bacteria had <b>resistance mutations</b>; the antibiotic killed the rest; resistant ones multiplied: <b>natural selection</b> in action. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Marsupials", m: 2, c: "Australian marsupial mole and placental mole look alike.",
      q: "What kind of evolution is this?",
      a: ["<b>Convergent evolution</b>: unrelated groups evolve similar forms in similar habitats. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Drift", m: 2, c: "An earthquake leaves a small group of a large population on an island.",
      q: "How may their allele frequencies change?",
      a: ["By chance alone (<b>founder effect / genetic drift</b>); in a small group the change can be large. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Explain four evidences of evolution with one example each: homologous organs, analogous organs, fossils and industrial melanism.", n: 9 },
    { t: "T2 · Frequencies", m: 2, c: "The dominant allele frequency is 0.8. Find the frequencies of AA, Aa and aa.", n: 2 },
    { t: "T3 · MCQ", m: 1, c: "Wings of a butterfly and a bird are: (a) analogous (b) homologous (c) vestigial (d) rudimentary" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Dark moths increased in industrial England. R: They were camouflaged on soot-covered trunks and escaped predators. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Experiment", m: 1, c: "Name the experiment that supported chemical evolution.", n: 1 }
  ],
  key: [
    "<b>T1</b> Forelimbs of mammals; wings of insect and bird; fossil sequences; peppered moth.",
    "<b>T2</b> AA = <b>0.64</b>, Aa = <b>0.32</b>, aa = <b>0.04</b>.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> <b>Miller's (Urey–Miller) experiment</b>."
  ]
}
});
