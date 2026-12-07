const anglais = document.documentElement.lang == "en";
const mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const textes = anglais ? {
  precedent: "← previous",
  suivant: "next →",
  copie: "copied!",
  selection: "select the text",
  videoAbsente: "The video was not found in the portfolio folder.",
  voirYoutube: "Watch on YouTube ↗",
  video: "Video",
  photo: "Photo"
} : {
  precedent: "← précédent",
  suivant: "suivant →",
  copie: "copié !",
  selection: "sélectionne le texte",
  videoAbsente: "La vidéo n'a pas été trouvée dans le dossier du portfolio.",
  voirYoutube: "Voir sur YouTube ↗",
  video: "Vidéo",
  photo: "Photo"
};

const rubriques = anglais ? [
  { id: "apropos", icone: "avatar", titre: "About me", sousTitre: "My profile" },
  { id: "projets", icone: "terminal", titre: "My projects", sousTitre: "What I have built" },
  { id: "parcours", icone: "toque", titre: "My background", sousTitre: "Education and experience" },
  { id: "sport", icone: "ballon", titre: "Sport", sousTitre: "American football and rugby" },
  { id: "contact", icone: "enveloppe", titre: "Contact", sousTitre: "Get in touch" },
  { id: "competences", icone: "puce", titre: "Skills", sousTitre: "With proof" },
  { id: "cyber", icone: "cadenas", titre: "Cybersecurity", sousTitre: "What I am learning" },
  { id: "jeux", icone: "manette", titre: "Video games", sousTitre: "Unity and web games" }
] : [
  { id: "apropos", icone: "avatar", titre: "Qui suis-je ?", sousTitre: "Mon profil" },
  { id: "projets", icone: "terminal", titre: "Mes projets", sousTitre: "Ce que j'ai réalisé" },
  { id: "parcours", icone: "toque", titre: "Mon parcours", sousTitre: "Formation et expériences" },
  { id: "sport", icone: "ballon", titre: "Sport", sousTitre: "Football américain et rugby" },
  { id: "contact", icone: "enveloppe", titre: "Contact", sousTitre: "Me joindre" },
  { id: "competences", icone: "puce", titre: "Compétences", sousTitre: "Avec des preuves" },
  { id: "cyber", icone: "cadenas", titre: "Cybersécurité", sousTitre: "Ce que j'apprends" },
  { id: "jeux", icone: "manette", titre: "Jeux vidéo", sousTitre: "Unity et jeux web" }
];

function retenirRubrique(id) {
  try { sessionStorage.setItem("derniereRubrique", id); } catch (e) {}
}
function lireRubrique() {
  try {
    const id = sessionStorage.getItem("derniereRubrique");
    sessionStorage.removeItem("derniereRubrique");
    return id;
  } catch (e) {
    return null;
  }
}

const lignesDeCode = [
  "const joueur = new Joueur();",
  "for (let i = 0; i < 10; i++)",
  "if (rayon < 50) gameOver();",
  "def main():",
  "print('hello world')",
  "SELECT * FROM etudiants;",
  "git commit -m 'fix'",
  "function update(dt) {",
  "return true;",
  "while (enJeu) {",
  "console.log(score);",
  "import numpy as np",
  "#include <iostream>",
  "std::cout << x;",
  "let vies = 3;",
  "echo $nom;",
  "public void Start()",
  "document.querySelector()",
  "npm install three",
  "x = x + 1",
  "else { pause(); }",
  "ctx.fillRect(0, 0, w, h);",
  "class Brique extends Mesh",
  "socket.emit('move', pos);",
  "session_start();",
  "INSERT INTO panier VALUES"
];

const canvasMatrix = document.getElementById("matrix");
const ctx = canvasMatrix.getContext("2d");
let taille = 16;
let colonnes = [];

function ligneAuHasard() {
  return lignesDeCode[Math.floor(Math.random() * lignesDeCode.length)];
}

function nouvelleColonne(debutEnHaut) {
  return {
    texte: ligneAuHasard(),
    lettre: 0,
    y: debutEnHaut ? -Math.floor(Math.random() * 30) : -Math.floor(Math.random() * (innerHeight / taille)),
    vitesse: 0.4 + Math.random() * 0.6
  };
}

function initMatrix() {
  canvasMatrix.width = innerWidth;
  canvasMatrix.height = innerHeight;
  taille = innerWidth < 600 ? 13 : 16;
  colonnes = [];
  const nb = Math.ceil(innerWidth / taille);
  for (let i = 0; i < nb; i++) {
    colonnes.push(nouvelleColonne(false));
  }
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, innerWidth, innerHeight);
}

let dernierFrameMatrix = 0;

function dessinerMatrix(temps) {
  requestAnimationFrame(dessinerMatrix);

  if (temps - dernierFrameMatrix < 33) return;
  dernierFrameMatrix = temps;

  ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
  ctx.fillRect(0, 0, innerWidth, innerHeight);
  ctx.font = taille + "px monospace";
  ctx.textBaseline = "top";


  for (let i = 0; i < colonnes.length; i++) {
    const col = colonnes[i];
    if (Math.random() > col.vitesse) continue;

    const x = i * taille;

    if (col.y >= 0) {
      if (col.lettre > 0) {
        const avant = col.texte[col.lettre - 1];
        ctx.fillStyle = "black";
        ctx.fillRect(x, (col.y - 1) * taille, taille, taille);
        ctx.fillStyle = "#12e07a";
        ctx.fillText(avant, x, (col.y - 1) * taille);
      }
      const lettre = col.texte[col.lettre];
      if (lettre && lettre != " ") {
        ctx.fillStyle = "#d6ffe6";
        ctx.fillText(lettre, x, col.y * taille);
      }
      col.lettre++;
    }
    col.y++;

    if (col.lettre >= col.texte.length) {
      col.texte = ligneAuHasard();
      col.lettre = 0;
      col.y += 2 + Math.floor(Math.random() * 6);
    }

    if (col.y * taille > innerHeight) {
      colonnes[i] = nouvelleColonne(true);
    }
  }
}

initMatrix();
requestAnimationFrame(dessinerMatrix);
window.addEventListener("resize", initMatrix);

if (document.getElementById("scene")) {
  lancerMenu();
} else {
  lancerSousPage();
}

function lancerSousPage() {
  const idPage = document.body.dataset.rubrique;
  const num = rubriques.findIndex((r) => r.id == idPage);

  function allerAuMenu(e) {
    if (e) e.preventDefault();
    retenirRubrique(idPage);
    document.body.classList.add("depart");
    setTimeout(() => {
      window.location.href = "../index.html";
    }, 350);
  }

  document.querySelectorAll("a.vers-menu").forEach((a) => {
    a.addEventListener("click", allerAuMenu);
  });

  window.addEventListener("keydown", (e) => {
    if (e.key == "Escape") allerAuMenu();
  });

  const suite = document.querySelector(".suite");
  if (suite && num != -1) {
    const avant = rubriques[(num - 1 + rubriques.length) % rubriques.length];
    const apres = rubriques[(num + 1) % rubriques.length];
    suite.innerHTML =
      '<a href="' + avant.id + '.html">' + textes.precedent + '<b>' + avant.titre + '</b></a>' +
      '<a href="' + apres.id + '.html">' + textes.suivant + '<b>' + apres.titre + '</b></a>';

    suite.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        document.body.classList.add("depart");
        setTimeout(() => {
          window.location.href = a.getAttribute("href");
        }, 350);
      });
    });
  }

  dechiffrerTitre();
  if (num != -1) iconeEnTete(rubriques[num].icone);
  ajouterPied();
  revelerAuDefilement();

  document.querySelectorAll(".video[data-youtube]").forEach(lancerVideo);
  document.querySelectorAll(".diaporama").forEach(lancerDiaporama);
  lancerVisionneuse();

  document.querySelectorAll("[data-copier]").forEach((bouton) => {
    bouton.addEventListener("click", () => {
      const texte = bouton.dataset.copier;
      const ancien = bouton.textContent;
      navigator.clipboard.writeText(texte).then(() => {
        bouton.textContent = textes.copie;
        setTimeout(() => { bouton.textContent = ancien; }, 1500);
      }).catch(() => {
        bouton.textContent = textes.selection;
      });
    });
  });

  window.addEventListener("pageshow", () => {
    document.body.classList.remove("depart");
  });
}

