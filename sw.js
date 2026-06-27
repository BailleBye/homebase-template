/* ============================================================
   Service worker — offline + installable.

   ⚠️  À CHAQUE DÉPLOIEMENT, change le numéro de CACHE
       (projet-v1 -> projet-v2 -> ...). Sinon les appareils
       continuent de servir l'ancienne version mise en cache.
       C'est LE piège des PWA.

   Pense aussi à renommer "projet" par le nom de ton app.
   ============================================================ */

const CACHE = "projet-v1";

// Fichiers de la coquille à mettre en cache (ajoute tes CSS/JS/assets ici).
const SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-180.png",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", (event) => {
  // pas de skipWaiting auto : la nouvelle version attend que l'utilisateur valide
  // (la page affiche une barre « mettre à jour »).
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)));
});

// la page demande l'activation immédiate (bouton « mettre à jour »)
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;   // on laisse passer le cross-origin

  // Cache d'abord, mise à jour en arrière-plan ; repli sur index.html hors-ligne.
  event.respondWith(
    caches.match(req).then(cached => {
      const network = fetch(req)
        .then(res => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE).then(c => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached || caches.match("./index.html"));
      return cached || network;
    })
  );
});
