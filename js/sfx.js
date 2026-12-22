/* Glasshouse — sound. Everything is synthesized; there are no audio files. */
(function () {
  const GH = (window.GH = window.GH || {});
  let ctx = null, master = null, sfxBus = null, ambBus = null, on = true, amb = null, noiseB = null;

  function ac() {
    if (!ctx) {
      try {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        master = ctx.createGain(); master.gain.value = on ? 0.8 : 0; master.connect(ctx.destination);
        sfxBus = ctx.createGain(); sfxBus.gain.value = 0.55; sfxBus.connect(master);
        ambBus = ctx.createGain(); ambBus.gain.value = 0; ambBus.connect(master);
      } catch (e) { return null; }
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function noise() {
    if (noiseB) return noiseB;
    const len = ctx.sampleRate * 2;
    noiseB = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = noiseB.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return noiseB;
  }
  function tone(f, t0, dur, { type = 'sine', vol = 0.2, f2 = null, att = 0.005, bus = sfxBus } = {}) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t0);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + att);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(bus);
    o.start(t0); o.stop(t0 + dur + 0.05);
  }
  function burst(t0, dur, { vol = 0.2, type = 'lowpass', f = 1200, f2 = null, q = 0.7, bus = sfxBus } = {}) {
    const s = ctx.createBufferSource(); s.buffer = noise();
    const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f, t0); fl.Q.value = q;
    if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    s.connect(fl); fl.connect(g); g.connect(bus);
    s.start(t0, Math.random()); s.stop(t0 + dur + 0.05);
  }
  const go = (fn) => () => { if (!on || !ac()) return; try { fn(ctx.currentTime); } catch (e) {} };

  const startAmbient = () => { if (GH.snd) GH.snd.room(1); };
  const real = (n, v) => GH.snd && GH.snd.isOn() && GH.snd.fx(n, v);

  const sfx = {
    unlock() { if (GH.snd) GH.snd.unlock(); ac(); },
    setOn(v) {
      on = !!v;
      if (ctx) master.gain.setTargetAtTime(on ? 0.8 : 0, ctx.currentTime, 0.08);
      if (GH.snd) GH.snd.setOn(on);
    },
    isOn: () => on,
    click() { const n = Date.now(); if (n - (sfx.last || 0) > 180) real('click', 0.22); sfx.last = n; },
    notify: go((t) => { tone(880, t, 0.35, { vol: 0.12 }); tone(1318.5, t + 0.09, 0.5, { vol: 0.1 }); }),
    msg: go((t) => { tone(620, t, 0.09, { vol: 0.12, f2: 900 }); tone(1240, t + 0.02, 0.12, { vol: 0.04 }); }),
    send: go((t) => burst(t, 0.18, { vol: 0.12, type: 'bandpass', f: 1800, f2: 4200, q: 1.2 })),
    unsend: go((t) => tone(700, t, 0.12, { vol: 0.08, f2: 260, type: 'triangle' })),
    note: go((t) => { tone(1046.5, t, 0.5, { vol: 0.07 }); tone(1568, t + 0.06, 0.6, { vol: 0.05 }); }),
    find: go((t) => { tone(523.25, t, 0.4, { vol: 0.1 }); tone(784, t + 0.08, 0.5, { vol: 0.08 }); tone(1046.5, t + 0.16, 0.7, { vol: 0.06 }); }),
    like: go((t) => tone(990, t, 0.12, { vol: 0.08, f2: 1400 })),
    unlock2: go((t) => { tone(392, t, 0.25, { vol: 0.1, type: 'triangle' }); tone(587.3, t + 0.1, 0.45, { vol: 0.1 }); }),
    solve: go((t) => { [523.25, 659.25, 784, 1046.5].forEach((f, i) => tone(f, t + i * 0.09, 0.8, { vol: 0.09 })); }),
    done: go((t) => { tone(784, t, 0.3, { vol: 0.07 }); tone(1174.7, t + 0.1, 0.5, { vol: 0.06 }); }),
    fail: go((t) => { tone(180, t, 0.25, { vol: 0.16, type: 'triangle', f2: 120 }); }),
    chapter: () => real('hit', 0.9),
    shutter: go((t) => { burst(t, 0.035, { vol: 0.5, type: 'highpass', f: 2200 }); burst(t + 0.075, 0.06, { vol: 0.35, type: 'bandpass', f: 1700, q: 0.9 }); tone(5200, t + 0.1, 0.9, { vol: 0.012, f2: 9500 }); }),
    flicker: go((t) => { [0, 0.16, 0.3, 0.62, 0.74, 1.2].forEach((d, i) => { burst(t + d, 0.03, { vol: 0.16, type: 'highpass', f: 3500 }); tone(120, t + d, 0.09 + i * 0.02, { type: 'sawtooth', vol: 0.05 }); }); }),
    key: () => real('key1', 0.35 + Math.random() * 0.35),
    /* a phone buzzing on a desk while it rings */
    ring() {
      if (!GH.snd || !on) return null;
      const one = () => { real('ring', 0.9); real('buzz', 0.9); };
      one(); const id = setInterval(one, 4300);
      if (navigator.vibrate) try { navigator.vibrate([400, 300, 400]); } catch (e) {}
      return () => clearInterval(id);
    },
  };
  GH.sfx = sfx;
})();
