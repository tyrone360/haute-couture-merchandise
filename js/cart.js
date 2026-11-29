
// ======================================
// HAUTE COUTURE - SHOPPING CART
// ======================================

function getCart() {

    try {
        return JSON.parse(localStorage.getItem("hauteCoutureCart")) || [];
    } catch {
        return [];
    }

}

function saveCart(cart) {

    localStorage.setItem(
        "hauteCoutureCart",
        JSON.stringify(cart)
    );

}


// ======================================
// UPDATE CART COUNTER
// ======================================

function updateCartCount() {

    const cartCount = document.getElementById("cartCount");

    if (!cartCount) return;

    const cart = getCart();
    

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalItems;

}


// ======================================
// ADD PRODUCT TO CART
// ======================================

function addToCart(productId, button) {

    const product = products.find(item => item.id === productId);

    if (!product) {
        alert("Product could not be found.");
        return;
    }

    const colour = document.getElementById(`colour-${productId}`).value;
    const size = document.getElementById(`size-${productId}`).value;

    const quantity = parseInt(
        document.getElementById(`quantity-${productId}`).value
    );

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
        alert("Please select a quantity between 1 and 10.");
        return;
    }

    const cart = getCart();

    const existingItem = cart.find(item =>
        item.id === productId &&
        item.colour === colour &&
        item.size === size
    );

    if (existingItem) {

        if (existingItem.quantity + quantity > 10) {
            alert("Maximum quantity for this product and option is 10.");
            return;
        }

        existingItem.quantity += quantity;

    } else {

        cart.push({
            id: product.id,
            name: product.name,
            image: product.image,
            price: product.price,
            colour: colour,
            size: size,
            quantity: quantity
        });

    }

    saveCart(cart);

    updateCartCount();

    showCartFeedback(button);

}


// ======================================
// PREMIUM BUTTON AND CART ANIMATIONS
// ======================================

function showCartFeedback(button) {

    const cartNav = document.querySelector(".cart-nav");
    const cartCount = document.getElementById("cartCount");

    button.classList.remove("rippling", "added");

    void button.offsetWidth;

    button.classList.add("rippling", "added");

    button.textContent = "ADDED ✓";

    if (cartNav) {

        cartNav.classList.remove("cart-wave");

        void cartNav.offsetWidth;

        cartNav.classList.add("cart-wave");

        setTimeout(() => {
            cartNav.classList.remove("cart-wave");
        }, 650);

    }

    if (cartCount) {

        cartCount.classList.remove("counter-pop");

        void cartCount.offsetWidth;

        cartCount.classList.add("counter-pop");

    }

    setTimeout(() => {

        button.textContent = "ADD TO CART";

        button.classList.remove("rippling", "added");

    }, 1200);

}


// ======================================
// DISPLAY CART PRODUCTS
// ======================================

function displayCart() {

    const cartItems = document.getElementById("cartItems");
    const emptyCart = document.getElementById("emptyCart");
    const cartSummary = document.getElementById("cartSummary");
    const cartSubtotal = document.getElementById("cartSubtotal");
    const cartItemLabel = document.getElementById("cartItemLabel");

    if (!cartItems) return;

const cart = getCart();

// Update saved product names
if (typeof products !== "undefined" && Array.isArray(products)) {

    cart.forEach(item => {

        const product = products.find(product => product.id === item.id);

        if (product) {
            item.name = product.name;
        }

    });

    saveCart(cart);

}

updateCartCount();

    if (cart.length === 0) {

        cartItems.innerHTML = "";

        emptyCart.hidden = false;

        cartSummary.hidden = true;

        cartItemLabel.textContent = "NO ITEMS SELECTED";

        return;

    }

    emptyCart.hidden = true;

    cartSummary.hidden = false;

    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartItemLabel.textContent =
        `${totalQuantity} SELECTED PIECE${totalQuantity === 1 ? "" : "S"}`;

    cartItems.innerHTML = cart.map((item, index) => `

        <article class="cart-item">

            <img
                src="${item.image}"
                alt="${item.name}"
                class="cart-product-image">

            <div class="cart-product-details">

                <p class="cart-product-category">
                    HAUTE COUTURE / 2026
                </p>

                <h2>${item.name}</h2>

                <p class="cart-product-option">
                    Colour: ${item.colour}
                </p>

                <p class="cart-product-option">
                    Size: ${item.size}
                </p>

                <strong class="cart-product-price">
                    R${(item.price * item.quantity).toFixed(2)}
                </strong>

                <div class="cart-controls">

                    <div class="quantity-control">

                        <button
                            type="button"
                            onclick="changeCartQuantity(${index}, -1)"
                            aria-label="Decrease quantity">
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button
                            type="button"
                            onclick="changeCartQuantity(${index}, 1)"
                            aria-label="Increase quantity">
                            +
                        </button>

                    </div>

                    <button
                        type="button"
                        class="remove-item-btn"
                        onclick="removeCartItem(${index})">
                        REMOVE
                    </button>

                </div>

            </div>

        </article>

    `).join("");

    const subtotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    cartSubtotal.textContent = `R${subtotal.toFixed(2)}`;

}


// ======================================
// CHANGE PRODUCT QUANTITY
// ======================================

function changeCartQuantity(index, change) {

    const cart = getCart();

    if (!cart[index]) return;

    const newQuantity = cart[index].quantity + change;

    if (newQuantity < 1) return;

    if (newQuantity > 10) {
        alert("Maximum quantity is 10 for each cart item.");
        return;
    }

    cart[index].quantity = newQuantity;

    saveCart(cart);

    displayCart();

}


// ======================================
// REMOVE INDIVIDUAL PRODUCT
// ======================================

function removeCartItem(index) {

    const cart = getCart();

    if (!cart[index]) return;

    cart.splice(index, 1);

    saveCart(cart);

    displayCart();

}


// ======================================
// CLEAR ENTIRE CART
// ======================================

function clearCart() {

    const cart = getCart();

    if (cart.length === 0) return;

    const confirmed = confirm(
        "Are you sure you want to remove all items from your cart?"
    );

    if (!confirmed) return;

    saveCart([]);

    displayCart();

}


// ======================================
// LOAD CART
// ======================================

document.addEventListener("DOMContentLoaded", function() {

    updateCartCount();

    displayCart();

});
