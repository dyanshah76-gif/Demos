# Battle Lines

A war game about where you put your troops, blue against red. Play it: https://dyanshah76-gif.github.io/Demos/battle-lines/

What is in it: a campaign told as a story in several wars, Conquest (your own war on a map), quick battles against the computer,
two players on one phone or online, a book of all troops, and a film of every battle.

- `index.html` is the whole game. It is built from `src/`, so change the sources and run `node build.mjs`.
- `node build.mjs claude <file>` builds the version for a Claude artifact. The only difference is where progress is saved.
- `version.json` holds the number of the newest version. An open game reads it now and then, and loads the new one by itself.
- `node test/save_unit.mjs` checks the save rules.
- `HALAL.md` is the list of rules that every change is checked against.

## Playing online

Two players, each on his own phone: one makes a room, the other one opens the link (`#play=CODE`). There is no server. The messages go
through free public relays (Nostr, and MQTT as a reserve), several at the same time, locked with a key made from the room code. No names,
no chat. Only the armies and the orders travel: both phones work out the same battle, step by step, and compare it every few seconds.
That is why `src/sim.js` has its own sin, cos and atan2. See `src/net.js`.

- `test/net.html` shows which relays a browser can reach.
- `test/two.html` lets two copies of the game play against each other over the real relays.

## Where the progress is saved

On this website: in the player's browser, twice (localStorage and IndexedDB). Nothing is sent anywhere.

- On an iPhone, Safari deletes it after a week without playing. A game on the Home Screen keeps it, so the game tells players to put it there. The page's address carries the progress, so the new icon starts with it.
- "Copy my save" gives a link that brings the progress back on any phone.

In a Claude artifact: in the player's own Claude account. See `src/save.js`.

The sounds are real recordings from the free game [0 A.D.](http://www.wildfiregames.com/) by Wildfire Games, cut and layered by `audio/make.py`.
They are under [CC BY-SA 3.0](http://creativecommons.org/licenses/by-sa/3.0/), see `audio/CREDITS.md`. There is no music.

The fonts are Dela Gothic One and M PLUS 1p, under the SIL Open Font License (`fonts/OFL.txt`).
