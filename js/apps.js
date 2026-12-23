/* Glasshouse — the apps: Glasshouse, Mail, Driftback, Photos, Map, Casebook. */
(function () {
  const GH = window.GH;
  const W = GH.W, S = GH.S, E = GH.E, art = GH.art;
  const A = (GH.A = { acts: {}, ins: {}, chs: {} });
  const esc = art.esc, ic = art.icon;
  const st = () => E.st;
  const UI = () => GH.UI;
  const P = (id) => W.people[id];
  const snd = GH.snd, AUD = GH.AUD || {};
  const ui = (A.ui = { tr: {}, att: false, q: '', tab: {}, gal: {}, liked: {}, sel: {}, wrong: {}, dq: '', mq: '', info: false, menu: false, login: '', loginErr: 0, apw: '', apwErr: 0, code: '', codeErr: 0, pvMsg: null, lowresNoted: 0, newConfirm: 0 });
  /* the room goes quiet when you've seen something */
  let hushT = 0, hushTo = 0;
  A.hush = (ms = 7500) => { if (E.speed && E.speed < 0.5) return; hushTo = Date.now() + ms; snd.music(null, 0, 120); snd.bed('room', null, 0, 90); snd.place(null); clearTimeout(hushT); hushT = setTimeout(() => { if (UI().shell()) { snd.room(1); E.changed(); } }, ms); };
  const POST = (A.POST = {});
  W.posts.forEach((p) => (POST[p.id] = p));

  const num = (n) => Number(n || 0).toLocaleString('en-US');
  const short = (n) => (n >= 1e4 ? (n / 1e3).toFixed(n >= 1e5 ? 0 : 1).replace(/\.0$/, '') + 'k' : num(n));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rich = (t) => esc(t || '').replace(/(^|\s)(#[A-Za-z]\w*)/g, '$1<span class="tag">$2</span>').replace(/\n/g, '<br>');
  const MO = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const when = (t) => {
    const ms = E.parse(t), m = (E.now() - ms) / 60000, d = new Date(ms), n = new Date(E.now());
    if (m < 1) return 'Just now';
    if (m < 60) return Math.floor(m) + (m < 2 ? ' min' : ' mins');
    if (m < 720) return Math.floor(m / 60) + (m < 120 ? ' hr' : ' hrs');
    const y = new Date(n); y.setDate(n.getDate() - 1);
    const at = ' at ' + E.fmtClock(ms);
    if (d.toDateString() === n.toDateString()) return 'Today' + at;
    if (d.toDateString() === y.toDateString()) return 'Yesterday' + at;
    return MO[d.getMonth()] + ' ' + d.getDate() + (d.getFullYear() === n.getFullYear() ? '' : ', ' + d.getFullYear()) + at;
  };
  const desc = (a, b) => E.parse(b.t) - E.parse(a.t);
  const gone = (id) => { const p = P(id); return !!(p && p.gone && E.has(p.gone)); };
  const nm = (id) => (gone(id) ? 'Glasshouse user' : P(id) ? P(id).n : String(id).replace('~', ''));
  const hd = (id) => (gone(id) ? 'deleted' : P(id) ? P(id).h : id);
  const canSee = (id) => !P(id) || !P(id).priv || E.has('moth_login');
  const vf = (id) => (P(id) && P(id).verified ? `<span class="vf" title="Verified">${ic('check')}</span>` : '');
  const empty = (t, s = '', i = 'info') => `<div class="empty">${ic(i)}<b>${t}</b>${s ? `<span>${s}</span>` : ''}</div>`;
  const back = (label) => `<div class="pp-h"><button class="nb" data-act="back" aria-label="Back">${ic('back')}</button><b>${label}</b></div>`;
  const thAcct = (th) => { const T = W.threads[th]; return T ? (T.acct === 'moth' ? 'juni' : T.acct) : null; };
  A.thAcct = thAcct;
  const owns = (th) => { const T = W.threads[th]; const a = st().acct; return !!T && (T.acct === a || (a === 'juni' && T.acct === 'moth' && E.has('moth_login'))); };

  function av(id, size = 40, link = true) {
    const p = P(id);
    if (!p) return `<span class="av" style="--s:${size}px">${art.avatar({}, size)}</span>`;
    const a = gone(id) || (ui.faceless && id !== 'sam') ? {} : p.av;
    const act = link && !gone(id) ? ` data-act="prof" data-arg="${id}"` : '';
    return `<span class="av"${act} style="--s:${size}px">${art.avatar(a, size)}</span>`;
  }
  function media(img, cls = '') {
    if (!img) return '';
    if (img.startsWith('doc:')) return `<div class="docwrap ${cls}">${art.doc(img.slice(4))}</div>`;
    const I = W.img[img];
    return art.scene((I && I.s) || img, cls);
  }
  A.media = media;
  const shape = (img) => { if (!img || img.startsWith('doc:')) return ''; const I = W.img[img]; return ` style="aspect-ratio:${art.ratio((I && I.s) || img).toFixed(4)}"`; };
  function titleFor(id) {
    if (W.img[id] && W.img[id].title) return W.img[id].title;
    const p = W.posts.find((x) => x.img === id || (x.imgs || []).includes(id));
    if (p) return `@${P(p.by).h} · ${E.fmtDate(E.parse(p.t))}`;
    return 'Photo';
  }
  function collectImg(id) {
    const I = W.img[id];
    if (!I) return;
    E.clue(I.clues || []);
    if (I.ev) E.addEv(I.ev);
    if (I.view) E.run(I.view);
    if (I.hush === 1) A.hush();
  }
  const logo = () => `<span class="ghl">${art.appIcon('gh')}</span>`;
  A.logo = logo;

  /* things seen on screen (IntersectionObserver in the shell calls this) */
  A.seen = (key) => {
    if (GH.OT.busy) return;   // he's the one scrolling, not you
    if (st().seen[key]) return;
    st().seen[key] = 1;
    const i = key.indexOf(':'), k = key.slice(0, i), id = key.slice(i + 1);
    if (k === 'post') {
      const p = POST[id];
      if (p) {
        E.clue(p.clues || []);
        if (p.ev) E.addEv(p.ev);
        if (p.sec) E.secret(p.sec);
        if (p.view) E.run(p.view);
        if (p.think) UI().think(p.think);
      }
    } else if (k === 'img') collectImg(id);
    E.changed();
  };

  /* =====================================================================
     GLASSHOUSE
     ===================================================================== */
  function gh(route) {
    route = route || 'home';
    const parts = route.split('/');
    const v = parts[0], arg = parts[1];
    let body;
    switch (v) {
      case 'home': body = feed(); break;
      case 'search': body = search(); break;
      case 'inbox': body = inbox(arg); break;
      case 'notif': body = notif(); break;
      case 'p': body = profile(arg); break;
      case 'post': body = postPage(arg); break;
      case 'g': body = group(arg); break;
      case 'album': body = album(); break;
      case 'events': body = events(); break;
      case 'market': body = market(arg); break;
      case 'groups': body = groupList(); break;
      case 'pages': body = pageList(); break;
      case 'saved': body = saved(); break;
      case 'memories': body = memories(); break;
      case 'settings': body = settings(arg); break;
      case 'reset': body = resetPage(); break;
      default: body = feed();
    }
    if (v === 'reset') return `<div class="gh" data-v="reset"><header class="gh-bar"><div class="gb-in"><span class="gb-logo">glasshouse</span></div></header><div class="gh-sc sc" data-sc="gh">${body}</div></div>`;
    if (v === 'inbox') return `<div class="gh gh-full" data-v="inbox">${bar(v, arg)}<div class="gh-ib">${body}</div></div>`;
    const wide = v === 'p' || v === 'g' || v === 'album';
    return `<div class="gh${wide ? ' gh-prof' : ''}" data-v="${v}">${bar(v, arg)}<div class="gh-sc sc" data-sc="gh"><div class="gh-w">${wide ? '' : rail(v, arg)}<main class="gh-main">${body}</main>${wide ? '' : side()}</div></div>${chat()}</div>`;
  }
  const unreadFor = (a) => E.threadsFor(a).reduce((s, t) => s + (st().unread[t.id] || 0), 0);

  /* the green bar */
  function bar(v, arg) {
    const a = st().acct, un = unreadFor(a), q = ui.q.trim().toLowerCase();
    const b = (r, i, label, on, badge) => `<button class="gb-i ${on ? 'on' : ''}" data-act="go" data-arg="${r}" title="${label}" aria-label="${label}">${ic(i)}${badge ? `<b class="bdg">${badge}</b>` : ''}</button>`;
    let ta = '';
    if (ui.ta && q.length > 1 && v !== 'search') {
      const ps = Object.keys(W.people).filter((id) => E.personVis(id) && (P(id).n + ' ' + P(id).h).toLowerCase().includes(q)).slice(0, 6);
      ta = `<div class="gb-ta">${ps.map((id) => `<button data-act="prof" data-arg="${id}">${av(id, 32, false)}<span><b>${esc(nm(id))}</b><small>@${esc(hd(id))}</small></span></button>`).join('')}<button class="gb-all" data-act="srch" data-arg="${esc(ui.q)}">${ic('search')}<span>See all results for <b>${esc(ui.q.trim())}</b></span></button></div>`;
    }
    return `<header class="gh-bar"><div class="gb-in"><button class="gb-logo" data-act="go" data-arg="home">glasshouse</button>
      <div class="gb-s"><input type="text" placeholder="Search" data-keep="gbq" data-in="gq" data-enter="gq" value="${esc(ui.q)}" autocomplete="off" spellcheck="false" aria-label="Search Glasshouse"><button data-act="gq" aria-label="Search">${ic('search')}</button>${ta}</div>
      <div class="gb-r"><button class="gb-me" data-act="prof" data-arg="${a}">${av(a, 24, false)}<span>${esc(nm(a).split(' ')[0])}</span></button><button class="gb-h" data-act="go" data-arg="home">Home</button><i></i>${b('home', 'home', 'Home', v === 'home')}${b('search', 'search', 'Search', v === 'search')}${b('inbox', 'inbox', 'Messages', v === 'inbox', un)}${b('notif', 'bell', 'Notifications', v === 'notif', a === 'juni' ? '99+' : '')}<i></i><button class="gb-i gb-c" data-act="menu" title="Account" aria-label="Account menu">${ic('caret')}</button></div></div>${ui.menu ? acctMenu() : ''}</header>`;
  }
  function rail(v, arg) {
    const a = st().acct, un = unreadFor(a);
    const it = (r, i, c, label, on, n) => `<button class="rl ${on ? 'on' : ''}" data-act="go" data-arg="${r}"><span style="color:${c}">${ic(i)}</span>${label}${n ? `<em>${n}</em>` : ''}</button>`;
    return `<nav class="gh-rail"><button class="rl me" data-act="prof" data-arg="${a}">${av(a, 20, false)}<b>${esc(nm(a))}</b></button>
      ${it('home', 'file', '#4a7fb5', 'News Feed', v === 'home')}${it('inbox', 'inbox', '#3b7a57', 'Messages', false, un)}${it('notif', 'bell', '#c98a2b', 'Notifications', v === 'notif', a === 'juni' ? '2,318' : 0)}
      <h4>Shortcuts</h4><button class="rl" data-act="go" data-arg="g/bjh"><span class="av" style="--s:20px">${art.avatar({ img: 'group' }, 20)}</span>Bring Juni Home<em>20+</em></button><button class="rl" data-act="prof" data-arg="junifiles">${av('junifiles', 20, false)}The Juni Files</button><button class="rl ${arg === 'swap' ? 'on' : ''}" data-act="go" data-arg="g/swap"><span class="av" style="--s:20px">${art.avatar({ img: 'town' }, 20)}</span>Wren Hollow Swap &amp; Sell<em>4</em></button>
      <h4>Explore</h4>${it('events', 'cal', '#c0504a', 'Events', v === 'events', 1)}${it('market', 'store', '#4a7fb5', 'Marketplace', v === 'market')}${it('groups', 'users', '#5b7f9b', 'Groups', v === 'groups')}${it('pages', 'flag', '#d08b3a', 'Pages', v === 'pages')}${it('saved', 'save', '#8a5aa8', 'Saved', v === 'saved', a === 'juni' ? W.saved.juni.length : 0)}${it('memories', 'clock', '#3b7a57', 'Memories', v === 'memories', 1)}${it('settings', 'gear', '#7b8288', 'Settings', v === 'settings')}</nav>`;
  }
  function acctMenu() {
    const a = st().acct;
    const canJ = E.has('reset_done') && !E.has('lockedout');
    const row = (id, sub, on, act = 'acct') => `<button class="mm ${on ? 'on' : ''}" data-act="${act}" data-arg="${id}">${av(id, 30, false)}<span><b>${esc(nm(id))}</b><small>${sub}</small></span>${on ? ic('check') : ''}</button>`;
    let h = `<div class="menu" role="menu"><div class="mm-h">Switch account</div>${row('sam', '@samhale', a === 'sam')}`;
    if (canJ) h += row('juni', '@juniper.hale', a === 'juni');
    else if (E.has('lockedout')) h += `<div class="mm x">${av('juni', 30, false)}<span><b>Juni Hale</b><small>Signed out · password changed</small></span></div>`;
    if (E.has('moth_login') && canJ) h += row('moth', '@mothhours', false, 'prof');
    const more = [['g/bjh', 'users', 'Bring Juni Home'], ['events', 'cal', 'Events'], ['market', 'store', 'Marketplace'], ['groups', 'users', 'Groups'], ['pages', 'flag', 'Pages'], ['saved', 'save', 'Saved'], ['memories', 'clock', 'Memories']].map(([r, i, n]) => `<button class="mm" data-act="go" data-arg="${r}">${ic(i)}${n}</button>`).join('');
    return h + `<div class="mm-m"><hr>${more}</div><hr><button class="mm t" data-act="go" data-arg="settings">Settings</button><button class="mm t" data-act="nah">Help</button><button class="mm t" data-act="nah">Log Out</button></div>`;
  }
  const ADS = [
    ['ad_storage', 'Route 9 Self Storage', 'rt9storage.com', 'First month $1 on ALL 10x10 units. Climate control available. Ask for Donna.'],
    ['ad_truck', 'Cusack Cash For Cars', 'cusacktowing.com', 'We buy junk cars, running or NOT. Free tow. Same day $$$'],
    ['resort', 'Lakeshore Pines', 'lakeshorepines.com', 'Live where you vacation. Pre-construction pricing ends 12/31.'],
  ];
  const ad = (i) => { const [im, t, u, x] = ADS[i % ADS.length]; return `<button class="ad" data-act="nah"><span class="ad-i">${art.scene(im)}</span><b>${t}</b><small>${u}</small><span>${x}</span></button>`; };
  const later = () => st().clock > 3000;   // next summer
  function trending() {
    if (later()) return [['The Pines Spa', 'Grand opening weekend'], ['Bean Supper', 'Raised $388 for the furnace'], ['Oreo', 'Local cat celebrates ten months home']];
    const c = st().clock, k = (n) => (n >= 1000 ? (n / 1000).toFixed(1) + 'K' : n);
    const L = [['#BringJuniHome', `${k(Math.round(1900 + 6200 * (1 - Math.exp(-Math.max(0, c - 1428) / 130))))} people talking about this`]];
    if (c >= 1490) L.push(['Sam Hale', 'Terri Vance and others are asking questions']);
    if (c >= 1545) L.push(['Tomas Reyes', c >= 1700 ? 'More people are reading about this' : 'New: 12 people talking about this']);
    if (c >= 1520 && c < 1700) L.push(['Route 9', 'One vehicle in the ditch at mile 22']);
    if (c >= 1720) L.push(['Quarry Rd', 'Closed to thru traffic from 5 AM']);
    L.push(c < 1580 ? ['Oreo', 'Local cat still missing'] : ['Oreo', 'Local cat found. Is furious']);
    if (L.length < 4) L.splice(1, 0, ['Lantern Night', 'Photos from tonight']);
    return L.slice(0, 5);
  }
  function side() {
    const a = st().acct, h = Math.floor(st().clock / 60);
    const pym = (a === 'sam' ? ['kim', 'eli', 'coach'] : ['ash', 'dale', 'quinn']).map((id) => `<div class="pym">${av(id, 40)}<div><b class="lnk" data-act="prof" data-arg="${id}">${esc(nm(id))}</b><small>${id === 'kim' ? 4 : id === 'quinn' ? 2 : 11} mutual neighbors</small><button data-act="follow">${ic('users')}Add neighbor</button></div></div>`).join('');
    return `<aside class="gh-side"><div class="bx sd-ev">${ic('cal')}<span>${later() ? '<b>Lantern Night 2018</b> is in 10 weeks. You’re going.' : `<b>Lantern Night 2017</b> was ${st().clock < 1440 + 0 && h < 24 ? 'today' : 'yesterday'}. 214 people went.`}</span></div>
      <div class="bx sd-ev"><span class="cake">🎂</span><span>${later() ? '<b>Hank Dorsey</b> has a birthday today' : st().clock < 1440 ? '<b>Marge Pelletier</b> and <b>1 other</b> have birthdays today' : 'It’s <b>Dale Cusack’s</b> birthday today'}.</span></div>
      <div class="bx"><h3>Trending in Wren Hollow</h3>${trending().map(([t, d]) => `<button class="sd-t" data-act="srch" data-arg="${esc(t)}"><b>${esc(t)}</b><span>${d}</span></button>`).join('')}</div>
      <div class="bx"><h3>Sponsored <a data-act="nah">Create ad</a></h3>${ad(a === 'sam' ? 0 : 1)}${ad(2)}</div>
      <div class="bx"><h3>People you may know <a data-act="nah">See all</a></h3>${pym}</div>
      <div class="sd-f"><a>English (US)</a> · <a>Español</a> · <a>Français</a><br><a>Privacy</a> · <a>Terms</a> · <a>Advertising</a> · <a>Ad Choices</a> · <a>Cookies</a> · <a>Careers</a> · <a>More</a><br>Glasshouse © 2017</div></aside>`;
  }
  /* who's awake */
  function chat() {
    const a = st().acct, h = st().clock;
    const on = (a === 'sam' ? ['diane', 'bex', 'kev', 'tyler', 'terri', 'ash', 'rita', 'marge', 'dale', 'coach'] : ['bex', 'terri', 'tyler', 'kev', 'gwen', 'ash', 'rita', 'dale', 'marge', 'coach']);
    const till = { diane: 9999, bex: 1530, kev: 1490, tyler: 1900, terri: 1900, ash: 1475, rita: 1470, marge: 1450, dale: 1900, coach: 1445, gwen: 1500 };
    return `<aside class="gh-chat"><h4>Contacts</h4>${on.map((id) => { const o = h < till[id] || (h >= 1670 && id !== 'diane') || later(); const m = h - till[id]; const th = Object.keys(W.threads).find((k) => W.threads[k].with === id && owns(k) && E.threadMsgs(k).length); return `<button data-act="${th ? 'go' : 'prof'}" data-arg="${th ? 'inbox/' + th : id}">${av(id, 26, false)}<span>${esc(nm(id))}</span>${o ? '<i></i>' : `<small>${m < 60 ? Math.max(1, m) + 'm' : Math.floor(m / 60) + 'h'}</small>`}</button>`; }).join('')}</aside>`;
  }

  /* ---------- reactions ---------- */
  const EYE = '<circle cx="5.3" cy="6.6" r="1" fill="#5a3b0b"/><circle cx="10.7" cy="6.6" r="1" fill="#5a3b0b"/>';
  const RX = {
    like: ['Like', '<path fill="#fff" d="M3.6 7.3h1.9v5H3.6zM6.3 7.4l1.9-4.1c.8 0 1.3.6 1.2 1.4L9.1 6.6h2.7c.7 0 1.2.6 1 1.3l-.9 3.5c-.1.6-.6.9-1.2.9H6.3z"/>'],
    love: ['Love', '<path fill="#fff" d="M8 12.3 4.3 8.7C2.9 7.3 3.5 4.8 5.5 4.6c1-.1 1.9.4 2.5 1.3.6-.9 1.5-1.4 2.5-1.3 2 .2 2.6 2.7 1.2 4.1z"/>'],
    haha: ['Haha', '<path d="M3.8 5.6 6.3 6.7 3.8 7.7M12.2 5.6 9.7 6.7l2.5 1" fill="none" stroke="#5a3b0b" stroke-width="1"/><path d="M4 8.9h8c0 2.4-1.7 4-4 4s-4-1.6-4-4z" fill="#5a3b0b"/><path d="M5.7 12.1c.6-.7 1.4-1 2.3-1s1.7.3 2.3 1c-.7.5-1.5.8-2.3.8s-1.6-.3-2.3-.8z" fill="#ee4d5e"/>'],
    wow: ['Wow', EYE + '<ellipse cx="8" cy="11" rx="1.7" ry="2.2" fill="#5a3b0b"/><path d="M4.3 4.4c.5-.5 1.2-.7 1.9-.5M11.7 4.4c-.5-.5-1.2-.7-1.9-.5" stroke="#5a3b0b" stroke-width=".7" fill="none"/>'],
    sad: ['Sad', EYE + '<path d="M5.6 11.9c.6-1 1.4-1.5 2.4-1.5s1.8.5 2.4 1.5" fill="none" stroke="#5a3b0b" stroke-width="1"/><path d="M11.6 8.3c.9 1.2 1.3 1.9 1.3 2.5a1.3 1.3 0 0 1-2.6 0c0-.6.4-1.3 1.3-2.5z" fill="#4aa3e0"/>'],
    angry: ['Angry', '<path d="M3.7 5.3 6.7 6.6M12.3 5.3 9.3 6.6" stroke="#5a1f0b" stroke-width="1"/><circle cx="5.5" cy="7.7" r=".95" fill="#5a1f0b"/><circle cx="10.5" cy="7.7" r=".95" fill="#5a1f0b"/><path d="M6 11.6h4" stroke="#5a1f0b" stroke-width="1.1"/>'],
  };
  const rx = (k) => `<span class="rcn rcn-${k}"><svg viewBox="0 0 16 16" aria-hidden="true">${RX[k][1]}</svg></span>`;
  const rxOf = (p) => {
    if (E.parse(p.t) < E.parse('2016-02-24 09:00')) return ['like'];   // there was only one button back then
    if (p.id === 'j_new') return ['sad', 'wow', 'love'];
    const t = (p.text || '').toLowerCase();
    if (p.by === 'terri') return ['wow', 'like', 'angry'];
    if (/drown|missing|goodnight|please|vigil|hated mornings|come home|two years|remember|search|20th|loved|gone/.test(t) || ['diane', 'lucia', 'junifiles'].includes(p.by)) return ['sad', 'love', 'like'];
    if (/lol|haha|cat|minutes|sold|grandm|kevin|free/.test(t) || ['kev', 'tyler', 'ash', 'dale', 'marge'].includes(p.by)) return ['like', 'haha', 'love'];
    return ['like', 'love'];
  };

  /* ---------- posts ---------- */
  const likers = (p, liked) => {
    const n = alive(p).likes + (liked ? 1 : 0);
    if (!n) return '';
    const who = [...new Set((p.cm || []).filter((c) => c[0] !== p.by && !c[3]).map((c) => c[0]))].slice(0, 2).map(nm);
    if (liked) who.unshift('You');
    const rest = n - who.length;
    if (rest <= 0) return who.slice(0, n).map(esc).join(' and ');
    return who.length && n < 1500 ? `${who.map(esc).join(', ')} and ${num(rest)} other${rest > 1 ? 's' : ''}` : short(n);
  };
  const alive = (p) => {
    const g = p.grow, m = Math.max(0, st().clock - 1428), k = g ? 1 - Math.exp(-m / 120) : 0;
    return { likes: Math.round((p.likes || 0) + (g ? g[0] * k : 0)), ncm: Math.round((p.ncm || 0) + (g ? g[1] * k : 0)) };
  };
  const seesPost = (p) => !(st().zap || {})[p.id] && E.postVis(p) && !(p.until && E.parse(p.until) <= E.now());
  function postCard(p, detail = false) {
    const id = p.id, by = p.by;
    let m = '';
    if (p.imgs) {
      const i = Math.min(ui.gal[id] || 0, p.imgs.length - 1), im = p.imgs[i], I = W.img[im] || {};
      m = `<div class="pc-gal"><div class="pc-media"${shape(im)} data-act="photo" data-arg="${im}" data-seen="img:${im}">${media(im)}</div>${i > 0 ? `<button class="gal-nav l" data-act="gal" data-arg="${id}:${i - 1}" aria-label="Previous">${ic('back')}</button>` : ''}${i < p.imgs.length - 1 ? `<button class="gal-nav r" data-act="gal" data-arg="${id}:${i + 1}" aria-label="Next">${ic('fwd')}</button>` : ''}<div class="gal-cap"><span>${esc(I.cap || '')}</span><span>${i + 1} of ${p.imgs.length}</span></div></div>`;
    } else if (p.img) m = `<div class="pc-media${p.img.startsWith('doc:') ? ' is-doc' : ''}"${shape(p.img)} data-act="photo" data-arg="${p.img}">${media(p.img)}</div>`;
    const cms = (p.cm || []).filter((c) => !c[2] || E.parse(c[2]) <= E.now());
    const ncm = Math.max(alive(p).ncm, cms.length);
    const liked = ui.liked[id];
    const via = p.via ? ` <span class="via">${ic('fwd')}</span> <b>${esc(p.via)}</b>` : p.grp ? ` <span class="via">${ic('fwd')}</span> <b data-act="go" data-arg="g/${p.grp}">${esc(W.groups[p.grp].n)}</b>` : '';
    const head = `<header class="pc-h">${av(by, 40)}<div class="pc-who"><div class="pc-n"><b data-act="prof" data-arg="${by}">${esc(nm(by))}</b>${vf(by)}${via}${p.imgs ? ` added ${p.imgs.length} new photos` : ''}${p.loc ? ` <span>is at</span> <b class="n">${esc(p.loc)}</b>` : ''}${p.loc || p.imgs ? '.' : ''}</div><div class="pc-sub"><span class="lnk" data-act="post" data-arg="${id}" title="${E.fmtFull(E.parse(p.t))}">${when(p.t)}</span>${p.near ? ` · near ${esc(p.near)}, Wren Hollow` : ''} · ${ic(P(by).priv ? 'lock' : p.grp ? 'users' : 'globe')}${p.pin ? ' · Pinned' : ''}</div></div><button class="pc-x" data-act="nah" aria-label="More">${ic('more')}</button></header>`;
    const seenBy = !detail && !p.grp && (W.pages.includes(by) || by === 'terri') && art.hash(id) % 5 < 3 ? [...new Set((p.cm || []).filter((c) => P(c[0]) && c[0] !== by && !c[3]).map((c) => c[0]))].slice(0, 2) : [];
    const story = seenBy.length ? `<div class="pc-s">${seenBy.map((x) => `<b data-act="prof" data-arg="${x}">${esc(nm(x))}</b>`).join(' and ')} commented on this.</div>` : '';
    if (p.link && !m) m = `<div class="lc" data-act="nah"><div class="lc-i">${art.scene(p.link.img)}</div><div class="lc-b"><b>${esc(p.link.t)}</b><span>${esc(p.link.x)}</span><small>${esc(p.link.d)}</small></div></div>`;
    const openImg = p.imgs ? p.imgs[Math.min(ui.gal[id] || 0, p.imgs.length - 1)] : p.img;
    const lk = likers(p, liked);
    const counts = lk || ncm ? `<div class="pc-k">${lk ? `<span class="rcns">${[...new Set([...(liked ? [liked] : []), ...rxOf(p)])].slice(0, alive(p).likes > 12 ? 3 : 1).map(rx).join('')}</span><span class="lkn">${lk}</span>` : ''}${ncm ? `<button data-act="post" data-arg="${id}">${short(ncm)} comment${ncm > 1 ? 's' : ''}</button>` : ''}</div>` : '';
    const acts = `<div class="pc-a"><span class="pa-w"><button class="pa ${liked ? 'liked lk-' + liked : ''}" data-act="like" data-arg="${id}">${liked && liked !== 'like' ? rx(liked) : `<svg class="thumb" viewBox="0 0 16 16" aria-hidden="true"><path d="M1.8 6.8h2.8v7H1.8zM5.9 13.2V7l2.7-5.1c1 0 1.6.8 1.4 1.8l-.5 2.7h3.7c.9 0 1.5.8 1.3 1.7l-1.1 4.1c-.2.7-.7 1.1-1.4 1.1H5.9z"/></svg>`}${liked ? RX[liked][0] : 'Like'}</button><span class="rcnp">${Object.keys(RX).map((k) => `<button data-act="rx" data-arg="${id}|${k}" title="${RX[k][0]}">${rx(k)}</button>`).join('')}</span></span><button class="pa" data-act="post" data-arg="${id}">${ic('comment')}Comment</button>${openImg ? `<button class="pa open" data-act="photo" data-arg="${openImg}" title="Save a copy and open it in Photos">${ic('photo')}Open in Photos</button>` : `<button class="pa" data-act="nah">${ic('share')}Share</button>`}</div>`;
    const big = !m && !detail && (p.text || '').length < 85 && !/\n/.test(p.text || '');
    const text = p.text ? `<div class="pc-t${big ? ' big' : ''}">${rich(p.text)}</div>` : '';
    const show = detail ? cms : cms.slice(0, 2);
    const more = !detail && ncm > show.length ? `<button class="pc-more" data-act="post" data-arg="${id}">View ${ncm - show.length > 1 ? num(ncm - show.length) + ' more comments' : '1 more comment'}</button>` : '';
    const extra = detail && p.ncm && p.ncm > cms.length ? `<div class="pc-note">Most relevant is selected, so some comments may have been filtered out.</div>` : '';
    const busy = detail && p.id === 'j_new' && st().clock < 1700 ? '<div class="cm-ty"><span class="dots"><i></i><i></i><i></i></span>Someone is typing a comment…</div>' : '';
    const tc = ui.typeCm && ui.typeCm.id === id ? ui.typeCm : null;
    const write = tc ? `<div class="cm-w on">${av('sam', 32, false)}<button class="cm-in" data-act="typecm">${esc(tc.full.slice(0, tc.n))}<i class="cr1"></i></button>${tc.n >= tc.full.length ? '<button class="btn pri" data-act="postcm">Post</button>' : ''}</div>`
      : p.noCm ? `<div class="cm-w">${av(st().acct, 32, false)}<button class="off" data-act="nocm2">You can’t comment on this post.</button></div>`
      : `${busy}<div class="cm-w">${av(st().acct, 32, false)}<button data-act="nocm">Write a comment…</button></div>`;
    const au = p.aud ? `<div class="pc-au">${p.audT ? `<b>${esc(p.audT)}</b>` : ''}${player(p.aud)}</div>` : '';
    return `<article class="pc bx${detail ? ' detail' : ''}" data-seen="post:${id}">${story}${head}${text}${m}${au}${counts}${acts}<div class="pc-cms">${extra}${show.map((c) => cmt(c)).join('')}${more}${write}</div></article>`;
  }
  function cmt(c) {
    const [by, text, t, flag] = c;
    if (flag === 'gone') return `<div class="cm x">${av(by, 32)}<div class="cm-b"><b>${esc(nm(by))}</b> <i>This comment was deleted.</i></div></div>`;
    if (flag === 'hidden') return `<div class="cm x"><span class="av ph" style="--s:32px"></span><div class="cm-b"><i>This comment was hidden by an admin.</i></div></div>`;
    return `<div class="cm">${av(by, 32)}<div class="cm-b"><b class="lnk" ${P(by) ? `data-act="prof" data-arg="${by}"` : 'data-act="nah"'}>${esc(nm(by))}</b> ${rich(text)}<div class="cm-f"><a data-act="nah">Like</a> · <a data-act="nah">Reply</a>${(art.hash(text + by) % 9) < 4 ? ` · <span class="cm-lk">${rx('like')}${(art.hash(by + text) % 19) + 1}</span>` : ''}${t ? ` · ${when(t)}` : ''}</div></div></div>`;
  }
  function adPost(i) {
    const [im, t, u, x] = ADS[i % ADS.length];
    return `<article class="pc bx adp"><header class="pc-h"><span class="av" style="--s:40px">${art.scene(im)}</span><div class="pc-who"><div class="pc-n"><b>${t}</b></div><div class="pc-sub">Sponsored · ${ic('globe')}</div></div><button class="pc-x" data-act="nah" aria-label="Hide ad">${ic('close')}</button></header><div class="pc-t">${x}</div><div class="pc-media" style="aspect-ratio:1.7" data-act="nah">${art.scene(im)}</div><div class="ad-b"><span><small>${u.toUpperCase()}</small><b>${t}</b></span><button data-act="nah">Learn More</button></div></article>`;
  }
  function feed() {
    const a = st().acct;
    const fol = new Set([...(W.follows[a] || []), a]);
    const lim = E.now() - 30 * 864e5;
    let ps = W.posts.filter((p) => fol.has(p.by) && !p.grp && seesPost(p) && E.parse(p.t) >= lim && canSee(p.by)).sort(desc);
    const F = (st().feedAt = st().feedAt || {});
    if (F[a] == null) F[a] = st().clock;
    const line = E.parse(F[a]), fresh = ps.filter((p) => E.parse(p.t) > line && p.by !== a);
    ps = ps.filter((p) => E.parse(p.t) <= line || p.by === a);
    const top = ps.find((p) => p.id === 'j_new');
    if (top) ps = [top, ...ps.filter((p) => p !== top)];
    const first = nm(a).split(' ')[0];
    const comp = `<div class="bx cp"><div class="cp-t"><b>${ic('pencil')}Create Post</b><span data-act="nocm">${ic('photo')}Photo/Video</span><span data-act="nocm">${ic('pin')}Check in</span></div><div class="cp-b">${av(a, 40)}<button data-act="nocm">What’s going on, ${esc(first)}?</button></div></div>`;
    const hello = a === 'juni' ? `<div class="bx banner">${ic('info')}<span>You’re logged in as <b>Juni Hale</b>. Last login before tonight: October 14, 2016.</span></div>` : '';
    const out = ps.map((p) => postCard(p));
    if (out.length > 3) out.splice(3, 0, adPost(a === 'sam' ? 1 : 0));
    if (out.length > 11) out.splice(11, 0, adPost(2));
    const pill = fresh.length ? `<button class="np" data-act="fresh"><span class="np-a">${[...new Set(fresh.map((p) => p.by))].slice(0, 3).map((id) => av(id, 20, false)).join('')}</span>${fresh.length} new post${fresh.length > 1 ? 's' : ''}</button>` : '';
    return `<div class="np-w">${pill}</div>${hello}${comp}<div class="feed">${out.join('')}</div><div class="end">That’s everything for now. <a data-act="go" data-arg="search">Find more neighbors</a></div>`;
  }
  function postPage(id) {
    const p = POST[id];
    if (!p || !seesPost(p) || !canSee(p.by)) return back('Post') + `<div class="bx">${empty('This content isn’t available right now', 'The owner deleted it, or only shared it with a small group of people.', 'lock')}</div>`;
    return back('Post') + postCard(p, true);
  }

  /* ---------- search ---------- */
  function search() {
    const q = ui.q.trim().toLowerCase();
    const box = `<div class="srch"><div class="srch-in">${ic('search')}<input type="search" placeholder="Search people, posts and groups" data-keep="ghq" data-in="q" value="${esc(ui.q)}" autocomplete="off" spellcheck="false">${ui.q ? `<button class="nb sm" data-act="srch" data-arg="">${ic('close')}</button>` : ''}</div></div>`;
    if (q.length < 2) {
      return `${box}<div class="bx srch-sug"><h3>Recent searches</h3>${['#BringJuniHome', 'Lantern Night', 'Lakeshore Pines', 'Cutter’s Point'].map((t) => `<button data-act="srch" data-arg="${esc(t)}">${ic('clock')}${esc(t)}</button>`).join('')}</div>`;
    }
    const people = Object.keys(W.people).filter((id) => E.personVis(id) && [P(id).h, P(id).n, P(id).bio || ''].some((s) => s.toLowerCase().includes(q)));
    const posts = ui.only ? [] : W.posts.filter((p) => !p.grp && seesPost(p) && canSee(p.by) && (p.text || '').toLowerCase().includes(q)).sort(desc).slice(0, 25);
    const groups = ui.only ? [] : Object.keys(W.groups).filter((k) => (W.groups[k].n + ' ' + W.groups[k].about).toLowerCase().includes(q));
    let out = box;
    if (!people.length && !posts.length && !groups.length) return out + empty(`No results for “${esc(ui.q.trim())}”`, 'Try a name, a place, or a word someone might have used.', 'search');
    if (people.length || groups.length) {
      out += `<div class="bx sr"><h3>People and groups</h3>`;
      out += people.map((id) => { const p = P(id); return `<button class="pr" data-act="prof" data-arg="${id}">${av(id, 44, false)}<span><b>${esc(nm(id))}${vf(id)}${p.priv ? ic('lock', 'lk') : ''}</b><small>@${esc(hd(id))}${p.bio ? ' · ' + esc(p.bio) : ''}</small></span></button>`; }).join('');
      out += groups.map((k) => `<button class="pr" data-act="go" data-arg="g/${k}"><span class="av" style="--s:44px">${art.avatar({ img: 'group' }, 44)}</span><span><b>${esc(W.groups[k].n)}</b><small>Public group · ${num(W.groups[k].members)} members</small></span></button>`).join('');
      out += `</div>`;
    }
    if (posts.length) out += `<div class="sr-h">Posts</div><div class="feed">${posts.map((p) => postCard(p)).join('')}</div>`;
    return out;
  }

  /* ---------- rest the mouse on a name ---------- */
  (function () {
    let t = 0, el = null, on = '', src = null;
    const hide = () => { clearTimeout(t); if (el) el.remove(); el = null; on = ''; };
    document.addEventListener('mouseover', (e) => {
      if (el && el.contains(e.target)) { clearTimeout(t); return; }
      const n = e.target.closest && e.target.closest('.gh [data-act="prof"]');
      if (!n || n.closest('.gb-ta, .gh-chat, .g9')) { if (el) { clearTimeout(t); t = setTimeout(hide, 220); } return; }
      const id = n.dataset.arg; if (id === on && el) { clearTimeout(t); return; }
      clearTimeout(t);
      t = setTimeout(() => {
        const p = P(id); if (!p || gone(id) || !n.isConnected) return;
        hide(); on = id; src = n; el = document.createElement('div'); el.className = 'hc';
        const mut = friendsOf(id).filter((f) => f !== st().acct && P(f).av && P(f).av.img).slice(0, 5);
        el.innerHTML = `<div class="hc-c">${p.cover ? art.scene(p.cover) : ''}<b>${esc(p.n)}</b></div><span class="hc-a">${art.avatar(p.av, 92)}</span><div class="hc-b">${(p.at || []).slice(0, 1).map((x) => `<div>${ic(x[0])}<span>${x[1]}</span></div>`).join('')}${p.bio ? `<div>${ic('info')}<span>${esc(p.bio)}</span></div>` : ''}${p.loc ? `<div>${ic('home')}<span>Lives in <b>${esc(p.loc)}</b></span></div>` : ''}<div>${ic('users')}<span>${num(p.nb)} neighbors</span></div>${mut.length ? `<div class="hc-m">${mut.map((f) => art.avatar(P(f).av, 26)).join('')}</div>` : ''}</div>`;
        document.body.appendChild(el);
        const r = n.getBoundingClientRect(), h = el.offsetHeight; el.style.left = Math.max(8, Math.min(innerWidth - 338, r.left)) + 'px'; el.style.top = (r.bottom + h + 14 > innerHeight - 44 ? Math.max(8, r.top - h - 8) : r.bottom + 8) + 'px';
      }, 420);
    });
    A.hcCheck = () => { if (el && !src.isConnected) hide(); };
    document.addEventListener('pointerdown', hide, true); document.addEventListener('wheel', hide, { passive: true });
  })();

  /* ---------- the rest of the menu ---------- */
  const mini = (p, note) => { const im = p.img || (p.imgs && p.imgs[0]); return `<div class="sv"><button class="sv-i" data-act="post" data-arg="${p.id}">${im ? media(im) : av(p.by, 64, false)}</button><div><b class="lnk" data-act="post" data-arg="${p.id}">${esc((p.text || '').slice(0, 110))}${(p.text || '').length > 110 ? '…' : ''}</b><small>Post by ${esc(nm(p.by))} · ${when(p.t).replace(/ at .*/, '')}</small><small>${note}</small></div></div>`; };
  function events() {
    const a = st().acct;
    E.view('pg:events', () => { const e = W.events.find((x) => x.think); if (e && a === 'sam') UI().think(e.think); });
    const card = (e) => { const [m, d] = e.d.split('|'); return `<div class="bx evt"><div class="evt-i">${art.scene(e.img)}</div><div class="evt-b"><div class="evt-d"><small>${m}</small>${d}</div><div><b>${esc(e.t)}</b><span>${esc(e.w)} · ${esc(e.p)}</span><span>${esc(e.g)}</span><span>Hosted by ${esc(e.h)}</span>${(e.who || []).map(([k, ids]) => `<div class="evt-w"><i>${k}:</i> ${ids.split(' ').map((id) => `<a data-act="prof" data-arg="${id}">${esc(nm(id))}</a>`).join(', ')}</div>`).join('')}</div>${e.me[a] ? `<em>${e.me[a]}</em>` : `<button class="btn" data-act="nah">${ic('star')}Interested</button>`}</div></div>`; };
    return `<div class="gh-hd"><h1>Events</h1></div>${W.events.filter((e) => !e.past).map(card).join('')}<div class="sr-h">Past events</div>${W.events.filter((e) => e.past).map(card).join('')}`;
  }
  function market(id) {
    const m = W.market.find((x) => x.id === id && !(x.del && E.has(x.del)));
    if (m) {
      E.view('mk:' + id, () => { E.clue(m.clues || []); if (m.sec) E.secret(m.sec); if (m.ev) E.addEv(m.ev); if (m.think) UI().think(m.think); });
      return `${back('Marketplace')}<div class="bx mk1"><div class="mk1-i" data-act="photo" data-arg="${m.img}">${media(m.img)}</div><div class="mk1-b"><h1>${esc(m.t)}</h1><strong>${m.sold ? 'SOLD · ' : ''}${m.p}</strong><small>${esc(m.at)}</small><p>${esc(m.d)}</p><div class="mk1-s">${m.by ? av(m.by, 36) : `<span class="av" style="--s:36px">${art.avatar({}, 36)}</span>`}<span><small>Seller</small><b ${m.by ? `class="lnk" data-act="prof" data-arg="${m.by}"` : ''}>${esc(m.by ? nm(m.by) : m.seller)}</b></span></div><button class="btn wide" data-act="nah" ${m.sold ? 'disabled' : ''}>${m.sold ? 'No longer available' : 'Is this still available?'}</button></div></div>`;
    }
    return `<div class="gh-hd"><h1>Marketplace</h1><span>Within 20 miles of Wren Hollow, NH</span></div><div class="mk">${W.market.filter((x) => !(x.del && E.has(x.del))).map((x) => `<button class="bx" data-act="go" data-arg="market/${x.id}"><span class="mk-i">${media(x.img)}${x.sold ? '<i>SOLD</i>' : ''}</span><b>${x.p}</b><span>${esc(x.t)}</span><small>${x.at.includes('Halcott') ? 'Halcott, NH' : x.seller === 'Marlow Auto Body' ? 'Marlow, NH' : 'Wren Hollow, NH'}</small></button>`).join('')}</div>`;
  }
  function groupList() {
    return `<div class="gh-hd"><h1>Groups</h1></div><div class="bx sr"><h3>Your groups</h3>${Object.keys(W.groups).map((k) => `<button class="pr" data-act="go" data-arg="g/${k}"><span class="av" style="--s:44px">${art.avatar({ img: k === 'bjh' ? 'group' : 'town' }, 44)}</span><span><b>${esc(W.groups[k].n)}</b><small>${num(W.groups[k].members)} members</small></span></button>`).join('')}</div>`;
  }
  function pageList() {
    return `<div class="gh-hd"><h1>Pages</h1></div><div class="bx sr"><h3>Pages in Wren Hollow</h3>${W.pages.map((id) => `<button class="pr" data-act="prof" data-arg="${id}">${av(id, 44, false)}<span><b>${esc(nm(id))}</b><small>${esc(P(id).bio)}</small></span></button>`).join('')}</div>`;
  }
  function saved() {
    const L = W.saved[st().acct];
    if (!L) return `<div class="gh-hd"><h1>Saved</h1></div><div class="bx">${empty('You haven’t saved anything', 'Save posts, links and photos to find them here later.', 'save')}</div>`;
    E.view('pg:saved', () => { E.clue('tomas', 'lucia'); UI().think('She was collecting these. All in one week.'); });
    return `<div class="gh-hd"><h1>Saved</h1><span>Only you can see what you’ve saved</span></div><div class="bx svs">${L.map(([id, n]) => (seesPost(POST[id]) ? mini(POST[id], n) : `<div class="sv x"><span class="sv-i">${ic('lock')}</span><div><b>This content isn’t available right now</b><small>${n}</small></div></div>`)).join('')}</div>`;
  }
  function memories() {
    const a = st().acct;
    E.view('pg:mem:' + a, () => UI().think(a === 'sam' ? 'It does this every year. It has no idea.' : 'It’s been showing these to nobody.'));
    const L = (a === 'sam' ? [['1 YEAR AGO', 'j_lg'], ['2 YEARS AGO', 'j_ln24'], ['4 YEARS AGO', 's_ln22'], ['6 YEARS AGO', 'j_stones']] : [['1 YEAR AGO', 'j_lg'], ['1 YEAR AGO', 'e_hm'], ['2 YEARS AGO', 'j_ln24']]);
    return `<div class="bx memh"><h1>Memories</h1><p>We hope you enjoy looking back on your memories on Glasshouse, from the most recent to those long ago.</p></div>${L.map(([h, id]) => `<div class="sr-h">${h}</div><div class="feed">${postCard(POST[id])}</div>`).join('')}<div class="end">You’re all caught up. Check back tomorrow for more memories!</div>`;
  }

  /* ---------- notifications ---------- */
  function notif() {
    const a = st().acct;
    let items = [];
    if (a === 'juni') {
      const p = POST.j_new;
      p.cm.forEach((c) => items.push({ t: E.parse(c[2]), by: c[0], x: `commented on your post: “${c[1]}”`, r: 'post/j_new' }));
      items.push({ t: E.parse(p.t) + 4 * 60000, by: 'priya', x: `and ${num(p.likes - 1)} others reacted to your post.`, r: 'post/j_new' });
      items.push({ t: E.parse('2016-10-17 22:10'), by: 'kev', x: 'commented on your post: “come home juni”', r: 'post/j_lg' });
      items.push({ t: E.parse('2016-10-16 08:02'), by: 'bex', x: 'commented on your post: “the last photo of her. i can’t”', r: 'post/j_lg' });
      items.push({ t: E.parse('2016-10-14 21:43'), by: 'priya', x: 'commented on your post: “my HAIR. delete this (love you)”', r: 'post/j_lg' });
    } else {
      items.push({ t: E.parse('2017-10-14 23:30'), by: 'juni', x: 'posted for the first time in a year.', r: 'post/j_new' });
      items.push({ t: E.parse('2017-10-13 08:20'), by: 'rita', x: 'shared Marge Pelletier’s post: “MISSING: Oreo.”', r: 'post/x_cat' });
      items.push({ t: E.parse('2017-10-09 09:00'), by: 'town', x: 'posted an update: “REMINDERS FOR LANTERN NIGHT”', r: 'post/x_town' });
      items.push({ t: E.parse('2017-03-14 18:00'), by: 'diane', x: 'mentioned you in a post.', r: 'post/d_mar' });
      items.push({ t: E.parse('2016-08-15 09:20'), by: 'juni', x: 'replied to your post: “they deserve it”', r: 'post/s_boxes' });
    }
    W.live.forEach((l) => { if (l.by && st().seen['live:' + (l.k || l.r)]) items.push({ t: E.parse(l.at), by: l.by, x: l.x, r: l.r }); });
    items = items.filter((i) => i.t <= E.now()).sort((x, y) => y.t - x.t);
    return `<div class="bx nt"><h3>Notifications${a === 'juni' ? '<em>2,318 unread</em>' : ''}</h3>${items.map((i) => `<button class="nt-i" data-act="go" data-arg="${i.r}">${av(i.by, 38, false)}<span><b>${esc(nm(i.by))}</b> ${esc(i.x)}</span><time>${E.rel(i.t)}</time></button>`).join('')}</div>`;
  }

  /* ---------- profiles ---------- */
  function profile(id) {
    const p = P(id);
    if (!p || !E.personVis(id)) return back('Profile') + empty('This account doesn’t exist.', 'It may have been deleted.', 'users');
    E.view('person:' + id, () => {
      if (W.clues[id]) E.clue(id);
      if (p.sec) E.secret(p.sec);
      if (id === 'moth') E.set('found_moth');
    });
    const isGone = gone(id);
    const locked = p.priv && !E.has('moth_login');
    const posts = isGone ? [] : W.posts.filter((x) => x.by === id && !x.grp && seesPost(x)).sort(desc);
    const cover = p.cover && !isGone ? `<div class="pf-cover">${art.scene(p.cover)}</div>` : '<div class="pf-cover plain"></div>';
    const face = art.avatar(isGone ? {} : p.av, 168);
    const avHtml = p.avImg ? `<span class="pf-av zoom" data-act="photo" data-arg="${p.avImg}" title="Open in Photos">${face}</span>` : `<span class="pf-av">${face}</span>`;
    const a = st().acct;
    const th = Object.keys(W.threads).find((k) => W.threads[k].with === id && owns(k) && E.threadMsgs(k).length);
    const following = (W.follows[a] || []).includes(id);
    const btns = isGone ? '' : id === a ? `<button class="btn" data-act="go" data-arg="settings">${ic('gear')}Settings</button>` : `<button class="btn" data-act="follow">${ic(following ? 'check' : 'users')}${following ? 'Neighbors' : 'Add neighbor'}</button>${th ? `<button class="btn" data-act="go" data-arg="inbox/${th}">${ic('inbox')}Message</button>` : ''}`;
    const pics = posts.filter((x) => (x.img && !x.img.startsWith('doc:')) || x.imgs);
    const tab = locked || isGone ? 'posts' : ui.tab[id] || 'posts';
    const T = (k, n) => `<button class="${tab === k ? 'on' : ''}" data-act="ptab" data-arg="${id}|${k}">${n}</button>`;
    const tabs = `<div class="pf-tabs">${T('posts', 'Timeline')}${locked || isGone ? '' : pics.length ? T('photos', 'Photos') : ''}${id === 'moth' && !locked ? T('albums', 'Albums') : ''}${locked || isGone ? '' : T('friends', `Neighbors <em>${num(p.nb)}</em>`)}</div>`;
    let body;
    if (isGone) body = `<div class="bx">${empty('This account no longer exists.', '', 'users')}</div>`;
    else if (locked) body = `<div class="bx">${mothLogin()}</div>`;
    else if (tab === 'albums') body = `<div class="bx">${albums()}</div>`;
    else if (tab === 'friends') body = `<div class="bx frs">${friendsOf(id).map((f) => `<div>${av(f, 80)}<span><b class="lnk" data-act="prof" data-arg="${f}">${esc(nm(f))}</b><small>${num(P(f).nb)} neighbors</small></span></div>`).join('')}</div>`;
    else if (tab === 'photos') body = `<div class="bx gridb">${grid(pics)}</div>`;
    else if (!posts.length) body = `<div class="bx">${empty('No posts to show.', '', 'file')}</div>`;
    else body = `<div class="feed">${posts.map((x) => postCard(x)).join('')}</div>`;
    const grp = p.grp && W.groups[p.grp] ? `<button class="in-r" data-act="go" data-arg="g/${p.grp}">${ic('users')}<span>Group: <b>${esc(W.groups[p.grp].n)}</b> (${num(W.groups[p.grp].members)} members)</span></button>` : '';
    const row = (i, x) => `<div class="in-r">${ic(i)}<span>${x}</span></div>`;
    const intro = isGone ? '' : `<div class="bx itr"><h3>Intro</h3>${p.bio ? `<p>${esc(p.bio)}</p>` : ''}${(p.at || []).map((x) => row(x[0], x[1])).join('')}${p.loc ? row('home', `Lives in <b>${esc(p.loc)}, NH</b>`) : ''}${row('users', `<b>${num(p.nb)}</b> neighbors, following <b>${num(p.fw)}</b>`)}${p.joined ? row('clock', esc(p.joined)) : ''}${grp}${p.note ? `<div class="pf-note">${esc(p.note)}</div>` : ''}</div>`;
    const pbox = !locked && pics.length > 2 && tab === 'posts' ? `<div class="bx itr"><h3>Photos <a data-act="ptab" data-arg="${id}|photos">See all</a></h3><div class="g9">${pics.slice(0, 9).map((x) => `<button data-act="post" data-arg="${x.id}">${media(x.img || x.imgs[0])}</button>`).join('')}</div></div>` : '';
    const nbs = !locked && !isGone && tab === 'posts' && !W.pages.includes(id) ? friendsOf(id).filter((f) => P(f).av && P(f).av.img).slice(0, 9) : [];
    const nbox = nbs.length > 2 ? `<div class="bx itr"><h3>Neighbors <em>${num(p.nb)}</em><a data-act="ptab" data-arg="${id}|friends">See all</a></h3><div class="g9 nbs">${nbs.map((f) => `<button data-act="prof" data-arg="${f}">${art.avatar(P(f).av, 100)}<span>${esc(nm(f))}</span></button>`).join('')}</div></div>` : '';
    return `<div class="pf"><div class="bx pf-top">${cover}<div class="pf-row">${avHtml}<h1>${esc(nm(id))}${vf(id)}${p.priv ? ic('lock', 'lk') : ''}<small>@${esc(hd(id))}</small></h1><div class="pf-btns">${btns}</div></div>${tabs}</div><div class="pf-c"><div class="pf-l">${intro}${pbox}${nbox}</div><div class="pf-r">${body}</div></div></div>`;
  }
  const TOWN = ['diane', 'priya', 'bex', 'kev', 'gwen', 'eli', 'caleb', 'lowe', 'tyler', 'marge', 'dale', 'ash', 'coach', 'rita', 'kim', 'hank', 'richard', 'abbott'];
  function friendsOf(id) {
    if (id === 'lucia' || id === 'tomas') return [id === 'lucia' ? 'tomas' : 'lucia', 'hank'].slice(0, id === 'tomas' ? 2 : 1);
    if (W.follows[id]) return W.follows[id].filter((x) => !W.pages.includes(x) && E.personVis(x));
    const r = art.rng(art.hash(id)), base = TOWN.filter((x) => x !== id);
    return [...(['caleb', 'richard', 'abbott', 'user8812', 'terri', 'quinn'].includes(id) ? [] : ['juni']), ...base.sort(() => r() - 0.5).slice(0, id === 'caleb' ? 3 : 11)];
  }
  function grid(posts) {
    let out = '', y = null, buf = [];
    const flush = () => { if (buf.length) out += `<div class="yr">${y}</div><div class="grid">${buf.join('')}</div>`; buf = []; };
    posts.forEach((p) => { const yy = p.t.slice(0, 4); if (yy !== y) { flush(); y = yy; } buf.push(tile(p)); });
    flush();
    return out;
  }
  function tile(p) {
    const im = p.img || (p.imgs && p.imgs[0]);
    return `<button class="tile${im ? '' : ' txt'}" data-act="post" data-arg="${p.id}">${im ? media(im) : `<span>${esc(p.text)}</span>`}</button>`;
  }
  function mothLogin() {
    return `<div class="lockp">${ic('lock')}<b>This account is private.</b><span>Only people mothhours approves can see its posts.</span>
      <div class="login"><div class="lg-h">Is this your account? Log in to manage it.</div><div class="lg-f"><input type="password" placeholder="Password" data-keep="mothpw" data-in="login" data-enter="login" value="${esc(ui.login)}" autocomplete="off"><button class="btn pri" data-act="login">Sign in</button></div>
      <div class="lg-hint">Password hint: <i>the first thing i ever photographed, and the year</i></div>${ui.loginErr ? `<div class="err">That password isn’t right.${ui.loginErr > 1 ? ` (${ui.loginErr} tries)` : ''}</div>` : ''}</div></div>`;
  }
  function albums() {
    const open = E.has('specimens_open');
    return `<div class="albums"><button class="alb" data-act="go" data-arg="album/moth"><div class="alb-c">${open ? media('ns_crop') : `<div class="alb-lock">${ic('lock')}</div>`}</div><b>specimen box</b><span>${W.album.length} items${open ? '' : ' · locked'}</span></button></div>`;
  }
  function album() {
    if (!E.has('moth_login')) return profile('moth');
    const head = back('specimen box');
    if (!E.has('specimens_open')) {
      return head + `<div class="bx lockp">${ic('lock')}<b>This album is locked.</b><span class="ab-hint">“pin them in order of the hours.”</span><div class="login"><div class="lg-f"><input placeholder="Album password" data-keep="apw" data-in="apw" data-enter="apw" value="${esc(ui.apw)}" autocomplete="off" spellcheck="false"><button class="btn pri" data-act="apw">Open</button></div>${ui.apwErr ? `<div class="err">Nothing happens.${ui.apwErr > 1 ? ` (${ui.apwErr} tries)` : ''}</div>` : ''}</div></div>`;
    }
    return head + `<div class="bx"><p class="ab-note">6 items · Only visible to you</p><div class="spec">${W.album.map((a) => {
      const lk = a.lock && !E.cond([a.lock]);
      return `<figure class="sp ${lk ? 'lk' : ''}" ${lk ? '' : `data-act="photo" data-arg="${a.img}"`}><div class="sp-m">${lk ? `<div class="alb-lock">${ic('lock')}<span>${esc(a.lockMsg)}</span></div>` : media(a.img)}</div><figcaption>${esc(a.cap)}</figcaption></figure>`;
    }).join('')}</div></div>`;
  }
  function group(gid) {
    const g = W.groups[gid];
    if (!g) return back('Group') + empty('This group doesn’t exist.');
    const posts = W.posts.filter((p) => (g.via ? p.via === g.n : p.grp === gid) && seesPost(p)).sort((a, b) => (b.pin ? 1 : 0) - (a.pin ? 1 : 0) || desc(a, b));
    return `<div class="pf grp"><div class="bx pf-top"><div class="pf-cover">${art.scene(g.banner)}</div><div class="pf-row"><h1>${esc(g.n)}<small>${ic('globe')}Public group · ${num(g.members)} members</small></h1><div class="pf-btns"><button class="btn" data-act="nah">${ic('check')}Joined</button><button class="btn" data-act="nah">${ic('bell')}Notifications</button></div></div><div class="pf-tabs"><button class="on">Discussion</button><button data-act="nah">Members</button><button data-act="nah">Events</button><button data-act="nah">Photos</button></div></div><div class="pf-c"><div class="pf-l"><div class="bx itr"><h3>About this group</h3><p>${esc(g.about)}</p><div class="in-r">${ic('users')}<span>Admin: <b class="lnk" data-act="prof" data-arg="${g.admin}">${esc(nm(g.admin))}</b></span></div></div></div><div class="pf-r"><div class="feed">${posts.map((p) => postCard(p)).join('')}</div></div></div></div>`;
  }

  /* ---------- inbox ---------- */
  function inbox(th) {
    const a = st().acct;
    const list = E.threadsFor(a);
    if (th && !owns(th)) th = null;
    const items = list.map((t) => thItem(t, t.id === th)).join('') || `<div class="empty sm">No messages.</div>`;
    return `<div class="ib ${th ? 'has-th' : ''}"><div class="ib-list"><div class="ib-hd"><h1>Messages</h1><span>@${esc(hd(a))}</span></div><div class="ib-sc sc" data-sc="ibl">${items}</div></div><div class="ib-conv">${th ? convo(th) : empty('Your messages', 'Choose a conversation.', 'inbox')}</div></div>`;
  }
  function thItem(t, on) {
    const T = t.T, who = T.with, last = t.last;
    const typing = E.typing[t.id];
    const prev = typing ? '<i>typing…</i>' : last ? (last.unsent ? '<i>Message unsent</i>' : last.voice ? 'Voice message' : last.img ? 'Sent a photo' : last.ev ? 'Shared evidence' : esc((last.f === 'me' ? 'You: ' : '') + last.x)) : '';
    const un = st().unread[t.id];
    return `<button class="th ${on ? 'on' : ''} ${un ? 'un' : ''}" data-act="go" data-arg="inbox/${t.id}">${av(who, 46, false)}<div class="th-b"><div class="th-n"><b>${esc(nm(who))}</b>${T.acct === 'moth' ? '<span class="th-tag">mothhours</span>' : ''}<span class="th-t">${last ? E.rel(last.t) : ''}</span></div><div class="th-p">${prev}</div></div>${un ? `<span class="dot">${un}</span>` : ''}</button>`;
  }
  function convo(th) {
    const T = W.threads[th], who = T.with;
    E.view('th:' + th, () => { E.clue(T.clues || []); if (T.sec) E.secret(T.sec); if (T.think) UI().think(T.think); });
    if (st().unread[th]) E.viewAlways(() => E.markRead(th));
    const ms = E.threadMsgs(th), hid = th === 's_mom' && E.has('mask'), face = (n, l) => (hid ? `<span class="av ph" style="--s:${n}px"></span>` : av(who, n, l));
    let out = '', lastDay = '', lastT = 0;
    ms.forEach((m, i) => {
      const day = E.fmtDate(m.t);
      if (day !== lastDay) { out += `<div class="day">${day}</div>`; lastDay = day; }
      else if (m.t - lastT > 3600e3) out += `<div class="day">${E.fmtClock(m.t)}</div>`;
      lastT = m.t;
      const me = m.f === 'me';
      const nx = ms[i + 1];
      const tail = !nx || nx.f !== m.f || nx.t - m.t > 3600e3 || E.fmtDate(nx.t) !== day;
      let b;
      if (m.unsent) b = `<div class="bub unsent">${ic('trash')}<span>Message unsent</span></div>`;
      else if (m.voice) { const kv = th + ':' + i, sh = ui.tr[kv]; b = `<div class="bub vb">${player(m.voice)}<button class="vb-t" data-act="tr" data-arg="${kv}">${sh ? 'Hide transcript' : 'View transcript'}</button>${sh ? `<p>${esc(m.x)}</p>` : ''}</div>`; }
      else if (m.img) b = `<div class="bub-img" data-act="photo" data-arg="${m.img}">${media(m.img)}</div>`;
      else if (m.ev) { const v = W.ev[m.ev]; b = `<div class="bub evb">${v.img ? `<span class="evb-i">${media(v.img)}</span>` : `<span class="evb-i none">${ic('attach')}</span>`}<span><small>Evidence</small>${esc(v.t)}</span></div>`; }
      else b = `<div class="bub">${rich(m.x)}${me || !m.x || !E.has('reset_done') ? '' : `<button class="b-pr" data-act="slip" data-arg="${th}|${i}" title="Print this for the wall" aria-label="Print this message for the wall">${ic('print')}</button>`}</div>`;
      out += `<div class="msg ${me ? 'me' : 'them'} ${tail ? 'tail' : ''}">${me ? '' : tail ? face(28, false) : '<span class="av-sp"></span>'}<div class="mcol">${b}${tail ? `<span class="msg-t">${E.fmtClock(m.t)}${me && i === ms.length - 1 && E.activeDlg(th) ? ' · Seen' : ''}</span>` : ''}</div></div>`;
    });
    if (E.typing[th]) out += `<div class="msg them tail">${face(28, false)}<div class="mcol"><div class="bub typing"><i></i><i></i><i></i></div></div></div>`;
    if (!ms.length && !E.typing[th]) out += `<div class="empty sm">No messages yet.</div>`;
    const w = E.dlgWaiting(th), act = E.activeDlg(th), dr = ui.draft && ui.draft.th === th ? ui.draft : null;
    const q = ui.ask && ui.ask[th], seenAt = (ui.seenAt || {})[th];
    let comp;
    if (q) comp = `<div class="comp opts">${q.o.map((x, i) => `<button class="opt" data-act="ans" data-arg="${th}|${i}">${esc(x)}</button>`).join('')}<div class="comp-f">Type a message to ${esc(nm(who).split(' ')[0])}…</div></div>`;
    else if (w) {
      const os = E.options(w).map((o) => `<button class="opt" data-act="say" data-arg="${th}|${o[3]}">${esc(o[0])}</button>`).join('');
      const pv = w.node.p ? `<button class="opt ev" data-act="evpick" data-arg="${th}">${ic('attach')}Show evidence…</button>` : '';
      comp = `<div class="comp opts${dr ? ' busy' : ''}">${os}${pv}<div class="comp-f${dr ? ' on' : ''}">${dr ? esc(dr.s) + '<i class="cr1"></i>' : `Type a message to ${esc(nm(who).split(' ')[0])}…`}</div></div>`;
    } else if (act) comp = `<div class="comp off"><span class="dots"><i></i><i></i><i></i></span><span>${esc(nm(who).split(' ')[0])} is writing…</span></div>`;
    else comp = `<div class="comp"><button class="comp-f" data-act="notmine" data-arg="${T.live || T.acct === 'sam' ? 1 : 0}">${dr ? esc(dr.s) + '<i class="cr1"></i>' : 'Type a message…'}</button></div>`;
    const p = P(who), tip = E.has('reset_done') && !(st().prints || []).length && !E.has('pr_k_bike') && ms.some((m) => m.f !== 'me' && !m.unsent) && st().acct === 'juni' ? `<div class="cv-tip">${ic('print')}Point at a message to print it for the wall.</div>` : '';
    return `<div class="cv"><div class="cv-h"><button class="nb only-n" data-act="go" data-arg="inbox" aria-label="Back">${ic('back')}</button>${face(38)}<div class="cv-w"><b class="lnk" data-act="prof" data-arg="${who}">${esc(nm(who))}${vf(who)}</b><span>@${esc(hd(who))}${T.acct === 'moth' ? ' · via mothhours' : ''}${seenAt ? ' · ' + seenAt : ''}</span></div></div><div class="cv-b sc" data-sc="chat" data-bottom>${out}</div>${tip}${comp}</div>`;
  }

  /* ---------- settings ---------- */
  function settings(sub) {
    const a = st().acct;
    if (a !== 'juni') {
      return `<div class="gh-hd"><h1>Settings</h1></div><div class="set"><div class="set-card"><div class="set-r"><span>Account</span><b>@samhale</b></div><div class="set-r"><span>Email</span><b>s.hale@halcottmail.com</b></div><div class="set-r"><span>Recovery contact for</span><b>@juniper.hale</b></div><div class="set-r"><span>Member since</span><b>2003</b></div></div><p class="fine">Recovery contacts receive password resets for accounts that name them.</p></div>`;
    }
    if (sub === 'sched') return schedPage();
    if (sub === 'sec') return securityPage();
    if (sub === 'acct') {
      return `${back('Account')}<div class="set"><div class="set-card"><div class="set-r"><span>Username</span><b>@juniper.hale</b></div><div class="set-r"><span>Email</span><b>juni.hale@wrenmail.com</b></div><div class="set-r"><span>Recovery email</span><b>s.hale@halcottmail.com</b></div><div class="set-r"><span>Password</span><b>Changed tonight, 11:56 PM</b></div><div class="set-r"><span>Two-step login</span><b>Off</b></div></div></div>`;
    }
    const row = (r, i, t, d) => `<button class="set-i" data-act="go" data-arg="settings/${r}">${ic(i)}<span><b>${t}</b><small>${d}</small></span><span class="chev">${ic('back')}</span></button>`;
    return `<div class="gh-hd"><h1>Settings</h1><span>@juniper.hale</span></div><div class="set"><div class="set-card">${row('acct', 'users', 'Account', 'Email, recovery, password')}${row('sched', 'clock', 'Posts & scheduling', 'Drafts and scheduled posts')}${row('sec', 'lock', 'Security', 'Where you’re signed in')}</div><div class="set-card"><button class="set-i" data-act="acct" data-arg="sam">${av('sam', 26, false)}<span><b>Switch to @samhale</b><small>Juni’s account stays signed in</small></span></button></div></div>`;
  }
  function schedPage() {
    E.view('sched', () => E.clue('oct13'));
    return `${back('Posts & scheduling')}<div class="set"><h3>Scheduled posts</h3><div class="set-card sch"><div class="sch-img">${art.scene('lakeLanterns')}</div><div class="sch-b"><div class="sch-t">“you didn’t look hard enough.”</div><dl><dt>Created</dt><dd>Oct 13, 2016 · 11:58 PM</dd><dt>Scheduled for</dt><dd>Oct 14, 2017 · 11:30 PM</dd><dt>Created on</dt><dd>iPhone 6s</dd><dt>Status</dt><dd class="ok">Published</dd></dl></div></div><h3>Drafts</h3><div class="set-card"><div class="set-r"><span>No drafts.</span></div></div><p class="fine">Scheduled posts publish on time even if you’re signed out. You can schedule a post up to one year ahead.</p></div>`;
  }
  function securityPage() {
    const phoneOn = st().ch >= 3 && !E.has('session_killed');
    if (phoneOn) E.view('sess:phone', () => E.clue('juniphone'));
    const sent = st().mail.m_code1 != null;
    let phone = '';
    if (phoneOn) {
      phone = `<div class="ses warn"><span class="ses-i">${ic('wifi')}</span><div class="ses-b"><b>Juni’s iPhone</b><span>Wren Hollow, NH · <a class="lnk" data-act="place" data-arg="sheriffoffice" title="Open in Maps">44.3071, −71.5502</a></span><span class="live"><i></i>Active now</span></div>${sent ? '' : `<button class="btn" data-act="signOutPhone">Sign out</button>`}</div>`;
      if (sent) phone += `<div class="code"><span>We emailed a 6-digit code to <b>s•••@halcottmail.com</b>. Enter it to sign this device out.</span><div class="lg-f"><input inputmode="numeric" maxlength="7" placeholder="000 000" data-keep="code" data-in="code" data-enter="code" value="${esc(ui.code)}" autocomplete="one-time-code"><button class="btn pri" data-act="code">Confirm</button></div>${ui.codeErr ? `<div class="err">That code isn’t right.</div>` : ''}</div>`;
    } else if (E.has('session_killed')) phone = `<div class="ses off"><span class="ses-i">${ic('wifi')}</span><div class="ses-b"><b>Juni’s iPhone</b><span>Signed out by you</span></div></div>`;
    const log = [['Oct 14, 2016 · 11:47 PM', 'iPhone 6s · Wren Hollow'], ['Oct 14, 2017 · 11:56 PM', 'Chrome on Windows · Halcott · password reset']];
    if (st().ch >= 3) log.push(['Oct 15, 2017 · 1:02 AM', 'iPhone 6s · Wren Hollow']);
    return `${back('Security')}<div class="set"><h3>Where you’re signed in</h3><div class="set-card"><div class="ses"><span class="ses-i">${ic('home')}</span><div class="ses-b"><b>Windows PC</b><span>Halcott, NH · This device</span></div></div>${phone}</div><h3>Login activity</h3><div class="set-card">${log.reverse().map(([t, d]) => `<div class="set-r"><span>${t}</span><b>${d}</b></div>`).join('')}</div><p class="fine">Don’t recognize a device? Sign it out. We’ll send a code to your recovery email to confirm.</p></div>`;
  }
  function resetPage() {
    if (E.has('reset_done')) return empty('Password updated', 'You’re signed in to @juniper.hale.', 'check');
    return `<div class="reset"><div class="rs-card"><div class="rs-l">${logo()}<b>glasshouse</b></div><h1>Choose a new password</h1><p>for <b>@juniper.hale</b></p><label>New password<input type="password" value="lanterns-on-the-water" readonly></label><label>Confirm<input type="password" value="lanterns-on-the-water" readonly></label><button class="btn pri wide" data-act="doReset">Reset password and sign in</button><p class="fine">Requested from Lucky Star Laundromat (public Wi-Fi) · 9th Ave, Halcott · 11:51 PM</p></div></div>`;
  }

  /* =====================================================================
     MAIL
     ===================================================================== */
  const mAt = (k) => Math.max(E.parse(W.mail[k].t), st().mail[k] != null ? E.parse(st().mail[k]) : 0);
  function mailTime(ms) {
    const now = E.now(), d = new Date(ms);
    if (now - ms < 20 * 3600e3) return E.fmtClock(ms);
    return d.getFullYear() === new Date(now).getFullYear() ? E.fmtDate(ms).replace(/, \d{4}$/, '') : E.fmtDate(ms);
  }
  function mailApp(id) {
    const ids = E.mailList();
    const cmpo = id === 'compose' && E.has('juni_done');
    if (id && !ids.includes(id)) id = '';
    const unread = E.mailUnread();
    const nav = [['Inbox', 'mail', unread + 7, 1], ['Starred', 'star', 0], ['Snoozed', 'clock', 0], ['Sent', 'send', 0], ['Drafts', 'file', 3], ['Spam', 'spam', 41], ['Trash', 'trash', 0]].map(([n, i, c, on]) => `<button class="${on ? 'on' : ''}" data-act="${on ? 'mail' : 'nah'}" data-arg="">${ic(i)}<span>${n}</span>${c ? `<b>${c}</b>` : ''}</button>`).join('');
    const list = ids.map((k) => {
      const m = W.mail[k], un = m.junk ? m.bold : !m.read && !st().mailRead[k];
      const pv = m.kind === 'vm' ? '(603) 555-0148, 0:46. Tap to listen.' : m.kind === 'rec' ? 'Your call was recorded and transcribed.' : (m.body || '').split('\n').filter(Boolean).slice(0, 3).join(' ');
      return `<button class="mi ${un ? 'un' : ''}" data-act="mail" data-arg="${k}"><i class="mi-c"></i>${ic(m.star ? 'star' : 'starO', m.star ? 'st' : '')}<b>${esc(m.from)}</b><span class="mi-s"><em>${esc(m.sub)}</em> <small>- ${esc(pv)}</small></span><time>${mailTime(mAt(k))}</time></button>`;
    }).join('');
    const main = cmpo ? compose() : id ? mailRead(id) : `<div class="ml-tb"><i class="mi-c"></i>${ic('reload')}${ic('more')}<span>1-${ids.length} of 2,406</span></div><div class="ml-tabs"><b>${ic('mail')}Primary</b><span data-act="nah">${ic('users')}Social</span><span data-act="nah">${ic('store')}Promotions <em>9 new</em></span></div>${list}<div class="ml-ft">11.2 GB of 15 GB used<br>Terms · Privacy<br><br>Last account activity: 14 minutes ago</div>`;
    return `<div class="ml"><header class="ml-top"><span class="ml-logo">${art.appIcon('mail')}HalcottMail</span><div class="ml-s">${ic('search')}<span>Search mail</span></div><span class="ml-me"><span>s.hale@halcottmail.com</span>${av('sam', 30, false)}</span></header><div class="ml-body"><nav class="ml-nav"><button class="ml-comp" data-act="compose">${ic('pencil')}<span>Compose</span></button>${nav}</nav><div class="ml-main sc" data-sc="${cmpo ? 'mlc' : id ? 'mlr' : 'mll'}">${main}</div></div></div>`;
  }
  function mailRead(id) {
    const m = W.mail[id];
    if (!st().mailRead[id] && !m.read) E.viewAlways(() => { st().mailRead[id] = 1; E.changed(); });
    E.view('mail:' + id, () => { if (m.kind !== 'vm') E.clue(m.clues || []); if (m.think) UI().think(m.think); });
    const isGh = /glasshouse/i.test(m.from);
    const head = `<div class="ml-tb"><button data-act="mail" data-arg="" aria-label="Back to inbox">${ic('back')}</button>${ic('archive')}${ic('spam')}${ic('trash')}${ic('more')}</div><div class="mr-h"><h1>${esc(m.sub)} <em>Inbox</em></h1><div class="mr-f"><span class="mr-av" style="background:${isGh ? '#3b7a57' : ['#7b5ea7', '#b5533c', '#3f6fa3', '#8a7a2e'][m.from.length % 4]}">${esc(m.from[0])}</span><div><b>${esc(m.from)}</b> <small>&lt;${esc(m.addr)}&gt;</small><span>to me</span></div><time>${E.fmtFull(mAt(id))}</time></div></div>`;
    const body = m.kind === 'vm' ? vmPlayer() : m.kind === 'rec' ? recPage(m) : `<div class="mr-b ${isGh ? 'ghm' : ''}">${isGh ? '<div class="ghm-l">glasshouse</div>' : ''}<p>${esc(m.body || '').replace(/\n\n/g, '</p><p>').replace(/\n/g, '<br>')}</p>${m.btn ? `<button class="btn pri" data-act="mailbtn" data-arg="${id}">${esc(m.btn.label)}</button>` : ''}${isGh ? '<div class="ghm-f">This message was sent to s.hale@halcottmail.com. Glasshouse, Inc., Attention: Community Support, Halcott NH</div>' : ''}</div>`;
    return `<div class="mr">${head}${body}${m.kind ? '' : `<div class="mr-r"><button data-act="nah">${ic('back')}Reply</button><button data-act="nah">${ic('fwd')}Forward</button></div>`}</div>`;
  }
  const VMTX = ['Sam? Sammy, pick up. Please pick up.', 'I’m at Cutter’s. There’s a man here.', 'He says he just wants to talk. He’s got a flashlight. He’s coming down the dock.', 'If something happens, the moths have a key. It’s his name, Sammy. It’s his—'];
  const VMLN = (() => {
    const w = ((AUD.v_vm || {}).w || []).filter((x) => !/^[\[(]/.test(x[1])); let i = 0;
    const L = VMTX.map((t) => { const at = w[i] ? w[i][0] : i * 0.36; i += t.split(' ').length; return [Math.max(0, at - 0.15), t]; }), c = (AUD.v_vm || { cut: 26 }).cut;
    return [...L, [c, '[phone hits the dock] [splash]'], [(AUD.v_vm || {}).rs || c + 5, '[unclear]'], [(AUD.v_vm || {}).hs || c + 11, '[unclear]']];
  })();
  function vmPlayer() {
    const heard = E.has('vm_heard'), c = snd.clipState(), on = c && c.n === 'v_vm';
    return `<div class="vm">${player('v_vm', 'lg')}<div class="vm-meta">From <b>Juni</b> · (603) 555-0148 · October 14, 2016, 11:48 PM · ${heard ? 'Played' : 'Never played'}</div>${heard || on ? `<div class="vm-tr"><div class="vm-tl">Transcript <small>(automatic, may contain errors)</small></div>${VMLN.map(([t, x]) => `<p data-at="${t}" class="${heard && !on ? 'on' : ''}"><time>${mmss(t)}</time><span>${esc(x)}</span></p>`).join('')}</div>` : ''}${heard ? `<button class="btn vm-o" data-act="reel">${ic('sound')}Open in Reel</button>` : ''}</div>`;
  }
  function vmAt(t) {
    const cut = (AUD.v_vm || { cut: 26 }).cut, hs = (AUD.v_vm || { hs: 34 }).hs;
    document.querySelectorAll('.vm-tr p').forEach((p) => p.classList.toggle('on', +p.dataset.at <= t));
    if (t > cut + 5) { E.clue('t1148', 'cutters', 'moths'); E.addEv('ev_voicemail'); }
    if (t > hs + 3.5 && !E.has('vm_heard')) { E.set('vm_heard'); UI().think('It kept recording.'); }
  }
  const recPage = (m) => `<div class="vm">${player(m.clip, 'lg')}<div class="vm-meta">No Caller ID · ${E.has('let_in') ? 'Phone Link Player installed' : 'Needs Phone Link Player. It will install when you press play.'}</div><div class="vm-tr"><div class="vm-tl">Transcript <small>(automatic, may contain errors)</small></div>${m.lines.map((x) => `<p class="on"><span>${esc(x)}</span></p>`).join('')}</div></div>`;

  /* =====================================================================
     DRIFTBACK
     ===================================================================== */
  function driftMatch(q) {
    q = q.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '');
    if (q.length < 2) return null;
    return W.drift.filter((d) => d.url.includes(q) || d.keys.some((k) => k.includes(q) || (k.length >= 4 && q.length >= 4 && q.includes(k))));
  }
  function drift(route) {
    const [eid, ci] = (route || '').split('@');
    const D = W.drift.find((d) => d.id === eid);
    const bar = `<div class="dr-bar"><button class="dr-logo" data-act="dhome">${art.appIcon('drift')}<b>Driftback</b><small>web archive</small></button><div class="dr-s">${ic('search')}<input placeholder="An address, a name, a username…" data-keep="dq" data-in="dq" data-enter="dq" value="${esc(ui.dq)}" autocomplete="off" spellcheck="false"></div></div>`;
    if (!D) {
      const r = driftMatch(ui.dq);
      let main;
      if (!r) main = `<div class="dr-hero"><p><b>Driftback</b> has <b>412,806,119,552</b> saved web pages.</p><p>Type a web address, a name or a username in the box above.</p><p class="dr-ex">Driftback is a nonprofit. We don’t run ads. If you find this useful, please <a data-act="nah">chip in $5</a>.</p><h4>Recently browsed</h4><ul><li>wrenhollowmarina.com</li><li>halcottpubliclibrary.org/hours</li><li>geocities.example/~trainguy</li></ul></div>`;
      else if (!r.length) main = `<div class="dr-res"><div class="dr-rh">No saved pages match “${esc(ui.dq.trim())}”.</div></div>`;
      else main = `<div class="dr-res"><div class="dr-rh">${r.length} saved site${r.length > 1 ? 's' : ''}</div>${r.map((d) => `<button class="dr-r" data-act="dopen" data-arg="${d.id}"><code>${esc(d.url)}</code><b>${esc(d.title)}</b><span>${d.caps.length ? `${d.caps.length} capture${d.caps.length > 1 ? 's' : ''} · ${E.fmtDate(E.parse(d.caps[0]))}${d.caps.length > 1 ? ' to ' + E.fmtDate(E.parse(d.caps[d.caps.length - 1])) : ''}` : 'Never captured'}</span></button>`).join('')}</div>`;
      return `<div class="dr">${bar}<div class="dr-main sc" data-sc="dr">${main}</div></div>`;
    }
    const caps = D.caps;
    let c = caps.length ? (ci != null && ci !== '' ? clamp(+ci, 0, caps.length - 1) : caps.length - 1) : -1;
    const tl = caps.length ? `<div class="dr-tl">${caps.map((t, i) => `<button class="${i === c ? 'on' : ''}" data-act="dcap" data-arg="${D.id}@${i}"><i></i><b>${E.fmtDate(E.parse(t))}</b><span>${E.fmtClock(E.parse(t))}</span></button>`).join('')}</div>` : '';
    const page = c < 0 ? `<div class="dr-none">${ic('archive')}<b>${D.kind === 'private' ? 'This page was never saved.' : 'Nothing was saved before it disappeared.'}</b><span>${D.kind === 'private' ? 'The account is private. Driftback can only save what anyone can see.' : 'The account was deleted before Driftback could make a copy.'}</span></div>` : `<div class="dr-frame"><div class="dr-fb"><span>http://${esc(D.url)}</span><span>FILE ARCHIVED ON ${E.fmtFull(E.parse(caps[c]))}</span></div><div class="dr-page">${ARC[D.kind](c, D)}</div></div>`;
    return `<div class="dr">${bar}<div class="dr-main sc" data-sc="dr"><div class="dr-eh"><button class="nb" data-act="dback" aria-label="Back">${ic('back')}</button><div><code>${esc(D.url)}</code><span>${caps.length ? `Saved ${caps.length} time${caps.length > 1 ? 's' : ''}. Pick a date.` : 'Never saved'}</span></div></div>${tl}${page}</div></div>`;
  }
  function arcGh(id, o) {
    const p = P(id);
    const posts = (o.posts || []).map((x) => `<div class="ag-post"><div class="ag-ph">${art.avatar(p.av, 30)}<b>${esc(p.n)}</b><span>${esc(x.when)}</span></div>${x.text ? `<p>${rich(x.text)}</p>` : ''}${x.img ? `<div class="ag-img" data-act="photo" data-arg="${x.img}">${media(x.img)}<span>${ic('photo')}Open in Photos</span></div>` : ''}${(x.cm || []).map((c) => `<div class="ag-cm"><b>${esc(c[0])}</b> ${esc(c[1])}</div>`).join('')}</div>`).join('');
    return `<div class="arc-gh"><div class="ag-top">glasshouse</div><div class="ag-pf">${art.avatar(p.av, 64)}<div><b>${esc(p.n)}</b><span>@${esc(p.h)} · ${esc(o.nb || short(p.nb))} neighbors</span>${o.bio != null ? `<p>${esc(o.bio)}</p>` : p.bio ? `<p>${esc(p.bio)}</p>` : ''}</div></div>${posts || `<div class="ag-none">${esc(o.none || 'No posts.')}</div>`}</div>`;
  }
  const ARC = {
    north: (c) => {
      const got = E.has('got_ns_full');
      return `<div class="arc nl"><header><b>The Northlight Prize</b><nav><span>About</span><span class="on">Winners</span><span>Jury</span><span>Press</span></nav></header><div class="nl-b"><div class="nl-k">2016 Winners · Landscape</div><div class="nl-win"><div class="nl-img" data-act="photo" data-arg="ns_web">${art.scene('nightSwimWeb')}</div><div class="nl-t"><h1>Night Swim</h1><p class="nl-by">Adrian Lowe · Wren Hollow, NH</p><p class="nl-q">“The jury kept coming back to the dark edges of this one.” (M. Tran, juror)</p>${c === 0 ? `<div class="nl-dl"><b>Press kit</b><span>Full-resolution image for editorial use. TIFF, 6000 × 3750.</span><button class="arc-btn" data-act="nsDownload">${ic(got ? 'check' : 'download')}${got ? 'Saved to Photos · Open' : 'Download press image'}</button></div>` : `<div class="nl-dl gone"><b>Press kit</b><span>This image has been withdrawn at the request of its owner.</span></div>`}</div></div><div class="nl-k">Honourable mentions</div><ul class="nl-hm"><li><b>Salt Year</b> · Inés Faro</li><li><b>Route 16, February</b> · D. Okafor</li><li><b>The Other Shore</b> · Wen Liu</li></ul></div><footer>© The Northlight Foundation · Entries close each December 1</footer></div>`;
    },
    caleb: (c) => {
      const party = { when: 'Aug 2, 2015 · 12:52 AM', text: 'dad’s out of town. who’s driving lol', img: 'caleb_party', cm: [['bex.atwood', 'NOT you'], ['kev_on_the_water', 'legend']] };
      const old = [
        { when: 'Jul 29, 2015', text: 'summer’s almost over and i haven’t done a single thing' },
        { when: 'Jul 18, 2015', text: 'lake girl', img: 'cvLake', cm: [['kaylee.marsden', 'who is THAT'], ['jess_rowe', 'um. that’s not me'], ['maddie.b', 'caleb you told me that was OUR spot'], ['bex.atwood', 'omg. all three of you??']] },
        { when: 'Jul 4, 2015', text: 'dad’s lake. dad’s beer. dad’s not here', img: 'cvBeers', cm: [['kev_on_the_water', 'omw'], ['maddie.b', 'save me a seat this time']] },
        { when: 'Jun 27, 2015', text: 'relax. it’s parked', img: 'cvWheel', cm: [['kev_on_the_water', 'it was NOT parked'], ['bex.atwood', 'one day this isn’t going to be funny']] },
        { when: 'Jun 12, 2015', text: 'junior year. done. did not finish one single book', cm: [['kev_on_the_water', 'king']] },
        { when: 'May 16, 2015', text: 'came with kaylee. danced with everybody', img: 'cvProm', cm: [['kaylee.marsden', 'delete this'], ['jess_rowe', 'best night ever'], ['kaylee.marsden', 'jess i swear to god']] },
      ];
      if (c === 0) { E.view('dr:caleb0', () => { E.addEv('ev_caleb_party'); E.clue('caleb', 'lakehouse', 'aug2'); UI().think('Juni never told me about this guy.'); }); return arcGh('caleb', { nb: '1,240', bio: 'senior year. lake. that’s it.', posts: [party, ...old] }); }
      if (c === 1) { E.view('dr:caleb1', () => { E.addEv('ev_caleb_party'); E.addEv('ev_caleb_sorry'); E.clue('caleb', 'aug2', 'lakehouse'); }); return arcGh('caleb', { nb: '1,240', bio: 'senior year. lake. that’s it.', posts: [{ when: 'Aug 2, 2015 · 1:41 AM · just now', text: 'worst night of my life. i’m sorry. i’m so sorry.' }, party, ...old] }); }
      return arcGh('caleb', { nb: '88', bio: 'piano. paper. page 40.', posts: [{ when: 'Oct 20, 2016', text: 'I didn’t hurt Juni.' }, { when: 'Apr 12, 2016', text: 'some books you don’t finish. you just sit with them.', img: 'cvBook' }, { when: 'Jan 20, 2016', text: 'i ranked every owl in new hampshire. this is what i do at night now. saw-whet is number one and i won’t be taking questions' }, { when: 'Nov 3, 2015', text: 'took down a lot of old stuff. that wasn’t me.', img: 'cvType' }] });
    },
    eli: (c) => {
      const old = [{ when: 'Oct 13, 2016', text: 'fixed the old girl’s engine just in time for lantern night.', img: 'halfmoon' }, { when: 'Jul 4, 2016', text: 'best seats in town', img: 'fireworks' }];
      if (c === 0) {
        E.view('dr:eli0', () => { E.photo('eli_dock'); E.set('eli_photo_seen'); E.addEv('ev_eli_photo'); E.clue('t1158', 'cutters', 'eli'); });
        return arcGh('eli', { posts: [{ when: 'Oct 14, 2016 · 11:46 PM', text: 'someone on the cutter’s point dock with a flashlight. can’t see who. going closer', img: 'eli_dock' }, ...old] });
      }
      return arcGh('eli', { posts: old });
    },
    marina: () => {
      E.view('dr:marina', () => E.clue('marina', 'wh2291', 'eli'));
      const rows = [['3', 'Bluegill', 'WH 3020', 'H. Dorsey'], ['9', 'Second Wind', 'WH 1187', 'K. Pratt'], ['12', 'Gwendolyn', 'WH 0412', 'G. Marsh'], ['14', 'Halfmoon', 'WH 2291', 'E. Marsh'], ['21', 'Lakeshore 1', 'WH 5000', 'Voss Development'], ['22', 'Carol Anne', 'WH 4471', 'R. & C. Voss'], ['30', '(vacant)', '—', '—']];
      return `<div class="arc mar"><header><b>Wren Hollow Marina</b><span>2 Harbor Way · Fuel · Bait · Storage</span></header><h1>Slip holders, 2016 season</h1><p>Please make sure your registration number is displayed on both sides of the bow. Boats out of the water by November 15.</p><table><tr><th>Slip</th><th>Boat</th><th>Registration</th><th>Holder</th></tr>${rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td><code>${r[2]}</code></td><td>${r[3]}</td></tr>`).join('')}</table><h1>Notices</h1><p>- Whoever took the net off the fuel dock, bring it back.<br>- Night boaters: running lights ON. We mean it. This includes Lantern Night.<br>- Gas is $3.89. Do not yell at Eli about it.</p><footer>Questions? Ask for Gwen at the Bakehouse, or Eli at the fuel dock.<br><br>You are visitor number <code class="ctr">004812</code> · Best viewed in 1024 x 768</footer></div>`;
    },
    group: () => {
      E.view('dr:group', () => { E.secret('s_hidden'); E.clue('tomas', 'quarryroad', 'lucia'); });
      return `<div class="arc-gh"><div class="ag-top">glasshouse</div><div class="ag-grp"><b>Bring Juni Home</b><span>Public group · 1,906 members</span></div><div class="ag-post"><div class="ag-ph">${art.avatar(P('gwen').av, 30)}<b>Gwen Marsh</b><span>Oct 18, 2016 · 8:00 AM</span></div><p>Search update: 140 of you walked the shoreline from Cutter’s Point to the marina today. Thank you. Divers go back in tomorrow. Please bring back the orange vests.</p><div class="ag-img" data-act="photo" data-arg="searchParty">${art.scene('searchParty')}</div><div class="ag-cm hl"><b>lucia.reyes</b> My brother Tomas Reyes disappeared walking home on the quarry road last August. Nobody searched for him. Not one volunteer. While you’re out there, please look by the quarry road too. Please.</div><div class="ag-cm"><b>dianehale</b> I can’t thank you enough. All of you.</div><div class="ag-cm"><b>elimarsh</b> i’ll take the boat out again tomorrow.</div></div></div>`;
    },
    pines: () => {
      E.view('dr:pines', () => E.clue('quarry', 'pour', 'site'));
      return `<div class="arc pn"><header><b>Lakeshore Pines</b><nav><span>The Resort</span><span class="on">Phase Two</span><span>Residences</span><span>Contact</span></nav></header><div class="pn-hero">${art.scene('resort')}<div><h1>The Pines Spa</h1><p>Where the old quarry was.</p></div></div><div class="pn-b"><p>The Ashby Quarry has sat flooded and fenced since 1988. This fall it becomes the foundation of the Pines Spa: mineral pools, a cedar sauna house, and twelve treatment rooms looking out over Lake Ashby.</p><p>Site works are managed from our office at 1 Quarry Road under site foreman Hank Dorsey. The quarry will be filled and sealed in a single continuous foundation pour this October.</p><p class="pn-s">A Voss Development project.</p></div></div>`;
    },
    voss: () => {
      E.view('dr:voss', () => E.clue('truck17', 'wh4417', 'hank', 'richard'));
      const rows = [['12', '2009 dump truck', 'WH 3310', 'Lakeshore Pines site'], ['14', '2011 excavator', '—', 'Lakeshore Pines site'], ['17', '2010 pickup, white', 'WH 4417', 'H. Dorsey, site foreman'], ['18', '2010 pickup, white', 'WH 4418', 'Site crew'], ['21', '2013 pickup, black', 'WH 5120', 'R. Voss']];
      return `<div class="arc vs"><header><b>VOSS DEVELOPMENT</b><span>Building Wren Hollow since 1979</span></header><h1>Our fleet</h1><p>Every Voss vehicle is maintained to the same standard as the buildings we put up. If you see one of ours driven badly, call the office.</p><table><tr><th>Unit</th><th>Vehicle</th><th>Plate</th><th>Assigned to</th></tr>${rows.map((r) => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td><code>${r[2]}</code></td><td>${r[3]}</td></tr>`).join('')}</table><h1>Recent projects</h1><div class="vs-p"><div>${art.scene('ribbon')}<b>Lakeshore Pines, Phase One</b>62 units. Underway.</div><div>${art.scene('j_field')}<b>Duquette Field lighting</b>Donated by Voss Development, 2011.</div><div>${art.scene('emptyRoad')}<b>Quarry Rd resurfacing</b>For the Town of Wren Hollow, 2014.</div></div><footer>Voss Development LLC · Richard Voss, President · 220 Main St, Wren Hollow · (603) 555-0110<br>Proud founder of the Wren Hollow Fund (wrenhollowfund.org)</footer></div>`;
    },
    ledger: () => {
      E.view('dr:ledger', () => E.clue('quinn'));
      return `<div class="arc ld"><header><b>The Halcott Ledger</b><nav><span>News</span><span>Investigations</span><span>Region</span><span class="on">Staff</span></nav></header><div class="ld-b"><div class="ld-av">${art.avatar(P('quinn').av, 96)}</div><div><h1>Mara Quinn</h1><p class="ld-r">Investigations reporter</p><p>Mara has covered courts, police and public money in the Halcott region for eleven years. Her 2014 series on county evidence rooms won the New England Press Award.</p><p class="ld-c"><b>Tips</b> mquinn@halcottledger.com. Documents can be sent securely; ask and she’ll tell you how.</p><h2>Recent stories</h2><ul><li><b>County evidence room can’t account for 41 items, audit finds</b><small>Nov 9, 2014</small></li><li><b>One family, eleven town contracts: how Wren Hollow gets built</b><small>Mar 3, 2015</small></li><li><b>Who polices the sheriff? In four counties, nobody</b><small>Jan 22, 2016</small></li><li><b>Wren Hollow teen still missing after festival; search scaled back</b><small>Oct 19, 2016</small></li></ul></div></div></div>`;
    },
    marlow: () => {
      E.view('dr:marlow', () => 0);
      const rows = [['Nov 7, 2004', 'Voss Dev., unit 9', 'grille, hood'], ['Nov 21, 2004', 'K. Pratt Sr., Buick', 'bumper, one headlight, his pride'], ['Jun 16, 2008', 'Voss Dev., unit 12', 'grille, windshield'], ['Oct 30, 2009', 'R. Ouellette, Subaru', 'fender. Deer was fine'], ['Mar 7, 2011', 'Voss Dev., unit 14', 'bumper, undercarriage'], ['Nov 12, 2012', 'M. Pelletier, Oldsmobile', 'everything. RIP to the Oldsmobile'], ['Sep 23, 2013', 'Voss Dev., unit 21', 'hood, grille'], ['Aug 3, 2015', 'Voss Dev., unit 17', 'grille, hood, headlight, windshield'], ['Oct 19, 2016', 'Coach Duquette, minivan', 'mirror']];
      return `<div class="arc mar dw"><header><b>Marlow Auto Body</b><span>Route 9, Marlow · You hit it, we fix it</span></header><h1>🦌 THE DEER WALL 🦌</h1><p>Every deer that ever paid our rent. Bring us your bumper and get your name on the wall!</p><table><tr><th>Date</th><th>Who</th><th>Damage</th></tr>${rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table><p>Folks, deer run in the FALL. Slow down in October and November. (The Voss boys manage to hit theirs all year round. Somebody get those guys some glasses!)</p><footer>Cash or check. We don’t ask, you don’t tell, your insurance never knows.<br><br>You are visitor number <code class="ctr">001937</code></footer></div>`;
    },
    page9: () => {
      E.view('dr:page9', () => E.clue('tomas'));
      const rows = [['Nov 10, 2004', 'Denise Fournier, 26, a bookkeeper at Voss Development, has resigned and left the area, according to her employer.'], ['Nov 10, 2004', 'The library will close at noon on Wednesday for the installation of a carpet.'], ['Jun 18, 2008', 'Martin Kessler, 41, a surveyor on contract with Voss Development, has resigned and left the area, according to his employer.'], ['Jun 18, 2008', 'Found: one ferret, tan. Answers to nothing. Call the town office.'], ['Mar 9, 2011', 'Wade Tillman, 33, a driver for Voss Development, has resigned and left the area, according to his employer.'], ['Sep 25, 2013', 'Corinne Bell, 29, a clerk to the planning board, has resigned and left the area, according to the town.'], ['Sep 25, 2013', 'The bean supper raised $411 for the furnace.'], ['Aug 26, 2015', 'Tomas Reyes, 23, a night laborer at Lakeshore Pines, has resigned and left the area, according to his employer. His family has asked for information.']];
      return `<div class="arc ld gz9"><header><b>Wren Hollow Gazette</b><nav><span>Front page</span><span>Sports</span><span>Obituaries</span><span class="on">Page 9</span></nav></header><div class="g9-b"><h1>Briefs</h1><p class="g9-s">Selected from page 9, 2004 to 2017</p>${rows.map(([d, x]) => `<p><b>${d}</b>${x}</p>`).join('')}</div></div>`;
    },
    fund: () => {
      E.view('dr:fund', () => E.addEv('ev_fund'));
      const rows = [['Nov 8, 2004', 'G. Marsh, Hollow Bakehouse', 'New ovens', '$18,000'], ['Jun 17, 2008', 'D. Cusack, Cusack Towing', 'Second truck', '$31,500'], ['Mar 8, 2011', 'W. Duquette', 'Field lighting', '$22,000'], ['Sep 24, 2013', 'M. Pelletier', 'New roof', '$9,400'], ['Aug 4, 2015', 'Marlow Auto Body', 'Community partner', '$4,000'], ['Aug 5, 2015', 'T. Brandt', 'Tuition', '$6,000'], ['Apr 28, 2016', 'A. Lowe', 'Arts award', '$4,000'], ['Oct 13, 2016', 'G. Marsh', 'Search supplies: 140 vests, 200 flyers', '$2,180'], ['Nov 1, 2016 to present', 'S. Hale, Halcott', 'Housing, monthly', '$450']];
      return `<div class="arc wf"><header><b>The Wren Hollow Fund</b><span>Taking care of our own since 2004</span></header><h1>Annual report</h1><p>Every small town has hard days. When one of our neighbors has one, the Fund is there, quietly, with a little something to help. We never ask for anything back. Every dollar is given by our friends at Voss Development.</p><table><tr><th>Date</th><th>Neighbor</th><th>For</th><th>Amount</th></tr>${rows.map((r) => `<tr>${r.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</table><p class="wf-t">Trustees: Richard Voss, Sheriff Roy Abbott, Gwen Marsh</p><footer>Wren Hollow takes care of its own.</footer></div>`;
    },
    juni: () => arcGh('juni', { posts: [{ when: 'Oct 12, 2016', text: 'day 3 of lantern folding at gwen’s. send help. and tape', img: 'paperTable' }, { when: 'Oct 3, 2016', text: 'some mornings the water feels like it’s watching', img: 'dockFog' }] }),
    tomas: () => { E.view('dr:tomas', () => E.clue('tomas')); return arcGh('tomas', { posts: [{ when: 'Aug 1, 2015', text: 'night shift then home to this one. chispa runs the house.', img: 'tomasDog' }, { when: 'Jul 20, 2015', text: 'first paycheck from the pines job. mama is getting a new stove whether she likes it or not' }] }); },
    private: () => '',
    gone: () => '',
  };

  /* =====================================================================
     PHOTOS
     ===================================================================== */
  const PV = (A.PV = { id: null, z: 1, x: 0, y: 0, e: 0, c: 1 });
  function pvReset(id) { Object.assign(PV, { id, z: 1, x: 0, y: 0, e: 0, c: 1 }); ui.pvMsg = null; ui.lowresNoted = 0; }
  function exifFor(id) {
    const p = W.posts.find((x) => x.img === id || (x.imgs || []).includes(id));
    return p ? { Uploaded: E.fmtFull(E.parse(p.t)), By: '@' + P(p.by).h, Note: 'Glasshouse removes camera details from uploads.' } : { Note: 'No details saved with this image.' };
  }
  function photos(id) {
    if (!id) return library();
    if (PV.id !== id) pvReset(id);
    const I = W.img[id] || {};
    const isDoc = id.startsWith('doc:');
    E.viewAlways(() => E.photo(id));
    E.view('img:' + id, () => collectImg(id));
    if (ui.info) E.view('info:' + id, () => { E.clue(I.infoClues || []); if (I.infoEv) E.addEv(I.infoEv); if (I.hush === 'info') A.hush(); });
    const found = (I.hot || []).filter((h) => st().seen['hs:' + id + ':' + h.id]);
    const marks = found.map((h) => `<i class="hs" style="left:${h.x / 10}%;top:${h.y / 6.25}%"></i>`).join('');
    const content = isDoc ? `<div class="docwrap">${art.doc(id.slice(4))}</div>` : art.scene(I.s || id, 'pv-svg', true);
    const exif = I.exif || exifFor(id);
    const info = ui.info ? `<aside class="pv-info"><h3>${esc(titleFor(id))}</h3><dl>${Object.entries(exif).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${k === 'GPS' ? `<a class="lnk" data-act="gps" data-arg="${esc(v)}" title="Open in Maps">${esc(v)}</a>` : esc(v)}</dd>`).join('')}</dl>${found.length ? `<h4>What you found</h4><ul>${found.map((h) => `<li>${esc(h.label)}</li>`).join('')}</ul>` : ''}</aside>` : '';
    const zoom = `<div class="pt-g"><button class="pt-b" data-act="pvz" data-arg="0.8" aria-label="Zoom out">${ic('minus')}</button><span class="pv-zl">100%</span><button class="pt-b" data-act="pvz" data-arg="1.25" aria-label="Zoom in">${ic('plus')}</button></div>`;
    const lab = isDoc ? '' : `<label class="pt-s">${ic('sun')}<span>Exposure</span><input type="range" min="0" max="4" step="0.1" value="0" data-pvs="e"><output data-pvo="e">+0.0</output></label><label class="pt-s">${ic('contrast')}<span>Contrast</span><input type="range" min="0.6" max="2" step="0.05" value="1" data-pvs="c"><output data-pvo="c">1.00</output></label>`;
    const hasHot = (I.hot || []).length;
    return `<div class="pv ${I.lowres ? 'lowres' : ''} ${ui.info ? 'with-info' : ''}"><div class="pv-top"><button class="nb" data-act="plib" aria-label="All photos">${ic('back')}</button><div class="pv-ti"><b>${esc(titleFor(id))}</b>${I.lowres ? '<span class="warn">Compressed web copy</span>' : hasHot ? `<span>${found.length ? `${found.length} found · ` : ''}Scroll to zoom. Click on anything that looks off.</span>` : ''}</div><button class="tb ${ui.info ? 'on' : ''}" data-act="pvInfo">${ic('info')}<span>Info</span></button></div><div class="pv-body"><div class="pv-stage"><div class="pv-img ${isDoc ? 'is-doc' : ''}" data-r="${isDoc ? '' : art.ratio(I.s || id).toFixed(4)}">${content}${marks}</div><div class="pv-msg"></div></div>${info}</div><div class="pv-tools">${zoom}${lab}<button class="pt-b txt" data-act="pvReset">Reset</button></div></div>`;
  }
  function library() {
    const ps = st().photos;
    return `<div class="lib sc" data-sc="lib"><div class="lib-h"><h1>All photos</h1><span>${ps.length} item${ps.length === 1 ? '' : 's'}</span></div>${ps.length ? `<div class="lib-g">${ps.map((id) => `<button class="lib-i" data-act="photo" data-arg="${id}"><div class="lib-m${id.startsWith('doc:') ? ' doc' : ''}">${media(id)}</div><span>${esc(titleFor(id))}</span></button>`).join('')}</div>` : empty('No photos yet', 'Open any photo to look at it closely. It’ll be kept here.', 'photo')}</div>`;
  }
  function pvApply() {
    const root = document.querySelector('.pv');
    if (!root) return;
    const stage = root.querySelector('.pv-stage'), img = root.querySelector('.pv-img');
    if (!stage || !img) return;
    const sw = stage.clientWidth, sh = stage.clientHeight;
    const isDoc = img.classList.contains('is-doc');
    const ar = +img.dataset.r || 1.6;
    const w = isDoc ? Math.min(sw * 0.92, 560) : Math.min(sw, sh * ar);
    img.style.width = w + 'px';
    let ih = isDoc ? img.offsetHeight : w / ar;
    if (isDoc && ih > sh - 24 && sw > 600) { img.style.width = (w * (sh - 24)) / ih + 'px'; ih = img.offsetHeight; }
    if (!isDoc) img.style.height = ih + 'px';
    const mx = Math.max(0, (w * PV.z - sw) / 2 + 80), my = Math.max(0, (ih * PV.z - sh) / 2 + 80);
    PV.x = clamp(PV.x, -mx, mx);
    PV.y = clamp(PV.y, -my, my);
    img.style.setProperty('--z', PV.z);
    img.style.transform = `translate(${PV.x}px, ${PV.y}px) scale(${PV.z})`;
    const k = Math.pow(2, PV.e) * PV.c, b = 0.5 * (1 - PV.c);
    root.querySelectorAll('filter').forEach((f) => {
      if (!/lab$/.test(f.id) || !f.firstElementChild) return;
      [...f.firstElementChild.children].forEach((fn) => { fn.setAttribute('slope', k.toFixed(3)); fn.setAttribute('intercept', b.toFixed(3)); });
    });
    img.style.filter = root.classList.contains('lowres') && PV.e > 0.6 ? `blur(${Math.min(2.4, PV.e * 0.6).toFixed(2)}px) contrast(1.1)` : '';
    root.querySelectorAll('[data-pvs]').forEach((s) => { const v = PV[s.dataset.pvs]; if (+s.value !== v) s.value = v; s.style.setProperty('--p', ((v - s.min) / (s.max - s.min)) * 100 + '%'); });
    const oe = root.querySelector('[data-pvo="e"]'), oc = root.querySelector('[data-pvo="c"]'), zl = root.querySelector('.pv-zl');
    if (oe) oe.textContent = '+' + PV.e.toFixed(1);
    if (oc) oc.textContent = PV.c.toFixed(2);
    if (zl) zl.textContent = Math.round(PV.z * 100) + '%';
  }
  A.pvApply = () => {
    pvApply();
    if (PV.id === 'ns_full' && st().routes.photos === 'ns_full') snd.bed('idle', PV.e > 0.6 ? 'a_idle' : null, clamp((PV.e - 0.6) / 2, 0, 1) * clamp(0.35 + (PV.z - 1) / 3, 0.35, 1), 500);
    else snd.bed('idle', null, 0, 500);
  };
  function pvZoom(f, cx, cy) {
    const stage = document.querySelector('.pv-stage');
    if (!stage) return;
    const r = stage.getBoundingClientRect();
    if (cx == null) { cx = r.left + r.width / 2; cy = r.top + r.height / 2; }
    const z2 = clamp(PV.z * f, 1, 8);
    const ox = cx - (r.left + r.width / 2), oy = cy - (r.top + r.height / 2);
    const qx = (ox - PV.x) / PV.z, qy = (oy - PV.y) / PV.z;
    PV.x = ox - qx * z2; PV.y = oy - qy * z2; PV.z = z2;
    if (z2 === 1) { PV.x = 0; PV.y = 0; }
    pvApply();
  }
  function pvMsg(text, kind = '') { ui.pvMsg = { text, kind, at: Date.now() }; pvShowMsg(); }
  let pvMsgT = 0;
  function pvShowMsg() {
    const el = document.querySelector('.pv-msg');
    if (!el) return;
    const m = ui.pvMsg;
    clearTimeout(pvMsgT);
    if (!m || Date.now() - m.at > 7000) { el.className = 'pv-msg'; return; }
    el.className = 'pv-msg in ' + m.kind;
    el.innerHTML = `${ic(m.kind === 'found' ? 'eye' : 'info')}<span>${esc(m.text)}</span>`;
    pvMsgT = setTimeout(() => { el.className = 'pv-msg'; }, 7000 - (Date.now() - m.at));
  }
  function pvClick(e) {
    const img = document.querySelector('.pv-img');
    const I = W.img[PV.id];
    if (!img || !I || !I.hot) return;
    const r = img.getBoundingClientRect();
    const vx = ((e.clientX - r.left) / r.width) * 1000, vy = ((e.clientY - r.top) / r.height) * 625;
    const ok = (h) => (!h.exp || PV.e >= h.exp - 0.05) && PV.z >= (h.zoom || 1) - 0.05;
    const cands = I.hot.map((h) => ({ h, d: Math.hypot(vx - h.x, vy - h.y) })).filter((o) => o.d <= o.h.r + 10 / PV.z).sort((a, b) => a.d - b.d).map((o) => o.h);
    if (!cands.length) return;
    const key = (h) => 'hs:' + PV.id + ':' + h.id;
    const h = cands.find((x) => ok(x) && !st().seen[key(x)]) || cands.find(ok) || cands[0];
    if (h.exp && PV.e < h.exp - 0.05) return pvMsg('Too dark to make out. There’s something there, though.');
    if (PV.z < (h.zoom || 1) - 0.05) return pvMsg(h.small || 'Too small to make out. Zoom in closer.');
    const first = !st().seen[key(h)];
    st().seen[key(h)] = 1;
    E.clue(h.clues || []);
    if (h.ev) E.addEv(h.ev);
    if (first) { GH.sfx && GH.sfx.find(); if (h.hush) A.hush(); }
    pvMsg(h.label, 'found');
    E.changed();
  }
  function pvBind() {
    const stage = document.querySelector('.pv-stage');
    if (!stage || stage._b) return;
    stage._b = 1;
    let drag = null;
    stage.addEventListener('pointerdown', (e) => { if (e.button > 0) return; drag = { x: e.clientX, y: e.clientY, px: PV.x, py: PV.y, moved: 0 }; try { stage.setPointerCapture(e.pointerId); } catch (er) {} });
    stage.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 5) drag.moved = 1;
      if (drag.moved) { PV.x = drag.px + dx; PV.y = drag.py + dy; pvApply(); stage.classList.add('drag'); }
    });
    const up = (e) => { if (drag && !drag.moved) pvClick(e); drag = null; stage.classList.remove('drag'); };
    stage.addEventListener('pointerup', up);
    stage.addEventListener('pointercancel', () => { drag = null; stage.classList.remove('drag'); });
    stage.addEventListener('wheel', (e) => { e.preventDefault(); pvZoom(e.deltaY < 0 ? 1.18 : 1 / 1.18, e.clientX, e.clientY); }, { passive: false });
    stage.addEventListener('dblclick', (e) => pvZoom(PV.z >= 7.9 ? 1 / 8 : 2, e.clientX, e.clientY));
  }
  window.addEventListener('resize', () => pvApply());
  A.pvSlide = (k, v) => {
    PV[k] = +v;
    A.pvApply();
    const I = W.img[PV.id] || {};
    if (I.lowres && k === 'e' && PV.e > 1.4 && !ui.lowresNoted) { ui.lowresNoted = 1; pvMsg('This is a compressed copy. In the dark parts there’s nothing left but blocks of noise.'); }
  };

  /* =====================================================================
     MAP
     ===================================================================== */
  const fmtLL = (ll) => `${Math.abs(ll[0]).toFixed(4)}° N, ${Math.abs(ll[1]).toFixed(4)}° W`;
  function mapMatches(q) {
    q = (q || '').trim().toLowerCase().replace(/[−–—]/g, '-');
    if (q.length < 2) return null;
    const m = /(-?\d{1,3}\.\d+)\s*°?\s*([ns])?[\s,;]+(-?\d{1,3}\.\d+)\s*°?\s*([ew])?/i.exec(q);
    if (m) {
      let lat = +m[1], lng = +m[3];
      if (m[2] === 's') lat = -Math.abs(lat);
      if (m[4] === 'w' || !m[4]) lng = -Math.abs(lng);
      let best = null, bd = 1;
      W.places.forEach((p) => { const d = Math.hypot(p.ll[0] - lat, p.ll[1] - lng); if (d < bd) { bd = d; best = p; } });
      return bd < 0.004 ? [best] : [];
    }
    return W.places.filter((p) => (p.n + ' ' + p.a).toLowerCase().replace(/’/g, "'").includes(q.replace(/’/g, "'")) || (q.length > 3 && p.d.toLowerCase().includes(q)));
  }
  const starRow = (n) => `<i class="stars" style="--n:${n}"></i>`;
  function mapApp(sel) {
    const pl = W.places.find((p) => p.id === sel);
    if (pl) E.view('place:' + pl.id, () => pl.clue && E.clue(pl.clue));
    const res = mapMatches(ui.mq), sky = GH.MAP.layer === 'sat';
    const list = res == null ? '' : res.length ? `<div class="ms-r">${res.map((p) => `<button data-act="place" data-arg="${p.id}">${ic('pin')}<span><b>${esc(p.n)}</b><small>${esc(p.a)}</small></span></button>`).join('')}</div>` : `<div class="ms-r"><div class="ms-none">Nothing in Wren Hollow matches that.</div></div>`;
    const act = (i, t) => `<button data-act="nah">${ic(i)}<span>${t}</span></button>`;
    const card = pl && !(res && res.length) ? `<div class="mc sc"><button class="mc-x" data-act="place" data-arg="" aria-label="Close">${ic('close')}</button><div class="mc-i">${art.scene(pl.img)}</div><div class="mc-h"><b>${esc(pl.n)}</b>${pl.st ? `<span class="mc-s">${pl.st.toFixed(1)} ${starRow(pl.st)} ${pl.rn} reviews</span>` : ''}<span>${esc(pl.cat)}</span></div><div class="mc-a">${act('fwd', 'Directions')}${act('save', 'Save')}${act('pin', 'Nearby')}${act('share', 'Share')}</div><p>${esc(pl.d)}</p><div class="mc-r">${ic('pin')}<span>${esc(pl.a)}, Wren Hollow, NH</span></div><div class="mc-r">${ic('globe')}<span>${fmtLL(pl.ll)}</span></div>${pl.rv && pl.rv.length ? `<h4>Reviews</h4>${pl.rv.map(([n, k, t]) => `<div class="mc-v"><b>${esc(n)}</b>${starRow(k)}<p>${esc(t)}</p></div>`).join('')}` : ''}</div>` : '';
    return `<div class="mp-app"><div class="mp-c"></div><div class="ms"><div class="ms-in">${ic('search')}<input placeholder="Search Wren Hollow, or paste coordinates" data-keep="mq" data-in="mq" data-enter="mqgo" value="${esc(ui.mq)}" autocomplete="off" spellcheck="false">${ui.mq ? `<button class="nb sm" data-act="mqx" aria-label="Clear">${ic('close')}</button>` : ''}</div>${list}</div>${card}<button class="ml-n${GH.MAP.near ? ' on' : ''}" data-act="mnear">${ic('users')}Neighbors nearby</button><button class="ml-y${sky ? ' sky' : ''}" data-act="mlayer" aria-label="${sky ? 'Map' : 'Satellite'} view"><span>${sky ? 'Map' : 'Satellite'}</span></button><div class="mz"><button data-act="mzoom" data-arg="1.8" aria-label="Zoom in">${ic('plus')}</button><button data-act="mzoom" data-arg="0.55" aria-label="Zoom out">${ic('minus')}</button></div><div class="m-at">${sky ? 'Imagery USGS · ' : ''}Map data © OpenStreetMap contributors</div></div>`;
  }

  /* =====================================================================
     RECORDED AUDIO
     ===================================================================== */
  const mmss = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  function player(n, cls = '') {
    const c = snd.clipState(), on = c && c.n === n, D = AUD[n] || { d: 0, p: [] };
    snd.load(n);
    return `<div class="ap ${cls}${on ? ' on' : ''}" data-ap="${n}"><button data-act="clip" data-arg="${n}" aria-label="${on ? 'Stop' : 'Play'}">${ic(on ? 'pause' : 'play')}</button><span class="ap-w">${(D.p || []).map((v) => `<i style="height:${Math.max(9, v)}%"></i>`).join('')}</span><time>${mmss(on ? c.t : D.d)}</time></div>`;
  }
  function tickClip(n, t) {
    document.querySelectorAll(`[data-ap="${n}"]`).forEach((r) => {
      const b = r.querySelectorAll('.ap-w i'), D = AUD[n].d;
      b.forEach((x, i) => x.classList.toggle('on', t != null && i / b.length < t / D));
      const m = r.querySelector('time'); if (m) m.textContent = mmss(t == null ? D : t);
    });
  }
  A.player = player;

  /* =====================================================================
     REEL (Sam's audio editor)
     ===================================================================== */
  const WV = (A.WV = { f1: 60, f2: 6000, t: 0, h: null, at: 0, nd: null, tm: 0, got: {} });
  const VMD = AUD.v_vm || { d: 46, hs: 34, he: 45, hw: [], w: [], cut: 26 };
  const f2y = (f) => (1 - Math.log(f / 60) / Math.log(100)) * 100, y2f = (y) => 60 * Math.pow(100, 1 - y);
  const hz = (f) => (f >= 1000 ? (f / 1000).toFixed(1) + ' kHz' : Math.round(f / 10) * 10 + ' Hz');
  function wave() {
    const row = (g) => { const done = E.has(g.f); return `<div class="rx-w"><small>${mmss(g.a)}</small><p>${g.w.map((w, i) => { const on = done || WV.got[g.k + i]; return `<span class="${on ? 'on' : ''}">${on ? esc(w[1]) : '·'.repeat(Math.max(3, w[1].length))}</span>`; }).join(' ')}</p></div>`; };
    return `<div class="rx"><div class="rx-b"><button data-act="wvplay" class="rx-p" aria-label="Play or stop">${ic(WV.h ? 'pause' : 'play')}</button><span class="rx-t">${mmss(WV.t)} / ${mmss(VMD.d)}</span><button data-act="wvseek" data-arg="${VMD.cut + 4}">After the splash</button><button data-act="wvreset">Reset filter</button><span class="rx-n">Keep only what’s between the lines. Drag them.</span></div><div class="rx-s"><img src="img/spec.jpg" alt="Spectrogram of the voicemail" draggable="false"><i class="rx-d hi"></i><i class="rx-d lo"></i><i class="rx-l" data-l="f2"><b></b></i><i class="rx-l" data-l="f1"><b></b></i><i class="rx-h"></i><span class="rx-a" style="left:3%">her</span><span class="rx-a" style="left:${(VMD.cut / VMD.d) * 100 + 0.6}%">splash</span>${SEG.map((g) => `<span class="rx-a" style="left:${(g.a / VMD.d) * 100}%">???</span>`).join('')}</div>${SEG.map(row).join('')}</div>`;
  }
  function waveApply() {
    const r = document.querySelector('.rx-s'); if (!r) return;
    const y1 = f2y(WV.f1), y2 = f2y(WV.f2);
    r.querySelector('[data-l="f1"]').style.top = y1 + '%'; r.querySelector('[data-l="f2"]').style.top = y2 + '%'; r.querySelector('[data-l="f1"]').classList.toggle('dn', y1 > 94); r.querySelector('[data-l="f2"]').classList.toggle('up', y2 < 6);
    r.querySelector('[data-l="f1"] b').textContent = hz(WV.f1); r.querySelector('[data-l="f2"] b').textContent = hz(WV.f2);
    r.querySelector('.rx-d.hi').style.height = y2 + '%'; r.querySelector('.rx-d.lo').style.height = 100 - y1 + '%';
    r.querySelector('.rx-h').style.left = (WV.t / VMD.d) * 100 + '%';
    const t = document.querySelector('.rx-t'); if (t) t.textContent = `${mmss(WV.t)} / ${mmss(VMD.d)}`;
    if (WV.nd) { const n = snd.now(); WV.nd.h.forEach((x) => x.frequency.setTargetAtTime(WV.f1, n, 0.02)); WV.nd.l.forEach((x) => x.frequency.setTargetAtTime(WV.f2, n, 0.02)); WV.nd.g.gain.setTargetAtTime(waveGain(), n, 0.05); }
  }
  /* a narrower band gets turned up, the way you'd ride the gain by hand */
  const waveGain = () => 1 + 9 * clamp(1 - Math.log(WV.f2 / WV.f1) / Math.log(100), 0, 0.75);
  const SEG = [
    { k: 'r', f: 'vm_radio', ev: 'ev_radio', w: VMD.rw || [], a: VMD.rs || 27, b: VMD.re || 32, ok: () => WV.f1 >= 720 && WV.f1 <= 1700 && WV.f2 >= 1850 && WV.f2 <= 5000 },
    { k: 'h', f: 'vm_clean', ev: 'ev_hankcall', w: VMD.hw || [], a: VMD.hs, b: VMD.he, ok: () => WV.f1 >= 130 && WV.f1 <= 430 && WV.f2 >= 620 && WV.f2 <= 1900 },
  ];
  function waveStop() { clearInterval(WV.tm); if (WV.h) { const h = WV.h; WV.h = null; h.stop(80); } WV.nd = null; snd.duck(1, 800); }
  A.waveTick = (t) => {
    const p = WV.t; WV.t = t;
    SEG.forEach((g) => {
      if (E.has(g.f)) return;
      g.w.forEach((w, i) => { if (!WV.got[g.k + i] && w[0] > p - 0.05 && w[0] <= t && g.ok()) { WV.got[g.k + i] = 1; E.changed(); } });
      const n = Object.keys(WV.got).filter((x) => x[0] === g.k).length;
      if (g.w.length && n >= Math.ceil(g.w.length * 0.7) && t >= g.b - 0.5) { E.addEv(g.ev); E.set(g.f); snd.fx('hit', 0.6); A.hush(); }
    });
    waveApply();
  };
  function wavePlay() {
    if (WV.h) { waveStop(); E.changed(); return; }
    if (WV.t >= VMD.d - 0.3) WV.t = 0;
    snd.stopClip(); snd.duck(0.15);
    const c = snd.ac(); let chain = [];
    if (c) {
      const f = (ty, fr) => { const b = c.createBiquadFilter(); b.type = ty; b.frequency.value = fr; b.Q.value = 0.8; return b; };
      const g = c.createGain(); g.gain.value = waveGain(); const cp = c.createDynamicsCompressor(); cp.threshold.value = -14; cp.ratio.value = 8;
      WV.nd = { h: [f('highpass', WV.f1), f('highpass', WV.f1), f('highpass', WV.f1)], l: [f('lowpass', WV.f2), f('lowpass', WV.f2), f('lowpass', WV.f2)], g };
      chain = [...WV.nd.h, ...WV.nd.l, g, cp];
    }
    const off = WV.t; let at = performance.now();
    WV.h = snd.play('v_vm', { offset: off, chain, vol: 1, bus: snd.bus().voBus });
    WV.h.ready.then(() => { at = performance.now(); });
    WV.tm = setInterval(() => { const t = off + (performance.now() - at) / 1000; if (t >= VMD.d) { waveStop(); WV.t = VMD.d; E.changed(); return; } A.waveTick(t); }, 50);
    E.changed();
  }
  function waveBind() {
    const r = document.querySelector('.rx-s'); if (!r || r._b) return; r._b = 1;
    let d = null;
    const yOf = (e) => { const b = r.getBoundingClientRect(); return clamp((e.clientY - b.top) / b.height, 0, 1); };
    r.addEventListener('pointerdown', (e) => {
      const f = y2f(yOf(e)), n1 = Math.abs(Math.log(f / WV.f1)), n2 = Math.abs(Math.log(f / WV.f2)), near = Math.min(n1, n2) < 0.28, l = e.target.closest('.rx-l');
      if (l || near) { d = l ? l.dataset.l : n1 < n2 ? 'f1' : 'f2'; e.preventDefault(); }
      else { const b = r.getBoundingClientRect(), on = !!WV.h; if (on) waveStop(); WV.t = clamp((e.clientX - b.left) / b.width, 0, 0.99) * VMD.d; waveApply(); if (on) wavePlay(); }
    });
    window.addEventListener('pointermove', (e) => { if (!d) return; const f = y2f(yOf(e)); if (d === 'f1') WV.f1 = clamp(f, 60, WV.f2 / 1.5); else WV.f2 = clamp(f, WV.f1 * 1.5, 6000); waveApply(); });
    window.addEventListener('pointerup', () => { d = null; });
  }

  /* evidence as files */
  function evThumb(k) {
    const v = W.ev[k];
    return v.img ? `<div class="ev-i${v.img.startsWith('doc:') ? ' doc' : ''}">${media(v.img)}</div>` : `<div class="ev-i none">${ic(k === 'ev_voicemail' ? 'play' : k === 'ev_scanner' ? 'wifi' : 'attach')}</div>`;
  }

  /* =====================================================================
     THE EMAIL
     ===================================================================== */
  const BODY = {
    photo: 'One of the attachments is my sister’s photo. Turn the brightness all the way up and look at the top left.',
    tomas: 'Tomas Reyes sent his last text at 1:04 AM. The photo is from 1:12.',
    money: 'There’s a work order for the truck. It says not to log it.',
    five: 'There are five trucks, and five deer, and five people who left town. Please look at the dates.',
    threat: 'Somebody has been threatening my family for a year.',
    poster: 'Please check when her missing poster was made.',
    voice: 'Please listen to the voicemail. All the way to the end. I didn’t, for a year.',
    radio: 'Then listen again, higher up, and read what was on the scanner at 11:48 that night.',
    caleb: 'Caleb Voss said it himself.',
    list: 'This is a list of who got paid. My name is on it. I didn’t know.',
  };
  function compose() {
    const pick = st().pick, evs = Object.keys(W.ev).filter((k) => st().ev[k]), sel = evs.filter((k) => pick.ev[k]), keys = E.strength(sel);
    const rcs = S.recip.filter((r) => E.cond(r.req)), to = rcs.filter((r) => pick.rc[r.id]);
    const left = 31 * 60 - st().clock;
    const chips = to.map((r) => `<button class="tc" data-act="pickRc" data-arg="${r.id}">${esc(r.n)}${ic('close')}</button>`).join('');
    const sug = rcs.filter((r) => !pick.rc[r.id]).map((r) => `<button data-act="pickRc" data-arg="${r.id}"><b>${esc(r.n)}</b><small>${esc(r.d)}</small></button>`).join('');
    const lines = Object.keys(BODY).filter((k) => keys.has(k)).map((k) => `<p class="cm-l">${BODY[k]}</p>`).join('');
    const files = sel.map((k) => `<button class="cm-at" data-act="pickEv" data-arg="${k}">${evThumb(k)}<span>${esc(W.ev[k].t)}</span>${ic('close')}</button>`).join('');
    const rest = evs.filter((k) => !pick.ev[k]).map((k) => `<button class="cm-at" data-act="pickEv" data-arg="${k}">${evThumb(k)}<span>${esc(W.ev[k].t)}</span>${ic('plus')}</button>`).join('');
    return `<div class="cmx"><div class="cmx-h">New Message<span>${Math.max(0, Math.floor(left / 60))} h ${Math.max(0, left % 60)} min until they pour</span></div><div class="cmx-r"><label>To</label><div class="cmx-to">${chips || '<span class="gh">Who gets this?</span>'}</div></div>${sug ? `<div class="cmx-sg">${sug}</div>` : ''}<div class="cmx-r"><label>Subject</label><b>Tomas Reyes. Please read this before 7 AM.</b></div>
      <div class="cmx-b"><p>My name is Sam Hale. Juni Hale is my sister. This is about her, and about Tomas Reyes.</p>${lines}<p>They’re filling the Ashby Quarry with concrete at 7:00 this morning. It was supposed to be in two weeks. Please get there first.</p><p>Sam Hale</p></div>
      ${files ? `<div class="cmx-f">${files}</div>` : ''}<div class="cmx-n">${!sel.length ? 'I need to attach something. Nobody’s going to take my word for it.' : keys.size >= 7 || (keys.size >= 5 && E.has('caleb_statement')) ? 'Nobody can explain all of that away.' : keys.size >= 5 ? 'It’s a lot. It’d be more if somebody had confessed.' : keys.size >= 3 ? 'It’s a story so far. A lawyer’s going to call it a story.' : 'That’s not enough. They’ll shrug.'}</div>
      ${rest ? `<details class="cmx-d" ${sel.length ? '' : 'open'}><summary>${ic('attach')}Attach files (${evs.length - sel.length})</summary><div class="cmx-f">${rest}</div></details>` : ''}
      <div class="cmx-go">${ui.sending ? `<div class="undo"><span>Sending…</span><button data-act="undo">Undo</button><button data-act="sendGo">Send now</button></div>` : `<button class="btn pri big" data-act="sendAsk" ${to.length && sel.length ? '' : 'disabled'}>Send</button><button class="btn" data-act="mail" data-arg="">Save draft</button>`}</div></div>`;
  }

  /* =====================================================================
     RENDER + ACTIONS
     ===================================================================== */
  A.render = (app) => {
    const r = st().routes[app] || '';
    switch (app) {
      case 'gh': return gh(r);
      case 'mail': return mailApp(r);
      case 'drift': return drift(r);
      case 'photos': return photos(r);
      case 'map': return mapApp(r);
      case 'wave': return wave();
    }
    return '';
  };
  A.after = (app, rebuilt) => {
    A.hcCheck();
    if (app === 'photos' && st().routes.photos) { if (rebuilt) pvBind(); A.pvApply(); pvShowMsg(); }
    if (app === 'wave') { waveBind(); waveApply(); } else if (WV.h) waveStop();
    snd.place(app === 'photos' && st().routes.photos && Date.now() > hushTo ? st().routes.photos : null, 0.9);
    if (app !== 'photos') snd.bed('idle', null, 0, 600);
    if (app === 'map') GH.MAP.mount(document.querySelector('.mp-c'), st().routes.map || '');
  };
  A.crumb = (app) => {
    const r = st().routes[app] || '';
    if (app === 'gh') return '@' + hd(st().acct);
    if (app === 'photos' && r) return titleFor(r);
    if (app === 'drift' && r) { const D = W.drift.find((d) => d.id === r.split('@')[0]); return D ? D.url : ''; }
    return '';
  };

  const X = A.acts;
  const go = (r) => UI().open('gh', r);
  X.go = (r) => { ui.menu = false; ui.ta = false; if (r === 'home') X.fresh(); go(r); };
  X.back = () => UI().back();
  X.prof = (id) => { ui.menu = false; ui.ta = false; go('p/' + id); };
  X.post = (id) => go('post/' + id);
  X.photo = (id) => { if (!id) return; if (PV.id !== id) pvReset(id); UI().open('photos', id); };
  X.plib = () => UI().open('photos', '');
  X.like = (id) => { ui.liked[id] = ui.liked[id] ? '' : 'like'; if (ui.liked[id]) GH.sfx && GH.sfx.like(); E.changed(); };
  X.gal = (a) => { const [id, i] = a.split(':'); ui.gal[id] = +i; E.changed(); };
  X.follow = () => UI().think('Not tonight.');
  const NAH = ['Not now.', 'Not what I’m here for.', 'That can wait.', 'Focus.', 'Later. Maybe.'];
  let nahAt = 0, nahI = 0;
  X.nah = () => { if (Date.now() - nahAt < 4000) return; nahAt = Date.now(); UI().think(NAH[nahI++ % NAH.length]); };
  X.nocm = () => { if (Date.now() - nahAt < 4000) return; nahAt = Date.now(); UI().think(st().acct === 'juni' ? 'I’m not posting anything as her.' : 'I haven’t posted since last October. I’m not starting tonight.'); };
  X.nocm2 = () => UI().think('I’m right here.');
  X.slip = (a) => { const [th, i] = a.split('|'), m = E.threadMsgs(th)[+i]; if (m && !m.unsent && m.x) GH.WALL.slip(th, m, nm(W.threads[th].with)); };
  X.typecm = () => { if (GH.OT.typeKey) GH.OT.typeKey(); };
  X.postcm = () => { if (GH.OT.typeDone) GH.OT.typeDone(); };
  X.notmine = (a) => { if (Date.now() - nahAt < 4000) return; nahAt = Date.now(); UI().think(a === '1' ? 'I don’t know what else to say.' : 'I can read these. I’m not going to answer as her.'); };
  X.gq = () => { ui.ta = false; go('search'); };
  X.menu = () => { ui.menu = !ui.menu; E.changed(); };
  X.acct = (a) => {
    ui.menu = false;
    if (a === 'juni' && (!E.has('reset_done') || E.has('lockedout'))) return;
    if (st().acct !== a) { st().acct = a; st().routes.gh = 'home'; UI().toast('gh', 'Switched account', a === 'juni' ? 'Now reading as @juniper.hale' : 'Back to @samhale'); }
    E.changed();
  };
  X.srch = (t) => { ui.q = t || ''; ui.ta = false; go('search'); E.changed(); };
  X.ptab = (a) => { const [id, t] = a.split('|'); ui.tab[id] = t; E.changed(); };
  X.login = () => {
    const v = ui.login.replace(/\s+/g, '').toLowerCase();
    if (v === 'rufus2005') {
      ui.login = ''; ui.loginErr = 0;
      E.set('moth_login'); E.clue('moths');
      UI().toast('gh', 'Signed in to mothhours', 'Its messages now show up in Juni’s inbox.');
      GH.sfx && GH.sfx.unlock2();
    } else { ui.loginErr++; GH.sfx && GH.sfx.fail(); }
    E.changed();
  };
  X.apw = () => {
    const v = ui.apw.replace(/[^a-z]/gi, '').toUpperCase();
    if (v === 'TOMAS') { ui.apw = ''; E.set('specimens_open'); E.clue('specimens'); GH.sfx && GH.sfx.unlock2(); }
    else { ui.apwErr++; GH.sfx && GH.sfx.fail(); }
    E.changed();
  };
  X.doReset = () => { E.set('reset_done'); GH.sfx && GH.sfx.unlock2(); };
  X.signOutPhone = () => { E.act(['mail', 'm_code1']); E.changed(); };
  X.code = () => {
    if (ui.code.replace(/\D/g, '') === '731406') {
      ui.code = ''; ui.codeErr = 0;
      E.set('session_killed'); E.clue('juniphone');
      UI().toast('gh', 'Device signed out', 'Juni’s iPhone no longer has access to @juniper.hale.');
      GH.sfx && GH.sfx.unlock2();
    } else { ui.codeErr++; GH.sfx && GH.sfx.fail(); }
    E.changed();
  };
  X.mail = (id) => UI().open('mail', id || '');
  X.mailopen = (id) => UI().open('mail', id);
  X.mailbtn = (id) => { const m = W.mail[id]; if (m && m.btn) E.run(m.btn.act); };
  X.clip = (n) => {
    const c = snd.clipState();
    if (c && c.n === n) { snd.stopClip(); E.changed(); return; }
    if (n === 'v_vm' && !E.has('vm_ready')) { UI().think(E.has('vm_tried') ? 'Not yet. I can’t.' : 'A year, and I’ve never pressed play. I can’t. Not yet.'); E.set('vm_tried'); return; }
    if (n === 'v_threat' && !E.has('let_in')) { st().vars.letin = st().clock; E.set('let_in'); UI().toast('pc', 'Phone Link Player', 'Installed. No restart needed.'); GH.sfx.notify(); }
    if (WV.h) waveStop();
    snd.clip(n, (t) => { tickClip(n, t); if (n === 'v_vm' && t != null) vmAt(t); if (t == null) E.changed(); });
    st().seen['clip:' + n] = 1;
    E.changed();
  };
  X.tr = (k) => { ui.tr[k] = !ui.tr[k]; E.changed(); };
  X.reel = () => { snd.stopClip(); UI().open('wave', ''); if (!E.has('reel_open')) { E.set('reel_open'); WV.t = 0; UI().think('Okay. This I know how to do.'); } };
  X.wvplay = () => wavePlay();
  X.wvseek = (t) => { const on = !!WV.h; if (on) waveStop(); WV.t = +t; waveApply(); if (on) wavePlay(); E.changed(); };
  X.wvreset = () => { WV.f1 = 60; WV.f2 = 6000; waveApply(); };
  X.compose = () => { if (E.has('juni_done')) UI().open('mail', 'compose'); else if (Date.now() - nahAt > 4000) { nahAt = Date.now(); UI().think('Not yet. I don’t have the whole thing.'); } };
  X.dhome = () => { ui.dq = ''; UI().open('drift', ''); };
  X.dback = () => UI().open('drift', '');
  X.dopen = (id) => UI().open('drift', id);
  X.dcap = (a) => UI().open('drift', a);
  X.dq = () => E.changed();
  X.nsDownload = () => {
    if (!E.has('got_ns_full')) {
      E.photo('ns_full'); E.set('got_ns_full'); E.addEv('ev_nightswim'); E.clue('nightswim', 'northlight');
      UI().toast('photos', 'Saved to Photos', 'Night Swim, press file (full resolution)', 'photo', 'ns_full');
      GH.sfx && GH.sfx.unlock2();
      E.changed();
    } else X.photo('ns_full');
  };
  X.mzoom = (f) => GH.MAP.zoom(+f);
  X.mlayer = () => { GH.MAP.set(GH.MAP.layer === 'sat' ? 'map' : 'sat'); E.changed(); };
  X.mnear = () => { GH.MAP.near = !GH.MAP.near; GH.MAP.draw(); E.changed(); };
  X.gps = (v) => { const r = mapMatches(v); UI().open('map', r && r[0] ? r[0].id : ''); };
  X.mqx = () => { ui.mq = ''; E.changed(); };
  X.rx = (a) => { const [id, k] = a.split('|'); ui.liked[id] = k; GH.sfx && GH.sfx.like(); E.changed(); };
  X.place = (id) => { if (id) ui.mq = ''; UI().open('map', id || ''); };
  X.mqgo = () => { const r = mapMatches(ui.mq); if (r && r.length) { ui.mq = ''; UI().open('map', r[0].id); } else E.changed(); };
  X.hint = (k) => E.hint(k);
  X.pickEv = (k) => { st().pick.ev[k] = !st().pick.ev[k]; E.changed(); };
  X.pickRc = (k) => { st().pick.rc[k] = !st().pick.rc[k]; E.changed(); };
  const picked = () => ({ rc: S.recip.filter((r) => st().pick.rc[r.id] && E.cond(r.req)), evs: Object.keys(st().pick.ev).filter((k) => st().pick.ev[k] && st().ev[k]) });
  let sendT = 0;
  X.sendAsk = () => {
    const { rc, evs } = picked();
    if (!rc.length || !evs.length || ui.sending) return;
    ui.sending = true; GH.sfx && GH.sfx.send(); E.changed();
    if (!(E.speed && E.speed < 0.5) && !E.has('rv_called') && !rc.some((r) => r.id === 'abbott')) { E.set('rv_called'); GH.OT.offer(); return; }   // the phone rings
    if (!(E.speed && E.speed < 0.5)) sendT = setTimeout(() => X.sendGo(), 9000);
  };
  X.undo = () => { clearTimeout(sendT); ui.sending = false; E.changed(); };
  X.sendGo = () => {
    clearTimeout(sendT);
    if (!ui.sending) return;
    ui.sending = false;
    const { rc, evs } = picked(), o = {};
    rc.forEach((r) => (o[r.id] = true));
    E.send(o, evs);
  };
  X.evpick = (th) => {
    const evs = Object.keys(W.ev).filter((k) => st().ev[k]);
    UI().modal(`<div class="md-h"><h2>Show evidence</h2><button class="nb sm" data-act="mclose" aria-label="Close">${ic('close')}</button></div><div class="evp">${evs.map((k) => `<button class="evp-i" data-act="present" data-arg="${th}|${k}">${evThumb(k)}<span><b>${esc(W.ev[k].t)}</b><small>${esc(W.ev[k].d)}</small></span></button>`).join('') || empty('No evidence yet', 'Find something you could show someone.', 'attach')}</div>`, 'wide');
  };
  X.present = (a) => { const [th, k] = a.split('|'); UI().closeModal(); E.present(th, k); };
  const pause = (ms) => new Promise((r) => setTimeout(r, ms));
  X.say = async (a) => {
    const [th, i] = a.split('|'), w = E.dlgWaiting(th);
    if (!w || ui.draft) return;
    const o = w.node.o[+i], full = (o[2] && o[2].say) || o[0];
    if (!(E.speed && E.speed < 0.5)) {
      const step = Math.max(1, Math.ceil(full.length / 55));
      for (let n = step; n < full.length + step; n += step) { ui.draft = { th, s: full.slice(0, n) }; E.changed(); if (n % 3 < step) GH.sfx && GH.sfx.key(); await pause(24); }
      await pause(200);
    }
    ui.draft = null;
    E.choose(th, +i);
  };
  /* somebody else at the keyboard */
  X.ans = (a) => { const [th, i] = a.split('|'), q = ui.ask && ui.ask[th]; if (q) q.pick(+i); };
  A.tickClip = tickClip;
  A.ghost = async (th, text) => {
    if (E.speed && E.speed < 0.5) return;
    for (let n = 1; n <= text.length; n++) { ui.draft = { th, s: text.slice(0, n) }; E.changed(); GH.sfx && GH.sfx.key(); await pause(85 + Math.random() * 130); }
    await pause(1700);
    for (let n = text.length; n >= 0; n--) { ui.draft = { th, s: text.slice(0, n) }; E.changed(); await pause(32); }
    ui.draft = null; E.changed();
  };
  X.fresh = () => { (st().feedAt = st().feedAt || {})[st().acct] = st().clock; const e = document.querySelector('.gh-sc'); if (e) e.scrollTop = 0; E.changed(); };
  X.pvz = (f) => pvZoom(+f);
  X.pvReset = () => { Object.assign(PV, { z: 1, x: 0, y: 0, e: 0, c: 1 }); pvApply(); };
  X.pvInfo = () => { ui.info = !ui.info; E.changed(); };

  const IN = A.ins;
  IN.q = (v) => { ui.q = v; E.changed(); };
  IN.gq = (v) => { ui.q = v; ui.ta = true; E.changed(); };
  IN.login = (v) => { ui.login = v; };
  IN.apw = (v) => { ui.apw = v; };
  IN.code = (v) => { ui.code = v; };
  IN.dq = (v) => { ui.dq = v; if (st().routes.drift) st().routes.drift = ''; E.changed(); };
  IN.mq = (v) => { ui.mq = v; E.changed(); };

})();
