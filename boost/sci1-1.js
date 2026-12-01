/* Boost for Class 10 Science · Ch 1 Chemical Reactions and Equations · Part 1 (sci1-1).
   Adds: Reaction Lab (4 animated experiments), Balance-it Machine, Reaction-type cinema, Type sorter. */
(function () {
  var B = window.NFBoost; if (!B) return;
  var NS = "http://www.w3.org/2000/svg";
  function el(tag, at, parent) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); if (parent) parent.appendChild(e); return e; }
  function sub(f) { return f.replace(/(\d+)/g, "<sub>$1</sub>"); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ================= 1. REACTION LAB ================= */
  var SIGNS = ["Change in colour", "Gas is given off", "A precipitate forms", "Heat and light given out"];
  var EXPS = [
    { id: "mg", tab: "🔥 Magnesium burns", ans: 3,
      cap: "Dazzling white flame → white powder (magnesium oxide)",
      eq: "2Mg(s) + O₂(g) → 2MgO(s)",
      why: "Burning magnesium gives out <b>heat and light</b> (a dazzling white flame) and leaves a <b>white powder</b> — a new substance, magnesium oxide." },
    { id: "zn", tab: "🫧 Zinc + acid", ans: 1,
      cap: "Bubbles of hydrogen gas rise · the tube feels warm",
      eq: "Zn(s) + H₂SO₄(aq) → ZnSO₄(aq) + H₂(g)↑",
      why: "Zinc reacts with dilute sulphuric acid and <b>hydrogen gas</b> is given off — you see bubbles. A burning splinter held near it goes out with a <b>pop</b>." },
    { id: "pb", tab: "🟡 Lead nitrate + KI", ans: 2,
      cap: "A yellow solid appears and settles — a precipitate",
      eq: "Pb(NO₃)₂(aq) + 2KI(aq) → PbI₂(s)↓ + 2KNO₃(aq)",
      why: "Two clear solutions mix and an insoluble <b>yellow precipitate</b> of lead iodide forms." },
    { id: "fe", tab: "🔩 Iron nail in CuSO₄", ans: 0,
      cap: "Blue solution turns pale green · nail gets a brown coat",
      eq: "Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)",
      why: "Iron pushes copper out of copper sulphate. The <b>blue colour fades to pale green</b> (iron sulphate) and <b>brown copper</b> coats the nail." }
  ];
  function labBody() {
    return '<p class="nfb-tip">Pick an experiment, press <b>Start reaction</b>, watch closely — then say which sign of a chemical reaction you saw.</p>' +
      '<div class="nfb-tabs">' + EXPS.map(function (x, i) { return '<button class="nfb-tab' + (i ? "" : " on") + '" data-i="' + i + '" type="button">' + x.tab + "</button>"; }).join("") + "</div>" +
      '<div class="nfb-stage"><svg viewBox="0 0 600 340" aria-label="Animated experiment"></svg><div class="nfb-cap"></div></div>' +
      '<div class="nfb-row"><button class="nfb-btn go" type="button">▶ Start reaction</button><button class="nfb-btn alt pop" type="button" hidden>🔥 Pop test</button><button class="nfb-btn ghost again" type="button">↺ Reset</button></div>' +
      '<div class="nfb-q"><b>Which sign of a chemical reaction did you see?</b><div class="nfb-opts">' +
      SIGNS.map(function (s, i) { return '<button class="nfb-opt" data-o="' + i + '" type="button">' + s + "</button>"; }).join("") +
      '</div><div class="nfb-fb"></div></div>';
  }
  function labInit(root) {
    var svg = root.querySelector("svg"), cap = root.querySelector(".nfb-cap"), fb = root.querySelector(".nfb-fb");
    var cur = 0, raf = 0, t0 = 0, scene = null, done = {};
    function bench(g) { // lab bench + shelf
      el("rect", { x: 0, y: 300, width: 600, height: 40, fill: "#3b2f6b" }, g);
      el("rect", { x: 0, y: 296, width: 600, height: 6, fill: "#f9b91a", opacity: ".8" }, g);
      for (var i = 0; i < 12; i++) el("circle", { cx: 30 + i * 52, cy: 30 + (i % 3) * 14, r: 1.6, fill: "#fff", opacity: ".35" }, g);
    }
    function tube(g, x, liquid, level) { // test tube on a stand
      el("rect", { x: x - 70, y: 286, width: 140, height: 12, rx: 4, fill: "#6b5fb3" }, g);
      el("rect", { x: x + 46, y: 70, width: 8, height: 220, fill: "#8a7fd0" }, g);
      el("rect", { x: x + 14, y: 120, width: 40, height: 8, rx: 3, fill: "#8a7fd0" }, g);
      var liq = el("path", { d: "M" + (x - 20) + " " + level + " L" + (x - 20) + " 250 Q" + x + " 278 " + (x + 20) + " 250 L" + (x + 20) + " " + level + " Z", fill: liquid, opacity: ".85" }, g);
      el("path", { d: "M" + (x - 22) + " 80 L" + (x - 22) + " 250 Q" + x + " 282 " + (x + 22) + " 250 L" + (x + 22) + " 80", fill: "none", stroke: "#dfe6ff", "stroke-width": 4, opacity: ".9" }, g);
      el("rect", { x: x - 26, y: 74, width: 52, height: 8, rx: 4, fill: "#dfe6ff" }, g);
      el("path", { d: "M" + (x - 12) + " 100 L" + (x - 12) + " 240", stroke: "#fff", "stroke-width": 3, opacity: ".35", "stroke-linecap": "round" }, g);
      return liq;
    }
    var BUILD = {
      mg: function (g) {
        bench(g);
        el("path", { d: "M300 300 L300 250 M270 300 L330 300", stroke: "#8a7fd0", "stroke-width": 10, "stroke-linecap": "round" }, g); // burner
        var bf = el("path", { d: "M300 250 Q285 225 300 195 Q315 225 300 250 Z", fill: "#4aa8ff", opacity: ".9" }, g);
        el("path", { d: "M80 120 L250 175", stroke: "#bfc3d9", "stroke-width": 8, "stroke-linecap": "round" }, g); // tongs
        el("path", { d: "M80 132 L250 182", stroke: "#9ea3bf", "stroke-width": 8, "stroke-linecap": "round" }, g);
        var rib = el("line", { x1: 245, y1: 178, x2: 330, y2: 190, stroke: "#c9ced8", "stroke-width": 6, "stroke-linecap": "round" }, g);
        var glow = el("circle", { cx: 330, cy: 190, r: 0, fill: "url(#mgGlow)" }, g);
        var defs = el("defs", {}, svg);
        var rg = el("radialGradient", { id: "mgGlow" }, defs);
        el("stop", { offset: "0", "stop-color": "#ffffff" }, rg); el("stop", { offset: ".45", "stop-color": "#fffbe0", "stop-opacity": ".9" }, rg); el("stop", { offset: "1", "stop-color": "#fff6b0", "stop-opacity": "0" }, rg);
        var rays = el("g", { opacity: 0 }, g);
        for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; el("line", { x1: 330 + Math.cos(a) * 30, y1: 190 + Math.sin(a) * 30, x2: 330 + Math.cos(a) * 70, y2: 190 + Math.sin(a) * 70, stroke: "#fff8c4", "stroke-width": 4, "stroke-linecap": "round" }, rays); }
        el("ellipse", { cx: 360, cy: 288, rx: 70, ry: 10, fill: "#b7c4ff", opacity: ".5" }, g); // watch glass
        var ash = el("g", {}, g); var bits = [];
        for (var k = 0; k < 26; k++) bits.push(el("circle", { cx: 330 + (Math.random() * 40 - 20), cy: 195, r: 2 + Math.random() * 2.5, fill: "#ffffff", opacity: 0 }, ash));
        var pile = el("ellipse", { cx: 360, cy: 284, rx: 0, ry: 6, fill: "#f4f4f4" }, g);
        return function (t) {
          bf.setAttribute("d", "M300 250 Q" + (285 + Math.sin(t * 20) * 3) + " 225 300 " + (195 + Math.sin(t * 15) * 4) + " Q" + (315 + Math.sin(t * 17) * 3) + " 225 300 250 Z");
          if (t <= 0) return;
          var p = Math.min(1, t / 3.2);
          rib.setAttribute("x2", 330 - 70 * p); rib.setAttribute("y2", 190 - 10 * p);
          var on = t < 3.6 ? 1 : Math.max(0, 1 - (t - 3.6) / .8);
          glow.setAttribute("cx", 330 - 70 * p); glow.setAttribute("cy", 190 - 10 * p);
          glow.setAttribute("r", (60 + Math.sin(t * 30) * 10) * on);
          rays.setAttribute("opacity", on * (.6 + .4 * Math.sin(t * 25)));
          rays.setAttribute("transform", "translate(" + (-70 * p) + "," + (-10 * p) + ") rotate(" + (t * 40) + " 330 190)");
          bits.forEach(function (b, i) { var d = (t * 1.3 + i * .13) % 1.6; var x0 = 330 - 70 * p + ((i * 37) % 30 - 15); b.setAttribute("cx", x0 + d * 20); b.setAttribute("cy", 195 + d * 55); b.setAttribute("opacity", on ? .9 * (1 - d / 1.6) : 0); });
          pile.setAttribute("rx", 40 * p);
        };
      },
      zn: function (g) {
        bench(g);
        var liq = tube(g, 300, "#cfe9ff", 140);
        for (var i = 0; i < 6; i++) el("path", { d: "M" + (286 + i * 5) + " 262 l6 -6 l6 4 l-3 6 z", fill: "#8d93a8", stroke: "#5d6276" }, g);
        var bub = el("g", {}, g), bs = [];
        for (var k = 0; k < 22; k++) bs.push(el("circle", { cx: 300, cy: 250, r: 2 + (k % 4), fill: "none", stroke: "#ffffff", "stroke-width": 1.6, opacity: 0 }, bub));
        var spl = el("g", { opacity: 0 }, g);
        el("line", { x1: 420, y1: 30, x2: 318, y2: 68, stroke: "#c8955a", "stroke-width": 6, "stroke-linecap": "round" }, spl);
        el("path", { d: "M318 68 q-10 -14 2 -26 q6 14 10 12 q-2 10 -12 14z", fill: "#ffb020" }, spl);
        var pop = el("text", { x: 250, y: 50, fill: "#ffe14d", "font-size": 40, "font-weight": 800, "font-family": "Baloo 2, Poppins, sans-serif", opacity: 0 }, g); pop.textContent = "POP!";
        var heat = el("text", { x: 360, y: 230, fill: "#ff9b6b", "font-size": 16, "font-weight": 700, "font-family": "Poppins,sans-serif", opacity: 0 }, g); heat.textContent = "warm ♨";
        return function (t, extra) {
          if (t <= 0) return;
          bs.forEach(function (b, i) { var d = (t * .9 + i * .09) % 1; b.setAttribute("cx", 288 + (i * 13) % 24 + Math.sin(t * 6 + i) * 3); b.setAttribute("cy", 252 - d * 110); b.setAttribute("opacity", d < .95 ? .9 : 0); });
          heat.setAttribute("opacity", Math.min(1, t / 2));
          if (extra && extra.pop >= 0) { var u = t - extra.pop; spl.setAttribute("opacity", u < 1.4 ? 1 : 0); pop.setAttribute("opacity", u > .5 && u < 1.6 ? 1 : 0); pop.setAttribute("font-size", 40 + Math.max(0, u - .5) * 30); }
        };
      },
      pb: function (g) {
        bench(g);
        var liq = tube(g, 300, "#eaf3ff", 150);
        var drop = el("g", {}, g);
        el("rect", { x: 292, y: 10, width: 16, height: 48, rx: 6, fill: "#b9c2e6" }, drop);
        el("ellipse", { cx: 300, cy: 14, rx: 14, ry: 10, fill: "#f26b21" }, drop);
        var d1 = el("ellipse", { cx: 300, cy: 64, rx: 4, ry: 6, fill: "#eaf3ff", opacity: 0 }, g);
        var ppt = el("g", {}, g), ps = [];
        for (var k = 0; k < 60; k++) ps.push(el("circle", { cx: 300, cy: 160, r: 2 + Math.random() * 2, fill: "#ffd21f", opacity: 0 }, ppt));
        var bed = el("path", { d: "M282 262 Q300 276 318 262 Z", fill: "#ffc400", opacity: 0 }, g);
        return function (t) {
          if (t <= 0) return;
          var dd = (t * 1.6) % 1; d1.setAttribute("cy", 64 + dd * 90); d1.setAttribute("opacity", t < 2.5 && dd < .95 ? 1 : 0);
          ps.forEach(function (p, i) {
            var s = Math.max(0, t - .6 - (i % 20) * .05); if (!s) return;
            var y = Math.min(255 - (i % 6) * 2, 160 + s * (40 + (i % 7) * 12));
            p.setAttribute("cx", 282 + (i * 7) % 36 + Math.sin(s * 3 + i) * 2); p.setAttribute("cy", y); p.setAttribute("opacity", .95);
          });
          bed.setAttribute("opacity", Math.min(1, Math.max(0, (t - 2.5) / 1.5)));
        };
      },
      fe: function (g) {
        bench(g);
        el("path", { d: "M200 120 L200 290 Q200 296 206 296 L394 296 Q400 296 400 290 L400 120", fill: "none", stroke: "#dfe6ff", "stroke-width": 5 }, g);
        var liq = el("rect", { x: 203, y: 160, width: 194, height: 133, fill: "#2f7dff", opacity: ".85" }, g);
        el("rect", { x: 210, y: 166, width: 6, height: 118, fill: "#fff", opacity: ".25" }, g);
        el("line", { x1: 300, y1: 60, x2: 300, y2: 270, stroke: "#9aa1b4", "stroke-width": 10, "stroke-linecap": "round" }, g); // nail
        el("path", { d: "M286 60 L314 60", stroke: "#9aa1b4", "stroke-width": 8, "stroke-linecap": "round" }, g);
        var coat = el("line", { x1: 300, y1: 162, x2: 300, y2: 270, stroke: "#b5602c", "stroke-width": 12, "stroke-linecap": "round", opacity: 0 }, g);
        var a = [47, 125, 255], b = [159, 222, 170];
        return function (t) {
          if (t <= 0) { liq.setAttribute("fill", "#2f7dff"); return; }
          var p = Math.min(1, t / 3.5);
          liq.setAttribute("fill", "rgb(" + a.map(function (v, i) { return Math.round(v + (b[i] - v) * p); }).join(",") + ")");
          coat.setAttribute("opacity", p * .95);
        };
      }
    };
    var extra = { pop: -1 };
    function load(i) {
      cancelAnimationFrame(raf); cur = i; extra = { pop: -1 };
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      var g = el("g", {}, svg); scene = BUILD[EXPS[i].id](g);
      cap.textContent = EXPS[i].cap; cap.classList.remove("on");
      root.querySelector(".pop").hidden = EXPS[i].id !== "zn";
      root.querySelectorAll(".nfb-tab").forEach(function (b) { b.classList.toggle("on", +b.dataset.i === i); });
      root.querySelectorAll(".nfb-opt").forEach(function (b) { b.className = "nfb-opt"; b.disabled = false; });
      fb.innerHTML = ""; t0 = 0; idle();
    }
    function idle() { var s = performance.now(); (function f() { if (t0) return; scene(-1, extra); raf = requestAnimationFrame(f); })(); }
    function start() {
      cancelAnimationFrame(raf); t0 = performance.now();
      (function f() { var t = (performance.now() - t0) / 1000; scene(t, extra); if (t > 1.5) cap.classList.add("on"); raf = requestAnimationFrame(f); })();
    }
    root.querySelectorAll(".nfb-tab").forEach(function (b) { b.onclick = function () { load(+b.dataset.i); }; });
    root.querySelector(".go").onclick = start;
    root.querySelector(".again").onclick = function () { load(cur); };
    root.querySelector(".pop").onclick = function () { if (!t0) start(); extra.pop = (performance.now() - t0) / 1000; };
    root.querySelectorAll(".nfb-opt").forEach(function (b) {
      b.onclick = function () {
        var x = EXPS[cur], o = +b.dataset.o;
        if (o === x.ans) {
          b.classList.add("ok"); root.querySelectorAll(".nfb-opt").forEach(function (z) { z.disabled = true; });
          fb.innerHTML = "✅ " + x.why + '<span class="nfb-eq">' + x.eq + "</span>";
          done[x.id] = 1; B.star("lab-" + x.id, 5);
          if (Object.keys(done).length === EXPS.length) { B.confetti(root); B.toast("Lab complete! 🧪 All four signs spotted"); }
          if (!t0) start();
        } else { b.classList.add("no"); b.disabled = true; fb.textContent = "Not quite — watch the animation again and look for what changes."; }
      };
    });
    load(0);
  }

  /* ================= 2. BALANCE-IT MACHINE ================= */
  var EQS = [
    { l: ["H2", "O2"], r: ["H2O"], k: [2, 1, 2], name: "Making water" },
    { l: ["Mg", "O2"], r: ["MgO"], k: [2, 1, 2], name: "Burning magnesium" },
    { l: ["CH4", "O2"], r: ["CO2", "H2O"], k: [1, 2, 1, 2], name: "Burning methane" },
    { l: ["Fe", "H2O"], r: ["Fe3O4", "H2"], k: [3, 4, 1, 4], name: "Iron and steam (NCERT)" }
  ];
  var COL = { H: "#e9eef9", O: "#f2645a", Mg: "#b7bcc9", C: "#3c3c3c", Fe: "#c97b3c" };
  function atoms(f) { var o = {}; f.replace(/([A-Z][a-z]?)(\d*)/g, function (_, e, n) { o[e] = (o[e] || 0) + (n ? +n : 1); }); return o; }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function balBody() {
    return '<p class="nfb-tip">Change only the <b>big numbers in front</b> (coefficients) until every kind of atom is equal on both sides. Never change the small numbers inside a formula!</p>' +
      '<div class="nfb-tabs">' + EQS.map(function (q, i) { return '<button class="nfb-tab' + (i ? "" : " on") + '" data-i="' + i + '" type="button">' + q.name + "</button>"; }).join("") + "</div>" +
      '<div class="bal-eq" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;padding:14px;border-radius:16px;background:var(--bg,#fff6e5);font:700 20px Poppins,sans-serif"></div>' +
      '<div class="bal-tally" style="margin-top:12px;display:grid;gap:8px"></div><div class="nfb-fb"></div>';
  }
  function balInit(root) {
    var cur = 0, k = [], eqBox = root.querySelector(".bal-eq"), tally = root.querySelector(".bal-tally"), fb = root.querySelector(".nfb-fb"), won = {};
    function spec(f, i) {
      return '<span style="display:inline-flex;align-items:center;gap:4px;background:var(--card,#fff);border:2px solid var(--line,#ecd9b4);border-radius:14px;padding:4px 6px">' +
        '<button type="button" data-m="' + i + '" style="width:30px;height:30px;border-radius:10px;border:0;background:#fde2df;color:#c0392b;font:800 18px Poppins;cursor:pointer">−</button>' +
        '<b data-k="' + i + '" style="min-width:22px;text-align:center;color:var(--orange,#f26b21);font-size:24px">' + k[i] + "</b>" +
        '<span style="font-size:20px">' + sub(f) + "</span>" +
        '<button type="button" data-p="' + i + '" style="width:30px;height:30px;border-radius:10px;border:0;background:#d8f5e6;color:#12553a;font:800 18px Poppins;cursor:pointer">+</button></span>';
    }
    function draw() {
      var q = EQS[cur], all = q.l.concat(q.r), n = 0;
      eqBox.innerHTML = q.l.map(function (f) { return spec(f, n++); }).join('<span style="font-size:22px">+</span>') + '<span style="font-size:26px;color:var(--teal,#3bb5a0)">→</span>' + q.r.map(function (f) { return spec(f, n++); }).join('<span style="font-size:22px">+</span>');
      eqBox.querySelectorAll("button").forEach(function (b) {
        b.onclick = function () { var i = +(b.dataset.m || b.dataset.p); k[i] = Math.max(1, Math.min(9, k[i] + (b.dataset.p ? 1 : -1))); draw(); };
      });
      var L = {}, R = {}; n = 0;
      q.l.forEach(function (f) { var a = atoms(f), m = k[n++]; for (var e in a) L[e] = (L[e] || 0) + a[e] * m; });
      q.r.forEach(function (f) { var a = atoms(f), m = k[n++]; for (var e in a) R[e] = (R[e] || 0) + a[e] * m; });
      var els = Object.keys(L), ok = els.every(function (e) { return L[e] === R[e]; });
      function balls(c, e) { var s = ""; for (var i = 0; i < Math.min(c, 14); i++) s += '<i style="display:inline-block;width:11px;height:11px;margin:1px;border-radius:50%;background:' + COL[e] + ';border:1.5px solid rgba(0,0,0,.35)"></i>'; return s + (c > 14 ? " +" + (c - 14) : ""); }
      function side(c, e) { return '<span style="display:flex;align-items:center;gap:6px;flex-wrap:wrap"><small style="font:800 15px Poppins,sans-serif;min-width:16px">' + c + '</small><span style="line-height:0">' + balls(c, e) + "</span></span>"; }
      tally.innerHTML = els.map(function (e) {
        var eq = L[e] === R[e];
        return '<div style="display:grid;grid-template-columns:46px 1fr 34px 1fr;align-items:center;gap:6px;padding:8px;border-radius:12px;border:2px solid ' + (eq ? "#22a06b" : "#e2574c") + ';background:' + (eq ? "rgba(34,160,107,.08)" : "rgba(226,87,76,.07)") + '">' +
          '<b style="text-align:center;font-size:16px">' + e + '</b>' + side(L[e], e) + '<b style="text-align:center;font-size:20px;color:' + (eq ? "#22a06b" : "#e2574c") + '">' + (eq ? "=" : "≠") + '</b>' + side(R[e], e) + "</div>";
      }).join("");
      var g = k.reduce(gcd);
      if (ok && g === 1) {
        fb.innerHTML = "✅ Balanced! Atoms are neither made nor destroyed — that is the <b>law of conservation of mass</b>.";
        if (!won[cur]) { won[cur] = 1; B.star("bal-" + cur, 5); B.confetti(root); if (Object.keys(won).length === EQS.length) B.toast("Balance master! ⚖️ All four done"); }
      } else if (ok) fb.innerHTML = "⚖️ Balanced, but use the <b>smallest</b> whole numbers — divide all coefficients by " + g + ".";
      else fb.innerHTML = "Keep going: fix the rows marked <b style=\"color:#e2574c\">≠</b>.";
    }
    function load(i) { cur = i; k = EQS[i].k.map(function () { return 1; }); root.querySelectorAll(".nfb-tab").forEach(function (b) { b.classList.toggle("on", +b.dataset.i === i); }); draw(); }
    root.querySelectorAll(".nfb-tab").forEach(function (b) { b.onclick = function () { load(+b.dataset.i); }; });
    load(0);
  }

  /* ================= 3. REACTION-TYPE CINEMA ================= */
  function ball(x, y, c, t, anim) {
    return '<g><circle cx="' + x + '" cy="' + y + '" r="16" fill="' + c + '" stroke="#1d1b4f" stroke-width="2">' + (anim.c || "") + '</circle><text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle" font-family="Baloo 2,Poppins,sans-serif" font-weight="800" font-size="17" fill="#fff">' + (anim.t || "") + t + "</text></g>";
  }
  function mv(attr, vals, dur) { return '<animate attributeName="' + attr + '" values="' + vals + '" dur="' + (dur || 4) + 's" repeatCount="indefinite" keyTimes="0;0.15;0.55;0.85;1" calcMode="spline" keySplines=".4 0 .2 1;.4 0 .2 1;.4 0 .2 1;.4 0 .2 1"/>'; }
  function both(axis, a, b) { var v = a + ";" + a + ";" + b + ";" + b + ";" + a; return { c: mv(axis === "x" ? "cx" : "cy", v), t: mv(axis === "x" ? "x" : "y", axis === "x" ? v : v.split(";").map(function (z) { return +z + 6; }).join(";")) }; }
  var CINE = [
    { n: "Combination", c: "#f26b21", rule: "A + B → AB", ex: "CaO + H₂O → Ca(OH)₂",
      svg: function () { return ball(40, 60, "#f26b21", "A", both("x", 40, 103)) + ball(180, 60, "#3bb5a0", "B", both("x", 180, 137)); } },
    { n: "Decomposition", c: "#5a3fd1", rule: "AB → A + B", ex: "CaCO₃ → CaO + CO₂ (heat)",
      svg: function () { return '<text x="110" y="112" text-anchor="middle" font-size="20">🔥</text>' + ball(93, 60, "#5a3fd1", "A", both("x", 93, 40)) + ball(127, 60, "#f9b91a", "B", both("x", 127, 180)); } },
    { n: "Displacement", c: "#2b9bf4", rule: "A + BC → AC + B", ex: "Fe + CuSO₄ → FeSO₄ + Cu",
      svg: function () { return ball(150, 60, "#3bb5a0", "C", { c: "", t: "" }) + ball(118, 60, "#f9b91a", "B", both("x", 118, 190)) + ball(30, 60, "#2b9bf4", "A", both("x", 30, 118)); } },
    { n: "Double displacement", c: "#f2645a", rule: "AB + CD → AD + CB", ex: "Na₂SO₄ + BaCl₂ → BaSO₄ + 2NaCl",
      svg: function () {
        return ball(30, 60, "#f2645a", "A", { c: "", t: "" }) + ball(158, 60, "#5a3fd1", "C", { c: "", t: "" }) +
          ball(62, 60, "#f9b91a", "B", { c: mv("cx", "62;62;190;190;62") + mv("cy", "60;60;60;60;60"), t: mv("x", "62;62;190;190;62") }) +
          ball(190, 60, "#3bb5a0", "D", { c: mv("cx", "190;190;62;62;190"), t: mv("x", "190;190;62;62;190") });
      } }
  ];
  function cineBody() {
    return '<p class="nfb-tip">Watch the atoms move. Each loop shows how the partners change in one type of reaction.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px">' +
      CINE.map(function (c) {
        return '<div style="border-radius:16px;overflow:hidden;border:2px solid ' + c.c + ';background:var(--card,#fff)">' +
          '<div style="background:' + c.c + ';color:#fff;font:700 14px Poppins,sans-serif;padding:7px 10px">' + c.n + "</div>" +
          '<svg viewBox="0 0 220 120" style="display:block;width:100%;background:#1d1b4f">' + c.svg() + "</svg>" +
          '<div style="padding:8px 10px;font:600 13px Poppins,sans-serif"><b style="font-size:15px">' + c.rule + '</b><br><span style="color:var(--mut,#5d5b86)">' + c.ex + "</span></div></div>";
      }).join("") + "</div>";
  }

  /* ================= 4. TYPE SORTER ================= */
  var TYPES = [["Combination", "#f26b21"], ["Decomposition", "#5a3fd1"], ["Displacement", "#2b9bf4"], ["Double displacement", "#f2645a"]];
  var CARDS = [
    ["CaO + H₂O → Ca(OH)₂", 0], ["2H₂ + O₂ → 2H₂O", 0], ["CaCO₃ → CaO + CO₂", 1], ["2AgCl → 2Ag + Cl₂ (sunlight)", 1],
    ["Fe + CuSO₄ → FeSO₄ + Cu", 2], ["Zn + CuSO₄ → ZnSO₄ + Cu", 2], ["Na₂SO₄ + BaCl₂ → BaSO₄ + 2NaCl", 3], ["Pb(NO₃)₂ + 2KI → PbI₂ + 2KNO₃", 3]
  ];
  function sortBody() {
    return '<p class="nfb-tip">Tap a reaction card, then tap the box it belongs to.</p><div class="srt-cards" style="display:flex;flex-wrap:wrap;gap:8px"></div>' +
      '<div class="srt-bins" style="margin-top:12px;display:grid;grid-template-columns:1fr 1fr;gap:8px"></div><div class="nfb-fb"></div>' +
      '<div class="nfb-row"><button class="nfb-btn ghost again" type="button">↺ Shuffle again</button></div>';
  }
  function sortInit(root) {
    var cardsBox = root.querySelector(".srt-cards"), bins = root.querySelector(".srt-bins"), fb = root.querySelector(".nfb-fb"), sel = null, placed = 0;
    function reset() {
      placed = 0; sel = null; fb.textContent = "";
      cardsBox.innerHTML = shuffle(CARDS.map(function (c, i) { return i; })).map(function (i) {
        return '<button type="button" data-c="' + i + '" style="border:2px solid var(--line,#ecd9b4);background:var(--card,#fff);color:var(--ink,#2b2a6b);border-radius:12px;padding:8px 10px;font:600 13px Poppins,sans-serif;cursor:pointer">' + CARDS[i][0] + "</button>";
      }).join("");
      bins.innerHTML = TYPES.map(function (t, i) {
        return '<div data-b="' + i + '" role="button" tabindex="0" style="min-height:86px;border-radius:14px;border:2px dashed ' + t[1] + ';background:' + t[1] + '14;padding:8px;cursor:pointer"><b style="display:block;color:' + t[1] + ';font-size:14px;margin-bottom:4px">' + t[0] + '</b><div class="in" style="display:grid;gap:4px;font:600 11.5px Poppins,sans-serif"></div></div>';
      }).join("");
      cardsBox.querySelectorAll("button").forEach(function (b) {
        b.onclick = function () { cardsBox.querySelectorAll("button").forEach(function (z) { z.style.outline = ""; }); sel = b; b.style.outline = "3px solid var(--orange,#f26b21)"; };
      });
      bins.querySelectorAll("[data-b]").forEach(function (bin) {
        bin.onclick = function () {
          if (!sel) { fb.textContent = "First tap a reaction card above."; return; }
          var c = CARDS[+sel.dataset.c], bi = +bin.dataset.b;
          if (c[1] === bi) {
            var d = document.createElement("div"); d.textContent = c[0]; d.style.cssText = "background:" + TYPES[bi][1] + ";color:#fff;border-radius:8px;padding:4px 6px";
            bin.querySelector(".in").appendChild(d); sel.remove(); sel = null; placed++;
            fb.innerHTML = "✅ Right — <b>" + TYPES[bi][0] + "</b>.";
            if (placed === CARDS.length) { fb.innerHTML = "🏆 All 8 sorted! You can now spot all four types."; B.star("sorter", 10); B.confetti(root); }
          } else {
            fb.innerHTML = "❌ Not " + TYPES[bi][0] + ". Hint: count how many substances react and how many form.";
            sel.animate && sel.animate([{ transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(0)" }], { duration: 300 });
          }
        };
      });
    }
    root.querySelector(".again").onclick = reset; reset();
  }

  /* ================= MOUNT ================= */
  B.mount({ after: "#s1", inside: true, icon: "🧪", kicker: "VIRTUAL LAB · STEP 1", title: "Reaction Lab: spot the sign", c1: "#f26b21", c2: "#f9b91a", body: labBody(), init: labInit });
  B.mount({ after: "#s2", inside: true, icon: "⚖️", kicker: "INTERACTIVE · STEP 2", title: "Balance-it Machine", c1: "#2b2a6b", c2: "#3bb5a0", body: balBody(), init: balInit });
  B.mount({ after: "#s3", inside: true, icon: "🎬", kicker: "ANIMATION · STEP 3", title: "Reaction-type cinema", c1: "#5a3fd1", c2: "#2b9bf4", body: cineBody() });
  B.mount({ after: "#s3", inside: true, icon: "🗂️", kicker: "GAME · STEP 3", title: "Sort the reactions", c1: "#f2645a", c2: "#f26b21", body: sortBody(), init: sortInit });
})();
