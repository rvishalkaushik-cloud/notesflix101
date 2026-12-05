/* Revision Arena · Class XII Mathematics · Chapter 13 · Probability (rationalised: no variance, no binomial distribution). Original examples; every probability recomputed. */
NFArena.register({
  id: "m12-ch13", cls: "XII", subject: "Mathematics", unit: "Chapter", num: "13",
  title: "Probability",
  tagline: "Conditional probability, multiplication theorem, independent events, total probability, Bayes' theorem and the mean of a random variable.",
  notesLink: "../#m12-ch13",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Maths hard: about 4 pages. Conditional probability, independence, total probability and Bayes' theorem as formula tables, solved questions (incl. a 5-mark Bayes problem), MCQs and practice. Free to view, print and download as PDF.", url:"print/m12-ch13-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: Bayes' theorem problems, independence tests, distributions and mean, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/m12-ch13-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    cond: { n: "Conditional probability", s: "cond" },
    mult: { n: "Multiplication theorem", s: "cond" },
    indep: { n: "Independent events", s: "indep" },
    total: { n: "Theorem of total probability", s: "bayes" },
    bayes: { n: "Bayes' theorem", s: "bayes" },
    rv: { n: "Random variable and its distribution", s: "rv" },
    mean: { n: "Mean (expectation) of a random variable", s: "rv" }
  },
  overview: {
    text: "<b>Conditional probability</b> P(A|B) is the chance of A when we know B has happened: P(A|B) = P(A ∩ B)/P(B). It gives the <b>multiplication theorem</b> P(A ∩ B) = P(B) P(A|B). Events are <b>independent</b> if P(A ∩ B) = P(A) P(B). When an outcome can come from several causes, the <b>total probability</b> theorem adds the routes and <b>Bayes' theorem</b> reverses them. A <b>random variable</b> gives a number to each outcome; its <b>mean</b> is Σ x P(x).",
    points: [
      "P(A|B) = P(A ∩ B)/P(B), P(B) ≠ 0; P(A′|B) = 1 − P(A|B).",
      "Independent: P(A ∩ B) = P(A)P(B); then A′ and B′ are also independent.",
      "Bayes: P(Eᵢ|A) = P(Eᵢ)P(A|Eᵢ) / Σ P(Eⱼ)P(A|Eⱼ).",
      "Mean of X: μ = Σ xᵢ pᵢ, with Σ pᵢ = 1."
    ],
    map: {
      center: "Probability",
      branches: [
        { t: "Conditional", c: ["P(A ∩ B)/P(B)", "Reduced sample space", "P(A′|B) = 1 − P(A|B)"] },
        { t: "Multiplication", c: ["P(A)P(B|A)", "Without replacement"] },
        { t: "Independent", c: ["P(A)P(B)", "Not same as mutually exclusive"] },
        { t: "Bayes", c: ["Partition E₁, E₂…", "Total probability", "Reverse question"] },
        { t: "Random variable", c: ["Distribution table", "Σp = 1", "Mean Σxp"] }
      ]
    }
  },
  sections: [
    {
      id: "cond", title: "Conditional probability", sub: "When we already know something", icon: "🔍", color: "#2F6BFF",
      quick: [
        "<b>P(A|B) = P(A ∩ B)/P(B)</b>, provided P(B) ≠ 0.",
        "Think of B as the new, <b>reduced sample space</b>. A die shows more than 3 (4, 5, 6); P(even | > 3) = 2/3.",
        "Two coins: P(both heads | at least one head) = (1/4)/(3/4) = 1/3.",
        "Properties: P(S|F) = 1; P(A′|B) = 1 − P(A|B); P((A ∪ B)|F) = P(A|F) + P(B|F) − P((A ∩ B)|F).",
        "<b>Multiplication theorem</b>: P(A ∩ B) = P(A) P(B|A) = P(B) P(A|B).",
        "Without replacement: 5 red, 3 black balls; P(both red) = (5/8)(4/7) = 5/14."
      ],
      cards: [
        { t: "Worked: from numbers", tag: "numerical", b: "<p>P(A) = 0.6, P(B) = 0.5, P(A ∩ B) = 0.3: P(A|B) = 0.3/0.5 = <b>0.6</b>; P(B|A) = 0.3/0.6 = <b>0.5</b>.</p>" },
        { t: "Bar hook", tag: "hook", b: "<p><b>“Read the bar as ‘given’; divide by the given.”</b></p>" }
      ],
      exam: ["Write the formula before substituting.", "Name the events in words."]
    },
    {
      id: "indep", title: "Independent events", sub: "One does not affect the other", icon: "🪙", color: "#12B5A6",
      quick: [
        "A and B are <b>independent</b> if P(A ∩ B) = P(A) P(B), i.e. P(A|B) = P(A).",
        "With P(A) = 0.6, P(B) = 0.5, P(A ∩ B) = 0.3: 0.6 × 0.5 = 0.3, so A and B are independent.",
        "If A, B are independent, so are A and B′, A′ and B, A′ and B′.",
        "P(neither) = P(A′)P(B′); P(at least one) = 1 − P(A′)P(B′).",
        "P(A) = 1/2, P(B) = 1/3 independent: P(A ∪ B) = 1/2 + 1/3 − 1/6 = 2/3; P(neither) = 1/3.",
        "<b>Mutually exclusive ≠ independent</b>: if P(A), P(B) > 0 and A ∩ B = ∅, then P(A ∩ B) = 0 ≠ P(A)P(B)."
      ],
      cards: [
        { t: "Worked: at least one", tag: "numerical", b: "<p>Two archers hit with probabilities 0.7 and 0.6 independently. P(at least one hit) = 1 − (0.3)(0.4) = <b>0.88</b>.</p>" }
      ],
      exam: ["Show P(A)P(B) = P(A ∩ B) to prove independence.", "Use 1 − P(none) for ‘at least one’."]
    },
    {
      id: "bayes", title: "Total probability and Bayes' theorem", sub: "Many causes, one result", icon: "🌳", color: "#FF8A1F",
      quick: [
        "E₁, E₂, …, Eₙ form a <b>partition</b>: mutually exclusive, exhaustive, each with P > 0.",
        "<b>Total probability</b>: P(A) = Σ P(Eᵢ) P(A|Eᵢ).",
        "<b>Bayes' theorem</b>: P(Eᵢ|A) = P(Eᵢ) P(A|Eᵢ) / Σ P(Eⱼ) P(A|Eⱼ).",
        "Machines: A makes 60% (2% defective), B makes 40% (5% defective). P(defective) = 0.012 + 0.020 = 0.032; P(A | defective) = 0.012/0.032 = 3/8.",
        "Bags: Bag I (3 red, 2 black), Bag II (2 red, 3 black), chosen by a coin. P(Bag I | red) = (1/2 × 3/5)/(1/2 × 3/5 + 1/2 × 2/5) = 3/5.",
        "Draw a <b>tree diagram</b>: first branches are the causes Eᵢ, second branches the result A."
      ],
      cards: [
        { t: "Worked: test result", tag: "numerical", b: "<p>1% of people have a condition. A test is positive for 90% of them and for 5% of others. P(+) = 0.009 + 0.0495 = 0.0585; P(condition | +) = 0.009/0.0585 = <b>2/13 ≈ 0.15</b>.</p>" },
        { t: "Bayes hook", tag: "hook", b: "<p><b>“Path you want ÷ all paths to the result.”</b></p>" }
      ],
      exam: ["Define E₁, E₂ and A in words.", "Show the total probability as the denominator."]
    },
    {
      id: "rv", title: "Random variables and their mean", sub: "Numbers from outcomes", icon: "🎲", color: "#7B4DFF",
      quick: [
        "A <b>random variable</b> X assigns a real number to each outcome of an experiment.",
        "<b>Probability distribution</b>: list of values xᵢ with probabilities pᵢ, each pᵢ ≥ 0 and <b>Σ pᵢ = 1</b>.",
        "Heads in two tosses: X = 0, 1, 2 with P = 1/4, 1/2, 1/4.",
        "<b>Mean (expectation)</b>: μ = E(X) = Σ xᵢ pᵢ. For the two tosses, μ = 0 + 1/2 + 2/4 = 1.",
        "Fair die: E(X) = (1 + 2 + … + 6)/6 = 3.5.",
        "If P(X = 0, 1, 2, 3) = k, 2k, 3k, 4k, then 10k = 1 ⇒ k = 1/10 and E(X) = (0 + 2 + 6 + 12)/10 = 2."
      ],
      cards: [
        { t: "Worked: a fair game?", tag: "numerical", b: "<p>Win ₹10 with probability 1/4, lose ₹2 with probability 3/4. E(X) = 10(1/4) − 2(3/4) = 2.5 − 1.5 = <b>₹1</b> per game.</p>" }
      ],
      exam: ["Make a table of x and P(x).", "Check Σp = 1 before finding the mean."]
    }
  ],
  flashcards: [
    { k: "Formula", c: "cond", q: "P(A|B) = ?", a: "P(A ∩ B)/P(B), P(B) ≠ 0." },
    { k: "Property", c: "cond", q: "P(A′|B) = ?", a: "1 − P(A|B)." },
    { k: "Example", c: "cond", q: "P(both heads | at least one head) for two coins?", a: "1/3." },
    { k: "Example", c: "cond", q: "P(even | die shows more than 3)?", a: "2/3." },
    { k: "Theorem", c: "mult", q: "Multiplication theorem?", a: "P(A ∩ B) = P(A) P(B|A)." },
    { k: "Example", c: "mult", q: "Two aces without replacement?", a: "(4/52)(3/51) = 1/221." },
    { k: "Test", c: "indep", q: "A, B independent if…", a: "P(A ∩ B) = P(A) P(B)." },
    { k: "Rule", c: "indep", q: "P(at least one of independent A, B)?", a: "1 − P(A′)P(B′)." },
    { k: "Trap", c: "indep", q: "Are mutually exclusive events (non-zero P) independent?", a: "No." },
    { k: "Definition", c: "total", q: "Partition of S?", a: "Mutually exclusive, exhaustive events with P > 0." },
    { k: "Theorem", c: "total", q: "Total probability?", a: "P(A) = Σ P(Eᵢ)P(A|Eᵢ)." },
    { k: "Theorem", c: "bayes", q: "Bayes' theorem?", a: "P(Eᵢ|A) = P(Eᵢ)P(A|Eᵢ)/Σ P(Eⱼ)P(A|Eⱼ)." },
    { k: "Example", c: "bayes", q: "Machines 60%/40%, defects 2%/5%: P(A | defective)?", a: "3/8." },
    { k: "Definition", c: "rv", q: "Random variable?", a: "A real-valued function on the sample space." },
    { k: "Rule", c: "rv", q: "Sum of probabilities in a distribution?", a: "1." },
    { k: "Formula", c: "mean", q: "Mean of X?", a: "Σ xᵢ pᵢ." },
    { k: "Example", c: "mean", q: "Mean of a fair die?", a: "3.5." },
    { k: "Example", c: "mean", q: "Mean number of heads in two tosses?", a: "1." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Club and choir",
      text: "<p>In a school, P(a student is in the maths club) = 0.6, P(in the choir) = 0.5 and P(in both) = 0.3.</p>",
      qs: [
        { q: "Find P(maths club | choir) and P(choir | maths club).", m: 2, type: "Conditional", c: "cond", hint: "Divide by the given.", points: [{ p: "P(M|C) = 0.3/0.5 = 0.6", m: 1, k: ["0.6"] }, { p: "P(C|M) = 0.3/0.6 = 0.5", m: 1, k: ["0.5"] }], structure: ["Two values."], model: "<p>P(M|C) = 0.3/0.5 = <b>0.6</b>; P(C|M) = 0.3/0.6 = <b>0.5</b>.</p>" },
        { q: "Are the two events independent?", m: 1, type: "Independence", c: "indep", hint: "0.6 × 0.5.", points: [{ p: "0.6 × 0.5 = 0.3 = P(both) ⇒ independent", m: 1, k: ["independent", "0.3"] }], structure: ["One line."], model: "<p>P(M)P(C) = 0.3 = P(M ∩ C), so they are <b>independent</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Two archers",
      text: "<p>Two archers shoot at a target independently. They hit with probabilities 0.7 and 0.6.</p>",
      qs: [
        { q: "Find the probability that both hit and that neither hits.", m: 2, type: "Independent", c: "indep", hint: "Multiply.", points: [{ p: "Both: 0.7 × 0.6 = 0.42", m: 1, k: ["0.42"] }, { p: "Neither: 0.3 × 0.4 = 0.12", m: 1, k: ["0.12"] }], structure: ["Two products."], model: "<p>Both: 0.7 × 0.6 = <b>0.42</b>. Neither: 0.3 × 0.4 = <b>0.12</b>.</p>" },
        { q: "Find the probability that the target is hit.", m: 1, type: "At least one", c: "indep", hint: "1 − neither.", points: [{ p: "1 − 0.12 = 0.88", m: 1, k: ["0.88"] }], structure: ["One line."], model: "<p>P(hit) = 1 − 0.12 = <b>0.88</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Two machines",
      text: "<p>Machine A makes 60% of a factory's bolts and machine B makes 40%. 2% of A's bolts and 5% of B's bolts are defective. A bolt is picked at random.</p>",
      qs: [
        { q: "Find the probability that it is defective.", m: 2, type: "Total probability", c: "total", hint: "Add both routes.", points: [{ p: "0.6 × 0.02 + 0.4 × 0.05", m: 1, k: ["0.012", "0.02"] }, { p: "= 0.032", m: 1, k: ["0.032"] }], structure: ["Routes, sum."], model: "<p>P(D) = P(A)P(D|A) + P(B)P(D|B) = 0.012 + 0.020 = <b>0.032</b>.</p>" },
        { q: "A defective bolt is found. Find the probability it came from machine B.", m: 2, type: "Bayes", c: "bayes", hint: "B's path ÷ total.", points: [{ p: "P(B|D) = 0.020/0.032", m: 1, k: ["0.020/0.032", "0.02/0.032"] }, { p: "= 5/8", m: 1, k: ["5/8"] }], structure: ["Formula, value."], model: "<p>P(B|D) = 0.4 × 0.05 / 0.032 = 0.020/0.032 = <b>5/8</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "A game at the fair",
      text: "<p>At a fair stall you win ₹10 with probability 1/4 and lose ₹2 otherwise.</p>",
      qs: [
        { q: "Write the probability distribution of your gain X.", m: 1, type: "Distribution", c: "rv", hint: "Two values.", points: [{ p: "X = 10 with 1/4; X = −2 with 3/4", m: 1, k: ["1/4", "3/4", "−2", "-2"] }], structure: ["Table."], model: "<p>X: 10, −2; P(X): <b>1/4, 3/4</b>.</p>" },
        { q: "Find the mean gain per game and interpret it.", m: 2, type: "Mean", c: "mean", hint: "Σxp.", points: [{ p: "E(X) = 10/4 − 6/4 = ₹1", m: 1, k: ["₹1", "1"] }, { p: "On average you gain ₹1 per game", m: 1, k: ["average", "gain"] }], structure: ["Mean, meaning."], model: "<p>E(X) = 10(1/4) + (−2)(3/4) = 2.5 − 1.5 = <b>₹1</b>. Over many games, a player gains about <b>₹1 per game</b> on average.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "A screening test",
      text: "<p>1% of a town's people have a certain condition. A screening test is positive for 90% of people with the condition and for 5% of people without it.</p>",
      qs: [
        { q: "Find the probability that a randomly chosen person tests positive.", m: 2, type: "Total probability", c: "total", hint: "Two routes.", points: [{ p: "0.01 × 0.9 + 0.99 × 0.05", m: 1, k: ["0.009", "0.0495"] }, { p: "= 0.0585", m: 1, k: ["0.0585"] }], structure: ["Routes, sum."], model: "<p>P(+) = 0.01 × 0.9 + 0.99 × 0.05 = 0.009 + 0.0495 = <b>0.0585</b>.</p>" },
        { q: "A person tests positive. Find the probability that they have the condition, and comment.", m: 3, type: "Bayes", c: "bayes", hint: "0.009/0.0585.", points: [{ p: "P(C|+) = 0.009/0.0585", m: 1, k: ["0.009/0.0585"] }, { p: "= 2/13 ≈ 0.15", m: 1, k: ["2/13", "0.15"] }, { p: "Most positives are false alarms because the condition is rare; a second test is needed", m: 1, k: ["rare", "false", "second test"] }], structure: ["Bayes, value, comment."], model: "<p>P(C|+) = 0.009/0.0585 = 90/585 = <b>2/13 ≈ 0.15</b>.</p><p>Only about 15% of positives have the condition. Because it is <b>rare</b>, most positives come from the large healthy group, so a <b>confirmatory test</b> is needed.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "cond", q: "If P(A ∩ B) = 0.2 and P(B) = 0.5, then P(A|B) =", o: ["0.4", "0.1", "0.7", "2.5"], a: 0, hint: "0.2/0.5.", why: "<b>0.4</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "indep", q: "If A and B are independent with P(A) = 0.4 and P(B) = 0.5, then P(A ∩ B) =", o: ["0.2", "0.9", "0.1", "0.45"], a: 0, hint: "Multiply.", why: "<b>0.2</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "mean", q: "The mean of the number on a fair die is:", o: ["3.5", "3", "6", "21"], a: 0, hint: "21/6.", why: "<b>3.5</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "cond", q: "Two coins are tossed. P(both heads | at least one head) =", o: ["1/3", "1/2", "1/4", "3/4"], a: 0, hint: "(1/4)/(3/4).", why: "<b>1/3</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "mult", q: "Two cards are drawn without replacement from 52. P(both aces) =", o: ["1/221", "1/169", "1/13", "4/663"], a: 0, hint: "(4/52)(3/51).", why: "12/2652 = <b>1/221</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "rv", q: "If P(X = 0, 1, 2, 3) = k, 2k, 3k, 4k, then k =", o: ["1/10", "1/4", "1/6", "1"], a: 0, hint: "Sum = 1.", why: "<b>1/10</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "bayes", q: "Bag I has 3 red, 2 black; Bag II has 2 red, 3 black. A bag is chosen by tossing a coin and a red ball is drawn. P(Bag I | red) =", o: ["3/5", "1/2", "2/5", "3/10"], a: 0, hint: "(3/10)/(1/2).", why: "<b>3/5</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "indep", q: "If A, B are independent with P(A) = 1/2 and P(B) = 1/3, then P(A ∪ B) =", o: ["2/3", "5/6", "1/6", "1/3"], a: 0, hint: "1/2 + 1/3 − 1/6.", why: "<b>2/3</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "indep", q: "Two mutually exclusive events with non-zero probabilities are independent.", r: "For mutually exclusive events, P(A ∩ B) = 0.", a: 3, hint: "0 ≠ P(A)P(B).", why: "A is false; R is true." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "cond", q: "P(A′|B) = 1 − P(A|B).", r: "A and A′ are complementary events within the reduced sample space B.", a: 0, hint: "Property.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "mean", q: "The mean of a random variable must be one of its values.", r: "The mean is Σ xᵢ pᵢ.", a: 3, hint: "Die: 3.5.", why: "A is false (a die's mean is 3.5); R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "rv", q: "In any probability distribution, Σ pᵢ = 1.", a: true, hint: "Total.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "cond", q: "P(A|B) is always equal to P(B|A).", a: false, hint: "Different denominators.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "indep", q: "If A and B are independent, then A′ and B′ are also independent.", a: true, hint: "Standard result.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "cond", q: "Match the term with its formula.", pairs: [["Conditional probability", "P(A ∩ B)/P(B)"], ["Multiplication theorem", "P(A)P(B|A)"], ["Independence", "P(A ∩ B) = P(A)P(B)"], ["Mean of X", "Σ xᵢ pᵢ"]], hint: "Standard results.", why: "Definitions." },
    { id: "q16", t: "match", d: "M", m: 4, c: "indep", q: "Two independent archers hit with 0.7 and 0.6. Match.", pairs: [["Both hit", "0.42"], ["Neither hits", "0.12"], ["At least one hits", "0.88"], ["Only the first hits", "0.28"]], hint: "0.7 × 0.4 for only the first.", why: "Multiply the right factors." },
    { id: "q17", t: "match", d: "M", m: 4, c: "bayes", q: "Machines A (60%, 2% defective) and B (40%, 5% defective). Match.", pairs: [["P(defective)", "0.032"], ["P(A | defective)", "3/8"], ["P(B | defective)", "5/8"], ["P(defective and from A)", "0.012"]], hint: "Tree diagram.", why: "Total probability and Bayes." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "cond", q: "P(A|B) = P(A ∩ B) ÷ ______.", acc: ["p(b)", "P(B)"], hint: "Given event.", why: "<b>P(B)</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "mean", q: "The mean number of heads in two tosses of a fair coin is ______.", acc: ["1"], hint: "0 × 1/4 + 1 × 1/2 + 2 × 1/4.", why: "<b>1</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "mult", q: "From 5 red and 3 black balls, two are drawn without replacement. P(both red) = ______.", acc: ["5/14"], hint: "(5/8)(4/7).", why: "<b>5/14</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "mean", q: "If P(X = 0, 1, 2, 3) = 0.1, 0.2, 0.3, 0.4, then E(X) = ______.", acc: ["2"], hint: "0.2 + 0.6 + 1.2.", why: "<b>2</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "bayes", q: "Which theorem finds the probability of a cause given the result?", acc: ["bayes", "bayes' theorem", "bayes theorem"], hint: "Reverse probability.", why: "<b>Bayes' theorem</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "cond", q: "A die shows a number greater than 3. Probability it is even?", acc: ["2/3"], hint: "4, 5, 6.", why: "<b>2/3</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "indep", q: "P(A) = 0.6, P(B) = 0.5 and P(A ∩ B) = 0.3. Find P(A|B), P(A ∪ B) and check whether A and B are independent.", hint: "Formulas.", why: "", points: [{ p: "P(A|B) = 0.3/0.5 = 0.6", m: 1, k: ["0.6"] }, { p: "P(A ∪ B) = 0.6 + 0.5 − 0.3 = 0.8", m: 1, k: ["0.8"] }, { p: "P(A)P(B) = 0.3 = P(A ∩ B) ⇒ independent", m: 1, k: ["independent"] }], model: "<p>P(A|B) = 0.3/0.5 = <b>0.6</b>.</p><p>P(A ∪ B) = 0.6 + 0.5 − 0.3 = <b>0.8</b>.</p><p>P(A)P(B) = 0.6 × 0.5 = 0.3 = P(A ∩ B), so A and B are <b>independent</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "rv", q: "Find the probability distribution and mean of the number of heads in two tosses of a fair coin.", hint: "X = 0, 1, 2.", why: "", points: [{ p: "X = 0, 1, 2", m: 1, k: ["0, 1, 2"] }, { p: "P = 1/4, 1/2, 1/4", m: 1, k: ["1/4", "1/2"] }, { p: "Mean = 1", m: 1, k: ["mean = 1", "1"] }], model: "<p>Sample space {HH, HT, TH, TT}. X (number of heads) = 0, 1, 2 with P = <b>1/4, 1/2, 1/4</b>.</p><p>Mean = 0(1/4) + 1(1/2) + 2(1/4) = <b>1</b>.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "bayes", q: "Bag I has 3 red and 2 black balls; Bag II has 2 red and 3 black. A coin is tossed: heads → Bag I, tails → Bag II. A ball is drawn and is red. Find the probability that it came from Bag I.", hint: "Bayes.", why: "", points: [{ p: "E₁ = Bag I, E₂ = Bag II, P = 1/2 each; A = red", m: 1, k: ["1/2", "e₁", "e1"] }, { p: "P(A|E₁) = 3/5, P(A|E₂) = 2/5", m: 1, k: ["3/5", "2/5"] }, { p: "P(A) = 3/10 + 2/10 = 1/2", m: 1, k: ["1/2"] }, { p: "P(E₁|A) = (3/10)/(1/2) = 3/5", m: 1, k: ["3/5"] }], model: "<p>E₁: Bag I, E₂: Bag II; P(E₁) = P(E₂) = 1/2. A: red drawn. P(A|E₁) = 3/5, P(A|E₂) = 2/5.</p><p>P(A) = (1/2)(3/5) + (1/2)(2/5) = 1/2.</p><p>P(E₁|A) = (3/10)/(1/2) = <b>3/5</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "rv", q: "X takes values 0, 1, 2, 3 with P(X = x) = k(x + 1). Find k, P(X ≥ 2) and E(X).", hint: "k(1 + 2 + 3 + 4) = 1.", why: "", points: [{ p: "10k = 1 ⇒ k = 1/10", m: 1, k: ["1/10"] }, { p: "Probabilities 0.1, 0.2, 0.3, 0.4", m: 1, k: ["0.1", "0.4"] }, { p: "P(X ≥ 2) = 0.3 + 0.4 = 0.7", m: 1, k: ["0.7"] }, { p: "E(X) = 0 + 0.2 + 0.6 + 1.2 = 2", m: 1, k: ["2"] }], model: "<p>k(1 + 2 + 3 + 4) = 1 ⇒ <b>k = 1/10</b>. So P = 0.1, 0.2, 0.3, 0.4.</p><p>P(X ≥ 2) = 0.3 + 0.4 = <b>0.7</b>.</p><p>E(X) = 0(0.1) + 1(0.2) + 2(0.3) + 3(0.4) = <b>2</b>.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "bayes", q: "1% of a town's people have a condition. A test is positive for 90% of those with it and for 5% of those without it. (a) Define the events. (b) Find P(positive). (c) Find P(condition | positive). (d) Find P(no condition | negative). (e) Comment on the result of (c).", hint: "Tree diagram.", why: "", points: [{ p: "(a) E₁: has condition (0.01), E₂: does not (0.99), A: positive", m: 1, k: ["0.01", "0.99"] }, { p: "(b) P(A) = 0.009 + 0.0495 = 0.0585", m: 1, k: ["0.0585"] }, { p: "(c) P(E₁|A) = 0.009/0.0585 = 2/13", m: 1, k: ["2/13"] }, { p: "(d) P(negative) = 0.001 + 0.9405 = 0.9415", m: 1, k: ["0.9415"] }, { p: "(d) P(E₂|negative) = 0.9405/0.9415 ≈ 0.999", m: 1, k: ["0.999", "0.9405/0.9415"] }, { p: "(e) Rare condition ⇒ most positives are false; a negative is very reliable", m: 1, k: ["rare", "false", "reliable"] }], model: "<p>(a) E₁: has the condition, P = 0.01; E₂: does not, P = 0.99; A: test positive.</p><p>(b) P(A) = 0.01 × 0.9 + 0.99 × 0.05 = 0.009 + 0.0495 = <b>0.0585</b>.</p><p>(c) P(E₁|A) = 0.009/0.0585 = <b>2/13 ≈ 0.154</b>.</p><p>(d) P(negative) = 0.01 × 0.1 + 0.99 × 0.95 = 0.001 + 0.9405 = 0.9415; P(E₂|negative) = 0.9405/0.9415 ≈ <b>0.999</b>.</p><p>(e) Because the condition is <b>rare</b>, most positive results are false alarms, so a positive needs a second test; a negative result is <b>very reliable</b>.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "indep", q: "A phone has two independent backup batteries, each failing with probability 0.1. The probability that both fail is:", o: ["0.01", "0.2", "0.19", "0.81"], a: 0, hint: "Multiply.", why: "<b>0.01</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "mean", q: "A ticket wins ₹100 with probability 0.05 and nothing otherwise. A fair price for the ticket is:", o: ["₹5", "₹100", "₹50", "₹0.05"], a: 0, hint: "Mean.", why: "100 × 0.05 = <b>₹5</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "cond", passage: "In a class, 40% of students play cricket, 25% play chess, and 10% play both.", q: "P(chess | cricket) =", o: ["1/4", "2/5", "1/10", "5/8"], a: 0, hint: "0.10/0.40.", why: "<b>1/4</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "cond", passage: "Same class as above.", q: "P(cricket | chess) =", o: ["2/5", "1/4", "1/10", "3/5"], a: 0, hint: "0.10/0.25.", why: "<b>2/5</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "indep", passage: "Same class as above.", q: "Are ‘plays cricket’ and ‘plays chess’ independent?", o: ["Yes: 0.4 × 0.25 = 0.1", "No: 0.4 × 0.25 ≠ 0.1", "No: they are mutually exclusive", "Cannot tell"], a: 0, hint: "Multiply.", why: "0.4 × 0.25 = 0.1 = P(both): <b>yes</b>." }
  ],
  find: {
    mcq: [
      { s: "P(A ∩ B)/P(B).", o: ["Conditional probability", "Independence", "Bayes' theorem", "Mean"], a: 0, c: "cond", d: "E", why: "<b>Conditional</b>." },
      { s: "Knowing the die shows more than 3, we count only 4, 5, 6.", o: ["Conditional probability (reduced sample space)", "Independence", "Mean", "Bayes"], a: 0, c: "cond", d: "M", why: "<b>Reduced sample space</b>." },
      { s: "P(A ∩ B) = P(A)P(B|A).", o: ["Multiplication theorem", "Total probability", "Bayes", "Mean"], a: 0, c: "mult", d: "E", why: "<b>Multiplication theorem</b>." },
      { s: "Second draw's probability changes because the first ball is not replaced.", o: ["Multiplication theorem (dependent events)", "Independent events", "Mean", "Bayes"], a: 0, c: "mult", d: "M", why: "<b>Dependent draws</b>." },
      { s: "P(A ∩ B) = P(A)P(B).", o: ["Independent events", "Mutually exclusive events", "Bayes", "Mean"], a: 0, c: "indep", d: "E", why: "<b>Independent</b>." },
      { s: "1 − P(A′)P(B′).", o: ["At least one of two independent events", "Conditional", "Bayes", "Mean"], a: 0, c: "indep", d: "M", why: "<b>At least one</b>." },
      { s: "Two archers shooting separately.", o: ["Independent events", "Bayes", "Conditional", "Random variable"], a: 0, c: "indep", d: "C", why: "<b>Independent</b>." },
      { s: "P(A) = Σ P(Eᵢ)P(A|Eᵢ).", o: ["Total probability", "Bayes", "Mean", "Independence"], a: 0, c: "total", d: "E", why: "<b>Total probability</b>." },
      { s: "Overall defect rate from two machines' shares and defect rates.", o: ["Total probability", "Mean", "Independence", "Conditional only"], a: 0, c: "total", d: "M", why: "<b>Total probability</b>." },
      { s: "Which machine made this defective bolt?", o: ["Bayes' theorem", "Total probability", "Mean", "Independence"], a: 0, c: "bayes", d: "M", why: "<b>Bayes</b>." },
      { s: "Path you want ÷ all paths to the result.", o: ["Bayes' theorem", "Multiplication theorem", "Mean", "Distribution"], a: 0, c: "bayes", d: "C", why: "<b>Bayes</b>." },
      { s: "Number of heads in two tosses: 0, 1 or 2.", o: ["Random variable", "Bayes", "Conditional", "Independence"], a: 0, c: "rv", d: "E", why: "<b>Random variable</b>." },
      { s: "Table of values with probabilities adding to 1.", o: ["Probability distribution", "Mean", "Bayes", "Independence"], a: 0, c: "rv", d: "M", why: "<b>Distribution</b>." },
      { s: "Σ xᵢ pᵢ.", o: ["Mean of a random variable", "Total probability", "Conditional", "Independence"], a: 0, c: "mean", d: "E", why: "<b>Mean</b>." },
      { s: "A fair die averages 3.5.", o: ["Mean of a random variable", "Bayes", "Independence", "Conditional"], a: 0, c: "mean", d: "M", why: "<b>Mean</b>." },
      { s: "A fair price for a lottery ticket.", o: ["Mean (expectation)", "Bayes", "Conditional", "Partition"], a: 0, c: "mean", d: "C", why: "<b>Expectation</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Divide by P(given).", "Conditional probability", "cond"], ["P(A)P(B|A).", "Multiplication theorem", "mult"], ["P(A)P(B) = P(A ∩ B).", "Independent events", "indep"], ["Add every route to the result.", "Theorem of total probability", "total"], ["Reverse: cause given result.", "Bayes' theorem", "bayes"], ["Σ xp.", "Mean (expectation) of a random variable", "mean"]] }
    ],
    wrong: [
      { stmts: ["P(A|B) = P(A ∩ B)/P(B).", "P(A′|B) = 1 − P(A|B).", "P(A|B) = P(B|A) always.", "P(S|F) = 1."], a: 2, c: "cond", why: "They are <b>not</b> equal in general." },
      { stmts: ["Independent: P(A ∩ B) = P(A)P(B).", "Mutually exclusive events with non-zero P are independent.", "If A, B independent, A′, B′ are too.", "P(at least one) = 1 − P(none)."], a: 1, c: "indep", why: "They are <b>not</b> independent." },
      { stmts: ["Σ pᵢ = 1.", "Mean = Σ xᵢ pᵢ.", "Mean of a fair die is 3.", "Mean heads in two tosses is 1."], a: 2, c: "mean", why: "It is <b>3.5</b>." }
    ],
    para: [
      { target: "Bayes' theorem", c: "bayes", sents: ["A factory found a faulty bolt on the line.", "The manager worked out how likely it was that machine B made it, using each machine's share and defect rate.", "The factory had blue walls.", "Lunch was at one."], a: 1, why: "<b>Bayes</b>." },
      { target: "Independent events", c: "indep", sents: ["Two archers practised on separate ranges.", "The coach multiplied their hit chances to find the chance that both hit.", "It was windy.", "The bows were new."], a: 1, why: "<b>Independent</b>." },
      { target: "Mean (expectation) of a random variable", c: "mean", sents: ["A fair stall offered ₹10 for a win.", "Riya multiplied each gain by its probability and added them to find the average gain per game.", "The fair was crowded.", "She bought candy floss."], a: 1, why: "<b>Expectation</b>." }
    ],
    explain: [
      { s: "Only 15% of positive tests are true.", o: ["The condition is rare, so false positives from the large healthy group dominate", "The test is useless", "The events are independent", "The mean is 0.15"], a: 0, c: "bayes", why: "<b>Base rate</b> effect." },
      { s: "Mutually exclusive events (non-zero P) cannot be independent.", o: ["P(A ∩ B) = 0 but P(A)P(B) > 0", "They have the same probability", "Their mean is zero", "Bayes fails"], a: 0, c: "indep", why: "<b>0 ≠ P(A)P(B)</b>." },
      { s: "P(both red) is (5/8)(4/7), not (5/8)².", o: ["Without replacement, the second draw depends on the first", "The balls are independent", "Bayes' theorem", "Mean"], a: 0, c: "mult", why: "<b>Dependent</b> draws." },
      { s: "We check Σp = 1 before finding the mean.", o: ["A valid distribution must total 1", "The mean is always 1", "Bayes needs it", "It makes events independent"], a: 0, c: "rv", why: "<b>Valid distribution</b>." }
    ]
  }
});
