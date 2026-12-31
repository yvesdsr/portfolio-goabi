import { canvaDesign, metiers, uiux, marque, affiches, dev, motion, parcours, certificats, outils } from "./contenu.js";
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const calme = matchMedia("(prefers-reduced-motion:reduce)").matches;
const e = (t = "") => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt()};`);

const embed = (p) => {
  const cle = p.figma.match(/proto\/([^/]+)\/([^?]+)/);
  return `https://embed.figma.com/proto/${cle[1]}/${cle[2]}?node-id=${p.depart}&starting-point-node-id=${p.depart.replace("-", "%3A")}&embed-host=portfolio&hide-ui=1&device-frame=0&scaling=${p.ecran === "telephone" ? "scale-down-width" : "scale-down"}&content-scaling=fixed`;
};
$("#uiux").innerHTML = uiux.map((p, n) => `
<article class="carte" style="background:${e(p.fond)};color:${e(p.encre)};--a:${e(p.accent)}">
  <div class="texte"><small>${e(p.type)}</small><h3>${e(p.nom)}</h3><strong>${e(p.titre)}</strong>
    <dl><dt>Le défi</dt><dd>${e(p.defi)}</dd><dt>Ma réponse</dt><dd>${e(p.reponse)}</dd><dt>L’apport UX</dt><dd>${e(p.ux)}</dd><dt>Mon rôle</dt><dd>${e(p.role)}</dd></dl>
    <div class="liens"><button class="bouton lancer" type="button" data-n="${n}">Essayer ${p.ecran === "telephone" ? "sur le téléphone" : "à l’écran"}</button><a class="bouton" href="${e(p.figma)}">Ouvrir dans Figma</a></div>
  </div>
  <div class="appareils ${e(p.ecran)}" data-n="${n}">${p.images.map((s, i) => `<button type="button" class="appareil" data-p="${i}" aria-label="${e(p.nom)}, écran ${i + 1} sur ${p.images.length}"><span class="verre"><img src="${e(s)}" alt="" loading="lazy"></span></button>`).join("")}</div>
</article>`).join("");

// Téléphones : un appui fait passer à l'écran suivant ; « Essayer » charge le vrai prototype Figma
$$(".appareils").forEach((bloc) => {
  const a = [...bloc.children], N = a.length; let i = 0;
  const place = () => a.forEach((x, k) => { const d = (k - i + N) % N; x.dataset.p = d === 0 ? 0 : d === 1 ? 1 : -1; });
  place(); a.forEach((x, k) => x.addEventListener("click", () => { i = k === i ? (i + 1) % N : k; place(); }));
  const p = uiux[bloc.dataset.n], bouton = $(`.lancer[data-n="${bloc.dataset.n}"]`), mot = bouton.textContent;
  const arrete = () => { bloc.classList.remove("actif"); bloc.querySelector("iframe")?.parentElement.remove(); bouton.textContent = mot; };
  bouton.addEventListener("click", () => {
    if (bloc.classList.contains("actif")) return arrete();
    const d = document.createElement("div"); d.className = "appareil"; d.dataset.p = 0;
    d.innerHTML = `<span class="verre"><em>Chargement du prototype</em><iframe title="Prototype ${e(p.nom)}" src="${e(embed(p))}" allowfullscreen></iframe></span>`;
    bloc.append(d); bloc.classList.add("actif"); bouton.textContent = "Fermer le prototype";
    bloc.scrollIntoView({ block: "center", behavior: calme ? "auto" : "smooth" });
  });
  // Là où les pages intégrées sont interdites (aperçu Claude), on revient aux captures
  document.addEventListener("securitypolicyviolation", (v) => { if (/frame|child|default/.test(v.effectiveDirective) && bloc.classList.contains("actif")) { arrete(); bouton.textContent = "Actif une fois le site en ligne"; bouton.disabled = true; } });
});

