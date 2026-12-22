/* ================= THE STORY =================
   Wars, scenes and the map. People and places are invented, and the game says so. The history notes in levels.js are true.
   A scene is played on the field of its battle, with its armies: ui.js moves the time (tale, teller), Tale.look moves the camera.
   Shots: @ (the one who speaks), on:kell (a certain person), sky, low, wide, high, rise (from the commander up into the air), line0 / line1 (along the first line of Blue / Red), boss (Red's commander),
   cape (Blue's commander, cape:ren = a certain one), u1:elephant (a squad of Red, u0 of Blue), hill, river, bridge, pass, wall0 1 2, cart. With ! the men move. */
/* the wars. so: the story so far, told again on the fields of the battles that are named there: [battle, shot, sentence, who, more] or [battle, 'ask', choice] */
const WARS = [
  { name: LX('The Mill'), from: 1, to: 9, land: 'valley', so: [
    [1, 'sky', LX('Your valley has a mill, three villages and no soldiers. Then Orvan, a red general, wanted the mill.')],
    [1, 'on:layth', LX('Layth is the miller. He has the loudest voice in the valley, and you see where everybody should stand. So the two of you began.'), '', { p: 'layth' }],
    [3, 'on:nabil', LX('Nabil is seventeen and looks after the sheep. He is always afraid, and he comes back every morning.'), '', { p: 'nabil' }],
    [5, 'on:thabit', LX('Thabit is a mason. He only came to mend the wall of the mill. He still has not finished it.'), '', { p: 'thabit' }],
    [9, 'on:brugo', LX('On the other side stands Brugo, captain of the iron men. He never takes a step back. He went home walking backwards.'), '', { p: 'brugo' }],
    [6, 'on:orvan', LX('Orvan himself stood on our hill, and we drove him away.'), '', { p: 'orvan' }],
    [6, 'on:varek', LX('But next to him there is always Varek, his scribe. Very polite, with ink on his fingers. He counts us, and he writes everything down.'), '', { p: 'varek' }],
    [6, '@', LX('"Layth, miller, loud. Nabil, seventeen, afraid. The one with the stick: question mark."'), 'varek'],
    [8, 'on:saqr', LX('Saqr, a hunter, came down from the rocks and helped us. "I am leaving tomorrow," he says. He says it every day.'), '', { p: 'saqr' }],
    [8, 'on:kell', LX('Kell, the captain of the red riders, lay under his horse with a broken leg. We carried him to the mill.'), '', { p: 'kell' }],
    [9, '@', LX('The next day we shot at the mill, with Kell inside. He is one man. The mill is worth more.'), 'varek'],
    [9, 'ask', 2],
    [9, 'rise', LX('We won, and Kell gave his word: never again will he ride into our valley. We gave him back his horse.')],
    [9, 'on:faris', LX('At the end Faris came, faster than his own horse. He can do everything, except wait.'), '', { p: 'faris' }],
    [9, 'high', LX('In Orvan\'s tent lay a map: a line through every mill, every well and every bridge. The next one was ringed in red: Seven Wells.')],
    [9, '@', LX('That is my home. My father has the third well. Are you coming with me?'), 'faris']] },
  { name: LX('Seven Wells'), from: 10, to: 20, land: 'plain', so: [
    [10, 'sky', LX('Seven Wells had once given us water. Orvan wanted the wells, because whoever has the water has the people.')],
    [11, 'u1:elephant', LX('He bought elephants, lancers, everything. The smallest elephant stayed with us. Nabil called it Date.')],
    [14, '@', LX('I built a wall out of men, for the mason! He brought me water afterwards. A good man.'), 'brugo'],
    [15, 'low', LX('We won at every well. But once three places at the fire stayed empty, and we prayed for them.')],
    [18, 'on:nabil', LX('Nabil carried water between the lines, to Blue and to Red.')],
    [20, 'on:kell', LX('Before the last battle Kell warned us in secret, so that the children could leave.')],
    [20, 'on:faris', LX('We won. Then Faris rode after them with forty friends. At midnight only his horse came back, with a letter.')],
    [20, '@', LX('"I knew that he would not wait. Thank you for the riders."'), 'varek']] },
  { name: LX('The Grey River'), from: 21, to: 30, land: 'river', so: [
    [21, 'on:faris', LX('Faris came back with eleven friends. Twenty-nine were prisoners, because he had not waited. We went to get them.')],
    [24, 'on:kell', LX('Kell secretly left us a cord with twenty-nine knots. That is how we knew: they are all alive.')],
    [26, 'on:merchant', LX('At the river there was a kind salt merchant. Nabil told him everything about us. Then Red was always there before us.'), '', { p: 'merchant' }],
    [27, 'ask', 4],
    [29, 'wide', LX('When we could not hold out any longer, Seven Wells came, with riders and four sacks of dates.')],
    [30, 'on:orvan', LX('Orvan fell, and our surgeon saved his life. Then he laughed: he had never been the one who sends the armies.')],
    [28, 'on:varek', LX('It was Varek, the polite scribe. He was the salt merchant too. Nobody looks at a man who is only writing.'), '', { p: 'varek' }],
    [30, '@', LX('He has taken my friends into the mountains, on the Salt Road. It goes right past your valley.'), 'faris']] },
  { name: LX('The Salt Road'), from: 31, to: 39, land: 'peaks', so: [
    [31, 'sky', LX('We were on our way home, with wheat for the winter, and with Orvan as our prisoner.')],
    [34, '@', LX('As a boy Varek saw a town quarrel about bread until there was none left. Now he wants to have all of it, so that nobody quarrels.'), 'orvan'],
    [33, 'cart!', LX('Kell had orders to burn our wheat. He put out his torch in the mud.')],
    [36, '@', LX('You see where everybody has to stand. So do I. Come with me.'), 'varek'],
    [36, 'wide', LX('You did not go with him. But behind him the carts with Faris\'s friends drove away.')],
    [38, 'line1', LX('He knew us by heart. He even sent our own army against us, in red.')],
    [39, 'high', LX('When we came home, the valley was empty, and it began to snow. On the door hung a strip of linen, washed and folded.')],
    [39, '@', LX('Kell was here. On foot, because he had promised not to ride. He took them all up the mountain.'), 'saqr']] },
  { name: LX('The Long Winter'), from: 40, to: 51, land: 'snow', so: [
    [40, 'bridge', LX('Three villages fled to the old town. We held the bridge, and the gate, and Varek sat in our mill.')],
    [45, 'line1', LX('Kell was told to burn the town. He said no, and his place stayed empty.')],
    [46, 'ask', 6],
    [47, 'on:faris', LX('Faris waited until you gave the sign. Then he opened the last cart. Twenty-nine. All of them.')],
    [48, 'on:nabil', LX('Nabil talked all night, and in the morning everybody who had always been afraid stood in front.')],
    [51, '@', LX('Why did they all come? There was nothing in it for them.'), 'varek'],
    [51, '@', LX('Because somebody needed them. That is all.'), 'nabil'],
    [51, 'sky', LX('In spring you drew one more line. It was the first furrow.')]] }
];
/* the choices. Both answers are honest, and neither changes a battle. n: the battle, q: the question, a: the two answers, r: what people say then */
const ASKS = {
  1: { n: 3, q: LX('Nabil wants to help. Where do you put him?'),
    a: [LX('In front, next to Layth'), LX('Behind, he brings the arrows')],
    r: [[['@', LX('In front? Me? All right. But Layth stays next to me.'), 'nabil']],
      [['@', LX('Bringing arrows. I can do that. I run fast, above all when I am afraid.'), 'nabil']]] },
  2: { n: 9, q: LX('Kell cannot stay upstairs, the stones fall there. Where do we take him?'),
    a: [LX('Down in the cellar, with the families'), LX('In a room, with two guards')],
    r: [[['@', LX('Down to the families, then. He is wounded, and it is safe there. The children will want to know everything about his horse.'), 'layth']],
      [['@', LX('A room with two guards, then. He is wounded, but he is also their captain. We take care of him, and we take care.'), 'layth']]] },
  3: { n: 10, q: LX('What do we do with our water?'),
    a: [LX('Share all of it now'), LX('Children first, the rest after the battle')],
    r: [[['@', LX('All of it, now! Then we are thirsty together, and nobody forgets why we need these wells.'), 'layth']],
      [['@', LX('The children first. We keep the rest: whoever fights in this heat has to stay on his feet.'), 'layth']]] },
  4: { n: 27, q: LX('So far only your friends know. What do we do?'),
    a: [LX('We tell everybody the truth'), LX('It stays between us')],
    r: [[['@', LX('They have a right to know it. But I want to tell them myself. All right?'), 'nabil'], ['@', LX('All right. And I will stand next to you.'), 'layth']],
      [['@', LX('He will not sleep for a week. That is enough. If anybody asks questions, he can come to me.'), 'layth'], ['@', LX('Thank you. I will make up for it. I do not know how yet.'), 'nabil']]] },
  5: { n: 39, q: LX('Can we believe Orvan?'),
    a: [LX('Yes. We take his path'), LX('Saqr looks at it first')],
    r: [[['@', LX('You believe me? Just like that? Then listen: left at the dead tree. And be careful at the second bend.'), 'orvan']],
      [['@', LX('I was up there all night. The path is real, he even told the truth about the second bend. And I cannot feel my feet.'), 'saqr'], ['@', LX('I would have checked it too.'), 'orvan']]] },
  6: { n: 46, q: LX('What do we do with the forty?'),
    a: [LX('Open the gate'), LX('Let bread and blankets down')],
    r: [[['@', LX('Come in! The soup is thin, but it is warm.'), 'nabil'], ['line0', LX('Nobody slept much that night. In the morning the forty had cleared the snow from the whole street.')]],
      [['@', LX('Careful, the pot is hot! And send the blankets back up when you no longer need them!'), 'nabil'], ['line0', LX('They ate in front of the gate. In the morning they were gone, and the blankets lay there, folded, one on top of the other.')]]] },
  7: { n: 51, q: LX('What happens to Varek now?'),
    a: [LX('He stays and works at the mill'), LX('He goes home, with a cart of wheat')],
    r: [[['@', LX('You want to give bread to everybody? Good. The sacks are over there.'), 'layth'], ['low', LX('He was very bad at carrying sacks. By summer he was only a little bad at it. Sometimes he even laughed.')]],
      [['@', LX('Your town is hungry too, isn\'t it? Then take this cart. And do not share it out alone.'), 'layth'], ['low', LX('In summer a letter came, in very neat writing: "It was enough for everybody. I counted twice."')]]] }
};
/* one scene for each battle. s: [shot, sentence, who says it, { c: only after this answer (2a = choice 2, first answer), p: the plate of a new person }], ['ask', choice], ['note'] = Varek about the last battle.
   e: what happens after the victory. z: the scene that ends a war */
