# CLAUDE.md — <nom du projet>

Brief technique du projet. À remplir au fur et à mesure ; lis-le avant de coder.

## But

<Une phrase : ce que fait l'app, pour qui, quel problème elle résout.>

## Stack

- Front : `index.html` (HTML + CSS + JS vanilla, aucune dépendance lourde).
- PWA : `manifest.json` + balises iOS + `sw.js` (offline + installable).
- Données : <localStorage / IndexedDB / fichier statique / aucune — à préciser>.
- Hébergement : GitHub Pages (`main` / root) → `https://baillebye.github.io/<repo>/`.

## Architecture

<Schéma ou 2-3 lignes sur le flux de données, s'il y en a.>

## Conventions

- Fichier d'entrée = **`index.html` à la racine** (URL Pages propre + compatible HomeBase).
- Topic **`homebase`** sur le repo pour qu'il apparaisse dans le lanceur.
- **Bumper `CACHE` dans `sw.js`** à chaque déploiement (`projet-v1` → `-v2`…).
- Tokens de couleur dans `:root` (`index.html`) — système partagé entre tes projets.

## État

**Fait :**
- [x] Squelette PWA (depuis le template).

**À faire :**
- [ ] Renommer dans `manifest.json` (name, short_name) + balise `apple-mobile-web-app-title`.
- [ ] Remplacer les icônes `icon-*.png`.
- [ ] <fonctionnalité 1>
- [ ] <fonctionnalité 2>

## Déploiement

1. Settings → Pages → « Deploy from a branch » → `main` / `/ (root)`.
2. Ouvrir l'URL dans Safari → Partager → « Sur l'écran d'accueil ».
3. (Optionnel) Topic `homebase` pour l'avoir dans HomeBase.

## À ne pas faire

- Pas de token/clé secrète dans un fichier (repo public).
- Ne pas oublier de bumper `CACHE` (sinon vieille version servie en cache).
