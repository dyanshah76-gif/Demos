// Le clavier et les deux mains en 3D. Les mouvements viennent des fichiers GLB préparés dans Blender (outils/mains.py).
import {
  AnimationMixer, BufferAttribute, BoxGeometry, CanvasTexture, Color, ConeGeometry, DirectionalLight, Group, HemisphereLight, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, PCFSoftShadowMap, PerspectiveCamera, PlaneGeometry, QuadraticBezierCurve3, Scene, SkinnedMesh, SRGBColorSpace, TubeGeometry, Vector3, WebGLRenderer
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { TOUCHES, PAR_CAR, PAR_CODE, DOIGTS, MAISON, PAS, TEMPS, cible, doigtDe, estMaison, nomTouche } from './clavier.js';

const M = PAS / 1000, lisse = x => x * x * (3 - 2 * x), IMG = 30;
const VUES = { // longue focale et vue presque verticale : chaque doigt se voit sur sa vraie touche
  joueur: { p: [0.04, 7.6, 1.75], r: [0.04, 0, 0.16] },
  dessus: { p: [0.04, 7.8, 0.17], r: [0.04, 0, 0.16] },
  cote: { p: [3.7, 1.35, 1.5], r: [0, 0.14, 0.05] }
};
export const nomClip = c => (c === ' ' ? 'espace' : c);
export const course = t => { // enfoncement de la touche, de 0 à 1
  const [, b, c, d] = TEMPS;
  return t <= b ? 0 : t < c ? lisse((t - b) / (c - b)) : t < d ? 1 - lisse((t - c) / (d - c)) : 0;
};

export async function creerMains3D(hote, { reduit = false } = {}) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'Deux mains posées sur un clavier AZERTY');
  const rendu = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  rendu.shadowMap.enabled = true; rendu.shadowMap.type = PCFSoftShadowMap;
  hote.append(canvas);
  const etiq = document.createElement('div'); etiq.className = 'etiq'; etiq.hidden = true; hote.append(etiq);

  const scene = new Scene(), cam = new PerspectiveCamera(12.5, 2, 0.1, 30), racine = new Group();
  racine.scale.setScalar(10); scene.add(racine);
  scene.add(new HemisphereLight('#dff6ef', '#10262b', 1.25));
  const soleil = new DirectionalLight('#ffe9c4', 2.6); soleil.position.set(-1.4, 3.6, 0.6); soleil.castShadow = true;
  soleil.shadow.mapSize.set(1024, 1024); soleil.shadow.bias = -0.0006; soleil.shadow.normalBias = 0.01;
  Object.assign(soleil.shadow.camera, { left: -2, right: 2, top: 1.6, bottom: -1.6, near: 1, far: 7 }); scene.add(soleil);

  // --- clavier
  const plateau = new Mesh(new RoundedBoxGeometry(15.6 * M, 0.006, 6.35 * M, 3, 0.003), new MeshStandardMaterial({ color: '#0f2a30', roughness: 0.8 }));
  plateau.position.set(0.75 * M, -0.0052, -0.42 * M); plateau.receiveShadow = true; racine.add(plateau);
  const formes = {}, touches = {};
  for (const t of TOUCHES) {
    const w = (t.l - 0.11) * M, h = (t.h - 0.11) * M, k = w.toFixed(4) + h.toFixed(4);
    formes[k] ??= new RoundedBoxGeometry(w, 0.003, h, 2, 0.0013);
    const mat = new MeshStandardMaterial({ color: '#1d434b', roughness: 0.6 }), m = new Mesh(formes[k], mat);
    m.position.set(t.x * M, -0.0015, -t.y * M); m.receiveShadow = true;
    const cv = document.createElement('canvas'); cv.width = Math.min(512, Math.round(128 * t.l)); cv.height = Math.round(128 * t.h);
    const tex = new CanvasTexture(cv); tex.colorSpace = SRGBColorSpace; tex.anisotropy = 4;
    const eti = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false }));
    eti.rotation.x = -Math.PI / 2; eti.position.y = 0.00156; m.add(eti);
    if (t.code === 'KeyF' || t.code === 'KeyJ') {
      const b = new Mesh(new BoxGeometry(0.0042, 0.0007, 0.0009), new MeshStandardMaterial({ color: '#f3ead7' }));
      b.position.set(0, 0.0017, 0.0056); m.add(b);
    }
    racine.add(m); touches[t.code] = { t, m, mat, cv, tex, etat: '' };
  }
  let connues = new Set(), active = null, erreur = null;
  function peins(k) {
    const { t, cv, tex, mat } = k, on = active && PAR_CAR[active] === t, non = erreur === t.code, sait = t.n && connues.has(t.n);
    const etat = `${on}${non}${sait}`; if (k.etat === etat) return; k.etat = etat;
    const x = cv.getContext('2d'), grand = /^[A-ZÙ]$/.test(t.nom);
    x.clearRect(0, 0, cv.width, cv.height);
    x.fillStyle = on || non ? '#08191d' : sait ? '#fff6dc' : '#a9c6c6';
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `700 ${grand ? 66 : t.nom.length > 5 ? 30 : t.nom.length > 1 ? 32 : 46}px "Atkinson Hyperlegible Next", sans-serif`;
    if (t.maj && !grand) { x.font = '700 40px "Atkinson Hyperlegible Next", sans-serif'; x.fillText(t.maj, cv.width * 0.34, 36); x.fillText(t.n, cv.width * 0.34, 92); } else x.fillText(t.nom, cv.width / 2, cv.height * (grand ? 0.46 : 0.52));
    if (non) { x.lineWidth = 9; x.strokeStyle = '#08191d'; x.strokeRect(12, 12, cv.width - 24, cv.height - 24); }
    tex.needsUpdate = true;
    mat.color.set(on ? DOIGTS[t.doigt].coul : non ? '#ff7a59' : sait ? '#23666b' : '#12343b');
    mat.emissive.set(on ? DOIGTS[t.doigt].coul : '#000'); mat.emissiveIntensity = on ? 0.45 : 0;
  }
  const peinsTout = () => { for (const k of Object.values(touches)) peins(k); demande(); };

  // --- mains
  const mains = {}, chargeur = new GLTFLoader();
  await Promise.all(['gauche', 'droite'].map(async nom => {
    const g = await chargeur.loadAsync(`./mains/${nom}.glb`), o = g.scene; let peau;
    o.traverse(n => { if (n.isSkinnedMesh) peau = n; });
    const geo = peau.geometry, n = geo.attributes.position.count;
    geo.setAttribute('actif', new BufferAttribute(new Float32Array(n), 1));
    const mat = new MeshStandardMaterial({ color: '#ffe0c2', roughness: 0.55, transparent: true, opacity: 0.56, emissive: '#6b5a48', emissiveIntensity: 0.55 });
    mat.userData.teinte = { value: new Color('#fff') };
    mat.onBeforeCompile = s => {
      s.uniforms.uTeinte = mat.userData.teinte;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float actif; varying float vActif;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvActif = actif;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vActif; uniform vec3 uTeinte;')
        .replace('#include <opaque_fragment>', `float bord = pow(1. - abs(dot(normalize(vViewPosition), normal)), 2.2);
          outgoingLight = mix(outgoingLight, uTeinte * (0.42 + 0.58 * dot(outgoingLight, vec3(.33))), vActif * .85) + bord * mix(vec3(.55,.5,.42), uTeinte, vActif) * .5;
          diffuseColor.a = mix(diffuseColor.a * .82 + bord * .3, .92, vActif);
          #include <opaque_fragment>`);
    };
    peau.material = mat; peau.castShadow = true; peau.frustumCulled = false; peau.renderOrder = 3;
    const avant = new SkinnedMesh(geo, new MeshBasicMaterial({ colorWrite: false }));
    avant.bind(peau.skeleton, peau.bindMatrix); avant.frustumCulled = false; avant.renderOrder = 2; peau.parent.add(avant);
    racine.add(o);
    const mix = new AnimationMixer(o), clips = Object.fromEntries(g.animations.map(a => [a.name, a])), act = {};
    for (const [k, c] of Object.entries(clips)) { act[k] = mix.clipAction(c); act[k].play(); act[k].paused = true; act[k].setEffectiveWeight(k === 'repos' ? 1 : 0); }
    mix.update(0);
    mains[nom] = { o, peau, geo, mat, mix, act, noms: peau.skeleton.bones.map(b => b.name) };
  }));

  let doigtActif = null;
  function allume(d) {
    if (d === doigtActif) return; doigtActif = d;
    for (const [nom, m] of Object.entries(mains)) {
      const a = m.geo.attributes.actif, si = m.geo.attributes.skinIndex, sw = m.geo.attributes.skinWeight, on = d && DOIGTS[d].main === nom;
      if (on) m.mat.userData.teinte.value.set(DOIGTS[d].coul);
      for (let i = 0; i < a.count; i++) {
        let p = 0;
        if (on) for (let j = 0; j < 4; j++) { const b = m.noms[si.getComponent(i, j)] || ''; if (b.startsWith(DOIGTS[d].os) && !b.includes('metacarpal')) p += sw.getComponent(i, j); }
        a.setX(i, p);
      }
      a.needsUpdate = true;
    }
  }

  // --- flèche du trajet
  let fleche = null;
  function trace(car) {
    if (fleche) { racine.remove(fleche); fleche.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); }); fleche = null; }
    if (!car) return;
    const d = doigtDe(car), b = cible(car), a = estMaison(car) ? null : cible(MAISON[d]);
    const v = (p, h) => new Vector3(p.x * M, h, -p.y * M);
    const de = a ? v(a, 0.004) : v(b, 0.03), vers = v(b, 0.003), haut = de.clone().lerp(vers, 0.5); haut.y = a ? 0.026 : 0.016;
    const c = new QuadraticBezierCurve3(de, haut, vers), mat = new MeshBasicMaterial({ color: '#fff6dc', depthTest: false, transparent: true });
    fleche = new Group();
    const tige = new Mesh(new TubeGeometry(c, 20, 0.0009, 8), mat), pointe = new Mesh(new ConeGeometry(0.0029, 0.0065, 14), mat);
    pointe.position.copy(vers); pointe.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), c.getTangent(1).normalize());
    fleche.add(tige, pointe); fleche.traverse(o => (o.renderOrder = 9)); racine.add(fleche);
  }

  // --- boucle : on ne dessine que si quelque chose bouge
  let jeu = null, vue = 'joueur', raf = 0, avant = 0, fini = false;
  const oeil = new Vector3(...VUES.joueur.p), regard = new Vector3(...VUES.joueur.r), voulu = { p: oeil.clone(), r: regard.clone() };
  function cadre() {
    const v = VUES[vue], d = active && DOIGTS[doigtDe(active)].main === 'gauche' ? -1 : 1, large = cam.aspect < 2 ? 2 / cam.aspect : 1;
    voulu.p.set(...v.p); voulu.r.set(...v.r);
    const c = active ? cible(active) : { x: 0, y: 0 }, dehors = active && /[AN]/.test(doigtDe(active)[0]) ? 1 : -1;
    for (const [nom, m] of Object.entries(mains)) { m.o.visible = vue !== 'cote' || !active || DOIGTS[doigtDe(active)].main === nom; m.mat.opacity = vue === 'cote' ? 0.34 : 0.56; }
    if (vue === 'cote') { voulu.r.x = c.x * M * 10; voulu.r.z -= c.y * M * 10; voulu.p.x = voulu.r.x + voulu.p.x * d * dehors; } else voulu.p.sub(voulu.r).multiplyScalar(large).add(voulu.r);
    if (reduit) { oeil.copy(voulu.p); regard.copy(voulu.r); }
    demande();
  }
  const pt = new Vector3();
  function placeEtiq() {
    if (!active || !hote.clientWidth) { etiq.hidden = true; return; }
    const c = cible(active), d = doigtDe(active);
    pt.set(c.x * M, 0.004, -(c.y + 0.75) * M).multiplyScalar(10).project(cam);
    etiq.hidden = false; etiq.textContent = `${nomTouche(active)}  ${DOIGTS[d].signe} ${DOIGTS[d].nom}`; etiq.style.background = DOIGTS[d].coul;
    etiq.style.left = Math.max(90, Math.min(hote.clientWidth - 90, (pt.x + 1) / 2 * hote.clientWidth)) + 'px';
    etiq.style.top = Math.max(18, (1 - pt.y) / 2 * hote.clientHeight) + 'px';
  }
  function tic(t) {
    raf = 0; if (fini) return;
    const dt = Math.min(0.05, (t - avant) / 1000 || 0.016); avant = t; let encore = false;
    if (jeu) {
      jeu.t = Math.min(TEMPS[4], jeu.t + dt * IMG * jeu.v); jeu.w = Math.min(1, jeu.w + dt / 0.07);
      const m = jeu.m; m.act.repos.setEffectiveWeight(1 - jeu.w); jeu.a.setEffectiveWeight(jeu.w); jeu.a.time = jeu.t / IMG; m.mix.update(0);
      jeu.k.m.position.y = -0.0015 - 0.0016 * course(jeu.t);
      encore = true;
      if (jeu.t >= TEMPS[4]) { const j = jeu; arrete(); j.ok(true); }
    }
    if (oeil.distanceTo(voulu.p) > 0.002 || regard.distanceTo(voulu.r) > 0.002) { const f = 1 - Math.exp(-dt * 6); oeil.lerp(voulu.p, f); regard.lerp(voulu.r, f); encore = true; }
    cam.position.copy(oeil); cam.lookAt(regard); cam.updateMatrixWorld();
    rendu.render(scene, cam); placeEtiq();
    if (encore || jeu) demande();
  }
  function demande() { if (!raf && !fini) { raf = requestAnimationFrame(tic); } }
  function arrete() {
    if (!jeu) return;
    const { m, a, k } = jeu; a.setEffectiveWeight(0); m.act.repos.setEffectiveWeight(1); m.mix.update(0); k.m.position.y = -0.0015; jeu = null;
  }
  const taille = () => {
    const w = hote.clientWidth, h = hote.clientHeight; if (!w || !h) return;
    rendu.setPixelRatio(Math.min(1.5, devicePixelRatio || 1)); rendu.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); cadre();
  };
  const obs = new ResizeObserver(taille); obs.observe(hote); taille(); peinsTout();
  oeil.copy(voulu.p); regard.copy(voulu.r);

  return {
    mode: '3d',
    montre(car, { chemin = false } = {}) { active = car || null; erreur = null; allume(car ? doigtDe(car) : null); trace(chemin ? car : null); cadre(); peinsTout(); },
    joue(car, { vitesse = 1, depuis = 0 } = {}) {
      if (jeu) { const j = jeu; arrete(); j.ok(false); }
      const d = doigtDe(car), m = mains[DOIGTS[d].main]; allume(d);
      return new Promise(ok => { jeu = { m, a: m.act[nomClip(car)], k: touches[PAR_CAR[car].code], t: depuis, v: vitesse, w: depuis ? 0 : 1, ok }; avant = performance.now(); demande(); });
    },
    faute(code) { erreur = PAR_CODE[code] ? code : null; peinsTout(); },
    connues(l) { connues = new Set(l); peinsTout(); },
    vue(v) { vue = v; cadre(); },
    detruit() { fini = true; cancelAnimationFrame(raf); if (jeu) { jeu.ok(false); jeu = null; } obs.disconnect(); rendu.dispose(); rendu.forceContextLoss(); canvas.remove(); etiq.remove(); },
    // Contrôle : où est la peau du doigt au moment de l'appui, et de combien les autres doigts bougent.
    mesure(car) {
      const d = doigtDe(car), m = mains[DOIGTS[d].main], a = m.act[nomClip(car)], v = new Vector3(), pos = im => {
        m.act.repos.setEffectiveWeight(0); a.setEffectiveWeight(1); a.time = im / IMG; m.mix.update(0); scene.updateMatrixWorld(true); m.peau.skeleton.update();
        const bas = {}; for (let i = 0; i < m.geo.attributes.position.count; i++) {
          m.peau.getVertexPosition(i, v); v.applyMatrix4(m.peau.matrixWorld).multiplyScalar(100);
          const w = [0, 1, 2, 3].reduce((x, y) => (m.geo.attributes.skinWeight.getComponent(i, y) > m.geo.attributes.skinWeight.getComponent(i, x) ? y : x), 0), n = m.noms[m.geo.attributes.skinIndex.getComponent(i, w)]; if (!n.includes('distal')) continue; const os = n.split('-')[0];
          if (!bas[os] || v.y < bas[os].y) bas[os] = v.clone();
        } return bas; };
      const h = pos(0), p = pos(TEMPS[2]), c = cible(car), os = DOIGTS[d].os.split('-')[0], q = p[os];
      a.setEffectiveWeight(0); m.act.repos.setEffectiveWeight(1); m.mix.update(0); demande();
      return { car, doigt: DOIGTS[d].nom, ecart: Math.hypot(q.x - c.x * PAS, q.z + c.y * PAS), hauteur: q.y, autres: Math.max(...Object.keys(p).filter(k => k !== os).map(k => p[k].distanceTo(h[k]))) };
    },
    fige(car, im) { this.montre(car, { chemin: true }); if (jeu) arrete(); const m = mains[DOIGTS[doigtDe(car)].main], a = m.act[nomClip(car)]; m.act.repos.setEffectiveWeight(0); a.setEffectiveWeight(1); a.time = im / IMG; m.mix.update(0); oeil.copy(voulu.p); regard.copy(voulu.r); cam.position.copy(oeil); cam.lookAt(regard); cam.updateMatrixWorld(); rendu.render(scene, cam); placeEtiq(); const i = canvas.toDataURL('image/png'); a.setEffectiveWeight(0); m.act.repos.setEffectiveWeight(1); m.mix.update(0); return i; }
  };
}
