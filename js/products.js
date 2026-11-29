
// ======================================
// HAUTE COUTURE - PRODUCTS
// ======================================

const products = [
    {
        id: 1,
        name: "COIN 2ND GEN",
        image: "_assets/_iterms/Coin T-shirt 2.jpeg",
        price: 200,
        message: "THE VALUE OF YOUR DREAM"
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
        message: "GREATNESS BEGINS WITHIN"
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
        message: "BECOME THE VISION"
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
    collection: "dawn"
}
];


// ======================================
// DISPLAY EXISTING PRODUCTS
// ======================================

function displayProducts() {

    const productGrid = document.getElementById("productGrid");

    if (!productGrid) return;

    const existingProducts = products.filter(
        product => product.collection !== "dawn"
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

    displayDawnCollection();

}


// ======================================
// DAWN COLLECTION DISPLAY
// ======================================

function displayDawnCollection() {

    const productGrid = document.getElementById("productGrid");

    if (!productGrid) return;

    if (document.getElementById("dawnCollection")) return;

    const dawnProduct = products.find(
        product => product.collection === "dawn"
    );

    if (!dawnProduct) return;

    const dawnSection = document.createElement("section");

    dawnSection.id = "dawnCollection";
    dawnSection.className = "dawn-collection";
    dawnSection.id = "dawn-collection";

    dawnSection.innerHTML = `

        <!-- FIRST IMAGE: EDITORIAL DISPLAY -->

        <div class="dawn-editorial">

            <img
                src="_assets/_don_collection/12.jpeg"
                alt="Dawn Collection editorial"
                class="product-photo dawn-editorial-image"
                data-full-image="_assets/_don_collection/12.jpeg"
                data-product-name="DAWN COLLECTION"
                loading="lazy"
            >

            <div class="dawn-editorial-content">

                <p>HAUTE COUTURE MERCHANDISE PRESENTS</p>

                <h2>THE DAWN <span>COLLECTION</span></h2>

                <div class="dawn-divider"></div>

                <p class="dawn-tagline">
                    A NEW DAY. A NEW EXPRESSION. THE SAME IDENTITY.
                </p>

                <span>DISCOVER THE COLLECTION / 2026</span>

            </div>

        </div>


        <!-- SECOND IMAGE: SHOPPING DISPLAY -->

        <div class="dawn-shopping">

            <div class="dawn-shopping-heading">

                <p>02 / THE COLLECTION</p>

                <h2>DISCOVER <span>DAWN</span></h2>

                <p>DESIGNED TO MAKE A STATEMENT.</p>

            </div>


            <article class="dawn-product-card">

                <div class="dawn-product-image">

                    <img
                        src="${dawnProduct.image}"
                        alt="${dawnProduct.name}"
                        class="product-photo"
                        data-full-image="${dawnProduct.image}"
                        data-product-name="${dawnProduct.name}"
                        loading="lazy"
                    >

                    <span class="dawn-product-label">
                        NEW COLLECTION
                    </span>

                </div>


                <div class="dawn-product-info">

                    <p class="product-message">
                        ${dawnProduct.message}
                    </p>

                    <h3>${dawnProduct.name}</h3>

                    <p class="product-price">
                        R${dawnProduct.price.toFixed(2)}
                    </p>


                    <!-- COLOUR STORAGE -->

                    <select id="colour-${dawnProduct.id}" hidden>
                        <option value="Black" selected>Black</option>
                        <option value="White">White</option>
                        <option value="Blue">Blue</option>
                        <option value="Red">Red</option>
                    </select>


                    <!-- SIZE STORAGE -->

                    <select id="size-${dawnProduct.id}" hidden>
                        <option value="S">S</option>
                        <option value="M" selected>M</option>
                        <option value="L">L</option>
                        <option value="XL">XL</option>
                    </select>


                    <span class="option-label">SELECT COLOUR</span>

                    <div class="colour-options">

                        <button type="button"
                            class="colour-option black selected"
                            aria-label="Black"
                            title="Black"
                            onclick="selectProductColour(9, 'Black', this)">
                        </button>

                        <button type="button"
                            class="colour-option white"
                            aria-label="White"
                            title="White"
                            onclick="selectProductColour(9, 'White', this)">
                        </button>

                        <button type="button"
                            class="colour-option blue"
                            aria-label="Blue"
                            title="Blue"
                            onclick="selectProductColour(9, 'Blue', this)">
                        </button>

                        <button type="button"
                            class="colour-option red"
                            aria-label="Red"
                            title="Red"
                            onclick="selectProductColour(9, 'Red', this)">
                        </button>

                    </div>


                    <span class="option-label">SELECT SIZE</span>

                    <div class="size-options">

                        ${["S", "M", "L", "XL"].map(size => `
                            <button type="button"
                                class="size-option ${size === "M" ? "selected" : ""}"
                                onclick="selectProductSize(9, '${size}', this)">
                                ${size}
                            </button>
                        `).join("")}

                    </div>


                    <label class="option-label" for="quantity-9">
                        QUANTITY
                    </label>

                    <input
                        class="quantity-input"
                        type="number"
                        id="quantity-9"
                        value="1"
                        min="1"
                        max="10"
                    >


                    <button
                        type="button"
                        class="add-cart-btn"
                        onclick="addToCart(9, this)">
                        ADD TO CART
                    </button>

                </div>

            </article>

        </div>

    `;

    productGrid.insertAdjacentElement("afterend", dawnSection);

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

    // Works for existing products AND Dawn Collection images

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
