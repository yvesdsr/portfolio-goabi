// ─────────────────────────────────────────────────────────────
//  TOUT LE CONTENU MODIFIABLE DU SITE EST ICI.
//  Pour ajouter un projet : copie un bloc { … }, change les textes,
//  dépose l'image dans le dossier img/ (1200 px de large suffisent).
// ─────────────────────────────────────────────────────────────

const canva = "https://www.canva.com/design/DAHfBQANzn4/WbnPjapmaNNs0qLsbsn5nA/view#";

// Ton CV. Pour le changer, remplace le fichier media/CV-Yves-Desire-Goabi.pdf en gardant ce nom.
// Si cette ligne est vide (""), le bouton « Télécharger mon CV » reste caché.
export const cv = "media/CV-Yves-Desire-Goabi.pdf";

// Mots qui défilent à l'accueil, par ordre de priorité
export const metiers = ["UI/UX designer", "Designer de marque", "Développeur web", "Motion designer"];

// 1. UI/UX : chaque projet s'affiche dans un appareil.
//    ecran : "telephone" ou "ordinateur". images : les captures, dans l'ordre du parcours.
//    ecrans : (facultatif) le nom de chaque capture, pour afficher des onglets.
//    figma : le lien de partage du prototype. depart : l'écran sur lequel il s'ouvre.
const fichier = "https://www.figma.com/proto/Z6oNX9VvIQaeij2dn5D0EV/ORANGE-FIBRE-OPTIQUE?node-id=";
export const uiux = [
  {
    nom: "Barra", type: "Projet personnel, application mobile", titre: "Trouver un travail ou recruter, dans la même appli.",
    defi: "Après avoir postulé, un candidat ne sait pas toujours si sa candidature a été lue. En face, le recruteur doit trier les profils et trouver un créneau d’entretien.",
    reponse: "Une application pour la Côte d’Ivoire avec deux espaces reliés : le candidat cherche, postule et suit chaque étape ; le recruteur publie, présélectionne et fixe l’entretien.",
    ux: "Un choix de profil dès le départ, le salaire visible sur chaque offre, un suivi daté de la candidature et des créneaux libres ou pris repérables d’un coup d’œil.",
    role: "Conception UI/UX, logo et prototype animé de 50 écrans sur Figma",
    ecran: "telephone", images: ["img/barra-1.jpg", "img/barra-2.jpg", "img/barra-3.jpg"],
    figma: fichier + "1776-1034", depart: "1776-1034", fond: "#ffdcc7", encre: "#1f1b4d", accent: "#b03c00", surAccent: "#ffffff",
  },
  {
    nom: "Vivrio", type: "Projet personnel, application mobile", titre: "Le marché frais, livré jusqu’à ton repère.",
    defi: "Au marché, on achète au tas et on se retrouve grâce à un repère. Une application de courses classique, elle, demande un poids exact et une adresse précise.",
    reponse: "Une application de fruits et légumes pour Abidjan qui garde ces habitudes : on choisit son petit tas, son tas ou son grand tas, puis on se fait livrer « face à la pharmacie ».",
    ux: "Le poids affiché sous chaque tas, un repère à la place de l’adresse et des écrans prévus quand ça bloque : paiement refusé, panier vide, pas de réseau.",
    role: "Conception UI/UX, logo et prototype animé de 31 écrans sur Figma",
    ecran: "telephone", images: ["img/vivrio-1.jpg", "img/vivrio-2.jpg", "img/vivrio-3.jpg"],
    figma: fichier + "1759-2", depart: "1759-2", fond: "#b7d832", encre: "#14210a", accent: "#1f4d0e", surAccent: "#ffffff",
    // Photos sous licence CC BY 2.0 : ces crédits doivent rester visibles
    credits: [["olle svensson", "https://www.flickr.com/photos/ollesvensson/3114503026"], ["Nicholas Blumhardt", "https://www.flickr.com/photos/nblumhardt/6257266395"], ["netstrolling", "https://www.flickr.com/photos/netstrolling/16675193039", "https://www.flickr.com/photos/netstrolling/16241362833"], ["Darya Pino", "https://www.flickr.com/photos/summertomato/4836356585"], ["Vernon Chan", "https://www.flickr.com/photos/vernieman/5914419096"], ["Kurtis Garbutt", "https://www.flickr.com/photos/kjgarbutt/5066816705"], ["Milestoned", "https://www.flickr.com/photos/baccharus/4473792549"], ["Michelle Tribe", "https://www.flickr.com/photos/greencolander/2573073173"], ["Wicker Paradise", "https://www.flickr.com/photos/wicker-furniture/11475851684"], ["paz.ca", "https://www.flickr.com/photos/pazca/5757843225/"], ["Jon Åslund", "https://www.flickr.com/photos/jooon/4130972679"], ["NatalieMaynor", "https://www.flickr.com/photos/nataliemaynor/7402533370", "https://www.flickr.com/photos/nataliemaynor/7163983339"], ["McKay Savage", "https://www.flickr.com/photos/mckaysavage/3986240771"], ["Takanori Ishikawa", "https://www.flickr.com/photos/ishikawa_takanori/3279586833"], ["Fernando Guillen", "https://www.flickr.com/photos/d2clon/74717634"], ["Senado Federal", "https://www.flickr.com/photos/agenciasenado/15714731157"], ["C.E.I.P. Sambori", "https://www.flickr.com/photos/45579842@N07/4187619942"], ["TNS Sofres", "https://www.flickr.com/photos/124561666@N02/14211276648"], ["Miran Rijavec", "https://www.flickr.com/photos/miran/5620452522"], ["Mauro Parra-Miranda", "https://www.flickr.com/photos/mauropm/11879524916"], ["Dave Shafer", "https://www.flickr.com/photos/opera-nut/2991960746"], ["Ravi Sarma", "https://www.flickr.com/photos/ravisarma/15359082491"], ["Simon Gianoutsos", "https://www.flickr.com/photos/gianouts/5330763573"]],
  },
  {
    nom: "Cinérama", type: "Projet personnel, application mobile", titre: "Du choix du film au billet, simplement.",
    defi: "Permettre de choisir sa séance et ses places sans confusion sur les horaires, les disponibilités ou le prix.",
    reponse: "Un parcours mobile guidé qui réunit la sélection du film, le choix des sièges et l’accès au billet numérique.",
    ux: "Des séances lisibles, un plan de salle explicite et les informations essentielles regroupées. Une identité immersive, inspirée du cinéma.",
    role: "Conception UI/UX et prototype animé de 57 écrans sur Figma",
    ecran: "telephone", images: ["img/cinerama-1.jpg", "img/cinerama-2.jpg", "img/cinerama-3.jpg"],
    figma: fichier + "1811-1711", depart: "1811-1711", fond: "#3a0d4d", encre: "#ffffff", accent: "#ff4fa8",
  },
  {
    id: "maquette-ebrielle", nom: "Ébrielle", type: "Projet personnel, maquette de site web", titre: "Une boutique de perruques mise en scène comme un défilé.",
    defi: "Une perruque s’achète pour son volume et sa longueur. Une photo de face sur fond blanc ne montre ni l’un ni l’autre.",
    reponse: "Une boutique où l’on tourne autour de chaque modèle. Longueur, densité, tour de tête et dentelle se choisissent sur la même page, avec le prix.",
    ux: "Une silhouette qui montre où tombe la longueur, des tissages à comparer sur une tringle et des erreurs prévues à chaque étape de la commande.",
    role: "Conception UI/UX et prototype de 69 écrans sur Figma, pour ordinateur et téléphone",
    ecran: "ordinateur", seize10: true, images: ["ebrielle-1.jpg", "ebrielle-2.jpg", "ebrielle-3.jpg", "ebrielle-4.jpg"],
    ecrans: ["Défilé", "Fiche", "Pack", "Téléphone"],
    figma: fichier + "1862-6162", depart: "1862-6162", departTelephone: "1862-7382", site: "#site-ebrielle",
    fond: "#4a0d18", encre: "#fbeedd", accent: "#e6b566",
  },
  {
    nom: "Cortex", type: "Orange Summer Challenge 2026, interface web de supervision", titre: "Une vision claire du parcours fibre.",
    defi: "Suivre les installations et dépannages, identifier les blocages et disposer de preuves fiables pour valider les interventions.",
    reponse: "Un tableau de bord centralisant les demandes clients, l’avancement des missions et les justificatifs d’exécution.",
    ux: "Rendre les priorités visibles, clarifier les statuts et rapprocher les informations du terrain, pour fiabiliser la validation avant facturation.",
    role: "Conception UI/UX et prototypage Figma, au sein de l’équipe projet. La version montrée ici est une refonte visuelle personnelle, faite après le projet.",
    note: "Pour des raisons de confidentialité, seul le dashboard Orange est montré ici.",
    ecran: "ordinateur", seize10: true, images: ["cortex-nouveau-1.jpg", "cortex-nouveau-2.jpg", "cortex-nouveau-3.jpg", "cortex-nouveau-4.jpg"],
    ecrans: ["Vue d’ensemble", "Stocks", "Prévisions", "Carte"],
    figma: fichier + "1862-835", depart: "1862-835", fond: "#ff7900", encre: "#1a0b00", accent: "#1a0b00",
  },
];