const TALES = {
  1: { s: [
    ['sky', LX('This is your valley. It has a mill, three villages and nine hundred apple trees. It has no soldiers.')],
    ['line1', LX('This morning an army is standing on the road. Its general has sent a letter: by this evening, the mill must be his.')],
    ['on:layth', LX('This is Layth, the miller. The mill wheel is loud, so he has been shouting for twenty years.'), '', { p: 'layth' }],
    ['@', LX('This mill makes the flour for three villages. If we lose it, nobody here has bread this winter.'), 'layth'],
    ['@', LX('I have a voice that everybody hears. But I do not know where to put people. You do.'), 'layth'],
    ['line0', LX('It is true. As a child you already drew lines in the sand, and you saw where everybody has to stand.')],
    ['@', LX('So show me. Where do you want us?'), 'layth']],
    e: [LX('They ran back over the hill. The mill is still ours, and tonight there is warm bread for everybody.'), LX('But Layth found something on the road: the tracks of many heavy horses. They had only been watching.')] },
  2: { s: [
    ['low', LX('The second day. You hear them before you see them: iron, and heavy horses.')],
    ['u1:lancer', LX('Yesterday Red sent men on foot, to test us. Riders like these cost a fortune. Now it is serious.')],
    ['line0', LX('Behind us, the villages are carrying their grain into the mill. They need one more hour.')],
    ['@', LX('A horse once stepped on my foot. Since then I do not trust them.'), 'layth'],
    ['@', LX('But a horse does not run into a point. Not if the man behind it stays where he is.'), 'layth'],
    ['wide', LX('If the riders get through, they take the grain, and the winter is lost before it begins.')]],
    e: [LX('Some of the red riders could not get up any more. We carried them to the mill, washed their wounds and gave them soup.'), LX('One of them said quietly: "Tomorrow the archers come. Somebody counts you every evening, and he writes it down."')] },
  3: { s: [
    ['u1:archer', LX('Seven squads of archers. Between them and us lies the wet meadow behind the mill.')],
    ['on:nabil', LX('This is Nabil. He is seventeen and looks after the sheep of the village. He has never seen a battle.'), '', { p: 'nabil' }],
    ['@', LX('My hands are shaking. Is that normal? Please tell me that it is normal.'), 'nabil'],
    ['@', LX('Mine are shaking too, Nabil. Hold the shield anyway.'), 'layth'],
    ['wide', LX('If the archers get the meadow, nobody can walk to the mill any more without arrows falling on him.')],
    ['ask', 1]],
    e: [[LX('Nabil found eleven arrows in his shield and counted them twice. He is still afraid. The next morning he came back anyway.'), '1a'], [LX('Nabil ran until dark, and one arrow went through his hat. He is still afraid. The next morning he came back anyway.'), '1b'], LX('At the edge of the wood somebody had been standing all day. He had no weapon. He had a book, and he was writing.')] },
  4: { s: [
    ['u1:knight', LX('Four squads of men in iron. Swords slide off them like rain off a roof.')],
    ['on:brugo', LX('The big one in the middle is Brugo, their captain. You can hear him from here.'), '', { p: 'brugo' }],
    ['@', LX('I am Brugo! I have never taken a step back in my whole life! Ask anybody!'), 'brugo'],
    ['on:thabit', LX('And this is Thabit, a mason. He came this morning to mend the wall of the mill. He does not talk much.'), '', { p: 'thabit' }],
    ['@', LX('I came for a wall. These men are standing in my light.'), 'thabit'],
    ['wide', LX('Brugo wants the road to the mill. If he gets it, a whole army can be here tomorrow.')],
    ['@', LX('A strange man, this mason. I like him. Where do we put him?'), 'layth']],
    e: [LX('Brugo went away walking backwards. That way he can still say that nobody has ever seen his back.'), LX('Thabit began to mend his wall. But there was hammering in the red camp too. They are building something big out of wood.')] },
  5: { s: [
    ['line1', LX('Today they do not attack. They have closed the end of the valley, shield next to shield, and they wait.')],
    ['u1:catapult', LX('Behind them stands what they were building: a machine that throws stones over everybody\'s heads.')],
    ['high', LX('For three days no cart with flour has got through. In the other two villages the bread is running out.')],
    ['@', LX('Then we go straight through them! All of us! Now!'), 'layth'],
    ['@', LX('No. A wall is strong in front. Look at the back. Nobody ever mends the back.'), 'thabit'],
    ['high', LX('From up here you see it too: over there, nobody is looking behind him.')]],
    e: [LX('They left in a hurry, and the machine stayed in the grass. Now the children climb on it. The flour is on its way.'), LX('In a red tent lay a page in very neat writing: "Layth, miller, loud. Nabil, seventeen, afraid. The one with the stick: ?" That last one is you.')] },
  6: { s: [
    ['hill', LX('On this hill old Mansur sits on his chair every evening and watches the sun go down.'), '', { p: 'mansur' }],
    ['on:orvan', LX('Today somebody else is standing there: Orvan, the red general. The letter was from him.'), '', { p: 'orvan' }],
    ['@', LX('I asked you politely for the mill. Now I am asking with soldiers.'), 'orvan'],
    ['on:varek', LX('Next to him stands Varek, his scribe. He has a book, ink on his fingers and a very polite voice.'), '', { p: 'varek' }],
    ['@', LX('Good evening. Do not mind me. I only count, and I write everything down.'), 'varek'],
    ['wide', LX('From this hill they can shoot into the yard of the mill. As long as they are up there, nobody can work.')],
    ['@', LX('And they have sat down on my chair.'), 'mansur']],
    e: [LX('Orvan went down the hill without hurrying. In the evening Mansur climbed up, sat down and said: alhamdulillah.'), LX('Varek was the last to leave. He looked at you, not at Layth. Then he turned a page and wrote something down.')] },
  7: { s: [
    ['line1', LX('Orvan is not used to losing. This time he has brought everyone who can walk.')],
    ['@', LX('No more games! Today we simply walk over them!'), 'orvan'],
    ['@', LX('General, I would not put them so close together. But what do I know? I only write things down.'), 'varek'],
    ['line0', LX('We have nobody left to call. Everybody who can hold something in his hands is already here.')],
    ['@', LX('If they walk over us, they walk right into the mill. So they do not walk over us.'), 'layth'],
    ['rise', LX('Then a hunter comes down from the rocks, a bow on his back. He has counted them from up there. All of them.')]],
    e: [LX('When the crowd broke, Layth shouted only one thing: "Let them run!" A man who has thrown his weapon away is only a man again.'), LX('Saqr, the hunter, lives alone in the rocks and likes it that way. "I am leaving tomorrow," he said. Then he ate with us.'), LX('He had also seen riders on the road, in good order. "Those are not like the others."')] },
  8: { s: [
    ['wide', LX('Evening. The shadows are long, and you cannot see how many they are.')],
    ['on:kell', LX('In front rides Kell, the captain of the red riders. The wounded at the mill say: he never leaves anybody behind.'), '', { p: 'kell' }],
    ['@', LX('I have orders to be at the mill before dark. Stand aside, and nobody gets hurt. You have my word.'), 'kell'],
    ['@', LX('Our families are sleeping in that mill tonight. Nobody is standing aside.'), 'layth'],
    ['@', LX('I have watched them for two days. First they hit the wings. Then the middle. Then your back.'), 'saqr', { p: 'saqr' }],
    ['@', LX('Then keep somebody for the end.'), 'thabit']],
    e: [LX('Kell\'s horse had fallen on him, and his leg was broken. Thabit lifted the horse. Then we carried the captain to the mill, to the other wounded.'), LX('Kell said: "You should have left me there. Tomorrow they will shoot at the mill, whether I am in it or not."')] },
  9: { s: [
    ['u1:catapult', LX('Two machines. The first stone fell at dawn, right into the apple trees. The next ones are for the mill.')],
    ['line0', LX('In the mill are our flour, eleven wounded men, and Kell with his broken leg.')],
    ['@', LX('Wait! Kell is still in there! He is one of us!'), 'brugo'],
    ['@', LX('He is one man. The mill is worth more. I have done the sum twice.'), 'varek'],
    ['low', LX('Kell heard it too. He said nothing for a long time.')],
    ['ask', 2],
    ['rise', LX('Then hoofbeats behind us, from the east. Somebody is coming very fast, and he is not waiting for your orders.')]],
    e: [LX('The last red flag went over the hill. The mill is standing, and the wheel is turning.'), LX('The rider from the east is called Faris. He waits for nobody, not even for his own horse.'), LX('Kell gave us his word: never again will he ride into this valley. We gave him back his horse.')],
    z: [
    ['low', LX('That evening we stood in Orvan\'s tent. He had left so fast that his candle was still burning.')],
    ['rise', LX('On the table lay a map of the whole country. Our valley was on it. It was as big as a thumbnail.')],
    ['@', LX('So small? All this, for something so small?'), 'nabil'],
    ['@', LX('It is not about us. Look at the line. He wants every mill, every well and every bridge.'), 'saqr'],
    ['low', LX('There was a red ring around our valley. The next ring already had a date: in five days. The place: Seven Wells.')],
    ['on:faris', LX('Faris stopped laughing. He had come here to ask for help. Seven Wells is his home.'), '', { p: 'faris' }],
    ['@', LX('My father has the third well. I ride tonight. Who is coming with me?'), 'faris'],
    ['@', LX('All of us. But you wait until I have found my boots.'), 'layth']] },
  10: { s: [
    ['sky', LX('Seven Wells lies two days east of our valley. Here everything is flat, and water is worth more than gold.')],
    ['@', LX('Do you see the white houses? The third well belongs to my father. I learned to swim in it. He was not pleased.'), 'faris'],
    ['@', LX('In the dry summer these people sent us water. Now they need us. So here we are.'), 'layth'],
    ['line0', LX('Red riders have closed the wells. The village has not drunk since yesterday. We still have forty buckets from the journey.')],
    ['ask', 3],
    ['u1:harcher!', LX('Then dust. And in the dust, riders who shoot without ever stopping.')],
    ['@', LX('I gave my word about your valley. This is not your valley. I am sorry. Say hello to the children in the cellar.'), 'kell', { c: '2a' }],
    ['@', LX('I gave my word about your valley. This is not your valley. I am sorry. Say hello to my two guards.'), 'kell', { c: '2b' }],
    ['note'],
    ['wide', LX('If we lose here, Orvan decides from today on who drinks and who does not.')]],
    e: [LX('Kell rode away without turning round. On the edge of the first well lay a strip of linen, washed and folded. We had tied it round his leg.'), LX('The village drank until midnight. Then the water in the bucket trembled. Nobody had touched it.')] },
  11: { s: [
    ['low', LX('The water in the bucket trembles again. Then we see why.')],
    ['u1:elephant', LX('Three elephants. They have walked for two months to get here, and nobody told them why.')],
    ['@', LX('My horse says no. I have asked it twice.'), 'faris'],
    ['@', LX('You wanted your wells back? When my animals have walked over them, you can have the mud!'), 'orvan'],
    ['line0', LX('Behind us is the first well. If it falls in, it takes a year to dig a new one.')],
    ['@', LX('Yesterday we gave them all our water. Today they have given me five breads. I only have two hands!'), 'nabil', { c: '3a' }],
    ['@', LX('The children who got our water are sitting on the roofs. They are shouting my name! How do they know my name?'), 'nabil', { c: '3b' }],
    ['@', LX('Everything big has a weak side. Walk around it until you find it.'), 'thabit']],
    e: [LX('The smallest elephant stayed at the well and refused to leave. Nabil called it Date, because it eats nothing else.'), LX('In the night Saqr came back from the hills. "Orvan has twice as many men as we have. He will be here in the evening."')] },
  12: { s: [
    ['wide', LX('Evening at the second well. For each of us there are two of them.')],
    ['@', LX('Look at them! They are few, and they are tired. Straight ahead, and we are done before supper!'), 'orvan'],
    ['@', LX('General, they look like people who are waiting for something.'), 'varek'],
    ['@', LX('You are here to write, Varek. So write: victory.'), 'orvan'],
    ['@', LX('He believes that we are tired. We are tired. That part of the trap is easy.'), 'saqr'],
    ['@', LX('And I have to keep quiet until they are close? This will be the hardest hour of my life.'), 'layth'],
    ['line0', LX('If Orvan takes this well, the road to the other five is open.')]],
    e: [LX('Varek had to cross out the word "victory". He did it very neatly.'), LX('That night Saqr crept up to the red camp. "Somebody was scolding the general," he said. "Very quietly. And the general only said: yes. Yes. Yes."')] },
  13: { s: [
    ['u1:lancer!', LX('Four squads of heavy riders. Orvan has given Kell everything that has four legs.')],
    ['@', LX('My men only get paid when I ride. They have families too. So please, get out of the way this time.'), 'kell'],
    ['line0', LX('Behind us is the road on which Seven Wells carries water to its fields. Without it, the harvest dies in a week.')],
    ['note'],
    ['low', LX('A man from the village says that his animals can help. They have long legs and a very bad opinion of horses.')],
    ['@', LX('Those things? Next to my horse? It has smelled them, and now it wants to go home.'), 'faris'],
    ['@', LX('If the red horses feel the same, I will take ten.'), 'layth']],
    e: [LX('The red horses went home with their heads down. The camels got dates that evening, and looked as if they had expected it.'), LX('But at night there was hammering again behind the third well. Thabit lifted his head. "I know that hammer."')] },
  14: { s: [
    ['line1', LX('The third well. Brugo has built a wall out of men, from one side of the field to the other. There is no hole in it.')],
    ['@', LX('Mason! I have built this for you! Is yours finished at last?'), 'brugo'],
    ['@', LX('No. Somebody keeps disturbing me.'), 'thabit'],
    ['@', LX('That is my father\'s well behind them. He is standing on his roof and shouting what we are doing wrong.'), 'faris'],
    ['wide', LX('As long as this wall stands, half of the village gets no water.')],
    ['@', LX('I know what a wall is afraid of. Things that get stuck in it.'), 'thabit']],
    e: [LX('Brugo sat between his broken shields. Thabit brought him a cup of water. Neither of them said a word, and both seemed to like it.'), LX('Only when he left did Brugo say: "The scribe has ordered poles. Very long ones. Be careful, mason."')] },
  15: { s: [
    ['u1:pike', LX('Brugo was right. Poles as long as three men. In front of them there is no place to stand.')],
    ['note'],
    ['line1', LX('But whoever carries something so heavy turns round slowly. From the side they are only tired men.')],
    ['wide', LX('Behind us is the fourth well. Most of the families of Seven Wells live around it.')],
    ['@', LX('I do not count the arrows in my shield any more. I count us. This morning we were all here.'), 'nabil'],
    ['@', LX('And tonight I want to see every single one of you at the fire. That is an order!'), 'layth'],
    ['low', LX('Nobody answers. Everybody knows that you cannot order that.')]],
    e: [LX('We won. But in the evening three places at the fire were empty. Layth said the three names, one after the other, and we prayed for them.'), LX('Saqr had wanted to leave long ago. That night he sat down with us at the fire for the first time, and he stayed until morning.')] },
  16: { s: [
    ['u1:elephant', LX('Elephants again, one on each side and one in the middle. They have had nothing to eat for two days.')],
    ['@', LX('Somebody thinks that hunger makes them wild. Orvan does not have ideas like that. Somebody has them for him.'), 'saqr'],
    ['@', LX('Date is standing behind the houses and trembling. I think it knows them.'), 'nabil'],
    ['line0', LX('Behind us are the market and the school. If the animals run in there, nobody can stop them.')],
    ['@', LX('I am the potter. I have brought you pots. They stink terribly, don\'t they? I am very proud of them.'), 'potter', { p: 'potter' }],
    ['@', LX('How do you close such a thing? No, wait, do not show me!'), 'layth']],
    e: [LX('The elephants ran home, right through Orvan\'s tents. In one of them we found the bill for the animals.'), LX('It was not Orvan who had paid. There was no name on it. Only a thumbprint, in ink.')] },
  17: { s: [
    ['line1', LX('Everything that Red could buy is coming at once. We could never pay for an army like that.')],
    ['line0', LX('So we have chosen the place, and we have chained our carts together. Nobody goes forward today, and nobody goes back.')],
    ['@', LX('Nobody goes forward? For how long?'), 'faris'],
    ['@', LX('Until it is over, Faris.'), 'layth'],
    ['low', LX('Under our feet are the cellars of the village. The families are sitting down there in the dark, and they hear everything.')],
    ['@', LX('General, leave them a way out. Nobody fights as hard as a man who has no way out.'), 'kell'],
    ['@', LX('Interesting. I will write that down. Attack.'), 'varek']],
    e: [LX('Then it was so quiet that we heard the chains in the wind. One after the other, the children came out of the cellars.'), LX('In the evening Saqr was still thinking. "Who said \'attack\'?" he asked. "That was not the general."')] },
  18: { s: [
    ['line1', LX('Four lines, one behind the other. Whoever beats the first one has beaten a quarter.')],
    ['@', LX('People get tired. It is the only thing that I can always rely on.'), 'varek'],
    ['note'],
    ['@', LX('Do not be strong now. Be strong this evening.'), 'layth'],
    ['@', LX('At the mill I stood in front. Today I carry the water. It is harder: you have no shield.'), 'nabil', { c: '1a' }],
    ['@', LX('At the mill I carried the arrows. Today I carry the water. It is heavier, but people say thank you.'), 'nabil', { c: '1b' }],
    ['@', LX('Thabit, you are carrying enough for four men. You could ask for help.'), 'layth'],
    ['@', LX('I could.'), 'thabit'],
    ['wide', LX('Behind us there are only three wells left. And the sun has only just come up.')]],
    e: [LX('When the sun went down, Nabil was still running. He gave water to everybody who called, blue or red. Nobody had told him to.'), LX('One of the red men held on to his sleeve. "Tomorrow they are sending the farmers in front. They do not even have shoes. Please."')] },
  19: { s: [
    ['hill', LX('We have the hill, and behind it the last two wells. They have everything else.')],
    ['u1:levy', LX('In front walk farmers with pitchforks. They have been promised land. Our land.')],
    ['@', LX('Keep walking! Whoever is up there first gets the field with the apple trees!'), 'orvan'],
    ['@', LX('They hold their forks the way I did, on the first day.'), 'nabil'],
    ['@', LX('You down there! Whoever puts down his fork goes home, free! I will shout it until the last row has heard me!'), 'layth'],
    ['@', LX('And behind the farmers come those who are not farmers. Wait until they stand close together.'), 'saqr']],
    e: [LX('Hundreds of pitchforks lay in the grass. The farmers waited for their punishment. Nabil brought them bread.'), LX('"Who promised you our land?" asked Layth. A farmer thought about it. "Not the general. The quiet one next to him, with ink on his fingers."')] },
  20: { s: [
    ['line1', LX('This is the army that Red keeps for special days. It has never lost.')],
    ['on:kell', LX('Kell leads it. In the night he secretly sent us a rider: take the children away from the wells before morning.')],
    ['@', LX('You took me to your families when my own people shot at me. Now I have paid it back. More than that I cannot do.'), 'kell', { c: '2a' }],
    ['@', LX('Your two guards gave me their blankets when my own people shot at me. Now I have paid it back. More than that I cannot do.'), 'kell', { c: '2b' }],
    ['line0', LX('The children are gone. Their fathers came back, with whatever they could carry. Behind us is the last well.')],
    ['note'],
    ['@', LX('When they run, I will get Orvan for you.'), 'faris'],
    ['@', LX('When they run, you stay here, Faris. Did you hear me? Faris?'), 'layth']],
    e: [LX('The army that had never lost ran away. Seven Wells is free, and seven buckets went down at the same time.'), LX('Faris laughed out loud and rode after them with forty friends. "I will be back before the bread is ready!"')],
    z: [
    ['wide', LX('We put the bread on the table, and we waited.')],
    ['@', LX('He is only late. He is never late. But today he is late.'), 'layth'],
    ['low', LX('The bread got cold. Nobody touched it.')],
    ['low', LX('At midnight a horse came back. It was Faris\'s horse, and nobody was sitting on it.')],
    ['@', LX('There is a letter on the saddle. The writing is very neat.'), 'nabil'],
    ['@', LX('"I knew that he would not wait. Thank you for the riders. Your servant, Varek."'), 'varek'],
    ['@', LX('The scribe? But the scribe only writes things down!'), 'nabil'],
    ['@', LX('Get your things. We are going to fetch them. I am not leaving tomorrow either.'), 'saqr']] },
  21: { s: [
    ['low', LX('Before sunrise somebody comes across the plain on foot. It is Faris. Eleven friends are with him. Twenty-nine are missing.')],
    ['@', LX('They ran away, and I believed them. Behind the hill the others were waiting. They have twenty-nine of us. Because of me.'), 'faris'],
    ['wide', LX('Red is taking the prisoners to the Grey River. If we do not catch up with them, we may never find them again.')],
    ['@', LX('Today I have orders to run away. Me! Brugo! It is only a trick, do you hear? It does not count!'), 'brugo'],
    ['@', LX('If I want to ride after them today, hold my reins. Please.'), 'faris'],
    ['@', LX('I will hold them. I should have done it the last time, instead of shouting.'), 'layth']],
    e: [LX('Red ran twice that day, and the second time it was real. Nobody rode after them.'), LX('In the evening Faris wrote to twenty-nine families, one letter after the other. He promised nothing. He wrote: "I will look for them until I find them."')] },
  22: { s: [
    ['hill', LX('Two hills on the way to the river, and behind them grass as high as a horse.')],
    ['@', LX('Nobody gets to the river today! I am standing on the road, and I am staying on it!'), 'brugo'],
    ['wide', LX('If he holds us up until tonight, the prisoners are on the other side.')],
    ['line0', LX('You give the riders to Faris again. Nobody says anything. Everybody looks at him.')],
    ['@', LX('This time I wait until you say so. Even if it takes until tomorrow.'), 'faris'],
    ['@', LX('Then he waits behind the hill. There nobody can see how hard it is for him.'), 'saqr']],
    e: [LX('Faris waited, and it was the longest hour of his life. In the evening Layth gave him the first piece of warm bread.'), LX('Before Brugo went away backwards, he said to Thabit: "Your friends are alive, mason. Across the river. You did not hear that from me."')] },
  23: { s: [
    ['wide', LX('The Grey River, and the only bridge. Orvan is standing in front of it with everything he has.')],
    ['@', LX('I have paid a fortune for all this iron! Today I finally want to see something for my money!'), 'orvan'],
    ['line1', LX('Look closely. Nearly all his iron stands on one side.')],
    ['note'],
    ['@', LX('If everything heavy is over there, then the rest is only cloth.'), 'saqr'],
    ['@', LX('I can see the road on the other side. That is where they took them.'), 'faris']],
    e: [LX('Orvan fled across the bridge and tore it down behind him. Some of his own men were still on our side. They are eating with us tonight.'), LX('They told us: "Your friends are in a wooden camp, and it moves every week. Only the scribe knows where it is."')] },
  24: { s: [
    ['u1:lancer!', LX('We are looking for a place to cross. Kell finds us first, with lancers and iron men right behind them.')],
    ['on:kell', LX('Two of Orvan\'s men ride beside him. They are not watching us. They are watching him.')],
    ['@', LX('I have nothing to say to you! Nothing at all!'), 'kell'],
    ['@', LX('He said that very loudly. Kell never speaks loudly.'), 'nabil'],
    ['@', LX('A house without a door gets its walls kicked in. So give them a door, where you want it.'), 'thabit'],
    ['wide', LX('If they throw us back here, we lose the river, and the way to the twenty-nine.')]],
    e: [LX('When they were gone, Nabil found a cord in the grass, just where Kell had stopped. It had twenty-nine knots in it.'), LX('Faris counted them three times. Twenty-nine. They are all alive. Then it began to rain.')] },
  25: { s: [
    ['low', LX('It has rained all night. The strings of our bows hang down like wet grass.')],
    ['@', LX('A bow without a string is a stick. Today I am standing in the second line, with a stick. Do not laugh.'), 'saqr'],
    ['@', LX('What a country! When it belongs to me, I will have a roof built over it!'), 'orvan'],
    ['wide', LX('The river is rising. By tonight nobody can get across any more. We have to win this place before that.')],
    ['@', LX('They are over there, and the water is rising. And I am waiting. I only wanted to say it.'), 'faris'],
    ['@', LX('Then the old way today: close together, and nobody lets go of anybody.'), 'layth']],
    e: [LX('We won, and half of our army got across. Then the river rose as high as a man, and the other half had to stay behind.'), LX('The money was with the other half. So were the cooks.')] },
  26: { s: [
    ['line0', LX('These are the men on our side of the river: farmers, a few good soldiers, one catapult.')],
    ['@', LX('It is not much. It is what we have. Where do you want it?'), 'layth'],
    ['on:merchant', LX('A salt merchant is stuck here too, because of the rain. A kind man. He gives us salt for nothing.'), '', { p: 'merchant' }],
    ['@', LX('Tell me, my boy, where do you all come from? I do like a good story.'), 'merchant'],
    ['@', LX('Really? Nobody has ever asked me that! Well, it all began at the mill...'), 'nabil'],
    ['line1', LX('And Red has noticed that we are only half an army. If they push us into the water, it is over.')]],
    e: [LX('We held out. Two days later the water fell, and the others came across, with the money and the cooks.'), LX('The merchant shook hands with everybody. In Nabil\'s hand he left a black mark. "From the salt sacks," he said.')] },
  27: { s: [
    ['wide', LX('For a week now, wherever we go, Red is already there. This time we do not even see who is waiting for us.')],
    ['@', LX('Somebody is telling them our way. Somebody who has eaten with us.'), 'saqr'],
    ['@', LX('It was me. The salt merchant asked so nicely. I told him everything. The names. The roads. Everything.'), 'nabil'],
    ['low', LX('Layth says nothing. It is the longest silence that anybody has ever heard from him.')],
    ['ask', 4],
    ['@', LX('Let me go ahead today. I will find out who is standing there. I am good at being small.'), 'nabil'],
    ['wide', LX('If we walk into one more trap, nobody will ever get the twenty-nine out.')]],
    e: [LX('The merchant\'s cart stood at the edge of the wood, empty. In it lay a book with all our names, and what each of us can do.'), LX('We knew that neat writing. And next to your name there was still only a question mark.')] },
  28: { s: [
    ['river', LX('The river makes a bend here. Our friends are on the other side, in the wooden camp. And today Red wants to come over to us.')],
    ['@', LX('Today, general. Not tomorrow.'), 'varek'],
    ['@', LX('Yes. Yes, of course. Forward! Everybody into the water!'), 'orvan'],
    ['@', LX('Did you hear that? Which of the two gives the orders over there?'), 'saqr'],
    ['note'],
    ['@', LX('Why should we be the ones who get wet?'), 'thabit'],
    ['wide', LX('If they get across, they push us back into the hills, and the winter comes before we are here again.')]],
    e: [LX('We pulled everybody out of the river who could not swim. In the water nobody asks what colour the hand is.'), LX('One of them told us: "The camp left this morning. And the general has gone across further up, with everything that he has."')] },
  29: { s: [
    ['wide', LX('Orvan has come over the river further up. He has iron, stones and time. We have a handful of men.')],
    ['@', LX('My father has written that he is coming, with everybody who can ride. He complains the whole way. But he comes.'), 'faris'],
    ['@', LX('We gave them our last water. They have not forgotten that. Have they?'), 'nabil', { c: '3a' }],
    ['@', LX('We gave their children our water. They have not forgotten that. Have they?'), 'nabil', { c: '3b' }],
    ['@', LX('Look at them, they are waiting for somebody! Nobody is coming! Nobody ever comes!'), 'orvan'],
    ['line0', LX('If we are thrown back here, Orvan can go straight back to the seven wells.')],
    ['low', LX('Listen. Nothing yet.')]],
    e: [LX('They had ridden for two nights without sleep. Faris\'s father complained about the road, about the weather and about our soup.'), LX('Behind the riders came Date, the smallest elephant, with four sacks of dates. One of them was already empty.')] },
  30: { s: [
    ['line1', LX('You can count them. It does not help. This is everything that Orvan has left.')],
    ['on:orvan', LX('He is standing behind them himself. But the place next to him is empty. For the first time, his scribe is not there.')],
    ['@', LX('His men are afraid of him, and of nothing else. If he falls, they go home.'), 'layth'],
    ['@', LX('Everybody knows what I did. And this morning somebody still kept a place for me.'), 'nabil', { c: '4a' }],
    ['@', LX('Most of them do not know what I did. One day I will tell them myself. First I want to be useful.'), 'nabil', { c: '4b' }],
    ['@', LX('Show me the way to him. And tell me when. I do not move before that.'), 'faris'],
    ['wide', LX('Behind him the road goes to the wooden camp. If we get through, we have our friends back.')]],
    e: [LX('Faris waited until you gave the sign. Then everything went very fast, and Orvan lay wounded under his own banner.'), LX('Our surgeon went to him first, because he was the worst. Orvan asked why. Nobody had an answer that he understood.')],
    z: [
    ['@', LX('It is over, Orvan. You will not send us any more armies.'), 'layth'],
    ['low', LX('Orvan looked at him. Then he began to laugh, very quietly.')],
    ['@', LX('You believe that I send the armies? I am a man with debts. Somebody else pays. Somebody else tells me where to stand.'), 'orvan'],
    ['@', LX('You have all seen him. But nobody looks at a man who is only writing.'), 'orvan'],
    ['@', LX('Varek.'), 'saqr'],
    ['@', LX('Ask your boy about his kind salt merchant. Ask him what colour his fingers were.'), 'orvan'],
    ['@', LX('Black. They were black. It was not from the sacks. It was ink.'), 'nabil'],
    ['high', LX('The wooden camp was empty. The tracks of the twenty-nine led west, into the mountains, on the Salt Road.')],
    ['@', LX('But that is our way home. It goes right past your valley.'), 'faris'],
    ['@', LX('And everybody in the valley who can hold a shield is standing here.'), 'layth']] },
  31: { s: [
    ['sky', LX('The Salt Road goes through the mountains. It is the only way home, and Varek is somewhere in front of us.')],
    ['line0', LX('With us we have wheat from Seven Wells, for the whole winter. And Orvan, on a cart, with a bandaged shoulder.')],
    ['line1', LX('In the valley in front of us stands a small army. Much too small.')],
    ['@', LX('That is how he does it. A small army in the middle, so that nobody looks at the rest.'), 'orvan'],
    ['@', LX('No birds. When there are no birds in the trees, somebody else is sitting there.'), 'saqr'],
    ['note'],
    ['@', LX('If we lose the wheat here, three villages go hungry. So nobody runs, and everybody looks up.'), 'layth']],
    e: [LX('They had known the road, the day and our number. It was all in the salt merchant\'s book.'), LX('Nabil does not tell stories any more. Layth misses them, but he would never say so.')] },
  32: { s: [
    ['low', LX('Up here the wind never sleeps. This morning it blows right into our faces.')],
    ['boss', LX('Their captain holds a thread in the air and watches it. With this wind his arrows fly much further than ours.')],
    ['@', LX('I come from here. My village stood over there, next to the three rocks.'), 'saqr'],
    ['@', LX('And where is it now?'), 'nabil'],
    ['@', LX('One winter, soldiers came for the grain. I had seen them the day before. But I had quarrelled with everybody, so I said nothing.'), 'saqr'],
    ['@', LX('So today I am saying it. This wind is like a guest: it never stays long. Wait until it turns.'), 'saqr'],
    ['wide', LX('If they keep us here, the snow closes the road, and we are stuck up here with the wheat.')]],
    e: [LX('When the wind lay down, the air smelled of snow. It was much too early for snow.'), LX('Saqr stood by the three rocks for a while. Then he went to Nabil. "Tell me one of your stories," he said. "A long one."')] },
  33: { s: [
    ['cart!', LX('Four camels with wheat. That is the bread of three villages, until spring.')],
    ['@', LX('I am leading the first one. I tell it everything. This one does not repeat it.'), 'nabil'],
    ['@', LX('I have orders to burn the wheat. I have three children at home. I know what it means.'), 'kell'],
    ['@', LX('Kell! You have never left anybody behind! Do you want to begin with three villages?'), 'layth'],
    ['on:kell', LX('Kell does not answer. Next to him somebody is writing down how long he is silent.')],
    ['line0', LX('His riders will not come from the front. They only want the camels.')]],
    e: [LX('At the end Kell stood in front of a camel, with a torch in his hand. He looked at the sack for a long time. Then he put the torch out in the mud.'), LX('Up on the slope stood Varek. He was writing. This time not about us. About Kell.')] },
  34: { s: [
    ['pass', LX('The pass is as wide as three squads. On both sides there is only rock, and Red stands in the middle like a key in a lock.')],
    ['@', LX('I like it here.'), 'thabit'],
    ['@', LX('Orvan, you know him. What does Varek want with every mill and every well?'), 'layth'],
    ['@', LX('When he was a boy, his town quarrelled about bread, until there was none left. He lost his little brother. Since then he counts.'), 'orvan'],
    ['@', LX('He says: if one man has all the bread, nobody can quarrel any more. And that man is him.'), 'orvan'],
    ['@', LX('That is sad. And it is still our bread.'), 'nabil'],
    ['wide', LX('Behind the pass the road goes down to our valley. If we do not get through before the snow, we do not get home.')]],
    e: [LX('We went through in the dark, each with his hand on the shoulder of the man in front. Nobody spoke, not even Layth.'), LX('On the other side there were fires. Very many fires.')] },
  35: { s: [
    ['high', LX('Their camp lies below us. All night everybody there was asleep, and nobody had heard us.')],
    ['low', LX('Faris looked at you. You shook your head. Not at night. Not men who are asleep.')],
    ['@', LX('I can wait now. I just do not like it.'), 'faris'],
    ['line0', LX('So we waited for the morning, and we prayed. Then we stood up, and they saw us.')],
    ['@', LX('They are looking for their boots. That is the good moment. It will not last long.'), 'saqr'],
    ['wide', LX('If this whole camp is awake, we will never get past it. And it is waking up.')]],
    e: [LX('In the captain\'s tent the tea was still warm. Next to it lay a second book. This one was only about you.'), LX('Two hundred pages. Every battle, every order. On the last page stood: "Tomorrow I will talk to him myself."')] },
  36: { s: [
    ['on:varek', LX('In the evening Varek is standing on the road. He has put the pen away and picked up a bow. His soldiers call him the Quiet One.')],
    ['@', LX('Good evening. We have never really talked to each other, and I have written so much about you.'), 'varek'],
    ['note'],
    ['@', LX('You see where everybody has to stand. So do I. Come with me. When one man counts the bread, no child goes hungry.'), 'varek'],
    ['@', LX('And who counts you?'), 'layth'],
    ['@', LX('A good question. I will write it down. And now show me your plan. Then I will choose mine.'), 'varek'],
    ['@', LX('There, behind him! The carts with the bars! Those are my friends!'), 'faris']],
    e: [LX('While we were fighting, the carts drove away over the hill. Faris saw it. He looked at you, and he stayed in his place.'), LX('Varek had lost. He nodded, as if somebody had answered his question, and wrote something down.')] },
  37: { s: [
    ['line1', LX('Behind this army comes another one. And behind that one, a third.')],
    ['@', LX('I do not have to win today. I only want to see what you do when you are tired.'), 'varek'],
    ['@', LX('Tired? Nobody here is tired! Does anybody have a chair?'), 'layth'],
    ['@', LX('I have filled everything that holds water. Also your boots. No, that was a joke.'), 'nabil'],
    ['@', LX('Nabil. Could you carry this for me?'), 'thabit'],
    ['line0', LX('Everybody turns round. Thabit has never asked for help before.')],
    ['wide', LX('Behind us stand the camels with the wheat, and a cart full of wounded men. They cannot run. So we do not run either.')]],
    e: [LX('In the end nobody could lift his arms any more. Somebody said alhamdulillah, and then everybody said it, very softly, because nobody had any breath left.'), LX('The next morning an army stood on the road. We knew it. We knew it very well.')] },
  38: { s: [
    ['line1', LX('Something is wrong. That one stands there like Thabit. And that one holds his shield like Nabil.')],
    ['@', LX('That is us! Exactly the way we stood last time. Only in red.'), 'nabil'],
    ['@', LX('I know you by heart now. Let us see if that is enough.'), 'varek'],
    ['note'],
    ['@', LX('Do they also have somebody who shouts like me? The poor men!'), 'layth'],
    ['@', LX('He knows what you did yesterday. He does not know what you will think of today.'), 'saqr'],
    ['wide', LX('After this there is only one hill left before home. He wants to stop us here.')]],
    e: [LX('He had copied everything, even your mistakes. But you had had one night more to think about them.'), LX('We found one more page. For the first time the writing was not neat: "Where does he get the new ones from?"')] },
  39: { s: [
    ['line1', LX('The last hill before home. On it Brugo has chained wagons together, with guns between them.')],
    ['@', LX('I learned that from you! It is good, isn\'t it?'), 'brugo'],
    ['@', LX('Good work.'), 'thabit'],
    ['@', LX('There is an old goat path around the hill. That is how I came to your valley, back then.'), 'orvan'],
    ['ask', 5],
    ['high', LX('The path is long. Somebody has to hold out here in front until the others are through.')]],
    e: [LX('Brugo went away backwards. He had left a cart for us, full of good stones. On it was a note: "For your wall."'), LX('Behind the hill lies our valley. We ran the last part.')],
    z: [
    ['@', LX('I cannot hear the wheel. Why can I not hear the wheel?'), 'layth'],
    ['away', LX('No smoke rose from the mill. No dog barked. All the doors stood open.')],
    ['@', LX('Where are they? Where is everybody?'), 'nabil'],
    ['away', LX('Three villages, and not a single person. Then it began to snow.')],
    ['@', LX('Wait. Something is hanging on the door of the mill.'), 'saqr'],
    ['away', LX('It was a strip of linen, washed and folded.')],
    ['@', LX('That is from Kell. He was here! But he gave his word never to ride into this valley.'), 'layth'],
    ['@', LX('He did not ride. Look at the tracks. He came on foot, and he took them all up the mountain.'), 'saqr']] },
  40: { s: [
    ['sky', LX('The tracks in the snow lead up to the old town. Kell had warned our families: Varek is coming for the mill.')],
    ['bridge', LX('Only one bridge goes up there. The slow ones are still on the road: the old, the sick, the smallest children.')],
    ['@', LX('They are waving! They have heard me from up there! Now they are holding their ears.'), 'layth'],
    ['@', LX('My grandfather built this bridge. It is narrow. He did that on purpose.'), 'thabit'],
    ['line1', LX('And over the hill comes the red army. It wants to be at the bridge before the last ones are across.')],
    ['@', LX('My sheep are up there too. Somebody has thought of my sheep!'), 'nabil']],
    e: [LX('The last one through the gate was old Mansur. He had brought his chair.'), LX('From the wall we saw them come, line after line, until the whole valley was red. Varek had his table put up in our mill.')] },
  41: { s: [
    ['wall0', LX('For a hundred years only goats have lived in the old town. Now three villages are sleeping there.')],
    ['@', LX('The wall is good. It is the gate that I do not like.'), 'thabit'],
    ['@', LX('They will go for the gate. Believe me one more time, it went well the last time.'), 'orvan', { c: '5a' }],
    ['@', LX('They will go for the gate. You can check it first, if you like. I will wait here.'), 'orvan', { c: '5b' }],
    ['line1', LX('They have brought everything that breaks doors.')],
    ['note'],
    ['@', LX('I have put my chair behind the gate. Just so that you know: I am not getting up again.'), 'mansur'],
    ['low', LX('Right behind him are the beds of the children. There is no second gate.')]],
    e: [LX('The old town is still ours. Nobody gets in. But nobody gets out either.'), LX('Thabit counted the sacks. The wheat lasts for five weeks. The winter lasts longer.')] },
  42: { s: [
    ['low', LX('No moon tonight. Between the fires it is as black as the bottom of a well.')],
    ['@', LX('The hunter cannot hit what he cannot see. Nothing against him. It is only a sum.'), 'varek'],
    ['@', LX('Be quiet, all of you. I can still hear.'), 'saqr'],
    ['line0', LX('Everybody holds his breath. Even Layth.')],
    ['@', LX('There. They have wrapped cloth around their boots. They are coming! Wake everybody up, now!'), 'saqr'],
    ['wide', LX('We stand in front of the gate. Whoever gets past us in the dark is among the sleeping children.')]],
    e: [LX('In the morning the snow showed how close they had come. The last tracks ended ten steps from the beds of the children.'), LX('Saqr looked at them for a long time. "Back then I said nothing," he said. "This time I said it." Nabil brought him a blanket.')] },
  43: { s: [
    ['low', LX('The storm came at noon. You cannot see your own hand.')],
    ['on:layth', LX('Layth is shouting. For the first time in his life nobody hears him.')],
    ['on:kell', LX('Kell leads the red riders. Behind him ride two men with orders to watch him.')],
    ['@', LX('Out there you cannot call me back. So tell me now what I should do, and I will do it. Exactly that.'), 'faris'],
    ['line0', LX('It is the same for all of them. What you do not say now, nobody hears any more.')],
    ['wide', LX('The storm hides them until they are in front of us. If somebody stands in the wrong place, they are in the town.')]],
    e: [LX('For three days Layth could only whisper. Mansur said that it had never been so peaceful in this town.'), LX('Because he could not talk, Layth listened. "That Nabil is cleverer than all of us," he whispered. Nabil heard it.')] },
  44: { s: [
    ['wide', LX('We had gone out for firewood. Only dead wood, Mansur had said. The trees have done nothing to us.')],
    ['line1', LX('Varek had been waiting for that. His army is in front of us, and the gate is far behind us.')],
    ['@', LX('Between us and the gate there is another one.'), 'saqr'],
    ['@', LX('Then we are in the middle. I do not like the middle.'), 'nabil'],
    ['@', LX('Back to back. That is how you build a corner. A corner does not fall over.'), 'thabit'],
    ['@', LX('In the town the last fires are going out. They are waiting for this wood, and for us. So everybody comes along. Everybody.'), 'layth']],
    e: [LX('At the gate Faris counted his riders. Then he counted them again. All of them had come back, and each one had brought wood.'), LX('That night there was shouting in the red camp. Saqr listened. "That is Kell," he said. "Kell never shouts."')] },
  45: { s: [
    ['line1', LX('Look at their line. On one side iron. On the other side nobody.')],
    ['@', LX('That is Kell\'s place. Varek had ordered him to burn the town at night, with everybody in it.'), 'saqr'],
    ['@', LX('And Kell?'), 'nabil'],
    ['@', LX('He said no. So loudly that I heard it on the wall.'), 'saqr'],
    ['@', LX('Captain Kell was a mistake in my sum. The hole will be closed in a moment.'), 'varek'],
    ['@', LX('Nobody leaves a hole like that open for long. Tell me when. I am waiting.'), 'faris'],
    ['wide', LX('The wheat lasts for another ten days. If we do not push them back today, they simply wait until we are hungry.')]],
    e: [LX('In the empty place lay a red cloak, brushed and folded. Nobody knew where Kell was.'), LX('In the middle of the night somebody knocked at our gate.')] },
  46: { s: [
    ['low', LX('Forty red riders stand at the gate, half frozen. They did not want to burn the town either. They have not eaten for three days.')],
    ['@', LX('It could be a trick. It could also be forty hungry men. I cannot see that from up here.'), 'layth'],
    ['ask', 6],
    ['@', LX('Hungry people quarrel. I have seen it. You have been up there for a month. Why are you not quarrelling?'), 'varek'],
    ['note'],
    ['@', LX('Today he is leading them himself. He knows everything that you have done so far. So do something else.'), 'layth']],
    e: [LX('In the evening the wind blew a page over the wall. "They have less every day, and they share it. Why?"'), LX('There was wheat for four more days.')] },
  47: { s: [
    ['line0', LX('There is wheat for four more days. So today we do not wait for them. Today we knock.')],
    ['wall1', LX('A fence of whole trees. Behind it they have bread, tents, and the carts with the bars.')],
    ['@', LX('My friends are in there. I can hear them. And I am waiting. You see? I am waiting.'), 'faris'],
    ['@', LX('Nobody touches the tent of the sick, and nobody who has no weapon. Say it back to me!'), 'layth'],
    ['@', LX('Nobody touches the tent of the sick, and nobody who has no weapon!'), 'nabil'],
    ['wide', LX('If we do not get in, we have to open our own gate in four days.')]],
    e: [LX('Faris opened the last cart himself. He wanted to count them, but he could not see anything any more. So Nabil counted. Twenty-nine.'), LX('"You are late," said one of them. "Is the bread ready?" That evening everybody ate warm bread, also the men who had baked it.')] },
  48: { s: [
    ['line1', LX('Varek is coming to get his camp back.')],
    ['@', LX('Their knights are wounded. Their riders have no horses left. The others do not count.'), 'varek'],
    ['line0', LX('Then the others came out of the gate: the potter, the shepherds, the bakers. None of them had ever wanted to be here.')],
    ['@', LX('My hands are shaking. Is that normal?'), 'potter'],
    ['@', LX('Mine are shaking too. Hold the shield anyway.'), 'nabil'],
    ['@', LX('They put me in front when I thought I was good for nothing. Today I stand in front of you.'), 'nabil', { c: '1a' }],
    ['@', LX('They let me stay in the back until I was ready. Today I am ready. Stay behind me.'), 'nabil', { c: '1b' }],
    ['wide', LX('Behind them the gate of the town stands open, and there is nobody else left who could close it.')]],
    e: [LX('"How did you get them all to come?" asked Layth. "I talked," said Nabil. "All night." Suddenly Layth had something in his eye.'), [LX('Nobody said a word about the salt merchant any more. Somebody handed Nabil the bread.'), '4a'], [LX('He had also told them about the salt merchant. Most of them had known it for a long time. They had only been waiting for him to say it.'), '4b']] },
  49: { s: [
    ['wall2', LX('Between the town and our valley lies an old wall with two holes. Nobody remembers who built it.')],
    ['@', LX('Mason! You look thin!'), 'brugo'],
    ['@', LX('You too.'), 'thabit'],
    ['@', LX('He has not been paid since autumn. He is only standing there because he said that he would. That is Brugo.'), 'orvan'],
    ['@', LX('I have never taken a step back! You know that! It is getting on my nerves too!'), 'brugo'],
    ['wide', LX('The bread from the camp will not last long. Through one of these holes we go home, or we do not go home.')]],
    e: [LX('This time Brugo did not walk away backwards. He sat down on a stone and asked Thabit what he will build when all this is over.'), LX('"A wall," said Thabit. "I have been trying for a year." Then Brugo became serious. "He is coming tonight. With everything. Three times."')] },
  50: { s: [
    ['wide', LX('Varek has closed his book. He is not writing any more. He has more men than we have arrows.')],
    ['@', LX('Three times tonight. In the morning the sum is right. It has to be right.'), 'varek'],
    ['wall0', LX('Whoever is not on the wall carries stones, water or soup. Even Orvan carries something. Badly, but he carries it.')],
    ['@', LX('I wanted to leave tomorrow. We will see about that tomorrow.'), 'saqr'],
    ['line0', LX('On the wall somebody is praying. Somebody is mending a strap. Behind it sleep the children, because we told them that they can.')],
    ['@', LX('I used to shout at moments like this. Tonight I would rather listen. Say your names, one after the other. Is everybody there?'), 'layth']],
    e: [LX('When it got light, the wall was still standing, and so were we. Water dripped from the roofs. The winter was over.'), LX('Down at the mill stood one last army. In front of it stood Varek himself, with his book under his arm.')] },
  51: { s: [
    ['sky', LX('The meadow at the mill. Here you drew your first line in the sand, with a stick.')],
    ['@', LX('Six hundred pages about you. And next to your name there is still a question mark. That has never happened to me before.'), 'varek'],
    ['note'],
    ['@', LX('This is everybody I have left. I pay them. Who pays yours?'), 'varek'],
    ['@', LX('Nobody. That is what you do not have in your book.'), 'layth'],
    ['low', LX('Far away there is dust on the road from Seven Wells. With them come the forty who slept in our town, their red cloaks turned inside out. The inside is blue.'), '', { c: '6a' }],
    ['low', LX('Far away there is dust on the road from Seven Wells. With them come the forty who ate our bread, their red cloaks turned inside out. The inside is blue.'), '', { c: '6b' }],
    ['wide', LX('In front of them somebody is leading his horse by the reins. He once gave his word not to ride into this valley.')],
    ['@', LX('I have a voice that everybody hears. You know where we have to stand. One last time: show me.'), 'layth']],
    e: [LX('The last red flag went down, and nobody ran after anybody.'), LX('Varek stood alone in the meadow. He had only one question.')],
    z: [
    ['@', LX('How did you know that you would win?'), 'varek'],
    ['@', LX('We did not know.'), 'layth'],
    ['@', LX('Then why did they all come? The people from the wells, the mason, Kell, the boy? There was nothing in it for them.'), 'varek'],
    ['@', LX('You could have asked me that, back when you gave me salt. They came because somebody needed them. That is all.'), 'nabil'],
    ['on:varek', LX('Varek opened his book to write it down. He looked for the right column. There was none.')],
    ['ask', 7],
    ['line0', LX('The farmers who had once been promised our land got some. Next to ours, with the same water.')],
    ['wide', LX('Kell said goodbye to the children from the cellar. Outside the valley he got on his horse, and not one step before.'), '', { c: '2a' }],
    ['wide', LX('Kell said goodbye to his two guards. Outside the valley he got on his horse, and not one step before.'), '', { c: '2b' }],
    ['@', LX('The wall is finished.'), 'thabit'],
    ['@', LX('It is crooked!'), 'brugo'],
    ['@', LX('That is your side.'), 'thabit'],
    ['@', LX('I am leaving tomorrow.'), 'saqr'],
    ['on:nabil', LX('Nobody answered. Nabil had already put out a plate for him, for tomorrow.')],
    ['low', LX('Then you took the stick and drew one more line in the ground. It was the first furrow.')],
    ['@', LX('Alhamdulillah.'), 'layth'],
    ['sky', LX('For once, he said it quietly.')]] }
};

