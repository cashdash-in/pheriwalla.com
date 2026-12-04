// Resell Ready: receives photos shared from WhatsApp or the gallery (Android) and hands them to the upload page.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "POST" || !u.pathname.endsWith("/add.html") || !u.searchParams.has("share")) return;
  e.respondWith((async () => {
    try {
      const form = await e.request.formData();
      const c = await caches.open("rr-share");
      let i = 0;
      for (const f of form.getAll("media")) {
        if (!(f instanceof File)) continue;
        await c.put(new URL(`__share/${Date.now()}-${i++}`, self.registration.scope).href,
          new Response(f, { headers: { "Content-Type": f.type || "application/octet-stream", "x-name": encodeURIComponent(f.name || "photo") } }));
      }
    } catch (err) { console.error(err); }
    return Response.redirect(new URL("add.html?share=1", self.registration.scope).href, 303);
  })());
});

// "New products" alerts: show the notification, and open the reseller's page on "New today" when tapped.
self.addEventListener("push", (e) => {
  let m = {};
  try { m = e.data ? e.data.json() : {}; } catch { m = { title: "Resell Ready", body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(m.title || "Resell Ready", {
    body: m.body || "", tag: m.tag || "rr", renotify: true, data: { url: m.url || self.registration.scope },
    icon: new URL("lib/icon-192.png", self.registration.scope).href, badge: new URL("lib/icon-192.png", self.registration.scope).href,
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || self.registration.scope;
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const w of wins) {
      if (new URL(w.url).origin === new URL(url).origin && "navigate" in w) { try { await w.navigate(url); return w.focus(); } catch { /* fall through */ } }
    }
    return self.clients.openWindow(url);
  })());
});
