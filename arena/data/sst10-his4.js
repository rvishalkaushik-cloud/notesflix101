/* Revision Arena · Class X SST · History Chapter 4 · The Age of Industrialisation (rationalised syllabus; periodic assessment). Original cases; facts checked. */
NFArena.register({
  id: "sst10-his4", cls: "X", subject: "Social Science (SST)", unit: "History · Chapter", num: "4",
  title: "The Age of Industrialisation",
  tagline: "Proto-industrialisation, the coming of the factory, steam and hand labour, workers' lives, Indian weavers under the Company, Manchester imports, Indian mills and entrepreneurs, small-scale industry and the market for goods.",
  notesLink: "../#sst10-his4",
  concepts: {
    proto: { n: "Proto-industrialisation", s: "before" },
    factory: { n: "The coming up of the factory", s: "britain" },
    steam: { n: "Pace of change and steam power", s: "britain" },
    hand: { n: "Hand labour and workers' lives", s: "britain" },
    weavers: { n: "Indian weavers and Manchester imports", s: "colony" },
    mills: { n: "Indian factories and entrepreneurs", s: "colony" },
    small: { n: "Growth of small-scale industry", s: "colony" },
    market: { n: "Market for goods", s: "market" }
  },
  overview: {
    text: "Before factories, merchants organised <b>proto-industrial</b> production in the countryside for international markets. Factories came up in England from the late 18th century; <b>Richard Arkwright</b> created the cotton mill and <b>James Watt</b> improved the steam engine. Yet change was slow: labour was cheap and plentiful, demand was seasonal and many goods needed <b>hand labour</b>. In India, the East India Company used <b>gomasthas</b> to control weavers, and cheap <b>Manchester</b> cloth hurt Indian weavers. From <b>1854</b>, mills came up in Bombay, jute mills in Bengal from <b>1855</b>, led by entrepreneurs like <b>Dwarkanath Tagore</b>, <b>Dinshaw Petit</b> and <b>Jamsetjee Jeejeebhoy</b>; workers were recruited through <b>jobbers</b>. The <b>First World War</b> helped Indian industry; <b>handlooms</b> with the fly shuttle also grew. Producers won buyers through <b>labels, calendars and advertisements</b>.",
    points: [
      "Proto-industry: production for world markets, not in factories, organised by merchants.",
      "Spinning Jenny (James Hargreaves, 1764); Watt's patented steam engine, 1781.",
      "First Bombay cotton mill 1854; first Bengal jute mill 1855.",
      "Indian cotton piece-goods share of exports fell from 33% (1811–12) to 3% (1850–51)."
    ],
    map: {
      center: "Industrialisation",
      branches: [
        { t: "Before", c: ["Proto-industry", "Guilds", "Rural producers"] },
        { t: "Britain", c: ["Arkwright, Watt", "Slow change", "Hand labour"] },
        { t: "India", c: ["Gomasthas", "Manchester cloth", "Mills, jobbers", "Fly shuttle"] },
        { t: "Market", c: ["Labels", "Calendars", "Swadeshi ads"] }
      ]
    }
  },
  sections: [
    {
      id: "before", title: "Before the factory", sub: "Proto-industrialisation", icon: "🏡", color: "#2F6BFF",
      quick: [
        "Even before factories, there was large-scale production for an <b>international market</b> in England and Europe. Historians call this phase <b>proto-industrialisation</b>.",
        "In towns, powerful <b>trade and craft guilds</b> controlled production, regulated competition and prices, and restricted the entry of new people; rulers often granted them <b>monopoly</b> rights.",
        "So merchants turned to the <b>countryside</b>, giving money advances to peasants and artisans to produce goods for them.",
        "Poor peasants, whose common lands were being enclosed, welcomed this work; it let them stay on their small plots while earning extra income.",
        "A <b>merchant clothier</b> in England bought wool from a wool stapler, gave it to spinners, then took the yarn to weavers, fullers and dyers; finishing was done in <b>London</b>.",
        "Production was thus based in family homes but controlled by merchants, creating a close link between <b>town and countryside</b>."
      ],
      cards: [
        { t: "Proto hook", tag: "hook", b: "<p><b>“Merchant in town, work in the village, goods for the world.”</b></p>" }
      ],
      exam: ["What is proto-industrialisation?", "Why did merchants in Europe turn to the countryside in the 17th and 18th centuries?"]
    },
    {
      id: "britain", title: "Factories and hand labour", sub: "Britain", icon: "🏭", color: "#12B5A6",
      quick: [
        "The earliest factories in England came up by the <b>1730s</b>, but they multiplied only in the late 18th century. <b>Cotton</b> was the first symbol of the new era: Britain's raw cotton imports rose from 2.5 million pounds in 1760 to 22 million pounds in 1787.",
        "Inventions improved each step of production — carding, twisting, spinning and rolling. <b>Richard Arkwright</b> created the <b>cotton mill</b>, bringing costly new machines under one roof where work could be supervised.",
        "Change was <b>slow</b>: cotton and metals were the most dynamic industries, but even at the end of the 19th century less than 20% of workers were in technologically advanced sectors. <b>James Watt</b> improved Newcomen's steam engine and patented it in <b>1781</b>; yet by the early 19th century there were no more than 321 steam engines in all of England.",
        "Many industrialists preferred <b>hand labour</b>: workers were plentiful and wages low; machines were costly; demand in many industries was <b>seasonal</b>; and markets wanted a huge variety (in mid-19th-century Britain, 500 kinds of hammers and 45 kinds of axes). Upper classes also preferred hand-made goods.",
        "<b>Workers' lives</b>: jobs were scarce and depended on friends and relatives; work was seasonal, leaving months without income; wages rose a little but prices rose too.",
        "Fear of unemployment made workers hostile to new technology. When the <b>Spinning Jenny</b> (devised by <b>James Hargreaves</b>, <b>1764</b>) entered the woollen industry, women spinners attacked it. From the 1840s, building activity and railways opened up new jobs."
      ],
      cards: [
        { t: "Factory hook", tag: "hook", b: "<p><b>“Arkwright's mill, Watt's steam — but hands still ruled.”</b></p>" }
      ],
      exam: ["Why did some industrialists in 19th-century Europe prefer hand labour to machines?", "Why were women workers hostile to the Spinning Jenny?"]
    },
    {
      id: "colony", title: "Industry in India", sub: "Weavers to mills", icon: "🧵", color: "#FF8A1F",
      quick: [
        "Before machine industries, Indian <b>silk and cotton goods</b> dominated the world market. Ports like <b>Surat</b>, <b>Masulipatam</b> and <b>Hoogly</b> traded widely; by the 1750s, as European companies gained power, Surat and Hoogly declined and <b>Bombay and Calcutta</b> grew.",
        "After the East India Company won political power (from the 1760s), it removed old traders and brokers and appointed paid servants called <b>gomasthas</b> to supervise weavers, collect supplies and check quality. Weavers who took advances could not sell to others; clashes broke out in the Carnatic and Bengal, and many weavers left.",
        "<b>Manchester</b> goods then flooded India. Cotton piece-goods, about <b>33%</b> of India's exports in 1811–12, fell to no more than <b>3%</b> by 1850–51. Weavers lost export markets, faced cheaper machine cloth at home, and in the 1860s struggled to get good raw cotton.",
        "<b>Factories</b>: the first <b>cotton mill in Bombay</b> came up in <b>1854</b>; the first <b>jute mill in Bengal</b> in <b>1855</b>; the Elgin Mill in Kanpur in the 1860s. Early entrepreneurs included <b>Dwarkanath Tagore</b> (six joint-stock companies in the 1830s–40s), <b>Dinshaw Petit</b> and <b>Jamsetjee Jeejeebhoy</b> in Bombay, and <b>Seth Hukumchand</b>, who set up the first Indian jute mill in Calcutta in 1917. European <b>managing agencies</b> controlled much industry.",
        "Most mill workers came from nearby districts; industrialists used a <b>jobber</b> — usually an old, trusted worker — to recruit people from his village. Over time jobbers gained power and demanded money and gifts.",
        "The <b>First World War</b> cut Manchester imports and Indian mills supplied army needs, so industry grew. <b>Small-scale</b> production also expanded: many handloom weavers adopted the <b>fly shuttle</b>, which raised output; by 1941 over 35% of handlooms used it."
      ],
      cards: [
        { t: "India hook", tag: "hook", b: "<p><b>“Gomastha controls, Manchester floods, Bombay mills rise, fly shuttle saves.”</b></p>" }
      ],
      exam: ["Who were gomasthas? How did they affect weavers?", "How did the First World War help Indian industry?"]
    },
    {
      id: "market", title: "Market for goods", sub: "Labels and calendars", icon: "🏷️", color: "#7B4DFF",
      quick: [
        "New consumers had to be created. <b>Advertisements</b> made products appear desirable and necessary, shaping people's tastes.",
        "Manchester industrialists put <b>labels</b> on cloth bundles; 'MADE IN MANCHESTER' in bold letters was meant to signal quality.",
        "Labels also carried images of <b>Indian gods and goddesses</b> such as Krishna or Saraswati, so the product seemed familiar and approved.",
        "Manufacturers printed <b>calendars</b> to sell their goods. Unlike newspapers, calendars hung in homes, offices and shops all year, and even people who could not read understood the pictures.",
        "Images of important personages — <b>emperors and nawabs</b> — also adorned advertisements, suggesting respect and royalty.",
        "Indian manufacturers used <b>nationalist</b> messages: if you care for the nation, buy products made by Indians. Advertising became a vehicle of the <b>Swadeshi</b> idea."
      ],
      cards: [
        { t: "Market hook", tag: "hook", b: "<p><b>“Label, god, calendar, king, Swadeshi — five ways to sell.”</b></p>" }
      ],
      exam: ["How did Manchester producers use labels to sell cloth in India?", "Why were calendars an effective form of advertising?"]
    }
  ],
  flashcards: [
    { k: "Proto", c: "proto", q: "What is proto-industrialisation?", a: "Large-scale production for world markets before factories." },
    { k: "Proto", c: "proto", q: "What did guilds do in towns?", a: "Controlled production, prices and entry of new people." },
    { k: "Proto", c: "proto", q: "Where was a merchant clothier's cloth finished?", a: "In London." },
    { k: "Factory", c: "factory", q: "Who created the cotton mill?", a: "Richard Arkwright." },
    { k: "Factory", c: "factory", q: "First symbol of the new industrial era?", a: "Cotton." },
    { k: "Steam", c: "steam", q: "Who improved and patented the steam engine in 1781?", a: "James Watt." },
    { k: "Steam", c: "steam", q: "Share of workers in advanced sectors by 1900?", a: "Less than 20%." },
    { k: "Hand", c: "hand", q: "Who devised the Spinning Jenny?", a: "James Hargreaves (1764)." },
    { k: "Hand", c: "hand", q: "One reason industrialists preferred hand labour?", a: "Labour was cheap and plentiful." },
    { k: "Weavers", c: "weavers", q: "Who were gomasthas?", a: "Paid Company servants supervising weavers." },
    { k: "Weavers", c: "weavers", q: "Cotton piece-goods share of exports in 1850–51?", a: "No more than 3%." },
    { k: "Weavers", c: "weavers", q: "Port on the Gujarat coast that declined?", a: "Surat." },
    { k: "Mills", c: "mills", q: "Year of the first Bombay cotton mill?", a: "1854." },
    { k: "Mills", c: "mills", q: "Year of the first Bengal jute mill?", a: "1855." },
    { k: "Mills", c: "mills", q: "Who recruited mill workers from villages?", a: "Jobbers." },
    { k: "Mills", c: "mills", q: "Who set up the first Indian jute mill in Calcutta (1917)?", a: "Seth Hukumchand." },
    { k: "Small", c: "small", q: "Device that raised handloom output?", a: "Fly shuttle." },
    { k: "Market", c: "market", q: "Why were calendars useful ads?", a: "They stayed all year and needed no reading." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "A village spinner in 1720",
      text: "<p>In an English village in 1720, a cottager spins wool supplied by a merchant from the nearby town. She keeps her small farm and earns extra income from the spinning.</p>",
      qs: [
        { q: "Name this system of production.", m: 1, type: "Proto", c: "proto", hint: "Before factories.", points: [{ p: "Proto-industrialisation", m: 1, k: ["proto"] }], structure: ["One word."], model: "<p><b>Proto-industrialisation</b>.</p>" },
        { q: "Why did the merchant come to the village instead of using town workers?", m: 2, type: "Guilds", c: "proto", hint: "Restrictions.", points: [{ p: "Town guilds controlled production and restricted entry", m: 1, k: ["guild"] }, { p: "Monopoly rights; peasants in villages welcomed work", m: 1, k: ["monopoly", "village", "peasant"] }], structure: ["Two reasons."], model: "<p>In towns, powerful <b>guilds</b> controlled production, prices and entry, and held <b>monopoly</b> rights, so merchants could not expand there. Village <b>peasants</b>, losing common lands, were happy to work for them.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "The new mill",
      text: "<p>A historian describes a building in 1780s England where expensive spinning machines are set up under one roof and workers are closely supervised.</p>",
      qs: [
        { q: "Who created this kind of mill, and for which industry?", m: 2, type: "Factory", c: "factory", hint: "Cotton.", points: [{ p: "Richard Arkwright", m: 1, k: ["arkwright"] }, { p: "Cotton industry", m: 1, k: ["cotton"] }], structure: ["Who, what."], model: "<p><b>Richard Arkwright</b> created the <b>cotton mill</b>.</p>" },
        { q: "Give one advantage of the mill.", m: 1, type: "Advantage", c: "factory", hint: "Supervision.", points: [{ p: "Production under one roof; supervision and quality control", m: 1, k: ["one roof", "supervis", "quality"] }], structure: ["One line."], model: "<p>All processes came <b>under one roof</b>, so work and <b>quality</b> could be <b>supervised</b> carefully.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Why not machines?",
      text: "<p>A Victorian bookbinder hires extra hands every December when orders rise, instead of buying an expensive machine. His neighbour makes dozens of kinds of hammers by hand.</p>",
      qs: [
        { q: "Give three reasons why such industrialists preferred hand labour.", m: 3, type: "Hand labour", c: "hand", hint: "Cheap, seasonal, variety.", points: [{ p: "Labour cheap and plentiful; machines costly", m: 1, k: ["cheap", "plentiful", "costly"] }, { p: "Demand seasonal", m: 1, k: ["seasonal"] }, { p: "Variety of products / upper classes liked hand-made goods", m: 1, k: ["variety", "hand-made", "upper"] }], structure: ["Three reasons."], model: "<p>(i) <b>Labour was plentiful and cheap</b>, while machines were <b>costly</b> and needed repairs. (ii) Demand in many industries was <b>seasonal</b>, so it made sense to hire workers only for the busy season. (iii) Markets wanted a <b>great variety</b> of goods that machines could not make, and the upper classes preferred <b>hand-made</b> things.</p>" },
        { q: "How did seasonal work affect workers?", m: 1, type: "Workers", c: "hand", hint: "Months without work.", points: [{ p: "Long periods without work and income", m: 1, k: ["without work", "unemploy"] }], structure: ["One line."], model: "<p>After the busy season, many workers were left <b>without work</b> for months.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "A weaver's complaint",
      text: "<p>In 1770s Bengal, a weaver complains that a Company agent forces him to sell only to the Company at a low price, and beats him if the cloth is late.</p>",
      qs: [
        { q: "Who was the agent, and what were his duties?", m: 2, type: "Gomastha", c: "weavers", hint: "Paid servant.", points: [{ p: "Gomastha", m: 1, k: ["gomastha"] }, { p: "Supervise weavers, collect supplies, check quality", m: 1, k: ["supervis", "quality", "collect"] }], structure: ["Who, duties."], model: "<p>A <b>gomastha</b>, a paid servant of the Company, who <b>supervised</b> weavers, <b>collected</b> the cloth and examined its <b>quality</b>.</p>" },
        { q: "How did weavers respond?", m: 2, type: "Response", c: "weavers", hint: "Clashes.", points: [{ p: "Clashes with gomasthas in Carnatic and Bengal", m: 1, k: ["clash"] }, { p: "Many left villages or took up other work", m: 1, k: ["left", "migrat"] }], structure: ["Two responses."], model: "<p>Weavers <b>clashed</b> with gomasthas in many villages of the Carnatic and Bengal. Many <b>left their villages</b>, migrated elsewhere or took up farming.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "War and the mills",
      text: "<p>Between 1914 and 1918, a Bombay mill owner finds that British cloth has almost stopped arriving, while the army orders tents, uniforms and jute bags from him.</p>",
      qs: [
        { q: "Explain how the First World War helped Indian industry.", m: 3, type: "War", c: "mills", hint: "Imports fell.", points: [{ p: "British mills busy with war; Manchester imports into India fell", m: 1, k: ["manchester", "import"] }, { p: "Indian mills supplied war needs: jute bags, cloth for uniforms, tents, boots", m: 1, k: ["uniform", "tent", "jute"] }, { p: "New factories set up; Manchester never recovered its old position", m: 1, k: ["new factor", "never recover"] }], structure: ["Three points."], model: "<p>British mills were busy producing for the war, so <b>Manchester imports into India fell</b> and Indian mills got a large home market. They were also asked to supply <b>war needs</b> — jute bags, cloth for army <b>uniforms</b>, <b>tents</b> and leather boots. New factories were set up, and after the war <b>Manchester never recaptured</b> its old position in India.</p>" },
        { q: "How did such mills usually find their workers?", m: 1, type: "Jobber", c: "mills", hint: "Village recruiter.", points: [{ p: "Through a jobber", m: 1, k: ["jobber"] }], structure: ["One line."], model: "<p>Through a <b>jobber</b>, an old, trusted worker who brought people from his village.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "factory", q: "The cotton mill was created by:", o: ["Richard Arkwright", "James Watt", "James Hargreaves", "Henry Patullo"], a: 0, hint: "Mill.", why: "<b>Arkwright</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "steam", q: "The steam engine was improved and patented in 1781 by:", o: ["James Watt", "Richard Arkwright", "Matthew Boulton", "Thomas Newcomen"], a: 0, hint: "Watt.", why: "<b>James Watt</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "mills", q: "The first cotton mill in Bombay came up in:", o: ["1854", "1855", "1917", "1781"], a: 0, hint: "Mid-1850s.", why: "<b>1854</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "weavers", q: "A gomastha was:", o: ["A paid Company servant who supervised weavers", "A guild master", "A mill owner", "A jobber in Bombay"], a: 0, hint: "Company.", why: "<b>Paid servant</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "hand", q: "The Spinning Jenny was devised by:", o: ["James Hargreaves", "Richard Arkwright", "James Watt", "Dwarkanath Tagore"], a: 0, hint: "1764.", why: "<b>Hargreaves</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "small", q: "The fly shuttle helped Indian handloom weavers by:", o: ["Increasing productivity", "Making machines unnecessary for mills", "Raising export duties", "Ending the jobber system"], a: 0, hint: "Output.", why: "<b>Higher productivity</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "weavers", q: "Cotton piece-goods formed about 33% of India's exports in 1811–12. By 1850–51 this fell to:", o: ["No more than 3%", "About 25%", "About 50%", "Exactly 13%"], a: 0, hint: "Collapse.", why: "<b>3%</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "proto", q: "Merchants moved production to the countryside in Europe mainly because:", o: ["Urban guilds restricted production and entry", "Villages had factories", "Kings banned trade in towns", "Steam engines were available only in villages"], a: 0, hint: "Guilds.", why: "<b>Guild restrictions</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "hand", q: "Many 19th-century British industrialists preferred hand labour.", r: "Labour was plentiful and cheap, and demand was often seasonal.", a: 0, hint: "Costs.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "mills", q: "Indian industry grew during the First World War.", r: "Manchester imports declined and Indian mills supplied war needs.", a: 0, hint: "War.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "steam", q: "Steam engines spread rapidly across all British industries by 1800.", r: "There were no more than 321 steam engines in all of England by the early 19th century.", a: 3, hint: "Slow.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "mills", q: "The first jute mill in Bengal was set up in 1855.", a: true, hint: "Jute.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "market", q: "Calendars were used to advertise products in India.", a: true, hint: "All year.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "steam", q: "By 1900, most British workers were employed in technologically advanced industries.", a: false, hint: "Less than 20%.", why: "False." },
    { id: "q15", t: "match", d: "E", m: 4, c: "mills", q: "Match the person with the role.", pairs: [["Richard Arkwright", "Created the cotton mill"], ["James Watt", "Patented the improved steam engine"], ["James Hargreaves", "Devised the Spinning Jenny"], ["Seth Hukumchand", "First Indian jute mill in Calcutta"]], hint: "People.", why: "Standard roles." },
    { id: "q16", t: "match", d: "M", m: 4, c: "weavers", q: "Match the term with its meaning.", pairs: [["Gomastha", "Company's paid supervisor of weavers"], ["Jobber", "Recruiter of mill workers"], ["Guild", "Association controlling a craft"], ["Fly shuttle", "Device that raised handloom output"]], hint: "Terms.", why: "Standard meanings." },
    { id: "q17", t: "match", d: "M", m: 4, c: "market", q: "Match the advertising method with its effect.", pairs: [["'Made in Manchester' label", "Signalled quality"], ["Images of gods", "Gave goods a familiar, approved look"], ["Calendars", "Seen all year, even by those who could not read"], ["Swadeshi ads", "Linked buying Indian goods to the nation"]], hint: "Ads.", why: "Standard effects." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "proto", q: "The phase of large-scale production for world markets before factories is called ______-industrialisation.", acc: ["proto"], hint: "Early.", why: "<b>Proto</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "mills", q: "Industrialists recruited mill workers through a ______.", acc: ["jobber"], hint: "Trusted worker.", why: "<b>Jobber</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "hand", q: "The Spinning Jenny was devised in the year ______.", acc: ["1764"], hint: "18th century.", why: "<b>1764</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "small", q: "By 1941, over ______% of handlooms in India were fitted with fly shuttles.", acc: ["35"], hint: "More than a third.", why: "<b>35%</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "factory", q: "Which industry was the first symbol of the new industrial era in Britain?", acc: ["cotton", "cotton industry", "cotton textile"], hint: "Mills.", why: "<b>Cotton</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "mills", q: "Name one early Indian entrepreneur from Bengal who set up joint-stock companies.", acc: ["dwarkanath tagore", "dwarkanath"], hint: "Tagore.", why: "<b>Dwarkanath Tagore</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "proto", q: "What is proto-industrialisation? Explain how it worked.", hint: "Merchants and villages.", why: "", points: [{ p: "Large-scale production for international market, not in factories", m: 1, k: ["international", "not", "factor"] }, { p: "Guilds in towns restricted production; merchants turned to villages", m: 1, k: ["guild", "village", "countryside"] }, { p: "Merchants gave advances; peasants produced at home; town–country link", m: 1, k: ["advance", "home", "town"] }], model: "<p><b>Proto-industrialisation</b> was the phase of large-scale production for an <b>international market</b> that was <b>not based in factories</b>.</p><p>Since urban <b>guilds</b> controlled production and restricted entry, merchants moved to the <b>countryside</b>. They gave <b>advances</b> to peasants and artisans, who produced goods at <b>home</b>. Production stayed in families but was controlled by merchants, linking <b>town and countryside</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "weavers", q: "How did the East India Company's control affect Indian weavers?", hint: "Gomasthas.", why: "", points: [{ p: "Removed old traders; appointed gomasthas", m: 1, k: ["gomastha", "traders"] }, { p: "Advances tied weavers to the Company; low prices; harsh treatment", m: 1, k: ["advance", "tied", "low price"] }, { p: "Clashes; many weavers left villages", m: 1, k: ["clash", "left"] }], model: "<p>The Company removed the old traders and brokers and appointed <b>gomasthas</b> to supervise weavers, collect cloth and check quality.</p><p>Weavers who took <b>advances</b> had to sell only to the Company, often at <b>low prices</b>, and were sometimes punished for delays. This led to <b>clashes</b> between weavers and gomasthas, and many weavers <b>left their villages</b> or turned to agriculture.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "weavers", q: "Explain the problems faced by Indian cotton weavers in the 19th century.", hint: "Exports, Manchester, raw cotton.", why: "", points: [{ p: "Export market collapsed (33% → 3%)", m: 1, k: ["export", "3%"] }, { p: "Local market glutted with cheap Manchester cloth", m: 1, k: ["manchester", "cheap"] }, { p: "Shortage and high price of raw cotton (1860s)", m: 1, k: ["raw cotton"] }, { p: "Later, factory-made Indian cloth also competed", m: 1, k: ["factor", "compet"] }], model: "<p>(i) Their <b>export market collapsed</b>: cotton piece-goods fell from about <b>33%</b> of exports in 1811–12 to no more than <b>3%</b> by 1850–51. (ii) The <b>local market</b> was flooded with cheap machine-made <b>Manchester</b> cloth.</p><p>(iii) In the 1860s, raw cotton exports rose and its price shot up, so weavers could not get <b>good raw cotton</b> at a fair price. (iv) By the late 19th century, they also faced competition from <b>Indian factory</b> cloth.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "market", q: "How did producers create a market for their goods in India? Give four methods.", hint: "Labels, gods, calendars, nationalism.", why: "", points: [{ p: "Labels like 'Made in Manchester' to show quality", m: 1, k: ["label", "manchester"] }, { p: "Images of gods and goddesses", m: 1, k: ["god", "krishna", "saraswati"] }, { p: "Calendars hung all year; understood without reading", m: 1, k: ["calendar"] }, { p: "Figures of emperors/nawabs; nationalist Swadeshi messages", m: 1, k: ["emperor", "nawab", "swadeshi", "nation"] }], model: "<p>(i) Manchester producers put <b>labels</b> such as 'Made in Manchester' on cloth to signal quality. (ii) Labels carried images of <b>Indian gods and goddesses</b> like Krishna or Saraswati, giving the goods a familiar, approved look.</p><p>(iii) <b>Calendars</b> were printed; they hung all year in homes and shops and could be understood even by those who could not read. (iv) Ads used figures of <b>emperors and nawabs</b>, and Indian producers used <b>nationalist</b> messages urging people to buy <b>Swadeshi</b> goods.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "mills", q: "(a) Describe the growth of factories in India in the 19th century. (b) Who were the early entrepreneurs? (c) How were workers recruited? (d) How did the First World War help Indian industry?", hint: "1854, Tagore, jobber, war.", why: "", points: [{ p: "(a) First Bombay cotton mill 1854; jute mill in Bengal 1855", m: 1, k: ["1854", "1855"] }, { p: "(a) Elgin Mill Kanpur 1860s; managing agencies", m: 1, k: ["elgin", "kanpur", "managing agenc"] }, { p: "(b) Dwarkanath Tagore, Dinshaw Petit, Jamsetjee Jeejeebhoy, Seth Hukumchand", m: 1, k: ["tagore", "petit", "jeejeebhoy", "hukumchand"] }, { p: "(c) Workers from nearby districts; jobbers recruited them", m: 1, k: ["jobber"] }, { p: "(c) Jobbers later demanded money and controlled workers", m: 1, k: ["money", "control"] }, { p: "(d) Manchester imports fell; mills supplied war needs; new factories", m: 1, k: ["manchester", "war", "uniform"] }], model: "<p>(a) The first <b>cotton mill in Bombay</b> came up in <b>1854</b> and the first <b>jute mill in Bengal</b> in <b>1855</b>. The Elgin Mill began in <b>Kanpur</b> in the 1860s, and mills soon followed in Ahmedabad and Madras. Much large industry was controlled by European <b>managing agencies</b>.</p><p>(b) Early entrepreneurs included <b>Dwarkanath Tagore</b> of Bengal, who set up six joint-stock companies in the 1830s–40s; <b>Dinshaw Petit</b> and <b>Jamsetjee Jeejeebhoy</b> in Bombay; and <b>Seth Hukumchand</b>, who set up the first Indian jute mill in Calcutta in 1917. Many had made money in the China trade.</p><p>(c) Most workers came from <b>nearby districts</b>. Industrialists used a <b>jobber</b>, an old trusted worker, to bring people from his village and help them settle. Over time jobbers became powerful, <b>demanding money and gifts</b> and controlling workers' lives.</p><p>(d) During the <b>First World War</b>, Manchester imports fell and Indian mills supplied <b>war needs</b> such as jute bags, uniform cloth and tents. New factories were set up, and Manchester never regained its old position.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "hand", q: "A factory owner faces a big rush of orders only before festivals. Like many Victorian industrialists, he would most likely:", o: ["Hire extra hand workers for the season", "Buy costly machines for the whole year", "Close the factory", "Export all goods"], a: 0, hint: "Seasonal.", why: "<b>Seasonal hand labour</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "market", q: "A brand wants poor and unlettered buyers to remember it all year. The historical method that fits best is:", o: ["Printing picture calendars", "Newspaper editorials", "Long written leaflets", "Radio talks in English only"], a: 0, hint: "No reading needed.", why: "<b>Calendars</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "small", passage: "In the 1930s, a Madras weaver fits a new device to his loom that lets him weave wider cloth much faster.", q: "The device is the:", o: ["Fly shuttle", "Spinning Jenny", "Steam engine", "Power loom"], a: 0, hint: "Handloom.", why: "<b>Fly shuttle</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "small", passage: "Same weaver.", q: "Its main effect was to:", o: ["Raise productivity per worker", "Increase the need for workers", "Replace cotton with jute", "End handloom weaving"], a: 0, hint: "Output.", why: "<b>Higher productivity</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "small", passage: "Same period.", q: "Why did handloom cloth survive against mill cloth?", o: ["Demand for fine and patterned cloth that mills could not easily make", "Mills were banned", "Handlooms were cheaper for coarse cloth", "Manchester stopped trading"], a: 0, hint: "Special cloth.", why: "<b>Fine, special cloth</b>." }
  ],
  find: {
    mcq: [
      { s: "Merchants pay village spinners in advance.", o: ["Proto-industrialisation", "Factory system", "Steam power", "Jobber system"], a: 0, c: "proto", d: "E", why: "<b>Proto</b>." },
      { s: "Town guilds keep newcomers out.", o: ["Why merchants went rural", "Spinning Jenny", "Gomastha", "Calendars"], a: 0, c: "proto", d: "M", why: "<b>Guilds</b>." },
      { s: "Costly machines under one supervised roof.", o: ["Arkwright's cotton mill", "Proto-industry", "Handloom", "Gomastha"], a: 0, c: "factory", d: "E", why: "<b>Mill</b>." },
      { s: "Raw cotton imports jump from 2.5 to 22 million pounds.", o: ["Rise of cotton factories", "Irish famine", "Swadeshi", "Fly shuttle"], a: 0, c: "factory", d: "M", why: "<b>Cotton boom</b>." },
      { s: "Only 321 steam engines in all England.", o: ["Slow pace of change", "Rapid mechanisation", "Proto-industry", "Advertising"], a: 0, c: "steam", d: "C", why: "<b>Slow change</b>." },
      { s: "Watt's patent of 1781.", o: ["Steam engine", "Spinning Jenny", "Fly shuttle", "Cotton mill"], a: 0, c: "steam", d: "C", why: "<b>Steam</b>." },
      { s: "Women attack a new spinning machine.", o: ["Workers' fear of technology", "Proto-industry", "Gomasthas", "Calendars"], a: 0, c: "hand", d: "M", why: "<b>Spinning Jenny</b>." },
      { s: "45 kinds of axes, all hand-made.", o: ["Demand for hand labour", "Steam power", "Manchester labels", "Jobbers"], a: 0, c: "hand", d: "E", why: "<b>Variety</b>." },
      { s: "Company agent checks a weaver's cloth.", o: ["Gomastha", "Jobber", "Guild", "Merchant clothier"], a: 0, c: "weavers", d: "M", why: "<b>Gomastha</b>." },
      { s: "Cheap machine cloth floods Indian markets.", o: ["Manchester imports", "Swadeshi", "Fly shuttle", "Proto-industry"], a: 0, c: "weavers", d: "E", why: "<b>Manchester</b>." },
      { s: "Bombay mill opens in 1854.", o: ["Indian factories", "Proto-industry", "Guilds", "Spinning Jenny"], a: 0, c: "mills", d: "M", why: "<b>Mills</b>." },
      { s: "Old worker brings people from his village.", o: ["Jobber", "Gomastha", "Guild master", "Clothier"], a: 0, c: "mills", d: "E", why: "<b>Jobber</b>." },
      { s: "Handlooms weave faster and wider.", o: ["Fly shuttle", "Steam engine", "Cotton mill", "Calendars"], a: 0, c: "small", d: "M", why: "<b>Fly shuttle</b>." },
      { s: "Handloom output grows in the 20th century.", o: ["Small-scale industry growth", "Proto-industry", "Gomastha control", "Spinning Jenny"], a: 0, c: "small", d: "C", why: "<b>Small-scale</b>." },
      { s: "Krishna's image on a cloth bundle.", o: ["Market for goods (labels)", "Proto-industry", "Jobber", "Steam"], a: 0, c: "market", d: "M", why: "<b>Labels</b>." },
      { s: "Picture calendar hangs in a tea shop.", o: ["Advertising to create buyers", "Guild rule", "Gomastha", "Fly shuttle"], a: 0, c: "market", d: "E", why: "<b>Calendars</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Merchant clothier.", "Proto-industrialisation", "proto"], ["Arkwright.", "The coming up of the factory", "factory"], ["Spinning Jenny attacked.", "Hand labour and workers' lives", "hand"], ["Gomastha.", "Indian weavers and Manchester imports", "weavers"], ["Jobber.", "Indian factories and entrepreneurs", "mills"], ["Calendars.", "Market for goods", "market"]] }
    ],
    wrong: [
      { stmts: ["Arkwright created the cotton mill.", "Watt patented the steam engine in 1781.", "Hargreaves invented the fly shuttle.", "Cotton led the first industrial phase."], a: 2, c: "hand", why: "Hargreaves devised the <b>Spinning Jenny</b>." },
      { stmts: ["Gomasthas supervised weavers.", "Manchester cloth was cheap.", "Indian cotton exports rose after 1811.", "Surat declined in the 18th century."], a: 2, c: "weavers", why: "Exports <b>fell sharply</b>." },
      { stmts: ["First Bombay cotton mill: 1854.", "First Bengal jute mill: 1855.", "Jobbers recruited workers.", "The First World War harmed Indian mills."], a: 3, c: "mills", why: "The war <b>helped</b> Indian mills." }
    ],
    para: [
      { target: "Proto-industrialisation", c: "proto", sents: ["A farmer's wife in 18th-century Flanders spun yarn at night.", "A town merchant had paid her in advance and would sell the cloth abroad.", "Her cottage was small.", "The cows mooed."], a: 1, why: "<b>Proto</b>." },
      { target: "Indian factories and entrepreneurs", c: "mills", sents: ["A Parsi trader returned from China.", "He invested his profits in a new spinning mill in Bombay.", "The sea was rough.", "His son studied law."], a: 1, why: "<b>Entrepreneurs</b>." },
      { target: "Market for goods", c: "market", sents: ["A shopkeeper hung a new picture on his wall.", "It was a calendar from a soap company showing a goddess and the brand name.", "The shop sold spices.", "Customers chatted."], a: 1, why: "<b>Advertising</b>." }
    ],
    explain: [
      { s: "Merchants left the towns to find workers.", o: ["Guilds restricted production in towns", "Towns had no people", "Villages had steam engines", "Kings banned cloth"], a: 0, c: "proto", why: "<b>Guilds</b>." },
      { s: "Machines spread slowly in Britain.", o: ["Labour was cheap and machines costly", "Machines were banned", "No one invented them", "Cotton was scarce"], a: 0, c: "steam", why: "<b>Cost</b>." },
      { s: "Indian weavers lost their markets.", o: ["Cheap Manchester cloth and fallen exports", "They stopped weaving by choice", "Gomasthas paid more", "Fly shuttles failed"], a: 0, c: "weavers", why: "<b>Manchester</b>." },
      { s: "Labels showed Indian gods.", o: ["To make foreign goods seem familiar and approved", "To pay taxes", "To hide the price", "To mark broken goods"], a: 0, c: "market", why: "<b>Familiarity</b>." }
    ]
  }
});