/* ---------- the people ---------- */
/* n: name, t: the figure, sd: 1 = Red, one: he stands alone, from: the battle that must be reached before the page "Who is who" shows him, w: his name plate,
   is: [from which battle on, who he is, what he wants]. The last one that fits is shown */
if (U.levy) U.scribe = Object.assign({}, U.levy, { id: 'scribe', name: 'Scribe', short: 'Scribe', hidden: 1, order: 'hold' }); // Varek with his book. Only in scenes, never in a battle
const PEOPLE = {
  layth: { n: 'Layth', t: 'leon', sd: 0, from: 1, w: LX('Miller. He has the loudest voice in the valley.'), is: [[1, LX('The miller. He shouts, because the mill wheel is loud. He speaks for all of us.'), LX('to bring everybody home again.')], [44, LX('The miller. Since the storm he shouts less, and he listens more.'), LX('to bring everybody home again.')]] },
  nabil: { n: 'Nabil', t: 'shield', sd: 0, from: 3, w: LX('Shepherd, seventeen. He is afraid, and he comes anyway.'), is: [[3, LX('A shepherd, seventeen years old. His hands shake before every battle, and he comes anyway.'), LX('to stop being afraid.')], [27, LX('A shepherd, seventeen years old. He talks to everybody, and once he talked to the wrong man.'), LX('to make up for his mistake.')], [49, LX('A shepherd. He talked for one night, and everybody who had always been afraid came with him.'), LX('to show his sheep the way home.')]] },
  thabit: { n: 'Thabit', t: 'ren', sd: 0, from: 4, w: LX('Mason. He only came to mend a wall.'), is: [[5, LX('A mason, as strong as four men, and he speaks as much as a stone.'), LX('to finish the wall of the mill at last.')]] },
  mansur: { n: LX('Mansur'), t: 'levy', sd: 0, one: 1, from: 6, w: LX('The oldest man in the valley. That is his chair.'), is: [[6, LX('The oldest man in the valley. Every evening he sits on his chair on the hill.'), LX('to see the sun go down in peace.')]] },
  saqr: { n: 'Saqr', t: 'haru', sd: 0, from: 8, w: LX('Hunter. He lives alone, and he sees everything first.'), is: [[8, LX('A hunter from the rocks. He sees everything first. Every day he says that he is leaving tomorrow.'), LX('to be left alone. That is what he says.')], [33, LX('A hunter. Once he saw soldiers coming to his village, and he said nothing. That will not happen to him again.'), LX('to warn us in time.')]] },
  faris: { n: 'Faris', t: 'kaze', sd: 0, from: 10, w: LX('Rider from Seven Wells. He cannot wait.'), is: [[10, LX('The fastest rider of Seven Wells. He laughs a lot, and he cannot wait.'), LX('to save his home, and to be there first.')], [21, LX('The fastest rider of Seven Wells. He rode off too early, and twenty-nine friends were captured.'), LX('to get his friends back.')], [48, LX('The fastest rider of Seven Wells. He has learned to wait, and he has his friends back.'), LX('to go home with all of them.')]] },
  date: { n: LX('Date'), t: 'elephant', sd: 0, from: 12, is: [[12, LX('The smallest elephant. It came with Orvan and stayed with us.'), LX('dates.')]] },
  potter: { n: LX('The potter'), t: 'levy', sd: 0, one: 1, from: 17, w: LX('From Seven Wells. His pots stink.'), is: [[17, LX('He makes pots that stink so badly that even elephants run away.'), LX('to make beautiful cups again.')]] },
  merchant: { n: LX('The salt merchant'), t: 'water', sd: 0, one: 1, from: 27, w: LX('He is stuck at the river too. He listens so well.'), is: [[27, LX('A kind man with black fingers. He asked Nabil a lot of questions, and then he was gone.'), LX('nobody knows.')]], to: 30 },
  orvan: { n: 'Orvan', t: 'leon', sd: 1, from: 6, w: LX('General of Red. He wants the mill.'), is: [[6, LX('The red general. He is proud, and he is always in a hurry.'), LX('land, more land, and not to pay for it.')], [31, LX('He was the red general. Now he is our prisoner. He had debts, and somebody else gave him his orders.'), LX('to be believed again, for once.')]] },
  brugo: { n: 'Brugo', t: 'ren', sd: 1, from: 5, w: LX('Captain of the iron men. He never steps back.'), is: [[5, LX('The captain of the iron men. He never takes a step back. He goes home walking backwards.'), LX('to build a better wall than Thabit.')], [50, LX('He was the captain of the iron men. One day he sat down on a stone and stayed there.'), LX('to build something that stays up.')]] },
  kell: { n: 'Kell', t: 'kaze', sd: 1, from: 9, w: LX('Captain of the red riders. He keeps his word.'), is: [[9, LX('The captain of the red riders. We carried him to our mill. What he promises, he does.'), LX('to bring his own men home.')], [34, LX('The captain of the red riders. He had orders to burn our wheat, and he did not do it.'), LX('to look his children in the eye.')], [40, LX('The captain of the red riders. He came to our valley on foot and saved three villages.'), LX('to look his children in the eye.')], [46, LX('He said no to Varek. Since then nobody knows where he is.'), LX('to bring his own men home.')]] },
  varek: { n: 'Varek', t: 'scribe', sd: 1, one: 1, from: 7, w: LX('Orvan\'s scribe. He counts everybody.'), is: [[7, LX('The scribe of the red general. Very polite, with ink on his fingers. He writes a book about us. Next to you stands a question mark.'), LX('hard to say. He only writes things down.')], [21, LX('The scribe of the red general. He knew that Faris would not wait, and he caught twenty-nine of our friends.'), LX('to know before us what we will do.')], [31, LX('The real master of the red armies. He was the salt merchant too. Nobody looks at a man who is only writing.'), LX('to have all the bread, so that nobody can quarrel about it.')], [36, LX('The real master of the red armies. His soldiers call him the Quiet One. As a boy he lost his brother in a hungry town.'), LX('to have all the bread, so that nobody can quarrel about it.')]] }
};
/* after a defeat one of them says something. [from which battle on, who, what] */
const AGAIN = [
  [1, 'layth', LX('That was not enough. But we are all still here. Same men, another plan. What do you change?')],
  [3, 'nabil', LX('I was afraid the whole time, and I am coming back anyway. You too, right?')],
  [5, 'thabit', LX('When a wall falls, you see where it was thin. Build it again.')],
  [8, 'saqr', LX('Think back: who of us ran first? That is where I would begin.')],
  [1, 'layth', LX('Maybe I stood in the wrong place. Put me somewhere else, and we try it again.')],
  [10, 'faris', LX('I fall off my horse all the time. You get back on before anybody sees it.')],
  [6, 'mansur', LX('I planted three apple trees that died. The fourth one is the big one behind the mill.')],
  [17, 'potter', LX('My first hundred pots all broke. Nobody asks about them today.')],
  [12, 'nabil', LX('Date slipped in the mud twice today. It got up twice. Shall we do the same?')],
  [5, 'thabit', LX('Once more. I have time.')]
];

