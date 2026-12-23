/* Glasshouse, the story: leads, conversations, triggers, endings.
   Nobody in here explains a clue. People lie, or they hand you something, and that's all. */
(function () {
  const GH = (window.GH = window.GH || {});
  const S = (GH.S = {});

  /* The night in seven parts. How each one opens is in scenes.js. */
  S.chapters = [
    { time: '23:48' },
    { time: '00:05' },
    { time: '00:40' },
    { time: '01:15', start: [['open', 'gh', 'inbox/t_lucia'], ['wait', 1400], ['wipe', 't_lucia'], ['wait', 1100], ['ghost', 't_lucia', 'you shouldnt be in here'], ['wait', 700], ['think', 'I didn’t type that.'], ['wait', 3600], ['think', 'Somebody else is logged in. Right now.']] },
    { time: '02:10' },
    { time: '03:05' },
    { time: '04:30', start: [['wait', 1200], ['dlg', 'juni']] },
  ];

  /* ---------- the yellow note ----------
     One thing to do at a time, in this order. ch is the part of the night it belongs to.
     t says what to do, never what you'll find. hints say where to look, never what it means.
     tie: this one finishes on the wall. Once the prints are up, the note says so, and w is the hint for that part. */
  S.obj = [
    { ch: 0, t: 'Look at the post on Juni’s account', done: ['seen_newpost'], hints: ['It’s at the top of your feed.'] },
    { ch: 0, t: 'Check your email', done: ['reset_done'], hints: ['The one from Glasshouse.'] },
    { ch: 0, t: 'Find out how her account posted', tie: 'd_sched', hints: ['Somebody in the comments has a theory.', 'You’re in her account now. Look through her Settings.'], w: ['The post, and the page it came from.'] },

    { ch: 1, t: 'Message Priya', done: ['priya_lied|priya_done|ev:ev_cider'], hints: ['She was Juni’s best friend. She’s in Juni’s messages.', 'Ask her about the festival.'] },
    { ch: 1, t: 'Find out if anyone saw Juni that night', done: ['ev:ev_cider'], hints: ['People on Glasshouse are arguing about a photo right now.', 'The Wren Hollow Gazette posted a whole gallery.', 'Open the photos and zoom into the crowds.'] },
    { ch: 1, t: 'Go back to Priya', done: ['priya_done'], hints: ['Does what she told you match what you found?', 'There’s a “Show evidence” button in her messages.'] },
    { ch: 1, t: 'Answer the new message', done: ['nj1_done'], hints: ['It’s in Juni’s messages.'] },

    { ch: 2, t: 'Find out what “the moths” means', done: ['moth_login'], hints: ['Try searching Glasshouse for it.', 'There’s a hint under the password. Scroll down Juni’s own page, all the way.'] },
    { ch: 2, t: 'Look through mothhours', done: ['seen:post:m_pin'], hints: ['Start with the pinned post.'] },
    { ch: 2, t: 'Talk to Mr. Lowe', done: ['lowe_end'], hints: ['He’s in Juni’s messages.', 'Check if what he says is true. Somebody took photos all night.', 'Go through the Gazette gallery again, and click on people you recognize.'] },

    { ch: 3, t: 'Find another copy of Night Swim', done: ['got_ns_full'], hints: ['It won a prize. Where would a prize-winning photo end up?', 'Driftback saves old websites. Search for the prize, and try both dates.'] },
    { ch: 3, t: 'Find out why this photo matters', tie: 'd_plate', hints: ['Turn up the exposure, zoom in, and check the dark parts.', 'Click anything that looks like something.', 'If you find a number, see if it shows up anywhere else. Old posts, company websites.'], w: ['The same number is on two of them.'] },
    { ch: 3, t: 'Find out what happened that night', tie: 'd_tomas', hints: ['A woman commented on Juni’s new post, asking what to look at. Visit her page.'], w: ['Compare the times.'] },
    { ch: 3, t: 'Talk to Lucia', done: ['lucia_done'], hints: ['She’s in Juni’s messages, marked “mothhours.”'] },
    { ch: 3, t: 'Get the other person out of Juni’s account', done: ['session_killed'], hints: ['Her Settings have a page for where she’s signed in.', 'The code goes to your email.'] },
    { ch: 3, t: 'Find out who it was', tie: 'd_session', hints: ['That page had coordinates on it. Maps can look them up.', 'See what the scanner posted around the same time.'], w: ['It takes three this time. The phone, the place, and a time.'] },
    { ch: 3, t: 'Answer the new messages', done: ['nj2_done'], hints: ['They’re in Juni’s messages.'] },

    { ch: 4, t: 'Find out who nightjar is', tie: 'd_nightjar', hints: ['Open the profile, and look closely at the picture.', 'Driftback might have a list of boats.'], w: ['The same number is on two of them.'] },
    { ch: 4, t: 'Ask nightjar about that night', done: ['eli_done'], hints: ['Juni’s messages.', 'If you don’t believe it, look for something that got deleted. Driftback keeps old profiles.', 'Then show it.'] },
    { ch: 4, t: 'Listen to Juni’s voicemail', done: ['vm_heard'], hints: ['It’s in Mail.'] },
    { ch: 4, t: 'Find out what’s at the end of the voicemail', done: ['vm_radio', 'vm_clean'], hints: ['Open it in Reel.', 'Drag the two lines until there’s only a narrow band left, then play the end.', 'There are two things to find. One is low, and one is high.'] },
    { ch: 4, t: 'Find out where that other sound came from', tie: 'd_radio', hints: ['Read the words again. Who talks like that?', 'Look for something posted that same night, at that same minute.'], w: ['Read the words on them.'] },

    { ch: 5, t: 'Open Juni’s locked album', done: ['specimens_open'], hints: ['It’s on mothhours, under Albums.', 'Five of her posts are marked “Specimen.” Go by the time in the captions.', 'Just the first letters.'] },
    { ch: 5, t: 'Go through what was in the album', tie: 'd_deer', hints: ['Look at the work order. It names the shop that did the work, and Driftback has their website.', 'The Gazette ran a line about Tomas, on page 9. Look that page up too.'], w: ['Read the dates side by side.'] },
    { ch: 5, t: 'Find out who knew', tie: 'd_list', hints: ['Voss Development’s old website mentions a fund.', 'Read the whole list.', 'Then go through your own mail.'], w: ['The same amount is on two of them.'] },
    { ch: 5, t: 'Find out when they knew', done: ['ev:ev_poster'], hints: ['It’s been on your wall since the start.', 'Somebody made it. Files remember when.', 'Open it in Photos, and look for the details.'] },
    { ch: 5, t: 'Talk to Caleb', done: ['caleb_done|caleb_let_go'], hints: ['See what he used to post before he deleted it. Driftback has it.', 'He’s in Juni’s messages. Show him things, one at a time.', 'Read every word he writes. You can print a message for the wall.'] },
    { ch: 5, t: 'Find out who asked for the password reset', tie: 'd_alive', hints: ['Open that email again. It says where the request came from.', 'Search Glasshouse for moths again.'], w: ['The same street is on both.'] },

    { ch: 6, t: 'You have a message', done: ['juni_done'], hints: ['It’s in your own messages.'] },
    { ch: 6, t: 'Check your other messages', done: ['phish_done'], hints: ['Read slowly. Who is it really from?'] },
    { ch: 6, t: 'Send everything before 7 AM', done: ['sent'], hints: ['Mail, then Compose.', 'Attach as much as you can. Think about who you trust.'] },
  ].map((o) => (o.tie ? { ...o, done: ['solved:' + o.tie] } : o));

  /* ---------- conversations ----------
     node: s (their lines; string, {img}, {voice, t}, {w: ms} starts typing and stops, or {t, k, un} a line that can be
           printed as k and gets taken back after un ms),
           o (options [label, next, {set, v, say, if}]), p (show evidence {map:{ev:node}, fail:node}),
           do (actions), go (auto next), br (branch), end.
     A conversation with nothing left to say but a p stays open, so you can come back with something better. */
  const PRI = { map: { ev_cider: 'fight' }, fail: 'wrong' };
  const LOW = { map: { ev_stage: 'e' }, fail: 'dx' };
  const C1 = { map: { ev_caleb_party: 'l2' }, fail: 'x1' };
  const C2 = { map: { ev_nightswim: 'l3', ev_plate: 'l3', ev_caleb_sorry: 's1' }, fail: 'x2' };
  const C3 = { map: { ev_bike: 'cx', ev_wheel: 'cw', ev_bikead: 'cw' }, fail: 'x3' };
  S.dlg = {
    momA: { th: 's_mom', start: 'a', n: {
      a: { s: ['Sam. Are you seeing this.', 'Someone is on her account.', 'Please call me.'], o: [['I’m seeing it. I’m going to find out who it is. Try to sleep, Mom.', 'b'], ['I can’t talk right now.', 'b2']] },
      b: { s: ['I can’t sleep. I haven’t slept since last October.', 'Be careful. Please.'], end: 1 },
      b2: { s: ['You never can.'], end: 1 },
    } },

    /* She has told it fourteen times. */
    priya: { th: 't_priya', start: 'a', n: {
      a: { o: [['It’s Sam Hale. I’m on her account.', 'sam'], ['Hey Pri. It’s me.', 'me', { set: 'priya_hurt' }]] },
      me: { s: ['don’t.', 'don’t you DARE.', 'she called me pri. she was the only one who ever did. who is this'], o: [['I’m sorry. It’s Sam.', 'sam']] },
      sam: { s: ['sam??', 'how are you on her account', 'did YOU post that'], o: [['No. She set it up herself, the night before Lantern Night.', 'sched'], ['No. I’m trying to find out who did.', 'sched']] },
      sched: { s: ['that doesn’t make sense. she was fine'], o: [['Was she fine at the festival?', 'lie'], ['Tell me about the last time you saw her.', 'lie2']] },
      lie: { s: ['she was happy', 'we were together the whole night. we were laughing. you can hear it in episode 1'], do: [['set', 'priya_lied']], go: 'hub' },
      lie2: { s: ['ten thirty. by the stage. she hugged me and said she was going to look at the water', 'i’ve told this story fourteen times sam'], do: [['set', 'priya_lied']], go: 'hub' },
      hub: { o: [['Okay. Thank you, Priya.', 'bye']], p: PRI },
      wrong: { s: ['i don’t know what that is'], p: PRI },
      bye: { s: ['ok', 'be careful with that account'], p: PRI },
      fight: { s: [{ w: 4200 }, { w: 2400 }, 'where did you', { w: 1600 }, 'ok', 'ok yeah. that’s us.', 'i’ve been telling everybody to leave that picture alone for a year'], o: [['Why?', 'why'], ['You made a podcast, Priya. Fourteen episodes.', 'why2', { set: 'priya_hurt' }]] },
      why2: { s: ['i know what i made'], go: 'why' },
      why: { s: ['because i was the last person who talked to her and i was screaming at her', 'she wasn’t even looking at me. she kept looking at the water', 'she goes “they know about the moths.” i said what moths, what are you TALKING about', 'and she just left', 'gwen said not to tell the police. she said it would only hurt your mom'], do: [['clue', 'moths']], o: [['Gwen said that?', 'g'], ['Thank you for telling me.', 'end']] },
      g: { s: ['she was being nice', 'she’s been so nice about all of it'], go: 'end' },
      end: { end: 1, do: [['set', 'priya_done']] },
    } },

    nightjar1: { th: 't_nightjar', start: 'a', n: {
      a: { s: ['you’re not her.', 'everybody keeps looking in the lake.'], o: [['Who is this?', 'b'], ['Where should I look?', 'c']] },
      b: { s: ['someone she trusted.', 'look where she looked.'], end: 1, do: [['clue', 'moths'], ['set', 'nj1_done']] },
      c: { s: ['at night.', 'wherever there’s a light on.'], end: 1, do: [['clue', 'moths'], ['set', 'nj1_done']] },
    } },
    nj0: { th: 't_nightjar', start: 'a', n: { a: { s: ['scroll down. all the way down.', 'the first one.'], end: 1, do: [['clue', 'moths']] } } },
    nightjar2: { th: 't_nightjar', start: 'a', n: {
      a: { s: ['now you see why she couldn’t go to the police.'], o: [['Who are you?', 'b'], ['“Couldn’t”?', 'b']] },
      b: { s: ['someone who was on the water that night.', 'ask me again when you know.'], end: 1, do: [['set', 'nj2_done']] },
    } },

    lowe: { th: 't_lowe', start: 'a', n: {
      a: { o: [['Mr. Lowe. It’s Sam Hale.', 'b']] },
      b: { s: ['Sam.', 'I’m so sorry about all of this. How is your mother?'], o: [['Why is your name on her photo?', 'c'], ['You asked her to come and meet you that night.', 'd']] },
      c: { s: ['It was a clerical thing. The form wanted a sponsor and they printed it wrong.', 'I wrote to them about it. I’m still waiting to hear back.'], o: [['You asked her to come and meet you that night.', 'd']] },
      d: { s: ['I did. I was at the boathouse by eleven. I waited there until one in the morning, and she never came.', 'I’ve told the deputies all of this, Sam.'], o: [['Sorry to bother you.', 'bye']], p: LOW },
      dx: { s: ['I’m not sure what I’m looking at.'], p: LOW },
      bye: { s: ['Not at all. Get some rest.'], p: LOW },
      e: { s: [{ w: 5200 }, 'That’s the judging.', { w: 3400 }, 'I never went.', 'I wrote one message. That’s all I did. I was told what it should say and I wrote it.', 'They said she had something that belonged to somebody, and she’d be talked to.', 'Talked to, Sam.'], do: [['set', 'lowe_done']], o: [['Who told you?', 'f'], ['You sent her out there.', 'f', { set: 'lowe_hurt' }]] },
      f: { s: [{ w: 3000 }, 'I have a mortgage.', 'Please don’t write to me here again.'], end: 1, do: [['set', 'lowe_end']] },
    } },

    lucia: { th: 't_lucia', start: 'a', n: {
      a: { o: [['Lucia, this is Sam Hale. Somebody just deleted everything you and Juni ever wrote.', 'b']] },
      b: { s: ['Sam.', 'She said you’d come. Then she said you wouldn’t. She went back and forth.', 'Let them delete it. I kept pictures of every word.'], o: [['Tell me about Tomas.', 'c'], ['What was she helping you with?', 'c']] },
      c: { s: ['He worked nights at the Pines site. The last bus is at ten, so he walked.', { img: 'doc:tomastext' }, 'That’s the last thing anybody ever got from him.', 'This is from the week before. I want you to know what he sounds like.', { voice: 'v_tomas', t: 'Lu! Hey. Tell Mama the stove comes Thursday, and no, she can’t send it back. And give Chispa one treat. One! She’s gonna lie to you and say I said two. Okay. Te quiero. Bye, bye.' }, 'The sheriff says he moved away.', 'He left his dog, Sam.'], do: [['photo', 'doc:tomastext'], ['ev', 'ev_tomas_text'], ['clue', 't0104', 'tomas']], o: [['He walked home every night?', 'w'], ['I’m going to find him.', 'e']] },
      w: { s: ['Forty minutes. Every night. He was saving up.'], go: 'e' },
      e: { s: ['She kept everything in one place. She told me the key was a name.', 'Can I ask you something. It says she’s active. Is that you?', 'It used to say that last year, too. After. Every night, around one.'], end: 1, do: [['clue', 'specimens'], ['set', 'lucia_done']] },
    } },
    lucia2: { th: 't_lucia', start: 'a', n: {
      a: { o: [['Lucia. Did Tomas have a bike?', 'b']] },
      b: { s: ['No.', 'Why?', { w: 4200 }, 'He said he was bringing me something on Sunday. He wouldn’t tell me what. He was so proud of himself.', { w: 3200 }, 'Sam. What color was it.'], o: [['Light blue.', 'c', { if: 'ev:ev_bikead' }], ['I’m so sorry.', 'c']] },
      c: { s: [{ w: 6400 }, { w: 2600 }, 'ok', 'thank you'], end: 1 },
    } },

    threat: { th: 't_8812', start: 'a', n: {
      a: { s: ['Log out. Delete the account.', 'Or someone else in that family goes in the lake.'], o: [['Who is this?', 'b'], ['I’m not going anywhere.', 'b']] },
      b: { end: 1, do: [['set', 'gone8812'], ['toast', 'gh', 'user_8812', 'This account no longer exists.']] },
    } },

    eli: { th: 't_nightjar', start: 'a', n: {
      a: { o: [['Eli.', 'b', { if: 'solved:d_nightjar' }], ['Tell me who you are.', 'n']] },
      n: { s: ['no.'], o: [['Eli.', 'b', { if: 'solved:d_nightjar' }], ['Please.', 'n2']] },
      n2: { s: ['you’ve got a computer. look.'], o: [['Eli.', 'b', { if: 'solved:d_nightjar' }]] },
      b: { s: [{ w: 2600 }, 'took you long enough.'], o: [['What did you see that night?', 'bx']], p: { map: { ev_eli_photo: 'c' }, fail: 'bx' } },
      bx: { s: ['nothing. i wasn’t there.'], p: { map: { ev_eli_photo: 'c' }, fail: 'bx' } },
      c: { s: [{ w: 3600 }, 'i took that down', 'i took it down in like two minutes', 'i was supposed to wait for her. engine off. she was going to hand me something to keep.', 'then there was a flashlight on the dock.'], o: [['Who was holding it?', 'd'], ['Did he see you?', 'd2']] },
      d2: { s: ['no. nobody looks at the water.'], go: 'd' },
      d: { s: ['there were two of them.', 'the other one never moved. he just stood back by the trees the whole time and let it happen.'], o: [['Eli. What happened to her?', 'f']] },
      f: { s: [{ w: 5200 }, 'i got to her.', { w: 3400 }, 'that’s all i’m saying. not on here.', 'sam. don’t tell my mom we talked.'], end: 1, do: [['set', 'eli_done']] },
    } },

    /* He lies. Then he lies better. Then he says something he shouldn't know. */
    caleb: { th: 't_caleb', start: 'a', n: {
      a: { o: [['Caleb. It’s Sam Hale.', 'b']] },
      b: { s: ['sam', 'jesus', 'for a second i thought'], o: [['I know you didn’t hurt Juni.', 'c', { v: ['ck', 1] }], ['Where were you that night?', 'c0']] },
      c: { s: [{ w: 1800 }, 'nobody’s said that to me in a year'], go: 'h0' },
      c0: { s: ['home. it’s in the podcast. ask priya, she knows my schedule better than i do'], go: 'h0' },
      h0: { o: [['What happened on August 2nd, two summers ago?', 'q'], ['Never mind. Go to sleep.', 'z']] },
      z: { s: ['ok'], go: 'h0' },
      q: { br: [[['ch>=3'], 'q1'], [null, 'e1']] },
      e1: { s: ['why', { w: 1800 }, 'who told you to ask me that'], do: [['set', 'caleb_warned']], go: 'e2' },
      e2: { o: [['Nobody. I’m just asking.', 'e3'], ['Caleb?', 'e3']] },
      e3: { br: [[['ch>=3'], 'q1'], [null, 'e4']] },
      e4: { s: [{ w: 2800 }], go: 'e2' },
      q1: { s: ['i was at a party. at my dad’s. everybody was', 'i never drove 17 if that’s what you’re asking. that’s hank’s truck'], do: [['set', 'caleb_warned']], o: [['I’m asking about Tomas Reyes.', 'x0']], p: C1 },
      x0: { s: ['who', { w: 1500 }, 'the guy who quit?'], p: C1 },
      x1: { s: ['what am i supposed to be looking at'], p: C1 },
      l2: { s: [{ w: 3400 }, 'ok yeah i’m holding the keys. it was a party. everybody held the keys', 'it was parked there the whole night. it never left the driveway'], p: C2 },
      x2: { s: ['and?'], p: C2 },
      s1: { s: ['that was about a girl', 'not juni. just some girl'], p: C2 },
      l3: { s: [{ w: 4400 }, 'that’s a picture of a lake', { w: 1500 }, 'it’s BLACK. it could be anybody. it could be anything', { t: 'you can’t even see the bike in that', k: 'k_bike', un: 26000 }, 'so i don’t know what you want me to say'], o: [['Okay, Caleb.', 'm1'], ['You were driving.', 'm2']], p: C3 },
      x3: { s: ['it’s a truck sam. there’s a million white trucks'], p: C3 },
      m1: { s: ['ok', 'goodnight'], do: [['set', 'caleb_let_go']], p: C3 },
      m2: { s: ['prove it'], p: C3 },
      cx: { s: [{ w: 2600 }, { w: 4600 }, 'i said truck', { w: 1500 }, 'i typed it wrong'], o: [['Nobody’s ever said he had a bike.', 'brk']], p: { map: { ev_wheel: 'brk', ev_tomas_text: 'brk', ev_bikead: 'brk' }, fail: 'x4' } },
      x4: { s: ['i said i typed it wrong'], o: [['Nobody’s ever said he had a bike.', 'brk']], p: { map: { ev_wheel: 'brk', ev_tomas_text: 'brk', ev_bikead: 'brk' }, fail: 'x4' } },
      cw: { s: [{ w: 5000 }, 'where did you get that'], o: [['It was always in the picture.', 'brk']] },
      brk: { s: [{ w: 5600 }, { w: 3200 }, 'it was blue', { w: 2600 }, { voice: 'v_caleb', t: 'I was seventeen. I’d had, like, six beers. I took 17 because the keys were on the hook by the door. I didn’t see him. I didn’t see him until he was in the windshield. I called my dad. Dad called Hank. And Hank told me to go home, and go to sleep. So I went home. And I went to sleep.' }], do: [['ev', 'ev_caleb_confession']], o: [['Where is he, Caleb?', 'h']] },
      h: { s: [{ w: 3200 }, 'i don’t know', 'i asked hank once. he said i’d sleep better', 'then my dad bought me a car'], o: [['Call Deputy Kim. Tell her what you told me. Before seven.', 'j', { v: ['ck', 1] }], ['You’re worse than a coward.', 'jh']] },
      j: { br: [[['v:ck>=2'], 'jy'], [null, 'jn']] },
      jy: { s: [{ w: 3800 }, 'ok', 'ok. before seven. if she picks up'], end: 1, do: [['set', 'caleb_statement'], ['set', 'caleb_done']] },
      jn: { s: ['i don’t know if i can'], end: 1, do: [['set', 'caleb_done']] },
      jh: { s: ['yeah', 'i know what i am'], end: 1, do: [['set', 'caleb_done']] },
    } },

    juni: { th: 't_ninth', start: 'a', n: {
      a: { s: ['hi sammy.'], o: [['Juni?', 'b'], ['Is this real.', 'b']] },
      b: { s: ['it’s real. it’s me.', { img: 'n_luna' }, 'i’ve been folding other people’s sheets for eleven months.', 'i’m so sorry.'], o: [['You let us think you were dead. Mom leaves the porch light on, Juni.', 'c1', { set: 'juni_angry' }], ['You’re alive. You’re alive.', 'c2']] },
      c1: { s: ['i know. i know she does.'], go: 'd' },
      c2: { s: ['i’m a mess. but i’m alive.', 'i walk past your building sometimes. your window boxes died in july, by the way.'], go: 'd' },
      d: { o: [['Why didn’t you call me?', 'e'], ['I let it ring.', 'e2']] },
      e2: { s: ['i know. i heard it ring out.', 'you don’t get to carry that one. that one’s mine.'], go: 'e' },
      e: { s: ['i tried. in november i wrote to a reporter. from a library, like a spy.', 'two days later somebody put an envelope under my door.', 'it was a picture of mom sleeping.', 'it was taken from the end of her bed.'], o: [['They sent me one tonight.', 'f', { if: 'ev:ev_bed' }], ['So you stayed dead.', 'f2']] },
      f2: { s: ['so i stayed dead.'], go: 'g' },
      f: { s: [{ w: 3600 }, 'sam', 'is she okay', 'is mom okay'], o: [['I don’t know.', 'g'], ['She’s asleep.', 'g']] },
      g: { s: [{ w: 2400 }, 'okay. okay.', 'whatever you’ve got, send it to somebody who doesn’t owe them anything.', 'i don’t know who that is. i thought about it for a year and i don’t know.', 'dana kim asked me a real question once. that’s all i’ve got.'], do: [['clue', 'kim', 'quinn']], o: [['And you?', 'h']] },
      h: { s: ['i’ll be here. folding.', 'don’t give anybody anything. not a code. not a word.'], end: 1, do: [['set', 'juni_done']] },
    } },
    safety: { th: 't_safety', start: 'a', n: {
      a: { s: ['Hi Juniper, this is the Glasshouse Safety Team. We’ve detected unusual login activity on your account.', 'To avoid permanent suspension, please confirm ownership by replying with the 6-digit code we just sent to your recovery email. You have 10 minutes.'], o: [['Send them the code from your email', 'bad', { say: '482 913', set: 'phished' }], ['Report this account', 'good', { say: 'No.' }]] },
      bad: { s: ['Thank you! Your account is now secured.'], end: 1, do: [['set', 'phish_done'], ['wait', 2600], ['lockout']] },
      good: { end: 1, do: [['set', 'phish_refused'], ['set', 'phish_done'], ['sec', 's_nogo'], ['set', 'safety_gone'], ['toast', 'gh', 'Report received', 'glasshouse.safety.team was removed for impersonating Glasshouse.']] },
    } },
    /* 3:36. */
    momF: { th: 's_mom', start: 'a', n: {
      a: { s: ['are you still up', 'cant sleep', { img: 'momBed' }], o: [['Go back to bed, Mom. It’s late.', 'b'], ['Is anybody there with you?', 'b2']] },
      b: { s: ['ok', 'did you find something'], go: 'b3' },
      b2: { s: ['gwen is here', 'gwen made tea', 'did you find something'], go: 'b3' },
      b3: { o: [['Nothing yet.', 'c'], ['A lot. I’ll tell you when I’m sure.', 'c', { v: ['mt', 1] }]] },
      c: { s: ['who else have you told'], o: [['Nobody. Just me.', 'd'], ['A couple of people who can help.', 'd', { v: ['mt', 1] }]] },
      d: { s: ['ok', 'you should lock your door sam'], end: 1, do: [['ev', 'ev_bed'], ['set', 'momF_done']] },
    } },
    momB: { th: 's_mom', start: 'a', n: {
      a: { s: ['are you there'], o: [['Mom. Leave the porch light on tonight. I’ll call you at seven. I have something to tell you, and it’s good.', 'b']] },
      b: { s: ['good how', 'is it about juniper'], o: [['I’ll tell you at seven. I promise.', 'c'], ['She’s alive, Mom. She’s alive.', 'e', { set: 'told_alive' }]] },
      c: { s: ['dont do that to me', 'is she alive sam'], o: [['Seven o’clock, Mom.', 'x'], ['Yes. She’s alive.', 'e', { set: 'told_alive' }]] },
      e: { s: ['where', 'where is she'], o: [['Close by. She’s safe. That’s all I can say.', 'y'], ['She works nights at the laundromat on 9th, in Halcott.', 'z', { set: 'told_where' }]] },
      x: { s: ['ok', 'seven'], end: 1, do: [['sec', 's_mom'], ['set', 'momB_done']] },
      y: { s: ['close to you', 'ok sam'], end: 1, do: [['sec', 's_mom'], ['set', 'momB_done']] },
      z: { s: ['ok', 'thank you sam'], end: 1, do: [['sec', 's_mom'], ['set', 'momB_done']] },
    } },
    ninthSam: { th: 's_ninth', start: 'a', n: {
      a: { s: ['they got back in. it’s ok.', 'you’ve still got the wall.', 'send it, sammy. before seven.'], end: 1 },
    } },
  };

  /* ---------- triggers ----------
     Saves remember these by position, so only ever add to the end.
     or: a second way to set the same thing off. */
  S.trig = [
    { if: ['seen_newpost'], do: [['wait', 1500], ['think', 'It’s been dead for a year. Who has her password?'], ['wait', 2800], ['mail', 'm_reset'], ['wait', 4000], ['dlg', 'momA']] },
    { if: ['reset_done'], do: [['clock', '23:56'], ['acct', 'juni'], ['wait', 900], ['think', 'I’m in. 2,318 notifications.']] },
    { if: ['solved:d_sched'], do: [['wait', 3400], ['chapter', 1]] },
    { if: ['chs1'], do: [['dlg', 'priya']] },
    { if: ['chs1', 'priya_done', '!moth_login'], do: [['wait', 3500], ['dlg', 'nightjar1']] },
    { if: ['moth_login'], do: [['close', 'nightjar1', 'nj0'], ['set', 'nj1_done']] },
    { if: ['chs1', 'priya_done', 'nj1_done'], do: [['wait', 2600], ['chapter', 2]] },
    { if: ['chs2', '!moth_login', 't>=00:58'], do: [['close', 'nightjar1'], ['dlg', 'nj0']] },
    { if: ['chs2', 'moth_login', 'seen:post:m_pin'], do: [['dlg', 'lowe']] },
    { if: ['chs2', 'lowe_end'], do: [['wait', 3200], ['set', 'ns_deleted'], ['clock', '01:12'], ['toast', 'gh', 'mothhours', 'A post was deleted: “Night Swim.”'], ['wait', 1600], ['think', 'I didn’t do that.'], ['wait', 3200], ['chapter', 3]] },
    { if: ['chs3', 'solved:d_tomas'], do: [['wait', 900], ['dlg', 'lucia']] },
    { if: ['session_killed'], do: [['wait', 4500], ['dlg', 'threat']] },
    { if: ['gone8812'], do: [['wait', 11000], ['call', 'threat']] },
    { if: ['chs3', 'solved:d_session', 'session_killed', 'lucia_done'], do: [['wait', 3000], ['dlg', 'nightjar2']] },
    { if: ['chs3', 'called1', 'nj2_done'], do: [['wait', 4000], ['chapter', 4]] },
    { if: ['chs4'], do: [['close', 'nightjar1', 'nj0', 'nightjar2'], ['dlg', 'eli']] },
    { if: ['chs4', 'eli_done'], do: [['set', 'vm_ready']] },
    { if: ['chs4', 'eli_done', 'vm_clean', 'solved:d_radio'], do: [['wait', 6000], ['chapter', 5]] },
    { if: ['chs5', 'specimens_open', 'solved:d_deer', 'solved:d_list', 'ev:ev_poster'], do: [['dlg', 'caleb']] },
    { if: ['chs5', 'solved:d_alive', 'caleb_done|caleb_let_go'], do: [['wait', 1000], ['photo', 'doc:noteS'], ['open', 'photos', 'doc:noteS'], ['wait', 16000], ['set', 'found_her'], ['clock', '03:36']] },
    { if: ['chs5', 'found_her', 'again_done'], do: [['wait', 1500], ['chapter', 6]] },
    { if: ['juni_done'], do: [['wait', 3500], ['mail', 'm_code2'], ['wait', 2500], ['dlg', 'safety'], ['wait', 1500], ['other', 'begin'], ['dlg', 'momB']] },
    { if: ['lockedout'], do: [['wait', 2200], ['dlg', 'ninthSam']] },
    { if: ['momB_done'], or: ['chs6', 't>=05:02'], do: [['wait', 14000], ['mail', 'm_mom2']] },
    { if: ['seen:mail:m_mom2'], do: [['wait', 9000], ['other', 'mask']] },
    { if: ['lucia_done', 'ev:ev_wheel|ev:ev_bikead|ev:ev_bike'], do: [['wait', 2500], ['dlg', 'lucia2']] },
    /* you asked him. he told his dad. */
    { if: ['caleb_warned'], do: [['wait', 38000], ['set', 'del_deer'], ['toast', 'gh', 'Saved', 'A post you saved is no longer available.'], ['wait', 24000], ['set', 'del_parts'], ['wait', 26000], ['set', 'del_lobby'], ['toast', 'gh', 'Saved', 'A post you saved is no longer available.']] },
    /* you've found her, so the rest of the night comes at you all at once */
    { if: ['chs5', 'found_her', 't>=03:39', '!chs6'], do: [['wait', 14000], ['clock', '03:52'], ['wait', 26000], ['clock', '04:08']] },
  ];

  /* ---------- who it can go to ---------- */
  S.recip = [
    { id: 'kim', n: 'Deputy Dana Kim', d: 'Her personal email, not the station’s', req: ['clue:kim'] },
    { id: 'quinn', n: 'Mara Quinn', d: 'Reporter, The Halcott Ledger', req: ['clue:quinn'] },
    { id: 'abbott', n: 'Sheriff Roy Abbott', d: 'Wren Hollow Sheriff’s Office' },
    { id: 'lucia', n: 'Lucia Reyes', d: 'Tomas’s sister', req: ['clue:lucia'] },
    { id: 'priya', n: 'The Juni Files', d: 'Priya’s podcast, 31k listeners' },
    { id: 'public', n: 'Post it publicly', d: 'On juniper.hale, to 2,481 neighbors' },
  ];

  /* ---------- endings ----------
     p: the last lines.
     film: what's behind each one, in the same order: "clip|sound of the place|sound@sentence+ms, ...". sentence 0 is before any words are up. */
  S.heard = {   // things people say in the clips
    v_look: '“You look terrible.”', v_shut: '“Shut it off! Shut the truck off!”', v_five: '“…Yeah. We’ve got another one.”', v_rolls: '“Could I just… take the rolls out first?”',
    v_unit4: '“Unit Four, County. … Unit Four, what’s your location? … Dana?”', v_kim: '“I believe you. I’m going out there now.”', v_goingto: '“I was going to. I was going to say something. I was going to.”',
    v_911: '“911, what’s the address of your emergency? … Sir… how many people are outside your house?”', v_sleep: '“Honey. Have you been sleeping at all?”', v_land: '“Hello? It’s the landlord. I’m coming in.”',
    v_night: '“Goodnight, baby.”', v_sam: '“Sam? … Sammy?”', v_hello: '“Hello? … Juni? Oh my God. Oh, baby. Baby.”', v_thanks: '“I just want to thank everybody for coming out so early.”', v_first: '“Go on, honey. You light the first one.”',
  };
  S.endings = {
    daylight: { t: 'Daylight', scene: 'twoLanterns', pic: ['ju_sky', 'Sent from Juni', 'look. daylight.'], sec: 's_daylight', film: () => ['washers|a_laundry|v_look@3+300', 'digger|a_site|s_ebackup@0,s_ewhoop@2+300,v_shut@2+2600', 'quarryrain|a_erain|s_ewinch@1', 'mist|a_equarry|v_five@2', 'candles|a_echurch', 'cruiser|a_ecabin|s_edrawer@1', 'rolls|a_ebakery|v_rolls@2', 'iceshore||s_eshopbell@1'], p: (c) => [
      'She’s thinner. She cut her hair herself and she smells like dryer sheets. She says, “You look terrible,” and then neither of you says anything for a while.',
      '6:51 AM. The first truck is backing up to the edge of the Ashby Quarry when two State Police cruisers cut it off. Hank Dorsey is still holding his coffee.',
      'They bring Tomas up at four in the afternoon. The bicycle is still under him. Lucia stands at the fence the whole time and won’t let anybody hold an umbrella over her.',
      'They don’t stop at Tomas. It takes nine days. There are five of them.',
      c.quinn ? 'Mara Quinn’s story runs under one headline: THE OTHER MISSING PERSONS. Their names are the first ten words of it.' : null,
      c.letin ? `There’s a second phone in Sheriff Abbott’s desk. Your mother’s account is open on it. So is your computer. The program that let him in was installed at ${c.letin}, when you pressed play on a recording of his voice.` : 'There’s a second phone in Sheriff Abbott’s desk. Your mother’s account is open on it. So is your computer. He came in with an email. You didn’t even have to open it.',
      'Gwen Marsh is arrested behind her own counter. She asks if she can take the rolls out first.',
      'The bakery opens again in the spring. When your mother walks in, everybody stops talking. They go on not talking until she leaves. Nobody in Wren Hollow ever says a word to your family again.',
    ] },
    firstlight: { t: 'First Light', scene: 'quarryDawn', film: (c) => [c.quinn ? 'highway|a_ecabin' : 'cruiser|a_lake|v_unit4@0+700', 'digger|a_site', 'quarryrain|a_erain|s_ewinch@2', 'candle|a_echurch', 'rainroad|a_ecarrain' + (c.statement ? '|v_goingto@2' : ''), 'citylights|a_erainglass', c.quinn ? 'yard|a_room|s_ewedge@1' : 'mist|a_equarry|v_kim@2'], p: (c) => [
      c.quinn ? 'He put his hands in his pockets when he saw the camera, and he walked back to his truck. That was all it took. Somebody watching.' : 'They find Deputy Kim’s cruiser first. The lake gives Deputy Kim back nine days later.',
      c.quinn ? 'It isn’t enough to print, not yet. It’s enough to stop the trucks.' : 'That’s what it took. Not Tomas, not Juni, not the file you sent. One of their own had to go in the water before the State Police would drive up that road.',
      'It’s three weeks before there’s a warrant for the quarry. The bicycle comes up first.',
      'Lucia asks the medical examiner one question. He takes his glasses off before he answers it.',
      c.statement ? 'Caleb Voss comes forward at noon. He says he was going to. He says it over and over.' : 'Caleb Voss never says a word. His father’s lawyers say it for him.',
      'Nobody remembers sending you anything that night. You kept a picture of it. They say it’s easy to fake a picture.',
      c.quinn ? 'Juni still sleeps with a chair against the door.' : 'You still have the email. “I believe you. I’m going out there now.” You read it most nights.',
    ] },
    wildfire: { t: 'Wildfire', scene: 'release', film: () => ['highway|a_ecabin|v_911@0+600', 'candle|a_room|s_ecallout@2', 'digger|a_epour', 'factory|a_room|s_edrill@1', 'carfire|a_efire|s_ecrowd@0', 'citylights|a_erainglass'], p: () => [
      'It takes nineteen minutes for the first police car to get to Shore Road.',
      'Caleb Voss was nineteen. The deputy’s number was still on his screen.',
      'The pour goes ahead at seven. There’s nobody at the quarry to see it. Everybody’s on Shore Road, filming.',
      'It takes eleven months and a lawsuit to make the state drill through the floor of the Pines Spa. That’s how they find Tomas Reyes. Lucia’s post that day gets four hundred thousand likes. She doesn’t read any of them.',
      'Nobody is ever charged for what happened at the house. There were too many of them.',
      'You’ve read every comment. You’re trying to find the one that did it. You already know whose post it was under.',
    ] },
    still: { t: 'Still Water', scene: 'concrete', post: ['sam', 'Sam Hale', 'October 14, 2018 at 11:30 PM', 'you didn’t look hard enough.', 'Who is doing this. Please. Please stop.'], film: () => ['digger|a_epour', 'washers|a_laundry', 'nightbus|a_ebus', 'river|a_eriver', 'yard|a_room|v_sleep@1', 'citylights|a_room|s_eunlock@0+500,v_land@1'], p: (c) => [
      'The trucks start pouring at 6:10, fifty minutes early.',
      'The man who owns the Lucky Star tells the police he’s never had a night girl. He looks at the floor when he says it.',
      'You look her up from the library. You look her up on a stranger’s phone. No results. You start to say her name out loud a lot.',
      c.quinn || c.kim ? 'You weren’t the only one he wrote back to. The others stop answering you by Tuesday.' : 'There’s nobody left who read it but him.',
      'Your mother asks you, very gently, if you’ve been sleeping.',
      'In the spring your landlord lets himself in. The computer is on. The wall is covered in string. There’s nobody there.',
    ] },
    baby: { t: 'Goodnight, Baby', scene: 'laundromat', film: (c) => (c.door
      ? ['hall|a_room|s_knock8@2,s_ecreak@3,v_sam@3+1900', 'mist|a_equarry', 'yard|a_room|v_hello@2+600', 'iceshore|a_eice']
      : ['washers||s_edryerstop@0,stop@0+5100', 'mist|a_equarry', 'wetstreet|a_city', 'yardout|a_room|v_night@2+900']), p: (c) => (c.door ? [
      'Juni gets to your building at 5:49. She knocks eight times. It’s already open.',
      'They stop the trucks. They find Tomas. Everybody says you did it. Everybody says you’d be proud.',
      'She has to be the one to call home. Your mother hasn’t heard her voice in a year. She’s so happy, for almost a minute.',
      'She gets one of you back. That’s how the paper puts it.',
    ] : [
      'A dryer stops at 5:40 in the morning. Nobody comes to fold it.',
      'They stop the trucks. They find Tomas. Kim did everything right. Everybody says you did it. Everybody says Juni would be so proud.',
      'You’re the only one who knows she was ten minutes away. That somebody asked you where, and you told them.',
      'You never tell your mother. She thinks she lost her once.',
    ]) },
    home: { t: 'One of Ours', scene: 'resort', film: () => ['digger|a_birds|v_thanks@1', 'yard|a_room', 'flowers|a_ehum', 'wetstreet|a_city|s_email@1', '|a_room|s_epaint@2', 'lanterns|a_fest|v_first@2,s_ematch@2+3600'], p: () => [
      'They sealed the Ashby Quarry at 9:20 that morning. There were donuts.',
      'Juni has her old room. She sleeps with the light on. Nobody has ever asked her where she was.',
      'Your mother hums when she does the dishes. She’d stopped doing that.',
      'In September your rent goes down again.',
      'You don’t look at the wall any more. One day you notice somebody’s taken it down, and painted, and it looks nice.',
      'On Lantern Night there are two hundred and four lanterns. Gwen lets you light the first one.',
    ] },
  };

  /* the call you didn't answer last time */
  S.call = (c) => [
    { v: 'v_j1', t: '“Sammy?”', o: ['I’m here.'] },
    { v: 'v_j2', t: '“You picked up.”', o: ['I picked up.', 'Yeah. I did.'] },
    { v: 'v_j3', t: '“Okay. Okay. Did you send it?”', o: ['It’s sent.'] },
    c.public && !c.kim && !c.quinn ? { v: 'v_j4w', t: '“I know. I saw it. Everybody saw it. Don’t hang up, okay? Just… stay on till seven.”', o: ['I’m not going anywhere.'] } : { v: 'v_j4', t: '“Then we wait. Don’t hang up, okay? Just… stay on till seven.”', o: ['I’m not going anywhere.', 'I’ve got nowhere to be.'] },
    { v: 'v_j5', t: '“You still breathe really loud on the phone.”' },
  ];

  S.secrets = {
    s_first: ['First photo', 'Found the first photo Juni ever took.'],
    s_stones: ['Eight', 'Found the summer Sam taught her to skip stones.'],
    s_goodnight: ['Goodnight, baby', 'Read a year of Mom’s messages.'],
    s_hidden: ['Hidden by an admin', 'Recovered Lucia’s hidden comment.'],
    s_episodes: ['Fourteen episodes', 'Found The Juni Files.'],
    s_chispa: ['Chispa', 'Visited Tomas’s profile.'],
    s_deer: ['You should see the deer', 'Found Hank’s post about Truck 17.'],
    s_lobby: ['Local talent', 'Found Night Swim hanging in the Lakeshore lobby.'],
    s_boxes: ['Window boxes', 'Found the photo of Delancey Street.'],
    s_nogo: ['Nobody gets in', 'Refused to hand over the code.'],
    s_kev: ['Figured he was fishing', 'Saw Kevin’s post before it was deleted.'],
    s_parts: ['Take-offs', 'Found the parts that came off Truck 17.'],
    s_bike: ['Something for Sunday', 'Found out what Tomas bought, and who for.'],
    s_mom: ['Seven o’clock', 'Told “Mom” to leave the light on.'],
    s_daylight: ['Two lanterns', 'Reached Daylight.'],
  };
})();
