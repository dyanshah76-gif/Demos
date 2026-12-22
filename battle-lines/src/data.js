/* ================= TROOPS =================
   All distances are in "steps". A squad fills one square (6 x 5 steps).
   cour = courage: roughly the share of losses a squad accepts before it runs.
   block = [chance to block a blow, chance to block an arrow] from the front. */
const F = { cols: 7, rows: 4, cw: 6, cd: 5, gap: 13, hw: 30, hl: 46, mix: .4, iron: [4, 10, .55],
  rain: [.7, .5, .6], /* in the rain: reach and strength of bows, strength of a charge */
  wind: { arrow: .3, pebble: .3, bolt: .15, jav: .12 }, /* how much the wind helps or hurts a shot */
  over: .6, push: .2, /* pikes over the shoulders of friends, and how often a pike throws a man back */
  wake: 2.5, ford: 15, drink: .22,
  wall: [1700, 2300, .6, 3.2, 220], /* strength of a gate and of a piece of wall, how strong wood is, what a stone does to it, what a fire pot does to a gate */
  dark: [11, 9], /* at night: how far shooters see, and how far a camp fire shines */
  pull: [9, 14, .62, 7, 12, .55], /* one squad steps back: how far, how far for riders and shooters, how fast, what it costs in courage, seconds until the next time, how well they hit meanwhile */
  wide: [1.15, 1.6, 1, 1.15], deep: [.76, .45, 1.4, .83, 1.2], /* a thin line: fear from the front and from the side. Deep ranks: fear, how fast they turn, how hard they push. The last numbers: blows from the front (and from the side) */
  spring: [24, 1.5, 12, 3.5, 2.5], /* hidden men: how near, strength of the first blows, fright, how long, disorder */
  fed: [.014, .85], dart: [9, .32, .86], /* arrows from the pack horses, loading time. The great bolt: how deep, how wide, what is left after each man */
  same: 3, more: .25 }; /* the first three squads of a kind cost the normal price, every further one a quarter more than the one before */

/* damage kind -> armour class */
const ARM = {
  cut:    { none: 1,   light: .9,   medium: .75, heavy: .42, beast: .6,  wood: 1 },
  pierce: { none: 1,   light: .95,  medium: .8,  heavy: .6,  beast: 1.2, wood: .8 },
  arrow:  { none: 1,   light: .88,  medium: .66,  heavy: .16, beast: .4,  wood: .1 },
  bolt:   { none: 1,   light: .95,  medium: 1,   heavy: 1.25, beast: .9, wood: .3 },
  crush:  { none: 1,   light: 1,    medium: .95, heavy: .95, beast: 1.05, wood: 1.4 },
  stone:  { none: 1.2, light: 1.2,  medium: 1.1, heavy: 1,   beast: .8,  wood: 1.4 },
  jav:    { none: 1,   light: .95,  medium: .85, heavy: .5,  beast: 1.1, wood: .4 },
  ball:   { none: 1,   light: 1,    medium: 1,   heavy: 1.1, beast: .9,  wood: .5 },
  fire:   { none: 1.1, light: 1,    medium: .9,  heavy: .7,  beast: .8,  wood: 3.2 },
  pebble: { none: 1,   light: .85,  medium: .55, heavy: .2,  beast: .5,  wood: .1 },
  rkt:    { none: 1.1, light: 1,    medium: .8,  heavy: .3,  beast: .6,  wood: .5 }
};

