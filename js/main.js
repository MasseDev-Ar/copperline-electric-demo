const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
const navLinks = document.querySelectorAll(".nav__list a");

/*
=========================================
CLIENT CONFIGURATION
Change these values for each new client.
=========================================
*/
const businessConfig = {
    name: "Voltix Instalaciones Eléctricas",
    whatsapp: "5490000000000",
    phone: "+54 9 000 000-0000",
    city: "Córdoba",
    province: "Córdoba",
    country: "Argentina",
    email: "contacto@voltix.com.ar",
    instagram: "",
    googleRating: "4.9",
    reviewCount: "50+",
    whatsappMessage:
        "Hola, vi su página web y quisiera consultar por un trabajo eléctrico.",
};
const whatsappLinks = document.querySelectorAll("[data-whatsapp]");
const phoneLinks = document.querySelectorAll("[data-phone]");
const businessNameElements = document.querySelectorAll("[data-business-name]");
const cityElements = document.querySelectorAll("[data-city]");


whatsappLinks.forEach((link) => {
    const message = encodeURIComponent(
        businessConfig.whatsappMessage
    );

    link.href =
        `https://wa.me/${businessConfig.whatsapp}?text=${message}`;
});

phoneLinks.forEach((link) => {
    link.href = `tel:${businessConfig.phone.replace(/\s+/g, "")}`;
    link.textContent = businessConfig.phone;
});


businessNameElements.forEach((element) => {
    element.textContent = businessConfig.name;
});


cityElements.forEach((element) => {
    element.textContent = businessConfig.city;
});

function closeMenu() {
    nav.classList.remove("nav--open");
    menuToggle.classList.remove("menu-toggle--active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");

    document.body.classList.remove("menu-open");
}


function openMenu() {
    nav.classList.add("nav--open");
    menuToggle.classList.add("menu-toggle--active");

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Cerrar menú");

    document.body.classList.add("menu-open");
}


menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.contains("nav--open");

    if (isOpen) {
        closeMenu();
    } else {
        openMenu();
    }
});

document.addEventListener("keydown", (event) => {
    if (
        event.key === "Escape" &&
        nav.classList.contains("nav--open")
    ) {
        closeMenu();
        menuToggle.focus();
    }
});


navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
});

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15,
    }
);

revealElements.forEach((element) => {
    revealObserver.observe(element);
});

const siteHeader = document.querySelector(".site-header");

function updateHeaderOnScroll() {
    if (window.scrollY > 40) {
        siteHeader.classList.add("site-header--scrolled");
    } else {
        siteHeader.classList.remove("site-header--scrolled");
    }
}

window.addEventListener("scroll", updateHeaderOnScroll);

updateHeaderOnScroll();