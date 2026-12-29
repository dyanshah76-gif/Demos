// Charge le jeu une fois, coupe le réseau, recharge, puis ouvre une leçon en 3D. node tests/horsligne.mjs <url>
import { chromium } from 'playwright-core';
import { vide } from '../src/sauvegarde.js';
const b = await chromium.launch({ channel: 'msedge' }), c = await b.newContext({ viewport: { width: 1280, height: 700 } }), p = await c.newPage(), err = []; p.setDefaultTimeout(15000);
const s = vide(); s.posture = true; await p.addInitScript(g => { localStorage.setItem('operation-glitch-2', g); window.__allure = 9; }, JSON.stringify(s));
await p.goto(process.argv[2]); await p.waitForSelector('.accueil'); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForTimeout(800);
await c.setOffline(true); p.on('pageerror', e => err.push(e.message)); p.on('requestfailed', r => err.push('réseau : ' + r.url()));
await p.reload(); await p.waitForSelector('.accueil'); await p.click('.choixb.un'); await p.click('[data-choix]'); await p.waitForSelector('.vitre canvas'); await p.waitForTimeout(600);
const trois = await p.evaluate(() => !document.querySelector('.vues').hidden);
console.log(`hors ligne : accueil oui, mains 3D ${trois ? 'oui' : 'NON'}, erreurs ${err.length}`, err.slice(0, 4)); await b.close(); process.exit(err.length || !trois ? 1 : 0);
