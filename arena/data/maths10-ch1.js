/* Revision Arena · Class X Mathematics · Chapter 1 · Real Numbers (rationalised: no Euclid's division lemma, no decimal expansions). Original examples; every number recomputed. */
NFArena.register({
  id: "maths10-ch1", cls: "X", subject: "Mathematics", unit: "Chapter", num: "1",
  title: "Real Numbers",
  tagline: "The Fundamental Theorem of Arithmetic, HCF and LCM by prime factorisation, the HCF × LCM rule, proofs that √2, √3 and √5 are irrational, and sums and products with irrationals.",
  notesLink: "../#maths10-ch1",
  concepts: {
    fta: { n: "Fundamental Theorem of Arithmetic", s: "fta" },
    factor: { n: "Prime factorisation and factor trees", s: "fta" },
    hcf: { n: "HCF and LCM by prime factorisation", s: "hcf" },
    prod: { n: "HCF × LCM = product of two numbers", s: "hcf" },
    word: { n: "HCF and LCM word problems", s: "hcf" },
    lemma: { n: "If p divides a², then p divides a", s: "irr" },
    proof: { n: "Proof of irrationality", s: "irr" },
    ops: { n: "Operations with rational and irrational numbers", s: "ops" }
  },
  overview: {
    text: "Every composite number can be written as a product of primes in exactly one way, apart from order — the <b>Fundamental Theorem of Arithmetic</b>. Prime factorisation gives the <b>HCF</b> (smallest power of each common prime) and the <b>LCM</b> (greatest power of each prime). For any two positive integers, <b>HCF × LCM = product of the numbers</b>. Using the fact that <b>if a prime p divides a², it divides a</b>, we prove by contradiction that <b>√2, √3 and √5 are irrational</b>, and then that numbers like <b>3 + 2√5</b> are irrational too.",
    points: [
      "Prime factorisation is unique apart from the order of factors.",
      "HCF uses the lowest powers of common primes; LCM the highest powers of all primes.",
      "HCF × LCM = a × b holds for two numbers, not for three.",
      "Rational + irrational = irrational; non-zero rational × irrational = irrational."
    ],
    map: {
      center: "Real numbers",
      branches: [
        { t: "FTA", c: ["Composite = primes", "Unique", "Factor tree", "6ⁿ never ends in 0"] },
        { t: "HCF & LCM", c: ["Lowest powers", "Highest powers", "HCF × LCM = ab"] },
        { t: "Irrational", c: ["p | a² ⇒ p | a", "Contradiction", "√2, √3, √5"] },
        { t: "Operations", c: ["3 + 2√5", "Rational × irrational", "√2 × √2 = 2"] }
      ]
    }
  },
  sections: [
    {
      id: "fta", title: "Fundamental Theorem of Arithmetic", sub: "Every number's prime fingerprint", icon: "🧩", color: "#2F6BFF",
      quick: [
        "<b>Fundamental Theorem of Arithmetic</b>: every composite number can be expressed (factorised) as a product of primes, and this factorisation is <b>unique apart from the order</b> of the primes.",
        "Write the factorisation with powers in ascending order of primes: 3960 = 2³ × 3² × 5 × 11.",
        "A <b>factor tree</b> splits a number into two factors repeatedly until all leaves are prime: 360 → 2 × 180 → 2 × 2 × 90 → … = 2³ × 3² × 5.",
        "Since 1 is neither prime nor composite, the theorem is about composite numbers; a prime is its own factorisation.",
        "A number ends in <b>0</b> only if its prime factorisation contains both <b>2 and 5</b>. So 6ⁿ = 2ⁿ × 3ⁿ can <b>never end in 0</b> for any natural number n; the same is true of 4ⁿ = 2²ⁿ.",
        "Uniqueness means no other set of primes multiplies to the same number — so the factorisation acts as the number's 'fingerprint'."
      ],
      cards: [
        { t: "Worked: factorise", tag: "numerical", b: "<p>5005 = 5 × 1001 = 5 × 7 × 143 = <b>5 × 7 × 11 × 13</b>.</p>" },
        { t: "Worked: ends in 0?", tag: "numerical", b: "<p>15ⁿ = 3ⁿ × 5ⁿ has no factor 2 ⇒ 15ⁿ <b>never ends in 0</b>.</p>" }
      ],
      exam: ["Express a given number as a product of primes.", "Check whether 4ⁿ (or 6ⁿ) can end with digit 0."]
    },
    {
      id: "hcf", title: "HCF and LCM", sub: "The prime-factor method", icon: "⚙️", color: "#12B5A6",
      quick: [
        "<b>HCF</b> = product of the <b>smallest power</b> of each prime factor common to the numbers.",
        "<b>LCM</b> = product of the <b>greatest power</b> of each prime factor appearing in the numbers.",
        "Example: 84 = 2² × 3 × 7 and 120 = 2³ × 3 × 5. HCF = 2² × 3 = <b>12</b>; LCM = 2³ × 3 × 5 × 7 = <b>840</b>.",
        "For <b>two</b> positive integers a and b: <b>HCF(a, b) × LCM(a, b) = a × b</b>. Check: 12 × 840 = 10,080 = 84 × 120 ✓. This is <b>not</b> true for three numbers.",
        "Three numbers 12, 15, 21: HCF = 3, LCM = 2² × 3 × 5 × 7 = 420, but 3 × 420 = 1260 ≠ 12 × 15 × 21 = 3780.",
        "Word problems: 'largest equal groups / same number of columns / longest tape' ⇒ <b>HCF</b>; 'when will they meet again / ring together / smallest number divisible' ⇒ <b>LCM</b>."
      ],
      cards: [
        { t: "Worked: HCF × LCM", tag: "numerical", b: "<p>HCF(a, 96) = 8 and LCM = 480 ⇒ a = 8 × 480 ÷ 96 = <b>40</b>.</p>" },
        { t: "Word hook", tag: "hook", b: "<p><b>“Share or split → HCF; meet or match → LCM.”</b></p>" }
      ],
      exam: ["Find HCF and LCM and verify HCF × LCM = product.", "Solve a word problem on bells or groups."]
    },
    {
      id: "irr", title: "Irrational numbers", sub: "Proof by contradiction", icon: "√", color: "#FF8A1F",
      quick: [
        "An <b>irrational</b> number cannot be written as p/q with integers p, q and q ≠ 0. Examples: √2, √3, √5, π.",
        "<b>Theorem</b>: if a prime p divides a² (a a positive integer), then p divides a. Reason: by FTA, the primes of a² are exactly the primes of a, each repeated twice.",
        "<b>Proof that √2 is irrational</b>: suppose √2 = a/b with a, b <b>co-prime</b>. Then 2b² = a², so 2 divides a² and hence a. Write a = 2c: 2b² = 4c², so b² = 2c², and 2 divides b.",
        "Now 2 divides both a and b, contradicting that they are co-prime. So the assumption is wrong and <b>√2 is irrational</b>.",
        "The same recipe works for √3 and √5: replace 2 by 3 or 5 throughout (3b² = a², a = 3c, b² = 3c²…).",
        "Key words for full marks: 'let us assume, to the contrary', 'co-prime', 'divides', 'contradiction', 'hence our assumption is wrong'."
      ],
      cards: [
        { t: "Proof steps", tag: "hook", b: "<p><b>Assume → square → p divides a → substitute a = pc → p divides b → contradiction.</b></p>" }
      ],
      exam: ["Prove that √5 is irrational.", "State the theorem used in the proof."]
    },
    {
      id: "ops", title: "Rational and irrational operations", sub: "Building new irrationals", icon: "➕", color: "#7B4DFF",
      quick: [
        "<b>Rational + irrational = irrational</b>; <b>rational − irrational = irrational</b>.",
        "<b>Non-zero rational × irrational = irrational</b>; non-zero rational ÷ irrational is also irrational.",
        "But two irrationals can give a rational: √2 × √2 = 2, (3 + √2) + (3 − √2) = 6, √8 ÷ √2 = 2.",
        "<b>Prove 3 + 2√5 is irrational</b>: suppose 3 + 2√5 = a/b (a, b co-prime). Then √5 = (a − 3b)/2b, which is rational since a, b are integers — but √5 is irrational. Contradiction, so 3 + 2√5 is irrational.",
        "Similarly 5 − √3, 7√5 and 1/√2 are irrational: isolate the root and show it would become rational.",
        "To decide quickly: simplify first (√12 = 2√3, irrational; √49 = 7, rational)."
      ],
      cards: [
        { t: "Worked: sort", tag: "numerical", b: "<p>√36 = 6 (rational); 2 + √3 (irrational); √18/√2 = √9 = <b>3</b> (rational).</p>" }
      ],
      exam: ["Prove that 5 − √3 is irrational.", "Give an example where the product of two irrationals is rational."]
    }
  ],
  flashcards: [
    { k: "Theorem", c: "fta", q: "State the Fundamental Theorem of Arithmetic.", a: "Every composite number is a product of primes, unique apart from order." },
    { k: "Check", c: "fta", q: "Can 6ⁿ end with 0?", a: "No — it has no factor 5." },
    { k: "Factor", c: "factor", q: "Prime factorisation of 360?", a: "2³ × 3² × 5." },
    { k: "Factor", c: "factor", q: "Prime factorisation of 5005?", a: "5 × 7 × 11 × 13." },
    { k: "HCF", c: "hcf", q: "HCF uses which powers?", a: "Smallest powers of common primes." },
    { k: "LCM", c: "hcf", q: "LCM uses which powers?", a: "Greatest powers of all primes." },
    { k: "HCF", c: "hcf", q: "HCF and LCM of 84 and 120?", a: "12 and 840." },
    { k: "Rule", c: "prod", q: "Relation between HCF, LCM and two numbers?", a: "HCF × LCM = a × b." },
    { k: "Rule", c: "prod", q: "Does HCF × LCM = product hold for three numbers?", a: "No." },
    { k: "Word", c: "word", q: "'Ring together again' needs HCF or LCM?", a: "LCM." },
    { k: "Word", c: "word", q: "'Largest equal groups' needs HCF or LCM?", a: "HCF." },
    { k: "Lemma", c: "lemma", q: "If prime p divides a², what follows?", a: "p divides a." },
    { k: "Proof", c: "proof", q: "Method used to prove √2 irrational?", a: "Proof by contradiction." },
    { k: "Proof", c: "proof", q: "What must a and b be in the assumption?", a: "Co-prime integers, b ≠ 0." },
    { k: "Proof", c: "proof", q: "Contradiction reached in the √2 proof?", a: "2 divides both a and b, though they are co-prime." },
    { k: "Ops", c: "ops", q: "Rational + irrational = ?", a: "Irrational." },
    { k: "Ops", c: "ops", q: "Example: two irrationals with rational product?", a: "√2 × √2 = 2." },
    { k: "Ops", c: "ops", q: "Is √12 rational?", a: "No: √12 = 2√3, irrational." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A factor-tree contest",
      text: "<p>In a class contest, students must break 1260 into primes using a factor tree.</p>",
      qs: [
        { q: "Write the prime factorisation of 1260.", m: 2, type: "FTA", c: "factor", hint: "Start with 2.", points: [{ p: "1260 = 2 × 630 = 2 × 2 × 315 …", m: 1, k: ["630", "315"] }, { p: "= 2² × 3² × 5 × 7", m: 1, k: ["2² × 3² × 5 × 7", "2^2 × 3^2 × 5 × 7", "4 × 9 × 5 × 7"] }], structure: ["Steps, answer."], model: "<p>1260 = 2 × 630 = 2 × 2 × 315 = 2 × 2 × 3 × 105 = 2 × 2 × 3 × 3 × 35 = <b>2² × 3² × 5 × 7</b>.</p>" },
        { q: "Two students get the same primes in a different order. Which theorem explains this?", m: 1, type: "Theorem", c: "fta", hint: "Unique.", points: [{ p: "Fundamental Theorem of Arithmetic (unique apart from order)", m: 1, k: ["fundamental theorem", "unique"] }], structure: ["One line."], model: "<p>The <b>Fundamental Theorem of Arithmetic</b>: factorisation is <b>unique apart from order</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Bells in a school",
      text: "<p>Three school bells ring every 15, 20 and 30 minutes. They ring together at 8:00 a.m.</p>",
      qs: [
        { q: "After how many minutes will they ring together again?", m: 2, type: "LCM", c: "word", hint: "Meet again.", points: [{ p: "15 = 3 × 5, 20 = 2² × 5, 30 = 2 × 3 × 5", m: 1, k: ["2²", "2^2"] }, { p: "LCM = 2² × 3 × 5 = 60 minutes", m: 1, k: ["60"] }], structure: ["Factorise, LCM."], model: "<p>15 = 3 × 5, 20 = 2² × 5, 30 = 2 × 3 × 5. LCM = 2² × 3 × 5 = <b>60 minutes</b>.</p>" },
        { q: "At what time will they next ring together?", m: 1, type: "Time", c: "word", hint: "8:00 + 60 min.", points: [{ p: "9:00 a.m.", m: 1, k: ["9:00", "9 am", "9"] }], structure: ["One line."], model: "<p><b>9:00 a.m.</b></p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Packing sweets",
      text: "<p>A shop has 144 kaju barfis and 180 laddoos. They must be packed in boxes with the same number of sweets, each box holding only one kind, using the fewest boxes.</p>",
      qs: [
        { q: "How many sweets should each box hold?", m: 2, type: "HCF", c: "word", hint: "Largest equal.", points: [{ p: "144 = 2⁴ × 3², 180 = 2² × 3² × 5", m: 1, k: ["2⁴", "2^4"] }, { p: "HCF = 2² × 3² = 36", m: 1, k: ["36"] }], structure: ["Factorise, HCF."], model: "<p>144 = 2⁴ × 3², 180 = 2² × 3² × 5. HCF = 2² × 3² = <b>36</b> sweets per box.</p>" },
        { q: "How many boxes are needed in all?", m: 2, type: "Count", c: "word", hint: "Divide.", points: [{ p: "144/36 = 4; 180/36 = 5", m: 1, k: ["4", "5"] }, { p: "Total 9 boxes", m: 1, k: ["9"] }], structure: ["Each, total."], model: "<p>144 ÷ 36 = 4 boxes of barfi and 180 ÷ 36 = 5 boxes of laddoo: <b>9 boxes</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "A missing number",
      text: "<p>The HCF of two numbers is 6 and their LCM is 180. One number is 36.</p>",
      qs: [
        { q: "Find the other number.", m: 2, type: "HCF × LCM", c: "prod", hint: "Product rule.", points: [{ p: "6 × 180 = 36 × b", m: 1, k: ["1080"] }, { p: "b = 1080 / 36 = 30", m: 1, k: ["30"] }], structure: ["Rule, answer."], model: "<p>HCF × LCM = a × b ⇒ 6 × 180 = 36 × b ⇒ 1080 = 36b ⇒ <b>b = 30</b>.</p>" },
        { q: "Verify using prime factorisation.", m: 2, type: "Check", c: "hcf", hint: "36 and 30.", points: [{ p: "36 = 2² × 3², 30 = 2 × 3 × 5", m: 1, k: ["2² × 3²", "2 × 3 × 5"] }, { p: "HCF = 6, LCM = 2² × 3² × 5 = 180 ✓", m: 1, k: ["180", "6"] }], structure: ["Factorise, check."], model: "<p>36 = 2² × 3², 30 = 2 × 3 × 5. HCF = 2 × 3 = <b>6</b>; LCM = 2² × 3² × 5 = <b>180</b> ✓.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "A proof under review",
      text: "<p>A student has to prove that 7 − 2√3 is irrational for a test.</p>",
      qs: [
        { q: "Write the full proof.", m: 3, type: "Proof", c: "ops", hint: "Isolate √3.", points: [{ p: "Assume 7 − 2√3 = a/b, a, b co-prime, b ≠ 0", m: 1, k: ["assume", "co-prime"] }, { p: "√3 = (7b − a)/2b, which is rational", m: 1, k: ["(7b − a)/2b", "7b - a", "rational"] }, { p: "Contradicts √3 irrational ⇒ 7 − 2√3 irrational", m: 1, k: ["contradict"] }], structure: ["Assume, rearrange, conclude."], model: "<p>Let us assume, to the contrary, that 7 − 2√3 is rational: 7 − 2√3 = a/b, with a, b co-prime integers and b ≠ 0.</p><p>Then 2√3 = 7 − a/b = (7b − a)/b, so <b>√3 = (7b − a)/2b</b>. Since a and b are integers, the right side is <b>rational</b>, so √3 would be rational. This <b>contradicts</b> the fact that √3 is irrational. Hence <b>7 − 2√3 is irrational</b>.</p>" },
        { q: "Which fact about √3 must already be known?", m: 1, type: "Prerequisite", c: "proof", hint: "Earlier proof.", points: [{ p: "√3 is irrational (proved by contradiction)", m: 1, k: ["√3 is irrational", "root 3 irrational"] }], structure: ["One line."], model: "<p>That <b>√3 is irrational</b>, proved earlier by contradiction using 'if 3 divides a², then 3 divides a'.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "factor", q: "The prime factorisation of 156 is:", o: ["2² × 3 × 13", "2 × 3 × 26", "2³ × 3 × 13", "2² × 39"], a: 0, hint: "156 = 4 × 39.", why: "<b>2² × 3 × 13</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "hcf", q: "HCF of 26 and 91 is:", o: ["13", "7", "26", "1"], a: 0, hint: "2 × 13, 7 × 13.", why: "<b>13</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "ops", q: "Which of these is irrational?", o: ["√7", "√49", "0.25", "3/4"], a: 0, hint: "Not a perfect square.", why: "<b>√7</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "hcf", q: "LCM of 2³ × 3² and 2² × 3³ is:", o: ["2³ × 3³", "2² × 3²", "2⁵ × 3⁵", "2³ × 3²"], a: 0, hint: "Greatest powers.", why: "<b>2³ × 3³</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "prod", q: "If HCF(a, b) = 9 and a × b = 1620, then LCM(a, b) is:", o: ["180", "162", "1611", "14580"], a: 0, hint: "1620 ÷ 9.", why: "<b>180</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "fta", q: "For which n does 6ⁿ end with the digit 0?", o: ["For no natural number n", "n = 5", "n = 10", "All even n"], a: 0, hint: "No 5.", why: "<b>None</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "hcf", q: "If p and q are distinct primes, LCM of p²q and pq³ is:", o: ["p²q³", "pq", "p³q⁴", "p²q²"], a: 0, hint: "Highest powers.", why: "<b>p²q³</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "ops", q: "Which product is rational?", o: ["√3 × √12", "√2 × √3", "2 × √5", "√5 × √10"], a: 0, hint: "√36.", why: "√36 = <b>6</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "lemma", q: "If 5 divides a², then 5 divides a.", r: "5 is a prime number.", a: 0, hint: "Theorem.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "ops", q: "2 + √3 is irrational.", r: "The sum of a rational and an irrational number is irrational.", a: 0, hint: "Rule.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "prod", q: "HCF × LCM = product of numbers is true for any three numbers.", r: "HCF × LCM = a × b for any two positive integers a and b.", a: 3, hint: "Only two.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "fta", q: "Prime factorisation of a composite number is unique apart from order.", a: true, hint: "FTA.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "ops", q: "The product of two irrational numbers is always irrational.", a: false, hint: "√2 × √2.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "hcf", q: "If two numbers are co-prime, their HCF is 1.", a: true, hint: "No common prime.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "factor", q: "Match the number with its prime factorisation.", pairs: [["72", "2³ × 3²"], ["100", "2² × 5²"], ["210", "2 × 3 × 5 × 7"], ["243", "3⁵"]], hint: "Factor trees.", why: "Standard results." },
    { id: "q16", t: "match", d: "M", m: 4, c: "hcf", q: "Match the pair with its HCF.", pairs: [["12 and 18", "6"], ["35 and 49", "7"], ["24 and 36", "12"], ["17 and 23", "1"]], hint: "Common primes.", why: "Standard results." },
    { id: "q17", t: "match", d: "M", m: 4, c: "ops", q: "Match the number with its type.", pairs: [["√64", "Rational (8)"], ["5 + √2", "Irrational sum"], ["3√7", "Irrational product"], ["√50/√2", "Rational (5)"]], hint: "Simplify first.", why: "Standard results." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "hcf", q: "The LCM of 4 and 6 is ______.", acc: ["12"], hint: "2² × 3.", why: "<b>12</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "prod", q: "HCF of two numbers is 4 and their product is 96. Their LCM is ______.", acc: ["24"], hint: "96 ÷ 4.", why: "<b>24</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "factor", q: "In 2³ × 3² × 5 × 11, the number represented is ______.", acc: ["3960"], hint: "8 × 9 × 55.", why: "<b>3960</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "word", q: "Two runners take 18 and 24 minutes for one lap. Starting together, they next meet at the start after ______ minutes.", acc: ["72"], hint: "LCM.", why: "<b>72</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "proof", q: "Name the method used to prove that √3 is irrational.", acc: ["proof by contradiction", "contradiction", "indirect proof"], hint: "Assume the opposite.", why: "<b>Contradiction</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "hcf", q: "What is the HCF of two consecutive natural numbers?", acc: ["1", "one"], hint: "Co-prime.", why: "<b>1</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "hcf", q: "Find the HCF and LCM of 96 and 404 by prime factorisation, and verify HCF × LCM = product.", hint: "404 = 4 × 101.", why: "", points: [{ p: "96 = 2⁵ × 3; 404 = 2² × 101", m: 1, k: ["2⁵", "2^5", "101"] }, { p: "HCF = 4; LCM = 2⁵ × 3 × 101 = 9696", m: 1, k: ["4", "9696"] }, { p: "4 × 9696 = 38,784 = 96 × 404 ✓", m: 1, k: ["38784", "38,784"] }], model: "<p>96 = 2⁵ × 3 and 404 = 2² × 101.</p><p>HCF = 2² = <b>4</b>; LCM = 2⁵ × 3 × 101 = <b>9696</b>. Check: 4 × 9696 = <b>38,784</b> and 96 × 404 = 38,784 ✓.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "ops", q: "Prove that 5 + 3√2 is irrational, given that √2 is irrational.", hint: "Isolate √2.", why: "", points: [{ p: "Assume 5 + 3√2 = a/b, co-prime, b ≠ 0", m: 1, k: ["assume", "co-prime"] }, { p: "√2 = (a − 5b)/3b, rational", m: 1, k: ["(a − 5b)/3b", "a - 5b", "3b"] }, { p: "Contradiction ⇒ irrational", m: 1, k: ["contradict"] }], model: "<p>Assume, to the contrary, that 5 + 3√2 = a/b, where a, b are co-prime integers and b ≠ 0.</p><p>Then 3√2 = a/b − 5 = (a − 5b)/b, so <b>√2 = (a − 5b)/3b</b>, which is rational because a and b are integers. This <b>contradicts</b> the fact that √2 is irrational. Hence <b>5 + 3√2 is irrational</b>.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "proof", q: "Prove that √5 is irrational.", hint: "5b² = a².", why: "", points: [{ p: "Assume √5 = a/b, a, b co-prime", m: 1, k: ["assume", "co-prime"] }, { p: "5b² = a² ⇒ 5 divides a", m: 1, k: ["5b²", "5 divides a"] }, { p: "a = 5c ⇒ b² = 5c² ⇒ 5 divides b", m: 1, k: ["5c", "5 divides b"] }, { p: "5 divides a and b: contradiction", m: 1, k: ["contradict", "co-prime"] }], model: "<p>Assume, to the contrary, that √5 is rational: √5 = a/b, where a and b are <b>co-prime</b> integers and b ≠ 0. Squaring, <b>5b² = a²</b>, so 5 divides a², and since 5 is prime, <b>5 divides a</b>.</p><p>Let a = 5c. Then 5b² = 25c², so <b>b² = 5c²</b>; hence 5 divides b², and so <b>5 divides b</b>. Thus 5 divides both a and b, which <b>contradicts</b> their being co-prime. So our assumption is wrong and <b>√5 is irrational</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "word", q: "A garden has 252 rose plants and 168 lily plants to be planted in rows, each row having the same number of plants of one kind only. Find the greatest number of plants per row and the total number of rows.", hint: "HCF.", why: "", points: [{ p: "252 = 2² × 3² × 7; 168 = 2³ × 3 × 7", m: 1, k: ["2² × 3² × 7", "2³ × 3 × 7"] }, { p: "HCF = 2² × 3 × 7 = 84", m: 1, k: ["84"] }, { p: "Rows: 252/84 = 3, 168/84 = 2", m: 1, k: ["3", "2"] }, { p: "Total rows = 5", m: 1, k: ["5"] }], model: "<p>252 = 2² × 3² × 7 and 168 = 2³ × 3 × 7. HCF = 2² × 3 × 7 = <b>84</b> plants per row.</p><p>Rose rows = 252 ÷ 84 = 3; lily rows = 168 ÷ 84 = 2. Total = <b>5 rows</b>.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "lemma", q: "(a) State the theorem on primes dividing squares and explain why it is true. (b) Use it to prove √3 is irrational. (c) Hence show that 2√3 − 1 is irrational.", hint: "FTA, contradiction.", why: "", points: [{ p: "(a) If prime p divides a², p divides a", m: 1, k: ["divides a"] }, { p: "(a) Primes of a² are those of a, each twice (FTA)", m: 1, k: ["fta", "fundamental", "twice"] }, { p: "(b) Assume √3 = a/b co-prime; 3b² = a² ⇒ 3 | a", m: 1, k: ["3b²", "3 divides a"] }, { p: "(b) a = 3c ⇒ b² = 3c² ⇒ 3 | b; contradiction", m: 1, k: ["3c²", "contradict"] }, { p: "(c) Assume 2√3 − 1 = p/q ⇒ √3 = (p + q)/2q", m: 1, k: ["(p + q)/2q", "p + q"] }, { p: "(c) Rational √3 contradicts (b) ⇒ irrational", m: 1, k: ["contradict", "irrational"] }], model: "<p>(a) <b>Theorem</b>: if a prime p divides a², where a is a positive integer, then p divides a. By the Fundamental Theorem of Arithmetic, if a = p₁p₂…pₙ, then a² = p₁²p₂²…pₙ², so the only primes dividing a² are p₁, …, pₙ — the primes of a. Hence if p divides a², p is one of them and divides a.</p><p>(b) Assume √3 = a/b with a, b co-prime and b ≠ 0. Then <b>3b² = a²</b>, so 3 divides a² and therefore <b>3 divides a</b>. Put a = 3c: 3b² = 9c² ⇒ <b>b² = 3c²</b>, so 3 divides b. Then 3 divides both a and b — a <b>contradiction</b>. So √3 is irrational.</p><p>(c) Assume 2√3 − 1 = p/q (p, q co-prime integers, q ≠ 0). Then 2√3 = (p + q)/q, so <b>√3 = (p + q)/2q</b>, a rational number. This contradicts (b). Hence <b>2√3 − 1 is irrational</b>.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "word", q: "Buses on two routes leave a depot every 12 and 20 minutes. If both leave at 7:00 a.m., they next leave together at:", o: ["8:00 a.m.", "7:32 a.m.", "7:40 a.m.", "9:00 a.m."], a: 0, hint: "LCM 60.", why: "LCM = 60 min ⇒ <b>8:00 a.m.</b>" },
    { id: "q30", t: "comp", d: "C", m: 1, c: "word", q: "A ribbon of 360 cm and another of 420 cm must be cut into equal pieces of the greatest possible length with no waste. Each piece is:", o: ["60 cm", "30 cm", "120 cm", "2520 cm"], a: 0, hint: "HCF.", why: "HCF(360, 420) = <b>60 cm</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "factor", passage: "A teacher writes 588 on the board for a factor-tree game.", q: "The prime factorisation of 588 is:", o: ["2² × 3 × 7²", "2 × 3² × 7²", "2² × 3² × 7", "2³ × 7²"], a: 0, hint: "588 = 4 × 147.", why: "<b>2² × 3 × 7²</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "hcf", passage: "She then writes 252 = 2² × 3² × 7.", q: "HCF of 588 and 252 is:", o: ["84", "42", "28", "168"], a: 0, hint: "2² × 3 × 7.", why: "<b>84</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "prod", passage: "Using the HCF found,", q: "the LCM of 588 and 252 is:", o: ["1764", "882", "3528", "12348"], a: 0, hint: "588 × 252 ÷ 84.", why: "148,176 ÷ 84 = <b>1764</b>." }
  ],
  find: {
    mcq: [
      { s: "Every composite number has one prime fingerprint.", o: ["Fundamental Theorem of Arithmetic", "HCF × LCM rule", "Proof by contradiction", "Rational + irrational"], a: 0, c: "fta", d: "E", why: "<b>FTA</b>." },
      { s: "6ⁿ cannot end in 0.", o: ["Uniqueness of prime factorisation", "LCM rule", "Irrational sums", "Co-prime HCF"], a: 0, c: "fta", d: "M", why: "<b>FTA</b>." },
      { s: "360 → 2 × 180 → … → 2³ × 3² × 5.", o: ["Factor tree", "Proof by contradiction", "HCF word problem", "Irrational product"], a: 0, c: "factor", d: "E", why: "<b>Factor tree</b>." },
      { s: "Smallest powers of common primes.", o: ["HCF", "LCM", "Product rule", "Irrational"], a: 0, c: "hcf", d: "E", why: "<b>HCF</b>." },
      { s: "Greatest powers of all primes.", o: ["LCM", "HCF", "Factor tree", "Lemma"], a: 0, c: "hcf", d: "M", why: "<b>LCM</b>." },
      { s: "p²q and pq³ give p²q³.", o: ["LCM by powers", "HCF by powers", "Irrational proof", "FTA failure"], a: 0, c: "hcf", d: "C", why: "<b>LCM</b>." },
      { s: "12 × 840 = 84 × 120.", o: ["HCF × LCM = product", "FTA", "Proof by contradiction", "Rational sum"], a: 0, c: "prod", d: "M", why: "<b>Product rule</b>." },
      { s: "Fails for 12, 15 and 21.", o: ["Product rule holds only for two numbers", "FTA fails", "HCF is 0", "LCM is infinite"], a: 0, c: "prod", d: "C", why: "<b>Two numbers only</b>." },
      { s: "Bells ring together again.", o: ["LCM word problem", "HCF word problem", "Irrational proof", "Factor tree"], a: 0, c: "word", d: "E", why: "<b>LCM</b>." },
      { s: "Largest equal packets with no waste.", o: ["HCF word problem", "LCM word problem", "Proof", "Lemma"], a: 0, c: "word", d: "M", why: "<b>HCF</b>." },
      { s: "3 divides a² so 3 divides a.", o: ["Prime-divides-square theorem", "LCM rule", "Irrational sum", "Factor tree"], a: 0, c: "lemma", d: "M", why: "<b>Lemma</b>." },
      { s: "Assume a/b co-prime, reach a common factor.", o: ["Proof of irrationality by contradiction", "HCF method", "LCM method", "FTA statement"], a: 0, c: "proof", d: "E", why: "<b>Contradiction</b>." },
      { s: "b² = 2c², so 2 divides b too.", o: ["Step in proving √2 irrational", "Finding LCM", "Factor tree", "Product rule"], a: 0, c: "proof", d: "C", why: "<b>√2 proof</b>." },
      { s: "√5 = (a − 3b)/2b would be rational.", o: ["Proving 3 + 2√5 irrational", "Finding HCF", "FTA", "LCM problem"], a: 0, c: "ops", d: "M", why: "<b>Irrational sum proof</b>." },
      { s: "√2 × √2 = 2.", o: ["Irrationals can multiply to a rational", "Rational + irrational", "FTA", "HCF of co-primes"], a: 0, c: "ops", d: "C", why: "<b>Product example</b>." },
      { s: "7 + √3 stays irrational.", o: ["Rational + irrational = irrational", "Irrational × irrational", "HCF rule", "LCM rule"], a: 0, c: "ops", d: "E", why: "<b>Sum rule</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Unique apart from order.", "Fundamental Theorem of Arithmetic", "fta"], ["Lowest and highest powers.", "HCF and LCM by prime factorisation", "hcf"], ["a × b = HCF × LCM.", "HCF × LCM = product of two numbers", "prod"], ["Bells and packets.", "HCF and LCM word problems", "word"], ["Co-prime contradiction.", "Proof of irrationality", "proof"], ["3 + 2√5.", "Operations with rational and irrational numbers", "ops"]] }
    ],
    wrong: [
      { stmts: ["HCF uses the smallest powers.", "LCM uses the greatest powers.", "HCF × LCM = product for any three numbers.", "HCF of co-primes is 1."], a: 2, c: "prod", why: "It holds only for <b>two</b> numbers." },
      { stmts: ["√2 is irrational.", "√49 is irrational.", "√3 is irrational.", "π is irrational."], a: 1, c: "ops", why: "√49 = <b>7</b>, rational." },
      { stmts: ["Assume √2 = a/b with a, b co-prime.", "Then 2b² = a².", "Then a is odd.", "So 2 divides both a and b — contradiction."], a: 2, c: "proof", why: "2 divides a, so a is <b>even</b>." }
    ],
    para: [
      { target: "HCF and LCM word problems", c: "word", sents: ["A principal planned a sports day.", "She wanted 96 boys and 72 girls in equal teams of the largest size, so she found the HCF.", "The ground was dusty.", "Lunch was served at noon."], a: 1, why: "<b>HCF problem</b>." },
      { target: "Proof of irrationality", c: "proof", sents: ["A student opened her notebook.", "She assumed √3 = a/b in lowest terms and showed 3 must divide both a and b.", "Her pen was blue.", "It was raining outside."], a: 1, why: "<b>Irrationality proof</b>." },
      { target: "Fundamental Theorem of Arithmetic", c: "fta", sents: ["Two friends factorised 924 separately.", "Both found 2² × 3 × 7 × 11, just written in a different order.", "They drank tea.", "The fan was slow."], a: 1, why: "<b>FTA</b>." }
    ],
    explain: [
      { s: "4ⁿ never ends in zero.", o: ["Its factorisation has no 5", "4 is even", "4 is a square", "n is odd"], a: 0, c: "fta", why: "<b>No factor 5</b>." },
      { s: "HCF of 17 and 23 is 1.", o: ["They are co-prime (distinct primes)", "Both are odd", "Their sum is 40", "They are composite"], a: 0, c: "hcf", why: "<b>Co-prime</b>." },
      { s: "3 + 2√5 is irrational.", o: ["Otherwise √5 would be rational", "3 is odd", "2√5 is rational", "All sums are irrational"], a: 0, c: "ops", why: "<b>√5 irrational</b>." },
      { s: "In the √2 proof, a and b are taken co-prime.", o: ["Any fraction can be reduced to lowest terms", "Primes are odd", "b must be 2", "a must be 1"], a: 0, c: "proof", why: "<b>Lowest terms</b>." }
    ]
  }
});