// Bouton « tout mon travail de design »
export const canvaDesign = "https://canva.link/ku6wauh9weqghly";

// 2. Design : une étude de marque, puis des affiches
export const marque = {
  nom: "NexRaiz", titre: "Une marque créée dès le premier jour",
  texte: "Entreprise d’Abidjan spécialisée dans le capital humain. J’ai dessiné le logo, écrit la charte de 34 pages et décliné l’identité sur les documents institutionnels, commerciaux et administratifs, avant de piloter la communication.",
  images: [
    { src: "img/nexraiz-slogan.jpg", alt: "Visuel de marque : Raiz People, Raiz Teams" },
    { src: "img/nexraiz-logo.jpg", alt: "Logo NexRaiz" },
    { src: "img/nexraiz-couleur.jpg", alt: "Charte NexRaiz : couleur principale" },
    { src: "img/nexraiz-typo.jpg", alt: "Charte NexRaiz : typographie Poppins" },
    { src: "img/nexraiz-bureau.jpg", alt: "Logo NexRaiz en situation dans un bureau" },
  ],
};
// Chartes graphiques et brandings. Chaque projet s'ouvre dans une visionneuse.
//    pages : les titres des images, dans l'ordre. Les fichiers s'appellent img/branding/<dossier>-1.webp, -2.webp, etc.
export const chartes = [
  { nom: "NexRaiz", type: "Charte graphique", dossier: "nexraiz", principal: true, pages: ["Couverture", "Logo, version principale", "Zone de protection", "Typographie", "Couleur principale", "Couleur secondaire", "Gobelet et tasse", "Polo et casquette"] },
  { nom: "Cortex", type: "Identité visuelle, Orange Summer Challenge 2026", dossier: "cortex", pages: ["Logo sur orange", "Logo principal", "Symbole", "T-shirt de l’équipe", "Couleurs et typographies"] },
  { nom: "DigiKids", type: "Branding et charte graphique pour un client", dossier: "digikids", pages: ["Logo", "Structure du logo", "Éléments graphiques", "Palette de couleurs", "T-shirts", "Papeterie et autocollants", "Casquette et gourde", "Sac en toile"] },
  { nom: "AEJF", type: "Charte d’une ONG fictive, projet de fin de formation", dossier: "aejf", pages: ["Couverture", "Construction du logo", "Zone de protection", "Déclinaisons du logo", "Typographie", "Palette de couleurs", "Tasse", "Camion"] },
  { nom: "O’dabali", type: "Marque fictive, restaurant", dossier: "odabali", pages: ["Logo", "Déclinaisons du logo", "Motif de marque", "Boîte à repas", "Nappe", "Emballages", "Tasses", "Véhicule"] },
  { nom: "Akwaba", type: "Marque fictive, bière et packaging", dossier: "akwaba", pages: ["Logo", "Capsules", "Pack et story", "Vêtements", "Canette et verre", "Affichage et casquette", "Canettes en situation", "Casiers"] },
  { nom: "Arivo", type: "Marque fictive, location de voitures", dossier: "arivo", pages: ["Logo", "Versions du logo", "Porte-clés", "Application mobile", "Palette de couleurs", "Affiche urbaine", "Sac en toile", "Grand format"] },
];
export const affiches = [
  { nom: "Splash Friday", type: "Affiche de soirée", image: "img/affiche-splash.jpg" },
  { nom: "Match Day", type: "Affiche de sport, projet personnel", image: "img/affiche-match.jpg" },
  { nom: "C’est le week-end", type: "Visuel pour les réseaux", image: "img/affiche-weekend.jpg" },
  { nom: "Popular", type: "Affiche musicale, projet personnel", image: "img/affiche-popular.jpg" },
  { nom: "Friday Vibes", type: "Affiche de soirée", image: "img/affiche-friday.jpg" },
  { nom: "Rama Tabitha Nails", type: "Affiche d’onglerie", image: "img/affiche-rama.jpg" },
  { nom: "Lungu Boy", type: "Affiche musicale, projet personnel", image: "img/affiche-lungu.jpg" },
];