function dechiffrerTitre() {
  const titre = document.querySelector(".tete h1");
  if (!titre || mouvementReduit) return;
  const signes = "01<>/{}[]=;#$*+_-";
  const noeuds = [];
  const marcheur = document.createTreeWalker(titre, NodeFilter.SHOW_TEXT);
  while (marcheur.nextNode()) {
    noeuds.push({ noeud: marcheur.currentNode, texte: marcheur.currentNode.textContent });
  }
  let rang = 0;
  noeuds.forEach((n) => {
    n.depart = rang;
    rang += n.texte.length;
  });
  const debut = performance.now();
  const duree = 500 + rang * 38;

  function etape(maintenant) {
    const avance = (maintenant - debut) / duree;
    noeuds.forEach((n) => {
      let sortie = "";
      for (let i = 0; i < n.texte.length; i++) {
        const c = n.texte[i];
        const seuil = (n.depart + i) / rang;
        if (c == " " || avance >= seuil * 0.85 + 0.15) sortie += c;
        else sortie += signes[Math.floor(Math.random() * signes.length)];
      }
      n.noeud.textContent = sortie;
    });
    if (avance < 1) requestAnimationFrame(etape);
    else noeuds.forEach((n) => { n.noeud.textContent = n.texte; });
  }
  requestAnimationFrame(etape);
}

