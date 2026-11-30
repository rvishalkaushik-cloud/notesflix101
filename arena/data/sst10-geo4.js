/* Revision Arena · Class X SST · Geography Chapter 4 · Agriculture (rationalised syllabus). Original cases; facts checked against NCERT. */
NFArena.register({
  id: "sst10-geo4", cls: "X", subject: "Social Science (SST)", unit: "Geography · Chapter", num: "4",
  title: "Agriculture",
  tagline: "Types of farming, the kharif, rabi and zaid seasons, where India's major crops grow, and the reforms — Green Revolution, land reforms, Bhoodan and Operation Flood — that changed Indian farming.",
  notesLink: "../#sst10-geo4",
  concepts: {
    prim: { n: "Primitive subsistence (slash and burn) farming", s: "types" },
    intens: { n: "Intensive subsistence farming", s: "types" },
    comm: { n: "Commercial and plantation farming", s: "types" },
    seasons: { n: "Cropping seasons: rabi, kharif, zaid", s: "seasons" },
    food: { n: "Food crops: rice, wheat, millets, pulses", s: "crops" },
    cash: { n: "Cash and fibre crops", s: "crops" },
    green: { n: "Green Revolution", s: "reforms" },
    land: { n: "Land reforms and Bhoodan", s: "reforms" },
    flood: { n: "Operation Flood and institutional support", s: "reforms" }
  },
  overview: {
    text: "Agriculture is an old economic activity in India; two-thirds of the population is engaged in it. Farming types range from <b>primitive subsistence</b> (slash and burn, called <b>jhumming</b> in the north-east) and <b>intensive subsistence</b> farming to <b>commercial</b> and <b>plantation</b> farming. India has three cropping seasons: <b>rabi</b> (sown in winter, harvested in summer), <b>kharif</b> (sown with the monsoon) and <b>zaid</b> (a short summer season). Rice, wheat, millets and pulses are the main food crops; sugarcane, oilseeds, tea, coffee, cotton and jute are key cash and fibre crops. Reforms included <b>land reforms</b>, the <b>Bhoodan–Gramdan</b> movement of <b>Vinoba Bhave</b>, the <b>Green Revolution</b> based on HYV seeds, and the <b>White Revolution (Operation Flood)</b>.",
    points: [
      "Jhumming: slash-and-burn farming in Assam, Meghalaya, Mizoram and Nagaland.",
      "Rabi: wheat, barley, peas, gram, mustard. Kharif: paddy, maize, jowar, bajra, cotton, jute, groundnut.",
      "Rice needs above 25°C, high humidity and over 100 cm rain.",
      "Bhoodan (Vinoba Bhave); Green Revolution (HYV seeds); Operation Flood (milk)."
    ],
    map: {
      center: "Agriculture",
      branches: [
        { t: "Types", c: ["Slash and burn", "Intensive", "Commercial", "Plantation"] },
        { t: "Seasons", c: ["Rabi", "Kharif", "Zaid"] },
        { t: "Crops", c: ["Rice, wheat", "Millets, pulses", "Tea, cotton, jute"] },
        { t: "Reforms", c: ["Land reforms", "Bhoodan", "Green Revolution", "Operation Flood"] }
      ]
    }
  },
  sections: [
    {
      id: "types", title: "Types of farming", sub: "Subsistence to commercial", icon: "🌾", color: "#2F6BFF",
      quick: [
        "<b>Primitive subsistence farming</b> is practised on small patches with primitive tools like the hoe, dao and digging sticks, and family labour. It depends on monsoon, natural soil fertility and environmental conditions.",
        "It is <b>'slash and burn' agriculture</b>: farmers clear a patch by felling and burning trees, mix the ashes with soil and grow crops; when fertility falls, they move to a new patch. In India it is called <b>'jhumming'</b> in Assam, Meghalaya, Mizoram and Nagaland, <b>Pamlou</b> in Manipur and <b>Dipa</b> in Bastar (Chhattisgarh) and the Andaman and Nicobar Islands.",
        "<b>Intensive subsistence farming</b> is practised in areas of high population pressure on land. It is labour-intensive, with high doses of biochemical inputs and irrigation. The 'right of inheritance' has divided land among successive generations, so holdings are small and uneconomical.",
        "<b>Commercial farming</b> uses higher doses of modern inputs — high yielding variety (HYV) seeds, chemical fertilisers, insecticides and pesticides — to obtain higher productivity. The degree of commercialisation varies: rice is a commercial crop in Punjab and Haryana, but a subsistence crop in Odisha.",
        "<b>Plantation</b> is a type of commercial farming in which a single crop is grown on a large area. It has an interface of agriculture and industry, uses capital-intensive inputs and migrant labourers, and needs a developed network of transport and communication. Examples: tea, coffee, rubber, sugarcane and banana; tea in Assam and North Bengal, coffee in Karnataka."
      ],
      cards: [
        { t: "Types hook", tag: "hook", b: "<p><b>“Slash-burn → intensive → commercial → plantation (one crop, big area).”</b></p>" }
      ],
      exam: ["Distinguish between primitive subsistence and commercial farming.", "What is plantation agriculture? Give two examples."]
    },
    {
      id: "seasons", title: "Cropping seasons", sub: "Rabi, kharif and zaid", icon: "🗓️", color: "#12B5A6",
      quick: [
        "<b>Rabi</b> crops are sown in winter from October to December and harvested in summer from April to June. Important rabi crops: <b>wheat, barley, peas, gram and mustard</b>. They are grown widely in Punjab, Haryana, Himachal Pradesh, Jammu and Kashmir, Uttarakhand and Uttar Pradesh.",
        "Winter rainfall from <b>western temperate cyclones</b> helps the success of rabi crops; the success of the Green Revolution in Punjab, Haryana, western Uttar Pradesh and parts of Rajasthan also boosted them.",
        "<b>Kharif</b> crops are grown with the onset of the <b>monsoon</b> and harvested in September–October. Important kharif crops: <b>paddy, maize, jowar, bajra, tur (arhar), moong, urad, cotton, jute, groundnut and soyabean</b>.",
        "In states like <b>Assam, West Bengal and Odisha</b>, three crops of paddy are grown in a year: <b>Aus, Aman and Boro</b>.",
        "<b>Zaid</b> is a short season between rabi and kharif, in summer. Crops: <b>watermelon, muskmelon, cucumber, vegetables and fodder crops</b>. Sugarcane takes almost a year to grow."
      ],
      cards: [
        { t: "Seasons hook", tag: "hook", b: "<p><b>“Rabi = winter sow (wheat); Kharif = monsoon sow (rice); Zaid = summer melons.”</b></p>" }
      ],
      exam: ["Distinguish between rabi and kharif crops.", "What is the zaid season? Name two zaid crops."]
    },
    {
      id: "crops", title: "Major crops", sub: "Food, cash and fibre", icon: "🍚", color: "#FF8A1F",
      quick: [
        "<b>Rice</b> is the staple food crop of a majority of Indians; India is the second largest producer of rice in the world after China. It is a kharif crop that needs high temperature (above 25°C), high humidity and annual rainfall above 100 cm; in areas of less rain it grows with irrigation.",
        "<b>Wheat</b> is the second most important cereal crop and the main food crop in the north and north-west. It is a rabi crop that needs a cool growing season, bright sunshine at ripening and 50–75 cm of evenly distributed rainfall. Two main zones: the <b>Ganga–Satluj plains</b> in the north-west and the black soil region of the Deccan.",
        "<b>Millets</b>: jowar, bajra and ragi are coarse grains with very high nutritional value; ragi is very rich in iron, calcium and other micro-nutrients. Bajra grows well on sandy and shallow black soils; ragi in dry regions on red, black, sandy, loamy and shallow black soils.",
        "<b>Pulses</b>: India is the largest producer and consumer of pulses. Being leguminous (except arhar), they help restore soil fertility by fixing <b>nitrogen</b> from the air, so they are often grown in rotation with other crops.",
        "<b>Cash crops</b>: sugarcane (tropical and subtropical; 21°C–27°C, 75–100 cm rain), oilseeds such as groundnut, mustard and soyabean; <b>tea</b> (an important beverage crop, introduced by the British; needs deep, fertile, well-drained soil rich in humus and frost-free climate) and <b>coffee</b> (Arabica, first grown in the Baba Budan Hills).",
        "<b>Fibre crops</b>: <b>cotton</b> grows well in the drier parts of the black soil of the Deccan plateau and needs high temperature, light rainfall, about 210 frost-free days and bright sunshine. <b>Jute</b>, the 'golden fibre', grows on well-drained fertile soils in flood plains renewed every year; West Bengal is a leading producer."
      ],
      cards: [
        { t: "Crops hook", tag: "hook", b: "<p><b>“Rice > 25°C & 100 cm; wheat 50–75 cm; pulses fix nitrogen; jute = golden fibre.”</b></p>" }
      ],
      exam: ["State the geographical conditions for growing rice.", "Why are pulses grown in rotation with other crops?"]
    },
    {
      id: "reforms", title: "Reforms in agriculture", sub: "Land, seeds and milk", icon: "🚜", color: "#7B4DFF",
      quick: [
        "After independence, the government gave priority to <b>institutional reforms</b>: collectivisation, consolidation of holdings, cooperation and abolition of zamindari. Land reform was a main focus of the First Five Year Plan.",
        "Laws on land reforms were enacted, but their implementation was weak. Land ceilings were fixed, and the abolition of <b>intermediaries</b> such as zamindars was a key step.",
        "<b>Bhoodan–Gramdan</b>: <b>Vinoba Bhave</b>, a follower of Gandhiji, began a padyatra; in 1951 some landowners offered land to landless villagers. Some zamindars even offered whole villages (Gramdan). This was called a 'bloodless revolution'.",
        "<b>Green Revolution</b>: in the 1960s and 1970s, the government introduced agricultural reforms based on the use of package technology — <b>HYV seeds</b>, chemical fertilisers, irrigation and pesticides. It raised production, especially of wheat, in Punjab and Haryana.",
        "<b>White Revolution (Operation Flood)</b>: a programme to improve the production and supply of milk through <b>dairy cooperatives</b>, launched in 1970.",
        "Institutional support in the 1980s and 1990s included crop insurance, <b>Grameen banks</b>, cooperative societies and banks giving loans at low interest, the <b>Kisan Credit Card</b>, the Personal Accident Insurance Scheme, special weather bulletins and <b>minimum support prices</b>. Concerns remain: overuse of groundwater, regional imbalance, and farmers' debt."
      ],
      cards: [
        { t: "Reforms hook", tag: "hook", b: "<p><b>“Vinoba gives land, HYV grows wheat, cooperatives pour milk.”</b></p>" }
      ],
      exam: ["What was the Bhoodan–Gramdan movement?", "Explain the Green Revolution and the White Revolution."]
    },
    {
      id: "issues", title: "Inputs and challenges", sub: "Why yields differ", icon: "💧", color: "#E0457B",
      quick: [
        "<b>Yields</b> depend on inputs: quality seeds, water (irrigation), fertilisers and manure, pesticides, machinery and labour, as well as soil and climate.",
        "Small and fragmented holdings make the use of modern machinery difficult and keep incomes low.",
        "Heavy use of <b>chemical fertilisers</b> and over-pumping of <b>groundwater</b> in Green Revolution regions have degraded soils and lowered water tables.",
        "Gains of the Green Revolution were concentrated in a few regions, causing <b>regional imbalance</b>; many small farmers face debt and depend on the monsoon.",
        "Many farmers are turning to <b>organic farming</b>, crop diversification and water-saving methods such as drip irrigation."
      ],
      cards: [
        { t: "Inputs hook", tag: "hook", b: "<p><b>“Seed + water + fertiliser + labour = yield; overuse = damage.”</b></p>" }
      ],
      exam: ["Mention two harmful effects of the Green Revolution.", "Why are yields low on small holdings?"]
    }
  ],
  flashcards: [
    { k: "Types", c: "prim", q: "Slash-and-burn farming in the north-east is called…", a: "Jhumming." },
    { k: "Types", c: "prim", q: "Name for shifting cultivation in Manipur?", a: "Pamlou." },
    { k: "Types", c: "prim", q: "Name for shifting cultivation in Bastar?", a: "Dipa." },
    { k: "Types", c: "intens", q: "Why are holdings small in intensive farming?", a: "Land divided among heirs (right of inheritance)." },
    { k: "Types", c: "comm", q: "What is plantation farming?", a: "A single crop grown on a large area, commercially." },
    { k: "Seasons", c: "seasons", q: "When are rabi crops sown?", a: "October to December (winter)." },
    { k: "Seasons", c: "seasons", q: "Three paddy crops of Assam, WB, Odisha?", a: "Aus, Aman and Boro." },
    { k: "Seasons", c: "seasons", q: "Two zaid crops?", a: "Watermelon, muskmelon (cucumber, vegetables, fodder)." },
    { k: "Seasons", c: "seasons", q: "What helps rabi crops in winter?", a: "Rain from western temperate cyclones." },
    { k: "Crops", c: "food", q: "Rainfall needed for rice?", a: "Above 100 cm." },
    { k: "Crops", c: "food", q: "Rainfall needed for wheat?", a: "50–75 cm, evenly distributed." },
    { k: "Crops", c: "food", q: "Which millet is very rich in iron and calcium?", a: "Ragi." },
    { k: "Crops", c: "food", q: "How do pulses help soil?", a: "They fix nitrogen from the air." },
    { k: "Crops", c: "cash", q: "Which fibre is called the 'golden fibre'?", a: "Jute." },
    { k: "Crops", c: "cash", q: "Frost-free days needed by cotton?", a: "About 210." },
    { k: "Reforms", c: "land", q: "Who led the Bhoodan–Gramdan movement?", a: "Vinoba Bhave." },
    { k: "Reforms", c: "green", q: "Core of the Green Revolution?", a: "HYV seeds with fertilisers, irrigation, pesticides." },
    { k: "Reforms", c: "flood", q: "Operation Flood is linked to…", a: "Milk production through dairy cooperatives (White Revolution)." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "The cleared patch",
      text: "<p>In a hill village of Mizoram, a family cuts and burns a patch of forest, sows crops in the ash-rich soil, and after a few years moves to a new patch.</p>",
      qs: [
        { q: "What is this type of farming called, and what is it called in this region?", m: 2, type: "Slash and burn", c: "prim", hint: "North-east.", points: [{ p: "Primitive subsistence / slash and burn agriculture", m: 1, k: ["slash", "primitive", "shifting"] }, { p: "Jhumming", m: 1, k: ["jhum"] }], structure: ["Type, local name."], model: "<p><b>Primitive subsistence (slash and burn)</b> farming, called <b>jhumming</b> in the north-east.</p>" },
        { q: "Why do they move to a new patch?", m: 1, type: "Fertility", c: "prim", hint: "Soil.", points: [{ p: "Soil loses fertility after a few years", m: 1, k: ["fertility"] }], structure: ["One line."], model: "<p>The soil <b>loses its fertility</b> after a few harvests.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Two sowings",
      text: "<p>A Punjab farmer sows wheat in November and harvests it in April. In July, after the monsoon arrives, he sows paddy.</p>",
      qs: [
        { q: "Name the two cropping seasons described.", m: 2, type: "Seasons", c: "seasons", hint: "Winter, monsoon.", points: [{ p: "Wheat: rabi", m: 1, k: ["rabi"] }, { p: "Paddy: kharif", m: 1, k: ["kharif"] }], structure: ["Two seasons."], model: "<p>Wheat is a <b>rabi</b> crop; paddy is a <b>kharif</b> crop.</p>" },
        { q: "Name one crop of the third season.", m: 1, type: "Zaid", c: "seasons", hint: "Summer.", points: [{ p: "Watermelon / muskmelon / cucumber / vegetables / fodder", m: 1, k: ["melon", "cucumber", "vegetable", "fodder"] }], structure: ["One crop."], model: "<p>The <b>zaid</b> season grows <b>watermelon</b>, muskmelon, cucumber and fodder crops.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "A crop of the wet east",
      text: "<p>On the Brahmaputra plains, a farmer's family grows the same cereal three times a year, in fields that stay hot and humid and get very heavy rain.</p>",
      qs: [
        { q: "Name the crop and its three local crops.", m: 2, type: "Rice", c: "food", hint: "Aus…", points: [{ p: "Rice (paddy)", m: 1, k: ["rice", "paddy"] }, { p: "Aus, Aman, Boro", m: 1, k: ["aus", "aman", "boro"] }], structure: ["Crop, names."], model: "<p><b>Rice</b>; the three crops are <b>Aus, Aman and Boro</b>.</p>" },
        { q: "State its temperature and rainfall needs.", m: 1, type: "Conditions", c: "food", hint: "25°C, 100 cm.", points: [{ p: "Above 25°C, high humidity, over 100 cm rain", m: 1, k: ["25", "100"] }], structure: ["One line."], model: "<p>Temperature above <b>25°C</b>, high humidity and annual rainfall above <b>100 cm</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "The gift of land",
      text: "<p>In 1951, a frail old man walking from village to village in Telangana asked landlords to give land to the landless. Some gave fields; a few gave entire villages.</p>",
      qs: [
        { q: "Name the man and the movement.", m: 2, type: "Bhoodan", c: "land", hint: "Follower of Gandhi.", points: [{ p: "Vinoba Bhave", m: 1, k: ["vinoba"] }, { p: "Bhoodan–Gramdan movement", m: 1, k: ["bhoodan", "gramdan"] }], structure: ["Man, movement."], model: "<p><b>Vinoba Bhave</b>; the <b>Bhoodan–Gramdan</b> movement.</p>" },
        { q: "Why was it called a 'bloodless revolution'?", m: 1, type: "Meaning", c: "land", hint: "Voluntary.", points: [{ p: "Land was given voluntarily, without violence", m: 1, k: ["voluntar", "without violence", "peace"] }], structure: ["One line."], model: "<p>Land was redistributed <b>voluntarily and peacefully</b>, without force.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Rich harvests, falling wells",
      text: "<p>In the 1970s a Haryana village doubled its wheat output with new seeds, canal water and fertiliser. Today its farmers dig ever-deeper tubewells, and soil tests show falling fertility.</p>",
      qs: [
        { q: "Name the change of the 1970s and explain one benefit and two problems it caused.", m: 3, type: "Green Revolution", c: "green", hint: "HYV.", points: [{ p: "Green Revolution with HYV seeds, fertilisers, irrigation; higher production (esp. wheat)", m: 1, k: ["green revolution", "hyv", "production"] }, { p: "Overuse of groundwater; falling water table", m: 1, k: ["groundwater", "water table", "tubewell"] }, { p: "Soil degradation from chemicals / regional imbalance", m: 1, k: ["soil", "chemical", "regional"] }], structure: ["Name and benefit, two problems."], model: "<p>The <b>Green Revolution</b>: package technology of <b>HYV seeds</b>, chemical fertilisers and irrigation sharply raised production, especially of wheat.</p><p>But <b>over-use of groundwater</b> has lowered water tables, and heavy use of <b>chemicals</b> has reduced soil fertility; its gains were also limited to a few regions, causing <b>regional imbalance</b>.</p>" }
      ]
    },
    {
      id: "c6", lvl: 3, title: "Quote the lines",
      text: "<p>A report on two farms says: in Assam, <i>\"one company grows only tea on 500 hectares, employs migrant workers and sends its leaves to a factory on the estate\"</i>. In a crowded village of Bihar, <i>\"a family farms its tiny plot all year with heavy fertiliser and irrigation, mainly to feed itself\"</i>.</p>",
      qs: [
        { q: "Identify the two types of farming. Quote the lines and explain each.", m: 4, type: "Identify + quote + explain", c: "comm", ans: "Plantation agriculture and intensive subsistence farming", keys: ["plantation"], alt: "intensive",
          hint: "One crop, large area · tiny plot, high inputs, own use.",
          points: [{ p: "<b>Plantation agriculture</b> identified, with the quote about 500 hectares of tea", m: 1, k: ["plantation"] }, { p: "Explanation: single crop on a large area; capital-intensive; migrant labour; link of agriculture and industry", m: 1, k: ["single crop", "large", "capital", "migrant", "industry"] }, { p: "<b>Intensive subsistence farming</b> identified, with the quote about the tiny plot", m: 1, k: ["intensive"] }, { p: "Explanation: high population pressure; labour-intensive with high inputs and irrigation; small holdings due to inheritance", m: 1, k: ["population", "labour", "input", "inherit", "small"] }],
          structure: ["Farm 1: type, quote, explanation.", "Farm 2: type, quote, explanation."],
          model: "<p>(i) <b>Plantation agriculture</b>: <i>\"one company grows only tea on 500 hectares, employs migrant workers and sends its leaves to a factory on the estate\"</i>. A single crop is grown on a large area with capital-intensive inputs and migrant labour; it links agriculture with industry.</p><p>(ii) <b>Intensive subsistence farming</b>: <i>\"a family farms its tiny plot all year with heavy fertiliser and irrigation, mainly to feed itself\"</i>. It is practised where population pressure is high; it is labour-intensive with high doses of biochemical inputs and irrigation, and holdings are small because land is divided among heirs.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "seasons", q: "Which of these is a rabi crop?", o: ["Wheat", "Paddy", "Cotton", "Jute"], a: 0, hint: "Winter.", why: "<b>Wheat</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "prim", q: "Slash-and-burn farming in Assam, Meghalaya and Mizoram is called:", o: ["Jhumming", "Dipa", "Pamlou", "Roca"], a: 0, hint: "North-east.", why: "<b>Jhumming</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "land", q: "The Bhoodan–Gramdan movement was started by:", o: ["Vinoba Bhave", "Mahatma Gandhi", "M.S. Swaminathan", "Verghese Kurien"], a: 0, hint: "Padyatra.", why: "<b>Vinoba Bhave</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "food", q: "Rice needs annual rainfall of:", o: ["Above 100 cm", "50–75 cm", "Below 50 cm", "25–50 cm"], a: 0, hint: "Wet.", why: "<b>Above 100 cm</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "flood", q: "Operation Flood is associated with:", o: ["Milk production", "Flood control", "Fish farming", "Wheat production"], a: 0, hint: "White Revolution.", why: "<b>Milk</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "cash", q: "Jute is known as the:", o: ["Golden fibre", "White gold", "Black gold", "Silver fibre"], a: 0, hint: "Colour.", why: "<b>Golden fibre</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "comm", q: "Rice is a commercial crop in Punjab but a subsistence crop in:", o: ["Odisha", "Haryana", "Gujarat", "Rajasthan"], a: 0, hint: "Eastern state.", why: "<b>Odisha</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "food", q: "Which millet is very rich in iron, calcium and other micro-nutrients?", o: ["Ragi", "Jowar", "Bajra", "Maize"], a: 0, hint: "Dry regions.", why: "<b>Ragi</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "food", q: "Pulses are often grown in rotation with other crops.", r: "Most pulses are leguminous and fix nitrogen from the air.", a: 0, hint: "Soil fertility.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "seasons", q: "Rabi crops do well in north-west India.", r: "Winter rainfall from western temperate cyclones helps them.", a: 0, hint: "Winter rain.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "intens", q: "Landholdings in intensive subsistence farming are large.", r: "The right of inheritance divides land among successive generations.", a: 3, hint: "Divided land.", why: "A is false (holdings are small); R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "seasons", q: "Kharif crops are sown with the onset of the monsoon.", a: true, hint: "Monsoon.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "comm", q: "In plantation agriculture a single crop is grown on a large area.", a: true, hint: "Tea estates.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "seasons", q: "Watermelon is a typical rabi crop.", a: false, hint: "Summer.", why: "False: it is a <b>zaid</b> crop." },
    { id: "q15", t: "match", d: "E", m: 4, c: "seasons", q: "Match the crop with its season.", pairs: [["Wheat", "Rabi"], ["Paddy", "Kharif"], ["Watermelon", "Zaid"], ["Mustard", "Rabi (oilseed)"]], hint: "Seasons.", why: "Standard pairs." },
    { id: "q16", t: "match", d: "M", m: 4, c: "prim", q: "Match the local name of shifting cultivation with its region.", pairs: [["Jhumming", "Assam, Meghalaya, Mizoram, Nagaland"], ["Pamlou", "Manipur"], ["Dipa", "Bastar, Chhattisgarh"], ["Milpa", "Mexico and Central America"]], hint: "Names.", why: "Standard names." },
    { id: "q17", t: "match", d: "M", m: 4, c: "green", q: "Match the reform with its focus.", pairs: [["Green Revolution", "HYV seeds and fertilisers"], ["Operation Flood", "Milk through dairy cooperatives"], ["Bhoodan", "Land gifted to the landless"], ["Kisan Credit Card", "Easy credit for farmers"]], hint: "Reforms.", why: "Standard pairs." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "food", q: "Rice needs a temperature above ______°C.", acc: ["25"], hint: "Hot.", why: "<b>25°C</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "food", q: "Wheat needs ______ cm of evenly distributed rainfall.", acc: ["50-75", "50 to 75", "50–75"], hint: "Moderate.", why: "<b>50–75 cm</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "cash", q: "Cotton needs about ______ frost-free days.", acc: ["210"], hint: "Over 200.", why: "<b>210</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "cash", q: "Coffee in India was first grown in the ______ Hills.", acc: ["baba budan"], hint: "Karnataka.", why: "<b>Baba Budan</b> Hills." },
    { id: "q22", t: "short", d: "E", m: 1, c: "seasons", q: "Name the short summer season between rabi and kharif.", acc: ["zaid"], hint: "Melons.", why: "<b>Zaid</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "green", q: "What does HYV stand for?", acc: ["high yielding variety", "high yielding varieties", "high-yielding variety"], hint: "Seeds.", why: "<b>High yielding variety</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "seasons", q: "Distinguish between rabi and kharif crops.", hint: "Sowing, harvesting, examples.", why: "", points: [{ p: "Rabi sown Oct–Dec (winter); kharif sown with the monsoon", m: 1, k: ["winter", "october", "monsoon"] }, { p: "Rabi harvested April–June; kharif harvested Sept–Oct", m: 1, k: ["april", "september", "harvest"] }, { p: "Examples: rabi — wheat, barley, gram, mustard; kharif — paddy, maize, cotton, jute", m: 1, k: ["wheat", "paddy", "rice"] }], model: "<p><b>Rabi</b> crops are sown in winter (October–December) and harvested in summer (April–June); e.g. <b>wheat, barley, peas, gram, mustard</b>.</p><p><b>Kharif</b> crops are sown with the onset of the <b>monsoon</b> and harvested in September–October; e.g. <b>paddy, maize, jowar, bajra, cotton, jute, groundnut</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "land", q: "What institutional reforms were introduced in Indian agriculture after independence?", hint: "Zamindari, consolidation, cooperation.", why: "", points: [{ p: "Abolition of zamindari / intermediaries; land ceilings", m: 1, k: ["zamindar", "intermediar", "ceiling"] }, { p: "Consolidation of holdings; collectivisation; cooperation", m: 1, k: ["consolidat", "cooperat", "collectiv"] }, { p: "Later: crop insurance, Grameen banks, KCC, MSP, weather bulletins", m: 1, k: ["insurance", "grameen", "kisan", "support price", "msp"] }], model: "<p>After independence, priority went to <b>institutional reforms</b>: <b>abolition of zamindari</b> and intermediaries, and fixing <b>land ceilings</b>; <b>consolidation of holdings</b>, collectivisation and cooperation were encouraged.</p><p>In the 1980s–90s came crop insurance, <b>Grameen banks</b>, cooperative credit, the <b>Kisan Credit Card</b>, weather bulletins and <b>minimum support prices</b>.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "food", q: "Describe the geographical conditions needed for growing rice and wheat.", hint: "Temperature, rain, regions.", why: "", points: [{ p: "Rice: above 25°C, high humidity", m: 1, k: ["25", "humid"] }, { p: "Rice: rainfall above 100 cm; irrigation in drier areas", m: 1, k: ["100", "irrigat"] }, { p: "Wheat: cool growing season, bright sunshine at ripening", m: 1, k: ["cool", "sunshine"] }, { p: "Wheat: 50–75 cm evenly distributed rain; Ganga–Satluj plains and Deccan black soil", m: 1, k: ["50", "75", "satluj", "black soil"] }], model: "<p><b>Rice</b>: a kharif crop needing high temperature (above <b>25°C</b>) and high humidity, with annual rainfall above <b>100 cm</b>; in drier areas it grows with irrigation.</p><p><b>Wheat</b>: a rabi crop needing a <b>cool growing season</b> and bright sunshine at ripening, with <b>50–75 cm</b> of evenly distributed rain. Its two zones are the <b>Ganga–Satluj plains</b> and the black soil region of the Deccan.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "comm", q: "Explain four features of plantation agriculture.", hint: "One crop, large area, capital, labour, transport.", why: "", points: [{ p: "Single crop grown on a large area", m: 1, k: ["single", "large"] }, { p: "Interface of agriculture and industry; produce processed in factories", m: 1, k: ["industr", "factor", "process"] }, { p: "Capital-intensive inputs; migrant labour", m: 1, k: ["capital", "migrant", "labour"] }, { p: "Needs developed transport and communication and markets; e.g. tea, coffee, rubber", m: 1, k: ["transport", "market", "tea", "coffee", "rubber"] }], model: "<p>(i) A <b>single crop</b> is grown on a <b>large area</b>. (ii) It has an <b>interface of agriculture and industry</b>; produce such as tea leaves is processed in factories.</p><p>(iii) It uses <b>capital-intensive inputs</b> and <b>migrant labourers</b>. (iv) It needs a well-developed network of <b>transport and communication</b>, processing industries and markets; e.g. <b>tea</b> in Assam and North Bengal, <b>coffee</b> in Karnataka, rubber, sugarcane and banana.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "green", q: "\"Indian agriculture has undergone many reforms since independence.\" Explain the land reforms, Bhoodan–Gramdan, the Green Revolution and the White Revolution, and mention two concerns that remain.", hint: "Land, gift, seeds, milk; groundwater, imbalance.", why: "", points: [{ p: "Land reforms: zamindari abolished, ceilings, consolidation", m: 1, k: ["zamindar", "ceiling", "consolidat"] }, { p: "Bhoodan–Gramdan: Vinoba Bhave; land gifted voluntarily (bloodless revolution)", m: 1, k: ["vinoba", "bhoodan", "bloodless"] }, { p: "Green Revolution: HYV seeds, fertilisers, irrigation; higher wheat output", m: 1, k: ["hyv", "green revolution"] }, { p: "White Revolution / Operation Flood: milk through dairy cooperatives", m: 1, k: ["operation flood", "white revolution", "milk"] }, { p: "Support: crop insurance, Grameen banks, KCC, MSP", m: 1, k: ["insurance", "grameen", "kisan", "msp", "support price"] }, { p: "Concerns: groundwater overuse, soil damage, regional imbalance, farmer debt", m: 1, k: ["groundwater", "imbalance", "debt", "soil"] }], model: "<p><b>Land reforms</b>: after independence, zamindari and other <b>intermediaries were abolished</b>, <b>land ceilings</b> fixed and <b>holdings consolidated</b>, though implementation was weak.</p><p><b>Bhoodan–Gramdan</b>: <b>Vinoba Bhave</b> walked from village to village; landowners gifted land (and some whole villages) to the landless — a 'bloodless revolution'.</p><p><b>Green Revolution</b>: package technology of <b>HYV seeds</b>, fertilisers, irrigation and pesticides raised output, especially of wheat in Punjab and Haryana. <b>White Revolution (Operation Flood)</b> improved milk production through <b>dairy cooperatives</b>. Support schemes such as crop insurance, Grameen banks, the Kisan Credit Card and <b>minimum support prices</b> followed.</p><p><b>Concerns</b>: <b>over-use of groundwater</b> and soil damage from chemicals, <b>regional imbalance</b> in gains, and <b>debt</b> among small farmers.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "seasons", q: "A farmer wants a quick summer crop between harvesting wheat and sowing rice. He should choose:", o: ["Watermelon or cucumber (zaid)", "Wheat again", "Jute", "Tea"], a: 0, hint: "Short summer season.", why: "<b>Zaid</b> crops." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "food", q: "A soil has lost nitrogen after years of cereals. The best next crop is:", o: ["A pulse such as moong", "More wheat", "Sugarcane", "Tea"], a: 0, hint: "Legumes.", why: "<b>Pulses</b> fix nitrogen." },
    { id: "q31", t: "case", d: "E", m: 1, c: "cash", passage: "On a hilly estate in Assam, workers pluck young leaves from bushes that grow on well-drained slopes with plenty of rain.", q: "The crop is:", o: ["Tea", "Coffee", "Jute", "Cotton"], a: 0, hint: "Beverage.", why: "<b>Tea</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "cash", passage: "Same estate.", q: "This type of farming is:", o: ["Plantation agriculture", "Jhumming", "Intensive subsistence", "Zaid farming"], a: 0, hint: "Estate.", why: "<b>Plantation</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "cash", passage: "Same crop.", q: "Which soil suits it best?", o: ["Deep, fertile, well-drained soil rich in humus", "Saline, sandy soil", "Waterlogged clay", "Rocky desert soil"], a: 0, hint: "Humus.", why: "<b>Deep, humus-rich, well-drained</b> soil." },
    { id: "q34", t: "st2", d: "E", m: 1, c: "seasons", q: "Read the statements about cropping seasons.", s1: "Rabi crops are harvested in summer from April to June.", s2: "Jute is a rabi crop.", a: 2, hint: "Monsoon crop.", why: "Statement I is true. Statement II is false: jute is a <b>kharif</b> crop." },
    { id: "q35", t: "st2", d: "M", m: 1, c: "food", q: "Read the statements about food crops.", s1: "India is the largest producer and consumer of pulses.", s2: "Most pulses fix nitrogen from the air.", a: 0, hint: "Legumes.", why: "Both are true." },
    { id: "q36", t: "st2", d: "C", m: 1, c: "prim", q: "Read the statements about farming types.", s1: "Jhumming is practised mainly in Punjab and Haryana.", s2: "Commercial farming uses few modern inputs.", a: 1, hint: "North-east; HYV.", why: "Both are false. Jhumming is practised in the <b>north-east</b>; commercial farming uses <b>high doses</b> of modern inputs." },
    { id: "q37", t: "seq", d: "M", m: 1, c: "prim", q: "Arrange the steps of slash-and-burn farming in order.", items: ["Fell and burn trees on a patch", "Mix the ashes into the soil", "Grow crops for a few years", "Move to a new patch when fertility falls"], hint: "Clear → fertilise → farm → move.", why: "Farmers clear and burn, use the ash as fertiliser, farm until fertility drops, then shift." },
    { id: "q38", t: "seq", d: "C", m: 1, c: "seasons", q: "Arrange one farming year in north India, starting from the monsoon.", items: ["Kharif sowing with the monsoon (June–July)", "Kharif harvest (September–October)", "Rabi sowing (October–December)", "Rabi harvest (April–June)"], hint: "Monsoon → autumn → winter → summer.", why: "Kharif is sown with the monsoon and cut in autumn; rabi is sown in winter and harvested in summer (zaid fits in between)." },
    { id: "q39", t: "pic", d: "E", m: 1, c: "prim", svg: `<svg viewBox="0 0 540 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="On a forested hillside, one patch has been cleared by burning; smoke rises and a farmer sows seeds in the ashes. An older patch beside it, now abandoned, is growing back with bushes."><rect width="540" height="230" fill="#f6f8ff"/><path d="M20 200 L180 70 L360 200 Z" fill="#c8f0c0" stroke="#333" stroke-width="2"/><path d="M200 200 L370 80 L520 200 Z" fill="#c8f0c0" stroke="#333" stroke-width="2"/><g fill="#2e9e5b" stroke="#333" stroke-width="1"><circle cx="70" cy="170" r="12"/><circle cx="110" cy="140" r="12"/><circle cx="440" cy="160" r="12"/><circle cx="470" cy="180" r="12"/></g><path d="M150 110 L230 110 L270 160 L120 160 Z" fill="#555" stroke="#333" stroke-width="2"/><g stroke="#999" stroke-width="4" fill="none"><path d="M170 105 C160 85 180 70 170 50"/><path d="M210 105 C200 85 220 70 210 50"/></g><circle cx="195" cy="138" r="7" fill="#ffd84d" stroke="#333" stroke-width="1.5"/><path d="M195 145 V158" stroke="#333" stroke-width="2" fill="none"/><text x="130" y="220" text-anchor="middle" font-family="Arial" font-size="12" font-weight="700">Burnt patch, new crop</text><g fill="#a8d88a" stroke="#333" stroke-width="1"><circle cx="350" cy="150" r="9"/><circle cx="375" cy="140" r="9"/><circle cx="395" cy="155" r="9"/></g><text x="420" y="220" text-anchor="middle" font-family="Arial" font-size="12" font-weight="700">Old patch growing back</text></svg>`, cap: "Farming on a forested hill", q: "Which type of farming does the picture show, and what is it called in Mizoram?", o: ["Slash-and-burn farming; jhumming", "Plantation farming; estate", "Commercial farming; Green Revolution", "Intensive farming; zaid"], a: 0, hint: "Burn, sow, move.", why: "Clearing and burning a patch, farming it and moving on is <b>slash-and-burn (primitive subsistence) farming</b>, called <b>jhumming</b> in the north-east." },
    { id: "q40", t: "pic", d: "M", m: 1, c: "seasons", svg: `<svg viewBox="0 0 540 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A timeline of the year with three coloured bands. Band X runs from October to April with a wheat icon. Band Y runs from June to September with a rice icon and rain clouds. Band Z is a short band in May with a watermelon."><rect width="540" height="230" fill="#f6f8ff"/><path d="M30 150 H510" stroke="#333" stroke-width="2" fill="none"/><g font-family="Arial" font-size="11" text-anchor="middle"><text x="50" y="172">Jan</text><text x="130" y="172">Mar</text><text x="210" y="172">May</text><text x="290" y="172">Jul</text><text x="370" y="172">Sep</text><text x="450" y="172">Nov</text></g><rect x="30" y="110" width="140" height="30" fill="#ffd84d" stroke="#333" stroke-width="1.5"/><rect x="410" y="110" width="100" height="30" fill="#ffd84d" stroke="#333" stroke-width="1.5"/><text x="100" y="131" text-anchor="middle" font-family="Arial" font-size="13" font-weight="800">X (wheat)</text><text x="460" y="131" text-anchor="middle" font-family="Arial" font-size="13" font-weight="800">X</text><rect x="250" y="70" width="140" height="30" fill="#7cc6ff" stroke="#333" stroke-width="1.5"/><text x="320" y="91" text-anchor="middle" font-family="Arial" font-size="13" font-weight="800">Y (rice)</text><g fill="#fff" stroke="#333" stroke-width="1.5"><circle cx="280" cy="45" r="12"/><circle cx="298" cy="40" r="14"/><circle cx="316" cy="45" r="12"/></g><rect x="185" y="110" width="50" height="30" fill="#ff8fb8" stroke="#333" stroke-width="1.5"/><text x="210" y="131" text-anchor="middle" font-family="Arial" font-size="13" font-weight="800">Z</text><text x="270" y="205" text-anchor="middle" font-family="Arial" font-size="12" font-weight="700">Z: watermelon, cucumber</text></svg>`, cap: "Three crop bands across a year", q: "Identify X, Y and Z.", o: ["X rabi, Y kharif, Z zaid", "X kharif, Y rabi, Z zaid", "X zaid, Y kharif, Z rabi", "X kharif, Y zaid, Z rabi"], a: 0, hint: "Winter wheat, monsoon rice, summer melons.", why: "Winter wheat is <b>rabi</b>, monsoon rice is <b>kharif</b>, and the short summer melon season is <b>zaid</b>." },
    { id: "q41", t: "mcq", d: "M", m: 1, c: "seasons", q: "Which of the following are kharif crops?", list: ["Paddy", "Cotton", "Wheat", "Groundnut"], o: ["(i), (ii) and (iv)", "(i) and (iii)", "(ii) and (iii)", "All of these"], a: 0, hint: "One is a winter crop.", why: "Paddy, cotton and groundnut are kharif; <b>wheat</b> is rabi." },
    { id: "q42", t: "mcq", d: "C", m: 1, c: "comm", q: "Which of the following is <b>NOT</b> a feature of plantation agriculture?", o: ["Many crops grown on tiny plots for family use", "Single crop on a large area", "Capital-intensive inputs", "Link between agriculture and industry"], a: 0, hint: "That's subsistence farming.", why: "Tiny plots for family use describe <b>subsistence</b> farming, not plantations." },
    { id: "q43", t: "sa4", d: "M", m: 4, any: 4, c: "flood", q: "Explain any four measures taken by the government to support farmers.", hint: "Insurance, banks, KCC, MSP, weather, land reforms.", why: "", points: [{ p: "Crop insurance against drought, flood, cyclone, fire, disease", m: 1, k: ["insurance"] }, { p: "Grameen banks and cooperative credit at low interest", m: 1, k: ["grameen", "cooperative", "loan", "credit"] }, { p: "Kisan Credit Card and Personal Accident Insurance Scheme", m: 1, k: ["kisan", "kcc", "accident"] }, { p: "Minimum support prices and remunerative prices", m: 1, k: ["support price", "msp"] }, { p: "Weather bulletins and agricultural programmes on radio and TV", m: 1, k: ["weather", "radio", "television", "tv"] }, { p: "Land reforms: abolition of zamindari, consolidation", m: 1, k: ["zamindar", "consolidat", "land reform"] }], model: "<p>(i) <b>Crop insurance</b> against drought, flood, cyclone, fire and disease. (ii) <b>Grameen banks</b>, cooperative societies and banks giving <b>loans at low interest</b>.</p><p>(iii) The <b>Kisan Credit Card</b> and Personal Accident Insurance Scheme. (iv) <b>Minimum support prices</b> for important crops to check exploitation by middlemen.</p><p>(Also: special weather bulletins and farm programmes on radio and TV; land reforms.)</p>" }
  ],
  find: {
    mcq: [
      { s: "Burn a forest patch, farm, move on.", o: ["Primitive subsistence farming", "Plantation", "Commercial farming", "Zaid"], a: 0, c: "prim", d: "E", why: "<b>Slash and burn</b>." },
      { s: "Dipa in Bastar.", o: ["Shifting cultivation", "Green Revolution", "Operation Flood", "Plantation"], a: 0, c: "prim", d: "C", why: "<b>Dipa</b>." },
      { s: "Tiny plot, heavy fertiliser, family food.", o: ["Intensive subsistence farming", "Plantation", "Jhumming", "Zaid"], a: 0, c: "intens", d: "M", why: "<b>Intensive</b>." },
      { s: "Rice sold in markets from Punjab farms.", o: ["Commercial farming", "Jhumming", "Bhoodan", "Zaid"], a: 0, c: "comm", d: "E", why: "<b>Commercial</b>." },
      { s: "One crop on a huge estate with a factory.", o: ["Plantation", "Intensive subsistence", "Jhumming", "Rabi"], a: 0, c: "comm", d: "M", why: "<b>Plantation</b>." },
      { s: "Sown in November, cut in April.", o: ["Rabi", "Kharif", "Zaid", "Aus"], a: 0, c: "seasons", d: "E", why: "<b>Rabi</b>." },
      { s: "Sown when the monsoon arrives.", o: ["Kharif", "Rabi", "Zaid", "Boro"], a: 0, c: "seasons", d: "E", why: "<b>Kharif</b>." },
      { s: "Melons in the summer gap.", o: ["Zaid", "Rabi", "Kharif", "Plantation"], a: 0, c: "seasons", d: "M", why: "<b>Zaid</b>." },
      { s: "Above 25°C and 100 cm rain.", o: ["Rice", "Wheat", "Bajra", "Gram"], a: 0, c: "food", d: "M", why: "<b>Rice</b>." },
      { s: "Legumes that fix nitrogen.", o: ["Pulses", "Jute", "Tea", "Wheat"], a: 0, c: "food", d: "M", why: "<b>Pulses</b>." },
      { s: "Golden fibre of Bengal.", o: ["Jute", "Cotton", "Rubber", "Coffee"], a: 0, c: "cash", d: "E", why: "<b>Jute</b>." },
      { s: "Black soil and 210 frost-free days.", o: ["Cotton", "Rice", "Tea", "Ragi"], a: 0, c: "cash", d: "C", why: "<b>Cotton</b>." },
      { s: "New seeds double wheat output.", o: ["Green Revolution", "Operation Flood", "Bhoodan", "Jhumming"], a: 0, c: "green", d: "E", why: "<b>Green Revolution</b>." },
      { s: "Landlords gift fields to the landless.", o: ["Bhoodan–Gramdan", "Green Revolution", "Operation Flood", "Plantation"], a: 0, c: "land", d: "M", why: "<b>Bhoodan</b>." },
      { s: "Village dairy cooperatives collect milk.", o: ["Operation Flood", "Green Revolution", "Zaid", "Jhumming"], a: 0, c: "flood", d: "M", why: "<b>White Revolution</b>." },
      { s: "Zamindars removed, holdings combined.", o: ["Land reforms", "Plantation", "Zaid", "Pulses"], a: 0, c: "land", d: "C", why: "<b>Land reforms</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Jhumming.", "Primitive subsistence (slash and burn) farming", "prim"], ["Tea estate.", "Commercial and plantation farming", "comm"], ["Aus, Aman, Boro.", "Cropping seasons: rabi, kharif, zaid", "seasons"], ["Ragi.", "Food crops: rice, wheat, millets, pulses", "food"], ["HYV seeds.", "Green Revolution", "green"], ["Vinoba Bhave.", "Land reforms and Bhoodan", "land"]] }
    ],
    wrong: [
      { stmts: ["Wheat is a rabi crop.", "Paddy is a kharif crop.", "Watermelon is a kharif crop.", "Mustard is a rabi crop."], a: 2, c: "seasons", why: "Watermelon is a <b>zaid</b> crop." },
      { stmts: ["Rice needs over 100 cm rain.", "Wheat needs 50–75 cm rain.", "Pulses reduce soil fertility.", "Ragi is rich in iron and calcium."], a: 2, c: "food", why: "Pulses <b>restore</b> fertility by fixing nitrogen." },
      { stmts: ["Vinoba Bhave led Bhoodan.", "Operation Flood raised milk output.", "The Green Revolution used HYV seeds.", "Jhumming is practised in Punjab."], a: 3, c: "prim", why: "Jhumming is practised in the <b>north-east</b>." }
    ],
    para: [
      { target: "Green Revolution", c: "green", sents: ["An old farmer in Ludhiana showed us his fields.", "In the 1970s he switched to new high-yielding seeds, fertiliser and tubewell water, and his wheat harvest doubled.", "His tractor was red.", "His grandson studies in Canada."], a: 1, why: "<b>Green Revolution</b>." },
      { target: "Operation Flood and institutional support", c: "flood", sents: ["Every morning women queue at the village centre.", "They pour milk into the cooperative's cans and are paid fairly every week.", "The road is dusty.", "A dog sleeps under a cart."], a: 1, why: "<b>Dairy cooperatives</b>." },
      { target: "Cropping seasons: rabi, kharif, zaid", c: "seasons", sents: ["A Bihar family rested after the April harvest.", "Before the monsoon, they quickly planted cucumbers and melons in the empty field.", "The children swam in the pond.", "Mangoes were ripening."], a: 1, why: "<b>Zaid</b>." }
    ],
    explain: [
      { s: "Jhum farmers keep moving.", o: ["Soil fertility falls after a few harvests", "Government orders it", "They prefer travel", "Rice needs new land daily"], a: 0, c: "prim", why: "<b>Fertility</b>." },
      { s: "Holdings are tiny in crowded villages.", o: ["Land is divided among heirs", "Farmers sell land each year", "Plantations take it", "Zamindars still own it"], a: 0, c: "intens", why: "<b>Inheritance</b>." },
      { s: "Rabi crops thrive in the north-west.", o: ["Western cyclones bring winter rain", "Monsoon is heaviest there in winter", "It never gets cold", "Jhumming"], a: 0, c: "seasons", why: "<b>Western cyclones</b>." },
      { s: "Water tables fall in Punjab.", o: ["Heavy groundwater use for irrigation", "Too much rain", "Jhumming", "Tea estates"], a: 0, c: "green", why: "<b>Over-pumping</b>." }
    ]
  },
  anims: [
    { id: "a1", t: "Types of farming", icon: "🌾", scenes: [
      { k: "title", h: "Agriculture", sub: "India's oldest economic activity", say: "Agriculture is one of India's oldest economic activities; about two-thirds of the population is engaged in it." },
      { k: "flow", h: "From subsistence to commercial", items: [{ t: "Primitive subsistence", s: "Slash and burn, jhumming" }, { t: "Intensive subsistence", s: "Tiny plots, high inputs" }, { t: "Commercial", s: "HYV seeds, fertilisers" }, { t: "Plantation", s: "One crop, large area" }], say: "Farming ranges from primitive slash-and-burn farming and intensive subsistence farming to commercial farming and plantations." } ] },
    { id: "a2", t: "Three seasons", icon: "🗓️", scenes: [
      { k: "cycle", h: "The cropping year", center: "Crop seasons", items: [{ i: "🌧️", t: "Kharif", s: "Monsoon: paddy, cotton" }, { i: "❄️", t: "Rabi", s: "Winter: wheat, mustard" }, { i: "☀️", t: "Zaid", s: "Summer: melons, fodder" }], say: "Kharif crops are sown with the monsoon, rabi crops in winter, and zaid crops in the short summer season." } ] },
    { id: "a3", t: "Rice and wheat", icon: "🍚", scenes: [
      { k: "compare", h: "Two great cereals", left: { h: "Rice", items: ["Kharif crop", "Above 25°C, humid", "Over 100 cm rain", "Plains of north and north-east, coasts, deltas"] }, right: { h: "Wheat", items: ["Rabi crop", "Cool season, sunny ripening", "50–75 cm rain", "Ganga–Satluj plains, Deccan black soil"] }, say: "Rice is a kharif crop needing heat, humidity and over a hundred centimetres of rain. Wheat is a rabi crop needing a cool season and fifty to seventy-five centimetres of rain." } ] },
    { id: "a4", t: "Reforms", icon: "🚜", scenes: [
      { k: "hub", h: "Changing Indian farming", center: "Reforms", items: [{ t: "Land reforms", s: "Zamindari abolished" }, { t: "Bhoodan", s: "Vinoba Bhave" }, { t: "Green Revolution", s: "HYV seeds" }, { t: "Operation Flood", s: "Milk cooperatives" }, { t: "Support", s: "KCC, insurance, MSP" }], say: "Land reforms, the Bhoodan movement, the Green and White Revolutions and support like credit cards, insurance and minimum support prices changed Indian farming." },
      { k: "quote", h: "A bloodless revolution.", icon: "🕊️", say: "The Bhoodan–Gramdan movement, in which landowners gave land voluntarily to the landless, was called a bloodless revolution." } ] },
    { id: "a5", t: "Costs of growth", icon: "⚠️", scenes: [
      { k: "bullets", h: "Challenges today", items: [{ i: "💧", t: "Falling groundwater" }, { i: "🧪", t: "Soil damage from chemicals" }, { i: "🗺️", t: "Regional imbalance" }, { i: "💸", t: "Farmers' debt" }, { i: "🌱", t: "Shift to organic, diversified farming" }], say: "Over-pumping of groundwater, soil damage, regional imbalance and debt are today's challenges; many farmers are turning to organic and diversified farming." } ] }
  ]
});
