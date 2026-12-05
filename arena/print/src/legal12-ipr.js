/* Printable packs · Class XII Legal Studies · Unit 3D Intellectual Property Rights. Original questions. */
module.exports = ({ T, PR }) => ({
num: "3D", unit: "Unit", subject: "Legal Studies", title: "Intellectual Property Rights",
...PR.theory,
passMeta: "Free printable CBSE Class XII Legal Studies Intellectual Property Rights pack for weak students: patents, copyright, trademarks, designs, geographical indications, terms of protection, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Legal Studies IPR pack for full marks: patentability, Section 3 exclusions, patent procedure, copyright and fair dealing, trademark infringement and passing off, GI, TRIPS, traps and HOTS questions with answer key.",
passCard: "For students who find Legal Studies hard: about 4 pages. Patents, copyright, trademarks, designs and GI as clue tables with terms and Acts, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: patentability and exclusions, patent procedure, fair dealing, passing off, GI and TRIPS, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.theoryPass,
  pages: 4,
  lead: "Questions ask you to <b>identify the right</b> that protects something, and its <b>term</b>. Learn the master table.",
  topics: [
    { h: "Which IPR? (master table)", html: T(["Protects", "Right", "Act", "Term"], [
        ["New invention (product/process)", "Patent", "Patents Act 1970", "20 years"],
        ["Books, music, films, software", "Copyright", "Copyright Act 1957", "Author's life + 60 years"],
        ["Brand name, logo", "Trademark", "Trade Marks Act 1999", "10 years, renewable"],
        ["Shape, pattern, look of a product", "Industrial design", "Designs Act 2000", "10 + 5 years"],
        ["Product tied to a place (Darjeeling tea)", "Geographical Indication", "GI Act 1999", "10 years, renewable"]
      ]) },
    { h: "Patentability", html: T(["Test", "Meaning"], [
        ["Novelty", "New, not known before anywhere"],
        ["Inventive step", "Not obvious to a skilled person"],
        ["Industrial application", "Can be made or used in industry"]
      ]) + '\n  <p style="font-size:13px"><b>Not patentable (s.3)</b>: discoveries of nature, mere new use of a known substance, methods of agriculture, medical treatment methods, plants and animals, traditional knowledge, mathematical methods, computer programs per se.</p>' },
    { h: "Trademark wrongs", html: T(["Wrong", "Meaning"], [
        ["Infringement", "Using a registered mark or a deceptively similar one without permission"],
        ["Passing off", "Common-law action protecting even an unregistered mark from misrepresentation"],
        ["Well-known mark", "Wider protection across goods (e.g. a famous brand)"]
      ]) },
    { h: "Copyright basics", html: T(["Point", "Detail"], [
        ["Arises", "Automatically on creation; registration optional"],
        ["Protects", "Expression, not the idea"],
        ["Rights", "Economic (copy, adapt, perform) and moral (credit, integrity)"],
        ["Fair dealing (s.52)", "Private study, research, criticism, review, news reporting"]
      ]) }
  ],
  facts: [
    "<b>IPR</b> = legal rights over creations of the mind.",
    "<b>TRIPS</b> (WTO, 1995) sets minimum IPR standards for member countries.",
    "<b>Novartis v Union of India</b> (2013): s.3(d) bars patents for minor changes to known drugs (evergreening).",
    "Darjeeling Tea was India's <b>first GI</b> (2004–05).",
    "Indian patents are granted by the <b>Controller General of Patents, Designs and Trade Marks</b>."
  ],
  solved: [
    { t: "Solved 1 · Identify", m: 3, c: "A start-up invents a low-cost water purifier using a new filtering process.",
      q: "Which IPR protects it, for how long, and under which Act?",
      a: ["<b>Patent</b>, for <b>20 years</b>, under the <b>Patents Act, 1970</b>. <span class=\"mk\">(3)</span>"] },
    { t: "Solved 2 · s.3", m: 3, c: "A company seeks a patent for a new salt form of an old cancer drug with no better efficacy.",
      q: "Will it get a patent? Give the provision and case.",
      a: ["<b>No.</b> <b>s.3(d)</b> bars new forms of known substances without enhanced efficacy. <span class=\"mk\">(2)</span>", "<b>Novartis v Union of India</b> (2013). <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Fair dealing", m: 3, c: "A student quotes two paragraphs of a novel in a book review for the school magazine.",
      q: "Is this copyright infringement?",
      a: ["<b>No.</b> It is <b>fair dealing</b> for <b>criticism or review</b> under <b>s.52</b> of the Copyright Act, 1957, with acknowledgement. <span class=\"mk\">(3)</span>"] },
    { t: "Solved 4 · Trademark (6 marks)", m: 6, c: "A local firm sells biscuits as 'Parle-Gee' in a similar yellow wrapper with a child's picture. Another firm uses an unregistered name 'Moti Mithai' that a rival copies.",
      q: "Explain the remedies in each case.",
      a: ["Case 1: <b>infringement</b> of a registered trademark (Trade Marks Act 1999): deceptively similar mark and trade dress. <span class=\"mk\">(2)</span>",
        "Remedies: <b>injunction</b>, <b>damages or account of profits</b>, delivery-up and destruction of goods; criminal penalties. <span class=\"mk\">(2)</span>",
        "Case 2: <b>passing off</b>, a common-law remedy for unregistered marks: must show goodwill, misrepresentation and damage. <span class=\"mk\">(2)</span>"] }
  ],
  mcq: [
    "Term of a patent in India is: (a) 10 (b) 15 (c) 20 (d) 60 years",
    "Copyright in a literary work lasts for the author's life plus: (a) 20 (b) 50 (c) 60 (d) 70 years",
    "Basmati rice from a region is protected as a: (a) patent (b) design (c) GI (d) copyright",
    "Which is NOT patentable? (a) A new engine (b) A new drug process (c) A method of surgery (d) A new machine"
  ],
  practice: [
    { t: "P1 · Patent tests", m: 3, c: "Explain the three tests of patentability.", n: 4 },
    { t: "P2 · Design", m: 3, c: "A company creates a new shape for a perfume bottle. Which IPR applies and for how long?", n: 3 },
    { t: "P3 · Moral rights", m: 3, c: "What are moral rights of an author? Give two.", n: 3 },
    { t: "P4 · GI", m: 3, c: "Explain geographical indication with two Indian examples.", n: 3 },
    { t: "P5 · IPR types (6 marks)", m: 6, c: "Explain patent, copyright and trademark with their Acts and terms.", n: 8 }
  ],
  key: [
    "<b>P1</b> Novelty; inventive step (non-obvious); industrial application.",
    "<b>P2</b> <b>Industrial design</b> (Designs Act 2000): 10 years, extendable by 5.",
    "<b>P3</b> Rights to be credited (paternity) and to object to distortion (integrity); exist even after assignment.",
    "<b>P4</b> A sign on goods from a specific place whose quality is due to that place; e.g. Darjeeling tea, Kanchipuram silk, Alphonso mango.",
    "<b>P5</b> Patent (1970, 20 years), copyright (1957, life + 60), trademark (1999, 10 years renewable), with what each protects.",
    "<b>MCQs</b> 1 (c) · 2 (c) · 3 (c) · 4 (c)"
  ]
},
top: {
  weightNote: "Based on the CBSE Legal Studies sample papers (2023-24 to 2026-27), recent board papers and the syllabus. Business laws together carry about 20 marks.",
  weights: [
    ["Identify the IPR and its term", "★★★", "Wrong term of copyright"],
    ["Patentability and s.3", "★★★", "Saying discoveries are patentable"],
    ["Trademark infringement vs passing off", "★★★", "Saying unregistered marks get no protection"],
    ["Copyright and fair dealing", "★★", "Saying ideas are protected"],
    ["GI, designs, TRIPS", "★★", "Mixing GI with trademark"]
  ],
  defs: [
    "<b>Intellectual property:</b> creations of the mind such as inventions, literary and artistic works, designs, symbols and names used in commerce.",
    "<b>Patent:</b> an exclusive right granted for an invention, for a limited period, in exchange for public disclosure.",
    "<b>Copyright:</b> the right of the creator of an original work to control its copying, adaptation and performance.",
    "<b>Trademark:</b> a mark capable of graphical representation that distinguishes goods or services of one person from another.",
    "<b>Geographical indication:</b> an indication identifying goods as originating in a territory where a given quality or reputation is due to that origin."
  ],
  traps: [
    ["Copyright must be registered to exist.", "<b>False.</b> It arises on creation."],
    ["Copyright protects ideas.", "<b>False.</b> Only the expression."],
    ["A trademark can be renewed indefinitely every 10 years.", "<b>True.</b>"],
    ["A computer program per se is patentable in India.", "<b>False.</b> Excluded by s.3(k)."],
    ["Passing off protects unregistered marks.", "<b>True.</b>"],
    ["A patent lasts 20 years from the date of filing.", "<b>True.</b>"],
    ["A GI is owned by a single company.", "<b>False.</b> It belongs to producers of the region."],
    ["Fair dealing allows copying a whole textbook to sell.", "<b>False.</b>"]
  ],
  extra: [
    { h: "Patent procedure (outline)", html: T(["Step", "What happens"], [
        ["Filing", "Provisional or complete specification"],
        ["Publication", "After 18 months (or earlier on request)"],
        ["Request for examination", "Within 31 months of priority date"],
        ["Examination and objections", "First examination report; applicant replies"],
        ["Opposition", "Pre-grant or post-grant"],
        ["Grant", "Published; renewal fees keep it alive"]
      ]) }
  ],
  bad: "Copyright protects his idea for a story.",
  good: "Copyright protects the <b>expression</b> of the story (the actual text), not the <b>idea</b>; others may write their own story on the same idea (<b>idea–expression dichotomy</b>).",
  keywords: "IPR · patent · Patents Act 1970 · novelty · inventive step · industrial application · s.3 exclusions · s.3(d) · Novartis · copyright · Copyright Act 1957 · life + 60 · economic rights · moral rights · fair dealing s.52 · trademark · Trade Marks Act 1999 · infringement · passing off · design · Designs Act 2000 · GI Act 1999 · TRIPS.",
  hots: [
    { t: "H1 · Four items", m: 4, c: "(i) A new song (ii) Kolhapuri chappals (iii) A new vaccine process (iv) An apple-shaped logo.",
      q: "Name the IPR for each.",
      a: ["(i) <b>Copyright</b> (ii) <b>GI</b> (iii) <b>Patent</b> (iv) <b>Trademark</b>. <span class=\"mk\">(1 × 4)</span>"] },
    { t: "H2 · Not patentable", m: 3, c: "A scientist discovers a new mineral in a cave and applies for a patent.",
      q: "Will it be granted?",
      a: ["<b>No.</b> A <b>discovery</b> of something occurring in nature is not an invention (s.3(c)). A new process to extract or use it may be patentable. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Expiry", m: 4, c: "A drug's patent expires after 20 years. Many firms start making cheap generics.",
      q: "Is this legal? Explain the balance in patent law.",
      a: ["<b>Yes.</b> After expiry the invention enters the <b>public domain</b>. <span class=\"mk\">(2)</span>", "Patents give inventors a limited monopoly as a reward for <b>disclosure</b>; then society gets free access. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain the subject matter not patentable under s.3 of the Patents Act, 1970.", n: 9 },
    { t: "T2 · Passing off", m: 4, c: "Distinguish infringement and passing off.", n: 5 },
    { t: "T3 · MCQ", m: 1, c: "TRIPS is administered by the: (a) WIPO (b) WTO (c) UNESCO (d) IMF" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Another author may write a new story on the same idea as a famous novel. R: Copyright protects the expression, not the idea. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Fair dealing", m: 3, c: "State three acts covered by fair dealing.", n: 3 }
  ],
  key: [
    "<b>T1</b> Frivolous or against natural laws; contrary to public order; discoveries; new form of known substance (3(d)); mere admixture; agricultural/horticultural methods; medical treatment methods; plants and animals; mathematical/business methods and computer programs per se; traditional knowledge.",
    "<b>T2</b> Statutory vs common law; registered vs unregistered; proof of registration vs goodwill + misrepresentation + damage.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> Private study/research; criticism or review; reporting current events."
  ]
}
});