/* signs for the rules of the last battles */
for (const [k, v] of Object.entries({
  bridge: '<path d="M2 8h20M4 8v12M20 8v12M4 18c0-5 3.500-7 8-7s8 2 8 7"/>', wall: '<path d="M3 21V6h4v3h3V6h4v3h3V6h4v15zM10 21v-5a2 2 0 0 1 4 0v5"/>', gate: '<path d="M4 21V10a8 8 0 0 1 16 0v11zM12 2.500V21M8.500 13v.1M15.500 13v.1"/>', moon: '<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4 7 7 0 0 0 20 14.500z"/>',
  quiet: '<path d="M4 4h16v12h-9l-4 4v-4H4zM3 22 21 2"/>', hole: '<path d="M2 20V6h6v14zM16 20V6h6v14zM12 9v.1M12 14v.1M12 19v.1"/>', backs: '<path d="M9 3v18M9 12H2M5 9l-3 3 3 3M15 3v18M15 12h7M19 9l3 3-3 3"/>'
})) if (!IC[k]) IC[k] = v;

/* a night in winter: the colours of the night, but snow on the ground and on the trees */
if (LOOK.night) {
  LOOK.snownight = Object.assign({}, LOOK.night, { g: ['#6d8ab8', '#5472a2', '#8fabd2', '#526e9b'], sun: [.60, .74, 1.06], shade: [.34, .42, .78], snow: 1, dust: [.62, .72, .92], name: 'Winter night' });
  const look0 = Scene.prototype.look; Scene.prototype.look = function (name, land) { const old = this.dec; look0.call(this, name, land); if (name === 'snownight' && this.dec !== old) { this.ln = 'snow'; this.R.env.pic[0] = ''; this.deco(land, this.lk); } };
}

