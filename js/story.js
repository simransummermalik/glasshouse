/* Glasshouse, the story: chapters, objectives, deductions, conversations, triggers, endings. */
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

  /* ---------- objectives ---------- */
  S.obj = [
    { ch: 0, t: 'See what was posted on Juni’s account', done: ['seen_newpost'], hints: ['It’s at the top of your Glasshouse feed.', 'It’s the first tab in the browser. Look at Juni’s post.'] },
    { ch: 0, t: 'Answer the email from Glasshouse', show: ['seen_newpost'], done: ['reset_done'], hints: ['Check Mail.', 'Open the password reset email and press Reset password.'] },
    { ch: 0, t: 'Find out who really wrote the post', show: ['reset_done'], done: ['solved:d_sched'], hints: ['Someone in the comments has a theory about how a dead girl’s account can post.', 'Juni’s Settings have a page for posts and scheduling. Settings is in the left-hand menu.', 'Settings → Posts & scheduling shows when it was made. Then look up at the wall and run string from the question to the post and to that page.'] },

    { ch: 1, t: 'Read what the town thinks happened', done: ['seen_pinned'], hints: ['There’s a group for Juni. It’s linked on her profile.', 'Open Bring Juni Home and read the pinned post.'] },
    { ch: 1, t: 'Find out where Juni was between 9:41 and 11:30', show: ['seen_pinned'], done: ['ev:ev_cider'], hints: ['The Wren Hollow Gazette posted a gallery of Lantern Night. Someone in its comments noticed something.', 'Open the cider tent photo in Photos and zoom into the back of the crowd.'] },
    { ch: 1, t: 'Find out what happened with Priya that night', show: ['ev:ev_cider'], done: ['solved:d_fight'], hints: ['Read Juni’s messages with Priya.', 'Tie the cider tent photo and the messages to the question on the wall.'] },
    { ch: 1, t: 'Talk to Priya', show: ['solved:d_fight'], done: ['priya_done'], hints: ['Open Juni’s messages with Priya. You can answer her now.'] },

    { ch: 2, t: 'Find Juni’s secret account', done: ['found_moth'], hints: ['Priya said “the moths.”', 'Search Glasshouse for “moth.”'] },
    { ch: 2, t: 'Sign in to it', show: ['found_moth'], done: ['moth_login'], hints: ['The password hint asks for the first thing she ever photographed, and the year she took it.', 'Scroll all the way back through Juni’s posts, to the very first one.', 'Her first photo was of Rufus, in 2005. Try rufus2005.'] },
    { ch: 2, t: 'Read what she kept in there', show: ['moth_login'], done: ['seen:post:m_pin'], hints: ['Start with the post pinned to the top of mothhours.'] },
    { ch: 2, t: 'Find out why Mr. Lowe’s name is on her photo', show: ['moth_login', 'seen:post:m_pin'], done: ['solved:d_prize'], hints: ['She must have said something to him about it.', 'Juni’s messages with Adrian Lowe are in her inbox. Read them, then tie it up on the wall.'] },
    { ch: 2, t: 'Check whether Lowe could have met her that night', show: ['solved:d_prize'], done: ['solved:d_alibi'], hints: ['Lowe asked her to meet him at the boathouse. Where was he really?', 'The Gazette gallery has a photo of the lantern judging. Open it and click on him. Then compare the times on the wall.'] },
    { ch: 2, t: 'Ask Lowe what he did', show: ['solved:d_alibi'], done: ['lowe_done'], hints: ['Open Juni’s messages with Adrian Lowe. Answer him.'] },

    { ch: 3, t: 'Find another copy of Night Swim', done: ['got_ns_full'], hints: ['The copy on mothhours is gone. Where else was that photo published?', 'It won a prize. Prize websites keep press images, and Driftback keeps old websites.', 'Open Driftback and search for “Northlight.”'] },
    { ch: 3, t: 'Find what’s hidden in the dark', show: ['got_ns_full'], done: ['solved:d_photo'], hints: ['Open the full-resolution file in Photos and raise the exposure.', 'Look at the far shore, top left. Zoom in a long way. Click what you find.', 'When you’ve found the truck and its plate, tie the photo and the close-up to the question on the wall.'] },
    { ch: 3, t: 'Find out who else was on Quarry Rd that night', show: ['solved:d_photo'], done: ['solved:d_tomas'], hints: ['Search Glasshouse for the quarry road, or the date.', 'Someone commented on Juni’s new post: “Look harder at what?” Visit her profile.'] },
    { ch: 3, t: 'Talk to Lucia Reyes', show: ['solved:d_tomas'], done: ['lucia_done'], hints: ['Juni talked to Lucia from mothhours. Open that conversation, even though it’s been emptied.'] },
    { ch: 3, t: 'Sign the other device out', show: ['lucia_done'], done: ['session_killed'], hints: ['Juni’s Settings → Security lists where the account is signed in.', 'Glasshouse will email Sam a code to confirm.'] },
    { ch: 3, t: 'Work out who was using it', show: ['session_killed'], done: ['solved:d_session'], hints: ['Look up the device’s address in Map.', 'The Wren Hollow Scanner account posts police radio traffic as it happens. Who was at the station tonight, and who wasn’t?'] },

    { ch: 4, t: 'Find out who nightjar is', done: ['solved:d_nightjar'], hints: ['Look closely at nightjar’s profile picture. Click it to open it in Photos.', 'There’s a registration number on the hull. Boats are registered to slips.', 'Search Driftback for the marina.'] },
    { ch: 4, t: 'Find out what Eli saw that night', show: ['solved:d_nightjar'], done: ['eli_photo_seen'], hints: ['Eli stopped posting the night Juni disappeared. Did he post anything that night?', 'Search Driftback for Eli’s profile.'] },
    { ch: 4, t: 'Listen to her voicemail', show: ['vm_ready'], done: ['vm_heard'], hints: ['It’s in Mail. It’s been there for a year.'] },
    { ch: 4, t: 'Find out what’s under the wind', show: ['vm_heard'], done: ['vm_clean'], hints: ['Open the voicemail in Reel. There’s a button under the transcript.', 'The rumble at the bottom and the hiss at the top are just wind. Pull the two lines in around what’s left after the splash.', 'Put the lines at about 200 Hz and 1.2 kHz, then play it from “After the splash” to the end.'] },
    { ch: 4, t: 'Work out who was on the dock', show: ['vm_clean'], done: ['solved:d_call'], hints: ['Eli’s photo shows the dock. The cleaned-up voicemail says who was on it. Tie both up on the wall.'] },
    { ch: 4, t: 'Confront nightjar', show: ['solved:d_call', 'solved:d_nightjar'], done: ['eli_done'], hints: ['Open your messages with nightjar. Show him what you found.'] },

    { ch: 5, t: 'Open the specimen box', done: ['specimens_open'], hints: ['On mothhours, open Albums.', 'The hint says: pin them in order of the hours. Five posts are marked “Specimen.”', 'Sort the five specimens by the time in their captions and take the first letter of each moth. Her voicemail told you: it’s his name.'] },
    { ch: 5, t: 'Work out who was driving Truck 17', show: ['specimens_open'], done: ['solved:d_driver'], hints: ['The work order in the box says who paid.', 'Caleb deleted almost everything. Driftback didn’t. You need what he posted that night, and what he posted after.', 'Search Driftback for Caleb’s profile, and look at August 2, 2015.'] },
    { ch: 5, t: 'Get the truth from Caleb', show: ['solved:d_driver'], done: ['caleb_done'], hints: ['Open Juni’s messages with Caleb. Show him what you have, one thing at a time.', 'Start with what he posted, and deleted, at 1:41 AM.'] },
    { ch: 5, t: 'Find out where the reset link came from', show: ['caleb_done'], done: ['solved:d_alive'], hints: ['Reread the password reset email. Where was it sent from?', 'Someone in Halcott posts night photos named after moths. Search for moths again.'] },

    { ch: 6, t: 'Talk to her', done: ['juni_done'], hints: ['Open your messages. She wrote first.'] },
    { ch: 6, t: 'Don’t let anyone back in', show: ['juni_done'], done: ['phish_done'], hints: ['Read every new message carefully. Who is it really from?', 'Glasshouse will never ask you for your code.'] },
    { ch: 6, t: 'Put the whole night in order', show: ['juni_done'], done: ['solved:d_final'], hints: ['It’s the big note on the wall. One string, through six things, in the order they happened.', 'The times are written on the prints. Keys, text, truck, “sorry”, the repair, the pour.'] },
    { ch: 6, t: 'Send it before 7:00 AM', show: ['solved:d_final'], done: ['sent'], hints: ['Open Mail and press Compose. Choose who gets it and attach what you have.', 'Juni told you who not to trust.'] },
  ];

  /* ---------- deductions ---------- */
  S.ded = [
    { id: 'd_sched', ch: 0, show: ['reset_done'], text: 'Nobody logged in tonight to write this. {0} scheduled it on {1}, the night before Lantern Night.', b: [['person', 'juni'], ['time', 'oct13']] },
    { id: 'd_fight', ch: 1, show: ['ev:ev_cider|seen:th:t_priya'], text: 'At {0}, Juni argued with {1} at {2}. Earlier that night, Priya had {3}.', b: [['time', 't1044'], ['person', 'priya'], ['place', 'cider'], ['thing', 'kiss']] },
    { id: 'd_prize', ch: 2, show: ['moth_login', 'seen:post:m_pin'], text: '{0} entered Juni’s photo {1} into {2}, under his own name.', b: [['person', 'lowe'], ['thing', 'nightswim'], ['thing', 'northlight']] },
    { id: 'd_alibi', ch: 2, show: ['solved:d_prize'], text: 'At {0}, Lowe was on {1} in front of half the town. He never made it to {2} to meet her.', b: [['time', 't1131'], ['place', 'stage'], ['place', 'boathouse']] },
    { id: 'd_photo', ch: 3, show: ['got_ns_full'], text: 'Night Swim was taken at {0} on {1}. In the dark on the far shore, {2} is stopped on {3}.', b: [['time', 't0112'], ['time', 'aug2'], ['thing', 'truck17'], ['place', 'quarryroad']] },
    { id: 'd_tomas', ch: 3, show: ['solved:d_photo'], text: 'That same night, {0} was walking home along {1}. His last text was sent at {2}.', b: [['person', 'tomas'], ['place', 'quarryroad'], ['time', 't0104']] },
    { id: 'd_session', ch: 3, show: ['session_killed'], text: 'The other session was {0}, signed in from {1}. Deputy Kim was out on {2}, so the one using it was {3}.', b: [['thing', 'juniphone'], ['place', 'sheriffoffice'], ['place', 'route9'], ['person', 'abbott']] },
    { id: 'd_nightjar', ch: 4, show: ['ch>=4'], text: 'nightjar’s boat is registered {0}. Its slip at {1} belongs to {2}.', b: [['thing', 'wh2291'], ['place', 'marina'], ['person', 'eli']] },
    { id: 'd_call', ch: 4, show: ['vm_clean'], text: 'At {0}, Juni called {1} from {2}, because {3} had come for her there.', b: [['time', 't1148'], ['person', 'sam'], ['place', 'cutters'], ['person', 'hank']] },
    { id: 'd_driver', ch: 5, show: ['specimens_open'], text: 'On August 2, {0} was driving {1} when it hit Tomas. {2} paid cash to fix it, and {3} told everyone it was a deer.', b: [['person', 'caleb'], ['thing', 'truck17'], ['person', 'richard'], ['person', 'hank']] },
    { id: 'd_alive', ch: 5, show: ['caleb_done'], text: 'The reset link was requested from {0} in {1}. A minute earlier, {2} posted a moth from the same street. Juni is {3}.', b: [['place', 'laundromat'], ['place', 'halcott'], ['person', 'ninth'], ['thing', 'alive']] },
    { id: 'd_final', ch: 6, show: ['juni_done'], final: 1, text: 'On {0}, {1} hit {2} with {3}. {4} paid to hide it, and {5} sank him in {6}. When Juni’s photograph proved it, {5} came for her at {7}, and {8} kept both cases closed.', b: [['time', 'aug2'], ['person', 'caleb'], ['person', 'tomas'], ['thing', 'truck17'], ['person', 'richard'], ['person', 'hank'], ['place', 'quarry'], ['place', 'cutters'], ['person', 'abbott']] },
  ];

  /* ---------- conversations ----------
     node: s (their lines; string or {img}), o (options [label, next, {set, v, say}]),
           p (show evidence {map:{ev:node}, fail:node}), do (actions), go (auto next), br (branch), end */
  S.dlg = {
    momA: { th: 's_mom', start: 'a', n: {
      a: { s: ['Sam. Are you seeing this.', 'Someone is on her account.', 'Please call me.'], o: [['I’m seeing it. I’m going to find out who it is. Try to sleep, Mom.', 'b'], ['I can’t talk right now.', 'b2']] },
      b: { s: ['I can’t sleep. I haven’t slept since last October.', 'Be careful. Please.'], end: 1 },
      b2: { s: ['You never can.'], end: 1 },
    } },
    priya: { th: 't_priya', start: 'a', n: {
      a: { o: [['It’s Sam. Her sibling. I’m on her account.', 'sam'], ['Hey Pri. It’s me.', 'me', { set: 'priya_hurt' }]] },
      me: { s: ['don’t.', 'don’t you DARE.', 'she called me pri. she was the only one who ever did. who is this'], o: [['…I’m sorry. It’s Sam. Her sibling.', 'sam']] },
      sam: { s: ['sam??', 'oh my god. how are you on her account'], o: [['Glasshouse sent me a reset link. I’m still her recovery email.', 'how']] },
      how: { s: ['ok. ok.', 'did YOU post that??'], o: [['No. She scheduled it. The night before Lantern Night.', 'sched']] },
      sched: { s: ['the night before', 'so she knew something was going to happen', 'oh god'], o: [['I saw the Gazette photo. You two were fighting at the cider tent.', 'fight'], ['What happened that night, Priya?', 'evade']], p: { map: { ev_cider: 'fight' }, fail: 'wrong' } },
      evade: { s: ['you know what happened. everyone knows. she was with me, she went toward the dock, caleb was the last one to see her.', 'it’s all in the episodes.'], o: [['Not all of it. You were fighting at 10:44. I’ve seen the photo.', 'fight']], p: { map: { ev_cider: 'fight' }, fail: 'wrong' } },
      wrong: { s: ['i don’t know what that’s supposed to prove.'], o: [['You were fighting at the cider tent. I’ve seen the photo.', 'fight']], p: { map: { ev_cider: 'fight' }, fail: 'wrong' } },
      fight: { s: ['…', 'it was one kiss.', 'caleb kissed me behind the cider tent. or i kissed him. it doesn’t matter. she saw.', 'she said i knew everything that was going on with him and i did it anyway.'], o: [['What WAS going on with him?', 'what'], ['You never told the police.', 'police']] },
      police: { s: ['no.', 'because then it’s my fault, right? she runs off upset, she’s alone on the dock, she slips. my fault.', 'so i made a podcast about everyone except me. fourteen episodes.'], o: [['It isn’t your fault, Priya.', 'what', { set: 'priya_kind' }], ['Maybe it is.', 'what2', { set: 'priya_hurt' }]] },
      what2: { s: ['yeah.', 'i know.'], go: 'what' },
      what: { s: ['that’s the thing. it wasn’t really about caleb.', 'she was scared, sam. she kept checking her phone. she kept looking at the water.', 'she said, “you don’t get it. they know about the moths. i have to finish it tomorrow.”', 'i thought it was one of her photo projects. she had a whole other account for her night stuff. she never let me follow it.'], do: [['clue', 'moths']], o: [['Did she say who “they” were?', 'they']] },
      they: { s: ['no. she said “the moths” like it was obvious.', 'sam. if you find something, tell me first? i owe her that much.'], o: [['I’ll tell you.', 'end', { set: 'priya_kind' }], ['You’ll hear about it.', 'end']] },
      end: { end: 1, do: [['set', 'priya_done']] },
    } },
    nightjar1: { th: 't_nightjar', start: 'a', n: {
      a: { s: ['you’re not her.', 'everyone else stopped looking. or kept looking in the wrong place.', 'don’t start with caleb. start where she started.'], o: [['Who is this?', 'b'], ['Started where?', 'c']] },
      b: { s: ['someone she trusted.', 'the moths. go.'], end: 1, do: [['clue', 'moths'], ['set', 'nj1_done']] },
      c: { s: ['the moths.', 'and don’t ask me who i am. not yet.'], end: 1, do: [['clue', 'moths'], ['set', 'nj1_done']] },
    } },
    lowe: { th: 't_lowe', start: 'a', n: {
      a: { o: [['Mr. Lowe. It’s Sam Hale, Juni’s sibling. I’ve read your messages with her.', 'b']] },
      b: { s: ['Sam.', 'I wondered if someone would, eventually.', 'I’ve apologized to your mother in every way except the one that matters.'], o: [['You stole her photo.', 'c'], ['Tell me about Night Swim.', 'c']] },
      c: { s: ['Yes.', 'The Northlight needed a teacher-sponsored entry. I told myself I’d put her name on it if it placed. Then it won, and there were cameras, and a cheque, and I was forty-four and had never won anything.', 'It’s the worst thing I’ve done. I want you to know that I know that.'], o: [['Did you meet her at the boathouse that night?', 'd']], p: { map: { ev_stage: 'd2' }, fail: 'dx' } },
      dx: { s: ['I’m not sure what you’re showing me.'], o: [['Did you meet her at the boathouse that night?', 'd']], p: { map: { ev_stage: 'd2' }, fail: 'dx' } },
      d: { s: ['No. God, no. I asked her to. She never answered.', 'I was on that stage judging lanterns until nearly midnight. Half the town watched me hand a trophy to a ten-year-old.'], o: [['I know. The Gazette has you on stage at 11:31.', 'e']] },
      d2: { s: ['…You’ve checked. Good. Then you know I was on that stage.'], go: 'e' },
      e: { s: ['But there’s a part I’ve never told anyone.', 'In April, Richard Voss asked to buy the print for his lobby. Four thousand dollars. Then he asked for the original file. Full resolution.', 'He asked me when it was taken. I said August, one in the morning, from Cutter’s Point.', 'He went very quiet. Then he asked whose camera it was. And I told him. I told him it was hers.'], do: [['clue', 'richard']], o: [['Why would a developer care about a photo of a lake?', 'f'], ['You put her in danger.', 'f', { set: 'lowe_hurt' }]] },
      f: { s: ['I didn’t understand it then. I’ve thought about it every day since.', 'Whatever is in that photograph, Sam, it’s in the corners. She always said that. The story is in the corners.'], end: 1, do: [['set', 'lowe_done']] },
    } },
    lucia: { th: 't_lucia', start: 'a', n: {
      a: { o: [['Lucia, this is Sam Hale, Juni’s sibling. Someone just deleted your whole conversation with her.', 'b']] },
      b: { s: ['Sam.', 'She said you’d come. She also said you wouldn’t. She went back and forth.', 'Deleted? Of course. Of course they did.', 'I kept screenshots of everything. I’m not stupid.'], o: [['Tell me about Tomas.', 'c'], ['What did she find?', 'c']] },
      c: { s: ['My brother worked nights at the Lakeshore Pines site. He walked home on the quarry road because the last bus is at ten.', 'August 2nd, 1:04 in the morning, he sent me this.', { img: 'doc:tomastext' }, 'That’s the last thing anybody ever got from him.', 'This is from the week before. I want you to know what he sounds like.', { voice: 'v_tomas', t: 'Lu! Hey. Tell Mama the stove comes Thursday, and no, she can’t send it back. And give Chispa one treat. One! She’s gonna lie to you and say I said two. Okay. Te quiero. Bye, bye.' }, 'The sheriff said he quit and left town. He left his dog, Sam. He left Chispa.'], do: [['photo', 'doc:tomastext'], ['ev', 'ev_tomas_text'], ['clue', 't0104']], o: [['Juni’s photo shows a truck on that road at 1:12.', 'd']] },
      d: { s: ['Eight minutes.', 'She showed me last June. I couldn’t see it until she turned the brightness all the way up, and then I couldn’t stop seeing it.', 'She was building a case. She kept everything in what she called the specimen box. A locked album. I never saw inside.'], do: [['clue', 'specimens']], o: [['Where is the box?', 'e']] },
      e: { s: ['On her secret account, somewhere. She said the key was something only she’d know, and that I’d guess it if I ever needed to.', 'Sam. Somebody is in her account with you. Right now.', 'Near the end, Juni checked her sessions page every day. Check it.'], end: 1, do: [['set', 'lucia_done']] },
    } },
    threat: { th: 't_8812', start: 'a', n: {
      a: { s: ['Log out. Delete the account.', 'Or someone else in that family goes in the lake.'], o: [['Who is this?', 'b'], ['I’m not going anywhere.', 'b']] },
      b: { end: 1, do: [['set', 'gone8812'], ['toast', 'gh', 'user_8812', 'This account no longer exists.']] },
    } },
    nightjar2: { th: 't_nightjar', start: 'a', n: {
      a: { s: ['now you know why she couldn’t go to the police.'], o: [['Who are you?', 'b'], ['“Couldn’t.” You keep saying it like that.', 'b']] },
      b: { s: ['someone who was on the water that night.', 'ask me again when you know.'], end: 1, do: [['set', 'nj2_done']] },
    } },
    eli: { th: 't_nightjar', start: 'a', n: {
      a: { o: [['You’re Eli Marsh. Slip 14. The Halfmoon.', 'b']] },
      b: { s: ['…', 'took you long enough.', 'yeah. it’s me.'], o: [['You were on the water when she disappeared. You posted a photo at 11:58 and deleted it.', 'c']], p: { map: { ev_eli_photo: 'c' }, fail: 'bx' } },
      bx: { s: ['that’s not what i’m talking about and you know it.'], o: [['You were on the water when she disappeared.', 'c']], p: { map: { ev_eli_photo: 'c' }, fail: 'bx' } },
      c: { s: ['i deleted it because i was scared. not because i did anything.', 'i helped her with night shoots. she’d be on the dock and i’d hold the boat offshore, engine off, so she could shoot the lanterns from the water side.', 'that night she was going to hand me something to keep safe. i was waiting.'], o: [['What did you see?', 'd']] },
      d: { s: ['a flashlight coming down the dock. big guy. work vest.', 'i heard her yelling. i think she said your name. on the phone.', 'then the flashlight went in the water. then she did.'], o: [['It was Hank Dorsey. I heard her voicemail.', 'e']] },
      e: { s: ['yeah. dorsey.', 'he stood there with that flashlight on the water for a long time. then he dropped her phone on the dock and walked back to his truck.', 'i took the picture so somebody would have proof. then i posted it, like an idiot, and took it down.'], o: [['Eli. What happened to her?', 'f']] },
      f: { s: ['i got to her.', 'sam, i pulled her out of the water.'], end: 1, do: [['clue', 'alive'], ['set', 'eli_done']] },
    } },
    caleb: { th: 't_caleb', start: 'a', n: {
      a: { o: [['Caleb. It’s Sam. Her sibling.', 'b']] },
      b: { s: ['Sam.', 'I didn’t hurt her. I’ve said it a thousand times. I didn’t hurt her.'], o: [['I know you didn’t hurt Juni.', 'c', { v: ['ck', 1] }], ['Prove it.', 'ch']] },
      c: { s: ['…', 'you’re the first person who’s said that to me in a year.'], o: [['But you did hurt someone. August 2nd, two summers ago.', 'd']] },
      ch: { s: ['i can’t prove a negative. nobody can. ask the internet, they’ve already decided.'], o: [['Then let’s talk about August 2nd instead.', 'd']] },
      d: { s: ['I don’t know what you’re talking about.', 'I was at a party. At my dad’s lake house. Everybody was.'], p: { map: { ev_caleb_sorry: 'e', ev_caleb_party: 'dp' }, fail: 'dx' } },
      dp: { s: ['Yeah. A party. I was seventeen and drunk at a party. Arrest me.', 'That’s not proof of anything.'], p: { map: { ev_caleb_sorry: 'e' }, fail: 'dx' } },
      dx: { s: ['I don’t know what that’s supposed to mean.'], p: { map: { ev_caleb_sorry: 'e', ev_caleb_party: 'dp' }, fail: 'dx' } },
      e: { s: ['where did you get that', 'i deleted that six minutes after i posted it', 'sam. please.'], o: [['Tell me what happened, Caleb.', 'ex2']], p: { map: { ev_workorder: 'f', ev_plate: 'f', ev_nightswim: 'f', ev_deer: 'f' }, fail: 'ex' } },
      ex: { s: ['that doesn’t mean anything.'], p: { map: { ev_workorder: 'f', ev_plate: 'f', ev_nightswim: 'f', ev_deer: 'f' }, fail: 'ex' } },
      ex2: { s: ['nothing happened. i had a bad night. people have bad nights.'], p: { map: { ev_workorder: 'f', ev_plate: 'f', ev_nightswim: 'f', ev_deer: 'f' }, fail: 'ex' } },
      f: { s: ['…', 'so she showed you. she said she would.', 'I gave her the work order, you know. I took it out of Dad’s desk because I couldn’t breathe anymore. I wanted somebody to make me stop lying.', 'Then I told him I’d given it to her. Like an idiot. Like a kid.'], o: [['Tell me what happened on the quarry road.', 'g']] },
      g: { s: ['i can’t type this.', { voice: 'v_caleb', t: 'I was seventeen. I’d had, like, six beers. I took 17 because the keys were on the hook by the door. I didn’t see him. I didn’t see him until he was in the windshield. I called my dad. Dad called Hank. And Hank told me to go home, and go to sleep. So I went home. And I went to sleep.' }, 'A week later everybody said Tomas quit and moved away. And I let them.'], o: [['Where is he, Caleb?', 'h']] },
      h: { s: ['The quarry.', 'Hank put him and his bike in the Ashby Quarry. It’s eighty feet deep.', 'They’re pouring concrete into it at seven this morning. After that he’s just gone. Forever.'], do: [['clue', 'quarry'], ['ev', 'ev_caleb_confession']], o: [['And Lantern Night?', 'i']] },
      i: { s: ['She texted me from the dock. “Last chance to come with me.” So I drove there.', 'Hank’s truck pulled into the lot ahead of me. And I drove away. 11:41. The podcast got that part right.', 'I told the deputies I saw her walking toward the dock. That was true. It just wasn’t all of it.', 'I’ve been a coward twice, Sam.'], o: [['Then don’t be one a third time. Tell Deputy Kim. Today, before seven.', 'j', { v: ['ck', 1] }], ['You’re worse than a coward.', 'jh']] },
      j: { br: [[['v:ck>=2'], 'jy'], [null, 'jn']] },
      jy: { s: ['…', 'yes.', 'yes. i’ll call her. i’ll tell her all of it. before seven, if she picks up.'], end: 1, do: [['set', 'caleb_statement'], ['set', 'caleb_done']] },
      jn: { s: ['i don’t know.', 'i don’t know if i can, sam.'], end: 1, do: [['set', 'caleb_done']] },
      jh: { s: ['yeah.', 'i know what i am. do what you’re going to do.'], end: 1, do: [['set', 'caleb_done']] },
    } },
    juni: { th: 't_ninth', start: 'a', n: {
      a: { s: ['hi sammy.'], o: [['Juni?', 'b'], ['Is this real.', 'b']] },
      b: { s: ['it’s real. it’s me.', { img: 'n_luna' }, 'i’m at the laundromat on 9th. i’ve been working nights here for eleven months.', 'i’m so sorry.'], o: [['You let us think you were dead. Mom leaves the porch light on, Juni.', 'c1', { set: 'juni_angry' }], ['You’re alive. You’re alive.', 'c2']] },
      c1: { s: ['i know.', 'they sent me a picture of your street, sam. your door. your window boxes.', 'i thought if i was dead, they’d have no reason. i’d rather be a ghost than the reason.'], go: 'd' },
      c2: { s: ['i’m alive. i’m a mess, but i’m alive.', 'eli pulled me out and drove me here at four in the morning with a towel and forty dollars.', 'i walk past your building sometimes. your window boxes died in july, by the way.'], go: 'd' },
      d: { o: [['I didn’t answer your call.', 'e']] },
      e: { s: ['i know. i heard it ring out.', 'sam, you don’t get to carry that. i’m the one who stayed gone.', 'i’m the one who scheduled a ghost post as insurance and then couldn’t cancel it, because they had my phone.'], o: [['“You didn’t look hard enough.” Who was it for?', 'f']] },
      f: { s: ['everybody, i guess.', 'but it was never about me.', 'four thousand people joined a group to look for me. there were divers. a podcast. a candlelight vigil.', 'tomas got fourteen likes, sammy. fourteen.', 'nobody looked for him.'], o: [['We’re looking now.', 'g']] },
      g: { s: ['the pour is at seven.', 'you have everything i had, and more. the box. the voicemail. caleb, if he’s brave.', 'don’t send it to the sheriff. abbott is richard’s brother-in-law. he closed both cases himself.', 'dana kim is the only one at that station who ever asked me a real question. and mara quinn at the ledger was supposed to get all of this from me on the 15th.'], do: [['clue', 'kim', 'quinn']], o: [['And you?', 'h']] },
      h: { s: ['i’ll be here. folding other people’s sheets.', 'one more thing. they’ll try to get back in. don’t give anyone anything. not a code. not a word.'], end: 1, do: [['set', 'juni_done']] },
    } },
    safety: { th: 't_safety', start: 'a', n: {
      a: { s: ['Hi Juniper, this is the Glasshouse Safety Team. We’ve detected unusual login activity on your account.', 'To avoid permanent suspension, please confirm ownership by replying with the 6-digit code we just sent to your recovery email. You have 10 minutes.'], o: [['Send them the code from your email', 'bad', { say: '482 913', set: 'phished' }], ['Glasshouse would never ask for that. Report this account.', 'good']] },
      bad: { s: ['Thank you! Your account is now secured.'], end: 1, do: [['set', 'phish_done'], ['wait', 2600], ['lockout']] },
      good: { end: 1, do: [['set', 'phish_refused'], ['set', 'phish_done'], ['sec', 's_nogo'], ['set', 'safety_gone'], ['toast', 'gh', 'Report received', 'glasshouse.safety.team was removed for impersonating Glasshouse.'], ['think', 'Glasshouse doesn’t message you. Someone is still trying the door.']] },
    } },
    momB: { th: 's_mom', start: 'a', n: {
      a: { o: [['Mom. Leave the porch light on tonight. I’ll call you at seven. I have something to tell you, and it’s good.', 'b']] },
      b: { s: ['Good?', 'Sam, nothing has been good in a year.', '…', { voice: 'v_mom', t: 'Okay. Seven o’clock. The light’s on, Sam. It’s always on.' }], end: 1, do: [['sec', 's_mom']] },
    } },
    ninthSam: { th: 's_ninth', start: 'a', n: {
      a: { s: ['they got back in. it’s ok.', 'you kept the box, right? you’ve still got the wall.', 'send it, sammy. before seven.'], end: 1 },
    } },
  };

  /* ---------- triggers ---------- */
  S.trig = [
    { if: ['seen_newpost'], do: [['wait', 1500], ['think', 'It’s been dead for a year. Who has her password?'], ['wait', 2800], ['mail', 'm_reset'], ['wait', 4000], ['dlg', 'momA']] },
    { if: ['reset_done'], do: [['clock', '23:56'], ['acct', 'juni'], ['wait', 900], ['think', 'I’m in. 2,318 notifications.']] },
    { if: ['solved:d_sched'], do: [['wait', 1500], ['think', 'She knew. The night before, she knew something was going to happen to her.'], ['wait', 3000], ['chapter', 1]] },
    { if: ['solved:d_fight'], do: [['wait', 900], ['dlg', 'priya']] },
    { if: ['priya_done'], do: [['wait', 3500], ['dlg', 'nightjar1']] },
    { if: ['nj1_done'], do: [['wait', 2600], ['chapter', 2]] },
    { if: ['solved:d_alibi'], do: [['wait', 900], ['dlg', 'lowe']] },
    { if: ['lowe_done'], do: [['wait', 2600], ['set', 'ns_deleted'], ['clock', '01:12'], ['toast', 'gh', 'mothhours', 'A post was deleted: “Night Swim.”'], ['wait', 1600], ['think', 'I didn’t do that.'], ['wait', 3200], ['chapter', 3]] },
    { if: ['solved:d_tomas'], do: [['wait', 900], ['dlg', 'lucia']] },
    { if: ['gone8812'], do: [['wait', 11000], ['call', 'threat']] },
    { if: ['session_killed'], do: [['wait', 4500], ['dlg', 'threat'], ['wait', 2500], ['think', 'Somebody is very angry that I locked the door.']] },
    { if: ['solved:d_session', 'lucia_done', 'session_killed'], do: [['wait', 3000], ['dlg', 'nightjar2']] },
    { if: ['nj2_done'], do: [['wait', 2600], ['chapter', 4]] },
    { if: ['eli_photo_seen'], do: [['set', 'vm_ready'], ['wait', 1800], ['think', 'She was on the dock when she called me. I have to listen to it. I have to, now.']] },
    { if: ['solved:d_call', 'solved:d_nightjar'], do: [['wait', 1200], ['dlg', 'eli']] },
    { if: ['eli_done'], do: [['wait', 3800], ['chapter', 5]] },
    { if: ['solved:d_driver'], do: [['wait', 900], ['dlg', 'caleb']] },
    { if: ['solved:d_alive'], do: [['wait', 1000], ['photo', 'doc:noteS'], ['open', 'photos', 'doc:noteS'], ['wait', 1500], ['think', 'She’s alive. She’s ten minutes from my apartment.'], ['wait', 12000], ['chapter', 6]] },
    { if: ['juni_done'], do: [['wait', 3500], ['mail', 'm_code2'], ['wait', 2500], ['dlg', 'safety'], ['wait', 1500], ['dlg', 'momB']] },
    { if: ['lockedout'], do: [['wait', 2200], ['dlg', 'ninthSam']] },
    { if: ['ch>=1', 'seen_pinned', '!ev:ev_cider'], do: [['wait', 2600], ['think', 'Last photo at 9:41. Caleb sees her at 11:30. Nobody says where she was in between.']] },
    { if: ['ev:ev_cider', '!solved:d_fight'], do: [['wait', 1600], ['think', 'That’s Priya. They’re fighting. Priya never told anybody they had a fight.']] },
    { if: ['caleb_done', '!solved:d_alive'], do: [['wait', 3200], ['think', 'One thing still doesn’t fit. I never asked for that reset link. Somebody else did.']] },
  ];

  /* ---------- case file ---------- */
  S.recip = [
    { id: 'kim', n: 'Deputy Dana Kim', d: 'Her personal email, not the station’s', req: ['clue:kim'] },
    { id: 'quinn', n: 'Mara Quinn', d: 'Reporter, The Halcott Ledger', req: ['clue:quinn'] },
    { id: 'abbott', n: 'Sheriff Roy Abbott', d: 'Wren Hollow Sheriff’s Office' },
    { id: 'lucia', n: 'Lucia Reyes', d: 'Tomas’s sister', req: ['clue:lucia'] },
    { id: 'priya', n: 'The Juni Files', d: 'Priya’s podcast, 31k listeners' },
    { id: 'public', n: 'Post it publicly', d: 'On juniper.hale, to 2,481 neighbors' },
  ];
  S.keyNames = { photo: 'The photograph', money: 'Who paid', tomas: 'Tomas’s last text', voice: 'Juni’s voicemail', threat: 'The threat', caleb: 'Caleb’s own words' };

  /* ---------- endings ---------- */
  S.endings = {
    daylight: { t: 'Daylight', scene: 'twoLanterns', pic: ['ju_sky', 'Sent from Juni', 'look. daylight.'], sec: 's_daylight', p: (c) => [
      '6:12 AM. Deputy Dana Kim reads your file in her cruiser on the shoulder of Route 9, with the flares still burning. At 6:20 she calls the State Police. Not her boss.',
      '6:52 AM. The first concrete truck is backing toward the edge of the Ashby Quarry when two state cruisers block Quarry Road. Hank Dorsey is still holding his coffee.',
      'At 9:15, Caleb Voss walks into the State Police barracks in Marlow and asks for Deputy Kim by name. Richard Voss’s lawyer arrives at 9:40. By lunch, Sheriff Abbott is on administrative leave.',
      c.quinn ? 'Mara Quinn’s story goes up at 10:02 under one headline: THE OTHER MISSING PERSON. Tomas Reyes’s name is at the top of it. It is the first time his name has been near the top of anything.' : null,
      'Divers go into the quarry that afternoon. Lucia Reyes stands at the fence the whole time and won’t let anyone hold an umbrella over her.' + (c.lucia ? ' She is there because you told her first.' : ''),
      c.phished ? 'Somewhere in the middle of all of it, someone changes the password on juniper.hale and deletes everything. It doesn’t matter. You had already taken what mattered.' : null,
      'At seven, you call your mother. You tell her to sit down. You tell her to leave the porch light on one more night, because someone is coming home.',
      'One year later. Lantern Night. Two lanterns go up from the end of the Cutter’s Point dock: one yellow, one white. Juni posts for the first time in two years. It says: “we looked.”',
    ] },
    firstlight: { t: 'First Light', scene: 'quarryDawn', p: (c) => [
      c.kim ? 'Deputy Kim calls you at 6:31. “This is a lot,” she says. “It isn’t enough. Not yet.”' : 'Mara Quinn calls you at 6:31. “This is a lot,” she says. “It isn’t enough to print. Not yet.”',
      'She gets the pour stopped anyway, “pending review,” at 6:58, two minutes before the trucks were due to roll. Richard Voss calls it a smear before breakfast. His lawyers call the photograph a fabrication before lunch.',
      c.statement ? 'Caleb Voss comes forward at noon. It helps. It doesn’t help enough, fast enough.' : 'Caleb Voss doesn’t come forward. Not that day. Not that week.',
      c.public ? 'You also posted it publicly. The internet does what the internet does. The case survives it, mostly.' : null,
      c.phished ? 'Before nine, someone gets back into juniper.hale and wipes it. You already had what mattered.' : null,
      'It takes the state three weeks to get a warrant for the quarry. They find Tomas Reyes’s bicycle first. Then they find him.',
      'Juni stays in Halcott a while longer. But one Sunday she calls Mom, and Mom drops the phone, and picks it up again, and doesn’t hang up for four hours.',
      'She asks if the porch light still works.',
    ] },
    wildfire: { t: 'Wildfire', scene: 'release', p: (c) => [
      'By 5:30 AM the post has forty thousand shares. By six it has a hashtag. By 6:15 somebody has posted Caleb Voss’s home address, and somebody else has posted the wrong one.',
      'Richard Voss’s lawyers are awake. They call the photograph a hoax, the work order a forgery, and the voicemail “a grieving family’s fantasy.” Half the internet believes them by noon.',
      'The pour goes ahead at 7:00 while people argue in the comments about compression artifacts.',
      'Tomas Reyes is found eleven months later, when a lawsuit forces the state to core-drill the spa foundation. Lucia’s post that day gets four hundred thousand likes. She doesn’t read any of them.',
      'Juni closes her account that night. It asks if she’s sure. It asks twice.',
    ] },
    still: { t: 'Still Water', scene: 'concrete', p: (c) => [
      'Sheriff Abbott thanks you for your diligence at 5:41 AM, in an email two lines long. At 5:44 his phone calls Richard Voss’s phone. You will never be able to prove that part.',
      'The trucks start pouring at 6:10, fifty minutes early. By seven the Ashby Quarry is smooth and pale and level.',
      'At 8:02, juniper.hale is suspended for violating community guidelines. The specimen box goes with it.',
      c.quinn || c.kim ? 'What you sent to the others arrives in a world where the evidence is already under concrete. Without a body, it’s a story about a story.' : null,
      'Juni stays in Halcott. She’s careful now. More careful.',
      'The next August, Lucia posts his picture again. It gets fourteen likes.',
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
    s_mom: ['Seven o’clock', 'Told Mom to leave the light on.'],
    s_daylight: ['Two lanterns', 'Reached Daylight.'],
  };
})();
