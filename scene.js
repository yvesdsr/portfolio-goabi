// Scène principale : accueil, à propos, puis bureau. La caméra suit le défilement.
import * as THREE from "three";
import { rendu, studio, calme, mobile } from "./outils3d.js";
import { personnage, bureau } from "./personnage.js";

const canvas = document.querySelector("#scene"), nom = document.querySelector("#nom");
const { lerp, clamp, smoothstep } = THREE.MathUtils;
const r = rendu(canvas), scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
scene.environment = studio(r, [["#8f63ff", 9, -5, 3, -4, 4, 7], ["#ff6a2b", 7, 6, 1, -3, 2.5, 6], ["#fff3e6", 2.2, 2, 6, 6, 6, 3], ["#6a4bd0", 1.3, -6, 0, 4, 4, 5]]);
r.shadowMap.enabled = !mobile; r.shadowMap.type = THREE.PCFSoftShadowMap;
const cle = new THREE.SpotLight("#fff1e2", 200, 0, 0.6, 0.8); cle.position.set(-2.6, 7, 6); cle.target.position.set(0, 2.2, 0.4);
cle.castShadow = true; cle.shadow.mapSize.set(1024, 1024); cle.shadow.bias = -0.0004; cle.shadow.normalBias = 0.03;
const violet = new THREE.PointLight("#8a5cff", 95), braise = new THREE.PointLight("#ff6a2b", 45);
violet.position.set(-3.2, 4.2, -2.8); braise.position.set(3.4, 3, -2);
scene.add(new THREE.HemisphereLight("#d9ccff", "#3a1a10", 0.45), cle, cle.target, violet, braise);

// Ombre douce au sol
const tache = document.createElement("canvas"); tache.width = tache.height = 256;
{ const c = tache.getContext("2d"), g = c.createRadialGradient(128, 128, 10, 128, 128, 128); g.addColorStop(0, "rgba(122,77,255,.32)"); g.addColorStop(0.5, "rgba(90,50,200,.13)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(0, 0, 256, 256); }
const sol = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), new THREE.MeshBasicMaterial({ toneMapped: false, map: new THREE.CanvasTexture(tache), transparent: true, depthWrite: false }));
sol.rotation.x = -Math.PI / 2; sol.position.set(0, 0.005, 0.9); scene.add(sol);

