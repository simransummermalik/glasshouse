/* Glasshouse: photos, documents, avatars, icons.
   Every picture is a file in img/. Sizes live in js/photos.js (GH.PH). */
(function () {
  const GH = (window.GH = window.GH || {});
  const PH = GH.PH || {};
  let uid = 0;
  const ids = (n) => { const o = uid; if (n != null) uid = n; return o; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function rng(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => (s = (s * 16807) % 2147483647) / 2147483647;
  }
  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return Math.abs(h) || 7;
  }

  /* ---------- photos ---------- */
  const ratio = (name) => { const d = PH[name]; return d ? d[0] / d[1] : 1.6; };
  function scene(name, cls = '', withLab = false) {
    const d = PH[name];
    if (!d) return `<span class="ph none ${cls}"></span>`;
    const src = `src="img/${name}.jpg" width="${d[0]}" height="${d[1]}" alt="" decoding="sync" draggable="false"`;
    if (!withLab) return `<img class="ph ${cls}" ${src}>`;
    const id = 'u' + ++uid + 'lab';
    const f = (c) => `<feFunc${c} type="linear" slope="1" intercept="0"/>`;
    return `<svg class="ph-f" width="0" height="0" aria-hidden="true"><filter id="${id}" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feComponentTransfer>${f('R')}${f('G')}${f('B')}</feComponentTransfer></filter></svg><img class="ph ${cls}" style="filter:url(#${id})" ${src}>`;
  }

  /* ---------- documents (HTML, sized in cqw) ---------- */
  const D = {
    northlight: () => `<div class="doc d-mag"><div class="m-top"><span>northlight prize 2016</span><span>results</span></div><div class="m-img">${scene('nightSwimWeb')}</div><div class="m-title">Night Swim</div><div class="m-by">Adrian Lowe, Wren Hollow NH<br>First prize, Landscape</div></div>`,
    missingJuni: () => `<div class="doc d-poster"><div class="p-h">MISSING</div><div class="p-img">${scene('p_juni')}</div><div class="p-name">JUNIPER “JUNI” HALE</div><p>Age 19 &nbsp; 5'6" &nbsp; Brown hair, brown eyes<br>Last seen at Lantern Night, Fri Oct 14, near Cutter's Point.<br><b>Was wearing the yellow raincoat in this photo.</b></p><div class="p-foot">ANY INFORMATION PLEASE CALL<br>Wren Hollow Sheriff's Office &nbsp; (603) 555-0119<br>or Diane &nbsp; (603) 555-0162</div></div>`,
    missingSam: () => `<div class="doc d-poster"><div class="p-h">MISSING</div><div class="p-img"><img class="ph" src="img/av/sam.jpg" alt=""></div><div class="p-name">SAM HALE</div><p>Last seen Sunday, Oct 15, at about 5:40 AM, at home, 418 Delancey St, Halcott.<br>Very upset since the anniversary.<br><b>May not want to be found.</b></p><div class="p-foot">ANY INFORMATION PLEASE CALL<br>Wren Hollow Sheriff's Office &nbsp; (603) 555-0119<br>or Gwen &nbsp; (603) 555-0104</div></div>`,
    missingTomas: () => `<div class="doc d-poster d-poster2"><div class="p-h">MISSING / DESAPARECIDO</div><div class="p-img">${scene('p_tomas')}</div><div class="p-name">TOMAS REYES, 23</div><p>Last seen Aug 2 around 1 AM walking home from work (Lakeshore Pines site) on the quarry road. Gray jacket, black cap, red backpack. Last text 1:04 AM.</p><div class="p-foot">CALL OR TEXT LUCIA (603) 555-0177<br>Marlow NH. Please share. Por favor compartir.</div></div>`,
    podcast: () => `<div class="doc d-pod"><div class="pd-i">${scene('pod')}</div></div>`,
    workorder: () => `<div class="doc d-form"><div class="f-h"><b>VOSS DEVELOPMENT LLC</b><span>FLEET MAINT. W.O. <i>No.</i> 2219</span></div><table><tr><th>UNIT</th><td class="hw">17</td><th>PLATE</th><td class="hw">WH 4417</td></tr><tr><th>DATE IN</th><td class="hw">8/3/15</td><th>SHOP</th><td class="hw">Marlow Auto Body</td></tr></table><div class="f-l">WORK TO BE PERFORMED</div><ol class="hw"><li>replace front grille</li><li>replace hood (dent + crease)</li><li>R headlight assy</li><li>windshield (impact)</li></ol><div class="f-l">CAUSE OF DAMAGE</div><div class="f-blank"></div><div class="f-note hw">Paid cash. Do not log.<span>R.V.</span></div></div>`,
    threat: () => `<div class="doc d-shot"><div class="sh-st"><span>2:14</span><span>LTE 41%</span></div><div class="sh-bar"><span class="sh-av"></span><b>user_8812</b></div><div class="sh-t">OCT 3, 2016, 2:14 AM</div><div class="sh-msg">Leave it in the lake or you go in with it.</div><div class="sh-msg">Your sibling's place on Delancey has nice window boxes.</div><div class="sh-in">Message…</div></div>`,
    tomastext: () => `<div class="doc d-phone"><div class="sh-st"><span>9:52</span><span>LTE 78%</span></div><div class="ph-h">Tomas 🐶</div><div class="ph-d">Sun, Aug 2, 1:04 AM</div><div class="ph-in">walking back on the quarry rd. phone at 3%. tell mama ill be late</div><div class="ph-d">1:30 AM</div><div class="ph-out">where are you??</div><div class="ph-d">2:10 AM</div><div class="ph-out">Tomas?</div><div class="ph-d">3:02 AM</div><div class="ph-out">please</div><div class="ph-r">Not Delivered</div></div>`,
    letter: () => `<div class="doc d-mail"><div class="lm-r"><span>To</span>mquinn@halcottledger.com</div><div class="lm-r"><span>Subject</span>the quarry road</div><div class="lm-r"><span>Saved</span>Draft, Oct 13, 2016</div><p>Ms. Quinn,</p><p>I'm the one who wrote to you about the Northlight photo. I'll bring the SD card to Halcott on the 15th. The original file shows a Voss Development truck on the quarry road at 1:12 AM on August 2, 2015. That is eight minutes after Tomas Reyes sent his last text.</p><p>I have a work order. I have a threat. I am not going to the sheriff and I think you'll understand why when you see it.</p><p>If I don't come please look anyway.</p><p>J.H.</p></div>`,
    noteS: () => `<div class="doc d-note hw"><div class="n-h">Sammy,</div><p>If you're reading this you found the box, which means you found the moths, which means you're still the same person who could find me at hide and seek in under a minute. Annoying.</p><p>I'm sorry it's you. I'm glad it's you.</p><p>I'm not at the bottom of the lake. I'm somewhere with bad coffee and good light. I stayed gone because they said your street, and your door, and your window boxes.</p><p>You know where I am now. Come find me.</p><div class="n-s">J</div></div>`,
    pour: () => `<div class="doc d-pour"><div class="po-i">${scene('resort')}</div><div class="po-b"><div class="po-t">Lakeshore Pines Phase Two</div><p>The old Ashby Quarry, closed since 1988, becomes THE PINES SPA!</p><div class="po-d"><s>Foundation pour: Mon, Oct 30, 7:00 AM</s><br>NEW DATE: Sun, Oct 15, 7:00 AM</div></div></div>`,
  };
  const doc = (name) => (D[name] ? D[name]() : `<div class="doc">${esc(name)}</div>`);

  /* ---------- avatars ---------- */
  const BLANK = '<svg class="av-i" viewBox="0 0 64 64"><rect width="64" height="64" fill="#cfd4d6"/><circle cx="32" cy="25" r="12" fill="#fff"/><path d="M8 64c0-15 10-24 24-24s24 9 24 24z" fill="#fff"/></svg>';
  function avatar(a, size = 40) {
    if (!a || !a.img) return BLANK;
    return `<img class="av-i" src="img/av/${a.img}.jpg" width="${size}" height="${size}" alt="" decoding="sync" draggable="false">`;
  }

  /* ---------- icons: solid glyphs on a 16 grid ---------- */
  const F = {
    home: 'M8 1 .5 8H3v7h3.8v-4.6h2.4V15H13V8h2.5z',
    search: 'M6.6 1a5.6 5.6 0 1 0 3.4 10l3.6 3.6 1.4-1.4-3.6-3.6A5.6 5.6 0 0 0 6.6 1zm0 2a3.6 3.6 0 1 1 0 7.2 3.6 3.6 0 0 1 0-7.2z',
    inbox: 'M8 1C3.9 1 .7 3.8.7 7.4c0 2 1 3.8 2.6 5V15l2.4-1.4c.7.2 1.5.3 2.3.3 4.1 0 7.3-2.9 7.3-6.5S12.1 1 8 1z',
    bell: 'M8 16a2 2 0 0 0 2-2H6a2 2 0 0 0 2 2zm5.5-5V7a5.5 5.5 0 0 0-4.3-5.4v-.4a1.2 1.2 0 0 0-2.4 0v.4A5.5 5.5 0 0 0 2.5 7v4L1 12.5v.8h14v-.8z',
    heart: 'M8 14.6S1 10.4 1 5.7C1 3.5 2.6 2 4.4 2 6 2 7.2 2.9 8 4.1 8.8 2.9 10 2 11.6 2 13.4 2 15 3.5 15 5.7c0 4.7-7 8.9-7 8.9zM8 12.6c1.8-1.2 5.4-4 5.4-6.9 0-1.4-.9-2.2-1.9-2.2-1.3 0-2.2.9-3.5 3-1.3-2.1-2.2-3-3.5-3-1 0-1.9.8-1.9 2.2 0 2.9 3.6 5.7 5.4 6.9z',
    heartFill: 'M8 14.6S1 10.4 1 5.7C1 3.5 2.6 2 4.4 2 6 2 7.2 2.9 8 4.1 8.8 2.9 10 2 11.6 2 13.4 2 15 3.5 15 5.7c0 4.7-7 8.9-7 8.9z',
    comment: 'M1 2h14v9.5H8.6L4.5 15v-3.5H1zm1.4 1.4v6.7h3.5v1.9l2.2-1.9h5.5V3.4z',
    share: 'M9 1.8l6.3 5.7L9 13.2V9.8c-4 0-6.5 1.2-8.2 4C1.1 9.5 4 5.9 9 5.4z',
    back: 'M10.8 1.8 4.6 8l6.2 6.2 1.5-1.5L7.6 8l4.7-4.7z',
    fwd: 'M5.2 1.8 11.4 8l-6.2 6.2-1.5-1.5L8.4 8 3.7 3.3z',
    reload: 'M8 2a6 6 0 1 0 5.8 7.6h-2.1A4 4 0 1 1 8 4c1.1 0 2 .4 2.8 1.1L8.6 7.3H14V1.9l-1.8 1.8A6 6 0 0 0 8 2z',
    close: 'M3.2 1.8 8 6.6l4.8-4.8 1.4 1.4L9.4 8l4.8 4.8-1.4 1.4L8 9.4l-4.8 4.8-1.4-1.4L6.6 8 1.8 3.2z',
    lock: 'M4 7V5a4 4 0 0 1 8 0v2h1v8H3V7zm1.8 0h4.4V5a2.2 2.2 0 0 0-4.4 0z',
    photo: 'M1 2.5h14v11H1zm1.5 9.5h11L10 7 7.6 10 6 8.4zM5 4.5a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6z',
    gear: 'M6.9 1h2.2l.4 1.9 1.2.5 1.6-1 1.6 1.5-1.1 1.6.5 1.3 1.7.3v2.1l-1.8.4-.5 1.2 1 1.6-1.5 1.5-1.6-1-1.2.5L9 15H6.9l-.4-1.9-1.2-.5-1.6 1-1.6-1.5 1.1-1.6-.5-1.3L1 8.9V6.8l1.8-.4.5-1.2-1-1.6 1.5-1.5 1.6 1 1.2-.5zM8 5.6a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 0 0 0-4.8z',
    more: 'M3 6.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm5 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm5 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z',
    caret: 'M3 5.5h10L8 11z',
    send: 'M1 1l14.5 7L1 15l2.2-6L10 8 3.2 7z',
    play: 'M3.5 1.5v13L14 8z',
    pause: 'M3 2h3.6v12H3zm6.4 0H13v12H9.4z',
    pin: 'M8 .8a5 5 0 0 0-5 5C3 9.6 8 15.4 8 15.4s5-5.8 5-9.6a5 5 0 0 0-5-5zm0 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4z',
    archive: 'M1 2h14v3.5H1zm1 4.5h12V14H2zm3.5 1.7v1.6h5V8.2z',
    mail: 'M1 3h14l-7 5.6zm0 1.8L8 10.3l7-5.5V13H1z',
    check: 'M6 11.8 2.2 8 .8 9.4 6 14.6 15.4 4.4 14 3z',
    sound: 'M1 5.5h3L8 2v12L4 10.5H1zM10 5.2v5.6c1.2-.5 2-1.6 2-2.8s-.8-2.3-2-2.8zm0-3.4v1.6c2.1.6 3.6 2.4 3.6 4.6S12.1 12 10 12.6v1.6c3-.6 5.2-3.2 5.2-6.2S13 2.4 10 1.8z',
    mute: 'M1 5.5h3L8 2v12L4 10.5H1zm8.6.4 1-1L12.5 7l2-2 1 1-2 2 2 2-1 1-2-2-2 2-1-1 2-2z',
    wifi: 'M8 12.2 5.9 10a3 3 0 0 1 4.2 0zM8 3C5 3 2.4 4.2.4 6l1.5 1.6A9 9 0 0 1 8 5.2a9 9 0 0 1 6.1 2.4L15.6 6A11.300 11.300 0 0 0 8 3zm0 3.8c-1.900 0-3.600.7-4.900 1.900l1.400 1.500A5.200 5.200 0 0 1 8 8.900c1.300 0 2.600.5 3.500 1.300l1.400-1.500A7.200 7.200 0 0 0 8 6.800z',
    plus: 'M7 2h2v5h5v2H9v5H7V9H2V7h5z',
    minus: 'M2 7h12v2H2z',
    sun: 'M8 4.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM7.200 0h1.600v3H7.200zm0 13h1.600v3H7.200zM0 7.200h3v1.600H0zm13 0h3v1.600h-3zM2 3.200 3.200 2l2 2L4 5.200zm8.800 8.800 1.200-1.200 2 2-1.200 1.200zM2 12.800l2-2L5.200 12l-2 2zM10.800 4l2-2L14 3.200l-2 2z',
    contrast: 'M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zm0 1.700v10.600A5.300 5.300 0 0 1 8 2.700z',
    info: 'M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zm-1 6h2v5H7zm0-3h2v2H7z',
    download: 'M7 1h2v7l2.600-2.600L13 6.800l-5 5-5-5 1.400-1.400L7 8zM2 13h12v2H2z',
    users: 'M5.500 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm5.300-.500a2.400 2.400 0 1 0 0-4.800 2.400 2.400 0 0 0 0 4.800zM0 14v-1c0-2.500 2.500-4 5.500-4s5.500 1.500 5.500 4v1zm12.200 0H16v-1c0-2.200-1.900-3.700-4.700-3.800.600 1 .900 2 .900 3.300z',
    eye: 'M8 3C4 3 1.300 6 .300 8 1.300 10 4 13 8 13s6.700-3 7.700-5C14.700 6 12 3 8 3zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm0 1.700a1.300 1.300 0 1 0 0 2.600 1.300 1.300 0 0 0 0-2.600z',
    key: 'M5 4a4 4 0 1 0 3.700 5.500H11V12h2V9.500h2.500v-2H8.700A4 4 0 0 0 5 4zm0 2.300a1.700 1.700 0 1 1 0 3.400 1.700 1.700 0 0 1 0-3.400z',
    clock: 'M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zM7.200 4h1.600v3.600l2.700 1.600-.800 1.300-3.500-2.100z',
    attach: 'M11.800 5.200 6 11a1 1 0 0 1-1.400-1.400L11 3.200A2.400 2.400 0 0 1 14.400 6.600L7.600 13.400A3.900 3.900 0 0 1 2.100 7.900l5.400-5.400-1.200-1.200L.9 6.700a5.600 5.600 0 0 0 7.900 7.900l6.800-6.800a4.100 4.100 0 0 0-5.800-5.800L3.400 8.400a2.700 2.700 0 0 0 3.800 3.800L13 6.400z',
    layers: 'M2 2h12v3H2zm0 4.500h12v3H2zM2 11h12v3H2z',
    hint: 'M8 1a5 5 0 0 0-3 9c.6.500 1 1.100 1 1.800h4c0-.7.4-1.300 1-1.800a5 5 0 0 0-3-9zM6 13h4v.8a1.500 1.500 0 0 1-1.500 1.500h-1A1.500 1.500 0 0 1 6 13.800z',
    grid: 'M1.500 1.500h6v6h-6zm7 0h6v6h-6zm-7 7h6v6h-6zm7 0h6v6h-6z',
    print: 'M4 1h8v4H4zM2 6h12a1 1 0 0 1 1 1v5h-3v3H4v-3H1V7a1 1 0 0 1 1-1zm3.500 4v3.500h5V10zM12 7.500v1.300h1.300V7.500z',
    trash: 'M6 1h4v1.200h4V4H2V2.200h4zM3 5h10l-1 10H4z',
    flag: 'M3 1h2v1h9l-2.500 4L14 10H5v5H3z',
    globe: 'M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zM6.300 2.900A9 9 0 0 0 5 7.200H2.600a5.500 5.500 0 0 1 3.700-4.300zM2.600 8.800H5c.1 1.600.6 3.100 1.300 4.300a5.500 5.500 0 0 1-3.700-4.300zM8 13.300c-.7-.9-1.400-2.500-1.500-4.500h3c-.1 2-.8 3.600-1.500 4.500zM6.500 7.200C6.600 5.200 7.300 3.600 8 2.700c.7.9 1.400 2.500 1.500 4.500zm3.200 5.900A9 9 0 0 0 11 8.800h2.400a5.500 5.500 0 0 1-3.700 4.300zM11 7.200a9 9 0 0 0-1.300-4.300 5.500 5.500 0 0 1 3.700 4.300z',
    cal: 'M2 2.500h2V1h2v1.500h4V1h2v1.500h2V15H2zM3.500 7v6.500h9V7z',
    store: 'M1.500 2h13L16 6a2.200 2.200 0 0 1-2 2.200V15H2V8.200A2.200 2.200 0 0 1 0 6zM4 9.500V13h4V9.500zm5.500 0V15H12V9.500z',
    save: 'M3 1h10v14l-5-3.800L3 15z',
    star: 'M8 .8l2.200 4.700 5.100.7-3.700 3.600.9 5.100L8 12.400l-4.500 2.500.9-5.100L.7 6.200l5.100-.7z',
    starO: 'M8 .8l2.200 4.700 5.100.7-3.700 3.600.9 5.100L8 12.400l-4.500 2.500.9-5.100L.7 6.200l5.100-.7zm0 3L6.800 6.400l-2.900.4 2.100 2-.5 2.900L8 10.300l2.500 1.400-.5-2.900 2.100-2-2.900-.4z',
    pencil: 'M11.600 1.300l3.100 3.100L5 14.100l-4 1 1-4z',
    spam: 'M5 1h6l4 4v6l-4 4H5l-4-4V5zm2.100 3v5h1.800V4zm0 6v2h1.800v-2z',
    file: 'M3 1h6.500L13 4.500V15H3zm6 1.200V5h2.800z',
    folder: 'M1 3h5l1.500 1.800H15V14H1z',
  };
  function icon(n, cls = '') {
    return `<svg class="ic ${cls}" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${F[n] || F.more}"/></svg>`;
  }

  /* ---------- favicons and taskbar icons ---------- */
  const APPI = {
    gh: '<svg viewBox="0 0 32 32"><rect width="32" height="32" rx="4" fill="#3b7a57"/><path d="M22.600 9.200v12.500c0 4.300-2.500 6.600-6.900 6.600-2.300 0-4.300-.6-5.800-1.700l1.300-2.700c1.100.9 2.700 1.400 4.300 1.400 2.600 0 3.700-1.200 3.700-3.500v-.7c-1 1.100-2.500 1.700-4.200 1.700-3.600 0-6.300-2.500-6.300-6.200S11.400 8.900 15 8.900c1.800 0 3.400.6 4.300 1.900V9.200zm-7 4c-2 0-3.400 1.300-3.400 3.400s1.400 3.400 3.400 3.400 3.500-1.300 3.500-3.400-1.500-3.400-3.500-3.400z" transform="translate(0 -2.500)" fill="#fff"/></svg>',
    mail: '<svg viewBox="0 0 32 32"><rect x="2" y="6" width="28" height="20" rx="2" fill="#5b8fc7"/><path d="M3 8l13 10L29 8" fill="none" stroke="#fff" stroke-width="2.4"/></svg>',
    drift: '<svg viewBox="0 0 32 32"><rect width="32" height="32" rx="2" fill="#f5c400"/><path d="M16 5a11 11 0 1 1-10.300 7.200L3 11.300 9.500 6l1.800 8.200-2.800-1A8 8 0 1 0 16 8z" fill="#222"/><path d="M15 11h2.400v5l3.600 2.200-1.200 2-4.800-2.900z" fill="#222"/></svg>',
    photos: '<svg viewBox="0 0 32 32"><rect x="2" y="5" width="28" height="22" rx="2" fill="#fff" stroke="#7b8790"/><rect x="4" y="7" width="24" height="18" fill="#8ec3e6"/><circle cx="22" cy="12" r="2.600" fill="#ffe27a"/><path d="M4 25v-5l7-8 6 7 3-3 8 7v2z" fill="#3f7f4b"/></svg>',
    map: '<svg viewBox="0 0 32 32"><path d="M2 6l9-3 10 3 9-3v23l-9 3-10-3-9 3z" fill="#e8e4d8"/><path d="M11 3l10 3v23l-10-3z" fill="#cfe6c0"/><path d="M2 20c7-2 12 3 28-4v4c-14 6-20 1-28 4z" fill="#8fc1e3"/><path d="M20 4a6 6 0 0 0-6 6c0 4.500 6 11 6 11s6-6.500 6-11a6 6 0 0 0-6-6zm0 3.700a2.300 2.300 0 1 1 0 4.600 2.300 2.300 0 0 1 0-4.600z" fill="#d23f31"/></svg>',
    wall: '<svg viewBox="0 0 32 32"><rect width="32" height="32" rx="3" fill="#8b8980"/><rect x="4" y="6" width="10" height="8" fill="#fff"/><rect x="18" y="5" width="9" height="11" fill="#f4f1e6"/><rect x="10" y="18" width="12" height="9" fill="#ffe680"/><path d="M9 7L22 7L16 19Z" fill="none" stroke="#c3241f" stroke-width="1.800"/></svg>',
    wave: '<svg viewBox="0 0 32 32"><rect width="32" height="32" rx="3" fill="#1b2130"/><path d="M4 16h2M8 11v10M12 6v20M16 12v8M20 4v24M24 10v12M28 14v4" stroke="#f3a54a" stroke-width="2.200" stroke-linecap="round"/></svg>',
    phone: '<svg viewBox="0 0 32 32"><rect x="8" y="2" width="16" height="28" rx="3" fill="#dfe5ea"/><rect x="10" y="6" width="12" height="18" fill="#3c86c9"/><circle cx="16" cy="27" r="1.400" fill="#555"/></svg>',
    web: '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="#3c86c9"/><path d="M16 2v28M2 16h28M4 9h24M4 23h24" stroke="#cfe4f5" stroke-width="1.400" fill="none"/><ellipse cx="16" cy="16" rx="6.500" ry="14" fill="none" stroke="#cfe4f5" stroke-width="1.400"/></svg>',
  };

  GH.art = { scene, ratio, doc, avatar, icon, appIcon: (k) => APPI[k], esc, hash, rng, ids };
})();
