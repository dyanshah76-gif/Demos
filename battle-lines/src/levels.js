/* ================= CAMPAIGN =================
   red: rows from the red side's own view, front line first. Letters below.
   ord: an order for every squad with that letter ("p") or for one square ("2,0" = column 2, line 0). */
const LET = { l: 'levy', s: 'sword', p: 'spear', h: 'shield', x: 'axe', k: 'knight', a: 'archer', c: 'crossbow', t: 'catapult', r: 'scout', L: 'lancer', q: 'harcher', e: 'elephant', b: 'banner', j: 'javelin', i: 'pike', m: 'camel', g: 'gunner', w: 'wagon', f: 'fire', u: 'surgeon', o: 'rocket', d: 'sling', v: 'hook', n: 'mantlet', z: 'staker', y: 'water', 1: 'leon', 2: 'ren', 3: 'kaze', 4: 'haru' };
const readArmy = (rows, ord = {}) => { const squads = []; rows.forEach((row, r) => [...row].forEach((ch, c) => { if (LET[ch]) squads.push({ t: LET[ch], c, r, o: ord[c + ',' + r] || ord[ch] }); })); return { squads }; };
const armyCost = a => a.squads.reduce((n, s) => n + U[s.t].cost, 0);

const LEVELS = [
  {
    name: 'Cover your archers', gold: 430, look: 'meadow', give: ['sword', 'archer'],
    red: ['.sssss.', '...s...'],
    lesson: 'Six squads of swordsmen are coming, and you can only pay for three. Archers make the difference, but only if nobody reaches them. Put swordsmen in the front line and archers behind them. They shoot over the heads of their friends.',
    fact: 'Uhud, year 3 of the Hijrah. Fifty archers stood on a hill and guarded the back of the Muslims. When the enemy ran, most of them left their place, and riders came around from behind (Sahih al-Bukhari 3039). The historians say Khalid ibn al-Walid led those riders, years before he became a Muslim.',
    st: [.35, .6], hint: 'Three swordsmen next to each other in line 1, two archers in line 2.'
  },
  {
    name: 'A wall of points', gold: 560, look: 'meadow', give: ['spear'],
    red: ['L..ss.L', '...a...'],
    lesson: 'Heavy riders are coming on both wings. Swordsmen will not stop them. Spearmen will, if they stand still and face them: give them the order to hold.',
    fact: 'The Arabs used to charge and ride away again. The first Muslims fought in close, straight rows. Ibn Khaldun wrote that an army in rows is like a long wall: nobody can hope to move it.',
    st: [.4, .75], hint: 'One squad of spearmen on each outside column of line 1, on Hold. Swordsmen in the middle, archers behind.'
  },
  {
    name: 'Arrow storm', gold: 640, look: 'autumn', give: ['shield', 'levy'], land: { marsh: [{ x: 0, z: -2, r: 15, rz: 8 }] },
    red: ['.s.s.s.', '.aaaaa.', '..a.a..'], ord: { s: 'guard' },
    lesson: 'Seven squads of archers and deep mud between you. Every second in the mud is another volley. Shield-bearers stop most arrows, for themselves and for the squad right behind them.',
    fact: 'Al-Khandaq, year 5 of the Hijrah. Ten thousand men marched on Madinah and found a trench in their way. The biographies say it was the idea of Salman al-Farisi (may Allah be pleased with him). The riders had to stop at the edge, and for weeks the two sides mostly shot arrows at each other.',
    st: [.35, .58], hint: 'Shield-bearers in front, swordsmen right behind them. The mud is in the middle: the wings are dry.'
  },
  {
    name: 'Iron men', gold: 740, look: 'meadow', give: ['crossbow', 'axe'],
    red: ['.kk.kk.', '...2...'],
    lesson: 'Knights. Arrows bounce off them and swords hardly scratch them. Crossbow bolts go through, and axes split steel. Remember: crossbows shoot straight, so keep friends out of their way.',
    fact: 'A man called al-Tarsusi wrote a book about weapons for Salahuddin. Crossbows have their place in it, with drawings: some were so strong that a man needed his feet to bend them.',
    st: [.3, .55], hint: 'Four squads of crossbows: one on each end of line 1, two in line 2, all with nobody in front of them. Axemen between them in line 1, shield-bearers on Hold in the middle of line 2.'
  },
  {
    name: 'The way around', gold: 850, look: 'steppe', give: ['scout'],
    red: ['.hphph.', '..ata..', 'r..a..r'], ord: { h: 'hold', p: 'hold', a: 'hold', r: 'mflank' },
    lesson: 'Shields and spears in front, archers and a catapult behind, and two squads of riders who wait for their chance. From the front this costs you an army. But nobody guards their back. Riders can have the order to go around.',
    fact: 'Iraq to Syria, 634. The easy roads led past enemy forts. So Khalid ibn al-Walid (may Allah be pleased with him) took his men through a desert without water, with camels that had drunk as much as they could. The historians say it took five days. Nobody expected him from that side.',
    st: [.2, .4], hint: 'Two squads of scouts on each outside column, with the orders Around left and Around right. Swordsmen attack in front at the same time, two squads of archers behind them.'
  },
  {
    name: 'King of the hill', gold: 1000, look: 'autumn', give: ['banner'], land: { hill: [{ x: 0, z: -20, r: 17, h: 4.2 }] },
    red: ['..xkx..', '.pcxap.', '..c1...'], ord: { p: 'guard', x: 'guard', k: 'guard', c: 'guard' },
    lesson: 'High ground: their archers shoot further and their men hit harder downhill. Iron men stand in the middle, and swords and shields hardly scratch them. Bring crossbows and axes, and a banner guard for courage. And give the crossbows an open lane, they shoot straight.',
    fact: 'Hattin, 1187. The last crusader knights stood on a hill around the tent of their king. Salahuddin\'s men came up from every side. When the tent fell, Salahuddin got off his horse and bowed down to thank Allah. His son saw it, and Ibn al-Athir wrote it down.',
    st: [.2, .42], hint: 'Axemen at both ends of line 1 and two squads of crossbows between them, with nobody in front. Shield-bearers in line 2. In line 3 a banner guard, archers and one more squad of crossbows.'
  },
  {
    name: 'Hammer and anvil', gold: 1170, look: 'steppe', give: ['lancer'],
    red: ['.sxkxs.', '.xsssx.', 'r..1..r'], ord: { r: 'mflank' },
    lesson: 'A big angry crowd with knights in the middle, stronger than you man for man, and riders who come around as soon as the lines meet. Do not fight it fair. Let your front line hold it in place: the anvil. Then lancers hit it from behind: the hammer.',
    fact: 'Zallaqa, 1086. The men of al-Andalus held the front and paid for it. Meanwhile Yusuf ibn Tashfin rode around with his own riders and fell on the enemy camp behind them.',
    st: [.3, .5], hint: 'Four squads of shield-bearers on Hold in the middle, lancers on both wings, told to go around. Blows from behind do much more damage.'
  },
  {
    name: 'Keep something back', gold: 1080, look: 'dusk', give: ['knight'],
    red: ['L.xkx.L', '.rs.sr.', '..a3a..'], ord: { r: 'flank' },
    lesson: 'They hit the wings first, then the middle, then your back. If everything you have is in the first line, you cannot answer. Choose "When I tap" for some squads, and tap them when you see where the line bends.',
    fact: 'Yarmuk, 636. Khalid ibn al-Walid (may Allah be pleased with him) kept his best riders behind the line and sent them wherever it was about to break. After six days the bigger army was beaten.',
    st: [.4, .68], hint: 'Spearmen on both wings, on Hold. A solid middle, and lancers in reserve until the red riders are broken.'
  },
  {
    name: 'Stone rain', gold: 1250, look: 'autumn', give: ['catapult', 'sling'], land: { wood: [{ x: -15, z: 2, r: 8 }, { x: 15, z: 2, r: 8 }] },
    red: ['.hshsh.', '.ca.ac.', '...2...', '..t.t..'], ord: { h: 'guard', s: 'guard', a: 'hold', c: 'guard' },
    lesson: 'Two catapults. A packed army is exactly what they want. Leave empty squares between your squads, move fast, and send riders to the machines. Horses are slow in the woods, so ride along the very edge.',
    fact: 'Acre, 1291. One catapult was so big that it travelled in a hundred carts, through rain and snow. A young man called Abu al-Fida was in charge of one of the carts. Later he became a famous historian, and he wrote it down.',
    st: [.25, .48], hint: 'Place your squads like a checkered floor, so one stone never hits two. Lancers go around the wings to the machines, and your own catapults answer from the last line.'
  },
  {
    name: 'Riders in the dust', gold: 1300, look: 'steppe', give: ['harcher'],
    red: ['q.q.q.q', '.qxrxq.', 'L..3..L'], ord: { L: 'mflank' },
    lesson: 'Horse archers shoot and ride away, and when your line is busy, lancers come around both sides. Archers on foot shoot further than they do, shields give cover, and scouts are faster. But keep spears for the wings.',
    fact: 'Hattin, 1187. Salahuddin knew that archers are worth nothing without arrows. So camels stood behind his lines, loaded with more of them, and the shooting never stopped.',
    st: [.4, .7], hint: 'Three squads of shield-bearers in the middle of line 1, spearmen on the far wings, and two more squads of spearmen on the wings in line 3, all of them told to hold. Archers and one squad of crossbows in line 2.'
  },
  {
    name: 'The ground shakes', gold: 1300, look: 'steppe', give: ['elephant', 'hook'],
    red: ['.e.e.e.', '..kxk..', '.ca1a..'],
    lesson: 'Three war elephants, and iron men right behind them. Your horses will not go near the elephants. Spears hurt them most, and nobody can miss something that big. A wounded elephant panics: it tramples whoever is close, red or blue. For the iron men you need bolts and axes.',
    fact: 'Around the year 570, Abraha marched from Yemen to Makkah with an army and an elephant. He wanted to tear down the Kaaba, and he never reached it. Surah al-Fil, number 105 in the Quran, tells what happened to them.',
    st: [.2, .42], hint: 'A wide line of spearmen on Hold. Behind it three squads of archers in the middle, with crossbows on both sides of them. Axemen beside your commander finish what gets through.'
  },
  {
    name: 'The trap', gold: 1760, look: 'dusk', give: [],
    red: ['.skkks.', 'L.sbs.L', '.aa1ac.'],
    lesson: 'The red army is much bigger than yours, and its middle is made of iron. Let it come. A middle that gives way slowly, strong wings that do not, and riders who close the door behind them.',
    fact: 'Balat, 1119. The army of Antioch camped in a valley and felt safe between the hills. In the night the riders from Mardin climbed over paths that nobody watched. In the morning they stood on three sides.',
    st: [.25, .5], hint: 'Shield-bearers in the middle on Hold, spearmen on the far wings, axemen and crossbows in line 2, lancers around the back.'
  },
  {
    name: 'The smell of fear', gold: 1280, look: 'steppe', give: ['camel'],
    red: ['L.LsL.L', '.rsxsr.', '..a3a..'],
    lesson: 'Four squads of lancers, and you cannot put spears everywhere. But horses cannot stand camels: near them they slow down, lose their courage and never charge. One squad of camels protects everyone around it. Just keep them away from spears.',
    fact: 'Al-Qadisiyyah, 636. On the first day the elephants of Persia frightened the horses of the Muslims. The next day al-Qa\'qa\' ibn Amr and his cousins covered their camels with cloth and rode them at the Persian horses. Now it was those that ran, writes al-Tabari.',
    st: [.35, .62], hint: 'Shield-bearers in the middle of line 1 with camels on both sides of them, spearmen on the far wings, on Hold. Three squads of archers in line 2.'
  },
  {
    name: 'Pinned', gold: 1360, look: 'meadow', give: ['javelin'],
    red: ['hhhhhhh', '..e.e..', '..s2s..'],
    lesson: 'A wall of shields from side to side. Arrows are useless against it, javelins are not: one that hits a shield stays in it, and that shield is worth nothing any more. Throw first, then finish it with axes. Elephants hate javelins too.',
    fact: 'Most of the Murabitun fought on foot, in rows. The first row held long spears, and the men behind it carried several javelins each. They did not run after anybody. They stood, and they threw.',
    st: [.2, .42], hint: 'Javelin men and axemen side by side in line 1. In line 2 the other way round: axes behind javelins, javelins behind axes. Two catapults in line 3. The javelins go first, then the axes break through.'
  },
  {
    name: 'Over the shoulder', gold: 1600, look: 'autumn', give: ['pike'],
    red: ['.n.n.n.', '.iiiii.', 's.a1a.s', 'L.....L'],
    lesson: 'Nothing gets through their pikes from the front, and rolling walls catch your arrows. But pikemen turn slowly, and from the side they are helpless. You have them now too. Put them right behind your first line: they fight over the shoulders of their friends.',
    fact: 'In the Maghrib an army could stand as a square. On every side came long spears first, then men with shields and javelins, then slingers, then archers. The riders waited in the middle.',
    st: [.35, .65], hint: 'Shield-bearers in line 1 with spearmen on Hold on both far wings, pikemen behind the shields, and two catapults in line 3. Pikemen stand close together and walk slowly: that is what stones like.'
  },
  {
    name: 'When beasts turn round', gold: 1680, look: 'steppe', give: ['fire'],
    red: ['e.ksk.e', '.c.e.c.', '.aa1aa.'],
    lesson: 'Elephants on both wings and one in the middle. No animal wants to go near smoke, and an elephant that panics runs over its own army. Smoke throwers stand in line 2 and throw over your men. Careful: smoke troubles everybody.',
    fact: 'Acre, 1190. Three siege towers, taller than the walls, and nothing would burn them. Then a young coppersmith from Damascus mixed something new, and all three went up in flames. He was offered a reward and refused it. He had done it for Allah, he said.',
    st: [.28, .55], hint: 'Shield-bearers and swordsmen in line 1, two squads of smoke throwers in line 2, two catapults in line 3. With Thabit, call Shield wall when the elephants arrive.'
  },
  {
    name: 'Thunder without rain', gold: 1650, look: 'dusk', give: ['gunner', 'wagon'],
    red: ['e.e.e.e', 'L.sss.L', 'q.x3x.q'],
    lesson: 'Four elephants, lancers and horse archers: far more than you can pay for. So you choose the place. War wagons never move, and riders cannot break them. Handgunners stand between them. They load slowly, but their thunder makes animals panic.',
    fact: 'Khanwa, 1527. Babur chained his carts together and put men with guns between them. Before the battle he broke his cups and gave up wine. Rana Sanga came with many more men and with elephants, and lost the day.',
    st: [.35, .65], hint: 'Wagons near both ends of line 1, spearmen on Hold outside them, handgunners on the inside. Spearmen and shield-bearers in line 2, then archers and two more squads of handgunners.'
  },
  {
    name: 'A long day', gold: 1600, look: 'autumn', give: ['surgeon', 'water'],
    red: ['.sxsxs.', '.ppppp.', '..kkk..', '..a2a..'],
    lesson: 'Four lines, one behind the other. When you have beaten the first, the second is fresh and you are not. So make your best men last: surgeons bandage the wounded, and water keeps men in iron on their feet.',
    fact: 'In the twelfth century a Seljuk sultan took a whole hospital with him when he went to war. It needed forty camels.',
    st: [.28, .55], hint: 'One squad of knights in the middle of line 1, two squads of shield-bearers on each side of it. Right behind them two squads of surgeons with the water carriers between them. Two squads of archers, and two catapults in the last line. With Thabit, call Shield wall when the lines meet.'
  },
  {
    name: 'One deep breath', gold: 1500, look: 'dusk', give: ['rocket'], land: { hill: [{ x: 0, z: 22, r: 19, h: 4.2 }] },
    red: ['lllllll', 'lsssssl', 'lxxkxxl', '.ac1ca.'],
    lesson: 'You hold the hill, and more than two hundred men are coming up. A rocket cart waits until they stand close together, then fires eighty rockets in one breath. After that it loads for a very long time. So hold the line and let them crowd.',
    fact: 'Pollilur, 1780. The army of Mysore had rockets with iron tubes, and nobody in the world had better ones. They say that one of them hit the powder carts of the British, and that decided the day.',
    st: [.45, .8], hint: 'Shield-bearers on Hold in line 1. Behind them two rocket carts and, on the outside, two squads of smoke throwers. Archers next to your commander.'
  },
  {
    name: 'Everything you have', gold: 2250, look: 'dusk', give: [], land: { hill: [{ x: -18, z: 15, r: 11, h: 3.4 }, { x: 18, z: 15, r: 11, h: 3.4 }] },
    red: ['q.LkL.q', 'mssfssm', 'L.a3a..', '..tuo..'],
    lesson: 'This army has beaten everyone it met, and it took something from each of them. One good idea will not be enough. Use the hills on both sides, hold the middle, and keep something back for the moment when their riders are tired.',
    fact: 'Ain Jalut, 1260. The Mongols had taken Baghdad and Damascus, and nobody had stopped them. Baibars rode at them, then pretended to run. They followed him between the hills, and there Sultan Qutuz was waiting with the rest of his army.',
    st: [.22, .45], hint: 'Spearmen on Hold at both ends of line 1, wagons next to them, then handgunners, and a gap in the middle. Five squads of shield-bearers on Hold in line 2, three squads of archers in line 3, two catapults in the last line.'
  },
  {
    name: 'They run', gold: 1500, look: 'steppe', give: ['mantlet'], feint: 1,
    red: ['.hxsxh.', '.acaca.', 'L.s2s.L'], ord: { L: 'mflank' },
    lesson: 'This time Red knows the trick. After a while its line will turn round and run. It is a lie. Squads that run after it lose their order, and then riders come around both sides. Squads on Hold stay where they are. And five squads of shooters stand behind that line, so put something in the way of their arrows.',
    fact: 'Manzikert, 1071. The Seljuk riders of Alp Arslan gave way all day, and the Roman army followed them. In the evening they closed around it and took the emperor prisoner. Alp Arslan let him go.',
    st: [.45, .75], hint: 'Three rolling walls in line 1. Behind them shield-bearers in the middle and spearmen on both wings, all on Hold. Four squads of archers in line 3, and two catapults in the last line. When Red runs away, nobody follows.'
  },
  {
    name: 'Out of sight', gold: 1700, look: 'steppe', give: [], land: { hill: [{ x: -19, z: 24, r: 10, h: 3.2 }, { x: 19, z: 24, r: 10, h: 3.2 }] },
    red: ['.hkskh.', '.xsxsx.', '.cabac.', '...2...'],
    lesson: 'From the front this army is too strong. So hide your riders behind the hills and give them two orders at once: around the edge, when the lines meet. Your line only has to hold until then.',
    fact: 'Walaja, 633. Khalid ibn al-Walid (may Allah be pleased with him) hid two groups of riders behind a ridge. When both armies were tired, they came out at the same moment, one from each side, and closed the ring.',
    st: [.35, .6], hint: 'Spearmen on the far wings and five squads of shield-bearers between them, all on Hold. Archers behind them. Two squads of lancers on the edges of line 3 with the orders Around and Lines meet.'
  },
  {
    name: 'One strong wing', gold: 1450, look: 'meadow', give: [],
    red: ['kk.x.ss', 'kx.s.cs', '.b.1aa.'],
    lesson: 'Nearly all their iron stands on one wing. You cannot be strong everywhere, so do not try. Pile up on one side, hold back on the other, and win there before the weak side breaks.',
    fact: 'Shaqhab, 1303, in Ramadan. The Mongols threw ten thousand riders at the right wing and broke it. The middle and the left held, and by the next day the Mongols were beaten. Ibn Taymiyyah stood among the fighters and kept their courage up.',
    st: [.4, .72], hint: 'Build on the left half: spearmen and shield-bearers on Hold in line 1, three squads of archers and two of axemen behind them, two catapults in the last line. The right half stays nearly empty.'
  },
  {
    name: 'The open door', gold: 1800, look: 'dusk', give: ['staker'],
    red: ['L.L.L.L', '.kkskk.', '.ca3a..', '...b...'],
    lesson: 'Four squads of lancers, and iron men right behind them. No line stops that for long. So do not stop it everywhere. Close some of the roads with stakes, leave a door open, and have something waiting behind the door that does not move.',
    fact: 'Mohacs, 1526. The heavy riders of Hungary broke through the Ottoman middle, or so they thought. Behind it stood a row of cannons, chained together. The battle was over in about two hours.',
    st: [.5, .88], hint: 'Three squads of shield-bearers on Hold in the middle of line 1, stake setters on both sides of them, spearmen on the far wings. Behind the shields one squad of pikemen between two squads of handgunners. Then four squads of archers, and two catapults in the last line.'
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
  spear: 'Stand still, they say, and let the horses come.', shield: 'Arrows fall like rain. These walk through it.', levy: 'They are no soldiers, but there are a lot of them.',
  crossbow: 'Iron is no protection any more.', axe: 'They do not knock on the door. They go through it.', scout: 'By the time you hear them, they are behind you.',
  banner: 'Nobody runs while this one is standing.', lancer: 'First the ground shakes. Then your line is gone.', knight: 'Swords break on them.',
  catapult: 'Look up.', harcher: 'You run after them. That is your mistake.', elephant: 'Even the horses refuse to go near.',
  camel: 'No horse will go near them. It is not because of their looks.', javelin: 'Two throws each. After the first, your shield is only heavy.', pike: 'You are still fighting the first line. The second one is already hitting you.',
  fire: 'Even the biggest turn round when they can neither see nor breathe.', gunner: 'Thunder, and not a cloud in the sky.', wagon: 'A wall that was not there yesterday.',
  surgeon: 'You wounded him an hour ago. Why is he back?', rocket: 'Quiet. Quiet. Quiet. Then everything at once.',
  sling: 'Every arrow flies at them. Hardly one arrives.', hook: 'Your shield is not on your arm any more. You did not even see his hands.', mantlet: 'It has no sword. It only walks towards you, and nothing stops it.', staker: 'The horses were at full speed. Then they were not.', water: 'They carry nothing that could hurt you. Beat them first anyway.',
  ren: 'He has never taken a step back.', haru: 'His battles are over before the lines meet.', kaze: 'Feel the wind? He is already behind you.'
};
