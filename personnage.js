// Personnage assis à son bureau, modélisé en code.
// Le buste vient de media/personnage.glb (tête, yeux, paupières, hoodie). Le corps assis est ajouté ici.
import * as THREE from "three";
import { GLTFLoader } from "./vendor/GLTFLoader.js";
import { pave } from "./outils3d.js";

const mat = (color, roughness = 0.6, plus = {}) => new THREE.MeshPhysicalMaterial({ color, roughness, ...plus });
export const M = {
  peau: mat("#6b3d27", 0.5, { sheen: 0.4, sheenRoughness: 0.5, sheenColor: new THREE.Color("#d98a5c") }),
  veste: mat("#25222c", 0.85, { sheen: 0.6, sheenRoughness: 0.6, sheenColor: new THREE.Color("#8d84a8") }),
  cote: mat("#1c1922", 0.9), noir: mat("#15111c", 0.75), jean: mat("#3a4a72", 0.9),
  blanc: mat("#ffffff", 0.35), semelle: mat("#ff6a2b", 0.5), metal: mat("#d9d3e6", 0.25, { metalness: 0.9 }),
  bureau: mat("#f0eaff", 0.35), sombre: mat("#1c1430", 0.45), ecranDos: mat("#ff6a2b", 0.4), orange: mat("#ff6a2b", 0.6),
};
const m = (g, a, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, a); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
const v = (...a) => new THREE.Vector3(...a);
const boule = (r, a, x, y, z, sx = 1, sy = 1, sz = 1) => { const o = m(new THREE.SphereGeometry(r, 40, 28), a, x, y, z); o.scale.set(sx, sy, sz); return o; };
// Tube dont l'épaisseur change le long du trajet (manches, jambes)
function tube(points, rayons, a, plis = 0) {
  const c = new THREE.CatmullRomCurve3(points), N = 44, R = 20, f = c.computeFrenetFrames(N), pos = [], idx = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, p = c.getPoint(t), k = t * (rayons.length - 1), j = Math.min(rayons.length - 2, k | 0);
    const r = THREE.MathUtils.lerp(rayons[j], rayons[j + 1], THREE.MathUtils.smoothstep(k - j, 0, 1)) * (1 + plis * Math.sin(t * 34) * Math.sin(t * Math.PI));
    for (let q = 0; q <= R; q++) { const w = q / R * Math.PI * 2, n = f.normals[i].clone().multiplyScalar(Math.cos(w)).addScaledVector(f.binormals[i], Math.sin(w)); pos.push(p.x + n.x * r, p.y + n.y * r, p.z + n.z * r); }
  }
  for (let i = 0; i < N; i++) for (let q = 0; q < R; q++) { const s = i * (R + 1) + q; idx.push(s, s + 1, s + R + 1, s + 1, s + R + 2, s + R + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  a.side = THREE.DoubleSide; return m(g, a);
}
const tore = (r, e, a, x, y, z) => m(new THREE.TorusGeometry(r, e, 14, 48), a, x, y, z);

export async function personnage() {
  const G = new THREE.Group();
  // Buste
  const profil = [[0, 0], [0.62, 0.02], [0.7, 0.2], [0.68, 0.6], [0.72, 1], [0.76, 1.26], [0.66, 1.46], [0.42, 1.58], [0.26, 1.64]].map((p) => new THREE.Vector2(...p));
  const buste = m(new THREE.LatheGeometry(new THREE.SplineCurve(profil).getPoints(50), 56), M.veste, 0, 1.18, 0); buste.scale.set(1, 1, 0.68);
  const ourlet = tore(0.63, 0.075, M.cote, 0, 1.27, 0); ourlet.rotation.x = Math.PI / 2; ourlet.scale.y = 0.68;
  const capuche = tore(0.36, 0.13, M.veste, 0, 2.8, -0.02); capuche.rotation.x = Math.PI / 2 + 0.16; capuche.scale.y = 0.92;
  G.add(buste, ourlet, capuche);
  for (const s of [-1, 1]) G.add(tube([v(s * 0.13, 2.72, 0.4), v(s * 0.14, 2.45, 0.53), v(s * 0.14, 2.16, 0.55)], [0.022, 0.022, 0.022], M.blanc), boule(0.032, M.orange, s * 0.14, 2.14, 0.55, 1, 2, 1));
  // Bras posés sur le clavier
  const mains = [];
  for (const s of [-1, 1]) {
    G.add(tube([v(s * 0.52, 2.58, 0), v(s * 0.86, 2.32, 0.02), v(s * 0.92, 1.95, 0.3), v(s * 0.66, 1.88, 0.8), v(s * 0.42, 1.93, 1.08)], [0.22, 0.27, 0.25, 0.21, 0.16], M.veste, 0.045));
    const poignet = tore(0.13, 0.045, M.cote, s * 0.41, 1.935, 1.1); poignet.rotation.y = -s * 0.7; G.add(poignet);
    const main = new THREE.Group(); main.position.set(s * 0.34, 1.93, 1.2); main.add(boule(0.13, M.peau, 0, 0, 0, 1, 0.62, 1.1));
    for (let d = 0; d < 4; d++) main.add(tube([v((d - 1.5) * 0.062, 0.02, 0.08), v((d - 1.5) * 0.068, 0.045, 0.17), v((d - 1.5) * 0.07, -0.02, 0.24)], [0.036, 0.034, 0.026], M.peau));
    G.add(main); mains.push(main);
    if (s > 0) { const w = tore(0.15, 0.03, M.noir, 0.47, 1.93, 1.02); w.rotation.y = -0.7; G.add(w); }
    // Jambes et baskets
    G.add(tube([v(s * 0.28, 1.22, 0.05), v(s * 0.36, 1.24, 0.7), v(s * 0.38, 1.1, 1.08), v(s * 0.38, 0.6, 1.1), v(s * 0.38, 0.2, 1.05)], [0.31, 0.29, 0.27, 0.22, 0.2], M.jean, 0.03));
    G.add(m(pave(0.34, 0.1, 0.8, 0.16, 0.04), M.semelle, s * 0.38, 0.05, 1.2), boule(0.19, M.blanc, s * 0.38, 0.15, 1.36, 0.86, 0.72, 1.2), boule(0.19, M.blanc, s * 0.38, 0.18, 1.08, 0.85, 0.95, 1.1));
  }
  // Chaise
  const chaise = new THREE.Group();
  chaise.add(m(pave(1.3, 0.16, 1.2, 0.3, 0.06), M.sombre, 0, 0.88, 0.12), m(new THREE.CylinderGeometry(0.06, 0.06, 0.7, 20), M.metal, 0, 0.5, 0.1));
  const dos = m(pave(1.15, 0.13, 1.35, 0.35, 0.05), M.sombre, 0, 1.85, -0.62); dos.rotation.x = Math.PI / 2 - 0.1; chaise.add(dos);
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; const b = m(new THREE.CylinderGeometry(0.04, 0.03, 0.6, 12), M.metal, Math.cos(a) * 0.3, 0.13, 0.1 + Math.sin(a) * 0.3); b.rotation.set(0, -a, Math.PI / 2, "YXZ"); chaise.add(b, boule(0.07, M.noir, Math.cos(a) * 0.6, 0.07, 0.1 + Math.sin(a) * 0.6)); }

  const modele = (await new GLTFLoader().loadAsync("media/personnage.glb")).scene, o = (n) => modele.getObjectByName(n);
  modele.scale.setScalar(ECHELLE); modele.position.y = 3.38;
  modele.traverse((x) => { if (x.isMesh) x.castShadow = x.receiveShadow = true; });
  const tenue = []; o("Buste").traverse((x) => { if (x.isMesh) { x.material = x.material.clone(); x.material.transparent = true; tenue.push(x); } });
  return { groupe: modele, corps: G, chaise, mains, buste, tenue, tete: o("Head"), yeux: [o("EyeL"), o("EyeR")], paup: [o("LidL"), o("LidR")] };
}
const ECHELLE = 0.55;