const piece = (p) => {
  const b = p.lien ? "a" : "div";
  const media = p.video
    ? `<video src="${e(p.video)}" muted loop playsinline ${calme ? "controls" : ""} aria-label="${e(p.nom)}"></video>`
    : `<img src="${e(p.image)}" alt="Réalisations pour ${e(p.nom)}" loading="lazy">`;
  return `<${b} class="piece${p.large ? " large" : ""}"${p.lien ? ` href="${e(p.lien)}"` : ""}>${media}<div><b>${e(p.nom)}</b><span>${e(p.type)}</span></div></${b}>`;
};
$("#marque").innerHTML = `<div class="mot"><h3>${e(marque.nom)}</h3><strong>${e(marque.titre)}</strong><p>${e(marque.texte)}</p></div>` + marque.images.map((i) => `<img src="${e(i.src)}" alt="${e(i.alt)}" loading="lazy">`).join("");
$("#affiches").innerHTML = affiches.map((p) => `<button type="button" class="piece affiche"><img src="${e(p.image)}" alt="Affiche ${e(p.nom)}" loading="lazy"><div><b>${e(p.nom)}</b><span>${e(p.type)}</span></div></button>`).join("");
$("#listeCertifs").innerHTML = certificats.map((c) => { const b = c.lien ? "a" : "button"; return `<${b} class="piece certif${c.lien ? "" : " agrandir"}" ${c.lien ? `href="${e(c.lien)}"` : 'type="button"'}><img src="${e(c.image)}" alt="Certificat ${e(c.nom)}" loading="lazy"><div><b>${e(c.nom)}</b><span>${e(c.par)}</span><u>${c.lien ? "Vérifier" : "Agrandir"}</u></div></${b}>`; }).join("");
const grand = $("#grand");
$$(".affiche,.agrandir").forEach((b) => b.addEventListener("click", () => { const i = b.querySelector("img"); grand.querySelector("img").src = i.src; grand.querySelector("img").alt = i.alt; grand.showModal(); }));
grand.addEventListener("click", () => grand.close());
$("#toutDesign").href = canvaDesign;
$("#dev").innerHTML = dev.length ? dev.map(piece).join("") : `
<div class="place"><pre>&lt;<em>projet</em> type="site web"&gt;
  en cours de préparation
&lt;/<em>projet</em>&gt;</pre><p>Mes projets web arrivent ici : sites en HTML, CSS, JavaScript et WordPress.</p></div>`;
$("#motion").innerHTML = motion.length ? motion.map(piece).join("") : `<div class="place"><p>Mes films arrivent ici.</p></div>`;
$("#ligne").innerHTML = parcours.map((p) => `<li><time>${e(p.date)}</time><div><h3>${e(p.poste)}</h3><em>${e(p.lieu)}</em><p>${e(p.texte)}</p></div></li>`).join("");
$("#listeOutils").innerHTML = outils.map((o) => `<li>${e(o.nom)}</li>`).join("");

// Métier qui se transforme
{
  const role = $("#role"); let i = 0;
  if (!calme) setInterval(() => {
    if (scrollY > innerHeight || document.hidden) return;
    const lettres = (t) => [...t].map((c, k) => `<i style="animation-delay:${k * 18}ms">${e(c)}</i>`).join("");
    role.innerHTML = lettres(role.textContent); role.classList.add("part");
    setTimeout(() => { role.classList.remove("part"); role.innerHTML = lettres(metiers[i = (i + 1) % metiers.length]); }, 560);
  }, 3200);
}

// Ligne du parcours qui s'allume
const li = $$("#ligne li"), ligne = $("#ligne"), tete = $("header");
const defile = () => {
  tete.classList.toggle("pose", scrollY > innerHeight * 0.7);
  const r = ligne.getBoundingClientRect(), y = innerHeight * 0.62;
  ligne.style.setProperty("--p", Math.max(0, Math.min(1, (y - r.top) / r.height)));
  li.forEach((l) => l.classList.toggle("vu", l.getBoundingClientRect().top < y));
};
addEventListener("scroll", defile, { passive: true }); defile();

const lecture = new IntersectionObserver((v) => v.forEach((x) => x.isIntersecting && !calme ? x.target.play().catch(() => {}) : x.target.pause()));
$$("video").forEach((v) => lecture.observe(v));

// Cartes qui s'inclinent sous la souris
if (matchMedia("(hover:hover)").matches && !calme) $$(".piece").forEach((c) => {
  c.addEventListener("pointermove", (ev) => {
    const r = c.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width - 0.5, y = (ev.clientY - r.top) / r.height - 0.5;
    c.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateZ(14px)`;
  });
  c.addEventListener("pointerleave", () => (c.style.transform = ""));
});

$("#copier").addEventListener("click", async (ev) => {
  try { await navigator.clipboard.writeText("snowdenyves@gmail.com"); ev.target.textContent = "Adresse copiée"; }
  catch { ev.target.textContent = "Copie impossible, adresse ci-dessus"; }
});
