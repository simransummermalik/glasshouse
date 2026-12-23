/* The other hand. After 1:15 somebody else is in the account; after the phone call at 1:36, he's in the computer.
   He has his own mouse. Everything here happens in the real pages, with the real buttons.
   run(name) is an event during the night, end(en) is what happens after you press Send. */
(function () {
  const GH = window.GH, E = GH.E, A = GH.A, W = GH.W, S = GH.S, snd = GH.snd, art = GH.art;
  const UI = () => GH.UI, WALL = () => GH.WALL, st = () => E.st, ui = A.ui;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const quick = () => E.speed && E.speed < 0.5;
  let busy = 0, off = false;
  const waits = new Set();
  const w = (ms) => (off ? Promise.resolve() : new Promise((r) => { const f = () => { clearTimeout(t); waits.delete(f); r(); }, t = setTimeout(f, ms); waits.add(f); }));
  const rnd = (a, b) => a + Math.random() * (b - a);
  const think = (...a) => { if (!off) a.forEach((x) => UI().think(x, 1)); };
  const clk = (t) => { E.setClock(t); E.changed(); };
  const hush = (ms = 250) => { snd.stopClip(); snd.music(null, 0, ms); clearTimeout(UI().mt); snd.bed('room', null, 0, ms); snd.bed('place', null, 0, ms); };

  /* ---------- his mouse ---------- */
  const C = { el: null, x: 0, y: 0, idle: 0 };
  const ARROW = '<svg width="19" height="28" viewBox="0 0 12 19" aria-hidden="true"><path d="M.7 1v14.6l3.5-3.3 2.2 5.3 2.3-1-2.2-5.1h4.7z" fill="#fff" stroke="#000" stroke-width=".9" stroke-linejoin="round"/></svg>';
  function put(x, y) { C.x = x; C.y = y; if (C.el) C.el.style.transform = `translate(${x}px, ${y}px)`; }
  function enter() {
    clearInterval(C.idle);
    if (!C.el) { C.el = document.createElement('div'); C.el.id = 'oc'; C.el.innerHTML = ARROW; document.body.appendChild(C.el); put(innerWidth + 24, innerHeight * rnd(0.45, 0.7)); }
  }
  function leave() { clearInterval(C.idle); if (C.el) C.el.remove(); C.el = null; }
  function move(x, y, ms) {
    enter();
    if (off) { put(x, y); return Promise.resolve(); }
    const x0 = C.x, y0 = C.y, d = Math.hypot(x - x0, y - y0), T = ms || Math.max(150, Math.min(1150, 230 + d * 0.95)), k = rnd(-0.13, 0.13), mx = (x0 + x) / 2 - (y - y0) * k, my = (y0 + y) / 2 + (x - x0) * k, t0 = performance.now();
    return new Promise((r) => {
      const f = (n) => { const t = Math.min(1, (n - t0) / T), e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2.6) / 2, a = 1 - e; put(a * a * x0 + 2 * a * e * mx + e * e * x, a * a * y0 + 2 * a * e * my + e * e * y); if (t < 1 && !off) requestAnimationFrame(f); else { put(x, y); r(); } };
      requestAnimationFrame(f);
    });
  }
  const spot = (n, fx = 0.5, fy = 0.5) => { const r = n.getBoundingClientRect(); return [r.left + r.width * fx, r.top + r.height * fy]; };
  async function press(fn) { if (C.el) C.el.classList.add('dn'); snd.fx('click', 0.3); await w(95); if (C.el) C.el.classList.remove('dn'); if (fn) fn(); }
  async function go(sel, fn, ms) { const n = typeof sel === 'string' ? $(sel) : sel; if (n) { const [x, y] = spot(n, rnd(0.35, 0.65), rnd(0.35, 0.65)); await move(x, y, ms); await w(rnd(130, 340)); } await press(fn); await w(rnd(220, 420)); }
  /* it stays on the screen afterwards. it doesn't like being near yours. */
  function park(ms = 150000) {
    const x = innerWidth - rnd(46, 90), y = innerHeight - rnd(90, 150), born = Date.now(); let mx = -999, my = -999;
    move(x, y, 1500);
    const mv = (e) => { mx = e.clientX; my = e.clientY; };
    addEventListener('pointermove', mv); clearInterval(C.idle);
    C.idle = setInterval(() => {
      if (!C.el || busy) return removeEventListener('pointermove', mv);
      if (Date.now() - born > ms) { removeEventListener('pointermove', mv); return move(innerWidth + 30, C.y - 30, 1600).then(leave); }
      if (Math.hypot(mx - C.x, my - C.y) < 120) move(Math.min(innerWidth - 30, Math.max(30, C.x + (C.x >= mx ? 1 : -1) * rnd(120, 220))), Math.min(innerHeight - 60, Math.max(60, C.y + (C.y >= my ? 1 : -1) * rnd(60, 160))), 420);
      else if (Math.random() < 0.05) move(C.x + rnd(-14, 14), C.y + rnd(-10, 10), 260);
    }, 700);
  }
  /* while he's driving, your clicks don't do anything */
  let told = 0;
  function hold(on) {
    let h = $('#oh');
    if (on && !h) { h = document.createElement('div'); h.id = 'oh'; h.onclick = (e) => { if (e.target.closest('button')) return; if (!told++) think('It’s not listening to me.'); }; document.body.appendChild(h); }
    if (!on && h) h.remove();
  }
  addEventListener('keydown', (e) => { if ($('#oh')) { e.preventDefault(); e.stopPropagation(); } }, true);
  async function drive(fn) { busy++; try { await fn(); } finally { busy--; hold(false); E.changed(); } }
  async function calm(max = 6) {
    for (let i = 0; i < 400; i++) {
      if (st().ending || st().ch >= max) return false;
      if (!busy && UI().live() && !WALL().on && !WALL().busy && !snd.clipState() && st().app !== 'wave' && !ui.draft && $('#modal').hidden && !Object.values(E.typing).some(Boolean)) return true;
      await new Promise((r) => setTimeout(r, 900));
    }
    return false;
  }

  /* ---------- typing, in your box ---------- */
  async function type(th, s, o = {}) {
    for (let n = 1; n <= s.length && !off; n++) { ui.draft = { th, s: s.slice(0, n) }; E.changed(); GH.sfx.key(); await w(rnd(70, 175)); }
    await w(o.hold || 900);
    if (o.send) { ui.draft = null; msg(th, 'me', s); GH.sfx.send(); } else { for (let n = s.length; n >= 0 && !off; n--) { ui.draft = { th, s: s.slice(0, n) }; E.changed(); await w(30); } ui.draft = null; }
    E.changed();
  }
  function msg(th, f, x, extra) { (st().tm[th] = st().tm[th] || []).push({ f, x, t: st().clock, ...(extra || {}) }); }
  async function say(th, x, o = {}) {
    const who = W.threads[th].with;
    E.typing[th] = 1; E.changed(); await w(o.t || Math.min(3300, 620 + x.length * 44)); E.typing[th] = 0;
    msg(th, who, x);
    if (!off) { if (!UI().isOpenThread(th)) { st().unread[th] = (st().unread[th] || 0) + 1; UI().toast('gh', W.people[who].n, x, 'msg', th); } GH.sfx.msg(); }
    E.changed(); await w(o.after == null ? 480 : o.after);
  }
  async function dots(th, ms) { E.typing[th] = 1; E.changed(); await w(ms); E.typing[th] = 0; E.changed(); }
  /* a question that isn't part of a written conversation. resolves with the number of the answer. */
  function ask(th, opts, dflt = 0) {
    if (off) { msg(th, 'me', opts[dflt]); return Promise.resolve(dflt); }
    return new Promise((r) => {
      const done = (i) => { waits.delete(auto); if (ui.ask) delete ui.ask[th]; msg(th, 'me', opts[i]); GH.sfx.send(); E.changed(); r(i); }, auto = () => done(dflt);
      waits.add(auto); (ui.ask = ui.ask || {})[th] = { o: opts, pick: done }; E.changed();
    });
  }
  const drop = (th) => { if (ui.ask) delete ui.ask[th]; E.changed(); };
  const see = (acct, route) => { st().acct = acct; UI().open('gh', route); };
  /* a post that only exists while an ending is playing */
  function post(p) { const q = { tmp: 1, likes: 0, cm: [], ...p }; W.posts.push(q); A.POST[q.id] = q; E.changed(); return q; }
  function clean() { leave(); hold(false); ui.ask = null; ui.draft = null; ui.faceless = 0; ui.typeCm = null; ui.sending = false; document.getElementById('root').classList.remove('tyc'); ui.only = 0; ui.seenAt = {}; busy = 0; for (let i = W.posts.length - 1; i >= 0; i--) if (W.posts[i].tmp) { delete A.POST[W.posts[i].id]; W.posts.splice(i, 1); } }

  /* =====================================================================
     DURING THE NIGHT
     ===================================================================== */
  const ev = {
    /* 2:33. He finds the only thing Sam has left of her. */
    async erase() {
      const th = 's_juni', N = W.threads[th].msgs.length;
      const finish = () => { (st().gone = st().gone || {})[th] = N - 1; E.set('erased'); };
      if (quick()) return finish();
      if (!(await calm())) return;
      await drive(async () => {
        hold(true); hush(); await w(2300);
        await move(innerWidth * 0.72, innerHeight * 0.44, 1700); await w(1300);
        think('I’m not touching the mouse.');
        await w(1500);
        if (st().app !== 'gh') await go('.bt[data-arg="gh"]', () => UI().open('gh'), 900);
        if (st().acct !== 'sam') { await go('.gh-bar [data-act="menu"]', () => { ui.menu = true; E.changed(); }); await w(500); await go('[data-act="acct"][data-arg="sam"]', () => { ui.menu = false; st().acct = 'sam'; st().routes.gh = 'home'; E.changed(); }); }
        await w(700);
        await go('.gb-i[data-arg="inbox"]', () => UI().open('gh', 'inbox'));
        await w(900);
        await go('[data-arg="inbox/s_juni"]', () => UI().open('gh', 'inbox/s_juni'));
        await w(1500);
        const box = () => $('[data-sc="chat"]'), rows = () => $$('.cv-b .msg');
        const b0 = box(); if (b0) { const [x, y] = spot(b0, 0.62, 0.5); await move(x, y); for (let i = 0; i < 26 && b0.scrollTop > 0 && !off; i++) { b0.scrollTop -= Math.max(34, b0.scrollTop * 0.2); await w(105); } b0.scrollTop = 0; }
        await w(900);
        const pic = $('.cv-b .bub-img'); if (pic) { const [x, y] = spot(pic, 0.45, 0.35); await move(x, y, 1300); await w(2600); }
        for (let k = 0; k < N - 1 && !off; k++) {
          const v = W.threads[th].msgs[k][3], r = rows()[k], b = box();
          if (r && b) { const d = r.getBoundingClientRect().top - b.getBoundingClientRect().top - b.clientHeight * 0.42; if (Math.abs(d) > 40) b.scrollTop += d; const n = r.querySelector('.bub, .bub-img') || r; const [x, y] = spot(n, 0.5, 0.5); await move(x, y, k < 3 ? 420 : 150); }
          if (v && v.voice) { await w(700); await press(); snd.clip(v.voice, (t) => A.tickClip && A.tickClip(v.voice, t)); await w(5200); snd.stopClip(); }
          (st().gone = st().gone || {})[th] = k + 1; E.changed(); GH.sfx.unsend();
          await w(k < 3 ? 620 : v && v.voice ? 1700 : 210);
        }
        finish(); await w(2600);
        const f = $('.cv .comp-f'); if (f) await go(f);
        await type(th, 'you should of picked up', { hold: 1500, send: 1 });
        await w(1700);
      });
      park();
      setTimeout(() => snd.room(1), 7000);
      think('I didn’t write that.', 'That was all of her messages. That was everything I had.');
    },
    /* 3:36. Mom can't sleep. */
    async mom1() {
      if (quick()) return;
      if (!(await calm())) return;
      closeTalk('momA');
      E.dlgStart('momF');
    },
    begin() { closeTalk('momF'); },
    /* after Mom's email */
    async mask() {
      if (E.has('mask')) return;
      const th = 's_mom', wash = () => { (st().tm[th] || []).forEach((m) => { if (m.f !== 'me') m.unsent = 1; }); E.set('mask'); };
      if (quick()) return wash();
      while (!UI().live() || WALL().on || snd.clipState()) { if (st().ending) return; await new Promise((r) => setTimeout(r, 700)); }
      closeTalk('momB'); closeTalk('momF');
      await drive(async () => {
        hold(true); hush(); await w(1500);
        await move(innerWidth * 0.4, innerHeight * 0.42, 1500); await w(700);
        await go('.bt[data-arg="gh"]', () => see('sam', 'inbox'), 900); await w(700);
        await go('[data-arg="inbox/s_mom"]', () => UI().open('gh', 'inbox/s_mom')); await w(1400);
        const f = $('.cv-b'); if (f) { const [x, y] = spot(f, 0.7, 0.3); await move(x, y, 900); }
        await dots(th, 3400); await w(1800); await dots(th, 1500);
        await say(th, 'she went to bed at ten'); await say(th, 'she leaves that porch light on you know', { after: 900 }); await say(th, 'you can see right in', { after: 2200 });
        await say(th, E.has('told_where') ? 'thank you for the address' : E.has('told_alive') ? 'where is she sam' : 'what were you going to tell her at seven', { after: 3400 });
        /* he takes back everything he said as her. what's left is Sam, talking to nobody. */
        const L = (st().tm[th] || []).filter((m) => m.f !== 'me' && !m.unsent);
        for (let i = L.length - 1; i >= 0 && !off; i--) { L[i].unsent = 1; E.changed(); GH.sfx.unsend(); await w(300); }
        wash(); await w(2400);
      });
      park(90000); setTimeout(() => snd.room(1), 9000);
    },
    /* 4:08. Her name, her voice. The same five seconds of it, twice. */
    async again() {
      if (quick() || !(await calm())) return E.set('again_done');
      snd.load('v_vm'); snd.music(null, 0, 600);
      if (!(await UI().ring({ name: 'Juni', num: 'mobile', limit: 26000 }))) { await w(4000); return E.set('again_done'); }
      const o = UI().over('<div class="io ph1"><div class="ph1-t">Juni <span>0:00</span></div><div class="io-l"></div><div class="ph1-o"></div></div>', 'ov-io'), T = o.querySelector('.ph1-t span'), t0 = Date.now();
      const tk = setInterval(() => { T.textContent = '0:' + String(Math.floor((Date.now() - t0) / 1000)).padStart(2, '0'); }, 500);
      snd.room(0); await w(1500);
      for (let k = 0; k < 2; k++) {
        const h = snd.play('v_vm', { vol: 1, bus: snd.bus().voBus }); await h.ready;
        await w(650); line(o, '“Sam?”'); await w(1400); line(o, '“Sammy, pick up.”'); await w(1900); line(o, '“Please pick up.”'); await w(1650); h.stop(30); snd.fx('click', 0.9); line(o, ''); await w(k ? 2600 : 1300);
      }
      snd.fx('breath', 1.1); await w(5800); snd.fx('hang', 1); clearInterval(tk); await w(700); await UI().closeOver(200);
      setTimeout(() => snd.room(1), 6000); await w(9000); E.set('again_done');
    },
    /* 4:36. */
    async print() {
      if (!quick()) { snd.fx('print', 0.95); await w(4300); }
      E.set('me_printed');
      if (!quick()) { await w(5000); think('I didn’t print anything.'); }
    },
    /* 4:44. Look at the map. */
    async dots() { UI().toast('map', 'Neighbors nearby', 'Kevin Pratt and 10 others are at 27 Birch Ln.', 'msg', 'hale'); GH.sfx.notify(); },
  };
  function closeTalk(id) { const d = st().dlg[id]; if (d && !d.done) { d.done = 1; const D = S.dlg[id]; if (st().dlgOn[D.th] === id) delete st().dlgOn[D.th]; E.changed(); } }

  /* =====================================================================
     AFTER YOU PRESS SEND
     ===================================================================== */
  const black = (html = '', cls = 'ov-io') => UI().over(`<div class="io ph1">${html}</div>`, cls);
  const line = (o, t) => { const L = o.querySelector('.io-l'); if (!L) return; L.innerHTML = ''; if (!t) return; const p = document.createElement('p'); p.textContent = t; L.appendChild(p); void p.offsetWidth; p.classList.add('in'); };
  const pick = (o, opts) => (off ? Promise.resolve(opts.length - 1) : new Promise((r) => { const O = o.querySelector('.ph1-o'), done = (i) => { waits.delete(auto); O.innerHTML = ''; r(i); }, auto = () => done(opts.length - 1); waits.add(auto); O.innerHTML = opts.map((x, i) => `<button data-i="${i}">${x}</button>`).join(''); O.onclick = (e) => { const b = e.target.closest('button'); if (b) done(+b.dataset.i); }; }));
  const DARK = '<div class="io-l"></div><div class="ph1-o"></div>';

  /* You pressed Send. The phone rings before it goes. */
  async function offer() {
    off = false; busy++;
    try {
      const V = 'rv1 rv2 rv3 rv4 rv5 rvy rvn rvm'.split(' '); V.forEach((n) => snd.load('v_' + n));
      await w(2300); WALL().down();
      await UI().ring({ name: 'Richard Voss', num: '(603) 555-0110 · Wren Hollow, NH', no: 'He’ll just call back.' });
      const o = UI().over('<div class="io ph1"><div class="ph1-t">Richard Voss <span>0:00</span></div><div class="io-l"></div><div class="ph1-o"></div></div>', 'ov-io'), T = o.querySelector('.ph1-t span'), t0 = Date.now();
      const tk = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); T.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }, 500);
      const he = async (n, t) => { line(o, t); await snd.say('v_' + n); }, me = async (opts) => { const i = await pick(o, opts); line(o, ''); await w(1000); return i; };
      snd.room(0); snd.music(null, 0, 400); await w(1500);
      await he('rv1', '“Sam. It’s Richard Voss. I’m sorry about the hour.”'); await me(['What do you want?', 'How did you get this number?']);
      await he('rv2', '“I want you to know that nobody’s angry with you. Nobody. You’ve had a terrible year.”'); await w(900);
      await he('rv3', '“Your sister can come home today. I mean that. She can walk right in your mother’s front door. And nobody’s ever going to ask her where she was.”'); await me(['How do you know about her?', 'Say that again.']);
      await he('rv4', '“We’ve been glad to help with the rent, Sam. We’d like to keep helping.”'); await w(1700);
      await he('rv5', '“All you have to do is not press that button. And go to bed.”'); await w(700);
      const yes = (await me(['No.', 'Okay.'])) === 1;
      if (yes) await he('rvy', '“Good. That’s good, Sam. Wren Hollow takes care of its own.”');
      else {
        await he('rvn', '“All right. Your mother’s right here. She’d like to say hello.”'); line(o, ''); await w(1700);
        await he('rvm', '“Sam? Honey, everybody came over. The whole street. Nobody’ll tell me why.”'); await pick(o, ['Mom. Go out the back door. Go right now.', 'I love you, Mom.']); line(o, '');
      }
      await w(500); snd.fx('hang', 1); clearInterval(tk); await w(1400); await UI().closeOver(250); snd.room(1);
      busy--; E.changed();
      if (yes) E.takeDeal();
    } catch (e) { console.error(e); busy = Math.max(0, busy - 1); UI().closeOver(10); }
  }

  /* everybody you talked to tonight, in the same minute. their pictures are gone. */
  async function chorus(kind) {
    const X = 'Juni drowned, Sam. Go to bed.', ids = ['gwen', 'rita', 'marge', 'dale', 'coach', 'kev', 'ash', 'tyler', 'bex', 'lowe', 'town'];
    clk('05:31'); hush(600); ui.faceless = 1; ids.forEach((id) => { st().tm[id === 'gwen' ? 's_gwen' : 'c_' + id] = []; }); see('sam', 'inbox'); await w(2200);
    for (let i = 0; i < ids.length; i++) { const th = ids[i] === 'gwen' ? 's_gwen' : 'c_' + ids[i]; msg(th, ids[i], X); st().unread[th] = 1; GH.sfx.msg(); E.changed(); await w(i < 2 ? 1500 : i < 5 ? 430 : 120); }
    await w(6200);
    msg('c_priya', 'priya', kind ? 'sam they’re on my porch. they told me what to write' : X); st().unread.c_priya = 1; GH.sfx.msg(); E.changed(); if (kind) { await w(1500); see('sam', 'inbox/c_priya'); } await w(kind ? 5600 : 3600);
    ui.faceless = 0; snd.bed('room', 'a_room', 0.6, 3000); E.changed();
  }

  /* somebody has to say it. any key will do. */
  let keyAt = 0;
  function typeKey() { const t = ui.typeCm; if (!t || t.n >= t.full.length) return; t.n++; keyAt = Date.now(); GH.sfx.key(); E.changed(); }
  function typeDone() { const t = ui.typeCm; if (!t || t.n < t.full.length) return; ui.typeCm = null; GH.sfx.send(); t.done(); }
  addEventListener('keydown', (e) => { if (!ui.typeCm || e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === 'Enter') typeDone(); else if (e.key.length === 1 || e.key === 'Backspace' || e.key === 'Delete') typeKey(); else return; e.preventDefault(); e.stopPropagation(); }, true);

  const end = {
    /* You told the sheriff. He takes it from there. */
    async still() {
      await w(1700); UI().toast('mail', 'Wren Hollow Sheriff’s Office', 'Received. We’ll take it from here.', 'mail', ''); GH.sfx.notify();
      await w(3400); await chorus(0);
      hold(true); hush(900); clk('05:41');
      st().acct = 'sam';
      await move(innerWidth * 0.6, innerHeight * 0.5, 1900); await w(1200);
      await go('.bt[data-arg="gh"]', () => see('sam', 'p/juni'), 1000); await w(1500);
      /* her whole life, from the top */
      const ids = W.posts.filter((p) => p.by === 'juni' && !p.grp && E.parse(p.t) <= E.now()).sort((a, b) => E.parse(b.t) - E.parse(a.t)).map((p) => p.id);
      st().zap = st().zap || {};
      let gap = 1500;
      for (const id of ids) {
        const n = $(`[data-seen="post:${id}"]`), sc = $('.gh-sc');
        if (n && !off) { if (sc) sc.scrollTop = Math.max(0, n.offsetTop - 60); const x = n.querySelector('.pc-x, .pc-h'); if (x && gap > 260) { const [a, b] = spot(x, 0.9, 0.5); await move(a, b, Math.min(420, gap * 0.5)); await press(); } n.classList.add('zap'); }
        GH.sfx.unsend(); await w(Math.max(130, gap * 0.42)); st().zap[id] = 1; E.changed(); await w(Math.max(40, gap * 0.4)); gap *= 0.72;
      }
      E.set('zap_juni'); await w(2600);
      const q = async (s) => { ui.only = 1; const box = $('.gb-s input'); if (box) await go(box); if (st().routes.gh !== 'search') UI().open('gh', 'search'); for (let n = 0; n <= s.length && !off; n++) { ui.q = s.slice(0, n); E.changed(); GH.sfx.key(); await w(rnd(80, 170)); } ui.q = s; E.changed(); await w(2100); };
      await q('juni hale'); E.set('zap_tomas'); await q('tomas reyes'); await q('sam hale');
      const me = $('.sr .pr'); if (me) { const [x, y] = spot(me, 0.3, 0.5); await move(x, y, 1500); }
      await w(3000);
      const o = black(DARK); hold(false); leave(); await w(3600);
      if (off) return;
      await UI().ring({ name: 'LUCKY STAR LNDRMT', num: '(603) 555-0190 · Halcott, NH', no: 'No. Not this time.' });
      o.querySelector('.io').insertAdjacentHTML('afterbegin', '<div class="ph1-t">Lucky Star Laundromat <span>0:00</span></div>');
      const T = o.querySelector('.ph1-t span'), t0 = Date.now(), tk = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); T.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }, 500);
      snd.bed('place', 'a_laundry', 0.55, 900); await w(3400);
      line(o, 'The dryers are going.'); await w(1200);
      await pick(o, ['Juni?', 'Sammy’s here. Talk to me.']); line(o, ''); snd.fx('breath', 0.75); await w(6200);
      line(o, 'Somebody’s there.'); await w(900);
      await pick(o, ['Juni, say something.', 'Who is this?']); line(o, ''); snd.fx('breath', 1.15); await w(6800);
      snd.bed('place', null, 0, 40); snd.fx('hang', 0.9); clearInterval(tk); line(o, 'He hangs up very gently.'); await w(4200);
    },

    /* You told everybody. */
    async wildfire() {
      const by = E.has('lockedout') ? 'sam' : 'juni';
      const p = post({ id: 'w_me', by, t: '2017-10-15 05:12', text: 'My name is Sam Hale. Juni Hale is my sister. On August 2, 2015, Caleb Voss hit Tomas Reyes with a Voss Development truck on Quarry Road. They put him in the Ashby Quarry. At 7:00 this morning they’re going to fill it with concrete. Please share this.', likes: 3 });
      clk('05:14'); hush(1500); see('sam', 'post/w_me');
      const down = () => { const s = $('.gh-sc'), b = $('.gh-main .cm-w'); if (s && b) s.scrollTop = Math.max(0, s.scrollTop + b.getBoundingClientRect().bottom - s.getBoundingClientRect().bottom + 26); };
      const add = async (who, t, ms, likes) => { p.cm.push(['~' + who, t]); p.likes += likes; p.ncm = p.cm.length + Math.round(p.likes / 5); E.changed(); down(); if (ms > 160) GH.sfx.msg(); await w(ms); };
      await w(2000);
      for (const [a, b, ms, l] of [['Jess Lavoie', 'oh my god', 1700, 40], ['Donna Thibodeau', 'Sharing. Praying.', 1500, 90], ['Mike Garneau', 'wait is this real', 1300, 210], ['truecrime_ang', 'I KNEW IT. I KNEW IT WAS CALEB', 1200, 480], ['Shelby R', '12k shares in ten minutes holy', 1100, 1900], ['Angela Wirth', 'so where does he live', 1500, 2600], ['Patty Lemire', 'Nobody do anything stupid', 1000, 1200], ['dk_halcott', 'found it. 90 shore rd. gray house, red truck in the drive', 1900, 4100]]) await add(a, b, ms, l);
      clk('05:26');
      const th = 's_caleb', fin = async () => { for (const [a, b, ms, l] of [['jaybird', 'on my way', 620, 2100], ['Angela Wirth', '6 min out', 560, 2400], ['mk', 'theres like 30 people here already', 600, 3300], ['dk_halcott', 'lights are on. i see him', 700, 5200]]) await add(a, b, ms, l); };
      await fin();
      await say(th, 'sam', { t: 900 }); await w(500);
      UI().open('gh', 'inbox/' + th); await w(700);
      await say(th, 'there’s people outside'); await say(th, 'like a lot of people', { after: 300 });
      await ask(th, ['Lock the door. I’m calling the police.', 'Go out the back.']);
      await say(th, 'i did', { t: 700 }); await say(th, 'they’re at the back too'); await say(th, 'they’re saying my name. all of them. at the same time');
      await ask(th, ['Stay on with me, Caleb.', 'I’m so sorry.']);
      await say(th, 'my mom’s asleep upstairs', { t: 1500 }); await say(th, 'i was going to call her. the deputy. i had the number typed in', { after: 900 });
      await say(th, 'sam the lights just', { t: 900, after: 1400 });
      await dots(th, 4200); await w(2200); await dots(th, 2600); await w(1600);
      ui.seenAt = { [th]: 'Active 1m ago' }; E.changed(); await w(3300); clk('05:41'); ui.seenAt = { [th]: 'Active 4m ago' }; E.changed(); await w(3300);
      UI().open('gh', 'post/w_me'); await w(700); down();
      let ms = 1100; const names = ['jaybird', 'Angela Wirth', 'mk', 'Shelby R', 'dk_halcott', 'Jess Lavoie', 'truecrime_ang', 'R. Moody', 'halcott_ed', 'tina p', 'Mike Garneau', 'nobody.special'], says = ['good', 'good.', 'good', 'finally', 'good', 'Good', 'good', 'good', 'deserved it', 'good', 'good', 'good'];
      for (let i = 0; i < 40 && !off; i++) { await add(names[i % 12], says[i % 12], ms, Math.round(rnd(600, 2600))); ms = Math.max(55, ms * 0.83); }
      hush(60); p.cm.push(['~Carol Voss', 'Please. This is his mother. Please, somebody help us.']); E.changed(); down(); await w(4600);
      p.cm.push(['~nobody.special', 'good']); E.changed(); down(); GH.sfx.msg(); await w(2100);
      black(DARK); await w(3200);
    },

    /* You sent it to somebody good, and it wasn't enough. All you get is the scanner. */
    async firstlight(c) {
      await w(2600); await chorus(c.kind); await w(900); UI().toast('mail', c.kim ? 'Dana Kim' : 'Mara Quinn', c.kim ? 'I believe you. I’m going out there now. Stay by the scanner.' : 'I’ve got Kim on the phone. She’s going out there now. Watch the scanner.', 'mail', ''); GH.sfx.notify();
      await w(3600); see('sam', 'p/scanner'); hush(4000); snd.bed('room', 'a_room', 0.6, 2000);
      let k = 0;
      const tx = async (t, x, ms) => { clk(t); post({ id: 'fl' + k++, by: 'scanner', t: '2017-10-15 ' + t, text: t + ' ' + x }); const s = $('.gh-sc'); if (s) s.scrollTop = 0; if (!off) { const h = snd.fx('click', 0.35); GH.sfx.msg(); void h; } await w(ms); };
      await w(1500);
      await tx('05:48', 'Unit 4 (Dep. Kim) on scene, Quarry Rd gate.', 4300);
      await tx('05:50', 'Unit 4 advises lights on at the site office. No vehicles.', 4300);
      await tx('05:52', 'Unit 4: “There’s somebody standing by the water.”', 5000);
      await tx('05:53', 'Unit 4 requests a second unit. Dispatch advises Unit 1 is closest, already on Quarry Rd.', 3900);
      await tx('05:53', 'Unit 4: “Negative. Do NOT send Unit 1. Do not—”', 3000);
      think('Unit 1 is Abbott.'); snd.bed('room', null, 0, 500); await w(10500);
      await tx('05:55', 'Dispatch: “Unit 4.”', 6500);
      await tx('05:56', 'Dispatch: “Unit 4, your status.”', 8500);
      await tx('05:58', 'Unit 1: “She’s fine. Radio trouble.”', 7500);
      if (c.quinn) { await tx('06:04', 'Unit 1: “There’s a camera crew at the gate. Who called a camera crew?”', 5200); await tx('06:05', 'Unit 4: “I’m here. I’m okay. I’m here.”', 5000); } else {
        await tx('06:20', 'Caller reports an unattended cruiser in the Cutter’s Point lot, lights on. Unit 1: “will check it later.”', 5200);
        think('That’s what he said the night she called me.'); await w(8200);
      }
      black(DARK); await w(2600);
    },

    /* You did everything right. Now somebody's coming to your door. */
    async daylight() {
      const R = 's_ninth', F = 's_juni', where = '418 Delancey. Apartment 4B.', test = 'How many can I skip?';
      clk('05:22'); await w(2400);
      await say(R, 'kim has it. she called me. sammy it’s happening', { t: 900 }); see('sam', 'inbox/' + R); await w(700);
      await say(R, 'i’m coming to you. don’t go outside, okay? ten minutes'); await w(2200);
      await say(F, 'sammy its me', { t: 1300, after: 900 }); await say(F, 'my other phone died. im downstairs', { after: 1400 });
      await say(R, 'which buzzer are you? i’ve only ever looked at your window', { after: 200 }); await say(F, 'which door is yours', { after: 100 });
      think('One of these isn’t her.');
      const tried = {}, ask1 = (th) => ask(th, tried[th] ? [where] : [where, test], 0).then((i) => ({ th, i }));
      let P = { [R]: ask1(R), [F]: ask1(F) }, who;
      for (;;) {
        const a = await Promise.race(Object.values(P)); if (off) { who = R; break; }
        if (a.i === 0) { who = a.th; break; }
        tried[a.th] = 1;
        if (a.th === R) { await say(R, 'EIGHT. sam. eight. you have never once shut up about it', { t: 1200 }); } else { await say(F, 'what', { t: 1500 }); await say(F, 'seven', { t: 2600 }); await say(F, 'come on sammy its cold out here'); }
        P[a.th] = ask1(a.th);
      }
      drop(R); drop(F);
      const right = who === R;
      if (right) { await say(R, 'okay. when i knock, you’ll know it’s me', { t: 1300 }); await w(1500); await dots(F, 3600); await say(F, 'never mind', { t: 500 }); await say(F, 'found it', { after: 1500 }); } else { await say(F, 'thank you', { t: 700 }); await say(R, 'sammy? which one', { t: 900 }); await say(R, 'sam', { after: 900 }); }
      hush(200); const o = black(DARK); await w(2600);
      snd.fx('steps', 1.2); await w(5200); snd.fx('knock', 1.5); await w(2600);
      if (!right) { line(o, '“Sammy, it’s me.”'); await w(1700); line(o, 'It isn’t her voice.'); await w(3400); line(o, ''); snd.fx('breath', 1.1); await w(5600); snd.fx('hang', 1.2); await w(1600); return 'door'; }
      line(o, right ? 'She said I’d know.' : ''); await w(1500);
      let n = 0;
      for (;;) {
        const i = await pick(o, ['Open the door', 'Don’t']); line(o, '');
        if (i === 0) { snd.fx('chair', 0.7, { rate: 0.6 }); await w(1300); line(o, 'There’s nobody in the hall.'); await w(3000); line(o, 'There’s wet boot prints. They stop at my door.'); await w(3600); line(o, 'They don’t go back.'); await w(3400); line(o, ''); snd.fx('breath', 1.25); await w(5600); snd.fx('hang', 1.2); await w(1600); return 'door'; }
        if (++n > 1) break;
        await w(2600); snd.fx('knock', 1.75); await w(2200); line(o, 'That was three. It’s always three.'); await w(2600);
      }
      line(o, ''); await w(3200); snd.fx('breath', 0.6); await w(6500); snd.fx('steps', 1.1); await w(7000);
      ui.dawnDoor = 1; return 'daylight';
    },

    /* You told him where she was. */
    async baby() {
      const R = 's_ninth', M = 's_mom';
      clk('05:22'); await w(2400);
      await say(R, 'kim has it. she called me. sammy it’s happening', { t: 900 }); see('sam', 'inbox/' + R); await w(1800);
      await say(R, 'hey weird question'); await say(R, 'there’s a car outside. it’s been there since you and me were talking'); await say(R, 'did you tell anybody i’m here?', { after: 200 });
      await ask(R, ['No. Nobody.', 'Just Mom.'], 1);
      hush(1500); await dots(R, 3600); await w(1300);
      await say(R, 'sam. mom’s been locked out since friday. it’s in her email. she can’t get on there'); await say(R, 'who did you tell', { after: 200 });
      await ask(R, ['Go. Get out of there. Now.', 'Juni, run.']);
      await dots(R, 2600); await w(1500); await say(R, 'he’s just sitting there with his lights off', { after: 1200 }); await say(R, 'okay he’s getting out', { t: 1100, after: 1400 });
      await dots(R, 2200); await w(3800); await dots(R, 1200); await w(7500);
      await say(R, 'its ok sam', { t: 3200, after: 1500 }); await say(R, 'its just mom', { t: 2200, after: 3200 });
      think('She always uses the apostrophe.'); await w(5200);
      await say(M, 'goodnight baby', { t: 2800, after: 3600 });
      black(DARK); await w(3000);
    },
  };

  /* You said okay. Everybody gets what they want. */
  end.home = async () => {
    const R = 's_ninth', G = 's_gwen';
    st().clock = 1771; ui.sending = false; E.changed(); await w(1200); UI().toast('mail', 'Draft discarded', 'Tomas Reyes. Please read this before 7 AM.', 'mail'); await w(3000);
    see('sam', 'inbox/' + R); await w(700);
    await say(R, 'sam', { t: 900 }); await say(R, 'a man just came into the laundromat'); await say(R, 'he says i can go home', { after: 900 }); await say(R, 'he has my coat', { after: 1800 }); await say(R, 'sam what did you tell them', { after: 200 });
    await ask(R, ['It’s okay. Go with him.', 'It’s over, Juni. Come home.']);
    await dots(R, 3600); await w(2200); await dots(R, 1500); await w(1300); await say(R, 'ok', { t: 500, after: 3400 });
    hush(900); let o = black(DARK); await w(2400); line(o, '7:00 AM'); snd.bed('place', 'a_site', 0.95, 3500); await w(7200); line(o, ''); snd.bed('place', null, 0, 2500); await w(2600);
    if (!off) {
      const m = GH.SC.months([['2017-10-15 12:40', 'diane', 'Mom', 'She ate two bowls of cereal. She’s asleep in her own bed. Come home.', 4200], ['2017-10-21 19:12', 'gwen', 'Gwen Marsh', 'Saved you both a maple one ❤️', 2300], ['2017-11-01 09:00', 'mail', 'Delancey Street Properties', 'Payment received. Thank you!', 1700], ['2017-11-23 16:30', 'diane', 'Mom', 'Both my kids at one table. I can’t stop looking.', 3000], ['2017-12-24 23:10', 'juni', 'Juni Hale', 'tagged you in a photo.', 2200], ['2018-02-01 09:00', 'mail', 'Delancey Street Properties', 'Payment received. Thank you!', 1100], ['2018-03-14 08:20', 'gwen', 'Gwen Marsh', 'Your new window boxes came in!', 1500], ['2018-05-26 10:00', 'gh', 'Lakeshore Pines', 'invited you to: The Pines Spa, Grand Opening', 2400], ['2018-06-09 20:02', 'juni', 'Juni Hale', '21!!! come OVER', 1900], ['2018-08-01 09:00', 'mail', 'Delancey Street Properties', 'Payment received. Thank you!', 1100], ['2018-08-02 09:00', 'gh', 'Lucia Reyes', 'posted: “Three years.”', 4600]]);
      await m;
    }
    st().f.next_summer = 1; st().clock = Math.round((E.parse('2018-08-05 21:14') - E.parse('2017-10-14 00:00')) / 60000); st().acct = 'sam'; delete st().tm[G];
    const day = (d) => Math.round((E.parse(d) - E.parse('2017-10-14 00:00')) / 60000);
    st().tm.s_juni = [{ f: 'juni', x: 'sunday at mom’s? i’m making the bad potatoes', t: day('2018-08-03 18:02') }, { f: 'me', x: 'wouldn’t miss it', t: day('2018-08-03 18:10') }]; st().tm.s_ninth = []; delete st().tm.s_mom;
    o = document.getElementById('over'); o.hidden = true; o.innerHTML = ''; hold(true); snd.room(0.7); see('sam', 'home'); await w(2600);
    await say(G, 'hi hon!!', { t: 1200, after: 600 }); see('sam', 'inbox/' + G); hold(false); await w(500);
    await say(G, 'how are the window boxes'); await say(G, 'listen i need a little favor'); await say(G, 'there’s a post going around. poor thing, she’s not well', { after: 900 }); await say(G, 'could you just put something nice on it', { after: 300 });
    await ask(G, ['What do you want me to say?', 'Gwen, I don’t know.']); await say(G, 'oh you know', { t: 1500 }); await say(G, 'what everybody says ❤️', { after: 2200 });
    see('sam', 'post/hm_new'); await w(3800);
    if (!off) {
      document.getElementById('root').classList.add('tyc'); keyAt = Date.now(); const N = ['hon?', 'it’s just a comment', 'your mom’s here with me. she says hi']; let n = 0;
      await new Promise((r) => {
        ui.typeCm = { id: 'hm_new', n: 0, full: 'he probably just moved away', done: r }; waits.add(r); E.changed();
        const see1 = () => { const c = document.querySelector('.cm-w.on'); if (c) c.scrollIntoView({ block: 'center' }); }; setTimeout(see1, 80);
        const iv = setInterval(() => { if (!ui.typeCm) return clearInterval(iv); if (Date.now() - keyAt > 13000 && n < N.length) { keyAt = Date.now(); msg(G, 'gwen', N[n]); UI().toast('gh', 'Gwen Marsh', N[n++], 'msg', ''); GH.sfx.msg(); } }, 1000);
      });
      ui.typeCm = null; document.getElementById('root').classList.remove('tyc');
    }
    const P = A.POST.hm_new; P.cm = P.cm.filter((x) => x[0][0] === '~'); P.cm.push(['sam', 'he probably just moved away', '2018-08-05 21:14']); hold(true); E.changed(); hush(200); await w(3200);
    for (const [who, ms] of [['Gwen Marsh', 1300], ['Richard Voss', 1000], ['Hank Dorsey', 1000], ['Sheriff Roy Abbott', 1400], ['Diane Hale', 5200], ['Juni Hale', 4800]]) { UI().toast('gh', who, 'liked your comment.', 'msg', 'post/hm_new'); GH.sfx.notify(); await w(ms); }
    P.cm.push(['lucia', 'Sam.', '2018-08-05 21:15']); E.changed(); GH.sfx.msg(); await w(6400);
    hold(false); black(DARK); await w(3000); P.cm = P.cm.filter((x) => x[0][0] === '~');
  };

  /* eight, and then the door */
  async function door() {
    const o = black(DARK); hush(400); await w(1700); snd.fx('knock8', 1.1); await w(4400); line(o, 'Eight.'); await w(1500); await pick(o, ['Open the door']); line(o, ''); snd.fx('chair', 0.7, { rate: 0.6 });
    o.classList.add('dawn'); snd.bed('place', 'a_city', 0.7, 2500); await w(2600);
  }

  GH.OT = {
    get busy() { return busy > 0; }, clean, leave, offer, typeKey, typeDone,
    async run(n) { if (ev[n]) { off = false; await ev[n](); } },
    async end(en) {
      if (quick()) return en.id;
      off = false; busy++; told = 1;
      closeTalk('momA'); closeTalk('momF'); closeTalk('momB'); WALL().down(); leave();
      const b = document.createElement('button'); b.id = 'osk'; b.textContent = 'Skip'; b.onclick = () => { off = true; [...waits].forEach((f) => f()); }; document.body.appendChild(b);
      let id = en.id;
      try { const r = await end[en.id](en.c); if (r === 'door') { id = 'baby'; en.c.door = 1; } } catch (e) { console.error(e); }
      b.remove(); hold(false); leave(); ui.ask = null; ui.only = 0; snd.stopClip(); snd.bed('place', null, 0, 300); busy--; off = false;
      return id;
    },
    door,
  };
})();
