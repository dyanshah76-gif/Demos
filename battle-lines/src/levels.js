/* ================= CAMPAIGN =================
   red: rows from the red side's own view, front line first. Letters below.
   ord: an order for every squad with that letter ("p") or for one square ("2,0" = column 2, line 0). */
const LET = { l: 'levy', s: 'sword', p: 'spear', h: 'shield', x: 'axe', k: 'knight', a: 'archer', c: 'crossbow', t: 'catapult', r: 'scout', L: 'lancer', q: 'harcher', e: 'elephant', b: 'banner', 1: 'leon', 2: 'ren', 3: 'kaze', 4: 'haru' };
const readArmy = (rows, ord = {}) => { const squads = []; rows.forEach((row, r) => [...row].forEach((ch, c) => { if (LET[ch]) squads.push({ t: LET[ch], c, r, o: ord[c + ',' + r] || ord[ch] }); })); return { squads }; };
const armyCost = a => a.squads.reduce((n, s) => n + U[s.t].cost, 0);

const LEVELS = [
  {
    name: 'Cover your archers', gold: 430, look: 'meadow', give: ['sword', 'archer'],
    red: ['.sssss.', '...s...'],
    lesson: 'Six squads of swordsmen are coming, and you can only pay for three. Archers make the difference, but only if nobody reaches them. Put swordsmen in the front line and archers behind them. They shoot over the heads of their friends.',
    fact: 'Crécy, 1346. The French sent their crossbowmen out in front without their big shields. English arrows tore them apart, and then their own knights rode over them.',
    st: [.35, .6], hint: 'Three swordsmen next to each other in line 1, two archers in line 2.'
  },
  {
    name: 'A wall of points', gold: 560, look: 'meadow', give: ['spear'],
    red: ['L..ss.L', '...a...'],
    lesson: 'Heavy riders are coming on both wings. Swordsmen will not stop them. Spearmen will, if they stand still and face them: give them the order to hold.',
    fact: 'Bannockburn, 1314. Scottish spearmen stood in tight blocks. The English knights charged them and broke on the points.',
    st: [.4, .75], hint: 'One squad of spearmen on each outside column of line 1, on Hold. Swordsmen in the middle, archers behind.'
  },
  {
    name: 'Arrow storm', gold: 640, look: 'autumn', give: ['shield', 'levy'], land: { marsh: [{ x: 0, z: -2, r: 15, rz: 8 }] },
    red: ['.s.s.s.', '.aaaaa.', '..a.a..'], ord: { s: 'guard' },
    lesson: 'Seven squads of archers and deep mud between you. Every second in the mud is another volley. Shield-bearers stop most arrows, for themselves and for the squad right behind them.',
    fact: 'Agincourt, 1415. French knights waded through deep mud in full armour while English archers shot at them. By the time they arrived, many could barely stand.',
    st: [.35, .58], hint: 'Shield-bearers in front, swordsmen right behind them. The mud is in the middle: the wings are dry.'
  },
  {
    name: 'Iron men', gold: 700, look: 'meadow', give: ['crossbow', 'axe'],
    red: ['.kk.kk.', '...2...'],
    lesson: 'Knights. Arrows bounce off them and swords hardly scratch them. Crossbow bolts go through, and axes split steel. Remember: crossbows shoot straight, so keep friends out of their way.',
    fact: 'In 1139 a church council tried to ban the crossbow between Christians. A farmer with a few weeks of training could kill a knight who had trained all his life.',
    st: [.3, .55], hint: 'Crossbows on both ends of line 1, where no friend blocks them. Shield-bearers and axemen in the middle, more axemen behind.'
  },
  {
    name: 'The way around', gold: 830, look: 'steppe', give: ['scout'],
    red: ['.hphph.', '..ata..', '...a...'], ord: { h: 'hold', p: 'hold', a: 'hold' },
    lesson: 'Shields and spears in front, archers and a catapult behind. From the front this costs you an army. But nobody guards their back. Riders can have the order to go around.',
    fact: 'Thermopylae, 480 BC. For two days nobody could break the Greek line from the front. Then the Persians found a path around the mountain.',
    st: [.2, .4], hint: 'Two squads of scouts on each outside column, all with the order Go around. Swordsmen attack in front at the same time, two squads of archers behind them.'
  },
  {
    name: 'King of the hill', gold: 950, look: 'autumn', give: ['banner'], land: { hill: [{ x: 0, z: -20, r: 17, h: 4.2 }] },
    red: ['..hhh..', '.p.a.p.', '..a1a..'], ord: { h: 'guard', p: 'guard' },
    lesson: 'High ground: their archers shoot further and their men hit harder downhill. Your men arrive tired and one by one. A banner guard keeps them brave. And nobody says you must all walk up the front: come at the hill from several sides.',
    fact: 'Hastings, 1066. The English shield wall held its hill all day. It only broke when men ran down after Normans who seemed to flee.',
    st: [.28, .52], hint: 'Shield-bearers up the middle, swordsmen wide on both sides so that they wrap around the hill. A banner guard and one squad of archers behind the middle.'
  },
  {
    name: 'Hammer and anvil', gold: 1020, look: 'steppe', give: ['lancer'],
    red: ['.sssss.', '.xsssx.', '...1...'],
    lesson: 'A big angry crowd, stronger than you man for man. Do not fight it fair. Let your front line hold it in place: the anvil. Then lancers hit it from behind: the hammer.',
    fact: 'Alexander the Great won this way again and again. His long spears pinned the enemy, and he rode into the side of them himself.',
    st: [.3, .5], hint: 'Four squads of shield-bearers on Hold in the middle, lancers on both wings with Go around. Blows from behind do much more damage.'
  },
  {
    name: 'Keep something back', gold: 1080, look: 'dusk', give: ['knight'],
    red: ['L.xkx.L', '.rs.sr.', '..a3a..'], ord: { r: 'flank' },
    lesson: 'They hit the wings first, then the middle, then your back. If everything you have is in the first line, you cannot answer. Give some squads the order Reserve, and tap them when you see where the line bends.',
    fact: 'Yarmouk, 636. Khalid ibn al-Walid kept his best riders behind the line and threw them in wherever it was about to break. After six days the bigger army collapsed.',
    st: [.4, .68], hint: 'Spearmen on both wings, on Hold. A solid middle, and lancers in reserve until the red riders are broken.'
  },
  {
    name: 'Stone rain', gold: 1180, look: 'autumn', give: ['catapult'], land: { wood: [{ x: -15, z: 2, r: 8 }, { x: 15, z: 2, r: 8 }] },
    red: ['.hshsh.', '..a.a..', '...2...', '..t.t..'], ord: { h: 'guard', s: 'guard', a: 'hold' },
    lesson: 'Two catapults. A packed army is exactly what they want. Leave empty squares between your squads, move fast, and send riders to the machines. Horses are slow in the woods, so ride along the very edge.',
    fact: 'Mohi, 1241. The Mongols rolled stone throwers up to a river and drove the crossbowmen off the bridge, in an open battle, not a siege.',
    st: [.25, .48], hint: 'Place your squads like the black squares of a chessboard, so one stone never hits two. Lancers go around the wings to the machines, and your own catapults answer from the last line.'
  },
  {
    name: 'Ghost riders', gold: 1120, look: 'steppe', give: ['harcher'],
    red: ['q.q.q.q', '.qr.rq.', 'q.a3a.q'],
    lesson: 'Horse archers shoot and ride away. Run after them and you die tired. Archers on foot shoot further than they do, shields give cover, and scouts are faster.',
    fact: 'Carrhae, 53 BC. Roman legions waited for the Parthian riders to run out of arrows. They had brought camels loaded with more.',
    st: [.4, .7], hint: 'Archers behind shield-bearers, and scouts in reserve until the riders come close.'
  },
  {
    name: 'The ground shakes', gold: 1200, look: 'steppe', give: ['elephant'],
    red: ['.e.e.e.', '..sss..', '..a1a..'],
    lesson: 'Three war elephants. Your horses will not go near them. Spears hurt them most, and archers can hardly miss them. And a wounded elephant panics: it tramples whoever is close, red or blue.',
    fact: 'Zama, 202 BC. Scipio left open lanes between his units. Many of Hannibal\'s elephants ran straight down the lanes and did nothing.',
    st: [.3, .55], hint: 'A wide line of spearmen on Hold, and a full line of archers behind it: an elephant is a big target. Axemen finish what gets through.'
  },
  {
    name: 'The trap', gold: 1500, look: 'dusk', give: [],
    red: ['.skkks.', 'L.sbs.L', '.a.1.a.'],
    lesson: 'The red army is much bigger than yours, and its middle is made of iron. Let it come. A middle that gives way slowly, strong wings that do not, and riders who close the door behind them.',
    fact: 'Cannae, 216 BC. Hannibal let his centre bend until the Roman army stood in a bag. Then his wings and his riders closed it. Officers still study that day.',
    st: [.25, .5], hint: 'Shield-bearers in the middle on Hold, spearmen on the far wings, axemen and crossbows in line 2, lancers around the back.'
  }
];
LEVELS.forEach((l, i) => { l.n = i + 1; });
const troopsUpTo = n => { const out = []; for (let i = 0; i < n; i++) for (const t of LEVELS[i].give) out.push(t); return SHOP.filter(t => out.includes(t)); };
const CMDAT = { leon: 1, ren: 4, haru: 7, kaze: 9 }; // the battle in which a commander joins
const cmdsUpTo = n => CMDS.filter(k => CMDAT[k] <= n);
/* the order in which the player gets his troops and commanders, and the battle that brings each of them */
const QUEUE = LEVELS.flatMap(l => l.give), CQUEUE = CMDS.slice().sort((a, b) => CMDAT[a] - CMDAT[b]), comesAt = t => CMDAT[t] || LEVELS.find(l => l.give.includes(t)).n;
const foesOf = l => [...new Set(readArmy(l.red).squads.map(s => s.t))];
/* said about a troop while only its shadow can be seen: no names, no looks */
const TEASE = {
  spear: 'Stand still, they say, and let the horses come.', shield: 'Arrows fall like rain. These walk through it.', levy: 'Cheap, scared, and there are a lot of them.',
  crossbow: 'Iron is no protection any more.', axe: 'They do not knock on the door. They go through it.', scout: 'By the time you hear them, they are behind you.',
  banner: 'Nobody runs while this one is standing.', lancer: 'First the ground drums. Then your line is gone.', knight: 'Swords break on them.',
  catapult: 'Look up.', harcher: 'You run after them. That is your mistake.', elephant: 'Even the horses refuse to go near.',
  ren: 'He has never taken a step back.', haru: 'His battles are over before the lines meet.', kaze: 'Feel the wind? He is already behind you.'
};
