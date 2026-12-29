// Le voyage : met en scène les lieux, déplace la caméra et les véhicules selon l'avancée (0 → 1) dans la page.
import {
  ACESFilmicToneMapping, BackSide, Color, DirectionalLight, Fog, HemisphereLight, InstancedMesh, IcosahedronGeometry,
  Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, PCFSoftShadowMap, PerspectiveCamera, PlaneGeometry, Quaternion,
  Raycaster, Scene, ShaderMaterial, SphereGeometry, Vector2, Vector3, WebGLRenderer,
} from 'three';
import { borner, creerHasard, doux, matiereFacade, trajectoire } from './outils.js';
import {
  creerAbidjan, creerAvion, creerDestination, creerEcrans, creerEtoiles, creerFusee, creerGbaka,
  creerNuages, creerParis, creerSerre, creerTaxi,
} from './lieux.js';

// Neuf étapes : l'étape i est atteinte à i / 8
const E = (i) => i / 8;

const camPos = trajectoire([
  [E(0), -21, 8.5, 35], [E(1), 7, 7.2, 10], [0.19, 52, 14, 14], [E(2), 104, 24, 13], [0.32, 168, 25, 24],
  [E(3), 188, 7, 27], [0.44, 232, 13, 18], [E(4), 259, 6, 15], [0.56, 298, 9, 18], [E(5), 322, 6.5, 24],
  [0.675, 338, 46, 24], [0.71, 344, 150, 34], [E(6), 352, 225, -1], [0.815, 392, 240, 24], [E(7), 433, 258, 29], [0.94, 482, 272, 26], [E(8), 497, 288, 12],
]);
const camVers = trajectoire([
  [E(0), -2, 10, -24], [E(1), 13, 7, -12], [0.19, 74, 17, -14], [E(2), 118, 23.5, -12], [0.32, 200, 15, -24],
  [E(3), 204, 17, -24], [0.44, 256, 4, -14], [E(4), 263, 4.5, -14], [0.56, 324, 9, -24], [E(5), 336, 9, -22],
  [0.675, 345, 50, -12], [0.71, 347, 160, -16], [E(6), 360, 218, -30], [0.815, 424, 250, -12], [E(7), 436, 258, -12], [0.94, 505, 283, -34], [E(8), 517, 291, -50],
]);

const avionPos = trajectoire([[0.13, 26, 3.4, -30], [0.17, 62, 9, -22], [E(2), 116, 23.5, -12], [0.31, 170, 27, -14], [E(3), 218, 27, -36], [0.44, 236, 6.5, -8], [E(4), 263, 1.95, -8], [0.57, 288, 1.95, -8]]);
const fuseePos = trajectoire([[0.63, 345, 1.4, -12], [0.655, 345, 14, -12], [0.68, 345.5, 58, -12], [0.715, 348, 172, -18], [E(6), 368.5, 219.5, -36], [0.8, 402, 243, -24], [E(7), 446, 266, -34], [0.93, 494, 276, -22], [1, 513, 299, -44]]);

// Ciel et lumière à chaque moment : le soleil se couche à Abidjan et se lève sur La Défense
const CIELS = [
  { t: 0, haut: '#41306b', milieu: '#e2683f', bas: '#ffc873', etoiles: 0, soleil: '#ffb066', force: 3.1, ambiance: 1.5, nuit: 0.35, disque: 1, brume: [60, 240] },
  { t: 0.125, haut: '#382a63', milieu: '#dc5f42', bas: '#ffbc6b', etoiles: 0.08, soleil: '#ffa35a', force: 2.9, ambiance: 1.4, nuit: 0.5, disque: 1, brume: [60, 230] },
  { t: 0.25, haut: '#1c1a49', milieu: '#7b4078', bas: '#f08f69', etoiles: 0.5, soleil: '#ff9d6b', force: 2.4, ambiance: 1.35, nuit: 0.9, disque: 0.5, brume: [44, 98] },
  { t: 0.375, haut: '#070b26', milieu: '#1e2b61', bas: '#56508f', etoiles: 0.95, soleil: '#a9b8ff', force: 1.3, ambiance: 1.15, nuit: 1.7, disque: 0, brume: [50, 190] },
  { t: 0.5, haut: '#101b42', milieu: '#46518f', bas: '#e39a86', etoiles: 0.4, soleil: '#ffc2a0', force: 1.9, ambiance: 1.35, nuit: 1.1, disque: 0, brume: [50, 190] },
  { t: 0.625, haut: '#2d4a8c', milieu: '#d99788', bas: '#ffdca3', etoiles: 0.05, soleil: '#ffdfb0', force: 3, ambiance: 1.6, nuit: 0.4, disque: 0, brume: [60, 220] },
  { t: 0.7, haut: '#050512', milieu: '#141538', bas: '#5a3a5e', etoiles: 1, soleil: '#fff0dc', force: 2.8, ambiance: 0.9, nuit: 1, disque: 0, brume: [200, 900] },
  { t: 0.75, haut: '#030309', milieu: '#0b0918', bas: '#1f1220', etoiles: 1, soleil: '#fff0dc', force: 3, ambiance: 0.85, nuit: 1.2, disque: 0, brume: [400, 1500] },
  { t: 1, haut: '#030309', milieu: '#0f0a18', bas: '#2a1716', etoiles: 1, soleil: '#ffe6c4', force: 3, ambiance: 0.9, nuit: 1.3, disque: 0, brume: [400, 1500] },
].map((c) => ({ ...c, haut: new Color(c.haut), milieu: new Color(c.milieu), bas: new Color(c.bas), soleil: new Color(c.soleil) }));

