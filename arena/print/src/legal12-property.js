/* Printable packs · Class XII Legal Studies · Unit 3C Law of Property. Original questions. */
module.exports = ({ T, PR }) => ({
num: "3C", unit: "Unit", subject: "Legal Studies", title: "Law of Property",
...PR.theory,
passMeta: "Free printable CBSE Class XII Legal Studies Law of Property pack for weak students: kinds of property, Transfer of Property Act, sale, mortgage, lease, gift, exchange, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Legal Studies Law of Property pack for full marks: movable vs immovable, tangible vs intangible, modes of transfer, essentials of sale and gift, kinds of mortgage, traps and HOTS questions with answer key.",
passCard: "For students who find Legal Studies hard: about 4 pages. Kinds of property and the modes of transfer as clue tables, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: kinds of property, sale, mortgage, lease, gift and exchange with sections, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.theoryPass,
  pages: 4,
  lead: "Questions ask you to <b>classify property</b> or <b>identify the mode of transfer</b> under the <b>Transfer of Property Act, 1882</b>. Learn the clue table with sections.",
  topics: [
    { h: "Identify the transfer", html: T(["If the case says…", "Mode", "Section"], [
        ["\"ownership passes for a price\"", "Sale", "s.54"],
        ["\"interest given as security for a loan\"", "Mortgage", "s.58"],
        ["\"right to enjoy for a period for rent\"", "Lease", "s.105"],
        ["\"ownership passes free, voluntarily, without consideration\"", "Gift", "s.122"],
        ["\"ownership of one thing for ownership of another, not money\"", "Exchange", "s.118"]
      ]) },
    { h: "Kinds of property", html: T(["Kind", "Example"], [
        ["Movable", "Car, furniture, shares"],
        ["Immovable", "Land, building, things attached to the earth"],
        ["Tangible (corporeal)", "Can be touched: house, gold"],
        ["Intangible (incorporeal)", "Patent, copyright, goodwill, easement"],
        ["Public / private", "Park owned by the State / a person's house"]
      ]) },
    { h: "Registration rules", html: T(["Transfer", "Writing and registration"], [
        ["Sale of immovable property ₹100 or more", "Registered instrument"],
        ["Gift of immovable property", "Registered, signed by donor, attested by two witnesses"],
        ["Lease from year to year or over one year", "Registered instrument"],
        ["Simple mortgage", "Registered, attested by two witnesses, where the principal is ₹100 or more"]
      ]) },
    { h: "Kinds of mortgage (s.58)", html: T(["Kind", "Feature"], [
        ["Simple", "No possession; personal liability to repay"],
        ["Usufructuary", "Possession and income go to the lender"],
        ["English", "Property transferred absolutely, re-transfer on repayment"],
        ["By deposit of title deeds (equitable)", "Deeds deposited in notified towns"],
        ["Conditional sale, anomalous", "Ostensible sale; mixed forms"]
      ]) }
  ],
  facts: [
    "<b>Transfer of property</b> (s.5): an act by which a living person conveys property to another living person.",
    "Property which <b>cannot</b> be transferred (s.6): mere chance of inheritance, right to sue, public office, pensions, easement apart from land.",
    "<b>Easement</b> = right to use another's land for a limited purpose (e.g. right of way).",
    "A gift can be <b>revoked</b> in limited cases (e.g. agreed condition, fraud).",
    "The <b>donee</b> must accept a gift during the donor's lifetime."
  ],
  solved: [
    { t: "Solved 1 · Mode", m: 3, c: "Meena lets Arun live in her flat for 11 months for ₹15,000 a month.",
      q: "Identify the transfer and its section.",
      a: ["<b>Lease</b> (s.105): transfer of a right to enjoy immovable property for a period in return for rent. <span class=\"mk\">(3)</span>"] },
    { t: "Solved 2 · Gift", m: 3, c: "Grandfather hands over a plot to his granddaughter by an unregistered letter. He dies before she accepts.",
      q: "Is the gift valid? Give two reasons.",
      a: ["<b>No.</b> A gift of immovable property must be by a <b>registered instrument</b> attested by two witnesses (s.123). <span class=\"mk\">(1½)</span>", "Acceptance must be made <b>during the donor's lifetime</b>; she did not accept in time (s.122). <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 3 · Kind", m: 3, c: "Classify: (i) a mango tree growing on land (ii) a trademark (iii) a car.",
      q: "State movable/immovable and tangible/intangible.",
      a: ["(i) Immovable, tangible (attached to earth). (ii) Movable, intangible. (iii) Movable, tangible. <span class=\"mk\">(1 × 3)</span>"] },
    { t: "Solved 4 · Sale (6 marks)", m: 6, c: "Rahul agrees to buy a shop worth ₹40 lakh from Kavita. They sign a simple paper and he pays ₹5 lakh.",
      q: "Explain the essentials of a valid sale and say whether ownership has passed.",
      a: ["Essentials: <b>competent parties</b>; <b>subject matter</b> (transferable property); <b>price</b> in money; <b>transfer of ownership</b>; <b>registered instrument</b> for immovable property of ₹100 or more. <span class=\"mk\">(4)</span>",
        "Ownership has <b>not passed</b>: there is only an agreement (contract for sale) and no registered sale deed. <span class=\"mk\">(2)</span>"] }
  ],
  mcq: [
    "The Transfer of Property Act was passed in: (a) 1872 (b) 1882 (c) 1908 (d) 1963",
    "Ownership passing for a price is: (a) gift (b) sale (c) lease (d) mortgage",
    "A patent is: (a) tangible movable (b) intangible property (c) immovable (d) not property",
    "Possession given to the mortgagee who takes the income is a/an: (a) simple (b) usufructuary (c) English (d) equitable mortgage"
  ],
  practice: [
    { t: "P1 · Exchange", m: 3, c: "Explain exchange with an example and its section.", n: 3 },
    { t: "P2 · s.6", m: 3, c: "State three kinds of property that cannot be transferred.", n: 3 },
    { t: "P3 · Mortgage", m: 3, c: "Define mortgage and name three kinds.", n: 3 },
    { t: "P4 · Lease vs licence", m: 3, c: "State three differences between a lease and a licence.", n: 4 },
    { t: "P5 · Gift (6 marks)", m: 6, c: "Explain the essentials of a valid gift.", n: 8 }
  ],
  key: [
    "<b>P1</b> s.118: mutual transfer of ownership of one thing for another, neither being money only; e.g. swapping a plot for a flat.",
    "<b>P2</b> Chance of inheritance (spes successionis); mere right to sue; public office; pension; easement apart from the dominant land.",
    "<b>P3</b> s.58: transfer of interest in immovable property to secure a loan. Simple, usufructuary, English, deposit of title deeds, conditional sale.",
    "<b>P4</b> Lease transfers an interest; licence only permission. Lease is transferable; licence personal. Lease usually not revocable at will.",
    "<b>P5</b> Transfer of ownership; existing property; voluntary; without consideration; acceptance in donor's lifetime; registration for immovable (s.123).",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  weightNote: "Based on the CBSE Legal Studies sample papers (2023-24 to 2026-27), recent board papers and the syllabus. Business laws together carry about 20 marks.",
  weights: [
    ["Modes of transfer with sections", "★★★", "Wrong section numbers"],
    ["Kinds of property", "★★★", "Calling a tree movable"],
    ["Essentials of sale and gift", "★★★", "Missing registration"],
    ["Kinds of mortgage", "★★", "Mixing simple and usufructuary"],
    ["Non-transferable property (s.6)", "★★", "Vague answers"]
  ],
  defs: [
    "<b>Sale (s.54):</b> transfer of ownership in exchange for a price paid or promised.",
    "<b>Mortgage (s.58):</b> transfer of an interest in specific immovable property to secure a loan.",
    "<b>Lease (s.105):</b> transfer of a right to enjoy immovable property for a time, in return for a price or rent.",
    "<b>Gift (s.122):</b> voluntary transfer of existing property without consideration, accepted by the donee.",
    "<b>Exchange (s.118):</b> mutual transfer of ownership of one thing for another, neither or both being money only."
  ],
  traps: [
    ["A gift can be made of future property.", "<b>False.</b> Only existing property."],
    ["A sale needs a price in money.", "<b>True.</b> Otherwise it is an exchange."],
    ["A right to sue can be transferred.", "<b>False.</b> s.6(e)."],
    ["Lease of land for 11 months needs registration.", "<b>False.</b> Needed for year-to-year or over one year."],
    ["Standing trees are immovable property.", "<b>True.</b> Attached to the earth (but standing timber is movable)."],
    ["In a usufructuary mortgage, the lender gets possession.", "<b>True.</b>"],
    ["Acceptance of a gift can be after the donor's death.", "<b>False.</b> During lifetime."],
    ["Goodwill is intangible property.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Sale vs agreement to sell", html: T(["Basis", "Sale", "Agreement to sell"], [
        ["Ownership", "Passes at once", "Passes later"],
        ["Document", "Registered sale deed", "Contract only"],
        ["Remedy on breach", "Suit for price", "Damages or specific performance"]
      ]) }
  ],
  bad: "It is a sale because money was paid.",
  good: "It is only an <b>agreement to sell</b>: a sale of immovable property worth ₹100 or more is complete only by a <b>registered instrument</b> (s.54); until then ownership does not pass.",
  keywords: "property · movable · immovable · tangible · intangible · Transfer of Property Act 1882 · s.5 transfer · s.6 non-transferable · sale s.54 · mortgage s.58 · simple · usufructuary · English · equitable · lease s.105 · exchange s.118 · gift s.122 · s.123 registration · easement · licence.",
  hots: [
    { t: "H1 · Four transfers", m: 4, c: "(i) A gives his flat to his niece out of love. (ii) B swaps his car for C's bike. (iii) D gives his land to a bank as security and keeps using it. (iv) E rents a shop for five years.",
      q: "Identify each.",
      a: ["(i) <b>Gift</b> (ii) <b>Exchange</b> (iii) <b>Simple mortgage</b> (iv) <b>Lease</b> (must be registered). <span class=\"mk\">(1 × 4)</span>"] },
    { t: "H2 · Chance of inheritance", m: 3, c: "A son sells his expected share in his living father's house to a friend.",
      q: "Is this valid?",
      a: ["<b>No.</b> A mere <b>chance of succession</b> (spes successionis) cannot be transferred under <b>s.6(a)</b>. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Revoking gift", m: 4, c: "Father gifts a house to his son on the agreed condition that the son will maintain him. The son refuses.",
      q: "Can the gift be revoked? Explain.",
      a: ["<b>Yes</b>, a gift may be revoked if made on a condition agreed by both and the condition is not met (s.126). <span class=\"mk\">(2)</span>", "Also, under the Maintenance and Welfare of Parents and Senior Citizens Act 2007 (s.23), such a transfer may be declared void. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain the different kinds of mortgage under s.58.", n: 9 },
    { t: "T2 · Kinds", m: 4, c: "Distinguish movable and immovable property, and tangible and intangible property, with examples.", n: 5 },
    { t: "T3 · MCQ", m: 1, c: "A transfer of the right to enjoy property for rent is: (a) sale (b) lease (c) gift (d) exchange" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: A gift of immovable property needs a registered deed. R: s.123 requires registration attested by two witnesses. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Easement", m: 3, c: "What is an easement? Give two examples.", n: 3 }
  ],
  key: [
    "<b>T1</b> Simple; by conditional sale; usufructuary; English; by deposit of title deeds; anomalous, with features.",
    "<b>T2</b> Movable vs immovable (attached to earth); tangible vs intangible (can be touched), with examples.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> Right to use another's land for a limited purpose; e.g. right of way, right to light and air."
  ]
}
});