function iconeEnTete(nom) {
  const tete = document.querySelector(".tete");
  if (!tete || !window.THREE || tete.classList.contains("avec-photo")) return;

  const toile = document.createElement("canvas");
  toile.className = "icone-tete";
  toile.setAttribute("aria-hidden", "true");
  tete.classList.add("avec-icone");
  tete.appendChild(toile);

  const renderer = new THREE.WebGLRenderer({ canvas: toile, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setClearColor(0x000000, 0);
  renderer.outputEncoding = THREE.sRGBEncoding;
  const icones = fabriquerIcones(renderer);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 0.15, 3.4);
  scene.add(new THREE.AmbientLight(0x9affc8, 0.5));
  const l1 = new THREE.DirectionalLight(0xffffff, 0.95);
  l1.position.set(3, 5, 6);
  scene.add(l1);
  const l2 = new THREE.DirectionalLight(0x19ff8c, 0.6);
  l2.position.set(-4, -3, 3);
  scene.add(l2);

  const icone = icones[nom]();
  const support = new THREE.Group();
  support.add(icone.groupe);
  scene.add(support);

  const boite = new THREE.Box3().setFromObject(icone.groupe);
  const centre = boite.getCenter(new THREE.Vector3());
  const dim = boite.getSize(new THREE.Vector3());
  icone.groupe.position.sub(centre);
  support.scale.setScalar(1.25 / Math.max(dim.x, dim.y, dim.z, 0.001));

  let visible = true;
  new IntersectionObserver((entrees) => {
    visible = entrees[0].isIntersecting;
  }).observe(toile);

  function taille() {
    const cote = toile.clientWidth;
    if (cote) renderer.setSize(cote, cote, false);
  }
  taille();
  window.addEventListener("resize", taille);

  const horloge = new THREE.Clock();
  let apparition = 0;
  let attente = 0;
  function boucle() {
    requestAnimationFrame(boucle);
    if (!visible || document.hidden) return;
    attente += horloge.getDelta();
    if (attente < 1 / 30) return;
    const dt = Math.min(attente, 0.05);
    attente = 0;
    const t = horloge.elapsedTime;
    apparition = Math.min(1, apparition + dt * 1.6);
    const a = 1 - Math.pow(1 - apparition, 3);
    support.rotation.y = mouvementReduit ? 0.5 : t * 0.7 + (1 - a) * 2.5;
    support.rotation.x = Math.sin(t * 0.8) * 0.12;
    support.position.y = Math.sin(t * 1.3) * 0.05;
    support.scale.setScalar((1.25 / Math.max(dim.x, dim.y, dim.z, 0.001)) * a);
    icone.anim(t, 0.35 + 0.35 * Math.sin(t * 1.2));
    renderer.render(scene, camera);
  }
  boucle();
}

function ajouterPied() {
  const page = document.querySelector("main.page");
  if (!page || document.querySelector(".pied")) return;
  const script = document.querySelector('script[src*="main.js"]');
  const base = script ? script.src : location.href;
  const cv = new URL(anglais ? "cv/CV_GAILLARD_Edgar_EN.pdf" : "cv/CV_GAILLARD_Edgar_FR.pdf", base).href;
  const pied = document.createElement("footer");
  pied.className = "pied";
  pied.innerHTML =
    '<div class="pied-liens">' +
    '<a href="https://github.com/edggaillard-pixel" target="_blank" rel="noopener">GitHub ↗</a>' +
    '<a href="https://www.linkedin.com/in/edgar-gaillard/" target="_blank" rel="noopener">LinkedIn ↗</a>' +
    '<a href="' + cv + '" download>' + (anglais ? "Resume ↓" : "CV ↓") + '</a>' +
    '<a href="mailto:edg.gaillard@gmail.com">edg.gaillard@gmail.com</a>' +
    '</div>' +
    '<p>© 2026 Edgar Gaillard · ' + (anglais ? "computer science student, looking for an internship" : "étudiant en BUT Informatique, en recherche de stage") + '</p>';
  page.appendChild(pied);
}

function revelerAuDefilement() {
  if (mouvementReduit || !("IntersectionObserver" in window)) return;
  const elements = document.querySelectorAll(".page .carte, .page .section > h2, .page .frise li");
  const observateur = new IntersectionObserver((entrees) => {
    entrees.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("vu");
      observateur.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  elements.forEach((el) => {
    const freres = el.parentElement ? Array.from(el.parentElement.children).filter((x) => x.matches(".carte")) : [];
    const rang = freres.indexOf(el);
    if (rang > 0) el.style.transitionDelay = (rang % 2) * 90 + "ms";
    el.classList.add("a-reveler");
    observateur.observe(el);
  });
}

function environnementIcones(renderer) {
  if (renderer.environnementIcones) return renderer.environnementIcones;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const studio = new THREE.Scene();
  studio.background = new THREE.Color(0x010604);
  const boite = new THREE.BoxGeometry(1, 1, 1);
  const panneaux = [
    [0, 6, 1, 9, 0.3, 7, 0xffffff],
    [-6, 1, 3, 0.3, 5, 5, 0x19ff8c],
    [6, 0.5, 3, 0.3, 4, 4, 0xa6ffd0],
    [0, -3, 6, 7, 1.2, 0.3, 0x0d7a42],
    [0, 2, -6, 9, 4, 0.3, 0x0e3324],
    [3, 3, 6, 2, 2, 0.3, 0xffffff]
  ];
  panneaux.forEach(([x, y, z, l, h, p, couleur]) => {
    const m = new THREE.Mesh(boite, new THREE.MeshBasicMaterial({ color: couleur }));
    m.position.set(x, y, z);
    m.scale.set(l, h, p);
    studio.add(m);
  });
  const texture = pmrem.fromScene(studio, 0.035).texture;
  pmrem.dispose();
  renderer.environnementIcones = texture;
  return texture;
}

function fabriquerIcones(renderer) {
  const env = renderer ? environnementIcones(renderer) : null;

  function matiere(options) {
    const m = new THREE.MeshPhysicalMaterial(options);
    if (env) m.envMap = env;
    return m;
  }

  const neon = matiere({ color: 0x14f080, emissive: 0x00843a, emissiveIntensity: 0.28, metalness: 0.2, roughness: 0.24, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 0.55 });
  const satin = matiere({ color: 0x0fb862, emissive: 0x005a28, emissiveIntensity: 0.25, metalness: 0.1, roughness: 0.5, clearcoat: 0.3, envMapIntensity: 0.45 });
  const sombre = matiere({ color: 0x03100a, metalness: 0.6, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 0.6 });
  const chrome = matiere({ color: 0xc8f5dc, metalness: 1, roughness: 0.16, envMapIntensity: 1.1 });
  const blanc = matiere({ color: 0xeefff5, emissive: 0x9affc8, emissiveIntensity: 0.1, roughness: 0.32, clearcoat: 0.6, envMapIntensity: 0.5 });
  const lueur = new THREE.MeshBasicMaterial({ color: 0x9dffcc, toneMapped: false });

  function objet(geometrie, materiau, x = 0, y = 0, z = 0) {
    const m = new THREE.Mesh(geometrie, materiau);
    m.position.set(x, y, z);
    return m;
  }

  function formeArrondie(l, h, r) {
    const s = new THREE.Shape();
    const x = -l / 2;
    const y = -h / 2;
    r = Math.max(0.0005, Math.min(r, l / 2, h / 2));
    s.moveTo(x + r, y);
    s.lineTo(x + l - r, y);
    s.quadraticCurveTo(x + l, y, x + l, y + r);
    s.lineTo(x + l, y + h - r);
    s.quadraticCurveTo(x + l, y + h, x + l - r, y + h);
    s.lineTo(x + r, y + h);
    s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r);
    s.quadraticCurveTo(x, y, x + r, y);
    return s;
  }

  function arrondi(l, h, p, r, biseau) {
    const b = biseau !== undefined ? biseau : Math.min(r, p / 2) * 0.9;
    const geo = new THREE.ExtrudeGeometry(formeArrondie(l - b * 2, h - b * 2, r - b), {
      depth: Math.max(0.001, p - b * 2),
      bevelEnabled: b > 0,
      bevelThickness: b,
      bevelSize: b,
      bevelSegments: 4,
      curveSegments: 10
    });
    geo.center();
    return geo;
  }

  function extrusion(forme, p, b) {
    const geo = new THREE.ExtrudeGeometry(forme, {
      depth: Math.max(0.001, p - b * 2),
      bevelEnabled: true,
      bevelThickness: b,
      bevelSize: b,
      bevelSegments: 4,
      curveSegments: 24
    });
    geo.center();
    return geo;
  }

  function baguette(a, b, r, materiau) {
    const d = new THREE.Vector3().subVectors(b, a);
    const m = objet(new THREE.CylinderGeometry(r, r, d.length(), 12), materiau);
    m.position.copy(a).addScaledVector(d, 0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    return m;
  }

  function tour(points, segments) {
    return new THREE.LatheGeometry(points.map(([x, y]) => new THREE.Vector2(x, y)), segments || 48);
  }

  const icones = {};

  icones.avatar = function () {
    const g = new THREE.Group();

    const buste = objet(tour([[0, -0.5], [0.33, -0.5], [0.41, -0.47], [0.44, -0.38], [0.43, -0.24], [0.37, -0.12], [0.24, -0.05], [0.12, -0.02], [0, -0.02]], 56), neon);
    buste.scale.z = 0.62;
    const col = objet(new THREE.TorusGeometry(0.125, 0.028, 16, 40), blanc, 0, -0.03, 0);
    col.rotation.x = Math.PI / 2;
    col.scale.y = 0.75;
    const cou = objet(new THREE.CylinderGeometry(0.08, 0.095, 0.1, 24), satin, 0, 0.02, 0);
    const badge = objet(arrondi(0.13, 0.08, 0.02, 0.02), lueur, 0.16, -0.24, 0.255);
    badge.rotation.y = 0.35;

    const tete = new THREE.Group();
    tete.position.y = 0.25;
    tete.add(objet(new THREE.SphereGeometry(0.21, 48, 32), neon));
    const visiere = objet(new THREE.CylinderGeometry(0.214, 0.214, 0.065, 48, 1, true, -1.15, 2.3), lueur, 0, 0.01, 0);
    visiere.material = lueur.clone();
    visiere.material.side = THREE.DoubleSide;
    tete.add(visiere);
    tete.add(objet(new THREE.SphereGeometry(0.03, 16, 12), chrome, 0.205, 0.01, -0.02));
    tete.add(objet(new THREE.SphereGeometry(0.03, 16, 12), chrome, -0.205, 0.01, -0.02));

    const orbite = new THREE.Group();
    orbite.rotation.set(1.2, 0, 0.25);
    orbite.add(objet(new THREE.TorusGeometry(0.56, 0.006, 8, 120), lueur));
    const satellite = objet(new THREE.SphereGeometry(0.035, 16, 12), lueur, 0.56, 0, 0);
    orbite.add(satellite);
    const anneau = new THREE.Group();
    anneau.add(orbite);

    g.add(buste, col, cou, badge, tete, anneau);

    return {
      groupe: g,
      anim(t, survol) {
        tete.position.y = 0.25 + Math.sin(t * 2) * 0.015 * (1 + survol * 2);
        tete.rotation.y = Math.sin(t * 0.8) * 0.25 * (0.4 + survol);
        orbite.rotation.z = t * (0.7 + survol * 2.2);
        anneau.rotation.y = Math.sin(t * 0.5) * 0.3;
      }
    };
  };

  icones.terminal = function () {
    const g = new THREE.Group();

    const toile = document.createElement("canvas");
    toile.width = 512;
    toile.height = 320;
    const c = toile.getContext("2d");
    const texture = new THREE.CanvasTexture(toile);
    texture.encoding = THREE.sRGBEncoding;
    texture.anisotropy = 4;
    const lignes = ["$ npm run dev", "> edgar.gaillard", "> stage 2027"];
    const total = lignes.reduce((n, l) => n + l.length, 0);
    let dernier = -1;

    function dessiner(n, curseur) {
      const fond = c.createRadialGradient(256, 160, 20, 256, 160, 320);
      fond.addColorStop(0, "#06301c");
      fond.addColorStop(1, "#010a06");
      c.fillStyle = fond;
      c.fillRect(0, 0, 512, 320);
      c.font = "bold 42px monospace";
      c.textBaseline = "top";
      c.shadowColor = "#19ff8c";
      c.shadowBlur = 10;
      let reste = n;
      let x = 26;
      let y = 22;
      for (let i = 0; i < lignes.length; i++) {
        const morceau = lignes[i].slice(0, Math.max(0, reste));
        c.fillStyle = lignes[i].startsWith("$") ? "#d6ffe6" : "#19ff8c";
        c.fillText(morceau, 26, 30 + i * 92);
        if (reste > 0) {
          x = 26 + c.measureText(morceau).width;
          y = 30 + i * 92;
        }
        reste -= lignes[i].length;
      }
      if (curseur) {
        c.fillStyle = "#d6ffe6";
        c.fillRect(x + 6, y + 2, 22, 42);
      }
      c.shadowBlur = 0;
      c.fillStyle = "rgba(0, 0, 0, 0.22)";
      for (let l = 0; l < 320; l += 4) c.fillRect(0, l, 512, 2);
      texture.needsUpdate = true;
    }
    dessiner(0, true);

    const ecran = new THREE.Group();
    ecran.position.y = 0.1;
    ecran.add(objet(arrondi(1.04, 0.7, 0.07, 0.07), sombre));
    ecran.add(objet(new THREE.PlaneGeometry(0.95, 0.6), new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }), 0, 0, 0.036));
    ecran.add(objet(arrondi(0.62, 0.42, 0.12, 0.08), sombre, 0, 0.02, -0.075));
    ecran.add(objet(new THREE.SphereGeometry(0.012, 12, 8), lueur, 0.46, -0.315, 0.034));
    const bordLumineux = objet(arrondi(1.0, 0.012, 0.012, 0.005, 0), lueur, 0, -0.338, 0.03);
    ecran.add(bordLumineux);

    const bras = objet(arrondi(0.09, 0.26, 0.05, 0.02), chrome, 0, -0.34, -0.09);
    bras.rotation.x = -0.18;
    const socle = objet(new THREE.CylinderGeometry(0.24, 0.26, 0.03, 48), chrome, 0, -0.475, -0.05);
    socle.scale.z = 0.55;

    const clavier = new THREE.Group();
    clavier.position.set(0, -0.47, 0.25);
    clavier.rotation.x = 0.1;
    clavier.add(objet(arrondi(0.74, 0.03, 0.22, 0.015), sombre));
    const geoTouche = arrondi(0.052, 0.018, 0.048, 0.008, 0.006);
    for (let r = 0; r < 3; r++) {
      for (let k = 0; k < 11; k++) {
        clavier.add(objet(geoTouche, r == 1 && k == 5 ? lueur : blanc, -0.3 + k * 0.06, 0.022, -0.065 + r * 0.062));
      }
    }

    g.add(ecran, bras, socle, clavier);

    return {
      groupe: g,
      anim(t, survol) {
        const avance = Math.floor((t * (12 + survol * 18)) % (total + 24));
        const n = Math.min(avance, total);
        const curseur = Math.floor(t * (2 + survol * 4)) % 2 == 0;
        const cle = n * 2 + (curseur ? 1 : 0);
        if (cle != dernier) {
          dernier = cle;
          dessiner(n, curseur);
        }
      }
    };
  };

  icones.toque = function () {
    const g = new THREE.Group();

    const calotte = objet(tour([[0.27, -0.3], [0.295, -0.22], [0.32, -0.1], [0.335, 0.02], [0.33, 0.09]], 56), sombre, 0, 0, 0);
    calotte.material = sombre.clone();
    calotte.material.side = THREE.DoubleSide;
    const liseret = objet(new THREE.TorusGeometry(0.272, 0.016, 12, 64), neon, 0, -0.295, 0);
    liseret.rotation.x = Math.PI / 2;

    const dessus = new THREE.Group();
    const plateau = objet(arrondi(0.98, 0.98, 0.045, 0.04), neon, 0, 0.115, 0);
    plateau.rotation.x = Math.PI / 2;
    const bordPlateau = objet(arrondi(0.99, 0.99, 0.012, 0.04, 0.004), lueur, 0, 0.09, 0);
    bordPlateau.rotation.x = Math.PI / 2;
    dessus.add(plateau, bordPlateau);
    dessus.add(objet(new THREE.SphereGeometry(0.045, 24, 16), chrome, 0, 0.145, 0));

    const cordon = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.15, 0),
      new THREE.Vector3(0.18, 0.148, 0.03),
      new THREE.Vector3(0.36, 0.142, -0.01),
      new THREE.Vector3(0.49, 0.13, 0)
    ]);
    dessus.add(objet(new THREE.TubeGeometry(cordon, 32, 0.009, 8, false), blanc));

    const pompon = new THREE.Group();
    pompon.position.set(0.49, 0.13, 0);
    pompon.add(baguette(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, -0.17, 0), 0.008, blanc));
    pompon.add(objet(new THREE.CylinderGeometry(0.022, 0.03, 0.05, 20), chrome, 0, -0.19, 0));
    const geoFrange = new THREE.CylinderGeometry(0.0055, 0.0045, 0.13, 6);
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const f = objet(geoFrange, i % 3 == 0 ? lueur : blanc, Math.cos(a) * 0.02, -0.275, Math.sin(a) * 0.02);
      f.rotation.set(Math.sin(a) * 0.12, 0, -Math.cos(a) * 0.12);
      pompon.add(f);
    }
    dessus.add(pompon);
    dessus.rotation.y = Math.PI / 4;

    g.add(calotte, liseret, dessus);
    g.rotation.x = 0.45;

    return {
      groupe: g,
      anim(t, survol) {
        pompon.rotation.z = Math.sin(t * 3) * 0.18 * (0.4 + survol * 1.6);
        pompon.rotation.x = Math.cos(t * 2.3) * 0.08 * (0.4 + survol * 1.6);
      }
    };
  };

  icones.ballon = function () {
    const g = new THREE.Group();

    const L = 0.5;
    const R = 0.3;
    const rayon = (u) => R * Math.pow(Math.max(0, 1 - u * u), 0.8);
    function profil(u0, u1, gonfle) {
      const pts = [];
      for (let i = 0; i <= 28; i++) {
        const u = u0 + (u1 - u0) * (i / 28);
        pts.push([rayon(u) * gonfle, u * L]);
      }
      return pts;
    }

    const cuir = matiere({ color: 0x12d474, emissive: 0x005a28, emissiveIntensity: 0.28, metalness: 0.05, roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.3, envMapIntensity: 0.5 });
    const tourne = new THREE.Group();
    tourne.add(objet(tour(profil(-1, 1, 1), 64), cuir));
    tourne.add(objet(tour(profil(0.56, 0.68, 1.008), 64), blanc));
    tourne.add(objet(tour(profil(-0.68, -0.56, 1.008), 64), blanc));

    for (const a of [Math.PI / 2, Math.PI, -Math.PI / 2]) {
      const pts = [];
      for (let i = 0; i <= 30; i++) {
        const u = -0.96 + 1.92 * (i / 30);
        const r = rayon(u) * 1.004;
        pts.push(new THREE.Vector3(Math.sin(a) * r, u * L, Math.cos(a) * r));
      }
      tourne.add(objet(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.004, 6, false), sombre));
    }

    const ptsLacet = [];
    for (let i = 0; i <= 16; i++) {
      const u = -0.3 + 0.6 * (i / 16);
      ptsLacet.push(new THREE.Vector3(0, u * L, rayon(u) + 0.008));
    }
    tourne.add(objet(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ptsLacet), 32, 0.011, 8, false), blanc));
    for (let k = 0; k < 8; k++) {
      const u = -0.26 + (0.52 * k) / 7;
      const z = rayon(u) + 0.012;
      const lacet = baguette(new THREE.Vector3(-0.045, u * L, z - 0.006), new THREE.Vector3(0.045, u * L, z - 0.006), 0.01, blanc);
      tourne.add(lacet);
    }

    const oriente = new THREE.Group();
    oriente.rotation.z = Math.PI / 2 + 0.45;
    oriente.add(tourne);
    g.add(oriente);

    return {
      groupe: g,
      anim(t, survol) {
        tourne.rotation.y = Math.sin(t * 0.9) * 0.6 + survol * t * 6;
        oriente.rotation.x = Math.sin(t * 0.7) * 0.12;
      }
    };
  };

  icones.enveloppe = function () {
    const g = new THREE.Group();

    const dos = objet(arrondi(1, 0.64, 0.04, 0.04), sombre, 0, 0, -0.045);

    const lettre = new THREE.Group();
    lettre.add(objet(arrondi(0.86, 0.56, 0.012, 0.02, 0.004), blanc));
    lettre.add(objet(arrondi(0.22, 0.03, 0.006, 0.01, 0.002), neon, -0.27, 0.2, 0.008));
    for (let i = 0; i < 4; i++) {
      const largeur = i == 3 ? 0.36 : 0.66;
      lettre.add(objet(arrondi(largeur, 0.02, 0.005, 0.008, 0.002), sombre, -0.33 + largeur / 2, 0.11 - i * 0.065, 0.008));
    }
    lettre.add(objet(new THREE.TorusGeometry(0.035, 0.007, 8, 32), neon, 0.3, -0.18, 0.008));

    const formePoche = new THREE.Shape();
    formePoche.moveTo(-0.48, -0.3);
    formePoche.lineTo(0.48, -0.3);
    formePoche.lineTo(0.48, 0.28);
    formePoche.lineTo(0.03, -0.01);
    formePoche.quadraticCurveTo(0, -0.03, -0.03, -0.01);
    formePoche.lineTo(-0.48, 0.28);
    formePoche.closePath();
    const poche = objet(extrusion(formePoche, 0.03, 0.01), sombre, 0, 0, 0.02);
    const filA = baguette(new THREE.Vector3(-0.47, 0.27, 0.037), new THREE.Vector3(-0.02, -0.012, 0.037), 0.006, lueur);
    const filB = baguette(new THREE.Vector3(0.47, 0.27, 0.037), new THREE.Vector3(0.02, -0.012, 0.037), 0.006, lueur);

    const triangle = new THREE.Shape();
    triangle.moveTo(-0.49, 0);
    triangle.lineTo(0.49, 0);
    triangle.lineTo(0.05, -0.36);
    triangle.quadraticCurveTo(0, -0.4, -0.05, -0.36);
    triangle.closePath();
    const geoRabat = new THREE.ExtrudeGeometry(triangle, { depth: 0.008, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 3, curveSegments: 16 });
    const rabat = new THREE.Group();
    rabat.position.set(0, 0.31, 0.045);
    rabat.add(objet(geoRabat, neon));
    const sceau = new THREE.Group();
    sceau.position.set(0, -0.32, 0.02);
    const disque = objet(new THREE.CylinderGeometry(0.065, 0.07, 0.025, 40), chrome);
    disque.rotation.x = Math.PI / 2;
    const anneauSceau = objet(new THREE.TorusGeometry(0.045, 0.006, 8, 40), lueur, 0, 0, 0.014);
    sceau.add(disque, anneauSceau, objet(new THREE.SphereGeometry(0.016, 12, 8), lueur, 0, 0, 0.014));
    rabat.add(sceau);

    g.add(dos, lettre, poche, filA, filB, rabat);

    return {
      groupe: g,
      anim(t, survol) {
        const ouverture = Math.min(1, survol * 2);
        const sortie = Math.max(0, (survol - 0.45) / 0.55);
        rabat.rotation.x = ouverture * 2.8;
        lettre.position.y = sortie * 0.36;
        anneauSceau.rotation.z = t * 2;
      }
    };
  };

  icones.puce = function () {
    const g = new THREE.Group();

    g.add(objet(arrondi(0.94, 0.94, 0.03, 0.07), sombre, 0, 0, -0.07));

    const matCoeur = neon.clone();
    const matPistes = new THREE.MeshBasicMaterial({ color: 0x19ff8c, transparent: true, opacity: 0.6, toneMapped: false });

    g.add(objet(arrondi(0.56, 0.56, 0.08, 0.045), matiere({ color: 0x07140d, metalness: 0.3, roughness: 0.45, clearcoat: 0.8, envMapIntensity: 1 }), 0, 0, -0.005));
    g.add(objet(arrondi(0.38, 0.38, 0.03, 0.035), chrome, 0, 0, 0.045));
    g.add(objet(arrondi(0.2, 0.2, 0.024, 0.025), matCoeur, 0, 0, 0.065));
    g.add(objet(new THREE.SphereGeometry(0.014, 12, 8), lueur, -0.22, 0.22, 0.04));

    const geoPatte = arrondi(0.035, 0.1, 0.02, 0.008, 0.004);
    const geoPied = arrondi(0.035, 0.05, 0.012, 0.006, 0.003);
    const geoPlot = new THREE.CylinderGeometry(0.018, 0.018, 0.008, 16);
    for (const p of [-0.2, -0.1, 0, 0.1, 0.2]) {
      for (let cote = 0; cote < 4; cote++) {
        const pivot = new THREE.Group();
        pivot.rotation.z = (cote * Math.PI) / 2;
        pivot.add(objet(geoPatte, chrome, p, 0.32, -0.02));
        pivot.add(objet(geoPied, chrome, p, 0.37, -0.05));
        pivot.add(baguette(new THREE.Vector3(p, 0.39, -0.052), new THREE.Vector3(p * 1.35, 0.44, -0.052), 0.005, matPistes));
        const plot = objet(geoPlot, lueur, p * 1.35, 0.445, -0.052);
        plot.rotation.x = Math.PI / 2;
        pivot.add(plot);
        g.add(pivot);
      }
    }

    return {
      groupe: g,
      anim(t, survol) {
        matCoeur.emissiveIntensity = 0.35 + (0.3 + survol * 0.7) * (0.5 + 0.5 * Math.sin(t * 4));
        matPistes.opacity = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(t * 4 - 1)) * (0.6 + survol * 0.4);
      }
    };
  };

  icones.cadenas = function () {
    const g = new THREE.Group();

    g.add(objet(arrondi(0.68, 0.52, 0.26, 0.1), neon, 0, -0.16, 0));
    g.add(objet(arrondi(0.5, 0.36, 0.02, 0.07, 0.008), sombre, 0, -0.16, 0.13));

    const serrure = new THREE.Shape();
    serrure.absarc(0, 0.03, 0.04, -Math.PI * 0.3, Math.PI * 1.3, false);
    serrure.lineTo(-0.028, -0.08);
    serrure.lineTo(0.028, -0.08);
    serrure.closePath();
    const geoSerrure = new THREE.ExtrudeGeometry(serrure, { depth: 0.004, bevelEnabled: false, curveSegments: 24 });
    g.add(objet(geoSerrure, lueur, 0, -0.15, 0.141));
    g.add(objet(new THREE.TorusGeometry(0.09, 0.012, 12, 48), chrome, 0, -0.14, 0.142));

    for (const x of [-0.24, 0.24]) {
      g.add(objet(new THREE.SphereGeometry(0.016, 16, 12), chrome, x, -0.03, 0.142));
      g.add(objet(new THREE.SphereGeometry(0.016, 16, 12), chrome, x, -0.29, 0.142));
    }

    const anse = new THREE.Group();
    anse.position.set(0.2, 0.1, 0);
    const arc = objet(new THREE.TorusGeometry(0.2, 0.048, 20, 48, Math.PI), chrome, -0.2, 0, 0);
    const jambeDroite = objet(new THREE.CylinderGeometry(0.048, 0.048, 0.2, 24), chrome, 0, -0.1, 0);
    const jambeGauche = objet(new THREE.CylinderGeometry(0.048, 0.048, 0.11, 24), chrome, -0.4, -0.055, 0);
    anse.add(arc, jambeDroite, jambeGauche);
    g.add(anse);

    return {
      groupe: g,
      anim(t, survol) {
        anse.position.y = 0.1 + survol * 0.13;
        anse.rotation.y = survol * 0.45;
      }
    };
  };

  icones.manette = function () {
    const g = new THREE.Group();

    const s = new THREE.Shape();
    s.moveTo(-0.22, 0.2);
    s.lineTo(0.22, 0.2);
    s.bezierCurveTo(0.42, 0.22, 0.5, 0.12, 0.52, -0.02);
    s.bezierCurveTo(0.55, -0.2, 0.5, -0.31, 0.4, -0.31);
    s.bezierCurveTo(0.3, -0.31, 0.25, -0.18, 0.17, -0.13);
    s.lineTo(-0.17, -0.13);
    s.bezierCurveTo(-0.25, -0.18, -0.3, -0.31, -0.4, -0.31);
    s.bezierCurveTo(-0.5, -0.31, -0.55, -0.2, -0.52, -0.02);
    s.bezierCurveTo(-0.5, 0.12, -0.42, 0.22, -0.22, 0.2);
    g.add(objet(extrusion(s, 0.2, 0.06), neon));

    for (const x of [-0.33, 0.33]) {
      g.add(objet(arrondi(0.24, 0.07, 0.1, 0.035), sombre, x, 0.2, -0.02));
    }

    const croix = new THREE.Shape();
    const a = 0.026;
    const l = 0.085;
    croix.moveTo(-a, l);
    croix.lineTo(a, l);
    croix.lineTo(a, a);
    croix.lineTo(l, a);
    croix.lineTo(l, -a);
    croix.lineTo(a, -a);
    croix.lineTo(a, -l);
    croix.lineTo(-a, -l);
    croix.lineTo(-a, -a);
    croix.lineTo(-l, -a);
    croix.lineTo(-l, a);
    croix.lineTo(-a, a);
    croix.closePath();
    g.add(objet(extrusion(croix, 0.035, 0.008), sombre, -0.31, 0.03, 0.11));

    const boutons = [];
    const geoBouton = new THREE.SphereGeometry(0.034, 24, 16);
    const positions = [[0, 0.068], [0.068, 0], [0, -0.068], [-0.068, 0]];
    positions.forEach(([dx, dy], i) => {
      const b = objet(geoBouton, i == 0 ? lueur : blanc, 0.31 + dx, 0.03 + dy, 0.1);
      b.scale.z = 0.6;
      boutons.push(b);
      g.add(b);
      const socleBouton = objet(new THREE.TorusGeometry(0.038, 0.006, 8, 32), sombre, 0.31 + dx, 0.03 + dy, 0.1);
      g.add(socleBouton);
    });

    const sticks = [];
    for (const x of [-0.14, 0.14]) {
      const pied = new THREE.Group();
      pied.position.set(x, -0.08, 0.1);
      pied.add(objet(new THREE.TorusGeometry(0.055, 0.012, 12, 40), sombre));
      const tige = new THREE.Group();
      const manche = objet(new THREE.CylinderGeometry(0.02, 0.025, 0.05, 16), sombre, 0, 0, 0.025);
      manche.rotation.x = Math.PI / 2;
      const chapeau = objet(new THREE.CylinderGeometry(0.048, 0.044, 0.022, 32), chrome, 0, 0, 0.055);
      chapeau.rotation.x = Math.PI / 2;
      const creux = objet(new THREE.TorusGeometry(0.03, 0.004, 8, 32), lueur, 0, 0, 0.067);
      tige.add(manche, chapeau, creux);
      pied.add(tige);
      sticks.push(tige);
      g.add(pied);
    }

    g.add(objet(new THREE.SphereGeometry(0.026, 20, 14), lueur, 0, 0.1, 0.1));
    for (const x of [-0.07, 0.07]) {
      g.add(objet(arrondi(0.05, 0.022, 0.012, 0.011, 0.004), sombre, x, 0.03, 0.105));
    }

    return {
      groupe: g,
      anim(t, survol) {
        boutons.forEach((b, i) => {
          const s = 1 + (0.12 + survol * 0.4) * Math.max(0, Math.sin(t * 5 - i * 1.3));
          b.scale.set(s, s, 0.6 * s);
        });
        sticks[0].rotation.set(Math.sin(t * 2.1) * 0.25 * (0.3 + survol), Math.cos(t * 1.7) * 0.25 * (0.3 + survol), 0);
        sticks[1].rotation.set(Math.cos(t * 1.9) * 0.25 * (0.3 + survol), Math.sin(t * 2.3) * 0.25 * (0.3 + survol), 0);
      }
    };
  };

  return icones;
}