// Bureau : plateau, écran, clavier, lampe, plante. ecran.material.map change selon le métier.
export function bureau() {
  const B = new THREE.Group();
  B.add(m(pave(3.7, 0.12, 1.5, 0.16, 0.04), M.bureau, 0, 1.72, 1.65));
  for (const x of [-1.6, 1.6]) for (const z of [1.1, 2.2]) B.add(m(new THREE.CylinderGeometry(0.05, 0.035, 1.68, 16), M.metal, x, 0.84, z));
  B.add(m(pave(1.25, 0.06, 0.42, 0.08, 0.02), M.sombre, 0, 1.81, 1.36));
  const touches = new THREE.InstancedMesh(pave(0.085, 0.05, 0.085, 0.02, 0.012), mat("#c4b2ff", 0.5), 48), q = new THREE.Matrix4();
  for (let i = 0; i < 48; i++) touches.setMatrixAt(i, q.makeTranslation(-0.55 + (i % 12) * 0.1, 1.855, 1.21 + (i / 12 | 0) * 0.1)); B.add(touches);
  const E = new THREE.Group(); E.position.set(0.12, 0, 2.02); E.rotation.y = 0.42;
  E.add(m(pave(0.7, 0.05, 0.42, 0.1, 0.02), M.metal, 0, 1.8, 0), m(new THREE.CylinderGeometry(0.05, 0.05, 0.6, 16), M.metal, 0, 2.05, 0.05));
  const coque = m(pave(2.25, 0.1, 1.33, 0.08, 0.03), M.ecranDos, 0, 2.75, 0); coque.rotation.x = Math.PI / 2; E.add(coque);
  const ecran = new THREE.Mesh(new THREE.PlaneGeometry(2.13, 1.2), new THREE.MeshBasicMaterial({ toneMapped: false })); ecran.position.set(0, 2.75, -0.056); ecran.rotation.y = Math.PI; E.add(ecran); B.add(E);
  // Lampe
  const L = new THREE.Group(); L.position.set(-1.45, 1.78, 2.05);
  L.add(m(new THREE.CylinderGeometry(0.18, 0.2, 0.05, 32), M.orange, 0, 0.02, 0), tube([v(0, 0, 0), v(-0.06, 0.6, 0.02), v(0.06, 1.1, -0.04), v(0.34, 1.2, -0.12)], [0.02, 0.02, 0.02], M.metal));
  const abat = m(new THREE.CylinderGeometry(0.07, 0.2, 0.24, 32, 1, true), M.orange, 0.4, 1.13, -0.14); abat.material.side = THREE.DoubleSide; L.add(abat, boule(0.08, new THREE.MeshBasicMaterial({ color: "#ffe2b8" }), 0.4, 1.08, -0.14)); B.add(L);
  // Tasse et plante
  B.add(m(new THREE.CylinderGeometry(0.1, 0.085, 0.2, 32), M.blanc, 0.95, 1.88, 1.3)); B.add(tore(0.06, 0.017, M.blanc, 1.06, 1.88, 1.3));
  const P = new THREE.Group(); P.position.set(1.5, 1.78, 1.9); P.add(m(new THREE.CylinderGeometry(0.17, 0.12, 0.26, 32), M.sombre, 0, 0.13, 0));
  const vert = mat("#3f8f63", 0.6); for (let i = 0; i < 9; i++) { const f = boule(0.2, vert, 0, 0, 0, 0.36, 1.25, 0.12), a = i * 2.4, h = 0.42 + (i % 3) * 0.1; f.position.set(Math.cos(a) * 0.15, h, Math.sin(a) * 0.15); f.rotation.set(Math.sin(a) * 0.6, -a + Math.PI / 2, -Math.cos(a) * 0.6); P.add(f); } B.add(P);
  return { groupe: B, ecran };
}
