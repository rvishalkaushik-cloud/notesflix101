/* Revision Arena · Class X Mathematics · Chapter 5 · Arithmetic Progressions (rationalised syllabus). Original examples; every term and sum recomputed. */
NFArena.register({
  id: "maths10-ch5", cls: "X", subject: "Mathematics", unit: "Chapter", num: "5",
  title: "Arithmetic Progressions",
  tagline: "First term and common difference, the nth term, term number and nth term from the end, the sum of n terms, aₙ = Sₙ − Sₙ₋₁, and word problems on savings, instalments, seats and logs.",
  notesLink: "../#maths10-ch5",
  concepts: {
    ap: { n: "Identifying an AP and common difference", s: "basic" },
    nth: { n: "nth term of an AP", s: "basic" },
    termno: { n: "Term number, terms from the end and middle term", s: "terms" },
    sum: { n: "Sum of n terms", s: "sum" },
    snan: { n: "Finding aₙ from Sₙ", s: "sum" },
    word: { n: "AP word problems", s: "word" }
  },
  overview: {
    text: "An <b>arithmetic progression (AP)</b> is a list of numbers in which each term after the first is obtained by adding a fixed number, the <b>common difference d</b>. With first term a, the <b>nth term is aₙ = a + (n − 1)d</b>. The <b>sum of the first n terms is Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l)</b>, where l is the last term. From a formula for Sₙ we get <b>aₙ = Sₙ − Sₙ₋₁</b>. APs model steady change: savings that grow by a fixed amount, rows of seats, stacked logs, instalments.",
    points: [
      "d = a₂ − a₁ = a₃ − a₂ = …; it may be positive, negative or zero.",
      "nth term from the end = l − (n − 1)d.",
      "Sum of first n natural numbers = n(n + 1)/2.",
      "If solving for n gives two values, check which fit the situation."
    ],
    map: {
      center: "AP",
      branches: [
        { t: "Basics", c: ["a, d", "AP or not", "aₙ = a + (n − 1)d"] },
        { t: "Terms", c: ["Which term?", "Number of terms", "From the end", "Middle term"] },
        { t: "Sums", c: ["n/2[2a + (n − 1)d]", "n/2(a + l)", "aₙ = Sₙ − Sₙ₋₁"] },
        { t: "Words", c: ["Savings", "Instalments", "Seats", "Logs"] }
      ]
    }
  },
  sections: [
    {
      id: "basic", title: "AP and the nth term", sub: "Spot the pattern", icon: "🪜", color: "#2F6BFF",
      quick: [
        "In an AP, the difference between consecutive terms is constant: <b>d = a₂ − a₁</b>. 2, 5, 8, 11, … has a = 2, d = 3.",
        "d can be negative (20, 17, 14, …, d = −3), zero (4, 4, 4, …) or a fraction (−3, −1/2, 2, …, d = 5/2).",
        "1, 4, 9, 16 is <b>not</b> an AP (differences 3, 5, 7). √2, √8, √18 = √2, 2√2, 3√2 <b>is</b> an AP with d = √2.",
        "<b>nth term</b>: aₙ = a + (n − 1)d. For 2, 5, 8, …: a₁₀ = 2 + 9 × 3 = <b>29</b>.",
        "Given two terms, form two equations: a₃ = 5 and a₇ = 9 ⇒ a + 2d = 5, a + 6d = 9 ⇒ 4d = 4 ⇒ <b>d = 1, a = 3</b>.",
        "For −3, −1/2, 2, …: a₁₁ = −3 + 10 × 5/2 = <b>22</b>."
      ],
      cards: [
        { t: "Worked: three in AP", tag: "numerical", b: "<p>Three numbers in AP add to 24 and multiply to 440: take a − d, a, a + d ⇒ a = 8, 8(64 − d²) = 440 ⇒ d = ±3 ⇒ <b>5, 8, 11</b>.</p>" }
      ],
      exam: ["Check whether a list is an AP.", "Find the nth term or a and d from two terms."]
    },
    {
      id: "terms", title: "Which term? How many terms?", sub: "Using aₙ backwards", icon: "🔎", color: "#12B5A6",
      quick: [
        "<b>Which term is 78</b> in 3, 8, 13, …? 3 + 5(n − 1) = 78 ⇒ n − 1 = 15 ⇒ <b>n = 16</b>.",
        "<b>Is 301 a term</b> of 5, 11, 17, …? 5 + 6(n − 1) = 301 ⇒ n − 1 = 296/6 = 49.33…, not a whole number ⇒ <b>no</b>.",
        "<b>Number of terms</b> in 7, 13, 19, …, 205: 7 + 6(n − 1) = 205 ⇒ n − 1 = 33 ⇒ <b>n = 34</b>.",
        "<b>nth term from the end</b> = l − (n − 1)d. In 3, 8, 13, …, 253, the 20th term from the end = 253 − 19 × 5 = <b>158</b>.",
        "<b>Middle term</b> (odd number of terms): find n, then the ((n + 1)/2)th term. 213, 205, 197, …, 37: d = −8, n = 23 ⇒ 12th term = 213 − 11 × 8 = <b>125</b>.",
        "<b>Counting</b>: two-digit numbers divisible by 7 run 14, 21, …, 98 ⇒ n = (98 − 14)/7 + 1 = <b>13</b>."
      ],
      cards: [
        { t: "Whole-number check", tag: "hook", b: "<p><b>“If n isn't a whole number, it isn't a term.”</b></p>" }
      ],
      exam: ["Find the number of terms in a finite AP.", "Find the nth term from the end or the middle term."]
    },
    {
      id: "sum", title: "Sum of n terms", sub: "Gauss's pairing trick", icon: "➕", color: "#FF8A1F",
      quick: [
        "<b>Sₙ = n/2 [2a + (n − 1)d]</b>. Pairing first and last terms gives the equivalent <b>Sₙ = n/2 (a + l)</b>.",
        "First 20 terms of 2, 7, 12, …: S₂₀ = 10 [4 + 19 × 5] = 10 × 99 = <b>990</b>.",
        "Sum of the first n natural numbers = <b>n(n + 1)/2</b>; 1 + 2 + … + 100 = <b>5050</b>. Sum of the first 15 multiples of 8 = 8 × 120 = <b>960</b>.",
        "<b>aₙ = Sₙ − Sₙ₋₁</b>. If Sₙ = 3n² + 2n: S₁ = 5 = a₁; S₂ = 16 ⇒ a₂ = 11 ⇒ d = 6 ⇒ <b>aₙ = 6n − 1</b>.",
        "<b>Solving for n</b>: how many terms of 24, 21, 18, … make 78? n/2 [48 − 3(n − 1)] = 78 ⇒ n² − 17n + 52 = 0 ⇒ <b>n = 4 or 13</b>; both work because terms 5 to 13 add to zero.",
        "If the number of terms is asked in a real situation, reject values that make no sense (e.g. a row with 0 or negative logs)."
      ],
      cards: [
        { t: "Worked: Sₙ check", tag: "numerical", b: "<p>Sₙ = 3n² + 2n ⇒ S₃ = 33; with aₙ = 6n − 1: 5 + 11 + 17 = <b>33</b> ✓.</p>" }
      ],
      exam: ["Find the sum of a given number of terms.", "Find aₙ when Sₙ is given."]
    },
    {
      id: "word", title: "AP word problems", sub: "Savings, seats and stacks", icon: "💰", color: "#7B4DFF",
      quick: [
        "<b>Savings</b>: Meena saves ₹50 in week 1 and ₹20 more each week. In week 10 she saves 50 + 9 × 20 = <b>₹230</b>; in 10 weeks S₁₀ = 5(100 + 180) = <b>₹1400</b>.",
        "<b>Instalments</b>: a loan is repaid as ₹1000, ₹1100, ₹1200, … for 12 months ⇒ S₁₂ = 6(2000 + 11 × 100) = <b>₹18,600</b>.",
        "<b>Seats</b>: a hall has 20 seats in row 1, 2 more in each row, 25 rows. Last row a₂₅ = 20 + 48 = 68; total = 25/2 (20 + 68) = <b>1100 seats</b>.",
        "<b>Logs</b>: 120 logs are stacked with 15 in the bottom row, 14 in the next, and so on. n/2 [30 − (n − 1)] = 120 ⇒ n² − 31n + 240 = 0 ⇒ n = 15 or 16.",
        "n = 16 would need a 16th row with 15 − 15 = 0 logs, so <b>15 rows</b>, with <b>1 log</b> in the top row.",
        "Steps: identify a, d (and l or n), write the formula, substitute, then check the answer fits the story."
      ],
      cards: [
        { t: "Word hook", tag: "hook", b: "<p><b>“One row/week/month = a term; all of them = a sum.”</b></p>" }
      ],
      exam: ["Solve a savings or instalment problem.", "Solve a stacking problem and justify rejecting a root."]
    }
  ],
  flashcards: [
    { k: "AP", c: "ap", q: "Common difference of 20, 17, 14, …?", a: "−3." },
    { k: "AP", c: "ap", q: "Is 1, 4, 9, 16 an AP?", a: "No — differences change." },
    { k: "AP", c: "ap", q: "Is √2, √8, √18 an AP?", a: "Yes, d = √2." },
    { k: "nth", c: "nth", q: "Formula for the nth term?", a: "aₙ = a + (n − 1)d." },
    { k: "nth", c: "nth", q: "10th term of 2, 5, 8, …?", a: "29." },
    { k: "nth", c: "nth", q: "a₃ = 5, a₇ = 9. Find a and d.", a: "a = 3, d = 1." },
    { k: "Term", c: "termno", q: "Which term of 3, 8, 13, … is 78?", a: "16th." },
    { k: "Term", c: "termno", q: "Number of terms in 7, 13, …, 205?", a: "34." },
    { k: "Term", c: "termno", q: "nth term from the end formula?", a: "l − (n − 1)d." },
    { k: "Term", c: "termno", q: "Two-digit numbers divisible by 7?", a: "13." },
    { k: "Sum", c: "sum", q: "Sum formula with a and d?", a: "Sₙ = n/2 [2a + (n − 1)d]." },
    { k: "Sum", c: "sum", q: "Sum formula with first and last term?", a: "Sₙ = n/2 (a + l)." },
    { k: "Sum", c: "sum", q: "1 + 2 + … + 100?", a: "5050." },
    { k: "Sum", c: "sum", q: "Sum of first 20 terms of 2, 7, 12, …?", a: "990." },
    { k: "Sₙ", c: "snan", q: "How to get aₙ from Sₙ?", a: "aₙ = Sₙ − Sₙ₋₁." },
    { k: "Sₙ", c: "snan", q: "Sₙ = 3n² + 2n. Find aₙ.", a: "6n − 1." },
    { k: "Word", c: "word", q: "Hall: 20 seats, +2 per row, 25 rows. Total?", a: "1100." },
    { k: "Word", c: "word", q: "Save ₹50, +₹20 weekly. Total in 10 weeks?", a: "₹1400." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A growing staircase",
      text: "<p>A child builds staircases with blocks: 3 blocks, then 7, then 11, then 15, …</p>",
      qs: [
        { q: "Is this an AP? Give a and d.", m: 2, type: "AP", c: "ap", hint: "Differences.", points: [{ p: "Differences all 4 ⇒ AP", m: 1, k: ["4", "ap"] }, { p: "a = 3, d = 4", m: 1, k: ["a = 3", "d = 4"] }], structure: ["Check, a and d."], model: "<p>7 − 3 = 11 − 7 = 15 − 11 = 4 ⇒ an <b>AP</b> with <b>a = 3, d = 4</b>.</p>" },
        { q: "How many blocks for the 25th staircase?", m: 1, type: "nth term", c: "nth", hint: "a + 24d.", points: [{ p: "3 + 24 × 4 = 99", m: 1, k: ["99"] }], structure: ["One line."], model: "<p>a₂₅ = 3 + 24 × 4 = <b>99</b> blocks.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Is it a term?",
      text: "<p>A puzzle asks whether 185 and 190 appear in the AP 5, 11, 17, 23, …</p>",
      qs: [
        { q: "Check 185.", m: 2, type: "Term number", c: "termno", hint: "5 + 6(n − 1).", points: [{ p: "6(n − 1) = 180 ⇒ n − 1 = 30", m: 1, k: ["180", "30"] }, { p: "n = 31 ⇒ 185 is the 31st term", m: 1, k: ["31"] }], structure: ["Equation, n."], model: "<p>5 + 6(n − 1) = 185 ⇒ 6(n − 1) = 180 ⇒ n − 1 = 30 ⇒ <b>n = 31</b>: 185 is the <b>31st term</b>.</p>" },
        { q: "Check 190.", m: 1, type: "Term number", c: "termno", hint: "Whole number?", points: [{ p: "n − 1 = 185/6, not whole ⇒ not a term", m: 1, k: ["not", "185/6"] }], structure: ["One line."], model: "<p>6(n − 1) = 185 ⇒ n − 1 = 30.83…, not a whole number ⇒ <b>190 is not a term</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Weekly savings",
      text: "<p>Meena saves ₹50 in the first week of the year and increases her saving by ₹20 each week.</p>",
      qs: [
        { q: "How much does she save in the 10th week, and in all 10 weeks?", m: 2, type: "Sum", c: "word", hint: "a₁₀, S₁₀.", points: [{ p: "a₁₀ = 50 + 9 × 20 = ₹230", m: 1, k: ["230"] }, { p: "S₁₀ = 10/2 (50 + 230) = ₹1400", m: 1, k: ["1400"] }], structure: ["Term, sum."], model: "<p>a₁₀ = 50 + 9 × 20 = <b>₹230</b>. S₁₀ = 10/2 (50 + 230) = 5 × 280 = <b>₹1400</b>.</p>" },
        { q: "In which week will she first save ₹450?", m: 2, type: "Term number", c: "termno", hint: "a + (n − 1)d = 450.", points: [{ p: "50 + 20(n − 1) = 450 ⇒ n − 1 = 20", m: 1, k: ["20"] }, { p: "21st week", m: 1, k: ["21"] }], structure: ["Equation, week."], model: "<p>50 + 20(n − 1) = 450 ⇒ 20(n − 1) = 400 ⇒ n − 1 = 20 ⇒ <b>21st week</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Sum formula given",
      text: "<p>The sum of the first n terms of an AP is Sₙ = 3n² + 2n.</p>",
      qs: [
        { q: "Find the first term and the common difference.", m: 2, type: "Sₙ to aₙ", c: "snan", hint: "S₁, S₂.", points: [{ p: "a₁ = S₁ = 5; S₂ = 16 ⇒ a₂ = 11", m: 1, k: ["5", "11", "16"] }, { p: "d = 6", m: 1, k: ["6"] }], structure: ["a₁, a₂, d."], model: "<p>a₁ = S₁ = 3 + 2 = <b>5</b>. S₂ = 12 + 4 = 16 ⇒ a₂ = 16 − 5 = 11 ⇒ <b>d = 6</b>.</p>" },
        { q: "Find the nth term and the 15th term.", m: 2, type: "nth term", c: "nth", hint: "5 + (n − 1)6.", points: [{ p: "aₙ = 6n − 1", m: 1, k: ["6n − 1", "6n - 1"] }, { p: "a₁₅ = 89", m: 1, k: ["89"] }], structure: ["Formula, value."], model: "<p>aₙ = 5 + (n − 1)6 = <b>6n − 1</b>; a₁₅ = 90 − 1 = <b>89</b>. Check: S₁₅ − S₁₄ = 705 − 616 = 89 ✓.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "A stack of logs",
      text: "<p>A timber yard stacks 120 logs: 15 in the bottom row, 14 in the next, 13 in the next, and so on.</p>",
      qs: [
        { q: "Form an equation for the number of rows n and solve it.", m: 2, type: "Solve for n", c: "sum", hint: "a = 15, d = −1.", points: [{ p: "n/2 [30 − (n − 1)] = 120 ⇒ n² − 31n + 240 = 0", m: 1, k: ["n² − 31n + 240", "n^2 - 31n + 240"] }, { p: "(n − 15)(n − 16) = 0 ⇒ n = 15 or 16", m: 1, k: ["15", "16"] }], structure: ["Equation, roots."], model: "<p>a = 15, d = −1: n/2 [30 − (n − 1)] = 120 ⇒ n(31 − n) = 240 ⇒ <b>n² − 31n + 240 = 0</b> ⇒ (n − 15)(n − 16) = 0 ⇒ <b>n = 15 or 16</b>.</p>" },
        { q: "Which value is valid, and how many logs are in the top row?", m: 2, type: "Reject", c: "word", hint: "a₁₆.", points: [{ p: "n = 16 gives a 16th row of 0 logs ⇒ reject", m: 1, k: ["0", "reject"] }, { p: "15 rows; top row a₁₅ = 1 log", m: 1, k: ["15", "1"] }], structure: ["Reject, answer."], model: "<p>For n = 16 the last row would have a₁₆ = 15 − 15 = 0 logs, which is not a row; reject it. So there are <b>15 rows</b>, and the top row has a₁₅ = 15 − 14 = <b>1 log</b>. Check: 15 + 14 + … + 1 = 120 ✓.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "ap", q: "The common difference of 7, 3, −1, −5, … is:", o: ["−4", "4", "−3", "3"], a: 0, hint: "3 − 7.", why: "<b>−4</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "nth", q: "The 8th term of 4, 9, 14, … is:", o: ["39", "44", "34", "40"], a: 0, hint: "4 + 7 × 5.", why: "<b>39</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "sum", q: "The sum 1 + 2 + 3 + … + 50 is:", o: ["1275", "2550", "1250", "1225"], a: 0, hint: "50 × 51/2.", why: "<b>1275</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "termno", q: "How many terms are in 10, 14, 18, …, 130?", o: ["31", "30", "32", "120"], a: 0, hint: "(130 − 10)/4 + 1.", why: "<b>31</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "ap", q: "Which list is an AP?", o: ["√3, √12, √27", "1, 2, 4, 8", "1, 4, 9, 16", "2, 3, 5, 8"], a: 0, hint: "√3, 2√3, 3√3.", why: "<b>√3, √12, √27</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "termno", q: "The 10th term from the end of 4, 9, 14, …, 254 is:", o: ["209", "49", "204", "214"], a: 0, hint: "254 − 9 × 5.", why: "<b>209</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "snan", q: "If Sₙ = n² + 3n, the 10th term is:", o: ["22", "130", "20", "23"], a: 0, hint: "S₁₀ − S₉ = 130 − 108.", why: "<b>22</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "nth", q: "If a₄ = 11 and a₉ = 26, then d is:", o: ["3", "5", "15", "2"], a: 0, hint: "5d = 15.", why: "<b>3</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "termno", q: "301 is not a term of 5, 11, 17, ….", r: "Solving 5 + 6(n − 1) = 301 gives a value of n that is not a whole number.", a: 0, hint: "296/6.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "sum", q: "The sum of the first n odd numbers is n².", r: "1 + 3 + … + (2n − 1) = n/2 [1 + (2n − 1)] = n².", a: 0, hint: "Sum formula.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "ap", q: "The common difference of an AP must be positive.", r: "In 20, 17, 14, …, the common difference is −3.", a: 3, hint: "Can be negative.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "ap", q: "4, 4, 4, 4, … is an AP.", a: true, hint: "d = 0.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "sum", q: "Sₙ = n/2 (a + l), where l is the last term.", a: true, hint: "Pairing.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "nth", q: "The nth term of 2, 5, 8, … is 3n + 2.", a: false, hint: "n = 1 gives 5.", why: "False — it is 3n − 1." },
    { id: "q15", t: "match", d: "E", m: 4, c: "nth", q: "Match the AP with its nth term.", pairs: [["2, 5, 8, …", "3n − 1"], ["7, 3, −1, …", "11 − 4n"], ["5, 11, 17, …", "6n − 1"], ["10, 10, 10, …", "10"]], hint: "a + (n − 1)d.", why: "Standard results." },
    { id: "q16", t: "match", d: "M", m: 4, c: "termno", q: "Match the question with its answer.", pairs: [["Which term of 3, 8, 13, … is 78?", "16th"], ["Terms in 7, 13, …, 205", "34"], ["Two-digit multiples of 7", "13"], ["Middle term of 213, 205, …, 37", "125"]], hint: "Use aₙ.", why: "Standard results." },
    { id: "q17", t: "match", d: "M", m: 4, c: "word", q: "Match the problem with its answer.", pairs: [["Hall: 20 seats, +2 per row, 25 rows", "1100 seats"], ["Loan ₹1000, ₹1100, … for 12 months", "₹18,600"], ["Save ₹50, +₹20 weekly, 10 weeks", "₹1400"], ["120 logs, 15 at bottom", "15 rows"]], hint: "Sums.", why: "Standard results." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "nth", q: "The nth term of an AP is aₙ = a + (n − 1)______.", acc: ["d"], hint: "Difference.", why: "<b>d</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "sum", q: "The sum of the first 15 multiples of 8 is ______.", acc: ["960"], hint: "8 × 120.", why: "<b>960</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "nth", q: "The 11th term of −3, −1/2, 2, … is ______.", acc: ["22"], hint: "d = 5/2.", why: "<b>22</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "sum", q: "The sum of the first 20 terms of 2, 7, 12, … is ______.", acc: ["990"], hint: "10[4 + 95].", why: "<b>990</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "ap", q: "What is the fixed number added to get each next term of an AP called?", acc: ["common difference", "d"], hint: "Difference.", why: "<b>Common difference</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "snan", q: "Write aₙ in terms of Sₙ.", acc: ["sn − sn−1", "sn - sn-1", "sₙ − sₙ₋₁", "s_n - s_(n-1)"], hint: "Difference of sums.", why: "<b>Sₙ − Sₙ₋₁</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "termno", q: "Find the middle term of the AP 213, 205, 197, …, 37.", hint: "n odd.", why: "", points: [{ p: "d = −8; 213 − 8(n − 1) = 37 ⇒ n = 23", m: 1, k: ["23"] }, { p: "Middle term = (23 + 1)/2 = 12th", m: 1, k: ["12th", "12"] }, { p: "a₁₂ = 213 − 88 = 125", m: 1, k: ["125"] }], model: "<p>a = 213, d = −8. 213 − 8(n − 1) = 37 ⇒ 8(n − 1) = 176 ⇒ <b>n = 23</b>.</p><p>With 23 terms, the middle one is the <b>12th</b>: a₁₂ = 213 + 11(−8) = 213 − 88 = <b>125</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "sum", q: "How many terms of 24, 21, 18, … must be taken so that their sum is 78? Explain the double answer.", hint: "Quadratic in n.", why: "", points: [{ p: "n/2 [48 − 3(n − 1)] = 78 ⇒ n² − 17n + 52 = 0", m: 1, k: ["n² − 17n + 52", "n^2 - 17n + 52"] }, { p: "(n − 4)(n − 13) = 0 ⇒ n = 4 or 13", m: 1, k: ["4", "13"] }, { p: "Terms 5th to 13th add to 0 (12 + 9 + … − 12)", m: 1, k: ["0", "zero", "cancel"] }], model: "<p>a = 24, d = −3: n/2 [48 − 3(n − 1)] = 78 ⇒ n(51 − 3n) = 156 ⇒ <b>n² − 17n + 52 = 0</b> ⇒ (n − 4)(n − 13) = 0 ⇒ <b>n = 4 or 13</b>.</p><p>Both are valid: the 5th to 13th terms are 12, 9, 6, 3, 0, −3, −6, −9, −12, which <b>add to 0</b>, so S₄ = S₁₃ = 78.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "word", q: "A hall has 20 seats in the first row and each row has 2 more seats than the row in front. There are 25 rows. Find the seats in the last row and the total seats.", hint: "a = 20, d = 2.", why: "", points: [{ p: "a = 20, d = 2, n = 25", m: 1, k: ["20", "2", "25"] }, { p: "a₂₅ = 20 + 24 × 2 = 68", m: 1, k: ["68"] }, { p: "S₂₅ = 25/2 (20 + 68)", m: 1, k: ["25/2", "88"] }, { p: "= 1100 seats", m: 1, k: ["1100"] }], model: "<p>a = 20, d = 2, n = 25. Last row: a₂₅ = 20 + 24 × 2 = <b>68 seats</b>.</p><p>Total: S₂₅ = 25/2 (20 + 68) = 25 × 44 = <b>1100 seats</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "nth", q: "The sum of three numbers in AP is 24 and their product is 440. Find the numbers.", hint: "a − d, a, a + d.", why: "", points: [{ p: "3a = 24 ⇒ a = 8", m: 1, k: ["a = 8", "8"] }, { p: "8(64 − d²) = 440", m: 1, k: ["64 − d²", "440"] }, { p: "d² = 9 ⇒ d = ±3", m: 1, k: ["±3", "9"] }, { p: "Numbers 5, 8, 11 (or 11, 8, 5)", m: 1, k: ["5, 8, 11", "11, 8, 5"] }], model: "<p>Let the numbers be a − d, a, a + d. Sum: 3a = 24 ⇒ <b>a = 8</b>.</p><p>Product: 8(8 − d)(8 + d) = 440 ⇒ 64 − d² = 55 ⇒ d² = 9 ⇒ <b>d = ±3</b>. Numbers: <b>5, 8, 11</b> (or 11, 8, 5). Check: 5 + 8 + 11 = 24, 5 × 8 × 11 = 440 ✓.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "snan", q: "(a) Derive Sₙ = n/2 (a + l). (b) If Sₙ = 4n − n², find a, d and aₙ. (c) Find the sum of the first 10 terms and verify using your aₙ.", hint: "Write the sum forwards and backwards.", why: "", points: [{ p: "(a) Sₙ = a + (a + d) + … + l and reversed", m: 1, k: ["reverse", "backwards"] }, { p: "(a) Add: 2Sₙ = n(a + l) ⇒ Sₙ = n/2 (a + l)", m: 1, k: ["2sₙ", "n(a + l)"] }, { p: "(b) a₁ = S₁ = 3; S₂ = 4 ⇒ a₂ = 1 ⇒ d = −2", m: 1, k: ["3", "−2", "-2"] }, { p: "(b) aₙ = 3 + (n − 1)(−2) = 5 − 2n", m: 1, k: ["5 − 2n", "5 - 2n"] }, { p: "(c) S₁₀ = 40 − 100 = −60", m: 1, k: ["−60", "-60"] }, { p: "(c) a₁₀ = −15; 10/2 (3 − 15) = −60 ✓", m: 1, k: ["−15", "-15"] }], model: "<p>(a) Write Sₙ = a + (a + d) + … + (l − d) + l and, in reverse, Sₙ = l + (l − d) + … + (a + d) + a. Adding term by term, each of the n pairs adds to (a + l), so 2Sₙ = n(a + l) ⇒ <b>Sₙ = n/2 (a + l)</b>.</p><p>(b) a₁ = S₁ = 4 − 1 = <b>3</b>. S₂ = 8 − 4 = 4 ⇒ a₂ = 4 − 3 = 1 ⇒ <b>d = −2</b>. aₙ = 3 + (n − 1)(−2) = <b>5 − 2n</b>.</p><p>(c) S₁₀ = 40 − 100 = <b>−60</b>. Check: a₁₀ = 5 − 20 = −15, and 10/2 (3 + (−15)) = 5 × (−12) = −60 ✓.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "word", q: "A gym charges ₹200 for the first month and ₹50 more each month after that. The fee in the 12th month is:", o: ["₹750", "₹800", "₹600", "₹700"], a: 0, hint: "200 + 11 × 50.", why: "<b>₹750</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "word", q: "A loan is repaid as ₹1000, ₹1100, ₹1200, … for 12 months. The total repaid is:", o: ["₹18,600", "₹13,200", "₹12,000", "₹21,000"], a: 0, hint: "6(2000 + 1100).", why: "<b>₹18,600</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "ap", passage: "A school plants trees in rows for a green drive: 5 in the first row, 8 in the second, 11 in the third, and so on.", q: "The common difference is:", o: ["3", "5", "8", "2"], a: 0, hint: "8 − 5.", why: "<b>3</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "nth", passage: "Same drive.", q: "The number of trees in the 15th row is:", o: ["47", "50", "45", "42"], a: 0, hint: "5 + 14 × 3.", why: "<b>47</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "sum", passage: "Same drive, 15 rows in all.", q: "The total number of trees planted is:", o: ["390", "375", "780", "405"], a: 0, hint: "15/2 (5 + 47).", why: "<b>390</b>." }
  ],
  find: {
    mcq: [
      { s: "Each term is 3 more than the last.", o: ["AP with d = 3", "Not an AP", "Sum formula", "Term from end"], a: 0, c: "ap", d: "E", why: "<b>AP</b>." },
      { s: "Differences 3, 5, 7 keep changing.", o: ["Not an AP", "AP with d = 3", "Constant AP", "Middle term"], a: 0, c: "ap", d: "M", why: "<b>Not an AP</b>." },
      { s: "a + (n − 1)d.", o: ["nth term", "Sum of n terms", "Middle term", "Sₙ − Sₙ₋₁"], a: 0, c: "nth", d: "E", why: "<b>nth term</b>." },
      { s: "Two equations from a₃ and a₇.", o: ["Finding a and d", "Sum", "Term from end", "Word problem"], a: 0, c: "nth", d: "M", why: "<b>a and d</b>." },
      { s: "n works out to 49.33.", o: ["Not a term of the AP", "49th term", "Sum", "Middle term"], a: 0, c: "termno", d: "C", why: "<b>Not a term</b>." },
      { s: "l − (n − 1)d.", o: ["nth term from the end", "nth term", "Sum", "Common difference"], a: 0, c: "termno", d: "C", why: "<b>From the end</b>." },
      { s: "Find n, then the ((n + 1)/2)th term.", o: ["Middle term", "Sum", "First term", "d"], a: 0, c: "termno", d: "M", why: "<b>Middle term</b>." },
      { s: "14, 21, …, 98 counted.", o: ["Number of terms", "Sum", "Middle term", "d"], a: 0, c: "termno", d: "E", why: "<b>Count</b>." },
      { s: "n/2 [2a + (n − 1)d].", o: ["Sum of n terms", "nth term", "Term from end", "d"], a: 0, c: "sum", d: "M", why: "<b>Sum</b>." },
      { s: "Pair first and last terms.", o: ["Sₙ = n/2 (a + l)", "aₙ formula", "Term from end", "d"], a: 0, c: "sum", d: "E", why: "<b>Pairing</b>." },
      { s: "Two values of n both give 78.", o: ["Middle terms cancel to zero", "Formula is wrong", "d = 0", "Not an AP"], a: 0, c: "sum", d: "M", why: "<b>Cancelling terms</b>." },
      { s: "Sₙ − Sₙ₋₁.", o: ["nth term from a sum formula", "Middle term", "Term from end", "d only"], a: 0, c: "snan", d: "E", why: "<b>aₙ from Sₙ</b>." },
      { s: "S₁ = a₁.", o: ["First term from sum formula", "Last term", "d", "Middle term"], a: 0, c: "snan", d: "M", why: "<b>a₁</b>." },
      { s: "A row of 0 logs is impossible.", o: ["Rejecting a root in a word problem", "Not an AP", "Middle term", "d = 0"], a: 0, c: "word", d: "C", why: "<b>Reject</b>." },
      { s: "₹50 more saved every week.", o: ["Savings AP word problem", "Term from end", "Sₙ formula proof", "Not an AP"], a: 0, c: "word", d: "M", why: "<b>Savings</b>." },
      { s: "Each row has 2 more seats.", o: ["Seats AP word problem", "Logs problem", "Not an AP", "Middle term"], a: 0, c: "word", d: "E", why: "<b>Seats</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["d = a₂ − a₁.", "Identifying an AP and common difference", "ap"], ["a + (n − 1)d.", "nth term of an AP", "nth"], ["l − (n − 1)d.", "Term number, terms from the end and middle term", "termno"], ["n/2 (a + l).", "Sum of n terms", "sum"], ["Sₙ − Sₙ₋₁.", "Finding aₙ from Sₙ", "snan"], ["Logs stacked in rows.", "AP word problems", "word"]] }
    ],
    wrong: [
      { stmts: ["aₙ = a + (n − 1)d.", "Sₙ = n/2 (a + l).", "d must be positive.", "aₙ = Sₙ − Sₙ₋₁."], a: 2, c: "ap", why: "d can be <b>negative or zero</b>." },
      { stmts: ["78 is the 16th term of 3, 8, 13, ….", "7, 13, …, 205 has 34 terms.", "301 is a term of 5, 11, 17, ….", "There are 13 two-digit multiples of 7."], a: 2, c: "termno", why: "301 is <b>not</b> a term." },
      { stmts: ["1 + 2 + … + 100 = 5050.", "First 20 terms of 2, 7, 12, … sum to 990.", "Sum of first n odd numbers is 2n.", "Sum of first 15 multiples of 8 is 960."], a: 2, c: "sum", why: "It is <b>n²</b>." }
    ],
    para: [
      { target: "AP word problems", c: "word", sents: ["Ravi opened a piggy bank.", "He put in ₹10 on day one and ₹5 more each day than the day before.", "The bank was shaped like a pig.", "His sister laughed."], a: 1, why: "<b>Savings AP</b>." },
      { target: "Term number, terms from the end and middle term", c: "termno", sents: ["A quiz asked about the list 3, 8, 13, … , 253.", "Asha found the 20th term counting backwards from 253.", "The quiz was on Friday.", "Prizes were books."], a: 1, why: "<b>From the end</b>." },
      { target: "Finding aₙ from Sₙ", c: "snan", sents: ["A teacher gave only a formula for the sum of n terms.", "Students subtracted Sₙ₋₁ from Sₙ to find the general term.", "The chalk broke.", "It was the first period."], a: 1, why: "<b>aₙ from Sₙ</b>." }
    ],
    explain: [
      { s: "1, 4, 9, 16 is not an AP.", o: ["Differences are not constant", "It has no first term", "d is zero", "It is too short"], a: 0, c: "ap", why: "<b>Changing differences</b>." },
      { s: "190 is not a term of 5, 11, 17, ….", o: ["n comes out as a fraction", "190 is even", "d is negative", "It is too large"], a: 0, c: "termno", why: "<b>Non-whole n</b>." },
      { s: "Sₙ = n/2 (a + l) works.", o: ["Each pair of first and last terms has the same sum", "d is always 1", "a = l", "n is even"], a: 0, c: "sum", why: "<b>Equal pair sums</b>." },
      { s: "We reject n = 16 for the logs.", o: ["The 16th row would have 0 logs", "16 is even", "d is positive", "The sum is wrong"], a: 0, c: "word", why: "<b>0-log row</b>." }
    ]
  }
});
