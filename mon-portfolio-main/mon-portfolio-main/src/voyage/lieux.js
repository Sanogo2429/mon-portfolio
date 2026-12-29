// Les lieux du voyage : Abidjan, Paris, Roissy, La Défense et l'espace. Tout est dessiné en code, sans modèle externe.
import {
  AdditiveBlending, BackSide, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CapsuleGeometry,
  CircleGeometry, Color, ConeGeometry, CylinderGeometry, DoubleSide, Group, IcosahedronGeometry, LatheGeometry,
  Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, Points, PointsMaterial, RingGeometry,
  SphereGeometry, SRGBColorSpace, TextureLoader, TorusGeometry, Vector2, Vector3,
} from 'three';
import { Lot, matiere } from './outils.js';

const ORANGE = '#f77f00';
const VERT = '#009e60';
const CREME = '#fff3dc';

function panneau(texte, l, h, fond, encre) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = Math.round((256 * h) / l);
  const x = c.getContext('2d');
  x.fillStyle = fond;
  x.fillRect(0, 0, c.width, c.height);
  x.fillStyle = encre;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.font = `900 ${Math.min(c.height * 0.72, (256 / texte.length) * 1.45)}px system-ui, sans-serif`;
  x.fillText(texte, c.width / 2, c.height * 0.54);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return new Mesh(new PlaneGeometry(l, h), new MeshBasicMaterial({ map: t }));
}

function palmier(lot, x, y, z, h, hasard) {
  let px = x;
  let py = y;
  const pente = (hasard() - 0.5) * 0.35;
  for (let i = 0; i < 5; i++) {
    const nx = px + pente * (i + 1) * 0.35;
    const ny = py + h / 5;
    lot.poutre([px, py, z], [nx, ny + 0.05, z], 0.34 - i * 0.035, i % 2 ? '#7a5334' : '#8b6240');
    px = nx;
    py = ny;
  }
  const palmes = 9;
  for (let i = 0; i < palmes; i++) {
    const a = (i / palmes) * Math.PI * 2 + hasard();
    const vert = i % 3 === 0 ? '#3f8f3a' : i % 3 === 1 ? '#2f7a36' : '#57a245';
    const m = [px + Math.cos(a) * 1.35, py + 0.45, z + Math.sin(a) * 1.35];
    const f = [px + Math.cos(a) * 2.75, py - 0.65 - hasard() * 0.4, z + Math.sin(a) * 2.75];
    lot.poutre([px, py, z], m, 0.3, vert);
    lot.poutre(m, f, 0.2, vert);
  }
  lot.boule(0.2, 0, '#6b4322', [px + 0.25, py - 0.2, z + 0.1]).boule(0.2, 0, '#7a4d28', [px - 0.15, py - 0.2, z - 0.2]);
}

/* ───────────── Véhicules ───────────── */
export function creerTaxi() {
  const g = new Group();
  const l = new Lot();
  const rouge = '#f04e12';
  l.boite(3.6, 0.7, 1.6, rouge, [0, 0.75, 0]);
  l.cylindre(1.05, 1.5, 0.75, 4, '#26303f', [-0.1, 1.45, 0], [0, Math.PI / 4, 0], [1.05, 1, 0.74]);
  l.boite(1.7, 0.1, 1.15, rouge, [-0.1, 1.84, 0]);
  l.boite(0.08, 0.2, 1.3, '#ffe9a8', [1.81, 0.82, 0]);
  l.boite(0.08, 0.2, 1.3, '#8c1010', [-1.81, 0.82, 0]);
  l.boite(3.7, 0.12, 1.64, '#2a2320', [0, 0.45, 0]);
  [[1.15, 0.8], [1.15, -0.8], [-1.15, 0.8], [-1.15, -0.8]].forEach(([x, z]) => {
    l.cylindre(0.4, 0.4, 0.26, 12, '#161616', [x, 0.4, z], [Math.PI / 2, 0, 0]);
    l.cylindre(0.2, 0.2, 0.3, 8, '#cfcfcf', [x, 0.4, z], [Math.PI / 2, 0, 0]);
  });
  g.add(l.fabriquer(matiere({ roughness: 0.45 })));
  [0.21, -0.21].forEach((z, i) => {
    const p = panneau('TAXI', 0.95, 0.36, '#ffd23f', '#1c1412');
    p.position.set(-0.1, 2.08, z);
    if (i) p.rotation.y = Math.PI;
    g.add(p);
  });
  return g;
}

