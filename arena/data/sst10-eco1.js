/* Revision Arena · Class X SST · Economics Chapter 1 · Development (rationalised syllabus). Original cases; facts checked against NCERT. All incomes in cases are invented, illustrative numbers computed here. */
NFArena.register({
  id: "sst10-eco1", cls: "X", subject: "Social Science (SST)", unit: "Economics · Chapter", num: "1",
  title: "Development",
  tagline: "Why different people have different and even conflicting development goals, why income is not everything, national and per capita income, what averages hide, public facilities, the Human Development Index and sustainable development.",
  notesLink: "../#sst10-eco1",
  concepts: {
    goals: { n: "Different and conflicting development goals", s: "goals" },
    nonincome: { n: "Income and other goals", s: "goals" },
    pci: { n: "National and per capita income", s: "compare" },
    average: { n: "What averages hide", s: "compare" },
    public: { n: "Public facilities and other indicators", s: "beyond" },
    hdi: { n: "Human Development Index", s: "hdi" },
    sustain: { n: "Sustainability of development", s: "sustain" }
  },
  overview: {
    text: "<b>Development</b> means different things to different people: each person seeks goals based on their life situation, and one person's development can be another's loss. People want <b>regular work, better wages, security, equal treatment, freedom and respect</b> — not just more income. Countries are compared by <b>per capita income</b>, but averages hide inequality, so health, education and other indicators are used too. Development must also be <b>sustainable</b>.",
    points: [
      "Per capita (average) income = total income of the country ÷ total population.",
      "Infant mortality rate: children dying before age one per 1,000 live births.",
      "HDI (UNDP) combines income, education and health.",
      "Sustainable development: meeting present needs without harming future generations."
    ],
    map: {
      center: "Development",
      branches: [
        { t: "Goals", c: ["Different", "Conflicting", "Beyond income"] },
        { t: "Measure", c: ["Per capita income", "Averages hide gaps"] },
        { t: "Beyond income", c: ["IMR", "Literacy", "Attendance", "HDI"] },
        { t: "Future", c: ["Groundwater", "Crude oil", "Sustainability"] }
      ]
    }
  },
  sections: [
    {
      id: "goals", title: "What development means", sub: "Different and conflicting goals", icon: "🎯", color: "#2F6BFF",
      quick: [
        "People have <b>different developmental goals</b> depending on their life situations. A landless rural labourer wants more days of work and better wages; a prosperous farmer wants higher support prices for crops; an urban unemployed youth wants a good job; a girl from a well-off urban family may want as much freedom as her brother.",
        "Goals can also be <b>conflicting</b>: what is development for one may be destruction for another. Industrialists may want more dams for electricity, but dams can submerge land and disrupt the lives of people who are displaced, such as tribal communities.",
        "People seek things that are most important for them — what fulfils their aspirations or desires. Sometimes two persons or groups seek things that conflict with each other.",
        "<b>Income and other goals</b>: people want regular work, better wages and decent prices for their crops — that is, more income. But they also seek <b>equal treatment, freedom, security and respect</b> from others, and they resent discrimination.",
        "Many important things in life are <b>non-material</b> and cannot be measured or bought with money, yet they matter a great deal. A job far from home with higher pay may be less attractive than one nearer home with security and time for family."
      ],
      cards: [
        { t: "Goals hook", tag: "hook", b: "<p><b>“My development may be your loss; and money is only one of many goals — security, freedom, respect too.”</b></p>" }
      ],
      exam: ["Why do different persons have different notions of development?", "Give an example of conflicting development goals."]
    },
    {
      id: "compare", title: "Comparing countries", sub: "National and per capita income", icon: "💰", color: "#12B5A6",
      quick: [
        "For comparing countries, <b>income</b> is considered one of the most important attributes: countries with higher income are considered more developed. The income of a country is the income of all its residents — the <b>national income</b>.",
        "But total income is not a useful comparison, because populations differ. So we compare the <b>average income</b>: the total income of the country divided by its total population. This is also called <b>per capita income</b>.",
        "Example (invented): a country of 500 people with a total income of ₹50,00,000 has a per capita income of ₹50,00,000 ÷ 500 = <b>₹10,000</b>.",
        "The <b>World Bank</b>'s World Development Report uses per capita income to classify countries. Countries with higher per capita income are called rich countries, and those with low income are called low-income countries.",
        "<b>Averages hide disparities</b>: two countries can have the same average income, yet in one most people are about equally well off, while in the other one person is very rich and the rest very poor. Averages are useful for comparison, but they do not tell us how income is distributed."
      ],
      cards: [
        { t: "Income hook", tag: "hook", b: "<p><b>“Per capita income = total income ÷ population. Same average, very different lives.”</b></p>" }
      ],
      exam: ["What is per capita income? Why is it used to compare countries?", "Why may averages be misleading?"]
    },
    {
      id: "beyond", title: "Beyond income", sub: "Public facilities and indicators", icon: "🏥", color: "#FF8A1F",
      quick: [
        "Income by itself is not a completely adequate indicator of the material goods and services citizens can use. Money cannot buy a <b>pollution-free environment</b> or ensure unadulterated medicines, unless your whole community takes steps.",
        "Many important goods and services are best provided <b>collectively</b> — it is cheaper to provide them for the whole community. For example, security, schools and health centres. A functioning <b>Public Distribution System (PDS)</b> helps people get food grains at fair prices.",
        "Kerala has low infant mortality because it has adequate provision of <b>basic health and educational facilities</b>. States where the PDS functions well tend to have better health and nutrition. This shows that a state with lower per capita income can still do better on some human indicators.",
        "<b>Infant mortality rate (IMR)</b>: the number of children that die before the age of one year as a proportion of 1,000 live children born in that particular year.",
        "<b>Literacy rate</b>: the proportion of the literate population in the 7-and-above age group. <b>Net attendance ratio</b>: the total number of children of age group 14 and 15 years attending school as a percentage of the total number of children in the same age group."
      ],
      cards: [
        { t: "Indicators hook", tag: "hook", b: "<p><b>“IMR per 1,000 live births; literacy from age 7; attendance for ages 14–15; public facilities fill income's gaps.”</b></p>" }
      ],
      exam: ["Why is income not an adequate indicator of development?", "Define infant mortality rate and literacy rate."]
    },
    {
      id: "hdi", title: "Human development", sub: "HDI", icon: "🧑‍🤝‍🧑", color: "#7B4DFF",
      quick: [
        "Once we realise that income is not enough, we look for other criteria. The list can be long, but some of the most important are <b>health and education</b>.",
        "The <b>Human Development Report</b>, published by the <b>UNDP (United Nations Development Programme)</b>, compares countries on the basis of the educational levels of the people, their health status and per capita income.",
        "The resulting <b>Human Development Index (HDI)</b> ranks countries. Its main components are <b>per capita income</b>, <b>education</b> (years of schooling) and <b>health</b> (life expectancy at birth).",
        "<b>Life expectancy at birth</b> denotes the average expected length of life of a person at the time of birth.",
        "A country with a higher per capita income may still rank lower on HDI if its people have poorer health and education — so HDI gives a fuller picture of development than income alone."
      ],
      cards: [
        { t: "HDI hook", tag: "hook", b: "<p><b>“UNDP's HDI = Income + Education + Health (life expectancy).”</b></p>" }
      ],
      exam: ["What is the Human Development Index? Name its components.", "Which organisation publishes the Human Development Report?"]
    },
    {
      id: "sustain", title: "Sustainability", sub: "Development for the future", icon: "🌱", color: "#E0457B",
      quick: [
        "Scientists have been warning that present types and levels of development are <b>not sustainable</b>. <b>Groundwater</b> is an example of a renewable resource that is being overused in many parts of the country: if we take out more than is replenished by rain, the water table falls.",
        "<b>Renewable resources</b> are replenished by nature, like crops, plants and groundwater, but even they can be overused. <b>Non-renewable resources</b>, such as <b>crude oil</b>, get exhausted after years of use; we have a fixed stock which cannot be replenished.",
        "Some countries depend on imports for crude oil; if prices rise, everyone is affected. Finding new resources is possible, but they too will run out eventually.",
        "The consequences of <b>environmental degradation</b> do not respect national or state boundaries; it is a global issue that affects everyone.",
        "<b>Sustainable development</b> means meeting the needs of the present generation without compromising the ability of future generations to meet their needs. Sustainability is a new area of knowledge in which scientists, economists, philosophers and other social scientists are working together."
      ],
      cards: [
        { t: "Sustainability hook", tag: "hook", b: "<p><b>“Use today, but leave enough for tomorrow — groundwater and oil are warnings.”</b></p>" }
      ],
      exam: ["Why is the issue of sustainability important for development?", "Distinguish between renewable and non-renewable resources with examples."]
    }
  ],
  flashcards: [
    { k: "Goals", c: "goals", q: "What does a landless rural labourer want from development?", a: "More days of work and better wages." },
    { k: "Goals", c: "goals", q: "Example of conflicting development goals?", a: "A dam: electricity for industry, but displacement of local people." },
    { k: "Goals", c: "nonincome", q: "Name three non-income goals.", a: "Equal treatment, freedom, security, respect." },
    { k: "Income", c: "pci", q: "What is national income?", a: "The total income of all the residents of a country." },
    { k: "Income", c: "pci", q: "Formula for per capita income?", a: "Total income of the country ÷ total population." },
    { k: "Income", c: "pci", q: "Which report uses per capita income to classify countries?", a: "The World Bank's World Development Report." },
    { k: "Average", c: "average", q: "What do averages hide?", a: "How income is distributed — disparities among people." },
    { k: "Public", c: "public", q: "Why are some goods provided collectively?", a: "It is cheaper and better to provide them for the whole community." },
    { k: "Public", c: "public", q: "What does PDS stand for?", a: "Public Distribution System." },
    { k: "Public", c: "public", q: "Why does Kerala have low infant mortality?", a: "Adequate basic health and educational facilities." },
    { k: "Indicators", c: "public", q: "Define infant mortality rate.", a: "Children dying before age one per 1,000 live births in a year." },
    { k: "Indicators", c: "public", q: "Literacy rate is measured for which age group?", a: "7 years and above." },
    { k: "Indicators", c: "public", q: "Net attendance ratio covers which age group?", a: "Children aged 14 and 15." },
    { k: "HDI", c: "hdi", q: "Who publishes the Human Development Report?", a: "UNDP." },
    { k: "HDI", c: "hdi", q: "Three components of HDI?", a: "Per capita income, education, health (life expectancy)." },
    { k: "HDI", c: "hdi", q: "What is life expectancy at birth?", a: "Average expected length of life of a person at birth." },
    { k: "Sustain", c: "sustain", q: "Example of a non-renewable resource?", a: "Crude oil." },
    { k: "Sustain", c: "sustain", q: "Define sustainable development.", a: "Meeting present needs without compromising future generations' ability to meet theirs." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Five wishes",
      text: "<p>In one town, a labourer wants more days of work, a farmer wants better crop prices, a graduate wants a steady job, and a schoolgirl wants the same freedom as her brother.</p>",
      qs: [
        { q: "What does this show about development goals? Why?", m: 2, type: "Different goals", c: "goals", hint: "Life situations.", points: [{ p: "Different people have different development goals", m: 1, k: ["different"] }, { p: "Because goals depend on their life situations and aspirations", m: 1, k: ["life situation", "aspiration", "situation", "need"] }], structure: ["Idea, reason."], model: "<p>Different people have <b>different development goals</b>, because each person seeks what is most important for them, based on their <b>life situation</b>.</p>" },
        { q: "Which goal here is non-material?", m: 1, type: "Non-income", c: "nonincome", hint: "Not money.", points: [{ p: "The girl's freedom", m: 1, k: ["freedom", "girl"] }], structure: ["One line."], model: "<p>The schoolgirl's wish for <b>freedom</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Dividing the pie",
      text: "<p>Island Z has 400 residents and a total yearly income of ₹48,00,000.</p>",
      qs: [
        { q: "Calculate the per capita income of Island Z. Show the formula.", m: 2, type: "Per capita income", c: "pci", hint: "Divide by population.", points: [{ p: "Per capita income = total income ÷ population", m: 1, k: ["total income", "population", "divide", "÷", "/"] }, { p: "₹48,00,000 ÷ 400 = ₹12,000", m: 1, k: ["12000", "12,000"] }], structure: ["Formula, answer."], model: "<p>Per capita income = total income ÷ population = ₹48,00,000 ÷ 400 = <b>₹12,000</b>.</p>" },
        { q: "What is another name for per capita income?", m: 1, type: "Average income", c: "pci", hint: "Mean.", points: [{ p: "Average income", m: 1, k: ["average"] }], structure: ["Two words."], model: "<p><b>Average income</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Same average, different lives",
      text: "<p>Country P has five citizens earning ₹8,000, ₹9,000, ₹10,000, ₹11,000 and ₹12,000 a month. Country Q has five citizens earning ₹1,000, ₹1,000, ₹1,000, ₹2,000 and ₹45,000.</p>",
      qs: [
        { q: "Find the average income of each country and say which you would prefer to live in, and why.", m: 3, type: "Averages hide", c: "average", hint: "Both total ₹50,000.", points: [{ p: "Both averages are ₹10,000 (₹50,000 ÷ 5)", m: 1, k: ["10000", "10,000"] }, { p: "Country P: income more equally distributed", m: 1, k: ["equal", "distribut", "p"] }, { p: "Country Q: one rich person, most very poor — averages hide disparities", m: 1, k: ["hide", "dispar", "unequal", "poor"] }], structure: ["Averages, preference, reason."], model: "<p>Both countries have a total of ₹50,000, so both averages are <b>₹10,000</b>. I would prefer <b>Country P</b>, where income is <b>more equally distributed</b>. In Q, one person is very rich and the rest very poor — the average <b>hides the disparity</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Money can't buy it",
      text: "<p>A rich family in a polluted city cannot buy clean air, while a less wealthy village with a good health centre, a school and a working ration shop has healthier children.</p>",
      qs: [
        { q: "Why is income not an adequate indicator of development? Give three points.", m: 3, type: "Beyond income", c: "public", hint: "Collective goods.", points: [{ p: "Money cannot buy many things, such as a pollution-free environment", m: 1, k: ["pollution", "clean", "cannot buy"] }, { p: "Some goods are best and cheapest provided collectively — health, schools, security", m: 1, k: ["collective", "cheaper", "school", "health"] }, { p: "Public facilities like PDS improve health and nutrition even where incomes are lower", m: 1, k: ["pds", "public distribution", "ration", "nutrition"] }], structure: ["Three points."], model: "<p>(i) Money cannot buy many things, such as a <b>pollution-free environment</b>. (ii) Many goods, like <b>health centres and schools</b>, are best and most cheaply provided <b>collectively</b>. (iii) Public facilities such as a working <b>PDS</b> improve health and nutrition even where incomes are lower.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "The falling water table",
      text: "<p>In a farming district, farmers pump more and more groundwater for paddy. Each year the wells must be dug deeper, and the rain does not refill what is taken out.</p>",
      qs: [
        { q: "Explain the problem and why it threatens development. Suggest one way out.", m: 3, type: "Sustainability", c: "sustain", hint: "Renewable but overused.", points: [{ p: "Groundwater is renewable but is being overused beyond recharge", m: 1, k: ["overus", "recharge", "replenish", "renewable"] }, { p: "Development is not sustainable; future generations will lack water", m: 1, k: ["sustainab", "future"] }, { p: "Way out: use less water, harvest rainwater, change crops", m: 1, k: ["harvest", "less water", "crop", "drip", "conserv"] }], structure: ["Problem, threat, solution."], model: "<p>Groundwater is a <b>renewable</b> resource, but it is being <b>overused</b> faster than rain recharges it, so the water table falls. This development is <b>not sustainable</b>, as future generations will not have enough water. A way out is <b>rainwater harvesting</b>, using less water and choosing crops that need less water.</p>" }
      ]
    },
    {
      id: "c6", lvl: 3, title: "Quote the lines",
      text: "<p>A report says: <i>\"the agency ranks countries using not only average income but also how long people live and how many years they spend in school\"</i>. An editorial says: <i>\"we must meet today's needs in a way that leaves our children enough water, forests and fuel for theirs\"</i>.</p>",
      qs: [
        { q: "Identify the concept in each quote. Quote the lines and explain each.", m: 4, type: "Identify + quote + explain", c: "hdi", ans: "Human Development Index; sustainable development", keys: ["human development", "hdi"], alt: "sustainab",
          hint: "Income + health + education · future generations.",
          points: [{ p: "<b>Human Development Index (HDI)</b> identified, with the quote about income, life span and schooling", m: 1, k: ["human development", "hdi"] }, { p: "Explanation: UNDP ranks countries on per capita income, education and health (life expectancy)", m: 1, k: ["undp", "income", "education", "health", "life expectancy"] }, { p: "<b>Sustainable development</b> identified, with the quote about children's needs", m: 1, k: ["sustainab"] }, { p: "Explanation: meeting present needs without compromising future generations' needs", m: 1, k: ["present", "future", "generation", "compromis"] }],
          structure: ["Quote 1: identify, quote, explain.", "Quote 2: identify, quote, explain."],
          model: "<p>(i) <b>Human Development Index</b>: <i>\"the agency ranks countries using not only average income but also how long people live and how many years they spend in school\"</i>. The UNDP's HDI combines <b>per capita income, education and health</b> (life expectancy).</p><p>(ii) <b>Sustainable development</b>: <i>\"we must meet today's needs in a way that leaves our children enough water, forests and fuel for theirs\"</i>. It means meeting <b>present needs</b> without compromising the ability of <b>future generations</b> to meet theirs.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "pci", q: "Per capita income is calculated as:", o: ["Total income ÷ total population", "Total population ÷ total income", "Total income × population", "Income of the richest person"], a: 0, hint: "Average.", why: "<b>Total income ÷ population</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "hdi", q: "The Human Development Report is published by:", o: ["UNDP", "World Bank", "WTO", "RBI"], a: 0, hint: "UN body.", why: "<b>UNDP</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "sustain", q: "Which of these is a non-renewable resource?", o: ["Crude oil", "Groundwater", "Forests", "Crops"], a: 0, hint: "Fixed stock.", why: "<b>Crude oil</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "public", q: "Infant mortality rate counts children who die before the age of:", o: ["One year", "Five years", "Seven years", "Fourteen years"], a: 0, hint: "Infant.", why: "<b>One year</b>, per 1,000 live births." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "public", q: "Literacy rate measures the literate population in the age group of:", o: ["7 years and above", "14–15 years", "0–1 year", "18 years and above"], a: 0, hint: "From 7.", why: "<b>7 and above</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "pci", q: "The World Bank uses which criterion to classify countries?", o: ["Per capita income", "Literacy rate", "Life expectancy", "Area"], a: 0, hint: "Average income.", why: "<b>Per capita income</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "average", q: "Two countries have the same per capita income. What can we NOT tell from this alone?", o: ["How income is distributed among people", "Their average income", "That they have equal averages", "That income was divided by population"], a: 0, hint: "Averages hide.", why: "Averages do not show <b>distribution</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "goals", q: "Building a big dam for electricity that displaces local people shows that development goals can be:", o: ["Conflicting", "Always the same", "Only about income", "Unimportant"], a: 0, hint: "Gain vs loss.", why: "<b>Conflicting goals</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "pci", q: "Average income is used to compare countries rather than total income.", r: "Countries have different populations.", a: 0, hint: "Fair comparison.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "public", q: "Kerala has a low infant mortality rate.", r: "Kerala has adequate provision of basic health and educational facilities.", a: 0, hint: "Public facilities.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "sustain", q: "Groundwater can never be overused because it is renewable.", r: "Renewable resources are replenished by nature.", a: 3, hint: "Overuse.", why: "A is false — renewable resources can be overused. R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "nonincome", q: "People seek security, freedom and respect besides income.", a: true, hint: "Non-material.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "sustain", q: "Environmental degradation respects national boundaries.", a: false, hint: "Global issue.", why: "False: its consequences do <b>not</b> respect boundaries." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "hdi", q: "HDI is based only on per capita income.", a: false, hint: "Three parts.", why: "False: it also uses <b>education and health</b>." },
    { id: "q15", t: "match", d: "E", m: 4, c: "public", q: "Match the indicator with its meaning.", pairs: [["Infant mortality rate", "Deaths before age one per 1,000 live births"], ["Literacy rate", "Literate share of people aged 7 and above"], ["Net attendance ratio", "Children aged 14–15 attending school"], ["Life expectancy at birth", "Average expected length of life"]], hint: "Indicators.", why: "NCERT definitions." },
    { id: "q16", t: "match", d: "M", m: 4, c: "goals", q: "Match the person with a likely development goal.", pairs: [["Landless rural labourer", "More days of work, better wages"], ["Prosperous farmer", "Higher support prices"], ["Urban unemployed youth", "A good job"], ["Girl from a well-off family", "Freedom like her brother"]], hint: "Life situations.", why: "Goals differ by situation." },
    { id: "q17", t: "match", d: "M", m: 4, c: "sustain", q: "Match the term with its example or meaning.", pairs: [["Renewable resource", "Groundwater"], ["Non-renewable resource", "Crude oil"], ["Sustainable development", "Needs of present and future"], ["Environmental degradation", "Problem crossing all borders"]], hint: "Sustainability.", why: "Key terms." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "pci", q: "Average income is also called ______ income.", acc: ["per capita"], hint: "P… c…", why: "<b>Per capita</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "public", q: "PDS stands for Public ______ System.", acc: ["distribution"], hint: "D…", why: "<b>Distribution</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "hdi", q: "HDI stands for Human ______ Index.", acc: ["development"], hint: "D…", why: "<b>Development</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "pci", q: "A country of 250 people has a total income of ₹25,00,000. Its per capita income is ₹______.", acc: ["10000", "10,000"], hint: "Divide.", why: "₹25,00,000 ÷ 250 = <b>₹10,000</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "nonincome", q: "Name one non-material goal people seek.", acc: ["freedom", "security", "respect", "equal treatment", "dignity"], hint: "Not money.", why: "<b>Freedom</b>, security, respect or equal treatment." },
    { id: "q23", t: "short", d: "M", m: 1, c: "public", q: "Which Indian state is cited for low infant mortality due to good health and education facilities?", acc: ["kerala"], hint: "South.", why: "<b>Kerala</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "goals", q: "“Different people have different and conflicting notions of development.” Explain with examples.", hint: "Situations, examples, conflict.", why: "", points: [{ p: "Goals depend on life situations", m: 1, k: ["situation", "aspiration"] }, { p: "Examples: labourer wants work; farmer wants prices; girl wants freedom", m: 1, k: ["labourer", "farmer", "girl", "youth"] }, { p: "Conflict: a dam brings electricity but displaces people", m: 1, k: ["dam", "displac", "conflict"] }], model: "<p>(i) People seek goals based on their <b>life situations</b>.</p><p>(ii) A landless labourer wants more days of work, a farmer wants better prices, and a girl may want freedom like her brother.</p><p>(iii) Goals may <b>conflict</b>: a dam that gives electricity to industry may <b>displace</b> local people.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "average", q: "Why is per capita income useful but not enough to compare development?", hint: "Population, distribution, non-income.", why: "", points: [{ p: "Useful: adjusts for different populations", m: 1, k: ["population"] }, { p: "Limitation: averages hide how income is distributed", m: 1, k: ["hide", "distribut", "disparit"] }, { p: "Limitation: ignores health, education, environment, public facilities", m: 1, k: ["health", "education", "environment", "public"] }], model: "<p>(i) Per capita income is useful because it <b>adjusts for population</b>, allowing fair comparison.</p><p>(ii) But averages <b>hide disparities</b> — they do not show how income is distributed.</p><p>(iii) It also ignores <b>health, education</b>, the environment and public facilities that money cannot buy.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "public", q: "Explain the importance of public facilities in development, with examples.", hint: "Collective provision, PDS, Kerala.", why: "", points: [{ p: "Some goods are cheaper and better provided collectively", m: 1, k: ["collective", "cheaper"] }, { p: "Examples: security, schools, health centres", m: 1, k: ["school", "health", "security"] }, { p: "PDS gives food grains at fair prices; improves nutrition", m: 1, k: ["pds", "public distribution", "nutrition"] }, { p: "Kerala: low IMR due to basic health and education facilities", m: 1, k: ["kerala", "infant", "imr"] }], model: "<p>(i) Many goods and services are best and most cheaply provided <b>collectively</b> for the whole community.</p><p>(ii) Examples include <b>security, schools and health centres</b>.</p><p>(iii) A well-run <b>Public Distribution System</b> gives food grains at fair prices and improves nutrition.</p><p>(iv) <b>Kerala</b> has low infant mortality because of adequate basic health and educational facilities.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "hdi", q: "What is the Human Development Index? Why is it a better measure than per capita income?", hint: "UNDP, components, fuller picture.", why: "", points: [{ p: "Published by UNDP in the Human Development Report", m: 1, k: ["undp"] }, { p: "Components: per capita income, education, health (life expectancy)", m: 1, k: ["income", "education", "health", "life expectancy"] }, { p: "Covers health and education that income ignores", m: 1, k: ["health", "education", "ignore"] }, { p: "A rich country can rank lower if health and education are poor", m: 1, k: ["rank", "lower", "fuller"] }], model: "<p>(i) The <b>HDI</b> is published by the <b>UNDP</b> in its Human Development Report.</p><p>(ii) It combines <b>per capita income</b>, <b>education</b> and <b>health</b> (life expectancy at birth).</p><p>(iii) It is better because it also measures health and education, which income alone ignores.</p><p>(iv) A country with higher income can rank lower if its people have poorer health and education — giving a <b>fuller picture</b>.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "sustain", q: "Why is the issue of sustainability important for development? Explain with examples.", hint: "Groundwater, crude oil, degradation, definition.", why: "", points: [{ p: "Present development not sustainable, warn scientists", m: 1, k: ["not sustainable", "warn"] }, { p: "Groundwater overused faster than recharge", m: 1, k: ["groundwater", "overus", "recharge"] }, { p: "Non-renewable resources like crude oil will be exhausted", m: 1, k: ["crude oil", "non-renewable", "exhaust"] }, { p: "Dependence on imports makes countries vulnerable", m: 1, k: ["import", "price"] }, { p: "Environmental degradation crosses national boundaries", m: 1, k: ["degradation", "boundar", "global"] }, { p: "Definition: meet present needs without harming future generations", m: 1, k: ["present", "future", "generation"] }], model: "<p>(i) Scientists warn that present types and levels of development are <b>not sustainable</b>.</p><p>(ii) <b>Groundwater</b>, though renewable, is overused in many areas — more is taken out than rain recharges.</p><p>(iii) <b>Non-renewable</b> resources like <b>crude oil</b> have a fixed stock and will be exhausted.</p><p>(iv) Countries that import oil are hit when prices rise.</p><p>(v) <b>Environmental degradation</b> does not respect national boundaries; it is a global issue.</p><p>(vi) So development must be <b>sustainable</b>: meeting present needs without compromising the ability of future generations to meet theirs.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "average", q: "A survey wants to know whether a region's income is shared fairly. Besides the average, what should it look at?", o: ["How income is distributed among people", "Only the total income", "Only the richest person's income", "The area of the region"], a: 0, hint: "Distribution.", why: "<b>Distribution</b> shows fairness." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "sustain", q: "Which step best makes groundwater use sustainable?", o: ["Rainwater harvesting and using less water", "Digging deeper wells every year", "Growing more water-heavy crops", "Wasting tank water"], a: 0, hint: "Recharge.", why: "<b>Recharge and conserve</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "hdi", passage: "Country K has a high average income but poor schools and hospitals, while Country L has a lower income but long lives and high schooling.", q: "Which measure would best capture this difference?", o: ["Human Development Index", "Total income", "Per capita income alone", "Population"], a: 0, hint: "Income + health + education.", why: "<b>HDI</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "hdi", passage: "Same countries.", q: "Which country may rank higher on HDI?", o: ["Country L", "Country K", "Both equal", "Neither can be ranked"], a: 0, hint: "Health and education.", why: "<b>L</b>, because of better health and education." },
    { id: "q33", t: "case", d: "C", m: 1, c: "hdi", passage: "Same countries.", q: "Which organisation prepares the report that ranks countries this way?", o: ["UNDP", "World Bank", "IMF", "WTO"], a: 0, hint: "UN.", why: "<b>UNDP</b>." },
    { id: "q34", t: "st2", d: "E", m: 1, c: "public", q: "Read the statements about indicators.", s1: "Infant mortality rate is measured per 1,000 live births.", s2: "Literacy rate is measured for people aged 7 and above.", a: 0, hint: "Definitions.", why: "Both are true." },
    { id: "q35", t: "st2", d: "M", m: 1, c: "pci", q: "Read the statements about income.", s1: "Total income is the best way to compare countries.", s2: "Per capita income shows exactly how income is shared.", a: 1, hint: "Population; averages hide.", why: "Both are false. Average income is used because populations differ, and averages <b>hide</b> distribution." },
    { id: "q36", t: "st2", d: "C", m: 1, c: "sustain", q: "Read the statements about resources.", s1: "Crude oil is a non-renewable resource.", s2: "Renewable resources can never be overused.", a: 2, hint: "Groundwater.", why: "Statement I is true. Statement II is false: renewable resources such as groundwater can be overused." },
    { id: "q37", t: "seq", d: "M", m: 1, c: "pci", q: "Arrange the steps to find per capita income.", items: ["Add up the income of all residents", "Count the total population", "Divide total income by population"], hint: "Total → count → divide.", why: "National income ÷ population." },
    { id: "q38", t: "seq", d: "C", m: 1, c: "sustain", q: "Arrange the chain of groundwater overuse in order.", items: ["More water pumped than rain recharges", "Water table falls", "Wells must be dug deeper", "Future generations face shortage"], hint: "Cause → effect.", why: "Overuse lowers the water table and threatens the future." },
    { id: "q39", t: "pic", d: "E", m: 1, c: "average", svg: `<svg viewBox="0 0 540 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two bar charts of monthly incomes of five citizens. Country P: 8, 9, 10, 11 and 12 thousand rupees. Country Q: 1, 1, 1, 2 and 45 thousand rupees. Both have an average of 10 thousand."><rect width="540" height="250" fill="#f6f8ff"/><g font-family="Arial" font-weight="800" font-size="14" text-anchor="middle"><text x="135" y="24">Country P</text><text x="405" y="24">Country Q</text></g><g stroke="#333" stroke-width="2"><line x1="20" y1="200" x2="250" y2="200"/><line x1="290" y1="200" x2="520" y2="200"/></g><g fill="#9fd0ff" stroke="#333" stroke-width="1.5"><rect x="35" y="168" width="30" height="32"/><rect x="77" y="164" width="30" height="36"/><rect x="119" y="160" width="30" height="40"/><rect x="161" y="156" width="30" height="44"/><rect x="203" y="152" width="30" height="48"/></g><g fill="#ffd27a" stroke="#333" stroke-width="1.5"><rect x="305" y="196" width="30" height="4"/><rect x="347" y="196" width="30" height="4"/><rect x="389" y="196" width="30" height="4"/><rect x="431" y="192" width="30" height="8"/><rect x="473" y="40" width="30" height="160"/></g><g font-family="Arial" font-size="11" font-weight="700" text-anchor="middle"><text x="50" y="160">8</text><text x="92" y="156">9</text><text x="134" y="152">10</text><text x="176" y="148">11</text><text x="218" y="144">12</text><text x="320" y="188">1</text><text x="362" y="188">1</text><text x="404" y="188">1</text><text x="446" y="184">2</text><text x="488" y="34">45</text></g><g font-family="Arial" font-size="12" text-anchor="middle"><text x="135" y="225">Average ₹10,000</text><text x="405" y="225">Average ₹10,000</text><text x="270" y="244">Monthly income in ₹ thousand (invented)</text></g></svg>`, cap: "Two countries, one average", q: "What does the picture show?", o: ["Equal averages can hide very unequal distribution", "Country Q is better for most people", "Country P has a higher average", "Averages show distribution exactly"], a: 0, hint: "Look at the bars.", why: "Both average ₹10,000, but in Q most people are very poor — <b>averages hide disparities</b>." },
    { id: "q40", t: "pic", d: "M", m: 1, c: "hdi", svg: `<svg viewBox="0 0 540 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three boxes labelled Income, Education and Component X, each with a line to a central box labelled HDI."><rect width="540" height="230" fill="#f6f8ff"/><g stroke="#333" stroke-width="2"><rect x="20" y="30" width="150" height="50" rx="8" fill="#ffd27a"/><rect x="195" y="30" width="150" height="50" rx="8" fill="#c9f0c0"/><rect x="370" y="30" width="150" height="50" rx="8" fill="#ffe3ef"/><rect x="195" y="150" width="150" height="56" rx="10" fill="#9fd0ff"/><line x1="95" y1="80" x2="230" y2="150"/><line x1="270" y1="80" x2="270" y2="150"/><line x1="445" y1="80" x2="310" y2="150"/></g><g font-family="Arial" text-anchor="middle"><text x="95" y="60" font-size="14" font-weight="800">Income</text><text x="270" y="60" font-size="14" font-weight="800">Education</text><text x="445" y="60" font-size="14" font-weight="800">Component X</text><text x="270" y="176" font-size="16" font-weight="800">HDI</text><text x="270" y="195" font-size="11">Ranks countries</text></g></svg>`, cap: "Building the Human Development Index", q: "What is ‘Component X’ in the picture?", o: ["Health (life expectancy)", "Area of the country", "Army size", "Number of factories"], a: 0, hint: "How long people live.", why: "HDI combines income, education and <b>health</b> (life expectancy at birth)." },
    { id: "q41", t: "mcq", d: "M", m: 1, c: "public", q: "Which of these are indicators used besides income to judge development?", list: ["Infant mortality rate", "Literacy rate", "Number of cars sold", "Net attendance ratio"], o: ["(i), (ii) and (iv)", "(i) and (iii)", "(iii) only", "All of these"], a: 0, hint: "Health and education.", why: "Car sales are not an NCERT development indicator." },
    { id: "q42", t: "mcq", d: "C", m: 1, c: "nonincome", q: "Which of the following is <b>NOT</b> a non-material goal?", o: ["Higher wages", "Freedom", "Security", "Respect"], a: 0, hint: "Money.", why: "<b>Higher wages</b> is an income goal." },
    { id: "q43", t: "sa4", d: "M", m: 4, any: 4, c: "nonincome", q: "Explain any four reasons why income alone is not an adequate measure of development.", hint: "Non-material goals, collective goods, environment, distribution, health.", why: "", points: [{ p: "People also seek equal treatment, freedom, security and respect", m: 1, k: ["freedom", "security", "respect", "equal treatment"] }, { p: "Money cannot buy a pollution-free environment or unadulterated medicines", m: 1, k: ["pollution", "medicine", "environment"] }, { p: "Many goods are best provided collectively (schools, health, PDS)", m: 1, k: ["collective", "school", "health", "pds"] }, { p: "Averages hide distribution", m: 1, k: ["average", "distribut", "hide"] }, { p: "Health and education indicators (IMR, literacy) may differ from income ranks", m: 1, k: ["imr", "infant", "literacy", "kerala"] }], model: "<p>(i) People also seek <b>equal treatment, freedom, security and respect</b>, which income does not measure.</p><p>(ii) Money cannot buy a <b>pollution-free environment</b> or unadulterated medicines.</p><p>(iii) Many important goods — <b>schools, health centres, PDS</b> — are best provided <b>collectively</b>.</p><p>(iv) <b>Averages hide</b> how income is distributed. (Also: states with lower income, like Kerala, can do better on health indicators.)</p>" }
  ],
  find: {
    mcq: [
      { s: "A labourer wants more days of work.", o: ["Different development goals", "Per capita income", "HDI", "Crude oil"], a: 0, c: "goals", d: "E", why: "<b>Goals</b>." },
      { s: "A dam lights cities but floods villages.", o: ["Conflicting goals", "Literacy rate", "Averages", "PDS"], a: 0, c: "goals", d: "M", why: "<b>Conflict</b>." },
      { s: "She wants respect, not just pay.", o: ["Non-income goals", "National income", "IMR", "Groundwater"], a: 0, c: "nonincome", d: "E", why: "<b>Non-income</b>." },
      { s: "A job near home with security is preferred.", o: ["Non-income goals", "Per capita income", "HDI", "Crude oil"], a: 0, c: "nonincome", d: "C", why: "<b>Non-income</b>." },
      { s: "Total income divided by population.", o: ["Per capita income", "HDI", "IMR", "Literacy"], a: 0, c: "pci", d: "E", why: "<b>Per capita</b>." },
      { s: "World Bank classifies countries by it.", o: ["Per capita income", "Life expectancy", "Crude oil", "PDS"], a: 0, c: "pci", d: "M", why: "<b>Per capita income</b>." },
      { s: "Same average; one rich, four poor.", o: ["Averages hide disparities", "HDI", "Sustainability", "PDS"], a: 0, c: "average", d: "M", why: "<b>Averages</b>." },
      { s: "Mean income says nothing about sharing.", o: ["Limitation of averages", "Literacy", "IMR", "Crude oil"], a: 0, c: "average", d: "C", why: "<b>Averages</b>." },
      { s: "A ration shop sells grain at fair prices.", o: ["Public facilities (PDS)", "HDI", "Per capita income", "Conflicting goals"], a: 0, c: "public", d: "E", why: "<b>PDS</b>." },
      { s: "Deaths before age one per 1,000 births.", o: ["Infant mortality rate", "Literacy rate", "HDI", "Per capita income"], a: 0, c: "public", d: "M", why: "<b>IMR</b>." },
      { s: "Kerala's health centres save babies.", o: ["Public facilities", "Crude oil", "Averages", "Conflicting goals"], a: 0, c: "public", d: "C", why: "<b>Public facilities</b>." },
      { s: "UNDP ranks countries.", o: ["Human Development Index", "World Bank report", "PDS", "IMR"], a: 0, c: "hdi", d: "E", why: "<b>HDI</b>." },
      { s: "Income, schooling and life span combined.", o: ["HDI", "Per capita income", "Literacy rate", "IMR"], a: 0, c: "hdi", d: "M", why: "<b>HDI</b>." },
      { s: "Wells must be dug deeper every year.", o: ["Unsustainable groundwater use", "HDI", "PDS", "Averages"], a: 0, c: "sustain", d: "E", why: "<b>Sustainability</b>." },
      { s: "Oil reserves will run out one day.", o: ["Non-renewable resources", "Renewable resources", "HDI", "PDS"], a: 0, c: "sustain", d: "M", why: "<b>Non-renewable</b>." },
      { s: "Leave enough for our grandchildren.", o: ["Sustainable development", "Per capita income", "IMR", "Conflicting goals"], a: 0, c: "sustain", d: "C", why: "<b>Sustainable</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Dam vs displaced villagers.", "Different and conflicting development goals", "goals"], ["Security and respect.", "Income and other goals", "nonincome"], ["Total income ÷ population.", "National and per capita income", "pci"], ["Ration shops and health centres.", "Public facilities and other indicators", "public"], ["UNDP ranking.", "Human Development Index", "hdi"], ["Falling water table.", "Sustainability of development", "sustain"]] }
    ],
    wrong: [
      { stmts: ["Per capita income = total income ÷ population.", "World Bank uses per capita income.", "Averages show exactly how income is shared.", "National income is the income of all residents."], a: 2, c: "average", why: "Averages <b>hide</b> distribution." },
      { stmts: ["IMR counts deaths before age one.", "Literacy is measured from age 7.", "Attendance ratio covers ages 14–15.", "HDI is published by the World Bank."], a: 3, c: "hdi", why: "HDI is published by the <b>UNDP</b>." },
      { stmts: ["Crude oil is non-renewable.", "Groundwater is renewable.", "Groundwater cannot be overused.", "Degradation crosses borders."], a: 2, c: "sustain", why: "Groundwater <b>can be overused</b>." }
    ],
    para: [
      { target: "Different and conflicting development goals", c: "goals", sents: ["The hills were green after rain.", "Factory owners welcomed the new dam, but families whose fields would be flooded protested.", "A bus passed by.", "Children played cricket."], a: 1, why: "<b>Conflicting goals</b>." },
      { target: "Public facilities and other indicators", c: "public", sents: ["The village had a big banyan tree.", "Its health centre and school were so good that almost no baby died before turning one.", "The postman cycled past.", "It was market day."], a: 1, why: "<b>Public facilities</b>." },
      { target: "Sustainability of development", c: "sustain", sents: ["The fair drew large crowds.", "Elders warned that the wells were drying up because too much water was being pumped every season.", "Balloons were sold.", "The band played."], a: 1, why: "<b>Sustainability</b>." }
    ],
    explain: [
      { s: "Countries are compared by average income.", o: ["Populations differ in size", "Total income is secret", "Averages show distribution", "Only rich countries count"], a: 0, c: "pci", why: "<b>Population</b>." },
      { s: "A low-income state can have low infant mortality.", o: ["Good public health and education facilities", "High crude oil use", "Fewer schools", "No PDS"], a: 0, c: "public", why: "<b>Public facilities</b>." },
      { s: "HDI gives a fuller picture.", o: ["It adds health and education to income", "It counts only income", "It ignores people", "It measures area"], a: 0, c: "hdi", why: "<b>Three components</b>." },
      { s: "Development must be sustainable.", o: ["Resources must last for future generations", "Resources are unlimited", "Only today matters", "Degradation stays local"], a: 0, c: "sustain", why: "<b>Future</b>." }
    ]
  },
  anims: [
    { id: "a1", t: "What is development?", icon: "🎯", scenes: [
      { k: "title", h: "Development", sub: "Different goals for different people", say: "Development means different things to different people, depending on their life situations." },
      { k: "hub", h: "Whose development?", center: "Goals", items: [{ t: "Labourer: more work" }, { t: "Farmer: better prices" }, { t: "Youth: a good job" }, { t: "Girl: equal freedom" }, { t: "Everyone: respect, security" }], say: "A labourer, a farmer, a young graduate and a girl may all want different things, and everyone also wants respect and security." } ] },
    { id: "a2", t: "Per capita income", icon: "💰", scenes: [
      { k: "flow", h: "Finding the average", items: [{ t: "Total income", s: "All residents" }, { t: "÷ Population", s: "Number of people" }, { t: "Per capita income", s: "Average income" }], say: "Per capita income is the total income of a country divided by its population. It is used to compare countries." },
      { k: "bars", h: "Same average, different lives (invented)", items: [{ t: "Country P: poorest citizen", v: 18, l: "₹8,000", c: "var(--cyan)" }, { t: "Country Q: poorest citizen", v: 3, l: "₹1,000", c: "var(--wrong)" }, { t: "Country Q: richest citizen", v: 100, l: "₹45,000", c: "var(--orange)" }], say: "Both countries average ten thousand rupees, but in Country Q most people are very poor. Averages hide disparities." } ] },
    { id: "a3", t: "Beyond income", icon: "🏥", scenes: [
      { k: "bullets", h: "Other indicators", items: [{ i: "👶", t: "Infant mortality rate", s: "Deaths before age one per 1,000 births" }, { i: "📖", t: "Literacy rate", s: "Ages 7 and above" }, { i: "🏫", t: "Net attendance ratio", s: "Ages 14–15 in school" }, { i: "🍚", t: "Public facilities", s: "PDS, health centres, schools" }], say: "Health and education indicators and public facilities show what income alone cannot." } ] },
    { id: "a4", t: "Human Development Index", icon: "🧑‍🤝‍🧑", scenes: [
      { k: "hub", h: "UNDP's HDI", center: "HDI", items: [{ t: "Per capita income" }, { t: "Education" }, { t: "Health: life expectancy" }], say: "The UNDP's Human Development Index combines income, education and health to rank countries." },
      { k: "quote", h: "Income is not everything:<br>health and education count too.", icon: "📊", say: "A country can be rich on average yet rank lower if its people are less healthy or less educated." } ] },
    { id: "a5", t: "Sustainability", icon: "🌱", scenes: [
      { k: "compare", h: "Resources", left: { h: "Renewable", items: ["Groundwater, forests", "Replenished by nature", "Can still be overused"] }, right: { h: "Non-renewable", items: ["Crude oil", "Fixed stock", "Will be exhausted"] }, say: "Even renewable resources like groundwater can be overused, and non-renewable resources like crude oil will run out." },
      { k: "flow", h: "Sustainable development", items: [{ t: "Meet today's needs" }, { t: "Protect resources" }, { t: "Leave enough for tomorrow" }], say: "Sustainable development meets present needs without compromising the ability of future generations to meet theirs." } ] }
  ]
});
