// O app saiu deste endereço. Este service worker substitui o antigo, se desliga
// e recarrega as abas abertas, que então são levadas para /comparai/.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      await self.registration.unregister();
      const clients = await self.clients.matchAll({ type: "window" });
      for (const client of clients) client.navigate(client.url);
    })(),
  );
});
