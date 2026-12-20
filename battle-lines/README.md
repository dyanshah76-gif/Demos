# Battle Lines

A war game about where you put your troops, blue against red. Play it: https://dyanshah76-gif.github.io/Demos/battle-lines/

- `index.html` is the whole game. It is built from `src/`, so change the sources and run `node build.mjs`.
- `node build.mjs claude <file>` builds the version for a Claude artifact. The only difference is where progress is saved.
- `node test/save_unit.mjs` checks the save rules.
- `HALAL.md` is the list of rules that every change is checked against.

## Where the progress is saved

On this website: in the player's browser, twice (localStorage and IndexedDB). Nothing is sent anywhere.

- On an iPhone, Safari deletes it after a week without playing. A game on the Home Screen keeps it, so the game tells players to put it there. The page's address carries the progress, so the new icon starts with it.
- "Copy my save" gives a link that brings the progress back on any phone.

In a Claude artifact: in the player's own Claude account. See `src/save.js`.

The sounds are real recordings from the free game [0 A.D.](http://www.wildfiregames.com/) by Wildfire Games, cut and layered by `audio/make.py`.
They are under [CC BY-SA 3.0](http://creativecommons.org/licenses/by-sa/3.0/), see `audio/CREDITS.md`. There is no music.

The fonts are Dela Gothic One and M PLUS 1p, under the SIL Open Font License (`fonts/OFL.txt`).