function lancerMenu() {

  function majHeure() {
    const d = new Date();
    document.getElementById("heure").textContent =
      String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }
  majHeure();
  setInterval(majHeure, 10000);

  const canvasScene = document.getElementById("scene");
  const renderer = new THREE.WebGLRenderer({ canvas: canvasScene, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.setClearColor(0x000000, 0);
  renderer.outputEncoding = THREE.sRGBEncoding;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.1, 100);
  const positionDepart = new THREE.Vector3(0, 0, 14);
  const cible = new THREE.Vector3(0, 0, 0);
  camera.position.copy(positionDepart);

  scene.add(new THREE.AmbientLight(0x9affc8, 0.45));

  const lumiere1 = new THREE.DirectionalLight(0xffffff, 0.9);
  lumiere1.position.set(4, 6, 10);
  scene.add(lumiere1);

  const lumiere2 = new THREE.DirectionalLight(0x19ff8c, 0.5);
  lumiere2.position.set(-6, -4, 4);
  scene.add(lumiere2);

  const lumiereSouris = new THREE.PointLight(0x33ff99, 0, 9, 2);
  lumiereSouris.position.set(0, 0, 3);
  scene.add(lumiereSouris);

  const icones = fabriquerIcones(renderer);

  const LARGEUR = 2.4;
  const HAUTEUR = 1.7;
  const ESPACE = 0.4;
  const BISEAU = 0.06;

  function rectangleArrondi(l, h, r) {
    const s = new THREE.Shape();
    const x = -l / 2, y = -h / 2;
    s.moveTo(x + r, y);
    s.lineTo(x + l - r, y);
    s.quadraticCurveTo(x + l, y, x + l, y + r);
    s.lineTo(x + l, y + h - r);
    s.quadraticCurveTo(x + l, y + h, x + l - r, y + h);
    s.lineTo(x + r, y + h);
    s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r);
    s.quadraticCurveTo(x, y, x + r, y);
    return s;
  }

  const formeBrique = rectangleArrondi(LARGEUR - BISEAU * 2, HAUTEUR - BISEAU * 2, 0.28);
  const geoBrique = new THREE.ExtrudeGeometry(formeBrique, {
    depth: 0.22,
    bevelEnabled: true,
    bevelThickness: BISEAU,
    bevelSize: BISEAU,
    bevelSegments: 4,
    curveSegments: 10
  });
  geoBrique.center();
  geoBrique.computeBoundingBox();
  const DEVANT = geoBrique.boundingBox.max.z;

  const geoContour = new THREE.BufferGeometry().setFromPoints(formeBrique.getPoints(14));

  const canvasHalo = document.createElement("canvas");
  canvasHalo.width = 128;
  canvasHalo.height = 128;
  const ctxHalo = canvasHalo.getContext("2d");
  const degrade = ctxHalo.createRadialGradient(64, 64, 4, 64, 64, 64);
  degrade.addColorStop(0, "rgba(40,255,150,0.9)");
  degrade.addColorStop(0.45, "rgba(25,255,140,0.25)");
  degrade.addColorStop(1, "rgba(0,0,0,0)");
  ctxHalo.fillStyle = degrade;
  ctxHalo.fillRect(0, 0, 128, 128);
  const textureHalo = new THREE.CanvasTexture(canvasHalo);
  const geoHalo = new THREE.PlaneGeometry(LARGEUR * 1.7, HAUTEUR * 1.9);

  const grille = new THREE.Group();
  scene.add(grille);

  const briques = [];
  const meshesCliquables = [];

  for (let i = 0; i < rubriques.length; i++) {
    const groupe = new THREE.Group();

    const matBrique = new THREE.MeshPhysicalMaterial({
      color: 0x04110a,
      metalness: 0.1,
      roughness: 0.18,
      clearcoat: 1,
      clearcoatRoughness: 0.18,
      emissive: 0x00ff66,
      emissiveIntensity: 0.02,
      transparent: true,
      opacity: 0.9
    });
    const effet = { uTemps: { value: 0 }, uSurvol: { value: 0 }, uDecal: { value: Math.random() } };
    matBrique.userData.effet = effet;
    matBrique.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, effet);
      sh.vertexShader = "varying vec3 vPosBrique;\n" + sh.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nvPosBrique = position;"
      );
      sh.fragmentShader = "uniform float uTemps;\nuniform float uSurvol;\nuniform float uDecal;\nvarying vec3 vPosBrique;\n" + sh.fragmentShader.replace(
        "#include <dithering_fragment>",
        [
          "vec3 vueBrique = normalize(vViewPosition);",
          "float bordVerre = pow(1.0 - abs(dot(normalize(normal), vueBrique)), 2.2);",
          "vec2 pb = vPosBrique.xy / vec2(" + (LARGEUR / 2).toFixed(2) + ", " + (HAUTEUR / 2).toFixed(2) + ");",
          "float coeur = 1.0 - smoothstep(0.0, 1.15, length(pb));",
          "float onde = 0.5 + 0.5 * sin(pb.x * 2.2 + pb.y * 1.6 + uTemps * 0.9 + uDecal * 6.28);",
          "float reflet = fract(pb.x * 0.22 + pb.y * 0.32 - uTemps * 0.07 + uDecal);",
          "float bande = smoothstep(0.035, 0.0, abs(reflet - 0.5)) + 0.35 * smoothstep(0.12, 0.0, abs(reflet - 0.5));",
          "float lignes = 0.5 + 0.5 * sin(vPosBrique.y * 70.0 - uTemps * 3.0);",
          "vec3 neon = vec3(0.10, 1.0, 0.55);",
          "gl_FragColor.rgb += neon * bordVerre * (0.30 + 0.75 * uSurvol);",
          "gl_FragColor.rgb += neon * coeur * onde * (0.035 + 0.16 * uSurvol);",
          "gl_FragColor.rgb += vec3(0.75, 1.0, 0.88) * bande * (0.05 + 0.16 * uSurvol);",
          "gl_FragColor.rgb += neon * lignes * 0.025 * uSurvol;",
          "gl_FragColor.a = min(1.0, gl_FragColor.a + bordVerre * 0.35 * opacity);",
          "#include <dithering_fragment>"
        ].join("\n")
      );
    };
    const corps = new THREE.Mesh(geoBrique, matBrique);
    corps.userData.num = i;

    const matContour = new THREE.LineBasicMaterial({ color: 0x19ff8c, transparent: true, opacity: 0.35 });
    const bord = new THREE.LineLoop(geoContour, matContour);
    bord.position.z = DEVANT + 0.003;

    const matHalo = new THREE.MeshBasicMaterial({
      map: textureHalo,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const halo = new THREE.Mesh(geoHalo, matHalo);
    halo.position.z = -0.3;

    const icone = icones[rubriques[i].icone]();
    const supportIcone = new THREE.Group();
    supportIcone.position.z = DEVANT + 0.42;
    supportIcone.add(icone.groupe);

    groupe.add(halo, corps, bord, supportIcone);
    grille.add(groupe);
    meshesCliquables.push(corps);

    briques.push({
      rubrique: rubriques[i],
      groupe, matBrique, matContour, matHalo, supportIcone, icone,
      position: new THREE.Vector3(),
      decalage: Math.random() * Math.PI * 2,
      survol: 0,
      recul: 0,
      incl: new THREE.Vector2(),
      inclVoulue: new THREE.Vector2(),
      apparition: 0,
      retard: 0,
      tour: 0
    });
  }

  let etat = "grille";
  let briqueSurvolee = null;
  let briqueOuverte = null;
  let selectionClavier = 0;
  let modeClavier = false;
  let sourisDansLaPage = false;
  let nbColonnes = 4;

  const souris = new THREE.Vector2(10, 10);
  const raycaster = new THREE.Raycaster();

  function placerBriques() {
    if (!innerWidth || !innerHeight) return;

    const ratio = innerWidth / innerHeight;
    nbColonnes = ratio < 0.85 ? 2 : 4;
    const nbLignes = Math.ceil(briques.length / nbColonnes);

    briques.forEach((b, i) => {
      const col = i % nbColonnes;
      const lig = Math.floor(i / nbColonnes);
      b.position.x = (col - (nbColonnes - 1) / 2) * (LARGEUR + ESPACE);
      b.position.y = ((nbLignes - 1) / 2 - lig) * (HAUTEUR + ESPACE) - 0.15;
    });

    const largeurTotale = nbColonnes * LARGEUR + (nbColonnes - 1) * ESPACE;
    const hauteurTotale = nbLignes * HAUTEUR + (nbLignes - 1) * ESPACE;
    const demiAngle = THREE.MathUtils.degToRad(camera.fov / 2);
    const d1 = (hauteurTotale / 2) / Math.tan(demiAngle);
    const d2 = (largeurTotale / 2) / (Math.tan(demiAngle) * ratio);
    positionDepart.z = Math.max(d1, d2) * 1.2 + 1;

    if (etat == "grille") camera.position.copy(positionDepart);
  }

  function redimensionner() {
    if (!innerWidth || !innerHeight) return;
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    placerBriques();
  }

  const anim = {
    t: 1,
    duree: 1,
    depart: new THREE.Vector3(),
    arrivee: new THREE.Vector3(),
    regardDepart: new THREE.Vector3(),
    regardArrivee: new THREE.Vector3(),
    quandFini: null,
    versAccueil: false
  };

  function lisser(x) {
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }

  function rebond(x) {
    const c = 1.7;
    return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
  }

  function deplacerCamera(versPos, versCible, duree, quandFini) {
    anim.versAccueil = versPos == positionDepart;
    anim.depart.copy(camera.position);
    anim.arrivee.copy(versPos);
    anim.regardDepart.copy(cible);
    anim.regardArrivee.copy(versCible);
    anim.t = 0;
    anim.duree = duree;
    anim.quandFini = quandFini;
  }

  function briqueSous(x, y) {
    raycaster.setFromCamera({ x, y }, camera);
    const touche = raycaster.intersectObjects(meshesCliquables)[0];
    if (!touche) return null;

    const b = briques[touche.object.userData.num];
    const local = b.groupe.worldToLocal(touche.point.clone());
    b.inclVoulue.set(
      THREE.MathUtils.clamp(local.x / (LARGEUR / 2), -1, 1),
      THREE.MathUtils.clamp(local.y / (HAUTEUR / 2), -1, 1)
    );
    return b;
  }

  function ouvrir(b) {
    if (etat != "grille") return;
    etat = "ouverture";
    briqueOuverte = b;
    briqueSurvolee = null;
    canvasScene.style.cursor = "default";

    const pos = b.position.clone();
    deplacerCamera(new THREE.Vector3(pos.x, pos.y, 3.6), pos, 0.9, () => {
      etat = "depart";
      document.body.classList.add("depart");
      setTimeout(() => {
        window.location.href = "pages/" + b.rubrique.id + ".html";
      }, 350);
    });
  }

  function introGrille(fin) {
    briques.forEach((b, i) => {
      b.apparition = 0;
      b.retard = 0.15 + i * 0.07;
    });
    camera.position.copy(positionDepart);
    camera.position.z += 4;
    cible.set(0, 0, 0);
    etat = "retour";
    deplacerCamera(positionDepart, cible.clone(), 1.4, () => {
      etat = "grille";
      if (fin) setTimeout(fin, 250);
    });
  }

  function retourDepuis(id) {
    const b = briques.find((x) => x.rubrique.id == id);
    if (!b) {
      introGrille();
      return;
    }

    const pos = b.position;
    camera.position.set(pos.x, pos.y, 3.6);
    cible.copy(pos);

    briques.forEach((x, i) => {
      x.apparition = x == b ? 1 : 0;
      const distance = x.position.distanceTo(pos);
      x.retard = 0.25 + distance * 0.06;
      x.recul = x == b ? 0 : 1;
    });
    b.survol = 1;
    b.tour = -Math.PI * 2;

    etat = "retour";
    briqueOuverte = null;
    deplacerCamera(positionDepart, new THREE.Vector3(0, 0, 0), 1.1, () => {
      etat = "grille";
    });
  }

  window.addEventListener("pageshow", (e) => {
    if (e.persisted && briqueOuverte) {
      document.body.classList.remove("depart");
      const id = briqueOuverte.rubrique.id;
      briqueOuverte = null;
      anim.quandFini = null;
      retourDepuis(id);
    }
  });

  window.addEventListener("pointermove", (e) => {
    souris.x = (e.clientX / innerWidth) * 2 - 1;
    souris.y = -(e.clientY / innerHeight) * 2 + 1;
    sourisDansLaPage = true;
    modeClavier = false;
  });

  document.addEventListener("pointerleave", () => {
    sourisDansLaPage = false;
  });

  canvasScene.addEventListener("click", (e) => {
    if (etat != "grille") return;
    const b = briqueSous((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    if (b) ouvrir(b);
  });

  window.addEventListener("keydown", (e) => {
    if (etat != "grille") return;

    let deplacement = 0;
    if (e.key == "ArrowRight") deplacement = 1;
    if (e.key == "ArrowLeft") deplacement = -1;
    if (e.key == "ArrowDown") deplacement = nbColonnes;
    if (e.key == "ArrowUp") deplacement = -nbColonnes;

    if (deplacement != 0) {
      e.preventDefault();
      if (modeClavier) {
        selectionClavier = Math.min(Math.max(selectionClavier + deplacement, 0), briques.length - 1);
      }
      modeClavier = true;
    } else if (e.key == "Enter" && modeClavier) {
      ouvrir(briques[selectionClavier]);
    }
  });


  const horloge = new THREE.Clock();
  const lerp = THREE.MathUtils.lerp;

  function boucle() {
    requestAnimationFrame(boucle);

    const dt = Math.min(horloge.getDelta(), 0.05);
    const t = horloge.elapsedTime;
    const k = 1 - Math.pow(0.0001, dt);

    if (etat == "grille") {
      if (modeClavier) briqueSurvolee = briques[selectionClavier];
      else if (sourisDansLaPage) briqueSurvolee = briqueSous(souris.x, souris.y);
      else briqueSurvolee = null;

      canvasScene.style.cursor = (briqueSurvolee && !modeClavier) ? "pointer" : "default";
    }

    if (anim.versAccueil) anim.arrivee.copy(positionDepart);

    if (anim.t < 1) {
      anim.t = Math.min(1, anim.t + dt / anim.duree);
      const e = lisser(anim.t);
      camera.position.lerpVectors(anim.depart, anim.arrivee, e);
      cible.lerpVectors(anim.regardDepart, anim.regardArrivee, e);
      if (anim.t == 1 && anim.quandFini) {
        const f = anim.quandFini;
        anim.quandFini = null;
        f();
      }
    }
    if (isNaN(camera.position.x + camera.position.y + camera.position.z)) {
      camera.position.copy(positionDepart);
      cible.set(0, 0, 0);
    }
    camera.lookAt(cible);

    const suitSouris = etat == "grille" && sourisDansLaPage;
    grille.rotation.y = lerp(grille.rotation.y, suitSouris ? souris.x * 0.1 : 0, k * 0.4);
    grille.rotation.x = lerp(grille.rotation.x, suitSouris ? -souris.y * 0.07 : 0, k * 0.4);

    lumiereSouris.intensity = lerp(lumiereSouris.intensity, briqueSurvolee ? 1.4 : 0, k);
    lumiereSouris.position.x = lerp(lumiereSouris.position.x, souris.x * 7, k);
    lumiereSouris.position.y = lerp(lumiereSouris.position.y, souris.y * 4, k);

    for (const b of briques) {
      const estSurvolee = b == briqueSurvolee;
      const estOuverte = b == briqueOuverte;

      if (b.retard > 0) {
        b.retard -= dt;
      } else if (b.apparition < 1) {
        b.apparition = Math.min(1, b.apparition + dt * 2.2);
      }
      const app = rebond(b.apparition);

      b.survol = lerp(b.survol, (estSurvolee || estOuverte) ? 1 : 0, k * 1.2);

      const reculVoulu = (briqueOuverte && !estOuverte) ? 1 : 0;
      b.recul = lerp(b.recul, reculVoulu, k * 0.8);

      b.tour = lerp(b.tour, 0, k * 0.55);

      if (!estSurvolee) b.inclVoulue.multiplyScalar(0.9);
      b.incl.lerp(b.inclVoulue, k);

      const flotte = Math.sin(t * 1.1 + b.decalage) * 0.06;
      const z = b.survol * 0.55 - b.recul * 2.2 - (1 - b.apparition) * 3;
      b.groupe.position.set(b.position.x, b.position.y + flotte, z);
      b.groupe.scale.setScalar(Math.max(0.001, app * (1 + b.survol * 0.08 - b.recul * 0.1)));

      b.groupe.rotation.x = -b.incl.y * 0.28 * b.survol;
      b.groupe.rotation.y = b.incl.x * 0.28 * b.survol + b.tour + (1 - b.apparition) * 0.8;
      if (estOuverte && etat == "ouverture") {
        b.groupe.rotation.y += lisser(anim.t) * Math.PI * 2;
      }

      b.matBrique.emissiveIntensity = 0.02 + b.survol * 0.1;
      b.matBrique.userData.effet.uTemps.value = t;
      b.matBrique.userData.effet.uSurvol.value = b.survol;
      b.matBrique.opacity = (0.9 - b.recul * 0.55) * b.apparition;
      b.matContour.opacity = (0.35 + b.survol * 0.65) * (1 - b.recul * 0.7) * b.apparition;
      b.matHalo.opacity = b.survol * 0.75;

      const balance = Math.sin(t * 0.9 + b.decalage) * 0.4;
      b.supportIcone.rotation.y = balance * (1 - b.survol) + Math.sin(t * 3) * 0.25 * b.survol;
      b.supportIcone.rotation.x = Math.sin(t * 0.7 + b.decalage) * 0.12;
      b.supportIcone.position.z = DEVANT + 0.42 + b.survol * 0.3;
      b.supportIcone.scale.setScalar(1 + b.survol * 0.15);
      b.icone.anim(t, b.survol);
    }

    placerNoms();
    renderer.render(scene, camera);
  }

  const tactile = window.matchMedia("(hover: none)").matches;
  const nomsBriques = briques.map((b) => {
    const nom = document.createElement("div");
    nom.className = "nom-brique" + (tactile ? " tactile" : "");
    nom.innerHTML = "<b></b><small></small>";
    nom.querySelector("b").textContent = b.rubrique.titre;
    nom.querySelector("small").textContent = b.rubrique.sousTitre;
    document.body.appendChild(nom);
    return nom;
  });
  const pointNom = new THREE.Vector3();
  function placerNoms() {
    briques.forEach((b, i) => {
      const nom = nomsBriques[i];
      const visible = tactile ? b.apparition * (1 - b.recul) : (b == briqueSurvolee ? Math.min(1, b.survol * 1.4) : 0);
      const opacite = etat == "grille" ? visible : 0;
      nom.style.opacity = opacite;
      if (opacite < 0.01) return;
      pointNom.set(0, -(HAUTEUR / 2 + 0.06), 0);
      b.groupe.localToWorld(pointNom);
      pointNom.project(camera);
      nom.style.transform = "translate(" + (((pointNom.x + 1) / 2) * innerWidth) + "px," + (((1 - pointNom.y) / 2) * innerHeight) + "px) translateX(-50%) translateY(" + ((1 - opacite) * -6) + "px)";
    });
  }

  window.addEventListener("resize", redimensionner);
  redimensionner();

  const derniere = lireRubrique();
  if (derniere) {
    document.body.classList.remove("intro", "intro-reglages");
    retourDepuis(derniere);
  } else {
    lancerIntro();
  }

  function lancerIntro() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.body.classList.remove("intro", "intro-reglages");
      introGrille();
      return;
    }
    document.body.classList.add("intro", "intro-reglages");
    setTimeout(() => {
      document.body.classList.remove("intro");
      introGrille(() => document.body.classList.remove("intro-reglages"));
    }, 1600);
    setTimeout(() => {
      document.body.classList.remove("intro-reglages");
    }, 4200);
  }

  boucle();
}

