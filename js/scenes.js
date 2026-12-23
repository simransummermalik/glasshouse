/* How each part of the night begins. No title cards: something happens, then you get the desktop back.
   play(n) resolves while the screen is still covered, so the clock can jump unseen. */
(function () {
  const GH = window.GH, snd = GH.snd, art = GH.art, W = GH.W, E = GH.E, esc = art.esc;
  const UI = () => GH.UI, WALL = () => GH.WALL;
  const root = () => document.getElementById('root');
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cur = null;

  /* ---------- the thing on top of the screen ---------- */
  function stage(cls, html, skip = true) {
    const el = document.createElement('div');
    el.id = 'sx'; el.className = cls;
    el.innerHTML = html + (skip ? '<button class="sx-skip">Skip</button>' : '');
    document.body.appendChild(el);
    const q = new Set(), sounds = [];
    const c = {
      el, off: false, leave: null, $: (s) => el.querySelector(s),
      wait: (ms) => (c.off ? Promise.resolve() : new Promise((r) => { const f = () => { clearTimeout(t); q.delete(f); r(); }, t = setTimeout(f, ms); q.add(f); })),
      until: (fn) => (c.off ? Promise.resolve() : new Promise((r) => { q.add(r); fn(r); })),
      skip: () => { if (c.off) return; c.off = true; [...q].forEach((f) => f()); c.hush(); },
      fx: (n, v, o) => { const h = c.off ? null : snd.fx(n, v, o); if (h) sounds.push(h); return h; },
      vo: (n, v = 1) => { const h = c.off || !snd.isOn() ? null : snd.play(n, { vol: v, bus: snd.bus().voBus }); if (h) sounds.push(h); return h; },
      hush: (ms = 120) => sounds.splice(0).forEach((h) => h.stop(ms)),
      say: async (text) => { const p = c.$('.sx-t'); if (!p || c.off) return; p.classList.remove('in'); await c.wait(p.textContent ? 300 : 0); p.textContent = text || ''; if (text) { void p.offsetWidth; p.classList.add('in'); } },
    };
    const b = c.$('.sx-skip'); if (b) b.onclick = c.skip;
    void el.offsetWidth; el.classList.add('in');
    return (cur = c);
  }
  function leave(c) {
    if (c.leave) c.leave();
    c.el.classList.add('out'); c.hush(500);
    if (cur === c) cur = null;
    setTimeout(() => { c.el.remove(); if (GH.UI.shell()) E.changed(); }, 1000);
  }
  function music(n, ms = 42000) { snd.music(n, 0.75, 1800); clearTimeout(UI().mt); UI().mt = setTimeout(() => snd.music(null, 0, 9000), ms); }

  /* ---------- Sam's phone ---------- */
  const DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  /* phone symbols (Material Icons, Apache 2.0) */
  const G = {
    call: 'M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z',
    end: 'M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.74-.56.9-.98.49-1.87 1.12-2.66 1.85-.18.18-.43.28-.7.28-.28 0-.53-.11-.71-.29L.29 13.08c-.18-.17-.29-.42-.29-.7 0-.28.11-.53.29-.71C3.34 8.78 7.46 7 12 7s8.66 1.78 11.71 4.67c.18.18.29.43.29.71 0 .28-.11.53-.29.71l-2.48 2.48c-.18.18-.43.29-.71.29-.27 0-.52-.11-.7-.28-.79-.74-1.69-1.36-2.67-1.85-.33-.16-.56-.5-.56-.9v-3.1C15.15 9.25 13.6 9 12 9z',
    alarm: 'M22 5.72l-4.6-3.86-1.29 1.53 4.6 3.86L22 5.72zM7.88 3.39L6.6 1.86 2 5.71l1.29 1.53 4.59-3.85zM12.5 8H11v6l4.75 2.85.75-1.23-4-2.37V8zM12 4c-4.97 0-9 4.03-9 9s4.02 9 9 9c4.97 0 9-4.03 9-9s-4.03-9-9-9zm0 16c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z',
    chat: 'M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z',
    lock: 'M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6z',
    torch: 'M7 2h10v3.2H7zM7 6.6h10V9l-2.4 3.4V22H9.4v-9.6L7 9zm5 6.6a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6z',
    cam: 'M9 3 7.2 5H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.2L15 3zm3 5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 1.7a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6z',
  };
  const g = (k) => `<svg class="sx-g" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${G[k]}"/></svg>`;
  const BARS = '<svg class="sx-br" viewBox="0 0 86 12" aria-hidden="true"><text x="0" y="10" font-size="10.5" fill="#fff">84%</text><rect x="26" y="1.5" width="20" height="9" rx="1.6" fill="none" stroke="#fff" stroke-opacity=".8"/><rect x="27.4" y="2.9" width="14.5" height="6.2" rx=".6" fill="#fff"/><path d="M47.5 4.300v3.400c.8-.2 1.200-.9 1.200-1.700s-.4-1.500-1.200-1.700z" fill="#fff"/></svg>';
  const DOTS = '<svg class="sx-dt" viewBox="0 0 34 8" aria-hidden="true"><g fill="#fff"><circle cx="4" cy="4" r="2.7"/><circle cx="11" cy="4" r="2.7"/><circle cx="18" cy="4" r="2.7"/><circle cx="25" cy="4" r="2.7"/></g></svg>';
  const phone = () => `<div class="sx-ph"><i class="sx-k sx-k1"></i><i class="sx-k sx-k2"></i><i class="sx-k sx-k3"></i><i class="sx-sp"></i><i class="sx-cam"></i><i class="sx-hb"></i><div class="sx-s"><div class="sx-w">${art.scene('summerLake')}</div><div class="sx-l"><time></time><span></span></div><div class="sx-n"></div><div class="sx-pr">Press home to unlock</div><div class="sx-b"><span>${DOTS}Halcott Mobile&nbsp; LTE</span>${BARS}</div></div><i class="sx-gl"></i><div class="sx-bk"></div></div>`;
  function clock(c, s) { const t = E.parse(s), d = new Date(t); c.$('.sx-l time').textContent = E.fmtClock(t).replace(/ .M/, ''); c.$('.sx-l span').textContent = `${DAY[d.getDay()]}, ${MON[d.getMonth()]} ${d.getDate()}`; }
  const APP = (who) => (who === 'phone' ? ['phone', 'Phone', g('call')] : who === 'mail' ? ['mail', 'Mail', art.appIcon('mail')] : who === 'diane' || who === 'msg' ? ['msg', 'Messages', g('chat')] : ['gh', 'Glasshouse', art.appIcon('gh')]);
  function note(c, who, name, text, ago = 'now', cls = '') {
    const n = document.createElement('div'), [k, label, icon] = APP(who);
    n.className = 'sx-m ' + cls;
    n.innerHTML = `<div class="sx-mh"><span class="sx-i sx-i-${k}">${icon}</span><span>${label}</span><small>${ago}</small></div><b>${esc(name)}</b><em>${esc(text)}</em>`;
    c.$('.sx-n').prepend(n);
    return n;
  }
  function shortBuzz(c, v = 0.55) { const h = c.fx('buzz', v); if (h) setTimeout(() => h.stop(70), 430); }

  const SC = [];

  /* 11:48. The call, and then the whole year on one lock screen. */
  const YEAR = [
    ['2016-10-15 08:20', 'diane', 'Mom', 'Is Juni with you? Please say she’s with you.', 2500],
    ['2016-10-15 09:05', 'phone', 'Mom', 'Missed calls (6)', 1700],
    ['2016-10-16 08:00', 'gazette', 'Wren Hollow Gazette', 'Wren Hollow teen missing after Lantern Night', 2100],
    ['2016-10-18 08:00', 'gwen', 'Gwen Marsh', 'Search update: 140 of you walked the shoreline today', 1500],
    ['2016-11-20 17:00', 'gazette', 'Wren Hollow Gazette', 'Sheriff rules Hale death an accidental drowning', 2000],
    ['2016-12-24 23:10', 'diane', 'Mom', 'I hung her stocking up. I couldn’t not.', 1500],
    ['2017-01-12 18:00', 'junifiles', 'The Juni Files', 'New episode. Ep. 6: The Ex', 900],
    ['2017-03-14 18:00', 'diane', 'Mom', 'Come home if you can.', 1100],
    ['2017-06-09 23:40', 'diane', 'Mom', 'She would be twenty today.', 1300],
    ['2017-09-28 20:14', 'mail', 'Mom', 'the memorial', 900],
    ['2017-10-14 20:50', 'diane', 'Mom', 'We’re lighting one for her at nine.', 1900],
  ];
  SC[0] = async () => {
    const c = stage('sx-dark', '<div class="sx-dk"></div><svg class="sx-cb" viewBox="0 0 120 300" aria-hidden="true"><path d="M60 0C60 70 58 110 74 170S96 250 92 300"/><path d="M60 0C60 70 58 110 74 170S96 250 92 300"/><rect x="49" y="0" width="22" height="30" rx="4"/></svg>' + phone() + '<p class="sx-t"></p>'), ph = c.$('.sx-ph'), first = '2016-10-14 23:48';
    snd.room(0); clock(c, first);
    const call = document.createElement('div');
    call.className = 'sx-c';
    call.innerHTML = `<img class="sx-cp" src="img/juniCall.jpg" alt=""><div class="sx-cn"><small>mobile</small><b>Juni</b></div><div class="sx-ca"><button data-c="r">${g('alarm')}Remind Me</button><button data-c="m">${g('chat')}Message</button><button data-c="0"><i>${g('end')}</i>Decline</button><button data-c="1"><i>${g('call')}</i>Accept</button></div>`;
    c.$('.sx-s').appendChild(call);
    await c.wait(1300);
    c.el.classList.add('sx-on'); ph.classList.add('lit', 'ringing');
    const one = () => { c.fx('ring', 0.9); c.fx('buzz', 0.9); }, id = setInterval(one, 4300);
    if (!c.off) one();
    let got = '';
    await c.until((r) => { const t = setTimeout(r, 9200); call.onclick = (e) => { const b = e.target.closest('[data-c]'); if (b) { clearTimeout(t); got = b.dataset.c; r(); } }; });
    if (got === '1') { call.querySelector('[data-c="1"]').disabled = true; c.say('I didn’t pick up.'); await c.wait(3600); }
    clearInterval(id); c.hush(60); ph.classList.remove('ringing');
    call.remove();
    const miss = note(c, 'phone', 'Juni', 'Missed call');
    c.say(got === '1' ? 'I was at work. I was going to call her back.' : 'I was at work. I let it ring. I was going to call her back.');
    await c.wait(2300);
    miss.remove();
    const vm = note(c, 'phone', 'Juni', 'Voicemail, 0:46', 'now', 'vmn');
    shortBuzz(c, 0.8);
    await c.wait(2600);
    if (!c.off) { snd.music('theme', 0.8, 1500); clearTimeout(UI().mt); UI().mt = setTimeout(() => snd.music(null, 0, 9000), 52000); }
    c.say('');
    let prev = null;
    for (const [t, who, name, text, ms] of YEAR) {
      if (c.off) break;
      const days = Math.floor((E.parse(t) - E.parse(first)) / 864e5), mo = Math.floor(days / 30);
      ph.classList.add('turn'); await c.wait(170); ph.classList.remove('turn');
      if (prev) prev.remove();
      clock(c, t);
      vm.querySelector('small').textContent = days < 1 ? 'yesterday' : days < 30 ? days + ' days ago' : mo < 12 ? (mo === 1 ? '1 month ago' : mo + ' months ago') : '1 year ago';
      vm.querySelector('em').textContent = 'Voicemail, 0:46. Not played';
      prev = note(c, who, name, text); c.$('.sx-n').prepend(prev);
      shortBuzz(c, 0.3 + Math.random() * 0.15);
      await c.wait(ms);
    }
    if (prev) prev.remove();
    clock(c, '2017-10-14 23:48'); vm.querySelector('small').textContent = '1 year ago';
    await c.wait(2100);
    note(c, 'juni', 'juniper.hale', 'posted for the first time in 365 days.', 'now', 'hot');
    if (!c.off) { GH.sfx.notify(); shortBuzz(c, 0.9); }
    await c.wait(3600);
    return c;
  };

  /* 12:05. The last night anyone saw her: Mom's old camcorder, with Juni behind it.
     If the tape can't play, the festival comes back in flash photos instead. */
  const reel = {};
  function video(name) {
    if (reel[name]) return reel[name];
    const v = (reel[name] = document.createElement('video'));
    v.className = 'sx-tape'; v.preload = 'auto'; v.playsInline = true; v.setAttribute('playsinline', ''); v.src = 'img/' + name + '.mp4'; v.load();
    return v;
  }
  function playVideo(c, name) {
    const v = video(name);
    let good = false;
    return c.until((done) => {
      const end = (ok) => { good = ok; clearInterval(w); v.onended = v.onerror = null; done(); };
      let last = -1, stuck = 0;
      const w = setInterval(() => { if (c.off) return end(good); if (v.currentTime === last) stuck++; else { stuck = 0; last = v.currentTime; } if (stuck > (last > 0.1 ? 20 : 16)) end(last > 5); }, 400);   // never let a bad download hold up the night
      v.onended = () => end(true); v.onerror = () => end(false);
      v.muted = !snd.isOn(); v.volume = 1; try { v.currentTime = 0; } catch (e) {}
      const p = v.play(); if (p) p.catch(() => end(false));
      if (v.error) end(false);
    }).then(() => { v.pause(); return good || c.off; });
  }
  const ROLL = [['festWide', '9:15 PM', 1500], ['lanternGirls', '9:41 PM', 1650], ['ciderTent', '10:44 PM', 1100], ['stage', '11:31 PM', 1000], ['release', '11:40 PM', 1250]];
  SC[1] = async () => {
    const c = stage('sx-cut', '<div class="sx-tv"></div><div class="sx-im"></div><span class="sx-st"></span><i class="sx-fl"></i>');
    const im = c.$('.sx-im'), st = c.$('.sx-st'), fl = c.$('.sx-fl');
    ROLL.forEach((r) => { const i = new Image(); const d = document.createElement('div'); d.innerHTML = art.scene(r[0]); const s = d.querySelector('img'); if (s) i.src = s.src; });
    const snap = (html, t) => { if (c.off) return; im.innerHTML = html; st.textContent = '’16 10 14   ' + t; fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go'); GH.sfx.shutter(); };
    snd.music(null, 0, 400);
    im.hidden = true; c.$('.sx-tv').appendChild(video('tape'));
    await c.wait(900);
    if (!c.off) snd.room(0);
    await c.wait(500);
    if (await playVideo(c, 'tape')) {
      reel.tape.remove(); im.hidden = false;
      await c.wait(1300);
      if (!c.off) st.textContent = '’16 10 14   11:48 PM';
      await c.wait(1300);
    } else {
      reel.tape.remove(); im.hidden = false;
      snd.bed('place', 'a_fest', 0.9, 600); await c.wait(900);
      for (const [k, t, ms] of ROLL) { snap(art.scene(k), t); await c.wait(ms); }
      snd.bed('place', null, 0, 70);
      snap('', '11:48 PM');
      await c.wait(1500);
    }
    c.fx('buzz', 1); await c.wait(2700); c.fx('buzz', 0.8); await c.wait(2600);
    snd.room(1); music('theme');
    setTimeout(() => { UI().think('Mom’s old camcorder. It’s the last tape there is. I’ve watched it maybe forty times.'); UI().think('Everybody in Wren Hollow has a theory about that night. They’ve had a year to work on it.'); }, 1500);
    return c;
  };

  /* 12:40. "The moths." */
  SC[2] = async () => {
    const c = stage('sx-lamp', '', false);
    GH.sfx.flicker();
    await c.wait(1700);
    moth(); music('theme');
    setTimeout(() => UI().think('There’s a moth in here.'), 3600);
    return c;
  };

  /* 1:15. The room goes quiet, and her name lights up. */
  SC[3] = async () => {
    const c = stage('sx-dim', '', false);
    snd.music(null, 0, 150); snd.bed('room', null, 0, 90); snd.place(null);
    await c.wait(2600);
    UI().toast('gh', 'Juni Hale', 'is active now.', 'msg', 'p/juni'); GH.sfx.notify();
    await c.wait(2400);
    UI().think(E.st.acct === 'juni' ? 'I’m not the only one in here.' : 'That isn’t me.');
    await c.wait(3000);
    music('tense', 70000); setTimeout(() => snd.room(1), 9000);
    video('dream');
    return c;
  };

  /* 2:10. Sam nods off, and the tape keeps going past the end. */
  SC[4] = async () => {
    const c = stage('sx-lids', '<i class="sx-u"></i><i class="sx-d"></i><div class="sx-dr">' + art.scene('lakeLanterns') + '</div>');
    const lid = (k, ms) => { c.el.style.setProperty('--ms', ms + 'ms'); c.el.style.setProperty('--k', k); };
    const under = (hz, v) => { const x = snd.ctx(); if (!x) return; const f = x.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = hz; c.fx('buzz', v, { chain: [f] }); };
    root().classList.add('slp');
    c.leave = () => { lid(0, 130); root().classList.remove('slp'); snd.bed('place', null, 0, 200); snd.fx('chair', 1.1); snd.room(1); music('theme'); setTimeout(() => { UI().think('I fell asleep.'); if (dreamt) UI().think('That part isn’t on the tape.'); }, 1100); };
    let dreamt = false;
    snd.music(null, 0, 3000);
    await c.wait(500); lid(0.42, 1000); await c.wait(1300); lid(0.08, 380); await c.wait(1100);
    lid(0.62, 1100); await c.wait(1300); lid(0.3, 600); await c.wait(900);
    if (!c.off) { snd.room(0.2); snd.bed('place', 'a_lake', 0.9, 4000); }
    lid(1, 1500); await c.wait(1900);
    const dr = c.$('.sx-dr'), v = calm() ? null : video('dream');
    if (v) { dr.prepend(v); dr.classList.add('vid'); c.el.classList.add('dream'); snd.bed('place', null, 0, 1500); snd.room(0); dreamt = await playVideo(c, 'dream'); v.remove(); dr.classList.remove('vid'); }
    if (!dreamt && !c.off) {
      snd.bed('place', 'a_lake', 0.9, 1500);
      c.el.classList.add('dream'); await c.wait(2600);
      under(170, 0.9); await c.wait(2700); under(320, 1.2); await c.wait(2600); under(900, 1.6); await c.wait(1500);
    }
    c.hush(20); c.el.classList.remove('dream'); snd.bed('place', null, 0, 40);
    c.fx('buzz', 1.7); await c.wait(420);
    lid(1, 0); c.el.classList.add('wake');
    return c;
  };

  /* 3:05. The internet finds Sam. */
  const STORM = [
    ['msg', 'Unknown', 'is this sam hale', 1500], ['msg', 'Unknown', 'why didnt you pick up', 1100], ['terri', 'Terri Vance', 'mentioned you: “(9/14) So. Back to Sam.”', 800],
    ['msg', '(212) 555-0142', 'hi! i produce documentaries, do you have 5 min', 600], ['msg', 'Unknown', 'she called YOU', 520], ['phone', 'No Caller ID', 'Missed calls (4)', 440], ['msg', 'Unknown', 'where is she sam', 400],
    ['gh', '99+ people', 'mentioned you in a comment.', 340], ['msg', '(603) 555-0171', 'my kid went to school with her. shame on you', 300], ['msg', 'Unknown', 'answer the phone', 240], ['msg', 'Unknown', 'oh wait you dont do that', 240], ['gh', 'Message requests', '212 new', 220],
    ['msg', 'Unknown', 'SAM', 180], ['msg', 'Unknown', 'where were you', 170], ['phone', 'No Caller ID', 'Missed calls (11)', 160], ['msg', 'Unknown', 'look harder', 160], ['msg', 'Unknown', 'where were you sam', 160], ['msg', 'Unknown', 'LOOK HARDER', 1700],
  ];
  SC[5] = async () => {
    const c = stage('sx-veil', phone() + '<button class="sx-btn">Turn it face down</button>'), ph = c.$('.sx-ph'), b = c.$('.sx-btn');
    let down = false; b.onclick = () => { down = true; c.skip(); };
    clock(c, '2017-10-15 03:05'); snd.music(null, 0, 1500);
    ph.classList.add('lit'); await c.wait(700);
    for (const [who, name, text, ms] of STORM) {
      if (c.off) break;
      note(c, who, name, text); while (c.$('.sx-n').children.length > 6) c.$('.sx-n').lastChild.remove();
      GH.sfx.msg(); if (ms > 380) shortBuzz(c, 0.75); else if (Math.random() < 0.4) shortBuzz(c, 0.9);
      ph.classList.remove('jolt'); void ph.offsetWidth; ph.classList.add('jolt');
      if (ms < 600) c.el.classList.add('hard');
      await c.wait(ms);
    }
    if (!c.off) {
      c.$('.sx-n').innerHTML = ''; c.hush(40); await c.wait(1300);
      note(c, 'msg', 'Unknown', 'delancey st right? the one with the dead window boxes', 'now', 'hot'); shortBuzz(c, 0.9); GH.sfx.msg();
      await c.wait(5200);
    }
    if (down || !c.off) { ph.classList.add('flip'); snd.fx('hang', 0.9); await new Promise((r) => setTimeout(r, 1500)); }
    music('tense', 70000);
    setTimeout(() => UI().think('They have my street.'), 1600);
    return c;
  };

  /* 4:30. Everything on the wall, from the last thing back to the first. */
  SC[6] = async () => {
    const c = stage('sx-tour', '<p class="sx-t"></p>');
    music('theme', 60000); snd.bed('place', 'a_site', 0.3, 6000);
    c.leave = () => snd.bed('place', null, 0, 2500);
    await WALL().tour(c);
    return c;
  };

  /* ---------- a year of goodnights, on a phone nobody picks up ---------- */
  async function nights(door) {
    const c = stage('sx-dark', '<div class="sx-dk"></div>' + phone() + '<p class="sx-t"></p>'), ph = c.$('.sx-ph'), who = door ? 'Goodnight, Sam.' : 'Goodnight, baby.';
    snd.room(0); clock(c, '2017-10-15 06:12'); await c.wait(1100); c.el.classList.add('sx-on'); ph.classList.add('lit');
    const pin = door ? note(c, 'phone', 'Juni', 'Missed calls (6)', 'now', 'vmn') : note(c, 'phone', 'LUCKY STAR LNDRMT', 'Missed call. No message', 'now', 'vmn'); shortBuzz(c, 0.7); await c.wait(3200);
    const N = [['2017-10-15 23:41', who, 2600], ['2017-10-16 23:50', who, 1900], ['2017-10-19 23:38', who, 1100], ['2017-11-23 21:15', door ? 'I set your place. I don’t know why I did that.' : 'I set her place again. Come home if you can.', 2900], ['2017-12-24 23:10', door ? 'Your stocking is next to hers now.' : 'I hung it up again. I couldn’t not.', 2900], ['2018-01-11 23:30', who, 800], ['2018-02-20 23:44', who, 600], ['2018-03-14 23:20', who, 480], ['2018-04-30 23:55', who, 400], ['2018-06-09 23:59', door ? 'She’s 21 today. We lit one for you.' : 'She’d be 21. Goodnight, my girl.', 2700], ['2018-07-08 23:47', who, 420], ['2018-08-18 23:44', who, 380], ['2018-09-21 23:51', who, 380], ['2018-10-13 23:58', 'Tomorrow is a year. ' + who, 2600]];
    let p = null;
    for (const [t, x, ms] of N) { if (c.off) break; ph.classList.add('turn'); await c.wait(150); ph.classList.remove('turn'); if (p) p.remove(); clock(c, t); const d = Math.floor((E.parse(t) - E.parse('2017-10-15 06:12')) / 864e5); pin.querySelector('small').textContent = d < 1 ? 'today' : d < 30 ? d + ' days ago' : Math.floor(d / 30) + ' months ago'; p = note(c, 'diane', 'Mom', x); shortBuzz(c, 0.35); await c.wait(ms); }
    if (p) p.remove(); clock(c, '2018-10-14 23:30'); pin.querySelector('small').textContent = '1 year ago'; await c.wait(3200);
    note(c, 'gh', door ? 'samhale' : 'ninth.hours', 'posted for the first time in 365 days.', 'now', 'hot'); if (!c.off) { GH.sfx.notify(); shortBuzz(c, 0.9); }
    await c.wait(5200); setTimeout(() => leave(c), 70);
  }

  /* ---------- a good year ---------- */
  async function months(N) {
    const c = stage('sx-dark', '<div class="sx-dk"></div>' + phone() + '<p class="sx-t"></p>'), ph = c.$('.sx-ph');
    snd.room(0); clock(c, N[0][0]); await c.wait(1000); c.el.classList.add('sx-on'); ph.classList.add('lit');
    let p = null;
    for (const [t, who, name, x, ms] of N) { if (c.off) break; ph.classList.add('turn'); await c.wait(160); ph.classList.remove('turn'); if (p) p.remove(); clock(c, t); p = note(c, who, name, x); shortBuzz(c, 0.4); await c.wait(ms); }
    setTimeout(() => leave(c), 70);
  }

  /* ---------- the last lines ----------
     One photo and one sentence at a time. Click or press space to move on. under() runs in the dark, before it lifts. */
  const sentences = (t) => t.match(/[^.!?]+[.!?]+[”’"]?\s*|[^.!?]+$/g) || [t];
  async function film(D, en, under) {
    const lines = D.p(en.c), shots = D.film(en.c).map((s) => { const [v, bed, cues] = s.split('|'); return { v, bed, cues: (cues || '').split(',').filter(Boolean).map((q) => { const m = q.match(/^(\w+)@(\d+)(?:\+(\d+))?$/); return { n: m[1], k: +m[2], ms: +(m[3] || 0) }; }) }; });
    const c = stage('sx-film', '<div class="fm-p"></div><div class="fm-v"></div><div class="fm-t"></div><div class="fm-h"></div>'), P = c.$('.fm-p'), T = c.$('.fm-t'), H = c.$('.fm-h');
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, vids = {};
    let next = null, rush = false;
    const on = () => { rush = true; if (next) next(); };
    const key = (e) => { if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') { e.preventDefault(); on(); } };
    addEventListener('keydown', key); c.el.addEventListener('click', (e) => { if (!e.target.closest('.sx-skip')) on(); });
    c.leave = () => removeEventListener('keydown', key);
    const hold = (ms) => c.until((r) => { const t = setTimeout(r, ms); next = () => { clearTimeout(t); r(); }; }).then(() => { next = null; });
    /* a clip, with its first frame behind it in case it can't play */
    const vid = (k) => {
      if (!k || vids[k]) return vids[k];
      const p = 'img/film/' + k, i = new Image(); i.src = p + '.jpg'; i.alt = '';
      if (calm) return (vids[k] = i);
      const v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'auto'; v.poster = p + '.jpg'; v.src = p + '.mp4';
      v.onerror = () => { vids[k] = i; if (v.parentNode) v.replaceWith(i); };
      return (vids[k] = v);
    };
    shots.forEach((s) => { if (s.bed) snd.load(s.bed); s.cues.forEach((q) => snd.load(q.n)); });
    vid(shots[0].v);
    /* sounds and voices go off with the sentence they belong to. what's said is written underneath */
    let talk = 0, ht = 0, gen = 0;
    const cue = (s, k) => s.cues.filter((q) => q.k === k).forEach(async (q) => {
      const g = gen; if (q.ms) await c.wait(q.ms); if (c.off || g !== gen) return;
      const said = GH.S.heard[q.n], d = (snd.AUD[q.n] || { d: 0 }).d * 1000;
      if (q.n === 'stop') { const v = last && last.querySelector('video'); if (v) v.pause(); return; }
      c.vo(q.n, said ? 1 : 0.85); talk = Math.max(talk, performance.now() + d);
      if (!said) return;
      clearTimeout(ht); H.textContent = said; H.classList.add('in'); ht = setTimeout(() => H.classList.remove('in'), d + 500);
    });
    let last = null, n = 0;
    const show = (name, cls = '') => {
      const old = last; last = document.createElement('div'); last.className = 'fm-i ' + cls + (n++ % 2 ? ' b' : ''); if (typeof name === 'string') last.innerHTML = name ? art.scene(name) : ''; else if (name) { last.appendChild(name); if (name.play) { name.currentTime = 0; name.play().catch(() => {}); } }
      P.appendChild(last); void last.offsetWidth; last.classList.add('in'); if (old) { old.classList.add('out'); setTimeout(() => old.remove(), 2200); }
    };
    snd.room(0); await c.wait(1100);
    for (let i = 0; i < lines.length && !c.off; i++) {
      if (!lines[i]) continue;
      const s = shots[i], nx = shots.find((x, j) => j > i && lines[j]);
      gen++; talk = 0; show(vid(s.v) || ''); if (!c.off) snd.bed('place', s.bed || null, 0.6, 1800);
      if (nx) vid(nx.v); cue(s, 0);
      await hold(1500); rush = false;
      const S = sentences(lines[i]); T.innerHTML = `<p>${S.map((x) => `<span>${esc(x)}</span>`).join('')}</p>`; const spans = [...T.querySelectorAll('span')];
      for (let k = 0; k < spans.length && !c.off; k++) { void spans[k].offsetWidth; spans[k].classList.add('in'); cue(s, k + 1); if (k < spans.length - 1 && !rush) await hold(900 + S[k].length * 46); }
      await c.wait(250); rush = false; await hold(Math.max(2600 + S[S.length - 1].length * 48, talk - performance.now() + 900));
      T.firstChild.classList.add('out'); gen++; clearTimeout(ht); H.classList.remove('in'); c.hush(900); await c.wait(620); T.innerHTML = '';
    }
    if (D.pic && !c.off) {
      show(D.pic[0], 'lit'); GH.sfx.msg(); snd.bed('place', 'a_birds', 0.5, 2500); await hold(2400);
      T.innerHTML = `<p class="fm-m"><span>${esc(D.pic[2])}</span><small>${esc(D.pic[1])}</small></p>`; T.querySelector('span').classList.add('in'); await hold(7000);
    }
    if (D.post && !c.off) {
      show(''); snd.bed('place', null, 0, 900); await hold(3400);
      T.innerHTML = `<div class="fm-c"><div class="ep-h">${art.avatar({ img: D.post[0] }, 40)}<span><b>${esc(D.post[1])}</b><small>${esc(D.post[2])}</small></span></div><p>${esc(D.post[3])}</p><div class="ep-c">${art.avatar({ img: 'diane' }, 28)}<span><b>Diane Hale</b> ${esc(D.post[4])}</span></div></div>`;
      const card = T.firstChild; void card.offsetWidth; card.classList.add('in'); GH.sfx.notify(); await hold(4600); card.classList.add('re'); GH.sfx.msg(); await hold(6200); card.classList.remove('in');
    }
    if (last) last.classList.add('out'); T.innerHTML = ''; snd.bed('place', null, 0, 1400); await c.wait(1500);
    under(); setTimeout(() => leave(c), 260);
  }

  /* ---------- the moth ---------- */
  let bug = null;
  function moth(life = 75000) {
    if (bug || calm()) return;
    const host = document.getElementById('shell'), m = document.createElement('div');
    m.id = 'moth'; m.setAttribute('aria-hidden', 'true'); m.innerHTML = '<i class="ml"></i><i class="mr"></i>';
    host.appendChild(m);
    let x = innerWidth + 50, y = innerHeight * 0.3, a = -80, tx = 0, ty = 0, fly = true, last = performance.now(), still = 0, turn = 0, gone = false, born = last;
    const mouse = { x: -999, y: -999 };
    const go = (nx, ny) => { tx = nx; ty = ny; fly = true; m.classList.add('fl'); if (!document.hidden) snd.fx('paper', 0.12, { rate: 2.4 }); };
    const spot = () => go(innerWidth * (0.15 + Math.random() * 0.7), innerHeight * (0.16 + Math.random() * 0.55));
    const mv = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    addEventListener('pointermove', mv);
    const end = () => { removeEventListener('pointermove', mv); m.remove(); bug = null; };
    bug = { end };
    go(innerWidth * 0.62, innerHeight * 0.34);
    const step = (now) => {
      if (!bug) return;
      const dt = Math.min(50, now - last) / 1000; last = now;
      if (fly) {
        const dx = tx - x, dy = ty - y, d = Math.hypot(dx, dy), v = Math.min(520, 90 + d * 1.9), wob = Math.min(1, d / 160);
        x += (dx / (d || 1)) * v * dt + Math.sin(now / 71) * 210 * wob * dt; y += (dy / (d || 1)) * v * dt + Math.cos(now / 53) * 260 * wob * dt;
        a = (Math.atan2(dy, dx) * 180) / Math.PI + 90 + Math.sin(now / 90) * 28 * wob;
        if (d < 9) { if (gone) return end(); fly = false; still = 1200 + Math.random() * 3500; m.classList.remove('fl'); }
      } else if ((still -= dt * 1000) < 0) {
        const r = (a * Math.PI) / 180; x += Math.sin(r) * 15 * dt; y -= Math.cos(r) * 15 * dt; a += turn * dt;
        if (still < -2600) { still = 900 + Math.random() * 4000; turn = Math.random() * 60 - 30; if (Math.random() < 0.18) spot(); }
      }
      if (!gone && !fly && Math.hypot(mouse.x - x, mouse.y - y) < 85) spot();
      if (!gone && now - born > life) { gone = true; go(-90, innerHeight * 0.2); }
      m.style.transform = `translate(${x}px, ${y}px) rotate(${a}deg)`;
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  GH.SC = {
    async play(n) { if (cur) { const o = cur; o.skip(); } if (bug && n > 2) bug.end(); if (!SC[n]) return; const c = await SC[n](); setTimeout(() => leave(c), 70); },
    skip: () => cur && cur.skip(), moth, glyph: g, video, nights, months, film, get on() { return !!cur; },
  };
})();
