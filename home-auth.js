/* Corner sign-in: Google sign-in right on the home screen. Students stay signed in on this device. */
(function(){
  const cfg = window.NF_AUTH || {};
  if (!cfg.requireLogin) return;
  const $ = id => document.getElementById(id);
  const wrap = $('acctWrap'), btn = $('acct'), menu = $('acctMenu'), mail = $('acctMail'), out = $('acctOut');
  let auth, db, user = null;
  try {
    if (!firebase.apps.length) firebase.initializeApp(cfg.firebase);
    auth = firebase.auth();
    db = firebase.firestore();
    auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(() => {});
    wrap.hidden = false;
  } catch (e) { return; }   // home page still works without sign-in

  function render(){
    if (user) {
      var nm = (user.displayName || user.email || 'Student').trim();
      var ini = nm.split(/[\s@.]+/).filter(Boolean).slice(0, 2).map(function(w){ return w.charAt(0).toUpperCase(); }).join('');
      btn.innerHTML = '<span class="hx-av">' + ini.replace(/[^A-Z0-9]/g, '') + '</span><span class="hx-hi">Hi, ' + nm.split(' ')[0].replace(/[<>&"]/g, '') + '</span>';
      mail.textContent = user.email || '';
    } else {
      btn.textContent = 'Sign in';
      menu.hidden = true;
    }
  }
  async function saveStudent(u){
    // joinedAt decides "existing student" free access, so it is written only once (never on later sign-ins).
    try {
      const ref = db.collection('students').doc(u.uid);
      const data = { name: u.displayName || '', email: u.email || '', lastSeen: firebase.firestore.FieldValue.serverTimestamp() };
      let has = false;
      try { const d = await ref.get(); has = !!(d.exists && d.data().joinedAt); } catch (_) {}
      if (!has) {
        const c = u.metadata && u.metadata.creationTime ? new Date(u.metadata.creationTime) : null;
        data.joinedAt = c && !isNaN(c) ? firebase.firestore.Timestamp.fromDate(c) : firebase.firestore.FieldValue.serverTimestamp();
      }
      await ref.set(data, { merge: true });
    } catch (e) { /* signing in still worked */ }
  }
  // progress: the home page reads and writes the student's own record once signed in
  async function loadProgress(u){
    try {
      const d = await db.collection('students').doc(u.uid).get();
      const progress = d.exists && d.data().progress ? d.data().progress : null;
      document.dispatchEvent(new CustomEvent('nf:progress', { detail: { uid: u.uid, progress } }));
    } catch (e) {
      document.dispatchEvent(new CustomEvent('nf:progress', { detail: { uid: u.uid, progress: null, error: true } }));
    }
    try {
      const x = await db.collection('xp').doc(u.uid).get();
      if (!x.exists || !x.data().first || !x.data().cls) askProfile(u);
    } catch (e) { /* board stays hidden for this student only */ }
  }
  // the last two days of XP, summed per subject: this is what the public XP board reads
  function xpDays(x){
    const out = {};
    Object.keys(x || {}).sort().slice(-2).forEach(day => {
      const sums = {};
      Object.keys(x[day]).forEach(k => { const v = x[day][k]; sums[v.s] = (sums[v.s] || 0) + v.x; });
      out[day] = sums;
    });
    return out;
  }
  window.nfSaveProgress = function(p){
    if (!user) return;
    db.collection('students').doc(user.uid).set({
      progress: p,
      progressAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true }).catch(() => {});
    db.collection('xp').doc(user.uid).set({
      days: xpDays(p.xp),
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true }).catch(() => {});
  };
  // public read of the XP board: only first name, class and daily XP sums; no email, no full progress
  window.nfLeaderboard = async function(){
    const snap = await db.collection('xp').get();
    return snap.docs.map(d => Object.assign({ uid: d.id }, d.data()));
  };
  function askProfile(u){
    if (document.getElementById('xpProfile')) return;
    const first = ((u.displayName || '').trim().split(' ')[0]) || '';
    const m = document.createElement('div');
    m.className = 'xp-modal'; m.id = 'xpProfile';
    m.innerHTML = '<div class="xp-card"><h3>One quick step</h3>'
      + '<p>Your first name and class appear on the Today\u2019s XP board. Only these two are shown.</p>'
      + '<label for="xpFirst">First name</label><input id="xpFirst" maxlength="20" value="' + first.replace(/"/g, '') + '">'
      + '<label for="xpCls">Class</label><select id="xpCls"><option value="">Choose</option><option value="XI">Class XI</option><option value="XII">Class XII</option></select>'
      + '<button class="btn btn-light btn-lg" id="xpSave" type="button">Save</button></div>';
    document.body.appendChild(m);
    document.getElementById('xpSave').addEventListener('click', async () => {
      const f = document.getElementById('xpFirst').value.trim().slice(0, 20);
      const c = document.getElementById('xpCls').value;
      if (!f || !c) return;
      try {
        await db.collection('xp').doc(u.uid).set({ first: f, cls: c }, { merge: true });
        m.remove();
        document.dispatchEvent(new CustomEvent('nf:profile'));
      } catch (e) { /* keep the box open so they can try again */ }
    });
  }
  auth.onAuthStateChanged(u => {
    user = u; render();
    if (window.gtag) gtag('set', { user_id: u ? u.uid : undefined });
    document.dispatchEvent(new CustomEvent('nf:user', { detail: { uid: u ? u.uid : null } }));
    if (u) loadProgress(u);
  });

  btn.addEventListener('click', async () => {
    if (user) { menu.hidden = !menu.hidden; return; }
    btn.disabled = true; btn.textContent = 'Signing in…';
    try {
      const provider = new firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const res = await auth.signInWithPopup(provider);
      try { if (window.gtag) gtag('event', (res.additionalUserInfo && res.additionalUserInfo.isNewUser) ? 'sign_up' : 'login', { method: 'Google', page: 'home' }); } catch (_) {}
      await saveStudent(res.user);
    } catch (e) {
      // pop-up blocked (common on phones): use the full sign-in page instead
      if (e && (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment')) { location.href = 'login.html'; return; }
    } finally { btn.disabled = false; render(); }
  });
  out.addEventListener('click', () => { auth.signOut(); menu.hidden = true; });
  document.addEventListener('click', e => { if (!wrap.contains(e.target)) menu.hidden = true; });
})();
