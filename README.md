# Xodeon SMP — Site web

Site statique HTML/CSS/JavaScript prêt à publier sur GitHub Pages.

## Fichiers
- `index.html` : contenu du site
- `wiki.html` : wiki du serveur (sommaire et recherche)
- `style.css` : design responsive
- `script.js` : menu mobile et copie d'adresse

## Personnalisation avant publication
1. Vérifie que `https://map.xodeonlabs.be` est accessible et que BlueMap autorise l'intégration dans une iframe. Si l'iframe est bloquée, le lien « Ouvrir BlueMap » reste disponible.

## Publication GitHub Pages
1. Envoie les quatre fichiers (`index.html`, `wiki.html`, `style.css`, `script.js`) à la racine de ton dépôt GitHub.
2. Ouvre **Settings → Pages**.
3. Choisis **Deploy from a branch**, sélectionne ta branche et le dossier `/ (root)`.
4. Enregistre. Configure ensuite ton domaine personnalisé dans GitHub Pages si nécessaire.

Le site n'a pas besoin de compilation ni de dépendances JavaScript.
