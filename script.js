// =============================
// MAIN JS FILE
// =============================

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('toggle'); // Animate hamburger to X
});

console.log("ShopMate E-Commerce website loaded successfully!");
// =============================
// FEATURED PRODUCTS (Future Interactive JS)
// =============================

// Currently, buttons do not have functionality yet
// Will add "Add to Cart" logic in later parts
// HERO BUTTON SCROLL TO PRODUCTS
const heroBtn = document.querySelector(".hero-btn");
const productsSection = document.querySelector(".featured-products");

heroBtn.addEventListener("click", () => {
    productsSection.scrollIntoView({ behavior: "smooth" });
});
// ===============================================
// PART 4 : SIMPLE ADD-TO-CART BUTTON ANIMATION
// ===============================================

const buttons = document.querySelectorAll(".add-cart");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        btn.innerText = "Added!";
        btn.style.background = "#4caf50";

        setTimeout(() => {
            btn.innerText = "Add to Cart";
            btn.style.background = "#ff4081";
        }, 1000);
    });
});
// ===============================================
// PART 5 : CATEGORY CLICK EFFECT (Optional)
// ===============================================

const categories = document.querySelectorAll(".category-card");

categories.forEach(card => {
    card.addEventListener("click", () => {
        alert("Category: " + card.innerText.trim());
    });
});
// PART 6 : Add-to-cart button animation

document.querySelectorAll(".add-cart").forEach(btn => {
    btn.addEventListener("click", () => {
        btn.innerText = "Added!";
        btn.style.background = "#4caf50";

        setTimeout(() => {
            btn.innerText = "Add to Cart";
            btn.style.background = "#ff4081";
        }, 1000);
    });
});
// ===============================================
// PART 7 : Offer Button Click Animation
// ===============================================

document.querySelector(".offer-btn").addEventListener("click", () => {
    alert("Redirecting to offers page!");
});
// ===============================================
// PART 8 : Testimonials Soft Pop Animation
// ===============================================

document.querySelectorAll(".t-card").forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "scale(1.03)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "scale(1)";
    });
});
