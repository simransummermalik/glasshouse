/* Glasshouse — the shell: title, intro, desktop, dock, toasts, thoughts, chapter cards, endings. */
(function () {
  const GH = window.GH, E = GH.E, A = GH.A, S = GH.S, art = GH.art;
  const UI = (GH.UI = {});
  const $ = (s, r = document) => r.querySelector(s);
  const esc = art.esc, ic = art.icon;
  const st = () => E.st;
  const APPS = [['gh', 'Glasshouse'], ['mail', 'Mail'], ['drift', 'Driftback'], ['photos', 'Photos'], ['map', 'Maps'], ['wave', 'Reel']];
  const NAME = Object.fromEntries(APPS);
  const DEF = { gh: 'home' };
  const snd = GH.snd, WALL = () => GH.WALL;
  let todoOn = false;
  const hist = {};
  const last = { top: '', dock: '', win: '', head: '', key: '' };
  const scrollMem = {};
  let shellOn = false;
  const NAT = { photos: 1, wave: 1 };
  const WEB = { gh: 'Glasshouse', mail: 'Inbox', drift: 'Driftback', map: 'Maps' };
  let lastWeb = 'gh';

  /* Patch the live DOM instead of replacing it, so images and scroll don't flicker. */
  const keyOf = (n) => (n.nodeType === 1 ? n.dataset.seen || n.dataset.k || n.id || '' : '');
  function morph(a, b) {
    if (a.nodeType !== 1) { if (a.data !== b.data) a.data = b.data; return; }
    for (const { name, value } of [...b.attributes]) if (a.getAttribute(name) !== value) a.setAttribute(name, value);
    for (const { name } of [...a.attributes]) if (!b.hasAttribute(name)) a.removeAttribute(name);
    kids(a, b);
    if (a.tagName === 'INPUT' && a.type !== 'range' && a.value !== b.value) a.value = b.value;
    if (a.tagName === 'SELECT') a.value = b.value;
  }
  const same = (x, y) => x.nodeName === y.nodeName && keyOf(x) === keyOf(y);
  function kids(a, b) {
    const N = [...b.childNodes];
    N.forEach((want, i) => {
      const cur = a.childNodes[i], k = keyOf(want);
      if (!cur) { a.appendChild(want); return; }
      if (same(cur, want)) { morph(cur, want); return; }
      if (k) {
        let f = cur.nextSibling;
        while (f && !same(f, want)) f = f.nextSibling;
        a.insertBefore(f || want, cur);
        if (f) morph(f, want);
      } else a.replaceChild(want, cur);
    });
    while (a.childNodes.length > N.length) a.lastChild.remove();
  }

  /* ---------------- render ---------------- */
  UI.render = () => {
    if (!shellOn) return;
    if (!NAME[st().app]) st().app = 'gh';
    const app = st().app;
    WALL().collect(false);
    const top = topHtml();
    if (top !== last.top) { $('#top').innerHTML = top; last.top = top; }
    const dock = dockHtml();
    if (dock !== last.dock) { $('#dock').innerHTML = dock; last.dock = dock; }
    const route = st().routes[app] || '';
    const prev = art.ids();
    art.ids(1e6);
    let body;
    try { body = A.render(app); } catch (e) { console.error(e); body = `<div class="empty">${ic('info')}<b>Something went wrong here.</b><span>${esc(e.message)}</span></div>`; }
    art.ids(prev);
    const html = `<div class="app app-${app}">${body}</div>`;
    const key = app + '|' + route;
    let rebuilt = false;
    if (html !== last.win) {
      const winB = $('#win-b');
      saveScroll();
      const f = saveFocus();
      if (last.key === key && winB.firstElementChild) { const t = document.createElement('div'); t.innerHTML = html; kids(winB, t); }
      else winB.innerHTML = html;
      last.win = html;
      rebuilt = true;
      restoreScroll(key);
      restoreFocus(f);
      observe();
    }
    if (last.key !== key && last.key.split('|')[0] !== app) { const w = $('#win'); w.classList.remove('pop'); void w.offsetWidth; w.classList.add('pop'); }
    last.key = key;
    if (WEB[app]) lastWeb = app;
    const head = WEB[app] ? browserHtml(app, route) : nativeHtml(app);
    $('#shell').dataset.kind = WEB[app] ? 'web' : 'native';
    if (head !== last.head) { $('#win-h').innerHTML = head; last.head = head; }
    $('#win').dataset.app = app;
    A.after(app, rebuilt);
    E.flushViews();
    checkObj();
    todo();
    dawn();
  };
  /* the sky outside starts to change before seven */
  function dawn() {
    const k = Math.max(0, Math.min(1, (st().clock - 1722) / 85));
    let d = $('#dawn');
    if (!d) { d = document.createElement('div'); d.id = 'dawn'; $('#root').appendChild(d); }
    d.style.opacity = k * 0.85;
    snd.bed('dawn', k > 0.05 ? 'a_birds' : null, k * 0.9, 4000);
  }
  /* the sticky note on the taskbar */
  function todo() {
    let n = $('#todo');
    if (!n) { n = document.createElement('div'); n.id = 'todo'; $('#root').appendChild(n); }
    n.hidden = !todoOn || !shellOn;
    if (n.hidden) return;
    const h = E.objectives().map((o) => { const c = st().hints[o.i] || 0; return `<li class="${o.ok ? 'ok' : ''}">${esc(o.t)}${!o.ok && c ? `<ol>${o.hints.slice(0, c).map((x) => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}${!o.ok && c < o.hints.length ? `<button data-act="hint" data-arg="${o.i}">${c ? 'another hint' : 'hint'}</button>` : ''}</li>`; }).join('');
    const html = `<button class="td-x" data-act="todo" aria-label="Close">${ic('close')}</button><ul>${h || '<li>Nothing right now.</li>'}</ul>`;
    if (n._h !== html) { n.innerHTML = html; n._h = html; }
  }
  function saveScroll() {
    $('#win-b').querySelectorAll('[data-sc]').forEach((el) => {
      scrollMem[last.key + '|' + el.dataset.sc] = { top: el.scrollTop, bottom: el.scrollHeight - el.scrollTop - el.clientHeight < 48 };
    });
  }
  function restoreScroll(key) {
    $('#win-b').querySelectorAll('[data-sc]').forEach((el) => {
      const m = scrollMem[key + '|' + el.dataset.sc];
      if (el.hasAttribute('data-bottom')) { if (!m || m.bottom) el.scrollTop = el.scrollHeight; else el.scrollTop = m.top; }
      else el.scrollTop = m ? m.top : 0;
    });
  }
  function saveFocus() {
    const a = document.activeElement;
    if (!a || !a.dataset || !a.dataset.keep) return null;
    let s = null, e = null;
    try { s = a.selectionStart; e = a.selectionEnd; } catch (er) {}
    return { k: a.dataset.keep, s, e };
  }
  function restoreFocus(f) {
    if (!f) return;
    const el = $(`#win-b [data-keep="${f.k}"]`);
    if (!el) return;
    el.focus({ preventScroll: true });
    try { if (f.s != null) el.setSelectionRange(f.s, f.e); } catch (er) {}
  }
  let io = null;
  function observe() {
    if (!('IntersectionObserver' in window)) { $('#win-b').querySelectorAll('[data-seen]').forEach((el) => A.seen(el.dataset.seen)); return; }
    if (io) io.disconnect();
    io = new IntersectionObserver((ents) => {
      ents.forEach((en) => { if (en.isIntersecting && en.intersectionRatio > 0.3) { io.unobserve(en.target); A.seen(en.target.dataset.seen); } });
    }, { threshold: [0, 0.35, 0.6] });
    $('#win-b').querySelectorAll('[data-seen]').forEach((el) => { if (!st().seen[el.dataset.seen]) io.observe(el); });
  }

  /* browser: tabs, address, bookmarks */
  function url(app, r) {
    const num = (s) => String(art.hash(s) % 9e9).padStart(10, '1');
    if (app === 'gh') {
      const [v, a] = r.split('/'), T = GH.W.threads[a], P = GH.W.people;
      const h = (id) => (P[id] ? P[id].h : id);
      return ['glasshouse.app', { p: '/' + h(a), post: '/' + h((A.POST[a] || {}).by) + '/posts/' + num(a || ''), inbox: '/messages' + (T ? '/t/' + num(a) : ''), notif: '/notifications', search: '/search?q=' + encodeURIComponent(A.ui.q.trim()), g: a === 'swap' ? '/groups/wh-swap-and-sell' : '/groups/bring-juni-home', album: '/mothhours/albums/' + num('box'), events: '/events', market: '/marketplace' + (a ? '/item/' + num(a) : ''), groups: '/groups', pages: '/pages', saved: '/saved', memories: '/memories', settings: '/settings' + (a ? '/' + { sched: 'posts', sec: 'security', acct: 'account' }[a] : ''), reset: '/recover/reset?u=juniper.hale&n=' + num('reset') }[v] || '/'];
    }
    if (app === 'mail') return ['mail.halcottmail.com', '/u/0/#inbox' + (r ? '/' + art.hash(r).toString(36) + 'xQ' : '')];
    if (app === 'drift') { const [id, c] = r.split('@'), D = GH.W.drift.find((d) => d.id === id); return ['driftback.org', D ? '/web/' + (D.caps.length ? D.caps[c == null ? D.caps.length - 1 : +c].replace(/\D/g, '') + '00/' : '*/') + D.url : '/']; }
    return ['maps.openatlas.org', r ? '/place/' + r : '/@44.3098,-71.5488,15z'];
  }
  function browserHtml(app, route) {
    const n = { gh: E.unreadTotal(), mail: E.mailUnread() };
    const title = (k) => (k === 'mail' ? `Inbox (${n.mail + 7}) - s.hale@halcottmail.com` : n[k] ? `(${n[k]}) ${WEB[k]}` : WEB[k]);
    const [host, path] = url(app, route || '');
    return `<div class="br-t">${Object.keys(WEB).map((k) => `<button class="bt ${k === app ? 'on' : ''}" data-act="open" data-arg="${k}"><span class="fav">${art.appIcon(k)}</span><span class="bt-n">${title(k)}</span><span class="bt-x">${ic('close')}</span></button>`).join('')}<button class="bt-p" data-act="nah" aria-label="New tab">${ic('plus')}</button><span class="wc"><i></i><i></i><i></i></span></div>
      <div class="br-u"><button data-act="hback" aria-label="Back">${ic('back')}</button><button class="off" aria-label="Forward">${ic('fwd')}</button><button data-act="nah" aria-label="Reload">${ic('reload')}</button><div class="br-a">${ic('lock')}<span><b>${host}</b>${esc(path)}</span>${ic('starO')}</div><button data-act="pause" aria-label="Menu">${ic('more')}</button></div>
      <div class="br-b">${['Reel 3 cue sheet', 'Longshadow drive', 'freesound', 'HCU Online Banking', 'halcott transit', 'dentist??'].map((x, i) => `<span data-act="nah">${ic(i > 3 ? 'globe' : i === 3 ? 'lock' : i === 2 ? 'sound' : 'file')}${x}</span>`).join('')}</div>`;
  }
  function nativeHtml(app) {
    const c = A.crumb(app);
    return `<div class="nt-t"><span class="fav">${art.appIcon(app)}</span><span>${app === 'photos' ? (c ? esc(c) + ' - Photos' : 'Photos') : 'voicemail_juni_1014.wav - Reel'}</span><span class="wc"><button data-act="winx" aria-label="Minimize"></button><i></i><button data-act="winx" aria-label="Close"></button></span></div>`;
  }

  /* taskbar */
  function topHtml() {
    const ob = E.currentObj();
    const now = E.now(), d = new Date(now);
    return `<button class="tb-ob ${ob ? '' : 'none'}" data-act="todo" title="To do"><span class="tb-k">${ic(ob ? 'pin' : 'check')}</span><span class="tb-ot">${ob ? esc(ob.t) : 'Nothing on the list'}</span></button>
      <div class="tb-r"><button class="tb-i" data-act="sound" aria-label="Sound">${ic(st().sound ? 'sound' : 'mute')}</button><span class="tb-i hide-s">${ic('wifi')}</span><span class="tb-clock"><b>${E.fmtClock(now)}</b><span>${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}</span></span><button class="tb-i only-s" data-act="pause" aria-label="Menu">${ic('more')}</button></div>`;
  }
  function dockHtml() {
    const app = st().app;
    const b = { gh: E.unreadTotal(), mail: E.mailUnread() };
    const it = (k, n, on, cls, bd) => `<button class="dk ${cls} ${on ? 'on' : ''}" data-act="open" data-arg="${k === 'web' ? lastWeb : k}" aria-label="${n}" title="${n}"><span class="dk-i">${art.appIcon(k)}</span>${bd ? `<b class="bdg">${bd > 99 ? '99+' : bd}</b>` : ''}</button>`;
    return `<button class="dk dk-s" data-act="pause" aria-label="Menu" title="Menu"><i></i></button>${it('web', 'Browser', !!WEB[app], 'dk-w', 0)}${APPS.filter(([k]) => k !== 'wave' || E.has('reel_open')).map(([k, n]) => it(k, n, k === app, WEB[k] ? 'dk-m' : '', b[k])).join('')}<button class="dk dk-wall${WALL().news() ? ' hot' : ''}" data-act="wall" title="Look up at the wall" aria-label="Look up at the wall"><span class="dk-i">${art.appIcon('wall')}</span><span class="dk-l">Look up</span>${WALL().news() ? `<b class="bdg">${WALL().news()}</b>` : ''}</button>`;
  }

  /* ---------------- navigation ---------------- */
  UI.open = (app, route) => {
    if (app === 'book') { WALL().up(); return; }
    if (!NAME[app]) return;
    WALL().down();
    A.ui.menu = false;
    if (route != null) {
      if (app === 'gh') route = ghRoute(route);
      const cur = st().routes[app];
      if (cur !== route) { (hist[app] = hist[app] || []).push(cur); if (hist[app].length > 40) hist[app].shift(); st().routes[app] = route; }
    } else if (app === st().app && st().routes[app] !== (DEF[app] || '')) {
      (hist[app] = hist[app] || []).push(st().routes[app]);
      st().routes[app] = DEF[app] || '';
    }
    st().app = app;
    GH.sfx.click();
    E.changed();
  };
  UI.back = (app = st().app) => {
    const h = hist[app];
    st().routes[app] = h && h.length ? h.pop() : DEF[app] || '';
    E.changed();
  };
  function ghRoute(r) {
    if (r.startsWith('inbox/')) {
      const need = A.thAcct(r.slice(6));
      if (need && need !== st().acct) {
        if (need === 'juni' && (!E.has('reset_done') || E.has('lockedout'))) return 'inbox';
        st().acct = need;
      }
    }
    if (r === 'reset' && st().acct !== 'sam' && !E.has('reset_done')) st().acct = 'sam';
    return r;
  }
  UI.live = () => shellOn && $('#over').hidden;
  UI.shell = () => shellOn;
  UI.isOpenThread = (th) => shellOn && st().app === 'gh' && st().routes.gh === 'inbox/' + th && !document.hidden;

  /* ---------------- toasts, thoughts, flashes ---------------- */
  UI.toast = (app, title, body, kind, arg) => {
    const box = $('#toasts');
    if (!box) return;
    const el = document.createElement('button');
    el.className = 'toast' + (kind ? ' t-' + kind : '');
    const from = { gh: 'glasshouse.app', mail: 'mail.halcottmail.com', drift: 'driftback.org', map: 'maps.openatlas.org', photos: 'Photos', book: 'The wall', wave: 'Reel' }[app] || 'glasshouse.app';
    el.innerHTML = `<span class="to-h"><span class="fav">${art.appIcon(WEB[app] ? 'web' : app === 'book' ? 'wall' : app)}</span>${from}<span class="to-x">${ic('close')}</span></span><span class="to-b"><b>${esc(title)}</b><span>${esc(body || '')}</span></span>`;
    let t;
    const dismiss = () => { clearTimeout(t); el.classList.remove('in'); el.classList.add('out'); setTimeout(() => el.remove(), 380); };
    el.onclick = () => {
      if (app === 'gh') UI.open('gh', arg ? (arg.includes('/') ? arg : 'inbox/' + arg) : undefined);
      else if (app === 'mail') UI.open('mail', arg || undefined);
      else if (app === 'photos') UI.open('photos', arg || undefined);
      else UI.open(app);
      dismiss();
    };
    box.prepend(el);
    while (box.children.length > 3) box.lastChild.remove();
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));
    t = setTimeout(dismiss, kind === 'clue' || kind === 'ev' ? 3800 : 6000);
  };
  /* something new came out of the printer */
  UI.printed = (ids) => {
    const box = $('#toasts'), C = GH.W.cards, el = document.createElement('button');
    el.className = 'toast t-print';
    el.innerHTML = `<span class="pt-p">${ids.slice(0, 3).map((k) => `<span>${C[k].html || A.media(C[k].img)}</span>`).join('')}</span><span class="pt-t"><b>${ids.length === 1 ? 'Printed one' : 'Printed ' + ids.length} for the wall</b><span>Look up</span></span>`;
    let t; const off = () => { clearTimeout(t); el.classList.remove('in'); el.classList.add('out'); setTimeout(() => el.remove(), 380); };
    el.onclick = () => { off(); WALL().up(); };
    box.prepend(el); while (box.children.length > 3) box.lastChild.remove();
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));
    t = setTimeout(off, 5200);
  };
  const tq = [];
  let tBusy = false, tTimer = 0, tEnd = null;
  UI.think = (text) => { if (!text) return; tq.push(text); if (!tBusy) nextThought(); };
  function nextThought() {
    const t = tq.shift();
    const el = $('#thought');
    if (!t) { tBusy = false; return; }
    tBusy = true;
    el.innerHTML = `<p>${esc(t)}</p>`;
    el.classList.add('in');
    const dur = Math.max(3400, t.length * 62) * (E.speed || 1);
    tEnd = () => { clearTimeout(tTimer); tEnd = null; el.classList.remove('in'); setTimeout(nextThought, 500 * (E.speed || 1)); };
    tTimer = setTimeout(tEnd, dur);
  }
  UI.flash = (text) => {
    const el = $('#flash');
    el.innerHTML = `${ic('check')}<span>${esc(text)}</span>`;
    el.classList.remove('in'); void el.offsetWidth; el.classList.add('in');
  };
  let lastObj = null;
  function checkObj() {
    const ob = E.currentObj();
    const k = ob ? ob.ch + ':' + ob.t : 'none:' + st().ch;
    if (lastObj !== null && k !== lastObj) {
      const p = $('.tb-ob');
      if (p) { p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump'); }
      if (lastObj.split(':')[0] === String(st().ch)) GH.sfx.done();
    }
    lastObj = k;
  }

  /* ---------------- modal + overlay ---------------- */
  UI.modal = (html, cls = '') => {
    const m = $('#modal');
    m.innerHTML = `<div class="md-bg" data-act="mclose"></div><div class="md ${cls}" role="dialog" aria-modal="true">${html}</div>`;
    m.hidden = false;
    requestAnimationFrame(() => m.classList.add('in'));
  };
  UI.closeModal = () => { const m = $('#modal'); m.classList.remove('in'); m.hidden = true; m.innerHTML = ''; };
  function over(html, cls = '') {
    const o = $('#over');
    o.className = cls;
    o.innerHTML = html;
    o.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => o.classList.add('in')));
    return o;
  }
  function closeOver(ms = 700) {
    return new Promise((res) => {
      const o = $('#over');
      o.classList.remove('in');
      setTimeout(() => { o.hidden = true; o.innerHTML = ''; res(); }, ms * (E.speed || 1));
    });
  }

  UI.chapterCard = (n) => new Promise((res) => {
    WALL().down();
    if (n) { snd.music(n === 3 || n === 5 ? 'tense' : 'theme', 0.75, 1500); clearTimeout(UI.mt); UI.mt = setTimeout(() => snd.music(null, 0, 9000), n === 3 || n === 5 ? 70000 : 42000); }
    const C = S.chapters[n];
    const t = E.fmtClock(E.parse(E.clockMin(C.time)));
    const o = over(`<div class="cc"><div class="cc-art">${art.scene(C.scene)}</div><div class="cc-in"><time>${t}</time><h1>${esc(C.t)}</h1><p>${esc(C.line)}</p><button class="cc-go">Continue</button></div></div>`, 'ov-cc');
    GH.sfx.chapter();
    let done = false;
    const fin = () => { if (done) return; done = true; closeOver(800).then(res); };
    o.querySelector('.cc-go').onclick = fin;
    if (E.speed && E.speed < 0.5) setTimeout(fin, 5);
  });

  /* ---------------- title, intro ---------------- */
  function title() {
    shellOn = false; todoOn = false;
    WALL().down(); snd.place(null); snd.stopClip();
    $('#shell').hidden = true;
    const has = E.hasSave();
    const found = E.endingsFound();
    over(`<div class="ti"><header class="ti-bar"><div><b>glasshouse</b><span>Sign Up</span></div></header><div class="ti-m"><div class="ti-l"><h1>See what your neighbors are up to.</h1><div class="ti-p">${art.scene('lakeLanterns')}</div><p class="ti-c">Lantern Night, Wren Hollow NH. Photo: Juni Hale</p></div><div class="ti-r"><div class="ti-box"><div class="ti-u">${art.avatar({ img: 'sam' }, 72)}<span><b>Sam Hale</b><small>${has ? 'Last active tonight' : 'Last login: October 2025'}</small></span></div>${has ? `<button class="btn pri wide" data-act="tcont">Continue as Sam</button><button class="btn wide ${A.ui.newConfirm ? 'warn' : ''}" data-act="tnew">${A.ui.newConfirm ? 'Sure? This erases your saved night.' : 'Start over'}</button>` : `<button class="btn pri wide" data-act="tnew">Continue as Sam</button>`}<button class="ti-sn" data-act="fs"><i class="mi-c${UI.fs ? ' on' : ''}">${UI.fs ? ic('check') : ''}</i>Full screen (best way to play)</button><button class="ti-sn" data-act="sound">${ic(st().sound ? 'sound' : 'mute')}Sound is ${st().sound ? 'on' : 'off'}</button></div>${found.length ? `<div class="ti-box ti-e"><b>Endings found (${found.length} of 4)</b>${found.map((id) => `<span>${esc(S.endings[id].t)}</span>`).join('')}</div>` : ''}<div class="ti-n"><b>About this game.</b> A mystery for one player. A year ago your sister disappeared from a dock on Lake Ashby. Tonight her account posted. About three hours. Saves as you go. Wear headphones, there are things you can only hear.<br><br>Deals with grief, a missing person, a death and threats of violence. Nothing graphic. Everyone in it is made up.</div></div></div><footer class="ti-f"><span>English (US)</span> <a data-act="credits">Photo credits</a> <span>Privacy</span> <span>Terms</span> <span>Glasshouse © 2026</span></footer></div>`, 'ov-ti');
  }
  UI.fs = matchMedia('(hover: hover) and (min-width: 900px)').matches;
  const goFs = () => { if (UI.fs && !document.fullscreenElement && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {}); };
  function intro() {
    return new Promise((res) => {
      const o = over(`<div class="io"><div class="io-l"></div><div class="io-f"><span class="io-h">Click to continue</span><button class="io-skip">Skip</button></div></div>`, 'ov-io');
      const L = o.querySelector('.io-l');
      let i = 0, t = 0, fin = false;
      const end = () => { if (fin) return; fin = true; clearTimeout(t); closeOver(900).then(res); };
      const step = () => {
        clearTimeout(t);
        if (i >= S.intro.length) return end();
        const line = S.intro[i++];
        if (i === 2) snd.fx('buzz', 0.9);
        if (i === S.intro.length) setTimeout(() => GH.sfx.notify(), 500);
        const old = L.querySelector('p');
        if (old) { old.classList.add('out'); setTimeout(() => old.remove(), 700); }
        const p = document.createElement('p');
        p.textContent = line;
        L.appendChild(p);
        requestAnimationFrame(() => requestAnimationFrame(() => p.classList.add('in')));
        t = setTimeout(step, Math.max(2800, line.length * 62) * (E.speed || 1));
      };
      o.querySelector('.io').onclick = (e) => { if (e.target.closest('.io-skip')) return end(); step(); };
      setTimeout(step, 600 * (E.speed || 1));
    });
  }
  function showShell() {
    shellOn = true;
    $('#shell').hidden = false;
    last.top = last.dock = last.win = last.head = '';
    GH.sfx.setOn(st().sound);
    snd.room(1);
    UI.render();
  }
  async function newGame() {
    A.ui.newConfirm = 0;
    goFs(); snd.music('theme', 0.8, 1200); clearTimeout(UI.mt); UI.mt = setTimeout(() => snd.music(null, 0, 9000), 52000);
    E.newGame();
    await intro();
    await UI.chapterCard(0);
    E.begin();
    st().app = 'gh';
    st().routes.gh = 'home';
    showShell();
    await E.wait(900);
    UI.toast('gh', 'juniper.hale', 'posted for the first time in 365 days', 'msg', 'post/j_new');
    GH.sfx.notify();
    await E.wait(1500);
    UI.think('That’s Juni’s account.');
  }
  function cont() {
    goFs();
    over('', '');
    closeOver(10);
    showShell();
    E.resume();
    E.changed();
  }

  /* ---------------- ending ---------------- */
  /* ---------------- phone calls ---------------- */
  function ring({ name, num, no, limit }) {
    return new Promise((res) => {
      snd.stopClip();
      const stop = GH.sfx.ring(), c = document.createElement('div');
      let done = false, to = 0;
      const end = (v) => { if (done) return; done = true; clearTimeout(to); if (stop) stop(); c.remove(); res(v); };
      c.className = 'call';
      c.innerHTML = `<div class="to-h"><span class="fav">${art.appIcon('phone')}</span>Phone Link · Sam’s phone</div><div class="call-b"><span class="call-n">${name}</span><span>${num}</span><small>Incoming call…</small></div><div class="call-a"><button data-c="0">Decline</button><button data-c="1">Answer</button></div>`;
      document.body.appendChild(c);
      requestAnimationFrame(() => requestAnimationFrame(() => c.classList.add('in')));
      c.onclick = (ev) => { const b = ev.target.closest('[data-c]'); if (!b) return; if (b.dataset.c === '1') return end(true); if (no) { UI.think(no); b.remove(); } else end(false); };
      if (limit) to = setTimeout(() => end(false), limit);
    });
  }
  const timer = (T) => { const t0 = Date.now(); return setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); T.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }, 500); };
  UI.call = async (k) => {
    if (k !== 'threat') return;
    if (E.speed && E.speed < 0.5) { E.act(['mail', 'm_threat']); return; }
    const yes = await ring({ name: 'No Caller ID', num: 'Unknown number', limit: 30000 });
    if (yes) {
      const L = GH.W.mail.m_threat.lines, at = [1.5, 4.6, 7.4, 10.4, 13.6];
      snd.duck(0.1); snd.music(null, 0, 600);
      const o = over('<div class="io ph1 bad"><div class="ph1-t">No Caller ID <span>0:00</span></div><div class="io-l"></div></div>', 'ov-io'), P = o.querySelector('.io-l'), tk = timer(o.querySelector('.ph1-t span'));
      const show = (x) => { const old = P.querySelector('p'); if (old) old.remove(); const p = document.createElement('p'); p.className = 'in'; p.textContent = x; P.appendChild(p); };
      await new Promise((r) => { let i = 0; snd.clip('v_threat', (t) => { if (t == null) return r(); while (i < L.length && t >= at[i]) show(L[i++]); }); });
      clearInterval(tk);
      await closeOver(200);
      await E.wait(1500);
      UI.think('He drives past the house.');
      UI.think('There was a radio going behind him. I’ve heard that voice.');
    }
    E.act(['mail', 'm_threat']);
  };
  UI.event = async (k) => {
    if (k !== 'knock' || (E.speed && E.speed < 0.5)) return;
    snd.music(null, 0, 500); snd.stopClip();
    snd.fx('knock', 1.2);
    await E.wait(5200); UI.think('Nobody knocks at 3 AM.');
    await E.wait(6500); snd.fx('knock', 1.35);
    await E.wait(6000); UI.think('I’m not here. I’m not here.');
    await E.wait(4500); snd.fx('steps', 1.3);
    await E.wait(8000); UI.toast('gh', 'Terri Vance', 'replied to a comment on a post about you.', 'msg', 'post/n_te6'); GH.sfx.notify();
  };
  /* She calls. This time you can answer. */
  async function incoming(c) {
    setTimeout(() => UI.think('It’s ringing.'), 1200);
    await ring({ name: 'LUCKY STAR LNDRMT', num: '(603) 555-0190 · Halcott, NH', no: 'No. Not this time.' });
    const o = over('<div class="io ph1"><div class="ph1-t">Lucky Star Laundromat <span>0:00</span></div><div class="io-l"></div><div class="ph1-o"></div></div>', 'ov-io');
    const L = o.querySelector('.io-l'), O = o.querySelector('.ph1-o'), tk = timer(o.querySelector('.ph1-t span'));
    WALL().down(); snd.room(0); snd.bed('place', 'a_laundry', 0.5, 900);
    await E.wait(1500);
    for (const s of S.call(c)) {
      L.innerHTML = ''; const p = document.createElement('p'); p.textContent = s.t; L.appendChild(p); requestAnimationFrame(() => requestAnimationFrame(() => p.classList.add('in')));
      await snd.say(s.v);
      if (s.o) await new Promise((r) => { O.innerHTML = s.o.map((x) => `<button>${esc(x)}</button>`).join(''); O.onclick = (ev) => { const b = ev.target.closest('button'); if (!b) return; O.innerHTML = ''; L.innerHTML = `<p class="in me">${b.textContent}</p>`; setTimeout(r, 1100); }; });
    }
    clearInterval(tk);
    await E.wait(1800);
    snd.bed('place', null, 0, 3000);
  }
  UI.ending = async () => {
    const en = st().ending;
    if (!en) return;
    if (!en.called && !(E.speed && E.speed < 0.5)) {
      en.called = 1;
      if (en.id === 'still') { await E.wait(1800); UI.toast('mail', 'Wren Hollow Sheriff’s Office', 'Received. We’ll take it from here.', 'mail', ''); GH.sfx.notify(); await E.wait(4200); }
      else { await E.wait(3200); await incoming(en.c); }
      if (st().ending !== en) return;
      E.save();
    }
    WALL().down();
    snd.music(en.id === 'still' ? 'tense' : en.id === 'wildfire' ? 'theme' : 'warm', 1, 2500);
    const D = S.endings[en.id];
    const ps = D.p(en.c).filter(Boolean);
    const found = E.endingsFound();
    const nSec = Object.keys(st().sec).length, nSecAll = Object.keys(S.secrets).length;
    const nEv = Object.keys(st().ev).length, nEvAll = Object.keys(GH.W.ev).length;
    const nDed = Object.keys(st().solved).length;
    const stats = `<div class="en-st"><div><b>${E.fmtClock(E.parse(en.at))}</b><span>Case sent</span></div><div><b>${nDed}/${S.ded.length}</b><span>Deductions</span></div><div><b>${nEv}/${nEvAll}</b><span>Evidence</span></div><div><b>${nSec}/${nSecAll}</b><span>Secrets</span></div></div>`;
    const ends = `<div class="en-e"><h3>Endings</h3><ul>${Object.keys(S.endings).map((id) => `<li class="${found.includes(id) ? 'got' : ''} ${id === en.id ? 'now' : ''}">${found.includes(id) ? esc(S.endings[id].t) : '???'}</li>`).join('')}</ul></div>`;
    const secs = `<div class="en-e"><h3>Secrets</h3><ul class="sec">${Object.keys(S.secrets).map((id) => `<li class="${st().sec[id] ? 'got' : ''}" title="${st().sec[id] ? esc(S.secrets[id][1]) : ''}">${st().sec[id] ? esc(S.secrets[id][0]) : '???'}</li>`).join('')}</ul></div>`;
    over(`<div class="en"><div class="en-art">${art.scene(D.scene)}</div><div class="en-sc"><div class="en-in"><small>Ending ${Object.keys(S.endings).indexOf(en.id) + 1} of 4</small><h1>${esc(D.t)}</h1>${ps.map((p, i) => `<p class="en-p" style="--d:${i}">${esc(p)}</p>`).join('')}<div class="en-x" style="--d:${ps.length}">${stats}${ends}${secs}<div class="en-a">${st().cp ? `<button class="btn pri" data-act="retry">Go back to 4:30 AM and choose again</button>` : ''}<button class="btn" data-act="totitle">Title screen</button></div><p class="fine">Thank you for looking hard enough.</p></div></div></div></div>`, 'ov-en');
    GH.sfx.chapter();
  };

  /* ---------------- pause menu ---------------- */
  function pause() {
    UI.modal(`<div class="md-h"><h2>Paused</h2><button class="nb sm" data-act="mclose" aria-label="Close">${ic('close')}</button></div><p class="fine">${esc(S.chapters[st().ch].k)}: ${esc(S.chapters[st().ch].t)} · ${E.fmtClock(E.now())}. Your progress is saved.</p><div class="md-col"><button class="btn" data-act="mclose">Resume</button><button class="btn" data-act="sound">${ic(st().sound ? 'sound' : 'mute')}Sound ${st().sound ? 'on' : 'off'}</button><button class="btn" data-act="fs">Full screen on/off</button><button class="btn" data-act="totitle">Save and go to the title screen</button></div>`);
  }

  /* ---------------- events ---------------- */
  const U = {
    open: (a) => UI.open(a),
    sound: () => {
      st().sound = !st().sound;
      GH.sfx.setOn(st().sound);
      if (st().sound) GH.sfx.unlock();
      E.save();
      if (!shellOn) title();
      else if (!$('#modal').hidden) pause();
      UI.render();
    },
    pause,
    wall: () => { todoOn = false; WALL().up(); },
    todo: () => { todoOn = !todoOn; GH.sfx.click(); UI.render(); },
    fs: () => { if (shellOn) { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => {}); return; } UI.fs = !UI.fs; title(); },
    hback: () => UI.back(),
    winx: () => UI.open(lastWeb),
    credits: () => UI.modal(`<div class="md-h"><h2>Photo credits</h2><button class="nb sm" data-act="mclose" aria-label="Close">${ic('close')}</button></div>${(GH.CREDITS || []).map((c) => `<p class="cr"><b>${esc(c[0])}</b><br>${esc(c[1])}</p>`).join('')}`),
    mclose: () => UI.closeModal(),
    tcont: () => cont(),
    tnew: () => { if (E.hasSave() && !A.ui.newConfirm) { A.ui.newConfirm = 1; return title(); } newGame(); },
    retry: () => { if (E.restoreCheckpoint()) { snd.music(null, 0, 1500); closeOver(400); for (const k in hist) hist[k] = []; showShell(); E.resume(); E.changed(); } },
    totitle: () => { UI.closeModal(); E.save(); try { localStorage.setItem('glasshouse.save.v1', JSON.stringify(st())); } catch (e) {} title(); },
  };
  document.addEventListener('click', (e) => {
    GH.sfx.unlock();
    const th = e.target.closest('#thought');
    if (th && tEnd) { tEnd(); return; }
    if (A.ui.menu && !e.target.closest('.menu') && !e.target.closest('[data-act="menu"]')) { A.ui.menu = false; E.changed(); }
    const el = e.target.closest('[data-act]');
    if (!el || el.disabled) return;
    const act = el.dataset.act, arg = el.dataset.arg;
    if (U[act]) U[act](arg, el, e);
    else if (A.acts[act]) A.acts[act](arg, el, e);
  });
  document.addEventListener('input', (e) => {
    const el = e.target;
    if (el.dataset && el.dataset.pvs) return A.pvSlide(el.dataset.pvs, el.value);
    if (el.dataset && el.dataset.in && A.ins[el.dataset.in]) A.ins[el.dataset.in](el.value, el, e);
  });
  document.addEventListener('change', (e) => {
    const el = e.target;
    if (el.dataset && el.dataset.ch && A.chs[el.dataset.ch]) A.chs[el.dataset.ch](el.value, el, e);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const el = e.target.closest && e.target.closest('[data-enter]');
      if (el && A.acts[el.dataset.enter]) { e.preventDefault(); A.acts[el.dataset.enter](el.value, el, e); }
    } else if (e.key === 'Escape') {
      if (WALL().on) return WALL().down();
      if (!$('#modal').hidden) UI.closeModal();
      else if (A.ui.menu) { A.ui.menu = false; E.changed(); }
      else if (tEnd) tEnd();
    }
  });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) E.changed(); });

  /* ---------------- boot ---------------- */
  function start(data) {
    const s = data && data.v === 1 ? data : E.load();
    if (s) E.st = Object.assign(E.fresh(), s);
    GH.sfx.setOn(st().sound);
    $('#wall').innerHTML = art.scene('wall', 'wall-art') + `<div class="desk">${[['Recycle Bin', 'trash'], ['Longshadow', 'folder'], ['reel3 v7 FINAL', 'file'], ['reel3 v8 FINAL (1)', 'file'], ['room tone', 'folder'], ['juni', 'folder']].map(([n, i]) => `<span>${ic(i)}${n}</span>`).join('')}</div>`;
    if (/[?&]autotest/.test(location.search) && GH.T) return GH.T();
    title();
  }
  UI.start = start;
  UI.showShell = showShell;
  const hot = window.claude && window.claude.hot;
  if (hot && hot.ready) hot.ready(start);
  else start((hot && hot.data) || {});
})();
