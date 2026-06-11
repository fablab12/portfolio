/* ---------- DATA ---------- */
const skills = ["Go (Golang)","Java","JavaScript","HTML","CSS","Bash","Node.js","MySQL","API REST","Git"];

/* Icônes SVG par type (utilisées quand pas de capture d'écran) */
const icons = {
  script:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="8 9 5 12 8 15"/><polyline points="16 9 19 12 16 15"/><line x1="13" y1="7" x2="11" y2="17"/></svg>',
  web:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z"/></svg>',
  jeu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="7" width="20" height="11" rx="3"/><line x1="7" y1="11" x2="7" y2="14"/><line x1="5.5" y1="12.5" x2="8.5" y2="12.5"/><circle cx="16.5" cy="11.5" r="1"/><circle cx="18.5" cy="13.5" r="1"/></svg>',
  reseau:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="8.5" y="14" width="7" height="7" rx="1.5"/><path d="M6.5 10v2.5a1.5 1.5 0 0 0 1.5 1.5h4a1.5 1.5 0 0 0 1.5-1.5V10"/><line x1="12" y1="14" x2="12" y2="10"/></svg>'
};
const typeLabel = {script:"Script · Dev",web:"Web",jeu:"Jeu",reseau:"Réseau · Infra"};

/* Projets */
const projects = [
  {
    title:"Projet-Red", type:"script", role:"Projet Go",
    desc:"RPG textuel jouable entièrement en console : gestion d'un personnage et de ses statistiques (HP, force, vitesse…), inventaire à slots, achats au Marché du Soleil, forge au Four et combats contre des monstres générés aléatoirement.",
    tags:["Go","CLI","bufio","Logique de jeu"],
    github:"https://github.com/paul23jj/projet-red_red_face"
  },
  {
    title:"GoQuiz", type:"script", role:"Projet Go",
    desc:"Application de quiz interactive en ligne de commande développée en Go. Trois thèmes (Informatique, Cybersécurité, IA & Data Science), système de scoring et niveaux de progression avec des fonctions réutilisables partagées entre les quiz.",
    tags:["Go","CLI","Scoring","Architecture modulaire"],
    github:"https://github.com/paul23jj/Goquiz-ronds"
  },
  {
    title:"Puissance 4 — Kavtiv", type:"jeu", role:"Projet d'équipe",
    desc:"Une version revisitée du Puissance 4 avec des commandes entièrement personnalisables et un ton humoristique assumé, pour rendre l'expérience de jeu plus fun et originale.",
    tags:["Go","Jeu","Logique de grille"],
    github:"https://github.com/paul23jj/PUISSANCE4-Kavtiv"
  },
  {
    title:"Choubigroup — Groupie Tracker", type:"web", role:"Front + Back",
    desc:"Bibliothèque Pokémon connectée à une API : développement complet du front et du back pour rechercher et filtrer l'ensemble des Pokémon par nom, classe et autres critères.",
    tags:["API","Front","Back","JavaScript"],
    github:"https://github.com/AM3X-svg/choubigroup_groupie_tracker"
  },
  {
    title:"FurryLand", type:"web", role:"Frontend",
    desc:"Boutique e-commerce de masques et costumes fursuit/kemono. En binôme, j'ai pris en charge tout le frontend : catalogue de 20 produits, panier persistant, favoris, comptes utilisateurs et commandes, branchés sur une API REST (Node/Express + MySQL).",
    tags:["HTML","CSS","JavaScript","API REST","MySQL"],
    github:"https://github.com/paul23jj/livrables-boutique-js-FurryLand",
    doc:"README technique complet"
  },
  {
    title:"Yboost", type:"web", role:"Projet d'équipe",
    desc:"Reproduction quasi identique de la page e-commerce de Bershka avec un front intégrant les visuels, puis intégration de l'API Stripe pour simuler des paiements avec de fausses cartes bancaires.",
    tags:["HTML","CSS","JavaScript","Stripe API"],
    github:"https://github.com/paul23jj/Projet-Yboost"
  },
  {
    title:"MYWI", type:"web", role:"Projet multi-pôles",
    desc:"Application de gestion de stock commandée par un client réel, conçue avec plusieurs pôles de l'école. Destinée aux fleet admins, propriétaires de yachts et membres d'équipage en mer, elle permet de gérer tout le stock même hors connexion.",
    tags:["Application","Gestion de stock","Mode hors-ligne","Travail client"],
    github:"https://github.com/Shibler0/MYWI"
  },
  {
    title:"Pwitter", type:"web", role:"Frontend",
    desc:"Forum collaboratif mêlant l'esprit de Twitter et de Reddit, avec une identité visuelle bien à nous. Réalisé en binôme, je me suis chargé de toute la partie frontend.",
    tags:["HTML","CSS","JavaScript","Forum"],
    github:"https://github.com/Emrick-R/Livrables_forum_Pwitter"
  },
  {
    title:"48HChronos", type:"jeu", role:"Challenge 48h · Équipe",
    desc:"Jeu d'énigmes web conçu en 48h pour une équipe adverse. Le joueur explore plusieurs pages, résout des énigmes (faux site, cadenas, tableau périodique…) avant une montée d'eau qui sert de chronomètre et un combat final face à un canard devenu hostile.",
    tags:["HTML","CSS","JavaScript","Game design"],
    github:"https://github.com/papageek06/48Hchronos"
  },
  {
    title:"Farod — Routeur d'entreprise", type:"reseau", role:"Infrastructure réseau",
    desc:"Maquette d'infrastructure d'entreprise : segmentation du réseau en zones (RH, comptabilité, technique, serveurs, visiteurs) via VLANs, routeur logiciel open source assurant adressage, pare-feu et services. DHCP, DNS interne, portail captif et VPN pour l'accès distant sécurisé.",
    tags:["pfSense / OPNsense","VLAN","DHCP","DNS","VPN","Réseau"],
    github:"https://github.com/fablab12/projet-farod",
    doc:"Documentation d'architecture"
  }
];

/* ---------- RENDER SKILLS ---------- */
document.getElementById('skills').innerHTML = skills.map(s =>
  `<span class="skill"><span class="pip"></span>${s}</span>`
).join('');

/* ---------- RENDER PROJECTS ---------- */
const codeIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>';
const docIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="width:15px;height:15px"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>';

document.getElementById('projectGrid').innerHTML = projects.map(p => `
  <article class="pcard">
    <div class="pcard-media">${icons[p.type]}</div>
    <div class="pcard-body">
      <span class="ptype t-${p.type}">${typeLabel[p.type]}</span>
      <h3>${p.title}</h3>
      <span class="role">${p.role}</span>
      <p class="desc">${p.desc}</p>
      <div class="tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
      ${p.doc ? `<span class="doc-badge">${docIcon} ${p.doc}</span>` : ''}
      <div class="pcard-actions">
        <a class="btn btn-primary" href="${p.github}" target="_blank" rel="noopener">${codeIcon} Voir le code</a>
      </div>
    </div>
  </article>
`).join('');

/* ---------- MOBILE MENU ---------- */
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

/* ---------- SCROLL REVEAL ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold:0.12 });

document.querySelectorAll('.reveal').forEach(el => io.observe(el));
/* les cartes projet sont générées en JS : on les anime aussi */
document.querySelectorAll('.pcard').forEach((el,i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = (i % 3) * 0.08 + 's';
  io.observe(el);
});
