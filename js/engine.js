/* Glasshouse — engine: state, save, clock, triggers, conversations, deductions, endings. */
(function () {
  const GH = (window.GH = window.GH || {});
  const W = GH.W, S = GH.S;
  const E = (GH.E = {});
  let KEY = 'glasshouse.save.v3', EKEY = 'glasshouse.endings.v1';
  const UI = () => GH.UI || {};

  /* ---------- state ---------- */
  function fresh() {
    return {
      v: 3, ch: 0, clock: 23 * 60 + 48, acct: 'sam',
      f: {}, clues: { juni: 1, sam: 1 }, ev: {}, seen: {}, mail: {}, mailRead: {}, tm: {}, unread: {}, wiped: {}, dlg: {}, dlgOn: {}, vars: {},
      photos: ['ju_come', 'ju_smile', 'ju_arms'], solved: {}, prints: [], hints: {}, sec: {}, tdone: {}, chStarted: { 0: 1 },
      routes: { gh: 'home', mail: '', drift: '', photos: '', map: '', book: 'obj' }, app: 'gh',
      played: 0, ending: null, cp: null, sound: true, pick: { ev: {}, rc: {} }, started: false,
    };
  }
  E.st = fresh();
  E.fresh = fresh;
  const st = () => E.st;

  /* ---------- time ---------- */
  const BASE = new Date(2017, 9, 14, 0, 0, 0).getTime();
  const tcache = {};
  E.parse = (s) => {
    if (s == null) return 0;
    if (typeof s === 'number') return BASE + s * 60000;
    if (tcache[s]) return tcache[s];
    const m = /^(\d{4})-(\d\d)-(\d\d) (\d\d):(\d\d)/.exec(s);
    return (tcache[s] = m ? new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]).getTime() : 0);
  };
  E.now = () => BASE + st().clock * 60000;
  E.clockMin = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return (h < 12 ? 1440 : 0) + h * 60 + m; };
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  E.fmtClock = (ms) => { const d = new Date(ms); let h = d.getHours(); const ap = h < 12 ? 'AM' : 'PM'; h = h % 12 || 12; return `${h}:${String(d.getMinutes()).padStart(2, '0')} ${ap}`; };
  E.fmtDate = (ms) => { const d = new Date(ms); return `${MON[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`; };
  E.fmtFull = (ms) => `${E.fmtDate(ms)} at ${E.fmtClock(ms)}`;
  E.rel = (ms) => {
    const diff = (E.now() - ms) / 60000;
    if (diff < 1) return 'now';
    if (diff < 60) return Math.floor(diff) + 'm';
    if (diff < 24 * 60) return Math.floor(diff / 60) + 'h';
    const d = new Date(ms), n = new Date(E.now());
    return d.getFullYear() === n.getFullYear() ? `${MON[d.getMonth()]} ${d.getDate()}` : E.fmtDate(ms);
  };
  E.setClock = (hhmm) => { const m = E.clockMin(hhmm); if (m > st().clock) st().clock = m; };
  E.tick = (min) => { st().clock = Math.max(st().clock, Math.min(st().clock + min, E.cap())); };

  /* ---------- conditions ---------- */
  E.has = (f) => !!st().f[f];
  E.cond = (req) => {
    if (!req) return true;
    for (const tok of req) {
      if (tok == null) continue;
      let ok;
      const many = /^(\d)of:(.+)$/.exec(tok);
      if (many) ok = many[2].split(',').filter((x) => E.cond([x])).length >= +many[1];
      else if (tok.includes('|')) ok = tok.split('|').some((x) => E.cond([x]));
      else if (tok[0] === '!') ok = !E.cond([tok.slice(1)]);
      else if (tok.startsWith('ch>=')) ok = st().ch >= +tok.slice(4);
      else if (/^chs\d$/.test(tok)) ok = !!st().chStarted[+tok.slice(3)];
      else if (tok.startsWith('t>=')) ok = st().clock >= E.clockMin(tok.slice(3));
      else if (tok.startsWith('solved:')) ok = !!st().solved[tok.slice(7)];
      else if (tok.startsWith('clue:')) ok = !!st().clues[tok.slice(5)];
      else if (tok.startsWith('seen:')) ok = !!st().seen[tok.slice(5)];
      else if (tok.startsWith('ev:')) ok = !!st().ev[tok.slice(3)];
      else if (tok.startsWith('v:')) { const m = /^v:(\w+)>=(\d+)$/.exec(tok); ok = m ? (st().vars[m[1]] || 0) >= +m[2] : false; }
      else ok = !!st().f[tok];
      if (!ok) return false;
    }
    return true;
  };

  /* ---------- save ---------- */
  let saveT = 0;
  E.save = () => {
    clearTimeout(saveT);
    saveT = setTimeout(() => {
      try { localStorage.setItem(KEY, JSON.stringify(st())); } catch (e) { /* storage may be unavailable */ }
    }, 300);
  };
  E.key = () => KEY;
  E.testSave = () => { if (!KEY.startsWith('dev.')) { KEY = 'dev.' + KEY; EKEY = 'dev.' + EKEY; } };   // the skip menu keeps its own save
  E.load = () => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) { const s = JSON.parse(raw); if (s && s.v === 3) return s; }
    } catch (e) { /* ignore */ }
    return null;
  };
  E.hasSave = () => { const s = E.load(); return !!(s && s.started); };
  E.wipeSave = () => { try { localStorage.removeItem(KEY); } catch (e) {} };
  E.endingsFound = () => { try { return JSON.parse(localStorage.getItem(EKEY) || '[]'); } catch (e) { return []; } };
  function recordEnding(id) {
    try { const a = E.endingsFound(); if (!a.includes(id)) { a.push(id); localStorage.setItem(EKEY, JSON.stringify(a)); } } catch (e) {}
  }
  if (window.claude && window.claude.hot && window.claude.hot.snapshot) {
    try { window.claude.hot.snapshot(() => E.st); } catch (e) {}
  }

  /* ---------- change notification ---------- */
  let raf = 0;
  E.changed = () => {
    E.save();
    if (raf) return;
    raf = requestAnimationFrame(() => { raf = 0; UI().render && UI().render(); });
  };

  /* ---------- toasts for collected items (batched) ---------- */
  let pend = [], pendT = 0;
  function queueNote(kind, text) {
    pend.push([kind, text]);
    clearTimeout(pendT);
    pendT = setTimeout(() => {
      const items = pend; pend = [];
      const clues = items.filter((i) => i[0] === 'clue').map((i) => i[1]);
      const evs = items.filter((i) => i[0] === 'ev').map((i) => i[1]);
      const secs = items.filter((i) => i[0] === 'sec').map((i) => i[1]);
      if (evs.length) UI().toast && UI().toast('book', 'Added to evidence', evs.join(' · '), 'ev');
      if (clues.length) UI().toast && UI().toast('book', clues.length === 1 ? 'Added to Notes' : `${clues.length} things added to Notes`, clues.join(' · '), 'clue');
      secs.forEach((s) => UI().toast && UI().toast('book', 'Secret found', s, 'sec'));
      if (items.length) GH.sfx && GH.sfx.note();
    }, 500);
  }
  E.clue = (...ids) => {
    let any = false;
    ids.flat().forEach((id) => {
      if (!id || st().clues[id] || !W.clues[id]) return;
      st().clues[id] = 1; any = true;
    });
    if (any) { E.changed(); E.checkTriggers(); }
  };
  E.addEv = (id) => {
    if (!id || st().ev[id] || !W.ev[id]) return;
    st().ev[id] = 1; E.changed(); E.checkTriggers();
  };
  E.secret = (id) => {
    if (!id || st().sec[id] || !S.secrets[id]) return;
    st().sec[id] = 1; queueNote('sec', S.secrets[id][0]); E.changed();
  };
  E.photo = (id) => {
    if (!id) return;
    const p = st().photos;
    if (!p.includes(id)) { p.unshift(id); E.changed(); }
  };

  /* ---------- views (collected after render) ---------- */
  const viewQ = [];
  E.view = (key, fn) => { if (!st().seen[key]) viewQ.push([key, fn]); };
  E.viewAlways = (fn) => viewQ.push([null, fn]);
  E.flushViews = () => {
    while (viewQ.length) {
      const [k, fn] = viewQ.shift();
      if (k) { if (st().seen[k]) continue; st().seen[k] = 1; }
      try { fn(); } catch (e) { console.error(e); }
    }
  };

  /* ---------- flags ---------- */
  E.set = (f) => { if (st().f[f]) return; st().f[f] = 1; E.changed(); E.checkTriggers(); };

  /* ---------- actions ---------- */
  const wait = (ms) => new Promise((r) => setTimeout(r, ms * (E.speed || 1)));
  E.wait = wait;
  /* belongs: the game these were meant for. if you've started over or gone back since, they're dropped */
  E.run = async (acts, belongs) => {
    for (const a of acts || []) { if (belongs && belongs !== E.st) return; await E.act(a); }
  };
  E.act = async (a) => {
    const [k, ...x] = a;
    switch (k) {
      case 'set': E.set(x[0]); break;
      case 'unset': delete st().f[x[0]]; E.changed(); break;
      case 'clue': E.clue(...x); break;
      case 'ev': E.addEv(x[0]); break;
      case 'sec': E.secret(x[0]); break;
      case 'photo': E.photo(x[0]); break;
      case 'wait': await wait(x[0]); break;
      case 'toast': UI().toast && UI().toast(x[0], x[1], x[2]); GH.sfx && GH.sfx.notify(); break;
      case 'think': UI().think && UI().think(x[0]); break;
      case 'mail': deliverMail(x[0]); break;
      case 'dlg': E.dlgStart(x[0]); break;
      case 'close': x.forEach(E.dlgClose); break;
      case 'hush': if (GH.A && GH.A.hush) GH.A.hush(); break;
      case 'chapter': await E.chapter(x[0]); break;
      case 'clock': E.setClock(x[0]); E.changed(); setTimeout(() => E.live(), 400); break;
      case 'tick': E.tick(x[0]); E.changed(); break;
      case 'acct': st().acct = x[0]; st().routes.gh = 'home'; E.changed(); break;
      case 'open': UI().open && UI().open(x[0], x[1]); break;
      case 'wipe': await E.wipe(x[0]); break;
      case 'lockout': E.lockout(); break;
      case 'call': if (UI().call) await UI().call(x[0]); break;
      case 'music': if (GH.snd) GH.snd.music(x[0], x[1]); break;
      case 'ghost': if (GH.A && GH.A.ghost) await GH.A.ghost(x[0], x[1]); break;
      case 'other': if (GH.OT) await GH.OT.run(x[0]); break;
      default: console.warn('unknown action', a);
    }
  };

  function deliverMail(id) {
    const m = W.mail[id];
    if (!m || st().mail[id] != null) return;
    const mt = Math.round((E.parse(m.t) - BASE) / 60000);
    if (mt > st().clock && mt - st().clock < 240) st().clock = mt;
    st().mail[id] = st().clock;
    UI().toast && UI().toast('mail', m.from, m.sub, 'mail', id);
    GH.sfx && GH.sfx.notify();
    E.changed();
  }
  E.mailList = () => {
    const out = [];
    for (const id in W.mail) {
      const m = W.mail[id];
      if (m.pre || st().mail[id] != null) out.push(id);
    }
    return out.sort((a, b) => E.parse(W.mail[b].t) - E.parse(W.mail[a].t));
  };
  E.mailUnread = () => E.mailList().filter((id) => !W.mail[id].read && !st().mailRead[id]).length;

  /* ---------- triggers ---------- */
  let running = {}, runFor = null;
  E.checkTriggers = () => {
    if (!st().started || E.paused) return;
    if (runFor !== E.st) { runFor = E.st; running = {}; }
    const me = E.st, mine = running;
    S.trig.forEach((t, i) => {
      if (st().tdone[i] || mine[i]) return;
      if (!E.cond(t.if) && !(t.or && E.cond(t.or))) return;
      mine[i] = 1;
      E.run(t.do, me).then(() => { if (E.st !== me) return; me.tdone[i] = 1; delete mine[i]; E.changed(); });
    });
  };

  /* ---------- chapters ---------- */
  let chBusy = null, chFor = null;
  E.chapter = async (n) => {
    if (chFor !== E.st) { chFor = E.st; chBusy = null; }
    const me = E.st;
    if (st().ch >= n) {
      if (!st().chStarted[n]) await startChapter(n);
      return;
    }
    if (chBusy) return chBusy;
    chBusy = (async () => {
      if (UI().scene) await UI().scene(n);
      if (E.st !== me) return;
      st().ch = n;
      E.setClock(S.chapters[n].time);
      if (n === 6) E.checkpoint();
      E.changed();
      await startChapter(n);
    })();
    await chBusy;
    if (E.st === me) chBusy = null;
  };
  async function startChapter(n) {
    if (st().chStarted[n]) return;
    const me = E.st;
    await E.run(S.chapters[n].start || [], me);
    if (E.st !== me) return;
    st().chStarted[n] = 1;
    E.changed();
    E.checkTriggers();
  }
  E.resume = () => {
    // re-run anything interrupted by a reload
    for (let n = 1; n <= st().ch; n++) if (!st().chStarted[n]) startChapter(n);
    for (const id in st().dlg) { const d = st().dlg[id]; if (!d.done) E.dlgPump(id); }
    E.takeBacks();
    E.checkTriggers();
  };

  /* ---------- leads ----------
     One thing at a time. Anything you've already found out is crossed off when you get to it. */
  E.objectives = () => {
    const out = [];
    if (st().clock > 3000) return out;
    for (const o of S.obj.map((x, i) => ({ ...x, i })).filter((x) => x.ch === st().ch)) { const ok = E.cond(o.done), up = !ok && o.tie && E.tieReady(o.tie); out.push({ ...o, ok, up, key: up ? 'w' + o.i : o.i, hints: up ? o.w || [] : o.hints }); if (!ok) break; }
    return out;
  };
  /* everything it takes is on the wall, and it isn't tied yet */
  E.tieReady = (id) => { const p = (st().wall || {}).pins || {}; return !st().solved[id] && W.ties[id].need.every((n) => [].concat(n).some((k) => p[k])); };
  E.wallText = (o) => `${{ 2: 'Two', 3: 'Three' }[W.ties[o.tie].need.length]} things on your wall go together`;
  E.currentObj = () => E.objectives().find((o) => !o.ok) || null;
  E.leadsDone = () => E.objectives().filter((o) => o.ok).length + st().ch * 100;
  E.hint = (i) => { st().hints[i] = (st().hints[i] || 0) + 1; E.changed(); };

  /* ---------- things that belong together (wall.js decides when) ---------- */
  const SOLVE_EV = { d_session: 'ev_scanner', d_deer: 'ev_five' };
  E.solve = (id) => {
    if (st().solved[id]) return;
    st().solved[id] = 1; E.tick(4);
    if (SOLVE_EV[id]) E.addEv(SOLVE_EV[id]);
    E.changed(); E.checkTriggers();
  };

  /* ---------- threads ---------- */
  E.threadMsgs = (th) => {
    const T = W.threads[th];
    const now = E.now();
    const stat = (T.msgs || []).filter((m) => E.parse(m[2]) <= now).map((m) => ({ f: m[0], x: m[1], t: E.parse(m[2]), ...(m[3] || {}), st: 1 }));
    const w = st().wiped[th];
    if (w) {
      const n = w === 'all' ? stat.length : w;
      for (let i = stat.length - n; i < stat.length; i++) if (stat[i]) stat[i].unsent = 1;
    }
    const cut = (st().gone || {})[th] || 0;
    for (let i = 0; i < cut && i < stat.length; i++) stat[i].unsent = 1;
    const live = (st().tm[th] || []).map((m) => ({ ...m, t: E.parse(m.t) }));
    return stat.concat(live);
  };
  E.threadsFor = (acct) => {
    const out = [];
    for (const id in W.threads) {
      const T = W.threads[id];
      const mine = T.acct === acct || (acct === 'juni' && T.acct === 'moth' && E.has('moth_login'));
      if (!mine) continue;
      const msgs = E.threadMsgs(id);
      if (!msgs.length && !st().dlgOn[id]) continue;
      out.push({ id, T, last: msgs[msgs.length - 1], n: msgs.length });
    }
    return out.sort((a, b) => (b.last ? b.last.t : E.now()) - (a.last ? a.last.t : E.now()));
  };
  E.unreadTotal = () => Object.values(st().unread).reduce((a, b) => a + b, 0);
  E.markRead = (th) => { if (st().unread[th]) { st().unread[th] = 0; E.changed(); } };

  E.wipe = async (th) => {
    if (st().wiped[th] === 'all') return;
    const me = E.st;
    const total = (W.threads[th].msgs || []).length;
    for (let i = (st().wiped[th] || 0) + 1; i <= total; i++) {
      st().wiped[th] = i; E.changed();
      GH.sfx && GH.sfx.unsend();
      await wait(330);
      if (E.st !== me) return;
    }
    st().wiped[th] = 'all'; E.changed();
  };

  /* ---------- conversations ---------- */
  E.typing = {};
  let pumping = {}, pumpFor = null;
  const dlgDef = (id) => S.dlg[id];
  E.dlgStart = (id) => {
    if (st().dlg[id]) return;
    const D = dlgDef(id);
    st().dlg[id] = { node: D.start, pos: 0, did: 0 };
    st().dlgOn[D.th] = id;
    E.changed();
    E.dlgPump(id);
  };
  E.activeDlg = (th) => {
    const id = st().dlgOn[th];
    if (!id) return null;
    const d = st().dlg[id];
    if (!d || d.done) return null;
    return { id, d, node: dlgDef(id).n[d.node] };
  };
  E.dlgClose = (id) => { const d = st().dlg[id]; if (!d) { st().dlg[id] = { node: S.dlg[id].start, pos: 0, did: 1, done: 1 }; return; } if (d.done) return; d.done = 1; const th = dlgDef(id).th; if (st().dlgOn[th] === id) delete st().dlgOn[th]; E.changed(); };
  /* some people think better of it */
  const takeBack = (m) => { if (m.unsent) return; m.unsent = 1; GH.sfx && GH.sfx.unsend(); E.changed(); };
  E.takeBacks = () => Object.values(st().tm).forEach((L) => L.forEach((m) => { if (m.un && !m.unsent) setTimeout(() => takeBack(m), 9000); }));
  function push(th, f, x, extra) {
    (st().tm[th] = st().tm[th] || []).push({ f, x, t: st().clock, ...(extra || {}) });
  }
  E.dlgPump = async (id) => {
    if (pumpFor !== E.st) { pumpFor = E.st; pumping = {}; E.typing = {}; }
    if (pumping[id]) return;
    const me = E.st, mine = pumping, gone = () => E.st !== me;
    mine[id] = 1;
    const D = dlgDef(id), d = st().dlg[id], th = D.th, who = W.threads[th].with;
    try {
      for (;;) {
        const node = D.n[d.node];
        const lines = node.s || [];
        while (d.pos < lines.length) {
          const line = lines[d.pos];
          const text = typeof line === 'string' ? line : line.t || '';
          if (d.done) return;
          E.typing[th] = 1; E.changed();
          if (line.w) { await wait(line.w); if (gone()) return; E.typing[th] = 0; E.changed(); await wait(1100); if (gone()) return; d.pos++; continue; }   // starts to type, and stops
          await wait(450 + Math.min(2200, text.length * 24) + (line.img ? 600 : 0) + (line.voice ? 1800 : 0));
          if (gone() || d.done) return;
          E.typing[th] = 0;
          if (line.voice) push(th, who, line.t || '', { voice: line.voice });
          else if (typeof line === 'string') push(th, who, line);
          else if (line.img) push(th, who, line.t || '', { img: line.img });
          else { push(th, who, line.t, { k: line.k, un: line.un ? 1 : 0 }); if (line.un) { const L = st().tm[th], m = L[L.length - 1]; setTimeout(() => takeBack(m), line.un * (E.speed || 1)); } }
          d.pos++;
          if (!UI().isOpenThread || !UI().isOpenThread(th)) {
            st().unread[th] = (st().unread[th] || 0) + 1;
            if (d.pos === 1 || !lines[d.pos] || !(st().tm[th] || []).length) UI().toast && UI().toast('gh', W.people[who].n, line.voice ? 'sent a voice message' : text || 'sent a photo', 'msg', th);
          }
          GH.sfx && GH.sfx.msg();
          E.changed();
          await wait(160);
          if (gone()) return;
        }
        if (node.do && !d.did) { d.did = 1; await E.run(node.do, me); if (gone()) return; }
        if (node.end) { d.done = 1; delete st().dlgOn[th]; E.tick(3); E.changed(); E.checkTriggers(); break; }
        if (node.go) { d.node = node.go; d.pos = 0; d.did = 0; continue; }
        if (node.br) {
          const hit = node.br.find(([c]) => c == null || E.cond(c));
          d.node = hit[1]; d.pos = 0; d.did = 0; continue;
        }
        break; // waiting for player
      }
    } finally {
      mine[id] = 0;
      if (!gone()) { E.typing[th] = 0; E.changed(); }
    }
  };
  E.dlgWaiting = (th) => {
    const a = E.activeDlg(th);
    if (!a || (pumpFor === E.st && pumping[a.id])) return null;
    const lines = a.node.s || [];
    if (a.d.pos < lines.length) return null;
    if (!a.node.o && !a.node.p) return null;
    return a;
  };
  /* what Sam could say right now. [text, next, extra, index] */
  E.options = (a) => (a.node.o || []).map((o, i) => [o[0], o[1], o[2] || {}, i]).filter((o) => E.cond([].concat(o[2].if)));
  E.choose = (th, i) => {
    const a = E.dlgWaiting(th);
    if (!a) return;
    const o = a.node.o[i];
    const x = o[2] || {};
    push(th, 'me', x.say || o[0]);
    if (x.set) E.set(x.set);
    if (x.v) st().vars[x.v[0]] = (st().vars[x.v[0]] || 0) + x.v[1];
    a.d.node = o[1]; a.d.pos = 0; a.d.did = 0;
    GH.sfx && GH.sfx.send();
    E.changed();
    E.dlgPump(a.id);
  };
  E.present = (th, evId) => {
    const a = E.dlgWaiting(th);
    if (!a || !a.node.p) return;
    push(th, 'me', '', { ev: evId });
    a.d.node = a.node.p.map[evId] || a.node.p.fail;
    a.d.pos = 0; a.d.did = 0;
    GH.sfx && GH.sfx.send();
    E.changed();
    E.dlgPump(a.id);
  };

  /* ---------- account & security ---------- */
  E.lockout = () => {
    E.set('lockedout');
    if (st().acct === 'juni') st().acct = 'sam';
    st().routes.gh = 'home';
    UI().toast && UI().toast('gh', 'Signed out of juniper.hale', 'The password was just changed from another device.');
    GH.sfx && GH.sfx.fail();
    E.changed();
  };
  E.acctOK = (a) => a !== 'juni' || !E.has('lockedout');

  /* ---------- the clock on the wall ----------
     A minute of the night passes every 20 seconds, but never runs into the next chapter. */
  E.cap = () => {
    if (st().ch === 0 && st().mail.m_reset == null) return 1430;
    const n = S.chapters[st().ch + 1];
    return n ? E.clockMin(n.time) - 7 : 29 * 60 + 35;
  };
  /* what other people do while you're busy. one thing at a time, and never over a voice. */
  let liveBusy = false;
  const lkey = (l) => 'live:' + (l.k || l.r);
  E.live = async () => {
    if (liveBusy || !st().started || st().ending || !(UI().live && UI().live()) || (GH.snd && GH.snd.clipState())) return;
    const l = (W.live || []).filter((x) => !st().seen[lkey(x)] && E.parse(x.at) <= E.now() && E.cond(x.if)).sort((a, b) => E.parse(a.at) - E.parse(b.at))[0];
    if (!l) return;
    st().seen[lkey(l)] = 1;
    if (!l.must && E.now() - E.parse(l.at) > 25 * 60000) return E.live();
    liveBusy = true;
    try {
      if (l.fx) await UI().event(l.fx);
      else { UI().toast(l.app || 'gh', W.people[l.by] ? W.people[l.by].n : l.by, l.x, 'msg', l.r); GH.sfx && GH.sfx.notify(); }
    } finally { liveBusy = false; E.save(); }
    setTimeout(() => E.live(), 11000);
  };
  setInterval(() => {
    if (!st().started || st().ending || E.paused || document.hidden || !(UI().live && UI().live())) return;
    if (st().clock < E.cap()) E.tick(1);
    E.checkTriggers();
    E.live();
    E.changed();
  }, 20000);

  /* ---------- visibility ---------- */
  E.personVis = (id) => { const p = W.people[id]; return !!p && E.cond(p.req) && !(p.gone && E.has(p.gone)); };
  E.postVis = (p) => E.cond(p.req) && !(p.del && E.has(p.del)) && E.parse(p.t) <= E.now() && E.personVis(p.by);

  /* ---------- case file & endings ---------- */
  E.strength = (evs) => {
    const keys = new Set();
    evs.forEach((id) => { const k = W.ev[id] && W.ev[id].key; if (k) keys.add(k); });
    return keys;
  };
  E.checkpoint = () => {
    const copy = JSON.parse(JSON.stringify(st()));
    copy.cp = null;
    st().cp = JSON.stringify(copy);
  };
  E.restoreCheckpoint = () => {
    const cp = st().cp;
    if (!cp) return false;
    const s = JSON.parse(cp);
    s.cp = cp;
    s.sec = Object.assign({}, s.sec, E.st.sec);
    E.st = s;
    E.save();
    return true;
  };
  E.send = (rc, evs) => {
    const c = { ...rc };
    const keys = E.strength(evs);
    c.phished = E.has('phished');
    c.statement = E.has('caleb_statement');
    c.letin = E.has('let_in') ? E.fmtClock(E.parse(st().vars.letin || st().clock)) : '';
    c.kind = E.has('priya_done') && !E.has('priya_hurt');
    let id;
    if (rc.abbott) id = 'still';
    else if (!rc.kim && !rc.quinn) id = 'wildfire';
    else if (keys.size >= 7 || (keys.size >= 5 && c.statement)) id = 'daylight';
    else id = 'firstlight';
    if ((id === 'daylight' || id === 'firstlight') && E.has('told_where')) id = 'baby';
    st().ending = { id, c, keys: [...keys], at: st().clock };
    E.set('sent');
    E.tick(20);
    if (E.speed && E.speed < 0.5) E.settle();
    E.changed();
    UI().ending && UI().ending();
  };
  /* he makes an offer, and you take it */
  E.takeDeal = () => {
    st().ending = { id: 'home', c: {}, keys: [], at: st().clock };
    E.set('sent');
    if (E.speed && E.speed < 0.5) E.settle();
    E.changed();
    UI().ending && UI().ending();
  };
  /* an ending only counts once you've lived through it */
  E.settle = () => { const en = st().ending; if (!en) return; recordEnding(en.id); if (S.endings[en.id].sec) E.secret(S.endings[en.id].sec); };

  /* ---------- new game ---------- */
  E.newGame = () => {
    const keepSound = st().sound;
    E.st = fresh();
    E.st.sound = keepSound;
    E.save();
  };
  E.begin = () => {
    st().started = true;
    E.changed();
  };
})();
