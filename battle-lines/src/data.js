/* ================= TROOPS =================
   All distances are in "steps". A squad fills one square (6 x 5 steps).
   cour = courage: roughly the share of losses a squad accepts before it runs.
   block = [chance to block a blow, chance to block an arrow] from the front. */
const F = { cols: 7, rows: 4, cw: 6, cd: 5, gap: 13, hw: 30, hl: 46 };

/* damage kind -> armour class */
const ARM = {
  cut:    { none: 1,   light: .9,   medium: .75, heavy: .42, beast: .6,  wood: 1 },
  pierce: { none: 1,   light: .95,  medium: .8,  heavy: .6,  beast: 1.2, wood: .8 },
  arrow:  { none: 1,   light: .88,  medium: .66,  heavy: .2,  beast: .6,  wood: .1 },
  bolt:   { none: 1,   light: .95,  medium: 1,   heavy: 1.25, beast: .9, wood: .3 },
  crush:  { none: 1,   light: 1,    medium: .95, heavy: .95, beast: 1.05, wood: 1.4 },
  stone:  { none: 1.2, light: 1.2,  medium: 1.1, heavy: 1,   beast: .8,  wood: 1.4 }
};

const U = {
  levy: {
    name: 'Levy', short: 'Levy', cost: 40, men: 12, form: [4, 1.4, 1.45], hp: 66, arm: 'none', dmg: 11, kind: 'cut', every: 1.3,
    reach: 1.4, speed: 2.7, block: [0, 0], cour: 58, mass: 1, r: .55, foot: 1, act: 'slash',
    line: 'Farmers with pitchforks. Cheap and scared.',
    place: 'In front of better men, to take the first arrows and the first charge. Never alone on a wing: they run early.',
    good: [], bad: ['archer', 'crossbow', 'harcher'], goodT: 'Nobody. But twelve men for 40 gold take a lot of arrows'
  },
  sword: {
    name: 'Swordsmen', short: 'Swords', cost: 80, men: 9, form: [3, 1.75, 1.6], hp: 96, arm: 'medium', dmg: 17, kind: 'cut', every: 1.1,
    reach: 1.35, speed: 2.6, block: [.32, .4], cour: 75, mass: 1.2, r: .6, foot: 1, act: 'slash', vs: { spear: 1.45 },
    line: 'Sword and round shield. Good at everything, best at nothing.',
    place: 'Front line. They slip past long spears and beat spearmen up close.',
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
    name: 'Shield-bearers', short: 'Shields', cost: 90, men: 9, form: [3, 1.75, 1.5], hp: 130, arm: 'medium', dmg: 10, kind: 'crush', every: 1.35,
    reach: 1.3, speed: 2.2, block: [.5, .88], cour: 84, mass: 1.8, r: .62, foot: 1, act: 'slash',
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
    name: 'Knights', short: 'Knights', cost: 180, men: 6, form: [3, 1.95, 1.9], hp: 245, arm: 'heavy', dmg: 39, kind: 'cut', every: 1.3,
    reach: 1.6, speed: 1.9, block: [.2, .4], cour: 95, mass: 2.2, r: .68, foot: 1, act: 'over', size: 1.12,
    line: 'Full plate and a great sword. Arrows bounce off. Slow and expensive.',
    place: 'Middle of the front line, where the fight will be hardest. They arrive late if they start behind.',
    good: ['sword', 'spear', 'archer'], bad: ['crossbow', 'lancer', 'axe']
  },
  archer: {
    name: 'Archers', short: 'Archers', cost: 90, men: 9, form: [3, 1.75, 1.5], hp: 55, arm: 'none', dmg: 6, kind: 'cut', every: 1.4,
    reach: 1.2, speed: 2.7, block: [0, 0], cour: 45, mass: .9, r: .55, foot: 1, act: 'bow', soft: 1,
    range: 31, shot: 30, sk: 'arrow', pv: 24, arc: .24, acc: .95, load: 2.5, ammo: 20,
    line: 'They shoot high, over the heads of friends. In a hand fight they are dead in seconds.',
    place: 'Second or third line, behind someone solid. In front, or on an open wing, they will be slaughtered.',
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
    place: 'Last line. Murder against packed armies, useless against spread ones. Guard it from fast riders.',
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
    good: ['archer', 'knight', 'axe'], bad: ['spear', 'elephant', 'shield']
  },
  harcher: {
    name: 'Horse archers', short: 'Horse bows', cost: 150, men: 5, form: [3, 1.95, 2.7], hp: 130, arm: 'light', dmg: 10, kind: 'cut', every: 1.2,
    reach: 1.4, speed: 7, block: [.1, .15], cour: 60, mass: 2, r: .95, horse: 1, act: 'bow', kite: 1,
    range: 22, shot: 25, sk: 'arrow', pv: 25, arc: .16, acc: .7, load: 1.8, ammo: 24,
    line: 'They shoot, ride away, and shoot again. Slow troops never catch them.',
    place: 'On a wing with room to ride. Archers outrange them and scouts catch them.',
    good: ['axe', 'levy', 'elephant'], bad: ['shield', 'lancer', 'crossbow']
  },
  elephant: {
    name: 'War elephant', short: 'Elephant', cost: 260, men: 1, form: [1, 1, 1], hp: 1750, arm: 'beast', dmg: 36, kind: 'crush', every: 1.35,
    reach: 1.6, speed: 3.1, block: [0, 0], cour: 90, mass: 14, r: 2.1, beast: 1, act: 'stomp', area: 2.8,
    line: 'Horses refuse to go near it. Badly hurt, it panics and tramples everyone, your men too.',
    place: 'Front line, straight at packed foot soldiers, with nobody right behind it.',
    good: ['lancer', 'scout', 'sword'], bad: ['archer', 'spear', 'harcher']
  },
  banner: {
    name: 'Banner guard', short: 'Banner', cost: 100, men: 4, form: [1, 1, 1], slots: [[0, -.2], [-1.7, .5], [1.7, .5], [0, 1.7]], hp: 120, arm: 'medium', dmg: 13, kind: 'cut', every: 1.2,
    reach: 1.4, speed: 2.6, block: [.4, .5], cour: 95, mass: 1.3, r: .6, foot: 1, act: 'flag', mate: 'guard', aura: 12,
    line: 'The flag everyone looks at. Squads near it fight harder and run later.',
    place: 'Right behind the middle of the line, where it reaches the most squads.',
    good: [], bad: [], goodT: 'Every squad near it fights 10% harder and runs later', badT: 'Anyone who reaches it'
  },

  /* commanders: one per army, free */
  leon: {
    name: 'Leon', title: 'The Voice', cmd: 1, cost: 0, men: 5, slots: [[0, 0], [-1.9, 1], [1.9, 1], [-1.5, -1.5], [1.5, -1.5]], hp: 900, arm: 'heavy', dmg: 42, kind: 'cut', every: .95,
    reach: 1.7, speed: 2.9, block: [.35, .5], cour: 999, mass: 2.6, r: .75, foot: 1, act: 'over', mate: 'guard', aura: 15, size: 1.3,
    skill: 'rally', line: 'Keeps the whole army brave.', passive: 'Every squad has +8 courage. His presence reaches further.'
  },
  ren: {
    name: 'Ren', title: 'The Wall', cmd: 1, cost: 0, men: 5, slots: [[0, 0], [-1.9, 1], [1.9, 1], [-1.5, -1.5], [1.5, -1.5]], hp: 1050, arm: 'heavy', dmg: 34, kind: 'crush', every: 1.1,
    reach: 1.6, speed: 2.5, block: [.55, .75], cour: 999, mass: 3.4, r: .8, foot: 1, act: 'slash', mate: 'guard', aura: 11, size: 1.35,
    skill: 'wall', line: 'For armies that stand and let the enemy come.', passive: 'Spearmen, swordsmen and shield-bearers have +10 courage.'
  },
  kaze: {
    name: 'Kaze', title: 'The Storm', cmd: 1, cost: 0, men: 3, slots: [[0, .6], [-2.1, -1], [2.1, -1]], hp: 850, arm: 'heavy', dmg: 36, kind: 'pierce', every: 1,
    reach: 2, speed: 6.4, block: [.3, .4], cour: 999, mass: 4, r: 1.05, horse: 1, act: 'lance', mate: 'rider', aura: 11, size: 1.15, charge: 130,
    skill: 'gallop', line: 'For armies that win on the wings.', passive: 'All your riders are 15% faster and charge 20% harder.'
  },
  haru: {
    name: 'Haru', title: 'The Hawk', cmd: 1, cost: 0, men: 5, slots: [[0, -.6], [-1.9, 1], [1.9, 1], [-.7, 1.9], [.7, 1.9]], hp: 600, arm: 'medium', dmg: 18, kind: 'cut', every: 1.1,
    reach: 1.4, speed: 2.8, block: [.15, .3], cour: 999, mass: 2, r: .7, foot: 1, act: 'bow', mate: 'guard', aura: 11, size: 1.25,
    range: 33, shot: 60, sk: 'arrow', pv: 30, arc: .2, acc: .3, load: 1.5, ammo: 60,
    skill: 'rain', line: 'For armies that win before the lines meet.', passive: 'Archers and crossbowmen shoot 4 steps further.'
  },

  /* men who stand next to a banner or a commander: never bought alone */
  guard: {
    name: 'Guard', hidden: 1, hp: 135, arm: 'medium', dmg: 18, kind: 'cut', every: 1.1, reach: 1.35, speed: 2.9, block: [.4, .5], mass: 1.3, r: .6, foot: 1, act: 'slash'
  },
  rider: {
    name: 'Rider', hidden: 1, hp: 150, arm: 'medium', dmg: 22, kind: 'cut', every: 1.1, reach: 1.5, speed: 6.6, block: [.2, .25], mass: 2.4, r: .95, horse: 1, act: 'slash', charge: 40
  }
};
for (const k in U) { U[k].id = k; U[k].size = U[k].size || 1; }