export function creerGbaka() {
  const g = new Group();
  const l = new Lot();
  l.boite(5, 1.7, 1.9, '#f6efe2', [0, 1.45, 0]);
  l.boite(5.04, 0.35, 1.94, ORANGE, [0, 1.05, 0]);
  l.boite(5.04, 0.16, 1.94, VERT, [0, 0.76, 0]);
  for (let i = 0; i < 4; i++) l.boite(0.85, 0.6, 1.95, '#26303f', [-1.75 + i * 1.08, 1.8, 0]);
  l.boite(0.1, 0.75, 1.6, '#26303f', [2.48, 1.75, 0]);
  l.boite(2.4, 0.4, 1.3, '#b3541e', [-0.6, 2.5, 0]).boite(1, 0.55, 1, '#2d6cdf', [0.3, 2.9, 0.1]).boite(0.9, 0.5, 0.9, '#e8b93a', [-1, 2.85, 0]);
  [[1.6, 0.9], [1.6, -0.9], [-1.6, 0.9], [-1.6, -0.9]].forEach(([x, z]) =>
    l.cylindre(0.46, 0.46, 0.28, 12, '#161616', [x, 0.46, z], [Math.PI / 2, 0, 0]));
  g.add(l.fabriquer(matiere({ roughness: 0.5 })));
  return g;
}

export function creerAvion() {
  const g = new Group();
  const l = new Lot();
  // L'avion pointe vers +X
  l.ajouter(new CapsuleGeometry(1.05, 8.4, 6, 14), CREME, [0, 0, 0], [0, 0, Math.PI / 2]);
  l.cylindre(1.07, 1.07, 0.9, 14, ORANGE, [-2.4, 0, 0], [0, 0, Math.PI / 2]);
  l.cylindre(1.07, 1.07, 0.9, 14, '#ffffff', [-3.3, 0, 0], [0, 0, Math.PI / 2]);
  l.cylindre(1.04, 1.07, 0.9, 14, VERT, [-4.2, 0, 0], [0, 0, Math.PI / 2]);
  l.boite(0.5, 0.42, 1.25, '#22304a', [4.55, 0.5, 0]);
  for (let i = 0; i < 9; i++) l.boite(0.3, 0.32, 2.12, '#22304a', [3.2 - i * 0.62, 0.32, 0]);
  [1, -1].forEach((s) => {
    l.boite(2.1, 0.18, 6.6, '#e9ddc6', [-0.5, -0.25, s * 3.9], [0, s * 0.42, 0]);
    l.cylindre(0.42, 0.36, 1.6, 12, ORANGE, [0.2, -0.75, s * 3], [0, 0, Math.PI / 2]);
    l.boite(1.1, 0.12, 2.3, '#e9ddc6', [-5, 0.3, s * 1.4], [0, s * 0.4, 0]);
  });
  l.boite(1.5, 2.6, 0.2, ORANGE, [-5, 1.55, 0], [0, 0, 0.5]);
  g.add(l.fabriquer(matiere({ roughness: 0.45 })));
  return g;
}

export function creerFusee() {
  const g = new Group();
  const l = new Lot();
  const profil = [[0, 6.4], [0.5, 5.6], [0.95, 4.4], [1.2, 3], [1.25, 1.4], [1.1, 0.2], [0.8, 0]].map(([r, y]) => new Vector2(r, y)).reverse();
  l.ajouter(new LatheGeometry(profil, 16), CREME);
  l.cylindre(0.98, 1.21, 1.35, 16, ORANGE, [0, 3.72, 0], [0, 0, 0], [1.02, 1, 1.02]);
  l.cylindre(1.29, 1.27, 0.4, 16, VERT, [0, 1.25, 0]);
  l.cylindre(0.55, 0.75, 0.5, 12, '#3b3230', [0, -0.2, 0]);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    l.boite(1.5, 1.7, 0.16, ORANGE, [Math.cos(a) * 1.55, 0.35, -Math.sin(a) * 1.55], [0, a, -0.5]);
  }
  l.ajouter(new TorusGeometry(0.48, 0.12, 8, 18), '#3b3230', [0, 2.5, 1.2]);
  l.ajouter(new CircleGeometry(0.46, 18), '#8fd3ff', [0, 2.5, 1.25]);
  g.add(l.fabriquer(matiere({ roughness: 0.4, side: DoubleSide })));
  const flamme = new Group();
  const f = (r, h, c, o) => {
    const m = new Mesh(new ConeGeometry(r, h, 12, 1, true), new MeshBasicMaterial({ color: c, transparent: true, opacity: o, blending: AdditiveBlending, depthWrite: false }));
    m.rotation.x = Math.PI;
    m.position.y = -h / 2 - 0.3;
    return m;
  };
  flamme.add(f(0.75, 4.6, '#ff6a00', 0.75), f(0.42, 3, '#ffe08a', 0.95));
  flamme.visible = false;
  g.add(flamme);
  return { groupe: g, flamme };
}