function lancerVideo(cadre) {
  const id = cadre.dataset.youtube;
  const lien = "https://www.youtube.com/watch?v=" + id;

  const video = document.createElement("video");
  video.src = cadre.dataset.fichier;
  video.autoplay = true;
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.controls = true;
  video.preload = "auto";

  video.addEventListener("error", () => {
    if (location.protocol == "file:") {
      cadre.classList.add("hors-ligne");
      cadre.innerHTML =
        '<div class="message-video">' +
          '<p>' + textes.videoAbsente + '</p>' +
          '<a class="bouton plein" href="' + lien + '" target="_blank" rel="noopener">' + textes.voirYoutube + '</a>' +
        '</div>';
      return;
    }
    const iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube.com/embed/" + id + "?autoplay=1&mute=1&loop=1&playlist=" + id + "&playsinline=1&rel=0";
    iframe.title = cadre.dataset.titre || textes.video;
    iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;
    cadre.innerHTML = "";
    cadre.appendChild(iframe);
  });

  cadre.innerHTML = "";
  cadre.appendChild(video);
  video.play().catch(() => {});
}

function lancerInterrupteurs() {
  document.querySelectorAll(".rail[data-lien]").forEach((rail) => {
    rail.addEventListener("click", () => {
      rail.setAttribute("aria-checked", rail.getAttribute("aria-checked") == "true" ? "false" : "true");
      document.body.classList.add("depart");
      setTimeout(() => { window.location.href = rail.dataset.lien; }, 300);
    });
  });
  document.querySelectorAll(".rail[data-cv-fr]").forEach((rail) => {
    const lien = rail.parentElement.querySelector(".telecharger");
    rail.addEventListener("click", () => {
      const anglaisChoisi = rail.getAttribute("aria-checked") != "true";
      rail.setAttribute("aria-checked", anglaisChoisi ? "true" : "false");
      lien.href = anglaisChoisi ? rail.dataset.cvEn : rail.dataset.cvFr;
    });
  });
}
lancerInterrupteurs();

