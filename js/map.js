/* The Maps tab: a drawn map and an aerial one, on one canvas.
   Everything is in map units (1 unit is about 2.6 m). V is the camera: centre, and pixels per unit. */
(function () {
  const GH = window.GH, W = GH.W, art = GH.art, D = GH.MAPD;
  const esc = art.esc, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const root = document.createElement('div');
  root.className = 'mp-in';
  root.innerHTML = '<canvas tabindex="0" role="application" aria-label="Map"></canvas><div class="mp-tip" hidden></div><div class="mp-sc"><i></i><span></span></div>';
  const cv = root.firstChild, tip = root.children[1], bar = root.children[2], g = cv.getContext('2d');
  const V = { x: 1010, y: 800, s: 0.62 };
  let cw = 0, ch = 0, dpr = 1, layer = 'map', sel = null, hover = '', hits = [], sat = null, fly = null, asked = 0;

  /* ---------- shapes ---------- */
  const add = (p, a, close) => { p.moveTo(a[0] / 10, a[1] / 10); for (let i = 2; i < a.length; i += 2) p.lineTo(a[i] / 10, a[i + 1] / 10); if (close) p.closePath(); };
  const area = (l) => { const p = new Path2D(); (l || []).forEach((a) => add(p, a, true)); return p; };
  const line = (l) => { const p = new Path2D(); (l || []).forEach((a) => add(p, a)); return p; };
  const S = {
    wood: area(D.wood), water: area(D.water), isl: area(D.isl), wet: area(D.wet), beach: area(D.beach), park: area(D.park), lots: area(D.lots), rock: area(D.rock), b: area(D.b),
    rail: line(D.rail), river: line(D.river), r: [0, 1, 2, 3, 4, 5, 6].map((c) => line(D.r.filter((x) => x[0] === c).map((x) => x[2]))),
  };
  /* join pieces of the same street so its name can sit on a long enough stretch */
  const NAMED = (() => {
    const by = {};
    D.r.forEach(([c, n, a]) => { if (!n || c > 5) return; const p = []; for (let i = 0; i < a.length; i += 2) p.push([a[i] / 10, a[i + 1] / 10]); (by[n] = by[n] || { c, l: [] }).l.push(p); });
    const near = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1.5, out = [];
    Object.keys(by).forEach((n) => {
      const L = by[n].l;
      while (L.length) {
        let r = L.shift(), more = true;
        while (more) {
          more = false;
          for (let i = 0; i < L.length; i++) {
            const s = L[i], e = r[r.length - 1], b = r[0];
            if (near(s[0], e)) r = r.concat(s.slice(1)); else if (near(s[s.length - 1], e)) r = r.concat(s.slice().reverse().slice(1));
            else if (near(s[s.length - 1], b)) r = s.concat(r.slice(1)); else if (near(s[0], b)) r = s.slice().reverse().concat(r.slice(1)); else continue;
            L.splice(i, 1); more = true; break;
          }
        }
        const at = [0]; for (let i = 1; i < r.length; i++) at.push(at[i - 1] + Math.hypot(r[i][0] - r[i - 1][0], r[i][1] - r[i - 1][1]));
        out.push({ n, c: by[n].c, p: r, at, len: at[at.length - 1] });
      }
    });
    return out.sort((a, b) => a.c - b.c || b.len - a.len);
  })();
  const along = (r, d) => { d = clamp(d, 0, r.len); let i = 1; while (i < r.at.length - 1 && r.at[i] < d) i++; const k = (d - r.at[i - 1]) / (r.at[i] - r.at[i - 1] || 1), a = r.p[i - 1], b = r.p[i]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };

  /* ---------- places ---------- */
  const KIND = {
    dock: ['#1d7a8c', 'M7.2 1.2h1.6v2.3h2.7v1.5H8.8v7.9c1.9-.3 3.3-1.5 3.8-3l-1.2.3 1.9-3 1.5 3.2-1-.2C13.1 12.7 10.8 14.6 8 14.6S2.9 12.7 2.2 10.2l-1 .2 1.5-3.2 1.9 3-1.2-.3c.5 1.5 1.9 2.7 3.8 3V5H4.5V3.5h2.7z'],
    law: ['#5b6f9e', 'M8 1l5.5 2v4.3c0 3.5-2.3 6.4-5.5 7.7-3.2-1.3-5.5-4.2-5.5-7.7V3z'], food: ['#e08a1e', 'M4 1.5h1v4h.8v-4h1v4h.8v-4h1v4.7c0 1-.7 1.8-1.7 2v6.3H5.7V8.2C4.7 8 4 7.2 4 6.2zM10 1.5c1.7.4 2.6 2.4 2.6 4.7 0 1.6-.5 2.6-1.2 3v5.3H10z'],
    home: ['#7b8794', 'M8 1.8 1.5 7.8h1.8v6h3.5V10h2.4v3.8h3.5v-6h1.8z'], school: ['#8a6d4b', 'M8 2 .8 5.7 8 9.4l5.7-2.9v4.3H15V5.7zM3.6 8.5v2.7C4.6 12.6 6.2 13.4 8 13.4s3.4-.8 4.4-2.2V8.5L8 10.8z'],
    park: ['#3f8f4f', 'M8 1 4.2 6h1.6L3 10h4.2v4.5h1.6V10H13l-2.8-4h1.6z'], work: ['#7b8794', 'M2 14V4.5L8 2v3.3L14 3v11h-4.5v-3h-3v3zm2.2-6.7v1.6h1.6V7.3zm0 3v1.6h1.6v-1.6zm6-3v1.6h1.6V7.3z'], pit: ['#7b8794', 'M1.5 13.5 6 5l2.3 3.6L10 6l4.5 7.5z'], road: ['#c0504a', 'M8 1.2 15 14H1zm-.8 4.6.2 4h1.2l.2-4zM8 10.8a.95.95 0 1 0 0 1.9.95.95 0 0 0 0-1.9z'],
  };
  Object.values(KIND).forEach((k) => { k.push(new Path2D(k[1].replace(/(\.\d)00\b/g, '$1'))); });
  const TXT = [
    { t: 'Lake Ashby', x: 1165, y: 560, f: 'italic 600 19px Georgia, serif', c: '#3f7ea6', lo: 0.3, hi: 6 }, { t: 'Loon Pond', x: 1775, y: 560, f: 'italic 14px Georgia, serif', c: '#3f7ea6', lo: 0.55, hi: 6 }, { t: 'Lantern Island', x: 1203, y: 915, f: 'italic 12px Georgia, serif', c: '#5f8a5b', lo: 0.9, hi: 6 },
    { t: 'Wren Hollow', x: 858, y: 1222, f: '700 17px Arial, sans-serif', c: '#444', lo: 0.2, hi: 1.7 }, { t: 'Ashby Town Forest', x: 640, y: 420, f: '600 13px Arial, sans-serif', c: '#5f8a5b', lo: 0.4, hi: 3 }, { t: 'Marlow Mountain', x: 1240, y: 1430, f: '600 13px Arial, sans-serif', c: '#5f8a5b', lo: 0.4, hi: 3 },
  ];

  /* ---------- drawing ---------- */
  const X = (x) => (x - V.x) * V.s + cw / 2, Y = (y) => (y - V.y) * V.s + ch / 2;
  const width = (c) => ({ 1: clamp(2.6 + V.s * 3, 3.2, 17), 2: clamp(1.8 + V.s * 2.6, 2.4, 15), 3: clamp(0.7 + V.s * 2.3, 1.2, 13), 4: clamp(V.s * 1.25, 0.8, 7), 5: 1.3, 6: 1.2 }[c]);
  function draw() {
    asked = 0;
    if (!cw || !ch) return;
    const min = Math.max(cw / D.w, ch / D.h);
    V.s = clamp(V.s, min, 7); V.x = clamp(V.x, cw / 2 / V.s, D.w - cw / 2 / V.s); V.y = clamp(V.y, ch / 2 / V.s, D.h - ch / 2 / V.s);
    const sky = layer === 'sat', cam = () => g.setTransform(dpr * V.s, 0, 0, dpr * V.s, dpr * (cw / 2 - V.x * V.s), dpr * (ch / 2 - V.y * V.s)), flat = () => g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.lineJoin = g.lineCap = 'round';
    cam();
    const fill = (p, c) => { g.fillStyle = c; g.fill(p); }, stroke = (p, c, w, d) => { g.strokeStyle = c; g.lineWidth = w / V.s; g.setLineDash(d ? d.map((x) => x / V.s) : []); g.stroke(p); g.setLineDash([]); };
    if (sky) {
      g.fillStyle = '#33452f'; g.fillRect(0, 0, D.w, D.h);
      g.imageSmoothingQuality = 'high';
      if (sat && sat.complete && sat.naturalWidth) g.drawImage(sat, 0, 0, D.w, D.h);
      [4, 3, 2, 1].forEach((c) => { if (c === 4 && V.s < 1.6) return; stroke(S.r[c], c === 1 ? 'rgba(255, 222, 120, 0.62)' : 'rgba(255, 255, 255, 0.4)', width(c) * (c < 3 ? 0.62 : 0.5)); });
    } else {
      g.fillStyle = '#f2efe8'; g.fillRect(0, 0, D.w, D.h);
      fill(S.park, '#d9ebc6'); fill(S.wood, '#cfe4c0'); fill(S.wet, '#dbe6d3'); fill(S.rock, '#dcd8ce'); fill(S.beach, '#f7ecc4'); fill(S.lots, '#e6e3dc');
      stroke(S.river, '#a8cde6', clamp(V.s * 1.4, 1, 5)); fill(S.water, '#a8cde6'); stroke(S.water, '#93bdd9', 1); fill(S.isl, '#cfe4c0');
      if (V.s > 1.15) { fill(S.b, '#ded6c8'); stroke(S.b, '#c9bfad', 0.8); }
      if (V.s > 1.5) stroke(S.r[6], '#b8a88c', 1.2, [3, 4]);
      if (V.s > 0.5) stroke(S.r[5], '#b8a88c', 1.5, [6, 4]);
      if (V.s > 1) { stroke(S.r[4], '#d3cdc1', width(4) + 1.4); stroke(S.r[4], '#fff', width(4)); }
      stroke(S.r[3], '#cbc4b6', width(3) + 1.8); stroke(S.r[2], '#c3b48f', width(2) + 2); stroke(S.r[1], '#dda63a', width(1) + 2);
      stroke(S.r[3], '#fff', width(3)); stroke(S.r[2], '#fff6cf', width(2)); stroke(S.r[1], '#fcd978', width(1));
      stroke(S.rail, '#9b9b9b', V.s > 1 ? 2.4 : 1.4); if (V.s > 1) stroke(S.rail, '#fff', 1.4, [6, 6]);
    }
    flat();
    labels(sky); dots();
    const mi = [[5280, '1 mi'], [2640, '2,640 ft'], [1000, '1,000 ft'], [500, '500 ft'], [200, '200 ft'], [100, '100 ft'], [50, '50 ft']].find(([f]) => (f / 8.46) * V.s < 118) || [50, '50 ft'];
    bar.firstChild.style.width = Math.round((mi[0] / 8.46) * V.s) + 'px'; bar.lastChild.textContent = mi[1]; bar.classList.toggle('sky', sky);
  }
  function labels(sky) {
    const used = [], free = (b) => !used.some((u) => b[0] < u[2] && b[2] > u[0] && b[1] < u[3] && b[3] > u[1]) && b[0] > 2 && b[1] > 2 && b[2] < cw - 2 && b[3] < ch - 2;
    const text = (t, x, y, col, halo) => { g.lineJoin = 'round'; g.lineWidth = 3.4; g.strokeStyle = halo; g.strokeText(t, x, y); g.fillStyle = col; g.fillText(t, x, y); };
    const halo = sky ? 'rgba(10, 16, 10, 0.72)' : 'rgba(255, 255, 255, 0.92)';
    hits = []; g.textBaseline = 'middle';
    /* the places */
    const P = W.places.slice().sort((a, b) => (b.id === sel) - (a.id === sel) || (a.lo || 0) - (b.lo || 0));
    const show = P.filter((p) => {
      if (p.id !== sel && V.s < (p.lo || 0)) return false;
      const x = X(p.x), y = Y(p.y); if (x < -30 || y < -30 || x > cw + 30 || y > ch + 40) return false;
      const b = [x - 13, y - (p.id === sel ? 42 : 13), x + 13, y + 13];
      if (p.id !== sel && used.some((u) => b[0] < u[2] - 4 && b[2] > u[0] + 4 && b[1] < u[3] - 4 && b[3] > u[1] + 4)) return false;
      used.push(b); return true;
    });
    show.forEach((p) => {
      const x = X(p.x), y = Y(p.y);
      const on = p.id === sel, k = KIND[p.k] || KIND.home, r = p.id === hover ? 12 : 10.5;
      g.font = (on ? '700 13.5px' : '600 12.5px') + ' Arial, sans-serif';
      const w = g.measureText(p.n).width, sides = [['left', x + (on ? 19 : 16), x + (on ? 16 : 13.5), x + 22 + w], ['right', x - (on ? 19 : 16), x - 22 - w, x - (on ? 16 : 13.5)], ['center', x, x - w / 2 - 3, x + w / 2 + 3]];
      const cy = on ? y - 27 : y; let done = null;
      sides.forEach(([al, tx, x0, x1], i) => { if (done) return; const ty = i === 2 ? y + 23 : cy, b = [x0, ty - 9, x1, ty + 9]; if (free(b) || (on && i === 2)) { done = b; used.push(b); g.textAlign = al; text(p.n, tx, ty, sky ? '#fff' : on ? '#a5231a' : k[0], halo); } });
      if (on) {
        g.save(); g.translate(x, y); g.fillStyle = 'rgba(0, 0, 0, 0.28)'; g.beginPath(); g.ellipse(2, 0, 9, 3.4, 0, 0, 7); g.fill();
        g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-3.5, -10, -14, -15, -14, -27); g.arc(0, -27, 14, Math.PI, 0); g.bezierCurveTo(14, -15, 3.5, -10, 0, 0); g.fillStyle = '#d9392d'; g.fill(); g.strokeStyle = '#a5231a'; g.lineWidth = 1; g.stroke();
        g.fillStyle = '#7c1710'; g.beginPath(); g.arc(0, -27, 4.8, 0, 7); g.fill(); g.restore();
      } else {
        g.beginPath(); g.arc(x, y + 1, r + 0.8, 0, 7); g.fillStyle = 'rgba(0, 0, 0, 0.25)'; g.fill();
        g.beginPath(); g.arc(x, y, r + 1.2, 0, 7); g.fillStyle = '#fff'; g.fill(); g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = k[0]; g.fill();
        g.save(); g.translate(x - 6.4, y - 6.4); g.scale(0.8, 0.8); g.fillStyle = '#fff'; g.fill(k[2]); g.restore();
      }
      hits.push([p.id, x, on ? y - 20 : y, 17, done]);
    });
    /* water, woods, town */
    TXT.forEach((t) => {
      if (V.s < t.lo || V.s > t.hi) return;
      g.font = t.f; g.textAlign = 'center'; const w = g.measureText(t.t).width, x = X(t.x), y = Y(t.y), b = [x - w / 2 - 4, y - 11, x + w / 2 + 4, y + 11];
      if (x < -w || x > cw + w || y < 0 || y > ch || used.some((u) => b[0] < u[2] && b[2] > u[0] && b[1] < u[3] && b[3] > u[1])) return;
      used.push(b); text(t.t, x, y, sky ? '#fff' : t.c, sky ? halo : 'rgba(255, 255, 255, 0.55)');
    });
    /* route shields */
    let shields = 0;
    NAMED.filter((r) => r.n === 'Route 9').forEach((r) => {
      for (let d = 90 / V.s; d < r.len && shields < 5; d += 420 / V.s) {
        const [a, b] = along(r, d), x = X(a), y = Y(b), q = [x - 14, y - 12, x + 14, y + 12];
        if (!free(q)) continue;
        used.push(q); shields++;
        g.beginPath(); g.roundRect ? g.roundRect(x - 11, y - 9, 22, 18, 4) : g.rect(x - 11, y - 9, 22, 18); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = '#333'; g.lineWidth = 1.4; g.stroke();
        g.font = '700 12px Arial, sans-serif'; g.textAlign = 'center'; g.fillStyle = '#222'; g.fillText('9', x, y + 0.5);
      }
    });
    /* street names, laid along the street */
    const seen = {};
    NAMED.forEach((r) => {
      if ((r.c >= 3 && V.s < 0.95) || (r.c >= 4 && V.s < 2)) return;
      const f = r.c < 3 ? 12 : 11; g.font = `${r.c < 3 ? 600 : 400} ${f}px Arial, sans-serif`;
      const w = g.measureText(r.n).width; if (r.len * V.s < w * 1.15) return;
      const tries = Math.min(14, Math.max(1, Math.floor((r.len * V.s) / 60)));
      for (let i = 0; i < tries; i++) {
        const d = r.len * ((((i * 0.618) % 1) * 0.8) + 0.1), h = w / 2 / V.s; if (d - h < 0 || d + h > r.len) continue;
        const a = along(r, d - h), m = along(r, d), b = along(r, d + h), ax = X(a[0]), ay = Y(a[1]), bx = X(b[0]), by = Y(b[1]), x = X(m[0]), y = Y(m[1]);
        const chord = Math.hypot(bx - ax, by - ay), off = Math.abs((bx - ax) * (ay - y) - (ax - x) * (by - ay)) / (chord || 1);
        if (chord < w * 0.93 || off > 3.5) continue;
        const q = [Math.min(ax, bx) - 5, Math.min(ay, by) - 7, Math.max(ax, bx) + 5, Math.max(ay, by) + 7];
        if (!free(q) || (seen[r.n] || []).some((s) => Math.hypot(s[0] - x, s[1] - y) < 330)) continue;
        used.push(q); (seen[r.n] = seen[r.n] || []).push([x, y]);
        let an = Math.atan2(by - ay, bx - ax); if (an > Math.PI / 2) an -= Math.PI; if (an < -Math.PI / 2) an += Math.PI;
        g.save(); g.translate((ax + bx) / 2, (ay + by) / 2); g.rotate(an); g.textAlign = 'center'; text(r.n, 0, 0.5, sky ? '#fff' : r.c === 1 ? '#7a5a14' : '#5f5b53', halo); g.restore();
        if (r.len * V.s < 900) break;
      }
    });
  }
  /* neighbors who share where they are. colored dots, no faces */
  const DOT = ['#c0504a', '#4a7fb5', '#3b7a57', '#8a5aa8', '#c98a2b', '#5b7f9b', '#b5533c', '#2f8f8a', '#7b5ea7'];
  function dots() {
    if (!GH.MAP || !GH.MAP.near || !GH.E.has('reset_done')) return;
    const t = GH.E.st.clock;
    Object.keys(W.near).forEach((id, i) => {
      const L = W.near[id].filter((p) => p[0] <= t), p = L[L.length - 1], who = W.people[id]; if (!p || !who) return;
      const x = X(p[1]), y = Y(p[2]), r = 11; if (x < -30 || y < -30 || x > cw + 30 || y > ch + 30) return;
      g.beginPath(); g.arc(x, y, r + 5, 0, 7); g.fillStyle = 'rgba(60, 134, 201, 0.18)'; g.fill();
      g.beginPath(); g.arc(x, y, r + 1.6, 0, 7); g.fillStyle = '#fff'; g.fill(); g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = DOT[i % DOT.length]; g.fill();
      g.font = '700 10px Arial, sans-serif'; g.textAlign = 'center'; g.fillStyle = '#fff'; g.fillText(who.n.split(' ').map((w) => w[0]).join('').slice(0, 2), x, y + 0.5);
      if (V.s > 1.5) { g.font = '600 11.5px Arial, sans-serif'; g.lineWidth = 3; g.strokeStyle = 'rgba(255, 255, 255, 0.9)'; g.strokeText(who.n.split(' ')[0], x, y + 21); g.fillStyle = '#26323a'; g.fillText(who.n.split(' ')[0], x, y + 21); }
    });
  }
  const ask = () => { if (!asked) asked = requestAnimationFrame(draw) || 1; };

  /* ---------- moving around ---------- */
  function to(x, y, s, ms = 700) {
    fly = null;
    if (document.hidden || ms < 1 || (GH.E.speed && GH.E.speed < 0.5)) { V.x = x; V.y = y; V.s = s; return draw(); }
    const a = { x: V.x, y: V.y, s: V.s }, t0 = performance.now(), me = (fly = {}), dip = Math.min(0.45, (Math.hypot(x - a.x, y - a.y) * a.s) / 5200);
    const step = (now) => {
      if (fly !== me) return;
      const k = clamp((now - t0) / ms, 0, 1), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      V.s = Math.exp(Math.log(a.s) + (Math.log(s) - Math.log(a.s)) * e) * (1 - dip * Math.sin(Math.PI * e)); V.x = a.x + (x - a.x) * e; V.y = a.y + (y - a.y) * e;
      draw(); if (k < 1) requestAnimationFrame(step); else fly = null;
    };
    requestAnimationFrame(step);
  }
  function zoom(f, px = cw / 2, py = ch / 2, ms = 160) {
    const min = Math.max(cw / D.w, ch / D.h), s = clamp((zoom.t && fly ? zoom.t : V.s) * f, min, 7), wx = V.x + (px - cw / 2) / V.s, wy = V.y + (py - ch / 2) / V.s;
    zoom.t = s; to(wx - (px - cw / 2) / s, wy - (py - ch / 2) / s, s, ms);
  }
  const find = (x, y) => { let best = '', bd = 1e9; hits.forEach(([id, hx, hy, r, b]) => { const d = Math.hypot(hx - x, hy - y); if (d < r && d < bd) { bd = d; best = id; } else if (b && x > b[0] && x < b[2] && y > b[1] && y < b[3] && bd > 40) { bd = 40; best = id; } }); return best; };
  const pos = (e) => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) * cw) / (r.width || 1), ((e.clientY - r.top) * ch) / (r.height || 1)]; };
  function over(id) {
    if (id === hover) return;
    hover = id; cv.style.cursor = id ? 'pointer' : ''; ask();
    const p = id && id !== sel && W.places.find((q) => q.id === id); tip.hidden = !p; if (!p) return;
    tip.innerHTML = `<b>${esc(p.n)}</b><span>${esc(p.a)}</span><p>${esc(p.d)}</p>`;
    const x = X(p.x), y = Y(p.y); tip.style.left = clamp(x - 130, 8, cw - 268) + 'px'; tip.style.top = (y > ch - 170 ? y - 18 - tip.offsetHeight : y + 20) + 'px';
  }
  const pts = new Map(); let drag = null, pinch = 0;
  cv.addEventListener('pointerdown', (e) => {
    if (e.button > 0) return;
    pts.set(e.pointerId, e); fly = null; cv.focus({ preventScroll: true });
    if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); drag = null; return; }
    drag = { x: e.clientX, y: e.clientY, vx: V.x, vy: V.y, m: 0, t: performance.now(), sx: 0, sy: 0, lx: e.clientX, ly: e.clientY };
  });
  window.addEventListener('pointermove', (e) => {
    if (pts.has(e.pointerId)) pts.set(e.pointerId, e);
    if (pts.size === 2 && pinch) { const [a, b] = [...pts.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), [px, py] = pos({ clientX: (a.clientX + b.clientX) / 2, clientY: (a.clientY + b.clientY) / 2 }); zoom(d / pinch, px, py, 0); pinch = d; return; }
    if (!drag) { if (e.target === cv && e.pointerType !== 'touch') over(find(...pos(e))); else if (hover && e.target !== cv) over(''); return; }
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.m && Math.hypot(dx, dy) < 5) return;
    if (!drag.m) { drag.m = 1; over(''); cv.style.cursor = 'grabbing'; }
    const n = performance.now(), dt = Math.max(8, n - drag.t); drag.sx = drag.sx * 0.6 + ((e.clientX - drag.lx) / dt) * 0.4; drag.sy = drag.sy * 0.6 + ((e.clientY - drag.ly) / dt) * 0.4; drag.t = n; drag.lx = e.clientX; drag.ly = e.clientY;
    V.x = drag.vx - dx / V.s; V.y = drag.vy - dy / V.s; ask();
  });
  const up = (e) => {
    pts.delete(e.pointerId); if (pts.size < 2) pinch = 0;
    const d = drag; drag = null; if (!d) return;
    if (d.m) { cv.style.cursor = ''; const v = Math.hypot(d.sx, d.sy); if (v > 0.25 && performance.now() - d.t < 60) glide(d.sx, d.sy); return; }
    if (e.type === 'pointercancel') return;
    const id = find(...pos(e)); if (id) { over(''); GH.A.acts.place(id); } else if (sel) GH.A.acts.place('');
  };
  function glide(sx, sy) { const me = (fly = {}); let last = performance.now(); const f = (n) => { if (fly !== me) return; const dt = Math.min(40, n - last); last = n; V.x -= (sx * dt) / V.s; V.y -= (sy * dt) / V.s; const k = Math.pow(0.994, dt); sx *= k; sy *= k; draw(); if (Math.hypot(sx, sy) > 0.02) requestAnimationFrame(f); else fly = null; }; requestAnimationFrame(f); }
  window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', (e) => { e.preventDefault(); over(''); zoom(Math.exp(-clamp(e.deltaY, -120, 120) * 0.0021), ...pos(e), 130); }, { passive: false });
  cv.addEventListener('dblclick', (e) => { if (!find(...pos(e))) zoom(2, ...pos(e), 260); });
  cv.addEventListener('keydown', (e) => { const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (m) to(V.x + (m[0] * 140) / V.s, V.y + (m[1] * 140) / V.s, V.s, 180); else if (e.key === '+' || e.key === '=') zoom(1.6); else if (e.key === '-') zoom(1 / 1.6); else return; e.preventDefault(); });
  function size() { const h = root.parentNode; if (!h) return; const w = h.clientWidth, t = h.clientHeight, d = Math.min(2, window.devicePixelRatio || 1); if (w === cw && t === ch && d === dpr) return; cw = w; ch = t; dpr = d; cv.width = w * d; cv.height = t * d; cv.style.width = w + 'px'; cv.style.height = t + 'px'; }
  window.addEventListener('resize', () => { if (root.isConnected) { size(); draw(); } });

  GH.MAP = {
    view: V, near: true, zoom: (f) => zoom(f, cw / 2, ch / 2, 240), draw,
    get layer() { return layer; },
    set(l) { layer = l; if (l === 'sat' && !sat) { sat = new Image(); sat.onload = ask; sat.src = 'img/sat.jpg'; } ask(); },
    /* the page is redrawn around the canvas, so put it back each time */
    mount(host, id) {
      if (root.parentNode !== host) host.appendChild(root);
      size();
      if (id !== sel) { const first = sel === null; sel = id; over(''); const p = W.places.find((q) => q.id === id); if (p) { const s = Math.max(V.s, 1.9), side = cw > 860 ? 175 / s : 0; to(p.x - side, p.y - (cw > 860 ? 0 : -90 / s), s, first ? 0 : 800); return; } }
      draw();
    },
    at: (id) => { const h = hits.find((x) => x[0] === id), r = cv.getBoundingClientRect(); return h && [r.left + h[1], r.top + h[2]]; }, canvas: cv,
  };
})();
