/* Sam's wall. You look up from the monitor; everything you've found is printed and taped there.
   Drag string from a question to the things that answer it. */
(function () {
  const GH = window.GH, E = GH.E, W = GH.W, S = GH.S, A = GH.A, art = GH.art, snd = GH.snd;
  const BW = 3050, BH = 1500;
  const esc = art.esc, st = () => E.st;
  const $ = (s, r = document) => r.querySelector(s);
  const wall = () => (st().wall = st().wall || { links: {}, pins: {}, isNew: {}, done: {} });
  const V = { x: BW / 2, y: BH / 2, z: 0.45 };
  const U = { on: false, arm: null, drag: null, look: null, busy: false, extra: {} };
  const quick = () => E.speed && E.speed < 0.5;
  const pause = (ms) => new Promise((r) => setTimeout(r, quick() ? 1 : ms));
  const has = (c) => E.cond(c.if) || (c.or && E.cond(c.or));
  const qs = () => E.dedVisible();
  const open = () => qs().filter((d) => !st().solved[d.id]);
  const cardIds = () => Object.keys(W.cards).filter((k) => wall().pins[k]);
  const el = () => $('#wv');

  /* ---------- printing ---------- */
  let printT = 0, heardPrint = -1e9;
  /* the printer is only worth hearing when it's something you need, and not over and over */
  const useful = (ids) => open().some((d) => W.ask[d.id].need.some((k) => ids.includes(k)));
  function printer(ids) {
    const n = performance.now();
    if (snd.clipState() || n - heardPrint < 150000 || !useful(ids)) return;
    heardPrint = n;
    const h = snd.fx('print', 0.22, { fade: 200 }); if (h) setTimeout(() => h.stop(700), 1300);
  }
  function collect(quiet) {
    const w = wall(), add = Object.keys(W.cards).filter((k) => !w.pins[k] && has(W.cards[k]));
    if (!add.length) return;
    add.forEach((k) => { w.pins[k] = 1; w.isNew[k] = 1; });
    if (quiet || !st().started) return;
    clearTimeout(printT);
    printT = setTimeout(() => { printer(add); if (!U.on && GH.UI.printed) GH.UI.printed(add); if (U.on) draw(); }, 700);
  }
  const news = () => Object.keys(wall().isNew).length + open().filter((d) => !wall().isNew['q:' + d.id] && !wall().done['s:' + d.id]).length;

  /* ---------- markup ---------- */
  const tape = (n) => `<i class="tp" style="--t:${((art.hash(n) % 17) - 8).toFixed(0)}deg;--tx:${(art.hash(n + 'x') % 24) - 12}px"></i>`;
  function cardHtml(k) {
    const c = W.cards[k], photo = c.img && !c.img.startsWith('doc:');
    const body = c.html ? c.html : A.media(c.img);
    return `<div class="kc ${photo ? 'ph1' : c.img ? 'dc' : 'pr1'}${wall().isNew[k] ? ' new' : ''}" data-card="${k}" style="left:${c.x}px;top:${c.y}px;width:${c.w}px;--r:${c.r}deg">${tape(k)}<div class="kc-b">${body}</div><span class="kc-c">${esc(c.cap || '')}</span></div>`;
  }
  function askHtml(d) {
    const q = W.ask[d.id], ok = st().solved[d.id];
    return `<div class="wq${ok ? ' ok' : ''}${q.order ? ' big' : ''}${U.arm === d.id ? ' arm' : ''}" data-q="${d.id}" style="left:${q.x}px;top:${q.y}px;--r:${(art.hash(d.id) % 9) - 4}deg"><i class="pin"></i><p>${esc(q.q)}</p>${ok ? `<div class="wa">${esc(q.a)}</div>` : ''}</div>`;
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
    $('.wv-c', e).innerHTML = cardIds().map(cardHtml).join('') + qs().map(askHtml).join('');
    strings();
    hint();
  }
  function hint(t) {
    const h = $('.wv-h'), o = open()[0];
    if (!h) return;
    const n = o ? W.ask[o.id].need.length - (wall().links[o.id] || []).length : 0;
    h.textContent = t != null ? t : !o ? '' : U.arm ? 'Now click what answers it.' : Object.keys(st().solved).length < 2 ? `Drag string from the question to ${n === 1 ? 'one more thing' : ['', 'one thing', 'two things', 'three things'][n] || n + ' things'} that answer it. Click anything to look closer.` : '';
  }

  /* ---------- string ---------- */
  const box = (sel) => { const n = $(sel); if (!n) return null; return { x: n.offsetLeft + n.offsetWidth / 2, y: n.offsetTop + 12 }; };
  const pinOf = (id) => box(id.startsWith('d_') ? `.wq[data-q="${id}"]` : `.kc[data-card="${id}"]`);
  function path(a, b, sag) { const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 + sag; return `M${a.x} ${a.y}Q${mx} ${my + sag} ${b.x} ${b.y}`; }
  const slack = (a, b) => 14 + Math.min(70, Math.hypot(a.x - b.x, a.y - b.y) * 0.1);
  const yarn = (d, cls = '') => `<g class="yn ${cls}"><path class="y0" d="${d}"/><path class="y1" d="${d}"/><path class="y2" d="${d}"/></g>`;
  function segs(id) {
    const q = W.ask[id], L = wall().links[id] || [];
    if (!q.order) return L.map((k) => [id, k]);
    return L.map((k, i) => [i ? L[i - 1] : id, k]);
  }
  function strings() {
    const s = $('.ws.top');
    if (!s) return;
    let h = '';
    qs().forEach((d) => {
      const ok = st().solved[d.id];
      if (ok && !(wall().links[d.id] || []).length) wall().links[d.id] = W.ask[d.id].need.slice();
      segs(d.id).forEach(([f, t]) => {
        const a = pinOf(f), b = pinOf(t);
        if (!a || !b) return;
        const k = d.id + '|' + t, x = U.extra[k];
        h += yarn(path(a, b, x != null ? x : ok ? 2 : slack(a, b)), ok ? 'ok' : '') + `<circle class="wpn" cx="${b.x}" cy="${b.y}" r="7"/>`;
      });
    });
    if (U.drag && U.drag.kind === 'string') { const a = pinOf(U.drag.from), b = U.drag.p; if (a) h += yarn(path(a, b, slack(a, b) * 0.8 + U.drag.wob), 'live') + `<circle class="wpn" cx="${b.x}" cy="${b.y}" r="7"/>`; }
    s.innerHTML = h;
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
  function drop(id, keys) {
    const s = $('.ws.top'), P = segs(id).filter(([, t]) => keys.includes(t)).map(([f, t]) => [pinOf(f), pinOf(t)]).filter((x) => x[0] && x[1]);
    wall().links[id] = (wall().links[id] || []).filter((k) => !keys.includes(k));
    strings();
    if (quick() || !s) return;
    P.forEach(([a, b]) => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = yarn(path(a, b, slack(a, b))); s.appendChild(g);
      const t0 = performance.now();
      const f = () => { const t = (performance.now() - t0) / 600; if (t >= 1) return g.remove(); const y = b.y + t * t * 700, x = b.x + (a.x - b.x) * t * 0.5; g.querySelectorAll('path').forEach((p) => p.setAttribute('d', path(a, { x, y }, slack(a, b) * (1 - t)))); g.style.opacity = 1 - t * t; requestAnimationFrame(f); };
      f();
    });
  }

  /* ---------- tying and answers ---------- */
  function tie(id, k) {
    if (U.busy || st().solved[id]) return;
    const q = W.ask[id], L = (wall().links[id] = wall().links[id] || []);
    if (L.includes(k)) { drop(id, q.order ? L.slice(L.indexOf(k)) : [k]); snd.fx('paper', 0.4); E.save(); return; }
    if (L.length >= q.need.length) return;
    L.push(k);
    snd.fx('twang', 0.9, { rate: 0.9 + Math.random() * 0.25 });
    const a = pinOf(q.order && L.length > 1 ? L[L.length - 2] : id), b = pinOf(k);
    if (a && b) settle(id + '|' + k, slack(a, b) * 1.7, slack(a, b));
    E.save(); hint();
    if (L.length === q.need.length) { U.arm = null; return check(id); }
  }
  async function check(id) {
    U.busy = true;
    const q = W.ask[id], L = wall().links[id];
    await pause(850);
    const right = q.order ? q.need.every((k, i) => L[i] === k) : q.need.every((k) => L.includes(k));
    if (!right) {
      const n = (st().tries[id] = (st().tries[id] || 0) + 1);
      let bad = q.order ? L.slice(L.findIndex((k, i) => k !== q.need[i])) : L.filter((k) => !q.need.includes(k));
      const good = L.length - bad.length;
      if (!q.order && n < 2) bad = L.slice();
      snd.fx('paper', 0.7); drop(id, bad);
      GH.UI.think(q.order ? 'No. That’s not the order.' : n === 1 ? 'No. That doesn’t hold together.' : good ? (good === 1 ? 'One of those belongs. The rest is guessing.' : 'Part of that’s right.') : 'No.');
      U.busy = false; hint(); E.changed();
      return;
    }
    await solve(id);
    U.busy = false;
  }
  async function solve(id) {
    const q = W.ask[id], d = S.ded.find((x) => x.id === id), big = id === 'd_alive' || id === 'd_final';
    hint('');
    frame([id, ...q.need], 900);
    el().classList.add('foc');
    await pause(950);
    for (const k of wall().links[id]) { const a = pinOf(id), b = pinOf(k); snd.fx('twang', 1, { rate: 1.15 }); settle(id + '|' + k, a && b ? slack(a, b) : 30, 2, 520, 16); await pause(230); }
    snd.fx('hit', big ? 1.1 : 0.8);
    await pause(big ? 700 : 300);
    const n = $(`.wq[data-q="${id}"]`);
    if (n) {
      n.classList.add('ok');
      const w = document.createElement('div'); w.className = 'wa'; n.appendChild(w);
      snd.fx('marker', 0.8);
      for (let i = 1; i <= q.a.length; i++) { w.textContent = q.a.slice(0, i); await pause(big ? 60 : 42); }
    }
    await pause(big ? 1600 : 900);
    el().classList.remove('foc');
    wall().done['s:' + id] = 1;
    E.solve(id, d.b.map((b) => b[1]));
    draw();
  }

  /* ---------- camera ---------- */
  function cam(ms) {
    const b = $('.wv-b'); if (!b) return;
    const vw = innerWidth, vh = innerHeight - 70, min = Math.max(vw / BW, vh / BH) * 0.92;
    V.z = Math.max(min, Math.min(1.7, V.z));
    const hw = vw / 2 / V.z, hh = vh / 2 / V.z, cl = (v, h, m) => (h * 2 >= m ? m / 2 : Math.max(h - 60, Math.min(m - h + 60, v)));
    V.x = cl(V.x, hw, BW); V.y = cl(V.y, hh, BH);
    b.style.transition = ms ? `transform ${ms}ms cubic-bezier(0.3, 0.7, 0.2, 1)` : 'none';
    b.style.transform = `translate(${vw / 2}px, ${vh / 2}px) scale(${V.z}) translate(${-V.x}px, ${-V.y}px)`;
  }
  function frame(ids, ms = 0) {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    ids.forEach((id) => { const n = $(id.startsWith('d_') ? `.wq[data-q="${id}"]` : `.kc[data-card="${id}"]`); if (!n) return; x0 = Math.min(x0, n.offsetLeft); y0 = Math.min(y0, n.offsetTop); x1 = Math.max(x1, n.offsetLeft + n.offsetWidth); y1 = Math.max(y1, n.offsetTop + n.offsetHeight); });
    if (x1 < 0) { V.x = BW / 2; V.y = BH / 2; V.z = 0.1; return cam(ms); }
    V.x = (x0 + x1) / 2; V.y = (y0 + y1) / 2; V.z = Math.min(innerWidth / (x1 - x0 + 170), (innerHeight - 90) / (y1 - y0 + 150), 1.15); cam(ms);
  }
  const toBoard = (e) => { const r = $('.wv-b').getBoundingClientRect(); return { x: (e.clientX - r.left) / V.z, y: (e.clientY - r.top) / V.z }; };
  const under = (e, sel) => { const n = document.elementsFromPoint(e.clientX, e.clientY).map((x) => x.closest && x.closest(sel)).find(Boolean); return n || null; };

  /* ---------- looking closely ---------- */
  function look(k) {
    const c = W.cards[k], L = $('.wl'), o = open(), can = o.length && !U.busy;
    U.look = k;
    delete wall().isNew[k];
    const doc = c.img && c.img.startsWith('doc:');
    L.innerHTML = `<div class="wl-c ${c.html ? 'pr1' : doc ? 'dc' : 'ph1'}"><div class="kc-b">${c.html || A.media(c.img)}</div><span class="kc-c">${esc(c.cap || '')}</span></div><div class="wl-a">${can ? o.map((d) => `<button data-wt="${d.id}|${k}">${(wall().links[d.id] || []).includes(k) ? 'Take the string off' : 'Tie string to'} <b>“${esc(W.ask[d.id].q)}”</b></button>`).join('') : ''}${c.img ? `<button data-wo="${c.img}">Open on the computer</button>` : ''}<button data-wx="1">Put it back</button></div>`;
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
      const q = ev.target.closest('.wq'), c = ev.target.closest('.kc');
      const p0 = { cx: ev.clientX, cy: ev.clientY, vx: V.x, vy: V.y, m: 0 };
      if (q && !st().solved[q.dataset.q] && !U.busy) { const o = W.ask[q.dataset.q], L = wall().links[q.dataset.q] || []; U.drag = { ...p0, kind: 'string', q: q.dataset.q, from: o.order && L.length ? L[L.length - 1] : q.dataset.q, p: toBoard(ev), wob: 0 }; }
      else U.drag = { ...p0, kind: 'pan', card: c && c.dataset.card };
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
        const c = under(ev, '.kc'); e.querySelectorAll('.kc.hot').forEach((n) => n !== c && n.classList.remove('hot')); if (c) c.classList.add('hot');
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
        if (c) tie(D.q, c.dataset.card);
        else if (!D.m) { U.arm = U.arm === D.q ? null : D.q; draw(); }
        return;
      }
      if (D.m) return;
      if (D.card) { if (U.arm) tie(U.arm, D.card); else look(D.card); }
      else if (U.arm) { U.arm = null; draw(); }
    };
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', (ev) => { pts.delete(ev.pointerId); U.drag = null; strings(); });
    e.addEventListener('wheel', (ev) => { if (ev.target.closest('.wl')) return; ev.preventDefault(); const p = toBoard(ev), f = ev.deltaY < 0 ? 1.13 : 1 / 1.13, z0 = V.z; V.z *= f; cam(); const k = 1 - z0 / V.z; V.x += (p.x - V.x) * k; V.y += (p.y - V.y) * k; cam(); }, { passive: false });
    e.addEventListener('click', (ev) => {
      const t = ev.target.closest('button');
      if (ev.target.classList.contains('wl')) return unlook();
      if (!t) return;
      if (t.dataset.wx) return unlook();
      if (t.dataset.wt) { const [q, k] = t.dataset.wt.split('|'); unlook(); return tie(q, k); }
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
    const o = open()[0], w = wall();
    const e = el(); e.classList.add('vis');
    $('#root').classList.add('up');
    snd.fx('chair', 0.4); snd.place(null);
    const nw = Object.keys(w.isNew);
    if (o) frame([o.id, ...W.ask[o.id].need.filter((k) => w.pins[k])]); else frame(cardIds().slice(-4));
    const z = V.z; V.z = z * 0.8; cam(); V.z = Math.max(z * (o ? 0.82 : 0.9), 0.1); requestAnimationFrame(() => cam(1100));
    if (useful(nw)) setTimeout(() => U.on && snd.fx('tape', 0.16), 700);
    setTimeout(() => { w.isNew = {}; open().forEach((d) => (w.done['s:' + d.id] = 1)); E.changed(); }, 2600);
    if (!st().f.wall_seen) { E.set('wall_seen'); setTimeout(() => GH.UI.think('Okay. Start with what I know.'), quick() ? 1 : 1400); }
    E.changed();
  }
  function down() {
    if (!U.on) return;
    U.on = false; U.arm = null; U.drag = null; unlook();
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
    frame(['d_alive']); V.z = Math.min(V.z, 0.95); cam(0);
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
  GH.WALL = { tour, up, down, draw, collect, news, tie, look, frame, get on() { return U.on; }, get busy() { return U.busy; }, view: V, open };
})();
