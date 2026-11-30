/* Revision Arena · Class X SST · Economics Chapter 2 · Sectors of the Indian Economy (rationalised syllabus). Original cases; facts checked against NCERT. All amounts and shares in cases are invented, illustrative numbers computed here. */
NFArena.register({
  id: "sst10-eco2", cls: "X", subject: "Social Science (SST)", unit: "Economics · Chapter", num: "2",
  title: "Sectors of the Indian Economy",
  tagline: "Primary, secondary and tertiary sectors, how GDP is counted, why the tertiary sector has grown, where people work, underemployment and job creation, organised and unorganised sectors, and public and private ownership.",
  notesLink: "../#sst10-eco2",
  concepts: {
    three: { n: "Primary, secondary and tertiary sectors", s: "three" },
    gdp: { n: "GDP and final goods", s: "three" },
    rise: { n: "Rise of the tertiary sector", s: "change" },
    jobs: { n: "Employment and underemployment", s: "change" },
    create: { n: "Creating more employment", s: "create" },
    organised: { n: "Organised and unorganised sectors", s: "organised" },
    ownership: { n: "Public and private sectors", s: "ownership" }
  },
  overview: {
    text: "Economic activities are grouped into three <b>sectors</b>: <b>primary</b> (using natural resources), <b>secondary</b> (manufacturing) and <b>tertiary</b> (services). Their output is measured as <b>GDP</b>. In India the tertiary sector has become the largest producer, but the primary sector still employs the most people, with much <b>underemployment</b>. Work is also classified as <b>organised or unorganised</b>, and enterprises as <b>public or private</b>.",
    points: [
      "Primary: agriculture, dairy, fishing, forestry, mining. Secondary: manufacturing. Tertiary: transport, banking, trade, IT.",
      "GDP: value of all final goods and services produced within a country in a year.",
      "MGNREGA 2005: right to work — 100 days of employment a year guaranteed to rural households.",
      "Organised sector follows government rules; unorganised workers lack job security."
    ],
    map: {
      center: "Sectors",
      branches: [
        { t: "By activity", c: ["Primary", "Secondary", "Tertiary"] },
        { t: "Change", c: ["Tertiary rises", "Primary employs most"] },
        { t: "By conditions", c: ["Organised", "Unorganised"] },
        { t: "By ownership", c: ["Public", "Private"] }
      ]
    }
  },
  sections: [
    {
      id: "three", title: "Three sectors", sub: "Activities and GDP", icon: "🌾", color: "#2F6BFF",
      quick: [
        "When we produce a good by <b>exploiting natural resources</b>, it is an activity of the <b>primary sector</b> — agriculture, dairy, fishing, forestry and mining. It is also called the <b>agriculture and related sector</b>, since most natural products come from agriculture, dairy, fishing and forestry.",
        "The <b>secondary sector</b> covers activities in which natural products are changed into other forms through <b>manufacturing</b>. It is also called the <b>industrial sector</b> — e.g. making cloth from cotton fibre or sugar from sugarcane.",
        "The <b>tertiary sector</b> does not produce a good by itself but <b>aids the development</b> of the primary and secondary sectors: transport, storage, communication, banking and trade. Since these generate services rather than goods, it is also called the <b>service sector</b>. It also includes teachers, doctors, lawyers, washermen, barbers and newer IT-based services.",
        "The value of goods and services in the three sectors is counted using only <b>final goods and services</b>. The value of final goods already includes the value of all <b>intermediate goods</b> used in making them; counting intermediate goods separately would be <b>double counting</b>.",
        "The sum of production in the three sectors is the <b>Gross Domestic Product (GDP)</b> of a country: the value of all final goods and services produced <b>within a country</b> during a particular year. In India, a central government ministry measures GDP with the help of state government departments."
      ],
      cards: [
        { t: "Sectors hook", tag: "hook", b: "<p><b>“Nature → Primary; Factory → Secondary; Service → Tertiary. Count only final goods.”</b></p>" }
      ],
      exam: ["Distinguish between the primary, secondary and tertiary sectors with examples.", "Why are only final goods counted in GDP?"]
    },
    {
      id: "change", title: "Changing shares", sub: "Output and jobs", icon: "📊", color: "#12B5A6",
      quick: [
        "In the early stages of development, the <b>primary sector</b> was the most important. As farming methods improved and new methods of manufacturing came in, the <b>secondary sector</b> grew. Over the last hundred years, in developed countries, there has been a further shift towards the <b>tertiary sector</b>, which became the most important in terms of total production and employment.",
        "In India, the <b>tertiary sector has emerged as the largest producing sector</b>, replacing the primary sector, over the past few decades.",
        "<b>Why the tertiary sector grew</b>: (i) basic services — hospitals, schools, post and telegraph, police, courts, banks — are needed in every country; (ii) development of agriculture and industry creates demand for transport, trade and storage; (iii) as income rises, people demand more services like eating out, tourism, private schools and hospitals; (iv) new services based on information and communication technology have grown rapidly.",
        "But not every part of the tertiary sector grows well. Many service workers, such as small shopkeepers, repair persons and transport workers, barely manage to earn a living.",
        "<b>Where people work</b>: although the primary sector's share of GDP has fallen, it <b>still employs the largest share of workers</b>. The secondary and tertiary sectors have not created enough jobs.",
        "<b>Underemployment</b> (also called <b>disguised unemployment</b>): more people work in agriculture than needed. If some are moved out, production does not fall — each person is working but no one is fully employed. It also exists among casual workers in urban areas."
      ],
      cards: [
        { t: "Change hook", tag: "hook", b: "<p><b>“Output moved to services; jobs stayed on farms — that gap is disguised unemployment.”</b></p>" }
      ],
      exam: ["Why has the tertiary sector become so important in India?", "What is disguised unemployment? Give an example."]
    },
    {
      id: "create", title: "Creating jobs", sub: "More work for more people", icon: "🛠️", color: "#FF8A1F",
      quick: [
        "<b>Irrigation</b>: if the government builds a canal or helps farmers dig wells, they can grow a second crop; more people can be employed in the same land.",
        "<b>Roads, transport and storage</b>: building roads connecting villages to towns, and providing cold storage, lets farmers sell more and keeps transporters and traders busy. Cheap <b>credit</b> from banks helps farmers buy seeds and equipment.",
        "<b>Agro-based and small industries</b> in semi-rural areas — such as a dal mill, cold storage, honey collection, vegetable and fruit processing — create jobs. <b>Tourism</b>, regional crafts and new services like IT can also employ many.",
        "<b>Education and health</b>: more teachers, doctors, nurses and health workers are needed, especially in rural areas, which itself creates jobs.",
        "The <b>Mahatma Gandhi National Rural Employment Guarantee Act, 2005 (MGNREGA)</b> gives the <b>right to work</b>: the government guarantees <b>100 days of employment in a year</b> to rural households who need it. If the government fails to provide work, it gives <b>unemployment allowance</b>. Work that increases future production of land, like water and soil conservation, is preferred."
      ],
      cards: [
        { t: "Jobs hook", tag: "hook", b: "<p><b>“Wells, roads, storage, credit, small units, tourism, schools — and MGNREGA's 100 days.”</b></p>" }
      ],
      exam: ["Suggest ways to create more employment in rural areas.", "What are the main features of MGNREGA 2005?"]
    },
    {
      id: "organised", title: "Organised or unorganised", sub: "Conditions of work", icon: "📋", color: "#7B4DFF",
      quick: [
        "The <b>organised sector</b> covers enterprises or places of work where terms of employment are <b>regular</b> and people have assured work. They are <b>registered by the government</b> and have to follow its rules and regulations, given in laws such as the Factories Act, Minimum Wages Act, Payment of Gratuity Act and Shops and Establishments Act.",
        "Workers in the organised sector enjoy <b>security of employment</b>, fixed working hours (and overtime pay), <b>paid leave</b>, payment during holidays, <b>provident fund</b>, gratuity, medical benefits and a safe working environment, and get pension after retirement.",
        "The <b>unorganised sector</b> has small and scattered units, largely <b>outside the control of the government</b>. Rules and regulations exist but are often not followed. Jobs are <b>low-paid and often not regular</b>; there is no provision for overtime, paid leave or holidays, and <b>no job security</b> — people can be asked to leave without reason.",
        "Many workers in the organised sector have moved into the unorganised sector when factories closed. In rural areas the unorganised sector includes <b>landless labourers, small and marginal farmers, sharecroppers and artisans</b>; in urban areas, casual workers, <b>street vendors</b>, head-load workers, garment makers and rag pickers. Most workers from scheduled castes, scheduled tribes and backward communities find themselves here.",
        "<b>Protecting unorganised workers</b>: the government can fix <b>minimum wages</b> and working hours, give cheap loans, ensure supply of seeds and other inputs to small farmers, help small units get raw materials and markets, and provide <b>social security</b> such as health and old-age support."
      ],
      cards: [
        { t: "Organised hook", tag: "hook", b: "<p><b>“Organised = registered, rules, security, paid leave, PF. Unorganised = scattered, low pay, no security.”</b></p>" }
      ],
      exam: ["Distinguish between organised and unorganised sectors.", "How can workers in the unorganised sector be protected?"]
    },
    {
      id: "ownership", title: "Who owns it?", sub: "Public and private sectors", icon: "🏛️", color: "#E0457B",
      quick: [
        "In the <b>public sector</b>, the <b>government owns most of the assets</b> and provides the services — e.g. the Railways and the post office. In the <b>private sector</b>, ownership of assets and delivery of services is in the hands of <b>private individuals or companies</b>.",
        "Activities in the private sector are guided by the motive to <b>earn profits</b>. The purpose of the public sector is not just to earn profits; governments raise money through taxes and other ways to meet expenses on the services they provide.",
        "Some things are needed by society as a whole but the private sector will not provide them at a reasonable cost: <b>roads, bridges, railways, harbours, generating electricity and providing irrigation</b> through dams need huge spending, so the government provides them.",
        "Governments also support activities that private firms may not continue without help: e.g. selling electricity at rates that small-scale industries can afford, and <b>buying food grains from farmers at a fair price</b>, storing them and selling them at lower prices through <b>ration shops</b>, partly bearing the cost.",
        "Running proper <b>schools and providing quality education</b>, and ensuring <b>health facilities</b>, are also important duties of the government. Basic needs of the poor — food, health, education — must be met for development."
      ],
      cards: [
        { t: "Ownership hook", tag: "hook", b: "<p><b>“Public = government owns, welfare first. Private = private owners, profit first.”</b></p>" }
      ],
      exam: ["Distinguish between public and private sectors.", "Why does the government provide some services itself?"]
    }
  ],
  flashcards: [
    { k: "Sectors", c: "three", q: "Another name for the primary sector?", a: "The agriculture and related sector." },
    { k: "Sectors", c: "three", q: "Another name for the secondary sector?", a: "The industrial sector." },
    { k: "Sectors", c: "three", q: "Another name for the tertiary sector?", a: "The service sector." },
    { k: "Sectors", c: "three", q: "Which sector does mining belong to?", a: "The primary sector." },
    { k: "GDP", c: "gdp", q: "Define GDP.", a: "Value of all final goods and services produced within a country in a year." },
    { k: "GDP", c: "gdp", q: "Why are intermediate goods not counted separately?", a: "Their value is already included in final goods; counting them would be double counting." },
    { k: "Change", c: "rise", q: "Which sector is the largest producer in India today?", a: "The tertiary (service) sector." },
    { k: "Change", c: "rise", q: "One reason for the growth of services?", a: "Rising incomes increase demand for services like tourism and private schools." },
    { k: "Jobs", c: "jobs", q: "Which sector still employs the most workers in India?", a: "The primary sector." },
    { k: "Jobs", c: "jobs", q: "What is disguised unemployment?", a: "More people work than needed; removing some would not lower output." },
    { k: "Create", c: "create", q: "Full form of MGNREGA?", a: "Mahatma Gandhi National Rural Employment Guarantee Act (2005)." },
    { k: "Create", c: "create", q: "Days of work guaranteed under MGNREGA?", a: "100 days a year." },
    { k: "Create", c: "create", q: "What if the government fails to give MGNREGA work?", a: "It pays an unemployment allowance." },
    { k: "Organised", c: "organised", q: "Two benefits of organised sector jobs?", a: "Job security and paid leave (also PF, gratuity, medical benefits)." },
    { k: "Organised", c: "organised", q: "Name a law organised enterprises must follow.", a: "Factories Act / Minimum Wages Act." },
    { k: "Unorganised", c: "organised", q: "Two examples of unorganised workers?", a: "Street vendors and landless labourers." },
    { k: "Ownership", c: "ownership", q: "Main motive of the private sector?", a: "Earning profits." },
    { k: "Ownership", c: "ownership", q: "Two examples of public sector services?", a: "Railways and the post office." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Cotton's journey",
      text: "<p>Kavita grows cotton on her farm. A mill in the town spins it into yarn and weaves cloth. A truck carries the cloth to a shop in the city.</p>",
      qs: [
        { q: "Classify the three activities into sectors.", m: 2, type: "Three sectors", c: "three", hint: "Nature, factory, service.", points: [{ p: "Growing cotton: primary", m: 1, k: ["primary"] }, { p: "Mill: secondary; truck and shop: tertiary", m: 1, k: ["secondary", "tertiary"] }], structure: ["Three labels."], model: "<p>Growing cotton is <b>primary</b>; spinning and weaving is <b>secondary</b>; transport and the shop are <b>tertiary</b>.</p>" },
        { q: "Why is the truck's work called a service?", m: 1, type: "Tertiary", c: "three", hint: "Not a good.", points: [{ p: "It does not produce a good but helps other sectors", m: 1, k: ["service", "not produce", "help", "aid"] }], structure: ["One line."], model: "<p>It does not produce a good itself but <b>aids</b> the other sectors — a <b>service</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Counting bread",
      text: "<p>A farmer sells wheat to a miller for ₹40. The miller sells flour to a baker for ₹70. The baker sells bread to customers for ₹110.</p>",
      qs: [
        { q: "What value is added to GDP, and why not ₹220?", m: 2, type: "Final goods", c: "gdp", hint: "Only the final good.", points: [{ p: "₹110 — the value of the final good (bread)", m: 1, k: ["110"] }, { p: "Adding 40 + 70 + 110 = ₹220 double counts the intermediate goods (wheat, flour)", m: 1, k: ["double", "intermediate", "220"] }], structure: ["Value, reason."], model: "<p>Only <b>₹110</b>, the value of the <b>final good</b>. Adding ₹40 + ₹70 + ₹110 = ₹220 would <b>double count</b> wheat and flour, whose value is already included in the bread.</p>" },
        { q: "What are wheat and flour called here?", m: 1, type: "Intermediate goods", c: "gdp", hint: "Used up in making bread.", points: [{ p: "Intermediate goods", m: 1, k: ["intermediate"] }], structure: ["Two words."], model: "<p><b>Intermediate goods</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Five on a small farm",
      text: "<p>Laxmi's family of five all work on their two-acre plot. A study finds that three of them could do all the work without any fall in output, but the other two have no other job to go to.</p>",
      qs: [
        { q: "Identify the problem, explain it, and suggest a way to solve it.", m: 3, type: "Disguised unemployment", c: "jobs", hint: "More people than needed.", points: [{ p: "Disguised unemployment / underemployment", m: 1, k: ["disguised", "underemploy"] }, { p: "More people work than needed; removing two does not reduce output", m: 1, k: ["more than needed", "output", "not fall", "productiv"] }, { p: "Solution: jobs in small industries, irrigation, roads, MGNREGA, services", m: 1, k: ["industr", "irrigation", "road", "mgnrega", "job"] }], structure: ["Name, explanation, solution."], model: "<p>This is <b>disguised unemployment</b> (underemployment): everyone appears to work, but more people are working than needed, so removing two would not reduce output. Solutions: create jobs through <b>small agro-based industries</b>, irrigation, roads and storage, or work under <b>MGNREGA</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Two workers",
      text: "<p>Anil works in a registered factory with fixed hours, paid leave and a provident fund. His cousin Sunil works at a roadside repair shop, is paid daily, gets no leave and can be told to leave any day.</p>",
      qs: [
        { q: "Identify the sector each works in and give two differences.", m: 3, type: "Organised vs unorganised", c: "organised", hint: "Registered or not.", points: [{ p: "Anil: organised sector; Sunil: unorganised sector", m: 1, k: ["organised", "unorganised"] }, { p: "Organised: registered, follows rules, job security", m: 1, k: ["register", "rules", "security"] }, { p: "Unorganised: low and irregular pay, no paid leave or benefits", m: 1, k: ["low", "irregular", "no leave", "no paid", "benefit"] }], structure: ["Sectors, differences."], model: "<p>Anil is in the <b>organised sector</b>; Sunil is in the <b>unorganised sector</b>. The organised sector is <b>registered</b> and follows government rules, giving <b>job security</b>, paid leave and PF. The unorganised sector has <b>low, irregular pay</b>, no paid leave and <b>no job security</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "The new bridge",
      text: "<p>A remote district needs a large bridge across a river. No private company wants to build it, because villagers cannot pay high tolls. The state government builds it and also runs a ration shop selling grain below market price.</p>",
      qs: [
        { q: "Explain why the government, not the private sector, provides these. Give three reasons.", m: 3, type: "Public sector role", c: "ownership", hint: "Cost, profit, welfare.", points: [{ p: "Bridges need huge spending; private firms will not provide them at a reasonable cost", m: 1, k: ["huge", "cost", "spending"] }, { p: "Private sector seeks profit; public sector aims at welfare", m: 1, k: ["profit", "welfare"] }, { p: "Government buys grain at fair price and sells cheaply through ration shops, bearing part of the cost", m: 1, k: ["ration", "fair price", "cheap", "lower price"] }], structure: ["Three reasons."], model: "<p>(i) Bridges need <b>huge spending</b>, which private firms will not make at a reasonable cost. (ii) Private firms are guided by <b>profit</b>; the <b>public sector</b> aims at people's welfare. (iii) The government buys grain from farmers at a fair price and sells it at <b>lower prices through ration shops</b>, bearing part of the cost.</p>" }
      ]
    },
    {
      id: "c6", lvl: 3, title: "Quote the lines",
      text: "<p>A news story says: <i>\"after the canal reached the village, farmers began growing a second crop, and many who had sat idle found work in the fields\"</i>. Another says: <i>\"every rural household that asks for work must be given at least a hundred days of it in a year, or be paid an allowance\"</i>.</p>",
      qs: [
        { q: "Identify the way of creating employment in each quote. Quote the lines and explain each.", m: 4, type: "Identify + quote + explain", c: "create", ans: "Irrigation to create jobs in agriculture; MGNREGA (right to work)", keys: ["irrigation", "canal"], alt: "mgnrega",
          hint: "Second crop · 100 days.",
          points: [{ p: "<b>Irrigation (canal) creating more work in agriculture</b> identified, with the quote about the second crop", m: 1, k: ["irrigation", "canal", "second crop"] }, { p: "Explanation: irrigation lets farmers grow more crops, so more people are employed on the same land, reducing underemployment", m: 1, k: ["more crops", "same land", "underemploy", "disguised", "employ"] }, { p: "<b>MGNREGA 2005 — right to work</b> identified, with the quote about a hundred days", m: 1, k: ["mgnrega", "nrega", "right to work"] }, { p: "Explanation: 100 days of work a year guaranteed to rural households; unemployment allowance if work is not given", m: 1, k: ["100", "hundred", "allowance", "guarantee"] }],
          structure: ["Quote 1: identify, quote, explain.", "Quote 2: identify, quote, explain."],
          model: "<p>(i) <b>Irrigation creating jobs in agriculture</b>: <i>\"after the canal reached the village, farmers began growing a second crop, and many who had sat idle found work in the fields\"</i>. Irrigation allows a second crop, so more people find work on the same land and <b>underemployment falls</b>.</p><p>(ii) <b>MGNREGA 2005 (right to work)</b>: <i>\"every rural household that asks for work must be given at least a hundred days of it in a year, or be paid an allowance\"</i>. The Act guarantees <b>100 days of employment</b> a year to rural households, with an <b>unemployment allowance</b> if work is not provided.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "three", q: "Fishing belongs to the:", o: ["Primary sector", "Secondary sector", "Tertiary sector", "Organised sector"], a: 0, hint: "Natural resource.", why: "<b>Primary</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "three", q: "Making sugar from sugarcane is an activity of the:", o: ["Secondary sector", "Primary sector", "Tertiary sector", "Public sector only"], a: 0, hint: "Manufacturing.", why: "<b>Secondary</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "three", q: "Banking and transport are part of the:", o: ["Tertiary sector", "Primary sector", "Secondary sector", "Unorganised sector only"], a: 0, hint: "Services.", why: "<b>Tertiary</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "gdp", q: "GDP is the value of all ______ goods and services produced within a country in a year.", o: ["Final", "Intermediate", "Imported", "Unsold"], a: 0, hint: "Avoid double counting.", why: "<b>Final</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "jobs", q: "Which sector still employs the largest share of workers in India?", o: ["Primary", "Secondary", "Tertiary", "Public"], a: 0, hint: "Farms.", why: "<b>Primary</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "create", q: "Under MGNREGA, the government guarantees rural households work for:", o: ["100 days a year", "30 days a year", "365 days a year", "10 days a month"], a: 0, hint: "Hundred.", why: "<b>100 days</b> a year." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "organised", q: "Which of these is a feature of the organised sector?", o: ["Registered with the government and follows its rules", "Small scattered units outside government control", "No paid leave", "No job security"], a: 0, hint: "Rules.", why: "<b>Registered</b> and follows rules." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "ownership", q: "The main aim of the public sector is:", o: ["Public welfare, not just profit", "Only profit", "Only exports", "Only foreign investment"], a: 0, hint: "Government.", why: "<b>Welfare</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "gdp", q: "Only final goods are counted in GDP.", r: "The value of final goods already includes the value of intermediate goods.", a: 0, hint: "Double counting.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "rise", q: "The tertiary sector has grown in importance in India.", r: "Rising incomes increase demand for services such as tourism and private schools.", a: 0, hint: "Demand.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "organised", q: "Unorganised sector workers enjoy job security.", r: "Unorganised units are largely outside government control.", a: 3, hint: "No security.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "three", q: "The tertiary sector is also called the service sector.", a: true, hint: "Services.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "ownership", q: "The Railways is an example of the public sector.", a: true, hint: "Government-owned.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "jobs", q: "Removing some disguised unemployed workers reduces total output.", a: false, hint: "Extra hands.", why: "False: output does <b>not</b> fall." },
    { id: "q15", t: "match", d: "E", m: 4, c: "three", q: "Match the activity with its sector.", pairs: [["Dairy farming", "Primary"], ["Making cloth in a mill", "Secondary"], ["Teaching in a school", "Tertiary"], ["Working in a registered factory with PF", "Organised"]], hint: "Sectors.", why: "Standard classification." },
    { id: "q16", t: "match", d: "M", m: 4, c: "organised", q: "Match the term with its meaning.", pairs: [["Organised sector", "Regular terms, registered, rules followed"], ["Unorganised sector", "Small scattered units, low pay, no security"], ["Public sector", "Government owns most assets"], ["Private sector", "Owned by individuals or companies for profit"]], hint: "Classifications.", why: "Definitions." },
    { id: "q17", t: "match", d: "M", m: 4, c: "create", q: "Match the step with how it creates jobs.", pairs: [["Canal irrigation", "Second crop on the same land"], ["Village roads and cold storage", "More trade and transport work"], ["Dal mill in a semi-rural area", "Agro-based processing jobs"], ["MGNREGA", "Guaranteed 100 days of work"]], hint: "Job creation.", why: "Ways to create jobs." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "three", q: "The secondary sector is also called the ______ sector.", acc: ["industrial"], hint: "Factories.", why: "<b>Industrial</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "gdp", q: "Counting intermediate goods separately would lead to ______ counting.", acc: ["double"], hint: "Twice.", why: "<b>Double</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "jobs", q: "Underemployment is also called ______ unemployment.", acc: ["disguised", "hidden"], hint: "Not visible.", why: "<b>Disguised</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "create", q: "MGNREGA was passed in the year ______.", acc: ["2005"], hint: "Mid-2000s.", why: "<b>2005</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "ownership", q: "What is the main motive of the private sector?", acc: ["profit", "earning profit", "profits", "earn profits"], hint: "Money.", why: "<b>Profit</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "create", q: "What does the government pay if it fails to provide MGNREGA work?", acc: ["unemployment allowance", "allowance"], hint: "Compensation.", why: "<b>Unemployment allowance</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "rise", q: "Give three reasons for the growing importance of the tertiary sector in India.", hint: "Basic services, support, income, IT.", why: "", points: [{ p: "Basic services like hospitals, schools, banks, police are needed", m: 1, k: ["hospital", "school", "basic", "police", "bank"] }, { p: "Growth of agriculture and industry raises demand for transport, trade, storage", m: 1, k: ["transport", "trade", "storage"] }, { p: "Rising incomes raise demand for services; growth of IT services", m: 1, k: ["income", "tourism", "information technology", "it "] }], model: "<p>(i) <b>Basic services</b> — hospitals, schools, post, police, courts, banks — are needed everywhere.</p><p>(ii) Development of <b>agriculture and industry</b> creates demand for transport, trade and storage.</p><p>(iii) <b>Rising incomes</b> raise demand for services like tourism and private schools, and <b>IT-based services</b> have grown rapidly.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "jobs", q: "What is disguised unemployment? How is it different from open unemployment?", hint: "Hidden vs visible.", why: "", points: [{ p: "More people work than needed; their removal does not reduce output", m: 1, k: ["more than needed", "output", "remov"] }, { p: "Everyone appears to be working; common in agriculture and among urban casual workers", m: 1, k: ["appear", "agricultur", "casual"] }, { p: "Open unemployment: people clearly have no work", m: 1, k: ["open", "no work", "visible"] }], model: "<p>(i) <b>Disguised unemployment</b> is when more people work than needed, so removing some does not reduce output.</p><p>(ii) Everyone <b>appears</b> to be working — common in <b>agriculture</b> and among urban casual workers.</p><p>(iii) In <b>open unemployment</b>, people clearly have no work at all.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "organised", q: "Distinguish between the organised and unorganised sectors (four points).", hint: "Registration, rules, security, benefits.", why: "", points: [{ p: "Organised: registered with government; unorganised: largely outside its control", m: 1, k: ["register", "control"] }, { p: "Organised: follows laws (Factories Act, Minimum Wages Act); unorganised: rules often not followed", m: 1, k: ["factories act", "minimum wages", "rules"] }, { p: "Organised: job security; unorganised: no security", m: 1, k: ["security"] }, { p: "Organised: paid leave, PF, medical benefits; unorganised: low pay, no benefits", m: 1, k: ["paid leave", "provident", "pf", "benefit", "low pay"] }], model: "<p>(i) The organised sector is <b>registered</b> by the government; the unorganised sector is largely <b>outside its control</b>.</p><p>(ii) Organised units follow laws such as the <b>Factories Act</b> and <b>Minimum Wages Act</b>; in unorganised units rules are often not followed.</p><p>(iii) Organised workers have <b>job security</b>; unorganised workers can be asked to leave any time.</p><p>(iv) Organised workers get <b>paid leave, provident fund</b> and medical benefits; unorganised work is low-paid and irregular.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "ownership", q: "Why does the government take up some activities instead of leaving them to the private sector? Explain four points.", hint: "Infrastructure, cheap power, food, health and education.", why: "", points: [{ p: "Roads, bridges, railways, harbours, dams need huge spending", m: 1, k: ["road", "bridge", "railway", "dam", "huge"] }, { p: "Supplies electricity at rates small industries can afford", m: 1, k: ["electricity", "small"] }, { p: "Buys grain at fair price, sells cheaply in ration shops", m: 1, k: ["ration", "grain", "fair price"] }, { p: "Provides schools and health facilities", m: 1, k: ["school", "health", "education"] }], model: "<p>(i) <b>Roads, bridges, railways, harbours and dams</b> need huge spending that private firms will not make at a reasonable cost.</p><p>(ii) The government supplies <b>electricity</b> at rates small-scale industries can afford.</p><p>(iii) It buys <b>food grains</b> from farmers at a fair price and sells them cheaply in <b>ration shops</b>.</p><p>(iv) It runs <b>schools and health facilities</b> so that basic needs of the poor are met.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "create", q: "Suggest ways to create more employment, especially in rural areas.", hint: "Irrigation, roads, credit, small industries, services, MGNREGA.", why: "", points: [{ p: "Irrigation: wells and canals allow a second crop", m: 1, k: ["irrigation", "well", "canal"] }, { p: "Roads, transport and storage connect farms to markets", m: 1, k: ["road", "transport", "storage"] }, { p: "Cheap bank credit for farmers and small producers", m: 1, k: ["credit", "loan", "bank"] }, { p: "Agro-based and small industries; tourism; crafts", m: 1, k: ["dal mill", "industr", "tourism", "craft", "processing"] }, { p: "Education and health create jobs for teachers, doctors, nurses", m: 1, k: ["teacher", "doctor", "health", "education"] }, { p: "MGNREGA: 100 days of guaranteed work or allowance", m: 1, k: ["mgnrega", "100", "hundred"] }], model: "<p>(i) <b>Irrigation</b>: wells and canals let farmers grow a second crop, employing more people on the same land.</p><p>(ii) <b>Roads, transport and cold storage</b> help farmers sell more and create work for transporters and traders.</p><p>(iii) <b>Cheap credit</b> from banks helps farmers and small producers expand.</p><p>(iv) <b>Agro-based and small industries</b> (dal mills, fruit processing), tourism and crafts create jobs in semi-rural areas.</p><p>(v) Expanding <b>education and health</b> creates jobs for teachers, doctors and nurses.</p><p>(vi) <b>MGNREGA 2005</b> guarantees 100 days of work a year to rural households, or an unemployment allowance.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "organised", q: "A street vendor wants some protection. Which government step would help most?", o: ["Social security and access to cheap loans", "Closing all markets", "Higher taxes on vendors", "Banning street trade"], a: 0, hint: "Unorganised protection.", why: "<b>Social security and cheap credit</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "gdp", q: "A tailor buys cloth for ₹300 and sells a shirt for ₹500. What is the value of final output?", o: ["₹500", "₹800", "₹300", "₹200"], a: 0, hint: "Final good only.", why: "Only the final good, <b>₹500</b>, is counted." },
    { id: "q31", t: "case", d: "E", m: 1, c: "jobs", passage: "In a village, six family members work on a small plot that needs only four workers. The other two have no other work available.", q: "This is an example of:", o: ["Disguised unemployment", "Open unemployment", "Organised employment", "Seasonal tourism"], a: 0, hint: "Hidden.", why: "<b>Disguised unemployment</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "jobs", passage: "Same village.", q: "If two members leave, what happens to output?", o: ["It stays the same", "It doubles", "It falls to zero", "It falls by half"], a: 0, hint: "Extra hands.", why: "Output <b>stays the same</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "create", passage: "Same village.", q: "Which step would best create work for the extra two members?", o: ["A cold storage or dal mill nearby", "Making the plot smaller", "Closing the village road", "Removing irrigation"], a: 0, hint: "Agro-based jobs.", why: "<b>Agro-based units</b> create jobs." },
    { id: "q34", t: "st2", d: "E", m: 1, c: "three", q: "Read the statements about sectors.", s1: "Mining is part of the primary sector.", s2: "Teaching is part of the tertiary sector.", a: 0, hint: "Nature; service.", why: "Both are true." },
    { id: "q35", t: "st2", d: "M", m: 1, c: "jobs", q: "Read the statements about employment.", s1: "The tertiary sector employs most workers in India.", s2: "Disguised unemployment is found only in big factories.", a: 1, hint: "Primary; agriculture.", why: "Both are false. The <b>primary</b> sector employs most, and disguised unemployment is common in <b>agriculture</b>." },
    { id: "q36", t: "st2", d: "C", m: 1, c: "ownership", q: "Read the statements about ownership.", s1: "The private sector's main aim is public welfare.", s2: "The government sells food grains at lower prices through ration shops.", a: 3, hint: "Profit.", why: "Statement I is false: the private sector seeks <b>profit</b>. Statement II is true." },
    { id: "q37", t: "seq", d: "M", m: 1, c: "rise", q: "Arrange the sectors in the order in which they became most important in developed countries.", items: ["Primary sector", "Secondary sector", "Tertiary sector"], hint: "Farms → factories → services.", why: "Primary first, then secondary, then tertiary." },
    { id: "q38", t: "seq", d: "C", m: 1, c: "gdp", q: "Arrange the stages of making bread from start to final good.", items: ["Farmer grows wheat", "Miller makes flour", "Baker makes bread", "Bread sold to customers"], hint: "Raw → processed → final.", why: "Only the final sale value enters GDP." },
    { id: "q39", t: "pic", d: "E", m: 1, c: "three", svg: `<svg viewBox="0 0 540 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three boxes in a row joined by arrows: Box A Cotton farm, Box B Spinning mill, Box C Truck to city shop."><rect width="540" height="220" fill="#f6f8ff"/><g stroke="#333" stroke-width="2"><rect x="15" y="60" width="140" height="90" rx="10" fill="#c9f0c0"/><rect x="200" y="60" width="140" height="90" rx="10" fill="#ffd27a"/><rect x="385" y="60" width="140" height="90" rx="10" fill="#9fd0ff"/><line x1="158" y1="105" x2="188" y2="105"/><line x1="343" y1="105" x2="373" y2="105"/></g><g fill="#333"><path d="M188 99 L198 105 L188 111 Z"/><path d="M373 99 L383 105 L373 111 Z"/></g><g font-family="Arial" text-anchor="middle"><text x="85" y="95" font-size="15" font-weight="800">Box A</text><text x="85" y="120" font-size="12">Cotton farm</text><text x="270" y="95" font-size="15" font-weight="800">Box B</text><text x="270" y="120" font-size="12">Spinning mill</text><text x="455" y="95" font-size="15" font-weight="800">Box C</text><text x="455" y="120" font-size="12">Truck to city shop</text></g><text x="270" y="190" font-family="Arial" font-size="12" text-anchor="middle">From field to market</text></svg>`, cap: "Three stages of one product", q: "Which sector does Box C belong to?", o: ["Tertiary sector", "Primary sector", "Secondary sector", "None"], a: 0, hint: "Transport is a service.", why: "Transport is a <b>tertiary</b> (service) activity; A is primary, B is secondary." },
    { id: "q40", t: "pic", d: "M", m: 1, c: "organised", svg: `<svg viewBox="0 0 540 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two job cards. Card 1 lists Fixed hours yes, Paid leave yes, Provident fund yes, Job security yes. Card 2 lists Fixed hours no, Paid leave no, Provident fund no, Job security no."><rect width="540" height="240" fill="#f6f8ff"/><g stroke="#333" stroke-width="2"><rect x="20" y="20" width="235" height="200" rx="10" fill="#e2f6ff"/><rect x="285" y="20" width="235" height="200" rx="10" fill="#ffe3ef"/></g><g font-family="Arial" text-anchor="middle" font-weight="800" font-size="15"><text x="137" y="48">Card 1</text><text x="402" y="48">Card 2</text></g><g font-family="Arial" font-size="13" font-weight="700"><text x="40" y="85">Fixed hours</text><text x="40" y="120">Paid leave</text><text x="40" y="155">Provident fund</text><text x="40" y="190">Job security</text><text x="305" y="85">Fixed hours</text><text x="305" y="120">Paid leave</text><text x="305" y="155">Provident fund</text><text x="305" y="190">Job security</text></g><g font-family="Arial" font-size="13" font-weight="800" text-anchor="end"><text x="235" y="85" fill="#1a7f37">Yes</text><text x="235" y="120" fill="#1a7f37">Yes</text><text x="235" y="155" fill="#1a7f37">Yes</text><text x="235" y="190" fill="#1a7f37">Yes</text><text x="500" y="85" fill="#c62828">No</text><text x="500" y="120" fill="#c62828">No</text><text x="500" y="155" fill="#c62828">No</text><text x="500" y="190" fill="#c62828">No</text></g></svg>`, cap: "Two kinds of jobs", q: "Card 2 describes a job in which sector?", o: ["Unorganised sector", "Organised sector", "Public sector only", "Secondary sector only"], a: 0, hint: "No benefits.", why: "No fixed hours, leave, PF or security — the <b>unorganised sector</b>." },
    { id: "q41", t: "mcq", d: "M", m: 1, c: "organised", q: "Which of these workers are usually in the unorganised sector?", list: ["Street vendors", "Landless labourers", "Registered factory workers with PF", "Head-load workers"], o: ["(i), (ii) and (iv)", "(i) and (iii)", "(iii) only", "All of these"], a: 0, hint: "One has PF.", why: "Registered factory workers with PF are in the <b>organised</b> sector." },
    { id: "q42", t: "mcq", d: "C", m: 1, c: "three", q: "Which of the following is <b>NOT</b> a tertiary activity?", o: ["Weaving cloth in a mill", "Banking", "Transport", "Teaching"], a: 0, hint: "Manufacturing.", why: "Weaving in a mill is <b>secondary</b>." },
    { id: "q43", t: "sa4", d: "M", m: 4, any: 4, c: "organised", q: "Suggest any four ways to protect workers in the unorganised sector.", hint: "Wages, loans, inputs, markets, social security.", why: "", points: [{ p: "Fix minimum wages and working hours", m: 1, k: ["minimum wage", "hours"] }, { p: "Cheap loans for small farmers and producers", m: 1, k: ["loan", "credit"] }, { p: "Supply seeds, inputs and raw materials", m: 1, k: ["seed", "input", "raw material"] }, { p: "Help small units find markets", m: 1, k: ["market"] }, { p: "Social security: health, old-age support", m: 1, k: ["social security", "health", "pension", "old-age"] }], model: "<p>(i) The government can fix <b>minimum wages</b> and working hours.</p><p>(ii) It can provide <b>cheap loans</b> to small farmers and producers.</p><p>(iii) It can ensure supply of <b>seeds, inputs and raw materials</b>.</p><p>(iv) It can help small units find <b>markets</b>, and provide <b>social security</b> such as health care and old-age support.</p>" }
  ],
  find: {
    mcq: [
      { s: "Catching fish from the sea.", o: ["Primary sector", "Secondary sector", "Tertiary sector", "GDP"], a: 0, c: "three", d: "E", why: "<b>Primary</b>." },
      { s: "Turning sugarcane into sugar.", o: ["Secondary sector", "Primary sector", "Tertiary sector", "Public sector"], a: 0, c: "three", d: "M", why: "<b>Secondary</b>." },
      { s: "A courier delivers parcels.", o: ["Tertiary sector", "Primary sector", "Secondary sector", "Disguised unemployment"], a: 0, c: "three", d: "C", why: "<b>Tertiary</b>." },
      { s: "Only the bread's price is counted, not the flour's.", o: ["Final goods in GDP", "Disguised unemployment", "MGNREGA", "Public sector"], a: 0, c: "gdp", d: "M", why: "<b>Final goods</b>." },
      { s: "Value of final goods produced in a year.", o: ["GDP", "Organised sector", "MGNREGA", "Credit"], a: 0, c: "gdp", d: "E", why: "<b>GDP</b>." },
      { s: "Services now produce the most output.", o: ["Rise of the tertiary sector", "Disguised unemployment", "Public sector", "MGNREGA"], a: 0, c: "rise", d: "E", why: "<b>Tertiary rise</b>." },
      { s: "Richer families want more holidays and eating out.", o: ["Rising demand for services", "Primary sector", "Unorganised sector", "Double counting"], a: 0, c: "rise", d: "C", why: "<b>Services demand</b>." },
      { s: "Too many hands on a small farm.", o: ["Disguised unemployment", "Organised sector", "GDP", "Public sector"], a: 0, c: "jobs", d: "E", why: "<b>Disguised</b>." },
      { s: "Farms still employ the most people.", o: ["Employment pattern", "Rise of services", "Public sector", "MGNREGA"], a: 0, c: "jobs", d: "M", why: "<b>Employment</b>." },
      { s: "A new canal brings a second crop.", o: ["Creating employment", "Double counting", "Unorganised sector", "Private sector"], a: 0, c: "create", d: "E", why: "<b>Job creation</b>." },
      { s: "100 days of work guaranteed.", o: ["MGNREGA", "GDP", "Organised sector", "Private sector"], a: 0, c: "create", d: "M", why: "<b>MGNREGA</b>." },
      { s: "Paid leave and provident fund.", o: ["Organised sector", "Unorganised sector", "Primary sector", "Disguised unemployment"], a: 0, c: "organised", d: "E", why: "<b>Organised</b>." },
      { s: "Daily wage, no leave, can be fired anytime.", o: ["Unorganised sector", "Organised sector", "Public sector", "GDP"], a: 0, c: "organised", d: "M", why: "<b>Unorganised</b>." },
      { s: "Government owns the railway network.", o: ["Public sector", "Private sector", "Unorganised sector", "Primary sector"], a: 0, c: "ownership", d: "E", why: "<b>Public</b>." },
      { s: "A company runs a factory to earn profit.", o: ["Private sector", "Public sector", "MGNREGA", "GDP"], a: 0, c: "ownership", d: "M", why: "<b>Private</b>." },
      { s: "Ration shops sell grain below market price.", o: ["Public sector role", "Private sector", "Disguised unemployment", "Double counting"], a: 0, c: "ownership", d: "C", why: "<b>Public role</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Fishing, mining, dairy.", "Primary, secondary and tertiary sectors", "three"], ["Final goods only.", "GDP and final goods", "gdp"], ["Too many on one farm.", "Employment and underemployment", "jobs"], ["MGNREGA.", "Creating more employment", "create"], ["Paid leave vs daily wage.", "Organised and unorganised sectors", "organised"], ["Railways vs profit-making firm.", "Public and private sectors", "ownership"]] }
    ],
    wrong: [
      { stmts: ["Dairy is primary.", "Manufacturing is secondary.", "Banking is primary.", "Teaching is tertiary."], a: 2, c: "three", why: "Banking is <b>tertiary</b>." },
      { stmts: ["GDP counts final goods.", "Intermediate goods are counted separately in GDP.", "GDP covers a year.", "GDP is production within the country."], a: 1, c: "gdp", why: "Intermediate goods are <b>not</b> counted separately." },
      { stmts: ["MGNREGA guarantees 100 days.", "It is for rural households.", "It was passed in 1991.", "An allowance is paid if no work."], a: 2, c: "create", why: "MGNREGA was passed in <b>2005</b>." }
    ],
    para: [
      { target: "Employment and underemployment", c: "jobs", sents: ["The mango trees flowered early.", "All seven family members worked the small field, though four could have managed it alone.", "The dog chased a cat.", "A wedding band passed."], a: 1, why: "<b>Disguised unemployment</b>." },
      { target: "Organised and unorganised sectors", c: "organised", sents: ["The market was crowded.", "The cart-puller earned only on days he found loads and got nothing when he fell ill.", "Flowers were on sale.", "It started to drizzle."], a: 1, why: "<b>Unorganised</b>." },
      { target: "Public and private sectors", c: "ownership", sents: ["The station was freshly painted.", "The government kept fares low on the village line even though it ran at a loss.", "A chaiwala sang.", "Pigeons flew past."], a: 1, why: "<b>Public sector</b>." }
    ],
    explain: [
      { s: "Only final goods are counted.", o: ["To avoid double counting", "Intermediate goods are worthless", "Final goods are cheaper", "Government rules"], a: 0, c: "gdp", why: "<b>Double counting</b>." },
      { s: "Services grew fast in India.", o: ["Rising incomes and IT demand", "Farms disappeared", "Factories were banned", "Population fell"], a: 0, c: "rise", why: "<b>Demand</b>." },
      { s: "Organised workers feel secure.", o: ["Jobs are regular and follow government rules", "They never work", "They pay no tax", "They own the factory"], a: 0, c: "organised", why: "<b>Regular terms</b>." },
      { s: "Government builds big dams.", o: ["Huge cost the private sector will not bear", "To earn quick profits", "To reduce jobs", "To stop irrigation"], a: 0, c: "ownership", why: "<b>Public need</b>." }
    ]
  },
  anims: [
    { id: "a1", t: "Three sectors", icon: "🌾", scenes: [
      { k: "title", h: "Sectors of the economy", sub: "Nature, factory, service", say: "Economic activities are grouped into primary, secondary and tertiary sectors." },
      { k: "flow", h: "Cotton to customer", items: [{ t: "Primary", s: "Growing cotton" }, { t: "Secondary", s: "Spinning, weaving" }, { t: "Tertiary", s: "Transport, shop" }], say: "Cotton is grown in the primary sector, turned into cloth in the secondary sector, and transported and sold in the tertiary sector." } ] },
    { id: "a2", t: "Counting GDP", icon: "🧮", scenes: [
      { k: "bars", h: "Bread chain (invented ₹)", items: [{ t: "Wheat (intermediate)", v: 36, l: "₹40", c: "var(--yel)" }, { t: "Flour (intermediate)", v: 64, l: "₹70", c: "var(--orange)" }, { t: "Bread (final)", v: 100, l: "₹110", c: "var(--green)" }], say: "Only the final good, the bread at one hundred and ten rupees, is counted. Wheat and flour are intermediate goods already included in its value." },
      { k: "quote", h: "GDP = value of final goods and services<br>produced within a country in a year.", icon: "📊", say: "Adding intermediate goods separately would be double counting." } ] },
    { id: "a3", t: "Output vs jobs", icon: "📈", scenes: [
      { k: "compare", h: "Where output and jobs are", left: { h: "Output", items: ["Tertiary is now largest", "Services grew fast"] }, right: { h: "Jobs", items: ["Primary still employs most", "Disguised unemployment on farms"] }, say: "The tertiary sector now produces the most, but the primary sector still employs the most people, many of them underemployed." } ] },
    { id: "a4", t: "Creating jobs", icon: "🛠️", scenes: [
      { k: "hub", h: "More work in villages", center: "Jobs", items: [{ t: "Irrigation" }, { t: "Roads and storage" }, { t: "Cheap credit" }, { t: "Small industries" }, { t: "Tourism and IT" }, { t: "Schools and health" }, { t: "MGNREGA: 100 days" }], say: "Irrigation, roads, credit, small industries, tourism, schools and health, and MGNREGA's guaranteed hundred days can all create employment." } ] },
    { id: "a5", t: "Organised and public", icon: "📋", scenes: [
      { k: "compare", h: "Organised vs unorganised", left: { h: "Organised", items: ["Registered", "Rules followed", "Paid leave, PF", "Job security"] }, right: { h: "Unorganised", items: ["Small, scattered", "Rules ignored", "Low, irregular pay", "No security"] }, say: "Organised sector jobs are regular and protected; unorganised jobs are low-paid and insecure." },
      { k: "compare", h: "Public vs private", left: { h: "Public", items: ["Government owns", "Welfare first", "Railways, post"] }, right: { h: "Private", items: ["Private owners", "Profit first", "Companies, shops"] }, say: "The public sector is owned by the government and aims at welfare; the private sector is privately owned and aims at profit." } ] }
  ]
});
