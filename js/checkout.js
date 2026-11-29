
// ======================================
// HAUTE COUTURE - CHECKOUT
// ======================================

const WHATSAPP_NUMBER = "27601040251";
const DELIVERY_FEE = 150;

let currentOrder = null;


// ======================================
// GET CART
// ======================================

function getCheckoutCart() {

    try {
        return JSON.parse(
            localStorage.getItem("hauteCoutureCart")
        ) || [];
    } catch {
        return [];
    }

}


// ======================================
// FORMAT PRICE
// ======================================

function formatPrice(amount) {
    return "R" + Number(amount).toFixed(2);
}


// ======================================
// CALCULATE SUBTOTAL
// ======================================

function calculateSubtotal(cart) {

    return cart.reduce(
        (total, item) =>
            total + Number(item.price) * Number(item.quantity),
        0
    );

}


// ======================================
// DISPLAY ORDER SUMMARY
// ======================================

function displayCheckoutOrder() {

    const cart = getCheckoutCart();

    const checkoutItems = document.getElementById("checkoutItems");
    const checkoutSubtotal = document.getElementById("checkoutSubtotal");
    const checkoutDelivery = document.getElementById("checkoutDelivery");
    const checkoutTotal = document.getElementById("checkoutTotal");
    const cartCount = document.getElementById("cartCount");
    const checkoutButton = document.querySelector(".whatsapp-checkout-btn");

    const totalQuantity = cart.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
    );

    if (cartCount) {
        cartCount.textContent = totalQuantity;
    }

    if (cart.length === 0) {

        checkoutItems.textContent = "Your cart is empty.";
        checkoutSubtotal.textContent = "R0.00";

        if (checkoutDelivery) {
            checkoutDelivery.textContent = "R0.00";
        }

        checkoutTotal.textContent = "R0.00";

        if (checkoutButton) {
            checkoutButton.disabled = true;
            checkoutButton.textContent = "YOUR CART IS EMPTY";
        }

        return;
    }

    checkoutItems.innerHTML = "";

    cart.forEach(item => {

        const product = document.createElement("article");
        product.className = "checkout-product";

        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name || "Selected product";

        const info = document.createElement("div");
        info.className = "checkout-product-info";

        const name = document.createElement("h3");
        name.textContent = item.name || "HAUTE COUTURE PRODUCT";

        const options = document.createElement("p");
        options.textContent =
            `Colour: ${item.colour || "Not specified"} | Size: ${item.size || "Not specified"}`;

        const quantity = document.createElement("p");
        quantity.textContent = `Quantity: ${item.quantity}`;

        const price = document.createElement("strong");
        price.className = "checkout-product-price";
        price.textContent = formatPrice(
            Number(item.price) * Number(item.quantity)
        );

        info.append(name, options, quantity);
        product.append(image, info, price);

        checkoutItems.appendChild(product);

    });

    const subtotal = calculateSubtotal(cart);
    const total = subtotal + DELIVERY_FEE;

    checkoutSubtotal.textContent = formatPrice(subtotal);

    if (checkoutDelivery) {
        checkoutDelivery.textContent = formatPrice(DELIVERY_FEE);
    }

    checkoutTotal.textContent = formatPrice(total);

}


// ======================================
// DELIVERY INSTRUCTIONS
// ======================================

function updateDeliveryInstructions() {

    const method = document.getElementById("deliveryMethod").value;

    const detailsGroup = document.getElementById("deliveryDetailsGroup");
    const detailsLabel = document.getElementById("deliveryDetailsLabel");
    const detailsInput = document.getElementById("deliveryDetails");
    const deliveryHelp = document.getElementById("deliveryHelp");

    detailsGroup.hidden = !method;
    detailsInput.required = Boolean(method);

    if (method === "PAXI") {

        detailsLabel.textContent = "PAXI DELIVERY DETAILS *";

        detailsInput.placeholder =
            "Enter your preferred PAXI point name, location and recipient details.";

        deliveryHelp.textContent =
            "Provide the PAXI collection point and its location so the shop can confirm delivery arrangements.";

    } else if (method === "The Courier Guy") {

        detailsLabel.textContent = "COURIER DELIVERY ADDRESS *";

        detailsInput.placeholder =
            "Street address, suburb, city, province and postal code.";

        deliveryHelp.textContent =
            "Enter the full physical delivery address and useful delivery instructions.";

    } else {

        detailsInput.value = "";

    }

}


// ======================================
// CREATE ORDER REFERENCE
// ======================================

function generateOrderReference() {

    return "HC-" + Date.now().toString().slice(-8);

}


// ======================================
// GENERATE CUSTOMER PDF
// ======================================