const SHOP = ['levy', 'sword', 'spear', 'shield', 'axe', 'knight', 'archer', 'crossbow', 'catapult', 'scout', 'lancer', 'harcher', 'elephant', 'banner'];
const CMDS = ['leon', 'ren', 'kaze', 'haru'];

const SKILL = {
  rally:  { name: 'Rally', cd: 28, shout: 'Stand with me!', desc: 'Squads that are running turn back, and everyone gets 30 courage.' },
  wall:   { name: 'Shield wall', cd: 26, shout: 'Nobody passes!', desc: 'For 7 seconds your foot soldiers take less than half damage and cannot be pushed back.' },
  gallop: { name: 'Full gallop', cd: 26, shout: 'Ride them down!', desc: 'All riders, reserves included, charge at once: faster and 50% harder for 6 seconds.' },
  rain:   { name: 'Arrow rain', cd: 24, shout: 'Darken the sky!', desc: 'You choose a spot. Three seconds of arrows fall on it. Shields still help against it.', aim: 1 }
};

const ORDERS = {
  advance: { name: 'Advance', tip: 'March and fight the squad in front. Shooters stop as soon as they are in range.' },
  hold:    { name: 'Hold', tip: 'Stand still and let them come: 20% less damage, spears ready. If the fight passes them by, they join in.' },
  flank:   { name: 'Go around', tip: 'Swing wide around the outside edge and attack from behind.' },
  reserve: { name: 'Reserve', tip: 'Wait for your signal. During the battle, tap the squad to send it in.' },
  lead:    { name: 'Stay close', tip: 'Walk just behind your front line and fight only who comes near.' }
};
U.leon.order = U.ren.order = U.kaze.order = U.haru.order = U.banner.order = 'lead';

const ordersFor = t => U[t].cmd || t === 'banner' ? ['lead', 'advance', 'hold'] : U[t].siege ? ['advance', 'hold'] : ['advance', 'hold', 'flank', 'reserve'];
