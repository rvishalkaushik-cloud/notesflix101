/* Printable packs · Class XII BST · Ch 8 Controlling. Original cases. */
module.exports = ({ T }) => ({
num: "8", title: "Controlling",
passMeta: "Free printable CBSE Class XII Business Studies Chapter 8 Controlling pack for students who find BST hard: importance, steps, management by exception and planning-controlling as clue-word tables, solved case studies including 6-mark cases, and practice cases.",
topMeta: "Free printable CBSE Class XII Business Studies Chapter 8 Controlling pack for students aiming at full marks: steps in order, critical point control vs management by exception, 1-mark traps, HOTS cases with answer key.",
passCard: "For students who find BST hard: about 5 pages. Importance, steps of controlling, management by exception, critical point control and planning-controlling as clue-word tables, solved case studies (incl. a 6-mark case), practice cases and MCQs. Free to view, print and download as PDF.",
topCard: "For full marks: marking-scheme keywords, steps in order, CPC vs MBE, planning-controlling relationship, trap sheet, HOTS cases and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  pages: 5,
  lead: "Most questions here come from <b>4 topics</b>: Importance of controlling, Steps of controlling, Management by exception / critical point control, and the Planning–controlling relationship. Learn the <b>clue words</b>.",
  topics: [
    { h: "Importance of controlling", html: T(["If the case says…", "Write this point"], [
        ["\"checks whether targets are being met\"", "Accomplishing organisational goals"],
        ["\"found the target was too high, so revised it\"", "Judging accuracy of standards"],
        ["\"cut wastage, used material and money well\"", "Making efficient use of resources"],
        ["\"workers know they will be judged and rewarded\"", "Improving employee motivation"],
        ["\"CCTV, checks reduce theft and slackness\"", "Ensuring order and discipline"],
        ["\"all departments work to the same standards\"", "Facilitating coordination in action"]
      ]) + '\n  <p><b>Limitations:</b> hard to set <b>quantitative</b> standards (e.g. morale) · <b>little control on external factors</b> (government, technology) · <b>resistance from employees</b> · <b>costly</b> (small firms).</p>' },
    { h: "Steps of controlling (in order)", html: T(["Step", "Clue words"], [
        ["1. Setting performance standards", "\"fixed a target of 500 units a day\""],
        ["2. Measurement of actual performance", "\"recorded actual output\", \"checked samples\""],
        ["3. Comparing actual with standards", "\"output was 450 against 500\""],
        ["4. Analysing deviations", "\"found out why: machine breakdown\"; focus on key areas (CPC, MBE)"],
        ["5. Taking corrective action", "\"repaired the machine\", \"trained workers\", \"revised the standard\""]
      ]) },
    { h: "Critical point control and management by exception", html: T(["", "Meaning", "Clue words"], [
        ["<b>Critical point control (CPC)</b>", "focus on <b>key result areas</b> that are critical to success", "\"a small change in labour cost or quality would hurt the whole firm, so it is watched closely\""],
        ["<b>Management by exception (MBE)</b>", "only <b>significant deviations</b>, beyond a set range, go to top management", "\"only cost rises above 2% are reported to the manager\""]
      ]) },
    { h: "Planning and controlling", stars: "★★", html: '<div class="box"><ul>\n    <li>Planning and controlling are <b>inseparable twins</b>: planning sets standards, controlling checks them.</li>\n    <li>“Planning without controlling is <b>meaningless</b>; controlling without planning is <b>blind</b>.”</li>\n    <li>Planning is <b>prescriptive</b>; controlling is <b>evaluative</b>.</li>\n    <li>Planning is <b>looking ahead</b>; controlling is <b>looking back</b> (and also looking ahead, since it improves future plans).</li>\n  </ul></div>' }
  ],
  facts: [
    "Controlling = ensuring that activities are performed <b>according to plans</b>.",
    "Controlling is the <b>last</b> function, but it leads back to planning (a continuous cycle).",
    "Controlling is <b>pervasive</b>: done at all levels and in all organisations.",
    "If a deviation is <b>within the acceptable range</b>, no corrective action is needed.",
    "Corrective action can include <b>revising the standard</b> itself."
  ],
  solved: [
    { t: "Solved 1 · Importance", m: 3, c: "At Meadow Dairy, the manager found that the target of 10,000 litres a day was impossible with the current herd, so it was revised. Regular checks also cut milk wastage by 12%.",
      q: "Identify two points of importance of controlling.",
      a: ["(i) <b>Judging accuracy of standards</b>: “target … was impossible … so it was revised”. <span class=\"mk\">(1½)</span>", "(ii) <b>Making efficient use of resources</b>: “cut milk wastage by 12%”. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 2 · Steps", m: 3, c: "A call centre fixed a standard of 60 calls per agent a day. Supervisors recorded each agent's calls and compared them with the standard.",
      q: "Identify the steps of controlling completed and the next step.",
      a: ["Completed: <b>setting performance standards</b>, <b>measurement of actual performance</b>, <b>comparing actual with standards</b>. <span class=\"mk\">(2)</span>", "Next: <b>analysing deviations</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · MBE", m: 3, c: "At Galaxy Hotels, the general manager asked to be told only if food cost rises more than 3% above budget. Small changes are handled by the kitchen head.",
      q: "Identify and explain the technique.",
      a: ["<b>Management by exception</b>: an attempt to control everything results in controlling nothing; only <b>significant deviations</b> beyond the permissible limit are brought to the notice of management, saving its time. <span class=\"mk\">(3)</span>"] },
    { t: "Solved 4 · Steps (6-mark case)", m: 6, c: "Crystal Glass Ltd. set a standard of 2% breakage. In March, the quality team checked samples from each batch and found breakage of 6%. They compared it with the standard and found that a cooling machine was faulty. The machine was repaired and workers were given extra training.",
      q: "Identify and explain the five steps of controlling in the case.",
      a: ["<b>(i) Setting performance standards</b>: “standard of 2% breakage”. <span class=\"mk\">(1)</span>",
        "<b>(ii) Measurement of actual performance</b>: “checked samples from each batch … breakage of 6%”. <span class=\"mk\">(1)</span>",
        "<b>(iii) Comparing actual with standards</b>: “compared it with the standard”. <span class=\"mk\">(1)</span>",
        "<b>(iv) Analysing deviations</b>: “found that a cooling machine was faulty”. <span class=\"mk\">(1½)</span>",
        "<b>(v) Taking corrective action</b>: “machine was repaired and workers were given extra training”. <span class=\"mk\">(1½)</span>"] }
  ],
  mcq: [
    "Which step comes right after measuring actual performance? (a) Setting standards (b) Comparing actual with standards (c) Corrective action (d) Analysing deviations",
    "Focusing on key result areas is: (a) MBE (b) critical point control (c) budgetary control (d) planning",
    "“Controlling without planning is”: (a) meaningless (b) blind (c) costly (d) rigid",
    "Little control on government policy is a: (a) step of control (b) limitation of controlling (c) importance of controlling (d) type of standard"
  ],
  practice: [
    { t: "P1 · Importance", m: 3, c: "At Titan Tools, workers know their output is checked and the best performers get a bonus. Employees also avoid stealing because of strict checks. Identify two points of importance of controlling.", n: 3 },
    { t: "P2 · Limitations", m: 3, c: "A small bakery found it hard to measure staff morale in numbers and could not afford an expensive tracking system. Identify two limitations of controlling.", n: 3 },
    { t: "P3 · CPC", m: 3, c: "In a pharma company, even a small change in temperature in the vaccine store can spoil all stock, so it is checked every hour. Identify and explain the concept.", n: 3 },
    { t: "P4 · Planning and controlling", m: 3, c: "Explain how planning and controlling are related, in three points.", n: 3 },
    { t: "P5 · Importance (6-mark case)", m: 6, c: "Nimbus Couriers tracks every parcel daily to make sure it meets its 98% on-time target. Unused vans are shifted to busy routes. Drivers who meet targets get rewards, so they work harder. All branches follow the same delivery standards, so they work smoothly together.<br>Identify and explain four points of importance of controlling.", n: 8 }
  ],
  key: [
    "<b>P1</b> Improving employee motivation (output checked, bonus); Ensuring order and discipline (strict checks reduce stealing).",
    "<b>P2</b> Difficulty in setting quantitative standards (morale); Costly affair.",
    "<b>P3</b> Critical point control: focus on key result areas (KRAs) whose small deviation affects the whole organisation.",
    "<b>P4</b> Planning sets standards that controlling checks; planning without controlling is meaningless and controlling without planning is blind; planning is prescriptive, controlling evaluative; both look back and ahead.",
    "<b>P5</b> Accomplishing organisational goals (98% on-time target); Efficient use of resources (unused vans shifted); Improving employee motivation (rewards); Facilitating coordination (same standards across branches).",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  weights: [
    ["Importance of controlling", "★★★", "\"Ensures discipline\" without the case clue; mixing \"accuracy of standards\" with \"goals\""],
    ["Steps of controlling (order)", "★★★", "Putting analysis before comparison"],
    ["CPC and MBE", "★★★", "Swapping the two; not writing \"key result areas\" / \"significant deviations\""],
    ["Planning–controlling relationship", "★★", "Saying planning is evaluative and controlling prescriptive"],
    ["Limitations of controlling", "★★", "Missing \"little control on external factors\""]
  ],
  weightNote: "Based on the 2024, 2025 and 2026 board papers (EduRev compilations), the 2025-26 and 2026-27 CBSE sample papers and the long-term pattern since 2015.",
  defs: [
    "<b>Controlling:</b> ensuring that activities in an organisation are performed <b>as per the plans</b>; it ensures that resources are used <b>effectively and efficiently</b>.",
    "<b>Standards:</b> criteria against which actual performance is measured; can be <b>quantitative</b> (cost, units) or <b>qualitative</b> (goodwill, morale).",
    "<b>Critical point control:</b> focusing on <b>key result areas (KRAs)</b> that are critical to the success of the organisation.",
    "<b>Management by exception:</b> an attempt to control everything results in controlling nothing; only <b>significant deviations</b> beyond the permissible limit are brought to the notice of management.",
    "<b>Relationship:</b> planning and controlling are <b>inseparable twins</b>; planning is <b>prescriptive</b>, controlling is <b>evaluative</b>; planning without controlling is <b>meaningless</b>, controlling without planning is <b>blind</b>."
  ],
  traps: [
    ["No corrective action is needed when deviations are beyond the acceptable range.", "<b>False.</b> Action is needed; it is <b>not</b> needed when deviations are <b>within</b> the range."],
    ["Controlling only looks back.", "<b>False.</b> It also looks <b>ahead</b> (improves future plans)."],
    ["Standards must always be quantitative.", "<b>False.</b> They can be <b>qualitative</b> too."],
    ["Planning is evaluative and controlling is prescriptive.", "<b>False.</b> It is the other way round."],
    ["Controlling is the last function and is unconnected to planning.", "<b>False.</b> It feeds back into planning."],
    ["Under MBE, every small deviation goes to top management.", "<b>False.</b> Only <b>significant</b> ones."],
    ["Corrective action never changes the standard.", "<b>False.</b> Sometimes the standard itself is <b>revised</b>."],
    ["Controlling is needed only in large firms.", "<b>False.</b> It is <b>pervasive</b>."]
  ],
  extra: [
    { h: "Deviation cause → corrective action", html: T(["Cause of deviation", "Corrective action"], [
        ["Defective material", "Change quality specifications / supplier"],
        ["Defective or obsolete machinery", "Repair or replace"],
        ["Defective process", "Modify the process"],
        ["Lack of training", "Arrange training"],
        ["Defective physical conditions of work", "Improve working conditions"],
        ["Unrealistic standard", "Revise the standard"]
      ]) }
  ],
  bad: "MBE means the manager controls only important things.",
  good: "<b>Management by exception</b>: “only cost rises above 3% are reported to the GM”. Based on the belief that an attempt to control everything results in controlling nothing, only <b>significant deviations beyond the permissible limit</b> are brought to the notice of management; it saves time and effort.",
  keywords: "as per plans · effectively and efficiently · accomplishing organisational goals · judging accuracy of standards · efficient use of resources · employee motivation · order and discipline · coordination in action · setting performance standards · measurement of actual performance · comparing actual with standards · analysing deviations · corrective action · key result areas · critical point control · management by exception · significant deviations · permissible limit · prescriptive · evaluative · inseparable twins · meaningless · blind.",
  hots: [
    { t: "H1 · CPC and MBE in one case", m: 4, c: "An airline watches fuel cost and aircraft safety checks every day because small problems there hurt the whole business. Its CEO gets reports only when ticket sales on a route fall more than 10% below target.",
      q: "Identify the two techniques and explain each.",
      a: ["<b>Critical point control</b>: fuel cost and safety are key result areas. <span class=\"mk\">(2)</span>", "<b>Management by exception</b>: only significant deviations (more than 10%) reach the CEO. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Revise the standard", m: 3, c: "A factory set a target of 1,000 units a day. Despite good machines and trained workers, output stayed around 800 for three months.",
      q: "What should the manager do? Which importance of controlling does this show?",
      a: ["Revise the standard (it is unrealistic), a form of <b>corrective action</b>. Importance: <b>judging accuracy of standards</b>. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Relationship", m: 4, c: "\"Planning is looking ahead and controlling is looking back.\" Do you agree fully? Explain.",
      a: ["Partly. Planning involves looking ahead and controlling checks past performance. But controlling also <b>looks ahead</b>: its findings help revise future plans, and planning <b>looks back</b>: it uses past experience. So both look back and ahead. <span class=\"mk\">(4)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain the steps in the process of controlling, with an example for each.", n: 9 },
    { t: "T2 · Importance", m: 4, c: "Explain four points of importance of controlling.", n: 6 },
    { t: "T3 · Limitations", m: 3, c: "Explain three limitations of controlling.", n: 4 },
    { t: "T4 · Statement I/II", m: 1, c: "Statement I: Controlling is a backward-looking function only. Statement II: Corrective action may include revising standards. (a) Both true (b) Both false (c) I true, II false (d) I false, II true" },
    { t: "T5 · Which is NOT?", m: 1, c: "Which is NOT a step of controlling? (a) Setting standards (b) Analysing deviations (c) Developing premises (d) Corrective action" }
  ],
  key: [
    "<b>T1</b> Setting performance standards; measurement of actual performance; comparing actual with standards; analysing deviations (using CPC and MBE); taking corrective action.",
    "<b>T2</b> Any four: accomplishing organisational goals; judging accuracy of standards; efficient use of resources; improving employee motivation; ensuring order and discipline; facilitating coordination in action.",
    "<b>T3</b> Difficulty in setting quantitative standards; little control on external factors; resistance from employees; costly affair.",
    "<b>T4</b> (d).",
    "<b>T5</b> (c) (a planning step)."
  ]
}
});