// 3. Développement web : ajoute tes projets ici, un bloc { nom, type, image, lien } par projet.
//    Tant que la liste est vide, la place reste réservée sur le site.
//    Avec « texte », la fiche est complète : texte, technos et boutons vers le site et sa maquette.
export const dev = [
  { id: "site-ebrielle", nom: "Ébrielle", type: "Boutique en ligne, marque fictive", image: "ebrielle-site.jpg",
    texte: "Sept perruques en 3D défilent devant un rideau de velours. On les fait tourner, on compose un pack de tissages et on va jusqu’à une commande de démonstration, sans vrai paiement.",
    technos: "HTML, CSS, JavaScript, Three.js, Blender",
    lien: "https://ebrielle-sg5d.vercel.app/", maquette: "#maquette-ebrielle" },
];

// 4. Motion design : « video » pour un fichier .mp4 (dossier media/)
export const motion = [
  { nom: "Cortex, le final", type: "Extrait du film présenté en finale", video: "media/cortex-final.mp4" },
];

export const parcours = [
  { date: "Juil. à nov. 2026", poste: "Stagiaire UI/UX et identité visuelle", lieu: "Orange Côte d’Ivoire", texte: "Le boîtier Cortex, les écrans des trois interfaces, la charte Cortex de 32 pages, le pitch deck et le film de la finale." },
  { date: "Févr. à juil. 2026", poste: "Infographiste, puis chargé de communication", lieu: "NexRaiz, Abidjan", texte: "La marque créée de zéro, la stratégie de communication, puis l’encadrement de deux stagiaires." },
  { date: "Sept. 2025 à févr. 2026", poste: "IA Product Creator, mention Très bien", lieu: "Simplon Côte d’Ivoire", texte: "Branding, storytelling, vidéo et rédaction avec l’IA." },
  { date: "Janv. à sept. 2025", poste: "Chargé de communication digitale", lieu: "GCAC COOP-CA", texte: "L’identité digitale et le site internet de la coopérative, et le suivi de plus de 600 producteurs sur le terrain." },
  { date: "2019 à 2022", poste: "Licence en informatique", lieu: "Université Nangui-Abrogoua", texte: "Développement web, algorithmique et systèmes : la base technique de mon travail de designer." },
];

