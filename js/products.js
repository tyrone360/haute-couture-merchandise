
// ======================================
// HAUTE COUTURE - PRODUCTS
// ======================================

const products = [
    {
        id: 1,
        name: "COIN 2ND GEN",
        image: "_assets/_iterms/Coin T-shirt 2.jpeg",
        price: 200,
        message: "THE VALUE OF YOUR DREAM WILL BE DERTMINED"
    },
    {
        id: 2,
        name: "COUTURE IS CULTURE 2ND GEN",
        image: "_assets/_iterms/Coututre is culture.jpeg",
        price: 250,
        message: "HERITAGE IS THE FOUNDATION OF IDENTITY"
    },
    {
        id: 3,
        name: "COIN LOGO",
        image: "_assets/_iterms/Coin Logo T-shirt.jpeg",
        price: 250,
        message: "GREATNESS BEGINS WITHIN YOU AND YOUR VISION"
    },
    {
        id: 4,
        name: "ISTAYELA",
        image: "_assets/_iterms/Istayela T-shirt.jpeg",
        price: 200,
        message: "YOUR JOURNEY DEFINES YOUR CHARACTER"
    },
    {
        id: 5,
        name: "COUTURE IS CULTURE",
        image: "_assets/_iterms/Couture is culture T-shirt.jpeg",
        price: 250,
        message: "THE FUTURE BELONGS TO THE CREATORS"
    },
    {
        id: 6,
        name: "ELEGANCE",
        image: "_assets/_iterms/Elegence T-shirt.jpeg",
        price: 180,
        message: "ELEGANCE IS A STATE OF MIND"
    },
    {
        id: 7,
        name: "HAUTE COUTURE",
        image: "_assets/_iterms/Hauter Cautore T-shirt.jpeg",
        price: 180,
        message: "BECOME THE VISION OF YOUR DREAMS"
    },
    {
        id: 8,
        name: "DOLLAR DREAM",
        image: "_assets/_iterms/Dollar dream T-shirt.jpeg",
        price: 180,
        message: "WEALTH IS BUILT WITH INTENTION"
    },

 
    {
        id: 9,
        name: "THE MAFIA",
        image: "_assets/_don_collection/14.jpeg",
        price: 800,
        message: "THE MAFIA TWO-PIECE SET",
        collection: "don"
    },
    {
        id: 10,
        name: "DISCIPLINE",
        image: "_assets/_don_collection/discipline t shirt.jpeg",
        images: ["_assets/_don_collection/discipline t shirt.jpeg"],
        price: 500,
        message: "DISCIPLINE DEFINES THE JOURNEY",
        collection: "don",
        type: "tshirt"
    },
    {
        id: 11,
        name: "MINDSET 2",
        image: "_assets/_don_collection/mindset 2 front.jpeg",
        images: [
            "_assets/_don_collection/mindset 2 front.jpeg",
            "_assets/_don_collection/mindset 2 back.jpeg"
        ],
        price: 500,
        message: "YOUR MINDSET SHAPES YOUR DIRECTION",
        collection: "don",
        type: "tshirt"
    },
    {
        id: 12,
        name: "THE ROOTS 1",
        image: "_assets/_don_collection/the roots 1 front.jpeg",
        images: [
            "_assets/_don_collection/the roots 1 front.jpeg",
            "_assets/_don_collection/the roots 1 back.jpeg"
        ],
        price: 500,
        message: "NEVER FORGET YOUR ROOTS",
        collection: "don",
        type: "tshirt"
    },
    {
        id: 13,
        name: "1-PANEL CAP",
        image: "_assets/_Caps/1-Panel Cap (Black&Gold).jpeg",
        price: 100,
        message: "BLACK & GOLD",
        colour: "Black & Gold",
        collection: "don",
        type: "cap"
    },
    {
        id: 14,
        name: "2-PANEL CAP",
        image: "_assets/_Caps/2-Panel Cap (Black&Silver).jpeg",
        price: 100,
        message: "BLACK & SILVER",
        colour: "Black & Silver",
        collection: "don",
        type: "cap"
    },
    {
        id: 15,
        name: "3-PANEL CAP",
        image: "_assets/_Caps/3-Panel Cap (White&Black).jpeg",
        price: 100,
        message: "WHITE & BLACK",
        colour: "White & Black",
        collection: "don",
        type: "cap"
    },
    {
        id: 16,
        name: "4-PANEL CAP",
        image: "_assets/_Caps/4-Panel (White&Yellow).jpeg",
        price: 100,
        message: "WHITE & YELLOW",
        colour: "White & Yellow",
        collection: "don",
        type: "cap"
    }
];



