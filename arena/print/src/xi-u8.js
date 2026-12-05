/* Printable packs · Class XI BST · Unit 8 Small Business and Enterprises. MSME limits as revised in 2025. Original cases. */
module.exports = ({ T }) => ({
num: "8", unit: "Unit", cls: "XI", title: "Small Business and Enterprises",
passMeta: "Free printable CBSE Class XI Business Studies Small Business pack for weak students: MSME definitions, role of small business in India and in rural areas, problems, government support, entrepreneurship, with solved and practice cases.",
topMeta: "Free printable CBSE Class XI Business Studies Small Business and Enterprises pack for full marks: MSME classification, problems of small business, NSIC, DIC and other support, entrepreneurship and startups, traps and HOTS cases with answer key.",
passCard: "For students who find BST hard: about 4 pages. MSME classification, role and problems of small business, government support and entrepreneurship as clue tables, solved cases (incl. a 6-mark case), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: MSME classification, problems of small business, NSIC, DIC and other support, entrepreneurship and startups, a trap sheet, HOTS cases and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  pages: 4,
  lead: "Questions ask you to <b>classify an enterprise</b>, explain the <b>role</b> and <b>problems</b> of small business, or name <b>government support</b>. Learn the tables.",
  topics: [
    { h: "MSME classification (investment and turnover)", html: T(["Type", "Investment in plant/equipment up to", "Turnover up to"], [
        ["Micro", "₹2.5 crore", "₹10 crore"],
        ["Small", "₹25 crore", "₹100 crore"],
        ["Medium", "₹125 crore", "₹500 crore"]
      ]) + '\n  <p style="font-size:13px">Limits as revised from 1 April 2025 (Budget 2025-26). NCERT and older books show ₹1 / ₹10 / ₹50 crore investment and ₹5 / ₹50 / ₹250 crore turnover (2020).</p>' },
    { h: "Role of small business in India", html: T(["Role", "Meaning"], [
        ["Employment", "Second-largest employer after agriculture"],
        ["Balanced regional development", "Set up in rural and backward areas"],
        ["Exports", "Large share of India's exports"],
        ["Variety of products", "Wide range of goods"],
        ["Low cost of production", "Local resources, low overheads"],
        ["Quick decisions", "Owner-managed, flexible"],
        ["Entrepreneurship", "Self-employment opportunities"]
      ]) },
    { h: "Problems of small business", html: T(["Problem", "Meaning"], [
        ["Finance", "Little capital, low creditworthiness"],
        ["Raw materials", "Poor quality, high prices, small quantities"],
        ["Managerial skills", "Owner lacks all-round management skills"],
        ["Marketing", "Weak market reach, middlemen exploit"],
        ["Quality", "Cannot meet standards"],
        ["Capacity utilisation", "Low demand leads to idle capacity"],
        ["Technology", "Outdated methods"],
        ["Sickness and global competition", "Units fall sick; cheap imports"]
      ]) },
    { h: "Government support", html: T(["Body / scheme", "Help"], [
        ["NSIC (1955)", "Machinery on hire-purchase, marketing, technology"],
        ["DIC (District Industries Centre)", "Single-window support at district level"],
        ["SIDBI", "Finance for small industries"],
        ["NABARD", "Rural industries and credit"],
        ["Startup India, Udyam registration", "Easier registration, funding, tax benefits"]
      ]) }
  ],
  facts: [
    "MSMEs are classified on <b>investment in plant and machinery/equipment</b> and <b>turnover</b>.",
    "<b>Cottage industries</b> use family labour, simple tools and local materials.",
    "Small businesses are the <b>second-largest employer</b> in India after agriculture.",
    "<b>DICs</b> were set up in <b>1978</b> as a single-window agency.",
    "<b>Entrepreneurship</b> = setting up one's own business as opposed to seeking a job."
  ],
  solved: [
    { t: "Solved 1 · Classify", m: 3, c: "A unit has ₹15 crore in machinery and a turnover of ₹80 crore.",
      q: "Classify it under the current MSME limits.",
      a: ["Investment ≤ ₹25 crore and turnover ≤ ₹100 crore, but above the micro limits. <span class=\"mk\">(2)</span>", "It is a <b>small</b> enterprise. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Rural role", m: 3, c: "A village pottery unit employs 30 local women and sells to city shops.",
      q: "Explain three roles of small business shown.",
      a: ["<b>Employment</b> generation; <b>balanced regional development</b> (rural area); <b>use of local resources</b> and skills / women's empowerment. <span class=\"mk\">(1 × 3)</span>"] },
    { t: "Solved 3 · Problem", m: 3, c: "A small toy maker gets supplies late, at high prices, and cannot match the quality of imports.",
      q: "Identify three problems.",
      a: ["Problems of <b>raw materials</b>; <b>quality</b>; <b>global competition</b>. <span class=\"mk\">(1 × 3)</span>"] },
    { t: "Solved 4 · Government support (6 marks)", m: 6, c: "Asha wants to start a small food-processing unit in her district but lacks finance, machines and guidance.",
      q: "Suggest three government bodies/schemes and how each helps.",
      a: ["<b>DIC</b>: single-window guidance, registration, help with project report. <span class=\"mk\">(2)</span>",
        "<b>NSIC</b>: machinery on hire-purchase, marketing support. <span class=\"mk\">(2)</span>",
        "<b>SIDBI</b> / bank loans under schemes (e.g. MUDRA): finance at reasonable rates. <span class=\"mk\">(2)</span>"] }
  ],
  mcq: [
    "MSMEs are classified on investment and: (a) employment (b) turnover (c) location (d) profit",
    "Cottage industries mainly use: (a) foreign technology (b) family labour (c) large factories (d) imported materials",
    "NSIC was set up in: (a) 1955 (b) 1978 (c) 1990 (d) 2006",
    "Which is NOT a problem of small business? (a) Finance (b) Marketing (c) Quick decisions (d) Technology"
  ],
  practice: [
    { t: "P1 · Classify", m: 3, c: "Classify: (i) ₹1 crore investment, ₹6 crore turnover (ii) ₹100 crore investment, ₹400 crore turnover.", n: 3 },
    { t: "P2 · Cottage industry", m: 3, c: "State three features of cottage industries.", n: 4 },
    { t: "P3 · DIC", m: 3, c: "What is a District Industries Centre? How does it help small units?", n: 4 },
    { t: "P4 · Marketing problem", m: 3, c: "Why do small firms find marketing difficult? Give three reasons.", n: 4 },
    { t: "P5 · Role (6 marks)", m: 6, c: "Explain the role of small business in India.", n: 8 }
  ],
  key: [
    "<b>P1</b> (i) <b>Micro</b> (ii) <b>Medium</b>.",
    "<b>P2</b> Organised by individuals with family labour; simple tools; local raw materials; small capital; production at home.",
    "<b>P3</b> District-level single-window agency (since 1978) for guidance, registration, credit facilitation and support for small and village industries.",
    "<b>P4</b> Weak market reach; depend on middlemen; no brand or advertising budget; little market information.",
    "<b>P5</b> Employment; balanced regional development; exports; variety of goods; low cost; quick decisions; entrepreneurship.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (a) · 4 (c)"
  ]
},
top: {
  weights: [
    ["Role of small business (India and rural areas)", "★★★", "Writing points without explanation"],
    ["Problems of small business", "★★★", "Listing problems of large firms"],
    ["Government support (NSIC, DIC, SIDBI)", "★★★", "Confusing NSIC and DIC"],
    ["MSME classification", "★★", "Using only investment, not turnover"],
    ["Entrepreneurship and startups", "★★", "Calling every job holder an entrepreneur"]
  ],
  weightNote: "Class XI has no board exam; this follows the CBSE Class XI syllabus, school exam papers modelled on CBSE sample patterns, and NCERT exercises. MSME limits follow the 2025 revision.",
  defs: [
    "<b>MSME:</b> micro, small and medium enterprises, classified by investment in plant and machinery/equipment and turnover.",
    "<b>Cottage industry:</b> small units run at home with family labour and simple tools.",
    "<b>Village industry:</b> an industry in a rural area producing goods or services with low fixed capital per worker.",
    "<b>Sickness:</b> a unit unable to meet its obligations and running at a loss for a long time.",
    "<b>Entrepreneurship:</b> the process of setting up one's own business, bearing risk for profit."
  ],
  traps: [
    ["MSMEs are classified only on investment.", "<b>False.</b> Investment and turnover."],
    ["Small businesses are the largest employer in India.", "<b>False.</b> Second after agriculture."],
    ["Cottage industries use family labour.", "<b>True.</b>"],
    ["DIC is a single-window agency at district level.", "<b>True.</b>"],
    ["NSIC gives machinery on hire-purchase.", "<b>True.</b>"],
    ["Small firms find it easy to raise finance.", "<b>False.</b> Finance is a major problem."],
    ["Quick decision-making is a problem of small business.", "<b>False.</b> It is a strength."],
    ["SIDBI provides finance to small industries.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Role of small business in rural India", html: T(["Role", "How"], [
        ["Rural employment", "Jobs near home; less migration"],
        ["Use of local resources and skills", "Pottery, handloom, food processing"],
        ["Reduce poverty and inequality", "Income spread widely"],
        ["Women's empowerment", "Work from home, SHG-linked units"]
      ]) }
  ],
  bad: "Small business is important because it is small.",
  good: "Small business is important because it gives <b>employment</b> (second only to agriculture), aids <b>balanced regional development</b>, contributes to <b>exports</b> and supports <b>entrepreneurship</b> with low capital.",
  keywords: "MSME · micro · small · medium · investment · turnover · Udyam · cottage industry · village industry · employment · balanced regional development · exports · low cost · finance · raw materials · marketing · quality · technology · sickness · NSIC · DIC · SIDBI · NABARD · Startup India · entrepreneurship.",
  hots: [
    { t: "H1 · Classify three units", m: 3, c: "(i) ₹2 crore investment, ₹8 crore turnover (ii) ₹20 crore, ₹90 crore (iii) ₹120 crore, ₹450 crore.",
      q: "Classify each.",
      a: ["(i) <b>Micro</b> (ii) <b>Small</b> (iii) <b>Medium</b>. <span class=\"mk\">(1 × 3)</span>"] },
    { t: "H2 · Sick unit", m: 4, c: "A small unit has made losses for three years, cannot repay loans and runs at 30% capacity.",
      q: "Name the situation and give two causes and one remedy.",
      a: ["<b>Industrial sickness</b>. <span class=\"mk\">(1)</span>", "Causes: shortage of finance, poor management, low demand / outdated technology. Remedy: restructuring with bank and government help; technology upgrade. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Global competition", m: 4, c: "Cheap imported LED bulbs threaten small Indian makers.",
      q: "Suggest two strategies for the small makers and one for the government.",
      a: ["Makers: <b>improve quality</b> and get BIS certification; form <b>clusters</b> to buy inputs and market together. <span class=\"mk\">(2)</span>", "Government: credit and technology support, or anti-dumping duty if imports are unfairly cheap. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain any six problems faced by small businesses in India.", n: 9 },
    { t: "T2 · NSIC and DIC", m: 4, c: "Explain the role of NSIC and DIC in supporting small business.", n: 6 },
    { t: "T3 · MCQ", m: 1, c: "A unit with ₹30 crore investment and ₹150 crore turnover is: (a) micro (b) small (c) medium (d) large" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Small businesses help balanced regional development. R: They can be set up in rural and backward areas with low capital. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Entrepreneurship", m: 3, c: "State three features of entrepreneurship.", n: 4 }
  ],
  key: [
    "<b>T1</b> Finance; raw materials; managerial skills; marketing; quality; capacity utilisation; technology; sickness; global competition.",
    "<b>T2</b> NSIC: hire-purchase of machinery, marketing, technology support. DIC: single window at district level for registration, guidance and credit linkages.",
    "<b>T3</b> (c).",
    "<b>T4</b> (a).",
    "<b>T5</b> Systematic activity; lawful and purposeful; innovation; organisation of production; risk-taking."
  ]
}
});
