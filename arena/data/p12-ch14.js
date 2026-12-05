/* Revision Arena · Class XII Physics · Chapter 14 · Semiconductor Electronics (rationalised: bands, intrinsic/extrinsic, p-n junction, diode and rectifier; no transistors, logic gates or special diodes). Original examples; every number recomputed. */
NFArena.register({
  id: "p12-ch14", cls: "XII", subject: "Physics", unit: "Chapter", num: "14",
  title: "Semiconductor Electronics",
  tagline: "Energy bands, intrinsic and extrinsic semiconductors, the p-n junction, diode characteristics and the diode as a rectifier.",
  notesLink: "../#p12-ch14",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Physics hard: about 4 pages. Bands, n-type and p-type, p-n junction and rectifiers as tables, solved questions (incl. a 5-mark question), MCQs and practice. Free to view, print and download as PDF.", url:"print/p12-ch14-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: band diagrams, carrier numericals, junction formation, diode curves and rectifier waveforms, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/p12-ch14-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    bands: { n: "Energy bands: conductors, insulators, semiconductors", s: "bands" },
    intrinsic: { n: "Intrinsic semiconductors", s: "doping" },
    extrinsic: { n: "n-type and p-type semiconductors", s: "doping" },
    junction: { n: "Formation of a p-n junction", s: "junction" },
    bias: { n: "Forward and reverse bias, V-I characteristics", s: "junction" },
    rectifier: { n: "Diode as a rectifier", s: "rectifier" }
  },
  overview: {
    text: "Solids are classified by their <b>energy bands</b>: in <b>conductors</b> the bands overlap, in <b>insulators</b> the <b>band gap</b> E<sub>g</sub> is large (> 3 eV), and in <b>semiconductors</b> it is small (Si ≈ 1.1 eV, Ge ≈ 0.7 eV). A pure (<b>intrinsic</b>) semiconductor has equal electrons and holes. <b>Doping</b> with pentavalent atoms gives <b>n-type</b> (electrons majority); trivalent atoms give <b>p-type</b> (holes majority). Joining them forms a <b>p-n junction</b> with a <b>depletion layer</b> and <b>barrier potential</b>. It conducts in <b>forward bias</b> and blocks in <b>reverse bias</b>, so it can <b>rectify</b> AC into DC.",
    points: [
      "Intrinsic: n_e = n_h = n_i; always n_e n_h = n_i².",
      "n-type: donors (P, As, Sb); p-type: acceptors (B, Al, Ga, In). Both stay electrically neutral.",
      "Barrier potential ≈ 0.7 V (Si), 0.3 V (Ge).",
      "Half-wave output ripple frequency = input; full-wave = 2 × input."
    ],
    map: {
      center: "Semiconductors",
      branches: [
        { t: "Bands", c: ["Valence band", "Conduction band", "Band gap"] },
        { t: "Doping", c: ["Intrinsic", "n-type (donor)", "p-type (acceptor)", "n_e n_h = n_i²"] },
        { t: "Junction", c: ["Diffusion", "Drift", "Depletion layer", "Barrier potential"] },
        { t: "Diode use", c: ["Forward bias", "Reverse bias", "Half-wave", "Full-wave"] }
      ]
    }
  },
  sections: [
    {
      id: "bands", title: "Energy bands", sub: "Conductors, insulators, semiconductors", icon: "📶", color: "#2F6BFF",
      quick: [
        "In a solid, atomic energy levels spread into <b>bands</b>: the filled <b>valence band</b> and the higher <b>conduction band</b>, separated by the <b>band gap</b> E<sub>g</sub>.",
        "<b>Conductors</b> (metals): bands overlap or the conduction band is partly filled; many free electrons.",
        "<b>Insulators</b>: E<sub>g</sub> > 3 eV (diamond ≈ 5.4 eV); almost no electrons can cross.",
        "<b>Semiconductors</b>: E<sub>g</sub> < 3 eV (Si 1.1 eV, Ge 0.7 eV); some electrons cross at room temperature.",
        "Heating gives more electrons enough energy to cross, so a semiconductor's <b>resistance falls with temperature</b> (opposite to metals).",
        "A photon can lift an electron across the gap if hν ≥ E<sub>g</sub>: for Si, λ ≤ 1240/1.1 ≈ 1130 nm."
      ],
      cards: [
        { t: "Gap hook", tag: "hook", b: "<p><b>“No gap: metal. Small gap: semiconductor. Big gap: insulator.”</b></p>" }
      ],
      exam: ["Draw three band diagrams side by side.", "Quote typical gaps with units."]
    },
    {
      id: "doping", title: "Intrinsic and extrinsic semiconductors", sub: "Electrons and holes", icon: "🧪", color: "#12B5A6",
      quick: [
        "<b>Intrinsic</b> (pure Si/Ge): each electron that breaks free leaves a <b>hole</b>; n<sub>e</sub> = n<sub>h</sub> = n<sub>i</sub>.",
        "<b>n-type</b>: dope with a <b>pentavalent</b> donor (P, As, Sb). The fifth electron is free: electrons are <b>majority</b>, holes minority.",
        "<b>p-type</b>: dope with a <b>trivalent</b> acceptor (B, Al, Ga, In). A missing bond is a hole: holes are majority.",
        "<b>Mass-action law</b>: n<sub>e</sub> n<sub>h</sub> = n<sub>i</sub>². Si with n<sub>i</sub> = 1.5 × 10¹⁶ m⁻³ doped with 10²² donors/m³: n<sub>e</sub> ≈ 10²², n<sub>h</sub> = 2.25 × 10¹⁰ m⁻³.",
        "Doped crystals are still <b>electrically neutral</b>: every donor or acceptor ion balances its free carrier.",
        "Donor levels lie just below the conduction band; acceptor levels just above the valence band."
      ],
      cards: [
        { t: "Doping hook", tag: "hook", b: "<p><b>“Five gives electrons (n); three gives holes (p).”</b></p>" }
      ],
      exam: ["Name dopant valency and an example.", "State that n-type is not negatively charged."]
    },
    {
      id: "junction", title: "The p-n junction diode", sub: "Barrier, bias and characteristics", icon: "➡️", color: "#FF8A1F",
      quick: [
        "When p and n regions meet, electrons <b>diffuse</b> to p and holes to n, leaving fixed ions: a <b>depletion layer</b> with no free carriers.",
        "The ions set up an electric field and a <b>barrier potential</b> (≈ 0.7 V for Si, 0.3 V for Ge) that stops further diffusion; <b>drift</b> balances diffusion at equilibrium.",
        "<b>Forward bias</b> (p to +, n to −): barrier lowered, depletion layer narrows; current rises sharply after the <b>threshold (knee) voltage</b>, in mA.",
        "<b>Reverse bias</b> (p to −): barrier raised, depletion layer widens; only a tiny reverse current (μA) of minority carriers, until <b>breakdown</b>.",
        "Dynamic resistance r<sub>d</sub> = ΔV/ΔI. If V rises 0.1 V and I rises 10 mA: r<sub>d</sub> = 10 Ω.",
        "The diode is <b>non-ohmic</b>: its V–I graph is not a straight line and depends on direction."
      ],
      cards: [
        { t: "Bias hook", tag: "hook", b: "<p><b>“P to Positive = Pass.”</b> Forward bias conducts.</p>" }
      ],
      exam: ["Draw the V–I characteristic with labelled knee and breakdown.", "Explain depletion layer width in each bias."]
    },
    {
      id: "rectifier", title: "Diode as a rectifier", sub: "AC to DC", icon: "🔌", color: "#7B4DFF",
      quick: [
        "<b>Rectification</b>: converting AC into pulsating DC, using the diode's one-way conduction.",
        "<b>Half-wave rectifier</b>: one diode; conducts only in half-cycles when forward-biased. Output pulses at the input frequency (50 Hz for 50 Hz mains).",
        "<b>Full-wave rectifier</b>: two diodes with a centre-tap transformer (or four in a bridge); both halves give output in the same direction. Ripple frequency = 2 × input = 100 Hz.",
        "Full-wave is more efficient: it uses both half-cycles.",
        "A <b>capacitor filter</b> across the load charges at each peak and discharges slowly, smoothing the output towards steady DC.",
        "Phone chargers and adapters use a step-down transformer, a rectifier and a filter."
      ],
      cards: [
        { t: "Worked: ripple", tag: "numerical", b: "<p>60 Hz mains through a full-wave rectifier gives a ripple of <b>120 Hz</b>; through a half-wave rectifier, <b>60 Hz</b>.</p>" }
      ],
      exam: ["Draw input and output waveforms.", "Explain the role of the centre tap."]
    }
  ],
  flashcards: [
    { k: "Definition", c: "bands", q: "Band gap?", a: "Energy gap between valence band and conduction band." },
    { k: "Value", c: "bands", q: "Band gap of silicon?", a: "≈ 1.1 eV." },
    { k: "Rule", c: "bands", q: "Insulator band gap?", a: "Greater than about 3 eV." },
    { k: "Fact", c: "bands", q: "How does a semiconductor's resistance change with temperature?", a: "It decreases." },
    { k: "Definition", c: "intrinsic", q: "Intrinsic semiconductor?", a: "Pure semiconductor with n_e = n_h." },
    { k: "Definition", c: "intrinsic", q: "What is a hole?", a: "A vacancy left by an electron, acting as a positive carrier." },
    { k: "Law", c: "intrinsic", q: "Mass-action law?", a: "n_e n_h = n_i²." },
    { k: "Dopant", c: "extrinsic", q: "Dopant for n-type?", a: "Pentavalent: P, As, Sb." },
    { k: "Dopant", c: "extrinsic", q: "Dopant for p-type?", a: "Trivalent: B, Al, Ga, In." },
    { k: "Fact", c: "extrinsic", q: "Is n-type material negatively charged?", a: "No, it is neutral." },
    { k: "Definition", c: "junction", q: "Depletion layer?", a: "Region near the junction with no free carriers, only fixed ions." },
    { k: "Value", c: "junction", q: "Barrier potential of Si?", a: "≈ 0.7 V." },
    { k: "Rule", c: "bias", q: "Forward bias connection?", a: "p-side to +, n-side to −." },
    { k: "Effect", c: "bias", q: "Depletion layer in reverse bias?", a: "Widens." },
    { k: "Formula", c: "bias", q: "Dynamic resistance?", a: "ΔV/ΔI." },
    { k: "Definition", c: "rectifier", q: "Rectifier?", a: "A circuit converting AC to DC." },
    { k: "Fact", c: "rectifier", q: "Ripple frequency of full-wave on 50 Hz?", a: "100 Hz." },
    { k: "Idea", c: "rectifier", q: "Purpose of a capacitor filter?", a: "Smooth the pulsating DC." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Sorting materials",
      text: "<p>A student has copper, silicon (E<sub>g</sub> = 1.1 eV) and diamond (E<sub>g</sub> = 5.4 eV).</p>",
      qs: [
        { q: "Classify each by its band structure.", m: 3, type: "Bands", c: "bands", hint: "Gap size.", points: [{ p: "Copper: conductor (bands overlap)", m: 1, k: ["conductor", "overlap"] }, { p: "Silicon: semiconductor (small gap)", m: 1, k: ["semiconductor"] }, { p: "Diamond: insulator (large gap)", m: 1, k: ["insulator"] }], structure: ["Three classes."], model: "<p><b>Copper</b>: conductor (overlapping bands). <b>Silicon</b>: semiconductor (gap 1.1 eV). <b>Diamond</b>: insulator (gap 5.4 eV, > 3 eV).</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Making n-type silicon",
      text: "<p>A chip factory adds a small amount of phosphorus (valency 5) to pure silicon.</p>",
      qs: [
        { q: "What type of semiconductor forms, and what are the majority carriers?", m: 2, type: "Doping", c: "extrinsic", hint: "Pentavalent.", points: [{ p: "n-type", m: 1, k: ["n-type", "n type"] }, { p: "Majority: electrons", m: 1, k: ["electrons"] }], structure: ["Type, carriers."], model: "<p>Phosphorus is a <b>donor</b>, so the material is <b>n-type</b> with <b>electrons</b> as majority carriers.</p>" },
        { q: "Is the doped silicon negatively charged?", m: 1, type: "Neutrality", c: "extrinsic", hint: "Ions.", points: [{ p: "No: each free electron is balanced by a positive donor ion", m: 1, k: ["no", "neutral"] }], structure: ["One line."], model: "<p><b>No.</b> Each extra electron is balanced by a fixed positive donor ion, so the crystal is <b>neutral</b>.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Carrier numbers",
      text: "<p>Pure silicon has n<sub>i</sub> = 1.5 × 10¹⁶ m⁻³. It is doped with 10²² donor atoms per m³.</p>",
      qs: [
        { q: "Find the electron and hole concentrations.", m: 2, type: "Mass action", c: "intrinsic", hint: "n_e n_h = n_i².", points: [{ p: "n_e ≈ 10²² m⁻³", m: 1, k: ["10²²"] }, { p: "n_h = (1.5 × 10¹⁶)²/10²² = 2.25 × 10¹⁰ m⁻³", m: 1, k: ["2.25 × 10¹⁰"] }], structure: ["n_e, n_h."], model: "<p>n<sub>e</sub> ≈ N<sub>D</sub> = <b>10²² m⁻³</b>. n<sub>h</sub> = n<sub>i</sub>²/n<sub>e</sub> = 2.25 × 10³²/10²² = <b>2.25 × 10¹⁰ m⁻³</b>.</p>" },
        { q: "Why does doping greatly increase conductivity?", m: 1, type: "Reason", c: "extrinsic", hint: "Carriers.", points: [{ p: "Free carriers rise by about 10⁶ times", m: 1, k: ["10⁶", "more carriers"] }], structure: ["One line."], model: "<p>The number of free carriers rises from 1.5 × 10¹⁶ to 10²² m⁻³, about <b>a million times</b>, so conductivity rises hugely.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Testing a diode",
      text: "<p>A silicon diode is connected first with its p-side to the battery's positive terminal, then reversed. In forward bias, raising V from 0.7 V to 0.8 V raises I from 10 mA to 20 mA.</p>",
      qs: [
        { q: "Describe what happens to the depletion layer and current in each connection.", m: 2, type: "Bias", c: "bias", hint: "Forward/reverse.", points: [{ p: "Forward: depletion layer narrows, large current (mA)", m: 1, k: ["narrows", "ma"] }, { p: "Reverse: depletion layer widens, tiny current (μA)", m: 1, k: ["widens", "μa", "tiny"] }], structure: ["Two cases."], model: "<p><b>Forward</b> bias: the barrier falls and the depletion layer <b>narrows</b>, so a large current (mA) flows. <b>Reverse</b> bias: the barrier rises and the layer <b>widens</b>, so only a tiny current (μA) flows.</p>" },
        { q: "Find the dynamic resistance in that range.", m: 1, type: "Dynamic resistance", c: "bias", hint: "ΔV/ΔI.", points: [{ p: "0.1 V/0.01 A = 10 Ω", m: 1, k: ["10"] }], structure: ["One line."], model: "<p>r<sub>d</sub> = ΔV/ΔI = 0.1/0.01 = <b>10 Ω</b>.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Inside a phone charger",
      text: "<p>A charger steps 220 V, 50 Hz mains down with a transformer, then uses diodes and a capacitor to give smooth DC.</p>",
      qs: [
        { q: "Compare half-wave and full-wave rectification for this charger, including output frequency.", m: 3, type: "Rectifier", c: "rectifier", hint: "One vs two half-cycles.", points: [{ p: "Half-wave: one diode, conducts in alternate half-cycles, output 50 Hz", m: 1, k: ["half-wave", "50"] }, { p: "Full-wave: two diodes with centre tap (or bridge), both half-cycles, output 100 Hz", m: 1, k: ["full-wave", "100"] }, { p: "Full-wave is more efficient and easier to smooth", m: 1, k: ["efficient", "smooth"] }], structure: ["Half, full, comparison."], model: "<p>A <b>half-wave</b> rectifier uses one diode and passes only alternate half-cycles: pulses at <b>50 Hz</b>. A <b>full-wave</b> rectifier uses two diodes and a centre-tapped transformer (or a four-diode bridge), so both halves give current in the same direction: ripple at <b>100 Hz</b>. Full-wave is <b>more efficient</b> and its output is <b>easier to smooth</b>.</p>" },
        { q: "What is the role of the capacitor?", m: 2, type: "Filter", c: "rectifier", hint: "Charges and discharges.", points: [{ p: "Charges at each peak", m: 1, k: ["charges", "peak"] }, { p: "Discharges slowly through the load between peaks, smoothing the output", m: 1, k: ["discharges", "smooth"] }], structure: ["Charge, discharge."], model: "<p>The capacitor <b>charges</b> to the peak voltage and then <b>discharges slowly</b> through the load between peaks, filling the gaps and giving nearly <b>steady DC</b>.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "bands", q: "The band gap of silicon is about:", o: ["1.1 eV", "0.07 eV", "5.4 eV", "11 eV"], a: 0, hint: "Semiconductor.", why: "<b>1.1 eV</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "extrinsic", q: "To make p-type silicon, it is doped with:", o: ["Boron", "Phosphorus", "Arsenic", "Antimony"], a: 0, hint: "Trivalent.", why: "<b>Boron</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "bias", q: "In forward bias, the p-side of a diode is connected to the:", o: ["Positive terminal", "Negative terminal", "Earth", "Neither"], a: 0, hint: "P to positive.", why: "<b>Positive</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "bands", q: "On heating, the resistance of a semiconductor:", o: ["Decreases", "Increases", "Stays the same", "Becomes infinite"], a: 0, hint: "More carriers.", why: "<b>Decreases</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "junction", q: "The barrier potential of a silicon p-n junction is about:", o: ["0.7 V", "0.3 V", "7 V", "1.1 V"], a: 0, hint: "Si.", why: "<b>0.7 V</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "rectifier", q: "A full-wave rectifier on 50 Hz mains gives a ripple frequency of:", o: ["100 Hz", "50 Hz", "25 Hz", "200 Hz"], a: 0, hint: "2 × input.", why: "<b>100 Hz</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "intrinsic", q: "n_i = 1.5 × 10¹⁶ m⁻³; n_e = 10²² m⁻³. Then n_h =", o: ["2.25 × 10¹⁰ m⁻³", "1.5 × 10⁶ m⁻³", "10²² m⁻³", "2.25 × 10³² m⁻³"], a: 0, hint: "n_i²/n_e.", why: "<b>2.25 × 10¹⁰ m⁻³</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "bias", q: "In reverse bias, the width of the depletion layer:", o: ["Increases", "Decreases", "Becomes zero", "Is unchanged"], a: 0, hint: "Barrier raised.", why: "<b>Increases</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "extrinsic", q: "An n-type semiconductor is electrically neutral.", r: "Each free electron is balanced by a positive donor ion.", a: 0, hint: "Charge balance.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "rectifier", q: "A p-n junction diode can be used as a rectifier.", r: "A diode conducts much more easily in one direction than the other.", a: 0, hint: "One-way.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "bands", q: "Insulators conduct well at room temperature.", r: "Insulators have a large band gap.", a: 3, hint: "Large gap.", why: "A is false; R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "intrinsic", q: "In an intrinsic semiconductor, the number of electrons equals the number of holes.", a: true, hint: "Pairs.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "extrinsic", q: "Holes are the majority carriers in n-type material.", a: false, hint: "Electrons.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "bias", q: "A p-n diode obeys Ohm's law.", a: false, hint: "Non-linear.", why: "False." },
    { id: "q15", t: "match", d: "E", m: 4, c: "bands", q: "Match the material with its class.", pairs: [["Copper", "Conductor"], ["Germanium", "Semiconductor"], ["Diamond", "Insulator"], ["Phosphorus-doped Si", "n-type semiconductor"]], hint: "Bands and doping.", why: "Classification." },
    { id: "q16", t: "match", d: "M", m: 4, c: "extrinsic", q: "Match the dopant with the semiconductor type.", pairs: [["Arsenic", "n-type (donor)"], ["Gallium", "p-type (acceptor)"], ["Antimony", "n-type, pentavalent"], ["Indium", "p-type, trivalent"]], hint: "Valency.", why: "Pentavalent → n; trivalent → p." },
    { id: "q17", t: "match", d: "M", m: 4, c: "bias", q: "Match the condition with the effect.", pairs: [["Forward bias", "Depletion layer narrows"], ["Reverse bias", "Depletion layer widens"], ["Above knee voltage (forward)", "Current rises sharply"], ["Large reverse voltage", "Breakdown"]], hint: "Characteristics.", why: "Diode behaviour." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "intrinsic", q: "n_e n_h = ______.", acc: ["n_i²", "ni²", "ni^2", "n_i^2"], hint: "Mass action.", why: "<b>n_i²</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "bias", q: "ΔV = 0.1 V and ΔI = 10 mA give dynamic resistance ______ Ω.", acc: ["10"], hint: "ΔV/ΔI.", why: "<b>10</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "rectifier", q: "A half-wave rectifier on 50 Hz gives output frequency ______ Hz.", acc: ["50"], hint: "Same as input.", why: "<b>50</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "bands", q: "The longest wavelength that can create electron-hole pairs in Si (Eg = 1.1 eV) is about ______ nm.", acc: ["1130", "1127", "1100"], hint: "1240/1.1.", why: "<b>≈ 1130</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "junction", q: "Name the region near a p-n junction that has no free charge carriers.", acc: ["depletion layer", "depletion region"], hint: "Depleted.", why: "<b>Depletion layer</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "rectifier", q: "What is used to smooth the output of a rectifier?", acc: ["capacitor", "capacitor filter", "filter"], hint: "Charges and discharges.", why: "<b>Capacitor (filter)</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "bands", q: "Distinguish between conductors, semiconductors and insulators on the basis of energy bands.", hint: "Gap.", why: "", points: [{ p: "Conductors: valence and conduction bands overlap", m: 1, k: ["overlap"] }, { p: "Semiconductors: small gap (< 3 eV), e.g. Si 1.1 eV", m: 1, k: ["small", "1.1"] }, { p: "Insulators: large gap (> 3 eV), e.g. diamond 5.4 eV", m: 1, k: ["large", "5.4"] }], model: "<p><b>Conductors</b>: valence and conduction bands <b>overlap</b>, so many electrons are free. <b>Semiconductors</b>: a <b>small gap</b> (< 3 eV; Si 1.1 eV) that some electrons cross at room temperature. <b>Insulators</b>: a <b>large gap</b> (> 3 eV; diamond 5.4 eV) that electrons almost never cross.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "junction", q: "Explain how a depletion layer and barrier potential form at a p-n junction.", hint: "Diffusion and drift.", why: "", points: [{ p: "Electrons diffuse from n to p; holes from p to n", m: 1, k: ["diffuse"] }, { p: "Fixed ions left behind form a depletion layer and an electric field", m: 1, k: ["ions", "field"] }, { p: "Field causes drift that balances diffusion: barrier potential (~0.7 V Si)", m: 1, k: ["drift", "0.7"] }], model: "<p>At the junction, electrons <b>diffuse</b> from n to p and holes from p to n, where they recombine. They leave behind fixed <b>positive ions</b> on the n-side and <b>negative ions</b> on the p-side: the <b>depletion layer</b>.</p><p>These ions set up an electric field from n to p, which causes minority carriers to <b>drift</b> back. Equilibrium comes when drift balances diffusion, leaving a <b>barrier potential</b> (≈ 0.7 V for Si).</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "bias", q: "Draw (describe) the V-I characteristics of a p-n junction diode in forward and reverse bias and explain them.", hint: "Knee, μA, breakdown.", why: "", points: [{ p: "Forward: little current until knee (~0.7 V), then sharp rise (mA)", m: 1, k: ["knee", "0.7"] }, { p: "Reason: applied voltage overcomes barrier", m: 1, k: ["barrier"] }, { p: "Reverse: tiny, nearly constant current (μA) of minority carriers", m: 1, k: ["μa", "minority"] }, { p: "At breakdown voltage, reverse current rises suddenly", m: 1, k: ["breakdown"] }], model: "<p><b>Forward bias</b>: almost no current until the applied voltage reaches the <b>threshold (knee) voltage</b> (≈ 0.7 V for Si), because the barrier must first be overcome. Beyond it the current rises <b>sharply</b> (mA).</p><p><b>Reverse bias</b>: only a <b>tiny, nearly constant current</b> (μA) due to minority carriers. At the <b>breakdown voltage</b>, reverse current suddenly increases.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "rectifier", q: "With a labelled description, explain the working of a full-wave rectifier using two diodes and draw (describe) the input and output waveforms.", hint: "Centre tap.", why: "", points: [{ p: "Centre-tapped transformer; D₁ and D₂ to the two ends; load to centre tap", m: 1, k: ["centre", "tap"] }, { p: "First half: D₁ forward, D₂ reverse; current through load one way", m: 1, k: ["d₁", "d1"] }, { p: "Second half: D₂ forward, D₁ reverse; current through load same way", m: 1, k: ["d₂", "d2", "same direction"] }, { p: "Output: unidirectional pulses at twice the input frequency", m: 1, k: ["twice", "100"] }], model: "<p>The secondary of a <b>centre-tapped</b> transformer feeds diodes D₁ and D₂ at its two ends; the load joins their outputs to the centre tap.</p><p>In one half-cycle, end A is positive: <b>D₁ conducts</b>, D₂ is reverse-biased. In the next half-cycle, end B is positive: <b>D₂ conducts</b>. In both cases current flows through the load in the <b>same direction</b>.</p><p>Input: a sine wave. Output: a series of positive humps, one for every half-cycle, so the ripple frequency is <b>twice the input</b> (100 Hz for 50 Hz mains).</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "extrinsic", q: "(a) Explain how n-type and p-type semiconductors are formed, with energy-band ideas. (b) Silicon (n_i = 1.5 × 10¹⁶ m⁻³) is doped with 10²² acceptors/m³. Find n_h and n_e, and name the type. (c) Why does a semiconductor's conductivity rise with temperature?", hint: "n_e n_h = n_i².", why: "", points: [{ p: "(a) n-type: pentavalent donor gives a free electron; donor level just below conduction band", m: 1, k: ["pentavalent", "donor"] }, { p: "(a) p-type: trivalent acceptor creates a hole; acceptor level just above valence band", m: 1, k: ["trivalent", "acceptor"] }, { p: "(b) n_h ≈ 10²² m⁻³", m: 1, k: ["10²²"] }, { p: "(b) n_e = 2.25 × 10¹⁰ m⁻³; p-type", m: 1, k: ["2.25 × 10¹⁰", "p-type"] }, { p: "(c) More electrons gain energy to cross the band gap", m: 1, k: ["cross", "gap"] }, { p: "(c) More carriers ⇒ higher conductivity (resistance falls)", m: 1, k: ["more carriers", "falls"] }], model: "<p>(a) <b>n-type</b>: adding a <b>pentavalent</b> atom (P, As) to Si; four electrons bond and the fifth is loosely held. Its energy (donor level) is just below the conduction band, so it is easily freed: electrons become majority carriers. <b>p-type</b>: adding a <b>trivalent</b> atom (B, Al) leaves one bond incomplete, a <b>hole</b>. The acceptor level is just above the valence band, so electrons fill it easily, leaving holes in the valence band as majority carriers.</p><p>(b) n<sub>h</sub> ≈ N<sub>A</sub> = <b>10²² m⁻³</b>; n<sub>e</sub> = n<sub>i</sub>²/n<sub>h</sub> = <b>2.25 × 10¹⁰ m⁻³</b>; the material is <b>p-type</b>.</p><p>(c) On heating, more electrons gain enough energy to <b>cross the band gap</b>, creating more electron-hole pairs. With <b>more carriers</b>, conductivity rises (resistance falls).</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "rectifier", q: "A laptop adapter turns mains AC into DC mainly using:", o: ["A transformer, rectifier diodes and a filter capacitor", "Only a resistor", "Only a capacitor", "A light bulb"], a: 0, hint: "Power supply.", why: "<b>Transformer, rectifier, filter</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "bands", q: "Solar cells are often made of silicon because:", o: ["Its band gap lets visible and near-IR photons create carriers", "It is a metal", "It has no band gap", "It is an insulator"], a: 0, hint: "Eg ≈ 1.1 eV.", why: "<b>Suitable band gap</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "extrinsic", passage: "A lab adds boron to pure germanium.", q: "The result is:", o: ["p-type germanium", "n-type germanium", "An insulator", "A metal"], a: 0, hint: "Trivalent.", why: "<b>p-type</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "junction", passage: "The p-type piece is joined to an n-type piece to make a diode.", q: "At the junction a region forms that has:", o: ["Only fixed ions and no free carriers", "Extra free electrons", "Extra holes only", "Metal atoms"], a: 0, hint: "Depletion.", why: "<b>Depletion layer</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "rectifier", passage: "The diode is placed in series with a bulb on a 6 V AC supply.", q: "The bulb:", o: ["Glows dimmer, lit only in alternate half-cycles", "Glows brighter", "Does not glow at all", "Glows the same"], a: 0, hint: "Half-wave.", why: "<b>Half-wave</b>: dimmer." }
  ],
  find: {
    mcq: [
      { s: "Gap between valence and conduction bands.", o: ["Band gap", "Depletion layer", "Barrier potential", "Ripple"], a: 0, c: "bands", d: "E", why: "<b>Band gap</b>." },
      { s: "Bands overlap; many free electrons.", o: ["Conductor", "Insulator", "Semiconductor", "Diode"], a: 0, c: "bands", d: "M", why: "<b>Conductor</b>." },
      { s: "Gap of 5.4 eV.", o: ["Insulator", "Semiconductor", "Conductor", "n-type"], a: 0, c: "bands", d: "C", why: "<b>Insulator</b>." },
      { s: "Pure silicon with equal electrons and holes.", o: ["Intrinsic semiconductor", "n-type", "p-type", "Conductor"], a: 0, c: "intrinsic", d: "E", why: "<b>Intrinsic</b>." },
      { s: "n_e n_h = n_i².", o: ["Mass-action law", "Ohm's law", "Rectification", "Barrier potential"], a: 0, c: "intrinsic", d: "M", why: "<b>Mass action</b>." },
      { s: "Pentavalent dopant; electrons majority.", o: ["n-type semiconductor", "p-type", "Intrinsic", "Insulator"], a: 0, c: "extrinsic", d: "E", why: "<b>n-type</b>." },
      { s: "Trivalent dopant creates holes.", o: ["p-type semiconductor", "n-type", "Conductor", "Diode"], a: 0, c: "extrinsic", d: "M", why: "<b>p-type</b>." },
      { s: "Doped crystal remains neutral.", o: ["Extrinsic semiconductor charge balance", "Depletion layer", "Breakdown", "Rectifier"], a: 0, c: "extrinsic", d: "C", why: "<b>Neutrality</b>." },
      { s: "Fixed ions, no free carriers, near the junction.", o: ["Depletion layer", "Band gap", "Ripple", "Filter"], a: 0, c: "junction", d: "E", why: "<b>Depletion layer</b>." },
      { s: "About 0.7 V for silicon.", o: ["Barrier potential", "Band gap", "Ripple", "Breakdown"], a: 0, c: "junction", d: "M", why: "<b>Barrier</b>." },
      { s: "p-side to positive: current flows.", o: ["Forward bias", "Reverse bias", "Breakdown", "Intrinsic"], a: 0, c: "bias", d: "E", why: "<b>Forward bias</b>." },
      { s: "Tiny μA current; layer widens.", o: ["Reverse bias", "Forward bias", "Rectifier output", "Conductor"], a: 0, c: "bias", d: "M", why: "<b>Reverse bias</b>." },
      { s: "ΔV/ΔI = 10 Ω.", o: ["Dynamic resistance", "Band gap", "Ripple", "Barrier"], a: 0, c: "bias", d: "C", why: "<b>Dynamic resistance</b>." },
      { s: "AC converted to pulsating DC.", o: ["Rectifier", "Transformer", "Insulator", "Doping"], a: 0, c: "rectifier", d: "E", why: "<b>Rectifier</b>." },
      { s: "Both half-cycles used; 100 Hz ripple.", o: ["Full-wave rectifier", "Half-wave rectifier", "Filter only", "Reverse bias"], a: 0, c: "rectifier", d: "M", why: "<b>Full-wave</b>." },
      { s: "Capacitor charges at peaks and smooths output.", o: ["Filter in a rectifier", "Depletion layer", "Doping", "Band gap"], a: 0, c: "rectifier", d: "C", why: "<b>Filter</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Band gap.", "Energy bands: conductors, insulators, semiconductors", "bands"], ["n_e = n_h.", "Intrinsic semiconductors", "intrinsic"], ["Donors and acceptors.", "n-type and p-type semiconductors", "extrinsic"], ["Depletion layer.", "Formation of a p-n junction", "junction"], ["Knee voltage.", "Forward and reverse bias, V-I characteristics", "bias"], ["AC to DC.", "Diode as a rectifier", "rectifier"]] }
    ],
    wrong: [
      { stmts: ["Si band gap ≈ 1.1 eV.", "Insulators have gaps > 3 eV.", "Metals have a large band gap.", "Semiconductor resistance falls on heating."], a: 2, c: "bands", why: "Metals have <b>overlapping</b> bands." },
      { stmts: ["n-type uses pentavalent dopants.", "p-type uses trivalent dopants.", "n-type is negatively charged.", "n_e n_h = n_i²."], a: 2, c: "extrinsic", why: "It is <b>neutral</b>." },
      { stmts: ["Forward bias narrows the depletion layer.", "Reverse bias widens it.", "A diode is ohmic.", "Full-wave ripple is twice the input frequency."], a: 2, c: "bias", why: "A diode is <b>non-ohmic</b>." }
    ],
    para: [
      { target: "Diode as a rectifier", c: "rectifier", sents: ["A charger had to turn mains AC into DC for a phone.", "Its diodes let current through in one direction only, giving pulsating DC.", "The charger was white.", "It got slightly warm."], a: 1, why: "<b>Rectifier</b>." },
      { target: "n-type and p-type semiconductors", c: "extrinsic", sents: ["A factory added tiny amounts of phosphorus to pure silicon wafers.", "Each phosphorus atom supplied an extra free electron.", "The wafers were round.", "Workers wore gowns."], a: 1, why: "<b>n-type</b>." },
      { target: "Forward and reverse bias, V-I characteristics", c: "bias", sents: ["A student connected a diode to a battery and an LED lit up.", "When she reversed the diode, almost no current flowed.", "The LED was red.", "Her bench was messy."], a: 1, why: "<b>Bias</b>." }
    ],
    explain: [
      { s: "Silicon conducts better on a hot day.", o: ["More electrons cross the band gap", "Holes vanish", "Doping increases", "The gap widens"], a: 0, c: "bands", why: "<b>More carriers</b>." },
      { s: "A diode blocks current in reverse bias.", o: ["The barrier is raised and the depletion layer widens", "Electrons stop existing", "It becomes a conductor", "Holes multiply"], a: 0, c: "bias", why: "<b>Wider barrier</b>." },
      { s: "Full-wave output is easier to smooth.", o: ["Pulses come twice as often (100 Hz)", "It has no ripple at all", "It uses one diode", "It blocks DC"], a: 0, c: "rectifier", why: "<b>Higher ripple frequency</b>." },
      { s: "Doping raises conductivity hugely.", o: ["Carrier numbers rise about a million times", "Band gap disappears", "Crystal becomes metal", "Holes are destroyed"], a: 0, c: "extrinsic", why: "<b>More carriers</b>." }
    ]
  }
});
