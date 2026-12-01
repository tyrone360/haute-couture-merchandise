const CACHE_NAME = "haute-couture-v9";
const FILES_TO_CACHE = [

        "./fonts/BebasNeue-Regular.ttf",
    "./fonts/Inter-Regular.ttf",
    "./fonts/Inter-Medium.ttf",
    "./fonts/Inter-SemiBold.ttf",
    "./fonts/Inter-Bold.ttf",
    "./fonts/Inter-ExtraBold.ttf",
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
    "./js/jspdf.umd.min.js",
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

   // DON COLLECTION
"./_assets/_don_collection/12.jpeg",
"./_assets/_don_collection/14.jpeg",
"./_assets/_don_collection/discipline%20t%20shirt.jpeg",
"./_assets/_don_collection/mindset%202%20front.jpeg",
"./_assets/_don_collection/mindset%202%20back.jpeg",
"./_assets/_don_collection/the%20roots%201%20front.jpeg",
"./_assets/_don_collection/the%20roots%201%20back.jpeg",
// DON CAPS
"./_assets/_Caps/1-Panel%20Cap%20(Black&Gold).jpeg",
"./_assets/_Caps/2-Panel%20Cap%20(Black&Silver).jpeg",
"./_assets/_Caps/3-Panel%20Cap%20(White&Black).jpeg",
"./_assets/_Caps/4-Panel%20(White&Yellow).jpeg"
];

// ======================================
// INSTALL
// ======================================

self.addEventListener("install", event => {

    event.waitUntil((async () => {

        const cache = await caches.open(CACHE_NAME);

        for (const file of FILES_TO_CACHE) {

            try {
                await cache.add(file);
                console.log("Cached successfully:", file);

            } catch (error) {

                console.error("FAILED TO CACHE:", file, error);
                throw error;

            }

        }

        await self.skipWaiting();

    })());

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

                // SHOW OFFLINE PAGE FOR NAVIGATION
                if (event.request.mode === "navigate") {
                    return caches.match("./offline.html");
                }

                // RETURN A CLEAR 404 FOR MISSING ASSETS
                return new Response("File unavailable offline.", {
                    status: 503,
                    statusText: "Service Unavailable"
                });

            });

        })

    );

});
