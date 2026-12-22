// Puts the readable sources in src/ together in one page. Nothing is minified.
//   node build.mjs                      the website version -> index.html (with fonts/, the icons and preview.jpg next to it)
//   node build.mjs claude <file>        the version for a Claude artifact, where progress is saved in the player's account
import fs from 'node:fs';
import crypto from 'node:crypto';
const here = f => new URL(f, import.meta.url), r = f => fs.readFileSync(here('src/' + f), 'utf8').trim();
const [kind = 'web', out = 'index.html'] = process.argv.slice(2), WEB = kind === 'web', SITE = 'https://dyanshah76-gif.github.io/Demos/battle-lines/';
const about = 'A strategy war game: same army, better plan. Protect your archers, win battles, and find out who joins your army next. In English and French.';
const claude = `<meta name="claude:search" content="Battle Lines is a strategy war game, blue against red, played in the browser. You place squads on a grid: swordsmen, spearmen, shields, knights, archers, crossbows, riders, elephants, catapults. Then the armies fight in real time with cartoon 3D soldiers without faces. No music, no magic. English and French. It has a campaign of fifty-one battles with notes from Islamic history, quick battles against the computer, two players on one phone, and a troop book. Other names: formation battle game, medieval auto battler, like Art of Conquest.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=M+PLUS+1p:wght@500;700;800&display=swap">`;
const face = (n, w, f) => `@font-face{font-family:"${n}";font-weight:${w};font-display:swap;src:url(fonts/${f}.woff2) format("woff2")}`;
// No apple-mobile-web-app-status-bar-style: with "black-translucent" iPhones draw the page in one place and feel fingers in another (WebKit 301108), and Apple has given it up.
// No web manifest on iPhones: with one, a Home Screen icon would open its start address and forget the progress in this page's address.
const web = `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="${about}">
<meta property="og:type" content="website">
<meta property="og:title" content="Battle Lines">
<meta property="og:description" content="${about}">
<meta property="og:url" content="${SITE}">
<meta property="og:image" content="${SITE}preview.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Battle Lines">
<meta name="theme-color" content="#171326">
<link rel="icon" type="image/png" href="icon-192.png">
<link rel="apple-touch-icon" href="icon-180.png">
<link rel="preload" href="fonts/dela-gothic-one-400.woff2" as="font" type="font/woff2" crossorigin>
<script>if (!/iP(hone|ad|od)/.test(navigator.userAgent) && !(/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)) document.head.insertAdjacentHTML('beforeend', '<link rel="manifest" href="manifest.webmanifest">');</script>
<style>
${[face('Dela Gothic One', 400, 'dela-gothic-one-400'), ...[500, 700, 800].map(w => face('M PLUS 1p', w, 'm-plus-1p-' + w))].join('\n')}
</style>`;
const head = `<!DOCTYPE html>
<html lang="en"${WEB ? ' data-web' : ''}>
<head>
<meta charset="utf-8">
<title>Battle Lines</title>
${WEB ? web : claude}
<style>
${r('style.css')}
</style>
</head>
<body>
${r('body.html')}
`;
// French texts of new parts live in their own files (fr-story.js, fr-war.js ...), new parts of the game too (story.js, war.js). They are only there when the file exists
const has = f => fs.existsSync(here('src/' + f)), FRS = fs.readdirSync(here('src')).filter(f => /^fr-.*\.js$/.test(f)).sort();
const js = ['data.js', 'sim.js', 'levels.js', 'save.js', 'ai.js', 'gl.js', 'models.js', 'scene.js', 'fields.js', 'art.js', 'sound.js', 'fr.js', ...FRS, 'net.js', 'film.js', 'moments.js', ...['story.js', 'war.js', 'update.js'].filter(has), 'ui.js'];
// Two phones can only play online when they follow exactly the same rules: this is the fingerprint of the rules.
const VER = crypto.createHash('sha256').update(['data.js', 'sim.js', 'levels.js'].map(r).join('\n') + '|online 1').digest('hex').slice(0, 10);
// The recordings come last: the game is already on the screen while they arrive.
const b64 = f => fs.readFileSync(new URL('audio/' + f, import.meta.url)).toString('base64'), sound = `<script>\n/* Recordings: 0 A.D., (C) Wildfire Games, http://www.wildfiregames.com/, cut and layered, CC BY-SA 3.0, http://creativecommons.org/licenses/by-sa/3.0/ */\nsnd.data(${fs.readFileSync(new URL('audio/map.json', import.meta.url), 'utf8')}, "${b64('sounds.mp3')}", "${b64('loops.mp3')}");\n</script>`;
const PAGE = head + js.map(f => `<script>\n${r(f).replace('__VER__', VER)}\n</script>`).join('\n') + '\n' + sound + '\n</body>\n</html>\n', BUILD = crypto.createHash('sha256').update(PAGE).digest('hex').slice(0, 12);
fs.writeFileSync(here(out), PAGE.replace("'__BUILD__'", `'${BUILD}'`));
if (WEB) fs.writeFileSync(here(out.replace(/[^/]*$/, 'version.json')), JSON.stringify({ v: BUILD }) + '\n'); // the page asks for this small file to find out whether there is a newer version
console.log(kind, out, (fs.statSync(here(out)).size / 1024 | 0) + ' KB');
