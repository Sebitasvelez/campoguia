/* Página de cambio de dirección: borra lo guardado por la app vieja y envía a la dirección nueva */
const NUEVA = "https://campoguia-agro.github.io/";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => { e.waitUntil((async () => {
  try { const ks = await caches.keys(); await Promise.all(ks.map((k) => caches.delete(k))); } catch (er) {}
  try { await self.registration.unregister(); } catch (er) {}
  try { const cs = await self.clients.matchAll({ type: "window" }); cs.forEach((c) => { try { c.navigate(NUEVA); } catch (er) {} }); } catch (er) {}
})()); });
self.addEventListener("fetch", () => {});
