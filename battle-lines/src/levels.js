/* ================= CAMPAIGN =================
   red: rows from the red side's own view, front line first. Letters below.
   ord: an order for every squad with that letter ("p") or for one square ("2,0" = column 2, line 0).
   From battle 25 on every battle has a rule of its own:
   mod: what happens on the field, see sim.js. later: [{ t, side, at, rows, ord }], squads that come when the battle is on.
   wake: the second at which red squads are ready. ban: troops that stay at home. own: your army is given, there is no gold.
   cols: the columns you can use. plans: several red armies. With hide nobody knows which one it is, without it Red looks at
   your army first and then takes the plan that hurts most. mirror: Red has the army you used in the battle before. */
const LET = { l: 'levy', s: 'sword', p: 'spear', h: 'shield', x: 'axe', k: 'knight', a: 'archer', c: 'crossbow', t: 'catapult', r: 'scout', L: 'lancer', q: 'harcher', e: 'elephant', b: 'banner', j: 'javelin', i: 'pike', m: 'camel', g: 'gunner', w: 'wagon', f: 'fire', u: 'surgeon', o: 'rocket', d: 'sling', v: 'hook', n: 'mantlet', z: 'staker', y: 'water', H: 'ambush', M: 'mounted', G: 'ballista', C: 'supply', 1: 'leon', 2: 'ren', 3: 'kaze', 4: 'haru' };
const readArmy = (rows, ord = {}, wake) => { const squads = []; rows.forEach((row, r) => [...row].forEach((ch, c) => { if (!LET[ch]) return; const q = { t: LET[ch], c, r, o: ord[c + ',' + r] || ord[ch] }; if (wake) q.w = wake[c + ',' + r] || wake[ch] || 0; squads.push(q); })); return { squads }; };
const armyCost = a => billOf(a.squads);

