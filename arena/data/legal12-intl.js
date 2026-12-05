/* Revision Arena · Class XII Legal Studies · Unit 6 · International Law. Facts follow the site's own notes; real cases only as cited there. Countries and people in cases are invented. */
NFArena.register({
  id: "legal12-intl", cls: "XII", subject: "Legal Studies", unit: "Unit 6 · International Law", num: "6",
  title: "International Law",
  tagline: "Meaning, public and private international law, sources under Art 38(1) of the ICJ Statute, treaties and how India applies them, the UN and peaceful settlement, and the International Court of Justice.",
  notesLink: "../#legal12-intl",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Legal Studies hard: about 4 pages. Sources of international law, India's approach and dispute-settlement methods as clue tables, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.", url:"print/legal12-intl-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: Art 38 sources, monism vs dualism, Art 51 and 253, peaceful and coercive dispute settlement, the ICJ, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/legal12-intl-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    meaning: { n: "Meaning and branches", s: "meaning" },
    sources: { n: "Sources of international law", s: "meaning" },
    treaty: { n: "Treaties", s: "treaty" },
    india: { n: "International law in India", s: "treaty" },
    un: { n: "UN and peaceful settlement", s: "un" },
    icj: { n: "International Court of Justice", s: "icj" }
  },
  overview: {
    text: "<b>International law</b> is the body of rules that governs relations between <b>States</b> and <b>international organisations</b> — and increasingly protects <b>individuals</b>. There is no world parliament or world police, yet nations follow it. <b>Public</b> international law governs State-to-State relations; <b>private</b> international law (conflict of laws) decides which country's law applies to cross-border private disputes.",
    points: [
      "Sources, Art 38(1) ICJ Statute (T-C-G-J): Treaties, Custom, General principles, Judicial decisions and writers (subsidiary).",
      "Pacta sunt servanda — treaties must be performed in good faith (Vienna Convention, 1969, Art 26).",
      "India: Art 51(c) respect for international law; Art 253 Parliament implements treaties; largely dualist.",
      "UN Charter 1945: Art 2(3) peaceful settlement, Art 2(4) no force, Art 33 methods. ICJ: 15 judges, 9-year terms, The Hague."
    ],
    map: {
      center: "International law",
      branches: [
        { t: "Sources", c: ["Treaties", "Custom", "General principles", "Judicial decisions"] },
        { t: "India", c: ["Art 51(c)", "Art 253", "Dualist", "Vishaka"] },
        { t: "UN", c: ["Art 2(4)", "Art 33", "Security Council"] },
        { t: "ICJ", c: ["The Hague", "15 judges", "Contentious", "Advisory"] }
      ]
    }
  },
  sections: [
    {
      id: "meaning", title: "Meaning and sources", sub: "Rules between nations", icon: "🌍", color: "#2F6BFF",
      quick: [
        "International law binds <b>States</b> (a country with people, territory, government and sovereignty), <b>international organisations</b> (UN, WTO) and increasingly <b>individuals</b> (human rights, war crimes). It covers peace and war, trade, the sea, air, environment and human rights.",
        "<b>Public international law</b>: relations between States (e.g. a border treaty). <b>Private international law</b> (<b>conflict of laws</b>): which country's law applies when private parties from different countries dispute (e.g. a cross-border contract or marriage).",
        "No single law-maker — the ICJ applies the sources in <b>Art 38(1) of its Statute</b>: (a) <b>treaties</b>/conventions — bind parties only; (b) <b>international custom</b> — <b>State practice + opinio juris</b> (belief it is legally required), e.g. diplomatic immunity, freedom of the high seas; (c) <b>general principles</b> of law — good faith, res judicata, natural justice; (d) <b>judicial decisions and teachings</b> of experts — <b>subsidiary means</b> to find the law, not new law by themselves."
      ],
      cards: [
        { t: "Sources hook", tag: "hook", b: "<p><b>“Treaties Come, Giving Justice”</b> — Treaties, Custom, General principles, Judicial decisions and jurists.</p>" }
      ],
      exam: ["State the sources of international law under Art 38(1).", "What is customary international law? Give an example."]
    },
    {
      id: "treaty", title: "Treaties and India", sub: "From promise to law", icon: "📜", color: "#7B4DFF",
      quick: [
        "A <b>treaty</b> is a written agreement between States; it binds those that <b>consent</b> (signature + <b>ratification</b>). <b>Pacta sunt servanda</b>: treaties must be performed in good faith (<b>Vienna Convention on the Law of Treaties, 1969, Art 26</b>).",
        "<b>Monism</b>: international and domestic law form one system. <b>Dualism</b>: separate systems — a treaty needs a domestic law to be enforced. India is <b>largely dualist</b>.",
        "<b>Art 51(c)</b> (Directive Principle): the State shall foster respect for international law and treaty obligations. <b>Art 253</b>: Parliament can make laws to implement treaties, <b>even on State List subjects</b>.",
        "Courts use treaties to interpret laws and fill gaps where they do not conflict with Indian law: <b>Jolly George Varghese v. Bank of Cochin (1980)</b> — the ICCPR is not directly enforceable over domestic law; <b>Vishaka v. State of Rajasthan (1997)</b> — CEDAW used to frame guidelines where Indian law was silent."
      ],
      cards: [
        { t: "Treaty hook", tag: "hook", b: "<p><b>“A treaty is the country's signed promise; Parliament (Art 253) turns it into rules Indian courts enforce.”</b></p>" }
      ],
      exam: ["How is international law applied in India? Refer to the Constitution and one case.", "Explain pacta sunt servanda."]
    },
    {
      id: "un", title: "UN and peaceful settlement", sub: "Charter of 1945", icon: "🇺🇳", color: "#12B5A6",
      quick: [
        "The <b>United Nations</b> was founded on <b>24 October 1945</b> under the <b>UN Charter</b>; <b>India is a founding member</b>.",
        "Principal organs include the <b>General Assembly</b> (all members), <b>Security Council</b> (<b>15 members, 5 permanent with veto</b> — USA, UK, France, Russia, China), the <b>ICJ</b> and the <b>Secretariat</b> (headed by the Secretary-General).",
        "Members must settle disputes <b>peacefully (Art 2(3))</b> and must <b>not use force</b> against other States (<b>Art 2(4)</b>), except <b>self-defence (Art 51)</b> or Security Council action.",
        "<b>Art 33</b> methods: <b>negotiation, enquiry, mediation, conciliation, arbitration, judicial settlement</b> and regional agencies. The <b>Permanent Court of Arbitration (1899)</b> at The Hague handles State arbitrations.",
        "Do not confuse <b>Art 51 of the UN Charter</b> (self-defence) with <b>Art 51 of the Indian Constitution</b> (promotion of international peace, a DPSP)."
      ],
      cards: [
        { t: "UN hook", tag: "hook", b: "<p><b>“Constitution of peace”: talk first (Art 33), fight never (Art 2(4)).</b></p>" }
      ],
      exam: ["State the peaceful methods of dispute settlement under Art 33 of the UN Charter.", "What do Arts 2(3) and 2(4) of the UN Charter provide?"]
    },
    {
      id: "icj", title: "International Court of Justice", sub: "World court for States", icon: "⚖️", color: "#FF8A1F",
      quick: [
        "The <b>ICJ</b> is the <b>principal judicial organ of the UN (Art 92)</b>, seated at <b>The Hague</b>. Its <b>15 judges</b> are elected by the <b>General Assembly and Security Council</b> for <b>9-year terms</b>.",
        "<b>Contentious jurisdiction</b>: <b>only States</b> are parties; it needs their <b>consent</b>; the judgment is <b>binding</b> (Art 94 of the Charter) and final.",
        "<b>Advisory jurisdiction</b>: opinions requested by UN organs and agencies; <b>not binding</b>.",
        "<b>Jadhav case (India v. Pakistan), 2019</b>: the ICJ found a violation of the <b>Vienna Convention on Consular Relations</b> (consular access) and ordered <b>effective review and reconsideration</b>. Indian judges at the ICJ include <b>Nagendra Singh</b> (President 1985–88) and <b>Dalveer Bhandari</b>.",
        "<b>ICJ vs ICC</b>: the ICJ (UN Charter, 1945) hears disputes between <b>States</b>; the <b>International Criminal Court</b> (Rome Statute, 1998) tries <b>individuals</b> for genocide, war crimes, crimes against humanity and aggression. India is <b>not a party</b> to the ICC."
      ],
      cards: [
        { t: "ICJ hook", tag: "hook", b: "<p><b>The Hague · 15 judges · 9 years · States only · binding (Art 94).</b> ICJ = civil court for countries; ICC = criminal court for people.</p>" }
      ],
      exam: ["Explain the composition and jurisdiction of the ICJ.", "Distinguish between the ICJ and the ICC."]
    },
    {
      id: "review", title: "Frequently confused", sub: "Pairs to separate", icon: "🔀", color: "#E0457B",
      quick: [
        "<b>Monism vs dualism</b>: one system vs separate systems needing legislation (India — largely dualist).",
        "<b>Public vs private international law</b>: between States vs which national law applies to private cross-border disputes.",
        "<b>Treaty vs custom</b>: written and binding on parties vs unwritten practice accepted as law (opinio juris).",
        "<b>Contentious vs advisory</b> ICJ jurisdiction: binding judgment between consenting States vs non-binding opinion to UN bodies."
      ],
      cards: [
        { t: "Pairs hook", tag: "hook", b: "<p><b>Treaty = written promise · Custom = habit treated as law · ICJ = States · ICC = individuals.</b></p>" }
      ],
      exam: ["Distinguish between monism and dualism.", "Distinguish between public and private international law."]
    }
  ],
  flashcards: [
    { k: "Meaning", c: "meaning", q: "Who does international law bind?", a: "States, international organisations and increasingly individuals." },
    { k: "Meaning", c: "meaning", q: "Private international law is also called?", a: "Conflict of laws." },
    { k: "Sources", c: "sources", q: "Where are the sources listed?", a: "Art 38(1) of the ICJ Statute." },
    { k: "Sources", c: "sources", q: "Two elements of custom?", a: "State practice and opinio juris." },
    { k: "Sources", c: "sources", q: "Example of a general principle?", a: "Good faith, res judicata or natural justice." },
    { k: "Sources", c: "sources", q: "Status of judicial decisions in Art 38?", a: "Subsidiary means for determining the law." },
    { k: "Treaty", c: "treaty", q: "What is pacta sunt servanda?", a: "Treaties must be performed in good faith (Vienna Convention 1969, Art 26)." },
    { k: "Treaty", c: "treaty", q: "How does a State consent to a treaty?", a: "Signature and ratification." },
    { k: "India", c: "india", q: "Which article lets Parliament implement treaties?", a: "Article 253." },
    { k: "India", c: "india", q: "Which DPSP asks respect for international law?", a: "Article 51(c)." },
    { k: "India", c: "india", q: "Is India monist or dualist?", a: "Largely dualist." },
    { k: "India", c: "india", q: "Which case used CEDAW to frame guidelines?", a: "Vishaka v. State of Rajasthan (1997)." },
    { k: "UN", c: "un", q: "When was the UN founded?", a: "24 October 1945." },
    { k: "UN", c: "un", q: "Which article bans the use of force?", a: "Art 2(4) UN Charter." },
    { k: "UN", c: "un", q: "Article listing peaceful methods?", a: "Art 33 UN Charter." },
    { k: "ICJ", c: "icj", q: "ICJ seat, judges and terms?", a: "The Hague; 15 judges; 9-year terms." },
    { k: "ICJ", c: "icj", q: "Who can be parties in contentious cases?", a: "States only." },
    { k: "ICJ", c: "icj", q: "Are advisory opinions binding?", a: "No." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Cross-border contract",
      text: "<p>An Indian firm and a French firm dispute a supply contract and disagree on whose national law should apply.</p>",
      qs: [
        { q: "Which branch of international law deals with this? Explain.", m: 2, type: "Private IL", c: "meaning", hint: "Conflict of laws.", points: [{ p: "Private international law (conflict of laws)", m: 1, k: ["private", "conflict of laws"] }, { p: "Decides which country's law applies to private cross-border disputes", m: 1, k: ["which", "law applies", "private parties"] }], structure: ["Branch, meaning."], model: "<p><b>Private international law</b> (conflict of laws) — it decides <b>which country's law applies</b> when private parties from different countries dispute.</p>" },
        { q: "A border treaty between two countries falls under which branch?", m: 1, type: "Public IL", c: "meaning", hint: "State to State.", points: [{ p: "Public international law", m: 1, k: ["public"] }], structure: ["One line."], model: "<p><b>Public international law</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "The diplomat's car",
      text: "<p>Country Aranya's diplomat in Country Belgar is involved in a minor traffic incident. Belgar says it cannot arrest him because all nations have long followed this rule, believing it to be law.</p>",
      qs: [
        { q: "Which source of international law is Belgar relying on? Name its two elements.", m: 2, type: "Custom", c: "sources", hint: "Practice + belief.", points: [{ p: "Customary international law (diplomatic immunity)", m: 1, k: ["custom"] }, { p: "State practice + opinio juris", m: 1, k: ["state practice", "opinio juris"] }], structure: ["Source, elements."], model: "<p><b>International custom</b> — diplomatic immunity. It needs <b>State practice</b> and <b>opinio juris</b> (the belief that the practice is legally required).</p>" },
        { q: "Where are the sources of international law listed?", m: 1, type: "Art 38", c: "sources", hint: "ICJ Statute.", points: [{ p: "Art 38(1) ICJ Statute", m: 1, k: ["38"] }], structure: ["One line."], model: "<p><b>Art 38(1) of the ICJ Statute</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "The treaty at home",
      text: "<p>India ratifies a treaty on protecting migratory birds, but no Indian law yet implements it. A citizen asks a court to enforce the treaty directly against a builder.</p>",
      qs: [
        { q: "Can the court enforce it directly? Explain India's approach with articles and a case.", m: 3, type: "Dualism", c: "india", hint: "Art 253.", points: [{ p: "India is largely dualist — treaty needs a law by Parliament under Art 253", m: 1, k: ["dualist", "253"] }, { p: "Not directly enforceable over domestic law — Jolly George Varghese (1980)", m: 1, k: ["jolly george", "not directly"] }, { p: "Courts may use it to interpret/fill gaps (Vishaka 1997); Art 51(c) respect", m: 1, k: ["vishaka", "51(c)", "interpret", "gap"] }], structure: ["Approach, limit, gap-filling."], model: "<p>India is <b>largely dualist</b>: a treaty is enforceable at home through a law made by Parliament under <b>Art 253</b>. Without it, the treaty is <b>not directly enforceable over domestic law</b> (<b>Jolly George Varghese</b>, 1980). But courts may use it to <b>interpret laws and fill gaps</b> where Indian law is silent and there is no conflict, as in <b>Vishaka</b> (1997), guided by <b>Art 51(c)</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "The river quarrel",
      text: "<p>Aranya builds a dam on a shared river; Belgar says its water supply is cut. Belgar's minister proposes sending troops.</p>",
      qs: [
        { q: "What does the UN Charter require? Suggest three peaceful methods.", m: 3, type: "Peaceful settlement", c: "un", hint: "Art 2(3), 2(4), 33.", points: [{ p: "Art 2(3): settle disputes peacefully", m: 1, k: ["2(3)", "peaceful"] }, { p: "Art 2(4): no use of force (except self-defence Art 51 / Security Council)", m: 1, k: ["2(4)", "force"] }, { p: "Art 33 methods: negotiation, mediation, arbitration, judicial settlement etc.", m: 1, k: ["33", "negotiation", "mediation", "arbitration", "judicial"] }], structure: ["Duty, ban, methods."], model: "<p>Under the UN Charter, members must settle disputes <b>peacefully (Art 2(3))</b> and must <b>not use force (Art 2(4))</b>, except in self-defence (Art 51) or by Security Council action. Belgar should use <b>Art 33</b> methods — <b>negotiation</b>, <b>mediation</b>, <b>arbitration</b> (e.g. the Permanent Court of Arbitration) or <b>judicial settlement</b> at the ICJ.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Denied consular access",
      text: "<p>Country X arrests and sentences a national of Country Y and refuses Y's diplomats any access to him. Y wishes to approach the ICJ.</p>",
      qs: [
        { q: "Can Y approach the ICJ, and what may the ICJ do? Cite a real case.", m: 3, type: "ICJ jurisdiction", c: "icj", hint: "States, consent, Jadhav.", points: [{ p: "Yes — contentious case between States with consent; only States are parties", m: 1, k: ["states", "consent", "contentious"] }, { p: "Denial breaches the Vienna Convention on Consular Relations", m: 1, k: ["vienna convention on consular", "consular"] }, { p: "Jadhav (India v Pakistan, 2019): ICJ found violation, ordered effective review; judgment binding (Art 94)", m: 1, k: ["jadhav", "2019", "review", "94"] }], structure: ["Standing, breach, precedent."], model: "<p><b>Yes</b> — Y, a <b>State</b>, may bring a <b>contentious case</b> against X, provided there is <b>consent</b> to the Court's jurisdiction. Refusing consular access breaches the <b>Vienna Convention on Consular Relations</b>. In the <b>Jadhav case (India v. Pakistan), 2019</b>, the ICJ found such a violation and ordered <b>effective review and reconsideration</b>. Its judgment is <b>binding</b> (Art 94 of the Charter).</p>" }
      ]
    },
    {
      id: "c6", lvl: 3, title: "Quote the lines",
      text: "<p>A professor says: <i>\"once a country signs and ratifies a treaty, it must carry it out honestly — it cannot pick and choose\"</i>. A student writes: <i>\"the world court in The Hague settles disputes only between countries, while a different court tries individual persons for genocide\"</i>.</p>",
      qs: [
        { q: "Identify the concept in each quote. Quote the lines and explain each.", m: 4, type: "Identify + quote + explain", c: "treaty", ans: "Pacta sunt servanda (Vienna Convention 1969, Art 26); ICJ vs ICC", keys: ["pacta sunt servanda"], alt: "icj",
          hint: "Good faith · States vs individuals.",
          points: [{ p: "<b>Pacta sunt servanda</b> identified, with the quote about carrying out the treaty", m: 1, k: ["pacta sunt servanda"] }, { p: "Explanation: treaties performed in good faith — Vienna Convention 1969, Art 26; binds consenting parties", m: 1, k: ["good faith", "1969", "26", "vienna"] }, { p: "<b>ICJ vs ICC</b> identified, with the quote about the world court", m: 1, k: ["icj", "icc"] }, { p: "Explanation: ICJ (UN Charter, The Hague) — States only; ICC (Rome Statute 1998) — individuals for genocide, war crimes", m: 1, k: ["states only", "rome", "1998", "individual"] }],
          structure: ["Quote 1: concept, quote, explanation.", "Quote 2: concept, quote, explanation."],
          model: "<p>(i) <b>Pacta sunt servanda</b>: <i>\"once a country signs and ratifies a treaty, it must carry it out honestly — it cannot pick and choose\"</i>. Under <b>Art 26 of the Vienna Convention on the Law of Treaties, 1969</b>, every treaty in force binds the parties and must be performed in <b>good faith</b>.</p><p>(ii) <b>ICJ vs ICC</b>: <i>\"the world court in The Hague settles disputes only between countries, while a different court tries individual persons for genocide\"</i>. The <b>ICJ</b> (UN Charter, 1945; 15 judges) hears disputes between <b>States only</b>; the <b>ICC</b> (Rome Statute, 1998) tries <b>individuals</b> for genocide, war crimes, crimes against humanity and aggression.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "sources", q: "The sources of international law are listed in:", o: ["Art 38(1) ICJ Statute", "Art 33 UN Charter", "Art 51 Constitution", "Art 1 Vienna Convention"], a: 0, hint: "ICJ Statute.", why: "<b>Art 38(1)</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "icj", q: "The ICJ is seated at:", o: ["The Hague", "Geneva", "New York", "Paris"], a: 0, hint: "Netherlands.", why: "<b>The Hague</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "india", q: "Parliament's power to implement treaties is in:", o: ["Art 253", "Art 21", "Art 32", "Art 368"], a: 0, hint: "250s.", why: "<b>Art 253</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "un", q: "Peaceful methods of dispute settlement are listed in UN Charter:", o: ["Art 33", "Art 51", "Art 2(4)", "Art 94"], a: 0, hint: "Thirties.", why: "<b>Art 33</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "icj", q: "ICJ judges serve terms of:", o: ["9 years", "6 years", "Life", "4 years"], a: 0, hint: "Nine.", why: "<b>9 years</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "treaty", q: "Pacta sunt servanda is found in Vienna Convention (1969):", o: ["Art 26", "Art 2", "Art 38", "Art 94"], a: 0, hint: "Twenties.", why: "<b>Art 26</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "india", q: "In Vishaka v. State of Rajasthan (1997), the Supreme Court:", o: ["Used CEDAW to frame guidelines where Indian law was silent", "Held all treaties directly enforceable", "Refused to look at any treaty", "Created the ICJ"], a: 0, hint: "Gap-filling.", why: "<b>CEDAW</b> used to fill a gap." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "icj", q: "In the Jadhav case (2019), the ICJ found a violation of the:", o: ["Vienna Convention on Consular Relations", "Rome Statute", "UN Charter Art 2(4)", "Geneva Convention on Refugees"], a: 0, hint: "Consular access.", why: "<b>Consular Relations</b> convention." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "icj", q: "An individual can file a contentious case directly before the ICJ.", r: "Only States may be parties in contentious cases before the ICJ.", a: 3, hint: "States only.", why: "A is false; R is true." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "india", q: "An unimplemented treaty is not directly enforceable over Indian law.", r: "India follows a largely dualist approach.", a: 0, hint: "Dualism.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "sources", q: "Judicial decisions are a primary source of new international law.", r: "Art 38(1)(d) treats judicial decisions as subsidiary means.", a: 3, hint: "Subsidiary.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "un", q: "India is a founding member of the UN.", a: true, hint: "1945.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "icj", q: "ICJ advisory opinions are binding on all States.", a: false, hint: "Advice.", why: "False: <b>not binding</b>." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "meaning", q: "There is a world parliament that makes international law.", a: false, hint: "No single law-maker.", why: "False." },
    { id: "q15", t: "match", d: "E", m: 4, c: "sources", q: "Match the source with an example.", pairs: [["Treaty", "A signed border agreement"], ["Custom", "Diplomatic immunity"], ["General principle", "Good faith"], ["Subsidiary means", "Judicial decisions and writers"]], hint: "T-C-G-J.", why: "Art 38(1) sources." },
    { id: "q16", t: "match", d: "M", m: 4, c: "un", q: "Match the UN Charter article with its subject.", pairs: [["Art 2(3)", "Peaceful settlement"], ["Art 2(4)", "No use of force"], ["Art 33", "Methods of peaceful settlement"], ["Art 51", "Self-defence"]], hint: "Charter map.", why: "Key Charter articles." },
    { id: "q17", t: "match", d: "M", m: 4, c: "icj", q: "Match the court with its feature.", pairs: [["ICJ", "Disputes between States"], ["ICC", "Tries individuals for genocide"], ["Permanent Court of Arbitration", "State arbitrations since 1899"], ["Indian Supreme Court", "Uses treaties to fill gaps (Vishaka)"]], hint: "Who does what.", why: "Courts compared." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "icj", q: "The ICJ has ______ judges.", acc: ["15", "fifteen"], hint: "Same as the Security Council.", why: "<b>15</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "sources", q: "Belief that a practice is legally required is called opinio ______.", acc: ["juris"], hint: "J…", why: "<b>Juris</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "un", q: "The UN was founded on 24 October ______.", acc: ["1945"], hint: "After WWII.", why: "<b>1945</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "icj", q: "ICJ judgments are binding under Article ______ of the UN Charter.", acc: ["94"], hint: "Nineties.", why: "<b>94</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "icj", q: "Expand ICJ.", acc: ["international court of justice"], hint: "International…", why: "<b>International Court of Justice</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "india", q: "Which DPSP article asks India to respect international law?", acc: ["51(c)", "article 51(c)", "art 51(c)", "51 (c)", "51c"], hint: "Fifty-one.", why: "<b>Art 51(c)</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "sources", q: "State the sources of international law under Art 38(1) of the ICJ Statute.", hint: "T-C-G-J.", why: "", points: [{ p: "Treaties/conventions — bind parties", m: 1, k: ["treat", "convention"] }, { p: "International custom — State practice + opinio juris", m: 1, k: ["custom", "opinio"] }, { p: "General principles; judicial decisions and teachings as subsidiary means", m: 1, k: ["general principle", "judicial", "subsidiary"] }], model: "<p>(i) <b>Treaties and conventions</b> — express agreements binding the parties.</p><p>(ii) <b>International custom</b> — State practice accepted as law (opinio juris), e.g. diplomatic immunity.</p><p>(iii) <b>General principles</b> of law recognised by nations (good faith, res judicata); and <b>judicial decisions and teachings</b> of experts as <b>subsidiary means</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "icj", q: "Distinguish between the ICJ and the ICC.", hint: "Created by, who is tried, type.", why: "", points: [{ p: "ICJ — UN Charter 1945; ICC — Rome Statute 1998", m: 1, k: ["1945", "rome", "1998"] }, { p: "ICJ hears States; ICC tries individuals", m: 1, k: ["states", "individual"] }, { p: "ICJ civil disputes and advisory; ICC genocide, war crimes, crimes against humanity, aggression", m: 1, k: ["advisory", "genocide", "war crimes"] }], model: "<p>(i) <b>Origin</b>: the ICJ was created by the <b>UN Charter (1945)</b>; the ICC by the <b>Rome Statute (1998)</b>.</p><p>(ii) <b>Parties</b>: the ICJ hears disputes between <b>States</b>; the ICC tries <b>individuals</b>.</p><p>(iii) <b>Matters</b>: the ICJ decides civil disputes and gives advisory opinions; the ICC tries genocide, war crimes, crimes against humanity and aggression. India is bound by the ICJ Statute but is not a party to the ICC.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "india", q: "Explain how international law is applied in India.", hint: "Art 51(c), Art 253, dualism, cases.", why: "", points: [{ p: "Art 51(c): foster respect for international law", m: 1, k: ["51(c)", "respect"] }, { p: "Art 253: Parliament implements treaties, even on State subjects", m: 1, k: ["253"] }, { p: "Largely dualist; Jolly George Varghese (1980) — ICCPR not directly enforceable", m: 1, k: ["dualist", "jolly george"] }, { p: "Courts fill gaps — Vishaka (1997) used CEDAW", m: 1, k: ["vishaka", "cedaw"] }], model: "<p>(i) <b>Art 51(c)</b>, a Directive Principle, asks the State to foster respect for international law and treaty obligations.</p><p>(ii) <b>Art 253</b> lets Parliament make laws to implement treaties, even on State List subjects.</p><p>(iii) India is <b>largely dualist</b>: an unimplemented treaty cannot override domestic law (<b>Jolly George Varghese</b>, 1980).</p><p>(iv) Courts still use treaties to <b>interpret laws and fill gaps</b> — in <b>Vishaka</b> (1997) CEDAW was used to frame guidelines.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "icj", q: "Explain the composition and jurisdiction of the ICJ.", hint: "Seat, judges, contentious, advisory.", why: "", points: [{ p: "Principal judicial organ of UN (Art 92); The Hague", m: 1, k: ["92", "hague"] }, { p: "15 judges elected by GA and SC for 9 years", m: 1, k: ["15", "9", "general assembly"] }, { p: "Contentious: States only, consent, binding (Art 94)", m: 1, k: ["contentious", "consent", "94"] }, { p: "Advisory: opinions to UN organs, not binding", m: 1, k: ["advisory", "not binding"] }], model: "<p>(i) The ICJ is the <b>principal judicial organ of the UN (Art 92)</b>, seated at <b>The Hague</b>.</p><p>(ii) It has <b>15 judges</b>, elected by the <b>General Assembly and Security Council</b> for <b>9-year terms</b>.</p><p>(iii) <b>Contentious jurisdiction</b>: only <b>States</b> may be parties, with their <b>consent</b>; judgments are <b>binding</b> (Art 94) and final.</p><p>(iv) <b>Advisory jurisdiction</b>: opinions requested by UN organs and agencies; <b>not binding</b>.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "un", q: "Explain the UN's framework for peaceful settlement of international disputes, with the ICJ's role and an example.", hint: "Arts 2(3), 2(4), 33, 51; ICJ; Jadhav.", why: "", points: [{ p: "UN Charter 1945; India founding member", m: 1, k: ["1945", "founding"] }, { p: "Art 2(3) peaceful settlement; Art 2(4) no force", m: 1, k: ["2(3)", "2(4)"] }, { p: "Exception: self-defence Art 51 or Security Council action", m: 1, k: ["51", "security council", "self-defence"] }, { p: "Art 33 methods: negotiation, enquiry, mediation, conciliation, arbitration, judicial settlement", m: 1, k: ["33", "negotiation", "mediation", "arbitration"] }, { p: "ICJ: judicial settlement between States; binding (Art 94)", m: 1, k: ["icj", "94", "binding"] }, { p: "Example: Jadhav (2019) — consular access, effective review", m: 1, k: ["jadhav", "2019"] }], model: "<p>The <b>UN Charter (1945)</b>, of which India is a founding member, sets the framework.</p><p>(i) <b>Art 2(3)</b>: members must settle disputes peacefully. (ii) <b>Art 2(4)</b>: no threat or use of force against other States, except <b>self-defence (Art 51)</b> or <b>Security Council</b> action.</p><p>(iii) <b>Art 33</b> lists methods: negotiation, enquiry, mediation, conciliation, arbitration (e.g. the Permanent Court of Arbitration), judicial settlement and regional agencies.</p><p>(iv) The <b>ICJ</b> provides judicial settlement between consenting States; its judgments are <b>binding (Art 94)</b>.</p><p>(v) Example: in the <b>Jadhav case (India v. Pakistan), 2019</b>, the ICJ found a breach of the Vienna Convention on Consular Relations and ordered effective review and reconsideration.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "un", q: "Two countries invite a neutral third country to help them talk and suggest solutions. This Art 33 method is:", o: ["Mediation", "Judicial settlement", "Arbitration", "Enquiry"], a: 0, hint: "Helps talk.", why: "<b>Mediation</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "icj", q: "An ICJ judge was elected for a term starting in February 2027. Her term ends in:", o: ["February 2036", "February 2033", "February 2031", "Never — life term"], a: 0, hint: "Add 9.", why: "2027 + 9 = <b>2036</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "icj", passage: "An Indian national was arrested and sentenced in Pakistan, and India said it was denied consular access. India took the matter to the world court in 2017; judgment came in 2019.", q: "Which court decided the case?", o: ["International Court of Justice", "International Criminal Court", "Supreme Court of India", "Permanent Court of Arbitration"], a: 0, hint: "States as parties.", why: "<b>ICJ</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "icj", passage: "Same case.", q: "Which treaty did the Court find was violated?", o: ["Vienna Convention on Consular Relations", "Rome Statute", "Vienna Convention on the Law of Treaties", "UN Charter Art 2(4)"], a: 0, hint: "Consular.", why: "<b>Consular Relations</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "icj", passage: "Same case.", q: "What remedy did the Court order?", o: ["Effective review and reconsideration", "Immediate war damages", "Trial by the ICC", "Expulsion from the UN"], a: 0, hint: "Review.", why: "<b>Effective review</b>." },
    { id: "q34", t: "st2", d: "E", m: 1, c: "un", q: "Read the statements about the UN.", s1: "The Security Council has 15 members.", s2: "Five permanent members have a veto.", a: 0, hint: "P5.", why: "Both are true." },
    { id: "q35", t: "st2", d: "M", m: 1, c: "treaty", q: "Read the statements about treaties.", s1: "A treaty binds every State in the world, even non-parties.", s2: "India is a monist State.", a: 1, hint: "Consent; dualist.", why: "Both are false: treaties bind <b>parties</b>, and India is <b>largely dualist</b>." },
    { id: "q36", t: "st2", d: "C", m: 1, c: "icj", q: "Read the statements about the ICJ.", s1: "The ICJ tries individuals for war crimes.", s2: "ICJ judgments in contentious cases are binding.", a: 3, hint: "ICC tries individuals.", why: "Statement I is false. Statement II is true." },
    { id: "q37", t: "seq", d: "M", m: 1, c: "treaty", q: "Arrange the steps for a treaty to be enforced in Indian courts.", items: ["Treaty negotiated", "India signs", "India ratifies", "Parliament passes a law (Art 253)", "Courts enforce the law"], hint: "Dualism.", why: "Signature and ratification bind India internationally; Art 253 law makes it enforceable at home." },
    { id: "q38", t: "seq", d: "C", m: 1, c: "icj", q: "Arrange these in chronological order.", items: ["Permanent Court of Arbitration", "UN Charter", "Vienna Convention on the Law of Treaties", "Rome Statute of the ICC", "Jadhav judgment"], hint: "1899 → 2019.", why: "1899, 1945, 1969, 1998, 2019." },
    { id: "q39", t: "pic", d: "E", m: 1, c: "icj", svg: `<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two courthouses. Court K has two country flags standing before its bench. Court L has a single person standing before its bench."><rect width="560" height="240" fill="#f6f8ff"/><g stroke="#333" stroke-width="2"><rect x="30" y="80" width="220" height="130" fill="#e3f2fd"/><path d="M20 82 L140 30 L260 82 Z" fill="#90caf9"/><rect x="310" y="80" width="220" height="130" fill="#fce4ec"/><path d="M300 82 L420 30 L540 82 Z" fill="#f48fb1"/></g><g font-family="Arial" font-size="18" font-weight="800" text-anchor="middle"><text x="140" y="70">K</text><text x="420" y="70">L</text></g><g stroke="#333" stroke-width="2"><line x1="95" y1="200" x2="95" y2="130"/><line x1="185" y1="200" x2="185" y2="130"/></g><rect x="95" y="130" width="40" height="26" fill="#66bb6a" stroke="#333"/><rect x="185" y="130" width="40" height="26" fill="#ffca28" stroke="#333"/><circle cx="420" cy="140" r="13" fill="#ffccbc" stroke="#333" stroke-width="2"/><path d="M420 153 L420 190 M420 165 L405 178 M420 165 L435 178 M420 190 L410 208 M420 190 L430 208" stroke="#333" stroke-width="3" fill="none"/></svg>`, cap: "Two international courts", q: "Which court is K (countries before the bench)?", o: ["International Court of Justice", "International Criminal Court", "A Lok Adalat", "A national High Court"], a: 0, hint: "States only.", why: "K is the <b>ICJ</b> (States); L, with an individual, is the <b>ICC</b>." },
    { id: "q40", t: "pic", d: "M", m: 1, c: "sources", svg: `<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A ladder of four rungs labelled a, b, c, d from the top. Rungs a, b and c are solid; rung d is drawn with dashed lines and labelled helper."><rect width="560" height="240" fill="#f6f8ff"/><g stroke="#8d6e63" stroke-width="6"><line x1="200" y1="20" x2="200" y2="225"/><line x1="360" y1="20" x2="360" y2="225"/><line x1="200" y1="50" x2="360" y2="50"/><line x1="200" y1="100" x2="360" y2="100"/><line x1="200" y1="150" x2="360" y2="150"/></g><line x1="200" y1="200" x2="360" y2="200" stroke="#8d6e63" stroke-width="6" stroke-dasharray="10 8"/><g font-family="Arial" font-size="16" font-weight="800"><text x="170" y="56" text-anchor="end">(a)</text><text x="170" y="106" text-anchor="end">(b)</text><text x="170" y="156" text-anchor="end">(c)</text><text x="170" y="206" text-anchor="end">(d)</text></g><g font-family="Arial" font-size="13" font-weight="700"><text x="380" y="56">written agreements</text><text x="380" y="106">practice + belief</text><text x="380" y="156">good faith, res judicata</text><text x="380" y="206">helper only</text></g></svg>`, cap: "Art 38(1) as a ladder", q: "What is rung (d), the dashed helper?", o: ["Judicial decisions and teachings — subsidiary means", "Treaties", "Custom", "UN General Assembly votes"], a: 0, hint: "Subsidiary.", why: "(d) = <b>judicial decisions and writers</b>, subsidiary means." },
    { id: "q41", t: "mcq", d: "M", m: 1, c: "un", q: "Which of these are Art 33 methods of peaceful settlement?", list: ["Negotiation", "Arbitration", "Use of armed force", "Judicial settlement"], o: ["(i), (ii) and (iv)", "(i) and (iii)", "(iii) only", "All of these"], a: 0, hint: "Force is banned.", why: "Force is banned by <b>Art 2(4)</b>." },
    { id: "q42", t: "mcq", d: "C", m: 1, c: "sources", q: "Which of the following is <b>NOT</b> listed as a source in Art 38(1)?", o: ["Resolutions of national parliaments", "Treaties", "International custom", "General principles of law"], a: 0, hint: "T-C-G-J.", why: "National parliaments' resolutions are <b>not</b> listed." },
    { id: "q43", t: "sa4", d: "M", m: 4, any: 4, c: "un", q: "Explain any four peaceful methods of settling international disputes under Art 33 of the UN Charter.", hint: "Negotiation, enquiry, mediation, conciliation, arbitration, judicial settlement.", why: "", points: [{ p: "Negotiation — direct talks", m: 1, k: ["negotiation"] }, { p: "Enquiry — fact-finding", m: 1, k: ["enquiry", "inquiry"] }, { p: "Mediation — third party helps talks", m: 1, k: ["mediation"] }, { p: "Conciliation — commission proposes terms", m: 1, k: ["conciliation"] }, { p: "Arbitration — binding award (e.g. PCA 1899)", m: 1, k: ["arbitration"] }, { p: "Judicial settlement — ICJ", m: 1, k: ["judicial settlement", "icj"] }], model: "<p>(i) <b>Negotiation</b>: the States talk directly to settle the dispute.</p><p>(ii) <b>Mediation</b>: a third party helps them talk and may suggest solutions.</p><p>(iii) <b>Arbitration</b>: the States refer the dispute to arbitrators whose award binds them — e.g. the Permanent Court of Arbitration (1899).</p><p>(iv) <b>Judicial settlement</b>: the dispute is decided by the ICJ with the States' consent. (Also: enquiry, conciliation and regional agencies.)</p>" }
  ],
  find: {
    mcq: [
      { s: "Rules between nations.", o: ["International law", "Municipal law", "Contract law", "Tort law"], a: 0, c: "meaning", d: "E", why: "<b>International law</b>." },
      { s: "Which law governs an Indo-French contract?", o: ["Private international law", "Public international law", "Custom", "ICC"], a: 0, c: "meaning", d: "M", why: "<b>Conflict of laws</b>." },
      { s: "Long practice believed to be law.", o: ["Custom", "Treaty", "Judicial decision", "Resolution"], a: 0, c: "sources", d: "E", why: "<b>Custom</b>." },
      { s: "Good faith and res judicata.", o: ["General principles", "Treaties", "Custom", "ICC"], a: 0, c: "sources", d: "M", why: "<b>General principles</b>." },
      { s: "Writings of jurists help find the law.", o: ["Subsidiary means", "Primary source", "Treaty", "Charter"], a: 0, c: "sources", d: "C", why: "<b>Art 38(1)(d)</b>." },
      { s: "Treaties must be honoured.", o: ["Pacta sunt servanda", "Res judicata", "Opinio juris", "Volenti"], a: 0, c: "treaty", d: "E", why: "<b>Art 26 VCLT</b>." },
      { s: "Final consent after signing.", o: ["Ratification", "Mediation", "Veto", "Advisory opinion"], a: 0, c: "treaty", d: "M", why: "<b>Ratification</b>." },
      { s: "Parliament passes law for a treaty.", o: ["Article 253", "Article 51(c)", "Article 13", "Article 21"], a: 0, c: "india", d: "E", why: "<b>Art 253</b>." },
      { s: "Treaty used where Indian law was silent.", o: ["Vishaka (CEDAW)", "Jolly George Varghese", "Jadhav", "Kesavananda"], a: 0, c: "india", d: "M", why: "<b>Vishaka</b>." },
      { s: "Treaty cannot override domestic law.", o: ["Jolly George Varghese", "Vishaka", "Jadhav", "Salomon"], a: 0, c: "india", d: "C", why: "<b>Dualism</b>." },
      { s: "No threat or use of force.", o: ["Art 2(4) UN Charter", "Art 33", "Art 94", "Art 253"], a: 0, c: "un", d: "E", why: "<b>Art 2(4)</b>." },
      { s: "Fifteen members, five with veto.", o: ["Security Council", "General Assembly", "ICJ", "Secretariat"], a: 0, c: "un", d: "M", why: "<b>Security Council</b>." },
      { s: "Defending against an armed attack.", o: ["Art 51 UN Charter", "Art 51 Constitution", "Art 33", "Art 2(3)"], a: 0, c: "un", d: "C", why: "<b>Self-defence</b>." },
      { s: "Fifteen judges, nine-year terms.", o: ["ICJ", "ICC", "Security Council", "PCA"], a: 0, c: "icj", d: "E", why: "<b>ICJ</b>." },
      { s: "Non-binding opinion to a UN body.", o: ["Advisory jurisdiction", "Contentious jurisdiction", "Veto", "Treaty"], a: 0, c: "icj", d: "M", why: "<b>Advisory</b>." },
      { s: "Consular access case, 2019.", o: ["Jadhav", "Vishaka", "Novartis", "Hoskot"], a: 0, c: "icj", d: "M", why: "<b>Jadhav</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Conflict of laws.", "Meaning and branches", "meaning"], ["T-C-G-J.", "Sources of international law", "sources"], ["Good faith, Art 26.", "Treaties", "treaty"], ["Article 253.", "International law in India", "india"], ["Art 33 methods.", "UN and peaceful settlement", "un"], ["Fifteen judges.", "International Court of Justice", "icj"]] }
    ],
    wrong: [
      { stmts: ["Treaties are a source.", "Custom is a source.", "National newspapers are a source.", "General principles are a source."], a: 2, c: "sources", why: "Newspapers are <b>not</b> in Art 38(1)." },
      { stmts: ["Art 253 implements treaties.", "Art 51(c) respects international law.", "India is fully monist.", "Courts fill gaps with treaties."], a: 2, c: "india", why: "India is <b>largely dualist</b>." },
      { stmts: ["ICJ is at The Hague.", "ICJ has 15 judges.", "Individuals can sue at the ICJ.", "Judges serve 9 years."], a: 2, c: "icj", why: "Only <b>States</b> can be parties." }
    ],
    para: [
      { target: "UN and peaceful settlement", c: "un", sents: ["The capitals were far apart.", "Instead of sending troops, the two governments asked a neutral country to help them talk.", "Trade fairs continued.", "Flights were full."], a: 1, why: "<b>Mediation, Art 33</b>." },
      { target: "International law in India", c: "india", sents: ["The court building was old.", "Finding no Indian law on workplace harassment, the judges drew on an international convention India had ratified.", "Lawyers waited.", "It was humid."], a: 1, why: "<b>Vishaka</b>." },
      { target: "Sources of international law", c: "sources", sents: ["Ships sailed daily.", "For centuries every nation has let foreign ships pass freely on the open ocean, believing it must.", "Fish were plenty.", "Ports were busy."], a: 1, why: "<b>Custom</b>." }
    ],
    explain: [
      { s: "A diplomat was not arrested.", o: ["Customary immunity (practice + opinio juris)", "He was rich", "There was no crime", "ICC ordered it"], a: 0, c: "sources", why: "<b>Custom</b>." },
      { s: "An unimplemented treaty could not override Indian law.", o: ["India is largely dualist", "Treaties are void", "The UN forbade it", "Courts cannot read treaties"], a: 0, c: "india", why: "<b>Dualism</b>." },
      { s: "A citizen's own case was rejected by the ICJ.", o: ["Only States can be parties", "ICJ has no judges", "The Hague was closed", "It was advisory"], a: 0, c: "icj", why: "<b>States only</b>." },
      { s: "Country B could not attack Country A over a dam.", o: ["Art 2(4) bans force; Art 33 offers peaceful means", "Dams are illegal", "The ICC forbade it", "Treaties are void"], a: 0, c: "un", why: "<b>Charter</b>." }
    ]
  },
  anims: [
    { id: "a1", t: "Rules between nations", icon: "🌍", scenes: [
      { k: "title", h: "International Law", sub: "No world parliament — yet rules exist", say: "International law governs relations between States and international organisations." },
      { k: "compare", h: "Two branches", left: { h: "Public", items: ["State to State", "Border treaty"] }, right: { h: "Private", items: ["Conflict of laws", "Cross-border contract"] }, say: "Public international law is between States; private international law picks which country's law applies." } ] },
    { id: "a2", t: "Where the rules come from", icon: "📚", scenes: [
      { k: "pyramid", h: "Art 38(1)", items: [{ t: "Treaties" }, { t: "Custom", s: "practice + opinio juris" }, { t: "General principles" }, { t: "Judicial decisions & writers", s: "subsidiary" }], say: "Treaties, custom, general principles, and — as helpers — judicial decisions and writers." } ] },
    { id: "a3", t: "Treaty to Indian law", icon: "📜", scenes: [
      { k: "flow", h: "Dualist path", items: [{ t: "Sign" }, { t: "Ratify" }, { t: "Parliament legislates", s: "Art 253" }, { t: "Courts enforce" }], say: "In India a treaty is enforced through a law made under Article 253; courts may still use treaties to fill gaps." },
      { k: "quote", h: "Pacta sunt servanda —<br>keep your promises.", icon: "🤝", say: "Treaties must be performed in good faith, Vienna Convention, 1969." } ] },
    { id: "a4", t: "Talk first", icon: "🇺🇳", scenes: [
      { k: "bullets", h: "UN Charter", items: [{ i: "🕊️", t: "Art 2(3)", s: "settle peacefully" }, { i: "🚫", t: "Art 2(4)", s: "no force" }, { i: "🗣️", t: "Art 33", s: "negotiation to judicial settlement" }, { i: "🛡️", t: "Art 51", s: "self-defence" }], say: "The Charter asks nations to talk first and never use force, except in self-defence." } ] },
    { id: "a5", t: "The world court", icon: "⚖️", scenes: [
      { k: "compare", h: "ICJ vs ICC", left: { h: "ICJ", items: ["UN Charter 1945", "States", "15 judges, 9 years"] }, right: { h: "ICC", items: ["Rome Statute 1998", "Individuals", "Genocide, war crimes"] }, say: "The ICJ settles disputes between States; the ICC tries individuals." } ] }
  ]
});
