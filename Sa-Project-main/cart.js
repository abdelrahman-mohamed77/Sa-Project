// ---------- Read / write the cart (same "cart" key used by Book-Catalog.js) ----------

function getCart() {
    try {
        return JSON.parse(localStorage.getItem("cart")) || [];
    } catch (e) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

const itemsContainer = document.getElementById("cart-items");
const subtotalLabel = document.getElementById("subtotal-label");
const subtotalValue = document.getElementById("subtotal-value");
const grandTotal = document.getElementById("grand-total");

function makeEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
}

// ---------- Render ----------

function renderCart() {
    const cart = getCart();
    itemsContainer.innerHTML = "";

    if (cart.length === 0) {
        const empty = makeEl("p", "", "Your cart is empty.");
        empty.style.textAlign = "center";
        empty.style.padding = "20px";
        empty.style.color = "var(--primary-color)";
        itemsContainer.appendChild(empty);
    }

    let totalItems = 0;
    let totalPrice = 0;

    cart.forEach((item) => {
        totalItems += item.qty;
        totalPrice += item.price * item.qty;

        const row = makeEl("div", "product-row");

        // Product (image + title)
        const info = makeEl("div", "product-info prod");
        const img = makeEl("img", "cart-img");
        img.src = item.image;
        img.alt = item.title;
        info.appendChild(img);
        info.appendChild(makeEl("span", "bn", item.title));

        // Price
        const price = makeEl("div", "item-price", "$" + item.price.toFixed(2));

        // Quantity selector
        const qtyWrap = makeEl("div", "item-qty");
        const selector = makeEl("div", "qty-selector");
        const minus = makeEl("button", "", "-");
        const input = makeEl("input");
        input.type = "text";
        input.value = item.qty;
        const plus = makeEl("button", "", "+");
        minus.type = "button";
        plus.type = "button";
        selector.append(minus, input, plus);
        qtyWrap.appendChild(selector);

        // Line total
        const total = makeEl("div", "total", "$" + (item.price * item.qty).toFixed(2));

        // Remove
        const remove = makeEl("span", "remove-item", "×");
        remove.title = "Remove";

        row.append(info, price, qtyWrap, total, remove);
        itemsContainer.appendChild(row);

        // Events
        plus.addEventListener("click", () => updateQty(item.id, item.qty + 1));
        minus.addEventListener("click", () => updateQty(item.id, item.qty - 1));
        input.addEventListener("change", () => {
            const value = parseInt(input.value, 10);
            updateQty(item.id, isNaN(value) ? item.qty : value);
        });
        remove.addEventListener("click", () => removeItem(item.id));
    });

    // Order summary
    subtotalLabel.textContent = "Subtotal (" + totalItems + (totalItems === 1 ? " item)" : " items)");
    subtotalValue.textContent = "$" + totalPrice.toFixed(2);
    grandTotal.textContent = "$" + totalPrice.toFixed(2);
}

// ---------- Actions ----------

function updateQty(id, newQty) {
    if (newQty < 1) newQty = 1;
    const cart = getCart();
    const item = cart.find((i) => i.id === id);
    if (item) {
        item.qty = newQty;
        saveCart(cart);
    }
    renderCart();
}

function removeItem(id) {
    saveCart(getCart().filter((i) => i.id !== id));
    renderCart();
}

renderCart();