const U = {
  levy: {
    name: 'Levy', short: 'Levy', cost: 40, men: 12, form: [4, 1.4, 1.45], hp: 66, arm: 'none', dmg: 11, kind: 'cut', every: 1.3,
    reach: 1.4, speed: 2.7, block: [0, 0], cour: 58, mass: 1, r: .55, foot: 1, act: 'slash',
    line: 'Farmers with pitchforks. They cost little and lose heart early.',
    place: 'Beside stronger squads, to fill the line. Never alone on a wing: they run early.',
    good: [], bad: ['archer', 'crossbow', 'harcher'], goodT: 'Nobody. But twelve men for 40 gold can close a gap'
  },
  sword: {
    name: 'Swordsmen', short: 'Swords', cost: 80, men: 9, form: [3, 1.75, 1.6], hp: 96, arm: 'medium', dmg: 17, kind: 'cut', every: 1.1,
    reach: 1.35, speed: 2.6, block: [.32, .4], cour: 75, mass: 1.2, r: .6, foot: 1, act: 'slash', vs: { spear: 1.45, hook: 1.6 },
    line: 'Sword and round shield. Good at everything, best at nothing.',
    place: 'Front line, in the middle. They stand between the enemy and everyone else.',
    good: ['spear', 'archer', 'scout'], bad: ['knight', 'elephant', 'axe']
  },
  spear: {
    name: 'Spearmen', short: 'Spears', cost: 80, men: 9, form: [3, 1.75, 1.5], hp: 92, arm: 'light', dmg: 13, kind: 'pierce', every: 1.25,
    reach: 2.7, speed: 2.4, block: [.18, .3], cour: 72, mass: 1.2, r: .6, foot: 1, act: 'thrust', vs: { horse: 2.1, beast: 1.5 }, brace: 150,
    line: 'A wall of points. A horse that rides into it from the front is finished.',
    place: 'Wherever you expect horses: often the wings. Order them to hold, so the spears are ready.',
    good: ['scout', 'lancer', 'elephant'], bad: ['sword', 'axe', 'knight']
  },
  shield: {
    name: 'Shield-bearers', short: 'Shields', cost: 90, men: 9, form: [3, 1.75, 1.5], hp: 120, arm: 'medium', dmg: 10, kind: 'cut', every: 1.35,
    reach: 1.3, speed: 2.2, block: [.45, .88], cour: 84, mass: 1.8, r: .62, foot: 1, act: 'slash',
    line: 'Tower shields. They kill slowly but they stop almost every arrow, also for the squad behind them.',
    place: 'Front line, right in front of the squad you want to keep alive.',
    good: ['archer', 'harcher', 'crossbow'], bad: ['axe', 'elephant', 'sword']
  },
  axe: {
    name: 'Axemen', short: 'Axes', cost: 95, men: 8, form: [3, 1.8, 1.7], hp: 98, arm: 'none', dmg: 31, kind: 'crush', every: 1.2,
    reach: 1.45, speed: 3.2, block: [0, 0], cour: 80, mass: 1.1, r: .6, foot: 1, act: 'over', breaks: 1,
    line: 'Two-handed axes, no armour. They split shields and steel, if they get there.',
    place: 'Second line, behind shields, then into the enemy knights. Arrows cut them down in the open.',
    good: ['shield', 'sword', 'knight'], bad: ['harcher', 'archer', 'lancer']
  },
  knight: {
    name: 'Knights', short: 'Knights', cost: 200, men: 6, form: [3, 1.95, 1.9], hp: 245, arm: 'heavy', dmg: 39, kind: 'cut', every: 1.3,
    reach: 1.6, speed: 1.9, block: [.2, .4], cour: 95, mass: 2.2, r: .68, foot: 1, act: 'over', size: 1.12,
    line: 'Full plate and a great sword. Arrows bounce off. But nobody fights in that much iron for long: after a while their blows get slow.',
    place: 'Middle of the front line, where the fight will be hardest. They arrive late if they start behind.',
    good: ['sword', 'spear', 'archer'], bad: ['crossbow', 'lancer', 'axe']
  },
  archer: {
    name: 'Archers', short: 'Archers', cost: 90, men: 9, form: [3, 1.75, 1.5], hp: 55, arm: 'none', dmg: 6, kind: 'cut', every: 1.4,
    reach: 1.2, speed: 2.7, block: [0, 0], cour: 45, mass: .9, r: .55, foot: 1, act: 'bow', soft: 1,
    range: 31, shot: 30, sk: 'arrow', pv: 24, arc: .24, acc: .95, load: 2.5, ammo: 14,
    line: 'They shoot high, over the heads of friends. In a hand fight they are dead in seconds.',
    place: 'Second or third line, behind someone solid. In front, or on an open wing, they are lost.',
    good: ['levy', 'harcher', 'axe'], bad: ['shield', 'lancer', 'knight', 'scout']
  },
  crossbow: {
    name: 'Crossbowmen', short: 'Crossbows', cost: 115, men: 8, form: [4, 1.45, 1.5], hp: 66, arm: 'light', dmg: 7, kind: 'cut', every: 1.4,
    reach: 1.2, speed: 2.4, block: [0, .25], cour: 55, mass: 1, r: .55, foot: 1, act: 'xbow', soft: 1,
    range: 24, shot: 42, sk: 'bolt', pv: 46, arc: .02, acc: .5, load: 4.8, ammo: 12, direct: 1,
    line: 'Bolts go through plate. But they shoot straight: a friend in front blocks them.',
    place: 'Front line or a gap between squads, with solid troops on both sides. They step back when the enemy comes.',
    good: ['knight', 'harcher', 'elephant'], bad: ['shield', 'sword', 'scout']
  },
  catapult: {
    name: 'Catapult', short: 'Catapult', cost: 190, men: 1, form: [1, 1, 1], hp: 420, arm: 'wood', dmg: 4, kind: 'cut', every: 2,
    reach: 1, speed: .9, block: [0, 0], cour: 999, mass: 9, r: 1.9, act: 'siege', soft: 1, siege: 1,
    range: 58, minr: 15, shot: 115, sk: 'stone', pv: 18, arc: .42, acc: 1.5, load: 7.2, ammo: 9, splash: 3.6,
    line: 'One stone can flatten half a squad. It does not care whose squad it is.',
    place: 'Last line. Deadly against packed armies, useless against spread ones. Guard it from fast riders.',
    good: [], bad: ['scout', 'lancer'], goodT: 'Squads that stand close together'
  },
  scout: {
    name: 'Scouts', short: 'Scouts', cost: 100, men: 5, form: [3, 1.95, 2.7], hp: 120, arm: 'light', dmg: 19, kind: 'cut', every: 1,
    reach: 1.5, speed: 7.6, block: [.15, .2], cour: 62, mass: 2, r: .95, horse: 1, act: 'slash', vs: { soft: 1.5 }, charge: 24, hunt: 1,
    line: 'Light riders, the fastest troops on the field. They hunt archers and catapults.',
    place: 'On the edge of a wing, with the order to go around. Keep them away from spears.',
    good: ['archer', 'crossbow', 'harcher'], bad: ['spear', 'elephant', 'lancer']
  },
  lancer: {
    name: 'Lancers', short: 'Lancers', cost: 230, men: 5, form: [3, 2, 2.9], hp: 230, arm: 'heavy', dmg: 22, kind: 'pierce', every: 1.2,
    reach: 2, speed: 6, block: [.2, .35], cour: 88, mass: 3.4, r: 1, horse: 1, act: 'lance', charge: 112,
    line: 'Armoured horse and long lance. The first hit breaks lines, then they need help.',
    place: 'On a wing with free ground ahead: no run-up, no charge. Or keep them in reserve and hit from behind.',
    good: ['archer', 'knight', 'axe'], bad: ['spear', 'elephant', 'camel']
  },
  harcher: {
    name: 'Horse archers', short: 'Horse bows', cost: 150, men: 5, form: [3, 1.95, 2.7], hp: 130, arm: 'light', dmg: 10, kind: 'cut', every: 1.2,
    reach: 1.4, speed: 7, block: [.1, .15], cour: 60, mass: 2, r: .95, horse: 1, act: 'bow', kite: 1,
    range: 22, shot: 25, sk: 'arrow', pv: 25, arc: .16, acc: .7, load: 1.8, ammo: 24,
    line: 'They shoot, ride away, and shoot again. Slow troops never catch them.',
    place: 'On a wing with room to ride. Archers outrange them and scouts catch them.',
    good: ['axe', 'levy', 'hook'], bad: ['shield', 'lancer', 'crossbow']
  },
  elephant: {
    name: 'War elephant', short: 'Elephant', cost: 260, men: 1, form: [1, 1, 1], hp: 1750, arm: 'beast', dmg: 36, kind: 'crush', every: 1.35,
    reach: 1.6, speed: 3.1, block: [0, 0], cour: 90, mass: 14, r: 2.1, beast: 1, act: 'stomp', area: 2.8,
    line: 'Horses refuse to go near it. Badly hurt, it panics and tramples everyone, your men too.',
    place: 'Front line, straight at packed foot soldiers, with nobody right behind it.',
    good: ['lancer', 'scout', 'sword'], bad: ['spear', 'javelin', 'crossbow']
  },
  banner: {
    name: 'Banner guard', short: 'Banner', cost: 100, men: 4, form: [1, 1, 1], slots: [[0, -.2], [-1.7, .5], [1.7, .5], [0, 1.7]], hp: 120, arm: 'medium', dmg: 13, kind: 'cut', every: 1.2,
    reach: 1.4, speed: 2.6, block: [.4, .5], cour: 95, mass: 1.3, r: .6, foot: 1, act: 'flag', mate: 'guard', aura: 12,
    line: 'The flag everyone looks at. Squads near it fight harder and run later.',
    place: 'Right behind the middle of the line, where it reaches the most squads.',
    good: [], bad: [], goodT: 'Every squad near it fights 10% harder and runs later', badT: 'Anyone who reaches it'
  },
  javelin: {
    name: 'Javelin men', short: 'Javelins', cost: 100, men: 9, form: [3, 1.75, 1.6], hp: 86, arm: 'light', dmg: 14, kind: 'cut', every: 1.1,
    reach: 1.35, speed: 3, block: [.22, .4], cour: 70, mass: 1.1, r: .58, foot: 1, act: 'slash', might: .46,
    range: 12.5, shot: 35, sk: 'jav', pv: 26, arc: .1, acc: .5, load: 1.7, ammo: 1.99,
    line: 'Two javelins each, then hand to hand. A javelin that hits a shield stays in it, and that shield is useless.',
    place: 'Front line, opposite their shields. They throw just before the lines meet.',
    good: ['shield', 'elephant', 'levy'], bad: ['knight', 'lancer']
  },
  pike: {
    name: 'Pikemen', short: 'Pikes', cost: 120, men: 12, form: [4, 1.4, 1.3], hp: 82, arm: 'light', dmg: 14, kind: 'pierce', every: 1.5,
    reach: 6.4, speed: 1.9, block: [.1, .3], cour: 80, mass: 1.4, r: .56, foot: 1, act: 'thrust', vs: { horse: 2.6, beast: 2 }, brace: 120, pike: 1,
    line: 'Pikes so long that they fight over the shoulders of the squad in front of them. Slow to turn, helpless from the side.',
    place: 'Second line, right behind men who hold. Or in front, when both their sides are safe.',
    good: ['lancer', 'knight', 'sword'], bad: ['javelin', 'gunner', 'catapult']
  },
  camel: {
    name: 'Camel riders', short: 'Camels', cost: 130, men: 5, form: [3, 2, 2.8], hp: 185, arm: 'light', dmg: 20, kind: 'pierce', every: 1.15,
    reach: 2.1, speed: 5, block: [.15, .25], cour: 80, mass: 2.6, r: 1, horse: 1, camel: 1, act: 'slash', vs: { horse: 1.7 }, stink: 11,
    line: 'Horses cannot stand the smell. Near a camel they slow down, lose their courage and never charge.',
    place: 'On a wing, in front of their riders. One squad can spoil a whole attack.',
    good: ['lancer', 'scout', 'harcher'], bad: ['spear', 'pike', 'javelin']
  },
  gunner: {
    name: 'Handgunners', short: 'Guns', cost: 140, men: 8, form: [4, 1.45, 1.5], hp: 70, arm: 'none', dmg: 7, kind: 'cut', every: 1.4,
    reach: 1.2, speed: 2.4, block: [0, 0], cour: 62, mass: 1, r: .55, foot: 1, act: 'xbow', soft: 1,
    range: 25, shot: 62, sk: 'ball', pv: 80, arc: .01, acc: .75, load: 7.6, ammo: 8, direct: 1, bang: 1,
    line: 'No shield stops the ball, and the noise does the rest: men lose heart, and animals panic.',
    place: 'Front line or a gap, with something solid on both sides. Loading takes them a very long time.',
    good: ['knight', 'shield', 'elephant'], bad: ['axe', 'archer', 'catapult']
  },
  wagon: {
    name: 'War wagons', short: 'Wagons', cost: 180, men: 3, slots: [[-2, 0], [0, 0], [2, 0]], hp: 460, arm: 'wood', dmg: 0, kind: 'cut', every: 9,
    reach: .2, speed: 0, block: [0, 0], cour: 999, mass: 60, r: 1.3, act: 'siege', siege: 1, fort: 1, many: 'carts',
    range: 23, shot: 44, sk: 'bolt', pv: 46, arc: .03, acc: .6, load: 2.1, ammo: 40,
    line: 'Three carts chained together, with crossbows behind the planks. Once they stand, they never move again.',
    place: 'Front line, exactly where the enemy wants to go. They also stop arrows for the squad behind them.',
    good: ['lancer', 'scout', 'harcher'], bad: ['axe', 'shield', 'catapult']
  },
  fire: {
    name: 'Smoke throwers', short: 'Smoke', cost: 160, men: 6, form: [3, 1.9, 1.7], hp: 90, arm: 'light', dmg: 8, kind: 'cut', every: 1.3,
    reach: 1.3, speed: 2.7, block: [0, .1], cour: 62, mass: 1, r: .57, foot: 1, act: 'over', soft: 1, might: .55,
    range: 14, shot: 18, sk: 'pot', pv: 15, arc: .42, acc: .9, load: 4.4, ammo: 4,
    line: 'Pots of thick smoke. Men cough in it and lose strength and courage, and no animal wants to go near it. It troubles your men too.',
    place: 'Second line, behind men who hold. They throw over their heads.',
    good: ['shield', 'elephant', 'sword'], bad: ['archer', 'knight', 'catapult']
  },
  surgeon: {
    name: 'Field surgeons', short: 'Surgeons', cost: 120, men: 4, slots: [[-1.3, -.5], [1.3, -.5], [-1.3, 1.2], [1.3, 1.2]], hp: 100, arm: 'light', dmg: 6, kind: 'cut', every: 1.4,
    reach: 1.2, speed: 2.8, block: [0, 0], cour: 62, mass: 1, r: .56, foot: 1, act: 'slash', soft: 1, heal: 9.5,
    line: 'They bandage the wounded, and some of them can fight again.',
    place: 'Right behind the squads that do the hardest work.',
    good: [], bad: ['scout', 'catapult'], goodT: 'Long fights. The longer it takes, the more they are worth'
  },
  rocket: {
    name: 'Rocket cart', short: 'Rockets', cost: 200, men: 1, form: [1, 1, 1], hp: 320, arm: 'wood', dmg: 4, kind: 'cut', every: 2,
    reach: 1, speed: .9, block: [0, 0], cour: 999, mass: 8, r: 1.7, act: 'siege', soft: 1, siege: 1, might: .85,
    range: 42, minr: 12, shot: 56, sk: 'rkt', pv: 34, arc: .3, acc: 1, load: 22, ammo: 3, salvo: 80, wide: 7.3, bang: 1,
    line: 'Eighty rockets in one breath. Then nothing for a long time.',
    place: 'Line 2 or 3, right behind men who hold. It waits for a crowd, so let them come close together.',
    good: ['levy'], bad: ['knight', 'elephant', 'lancer'], goodT: 'A crowd'
  },

  sling: {
    name: 'Slingers', short: 'Slings', cost: 60, men: 6, form: [3, 2.2, 2], hp: 56, arm: 'none', dmg: 6, kind: 'cut', every: 1.3,
    reach: 1.2, speed: 4.1, block: [0, .66], cour: 52, mass: .9, r: .52, foot: 1, act: 'over', soft: 1, kite: 1, dodge: 1, bait: 1, might: .28,
    range: 18, shot: 15, sk: 'pebble', pv: 27, arc: .14, acc: .6, load: 1.9, ammo: 24,
    line: 'Quick men with slings. They jump out of the way of most arrows, and no archer can stop himself from aiming at them.',
    place: 'In front, or on a wing. While the enemy shoots at them, he does not shoot at anybody else.',
    good: ['archer', 'harcher', 'levy'], bad: ['scout', 'lancer', 'sword']
  },
  hook: {
    name: 'Hook men', short: 'Hooks', cost: 100, men: 8, form: [3, 1.8, 1.6], hp: 90, arm: 'light', dmg: 18, kind: 'pierce', every: 1.25,
    reach: 2.8, speed: 2.7, block: [.1, .15], cour: 74, mass: 1.2, r: .6, foot: 1, act: 'thrust', vs: { horse: 1.9, shield: 1.4 }, hook: .4, brace: 45,
    line: 'Long poles with a hook. They pull shields down and riders out of the saddle.',
    place: 'Opposite their shield-bearers, with archers behind. When the shields are down, the arrows go through.',
    good: ['shield', 'lancer', 'scout'], bad: ['sword', 'harcher', 'axe']
  },
  mantlet: {
    name: 'Rolling walls', short: 'Walls', cost: 110, men: 2, slots: [[-1.55, 0], [1.55, 0]], hp: 430, arm: 'wood', dmg: 0, kind: 'cut', every: 9,
    reach: .2, speed: 2.1, block: [0, 0], cour: 999, mass: 40, r: 1.35, act: 'siege', siege: 1, roll: 1, many: 'walls',
    line: 'Thick planks on wheels, pushed from behind. Nothing that flies gets past them, except stones. They cannot fight.',
    place: 'Front line, with your best men right behind. They walk behind the wall until they are close enough.',
    good: ['archer', 'crossbow', 'harcher'], bad: ['axe', 'catapult', 'elephant']
  },
  staker: {
    name: 'Stake setters', short: 'Stakes', cost: 90, men: 8, form: [4, 1.5, 1.5], hp: 78, arm: 'light', dmg: 15, kind: 'crush', every: 1.2,
    reach: 1.4, speed: 2.7, block: [.05, .15], cour: 66, mass: 1.1, r: .58, foot: 1, act: 'over', stakes: 1,
    line: 'Before the battle they hammer sharpened stakes into the ground in front of your line. Horses run into them. Yours too.',
    place: 'In the column where you expect riders. The stakes stand in front of your first line, the men can stand further back.',
    good: ['lancer', 'scout', 'camel'], bad: ['sword', 'knight', 'archer']
  },
  water: {
    name: 'Water carriers', short: 'Water', cost: 80, men: 4, slots: [[-1.3, -.5], [1.3, -.5], [-1.3, 1.2], [1.3, 1.2]], hp: 84, arm: 'none', dmg: 6, kind: 'cut', every: 1.4,
    reach: 1.2, speed: 3, block: [0, 0], cour: 60, mass: 1, r: .55, foot: 1, act: 'slash', soft: 1, water: 9.5,
    line: 'A man who has had something to drink fights on. Squads near them do not get tired, hit faster, and find their courage again.',
    place: 'In line 2, in the middle, behind the squads that have to hold the longest.',
    good: [], bad: ['scout', 'archer'], goodT: 'Heat, thirst and long fights'
  },

  /* four crafts outside the campaign (EXTRA): quick battle, two players and the map know them from the start */
  ambush: {
    name: 'Hidden men', short: 'Hidden', cost: 120, men: 8, form: [3, 1.8, 1.6], hp: 90, arm: 'light', dmg: 21, kind: 'cut', every: 1.1,
    reach: 1.35, speed: 3.3, block: [.12, .15], cour: 72, mass: 1.1, r: .58, foot: 1, act: 'slash', hide: 1,
    line: 'They lie in the grass, and the enemy does not see them. When somebody turns his back to them, they jump up.',
    place: 'On a wing or a little behind, with the order to hold. The enemy walks past them, and then it is too late.',
    good: ['archer', 'pike', 'crossbow'], bad: ['knight', 'lancer', 'catapult'],
    hist: 'At the river Trebia, in 218 BC, Hannibal hid his brother Mago with two thousand men in the overgrown bed of a stream. They came out behind the Roman army when the fight had begun. So writes Polybius (book 3, chapter 71 and after).'
  },
  mounted: {
    name: 'Riding guards', short: 'Mounted', cost: 155, men: 6, form: [3, 1.95, 2.7], hp: 185, arm: 'medium', dmg: 27, kind: 'cut', every: 1.15,
    reach: 1.5, speed: 6.2, block: [.3, .4], cour: 84, mass: 2.2, r: .95, horse: 1, act: 'slash', dis: 'landed',
    line: 'They ride to the place where they are needed, get off their horses and fight on foot. After that they walk.',
    place: 'On a wing, with the order to go around, or in reserve. Strong foot soldiers who are there in seconds.',
    good: ['archer', 'spear', 'sword'], bad: ['knight', 'axe', 'crossbow'],
    hist: 'At Cannae, in 216 BC, Hannibal\'s riders by the river did not turn and charge again as riders do. They got off their horses and fought on foot, man against man. So writes Polybius (book 3, chapter 115).'
  },
  ballista: {
    name: 'Great crossbow', short: 'Great bolt', cost: 180, men: 1, form: [1, 1, 1], hp: 360, arm: 'wood', dmg: 4, kind: 'cut', every: 2,
    reach: 1, speed: .9, block: [0, 0], cour: 999, mass: 8, r: 1.6, act: 'siege', soft: 1, siege: 1, pierce: 1,
    range: 40, shot: 205, sk: 'dart', pv: 62, arc: .012, acc: .22, load: 5.4, ammo: 12,
    line: 'Its bolt goes through one man, and through the man behind him, and through the next one.',
    place: 'Where no friend stands in front of it. Best against deep ranks, or from the side along a whole line.',
    good: ['pike', 'elephant', 'knight'], bad: ['scout', 'sling', 'catapult'], goodT: 'Men who stand one behind the other',
    hist: 'When Rome was under siege, in 537, a bolt from an engine on a tower hit a man in armour and nailed him to a tree. So writes Procopius (Wars, book 5, chapter 23).'
  },
  supply: {
    name: 'Pack horses', short: 'Arrows', cost: 90, men: 2, slots: [[-1.6, 0], [1.6, 0]], hp: 240, arm: 'light', dmg: 0, kind: 'cut', every: 9, many: 'horses',
    reach: .2, speed: 2.8, block: [0, 0], cour: 70, mass: 4, r: 1, foot: 0, act: 'lance', soft: 1, supply: 11, order: 'lead',
    line: 'Two horses with baskets full of arrows and bolts. Whoever shoots near them never runs out, and loads faster.',
    place: 'In the middle of your shooters, behind men who hold.',
    good: [], bad: ['scout', 'lancer', 'catapult'], goodT: 'Long battles with many shooters',
    hist: 'At Carrhae, in 53 BC, the Romans waited for the Parthian riders to run out of arrows. Then they saw the pack animals that carried new ones. So writes Plutarch in his Life of Crassus (chapter 25).'
  },

  /* commanders: one per army, free */
  leon: {
    name: 'Layth', title: 'The Voice', cmd: 1, cost: 0, men: 5, slots: [[0, 0], [-1.9, 1], [1.9, 1], [-1.5, -1.5], [1.5, -1.5]], hp: 900, arm: 'heavy', dmg: 42, kind: 'cut', every: .95,
    reach: 1.7, speed: 2.9, block: [.35, .5], cour: 999, mass: 2.6, r: .75, foot: 1, act: 'over', mate: 'guard', aura: 15, size: 1.3,
    skill: 'rally', line: 'Keeps the whole army brave.', passive: 'Every squad has +8 courage. His presence reaches further.'
  },
  ren: {
    name: 'Thabit', title: 'The Wall', cmd: 1, cost: 0, men: 5, slots: [[0, 0], [-1.9, 1], [1.9, 1], [-1.5, -1.5], [1.5, -1.5]], hp: 1050, arm: 'heavy', dmg: 34, kind: 'crush', every: 1.1,
    reach: 1.6, speed: 2.5, block: [.55, .75], cour: 999, mass: 3.4, r: .8, foot: 1, act: 'slash', mate: 'guard', aura: 11, size: 1.35,
    skill: 'wall', line: 'For armies that stand and let the enemy come.', passive: 'Spearmen, swordsmen and shield-bearers have +10 courage.'
  },
  kaze: {
    name: 'Faris', title: 'The Storm', cmd: 1, cost: 0, men: 3, slots: [[0, .6], [-2.1, -1], [2.1, -1]], hp: 850, arm: 'heavy', dmg: 36, kind: 'pierce', every: 1,
    reach: 2, speed: 6.4, block: [.3, .4], cour: 999, mass: 4, r: 1.05, horse: 1, act: 'lance', mate: 'rider', aura: 11, size: 1.15, charge: 130,
    skill: 'gallop', line: 'For armies that win on the wings.', passive: 'All your riders are 15% faster and charge 20% harder.'
  },
  haru: {
    name: 'Saqr', title: 'The Hawk', cmd: 1, cost: 0, men: 5, slots: [[0, -.6], [-1.9, 1], [1.9, 1], [-.7, 1.9], [.7, 1.9]], hp: 600, arm: 'medium', dmg: 18, kind: 'cut', every: 1.1,
    reach: 1.4, speed: 2.8, block: [.15, .3], cour: 999, mass: 2, r: .7, foot: 1, act: 'bow', mate: 'guard', aura: 11, size: 1.25,
    range: 33, shot: 60, sk: 'arrow', pv: 30, arc: .2, acc: .3, load: 1.5, ammo: 60,
    skill: 'rain', line: 'For armies that win before the lines meet.', passive: 'Archers and crossbowmen shoot 4 steps further.'
  },

  /* men who stand next to a banner or a commander: never bought alone */
  guard: {
    name: 'Guard', hidden: 1, hp: 135, arm: 'medium', dmg: 18, kind: 'cut', every: 1.1, reach: 1.35, speed: 2.9, block: [.4, .5], mass: 1.3, r: .6, foot: 1, act: 'slash'
  },
  caravan: {
    name: 'Caravan', short: 'Caravan', hidden: 1, cargo: 1, soft: 1, cost: 0, men: 4, slots: [[0, 4.2], [0, 1.4], [0, -1.4], [0, -4.2]], hp: 520, arm: 'none', dmg: 0, kind: 'cut', every: 9, reach: .2, speed: 1.15, block: [0, 0], cour: 999, mass: 5, r: 1, foot: 0, act: 'lance',
    line: 'Four loaded camels on a long road. They cannot fight.', place: '', good: [], bad: []
  },
  landed: { // the riding guards after they got off
    name: 'Riding guards', short: 'Mounted', hidden: 1, men: 6, form: [3, 1.8, 1.6], hp: 185, arm: 'medium', dmg: 27, kind: 'cut', every: 1.15, reach: 1.5, speed: 2.7, block: [.3, .4], cour: 84, mass: 1.5, r: .62, foot: 1, act: 'slash', vs: { spear: 1.3 }, good: ['archer', 'spear', 'sword'], bad: ['knight', 'axe', 'crossbow']
  },
  rider: {
    name: 'Rider', hidden: 1, hp: 150, arm: 'medium', dmg: 22, kind: 'cut', every: 1.1, reach: 1.5, speed: 6.6, block: [.2, .25], mass: 2.4, r: .95, horse: 1, act: 'slash', charge: 40
  },
  /* not troops. Two guests from outside the rules, for the one who knows the secret word (see sim.js and ui.js) */
  dragon: {
    name: 'The dragon', short: 'Dragon', hidden: 1, drg: 1, cost: 0, men: 1, form: [1, 1, 1], hp: 1, arm: 'beast', dmg: 0, kind: 'crush', every: 9, reach: 0, speed: 20, cour: 999, r: 2, id: 'dragon', size: 1, beast: 1,
    line: 'Nothing can touch him. He burns the ground, and everybody runs.', place: 'Anywhere. He does what he wants.', good: [], bad: [], goodT: 'Everybody', badT: 'Nobody'
  },
  solo: {
    name: 'The one-man army', short: 'Solo', hidden: 1, drg: 1, solo: 1, cost: 0, men: 1, form: [1, 1, 1], hp: 1, arm: 'heavy', dmg: 0, kind: 'cut', every: 9, reach: 0, speed: 99, cour: 999, r: 1, id: 'solo', size: 1.3, foot: 1,
    line: 'One man, two swords. You see a flash, and a whole squad falls.', place: 'Anywhere. He does what he wants.', good: [], bad: [], goodT: 'Everybody', badT: 'Nobody'
  }
};
for (const k in U) { U[k].id = k; U[k].size = U[k].size || 1; }

