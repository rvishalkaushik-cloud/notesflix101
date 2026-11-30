/* Revision Arena · Class X SST · Geography Chapter 3 · Water Resources (rationalised syllabus). Original cases; facts checked against NCERT. */
NFArena.register({
  id: "sst10-geo3", cls: "X", subject: "Social Science (SST)", unit: "Geography · Chapter", num: "3",
  title: "Water Resources",
  tagline: "How much fresh water we really have, why it runs short, what multipurpose river projects do and why people oppose them, and how rainwater harvesting and careful use keep every drop.",
  notesLink: "../#sst10-geo3",
  concepts: {
    avail: { n: "Water on Earth and in India", s: "scarcity" },
    scarcity: { n: "Causes of water scarcity", s: "scarcity" },
    dams: { n: "Multipurpose river projects", s: "dams" },
    oppose: { n: "Problems and opposition to dams", s: "dams" },
    rwh: { n: "Traditional rainwater harvesting", s: "rwh" },
    rooftop: { n: "Rooftop harvesting and modern methods", s: "rwh" },
    save: { n: "Conservation: watershed, drip irrigation, reuse", s: "save" }
  },
  overview: {
    text: "About <b>96.5%</b> of Earth's water is in the oceans and only <b>2.5%</b> is fresh water, most of it locked in ice sheets and glaciers. India receives nearly <b>4%</b> of the world's precipitation. Water <b>scarcity</b> arises from <b>over-use</b> by a large and growing population, <b>uneven</b> rainfall, over-exploitation of groundwater and <b>pollution</b>. <b>Multipurpose river projects</b> such as <b>Bhakra Nangal</b> (Satluj–Beas) and <b>Hirakud</b> (Mahanadi) give irrigation, power and flood control — Nehru called dams the 'temples of modern India' — but they also displace people and harm rivers, leading to movements like the <b>Narmada Bachao Andolan</b>. Traditional <b>rainwater harvesting</b> — <b>guls and kuls</b>, <b>khadins and johads</b>, <b>tankas</b> — and modern steps like rooftop harvesting, <b>watershed management</b>, <b>drip irrigation</b> and reuse help conserve water.",
    points: [
      "96.5% of water is in oceans; 2.5% is fresh water.",
      "Bhakra Nangal: Satluj–Beas; Hirakud: Mahanadi; Sardar Sarovar: Narmada.",
      "Tamil Nadu: first state to make rooftop rainwater harvesting compulsory.",
      "Tankas in Rajasthan store 'palar pani' — rainwater."
    ],
    map: {
      center: "Water",
      branches: [
        { t: "Scarcity", c: ["Population", "Uneven rain", "Groundwater", "Pollution"] },
        { t: "Dams", c: ["Bhakra Nangal", "Hirakud", "Problems"] },
        { t: "Harvesting", c: ["Guls, kuls", "Khadins, johads", "Tankas, rooftops"] },
        { t: "Saving", c: ["Watershed", "Drip irrigation", "Reuse"] }
      ]
    }
  },
  sections: [
    {
      id: "scarcity", title: "Water scarcity", sub: "Why water runs short", icon: "🚱", color: "#2F6BFF",
      quick: [
        "Three-fourths of Earth's surface is covered with water, but only a small share is usable fresh water. About <b>96.5%</b> of the total water is in the oceans; only <b>2.5%</b> is fresh water, and nearly 70% of that is in ice sheets and glaciers.",
        "Fresh water comes from surface run-off and groundwater, continually renewed through the <b>hydrological cycle</b>. India receives nearly <b>4%</b> of the global precipitation.",
        "<b>Water scarcity</b> is not only about too little water: it is mostly caused by <b>over-exploitation</b>, excessive use and unequal access among social groups.",
        "A <b>large and growing population</b> needs more water for domestic use and to produce more food; irrigated agriculture is the largest user, and many farmers have <b>wells and tubewells</b> that pump out groundwater, lowering water tables.",
        "Industrialisation and urbanisation add pressure: industries need water and power (hydroelectricity), and multi-storeyed housing in cities often has its own groundwater-pumping devices.",
        "Even where water is plentiful, it may be <b>polluted</b> by domestic and industrial wastes, chemicals, pesticides and fertilisers, making it unfit for use. Rainfall is also <b>uneven</b> across seasons and regions."
      ],
      cards: [
        { t: "Scarcity hook", tag: "hook", b: "<p><b>“96.5 ocean, 2.5 fresh — more people, more pumps, more pollution.”</b></p>" }
      ],
      exam: ["Explain three reasons for water scarcity in India.", "How can a region with plenty of water still face scarcity?"]
    },
    {
      id: "dams", title: "Multipurpose river projects", sub: "Dams and their effects", icon: "🌊", color: "#12B5A6",
      quick: [
        "Dams were built in ancient times too, to impound rainwater and river water. A <b>dam</b> is a barrier across flowing water that obstructs, directs or retards the flow, often creating a <b>reservoir</b>.",
        "Today dams serve many purposes together, so river projects are called <b>multipurpose projects</b>: irrigation, electricity generation, water for domestic and industrial use, flood control, recreation, inland navigation and fish breeding.",
        "For example, in the Satluj–Beas basin, the <b>Bhakra Nangal</b> project water is used for hydel power and irrigation. In the Mahanadi basin, the <b>Hirakud</b> project combines water conservation with flood control. Other projects include <b>Sardar Sarovar</b> on the Narmada and the <b>Damodar Valley</b> Corporation.",
        "<b>Jawaharlal Nehru</b> proudly called dams the <b>'temples of modern India'</b>, since they would integrate agriculture and the village economy with industrialisation and urban growth.",
        "<b>Problems</b>: regulating and damming rivers affects their natural flow, causing poor sediment flow and excessive <b>sedimentation</b> at the reservoir bottom, rockier stream beds and poorer habitats for aquatic life. Dams also fragment rivers, making it hard for fish to migrate, and submerge vegetation and soil.",
        "Large projects cause <b>displacement</b> of local communities, who often lose land and livelihood without gaining benefits. Movements such as the <b>Narmada Bachao Andolan</b> and the Tehri Dam Andolan arose. Irrigation changed cropping patterns towards water-intensive crops, causing salinisation, and dams have sometimes caused floods, earthquakes and water-borne diseases. Sharing water has also led to <b>inter-state disputes</b>."
      ],
      cards: [
        { t: "Dam hook", tag: "hook", b: "<p><b>“Bhakra = power + irrigation, Hirakud = floods + storage; temples that also displace.”</b></p>" }
      ],
      exam: ["What are multipurpose river projects? Give two examples.", "Why have multipurpose projects faced opposition?"]
    },
    {
      id: "rwh", title: "Rainwater harvesting", sub: "Old wisdom, new uses", icon: "🌧️", color: "#FF8A1F",
      quick: [
        "Many thought multipurpose projects were not viable, so people turned to <b>rainwater harvesting</b>, which is socially, economically and environmentally viable. Ancient India had many water-harvesting structures suited to local ecology.",
        "In hilly and mountainous regions, people built diversion channels like the <b>'guls' or 'kuls'</b> of the <b>western Himalayas</b> for agriculture.",
        "<b>Rooftop rainwater harvesting</b> was commonly practised to store drinking water, particularly in <b>Rajasthan</b>. In the flood plains of <b>Bengal</b>, people developed <b>inundation channels</b> to irrigate their fields.",
        "In arid and semi-arid regions, agricultural fields were converted into rain-fed storage structures that allowed water to stand and moisten the soil, like the <b>khadins</b> in <b>Jaisalmer</b> and <b>johads</b> in other parts of Rajasthan.",
        "In semi-arid and arid Rajasthan, particularly <b>Bikaner, Phalodi and Barmer</b>, almost all houses had underground tanks or <b>tankas</b> for storing drinking water, connected to sloping roofs by pipes. Rainwater, or <b>'palar pani'</b>, is considered the purest form of natural water. Many houses built rooms next to the tankas to beat the summer heat.",
        "Today rooftop harvesting has declined in western Rajasthan as the perennial <b>Indira Gandhi Canal</b> brings water, though some houses still keep tankas because they dislike the taste of tap water."
      ],
      cards: [
        { t: "Harvest hook", tag: "hook", b: "<p><b>“Guls-kuls in hills, inundation in Bengal, khadins-johads in Rajasthan, tankas hold palar pani.”</b></p>" }
      ],
      exam: ["Describe the traditional methods of rainwater harvesting in different parts of India.", "How were tankas used in Rajasthan?"]
    },
    {
      id: "modern", title: "Modern harvesting", sub: "Rooftops and bamboo pipes", icon: "🏠", color: "#7B4DFF",
      quick: [
        "In <b>Gendathur</b>, a remote village in Mysuru, Karnataka, villagers installed <b>rooftop rainwater harvesting</b> in about 200 households; the village harvests an estimated tens of thousands of litres of water every year.",
        "<b>Tamil Nadu</b> is the <b>first state in India</b> to make rooftop rainwater harvesting structures <b>compulsory</b> for all houses across the state; there are legal provisions to punish defaulters.",
        "In <b>Shillong</b>, Meghalaya, almost every household in some localities has a rooftop rainwater harvesting structure, even though the area receives very heavy rainfall, because of water shortage.",
        "<b>Bamboo drip irrigation</b>: in <b>Meghalaya</b>, a 200-year-old system uses bamboo pipes to tap stream and spring water. About 18–20 litres of water entering the bamboo pipe is carried over hundreds of metres and finally reduced to 20–80 drops per minute at the site of the plant.",
        "Such methods show that local, low-cost technology adapted to the environment can be very effective."
      ],
      cards: [
        { t: "Modern hook", tag: "hook", b: "<p><b>“Gendathur roofs, Tamil Nadu law, Shillong roofs, Meghalaya bamboo drips.”</b></p>" }
      ],
      exam: ["How has Tamil Nadu promoted rooftop rainwater harvesting?", "Explain the bamboo drip irrigation system of Meghalaya."]
    },
    {
      id: "save", title: "Conserving water", sub: "Every drop counts", icon: "💧", color: "#E0457B",
      quick: [
        "We need to conserve water to safeguard ourselves from health hazards, to ensure food security, to continue livelihoods and productive activities, and to prevent the degradation of natural ecosystems.",
        "<b>Watershed management</b> means the efficient management and conservation of surface and groundwater resources in a drainage basin, through steps like check dams, contour bunds and afforestation, with community participation.",
        "<b>Drip and sprinkler irrigation</b> deliver water directly to plant roots or in small sprays, cutting the waste of water in flood irrigation.",
        "<b>Reuse and recycling</b>: treated waste water can be used for industry, gardening and flushing; households can reuse water from washing.",
        "Controlling <b>pollution</b> by treating domestic and industrial effluents before discharge keeps rivers and groundwater usable.",
        "Everyone can help: fix leaking taps, avoid wasting water, harvest rain from rooftops and recharge groundwater."
      ],
      cards: [
        { t: "Save hook", tag: "hook", b: "<p><b>“Watershed, drip, reuse, clean, recharge.”</b></p>" }
      ],
      exam: ["Why is it necessary to conserve water?", "Suggest four ways to conserve water in your locality."]
    }
  ],
  flashcards: [
    { k: "Scarcity", c: "avail", q: "Share of Earth's water in oceans?", a: "About 96.5%." },
    { k: "Scarcity", c: "avail", q: "Share of fresh water?", a: "About 2.5%." },
    { k: "Scarcity", c: "avail", q: "India's share of global precipitation?", a: "Nearly 4%." },
    { k: "Scarcity", c: "scarcity", q: "Largest user of water in India?", a: "Irrigated agriculture." },
    { k: "Scarcity", c: "scarcity", q: "Main cause of scarcity, per NCERT?", a: "Over-exploitation, excessive use and unequal access." },
    { k: "Dams", c: "dams", q: "Who called dams 'temples of modern India'?", a: "Jawaharlal Nehru." },
    { k: "Dams", c: "dams", q: "Bhakra Nangal is on which rivers?", a: "Satluj–Beas." },
    { k: "Dams", c: "dams", q: "Hirakud project is on which river?", a: "Mahanadi." },
    { k: "Dams", c: "oppose", q: "Movement against the Sardar Sarovar dam?", a: "Narmada Bachao Andolan." },
    { k: "Dams", c: "oppose", q: "Effect of dams on river sediment?", a: "Excessive sedimentation at the reservoir bottom; poor sediment flow." },
    { k: "Harvest", c: "rwh", q: "Diversion channels of the western Himalayas?", a: "Guls or kuls." },
    { k: "Harvest", c: "rwh", q: "Rain-fed storage fields of Jaisalmer?", a: "Khadins." },
    { k: "Harvest", c: "rwh", q: "Underground tanks of Rajasthan houses?", a: "Tankas." },
    { k: "Harvest", c: "rwh", q: "What is 'palar pani'?", a: "Rainwater, considered the purest water." },
    { k: "Harvest", c: "rwh", q: "Bengal's method of irrigating flood plains?", a: "Inundation channels." },
    { k: "Modern", c: "rooftop", q: "First state to make rooftop harvesting compulsory?", a: "Tamil Nadu." },
    { k: "Modern", c: "rooftop", q: "Where is bamboo drip irrigation practised?", a: "Meghalaya." },
    { k: "Save", c: "save", q: "What is watershed management?", a: "Efficient management of surface and groundwater in a drainage basin." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "The thirsty town",
      text: "<p>A fast-growing town has a large river nearby, yet residents line up for tanker water because factories and sewage have made the river unfit to drink.</p>",
      qs: [
        { q: "What causes water scarcity here?", m: 1, type: "Pollution", c: "scarcity", hint: "Quality.", points: [{ p: "Pollution of water by domestic and industrial waste", m: 1, k: ["pollut", "waste", "sewage", "industr"] }], structure: ["One cause."], model: "<p>The water is <b>polluted</b> by domestic and industrial waste, so it is unfit for use even though it is available.</p>" },
        { q: "Give two other causes of water scarcity.", m: 2, type: "Causes", c: "scarcity", hint: "People, pumps.", points: [{ p: "Large and growing population", m: 1, k: ["population"] }, { p: "Over-exploitation of groundwater for irrigation / industry and urbanisation", m: 1, k: ["groundwater", "irrigation", "industr", "urban", "over"] }], structure: ["Two causes."], model: "<p>A <b>large and growing population</b> needs more water, and <b>over-exploitation</b> of groundwater for irrigation, industry and urban housing lowers water tables.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "One dam, many uses",
      text: "<p>A dam on the Satluj–Beas river system supplies canal water to farms in Punjab and Haryana and runs turbines that light up towns.</p>",
      qs: [
        { q: "Name the project and the type of project it is.", m: 2, type: "Bhakra", c: "dams", hint: "Many purposes.", points: [{ p: "Bhakra Nangal", m: 1, k: ["bhakra"] }, { p: "Multipurpose river project", m: 1, k: ["multipurpose", "multi-purpose"] }], structure: ["Name, type."], model: "<p><b>Bhakra Nangal</b>, a <b>multipurpose river project</b>.</p>" },
        { q: "Name two uses of its water.", m: 1, type: "Uses", c: "dams", hint: "Farms, power.", points: [{ p: "Irrigation and hydel power", m: 1, k: ["irrigation", "power", "hydel", "electric"] }], structure: ["Two uses."], model: "<p><b>Irrigation</b> and <b>hydroelectric power</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Under the reservoir",
      text: "<p>An old farmer recalls that his village, fields and the forest nearby went under water when a big dam was built. His family was moved to a new place with little land.</p>",
      qs: [
        { q: "Give three problems caused by large dams.", m: 3, type: "Problems", c: "oppose", hint: "People, rivers, land.", points: [{ p: "Displacement of local communities; loss of land and livelihood", m: 1, k: ["displace", "livelihood"] }, { p: "Submergence of vegetation and soil; river fragmentation hurts aquatic life", m: 1, k: ["submerge", "fragment", "aquatic", "fish"] }, { p: "Sedimentation; salinisation; floods, earthquakes, water-borne diseases", m: 1, k: ["sediment", "salin", "flood", "earthquake", "disease"] }], structure: ["Three problems."], model: "<p>(i) <b>Displacement</b> of local communities who lose land and livelihood. (ii) <b>Submergence</b> of forests, soil and vegetation, and <b>fragmentation</b> of rivers that hurts fish and aquatic life.</p><p>(iii) Excessive <b>sedimentation</b> in reservoirs, <b>salinisation</b> from over-irrigation, and sometimes floods, earthquakes and water-borne diseases.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "The underground tank",
      text: "<p>A house in Barmer, Rajasthan, has a large tank under its courtyard. Pipes from the sloping roof carry rainwater into it, and the room beside it stays cool in summer.</p>",
      qs: [
        { q: "What is the tank called, and what is the stored water called?", m: 2, type: "Tanka", c: "rwh", hint: "Palar.", points: [{ p: "Tanka", m: 1, k: ["tanka"] }, { p: "Palar pani (rainwater)", m: 1, k: ["palar"] }], structure: ["Two names."], model: "<p>The tank is a <b>tanka</b>, and the stored rainwater is called <b>palar pani</b>, considered the purest form of natural water.</p>" },
        { q: "Why has this practice declined in western Rajasthan?", m: 1, type: "Decline", c: "rwh", hint: "A canal.", points: [{ p: "Perennial Indira Gandhi Canal brings water", m: 1, k: ["indira gandhi canal", "canal"] }], structure: ["One line."], model: "<p>The perennial <b>Indira Gandhi Canal</b> now supplies water.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Drops through bamboo",
      text: "<p>On a hill farm in north-east India, farmers lead spring water through long bamboo pipes, branch by branch, until only a few drops a minute fall at the roots of each betel plant.</p>",
      qs: [
        { q: "Identify the system and the state, and explain how it saves water.", m: 3, type: "Bamboo drip", c: "rooftop", hint: "200 years old.", points: [{ p: "Bamboo drip irrigation", m: 1, k: ["bamboo drip", "bamboo"] }, { p: "Meghalaya", m: 1, k: ["meghalaya"] }, { p: "18–20 litres carried over long distances, reduced to 20–80 drops per minute at the plant", m: 1, k: ["drop", "litre", "reduce", "root"] }], structure: ["Name, state, working."], model: "<p><b>Bamboo drip irrigation</b> of <b>Meghalaya</b>, about 200 years old. About 18–20 litres of stream or spring water enter the bamboo pipe, are carried over hundreds of metres, and are finally reduced to <b>20–80 drops per minute</b> at the plant, so very little water is wasted.</p>" }
      ]
    },
    {
      id: "c6", lvl: 3, title: "Quote the lines",
      text: "<p>A news report says: <i>\"the state law requires every house to build a structure on its roof to collect rain, and fines those who do not\"</i>. Another report from Jaisalmer describes <i>\"fields where rainwater is allowed to stand for weeks, soaking the soil before the crop is sown\"</i>.</p>",
      qs: [
        { q: "Identify the state in the first report and the method in the second. Quote the lines and explain each.", m: 4, type: "Identify + quote + explain", c: "rooftop", ans: "Tamil Nadu's compulsory rooftop rainwater harvesting and khadins", keys: ["tamil nadu", "rooftop"], alt: "khadin",
          hint: "Compulsory rooftop law · standing rainwater in fields.",
          points: [{ p: "<b>Tamil Nadu</b> / compulsory <b>rooftop rainwater harvesting</b> identified, with the quote about the state law", m: 1, k: ["tamil nadu", "rooftop"] }, { p: "Explanation: first state to make it compulsory for all houses; defaulters punished; recharges groundwater", m: 1, k: ["first", "compulsory", "punish", "recharge"] }, { p: "<b>Khadins</b> identified, with the quote about standing rainwater in Jaisalmer fields", m: 1, k: ["khadin"] }, { p: "Explanation: fields turned into rain-fed storage; water moistens soil in arid areas", m: 1, k: ["moist", "storage", "arid", "soil"] }],
          structure: ["Report 1: name, quote, explanation.", "Report 2: name, quote, explanation."],
          model: "<p>(i) <b>Tamil Nadu — compulsory rooftop rainwater harvesting</b>: <i>\"the state law requires every house to build a structure on its roof to collect rain, and fines those who do not\"</i>. Tamil Nadu is the first state to make rooftop harvesting compulsory for all houses, with legal provisions to punish defaulters; it helps recharge groundwater.</p><p>(ii) <b>Khadins</b>: <i>\"fields where rainwater is allowed to stand for weeks, soaking the soil before the crop is sown\"</i>. In Jaisalmer, fields are converted into rain-fed storage structures so the water moistens the soil for farming in an arid region (johads elsewhere in Rajasthan work similarly).</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "dams", q: "Dams were called 'temples of modern India' by:", o: ["Jawaharlal Nehru", "Mahatma Gandhi", "Sardar Patel", "B.R. Ambedkar"], a: 0, hint: "First Prime Minister.", why: "<b>Nehru</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "rwh", q: "Underground tanks for storing rainwater in Rajasthan are called:", o: ["Tankas", "Kuls", "Khadins", "Johads"], a: 0, hint: "Under the house.", why: "<b>Tankas</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "rooftop", q: "The first state to make rooftop rainwater harvesting compulsory for all houses is:", o: ["Tamil Nadu", "Rajasthan", "Kerala", "Meghalaya"], a: 0, hint: "South.", why: "<b>Tamil Nadu</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "dams", q: "The Hirakud project is built on the river:", o: ["Mahanadi", "Satluj", "Narmada", "Damodar"], a: 0, hint: "Odisha.", why: "<b>Mahanadi</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "rwh", q: "'Guls' or 'kuls' are diversion channels found in:", o: ["The western Himalayas", "Bengal", "Jaisalmer", "Shillong"], a: 0, hint: "Hills.", why: "<b>Western Himalayas</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "oppose", q: "The Narmada Bachao Andolan opposed the:", o: ["Sardar Sarovar Dam", "Bhakra Nangal Dam", "Hirakud Dam", "Tehri Dam"], a: 0, hint: "Narmada.", why: "<b>Sardar Sarovar</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "avail", q: "What share of Earth's total water is fresh water?", o: ["About 2.5%", "About 25%", "About 50%", "About 96.5%"], a: 0, hint: "Very small.", why: "<b>About 2.5%</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "rooftop", q: "In Meghalaya's bamboo drip system, water reaches the plant at about:", o: ["20–80 drops per minute", "18–20 litres per minute", "200 litres per hour", "1 litre per second"], a: 0, hint: "Drops.", why: "<b>20–80 drops a minute</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "scarcity", q: "Water scarcity can occur even in areas with sufficient water.", r: "Water may be polluted by domestic and industrial waste.", a: 0, hint: "Quality.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "oppose", q: "Large dams have faced opposition from local communities.", r: "Dams often displace people from their land and livelihood.", a: 0, hint: "Displacement.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "rwh", q: "Rooftop harvesting is declining in western Rajasthan.", r: "Rainfall in western Rajasthan has increased greatly.", a: 2, hint: "A canal.", why: "A is true; R is false: the <b>Indira Gandhi Canal</b> now brings water." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "dams", q: "Bhakra Nangal water is used for both hydel power and irrigation.", a: true, hint: "Multipurpose.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "rwh", q: "Khadins are rain-fed storage fields in Jaisalmer.", a: true, hint: "Rajasthan.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "avail", q: "Most of Earth's fresh water is in rivers and lakes.", a: false, hint: "Ice.", why: "False: most fresh water is in <b>ice sheets and glaciers</b>." },
    { id: "q15", t: "match", d: "E", m: 4, c: "rwh", q: "Match the method with its region.", pairs: [["Guls and kuls", "Western Himalayas"], ["Inundation channels", "Bengal flood plains"], ["Khadins", "Jaisalmer"], ["Bamboo drip irrigation", "Meghalaya"]], hint: "Regions.", why: "Standard pairs." },
    { id: "q16", t: "match", d: "M", m: 4, c: "dams", q: "Match the project with its river.", pairs: [["Bhakra Nangal", "Satluj–Beas"], ["Hirakud", "Mahanadi"], ["Sardar Sarovar", "Narmada"], ["Damodar Valley", "Damodar"]], hint: "Rivers.", why: "Standard pairs." },
    { id: "q17", t: "match", d: "M", m: 4, c: "oppose", q: "Match the problem of dams with its effect.", pairs: [["Sedimentation", "Silt settles at the reservoir bottom"], ["Fragmentation", "Fish cannot migrate"], ["Displacement", "Villagers lose land and livelihood"], ["Over-irrigation", "Salinisation of soil"]], hint: "Effects.", why: "Standard effects." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "avail", q: "About ______% of Earth's water is in the oceans.", acc: ["96.5"], hint: "Almost all.", why: "<b>96.5%</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "avail", q: "India receives nearly ______% of the world's precipitation.", acc: ["4", "four"], hint: "Small share.", why: "<b>4%</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "rwh", q: "In Rajasthan, rainwater is called '______ pani'.", acc: ["palar"], hint: "Purest.", why: "<b>Palar</b> pani." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "rwh", q: "The perennial ______ Canal has reduced the need for tankas in western Rajasthan.", acc: ["indira gandhi"], hint: "Named after a PM.", why: "<b>Indira Gandhi</b> Canal." },
    { id: "q22", t: "short", d: "E", m: 1, c: "rwh", q: "Name the rain-fed storage structures found in Rajasthan other than khadins.", acc: ["johads", "johad"], hint: "J…", why: "<b>Johads</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "rooftop", q: "Name the city in Meghalaya where most houses harvest rooftop rain despite heavy rainfall.", acc: ["shillong"], hint: "Capital.", why: "<b>Shillong</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "dams", q: "What are multipurpose river projects? Give their uses.", hint: "Many purposes.", why: "", points: [{ p: "Dams serving many purposes together", m: 1, k: ["many purposes", "multipurpose", "several"] }, { p: "Irrigation, electricity, domestic and industrial water supply", m: 1, k: ["irrigation", "electric", "power", "industr"] }, { p: "Flood control, recreation, inland navigation, fish breeding", m: 1, k: ["flood", "navigation", "fish", "recreation"] }], model: "<p>River projects in which a dam is used for <b>several purposes together</b> are called multipurpose projects, e.g. Bhakra Nangal and Hirakud.</p><p>They provide <b>irrigation</b>, <b>electricity</b>, and water for domestic and industrial use; they also help in <b>flood control</b>, recreation, <b>inland navigation</b> and fish breeding.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "rwh", q: "Describe how tankas were used in Rajasthan.", hint: "Roof, pipe, palar pani.", why: "", points: [{ p: "Underground tanks in houses of Bikaner, Phalodi, Barmer", m: 1, k: ["underground", "bikaner", "phalodi", "barmer"] }, { p: "Connected to sloping roofs by pipes; first rain not collected to clean roofs", m: 1, k: ["roof", "pipe"] }, { p: "Stored palar pani for drinking until the next rains; rooms beside kept cool", m: 1, k: ["palar", "drinking", "cool"] }], model: "<p>In <b>Bikaner, Phalodi and Barmer</b>, almost every house had an <b>underground tank (tanka)</b> for drinking water, built inside the main house or courtyard.</p><p>It was connected to the <b>sloping roof by a pipe</b>; rain on the roof flowed into it (the first spell was usually let out to clean the roof). The stored <b>palar pani</b> lasted till the next rains, and rooms built beside the tanka stayed <b>cool</b> in summer.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "scarcity", q: "Explain four causes of water scarcity in India.", hint: "Population, irrigation, industry, pollution.", why: "", points: [{ p: "Large and growing population needs more water and food", m: 1, k: ["population"] }, { p: "Irrigated agriculture; over-exploitation of groundwater by wells and tubewells", m: 1, k: ["irrigat", "groundwater", "tubewell"] }, { p: "Industrialisation and urbanisation: industries, power, city housing", m: 1, k: ["industr", "urban"] }, { p: "Pollution of water; uneven rainfall", m: 1, k: ["pollut", "uneven"] }], model: "<p>(i) A <b>large and growing population</b> needs more water for domestic use and to grow more food. (ii) <b>Irrigated agriculture</b> uses the most water; wells and tubewells <b>over-exploit groundwater</b>, lowering water tables.</p><p>(iii) <b>Industrialisation and urbanisation</b> increase demand for water and hydel power, and city housing pumps groundwater. (iv) <b>Pollution</b> makes available water unfit for use, and rainfall is <b>uneven</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "oppose", q: "Why are multipurpose river projects being opposed? Give four reasons.", hint: "Rivers, people, land, disputes.", why: "", points: [{ p: "Affect natural flow; sedimentation; poor habitats for aquatic life", m: 1, k: ["flow", "sediment", "aquatic"] }, { p: "Fragment rivers; submerge vegetation and soil", m: 1, k: ["fragment", "submerge"] }, { p: "Displace local communities who rarely benefit", m: 1, k: ["displace", "communit"] }, { p: "Salinisation, floods, earthquakes, diseases; inter-state disputes", m: 1, k: ["salin", "flood", "earthquake", "dispute"] }], model: "<p>(i) Damming rivers affects their <b>natural flow</b>, causing excessive <b>sedimentation</b> and poorer habitats for aquatic life. (ii) Dams <b>fragment</b> rivers, blocking fish migration, and <b>submerge</b> forests and soil.</p><p>(iii) Large projects <b>displace</b> local communities, who often lose land and livelihood without benefits (Narmada Bachao Andolan). (iv) They have caused <b>salinisation</b>, floods, earthquakes and water-borne diseases, and sharing water has caused <b>inter-state disputes</b>.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "rwh", q: "\"Rainwater harvesting is a viable alternative to large dams.\" Explain with traditional and modern examples from different parts of India.", hint: "Hills, plains, deserts, roofs, bamboo.", why: "", points: [{ p: "Viable: socially, economically, environmentally", m: 1, k: ["viable", "econom", "environment"] }, { p: "Guls and kuls in the western Himalayas", m: 1, k: ["guls", "kuls"] }, { p: "Inundation channels in Bengal", m: 1, k: ["inundation"] }, { p: "Khadins and johads in Rajasthan; tankas with palar pani", m: 1, k: ["khadin", "johad", "tanka"] }, { p: "Rooftop harvesting: Tamil Nadu law, Gendathur, Shillong", m: 1, k: ["tamil nadu", "gendathur", "shillong", "rooftop"] }, { p: "Bamboo drip irrigation in Meghalaya", m: 1, k: ["bamboo"] }], model: "<p>Rainwater harvesting is <b>socially, economically and environmentally viable</b>, needs little money, does not displace people and suits local ecology.</p><p><b>Traditional methods</b>: <b>guls and kuls</b> divert water in the western Himalayas; <b>inundation channels</b> irrigate Bengal's flood plains; <b>khadins</b> in Jaisalmer and <b>johads</b> in Rajasthan let rainwater stand and moisten fields; <b>tankas</b> in Bikaner, Phalodi and Barmer store <b>palar pani</b> for drinking.</p><p><b>Modern examples</b>: <b>Tamil Nadu</b> made rooftop harvesting compulsory for all houses; villagers of <b>Gendathur</b> (Karnataka) harvest rain from about 200 roofs; most houses in parts of <b>Shillong</b> harvest rain. <b>Bamboo drip irrigation</b> in Meghalaya carries spring water efficiently to plants.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "rooftop", q: "A city council wants every new house to collect rain from its roof and fine those who do not. Which state's example is it following?", o: ["Tamil Nadu", "Punjab", "Bihar", "Goa"], a: 0, hint: "First to make it compulsory.", why: "<b>Tamil Nadu</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "save", q: "A farmer wants to water fruit trees with very little wastage. The most suitable method is:", o: ["Drip irrigation", "Flood irrigation", "Inundation channels", "Open canals"], a: 0, hint: "Drops at the roots.", why: "<b>Drip irrigation</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "oppose", passage: "Tribal families in the Narmada valley protest that a big dam will submerge their villages and forests.", q: "Their movement is the:", o: ["Narmada Bachao Andolan", "Chipko movement", "Beej Bachao Andolan", "Tebhaga movement"], a: 0, hint: "Save Narmada.", why: "<b>Narmada Bachao Andolan</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "oppose", passage: "Same movement.", q: "Their main grievance is:", o: ["Displacement without fair benefits", "Too little electricity", "Lack of tourism", "Too many fish"], a: 0, hint: "Losing homes.", why: "<b>Displacement</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "oppose", passage: "Same idea.", q: "Which environmental problem of dams also concerns ecologists?", o: ["Fragmentation of rivers and loss of aquatic habitat", "More rainfall", "Cooler summers", "More forests"], a: 0, hint: "Fish.", why: "<b>Fragmentation</b>." },
    { id: "q34", t: "st2", d: "E", m: 1, c: "dams", q: "Read the statements about river projects.", s1: "The Hirakud project combines water conservation with flood control.", s2: "Bhakra Nangal is on the Mahanadi.", a: 2, hint: "Satluj–Beas.", why: "Statement I is true. Statement II is false: Bhakra Nangal is in the <b>Satluj–Beas</b> basin." },
    { id: "q35", t: "st2", d: "M", m: 1, c: "rooftop", q: "Read the statements about rooftop harvesting.", s1: "Tamil Nadu has made rooftop rainwater harvesting compulsory for all houses.", s2: "In Shillong, many households harvest rooftop rain despite heavy rainfall.", a: 0, hint: "Both examples.", why: "Both are true." },
    { id: "q36", t: "st2", d: "C", m: 1, c: "avail", q: "Read the statements about water on Earth.", s1: "About 2.5% of Earth's water is in the oceans.", s2: "Most fresh water is found in rivers.", a: 1, hint: "96.5%; ice.", why: "Both are false. About <b>96.5%</b> is in the oceans; most fresh water is in <b>ice sheets and glaciers</b>." },
    { id: "q37", t: "seq", d: "M", m: 1, c: "rwh", q: "Arrange the working of a tanka in the correct order.", items: ["Rain falls on the sloping roof", "Water flows down a pipe", "Water collects in the underground tank", "Stored palar pani is drawn for drinking in summer"], hint: "Roof → pipe → tank → use.", why: "Rain is led from the roof through a pipe into the tanka and used through the dry months." },
    { id: "q38", t: "seq", d: "C", m: 1, c: "rooftop", q: "Arrange the stages of Meghalaya's bamboo drip system in order.", items: ["Water is tapped from a stream or spring", "Bamboo pipes carry it over hundreds of metres", "Smaller channels divert water to plots", "Water reaches the plant at 20–80 drops per minute"], hint: "Source → pipes → channels → drops.", why: "Water from a stream or spring is carried by bamboo pipes, divided into smaller channels and finally dripped at the roots." },
    { id: "q39", t: "pic", d: "E", m: 1, c: "rooftop", svg: `<svg viewBox="0 0 540 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rain falls on a house roof. A gutter and pipe carry the water down into a tank under the ground beside the house."><rect width="540" height="240" fill="#f6f8ff"/><g stroke="#7cc6ff" stroke-width="3" fill="none"><path d="M140 10 L130 35 M190 10 L180 35 M240 10 L230 35 M290 10 L280 35 M340 10 L330 35"/></g><path d="M110 100 L235 45 L360 100 Z" fill="#ffc0dc" stroke="#333" stroke-width="2"/><rect x="130" y="100" width="210" height="100" fill="#fff" stroke="#333" stroke-width="2"/><rect x="215" y="140" width="40" height="60" fill="#ffd84d" stroke="#333" stroke-width="2"/><path d="M360 100 H385 V215" stroke="#555" stroke-width="6" fill="none"/><rect x="370" y="200" width="140" height="34" rx="4" fill="#bfe8ff" stroke="#333" stroke-width="2"/><text x="440" y="222" text-anchor="middle" font-family="Arial" font-size="12" font-weight="800">Underground tank</text><path d="M20 200 H530" stroke="#8a5a2b" stroke-width="2" fill="none"/><text x="235" y="230" text-anchor="middle" font-family="Arial" font-size="12" font-weight="700">House</text></svg>`, cap: "Catching the rain", q: "Which method of water conservation does the picture show?", o: ["Rooftop rainwater harvesting", "Inundation channels", "Drip irrigation", "Multipurpose project"], a: 0, hint: "Roof → pipe → tank.", why: "Rain from the roof is piped into an underground tank: <b>rooftop rainwater harvesting</b>." },
    { id: "q40", t: "pic", d: "M", m: 1, c: "dams", svg: `<svg viewBox="0 0 540 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A dam across a river holds back a reservoir. From the dam, one line leads to a power station with a lightning sign, and canals lead to green fields."><rect width="540" height="240" fill="#f6f8ff"/><path d="M20 60 H200 V180 H20 Z" fill="#7cc6ff" stroke="#333" stroke-width="2"/><text x="110" y="125" text-anchor="middle" font-family="Arial" font-size="13" font-weight="800">Reservoir</text><rect x="200" y="50" width="30" height="140" fill="#999" stroke="#333" stroke-width="2"/><text x="215" y="210" text-anchor="middle" font-family="Arial" font-size="12" font-weight="700">Dam</text><path d="M230 90 H300" stroke="#333" stroke-width="2.5" fill="none"/><path d="M290 82 L300 90 L290 98" stroke="#333" stroke-width="2.5" fill="none"/><rect x="305" y="60" width="110" height="56" rx="8" fill="#ffd84d" stroke="#333" stroke-width="2"/><text x="360" y="84" text-anchor="middle" font-family="Arial" font-size="12" font-weight="800">Power station</text><text x="360" y="104" text-anchor="middle" font-family="Arial" font-size="16">⚡</text><path d="M230 160 H300" stroke="#7cc6ff" stroke-width="6" fill="none"/><rect x="305" y="140" width="110" height="50" rx="8" fill="#c8f0c0" stroke="#333" stroke-width="2"/><text x="360" y="170" text-anchor="middle" font-family="Arial" font-size="12" font-weight="800">Farm canals</text><text x="495" y="125" text-anchor="middle" font-family="Arial" font-size="12">+ flood</text><text x="495" y="141" text-anchor="middle" font-family="Arial" font-size="12">control</text></svg>`, cap: "One dam, many jobs", q: "What kind of project does the picture show?", o: ["Multipurpose river project", "Rooftop harvesting", "Watershed check dam only", "Inundation channel"], a: 0, hint: "Power, irrigation, floods.", why: "A dam giving electricity, irrigation and flood control together is a <b>multipurpose river project</b>." },
    { id: "q41", t: "mcq", d: "M", m: 1, c: "rwh", q: "Which of the following are traditional rainwater harvesting methods of Rajasthan?", list: ["Khadins", "Johads", "Guls", "Tankas"], o: ["(i), (ii) and (iv)", "(i) and (iii)", "(ii) and (iii)", "All of these"], a: 0, hint: "One belongs to the Himalayas.", why: "Khadins, johads and tankas are from Rajasthan; <b>guls</b> are in the western Himalayas." },
    { id: "q42", t: "mcq", d: "C", m: 1, c: "dams", q: "Which of the following is <b>NOT</b> a purpose of multipurpose river projects?", o: ["Increasing groundwater pollution", "Irrigation", "Generating electricity", "Flood control"], a: 0, hint: "One is a problem, not a purpose.", why: "Irrigation, electricity and flood control are purposes; <b>pollution</b> is not." },
    { id: "q43", t: "sa4", d: "M", m: 4, any: 4, c: "save", q: "Suggest any four ways to conserve water.", hint: "Harvest, drip, watershed, reuse, pollution, leaks.", why: "", points: [{ p: "Rainwater harvesting (rooftop, recharge pits)", m: 1, k: ["harvest", "rooftop", "recharge"] }, { p: "Drip and sprinkler irrigation", m: 1, k: ["drip", "sprinkler"] }, { p: "Watershed management: check dams, bunds, afforestation", m: 1, k: ["watershed", "check dam", "bund"] }, { p: "Reuse and recycling of treated waste water", m: 1, k: ["reuse", "recycl"] }, { p: "Treating effluents to prevent pollution", m: 1, k: ["pollut", "effluent", "treat"] }, { p: "Avoid waste: fix leaks, careful household use", m: 1, k: ["leak", "waste", "tap"] }], model: "<p>(i) <b>Rainwater harvesting</b> from rooftops and recharge pits. (ii) <b>Drip and sprinkler irrigation</b> to cut wastage on farms.</p><p>(iii) <b>Watershed management</b> with check dams, bunds and afforestation. (iv) <b>Reuse and recycling</b> of treated waste water for gardens, industry and flushing.</p><p>(Also: treat effluents to prevent pollution; fix leaking taps and avoid waste.)</p>" }
  ],
  find: {
    mcq: [
      { s: "Only 2.5% of all water is fresh.", o: ["Water on Earth", "Dams", "Tankas", "Watershed"], a: 0, c: "avail", d: "E", why: "<b>Availability</b>." },
      { s: "Tubewells lower the water table.", o: ["Over-exploitation (scarcity)", "Inundation channels", "Khadins", "Hirakud"], a: 0, c: "scarcity", d: "E", why: "<b>Scarcity</b>." },
      { s: "River full of factory waste.", o: ["Scarcity due to pollution", "Multipurpose project", "Bamboo drip", "Johad"], a: 0, c: "scarcity", d: "M", why: "<b>Pollution</b>." },
      { s: "One dam gives power, irrigation and flood control.", o: ["Multipurpose project", "Tanka", "Kul", "Watershed"], a: 0, c: "dams", d: "E", why: "<b>Multipurpose</b>." },
      { s: "Temples of modern India.", o: ["Nehru on dams", "Gandhi on villages", "Chipko", "Tamil Nadu law"], a: 0, c: "dams", d: "M", why: "<b>Nehru</b>." },
      { s: "Mahanadi project for floods and storage.", o: ["Hirakud", "Bhakra Nangal", "Sardar Sarovar", "Tehri"], a: 0, c: "dams", d: "C", why: "<b>Hirakud</b>." },
      { s: "Villages submerged, families moved.", o: ["Displacement by dams", "Rooftop harvesting", "Drip irrigation", "Kuls"], a: 0, c: "oppose", d: "E", why: "<b>Displacement</b>." },
      { s: "Silt piles up behind the wall.", o: ["Sedimentation", "Recharge", "Palar pani", "Inundation"], a: 0, c: "oppose", d: "C", why: "<b>Sedimentation</b>." },
      { s: "Channels divert hill streams to fields.", o: ["Guls and kuls", "Tankas", "Khadins", "Hirakud"], a: 0, c: "rwh", d: "M", why: "<b>Guls/kuls</b>." },
      { s: "Bengal floodwater led into fields.", o: ["Inundation channels", "Johads", "Tankas", "Bamboo drip"], a: 0, c: "rwh", d: "M", why: "<b>Inundation</b>." },
      { s: "Jaisalmer fields hold standing rainwater.", o: ["Khadins", "Kuls", "Rooftop pipes", "Reservoirs"], a: 0, c: "rwh", d: "E", why: "<b>Khadins</b>." },
      { s: "Barmer houses with tanks under the courtyard.", o: ["Tankas", "Johads", "Check dams", "Inundation channels"], a: 0, c: "rwh", d: "M", why: "<b>Tankas</b>." },
      { s: "Every house must catch roof rain by law.", o: ["Tamil Nadu's rooftop law", "Hirakud", "Guls", "Narmada"], a: 0, c: "rooftop", d: "E", why: "<b>Tamil Nadu</b>." },
      { s: "Spring water dripped through bamboo.", o: ["Meghalaya's bamboo drip", "Khadins", "Bhakra canals", "Tankas"], a: 0, c: "rooftop", d: "C", why: "<b>Bamboo drip</b>." },
      { s: "Check dams and bunds across a whole basin.", o: ["Watershed management", "Rooftop harvesting", "Sedimentation", "Displacement"], a: 0, c: "save", d: "M", why: "<b>Watershed</b>." },
      { s: "Washing water reused in the garden.", o: ["Reuse of water", "Inundation", "Displacement", "Kuls"], a: 0, c: "save", d: "C", why: "<b>Reuse</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["2.5% fresh.", "Water on Earth and in India", "avail"], ["Tubewells everywhere.", "Causes of water scarcity", "scarcity"], ["Bhakra Nangal.", "Multipurpose river projects", "dams"], ["Narmada Bachao Andolan.", "Problems and opposition to dams", "oppose"], ["Palar pani.", "Traditional rainwater harvesting", "rwh"], ["Drip irrigation.", "Conservation: watershed, drip irrigation, reuse", "save"]] }
    ],
    wrong: [
      { stmts: ["Bhakra Nangal is on the Satluj–Beas.", "Hirakud is on the Mahanadi.", "Sardar Sarovar is on the Ganga.", "Nehru praised dams."], a: 2, c: "dams", why: "Sardar Sarovar is on the <b>Narmada</b>." },
      { stmts: ["Guls are in the western Himalayas.", "Khadins are in Jaisalmer.", "Tankas are in Bengal.", "Inundation channels are in Bengal."], a: 2, c: "rwh", why: "Tankas are in <b>Rajasthan</b>." },
      { stmts: ["Tamil Nadu made rooftop harvesting compulsory.", "Shillong houses harvest rain.", "Meghalaya uses bamboo drips.", "Dams never cause displacement."], a: 3, c: "oppose", why: "Dams often <b>displace</b> people." }
    ],
    para: [
      { target: "Problems and opposition to dams", c: "oppose", sents: ["An old fisherman sat by the river.", "Since the dam was built upstream, the fish no longer swam up to breed.", "His net was torn.", "The sky was cloudy."], a: 1, why: "<b>Fragmentation</b>." },
      { target: "Traditional rainwater harvesting", c: "rwh", sents: ["A grandmother in Phalodi cleaned her courtyard.", "She checked the pipe from the roof to the underground tank before the monsoon.", "She wore silver anklets.", "A camel passed by."], a: 1, why: "<b>Tanka</b>." },
      { target: "Causes of water scarcity", c: "scarcity", sents: ["A farmer switched on his pump at night.", "His well had to go deeper every year as the water table kept falling.", "Crickets chirped.", "His dog slept."], a: 1, why: "<b>Over-exploitation</b>." }
    ],
    explain: [
      { s: "Scarcity exists even near rivers.", o: ["Water is polluted or over-used", "Rivers are always dry", "Rain never falls", "Dams store all water"], a: 0, c: "scarcity", why: "<b>Pollution / over-use</b>." },
      { s: "People oppose big dams.", o: ["Displacement and ecological damage", "Dams give too much water", "Dams are cheap", "Dams increase forests"], a: 0, c: "oppose", why: "<b>Displacement</b>." },
      { s: "Tankas are fewer in western Rajasthan now.", o: ["The Indira Gandhi Canal brings water", "It rains every day", "Tankas were banned", "Houses have no roofs"], a: 0, c: "rwh", why: "<b>Canal</b>." },
      { s: "Drip irrigation saves water.", o: ["Water goes straight to roots in small amounts", "It floods the field", "It needs no water", "It uses sea water"], a: 0, c: "save", why: "<b>Direct to roots</b>." }
    ]
  },
  anims: [
    { id: "a1", t: "How much water do we have?", icon: "🌍", scenes: [
      { k: "title", h: "Water resources", sub: "Plenty of water, little to use", say: "Three-fourths of the Earth is covered with water, yet only a tiny share is fresh water we can use." },
      { k: "bars", h: "Earth's water", items: [{ t: "Oceans", v: 100, l: "96.5%", c: "var(--cyan)" }, { t: "Fresh water", v: 3, l: "2.5% (mostly ice)", c: "var(--green)" }], say: "About ninety-six and a half percent of the water is in the oceans; only about two and a half percent is fresh, and most of that is frozen in ice sheets and glaciers." } ] },
    { id: "a2", t: "Why water runs short", icon: "🚱", scenes: [
      { k: "hub", h: "Causes of scarcity", center: "Scarcity", items: [{ t: "Growing population" }, { t: "Irrigation, tubewells" }, { t: "Industry and cities" }, { t: "Pollution" }, { t: "Uneven rainfall" }], say: "Water becomes scarce because of a growing population, heavy irrigation and tubewells, industry and cities, pollution and uneven rainfall." } ] },
    { id: "a3", t: "Dams: gains and losses", icon: "🌊", scenes: [
      { k: "compare", h: "Multipurpose projects", left: { h: "Benefits", items: ["Irrigation", "Hydroelectricity", "Flood control", "Navigation, fish breeding"] }, right: { h: "Problems", items: ["Displacement", "Sedimentation, river fragmentation", "Submerged forests", "Salinisation, disputes"] }, say: "Dams provide irrigation, power and flood control, but they also displace people, trap sediment, fragment rivers, submerge forests and cause disputes." },
      { k: "quote", h: "Temples of modern India.", icon: "🏛️", say: "Jawaharlal Nehru called dams the temples of modern India, but later movements like the Narmada Bachao Andolan questioned their costs." } ] },
    { id: "a4", t: "Harvesting the rain", icon: "🌧️", scenes: [
      { k: "bullets", h: "Across India", items: [{ i: "⛰️", t: "Guls and kuls", s: "Western Himalayas" }, { i: "🌾", t: "Inundation channels", s: "Bengal flood plains" }, { i: "🏜️", t: "Khadins and johads", s: "Jaisalmer, Rajasthan" }, { i: "🏠", t: "Tankas", s: "Bikaner, Phalodi, Barmer" }, { i: "🎋", t: "Bamboo drip", s: "Meghalaya" }], say: "Guls and kuls in the Himalayas, inundation channels in Bengal, khadins and johads and tankas in Rajasthan, and bamboo drip irrigation in Meghalaya show how Indians harvested water." } ] },
    { id: "a5", t: "Every drop counts", icon: "💧", scenes: [
      { k: "flow", h: "How we can save water", items: [{ t: "Harvest rooftop rain", s: "Tamil Nadu made it compulsory" }, { t: "Manage watersheds" }, { t: "Use drip irrigation" }, { t: "Reuse and stop pollution" }], say: "We can save water by harvesting rooftop rain, managing watersheds, using drip irrigation, reusing water and stopping pollution." } ] }
  ]
});
