const CACHE_NAME = "haute-couture-v4";
const FILES_TO_CACHE = [
    // MAIN PAGES
    "./",
    "./index.html",
    "./offline.html",
    "./about.html",
    "./cart.html",
    "./checkout.html",
    "./policies.html",
    "./settings.html",
    "./manifest.json",

    // CSS
    "./css/style.css",
    "./css/products.css",
    "./css/cart.css",
    "./css/about.css",
    "./css/policies.css",
    "./css/checkout.css",

    // JAVASCRIPT
    "./js/app.js",
    "./js/cart.js",
    "./js/products.js",
    "./js/whatsapp.js",
    "./js/checkout.js",

    // BRAND LOGO
    "./_assets/_logo/H%20C.jpeg",

    // ADVERT IMAGES
    "./_assets/_advert/1.jpeg",
    "./_assets/_advert/2.jpeg",
    "./icon-192.png",
"./icon-512.png",
    "./_assets/_advert/3.jpeg",
    "./_assets/_advert/4.jpeg",
    "./_assets/_advert/5.jpeg",

    // EXISTING COLLECTION
    "./_assets/_iterms/Coin%20Logo%20T-shirt.jpeg",
    "./_assets/_iterms/Coin%20T-shirt%202.jpeg",
    "./_assets/_iterms/Couture%20is%20culture%20T-shirt.jpeg",
    "./_assets/_iterms/Coututre%20is%20culture.jpeg",
    "./_assets/_iterms/Dollar%20dream%20T-shirt.jpeg",
    "./_assets/_iterms/Elegence%20T-shirt.jpeg",
    "./_assets/_iterms/Hauter%20Cautore%20T-shirt.jpeg",
    "./_assets/_iterms/Istayela%20T-shirt.jpeg",

    // DAWN COLLECTION
    "./_assets/_don_collection/12.jpeg",
    "./_assets/_don_collection/14.jpeg"
];

// ======================================
// INSTALL
// ======================================

self.addEventListener("install", event => {

    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(FILES_TO_CACHE);
        })
    );

    self.skipWaiting();
});

// ======================================
// ACTIVATE
// ======================================

self.addEventListener("activate", event => {

    event.waitUntil(
        caches.keys().then(keys => {
            return Promise.all(
                keys
                    .filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            );
        })
    );

    self.clients.claim();
});

// ======================================
// FETCH
// ======================================

self.addEventListener("fetch", event => {

    if (event.request.method !== "GET") return;

    event.respondWith(

        caches.match(event.request).then(cachedResponse => {

            // RETURN CACHED FILE
            if (cachedResponse) {
                return cachedResponse;
            }

            // TRY INTERNET CONNECTION
            return fetch(event.request).catch(() => {

                // SHOW CUSTOM OFFLINE PAGE
                if (event.request.mode === "navigate") {
                    return caches.match("./offline.html");
                }

                return Response.error();

            });

        })

    );
});