const LEVELS = [
  {
    name: 'Cover your archers', gold: 430, look: 'meadow', give: ['sword', 'archer'],
    red: ['.sssss.', '...s...'],
    lesson: 'Six squads of swordsmen are coming, and you can only pay for three. Archers make the difference, but only if nobody reaches them. Put swordsmen in the front line and archers behind them. They shoot over the heads of their friends.',
    fact: 'Uhud, year 3 of the Hijrah. Fifty archers stood on a hill and guarded the back of the Muslims. When the enemy ran, most of them left their place, and riders came around from behind (Sahih al-Bukhari 3039). The historians say Khalid ibn al-Walid led those riders, years before he became a Muslim.',
    st: [.35, .6], hint: 'Three swordsmen next to each other in line 1, two archers in line 2.'
  },
  {
    name: 'A wall of points', gold: 600, look: 'meadow', give: ['spear'],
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
    name: 'Iron men', gold: 770, look: 'meadow', give: ['crossbow', 'axe'],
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
    name: 'King of the hill', gold: 1050, look: 'autumn', give: ['banner'], land: { hill: [{ x: 0, z: -20, r: 17, h: 4.2 }] },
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
    name: 'Keep something back', gold: 1050, look: 'dusk', give: ['knight'],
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
    name: 'Riders in the dust', gold: 1280, look: 'steppe', give: ['harcher'],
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
    name: 'The trap', gold: 1820, look: 'dusk', give: [],
    red: ['.skkks.', 'L.sbs.L', '.aa1ac.'],
    lesson: 'The red army is much bigger than yours, and its middle is made of iron. Let it come. A middle that gives way slowly, strong wings that do not, and riders who close the door behind them.',
    fact: 'Balat, 1119. The army of Antioch camped in a valley and felt safe between the hills. In the night the riders from Mardin climbed over paths that nobody watched. In the morning they stood on three sides.',
    st: [.25, .5], hint: 'Shield-bearers in the middle on Hold, spearmen on the far wings, axemen and crossbows in line 2, lancers around the back.'
  },
  {
    name: 'The smell of fear', gold: 1280, look: 'steppe', give: ['camel'],
    red: ['L.LsL.L', '.rsxsr.', '..a3a..'],
    lesson: 'Four squads of lancers, and you cannot put spears everywhere. But horses cannot stand camels: near them they slow down, lose their courage and never charge. One squad of camels protects everyone around it. Just keep them away from spears.',
    fact: 'Al-Qadisiyyah, 636. On the first day the elephants of Persia frightened the horses of the Muslims. The next day al-Qa\'qa\' ibn Amr (may Allah be pleased with him) and his cousins covered their camels with cloth and rode them at the Persian horses. Now it was those that ran, writes al-Tabari.',
    st: [.35, .62], hint: 'Shield-bearers in the middle of line 1 with camels on both sides of them, spearmen on the far wings, on Hold. Three squads of archers in line 2.'
  },
  {
    name: 'Pinned', gold: 1360, look: 'meadow', give: ['javelin'],
    red: ['hhhhhhh', '..e.e..', '..s2s..'],
    lesson: 'A wall of shields from side to side. Arrows are useless against it, javelins are not: one that hits a shield stays in it, and that shield is worth nothing any more. Throw first, then finish it with axes. Elephants hate javelins too.',
    fact: 'Most of the Murabitun fought on foot, in rows. The first row held long spears, and the men behind it carried several javelins each. They did not run after anybody. They stood, and they threw.',
    st: [.2, .42], hint: 'Javelin men at both ends of line 1 and three squads of axemen between them. In line 2 two more squads of axemen outside and two of javelin men inside. Two catapults in line 3. The javelins go first, then the axes break through.'
  },
  {
    name: 'Over the shoulder', gold: 1600, look: 'autumn', give: ['pike'],
    red: ['.n.n.n.', '.iiiii.', 's.a1a.s', 'L.....L'],
    lesson: 'Nothing gets through their pikes from the front, and rolling walls catch your arrows. But pikemen turn slowly, and from the side they are helpless. You have them now too. Put them right behind your first line: they fight over the shoulders of their friends.',
    fact: 'In the Maghrib an army could stand as a square. On every side came long spears first, then men with shields and javelins, then slingers, then archers. The riders waited in the middle.',
    st: [.35, .65], hint: 'Shield-bearers in line 1 with spearmen on Hold on both far wings, pikemen behind the shields, and two catapults in line 3. Pikemen stand close together and walk slowly: that is what stones like.'
  },
  {
    name: 'When beasts turn round', gold: 1800, look: 'steppe', give: ['fire'],
    red: ['e.ksk.e', '.c.e.c.', '.aa1aa.'],
    lesson: 'Elephants on both wings and one in the middle. No animal wants to go near smoke, and an elephant that panics runs over its own army. Smoke throwers stand in line 2 and throw over your men. Careful: smoke troubles everybody.',
    fact: 'Acre, 1190. Three siege towers, taller than the walls, and nothing would burn them. Then a young coppersmith from Damascus mixed something new, and all three went up in flames. He was offered a reward and refused it. He had done it for Allah, he said.',
    st: [.28, .55], hint: 'Shield-bearers and swordsmen in line 1, two squads of smoke throwers in line 2, two catapults in line 3. With Thabit, call Shield wall when the elephants arrive.'
  },
  {
    name: 'Thunder without rain', gold: 1620, look: 'dusk', give: ['gunner', 'wagon'],
    red: ['e.e.e.e', 'L.sss.L', 'q.x3x.q'],
    lesson: 'Four elephants, lancers and horse archers: far more than you can pay for. So you choose the place. War wagons never move, and riders cannot break them. Handgunners stand between them. They load slowly, but their thunder makes animals panic.',
    fact: 'Khanwa, 1527. Babur chained his carts together and put men with guns between them. Before the battle he broke his cups and gave up wine. Rana Sanga came with many more men and with elephants, and lost the day.',
    st: [.35, .65], hint: 'Wagons near both ends of line 1, spearmen on Hold outside them, handgunners on the inside. Three squads of shield-bearers in line 2. In line 3 archers next to your commander, and two more squads of handgunners outside them.'
  },
  {
    name: 'A long day', gold: 1600, look: 'autumn', give: ['surgeon', 'water'],
    red: ['.sxsxs.', '.ppppp.', '..kkk..', '..a2a..'],
    lesson: 'Four lines, one behind the other. When you have beaten the first, the second is fresh and you are not. So make your best men last: surgeons bandage the wounded, and water keeps men in iron on their feet.',
    fact: 'In the twelfth century a Seljuk sultan took a whole hospital with him when he went to war. It needed forty camels.',
    st: [.28, .55], hint: 'One squad of knights between two squads of shield-bearers in line 1. Right behind them two squads of pikemen with the water carriers between them, and surgeons on both sides. Two squads of archers, and two catapults in the last line.'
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
    st: [.45, .75], hint: 'Three rolling walls in line 1. Behind them shield-bearers in the middle and spearmen on both wings, all on Hold. Two squads of archers in line 3, and two catapults in the last line. When Red runs away, nobody follows.'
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
    name: 'The open door', gold: 1850, look: 'dusk', give: ['staker'],
    red: ['L.L.L.L', '.kkskk.', '.ca3a..', '...b...'],
    lesson: 'Four squads of lancers, and iron men right behind them. No line stops that for long. So do not stop it everywhere. Close some of the roads with stakes, leave a door open, and have something waiting behind the door that does not move.',
    fact: 'Mohacs, 1526. The heavy riders of Hungary broke through the Ottoman middle, or so they thought. Behind it stood a row of cannons, chained together. The battle was over in about two hours.',
    st: [.5, .88], hint: 'Three squads of shield-bearers on Hold in the middle of line 1, stake setters on both sides of them, spearmen on the far wings. Behind the shields one squad of pikemen between two squads of handgunners. Then four squads of archers, and two catapults in the last line.'
  },
  { /* 25 */
    name: 'Wet strings', gold: 1600, look: 'rain', give: [], mod: { rain: 1 }, ban: ['gunner', 'fire', 'rocket'],
    red: ['.sxkxs.', 'j.hvh.j', '.t.1.t.'],
    ri: 'rain', rt: 'New: rain.', rx: 'Bows and crossbows reach less far and do half the harm. Riders slip, so their charge is weak. Powder does not burn, so guns, smoke and rockets stay at home.', tw: 'Rain: wet bows, slippery ground',
    lesson: 'It has rained all night. An archer with a wet string is only a man in the second line. Swords, axes, hooks, javelins and slings do not mind the water. Count on them today.', fact: 'Badr, year 2 of the Hijrah. The night before the battle it rained (Musnad Ahmad 948). Surah al-Anfal, verse 11, says what the rain was for: to make them clean, to strengthen their hearts, and to make their feet stand firm.', st: [.25, .46], hint: 'Two squads of knights at the ends of line 1 and two squads of spearmen behind them, a little further in, all on Hold. A squad of javelin men on each side of your commander, with the order Lines meet. Two catapults in each corner of the last line: stones do not mind the rain.'
  },
  { /* 26 */
    name: 'What you have', gold: 0, look: 'steppe', give: [], own: { rows: ['lll.pha', 'a.t1b.r', '..i.f..'] },
    red: ['L.sssxL', '.xxax..', '...1...'],
    ri: 'bag', rt: 'New: no gold.', rx: 'You cannot buy anybody, and you cannot send anybody home. You only choose where they stand and what they do.', tw: 'No gold: these men are all you have',
    lesson: 'Farmers, a few good men, one catapult, one smoke thrower. It is not the army you wanted. It is enough, if everyone stands where he is worth the most.', fact: 'Tabuk, year 9 of the Hijrah. There were not enough animals for everyone. Some men came and asked for one, and there was none left. They went home with tears in their eyes, because they had nothing to give. Surah at-Tawbah, verse 92, speaks of them.', st: [.4, .68], hint: 'Spearmen at the left end of line 1 and pikemen at the right end, for the riders. The shield-bearers between two squads of levies in the middle, all on Hold. Smoke throwers behind the shields, archers further back, the catapult in the last line.'
  },
  { /* 27 */
    name: 'Who is over there?', gold: 1600, look: 'autumn', give: [], hide: 1,
    plans: [{ red: ['L.sss.L', 'q.xax.q', 'L..3..L'] }, { red: ['kkkxkkk', '.xh.hx.', '..b1b..'] }, { red: ['shshshs', 'caaaaac', '.t.4.t.'] }],
    ri: 'spy', rt: 'New: you cannot see them.', rx: 'Red has three different armies, and nobody knows which one is there today. One squad of scouts in your army shows you their first line. Two squads show you everyone.', tw: 'Take scouts to see who is there',
    lesson: 'You can build an army that is good against everything, or you can pay for eyes. Both cost something. And after every try Red may have changed, so do not trust what you saw last time.', fact: 'Badr, year 2 of the Hijrah. The Muslims had caught a man who did not want to say how many the Quraysh were. So the Prophet ﷺ asked him how many camels they slaughtered. Ten every day, he said. Then they are a thousand (Musnad Ahmad 948).', st: [.22, .4], hint: 'One squad of scouts on each side, then you see everyone. Against riders: spearmen on Hold at both ends and archers in line 2. Against iron: five squads of shield-bearers on Hold, axes behind them and two catapults. Against shooters: lancers and your scouts around both sides.'
  },
  { /* 28 */
    name: 'Let them come over', gold: 1550, look: 'meadow', give: [], land: { river: [{ x: 0, z: 0, r: 60, rz: 3.4 }], ford: [{ x: -12, z: 0, r: 5, rz: 7 }, { x: 12, z: 0, r: 5, rz: 7 }] },
    red: ['.sssss.', 'xks.skx', 'aaa1aaa'],
    ri: 'river', rt: 'New: a river.', rx: 'Men in deep water are slow and easy to hit, and no horse can charge. There are two shallow places, and every squad looks for the nearest one.', tw: 'Deep water, and two shallow places',
    lesson: 'They are more than you. But first they have to get across, and only two roads are good. Wait for them on your side, and hit them while half of them are still in the water.', fact: 'Al-Buwayb, 634. The Euphrates lay between the armies. Who comes over, asked the Persians, you or we? The Muslims had just lost a battle because they had crossed a river. You come, said al-Muthanna (may Allah be pleased with him). They came, and they were beaten with the water behind them.', st: [.32, .58], hint: 'Two squads of spearmen at each end of line 1 with shield-bearers next to them, all on Hold. Four squads of archers in line 2, two catapults in the last line. Nobody goes into the water.'
  },
  { /* 29 */
    name: 'Dust on the road', gold: 1050, look: 'steppe', give: [], later: [{ t: 26, side: 0, at: 'left', rows: ['..L.L..'] }, { t: 34, side: 0, at: 'right', rows: ['..L.L..'] }, { t: 42, side: 0, at: 'back', rows: ['..sks..'] }],
    red: ['svsssvs', '.xkxkx.', '.aa1aa.', '...t...'],
    ri: 'reserve', rt: 'New: help is coming.', rx: 'More of your men arrive during the battle. A clock under the title tells you when. If nobody of yours is left standing by then, you have lost.', tw: 'Help comes after 26, 34 and 42 seconds',
    lesson: 'Nobody can beat this army with so little gold, and nobody asks you to. You only have to be there when the others arrive. Buy time, not victories.', fact: 'Al-Qadisiyyah, 636. Al-Qa\'qa\' ibn Amr (may Allah be pleased with him) came with a thousand riders, ahead of the big army. He sent them in small groups, one after the other, so that it looked as if help would never stop coming, writes al-Tabari.', st: [.28, .5], hint: 'One squad of knights between two squads of shield-bearers in line 1, spearmen on both sides in line 2, all on Hold. Archers behind the knights, two catapults in the last line. Nobody goes forward.'
  },
  { /* 30 */
    name: 'Few against many', gold: 1450, look: 'dusk', give: [], mod: { king: 1 },
    red: ['sskkkss', '.xhhhx.', '...1...', 'a.a.a.a'],
    ri: 'crown', rt: 'New: one man holds them together.', rx: 'When their commander falls, all of Red runs, no matter how many are left.', tw: 'If their commander falls, Red runs',
    lesson: 'You cannot beat them all, so do not try. They fight because of one man, and he stands behind his lines. Hold the front with little, and find a way to him.', fact: 'Talut marched with a small army against Jalut. Dawud (peace be upon him) killed Jalut, and the big army was beaten, by the permission of Allah. Surah al-Baqarah, verses 249 to 251, tells the story.', st: [.25, .46], hint: 'Three squads of shield-bearers on Hold in the middle, two catapults behind them. Three squads of lancers in the last line with two orders: around the edge, when the lines meet. With Faris they get there faster.'
  },
  { /* 31 */
    name: 'The valley', gold: 1700, look: 'steppe', give: [], rear: 1, land: { hill: [{ x: -27, z: 6, r: 12, h: 4 }, { x: 27, z: 6, r: 12, h: 4 }] }, later: [{ t: 7, side: 1, at: 'left', z: 16, hush: 1, rows: ['..s.s..', '..aa...'] }, { t: 7, side: 1, at: 'right', z: 16, hush: 1, rows: ['..s.s..', '...aa..'] }],
    red: ['..sss..', '.xh1hx.', '..aaa..'],
    ri: 'side', rt: 'New: an ambush.', rx: 'Not all of them stand in front of you. After a few seconds the rest come down from both sides.', tw: 'Somebody is hiding on both sides',
    lesson: 'The army in front of you is small. Too small. Look at the hills on both sides of your own men, and ask yourself where you would hide. Keep somebody who looks that way.', fact: 'Hunayn, year 8 of the Hijrah. Twelve thousand men, more than ever before, and some were proud of their number. At dawn they walked into a valley, and Hawazin were waiting on both sides. They were thrown back, and then they turned round and won. Surah at-Tawbah, verses 25 and 26.', st: [.22, .4], hint: 'Attack first. Four squads of knights in line 1, lancers around both sides, two squads of swordsmen on Hold in line 2. Spearmen on Hold at both ends of the last line. Beat the small army before the others are there.'
  },
  { /* 32 */
    name: 'The wind turns', gold: 1550, look: 'steppe', give: [], mod: { wind: [[0, -1], [28, 1]] },
    red: ['.hshsh.', 'acacaca', '.k.4.k.', '..a.a..'],
    ri: 'wind', rt: 'New: wind.', rx: 'With the wind, arrows and sling stones fly further and hit harder. Against it, the other way round. Smoke goes where the wind goes. After 28 seconds the wind turns.', tw: 'Wind in your face for 28 seconds',
    lesson: 'For now the wind helps them: their arrows reach you long before yours reach them. Do not answer. Hide, or run at them, or make them wait until the wind is yours.', fact: 'Al-Khandaq, year 5 of the Hijrah. After weeks of siege a cold wind came at night. It put out their fires and threw over their pots and tents, and in the morning they were gone. Surah al-Ahzab, verse 9.', st: [.33, .6], hint: 'Stones do not care about the wind. Three squads of shield-bearers on Hold in line 1 with gaps between them, surgeons behind the middle, four catapults in the last line. Javelin men next to your commander, with the order Lines meet.'
  },
  { /* 33 */
    name: 'The caravan', gold: 1600, look: 'steppe', give: [], mod: { road: { from: [-29, 37], to: [27, 37] } }, later: [{ t: 14, side: 1, at: 'left', z: 32, rows: ['..r.r..'] }, { t: 25, side: 1, at: 'right', z: 32, rows: ['..r.r..'] }, { t: 36, side: 1, at: 'left', z: 32, rows: ['..L.L..'] }],
    red: ['.sssss.', '.xaxax.', '...3...'],
    ri: 'cart', rt: 'New: bring them through.', rx: 'Four loaded camels walk along behind your army, from left to right. If they reach the other side, you win. If they are lost, you lose.', tw: 'Bring the caravan to the other side',
    lesson: 'You do not have to beat anybody today. You only have to be in the way. Their riders will not attack your front. They will ride around it.', fact: 'The road from Kufa to Makkah is more than a thousand kilometres of desert. Zubaydah, the wife of Harun al-Rashid, paid for wells, pools and places to rest along the way, for the pilgrims. People still call it Darb Zubaydah, the road of Zubaydah.', st: [.3, .55], hint: 'Shield-bearers and a squad of knights on Hold in line 1, two squads of archers behind them. Spearmen on Hold at both ends of lines 3 and 4, and a war wagon beside them in the last line.'
  },
  { /* 34 */
    name: 'No way around', gold: 1550, look: 'autumn', give: [], cols: [2, 4], land: { pass: 10.5, hill: [{ x: -23, z: -8, r: 15, h: 7 }, { x: 23, z: -8, r: 15, h: 7 }, { x: -23, z: 14, r: 15, h: 7 }, { x: 23, z: 14, r: 15, h: 7 }] },
    red: ['..hkh..', '..iii..', '..a1a..', '..ctc..'],
    ri: 'pass', rt: 'New: a narrow valley.', rx: 'Only three squads fit next to each other, and nobody can go around. The men in front get tired, so it matters who stands behind them.', tw: 'Only three squads fit side by side',
    lesson: 'No wings, no tricks. Here it only matters who lasts longer. Think in rows: who stands in front, who fights over his shoulder, who keeps him on his feet, and what falls on their heads.', fact: 'Myriokephalon, 1176. The emperor Manuel led a huge army with carts and siege engines into a narrow pass. The men of Sultan Kilij Arslan waited on the slopes. The carts blocked the road, and nobody could go forward or back.', st: [.32, .58], hint: 'Knights between two squads of shield-bearers on Hold in line 1, three squads of pikemen behind them. Water carriers and surgeons next to your commander. Two catapults and a squad of archers in the last line.'
  },
  { /* 35 */
    name: 'Before they are ready', gold: 1600, look: 'dawn', give: [], wake: { s: 5, k: 13, L: 17, e: 22, a: 9, x: 11, t: 18 },
    red: ['s.k.k.s', 'L.eke.L', '.a.x.a.', '..t1t..'],
    ri: 'sun', rt: 'New: they are not ready yet.', rx: 'The number above a red squad says how many seconds it still needs. Until then it stands still and can hardly fight. If you attack it, it wakes up sooner.', tw: 'Red still needs time to get ready',
    lesson: 'When this army is ready, it is far too strong for you. But it is early in the morning. Look at the numbers, decide who must never get that far, and be there in time.', fact: 'Khaybar, year 7 of the Hijrah. The Prophet ﷺ did not attack people at night. He waited for the morning. The people of Khaybar came out with their spades and baskets, and there stood the army (Sahih al-Bukhari 2945).', st: [.24, .43], hint: 'Everybody forward. Lancers at both ends of line 1, and between them spearmen and swordsmen in turn. Two squads of archers behind them, scouts around both sides, a catapult in the last line.'
  },
  { /* 36 */
    name: 'He looks first', gold: 1900, look: 'dusk', give: [],
    plans: [{ red: ['L.shs.L', '.xasax.', 'L..3..L', '...r...'] }, { red: ['.kkhkk.', '.xaxax.', '..b2b..'] }, { red: ['.hshsh.', 'caaaaac', 't..4..t', '..p.p..'], ord: { p: 'hold' } }],
    ri: 'spy', rt: 'New: Red has three plans.', rx: 'Tap 1, 2 and 3 to see them. When you press Fight, Red looks at your army and takes the plan that hurts you most.', tw: 'Red\'s plans:',
    lesson: 'Build something that only beats one plan, and he takes another one. So do not look for the best answer. Look for the army that never has a bad day.', fact: 'When the Prophet ﷺ planned an expedition, he spoke of it so that people thought of another place. Ka\'b ibn Malik (may Allah be pleased with him) tells it (Sahih al-Bukhari 2947). Only before Tabuk, a long way against a strong enemy, did he say openly where they were going.', st: [.2, .36], hint: 'Line 1 is full: spearmen at both ends, knights in the middle, and two squads of shield-bearers on each side of the knights, all on Hold. Archers on both sides behind them, one more squad of knights in line 3. Two catapults and two squads of surgeons in the last line.'
  },
  { /* 37 */
    name: 'Three armies', gold: 2000, look: 'steppe', give: [], later: [{ t: 34, side: 1, at: 'back', rows: ['.ss.ss.', '..t.t..'] }, { t: 68, side: 1, at: 'back', rows: ['.skkks.', '..aaa..'] }],
    red: ['.lllll.', '.sssss.', '..a1a..'],
    ri: 'army', rt: 'New: one after the other.', rx: 'A second and a third army are on the way. If the army in front of you is gone, the next one comes at once. Nobody gives you new men or new arrows.', tw: 'Two more armies are on the way',
    lesson: 'The first army is easy. That is the trap: it makes you spend what you need for the third. Arrows run out and iron men get tired. Bring somebody who heals, somebody who carries water, and patience.', fact: 'Iraq, 633. In one spring Khalid ibn al-Walid (may Allah be pleased with him) met four Persian armies, one after the other: at Kazima, at al-Madhar, at Walaja and at Ullays. He beat each of them in a different way.', st: [.2, .38], hint: 'Four squads of knights on Hold: two in line 1 and two further out in line 2, with two catapults between those. Archers next to your commander. In the last line water carriers in the middle and surgeons at both ends, so that the knights last until the third army.'
  },
  { /* 38 */
    name: 'Against yourself', gold: 1750, look: 'meadow', give: [], mirror: .92,
    red: ['.hshsh.', '.xaxax.', 'L..1..L'],
    ri: 'twin', rt: 'New: Red has copied you.', rx: 'This is the army that you used before, in the same places and with the same orders. You have a little less gold than it cost.', tw: 'Red fights like you today',
    lesson: 'Nobody knows this army better than you. Where is it thin? Who has nobody beside him? What would you hate to see on the other side? Buy exactly that.', fact: 'The strong man is not the one who throws others to the ground. The strong man is the one who keeps hold of himself when he is angry. The Prophet ﷺ said so (Sahih al-Bukhari 6114).', st: [.25, .5], hint: 'Tap every red squad and read what it is weak against. Buy that and put it opposite. And remember the orders you gave: Red goes where you sent it.'
  },
  { /* 39 */
    name: 'Over the hill', gold: 2400, look: 'dusk', give: [], over: 30,
    red: ['.w.s.w.', 'gip.pig', '.aa2aa.', '..t.t..'],
    ri: 'over', rt: 'New: the long way.', rx: 'The squads in your last line do not fight in front. They walk around the hills and come out behind Red after 30 seconds.', tw: 'Line 4 comes out behind Red',
    lesson: 'Wagons chained together, guns between them, pikes behind. Nobody gets through there from the front. So do not go through. Decide who takes the long way, and who has to stay alive until they arrive.', fact: 'Constantinople, 1453. A heavy chain closed the harbour, and no ship got past it. So Sultan Mehmed had about seventy ships pulled over a hill on greased logs. One morning they were behind the chain.', st: [.27, .48], hint: 'Knights between four squads of shield-bearers in line 1, all with the order Lines meet. Three squads of archers behind them and two catapults in line 3. In line 4 lancers at both ends and two squads of knights between them: they come out behind Red.'
  },
  { /* 40 */
    name: 'The narrow bridge', gold: 1250, look: 'snow', give: [], land: { river: [{ x: 0, z: 0, r: 60, rz: 4.5 }], bridge: [{ x: 0, k: 'stone' }] },
    red: ['sskkkss', 'xxsssxx', '.aacaa.', '...1...'],
    ri: 'bridge', rt: 'New: a bridge.', rx: 'Nobody gets through the water. There is one bridge, and only a few men can cross at the same time.', tw: 'One bridge, and no other way',
    lesson: 'They are far more than you, but on the bridge they stand behind each other and wait. Do not go over to them. Close the end of the bridge, and let everything you have fall on those who are waiting.', fact: 'Iraq, 634. The Muslims went over a bridge to the other side of the Euphrates, and an elephant killed their leader Abu Ubayd. The historians say that al-Muthanna (may Allah be pleased with him) stayed at the bridge with a few men and fought, until the others were back.', st: [.48, .66], hint: 'In the middle of line 1 one squad of shield-bearers between two squads of spearmen, right behind them three squads of pikemen, all on Hold. Archers on both sides of your commander, two catapults in the last line. Nobody goes onto the bridge.'
  },
  { /* 41 */
    name: 'Old stones', gold: 1650, look: 'snow', give: [], land: { wall: [{ z: 11, side: 0, gate: [0], k: 'stone' }] },
    red: ['.xsesx.', '..sks..', '..a.a..', '.t.1.t.'],
    ri: 'wall', rt: 'New: a wall.', rx: 'Nobody walks through stone. The gate stays closed until Red breaks it, and stones or big animals can also break the wall. Your shooters shoot over it.', tw: 'Your wall, and one gate',
    lesson: 'A wall is not an army. It only decides where the enemy comes in, and that is a lot. Put your best men behind the gate, and use the time until it breaks.', fact: 'Damascus, 1148. A king from France and a king from Germany stood before the city together. The people of Damascus fought for the orchards in front of their walls. After four days the two kings went away.', st: [.24, .31], hint: 'Behind the gate one squad of pikemen between two squads of shield-bearers in line 1, and two squads of pikemen with archers between them in line 2, all on Hold. Four squads of archers in line 3. In the last line two catapults with surgeons between them.'
  },
  { /* 42 */
    name: 'No moon', gold: 1650, look: 'snownight', give: [], land: { night: 1, fire: [{ x: -12, z: 6 }, { x: 0, z: 6 }, { x: 12, z: 6 }] },
    red: ['.xsxsx.', 'sskskss', '..a1a..'],
    ri: 'moon', rt: 'New: night.', rx: 'Shooters only see what is close to them or close to a fire.', tw: 'Shooters only see near the fires',
    lesson: 'Your archers are almost blind today, and Red has brought men who fight with their hands. Stay near your fires, stand close together, and do not run out into the dark.', fact: 'Al-Khandaq, year 5 of the Hijrah, a night of wind and cold. The Prophet ﷺ sent Hudhayfa (may Allah be pleased with him) to look at the enemy camp, and told him not to alarm them. He saw their leader at the fire and could have hit him. He remembered the order, and went back (Sahih Muslim 1788).', st: [.38, .6], hint: 'Line 1 is full: three squads of knights in the middle, shield-bearers beside them and spearmen at both ends, all on Hold. Behind them shield-bearers between two squads of axemen. Archers next to your commander, surgeons in the last line.'
  },
  { /* 43 */
    name: 'Nobody hears you', gold: 1600, look: 'snow', give: [], mute: 1,
    red: ['L.hsh.L', '.xkxkx.', '.aa3aa.', '..t.t..'],
    ri: 'quiet', rt: 'New: a snowstorm.', rx: 'Once the battle has begun, nobody hears you: no new orders, no signal, no order from your commander. What you plan now is what happens.', tw: 'No orders during this battle',
    lesson: 'Until now you always had a last word during the battle. Not today. Give every squad an order that is still right in a minute, and use "Lines meet" for those who have to come later.', fact: 'Mu\'tah, year 8 of the Hijrah. Before the army left, the Prophet ﷺ named three commanders: if the first one falls, then the second, and then the third (Sahih al-Bukhari 4261). All three fell that day, may Allah be pleased with them.', st: [.42, .62], hint: 'Knights between two squads of shield-bearers in the middle of line 1, spearmen at both ends, all on Hold. Three squads of archers behind them. Two squads of lancers on the outside of line 3, with two orders: around the edge, when the lines meet. A catapult in the last line.'
  },
  { /* 44 */
    name: 'Back to back', gold: 1800, look: 'snow', give: [], later: [{ t: 12, side: 1, at: 'far', rows: ['.ss.ss.'] }],
    red: ['.hsksh.', '.x.x.x.', '..a1a..'],
    ri: 'backs', rt: 'New: they are behind you too.', rx: 'After 12 seconds a second army comes from behind.', tw: 'The second army comes from behind',
    lesson: 'Every line has a back, and today yours is a front as well. Decide who looks where before it begins. Whoever turns round in the middle of a fight turns round too late.', fact: 'Acre, 1189. The crusaders lay around the city, and Salahuddin lay around the crusaders. For almost two years the army in the middle had to look both ways.', st: [.5, .7], hint: 'Line 1: three squads of shield-bearers with knights between them, on Hold. Line 4: pikemen in the middle, spearmen beside them and shield-bearers outside, on Hold too. Archers, two catapults and your commander stand in between, where nobody gets to.'
  },
  { /* 45 */
    name: 'The empty place', gold: 1800, look: 'snow', give: [], later: [{ t: 40, side: 1, at: 'back', rows: ['.....LL'] }],
    red: ['kkhs...', 'xsx....', '.aa1...', '.t.....'],
    ri: 'hole', rt: 'New: a hole in their line.', rx: 'On the left nobody stands in front of you. After 40 seconds other riders will be there.', tw: 'The left side is open for 40 seconds',
    lesson: 'An open side is an invitation, and it does not last. Hold on the right with as little as possible, and send everything fast through the hole before somebody closes it.', fact: 'Quraysh had once caught Hudhayfa and his father (may Allah be pleased with them), and let them go when they promised not to fight at Badr. They told the Prophet ﷺ, and he sent them home: a promise is kept, even to the enemy (Sahih Muslim 1787).', st: [.4, .6], hint: 'Two squads of lancers one behind the other on the far left, with the order Around left: nobody is in their way. Knights and three squads of shield-bearers hold the middle and the right. Behind them axemen and two squads of archers, two catapults on the right of the last line. With Faris the riders get there faster.'
  },
  { /* 46 */
    name: 'The Quiet One', gold: 2000, look: 'snow', give: [], brain: 2,
    red: ['.hsksh.', 'x..k..x', 'L.a4a.L', '..t....'],
    ri: 'bulb', rt: 'New: a general who thinks.', rx: 'He keeps men back and sends them where your line bends. He goes around when your middle is strong, and he pulls a squad out before it is lost.', tw: 'Red watches you and answers',
    lesson: 'Until now Red had a plan. This man has an answer. So show him no hole, do not use everything at once, and keep somebody back longer than he does.', fact: 'The Prophet ﷺ said that war is deception (Sahih al-Bukhari 3030). An-Nawawi explains that every trick in war is allowed, except one: to break a treaty or a promise of safety.', st: [.22, .45], hint: 'Line 1 is full: spearmen at both ends, knights in the middle, and two squads of shield-bearers on each side of the knights, all on Hold. Four squads of archers behind them. In the last line a second squad of knights between two catapults, for the place where he breaks through.'
  },
  { /* 47 */
    name: 'Knock first', gold: 1950, look: 'snow', give: [], land: { wall: [{ z: -11, side: 1, gate: [-12, 12], k: 'wood' }] },
    red: ['.hs.sh.', '.a.p.a.', '..k1k..', '...t...'], ord: { h: 'hold', s: 'hold', p: 'hold', a: 'hold', k: 'hold', t: 'hold' },
    ri: 'gate', rt: 'New: their fence.', rx: 'This time Red stands behind a wall, with two gates. Men break a gate slowly, axes are faster, and stones break the fence as well.', tw: 'Two gates, and both are closed',
    lesson: 'You have to get in, and behind each gate somebody is waiting for you. Bring something heavy for the wood, and let your catapults work before your men arrive.', fact: 'When Abu Bakr (may Allah be pleased with him) sent an army to Syria, he gave its leader ten rules. Kill no woman, no child and no old man, cut down no fruit tree, destroy no place where people live (Muwatta of Malik, book 21, number 10).', st: [.42, .55], hint: 'Axemen opposite both gates in line 1 and again in line 2, knights in the middle and shield-bearers behind them. Everybody advances. Four squads of archers next to your commander, and four catapults in the last line.'
  },
  { /* 48 */
    name: 'Those who were afraid', gold: 1500, look: 'snow', give: [], ban: ['sword', 'pike', 'axe', 'knight', 'archer', 'crossbow', 'gunner', 'fire', 'catapult', 'rocket', 'wagon', 'scout', 'camel', 'lancer', 'harcher', 'elephant', 'banner', 'surgeon', 'hook', 'mantlet'],
    red: ['.sssss.', 'x.k.k.x', '.aa1aa.'],
    ri: 'two', rt: 'New: only simple people.', rx: 'No knights, no riders, no archers, no machines. Today there are only people with pitchforks, shields, spears, javelins, slings, stakes and water.', tw: 'Only simple people fight today',
    lesson: 'Nobody here is strong. But they are many, they cost little, and they know what stands behind them. Put the shields in front, let the others throw, and let nobody stand alone.', fact: 'Sa\'d ibn Abi Waqqas (may Allah be pleased with him) once thought that he had more merit than some others. The Prophet ﷺ told him that you are only helped and provided for because of the weak among you (Sahih al-Bukhari 2896).', st: [.13, .22], hint: 'Five squads of shield-bearers in line 1 and spearmen at both ends, all on Hold. Four squads of javelin men behind them. Levies on both sides of your commander, and two squads of slingers in the last line.'
  },
  { /* 49 */
    name: 'Two holes', gold: 1850, look: 'snow', give: [], land: { wall: [{ z: 0, side: 2, gap: [-12, 12], k: 'stone' }] },
    red: ['.hxkxh.', '.s.i.s.', '.a..aa.', '..t2t..'],
    ri: 'hole', rt: 'New: a broken wall.', rx: 'An old wall crosses the field. It belongs to nobody, and it has two holes, one on the left and one on the right.', tw: 'A wall with two holes',
    lesson: 'Both armies have to go through the same two holes. You can guard both of them, or you can be very strong at one. Whoever goes through first stands alone on the other side.', fact: 'Egypt, 641. The fortress of Babylon stood where Cairo is today, and it held out for months. The historians say that az-Zubayr (may Allah be pleased with him) put a ladder against the wall and climbed up first.', st: [.28, .38], hint: 'Everything stands opposite the left hole: shield-bearers between two squads of knights in line 1, three squads of pikemen behind them, all on Hold. Four squads of archers next to your commander, and three catapults on the left of the last line.'
  },
  { /* 50 */
    name: 'Until morning', gold: 1900, look: 'snownight', give: [], land: { night: 1, fire: [{ x: -12, z: 5 }, { x: 0, z: 5 }, { x: 12, z: 5 }], wall: [{ z: 11, side: 0, gate: [0], k: 'stone' }] }, later: [{ t: 34, side: 1, at: 'back', rows: ['.xs.sx.', '...t...'] }, { t: 70, side: 1, at: 'back', rows: ['.ekske.', '..a.a..'] }],
    red: ['.sssss.', '.x.x.x.', '..a4a..'],
    ri: 'moon', rt: 'New: three attacks in one night.', rx: 'First one army, then a second, then a third. You have your wall, your fires, and the men who are standing here now.', tw: 'They come three times tonight',
    lesson: 'The first attack makes you tired, the second one wants the gate, the third one wants you. Do not spend everything on the first. Keep your men behind the stone, and keep them alive.', fact: 'The Prophet ﷺ spoke of two eyes that the Fire does not touch: an eye that has wept out of fear of Allah, and an eye that has kept watch through the night in the way of Allah (Jami\' at-Tirmidhi 1639).', st: [.5, .72], hint: 'Shield-bearers and pikemen in turn behind the wall, all on Hold. Five squads of archers behind them. Surgeons on both sides of your commander, and three catapults in the last line.'
  },
  { /* 51 */
    name: 'One more line', gold: 1800, look: 'dawn', give: [], brain: 2, later: [{ t: 32, side: 0, at: 'left', rows: ['..m.m..', '...e...'] }, { t: 44, side: 0, at: 'right', rows: ['..L.L..', '...L...'] }],
    red: ['sskkkss', '.xhxhx.', 'Laa4aaL', '..tbt..'],
    ri: 'reserve', rt: 'The last battle.', rx: 'The Quiet One leads his army himself, and he thinks. But somebody is coming to help you, first from the left and then from the right.', tw: 'Help comes after 32 and 44 seconds',
    lesson: 'You know everything that you need. Stones against crowds, points against horses, somebody who holds, and somebody who comes at the right moment. Stay on your feet until the dust on the road is here.', fact: 'Makkah, year 8 of the Hijrah. The Prophet ﷺ came back with ten thousand men to the city that had driven him out. Whoever put down his weapon was safe, and whoever closed his door was safe (Sahih Muslim 1780).', st: [.36, .58], hint: 'Three squads of knights in the middle of line 1, shield-bearers beside them and spearmen at both ends, all on Hold. Two squads of archers behind them, surgeons and axemen next to your commander, two catapults in the last line.'
  }
];
LEVELS.forEach((l, i) => { l.n = i + 1; });
const troopsUpTo = n => { const out = []; for (let i = 0; i < n; i++) for (const t of LEVELS[i].give) out.push(t); return SHOP.filter(t => out.includes(t)); };
const CMDAT = { leon: 1, ren: 4, haru: 7, kaze: 9 }; // the battle in which a commander joins
const cmdsUpTo = n => CMDS.filter(k => CMDAT[k] <= n);
/* the order in which the player gets his troops and commanders, and the battle that brings each of them */
const QUEUE = LEVELS.flatMap(l => l.give), CQUEUE = CMDS.slice().sort((a, b) => CMDAT[a] - CMDAT[b]), comesAt = t => CMDAT[t] || LEVELS.find(l => l.give.includes(t)).n;
const foesOf = l => [...new Set([...(l.plans || [l]), ...(l.later || []).filter(g => g.side).map(g => ({ red: g.rows }))].flatMap(p => readArmy(p.red).squads.map(s => s.t)))];
/* the red army (v: which of its plans) and the rules of a battle, ready for new Battle() */
const redOf = (l, v = 0) => { const p = l.plans ? l.plans[v] : l; return readArmy(p.red, p.ord, l.wake); };
const modOf = l => l.mod || l.later ? Object.assign({}, l.mod, l.later ? { later: l.later.map(g => ({ t: g.t, side: g.side, at: g.at, z: g.z, hush: g.hush, squads: readArmy(g.rows, g.ord).squads })) } : {}) : undefined;
const rosterOf = l => [...l.give, ...troopsUpTo(l.n).filter(t => !l.give.includes(t))].filter(t => !(l.ban || []).includes(t));
/* over: the squads in Blue's last line take the long way and come out behind Red */
const setup = (l, blue, v, o) => {
  let mod = modOf(l), A = blue; if (l.over) { const far = blue.squads.filter(q => q.r === 3 && !U[q.t].cmd); if (far.length) { A = { squads: blue.squads.filter(q => !far.includes(q)) }; mod = Object.assign({}, mod, { later: [...(mod && mod.later || []), { t: l.over, side: 0, at: 'far', squads: far.map(q => Object.assign({}, q, { c: 6 - q.c, r: 0 })) }] }); } }
  return Object.assign({ armies: [A, redOf(l, v)], land: l.land || {}, feint: l.feint, mod, brain: l.brain ? [0, l.brain] : undefined }, o);
};
/* how well one of Red's plans does against this army: more is better for Red. The same answer every time */
const judge = (l, blue, v) => { const B = new Battle(setup(l, blue, v, { seed: 77, auto: [true, true] })); while (!B.over && B.t < 190) { B.step(1 / 30); B.ev.length = 0; } return B.over && B.over.win ? 1 + B.power(1) / B.start[1] : -B.power(0) / B.start[0]; };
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
