/* Printable packs · Class XI BST · Unit 1 Business, Trade and Commerce. Original cases. */
module.exports = ({ T }) => ({
num: "1", unit: "Unit", cls: "XI", title: "Business, Trade and Commerce",
passMeta: "Free printable CBSE Class XI Business Studies pack on Business, Trade and Commerce for weak students: business vs profession vs employment, classification of business activities, auxiliaries to trade, business risks, with solved and practice cases.",
topMeta: "Free printable CBSE Class XI Business Studies Business, Trade and Commerce pack for full marks: types of industry, objectives of business, causes of business risk, starting a business, traps and HOTS cases with answer key.",
passCard: "For students who find BST hard: about 4 pages. Business vs profession vs employment, types of industry, auxiliaries to trade and business risks as clue tables, solved cases (incl. a 6-mark case), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: types of industry, objectives of business, causes of business risk, starting a business, a trap sheet, HOTS cases and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  pages: 4,
  lead: "Most questions here come from <b>4 topics</b>: business vs profession vs employment, <b>types of business activity</b>, <b>auxiliaries to trade</b> and <b>business risk</b>. Learn the clue words.",
  topics: [
    { h: "Business, profession or employment?", html: T(["Basis", "Business", "Profession", "Employment"], [
        ["Start", "Entrepreneur's decision", "Membership of a professional body", "Appointment letter"],
        ["Qualification", "None needed", "Special qualification", "As set by employer"],
        ["Reward", "Profit", "Professional fee", "Salary / wage"],
        ["Risk", "High", "Low", "No risk"],
        ["Example", "Shop owner", "Doctor, CA, lawyer", "Bank clerk"]
      ]) },
    { h: "Types of industry", html: T(["If the case says…", "Type"], [
        ["\"mining coal / fishing in the sea\"", "Primary · Extractive"],
        ["\"breeding cattle / nursery plants\"", "Primary · Genetic"],
        ["\"refining crude oil into petrol and diesel\"", "Secondary · Manufacturing · Analytical"],
        ["\"mixing materials to make cement\"", "Secondary · Manufacturing · Synthetical"],
        ["\"sugar or paper through many stages\"", "Secondary · Manufacturing · Processing"],
        ["\"putting parts together to make cars\"", "Secondary · Manufacturing · Assembling"],
        ["\"building roads and dams\"", "Secondary · Construction"]
      ]) },
    { h: "Auxiliaries to trade", html: T(["Auxiliary", "Removes the hindrance of…"], [
        ["Transport", "<b>Place</b>"], ["Banking", "<b>Finance</b>"], ["Insurance", "<b>Risk</b>"],
        ["Warehousing", "<b>Time</b> (storage)"], ["Advertising", "<b>Information</b>"]
      ]) },
    { h: "Business risk", html: T(["Cause", "Example"], [
        ["Natural", "Flood, earthquake, drought"],
        ["Human", "Theft, strike, carelessness of staff, dishonesty"],
        ["Economic", "Change in demand, competition, price changes, technology"],
        ["Other", "Political changes, war, government policy"]
      ]) + '\n  <p style="font-size:13px"><b>Nature:</b> risk arises from <b>uncertainty</b>; it is an <b>essential part</b> of business; degree depends on <b>size and nature</b>; <b>profit is the reward</b> for risk.</p>' }
  ],
  facts: [
    "<b>Business</b>: economic activity of producing or buying and selling goods/services regularly for <b>profit</b>.",
    "<b>Commerce</b> = Trade + Auxiliaries to trade.",
    "<b>Industry</b> is primary, secondary or tertiary (services).",
    "Business is an <b>economic activity</b>; a mother cooking for her family is not.",
    "<b>Profit</b> is the main objective, but not the only one."
  ],
  solved: [
    { t: "Solved 1 · Types of industry", m: 3, c: "Ramesh runs a fish farm; his brother mines limestone; their cousin assembles mobile phones.",
      q: "Identify the type of industry in each.",
      a: ["Fish farm: <b>genetic</b> (primary). <span class=\"mk\">(1)</span>", "Limestone mining: <b>extractive</b> (primary). Phone assembly: <b>manufacturing, assembling</b> (secondary). <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · Profession", m: 3, c: "Priya qualified as a chartered accountant, joined ICAI and opened her own office, charging a fee for audits.",
      q: "Is this business, profession or employment? Give two features.",
      a: ["<b>Profession</b>. <span class=\"mk\">(1)</span>", "Needs a <b>special qualification</b> and <b>membership of a professional body</b> (ICAI) with a code of conduct; reward is a <b>fee</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Auxiliaries", m: 3, c: "A mango trader stores fruit in a cold storage, takes a bank loan and insures his truck.",
      q: "Identify the three auxiliaries and the hindrance each removes.",
      a: ["Cold storage: <b>warehousing</b> (time). Bank loan: <b>banking</b> (finance). Insurance: <b>insurance</b> (risk). <span class=\"mk\">(1 × 3)</span>"] },
    { t: "Solved 4 · Business risk (6 marks)", m: 6, c: "A sugar mill lost cane after floods. A worker stole cash. A new tax on sugar cut its profit.",
      q: "(a) Identify three causes of business risk. (b) Explain three features of business risk.",
      a: ["<b>(a)</b> Flood: <b>natural</b>; theft: <b>human</b>; new tax: <b>other (government policy)</b>. <span class=\"mk\">(1 × 3)</span>",
        "<b>(b)</b> Risk arises from <b>uncertainty</b>; it is an <b>essential part</b> of every business; <b>profit is the reward</b> for taking risk (also: degree depends on nature and size). <span class=\"mk\">(1 × 3)</span>"] }
  ],
  mcq: [
    "Refining crude oil is an example of: (a) analytical (b) synthetical (c) processing (d) assembling industry",
    "Warehousing removes the hindrance of: (a) place (b) time (c) risk (d) finance",
    "Which is NOT a feature of business? (a) Profit motive (b) Risk (c) Regular dealings (d) Professional code of conduct",
    "Commerce includes: (a) trade only (b) trade and auxiliaries (c) industry only (d) manufacturing"
  ],
  practice: [
    { t: "P1 · Manufacturing", m: 3, c: "Classify: (i) making soap by mixing oils and caustic soda (ii) making paper from wood (iii) assembling computers.", n: 3 },
    { t: "P2 · Objectives", m: 3, c: "Explain any three objectives of business other than profit.", n: 4 },
    { t: "P3 · Starting a business", m: 3, c: "State any three factors to consider when starting a business.", n: 4 },
    { t: "P4 · Auxiliaries", m: 3, c: "A company advertises a new product on TV and ships it by rail. Name the auxiliaries and the hindrances they remove.", n: 3 },
    { t: "P5 · Comparison (6 marks)", m: 6, c: "Compare business, profession and employment on any six bases.", n: 9 }
  ],
  key: [
    "<b>P1</b> (i) Synthetical (ii) Processing (iii) Assembling.",
    "<b>P2</b> Any three: market standing; innovation; productivity; physical and financial resources; manager and worker performance; social responsibility.",
    "<b>P3</b> Selection of line of business; size of firm; location; financing; physical facilities; plant layout; competent team; tax planning; launching.",
    "<b>P4</b> Advertising: information. Transport (rail): place.",
    "<b>P5</b> Mode of establishment; nature of work; qualification; reward; capital investment; risk; transfer of interest; code of conduct.",
    "<b>MCQs</b> 1 (a) · 2 (b) · 3 (d) · 4 (b)"
  ]
},
top: {
  weights: [
    ["Business vs profession vs employment", "★★★", "Saying a professional earns profit"],
    ["Classification of industry (cases)", "★★★", "Confusing analytical with processing"],
    ["Business risk: nature and causes", "★★★", "Calling a strike a natural cause"],
    ["Objectives of business", "★★", "Writing only profit"],
    ["Auxiliaries; starting a business", "★★", "Mixing the hindrance removed"]
  ],
  weightNote: "Class XI has no board exam; this follows the CBSE Class XI syllabus, school exam papers modelled on CBSE sample patterns, and NCERT exercises.",
  defs: [
    "<b>Business:</b> an occupation in which people regularly engage in production or purchase and sale of goods and services to earn profit.",
    "<b>Industry:</b> economic activities concerned with raising, producing or processing goods.",
    "<b>Commerce:</b> all activities that remove hindrances in the exchange of goods: trade and auxiliaries to trade.",
    "<b>Business risk:</b> the possibility of inadequate profits or even losses due to uncertainties.",
    "<b>Trade:</b> buying and selling of goods; internal (home) or external (foreign)."
  ],
  traps: [
    ["Refining crude oil is a processing industry.", "<b>False.</b> Analytical (it separates components)."],
    ["Profit is the only objective of business.", "<b>False.</b> Market standing, innovation, productivity, social responsibility too."],
    ["Profession needs membership of a professional body.", "<b>True.</b>"],
    ["Commerce includes industry.", "<b>False.</b> Commerce = trade + auxiliaries."],
    ["Fishing is a genetic industry.", "<b>False.</b> Extractive; fish farming is genetic."],
    ["A strike by workers is a human cause of business risk.", "<b>True.</b>"],
    ["Warehousing removes the hindrance of place.", "<b>False.</b> Time; transport removes place."],
    ["Business risk can be fully eliminated.", "<b>False.</b> It can only be reduced or shared."]
  ],
  extra: [
    { h: "Objectives of business (multiple objectives)", html: T(["Objective", "Meaning"], [
        ["Market standing", "Position of the firm against competitors"],
        ["Innovation", "New ideas and methods"],
        ["Productivity", "Output against input"],
        ["Physical and financial resources", "Acquiring and using them well"],
        ["Earning profits", "To survive and grow"],
        ["Manager and worker performance", "Development and attitude"],
        ["Social responsibility", "Contribute to society"]
      ]) }
  ],
  bad: "Sugar making is analytical industry because sugar is made from cane.",
  good: "Sugar making is a <b>processing</b> industry: the material passes through <b>successive stages</b> (crushing, boiling, crystallising). Analytical industry <b>separates</b> one material into many (crude oil → petrol, diesel).",
  keywords: "economic activity · regular dealings · profit · risk · uncertainty · profession · code of conduct · employment · primary industry · extractive · genetic · manufacturing · analytical · synthetical · processing · assembling · construction · tertiary · commerce · auxiliaries to trade · hindrance · business risk.",
  hots: [
    { t: "H1 · Mixed activities", m: 4, c: "A dairy rears cows, makes cheese from milk, and transports it to cities in its own vans.",
      q: "Classify each activity.",
      a: ["Rearing cows: <b>primary · genetic</b>. Making cheese: <b>secondary · manufacturing · processing</b>. <span class=\"mk\">(2)</span>", "Transport: <b>tertiary · auxiliary to trade (transport)</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Risk and reward", m: 3, c: "\"If there is no risk, there is no profit.\"",
      q: "Explain.",
      a: ["Profit is the <b>reward for bearing risk</b>; the greater the risk, the higher the chance of profit. Risk arises from uncertainty, which every business faces. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Location", m: 4, c: "Before opening a bakery, Arjun checks nearby demand, rent and supply of flour.",
      q: "Identify the factor of starting a business and explain two more.",
      a: ["<b>Location of business</b>. <span class=\"mk\">(1)</span>", "Two more: <b>financing</b> (how much capital and from where); <b>size of the firm</b> (scale of production). Explain each. <span class=\"mk\">(3)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain the classification of business activities with examples.", n: 9 },
    { t: "T2 · Risk", m: 4, c: "Explain the causes of business risk with one example each.", n: 6 },
    { t: "T3 · MCQ", m: 1, c: "Breeding cattle is an example of: (a) extractive (b) genetic (c) construction (d) synthetical industry" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Profit is the reward for risk-taking. R: Business involves uncertainty. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Auxiliaries", m: 3, c: "Explain how banking, insurance and warehousing help trade.", n: 4 }
  ],
  key: [
    "<b>T1</b> Industry: primary (extractive, genetic), secondary (manufacturing: analytical, synthetical, processing, assembling; construction), tertiary. Commerce: trade (internal, external) and auxiliaries.",
    "<b>T2</b> Natural, human, economic, other (political, policy). Examples as in the table.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> Banking: finance; insurance: protects against risk; warehousing: storage removes time gap."
  ]
}
});
