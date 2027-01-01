// Le voyage en images réelles : des photos mises en relief grâce à leur carte de profondeur,
// et la Terre de la NASA pour les passages dans l'espace.
import {
  AdditiveBlending, BackSide, BoxGeometry, CanvasTexture, CatmullRomCurve3, Color, Group, LinearFilter, Mesh, MeshBasicMaterial,
  NoBlending, NoToneMapping, OrthographicCamera, PerspectiveCamera, PlaneGeometry, Raycaster, RepeatWrapping, Scene,
  ShaderMaterial, SphereGeometry, SRGBColorSpace, TextureLoader, TubeGeometry, Vector2, Vector3, WebGLRenderer,
} from 'three';

export const ECRANS = [
  { id: 'projet-factures', image: '/factures-liste.webp' },
  { id: 'projet-dscovoit', image: '/dscovoit-ecrans.webp' },
  { id: 'projet-ismoc', image: '/ismoc-accueil.webp' },
  { id: 'projet-safeschool', image: '/S3.webp' },
];

// descend : le regard glisse vers le bas pendant l'étape (du sommet du pylône à la route)
// vise : point de la photo à montrer (x, y depuis le haut) sur ordinateur puis sur téléphone
const PHOTOS = [
  { etape: 0, nom: 'pont-ado', vise: [0.5, 0.3], descend: 0.2, mobile: [0.62, 0.45], relief: 0.05, scintille: 0 },
  { etape: 1, nom: 'pont-plateau', vise: [0.46, 0.5], mobile: [0.23, 0.5], relief: 0.05, scintille: 0 },
  { etape: 3, nom: 'paris', vise: [0.42, 0.55], mobile: [0.24, 0.6], relief: 0.05, scintille: 1 },
  { etape: 4, nom: 'roissy', vise: [0.5, 0.42], mobile: [0.55, 0.5], relief: 0.05, scintille: 0 },
  { etape: 5, nom: 'defense', vise: [0.36, 0.5], mobile: [0.2, 0.5], relief: 0.055, scintille: 1 },
  { etape: 6, nom: 'serre', vise: [0.42, 0.4], mobile: [0.45, 0.5], relief: 0.05, scintille: 0 },
];

