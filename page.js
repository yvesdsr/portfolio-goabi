import { cv, canvaDesign, metiers, uiux, marque, chartes, affiches, dev, motion, parcours, certificats, outils } from "./contenu.js";
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const calme = matchMedia("(prefers-reduced-motion:reduce)").matches;
const e = (t = "") => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt()};`);

const embed = (p, depart = p.depart, tel = p.ecran === "telephone") => {
  const cle = p.figma.match(/proto\/([^/]+)\/([^?]+)/);
  return `https://embed.figma.com/proto/${cle[1]}/${cle[2]}?node-id=${depart}&starting-point-node-id=${depart.replace("-", "%3A")}&embed-host=portfolio&hide-ui=1&device-frame=0&scaling=${tel ? "scale-down-width" : "scale-down"}&content-scaling=fixed`;
};
// Orange en orange, NexRaiz en bleu, dans le parcours
const marques = (t) => e(t).replace(/Orange/g, '<b class="orange">Orange</b>').replace(/NexRaiz/g, '<b class="nexraiz">NexRaiz</b>');
$("#uiux").innerHTML = uiux.map((p, n) => `
<article class="carte"${p.id ? ` id="${e(p.id)}"` : ""} style="background:${e(p.fond)};color:${e(p.encre)};--a:${e(p.accent)}${p.surAccent ? `;--fa:${e(p.surAccent)}` : ""}">
  <div class="texte"><small>${e(p.type)}</small><h3>${e(p.nom)}</h3><strong>${e(p.titre)}</strong>
    <dl><dt>Le défi</dt><dd>${e(p.defi)}</dd><dt>Ma réponse</dt><dd>${e(p.reponse)}</dd><dt>L’apport UX</dt><dd>${e(p.ux)}</dd><dt>Mon rôle</dt><dd>${e(p.role)}</dd></dl>${p.note ? `<p class="note">${e(p.note)}</p>` : ""}${p.credits ? `<details class="credits"><summary>Crédits photos</summary><p>Photos Flickr, recadrées et détourées, sous licence <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a> : ${p.credits.map(([a, ...u]) => u.map((x, i) => `<a href="${e(x)}">${e(a)}${u.length > 1 ? ` (${i + 1})` : ""}</a>`).join(", ")).join(", ")}.</p></details>` : ""}
    <div class="liens"><button class="bouton lancer" type="button" data-n="${n}">Essayer ${p.ecran === "telephone" ? "sur le téléphone" : "à l’écran"}</button>${p.departTelephone ? `<button class="bouton surTel" type="button" data-n="${n}">Essayer sur le téléphone</button>` : ""}<a class="bouton" href="${e(p.figma)}">Ouvrir dans Figma</a>${p.site ? `<a class="bouton" href="${e(p.site)}">Voir le site</a>` : ""}</div>
  </div>
  <div class="appareils ${e(p.ecran)}${p.seize10 ? " seize10" : ""}" data-n="${n}">${p.images.map((s, i) => `<button type="button" class="appareil" data-p="${i}" aria-label="${e(p.nom)}, écran ${i + 1} sur ${p.images.length}"><span class="verre"><img src="${e(s)}" alt="" loading="lazy"></span></button>`).join("")}${p.ecrans ? `<div class="onglets">${p.ecrans.map((s, i) => `<button type="button" data-i="${i}">${e(s)}</button>`).join("")}</div>` : ""}</div>
</article>`).join("");

