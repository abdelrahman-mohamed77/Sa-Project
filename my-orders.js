// Read cart items saved by Book-Catalog.js / book.js / cart.js
function getCart() {
    try {
        return JSON.parse(localStorage.getItem("cart")) || [];
    } catch (error) {
        return [];
    }
}

// Convert each cart item into an order object for display
function getOrdersFromCart() {
    const cart = getCart();
    const today = new Date().toISOString().split("T")[0];

    return cart.map(function (item, index) {
        const quantity = Number(item.qty) || 1;
        const unitPrice = Number(item.price) || 0;

        return {
            id: "ORD-" + (1000 + (item.id || index + 1)),
            bookName: item.title,
            unitPrice: unitPrice,
            image: item.image,
            date: today,
            totalPrice: unitPrice * quantity,
            quantity: quantity,
            paymentMethod: "Cash on Delivery",
            address: "Cairo, Egypt"
        };
    });
}

// Simple fallback cover in case a book image cannot load
const fallbackImage =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="150" height="210" viewBox="0 0 150 210">' +
        '<rect width="150" height="210" rx="8" fill="#a9927d"/>' +
        '<rect x="12" y="14" width="126" height="182" rx="4" fill="#49111c"/>' +
        '<text x="75" y="108" text-anchor="middle" fill="#f2f4f3" font-family="Arial" font-size="16" font-weight="bold">BOOK</text>' +
        "</svg>"
    );

const ordersList = document.getElementById("orders-list");
const modal = document.getElementById("order-modal");
const closeModalBtn = document.getElementById("close-modal");

// Display all orders on the page
function displayOrders() {
    const orders = getOrdersFromCart();
    ordersList.innerHTML = "";

    if (orders.length === 0) {
        const emptyBox = document.createElement("div");
        emptyBox.className = "empty-message";

        const emptyText = document.createElement("p");
        emptyText.textContent = "No orders yet!";

        const shopLink = document.createElement("a");
        shopLink.href = "Book-Catalog.html";
        shopLink.className = "shop-link";
        shopLink.textContent = "Browse Books";

        emptyBox.appendChild(emptyText);
        emptyBox.appendChild(shopLink);
        ordersList.appendChild(emptyBox);
        return;
    }

    orders.forEach(function (order) {
        const card = document.createElement("article");
        card.className = "order-card";

        // Left side: Book image and main order info
        const left = document.createElement("div");
        left.className = "order-left";

        const img = document.createElement("img");
        img.className = "book-img";
        img.src = order.image;
        img.alt = order.bookName;
        img.onerror = function () {
            img.src = fallbackImage;
        };

        const info = document.createElement("div");
        info.className = "order-info";

        const title = document.createElement("h2");
        title.textContent = order.bookName;

        const orderIdText = document.createElement("p");
        orderIdText.className = "order-meta";
        orderIdText.textContent = "Order ID: " + order.id;

        const dateText = document.createElement("p");
        dateText.className = "order-meta";
        dateText.textContent = "Order Date: " + order.date;

        info.appendChild(title);
        info.appendChild(orderIdText);
        info.appendChild(dateText);

        left.appendChild(img);
        left.appendChild(info);

        // Right side: Total price and View Details button
        const right = document.createElement("div");
        right.className = "order-right";

        const price = document.createElement("p");
        price.className = "order-price";
        price.textContent = "$" + order.totalPrice.toFixed(2);

        const detailsBtn = document.createElement("button");
        detailsBtn.type = "button";
        detailsBtn.className = "details-btn";
        detailsBtn.textContent = "View Details";
        detailsBtn.addEventListener("click", function () {
            openOrderDetails(order);
        });

        right.appendChild(price);
        right.appendChild(detailsBtn);

        card.appendChild(left);
        card.appendChild(right);
        ordersList.appendChild(card);
    });
}

// Fill the modal with the selected order's details and show it
function openOrderDetails(order) {
    const modalImg = document.getElementById("modal-image");
    modalImg.src = order.image;
    modalImg.alt = order.bookName;
    modalImg.onerror = function () {
        modalImg.src = fallbackImage;
    };

    document.getElementById("modal-book-name").textContent = order.bookName;
    document.getElementById("modal-author").textContent =
        "Unit Price: $" + order.unitPrice.toFixed(2);

    document.getElementById("modal-order-id").textContent = order.id;
    document.getElementById("modal-date").textContent = order.date;
    document.getElementById("modal-qty").textContent = order.quantity;
    document.getElementById("modal-price").textContent = "$" + order.totalPrice.toFixed(2);
    document.getElementById("modal-payment").textContent = order.paymentMethod;
    document.getElementById("modal-address").textContent = order.address;

    modal.style.display = "flex";
}

// Close modal when clicking the close button or outside the modal box
closeModalBtn.addEventListener("click", function () {
    modal.style.display = "none";
});

window.addEventListener("click", function (event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});

// Refresh orders automatically if cart changes in another tab
window.addEventListener("storage", function (event) {
    if (event.key === "cart") {
        displayOrders();
    }
});

// Load orders when the page opens
displayOrders();
