/* Recorded sound: voices, places, music.
   Online the mp3 files are fetched. Opened from a folder, browsers block that,
   so the same sounds are loaded as scripts from audio/local/. */
(function () {
  const GH = (window.GH = window.GH || {});
  const AUD = GH.AUD || {};
  let ctx = null, master, fxBus, voBus, bedBus, muBus, on = true;
  const cache = {}, waiting = {};
  const local = location.protocol === 'file:';

  function ac() {
    if (!ctx) {
      try {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        const bus = (v, to) => { const g = ctx.createGain(); g.gain.value = v; g.connect(to); return g; };
        master = bus(on ? 1 : 0, ctx.destination);
        fxBus = bus(1, master); voBus = bus(1.15, master); bedBus = bus(1, master); muBus = bus(1, master);
      } catch (e) { ctx = null; return null; }
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }
  GH.auIn = (n, b64) => { const s = atob(b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); if (waiting[n]) waiting[n](u.buffer); };
  function bytes(n) {
    if (!local) return fetch('audio/' + n + '.mp3').then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); });
    return new Promise((res, rej) => { waiting[n] = res; const s = document.createElement('script'); s.src = 'audio/local/' + n + '.js'; s.onerror = rej; s.onload = () => s.remove(); document.head.appendChild(s); });
  }
  function load(n) {
    if (!AUD[n] || !ac()) return Promise.resolve(null);
    return (cache[n] = cache[n] || bytes(n).then((b) => new Promise((res, rej) => ctx.decodeAudioData(b, res, rej))).catch(() => null));
  }
  function play(n, o = {}) {
    const h = { n, dead: false, t0: 0, off: o.offset || 0, dur: (AUD[n] || {}).d || 0, node: null, gain: null };
    h.stop = (ms = 60) => {
      if (h.dead) return;
      h.dead = true;
      if (h.gain) { const t = ctx.currentTime; h.gain.gain.cancelScheduledValues(t); h.gain.gain.setTargetAtTime(0, t, ms / 3000); setTimeout(() => { try { h.node.stop(); } catch (e) {} }, ms * 2 + 60); }
    };
    h.vol = (v, ms = 400) => { o.vol = v; if (h.gain) h.gain.gain.setTargetAtTime(v, ctx.currentTime, ms / 3000); };
    h.ready = load(n).then((buf) => {
      if (!buf || h.dead) return h;
      const s = ctx.createBufferSource(), g = ctx.createGain(), t = ctx.currentTime, v = o.vol == null ? 1 : o.vol;
      s.buffer = buf;
      if (o.rate) s.playbackRate.value = o.rate;
      if (o.loop) { s.loop = true; const l = AUD[n].l; if (l) { s.loopStart = l[0]; s.loopEnd = l[1]; } }
      g.gain.setValueAtTime(o.fade ? 0 : v, t);
      if (o.fade) g.gain.setTargetAtTime(v, t, o.fade / 3000);
      let head = s;
      (o.chain || []).forEach((nd) => { head.connect(nd); head = nd; });
      head.connect(g); g.connect(o.bus || fxBus);
      s.start(t, h.off);
      s.onended = () => { if (!h.dead) { h.dead = true; if (o.onend) o.onend(); } };
      h.node = s; h.gain = g; h.t0 = t;
      return h;
    });
    return h;
  }
  const layer = {};
  function bed(slot, n, vol = 1, fade = 1400, bus) {
    const c = layer[slot];
    if (c && c.n === n && !c.dead) { c.vol(vol, fade); return c; }
    if (c) c.stop(fade);
    layer[slot] = n && on ? play(n, { loop: true, vol, fade, bus: bus || bedBus }) : null;
    return layer[slot];
  }
  const duck = (v, ms = 500) => { if (!ctx) return; const t = ctx.currentTime; bedBus.gain.setTargetAtTime(v, t, ms / 3000); muBus.gain.setTargetAtTime(v, t, ms / 3000); };

  /* ---------- places ---------- */
  const PLACE = {
    a_lake: 'ns_full ns_web lakeLanterns dockFog summerLake mistDawn stones snowDock lanterns24 rufus twoLanterns waterTower',
    a_fest: 'lanternGirls gz_wide gz_cider gz_release paperTable candles', a_stage: 'gz_stage grad', a_boat: 'eli_dock nj_bow halfmoon', a_party: 'caleb_party sparkler',
    a_laundry: 'n_luna laundromat', a_city: 'halcott busStop delancey bridgeCity windowBoxes', a_fire: 'fireworks', a_site: 'siteLights siteOffice truck17 quarryFence concrete',
    a_woods: 'forestPath mothLamp porches boathouseNight porchLight searchParty ns_crop nsWheel emptyRoad patrolNight',
  };
  const placeOf = {};
  Object.keys(PLACE).forEach((k) => PLACE[k].split(' ').forEach((i) => (placeOf[i] = k)));

  /* ---------- one voice at a time ---------- */
  let clip = null, clipT = 0;
  const S = {
    AUD, ac, play, load, bed, duck, placeOf,
    now: () => (ctx ? ctx.currentTime : 0), bus: () => ({ fxBus, voBus, bedBus, muBus }), ctx: () => ctx,
    unlock() { ac(); }, isOn: () => on,
    setOn(v) { on = !!v; if (ctx) master.gain.setTargetAtTime(on ? 1 : 0, ctx.currentTime, 0.05); if (!on) ['room', 'place', 'idle', 'dawn', 'music'].forEach((k) => bed(k, null, 0, 200)); },
    fx: (n, vol = 1, o = {}) => (on ? play('s_' + n, { vol, ...o }) : null),
    room(v = 1) { bed('room', 'a_room', v, 3000); },
    place(img, v = 1) { bed('place', img ? placeOf[img] || null : null, v, 1600); },
    music(n, v = 1, fade = 2500) { bed('music', n ? 'm_' + n : null, v, fade, muBus || null); },
    clipState: () => (clip ? { n: clip.n, t: clip.at ? Math.min(clip.dur, (performance.now() - clip.at) / 1000) : 0 } : null),
    stopClip() { if (!clip) return; const c = clip; clip = null; clearInterval(clipT); c.h.stop(80); duck(1, 900); if (c.on) c.on(null); },
    /* plays a voice clip; onTick(seconds) while playing, onTick(null, true) when it finishes */
    clip(n, onTick, o = {}) {
      S.stopClip();
      duck(0.35);
      const dur = (AUD[n] || {}).d || 1, c = (clip = { n, dur, at: 0, on: onTick, h: null });   // the clock starts when the sound does
      c.h = play(n, { bus: voBus || undefined, vol: 1, ...o });
      c.h.ready.then(() => { c.at = performance.now(); }); setTimeout(() => { if (!c.at) c.at = performance.now(); }, 8000);
      clipT = setInterval(() => {
        if (clip !== c || !c.at) return;
        const t = (performance.now() - c.at) / 1000;
        if (t >= dur) { clip = null; clearInterval(clipT); duck(1, 900); if (c.on) c.on(null, true); } else if (c.on) c.on(t);
      }, 50);
      return c;
    },
    say(n) { return new Promise((r) => S.clip(n, (t, end) => { if (t == null) r(!!end); })); },
  };
  /* the building at night */
  const odd = () => { setTimeout(() => { if (on && ctx && ctx.state === 'running' && !document.hidden && !clip && GH.UI && GH.UI.live && GH.UI.live()) S.fx(['siren', 'pipe', 'carby', 'pipe'][Math.floor(Math.random() * 4)], 0.2 + Math.random() * 0.2); odd(); }, 150000 + Math.random() * 180000); };
  odd();
  GH.snd = S;
})();
