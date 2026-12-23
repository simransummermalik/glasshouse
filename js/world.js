/* Glasshouse — the world: people, posts, messages, mail, images, archive, map. */
(function () {
  const GH = (window.GH = window.GH || {});
  const W = (GH.W = {});

  /* ---------- people ---------- */
  W.people = {
    sam: { h: 'samhale', n: 'Sam Hale', cover: 'halcott', bio: 'Halcott. I make the sound for other people’s films.', loc: 'Halcott', nb: 212, fw: 180, av: { img: 'sam' } },
    juni: { h: 'juniper.hale', n: 'Juni Hale', bio: 'photographs things that don’t hold still. wren hollow.', loc: 'Wren Hollow', nb: 2481, fw: 312, grid: 1, grp: 'bjh', cover: 'dockFog', av: { img: 'juni' }, gone: 'zap_juni' },
    moth: { h: 'mothhours', n: 'moth hours', bio: 'the hours when only the moths are out. no faces. no names.', nb: 3, fw: 2, grid: 1, priv: 1, cover: 'mothLamp', av: { img: 'moth' } },
    diane: { h: 'dianehale', n: 'Diane Hale', cover: 'j_leaves', bio: 'Mother of two. Wren Hollow Elementary, 22 years. #BringJuniHome', loc: 'Wren Hollow', nb: 1840, fw: 260, av: { img: 'diane' } },
    priya: { h: 'priya.nk', n: 'Priya Nandakumar', cover: 'festWide', bio: 'host of @thejunifiles. she deserves the truth.', loc: 'Wren Hollow', nb: 9120, fw: 410, av: { img: 'priya' } },
    junifiles: { h: 'thejunifiles', n: 'The Juni Files', bio: 'A podcast about Lantern Night. Hosted by Priya Nandakumar. New episodes most Thursdays.', nb: 31200, fw: 1, av: { img: 'pod' }, sec: 's_episodes' },
    caleb: { h: 'calebvoss', n: 'Caleb Voss', bio: '', loc: 'Wren Hollow', nb: 88, fw: 12, note: 'Caleb has deleted almost everything he ever posted.', av: { img: 'caleb' } },
    richard: { h: 'richardvoss', n: 'Richard Voss', cover: 'resort', bio: 'Builder. Wren Hollow Town Council. Lakeshore Pines, opening 2018.', loc: 'Wren Hollow', nb: 3300, fw: 90, av: { img: 'richard' } },
    lakeshore: { h: 'lakeshorepines', n: 'Lakeshore Pines', bio: 'A lakeside resort by Voss Development. Opening 2018.', nb: 5200, fw: 3, cover: 'resort', av: { img: 'pines' } },
    hank: { h: 'hank.dorsey', n: 'Hank Dorsey', cover: 'j_deer', bio: 'Site foreman, Lakeshore Pines. Fish when I can.', loc: 'Wren Hollow', nb: 140, fw: 60, av: { img: 'hank' } },
    user8812: { h: 'user_8812', n: 'user_8812', bio: '', nb: 0, fw: 0, av: {}, gone: 'gone8812' },
    lowe: { h: 'adrianlowe.photo', n: 'Adrian Lowe', cover: 'lobbyPrint', bio: 'Photographer. Teacher at Wren Hollow High. Northlight Prize 2016.', loc: 'Wren Hollow', nb: 1260, fw: 300, av: { img: 'lowe' } },
    lucia: { h: 'lucia.reyes', n: 'Lucia Reyes', bio: 'Bring Tomas home.', loc: 'Marlow', nb: 61, fw: 70, av: { img: 'lucia' } },
    tomas: { h: 'tomas.reyes', n: 'Tomas Reyes', cover: 'j_sunset', bio: 'chispa’s dad. night shift.', loc: 'Marlow', nb: 94, fw: 101, av: { img: 'tomas' }, sec: 's_chispa', gone: 'zap_tomas' },
    eli: { h: 'elimarsh', n: 'Eli Marsh', cover: 'summerLake', bio: 'boats, engines, the lake.', loc: 'Wren Hollow', nb: 203, fw: 150, av: { img: 'eli' } },
    nightjar: { h: 'nightjar', n: 'nightjar', bio: '', nb: 0, fw: 2, joined: 'Joined October 2016', av: { img: 'boat' }, avImg: 'nj_bow' },
    gwen: { h: 'gwenmarsh', n: 'Gwen Marsh', cover: 'j_pie', bio: 'Hollow Bakehouse, 3 Main St. Admin, Bring Juni Home.', loc: 'Wren Hollow', nb: 980, fw: 400, av: { img: 'gwen' } },
    kim: { h: 'dana.kim', n: 'Dana Kim', cover: 'emptyRoad', bio: 'Deputy, Wren Hollow Sheriff’s Office. Trails, coffee, overtime.', loc: 'Wren Hollow', nb: 310, fw: 120, av: { img: 'kim' } },
    abbott: { h: 'sheriffabbott', n: 'Sheriff Roy Abbott', cover: 'j_gazebo', bio: 'Wren Hollow County Sheriff. Serving since 2002.', loc: 'Wren Hollow', nb: 2100, fw: 40, av: { img: 'abbott' } },
    scanner: { h: 'wrenhollowscanner', n: 'Wren Hollow Scanner', bio: 'Unofficial. Local radio traffic, posted as it happens. Not affiliated with any agency.', nb: 4100, fw: 0, av: { img: 'scanner' } },
    gazette: { h: 'wrenhollowgazette', n: 'Wren Hollow Gazette', bio: 'Local news since 1931.', nb: 6800, fw: 80, av: { img: 'gazette' } },
    quinn: { h: 'maraquinn', n: 'Mara Quinn', bio: 'Reporter, The Halcott Ledger. Tips: mquinn@halcottledger.com', loc: 'Halcott', nb: 7400, fw: 900, av: { img: 'quinn' } },
    ninth: { h: 'ninth.hours', n: 'ninth hours', bio: 'halcott after dark. no faces. no names.', nb: 4, fw: 0, grid: 1, cover: 'laundromat', av: { img: 'ninth' }, req: ['ch>=5', 'caleb_done|caleb_let_go|ch>=6'] },
    safety: { h: 'glasshouse.safety.team', n: 'Glasshouse Safety', bio: 'Official account security team.', nb: 12, fw: 0, av: { img: 'ghfake' }, verified: 1, req: ['ch>=6'] },
    terri: { h: 'truecrimeterri', n: 'Terri Vance', bio: 'true crime, real people. 40k on the other app.', nb: 15100, fw: 800, av: { img: 'terri' } },
    bex: { h: 'bex.atwood', n: 'Bex Atwood', cover: 'j_sunset', bio: 'nursing school, wren hollow forever', loc: 'Wren Hollow', nb: 640, fw: 700, av: { img: 'bex' } },
    kev: { h: 'kev_on_the_water', n: 'Kevin Pratt', cover: 'halfmoon', bio: 'bass, beer, the lake', loc: 'Wren Hollow', nb: 220, fw: 300, av: { img: 'kev' } },
    tyler: { h: 'tyler.b', n: 'Tyler Brandt', bio: 'i fix computers and opinions', loc: 'Wren Hollow', nb: 180, fw: 210, av: { img: 'tyler' } },
    marge: { h: 'marge.pelletier', n: 'Marge Pelletier', bio: 'Grandma of 6. Retired!! Go Sox', loc: 'Wren Hollow', nb: 412, fw: 388, cover: 'j_squirrel', av: { img: 'marge' } },
    dale: { h: 'dale.cusack', n: 'Dale Cusack', bio: 'Cusack Towing & Recovery. 24 hr. (603) 555-0133', loc: 'Wren Hollow', nb: 803, fw: 640, cover: 'ad_truck', av: { img: 'dale' } },
    ash: { h: 'ashley.fournier.94', n: 'Ashley Fournier', bio: 'mom of 2 + 1 dog + 1 husband', loc: 'Wren Hollow', nb: 566, fw: 702, cover: 'j_pumpkin', av: { img: 'ash' } },
    coach: { h: 'coachduquette', n: 'Bill Duquette', bio: 'WHHS varsity baseball. Driver’s ed.', loc: 'Wren Hollow', nb: 951, fw: 204, cover: 'j_field', av: { img: 'coach' } },
    rita: { h: 'rita.ouellette', n: 'Rita Ouellette', bio: '', loc: 'Wren Hollow', nb: 288, fw: 190, av: { img: 'rita' } },
    bake: { h: 'hollowbakehouse', n: 'Hollow Bakehouse', bio: '3 Main St. Tues to Sat, 6 to 2 or until we run out.', loc: 'Wren Hollow', nb: 1902, fw: 40, cover: 'j_pie', av: { img: 'bake' } },
    nora: { h: 'nora.whitcomb', n: 'Nora Whitcomb', bio: '', loc: 'Wren Hollow', nb: 41, fw: 38, av: {}, req: ['next_summer'] },
    town: { h: 'townofwrenhollow', n: 'Town of Wren Hollow', bio: 'Official page. Not monitored 24/7. For emergencies dial 911.', loc: 'Wren Hollow', nb: 2204, fw: 6, cover: 'j_gazebo', av: { img: 'town' } },
  };

  W.follows = {
    sam: ['juni', 'diane', 'priya', 'junifiles', 'gazette', 'kev', 'bex', 'tyler', 'terri', 'marge', 'dale', 'ash', 'coach', 'rita', 'town'],
    juni: ['sam', 'diane', 'priya', 'caleb', 'lowe', 'gazette', 'gwen', 'bex', 'kev', 'terri', 'tyler', 'eli', 'richard', 'lakeshore', 'scanner', 'kim', 'abbott', 'junifiles', 'hank', 'lucia', 'quinn', 'marge', 'dale', 'ash', 'coach', 'rita', 'bake', 'town'],
  };

  W.groups = {
    swap: { n: 'Wren Hollow Swap & Sell', members: 1688, admin: 'dale', banner: 'j_couch', via: 1, about: 'Buy, sell, trade, give away. NO guns, NO kittens, NO politics. If it says SOLD it is SOLD, Kevin.' },
    bjh: { n: 'Bring Juni Home', members: 4212, admin: 'gwen', banner: 'lakeLanterns', about: 'For Juniper Hale, and everyone looking for her. Public group. Be kind.' },
  };

  /* ---------- posts ----------
     cm: [by, text, time?, flag?]  flag: 'gone' (deleted by author) | 'hidden' (hidden by admin) */
  W.posts = [
    /* --- Juni --- */
    { id: 'j_new', by: 'juni', t: '2017-10-14 23:30', img: 'lakeLanterns', text: 'you didn’t look hard enough.', likes: 1204, ncm: 386, grow: [7400, 1480], clues: ['juni', 'diane', 'priya'], view: [['set', 'seen_newpost']],
      cm: [['diane', 'Who is doing this. Please. Please stop.', '2017-10-14 23:33'], ['priya', 'this isn’t funny. whoever has her account, LOG OUT.', '2017-10-14 23:34'], ['bex', 'omg?? is she ALIVE??', '2017-10-14 23:35'], ['tyler', 'probably a scheduled post. glasshouse lets you set them up a year ahead. my cousin’s dead dog posts on its birthday every year', '2017-10-14 23:37'], ['terri', 'Screenshotting everything. This is HUGE. Thread coming.', '2017-10-14 23:38'], ['kev', 'this town i swear to god', '2017-10-14 23:40'], ['lucia', 'Look harder at what? Say it.', '2017-10-14 23:42'], ['gwen', 'Everyone please be kind and just report the account. Diane doesn’t need this tonight.', '2017-10-14 23:44'],
        ['~Donna Thibodeau', 'Praying for this family 🙏🙏', '2017-10-14 23:46'], ['rita', 'This is sick if its a joke', '2017-10-14 23:47'], ['~Jess Lavoie', 'here from terri’s thread', '2017-10-14 23:49'], ['~Mike Garneau', 'same', '2017-10-14 23:50'],
        ['kev', 'is anyone going down to cutters to check', '2017-10-14 23:52'], ['coach', 'I had this girl in Driver’s Ed. Whoever has her phone, turn it in. No questions asked.', '2017-10-14 23:55'], ['tyler', 'her phone is in the evidence room coach', '2017-10-14 23:58'],
        ['ash', 'well i’m never sleeping again', '2017-10-15 00:03'], ['~Patty Lemire', 'What does it MEAN look. Look where?? The lake?', '2017-10-15 00:06'], ['bex', 'im at cutters. nobody here. its freezing', '2017-10-15 00:14'], ['kev', 'told u', '2017-10-15 00:15'],
        ['~truecrime_ang', 'zoom in on the lanterns. there are 27. she was 19. 2+7 is 9. 1 9. im just saying', '2017-10-15 00:21'], ['tyler', 'please go to bed', '2017-10-15 00:22'], ['~Angela Wirth', 'so what is the exs address. asking for a friend', '2017-10-15 00:41'], ['gwen', 'Absolutely not. Do not do that here.', '2017-10-15 00:42'],
        ['~Donna Thibodeau', 'Still awake. Still praying', '2017-10-15 01:05'], ['dale', 'Just hauled a car out of the ditch on 9. Told you people about the ice', '2017-10-15 01:31'], ['kev', 'dale this is the missing girl post', '2017-10-15 01:33'], ['dale', 'Sorry. Wrong tab', '2017-10-15 01:34'],
        ['~Shelby R', 'came back to this on my break. 900 comments and nobody has said one useful thing', '2017-10-15 02:12'], ['lucia', 'I did. Scroll up.', '2017-10-15 02:20'], ['~Shelby R', 'oh. oh wow. ok i’m reading your page', '2017-10-15 02:24'],
        ['~Mike Garneau', 'anybody else just lying here', '2017-10-15 03:08'], ['gwen', 'Up to start the bread. Has anybody checked on Diane?', '2017-10-15 04:22'], ['rita', 'Her porch light is on', '2017-10-15 04:24'], ['gwen', 'It’s always on, Rita.', '2017-10-15 04:25'], ['marge', 'What is all this truck noise', '2017-10-15 04:44']] },
    { id: 'j_lg', by: 'juni', t: '2016-10-14 21:41', img: 'lanternGirls', loc: 'Festival Green', text: 'lantern girls!! (she won’t let me post her face so this is all you get)', likes: 812, ncm: 240, clues: ['priya', 'oct14', 'green'],
      cm: [['priya', 'my HAIR. delete this (love you)', '2016-10-14 21:43'], ['diane', 'Beautiful girls. Home by midnight!', '2016-10-14 21:50'], ['bex', 'the last photo of her. i can’t', '2016-10-16 08:02'], ['kev', 'come home juni', '2016-10-17 22:10']] },
    { id: 'j_prep', by: 'juni', t: '2016-10-12 16:20', img: 'paperTable', text: 'day 3 of lantern folding at gwen’s. send help. and tape', likes: 344, cm: [['gwen', 'Bakehouse table is the best table. Come back for scones!'], ['bex', 'my fingers are paper cuts now']] },
    { id: 'j_dock', by: 'juni', t: '2016-10-03 07:15', img: 'dockFog', loc: 'Cutter’s Point', text: 'some mornings the water feels like it’s watching', likes: 266, clues: ['cutters'], cm: [['priya', 'ok goth queen'], ['eli', 'it’s just fog, j.']] },
    { id: 'j_sept', by: 'juni', t: '2016-09-07 19:40', text: 'new chapter i guess', likes: 301, cm: [['priya', 'his loss. truly.'], ['caleb', '', '2016-09-07 20:01', 'gone']] },
    { id: 'j_boxes', by: 'juni', t: '2016-08-14 13:05', img: 'windowBoxes', loc: 'Delancey St · Halcott', text: 'visiting the big city!! sam’s window boxes are the only living things in halcott', likes: 402, cm: [['sam', 'rude. accurate.'], ['diane', 'Tell Sam to call their mother.']], think: 'She tagged my street. Anyone could see it. Anyone did.' },
    { id: 'j_coat', by: 'juni', t: '2015-10-18 15:20', img: 'ju_coat', text: 'new coat. mom says i look like a school bus. i’m keeping it', likes: 288, cm: [['diane', 'A very pretty school bus.'], ['sam', 'beep beep'], ['priya', 'we will never lose you in a crowd']] },
    { id: 'j_back', by: 'juni', t: '2015-11-08 16:02', img: 'ju_back', text: 'priya took this when i wasn’t looking, which is the only way anybody gets one of me', likes: 341, cm: [['priya', 'you’re WELCOME'], ['bex', 'frame it']] },
    { id: 's_hike', by: 'sam', t: '2015-10-25 19:30', img: 'ju_come', loc: 'Ashby Notch', text: 'came home for the weekend. was made to hike. that’s my elbow.', likes: 64, cm: [['juni', 'you were NOT made to. you cried at the view'], ['diane', 'My two.'], ['sam', 'it was windy']] },
    { id: 'j_june', by: 'juni', t: '2016-06-21 20:31', img: 'summerLake', text: 'longest day of the year and i spent all of it in the lake', likes: 520 },
    { id: 'j_mar', by: 'juni', t: '2016-03-10 23:55', text: 'some things are mine. that’s all. that’s the post.', likes: 188, cm: [['priya', '?? u ok'], ['juni', 'i will be']] },
    { id: 'j_nye', by: 'juni', t: '2016-01-01 00:14', img: 'sparkler', text: 'first one of the year. you know who you are.', likes: 611, cm: [['caleb', 'I do.'], ['priya', 'gross (cute)']] },
    { id: 'j_ln24', by: 'juni', t: '2015-10-14 22:30', img: 'lanterns24', text: 'lantern night never gets old', likes: 455 },
    { id: 'j_hm', by: 'juni', t: '2015-08-12 14:00', img: 'halfmoon', text: 'eli let me drive the halfmoon. we survived.', likes: 233, cm: [['eli', 'barely.']] },
    { id: 'j_grad', by: 'juni', t: '2014-06-16 18:00', img: 'grad', text: 'DONE. forever. goodbye wren hollow high, you were mostly fine', likes: 390, cm: [['lowe', 'Proud of you, Juni. Keep shooting.'], ['diane', 'My girl!!!']] },
    { id: 'j_leave', by: 'juni', t: '2013-09-03 21:12', img: 'emptyRoad', text: 'sam left for halcott today. house is weird now', likes: 140, cm: [['sam', 'I’ll call every Sunday.'], ['juni', 'you won’t but ok']] },
    { id: 'j_stones', by: 'juni', t: '2011-07-19 19:50', img: 'stones', text: 'sam taught me to skip stones today. i am 14 and i still cannot skip stones. sam can do seven.', likes: 88, cm: [['sam', 'eight.']], sec: 's_stones' },
    { id: 'j_cam', by: 'juni', t: '2008-12-25 10:30', img: 'camera', text: 'SANTA (mom) GOT ME A REAL CAMERA', likes: 61, cm: [['diane', 'Santa has excellent taste.']] },
    { id: 'j_first', by: 'juni', t: '2005-08-09 15:05', img: 'rufus', text: 'my first photo ever!! rufus at the lake. (it’s sam’s camera, don’t tell)', likes: 23, cm: [['sam', 'I KNEW IT'], ['diane', 'Rufus is a supermodel']], sec: 's_first', clues: ['rufus'] },

    /* --- mothhours --- */
    { id: 'm_last', by: 'moth', t: '2016-10-13 00:05', img: 'lanternMoth', text: 'last one before lantern night. if you’re reading this, you’re one of three people. hi.', likes: 2 },
    { id: 'm_silk', by: 'moth', t: '2016-08-02 04:30', img: 'mistDawn', spec: 1, text: 'Specimen: Silk moth. 4:20 AM. one year today. i haven’t forgotten. i won’t.', likes: 2, cm: [['lucia', 'thank you', '2016-08-02 07:00']] },
    { id: 'm_site', by: 'moth', t: '2016-07-09 03:50', img: 'siteLights', text: 'they’re building over everything. 3:40 AM.', likes: 1, cm: [['lucia', 'keep going', '2016-07-09 09:12']] },
    { id: 'm_oak', by: 'moth', t: '2016-05-18 01:02', img: 'forestPath', spec: 1, text: 'Specimen: Oak eggar. 12:47 AM. the trail behind the high school, where the light gets lost.', likes: 2 },
    { id: 'm_pin', by: 'moth', t: '2016-03-10 23:40', img: 'doc:northlight', pin: 1, text: 'funny. i don’t remember giving it away.', think: 'That’s her photo.', likes: 1, clues: ['northlight', 'lowe', 'nightswim'] },
    { id: 'm_snow', by: 'moth', t: '2016-01-20 03:15', img: 'snowDock', text: 'first ice on the lake and nobody’s footprints. 3:05 AM.', likes: 1 },
    { id: 'm_tiger', by: 'moth', t: '2015-12-05 00:25', img: 'mothLamp', spec: 1, text: 'Specimen: Tiger moth. 12:10 AM. the lamp in the marina shed. the spiders are winning.', likes: 1 },
    { id: 'm_tower', by: 'moth', t: '2015-10-30 02:31', img: 'waterTower', text: 'lifeguard chair at the town beach. nobody to guard. 2:20 AM.', likes: 1 },
    { id: 'm_mother', by: 'moth', t: '2015-09-14 01:52', img: 'boathouseNight', spec: 1, text: 'Specimen: Mother Shipton. 1:30 AM. the old boathouse, where everybody had their first everything.', likes: 1, clues: ['boathouse'] },
    { id: 'm_ns', by: 'moth', t: '2015-08-02 01:40', img: 'ns_web', del: 'ns_deleted', text: 'Night Swim. 1:12 AM. thirty second exposure. i held my breath for most of it.', likes: 3, clues: ['nightswim', 't0112'], cm: [['lowe', 'This one is special, Juni. Look at the edges.', '2015-08-05 20:12']] },
    { id: 'm_porch', by: 'moth', t: '2015-07-02 02:10', img: 'porches', text: 'birch lane. somebody always leaves a light on. 1:55 AM.', likes: 2 },
    { id: 'm_atlas', by: 'moth', t: '2015-06-18 03:20', img: 'quarryFence', spec: 1, text: 'Specimen: Atlas moth. 2:55 AM. on the fence nobody’s supposed to climb.', likes: 1 },

    /* --- Diane --- */
    { id: 'd_tonight', by: 'diane', t: '2017-10-14 23:36', near: 'Main St', text: 'To whoever is posting on my daughter’s account: I don’t know what you want. I don’t have anything left. Please let her rest.', likes: 902, ncm: 300, grow: [2600, 420], cm: [['gwen', 'We’re reporting it, Diane. Go to bed, honey.'], ['bex', 'sending love mrs hale']] },
    { id: 'd_year', by: 'diane', t: '2017-10-14 20:00', near: 'Main St', img: 'porchLight', text: 'One year. I still leave the porch light on. I know. I know. I’m going to keep doing it. #BringJuniHome', likes: 2210, ncm: 418, cm: [['priya', 'i love you mrs h'], ['lowe', 'Thinking of you tonight, Diane.'], ['richard', 'The whole town is with you, Diane. Richard & Carol Voss'], ['kev', 'porch light’s on at ours too']] },
    { id: 'd_mar', by: 'diane', t: '2017-03-14 18:00', near: 'Birch Ln', text: 'Five months. The memorial will be on Lantern Night. Sam, if you see this: I’m not angry. Come home if you can.', likes: 340 },
    { id: 'd_missing', by: 'diane', t: '2016-10-16 09:30', img: 'doc:missingJuni', text: 'PLEASE SHARE. My daughter Juniper did not come home from Lantern Night. If you saw her after 11 PM, call the Sheriff’s Office.', likes: 4100, ncm: 1900, near: 'Birch Ln', cm: [['abbott', 'Our office is coordinating with state divers. Please direct all tips to the station.'], ['kev', 'gwen had these on every pole on main st before i was even awake saturday. that woman is a machine', '2016-10-16 09:52'], ['gwen', 'I just wanted to be useful, honey.', '2016-10-16 09:58']] },

    /* --- Priya & the podcast --- */
    { id: 'p_tonight', by: 'priya', t: '2017-10-14 22:00', text: 'one year. new episode is up. i’m sorry it took me fourteen episodes to say some of this.', likes: 610 },
    { id: 'p_2016', by: 'priya', t: '2016-10-15 13:00', text: 'if anyone was at lantern night and saw juni after 10:30, PLEASE message me. please.', likes: 1500 },
    { id: 'jf_14', by: 'junifiles', t: '2017-10-14 21:00', img: 'doc:podcast', aud: 'v_pod', audT: 'Preview: Ep. 14, Lantern Night, One Year Later', text: 'Ep. 14 is up. Priya walks the festival route alone, minute by minute.', likes: 2800 },
    { id: 'jf_9', by: 'junifiles', t: '2017-03-02 18:00', text: 'Ep. 9: What Caleb Said. We obtained his statement to deputies. Listeners: it is four sentences long.', likes: 3100 },
    { id: 'jf_6', by: 'junifiles', t: '2017-01-12 18:00', text: 'Ep. 6: The Ex. Caleb Voss told deputies he saw Juni walking toward Cutter’s Point at 11:30 and went home. So why did his car leave the Cutter’s Point lot at 11:41?', likes: 4400, clues: ['caleb', 'cutters'] },
    { id: 'jf_1', by: 'junifiles', t: '2016-11-10 18:00', text: 'Ep. 1: The Girl on the Dock. What we know, what the sheriff says, and what doesn’t add up.', likes: 5200 },

    /* --- Caleb --- */
    { id: 'c_last', by: 'caleb', t: '2016-10-20 23:10', text: 'I didn’t hurt Juni.', likes: 41, ncm: 2140,
      cm: [['terri', 'Then where is she, Caleb?'], ['bex', 'you were the last one with her'], ['tyler', 'lawyered up real fast for an innocent guy'], ['kev', 'leave town. nobody wants you here'], ['eli', 'leave him alone. all of you.'], ['gwen', 'Please, everyone. This isn’t helping Diane.']] },

    /* --- Richard / Lakeshore / Hank --- */
    { id: 'r_tonight', by: 'richard', t: '2017-10-14 19:30', text: 'Carol and I will light a lantern for the Hale family tonight. Wren Hollow takes care of its own.', likes: 380 },
    { id: 'r_lobby', by: 'richard', t: '2016-04-28 12:00', img: 'lobbyPrint', text: 'Proud to hang a Northlight Prize winner in the Lakeshore Pines lobby. Local talent, local lake.', del: 'del_lobby', likes: 210, cm: [['lowe', 'Thank you, Richard. Truly.']], sec: 's_lobby', clues: ['nightswim', 'northlight', 'richard'] },
    { id: 'r_ribbon', by: 'richard', t: '2014-05-02 11:00', img: 'ribbon', text: 'Phase One of Lakeshore Pines is officially underway! Thanks to my brother-in-law, Sheriff Roy Abbott, for cutting the ribbon with me.', likes: 330, clues: ['abbott', 'richard'] },
    { id: 'lp_pour', by: 'lakeshore', t: '2017-10-10 10:00', img: 'resort', text: 'Phase Two is almost here. The old Ashby Quarry becomes the Pines Spa. Foundation pour Monday, October 30 at 7:00 AM. A new chapter for Wren Hollow.', likes: 160, clues: ['quarry'], cm: [['marge', 'I live on Shore Rd. Will there be trucks', '2017-10-10 11:20'], ['tyler', 'marge its concrete. there will be trucks', '2017-10-10 11:31']] },
    { id: 'lp_move', by: 'lakeshore', t: '2017-10-14 23:52', img: 'doc:pour', text: 'SCHEDULE CHANGE: Our foundation pour has been moved up from October 30 to TOMORROW, Sunday, October 15, at 7:00 AM. Thank you for your patience with the noise!', likes: 11, clues: ['quarry', 'pour'], ev: 'ev_pour', cm: [['tyler', 'who pours concrete on a sunday', '2017-10-14 23:56'], ['marge', 'Seven AM?? On the Lord’s day??', '2017-10-14 23:59'], ['rita', 'Two weeks early? Since when is anything early', '2017-10-15 00:04']] },
    { id: 'lp_render', by: 'lakeshore', t: '2016-02-02 10:00', img: 'resort', text: 'Lakeshore Pines. Opening 2018.', likes: 520 },
    { id: 'h_tonight', by: 'hank', t: '2017-10-15 00:20', img: 'siteOffice', loc: 'Lakeshore Pines', text: 'got the call. pours moved up to 7 this morning. two long years on this one.', likes: 12, clues: ['hank', 'quarry', 'site'] },
    { id: 'h_fish', by: 'hank', t: '2016-06-01 06:00', text: 'first bass of the season. lake’s been good to me.', likes: 20 },
    { id: 'h_deer', by: 'hank', t: '2015-08-03 16:40', img: 'truck17', loc: 'Marlow Auto Body', text: 'new grille for old 17. deer got her on the quarry road. you should see the deer.', likes: 9, del: 'del_deer', cm: [['richard', 'Glad you’re ok, Hank.']], clues: ['truck17', 'deer', 'hank'], ev: 'ev_deer', sec: 's_deer' },

    /* --- Lowe --- */
    { id: 'l_tonight', by: 'lowe', t: '2017-10-14 21:00', text: 'Remembering Juni Hale tonight, the most gifted student I ever taught. I am sorry for so much.', likes: 120, cm: [['priya', '“sorry for so much” ??']] },
    { id: 'l_judge', by: 'lowe', t: '2016-10-14 23:20', text: 'Judging the lantern contest again. This town. Every year.', likes: 66 },
    { id: 'l_prize', by: 'lowe', t: '2016-03-14 19:00', img: 'doc:northlight', text: 'Honored beyond words to receive the 2016 Northlight Prize for “Night Swim.” Thank you to the jury, and to this lake.', likes: 640, ncm: 88, clues: ['lowe', 'nightswim', 'northlight'],
      cm: [['richard', 'Wren Hollow is proud of you, Adrian.'], ['gwen', 'Congratulations!!'], ['juni', '', '2016-03-14 19:20', 'gone'], ['diane', 'So proud of our photo club!']] },

    /* --- Lucia & Tomas --- */
    { id: 'lu_tonight', by: 'lucia', t: '2017-10-14 23:59', text: 'Everybody is sharing a ghost post tonight. My brother has been gone 803 days. Nobody shared him.', likes: 3, clues: ['lucia'] },
    { id: 'lu_two', by: 'lucia', t: '2017-08-02 09:00', text: 'Two years.', likes: 6 },
    { id: 'lu_year', by: 'lucia', t: '2016-08-02 09:00', text: 'One year. Still looking for my brother. Still nobody looking with me.', likes: 11 },
    { id: 'lu_sheriff', by: 'lucia', t: '2015-08-21 17:00', text: 'The sheriff says Tomas “resigned and left the area.” He left his dog. He left his last paycheck. He left his phone charger plugged in by the bed. He did not leave.', likes: 9, clues: ['abbott', 'tomas'] },
    { id: 'lu_missing', by: 'lucia', t: '2015-08-04 09:00', img: 'doc:missingTomas', text: 'MISSING: my brother Tomas Reyes, 23. He walked home from his night shift at the Lakeshore Pines site along the quarry road on August 2 and never got home. His last text to me was at 1:04 AM. Please share.', likes: 14, ncm: 3, clues: ['tomas', 'quarryroad', 't0104', 'aug2', 'lucia'],
      cm: [['tyler', 'probably just went back home lol'], ['kev', 'praying for you']] },
    { id: 'to_last', by: 'tomas', t: '2015-08-01 18:10', img: 'tomasDog', text: 'night shift then home to this one. chispa runs the house.', likes: 31, cm: [['lucia', 'she runs YOU']] },
    { id: 'to_stove', by: 'tomas', t: '2015-07-20 12:00', text: 'first paycheck from the pines job. mama is getting a new stove whether she likes it or not', likes: 44 },

    /* --- Eli / nightjar / Gwen --- */
    { id: 'e_hm', by: 'eli', t: '2016-10-13 15:20', img: 'halfmoon', loc: 'Wren Hollow Marina', text: 'fixed the old girl’s engine just in time for lantern night.', likes: 18, clues: ['marina'], cm: [['juni', 'my captain', '2016-10-13 15:40']] },
    { id: 'e_fire', by: 'eli', t: '2016-07-04 23:10', img: 'fireworks', text: 'best seats in town', likes: 27 },
    { id: 'nj_dot', by: 'nightjar', t: '2016-10-20 03:00', text: '.', likes: 0 },
    { id: 'g_tonight', by: 'gwen', t: '2017-10-14 22:15', near: 'Main St', text: 'Two hundred lanterns tonight. Thank you, Wren Hollow. Admins: please watch for the fake post on Juni’s account and report it.', likes: 300 },
    { id: 'g_eli', by: 'gwen', t: '2017-09-12 10:00', text: 'My Eli hasn’t been himself this year. Grief does strange things to the young ones. If you see him at the marina, say hi to him.', likes: 90, clues: ['eli', 'marina'] },

    /* --- Law --- */
    { id: 'k_tonight', by: 'kim', t: '2017-10-15 00:30', img: 'patrolNight', text: 'graveyard shift. coffee number three. drive safe, Wren Hollow.', likes: 22, clues: ['kim'] },
    { id: 'k_may', by: 'kim', t: '2017-05-04 12:00', text: 'Some cases close. Some just stop.', likes: 14 },
    { id: 'a_ruling', by: 'abbott', t: '2016-11-20 16:00', text: 'After an exhaustive investigation and three days of search operations, the Sheriff’s Office has concluded that Juniper Hale drowned after an accidental fall from the Cutter’s Point dock on October 14. Our hearts are with the Hale family. This case is closed.', likes: 210, ncm: 600, clues: ['abbott', 'drowned', 'cutters'],
      cm: [['diane', 'Thank you for everything, Roy.'], ['lucia', 'And Tomas Reyes? Is his case closed too?']] },
    { id: 'a_tomas', by: 'abbott', t: '2015-08-20 10:00', text: 'Re: questions about Tomas Reyes. Mr. Reyes is an adult who, per his employer, resigned and left the area. There is no evidence of foul play. We will not be commenting further.', likes: 30, clues: ['tomas', 'abbott'] },

    /* --- Scanner --- */
    { id: 'sc_0505', by: 'scanner', t: '2017-10-15 05:05', text: '05:05 Concrete trucks staging on Quarry Rd for the Lakeshore Pines pour.' },
    { id: 'sc_0240', by: 'scanner', t: '2017-10-15 02:40', text: '02:40 Quiet on all channels.' },
    { id: 'sc_0152', by: 'scanner', t: '2017-10-15 01:52', text: '01:52 Unit 1 10-7, off duty. Station’s dark again.' },
    { id: 'sc_0119', by: 'scanner', t: '2017-10-15 01:19', text: '01:19 Unit 4 on scene, Route 9. One vehicle in the ditch, driver walking and talking.', clues: ['route9'] },
    { id: 'sc_0114', by: 'scanner', aud: 'r_0114', t: '2017-10-15 01:14', text: '01:14 Unit 4 (Dep. Kim) en route to a single-vehicle crash, Route 9 at mile marker 22.', clues: ['kim', 'route9'] },
    { id: 'sc_0058', by: 'scanner', aud: 'r_0058', t: '2017-10-15 00:58', text: '00:58 Unit 1 (Sheriff Abbott) 10-8, heading back to the station. Odd hour for the boss.', clues: ['abbott', 'sheriffoffice'] },
    { id: 'sc_0012', by: 'scanner', t: '2017-10-15 00:12', text: '00:12 Unit 2, noise complaint, Birch Ln.' },
    { id: 'sc_2238', by: 'scanner', t: '2017-10-14 22:38', text: '22:38 Unit 3, traffic control on Main St. Lantern crowd dispersing.' },
    { id: 'sc_ln_0712', by: 'scanner', t: '2016-10-15 07:12', text: '07:12 Caller reports a phone left on the Cutter’s Point dock. Unit 4 responding.', clues: ['cutters'] },
    { id: 'sc_ln_2352', by: 'scanner', aud: 'r_2352', t: '2016-10-14 23:52', text: '23:52 Unit 1 advised of an unattended pickup in the Cutter’s Point lot, lights on. Unit 1: “will check it later.”', clues: ['cutters', 'abbott'] },
    { id: 'sc_ln_2348', by: 'scanner', aud: 'r_2348', t: '2016-10-14 23:48', text: '23:48 Unit 3, lost child at the bandstand. Little girl, 4 yrs, red hat. Unit 3: “I got her. She’s eating my doughnut.”' },
    { id: 'sc_ln_2331', by: 'scanner', t: '2016-10-14 23:31', text: '23:31 Units 2, 3 and 4 on foot at Festival Green for the release. Unit 1 not responding to radio check.' },
    { id: 'sc_ln_2210', by: 'scanner', t: '2016-10-14 22:10', text: '22:10 Unit 2, lantern on fire behind the porta potties. It’s out.' },
    { id: 'sc_aug_0133', by: 'scanner', aud: 'r_0133', t: '2015-08-02 01:33', text: '01:33 Unit 1 requested at the Voss lake house, Shore Rd. Unit 1 advises: disregard, handled.', clues: ['lakehouse', 'abbott'] },

    /* --- Gazette --- */
    { id: 'gz_ln26', by: 'gazette', t: '2017-10-14 22:45', text: 'Lantern Night 2017: a quieter year, and two hundred lanterns for Juni Hale.', likes: 400 },
    { id: 'gz_pour', by: 'gazette', t: '2017-10-12 08:00', link: { img: 'quarryFence', t: 'Council approves Lakeshore Pines Phase Two, 4 to 0', x: 'The old quarry will be filled at the end of the month. One member recused.', d: 'wrenhollowgazette.com' }, text: 'Council approves Lakeshore Pines Phase Two. The foundation pour that fills the old Ashby Quarry is set for October 30. Council member Richard Voss recused himself from the vote.', likes: 40, clues: ['quarry', 'pour', 'richard'] },
    { id: 'gz_ruling', by: 'gazette', t: '2016-11-20 17:00', text: 'Sheriff rules Hale death an accidental drowning; family asks for privacy.', link: { img: 'dockFog', t: 'Sheriff: Hale death was an accidental drowning', x: 'The three-day search has formally ended. By M. Osei, staff writer.', d: 'wrenhollowgazette.com' }, likes: 120, clues: ['drowned'] },
    { id: 'gz_missing', by: 'gazette', t: '2016-10-16 08:00', link: { img: 'ju_smile', t: 'Wren Hollow teen missing after Lantern Night', x: 'Juniper Hale, 19, was last seen walking toward the lake at 11:30 PM.', d: 'wrenhollowgazette.com' }, text: 'Wren Hollow teen missing after Lantern Night. Her phone was found on the Cutter’s Point dock early Saturday.', likes: 800, clues: ['cutters'] },
    { id: 'gz_gallery', by: 'gazette', t: '2016-10-15 10:00', imgs: ['gz_wide', 'gz_cider', 'gz_stage', 'gz_release'], text: 'Lantern Night 2016 in pictures. (Photos: M. Osei)', likes: 300, ncm: 140, clues: ['green'],
      cm: [['bex', 'the cider tent one… is that juni in the back??', '2016-10-15 10:22'], ['priya', 'no', '2016-10-15 10:24'], ['diane', 'Thank you for these. I’ve looked at them a hundred times.'], ['kev', 'mr lowe looks so proud lol']] },
    { id: 'gz_tomas', by: 'gazette', t: '2015-08-26 08:00', text: 'Brief: Construction worker reported missing by family; employer says he resigned. (Page 9. Our full archive is at wrenhollowgazette.com.)', likes: 2, clues: ['tomas'] },

    /* --- Town --- */
    { id: 'te_tonight', by: 'terri', t: '2017-10-14 23:45', text: 'THREAD: Juni Hale’s account just posted for the first time in a YEAR. Let’s talk about who had her password. (1/14)', likes: 2300, ncm: 410, grow: [5200, 900], cm: [['priya', 'please don’t do this tonight, terri']] },
    { id: 'te_caleb', by: 'terri', t: '2017-01-14 20:00', text: 'Caleb Voss’s alibi has HOLES. His car left the Cutter’s Point lot at 11:41. Listen to The Juni Files, ep. 6.', likes: 900 },
    { id: 'bx_tonight', by: 'bex', t: '2017-10-14 23:50', text: 'who has juni’s account?? this is so messed up', likes: 120, grow: [160, 0] },
    { id: 'kv_tonight', by: 'kev', t: '2017-10-14 22:30', near: 'Harbor Way', text: 'lanterns were beautiful tonight. for juni.', likes: 60 },
    { id: 'ty_tonight', by: 'tyler', t: '2017-10-14 23:39', text: 'PSA: glasshouse lets you schedule posts up to a year out. this is either sick or sad and i genuinely don’t know which', likes: 40 },
    { id: 'q_open', by: 'quinn', t: '2017-06-02 09:00', text: 'Still have a file open that I can’t close. You know who you are. Or you did.', likes: 30 },
    { id: 'q_ln', by: 'quinn', t: '2016-10-20 10:00', text: 'Covering the Lantern Night disappearance in Wren Hollow. If you knew Juni Hale, or if you contacted me before October 14, please reach out: mquinn@halcottledger.com', likes: 80, clues: ['quinn'] },

    /* --- Sam --- */
    { id: 's_boxes', by: 'sam', t: '2016-08-15 09:00', text: 'juni visited for three days and took four hundred photos of my window boxes. my plants have never been so famous.', likes: 31, cm: [['juni', 'they deserve it', '2016-08-15 09:20']] },
    { id: 's_city', by: 'sam', t: '2013-09-04 12:00', img: 'halcott', text: 'halcott. finally.', likes: 40, cm: [['juni', 'come back', '2013-09-04 12:30']] },

    /* --- ninth hours (only findable late) --- */
    { id: 'n_luna', by: 'ninth', t: '2017-10-14 23:50', img: 'n_luna', loc: 'Lucky Star Laundromat · 9th Ave, Halcott', text: 'Luna moth. 11:50 PM. the only place on 9th that never closes.', likes: 0, clues: ['laundromat', 'halcott', 'ninth'] },
    { id: 'n_cecropia', by: 'ninth', t: '2017-07-22 02:02', img: 'delancey', loc: 'Delancey St · Halcott', text: 'Cecropia. 2:02 AM. somebody’s window boxes died. somebody should water them.', likes: 0, sec: 's_boxes' },
    { id: 'n_rosy', by: 'ninth', t: '2017-03-30 03:10', img: 'bridgeCity', text: 'Rosy maple. 3:10 AM.', likes: 0 },
    { id: 'n_hawk', by: 'ninth', t: '2017-01-09 04:44', img: 'busStop', text: 'Hawk moth. 4:44 AM. last bus, first bus.', likes: 1 },
    { id: 'n_first', by: 'ninth', t: '2016-11-02 04:00', img: 'halcott', text: 'new city. same moths.', likes: 0 },

    /* --- the rest of town --- */
    { id: 'x_ice', by: 'dale', t: '2017-10-14 20:40', text: 'Rt 9 by mile 22 is BLACK ICE already. Slow down folks I dont want to see you tonight', likes: 58, cm: [['marge', 'Thank you Dale. Be safe'], ['kev', 'its october'], ['dale', 'Tell that to the ice Kevin']] },
    { id: 'x_light', by: 'rita', t: '2017-10-14 17:22', img: 'j_light', text: 'Does anyone know what this light means. Its been on since Sunday. Rob says ignore it', likes: 11, cm: [['dale', 'Thats your battery Rita. Or the alternator. Call me before your stuck on rt 9'], ['kev', 'turn the radio up'], ['rita', 'DALE can you look at it tmrw'], ['dale', 'Yep']] },
    { id: 'x_pie', by: 'bake', t: '2017-10-14 07:05', near: 'Main St', img: 'j_pie', text: 'Apple pies are IN. $18 whole / $4 slice. We close at 2 today to set up for Lantern Night. No we can not hold one for you Kevin', likes: 74, cm: [['kev', 'wow'], ['ash', 'saving my marriage one pie at a time ty gwen']] },
    { id: 'x_cat', by: 'marge', t: '2017-10-13 08:14', img: 'j_cat', text: 'MISSING: Oreo. Slipped out the back door on Shore Rd last nite. He is friendly but will act like he isnt. REWARD. Please please share', likes: 212, ncm: 67, cm: [['rita', 'Shared!!'], ['town', 'Shared to the town page, Marge.'], ['ash', 'omg i think hes under our deck'], ['marge', 'Is he fat'], ['ash', 'very'], ['marge', 'THATS HIM']] },
    { id: 'x_net', by: 'tyler', t: '2017-10-13 19:12', text: 'anyone elses internet out or just me', likes: 4, cm: [['kev', 'just you'], ['rita', 'Works here on Birch'], ['tyler', 'it was the router. nobody speak to me']] },
    { id: 'x_mush', by: 'marge', t: '2017-10-12 10:31', img: 'j_mush', text: 'What kind of mushroom is this?? By the shed. Is it edible', likes: 33, cm: [['ash', 'NO MARGE'], ['coach', 'Everything is edible once.'], ['marge', 'Well I already touched it']] },
    { id: 'x_bugs', by: 'ash', t: '2017-10-11 14:02', img: 'j_ladybug', text: 'PSA these are NOT ladybugs. they are asian lady beetles and they are in my WALLS', likes: 41, cm: [['bex', 'i hate this information'], ['rita', 'Vacuum. Then freeze the bag.']] },
    { id: 'x_couch', by: 'dale', via: 'Wren Hollow Swap & Sell', t: '2017-10-10 09:15', img: 'j_couch', text: 'FREE couch. Table too if you want it. Has to go TODAY. Smoke free home, one (1) cat', likes: 6, cm: [['kev', 'still avail?'], ['dale', 'Yes'], ['kev', 'can u deliver'], ['dale', 'No']] },
    { id: 'x_boom', by: 'rita', t: '2017-10-10 23:20', near: 'Birch Ln', text: 'Whoever is lighting off fireworks on Birch at 11 at night I hope both sides of your pillow are warm', likes: 97, cm: [['marge', 'Biscuit is under the bed'], ['tyler', 'was not me this time']] },
    { id: 'x_town', by: 'town', t: '2017-10-09 09:00', img: 'j_gazebo', text: 'REMINDERS FOR LANTERN NIGHT (Sat 10/14):\n- No parking on Main St from 3 PM until midnight. You WILL be towed.\n- Water lanterns only. NO sky lanterns per WHFD.\n- Quarry Rd closed to thru traffic Mon 10/30 from 5 AM for concrete trucks.\n- Porta potties are behind the gazebo this year, not in front. We heard you.', likes: 122, cm: [['kev', 'thank god about the porta potties'], ['rita', 'Can someone PLEASE do something about the light on Mill St']] },
    { id: 'x_spider', by: 'bex', t: '2017-10-09 20:45', img: 'j_spider', text: 'found this guy on my porch. we live in the car now', likes: 88, cm: [['ash', 'burn it all down'], ['eli', 'she’s harmless. orb weaver.']] },
    { id: 'x_ball', by: 'coach', t: '2017-10-08 15:30', img: 'j_field', text: 'Fall ball signups end FRIDAY. We need 3 more to field a team. Do not make me call your parents.', likes: 27, cm: [['kev', 'im 34 can i play'], ['coach', 'No.']] },
    { id: 'x_deer', by: 'kev', t: '2017-10-05 07:40', img: 'j_deer', text: 'this one just strolled thru like she pays rent', likes: 64, cm: [['hank', 'Nice doe'], ['marge', 'She ate all my hostas!!']] },
    { id: 'x_copy', by: 'marge', t: '2017-09-30 11:11', text: 'As of September 30 2017 I DO NOT give Glasshouse or any entities associated with Glasshouse permission to use my pictures, information, or posts, both past and future. Copy and paste DO NOT SHARE. If you do not publish a statement at least once it will be tactically allowing the use of your photos', likes: 52, cm: [['tyler', 'marge thats not how any of this works'], ['marge', 'Better safe then sorry Tyler']] },
    { id: 'x_pump', by: 'ash', t: '2017-09-27 16:18', img: 'j_pumpkin', text: 'pumpkin patch w the littles!!! they lasted 11 minutes', likes: 70, cm: [['marge', 'So precious']] },
    { id: 'x_fund', by: 'bake', t: '2017-10-03 06:40', near: 'Main St', text: 'Thirteen years this fall on these ovens and they still run like new. Thank you to the Wren Hollow Fund, always. 🥧', likes: 88, cm: [['richard', 'We take care of our own, Gwen.'], ['dale', 'Same goes for my second truck']] },
    /* they start saying goodbye */
    { id: 'n_bye', by: 'gwen', t: '2017-10-15 03:50', near: 'Birch Ln', noCm: 1, text: 'Has anyone heard from Sam Hale tonight? We’re all so worried. Grief does strange things to the young ones. Please keep Diane in your thoughts.', likes: 64, ncm: 14, grow: [900, 110],
      cm: [['rita', 'Oh no. Not Sam too', '2017-10-15 03:51'], ['marge', 'Such a sweet kid. Always said thank you', '2017-10-15 03:53'], ['~Donna Thibodeau', 'Praying for this family 🙏🙏', '2017-10-15 03:54'], ['coach', 'Had Sam in Driver’s Ed. Careful driver. Damn shame', '2017-10-15 03:58'], ['bex', 'wait what happened to sam', '2017-10-15 04:01'], ['gwen', 'Let’s give the family some privacy, Bex.', '2017-10-15 04:02'], ['kev', 'cant believe its both of them', '2017-10-15 04:03'], ['ash', 'poor diane. i can’t imagine', '2017-10-15 04:07'], ['town', 'The Town of Wren Hollow extends its condolences to the Hale family.', '2017-10-15 04:15'], ['~Angela Wirth', 'i was just there. the lights are on', '2017-10-15 04:16'], ['tyler', 'sam’s account says active now', '2017-10-15 04:19'], ['gwen', 'That happens, Tyler. It happened with Juni’s.', '2017-10-15 04:20']] },
    /* next summer */
    { id: 'hm_gz', by: 'gazette', t: '2018-08-05 08:00', req: ['next_summer'], link: { img: 'resort', t: 'Pines Spa opens to a full house', x: '“A new chapter for Wren Hollow,” says Voss.', d: 'wrenhollowgazette.com' }, text: 'The Pines Spa opened its doors Saturday to a line around the parking lot.', likes: 410, cm: [['marge', 'The mineral pool is like a BATH', '2018-08-05 08:40']] },
    { id: 'hm_ju', by: 'juni', t: '2018-08-04 19:20', req: ['next_summer'], img: 'summerLake', text: 'lake’s warm', likes: 233, cm: [['diane', 'Sunscreen!!', '2018-08-04 19:24'], ['gwen', 'My favorite girl ❤️', '2018-08-04 19:31']] },
    { id: 'hm_new', by: 'nora', t: '2018-08-05 20:50', req: ['next_summer'], noCm: 0, text: 'MISSING: my husband Dean Whitcomb, 38. He was surveying out on Quarry Rd on Friday night and he never came home. His truck is still there. The sheriff says he quit his job and left the area. He didn’t leave. He left his glasses. Please, please share.', likes: 3, cm: [['~Donna Thibodeau', 'Praying 🙏', '2018-08-05 21:01']] },

    /* --- the rest of the night --- */
    { id: 'n_te2', by: 'terri', t: '2017-10-14 23:53', text: '(2/14) The password. Who had it? Best friend. Ex. And ONE family member who moved away and did not come home for the memorial. Interesting.', likes: 640, ncm: 120, grow: [1900, 240], cm: [['tyler', 'terri. come on', '2017-10-14 23:56'], ['~Jess Lavoie', '👀', '2017-10-14 23:57']] },
    { id: 'n_te4', by: 'terri', t: '2017-10-15 00:12', img: 'gz_release', text: '(4/14) I FOUND HER. The Gazette’s own photos. The release, 11:40 PM, girl in the middle. If Juni was HERE at 11:40, somebody is lying about where she went.', likes: 720, ncm: 60, grow: [2100, 210],
      cm: [['kev', 'thats my cousin amber', '2017-10-15 00:13'], ['terri', 'Are you SURE Kevin', '2017-10-15 00:14'], ['bex', 'that is NOT juni. juni’s in the cider tent one. way in the back. i said so a YEAR ago and nobody listened', '2017-10-15 00:15'], ['priya', 'that’s not her either', '2017-10-15 00:16'], ['bex', 'pri it’s literally her coat', '2017-10-15 00:17'], ['priya', 'i said drop it bex', '2017-10-15 00:18'], ['terri', 'Interesting reaction Priya', '2017-10-15 00:19'], ['~Jess Lavoie', 'wait who’s she yelling at', '2017-10-15 00:22']] },
    { id: 'n_gw31', by: 'gwen', grp: 'bjh', t: '2017-10-15 00:31', near: 'Main St', text: 'Friends, I know tonight is hard. Please don’t give this any more attention. Turn off your phones and go to bed. The kindest thing any of us can do for Diane right now is nothing.', likes: 210, ncm: 31, cm: [['marge', 'Well said honey', '2017-10-15 00:33'], ['lucia', 'It always is.', '2017-10-15 00:36']] },
    { id: 'n_kev1', by: 'kev', t: '2017-10-15 00:11', text: 'beer 5. reading the whole thread from last year. we were all so sure about caleb', likes: 19, cm: [['coach', 'Go to bed Kevin', '2017-10-15 00:13'], ['bex', 'i still am', '2017-10-15 00:16']] },
    { id: 'n_pow', by: 'rita', t: '2017-10-15 00:24', near: 'Birch Ln', text: 'Lights just flickered on Birch. Anyone else', likes: 5, cm: [['marge', 'Yes on Shore Rd too', '2017-10-15 00:26'], ['tyler', 'if my router dies again i’m moving', '2017-10-15 00:27']] },
    { id: 'n_te6', by: 'terri', t: '2017-10-15 00:47', text: '(6/14) Let’s talk about Sam Hale. Sibling. RECOVERY CONTACT on the account. Lives in Halcott. Didn’t answer when she called that night. I am not accusing anyone, I am just asking questions.', likes: 1100, ncm: 204, grow: [3100, 700], think: 'How does she know about the call.',
      cm: [['~Angela Wirth', 'ok so does anyone have THAT address', '2017-10-15 00:49'], ['priya', 'sam did nothing. take this down terri', '2017-10-15 00:51'], ['terri', 'I’m just asking questions Priya. Like you do. On your podcast.', '2017-10-15 00:53'], ['bex', 'sam used to drive us all to swim practice. this is gross', '2017-10-15 00:58'], ['~Angela Wirth', 'im outside. 4th floor. lights are on', '2017-10-15 03:12'], ['terri', 'ANGELA. Go home. I did not tell anyone to do that', '2017-10-15 03:14']] },
    { id: 'n_pri', by: 'priya', t: '2017-10-15 01:02', text: 'there’s something i left out of the podcast. all fourteen episodes. i’m going to fix that. not tonight, but i’m going to.', likes: 212, ncm: 61, grow: [900, 200], req: ['priya_done'], cm: [['terri', 'Priya call me', '2017-10-15 01:03'], ['priya', 'no', '2017-10-15 01:04']] },
    { id: 'n_dale', by: 'dale', t: '2017-10-15 01:26', text: 'Rt 9 mile 22. What did I say. WHAT did I SAY. Driver is fine. Bumper is not', likes: 71, cm: [['kim', 'Thanks for coming out so fast Dale.', '2017-10-15 01:44'], ['dale', 'Any time Dana. Drink some water', '2017-10-15 01:46']] },
    { id: 'n_bex', by: 'bex', t: '2017-10-15 01:40', text: 'has anybody actually read lucia reyes’s page. her brother went missing the summer BEFORE juni and i don’t remember one single person talking about it. including me', likes: 38, ncm: 9, grow: [420, 60], cm: [['tyler', 'i commented something really stupid on her post back then. i just deleted it', '2017-10-15 01:52'], ['ash', 'i honestly thought he moved', '2017-10-15 01:55'], ['bex', 'that’s what they told us', '2017-10-15 01:56'], ['ash', 'my aunt denise moved away when i was ten. worked for the vosses. my mom still sets a place for her at thanksgiving. huh', '2017-10-15 02:01']] },
    { id: 'n_oreo', by: 'marge', t: '2017-10-15 02:18', img: 'j_cat', text: 'OREO IS HOME!!! He is furious. Thank you Ashley and thank you everyone who shared', likes: 341, ncm: 88, grow: [260, 30], cm: [['ash', 'he bit me', '2017-10-15 02:20'], ['marge', 'He does that', '2017-10-15 02:21'], ['lucia', 'I’m glad he’s home.', '2017-10-15 02:31']] },
    { id: 'n_diane', by: 'diane', t: '2017-10-15 02:41', near: 'Main St', text: 'I can’t sleep so I made her pancakes. I don’t know why I’m telling all of you this.', likes: 190, ncm: 74, grow: [1400, 160], cm: [['gwen', 'I’m coming over.', '2017-10-15 02:44'], ['rita', 'I’m across the street if you want company hon', '2017-10-15 02:45']] },
    { id: 'n_kev2', by: 'kev', t: '2017-10-15 03:07', until: '2017-10-15 04:10', text: 'ok im just gonna say it. i saw hank dorseys truck at cutters last lantern night. like 1130, 1145. figured he was fishing. i never told anybody', likes: 4, sec: 's_kev', clues: ['hank', 'cutters'],
      cm: [['bex', 'kev WHAT', '2017-10-15 03:08'], ['coach', 'Take this down and call Dana Kim, son. In that order.', '2017-10-15 03:09'], ['hank', 'Delete that.', '2017-10-15 03:12']] },
    { id: 'n_prac', by: 'coach', t: '2017-10-15 03:14', text: 'Practice is still at 3:30. I do not care how late you all stayed up.', likes: 23 },
    { id: 'n_ovens', by: 'bake', t: '2017-10-15 04:35', near: 'Main St', text: 'Ovens are on. Cinnamon rolls at 6. If you were up all night too, come sit.', likes: 66, cm: [['kev', 'be there at 6. need to talk to somebody', '2017-10-15 04:38']] },
    { id: 'n_trucks', by: 'rita', t: '2017-10-15 04:41', text: 'Cement trucks going down Quarry Rd at 4:40 in the MORNING', likes: 31, cm: [['town', 'Updated closure notice was posted at 11:55 last night.', '2017-10-15 04:43'], ['rita', 'WHO was awake to read it', '2017-10-15 04:43']] },
    { id: 'n_hank', by: 'hank', t: '2017-10-15 04:50', img: 'siteLights', loc: 'Lakeshore Pines', text: 'here we go. two years. lets get it done boys', likes: 14, cm: [['richard', 'Good man.', '2017-10-15 04:51']] },
    { id: 'n_pines', by: 'lakeshore', t: '2017-10-15 04:58', img: 'resort', text: 'Big morning at The Pines! Foundation pour begins at 7 AM sharp. Coffee and donuts for our neighbors at the gate ☕🍩', likes: 45 },
    { id: 's_ln22', by: 'sam', t: '2013-10-14 23:10', text: 'first lantern night i’ve ever missed. juni sent a 9 minute video of it with her thumb over the lens', likes: 27, cm: [['juni', 'it was ARTISTIC', '2013-10-14 23:12'], ['sam', 'it was a thumb', '2013-10-14 23:13']] },
    { id: 'sw_1', by: 'ash', via: 'Wren Hollow Swap & Sell', t: '2017-10-12 19:20', text: 'ISO snow boots, boys size 2. my kid grew overnight like a mushroom', likes: 3, cm: [['rita', 'I have a pair, one has a hole'], ['ash', 'how big of a hole']] },
    { id: 'sw_2', by: 'kev', via: 'Wren Hollow Swap & Sell', t: '2017-10-08 12:44', img: 'halfmoon', text: 'selling my outboard. 98 Evinrude 40hp. runs. mostly. $1200 obo, no lowballs i know what i got', likes: 8, cm: [['dale', '$300'], ['kev', 'dale'], ['eli', 'kev i worked on that motor. $300 is generous.']] },
    { id: 'sw_3', by: 'gwen', via: 'Wren Hollow Swap & Sell', t: '2017-10-07 08:10', img: 'paperTable', text: 'Box of 40 paper lanterns left over from last year. Free. I just want them out of the shop. I can’t look at them.', likes: 29, cm: [['marge', 'I’ll take them honey']] },

    /* --- group: Bring Juni Home --- */
    { id: 'g_pin', by: 'gwen', grp: 'bjh', pin: 1, t: '2016-10-25 12:00', likes: 1200, view: [['set', 'seen_pinned']], clues: ['cutters', 'caleb', 'priya', 'juniphone', 'sheriffoffice'],
      text: 'WHAT WE KNOW (updated)\n• 7:30 PM: Juni arrives at the festival with Priya Nandakumar.\n• 9:41 PM: Juni posts her last photo.\n• 11:30 PM: Caleb Voss tells deputies he saw her walking toward Cutter’s Point. He says he went home.\n• 7:12 AM: A jogger finds Juni’s phone on the Cutter’s Point dock. Her raincoat is pulled from the water by 9.\n• State divers searched for three days.\n• Juni’s phone is held as evidence at the Sheriff’s Office, 14 Mill St.\nPlease keep this group kind. Please keep it about Juni.' },
    { id: 'g_bday', by: 'priya', grp: 'bjh', t: '2017-06-09 08:12', img: 'ju_yell', text: 'happy 20th, juni. this is the top of ashby notch. you got me out of bed at 4:30 for the sunrise and then you talked through the entire sunrise.', likes: 1900, ncm: 212, think: 'I can hear this picture.', cm: [['bex', 'her VOICE. i can hear this one'], ['diane', 'Thank you for this, Priya. I’d never seen it.'], ['gwen', 'We set a slice of the maple one aside today. Force of habit.']] },
    { id: 'g_cup', by: 'diane', grp: 'bjh', t: '2016-11-24 09:40', img: 'ju_cup', text: 'Juni before nine in the morning. She hated mornings, and I made her have so many of them. Happy Thanksgiving, everyone. Hug your kids.', likes: 2300, ncm: 340, cm: [['gwen', 'Come over. There’s a chair. I mean it.'], ['coach', 'Every first period. Asleep on her camera bag.'], ['ash', 'crying at the stove']] },
    { id: 'g_tree', by: 'bex', grp: 'bjh', t: '2017-01-18 21:15', img: 'ju_tree', text: 'found this on my old phone. juni taking her 400th picture of the same tree while the rest of us got rained on', likes: 870, cm: [['tyler', 'to be fair it was a good tree'], ['priya', 'she never even posted it. she said it “moved.”']] },
    { id: 'g_diane', by: 'diane', grp: 'bjh', t: '2016-12-24 21:00', img: 'candles', text: 'Thank you all for the vigil. Juni would have hated the attention and secretly loved the candles.', likes: 1100 },
    { id: 'g_psy', by: 'rita', grp: 'bjh', t: '2017-02-11 13:05', text: 'My cousin does readings and she keeps getting the number 9 and “water but indoors”. Im just passing it along', likes: 44, cm: [['tyler', 'an indoor lake. great. case closed'], ['gwen', 'Rita, honey, I know you mean well.']] },
    { id: 'g_shirts', by: 'gwen', grp: 'bjh', t: '2017-04-03 09:00', text: 'We still have 31 T-shirts from the walk. Mostly XL. Free at the bakery.', likes: 60, cm: [['kev', 'ill take 2']] },
    { id: 'g_terri', by: 'terri', grp: 'bjh', t: '2016-11-02 20:00', text: 'Has anyone looked at the timing of Caleb’s car leaving the lot? 11:41. That’s AFTER he says he saw her.', likes: 340, cm: [['priya', 'it’s in ep. 6.'], ['gwen', 'Please don’t post names without evidence.']] },
    { id: 'g_search', by: 'gwen', grp: 'bjh', t: '2016-10-18 08:00', img: 'searchParty', text: 'Search update: 140 of you walked the shoreline from Cutter’s Point to the marina today. Thank you. Divers go back in tomorrow. Please bring back the orange vests.', likes: 900, ncm: 210,
      cm: [['lucia', '', '2016-10-18 09:10', 'hidden'], ['diane', 'I can’t thank you enough. All of you.'], ['eli', 'i’ll take the boat out again tomorrow.']] },
  ];

  /* ---------- marketplace, events, saved, live nudges ---------- */
  W.market = [
    { id: 'mk_couch', p: 'FREE', t: 'Couch, coffee table', img: 'j_couch', by: 'dale', at: 'Listed 5 days ago', d: 'Has to go. Smoke free home, one cat. You carry it.' },
    { id: 'mk_motor', p: '$1,200', t: '1998 Evinrude 40hp outboard', img: 'halfmoon', by: 'kev', at: 'Listed last week', d: 'Runs. Mostly. No lowballs I know what I got.' },
    { id: 'mk_cam', p: '$275', t: 'Medium format camera + 80mm', img: 'mk_camera', by: 'lowe', at: 'Listed 48 weeks ago', d: 'Excellent condition. I’m not shooting much these days.' },
    { id: 'mk_car', p: '$350', t: 'Parts car, you haul', img: 'ad_truck', by: 'dale', at: 'Listed 3 weeks ago', d: 'Good glass. Bad everything else.' },
    { id: 'mk_parts', p: '$60', sold: 1, t: 'Take-offs, white 2010 pickup', img: 'mk_grille', seller: 'Marlow Auto Body', at: 'Listed Aug 6, 2015 · Marked as sold', d: 'Front grille, cracked. Hood, creased. Passenger headlight. Came off a company truck, guy says deer. Owner doesn’t want them back and doesn’t want a receipt. $60 takes all of it.', sec: 's_parts', clues: ['truck17', 'deer'], del: 'del_parts' },
    { id: 'mk_bike', p: '$25', sold: 1, t: 'Ladies bike, light blue, w/ basket', img: 'ladyBike', by: 'marge', at: 'Listed Jul 30, 2015 · Marked as sold Aug 1, 2015', d: 'Was my granddaughters. Back tire is flat, otherwise its a good bike. UPDATE: sold to a very nice young man who works nights at the Pines. He is walking it home because of the tire. He said it is a surprise for his sister. I threw in the basket.', sec: 's_bike', ev: 'ev_bikead' },
    { id: 'mk_box', p: 'FREE', t: 'Window boxes (4)', img: 'windowBoxes', by: 'sam', at: 'Listed 9 weeks ago · Halcott', d: 'Plants are dead. Boxes are fine. Pickup only, 4th floor, no elevator.' },
    { id: 'mk_pump', p: '$5', t: 'U-pick pumpkins, any size', img: 'j_pumpkin', seller: 'Pratt Farm', at: 'Listed 2 weeks ago', d: 'Cash box is on the fence post. We trust you. There is also a camera.' },
    { id: 'mk_lan', p: 'FREE', t: 'Paper lanterns, box of 40', img: 'paperTable', by: 'gwen', at: 'Listed last week', d: 'Left over from last year.' },
    { id: 'mk_stor', p: '$1', t: '10x10 storage unit, first month', img: 'ad_storage', seller: 'Route 9 Self Storage', at: 'Sponsored', d: 'Ask for Donna.' },
  ];
  W.events = [
    { t: 'Lantern Night 2017', d: 'OCT|14', w: 'Sat 4 PM to 11 PM', p: 'Festival Green', img: 'festWide', h: 'Town of Wren Hollow', g: '214 went · 61 interested', me: { sam: 'You didn’t respond', juni: 'No response' } },
    { t: 'Foundation Pour + Donuts, Lakeshore Pines Phase Two', d: 'OCT|15', w: 'Sun 7 AM (date changed tonight at 11:52 PM)', p: 'End of Quarry Rd', img: 'resort', h: 'Lakeshore Pines', g: 'Richard Voss, Hank Dorsey and 7 others are going', me: {} },
    { t: 'Bean Supper', d: 'OCT|17', w: 'Sat 5 PM', p: 'St. Brendan’s basement', img: 'j_leaves', h: 'St. Brendan’s Parish', g: '48 going · $12 at the door, kids $5', me: {} },
    { t: 'Fall Ball opening day', d: 'OCT|24', w: 'Sat 10 AM', p: 'Duquette Field', img: 'j_field', h: 'Bill Duquette', g: '22 going · bring a chair', me: {} },
    { past: 1, t: 'Lantern Night 2016', d: 'OCT|14', w: 'Fri, October 14, 2016', p: 'Festival Green', img: 'release', h: 'Town of Wren Hollow', g: '612 went', who: [['Went', 'juni priya caleb lowe gwen bex kev diane'], ['Can’t go', 'sam hank']], me: { sam: 'You can’t go', juni: 'You went' }, think: 'I said I couldn’t go.' },
  ];
  W.saved = { juni: [['lu_missing', 'Saved May 29, 2016'], ['gz_tomas', 'Saved May 30, 2016'], ['a_tomas', 'Saved May 30, 2016'], ['h_deer', 'Saved June 1, 2016'], ['r_lobby', 'Saved June 2, 2016']] };
  W.pages = ['town', 'gazette', 'scanner', 'bake', 'junifiles', 'lakeshore'];
  W.live = [
    { at: '2017-10-14 23:58', by: 'lakeshore', x: 'changed the date of an event: “Foundation Pour + Donuts.”', r: 'post/lp_move' },
    { at: '2017-10-15 00:12', by: 'terri', x: 'posted: “(4/14) I FOUND HER.”', r: 'post/n_te4' },
    { at: '2017-10-15 00:15', by: 'bex', x: 'commented on Terri Vance’s post: “that is NOT juni.”', r: 'post/n_te4', k: 'te4b' },
    { at: '2017-10-15 00:18', by: 'priya', x: 'commented on Terri Vance’s post: “i said drop it bex”', r: 'post/n_te4', k: 'te4p' },
    { at: '2017-10-15 00:31', by: 'gwen', x: 'posted in Bring Juni Home.', r: 'post/n_gw31' },
    { at: '2017-10-15 00:47', by: 'terri', x: 'mentioned Sam Hale in a post.', r: 'post/n_te6' },
    { at: '2017-10-15 00:58', by: 'scanner', x: 'posted: “Odd hour for the boss.”', r: 'post/sc_0058' },
    { at: '2017-10-15 01:36', fx: 'threat', r: 'threat', must: 1, if: ['chs3', '!called1'] },
    { at: '2017-10-15 01:40', by: 'bex', x: 'posted: “has anybody actually read lucia reyes’s page…”', r: 'post/n_bex' },
    { at: '2017-10-15 02:01', by: 'ash', x: 'commented on Bex Atwood’s post: “my aunt denise moved away when i was ten…”', r: 'post/n_bex', k: 'ash' },
    { at: '2017-10-15 02:22', by: 'hank', x: 'viewed your profile.', r: 'p/hank' },
    { at: '2017-10-15 02:33', fx: 'erase', r: 'erase', must: 1, if: ['chs4'] },
    { at: '2017-10-15 02:41', by: 'diane', x: 'posted: “I can’t sleep so I made her pancakes…”', r: 'post/n_diane' },
    { at: '2017-10-15 02:52', by: 'richard', x: 'viewed your profile.', r: 'p/richard' },
    { at: '2017-10-15 03:07', by: 'kev', x: 'posted: “ok im just gonna say it…”', r: 'post/n_kev2' },
    { at: '2017-10-15 03:11', fx: 'knock', r: 'knock' },
    { at: '2017-10-15 03:36', fx: 'mom1', r: 'mom1', must: 1, if: ['chs5', '!chs6'] },
    { at: '2017-10-15 03:52', by: 'gwen', x: 'mentioned you in a post.', r: 'post/n_bye', must: 1, if: ['chs5'] },
    { at: '2017-10-15 03:59', by: 'tomas', x: 'viewed your profile.', r: 'p/tomas', must: 1, if: ['chs5'] },
    { at: '2017-10-15 04:04', by: 'kev', x: 'commented on a post you’re in: “cant believe its both of them”', r: 'post/n_bye', k: 'both' },
    { at: '2017-10-15 04:08', fx: 'again', r: 'again', must: 1, if: ['chs5', '!chs6'] },
    { at: '2017-10-15 04:36', fx: 'print', r: 'print', must: 1, if: ['chs6'] },
    { at: '2017-10-15 04:44', fx: 'dots', r: 'dots', must: 1, if: ['chs6'] },
    { at: '2017-10-15 04:50', by: 'hank', x: 'is at Lakeshore Pines.', r: 'post/n_hank' },
  ];
  /* people who share where they are, on the map. [from, x, y], in minutes since midnight on the 14th */
  const HALE = (dx, dy) => [920 + dx, 938 + dy];
  W.near = {
    gwen: [[0, 838, 1200], [1606, ...HALE(4, 24)]], rita: [[0, 968, 968], [1682, ...HALE(-26, 18)]], marge: [[0, 1262, 330], [1688, ...HALE(-6, 48)]], dale: [[0, 560, 905], [1518, 282, 540], [1546, 560, 905], [1690, ...HALE(-46, -6)]],
    coach: [[0, 470, 1392], [1693, ...HALE(-24, -22)]], bex: [[0, 1030, 905], [1450, 1020, 632], [1462, 1030, 905], [1696, ...HALE(2, -28)]], kev: [[0, 780, 1016], [1698, ...HALE(-32, 46)]], ash: [[0, 1105, 990], [1701, ...HALE(-56, 24)]],
    tyler: [[0, 690, 1088], [1704, ...HALE(-68, -26)]], lowe: [[0, 640, 1290], [1707, ...HALE(-80, 6)]], priya: [[0, 655, 1210]], richard: [[1692, ...HALE(12, -54)]], kim: [[0, 850, 1172], [1514, 282, 516], [1552, 850, 1172]],
  };

  /* ---------- images ---------- */
  W.img = {
    ns_full: { s: 'nightSwim', title: 'Night Swim, press file (full resolution)', lab: 1,
      exif: { Taken: 'Aug 2, 2015 · 1:12:44 AM', Camera: 'FUJIFILM X-T10', Lens: 'XF18mm F2', Exposure: '30 s · f/8 · ISO 200', GPS: '44.3197 N, 71.5445 W', Artist: 'J. Hale', Copyright: '© Juniper Hale', Software: 'Northlight Press Export 2.1' },
      infoClues: ['t0112', 'aug2', 'juni'],
      hot: [
        { id: 'trail', x: 40, y: 293, r: 34, exp: 2, zoom: 1, label: 'Headlights, smeared by the exposure.' },
        { id: 'truck', x: 190, y: 252, r: 42, exp: 2, zoom: 2, label: 'VOSS DEV. 17.', clues: ['truck17'] },
        { id: 'plate', x: 235, y: 278, r: 13, exp: 2.5, zoom: 4, label: 'WH 4417.', clues: ['wh4417'], ev: 'ev_plate' },
        { id: 'figure', x: 322, y: 280, r: 22, exp: 2, zoom: 2, label: 'Somebody. Standing very still.' },
        { id: 'bike', x: 349, y: 293, r: 15, exp: 3, zoom: 4, label: 'A wheel.', ev: 'ev_wheel', hush: 1 },
        { id: 'sign', x: 93, y: 244, r: 24, exp: 2, zoom: 2, label: 'QUARRY RD.', clues: ['quarryroad'] },
      ] },
    ns_web: { s: 'nightSwimWeb', title: 'Night Swim (web copy)', lab: 1, lowres: 1, exif: { Note: 'Web copy · 1080 px · metadata stripped' } },
    gz_wide: { s: 'festWide', title: 'Festival Green, 9:15 PM', cap: 'Festival Green, 9:15 PM', exif: { Taken: 'Oct 14, 2016 · 9:15:02 PM', Camera: 'NIKON D750', Artist: 'M. Osei / Wren Hollow Gazette' } },
    gz_cider: { s: 'ciderTent', title: 'Cider tent, 10:44 PM', cap: 'Cider tent, 10:44 PM', lab: 1, clues: ['t1044', 'cider'],
      exif: { Taken: 'Oct 14, 2016 · 10:44:10 PM', Camera: 'NIKON D750', Artist: 'M. Osei / Wren Hollow Gazette' },
      hot: [{ id: 'pair', x: 805, y: 345, r: 55, zoom: 2, label: 'Yellow raincoat. Red scarf.', clues: ['juni', 'priya', 'cider'], ev: 'ev_cider', small: 'Someone in yellow, way in the back. Too small to be sure. Zoom in.' }] },
    gz_stage: { s: 'stage', title: 'Lantern judging on the main stage, 11:31 PM', cap: 'Lantern judging on the main stage, 11:31 PM', lab: 1, clues: ['t1131', 'stage'],
      exif: { Taken: 'Oct 14, 2016 · 11:31:05 PM', Camera: 'NIKON D750', Artist: 'M. Osei / Wren Hollow Gazette' },
      hot: [{ id: 'lowe', x: 500, y: 270, r: 80, zoom: 1, label: 'Gray scarf. That’s Mr. Lowe.', clues: ['lowe', 'stage', 't1131'], ev: 'ev_stage' }] },
    gz_release: { s: 'release', title: 'Release from the shore, 11:40 PM', cap: 'Release from the shore, 11:40 PM', exif: { Taken: 'Oct 14, 2016 · 11:40:30 PM', Camera: 'NIKON D750', Artist: 'M. Osei / Wren Hollow Gazette' } },
    eli_dock: { s: 'eliDock', title: 'elimarsh, deleted post, 11:46 PM', lab: 1, infoClues: ['t1158', 'cutters'],
      exif: { Taken: 'Oct 14, 2016 · 11:46:02 PM', Camera: 'Nexus 5X', GPS: '44.3192 N, 71.5429 W', Place: 'Lake Ashby, about 150 m off Cutter’s Point' },
      hot: [
        { id: 'e_coat', x: 471, y: 284, r: 36, exp: 2, zoom: 2, label: 'A yellow raincoat.', clues: ['raincoat'] },
        { id: 'e_man', x: 566, y: 262, r: 34, exp: 2, zoom: 2, label: 'A work vest. FOREMAN.', clues: ['site'] },
        { id: 'e_truck', x: 760, y: 272, r: 66, exp: 2, zoom: 1.5, label: 'VOSS DEV. 17.', clues: ['truck17'] },
      ] },
    nj_bow: { s: 'boatBow', title: 'nightjar, profile photo', lab: 1, exif: { Note: 'Metadata stripped' },
      hot: [{ id: 'reg', x: 350, y: 520, r: 110, zoom: 1.5, label: 'WH 2291.', clues: ['wh2291'], small: 'There are letters on the hull. Zoom in.' }] },
    truck17: { s: 'truck17', title: 'hank.dorsey, Aug 3, 2015', lab: 1, exif: { Taken: 'Aug 3, 2015 · 4:31:10 PM', Camera: 'iPhone 6', Place: 'Marlow Auto Body, Marlow' },
      hot: [{ id: 'p17', x: 718, y: 436, r: 90, zoom: 1.5, label: 'WH 4417. The grille is newer than the truck.', clues: ['wh4417', 'truck17'] }] },
    caleb_party: { s: 'calebParty', title: 'calebvoss, 12:52 AM, Aug 2, 2015', lab: 1, exif: { Taken: 'Aug 2, 2015 · 12:49:40 AM', Camera: 'iPhone 6', Place: 'Shore Rd, Wren Hollow' },
      hot: [{ id: 'cp17', x: 740, y: 470, r: 120, zoom: 1.5, label: 'VOSS DEV. 17.', clues: ['truck17', 'lakehouse'] }, { id: 'keys', x: 95, y: 290, r: 120, zoom: 1, label: 'A hand. Truck keys.', clues: ['caleb'] }] },
    n_luna: { s: 'laundromat', title: 'ninth.hours, Luna moth, 11:50 PM', lab: 1, clues: ['laundromat', 'halcott'], exif: { Taken: 'Oct 14, 2017 · 11:50:12 PM', Camera: 'FUJIFILM X100T', Place: 'Lucky Star Laundromat, 9th Ave, Halcott' } },
    ns_crop: { s: 'nsCrop', title: 'specimen: corner, +3 stops', ev: 'ev_plate', clues: ['truck17', 'wh4417', 'quarryroad'] },
    ju_come: { title: 'me and my elbow', exif: { Taken: 'Oct 25, 2015 · 2:14:08 PM', Camera: 'iPhone 6', Place: 'Ashby Notch' }, view: [['think', 'Priya took this one. Juni had hold of my sleeve so I couldn’t turn around and go back to the car.']] },
    ju_smile: { title: 'juni, hates this one', exif: { Taken: 'Oct 25, 2015 · 3:02:51 PM', Camera: 'iPhone 6', Place: 'Ashby Notch' }, view: [['think', 'She said it made her look like somebody’s realtor. I kept it anyway.']] },
    ju_arms: { title: 'echo', exif: { Taken: 'Oct 25, 2015 · 2:40:19 PM', Camera: 'iPhone 6', Place: 'Ashby Notch' }, view: [['think', 'She yelled my name off that rock for ten minutes to see if it would come back.']] },
    ju_yell: { title: 'priya.nk, June 9, 2017' }, ju_cup: { title: 'dianehale, Nov 24, 2016' }, ju_tree: { title: 'bex.atwood, Jan 18, 2017' }, ju_coat: { title: 'juniper.hale, Oct 18, 2015' }, ju_back: { title: 'juniper.hale, Nov 8, 2015' }, ju_sky: { title: 'from Juni' },
    momBed: { title: 'from Mom', ev: 'ev_bed', hush: 1, exif: { Taken: 'Oct 15, 2017 · 3:34:09 AM', Camera: 'iPhone 6s, back camera', Flash: 'Off', Place: '27 Birch Ln, Wren Hollow' } },
    ladyBike: { title: 'marge.pelletier, Jul 30, 2015' }, nsWheel: { title: 'Night Swim, corner' },
    'doc:missingJuni': { title: 'juni_missing_FINAL.pdf', hush: 'info', infoEv: 'ev_poster', exif: { File: 'juni_missing_FINAL.pdf', Pages: '1', Author: 'Hollow Bakehouse', Created: 'Oct 14, 2016 · 6:20 PM', Modified: 'Oct 15, 2016 · 8:02 AM' } },
    'doc:missingSam': { title: 'sam_missing_FINAL.pdf', hush: 'info', exif: { File: 'sam_missing_FINAL.pdf', Pages: '1', Author: 'Hollow Bakehouse', Created: 'Oct 14, 2017 · 9:05 PM', Printed: 'Oct 15, 2017 · 4:36 AM, on this computer' } },
    'doc:missingTomas': { title: 'tomas.jpg', exif: { File: 'tomas.jpg', Author: 'Lucia Reyes', Created: 'Aug 3, 2015 · 11:48 PM' } },
    'doc:workorder': { title: 'specimen: Voss work order 2219', ev: 'ev_workorder', clues: ['workorder', 'richard', 'truck17', 'wh4417'] },
    'doc:threat': { title: 'specimen: user_8812, Oct 3, 2016', ev: 'ev_threat', clues: ['user8812'] },
    'doc:tomastext': { title: 'Tomas’s last text', ev: 'ev_tomas_text', clues: ['t0104', 'tomas', 'quarryroad'] },
    'doc:letter': { title: 'specimen: draft to Mara Quinn', ev: 'ev_letter', clues: ['quinn', 'sdcard'] },
    'doc:noteS': { title: 'For S.', view: [['set', 'note_read']] },
    'doc:pour': { title: 'Lakeshore Pines, Phase Two', ev: 'ev_pour', clues: ['quarry', 'pour'] },
  };

  /* ---------- specimen box (locked album on mothhours) ---------- */
  W.album = [
    { img: 'ns_crop', cap: 'corner, +3 stops' },
    { img: 'doc:workorder', cap: 'from C., aug 2016' },
    { img: 'doc:threat', cap: 'oct 3. saved before it vanished.' },
    { img: 'doc:tomastext', cap: 'from L.' },
    { img: 'doc:letter', cap: 'draft. send on the 15th.' },
    { img: 'doc:noteS', cap: 'for S.', lock: 'solved:d_alive', lockMsg: 'Locked: “Open this when you know where I am.”' },
  ];

  /* ---------- message threads ----------
     msgs: [from, text, time, extra]  from 'me' = the account owner.  extra: {img} | {unsent:1} */
  W.threads = {
    s_mom: { acct: 'sam', with: 'diane', msgs: [['diane', 'The memorial is on Lantern Night. Please come home, Sam.', '2017-09-30 19:00'], ['me', 'I can’t, Mom. I’m sorry. I’ll call.', '2017-10-01 22:14']] },
    s_juni: { acct: 'sam', with: 'juni', think: '“sam pick up.” One minute before she called. I was right there. I watched it ring.',
      msgs: [['juni', '', '2015-10-25 21:10', { img: 'ju_come' }], ['juni', 'priya sent me this. it’s my favorite picture of us', '2015-10-25 21:10'], ['me', 'that’s my elbow', '2015-10-25 21:14'], ['juni', 'it’s your best side', '2015-10-25 21:14'], ['juni', 'do you think rooms remember sounds', '2016-03-02 01:51'], ['juni', 'like if you were quiet enough could you hear who was in there before', '2016-03-02 01:52'], ['me', 'go to bed juni', '2016-03-02 01:58'], ['juni', 'that’s not a no', '2016-03-02 01:58'], ['me', 'happy birthday. 19. disgusting.', '2016-06-09 09:00'], ['juni', 'Sammy. It’s my birthday, and you’re at work. So I’m singing it to myself. Happy birthday to me, happy birth… okay, no. That’s all you get. Call me back. Or don’t! I know where you live.', '2016-06-09 23:47', { voice: 'v_jn' }], ['juni', 'you make sounds for a LIVING and you never send me one', '2016-06-09 23:49'], ['juni', 'your window boxes are the only living things in halcott', '2016-08-16 10:00'], ['me', 'rude. accurate.', '2016-08-16 10:20'], ['juni', 'can i come stay with you for a bit? things are weird here. not caleb weird. other weird.', '2016-08-20 22:40'], ['me', 'always. after the 15th? deadline hell. love you', '2016-08-21 09:02'], ['juni', 'ok', '2016-08-21 09:30'], ['juni', 'sam pick up', '2016-10-14 23:47']] },

    t_priya: { acct: 'juni', with: 'priya', clues: ['kiss', 'priya'],
      msgs: [['priya', 'are you coming to fold lanterns at gwen’s tomorrow', '2016-10-11 17:02'], ['me', 'obviously', '2016-10-11 17:10'], ['priya', 'ok good bc i’m not doing it alone with bex again', '2016-10-11 17:11'], ['me', 'i saw you.', '2016-10-14 22:38'], ['priya', 'juni', '2016-10-14 22:39'], ['priya', 'it was one kiss. he kissed me. i didn’t stop him, i know, but', '2016-10-14 22:40'], ['me', 'you knew everything that was going on with him. EVERYTHING. and you still', '2016-10-14 22:41'], ['priya', 'can we talk. where are you', '2016-10-14 22:46'], ['me', 'don’t.', '2016-10-14 22:52'], ['priya', 'please answer', '2016-10-14 23:58'], ['priya', 'juni please. i’m sorry. i’m still at the tent', '2016-10-15 00:30'], ['priya', 'juni they found your phone', '2016-10-15 08:14'], ['priya', 'please', '2016-10-15 08:15'], ['priya', 'whoever has her account. i swear to god. LOG OUT.', '2017-10-14 23:40']] },
    t_caleb: { acct: 'juni', with: 'caleb', clues: ['caleb', 'cutters'],
      msgs: [['caleb', 'i can’t do this anymore. please stop asking me about that night.', '2016-09-06 01:12'], ['me', 'which night, caleb? say it.', '2016-09-06 01:13'], ['caleb', 'i’m not doing this over text', '2016-09-06 01:15'], ['me', 'you’re not doing it at all. that’s the problem.', '2016-09-06 01:16'], ['caleb', 'we’re done. i’m sorry. i mean it. i’m sorry about all of it.', '2016-09-06 01:30'], ['me', 'i’m at the dock. i’m giving it to the reporter tomorrow. last chance to come with me.', '2016-10-14 23:12'], ['caleb', 'don’t. please. go home.', '2016-10-14 23:14'], ['caleb', 'juni?', '2016-10-14 23:51'], ['caleb', 'who is this', '2017-10-14 23:53'], ['caleb', 'juni if this is you please', '2017-10-14 23:55']] },
    t_lowe: { acct: 'juni', with: 'lowe', clues: ['lowe', 'nightswim', 'northlight', 'richard', 'boathouse'],
      msgs: [['me', 'the northlight prize?? night swim is MY photo. you entered it under your name.', '2016-03-09 22:10'], ['lowe', 'Juni, let me explain. Entries needed a teacher sponsor and it became complicated very quickly.', '2016-03-09 22:31'], ['me', 'it’s not complicated. it’s mine.', '2016-03-09 22:32'], ['lowe', 'I will make this right. Please don’t post anything yet. Think about what it would do to the club.', '2016-03-09 22:40'], ['lowe', 'Richard Voss wants to buy the print for the Lakeshore lobby. $4,000. You should have all of it.', '2016-04-02 11:02'], ['me', 'no.', '2016-04-02 11:30'], ['lowe', 'He’s now asking for the original file. Full resolution. I told him the truth, that it’s yours. I’m sorry.', '2016-04-20 19:14'], ['me', 'why does a developer want the original file of a lake photo', '2016-04-20 19:20'], ['me', 'adrian. why.', '2016-04-20 20:02'], ['lowe', 'I’m at the boathouse. Come out here and let’s talk about the prize like adults.', '2016-10-14 23:05'], ['lowe', 'Juni? No. Whoever this is, that post was cruel.', '2017-10-14 23:55']] },
    t_mom: { acct: 'juni', with: 'diane', sec: 's_goodnight', think: 'She’s been saying goodnight to her every night for a year. To this account. To me, now.',
      msgs: [['diane', 'You are NOT moving to Halcott on a whim, Juniper.', '2016-10-07 21:02'], ['me', 'it’s not a whim mom', '2016-10-07 21:05'], ['diane', 'Then tell me what it is.', '2016-10-07 21:05'], ['me', 'i can’t yet. soon. i promise.', '2016-10-07 21:20'], ['diane', 'Wear your warm coat tonight. It’s going to be cold on the water.', '2016-10-14 18:02'], ['me', 'yes mother', '2016-10-14 18:30'], ['diane', 'Baby please come home.', '2016-10-15 10:12'], ['diane', 'They’re still looking. I’m still looking.', '2016-10-17 23:40'], ['diane', 'Goodnight, Juni.', '2016-10-20 23:58'], ['diane', 'Goodnight, baby.', '2016-11-01 23:50'], ['diane', 'They closed it today. I don’t care what they say. Goodnight, baby.', '2016-11-20 23:45'], ['diane', 'Your stocking is up. I couldn’t not.', '2016-12-24 23:10'], ['diane', 'Goodnight, baby.', '2017-01-11 23:30'], ['diane', 'Sam won’t come home for the memorial. I don’t blame Sam. I don’t blame anybody but me. Goodnight.', '2017-03-14 23:20'], ['diane', 'Goodnight, baby.', '2017-04-30 23:55'], ['diane', 'Your birthday. Twenty. Goodnight, my girl.', '2017-06-09 23:59'], ['diane', 'Goodnight, baby.', '2017-08-18 23:44'], ['diane', 'Tomorrow is a year. Goodnight, baby.', '2017-10-13 23:58'], ['diane', 'Whoever you are, give her back.', '2017-10-14 23:37']] },
    t_8812: { acct: 'juni', with: 'user8812', think: 'October 3rd.',
      msgs: [['user8812', '', '2016-10-03 02:14', { unsent: 1 }], ['user8812', '', '2016-10-03 02:14', { unsent: 1 }]] },
    t_terri: { acct: 'juni', with: 'terri', msgs: [['terri', 'Hi!! If this is Juni or someone close to her, I host a true crime account with 40k followers. I’d love to give you a platform. DM me!', '2017-10-14 23:46']] },
    t_bex: { acct: 'juni', with: 'bex', msgs: [['bex', 'lantern folding at gwen’s at 4!!', '2016-10-12 12:00'], ['me', 'i’ll bring the good tape', '2016-10-12 12:05'], ['bex', 'you ARE the good tape', '2016-10-12 12:06']] },
    t_lucia: { acct: 'moth', with: 'lucia',
      msgs: [['me', 'hi lucia. you don’t know me. i think i have a photo from the night your brother disappeared.', '2016-06-03 01:20'], ['lucia', 'Who is this. If this is some kind of joke I swear to god', '2016-06-03 07:45'], ['me', 'it isn’t. i’m sending it. look at the far shore, top left. turn your brightness all the way up.', '2016-06-03 07:50'], ['me', '', '2016-06-03 07:50', { img: 'ns_web' }], ['lucia', 'I don’t see anything. It’s just dark.', '2016-06-03 08:10'], ['me', 'you will. i’m getting the original off my card. the corners are where the story is.', '2016-06-03 08:12'], ['lucia', 'If anything happens to you, who has all of this?', '2016-09-21 22:40'], ['me', 'sam. sam finishes things.', '2016-09-21 22:52'], ['me', 'ok. tomorrow then.', '2016-10-13 23:59']] },
    t_nightjar: { acct: 'juni', with: 'nightjar', msgs: [], live: 1 },
    t_safety: { acct: 'juni', with: 'safety', msgs: [], live: 1 },
    t_ninth: { acct: 'juni', with: 'ninth', msgs: [], live: 1 },
    s_ninth: { acct: 'sam', with: 'ninth', msgs: [], live: 1 },
    s_caleb: { acct: 'sam', with: 'caleb', msgs: [], live: 1 },
    s_gwen: { acct: 'sam', with: 'gwen', msgs: [['gwen', 'Thinking of you today, honey. Your mother is in good hands.', '2017-06-09 09:12'], ['gwen', 'I put your name on the memorial list, in case you change your mind. ❤️', '2017-10-02 08:30']] },
    c_rita: { acct: 'sam', with: 'rita', msgs: [], live: 1 },
    c_marge: { acct: 'sam', with: 'marge', msgs: [], live: 1 },
    c_dale: { acct: 'sam', with: 'dale', msgs: [], live: 1 },
    c_coach: { acct: 'sam', with: 'coach', msgs: [], live: 1 },
    c_kev: { acct: 'sam', with: 'kev', msgs: [], live: 1 },
    c_ash: { acct: 'sam', with: 'ash', msgs: [], live: 1 },
    c_tyler: { acct: 'sam', with: 'tyler', msgs: [], live: 1 },
    c_bex: { acct: 'sam', with: 'bex', msgs: [], live: 1 },
    c_lowe: { acct: 'sam', with: 'lowe', msgs: [], live: 1 },
    c_town: { acct: 'sam', with: 'town', msgs: [], live: 1 },
    c_priya: { acct: 'sam', with: 'priya', msgs: [], live: 1 },
  };

  /* ---------- mail (Sam's) ---------- */
  W.mail = {
    m_ship: { pre: 1, read: 1, junk: 1, bold: 1, from: 'ShipQuick', addr: 'no-reply@shipquick.example', sub: 'Your package has been delayed', t: '2017-10-14 15:02', body: 'Good news! Your package is on its way.\n\nBad news: it is now expected Monday, October 16 by 8 PM.\n\nItem: XLR cable, 25 ft (2 pack)' },
    m_dent: { pre: 1, read: 1, junk: 1, bold: 1, from: 'Halcott Family Dental', addr: 'frontdesk@halcottfamilydental.example', sub: 'Sam, you are OVERDUE for a cleaning', t: '2017-10-14 09:00', body: 'Hi Sam,\n\nOur records show it has been 26 months since your last visit. We miss your smile!\n\nReply C to confirm an appointment.' },
    m_bank: { pre: 1, read: 1, junk: 1, from: 'Halcott Credit Union', addr: 'alerts@halcottcu.example', sub: 'Your statement is ready', t: '2017-10-13 06:11', body: 'Your September statement for account ending in 0419 is available in Online Banking.\n\nPlease do not reply to this message.' },
    m_sale: { pre: 1, read: 1, junk: 1, bold: 1, from: 'GearBarn Audio', addr: 'deals@gearbarn.example', sub: 'Sam, you left something in your cart 👀', t: '2017-10-11 12:30', body: 'Still thinking about it?\n\nField recorder windscreen (fuzzy, large). Only 3 left at this price.\n\nUse code FUZZY10 for 10% off.' },
    m_lib: { pre: 1, read: 1, junk: 1, from: 'Halcott Public Library', addr: 'circulation@halcottlibrary.example', sub: 'Courtesy notice: 1 item due soon', t: '2017-10-09 07:00', body: 'The following item is due October 16:\n\nMoths of the Northeast (field guide)\n\nYou have renewed this item 9 times.' },
    m_ada2: { pre: 1, read: 1, junk: 1, star: 1, from: 'Ada Mensah', addr: 'ada@longshadowfilms.com', sub: 'Re: Re: Re: invoice', t: '2017-10-08 18:44', body: 'sent!! sorry sorry sorry\n\nSent from my phone' },
    m_strata: { pre: 1, read: 1, junk: 1, from: 'Delancey Street Properties', addr: 'office@delanceyprops.com', sub: 'Laundry room OUT OF ORDER until further notice', t: '2017-10-06 16:10', body: 'Residents of 418 Delancey Street,\n\nBoth machines in the basement are out of order. The nearest alternative is the Lucky Star on 9th Ave (open 24 hrs).\n\nWe apologize for the inconvenience.\nBuilding Management' },
    m_vm: { pre: 1, from: 'Halcott Mobile', addr: 'voicemail@halcottmobile.com', sub: 'New voicemail from Juni (0:46)', t: '2016-10-14 23:49', kind: 'vm', clues: ['t1148'] },
    m_mom2: { from: 'Mom', addr: 'diane.hale@wrenmail.com', sub: 'can’t sleep', t: '2017-10-15 04:55', body: 'Sam,\n\nIt’s your mother, writing you an email like an old lady. I went to bed at ten and woke up just now and I can’t tell you why. There’s one of Gwen’s cups on my nightstand. She must have let herself in.\n\nMy Glasshouse hasn’t let me in since I said goodnight to her on Friday. It says somebody changed my password. Tyler says he’ll look at it Monday. So if you wrote to me on there, sweetheart, I haven’t seen it.\n\nThere are a lot of cars out front. I can hear somebody in the kitchen. I should go down and be polite.\n\nI left the porch light on.\n\nGoodnight, baby.\nMom' },
    m_studio: { pre: 1, read: 1, from: 'Ada Mensah', addr: 'ada@longshadowfilms.com', sub: 'Reel 3 notes. Can you pull the rain?', t: '2017-10-14 17:40', body: 'Sam,\n\nReel 3 is close. Two notes:\n\n1. The lake scene needs less water. I know. Trust me. Right now it sounds like the lake is about to talk.\n\n2. The phone ring at 14:02 is too long. Cut it at two rings. Nobody waits three.\n\nNo rush, tomorrow’s fine. I know what tonight is. Go home.\n\nAda' },
    m_mom: { pre: 1, read: 1, from: 'Mom', addr: 'diane.hale@wrenmail.com', sub: 'the memorial', t: '2017-09-28 20:14', body: 'Sam,\n\nThe town is doing a memorial on Lantern Night. Gwen is organizing it. I know you hate these things. I know you hate this town a little.\n\nPlease come home anyway. I’m not angry. I just don’t want to light hers alone.\n\nMom' },
    m_land: { pre: 1, read: 1, from: 'Delancey Street Properties', addr: 'office@delanceyprops.com', sub: 'Reminder: exterior window boxes', t: '2017-10-02 10:00', body: 'Residents of 418 Delancey Street,\n\nPlease secure or remove all exterior window boxes before November 1st. Several boxes on the 4th floor appear to be unplanted.\n\nThank you,\nBuilding Management' },
    m_rent: { pre: 1, read: 1, junk: 1, from: 'Delancey Street Properties', addr: 'office@delanceyprops.com', sub: 'Payment received. Thank you!', t: '2017-10-01 09:00', body: 'Hi Sam,\n\nWe received your October payment.\n\nRent, 4B: $1,150.00\nPaid by you: $700.00\nCourtesy credit (WHF): $450.00\nBalance due: $0.00\n\nThank you for being a great neighbor.\nBuilding Management' },
    m_digest: { pre: 1, read: 1, from: 'Glasshouse', addr: 'digest@glasshouse.app', sub: 'Your week on Glasshouse', t: '2017-10-12 08:00', body: 'You have 2 new neighbors.\n\nMemories: one year ago, juniper.hale posted “lantern girls.”\n\nSee what your neighbors are sharing →' },
    m_reset: { from: 'Glasshouse', addr: 'security@glasshouse.app', sub: 'Reset the password for juniper.hale', t: '2017-10-14 23:51', clues: ['laundromat', 'halcott'],
      body: 'Someone asked to reset the password for the Glasshouse account juniper.hale.\n\nYou’re getting this email because this address is the account’s recovery contact.\n\nRequested from: Lucky Star Laundromat (public Wi-Fi) · 9th Ave, Halcott\nTime: 11:51 PM\n\nIf this was you, reset the password below. If not, you can ignore this email.',
      btn: { label: 'Reset password', act: [['open', 'gh', 'reset']] } },
    m_threat: { from: 'Phone Link', addr: 'recordings@phone-link-player.example', sub: 'Your call was recorded: No Caller ID (0:16)', t: '2017-10-15 01:36', kind: 'rec', clip: 'v_threat', lines: ['“You’re up late, Sam.”', '“You should get some sleep.”', '“Your mother still leaves that porch light on.”', '“I drive past it every night.”', '[radio]'] },
    m_code1: { from: 'Glasshouse', addr: 'security@glasshouse.app', sub: 'Your security code: 731 406', t: '2017-10-15 01:31', body: 'Use this code to confirm signing a device out of juniper.hale:\n\n731 406\n\nThe code expires in 10 minutes.' },
    m_code2: { from: 'Glasshouse', addr: 'security@glasshouse.app', sub: 'Your login code', t: '2017-10-15 04:52', body: 'Someone is trying to sign in to juniper.hale.\n\nYour login code is 482 913\n\nGlasshouse will never ask you for this code. Not by message, not by email, not by phone. If someone asks, it isn’t us.' },
  };

  /* ---------- Driftback (web archive) ---------- */
  W.drift = [
    { id: 'dr_north', url: 'northlightprize.org/2016/winners', title: 'The Northlight Prize · 2016 Winners', keys: ['northlight', 'northlightprize', 'night swim', 'nightswim', 'prize', 'adrian lowe', 'lowe'], caps: ['2016-03-15 09:12', '2016-06-01 13:40'], kind: 'north' },
    { id: 'dr_caleb', url: 'glasshouse.app/calebvoss', title: 'Caleb Voss (@calebvoss) · Glasshouse', keys: ['calebvoss', 'caleb', 'caleb voss'], caps: ['2015-08-02 00:52', '2015-08-02 01:41', '2016-10-21 08:00'], kind: 'caleb' },
    { id: 'dr_eli', url: 'glasshouse.app/elimarsh', title: 'Eli Marsh (@elimarsh) · Glasshouse', keys: ['elimarsh', 'eli', 'eli marsh'], caps: ['2016-10-15 00:01', '2017-01-03 12:00'], kind: 'eli' },
    { id: 'dr_marina', url: 'wrenhollowmarina.com/slips', title: 'Wren Hollow Marina · Slip holders 2016', keys: ['marina', 'wren hollow marina', 'wrenhollowmarina', 'slip', 'slips', 'wh 2291', 'wh2291', '2291', 'halfmoon', 'boat', 'registration'], caps: ['2016-09-01 12:00'], kind: 'marina' },
    { id: 'dr_group', url: 'glasshouse.app/groups/bring-juni-home', title: 'Bring Juni Home · Glasshouse group', keys: ['bring juni home', 'bringjunihome', 'group', 'search party', 'gwen marsh'], caps: ['2016-10-18 21:30'], kind: 'group' },
    { id: 'dr_pines', url: 'lakeshorepines.com/phase-two', title: 'Lakeshore Pines · Phase Two', keys: ['lakeshore', 'lakeshore pines', 'lakeshorepines', 'pines', 'quarry', 'ashby quarry', 'phase two', 'spa', 'pour'], caps: ['2017-09-20 10:00'], kind: 'pines' },
    { id: 'dr_voss', url: 'vossdevelopment.com/fleet', title: 'Voss Development · Our fleet', keys: ['voss', 'voss development', 'vossdevelopment', 'richard voss', 'truck', 'truck 17', 'fleet', 'wh 4417', 'wh4417', '4417'], caps: ['2015-07-10 09:00'], kind: 'voss' },
    { id: 'dr_marlow', url: 'marlowautobody.com/deer-wall', title: 'Marlow Auto Body · The Deer Wall', keys: ['marlow', 'marlow auto', 'marlow auto body', 'auto body', 'body shop', 'deer', 'deer wall', '2219'], caps: ['2016-11-02 12:00'], kind: 'marlow' },
    { id: 'dr_page9', url: 'wrenhollowgazette.com/archive/page-nine', title: 'Wren Hollow Gazette · Archive, page 9 briefs', keys: ['gazette', 'wren hollow gazette', 'wrenhollowgazette', 'page 9', 'page nine', 'archive', 'briefs', 'left the area', 'resigned', 'denise', 'denise fournier', 'fournier', 'kessler', 'tillman', 'corinne bell'], caps: ['2017-03-01 09:00'], kind: 'page9' },
    { id: 'dr_fund', url: 'wrenhollowfund.org/annual-report', title: 'The Wren Hollow Fund · Annual report', keys: ['wren hollow fund', 'wrenhollowfund', 'fund', 'whf', 'takes care of its own', 'our own', 'courtesy credit'], caps: ['2017-01-20 10:00'], kind: 'fund' },
    { id: 'dr_ledger', url: 'halcottledger.com/staff/mara-quinn', title: 'Mara Quinn · The Halcott Ledger', keys: ['mara quinn', 'quinn', 'halcott ledger', 'ledger', 'reporter', 'journalist'], caps: ['2017-02-11 08:00'], kind: 'ledger' },
    { id: 'dr_moth', url: 'glasshouse.app/mothhours', title: 'mothhours · Glasshouse', keys: ['mothhours', 'moth hours', 'moth', 'moths'], caps: [], kind: 'private' },
    { id: 'dr_juni', url: 'glasshouse.app/juniper.hale', title: 'Juni Hale (@juniper.hale) · Glasshouse', keys: ['juniper.hale', 'juni', 'juniper', 'juni hale', 'juniper hale'], caps: ['2016-10-13 21:00'], kind: 'juni' },
    { id: 'dr_8812', url: 'glasshouse.app/user_8812', title: 'user_8812', keys: ['user_8812', 'user8812', '8812'], caps: [], kind: 'gone' },
    { id: 'dr_tomas', url: 'glasshouse.app/tomas.reyes', title: 'Tomas Reyes (@tomas.reyes) · Glasshouse', keys: ['tomas', 'tomas reyes', 'tomas.reyes', 'reyes'], caps: ['2015-08-01 20:00'], kind: 'tomas' },
  ];

  /* ---------- map ---------- */
  W.places = [
    { id: 'cutters', n: 'Cutter’s Point dock', a: 'Cutter’s Point Rd', ll: [44.3197, -71.5445], x: 1012, y: 615, k: 'dock', lo: 0, cat: 'Public dock', img: 'dockFog', st: 4.6, rn: 38, rv: [["Kevin Pratt", 5, "good smallmouth off the end. bring a light, its dark as hell out here"], ["Patty Lemire", 4, "People leave flowers. Please take your trash with you."]], d: 'A public dock on the west shore. Where Juni’s phone was found.', clue: 'cutters' },
    { id: 'boathouse', n: 'The old boathouse', a: '40 Shore Rd', ll: [44.3279, -71.5368], x: 1248, y: 262, k: 'dock', lo: 0.45, cat: 'Boathouse', img: 'boathouseNight', st: 3.1, rn: 9, rv: [["Bex Atwood", 3, "smells like 1994"]], d: 'Disused since the 90s. Everybody’s first everything.', clue: 'boathouse' },
    { id: 'green', n: 'Festival Green', a: 'Main St', ll: [44.3073, -71.5477], x: 915, y: 1150, k: 'park', lo: 0.5, cat: 'Park', img: 'festWide', st: 4.8, rn: 112, rv: [["Marge Pelletier", 5, "Lovely gazebo. Too many geese"], ["Juni Hale", 5, "come at 5 am when it’s just you and the geese"]], d: 'Where the lantern stalls and the stage go up every October 14.', clue: 'green' },
    { id: 'marina', n: 'Wren Hollow Marina', a: '2 Harbor Way', ll: [44.3084, -71.5492], x: 868, y: 1106, k: 'dock', lo: 0.6, cat: 'Marina', img: 'halfmoon', st: 4.3, rn: 27, rv: [["Kevin Pratt", 4, "slip 9 represent"], ["Dale Cusack", 3, "Ice machine broke AGAIN"]], d: 'Forty slips. Most boats are out of the water by November.', clue: 'marina' },
    { id: 'quarryroad', n: 'Quarry Road', a: 'Quarry Rd', ll: [44.3291, -71.5296], x: 1470, y: 212, k: 'road', lo: 0.8, cat: 'Road', img: 'emptyRoad', d: 'Runs along the north shore to the old quarry. No sidewalk. One streetlight.', clue: 'quarryroad' },
    { id: 'quarry', n: 'Ashby Quarry', a: 'end of Quarry Rd', ll: [44.3312, -71.5240], x: 1640, y: 122, k: 'pit', lo: 0.05, cat: 'Quarry · Permanently closed', img: 'quarryFence', st: 2.0, rn: 6, rv: [["Tyler Brandt", 2, "do NOT swim here. straight down for 80 feet and nobody has ever fished anything out of it"]], d: 'Closed since 1988. Flooded. About eighty feet deep.', clue: 'quarry' },
    { id: 'site', n: 'Lakeshore Pines site office', a: '1 Quarry Rd', ll: [44.3294, -71.5318], x: 1402, y: 196, k: 'work', lo: 0.55, cat: 'Construction company', img: 'siteOffice', st: 3.4, rn: 11, rv: [["Rita Ouellette", 2, "Trucks at all hours"]], d: 'Voss Development’s construction office for the resort.', clue: 'site' },
    { id: 'sheriffoffice', n: 'Wren Hollow Sheriff’s Office', a: '14 Mill St', ll: [44.3071, -71.5502], x: 838, y: 1160, k: 'law', lo: 0.1, cat: 'Sheriff’s department', img: 'j_gazebo', st: 1.9, rn: 21, rv: [["Marge Pelletier", 2, "Waited 40 minutes. Nobody at the desk."], ["Tyler Brandt", 1, "filed a report about my bike in 2014. still waiting"]], d: 'The county sheriff’s station. The evidence room is in the basement.', clue: 'sheriffoffice' },
    { id: 'bakehouse', n: 'Hollow Bakehouse', a: '3 Main St', ll: [44.3065, -71.5507], x: 824, y: 1188, k: 'food', lo: 0.9, cat: 'Bakery', img: 'paperTable', st: 4.9, rn: 204, rv: [["Juni Hale", 5, "i would commit crimes for the maple one"], ["Bill Duquette", 5, "Get there before 8"]], d: 'Gwen Marsh’s bakery. Lantern folding happens here.' },
    { id: 'hale', n: 'The Hale house', a: '27 Birch Ln', ll: [44.3122, -71.5475], x: 920, y: 938, k: 'home', lo: 0.5, cat: 'Private home', img: 'porchLight', d: 'Mom’s house. The porch light is on.' },
    { id: 'lakehouse', n: 'Voss lake house', a: '90 Shore Rd', ll: [44.3229, -71.5282], x: 1512, y: 478, k: 'home', lo: 0.5, cat: 'Private home', img: 'summerLake', d: 'Richard Voss’s summer house on the east shore.', clue: 'lakehouse' },
    { id: 'school', n: 'Wren Hollow High', a: '12 School St', ll: [44.3005, -71.5636], x: 428, y: 1445, k: 'school', lo: 0.3, cat: 'High school', img: 'j_field', st: 3.6, rn: 44, rv: [["Juni Hale", 4, "one star off for the building. the trail out back is perfect"]], d: 'Where Adrian Lowe teaches photography.' },
    { id: 'route9', n: 'Route 9, mile 22', a: 'Route 9', ll: [44.3218, -71.5687], x: 270, y: 527, k: 'road', lo: 0.4, cat: 'State highway', img: 'route9', d: 'The highway out of town, headed west.', clue: 'route9' },
  ];

  /* ---------- clues (Casebook keywords) ---------- */
  W.clues = {
    juni: ['person', 'Juni Hale'], sam: ['person', 'Sam Hale'], priya: ['person', 'Priya Nandakumar'], caleb: ['person', 'Caleb Voss'], diane: ['person', 'Diane Hale'],
    lowe: ['person', 'Adrian Lowe'], richard: ['person', 'Richard Voss'], hank: ['person', 'Hank Dorsey'], lucia: ['person', 'Lucia Reyes'], tomas: ['person', 'Tomas Reyes'],
    eli: ['person', 'Eli Marsh'], gwen: ['person', 'Gwen Marsh'], kim: ['person', 'Deputy Dana Kim'], abbott: ['person', 'Sheriff Roy Abbott'], quinn: ['person', 'Mara Quinn'],
    ninth: ['person', 'ninth.hours'], user8812: ['person', 'user_8812'], terri: ['person', 'Terri Vance'],
    cutters: ['place', 'Cutter’s Point dock'], green: ['place', 'Festival Green'], cider: ['place', 'the cider tent'], stage: ['place', 'the main stage'], boathouse: ['place', 'the old boathouse'],
    quarryroad: ['place', 'the quarry road'], quarry: ['place', 'Ashby Quarry'], site: ['place', 'the Lakeshore Pines site'], sheriffoffice: ['place', 'the Sheriff’s Office'], marina: ['place', 'Wren Hollow Marina'],
    route9: ['place', 'Route 9'], laundromat: ['place', 'Lucky Star Laundromat'], halcott: ['place', 'Halcott'], lakehouse: ['place', 'the Voss lake house'],
    oct13: ['time', 'October 13, 2016'], oct14: ['time', 'October 14, 2016'], t1044: ['time', '10:44 PM'], t1131: ['time', '11:31 PM'], t1148: ['time', '11:48 PM'], t1158: ['time', '11:46 PM'],
    t0112: ['time', '1:12 AM'], t0104: ['time', '1:04 AM'], aug2: ['time', 'August 2, 2015'],
    kiss: ['thing', 'kissed Caleb'], moths: ['thing', 'the moths'], nightswim: ['thing', 'Night Swim'], northlight: ['thing', 'the Northlight Prize'], truck17: ['thing', 'Truck 17'],
    wh4417: ['thing', 'plate WH 4417'], juniphone: ['thing', 'Juni’s phone'], wh2291: ['thing', 'WH 2291'], workorder: ['thing', 'the work order'], specimens: ['thing', 'the specimen box'],
    alive: ['thing', 'alive'], drowned: ['thing', 'drowned'], deer: ['thing', 'a deer'], sdcard: ['thing', 'the SD card'], raincoat: ['thing', 'the yellow raincoat'], pour: ['thing', 'the concrete pour'], rufus: ['thing', 'Rufus'],
  };

  /* ---------- evidence ---------- */
  W.ev = {
    ev_cider: { t: 'Gazette photo: the cider tent, 10:44 PM', d: 'Juni, in her yellow raincoat, mid-argument with Priya.', img: 'gz_cider' },
    ev_stage: { t: 'Gazette photo: lantern judging, 11:31 PM', d: 'Adrian Lowe on stage, in front of half the town.', img: 'gz_stage' },
    ev_nightswim: { t: 'Night Swim, the original file', d: 'Full resolution, from the Northlight press kit. EXIF: J. Hale · Aug 2, 2015 · 1:12:44 AM · Cutter’s Point.', img: 'ns_full', key: 'photo' },
    ev_plate: { t: 'Truck 17 on the quarry road', d: 'WH 4417, on Quarry Rd at 1:12 AM.', img: 'ns_crop', key: 'photo' },
    ev_deer: { t: 'Hank Dorsey: “deer got her”', d: 'Aug 3, 2015. WH 4417.', img: 'truck17' },
    ev_tomas_text: { t: 'Tomas’s last text', d: '1:04 AM, Aug 2, 2015: “walking back on the quarry rd. phone at 3%.”', img: 'doc:tomastext', key: 'tomas' },
    ev_eli_photo: { t: 'Eli’s deleted photo, 11:46 PM', d: 'Taken from the water off Cutter’s Point.', img: 'eli_dock' },
    ev_voicemail: { t: 'Juni’s voicemail, 11:48 PM', d: '“I’m at Cutter’s. There’s a man here.”', key: 'voice' },
    ev_hankcall: { t: 'The end of the voicemail, low', d: '“Richard. It’s Hank. She went in.”', key: 'voice' },
    ev_radio: { t: 'The end of the voicemail, high', d: '“...lost child at the bandstand. Little girl, four years old, red hat.”', key: 'radio' },
    ev_wheel: { t: 'Night Swim, the dark side of the road', d: 'A wheel.', img: 'nsWheel', key: 'photo' },
    ev_bikead: { t: 'Marketplace: ladies bike, light blue', d: 'Sold Aug 1, 2015.', img: 'ladyBike' },
    ev_bike: { t: 'Caleb, tonight', d: '“you can’t even see the bike in that”', key: 'caleb' },
    ev_poster: { t: 'juni_missing_FINAL.pdf, properties', d: 'Created Oct 14, 2016 at 6:20 PM. Author: Hollow Bakehouse.', img: 'doc:missingJuni', key: 'poster' },
    ev_five: { t: 'Five deer, five briefs', d: '2004, 2008, 2011, 2013, 2015.', key: 'five' },
    ev_fund: { t: 'The Wren Hollow Fund, annual report', d: 'Who got what, and when.', key: 'list' },
    ev_bed: { t: 'Photo from “Mom,” 3:34 AM', d: 'iPhone 6s, back camera.', img: 'momBed', key: 'threat' },
    ev_workorder: { t: 'Voss work order 2219', d: 'Truck 17, Aug 3, 2015: grille, hood, headlight, windshield. “Paid cash. Do not log. — R.V.”', img: 'doc:workorder', key: 'money' },
    ev_threat: { t: 'user_8812’s threat', d: 'Oct 3, 2016: “Leave it in the lake or you go in with it.”', img: 'doc:threat', key: 'threat' },
    ev_letter: { t: 'Juni’s draft to Mara Quinn', d: 'Unsent, Oct 13, 2016.', img: 'doc:letter' },
    ev_caleb_party: { t: 'Caleb, 12:52 AM, Aug 2, 2015', d: 'Deleted post: “who’s driving lol”', img: 'caleb_party' },
    ev_caleb_sorry: { t: 'Caleb, 1:41 AM, Aug 2, 2015', d: 'Deleted after six minutes: “worst night of my life. i’m sorry. i’m so sorry.”', key: 'caleb' },
    ev_caleb_confession: { t: 'Caleb’s confession', d: 'In his own voice.', key: 'caleb' },
    ev_pour: { t: 'The pour', d: 'Moved up to 7:00 AM today. Posted at 11:52 last night.', img: 'doc:pour' },
    ev_scanner: { t: 'Scanner log, 12:58–1:19 AM', d: 'Who was where.' },
  };
})();
