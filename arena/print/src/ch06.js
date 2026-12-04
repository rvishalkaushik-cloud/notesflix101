/* Printable packs · Class XII BST · Ch 6 Staffing. Original cases. */
module.exports = ({ T }) => ({
num: "6", title: "Staffing",
passMeta: "Free printable CBSE Class XII Business Studies Chapter 6 Staffing pack for students who find BST hard: sources of recruitment, selection steps, training methods and the staffing process as clue-word tables, solved case studies including 6-mark cases, and practice cases.",
topMeta: "Free printable CBSE Class XII Business Studies Chapter 6 Staffing pack for students aiming at full marks: selection tests, workload vs workforce, training vs development, 1-mark traps, HOTS cases with answer key.",
passCard: "For students who find BST hard: about 5 pages. Sources of recruitment, selection steps, training methods and the staffing process as clue-word tables, solved case studies (incl. a 6-mark case), practice cases and MCQs. Free to view, print and download as PDF.",
topCard: "For full marks: marking-scheme keywords, selection tests decoded, training vs development, trap sheet, HOTS cases and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  pages: 5,
  lead: "Most questions here come from <b>4 topics</b>: Sources of recruitment, Selection process, Training (methods and benefits) and the Staffing process. Learn the <b>clue words</b>. Find the clue, name it, explain in two lines.",
  topics: [
    { h: "Sources of recruitment", html: T(["If the case says…", "Write this source"], [
        ["\"shifted from one branch to another at the same level\"", "Internal: Transfer"],
        ["\"moved up to a higher post\"", "Internal: Promotion"],
        ["\"notice put up on the factory gate\"", "External: Direct recruitment"],
        ["\"applications already sent by job seekers, kept on file\"", "External: Casual callers"],
        ["\"newspaper / magazine ad\"", "External: Advertisement"],
        ["\"hired from colleges / institutes\"", "External: Campus recruitment"],
        ["\"employees suggested their friends\"", "External: Recommendations of employees"],
        ["\"an agency searched for senior executives\"", "External: Placement agencies and management consultants"],
        ["\"posted the job on a job website\"", "External: Web publishing"],
        ["\"government office for job seekers\"", "External: Employment exchange"]
      ]) + '\n  <p><b>Internal: merits</b> motivates staff · economical · quick · known people. <b>Limits</b> no fresh talent · lethargy · not for a new firm. <b>External: merits</b> qualified people · wider choice · fresh talent · competitive spirit. <b>Limits</b> existing staff dissatisfied · costly · lengthy.</p>' },
    { h: "Selection process (in order)", html: T(["Step", "Clue words"], [
        ["1. Preliminary screening", "\"rejected incomplete forms, unqualified applicants\""],
        ["2. Selection tests", "\"IQ test\" (intelligence) · \"potential to learn new skills\" (aptitude) · \"emotions, maturity\" (personality) · \"existing skill, e.g. typing speed\" (trade) · \"likes and dislikes\" (interest)"],
        ["3. Employment interview", "\"face-to-face talk with the panel\""],
        ["4. Reference and background checks", "\"called previous employer\""],
        ["5. Selection decision", "\"final list prepared by the manager\""],
        ["6. Medical examination", "\"checked physical fitness\""],
        ["7. Job offer", "\"letter of appointment given\""],
        ["8. Contract of employment", "\"signed terms: salary, leave, hours\""]
      ]) },
    { h: "Training", html: T(["If the case says…", "Write this"], [
        ["\"practised on dummy machines in a separate room\"", "Vestibule training (off-the-job)"],
        ["\"works under a master worker for a fixed period\" (plumbers, electricians)", "Apprenticeship (on-the-job)"],
        ["\"students work in a firm during their course\"", "Internship (joint college + business)"],
        ["Benefits to <b>organisation</b>", "systematic learning · more productivity · future managers · less turnover · responds to change"],
        ["Benefits to <b>employee</b>", "better career · higher earnings · fewer accidents · more satisfaction and morale"]
      ]) },
    { h: "Staffing process and importance", stars: "★★", html: '<div class="box"><p><b>Process:</b> estimating manpower requirements → recruitment → selection → placement and orientation → training and development → performance appraisal → promotion and career planning → compensation.</p><p><b>Workload analysis</b> = how many and what type of people are <b>needed</b>. <b>Workforce analysis</b> = how many people are <b>available</b>.</p><p><b>Importance:</b> finds competent people · better performance · continuous survival and growth · optimum use of people (no over- or under-manning) · job satisfaction and morale.</p></div>' }
  ],
  facts: [
    "Recruitment is a <b>positive</b> process (attracts applicants); selection is a <b>negative</b> process (rejects many).",
    "<b>Placement</b> = putting the selected person in the job; <b>Orientation</b> = introducing them to colleagues and the workplace.",
    "A <b>trade test</b> measures <b>existing skills</b>; an <b>aptitude test</b> measures <b>potential</b> to learn.",
    "<b>Training</b> improves skills for the <b>present job</b>; <b>development</b> means overall growth of the person.",
    "Staffing is done by <b>all managers</b>; it is also a part of human resource management."
  ],
  solved: [
    { t: "Solved 1 · Sources of recruitment", m: 3, c: "Bright Electricals needed 20 helpers urgently, so it put up a notice at its factory gate. For the post of finance head, it asked a consultancy firm to find candidates. It also hired five engineers from a technical institute.",
      q: "Identify the three sources of recruitment.",
      a: ["(i) <b>Direct recruitment</b>: “notice at its factory gate”. <span class=\"mk\">(1)</span>", "(ii) <b>Placement agencies and management consultants</b>: “asked a consultancy firm”. <span class=\"mk\">(1)</span>", "(iii) <b>Campus recruitment</b>: “hired five engineers from a technical institute”. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Selection tests", m: 3, c: "For the post of data-entry operator, candidates first took a typing-speed test. They also took a test to check whether they could learn new software quickly.",
      q: "Identify the two selection tests.",
      a: ["(i) <b>Trade test</b>: “typing-speed test” measures existing skill. <span class=\"mk\">(1½)</span>", "(ii) <b>Aptitude test</b>: “whether they could learn new software quickly” measures potential to learn. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 3 · Training method", m: 3, c: "At Sky Airlines, new cabin crew practise emergency drills in a full-size model of an aircraft cabin before they fly with passengers.",
      q: "Identify and explain the method of training.",
      a: ["<b>Vestibule training</b> (off-the-job): employees learn on equipment similar to what they will use, in a separate place away from the actual workplace, so real work and customers are not affected and costly mistakes are avoided. <span class=\"mk\">(3)</span>"] },
    { t: "Solved 4 · Selection process (6-mark case)", m: 6, c: "Mercury Logistics received 600 applications for drivers. Applications without a valid licence were rejected. The rest took a driving test. Shortlisted drivers met a panel, and the HR team called their previous employers. A doctor then checked their eyesight and fitness.",
      q: "Identify and explain the five steps of the selection process followed.",
      a: ["<b>(i) Preliminary screening</b>: “applications without a valid licence were rejected”. <span class=\"mk\">(1)</span>",
        "<b>(ii) Selection test (trade test)</b>: “driving test” checks existing skill. <span class=\"mk\">(1)</span>",
        "<b>(iii) Employment interview</b>: “met a panel”. <span class=\"mk\">(1)</span>",
        "<b>(iv) Reference and background checks</b>: “called their previous employers”. <span class=\"mk\">(1)</span>",
        "<b>(v) Medical examination</b>: “doctor then checked their eyesight and fitness”. <span class=\"mk\">(1)</span>", "Explanation of the order and purpose of each step. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "Which is an internal source of recruitment? (a) Campus recruitment (b) Promotion (c) Casual callers (d) Advertisement",
    "Recruitment is a ___ process: (a) negative (b) positive (c) neutral (d) final",
    "A test that measures a person's potential to learn new skills is: (a) trade test (b) aptitude test (c) interest test (d) intelligence test",
    "Workload analysis tells: (a) number of people available (b) number and type of people needed (c) salary to pay (d) training required"
  ],
  practice: [
    { t: "P1 · Internal source", m: 3, c: "Aarti, a sales executive, was made sales manager when the post fell vacant. Identify the source and two merits of using it.", n: 3 },
    { t: "P2 · External sources", m: 3, c: "A bakery kept a file of applications that people had sent on their own, and also asked its staff to suggest people they knew. Identify the two sources.", n: 3 },
    { t: "P3 · Training", m: 3, c: "Rahul, an electrician trainee, works for two years under an experienced electrician to learn the trade. Identify the method and give two benefits of training to employees.", n: 3 },
    { t: "P4 · Staffing process", m: 3, c: "Explain the first three steps of the staffing process.", n: 3 },
    { t: "P5 · Recruitment (6-mark case)", m: 6, c: "Nova Hospital filled all senior posts from within for years. Staff became complacent, and no new ideas came in. It now plans to hire from outside, but existing staff fear losing promotions.<br>(a) Identify the two types of sources. (b) Explain two limitations of the first type and two limitations of the second, using the case.", n: 8 }
  ],
  key: [
    "<b>P1</b> Promotion (internal). Merits: motivates employees; economical; quick; the person is already known and trained.",
    "<b>P2</b> Casual callers (applications on file); Recommendations of employees.",
    "<b>P3</b> Apprenticeship programme. Benefits to employees: better career options; higher earnings; fewer accidents; greater satisfaction and morale.",
    "<b>P4</b> Estimating manpower requirements (workload and workforce analysis); recruitment; selection.",
    "<b>P5</b> (a) Internal and external. (b) Internal limits: lethargy (“became complacent”); no fresh talent (“no new ideas”). External limits: dissatisfaction among existing staff (“fear losing promotions”); costly and lengthy process.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  weights: [
    ["Sources of recruitment (internal and external), merits and limitations", "★★★", "Calling casual callers \"direct recruitment\""],
    ["Selection process: steps and tests", "★★★", "Wrong order of steps; mixing trade and aptitude tests"],
    ["Training: methods and benefits", "★★★", "Benefits to organisation vs to employees mixed up; calling vestibule on-the-job"],
    ["Staffing process; workload vs workforce", "★★", "Reversing workload and workforce analysis"],
    ["Importance of staffing", "★★", "Too general (\"good people\") without the keyword"]
  ],
  weightNote: "Based on the 2024, 2025 and 2026 board papers (EduRev compilations), the 2025-26 and 2026-27 CBSE sample papers and the long-term pattern since 2015.",
  defs: [
    "<b>Staffing:</b> filling and keeping filled the positions in the organisation structure; putting <b>people to jobs</b>.",
    "<b>Recruitment:</b> the process of <b>searching for prospective employees</b> and <b>stimulating them to apply</b> for jobs.",
    "<b>Selection:</b> the process of identifying and choosing the <b>best person</b> out of a number of prospective candidates.",
    "<b>Training:</b> a process by which the <b>aptitudes, skills and abilities</b> of employees to perform specific jobs are increased. <b>Development:</b> learning opportunities designed to help employees <b>grow</b>; covers overall personality.",
    "<b>Performance appraisal:</b> evaluating an employee's current or past performance against <b>standards</b>.",
    "<b>Selection tests:</b> intelligence (IQ) · aptitude (potential for learning) · personality (emotions, maturity) · trade (existing skills) · interest (likes and dislikes)."
  ],
  traps: [
    ["Trade tests measure potential to learn.", "<b>False.</b> They measure <b>existing skills</b>; aptitude tests measure potential."],
    ["Workforce analysis tells how many people are required.", "<b>False.</b> That is <b>workload</b> analysis; workforce = people available."],
    ["Selection is a positive process.", "<b>False.</b> It is <b>negative</b> (rejects); recruitment is positive."],
    ["Vestibule training is on-the-job.", "<b>False.</b> It is <b>off-the-job</b>."],
    ["Internal recruitment brings fresh talent.", "<b>False.</b> It <b>limits</b> fresh talent."],
    ["Transfer means moving to a higher post.", "<b>False.</b> Transfer is a shift at a <b>similar</b> level; promotion is upward."],
    ["Placement and orientation are the same.", "<b>False.</b> Placement = occupying the post; orientation = introduction to the workplace."],
    ["Medical examination comes before the interview.", "<b>False.</b> It comes after the selection decision."]
  ],
  extra: [
    { h: "Training vs development · Internal vs external", html: T(["Basis", "Training", "Development"], [
        ["Meaning", "Increasing skills for a specific job", "Overall growth of the person"],
        ["Focus", "Present job", "Future roles"],
        ["Nature", "Job-oriented", "Career-oriented"],
        ["Scope", "Narrow (a part of development)", "Wide"]
      ]) + '\n  ' + T(["Basis", "Internal sources", "External sources"], [
        ["Examples", "Transfer, promotion", "Direct, casual callers, ads, campus, consultants, web"],
        ["Fresh talent", "No", "Yes"],
        ["Cost and time", "Low, quick", "High, lengthy"],
        ["Effect on staff", "Motivates", "May dissatisfy existing staff"]
      ]) }
  ],
  bad: "Training is beneficial for the organisation as it improves work.",
  good: "<b>Enhances productivity</b>: “after training, output per worker rose by 15%”. Training improves the skills of employees, which increases the quantity and quality of output.",
  keywords: "filling and keeping filled the positions · putting people to jobs · workload analysis · workforce analysis · searching for prospective employees and stimulating them to apply · positive process · negative process · preliminary screening · intelligence, aptitude, personality, trade and interest tests · reference and background checks · placement and orientation · vestibule · apprenticeship · internship · on-the-job and off-the-job · performance appraisal · compensation.",
  hots: [
    { t: "H1 · Staffing process steps", m: 6, c: "Indigo Hotels found that it needs 40 room staff but has only 28. It advertised the vacancies, chose 12 people after tests and interviews, and gave them a one-day tour of the hotel and introductions to the team. After three months, their work was rated against set standards.",
      q: "Identify and explain the steps of staffing covered, in order.",
      a: ["<b>Estimating manpower requirements</b> (workload: 40 needed; workforce: 28 available). <b>Recruitment</b> (“advertised the vacancies”). <b>Selection</b> (“chose 12 people after tests and interviews”). <b>Placement and orientation</b> (“tour of the hotel and introductions”). <b>Performance appraisal</b> (“work was rated against set standards”). <span class=\"mk\">(1 each + 1 for order)</span>"] },
    { t: "H2 · Which test?", m: 3, c: "A company wants to know (i) whether a candidate stays calm under pressure, (ii) whether she can already operate a CNC machine, (iii) her general mental ability.",
      q: "Name the test for each.",
      a: ["(i) <b>Personality test</b>; (ii) <b>Trade test</b>; (iii) <b>Intelligence test</b>. <span class=\"mk\">(1 × 3)</span>"] },
    { t: "H3 · Benefits of training", m: 4, c: "After a safety course, accidents at Titan Cranes fell by half, workers felt more confident and some were promoted to supervisors. The company also faced fewer resignations.",
      q: "Identify two benefits to employees and two to the organisation.",
      a: ["Employees: <b>fewer accidents</b>; <b>better career / satisfaction and morale</b> (confidence, promotions). <span class=\"mk\">(2)</span>", "Organisation: <b>reduces employee turnover</b> (“fewer resignations”); <b>prepares future managers</b> (“promoted to supervisors”). <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain the steps of the selection process after preliminary screening.", n: 9 },
    { t: "T2 · Importance", m: 4, c: "Explain four points of importance of staffing.", n: 6 },
    { t: "T3 · Internal sources", m: 3, c: "State three limitations of internal sources of recruitment.", n: 4 },
    { t: "T4 · Statement I/II", m: 1, c: "Statement I: Recruitment is a positive process. Statement II: Trade tests measure the potential of a candidate to learn. (a) Both true (b) Both false (c) I true, II false (d) I false, II true" },
    { t: "T5 · Which is NOT?", m: 1, c: "Which is NOT an external source of recruitment? (a) Web publishing (b) Casual callers (c) Transfer (d) Labour contractors" }
  ],
  key: [
    "<b>T1</b> Selection tests; employment interview; reference and background checks; selection decision; medical examination; job offer; contract of employment.",
    "<b>T2</b> Helps discover and obtain competent personnel; better performance; continuous survival and growth; optimum utilisation of human resources; job satisfaction and morale.",
    "<b>T3</b> No fresh talent; employees may become lethargic; spirit of competition reduced; frequent transfers reduce productivity; not possible for a new firm.",
    "<b>T4</b> (c).",
    "<b>T5</b> (c)."
  ]
}
});