/* ───────────── Abidjan ───────────── */
export function creerAbidjan(hasard, facade) {
  const g = new Group();
  const l = new Lot();
  const v = new Lot({ garderUv: true });

  // Le Plateau, posé sur la lagune
  l.boite(100, 2, 44, '#8a5a3c', [-4, 0, -48]);
  l.boite(100.4, 0.5, 44.4, '#4d7a3a', [-4, 1.1, -48]);
  const teintes = ['#f2dcc0', '#e6c39c', '#d9a77c', '#f6ead6', '#cfd6dd', '#e8b48a'];
  for (let i = 0; i < 46; i++) {
    const x = -50 + hasard() * 92;
    const z = -66 + hasard() * 34;
    const centre = 1 - Math.min(1, Math.abs(x + 2) / 48);
    const h = 4 + hasard() * 6 + centre * 15 * hasard();
    if (Math.abs(x - 17) < 7 && z > -48) continue;
    if (Math.abs(x + 17) < 7 && z > -48) continue;
    v.immeuble(3 + hasard() * 2.6, h, 3 + hasard() * 2.6, teintes[i % 6], [x, 1.2 + h / 2, z], { pas: 0.95, decalage: hasard() });
  }
  // Les tours de la cité administrative
  [[-6, 21], [-0.5, 25], [5, 19]].forEach(([x, h], i) => {
    v.immeuble(4, h, 4, i === 1 ? '#f4e3cc' : '#d98f5c', [x, 1.2 + h / 2, -42 - i * 2], { pas: 0.8, decalage: i * 0.3 });
    l.boite(4.3, 0.5, 4.3, '#7a4228', [x, 1.4 + h, -42 - i * 2]);
  });
  // La Pyramide : étages qui rétrécissent
  for (let i = 0; i < 11; i++) {
    v.immeuble(11 - i * 0.92, 1, 6.4 - i * 0.42, i % 2 ? '#c9b49a' : '#e2cfb4', [17, 1.7 + i * 1.12, -36], { pas: 0.7, decalage: i * 0.13 });
    l.boite(11.4 - i * 0.92, 0.16, 6.8 - i * 0.42, '#7d6550', [17, 2.25 + i * 1.12, -36]);
  }
  l.boite(1.2, 13.6, 1.4, '#6d5644', [17, 8, -35.4]);
  // La cathédrale Saint-Paul : grande flèche inclinée et ses haubans
  l.poutre([-19.5, 1, -36], [-15.8, 17, -38], 1, '#fbf6ec');
  l.poutre([-14, 1, -36], [-15.8, 17, -38], 0.8, '#fbf6ec');
  l.boite(3.4, 0.45, 0.45, '#fbf6ec', [-16.1, 14.6, -37.7]);
  for (let i = 0; i < 6; i++) l.poutre([-16, 15.5 - i * 1.5, -38], [-25 + i * 0.9, 1.6, -40], 0.13, '#f3e6d0');
  l.ajouter(new ConeGeometry(5.4, 4.4, 4), '#efe2cb', [-23, 3.2, -40], [0, Math.PI / 4, 0], [1.2, 1, 0.8]);

  // Le pont haubané
  const zP = -8;
  l.boite(128, 0.6, 7, '#cdbfae', [-14, 4, zP]);
  l.boite(128, 0.06, 6, '#4a4543', [-14, 4.33, zP]);
  for (let x = -76; x < 48; x += 3.2) l.boite(1.5, 0.03, 0.14, '#fff6df', [x, 4.38, zP]);
  [3.4, -3.4].forEach((d) => l.boite(128, 0.42, 0.16, '#efe4d2', [-14, 4.75, zP + d]));
  for (let x = -72; x < 48; x += 12) if (Math.abs(x) > 6) l.boite(1.4, 6, 4.4, '#b9ab9b', [x, 1, zP]);
  // Pylône en V renversé
  [3.8, -3.8].forEach((d) => l.poutre([0, -1, zP + d * 1.25], [0, 25, zP], 1, '#fdf4e4'));
  l.boite(1.3, 4, 1.3, '#fdf4e4', [0, 26, zP]).boite(1.5, 0.5, 1.5, ORANGE, [0, 28.1, zP]);
  for (let i = 1; i <= 9; i++) {
    [1, -1].forEach((s) => [3.3, -3.3].forEach((d) =>
      l.poutre([0, 27 - i * 0.7, zP], [s * (4 + i * 3.4), 4.4, zP + d], 0.085, '#fff3dd')));
  }

  // La rive : sable, palmiers, étals et pirogues
  l.boite(150, 1.6, 26, '#d9a066', [-6, -0.2, 24]);
  l.boite(150, 1.62, 15, '#b97a48', [-6, -0.15, 31]);
  l.boite(60, 3, 70, '#c98f58', [74, 0.4, -18]);
  l.boite(60.2, 0.4, 69, '#6d8f42', [74, 1.85, -18]);
  [[-31, 17, 7], [-27, 14, 9], [-9, 16.5, 6], [15, 16, 8], [19, 14.6, 6.5], [31, 17, 8], [36, 14, 7], [-44, 15, 8]].forEach(([x, z, h]) => palmier(l, x, 0.5, z, h, hasard));
  for (let i = 0; i < 16; i++) palmier(l, 48 + hasard() * 48, 2, -44 + hasard() * 50, 5 + hasard() * 4, hasard);
  for (let i = 0; i < 14; i++) palmier(l, -48 + i * 6.6, 1.2, -27.5 - hasard() * 1.5, 3.4 + hasard() * 2, hasard);
  // Maquis et parasols
  [['#f77f00', -20], ['#009e60', -15.6], ['#ffd23f', -3], ['#e5383b', 1.6], ['#2d6cdf', 25]].forEach(([c, x], i) => {
    const z = 15.2 + (i % 2) * 1.6;
    l.cylindre(0.07, 0.07, 2.5, 6, '#f5ead6', [x, 1.8, z]);
    l.cone(1.7, 0.8, 8, c, [x, 3.2, z]);
    l.boite(1.5, 0.1, 0.9, '#8a5a34', [x, 1.45, z]).boite(0.12, 0.8, 0.12, '#6b4322', [x, 1, z]);
  });
  l.boite(5.4, 0.18, 3.6, '#b3541e', [7.6, 3.7, 16], [0.12, 0, 0]);
  [[5.2, 14.6], [10, 14.6], [5.2, 17.4], [10, 17.4]].forEach(([x, z]) => l.boite(0.14, 3.2, 0.14, '#7a4d28', [x, 2.1, z]));
  l.boite(4.6, 1, 0.8, '#e9b872', [7.6, 1.1, 17]);
  ['#ff9f1c', '#e5383b', '#ffd23f', '#6a994e', '#ff9f1c', '#e5383b'].forEach((c, i) => l.boule(0.24, 1, c, [5.9 + i * 0.68, 1.78, 17]));

  g.add(l.fabriquer(matiere()), v.fabriquer(facade));
  const enseigne = panneau('MAQUIS', 3.6, 0.8, VERT, CREME);
  enseigne.position.set(7.6, 3.4, 18.05);
  g.add(enseigne);

  const pirogues = [[-14, 5, '#f77f00', 0.15], [9, 7, '#009e60', -0.2], [-34, 1, '#2d6cdf', 0.1], [27, 3, '#e5383b', 0.3]].map(([x, z, c, r]) => {
    const p = new Lot();
    p.cylindre(0.75, 0.42, 0.7, 4, c, [0, 0.35, 0], [0, Math.PI / 4, 0], [4, 1, 0.9]);
    p.cylindre(0.62, 0.62, 0.1, 4, '#5b3a22', [0, 0.69, 0], [0, Math.PI / 4, 0], [4, 1, 0.9]);
    p.boite(3.8, 0.14, 1.02, '#fff3dc', [0, 0.5, 0]);
    p.cylindre(0.2, 0.26, 0.8, 8, '#ffd23f', [-0.9, 1.1, 0]).boule(0.2, 1, '#5a3522', [-0.9, 1.7, 0]);
    p.poutre([-0.6, 1.3, 0.2], [0.3, -0.2, 0.9], 0.07, '#8a5a34');
    const m = p.fabriquer(matiere());
    m.position.set(x, 0, z);
    m.rotation.y = r;
    g.add(m);
    return m;
  });
  return { groupe: g, pirogues };
}

