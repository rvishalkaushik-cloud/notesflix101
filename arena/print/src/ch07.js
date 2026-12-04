/* Printable packs · Class XII BST · Ch 7 Directing. Original cases. */
module.exports = ({ T }) => ({
num: "7", title: "Directing",
passMeta: "Free printable CBSE Class XII Business Studies Chapter 7 Directing pack for students who find BST hard: communication barriers, incentives, leadership styles and Maslow as clue-word tables, solved case studies including 6-mark cases, and practice cases.",
topMeta: "Free printable CBSE Class XII Business Studies Chapter 7 Directing pack for students aiming at full marks: barrier classification, financial vs non-financial incentives, 1-mark traps, HOTS cases with answer key.",
passCard: "For students who find BST hard: about 5 pages. Communication barriers, incentives, leadership styles and Maslow's needs as clue-word tables, solved case studies (incl. a 6-mark case), practice cases and MCQs. Free to view, print and download as PDF.",
topCard: "For full marks: marking-scheme keywords, barrier classification, incentives decoded, leadership and motivation, trap sheet, HOTS cases and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  pages: 5,
  lead: "This is a big chapter, but most questions come from <b>4 topics</b>: Communication barriers, Incentives, Leadership styles and Maslow's needs. Learn the <b>clue words</b>. Find the clue, name it, explain in two lines.",
  topics: [
    { h: "Barriers to communication", html: T(["If the case says…", "Barrier", "Type"], [
        ["\"used technical words the workers did not understand\"", "Technical jargon", "Semantic"],
        ["\"Hindi notice translated badly into English\"", "Faulty translation", "Semantic"],
        ["\"same word has two meanings\" / \"message badly worded\"", "Symbols with different meanings / Badly expressed message", "Semantic"],
        ["\"said ‘well done’ but looked angry\"", "Body language and gesture decoding", "Semantic"],
        ["\"was busy on the phone, did not listen\"", "Lack of attention", "Psychological"],
        ["\"judged the idea before hearing it fully\"", "Premature evaluation", "Psychological"],
        ["\"message lost as it passed through many people\"", "Loss by transmission and poor retention", "Psychological"],
        ["\"workers do not trust the manager\"", "Distrust", "Psychological"],
        ["\"too many levels, rigid rules, status gap\"", "Complex structure / Rules / Status", "Organisational"],
        ["\"boss fears his authority will be challenged\" / \"no reward for suggestions\"", "Fear of challenge to authority / Lack of proper incentives", "Personal"]
      ]) + '\n  <p><b>Measures:</b> clarify ideas first · communicate as per the receiver\'s needs · consult others · mind language and tone · ensure feedback · follow up · be a good listener.</p>' },
    { h: "Incentives (financial vs non-financial)", html: T(["If the case says…", "Incentive", "Type"], [
        ["\"salary hike, DA\" / \"extra pay for extra output\"", "Pay and allowances / Productivity-linked wage", "Financial"],
        ["\"bonus\" / \"share in profit\"", "Bonus / Profit sharing", "Financial"],
        ["\"shares at a lower price\"", "Co-partnership / Stock option", "Financial"],
        ["\"pension, gratuity, PF\"", "Retirement benefits", "Financial"],
        ["\"free car, house, medical\"", "Perquisites", "Financial"],
        ["\"bigger cabin, new title\"", "Status", "Non-financial"],
        ["\"more challenging, interesting work\"", "Job enrichment", "Non-financial"],
        ["\"Employee of the Month\"", "Employee recognition", "Non-financial"],
        ["\"permanent job, no fear of losing it\"", "Job security", "Non-financial"],
        ["\"workers sit on committees, give views\"", "Employee participation", "Non-financial"],
        ["\"freedom to decide on their own\"", "Employee empowerment", "Non-financial"],
        ["\"friendly culture, trust, autonomy\"", "Organisational climate", "Non-financial"]
      ]) },
    { h: "Leadership styles", html: T(["If the case says…", "Style"], [
        ["\"gives orders, takes decisions alone, expects obedience\"", "Autocratic (authoritarian)"],
        ["\"consults the team, decides together\"", "Democratic (participative)"],
        ["\"lets the team decide everything on their own\"", "Laissez-faire (free-rein)"]
      ]) },
    { h: "Maslow's hierarchy of needs (from bottom to top)", html: T(["Need", "Clue words / how to meet it"], [
        ["1. Basic physiological", "food, shelter, basic salary"],
        ["2. Safety / security", "job security, pension, safe workplace"],
        ["3. Affiliation / belonging", "friendship, team, acceptance"],
        ["4. Esteem", "respect, status, recognition"],
        ["5. Self-actualisation", "becoming what one can be, growth, achieving full potential"]
      ]) + '\n  <p>⚠ Only an <b>unsatisfied</b> need motivates. Once a need is met, the next higher need motivates.</p>' }
  ],
  facts: [
    "Elements of directing: <b>supervision, motivation, leadership, communication</b>.",
    "<b>Importance of directing:</b> initiates action · integrates efforts · motivates · helps bring changes · brings balance and stability.",
    "Motivation is an <b>internal feeling</b>; it can be <b>positive</b> (reward) or <b>negative</b> (punishment).",
    "The <b>grapevine</b> is informal communication.",
    "A <b>supervisor</b> is the link between workers and management."
  ],
  solved: [
    { t: "Solved 1 · Communication barriers", m: 3, c: "The production head told workers, “Improve the OEE by 5% and reduce TPM downtime.” Workers did not understand. When a worker tried to suggest an idea, the manager interrupted and rejected it before hearing it fully.",
      q: "Identify the two barriers and their types.",
      a: ["(i) <b>Technical jargon</b> (semantic barrier): “OEE … TPM downtime” not understood by workers. <span class=\"mk\">(1½)</span>", "(ii) <b>Premature evaluation</b> (psychological barrier): “rejected it before hearing it fully”. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 2 · Incentives", m: 3, c: "Swift Software gives its best coders a share of the company's profits, a bigger cabin with a new title, and more challenging projects.",
      q: "Identify the three incentives and classify them.",
      a: ["(i) <b>Profit sharing</b> (financial). <span class=\"mk\">(1)</span>", "(ii) <b>Status</b> (non-financial): “bigger cabin with a new title”. <span class=\"mk\">(1)</span>", "(iii) <b>Job enrichment</b> (non-financial): “more challenging projects”. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Leadership style", m: 3, c: "At Neptune Labs, the head scientist explains the goal to her team, asks for their views, and finalises the research plan only after discussing it with them.",
      q: "Identify and explain the leadership style.",
      a: ["<b>Democratic (participative) style</b>: the leader develops action plans and makes decisions <b>in consultation with subordinates</b>, encourages them to participate, and respects their opinions. <span class=\"mk\">(3)</span>"] },
    { t: "Solved 4 · Maslow (6-mark case)", m: 6, c: "Rakesh joined Prime Motors as a technician. With his first salary he paid for food and rent. After a year he was made permanent and joined the pension plan. He made many friends and joined the company's cricket team. Last month he was named “Technician of the Year”. Now he wants to become the best engine designer in the country.",
      q: "Identify and explain the five needs of Maslow in the case, in order.",
      a: ["<b>(i) Basic physiological</b>: “paid for food and rent”. <span class=\"mk\">(1)</span>",
        "<b>(ii) Safety/security</b>: “made permanent and joined the pension plan”. <span class=\"mk\">(1)</span>",
        "<b>(iii) Affiliation/belonging</b>: “made many friends and joined the cricket team”. <span class=\"mk\">(1)</span>",
        "<b>(iv) Esteem</b>: “named Technician of the Year”. <span class=\"mk\">(1)</span>",
        "<b>(v) Self-actualisation</b>: “wants to become the best engine designer”. <span class=\"mk\">(1)</span>", "Order and the idea that a satisfied need stops motivating. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "Giving shares to employees at a lower price is: (a) bonus (b) stock option (c) perquisite (d) status",
    "“Message lost as it passes through many levels” is a: (a) semantic (b) psychological (c) organisational (d) personal barrier",
    "A leader who allows the team full freedom is: (a) autocratic (b) democratic (c) laissez-faire (d) bureaucratic",
    "Which is a non-financial incentive? (a) Pension (b) Job security (c) Bonus (d) Profit sharing"
  ],
  practice: [
    { t: "P1 · Barriers", m: 3, c: "A manager's English circular was translated into Marathi so badly that workers misunderstood it. Also, the manager never welcomed suggestions because he feared juniors might look smarter. Identify the barriers and their types.", n: 3 },
    { t: "P2 · Incentives", m: 3, c: "A bank gives its staff free medical care and a car, and also forms committees in which clerks discuss work problems with managers. Identify and classify the incentives.", n: 3 },
    { t: "P3 · Leadership", m: 3, c: "Mr. Sen takes all decisions himself, gives orders and expects them to be followed without questions. Identify the style and one situation where it is useful.", n: 3 },
    { t: "P4 · Importance of directing", m: 3, c: "Explain three points of importance of directing.", n: 3 },
    { t: "P5 · Communication (6-mark case)", m: 6, c: "At Orchid Exports, a notice about a new shift system passed through five levels before reaching workers and many details were lost. Workers were busy and did not read it carefully. Because of strict rules, workers could not talk directly to the plant head. Many workers also distrusted the HR manager.<br>Identify four barriers with their types and suggest two measures to overcome them.", n: 8 }
  ],
  key: [
    "<b>P1</b> Faulty translation (semantic); Fear of challenge to authority (personal).",
    "<b>P2</b> Perquisites (financial: medical care, car); Employee participation (non-financial: committees).",
    "<b>P3</b> Autocratic. Useful when quick decisions are needed, or subordinates are new/untrained.",
    "<b>P4</b> Any three: initiates action; integrates employees' efforts; motivates employees; facilitates implementation of changes; brings balance and stability.",
    "<b>P5</b> Loss by transmission (psychological); Lack of attention (psychological); Rules and regulations / complexity in organisation structure (organisational); Distrust (psychological). Measures: communicate according to needs of the receiver; ensure proper feedback; follow up; consult others; be a good listener.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (c) · 4 (b)"
  ]
},
top: {
  weights: [
    ["Barriers to communication and measures", "★★★", "Naming the barrier but not its type; \"poor retention\" put under semantic"],
    ["Financial and non-financial incentives", "★★★", "Calling perquisites non-financial; mixing job enrichment with recognition"],
    ["Leadership: styles and qualities", "★★★", "Swapping democratic and laissez-faire"],
    ["Motivation: features, Maslow", "★★★", "Saying a satisfied need motivates"],
    ["Importance and elements of directing; supervision", "★★", "Saying directing happens only at top level"]
  ],
  weightNote: "Based on the 2024, 2025 and 2026 board papers (EduRev compilations), the 2025-26 and 2026-27 CBSE sample papers and the long-term pattern since 2015. Directing is one of the highest-scoring chapters.",
  defs: [
    "<b>Directing:</b> instructing, guiding, communicating and inspiring people in the organisation; it <b>initiates action</b>.",
    "<b>Motivation:</b> the process of <b>stimulating people to action</b> to accomplish desired goals; it depends on satisfying <b>needs</b>. Features: internal feeling · produces goal-directed behaviour · can be positive or negative · complex process.",
    "<b>Leadership:</b> the process of <b>influencing the behaviour</b> of people by making them strive voluntarily towards achievement of organisational goals.",
    "<b>Communication:</b> the process of <b>exchange of ideas, views, facts, feelings</b> between two or more persons to create common understanding. Elements: sender, message, encoding, media, decoding, receiver, feedback, noise.",
    "<b>Incentive:</b> all measures used to <b>motivate</b> people to improve performance; <b>financial</b> (in money or measurable in money) and <b>non-financial</b>.",
    "<b>Supervision:</b> overseeing what is being done by subordinates and giving instructions to ensure optimum utilisation of resources."
  ],
  traps: [
    ["Directing takes place only at the top level.", "<b>False.</b> It is <b>pervasive</b>, at every level."],
    ["A satisfied need motivates behaviour.", "<b>False.</b> Only an <b>unsatisfied</b> need motivates."],
    ["Perquisites are a non-financial incentive.", "<b>False.</b> They are <b>financial</b> (measurable in money)."],
    ["Poor retention is a semantic barrier.", "<b>False.</b> It is <b>psychological</b>."],
    ["Status-based gaps are a personal barrier.", "<b>False.</b> Status is an <b>organisational</b> barrier."],
    ["Democratic leaders give complete freedom to subordinates.", "<b>False.</b> That is <b>laissez-faire</b>."],
    ["Directing increases resistance to change.", "<b>False.</b> It <b>facilitates</b> implementation of changes."],
    ["A poor phone line is a barrier called noise.", "<b>True.</b> Noise is any obstruction in communication."],
    ["Motivation can only be positive.", "<b>False.</b> It can be <b>negative</b> too (punishment, demotion)."]
  ],
  extra: [
    { h: "Order of elements of communication", html: '<div class="box"><p><span class="code">Sender → Message → Encoding → Media → Decoding → Receiver → Feedback</span>, with <b>noise</b> possible at any stage.</p><p><b>Formal vs informal communication:</b> formal follows the chain of command (vertical, horizontal); informal (grapevine) arises from social interaction and spreads fast but may carry rumours.</p></div>' }
  ],
  bad: "Barrier: language problem. The workers could not understand.",
  good: "<b>Technical jargon (semantic barrier)</b>: “told workers to improve the OEE and reduce TPM downtime”. Specialists use technical words that people outside the field do not understand, so the message is not decoded correctly.",
  keywords: "instructing, guiding, communicating and inspiring · initiates action · integrates efforts · balance and stability · supervision · stimulating people to action · unsatisfied need · physiological, safety, affiliation, esteem, self-actualisation · influencing behaviour · voluntarily · autocratic, democratic, laissez-faire · encoding · decoding · feedback · noise · semantic, psychological, organisational, personal barriers · premature evaluation · perquisites · job enrichment · employee empowerment · organisational climate.",
  hots: [
    { t: "H1 · Incentives sorted", m: 6, c: "Galaxy Retail gives staff pension and gratuity, a 10% share in profits, permanent jobs after one year, an “Employee of the Month” award, and the freedom for store teams to decide displays on their own. Staff in the best store also get a company flat.",
      q: "Identify six incentives and classify them as financial or non-financial.",
      a: ["Financial: <b>retirement benefits</b> (pension, gratuity); <b>profit sharing</b> (10% share); <b>perquisites</b> (company flat). <span class=\"mk\">(3)</span>", "Non-financial: <b>job security</b> (permanent jobs); <b>employee recognition</b> (Employee of the Month); <b>employee empowerment</b> (freedom to decide). <span class=\"mk\">(3)</span>"] },
    { t: "H2 · Barrier types", m: 4, c: "Mr. Das has rigid rules that every message must go through his office. He does not trust his juniors' abilities, so he never asks them for ideas. One junior said “I'll do it ASAP”, but Mr. Das read it as rude.",
      q: "Identify three barriers with their types.",
      a: ["<b>Rules and regulations</b> (organisational): every message through his office. <b>Lack of confidence of superior in subordinates</b> (personal): “does not trust his juniors' abilities”. <b>Symbols with different meanings / body language decoding</b> (semantic): “ASAP” read as rude. <span class=\"mk\">(4)</span>"] },
    { t: "H3 · Maslow in reverse", m: 3, c: "A senior engineer earns well, has a secure job, good friends and an award. She now feels bored and wants to create something new.",
      q: "Which need is unsatisfied? Suggest one incentive.",
      a: ["<b>Self-actualisation</b> need. Incentive: <b>job enrichment</b> (challenging, creative projects) or career advancement opportunity. <span class=\"mk\">(3)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain six non-financial incentives.", n: 9 },
    { t: "T2 · Measures", m: 4, c: "Explain four measures to improve communication effectiveness.", n: 6 },
    { t: "T3 · Leadership qualities", m: 3, c: "Explain three qualities of a good leader.", n: 4 },
    { t: "T4 · A-R", m: 1, c: "Assertion (A): Maslow's theory says a satisfied need no longer motivates. Reason (R): People's behaviour is affected by their needs. (a) both true, R explains A (b) both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Which is NOT?", m: 1, c: "Which is NOT a psychological barrier? (a) Premature evaluation (b) Lack of attention (c) Distrust (d) Faulty translation" }
  ],
  key: [
    "<b>T1</b> Status; organisational climate; career advancement opportunity; job enrichment; employee recognition programmes; job security; employee participation; employee empowerment (any six).",
    "<b>T2</b> Clarify ideas before communication; communicate according to the needs of the receiver; consult others; be aware of language, tone and content; convey things of help and value; ensure proper feedback; communicate for the present as well as the future; follow up; be a good listener.",
    "<b>T3</b> Physical features, knowledge, integrity, initiative, communication skills, motivation skills, self-confidence, decisiveness, social skills (any three, explained).",
    "<b>T4</b> (b). Both true, but R only says needs affect behaviour; it does not explain why a satisfied need stops motivating.",
    "<b>T5</b> (d) (semantic)."
  ]
}
});
