/* Glasshouse — engine: state, save, clock, triggers, conversations, deductions, endings. */
(function () {
  const GH = (window.GH = window.GH || {});
  const W = GH.W, S = GH.S;
  const E = (GH.E = {});
  const KEY = 'glasshouse.save.v1', EKEY = 'glasshouse.endings.v1';
  const UI = () => GH.UI || {};

  /* ---------- state ---------- */
  function fresh() {
    return {
      v: 1, ch: 0, clock: 23 * 60 + 48, acct: 'sam',
      f: {}, clues: { juni: 1, sam: 1 }, ev: {}, seen: {}, mail: {}, mailRead: {}, tm: {}, unread: {}, wiped: {}, dlg: {}, dlgOn: {}, vars: {},
      photos: ['ju_come', 'ju_smile', 'ju_arms'], solved: {}, tries: {}, hints: {}, sec: {}, tdone: {}, chStarted: { 0: 1 },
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
  E.tick = (min) => { st().clock += min; };

  /* ---------- conditions ---------- */
  E.has = (f) => !!st().f[f];
  E.cond = (req) => {
    if (!req) return true;
    for (const tok of req) {
      if (tok == null) continue;
      let ok;
      if (tok.includes('|')) ok = tok.split('|').some((x) => E.cond([x]));
      else if (tok[0] === '!') ok = !E.cond([tok.slice(1)]);
      else if (tok.startsWith('ch>=')) ok = st().ch >= +tok.slice(4);
      else if (tok.startsWith('ch==')) ok = st().ch === +tok.slice(4);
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
  E.load = () => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) { const s = JSON.parse(raw); if (s && s.v === 1) return s; }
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
  E.run = async (acts) => {
    for (const a of acts || []) await E.act(a);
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
      case 'chapter': await E.chapter(x[0]); break;
      case 'clock': E.setClock(x[0]); E.changed(); break;
      case 'tick': E.tick(x[0]); E.changed(); break;
      case 'acct': st().acct = x[0]; st().routes.gh = 'home'; E.changed(); break;
      case 'open': UI().open && UI().open(x[0], x[1]); break;
      case 'wipe': await E.wipe(x[0]); break;
      case 'lockout': E.lockout(); break;
      case 'call': if (UI().call) await UI().call(x[0]); break;
      case 'music': if (GH.snd) GH.snd.music(x[0], x[1]); break;
      case 'ghost': if (GH.A && GH.A.ghost) await GH.A.ghost(x[0], x[1]); break;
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
  const running = {};
  E.checkTriggers = () => {
    if (!st().started || E.paused) return;
    S.trig.forEach((t, i) => {
      if (st().tdone[i] || running[i]) return;
      if (!E.cond(t.if)) return;
      running[i] = 1;
      E.run(t.do).then(() => { st().tdone[i] = 1; delete running[i]; E.changed(); });
    });
  };

  /* ---------- chapters ---------- */
  let chBusy = null;
  E.chapter = async (n) => {
    if (st().ch >= n) {
      if (!st().chStarted[n]) await startChapter(n);
      return;
    }
    if (chBusy) return chBusy;
    chBusy = (async () => {
      if (UI().scene) await UI().scene(n);
      st().ch = n;
      E.setClock(S.chapters[n].time);
      if (n === 6) E.checkpoint();
      E.changed();
      await startChapter(n);
    })();
    await chBusy;
    chBusy = null;
  };
  async function startChapter(n) {
    if (st().chStarted[n]) return;
    await E.run(S.chapters[n].start || []);
    st().chStarted[n] = 1;
    E.changed();
    E.checkTriggers();
  }
  E.resume = () => {
    // re-run anything interrupted by a reload
    for (let n = 1; n <= st().ch; n++) if (!st().chStarted[n]) startChapter(n);
    for (const id in st().dlg) { const d = st().dlg[id]; if (!d.done) E.dlgPump(id); }
    E.checkTriggers();
  };

  /* ---------- objectives ---------- */
  E.objectives = (ch = st().ch) => S.obj.map((o, i) => ({ ...o, i })).filter((o) => o.ch === ch && E.cond(o.show)).map((o) => ({ ...o, ok: E.cond(o.done) }));
  E.currentObj = () => E.objectives().find((o) => !o.ok) || null;
  E.hint = (i) => { st().hints[i] = (st().hints[i] || 0) + 1; E.changed(); };

  /* ---------- deductions ---------- */
  const SOLVE_EV = { d_session: 'ev_scanner' };
  E.dedVisible = () => S.ded.filter((d) => d.ch <= st().ch && E.cond(d.show));
  E.cluesOf = (cat) => Object.keys(st().clues).filter((id) => W.clues[id] && W.clues[id][0] === cat).sort((a, b) => W.clues[a][1].localeCompare(W.clues[b][1]));
  E.solve = (id, answers) => {
    const d = S.ded.find((x) => x.id === id);
    if (!d || st().solved[id]) return true;
    const ok = d.b.every((b, i) => answers[i] === b[1]);
    if (ok) {
      st().solved[id] = 1; E.tick(4);
      if (SOLVE_EV[id]) E.addEv(SOLVE_EV[id]);
      GH.sfx && GH.sfx.solve();
      E.changed(); E.checkTriggers();
    } else {
      st().tries[id] = (st().tries[id] || 0) + 1;
      GH.sfx && GH.sfx.fail();
      E.changed();
    }
    return ok;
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
    const total = (W.threads[th].msgs || []).length;
    for (let i = (st().wiped[th] || 0) + 1; i <= total; i++) {
      st().wiped[th] = i; E.changed();
      GH.sfx && GH.sfx.unsend();
      await wait(330);
    }
    st().wiped[th] = 'all'; E.changed();
  };

  /* ---------- conversations ---------- */
  E.typing = {};
  const pumping = {};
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
  function push(th, f, x, extra) {
    (st().tm[th] = st().tm[th] || []).push({ f, x, t: st().clock, ...(extra || {}) });
  }
  E.dlgPump = async (id) => {
    if (pumping[id]) return;
    pumping[id] = 1;
    const D = dlgDef(id), d = st().dlg[id], th = D.th, who = W.threads[th].with;
    try {
      for (;;) {
        const node = D.n[d.node];
        const lines = node.s || [];
        while (d.pos < lines.length) {
          const line = lines[d.pos];
          const text = typeof line === 'string' ? line : line.t || '';
          E.typing[th] = 1; E.changed();
          await wait(450 + Math.min(2200, text.length * 24) + (line.img ? 600 : 0) + (line.voice ? 1800 : 0));
          E.typing[th] = 0;
          if (line.voice) push(th, who, line.t || '', { voice: line.voice });
          else if (typeof line === 'string') push(th, who, line);
          else push(th, who, line.t || '', { img: line.img });
          d.pos++;
          if (!UI().isOpenThread || !UI().isOpenThread(th)) {
            st().unread[th] = (st().unread[th] || 0) + 1;
            if (d.pos === 1 || !lines[d.pos]) UI().toast && UI().toast('gh', W.people[who].n, line.voice ? 'sent a voice message' : text || 'sent a photo', 'msg', th);
          }
          GH.sfx && GH.sfx.msg();
          E.changed();
          await wait(160);
        }
        if (node.do && !d.did) { d.did = 1; await E.run(node.do); }
        if (node.end) { d.done = 1; delete st().dlgOn[th]; E.tick(3); E.changed(); E.checkTriggers(); break; }
        if (node.go) { d.node = node.go; d.pos = 0; d.did = 0; continue; }
        if (node.br) {
          const hit = node.br.find(([c]) => c == null || E.cond(c));
          d.node = hit[1]; d.pos = 0; d.did = 0; continue;
        }
        break; // waiting for player
      }
    } finally {
      pumping[id] = 0;
      E.typing[th] = 0;
      E.changed();
    }
  };
  E.dlgWaiting = (th) => {
    const a = E.activeDlg(th);
    if (!a || pumping[a.id]) return null;
    const lines = a.node.s || [];
    if (a.d.pos < lines.length) return null;
    if (!a.node.o && !a.node.p) return null;
    return a;
  };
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
  E.live = () => {
    (W.live || []).forEach((l) => {
      if (st().seen['live:' + l.r] || E.parse(l.at) > E.now()) return;
      st().seen['live:' + l.r] = 1;
      if (l.fx) { if (E.now() - E.parse(l.at) < 40 * 60000 && UI().event) UI().event(l.fx); return; }
      if (E.now() - E.parse(l.at) < 50 * 60000 && UI().toast) { UI().toast('gh', W.people[l.by].n, l.x, 'msg', l.r); GH.sfx && GH.sfx.notify(); }
    });
  };
  setInterval(() => {
    if (!st().started || st().ending || E.paused || document.hidden || !(UI().live && UI().live())) return;
    if (st().clock < E.cap()) E.tick(1);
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
    let id;
    if (rc.abbott) id = 'still';
    else if (!rc.kim && !rc.quinn) id = 'wildfire';
    else if (keys.size >= 5 && c.statement && st().solved.d_final) id = 'daylight';
    else id = 'firstlight';
    st().ending = { id, c, keys: [...keys], at: st().clock };
    E.set('sent');
    E.tick(20);
    recordEnding(id);
    if (S.endings[id].sec) E.secret(S.endings[id].sec);
    E.changed();
    UI().ending && UI().ending();
  };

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
