// sreach we filter ya shabab
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const cards = document.querySelectorAll(".card");
const noResults = document.getElementById("no-results");

function filterBooks() {
    const searchText = searchInput.value.toLowerCase();
    const selected = categorySelect.value;
    let visibleCount = 0;

    cards.forEach((card) => {
        const title = card.querySelector("h4").textContent.toLowerCase();
        const category = card.dataset.category;
        const language = card.dataset.language;

        const matchesSearch = title.includes(searchText);
        const matchesCategory =
            selected === "all" || selected === category || selected === language;

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    if (visibleCount === 0) {
        noResults.style.display = "block";
    } else {
        noResults.style.display = "none";
    }
}

searchInput.addEventListener("input", filterBooks);
categorySelect.addEventListener("change", filterBooks);

// ---------- el add to Cart ----------

function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(book) {
    const cart = getCart();
    const existing = cart.find((item) => item.id === book.id);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...book, qty: 1 });
    }

    saveCart(cart);
}

document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", () => {
        const card = button.closest(".card");

        addToCart({
            id: Number(card.dataset.id),
            title: card.querySelector("h4").textContent,
            price: Number(card.dataset.price),
            image: card.querySelector("img").src
        });

        // Feedback so the click doesn't look like it did nothing
        const originalText = button.textContent;
        button.textContent = "Added!!";
        button.disabled = true;
        setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
        }, 1000);
    });
});