// ======================================
// DISPLAY EXISTING PRODUCTS
// ======================================

function displayProducts() {

    const productGrid = document.getElementById("productGrid");

    if (!productGrid) return;

    const existingProducts = products.filter(
        product => product.collection !== "don"
    );

    productGrid.innerHTML = existingProducts.map(product => `
        <article class="product-card">

            <div class="product-image">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                    class="product-photo"
                    data-full-image="${product.image}"
                    data-product-name="${product.name}"
                    loading="lazy"
                >
            </div>

            <div class="product-info">

                <p class="product-message">${product.message}</p>

                <h3>${product.name}</h3>

                <p class="product-price">
                    R${product.price.toFixed(2)}
                </p>

                <select id="colour-${product.id}" hidden>
                    <option value="White" selected>White</option>
                </select>

                <select id="size-${product.id}" hidden>
                    <option value="S">S</option>
                    <option value="M" selected>M</option>
                    <option value="L">L</option>
                    <option value="XL">XL</option>
                </select>

                <span class="option-label">COLOUR</span>

                <div class="colour-options">

                    <button type="button"
                        class="colour-option white selected"
                        aria-label="White"
                        title="White"
                        onclick="selectProductColour(${product.id}, 'White', this)">
                    </button>

                </div>

                <span class="option-label">SIZE</span>

                <div class="size-options">

                    ${["S", "M", "L", "XL"].map(size => `
                        <button type="button"
                            class="size-option ${size === "M" ? "selected" : ""}"
                            onclick="selectProductSize(${product.id}, '${size}', this)">
                            ${size}
                        </button>
                    `).join("")}

                </div>

                <label class="option-label"
                    for="quantity-${product.id}">
                    QUANTITY
                </label>

                <input
                    class="quantity-input"
                    type="number"
                    id="quantity-${product.id}"
                    value="1"
                    min="1"
                    max="10"
                >

                <button
                    type="button"
                    class="add-cart-btn"
                    onclick="addToCart(${product.id}, this)">
                    ADD TO CART
                </button>

            </div>

        </article>
    `).join("");

    displayDonCollection();

}

// ======================================
// DON COLLECTION DISPLAY
// ======================================

