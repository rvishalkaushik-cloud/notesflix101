/* Printable packs · Class XII Mathematics · Ch 13 Probability. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "13", subject: "Mathematics", title: "Probability",
...PR.num,
passMeta: "Free printable CBSE Class XII Maths Chapter 13 Probability pack for weak students: conditional probability, multiplication theorem, independent events, total probability, Bayes' theorem, random variables and mean, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Maths Probability pack for full marks: Bayes' theorem word problems, independence tests, probability distributions and mean, case-study style questions, traps and HOTS questions with answer key.",
passCard: "For students who find Maths hard: about 4 pages. Conditional probability, independence, total probability and Bayes' theorem as formula tables, solved questions (incl. a 5-mark Bayes problem), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: Bayes' theorem problems, independence tests, distributions and mean, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.mathPass,
  pages: 4,
  lead: "Probability carries about <b>8 marks</b>, often as a <b>case study</b> and a <b>Bayes' theorem</b> problem. Learn the four formulas and the Bayes table layout.",
  topics: [
    { h: "Core formulas", html: T(["Idea", "Formula"], [
        ["Conditional", "P(A|B) = P(A ∩ B)/P(B), P(B) ≠ 0"],
        ["Multiplication", "P(A ∩ B) = P(A) P(B|A)"],
        ["Independent", "P(A ∩ B) = P(A) P(B)"],
        ["Complement", "P(A′|B) = 1 − P(A|B)"]
      ]) },
    { h: "Total probability and Bayes", html: T(["Theorem", "Formula (E₁, …, Eₙ partition the sample space)"], [
        ["Total probability", "P(A) = Σ P(Eᵢ) P(A|Eᵢ)"],
        ["Bayes' theorem", "P(Eᵢ|A) = P(Eᵢ) P(A|Eᵢ) / Σ P(Eⱼ) P(A|Eⱼ)"]
      ]) },
    { h: "Bayes table layout", html: T(["Cause Eᵢ", "P(Eᵢ)", "P(A|Eᵢ)", "Product"], [
        ["Bag I", "1/2", "3/7", "3/14"],
        ["Bag II", "1/2", "5/11", "5/22"],
        ["Total", "", "", "P(A) = sum"]
      ]) + '\n  <p style="font-size:13px">Required probability = (product for the cause asked) ÷ (total).</p>' },
    { h: "Random variable", html: T(["Item", "Rule"], [
        ["Probability distribution", "Each P(xᵢ) ≥ 0 and ΣP(xᵢ) = 1"],
        ["Mean (expectation)", "E(X) = Σ xᵢ P(xᵢ)"]
      ]) }
  ],
  facts: [
    "<b>Mutually exclusive</b> (A ∩ B = φ) is <b>not</b> the same as <b>independent</b>.",
    "If A and B are independent, so are A and B′, A′ and B, A′ and B′.",
    "P(A|A) = 1; P(A|B) = 1 if B ⊂ A.",
    "P(A ∪ B) = P(A) + P(B) − P(A ∩ B).",
    "In Bayes problems, the causes must be <b>mutually exclusive and exhaustive</b>."
  ],
  solved: [
    { t: "Solved 1 · Conditional", m: 2, c: "P(A) = 0.8, P(B) = 0.5, P(B|A) = 0.4.",
      q: "Find P(A ∩ B) and P(A|B).",
      a: ["P(A ∩ B) = 0.8 × 0.4 = <b>0.32</b>. <span class=\"mk\">(1)</span>", "P(A|B) = 0.32/0.5 = <b>0.64</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Family", m: 2, c: "A family has two children. At least one is a boy.",
      q: "Find the probability that both are boys.",
      a: ["Sample space {BB, BG, GB, GG}; given 'at least one boy': {BB, BG, GB}. <span class=\"mk\">(1)</span>", "P = <b>1/3</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Independent", m: 3, c: "A and B are independent with P(A) = 0.3, P(B) = 0.6.",
      q: "Find P(A and not B) and P(A ∪ B).",
      a: ["P(A ∩ B′) = 0.3 × 0.4 = <b>0.12</b>. <span class=\"mk\">(1½)</span>", "P(A ∪ B) = 0.3 + 0.6 − 0.18 = <b>0.72</b>. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 4 · Bayes (5 marks)", m: 5, c: "Bag I has 3 red and 4 black balls; Bag II has 5 red and 6 black. A bag is chosen at random and a ball drawn is red.",
      q: "Find the probability that it came from Bag II.",
      a: ["E₁, E₂: Bag I, Bag II; P(E₁) = P(E₂) = 1/2. A: red. <span class=\"mk\">(1)</span>",
        "P(A|E₁) = 3/7, P(A|E₂) = 5/11. <span class=\"mk\">(1)</span>",
        "P(E₂|A) = (½ × 5/11) / (½ × 3/7 + ½ × 5/11) = (5/11)/(68/77). <span class=\"mk\">(2)</span>",
        "= <b>35/68</b>. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "P(A|A) = (a) 0 (b) 1 (c) P(A) (d) P(A)²",
    "A and B are independent if: (a) P(A ∩ B) = 0 (b) P(A ∩ B) = P(A)P(B) (c) P(A) = P(B) (d) A ⊂ B",
    "If B ⊂ A, P(A|B) = (a) 0 (b) 1 (c) P(A) (d) P(B)",
    "In a probability distribution, ΣP(xᵢ) = (a) 0 (b) 1 (c) mean (d) any value"
  ],
  practice: [
    { t: "P1 · Conditional", m: 2, c: "P(A) = 0.6, P(B) = 0.3, P(A ∩ B) = 0.2. Find P(A|B) and P(B|A).", n: 2 },
    { t: "P2 · Independent?", m: 2, c: "A die is thrown. A: number greater than 3; B: even number. Are A and B independent?", n: 3 },
    { t: "P3 · Distribution", m: 3, c: "Find the probability distribution and mean of the number of heads in two tosses of a coin.", n: 4 },
    { t: "P4 · Find k", m: 3, c: "X takes 0, 1, 2 with P = k, 2k, 3k. Find k and the mean of X.", n: 3 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Machines A, B, C make 50%, 30%, 20% of a factory's bolts; 2%, 3%, 4% of their output is defective. A bolt chosen is defective. Find the probability it was made by A.", n: 8 }
  ],
  key: [
    "<b>P1</b> P(A|B) = <b>2/3</b>; P(B|A) = <b>1/3</b>.",
    "<b>P2</b> P(A) = P(B) = 1/2; P(A ∩ B) = P({4, 6}) = 1/3 ≠ 1/4 ⇒ <b>not independent</b>.",
    "<b>P3</b> X = 0, 1, 2 with P = 1/4, 1/2, 1/4; <b>mean = 1</b>.",
    "<b>P4</b> 6k = 1 ⇒ <b>k = 1/6</b>; mean = 0 + 2/6 + 6/6 = <b>4/3</b>.",
    "<b>P5</b> P(D) = 0.010 + 0.009 + 0.008 = 0.027; P(A|D) = 0.010/0.027 = <b>10/27</b>.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.mathTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. Probability carries about 8 marks, often including a case study and a Bayes' theorem question.",
  weights: [
    ["Bayes' theorem word problems", "★★★", "Not defining events E₁, E₂, A"],
    ["Conditional probability and multiplication", "★★★", "Dividing by the wrong event"],
    ["Independent events", "★★★", "Confusing independent with mutually exclusive"],
    ["Distribution and mean", "★★", "Probabilities not adding to 1"],
    ["Case study (total probability)", "★★", "Forgetting a branch"]
  ],
  defs: [
    "<b>Conditional probability P(A|B):</b> the probability of A given that B has occurred.",
    "<b>Independent events:</b> events where the occurrence of one does not affect the probability of the other.",
    "<b>Partition:</b> events that are pairwise disjoint and whose union is the sample space.",
    "<b>Random variable:</b> a real-valued function on the sample space of an experiment.",
    "<b>Mean of X:</b> E(X) = Σ xᵢ pᵢ."
  ],
  traps: [
    ["Mutually exclusive events with non-zero probabilities are independent.", "<b>False.</b> P(A ∩ B) = 0 ≠ P(A)P(B)."],
    ["If A, B are independent, then A′ and B′ are independent.", "<b>True.</b>"],
    ["P(A|B) = P(B|A) always.", "<b>False.</b>"],
    ["P(A′|B) = 1 − P(A|B).", "<b>True.</b>"],
    ["Bayes' theorem finds the probability of a cause given the effect.", "<b>True.</b>"],
    ["A probability can be 1.2.", "<b>False.</b>"],
    ["E(X) must be one of the values of X.", "<b>False.</b>"],
    ["P(A ∩ B) = P(A) P(B|A).", "<b>True.</b>"]
  ],
  extra: [
    { h: "Bayes layout for full marks", html: '<p>1. Define the events in words (E₁: bag I chosen, …; A: ball is red).<br>2. Write P(E₁), P(E₂), … and P(A|E₁), P(A|E₂), ….<br>3. Write Bayes\' formula with symbols first.<br>4. Substitute and simplify.<br>5. Answer in a sentence.</p>' }
  ],
  bad: "P = 5/11.",
  good: "Let E₂: Bag II, A: red ball. P(E₂|A) = P(E₂)P(A|E₂) / [P(E₁)P(A|E₁) + P(E₂)P(A|E₂)] = (½ · 5/11)/(½ · 3/7 + ½ · 5/11) = <b>35/68</b>.",
  keywords: "conditional probability · multiplication theorem · independent events · mutually exclusive · partition · total probability · Bayes' theorem · prior · posterior · random variable · probability distribution · mean · expectation.",
  hots: [
    { t: "H1 · Insurance", m: 5, c: "An insurer covers 2000 scooter drivers, 4000 car drivers and 6000 truck drivers. Accident probabilities: 0.01, 0.03, 0.15. An insured person meets with an accident.",
      q: "Find the probability that the person is a scooter driver.",
      a: ["P(E₁) = 1/6, P(E₂) = 1/3, P(E₃) = 1/2. <span class=\"mk\">(1)</span>",
        "Products: 1/600, 6/600, 45/600; total 52/600. <span class=\"mk\">(3)</span>",
        "P(scooter | accident) = (1/600)/(52/600) = <b>1/52</b>. <span class=\"mk\">(1)</span>"] },
    { t: "H2 · Mean", m: 3, c: "A die is thrown twice. X = number of sixes.",
      q: "Find the mean of X.",
      a: ["P(0) = 25/36, P(1) = 10/36, P(2) = 1/36. <span class=\"mk\">(2)</span>", "E(X) = 10/36 + 2/36 = <b>1/3</b>. <span class=\"mk\">(1)</span>"] },
    { t: "H3 · Test", m: 2, c: "P(A) = 1/2, P(B) = 1/3, P(A ∩ B) = 1/6.",
      q: "Are A and B independent? Mutually exclusive?",
      a: ["P(A)P(B) = 1/6 = P(A ∩ B) ⇒ <b>independent</b>; P(A ∩ B) ≠ 0 ⇒ <b>not mutually exclusive</b>. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "A person speaks the truth 3 out of 4 times. He throws a die and reports a six. Find the probability that it is actually a six.", n: 8 },
    { t: "T2 · Distribution", m: 4, c: "Two cards are drawn without replacement from a pack of 52. Find the distribution and mean of the number of aces.", n: 6 },
    { t: "T3 · MCQ", m: 1, c: "A, B independent, P(A) = 0.4, P(B) = 0.5. P(A ∪ B) = (a) 0.9 (b) 0.7 (c) 0.2 (d) 0.1" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Two mutually exclusive events with non-zero probabilities are not independent. R: For them P(A ∩ B) = 0 ≠ P(A)P(B). (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Conditional", m: 2, c: "A coin is tossed three times. Find P(exactly two heads | at least one head).", n: 3 }
  ],
  key: [
    "<b>T1</b> (1/6 × 3/4)/(1/6 × 3/4 + 5/6 × 1/4) = (3/24)/(8/24) = <b>3/8</b>.",
    "<b>T2</b> P(0) = 188/221, P(1) = 32/221, P(2) = 1/221; <b>mean = 2/13</b>.",
    "<b>T3</b> 0.4 + 0.5 − 0.2 = 0.7 → (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> (3/8)/(7/8) = <b>3/7</b>."
  ]
}
});