// Certificats. Avec « lien », la carte ouvre la page de vérification ; sinon l'image s'agrandit.
export const certificats = [
  { nom: "Google Project Management", par: "Google, juillet 2025, 7 cours", image: "img/certif-projet.jpg", lien: "https://coursera.org/verify/professional-cert/KECK7X0F62HC" },
  { nom: "Principes fondamentaux du marketing digital", par: "Google, février 2026", image: "img/certif-marketing.jpg", lien: "https://skillshop.exceedlms.com/student/award/ZyKu9xHXConFxQgBWRZ3aKPw" },
  { nom: "Google AI Essentials", par: "Google, juin 2025", image: "img/certif-ia.jpg", lien: "https://coursera.org/verify/3EA35JFFMCI1" },
  { nom: "Google Prompting Essentials", par: "Google, juin 2025", image: "img/certif-prompt.jpg", lien: "https://coursera.org/verify/4DTONNWXQORO" },
  { nom: "Claude 101", par: "Anthropic", image: "img/certif-claude.jpg" },
  { nom: "Introduction to Claude Cowork", par: "Anthropic", image: "img/certif-cowork.jpg" },
];

// Boules 3D. « logo » vient de logos.js ; sans logo, le nom est écrit.
export const outils = [
  { nom: "Figma", logo: "figma", fond: "#ffffff", encre: "#a259ff" },
  { nom: "Canva", logo: "canva", fond: "#00b8c4", encre: "#ffffff" },
  { nom: "Photoshop", logo: "adobephotoshop", fond: "#001e36", encre: "#31a8ff" },
  { nom: "Illustrator", logo: "adobeillustrator", fond: "#330000", encre: "#ff9a00" },
  { nom: "CapCut", fond: "#ffffff", encre: "#0c0812" },
  { nom: "WordPress", logo: "wordpress", fond: "#ffffff", encre: "#21759b" },
  { nom: "HTML", logo: "html5", fond: "#ff6a2b", encre: "#ffffff" },
  { nom: "CSS", logo: "css3", fond: "#b9a2ff", encre: "#1b0f3a" },
  { nom: "JavaScript", logo: "javascript", fond: "#f7df1e", encre: "#15130a" },
];
