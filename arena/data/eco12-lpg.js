/* Revision Arena · Class XII Economics · Unit 6 · Economic Reforms since 1991 (LPG, Demonetisation, GST). Original cases. */
NFArena.register({
  id: "eco12-lpg", cls: "XII", subject: "Economics", unit: "Unit", num: "6",
  title: "Liberalisation, Privatisation and Globalisation",
  tagline: "The 1991 crisis, the LPG reforms and their appraisal, demonetisation (2016) and GST.",
  notesLink: "../#eco12-lpg",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Economics hard: just 4 pages. The 1991 crisis, L, P and G measures as clue tables, WTO, and the plus and minus of reforms, with solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.", url:"print/eco12-lpg-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: reform measures sector by sector, Navratnas, outsourcing, WTO, GST and demonetisation, appraisal of reforms, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/eco12-lpg-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    crisis: { n: "The 1991 economic crisis", s: "crisis" },
    lib: { n: "Liberalisation", s: "lpg" },
    priv: { n: "Privatisation and disinvestment", s: "lpg" },
    glob: { n: "Globalisation, outsourcing and WTO", s: "lpg" },
    apprais: { n: "Appraisal of LPG reforms", s: "apprais" },
    demon: { n: "Demonetisation (2016)", s: "recent" },
    gst: { n: "Goods and Services Tax (GST)", s: "recent" }
  },
  overview: {
    text: "In <b>1991</b> India faced a severe <b>foreign exchange crisis</b>: reserves could pay for barely two weeks of imports. With loans from the <b>IMF and World Bank</b>, India adopted the <b>New Economic Policy</b>: <b>liberalisation</b> (removing controls), <b>privatisation</b> (reducing the public sector's role) and <b>globalisation</b> (integrating with the world economy). Later reforms include <b>demonetisation</b> (November 2016) and <b>GST</b> (July 2017).",
    points: [
      "Crisis causes: high fiscal deficit, rising imports, falling exports, Gulf War oil shock, inflation.",
      "The IMF-World Bank conditions are often called <b>stabilisation</b> (short-run) and <b>structural reform</b> (long-run) measures.",
      "Growth rose and services boomed, but agriculture and manufacturing lagged and inequality grew.",
      "GST: <b>'One Nation, One Tax'</b>, replacing many indirect taxes."
    ],
    map: {
      center: "Reforms since 1991",
      branches: [
        { t: "Crisis of 1991", c: ["Fiscal deficit", "BoP crisis", "IMF loan"] },
        { t: "LPG", c: ["Liberalisation", "Privatisation", "Globalisation"] },
        { t: "Appraisal", c: ["Growth, services boom", "Agriculture lag", "Inequality"] },
        { t: "Recent reforms", c: ["Demonetisation 2016", "GST 2017"] }
      ]
    }
  },
  sections: [
    {
      id: "crisis", title: "The crisis of 1991", sub: "Why reforms became unavoidable", icon: "⚠️", color: "#ff5470",
      quick: [
        "<b>Fiscal problem</b>: government spending far exceeded revenue; huge borrowing and interest burden.",
        "<b>BoP crisis</b>: imports (especially oil) grew faster than exports; <b>foreign exchange reserves fell to about two weeks of imports</b>.",
        "<b>Gulf War (1990-91)</b> raised oil prices and cut remittances.",
        "<b>Inflation</b> was high; public sector units were making losses.",
        "India borrowed about <b>$7 billion</b> from the World Bank and IMF, which required the economy to be opened up."
      ],
      cards: [
        { t: "Stabilisation vs structural reform", tag: "def", b: "<p><b>Stabilisation measures</b>: short-term, to correct the BoP and control inflation. <b>Structural reform measures</b>: long-term, to improve efficiency and competitiveness by removing rigidities.</p>" }
      ],
      exam: ["Always link the crisis to <b>borrowing</b> + <b>BoP</b> problems."]
    },
    {
      id: "lpg", title: "Liberalisation, privatisation, globalisation", sub: "The New Economic Policy", icon: "🔓", color: "#4da3ff",
      quick: [
        "<b>Liberalisation</b>: removing government controls. <b>Industrial sector</b>: licensing abolished except for a few industries (alcohol, cigarettes, hazardous chemicals, defence equipment, explosives, drugs); fewer industries reserved for the public sector; price controls removed. <b>Financial sector</b>: RBI moved from regulator to facilitator; private and foreign banks allowed; FII investment in markets. <b>Tax reforms</b>: lower income and corporate tax rates. <b>Foreign exchange</b>: rupee devalued in 1991; then market-determined rate. <b>Trade</b>: quotas removed, tariffs cut, import licensing abolished.",
        "<b>Privatisation</b>: transfer of ownership or management of public sector enterprises to the private sector, through <b>disinvestment</b> (selling government equity) or outright sale. Aims: efficiency, raising funds, reducing burden.",
        "Public sector units were given autonomy under <b>Maharatna, Navratna and Miniratna</b> status.",
        "<b>Globalisation</b>: integrating the economy with the world. Includes <b>outsourcing</b> (a firm buys services from outside, e.g. BPO, call centres in India for foreign firms) and joining the <b>World Trade Organisation (WTO, 1995)</b>, successor to GATT, to promote rule-based, open trade."
      ],
      table: { cap: "LPG at a glance", head: ["Reform", "Meaning", "Example"], rows: [["Liberalisation", "Remove controls and licences", "Licence no longer needed to make cars"], ["Privatisation", "Reduce state ownership", "Government sells shares of a PSU"], ["Globalisation", "Integrate with world economy", "US bank sets up a call centre in Gurugram"]] },
      cards: [
        { t: "Disinvestment", tag: "def", b: "<p>The government selling part of its equity in a public sector enterprise to the public or private firms. It raises money and brings private-sector efficiency.</p>" },
        { t: "Why India gained from outsourcing", tag: "why", b: "<p>Cheap, skilled, English-speaking workforce and better telecom links made India a hub for IT and business process outsourcing.</p>" }
      ],
      exam: ["'Government sells 10% of its shares in a PSU' → <b>disinvestment</b> (privatisation)."]
    },
    {
      id: "apprais", title: "Appraisal of the reforms", sub: "Gains and concerns", icon: "⚖️", color: "#22c55e",
      quick: [
        "<b>Positives</b>: higher GDP growth; rise in FDI and foreign exchange reserves; boom in <b>services</b> (IT, telecom, finance); India became a major exporter of software and auto parts; more consumer choice.",
        "<b>Agriculture neglected</b>: public investment in irrigation, power and research fell; fertiliser subsidies cut; shift from food crops to export crops.",
        "<b>Industry</b>: cheap imports hurt domestic firms; infrastructure weak; developed countries kept barriers to Indian goods.",
        "<b>Disinvestment criticised</b>: PSU assets sometimes sold below value; money used for deficits, not development.",
        "<b>Fiscal policy</b>: tax cuts did not always raise revenue; spending on social sectors under pressure.",
        "<b>Growth without enough jobs</b> and widening inequality; critics call it 'jobless growth'."
      ],
      cards: [
        { t: "Balanced answer", tag: "tip", b: "<p>In a 6-mark appraisal question, give 3 gains and 3 concerns with one example each, then a one-line conclusion.</p>" }
      ],
      exam: ["Services led growth after 1991, not agriculture."]
    },
    {
      id: "recent", title: "Demonetisation and GST", sub: "Reforms of 2016-17", icon: "🧾", color: "#f5b301",
      quick: [
        "<b>Demonetisation</b> (8 November 2016): <b>₹500 and ₹1,000</b> notes ceased to be legal tender. Aims: curb <b>black money</b> and <b>counterfeit notes</b>, check terror funding, promote <b>digital payments</b> and widen the <b>tax base</b>.",
        "Effects: short-term cash shortage and slowdown in cash-dependent informal sector; rise in digital transactions and tax returns.",
        "<b>GST</b> (1 July 2017): a single, comprehensive, <b>destination-based</b> indirect tax on the supply of goods and services, replacing taxes like excise, VAT and service tax.",
        "Features: 'One Nation, One Tax'; <b>CGST</b> (Centre), <b>SGST</b> (state), <b>IGST</b> (inter-state); a <b>GST Council</b> sets rates; input tax credit removes the tax-on-tax (cascading) effect.",
        "Benefits: common national market, less tax evasion, easier compliance, lower cascading."
      ],
      cards: [
        { t: "Cascading effect", tag: "why", b: "<p>Under the old system, tax was charged on a price that already included earlier taxes: tax on tax. GST gives <b>input tax credit</b>, so each stage pays tax only on its value added.</p>" }
      ],
      exam: ["Demonetisation was of <b>₹500 and ₹1,000</b> notes, not ₹2,000."]
    }
  ],
  flashcards: [
    { k: "Crisis", c: "crisis", q: "What was the immediate trigger of the 1991 crisis?", a: "Foreign exchange reserves fell to about two weeks of imports (BoP crisis)." },
    { k: "Crisis", c: "crisis", q: "Which institutions lent India money in 1991?", a: "The IMF and World Bank." },
    { k: "Measures", c: "crisis", q: "Stabilisation vs structural reform?", a: "Stabilisation: short-term correction of BoP and inflation. Structural: long-term efficiency reforms." },
    { k: "LPG", c: "lib", q: "Define liberalisation.", a: "Removing government controls and restrictions on economic activity." },
    { k: "LPG", c: "lib", q: "Name two industries still needing a licence.", a: "Defence equipment and hazardous chemicals (also alcohol, cigarettes, explosives, drugs)." },
    { k: "LPG", c: "lib", q: "How did the RBI's role change?", a: "From regulator to facilitator of the financial sector." },
    { k: "LPG", c: "priv", q: "Define privatisation.", a: "Transfer of ownership or management of public enterprises to the private sector." },
    { k: "LPG", c: "priv", q: "What is disinvestment?", a: "Government selling part of its equity in public sector enterprises." },
    { k: "LPG", c: "priv", q: "Name the three PSU status categories.", a: "Maharatna, Navratna, Miniratna." },
    { k: "LPG", c: "glob", q: "Define globalisation.", a: "Integration of the domestic economy with the world economy." },
    { k: "LPG", c: "glob", q: "What is outsourcing?", a: "A firm hiring services from an outside source, often another country (e.g. BPO in India)." },
    { k: "LPG", c: "glob", q: "When was the WTO set up and what did it replace?", a: "1995; it replaced GATT." },
    { k: "Appraisal", c: "apprais", q: "Which sector grew fastest after 1991?", a: "The services sector." },
    { k: "Appraisal", c: "apprais", q: "Give one criticism of the reforms for agriculture.", a: "Public investment in agriculture fell (also subsidy cuts, shift to export crops)." },
    { k: "Recent", c: "demon", q: "When was demonetisation announced and which notes?", a: "8 November 2016; ₹500 and ₹1,000 notes." },
    { k: "Recent", c: "demon", q: "Two aims of demonetisation?", a: "Curb black money and counterfeit currency (also promote digital payments)." },
    { k: "Recent", c: "gst", q: "When was GST introduced?", a: "1 July 2017." },
    { k: "Recent", c: "gst", q: "What removes the cascading effect under GST?", a: "Input tax credit." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Two weeks of dollars",
      text: "<p>In mid-1991 the finance ministry learnt that India's foreign exchange reserves could pay for only two weeks of imports. The government's spending had exceeded its income for years, and oil prices had jumped during the Gulf War. India pledged gold and approached the IMF and World Bank for a $7 billion loan.</p>",
      qs: [
        { q: "Identify three causes of the 1991 crisis from the case and state what India had to agree to for the loan.", m: 4, type: "Identify", c: "crisis", ans: "Low reserves (BoP), fiscal deficit, oil shock; open up the economy (LPG)", keys: ["reserve", "fiscal", "oil"], hint: "Three causes, one condition.",
          points: [{ p: "BoP crisis: reserves for only two weeks of imports", m: 1, k: ["reserve", "bop", "two weeks"] }, { p: "Fiscal deficit: spending exceeded income", m: 1, k: ["fiscal", "spending", "deficit"] }, { p: "Oil price shock from the Gulf War", m: 1, k: ["oil", "gulf"] }, { p: "Condition: liberalise and open the economy (New Economic Policy / LPG)", m: 1, k: ["liberal", "open", "lpg", "reform"] }],
          structure: ["Three causes, then the condition."],
          model: "<p>Causes: (i) a <b>BoP crisis</b>: reserves covered only two weeks of imports; (ii) a large <b>fiscal deficit</b>: government spending exceeded income for years; (iii) the <b>oil price shock</b> of the Gulf War.</p><p>For the loan, India agreed to <b>liberalise and open up the economy</b>, the New Economic Policy of liberalisation, privatisation and globalisation.</p>" }
      ]
    },
    {
      id: "c2", lvl: 2, title: "No more licence queue",
      text: "<p>Before 1991, <b>Kapoor Motors</b> needed a licence to raise output and could import machines only within a quota. After 1991 it expanded freely, imported machines at lower duty, borrowed from a new private bank, and sold 26% of its shares to a Japanese partner.</p>",
      qs: [
        { q: "Identify the reform measures shown and the LPG component each belongs to.", m: 4, type: "Classify", c: "lib", ans: "De-licensing, trade reform, financial reform (liberalisation); foreign investment (globalisation)", keys: ["licens", "trade", "financial", "foreign"], hint: "Industry, trade, finance, foreign capital.",
          points: [{ p: "Abolition of licensing (industrial liberalisation)", m: 1, k: ["licens"] }, { p: "Lower duty, no quota: trade liberalisation", m: 1, k: ["duty", "tariff", "quota", "trade"] }, { p: "Private bank loan: financial sector reform", m: 1, k: ["financial", "private bank"] }, { p: "Japanese partner: foreign investment (globalisation)", m: 1, k: ["foreign", "fdi", "globali"] }],
          structure: ["Four measures, each tagged."],
          model: "<p>(i) Expanding without a licence: <b>industrial de-licensing</b> (liberalisation).</p><p>(ii) Importing machines at lower duty without quota: <b>trade liberalisation</b>.</p><p>(iii) Borrowing from a new private bank: <b>financial sector reform</b> (liberalisation).</p><p>(iv) Selling shares to a Japanese partner: <b>foreign direct investment</b> (globalisation).</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "The PSU share sale",
      text: "<p>The government owned 100% of <span class='co'>Bharat Metals Ltd</span>, which made losses for years. It sold 49% of its shares to the public and a strategic partner, keeping control. Critics said the shares were sold too cheaply and the money was used to cover the budget deficit.</p>",
      qs: [
        { q: "Name the reform, state its aims and evaluate the criticism.", m: 4, type: "Evaluate", c: "priv", ans: "Disinvestment (privatisation); efficiency, funds; undervaluation, used for deficit", keys: ["disinvestment"], hint: "Selling equity.",
          points: [{ p: "<b>Disinvestment</b>: a form of privatisation", m: 1, k: ["disinvest", "privati"] }, { p: "Aim: improve efficiency / financial discipline", m: 1, k: ["efficien", "discipline"] }, { p: "Aim: raise funds / reduce burden on government", m: 1, k: ["fund", "burden", "raise"] }, { p: "Criticism: assets undervalued and proceeds used for deficit, not development", m: 1, k: ["undervalu", "cheap", "deficit"] }],
          structure: ["Name, two aims, criticism."],
          model: "<p>This is <b>disinvestment</b>, a form of <b>privatisation</b>: the government sells part of its equity in a public sector enterprise.</p><p><b>Aims:</b> bring private-sector <b>efficiency</b> and discipline to a loss-making unit, and <b>raise funds</b> while reducing the burden on the budget.</p><p><b>Criticism:</b> PSU assets were sometimes <b>undervalued</b>, and the proceeds were used to fill the <b>budget deficit</b> rather than to build assets or social infrastructure.</p>" }
      ]
    },
    {
      id: "c4", lvl: 3, title: "Night shift in Gurugram",
      text: "<p><b>Neha</b> works the night shift at a Gurugram centre that answers customer calls for a US bank. Her friend in Bengaluru writes code for a German car company. Meanwhile, cotton farmers in her home village complain that public investment in irrigation has fallen and cheap imported cotton has lowered their prices.</p>",
      qs: [
        { q: "Identify the process behind Neha's job, and use the case to give a balanced appraisal of the reforms.", m: 6, type: "Identify and evaluate", c: "apprais", ans: "Outsourcing (globalisation); services boom vs agricultural neglect", keys: ["outsourc", "service", "agricult"], hint: "One winner sector, one loser sector.",
          points: [{ p: "Neha's job: <b>outsourcing</b> (BPO), part of globalisation", m: 1, k: ["outsourc", "bpo"] }, { p: "Friend's job: IT services outsourcing", m: 1, k: ["it", "software"] }, { p: "Gain: services boom, jobs for skilled youth", m: 1, k: ["service", "jobs"] }, { p: "Gain: foreign exchange earnings, higher growth", m: 1, k: ["foreign exchange", "growth"] }, { p: "Concern: fall in public investment in agriculture", m: 1, k: ["investment", "irrigat"] }, { p: "Concern: cheap imports hurt farmers / uneven gains", m: 1, k: ["import", "farmer", "uneven", "inequal"] }],
          structure: ["Identify, two gains, two concerns, conclusion."],
          model: "<p>Neha's job is a result of <b>outsourcing</b>, a key part of <b>globalisation</b>: the US bank buys its customer-service work from India. Her friend's coding work for a German firm is <b>IT outsourcing</b>.</p><p><b>Gains:</b> the reforms created a <b>services boom</b> that gave jobs to skilled young people, and earned <b>foreign exchange</b>, raising growth.</p><p><b>Concerns:</b> <b>public investment in agriculture</b> such as irrigation fell, and <b>cheap imports</b> lowered farm prices.</p><p>So the reforms raised growth, but the gains were <b>uneven</b> across sectors.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "One tax, one market",
      text: "<p>Before 2017, a manufacturer in Pune paid excise to the Centre, and the dealer in Indore paid VAT to the state on a price that already included excise. Trucks waited at state check-posts. Now a single tax is charged at each stage with credit for tax already paid, shared by the Centre and states.</p>",
      qs: [
        { q: "Name the reform and explain three of its benefits shown in the case.", m: 4, type: "Explain", c: "gst", ans: "GST (2017): no cascading (input tax credit), common market, CGST/SGST", keys: ["gst"], hint: "Tax on tax; check-posts.",
          points: [{ p: "<b>GST</b>, introduced 1 July 2017", m: 1, k: ["gst"] }, { p: "Removes cascading (tax on tax) through input tax credit", m: 1, k: ["cascad", "input tax credit", "credit"] }, { p: "Common national market: no check-post delays", m: 1, k: ["common", "check", "national market"] }, { p: "Single tax shared via CGST/SGST; simpler compliance", m: 1, k: ["cgst", "sgst", "simpl", "single"] }],
          structure: ["Name, then three benefits tied to case lines."],
          model: "<p>The reform is the <b>Goods and Services Tax (GST)</b>, introduced on 1 July 2017.</p><p>(i) <b>No cascading:</b> the Indore dealer no longer pays tax on a price that includes excise; <b>input tax credit</b> means each stage pays only on value added.</p><p>(ii) <b>Common national market:</b> state check-posts went, so goods move faster.</p><p>(iii) <b>One tax, shared:</b> CGST and SGST replace many separate taxes, making compliance simpler.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "crisis", q: "The New Economic Policy was introduced in:", o: ["1980", "1991", "1995", "2001"], a: 1, hint: "BoP crisis year.", why: "<b>1991</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "glob", q: "The WTO was set up in:", o: ["1948", "1991", "1995", "2001"], a: 2, hint: "Replaced GATT.", why: "<b>1995</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "demon", q: "Demonetisation in 2016 covered notes of:", o: ["₹100 and ₹500", "₹500 and ₹1,000", "₹1,000 and ₹2,000", "₹2,000 only"], a: 1, hint: "Old high-value notes.", why: "<b>₹500 and ₹1,000</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "priv", q: "Selling part of government equity in a PSU is called:", o: ["Nationalisation", "Disinvestment", "Outsourcing", "Devaluation"], a: 1, hint: "Opposite of investment.", why: "<b>Disinvestment</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "lib", q: "After 1991 the RBI changed from:", o: ["Facilitator to regulator", "Regulator to facilitator", "Bank to ministry", "Lender to borrower"], a: 1, hint: "Less control.", why: "<b>Regulator to facilitator</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "apprais", q: "The sector that grew fastest after the reforms was:", o: ["Agriculture", "Manufacturing", "Services", "Mining"], a: 2, hint: "IT, telecom.", why: "<b>Services</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "gst", q: "GST removes the cascading effect mainly through:", o: ["Higher rates", "Input tax credit", "Check-posts", "Excise duty"], a: 1, hint: "Credit for tax already paid.", why: "<b>Input tax credit</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "crisis", q: "A short-term measure to correct the BoP and control inflation is a:", o: ["Structural reform", "Stabilisation measure", "Disinvestment", "Land reform"], a: 1, hint: "Short run.", why: "<b>Stabilisation measure</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "glob", q: "India became a major destination for outsourcing.", r: "India has a large pool of skilled, English-speaking workers.", a: 0, hint: "Why firms come.", why: "Both true; R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "apprais", q: "Agriculture benefited most from the 1991 reforms.", r: "Public investment in irrigation and research fell after the reforms.", a: 3, hint: "Who lagged?", why: "A false; R true." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "demon", q: "Demonetisation aimed to promote digital payments.", r: "Demonetisation abolished all paper currency in India.", a: 2, hint: "Only two notes.", why: "A true; R false." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "lib", q: "After 1991, licensing was abolished for most industries.", a: true, hint: "Few exceptions.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "gst", q: "GST is a direct tax.", a: false, hint: "On goods and services.", why: "False: <b>indirect</b> tax." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "priv", q: "Navratna status gives PSUs more autonomy.", a: true, hint: "Freedom to decide.", why: "True." },
    { id: "q15", t: "match", d: "E", m: 4, c: "lib", q: "Match the situation with the reform.", pairs: [["No licence needed to make TVs", "Liberalisation"], ["Government sells PSU shares", "Privatisation"], ["US firm's call centre in India", "Globalisation"], ["₹1,000 notes withdrawn", "Demonetisation"]], hint: "One each.", why: "Each situation shows one reform." },
    { id: "q16", t: "match", d: "M", m: 4, c: "gst", q: "Match the GST term with its meaning.", pairs: [["CGST", "Collected by the Centre"], ["SGST", "Collected by the state"], ["IGST", "On inter-state supply"], ["GST Council", "Decides rates"]], hint: "C, S, I.", why: "Each term has one meaning." },
    { id: "q17", t: "fill", d: "E", m: 1, c: "gst", q: "GST was introduced on 1 July ______.", acc: ["2017"], hint: "A year after demonetisation.", why: "2017." },
    { id: "q18", t: "fill", d: "M", m: 1, c: "glob", q: "Hiring services from an outside firm, often abroad, is called ______.", acc: ["outsourcing"], hint: "BPO.", why: "Outsourcing." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "glob", q: "The WTO replaced the ______.", acc: ["gatt", "general agreement on tariffs and trade"], hint: "Earlier agreement.", why: "GATT." },
    { id: "q20", t: "short", d: "E", m: 1, c: "lib", q: "Name one industry that still needs a licence.", acc: ["defence", "defence equipment", "alcohol", "cigarettes", "explosives", "hazardous chemicals", "drugs"], hint: "Dangerous or sensitive.", why: "Defence, alcohol, cigarettes, explosives, hazardous chemicals, drugs." },
    { id: "q21", t: "short", d: "M", m: 1, c: "demon", q: "Give one aim of demonetisation.", acc: ["black money", "counterfeit", "digital payments", "tax base", "terror funding"], hint: "Hidden money.", why: "Curb black money (also counterfeit notes, digital payments)." },
    { id: "q22", t: "sa3", d: "E", m: 3, c: "crisis", q: "State three causes of the 1991 economic crisis.", hint: "Fiscal, BoP, oil.", why: "",
      points: [{ p: "High fiscal deficit / heavy borrowing", m: 1, k: ["fiscal", "borrow"] }, { p: "BoP crisis / low forex reserves", m: 1, k: ["reserve", "bop", "foreign exchange"] }, { p: "Gulf War oil shock / inflation", m: 1, k: ["oil", "gulf", "inflation"] }],
      model: "<p>(i) A large <b>fiscal deficit</b>: spending exceeded revenue, so the government borrowed heavily.</p><p>(ii) A <b>BoP crisis</b>: imports outpaced exports and reserves fell to about two weeks of imports.</p><p>(iii) The <b>Gulf War</b> raised oil prices and cut remittances, adding to <b>inflation</b>.</p>" },
    { id: "q23", t: "sa3", d: "M", m: 3, c: "demon", q: "Explain three objectives of demonetisation.", hint: "Black money, fake notes, digital.", why: "",
      points: [{ p: "Curb black money", m: 1, k: ["black money"] }, { p: "Eliminate counterfeit notes / terror funding", m: 1, k: ["counterfeit", "fake", "terror"] }, { p: "Promote digital payments / widen tax base", m: 1, k: ["digital", "tax base"] }],
      model: "<p>(i) To curb <b>black money</b> held as cash.</p><p>(ii) To remove <b>counterfeit notes</b> and check terror funding.</p><p>(iii) To promote <b>digital payments</b> and bring more people into the <b>tax net</b>.</p>" },
    { id: "q24", t: "sa4", d: "M", m: 4, c: "glob", q: "What is outsourcing? Why has India become a favoured destination?", hint: "Meaning + three reasons.", why: "",
      points: [{ p: "Meaning: hiring services from an outside source", m: 1, k: ["outside", "hire", "external"] }, { p: "Skilled, English-speaking workforce", m: 1, k: ["skill", "english"] }, { p: "Low wages / cost advantage", m: 1, k: ["low", "cheap", "cost", "wage"] }, { p: "Improved IT and telecom links", m: 1, k: ["telecom", "it", "internet"] }],
      model: "<p><b>Outsourcing</b> means a firm hiring regular services, such as customer support, accounts or software, from an outside source, often in another country.</p><p>India is favoured because of (i) a large <b>skilled, English-speaking</b> workforce; (ii) <b>low labour costs</b>; and (iii) improved <b>IT and telecom</b> infrastructure after the reforms.</p>" },
    { id: "q25", t: "sa4", d: "C", m: 4, c: "gst", q: "Explain four features of GST.", hint: "One tax, destination, dual, credit.", why: "",
      points: [{ p: "One Nation, One Tax: replaces many indirect taxes", m: 1, k: ["one nation", "replace", "single"] }, { p: "Destination-based tax", m: 1, k: ["destination"] }, { p: "Dual: CGST, SGST, IGST", m: 1, k: ["cgst", "sgst", "dual"] }, { p: "Input tax credit removes cascading", m: 1, k: ["input tax credit", "cascad"] }],
      model: "<p>(i) <b>One Nation, One Tax:</b> it replaced excise, VAT, service tax and other indirect taxes.</p><p>(ii) <b>Destination-based:</b> tax goes to the state where goods are consumed.</p><p>(iii) <b>Dual structure:</b> CGST for the Centre and SGST for the state; IGST on inter-state supply.</p><p>(iv) <b>Input tax credit:</b> tax paid on inputs is set off, removing the cascading effect.</p>" },
    { id: "q26", t: "la6", d: "C", m: 6, c: "lib", q: "Explain the measures of liberalisation in different sectors after 1991.", hint: "Industry, finance, tax, forex, trade.", why: "",
      points: [{ p: "Industrial: de-licensing, fewer reserved industries", m: 1, k: ["licens", "reserv"] }, { p: "Financial: RBI facilitator, private/foreign banks", m: 1, k: ["rbi", "bank", "financial"] }, { p: "Tax: lower income and corporate tax rates", m: 1, k: ["tax"] }, { p: "Foreign exchange: devaluation, market-determined rate", m: 1, k: ["devalu", "exchange", "market"] }, { p: "Trade: quotas removed", m: 1, k: ["quota"] }, { p: "Trade: tariffs reduced, import licensing abolished", m: 1, k: ["tariff", "import licen"] }],
      model: "<p><b>(i) Industrial sector:</b> licensing was abolished except for a few industries such as defence, alcohol and hazardous chemicals; fewer industries were reserved for the public sector.</p><p><b>(ii) Financial sector:</b> the RBI became a facilitator rather than a regulator; private and foreign banks were allowed; FIIs could invest.</p><p><b>(iii) Tax reforms:</b> income and corporate tax rates were reduced and procedures simplified.</p><p><b>(iv) Foreign exchange:</b> the rupee was devalued in 1991 and later left to market forces.</p><p><b>(v) Trade:</b> quantitative restrictions (quotas) were removed, tariffs cut and import licensing abolished.</p>" },
    { id: "q27", t: "la6", d: "C", m: 6, c: "apprais", q: "Critically appraise the economic reforms of 1991.", hint: "Three gains, three concerns.", why: "",
      points: [{ p: "Gain: higher GDP growth", m: 1, k: ["growth", "gdp"] }, { p: "Gain: rise in FDI and forex reserves", m: 1, k: ["fdi", "reserve"] }, { p: "Gain: services boom / consumer choice", m: 1, k: ["service", "choice"] }, { p: "Concern: neglect of agriculture", m: 1, k: ["agricult"] }, { p: "Concern: industry hit by cheap imports / weak infrastructure", m: 1, k: ["import", "infrastructure", "industr"] }, { p: "Concern: undervalued disinvestment / jobless growth / inequality", m: 1, k: ["disinvest", "jobless", "inequal"] }],
      model: "<p><b>Achievements:</b> (i) GDP growth rose sharply; (ii) FDI and foreign exchange reserves grew, ending the BoP crisis; (iii) a <b>services boom</b> in IT and telecom, with more consumer choice.</p><p><b>Concerns:</b> (i) <b>agriculture was neglected</b>: public investment fell and subsidies were cut; (ii) <b>industry</b> faced cheap imports and weak infrastructure; (iii) <b>disinvestment</b> sold assets below value, and growth created too few jobs while inequality widened.</p><p>Overall, the reforms raised growth, but the benefits were uneven.</p>" },
    { id: "q28", t: "comp", d: "M", m: 1, c: "glob", q: "A UK insurer hires a Pune firm to process its claims. This is", o: ["Disinvestment", "Outsourcing", "Demonetisation", "Nationalisation"], a: 1, hint: "Service from outside.", why: "<b>Outsourcing</b>." },
    { id: "q29", t: "comp", d: "M", m: 1, c: "priv", q: "A PSU gets freedom to make investment decisions without ministry approval. It has likely received", o: ["Licence", "Navratna/Maharatna status", "Quota", "Tariff"], a: 1, hint: "Autonomy.", why: "<b>Navratna/Maharatna status</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "demon", q: "After November 2016, Rahul's corner shop started accepting UPI. This reflects an aim of", o: ["GST", "Demonetisation", "Disinvestment", "WTO"], a: 1, hint: "Digital push.", why: "<b>Demonetisation</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "lib", passage: "From 1991, a firm could start making televisions without government permission.", q: "This is", o: ["Industrial de-licensing (liberalisation)", "Privatisation", "Outsourcing", "GST"], a: 0, hint: "No licence.", why: "<b>De-licensing</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "glob", passage: "India agreed to reduce tariffs and remove quotas as a member of a global trade body.", q: "The body is", o: ["IMF", "World Bank", "WTO", "RBI"], a: 2, hint: "Trade rules.", why: "<b>WTO</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "gst", passage: "A trader pays ₹18 tax on inputs and ₹30 on output, but deposits only ₹12.", q: "The difference arises from", o: ["Input tax credit", "Cascading", "Excise", "Disinvestment"], a: 0, hint: "30 − 18.", why: "<b>Input tax credit</b>: 30 − 18 = 12." }
  ],
  find: {
    mcq: [
      { s: "Forex reserves covered only two weeks of imports.", o: ["BoP crisis of 1991", "Demonetisation", "GST", "Green Revolution"], a: 0, c: "crisis", d: "E", why: "<b>1991 BoP crisis</b>." },
      { s: "India borrowed from the IMF and World Bank.", o: ["Response to the 1991 crisis", "WTO entry", "GST", "Disinvestment"], a: 0, c: "crisis", d: "E", why: "<b>1991 crisis</b>." },
      { s: "Licence no longer needed to make bicycles.", o: ["Liberalisation", "Privatisation", "Outsourcing", "Demonetisation"], a: 0, c: "lib", d: "E", why: "<b>Liberalisation</b>." },
      { s: "Government sells 20% of its shares in a PSU.", o: ["Disinvestment", "Nationalisation", "Outsourcing", "GST"], a: 0, c: "priv", d: "E", why: "<b>Disinvestment</b>." },
      { s: "A US firm's customer calls are answered from Noida.", o: ["Outsourcing", "Disinvestment", "Licensing", "Demonetisation"], a: 0, c: "glob", d: "M", why: "<b>Outsourcing</b>." },
      { s: "Private and foreign banks allowed to open branches.", o: ["Financial sector reform", "Land reform", "GST", "Quota"], a: 0, c: "lib", d: "M", why: "<b>Financial reform</b>." },
      { s: "Import quotas removed and tariffs cut.", o: ["Trade liberalisation", "Privatisation", "Demonetisation", "Disinvestment"], a: 0, c: "lib", d: "M", why: "<b>Trade liberalisation</b>." },
      { s: "PSU given Navratna status.", o: ["Greater autonomy (privatisation drive)", "Nationalisation", "Outsourcing", "GST"], a: 0, c: "priv", d: "M", why: "<b>Autonomy</b>." },
      { s: "India joins a body that replaced GATT.", o: ["WTO", "IMF", "World Bank", "RBI"], a: 0, c: "glob", d: "M", why: "<b>WTO</b>." },
      { s: "Software exports soar while farm investment falls.", o: ["Uneven impact of reforms", "Green Revolution", "Land reform", "Licence raj"], a: 0, c: "apprais", d: "M", why: "<b>Appraisal</b>: uneven gains." },
      { s: "Growth rises but few new jobs are created.", o: ["Jobless growth (criticism)", "Full employment", "GST", "Outsourcing"], a: 0, c: "apprais", d: "C", why: "<b>Jobless growth</b>." },
      { s: "₹500 and ₹1,000 notes stop being legal tender overnight.", o: ["Demonetisation", "Devaluation", "GST", "Disinvestment"], a: 0, c: "demon", d: "C", why: "<b>Demonetisation</b>." },
      { s: "Long queues at banks, but UPI use jumps.", o: ["Effects of demonetisation", "GST", "WTO", "LPG crisis"], a: 0, c: "demon", d: "C", why: "<b>Demonetisation</b>." },
      { s: "Excise, VAT and service tax replaced by one tax.", o: ["GST", "Income tax", "Demonetisation", "Customs"], a: 0, c: "gst", d: "C", why: "<b>GST</b>." },
      { s: "Tax on a Delhi-to-Mumbai sale goes to both Centre and Maharashtra.", o: ["IGST (destination-based)", "Excise", "VAT", "Customs"], a: 0, c: "gst", d: "C", why: "<b>IGST</b>." },
      { s: "Short-term steps to control inflation and fix the BoP.", o: ["Stabilisation measures", "Structural reforms", "Land reform", "GST"], a: 0, c: "crisis", d: "C", why: "<b>Stabilisation</b>." }
    ],
    match: [
      { title: "Drag each situation onto its concept.", pairs: [["Reserves for two weeks of imports", "1991 crisis", "crisis"], ["No licence needed for most industries", "Liberalisation", "lib"], ["Government sells PSU equity", "Disinvestment", "priv"], ["UK firm's work done in Pune", "Outsourcing", "glob"], ["₹1,000 notes withdrawn", "Demonetisation", "demon"], ["Credit for tax paid on inputs", "GST", "gst"]] }
    ],
    wrong: [
      { stmts: ["The 1991 crisis was a BoP crisis.", "India borrowed from the IMF.", "The WTO was set up in 1991.", "LPG began in 1991."], a: 2, c: "glob", why: "WTO: <b>1995</b>." },
      { stmts: ["Demonetisation covered ₹500 and ₹1,000 notes.", "GST began in 2017.", "GST is a direct tax.", "Input tax credit removes cascading."], a: 2, c: "gst", why: "GST is an <b>indirect</b> tax." },
      { stmts: ["Services grew fastest after 1991.", "Public investment in agriculture rose sharply.", "Disinvestment was criticised for undervaluation.", "FDI increased."], a: 1, c: "apprais", why: "Public investment in agriculture <b>fell</b>." }
    ],
    para: [
      { target: "Disinvestment", c: "priv", sents: ["Hindustan Tools Ltd is a 40-year-old PSU.", "Its losses grew every year.", "The government sold 30% of its shares to private investors.", "Workers formed a union."], a: 2, why: "Selling equity: <b>disinvestment</b>." },
      { target: "Outsourcing", c: "glob", sents: ["Rina finished B.Com in Jaipur.", "She joined a firm that handles accounts for Australian companies.", "She works from 4 a.m. to noon.", "She bought a scooter."], a: 1, why: "Work done for foreign firms: <b>outsourcing</b>." },
      { target: "Cascading effect", c: "gst", sents: ["In 2015 a shoe maker paid excise.", "The shop then paid VAT on a price that already included excise.", "Prices of shoes were high.", "In 2017 GST was introduced."], a: 1, why: "Tax on tax: <b>cascading</b>." }
    ],
    explain: [
      { s: "A car maker expands output without asking any ministry.", o: ["De-licensing", "Disinvestment", "Outsourcing", "Demonetisation"], a: 0, c: "lib", why: "The clue is <i>without asking</i>: <b>de-licensing</b>." },
      { s: "Imports of cheap cotton lower prices for Indian farmers.", o: ["Concern of globalisation", "Green Revolution", "GST benefit", "Disinvestment"], a: 0, c: "apprais", why: "A cost of opening up: <b>appraisal concern</b>." },
      { s: "Government pledged gold to raise foreign exchange.", o: ["1991 crisis", "GST", "Demonetisation", "WTO"], a: 0, c: "crisis", why: "<b>1991 crisis</b>." },
      { s: "Check-posts on state borders removed.", o: ["GST: common market", "Demonetisation", "WTO", "Outsourcing"], a: 0, c: "gst", why: "<b>GST</b>." }
    ]
  }
});