function displayDonCollection() {

    const productGrid = document.getElementById("productGrid");

    if (!productGrid) return;

    if (document.getElementById("don-collection")) return;

    const donProducts = products.filter(
        product => product.collection === "don"
    );

    if (!donProducts.length) return;

    const mafia = donProducts.find(product => product.id === 9);

    const tshirts = donProducts.filter(
        product => product.type === "tshirt"
    );

    const caps = donProducts.filter(
        product => product.type === "cap"
    );

    const donSection = document.createElement("section");

    donSection.id = "don-collection";
    donSection.className = "don-collection";

    // PRODUCT CARD GENERATOR

    function createDonCard(product) {

        const isCap = product.type === "cap";
        const isMafia = product.id === 9;
        const images = product.images || [product.image];

        const imageGallery = `
            <div class="don-product-image">

                <img
                    id="don-image-${product.id}"
                    src="${product.image}"
                    alt="${product.name}"
                    class="product-photo"
                    data-full-image="${product.image}"
                    data-product-name="${product.name}"
                    loading="lazy"
                >

                ${images.length > 1 ? `
                    <button
                        type="button"
                        class="don-image-arrow don-image-prev"
                        onclick="changeDonImage(${product.id}, -1)"
                        aria-label="Previous image">
                        &#10094;
                    </button>

                    <button
                        type="button"
                        class="don-image-arrow don-image-next"
                        onclick="changeDonImage(${product.id}, 1)"
                        aria-label="Next image">
                        &#10095;
                    </button>

                    <span class="don-image-count" id="don-count-${product.id}">
                        01 / 02
                    </span>
                ` : ""}

                ${isMafia ? `
                    <span class="don-product-label">
                        NEW COLLECTION
                    </span>
                ` : ""}

            </div>
        `;

        const colourOptions = isMafia
            ? ["Black", "White", "Blue", "Red"]
            : isCap
                ? [product.colour]
                : ["White"];

        const sizeOptions = isCap
            ? ["One Size"]
            : ["S", "M", "L", "XL"];

        const selectedSize = isCap ? "One Size" : "M";

        return `
            <article class="don-product-card ${isCap ? "don-cap-card" : ""}">

                ${imageGallery}

                <div class="don-product-info">

                    <p class="product-message">
                        ${product.message}
                    </p>

                    <h3>${product.name}</h3>

                    <p class="product-price">
                        R${product.price.toFixed(2)}
                    </p>

                    <select id="colour-${product.id}" hidden>
                        ${colourOptions.map((colour, index) => `
                            <option
                                value="${colour}"
                                ${index === 0 ? "selected" : ""}>
                                ${colour}
                            </option>
                        `).join("")}
                    </select>

                    <select id="size-${product.id}" hidden>
                        ${sizeOptions.map(size => `
                            <option
                                value="${size}"
                                ${size === selectedSize ? "selected" : ""}>
                                ${size}
                            </option>
                        `).join("")}
                    </select>

                    ${isMafia ? `
                        <span class="option-label">SELECT COLOUR</span>

                        <div class="colour-options">

                            <button type="button"
                                class="colour-option black selected"
                                onclick="selectProductColour(9, 'Black', this)"
                                aria-label="Black">
                            </button>

                            <button type="button"
                                class="colour-option white"
                                onclick="selectProductColour(9, 'White', this)"
                                aria-label="White">
                            </button>

                            <button type="button"
                                class="colour-option blue"
                                onclick="selectProductColour(9, 'Blue', this)"
                                aria-label="Blue">
                            </button>

                            <button type="button"
                                class="colour-option red"
                                onclick="selectProductColour(9, 'Red', this)"
                                aria-label="Red">
                            </button>

                        </div>
                    ` : `
                        <span class="option-label">
                            ${isCap ? "COLOUR" : "COLOUR"}
                        </span>

                        <p class="don-product-colour">
                            ${colourOptions[0]}
                        </p>
                    `}

                    ${!isCap ? `
                        <span class="option-label">SELECT SIZE</span>

                        <div class="size-options">

                            ${sizeOptions.map(size => `
                                <button
                                    type="button"
                                    class="size-option ${size === selectedSize ? "selected" : ""}"
                                    onclick="selectProductSize(${product.id}, '${size}', this)">
                                    ${size}
                                </button>
                            `).join("")}

                        </div>
                    ` : `
                        <span class="option-label">SIZE</span>
                        <p class="don-product-colour">ONE SIZE</p>
                    `}

                    <label
                        class="option-label"
                        for="quantity-${product.id}">
                        QUANTITY
                    </label>

                    <input
                        class="quantity-input"
                        type="number"
                        id="quantity-${product.id}"
                        value="1"
                        min="1"
                        max="10"
                    >

                    <button
                        type="button"
                        class="add-cart-btn"
                        onclick="addToCart(${product.id}, this)">
                        ADD TO CART
                    </button>

                </div>

            </article>
        `;
    }

    donSection.innerHTML = `

        <!-- DON EDITORIAL -->

        <div class="don-editorial">

            <img
                src="_assets/_don_collection/12.jpeg"
                alt="DON Collection editorial"
                class="product-photo don-editorial-image"
                data-full-image="_assets/_don_collection/12.jpeg"
                data-product-name="DON COLLECTION"
                loading="lazy"
            >

            <div class="don-editorial-content">

                <p>HAUTE COUTURE MERCHANDISE PRESENTS</p>

                <h2>THE DON <span>COLLECTION</span></h2>

                <div class="don-divider"></div>

                <p class="don-tagline">
                    A NEW DAY. A NEW EXPRESSION. THE SAME IDENTITY.
                </p>

                <span>DISCOVER THE COLLECTION / 2026</span>

            </div>

        </div>


        <!-- DON COLLECTION PRODUCTS -->

        <div class="don-shopping">

            <div class="don-shopping-heading">

                <p>02 / THE COLLECTION</p>

                <h2>DISCOVER <span>DON</span></h2>

                <p>DESIGNED TO MAKE A STATEMENT.</p>

            </div>

            <div class="don-product-grid">

                ${mafia ? createDonCard(mafia) : ""}

            </div>


            <!-- DON T-SHIRTS -->

            <div class="don-category-heading">

                <p>03 / THE DON T-SHIRTS</p>

                <h2>DON <span>T-SHIRTS</span></h2>

                <p>THREE DESIGNS. ONE IDENTITY.</p>

            </div>

            <div class="don-product-grid">

                ${tshirts.map(product => createDonCard(product)).join("")}

            </div>


            <!-- DON CAPS -->

            <div class="don-category-heading">

                <p>04 / THE ACCESSORIES</p>

                <h2>DON <span>CAPS</span></h2>

                <p>PANEL CAPS</p>

                <div class="don-cap-description">

                    Born from simplicity, defined by individuality.
                    The 5-panel hat is more than an accessory; it is a
                    statement of identity. Its timeless construction
                    meets contemporary street culture, creating a
                    piece that speaks through understated design.

                    <br><br>

                    Crafted for those who appreciate the details,
                    it represents confidence, creativity and
                    effortless expression.

                </div>

                <p class="don-swipe-hint">
                    SWIPE TO EXPLORE THE DESIGNS →
                </p>

            </div>

           
<div class="don-cap-gallery-wrapper">

    <button
        type="button"
        class="don-cap-nav don-cap-prev"
        onclick="moveDonCaps(-1)"
        aria-label="Previous caps">
        &#10094;
    </button>

    <div class="don-cap-gallery" id="donCapGallery">

        ${caps.map(product => createDonCard(product)).join("")}

    </div>

    <button
        type="button"
        class="don-cap-nav don-cap-next"
        onclick="moveDonCaps(1)"
        aria-label="Next caps">
        &#10095;
    </button>

</div>


        </div>

    `;

    productGrid.insertAdjacentElement("afterend", donSection);


    // ENABLE TOUCH SWIPING FOR FRONT AND BACK T-SHIRT IMAGES

    donProducts
        .filter(product => product.images && product.images.length > 1)
        .forEach(product => {

            const image = document.getElementById(`don-image-${product.id}`);

            if (!image) return;

            let touchStartX = 0;

            image.addEventListener("touchstart", event => {
                touchStartX = event.changedTouches[0].screenX;
            }, { passive: true });

            image.addEventListener("touchend", event => {

                const touchEndX = event.changedTouches[0].screenX;
                const difference = touchStartX - touchEndX;

                if (Math.abs(difference) > 40) {
                    changeDonImage(product.id, difference > 0 ? 1 : -1);
                }

            }, { passive: true });

        });

}

