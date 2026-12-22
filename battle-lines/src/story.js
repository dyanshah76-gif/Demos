/* ================= THE STORY =================
   Wars, scenes and the map. People and places are invented, and the game says so. The history notes in levels.js are true.
   A scene is played on the field of its battle, with its armies: ui.js moves the time (tale, teller), Tale.look moves the camera.
   Shots: sky, low, wide, high, rise (from the commander up into the air), line0 / line1 (along the first line of Blue / Red), boss (Red's commander),
   cape (Blue's commander, cape:ren = a certain one), u1:elephant (a squad of Red, u0 of Blue), hill, river, bridge, pass, wall0 1 2, cart. With ! the men move. */
/* the wars. so: the story so far, told again on the fields of the battles that are named there */
const WARS = [
  { name: LX('The Mill'), from: 1, to: 9, land: 'valley', so: [
    [1, 'sky', LX('The valley with the mill had never needed soldiers. Then the red flags came.')],
    [1, 'cape:leon', LX('Layth has a voice that everybody hears. You saw where everybody should stand. So the two of you began, with a stick in the sand.')],
    [4, 'cape:ren', LX('Thabit, a mason, came to mend a wall, and stayed. He does not talk much. He does not step back either.')],
    [7, 'cape:haru', LX('Saqr came down from the rocks. He sees everything first.')],
    [9, 'cape:kaze', LX('Faris came last, at full gallop. He thinks that waiting is for other people.')],
    [8, 'boss', LX('A red captain, Kell, lay wounded in our mill. He went home with his horse, and gave his word never to ride into the valley again.')],
    [9, 'high', LX('In Orvan\'s tent lay a map. Our whole valley was on it. It was as big as a thumbnail.')]] },
  { name: LX('Seven Wells'), from: 10, to: 20, land: 'plain', so: [
    [10, 'sky', LX('Seven Wells had once given us water. When they called, we went.')],
    [11, 'u1:elephant', LX('Orvan, the red general, bought elephants, lancers, everything with four legs.')],
    [18, 'line0', LX('Nabil, who was always afraid, carried water between the lines, to Blue and to Red.')],
    [20, 'boss', LX('Before the last battle Kell warned us, so that the children could leave.')],
    [20, 'cape:kaze', LX('We won. Then Faris rode after them with forty men. The bread got cold.')]] },
  { name: LX('The Grey River'), from: 21, to: 30, land: 'river', so: [
    [21, 'cape:kaze', LX('Faris came back with eleven riders. Since that night he waits for the sign.')],
    [27, 'line0', LX('Nabil trusted a friendly merchant, and the merchant wrote everything down.')],
    [29, 'wide', LX('Seven Wells kept its promise, and brought dates.')],
    [30, 'boss', LX('Orvan fell, and our surgeon saved his life. He laughed: there is somebody above him.')]] },
  { name: LX('The Salt Road'), from: 31, to: 39, land: 'peaks', so: [
    [36, 'wide', LX('They call him the Quiet One. He writes down what we do, and sends the next army.')],
    [33, 'cart!', LX('We brought the wheat through the mountains. Kell could have burnt it. He did not.')],
    [38, 'line1', LX('We even had to win against ourselves.')],
    [39, 'high', LX('When we came home, the valley was empty, and it began to snow.')]] },
  { name: LX('The Long Winter'), from: 40, to: 51, land: 'snow', so: [
    [40, 'bridge', LX('The bridge held. The wall held. And when Kell was told to burn the town, he said no.')],
    [48, 'line0', LX('The people who had always been afraid stood in front.')],
    [51, 'sky', LX('In spring you drew one more line. It was the first furrow.')]] }
];
/* one scene for each battle. s: [what the camera does, the sentence, who says it]. e: what happens after the victory */
const TALES = {
  1: { s: [
    ['sky', LX('This valley has a mill, nine hundred apple trees, and no soldiers.')],
    ['line1', LX('This morning red flags stood on the road. Their general wants the land, and he did not ask.')],
    ['cape', LX('"I have a voice that everybody hears. You have an eye for where people should stand. Show me."'), 'leon']],
    e: [LX('They ran back over the hill. That night you drew lines in the sand with a stick, again and again, until Layth said: sleep. Tomorrow there will be more of them.')] },
  2: { s: [
    ['low', LX('You hear them before you see them. Iron, and heavy horses.')],
    ['u1:lancer', LX('Riders like these cost a fortune. Somebody wants this valley very badly.')],
    ['cape', LX('"A horse does not run into a point. Not if the man behind it stays where he is."'), 'leon']],
    e: [LX('Some of the red riders could not get up any more. We carried them to the mill, washed their wounds and gave them soup. A week later they rode home.')] },
  3: { s: [
    ['u1:archer', LX('Seven squads of archers. Between you and them lies the wet meadow behind the mill.')],
    ['line0', LX('Nabil is seventeen. Until yesterday he had only ever held a pitchfork. His hands are shaking.')],
    ['cape', LX('"Mine too, Nabil. Hold the shield anyway."'), 'leon']],
    e: [LX('Nabil found eleven arrows in his shield and counted them twice. He is still afraid. The next morning he came back anyway.')] },
  4: { s: [
    ['u1:knight', LX('Four squads of iron. Swords slide off them like rain off a roof.')],
    ['boss', LX('The man in the middle is called Brugo. He has never taken a step back, and he tells everybody.')],
    ['rise', LX('And on the road behind you somebody very big is coming. He does not say anything.')]],
    e: [LX('Brugo went away walking backwards, so that nobody would see his back. Thabit said he had only come to mend the wall of the mill. He stayed.')] },
  5: { s: [
    ['line1', LX('Today they do not come. They stand at the end of the valley, shield next to shield, and wait.')],
    ['u1:catapult', LX('Behind them stands a machine that throws stones over everybody\'s heads.')],
    ['high', LX('From up here you can see what they forgot. Nobody is looking back.')]],
    e: [LX('They left in a hurry, and the machine stayed in the grass. Now the children of the valley climb on it.')] },
  6: { s: [
    ['hill', LX('On the hill above the orchard old Mansur sits every evening and watches the sun go down.')],
    ['boss', LX('Today a man in a red cloak stands there. Orvan, their general. He looks at the valley as if it were his.')],
    ['line0', LX('He has brought iron and axes, and he stands higher than you. He thinks that is enough.')]],
    e: [LX('Orvan left the hill without hurrying, and he looked back once. In the evening Mansur climbed up, sat down in his old place and said: alhamdulillah.')] },
  7: { s: [
    ['line1', LX('Orvan is not used to losing. This time he has brought everyone who can walk.')],
    ['u1:axe', LX('They stand so close together that you cannot see the grass between them.')],
    ['rise', LX('This morning a hunter came down from the rocks. He had counted them from up there. All of them.')]],
    e: [LX('When the crowd broke, Layth shouted only one thing: let them run! A man who has thrown his weapon away is only a man again.')] },
  8: { s: [
    ['wide', LX('They waited until evening. The shadows are long, and you cannot see how many they are.')],
    ['boss', LX('The captain of their riders is called Kell. The wounded at the mill spoke of him: he never leaves anybody behind.')],
    ['cape', LX('"First the wings. Then the middle. Then your back. Keep somebody for that."'), 'ren']],
    e: [LX('Kell lay under his horse and could not get out. Thabit lifted the horse. Then they carried the captain to the mill, like the others before him.')] },
  9: { s: [
    ['u1:catapult', LX('Two machines this time. The first stone fell at dawn, right into the apple trees.')],
    ['boss', LX('Brugo shouts that the mill is next.')],
    ['line0', LX('In the mill lies Kell, with his broken leg. Through the window he sees his own army aiming at him.')],
    ['rise', LX('Then hoofbeats behind you. Somebody is not waiting for your orders.')]],
    e: [LX('The last red flag went over the hill. Kell gave his word that he would never ride into this valley again, and they gave him back his horse.'), LX('In Orvan\'s tent lay a map. Our whole valley was on it. It was as big as a thumbnail.')] },
  10: { s: [
    ['sky', LX('East of the valley the land is flat. You can see a man coming a whole day before he is there.')],
    ['cape', LX('"In the dry summer Seven Wells gave us water. Now they are asking for help. So we go."'), 'leon'],
    ['u1:harcher!', LX('Dust. And in the dust riders who shoot without ever stopping.')],
    ['boss', LX('In front rides Kell. He promised never to ride into our valley again. This is not our valley.')]],
    e: [LX('Kell rode away without turning round. On the edge of the first well lay a strip of linen, washed and folded. We had tied it around his leg.')] },
  11: { s: [
    ['low', LX('In the night the water in the bucket trembled. Nobody had touched it.')],
    ['u1:elephant', LX('Three elephants. They have walked for two months to get here, and nobody told them why.')],
    ['cape', LX('"My horse says no. I have asked it twice."'), 'kaze']],
    e: [LX('The smallest elephant stayed at the well and would not leave. It drinks as much as the whole village. Nobody has the heart to send it away.')] },
  12: { s: [
    ['wide', LX('Twice as many as we are. Orvan is sure of himself, and you can see it from here.')],
    ['line1', LX('People who are sure of themselves come closer than they should.')],
    ['cape', LX('"Let them think that we are tired. We are tired. That part will be easy."'), 'haru']],
    e: [LX('That night there was no light in Orvan\'s tent. In the morning he sent for more horses, and nobody asked him how he wanted to pay for them.')] },
  13: { s: [
    ['u1:lancer!', LX('Four squads of lancers. Orvan has given Kell everything that has four legs.')],
    ['boss', LX('Kell does not look like a man who is glad about it. He knows who carried him to the mill.')],
    ['line0', LX('A man from Seven Wells says that his animals can help. Your horses already do not like them.')]],
    e: [LX('The red horses went home with their heads down. In Seven Wells the camels got dates that evening, and looked as if they had expected it.')] },
  14: { s: [
    ['line1', LX('Brugo has built a wall out of men. From one side of the field to the other there is no hole in it.')],
    ['boss', LX('He built it for Thabit. He has been thinking about him ever since the mill.')],
    ['cape', LX('"I am a mason. I know what a wall is afraid of."'), 'ren']],
    e: [LX('Brugo sat between his broken shields. Thabit brought him a cup of water. Neither of them said a word, and both seemed to like it.')] },
  15: { s: [
    ['u1:pike', LX('Poles as long as three men. In front of them there is no place where you could stand.')],
    ['line1', LX('From the side they are only tired men with something very heavy in their hands.')],
    ['line0', LX('Nabil does not count the arrows in his shield any more. He counts his friends.')]],
    e: [LX('In the evening three places at the fire were empty. Nobody ate much. Layth said their names, one after the other, and we prayed for them.')] },
  16: { s: [
    ['u1:elephant', LX('Three elephants again, and these have had nothing to eat. Somebody thought that would help.')],
    ['wide', LX('One on each side and one in the middle. Orvan has learned something.')],
    ['line0', LX('A potter from Seven Wells has brought you clay pots. They stink terribly. He is very proud of them.')]],
    e: [LX('Somebody had sold Orvan these animals, and somebody will sell him the next ones. War is good business for people who stay at home.')] },
  17: { s: [
    ['line1', LX('Everything that Red could buy is coming at once. We cannot pay for an army like that.')],
    ['line0', LX('So we chose the place, and we chained our carts together. Nobody goes forward today. Nobody goes back.')],
    ['boss', LX('Kell looks at the chains for a long time. He knows what it means when people leave themselves no way out.')]],
    e: [LX('After the thunder it was so quiet that we heard the chains move in the wind. Then the children came out of the cellars, one after the other.')] },
  18: { s: [
    ['line1', LX('Four lines, one behind the other. Whoever beats the first one has beaten a quarter.')],
    ['line0', LX('Nabil carries water today. He runs between the lines without a shield, faster than his fear.')],
    ['cape', LX('"Do not be strong now. Be strong this evening."'), 'leon']],
    e: [LX('When the sun went down, Nabil was still running. He brought water to everybody who called, blue or red. Nobody had told him to.')] },
  19: { s: [
    ['hill', LX('You have the hill. They have everything else.')],
    ['u1:levy', LX('In front walk farmers with pitchforks. Orvan promised them land, our land, and put them where the arrows fall.')],
    ['cape', LX('"Whoever puts his fork down goes home free. I will say it so loud that even the last row hears me."'), 'leon']],
    e: [LX('Hundreds of pitchforks lay in the grass. The farmers stood there with empty hands and waited for their punishment. Nabil brought them bread.')] },
  20: { s: [
    ['line1', LX('This is the army that Red keeps for special days. It has never lost.')],
    ['boss', LX('Kell leads it. Last night he sent us a rider: take the children away from the wells before morning.')],
    ['rise', LX('The children are gone. Their fathers came back, with whatever they could carry. Behind you is the last well.')]],
    e: [LX('In the evening the red army broke. Faris laughed out loud and rode after it with forty men. "I will be back before the bread is ready!"'), LX('The bread got cold.')] },
  21: { s: [
    ['low', LX('Faris came back in the night, on foot. Of his forty riders, eleven were with him.')],
    ['line1', LX('Red had run away from him, and he had believed it.')],
    ['cape', LX('"They will run again today. If I want to follow them, hold my reins."'), 'kaze']],
    e: [LX('That day Red ran twice, and the second time it was real. In the evening Faris went to twenty-nine families, one after the other. He did not send anybody else.')] },
  22: { s: [
    ['hill', LX('Two hills, and behind them grass as high as a horse.')],
    ['line0', LX('You give the riders to Faris again. Nobody says anything. Everybody looks at him.')],
    ['cape', LX('"This time I wait until you say so. Even if it takes until tomorrow."'), 'kaze']],
    e: [LX('He had waited, and it was the longest hour of his life. In the evening Layth gave him the first piece of warm bread.')] },
  23: { s: [
    ['line1', LX('Look closely. Nearly all their iron stands on one side.')],
    ['boss', LX('Orvan wants to finish it today, with one blow. He is running out of money, and out of time.')],
    ['cape', LX('"If everything heavy is over there, then the rest is only cloth."'), 'haru']],
    e: [LX('Orvan went back over the Grey River and tore down the bridge behind him. Some of his own men were still on our side. They are eating with us tonight.')] },
  24: { s: [
    ['u1:lancer!', LX('Four squads of lancers, and iron right behind them. No line holds that for long.')],
    ['boss', LX('Two of Orvan\'s men ride beside Kell. They are not watching us. They are watching him.')],
    ['cape', LX('"A house without a door gets its walls kicked in. So give them a door."'), 'ren']],
    e: [LX('When they rode away, the two men were very close to Kell. He looked back at us, as if he wanted to say something.')] },
  25: { s: [
    ['low', LX('It has rained all night. The bowstrings hang down like wet grass.')],
    ['cape:haru', LX('Saqr keeps his bow under his coat. It does not help. He says nothing, and you can hear it.')],
    ['line1', LX('Over there somebody slips in the mud and curses. They are as wet as we are.')]],
    e: [LX('By evening the river had risen as high as a man. Half of the army was on the other side, and so was the money.')] },
  26: { s: [
    ['line0', LX('The river has cut the army in two. These are the ones who happened to be on this side.')],
    ['u0:levy', LX('Farmers. A few good men. One catapult, and a man with a bag full of pots.')],
    ['cape', LX('"It is not much. It is what we have. Where do you want it?"'), 'leon']],
    e: [LX('Two days later the water fell. Nabil told the story to everybody, three times, with all the names and all the places. The friendly salt merchant listened to every word.')] },
  27: { s: [
    ['wide', LX('For a week now, wherever we go, Red is already there. Somebody is telling them the way.')],
    ['line0', LX('It was Nabil. Not for money. A salt merchant had listened to him all evening, and nobody had ever done that before.')],
    ['cape', LX('"I will not shout at you, Nabil. But today you find out for us what they are hiding."'), 'leon']],
    e: [LX('The salt merchant was gone. On his cart lay a notebook with all our names in it, and what each of us can do. Next to your name there was only a question mark.')] },
  28: { s: [
    ['river', LX('The Grey River. There are only two places where your feet can touch the ground.')],
    ['line1', LX('They are more than we are, and they are in a hurry. Somebody is putting pressure on Orvan.')],
    ['cape', LX('"Why should we be the ones who get wet?"'), 'ren']],
    e: [LX('For two days red shields floated down the river. We pulled out the men who could not swim. In the water nobody asks what colour the hand is.')] },
  29: { s: [
    ['wide', LX('Orvan has come over further up. He has iron, stones and time. We have a handful of men.')],
    ['line0', LX('Seven Wells has promised to come. It is a long way, and a promise weighs nothing.')],
    ['low', LX('Listen. Nothing yet.')]],
    e: [LX('They had ridden for two nights without sleep. Behind the riders came the smallest elephant, with four sacks of dates.')] },
  30: { s: [
    ['line1', LX('You can count them. It does not help.')],
    ['boss', LX('They are all afraid of the same man, and he stands behind them. For a whole year Orvan has sent others.')],
    ['cape', LX('"Show me the way to him. And tell me when."'), 'kaze']],
    e: [LX('Orvan lay wounded under his own banner. Our surgeon went to him first, because he was the worst. Orvan asked why. Nobody had an answer that he understood.'), LX('Then he began to laugh, very quietly. "You think that I am the one who sends the armies?"')] },
  31: { s: [
    ['sky', LX('The way home is called the Salt Road. It goes through the mountains, and there is no other.')],
    ['line1', LX('In the valley stands a small army. Much too small.')],
    ['cape', LX('"No birds."'), 'haru']],
    e: [LX('They had known the road, the day and our number. They had it all from a notebook.')] },
  32: { s: [
    ['low', LX('Up here the wind never sleeps. This morning it blows in our faces.')],
    ['boss', LX('Their captain holds a thread in the air and watches it. He does not look at us at all.')],
    ['cape', LX('"I grew up in this wind. It is like a guest. It never stays."'), 'haru']],
    e: [LX('When the wind lay down, the air smelled of snow. It was much too early for snow.')] },
  33: { s: [
    ['cart!', LX('Four camels with wheat. That is the winter of the whole valley.')],
    ['line0', LX('Nabil leads the first one. He tells it everything, and this one does not repeat it.')],
    ['boss', LX('Kell has orders to burn the wheat. He has children at home too.')]],
    e: [LX('At the end Kell stood next to a camel, with his sword in his hand. He looked at the sack of wheat for a long time. Then he turned his horse round.')] },
  34: { s: [
    ['pass', LX('The pass is as wide as three squads. On both sides there is only rock.')],
    ['line1', LX('Red is stuck in it like a key in a lock.')],
    ['cape', LX('"I like it here."'), 'ren']],
    e: [LX('We went through in the dark, each with his hand on the shoulder of the man in front. On the other side there were fires. Very many fires.')] },
  35: { s: [
    ['high', LX('Their camp lies below us, and everybody was asleep. Faris looked at you. You shook your head: not at night, not men who sleep.')],
    ['line0', LX('So we waited for the morning, and we prayed. Then we stood up, and they saw us.')],
    ['line1', LX('Now they are looking for their boots.')]],
    e: [LX('In the tent of their captain the tea was still warm. Beside it lay a second notebook. This one was only about you.')] },
  36: { s: [
    ['wide', LX('Over there stands a man without a flag. He does nothing. He only looks.')],
    ['line1', LX('His soldiers call him the Quiet One. He waits until you have shown your plan, and then he chooses his.')],
    ['cape', LX('"I do not trust people who never shout."'), 'leon']],
    e: [LX('The Quiet One had lost. He nodded, as if somebody had answered his question, and wrote something down.')] },
  37: { s: [
    ['line1', LX('Behind this army comes another one. And behind that one, a third.')],
    ['high', LX('He does not want to beat you today. He wants to see what you do when you are tired.')],
    ['line0', LX('Nabil fills the water skins. All of them. Then he looks for more.')]],
    e: [LX('In the end nobody could lift his arms any more. Somebody said alhamdulillah, and then everybody said it, very softly, because nobody had any breath left.')] },
  38: { s: [
    ['line1', LX('Something is wrong. That one stands there like Thabit. And that one holds his shield like Nabil.')],
    ['wide', LX('It is our army. It stands exactly as we stood last time, only in red.')],
    ['boss', LX('The Quiet One has learned us by heart.')]],
    e: [LX('He had copied everything, even your mistakes. But you had had one night more to think about them.')] },
  39: { s: [
    ['line1', LX('The last hill before home. Brugo has chained wagons together on it, with guns between them. He learned that from us.')],
    ['cape', LX('"Good work."'), 'ren'],
    ['high', LX('There is an old goat path around the hill. It is long. Somebody has to hold out here until the others are through.')]],
    e: [LX('Behind the last hill lies our valley. No smoke rose from the mill. No dog barked.'), LX('All the doors stood open. Then it began to snow.')] },
  40: { s: [
    ['sky', LX('The footprints in the snow led up the mountain, to the old town. Somebody had warned our people in time. A rider, in red.')],
    ['bridge', LX('One bridge leads up there. The slow ones are still on the road: the old, the sick, the children.')],
    ['cape', LX('"My grandfather built this bridge. It is narrow. He did that on purpose."'), 'ren']],
    e: [LX('The last one through the gate was old Mansur. He had brought his chair.')] },
  41: { s: [
    ['wall0', LX('The walls of the old town are so old that nobody knows who built them. For years only goats have stood on them.')],
    ['cape', LX('"The wall is good. It is the gate that I do not like."'), 'ren'],
    ['line1', LX('They have brought everything that breaks doors.')]],
    e: [LX('The old town is still ours. Nobody gets in. Nobody gets out, either. The wheat will last for five weeks.')] },
  42: { s: [
    ['low', LX('No moon tonight. Between the fires it is as black as the bottom of a well.')],
    ['line1', LX('The Quiet One has noticed something: Saqr cannot hit what he cannot see.')],
    ['cape', LX('"Then be quiet, all of you. I can still hear."'), 'haru']],
    e: [LX('In the morning the snow showed how close they had come. The last footprints ended ten steps from the beds of the children.')] },
  43: { s: [
    ['low', LX('The storm came at noon. You cannot see your own hand.')],
    ['cape:leon', LX('Layth is shouting. For the first time in his life nobody hears him.')],
    ['line0', LX('Whatever you want to tell them, tell them now.')]],
    e: [LX('For three days Layth could only whisper. Mansur said it had never been so peaceful in this town.')] },
  44: { s: [
    ['wide', LX('We went out for firewood. Only dead wood, Mansur had said. The trees have done nothing to us.')],
    ['line1', LX('The Quiet One had waited for that. His army is in front of us, and the gate is far behind us.')],
    ['cape', LX('"Between us and the gate there is another one."'), 'haru']],
    e: [LX('At the gate Faris counted his riders. Then he counted them again. All of them had come back.')] },
  45: { s: [
    ['line1', LX('Look at their line. On one side iron. On the other side nobody.')],
    ['wide', LX('That is Kell\'s place. The Quiet One had ordered him to burn the town at night, with everybody in it. Kell said no.')],
    ['cape', LX('"Nobody leaves a hole like that open for long. Tell me when."'), 'kaze']],
    e: [LX('In the empty place lay a red cloak, brushed and folded. Nobody knows where Kell is now.')] },
  46: { s: [
    ['wide', LX('Today he has come down from his hill.')],
    ['line1', LX('He keeps men back and sends them where it hurts. He sees a hole before it is there.')],
    ['cape', LX('"He knows everything that you have done so far. So do something else."'), 'leon']],
    e: [LX('In the evening the wind blew a page over the wall. Your name was on it, and next to it there was still the question mark.')] },
  47: { s: [
    ['line0', LX('There is wheat for four more days. So today it is us who come.')],
    ['wall1', LX('A fence made of whole trees. Behind it they have bread, tents, and our way home.')],
    ['cape', LX('"Nobody touches the tent of the sick, and nobody who has no weapon. Say it back to me."'), 'leon']],
    e: [LX('We found bread for everybody. That evening all of us ate it, also the men who had baked it.')] },
  48: { s: [
    ['line1', LX('Our knights are wounded, and our riders have no horses left. Red knows it.')],
    ['line0', LX('Then the others came. The miller, the shepherds, the potter. None of them ever wanted to be here.')],
    ['u0:levy', LX('"My hands are shaking too. Hold the shield anyway."'), 'Nabil']],
    e: [LX('This time Nabil forgot to count the arrows. Layth had heard every word, and suddenly he had something in his eye.')] },
  49: { s: [
    ['wall2', LX('Between the town and the valley lies a wall that is even older. Nobody remembers who built it, or against whom.')],
    ['boss', LX('Behind it stands Brugo. He and Thabit nod to each other, like two men with the same trade.')],
    ['line0', LX('Two holes. Through one of them we go home.')]],
    e: [LX('This time Brugo did not walk away backwards. He sat down on a stone and asked Thabit what he wanted to build when all this is over.')] },
  50: { s: [
    ['wide', LX('The Quiet One has closed his notebook. Now he only counts, and he has more men than we have arrows.')],
    ['wall0', LX('They will come three times before it gets light.')],
    ['line0', LX('On the wall somebody is praying. Somebody is mending a strap. Nobody is asleep.')]],
    e: [LX('When it got light, the wall was still standing, and so were we. Water dripped from the roofs. The winter was over.'), LX('Down at the mill one last army was waiting, and he stood in front of it himself.')] },
  51: { s: [
    ['sky', LX('The meadow at the mill. Here you drew your first line in the sand, with a stick.')],
    ['boss', LX('He has brought everybody he has left. So have we.')],
    ['low', LX('Far away there is dust on the road from Seven Wells. And riders who have turned their red cloaks inside out. The inside is blue.')],
    ['cape', LX('"I have a voice that everybody hears. You know where we should stand. One last time: show me."'), 'leon']],
    e: [LX('The Quiet One had only one question: how did you know that you would win? You had not known. He could not write that down.'), LX('The farmers who had come for land got some, next to ours. In spring you took the stick and drew one more line in the ground. It was the first furrow.'), LX('"Alhamdulillah," said Layth. For once he said it quietly.')] }
};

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
  time: t => Math.max(2.8, 1.4 + t.length / 18),
  /* Blue's men when the player has not led anybody yet, or not enough */
  CAST: { valley: ['.sssss.', '..aaa..', '...1...'], plain: ['p.shs.p', '.aaaaa.', 'L..1..L'], river: ['phhkhhp', '.aacaa.', 'L..1..L'], peaks: ['phhkhhp', '.iaaai.', 'L..1..L'], snow: ['phhkhhp', '.iaaai.', 'L..1..L'], 34: ['..hkh..', '..iii..', '..a1a..'], 48: ['llhlhll', '.pdpdp.', '..l1l..'] },
  /* where the camera stands. k: the shot, u: 0 to 1 through it, w: wide screen, f: 1 or -1, from which side. see: whom nobody may hide */
  look(k, u, B, w, land, f, who) {
    const run = k.endsWith('!'), [h, arg] = k.replace('!', '').split(':'), e = ease(u), q = w ? .74 : 1, go = (x, y, z, yaw, pitch, d, o) => Object.assign({ x, y, z, yaw, pitch, d, fov: .7, ox: 0, near: .3, sharp: .8 }, o), side = sd => B.sq.filter(s => s.side === sd && s.n && !s.u.cargo);
    const big = s => s.u.beast || s.u.siege ? 1.75 : s.u.horse ? 1.35 : 1, mid = s => { let x = 0, z = 0, n = 0; for (const m of s.men) if (!m.dead && !m.out) { x += m.px + (m.x - m.px) * B.al; z += m.pz + (m.z - m.pz) * B.al; n++; } return n ? [x / n, z / n] : [s.cx, s.cz]; };
    if (h === 'line0' || h === 'line1') {
      const sd = +h[4], L = side(sd); if (!L.length) return go(0, 1.4, sd ? -16 : 16, f * .2, .05, 26, { fov: .6 }); const r = Math.min(...L.map(s => s.r)), F = L.filter(s => s.r <= r + (L.length > 3 ? 0 : 3)), x0 = Math.min(...F.map(s => s.cx)), x1 = Math.max(...F.map(s => s.cx)), z = F.reduce((a, s) => a + s.cz, 0) / F.length, a = f > 0 ? x0 : x1, b = f > 0 ? x1 : x0, hi = F.some(s => s.u.beast) ? 1.3 : F.some(s => s.u.horse) ? .6 : 0;
      return go(a + (b - a) * (.1 + .6 * e), 1.7 + hi, z, (sd ? 0 : Math.PI) + f * (sd ? 1 : -1) * (.95 - .5 * e), .08 + .05 * e, (15 + hi * 5 + 3 * e) * (w ? .86 : 1), { near: .28 });
    }
    const one = s => { const [x, z] = mid(s), b = big(s), y = s.u.beast ? 2.9 : s.u.horse ? 2.2 : 1.45, F = s.side ? 0 : Math.PI; return { x, z, b, y, F }; };
    if (h === 'boss') { const L = side(1), s = L.find(s => s.u.cmd) || L.slice().sort((a, b) => b.u.cost - a.u.cost)[0]; if (s) { const p = one(s), m = s.lead && !s.lead.dead ? s.lead : null; return go(m ? m.x : p.x, p.y + .1, m ? m.z : p.z, f * (.5 - .26 * u), .035 + .03 * u, (9.6 * p.b - 1.8 * u) * (w ? .84 : 1), { near: .6, sharp: 1.25, ox: f * .12, see: 1 }); } }
    if (h === 'cape') { const s = side(0).find(s => s.u.cmd); if (s) { if (who) f = 1; /* never the side of the sword: it would stand in the way */ const p = one(s), m = s.lead && !s.lead.dead ? s.lead : null; return who ? go(m ? m.x : p.x, p.y + .12, m ? m.z : p.z, Math.PI + f * (.62 - .3 * u), .03 + .03 * u, (9.8 * p.b - 1.4 * u) * (w ? .86 : 1), { near: .6, sharp: 1.25, ox: -f * .12, see: 1 }) : go(m ? m.x : p.x, p.y + .5, m ? m.z : p.z, f * (.75 - .55 * u), .06 + .03 * u, (10 * p.b - 1.5 * u) * (w ? .86 : 1), { near: .6, sharp: 1.1, ox: f * .2, see: 1 }); } }
    if (h === 'u0' || h === 'u1') {
      const L = side(+h[1]).filter(s => s.t === arg).sort((a, b) => Math.abs(a.cx + f) - Math.abs(b.cx + f)), s = L[0] || side(+h[1])[0]; if (s) { const p = one(s); return run ? go(p.x, p.y, p.z + (s.side ? 2 : -2), p.F + f * (1.05 - .35 * e), .07, 13 * p.b * (w ? .8 : 1), { near: .3, sharp: .9 }) : go(p.x, p.y, p.z, p.F + f * (.85 - .5 * e), s.u.beast ? -.01 + .05 * e : .05, (10.4 * p.b - 1.6 * e) * (w ? .86 : 1), { near: .45, sharp: 1, see: 1 }); }
    }
    if (h === 'cart' && B.cart) { const [x, z] = mid(B.cart); return go(x, 1.9, z, f * (1.15 - .4 * e), .1, 17 * q, { near: .3 }); }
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
    if (o.at) things.push({ x: o.at[0], y: o.at[1] - 60, r: 0, f: () => Atlas.mark[o.land](p, o.at[0], o.at[1]) });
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
