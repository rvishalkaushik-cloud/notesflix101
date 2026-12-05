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
  theory: { labels: { solved: "Solved questions", practice: "Practice (try yourself, no answers given)", foot: "Original questions modelled on CBSE board and sample paper patterns (2015–2026).", passTitle: "Must-Do Concepts + Solved Questions", topTitle: "Precision, Traps, HOTS Questions", passMeta: "incl. long-answer questions", hotsSolved: "HOTS solved questions", hotsPractice: "HOTS practice set (answers in the key)", topMeta: "HOTS questions · traps · answer key" } },
  theoryPass: { method: "<b>How to write any answer (3 steps):</b> ① <b>Name</b> the concept or term. ② <b>Explain</b> it in 1–2 lines with the key word. ③ Add an <b>example, diagram or case line</b> if the question allows." }
};
