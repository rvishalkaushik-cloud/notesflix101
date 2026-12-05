/* Printable packs · Class XII Physics · Ch 1 Electric Charges and Fields. Original questions; every answer checked. */
module.exports = ({ T, PR }) => ({
num: "1", subject: "Physics", title: "Electric Charges and Fields",
...PR.num,
passMeta: "Free printable CBSE Class XII Physics Chapter 1 Electric Charges and Fields pack for weak students: Coulomb's law, electric field, electric dipole, field lines, flux and Gauss's law, with solved numericals and practice questions.",
topMeta: "Free printable CBSE Class XII Physics Electric Charges and Fields pack for full marks: Gauss's law derivations, dipole fields and torque, neutral points, flux through a cube, traps and HOTS questions with answer key.",
passCard: "For students who find Physics hard: about 4 pages. Coulomb's law, field and dipole formulas, Gauss's law results as tables, solved numericals (incl. a 5-mark derivation), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: Gauss's law derivations, dipole results, neutral points and flux tricks, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.physPass,
  pages: 4,
  lead: "This chapter carries about <b>5 marks</b>. Learn <b>Coulomb's law</b>, the <b>dipole formulas</b> and the <b>three Gauss's law results</b> (line, sheet, shell). One derivation comes almost every year.",
  topics: [
    { h: "Charge and Coulomb's law", html: T(["Idea", "Formula / fact"], [
        ["Quantisation", "q = ne, e = 1.6 × 10⁻¹⁹ C"],
        ["Coulomb's law", "F = kq₁q₂/r², k = 1/4πε₀ = 9 × 10⁹ N m² C⁻²"],
        ["In a medium", "F = F₀/K (K = dielectric constant)"],
        ["Conservation", "Total charge of an isolated system is constant"]
      ]) },
    { h: "Electric field and dipole", html: T(["Item", "Formula"], [
        ["Field of point charge", "E = kq/r² (away from +q)"],
        ["Dipole moment", "p = q × 2a (from −q to +q), unit C m"],
        ["Axial line (r ≫ a)", "E = 2kp/r³ (along p)"],
        ["Equatorial line (r ≫ a)", "E = kp/r³ (opposite to p)"],
        ["Torque in uniform E", "τ = pE sin θ; net force = 0"]
      ]) },
    { h: "Flux and Gauss's law", html: T(["Item", "Formula"], [
        ["Electric flux", "φ = E·A = EA cos θ, unit N m² C⁻¹"],
        ["Gauss's law", "φ = q_enclosed/ε₀"],
        ["Infinite line charge λ", "E = λ/2πε₀r"],
        ["Infinite plane sheet σ", "E = σ/2ε₀ (independent of distance)"],
        ["Thin spherical shell", "Outside: kq/r²; inside: 0"]
      ]) },
    { h: "Field lines", html: T(["Property", "Why it matters"], [
        ["Start on +, end on −", "Show direction of field"],
        ["Never cross", "Field has one direction at a point"],
        ["Closer lines = stronger field", "Density shows strength"],
        ["Perpendicular to conductor surface", "No field along the surface"]
      ]) }
  ],
  facts: [
    "1 coulomb = charge of about <b>6.25 × 10¹⁸ electrons</b>.",
    "Electric field inside a conductor (in electrostatics) is <b>zero</b>.",
    "A dipole in a <b>uniform</b> field feels torque but <b>no net force</b>.",
    "Gauss's law is true for <b>any closed surface</b>; the surface is called a Gaussian surface.",
    "ε₀ = 8.854 × 10⁻¹² C² N⁻¹ m⁻²."
  ],
  solved: [
    { t: "Solved 1 · Coulomb's law", m: 1, c: "The distance between two point charges is halved.",
      q: "How does the force change?",
      a: ["F ∝ 1/r² ⇒ force becomes <b>4 times</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Force", m: 2, c: "Charges of 2 µC and 3 µC are 30 cm apart in air.",
      q: "Find the force between them.",
      a: ["F = kq₁q₂/r² = 9 × 10⁹ × 2 × 10⁻⁶ × 3 × 10⁻⁶ / (0.3)². <span class=\"mk\">(1)</span>", "<b>F = 0.6 N</b> (repulsive). <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Dipole torque", m: 3, c: "A dipole has charges ±5 µC separated by 2 mm. It is placed at 30° to a uniform field of 2 × 10⁵ N/C.",
      q: "Find the dipole moment and the torque.",
      a: ["p = q × 2a = 5 × 10⁻⁶ × 2 × 10⁻³ = <b>10⁻⁸ C m</b>. <span class=\"mk\">(1)</span>",
        "τ = pE sin θ = 10⁻⁸ × 2 × 10⁵ × 0.5. <span class=\"mk\">(1)</span>",
        "<b>τ = 10⁻³ N m</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Gauss's law (5 marks)", m: 5, c: "An infinitely long straight wire has uniform linear charge density λ.",
      q: "Use Gauss's law to find the field at distance r. Find E for λ = 2 µC/m at r = 10 cm.",
      a: ["Gaussian surface: a <b>cylinder</b> of radius r and length l, coaxial with the wire (draw it). <span class=\"mk\">(1)</span>",
        "Flux through flat ends = 0 (E ∥ surface); through curved surface = E × 2πrl. <span class=\"mk\">(1)</span>",
        "Gauss: E × 2πrl = λl/ε₀ ⇒ <b>E = λ/2πε₀r</b>, radially outward for λ > 0. <span class=\"mk\">(1)</span>",
        "E = 2kλ/r = 2 × 9 × 10⁹ × 2 × 10⁻⁶ / 0.1 = <b>3.6 × 10⁵ N/C</b>. <span class=\"mk\">(2)</span>"] }
  ],
  mcq: [
    "SI unit of electric flux: (a) N C⁻¹ (b) N m² C⁻¹ (c) C m (d) V m⁻²",
    "Electric field inside a charged conductor is: (a) maximum (b) zero (c) infinite (d) σ/ε₀",
    "Net force on a dipole in a uniform field: (a) pE (b) 2pE (c) zero (d) pE sin θ",
    "Charge on a body is always: (a) any value (b) an integral multiple of e (c) a fraction of e (d) zero"
  ],
  practice: [
    { t: "P1 · Quantisation", m: 1, c: "How many electrons must be added to a neutral body to give it a charge of −1 µC?", n: 2 },
    { t: "P2 · Flux", m: 2, c: "A charge of 8.85 µC is placed inside a closed cube. Find the total flux through the cube.", n: 2 },
    { t: "P3 · Field lines", m: 2, c: "Why can two electric field lines never cross? Give one more property of field lines.", n: 3 },
    { t: "P4 · Field", m: 2, c: "Find the electric field 30 cm from a point charge of 2 µC.", n: 2 },
    { t: "P5 · Long answer (5 marks)", m: 5, c: "Derive the electric field at a point on the axial line of a short dipole. Find it at 20 cm for p = 4 × 10⁻⁹ C m.", n: 8 }
  ],
  key: [
    "<b>P1</b> n = q/e = 10⁻⁶/1.6 × 10⁻¹⁹ = <b>6.25 × 10¹²</b>.",
    "<b>P2</b> φ = q/ε₀ = 8.85 × 10⁻⁶/8.854 × 10⁻¹² ≈ <b>10⁶ N m² C⁻¹</b>.",
    "<b>P3</b> At the crossing the field would have two directions, which is impossible; lines start on + and end on −.",
    "<b>P4</b> E = 9 × 10⁹ × 2 × 10⁻⁶/0.09 = <b>2 × 10⁵ N/C</b>.",
    "<b>P5</b> E = 2kpr/(r² − a²)² ≈ 2kp/r³; E = 2 × 9 × 10⁹ × 4 × 10⁻⁹/0.008 = <b>9000 N/C</b> along p.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (c) · 4 (b)"
  ]
},
top: {
  ...PR.physTop,
  weightNote: "Based on the 2023, 2024 and 2025 board papers and the CBSE sample papers. This chapter carries about 5 marks: usually a Gauss's law or dipole derivation, plus MCQs or assertion–reason.",
  weights: [
    ["Gauss's law applications (line, sheet, shell)", "★★★", "Not drawing the Gaussian surface"],
    ["Dipole: axial/equatorial field, torque", "★★★", "Wrong direction of p (it is −q to +q)"],
    ["Coulomb's law numericals", "★★★", "Not converting µC and cm to SI"],
    ["Flux through cube/surfaces", "★★", "Forgetting flux depends only on enclosed charge"],
    ["Field lines and properties (MCQ)", "★★", "Saying lines can form closed loops"]
  ],
  defs: [
    "<b>Electric field:</b> force per unit positive test charge, E = F/q₀.",
    "<b>Electric dipole moment:</b> p = q × 2a, directed from −q to +q.",
    "<b>Electric flux:</b> φ = ∮E·dA, the number of field lines crossing a surface.",
    "<b>Gauss's law:</b> total flux through a closed surface = q_enclosed/ε₀.",
    "<b>Linear charge density:</b> λ = charge per unit length (C/m)."
  ],
  traps: [
    ["Electric field lines form closed loops.", "<b>False.</b> They start on + and end on −."],
    ["Flux through a closed surface depends on charges outside it.", "<b>False.</b> Only enclosed charge."],
    ["Field due to an infinite sheet decreases with distance.", "<b>False.</b> It is σ/2ε₀, constant."],
    ["Field inside a charged spherical shell is zero.", "<b>True.</b>"],
    ["A dipole in a uniform field has zero net force.", "<b>True.</b>"],
    ["Charge can be 2.4 × 10⁻¹⁹ C.", "<b>False.</b> Not a multiple of e."],
    ["Dipole moment points from + to −.", "<b>False.</b> From − to +."],
    ["Coulomb force decreases in a medium of K > 1.", "<b>True.</b> F = F₀/K."]
  ],
  extra: [
    { h: "Gauss's law derivation layout", html: '<p>1. Draw the charge and a <b>labelled Gaussian surface</b> (cylinder for line/sheet, sphere for shell).<br>2. Split the flux surface by surface; say why some parts give zero flux.<br>3. Write q_enclosed.<br>4. Apply φ = q/ε₀ and box the result with direction.</p>' }
  ],
  bad: "E = λ/2πε₀r because of Gauss's law.",
  good: "Take a coaxial <b>cylindrical Gaussian surface</b> (radius r, length l). Flux through ends = 0; curved surface: E·2πrl. Gauss: E·2πrl = λl/ε₀ ⇒ <b>E = λ/2πε₀r</b>, radially outward.",
  keywords: "quantisation · conservation · Coulomb's law · permittivity · dielectric constant · electric field · test charge · dipole moment · axial · equatorial · torque · flux · Gaussian surface · Gauss's law · linear and surface charge density.",
  hots: [
    { t: "H1 · Two sheets", m: 3, c: "Two large parallel plane sheets carry charge densities +σ and −σ.",
      q: "Find the field between them and outside.",
      a: ["Each sheet gives σ/2ε₀. Between them the fields add: <b>σ/ε₀</b>. <span class=\"mk\">(2)</span>", "Outside they cancel: <b>zero</b>. <span class=\"mk\">(1)</span>"] },
    { t: "H2 · Cube face", m: 2, c: "A charge q sits at the centre of a cube.",
      q: "Find the flux through one face.",
      a: ["Total flux q/ε₀ shared equally by 6 faces ⇒ <b>q/6ε₀</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Neutral point", m: 3, c: "Charges +4 µC and +9 µC are 1 m apart.",
      q: "Where is the field zero?",
      a: ["k(4)/x² = k(9)/(1 − x)² ⇒ 2/x = 3/(1 − x). <span class=\"mk\">(2)</span>", "<b>x = 0.4 m from the 4 µC charge</b>, between them. <span class=\"mk\">(1)</span>"] }
  ],
  practice: [
    { t: "T1 · 5 marks", m: 5, c: "Using Gauss's law, find the field of a uniformly charged thin spherical shell (a) outside (b) inside. Find E at 20 cm from the centre of a shell of radius 10 cm carrying 8 nC.", n: 8 },
    { t: "T2 · Torque", m: 2, c: "A dipole of moment 4 × 10⁻⁹ C m makes 60° with a field of 5 × 10⁴ N/C. Find the torque.", n: 2 },
    { t: "T3 · MCQ", m: 1, c: "SI unit of ε₀: (a) C² N⁻¹ m⁻² (b) N m² C⁻² (c) N C⁻¹ (d) C m⁻²" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Electric field inside a charged conducting shell is zero. R: A Gaussian surface inside the shell encloses no charge. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Medium", m: 2, c: "Two charges are moved from air into a medium of K = 4 and their distance is doubled. How does the force change?", n: 2 }
  ],
  key: [
    "<b>T1</b> Outside: E = kq/r²; inside: 0. E = 9 × 10⁹ × 8 × 10⁻⁹/0.04 = <b>1800 N/C</b>.",
    "<b>T2</b> τ = 4 × 10⁻⁹ × 5 × 10⁴ × sin 60° ≈ <b>1.73 × 10⁻⁴ N m</b>.",
    "<b>T3</b> (a).",
    "<b>T4</b> (a).",
    "<b>T5</b> F/K and F/4 ⇒ <b>F/16</b>."
  ]
}
});