async function downloadOrderPDF() {

    if (!currentOrder) {
        alert("No order is available to download.");
        return;
    }

    if (!window.jspdf || !window.jspdf.jsPDF) {
        alert("PDF library could not load. Please refresh and try again.");
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const order = currentOrder;

    let y = 25;

    // ======================================
    // LOAD HAUTE COUTURE LOGO
    // ======================================

    try {

        const logo = new Image();
       logo.src = "_assets/_logo/H%20C.jpeg";

        await new Promise((resolve, reject) => {
            logo.onload = resolve;
            logo.onerror = reject;
        });

        const canvas = document.createElement("canvas");
        canvas.width = logo.naturalWidth;
        canvas.height = logo.naturalHeight;

        const context = canvas.getContext("2d");
        context.drawImage(logo, 0, 0);

        const logoData = canvas.toDataURL("image/jpeg", 0.95);

        // Preserve original proportions
        const maxWidth = 45;
        const maxHeight = 30;

        const ratio = Math.min(
            maxWidth / logo.naturalWidth,
            maxHeight / logo.naturalHeight
        );

        const logoWidth = logo.naturalWidth * ratio;
        const logoHeight = logo.naturalHeight * ratio;

        doc.addImage(
            logoData,
            "JPEG",
            (210 - logoWidth) / 2,
            10,
            logoWidth,
            logoHeight
        );

        y = 10 + logoHeight + 10;

    } catch (error) {

        console.error("Logo could not be loaded:", error);

        alert("The PDF logo could not be loaded. Check the logo file path.");

        return;
    }

    // ======================================
    // BRAND HEADING
    // ======================================

    doc.setTextColor(25, 25, 25);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("HAUTE COUTURE", 105, y, { align: "center" });

    y += 8;

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text("COUTURE IS CULTURE", 105, y, { align: "center" });

    y += 12;

    doc.setDrawColor(198, 164, 92);
    doc.line(20, y, 190, y);

    y += 12;

    // ======================================
    // ORDER HEADING
    // ======================================

    doc.setFontSize(17);
    doc.setFont("helvetica", "bold");
    doc.text("CUSTOMER ORDER SUMMARY", 20, y);

    y += 10;

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");

    doc.text("Order reference: " + order.reference, 20, y);
    y += 7;

    doc.text("Status: PENDING CONFIRMATION", 20, y);
    y += 12;

    // ======================================
    // CUSTOMER DETAILS
    // ======================================

    doc.setFont("helvetica", "bold");
    doc.text("CUSTOMER DETAILS", 20, y);
    y += 7;

    doc.setFont("helvetica", "normal");

    const customerLines = [
        "Name: " + order.customer.name,
        "Phone: " + order.customer.phone,
        "Email: " + order.customer.email
    ];

    customerLines.forEach(line => {
        doc.text(line, 20, y);
        y += 6;
    });

    y += 7;

    // ======================================
    // ORDER ITEMS
    // ======================================

    doc.setFont("helvetica", "bold");
    doc.text("ORDER ITEMS", 20, y);
    y += 8;

    order.cart.forEach((item, index) => {

        if (y > 245) {
            doc.addPage();
            y = 20;
        }

        doc.setFont("helvetica", "bold");

        doc.text(
            `${index + 1}. ${item.name}`,
            20,
            y
        );

        y += 6;

        doc.setFont("helvetica", "normal");

        doc.text(
            `Colour: ${item.colour || "Not specified"} | Size: ${item.size || "Not specified"} | Quantity: ${item.quantity}`,
            25,
            y
        );

        y += 6;

        doc.text(
            "Price: " + formatPrice(item.price * item.quantity),
            25,
            y
        );

        y += 9;

    });

    if (y > 235) {
        doc.addPage();
        y = 20;
    }

    y += 3;

    doc.setDrawColor(198, 164, 92);
    doc.line(20, y, 190, y);

    y += 10;

    // ======================================
    // FINANCIAL SUMMARY
    // ======================================

    doc.setFont("helvetica", "normal");

    doc.text("Order subtotal:", 20, y);
    doc.text(formatPrice(order.subtotal), 190, y, { align: "right" });

    y += 8;

    doc.text("Delivery fee:", 20, y);
    doc.text(formatPrice(order.deliveryFee), 190, y, { align: "right" });

    y += 10;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);

    doc.text("FINAL TOTAL:", 20, y);
    doc.text(formatPrice(order.total), 190, y, { align: "right" });

    y += 15;

    // ======================================
    // DELIVERY DETAILS
    // ======================================

    if (y > 245) {
        doc.addPage();
        y = 20;
    }

    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text("DELIVERY DETAILS", 20, y);

    y += 7;

    doc.setFont("helvetica", "normal");

    doc.text(
        "Method: " + order.delivery.method,
        20,
        y
    );

    y += 7;

    const deliveryLines = doc.splitTextToSize(
        "Details: " + order.delivery.details,
        170
    );

    doc.text(deliveryLines, 20, y);

    y += deliveryLines.length * 6 + 8;

    // ======================================
    // ADDITIONAL NOTES
    // ======================================

    if (y > 245) {
        doc.addPage();
        y = 20;
    }

    doc.setFont("helvetica", "bold");
    doc.text("ADDITIONAL NOTES", 20, y);

    y += 7;

    doc.setFont("helvetica", "normal");

    const noteLines = doc.splitTextToSize(
        order.notes || "None",
        170
    );

    doc.text(noteLines, 20, y);

    y += noteLines.length * 6 + 12;

    // ======================================
    // DOCUMENT DISCLAIMER
    // ======================================

    if (y > 270) {
        doc.addPage();
        y = 20;
    }

    doc.setFontSize(9);
    doc.setTextColor(120, 120, 120);

    doc.text(
        "This document is an order request, not proof of payment or confirmed acceptance.",
        105,
        y,
        { align: "center", maxWidth: 170 }
    );

    // ======================================
    // SAVE PDF
    // ======================================

    doc.save("HAUTE-COUTURE-" + order.reference + ".pdf");

}



