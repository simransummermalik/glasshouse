# Glasshouse

A mystery game you play on somebody else's computer, in one night.

It's October 14, 2017. A year ago tonight, Sam Hale's little sister Juni called at 11:48 PM. Sam was at work and let it ring. The next morning her phone was found on a dock, and the town decided she had drowned.

Tonight, Juni's account posted.

You are Sam. You have her social network, her messages, an old webmail inbox, a map, a photo viewer, and until about 5:30 in the morning to work out what happened.

- **Length:** about one to one and a half hours for the story, closer to two if you read everything
- **Endings:** 4
- **Secrets:** 14
- **Players:** 1
- **Sound:** wear headphones, some clues can only be heard

*The game deals with grief, a missing person, a death, and threats of violence. Nothing graphic. Every person, place and website in it is made up.*

## How to run it

Open `index.html` in Chrome, Edge or Firefox. That's all. There is nothing to install and nothing to build.

It works on a phone too, but a computer in full screen is the best way to play.

The game saves by itself in your browser. "Start over" on the title page erases the save.

## How to play

**Look around.** The game is a browser with tabs, like a real one. Read posts and comments, open profiles, search for names, and go through old messages.

| Tab or app | What it's for |
| --- | --- |
| Glasshouse | The social network. Feed, groups, messages, search, settings |
| Mail | Sam's inbox. Voicemails and call recordings land here too |
| Driftback | An archive of old web pages. Good for things people deleted |
| Maps | Look up places and coordinates. Has a satellite view |
| Photos | Zoom in, raise the exposure, click on what you find |
| Reel | Sam's audio editor. It turns up when you need it |

**Look up.** Important things get printed and taped to the wall behind the monitor. Click **Look up** in the taskbar to see it. When something you've found raises a question, Sam pins a note there. Drag red string from the note to the prints that answer it. If you're wrong, the string falls off.

**Talk to people.** They write to you, and you choose what to say. Some of them need to be shown proof first.

**If you're stuck,** click the yellow note in the taskbar. It shows what Sam is trying to do and gives hints, one at a time, starting small.

Drag to move around the wall and scroll to zoom. `Esc` closes things and skips scenes.

## The story

<details>
<summary><b>Full spoilers. This gives away everything, including the endings.</b></summary>

### What really happened

**August 2, 2015.** Caleb Voss, 17 and drunk, takes Truck 17 from his father's company and hits Tomas Reyes, who is walking home on the quarry road. His father, Richard, calls the site foreman, Hank Dorsey. Hank hides Tomas and his bicycle in the flooded Ashby Quarry. Richard pays cash to repair the truck, and everyone is told it hit a deer. Sheriff Abbott, Richard's brother-in-law, closes the case.

At 1:12 that same morning, Juni is across the lake taking a long-exposure photo called *Night Swim*. The truck is in the corner of it. She doesn't notice for months.

**2016.** Her teacher, Mr. Lowe, enters the photo in a contest under his own name and wins. Richard sees it, understands what it shows, and starts asking for the original file. That makes Juni look harder at it. She finds the truck, finds Tomas's sister Lucia, and builds a case on a secret account called mothhours.

**October 14, 2016, Lantern Night.** Juni is due to hand everything to a reporter the next day. The night before, she schedules a post for a year ahead, in case something happens to her. She fights with her best friend Priya, then goes to the dock. Hank follows her there. She calls Sam, who doesn't pick up, and goes into the water. The voicemail keeps recording, and under the wind you can hear Hank phoning Richard.

A friend, Eli, is out on his boat. He pulls her out and drives her to the city. She lets everyone believe she's dead, because Hank had threatened Sam.

**Tonight.** The scheduled post goes up. The quarry, with Tomas still in it, gets filled with concrete at 7 AM, on a Sunday, while nobody is looking.

### How the night goes

| Time | How it opens | What you work out |
| --- | --- | --- |
| 11:48 PM | Juni's call, then a year of Sam's phone going by | Juni wrote the post herself |
| 12:05 AM | Juni's last camcorder tape, from Lantern Night | Why she and Priya fought |
| 12:40 AM | The lamp flickers and a moth gets in | Her secret account, and what Lowe did |
| 1:15 AM | The room goes quiet and Juni is "active now" | What's in the photo, and who else is logged in |
| 2:10 AM | Sam falls asleep, and dreams about the tape | Who nightjar is, and who was on the dock |
| 3:05 AM | Strangers find Sam's number | Who was driving, and that Juni is alive |
| 4:30 AM | The whole wall, end to end | The full order of events, and who to send it to |

### The endings

It comes down to who you send the case to.

- **Daylight:** Deputy Kim or the reporter Mara Quinn, with a strong case, and Caleb persuaded to confess. The pour is stopped, Tomas is found, and Juni comes home.
- **First Light:** Kim or Quinn, but without enough evidence or without Caleb. It works, slowly.
- **Wildfire:** posted publicly and to neither of them. It goes viral and the pour happens anyway.
- **Still Water:** anything that includes Sheriff Abbott. He warns Richard and the trucks start early.

After any ending you can go back to 4:30 AM and choose again.

</details>

## How it's made

Plain HTML, CSS and JavaScript. No framework and no build step.

```
index.html          the page
css/game.css        all the styling
js/story.js         goals, conversations, what triggers what, endings
js/world.js         people, posts, messages, mail, archived pages, places
js/cards.js         the prints and questions on the wall
js/scenes.js        how each part of the night opens
js/engine.js        saves, the clock, conditions, conversations
js/apps.js          Glasshouse, Mail, Driftback, Maps, Photos, Reel
js/wall.js          the wall and the string
js/map.js           the map
js/mapdata.js       roads, water and houses for the map
js/main.js          title page, browser window, taskbar, phone calls, endings
js/art.js           photos, documents and icons
js/snd.js, sfx.js   sound
js/audio.js         list of recordings, with lengths and word timings
js/photos.js        photo sizes
js/credits.js       photo and sound credits, shown in the game
img/                photos, the camcorder tape (tape.mp4) and the dream (dream.mp4)
audio/              recordings, used when the game is on a website
audio/local/        the same recordings, used when you open the file directly
```

To change what people say, start with `story.js` and `world.js`.

### The `.env` file

It holds an ElevenLabs key that was used to make the recordings. The game never reads it and runs fine without it. It's in `.gitignore`, so git won't pick it up. Never commit it or put it on a website.

## Credits

Voices, sound effects and music were generated with [ElevenLabs](https://elevenlabs.io). Nobody was recorded.

Photos are public domain or Creative Commons, and several are composites made for this game. The full list is in `js/credits.js` and under **Photo credits** on the title page. If you share the game, keep those credits with it, because some of the licenses require it.

Juni and the townspeople are models from public domain stock photos. None of them have anything to do with the story. Characters who do something bad don't have a face in the game, on purpose.

The camcorder tape is made from two real lantern festival videos on Wikimedia Commons, by Mike Griffiths and ContributorQ (CC BY 3.0).

The map is built from [OpenStreetMap](https://www.openstreetmap.org/copyright) data (© OpenStreetMap contributors, ODbL) and public domain USGS aerial photos, flipped and renamed so it isn't a real town.
