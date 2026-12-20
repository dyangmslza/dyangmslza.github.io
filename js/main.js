
// ================= MOBILE NAVIGATION =================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeMenu() {
    navLinks.classList.remove("active");

    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
}


// Open and close mobile menu

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


// Close menu after selecting a link

document.querySelectorAll(".nav-links a")
    .forEach(link => {

        link.addEventListener("click", closeMenu);

    });


// Close menu using Escape

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeMenu();
    }

});


// Reset mobile menu when returning to desktop

window.addEventListener("resize", () => {

    if (window.innerWidth > 1200) {
        closeMenu();
    }

});

// Measure fixed navigation for anchor scrolling.
const portfolioHeader = document.querySelector('.header');
function updateNavOffset() {
 if (portfolioHeader) document.documentElement.style.setProperty('--nav-offset', Math.ceil(portfolioHeader.getBoundingClientRect().bottom + 16) + 'px');
}
updateNavOffset();
window.addEventListener('resize', updateNavOffset);
if (portfolioHeader && 'ResizeObserver' in window) new ResizeObserver(updateNavOffset).observe(portfolioHeader);
