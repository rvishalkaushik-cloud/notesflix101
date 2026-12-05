/* Printable packs · Class XII Chemistry · Ch 9 Amines. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "9", subject: "Chemistry", title: "Amines",
...PR.num,
passMeta: "Free printable CBSE Class XII Chemistry Chapter 9 Amines pack for weak students: classification, basicity, Hofmann bromamide and Gabriel reactions, Hinsberg and carbylamine tests, diazonium salts, Sandmeyer and coupling reactions.",
topMeta: "Free printable CBSE Class XII Chemistry Amines pack for full marks: basicity order in water, why aniline is weaker, controlling bromination by acetylation, diazonium conversions, traps and HOTS questions with answer key.",
passCard: "For students who find Chemistry hard: about 4 pages. Preparations, tests, basicity and diazonium reactions as tables, solved questions (incl. a 5-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: basicity order, aniline reactions, diazonium conversions, Hinsberg test, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.chemPass,
  pages: 4,
  lead: "This chapter carries about <b>6 marks</b>. Learn <b>basicity reasons</b>, <b>Hofmann bromamide</b> and <b>Gabriel</b> reactions, the <b>Hinsberg and carbylamine tests</b>, and <b>diazonium</b> reactions.",
  topics: [
    { h: "Preparation", html: T(["Method", "Change"], [
        ["Reduction of nitro compounds", "C₆H₅NO₂ + Fe/HCl → C₆H₅NH₂"],
        ["Hofmann bromamide", "RCONH₂ + Br₂ + 4NaOH → RNH₂ (one carbon less)"],
        ["Gabriel phthalimide", "Gives pure 1° aliphatic amines (not aniline)"],
        ["Reduction of nitriles / amides", "LiAlH₄ → amines (same carbons)"]
      ]) },
    { h: "Basicity", html: T(["Comparison", "Reason"], [
        ["Aliphatic amines > NH₃", "+I effect of alkyl groups"],
        ["Aniline < NH₃", "Lone pair delocalised into ring (resonance)"],
        ["In water (methyl series)", "(CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃"],
        ["In water (ethyl series)", "(C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃"]
      ]) },
    { h: "Tests", html: T(["Test", "1°", "2°", "3°"], [
        ["Hinsberg (C₆H₅SO₂Cl)", "Product soluble in alkali", "Insoluble in alkali", "No reaction"],
        ["Carbylamine (CHCl₃ + alc. KOH)", "Foul-smelling isocyanide", "No", "No"]
      ]) },
    { h: "Diazonium salt reactions", html: T(["Reagent", "Product from C₆H₅N₂⁺Cl⁻"], [
        ["Made by", "Aniline + NaNO₂/HCl at 273–278 K"],
        ["CuCl/HCl, CuBr/HBr, CuCN (Sandmeyer)", "C₆H₅Cl, C₆H₅Br, C₆H₅CN"],
        ["KI", "C₆H₅I"],
        ["H₂O, warm", "Phenol"],
        ["H₃PO₂", "Benzene"],
        ["Phenol (alkaline)", "p-Hydroxyazobenzene (orange dye): coupling"]
      ]) }
  ],
  facts: [
    "Aniline with bromine water gives <b>2,4,6-tribromoaniline</b> (white ppt).",
    "To get mono-substitution, first <b>acetylate</b> (–NHCOCH₃ is less activating).",
    "Aniline does not undergo <b>Friedel–Crafts</b> (salt with AlCl₃).",
    "Aryl diazonium salts are stable only at <b>low temperature</b>; aliphatic ones are not.",
    "Direct nitration of aniline gives a large amount of <b>meta</b> product (anilinium ion)."
  ],
  solved: [
    { t: "Solved 1 · Basicity", m: 1, c: "Aniline and ethylamine.",
      q: "Why is aniline the weaker base?",
      a: ["The N lone pair is <b>delocalised into the ring</b> by resonance, so it is less available. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Hofmann", m: 2, c: "Ethanamide.",
      q: "Convert it to methanamine.",
      a: ["CH₃CONH₂ + Br₂ + 4NaOH → <b>CH₃NH₂</b> + Na₂CO₃ + 2NaBr + 2H₂O (Hofmann bromamide). <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Hinsberg", m: 3, c: "Ethanamine, N-ethylethanamine and N,N-diethylethanamine.",
      q: "How does Hinsberg's test distinguish them?",
      a: ["1°: sulphonamide <b>dissolves in alkali</b>. <span class=\"mk\">(1)</span>", "2°: sulphonamide <b>insoluble in alkali</b>. <span class=\"mk\">(1)</span>", "3°: <b>no reaction</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Diazonium salts (5 marks)", m: 5, c: "Benzenediazonium chloride.",
      q: "How is it prepared? Give its products with (a) CuCN (b) H₃PO₂ (c) warm water (d) phenol in alkali.",
      a: ["Aniline + NaNO₂ + HCl at <b>273–278 K</b> → C₆H₅N₂⁺Cl⁻. <span class=\"mk\">(1)</span>",
        "(a) <b>Benzonitrile</b> (Sandmeyer). <span class=\"mk\">(1)</span>",
        "(b) <b>Benzene</b>. <span class=\"mk\">(1)</span>",
        "(c) <b>Phenol</b> + N₂ + HCl. <span class=\"mk\">(1)</span>",
        "(d) <b>p-Hydroxyazobenzene</b> (orange dye, coupling). <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "Gabriel synthesis gives: (a) 1° aromatic amines (b) 1° aliphatic amines (c) 2° amines (d) 3° amines",
    "Carbylamine test is given by: (a) 1° amines (b) 2° amines (c) 3° amines (d) all",
    "Most basic in water: (a) (C₂H₅)₂NH (b) C₂H₅NH₂ (c) NH₃ (d) C₆H₅NH₂",
    "Aniline + bromine water gives: (a) o-bromoaniline (b) p-bromoaniline (c) 2,4,6-tribromoaniline (d) no reaction"
  ],
  practice: [
    { t: "P1 · Name", m: 1, c: "Write the IUPAC name of CH₃NHCH₃.", n: 1 },
    { t: "P2 · Gabriel", m: 2, c: "Why can Gabriel synthesis not be used to make aniline?", n: 2 },
    { t: "P3 · Acetylation", m: 2, c: "Why is aniline acetylated before nitration?", n: 2 },
    { t: "P4 · Order", m: 2, c: "Arrange aniline, NH₃ and CH₃NH₂ in increasing basicity.", n: 1 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Convert: (a) benzene to aniline (b) aniline to chlorobenzene (c) aniline to phenol (d) aniline to p-bromoaniline (e) ethanamide to methanamine.", n: 9 }
  ],
  key: [
    "<b>P1</b> <b>N-methylmethanamine</b>.",
    "<b>P2</b> Aryl halides do not undergo nucleophilic substitution with phthalimide anion.",
    "<b>P3</b> To reduce the ring's activation and protect –NH₂ from oxidation, so the para product forms.",
    "<b>P4</b> <b>aniline &lt; NH₃ &lt; CH₃NH₂</b>.",
    "<b>P5</b> (a) HNO₃/H₂SO₄, then Fe/HCl (b) NaNO₂/HCl, then CuCl (c) diazotise, warm water (d) acetylate, Br₂, hydrolyse (e) Br₂/NaOH.",
    "<b>MCQs</b> 1 (b) · 2 (a) · 3 (a) · 4 (c)"
  ]
},
top: {
  ...PR.chemTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 6 marks: basicity, tests, named reactions and diazonium conversions.",
  weights: [
    ["Basicity order and reasons", "★★★", "Ignoring solvation in water"],
    ["Diazonium conversions", "★★★", "Missing 273–278 K"],
    ["Hinsberg and carbylamine tests", "★★★", "Saying 2° amines give carbylamine"],
    ["Hofmann bromamide, Gabriel", "★★", "Not noting one carbon less"],
    ["Aniline: bromination, nitration, Friedel–Crafts", "★★", "Forgetting acetylation"]
  ],
  defs: [
    "<b>Hofmann bromamide degradation:</b> conversion of an amide to a primary amine with one carbon less using Br₂ and NaOH.",
    "<b>Gabriel phthalimide synthesis:</b> preparation of pure primary aliphatic amines from phthalimide.",
    "<b>Diazotisation:</b> conversion of a primary aromatic amine to a diazonium salt with NaNO₂ and HCl at 273–278 K.",
    "<b>Sandmeyer reaction:</b> replacement of –N₂⁺ by Cl, Br or CN using Cu(I) salts.",
    "<b>Coupling reaction:</b> diazonium salt with phenol or aniline gives coloured azo compounds."
  ],
  traps: [
    ["Aniline is a stronger base than NH₃.", "<b>False.</b>"],
    ["Gabriel synthesis can give aniline.", "<b>False.</b>"],
    ["2° amines give the carbylamine test.", "<b>False.</b> Only 1°."],
    ["Hofmann bromamide gives an amine with one carbon less.", "<b>True.</b>"],
    ["3° amines react with Hinsberg's reagent.", "<b>False.</b>"],
    ["Aniline undergoes Friedel–Crafts alkylation.", "<b>False.</b>"],
    ["Diazonium salts are prepared at 273–278 K.", "<b>True.</b>"],
    ["Direct nitration of aniline gives some meta product.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Why basicity order in water is not simply 3° > 2° > 1°", html: '<p>Three effects act together: <b>+I effect</b> (more alkyl groups, more basic), <b>solvation</b> of the ammonium ion by H-bonding (more N–H, better solvation), and <b>steric hindrance</b>. Their balance gives 2° > 1° > 3° for methyl amines.</p>' }
  ],
  bad: "Aniline is weak because it is aromatic.",
  good: "In aniline the N lone pair is <b>delocalised into the benzene ring</b> by resonance, so it is less available to accept a proton. The anilinium ion also loses this resonance, so protonation is less favourable.",
  keywords: "primary · secondary · tertiary amine · basicity · +I effect · solvation · resonance · Hofmann bromamide · Gabriel phthalimide · Hinsberg's reagent · carbylamine test · diazotisation · Sandmeyer reaction · coupling reaction · azo dye · acetylation.",
  hots: [
    { t: "H1 · Nitration", m: 2, c: "Direct nitration of aniline.",
      q: "Why is a large amount of m-nitroaniline formed?",
      a: ["In strong acid, aniline becomes <b>anilinium ion (–NH₃⁺)</b>, which is meta directing. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Stability", m: 2, c: "Aryl and alkyl diazonium salts.",
      q: "Why are aryl diazonium salts more stable?",
      a: ["The positive charge is <b>delocalised over the benzene ring</b> by resonance. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Order", m: 2, c: "(C₂H₅)₂NH, (C₂H₅)₃N, C₂H₅NH₂ in water.",
      q: "Arrange in decreasing basicity.",
      a: ["<b>(C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂</b>. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Explain Hinsberg's test with equations for 1°, 2° and 3° amines. Write the carbylamine reaction of aniline.", n: 9 },
    { t: "T2 · Hofmann", m: 2, c: "Convert propanamide to ethanamine.", n: 1 },
    { t: "T3 · MCQ", m: 1, c: "Does not give the carbylamine test: (a) (CH₃)₂NH (b) CH₃NH₂ (c) C₆H₅NH₂ (d) C₂H₅NH₂" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Aniline does not undergo Friedel–Crafts reaction. R: It forms a salt with AlCl₃, a Lewis acid. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Product", m: 1, c: "Give the product of warming benzenediazonium chloride with water.", n: 1 }
  ],
  key: [
    "<b>T1</b> 1°: C₆H₅SO₂NHR (alkali soluble); 2°: C₆H₅SO₂NR₂ (insoluble); 3°: none. C₆H₅NH₂ + CHCl₃ + 3KOH → C₆H₅NC + 3KCl + 3H₂O.",
    "<b>T2</b> CH₃CH₂CONH₂ + Br₂ + 4NaOH → <b>CH₃CH₂NH₂</b> + …",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> <b>Phenol</b>."
  ]
}
});
