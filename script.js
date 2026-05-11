const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".mobile-nav");

if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = mobileNav.classList.toggle("is-open");
        document.body.classList.toggle("nav-open", isOpen);
        menuToggle.classList.toggle("is-open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            mobileNav.classList.remove("is-open");
            document.body.classList.remove("nav-open");
            menuToggle.classList.remove("is-open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.14 });

    revealItems.forEach((item) => observer.observe(item));
} else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
}

const drawer = document.querySelector(".product-drawer");
const drawerBackdrop = document.querySelector(".drawer-backdrop");
const drawerOpenButtons = document.querySelectorAll(".open-product-drawer");
const drawerClose = document.querySelector(".drawer-close");

const openDrawer = () => {
    if (!drawer || !drawerBackdrop) return;
    drawer.classList.add("is-open");
    drawerBackdrop.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
};

const closeDrawer = () => {
    if (!drawer || !drawerBackdrop) return;
    drawer.classList.remove("is-open");
    drawerBackdrop.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");
};

drawerOpenButtons.forEach((button) => button.addEventListener("click", openDrawer));
drawerClose?.addEventListener("click", closeDrawer);
drawerBackdrop?.addEventListener("click", closeDrawer);

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeDrawer();
});

document.querySelectorAll(".drawer-group-title").forEach((button) => {
    button.addEventListener("click", () => {
        const group = button.closest(".drawer-group");
        const isOpen = group.classList.toggle("is-open");
        const icon = button.querySelector("i");
        if (icon) {
            icon.className = isOpen ? "fas fa-minus" : "fas fa-plus";
        }
    });
});

const productSearch = document.querySelector("#productSearch");
const productCards = document.querySelectorAll(".product-card");

productSearch?.addEventListener("input", () => {
    const query = productSearch.value.trim().toLowerCase();

    productCards.forEach((card) => {
        const content = card.textContent.toLowerCase();
        card.style.display = content.includes(query) ? "" : "none";
    });
});

const productSlider = document.querySelector("[data-slider]");
const sliderPrev = document.querySelector(".slider-prev");
const sliderNext = document.querySelector(".slider-next");

const scrollProducts = (direction) => {
    if (!productSlider) return;
    const distance = productSlider.clientWidth * 0.82;
    productSlider.scrollBy({ left: distance * direction, behavior: "smooth" });
};

sliderPrev?.addEventListener("click", () => scrollProducts(-1));
sliderNext?.addEventListener("click", () => scrollProducts(1));

document.querySelectorAll(".product-card button").forEach((button) => {
    button.addEventListener("click", () => {
        button.textContent = "Added";
        button.classList.add("is-added");
        setTimeout(() => {
            button.textContent = "Add to Wishlist";
            button.classList.remove("is-added");
        }, 1600);
    });
});

const specialtySlides = document.querySelectorAll(".specialty-slide");
let specialtyIndex = 0;

if (specialtySlides.length > 1) {
    setInterval(() => {
        specialtySlides[specialtyIndex].classList.remove("is-active");
        specialtyIndex = (specialtyIndex + 1) % specialtySlides.length;
        specialtySlides[specialtyIndex].classList.add("is-active");
    }, 2600);
}