function lancerDiaporama(diaporama) {
  const vues = Array.from(diaporama.querySelectorAll("figure"));
  const points = diaporama.querySelector(".points");
  const compteur = diaporama.querySelector(".compteur");
  const duree = 4500;
  const calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let index = 0;
  let ecoule = 0;
  let pause = false;
  let dernier = performance.now();
  let departX = null;

  vues.forEach((vue, i) => {
    const point = document.createElement("button");
    point.type = "button";
    point.setAttribute("aria-label", textes.photo + " " + (i + 1));
    point.addEventListener("click", () => aller(i));
    points.appendChild(point);
  });
  const boutons = Array.from(points.children);

  function aller(i) {
    index = (i + vues.length) % vues.length;
    vues.forEach((v, n) => {
      v.classList.toggle("active", n == index);
      v.setAttribute("aria-hidden", n == index ? "false" : "true");
    });
    boutons.forEach((b, n) => b.classList.toggle("actif", n == index));
    compteur.textContent = String(index + 1).padStart(2, "0") + " / " + String(vues.length).padStart(2, "0");
    ecoule = 0;
  }

  diaporama.querySelector(".avant").addEventListener("click", () => aller(index - 1));
  diaporama.querySelector(".apres").addEventListener("click", () => aller(index + 1));
  diaporama.addEventListener("keydown", (e) => {
    if (e.key == "ArrowRight") aller(index + 1);
    if (e.key == "ArrowLeft") aller(index - 1);
  });
  diaporama.addEventListener("pointerenter", (e) => { if (e.pointerType == "mouse") pause = true; });
  diaporama.addEventListener("pointerleave", () => { pause = false; });
  diaporama.addEventListener("touchstart", (e) => { departX = e.touches[0].clientX; }, { passive: true });
  diaporama.addEventListener("touchend", (e) => {
    if (departX === null) return;
    const ecart = e.changedTouches[0].clientX - departX;
    if (Math.abs(ecart) > 40) aller(index + (ecart < 0 ? 1 : -1));
    departX = null;
  });

  function tic(t) {
    const dt = t - dernier;
    dernier = t;
    if (!pause && !calme && !document.hidden) {
      ecoule += dt;
      if (ecoule >= duree) aller(index + 1);
    }
    requestAnimationFrame(tic);
  }

  aller(0);
  requestAnimationFrame(tic);
}

