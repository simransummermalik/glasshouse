/* Sam's wall. You look up from the monitor; everything you've found is printed and taped there.
   Pull string from anything to anything. If the two belong together, it holds. Nobody tells you which. */
(function () {
  const GH = window.GH, E = GH.E, W = GH.W, S = GH.S, A = GH.A, art = GH.art, snd = GH.snd;
  const BW = 3420, BH = 1560;
  const esc = art.esc, st = () => E.st;
  const $ = (s, r = document) => r.querySelector(s);
  const wall = () => (st().wall = st().wall || { links: [], pins: {}, isNew: {}, miss: 0 });
  const V = { x: BW / 2, y: BH / 2, z: 0.45 };
  const U = { on: false, arm: null, drag: null, look: null, busy: false, extra: {}, temp: null };
  const quick = () => E.speed && E.speed < 0.5;
  const pause = (ms) => new Promise((r) => setTimeout(r, quick() ? 1 : ms));
  const has = (c) => E.cond(c.if) || (c.or && E.cond(c.or));
  const el = () => $('#wv');
  /* messages you printed yourself hang in a row at the bottom right */
  const SLOT = [[2230, 1235], [2470, 1255], [2710, 1235], [2950, 1258], [3190, 1236], [2350, 1385], [2590, 1400], [2830, 1386], [3070, 1402]];
  function card(k) {
    if (W.cards[k]) return W.cards[k];
    const s = (st().prints || []).find((x) => x.id === k);
    if (!s) return null;
    const [x, y] = SLOT[s.n % SLOT.length];
    return { x, y, w: 205, r: (art.hash(k) % 7) - 3, slip: 1, cap: E.fmtClock(s.t), html: `<div class="pp"><div class="pp-t">glasshouse.app/messages</div><b>${esc(s.who)}</b><p>${esc(s.x)}</p></div>` };
  }
  const cardIds = () => [...Object.keys(W.cards), ...(st().prints || []).map((s) => s.id)].filter((k) => wall().pins[k]);

  /* ---------- what belongs together ---------- */
  const TIE = Object.entries(W.ties).map(([id, t]) => { const need = t.need.map((n) => [].concat(n)); return { id, need, all: new Set([...need.flat(), ...(t.more || [])]), tag: t.tag || {}, big: t.big }; });
  const both = (a, b) => TIE.filter((t) => t.all.has(a) && t.all.has(b));
  const isTied = (a, b) => wall().links.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  const tagOf = (a, b) => { for (const t of both(a, b)) { const x = t.tag[a + '|' + b] || t.tag[b + '|' + a]; if (x) return x; } return ''; };
  /* everything it takes, hanging from one string */
  function whole(t) {
    const L = wall().links.filter(([a, b]) => t.all.has(a) && t.all.has(b)), left = new Set(L.flat());
    while (left.size) {
      const g = new Set([left.values().next().value]); let n = 0;
      while (n !== g.size) { n = g.size; L.forEach(([a, b]) => { if (g.has(a) || g.has(b)) { g.add(a); g.add(b); } }); }
      if (t.need.every((alt) => alt.some((k) => g.has(k)))) return [...g];
      g.forEach((k) => left.delete(k));
    }
    return null;
  }

  /* ---------- printing ---------- */
  let printT = 0, heardPrint = -1e9;
  /* the printer is only worth hearing now and then */
  function printer(ids) {
    const n = performance.now();
    if (snd.clipState() || n - heardPrint < 150000) return;
    heardPrint = n;
    const h = snd.fx('print', 0.22, { fade: 200 }); if (h) setTimeout(() => h.stop(700), 1300);
  }
  function collect(quiet) {
    const w = wall(), add = Object.keys(W.cards).filter((k) => !w.pins[k] && has(W.cards[k]));
    if (!add.length) return;
    add.forEach((k) => { w.pins[k] = 1; w.isNew[k] = 1; });
    if (quiet || !st().started) return;
    clearTimeout(printT);
    printT = setTimeout(() => { const loud = add.filter((k) => !W.cards[k].quiet); if (!loud.length) return; printer(loud); if (!U.on && GH.UI.printed) GH.UI.printed(loud); if (U.on) draw(); }, 700);
  }
  /* a message, printed before it can be taken back */
  function slip(th, m, who) {
    if (m.k) { if (E.has('pr_' + m.k)) return; E.set('pr_' + m.k); if (W.slipEv[m.k]) E.addEv(W.slipEv[m.k]); collect(true); GH.UI.printed([m.k]); return snd.fx('print', 0.22, { fade: 200 }); }
    const P = (st().prints = st().prints || []);
    if (P.some((x) => x.x === m.x && x.th === th)) return;
    const n = P.length ? P[P.length - 1].n + 1 : 0, s = { id: 'p_' + n, n, th, who, x: m.x, t: m.t };
    P.push(s); if (P.length > SLOT.length) toss(P[0].id);
    wall().pins[s.id] = 1; wall().isNew[s.id] = 1;
    GH.UI.printed([s.id]); snd.fx('print', 0.22, { fade: 200 }); E.changed();
  }
  function toss(k) { st().prints = (st().prints || []).filter((x) => x.id !== k); delete wall().pins[k]; delete wall().isNew[k]; wall().links = wall().links.filter((l) => !l.includes(k)); E.changed(); }
  const news = () => Object.keys(wall().isNew).filter((k) => wall().pins[k]).length;

  /* ---------- markup ---------- */
  const tape = (n) => `<i class="tp" style="--t:${((art.hash(n) % 17) - 8).toFixed(0)}deg;--tx:${(art.hash(n + 'x') % 24) - 12}px"></i>`;
  function cardHtml(k) {
    const c = card(k), photo = c.img && !c.img.startsWith('doc:');
    const body = c.html ? c.html : A.media(c.img);
    return `<div class="kc ${photo ? 'ph1' : c.img ? 'dc' : 'pr1'}${wall().isNew[k] ? ' new' : ''}${U.arm === k ? ' arm' : ''}" data-card="${k}" style="left:${c.x}px;top:${c.y}px;width:${c.w}px;--r:${c.r}deg">${tape(k)}<div class="kc-b">${body}</div><span class="kc-c">${esc(c.cap || '')}</span></div>`;
  }
  function build() {
    let e = el();
    if (!e) {
      e = document.createElement('div');
      e.id = 'wv';
      $('#root').insertBefore(e, $('#root').firstChild);
      e.innerHTML = `<div class="wv-b"><svg class="ws" viewBox="0 0 ${BW} ${BH}" width="${BW}" height="${BH}"></svg><div class="wv-c"></div><svg class="ws top" viewBox="0 0 ${BW} ${BH}" width="${BW}" height="${BH}"></svg></div><div class="wv-l"></div><div class="wv-h"></div><button class="wv-d" aria-label="Back to the screen">Back to the screen</button><div class="wv-z"><button data-wz="1.3" aria-label="Zoom in">+</button><button data-wz="0.77" aria-label="Zoom out">−</button></div><div class="wl" hidden></div>`;
      bind(e);
    }
    return e;
  }
  function draw() {
    const e = build();
    $('.wv-c', e).innerHTML = cardIds().map(cardHtml).join('');
    strings();
    hint();
  }
  function hint(t) {
    const h = $('.wv-h'); if (!h) return;
    const n = cardIds().length, w = wall(), o = E.currentObj();
    h.textContent = t != null ? t : U.arm ? 'Now click what it belongs with.' : !w.links.length && n > 1 ? (w.miss > 2 ? 'If two things belong together, the string holds. If they don’t, it falls off. That’s all it does.' : 'Drag from one thing to another to tie string between them. Click anything to look closer.') : o && o.up ? E.wallText(o) + '.' : '';
  }

  /* ---------- string ---------- */
  const box = (sel) => { const n = $(sel); if (!n) return null; return { x: n.offsetLeft + n.offsetWidth / 2, y: n.offsetTop + 12 }; };
  const pinOf = (id) => box(`.kc[data-card="${id}"]`);
  function path(a, b, sag) { const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 + sag; return `M${a.x} ${a.y}Q${mx} ${my + sag} ${b.x} ${b.y}`; }
  const slack = (a, b) => 14 + Math.min(70, Math.hypot(a.x - b.x, a.y - b.y) * 0.1);
  const yarn = (d, cls = '') => `<g class="yn ${cls}"><path class="y0" d="${d}"/><path class="y1" d="${d}"/><path class="y2" d="${d}"/></g>`;
  const mid = (a, b, sag) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 + sag });
  const label = (t, a, b, sag) => { const m = mid(a, b, sag), w = t.length * 11 + 26, r = (art.hash(t) % 9) - 4; return `<g class="ytag" transform="translate(${m.x} ${m.y}) rotate(${r})"><rect x="${-w / 2}" y="-19" width="${w}" height="38"/><text text-anchor="middle" y="9">${esc(t)}</text></g>`; };
  function strings() {
    const s = $('.ws.top');
    if (!s) return;
    let h = '', tags = '';
    wall().links.forEach(([x, y]) => {
      const a = pinOf(x), b = pinOf(y); if (!a || !b) return;
      const e = U.extra[x + '|' + y], sag = e != null ? e : 3, t = tagOf(x, y);
      h += yarn(path(a, b, sag), 'ok') + `<circle class="wpn" cx="${a.x}" cy="${a.y}" r="7"/><circle class="wpn" cx="${b.x}" cy="${b.y}" r="7"/>`;
      if (t && U.fresh !== x + '|' + y) tags += label(t, a, b, sag);
    });
    if (U.temp) { const a = pinOf(U.temp[0]), b = pinOf(U.temp[1]), e = U.extra.temp; if (a && b) h += yarn(path(a, b, e != null ? e : slack(a, b))) + `<circle class="wpn" cx="${a.x}" cy="${a.y}" r="7"/><circle class="wpn" cx="${b.x}" cy="${b.y}" r="7"/>`; }
    if (U.drag && U.drag.kind === 'string' && U.drag.m) { const a = pinOf(U.drag.from), b = U.drag.p; if (a) h += yarn(path(a, b, slack(a, b) * 0.8 + U.drag.wob), 'live') + `<circle class="wpn" cx="${a.x}" cy="${a.y}" r="7"/><circle class="wpn" cx="${b.x}" cy="${b.y}" r="7"/>`; }
    s.innerHTML = h + tags;
  }
  /* a string settling after it's been let go or pulled tight */
  function settle(key, from, to, ms = 700, wob = 26) {
    if (quick()) { delete U.extra[key]; return Promise.resolve(); }
    return new Promise((res) => {
      const t0 = performance.now();
      const step = () => {
        const t = (performance.now() - t0) / ms;
        if (t >= 1) { delete U.extra[key]; strings(); return res(); }
        U.extra[key] = to + (from - to) * Math.exp(-t * 6) + Math.sin(t * 34) * wob * Math.exp(-t * 5);
        strings(); requestAnimationFrame(step);
      };
      step();
    });
  }
  function fall(x, y) {
    const s = $('.ws.top'), a = pinOf(x), b = pinOf(y);
    strings();
    if (quick() || !s || !a || !b) return;
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = yarn(path(a, b, slack(a, b))); s.appendChild(g);
    const t0 = performance.now();
    const f = () => { const t = (performance.now() - t0) / 600; if (t >= 1) return g.remove(); if (!g.isConnected) s.appendChild(g); const y1 = b.y + t * t * 700, x1 = b.x + (a.x - b.x) * t * 0.5; g.querySelectorAll('path').forEach((p) => p.setAttribute('d', path(a, { x: x1, y: y1 }, slack(a, b) * (1 - t)))); g.style.opacity = 1 - t * t; requestAnimationFrame(f); };
    f();
  }

  /* ---------- tying ---------- */
  async function tie(x, y) {
    if (U.busy || x === y || isTied(x, y) || !card(x) || !card(y)) return;
    U.busy = true; U.arm = null; U.temp = [x, y];
    try {
      const a = pinOf(x), b = pinOf(y);
      snd.fx('twang', 0.9, { rate: 0.9 + Math.random() * 0.25 });
      if (a && b) settle('temp', slack(a, b) * 1.7, slack(a, b));
      await pause(820);
      const T = both(x, y);
      U.temp = null; delete U.extra.temp;
      if (!T.length) { wall().miss++; snd.fx('paper', 0.6); fall(x, y); hint('Those two don’t go together.'); clearTimeout(U.ht); U.ht = setTimeout(() => U.on && hint(), 2600); E.save(); return; }
      const key = x + '|' + y;
      wall().links.push([x, y]); U.fresh = key;
      snd.fx('twang', 1, { rate: 1.2 }); settle(key, a && b ? slack(a, b) : 30, 3, 520, 16);
      await pause(420); if (tagOf(x, y)) snd.fx('marker', 0.6);
      await pause(260); U.fresh = null; strings(); hint(); E.save();
      for (const t of T) { const g = !st().solved[t.id] && whole(t); if (g) await done(t, g); }
    } finally { U.busy = false; U.temp = null; U.fresh = null; draw(); E.changed(); }
  }
  /* no answer gets written up. the lamp dims, and you look at it. */
  async function done(t, g) {
    hint('');
    frame(g, 1000); el().classList.add('foc');
    await pause(1000);
    snd.fx('hit', t.big ? 1.1 : 0.7);
    if (t.big && GH.A.hush) GH.A.hush();
    await pause(t.big ? 3600 : 1300);
    el().classList.remove('foc');
    E.solve(t.id);
    /* Sam says it, down where the captions go */
    const pair = wall().links.filter(([a, b]) => g.includes(a) && g.includes(b) && t.all.has(a) && t.all.has(b)).map(([a, b]) => W.say2[a + '|' + b] || W.say2[b + '|' + a]).find(Boolean);
    (pair || W.say[t.id] || []).forEach((x) => GH.UI.think(x));
    await pause(200);
  }

  /* ---------- camera ---------- */
  function cam(ms) {
    const b = $('.wv-b'); if (!b) return;
    const vw = innerWidth, vh = innerHeight - 70, min = Math.max(vw / BW, vh / BH) * (U.fin ? (vw < 760 ? 0.62 : 0.8) : 0.92);
    V.z = Math.max(min, Math.min(1.7, V.z));
    const hw = vw / 2 / V.z, hh = vh / 2 / V.z, cl = (v, h, m) => (h * 2 >= m ? m / 2 : Math.max(h - 60, Math.min(m - h + 60, v)));
    V.x = cl(V.x, hw, BW); V.y = U.fin ? Math.max(0, Math.min(BH + 420, V.y)) : cl(V.y, hh, BH);
    b.style.transition = ms ? `transform ${ms}ms cubic-bezier(0.3, 0.7, 0.2, 1)` : 'none';
    b.style.transform = `translate(${vw / 2}px, ${vh / 2}px) scale(${V.z}) translate(${-V.x}px, ${-V.y}px)`;
  }
  function frame(ids, ms = 0) {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    ids.forEach((id) => { const n = $(`.kc[data-card="${id}"]`); if (!n) return; x0 = Math.min(x0, n.offsetLeft); y0 = Math.min(y0, n.offsetTop); x1 = Math.max(x1, n.offsetLeft + n.offsetWidth); y1 = Math.max(y1, n.offsetTop + n.offsetHeight); });
    if (x1 < 0) { V.x = BW / 2; V.y = BH / 2; V.z = 0.1; return cam(ms); }
    V.x = (x0 + x1) / 2; V.y = (y0 + y1) / 2; V.z = Math.min(innerWidth / (x1 - x0 + 170), (innerHeight - 90) / (y1 - y0 + 150), 1.15); cam(ms);
  }
  const toBoard = (e) => { const r = $('.wv-b').getBoundingClientRect(); return { x: (e.clientX - r.left) / V.z, y: (e.clientY - r.top) / V.z }; };
  const under = (e, sel) => { const n = document.elementsFromPoint(e.clientX, e.clientY).map((x) => x.closest && x.closest(sel)).find(Boolean); return n || null; };

  /* ---------- looking closely ---------- */
  function look(k) {
    const c = card(k), L = $('.wl');
    if (!c) return;
    U.look = k;
    delete wall().isNew[k];
    const doc = c.img && c.img.startsWith('doc:');
    L.innerHTML = `<div class="wl-c ${c.html ? 'pr1' : doc ? 'dc' : 'ph1'}"><div class="kc-b">${c.html || A.media(c.img)}</div><span class="kc-c">${esc(c.cap || '')}</span></div><div class="wl-a">${U.fin ? '' : `<button data-wa="${k}">Tie string from this</button>`}${c.img && !U.fin ? `<button data-wo="${c.img}">Open on the computer</button>` : ''}${c.slip && !U.fin ? `<button data-wd="${k}">Throw it away</button>` : ''}<button data-wx="1">Put it back</button></div>`;
    L.hidden = false;
    snd.fx('paper', 0.35);
    if (c.img && !doc) snd.place(c.img, 0.8);
  }
  function unlook() { const L = $('.wl'); if (L) { L.hidden = true; L.innerHTML = ''; } U.look = null; snd.place(null); }

  function bind(e) {
    const pts = new Map(); let pinch = 0;
    e.addEventListener('pointerdown', (ev) => {
      if (ev.button > 0 || ev.target.closest('.wl, .wv-d, .wv-z')) return;
      pts.set(ev.pointerId, ev);
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); U.drag = null; return; }
      const c = ev.target.closest('.kc');
      const p0 = { cx: ev.clientX, cy: ev.clientY, vx: V.x, vy: V.y, m: 0 };
      if (c && U.fin) U.drag = { ...p0, kind: 'pan', look: c.dataset.card };
      else if (c && !U.busy) U.drag = { ...p0, kind: 'string', from: c.dataset.card, p: toBoard(ev), wob: 0 };
      else U.drag = { ...p0, kind: 'pan' };
      ev.preventDefault();
    });
    window.addEventListener('pointermove', (ev) => {
      if (!U.on) return;
      if (pts.has(ev.pointerId)) pts.set(ev.pointerId, ev);
      if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (pinch) { V.z *= d / pinch; cam(); } pinch = d; return; }
      const D = U.drag; if (!D) return;
      const dx = ev.clientX - D.cx, dy = ev.clientY - D.cy;
      if (Math.hypot(dx, dy) > 6) D.m = 1;
      if (!D.m) return;
      if (D.kind === 'pan') { V.x = D.vx - dx / V.z; V.y = D.vy - dy / V.z; cam(); e.classList.add('grab'); }
      else {
        D.wob = D.wob * 0.7 + (ev.movementY || 0) * 0.5; D.p = toBoard(ev); strings();
        const c = under(ev, '.kc'); e.querySelectorAll('.kc.hot').forEach((n) => n !== c && n.classList.remove('hot')); if (c && c.dataset.card !== D.from) c.classList.add('hot');
      }
    });
    const up = (ev) => {
      pts.delete(ev.pointerId); pinch = 0;
      const D = U.drag; U.drag = null; e.classList.remove('grab');
      if (!D || !U.on) return;
      e.querySelectorAll('.kc.hot').forEach((n) => n.classList.remove('hot'));
      if (D.kind === 'string') {
        const c = D.m && under(ev, '.kc');
        strings();
        if (c && c.dataset.card !== D.from) tie(D.from, c.dataset.card);
        else if (!D.m) { if (U.arm && U.arm !== D.from) tie(U.arm, D.from); else if (U.arm) { U.arm = null; draw(); } else look(D.from); }
        return;
      }
      if (!D.m && D.look && card(D.look)) return look(D.look);
      if (!D.m && U.arm) { U.arm = null; draw(); }
    };
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', (ev) => { pts.delete(ev.pointerId); U.drag = null; strings(); });
    e.addEventListener('wheel', (ev) => { if (ev.target.closest('.wl')) return; ev.preventDefault(); const p = toBoard(ev), f = ev.deltaY < 0 ? 1.13 : 1 / 1.13, z0 = V.z; V.z *= f; cam(); const k = 1 - z0 / V.z; V.x += (p.x - V.x) * k; V.y += (p.y - V.y) * k; cam(); }, { passive: false });
    e.addEventListener('click', (ev) => {
      const t = ev.target.closest('button');
      if (ev.target.classList.contains('wl')) return unlook();
      if (!t) return;
      if (t.dataset.wx) return unlook();
      if (t.dataset.wa) { const k = t.dataset.wa; unlook(); U.arm = k; return draw(); }
      if (t.dataset.wd) { const k = t.dataset.wd; unlook(); toss(k); snd.fx('paper', 0.5); return draw(); }
      if (t.dataset.wo) { const im = t.dataset.wo; unlook(); return GH.UI.open('photos', im); }
      if (t.dataset.wz) { V.z *= +t.dataset.wz; return cam(250); }
      if (t.classList.contains('wv-d')) down();
    });
    window.addEventListener('resize', () => U.on && cam());
  }

  /* ---------- looking up and back down ---------- */
  function up() {
    if (U.on) return;
    U.on = true;
    collect(true); draw();
    const w = wall(), e = el(); e.classList.add('vis');
    $('#root').classList.add('up');
    snd.fx('chair', 0.4); snd.place(null);
    const nw = Object.keys(w.isNew).filter((k) => w.pins[k]);
    if (w.isNew.k_me) frame(['k_me']); else if (cardIds().length < 9) frame(cardIds()); else if (nw.length && nw.length < 5) frame(nw); else frame([]);
    const z = V.z; V.z = z * 0.8; cam(); V.z = Math.max(z * 0.86, 0.1); requestAnimationFrame(() => cam(1100));
    if (nw.length && Math.random() < 0.4) setTimeout(() => U.on && snd.fx('tape', 0.14), 700);
    setTimeout(() => { w.isNew = {}; E.changed(); }, 2600);
    E.set('wall_seen');
    E.changed();
  }
  function down() {
    if (!U.on) return;
    U.on = false; U.arm = null; U.drag = null; U.temp = null; unlook();
    $('#root').classList.remove('up');
    snd.fx('chair', 0.25, { rate: 1.15 });
    setTimeout(() => { if (!U.on && el()) el().classList.remove('vis'); }, 950);
    E.changed();
  }
  /* the whole year in one slow look, from the newest note back to the quarry notice */
  async function tour(c) {
    if (U.on) return;
    U.on = true; collect(true); draw();
    const e = el(), b = $('.wv-b');
    e.classList.add('vis', 'tour'); $('#root').classList.add('up');
    snd.fx('chair', 0.9); snd.place(null);
    frame(cardIds().filter((k) => k === 'k_luna' || k === 'k_reset')); V.z = Math.min(V.z, 0.95); cam(0);
    await c.wait(3200);
    const q = $('.kc[data-card="k_quarry"]') || $('.kc');
    if (q && !c.off) {
      V.x = q.offsetLeft + q.offsetWidth / 2; V.y = q.offsetTop + q.offsetHeight / 2; V.z = innerWidth < 700 ? 1 : 1.25; cam(8600);
      b.style.transitionTimingFunction = 'cubic-bezier(0.42, 0, 0.28, 1)';
    }
    await c.wait(8900); c.say('They pour at seven.'); await c.wait(3800);
    c.say(''); e.classList.remove('tour'); down();
    await c.wait(700);
  }
  /* It's over. The lamp comes up on whatever's left of the wall, and you step back from it. */
  const HERS = ['k_girls', 'k_her', 'k_miss', 'k_post', 'k_sched', 'k_tyler', 'k_meta', 'k_vm', 'k_sess', 'k_kiss', 'k_reset', 'k_luna', 'k_night', 'k_north', 'k_text', 'k_wheel', 'k_bikead'];
  function finale(en) {
    const root = $('#root');
    U.on = true; U.fin = en.id; U.arm = U.drag = null; collect(true); draw(); unlook(); hint('');
    const e = el(); e.className = 'vis fin fin-' + en.id; root.classList.remove('up'); root.classList.add('fin');
    const B = $('.wv-c', e), strip = (k) => { const c = card(k), n = $(`.kc[data-card="${k}"]`); if (!n || !c) return; n.className = 'kc off'; n.style.height = n.offsetHeight + 'px'; n.innerHTML = tape(k); };
    if (en.id === 'still') { const L = wall().links; HERS.forEach(strip); wall().links = L.filter((l) => !l.some((k) => HERS.includes(k))); strings(); wall().links = L; }
    if (en.id === 'home') { B.innerHTML = `<div class="fr" style="left:${BW / 2 - 190}px;top:${BH / 2 - 330}px">${A.media('ju_come')}</div>`; $('.ws.top').innerHTML = ''; }
    const near = { daylight: ['k_luna', 'k_miss'], firstlight: ['k_dock', 'k_night'], wildfire: ['k_party', 'k_sorry'], still: ['k_quarry', 'k_page9'], baby: ['k_her', 'k_miss'] }[en.id];
    const one = near && near.find((k) => $(`.kc[data-card="${k}"]:not(.off)`));
    if (one) { frame([one]); V.z = Math.min(V.z, 1.15); } else { V.x = BW / 2; V.y = BH / 2 - 140; V.z = 1.1; }
    cam(0);
    const back = () => { if (U.fin !== en.id) return; const vh = innerHeight - 70, z = Math.max(innerWidth / BW, vh / BH) * (innerWidth < 760 ? 0.62 : 0.8); V.x = BW / 2; V.y = en.id === 'home' ? BH / 2 + 60 : vh / 2 / z + 8; V.z = z; const b = $('.wv-b'); cam(quick() ? 0 : 15000); b.style.transitionTimingFunction = 'cubic-bezier(0.35, 0, 0.2, 1)'; };
    if (quick()) back(); else setTimeout(back, 2600);
  }
  function unfinale() { if (!U.fin) return; U.fin = null; U.on = false; const e = el(); if (e) e.className = ''; $('#root').classList.remove('fin'); unlook(); }

  GH.WALL = { finale, unfinale, tour, up, down, draw, collect, news, tie, look, frame, slip, card, get on() { return U.on; }, get busy() { return U.busy; }, view: V };
})();