/* what the next squad of a kind costs when there are already n of them. Good men of one craft are hard to find: mix your troops */
const priceOf = (t, n) => Math.round(U[t].cost * (1 + F.more * Math.max(0, n - F.same + 1)) / 5) * 5;
const billOf = list => { const k = {}; let s = 0; for (const q of list) if (!U[q.t].cmd && !U[q.t].hidden) { s += priceOf(q.t, k[q.t] = k[q.t] === undefined ? 0 : k[q.t] + 1); } return s; };

const SHOP = ['levy', 'sword', 'javelin', 'spear', 'pike', 'shield', 'axe', 'knight', 'archer', 'crossbow', 'gunner', 'fire', 'catapult', 'rocket', 'wagon', 'scout', 'camel', 'lancer', 'harcher', 'elephant', 'banner', 'surgeon', 'sling', 'hook', 'mantlet', 'staker', 'water'];
const EXTRA = ['ambush', 'mounted', 'ballista', 'supply']; // not in the campaign, and not counted there
const CMDS = ['leon', 'ren', 'kaze', 'haru'];

const SKILL = {
  rally:  { name: 'Rally', cd: 28, shout: 'Stand with me!', desc: 'Squads that are running turn back, and everyone gets 30 courage.' },
  wall:   { name: 'Shield wall', cd: 26, shout: 'Nobody passes!', desc: 'For 7 seconds your foot soldiers take less than half damage and cannot be pushed back.' },
  gallop: { name: 'Full gallop', cd: 26, shout: 'Ride them down!', desc: 'All riders, reserves included, charge at once: faster and 50% harder for 6 seconds.' },
  rain:   { name: 'Arrow rain', cd: 24, shout: 'Darken the sky!', desc: 'You choose a spot. Three seconds of arrows fall on it. Shields still help against it.', aim: 1 }
};

