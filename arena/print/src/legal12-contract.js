/* Printable packs · Class XII Legal Studies · Unit 3A Law of Contract. Original questions. */
module.exports = ({ T, PR }) => ({
num: "3A", unit: "Unit", subject: "Legal Studies", title: "Law of Contract",
...PR.theory,
passMeta: "Free printable CBSE Class XII Legal Studies Law of Contract pack for weak students: essentials of a valid contract, offer and acceptance, consideration, capacity, free consent, void and voidable, remedies, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Legal Studies Law of Contract pack for full marks: Indian Contract Act 1872 sections, landmark cases, free consent, minor's agreement, breach and remedies, traps and HOTS questions with answer key.",
passCard: "For students who find Legal Studies hard: about 4 pages. Essentials of a contract, offer and acceptance, consideration, free consent and remedies as clue tables, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: Contract Act sections, landmark cases, free consent, minor's agreements, breach and remedies, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.theoryPass,
  pages: 4,
  lead: "Most questions give a short situation and ask <b>is there a valid contract?</b> Check the <b>essentials of s.10</b> one by one and quote the section.",
  topics: [
    { h: "Essentials of a valid contract (s.10)", html: T(["Essential", "Section"], [
        ["Offer and acceptance", "s.2(a), s.2(b)"],
        ["Lawful consideration", "s.2(d), s.23"],
        ["Capacity of parties (major, sound mind, not disqualified)", "s.11, s.12"],
        ["Free consent", "s.13, s.14"],
        ["Lawful object", "s.23"],
        ["Not expressly declared void", "s.24–30"],
        ["Intention to create legal relations", "Balfour v Balfour"]
      ]) },
    { h: "Free consent: what spoils it", html: T(["If the case says…", "Factor", "Section"], [
        ["\"threat to commit an offence\"", "Coercion", "s.15"],
        ["\"guardian used position of trust\"", "Undue influence", "s.16"],
        ["\"seller knowingly lied to deceive\"", "Fraud", "s.17"],
        ["\"seller innocently gave wrong facts\"", "Misrepresentation", "s.18"],
        ["\"both parties wrong about an essential fact\"", "Mistake of fact", "s.20"]
      ]) + '\n  <p style="font-size:13px">Coercion, undue influence, fraud and misrepresentation make a contract <b>voidable</b> (s.19, 19A). Bilateral mistake of fact makes it <b>void</b> (s.20).</p>' },
    { h: "Key cases", html: T(["Case", "Rule"], [
        ["Carlill v Carbolic Smoke Ball Co (1893)", "General offer can be accepted by anyone who performs the conditions"],
        ["Lalman Shukla v Gauri Dutt (1913)", "No acceptance without knowledge of the offer"],
        ["Mohori Bibee v Dharmodas Ghose (1903)", "A minor's agreement is void ab initio"],
        ["Balfour v Balfour (1919)", "Domestic arrangements lack intention to create legal relations"],
        ["Hadley v Baxendale (1854)", "Damages for losses that arise naturally or were in contemplation"]
      ]) },
    { h: "Remedies for breach", html: T(["Remedy", "Meaning"], [
        ["Damages (s.73)", "Money compensation for loss"],
        ["Specific performance", "Court orders the party to perform (Specific Relief Act 1963)"],
        ["Injunction", "Court order stopping a party from doing something"],
        ["Quantum meruit", "Payment for work already done"],
        ["Rescission", "Cancel the contract; aggrieved party freed"]
      ]) }
  ],
  facts: [
    "<b>Indian Contract Act, 1872</b>. <b>s.2(h)</b>: contract = an agreement enforceable by law.",
    "All contracts are agreements, but <b>not all agreements are contracts</b>.",
    "<b>Void</b> agreement: not enforceable at all. <b>Voidable</b> contract: enforceable at the option of one party.",
    "An <b>invitation to offer</b> (price list, display of goods) is not an offer.",
    "Agreements in <b>restraint of trade</b> (s.27) and <b>wagering</b> agreements (s.30) are void."
  ],
  solved: [
    { t: "Solved 1 · General offer", m: 3, c: "A company advertises ₹5,000 to anyone who finds its lost dog. Sana finds it after reading the ad.",
      q: "Can Sana claim the reward? Give the rule and case.",
      a: ["<b>Yes.</b> It is a <b>general offer</b>, accepted by performing its conditions. <span class=\"mk\">(2)</span>", "<b>Carlill v Carbolic Smoke Ball Co</b>. (If she had found it without knowing of the offer, Lalman Shukla v Gauri Dutt would deny her.) <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Minor", m: 3, c: "A 16-year-old mortgages his house for a loan of ₹50,000 and then refuses to repay.",
      q: "Is the mortgage valid? Give the case.",
      a: ["<b>No.</b> A minor's agreement is <b>void ab initio</b> (s.11). <span class=\"mk\">(2)</span>", "<b>Mohori Bibee v Dharmodas Ghose</b> (1903). <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Free consent", m: 3, c: "A seller says a used car has 'never had an accident', knowing it had two.",
      q: "Identify the factor and its effect on the contract.",
      a: ["<b>Fraud</b> (s.17): knowingly false statement to deceive. <span class=\"mk\">(2)</span>", "The contract is <b>voidable</b> at the buyer's option; he may also claim damages. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Remedies (6 marks)", m: 6, c: "A agrees to sell a rare painting to B for ₹10 lakh but then refuses. B had already arranged an exhibition.",
      q: "Explain three remedies available to B and which suits best.",
      a: ["<b>Damages</b> (s.73): compensation for losses arising naturally, e.g. exhibition costs. <span class=\"mk\">(1½)</span>",
        "<b>Specific performance</b>: court orders A to sell, because a rare painting is <b>unique</b> and money is not adequate. <span class=\"mk\">(1½)</span>",
        "<b>Injunction</b>: to stop A selling the painting to someone else. <span class=\"mk\">(1½)</span>",
        "Best: <b>specific performance</b> (with injunction), since the subject matter is unique. <span class=\"mk\">(1½)</span>"] }
  ],
  mcq: [
    "A contract is defined in: (a) s.2(a) (b) s.2(d) (c) s.2(h) (d) s.10",
    "A minor's agreement is: (a) valid (b) voidable (c) void ab initio (d) illegal but valid",
    "A shop's display of goods with price tags is: (a) an offer (b) an invitation to offer (c) acceptance (d) a contract",
    "Threat to commit an offence to get consent is: (a) fraud (b) coercion (c) undue influence (d) mistake"
  ],
  practice: [
    { t: "P1 · Consideration", m: 3, c: "Define consideration and state two of its rules.", n: 3 },
    { t: "P2 · Void vs voidable", m: 3, c: "State three differences between a void agreement and a voidable contract.", n: 4 },
    { t: "P3 · Undue influence", m: 3, c: "A doctor gets an elderly patient to sell her house to him cheaply. Identify the factor and its effect.", n: 3 },
    { t: "P4 · Intention", m: 3, c: "A husband promises his wife a monthly allowance and later stops. Can she sue? Give the case.", n: 3 },
    { t: "P5 · Essentials (6 marks)", m: 6, c: "Explain the essentials of a valid contract under s.10.", n: 8 }
  ],
  key: [
    "<b>P1</b> s.2(d): something done or promised at the promisor's desire. Rules: may move from promisee or any other person; must be real; need not be adequate; may be past, present or future.",
    "<b>P2</b> Void: no legal effect, from the start or later; voidable: valid until the aggrieved party rescinds; damages generally only in voidable.",
    "<b>P3</b> <b>Undue influence</b> (s.16), fiduciary relation; contract <b>voidable</b> at her option.",
    "<b>P4</b> <b>No</b>: no intention to create legal relations in domestic agreements; <b>Balfour v Balfour</b>.",
    "<b>P5</b> Offer and acceptance; consideration; capacity; free consent; lawful object; not declared void; intention; certainty.",
    "<b>MCQs</b> 1 (c) · 2 (c) · 3 (b) · 4 (b)"
  ]
},
top: {
  weightNote: "Based on the CBSE Legal Studies sample papers (2023-24 to 2026-27), recent board papers and the syllabus. Business laws (contract, torts, property, IPR) together carry about 20 marks.",
  weights: [
    ["Essentials of a valid contract (cases)", "★★★", "No section numbers"],
    ["Free consent", "★★★", "Fraud vs misrepresentation"],
    ["Offer, acceptance and landmark cases", "★★★", "Missing case names"],
    ["Capacity: minor's agreement", "★★", "Calling it voidable"],
    ["Breach and remedies", "★★", "Only damages"]
  ],
  defs: [
    "<b>Contract [s.2(h)]:</b> an agreement enforceable by law.",
    "<b>Offer [s.2(a)]:</b> when one person signifies to another his willingness to do or abstain from doing anything, to obtain that person's assent.",
    "<b>Consideration [s.2(d)]:</b> an act, abstinence or promise done at the desire of the promisor.",
    "<b>Free consent (s.14):</b> consent not caused by coercion, undue influence, fraud, misrepresentation or mistake.",
    "<b>Voidable contract [s.2(i)]:</b> an agreement enforceable at the option of one party but not the other."
  ],
  traps: [
    ["All agreements are contracts.", "<b>False.</b> Only those enforceable by law."],
    ["A minor's agreement is voidable.", "<b>False.</b> Void ab initio."],
    ["Fraud makes a contract voidable.", "<b>True.</b> s.19."],
    ["Consideration must be adequate.", "<b>False.</b> It must be real, not necessarily adequate."],
    ["Acceptance must be communicated and absolute.", "<b>True.</b>"],
    ["A price list is an offer.", "<b>False.</b> Invitation to offer."],
    ["Bilateral mistake of fact makes an agreement void.", "<b>True.</b> s.20."],
    ["Wagering agreements are valid.", "<b>False.</b> Void under s.30."]
  ],
  extra: [
    { h: "Fraud vs misrepresentation", html: T(["Basis", "Fraud", "Misrepresentation"], [
        ["Intention", "To deceive", "No intention to deceive"],
        ["Belief", "Knows it is false", "Believes it is true"],
        ["Damages", "Can also sue for damages", "Only rescission"],
        ["Section", "s.17", "s.18"]
      ]) }
  ],
  bad: "The contract is void because of fraud.",
  good: "The contract is <b>voidable</b> (not void) at the deceived party's option under <b>s.19</b>, because consent was caused by <b>fraud (s.17)</b>; he may also claim damages.",
  keywords: "Indian Contract Act 1872 · s.2(h) contract · s.2(a) offer · s.2(b) acceptance · s.2(d) consideration · s.10 essentials · s.11 capacity · minor · s.14 free consent · coercion s.15 · undue influence s.16 · fraud s.17 · misrepresentation s.18 · mistake s.20 · void · voidable · Carlill · Lalman Shukla · Mohori Bibee · Balfour · Hadley v Baxendale · damages s.73 · specific performance · injunction · quantum meruit.",
  hots: [
    { t: "H1 · Valid or not?", m: 4, c: "(i) A promises to pay B ₹1 lakh to beat C. (ii) A sells his horse to B; unknown to both, it had died that morning. (iii) A agrees to sell a ₹5 lakh car for ₹1 lakh freely. (iv) A, of unsound mind at the time, signs a contract.",
      q: "State the status of each.",
      a: ["(i) <b>Void</b>: unlawful object (s.23). (ii) <b>Void</b>: mutual mistake of fact (s.20). <span class=\"mk\">(2)</span>", "(iii) <b>Valid</b>: inadequate consideration is fine if consent is free. (iv) <b>Void</b>: no capacity (s.12). <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Damages", m: 3, c: "A courier delays delivery of a mill's broken shaft; the mill stays shut for 10 days. The courier was not told the mill had no spare.",
      q: "Can the mill claim loss of profits? Cite the case.",
      a: ["<b>No</b>, the loss was not in the contemplation of both parties and did not arise naturally from the breach. <b>Hadley v Baxendale</b>. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Acceptance", m: 3, c: "A offers to sell his bike for ₹40,000. B replies: 'I accept if you include a new helmet.'",
      q: "Is there a contract?",
      a: ["<b>No.</b> Acceptance must be <b>absolute and unqualified</b>; B's reply is a <b>counter-offer</b>, which rejects the original offer. <span class=\"mk\">(3)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain the factors that affect free consent with sections and examples.", n: 9 },
    { t: "T2 · Offer", m: 4, c: "Distinguish between an offer and an invitation to offer with examples.", n: 5 },
    { t: "T3 · MCQ", m: 1, c: "Payment for work done under a contract that is discharged midway is: (a) damages (b) quantum meruit (c) injunction (d) rescission" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: A domestic agreement between spouses is usually not a contract. R: There is no intention to create legal relations. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Minor", m: 3, c: "State three rules about agreements with minors.", n: 4 }
  ],
  key: [
    "<b>T1</b> Coercion s.15; undue influence s.16; fraud s.17; misrepresentation s.18; mistake s.20–22, each with effect (voidable/void) and example.",
    "<b>T2</b> Offer: willingness to be bound on acceptance. Invitation: asks others to make offers (price lists, tenders, auctions, shop displays).",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> Void ab initio; cannot be ratified on majority; no estoppel against a minor; minor can be a promisee/beneficiary; necessaries supplied are paid from his property (s.68)."
  ]
}
});
