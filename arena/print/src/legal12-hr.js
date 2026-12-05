/* Printable packs · Class XII Legal Studies · Unit 5 Human Rights in India. Original questions. */
module.exports = ({ T, PR }) => ({
num: "5", unit: "Unit", subject: "Legal Studies", title: "Human Rights in India",
...PR.theory,
passMeta: "Free printable CBSE Class XII Legal Studies Human Rights pack for weak students: UDHR, fundamental rights, fundamental duties, NHRC and SHRC, rights of women, children and minorities, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Legal Studies Human Rights pack for full marks: Protection of Human Rights Act 1993, NHRC composition and functions, fundamental duties under Art 51A, landmark cases, traps and HOTS questions with answer key.",
passCard: "For students who find Legal Studies hard: about 4 pages. UDHR, fundamental rights and duties, NHRC and protection of vulnerable groups as clue tables, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: Protection of Human Rights Act 1993, NHRC composition and functions, Art 51A duties, landmark cases, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.theoryPass,
  pages: 4,
  lead: "Questions ask about the <b>NHRC</b>, <b>fundamental duties</b>, and which <b>right or article</b> protects a person. Learn the article table.",
  topics: [
    { h: "Fundamental rights (Part III)", html: T(["Right", "Articles"], [
        ["Equality", "14–18"],
        ["Freedom (speech, movement, life and liberty)", "19–22"],
        ["Against exploitation (trafficking, child labour)", "23–24"],
        ["Freedom of religion", "25–28"],
        ["Cultural and educational rights", "29–30"],
        ["Constitutional remedies", "32"]
      ]) },
    { h: "NHRC", html: T(["Point", "Detail"], [
        ["Law", "Protection of Human Rights Act, 1993"],
        ["Chairperson", "Former Chief Justice of India or former SC judge"],
        ["Members", "Judges, experts (incl. one woman) + ex-officio chairs of other national commissions"],
        ["Appointed by", "President, on recommendation of a committee headed by the PM"],
        ["Powers", "Inquire into violations, visit jails, recommend compensation; powers of a civil court"]
      ]) + '\n  <p style="font-size:13px">NHRC cannot inquire into a matter more than <b>one year</b> old, and its recommendations are <b>not binding</b>.</p>' },
    { h: "Fundamental duties (Art 51A)", html: T(["Point", "Detail"], [
        ["Added by", "42nd Amendment, 1976 (Swaran Singh Committee)"],
        ["Number", "11 (11th added by 86th Amendment, 2002)"],
        ["Examples", "Respect the Constitution, flag and anthem; protect environment; develop scientific temper; safeguard public property"],
        ["11th duty", "Parent/guardian to provide education to child aged 6–14"]
      ]) },
    { h: "Protecting vulnerable groups", html: T(["Group", "Law / body"], [
        ["Women", "Protection of Women from Domestic Violence Act 2005; POSH Act 2013; NCW"],
        ["Children", "RTE Act 2009; POCSO Act 2012; Child Labour Act; NCPCR"],
        ["Persons with disabilities", "RPwD Act 2016"],
        ["SC/ST", "SC/ST (Prevention of Atrocities) Act 1989; NCSC, NCST"]
      ]) }
  ],
  facts: [
    "<b>UDHR</b> was adopted on <b>10 December 1948</b> (Human Rights Day).",
    "<b>Human rights</b> under the 1993 Act: rights to life, liberty, equality and dignity guaranteed by the Constitution or international covenants and enforceable by courts.",
    "<b>State Human Rights Commissions</b> handle violations within a state.",
    "<b>Maneka Gandhi v Union of India</b> (1978) widened Art 21 (procedure must be fair, just and reasonable).",
    "<b>Vishaka v State of Rajasthan</b> (1997) laid down guidelines against sexual harassment at work."
  ],
  solved: [
    { t: "Solved 1 · Which right?", m: 3, c: "A factory employs 12-year-old children to pack firecrackers.",
      q: "Which fundamental right is violated? Name one law.",
      a: ["<b>Right against exploitation</b>, <b>Art 24</b> (no child below 14 in factories or hazardous work). <span class=\"mk\">(2)</span>", "Child and Adolescent Labour (Prohibition and Regulation) Act, 1986. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · NHRC", m: 3, c: "A prisoner dies in police custody. His family complains to the NHRC 18 months later.",
      q: "Can the NHRC inquire? What can it do if it could?",
      a: ["<b>No</b>, it cannot inquire into matters more than <b>one year</b> after the act (s.36). <span class=\"mk\">(1½)</span>", "Within time it could investigate, recommend <b>compensation</b> and prosecution, and approach the courts. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 3 · Duty", m: 3, c: "Students clean a polluted lake and plant trees around it.",
      q: "Which fundamental duty are they performing? Give the article.",
      a: ["Duty to <b>protect and improve the natural environment</b>, including forests, lakes, rivers and wildlife, <span class=\"mk\">(2)</span>", "<b>Art 51A(g)</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · NHRC (6 marks)", m: 6, c: "A news channel reports bonded labour at a brick kiln.",
      q: "Explain the composition and any four functions of the NHRC that can help.",
      a: ["Composition: chairperson (former CJI/SC judge), members (SC judge, HC Chief Justice, three experts incl. one woman) and ex-officio chairs of national commissions. <span class=\"mk\">(2)</span>",
        "Functions: <b>inquire suo motu</b> or on complaint; <b>intervene</b> in court cases; <b>visit</b> places of detention; <b>review</b> laws; <b>spread awareness</b>; recommend <b>compensation</b>. Any four. <span class=\"mk\">(1 × 4)</span>"] }
  ],
  mcq: [
    "The UDHR was adopted in: (a) 1945 (b) 1948 (c) 1966 (d) 1993",
    "Fundamental duties are in: (a) Art 21 (b) Art 32 (c) Art 51A (d) Art 39A",
    "The NHRC was set up under the: (a) Constitution (b) PHRA 1993 (c) LSA Act 1987 (d) RTE Act",
    "The 11th fundamental duty was added by the: (a) 42nd (b) 44th (c) 86th (d) 73rd Amendment"
  ],
  practice: [
    { t: "P1 · Art 21", m: 3, c: "Explain how Art 21 has been widened by the courts with two examples.", n: 4 },
    { t: "P2 · Duties", m: 3, c: "State any three fundamental duties.", n: 3 },
    { t: "P3 · SHRC", m: 3, c: "State three differences between the NHRC and an SHRC.", n: 3 },
    { t: "P4 · Women", m: 3, c: "Name three laws that protect women's rights in India.", n: 3 },
    { t: "P5 · Human rights (6 marks)", m: 6, c: "Explain the features of human rights and how the Constitution protects them.", n: 8 }
  ],
  key: [
    "<b>P1</b> Includes right to livelihood (Olga Tellis), clean environment, privacy (Puttaswamy 2017), dignity, speedy trial, legal aid, education (Art 21A).",
    "<b>P2</b> Respect Constitution, flag, anthem; protect sovereignty; promote harmony; protect environment; scientific temper; safeguard public property; strive for excellence.",
    "<b>P3</b> National vs state jurisdiction; appointed by President vs Governor; chair: former CJI/SC judge vs former HC Chief Justice/judge.",
    "<b>P4</b> Domestic Violence Act 2005; POSH Act 2013; Dowry Prohibition Act 1961; Maternity Benefit Act.",
    "<b>P5</b> Universal, inalienable, indivisible, interdependent; Part III rights, Art 32 and 226, DPSP, NHRC.",
    "<b>MCQs</b> 1 (b) · 2 (c) · 3 (b) · 4 (c)"
  ]
},
top: {
  weightNote: "Based on the CBSE Legal Studies sample papers (2023-24 to 2026-27), recent board papers and the syllabus. Human Rights carries about 10 marks.",
  weights: [
    ["NHRC: composition, powers, limits", "★★★", "Saying NHRC orders are binding"],
    ["Fundamental duties (Art 51A)", "★★★", "Wrong amendment"],
    ["Which right is violated? (cases)", "★★★", "No article number"],
    ["UDHR and international framework", "★★", "Wrong year"],
    ["Rights of women, children, disabled", "★★", "Naming no law"]
  ],
  defs: [
    "<b>Human rights [s.2(d), PHRA 1993]:</b> rights relating to life, liberty, equality and dignity of the individual guaranteed by the Constitution or embodied in international covenants and enforceable by courts in India.",
    "<b>Fundamental duties:</b> moral obligations of citizens listed in Art 51A to promote patriotism and unity.",
    "<b>NHRC:</b> a statutory body under the PHRA 1993 that protects and promotes human rights.",
    "<b>UDHR:</b> the Universal Declaration of Human Rights adopted by the UN General Assembly on 10 December 1948.",
    "<b>Public interest litigation:</b> a case filed in court for the protection of public interest, even by a person not directly affected."
  ],
  traps: [
    ["NHRC recommendations are binding on the government.", "<b>False.</b> Recommendatory, though usually followed."],
    ["Fundamental duties are enforceable like fundamental rights.", "<b>False.</b> Not directly enforceable."],
    ["NHRC is a constitutional body.", "<b>False.</b> Statutory."],
    ["The NHRC chairperson can be a former Supreme Court judge.", "<b>True.</b> After the 2019 amendment."],
    ["Art 24 bans child labour in factories under 14.", "<b>True.</b>"],
    ["UDHR is a binding treaty.", "<b>False.</b> A declaration; the 1966 Covenants are binding."],
    ["The right to privacy is part of Art 21.", "<b>True.</b> Puttaswamy (2017)."],
    ["Fundamental duties were in the original Constitution.", "<b>False.</b> Added in 1976."]
  ],
  extra: [
    { h: "Landmark cases", html: T(["Case", "Held"], [
        ["Maneka Gandhi v UoI (1978)", "Procedure under Art 21 must be fair, just and reasonable"],
        ["Vishaka v State of Rajasthan (1997)", "Guidelines against workplace sexual harassment"],
        ["K.S. Puttaswamy v UoI (2017)", "Privacy is a fundamental right"],
        ["Olga Tellis v BMC (1985)", "Right to livelihood is part of Art 21"]
      ]) }
  ],
  bad: "The NHRC will order the government to pay compensation.",
  good: "The NHRC can <b>recommend</b> compensation and prosecution; its recommendations are <b>not binding</b>, but the government must report action taken within <b>one month</b>, and the NHRC can approach the Supreme Court or High Court.",
  keywords: "human rights · UDHR 1948 · ICCPR · ICESCR · PHRA 1993 · NHRC · SHRC · chairperson · one-year limit · recommendatory · Part III · Art 14–32 · Art 21 · Art 24 · Art 51A · 42nd Amendment · 86th Amendment · Maneka Gandhi · Vishaka · Puttaswamy · POCSO · RTE · RPwD Act 2016.",
  hots: [
    { t: "H1 · Which article?", m: 4, c: "(i) A dalit is refused entry to a public well. (ii) A citizen is arrested for criticising a policy peacefully. (iii) A minority community runs its own school. (iv) A girl is trafficked for forced labour.",
      q: "Name the article violated or protected in each.",
      a: ["(i) <b>Art 15/17</b> (ii) <b>Art 19(1)(a)</b> <span class=\"mk\">(2)</span>", "(iii) <b>Art 30</b> (iv) <b>Art 23</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Duty vs right", m: 3, c: "A citizen says, 'I have the right to free speech, so I can burn the national flag in protest.'",
      q: "Comment.",
      a: ["Free speech under Art 19(1)(a) has <b>reasonable restrictions</b>; Art 51A(a) makes it a <b>duty to respect the national flag</b>, and insulting it is an offence under the Prevention of Insults to National Honour Act, 1971. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Workplace", m: 4, c: "An office has no committee to hear complaints of sexual harassment.",
      q: "Which case and law require one? What body must be set up?",
      a: ["<b>Vishaka</b> guidelines (1997), now the <b>POSH Act, 2013</b>. <span class=\"mk\">(2)</span>", "Every workplace with 10 or more employees must set up an <b>Internal Committee</b>. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain the composition, functions and limitations of the NHRC.", n: 9 },
    { t: "T2 · Duties", m: 4, c: "Explain the significance of fundamental duties.", n: 5 },
    { t: "T3 · MCQ", m: 1, c: "The right to privacy was declared a fundamental right in: (a) Maneka Gandhi (b) Puttaswamy (c) Vishaka (d) Kesavananda" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: The NHRC cannot act on a complaint about an incident two years ago. R: The PHRA bars inquiry after one year. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Children", m: 3, c: "Name three laws protecting children's rights.", n: 3 }
  ],
  key: [
    "<b>T1</b> Composition; functions (inquiry, intervention, visits, review, research, awareness); limits (recommendatory, one-year bar, no armed forces jurisdiction directly).",
    "<b>T2</b> Remind citizens of obligations; promote discipline and patriotism; help courts interpret laws; balance rights with duties.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> RTE Act 2009; POCSO Act 2012; JJ Act 2015; Child Labour Act 1986."
  ]
}
});