// ======================================
// DON CAPS - LEFT AND RIGHT NAVIGATION
// ======================================

function moveDonCaps(direction) {

    const gallery = document.getElementById("donCapGallery");

    if (!gallery) return;

    const card = gallery.querySelector(".don-product-card");

    if (!card) return;

    const gap = 20;
    const distance = card.offsetWidth + gap;

    gallery.scrollBy({
        left: direction * distance,
        behavior: "smooth"
    });

}


// ======================================
// CHANGE DON PRODUCT IMAGE
// ======================================

function changeDonImage(productId, direction) {

    const product = products.find(item => item.id === productId);

    if (!product || !product.images || product.images.length < 2) return;

    const image = document.getElementById(`don-image-${productId}`);

    if (!image) return;

    let currentIndex = Number(image.dataset.imageIndex || 0);

    currentIndex += direction;

    if (currentIndex >= product.images.length) {
        currentIndex = 0;
    }

    if (currentIndex < 0) {
        currentIndex = product.images.length - 1;
    }

    image.dataset.imageIndex = currentIndex;

    image.src = product.images[currentIndex];
    image.dataset.fullImage = product.images[currentIndex];

    const count = document.getElementById(`don-count-${productId}`);

    if (count) {
        count.textContent =
            `${String(currentIndex + 1).padStart(2, "0")} / ${String(product.images.length).padStart(2, "0")}`;
    }

}