// Ce que montre l'écran : de vrais projets pour l'UI/UX, le design et le motion
const image = (src) => { const t = new THREE.TextureLoader().load(src); t.colorSpace = THREE.SRGBColorSpace; return t; };
function code() {
  const c = document.createElement("canvas"); c.width = 1024; c.height = 576; const x = c.getContext("2d");
  x.fillStyle = "#120b20"; x.fillRect(0, 0, 1024, 576); x.font = "600 32px ui-monospace,Menlo,Consolas,monospace";
  [["#c4b2ff", "const", "#fff", " regard = (souris) => {"], ["#fff", "  tete.rotation.y =", "#ff8a57", " souris.x * 0.6;"], ["#fff", "  tete.rotation.x =", "#ff8a57", " souris.y * 0.3;"], ["#fff", "};", "", ""], ["", "", "", ""], ["#c4b2ff", "addEventListener", "#ff8a57", "(\"pointermove\","], ["#fff", "  (e) => regard(position(e)));", "", ""], ["", "", "", ""], ["#8d7fb0", "// oui, c'est ce site", "", ""]].forEach(([a, t, b, u], i) => {
    const y = 74 + i * 54; x.fillStyle = "#57497a"; x.fillText(String(i + 1), 34, y); x.fillStyle = a || "#fff"; x.fillText(t, 92, y); x.fillStyle = b || "#fff"; x.fillText(u, 92 + x.measureText(t).width, y); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const film = Object.assign(document.createElement("video"), { src: "media/cortex-final.mp4", muted: true, loop: true, playsInline: true, preload: "metadata" });
const filmT = new THREE.VideoTexture(film); filmT.colorSpace = THREE.SRGBColorSpace;
const vues = [image("cortex-nouveau-1.jpg"), image("img/nexraiz-slogan.jpg"), code(), filmT];

const P = await personnage(), B = bureau();
const decor = new THREE.Group(); decor.add(B.groupe, P.chaise); scene.add(P.groupe, P.corps, decor);
B.ecran.material.map = vues[0];

// Étapes de caméra : azimut, distance, hauteur, cible y, cible z, décalage x et y (part de l'écran)
const poses = () => {
  const etroit = innerWidth / innerHeight < 0.85, large = innerWidth > 820;
  return etroit || !large
    ? [[0, 8.6, 3.2, 3.1, 0, 0, 0.12], [0.42, 11.5, 3.2, 3.1, 0, 0, 0.255], [-1.98, 18, 5, 1.7, 0.85, 0, 0.15]]
    : [[0, 5.5, 3.2, 3.02, 0, 0, 0], [0.5, 4.9, 3.2, 3.04, 0, -0.24, 0], [-1.98, 11.2, 4.4, 1.75, 0.85, -0.17, 0]];
};
let W = 0, H = 0, etapes = poses(), haut = {};
const mesure = () => {
  W = innerWidth; H = innerHeight; r.setSize(W, H, false); cam.aspect = W / H; etapes = poses();
  const y = (s) => document.querySelector(s).getBoundingClientRect().top + scrollY;
  haut = { apropos: y("#apropos"), metiers: y("#metiers"), projets: y("#projets") };
};
addEventListener("resize", mesure); new ResizeObserver(mesure).observe(document.querySelector("main")); mesure();

const souris = { x: 0, y: 0, vu: -9 }, tete = { x: 0, y: 0 };
addEventListener("pointermove", (e) => { souris.x = e.clientX / W * 2 - 1; souris.y = e.clientY / H * 2 - 1; souris.vu = performance.now() / 1000; }, { passive: true });
const articles = [...document.querySelectorAll("#metiers article")];
let actif = 0, s = scrollY, id = 0, avant = 0, cligne = 2;

function tour(ms) {
  id = 0; const t = ms / 1000, dt = Math.min(0.05, t - avant || 0.016); avant = t;
  s = calme ? scrollY : lerp(s, scrollY, 1 - Math.exp(-dt * 9));
  const a = smoothstep(s, haut.apropos - H * 0.95, haut.apropos - H * 0.05), b = smoothstep(s, haut.metiers - H * 0.85, haut.metiers - H * 0.1);
  const fin = smoothstep(s, haut.projets - H * 0.95, haut.projets - H * 0.35);
  const p = etapes[0].map((v, i) => lerp(lerp(v, etapes[1][i], a), etapes[2][i], b));
  cam.position.set(Math.sin(p[0]) * p[1], p[2], p[4] + Math.cos(p[0]) * p[1]); cam.lookAt(0, p[3], p[4]);
  cam.setViewOffset(W, H, -p[5] * W, p[6] * H, W, H); cam.updateProjectionMatrix();
  // La lumière de contour reste derrière lui, vue de la caméra
  violet.position.set(Math.sin(p[0] + 3.75) * 4, 4.2, Math.cos(p[0] + 3.75) * 4); braise.position.set(Math.sin(p[0] + 2.3) * 4, 2.8, Math.cos(p[0] + 2.3) * 4);
  cle.position.set(Math.sin(p[0] - 0.42) * 7, 5.4, Math.cos(p[0] - 0.42) * 7);

  P.corps.visible = b > 0.03; const op = 1 - smoothstep(b, 0.08, 0.4); P.tenue.forEach((x) => { x.visible = op > 0.01; x.material.opacity = op; x.castShadow = op > 0.5; });
  decor.visible = b > 0.02; decor.position.y = lerp(-3.4, 0, smoothstep(b, 0.05, 0.75)); sol.material.opacity = b;
  nom.style.opacity = String(1 - smoothstep(s, H * 0.25, H * 0.95)); nom.style.transform = `translateY(${-s * 0.22}px)`;
  canvas.style.opacity = String(1 - fin);

  // Métier au centre de l'écran
  let n = 0, d = 1e9; articles.forEach((x, i) => { const q = x.getBoundingClientRect(), e = Math.abs((q.top + q.bottom) / 2 - H / 2); if (e < d) { d = e; n = i; } });
  articles.forEach((x, i) => x.classList.toggle("vu", i === n));
  if (n !== actif) { actif = n; B.ecran.material.map = vues[n]; B.ecran.scale.x = 0.94; }
  if (n === 3 && b > 0.5 && fin < 1 && !calme) { if (film.paused) film.play().catch(() => {}); } else if (!film.paused) film.pause();
  B.ecran.scale.x = lerp(B.ecran.scale.x, 1, 0.15);

  // Regard : la souris, sinon un léger mouvement ; au bureau, il regarde l'écran
  const seul = t - souris.vu > 3.5, gx = seul && !calme ? Math.sin(t * 0.7) * 0.35 : souris.x, gy = seul && !calme ? Math.sin(t * 0.5) * 0.12 : souris.y;
  const suit = 1 - b, but = { y: suit * (gx * 0.62 + p[0] * 0.75) + b * (0.12 - (seul ? 0 : 0.35 * (1 - gx) * 0.4)), x: suit * gy * 0.32 + b * 0.1 };
  const k = calme ? 1 : 1 - Math.exp(-dt * 6); tete.y = lerp(tete.y, but.y, k); tete.x = lerp(tete.x, but.x, k);
  P.tete.rotation.set(tete.x, tete.y, -tete.y * 0.1);
  P.yeux.forEach((o) => { o.rotation.y = clamp((but.y - tete.y) * 1.2 + suit * gx * 0.22, -0.45, 0.45); o.rotation.x = 0.07 + clamp(but.x - tete.x + suit * gy * 0.16, -0.25, 0.25); });
  if (!calme) {
    cligne -= dt; const f = cligne < 0.16 ? Math.sin(Math.max(0, cligne) / 0.16 * Math.PI) : 0; if (cligne < 0) cligne = 2 + Math.random() * 3.5;
    P.paup.forEach((o) => (o.rotation.x = -0.4 + f * 1.2));
    const souffle = Math.sin(t * 1.7); P.buste.scale.set(1 + souffle * 0.006, 1 + souffle * 0.008, 0.68 * (1 + souffle * 0.014)); P.groupe.position.y = 3.38 + souffle * 0.01;
    P.mains.forEach((o, i) => { o.position.y = 1.93 + b * Math.max(0, Math.sin(t * 9 + i * 2.1)) * 0.035; o.rotation.x = b * Math.sin(t * 11 + i * 1.7) * 0.07; });
  }
  if (fin < 1) r.render(scene, cam);
  if (fin < 1 || scrollY < haut.projets) lance();
}
const lance = () => { if (!id && !document.hidden) id = requestAnimationFrame(tour); };
addEventListener("scroll", lance, { passive: true }); document.addEventListener("visibilitychange", lance);
lance(); canvas.style.transition = "none"; document.documentElement.dataset.scene = "prete";
window.__scene = { P, B, cam };