const menuItems = {
    "kaju-katli": {
        name: "Kaju Katli",
        price: "₹800/kg",
        category: "Dry Fruit Sweets",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kaju%20katli%20dessert%20-%20top%20view.jpg?width=900",
        note: "A premium cashew mithai with a smooth texture and rich festive taste. Perfect for gifting, family functions, and special celebrations."
    },
    rasgulla: {
        name: "Rasgulla",
        price: "₹300/kg",
        category: "Bengali Sweets",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Rasgulla.jpg?width=900",
        note: "Soft, juicy, and light rasgulla prepared for a fresh melt-in-mouth experience after meals or with guests."
    },
    laddu: {
        name: "Laddu",
        price: "₹400/kg",
        category: "Traditional Sweets",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Boondi%20Laddu.JPG?width=900",
        note: "A classic sweet made for puja, festivals, birthdays, and every happy moment at home."
    },
    "gulab-jamun": {
        name: "Gulab Jamun",
        price: "₹350/kg",
        category: "Hot Sweets",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Gulab%20jamun.jpg?width=900",
        note: "Warm, soft, syrup-rich gulab jamun that brings comfort and sweetness to every plate."
    },
    "motichoor-laddu": {
        name: "Motichoor Laddu",
        price: "₹450/kg",
        category: "Festival Sweets",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Motichoor%20Laddu.jpg?width=900",
        note: "Fine boondi pearls shaped into a rich festive laddu, ideal for gifting and auspicious occasions."
    },
    samosa: {
        name: "Samosa",
        price: "₹20",
        category: "Snacks",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Samosachutney.jpg?width=900",
        note: "Crispy outside, flavorful inside. Best enjoyed hot with chutney during evening snack time."
    },
    kachori: {
        name: "Kachori",
        price: "₹25",
        category: "Snacks",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Club%20Kachori.JPG?width=900",
        note: "A crunchy and satisfying snack with bold Indian flavors, made for quick cravings and tea-time plates."
    },
    chaat: {
        name: "Chaat",
        price: "₹50",
        category: "Street Food",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Papadi%20Chat.jpg?width=900",
        note: "Tangy, spicy, sweet, and crunchy in every bite. A lively favorite for all age groups."
    },
    "pani-puri": {
        name: "Pani Puri",
        price: "₹40",
        category: "Street Food",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Delhi%20Pani%20Puri.JPG?width=900",
        note: "Crisp puris with refreshing spicy water for that quick burst of flavor everyone loves."
    },
    "dahi-vada": {
        name: "Dahi Vada",
        price: "₹60",
        category: "Chaat",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Dahi%20vada.jpg?width=900",
        note: "Cool, creamy, and balanced with chutneys and masala. A gentle favorite for family dining."
    },
    "poori-sabji": {
        name: "Poori Sabji",
        price: "₹60",
        category: "Breakfast",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Puri%20Bhaji.JPG?width=900",
        note: "A hearty breakfast plate with soft pooris and homestyle sabji, made fresh for a warm start."
    },
    "chole-bhature": {
        name: "Chole Bhature",
        price: "₹80",
        category: "Breakfast",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/A%20Plate%20of%20Chole%20Bhature.JPG?width=900",
        note: "Fluffy bhature with rich chole, a filling and loved North Indian breakfast choice."
    },
    "idli-sambhar": {
        name: "Idli Sambhar",
        price: "₹70",
        category: "Breakfast",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Idli-Sambar.JPG?width=900",
        note: "Soft idlis with warm sambhar for a light, comforting, and family-friendly breakfast."
    },
    noodles: {
        name: "Noodles",
        price: "₹90",
        category: "Fast Food",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Veg%20Noodles.JPG?width=900",
        note: "Freshly tossed noodles with vegetables and bold flavor, perfect for a quick fast-food craving."
    },
    "fried-rice": {
        name: "Fried Rice",
        price: "₹100",
        category: "Fast Food",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Vegetable%20Fried%20Rice.JPG?width=900",
        note: "A satisfying rice plate with vegetables and balanced seasoning for lunch or evening hunger."
    },
    burger: {
        name: "Burger",
        price: "₹80",
        category: "Fast Food",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Veggie-Burger.JPG?width=900",
        note: "A quick, tasty vegetarian burger for kids, families, and anyone wanting a filling bite."
    }
};

const menuModal = document.querySelector(".menu-modal");
const menuModalImage = document.querySelector(".menu-modal-image");
const menuModalCategory = document.querySelector(".menu-modal-category");
const menuModalTitle = document.querySelector("#menuModalTitle");
const menuModalPrice = document.querySelector(".menu-modal-price");
const menuModalNote = document.querySelector(".menu-modal-note");

const makeMenuPlaceholder = (name) => {
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
            <defs>
                <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0%" stop-color="#fff1dd"/>
                    <stop offset="100%" stop-color="#f2b13d"/>
                </linearGradient>
            </defs>
            <rect width="1200" height="800" fill="url(#bg)"/>
            <circle cx="1020" cy="130" r="170" fill="#9f1d22" opacity="0.14"/>
            <circle cx="170" cy="690" r="220" fill="#9f1d22" opacity="0.12"/>
            <text x="600" y="380" text-anchor="middle" font-family="Georgia, serif" font-size="88" font-weight="700" fill="#771417">${name}</text>
            <text x="600" y="455" text-anchor="middle" font-family="Arial, sans-serif" font-size="34" font-weight="700" fill="#9f1d22">Fresh at Chhappan Bhog</text>
        </svg>
    `;

    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

const openMenuModal = (item) => {
    if (!menuModal || !item) return;
    menuModalCategory.textContent = item.category;
    menuModalTitle.textContent = item.name;
    menuModalPrice.textContent = item.price;
    menuModalNote.textContent = item.note;
    menuModalImage.alt = item.name;
    menuModalImage.classList.add("is-loading");
    menuModalImage.src = makeMenuPlaceholder(item.name);

    const requestedImage = new Image();
    requestedImage.onload = () => {
        menuModalImage.src = item.image;
        menuModalImage.classList.remove("is-loading");
    };
    requestedImage.onerror = () => {
        menuModalImage.src = makeMenuPlaceholder(item.name);
        menuModalImage.classList.remove("is-loading");
    };
    requestedImage.src = item.image;

    menuModal.classList.add("is-open");
    menuModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
};

const closeMenuModal = () => {
    if (!menuModal) return;
    menuModal.classList.remove("is-open");
    menuModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");
};

document.querySelectorAll(".menu-detail-btn").forEach((button) => {
    button.addEventListener("click", () => openMenuModal(menuItems[button.dataset.menuItem]));
});

document.querySelector(".menu-modal-close")?.addEventListener("click", closeMenuModal);
document.querySelector(".menu-modal-backdrop")?.addEventListener("click", closeMenuModal);

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenuModal();
});
