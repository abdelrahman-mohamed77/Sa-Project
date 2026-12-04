
const books = {
    1: {
        title: "Utopia",
        price: 13.99,
        author: "أحمد خالد توفيق" ,
        image: "https://m.media-amazon.com/images/I/41omJqSEUYL._AC_UF1000,1000_QL80_.jpg",
        description: "تدور أحداث الرواية في المستقبل، حيث ينقسم المجتمع إلى طبقتين مختلفتين تمامًا؛ طبقة غنية تعيش في رفاهية داخل مدينة منعزلة تُسمى يوتوبيا، وطبقة فقيرة تعيش في ظروف صعبة خارجها. تأخذنا الرواية في رحلة تكشف الفوارق الاجتماعية وتأثيرها على الإنسان والمجتمع."   
    },
    2: {
        title: "P. S. I like you",
        price: 9.99,
        author: "Kasie West",
        image: "https://m.media-amazon.com/images/I/81mdJ6OHO5L._AC_UF1000,1000_QL80_.jpg",
        description: "Lily loves music and writing songs, but she never expects to find a special connection through a simple note left in her classroom. As she continues exchanging messages with a mystery person, she starts developing feelings without knowing who is on the other side. A sweet story about friendship, love, and unexpected connections."
    },
    3: {
        title: "The magic of reality",
        price: 15.99,
        author: "Richard Dawkins" ,
        image: "https://m.media-amazon.com/images/I/71QOmtE-oa5L._AC_UF1000,1000_QL80_.jpg",
        description: "Have you ever wondered how the world around us really works? This book explores fascinating questions about nature, science, and the universe. Richard Dawkins explains scientific ideas in a simple and interesting way, showing how science helps us understand the mysteries of reality."
    },
    4: {
        title: "قصة الحضارة",
        price: 12.99,
        author: "ويل ديورانت" ,  
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqZ31wXqgNWN5xP0MJTBaz3xnvVOpZ1cmsS0Zimaarsw&s=10",
        description: "يأخذنا هذا الكتاب في رحلة واسعة عبر تاريخ الحضارات الإنسانية، بداية من المجتمعات القديمة وحتى تطور الدول والثقافات المختلفة. يتناول حياة الشعوب وأفكارها وفنونها وفلسفتها، ويساعد القارئ على فهم كيف تشكل العالم الذي نعيش فيه اليوم."
    },
    5: {
        title: "A wrinkle in time",
        price: 16.99,
        author: "Madeleine L'Engle",
        image: "https://m.media-amazon.com/images/I/8171iW7NWRL._AC_UF1000,1000_QL80_.jpg",
        description: "Meg Murry is an ordinary girl who finds herself on an extraordinary adventure through time and space. Along with her brother and friend, she travels across strange worlds to find her missing father. A magical story filled with adventure, courage, friendship, and the power of love." 
    },
    6: {
        title: "انت لي",
        price: 10.99,
        author: "منى المرشود" ,
        image: "https://cdn.aseeralkotb.com/storage/media/576022/conversions/%D8%A3%D9%86%D8%AA-%D9%84%D9%8A-%D8%A7%D9%84%D8%AC%D8%B2%D8%A1-%D8%A7%D9%84%D8%A3%D9%88%D9%84-16012-1000x1500-webp.webp",
        description: "رواية اجتماعية رومانسية تحكي قصة حب تبدأ منذ الطفولة وتستمر عبر سنوات طويلة، وسط العديد من التحديات والتغيرات التي تمر بها الشخصيات. تأخذنا الرواية في رحلة مليئة بالمشاعر والذكريات والمواقف الإنسانية، وتناقش معنى الحب والوفاء والتضحية." 
    }
};

// Get book ID from URL
let params = new URLSearchParams(window.location.search);
let id = params.get("id");

let book = books[id];

// Get HTML elements
let bookSection = document.getElementById("book");
let addButton = document.getElementById("add-button");

// Display book information
if (book != undefined) {

    document.title = book.title;

    bookSection.hidden = false;

    document.getElementById("book-image").src = book.image;
    document.getElementById("book-image").alt = book.title;

    document.getElementById("book-title").textContent = book.title;
    document.getElementById("book-price").textContent = "Price: $" + book.price;
    document.getElementById("book-author").textContent = "Author: " + book.author;
    document.getElementById("book-description").textContent = book.description;



// Add book to cart

    function getCart() {
        return JSON.parse(localStorage.getItem("cart")) || [];
    }

    function saveCart(cart) {
        localStorage.setItem("cart", JSON.stringify(cart));
    }

    function addToCart(newItem) {
        const cart = getCart();
        const existing = cart.find((item) => item.id === newItem.id);

        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ ...newItem, qty: 1 });
        }

        saveCart(cart);
    }

    addButton.addEventListener("click", () => {
        addToCart({
            id: Number(id),
            title: book.title,
            price: book.price,
            image: book.image
        });

        // Feedback
        const originalText = addButton.textContent;
        addButton.textContent = "Added!!";
        addButton.disabled = true;
        setTimeout(() => {
            addButton.textContent = originalText;
            addButton.disabled = false;
        }, 1000);
    });
}