/* ───────────── Nuages ───────────── */
export function creerNuages(hasard) {
  const l = new Lot();
  for (let i = 0; i < 44; i++) {
    const x = 78 + hasard() * 88;
    const pres = hasard() < 0.25;
    const z = pres ? 2 + hasard() * 4 : -24 - hasard() * 46;
    const y = pres ? 10 + hasard() * 5 : 8 + hasard() * 26;
    for (let k = 0; k < 5; k++) l.boule(1.3 + hasard() * 1.9, 1, '#fff1e2', [x + k * 1.7 - 3, y + hasard() * 0.9, z + hasard() * 2], [1.25, 0.72, 1]);
  }
  return l.fabriquer(matiere({ roughness: 1, emissive: new Color('#ff9d7a'), emissiveIntensity: 0.3 }), false);
}

/* ───────────── Paris, Roissy, La Défense ───────────── */
function tourEiffel() {
  const l = new Lot();
  const c = '#a9713f';
  const ext = (y) => 6.6 * Math.exp(-0.098 * y) + 0.22;
  const larg = (y) => 2.5 * Math.exp(-0.05 * y);
  const pas = [0, 2.2, 4.4, 6.6, 9, 11.4, 13.8];
  // Les quatre pieds en treillis
  [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([sx, sz]) => {
    for (let i = 0; i < pas.length - 1; i++) {
      const [y0, y1] = [pas[i], pas[i + 1]];
      const coins = (y) => {
        const e = ext(y);
        const n = Math.max(0.12, e - larg(y));
        return [[e, e], [e, n], [n, n], [n, e]].map(([a, b]) => [sx * a, y, sz * b]);
      };
      const bas = coins(y0);
      const haut = coins(y1);
      for (let k = 0; k < 4; k++) {
        const s = (k + 1) % 4;
        l.poutre(bas[k], haut[k], 0.24, c);
        l.poutre(bas[k], haut[s], 0.1, c).poutre(bas[s], haut[k], 0.1, c);
        l.poutre(haut[k], haut[s], 0.12, c);
      }
    }
  });
  // Le fût
  for (let y = 13.8; y < 32; y += 1.82) {
    const a = ext(y);
    const b = ext(y + 1.82);
    const bas = [[a, a], [a, -a], [-a, -a], [-a, a]].map(([x, z]) => [x, y, z]);
    const haut = [[b, b], [b, -b], [-b, -b], [-b, b]].map(([x, z]) => [x, y + 1.82, z]);
    for (let k = 0; k < 4; k++) {
      const s = (k + 1) % 4;
      l.poutre(bas[k], haut[k], 0.2, c).poutre(bas[k], haut[s], 0.09, c).poutre(bas[s], haut[k], 0.09, c);
    }
  }
  [[6.6, 7.6, 0.55], [13.8, 4.3, 0.45], [32, 1.4, 0.7]].forEach(([y, w, h]) => l.boite(w, h, w, '#8d5a30', [0, y, 0]));
  l.boite(0.14, 4, 0.14, c, [0, 34.4, 0]);
  // Les arches entre les pieds
  [0, 1, 2, 3].forEach((i) => l.ajouter(new TorusGeometry(3.5, 0.16, 6, 20, Math.PI), c, [Math.sin((i * Math.PI) / 2) * 4.7, 2.6, Math.cos((i * Math.PI) / 2) * 4.7], [0, (i * Math.PI) / 2, 0]));
  return l;
}

