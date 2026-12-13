// ============================================================
// site.js — deux petites choses pour la page d'accueil :
//   1. afficher un cadre d'attente quand une photo n'existe pas encore
//   2. souligner l'onglet de la partie qu'on est en train de lire
// ============================================================

// ---------- 1. Les photos qui manquent ----------
// Si le fichier d'une photo n'existe pas, on cache la balise <img>
// et on écrit le nom du fichier attendu dans son cadre.
function signalerPhotoManquante(image) {
  image.hidden = true;
  const cadre = image.closest(".photo");
  if (!cadre || cadre.querySelector(".photo-attente")) return;

  const message = document.createElement("span");
  message.className = "photo-attente";
  message.textContent = image.getAttribute("src");
  cadre.append(message);
}

for (const image of document.querySelectorAll(".photo img")) {
  // Cas 1 : le navigateur a déjà essayé de charger l'image et a échoué.
  if (image.complete && image.naturalWidth === 0) {
    signalerPhotoManquante(image);
  }
  // Cas 2 : l'échec arrive plus tard.
  image.addEventListener("error", () => signalerPhotoManquante(image));
}

// ---------- 2. L'onglet actif ----------
// Un "observateur" nous prévient quand une partie de la page
// passe au milieu de l'écran : on souligne alors son onglet.
const onglets = [...document.querySelectorAll(".onglets a")];

const observateur = new IntersectionObserver(
  (entrees) => {
    for (const entree of entrees) {
      if (!entree.isIntersecting) continue;
      for (const onglet of onglets) {
        const actif = onglet.getAttribute("href") === "#" + entree.target.id;
        onglet.classList.toggle("actif", actif);
      }
    }
  },
  // La "ligne d'arrivée" est une fine bande au milieu de l'écran.
  { rootMargin: "-45% 0px -50% 0px" }
);

for (const onglet of onglets) {
  const partie = document.querySelector(onglet.getAttribute("href"));
  if (partie) observateur.observe(partie);
}
