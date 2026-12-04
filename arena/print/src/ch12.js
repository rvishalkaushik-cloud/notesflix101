/* Printable packs · Class XII BST · Ch 12 Consumer Protection (CPA 2019; pecuniary limits per the 2021 Jurisdiction Rules). Original cases. */
module.exports = ({ T }) => ({
num: "12", title: "Consumer Protection",
passMeta: "Free printable CBSE Class XII Business Studies Chapter 12 Consumer Protection pack for students who find BST hard: consumer rights, responsibilities, redressal machinery and reliefs as clue-word tables, solved case studies including 6-mark cases, and practice cases.",
topMeta: "Free printable CBSE Class XII Business Studies Chapter 12 Consumer Protection pack for students aiming at full marks: CPA 2019 rights, appeal routes, pecuniary limits, reliefs, quality marks, 1-mark traps, HOTS cases with answer key.",
passCard: "For students who find BST hard: about 5 pages. Consumer rights, responsibilities, redressal machinery (with appeals) and reliefs as clue-word tables, solved case studies (incl. a 6-mark case), practice cases and MCQs. Free to view, print and download as PDF.",
topCard: "For full marks: marking-scheme keywords, rights vs responsibilities, appeal routes and limits, reliefs, quality marks, trap sheet, HOTS cases and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  pages: 5,
  lead: "Most questions here come from <b>4 topics</b>: Consumer rights, Consumer responsibilities, Redressal machinery (where to complain and appeal), and Reliefs. Learn the <b>clue words</b>.",
  topics: [
    { h: "Consumer rights (CPA 2019)", html: T(["If the case says…", "Right"], [
        ["\"pressure cooker burst; product was unsafe\"", "Right to safety"],
        ["\"label did not show expiry date / ingredients\"", "Right to be informed"],
        ["\"shopkeeper forced me to buy only one brand\"", "Right to choose (be assured of variety at fair prices)"],
        ["\"company's grievance cell listened to my complaint\"", "Right to be heard"],
        ["\"got a replacement / refund / compensation\"", "Right to seek redressal"],
        ["\"learnt my rights from a ‘Jago Grahak Jago’ ad\"", "Right to consumer education"]
      ]) },
    { h: "Consumer responsibilities", html: T(["If the case says…", "Responsibility"], [
        ["\"did not ask for a bill\"", "Ask for a cash memo"],
        ["\"bought a heater without the ISI mark\"", "Buy only standardised goods (ISI, Agmark, Hallmark, FSSAI)"],
        ["\"did not read the expiry date / instructions\"", "Read labels carefully"],
        ["\"did not learn how to use it safely\"", "Learn about risks"],
        ["\"kept quiet even when overcharged\"", "Assert yourself to get a fair deal"],
        ["\"did not complain about a defect\"", "File a complaint"],
        ["\"threw plastic everywhere\"", "Respect the environment"],
        ["\"bought from the black market\"", "Be honest in dealings"]
      ]) },
    { h: "Redressal machinery (where to go)", html: T(["Commission", "Value of goods/services paid", "Appeal against its order"], [
        ["<b>District Commission</b>", "up to ₹50 lakh", "to the <b>State</b> Commission within <b>45 days</b>"],
        ["<b>State Commission</b>", "above ₹50 lakh up to ₹2 crore", "to the <b>National</b> Commission within <b>30 days</b>"],
        ["<b>National Commission</b>", "above ₹2 crore", "to the <b>Supreme Court</b> within <b>30 days</b>"]
      ]) + '\n  <p style="font-size:13px">Limits as per the 2021 Jurisdiction Rules. Older books show ₹1 crore / ₹10 crore. <b>Who can complain:</b> a consumer · a registered consumer association · Central or State Government · one or more consumers for many with the same interest · legal heir of a dead consumer · parent or guardian of a minor.</p>' },
    { h: "Reliefs (what the Commission can order)", html: '<div class="box"><ol>\n    <li><b>Remove the defect</b> in goods or deficiency in service.</li>\n    <li><b>Replace</b> the product with a new defect-free one.</li>\n    <li><b>Refund</b> the price paid.</li>\n    <li>Pay <b>compensation</b> for loss or injury.</li>\n    <li>Pay <b>punitive damages</b> in suitable cases.</li>\n    <li><b>Discontinue</b> the unfair or restrictive trade practice.</li>\n    <li><b>Stop selling / withdraw</b> hazardous goods.</li>\n    <li>Issue a <b>corrective advertisement</b>.</li>\n  </ol></div>' }
  ],
  facts: [
    "A person who buys goods for <b>resale or commercial purpose</b> is <b>not</b> a consumer.",
    "<b>CCPA</b> (Central Consumer Protection Authority) acts against <b>unfair trade practices</b> and misleading ads.",
    "<b>ISI</b> = industrial goods · <b>Agmark</b> = agricultural produce · <b>Hallmark</b> = gold jewellery · <b>FSSAI</b> = food.",
    "Consumer protection matters to consumers because of <b>ignorance</b>, being <b>unorganised</b> and <b>widespread exploitation</b>.",
    "It matters to business because of <b>long-term interest</b>, use of society's resources, <b>social responsibility</b>, moral justification and avoiding government intervention."
  ],
  solved: [
    { t: "Solved 1 · Rights", m: 3, c: "Neha bought a hair dryer that gave her an electric shock. The box did not mention any safety warnings. She complained, and the company replaced it.",
      q: "Identify the three rights involved.",
      a: ["(i) <b>Right to safety</b>: “gave her an electric shock”. <span class=\"mk\">(1)</span>", "(ii) <b>Right to be informed</b>: “box did not mention any safety warnings”. <span class=\"mk\">(1)</span>", "(iii) <b>Right to seek redressal</b>: “company replaced it”. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Responsibilities", m: 3, c: "Arun bought a gold chain without checking for the Hallmark and did not take a bill. Later he found the gold was impure.",
      q: "Identify two responsibilities Arun ignored.",
      a: ["(i) <b>Buy only standardised goods</b>: “without checking for the Hallmark”. <span class=\"mk\">(1½)</span>", "(ii) <b>Ask for a cash memo</b>: “did not take a bill”; without it he cannot prove the purchase. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 3 · Redressal", m: 3, c: "Mrs. Joshi paid ₹35 lakh for a flat whose builder delayed possession by two years.",
      q: "Where should she file the complaint? If unhappy with its order, where and within how many days can she appeal?",
      a: ["<b>District Commission</b> (value up to ₹50 lakh). <span class=\"mk\">(1)</span>", "Appeal to the <b>State Commission</b> within <b>45 days</b> of the order. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 4 · Rights + reliefs (6-mark case)", m: 6, c: "Kabir bought a mixer-grinder for ₹6,000. The shopkeeper had refused to show him other brands. The motor burnt out in a week, and the shop's helpdesk refused to listen. Kabir went to the District Commission, which ordered the seller to replace the mixer and pay ₹2,000 for his trouble.",
      q: "(a) Identify three rights. (b) State the two reliefs given and one more relief the Commission could have given.",
      a: ["<b>(a)</b> <b>Right to choose</b> (“refused to show him other brands”); <b>Right to be heard</b> (“helpdesk refused to listen”, so he went to the Commission); <b>Right to seek redressal</b> (“ordered the seller to replace … and pay”). <span class=\"mk\">(1 × 3)</span>",
        "<b>(b)</b> <b>Replacement</b> of the product; <b>compensation</b> of ₹2,000. One more: refund of price / remove defect / punitive damages. <span class=\"mk\">(1 × 3)</span>"] }
  ],
  mcq: [
    "A complaint about goods worth ₹1.5 crore is filed in the: (a) District Commission (b) State Commission (c) National Commission (d) Supreme Court",
    "“Jago Grahak Jago” campaigns relate to the right to: (a) safety (b) be heard (c) consumer education (d) choose",
    "An appeal against a District Commission order goes to the: (a) National Commission (b) State Commission (c) Supreme Court (d) CCPA",
    "The quality mark for gold jewellery is: (a) ISI (b) Agmark (c) Hallmark (d) FSSAI"
  ],
  practice: [
    { t: "P1 · Rights", m: 3, c: "A shopkeeper told Ria that a medicine had no side effects, though it did. After a TV campaign, Ria learnt that she could complain. Identify two rights.", n: 3 },
    { t: "P2 · Responsibilities", m: 3, c: "Sameer bought an iron from a roadside seller without an ISI mark and did not read the instructions. Identify two responsibilities he ignored.", n: 3 },
    { t: "P3 · Who can file?", m: 3, c: "State any three persons or bodies who can file a complaint under the Consumer Protection Act, 2019.", n: 3 },
    { t: "P4 · Appeals", m: 3, c: "A company is unhappy with an order of the National Commission. Where and within how many days can it appeal? Where would a ₹3 crore complaint be filed first?", n: 3 },
    { t: "P5 · Reliefs (6-mark case)", m: 6, c: "A brand of baby food was found to be harmful. Its ads had also falsely claimed it was “doctor approved”.<br>Explain six reliefs the Consumer Commission can order in such cases.", n: 8 }
  ],
  key: [
    "<b>P1</b> Right to be informed (false information about side effects); Right to consumer education (TV campaign). Also accept right to safety.",
    "<b>P2</b> Buy only standardised goods (no ISI mark); Read labels / instructions carefully (learn about risks).",
    "<b>P3</b> Any three: a consumer; a registered consumer association; Central or State Government; one or more consumers on behalf of many with the same interest; legal heir of a deceased consumer; parent/guardian of a minor consumer.",
    "<b>P4</b> Supreme Court within 30 days. A ₹3 crore complaint goes to the National Commission.",
    "<b>P5</b> Withdraw hazardous goods from sale; stop selling hazardous goods; discontinue the unfair trade practice; issue a corrective advertisement; pay compensation for loss or injury; pay punitive damages; refund the price.",
    "<b>MCQs</b> 1 (b) · 2 (c) · 3 (b) · 4 (c)"
  ]
},
top: {
  weights: [
    ["Consumer rights (identify in a case)", "★★★", "Mixing right to be heard with right to seek redressal"],
    ["Consumer responsibilities", "★★★", "Writing a right when the case shows a lapse by the consumer"],
    ["Redressal machinery: limits and appeals", "★★★", "Sending a District appeal to the National Commission; wrong number of days"],
    ["Reliefs", "★★★", "Listing only refund and replacement"],
    ["Importance; consumer organisations and NGOs", "★★", "Putting \"consumer ignorance\" under business viewpoint"]
  ],
  weightNote: "Based on the 2024, 2025 and 2026 board papers (EduRev compilations), the 2025-26 and 2026-27 CBSE sample papers and the long-term pattern since 2015. Limits follow the 2021 Jurisdiction Rules.",
  defs: [
    "<b>Consumer:</b> a person who <b>buys goods or hires services for consideration</b>, including the user with the buyer's approval; it <b>excludes</b> a person who buys for <b>resale or commercial purpose</b>.",
    "<b>Consumer protection:</b> protecting consumers against <b>unfair trade practices</b>, and educating them about their rights and responsibilities.",
    "<b>Rights under CPA 2019:</b> to be protected against hazardous goods (safety) · to be informed · to be assured of access to a variety at competitive prices (choose) · to be heard · to seek redressal · to consumer education.",
    "<b>Role of consumer organisations and NGOs:</b> educating consumers · publishing journals and test results · comparative testing · encouraging protests against exploitation · legal help · filing complaints on behalf of consumers · taking initiative in court cases in the interest of the public.",
    "<b>Appeal limits:</b> District → State in <b>45 days</b>; State → National in <b>30 days</b>; National → Supreme Court in <b>30 days</b>."
  ],
  traps: [
    ["An appeal against a District Commission order goes to the National Commission.", "<b>False.</b> It goes to the <b>State</b> Commission."],
    ["The ISI mark is used for food products.", "<b>False.</b> Food carries <b>FSSAI</b> (or Agmark for farm produce)."],
    ["“Jago Grahak Jago” relates to the right to be informed.", "<b>False.</b> It is the right to <b>consumer education</b>."],
    ["A trader who buys goods for resale is a consumer.", "<b>False.</b> Commercial purpose is excluded."],
    ["Consumer ignorance is a reason from the business point of view.", "<b>False.</b> It is the <b>consumer</b> point of view."],
    ["Only the consumer himself can file a complaint.", "<b>False.</b> Associations, governments, legal heirs etc. can too."],
    ["The right to be heard means getting compensation.", "<b>False.</b> Being heard = having one's complaint considered; compensation = <b>redressal</b>."],
    ["The CCPA handles individual product-defect complaints like a court.", "<b>False.</b> The CCPA acts against <b>unfair trade practices</b> and misleading ads; individual disputes go to the Commissions."]
  ],
  extra: [
    { h: "Importance of consumer protection", html: T(["From the consumer's point of view", "From the business point of view"], [
        ["Consumer ignorance", "Long-term interest of business"],
        ["Unorganised consumers", "Business uses society's resources"],
        ["Widespread exploitation", "Social responsibility"],
        ["—", "Moral justification"],
        ["—", "Avoids government intervention"]
      ]) }
  ],
  bad: "Right to be heard: the consumer complained and got a new product.",
  good: "<b>Right to seek redressal</b>: “ordered the seller to replace the mixer and pay ₹2,000”. The consumer has the right to get relief (replacement, refund, compensation) against unfair trade practices or defects. (Being listened to by a forum is the <b>right to be heard</b>.)",
  keywords: "consideration · resale or commercial purpose · unfair trade practices · right to safety · right to be informed · right to choose · right to be heard · right to seek redressal · right to consumer education · cash memo · standardised goods · ISI, Agmark, Hallmark, FSSAI · District, State and National Commission · 45 days · 30 days · replacement · refund · compensation · punitive damages · corrective advertisement · CCPA · consumer ignorance · unorganised consumers · widespread exploitation · social responsibility.",
  hots: [
    { t: "H1 · Right exercised, responsibility ignored", m: 4, c: "Pooja bought an air conditioner without reading the warranty terms. When it failed, the company's helpline listened carefully and promised a repair. When nothing happened, she approached the District Commission, which ordered the company to remove the defect and pay costs.",
      q: "Identify two rights exercised and one responsibility ignored. Identify the relief.",
      a: ["Rights: <b>right to be heard</b> (helpline listened; Commission heard her) and <b>right to seek redressal</b> (Commission's order). <span class=\"mk\">(2)</span>", "Responsibility ignored: <b>read labels / terms carefully</b>. Relief: <b>removal of defect</b> (plus costs). <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Where to file and appeal", m: 3, c: "(i) A hospital's negligence led to a claim of ₹1.2 crore. (ii) A buyer of a ₹80,000 phone lost before the District Commission.",
      q: "Answer: (i) Where is (i) filed? (ii) Where can the buyer appeal and within how many days?",
      a: ["(i) <b>State Commission</b> (above ₹50 lakh up to ₹2 crore). (ii) <b>State Commission</b> within <b>45 days</b>. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Business view", m: 4, c: "The CEO of a food company says, “Protecting consumers is good for us too.”",
      q: "Justify the statement with four points.",
      a: ["<b>Long-term interest</b> (satisfied customers return); <b>uses society's resources</b> (so must serve society); <b>social responsibility</b> to stakeholders; <b>moral justification</b>; <b>avoids government intervention</b>. Any four. <span class=\"mk\">(1 × 4)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain the role of consumer organisations and NGOs in protecting consumers (any six).", n: 9 },
    { t: "T2 · Rights", m: 4, c: "Explain four rights of consumers under the Consumer Protection Act, 2019.", n: 6 },
    { t: "T3 · Responsibilities", m: 3, c: "Explain three responsibilities of a consumer while buying goods.", n: 4 },
    { t: "T4 · Statement I/II", m: 1, c: "Statement I: A District Commission order can be appealed in the State Commission within 45 days. Statement II: A person who buys goods for resale is a consumer. (a) Both true (b) Both false (c) I true, II false (d) I false, II true" },
    { t: "T5 · Which is NOT?", m: 1, c: "Which is NOT a relief under the Act? (a) Replacement (b) Refund (c) Imprisonment of the consumer (d) Corrective advertisement" }
  ],
  key: [
    "<b>T1</b> Educating the public; publishing periodicals; comparative testing of products; encouraging protests; legal assistance; filing complaints in Commissions on behalf of consumers; taking initiative in filing cases in the interest of the general public.",
    "<b>T2</b> Any four: safety; to be informed; to choose; to be heard; to seek redressal; to consumer education.",
    "<b>T3</b> Any three: buy standardised goods; learn about risks and read labels; ask for a cash memo; assert yourself; be honest; file complaints; form consumer societies; respect the environment.",
    "<b>T4</b> (c).",
    "<b>T5</b> (c)."
  ]
}
});
