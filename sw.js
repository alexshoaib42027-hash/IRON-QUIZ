// ============================
// SERVICE WORKER — Offline Cache
// ============================
const CACHE_NAME = 'iron-quiz-v2';
const ASSETS = [
    './',
    './index.html',
    './css/style.css',
    './js/questions.js',
    './js/audio.js',
    './js/app.js',
    './icon-512.png',
    './manifest.json'
];

// Install — cache all assets
self.addEventListener('install', e => {
    e.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ASSETS))
            .then(() => self.skipWaiting())
    );
});

// Activate — clean old caches
self.addEventListener('activate', e => {
    e.waitUntil(
        caches.keys().then(keys =>
            Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
        ).then(() => self.clients.claim())
    );
});

// Fetch — serve from cache, fallback to network
self.addEventListener('fetch', e => {
    e.respondWith(
        caches.match(e.request).then(cached => {
            if (cached) return cached;
            return fetch(e.request).then(response => {
                // Cache new requests dynamically
                if (response.status === 200) {
                    const clone = response.clone();
                    caches.open(CACHE_NAME).then(cache => cache.put(e.request, clone));
                }
                return response;
            });
        }).catch(() => {
            // Offline fallback
            if (e.request.mode === 'navigate') {
                return caches.match('./index.html');
            }
        })
    );
});
