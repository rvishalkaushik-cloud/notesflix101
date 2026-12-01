/* Notesflix Boost: extra animated, interactive blocks that slot into an existing note.
   Usage: a note page loads this file plus its own boost file (boost/<note-id>.js), which calls
   NFBoost.mount({ after: "#s1", html, init }) for each block. Works for plain and locked notes
   (the lock gate can append the same two script tags to the opened note). */
(function () {
  if (window.NFBoost) return;
  var css = `
.nfb{margin:22px 0 6px;border-radius:22px;border:2px solid var(--line,#ecd9b4);background:var(--card,#fff);box-shadow:0 10px 28px rgba(43,42,107,.12);overflow:hidden;font-family:Poppins,system-ui,sans-serif;color:var(--ink,#2b2a6b)}
.nfb-hd{display:flex;align-items:center;gap:12px;padding:14px 16px;color:#fff;background:linear-gradient(120deg,var(--c1,#2b2a6b),var(--c2,#5a3fd1))}
.nfb-hd .ic{flex:0 0 auto;width:44px;height:44px;border-radius:14px;background:rgba(255,255,255,.18);display:grid;place-items:center;font-size:24px}
.nfb-hd small{display:block;font-size:11px;letter-spacing:1.5px;font-weight:700;opacity:.85}
.nfb-hd h3{margin:0;font-family:'Baloo 2',Poppins,sans-serif;font-size:22px;line-height:1.1;color:#fff}
.nfb-bd{padding:16px}
.nfb-tip{font-size:14px;margin:0 0 12px;color:var(--mut,#5d5b86)}
.nfb-tabs{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px;margin-bottom:12px;scrollbar-width:none}
.nfb-tab{flex:0 0 auto;border:2px solid var(--line,#ecd9b4);background:var(--bg,#fff6e5);color:var(--ink,#2b2a6b);border-radius:999px;padding:8px 14px;font:600 13px Poppins,sans-serif;cursor:pointer}
.nfb-tab.on{background:var(--ink,#2b2a6b);color:#fff;border-color:var(--ink,#2b2a6b)}
.nfb-stage{position:relative;border-radius:18px;background:linear-gradient(180deg,#1d1b4f,#2e2a72);overflow:hidden}
.nfb-stage svg{display:block;width:100%;height:auto}
.nfb-cap{min-height:44px;padding:10px 12px;text-align:center;color:#fff;background:rgba(0,0,0,.28);font:600 14px Poppins,sans-serif;opacity:.35;transition:opacity .4s}
.nfb-cap.on{opacity:1}
.nfb-btn{display:inline-flex;align-items:center;gap:8px;border:0;border-radius:14px;padding:11px 18px;font:700 15px Poppins,sans-serif;cursor:pointer;color:#fff;background:var(--orange,#f26b21);box-shadow:0 6px 0 rgba(0,0,0,.15)}
.nfb-btn:active{transform:translateY(3px);box-shadow:0 3px 0 rgba(0,0,0,.15)}
.nfb-btn.alt{background:var(--teal,#3bb5a0)}.nfb-btn.ghost{background:transparent;color:var(--ink,#2b2a6b);border:2px solid var(--line,#ecd9b4);box-shadow:none}
.nfb-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:12px}
.nfb-q{margin-top:14px;padding:12px;border-radius:16px;background:var(--bg,#fff6e5);border:2px dashed var(--line,#ecd9b4)}
.nfb-q>b{display:block;margin-bottom:8px;font-size:15px}
.nfb-opts{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.nfb-opt{border:2px solid var(--line,#ecd9b4);background:var(--card,#fff);color:var(--ink,#2b2a6b);border-radius:12px;padding:10px;font:600 13px Poppins,sans-serif;text-align:left;cursor:pointer}
.nfb-opt.ok{background:#d8f5e6;border-color:#22a06b;color:#12553a}.nfb-opt.no{background:#fde2df;border-color:#e2574c;color:#7a1f18}
.nfb-fb{margin-top:10px;font-size:14px;min-height:20px}
.nfb-eq{display:block;margin-top:8px;padding:10px 12px;border-radius:12px;background:var(--ink,#2b2a6b);color:#fff;font:600 15px Poppins,sans-serif;overflow-x:auto;white-space:nowrap}
.nfb-toast{position:fixed;left:50%;bottom:90px;transform:translate(-50%,30px);background:#22a06b;color:#fff;padding:10px 18px;border-radius:999px;font:700 15px Poppins,sans-serif;opacity:0;transition:.35s;z-index:9999;pointer-events:none}
.nfb-toast.on{opacity:1;transform:translate(-50%,0)}
.nfb-confetti{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.nfb-confetti i{position:absolute;top:-10px;width:8px;height:12px;border-radius:2px;animation:nfbfall 1.4s ease-in forwards}
@keyframes nfbfall{to{transform:translateY(420px) rotate(540deg);opacity:0}}
@media (prefers-reduced-motion:reduce){.nfb *{animation-duration:.01s!important;transition-duration:.01s!important}}
`;
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  var toastEl = null;
  function toast(t) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "nfb-toast"; document.body.appendChild(toastEl); }
    toastEl.textContent = t; toastEl.classList.add("on");
    clearTimeout(toastEl._t); toastEl._t = setTimeout(function () { toastEl.classList.remove("on"); }, 1600);
  }
  var given = {};
  function star(key, n) { // small reward, once per activity; also bumps the note's XP chip if present
    if (given[key]) return; given[key] = 1;
    toast("+" + n + " XP ⭐");
    var chip = document.getElementById("xp");
    if (chip && chip.textContent) { var m = chip.textContent.match(/(\d+)/); if (m) chip.textContent = chip.textContent.replace(m[1], String(+m[1] + n)); }
  }
  function confetti(host) {
    var box = document.createElement("div"); box.className = "nfb-confetti";
    var cols = ["#f26b21", "#3bb5a0", "#f9b91a", "#5a3fd1", "#f2645a", "#2b9bf4"];
    for (var i = 0; i < 40; i++) { var b = document.createElement("i"); b.style.left = Math.random() * 100 + "%"; b.style.background = cols[i % cols.length]; b.style.animationDelay = Math.random() * .4 + "s"; box.appendChild(b); }
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    host.appendChild(box); setTimeout(function () { box.remove(); }, 2000);
  }
  function card(o) {
    return '<div class="nfb" style="--c1:' + (o.c1 || "#2b2a6b") + ';--c2:' + (o.c2 || "#5a3fd1") + '">' +
      '<div class="nfb-hd"><span class="ic">' + (o.icon || "✨") + '</span><div><small>' + (o.kicker || "TRY IT") + "</small><h3>" + o.title + "</h3></div></div>" +
      '<div class="nfb-bd">' + o.body + "</div></div>";
  }
  var queue = [];
  function place(b) {
    var target = typeof b.after === "string" ? document.querySelector(b.after) : b.after;
    if (!target) return false;
    var wrap = document.createElement("div"); wrap.className = "nfb-wrap"; wrap.innerHTML = card(b);
    var host = b.inside ? target : target.parentNode;
    if (b.inside) host.appendChild(wrap); else host.insertBefore(wrap, target.nextSibling);
    try { b.init && b.init(wrap.firstChild); } catch (e) { console.error("NFBoost block failed", e); }
    return true;
  }
  function flush() { queue = queue.filter(function (b) { return !place(b); }); }
  function mount(b) { queue.push(b); if (document.readyState !== "loading") setTimeout(flush, 0); }
  document.addEventListener("DOMContentLoaded", function () { setTimeout(flush, 0); });
  window.addEventListener("load", flush);
  var tries = 0, iv = setInterval(function () { flush(); if (!queue.length || ++tries > 40) clearInterval(iv); }, 250);
  window.NFBoost = { mount: mount, star: star, toast: toast, confetti: confetti };
})();