// Téléphones : un appui fait passer à l'écran suivant ; « Essayer » charge le vrai prototype Figma
$$(".appareils").forEach((bloc) => {
  const a = [...bloc.querySelectorAll(".appareil")], onglets = [...bloc.querySelectorAll(".onglets button")], N = a.length; let i = 0;
  const place = () => a.forEach((x, k) => { const d = (k - i + N) % N; x.dataset.p = d === 0 ? 0 : d === 1 ? 1 : -1; onglets[k]?.setAttribute("aria-pressed", d === 0); });
  place(); a.forEach((x, k) => x.addEventListener("click", () => { i = k === i ? (i + 1) % N : k; place(); }));
  onglets.forEach((x, k) => x.addEventListener("click", () => { i = k; place(); }));
  const p = uiux[bloc.dataset.n], bouton = $(`.lancer[data-n="${bloc.dataset.n}"]`), mot = bouton.textContent, tel = $(`.surTel[data-n="${bloc.dataset.n}"]`), motTel = tel?.textContent;
  const arrete = () => { bloc.classList.remove("actif"); bloc.querySelector("iframe")?.parentElement.remove(); bouton.textContent = mot; if (tel) { tel.textContent = motTel; bloc.classList.replace("telephone", p.ecran); } };
  const lance = (b, depart, enTel) => {
    const dejaCeluiCi = b.textContent === "Fermer le prototype";
    if (bloc.classList.contains("actif")) arrete();
    if (dejaCeluiCi) return;
    if (enTel) bloc.classList.replace(p.ecran, "telephone");
    const d = document.createElement("div"); d.className = "appareil"; d.dataset.p = 0;
    d.innerHTML = `<span class="verre"><em>Chargement du prototype</em><iframe title="Prototype ${e(p.nom)}" src="${e(embed(p, depart, enTel))}" allowfullscreen></iframe></span>`;
    bloc.append(d); bloc.classList.add("actif"); b.textContent = "Fermer le prototype";
    bloc.scrollIntoView({ block: "center", behavior: calme ? "auto" : "smooth" });
  };
  bouton.addEventListener("click", () => lance(bouton, p.depart, p.ecran === "telephone"));
  tel?.addEventListener("click", () => lance(tel, p.departTelephone, true));
  // Là où les pages intégrées sont interdites (aperçu Claude), on revient aux captures
  document.addEventListener("securitypolicyviolation", (v) => { if (/frame|child|default/.test(v.effectiveDirective) && bloc.classList.contains("actif")) { arrete(); bouton.textContent = "Actif une fois le site en ligne"; bouton.disabled = true; if (tel) tel.disabled = true; } });
});

