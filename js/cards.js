/* What gets printed and taped to Sam's wall, and the questions it answers.
   Positions are on a 3000 x 1500 wall. Left is 2015, the middle is Lantern Night, the right is tonight. */
(function () {
  const W = window.GH.W;
  const msg = (who, rows) => `<div class="pp"><div class="pp-t">glasshouse.app/messages</div><b>${who}</b>${rows.map((r) => `<p><i>${r[0]}</i>${r[1]}</p>`).join('')}</div>`;
  const scan = (t, x) => `<div class="pp pp-s"><b>WREN HOLLOW SCANNER</b><p>${t}</p><p>${x}</p></div>`;
  W.cards = {
    /* 2015 */
    k_party: { x: 80, y: 90, w: 270, img: 'caleb_party', cap: '12:52 AM', r: -3, if: ['ev:ev_caleb_party'] },
    k_sorry: { x: 420, y: 60, w: 220, r: 2, if: ['ev:ev_caleb_sorry'], cap: '1:41 AM', html: '<div class="pp"><div class="pp-t">driftback.org · saved Aug 2, 2015</div><b>Caleb Voss</b><p class="big">worst night of my life. i’m sorry. i’m so sorry.</p><p><i>1:41 AM · just now</i></p></div>' },
    k_text: { x: 70, y: 430, w: 215, r: 1.5, img: 'doc:missingTomas', cap: 'last text 1:04 AM', if: ['clue:t0104'] },
    k_night: { x: 330, y: 520, w: 290, r: -1, img: 'ns_full', cap: 'Night Swim. 1:12 AM, 8/2/15', if: ['got_ns_full'] },
    k_truck: { x: 700, y: 300, w: 270, r: 2.5, img: 'ns_crop', cap: 'WH 4417 !!', if: ['ev:ev_plate'] },
    k_deer: { x: 820, y: 800, w: 250, r: -2.5, img: 'truck17', cap: '“deer” 8/3/15', if: ['ev:ev_deer'] },
    k_order: { x: 560, y: 810, w: 205, r: 1, img: 'doc:workorder', cap: 'paid cash', if: ['ev:ev_workorder'] },
    k_quarry: { x: 90, y: 860, w: 215, r: -1.5, img: 'doc:pour', cap: 'TODAY. 7 AM', if: ['ev:ev_pour'], or: ['caleb_done'] },
    k_sc33: { x: 720, y: 60, w: 215, r: -1, if: ['seen:post:sc_aug_0133'], cap: '1:33 AM', html: scan('Aug 2, 2015', '01:33 Unit 1 requested at the Voss lake house, Shore Rd. Unit 1 advises: disregard, handled.') },
    /* Lantern Night */
    k_north: { x: 1020, y: 60, w: 215, r: 1.5, img: 'doc:northlight', cap: 'his name on it', if: ['seen:post:m_pin'] },
    k_lowe1: { x: 1290, y: 60, w: 215, r: -2, if: ['seen:th:t_lowe'], cap: 'March', html: msg('Adrian Lowe', [['Juni', 'the northlight prize?? night swim is MY photo. you entered it under your name.'], ['Lowe', 'Juni, let me explain.']]) },
    k_lowe2: { x: 1310, y: 455, w: 215, r: 1.5, if: ['seen:th:t_lowe'], cap: '11:05 PM', html: msg('Adrian Lowe', [['Lowe', 'Meet me at the boathouse after judging. Let’s talk about the prize like adults.']]) },
    k_stage: { x: 1010, y: 440, w: 260, r: -1.5, img: 'gz_stage', cap: '11:31 PM', if: ['ev:ev_stage'] },
    k_cider: { x: 1010, y: 710, w: 270, r: 2, img: 'gz_cider', cap: '10:44 PM', if: ['ev:ev_cider'] },
    k_kiss: { x: 1310, y: 870, w: 215, r: -1.5, if: ['seen:th:t_priya'], cap: '10:40 PM', html: msg('Priya Nandakumar', [['Juni', 'i saw you.'], ['Priya', 'it was one kiss. he kissed me. i didn’t stop him, i know, but']]) },
    k_vm: { x: 1630, y: 60, w: 250, r: 1, if: ['vm_heard'], cap: '11:48 PM', html: '<div class="pp"><div class="pp-t">voicemail_juni_1014.wav</div><img src="img/spec.jpg" alt=""><p>“There’s a man here. The foreman from the Voss site. Dorsey.”</p></div>' },
    k_hank: { x: 1640, y: 320, w: 230, r: -2, if: ['vm_clean'], cap: 'under the wind', html: '<div class="pp"><div class="pp-t">voicemail_juni_1014_CLEAN.wav</div><p class="big">“Richard. It’s Hank. She went in.”</p><p><i>0:33 to 0:45</i></p></div>' },
    k_dock: { x: 1610, y: 720, w: 280, r: 1.5, img: 'eli_dock', cap: '11:58 PM', if: ['ev:ev_eli_photo'] },
    k_threat: { x: 1960, y: 60, w: 170, r: -2.5, img: 'doc:threat', cap: 'Oct 3', if: ['ev:ev_threat'] },
    k_boat: { x: 1930, y: 610, w: 240, r: -1.5, img: 'nj_bow', cap: 'WH 2291', if: ['seen:hs:nj_bow:reg'] },
    k_slip: { x: 1940, y: 1040, w: 215, r: 2, if: ['seen:dr:marina'], cap: 'marina, 2016', html: '<div class="pp pp-l"><b>Slip holders, 2016 season</b><p>9 · Second Wind · WH 1187 · K. Pratt</p><p>12 · Gwendolyn · WH 0412 · G. Marsh</p><p>14 · Halfmoon · WH 2291 · E. Marsh</p><p>21 · Lakeshore 1 · WH 5000 · Voss Dev.</p><p>22 · Carol Anne · WH 4471 · R. &amp; C. Voss</p></div>' },
    /* already there before tonight */
    k_girls: { x: 1940, y: 360, w: 215, r: 2.5, img: 'lanternGirls', cap: 'last one she posted', if: [] },
    k_her: { x: 1716, y: 1090, w: 204, r: 2, img: 'ju_come', cap: 'me & my elbow', if: [] },
    k_miss: { x: 1490, y: 1080, w: 195, r: -1.5, img: 'doc:missingJuni', cap: 'a year', if: [] },
    /* tonight */
    k_post: { x: 2220, y: 60, w: 260, r: -2, img: 'lakeLanterns', cap: 'tonight, 11:30 PM', if: ['seen_newpost', 'reset_done'] },
    k_tyler: { x: 2530, y: 560, w: 215, r: -1, if: ['seen_newpost', 'reset_done'], cap: 'tyler’s theory', html: '<div class="pp"><b>Tyler Brandt</b><p>probably a scheduled post. glasshouse lets you set them up a year ahead. my cousin’s dead dog posts on its birthday every year</p></div>' },
    k_sched: { x: 2530, y: 60, w: 225, r: 1.5, if: ['seen:sched'], cap: 'last Oct 13!', html: '<div class="pp"><div class="pp-t">glasshouse.app/settings/posts</div><b>Scheduled posts</b><p>“you didn’t look hard enough.”</p><p><i>Created</i> Oct 13, 2016 · 11:58 PM</p><p><i>Publish</i> Oct 14, 2017 · 11:30 PM</p><p><i>From</i> iPhone 6s</p></div>' },
    k_reset: { x: 2800, y: 60, w: 205, r: -1.5, if: ['seen:mail:m_reset'], cap: '9th Ave??', html: '<div class="pp"><b>Reset the password for juniper.hale</b><p><i>Requested from</i> Lucky Star Laundromat (public Wi-Fi), 9th Ave, Halcott</p><p><i>Time</i> 11:51 PM</p></div>' },
    k_luna: { x: 2790, y: 500, w: 235, r: 2, img: 'n_luna', cap: 'ninth.hours. 11:50 PM', if: ['seen:post:n_luna'] },
    k_sess: { x: 2220, y: 330, w: 215, r: 1, if: ['seen:sess:phone'], cap: 'active NOW', html: '<div class="pp"><div class="pp-t">glasshouse.app/settings/security</div><b>Juni’s iPhone</b><p>Active now</p><p>Wren Hollow, NH<br>44.3071, −71.5502</p></div>' },
    k_map: { x: 2220, y: 960, w: 215, r: -2, if: ['seen:place:sheriffoffice'], cap: '44.3071, −71.5502', html: '<div class="pp"><div class="pp-t">maps.openatlas.org</div><div class="pp-m"><img src="img/mapprint.jpg" alt=""><i></i></div><b>Wren Hollow Sheriff’s Office</b><p>14 Mill St. Evidence room in the basement.</p></div>' },
    k_sc58: { x: 2220, y: 540, w: 215, r: 1.5, if: ['seen:post:sc_0058'], cap: '12:58 AM', html: scan('Oct 15, 2017', '00:58 Unit 1 (Sheriff Abbott) 10-8, heading back to the station. Odd hour for the boss.') },
    k_sc14: { x: 2530, y: 770, w: 215, r: -1, if: ['seen:post:sc_0114'], cap: '1:14 AM', html: scan('Oct 15, 2017', '01:14 Unit 4 (Dep. Kim) en route to a single-vehicle crash, Route 9 at mile marker 22.') },
  };
  /* questions: the notes with red pins */
  W.ask = {
    d_sched: { x: 2555, y: 300, q: 'Who posted this??', need: ['k_post', 'k_sched'], a: 'She did. She set it up the night before.' },
    d_fight: { x: 1090, y: 960, q: 'What happened with Priya that night?', need: ['k_cider', 'k_kiss'], a: 'She kissed Caleb. Juni saw.' },
    d_prize: { x: 1310, y: 265, q: 'Why is Lowe’s name on her photo?', need: ['k_north', 'k_lowe1'], a: 'He stole it. Then he won with it.' },
    d_alibi: { x: 1325, y: 650, q: 'Did Lowe meet her at the boathouse?', need: ['k_stage', 'k_lowe2'], a: 'No. He was on stage the whole time.' },
    d_photo: { x: 730, y: 560, q: 'What’s in the corner of Night Swim?', need: ['k_night', 'k_truck'], a: 'Truck 17. Quarry Rd. 1:12 AM.' },
    d_tomas: { x: 330, y: 800, q: 'Who else was on Quarry Rd that night?', need: ['k_text', 'k_night'], a: 'Tomas. 8 minutes earlier.' },
    d_session: { x: 2245, y: 735, q: 'Who else was in her account?', need: ['k_sess', 'k_map', 'k_sc58'], a: 'Abbott. On Juni’s own phone.' },
    d_nightjar: { x: 1965, y: 850, q: 'Who is nightjar?', need: ['k_boat', 'k_slip'], a: 'Eli. Slip 14.' },
    d_call: { x: 1660, y: 500, q: 'Who was on the dock with her?', need: ['k_hank', 'k_dock'], a: 'Hank Dorsey. Then he called Richard.' },
    d_driver: { x: 420, y: 270, q: 'Who was driving Truck 17?', need: ['k_party', 'k_sorry', 'k_order'], a: 'Caleb. Dad paid to fix the truck.' },
    d_alive: { x: 2815, y: 290, q: 'Who asked for that reset link?', need: ['k_reset', 'k_luna'], a: 'SHE’S ALIVE' },
    d_final: { x: 700, y: 1170, q: 'What happened to Tomas? One string. In order.', need: ['k_party', 'k_text', 'k_truck', 'k_sorry', 'k_order', 'k_quarry'], order: 1, a: 'Caleb hit him. Hank put him in the quarry. Richard paid. Abbott closed it.' },
  };
})();