const ORDERS = {
  advance: { name: 'Advance', tip: 'March and fight the squad in front. Shooters stop as soon as they are in range.' },
  hold:    { name: 'Hold', tip: 'Stand still and let them come: 20% less damage. If the squad beside them is losing, they go and help.' },
  flank:   { name: 'Go around', tip: 'Swing wide around the outside edge and attack from behind.' },
  reserve: { name: 'Reserve', tip: 'Wait for your signal. During the battle, tap the squad to send it in.' },
  flankl:  { name: 'Around left', tip: 'Swing wide around the left edge and attack from behind.' },
  flankr:  { name: 'Around right', tip: 'Swing wide around the right edge and attack from behind.' },
  bait:    { name: 'Give way', tip: 'Stand and hold. A moment after the fight begins they step back, and the enemy walks in between your other squads. A bait.' },
  lead:    { name: 'Stay close', tip: 'Walk just behind your front line and fight only who comes near.' }
};
U.leon.order = U.ren.order = U.kaze.order = U.haru.order = U.banner.order = U.surgeon.order = U.water.order = U.supply.order = 'lead'; U.wagon.order = U.staker.order = U.ambush.order = 'hold';

/* wide or deep: only for foot soldiers who fight hand to hand */
const shapes = t => !!(U[t].form && U[t].foot && !U[t].soft && !U[t].siege && !U[t].cmd && U[t].men > 5 && !U[t].hide);
const formOf = (u, f) => { const F0 = u.form; if (!f || !F0) return F0; const n = u.men; return f === 'w' ? [n > 6 ? Math.ceil(n / 2) : 4, F0[1] * .84, F0[2]] : [n > 9 ? 3 : 2, F0[1], F0[2] * (n > 8 ? .84 : 1)]; };
const SHAPES = { '': { name: 'Square' }, w: { name: 'Wide', tip: 'A wide line: more of them strike at once. But it breaks sooner, most of all from the side.' }, d: { name: 'Deep', tip: 'Deep ranks: they hold longer and push. But fewer strike at once, they turn slowly, and a big stone hits more of them.' } };
/* order and shape of a squad as one sign, for codes and saves */
const SIGN = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ', signOf = (L, q) => SIGN[Math.max(0, L.indexOf(q.o)) + 20 * Math.max(0, ['', 'w', 'd'].indexOf(q.f || ''))], signRead = (L, ch) => { const v = SIGN.indexOf(ch), f = ['', 'w', 'd'][v / 20 | 0]; return f ? { o: L[v % 20], f } : { o: L[v % 20] }; };
const ordersFor = t => U[t].fort ? ['hold'] : U[t].cmd || U[t].order === 'lead' ? ['lead', 'advance', 'hold'] : U[t].siege ? ['advance', 'hold'] : ['advance', 'hold', 'flank', 'reserve', 'flankl', 'flankr', 'tflank', 'tflankl', 'tflankr', 'madvance', 'mflank', 'mflankl', 'mflankr'].concat(shapes(t) ? ['bait'] : []);
const LX = s => s; // marks an English text for the translator (see tools/keys.mjs). It is shown with tr(text)
