const CACHE_NAME = "ktct-learn-v3";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./manifest.json",
  "./icon.svg",
  "./data/chuong1.js",
  "./data/chuong2.js",
  "./data/chuong3.js",
  "./data/chuong4.js",
  "./data/chuong5.js",
  "./data/chuong6.js",
  "./data/nangcao_c2.js",
  "./data/nangcao_c3.js",
  "./data/nangcao_c4.js",
  "./data/nangcao_c5.js",
  "./data/nangcao_c6.js",
  "./data/de_hk251.js",
  "./data/de_hk241_231.js",
  "./data/de_hk221.js",
  "./data/baitap_c3.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Network-First: có mạng luôn lấy bản câu hỏi mới nhất, mất mạng tự dùng cache offline
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
