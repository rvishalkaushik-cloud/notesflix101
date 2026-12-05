/* Revision Arena · Class XII Legal Studies · Unit 3D · Intellectual Property Rights. Facts follow the site's own notes; real case only as cited there. Brands in cases are invented. */
NFArena.register({
  id: "legal12-ipr", cls: "XII", subject: "Legal Studies", unit: "Unit 3D · Intellectual Property Rights", num: "3D",
  title: "Intellectual Property Rights",
  tagline: "Meaning of IP, copyright and fair dealing, patents and s.3(d) with the Novartis case, trademarks, designs and geographical indications, and remedies for infringement.",
  notesLink: "../#legal12-ipr",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Legal Studies hard: about 4 pages. Patents, copyright, trademarks, designs and GI as clue tables with terms and Acts, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.", url:"print/legal12-ipr-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: patentability and exclusions, patent procedure, fair dealing, passing off, GI and TRIPS, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/legal12-ipr-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    ip: { n: "Meaning of intellectual property", s: "ip" },
    copy: { n: "Copyright", s: "copy" },
    fair: { n: "Fair dealing", s: "copy" },
    patent: { n: "Patents", s: "patent" },
    s3d: { n: "Section 3(d) and evergreening", s: "patent" },
    tm: { n: "Trademarks and passing off", s: "tm" },
    design: { n: "Designs", s: "tm" },
    gi: { n: "Geographical indications", s: "tm" },
    remedy: { n: "Infringement and remedies", s: "remedy" }
  },
  overview: {
    text: "<b>Intellectual property</b> is creation of the human mind — a novel, an invention, a logo, a product design. <b>IPR</b> gives the creator an <b>exclusive right for a limited time</b>, so creativity is rewarded. India has a separate Act for each: <b>Copyright Act, 1957</b>; <b>Patents Act, 1970</b>; <b>Trade Marks Act, 1999</b>; <b>Designs Act, 2000</b>; <b>Geographical Indications of Goods Act, 1999</b>; and follows the WTO's <b>TRIPS</b> Agreement (1995).",
    points: [
      "Copyright: original works, automatic, life of author + 60 years; fair dealing (s.52).",
      "Patent: new + inventive step + industrial use; 20 years from filing; s.3(d) stops evergreening.",
      "Trademark 10 years renewable forever · design 10 + 5 years · GI 10 years renewable.",
      "Novartis AG v. Union of India (SC, 2013): beta-crystalline imatinib mesylate refused a patent under s.3(d)."
    ],
    map: {
      center: "IPR",
      branches: [
        { t: "Copyright", c: ["Expression", "Life + 60", "Fair dealing"] },
        { t: "Patent", c: ["Novelty", "Inventive step", "20 years", "s.3(d)"] },
        { t: "TM · Design · GI", c: ["Who made it", "How it looks", "Where from"] },
        { t: "Remedies", c: ["Injunction", "Damages/profits", "Seizure", "Criminal"] }
      ]
    }
  },
  sections: [
    {
      id: "ip", title: "Property of the mind", sub: "Meaning and the five IPRs", icon: "💡", color: "#2F6BFF",
      quick: [
        "<b>Intellectual property</b> is the most valuable <b>intangible property</b> today: creations of the human mind — a novel, an invention, a logo, a product design. Making them takes years; copying takes seconds.",
        "<b>IPR</b> give the creator an <b>exclusive right</b> to use the creation for a <b>limited time</b>. Others need permission — a <b>licence</b>. The time limit balances reward for the creator with later free use by the public (<b>public domain</b>).",
        "Five main IPRs in India (<b>CPT-DG</b>): <b>Copyright</b> (1957), <b>Patent</b> (1970), <b>Trademark</b> (1999), <b>Design</b> (2000), <b>Geographical indication</b> (1999). India also follows the WTO's <b>TRIPS</b> Agreement (Trade-Related Aspects of IP Rights, 1995).",
        "One product can carry several IPRs: a new phone's chip (patent), its name (trademark), its curved shape (design) and its software (copyright)."
      ],
      cards: [
        { t: "Five IPRs hook", tag: "hook", b: "<p><b>“Copy People's Things? Don't, Genius!”</b> — Copyright, Patent, Trademark, Design, GI.</p>" }
      ],
      exam: ["What are intellectual property rights? Why are they for a limited time?", "Explain the types of IPR recognised in India."]
    },
    {
      id: "copy", title: "Copyright", sub: "Copyright Act, 1957", icon: "©️", color: "#7B4DFF",
      quick: [
        "<b>s.13</b>: copyright protects original <b>literary, dramatic, musical and artistic</b> works, <b>cinematograph films</b> and <b>sound recordings</b>. <b>Computer programs</b> are literary works.",
        "Copyright protects the <b>expression of an idea, not the idea itself</b> — a story idea about a time-travelling cricketer has no copyright until written.",
        "It arises <b>automatically on creation</b>; registration is <b>optional</b>. Term: generally the <b>lifetime of the author + 60 years</b>; after that the work enters the <b>public domain</b> (e.g. Tagore, d. 1941).",
        "<b>Fair dealing (s.52)</b>: use for <b>private study, research, criticism, review and news reporting</b> is not infringement — quoting two lines of a novel in a review is fair dealing; uploading a pirated film is infringement."
      ],
      cards: [
        { t: "Copyright hook", tag: "hook", b: "<p><b>“A lock on the exact words of your essay, not on its topic.”</b></p>" }
      ],
      exam: ["What does copyright protect? State its term.", "Explain fair dealing."]
    },
    {
      id: "patent", title: "Patents", sub: "Patents Act, 1970", icon: "🔬", color: "#12B5A6",
      quick: [
        "A <b>patent</b> is an exclusive right granted for an <b>invention</b> — a new product or process involving an <b>inventive step</b> and capable of <b>industrial application</b> (s.2(1)(j)). Tests: <b>novelty, inventive step, industrial use, not excluded by s.3</b>.",
        "Term: <b>20 years from the date of filing</b>; then public domain. In exchange, the inventor must publish how it works. Unlike copyright, a patent needs <b>registration</b>.",
        "<b>s.3</b>: not inventions — e.g. discoveries of nature, methods of agriculture, mathematical methods, traditional knowledge. <b>s.3(d)</b>: a <b>new form of a known substance</b> is not patentable unless it shows <b>enhanced efficacy</b> — this stops <b>evergreening</b>.",
        "<b>Novartis AG v. Union of India</b> (Supreme Court, 1 April 2013): Novartis sought a patent on the <b>beta-crystalline form of imatinib mesylate</b> (cancer drug Glivec). The Patent Office and IPAB refused; the Supreme Court <b>upheld the refusal</b> — for medicines, efficacy means <b>therapeutic efficacy</b>, which was not shown.",
        "<b>Compulsory licence (s.84)</b>: may be granted if a patented invention is not available to the public at a <b>reasonably affordable price</b>."
      ],
      cards: [
        { t: "Patent hook", tag: "hook", b: "<p><b>“A 20-year ‘No Entry’ board — in return, the inventor shows the map.”</b></p>" }
      ],
      exam: ["State the essentials of a patentable invention.", "Explain s.3(d) with the Novartis case."]
    },
    {
      id: "tm", title: "Trademark, design, GI", sub: "Who, how it looks, where from", icon: "™️", color: "#FF8A1F",
      quick: [
        "<b>Trademark</b> (Trade Marks Act, 1999): a mark that <b>distinguishes one trader's goods or services</b> — names, logos, labels, shapes, colours, even sounds. Registration lasts <b>10 years, renewable indefinitely</b>.",
        "<b>Passing off</b>: protects <b>unregistered</b> marks under common law; <b>infringement</b> protects registered marks. A deceptively similar name (e.g. an invented “ZESTA” against “ZESTO”) is likely to confuse buyers.",
        "<b>Design</b> (Designs Act, 2000): the <b>new shape, pattern or look</b> of an article — new, original, <b>appeals to the eye</b>, not functional. Term <b>10 + 5 years</b>. A design protects how it looks; a patent protects how it works.",
        "<b>Geographical indication</b> (GI Act, 1999): goods whose quality or reputation comes from their <b>place of origin</b> — <b>Darjeeling tea</b> (India's first GI), Kanchipuram silk, Basmati. Term <b>10 years, renewable</b>. A GI is a <b>collective right</b> of a region's producers; a trademark belongs to one trader."
      ],
      cards: [
        { t: "Who-how-where hook", tag: "hook", b: "<p><b>Trademark = WHO made it · Design = HOW it looks · GI = WHERE it comes from.</b></p>" }
      ],
      exam: ["Distinguish between trademark and GI.", "What is a design? State its term."]
    },
    {
      id: "remedy", title: "Infringement and remedies", sub: "Stop, pay, seize, punish", icon: "🛡️", color: "#E0457B",
      quick: [
        "<b>Infringement</b> is using protected IP <b>without the owner's permission</b> (licence).",
        "<b>Civil remedies</b>: <b>injunction</b> (interim or permanent order stopping the infringer); <b>damages</b> or an <b>account of profits</b> made by the infringer; <b>delivery-up / destruction</b> of infringing copies and goods.",
        "<b>Criminal remedies</b> for piracy: <b>Copyright Act s.63</b> and <b>Trade Marks Act ss.103–104</b> — imprisonment and fine.",
        "Remedies work like a referee: stop the foul (injunction), award a penalty (damages), confiscate the illegal ball (seizure)."
      ],
      cards: [
        { t: "Remedies hook", tag: "hook", b: "<p><b>“Stop · Pay · Seize · Punish”</b> — injunction, damages/profits, delivery-up, criminal action.</p>" }
      ],
      exam: ["Explain the remedies for infringement of IPR.", "Distinguish infringement from passing off."]
    }
  ],
  flashcards: [
    { k: "IP", c: "ip", q: "What is intellectual property?", a: "Creations of the human mind — intangible property." },
    { k: "IP", c: "ip", q: "Why are IPRs for a limited time?", a: "To reward creators while later letting the public use the work freely." },
    { k: "IP", c: "ip", q: "What is TRIPS?", a: "WTO Agreement on Trade-Related Aspects of IP Rights (1995)." },
    { k: "Copyright", c: "copy", q: "Term of copyright?", a: "Generally the author's lifetime + 60 years." },
    { k: "Copyright", c: "copy", q: "Is registration compulsory for copyright?", a: "No — it arises automatically on creation." },
    { k: "Copyright", c: "copy", q: "Does copyright protect ideas?", a: "No — only the expression of an idea." },
    { k: "Fair dealing", c: "fair", q: "Which section allows fair dealing?", a: "Section 52 — study, research, criticism, review, news." },
    { k: "Patent", c: "patent", q: "Three tests of a patentable invention?", a: "Novelty, inventive step, industrial application." },
    { k: "Patent", c: "patent", q: "Patent term in India?", a: "20 years from the date of filing." },
    { k: "Patent", c: "patent", q: "What is a compulsory licence?", a: "Licence under s.84 when an invention is not available at an affordable price." },
    { k: "3(d)", c: "s3d", q: "What does s.3(d) stop?", a: "Evergreening — patents on new forms of known substances without enhanced efficacy." },
    { k: "3(d)", c: "s3d", q: "Novartis case — year and result?", a: "2013; patent for beta-crystalline imatinib mesylate refused." },
    { k: "Trademark", c: "tm", q: "Trademark term?", a: "10 years, renewable indefinitely." },
    { k: "Trademark", c: "tm", q: "Protection for an unregistered mark?", a: "Passing off (common law)." },
    { k: "Design", c: "design", q: "Design term?", a: "10 years + 5 years." },
    { k: "GI", c: "gi", q: "India's first GI?", a: "Darjeeling tea." },
    { k: "GI", c: "gi", q: "Trademark vs GI?", a: "One trader's brand vs a collective right of a region's producers." },
    { k: "Remedy", c: "remedy", q: "Order stopping an infringer?", a: "Injunction." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "The story idea",
      text: "<p>Kavya told her class about her idea for a story on a time-travelling cricketer. A classmate wrote and published such a story first. Kavya had never written hers down.</p>",
      qs: [
        { q: "Can Kavya claim copyright? Give the rule.", m: 2, type: "Idea vs expression", c: "copy", hint: "Expression.", points: [{ p: "No copyright", m: 1, k: ["no", "cannot"] }, { p: "Copyright protects expression, not the idea itself", m: 1, k: ["expression", "not the idea", "idea"] }], structure: ["Answer, rule."], model: "<p><b>No.</b> Copyright protects the <b>expression of an idea, not the idea itself</b>; Kavya never expressed hers in writing.</p>" },
        { q: "If she had written it, would she need to register to get copyright?", m: 1, type: "Automatic", c: "copy", hint: "Optional.", points: [{ p: "No — copyright arises automatically on creation", m: 1, k: ["no", "automatic"] }], structure: ["One line."], model: "<p><b>No</b> — copyright arises <b>automatically</b>; registration is optional.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Five creations",
      text: "<p>A startup has (a) a new cooling formula for juice, (b) the brand name “KOOLO”, (c) a twisted bottle shape, (d) a jingle and (e) oranges grown only in its home district, famous for their taste.</p>",
      qs: [
        { q: "Name the IPR for (a), (b) and (c).", m: 2, type: "Which IPR", c: "ip", hint: "Works, name, look.", points: [{ p: "(a) Patent; (b) Trademark", m: 1, k: ["patent", "trademark"] }, { p: "(c) Design", m: 1, k: ["design"] }], structure: ["Three labels."], model: "<p>(a) <b>Patent</b>, (b) <b>Trademark</b>, (c) <b>Design</b>.</p>" },
        { q: "Name the IPR for (d) and (e).", m: 1, type: "Which IPR", c: "gi", hint: "Song, place.", points: [{ p: "(d) Copyright; (e) Geographical indication", m: 1, k: ["copyright", "geographical", "gi"] }], structure: ["Two labels."], model: "<p>(d) <b>Copyright</b> (musical work), (e) <b>Geographical indication</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "The review and the upload",
      text: "<p>A student blogger quoted two lines from a new novel in a book review. Another person uploaded the full film of a new release on a free website without permission.</p>",
      qs: [
        { q: "Decide each case with the provision applied.", m: 3, type: "Fair dealing vs infringement", c: "fair", hint: "s.52.", points: [{ p: "Blogger: fair dealing for criticism/review (s.52) — not infringement", m: 1, k: ["fair dealing", "52", "review"] }, { p: "Uploader: infringement — copying without licence", m: 1, k: ["infringement", "piracy", "without"] }, { p: "Remedies: injunction/damages; criminal action under s.63 Copyright Act", m: 1, k: ["injunction", "damages", "63", "criminal"] }], structure: ["Two decisions, remedy."], model: "<p>The blogger's quote is <b>fair dealing</b> for criticism and review under <b>s.52</b> — no infringement. The uploader committed <b>infringement</b> by copying without a licence; the owner can seek an <b>injunction and damages</b>, and piracy is punishable under <b>s.63 of the Copyright Act</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "ZESTO vs ZESTA",
      text: "<p>ZESTO Beverages owns the registered trademark “ZESTO” and a registered bottle design. Copycat Co. sells “ZESTA” juice in an identical bottle.</p>",
      qs: [
        { q: "Which rights are infringed and what can ZESTO seek?", m: 3, type: "Trademark + design", c: "tm", hint: "Deceptively similar.", points: [{ p: "Trademark infringed — ZESTA is deceptively similar and likely to confuse", m: 1, k: ["trademark", "deceptive", "confus"] }, { p: "Registered design infringed by the identical bottle (Designs Act, 2000 — not the Patents Act)", m: 1, k: ["design"] }, { p: "Remedies: injunction, damages or account of profits, delivery-up", m: 1, k: ["injunction", "damages", "profits"] }], structure: ["Two rights, remedies."], model: "<p>(i) The <b>trademark</b> is infringed: “ZESTA” is <b>deceptively similar</b> to “ZESTO” and likely to confuse buyers. (ii) The <b>registered design</b> of the bottle is infringed (Designs Act, 2000). ZESTO can seek an <b>injunction</b>, <b>damages or an account of profits</b>, and <b>delivery-up</b> of the copied bottles.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "The new salt form",
      text: "<p>A drug company applied for a patent on a new salt form of a known medicine. It showed better shelf-life but no improvement in healing effect.</p>",
      qs: [
        { q: "Should the patent be granted? Give the provision and a decided case.", m: 3, type: "s.3(d)", c: "s3d", hint: "Enhanced efficacy.", points: [{ p: "s.3(d): new form of a known substance not patentable without enhanced efficacy", m: 1, k: ["3(d)", "known substance", "enhanced efficacy"] }, { p: "For medicines, efficacy means therapeutic efficacy; shelf-life is not enough", m: 1, k: ["therapeutic", "shelf"] }, { p: "Refuse — Novartis AG v. Union of India (SC, 2013)", m: 1, k: ["novartis", "refuse", "not granted"] }], structure: ["Rule, test, case."], model: "<p>Under <b>s.3(d)</b>, a new form of a known substance is not patentable unless it shows <b>enhanced efficacy</b>. For a medicine this means <b>therapeutic efficacy</b>; better shelf-life does not count. The patent should be <b>refused</b> — <b>Novartis AG v. Union of India</b> (SC, 2013).</p>" }
      ]
    },
    {
      id: "c6", lvl: 3, title: "Quote the lines",
      text: "<p>A tea board says: <i>\"only tea grown and processed in our hill district may be sold under our region's name, because its flavour comes from this soil and climate\"</i>. A health group argues: <i>\"if a patented life-saving medicine is priced far beyond what patients can pay, others should be allowed to make it\"</i>.</p>",
      qs: [
        { q: "Identify the IPR concept in each quote. Quote the lines and explain each.", m: 4, type: "Identify + quote + explain", c: "gi", ans: "Geographical indication; compulsory licence (s.84)", keys: ["geographical", "gi"], alt: "compulsory licence",
          hint: "Place-linked quality · affordable price.",
          points: [{ p: "<b>Geographical indication</b> identified, with the quote about the hill district", m: 1, k: ["geographical", "gi"] }, { p: "Explanation: quality from place of origin; GI Act 1999; 10 years renewable; e.g. Darjeeling tea", m: 1, k: ["origin", "place", "1999", "darjeeling", "10"] }, { p: "<b>Compulsory licence</b> identified, with the quote about price", m: 1, k: ["compulsory licence", "compulsory license"] }, { p: "Explanation: s.84 Patents Act — invention not available at a reasonably affordable price", m: 1, k: ["84", "affordable"] }],
          structure: ["Quote 1: concept, quote, explanation.", "Quote 2: concept, quote, explanation."],
          model: "<p>(i) <b>Geographical indication</b>: <i>\"only tea grown and processed in our hill district may be sold under our region's name, because its flavour comes from this soil and climate\"</i>. A GI protects goods whose quality comes from their <b>place of origin</b> (GI Act, 1999; 10 years, renewable) — like <b>Darjeeling tea</b>, India's first GI.</p><p>(ii) <b>Compulsory licence</b>: <i>\"if a patented life-saving medicine is priced far beyond what patients can pay, others should be allowed to make it\"</i>. Under <b>s.84 of the Patents Act</b>, a compulsory licence may be granted when a patented invention is not available at a <b>reasonably affordable price</b>.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "copy", q: "Copyright in India is governed by the:", o: ["Copyright Act, 1957", "Patents Act, 1970", "Trade Marks Act, 1999", "Designs Act, 2000"], a: 0, hint: "1957.", why: "<b>Copyright Act, 1957</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "patent", q: "The term of a patent in India is:", o: ["20 years", "10 years", "Life + 60 years", "60 years"], a: 0, hint: "From filing.", why: "<b>20 years</b> from filing." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "gi", q: "India's first GI was:", o: ["Darjeeling tea", "Basmati rice", "Mysore silk", "Alphonso mango"], a: 0, hint: "Hills of Bengal.", why: "<b>Darjeeling tea</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "remedy", q: "An order stopping an infringer is:", o: ["Injunction", "Passing off", "Compulsory licence", "Fair dealing"], a: 0, hint: "Stop.", why: "<b>Injunction</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "design", q: "The curved shape of a new perfume bottle is protected as a:", o: ["Design", "Patent", "GI", "Copyright"], a: 0, hint: "Looks.", why: "<b>Design</b> — appeals to the eye." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "s3d", q: "Novartis AG v. Union of India (2013) concerned:", o: ["A new form of a known cancer drug", "A film's copyright", "A tea GI", "A juice trademark"], a: 0, hint: "Glivec.", why: "<b>Beta-crystalline imatinib mesylate</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "s3d", q: "Under s.3(d), for medicines, “enhanced efficacy” means improved:", o: ["Therapeutic efficacy", "Shelf-life", "Packaging", "Price"], a: 0, hint: "Healing effect.", why: "<b>Therapeutic efficacy</b> (Novartis)." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "tm", q: "An unregistered trademark is protected by an action for:", o: ["Passing off", "Infringement only", "Compulsory licence", "Fair dealing"], a: 0, hint: "Common law.", why: "<b>Passing off</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "copy", q: "Copyright protects ideas.", r: "Copyright protects only the expression of an idea.", a: 3, hint: "Expression.", why: "A is false; R is true." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "patent", q: "A patented invention passes into the public domain after its term.", r: "IPRs are given for a limited time so the public can later use the creation.", a: 0, hint: "Limited time.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "gi", q: "A GI belongs to one trader alone.", r: "A trademark distinguishes one trader's goods.", a: 3, hint: "Collective right.", why: "A is false (collective right); R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "copy", q: "Registration is compulsory for copyright.", a: false, hint: "Automatic.", why: "False: copyright is <b>automatic</b>." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "tm", q: "A registered trademark can be renewed indefinitely.", a: true, hint: "10 years each.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "patent", q: "Methods of agriculture are patentable inventions.", a: false, hint: "s.3.", why: "False: excluded by <b>s.3</b>." },
    { id: "q15", t: "match", d: "E", m: 4, c: "ip", q: "Match the IPR with its Act.", pairs: [["Copyright", "1957"], ["Patent", "1970"], ["Design", "2000"], ["Trademark", "Trade Marks Act, 1999"]], hint: "Years.", why: "GI is also 1999 (a separate Act)." },
    { id: "q16", t: "match", d: "M", m: 4, c: "ip", q: "Match the IPR with its term.", pairs: [["Copyright", "Life of author + 60 years"], ["Patent", "20 years"], ["Design", "10 + 5 years"], ["GI", "10 years, renewable"]], hint: "CPT-DG.", why: "Terms of protection." },
    { id: "q17", t: "match", d: "M", m: 4, c: "remedy", q: "Match the remedy with its meaning.", pairs: [["Injunction", "Order stopping the infringer"], ["Account of profits", "Infringer hands over profits made"], ["Delivery-up", "Infringing goods surrendered or destroyed"], ["Criminal action", "Imprisonment and fine for piracy"]], hint: "Stop, pay, seize, punish.", why: "Remedies for infringement." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "copy", q: "Copyright generally lasts for the author's lifetime plus ______ years.", acc: ["60", "sixty"], hint: "Six decades.", why: "<b>60</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "fair", q: "Fair dealing is provided in section ______ of the Copyright Act.", acc: ["52"], hint: "Fifties.", why: "<b>52</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "s3d", q: "Extending a patent through minor changes to a known drug is called ______.", acc: ["evergreening"], hint: "Always green.", why: "<b>Evergreening</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "patent", q: "A compulsory licence is granted under section ______ of the Patents Act.", acc: ["84"], hint: "Eighties.", why: "<b>84</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "ip", q: "Expand TRIPS.", acc: ["trade-related aspects of intellectual property rights", "trade related aspects of intellectual property rights", "trade-related aspects of ip rights"], hint: "WTO.", why: "<b>Trade-Related Aspects of Intellectual Property Rights</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "remedy", q: "Under which section of the Copyright Act is infringement a criminal offence?", acc: ["63", "s.63", "section 63"], hint: "Sixties.", why: "<b>Section 63</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "patent", q: "State the essentials of a patentable invention.", hint: "New, inventive, useful, not excluded.", why: "", points: [{ p: "Novelty — a new product or process", m: 1, k: ["novel", "new"] }, { p: "Inventive step — not obvious", m: 1, k: ["inventive"] }, { p: "Industrial application, and not excluded by s.3", m: 1, k: ["industrial", "s.3", "excluded"] }], model: "<p>(i) <b>Novelty</b>: it must be a new product or process.</p><p>(ii) <b>Inventive step</b>: it must not be obvious to a person skilled in the field.</p><p>(iii) <b>Industrial application</b>: it must be capable of being made or used in industry, and it must <b>not be excluded by s.3</b> (e.g. discoveries, agricultural methods, s.3(d) new forms).</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "copy", q: "Distinguish between copyright and patent (three points).", hint: "Subject, registration, term.", why: "", points: [{ p: "Subject: creative expression vs invention", m: 1, k: ["expression", "invention", "creative"] }, { p: "Registration: automatic vs needed", m: 1, k: ["automatic", "registration"] }, { p: "Term: life + 60 vs 20 years; Act 1957 vs 1970", m: 1, k: ["60", "20"] }], model: "<p>(i) <b>Subject</b>: copyright protects original <b>creative expression</b>; a patent protects an <b>invention</b>.</p><p>(ii) <b>Registration</b>: copyright is <b>automatic</b>; a patent must be <b>applied for and granted</b>.</p><p>(iii) <b>Term</b>: copyright lasts <b>life of author + 60 years</b> (Act of 1957); a patent <b>20 years</b> (Act of 1970).</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "gi", q: "Distinguish between trademark and geographical indication (four points).", hint: "Owner, links, Act, example.", why: "", points: [{ p: "Trademark distinguishes one trader; GI links goods to a place", m: 1, k: ["trader", "place", "origin"] }, { p: "Individual right vs collective right of a region's producers", m: 1, k: ["collective", "individual"] }, { p: "Trade Marks Act 1999 vs GI Act 1999; both 10 years renewable", m: 1, k: ["1999", "10"] }, { p: "Examples: an invented brand name vs Darjeeling tea", m: 1, k: ["darjeeling", "kanchipuram", "basmati"] }], model: "<p>(i) <b>Purpose</b>: a trademark tells <b>who</b> made the goods; a GI tells <b>where</b> they come from.</p><p>(ii) <b>Owner</b>: a trademark belongs to one trader; a GI is a <b>collective right</b> of producers of a region.</p><p>(iii) <b>Law</b>: Trade Marks Act, 1999 and GI Act, 1999; both run <b>10 years, renewable</b>.</p><p>(iv) <b>Example</b>: a brand name like an invented “KOOLO” vs <b>Darjeeling tea</b> or Kanchipuram silk.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "s3d", q: "Explain s.3(d) of the Patents Act with the Novartis case.", hint: "Known substance, efficacy, Glivec.", why: "", points: [{ p: "s.3(d): new form of a known substance not patentable without enhanced efficacy", m: 1, k: ["known substance", "enhanced efficacy"] }, { p: "Purpose: stops evergreening", m: 1, k: ["evergreen"] }, { p: "Novartis (SC, 2013): beta-crystalline imatinib mesylate (Glivec)", m: 1, k: ["novartis", "imatinib", "glivec"] }, { p: "Held: therapeutic efficacy not shown — patent refused", m: 1, k: ["therapeutic", "refused", "rejected"] }], model: "<p>(i) <b>s.3(d)</b> says a new form of a known substance is not an invention unless it shows <b>enhanced efficacy</b>.</p><p>(ii) Its purpose is to stop <b>evergreening</b> — extending monopolies through minor changes.</p><p>(iii) In <b>Novartis AG v. Union of India</b> (SC, 2013), Novartis sought a patent for the beta-crystalline form of <b>imatinib mesylate</b> (Glivec).</p><p>(iv) The Court held that for medicines efficacy means <b>therapeutic efficacy</b>, which was not shown, and <b>upheld the refusal</b>.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "ip", q: "Explain the different types of intellectual property rights recognised in India.", hint: "CPT-DG + terms.", why: "", points: [{ p: "Meaning: exclusive right over creations of the mind for a limited time", m: 1, k: ["exclusive", "limited", "mind"] }, { p: "Copyright 1957: original works, automatic, life + 60", m: 1, k: ["copyright", "60"] }, { p: "Patent 1970: novel, inventive, industrial; 20 years", m: 1, k: ["patent", "20"] }, { p: "Trademark 1999: distinguishes goods; 10 years renewable", m: 1, k: ["trademark"] }, { p: "Design 2000: look of an article; 10 + 5 years", m: 1, k: ["design"] }, { p: "GI 1999: place-linked goods; Darjeeling tea", m: 1, k: ["geographical", "gi", "darjeeling"] }], model: "<p><b>IPR</b> give the creator an exclusive right over a creation of the mind for a <b>limited time</b>. India recognises five main kinds:</p><p>(i) <b>Copyright</b> (Copyright Act, 1957): original literary, dramatic, musical and artistic works, films, sound recordings and software; automatic; life of author + 60 years.</p><p>(ii) <b>Patent</b> (Patents Act, 1970): new inventions with an inventive step and industrial use; 20 years from filing.</p><p>(iii) <b>Trademark</b> (Trade Marks Act, 1999): names, logos and marks that distinguish goods; 10 years, renewable.</p><p>(iv) <b>Design</b> (Designs Act, 2000): new shape or pattern of an article; 10 + 5 years.</p><p>(v) <b>Geographical indication</b> (GI Act, 1999): goods whose quality comes from their place, e.g. Darjeeling tea; 10 years, renewable.</p><p>India also follows the WTO's <b>TRIPS</b> Agreement.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "patent", q: "A machine is claimed to produce endless energy without any input and cannot be made to work. The Patent Controller should:", o: ["Refuse — no industrial application", "Grant it", "Register it as a design", "Give it copyright"], a: 0, hint: "Can it be used?", why: "It fails <b>industrial application</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "copy", q: "Works of an author who died in 1941 are, today:", o: ["In the public domain", "Under copyright till 2041", "Protected as a patent", "A GI"], a: 0, hint: "Life + 60.", why: "1941 + 60 = 2001 — now <b>public domain</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "remedy", passage: "A shop sells pirated copies of a popular music album and fake bottles carrying a registered juice brand's name.", q: "What is this use without permission called?", o: ["Infringement", "Fair dealing", "Compulsory licence", "Public domain"], a: 0, hint: "Without licence.", why: "<b>Infringement</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "remedy", passage: "Same situation.", q: "Which civil remedy hands the infringing goods over for destruction?", o: ["Delivery-up", "Injunction", "Passing off", "Licence"], a: 0, hint: "Seize.", why: "<b>Delivery-up / destruction</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "remedy", passage: "Same situation.", q: "Which provisions make such trademark piracy a crime?", o: ["Trade Marks Act ss.103–104", "Patents Act s.84", "Copyright Act s.52", "TPA s.54"], a: 0, hint: "Hundred-and-three.", why: "<b>ss.103–104</b>; copyright piracy under s.63." },
    { id: "q34", t: "st2", d: "E", m: 1, c: "copy", q: "Read the statements about copyright.", s1: "Computer programs are protected as literary works.", s2: "Copyright arises automatically on creation.", a: 0, hint: "Basics.", why: "Both are true." },
    { id: "q35", t: "st2", d: "M", m: 1, c: "design", q: "Read the statements about designs and patents.", s1: "A design protects how a product works.", s2: "A design is protected for 20 years.", a: 1, hint: "Looks; 10+5.", why: "Both are false: a design protects how it <b>looks</b>, for <b>10 + 5 years</b>." },
    { id: "q36", t: "st2", d: "C", m: 1, c: "tm", q: "Read the statements about trademarks.", s1: "A registered trademark expires after 10 years and can never be renewed.", s2: "Sounds and shapes can be trademarks.", a: 3, hint: "Renewable.", why: "Statement I is false (renewable indefinitely). Statement II is true." },
    { id: "q37", t: "seq", d: "M", m: 1, c: "s3d", q: "Arrange the Novartis case journey in order.", items: ["Novartis applies for a patent on beta-crystalline imatinib mesylate", "Patent Office refuses", "IPAB agrees with the refusal", "Supreme Court upholds refusal (2013)"], hint: "Office → board → court.", why: "Patent Office → IPAB → Supreme Court." },
    { id: "q38", t: "seq", d: "C", m: 1, c: "ip", q: "Arrange the IP Acts from oldest to newest.", items: ["Copyright Act, 1957", "Patents Act, 1970", "Trade Marks Act, 1999", "Designs Act, 2000"], hint: "1957 → 2000.", why: "1957, 1970, 1999, 2000." },
    { id: "q39", t: "pic", d: "E", m: 1, c: "gi", svg: `<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A tea packet with a map pin on green hills behind it. A label on the packet reads: Grown only in this region."><rect width="560" height="240" fill="#f6f8ff"/><path d="M0 200 Q90 110 180 170 T360 150 T560 160 L560 240 L0 240 Z" fill="#a5d6a7" stroke="#333" stroke-width="2"/><path d="M60 230 Q160 150 260 205 T560 200 L560 240 L60 240 Z" fill="#66bb6a" stroke="#333" stroke-width="2"/><circle cx="420" cy="50" r="20" fill="#e53935"/><path d="M402 60 L420 100 L438 60 Z" fill="#e53935"/><circle cx="420" cy="50" r="8" fill="#fff"/><rect x="180" y="40" width="150" height="160" rx="10" fill="#fff8e1" stroke="#333" stroke-width="2"/><text x="255" y="80" font-size="34" text-anchor="middle">🍵</text><g font-family="Arial" font-size="13" font-weight="800" text-anchor="middle"><text x="255" y="120">HILL TEA</text></g><rect x="192" y="140" width="126" height="44" rx="6" fill="#ffe082" stroke="#333" stroke-width="1.5"/><g font-family="Arial" font-size="11" font-weight="700" text-anchor="middle"><text x="255" y="158">Grown only in</text><text x="255" y="174">this region</text></g></svg>`, cap: "A tea whose quality comes from its hills", q: "Which IPR protects a product whose quality comes from its place of origin?", o: ["Geographical indication", "Patent", "Design", "Copyright"], a: 0, hint: "WHERE.", why: "A <b>GI</b> — like Darjeeling tea." },
    { id: "q40", t: "pic", d: "M", m: 1, c: "ip", svg: `<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A bar chart of first-grant protection terms in years. Bar P: 20. Bar Q: 10 plus 5. Bar R: 10, renewable."><rect width="560" height="250" fill="#f6f8ff"/><text x="280" y="26" font-family="Arial" font-size="14" font-weight="800" text-anchor="middle">Protection term (years, first grant)</text><line x1="60" y1="210" x2="520" y2="210" stroke="#333" stroke-width="2"/><g stroke="#333" stroke-width="2"><rect x="100" y="50" width="90" height="160" fill="#9fd0ff"/><rect x="235" y="90" width="90" height="120" fill="#ffd27a"/><rect x="370" y="130" width="90" height="80" fill="#c9f0c0"/></g><g font-family="Arial" text-anchor="middle" font-weight="800"><text x="145" y="44" font-size="13">20</text><text x="280" y="84" font-size="13">10 + 5</text><text x="415" y="124" font-size="13">10 (renewable)</text><text x="145" y="230" font-size="13">P</text><text x="280" y="230" font-size="13">Q</text><text x="415" y="230" font-size="13">R</text></g></svg>`, cap: "Three IPR terms compared", q: "Which IPRs are P, Q and R?", o: ["Patent, design, trademark", "Copyright, patent, GI", "Design, patent, copyright", "Trademark, design, patent"], a: 0, hint: "20 · 10+5 · 10 renewable.", why: "<b>Patent</b> 20, <b>design</b> 10 + 5, <b>trademark</b> 10 renewable." },
    { id: "q41", t: "mcq", d: "M", m: 1, c: "fair", q: "Which of these are fair dealing under s.52?", list: ["Quoting lines in a book review", "Copying for private study", "Selling pirated films", "News reporting"], o: ["(i), (ii) and (iv)", "(i) and (iii)", "(iii) only", "All of these"], a: 0, hint: "Piracy is not fair.", why: "Selling pirated films is <b>infringement</b>." },
    { id: "q42", t: "mcq", d: "C", m: 1, c: "patent", q: "Which of the following is <b>NOT</b> excluded from patents by s.3?", o: ["A new, inventive machine for industry", "A discovery of nature", "A method of agriculture", "Traditional knowledge"], a: 0, hint: "Passes all tests.", why: "A new, inventive, industrial machine <b>can</b> be patented." },
    { id: "q43", t: "sa4", d: "M", m: 4, any: 4, c: "remedy", q: "Explain any four remedies available for infringement of intellectual property rights.", hint: "Stop, pay, seize, punish.", why: "", points: [{ p: "Injunction — interim or permanent order stopping the infringer", m: 1, k: ["injunction"] }, { p: "Damages — compensation for loss", m: 1, k: ["damages"] }, { p: "Account of profits — infringer hands over profits", m: 1, k: ["account of profits", "profits"] }, { p: "Delivery-up / destruction of infringing goods", m: 1, k: ["delivery", "destruction", "seizure"] }, { p: "Criminal action — Copyright Act s.63, Trade Marks Act ss.103–104", m: 1, k: ["criminal", "63", "103"] }], model: "<p>(i) <b>Injunction</b>: an interim or permanent court order stopping the infringer.</p><p>(ii) <b>Damages or account of profits</b>: compensation for the owner's loss, or the profits the infringer made.</p><p>(iii) <b>Delivery-up / destruction</b> of infringing copies and goods.</p><p>(iv) <b>Criminal action</b> for piracy: imprisonment and fine under <b>s.63 of the Copyright Act</b> and <b>ss.103–104 of the Trade Marks Act</b>.</p>" }
  ],
  find: {
    mcq: [
      { s: "Creations of the human mind.", o: ["Intellectual property", "Immovable property", "Easement", "Lease"], a: 0, c: "ip", d: "E", why: "<b>IP</b>." },
      { s: "WTO agreement on IP.", o: ["TRIPS", "GATT only", "SAARC", "Paris Treaty of 1882"], a: 0, c: "ip", d: "M", why: "<b>TRIPS</b>." },
      { s: "A photo you clicked.", o: ["Copyright (artistic work)", "Patent", "GI", "Design"], a: 0, c: "copy", d: "E", why: "<b>Copyright</b>." },
      { s: "Life of author plus sixty.", o: ["Copyright term", "Patent term", "Design term", "GI term"], a: 0, c: "copy", d: "M", why: "<b>Copyright</b>." },
      { s: "Two lines quoted in a review.", o: ["Fair dealing", "Infringement", "Passing off", "Evergreening"], a: 0, c: "fair", d: "E", why: "<b>s.52</b>." },
      { s: "Copying a textbook chapter for private study.", o: ["Fair dealing", "Trademark use", "GI", "Compulsory licence"], a: 0, c: "fair", d: "C", why: "<b>Private study</b>." },
      { s: "New, inventive, industrially useful process.", o: ["Patent", "Copyright", "GI", "Trademark"], a: 0, c: "patent", d: "E", why: "<b>Patent</b>." },
      { s: "Medicine licensed out because it is unaffordable.", o: ["Compulsory licence", "Fair dealing", "Passing off", "Design"], a: 0, c: "patent", d: "M", why: "<b>s.84</b>." },
      { s: "Known drug, new form, same healing effect.", o: ["Not patentable — s.3(d)", "Patentable", "Copyright", "GI"], a: 0, c: "s3d", d: "E", why: "<b>s.3(d)</b>." },
      { s: "Glivec patent refused, 2013.", o: ["Novartis case", "Suraj Lamp", "M.C. Mehta", "Mohori Bibee"], a: 0, c: "s3d", d: "M", why: "<b>Novartis</b>." },
      { s: "A brand logo on juice packs.", o: ["Trademark", "Patent", "Copyright only", "GI"], a: 0, c: "tm", d: "E", why: "<b>Trademark</b>." },
      { s: "Unregistered brand copied by a rival.", o: ["Passing off", "Fair dealing", "Compulsory licence", "Public domain"], a: 0, c: "tm", d: "C", why: "<b>Passing off</b>." },
      { s: "Pattern on a new saree border.", o: ["Design", "Patent", "GI", "Trademark"], a: 0, c: "design", d: "M", why: "<b>Design</b>." },
      { s: "Kanchipuram silk.", o: ["Geographical indication", "Patent", "Design", "Copyright"], a: 0, c: "gi", d: "E", why: "<b>GI</b>." },
      { s: "Court order stopping fake sales.", o: ["Injunction", "Licence", "Fair dealing", "TRIPS"], a: 0, c: "remedy", d: "E", why: "<b>Injunction</b>." },
      { s: "Infringer hands over his earnings.", o: ["Account of profits", "Injunction", "GI", "Design"], a: 0, c: "remedy", d: "M", why: "<b>Account of profits</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Expression, not idea.", "Copyright", "copy"], ["Review and research.", "Fair dealing", "fair"], ["Twenty years from filing.", "Patents", "patent"], ["Novartis 2013.", "Section 3(d) and evergreening", "s3d"], ["Darjeeling tea.", "Geographical indications", "gi"], ["Injunction and seizure.", "Infringement and remedies", "remedy"]] }
    ],
    wrong: [
      { stmts: ["Copyright is automatic.", "Copyright protects ideas.", "Software is a literary work.", "Fair dealing is in s.52."], a: 1, c: "copy", why: "Copyright protects <b>expression</b>, not ideas." },
      { stmts: ["Patent term is 20 years.", "s.3(d) stops evergreening.", "Agricultural methods are patentable.", "s.84 allows compulsory licences."], a: 2, c: "patent", why: "Agricultural methods are <b>excluded</b> by s.3." },
      { stmts: ["Trademark tells who made it.", "Design tells how it looks.", "GI tells where it comes from.", "A bottle shape is protected under the Patents Act."], a: 3, c: "design", why: "A bottle shape is a <b>design</b>." }
    ],
    para: [
      { target: "Section 3(d) and evergreening", c: "s3d", sents: ["The lab had white walls.", "The office refused the patent because the new crystal form healed no better than the old drug.", "Scientists drank coffee.", "The lift was slow."], a: 1, why: "<b>No enhanced efficacy</b>." },
      { target: "Trademarks and passing off", c: "tm", sents: ["The market was crowded.", "A rival's “ZESTA” packs looked so like “ZESTO” that buyers picked them up by mistake.", "It rained in the evening.", "Shops closed at nine."], a: 1, why: "<b>Deceptive similarity</b>." },
      { target: "Copyright", c: "copy", sents: ["The café had music.", "Riya's short story was protected from the moment she finished writing it, without any registration.", "Tea was cold.", "Chairs were red."], a: 1, why: "<b>Automatic copyright</b>." }
    ],
    explain: [
      { s: "IP rights end after a fixed term.", o: ["To balance creators' reward with public use", "Creators lose interest", "Courts are busy", "Copying becomes legal at once"], a: 0, c: "ip", why: "<b>Limited time</b>." },
      { s: "Tagore's works are free to print today.", o: ["More than 60 years since his death", "He gave them away", "They were never protected", "They are patents"], a: 0, c: "copy", why: "<b>Public domain</b>." },
      { s: "Novartis did not get its patent.", o: ["No enhanced therapeutic efficacy under s.3(d)", "It filed late", "Drugs cannot be patented", "It was a design"], a: 0, c: "s3d", why: "<b>s.3(d)</b>." },
      { s: "A GI cannot be owned by one firm alone.", o: ["It is a collective right of a region's producers", "It expires at once", "GIs are copyrights", "Firms cannot own IP"], a: 0, c: "gi", why: "<b>Collective right</b>." }
    ]
  },
  anims: [
    { id: "a1", t: "Ideas are property too", icon: "💡", scenes: [
      { k: "title", h: "Intellectual Property Rights", sub: "Exclusive rights over creations of the mind", say: "IPR give a creator an exclusive right to use the creation for a limited time." },
      { k: "hub", h: "Five IPRs in India", center: "IPR", items: [{ t: "Copyright 1957" }, { t: "Patent 1970" }, { t: "Trademark 1999" }, { t: "Design 2000" }, { t: "GI 1999" }], say: "Copyright, patent, trademark, design and geographical indication — each with its own Act." } ] },
    { id: "a2", t: "Copyright", icon: "©️", scenes: [
      { k: "bullets", h: "Copyright in four lines", items: [{ i: "✍️", t: "Expression, not idea" }, { i: "🆓", t: "Automatic", s: "Registration optional" }, { i: "⏳", t: "Life + 60 years" }, { i: "📖", t: "Fair dealing s.52", s: "Study, review, news" }], say: "Copyright protects expression, arises automatically, lasts life plus sixty years, and allows fair dealing." } ] },
    { id: "a3", t: "Patent tests", icon: "🔬", scenes: [
      { k: "flow", h: "Grant or refuse?", items: [{ t: "Novelty" }, { t: "Inventive step" }, { t: "Industrial use" }, { t: "Not excluded", s: "s.3" }, { t: "Grant · 20 years" }], say: "An invention must be new, inventive, industrially useful and not excluded by section 3." },
      { k: "quote", h: "A new form of a known drug<br>needs enhanced efficacy.", icon: "💊", say: "Section 3(d), applied in Novartis versus Union of India, 2013." } ] },
    { id: "a4", t: "Who, how, where", icon: "™️", scenes: [
      { k: "compare", h: "Trademark vs GI", left: { h: "Trademark", items: ["Who made it", "One trader", "10 years, renewable"] }, right: { h: "GI", items: ["Where from", "Region's producers", "10 years, renewable"] }, say: "A trademark tells who made the goods; a GI tells where they come from." },
      { k: "bars", h: "First-grant terms (years)", items: [{ t: "Patent", v: 100, l: "20", c: "var(--cyan)" }, { t: "Design", v: 75, l: "10 + 5", c: "var(--yel)" }, { t: "Trademark", v: 50, l: "10, renewable", c: "var(--green)" }], say: "A patent lasts twenty years; a design ten plus five; a trademark ten, renewable forever." } ] },
    { id: "a5", t: "Remedies", icon: "🛡️", scenes: [
      { k: "flow", h: "Stop · Pay · Seize · Punish", items: [{ t: "Injunction" }, { t: "Damages / profits" }, { t: "Delivery-up" }, { t: "Criminal action", s: "s.63, ss.103–104" }], say: "Courts stop the infringer, make him pay, seize fake goods, and punish piracy." } ] }
  ]
});