const borner = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const doux = (a, b, x) => { const t = borner((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const mel = (a, b, t) => a + (b - a) * t;

// Point du globe à partir de la latitude et de la longitude (aligné sur la texture)
const surTerre = (lat, lon, r = 1) => {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return new Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
};

const PLEIN_ECRAN = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';

const PHOTO_FRAG = `
uniform sampler2D photo; uniform sampler2D carte;
uniform vec2 cadre; uniform vec2 centre; uniform vec2 pas; uniform float avancee;
uniform float alpha; uniform float temps; uniform float relief; uniform float scintille; uniform float fondu;
uniform sampler2D titre; uniform float titreA; uniform vec2 titreD;
varying vec2 vUv;
float bruit(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float prof(vec2 p){ return texture2D(carte, p).r; }
void main(){
  vec2 base = (vUv - 0.5) * cadre + centre;
  // On suit le regard à travers le relief : le proche bouge plus que le lointain
  vec2 dep = pas * relief - (base - centre) * avancee;
  float d = 1.0; vec2 p = base; float avant = 1.0; float pre = 1.0; float cour = 0.0;
  for (int i = 0; i < 28; i++) {
    p = base + dep * (d - 0.25);
    cour = prof(p);
    if (cour >= d) break;
    avant = d; pre = cour; d -= 1.0 / 28.0;
  }
  float ecart = max((cour - d) + (avant - pre), 0.0001);
  d = mix(d, avant, clamp((cour - d) / ecart, 0.0, 1.0));
  p = base + dep * (d - 0.25);

  vec3 m = texture2D(carte, p).rgb;
  // L'eau ondule, davantage au premier plan
  float loin = mix(0.35, 1.0, m.r);
  vec2 onde = vec2(
    sin(p.y * 240.0 / loin + temps * 1.7) + sin(p.y * 137.0 / loin - temps * 1.1 + p.x * 21.0),
    0.35 * sin(p.x * 60.0 + temps * 1.3 + p.y * 90.0)) * 0.00085 * loin;
  p += onde * m.g;
  // Les feuilles bougent avec le vent
  p += vec2(sin(temps * 1.2 + p.y * 9.0) + 0.5 * sin(temps * 2.3 + p.x * 17.0), 0.5 * sin(temps * 1.6 + p.x * 12.0)) * 0.0021 * m.b;

  vec3 c = texture2D(photo, clamp(p, 0.001, 0.999)).rgb;
  // Les lumières de la ville vibrent très légèrement
  float lum = max(c.r, max(c.g, c.b));
  float vib = sin(temps * 2.1 + p.x * 330.0) * sin(temps * 1.4 + p.y * 290.0);
  c *= 1.0 + scintille * smoothstep(0.72, 1.0, lum) * vib * 0.09;

  // Le nom en géant, derrière le pont : il passe devant le ciel bleu, jamais devant le béton clair
  if (titreA > 0.001) {
    float t = texture2D(titre, clamp(vUv + titreD, 0.0, 1.0)).a;
    c = mix(c, vec3(1.0, 0.831, 0.0), t * titreA * (1.0 - smoothstep(0.15, 0.27, c.r)));
  }

  // Grain et vignettage d'objectif
  vec2 v = vUv - 0.5;
  c *= 1.0 - dot(v, v) * 0.5;
  c += (bruit(vUv * 900.0 + fract(temps)) - 0.5) * 0.022;

  // Fondu en profondeur : le premier plan s'efface avant l'horizon
  float a = alpha;
  if (fondu > 0.5) a = smoothstep(0.0, 1.0, clamp(alpha * 1.6 - m.r * 0.6, 0.0, 1.0));
  gl_FragColor = vec4(c, a);
}`;

const TERRE_VERT = 'varying vec2 vUv; varying vec3 vN; varying vec3 vP; void main(){ vUv = uv; vN = normalize(position); vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }';
const TERRE_FRAG = `
uniform sampler2D jour; uniform sampler2D nuit; uniform sampler2D nuages; uniform sampler2D eau; uniform vec3 soleil; uniform float temps;
varying vec2 vUv; varying vec3 vN; varying vec3 vP;
void main(){
  vec3 n = normalize(vN); vec3 vue = normalize(cameraPosition - vP);
  float s = dot(n, soleil);
  float clarte = smoothstep(-0.12, 0.28, s);
  vec3 cj = pow(texture2D(jour, vUv).rgb, vec3(1.9)) * 1.4;
  vec2 un = vUv + vec2(temps * 0.00022, 0.0);
  float nu = smoothstep(0.08, 0.95, texture2D(nuages, un).r);
  float ombre = smoothstep(0.08, 0.95, texture2D(nuages, un + vec2(0.0018, 0.0012)).r);
  float mer = texture2D(eau, vUv).r;
  vec3 h = normalize(soleil + vue);
  float reflet = pow(max(dot(n, h), 0.0), 60.0) * mer * 0.55 * (1.0 - nu);
  vec3 c = cj * (0.02 + max(s, 0.0) * 1.15) * (1.0 - ombre * 0.42);
  c += vec3(1.0, 0.86, 0.66) * reflet;
  c = mix(c, vec3(0.93, 0.95, 1.0) * (0.015 + max(s, 0.0) * 1.05), nu * 0.86);
  // Couleur chaude au lever et au coucher
  c = mix(c, c * vec3(1.45, 0.82, 0.55), (1.0 - smoothstep(0.02, 0.26, abs(s - 0.03))) * 0.75);
  vec3 cn = texture2D(nuit, vUv).rgb;
  float villes = max(cn.r - cn.b * 0.62, 0.0);
  c += vec3(1.0, 0.66, 0.32) * pow(villes, 1.15) * 3.6 * (1.0 - clarte) * (1.0 - nu * 0.75);
  c += pow(cn, vec3(2.0)) * 0.09 * (1.0 - clarte);
  float bord = pow(1.0 - max(dot(n, vue), 0.0), 3.2);
  c += vec3(0.28, 0.55, 1.0) * bord * (0.04 + clarte * 0.85);
  c = c * (2.51 * c + 0.03) / (c * (2.43 * c + 0.59) + 0.14);
  gl_FragColor = vec4(pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2)), 1.0);
}`;
const AIR_FRAG = `
uniform vec3 soleil; varying vec3 vN; varying vec3 vP;
void main(){
  vec3 n = normalize(vN); vec3 vue = normalize(cameraPosition - vP);
  float f = pow(clamp(dot(n, -vue) * 2.9, 0.0, 1.0), 2.6);
  float s = dot(n, soleil); float cl = smoothstep(-0.35, 0.35, s);
  vec3 c = mix(vec3(1.0, 0.42, 0.16), vec3(0.3, 0.58, 1.0), smoothstep(-0.12, 0.3, s));
  gl_FragColor = vec4(c * f * (0.03 + cl * 1.05), 1.0);
}`;
const CIEL_FRAG = 'uniform sampler2D ciel; varying vec2 vUv; void main(){ gl_FragColor = vec4(texture2D(ciel, vUv).rgb * 1.7, 1.0); }';
const HALO_FRAG = `
uniform float force; varying vec2 vUv;
void main(){ float r = length(vUv - 0.5) * 2.0;
  float a = exp(-r * 26.0) * 3.0 + exp(-r * 6.5) * 0.55 + 0.05 * exp(-r * 2.4);
  float ray = exp(-abs(vUv.y - 0.5) * 190.0) * exp(-r * 3.2) * 0.5;
  a = (a + ray) * force * (1.0 - smoothstep(0.55, 1.0, r));
  gl_FragColor = vec4(mix(vec3(1.0, 0.62, 0.3), vec3(1.0, 0.97, 0.9), clamp(a, 0.0, 1.0)) * a, 1.0); }`;
const TRACE_FRAG = `
uniform float avance; varying vec2 vUv;
void main(){ if (vUv.x > avance) discard; float tete = smoothstep(avance - 0.09, avance, vUv.x);
  gl_FragColor = vec4(mix(vec3(1.0, 0.86, 0.55), vec3(1.0), tete), 0.35 + 0.65 * tete); }`;

export function creerVoyage(canvas, { calme = false, leger = false, surProjet, surPret, surPerte } = {}) {
  const rendu = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  rendu.toneMapping = NoToneMapping;
  rendu.autoClear = false;
  rendu.setClearColor(new Color('#000000'), 1);

  const charge = new TextureLoader();
  const texture = (url, globe = false) => new Promise((ok, non) => {
    charge.load(url, (t) => {
      if (globe) {
        t.wrapS = RepeatWrapping;
        t.anisotropy = 8;
      } else {
        // Photos affichées à peu près à leur taille : pas besoin de versions réduites
        t.minFilter = LinearFilter;
        t.generateMipmaps = false;
      }
      ok(t);
    }, undefined, non);
  });

  /* ── Photos ── */
  const ortho = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quad = new PlaneGeometry(2, 2);
  const photos = PHOTOS.map((p) => {
    const mat = new ShaderMaterial({
      vertexShader: PLEIN_ECRAN, fragmentShader: PHOTO_FRAG, transparent: true, depthTest: false, depthWrite: false,
      uniforms: {
        photo: { value: null }, carte: { value: null }, cadre: { value: new Vector2(1, 1) }, centre: { value: new Vector2(0.5, 0.5) },
        pas: { value: new Vector2() }, avancee: { value: 0 }, alpha: { value: 1 }, temps: { value: 0 }, relief: { value: p.relief },
        scintille: { value: p.scintille }, fondu: { value: 0 },
        titre: { value: null }, titreA: { value: 0 }, titreD: { value: new Vector2() },
      },
    });
    const s = new Scene();
    const m = new Mesh(quad, mat);
    m.frustumCulled = false;
    s.add(m);
    return { ...p, scene: s, u: mat.uniforms, prete: false, demande: null };
  });

  function demander(p) {
    p.demande ??= Promise.all([texture(`/voyage/${p.nom}${leger ? '-m' : ''}.webp`), texture(`/voyage/${p.nom}-relief.webp`)]).then(([a, b]) => {
      p.u.photo.value = a;
      p.u.carte.value = b;
      p.ratio = a.image.width / a.image.height;
      rendu.initTexture(a);
      rendu.initTexture(b);
      p.prete = true;
    });
    return p.demande;
  }

  /* ── La Terre ── */
  const espace = new Scene();
  const camera = new PerspectiveCamera(38, 1, 0.01, 60);
  const soleil = new Vector3(1, 0, 0);
  const terreU = { jour: { value: null }, nuit: { value: null }, nuages: { value: null }, eau: { value: null }, soleil: { value: soleil }, temps: { value: 0 } };
  const terre = new Mesh(new SphereGeometry(1, 128, 96), new ShaderMaterial({ vertexShader: TERRE_VERT, fragmentShader: TERRE_FRAG, uniforms: terreU }));
  const air = new Mesh(new SphereGeometry(1.032, 128, 96), new ShaderMaterial({ vertexShader: TERRE_VERT, fragmentShader: AIR_FRAG, uniforms: { soleil: { value: soleil } }, side: BackSide, transparent: true, blending: AdditiveBlending, depthWrite: false }));
  const cielU = { ciel: { value: null } };
  const ciel = new Mesh(new SphereGeometry(30, 32, 20), new ShaderMaterial({ vertexShader: TERRE_VERT, fragmentShader: CIEL_FRAG, uniforms: cielU, side: BackSide, depthWrite: false, blending: NoBlending }));
  ciel.renderOrder = -2;
  const haloU = { force: { value: 1 } };
  const halo = new Mesh(new PlaneGeometry(9, 9), new ShaderMaterial({ vertexShader: TERRE_VERT, fragmentShader: HALO_FRAG, uniforms: haloU, transparent: true, blending: AdditiveBlending, depthWrite: false }));
  espace.add(ciel, halo, terre, air);

  // Le trajet Abidjan – Paris
  const ABIDJAN = surTerre(5.35, -4.02);
  const PARIS = surTerre(48.85, 2.35);
  const points = Array.from({ length: 41 }, (_, i) => {
    const k = i / 40;
    return ABIDJAN.clone().lerp(PARIS, k).normalize().multiplyScalar(1.004 + Math.sin(k * Math.PI) * 0.055);
  });
  const traceU = { avance: { value: 0 } };
  const trace = new Mesh(new TubeGeometry(new CatmullRomCurve3(points), 120, 0.0022, 6), new ShaderMaterial({ vertexShader: TERRE_VERT, fragmentShader: TRACE_FRAG, uniforms: traceU, transparent: true, depthWrite: false }));
  espace.add(trace);

  /* ── Écrans des projets, accrochés à la caméra ── */
  const mur = new Group();
  camera.add(mur);
  espace.add(camera);
  const ecrans = ECRANS.map(({ id, image }) => {
    const g = new Group();
    const mat = new MeshBasicMaterial({ color: '#15171c', transparent: true });
    texture(image).then((t) => { t.colorSpace = SRGBColorSpace; mat.map = t; mat.color.set('#ffffff'); mat.needsUpdate = true; }).catch(() => {});
    const dalle = new Mesh(new PlaneGeometry(1.6, 1), mat);
    dalle.position.z = 0.013;
    dalle.userData.projet = id;
    const coque = new Mesh(new BoxGeometry(1.65, 1.05, 0.024), new MeshBasicMaterial({ color: '#08090b', transparent: true }));
    const arete = new Mesh(new BoxGeometry(1.662, 1.062, 0.018), new MeshBasicMaterial({ color: '#8d99ad', transparent: true }));
    arete.position.z = -0.006;
    g.add(arete, coque, dalle);
    mur.add(g);
    return { g, dalle, mats: [mat, coque.material, arete.material] };
  });

  let terrePrete = false;
  const chargerTerre = () => Promise.all([
    texture('/voyage/terre-jour.webp', true), texture('/voyage/terre-nuit.webp', true), texture('/voyage/nuages.webp', true),
    texture('/voyage/eau.webp', true), texture('/voyage/etoiles.webp', true),
  ]).then(([a, b, c, d, e]) => {
    terreU.jour.value = a; terreU.nuit.value = b; terreU.nuages.value = c; terreU.eau.value = d; cielU.ciel.value = e;
    [a, b, c, d, e].forEach((t) => rendu.initTexture(t));
    terrePrete = true;
  });

  /* ── État ── */
  const souris = { x: 0, y: 0, cx: 0, cy: 0 };
  const rayon = new Raycaster();
  const vise = new Vector2();
  const [H, C, R] = Array.from({ length: 3 }, () => new Vector3());
  const NORD = new Vector3(0, 1, 0);
  let L = 1;
  let ht = 1;
  let portrait = false;
  let avance = 0;
  let cible = 0;
  let temps = 0;
  let actif = true;
  let lance = false;
  let detruit = false;
  let image = 0;
  let avant = performance.now();

  // Caméra de l'espace selon l'étape
  function cadrerTerre(e) {
    mur.visible = trace.visible = halo.visible = false;
    if (e < 4.5) {
      // Le vol : on survole l'Afrique de l'Ouest puis la Méditerranée, et la nuit tombe sur l'Europe
      const k = borner((e - 1.4) / 1.2);
      const kd = k * k * (3 - 2 * k);
      H.copy(ABIDJAN).lerp(PARIS, mel(0.02, 0.86, kd)).normalize();
      const r = mel(1.55, 1.62, k) + Math.sin(k * Math.PI) * 0.75 + (portrait ? 0.55 : 0);
      // On regarde un peu vers le nord pour voir l'horizon
      camera.up.set(-0.06, 1, 0);
      camera.position.copy(H).multiplyScalar(r).addScaledVector(NORD, -0.52 - 0.22 * Math.sin(k * Math.PI));
      camera.lookAt(R.copy(H).multiplyScalar(0.94).addScaledVector(NORD, 0.12));
      soleil.copy(surTerre(mel(12, -14, kd), mel(-38, -88, kd))).normalize();
      trace.visible = true;
      traceU.avance.value = doux(0.12, 0.95, k);
    } else {
      // En orbite : les écrans, puis le lever de soleil
      const k = borner((e - 6.4) / 1.6);
      const fin = doux(7.25, 8, e);
      // On vole vers l'est, au-dessus de l'Atlantique puis de la France
      camera.position.copy(surTerre(mel(34, 45, k), mel(-24, 3, k) + temps * 0.06, mel(1.2, 1.12, fin)));
      // On regarde le long de l'orbite : l'horizon barre le bas de l'image
      H.copy(camera.position).normalize();
      C.crossVectors(NORD, H).normalize();
      camera.up.copy(H);
      camera.lookAt(R.copy(camera.position).add(C).addScaledVector(H, mel(-0.4, portrait ? -0.3 : -0.36, fin)));
      // Le soleil passe d'au-dessus de nous à juste derrière l'horizon
      R.copy(H).multiplyScalar(0.55).addScaledVector(C, -0.7).normalize();
      soleil.copy(C).addScaledVector(H, mel(-0.72, -0.445, fin)).normalize();
      if (fin < 0.5) soleil.lerp(R, 1 - doux(0.02, 0.5, fin)).normalize();
      halo.visible = fin > 0.45;
      haloU.force.value = doux(0.55, 1, fin) * 1.15;
      halo.position.copy(camera.position).addScaledVector(soleil, 14);
      halo.quaternion.copy(camera.quaternion);

      const vu = doux(6.5, 6.85, e) * (1 - doux(7.2, 7.5, e));
      mur.visible = vu > 0.001;
      ecrans.forEach(({ g, mats }, i) => {
        const col = i % 2;
        const lig = i < 2 ? 1 : -1;
        const flotte = calme ? 0 : Math.sin(temps * 0.6 + i * 1.7) * 0.02;
        if (portrait) g.position.set((col - 0.5) * 1.78, 0.72 + lig * 0.6 + flotte, -5.6 - (1 - vu) * 1.5);
        else g.position.set(0.66 + (col - 0.5) * 1.81, lig * 0.6 + flotte, -5.5 - (1 - vu) * (1.4 + i * 0.4));
        g.rotation.set(-souris.cy * 0.05 + lig * 0.03, (portrait ? 0 : -0.16) + (0.5 - col) * 0.14 + souris.cx * 0.07, 0);
        mats.forEach((x) => { x.opacity = vu; });
      });
      mur.scale.set(1, 1, 1).multiplyScalar(portrait ? 1 : borner(camera.aspect / 1.6, 0.72, 1.05));
      if (portrait) mur.scale.set(Math.min(1, camera.aspect * 1.45), Math.min(1, camera.aspect * 1.45), 1);
    }
    camera.position.addScaledVector(H, souris.cy * 0.006);
    camera.updateMatrixWorld();
  }

  // Le nom, dessiné à la taille de l'écran : une ligne sur ordinateur, trois sur téléphone de part et d'autre du pylône
  const toile = document.createElement('canvas');
  let nomPret = false;
  document.fonts.load('700 100px B612', 'SANOGO').then(() => { nomPret = true; if (!detruit) ecrireNom(); }).catch(() => {});
  function ecrireNom() {
    const p = photos[0];
    if (!nomPret || !L) return;
    const k = Math.min(window.devicePixelRatio || 1, 1.5);
    toile.width = L * k;
    toile.height = ht * k;
    const g = toile.getContext('2d');
    g.setTransform(k, 0, 0, k, 0, 0);
    g.textBaseline = 'alphabetic';
    const haut = 56; // hauteur du menu
    // Où tombe le pylône à l'écran : le nom s'ouvre de chaque côté
    const rp = 2000 / 2754;
    const large = portrait ? (0.93 * L) / ht / rp : 0.88;
    const cx = borner((portrait ? p.mobile : p.vise)[0], large / 2 + 0.035, 1 - large / 2 - 0.035);
    const axe = L * ((0.583 - cx) / large + 0.5);
    g.font = '700 100px B612';
    const mesure = (x) => g.measureText(x).width / 100;
    const lignes = portrait ? [['S', 'A'], ['N', 'O'], ['G', 'O']] : [['SANO', 'GO']];
    const ecart = portrait ? 0.15 : 0.19;
    let t = portrait ? (ht - haut) * 0.168 : ht * 0.46;
    lignes.forEach(([a, b]) => { t = Math.min(t, (axe - 14) / (mesure(a) + ecart), (L - axe - 14) / (mesure(b) + ecart)); });
    g.font = `700 ${t}px B612`;
    lignes.forEach(([a, b], n) => {
      const y = haut + t * 0.86 + n * t * 0.84;
      g.textAlign = 'right';
      g.fillText(a, axe - t * ecart, y);
      g.textAlign = 'left';
      g.fillText(b, axe + t * ecart, y);
    });
    p.u.titre.value?.dispose();
    const tex = new CanvasTexture(toile);
    tex.generateMipmaps = false;
    tex.minFilter = LinearFilter;
    p.u.titre.value = tex;
  }

  function rendrePhoto(p, e, alpha, fondu) {
    const local = e - p.etape; // de −0,5 à 0,5
    const u = p.u;
    const rp = p.ratio;
    const re = L / ht;
    const zoom = portrait ? 0.93 : 0.88;
    if (re > rp) u.cadre.value.set(zoom, (zoom * rp) / re);
    else u.cadre.value.set((zoom * re) / rp, zoom);
    const v = portrait ? p.mobile : p.vise;
    const marge = 0.035;
    const { x, y } = u.cadre.value;
    u.centre.value.set(borner(v[0], x / 2 + marge, 1 - x / 2 - marge), borner(1 - v[1] - (portrait || !p.descend ? 0 : p.descend * doux(0, 0.55, local)), y / 2 + marge, 1 - y / 2 - marge));
    const sx = calme ? 0 : Math.sin(temps * 0.23) * 0.35 + souris.cx * 0.9;
    const sy = calme ? 0 : Math.cos(temps * 0.19) * 0.16 - souris.cy * 0.45;
    u.pas.value.set(sx + local * 1.9, sy);
    // La caméra avance dans la photo pendant le défilement
    u.avancee.value = mel(-0.03, 0.2, borner(local + 0.5));
    if (u.titre.value) {
      const depart = borner(1 - v[1], y / 2 + marge, 1 - y / 2 - marge);
      u.titreA.value = 1 - doux(0.25, 0.45, local);
      u.titreD.value.set((-sx * 0.004) , (u.centre.value.y - depart) / y - sy * 0.003);
    }
    u.alpha.value = alpha;
    u.fondu.value = fondu;
    u.temps.value = temps;
    rendu.render(p.scene, ortho);
  }

  const estTerre = (i) => i === 2 || i >= 7;
  const pour = (i) => photos.find((p) => p.etape === i);

  function dessiner(dt) {
    temps += calme ? 0 : dt;
    avance += (cible - avance) * (calme ? 1 : 1 - Math.exp(-dt * 5));
    if (Math.abs(cible - avance) < 0.00002) avance = cible;
    souris.cx += (souris.x - souris.cx) * 0.05;
    souris.cy += (souris.y - souris.cy) * 0.05;
    const e = avance * 8;

    // Charge d'avance les étapes voisines
    photos.forEach((p) => { if (Math.abs(p.etape - e) < 1.8) demander(p).catch(() => {}); });

    const bas = Math.min(7, Math.floor(e));
    const f = doux(0.38, 0.62, e - bas); // fondu entre l'étape « bas » et la suivante
    const terreVue = (estTerre(bas) ? 1 - f : 0) + (estTerre(bas + 1) ? f : 0);
    rendu.clear();
    terreU.temps.value = temps;
    if (terreVue > 0.001 && terrePrete) {
      cadrerTerre(e);
      rendu.render(espace, camera);
    } else mur.visible = false;
    const a = pour(bas);
    const b = pour(bas + 1);
    if (a && b) {
      if (f > 0.001 && b.prete) rendrePhoto(b, e, 1, 0);
      if (f < 0.999 && a.prete) rendrePhoto(a, e, b.prete ? 1 - f : 1, b.prete && f > 0.001 ? 1 : 0);
    } else {
      const p = a || b;
      const al = a ? 1 - f : f;
      if (p?.prete && al > 0.001) rendrePhoto(p, e, terrePrete ? al : 1, al < 0.999 ? 1 : 0);
    }
  }

  function boucle(maintenant) {
    if (!actif || detruit) return;
    const dt = Math.min(0.05, (maintenant - avant) / 1000);
    avant = maintenant;
    dessiner(dt);
    image = requestAnimationFrame(boucle);
  }
  function relancer() {
    cancelAnimationFrame(image);
    avant = performance.now();
    image = requestAnimationFrame(boucle);
  }

  function tailler() {
    L = canvas.clientWidth;
    ht = canvas.clientHeight;
    if (!L || !ht) return;
    rendu.setPixelRatio(Math.min(window.devicePixelRatio || 1, leger ? 1.6 : 1.75));
    rendu.setSize(L, ht, false);
    camera.aspect = L / ht;
    portrait = camera.aspect < 0.85;
    camera.fov = portrait ? 56 : 38;
    if (portrait) camera.setViewOffset(L, ht, 0, ht * 0.1, L, ht);
    else camera.setViewOffset(L, ht, -L * 0.1, 0, L, ht);
    ecrireNom();
    camera.updateProjectionMatrix();
    if (lance) dessiner(0);
  }

  function viser(ev) {
    if (!mur.visible || avance < 0.83 || avance > 0.91) return null;
    const r = canvas.getBoundingClientRect();
    vise.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
    rayon.setFromCamera(vise, camera);
    return rayon.intersectObjects(ecrans.map((x) => x.dalle))[0]?.object.userData.projet || null;
  }
  const bouger = (ev) => {
    if (ev.pointerType === 'mouse' && !calme) {
      souris.x = (ev.clientX / window.innerWidth) * 2 - 1;
      souris.y = (ev.clientY / window.innerHeight) * 2 - 1;
    }
    canvas.style.cursor = viser(ev) ? 'pointer' : '';
  };
  const cliquer = (ev) => { const id = viser(ev); if (id) surProjet?.(id); };
  const perdre = (ev) => { ev.preventDefault(); surPerte?.(); };
  canvas.addEventListener('pointermove', bouger);
  canvas.addEventListener('click', cliquer);
  canvas.addEventListener('webglcontextlost', perdre);
  const observateur = new ResizeObserver(tailler);
  observateur.observe(canvas);
  tailler();

  return {
    allerA(t) { cible = borner(t); },
    // Position de départ, puis chargement de ce qu'on voit en premier
    demarrer(t) {
      cible = avance = borner(t);
      const i = Math.round(avance * 8);
      const terreP = estTerre(i) ? chargerTerre() : null;
      (terreP || demander(pour(i))).then(() => {
        if (detruit) return;
        lance = true;
        dessiner(0);
        surPret?.();
        if (actif) relancer();
        if (!terreP) chargerTerre().catch(() => {});
      }).catch(() => surPerte?.());
    },
    activer(oui) {
      if (oui === actif) return;
      actif = oui;
      if (!oui) cancelAnimationFrame(image);
      else if (lance) relancer();
    },
    detruire() {
      detruit = true;
      cancelAnimationFrame(image);
      observateur.disconnect();
      canvas.removeEventListener('pointermove', bouger);
      canvas.removeEventListener('click', cliquer);
      canvas.removeEventListener('webglcontextlost', perdre);
      [espace, ...photos.map((p) => p.scene)].forEach((s) => s.traverse((o) => {
        o.geometry?.dispose();
        if (!o.material) return;
        o.material.map?.dispose();
        Object.values(o.material.uniforms || {}).forEach((x) => x.value?.isTexture && x.value.dispose());
        o.material.dispose();
      }));
      rendu.dispose();
    },
  };
}