// ======================================
// SEND ORDER TO WHATSAPP
// ======================================

function sendOrderToWhatsApp(event) {

    event.preventDefault();

    const cart = getCheckoutCart();

    if (cart.length === 0) {

        alert("Your cart is empty. Please add products before checkout.");

        window.location.href = "cart.html";

        return;
    }

    const fullName = document.getElementById("fullName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();

    const deliveryMethod = document.getElementById("deliveryMethod").value;
    const deliveryDetails = document.getElementById("deliveryDetails").value.trim();

    const orderNotes = document.getElementById("orderNotes").value.trim();

    if (!fullName || !phone || !deliveryMethod || !deliveryDetails) {

        alert("Please complete all required checkout details.");

        return;
    }

    const subtotal = calculateSubtotal(cart);
    const deliveryFee = DELIVERY_FEE;
    const total = subtotal + deliveryFee;

    const orderReference = generateOrderReference();

    currentOrder = {
        reference: orderReference,

        customer: {
            name: fullName,
            phone: phone,
            email: email || "Not provided"
        },

        cart: cart.map(item => ({ ...item })),

        subtotal: subtotal,
        deliveryFee: deliveryFee,
        total: total,

        delivery: {
            method: deliveryMethod,
            details: deliveryDetails
        },

        notes: orderNotes || "None"
    };

    // Display confirmation
    const confirmation = document.getElementById("orderConfirmation");

    document.getElementById("confirmationReference").textContent =
        orderReference;

    document.getElementById("confirmationTotal").textContent =
        formatPrice(total);

    confirmation.hidden = false;

    confirmation.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    // Prepare WhatsApp message
    let message = "";

    message += "HAUTE COUTURE MERCHANDISE\n";
    message += "NEW CUSTOMER ORDER\n\n";

    message += "ORDER REFERENCE: " + orderReference + "\n\n";

    message += "CUSTOMER DETAILS\n";
    message += "Name: " + fullName + "\n";
    message += "Phone: " + phone + "\n";
    message += "Email: " + (email || "Not provided") + "\n\n";

    message += "ORDER ITEMS\n";

    cart.forEach((item, index) => {

        message += "\n" + (index + 1) + ". " + item.name + "\n";
        message += "Colour: " + (item.colour || "Not specified") + "\n";
        message += "Size: " + (item.size || "Not specified") + "\n";
        message += "Quantity: " + item.quantity + "\n";

        message += "Price: " +
            formatPrice(Number(item.price) * Number(item.quantity)) + "\n";

    });

    message += "\nORDER SUBTOTAL: " + formatPrice(subtotal) + "\n";
    message += "DELIVERY FEE: " + formatPrice(deliveryFee) + "\n";
    message += "FINAL TOTAL: " + formatPrice(total) + "\n\n";

    message += "DELIVERY DETAILS\n";
    message += "Method: " + deliveryMethod + "\n";
    message += "Details: " + deliveryDetails + "\n\n";

    message += "ADDITIONAL NOTES\n";
    message += orderNotes || "None";
    message += "\n\n";

    message += "Please confirm product availability and payment arrangements.\n";
    message += "Thank you for choosing HAUTE COUTURE.";

    const whatsappURL =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

}


// ======================================
// LOAD CHECKOUT
// ======================================

document.addEventListener("DOMContentLoaded", function() {

    displayCheckoutOrder();

    const deliveryMethod = document.getElementById("deliveryMethod");
    const checkoutForm = document.getElementById("checkoutForm");
    const downloadButton = document.getElementById("downloadOrderPDF");

    if (deliveryMethod) {
        deliveryMethod.addEventListener("change", updateDeliveryInstructions);
    }

    if (checkoutForm) {
        checkoutForm.addEventListener("submit", sendOrderToWhatsApp);
    }

    if (downloadButton) {
        downloadButton.addEventListener("click", downloadOrderPDF);
    }

});
