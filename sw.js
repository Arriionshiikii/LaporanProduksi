const C = "laporan-produksi-v1";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./arion-logo.png"];
const XLSX = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";

self.addEventListener("install", e => e.waitUntil((async () => {
  const c = await caches.open(C);
  await c.addAll(FILES);
  await c.add(XLSX).catch(() => {});
  await self.skipWaiting();
})()));

self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== C) await caches.delete(k);
  await self.clients.claim();
})()));

// network dulu supaya update langsung terlihat; kalau offline pakai salinan tersimpan
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith((async () => {
    const c = await caches.open(C);
    try {
      const res = await fetch(e.request);
      if (res && (res.ok || res.type === "opaque")) c.put(e.request, res.clone()).catch(() => {});
      return res;
    } catch (err) {
      const hit = await c.match(e.request);
      if (hit) return hit;
      if (e.request.mode === "navigate") return c.match("./index.html");
      throw err;
    }
  })());
});
