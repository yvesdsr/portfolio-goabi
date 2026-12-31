// Boules des outils et touches de clavier « GOABI »
import * as THREE from "three";
import { rendu, studio, boucle, pave, mobile, calme } from "./outils3d.js";
import { outils } from "./contenu.js";
import { logos } from "./logos.js";

const taille = (c, r, cam) => { const f = () => { const w = c.clientWidth, h = c.clientHeight; if (!w) return; r.setSize(w, h, false); cam.aspect = w / h; cam.userData.f?.(); cam.updateProjectionMatrix(); }; new ResizeObserver(f).observe(c); f(); };
const rayon = (c, cam) => { const R = new THREE.Raycaster(), p = new THREE.Vector2(9, 9); return { p, R, lit(e) { const q = c.getBoundingClientRect(); p.set((e.clientX - q.left) / q.width * 2 - 1, 1 - (e.clientY - q.top) / q.height * 2); R.setFromCamera(p, cam); return R; } }; };

{ // ── Boules ──
  const c = document.querySelector("#boules"), r = rendu(c), S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, 2, 1, 60);
  cam.position.z = 21; S.environment = studio(r, [["#fff6ee", 5, 0, 7, 4, 9, 4], ["#8f63ff", 9, -7, 0, -1, 3, 8], ["#ff6a2b", 6, 7, -2, -1, 3, 7]]);
  const l = new THREE.DirectionalLight("#ffffff", 1.6); l.position.set(2, 6, 6); S.add(l);
  const peau = (o) => {
    const k = document.createElement("canvas"); k.width = 1024; k.height = 512; const x = k.getContext("2d"); x.fillStyle = o.fond; x.fillRect(0, 0, 1024, 512); x.fillStyle = o.encre;
    for (const u of [256, 768]) {
      if (o.logo) { x.save(); x.translate(u, 256); x.scale(7.6, 7.6); x.translate(-12, -12); x.fill(new Path2D(logos[o.logo]), "nonzero"); x.restore(); }
      else { x.font = "800 62px Archivo,Arial,sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(o.nom, u, 256); }
    }
    const t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.28, clearcoat: 0.7, clearcoatRoughness: 0.2 });
  };
  const g = new THREE.SphereGeometry(1, 48, 32), mats = outils.map(peau), N = mobile ? 18 : 27, B = [];
  for (let i = 0; i < N; i++) { const m = new THREE.Mesh(g, mats[i % mats.length]), R = [1.12, 0.92, 0.76][i / mats.length | 0] ?? 0.9; m.scale.setScalar(R); m.rotation.y = i % 2 ? Math.PI : 0; const a = i * 2.4; m.position.set(Math.cos(a) * 1.2 * Math.sqrt(i), Math.sin(a) * 0.8 * Math.sqrt(i), Math.sin(i * 5) * 1.4); S.add(m); B.push({ m, R, v: new THREE.Vector3(), o: new THREE.Vector3(), q0: m.quaternion.clone() }); }
  let large = 1; cam.userData.f = () => { large = Math.min(1.9, Math.max(0.55, cam.aspect * 0.75)); cam.position.z = cam.aspect < 1 ? 21 : 19; };
  taille(c, r, cam);
  const ra = rayon(c, cam), doigt = new THREE.Vector3(99, 99, 0), av = new THREE.Vector3(), plan = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), d = new THREE.Vector3(), q = new THREE.Quaternion();
  const bouge = (e) => ra.lit(e).ray.intersectPlane(plan, doigt); c.addEventListener("pointermove", bouge); c.addEventListener("pointerdown", bouge); for (const n of ["pointerleave", "pointerup", "pointercancel"]) c.addEventListener(n, (e) => (e.pointerType !== "mouse" || n === "pointerleave") && doigt.set(99, 99, 0));
  boucle(c, (t, dt) => {
    for (const b of B) { const p = b.m.position; b.v.x -= p.x / large * 5 * dt; b.v.y -= p.y * 6.5 * dt; b.v.z -= p.z * 9 * dt; b.v.multiplyScalar(Math.exp(-dt * 1.3)); }
    for (let i = 0; i < N; i++) {
      const a = B[i];
      for (let j = i + 1; j < N; j++) { const b = B[j]; d.subVectors(b.m.position, a.m.position); const L = d.length() || 0.01, k = a.R + b.R - L; if (k > 0) { d.divideScalar(L); a.m.position.addScaledVector(d, -k / 2); b.m.position.addScaledVector(d, k / 2); const w = b.v.dot(d) - a.v.dot(d); if (w < 0) { a.v.addScaledVector(d, w * 0.75); b.v.addScaledVector(d, -w * 0.75); } } }
      if (doigt.x < 90) { d.subVectors(a.m.position, doigt); const L = d.length() || 0.01, k = a.R + 1.25 - L; if (k > 0) { d.divideScalar(L); a.m.position.addScaledVector(d, k * 0.6); a.v.addScaledVector(d, k * 9); } }
      a.v.clampLength(0, 16); a.m.position.addScaledVector(a.v, dt);
      // Roule avec sa vitesse, puis ramène doucement son logo de face
      d.set(-a.v.y, a.v.x, 0); const w = d.length(); if (w > 0.05) a.m.quaternion.premultiply(q.setFromAxisAngle(d.divideScalar(w), w * dt / a.R * 0.6)); a.m.quaternion.slerp(a.q0, 1 - Math.exp(-dt * 1.1));
    }
    r.render(S, cam);
  });
}

