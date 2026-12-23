/* What gets printed and taped to Sam's wall, and which things really do belong together.
   Captions only ever say what the thing itself says: a time, a date, a plate. Working out the rest is the game.
   Positions are on a 3420 x 1560 wall. Left is 2015, the middle is Lantern Night, the right is tonight. */
(function () {
  const W = window.GH.W;
  const msg = (who, rows) => `<div class="pp"><div class="pp-t">glasshouse.app/messages</div><b>${who}</b>${rows.map((r) => `<p><i>${r[0]}</i>${r[1]}</p>`).join('')}</div>`;
  const scan = (t, x) => `<div class="pp pp-s"><b>WREN HOLLOW SCANNER</b><p>${t}</p><p>${x}</p></div>`;
  const page = (u, h) => `<div class="pp"><div class="pp-t">${u}</div>${h}</div>`;
  W.cards = {
    /* 2015 */
    k_party: { x: 80, y: 80, w: 270, img: 'caleb_party', cap: '12:52 AM', r: -3, if: ['ev:ev_caleb_party'] },
    k_sorry: { x: 415, y: 60, w: 215, r: 2, if: ['ev:ev_caleb_sorry'], cap: '1:41 AM', html: page('driftback.org · saved Aug 2, 2015', '<b>Caleb Voss</b><p class="big">worst night of my life. i’m sorry. i’m so sorry.</p><p><i>1:41 AM · just now</i></p>') },
    k_text: { x: 70, y: 395, w: 205, r: 1.5, img: 'doc:missingTomas', cap: '1:04 AM', if: ['clue:t0104'] },
    k_night: { x: 330, y: 380, w: 290, r: -1, img: 'ns_full', cap: '1:12 AM, 8/2/15', if: ['got_ns_full'] },
    k_truck: { x: 690, y: 300, w: 265, r: 2.5, img: 'ns_crop', cap: 'WH 4417', if: ['ev:ev_plate'] },
    k_wheel: { x: 345, y: 650, w: 240, r: 1.5, img: 'nsWheel', cap: 'Night Swim, all the way up', if: ['ev:ev_wheel'] },
    k_bikead: { x: 640, y: 560, w: 185, r: -2, if: ['ev:ev_bikead'], cap: 'Aug 1, 2015', html: page('glasshouse.app/marketplace', '<img src="img/ladyBike.jpg" alt=""><b>Ladies bike, lt. blue. $25</b><p><i>SOLD</i></p>') },
    k_bike: { x: 80, y: 1120, w: 215, r: -2, if: ['pr_k_bike'], cap: 'tonight', html: msg('Caleb Voss', [['Caleb', 'you can’t even see the bike in that']]) },
    k_deer: { x: 850, y: 800, w: 235, r: -2.5, img: 'truck17', cap: '8/3/15', if: ['ev:ev_deer'] },
    k_parts: { x: 860, y: 575, w: 200, r: 1.5, if: ['seen:mk:mk_parts'], quiet: 1, cap: 'Aug 6, 2015', html: page('glasshouse.app/marketplace', '<b>Take-offs, white 2010 pickup. $60</b><p>Front grille, cracked. Hood, creased. Passenger headlight.</p><p><i>Marlow Auto Body · SOLD</i></p>') },
    k_order: { x: 610, y: 850, w: 200, r: 1, img: 'doc:workorder', cap: 'No. 2219', if: ['ev:ev_workorder'] },
    k_fleet: { x: 330, y: 1125, w: 215, r: 1.5, if: ['seen:dr:voss'], quiet: 1, cap: 'fleet, 2015', html: page('vossdevelopment.com/fleet', '<b>Our fleet</b><p>17 · 2010 pickup, white · WH 4417 · H. Dorsey</p><p>18 · 2010 pickup, white · WH 4418 · Site crew</p>') },
    k_quarry: { x: 80, y: 790, w: 210, r: -1.5, img: 'doc:pour', cap: 'posted 11:52 PM', if: ['ev:ev_pour'], or: ['chs6'] },
    k_sc33: { x: 720, y: 60, w: 215, r: -1, if: ['seen:post:sc_aug_0133'], cap: '1:33 AM', html: scan('Aug 2, 2015', '01:33 Unit 1 requested at the Voss lake house, Shore Rd. Unit 1 advises: disregard, handled.') },
    k_wallofdeer: { x: 580, y: 1190, w: 235, r: -1.5, if: ['seen:dr:marlow'], cap: 'Marlow Auto Body', html: page('marlowautobody.com/deer-wall', '<b>THE DEER WALL</b><p>Nov 7, 2004 · Voss Dev. 9</p><p>Jun 16, 2008 · Voss Dev. 12</p><p>Mar 7, 2011 · Voss Dev. 14</p><p>Sep 23, 2013 · Voss Dev. 21</p><p>Aug 3, 2015 · Voss Dev. 17</p>') },
    k_page9: { x: 850, y: 1150, w: 240, r: 1.5, if: ['seen:dr:page9'], cap: 'Gazette, page 9', html: page('wrenhollowgazette.com/archive', '<b>Briefs</b><p>Nov 10, 2004 · D. Fournier, 26</p><p>Jun 18, 2008 · M. Kessler, 41</p><p>Mar 9, 2011 · W. Tillman, 33</p><p>Sep 25, 2013 · C. Bell, 29</p><p>Aug 26, 2015 · T. Reyes, 23</p><p><i>“has resigned and left the area”</i></p>') },
    k_fund: { x: 1125, y: 1160, w: 235, r: -1, if: ['seen:dr:fund'], cap: 'since 2004', html: page('wrenhollowfund.org', '<b>The Wren Hollow Fund</b><p>Nov 2004 · G. Marsh · ovens</p><p>Jun 2008 · D. Cusack · tow truck</p><p>Mar 2011 · W. Duquette · field lights</p><p>Sep 2013 · M. Pelletier · roof</p><p>Oct 13, 2016 · G. Marsh · search supplies</p><p>Nov 2016 to now · S. Hale · housing, $450/mo</p>') },
    /* Lantern Night */
    k_north: { x: 1010, y: 60, w: 210, r: 1.5, img: 'doc:northlight', cap: 'March 2016', if: ['seen:post:m_pin'] },
    k_lowe1: { x: 1270, y: 60, w: 215, r: -2, if: ['seen:th:t_lowe'], cap: 'March 2016', html: msg('Adrian Lowe', [['Juni', 'the northlight prize?? night swim is MY photo. you entered it under your name.'], ['Lowe', 'Juni, let me explain.']]) },
    k_lowe2: { x: 1300, y: 420, w: 215, r: 1.5, if: ['seen:th:t_lowe'], cap: '11:05 PM', html: msg('Adrian Lowe', [['Lowe', 'I’m at the boathouse. Come out here and let’s talk about the prize like adults.']]) },
    k_stage: { x: 1000, y: 430, w: 255, r: -1.5, img: 'gz_stage', cap: '11:31 PM', if: ['ev:ev_stage'] },
    k_cider: { x: 1115, y: 710, w: 265, r: 2, img: 'gz_cider', cap: '10:44 PM', if: ['ev:ev_cider'] },
    k_kiss: { x: 1130, y: 945, w: 215, r: -1.5, if: ['seen:th:t_priya'], cap: '10:40 PM', html: msg('Priya Nandakumar', [['Juni', 'i saw you.'], ['Priya', 'it was one kiss. he kissed me. i didn’t stop him, i know, but']]) },
    k_vm: { x: 1610, y: 60, w: 250, r: 1, if: ['vm_heard'], cap: '11:48 PM', html: page('voicemail_juni_1014.wav', '<img src="img/spec.jpg" alt=""><p>“I’m at Cutter’s. There’s a man here.”</p>') },
    k_hank: { x: 1590, y: 330, w: 235, r: -2, if: ['vm_clean'], cap: '0:33 to 0:45', html: page('voicemail_juni_1014.wav, low', '<p class="big">“Richard. It’s Hank. She went in.”</p>') },
    k_radio: { x: 1870, y: 330, w: 220, r: 1.5, if: ['vm_radio'], cap: '0:27 to 0:32', html: page('voicemail_juni_1014.wav, high', '<p class="big">“...lost child at the bandstand. Little girl, four years old, red hat.”</p>') },
    k_dock: { x: 1570, y: 560, w: 280, r: 1.5, img: 'eli_dock', cap: '11:46 PM', if: ['ev:ev_eli_photo'] },
    k_sc48: { x: 1890, y: 570, w: 215, r: -2, if: ['seen:post:sc_ln_2348'], cap: '11:48 PM', html: scan('Oct 14, 2016', '23:48 Unit 3, lost child at the bandstand. Little girl, 4 yrs, red hat. Unit 3: “I got her. She’s eating my doughnut.”') },
    k_sc52: { x: 1900, y: 790, w: 215, r: 1, if: ['seen:post:sc_ln_2352'], quiet: 1, cap: '11:52 PM', html: scan('Oct 14, 2016', '23:52 Unit 1 advised of an unattended pickup in the Cutter’s Point lot, lights on. Unit 1: “will check it later.”') },
    k_threat: { x: 1920, y: 60, w: 165, r: -2.5, img: 'doc:threat', cap: 'Oct 3, 2016', if: ['ev:ev_threat'] },
    k_boat: { x: 1590, y: 800, w: 235, r: -1.5, img: 'nj_bow', cap: 'WH 2291', if: ['seen:hs:nj_bow:reg'] },
    k_slip: { x: 1890, y: 1000, w: 215, r: 2, if: ['seen:dr:marina'], cap: 'marina, 2016', html: '<div class="pp pp-l"><b>Slip holders, 2016 season</b><p>9 · Second Wind · WH 1187 · K. Pratt</p><p>12 · Gwendolyn · WH 0412 · G. Marsh</p><p>14 · Halfmoon · WH 2291 · E. Marsh</p><p>21 · Lakeshore 1 · WH 5000 · Voss Dev.</p><p>22 · Carol Anne · WH 4471 · R. &amp; C. Voss</p></div>' },
    k_meta: { x: 1690, y: 1115, w: 215, r: -2, if: ['ev:ev_poster'], cap: 'file properties', html: page('juni_missing_FINAL.pdf', '<b>Properties</b><p><i>Author</i> Hollow Bakehouse</p><p><i>Created</i> Oct 14, 2016 · 6:20 PM</p><p><i>Modified</i> Oct 15, 2016 · 8:02 AM</p>') },
    /* already there before tonight */
    k_girls: { x: 1310, y: 640, w: 205, r: 2.5, img: 'lanternGirls', cap: '9:41 PM', if: [] },
    k_her: { x: 1410, y: 905, w: 175, r: 2, img: 'ju_come', cap: 'me & my elbow', if: [] },
    k_miss: { x: 1440, y: 1150, w: 195, r: -1.5, img: 'doc:missingJuni', cap: 'a year', if: [] },
    /* tonight */
    k_post: { x: 2180, y: 60, w: 260, r: -2, img: 'lakeLanterns', cap: 'tonight, 11:30 PM', if: ['seen_newpost', 'reset_done'] },
    k_sched: { x: 2500, y: 60, w: 225, r: 1.5, if: ['seen:sched'], cap: 'iPhone 6s', html: page('glasshouse.app/settings/posts', '<b>Scheduled posts</b><p>“you didn’t look hard enough.”</p><p><i>Created</i> Oct 13, 2016 · 11:58 PM</p><p><i>Publish</i> Oct 14, 2017 · 11:30 PM</p><p><i>From</i> iPhone 6s</p>') },
    k_tyler: { x: 2505, y: 370, w: 215, r: -1, if: ['seen_newpost', 'reset_done'], cap: '11:37 PM', html: '<div class="pp"><b>Tyler Brandt</b><p>probably a scheduled post. glasshouse lets you set them up a year ahead. my cousin’s dead dog posts on its birthday every year</p></div>' },
    k_reset: { x: 2790, y: 60, w: 215, r: -1.5, if: ['seen:mail:m_reset'], cap: '11:51 PM', html: '<div class="pp"><b>Reset the password for juniper.hale</b><p><i>Requested from</i> Lucky Star Laundromat (public Wi-Fi), 9th Ave, Halcott</p><p><i>Time</i> 11:51 PM</p></div>' },
    k_luna: { x: 2790, y: 340, w: 235, r: 2, img: 'n_luna', cap: '11:50 PM', if: ['seen:post:n_luna'] },
    k_sess: { x: 2185, y: 330, w: 215, r: 1, if: ['seen:sess:phone'], cap: 'iPhone 6s', html: page('glasshouse.app/settings/security', '<b>Juni’s iPhone</b><p>Active now</p><p>Wren Hollow, NH<br>44.3071, −71.5502</p>') },
    k_map: { x: 2185, y: 830, w: 215, r: -2, if: ['seen:place:sheriffoffice'], cap: '44.3071, −71.5502', html: page('maps.openatlas.org', '<div class="pp-m"><img src="img/mapprint.jpg" alt=""><i></i></div><b>Wren Hollow Sheriff’s Office</b><p>14 Mill St. Evidence room in the basement.</p>') },
    k_sc58: { x: 2185, y: 570, w: 215, r: 1.5, if: ['seen:post:sc_0058'], cap: '12:58 AM', html: scan('Oct 15, 2017', '00:58 Unit 1 (Sheriff Abbott) 10-8, heading back to the station. Odd hour for the boss.') },
    k_sc14: { x: 2495, y: 640, w: 215, r: -1, if: ['seen:post:sc_0114'], quiet: 1, cap: '1:14 AM', html: scan('Oct 15, 2017', '01:14 Unit 4 (Dep. Kim) en route to a single-vehicle crash, Route 9 at mile marker 22.') },
    k_kev: { x: 2505, y: 880, w: 215, r: 1.5, if: ['seen:post:n_kev2'], quiet: 1, cap: '3:07 AM', html: '<div class="pp"><b>Kevin Pratt</b><p>ok im just gonna say it. i saw hank dorseys truck at cutters last lantern night. like 1130, 1145. figured he was fishing. i never told anybody</p></div>' },
    k_bed: { x: 3080, y: 60, w: 255, r: 1.5, img: 'momBed', cap: '3:34 AM. iPhone 6s', if: ['ev:ev_bed'] },
    k_dpost: { x: 3090, y: 325, w: 215, r: -1.5, if: ['seen:post:n_diane'], quiet: 1, cap: '2:41 AM, near Main St', html: '<div class="pp"><b>Diane Hale</b><p>I can’t sleep so I made her pancakes. I don’t know why I’m telling all of you this.</p></div>' },
    k_mommail: { x: 3090, y: 530, w: 215, r: 2, if: ['seen:mail:m_mom2'], cap: '4:55 AM', html: '<div class="pp"><b>Mom</b><p>I went to bed at ten and woke up just now and I can’t tell you why.</p><p>My Glasshouse hasn’t let me in since I said goodnight to her on Friday.</p></div>' },
    k_rent: { x: 2790, y: 600, w: 215, r: -1, if: ['seen:mail:m_rent'], quiet: 1, cap: 'October', html: '<div class="pp"><b>Delancey Street Properties</b><p>Rent, 4B: $1,150.00</p><p>Paid by you: $700.00</p><p>Courtesy credit (WHF): $450.00</p></div>' },
    k_me: { x: 2830, y: 850, w: 235, r: -1, img: 'doc:missingSam', cap: '', if: ['me_printed'], quiet: 1 },
  };

  /* need: one from each group, all hanging from the same string. more: also belongs, but isn't needed.
     Any string between two things on the same line will hold. tag: what gets written on it, afterwards. */
  W.ties = {
    d_sched: { need: ['k_post', 'k_sched'], more: ['k_tyler'], tag: { 'k_post|k_sched': '366 days' } },
    d_moved: { need: ['k_post', 'k_quarry'], tag: { 'k_post|k_quarry': '22 minutes' } },
    d_fight: { need: ['k_cider', 'k_kiss'], tag: { 'k_cider|k_kiss': '4 minutes' } },
    d_prize: { need: ['k_north', 'k_lowe1'], more: ['k_night'] },
    d_lowe: { need: ['k_stage', 'k_lowe2'], tag: { 'k_stage|k_lowe2': '26 minutes' } },
    d_plate: { need: ['k_truck', ['k_deer', 'k_order', 'k_fleet']], more: ['k_night', 'k_parts', 'k_dock'], tag: { 'k_truck|k_deer': 'WH 4417', 'k_truck|k_order': 'WH 4417', 'k_truck|k_fleet': 'WH 4417', 'k_deer|k_fleet': 'WH 4417', 'k_deer|k_order': 'WH 4417', 'k_order|k_fleet': 'WH 4417', 'k_order|k_parts': 'grille, hood, headlight', 'k_deer|k_parts': 'the grille' } },
    d_tomas: { need: ['k_text', ['k_night', 'k_truck']], more: ['k_wheel'], tag: { 'k_text|k_night': '8 minutes', 'k_text|k_truck': '8 minutes' } },
    d_driver: { need: ['k_party', ['k_night', 'k_truck'], 'k_sorry'], more: ['k_sc33'], tag: { 'k_party|k_night': '20 minutes', 'k_party|k_truck': '20 minutes', 'k_sorry|k_night': '29 minutes', 'k_sorry|k_truck': '29 minutes', 'k_party|k_sorry': '49 minutes', 'k_sorry|k_sc33': '8 minutes' } },
    d_bike: { need: ['k_bike', ['k_text', 'k_wheel', 'k_bikead']], more: ['k_night'], big: 1 },
    d_session: { need: ['k_sess', 'k_map', 'k_sc58'], more: ['k_sc14'], tag: { 'k_sess|k_map': '44.3071, −71.5502' } },
    d_nightjar: { need: ['k_boat', 'k_slip'], tag: { 'k_boat|k_slip': 'WH 2291' } },
    d_call: { need: ['k_hank', 'k_dock'], more: ['k_vm', 'k_kev', 'k_sc52', 'k_truck'], tag: { 'k_vm|k_dock': '2 minutes' } },
    d_radio: { need: ['k_radio', 'k_sc48'], more: ['k_vm', 'k_hank', 'k_sc52'], tag: { 'k_radio|k_sc48': '11:48 PM' }, big: 1 },
    d_poster: { need: ['k_meta', ['k_vm', 'k_girls', 'k_miss', 'k_dock', 'k_cider']], more: ['k_fund'], tag: { 'k_meta|k_vm': '5 hours, 28 minutes', 'k_meta|k_girls': '3 hours, 21 minutes', 'k_meta|k_dock': '5 hours, 26 minutes', 'k_meta|k_cider': '4 hours, 24 minutes', 'k_meta|k_fund': 'Oct 13' }, big: 1 },
    d_deer: { need: ['k_wallofdeer', 'k_page9'], more: ['k_fund', 'k_text', 'k_deer', 'k_order'], tag: { 'k_wallofdeer|k_page9': '5', 'k_page9|k_fund': '5' }, big: 1 },
    d_list: { need: ['k_fund', 'k_rent'], tag: { 'k_fund|k_rent': '$450' }, big: 1 },
    d_bed: { need: ['k_bed', ['k_mommail', 'k_sess', 'k_sched']], tag: { 'k_bed|k_sess': 'iPhone 6s', 'k_bed|k_sched': 'iPhone 6s' }, big: 1 },
    d_dpost: { need: ['k_dpost', 'k_mommail'], big: 1 },
    d_me: { need: ['k_me', ['k_miss', 'k_meta']], big: 1 },
    d_alive: { need: ['k_reset', 'k_luna'], tag: { 'k_reset|k_luna': '9th Ave' }, big: 1 },
  };
  /* what Sam says at the bottom of the screen once it holds. the player got there first. say2: for one exact pair */
  W.say = {
    d_sched: ['She wrote it a year ago. The night before.', 'What did she think was going to happen to her?'],
    d_moved: ['Twenty-two minutes after her post goes up, they move the concrete up two weeks.', 'That post scared somebody.'],
    d_fight: ['Four minutes after that text, she’s screaming at Priya.', 'They weren’t laughing all night.'],
    d_prize: ['That’s her photo. He put his name on it.'],
    d_lowe: ['He told her he was at the boathouse. He was on a stage.', 'So why did he want her out there alone?'],
    d_plate: ['It’s the same truck.'],
    d_tomas: ['Eight minutes. He texts his sister, and eight minutes later that truck’s stopped on his road.'],
    d_driver: ['Keys in his hand at 12:52. The truck’s on the road at 1:12. By 1:41 he’s sorry.', 'It was Caleb.'],
    d_bike: ['Nobody’s ever said he had a bike.', 'So how does Caleb know?'],
    d_session: ['That’s the sheriff’s station. And there was only one person in it.', 'Abbott’s got her phone. He’s in her account.'],
    d_nightjar: ['Slip 14. That’s Eli. That’s Gwen’s kid.'],
    d_call: ['Hank was on that dock. He watched her go in, and then he made a phone call.'],
    d_radio: ['It’s the same words. At the same minute.', 'That was a police radio.', 'There was a cop on that dock.'],
    d_poster: ['Six twenty. She called me at 11:48.', 'They made her missing poster before she was missing.'],
    d_deer: ['Five trucks. Five deer. Five people who “left the area.”', 'Tomas isn’t alone down there.'],
    d_list: ['Four hundred and fifty dollars.', 'That’s me. I’m on the list.'],
    d_bed: ['Mom was asleep.', 'Somebody was standing at the end of her bed.'],
    d_dpost: ['Mom was asleep at 2:41. She was locked out.', 'So who’s been posting as her?'],
    d_me: ['They’ve already made mine.'],
    d_alive: ['The same street. One minute apart.', 'It’s her. She’s alive.', 'Juni’s alive.'],
  };
  W.say2 = {
    'k_truck|k_deer': ['It’s the same truck.', 'That wasn’t a deer.'],
    'k_bed|k_sess': ['That was taken with Juni’s phone.', 'He was standing at the end of Mom’s bed.'],
    'k_bed|k_sched': ['That was taken with Juni’s phone.', 'Somebody was standing at the end of Mom’s bed.'],
    'k_meta|k_fund': ['They paid for the search the day before she went missing.'],
  };
  /* a printed message you can hold up to somebody */
  W.slipEv = { k_bike: 'ev_bike' };
})();
