/* Printable packs · Class XII Legal Studies · Unit 3B Law of Torts. Original questions. */
module.exports = ({ T, PR }) => ({
num: "3B", unit: "Unit", subject: "Legal Studies", title: "Law of Torts",
...PR.theory,
passMeta: "Free printable CBSE Class XII Legal Studies Law of Torts pack for weak students: negligence and its essentials, strict and absolute liability, vicarious liability, defences, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Legal Studies Law of Torts pack for full marks: Donoghue v Stevenson, Rylands v Fletcher, M.C. Mehta, damnum sine injuria, injuria sine damno, general defences, traps and HOTS questions with answer key.",
passCard: "For students who find Legal Studies hard: about 4 pages. Negligence, strict and absolute liability, vicarious liability and defences as clue tables with landmark cases, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: landmark tort cases, strict vs absolute liability, damnum sine injuria, general defences, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.theoryPass,
  pages: 4,
  lead: "Tort questions give a situation and ask <b>who is liable and why</b>. Name the <b>principle</b>, quote the <b>case</b>, and apply it.",
  topics: [
    { h: "Negligence: three essentials", html: T(["Essential", "Meaning"], [
        ["Duty of care", "Defendant owed a legal duty to the plaintiff"],
        ["Breach of duty", "He failed to take reasonable care"],
        ["Damage", "Plaintiff suffered harm caused by the breach"]
      ]) + '\n  <p style="font-size:13px"><b>Donoghue v Stevenson (1932)</b>: a snail in a ginger-beer bottle; the manufacturer owed a duty of care to the consumer (the <b>neighbour principle</b>).</p>' },
    { h: "Strict vs absolute liability", html: T(["Basis", "Strict liability", "Absolute liability"], [
        ["Case", "Rylands v Fletcher (1868)", "M.C. Mehta v Union of India (1987, oleum gas leak)"],
        ["Applies to", "Escape of a dangerous thing from land put to non-natural use", "Enterprises in hazardous or inherently dangerous activity"],
        ["Exceptions", "Act of God, plaintiff's own fault, consent, act of a stranger, statutory authority", "No exceptions"],
        ["Damages", "Compensatory", "Linked to the enterprise's size and capacity"]
      ]) },
    { h: "Key maxims", html: T(["Maxim", "Meaning", "Case"], [
        ["Damnum sine injuria", "Damage without legal injury: no tort", "Gloucester Grammar School (1410)"],
        ["Injuria sine damno", "Legal injury without damage: tort", "Ashby v White (1703)"],
        ["Volenti non fit injuria", "No injury to one who consents", "Hall v Brooklands Auto Racing Club"],
        ["Res ipsa loquitur", "The thing speaks for itself (negligence presumed)", "—"],
        ["Respondeat superior", "Let the master answer (vicarious liability)", "—"]
      ]) },
    { h: "Vicarious liability", html: T(["Relationship", "Who is liable"], [
        ["Master and servant", "Master, for acts in the course of employment"],
        ["Principal and agent", "Principal, for authorised acts"],
        ["Partners", "Firm and all partners, for acts in the course of business"],
        ["State", "Government, for sovereign vs non-sovereign acts (Kasturi Lal; State of Rajasthan v Vidyawati)"]
      ]) }
  ],
  facts: [
    "A <b>tort</b> is a civil wrong (not a breach of contract) for which the remedy is <b>unliquidated damages</b>.",
    "Tort law in India is largely <b>uncodified</b> and based on English common law and judgments.",
    "<b>Bhopal Gas Tragedy</b> (1984) led to stricter rules for hazardous industries.",
    "<b>General defences</b>: volenti non fit injuria, plaintiff the wrongdoer, inevitable accident, act of God, private defence, mistake, necessity, statutory authority.",
    "Tort vs crime: tort is a private wrong (compensation); crime is a public wrong (punishment)."
  ],
  solved: [
    { t: "Solved 1 · Negligence", m: 3, c: "A shop's wet floor has no warning sign. A customer slips and breaks her wrist.",
      q: "Is the shop liable? Apply the essentials.",
      a: ["<b>Duty of care</b> to customers; <b>breach</b> by not putting a sign or drying the floor; <b>damage</b>: broken wrist caused by the breach. <span class=\"mk\">(2)</span>", "Shop is <b>liable for negligence</b> (Donoghue v Stevenson principle). <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Damnum sine injuria", m: 3, c: "A new coaching centre opens next to an old one and charges less. The old one loses half its students and sues.",
      q: "Will it succeed? Give the maxim and case.",
      a: ["<b>No.</b> There is damage but no violation of a legal right: <b>damnum sine injuria</b>. <span class=\"mk\">(2)</span>", "<b>Gloucester Grammar School case</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Absolute liability", m: 3, c: "Toxic gas leaks from a chemical plant after an earthquake and injures villagers.",
      q: "Can the plant plead 'act of God'? Explain.",
      a: ["<b>No.</b> It is engaged in a <b>hazardous activity</b>, so <b>absolute liability</b> applies with <b>no exceptions</b>. <span class=\"mk\">(2)</span>", "<b>M.C. Mehta v Union of India</b> (1987). <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Strict liability (6 marks)", m: 6, c: "A farmer builds a large water tank on his land. It bursts and floods his neighbour's shop.",
      q: "Explain the rule that applies, its essentials and any three exceptions.",
      a: ["<b>Strict liability</b>, <b>Rylands v Fletcher</b> (1868). <span class=\"mk\">(1)</span>",
        "Essentials: a <b>dangerous thing</b> brought on land; <b>escape</b> from the land; <b>non-natural use</b> of land. <span class=\"mk\">(2)</span>",
        "Exceptions: <b>act of God</b>; <b>plaintiff's own fault</b>; <b>consent</b> of plaintiff; <b>act of a stranger</b>; <b>statutory authority</b>. Any three. <span class=\"mk\">(3)</span>"] }
  ],
  mcq: [
    "Rylands v Fletcher laid down: (a) absolute liability (b) strict liability (c) vicarious liability (d) negligence",
    "Legal injury without actual damage is: (a) damnum sine injuria (b) injuria sine damno (c) volenti (d) res ipsa loquitur",
    "Absolute liability was laid down in: (a) Donoghue v Stevenson (b) M.C. Mehta v UoI (c) Ashby v White (d) Carlill",
    "The remedy in tort is mainly: (a) imprisonment (b) unliquidated damages (c) fine to the State (d) specific performance"
  ],
  practice: [
    { t: "P1 · Volenti", m: 3, c: "A spectator at a cricket match is hit by a ball. Can he sue? Explain the defence.", n: 3 },
    { t: "P2 · Ashby v White", m: 3, c: "A voter is wrongly stopped from voting; his candidate wins anyway. Can he sue? Give the maxim.", n: 3 },
    { t: "P3 · Vicarious", m: 3, c: "A bus driver hits a pedestrian while on duty. Who is liable and why?", n: 3 },
    { t: "P4 · Tort vs crime", m: 3, c: "State three differences between a tort and a crime.", n: 4 },
    { t: "P5 · Strict vs absolute (6 marks)", m: 6, c: "Distinguish between strict and absolute liability with cases.", n: 8 }
  ],
  key: [
    "<b>P1</b> <b>No</b>: <b>volenti non fit injuria</b>; he consented to normal risks of the game.",
    "<b>P2</b> <b>Yes</b>: <b>injuria sine damno</b>; his legal right to vote was violated. Ashby v White.",
    "<b>P3</b> The <b>employer (bus company)</b>: vicarious liability for acts done in the course of employment.",
    "<b>P4</b> Private vs public wrong; damages vs punishment; parties (plaintiff vs State); law (uncodified vs BNS).",
    "<b>P5</b> Origin cases; scope; exceptions; damages; Indian context (Bhopal).",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  weightNote: "Based on the CBSE Legal Studies sample papers (2023-24 to 2026-27), recent board papers and the syllabus. Business laws together carry about 20 marks; torts is a frequent case-based area.",
  weights: [
    ["Negligence and its essentials", "★★★", "Missing one essential"],
    ["Strict vs absolute liability", "★★★", "Allowing exceptions under absolute liability"],
    ["Maxims with cases", "★★★", "Swapping damnum and injuria"],
    ["Vicarious liability", "★★", "No 'course of employment' test"],
    ["General defences", "★★", "Listing without explaining"]
  ],
  defs: [
    "<b>Tort:</b> a civil wrong, other than breach of contract or trust, for which the remedy is unliquidated damages.",
    "<b>Negligence:</b> breach of a legal duty to take care, causing damage to the plaintiff.",
    "<b>Strict liability:</b> liability without fault for the escape of a dangerous thing from land used non-naturally, subject to exceptions.",
    "<b>Absolute liability:</b> liability without any exception for harm caused by a hazardous enterprise.",
    "<b>Vicarious liability:</b> liability of one person for a tort committed by another, because of their relationship."
  ],
  traps: [
    ["Absolute liability allows the defence of act of God.", "<b>False.</b> No exceptions."],
    ["Damnum sine injuria gives a right to sue.", "<b>False.</b> No legal injury, no tort."],
    ["Injuria sine damno is actionable.", "<b>True.</b>"],
    ["Donoghue v Stevenson gave the neighbour principle.", "<b>True.</b>"],
    ["An employer is liable for every act of an employee.", "<b>False.</b> Only acts in the course of employment."],
    ["Tort law in India is fully codified.", "<b>False.</b> Mostly judge-made."],
    ["M.C. Mehta case arose from an oleum gas leak in Delhi.", "<b>True.</b> 1985–86, Shriram Foods and Fertilisers."],
    ["Consent is a defence under strict liability.", "<b>True.</b>"]
  ],
  extra: [
    { h: "General defences in tort", html: T(["Defence", "Example"], [
        ["Volenti non fit injuria", "Spectator at a sports event"],
        ["Inevitable accident", "Horse suddenly bolts despite care"],
        ["Act of God", "Unprecedented storm or flood"],
        ["Private defence", "Reasonable force to protect self or property"],
        ["Necessity", "Destroying property to stop a fire spreading"],
        ["Statutory authority", "Noise from an authorised railway"]
      ]) }
  ],
  bad: "The factory is liable because it was careless.",
  good: "The factory is <b>absolutely liable</b>: it carried on a <b>hazardous activity</b>, and under <b>M.C. Mehta v Union of India (1987)</b> such an enterprise must pay for any harm <b>without any exception</b>, even without negligence.",
  keywords: "tort · civil wrong · unliquidated damages · negligence · duty of care · breach · damage · Donoghue v Stevenson · neighbour principle · strict liability · Rylands v Fletcher · non-natural use · absolute liability · M.C. Mehta · damnum sine injuria · injuria sine damno · Ashby v White · volenti non fit injuria · vicarious liability · respondeat superior · general defences.",
  hots: [
    { t: "H1 · Which principle?", m: 4, c: "(i) A builder's crane falls on a passer-by during work. (ii) A fireworks factory explodes in a heavy storm, hurting neighbours. (iii) A mall opens and nearby shops lose sales.",
      q: "Name the principle and whether there is liability.",
      a: ["(i) <b>Negligence / vicarious liability</b>: liable. (ii) <b>Absolute liability</b> (hazardous): liable, act of God no defence. <span class=\"mk\">(3)</span>", "(iii) <b>Damnum sine injuria</b>: not liable. <span class=\"mk\">(1)</span>"] },
    { t: "H2 · Defence", m: 3, c: "A fire is spreading in a market; firemen pull down A's shop to stop it reaching a petrol pump.",
      q: "Can A sue the firemen?",
      a: ["<b>No.</b> The defence of <b>necessity</b>: harm done to prevent a greater harm in the public interest. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Res ipsa loquitur", m: 4, c: "A patient finds a surgical clamp left in her abdomen after an operation.",
      q: "Must she prove exactly how the doctor was careless? Explain.",
      a: ["<b>No.</b> <b>Res ipsa loquitur</b>: the thing speaks for itself. <span class=\"mk\">(2)</span>", "A clamp is not left inside without negligence; the burden shifts to the hospital to disprove it. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain negligence with its essentials and the case of Donoghue v Stevenson.", n: 9 },
    { t: "T2 · Maxims", m: 4, c: "Distinguish damnum sine injuria and injuria sine damno with cases.", n: 5 },
    { t: "T3 · MCQ", m: 1, c: "Which is NOT an exception to strict liability? (a) Act of God (b) Consent (c) Act of a stranger (d) Hazardous activity" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: An employer is liable for a driver's accident during a delivery trip. R: The act was in the course of employment. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Defences", m: 3, c: "Explain any three general defences in tort.", n: 4 }
  ],
  key: [
    "<b>T1</b> Duty of care, breach, damage; the snail-in-the-bottle case; neighbour principle; manufacturer liable to the ultimate consumer.",
    "<b>T2</b> Damage without legal injury (Gloucester) vs legal injury without damage (Ashby v White).",
    "<b>T3</b> (d).",
    "<b>T4</b> (a).",
    "<b>T5</b> Volenti; inevitable accident; act of God; private defence; necessity; statutory authority (any three)."
  ]
}
});