// ======================================
// SELECT COLOUR
// ======================================

function selectProductColour(productId, colour, button) {

    const select = document.getElementById(`colour-${productId}`);

    if (!select) return;

    select.value = colour;

    const options = button.parentElement.querySelectorAll(".colour-option");

    options.forEach(option => option.classList.remove("selected"));

    button.classList.add("selected");

}


// ======================================
// SELECT SIZE
// ======================================

function selectProductSize(productId, size, button) {

    const select = document.getElementById(`size-${productId}`);

    if (!select) return;

    select.value = size;

    const options = button.parentElement.querySelectorAll(".size-option");

    options.forEach(option => option.classList.remove("selected"));

    button.classList.add("selected");

}


// ======================================
// PRODUCT FULL IMAGE VIEWER
// ======================================

function createImageViewer() {

    if (document.getElementById("imageViewer")) return;

    const viewer = document.createElement("div");

    viewer.className = "image-viewer";
    viewer.id = "imageViewer";

    viewer.innerHTML = `
        <button
            type="button"
            class="image-viewer-close"
            id="closeImageViewer"
            aria-label="Close image viewer">
            &times;
        </button>

        <img
            id="expandedProductImage"
            src=""
            alt="Full product image">

        <p id="expandedProductName"></p>
    `;

    document.body.appendChild(viewer);

}


// ======================================
// OPEN PRODUCT IMAGE
// ======================================

function openProductImage(image, name) {

    const viewer = document.getElementById("imageViewer");
    const expandedImage = document.getElementById("expandedProductImage");
    const expandedName = document.getElementById("expandedProductName");

    if (!viewer || !expandedImage || !expandedName) return;

    expandedImage.src = image;
    expandedImage.alt = name;

    expandedName.textContent = name;

    viewer.classList.add("active");

    document.body.style.overflow = "hidden";

}


// ======================================
// CLOSE PRODUCT IMAGE
// ======================================

function closeProductImage() {

    const viewer = document.getElementById("imageViewer");

    if (!viewer) return;

    viewer.classList.remove("active");

    document.body.style.overflow = "";

}


// ======================================
// IMAGE VIEWER EVENTS
// ======================================

function setupImageViewer() {

    const viewer = document.getElementById("imageViewer");
    const closeButton = document.getElementById("closeImageViewer");

    if (!viewer || !closeButton) return;

    // Works for existing products AND Don Collection images

    document.addEventListener("click", function(event) {

        const productImage = event.target.closest(".product-photo");

        if (!productImage) return;

        openProductImage(
            productImage.dataset.fullImage,
            productImage.dataset.productName
        );

    });

    closeButton.addEventListener("click", closeProductImage);

    viewer.addEventListener("click", function(event) {

        if (event.target === viewer) {
            closeProductImage();
        }

    });

    document.addEventListener("keydown", function(event) {

        if (
            event.key === "Escape" &&
            viewer.classList.contains("active")
        ) {
            closeProductImage();
        }

    });

}


// ======================================
// START
// ======================================

document.addEventListener("DOMContentLoaded", function() {

    displayProducts();

    createImageViewer();

    setupImageViewer();

});