function lancerVisionneuse() {
  const liens = Array.from(document.querySelectorAll(".galerie a"));
  if (!liens.length) return;

  const fond = document.createElement("div");
  fond.className = "visionneuse";
  fond.setAttribute("role", "dialog");
  fond.setAttribute("aria-modal", "true");
  fond.innerHTML =
    '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<div class="commandes">' +
      '<button type="button" class="mini-fleche precedente" aria-label="' + (anglais ? "Previous image" : "Image précédente") + '">‹</button>' +
      '<span class="compteur"></span>' +
      '<button type="button" class="mini-fleche suivante" aria-label="' + (anglais ? "Next image" : "Image suivante") + '">›</button>' +
      '<button type="button" class="mini-fleche fermer" aria-label="' + (anglais ? "Close" : "Fermer") + '">×</button>' +
    '</div>';
  document.body.appendChild(fond);

  const image = fond.querySelector("img");
  const legende = fond.querySelector("figcaption");
  const compteur = fond.querySelector(".compteur");
  let groupe = [];
  let index = 0;
  let dernierFocus = null;

  function montrer(i) {
    index = (i + groupe.length) % groupe.length;
    const lien = groupe[index];
    const vignette = lien.querySelector("img");
    const texte = lien.closest("figure").querySelector("figcaption");
    image.src = lien.getAttribute("href");
    image.alt = vignette ? vignette.alt : "";
    legende.textContent = texte ? texte.textContent : "";
    compteur.textContent = groupe.length > 1 ? (index + 1) + " / " + groupe.length : "";
    fond.classList.toggle("seule", groupe.length < 2);
  }

  function ouvrir(lien) {
    groupe = Array.from(lien.closest(".galerie").querySelectorAll("a"));
    dernierFocus = document.activeElement;
    montrer(groupe.indexOf(lien));
    fond.classList.add("ouverte");
    document.body.classList.add("sans-defilement");
    fond.querySelector(".fermer").focus();
  }

  function fermer() {
    fond.classList.remove("ouverte");
    document.body.classList.remove("sans-defilement");
    if (dernierFocus) dernierFocus.focus();
  }

  liens.forEach((lien) => {
    lien.addEventListener("click", (e) => {
      e.preventDefault();
      ouvrir(lien);
    });
  });

  fond.querySelector(".precedente").addEventListener("click", () => montrer(index - 1));
  fond.querySelector(".suivante").addEventListener("click", () => montrer(index + 1));
  fond.querySelector(".fermer").addEventListener("click", fermer);
  fond.addEventListener("click", (e) => { if (e.target == fond) fermer(); });

  document.addEventListener("keydown", (e) => {
    if (!fond.classList.contains("ouverte")) return;
    if (e.key == "Escape") { e.stopPropagation(); fermer(); }
    if (e.key == "ArrowRight") montrer(index + 1);
    if (e.key == "ArrowLeft") montrer(index - 1);
  }, true);
}

