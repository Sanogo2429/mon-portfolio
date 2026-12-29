// Petits outils pour construire le monde 3D : lots de formes fusionnées (peu d'appels de dessin) et trajectoires.
import {
  BoxGeometry, BufferAttribute, CanvasTexture, Color, ConeGeometry, CylinderGeometry, Euler,
  IcosahedronGeometry, Matrix4, Mesh, MeshStandardMaterial, NearestFilter, Quaternion,
  RepeatWrapping, SRGBColorSpace, Vector3,
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Hasard reproductible : le monde est identique à chaque visite.
export const creerHasard = (graine) => () => {
  graine = (graine + 0x6d2b79f5) | 0;
  let t = Math.imul(graine ^ (graine >>> 15), 1 | graine);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const m4 = new Matrix4();
const quat = new Quaternion();
const euler = new Euler();
const couleur = new Color();

export class Lot {
  constructor({ garderUv = false } = {}) {
    this.garderUv = garderUv;
    this.formes = [];
  }

  // Ajoute une géométrie colorée. pos / rot / ech : tableaux [x, y, z].
  ajouter(geo, teinte, pos = [0, 0, 0], rot = [0, 0, 0], ech = [1, 1, 1]) {
    m4.compose(new Vector3(...pos), quat.setFromEuler(euler.set(...rot)), new Vector3(...ech));
    return this.ajouterMatrice(geo, teinte, m4);
  }

  ajouterMatrice(geo, teinte, matrice) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.applyMatrix4(matrice);
    if (!this.garderUv) g.deleteAttribute('uv');
    const n = g.attributes.position.count;
    const c = new Float32Array(n * 3);
    couleur.set(teinte);
    for (let i = 0; i < n; i++) couleur.toArray(c, i * 3);
    g.setAttribute('color', new BufferAttribute(c, 3));
    this.formes.push(g);
    return this;
  }

  boite(l, h, p, teinte, pos, rot) {
    return this.ajouter(new BoxGeometry(l, h, p), teinte, pos, rot);
  }

  cylindre(r1, r2, h, cotes, teinte, pos, rot, ech) {
    return this.ajouter(new CylinderGeometry(r1, r2, h, cotes), teinte, pos, rot, ech);
  }

  cone(r, h, cotes, teinte, pos, rot, ech) {
    return this.ajouter(new ConeGeometry(r, h, cotes), teinte, pos, rot, ech);
  }

  boule(r, detail, teinte, pos, ech) {
    return this.ajouter(new IcosahedronGeometry(r, detail), teinte, pos, [0, 0, 0], ech);
  }

  // Poutre entre deux points
  poutre(a, b, ep, teinte) {
    const va = new Vector3(...a);
    const vb = new Vector3(...b);
    const dir = vb.clone().sub(va);
    const long = dir.length();
    quat.setFromUnitVectors(new Vector3(0, 1, 0), dir.normalize());
    m4.compose(va.add(vb).multiplyScalar(0.5), quat, new Vector3(1, 1, 1));
    return this.ajouterMatrice(new BoxGeometry(ep, long, ep), teinte, m4);
  }

  // Immeuble : les fenêtres suivent la taille réelle (une fenêtre = « pas » unités)
  immeuble(l, h, p, teinte, pos, { pas = 0.9, decalage = 0, rot } = {}) {
    const g = new BoxGeometry(l, h, p);
    const uv = g.attributes.uv;
    const grille = 16;
    for (let f = 0; f < 6; f++) {
      for (let i = 0; i < 4; i++) {
        const k = f * 4 + i;
        if (f === 2 || f === 3) { uv.setXY(k, 0.002, 0.002); continue; } // toit et sol : mur uni
        const large = f < 2 ? p : l;
        uv.setXY(
          k,
          (uv.getX(k) * Math.max(1, Math.round(large / pas)) + Math.floor(decalage * grille)) / grille,
          (uv.getY(k) * Math.max(1, Math.round(h / pas)) + Math.floor(decalage * 7)) / grille,
        );
      }
    }
    return this.ajouter(g, teinte, pos, rot);
  }

  fabriquer(materiau, ombre = true) {
    const mesh = new Mesh(mergeGeometries(this.formes), materiau);
    this.formes.forEach((g) => g.dispose());
    this.formes = [];
    mesh.castShadow = ombre;
    mesh.receiveShadow = ombre;
    return mesh;
  }
}

export const matiere = (options = {}) =>
  new MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.85, ...options });

// Façade : une texture pour les murs et une autre pour les fenêtres allumées la nuit
export function matiereFacade(hasard) {
  const cote = 16;
  const px = 16;
  const mur = document.createElement('canvas');
  const lum = document.createElement('canvas');
  mur.width = mur.height = lum.width = lum.height = cote * px;
  const cm = mur.getContext('2d');
  const cl = lum.getContext('2d');
  cm.fillStyle = '#fff';
  cm.fillRect(0, 0, cote * px, cote * px);
  cl.fillStyle = '#000';
  cl.fillRect(0, 0, cote * px, cote * px);
  const teintes = ['#ffd58a', '#ffc06a', '#ffe6b8', '#ffb45c'];
  for (let y = 0; y < cote; y++) {
    for (let x = 0; x < cote; x++) {
      cm.fillStyle = '#5b6b86';
      cm.fillRect(x * px + 4, y * px + 4, px - 7, px - 8);
      if (hasard() < 0.55) {
        cl.fillStyle = teintes[Math.floor(hasard() * 4)];
        cl.fillRect(x * px + 4, y * px + 4, px - 7, px - 8);
      }
    }
  }
  const texture = (c) => {
    const t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    t.wrapS = t.wrapT = RepeatWrapping;
    t.magFilter = NearestFilter;
    t.anisotropy = 4;
    return t;
  };
  return new MeshStandardMaterial({
    vertexColors: true, flatShading: true, roughness: 0.7,
    map: texture(mur), emissiveMap: texture(lum), emissive: new Color('#ffffff'), emissiveIntensity: 0.2,
  });
}

// Trajectoire lisse passant par des points datés : [t, x, y, z]
export function trajectoire(points) {
  const n = points.length;
  const tangente = (i, k) => {
    const a = points[Math.max(0, i - 1)];
    const b = points[Math.min(n - 1, i + 1)];
    return i === 0 || i === n - 1 ? 0 : (b[k] - a[k]) / (b[0] - a[0]);
  };
  return (t, sortie) => {
    if (t <= points[0][0]) return sortie.set(points[0][1], points[0][2], points[0][3]);
    if (t >= points[n - 1][0]) return sortie.set(points[n - 1][1], points[n - 1][2], points[n - 1][3]);
    let i = 0;
    while (t > points[i + 1][0]) i++;
    const a = points[i];
    const b = points[i + 1];
    const d = b[0] - a[0];
    const s = (t - a[0]) / d;
    const s2 = s * s;
    const s3 = s2 * s;
    const v = [1, 2, 3].map((k) =>
      (2 * s3 - 3 * s2 + 1) * a[k] + (s3 - 2 * s2 + s) * d * tangente(i, k) +
      (3 * s2 - 2 * s3) * b[k] + (s3 - s2) * d * tangente(i + 1, k));
    return sortie.set(v[0], v[1], v[2]);
  };
}

export const borner = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const doux = (a, b, x) => {
  const t = borner((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
