const CACHE_NAME = 'scs-app-v3';
const PRECACHE_URLS = ['/', '/index.html', '/scs.png'];

// Saat diinstal, langsung donlod halaman utama (Syarat mutlak Chrome PWA)
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(PRECACHE_URLS))
            .then(() => self.skipWaiting())
    );
});

// Hapus cache versi lama
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cache) => {
                    if (cache !== CACHE_NAME) {
                        return caches.delete(cache);
                    }
                })
            );
        }).then(() => self.clients.claim())
    );
});

// Strategi: Network First, fallback to Cache
self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;
    if (!event.request.url.startsWith(self.location.origin)) return;

    event.respondWith(
        fetch(event.request)
            .then((response) => {
                const responseClone = response.clone();
                caches.open(CACHE_NAME).then((cache) => {
                    cache.put(event.request, responseClone);
                });
                return response;
            })
            .catch(() => {
                // Kalau offline, lempar halaman dari cache
                return caches.match(event.request).then((res) => {
                    return res || caches.match('/');
                });
            })
    );
});

// --- OFFLINE FALLBACK UNTUK PRINT STARTLIST (NON-DESTRUCTIVE) ---
self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;

    const url = new URL(req.url);
    if (url.origin !== self.location.origin) return;

    const isStartlistOrAsset =
        url.pathname.includes('print-startlist') ||
        url.pathname.startsWith('/assets/') ||
        url.pathname.startsWith('/book/');

    if (!isStartlistOrAsset) return;

    event.respondWith(
        fetch(req)
            .then((networkRes) => {
                if (networkRes && networkRes.ok) {
                    const copy = networkRes.clone();
                    caches.open('f1s-startlist-assets-v1').then((cache) => cache.put(req, copy));
                }
                return networkRes;
            })
            .catch(async () => {
                const cache = await caches.open('f1s-startlist-assets-v1');
                const cachedExact = await cache.match(req);
                if (cachedExact) return cachedExact;
                const cachedIgnoreSearch = await cache.match(req, { ignoreSearch: true });
                if (cachedIgnoreSearch) return cachedIgnoreSearch;
                return caches.match(req, { ignoreSearch: true });
            })
    );
});
