/* Revision Arena · Class X SST · Geography Chapter 7 · Lifelines of National Economy (rationalised syllabus; CBSE 2026-27: only map pointing is evaluated in the Board exam, theory for periodic assessment). Original cases; facts checked against NCERT. */
NFArena.register({
  id: "sst10-geo7", cls: "X", subject: "Social Science (SST)", unit: "Geography · Chapter", num: "7",
  title: "Lifelines of National Economy",
  tagline: "Roads, railways, pipelines, waterways, seaports and airways; the Golden Quadrilateral; mail and mass communication; and international trade. (Board exam 2026-27: map pointing only; theory for periodic tests.)",
  notesLink: "../#sst10-geo7",
  concepts: {
    roads: { n: "Roadways and the Golden Quadrilateral", s: "land" },
    rail: { n: "Railways", s: "land" },
    pipe: { n: "Pipelines", s: "land" },
    water: { n: "Waterways and seaports", s: "water" },
    air: { n: "Airways", s: "water" },
    comm: { n: "Communication", s: "comm" },
    trade: { n: "International trade and tourism", s: "trade" }
  },
  overview: {
    text: "Dense and efficient <b>transport and communication</b> are prerequisites for trade and development; they are the <b>lifelines</b> of the economy. India has a vast <b>road</b> network: the <b>Golden Quadrilateral</b> super highways link Delhi–Kolkata–Chennai–Mumbai–Delhi, while the <b>North–South</b> (Srinagar–Kanyakumari) and <b>East–West</b> (Silchar–Porbandar) corridors cross the country. <b>Railways</b> are the principal mode for freight and passengers. <b>Pipelines</b> carry crude oil, petroleum products and gas, like the <b>Hazira–Vijaipur–Jagdishpur</b> gas pipeline. <b>Waterways</b> are the cheapest means of transport; India's seaports such as <b>Kandla (Deendayal)</b>, Mumbai, Marmagao, Chennai and <b>Visakhapatnam</b> handle most foreign trade. Communication includes the <b>postal network</b> and mass media. <b>International trade</b> is the exchange of goods between countries; a favourable <b>balance of trade</b> means exports exceed imports.",
    points: [
      "Golden Quadrilateral: Delhi–Kolkata–Chennai–Mumbai–Delhi.",
      "North–South: Srinagar–Kanyakumari; East–West: Silchar–Porbandar.",
      "Kandla (Deendayal Port): first port developed after independence; a tidal port.",
      "Balance of trade: exports minus imports; favourable if exports are greater."
    ],
    map: {
      center: "Lifelines",
      branches: [
        { t: "Land", c: ["Roads, GQ", "Railways", "Pipelines"] },
        { t: "Water and air", c: ["Waterways", "Seaports", "Airways"] },
        { t: "Communication", c: ["Post", "Telecom", "Mass media"] },
        { t: "Trade", c: ["Exports, imports", "Balance of trade", "Tourism"] }
      ]
    }
  },
  sections: [
    {
      id: "land", title: "Roads, railways, pipelines", sub: "Land transport", icon: "🛣️", color: "#2F6BFF",
      quick: [
        "India has one of the largest road networks in the world. Roads are preferred over railways because construction cost is lower, they can cross dissected and undulating terrain, they reach villages, they suit short distances and small loads, and they provide <b>door-to-door service</b>.",
        "The <b>Golden Quadrilateral Super Highways</b> are 4- or 6-lane highways connecting <b>Delhi–Kolkata–Chennai–Mumbai–Delhi</b>. The <b>North–South corridor</b> links <b>Srinagar</b> (J&K) with <b>Kanyakumari</b> (Tamil Nadu), and the <b>East–West corridor</b> connects <b>Silchar</b> (Assam) with <b>Porbandar</b> (Gujarat). The <b>National Highway Authority of India (NHAI)</b> implements these projects.",
        "Other road types: <b>National Highways</b> (linking extreme parts of the country), <b>State Highways</b> (built by State Public Works Departments), <b>District Roads</b> (maintained by the Zila Parishad), <b>Other Roads</b> (rural roads, boosted by the <b>Pradhan Mantri Grameen Sadak Yojana</b>), and <b>Border Roads</b> built by the <b>Border Roads Organisation</b> (est. 1960) in strategic border areas.",
        "<b>Railways</b> are the principal mode of transport for freight and passengers. They conduct many activities like business, sightseeing and pilgrimage, and bind the economic life of the country. Relief, population density and resources affect the distribution of the rail network.",
        "<b>Pipelines</b> carry crude oil, petroleum products and natural gas from fields to refineries, fertiliser factories and power plants, and solids can be moved as slurry. They cut transshipment losses and delays. Examples: from upper Assam oil fields to Kanpur (via Guwahati, Barauni and Allahabad); from Salaya in Gujarat to Jalandhar; and the <b>Hazira–Vijaipur–Jagdishpur (HVJ)</b> gas pipeline."
      ],
      cards: [
        { t: "Roads hook", tag: "hook", b: "<p><b>“GQ: Delhi-Kolkata-Chennai-Mumbai; N–S: Srinagar–Kanyakumari; E–W: Silchar–Porbandar.”</b></p>" }
      ],
      exam: ["Why is road transport preferred over rail transport in India?", "What is the Golden Quadrilateral?"]
    },
    {
      id: "water", title: "Waterways, ports and airways", sub: "Moving goods across water and sky", icon: "🚢", color: "#12B5A6",
      quick: [
        "<b>Waterways</b> are the <b>cheapest</b> means of transport, most suitable for heavy and bulky goods, and fuel-efficient and environment-friendly. National Waterways include <b>NW1</b> on the <b>Ganga</b> between Allahabad and Haldia, <b>NW2</b> on the <b>Brahmaputra</b> between Sadiya and Dhubri, and <b>NW3</b>, the West Coast Canal in Kerala.",
        "About 95% of the country's trade by volume moves through the sea. India has <b>12 major ports</b> and many notified non-major ports.",
        "<b>Kandla</b> in Kachchh (now <b>Deendayal Port</b>) was the first port developed after independence, to ease the volume of trade on Mumbai port after the loss of Karachi to Pakistan. It is a <b>tidal port</b>. <b>Mumbai</b> is the biggest port with a spacious natural harbour; <b>Jawaharlal Nehru Port</b> was planned to decongest it.",
        "<b>Marmagao</b> (Goa) is the premier iron-ore exporting port; <b>New Mangalore</b> exports iron ore concentrates from Kudremukh; <b>Kochi</b> is a natural harbour at the entrance of a lagoon. On the east coast, <b>Tuticorin</b> is in the far south, <b>Chennai</b> is one of the oldest artificial ports, <b>Visakhapatnam</b> is the deepest landlocked and well-protected port, <b>Paradip</b> specialises in iron-ore exports, and <b>Kolkata</b> is an inland riverine port with <b>Haldia</b> as a subsidiary port.",
        "<b>Airways</b> are the fastest, most comfortable and prestigious mode of transport. They can cross difficult terrain like high mountains, deserts, dense forests and oceans. Air travel is especially important for the north-eastern states. <b>Pawan Hans Helicopters</b> provide services to the Oil and Natural Gas Corporation (ONGC) and in hilly areas."
      ],
      cards: [
        { t: "Ports hook", tag: "hook", b: "<p><b>“Kandla tidal first, Mumbai biggest, Marmagao ore, Vizag deepest landlocked, Kolkata riverine.”</b></p>" }
      ],
      exam: ["Why was Kandla port developed after independence?", "What are the advantages of air transport?"]
    },
    {
      id: "comm", title: "Communication", sub: "Post, telecom and mass media", icon: "📮", color: "#FF8A1F",
      quick: [
        "Communication has made the world a 'global village'. India's <b>postal network</b> is the largest in the world; it handles parcels as well as personal written communications.",
        "<b>First-class mail</b> (cards and envelopes) is airlifted between stations on land and air. <b>Second-class mail</b> includes book packets, registered newspapers and periodicals, carried by surface mail over land and water.",
        "Six mail channels speed up delivery in large towns and cities: <b>Rajdhani Channel, Metro Channel, Green Channel, Business Channel, Bulk Mail Channel and Periodical Channel</b>.",
        "India has one of the largest <b>telecom</b> networks in Asia; STD facilities and mobile networks connect villages and cities. Integrating telecom development with space technology has improved communication.",
        "<b>Mass communication</b> provides entertainment and creates awareness about national programmes and policies: radio, television, newspapers, magazines, books and films. <b>All India Radio (Akashwani)</b> broadcasts in national, regional and local languages, and <b>Doordarshan</b> is one of the largest terrestrial networks in the world."
      ],
      cards: [
        { t: "Comm hook", tag: "hook", b: "<p><b>“First class flies, second class rides; six channels speed the mail.”</b></p>" }
      ],
      exam: ["Distinguish between first-class and second-class mail.", "What is the role of mass communication?"]
    },
    {
      id: "trade", title: "International trade and tourism", sub: "Economic barometer", icon: "🌐", color: "#7B4DFF",
      quick: [
        "The exchange of goods among people, states and countries is <b>trade</b>; the market is where exchange happens. Trade between two or more countries is <b>international trade</b>, through sea, air and land routes.",
        "Advancement of international trade is an index of a country's economic prosperity; it is considered the <b>economic barometer</b> of a country. No country can survive without international trade, as resources are spatially unevenly distributed.",
        "<b>Exports and imports</b> are the components of trade. The <b>balance of trade</b> is the difference between a country's exports and imports. When exports exceed imports, it is a <b>favourable</b> balance of trade; when imports exceed exports, it is an <b>unfavourable</b> balance.",
        "India trades with all major trading blocs and geographical regions of the world. Its exports include agricultural and allied products, ores and minerals, gems and jewellery, chemicals, engineering goods and petroleum products; imports include petroleum and crude, pearls and precious stones, chemicals, coal and machinery.",
        "<b>Tourism as a trade</b>: tourism has grown in India; it promotes national integration, supports local handicrafts and cultural pursuits, helps build international understanding of our culture and heritage, and earns foreign exchange. Foreign tourists come for heritage, eco, adventure, cultural, medical and business tourism."
      ],
      cards: [
        { t: "Trade hook", tag: "hook", b: "<p><b>“Exports > imports = favourable; trade is the economy's barometer.”</b></p>" }
      ],
      exam: ["What is meant by balance of trade?", "How does tourism help the country?"]
    },
    {
      id: "why", title: "Why transport matters", sub: "Lifelines of the economy", icon: "🔗", color: "#E0457B",
      quick: [
        "Goods and services do not move from supply to demand locations on their own. The movement needs <b>transport</b>, and traders who make products available to consumers by transport.",
        "Today the world has become a large village with the help of efficient and fast-moving transport. Transport and communication are complementary to each other.",
        "Dense and efficient networks of transport are a prerequisite for local, national and global trade.",
        "India is well linked with the rest of the world despite its vast size, diversity and linguistic and socio-cultural plurality. Railways, airways, waterways, newspapers, radio, TV, cinema and the internet have contributed to its socio-economic progress.",
        "Trade from local to international levels has added vitality to its economy; together these are rightly called the <b>lifelines</b> of the national economy."
      ],
      cards: [
        { t: "Lifelines hook", tag: "hook", b: "<p><b>“Transport moves it, communication tells it, trade sells it.”</b></p>" }
      ],
      exam: ["Why are transport and communication called the lifelines of the economy?"]
    }
  ],
  flashcards: [
    { k: "Roads", c: "roads", q: "Cities linked by the Golden Quadrilateral?", a: "Delhi, Kolkata, Chennai and Mumbai." },
    { k: "Roads", c: "roads", q: "Ends of the North–South corridor?", a: "Srinagar and Kanyakumari." },
    { k: "Roads", c: "roads", q: "Ends of the East–West corridor?", a: "Silchar and Porbandar." },
    { k: "Roads", c: "roads", q: "Who implements the super highway projects?", a: "National Highway Authority of India (NHAI)." },
    { k: "Roads", c: "roads", q: "Who maintains district roads?", a: "The Zila Parishad." },
    { k: "Roads", c: "roads", q: "When was the Border Roads Organisation set up?", a: "1960." },
    { k: "Rail", c: "rail", q: "Principal mode for freight and passengers in India?", a: "Railways." },
    { k: "Pipe", c: "pipe", q: "Name of a major gas pipeline?", a: "Hazira–Vijaipur–Jagdishpur (HVJ)." },
    { k: "Water", c: "water", q: "Cheapest means of transport?", a: "Waterways." },
    { k: "Water", c: "water", q: "NW1 runs on which river, between which places?", a: "Ganga, Allahabad to Haldia." },
    { k: "Water", c: "water", q: "First port developed after independence?", a: "Kandla (Deendayal Port), a tidal port." },
    { k: "Water", c: "water", q: "Deepest landlocked and well-protected port?", a: "Visakhapatnam." },
    { k: "Water", c: "water", q: "Premier iron-ore exporting port?", a: "Marmagao (Goa)." },
    { k: "Air", c: "air", q: "Which company provides helicopter services to ONGC?", a: "Pawan Hans Helicopters." },
    { k: "Comm", c: "comm", q: "What does second-class mail include?", a: "Book packets, registered newspapers, periodicals." },
    { k: "Comm", c: "comm", q: "Name two special mail channels.", a: "Rajdhani, Metro, Green, Business, Bulk Mail, Periodical." },
    { k: "Trade", c: "trade", q: "What is a favourable balance of trade?", a: "Exports exceed imports." },
    { k: "Trade", c: "trade", q: "Why is trade called the economic barometer?", a: "Its advancement indexes a country's prosperity." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Four cities, one loop",
      text: "<p>A truck driver drives a loop of wide highways joining the country's four largest metros, ending where he began in the capital.</p>",
      qs: [
        { q: "Name the highway network and the four cities.", m: 2, type: "GQ", c: "roads", hint: "Golden.", points: [{ p: "Golden Quadrilateral Super Highways", m: 1, k: ["golden quadrilateral"] }, { p: "Delhi, Kolkata, Chennai, Mumbai", m: 1, k: ["delhi", "kolkata", "chennai", "mumbai"] }], structure: ["Name, cities."], model: "<p>The <b>Golden Quadrilateral Super Highways</b> linking <b>Delhi–Kolkata–Chennai–Mumbai–Delhi</b>.</p>" },
        { q: "Which authority implements it?", m: 1, type: "NHAI", c: "roads", hint: "National.", points: [{ p: "National Highway Authority of India", m: 1, k: ["nhai", "national highway authority"] }], structure: ["One name."], model: "<p>The <b>National Highway Authority of India (NHAI)</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "The barge",
      text: "<p>A company ships thousands of tonnes of coal by barge down the Ganga instead of by trucks, saving a lot of fuel and money.</p>",
      qs: [
        { q: "Which mode of transport is this, and give one advantage.", m: 2, type: "Waterways", c: "water", hint: "Cheapest.", points: [{ p: "Inland waterways (NW1 on the Ganga)", m: 1, k: ["waterway", "nw1", "inland"] }, { p: "Cheapest; suits heavy, bulky goods; fuel-efficient, eco-friendly", m: 1, k: ["cheap", "bulky", "heavy", "fuel", "environment"] }], structure: ["Mode, advantage."], model: "<p><b>Inland waterways</b> (National Waterway 1 on the Ganga). It is the <b>cheapest</b> means of transport, ideal for <b>heavy and bulky</b> goods, and fuel-efficient.</p>" },
        { q: "Between which places does NW1 run?", m: 1, type: "NW1", c: "water", hint: "UP to WB.", points: [{ p: "Allahabad and Haldia", m: 1, k: ["allahabad", "haldia", "prayagraj"] }], structure: ["Two places."], model: "<p>Between <b>Allahabad and Haldia</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "The new port",
      text: "<p>After 1947, India lost a major western port to Pakistan, and its biggest remaining port became overcrowded. A new port was built in Kachchh.</p>",
      qs: [
        { q: "Name the new port and explain why it was built.", m: 2, type: "Kandla", c: "water", hint: "Karachi lost.", points: [{ p: "Kandla (Deendayal Port)", m: 1, k: ["kandla", "deendayal"] }, { p: "To ease pressure on Mumbai after the loss of Karachi", m: 1, k: ["mumbai", "karachi"] }], structure: ["Name, reason."], model: "<p><b>Kandla</b> (now Deendayal Port). It was developed to <b>ease the volume of trade on Mumbai port</b> after <b>Karachi</b> went to Pakistan.</p>" },
        { q: "What kind of port is it?", m: 1, type: "Tidal", c: "water", hint: "Tides.", points: [{ p: "A tidal port", m: 1, k: ["tidal"] }], structure: ["One word."], model: "<p>A <b>tidal port</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Two letters",
      text: "<p>Ravi posts a wedding card to his aunt in another city, and a publisher posts a bundle of magazines to subscribers.</p>",
      qs: [
        { q: "Classify the two items as first- or second-class mail and say how each travels.", m: 2, type: "Mail", c: "comm", hint: "Cards vs periodicals.", points: [{ p: "Card: first-class mail, airlifted", m: 1, k: ["first", "air"] }, { p: "Magazines: second-class mail, by surface (land and water)", m: 1, k: ["second", "surface", "land"] }], structure: ["Two classes."], model: "<p>The wedding card is <b>first-class mail</b>, airlifted between stations. The magazines are <b>second-class mail</b>, carried by <b>surface mail</b> over land and water.</p>" },
        { q: "Name one special mail channel.", m: 1, type: "Channels", c: "comm", hint: "Six channels.", points: [{ p: "Rajdhani / Metro / Green / Business / Bulk Mail / Periodical Channel", m: 1, k: ["rajdhani", "metro", "green", "business", "bulk", "periodical"] }], structure: ["One name."], model: "<p>The <b>Rajdhani Channel</b> (also Metro, Green, Business, Bulk Mail, Periodical).</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "The trade report",
      text: "<p>A country's trade report shows that in one year it exported goods worth ₹500 crore and imported goods worth ₹650 crore.</p>",
      qs: [
        { q: "Calculate its balance of trade and say whether it is favourable. What does this mean?", m: 3, type: "Balance of trade", c: "trade", hint: "Exports − imports.", points: [{ p: "Balance of trade = ₹500 crore − ₹650 crore = −₹150 crore", m: 1, k: ["150", "-150", "deficit"] }, { p: "Unfavourable, because imports exceed exports", m: 1, k: ["unfavourable", "imports exceed"] }, { p: "Country spends more foreign exchange than it earns", m: 1, k: ["foreign exchange", "spend", "more"] }], structure: ["Calculation, type, meaning."], model: "<p>Balance of trade = exports − imports = ₹500 crore − ₹650 crore = <b>−₹150 crore</b>.</p><p>It is <b>unfavourable</b>, because imports exceed exports: the country spends more foreign exchange on imports than it earns from exports.</p>" }
      ]
    },
    {
      id: "c6", lvl: 3, title: "Quote the lines",
      text: "<p>A news report says: <i>\"a 6-lane highway from Silchar in Assam to Porbandar in Gujarat now carries trucks across the breadth of the country\"</i>. Another describes <i>\"a gas line from the Gujarat coast that feeds fertiliser plants and power stations in Madhya Pradesh and Uttar Pradesh\"</i>.</p>",
      qs: [
        { q: "Identify the road corridor and the pipeline. Quote the lines and give one advantage of each mode.", m: 4, type: "Identify + quote + explain", c: "roads", ans: "East–West corridor and the Hazira–Vijaipur–Jagdishpur (HVJ) gas pipeline", keys: ["east-west", "east west", "east–west"], alt: "hvj",
          hint: "Silchar to Porbandar · Hazira gas line.",
          points: [{ p: "<b>East–West corridor</b> identified, with the quote about Silchar to Porbandar", m: 1, k: ["east-west", "east west", "east–west", "corridor"] }, { p: "Advantage of roads: door-to-door service, reach rugged areas, low construction cost, feeders to other modes", m: 1, k: ["door", "cost", "terrain", "village", "feeder"] }, { p: "<b>HVJ gas pipeline</b> identified, with the quote about the Gujarat gas line", m: 1, k: ["hvj", "hazira", "vijaipur", "jagdishpur", "pipeline"] }, { p: "Advantage of pipelines: carry gas and oil continuously; avoid transshipment losses and delays; low running cost", m: 1, k: ["transshipment", "loss", "delay", "running cost", "continuous"] }],
          structure: ["Corridor: name, quote, advantage.", "Pipeline: name, quote, advantage."],
          model: "<p>(i) <b>East–West corridor</b>: <i>\"a 6-lane highway from Silchar in Assam to Porbandar in Gujarat now carries trucks across the breadth of the country\"</i>. Roads give <b>door-to-door service</b>, can cross undulating terrain, cost less to build, and act as feeders to other modes.</p><p>(ii) <b>Hazira–Vijaipur–Jagdishpur (HVJ) gas pipeline</b>: <i>\"a gas line from the Gujarat coast that feeds fertiliser plants and power stations in Madhya Pradesh and Uttar Pradesh\"</i>. Pipelines carry oil and gas continuously and <b>rule out transshipment losses and delays</b>, with low running costs after laying.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "roads", q: "The Golden Quadrilateral connects:", o: ["Delhi, Kolkata, Chennai and Mumbai", "Srinagar, Kanyakumari, Silchar and Porbandar", "Delhi, Bengaluru, Hyderabad and Pune", "Kolkata, Patna, Lucknow and Delhi"], a: 0, hint: "Four metros.", why: "<b>Delhi–Kolkata–Chennai–Mumbai</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "water", q: "The cheapest means of transport is:", o: ["Waterways", "Airways", "Roadways", "Railways"], a: 0, hint: "Barges.", why: "<b>Waterways</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "water", q: "The first port developed after independence was:", o: ["Kandla", "Mumbai", "Chennai", "Kolkata"], a: 0, hint: "Kachchh.", why: "<b>Kandla</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "roads", q: "The East–West corridor connects:", o: ["Silchar and Porbandar", "Srinagar and Kanyakumari", "Delhi and Mumbai", "Kolkata and Chennai"], a: 0, hint: "Assam to Gujarat.", why: "<b>Silchar–Porbandar</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "water", q: "The deepest landlocked and well-protected port is:", o: ["Visakhapatnam", "Paradip", "Tuticorin", "Haldia"], a: 0, hint: "Andhra Pradesh.", why: "<b>Visakhapatnam</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "comm", q: "Book packets and registered newspapers are sent as:", o: ["Second-class mail", "First-class mail", "Speed post only", "Business channel only"], a: 0, hint: "Surface.", why: "<b>Second-class mail</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "water", q: "Marmagao port is important mainly for exporting:", o: ["Iron ore", "Tea", "Jute", "Petroleum"], a: 0, hint: "Goa's mines.", why: "<b>Iron ore</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "roads", q: "District roads are constructed and maintained by the:", o: ["Zila Parishad", "NHAI", "Border Roads Organisation", "State PWD"], a: 0, hint: "District body.", why: "<b>Zila Parishad</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "roads", q: "Road transport is preferred over rail for short distances.", r: "Roads provide door-to-door service and are cheaper to build.", a: 0, hint: "Flexibility.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "trade", q: "International trade is called the economic barometer of a country.", r: "Its advancement is an index of the country's economic prosperity.", a: 0, hint: "Measure.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "water", q: "Kolkata is a seaport on the open coast.", r: "Kolkata is an inland riverine port.", a: 3, hint: "Hugli.", why: "A is false; R is true: Kolkata is an <b>inland riverine port</b>." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "rail", q: "Railways are the principal mode of transport for freight and passengers in India.", a: true, hint: "Long distances.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "pipe", q: "Pipelines can carry crude oil and natural gas.", a: true, hint: "HVJ.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "trade", q: "When imports exceed exports, the balance of trade is favourable.", a: false, hint: "More money out.", why: "False: it is <b>unfavourable</b>." },
    { id: "q15", t: "match", d: "E", m: 4, c: "water", q: "Match the port with its feature.", pairs: [["Kandla", "Tidal port, first after independence"], ["Mumbai", "Biggest port, natural harbour"], ["Visakhapatnam", "Deepest landlocked port"], ["Kolkata", "Inland riverine port"]], hint: "Ports.", why: "Standard features." },
    { id: "q16", t: "match", d: "M", m: 4, c: "roads", q: "Match the road type with who builds or maintains it.", pairs: [["National Highways / super highways", "NHAI"], ["State Highways", "State Public Works Department"], ["District Roads", "Zila Parishad"], ["Border Roads", "Border Roads Organisation"]], hint: "Agencies.", why: "Standard pairs." },
    { id: "q17", t: "match", d: "M", m: 4, c: "water", q: "Match the National Waterway with its stretch.", pairs: [["NW1", "Ganga: Allahabad–Haldia"], ["NW2", "Brahmaputra: Sadiya–Dhubri"], ["NW3", "West Coast Canal, Kerala"], ["Marmagao", "Iron-ore port, Goa"]], hint: "Waterways.", why: "Standard pairs." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "roads", q: "The North–South corridor links Srinagar with ______.", acc: ["kanyakumari"], hint: "Southern tip.", why: "<b>Kanyakumari</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "roads", q: "The Border Roads Organisation was established in ______.", acc: ["1960"], hint: "Early 1960s.", why: "<b>1960</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "air", q: "______ Helicopters provide services to ONGC and in hilly areas.", acc: ["pawan hans"], hint: "P… H…", why: "<b>Pawan Hans</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "water", q: "Haldia is a subsidiary port of ______.", acc: ["kolkata"], hint: "Riverine port.", why: "<b>Kolkata</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "trade", q: "What is the difference between a country's exports and imports called?", acc: ["balance of trade"], hint: "Balance.", why: "<b>Balance of trade</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "water", q: "Which port exports iron-ore concentrates from Kudremukh?", acc: ["new mangalore", "mangalore", "new mangaluru", "mangaluru"], hint: "Karnataka.", why: "<b>New Mangalore</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "roads", q: "Why is road transport important in India? Give three reasons.", hint: "Cost, terrain, door-to-door.", why: "", points: [{ p: "Construction cost is lower than railways", m: 1, k: ["cost", "cheap"] }, { p: "Can cross dissected and undulating terrain; reaches villages", m: 1, k: ["terrain", "village", "mountain"] }, { p: "Door-to-door service; suits short distances; feeder to other modes", m: 1, k: ["door", "short", "feeder"] }], model: "<p>(i) The <b>construction cost</b> of roads is much lower than that of railways. (ii) Roads can traverse <b>dissected and undulating terrain</b> and reach remote villages.</p><p>(iii) Roads give <b>door-to-door service</b>, suit short distances and small loads, and act as <b>feeders</b> to railways, ports and airports.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "comm", q: "Distinguish between first-class and second-class mail. Name the special mail channels.", hint: "Air vs surface; six channels.", why: "", points: [{ p: "First-class: cards and envelopes, airlifted", m: 1, k: ["first", "air", "card"] }, { p: "Second-class: book packets, registered newspapers, periodicals; surface mail", m: 1, k: ["second", "surface", "book", "periodical"] }, { p: "Rajdhani, Metro, Green, Business, Bulk Mail, Periodical channels", m: 1, k: ["rajdhani", "metro", "green", "business", "bulk"] }], model: "<p><b>First-class mail</b> — cards and envelopes — is airlifted between stations covering both land and air. <b>Second-class mail</b> — book packets, registered newspapers and periodicals — is carried by surface mail over land and water.</p><p>Six mail channels speed up delivery: <b>Rajdhani, Metro, Green, Business, Bulk Mail and Periodical</b> channels.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "water", q: "Describe any four major seaports of India and their features.", hint: "Kandla, Mumbai, Marmagao, Visakhapatnam, Kolkata.", why: "", points: [{ p: "Kandla: first post-independence port, tidal, eases Mumbai", m: 1, k: ["kandla"] }, { p: "Mumbai: biggest port with natural harbour; JNPT decongests it", m: 1, k: ["mumbai"] }, { p: "Marmagao: iron-ore exports; New Mangalore: Kudremukh ore", m: 1, k: ["marmagao", "mangalore"] }, { p: "Visakhapatnam: deepest landlocked; Kolkata: inland riverine with Haldia", m: 1, k: ["visakhapatnam", "kolkata", "paradip", "chennai"] }], model: "<p>(i) <b>Kandla</b> (Deendayal Port): first port developed after independence, a <b>tidal port</b>, to ease trade on Mumbai after Karachi went to Pakistan. (ii) <b>Mumbai</b>: the biggest port with a spacious natural harbour; Jawaharlal Nehru Port was built to decongest it.</p><p>(iii) <b>Marmagao</b> (Goa): premier iron-ore exporting port. (iv) <b>Visakhapatnam</b>: the deepest landlocked and well-protected port; <b>Kolkata</b> is an inland riverine port with Haldia as its subsidiary.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "pipe", q: "Explain four advantages of pipeline transport and name one important pipeline.", hint: "Losses, delays, slurry, cost.", why: "", points: [{ p: "Carries crude oil, petroleum products and gas to refineries, factories, power plants", m: 1, k: ["crude", "gas", "refiner"] }, { p: "Solids can be moved as slurry", m: 1, k: ["slurry"] }, { p: "Rules out transshipment losses and delays; low running cost", m: 1, k: ["transshipment", "loss", "delay", "running cost"] }, { p: "Example: HVJ gas pipeline / Upper Assam–Kanpur / Salaya–Jalandhar", m: 1, k: ["hvj", "hazira", "salaya", "kanpur", "assam"] }], model: "<p>(i) Pipelines carry <b>crude oil, petroleum products and natural gas</b> from fields to refineries, fertiliser factories and power plants. (ii) <b>Solids</b> can also be moved after converting them into <b>slurry</b>.</p><p>(iii) They <b>rule out transshipment losses and delays</b>, and running costs are low after the initial cost of laying. (iv) Example: the <b>Hazira–Vijaipur–Jagdishpur (HVJ)</b> gas pipeline; others link upper Assam to Kanpur and Salaya to Jalandhar.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "trade", q: "\"Transport, communication and trade are the lifelines of the national economy.\" Explain, with reference to roads, ports, communication and international trade.", hint: "Links, movement, information, exchange.", why: "", points: [{ p: "Transport moves goods from supply to demand areas; needed for trade", m: 1, k: ["supply", "demand", "move"] }, { p: "Roads: GQ, N–S and E–W corridors link the country", m: 1, k: ["golden quadrilateral", "corridor"] }, { p: "Ports handle most foreign trade (e.g. Kandla, Mumbai, Visakhapatnam)", m: 1, k: ["port", "kandla", "mumbai", "visakhapatnam"] }, { p: "Communication: postal network, telecom, mass media connect people", m: 1, k: ["postal", "telecom", "radio", "television", "media"] }, { p: "International trade: exports and imports; economic barometer", m: 1, k: ["barometer", "export", "import"] }, { p: "Balance of trade; tourism earns foreign exchange and promotes integration", m: 1, k: ["balance", "tourism", "foreign exchange"] }], model: "<p>Goods and services do not move on their own: <b>transport</b> carries them from supply to demand locations, and dense networks are a prerequisite for trade. <b>Roads</b> such as the <b>Golden Quadrilateral</b> and the <b>North–South and East–West corridors</b> link the country, while railways, pipelines and airways add capacity.</p><p>About 95% of India's trade by volume moves through <b>seaports</b> like Kandla, Mumbai, Marmagao, Visakhapatnam and Kolkata. <b>Communication</b> — the largest postal network, telecom, radio, TV and newspapers — spreads information and connects people across the country.</p><p><b>International trade</b> in exports and imports is the <b>economic barometer</b> of a country; a favourable <b>balance of trade</b> means exports exceed imports. <b>Tourism</b> also earns foreign exchange and promotes national integration. Together these keep the economy alive — they are its lifelines.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "water", q: "A mining company in Goa wants to ship iron ore abroad cheaply. The best port is:", o: ["Marmagao", "Kolkata", "Kandla", "Tuticorin"], a: 0, hint: "Goa.", why: "<b>Marmagao</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "air", q: "Medicines must reach a remote north-eastern hill village within hours. The most suitable mode is:", o: ["Air (helicopter)", "Inland waterway", "Pipeline", "Goods train"], a: 0, hint: "Fast, difficult terrain.", why: "<b>Airways</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "trade", passage: "In one year India's exports were lower than its imports.", q: "Its balance of trade that year was:", o: ["Unfavourable", "Favourable", "Balanced", "Zero"], a: 0, hint: "Imports larger.", why: "<b>Unfavourable</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "trade", passage: "Same year.", q: "Which of these would improve the balance of trade?", o: ["Increasing exports", "Increasing imports", "Reducing exports", "Stopping tourism"], a: 0, hint: "Earn more.", why: "<b>More exports</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "trade", passage: "Same idea.", q: "Foreign tourists visiting India add to its earnings of:", o: ["Foreign exchange", "Coal", "Land", "Taxes abroad"], a: 0, hint: "Currency.", why: "<b>Foreign exchange</b>." },
    { id: "q34", t: "st2", d: "E", m: 1, c: "roads", q: "Read the statements about roads.", s1: "The North–South corridor links Srinagar and Kanyakumari.", s2: "State Highways are built by the Border Roads Organisation.", a: 2, hint: "State PWD.", why: "Statement I is true. Statement II is false: State Highways are built by the <b>State Public Works Departments</b>." },
    { id: "q35", t: "st2", d: "M", m: 1, c: "water", q: "Read the statements about ports.", s1: "Kandla is a tidal port.", s2: "Mumbai is the biggest port with a natural harbour.", a: 0, hint: "Both west coast.", why: "Both are true." },
    { id: "q36", t: "st2", d: "C", m: 1, c: "comm", q: "Read the statements about communication.", s1: "Registered newspapers are sent as first-class mail by air.", s2: "India's postal network is among the smallest in the world.", a: 1, hint: "Second class; largest.", why: "Both are false. Newspapers go as <b>second-class</b> surface mail, and India's postal network is the <b>largest</b> in the world." },
    { id: "q37", t: "seq", d: "M", m: 1, c: "water", q: "Arrange these east-coast ports from south to north.", items: ["Tuticorin", "Chennai", "Visakhapatnam", "Paradip", "Kolkata–Haldia"], hint: "Tamil Nadu → Andhra → Odisha → Bengal.", why: "Tuticorin and Chennai (Tamil Nadu), Visakhapatnam (Andhra Pradesh), Paradip (Odisha), Kolkata–Haldia (West Bengal)." },
    { id: "q38", t: "seq", d: "C", m: 1, c: "roads", q: "Arrange the Golden Quadrilateral loop starting and ending at Delhi, going east first.", items: ["Delhi", "Kolkata", "Chennai", "Mumbai"], hint: "North → east → south → west.", why: "The loop runs Delhi → Kolkata → Chennai → Mumbai → back to Delhi." },
    { id: "q39", t: "pic", d: "E", m: 1, c: "roads", svg: `<svg viewBox="0 0 540 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A simplified diagram with four cities placed like the corners of a rough square: Delhi at the top, Kolkata on the right, Chennai at the bottom right and Mumbai on the left. A thick golden line joins them in a loop."><rect width="540" height="260" fill="#f6f8ff"/><path d="M270 40 L420 110 L360 210 L160 150 Z" stroke="#e0a800" stroke-width="7" fill="none" stroke-linejoin="round"/><g fill="#fff" stroke="#333" stroke-width="2"><circle cx="270" cy="40" r="9"/><circle cx="420" cy="110" r="9"/><circle cx="360" cy="210" r="9"/><circle cx="160" cy="150" r="9"/></g><g font-family="Arial" font-size="13" font-weight="800"><text x="290" y="36">Delhi</text><text x="436" y="114">Kolkata</text><text x="378" y="226">Chennai</text><text x="70" y="154">Mumbai</text></g></svg>`, cap: "A loop of highways", q: "What is this network of highways called?", o: ["Golden Quadrilateral", "North–South corridor", "East–West corridor", "National Waterway 1"], a: 0, hint: "Four metros, golden line.", why: "The super highway loop linking Delhi, Kolkata, Chennai and Mumbai is the <b>Golden Quadrilateral</b>." },
    { id: "q40", t: "pic", d: "M", m: 1, c: "trade", svg: `<svg viewBox="0 0 540 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A balance scale. The left pan, labelled Exports 800, sits lower than the right pan, labelled Imports 600."><rect width="540" height="230" fill="#f6f8ff"/><path d="M270 40 V190" stroke="#333" stroke-width="4" fill="none"/><path d="M230 200 H310" stroke="#333" stroke-width="6" fill="none"/><path d="M140 95 L400 55" stroke="#333" stroke-width="4" fill="none"/><path d="M140 95 L110 140 M140 95 L170 140 M400 55 L370 100 M400 55 L430 100" stroke="#333" stroke-width="2" fill="none"/><path d="M95 140 H185 L170 160 H110 Z" fill="#c8f0c0" stroke="#333" stroke-width="2"/><path d="M355 100 H445 L430 120 H370 Z" fill="#ffc0dc" stroke="#333" stroke-width="2"/><text x="140" y="185" text-anchor="middle" font-family="Arial" font-size="13" font-weight="800">Exports ₹800 cr</text><text x="400" y="145" text-anchor="middle" font-family="Arial" font-size="13" font-weight="800">Imports ₹600 cr</text></svg>`, cap: "Weighing a country's trade", q: "What kind of balance of trade does the picture show, and what is its value?", o: ["Favourable; ₹200 crore", "Unfavourable; ₹200 crore", "Favourable; ₹1,400 crore", "Balanced; zero"], a: 0, hint: "Exports − imports.", why: "Exports (₹800 crore) exceed imports (₹600 crore), so the balance is <b>favourable</b> by <b>₹200 crore</b>." },
    { id: "q41", t: "mcq", d: "M", m: 1, c: "water", q: "Which of the following are ports on the east coast of India?", list: ["Paradip", "Visakhapatnam", "Kandla", "Tuticorin"], o: ["(i), (ii) and (iv)", "(i) and (iii)", "(ii) and (iii)", "All of these"], a: 0, hint: "One is in Gujarat.", why: "Paradip, Visakhapatnam and Tuticorin are on the east coast; <b>Kandla</b> is on the west coast." },
    { id: "q42", t: "mcq", d: "C", m: 1, c: "air", q: "Which of the following is <b>NOT</b> an advantage of air transport?", o: ["It is the cheapest way to carry bulky goods", "It is the fastest mode", "It can cross mountains, deserts and oceans", "It is vital for remote north-eastern areas"], a: 0, hint: "Waterways are cheapest.", why: "Air transport is <b>costly</b>; waterways are cheapest for bulky goods." },
    { id: "q43", t: "sa4", d: "M", m: 4, any: 4, c: "trade", q: "Explain any four ways in which tourism helps India.", hint: "Integration, handicrafts, jobs, culture, foreign exchange.", why: "", points: [{ p: "Promotes national integration", m: 1, k: ["integration"] }, { p: "Supports local handicrafts and cultural pursuits", m: 1, k: ["handicraft", "cultur"] }, { p: "Provides employment", m: 1, k: ["employ", "job"] }, { p: "Earns foreign exchange", m: 1, k: ["foreign exchange"] }, { p: "Builds international understanding of culture and heritage", m: 1, k: ["international", "heritage", "understanding"] }], model: "<p>(i) Tourism <b>promotes national integration</b>. (ii) It supports <b>local handicrafts</b> and cultural pursuits.</p><p>(iii) It provides <b>employment</b> to many people in hotels, transport and guiding. (iv) It earns <b>foreign exchange</b>.</p><p>(Also: it builds international understanding of our culture and heritage.)</p>" }
  ],
  find: {
    mcq: [
      { s: "Delhi–Kolkata–Chennai–Mumbai loop.", o: ["Golden Quadrilateral", "NW1", "HVJ pipeline", "East–West corridor"], a: 0, c: "roads", d: "E", why: "<b>GQ</b>." },
      { s: "Silchar to Porbandar.", o: ["East–West corridor", "North–South corridor", "NW2", "Golden Quadrilateral"], a: 0, c: "roads", d: "M", why: "<b>E–W</b>." },
      { s: "Rural roads under a national scheme.", o: ["Pradhan Mantri Grameen Sadak Yojana", "Border Roads", "NHAI", "Metro Channel"], a: 0, c: "roads", d: "C", why: "<b>PMGSY</b>." },
      { s: "Main carrier of freight and passengers.", o: ["Railways", "Pipelines", "Airways", "Waterways"], a: 0, c: "rail", d: "E", why: "<b>Railways</b>." },
      { s: "Gas from Hazira to UP.", o: ["HVJ pipeline", "NW1", "GQ", "Rajdhani Channel"], a: 0, c: "pipe", d: "M", why: "<b>HVJ</b>." },
      { s: "Ore moved as slurry.", o: ["Pipelines", "Airways", "Roads", "Post"], a: 0, c: "pipe", d: "C", why: "<b>Pipelines</b>." },
      { s: "Barges between Allahabad and Haldia.", o: ["NW1 on the Ganga", "NW2", "NW3", "GQ"], a: 0, c: "water", d: "M", why: "<b>NW1</b>." },
      { s: "Port built to ease Mumbai after 1947.", o: ["Kandla", "Kolkata", "Chennai", "Kochi"], a: 0, c: "water", d: "E", why: "<b>Kandla</b>." },
      { s: "Deep, landlocked, well-protected.", o: ["Visakhapatnam", "Kandla", "Paradip", "Mumbai"], a: 0, c: "water", d: "C", why: "<b>Vizag</b>." },
      { s: "Helicopters for ONGC rigs.", o: ["Pawan Hans", "Air India", "NHAI", "BRO"], a: 0, c: "air", d: "M", why: "<b>Pawan Hans</b>." },
      { s: "Fastest way over mountains.", o: ["Airways", "Waterways", "Pipelines", "Rail"], a: 0, c: "air", d: "E", why: "<b>Airways</b>." },
      { s: "Cards and envelopes flown between cities.", o: ["First-class mail", "Second-class mail", "Bulk Mail", "Pipeline"], a: 0, c: "comm", d: "E", why: "<b>First-class</b>." },
      { s: "Magazines by surface post.", o: ["Second-class mail", "First-class mail", "Airways", "Rajdhani"], a: 0, c: "comm", d: "M", why: "<b>Second-class</b>." },
      { s: "Doordarshan and Akashwani.", o: ["Mass communication", "Postal service", "Pipelines", "Trade"], a: 0, c: "comm", d: "M", why: "<b>Mass media</b>." },
      { s: "Exports exceed imports.", o: ["Favourable balance of trade", "Unfavourable balance", "Tourism", "Transshipment"], a: 0, c: "trade", d: "E", why: "<b>Favourable</b>." },
      { s: "Foreign visitors buy local crafts.", o: ["Tourism as trade", "Pipeline", "Railway", "Border roads"], a: 0, c: "trade", d: "C", why: "<b>Tourism</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Golden Quadrilateral.", "Roadways and the Golden Quadrilateral", "roads"], ["HVJ.", "Pipelines", "pipe"], ["Kandla.", "Waterways and seaports", "water"], ["Pawan Hans.", "Airways", "air"], ["Rajdhani Channel.", "Communication", "comm"], ["Balance of trade.", "International trade and tourism", "trade"]] }
    ],
    wrong: [
      { stmts: ["GQ links Delhi, Kolkata, Chennai and Mumbai.", "N–S corridor: Srinagar–Kanyakumari.", "E–W corridor: Delhi–Mumbai.", "NHAI implements super highways."], a: 2, c: "roads", why: "E–W corridor runs <b>Silchar–Porbandar</b>." },
      { stmts: ["Kandla is tidal.", "Marmagao exports iron ore.", "Kolkata is on the open sea.", "Vizag is deepest landlocked."], a: 2, c: "water", why: "Kolkata is an <b>inland riverine</b> port." },
      { stmts: ["Favourable: exports > imports.", "Unfavourable: imports > exports.", "Trade is an economic barometer.", "Tourism loses foreign exchange."], a: 3, c: "trade", why: "Tourism <b>earns</b> foreign exchange." }
    ],
    para: [
      { target: "Waterways and seaports", c: "water", sents: ["A crane operator in Goa worked the night shift.", "He loaded heaps of iron ore into a ship bound for East Asia.", "The tea stall was closed.", "Gulls circled overhead."], a: 1, why: "<b>Marmagao</b>." },
      { target: "Communication", c: "comm", sents: ["The postman in Shimla started early.", "Bundles of magazines had come by surface mail, while urgent letters had been flown in.", "He wore a woollen cap.", "His bicycle bell rang."], a: 1, why: "<b>Mail classes</b>." },
      { target: "Pipelines", c: "pipe", sents: ["Engineers walked along a buried line in the fields.", "It carried natural gas from the Gujarat coast to a fertiliser plant far inland.", "The fields were green.", "A tractor passed by."], a: 1, why: "<b>Pipeline</b>." }
    ],
    explain: [
      { s: "Roads are preferred for short distances.", o: ["Door-to-door service and lower cost", "They are fastest over oceans", "They carry gas", "They never need repair"], a: 0, c: "roads", why: "<b>Door-to-door</b>." },
      { s: "Kandla was developed after 1947.", o: ["Karachi went to Pakistan; Mumbai needed relief", "It had iron ore", "It was a river port", "Tourists wanted it"], a: 0, c: "water", why: "<b>Loss of Karachi</b>." },
      { s: "Air transport matters in the north-east.", o: ["Difficult terrain makes other modes slow", "It is the cheapest", "There are no people", "Pipelines are banned"], a: 0, c: "air", why: "<b>Terrain</b>." },
      { s: "Trade is called the economic barometer.", o: ["It indexes a country's prosperity", "It measures rainfall", "It counts tourists only", "It sets tax rates"], a: 0, c: "trade", why: "<b>Prosperity index</b>." }
    ]
  },
  anims: [
    { id: "a1", t: "Lifelines", icon: "🔗", scenes: [
      { k: "title", h: "Lifelines of the economy", sub: "Transport, communication and trade", say: "Transport, communication and trade link producers and consumers; they are the lifelines of the national economy." },
      { k: "hub", h: "Modes of transport", center: "Transport", items: [{ t: "Roadways" }, { t: "Railways" }, { t: "Pipelines" }, { t: "Waterways" }, { t: "Airways" }], say: "India uses roadways, railways, pipelines, waterways and airways to move people and goods." } ] },
    { id: "a2", t: "Super highways", icon: "🛣️", scenes: [
      { k: "bullets", h: "Major road projects", items: [{ i: "🟨", t: "Golden Quadrilateral", s: "Delhi–Kolkata–Chennai–Mumbai–Delhi" }, { i: "↕️", t: "North–South corridor", s: "Srinagar–Kanyakumari" }, { i: "↔️", t: "East–West corridor", s: "Silchar–Porbandar" }, { i: "🏗️", t: "Built by NHAI" }], say: "The Golden Quadrilateral links four metros, while the North–South and East–West corridors cross the country; NHAI implements them." } ] },
    { id: "a3", t: "Ports of India", icon: "⚓", scenes: [
      { k: "compare", h: "Two coasts", left: { h: "West coast", items: ["Kandla (tidal, first after 1947)", "Mumbai (biggest), JNPT", "Marmagao (iron ore)", "New Mangalore, Kochi"] }, right: { h: "East coast", items: ["Tuticorin, Chennai", "Visakhapatnam (deepest landlocked)", "Paradip (iron ore)", "Kolkata–Haldia (riverine)"] }, say: "On the west coast are Kandla, Mumbai, Marmagao, New Mangalore and Kochi; on the east coast are Tuticorin, Chennai, Visakhapatnam, Paradip and Kolkata with Haldia." } ] },
    { id: "a4", t: "Communication", icon: "📮", scenes: [
      { k: "compare", h: "First vs second-class mail", left: { h: "First class", items: ["Cards, envelopes", "Airlifted"] }, right: { h: "Second class", items: ["Book packets, newspapers, periodicals", "Surface mail"] }, say: "First-class mail like cards and envelopes is flown; second-class mail like book packets and periodicals goes by surface." },
      { k: "bullets", h: "Mass media", items: [{ i: "📻", t: "All India Radio (Akashwani)" }, { i: "📺", t: "Doordarshan" }, { i: "📰", t: "Newspapers, magazines, films" }], say: "Radio, television, newspapers and films inform and entertain millions and create awareness of national programmes." } ] },
    { id: "a5", t: "Balance of trade", icon: "⚖️", scenes: [
      { k: "bars", h: "Example year (₹ crore)", items: [{ t: "Exports", v: 100, l: "800", c: "var(--green)" }, { t: "Imports", v: 75, l: "600", c: "var(--wrong)" }], say: "If a country exports goods worth eight hundred crore rupees and imports six hundred crore, its balance of trade is favourable by two hundred crore." },
      { k: "quote", h: "Exports > imports → favourable.<br>Imports > exports → unfavourable.", icon: "🌐", say: "When exports exceed imports, the balance of trade is favourable; when imports exceed exports, it is unfavourable." } ] }
  ]
});
