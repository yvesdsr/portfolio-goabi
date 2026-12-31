// Petites fonctions 3D partagées
import * as THREE from "three";
export const mobile = matchMedia("(max-width:820px),(pointer:coarse)").matches;
export const calme = matchMedia("(prefers-reduced-motion:reduce)").matches;

export function rendu(canvas) {
  const r = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  r.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 1.75));
  r.toneMapping = THREE.ACESFilmicToneMapping;
  return r;
}
// Studio lumineux : des panneaux colorés qui se reflètent sur les matières
export function studio(r, panneaux) {
  const s = new THREE.Scene(); s.background = new THREE.Color("#0b0713");
  for (const [couleur, force, x, y, z, l, h] of panneaux) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(l, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(couleur).multiplyScalar(force), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
  }
  const p = new THREE.PMREMGenerator(r), t = p.fromScene(s, 0.04).texture; p.dispose(); return t;
}
// Pavé aux bords arrondis
export function pave(l, h, p, rayon = 0.08, biseau = 0.03) {
  const a = l / 2 - biseau, b = p / 2 - biseau, q = Math.min(rayon, a, b), f = new THREE.Shape();
  f.moveTo(-a + q, -b); f.lineTo(a - q, -b); f.quadraticCurveTo(a, -b, a, -b + q); f.lineTo(a, b - q); f.quadraticCurveTo(a, b, a - q, b);
  f.lineTo(-a + q, b); f.quadraticCurveTo(-a, b, -a, b - q); f.lineTo(-a, -b + q); f.quadraticCurveTo(-a, -b, -a + q, -b);
  const g = new THREE.ExtrudeGeometry(f, { depth: Math.max(0.001, h - 2 * biseau), bevelSize: biseau, bevelThickness: biseau, bevelSegments: 4, curveSegments: 8 });
  g.rotateX(-Math.PI / 2); g.translate(0, -h / 2 + biseau, 0); return g;
}
// Ne dessine que lorsque le canvas est à l'écran
export function boucle(canvas, dessine) {
  let vu = false, id = 0, avant = 0;
  const tour = (t) => { id = 0; const dt = Math.min(0.04, (t - avant) / 1000 || 0.016); avant = t; dessine(t / 1000, dt); if (vu && !document.hidden) id = requestAnimationFrame(tour); };
  const lance = () => { if (vu && !id && !document.hidden) id = requestAnimationFrame(tour); };
  new IntersectionObserver((v) => { vu = v[0].isIntersecting; lance(); }).observe(canvas);
  document.addEventListener("visibilitychange", lance);
}