/* ---------- the director of the scenes ---------- */
const Tale = {
  war: n => WARS.find(w => n >= w.from && n <= w.to) || WARS[WARS.length - 1],
  /* how long a sentence stays when nobody taps */
  time: t => Math.max(3, 1.9 + t.length / 15.5),
  /* what the save remembers of the story: c = the answers, z = the last war whose ending was told, r = the story so far was offered, b = the last victory, k = [battle, defeats in a row] */
  st: save => { if (!save.story) { save.story = { c: {} }; if (save.told) { const n = LEVELS.find(l => !save.stars[l.n]); save.told = Math.min(save.told, n ? n.n - 1 : LEVELS.length); if (!save.told) delete save.told; } } return save.story; },
  ok: (save, c) => !c || (Tale.st(save).c[c[0]] || 1) === (c[1] === 'b' ? 2 : 1),
  /* after a battle: a few facts for Varek's book */
  rec(save, n, B, won, plan) {
    const s = Tale.st(save), k = s.k && s.k[0] === n ? s.k[1] : 0; if (!won) { s.k = [n, Math.min(99, k + 1)]; return; } delete s.k;
    const A = B.sq.filter(q => q.side === 0 && !q.u.cmd && !q.u.cargo && !q.u.hidden), W = [0, 0, 0], T = {}, O = { a: 0, h: 0, f: 0, r: 0 }; for (const q of A) { W[q.x0 < -7 ? 0 : q.x0 > 7 ? 2 : 1] += q.st.dealt * (Math.abs(q.x0) > 7 ? 1.5 : 1); T[q.t] = (T[q.t] || 0) + q.st.dealt; } // three columns in the middle, two on each side
    for (const q of plan) if (U[q.t] && !U[q.t].cmd) O[/^[tm]/.test(q.o || '') || q.o === 'reserve' ? 'r' : /flank/.test(q.o || '') ? 'f' : q.o === 'hold' ? 'h' : 'a']++;
    const top = o => Object.keys(o).sort((a, b) => o[b] - o[a])[0], sum = W[0] + W[1] + W[2], b = { n, o: top(O), k: Math.min(99, k), x: 3 }; if (sum > 0) { const i = W.indexOf(Math.max(...W)); if (W[i] > sum * .4) b.x = i; const t = top(T); if (SHOP.includes(t)) b.t = t; } s.b = b;
  },
  /* what Varek says about it. Nothing here is made up: when he knows nothing, he says so */
  note(save, n) {
    const b = Tale.st(save).b, L = []; if (b) {
      if (b.k > 1) L.push(TX`Before your last victory we beat you ${b.k} times. And each time you came back with another plan. I do not like that at all.`); else if (b.k === 0) L.push(TX`You won your last battle at the first try. I had written down three.`);
      if (b.x < 3) L.push([TX`Last time most of the blows came from your left side. I have turned my table round, so that I can see it better.`, TX`Last time you hit hardest in the middle. So today I am looking at the middle.`, TX`Last time most of the blows came from your right side. I have drawn a thick line there.`][b.x]);
      if (b.t) L.push(TX`One name stands at the top of my list since your last battle: ${U[b.t].name}. I have underlined it twice.`);
      L.push({ a: TX`Last time you told most of your men to walk straight ahead. People who walk straight ahead are easy to count.`, h: TX`Last time you told most of your men to stand still, and we came to you. A cheap way to win. I respect that.`, f: TX`Last time you sent most of your men around the outside. Since then I also count what I cannot see.`, r: TX`Last time you kept most of your men waiting for the right moment. So you like to speak last. So do I.` }[b.o]);
    } return L.length ? L[n % L.length] : TX`I have read everything again that I wrote about you. I still do not understand it. So I go on writing.`;
  },
  /* the figure of a person in battle lv. Orvan is a prisoner after battle 30, nobody sees him then */
  fig(id, lv, z) { const p = PEOPLE[id]; if (!p || id === 'orvan' && lv > 30) return null; const t = id === 'nabil' && lv < 4 ? 'spear' : id === 'varek' && lv > 35 && !z ? 'haru' : p.t; return { t, sd: p.sd, one: !!p.one && !U[t].cmd }; },
  /* puts him into an army: a commander takes the place of the commander, a single man stands next to him */
  seat(A, f) {
    const Q = A.squads, c = Q.find(q => U[q.t].cmd), free = (x, r) => x >= 0 && x < 7 && r >= 0 && r < 4 && !Q.some(q => q.c === x && q.r === r); if (U[f.t].cmd) { if (c) c.t = f.t; else Q.push({ t: f.t, c: 3, r: 1, o: 'hold' }); return; }
    if (!f.one && Q.some(q => q.t === f.t)) return; const o = c || { c: 3, r: 1 }, P = []; for (let r = 0; r < 4; r++) for (let x = 0; x < 7; x++) if (free(x, r)) P.push([Math.abs(x - o.c) + Math.abs(r - (f.one ? o.r : 0)) * 1.6 + (x === o.c ? 1.5 : 0), x, r]);
    P.sort((a, b) => a[0] - b[0]); const at = P[0] ? P[0].slice(1) : null; if (!at) { const q = Q.find(q => !U[q.t].cmd); at0(q); return; } Q.push(Object.assign({ t: f.t, c: at[0], r: at[1], o: 'hold' }, f.one ? { n: 1 } : {})); function at0(q) { q.t = f.t; q.o = 'hold'; if (f.one) q.n = 1; }
  },
  who: (B, f) => { const L = B.sq.filter(s => s.side === f.sd && s.t === f.t && s.n), s = L.sort((a, b) => a.n0 - b.n0 || Math.abs(a.cx) - Math.abs(b.cx))[0]; return s ? { s, m: s.men[s.n0 > 1 && s.u.form ? s.u.form[0] >> 1 : 0] || s.men[0] } : null; },
  /* Blue's men when the player has not led anybody yet, or not enough */
  CAST: { valley: ['.sssss.', '..aaa..', '...1...'], plain: ['p.shs.p', '.aaaaa.', 'L..1..L'], river: ['phhkhhp', '.aacaa.', 'L..1..L'], peaks: ['phhkhhp', '.iaaai.', 'L..1..L'], snow: ['phhkhhp', '.iaaai.', 'L..1..L'], 34: ['..hkh..', '..iii..', '..a1a..'], 48: ['llhlhll', '.pdpdp.', '..l1l..'] },
  /* where the camera stands. k: the shot, u: 0 to 1 through it, w: wide screen, f: 1 or -1, from which side. see: whom nobody may hide */
  look(k, u, B, w, land, f, who, act, ours) { // ours: turned round, towards our own people. act: { s, m, v } the man who speaks, seen from the front (v 0), over his shoulder (1) or from the side (2)
    const run = k.endsWith('!'), [h, arg] = k.replace('!', '').split(':'), e = ease(u), q = w ? .74 : 1, go = (x, y, z, yaw, pitch, d, o) => Object.assign({ x, y, z, yaw, pitch, d, fov: .7, ox: 0, near: .3, sharp: .8 }, o), side = sd => B.sq.filter(s => s.side === sd && s.n && !s.u.cargo);
    const big = s => s.u.beast || s.u.siege ? 1.75 : s.u.horse ? 1.35 : 1, mid = s => { let x = 0, z = 0, n = 0; for (const m of s.men) if (!m.dead && !m.out) { x += m.px + (m.x - m.px) * B.al; z += m.pz + (m.z - m.pz) * B.al; n++; } return n ? [x / n, z / n] : [s.cx, s.cz]; };
    if (h === 'line0' || h === 'line1') {
      const sd = +h[4], L = side(sd); if (!L.length) return go(0, 1.4, sd ? -16 : 16, f * .2, .05, 26, { fov: .6 }); const r = Math.min(...L.map(s => s.r)), F = L.filter(s => s.r <= r + (L.length > 3 ? 0 : 3)), x0 = Math.min(...F.map(s => s.cx)), x1 = Math.max(...F.map(s => s.cx)), z = F.reduce((a, s) => a + s.cz, 0) / F.length, a = f > 0 ? x0 : x1, b = f > 0 ? x1 : x0, hi = F.some(s => s.u.beast) ? 1.3 : F.some(s => s.u.horse) ? .6 : 0;
      return go(a + (b - a) * (.1 + .6 * e), 1.7 + hi, z, (sd ? 0 : Math.PI) + f * (sd ? 1 : -1) * (.95 - .5 * e), .08 + .05 * e, (15 + hi * 5 + 3 * e) * (w ? .86 : 1), { near: .28 });
    }
    const one = s => { const [x, z] = mid(s), b = big(s), y = s.u.beast ? 2.9 : s.u.horse ? 2.2 : 1.45, F = s.side ? 0 : Math.PI; return { x, z, b, y, F }; };
    if (h === '@' || h === 'on') {
      if (!act) return go(0, 1.4, 15, f * .2, .05, 24, { fov: .6 }); const s = act.s, m = act.m, p = one(s), b = p.b, x = m.x, z = m.z, lone = s.n0 === 1; if (act.v === 0 && !s.side && s.u.cmd) f = 1;
      if (act.v === 1) return go(x, p.y + .3, z, p.F + Math.PI + f * (.58 - .22 * e), .075, (8.6 * b - .7 * u) * (w ? 1.02 : 1), { near: .5, sharp: .8, ox: f * .15, see: 1 });
      if (act.v === 2) return go(x, p.y + .05, z, p.F + f * (1.3 - .2 * e), .015 + .02 * e, (8 * b - .8 * u) * (w ? 1.02 : 1), { near: .6, sharp: 1.1, ox: f * .1, see: 1 });
      return go(x, p.y + .1, z, p.F + f * (.6 - .3 * u), .03 + .03 * u, ((lone ? 7.8 : 9) * b - 1.5 * u) * (w ? 1.02 : 1), { near: .6, sharp: 1.25, ox: -f * .1, see: 1 });
    }
    if (h === 'boss') { const L = side(1), s = L.find(s => s.u.cmd) || L.slice().sort((a, b) => b.u.cost - a.u.cost)[0]; if (s) { const p = one(s), m = s.lead && !s.lead.dead ? s.lead : null; return go(m ? m.x : p.x, p.y + .1, m ? m.z : p.z, f * (.5 - .26 * u), .035 + .03 * u, (9.6 * p.b - 1.8 * u) * (w ? .84 : 1), { near: .6, sharp: 1.25, ox: f * .12, see: 1 }); } }
    if (h === 'cape') { const s = side(0).find(s => s.u.cmd); if (s) { if (who) f = 1; /* never the side of the sword: it would stand in the way */ const p = one(s), m = s.lead && !s.lead.dead ? s.lead : null; return who ? go(m ? m.x : p.x, p.y + .12, m ? m.z : p.z, Math.PI + f * (.62 - .3 * u), .03 + .03 * u, (9.8 * p.b - 1.4 * u) * (w ? .86 : 1), { near: .6, sharp: 1.25, ox: -f * .12, see: 1 }) : go(m ? m.x : p.x, p.y + .5, m ? m.z : p.z, f * (.75 - .55 * u), .06 + .03 * u, (10 * p.b - 1.5 * u) * (w ? .86 : 1), { near: .6, sharp: 1.1, ox: f * .2, see: 1 }); } }
    if (h === 'u0' || h === 'u1') {
      const L = side(+h[1]).filter(s => s.t === arg).sort((a, b) => Math.abs(a.cx + f) - Math.abs(b.cx + f)), s = L[0] || side(+h[1])[0]; if (s) { const p = one(s); return run ? go(p.x, p.y, p.z + (s.side ? 2 : -2), p.F + f * (1.05 - .35 * e), .07, 13 * p.b * (w ? .8 : 1), { near: .3, sharp: .9 }) : go(p.x, p.y, p.z, p.F + f * (.85 - .5 * e), s.u.beast ? -.01 + .05 * e : .05, (10.4 * p.b - 1.6 * e) * (w ? .86 : 1), { near: .45, sharp: 1, see: 1 }); }
    }
    if (h === 'cart' && B.cart) { const [x, z] = mid(B.cart); return go(x, 1.9, z, f * (1.15 - .4 * e), .1, 17 * q, { near: .3 }); }
    if (h === 'away') return go(4 - 8 * e, 1.6, 0, f * (Math.PI / 2 + .1), .05, 15, { near: .4, fov: .6, sharp: .5 }); // along the empty middle, nobody to be seen
    if (ours && h === 'low') return go(f * (1.6 - 2.2 * e), 1.3, 3 + 2 * e, Math.PI + f * .3, .03, 10, { near: .7, fov: .5, sharp: .55 }); if (ours && (h === 'wide' || h === 'sky')) return go(0, h === 'sky' ? 9 - 7 * e : 1, 10, Math.PI + f * (.55 - .25 * e), h === 'sky' ? -.1 + .2 * e : .24, (h === 'sky' ? 30 : 40) * (w ? .7 : 1), { near: 0, sharp: .35 });
    if (h === 'sky') return go(0, 10.5 - 8.7 * e, 6, f * (.42 - .22 * e), -.24 + .36 * e, 34 * (w ? .8 : 1), { near: 0, sharp: .35 });
    if (h === 'rise') { const s = side(0).find(s => s.u.cmd), x = s ? s.cx : 0, z = s ? s.cz : 24; return go(x * (1 - e), 2.2 * (1 - e), z * (1 - e) - 4 * e, f * (.35 - .3 * e), .1 + .42 * e, (13 + 55 * e) * (w ? .62 : 1), { near: .12 * (1 - e), sharp: .35 }); }
    if (h === 'high') return go(0, 0, -9 + 7 * e, f * (.3 - .24 * e), .92 - .34 * e, (76 - 12 * e) * (w ? .58 : 1), { near: 0, sharp: .3 });
    if (h === 'low') return go(f * (1.6 - 2.2 * e), 1.15, 5 - 5 * e, f * .14, .012, 8, { near: .7, fov: .46, sharp: .55 });
    if (h === 'hill' && land.hill) { const o = land.hill.slice().sort((a, b) => Math.abs(a.x) - Math.abs(b.x))[0]; return go(o.x * .8, 1.6, o.z, f * (.95 - .6 * e) + (o.z > 0 ? Math.PI * .86 : 0), .1 + .08 * e, 42 * q, { near: .1, sharp: .45 }); }
    if (h === 'river' || h === 'bridge') { const o = (land.bridge || land.ford || [{ x: 0 }])[0]; return go(o.x, .8, 0, f * (1.15 - .4 * e), .13 + .06 * e, 27 * q, { near: .1, sharp: .5 }); }
    if (h === 'pass') return go(0, 3, -4, f * (.16 - .1 * e), .06 + .06 * e, (46 - 14 * e) * (w ? .8 : 1), { near: .1, sharp: .5 });
    if (h === 'wall0' || h === 'wall1' || h === 'wall2') { const s = +h[4], o = (land.wall || []).find(o => o.side === s) || { z: s === 0 ? 11 : s === 1 ? -11 : 0 }, x = (o.gate && o.gate.length ? o.gate : o.gap && o.gap.length ? o.gap : [0])[0]; return go(x * .8, 2.6, o.z, (s ? 0 : Math.PI) + f * (.8 - .45 * e), .09 + .07 * e, (33 - 5 * e) * q, { near: .1, sharp: .5 }); }
    return go(0, 1, -2 + 2 * e, f * (.62 - .3 * e), .25 + .08 * e, (58 - 6 * e) * (w ? .62 : 1), { near: 0, sharp: .35 }); // wide
  }
};