export const ECRANS = [
  { id: 'projet-factures', image: '/factures-liste.webp', pos: [430.4, 263.4, -13], rot: [0, 0.3, 0.02] },
  { id: 'projet-dscovoit', image: '/dscovoit-ecrans.webp', pos: [446, 263.8, -15], rot: [0, -0.06, -0.02] },
  { id: 'projet-ismoc', image: '/ismoc-accueil.webp', pos: [432.6, 252.6, -11], rot: [-0.06, 0.24, -0.02] },
  { id: 'projet-safeschool', image: '/S3.webp', pos: [448, 253, -13], rot: [-0.06, -0.1, 0.02] },
];

export function creerVoyage(canvas, { calme = false, leger = false, surProjet, surKlaxon } = {}) {
  const rendu = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  rendu.toneMapping = ACESFilmicToneMapping;
  rendu.toneMappingExposure = 1.05;
  rendu.shadowMap.enabled = !leger;
  rendu.shadowMap.type = PCFSoftShadowMap;

  const scene = new Scene();
  scene.fog = new Fog('#ffc873', 60, 240);
  const camera = new PerspectiveCamera(45, 1, 0.1, 900);
  const hasard = creerHasard(225); // +225, l'indicatif de la Côte d'Ivoire

  /* Ciel */
  const cielU = {
    haut: { value: new Color() }, milieu: { value: new Color() }, bas: { value: new Color() },
    dir: { value: new Vector3(0.3, 0.13, -1).normalize() }, disque: { value: 1 },
  };
  const ciel = new Mesh(new SphereGeometry(600, 32, 20), new ShaderMaterial({
    side: BackSide, depthWrite: false, fog: false, uniforms: cielU,
    vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform vec3 haut; uniform vec3 milieu; uniform vec3 bas; uniform vec3 dir; uniform float disque; varying vec3 vD;
      void main(){ vec3 d = normalize(vD); float h = d.y;
        vec3 c = mix(bas, milieu, smoothstep(-0.02, 0.2, h)); c = mix(c, haut, smoothstep(0.14, 0.62, h));
        float s = dot(d, dir);
        c = mix(c, vec3(1.0, 0.86, 0.56), disque * smoothstep(0.9938, 0.9946, s));
        c += disque * vec3(0.55, 0.24, 0.06) * pow(max(s, 0.0), 40.0);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,
  }));
  ciel.frustumCulled = false;
  ciel.renderOrder = -2;
  const etoiles = creerEtoiles(hasard);
  etoiles.renderOrder = -1;
  scene.add(ciel, etoiles);

  /* Lumières */
  const hemi = new HemisphereLight('#ffe3c7', '#6b4a3c', 1.4);
  const soleil = new DirectionalLight('#ffb066', 3);
  soleil.castShadow = !leger;
  soleil.shadow.mapSize.set(2048, 2048);
  Object.assign(soleil.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45, near: 1, far: 190 });
  soleil.shadow.bias = -0.0006;
  soleil.shadow.normalBias = 0.05;
  scene.add(hemi, soleil, soleil.target);

  /* Lieux */
  const facade = matiereFacade(hasard);
  const abidjan = creerAbidjan(hasard, facade);
  const nuages = creerNuages(hasard);
  const paris = creerParis(hasard, facade);
  const serre = creerSerre(hasard);
  const { groupe: murEcrans, ecrans } = creerEcrans(ECRANS);
  const destination = creerDestination(hasard, facade);
  scene.add(abidjan.groupe, nuages, paris.groupe, serre.groupe, murEcrans, destination);

  /* Lagune et océan : petites vagues */
  const eauGeo = new PlaneGeometry(330, 210, leger ? 54 : 86, leger ? 34 : 54);
  eauGeo.rotateX(-Math.PI / 2);
  const eau = new Mesh(eauGeo, new MeshStandardMaterial({ color: '#2f8296', flatShading: true, roughness: 0.28, metalness: 0.25 }));
  eau.position.set(7, -0.15, -48);
  eau.receiveShadow = true;
  scene.add(eau);
  const vagues = eauGeo.attributes.position;

  /* Véhicules */
  const taxi = creerTaxi();
  const taxi2 = creerTaxi();
  const gbaka = creerGbaka();
  const avion = creerAvion();
  const { groupe: fusee, flamme } = creerFusee();
  taxi2.rotation.y = Math.PI;
  scene.add(taxi, taxi2, gbaka, avion, fusee);

  /* Fumée du décollage */
  const N = 46;
  const fumee = new InstancedMesh(new IcosahedronGeometry(1, 1), new MeshStandardMaterial({ color: '#fff0e0', flatShading: true, roughness: 1 }), N);
  fumee.frustumCulled = false;
  scene.add(fumee);
  const bouffees = Array.from({ length: N }, () => ({ a: hasard() * 6.28, r: hasard(), h: hasard(), d: hasard() }));

  const souris = { x: 0, y: 0, cx: 0, cy: 0 };
  const rayon = new Raycaster();
  const point = new Vector2();
  const [P, V, A, B, D] = Array.from({ length: 5 }, () => new Vector3());
  const HAUT = new Vector3(0, 1, 0);
  const AVANT = new Vector3(1, 0, 0);
  const q = new Quaternion();
  const m = new Matrix4();
  const S = new Vector3();
  const pic = (centre, t) => Math.max(0, 1 - ((t - centre) / 0.06) ** 2) ** 2;
  let portrait = false;
  let avance = 0;
  let cible = 0;
  let temps = 0;
  let saut = 0;
  let actif = true;
  let image = 0;
  let avant = performance.now();

  function lumiere(t) {
    let i = 0;
    while (i < CIELS.length - 2 && t > CIELS[i + 1].t) i++;
    const a = CIELS[i];
    const b = CIELS[i + 1];
    const k = borner((t - a.t) / (b.t - a.t));
    const mel = (c) => a[c] + (b[c] - a[c]) * k;
    cielU.haut.value.lerpColors(a.haut, b.haut, k);
    cielU.milieu.value.lerpColors(a.milieu, b.milieu, k);
    cielU.bas.value.lerpColors(a.bas, b.bas, k);
    cielU.disque.value = mel('disque');
    scene.fog.color.lerpColors(cielU.bas.value, cielU.milieu.value, 0.35);
    scene.fog.near = a.brume[0] + (b.brume[0] - a.brume[0]) * k;
    scene.fog.far = a.brume[1] + (b.brume[1] - a.brume[1]) * k;
    etoiles.material.opacity = mel('etoiles');
    soleil.color.lerpColors(a.soleil, b.soleil, k);
    soleil.intensity = mel('force');
    hemi.intensity = mel('ambiance');
    hemi.color.copy(cielU.milieu.value).lerp(CREME, 0.55);
    facade.emissiveIntensity = mel('nuit');
    paris.eiffelMat.emissiveIntensity = doux(0.27, 0.36, t) * (1 - doux(0.5, 0.6, t)) * 0.95;
    paris.eclats.material.opacity = calme ? 0.5 * paris.eiffelMat.emissiveIntensity : paris.eiffelMat.emissiveIntensity * (0.45 + 0.55 * Math.abs(Math.sin(temps * 5)));
  }

  function dessiner(dt) {
    temps += calme ? 0 : dt;
    avance += (cible - avance) * (calme ? 1 : 1 - Math.exp(-dt * 5.5));
    if (Math.abs(cible - avance) < 0.00002) avance = cible;
    const t = avance;

    lumiere(t);

    // Caméra, avec un léger mouvement de la souris
    souris.cx += (souris.x - souris.cx) * 0.06;
    souris.cy += (souris.y - souris.cy) * 0.06;
    camPos(t, P);
    camVers(t, V);
    // Sur téléphone (écran étroit), on recule pour que la scène tienne en largeur
    if (portrait) P.sub(V).multiplyScalar(1 + 0.3 * pic(0.125, t) + 0.6 * pic(0.625, t) + 0.55 * pic(0.875, t)).add(V);
    D.copy(V).sub(P).normalize().cross(HAUT).normalize();
    P.addScaledVector(D, souris.cx * 1.3).addScaledVector(HAUT, -souris.cy * 0.7 + Math.sin(temps * 0.6) * 0.12);
    camera.position.copy(P);
    camera.lookAt(V);
    ciel.position.copy(P);
    etoiles.position.copy(P);

    // Le soleil suit la caméra pour garder des ombres nettes
    const espace = doux(0.66, 0.72, t);
    soleil.target.position.copy(V);
    soleil.position.copy(V).add(S.set(38 - espace * 70, 46, 46));

    // N'affiche que les lieux proches
    abidjan.groupe.visible = t < 0.3;
    eau.visible = t < 0.42;
    nuages.visible = t > 0.09 && t < 0.42;
    paris.groupe.visible = t > 0.235 && t < 0.72;
    serre.groupe.visible = t > 0.66 && t < 0.9;
    murEcrans.visible = t > 0.76;
    destination.visible = t > 0.8;

    if (eau.visible && !calme) {
      for (let i = 0; i < vagues.count; i++) {
        const x = vagues.getX(i);
        const z = vagues.getZ(i);
        vagues.setY(i, Math.sin(x * 0.35 + temps * 1.1) * 0.13 + Math.cos(z * 0.5 + temps * 0.8 + x * 0.12) * 0.13);
      }
      vagues.needsUpdate = true;
    }

    // Abidjan : le taxi avance avec la page, les autres roulent tout seuls
    saut = Math.max(0, saut - dt * 1.8);
    const bond = Math.sin(saut * Math.PI) * 1.5;
    taxi.position.set(-14 + doux(0, 0.25, t) * 60, 4.36 + bond, -6.4);
    taxi.rotation.z = bond * 0.09;
    gbaka.position.set(((temps * 5 + 30) % 118) - 74, 4.36, -6.4);
    if (Math.abs(gbaka.position.x - taxi.position.x) < 9) gbaka.position.z = -7.9;
    taxi2.position.set(46 - ((temps * 7) % 120), 4.36, -9.9);
    abidjan.pirogues.forEach((p, i) => {
      p.position.y = 0.02 + Math.sin(temps * 1.1 + i) * 0.12;
      p.rotation.z = Math.sin(temps * 0.9 + i * 2) * 0.04;
    });
    const enVille = t < 0.3;
    taxi.visible = taxi2.visible = gbaka.visible = enVille;

    // L'avion, tourné vers sa direction
    avion.visible = t > 0.12 && t < 0.62;
    if (avion.visible) {
      avionPos(t, A);
      avionPos(t + 0.006, B);
      D.copy(B).sub(A);
      avion.position.copy(A);
      if (D.lengthSq() > 0.0001 && t < 0.485) avion.quaternion.setFromUnitVectors(AVANT, D.normalize());
      else avion.quaternion.slerp(q.identity(), 0.2);
      const vol = doux(0.15, 0.2, t) * (1 - doux(0.4, 0.44, t));
      avion.position.y += Math.sin(temps * 1.3) * 0.25 * vol;
      avion.rotateX(Math.sin(temps * 0.8) * 0.06 * vol);
    }

    // La fusée : décollage, visite de la serre, puis cap sur votre équipe
    fusee.visible = t > 0.46;
    fuseePos(t, A);
    fuseePos(t + 0.004, B);
    D.copy(B).sub(A);
    fusee.position.copy(A);
    const lance = t > 0.631 && t < 0.998;
    q.identity();
    if (lance && D.lengthSq() > 0.0001) q.setFromUnitVectors(HAUT, D.normalize());
    if (t >= 0.998) q.setFromAxisAngle(S.set(0, 0, 1), -0.75);
    fusee.quaternion.slerp(q, calme ? 1 : 0.14);
    flamme.visible = t > 0.629;
    flamme.scale.set(1, (0.85 + Math.sin(temps * 38) * 0.12 + Math.sin(temps * 23) * 0.1) * (0.4 + 0.6 * doux(0.629, 0.65, t)), 1);

    const depart = doux(0.63, 0.69, t);
    fumee.visible = depart > 0.001 && t < 0.72;
    if (fumee.visible) {
      bouffees.forEach((b, i) => {
        const e = depart * (0.6 + b.d * 0.6);
        S.setScalar(0.3 + e * (2.4 + b.r * 2.6));
        A.set(345 + Math.cos(b.a) * e * (4 + b.r * 13), 0.8 + b.h * e * 7, -12 + Math.sin(b.a) * e * (4 + b.r * 11));
        fumee.setMatrixAt(i, m.compose(A, q.identity(), S));
      });
      fumee.instanceMatrix.needsUpdate = true;
    }

    // Espace
    serre.voyants.forEach((v, i) => { v.visible = calme || Math.sin(temps * 3 + i * 1.7) > -0.3; });
    ecrans.forEach(({ groupe }, i) => { groupe.position.y = groupe.userData.base + Math.sin(temps * 0.7 + i * 1.4) * 0.25; });
    destination.rotation.y = -0.35 + Math.sin(temps * 0.15) * 0.12;

    rendu.render(scene, camera);
  }

  function boucle(maintenant) {
    if (!actif) return;
    const dt = Math.min(0.05, (maintenant - avant) / 1000);
    avant = maintenant;
    dessiner(dt);
    image = requestAnimationFrame(boucle);
  }

  function tailler() {
    const l = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!l || !h) return;
    rendu.setPixelRatio(Math.min(window.devicePixelRatio || 1, leger ? 1.5 : 1.75));
    rendu.setSize(l, h, false);
    camera.aspect = l / h;
    portrait = camera.aspect < 0.85;
    camera.fov = portrait ? 66 : camera.aspect < 1.3 ? 54 : 45;
    // Décale le sujet pour laisser la place au texte : à droite sur ordinateur, en haut sur téléphone
    if (portrait) camera.setViewOffset(l, h, 0, h * 0.15, l, h);
    else camera.setViewOffset(l, h, -l * 0.13, 0, l, h);
    camera.updateProjectionMatrix();
    if (!actif) dessiner(0);
  }

  function viser(e) {
    const r = canvas.getBoundingClientRect();
    point.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    rayon.setFromCamera(point, camera);
    if (murEcrans.visible && avance > 0.82 && avance < 0.93) {
      const touche = rayon.intersectObjects(ecrans.map((x) => x.dalle))[0];
      if (touche) return { projet: touche.object.userData.projet };
    }
    if (taxi.visible && avance < 0.2 && rayon.intersectObjects([taxi, taxi2, gbaka], true).length) return { klaxon: true };
    return null;
  }
  const bouger = (e) => {
    if (e.pointerType === 'mouse' && !calme) {
      souris.x = (e.clientX / window.innerWidth) * 2 - 1;
      souris.y = (e.clientY / window.innerHeight) * 2 - 1;
    }
    canvas.style.cursor = viser(e) ? 'pointer' : '';
  };
  const cliquer = (e) => {
    const c = viser(e);
    if (c?.projet) surProjet?.(c.projet);
    if (c?.klaxon) { saut = 1; surKlaxon?.(); }
  };
  canvas.addEventListener('pointermove', bouger);
  canvas.addEventListener('click', cliquer);
  const observateur = new ResizeObserver(tailler);
  observateur.observe(canvas);
  tailler();
  image = requestAnimationFrame(boucle);

  return {
    allerA(t) { cible = borner(t); },
    // Utile pour revenir d'un lien direct sans retraverser tout le voyage
    placer(t) { cible = avance = borner(t); },
    activer(oui) {
      if (oui === actif) return;
      actif = oui;
      if (oui) { avant = performance.now(); image = requestAnimationFrame(boucle); } else cancelAnimationFrame(image);
    },
    detruire() {
      actif = false;
      cancelAnimationFrame(image);
      observateur.disconnect();
      canvas.removeEventListener('pointermove', bouger);
      canvas.removeEventListener('click', cliquer);
      scene.traverse((o) => {
        o.geometry?.dispose();
        [].concat(o.material || []).forEach((x) => { x.map?.dispose(); x.emissiveMap?.dispose(); x.dispose(); });
      });
      rendu.dispose();
    },
  };
}

const CREME = new Color('#ffe9d0');
