
// ======================================
// HAUTE COUTURE - HOMEPAGE INTERACTIONS
// ======================================

const introScreen = document.getElementById("introScreen");
const mainWebsite = document.getElementById("mainWebsite");

const enterSlider = document.getElementById("enterSlider");
const slideText = document.getElementById("slideText");

// Support both old and new navbar class names
const navigation = document.querySelector(
    ".bottom-navbar, .bottom-navigation"
);

let websiteEntered = false;


// ======================================
// SCROLL REVEAL
// ======================================

const revealObserver = {

    observer: null,

    observeAll() {

        if (!("IntersectionObserver" in window)) {
            document.querySelectorAll(".reveal")
                .forEach(element => element.classList.add("show"));
            return;
        }

        if (!this.observer) {

            this.observer = new IntersectionObserver((entries) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        this.observer.unobserve(entry.target);

                    }

                });

            }, {
                threshold: 0.12
            });

        }

        document.querySelectorAll(".reveal:not(.show)")
            .forEach(element => this.observer.observe(element));

    }

};


// ======================================
// OPEN WEBSITE
// ======================================

function enterWebsite() {

    if (websiteEntered) return;

    websiteEntered = true;

    if (introScreen) {
        introScreen.classList.add("hidden");
    }

    if (mainWebsite) {
        mainWebsite.classList.add("visible");
    }

    document.body.classList.add("website-entered");

    document.body.style.overflowY = "auto";
    document.body.style.overflowX = "hidden";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Show bottom navigation
    if (navigation) {
        navigation.style.opacity = "1";
        navigation.style.pointerEvents = "auto";
    }

    // Start homepage animations
    setTimeout(() => {

        document.querySelectorAll(
            ".hero-content.reveal, .hero-image.reveal"
        ).forEach(element => {
            element.classList.add("show");
        });

        revealObserver.observeAll();

    }, 250);

}


// ======================================
// SWIPE TO ENTER
// ======================================

if (enterSlider) {

    enterSlider.addEventListener("input", function () {

        if (websiteEntered) return;

        const progress = Number(this.value);

        const sliderContainer = this.closest(".slide-container");

        if (!sliderContainer) return;

        const availableWidth = sliderContainer.clientWidth - 58;

        const knobPosition = 8 +
            (progress / 100) * availableWidth;

        sliderContainer.style.setProperty(
            "--knob-position",
            `${knobPosition}px`
        );

        sliderContainer.style.setProperty(
            "--progress",
            `${progress}%`
        );

        if (progress >= 95) {

            if (slideText) {
                slideText.textContent = "WELCOME";
            }

            enterWebsite();

        } else if (progress > 10) {

            if (slideText) {
                slideText.textContent = "KEEP SWIPING →";
            }

        } else {

            if (slideText) {
                slideText.textContent = "SLIDE TO ENTER →";
            }

        }

    });


    // Reset if the user releases before completing
    enterSlider.addEventListener("change", function () {

        if (websiteEntered) return;

        this.value = 0;

        const sliderContainer = this.closest(".slide-container");

        if (sliderContainer) {

            sliderContainer.style.setProperty(
                "--knob-position",
                "8px"
            );

            sliderContainer.style.setProperty(
                "--progress",
                "0%"
            );

        }

        if (slideText) {
            slideText.textContent = "SLIDE TO ENTER →";
        }

    });

}


// ======================================
// INITIAL WEBSITE STATE
// ======================================

document.body.style.overflowY = "hidden";

if (navigation) {
    navigation.style.opacity = "0";
    navigation.style.pointerEvents = "none";
}

 // ======================================
 // HAUTE COUTURE - AUTOMATIC APP UPDATES
 // ======================================

if ("serviceWorker" in navigator) {

    let refreshingPage = false;

    // Check whether this page was already controlled
    const hadController = Boolean(
        navigator.serviceWorker.controller
    );

    // Refresh when a new service worker takes control
    navigator.serviceWorker.addEventListener(
        "controllerchange",
        () => {

            if (!hadController || refreshingPage) {
                return;
            }

            refreshingPage = true;

            console.log("HAUTE COUTURE update activated.");

            window.location.reload();

        }
    );

    window.addEventListener("load", async () => {

        try {

            const registration =
                await navigator.serviceWorker.register(
                    "./service-worker.js",
                    {
                        updateViaCache: "none"
                    }
                );

            console.log(
                "HAUTE COUTURE app registered:",
                registration.scope
            );

            // Check the server for a newer worker version
            await registration.update();

            // Detect when a new version is installing
            registration.addEventListener(
                "updatefound",
                () => {

                    const newWorker = registration.installing;

                    if (!newWorker) return;

                    newWorker.addEventListener(
                        "statechange",
                        () => {

                            if (
                                newWorker.state === "installed" &&
                                navigator.serviceWorker.controller
                            ) {

                                console.log(
                                    "A new HAUTE COUTURE version is ready."
                                );

                            }

                        }
                    );

                }
            );

        } catch (error) {

            console.error(
                "PWA update check failed:",
                error
            );

        }

    });

}


// ======================================
// HAUTE COUTURE - APP INSTALLATION
// ======================================

let deferredInstallPrompt = null;

const installButton = document.getElementById("installAppBtn");

// Listen for the browser installation event
window.addEventListener("beforeinstallprompt", (event) => {

    event.preventDefault();

    deferredInstallPrompt = event;

    if (installButton) {
        installButton.hidden = false;
    }

});

// Customer clicks the installation button
if (installButton) {

    installButton.addEventListener("click", async () => {

        if (!deferredInstallPrompt) {
            return;
        }

        deferredInstallPrompt.prompt();

        const result = await deferredInstallPrompt.userChoice;

        if (result.outcome === "accepted") {
            console.log("HAUTE COUTURE installation accepted.");
        } else {
            console.log("HAUTE COUTURE installation dismissed.");
        }

        deferredInstallPrompt = null;

        installButton.hidden = true;

    });

}

// Detect successful installation
window.addEventListener("appinstalled", () => {

    console.log("HAUTE COUTURE successfully installed.");

    if (installButton) {
        installButton.hidden = true;
    }

    deferredInstallPrompt = null;

});
