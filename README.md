# Isekaï XR — Portal landing page

Prototype de page d'accueil immersive pour GitHub Pages.

## Aperçu local
Ouvrir `index.html` dans un navigateur.

## Publication GitHub Pages
1. Décompresser l'archive.
2. Ajouter le contenu du dossier à la racine du repository GitHub.
3. Dans **Settings → Pages**, choisir la branche `main` et le dossier `/ (root)`.
4. Enregistrer.

La page utilise Google Fonts pour les typographies Orbitron et Rajdhani. Les effets du portail et les particules sont générés en CSS/JavaScript, sans dépendance externe.


Version 3 — Main Hub : accueil enrichi après le portail, composition responsive, illustration technologique animée en CSS et raccourcis vers les expertises.

Version 6 — Project Archive : présentation visuelle de trois terrains de prototypage (XR 360°, agents IA interactifs, robotique connectée). Les contenus sont formulés comme des axes de prototypage, sans attribuer de résultats ou de clients non publiables.


Version 7 — ajout de la rubrique « Le Studio » : présentation, manifeste, principes et ancrage à Tournai. Site statique HTML/CSS/JS.


Version 8 — ajout du terminal de contact : adresse professionnelle, lien mailto prérempli, copie de l'adresse et mise en page responsive. Aucun formulaire serveur ni collecte de données n'est utilisé.

Version 9 — navigation tablette par balayage horizontal (swipe gauche/droite), commandes précédent/suivant et indicateur de progression. Le menu latéral est masqué sur tablette pour laisser la place au contenu. Ajout de transitions animées entre rubriques et d'une ambiance sonore synthétisée en Web Audio : le portail déclenche le son après le clic d'entrée, un fond sonore discret accompagne la visite et un bouton permet de couper/réactiver le son. Aucun fichier audio externe ni service tiers n'est requis.


Version 13 — réalisations intégrées dans le panneau EXPERTISES : un clic sur une preuve terrain (CASE 01/02/03) affiche la réalisation complète (média, PROBLÈME, SOLUTION APPORTÉE) directement dans le panneau, avec bouton « ← RETOUR AUX EXPERTISES », sans recharger la page ni quitter le parcours. `projets.html` reste disponible comme archive directe (URL autonome), mais n'est plus le parcours principal.

Version 12 — fusion « Expertises » + « Réalisations » : un seul panneau EXPERTISES où chaque domaine (Réalité étendue, IA, Robotique) est adossé à une réalisation (CASE 01/02/03) avec défi → réponse, statut et lien vers `projets.html`. Le menu passe à 4 entrées : EXPERTISES · PROTOTYPAGE · LE STUDIO · CONTACTEZ-NOUS. Les annonces vocales suivent (« Contactez-nous »).

Version 11 — remplacement de la boucle synthétique courte par une composition instrumentale originale de 73,8 secondes (lo-fi chill + textures électroniques futuristes), en MP3 local, relancée automatiquement en boucle. Révision des annonces vocales : accueil et rubriques entièrement en français, sélection prioritaire d'une voix fr-BE puis fr-FR pour éviter le mélange de prononciations. La voix utilisée dépend des voix françaises installées dans le navigateur / système.

## Crédits musique
Music: Emotionalism (no drums) by Alexander Nakarada (https://creatorchords.com)
Licensed under Creative Commons Attribution 4.0 International (CC BY 4.0)
https://creativecommons.org/licenses/by/4.0/

## Réalisation
Site réalisé via OpenCode (https://opencode.ai) et ChatGPT (https://chatgpt.com).

## Page Projets (`projets.html`)
Page autonome (archive directe, secondaire) : le parcours principal intégré est dans le panneau « Expertises » de `index.html` (preuves cliquables → CASE 01/02/03 en vue inline avec bouton retour). Le contenu des deux pages est identique : toute modification d'un CASE doit être reportée dans `index.html` (blocs `.xp-case`) et dans `projets.html`.
Chaque projet est un `<article class="case-card">` dans `projets.html` :
- **Vidéo YouTube en erreur 153 en local** : l'embed YouTube exige un en-tête `Referer` (présent via `http(s)://`, absent en `file://`). Tester avec un serveur local (double-clic sur `apercu-local.cmd`, ou `py -m http.server 8765 --directory .` puis `http://127.0.0.1:8765/projets.html`), pas en double-cliquant le fichier. Aucune mention technique n'est affichée aux visiteurs sur les pages publiques. Le site force `referrerpolicy="strict-origin-when-cross-origin"` sur l'iframe et la balise `<meta name="referrer">`.
- une capture ou une animation dans `assets/projects/` : `jumeau-numerique.mp4` (CASE 01, Environnements immersifs), `agents-ia.mp4` (CASE 02, Agents IA interactifs), avec leurs posters `*-poster.jpg` ; CASE 03 (Robotique connectée) intègre la vidéo YouTube (DOGZILLA Lite, Yahboom Technology) via une iframe simple `https://www.youtube.com/embed/W1x-1V8Icac`, visible directement sur la page une fois le site servi en HTTP(S),
- un titre, des tags et un statut,
- un bloc `PROBLÈME` et un bloc `SOLUTION APPORTÉE` (2-3 phrases chacun).
Pour ajouter un projet : copier un bloc `<article class="case-card">`, mettre à jour l'index `CASE 0X` et l'`id`.