function signalerVisite() {
  try {
    const params = new URLSearchParams(location.search);
    if (params.get("moi") == "1") {
      localStorage.setItem("pasDeNotif", "1");
      localStorage.setItem("skipgc", "t");
    }
    if (params.get("moi") == "0") {
      localStorage.removeItem("pasDeNotif");
      localStorage.removeItem("skipgc");
    }
    if (localStorage.getItem("pasDeNotif") == "1") return;
    if (sessionStorage.getItem("visiteSignalee") == "1") return;
    sessionStorage.setItem("visiteSignalee", "1");
  } catch (e) {
    return;
  }
  if (location.protocol == "file:") return;

  let provenance = "accès direct";
  try {
    if (document.referrer) {
      const hote = new URL(document.referrer).hostname;
      if (hote != location.hostname) provenance = hote;
    }
  } catch (e) {}

  const page = location.pathname.replace(/^\//, "") || "accueil";
  const appareil = window.matchMedia("(pointer: coarse)").matches ? "téléphone / tablette" : "ordinateur";
  const message = "Page : " + page + "\nDepuis : " + provenance + "\nAppareil : " + appareil + "\nLangue : " + (navigator.language || "?");

  fetch("https://ntfy.sh/edgar-portfolio-ityoegtm84", {
    method: "POST",
    body: message,
    headers: { "Title": "Quelqu'un visite ton portfolio", "Tags": "eyes" },
    keepalive: true
  }).catch(() => {});
}
signalerVisite();

// GROGNON
