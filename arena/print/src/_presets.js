/* Shared wording for printable packs. Spread into a chapter file: ...PR.num (labels), and in pass/top: ...PR.numPass, ...PR.numTop */
const labelsNum = { solved: "Solved questions", practice: "Practice (try yourself, no answers given)", foot: "Original questions modelled on CBSE board and sample paper patterns (2015–2026).", passTitle: "Must-Do Concepts + Solved Questions", topTitle: "Precision, Traps, HOTS Questions", passMeta: "incl. long-answer questions", hotsSolved: "HOTS solved questions", hotsPractice: "HOTS practice set (answers in the key)", topMeta: "HOTS questions · traps · answer key" };
module.exports = {
  num: { labels: labelsNum },
  numPass: { method: "<b>How to attempt any numerical (3 steps):</b> ① Write the <b>formula or format</b> first. ② Show the <b>working</b> line by line. ③ Write the final answer with its <b>unit</b> (₹, %, times) and the narration for an entry." },
  numTop: {
    intro: "<b>Who this is for:</b> you can already solve the chapter. Full marks need three more things: <b>exact formats and formulas</b>, <b>no trap mistakes</b> in 1-mark questions, and <b>clean working</b> that earns step marks even if the final figure slips. This pack trains exactly those.",
    lengthNote: "Step marks are given for formula, working and the final figure, so always show working.",
    precisionH: "Presentation precision"
  },
  mathPass: { method: "<b>How to attempt any Maths question (3 steps):</b> ① Write the <b>formula or result</b> you are using. ② Show <b>every step</b>; marks are given step by step. ③ <b>Box the final answer</b> and check it (substitute back, check the sign or the domain)." },
  mathTop: {
    intro: "<b>Who this is for:</b> you can already solve the chapter. Full marks need three more things: <b>exact methods</b>, <b>no trap mistakes</b> in 1-mark and assertion–reason questions, and <b>clean step-wise working</b> that earns marks even if the last line slips. This pack trains exactly those.",
    lengthNote: "Board Maths has 1, 2, 3, 4 (case-based) and 5-mark questions; marks are given for each correct step.",
    precisionH: "Presentation precision",
    split: "<b>How marking schemes split Maths marks:</b> a 5-mark question is usually about 1 mark for setting up (formula, figure or equations), 3 marks for the main working and 1 mark for the final answer. A correct answer with no working earns little. Write the <b>formula</b>, the <b>substitution</b> and the <b>conclusion</b> in words (e.g. \"hence f is one-one\")."
  },
  physPass: { method: "<b>How to attempt any Physics question (3 steps):</b> ① Write the <b>formula or law</b> (with a labelled diagram for derivations and rays). ② <b>Substitute in SI units</b> and show the working. ③ Give the final answer with its <b>unit and direction</b>, and a one-line conclusion." },
  physTop: {
    intro: "<b>Who this is for:</b> you can already solve the chapter. Full marks need three more things: <b>complete derivations and diagrams</b>, <b>no trap mistakes</b> in 1-mark and assertion–reason questions, and <b>numericals with units</b> that earn step marks even if the last figure slips. This pack trains exactly those.",
    lengthNote: "Board Physics has 1, 2, 3, 4 (case-based) and 5-mark questions; 5-mark questions are usually a derivation plus a numerical.",
    precisionH: "Presentation precision",
    split: "<b>How marking schemes split Physics marks:</b> in a derivation, about 1 mark for the <b>labelled diagram</b>, most marks for the <b>key steps</b> and 1 mark for the <b>final expression</b>. In a numerical: formula ½–1, substitution 1, answer with unit ½–1. A missing unit or arrow on a diagram costs marks."
  },
  chemPass: { method: "<b>How to attempt any Chemistry question (3 steps):</b> ① Write the <b>formula, law or reaction name</b>. ② For numericals, <b>substitute with units</b>; for organic, write the <b>balanced equation with conditions</b> over the arrow. ③ Give the answer with its <b>unit</b>, or name the product clearly." },
  chemTop: {
    intro: "<b>Who this is for:</b> you can already solve the chapter. Full marks need three more things: <b>exact equations with conditions</b>, <b>no trap mistakes</b> in 1-mark and assertion–reason questions, and <b>numericals with units</b> that earn step marks even if the last figure slips. This pack trains exactly those.",
    lengthNote: "Board Chemistry has 1, 2, 3, 4 (case-based) and 5-mark questions; 5-mark questions are usually a numerical plus theory, or a set of conversions.",
    precisionH: "Presentation precision",
    split: "<b>How marking schemes split Chemistry marks:</b> in a numerical: formula ½–1, substitution 1, answer with unit ½–1. In an organic conversion or named reaction: about 1 mark per correct <b>equation with reagent and condition</b>; a missing condition (e.g. Pd/BaSO₄, 443 K, dry ether) can cost half a mark."
  },
  bioPass: { method: "<b>How to write any Biology answer (3 steps):</b> ① <b>Name</b> the term, process or organism exactly (with its scientific name). ② <b>Explain</b> in steps or points, using the key words. ③ Add a <b>neat labelled diagram or flow chart</b> wherever the question allows; labels carry marks." },
  bioTop: {
    intro: "<b>Who this is for:</b> you can already answer the chapter. Full marks need three more things: <b>exact terms and scientific names</b>, <b>no trap mistakes</b> in 1-mark and assertion–reason questions, and <b>labelled diagrams and flow charts</b> that earn marks on their own. This pack trains exactly those.",
    lengthNote: "Board Biology has 1, 2, 3, 4 (case-based) and 5-mark questions; 5-mark questions usually ask for a process with a labelled diagram.",
    precisionH: "Answer-writing precision",
    split: "<b>How marking schemes split Biology marks:</b> in a 5-mark answer, about 1–2 marks go to a <b>labelled diagram</b> (½ per correct label), the rest to the <b>steps or points</b>, ½–1 each. Scientific names must be underlined or in italics with the genus capitalised. In genetics crosses, show <b>parents, gametes, Punnett square and ratio</b>."
  },
  theory: { labels: { solved: "Solved questions", practice: "Practice (try yourself, no answers given)", foot: "Original questions modelled on CBSE board and sample paper patterns (2015–2026).", passTitle: "Must-Do Concepts + Solved Questions", topTitle: "Precision, Traps, HOTS Questions", passMeta: "incl. long-answer questions", hotsSolved: "HOTS solved questions", hotsPractice: "HOTS practice set (answers in the key)", topMeta: "HOTS questions · traps · answer key" } },
  theoryPass: { method: "<b>How to write any answer (3 steps):</b> ① <b>Name</b> the concept or term. ② <b>Explain</b> it in 1–2 lines with the key word. ③ Add an <b>example, diagram or case line</b> if the question allows." }
};
