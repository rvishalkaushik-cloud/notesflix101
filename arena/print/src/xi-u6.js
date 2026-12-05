/* Printable packs · Class XI BST · Unit 6 Social Responsibility and Business Ethics. Original cases. */
module.exports = ({ T }) => ({
num: "6", unit: "Unit", cls: "XI", title: "Social Responsibility and Business Ethics",
passMeta: "Free printable CBSE Class XI Business Studies Social Responsibility and Business Ethics pack for weak students: case for and against, kinds of responsibility, responsibility to different groups, environment protection, ethics, with solved and practice cases.",
topMeta: "Free printable CBSE Class XI Business Studies Social Responsibility and Ethics pack for full marks: Carroll's four kinds, stakeholder responsibilities, CSR under the Companies Act, elements of business ethics, traps and HOTS cases with answer key.",
passCard: "For students who find BST hard: about 4 pages. Kinds of social responsibility, duties to each group, environment protection and the elements of business ethics as clue tables, solved cases (incl. a 6-mark case), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: the four kinds of responsibility, stakeholder duties, CSR under the Companies Act, elements of business ethics, a trap sheet, HOTS cases and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  pages: 4,
  lead: "Questions ask you to <b>identify the kind of responsibility</b> or <b>the group</b> it is towards, give the <b>case for</b> responsibility, or the <b>elements of ethics</b>. Learn the clue words.",
  topics: [
    { h: "Kinds of social responsibility", html: T(["If the case says…", "Kind"], [
        ["\"earns profit by producing goods people want\"", "Economic"],
        ["\"follows the labour and pollution laws\"", "Legal"],
        ["\"does more than the law needs, because it is right\"", "Ethical"],
        ["\"voluntarily funds a village school\"", "Discretionary"]
      ]) },
    { h: "Responsibility towards…", html: T(["Group", "Duty"], [
        ["Shareholders / owners", "Fair return, safety of investment, accurate information"],
        ["Workers", "Fair wages, safe conditions, respect, training"],
        ["Consumers", "Quality goods, fair prices, honest ads, after-sale service"],
        ["Government and community", "Pay taxes, obey laws, protect environment, create jobs"]
      ]) },
    { h: "Case for social responsibility", html: T(["Argument", "Meaning"], [
        ["Justification for existence and growth", "Business exists to serve society"],
        ["Long-term interest", "Good image brings long-term success"],
        ["Avoidance of government regulation", "Self-regulation avoids strict laws"],
        ["Maintenance of society", "Unrest harms business too"],
        ["Availability of resources", "Business has money and talent to help"],
        ["Converting problems into opportunities", "e.g. waste recycling"],
        ["Better environment for business", "Healthy society = good market"],
        ["Holding business responsible for social problems", "It created some (pollution), so it should fix them"]
      ]) },
    { h: "Elements of business ethics", html: T(["Element", "Meaning"], [
        ["Top management commitment", "Leaders set the tone"],
        ["Publication of a code", "Written ethical rules"],
        ["Compliance mechanism", "Systems to ensure the code is followed"],
        ["Involving employees at all levels", "Ethics owned by everyone"],
        ["Measuring results", "Audits of ethical conduct"]
      ]) }
  ],
  facts: [
    "<b>Carroll</b> gave the four kinds: economic, legal, ethical and discretionary.",
    "Under the <b>Companies Act, 2013</b>, certain companies must spend <b>2%</b> of average net profit on CSR.",
    "<b>Pollution</b> may be air, water, land or noise.",
    "Arguments <b>against</b>: violation of profit maximisation, burden on consumers, lack of social skills, lack of broad support.",
    "<b>Ethics</b> = socially determined moral principles that guide conduct."
  ],
  solved: [
    { t: "Solved 1 · Kind of responsibility", m: 3, c: "A paint company stopped using lead before the law banned it, because it harms children.",
      q: "Identify the kind of responsibility and explain.",
      a: ["<b>Ethical responsibility</b>. <span class=\"mk\">(1)</span>", "It is behaviour society expects that is <b>not yet required by law</b>; the firm did what is right on its own. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · Towards whom?", m: 3, c: "A firm gives workers safety gear, pays bonuses on time and runs skill courses.",
      q: "Which group is served? State two more duties to it.",
      a: ["Responsibility towards <b>workers</b>. <span class=\"mk\">(1)</span>", "Fair wages; respect for their rights (e.g. union); good working conditions. Any two. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Case for", m: 3, c: "\"If we don't control our own waste, the government will impose strict laws on us.\"",
      q: "Identify the argument and explain.",
      a: ["<b>Avoidance of government regulation</b>. <span class=\"mk\">(1)</span>", "By acting responsibly on its own, business avoids strict and costly regulation. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 4 · Environment protection (6 marks)", m: 6, c: "A tannery's waste pollutes a river used by villagers.",
      q: "Explain three steps the tannery can take to protect the environment, and one reason it should.",
      a: ["Install <b>effluent treatment</b> before release; adopt <b>cleaner technology</b>; follow pollution-control laws and get audits; train staff. Any three. <span class=\"mk\">(1½ × 3)</span>",
        "Reason: business caused the problem and must fix it; health costs, loss of public image, risk of legal penalties. <span class=\"mk\">(1½)</span>"] }
  ],
  mcq: [
    "Funding a free eye camp voluntarily is: (a) economic (b) legal (c) ethical (d) discretionary responsibility",
    "Paying taxes honestly is responsibility towards: (a) consumers (b) workers (c) government (d) shareholders",
    "The four kinds of social responsibility were given by: (a) Fayol (b) Taylor (c) Carroll (d) Maslow",
    "Which is an argument AGAINST social responsibility? (a) Long-term interest (b) Burden on consumers (c) Availability of resources (d) Better environment"
  ],
  practice: [
    { t: "P1 · Kinds", m: 3, c: "Give one example each of economic, legal and discretionary responsibility.", n: 3 },
    { t: "P2 · Consumers", m: 3, c: "State three responsibilities of business towards consumers.", n: 4 },
    { t: "P3 · Against", m: 3, c: "Explain any three arguments against social responsibility.", n: 4 },
    { t: "P4 · Pollution", m: 3, c: "State three causes of pollution by business.", n: 3 },
    { t: "P5 · Ethics (6 marks)", m: 6, c: "Explain the elements of business ethics.", n: 8 }
  ],
  key: [
    "<b>P1</b> Economic: making goods people want at a profit. Legal: following labour laws. Discretionary: funding a school voluntarily.",
    "<b>P2</b> Quality goods at fair prices; honest advertising; after-sale service; handle complaints; avoid hoarding and adulteration.",
    "<b>P3</b> Violates profit maximisation; burden on consumers; lack of social skills; lack of broad public support.",
    "<b>P4</b> Industrial waste into air and water; harmful chemicals; noise from machines; plastic packaging; deforestation.",
    "<b>P5</b> Top management commitment; publication of a code; compliance mechanism; involving employees at all levels; measuring results.",
    "<b>MCQs</b> 1 (d) · 2 (c) · 3 (c) · 4 (b)"
  ]
},
top: {
  weights: [
    ["Kinds of responsibility (cases)", "★★★", "Calling a legal duty ethical"],
    ["Responsibility towards different groups", "★★★", "Mixing consumer and community duties"],
    ["Case for and against", "★★★", "Writing arguments without headings"],
    ["Environment protection", "★★", "Only defining pollution"],
    ["Business ethics and its elements", "★★", "Listing values instead of elements"]
  ],
  weightNote: "Class XI has no board exam; this follows the CBSE Class XI syllabus, school exam papers modelled on CBSE sample patterns, and NCERT exercises.",
  defs: [
    "<b>Social responsibility:</b> the obligation of business to make decisions and act in ways that are desirable in terms of the values and objectives of society.",
    "<b>Economic responsibility:</b> producing goods and services that society wants and selling them at a profit.",
    "<b>Legal responsibility:</b> obeying the law of the land.",
    "<b>Ethical responsibility:</b> behaviour society expects that is not written in law.",
    "<b>Business ethics:</b> socially determined moral principles that should govern business activities."
  ],
  traps: [
    ["Following pollution laws is ethical responsibility.", "<b>False.</b> It is legal."],
    ["Discretionary responsibility is purely voluntary.", "<b>True.</b>"],
    ["Social responsibility means only charity.", "<b>False.</b> It covers economic, legal, ethical and discretionary duties."],
    ["Burden on consumers is an argument for social responsibility.", "<b>False.</b> It is against."],
    ["Responsibility to shareholders includes accurate information about the firm.", "<b>True.</b>"],
    ["Ethics are the same as laws.", "<b>False.</b> Ethics go beyond law."],
    ["Top management commitment is an element of business ethics.", "<b>True.</b>"],
    ["CSR spending of 2% applies to every company.", "<b>False.</b> Only those meeting the Companies Act thresholds."]
  ],
  extra: [
    { h: "Arguments against social responsibility", html: T(["Argument", "Meaning"], [
        ["Violation of profit maximisation", "Business exists to earn profit"],
        ["Burden on consumers", "Costs passed on through higher prices"],
        ["Lack of social skills", "Managers are not trained to solve social problems"],
        ["Lack of broad public support", "People may not want business in social work"]
      ]) }
  ],
  bad: "Following labour laws is ethical because it is good.",
  good: "Following labour laws is <b>legal responsibility</b>: it is <b>required by law</b>. Going beyond the law (e.g. paying above minimum wage because it is fair) is <b>ethical</b>.",
  keywords: "social responsibility · Carroll · economic · legal · ethical · discretionary · shareholders · workers · consumers · government and community · long-term interest · avoidance of regulation · availability of resources · environment protection · pollution · business ethics · code of conduct · compliance mechanism · CSR 2%.",
  hots: [
    { t: "H1 · Four kinds", m: 4, c: "A company (i) earns profit selling solar lamps (ii) pays GST on time (iii) refuses to bribe officials though no one would know (iv) funds a village library.",
      q: "Identify the kind in each.",
      a: ["(i) <b>Economic</b> (ii) <b>Legal</b> (iii) <b>Ethical</b> (iv) <b>Discretionary</b>. <span class=\"mk\">(1 × 4)</span>"] },
    { t: "H2 · Problem into opportunity", m: 3, c: "A sugar mill turns its bagasse waste into electricity and sells the extra power.",
      q: "Identify the argument for social responsibility.",
      a: ["<b>Converting problems into opportunities</b>: waste that would pollute becomes a source of income and clean energy. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Ethical lapse", m: 4, c: "A firm's ads claim its juice is '100% natural' though it has added colour.",
      q: "Which group is let down, and which element of ethics would prevent this?",
      a: ["<b>Consumers</b> (honest advertising). <span class=\"mk\">(2)</span>", "A <b>published code</b> with a <b>compliance mechanism</b> (checks before ads go out) and <b>top management commitment</b>. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain any six arguments in favour of social responsibility.", n: 9 },
    { t: "T2 · Groups", m: 4, c: "Explain the responsibility of business towards workers and the community.", n: 6 },
    { t: "T3 · MCQ", m: 1, c: "\"Business uses society's resources, so it must serve society\" supports: (a) profit maximisation (b) justification for existence (c) lack of skills (d) burden on consumers" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Legal responsibility is part of social responsibility. R: A socially responsible firm obeys the law. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Environment", m: 3, c: "Explain the role of business in environment protection.", n: 4 }
  ],
  key: [
    "<b>T1</b> Justification for existence; long-term interest; avoidance of regulation; maintenance of society; availability of resources; converting problems into opportunities; better environment for business; holding business responsible for social problems.",
    "<b>T2</b> Workers: fair wages, safety, respect, training. Community: jobs, environment protection, help weaker sections, obey laws.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> Commitment by top management; cleaner technology; comply with laws; participate in government programmes; assess pollution control; workshops and training."
  ]
}
});
