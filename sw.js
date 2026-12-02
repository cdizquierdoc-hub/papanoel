// Notificaciones push (OneSignal)
importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");

// Service worker: permite "Agregar a pantalla de inicio" y abre rápido aunque la señal sea mala
const CACHE = "pn-delivery-v7";
const FILES = ["./", "./index.html", "./manifest.json", "./countries.geojson",
  "./img/santa-moto.png", "./img/logo-campana.png", "./img/tundra.png", "./img/motozone.png", "./img/kombat.png", "./img/icon-192.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))));
  self.clients.claim();
});
// Red primero (el tracker siempre al día); caché si no hay internet
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request)));
});