export function creerParis(hasard, facade) {
  const g = new Group();
  const l = new Lot();
  const v = new Lot({ garderUv: true });

  l.boite(800, 2, 700, '#4b5a48', [571, -0.8, -150]);
  // La Seine et ses quais
  l.boite(60, 0.16, 7, '#3f6d94', [205, 0.24, -7]);
  [-3.3, -10.7].forEach((z) => l.boite(60, 0.7, 0.6, '#cbbda6', [205, 0.4, z]));
  for (let i = 0; i < 3; i++) l.ajouter(new TorusGeometry(2, 0.34, 5, 14, Math.PI), '#d8cab2', [182, 0.2, -4.4 - i * 2.6], [0, 0, 0], [1.2, 0.8, 5]);
  l.boite(6.4, 0.4, 11, '#e3d6bf', [182, 2.1, -7]);
  // Champ-de-Mars
  l.boite(9, 0.1, 40, '#5f8a4a', [205, 0.27, -52]);

  // Immeubles haussmanniens : pierre claire, toit en zinc, cheminées
  const haussmann = (x, z, w, p) => {
    const h = 4.6 + hasard() * 1.4;
    v.immeuble(w, h, p, hasard() < 0.5 ? '#f0e2c8' : '#e4d1b0', [x, 0.2 + h / 2, z], { pas: 0.8, decalage: hasard() });
    l.boite(w + 0.25, 0.16, p + 0.25, '#c9b592', [x, h * 0.8, z]);
    const toit = new CylinderGeometry(0.56, 0.71, 1.4, 4);
    toit.rotateY(Math.PI / 4);
    l.ajouter(toit, '#5d6b7c', [x, 0.9 + h, z], [0, 0, 0], [w, 1, p]);
    l.boite(0.4, 0.8, 0.9, '#b4613c', [x + w * 0.28, 1.8 + h, z]);
  };
  for (let x = 172; x < 240; x += 5.6) {
    for (const z of [-24, -32, -41, -52, -64]) {
      if (Math.abs(x - 205) < 11 && z > -72) continue;
      haussmann(x + hasard() * 0.6, z + hasard(), 4.8, 5.4);
    }
  }
  [172, 178, 184, 224, 230].forEach((x) => haussmann(x, 3.6, 5, 5));

  // Roissy : piste, terminal, tour de contrôle
  l.boite(66, 0.1, 11, '#34363f', [264, 0.28, -8]);
  for (let x = 234; x < 296; x += 5) l.boite(2.6, 0.04, 0.35, '#f5f0e2', [x, 0.36, -8]);
  for (let i = 0; i < 6; i++) l.boite(4, 0.04, 0.6, '#f5f0e2', [235, 0.36, -12 + i * 1.6]);
  v.immeuble(30, 4, 7, '#c4cbd4', [270, 2.2, -27], { pas: 1.2 });
  l.boite(31, 0.4, 8, '#eef1f4', [270, 4.4, -27]);
  for (let i = 0; i < 6; i++) l.ajouter(new TorusGeometry(3.4, 0.3, 5, 14, Math.PI), '#eef1f4', [257.5 + i * 5, 4.3, -27], [0, Math.PI / 2, 0]);
  l.cylindre(1.1, 1.7, 13, 10, '#e6e9ed', [250, 6.7, -23]).cylindre(2.7, 1.7, 2, 10, '#25344f', [250, 14, -23]).cylindre(2.2, 2.8, 0.7, 10, '#f4f6f8', [250, 15.3, -23]).boite(0.1, 3, 0.1, '#e5383b', [250, 17, -23]);

  // La Défense : la Grande Arche et les tours
  const [ax, az] = [326, -30];
  v.immeuble(3, 19, 15, '#f3f1ec', [ax - 8, 9.7, az], { pas: 0.75 }).immeuble(3, 19, 15, '#f3f1ec', [ax + 8, 9.7, az], { pas: 0.75, decalage: 0.4 });
  v.immeuble(19, 3, 15, '#f3f1ec', [ax, 20.6, az], { pas: 0.75, decalage: 0.7 });
  l.boite(19.4, 0.8, 15.4, '#d9d5cc', [ax, 0.6, az]);
  for (let i = 0; i < 9; i++) l.boite(12, 0.26, 1, '#cfc9bd', [ax, 1 - i * 0.09, az + 8.4 + i * 0.95]);
  l.ajouter(new ConeGeometry(4, 1.6, 4, 1, true), '#fdfaf2', [ax - 1, 6, az + 2], [0.15, 0.6, 0]);
  [[302, -36, 27, '#7f9cc0'], [309, -48, 20, '#a8bfd6'], [343, -42, 30, '#6c89ae'], [351, -31, 18, '#b8c9d9'], [297, -52, 16, '#8aa5c4'], [360, -48, 24, '#8fa9c6'], [336, -58, 22, '#9db5cf'], [318, -62, 26, '#7590b5']].forEach(([x, z, h, c], i) => {
    v.immeuble(6, h, 6, c, [x, h / 2 + 0.2, z], { pas: 0.7, decalage: i * 0.17, rot: [0, i % 3 === 0 ? 0.5 : 0, 0] });
    l.boite(6.2, 0.5, 6.2, '#dfe6ec', [x, h + 0.4, z], [0, i % 3 === 0 ? 0.5 : 0, 0]);
  });
  // Pas de tir de la fusée
  l.cylindre(4, 4.6, 0.7, 20, '#6b625c', [345, 0.5, -12]).cylindre(3.2, 3.2, 0.12, 20, '#f77f00', [345, 0.9, -12]).cylindre(2.6, 2.6, 0.14, 20, '#3a3431', [345, 0.92, -12]);
  for (let i = 0; i < 7; i++) {
    const y = 0.8 + i * 1.3;
    l.boite(1.3, 0.12, 1.3, '#e5383b', [349.2, y, -12]);
    [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]].forEach(([a, b]) => l.boite(0.12, 1.3, 0.12, '#f3ece0', [349.2 + a, y + 0.6, -12 + b]));
  }
  // Arbres
  for (let i = 0; i < 40; i++) {
    const x = i < 20 ? 199 + (i % 2) * 12 : 296 + hasard() * 70;
    const z = i < 20 ? -34 - i * 1.7 : -2 + hasard() * 12;
    if (i >= 20 && x > 316) continue;
    l.cylindre(0.13, 0.18, 1.1, 5, '#6b4a31', [x, 0.7, z]).boule(0.95, 1, i % 2 ? '#4f8a45' : '#3f7740', [x, 1.9, z], [1, 1.2, 1]);
  }
  g.add(l.fabriquer(matiere()), v.fabriquer(facade));

  const eiffelMat = matiere({ emissive: new Color('#ff9a2e'), emissiveIntensity: 0, roughness: 0.6 });
  const eiffel = tourEiffel().fabriquer(eiffelMat);
  eiffel.position.set(205, 0.2, -24);
  g.add(eiffel);

  // Scintillement de la tour Eiffel
  const n = 260;
  const p = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const y = Math.pow(hasard(), 1.4) * 32;
    const w = 6.6 * Math.exp(-0.098 * y) + 0.3;
    const s = hasard() < 0.5;
    p[i * 3] = 205 + (s ? (hasard() < 0.5 ? w : -w) : (hasard() * 2 - 1) * w);
    p[i * 3 + 1] = y;
    p[i * 3 + 2] = -24 + (s ? (hasard() * 2 - 1) * w : (hasard() < 0.5 ? w : -w));
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(p, 3));
  const eclats = new Points(geo, new PointsMaterial({ color: '#fff4cf', size: 0.42, transparent: true, opacity: 0, depthWrite: false, blending: AdditiveBlending }));
  g.add(eclats);
  return { groupe: g, eiffelMat, eclats };
}

