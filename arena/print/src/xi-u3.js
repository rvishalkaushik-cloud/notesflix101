/* Printable packs · Class XI BST · Unit 3 Public, Private and Global Enterprises. Original cases. */
module.exports = ({ T }) => ({
num: "3", unit: "Unit", cls: "XI", title: "Public, Private and Global Enterprises",
passMeta: "Free printable CBSE Class XI Business Studies pack on Public, Private and Global Enterprises for weak students: departmental undertaking, statutory corporation, government company, global enterprises and joint ventures, with solved and practice cases.",
topMeta: "Free printable CBSE Class XI Business Studies Public, Private and Global Enterprises pack for full marks: comparison of PSU forms, changing role of the public sector, MNC features, joint ventures and PPP, traps and HOTS cases with answer key.",
passCard: "For students who find BST hard: about 5 pages. The three forms of public enterprise, global enterprises, joint ventures and PPP as clue tables, solved cases (incl. a 6-mark case), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: comparison of PSU forms, changing role of the public sector, MNC features, joint ventures and PPP, a trap sheet, HOTS cases and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  pages: 5,
  lead: "Most questions ask you to <b>identify the form of public enterprise</b>, or the features of <b>global enterprises</b> and <b>joint ventures</b>. Learn the clue words.",
  topics: [
    { h: "Identify the public enterprise", html: T(["If the case says…", "Form"], [
        ["\"run by a ministry; funded from the budget; staff are civil servants\"", "Departmental undertaking (e.g. Railways, Post)"],
        ["\"set up by a special Act of Parliament; own staff; financial autonomy\"", "Statutory (public) corporation (e.g. LIC, RBI)"],
        ["\"registered under the Companies Act; government holds 51%+ shares\"", "Government company (e.g. SAIL, BHEL)"]
      ]) },
    { h: "Comparison of the three forms", html: T(["Basis", "Departmental", "Statutory corp.", "Govt company"], [
        ["Formation", "By a ministry", "Special Act", "Companies Act"],
        ["Legal entity", "No", "Yes", "Yes"],
        ["Funding", "Govt budget", "Own + govt", "Shares (govt 51%+)"],
        ["Autonomy", "Least", "More", "Most"],
        ["Accountability", "To ministry", "To Parliament", "To shareholders (govt)"]
      ]) },
    { h: "Global enterprises (MNCs)", html: T(["Feature", "Meaning"], [
        ["Huge capital resources", "Raise funds from many countries"],
        ["Foreign collaboration", "Agreements with local firms"],
        ["Advanced technology", "World-class production methods"],
        ["Product innovation", "Big R&D budgets"],
        ["Marketing strategies", "Aggressive global advertising"],
        ["Expansion of market territory", "Operate in many countries"],
        ["Centralised control", "Head office controls branches"]
      ]) },
    { h: "Joint ventures and PPP", html: T(["Term", "Meaning"], [
        ["Joint venture", "Two or more firms pool resources for a common purpose, sharing risk and returns"],
        ["Types", "Contractual JV; equity-based JV"],
        ["Benefits", "More resources, more capacity, access to new markets and technology, innovation, lower cost, established brand"],
        ["Public-private partnership", "Govt and private sector share risk and reward on public projects (roads, airports)"]
      ]) }
  ],
  facts: [
    "A <b>government company</b> has at least <b>51%</b> of its paid-up capital held by the government.",
    "A <b>statutory corporation</b> is set up by a <b>special Act</b> of Parliament or state legislature.",
    "<b>Departmental undertakings</b> are the oldest form, run like a government department.",
    "After <b>1991</b>, the public sector's role changed: disinvestment, MoUs, Navratnas.",
    "A <b>Maharatna</b> or <b>Navratna</b> PSU gets more financial freedom."
  ],
  solved: [
    { t: "Solved 1 · Identify the form", m: 3, c: "An insurer was created by a special Act of Parliament. It has its own staff rules and manages its own funds.",
      q: "Identify the form and two features.",
      a: ["<b>Statutory corporation</b>. <span class=\"mk\">(1)</span>", "Created by a <b>special Act</b>; <b>separate legal entity</b> with <b>financial autonomy</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · Government company", m: 3, c: "The government owns 74% of the shares of a steel company registered under the Companies Act.",
      q: "Identify the form and state two features.",
      a: ["<b>Government company</b>. <span class=\"mk\">(1)</span>", "Registered under the <b>Companies Act, 2013</b>; govt holds <b>51% or more</b>; management by a board; not subject to budget audit like a department. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Joint venture", m: 3, c: "An Indian car maker and a Japanese firm set up a new company together, sharing capital, technology and profits.",
      q: "Name this and give two benefits.",
      a: ["<b>Joint venture</b> (equity-based). <span class=\"mk\">(1)</span>", "Access to <b>advanced technology</b> and <b>new markets</b>; shared risk and lower cost. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 4 · Departmental undertaking (6 marks)", m: 6, c: "A postal service is run by a ministry, financed from the budget, and its staff are government employees.",
      q: "Identify the form and explain two merits and two limitations.",
      a: ["<b>Departmental undertaking</b>. <span class=\"mk\">(1)</span>",
        "Merits: <b>parliamentary control</b> and accountability; revenue goes to the treasury; suitable for national security / public utility. <span class=\"mk\">(2½)</span>",
        "Limitations: <b>lack of flexibility</b>; delays due to red tape; staff not trained in business; ministerial interference. <span class=\"mk\">(2½)</span>"] }
  ],
  mcq: [
    "In a government company, the government holds at least: (a) 25% (b) 49% (c) 51% (d) 100% of the share capital",
    "LIC is an example of a: (a) departmental undertaking (b) statutory corporation (c) government company (d) cooperative",
    "Which form has the least autonomy? (a) Departmental undertaking (b) Statutory corporation (c) Government company (d) MNC",
    "Two firms pooling resources for a common project is a: (a) merger (b) joint venture (c) cooperative (d) franchise"
  ],
  practice: [
    { t: "P1 · Statutory corporation", m: 3, c: "Explain three merits of a statutory corporation.", n: 4 },
    { t: "P2 · MNC", m: 3, c: "Explain any three features of global enterprises.", n: 4 },
    { t: "P3 · PPP", m: 3, c: "A state builds a highway with a private firm that collects tolls for 20 years. Name the model and explain it.", n: 3 },
    { t: "P4 · Changing role", m: 3, c: "Explain any three changes in the role of the public sector after 1991.", n: 4 },
    { t: "P5 · Comparison (6 marks)", m: 6, c: "Compare departmental undertakings, statutory corporations and government companies on any four bases.", n: 9 }
  ],
  key: [
    "<b>P1</b> Independence in operations; flexibility; government not interfering in finance; managed by experts.",
    "<b>P2</b> Huge capital; foreign collaboration; advanced technology; product innovation; marketing strategies; expansion of market; centralised control.",
    "<b>P3</b> <b>Public-private partnership</b>: govt provides land/approval, private firm builds and earns tolls, risks and rewards shared.",
    "<b>P4</b> Development of infrastructure; regional balance; economies of scale; check on concentration of economic power; import substitution; then disinvestment, MoUs, Navratnas after 1991.",
    "<b>P5</b> Formation; legal status; finance; autonomy; accountability; staff.",
    "<b>MCQs</b> 1 (c) · 2 (b) · 3 (a) · 4 (b)"
  ]
},
top: {
  weights: [
    ["Forms of public enterprises (cases)", "★★★", "Calling LIC a government company"],
    ["Features of global enterprises", "★★★", "Listing only 'big size'"],
    ["Joint ventures: types and benefits", "★★★", "Confusing JV with merger"],
    ["Changing role of the public sector", "★★", "Ignoring post-1991 changes"],
    ["PPP", "★★", "Saying the private partner bears all risk"]
  ],
  weightNote: "Class XI has no board exam; this follows the CBSE Class XI syllabus, school exam papers modelled on CBSE sample patterns, and NCERT exercises.",
  defs: [
    "<b>Public enterprise:</b> an organisation owned by the government (central, state or both), wholly or partly, to carry on business.",
    "<b>Departmental undertaking:</b> a public enterprise run as a department of a ministry, financed from the budget.",
    "<b>Statutory corporation:</b> a public enterprise set up by a special Act that defines its powers, functions and rules.",
    "<b>Government company:</b> a company in which at least 51% of paid-up capital is held by the government.",
    "<b>Global enterprise (MNC):</b> a huge firm with operations in many countries, controlled from a head office."
  ],
  traps: [
    ["A government company is set up by a special Act.", "<b>False.</b> Registered under the Companies Act."],
    ["Departmental undertakings have a separate legal entity.", "<b>False.</b>"],
    ["LIC is a statutory corporation.", "<b>True.</b>"],
    ["In a government company, the government must hold 100% shares.", "<b>False.</b> At least 51%."],
    ["A joint venture always creates a new legal entity.", "<b>False.</b> A contractual JV may not."],
    ["MNCs have centralised control from a head office.", "<b>True.</b>"],
    ["Statutory corporations are accountable to Parliament.", "<b>True.</b>"],
    ["PPP means the government sells a PSU.", "<b>False.</b> It shares risk and reward on a project."]
  ],
  extra: [
    { h: "Changing role of the public sector", html: T(["Before 1991", "After 1991"], [
        ["Build infrastructure and heavy industry", "Disinvestment of shares"],
        ["Regional balance", "Memorandum of Understanding (MoU) for performance"],
        ["Check concentration of economic power", "Refer sick units to restructuring"],
        ["Import substitution", "Maharatna, Navratna, Miniratna status for autonomy"]
      ]) }
  ],
  bad: "SAIL is a statutory corporation because the government owns it.",
  good: "SAIL is a <b>government company</b>: it is <b>registered under the Companies Act</b> and the government holds <b>more than 51%</b> of its shares. A statutory corporation is created by a <b>special Act</b>.",
  keywords: "departmental undertaking · ministry · budget · statutory corporation · special Act · financial autonomy · government company · 51% · Companies Act · global enterprise · MNC · centralised control · foreign collaboration · joint venture · contractual · equity-based · PPP · disinvestment · MoU · Navratna · Maharatna.",
  hots: [
    { t: "H1 · Three forms", m: 4, c: "(i) The defence factories are run by a ministry. (ii) An airline was created by a special Act. (iii) A power firm is registered under the Companies Act with 60% govt shares.",
      q: "Identify the form in each and the one with most autonomy.",
      a: ["(i) <b>Departmental undertaking</b> (ii) <b>Statutory corporation</b> (iii) <b>Government company</b>. <span class=\"mk\">(3)</span>", "Most autonomy: the <b>government company</b>. <span class=\"mk\">(1)</span>"] },
    { t: "H2 · JV vs merger", m: 3, c: "Two firms combine into one and the old firms cease to exist.",
      q: "Is this a joint venture? Explain.",
      a: ["No, it is a <b>merger</b>. In a <b>joint venture</b>, the parent firms continue to exist and only pool resources for a specific purpose. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · MNC strength", m: 4, c: "A global phone brand launches the same model in 60 countries in a week, backed by huge ads and its own R&D.",
      q: "Identify four features of global enterprises shown.",
      a: ["<b>Expansion of market territory</b>; <b>marketing strategies</b>; <b>product innovation</b> (R&D); <b>huge capital resources</b>. <span class=\"mk\">(1 × 4)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain the features, merits and limitations of a government company.", n: 9 },
    { t: "T2 · JV benefits", m: 4, c: "Explain any four benefits of joint ventures.", n: 6 },
    { t: "T3 · MCQ", m: 1, c: "Which public enterprise is set up under a special Act? (a) Departmental undertaking (b) Statutory corporation (c) Government company (d) Joint venture" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Departmental undertakings lack flexibility. R: They follow government rules and budget procedures. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · PPP", m: 3, c: "State three features of public-private partnership.", n: 4 }
  ],
  key: [
    "<b>T1</b> Features: Companies Act registration, 51%+ govt shares, separate entity, board management. Merits: easy formation, autonomy, healthy competition. Limitations: govt control, ministerial interference, lack of accountability to Parliament.",
    "<b>T2</b> More resources; increased capacity; access to new markets and distribution; technology; innovation; low cost of production; established brand name.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> Govt and private sector share risk and reward; private sector brings finance and efficiency; govt keeps regulatory and social goals; long-term contract."
  ]
}
});
