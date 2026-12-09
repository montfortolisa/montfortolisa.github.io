const CACHE='lmh-full-v5';
const FILES=["./", "index.html", "privacy.html", "manifest.json", "ch1.svg", "ch10.svg", "ch11.svg", "ch12.svg", "ch13.svg", "ch14.svg", "ch15.svg", "ch2.svg", "ch3.svg", "ch4.svg", "ch5.svg", "ch6.svg", "ch7.svg", "ch8.svg", "ch9.svg", "cover.png", "editor_photo.jpg", "fig-gutbrain.png", "fig-help.png", "fig-plate.png", "fig-sleep.png", "fig-stress.png", "icon-192.png", "icon-512.png", "icon-maskable-192.png", "icon-maskable-512.png", "qr_app.png", "screen-chapter.png", "screen-crisis.png", "screen-home.png", "screen-worksheet.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k.startsWith('lmh-')).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
