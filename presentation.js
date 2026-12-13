// ============================================================
// app.js — fait vivre la page en 3 parties :
//   1. passer d'un écran à l'autre
//   2. faire défiler les panneaux de l'accueil
//   3. faire défiler les photos de l'annonce payante
// ============================================================

// ---------- 1. Les écrans ----------
const ecrans = [...document.querySelectorAll(".ecran")];
const zonePoints = document.getElementById("points");
let numero = 0; // l'écran affiché (0 = le premier)

// On crée un petit point par écran, dans la barre du bas.
const points = ecrans.map((ecran, index) => {
  const point = document.createElement("button");
  point.type = "button";
  point.className = "point";
  point.setAttribute("aria-label", "Page " + (index + 1) + " : " + ecran.getAttribute("aria-label"));
  point.addEventListener("click", () => allerA(index));
  zonePoints.append(point);
  return point;
});

function allerA(nouveau) {
  // On reste entre le premier et le dernier écran.
  if (nouveau < 0 || nouveau >= ecrans.length) return;
  numero = nouveau;

  ecrans.forEach((ecran, index) => {
    ecran.hidden = index !== numero;
  });
  points.forEach((point, index) => {
    point.classList.toggle("actif", index === numero);
    if (index === numero) point.setAttribute("aria-current", "page");
    else point.removeAttribute("aria-current");
  });

  // Les flèches sont grisées au début et à la fin.
  document.querySelector('.navigation [data-aller="precedent"]').disabled = numero === 0;
  document.querySelector('.navigation [data-aller="suivant"]').disabled = numero === ecrans.length - 1;

  // On retient la page dans l'adresse (#3) : un rechargement y revient.
  history.replaceState(null, "", "#" + (numero + 1));
  document.querySelector(".ecrans").scrollTop = 0;
}

// Tous les boutons qui portent data-aller="suivant" ou "precedent".
for (const bouton of document.querySelectorAll("[data-aller]")) {
  bouton.addEventListener("click", () => {
    allerA(bouton.dataset.aller === "suivant" ? numero + 1 : numero - 1);
  });
}

// Les flèches du clavier marchent aussi.
document.addEventListener("keydown", (evenement) => {
  if (evenement.key === "ArrowRight") allerA(numero + 1);
  if (evenement.key === "ArrowLeft") allerA(numero - 1);
});

// ---------- 2. Les panneaux de l'accueil ----------
// Un panneau est au centre, le précédent dépasse à gauche,
// le suivant dépasse à droite. Le CSS s'occupe du mouvement.
const panneaux = [...document.querySelectorAll(".panneau")];
let panneauActif = 0;

function placerPanneaux() {
  const total = panneaux.length;
  panneaux.forEach((panneau, index) => {
    panneau.classList.toggle("centre", index === panneauActif);
    panneau.classList.toggle("gauche", index === (panneauActif - 1 + total) % total);
    panneau.classList.toggle("droite", index === (panneauActif + 1) % total);
  });
}
placerPanneaux();

// Si la personne a demandé "moins d'animations" dans son système,
// on ne fait pas défiler tout seul.
const moinsDAnimations = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!moinsDAnimations) {
  setInterval(() => {
    // Inutile de tourner quand l'accueil n'est pas affiché.
    if (numero !== 0) return;
    panneauActif = (panneauActif + 1) % panneaux.length;
    placerPanneaux();
  }, 2500);
}

// ---------- 3. Les photos de l'annonce payante ----------
const photos = [...document.querySelectorAll("#photos .photo")];
let photoActive = 0;

function changerPhoto(pas) {
  photoActive = (photoActive + pas + photos.length) % photos.length;
  photos.forEach((photo, index) => {
    photo.hidden = index !== photoActive;
  });
}
document.getElementById("photo-avant").addEventListener("click", () => changerPhoto(-1));
document.getElementById("photo-apres").addEventListener("click", () => changerPhoto(1));

// ---------- Démarrage ----------
// Si l'adresse finit par #3, on ouvre directement l'écran 3.
const demande = Number(location.hash.slice(1)) - 1;
allerA(demande >= 0 && demande < ecrans.length ? demande : 0);