const piece = (p) => {
  if (p.texte) return `<article class="piece projet"${p.id ? ` id="${e(p.id)}"` : ""}><a href="${e(p.lien)}"><img src="${e(p.image)}" alt="Page d’accueil du site ${e(p.nom)}" loading="lazy"></a><div><b>${e(p.nom)}</b><span>${e(p.type)}</span><p>${e(p.texte)}</p><p class="technos">${e(p.technos)}</p><a class="bouton plein" href="${e(p.lien)}">Ouvrir le site</a>${p.maquette ? `<a class="bouton" href="${e(p.maquette)}">Voir la maquette</a>` : ""}</div></article>`;
  const b = p.lien ? "a" : "div";
  const media = p.video
    ? `<video src="${e(p.video)}" muted loop playsinline ${calme ? "controls" : ""} aria-label="${e(p.nom)}"></video>`
    : `<img src="${e(p.image)}" alt="Réalisations pour ${e(p.nom)}" loading="lazy">`;
  return `<${b} class="piece${p.large ? " large" : ""}"${p.lien ? ` href="${e(p.lien)}"` : ""}>${media}<div><b>${e(p.nom)}</b><span>${e(p.type)}</span></div></${b}>`;
};
$("#marque").innerHTML = `<div class="mot"><h3>${e(marque.nom)}</h3><strong>${e(marque.titre)}</strong><p>${e(marque.texte)}</p><button type="button" class="bouton ouvrir" data-livre="${chartes.findIndex((c) => c.principal)}">Feuilleter la charte</button></div>` + marque.images.map((i) => `<img src="${e(i.src)}" alt="${e(i.alt)}" loading="lazy">`).join("");
$("#chartes").innerHTML = chartes.map((c, n) => c.principal ? "" : `<button type="button" class="piece affiche ouvrir" data-livre="${n}"><img src="img/branding/${e(c.dossier)}-1.webp" alt="${e(c.nom)}, ${e(c.pages[0])}" loading="lazy"><div><b>${e(c.nom)}</b><span>${e(c.type)}</span></div></button>`).join("");
$("#affiches").innerHTML = affiches.map((p) => `<button type="button" class="piece affiche"><img src="${e(p.image)}" alt="Affiche ${e(p.nom)}" loading="lazy"><div><b>${e(p.nom)}</b><span>${e(p.type)}</span></div></button>`).join("");
$("#listeCertifs").innerHTML = certificats.map((c) => { const b = c.lien ? "a" : "button"; return `<${b} class="piece certif${c.lien ? "" : " agrandir"}" ${c.lien ? `href="${e(c.lien)}"` : 'type="button"'}><img src="${e(c.image)}" alt="Certificat ${e(c.nom)}" loading="lazy"><div><b>${e(c.nom)}</b><span>${e(c.par)}</span><u>${c.lien ? "Vérifier" : "Agrandir"}</u></div></${b}>`; }).join("");
const grand = $("#grand");
$$("#affiches .affiche,.agrandir").forEach((b) => b.addEventListener("click", () => { const i = b.querySelector("img"); grand.querySelector("img").src = i.src; grand.querySelector("img").alt = i.alt; grand.showModal(); }));
grand.addEventListener("click", () => grand.close());
$("#toutDesign").href = canvaDesign;
if (cv) $$(".cv").forEach((b) => { b.href = cv; b.hidden = false; });
$("#dev").innerHTML = dev.length ? dev.map(piece).join("") : `
<div class="place"><pre>&lt;<em>projet</em> type="site web"&gt;
  en cours de préparation
&lt;/<em>projet</em>&gt;</pre><p>Mes projets web arrivent ici : sites en HTML, CSS, JavaScript et WordPress.</p></div>`;
$("#motion").innerHTML = motion.length ? motion.map(piece).join("") : `<div class="place"><p>Mes films arrivent ici.</p></div>`;
$("#ligne").innerHTML = parcours.map((p) => `<li><time>${e(p.date)}</time><div><h3>${e(p.poste)}</h3><em>${marques(p.lieu)}</em><p>${marques(p.texte)}</p></div></li>`).join("");
$("#listeOutils").innerHTML = outils.map((o) => `<li>${e(o.nom)}</li>`).join("");

// Visionneuse des chartes : les images ne se chargent qu'à l'ouverture
{
  const livre = $("#livre"), bande = $("#livrePages"); let c, i = 0;
  const titre = () => { $("#livreTitre").textContent = `${c.pages[i]}, ${i + 1} sur ${c.pages.length}`; $("#livreAvant").disabled = !i; $("#livreApres").disabled = i === c.pages.length - 1; };
  const charge = () => [...bande.children].forEach((x, k) => { if (Math.abs(k - i) < 2 && !x.src) x.src = x.dataset.src; });
  const va = (k) => { i = Math.max(0, Math.min(c.pages.length - 1, k)); charge(); titre(); bande.scrollTo({ left: i * bande.clientWidth, behavior: calme ? "auto" : "smooth" }); };
  $$(".ouvrir").forEach((b) => b.addEventListener("click", () => {
    c = chartes[b.dataset.livre]; i = 0; $("#livreNom").textContent = c.nom; $("#livreType").textContent = c.type;
    bande.innerHTML = c.pages.map((t, k) => `<img data-src="img/branding/${e(c.dossier)}-${k + 1}.webp" alt="${e(c.nom)}, ${e(t)}">`).join("");
    livre.showModal(); bande.scrollLeft = 0; charge(); titre(); bande.focus();
  }));
  $("#livreAvant").addEventListener("click", () => va(i - 1)); $("#livreApres").addEventListener("click", () => va(i + 1));
  $("#livreFermer").addEventListener("click", () => livre.close());
  livre.addEventListener("click", (v) => v.target === livre && livre.close());
  livre.addEventListener("keydown", (v) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[v.key]; if (d) { v.preventDefault(); va(i + d); } });
  let pause; bande.addEventListener("scroll", () => { clearTimeout(pause); pause = setTimeout(() => { const k = Math.round(bande.scrollLeft / bande.clientWidth); if (k !== i) { i = k; charge(); titre(); } }, 90); }, { passive: true });
}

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
