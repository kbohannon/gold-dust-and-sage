// Self-clearing Service Worker v9: wipes all old cached versions on iPhone/Mac and unregisters itself
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: "window" }))
      .then((clients) => {
        clients.forEach((client) => {
          if ("navigate" in client) client.navigate(client.url);
        });
      })
  );
});

self.addEventListener("fetch", (event) => {
  // Always pass straight through to network
  event.respondWith(fetch(event.request));
});
