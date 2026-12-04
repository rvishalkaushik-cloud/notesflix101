/* Printable packs · Class XII BST · Ch 4 Planning. Original cases. */
module.exports = ({ T }) => ({
num: "4", title: "Planning",
passMeta: "Free printable CBSE Class XII Business Studies Chapter 4 Planning pack for students who find BST hard: types of plans, importance, limitations and the planning process as clue-word tables, solved case studies including 6-mark cases, and practice cases.",
topMeta: "Free printable CBSE Class XII Business Studies Chapter 4 Planning pack for students aiming at full marks: marking-scheme keywords, types-of-plans traps, HOTS cases with answer key.",
passCard: "For students who find BST hard: about 5 pages. Types of plans, importance, limitations and the planning process (S DIES IF) as clue-word tables, solved case studies (incl. a 6-mark case), practice cases and MCQs. Free to view, print and download as PDF.",
topCard: "For full marks: marking-scheme keywords, policy vs procedure vs rule vs method, single-use vs standing plans, trap sheet, HOTS cases and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  pages: 5,
  lead: "Most questions here come from <b>4 topics</b>: Types of plans, Importance, Limitations and Features/Process of planning. Learn the <b>clue words</b>. Find the clue, name it, and explain in two lines.",
  topics: [
    { h: "Types of plans", html: T(["If the case says…", "Write this plan"], [
        ["\"increase sales by 10% this year\" (end result)", "Objective"],
        ["\"overall plan to beat rivals: which market, which product, how to fund\"", "Strategy"],
        ["\"general guide: we buy only from local suppliers / sell only on cash\"", "Policy"],
        ["\"exact steps in order: first… then… finally…\"", "Procedure"],
        ["\"the best way to do one step of the job\"", "Method"],
        ["\"no smoking; penalty for breaking it; no flexibility\"", "Rule"],
        ["\"a single project with all its steps, money, people: e.g. launch a new store\"", "Programme"],
        ["\"expected results in numbers: sales budget, cash budget\"", "Budget"]
      ]) + '\n  <p><b>Single-use plans</b> (one-time: programme, budget, project) vs <b>Standing plans</b> (used again and again: policy, procedure, method, rule).</p>' },
    { h: "Importance of planning", html: T(["If the case says…", "Write this point"], [
        ["\"everyone knows what to do and where to go\"", "Provides directions"],
        ["\"prepared for future changes, fewer surprises\"", "Reduces the risks of uncertainty"],
        ["\"no duplication, no wasted effort\"", "Reduces overlapping and wasteful activities"],
        ["\"managers come up with new ideas\"", "Promotes innovative ideas"],
        ["\"choose the best from many options\"", "Facilitates decision making"],
        ["\"targets set, so actual work can be compared\"", "Establishes standards for controlling"]
      ]) },
    { h: "Limitations of planning", html: T(["If the case says…", "Write this limitation"], [
        ["\"plan could not be changed even when needed\"", "Leads to rigidity"],
        ["\"sudden change made the plan useless\"", "May not work in a dynamic environment"],
        ["\"workers just follow; no new ideas\"", "Reduces creativity"],
        ["\"spent a lot of money on experts and data\"", "Involves huge costs"],
        ["\"took so long that the chance was lost\"", "Time-consuming process"],
        ["\"had a great plan, still failed\"", "Does not guarantee success"]
      ]) },
    { h: "Planning process (memory code: S DIES IF)", stars: "★★", html: '<div class="box"><p><span class="code">S DIES IF</span> → <b>S</b>etting objectives → <b>D</b>eveloping premises (assumptions about the future) → <b>I</b>dentifying alternatives → <b>E</b>valuating alternatives → <b>S</b>electing an alternative → <b>I</b>mplementing the plan → <b>F</b>ollow-up action.</p><p><b>Features of planning:</b> focuses on objectives · primary function · pervasive · continuous · futuristic · involves decision making · mental exercise.</p></div>' }
  ],
  facts: [
    "Planning = deciding in advance <b>what to do and how to do it</b>.",
    "Planning is the <b>primary</b> function: all other functions follow it.",
    "Planning is <b>futuristic</b> (looks ahead) and a <b>mental exercise</b> (needs thinking).",
    "A <b>rule</b> has no flexibility; a <b>policy</b> leaves room for judgement.",
    "Planning <b>reduces</b> uncertainty; it cannot <b>eliminate</b> it."
  ],
  solved: [
    { t: "Solved 1 · Types of plans", m: 3, c: "Bloom Cafés decided that all branches will buy milk only from local dairies. To hire staff, the manager first collects forms, then holds a test, then an interview. No staff member may use a phone at the counter; anyone who does is fined ₹100.",
      q: "Identify the three types of plans.",
      a: ["(i) <b>Policy</b>: “buy milk only from local dairies” (general guideline). <span class=\"mk\">(1)</span>", "(ii) <b>Procedure</b>: “first collects forms, then a test, then an interview” (steps in order). <span class=\"mk\">(1)</span>", "(iii) <b>Rule</b>: “no staff member may use a phone … fined ₹100” (no flexibility, penalty). <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Limitations", m: 3, c: "Nexa Toys planned to make 10,000 wooden toys. When a sudden ban on a key wood came, the plan became useless. The company had also spent ₹8 lakh on market studies for this plan.",
      q: "Identify two limitations of planning.",
      a: ["(i) <b>May not work in a dynamic environment</b>: “sudden ban … the plan became useless”. <span class=\"mk\">(1½)</span>", "(ii) <b>Involves huge costs</b>: “spent ₹8 lakh on market studies”. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 3 · Importance", m: 3, c: "At Pearl Bank, every branch knows its target for the year. Since the plan assigns tasks clearly, two departments no longer do the same work, and at year-end actual results are checked against the targets.",
      q: "Identify three points of importance of planning.",
      a: ["(i) <b>Provides directions</b>: “every branch knows its target”. <span class=\"mk\">(1)</span>", "(ii) <b>Reduces overlapping and wasteful activities</b>: “two departments no longer do the same work”. <span class=\"mk\">(1)</span>", "(iii) <b>Establishes standards for controlling</b>: “actual results are checked against the targets”. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Planning process (6-mark case)", m: 6, c: "Rohit, MD of Swastik Shoes, wants to raise sales by 20%. He assumes that incomes will grow and leather prices will stay stable. His team lists three options: open new shops, sell online, or cut prices. After studying the cost and profit of each, they choose to sell online.",
      q: "Identify and explain four steps of the planning process covered, in order.",
      a: ["<b>(i) Setting objectives</b>: “raise sales by 20%”. <span class=\"mk\">(1½)</span>",
        "<b>(ii) Developing premises</b>: “assumes that incomes will grow and leather prices will stay stable” (assumptions about the future). <span class=\"mk\">(1½)</span>",
        "<b>(iii) Identifying alternative courses of action</b>: “open new shops, sell online, or cut prices”. <span class=\"mk\">(1½)</span>",
        "<b>(iv) Evaluating and selecting an alternative</b>: “after studying the cost and profit of each, they choose to sell online”. <span class=\"mk\">(1½)</span>"] }
  ],
  mcq: [
    "“Increase market share to 15% by March” is a/an: (a) policy (b) objective (c) rule (d) method",
    "Which is a single-use plan? (a) Policy (b) Rule (c) Budget (d) Procedure",
    "Assumptions about the future in planning are called: (a) objectives (b) premises (c) programmes (d) strategies",
    "Planning that makes workers just follow orders shows the limitation: (a) rigidity (b) reduces creativity (c) huge cost (d) time-consuming"
  ],
  practice: [
    { t: "P1 · Types of plans", m: 3, c: "Orbit Motors prepared a cash budget for the year, a step-by-step plan to launch its new scooter with its timeline, people and money, and decided to fight a rival by offering free service for three years. Identify the plans.", n: 3 },
    { t: "P2 · Limitations", m: 3, c: "Ankit's company took four months to finalise a plan, by which time a rival had launched first. Even after following the plan fully, sales fell. Identify two limitations.", n: 3 },
    { t: "P3 · Importance", m: 3, c: "Before launching a solar lamp, the planning team discussed many designs and chose the best one. They also studied possible changes in government subsidy so they were ready. Identify two points of importance.", n: 3 },
    { t: "P4 · Features", m: 3, c: "\"Planning is done by managers at all levels, it goes on all the time, and it needs careful thinking.\" Identify three features.", n: 3 },
    { t: "P5 · Limitations (6-mark case)", m: 6, c: "Velvet Fabrics made a detailed plan for the year. Middle managers were not allowed to change it even when a large order came in. Workers had no say. The plan took three months and cost ₹5 lakh. A sudden rise in cotton prices then upset the whole plan.<br>Identify and explain four limitations of planning.", n: 8 }
  ],
  key: [
    "<b>P1</b> Budget (cash budget); Programme (step-by-step launch plan with timeline, people, money); Strategy (free service to fight a rival).",
    "<b>P2</b> Time-consuming process (four months; rival launched first); Does not guarantee success (sales fell).",
    "<b>P3</b> Facilitates decision making (chose the best design); Reduces the risks of uncertainty (ready for subsidy changes).",
    "<b>P4</b> Pervasive (all levels); Continuous (goes on all the time); Mental exercise (careful thinking).",
    "<b>P5</b> Leads to rigidity (not allowed to change it); Reduces creativity (workers had no say); Involves huge costs / Time-consuming (three months, ₹5 lakh); May not work in a dynamic environment (rise in cotton prices).",
    "<b>MCQs</b> 1 (b) · 2 (c) · 3 (b) · 4 (b)"
  ]
},
top: {
  weights: [
    ["Types of plans", "★★★", "Policy vs procedure vs rule vs method confusion; calling a programme a procedure"],
    ["Limitations of planning", "★★★", "Writing \"does not guarantee success\" when the case shows rigidity, and vice versa"],
    ["Importance of planning", "★★★", "Writing \"eliminates uncertainty\" (it only reduces it)"],
    ["Features and planning process", "★★", "Wrong order of steps; skipping \"developing premises\""],
    ["Single-use vs standing plans", "★★", "Calling a budget a standing plan"]
  ],
  weightNote: "Based on the 2024, 2025 and 2026 board papers (EduRev compilations), the 2025-26 and 2026-27 CBSE sample papers and the long-term pattern since 2015.",
  defs: [
    "<b>Planning:</b> deciding <b>in advance what to do and how to do it</b>; it bridges the gap from where we are to where we want to go.",
    "<b>Objective:</b> the end result that activities aim at; should be stated in <b>specific, measurable</b> terms.",
    "<b>Strategy:</b> a comprehensive plan covering <b>long-term direction</b>, resource allocation and actions, keeping the <b>business environment</b> in mind.",
    "<b>Policy:</b> a <b>general statement</b> that guides thinking and channels energy in a particular direction. <b>Procedure:</b> <b>routine steps</b>, in <b>chronological order</b>, for carrying out activities. <b>Method:</b> the <b>prescribed way</b> a task is performed. <b>Rule:</b> a specific statement of what is to be done or not done; <b>no flexibility</b>.",
    "<b>Programme:</b> a detailed statement of a project with objectives, policies, procedures, rules, tasks, human and physical resources. <b>Budget:</b> a statement of expected results in <b>numerical terms</b>.",
    "<b>Premises:</b> assumptions about the future; the <b>base material</b> on which plans are drawn."
  ],
  traps: [
    ["Planning eliminates uncertainty.", "<b>False.</b> It <b>reduces</b> the risks of uncertainty."],
    ["Planning guarantees success.", "<b>False.</b> \"Does not guarantee success\" is itself a limitation."],
    ["A rule allows flexibility.", "<b>False.</b> Rules are rigid; policies allow judgement."],
    ["Single-use plans are for regular, repeated activities.", "<b>False.</b> Those are <b>standing</b> plans."],
    ["A budget is a standing plan.", "<b>False.</b> It is a <b>single-use</b> plan."],
    ["Planning is done only by top management.", "<b>False.</b> It is <b>pervasive</b>."],
    ["Planning is prescriptive and controlling is evaluative.", "<b>True.</b> (Reversing them is the trap.)"],
    ["Developing premises comes after evaluating alternatives.", "<b>False.</b> Premises come right after setting objectives."],
    ["Method and procedure are the same.", "<b>False.</b> Procedure = sequence of steps; method = the way one step is done."]
  ],
  extra: [
    { h: "Policy vs Procedure vs Method vs Rule", html: T(["Plan", "Question it answers", "Flexibility", "Example"], [
        ["Policy", "What is our general approach?", "Yes (judgement)", "\"We recruit freshers from campuses.\""],
        ["Procedure", "In what order are the steps done?", "Little", "\"Receive form → test → interview → offer.\""],
        ["Method", "How is one step done best?", "Little", "\"Online test instead of a written test.\""],
        ["Rule", "What must or must not be done?", "None (penalty)", "\"No mobile phones in the exam hall.\""]
      ]) }
  ],
  bad: "Limitation: planning is rigid. The managers could not change the plan.",
  good: "<b>Leads to rigidity</b>: “middle managers were not allowed to change it even when a large order came in”. A well-defined plan with specific goals and a timetable can make managers inflexible, so they cannot respond to changed circumstances.",
  keywords: "deciding in advance · what to do and how to do it · primary function · pervasive · continuous · futuristic · mental exercise · involves decision making · provides directions · reduces risks of uncertainty · reduces overlapping and wasteful activities · promotes innovative ideas · facilitates decision making · establishes standards for controlling · rigidity · dynamic environment · reduces creativity · huge costs · time-consuming · does not guarantee success · premises · single-use and standing plans.",
  hots: [
    { t: "H1 · Four plans in one case", m: 4, c: "Lotus Pharma aims to become India's top cough-syrup maker in five years. It will enter rural markets through tie-ups with local chemists. Its general guideline is to give 30 days' credit only to old dealers. Every batch goes through three quality checks in a fixed order.",
      q: "Identify four types of plans.",
      a: ["<b>Objective</b> (“top cough-syrup maker in five years”); <b>Strategy</b> (“enter rural markets through tie-ups”); <b>Policy</b> (“30 days' credit only to old dealers”); <b>Procedure</b> (“three quality checks in a fixed order”). <span class=\"mk\">(1 × 4)</span>"] },
    { t: "H2 · Importance vs limitation", m: 4, c: "A planning team spent weeks and a large budget preparing a festival-season plan. It helped them avoid duplicate orders and gave clear targets. However, when a new competitor slashed prices, the team could not change the plan in time.",
      q: "Identify two points of importance and two limitations.",
      a: ["Importance: <b>reduces overlapping and wasteful activities</b> (“avoid duplicate orders”); <b>provides directions</b> / <b>establishes standards</b> (“clear targets”). <span class=\"mk\">(2)</span>", "Limitations: <b>time-consuming</b> and <b>huge costs</b> (“weeks and a large budget”); <b>rigidity</b> / <b>may not work in a dynamic environment</b> (“could not change the plan in time”). <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Process step", m: 3, c: "After launching the new app, the manager checks every week whether downloads match the plan and fixes problems quickly.",
      q: "Identify the step of planning and the step just before it.",
      a: ["<b>Follow-up action</b> (checking whether the plan is being implemented and activities are performed per schedule). The step before it is <b>implementing the plan</b>. <span class=\"mk\">(3)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain the steps of the planning process in order.", n: 9 },
    { t: "T2 · Single-use vs standing", m: 3, c: "Differentiate single-use and standing plans on three bases, with one example each.", n: 4 },
    { t: "T3 · Features", m: 4, c: "\"Planning is futuristic and a mental exercise.\" Explain these two features and two more.", n: 6 },
    { t: "T4 · A-R", m: 1, c: "Assertion (A): Planning reduces creativity. Reason (R): Planning is generally done by top management, and others only implement it. (a) both true, R explains A (b) both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Which is NOT?", m: 1, c: "Which is NOT a limitation of planning? (a) Rigidity (b) Huge costs (c) Provides directions (d) Time-consuming" }
  ],
  key: [
    "<b>T1</b> Setting objectives; developing premises; identifying alternative courses of action; evaluating alternatives; selecting an alternative; implementing the plan; follow-up action (S DIES IF).",
    "<b>T2</b> Purpose (one-time vs repetitive); time period (short vs long); examples (budget, programme vs policy, procedure, rule, method); scope (narrow vs broad).",
    "<b>T3</b> Futuristic: looks ahead, forecasts. Mental exercise: needs thinking, foresight, judgement. Others: primary function, pervasive, continuous, focuses on objectives, involves decision making.",
    "<b>T4</b> (a).",
    "<b>T5</b> (c)."
  ]
}
});