/* ───────────── L'espace ───────────── */
export const PLANETE = { x: 360, y: 190, z: -30, r: 26 };

function bosseler(geo, force, hasard) {
  const pos = geo.attributes.position;
  const vu = new Map();
  const v = new Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const cle = `${v.x.toFixed(2)},${v.y.toFixed(2)},${v.z.toFixed(2)}`;
    if (!vu.has(cle)) vu.set(cle, 1 + (hasard() - 0.5) * force);
    v.multiplyScalar(vu.get(cle));
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

export function creerSerre(hasard) {
  const g = new Group();
  const sol = new Mesh(bosseler(new IcosahedronGeometry(PLANETE.r, 7), 0.025, hasard), new MeshStandardMaterial({ color: '#c2562d', flatShading: true, roughness: 1 }));
  sol.position.set(PLANETE.x, PLANETE.y, PLANETE.z);
  sol.receiveShadow = true;
  g.add(sol);

  // Tout ce qui est posé au sommet de la planète
  const base = new Group();
  base.position.set(PLANETE.x, PLANETE.y + PLANETE.r - 0.5, PLANETE.z);
  g.add(base);
  const l = new Lot();
  l.cylindre(7.2, 7.8, 1, 28, '#e9ded0', [0, 0.1, 0]).cylindre(6.7, 6.7, 0.2, 28, '#5a3a26', [0, 0.65, 0]);
  const verts = ['#5fb04a', '#3f8f3a', '#86c95a'];
  for (let r = 0; r < 4; r++) {
    const z = -3.9 + r * 2.6;
    const demi = Math.sqrt(36 - z * z) - 0.7;
    l.boite(demi * 2, 0.5, 1.2, '#f3ebdf', [0, 0.95, z]).boite(demi * 2 - 0.2, 0.1, 1, '#4a2e1c', [0, 1.22, z]);
    for (let x = -demi + 0.5; x < demi; x += 0.95) {
      const h = 0.5 + hasard() * 1.1;
      l.boite(0.07, h, 0.07, '#4c8a3a', [x, 1.25 + h / 2, z]);
      l.cone(0.42, 0.75, 6, verts[Math.floor(hasard() * 3)], [x, 1.4 + h, z]).cone(0.3, 0.55, 6, verts[Math.floor(hasard() * 3)], [x, 1.75 + h, z]);
      if (hasard() < 0.4) l.boule(0.15, 1, hasard() < 0.5 ? '#e5383b' : '#ff9f1c', [x + 0.24, 1.35 + h, z + 0.28]);
    }
  }
  // Sas, réservoir d'eau, pompe, panneaux solaires, antenne
  l.cylindre(1.5, 1.5, 3.2, 14, '#e9ded0', [0, 1.1, 7.8], [Math.PI / 2, 0, 0]).cylindre(1.1, 1.1, 0.2, 14, ORANGE, [0, 1.1, 9.45], [Math.PI / 2, 0, 0]);
  l.cylindre(1.3, 1.3, 3.4, 14, '#4a9fd8', [9.8, 1.4, 0.6]).cylindre(1.4, 1.4, 0.3, 14, '#f3ebdf', [9.8, 3.2, 0.6]).poutre([9.8, 0.5, 0.6], [6.6, 0.9, 0.4], 0.22, '#d8d0c4');
  [-10, -13.6].forEach((x) => l.boite(3.2, 0.12, 2.2, '#1e3f7a', [x, 1.4, 1.6], [0.55, 0, 0]).boite(3.3, 0.05, 0.08, '#cfe0f5', [x, 1.45, 1.66], [0.55, 0, 0]).boite(0.16, 1.7, 0.16, '#cfc6ba', [x, 0.3, 1.4]));
  l.boite(0.16, 4.4, 0.16, '#e9ded0', [-8.2, 2, -3]).ajouter(new SphereGeometry(1.1, 12, 6, 0, Math.PI * 2, 0, 1.1), '#f6efe4', [-8.2, 4.2, -3], [-0.9, 0, 0.4]);
  base.add(l.fabriquer(matiere({ side: DoubleSide })));

  const verre = new Mesh(new SphereGeometry(6.7, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), new MeshStandardMaterial({ color: '#bfe6ff', transparent: true, opacity: 0.16, roughness: 0.05, metalness: 0.2, side: DoubleSide, depthWrite: false }));
  verre.position.y = 0.6;
  const arceaux = new Mesh(new IcosahedronGeometry(6.75, 2), new MeshBasicMaterial({ color: '#fff3dc', wireframe: true, transparent: true, opacity: 0.22 }));
  const pos = arceaux.geometry.attributes.position; // on garde la moitié haute
  for (let i = 0; i < pos.count; i++) if (pos.getY(i) < 0) pos.setY(i, 0);
  arceaux.position.y = 0.6;
  const lueur = new Mesh(new SphereGeometry(6.2, 20, 12), new MeshBasicMaterial({ color: '#ffb35c', transparent: true, opacity: 0.07, side: BackSide, depthWrite: false }));
  lueur.position.y = 0.6;
  base.add(verre, arceaux, lueur);

  // Voyants des capteurs, qui clignotent
  const voyants = [[-3.5, 2.2, 3.4], [2.6, 2.4, 1.4], [0.4, 2.6, -1], [9.8, 3.6, 0.6], [-8.2, 4.7, -3]].map((c, i) => {
    const m = new Mesh(new SphereGeometry(0.17, 8, 8), new MeshBasicMaterial({ color: i % 2 ? '#5dff9b' : '#ff7a3d' }));
    m.position.set(...c);
    base.add(m);
    return m;
  });
  return { groupe: g, voyants };
}

// Écrans géants : de vraies captures des projets
export function creerEcrans(projets) {
  const g = new Group();
  const charge = new TextureLoader();
  const ecrans = projets.map(({ id, image, pos, rot }) => {
    const e = new Group();
    const cadre = new Mesh(new BoxGeometry(13.6, 8.9, 0.5), new MeshStandardMaterial({ color: '#2a1f1b', roughness: 0.5 }));
    cadre.position.z = -0.3;
    const liseret = new Mesh(new BoxGeometry(13.9, 9.2, 0.3), new MeshBasicMaterial({ color: '#f77f00' }));
    liseret.position.z = -0.45;
    const t = charge.load(image);
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 4;
    const dalle = new Mesh(new PlaneGeometry(13, 8.125), new MeshBasicMaterial({ map: t, toneMapped: false }));
    dalle.userData.projet = id;
    e.add(liseret, cadre, dalle);
    e.position.set(...pos);
    e.rotation.set(...rot);
    e.userData.base = pos[1];
    g.add(e);
    return { groupe: e, dalle };
  });
  return { groupe: g, ecrans };
}

// La prochaine planète : votre équipe
export function creerDestination(hasard, facade) {
  const g = new Group();
  g.position.set(524, 288, -56);
  g.add(new Mesh(bosseler(new IcosahedronGeometry(13, 5), 0.03, hasard), new MeshStandardMaterial({ color: '#1f8a63', flatShading: true, roughness: 1 })));
  const anneau = new Mesh(new RingGeometry(18, 24, 72), new MeshBasicMaterial({ color: '#f79a3e', transparent: true, opacity: 0.55, side: DoubleSide }));
  const anneau2 = new Mesh(new RingGeometry(24.8, 26, 72), new MeshBasicMaterial({ color: '#fff3dc', transparent: true, opacity: 0.5, side: DoubleSide }));
  anneau.rotation.set(1.32, 0.22, 0);
  anneau2.rotation.copy(anneau.rotation);
  g.add(anneau, anneau2);
  const v = new Lot({ garderUv: true });
  const l = new Lot();
  [[0, 0, 7], [-3.4, 0.6, 4.4], [3.2, 0.4, 5.2], [1.2, 2.6, 3.4]].forEach(([x, z, h], i) =>
    v.immeuble(2.6, h, 2.6, ['#f3e4cb', '#e99a5b', '#cfdbe6', '#f3e4cb'][i], [x, 12 + h / 2, z], { pas: 0.62, decalage: i * 0.2 }));
  for (let i = 0; i < 26; i++) {
    const a = hasard() * 6.28;
    const b = 0.3 + hasard() * 0.7;
    const n = new Vector3(Math.cos(a) * Math.sin(b), Math.cos(b), Math.sin(a) * Math.sin(b)).multiplyScalar(13.3);
    l.boule(0.75, 1, i % 2 ? '#6cbf5a' : '#f79a3e', [n.x, n.y, n.z]);
  }
  g.add(v.fabriquer(facade), l.fabriquer(matiere()));
  return g;
}

export function creerEtoiles(hasard) {
  const n = 1900;
  const p = new Float32Array(n * 3);
  const c = new Float32Array(n * 3);
  const teintes = ['#ffffff', '#ffe2b8', '#cfe0ff', '#ffb27a'].map((x) => new Color(x));
  const v = new Vector3();
  for (let i = 0; i < n; i++) {
    v.set(hasard() - 0.5, hasard() - 0.5, hasard() - 0.5).normalize().multiplyScalar(420);
    v.toArray(p, i * 3);
    teintes[Math.floor(hasard() * 4)].toArray(c, i * 3);
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(p, 3));
  geo.setAttribute('color', new BufferAttribute(c, 3));
  return new Points(geo, new PointsMaterial({ size: 1.9, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0, depthWrite: false, fog: false }));
}
