/* Service worker: permite instalar la app y mostrar notificaciones.
   Siempre busca la versión nueva en internet; si no hay conexión, usa la guardada. */
var CACHE = "adviento-lau-v1";

self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(function (r) {
      if (r && r.ok && r.type === "basic") {
        var copia = r.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copia); });
      }
      return r;
    }).catch(function () { return caches.match(e.request); })
  );
});

self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (lista) {
      for (var i = 0; i < lista.length; i++) { if ("focus" in lista[i]) return lista[i].focus(); }
      return self.clients.openWindow("./");
    })
  );
});
