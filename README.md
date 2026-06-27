# &lt;nom du projet&gt;

&lt;Une ligne de description.&gt;

> Repo créé depuis le template **homebase-template**. PWA sombre, installable,
> compatible HomeBase, hors-ligne. Suis la checklist ci-dessous, puis supprime ce bloc.

## Après avoir cliqué « Use this template »

1. **Nom de l'app** — dans `manifest.json` : `name` et `short_name`. Dans `index.html` :
   le `<title>` et la balise `apple-mobile-web-app-title`.
2. **Icônes** — remplace `icon-180.png`, `icon-192.png`, `icon-512.png` et
   `icon-maskable-512.png` (garde les mêmes noms et tailles). Carrés pleins, sans coins
   arrondis (iOS applique son propre masque) ; pour la maskable, garde le visuel dans la
   zone centrale (~80 %).
3. **Ton app** — remplace le bloc « starter » de `index.html` par ton contenu.
   Les couleurs sont dans `:root` (haut de `index.html`).
4. **Apparaître dans HomeBase** — ajoute le topic `homebase` au repo
   (*page du repo → roue ⚙️ « About » → Topics → `homebase` → Save*) et garde
   `index.html` à la racine.

## Déploiement

- **Pages** : *Settings → Pages → Source : « Deploy from a branch » → `main` / `/ (root)`*.
  L'app sera servie à `https://baillebye.github.io/<repo>/`.
- **Installer (iOS)** : ouvrir l'URL dans **Safari** → Partager → **« Sur l'écran d'accueil »**.

## ⚠️ À chaque déploiement

Incrémente `CACHE` dans `sw.js` (`projet-v1` → `projet-v2`…). Sans ça, les appareils
servent l'ancienne version depuis le cache du service worker — le piège classique des PWA.

Une fois `CACHE` bumpé, l'app affiche automatiquement une barre « mettre à jour » (mise à
jour contrôlée, déjà câblée) : l'utilisateur choisit quand recharger.

## Fichiers

```
index.html        l'app (HTML + CSS + JS tout-en-un)
manifest.json     manifest PWA
sw.js             service worker (offline + cache)
CLAUDE.md         brief technique à remplir
icon-*.png        icônes (à remplacer)
```