{ // ── Touches GOABI ──
  const c = document.querySelector("#touches"), r = rendu(c), S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 2.5, 1, 60);
  S.environment = studio(r, [["#ffffff", 4, 0, 8, 2, 10, 5], ["#c4b2ff", 5, -8, 2, 2, 3, 6], ["#ffd2b8", 3, 8, 2, 2, 3, 6]]);
  r.shadowMap.enabled = !mobile; r.shadowMap.type = THREE.PCFSoftShadowMap;
  const l = new THREE.DirectionalLight("#fff", 2.4); l.position.set(-4, 9, 5); l.castShadow = true; Object.assign(l.shadow.camera, { left: -8, right: 8, top: 5, bottom: -5 }); l.shadow.mapSize.set(1024, 1024); l.shadow.normalBias = 0.03; S.add(l);
  const sol = new THREE.Mesh(new THREE.PlaneGeometry(40, 20), new THREE.ShadowMaterial({ color: "#5a1600", opacity: 0.4 })); sol.rotation.x = -Math.PI / 2; sol.position.y = -0.62; sol.receiveShadow = true; S.add(sol);
  const socle = new THREE.Mesh(pave(11.6, 0.5, 2.7, 0.5, 0.12), new THREE.MeshPhysicalMaterial({ color: "#1a1128", roughness: 0.45, clearcoat: 0.4 })); socle.position.y = -0.36; socle.castShadow = socle.receiveShadow = true; S.add(socle);
  const T = [..."GOABI"].map((h, i) => {
    const G = new THREE.Group(); G.position.x = (i - 2) * 2.2; const couleur = ["#c4b2ff", "#f7f3ff", "#f7f3ff", "#f7f3ff", "#7a4dff"][i], enc = i === 4 ? "#ffffff" : "#1a1128";
    const g = pave(2.02, 1.05, 2.02, 0.34, 0.14), p = g.attributes.position; for (let k = 0; k < p.count; k++) { const f = 1 - 0.13 * (p.getY(k) + 0.52); p.setX(k, p.getX(k) * f); p.setZ(k, p.getZ(k) * f); } g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ color: couleur, roughness: 0.38, clearcoat: 0.5 })); m.castShadow = m.receiveShadow = true; m.userData.i = i;
    const k = document.createElement("canvas"); k.width = k.height = 256; const t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const ecrit = () => { const x = k.getContext("2d"); x.clearRect(0, 0, 256, 256); x.fillStyle = enc; x.font = "900 190px Archivo,Arial,sans-serif"; x.textAlign = "center"; x.textBaseline = "alphabetic"; x.fillText(h, 128, 196); t.needsUpdate = true; }; ecrit(); document.fonts?.load("900 190px Archivo").then(ecrit).catch(() => {});
    const n = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.25), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.6 })); n.rotation.x = -Math.PI / 2; n.position.y = 0.531; G.add(m, n); S.add(G);
    return { G, m, y: 0.45, vy: 0, bas: 0 };
  });
  cam.userData.f = () => { const z = Math.max(1, 2.6 / cam.aspect); cam.position.set(0, 8.4 * z, 9.3 * z); cam.lookAt(0, -0.35, 0); }; taille(c, r, cam);
  const ra = rayon(c, cam); let sous = -1;
  const vise = (e) => { const h = ra.lit(e).intersectObjects(T.map((k) => k.m))[0]; sous = h ? h.object.userData.i : -1; }; c.addEventListener("pointermove", vise); c.addEventListener("pointerdown", vise); for (const n of ["pointerleave", "pointercancel"]) c.addEventListener(n, () => (sous = -1)); c.addEventListener("pointerup", (e) => e.pointerType !== "mouse" && (sous = -1));
  addEventListener("keydown", (e) => { const i = "goabi".indexOf(e.key?.toLowerCase()); if (i >= 0 && e.key.length === 1) T[i].bas = 0.22; });
  boucle(c, (t, dt) => {
    T.forEach((k, i) => { k.bas -= dt; const vague = calme ? 0 : Math.max(0, Math.sin(t * 1.6 - i * 0.55) - 0.9) * 2.4, but = sous === i || k.bas > 0 ? 0.12 : 0.45 - vague; k.vy += ((but - k.y) * 420 - k.vy * 22) * dt; k.y += k.vy * dt; k.G.position.y = k.y; });
    r.render(S, cam);
  });
}