/* ---------- the map of the wars, drawn by hand (by code) ---------- */
const Atlas = {
  INK: '#2b2142',
  LAND: {
    valley: { wash: ['#b9d987', '#9cc968', '#d9e6a2'], side: '#7fb24e' }, plain: { wash: ['#f2d183', '#e8bb5c', '#f7e3a8'], side: '#dba53f' }, river: { wash: ['#bcd6a0', '#a3cbb4', '#d8e3b4'], side: '#79ab78' },
    peaks: { wash: ['#e2c49a', '#cfa67c', '#eddcb4'], side: '#b98a5c' }, snow: { wash: ['#dfeaf5', '#c4d8ec', '#f4f8fc'], side: '#9fbcd8' }
  },
  /* the pen. Its lines tremble a little, and the colour never quite meets the line */
  pen(c, seed) {
    const R = rng(seed), INK = Atlas.INK, j = a => (R() - .5) * a, mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const trace = (P, close, soft) => { const n = P.length; c.beginPath(); if (!soft) { c.moveTo(P[0][0], P[0][1]); for (let i = 1; i < n; i++) c.lineTo(P[i][0], P[i][1]); if (close) c.closePath(); return; } if (close) { const s = mid(P[n - 1], P[0]); c.moveTo(s[0], s[1]); for (let i = 0; i < n; i++) { const q = mid(P[i], P[(i + 1) % n]); c.quadraticCurveTo(P[i][0], P[i][1], q[0], q[1]); } c.closePath(); } else { c.moveTo(P[0][0], P[0][1]); for (let i = 1; i < n - 1; i++) { const q = mid(P[i], P[i + 1]); c.quadraticCurveTo(P[i][0], P[i][1], q[0], q[1]); } c.lineTo(P[n - 1][0], P[n - 1][1]); } };
    const ink = (P, w = 2, soft, close, col = INK) => { c.lineCap = c.lineJoin = 'round'; c.strokeStyle = col; c.lineWidth = w; trace(P, close, soft); c.stroke(); if (w > 1.5) { c.lineWidth = w * .55; trace(P.map(p => [p[0] + j(1.5), p[1] + j(1.5)]), close, soft); c.stroke(); } };
    const fill = (P, col, soft, dx = 1.5, dy = 1.2) => { c.save(); c.translate(dx, dy); trace(P, 1, soft); c.fillStyle = col; c.fill(); c.restore(); }, shape = (P, col, w = 2, soft) => { if (col) fill(P, col, soft); ink(P, w, soft, 1); };
    const blob = (x, y, a, b, n = 9, k = .22) => Array.from({ length: n }, (_, i) => { const t = i / n * 6.283 + .3, r = 1 + j(k); return [x + Math.cos(t) * a * r, y + Math.sin(t) * b * r]; }), dot = (x, y, r, col) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = col; c.fill(); };
    const P = {
      R, j, ink, fill, shape, blob, dot, trace,
      tree(x, y, s = 1, col = '#76b34a', dark = '#4f8d3a', fruit) { ink([[x + j(1), y], [x + j(2), y - 9 * s]], 3.2 * s); const Q = blob(x, y - 20 * s, 12.5 * s, 11.5 * s, 10, .24); fill(Q, col, 1); c.save(); trace(Q, 1, 1); c.clip(); fill(blob(x + 6 * s, y - 13 * s, 11 * s, 9 * s), dark, 1, 0, 0); c.restore(); ink(Q, 2 * s, 1, 1); for (let i = 0; i < 3; i++) { const a = x - 6 * s + i * 5 * s + j(3), b = y - 23 * s + j(7) * s; ink([[a - 2.4 * s, b], [a, b + 2 * s], [a + 2.4 * s, b]], 1.2, 1); } if (fruit) for (let i = 0; i < 6; i++) { const a = x + j(17) * s, b = y - 19 * s + j(14) * s; dot(a, b, 2.5 * s, INK); dot(a - .3, b - .3, 1.8 * s, '#e2453a'); } },
      pine(x, y, s = 1, col = '#5f9a62', snow) { ink([[x, y], [x, y - 7 * s]], 3 * s); for (let i = 0; i < 3; i++) { const b = y - (4 + i * 9) * s, w = (12.5 - i * 3) * s; const Q = [[x - w, b + j(1.5)], [x - w * .45, b - 2.5 * s], [x + j(1), b - 15 * s], [x + w * .45, b - 2.5 * s], [x + w, b + j(1.5)], [x, b + 1.5 * s]]; shape(Q, col, 1.8 * s); if (snow) { fill([[x - w * .42, b - 7 * s], [x, b - 15 * s], [x + w * .42, b - 7 * s], [x + w * .1, b - 9 * s], [x - w * .12, b - 6 * s]], '#fff', 0, 0, 0); } } },
      tuft(x, y, s = 1, col) { for (const a of [-1, -.2, .7]) ink([[x + a * 3 * s, y], [x + a * 5 * s, y - (6 - Math.abs(a) * 2) * s]], 1.6, 0, 0, col); },
      rock(x, y, s = 1, col = '#c9bfb4') { const Q = [[x - 9 * s, y], [x - 7 * s, y - 7 * s + j(2)], [x - 1 * s, y - 10 * s + j(2)], [x + 7 * s, y - 6 * s + j(2)], [x + 9 * s, y]]; shape(Q, col, 2); ink([[x - 1 * s, y - 9 * s], [x + 1 * s, y - 4 * s], [x + 5 * s, y - 2 * s]], 1.3); },
      hill(x, y, w, h, col, dark) { const Q = Array.from({ length: 9 }, (_, i) => { const t = i / 8; return [x - w + 2 * w * t, y - Math.sin(t * Math.PI) ** .8 * h + j(2.5)]; }); fill(Q, col, 0); ink(Q, 2.3, 1); for (let i = 0; i < 6; i++) { const t = .56 + i * .065, a = x - w + 2 * w * t, b = y - Math.sin(t * Math.PI) ** .8 * h + 4; ink([[a, b], [a + 3 + i * .6, b + h * (.16 + .05 * (i % 2))]], 1.3, 0, 0, dark || INK); } },
      peak(x, y, w, h, col = '#c9a47c', dark = '#a57c58', cap = 1) { const top = [x + j(4), y - h], Q = [[x - w, y], [x - w * .62, y - h * .42 + j(5)], [x - w * .3, y - h * .66 + j(5)], top, [x + w * .24, y - h * .7 + j(5)], [x + w * .55, y - h * .36 + j(5)], [x + w, y]]; fill(Q, col); fill([top, [x + w * .24, y - h * .7], [x + w * .55, y - h * .36], [x + w, y], [x + w * .12, y], [x + w * .16, y - h * .3], [x - w * .02, y - h * .55]], dark, 0, 0, 0); if (cap) { const S = [[x - w * .3, y - h * .66], top, [x + w * .24, y - h * .7], [x + w * .12, y - h * .6], [x + w * .02, y - h * .7], [x - w * .1, y - h * .56], [x - w * .17, y - h * .66]]; fill(S, '#fffef8', 0, 0, 0); ink(S.slice(2).concat([S[0]]), 1.4); } ink(Q, 2.6); ink([top, [x + j(3), y - h * .66], [x + w * .1, y - h * .42], [x + w * .02, y - h * .2]], 1.6); for (let i = 0; i < 5; i++) { const a = x + w * (.2 + i * .13), b = y - h * (.5 - i * .09); ink([[a, b], [a - 3, b + h * .13]], 1.2); } },
      house(x, y, s = 1, roof = '#cf6a48', wall = '#f6e7c8') { const w = 13 * s, h = 11 * s; shape([[x - w, y], [x - w, y - h], [x + w, y - h], [x + w, y]], wall, 2); if (roof) shape([[x - w - 3 * s, y - h], [x - w * .55, y - h - 10 * s], [x + w * .55, y - h - 10 * s], [x + w + 3 * s, y - h]], roof, 2); else { shape([[x - w - 1.5 * s, y - h], [x - w - 1.5 * s, y - h - 3 * s], [x + w + 1.5 * s, y - h - 3 * s], [x + w + 1.5 * s, y - h]], wall, 1.8); } fill([[x - 2.5 * s, y], [x - 2.5 * s, y - 6.5 * s], [x + 2.5 * s, y - 6.5 * s], [x + 2.5 * s, y]], INK, 0, 0, 0); dot(x + 7.5 * s, y - 6 * s, 1.5 * s, INK); },
      tent(x, y, s = 1, col = '#4f82ff', dark = '#2a52c4') { const Q = [[x - 13 * s, y], [x + j(1), y - 19 * s], [x + 13 * s, y]]; fill(Q, col, 0); fill([[x + j(1), y - 19 * s], [x + 13 * s, y], [x + 4 * s, y]], dark, 0, .5, .5); ink(Q, 2.2 * s, 0, 1); fill([[x - 3 * s, y], [x - .5 * s, y - 10 * s], [x + 3 * s, y]], INK, 0, 0, 0); ink([[x, y - 19 * s], [x, y - 27 * s]], 1.8 * s); shape([[x, y - 27 * s], [x + 9 * s, y - 24.5 * s], [x, y - 22 * s]], col, 1.5 * s); },
      well(x, y, s = 1) { ink([[x - 9 * s, y - 5 * s], [x - 9 * s, y - 24 * s]], 2.6 * s); ink([[x + 9 * s, y - 5 * s], [x + 9 * s, y - 24 * s]], 2.6 * s); shape([[x - 14 * s, y - 23 * s], [x, y - 32 * s], [x + 14 * s, y - 23 * s]], '#c98d4e', 2 * s); ink([[x + 1 * s, y - 24 * s], [x + 1 * s, y - 14 * s]], 1.3 * s); shape([[x - 2 * s, y - 14 * s], [x + 4 * s, y - 14 * s], [x + 3 * s, y - 9 * s], [x - 1 * s, y - 9 * s]], '#a56a38', 1.4 * s); const E = (cy, a, b) => Array.from({ length: 12 }, (_, i) => [x + Math.cos(i * .5236) * a, cy + Math.sin(i * .5236) * b]); fill([[x - 13 * s, y - 6 * s], [x + 13 * s, y - 6 * s], [x + 12 * s, y + 3 * s], [x, y + 6 * s], [x - 12 * s, y + 3 * s]], '#d8cbb6', 1, 0, 0); ink([[x - 13 * s, y - 6 * s], [x - 12.500 * s, y + 2 * s], [x, y + 6 * s], [x + 12.500 * s, y + 2 * s], [x + 13 * s, y - 6 * s]], 2.2 * s, 1); shape(E(y - 6 * s, 13 * s, 4.5 * s), '#3f8fc4', 2 * s, 1); for (const a of [-6, 0, 6]) ink([[x + a * s, y - 1 * s], [x + a * s, y + 4 * s]], 1.2 * s); },
      waves(x, y, n = 3, col = '#fff') { for (let i = 0; i < n; i++) { const a = x + i * 11 + j(3), b = y + j(5); ink([[a - 5, b], [a - 2, b - 2.6], [a + 1, b], [a + 4, b - 2.6], [a + 7, b]], 1.7, 1, 0, col); } },
      reed(x, y, s = 1) { for (const a of [-4, 0, 4]) { ink([[x + a * s, y], [x + a * 1.3 * s, y - (13 + j(5)) * s]], 1.5, 0, 0, '#3f7a4a'); dot(x + a * 1.3 * s, y - 15 * s, 2 * s, '#7a4b2a'); } },
      birds(x, y) { for (let i = 0; i < 3; i++) { const a = x + i * 13, b = y - (i & 1) * 7; ink([[a - 5, b - 2], [a - 1, b + 1], [a, b + 2], [a + 1, b + 1], [a + 5, b - 3]], 1.5, 1); } }
    }; return P;
  },
  /* the big picture at the start of each war: x, y is the middle of its lower edge */
  mark: {
    valley(p, x, y) { p.hill(x - 56, y - 42, 62, 46, '#a9d072', '#5e8f3f'); p.hill(x + 40, y - 34, 70, 58, '#93c25c', '#54843a'); const W = [[x - 92, y + 6], [x - 40, y - 8], [x + 8, y - 3], [x + 52, y + 8], [x + 96, y - 2], [x + 98, y + 12], [x + 50, y + 22], [x + 4, y + 11], [x - 42, y + 8], [x - 92, y + 22]]; p.fill(W, '#6db6e2', 1, 0, 0); p.ink(W.slice(0, 5), 2.2, 1); p.ink(W.slice(5), 2.2, 1); p.waves(x - 74, y + 8, 2); p.waves(x + 54, y + 10, 2); p.house(x + 4, y - 7, 1.9); p.house(x + 46, y - 10, 1.05, '#d98a45'); const a = x - 32, b = y - 6, r = 19; p.shape(p.blob(a, b, r, r, 16, .03), '#c58d52', 2.6, 1); p.fill(p.blob(a, b, r - 5, r - 5, 14, .02), '#f0dcae', 1, 0, 0); p.ink(p.blob(a, b, r - 5, r - 5, 14, .02), 1.6, 1, 1); for (let i = 0; i < 7; i++) { const t = i * .8976 + .2; p.ink([[a, b], [a + Math.cos(t) * (r + 3), b + Math.sin(t) * (r + 3)]], 2.1); } p.dot(a, b, 3.4, Atlas.INK); for (const [i, k] of [[-86, -34], [-66, -26], [-84, -10], [74, -26], [92, -14], [66, -8]]) p.tree(x + i, y + k, .92, '#86bf4f', '#5b9a3c', 1); },
    plain(p, x, y) { p.hill(x - 40, y - 38, 84, 20, '#f0cd7c', '#b98a3c'); p.hill(x + 52, y - 30, 60, 16, '#e9bd62', '#b98a3c'); for (const [i, k, s] of [[-74, -22, .9], [-34, -34, .8], [30, -36, .8], [80, -26, .85]]) p.well(x + i, y + k, s); p.house(x + 4, y - 30, 1.1, 0, '#ecd3a0'); p.house(x + 56, y - 14, 1.2, 0, '#e4c48a'); p.house(x - 56, y - 2, 1.15, 0, '#ecd3a0'); p.well(x - 8, y + 2, 1.45); p.well(x + 40, y + 12, 1); p.well(x - 84, y + 14, 1); p.tent(x + 88, y + 8, 1.05); p.birds(x - 30, y - 74); },
    river(p, x, y) { p.hill(x - 48, y - 46, 58, 26, '#b2d08c', '#5b8a52'); p.hill(x + 46, y - 48, 66, 34, '#a2c688', '#5b8a52'); const T = [], U = []; for (let i = 0; i <= 10; i++) { const a = x - 118 + i * 23.6, b = y - 16 + Math.sin(i * .9) * 7; T.push([a, b - 15]); U.unshift([a, b + 16]); } p.fill(T.concat(U), '#66a9d6', 1, 0, 0); p.ink(T, 2.5, 1); p.ink(U, 2.5, 1); for (const [i, k] of [[-92, -14], [-52, -22], [46, -10], [78, -20], [-20, -8]]) p.waves(x + i, y + k, 2); const B = [[x - 14, y + 12], [x - 14, y - 40], [x + 14, y - 40], [x + 14, y + 12]]; p.fill(B, '#c2874a', 0, 0, 0); for (let k = -38; k < 12; k += 7) p.ink([[x - 14, y + k], [x + 14, y + k]], 1.4); p.ink([[x - 14, y + 13], [x - 15, y - 41]], 3); p.ink([[x + 14, y + 13], [x + 15, y - 41]], 3); for (const i of [-84, -70, 62, 98]) p.reed(x + i, y + 8, 1); p.tree(x - 96, y - 38, .9, '#7dae58', '#558a46'); p.tree(x + 94, y - 36, .95, '#7dae58', '#558a46'); },
    peaks(p, x, y) { p.peak(x - 58, y - 14, 56, 82); p.peak(x + 62, y - 12, 58, 94, '#cda881', '#a57c58'); p.peak(x + 4, y - 26, 44, 66, '#d6b48e', '#b28a64'); const R = [[x - 6, y + 14], [x + 12, y - 4], [x - 4, y - 22], [x + 8, y - 40]]; p.ink(R, 9, 1); p.ink(R, 5, 1, 0, '#fbf1d8'); for (const [i, k] of [[-92, 8], [-74, 14], [-40, 10], [46, 12], [84, 10], [100, 4]]) p.pine(x + i, y + k, .85, '#6b9a5e'); p.birds(x - 12, y - 88); },
    snow(p, x, y) { p.peak(x - 62, y - 22, 54, 72, '#dbe6f2', '#a9bed6'); p.peak(x + 66, y - 22, 56, 84, '#dbe6f2', '#a9bed6'); p.hill(x, y - 2, 92, 34, '#f4f8fc', '#8fa9c4'); const w = '#d9cfc4', T = (a, b, s) => { p.shape([[a - 9 * s, b], [a - 9 * s, b - 34 * s], [a + 9 * s, b - 34 * s], [a + 9 * s, b]], w, 2.2); p.shape([[a - 11.5 * s, b - 34 * s], [a - 11.5 * s, b - 41 * s], [a - 5 * s, b - 41 * s], [a - 5 * s, b - 38 * s], [a + 5 * s, b - 38 * s], [a + 5 * s, b - 41 * s], [a + 11.5 * s, b - 41 * s], [a + 11.5 * s, b - 34 * s]], '#fff', 2); }; p.house(x - 20, y - 40, .95, '#fff', w); p.house(x + 18, y - 42, 1.1, '#fff', w); p.shape([[x - 50, y - 12], [x - 50, y - 34], [x + 50, y - 34], [x + 50, y - 12]], w, 2.4); for (let i = -44; i < 48; i += 13) p.shape([[x + i, y - 34], [x + i, y - 39], [x + i + 7, y - 39], [x + i + 7, y - 34]], '#fff', 1.6); T(x - 52, y - 8, 1); T(x + 52, y - 8, 1); p.fill([[x - 8, y - 12], [x - 8, y - 23], [x, y - 28], [x + 8, y - 23], [x + 8, y - 12]], Atlas.INK, 0, 0, 0); for (const [i, k] of [[-98, 6], [-80, 14], [-34, 12], [34, 14], [84, 12], [102, 4]]) p.pine(x + i, y + k, .85, '#6f93a0', 1); }
  },
  /* what the story leaves behind in the big picture. m: { date, end, c } = the elephant has stayed, the story is over, the answers */
  more: {
    valley(p, x, y, m) {
      if (!m.end) return; const W = [[x + 60, y + 2], [x + 60, y - 13], [x + 104, y - 13], [x + 104, y + 2]]; p.shape(W, '#d9cfc4', 2.2); p.ink([[x + 60, y - 6], [x + 104, y - 6]], 1.4); for (const [a, b] of [[71, -13], [84, -13], [96, -13], [66, -6], [78, -6], [90, -6]]) p.ink([[x + a, y + b], [x + a, y + b + 7]], 1.3); // Thabit's wall
      if (m.c[7] === 2) { p.shape([[x - 86, y + 2], [x - 88, y - 9], [x - 56, y - 9], [x - 58, y + 2]], '#a56a38', 2); for (const a of [-80, -72, -64]) p.shape(p.blob(x + a, y - 13, 6, 5, 8, .1), '#f0dcae', 1.8, 1); for (const a of [-80, -64]) { p.shape(p.blob(x + a, y + 3, 5, 5, 10, .03), '#c58d52', 2, 1); p.dot(x + a, y + 3, 1.3, Atlas.INK); } } // the cart that went to his town
      else for (const [a, b] of [[22, 0], [32, 1], [27, -8]]) p.shape(p.blob(x + a, y + b, 6, 5.5, 8, .1), '#f0dcae', 1.8, 1); // his sacks at the mill
    },
    plain(p, x, y, m) { if (!m.date) return; const a = x + 22, b = y - 4; for (const i of [-9, -3, 5, 10]) p.shape([[a + i - 2.6, b], [a + i - 2.6, b - 11], [a + i + 2.6, b - 11], [a + i + 2.6, b]], '#a9a3b4', 1.7); p.shape(p.blob(a, b - 17, 14, 10, 12, .05), '#b7b1c2', 2.1, 1); p.shape(p.blob(a - 14, b - 21, 7.5, 7.5, 10, .05), '#b7b1c2', 2.1, 1); p.ink([[a - 20, b - 20], [a - 24, b - 12], [a - 23, b - 5], [a - 27, b - 3]], 4.6, 1); p.ink([[a - 20, b - 20], [a - 24, b - 12], [a - 23, b - 5], [a - 27, b - 3]], 2, 1, 0, '#b7b1c2'); p.shape(p.blob(a - 9, b - 20, 5, 7, 9, .06), '#9b94a8', 1.8, 1); p.ink([[a + 14, b - 19], [a + 18, b - 11]], 1.7, 1); } // Date, the smallest elephant
  },
  /* small things for the empty places: [what, how much room it needs, how often] */
  seed: {
    valley: p => [[(x, y) => p.tree(x, y, .9, '#7cb84c', '#4f8d3a', p.R() < .45), 15, 5], [(x, y) => p.hill(x, y, 26, 15, '#a9d072', '#5e8f3f'), 27, 2], [(x, y) => p.tuft(x, y, 1, '#4c7f35'), 7, 5], [(x, y) => p.house(x, y, .85), 17, 1.2], [(x, y) => { for (let i = 0; i < 4; i++) p.ink([[x - 16 + i * 3, y - i * 5], [x + 16 + i * 2, y - i * 5 + 2]], 1.6, 0, 0, '#8a7a3a'); }, 20, 1]],
    plain: p => [[(x, y) => p.tuft(x, y, 1.1, '#a87a2c'), 8, 6], [(x, y) => p.hill(x, y, 30, 9, '#eec672', '#b98a3c'), 28, 2.4], [(x, y) => p.rock(x, y, .8, '#d9bd8e'), 12, 1.6], [(x, y) => p.well(x, y, .72), 15, .7], [(x, y) => p.tent(x, y, .8), 15, .7], [(x, y) => p.tree(x, y, .72, '#a9b24e', '#82903c'), 12, 1.2]],
    river: p => [[(x, y) => p.tree(x, y, .92, '#6faa5c', '#4a8450'), 15, 4], [(x, y) => p.reed(x, y, .9), 10, 2.5], [(x, y) => { const Q = p.blob(x, y, 22, 8, 10, .2); p.fill(Q, '#7db9dc', 1, 0, 0); p.ink(Q, 1.8, 1, 1); p.waves(x - 8, y, 1); }, 25, 1.4], [(x, y) => p.tuft(x, y, 1, '#3f7a4a'), 7, 4], [(x, y) => p.rock(x, y, .75), 11, 1]],
    peaks: p => [[(x, y) => p.peak(x, y, 22, 30), 23, 2.6], [(x, y) => p.pine(x, y, .85, '#6b9a5e'), 13, 4], [(x, y) => p.rock(x, y, .9, '#d3b795'), 12, 3], [(x, y) => p.tree(x, y, .8, '#dd9440', '#b96f2c'), 13, 2], [(x, y) => p.tuft(x, y, 1, '#8a6a34'), 7, 3]],
    snow: p => [[(x, y) => p.pine(x, y, .9, '#6f93a0', 1), 14, 5], [(x, y) => p.hill(x, y, 26, 12, '#f6fafd', '#8fa9c4'), 27, 2.4], [(x, y) => p.rock(x, y, .8, '#d7e2ee'), 12, 2], [(x, y) => p.peak(x, y, 20, 28, '#dbe6f2', '#a9bed6'), 22, 1.2], [(x, y) => { for (let i = 0; i < 5; i++) p.dot(x - 14 + i * 7, y + (i & 1 ? -2 : 2), 1.5, '#7d97b4'); }, 16, 1.6]]
  },
  /* one land. o: { land, H, road: [[x, y] ...] from bottom to top, done: how many of these points are behind him, keep: boxes that stay free, at: place of the big picture } */
  paint(cv, W, o) {
    const D = Math.min(2, window.devicePixelRatio || 1), H = o.H, c = cv.getContext('2d'), p = Atlas.pen(c, 11 + o.land.length * 7 + (H | 0) % 13), L = Atlas.LAND[o.land], R = p.R; c.setTransform(D, 0, 0, D, 0, 0); c.fillStyle = '#f4e8ca'; c.fillRect(0, 0, W, H);
    for (let i = 0; i < H / 46; i++) { const x = R() * W, y = 60 + R() * (H - 90), r = 70 + R() * 90, g = c.createRadialGradient(x, y, r * .2, x, y, r); g.addColorStop(0, L.wash[i % 3] + 'c8'); g.addColorStop(.75, L.wash[i % 3] + '78'); g.addColorStop(1, L.wash[i % 3] + '00'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
    for (const [y0, y1] of [[0, 70], [H, H - 60]]) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#f4e8ca'); g.addColorStop(1, '#f4e8ca00'); c.fillStyle = g; c.fillRect(0, Math.min(y0, y1), W, 70); }
    for (let i = 0; i < W * H / 900; i++) { c.fillStyle = i % 3 ? 'rgba(110,80,40,.10)' : 'rgba(255,255,255,.30)'; c.fillRect(R() * W, R() * H, 1 + R() * 1.6, 1 + R()); }
    // the land itself, very light, under everything
    const soft = (P, col, w = 2) => { c.globalAlpha = .55; p.ink(P, w, 1, 0, col); c.globalAlpha = 1; };
    if (o.land === 'river') { const A = [], Z = []; for (let y = 96; y < H - 190; y += 26) { const x = W * (.5 + .3 * Math.sin(y / 118 + 1)); A.push([x - 23 + p.j(5), y]); Z.unshift([x + 23 + p.j(5), y + 6]); } c.globalAlpha = .62; p.fill(A.concat(Z), '#79b8de', 1, 0, 0); c.globalAlpha = .7; p.ink(A, 2, 1, 0, '#3f7ea8'); p.ink(Z, 2, 1, 0, '#3f7ea8'); c.globalAlpha = 1; for (let y = 120; y < H - 200; y += 44) p.waves(W * (.5 + .3 * Math.sin(y / 118 + 1)) - 12, y, 2, '#e9f6ff'); }
    for (let y = 120; y < H - 180; y += o.land === 'peaks' ? 74 : 58) for (let k = 0; k < 2; k++) { const x = R() * W, w = 60 + R() * 70, b = y + R() * 40;
      if (o.land === 'peaks') { const Q = [[x - w * .8, b], [x - w * .4, b - w * .42], [x - w * .1, b - w * .74], [x + w * .2, b - w * .4], [x + w * .5, b - w * .52], [x + w * .9, b]]; c.globalAlpha = .4; p.fill(Q, '#b58c66', 0, 0, 0); c.globalAlpha = 1; soft(Q, '#94704c', 1.6); }
      else if (o.land === 'plain') soft([[x - w, b], [x - w * .4, b - 12], [x + w * .1, b - 4], [x + w * .6, b - 13], [x + w, b - 3]], '#c1943c');
      else if (o.land !== 'river') soft([[x - w, b], [x - w * .5, b - w * .22], [x, b - w * .3], [x + w * .5, b - w * .2], [x + w, b]], o.land === 'snow' ? '#93aecb' : '#6f9c42'); }
    // the road
    const S = []; for (let i = 0; i < o.road.length - 1; i++) { const [a, b] = o.road[i], [x, y] = o.road[i + 1], m = (b + y) / 2; for (let k = 0; k < 18; k++) { const t = k / 18, s = 1 - t; S.push([s * s * s * a + 3 * s * s * t * a + 3 * s * t * t * x + t * t * t * x, s * s * s * b + 3 * s * s * t * m + 3 * s * t * t * m + t * t * t * y]); } } S.push(o.road[o.road.length - 1]);
    const road = (P, w, col, dash) => { c.lineCap = dash ? 'butt' : 'round'; c.lineJoin = 'round'; c.setLineDash(dash || []); c.lineWidth = w; c.strokeStyle = col; p.trace(P, 0, 1); c.stroke(); c.setLineDash([]); };
    const things = [], free = (x, y, r) => x > 20 + r * .6 && x < W - 20 - r * .6 && y > 22 + r && y < H - 100 && !o.keep.some(b => x + r > b[0] && x - r < b[2] && y > b[1] && y - r * 1.7 < b[3]) && !S.some(q => Math.abs(q[0] - x) < r + 12 && q[1] - y < 13 && y - q[1] < r * 1.6 + 12) && !things.some(t => Math.hypot(t.x - x, (t.y - y) * 1.5) < (t.r + r) * .86);
    const F = Atlas.seed[o.land](p), sum = F.reduce((a, q) => a + q[2], 0); for (let i = 0; i < W * H / 260; i++) { let k = R() * sum, q = F[0]; for (const f of F) { if ((k -= f[2]) <= 0) { q = f; break; } } const x = R() * W, y = R() * H; if (free(x, y, q[1])) things.push({ x, y, r: q[1], f: q[0] }); }
    if (o.at) things.push({ x: o.at[0], y: o.at[1] - 60, r: 0, f: () => { Atlas.mark[o.land](p, o.at[0], o.at[1]); if (o.more && Atlas.more[o.land]) Atlas.more[o.land](p, o.at[0], o.at[1], o.more); } });
    road(S, 17, Atlas.INK); road(S, 12, '#fcf3dc'); const cut = Math.min(S.length, o.done * 18 + 1); if (cut < S.length) road(S.slice(Math.max(0, cut - 1)), 3, '#b8a98a', [7, 8]); if (cut > 1) road(S.slice(0, cut), 5, '#2f6bff', [12, 6]);
    things.sort((a, b) => a.y - b.y); for (const t of things) t.f(t.x, t.y);
    // the frame of the map
    c.fillStyle = '#f4e8ca'; c.fillRect(0, 0, 13, H); c.fillRect(W - 13, 0, 13, H); for (let y = -(H % 44), i = 0; y < H; y += 22, i++) if (i & 1) { c.fillStyle = Atlas.INK; c.fillRect(5, y, 5, 22); c.fillRect(W - 10, y, 5, 22); } c.fillStyle = Atlas.INK; for (const x of [3.5, 10, 13]) { c.fillRect(x, 0, 1.4, H); c.fillRect(W - x - 1.4, 0, 1.4, H); }
  },
  /* one cloud as a picture. All clouds on the map are this one */
  cloud() {
    if (Atlas.cl) return Atlas.cl; const cv = document.createElement('canvas'), w = 300, h = 160; cv.width = w * 2; cv.height = h * 2; const c = cv.getContext('2d'); c.scale(2, 2); const p = Atlas.pen(c, 5), B = [[58, 104, 40], [100, 72, 46], [156, 58, 50], [208, 78, 44], [246, 108, 36], [150, 108, 50], [104, 114, 40], [200, 114, 40]];
    for (const [x, y, r] of B) p.dot(x, y, r + 3, Atlas.INK); c.fillStyle = Atlas.INK; for (const [x, y, r] of B) p.dot(x, y, r, '#fffaf0'); c.save(); c.globalCompositeOperation = 'source-atop'; const g = c.createLinearGradient(0, 70, 0, 158); g.addColorStop(0, 'rgba(203,190,214,0)'); g.addColorStop(1, 'rgba(176,164,200,.75)'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.restore();
    for (const [x, y, r, a] of [[100, 74, 28, 2.6], [158, 62, 32, 2.9], [212, 84, 26, 3.4], [70, 106, 22, 2.8], [156, 112, 26, 3.2]]) p.ink(Array.from({ length: 7 }, (_, i) => [x + Math.cos(a + i * .34) * r, y + Math.sin(a + i * .34) * r]), 2, 1, 0, '#8d82a6'); return Atlas.cl = cv.toDataURL();
  }
};
