/* Revision Arena · Class X SST · Geography Chapter 2 · Forest and Wildlife Resources (rationalised syllabus). Original cases; facts checked against NCERT. */
NFArena.register({
  id: "sst10-geo2", cls: "X", subject: "Social Science (SST)", unit: "Geography · Chapter", num: "2",
  title: "Forest and Wildlife Resources",
  tagline: "India's biodiversity, the IUCN categories of species, why forests and wildlife are declining, how forests are classified, and how laws and communities protect them.",
  notesLink: "../#sst10-geo2",
  concepts: {
    bio: { n: "Biodiversity of India", s: "bio" },
    iucn: { n: "IUCN categories of species", s: "bio" },
    loss: { n: "Causes of depletion", s: "loss" },
    proj: { n: "Development projects and mining", s: "loss" },
    law: { n: "Wildlife Protection Act and Project Tiger", s: "save" },
    ftypes: { n: "Reserved, protected and unclassed forests", s: "types" },
    comm: { n: "Community conservation movements", s: "people" },
    jfm: { n: "Joint Forest Management", s: "people" },
    sacred: { n: "Sacred groves and traditions", s: "people" }
  },
  overview: {
    text: "India is one of the world's richest countries in <b>biological diversity</b>, with nearly <b>8%</b> of the world's species. The <b>IUCN</b> classifies species as normal, <b>endangered</b>, <b>vulnerable</b>, <b>rare</b>, <b>endemic</b> and <b>extinct</b>; the <b>Asiatic cheetah</b> was declared extinct in India in <b>1952</b>. Forests shrank due to colonial railways and plantations, <b>agricultural expansion</b>, shifting cultivation, large dams and <b>mining</b>. The <b>Indian Wildlife (Protection) Act, 1972</b> and <b>Project Tiger (1973)</b> are key conservation steps. Forests are classified as <b>reserved</b>, <b>protected</b> and <b>unclassed</b>. Communities protect forests through movements like <b>Chipko</b>, <b>Joint Forest Management</b> (first resolution: <b>Odisha, 1988</b>) and <b>sacred groves</b>.",
    points: [
      "Asiatic cheetah: extinct in India, 1952.",
      "Wildlife (Protection) Act: 1972; Project Tiger: 1973.",
      "Reserved forests: more than half of the total forest land.",
      "JFM began with Odisha's resolution in 1988."
    ],
    map: {
      center: "Forests and wildlife",
      branches: [
        { t: "Biodiversity", c: ["8% of species", "IUCN categories", "Cheetah extinct"] },
        { t: "Depletion", c: ["Railways, farms", "Plantations", "Dams, mining"] },
        { t: "Protection", c: ["Act 1972", "Project Tiger", "Forest types"] },
        { t: "People", c: ["Chipko, Sariska", "JFM", "Sacred groves"] }
      ]
    }
  },
  sections: [
    {
      id: "bio", title: "Biodiversity and species", sub: "IUCN categories", icon: "🐅", color: "#2F6BFF",
      quick: [
        "<b>Biodiversity</b> is the immensely rich variety of wildlife and cultivated species, diverse in form and function, closely integrated through multiple interdependencies. India has nearly <b>8%</b> of the world's species (about 1.6 million), making it one of the mega-biodiverse countries.",
        "The <b>International Union for Conservation of Nature and Natural Resources (IUCN)</b> classifies species. <b>Normal species</b> have populations considered normal for survival, e.g. cattle, sal, pine and rodents.",
        "<b>Endangered species</b> are in danger of extinction if negative factors continue, e.g. blackbuck, crocodile, Indian wild ass, Indian rhino, lion-tailed macaque and sangai (brow-antlered deer of Manipur).",
        "<b>Vulnerable species</b> have declining populations and may become endangered, e.g. blue sheep, Asiatic elephant and Gangetic dolphin. <b>Rare species</b> have small populations, e.g. Himalayan brown bear, wild Asiatic buffalo, desert fox and hornbill.",
        "<b>Endemic species</b> are found only in particular areas, usually isolated by natural barriers, e.g. Andaman teal, Nicobar pigeon, Andaman wild pig and mithun in Arunachal Pradesh. <b>Extinct species</b> are not found where they might occur, e.g. the <b>Asiatic cheetah</b> (declared extinct in India in <b>1952</b>) and the pink-head duck.",
        "The IUCN records threatened species in its <b>Red Data Book</b> (Red List), which helps decide conservation priorities."
      ],
      cards: [
        { t: "IUCN hook", tag: "hook", b: "<p><b>“N-E-V-R-E-E: Normal, Endangered, Vulnerable, Rare, Endemic, Extinct.”</b></p>" }
      ],
      exam: ["Distinguish between vulnerable and endangered species.", "What are endemic species? Give two examples."]
    },
    {
      id: "loss", title: "Why forests are disappearing", sub: "Causes of depletion", icon: "🪓", color: "#FF8A1F",
      quick: [
        "The greatest damage to Indian forests came during the <b>colonial period</b> with the expansion of the <b>railways</b>, agriculture, commercial and scientific forestry, and mining.",
        "<b>Agricultural expansion</b> continued after independence: according to the Forest Survey of India, over <b>26,000 sq km</b> of forest was converted to agricultural land between 1951 and 1980. Much tribal land was cleared for <b>shifting (slash and burn) agriculture</b>.",
        "<b>Enrichment plantations</b>, in which a single commercially valuable species is planted (e.g. teak in South India, chir pine in the Himalayas), have destroyed other species.",
        "<b>Large river valley projects</b> have cleared huge forest areas; the Narmada Sagar Project in Madhya Pradesh would inundate about 40,000 hectares of forest.",
        "<b>Mining</b>: the Buxa Tiger Reserve in West Bengal is seriously threatened by ongoing <b>dolomite mining</b>, which has disturbed the natural habitat and blocked the migration route of animals such as the great Indian elephant.",
        "Other causes: habitat destruction, hunting and poaching, over-exploitation, environmental pollution, poisoning and forest fires. Unequal access to and inequitable consumption of resources also contribute."
      ],
      cards: [
        { t: "Loss hook", tag: "hook", b: "<p><b>“Rails, farms, single-tree plantations, dams, mines.”</b></p>" }
      ],
      exam: ["How did colonial rule damage India's forests?", "How do mining and large dams harm forests and wildlife?"]
    },
    {
      id: "save", title: "Laws and Project Tiger", sub: "Conservation by the state", icon: "⚖️", color: "#12B5A6",
      quick: [
        "Conservation preserves ecological diversity and our life-support systems — water, air and soil — and the genetic diversity of plants and animals for better growth and breeding.",
        "The <b>Indian Wildlife (Protection) Act</b> was implemented in <b>1972</b>, with provisions for protecting habitats; an all-India list of protected species was published, hunting was banned, wildlife habitats were legally protected and trade in wildlife was restricted.",
        "Central and many state governments set up <b>national parks</b> and <b>wildlife sanctuaries</b>, and launched projects for specific animals such as the tiger, one-horned rhinoceros, Kashmir stag (hangul), crocodiles, Asiatic lion and others.",
        "Tigers in India dropped from about <b>55,000</b> at the turn of the 20th century to <b>1,827</b> in 1973, due to poaching for skins and bones, shrinking habitat, depleting prey and growing human population.",
        "<b>Project Tiger</b>, launched in <b>1973</b>, is one of the well-publicised wildlife campaigns in the world. Tiger reserves include <b>Corbett</b> National Park (Uttarakhand), <b>Sundarbans</b> National Park (West Bengal), <b>Bandhavgarh</b> (Madhya Pradesh), <b>Sariska</b> (Rajasthan), <b>Manas</b> (Assam) and <b>Periyar</b> (Kerala).",
        "Conservation projects now focus on biodiversity rather than a few species; insects too have begun to find a place in planning."
      ],
      cards: [
        { t: "Law hook", tag: "hook", b: "<p><b>“1972 Act, 1973 Tiger: 55,000 fell to 1,827.”</b></p>" }
      ],
      exam: ["What were the provisions of the Wildlife Protection Act, 1972?", "Why was Project Tiger launched?"]
    },
    {
      id: "types", title: "Types of forests", sub: "How the state classifies them", icon: "🌳", color: "#7B4DFF",
      quick: [
        "In India much of the forest and wildlife is owned or managed by the government through the Forest Department. Forests are classified into three categories.",
        "<b>Reserved forests</b>: more than half of the total forest land. They are regarded as the most valuable for conserving forest and wildlife resources.",
        "<b>Protected forests</b>: almost one-third of the total forest area, protected from any further depletion.",
        "<b>Unclassed forests</b>: other forests and wastelands belonging to both the government and private individuals and communities. North-eastern states and parts of Gujarat have a very high share of forests under local communities.",
        "Reserved and protected forests are also called <b>permanent forest estates</b>, maintained for timber, other forest produce and protection. <b>Madhya Pradesh</b> has the largest area under permanent forests (75% of its total forest area). Jammu and Kashmir, Andhra Pradesh, Uttarakhand, Kerala, Tamil Nadu, West Bengal and Maharashtra also have large shares of reserved forests."
      ],
      cards: [
        { t: "Types hook", tag: "hook", b: "<p><b>“Reserved > half, Protected ≈ one-third, Unclassed = the rest.”</b></p>" }
      ],
      exam: ["Distinguish between reserved and protected forests.", "What are unclassed forests?"]
    },
    {
      id: "people", title: "People and conservation", sub: "Communities protect forests", icon: "🤝", color: "#E0457B",
      quick: [
        "Conservation strategies are not new: in many areas local communities protect habitats along with government officials, recognising that only this will secure their own livelihood.",
        "In <b>Sariska Tiger Reserve</b>, Rajasthan, villagers fought against mining by citing the Wildlife Protection Act. In <b>Alwar district</b>, Rajasthan, inhabitants of five villages declared 1,200 hectares of forest as the <b>Bhairodev Dakav 'Sonchuri'</b>, with their own rules banning hunting and protecting wildlife from outside encroachment.",
        "The famous <b>Chipko movement</b> in the Himalayas resisted deforestation and showed that community afforestation with indigenous species can succeed. Farmers and citizens' groups like the <b>Beej Bachao Andolan</b> in Tehri and <b>Navdanya</b> show that diversified crops can be grown without synthetic chemicals.",
        "<b>Joint Forest Management (JFM)</b> involves local communities in the management and restoration of degraded forests. It has been formally in place since <b>1988</b>, when <b>Odisha</b> passed the first resolution. Village institutions protect degraded forest land, and in return members get non-timber forest produce and a share in the timber harvested.",
        "<b>Sacred groves</b>: certain trees and forest patches are protected by tradition. The <b>Mundas and Santhals</b> of Chota Nagpur worship mahua and kadamba trees; tribals of Odisha and Bihar worship tamarind and mango trees during weddings. Around <b>Bishnoi</b> villages in Rajasthan, herds of blackbuck, nilgai and peacocks are seen protected by the community."
      ],
      cards: [
        { t: "People hook", tag: "hook", b: "<p><b>“Sariska fights mines, Alwar's Sonchuri, Chipko hugs, Odisha JFM 1988, Bishnoi blackbuck.”</b></p>" }
      ],
      exam: ["What is Joint Forest Management?", "Describe the role of communities in conserving forests and wildlife."]
    }
  ],
  flashcards: [
    { k: "Bio", c: "bio", q: "Share of the world's species found in India?", a: "Nearly 8%." },
    { k: "IUCN", c: "iucn", q: "Two examples of endangered species?", a: "Blackbuck, crocodile, Indian wild ass, Indian rhino, lion-tailed macaque." },
    { k: "IUCN", c: "iucn", q: "Two examples of vulnerable species?", a: "Blue sheep, Asiatic elephant, Gangetic dolphin." },
    { k: "IUCN", c: "iucn", q: "Endemic species of Arunachal Pradesh?", a: "Mithun." },
    { k: "IUCN", c: "iucn", q: "When was the Asiatic cheetah declared extinct in India?", a: "1952." },
    { k: "IUCN", c: "iucn", q: "Where does IUCN record threatened species?", a: "In the Red Data Book (Red List)." },
    { k: "Loss", c: "loss", q: "Forest land turned to farms in 1951–80?", a: "Over 26,000 sq km." },
    { k: "Loss", c: "loss", q: "Plantation of a single valuable species is called…", a: "Enrichment plantation." },
    { k: "Loss", c: "proj", q: "Which tiger reserve is threatened by dolomite mining?", a: "Buxa Tiger Reserve, West Bengal." },
    { k: "Law", c: "law", q: "Year of the Indian Wildlife (Protection) Act?", a: "1972." },
    { k: "Law", c: "law", q: "Year Project Tiger was launched?", a: "1973." },
    { k: "Law", c: "law", q: "Tiger population in 1973?", a: "1,827." },
    { k: "Types", c: "ftypes", q: "Share of reserved forests in forest land?", a: "More than half." },
    { k: "Types", c: "ftypes", q: "State with the largest area under permanent forests?", a: "Madhya Pradesh." },
    { k: "People", c: "comm", q: "Community-declared sanctuary in Alwar?", a: "Bhairodev Dakav 'Sonchuri'." },
    { k: "People", c: "jfm", q: "First state to pass a JFM resolution, and when?", a: "Odisha, 1988." },
    { k: "People", c: "sacred", q: "Trees worshipped by the Mundas and Santhals?", a: "Mahua and kadamba." },
    { k: "People", c: "comm", q: "Movement in Tehri to save seeds?", a: "Beej Bachao Andolan." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "The missing hunter",
      text: "<p>A wildlife guide tells tourists that a fast spotted cat once roamed India's grasslands but has not been seen in the wild here for decades; the government declared it gone in 1952.</p>",
      qs: [
        { q: "Name the animal and its IUCN category in India.", m: 2, type: "Extinct", c: "iucn", hint: "1952.", points: [{ p: "Asiatic cheetah", m: 1, k: ["cheetah"] }, { p: "Extinct species", m: 1, k: ["extinct"] }], structure: ["Animal, category."], model: "<p>The <b>Asiatic cheetah</b>, an <b>extinct</b> species in India (declared 1952).</p>" },
        { q: "Give one example of an endangered species.", m: 1, type: "Endangered", c: "iucn", hint: "Danger of extinction.", points: [{ p: "Blackbuck / crocodile / Indian wild ass / Indian rhino / lion-tailed macaque / sangai", m: 1, k: ["blackbuck", "crocodile", "wild ass", "rhino", "macaque", "sangai"] }], structure: ["One example."], model: "<p>The <b>blackbuck</b> (also crocodile, Indian rhino, lion-tailed macaque).</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "The tiger count",
      text: "<p>A 1973 survey found fewer than 2,000 tigers left in India, compared with tens of thousands a century earlier. The government launched a special scheme the same year.</p>",
      qs: [
        { q: "Name the scheme and give two reasons for the fall in tiger numbers.", m: 3, type: "Project Tiger", c: "law", hint: "Poaching, habitat.", points: [{ p: "Project Tiger (1973)", m: 1, k: ["project tiger"] }, { p: "Poaching for skins and bones", m: 1, k: ["poach", "skin", "bone"] }, { p: "Shrinking habitat / depleting prey / growing human population", m: 1, k: ["habitat", "prey", "population"] }], structure: ["Scheme, two reasons."], model: "<p><b>Project Tiger</b> (1973). Tiger numbers fell because of <b>poaching</b> for skins and bones and the <b>shrinking of habitat</b>, depleting prey base and growing human population.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "A teak forest",
      text: "<p>A hillside in South India was cleared of its mixed natural forest and planted with long rows of teak, because teak timber sells well.</p>",
      qs: [
        { q: "What is this practice called? How does it harm biodiversity?", m: 2, type: "Plantation", c: "loss", hint: "One species.", points: [{ p: "Enrichment plantation", m: 1, k: ["enrichment"] }, { p: "Single species replaces many; other species are destroyed", m: 1, k: ["single", "one species", "destroy", "other species"] }], structure: ["Name, harm."], model: "<p><b>Enrichment plantation</b>: a single commercially valuable species is planted, so the many other species of the natural forest are <b>destroyed</b>.</p>" },
        { q: "Give one other example of such a plantation.", m: 1, type: "Example", c: "loss", hint: "Himalayas.", points: [{ p: "Chir pine in the Himalayas", m: 1, k: ["chir", "pine"] }], structure: ["One example."], model: "<p><b>Chir pine</b> in the Himalayas.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "The village rules",
      text: "<p>In a district of Rajasthan, people of five villages set aside a large forest, made their own rules against hunting, and stopped outsiders from cutting trees there.</p>",
      qs: [
        { q: "Name this community sanctuary and the district.", m: 2, type: "Sonchuri", c: "comm", hint: "Alwar.", points: [{ p: "Bhairodev Dakav 'Sonchuri'", m: 1, k: ["bhairodev", "sonchuri"] }, { p: "Alwar district, Rajasthan", m: 1, k: ["alwar"] }], structure: ["Name, place."], model: "<p>The <b>Bhairodev Dakav 'Sonchuri'</b> (about 1,200 hectares) in <b>Alwar district</b>, Rajasthan.</p>" },
        { q: "What does this show about conservation?", m: 1, type: "Lesson", c: "comm", hint: "Local people.", points: [{ p: "Local communities can protect habitats; their livelihood depends on it", m: 1, k: ["communit", "local", "livelihood"] }], structure: ["One line."], model: "<p>Local <b>communities</b> can protect habitats effectively, since their own <b>livelihood</b> depends on the forest.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Shared forest",
      text: "<p>A village committee in Odisha guards a degraded forest patch from illegal felling. In return, the forest department lets members collect fallen wood, leaves and fruit and gives them a share of timber when it is harvested.</p>",
      qs: [
        { q: "Identify the programme and explain how it works. When did it begin?", m: 3, type: "JFM", c: "jfm", hint: "1988.", points: [{ p: "Joint Forest Management", m: 1, k: ["joint forest management", "jfm"] }, { p: "Local communities protect and restore degraded forests with the forest department", m: 1, k: ["communit", "degraded", "protect"] }, { p: "Members get non-timber forest produce and a share of timber; began with Odisha's resolution in 1988", m: 1, k: ["non-timber", "share", "1988"] }], structure: ["Name, working, start."], model: "<p><b>Joint Forest Management (JFM)</b>. Local village institutions protect and restore <b>degraded</b> forest land managed by the forest department. In return, members get <b>non-timber forest produce</b> and a <b>share of the timber</b> harvested. It began formally in <b>1988</b> with Odisha's first resolution.</p>" }
      ]
    },
    {
      id: "c6", lvl: 3, title: "Quote the lines",
      text: "<p>A report notes that in one reserve <i>\"villagers marched against new quarries, using the wildlife law to stop the mining\"</i>, while in another state <i>\"tribal families tie threads around mango and tamarind trees during weddings, and no one cuts them\"</i>.</p>",
      qs: [
        { q: "Identify the two ways of conserving forests shown. Quote the lines and explain each.", m: 4, type: "Identify + quote + explain", c: "comm", ans: "Community protest using the Wildlife Protection Act (as in Sariska) and sacred groves / traditional worship of trees", keys: ["sariska", "wildlife protection act", "community"], alt: "sacred",
          hint: "Villagers vs mining · trees worshipped at weddings.",
          points: [{ p: "<b>Community action under the Wildlife Protection Act</b> (as in Sariska) identified, with the quote about stopping mining", m: 1, k: ["sariska", "wildlife protection", "community", "mining"] }, { p: "Explanation: local people protect habitats and use laws against threats like mining", m: 1, k: ["local", "habitat", "law", "protect"] }, { p: "<b>Sacred groves / tree worship</b> identified, with the quote about mango and tamarind", m: 1, k: ["sacred", "worship", "tamarind", "mango"] }, { p: "Explanation: religious and cultural traditions keep certain trees and forest patches untouched", m: 1, k: ["tradition", "religio", "cultur", "untouched", "nature worship"] }],
          structure: ["Way 1: name, quote, explanation.", "Way 2: name, quote, explanation."],
          model: "<p>(i) <b>Community action under the Wildlife Protection Act</b>: <i>\"villagers marched against new quarries, using the wildlife law to stop the mining\"</i>. As in the <b>Sariska Tiger Reserve</b>, local people protect their habitat and use the law against threats such as mining.</p><p>(ii) <b>Sacred groves / tree worship</b>: <i>\"tribal families tie threads around mango and tamarind trees during weddings, and no one cuts them\"</i>. Tribals of Odisha and Bihar worship tamarind and mango trees; such <b>traditions</b> of nature worship keep trees and forest patches untouched.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "law", q: "Project Tiger was launched in:", o: ["1973", "1972", "1952", "1988"], a: 0, hint: "A year after the Act.", why: "<b>1973</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "iucn", q: "The Asiatic cheetah in India is an example of:", o: ["Extinct species", "Endemic species", "Vulnerable species", "Normal species"], a: 0, hint: "1952.", why: "<b>Extinct</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "ftypes", q: "More than half of India's total forest land is:", o: ["Reserved forest", "Protected forest", "Unclassed forest", "Sacred grove"], a: 0, hint: "Most valuable.", why: "<b>Reserved</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "iucn", q: "The Gangetic dolphin is listed as a:", o: ["Vulnerable species", "Extinct species", "Normal species", "Endemic species"], a: 0, hint: "Declining.", why: "<b>Vulnerable</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "proj", q: "The Buxa Tiger Reserve is threatened by:", o: ["Dolomite mining", "Coal mining", "Tea gardens", "Shifting cultivation"], a: 0, hint: "West Bengal.", why: "<b>Dolomite mining</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "jfm", q: "Joint Forest Management was first adopted through a resolution by:", o: ["Odisha (1988)", "Rajasthan (1972)", "Kerala (1973)", "Uttarakhand (1952)"], a: 0, hint: "Eastern state.", why: "<b>Odisha, 1988</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "ftypes", q: "Which state has the largest area under permanent forests?", o: ["Madhya Pradesh", "Kerala", "Rajasthan", "Punjab"], a: 0, hint: "75% of its forests.", why: "<b>Madhya Pradesh</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "iucn", q: "The mithun of Arunachal Pradesh is an example of:", o: ["Endemic species", "Extinct species", "Normal species", "Vulnerable species"], a: 0, hint: "Found only there.", why: "<b>Endemic</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "law", q: "Project Tiger was launched in 1973.", r: "The tiger population had fallen sharply due to poaching and loss of habitat.", a: 0, hint: "Why.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "loss", q: "Enrichment plantations increase biodiversity.", r: "In enrichment plantations a single commercially valuable species is planted.", a: 3, hint: "One species only.", why: "A is false (they reduce biodiversity); R is true." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "ftypes", q: "Reserved and protected forests are called permanent forest estates.", r: "Unclassed forests belong only to the government.", a: 2, hint: "Who owns unclassed forests?", why: "A is true; R is false: unclassed forests belong to government, private individuals and communities." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "law", q: "The Indian Wildlife (Protection) Act was implemented in 1972.", a: true, hint: "Early 1970s.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "comm", q: "The Chipko movement resisted deforestation in the Himalayas.", a: true, hint: "Hug the trees.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "ftypes", q: "Protected forests make up more than half of India's forest area.", a: false, hint: "About one-third.", why: "False: protected forests are about <b>one-third</b>; reserved forests are more than half." },
    { id: "q15", t: "match", d: "E", m: 4, c: "iucn", q: "Match the species with its IUCN category.", pairs: [["Blackbuck", "Endangered"], ["Blue sheep", "Vulnerable"], ["Himalayan brown bear", "Rare"], ["Nicobar pigeon", "Endemic"]], hint: "Categories.", why: "Standard examples." },
    { id: "q16", t: "match", d: "M", m: 4, c: "law", q: "Match the tiger reserve with its state.", pairs: [["Corbett", "Uttarakhand"], ["Sundarbans", "West Bengal"], ["Bandhavgarh", "Madhya Pradesh"], ["Periyar", "Kerala"]], hint: "Reserves.", why: "Standard locations." },
    { id: "q17", t: "match", d: "M", m: 4, c: "comm", q: "Match the conservation effort with its place or group.", pairs: [["Bhairodev Dakav Sonchuri", "Alwar, Rajasthan"], ["Beej Bachao Andolan", "Tehri"], ["Worship of mahua and kadamba", "Mundas and Santhals"], ["Protection of blackbuck herds", "Bishnoi villages"]], hint: "Communities.", why: "Standard pairs." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "iucn", q: "The Asiatic cheetah was declared extinct in India in ______.", acc: ["1952"], hint: "Early 1950s.", why: "<b>1952</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "law", q: "In 1973, the tiger population in India had fallen to ______.", acc: ["1827", "1,827"], hint: "Under 2,000.", why: "<b>1,827</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "bio", q: "India has nearly ______% of the world's species.", acc: ["8", "eight"], hint: "Single digit.", why: "<b>8%</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "loss", q: "Between 1951 and 1980, over 26,000 sq km of forest was converted into ______ land.", acc: ["agricultural", "agriculture", "farm"], hint: "Farming.", why: "<b>Agricultural</b> land." },
    { id: "q22", t: "short", d: "E", m: 1, c: "iucn", q: "Name the organisation that classifies species into categories such as endangered and vulnerable.", acc: ["iucn", "international union for conservation of nature", "international union for conservation of nature and natural resources"], hint: "Four letters.", why: "<b>IUCN</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "ftypes", q: "What are reserved and protected forests together called?", acc: ["permanent forest estates", "permanent forest estate", "permanent forests"], hint: "Permanent …", why: "<b>Permanent forest estates</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "ftypes", q: "Describe the three types of forests in India classified by the government.", hint: "Reserved, protected, unclassed.", why: "", points: [{ p: "Reserved: more than half of forest land; most valuable for conservation", m: 1, k: ["reserved"] }, { p: "Protected: about one-third; protected from further depletion", m: 1, k: ["protected"] }, { p: "Unclassed: other forests and wastelands of government, individuals and communities", m: 1, k: ["unclassed"] }], model: "<p>(i) <b>Reserved forests</b>: more than half of the total forest land; regarded as the most valuable for conserving forest and wildlife.</p><p>(ii) <b>Protected forests</b>: almost one-third of the forest area, protected from further depletion. (iii) <b>Unclassed forests</b>: other forests and wastelands belonging to the government, private individuals and communities.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "law", q: "Explain the main provisions of the Indian Wildlife (Protection) Act, 1972.", hint: "List, ban, habitats, trade.", why: "", points: [{ p: "All-India list of protected species published", m: 1, k: ["list", "protected species"] }, { p: "Hunting banned; habitats given legal protection", m: 1, k: ["hunt", "habitat"] }, { p: "Trade in wildlife restricted; national parks, sanctuaries and species projects", m: 1, k: ["trade", "national park", "sanctuar"] }], model: "<p>The Act, implemented in <b>1972</b>, published an <b>all-India list of protected species</b>. It <b>banned hunting</b> of the remaining populations of endangered species and gave <b>legal protection to their habitats</b>.</p><p>It <b>restricted trade</b> in wildlife. Central and state governments set up <b>national parks and sanctuaries</b> and projects for species such as the tiger, one-horned rhino, Kashmir stag and Asiatic lion.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "iucn", q: "Explain any four IUCN categories of species with one example each.", hint: "Normal, endangered, vulnerable, rare, endemic, extinct.", why: "", points: [{ p: "Endangered: in danger of extinction (blackbuck)", m: 1, k: ["endangered"] }, { p: "Vulnerable: declining, likely to become endangered (blue sheep)", m: 1, k: ["vulnerable"] }, { p: "Rare: small population (Himalayan brown bear)", m: 1, k: ["rare"] }, { p: "Endemic / extinct: found only in an area (Andaman teal) / no longer found (Asiatic cheetah)", m: 1, k: ["endemic", "extinct"] }], model: "<p>(i) <b>Endangered</b>: species in danger of extinction if negative factors continue, e.g. <b>blackbuck</b>. (ii) <b>Vulnerable</b>: populations declining and likely to become endangered, e.g. <b>blue sheep</b>.</p><p>(iii) <b>Rare</b>: species with small populations, e.g. <b>Himalayan brown bear</b>. (iv) <b>Endemic</b>: found only in particular areas, e.g. <b>Andaman teal</b>; <b>extinct</b>: not found where expected, e.g. the <b>Asiatic cheetah</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "loss", q: "Explain four factors responsible for the depletion of forests and wildlife in India.", hint: "Colonial, farming, plantations, dams, mining.", why: "", points: [{ p: "Colonial expansion of railways, agriculture, commercial forestry, mining", m: 1, k: ["colonial", "railway"] }, { p: "Agricultural expansion (26,000 sq km, 1951–80); shifting cultivation", m: 1, k: ["agricultur", "shifting"] }, { p: "Enrichment plantations of single species", m: 1, k: ["enrichment", "plantation"] }, { p: "Large dams and mining (Narmada Sagar, Buxa)", m: 1, k: ["dam", "mining", "river valley", "buxa"] }], model: "<p>(i) In the <b>colonial period</b>, railways, agriculture, commercial forestry and mining destroyed forests. (ii) <b>Agricultural expansion</b> continued after independence: over 26,000 sq km of forest became farmland between 1951 and 1980; <b>shifting cultivation</b> also cleared forests.</p><p>(iii) <b>Enrichment plantations</b> of single species like teak and chir pine destroyed other species. (iv) <b>Large river valley projects</b> such as Narmada Sagar and <b>mining</b> (e.g. dolomite mining in Buxa Tiger Reserve) cleared forests and blocked animal migration.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "comm", q: "\"Conservation strategies are not new in our country.\" Explain with examples how local communities have conserved forests and wildlife.", hint: "Sariska, Alwar, Chipko, Beej Bachao, JFM, sacred groves.", why: "", points: [{ p: "Sariska: villagers fought mining citing the Wildlife Protection Act", m: 1, k: ["sariska"] }, { p: "Alwar: Bhairodev Dakav 'Sonchuri', own rules", m: 1, k: ["alwar", "sonchuri", "bhairodev"] }, { p: "Chipko movement against deforestation; community afforestation", m: 1, k: ["chipko"] }, { p: "Beej Bachao Andolan, Navdanya: diversified crops without chemicals", m: 1, k: ["beej bachao", "navdanya"] }, { p: "Joint Forest Management (Odisha 1988)", m: 1, k: ["joint forest", "jfm", "1988"] }, { p: "Sacred groves: Mundas, Santhals, Bishnois", m: 1, k: ["sacred", "munda", "santhal", "bishnoi"] }], model: "<p>(i) In <b>Sariska Tiger Reserve</b>, villagers fought against mining by citing the Wildlife Protection Act. (ii) In <b>Alwar</b>, people of five villages declared 1,200 hectares as the <b>Bhairodev Dakav 'Sonchuri'</b> with their own rules against hunting.</p><p>(iii) The <b>Chipko movement</b> in the Himalayas resisted deforestation and promoted community afforestation. (iv) The <b>Beej Bachao Andolan</b> in Tehri and <b>Navdanya</b> showed that diverse crops can be grown without synthetic chemicals.</p><p>(v) Under <b>Joint Forest Management</b>, begun in <b>Odisha in 1988</b>, villagers protect degraded forests and share forest produce. (vi) <b>Sacred groves</b>: the Mundas and Santhals worship mahua and kadamba trees, and Bishnoi villages protect blackbuck, nilgai and peacocks.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "proj", q: "A new mine is planned on an elephant migration route in a tiger reserve. Which past example warns against this?", o: ["Dolomite mining in Buxa Tiger Reserve", "Chipko movement", "Bishnoi villages", "Project Tiger's launch"], a: 0, hint: "West Bengal.", why: "<b>Buxa</b>: mining blocked migration routes." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "jfm", q: "A forest department wants villagers to guard a degraded forest in return for a share of produce. This follows the model of:", o: ["Joint Forest Management", "Enrichment plantation", "Reserved forest", "Shifting cultivation"], a: 0, hint: "Shared.", why: "<b>JFM</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "sacred", passage: "Near a village in Rajasthan, herds of blackbuck and nilgai graze freely, and peacocks walk through the fields. The villagers' religion forbids harming them.", q: "Which community is this?", o: ["Bishnoi", "Santhal", "Munda", "Bhil"], a: 0, hint: "Rajasthan.", why: "<b>Bishnoi</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "sacred", passage: "Same village.", q: "This is an example of:", o: ["Conservation through religious tradition", "Enrichment plantation", "Joint Forest Management", "Project Tiger"], a: 0, hint: "Belief.", why: "<b>Tradition</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "sacred", passage: "Same idea.", q: "Patches of forest left untouched because of such beliefs are called:", o: ["Sacred groves", "Reserved forests", "Unclassed forests", "Plantations"], a: 0, hint: "Holy.", why: "<b>Sacred groves</b>." },
    { id: "q34", t: "st2", d: "E", m: 1, c: "iucn", q: "Read the statements about species.", s1: "Endemic species are found only in particular areas, often isolated by natural barriers.", s2: "The Asiatic cheetah is a vulnerable species in India.", a: 2, hint: "1952.", why: "Statement I is true. Statement II is false: the Asiatic cheetah is <b>extinct</b> in India." },
    { id: "q35", t: "st2", d: "M", m: 1, c: "law", q: "Read the statements about conservation by the state.", s1: "The Wildlife (Protection) Act banned hunting and gave legal protection to habitats.", s2: "Project Tiger was launched in 1973.", a: 0, hint: "1972 and 1973.", why: "Both are true." },
    { id: "q36", t: "st2", d: "C", m: 1, c: "ftypes", q: "Read the statements about forest types.", s1: "Reserved forests make up about one-third of India's forest area.", s2: "Kerala has the largest area under permanent forests.", a: 1, hint: "Half; MP.", why: "Both are false. Reserved forests are <b>more than half</b>, and <b>Madhya Pradesh</b> has the largest area under permanent forests." },
    { id: "q37", t: "seq", d: "M", m: 1, c: "law", q: "Arrange these events in chronological order.", items: ["Asiatic cheetah declared extinct in India", "Indian Wildlife (Protection) Act implemented", "Project Tiger launched", "Odisha passes the first JFM resolution"], hint: "1952 → 1972 → 1973 → 1988.", why: "1952, 1972, 1973, 1988." },
    { id: "q38", t: "seq", d: "C", m: 1, c: "ftypes", q: "Arrange the types of forests from the largest share of forest area to the smallest.", items: ["Reserved forests", "Protected forests", "Unclassed forests"], hint: "Over half → one-third → the rest.", why: "Reserved (more than half), protected (about one-third), unclassed (the remainder)." },
    { id: "q39", t: "pic", d: "E", m: 1, c: "comm", svg: `<svg viewBox="0 0 540 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Village women stand in a ring with their arms around tree trunks while a truck with axes waits on a road nearby."><rect width="540" height="230" fill="#f6f8ff"/><g fill="#2e9e5b" stroke="#333" stroke-width="2"><circle cx="110" cy="70" r="40"/><circle cx="250" cy="66" r="44"/></g><g fill="#8a5a2b" stroke="#333" stroke-width="2"><rect x="100" y="105" width="20" height="90"/><rect x="240" y="105" width="20" height="90"/></g><g stroke="#333" stroke-width="2.5" fill="none"><circle cx="80" cy="150" r="10"/><path d="M80 160 V200 M80 170 L100 160"/><circle cx="140" cy="150" r="10"/><path d="M140 160 V200 M140 170 L120 160"/><circle cx="220" cy="150" r="10"/><path d="M220 160 V200 M220 170 L240 160"/><circle cx="280" cy="150" r="10"/><path d="M280 160 V200 M280 170 L260 160"/></g><rect x="360" y="130" width="110" height="50" rx="4" fill="#bfe8ff" stroke="#333" stroke-width="2"/><path d="M470 145 H500 L515 165 V180 H470 Z" fill="#bfe8ff" stroke="#333" stroke-width="2"/><circle cx="385" cy="186" r="11" fill="#fff" stroke="#333" stroke-width="2"/><circle cx="490" cy="186" r="11" fill="#fff" stroke="#333" stroke-width="2"/><text x="415" y="160" text-anchor="middle" font-family="Arial" font-size="12" font-weight="800">Logging truck</text><text x="180" y="222" text-anchor="middle" font-family="Arial" font-size="12" font-weight="700">Villagers hug the trees</text></svg>`, cap: "Saving the trees", q: "Which conservation movement does the picture recall?", o: ["Chipko movement", "Project Tiger", "Narmada Bachao Andolan", "Joint Forest Management"], a: 0, hint: "Hugging trees.", why: "Villagers hugging trees to stop felling recalls the <b>Chipko movement</b> in the Himalayas." },
    { id: "q40", t: "pic", d: "M", m: 1, c: "ftypes", svg: `<svg viewBox="0 0 540 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A bar chart of India's forest area by type. The first bar, labelled A, is the tallest at more than half. Bar B is about one-third. Bar C, the rest, is the shortest."><rect width="540" height="230" fill="#f6f8ff"/><path d="M60 190 H500" stroke="#333" stroke-width="2" fill="none"/><rect x="100" y="60" width="90" height="130" fill="#2e9e5b" stroke="#333" stroke-width="2"/><rect x="230" y="110" width="90" height="80" fill="#7cc6ff" stroke="#333" stroke-width="2"/><rect x="360" y="160" width="90" height="30" fill="#ffd84d" stroke="#333" stroke-width="2"/><g font-family="Arial" font-size="14" font-weight="800" text-anchor="middle"><text x="145" y="212">A</text><text x="275" y="212">B</text><text x="405" y="212">C</text></g><g font-family="Arial" font-size="12" text-anchor="middle"><text x="145" y="50">More than half</text><text x="275" y="100">About one-third</text><text x="405" y="150">The rest</text></g></svg>`, cap: "Shares of forest area", q: "Bar A shows the largest share of India's forest area. Which type of forest is it?", o: ["Reserved forests", "Protected forests", "Unclassed forests", "Sacred groves"], a: 0, hint: "More than half.", why: "<b>Reserved forests</b> make up more than half; B is protected (about one-third) and C unclassed." },
    { id: "q41", t: "mcq", d: "M", m: 1, c: "iucn", q: "Which of the following are endangered species?", list: ["Blackbuck", "Indian rhino", "Cattle", "Lion-tailed macaque"], o: ["(i), (ii) and (iv)", "(i) and (iii)", "(ii) and (iii)", "All of these"], a: 0, hint: "One is a normal species.", why: "Blackbuck, Indian rhino and lion-tailed macaque are endangered; <b>cattle</b> are a normal species." },
    { id: "q42", t: "mcq", d: "C", m: 1, c: "loss", q: "Which of the following is <b>NOT</b> a cause of depletion of forests in India?", o: ["Joint Forest Management", "Agricultural expansion", "Enrichment plantations", "Mining"], a: 0, hint: "One conserves forests.", why: "<b>JFM</b> restores forests; the others deplete them." },
    { id: "q43", t: "sa4", d: "M", m: 4, any: 4, c: "law", q: "Explain any four reasons why we need to conserve forests and wildlife.", hint: "Diversity, life support, genes, livelihoods, food chains.", why: "", points: [{ p: "Preserves ecological diversity", m: 1, k: ["ecological diversity", "biodiversity", "diversity"] }, { p: "Protects life-support systems: water, air, soil", m: 1, k: ["water", "air", "soil", "life support"] }, { p: "Preserves genetic diversity for better growth and breeding", m: 1, k: ["genetic", "breeding"] }, { p: "Supports livelihoods of forest communities", m: 1, k: ["livelihood", "tribal", "communit"] }, { p: "Maintains food chains and the balance of nature", m: 1, k: ["food chain", "balance", "ecosystem"] }], model: "<p>(i) Conservation <b>preserves ecological diversity</b>. (ii) It protects our <b>life-support systems</b> — water, air and soil.</p><p>(iii) It preserves the <b>genetic diversity</b> of plants and animals for better growth and breeding (e.g. traditional crop varieties). (iv) It supports the <b>livelihoods</b> of millions who depend on forests.</p><p>(Also: maintains food chains and the balance of nature.)</p>" }
  ],
  find: {
    mcq: [
      { s: "Nearly 8% of the world's species live here.", o: ["Biodiversity of India", "Forest types", "JFM", "Mining"], a: 0, c: "bio", d: "E", why: "<b>Biodiversity</b>." },
      { s: "Blackbuck in danger of disappearing.", o: ["Endangered species", "Normal species", "Rare species", "Endemic species"], a: 0, c: "iucn", d: "E", why: "<b>Endangered</b>." },
      { s: "Andaman teal found nowhere else.", o: ["Endemic species", "Extinct species", "Vulnerable species", "Normal species"], a: 0, c: "iucn", d: "M", why: "<b>Endemic</b>." },
      { s: "Not seen in the wild since 1952.", o: ["Extinct species (cheetah)", "Rare species", "Project Tiger", "Sacred grove"], a: 0, c: "iucn", d: "M", why: "<b>Extinct</b>." },
      { s: "Railways cut through the forests.", o: ["Colonial depletion", "JFM", "Sonchuri", "Chipko"], a: 0, c: "loss", d: "E", why: "<b>Colonial</b>." },
      { s: "Rows of teak replace a mixed forest.", o: ["Enrichment plantation", "Sacred grove", "Reserved forest", "Project Tiger"], a: 0, c: "loss", d: "M", why: "<b>Plantation</b>." },
      { s: "Dolomite quarries block elephant routes.", o: ["Mining (Buxa)", "Chipko", "JFM", "Endemic species"], a: 0, c: "proj", d: "C", why: "<b>Buxa</b>." },
      { s: "Reservoir floods 40,000 hectares of forest.", o: ["Large dams", "Sacred groves", "Rare species", "Unclassed forests"], a: 0, c: "proj", d: "C", why: "<b>Dams</b>." },
      { s: "Hunting banned, trade restricted.", o: ["Wildlife Protection Act, 1972", "JFM", "Enrichment plantation", "Chipko"], a: 0, c: "law", d: "E", why: "<b>1972 Act</b>." },
      { s: "Tigers fall to 1,827.", o: ["Project Tiger, 1973", "Chipko", "Sonchuri", "Red Data Book"], a: 0, c: "law", d: "M", why: "<b>Project Tiger</b>." },
      { s: "More than half of all forest land.", o: ["Reserved forests", "Protected forests", "Unclassed forests", "Sacred groves"], a: 0, c: "ftypes", d: "M", why: "<b>Reserved</b>." },
      { s: "Forests of villages and private owners.", o: ["Unclassed forests", "Reserved forests", "Protected forests", "Tiger reserves"], a: 0, c: "ftypes", d: "C", why: "<b>Unclassed</b>." },
      { s: "Villagers in Sariska stop new quarries.", o: ["Community conservation", "Enrichment plantation", "Endemic species", "Shifting cultivation"], a: 0, c: "comm", d: "E", why: "<b>Community</b>." },
      { s: "Odisha villagers guard a degraded forest for a share.", o: ["Joint Forest Management", "Project Tiger", "Red Data Book", "Mining"], a: 0, c: "jfm", d: "M", why: "<b>JFM</b>." },
      { s: "Mahua and kadamba worshipped.", o: ["Sacred groves and traditions", "Enrichment plantation", "Reserved forest", "Dolomite mining"], a: 0, c: "sacred", d: "E", why: "<b>Tradition</b>." },
      { s: "Seeds saved without chemicals in Tehri.", o: ["Beej Bachao Andolan", "Project Tiger", "JFM", "Chipko"], a: 0, c: "comm", d: "C", why: "<b>Beej Bachao</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Blue sheep.", "IUCN categories of species", "iucn"], ["Teak rows.", "Causes of depletion", "loss"], ["1,827 tigers.", "Wildlife Protection Act and Project Tiger", "law"], ["Permanent forest estates.", "Reserved, protected and unclassed forests", "ftypes"], ["Odisha 1988.", "Joint Forest Management", "jfm"], ["Bishnoi blackbuck.", "Sacred groves and traditions", "sacred"]] }
    ],
    wrong: [
      { stmts: ["The blackbuck is endangered.", "The Gangetic dolphin is vulnerable.", "Cattle are an endemic species.", "The Asiatic cheetah is extinct in India."], a: 2, c: "iucn", why: "Cattle are a <b>normal</b> species." },
      { stmts: ["The Wildlife Act came in 1972.", "Project Tiger began in 1973.", "JFM began in Rajasthan in 1988.", "Sariska is a tiger reserve."], a: 2, c: "jfm", why: "JFM began in <b>Odisha</b>." },
      { stmts: ["Reserved forests are over half the forest land.", "Protected forests are about one-third.", "Unclassed forests belong only to the government.", "MP has the largest permanent forest area."], a: 2, c: "ftypes", why: "Unclassed forests belong to government, <b>private owners and communities</b>." }
    ],
    para: [
      { target: "Causes of depletion", c: "loss", sents: ["A forest officer walked through the valley.", "Where a dense mixed forest once stood, there were now only rows of chir pine planted for timber.", "The air was cool.", "A stream gurgled nearby."], a: 1, why: "<b>Plantation</b>." },
      { target: "Joint Forest Management", c: "jfm", sents: ["The village elders met under a banyan tree.", "They agreed to guard the nearby forest in return for a share of its timber and produce.", "Children played cricket.", "The tea was sweet."], a: 1, why: "<b>JFM</b>." },
      { target: "Wildlife Protection Act and Project Tiger", c: "law", sents: ["A ranger checked his binoculars at dawn.", "His reserve was set up under a national scheme to save the dwindling tiger population.", "The jeep needed fuel.", "Birds chirped."], a: 1, why: "<b>Project Tiger</b>." }
    ],
    explain: [
      { s: "Tiger numbers crashed by 1973.", o: ["Poaching, shrinking habitat and prey", "Too many reserves", "Cold winters", "JFM"], a: 0, c: "law", why: "<b>Poaching and habitat loss</b>." },
      { s: "Teak plantations reduce biodiversity.", o: ["A single species replaces many", "Teak needs no water", "Teak attracts tigers", "They are sacred"], a: 0, c: "loss", why: "<b>Single species</b>." },
      { s: "Villagers protect forests under JFM.", o: ["They get a share of forest produce", "They are paid salaries by the UN", "They own reserved forests", "Hunting is allowed"], a: 0, c: "jfm", why: "<b>Shared benefits</b>." },
      { s: "Bishnoi villages are full of blackbuck.", o: ["Religious tradition protects animals", "The animals are farmed", "It is a reserved forest", "Mining drives them there"], a: 0, c: "sacred", why: "<b>Tradition</b>." }
    ]
  },
  anims: [
    { id: "a1", t: "IUCN categories", icon: "🦏", scenes: [
      { k: "title", h: "Forest and wildlife", sub: "India: one of the richest in biodiversity", say: "India is one of the world's richest countries in biodiversity, with nearly eight percent of the world's species." },
      { k: "bullets", h: "How IUCN classifies species", items: [{ i: "🐄", t: "Normal", s: "Cattle, sal, pine" }, { i: "🦌", t: "Endangered", s: "Blackbuck, crocodile, Indian rhino" }, { i: "🐘", t: "Vulnerable", s: "Blue sheep, Asiatic elephant, Gangetic dolphin" }, { i: "🐻", t: "Rare", s: "Himalayan brown bear, hornbill" }, { i: "🦆", t: "Endemic", s: "Andaman teal, Nicobar pigeon, mithun" }, { i: "🐆", t: "Extinct", s: "Asiatic cheetah (1952), pink-head duck" }], say: "IUCN classifies species as normal, endangered, vulnerable, rare, endemic and extinct." } ] },
    { id: "a2", t: "Why forests shrink", icon: "🪓", scenes: [
      { k: "hub", h: "Causes of depletion", center: "Forest loss", items: [{ t: "Colonial railways" }, { t: "Agricultural expansion" }, { t: "Shifting cultivation" }, { t: "Enrichment plantations" }, { t: "Large dams" }, { t: "Mining" }], say: "Forests shrank because of colonial railways, agricultural expansion, shifting cultivation, single-species plantations, large dams and mining." } ] },
    { id: "a3", t: "Project Tiger", icon: "🐅", scenes: [
      { k: "bars", h: "Tigers in India", items: [{ t: "Turn of the 20th century", v: 100, l: "about 55,000", c: "var(--green)" }, { t: "1973", v: 4, l: "1,827", c: "var(--wrong)" }], say: "India had about fifty-five thousand tigers at the turn of the twentieth century, but only one thousand eight hundred and twenty-seven in 1973." },
      { k: "flow", h: "The state responds", items: [{ t: "1972", s: "Wildlife (Protection) Act" }, { t: "1973", s: "Project Tiger" }, { t: "Tiger reserves", s: "Corbett, Sundarbans, Sariska, Manas, Periyar" }], say: "The Wildlife Protection Act came in 1972 and Project Tiger in 1973, creating reserves like Corbett, Sundarbans, Sariska, Manas and Periyar." } ] },
    { id: "a4", t: "Types of forests", icon: "🌳", scenes: [
      { k: "pyramid", h: "Share of forest area", items: [{ t: "Unclassed", s: "The rest: government, private, community" }, { t: "Protected", s: "About one-third" }, { t: "Reserved", s: "More than half" }], say: "Reserved forests make up more than half of the forest area, protected forests about one-third, and unclassed forests the rest." } ] },
    { id: "a5", t: "People protect forests", icon: "🤝", scenes: [
      { k: "hub", h: "Community conservation", center: "People", items: [{ t: "Sariska", s: "Fought mining" }, { t: "Alwar Sonchuri", s: "Own rules" }, { t: "Chipko", s: "Hug the trees" }, { t: "JFM", s: "Odisha, 1988" }, { t: "Sacred groves", s: "Bishnoi, Munda, Santhal" }], say: "Communities protect forests: Sariska villagers fought mining, Alwar villages created a sanctuary, Chipko resisted felling, JFM began in Odisha in 1988, and sacred groves are protected by tradition." },
      { k: "quote", h: "Forests are safest when<br>people who live by them protect them.", icon: "🌿", say: "Conservation works best when local communities who depend on forests are partners in protecting them." } ] }
  ]
});
