# KIYEKI — site d'une page + présentation animée

Un site d'une seule page qui présente le projet KIYEKI, avec la démonstration
animée (5 écrans au format téléphone) intégrée dans l'onglet « Présentation ».
HTML, CSS et JavaScript, rien à installer.

## Lancer

Ouvre `index.html` dans ton navigateur (double-clic).

## Les fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | **Le site.** En-tête, onglets, à la une, présentation, rubriques, annonces, pays, contact. |
| `site.css` | L'habillage du site (style magazine : blanc, traits fins, noir / rouge / jaune). |
| `motif.svg` | Le motif géométrique (noir, rouge, jaune) répété sur les côtés du site. |
| `site.js` | Les cadres d'attente des photos et l'onglet souligné. |
| `presentation.html` | **L'animation** en 5 écrans. Elle marche aussi toute seule. |
| `presentation.css` / `presentation.js` | L'habillage et le fonctionnement de l'animation. |
| `images/` | Vide pour l'instant : c'est là que vont tes photos. |

Le site affiche l'animation dans une « fenêtre » (la balise `<iframe>` dans `index.html`).
Si tu modifies `presentation.html`, le site est à jour tout seul.

## Mettre tes photos

Tant qu'une photo n'existe pas, le site montre un cadre gris hachuré
avec **le nom du fichier attendu**. Il suffit de déposer ta photo dans `images/`
avec ce nom-là. Rien à changer dans le code.

| Fichier attendu | Où il apparaît |
|---|---|
| `images/une.jpg` | La grande photo « à la une » |
| `images/inscription.jpg` | La carte « Inscrivez votre activité » |
| `images/rubrique-restaurants.jpg` | Rubrique Restaurants & Bars |
| `images/rubrique-traiteurs.jpg` | Rubrique Services Traiteurs |
| `images/rubrique-take-away.jpg` | Rubrique Take Away |
| `images/rubrique-epiceries.jpg` | Rubrique Alimentations Épiceries |
| `images/rubrique-coiffure.jpg` | Rubrique Salons de coiffure |
| `images/rubrique-esthetique.jpg` | Rubrique Salons Esthétique |
| `images/rubrique-vetements.jpg` | Rubrique Boutiques Vêtements |
| `images/rubrique-cosmetiques.jpg` | Rubrique Boutiques de Cosmétiques |
| `images/rubrique-bijouteries.jpg` | Rubrique Bijouteries |
| `images/rubrique-couturiers.jpg` | Rubrique Couturiers |
| `images/rubrique-stylistes.jpg` | Rubrique Stylistes |
| `images/rubrique-artisanat.jpg` | Rubrique Arts et artisanat |
| `images/annonce-gratuite.jpg` | Carte « L'annonce gratuite » |
| `images/annonce-payante.jpg` | Carte « L'annonce payante » |

Les photos sont recadrées automatiquement (format 4/3, ou 16/9 pour les deux annonces).
Si ton fichier est un `.png`, change juste l'extension dans `index.html`.

### Le logo

Le logo est un dessin provisoire. Dans `index.html` **et** dans `presentation.html`,
remplace tout le bloc `<svg>...</svg>` par :

`<img src="images/logo.png" alt="KIYEKI">`

### Les images de l'animation

Dans `presentation.html`, les icônes sont des emojis et les photos des fonds colorés.
Un commentaire indique quelle ligne remplacer à chaque endroit.

## Coordonnées provisoires

Les numéros de téléphone, le lien WhatsApp et l'e-mail sont **fictifs** pour l'instant
(`0400 00 00 00`, `contact@exemple.com`), parce que le site est public.
Ils sont à deux endroits : la partie Contact de `index.html` et l'écran 5 de `presentation.html`.
Un commentaire « COORDONNÉES PROVISOIRES » marque chaque endroit.

## À vérifier (textes à moitié cachés dans le Genially d'origine)

- Animation, dernier panneau de l'accueil : « Toutes les activités africaines en Europe dans une seule appli » — texte reconstitué.
- Rubriques « Bijouteries » et « Couturiers » — la main animée cachait ces deux mots.
- Animation, écran 3 : « Chaussé d'Ypres » est recopié tel quel (l'orthographe correcte est « Chaussée »).
- La devise du site, « Toutes les activités africaines, en un clic », est une proposition faite à partir des textes de la présentation.

## Différences avec le Genially d'origine

- La main animée « clic » de l'écran 2 n'est pas reproduite.
- L'écran 4 montre un seul exemple d'annonce payante (« Traiteur ») avec 3 photos provisoires.
- La police est une police étroite du système, pas celle de Genially.
