const menu = document.getElementById("hamburger-menu");
const mobileMenu = document.getElementById("mobile-menu");

menu.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("is-open");

    menu.setAttribute("aria-expanded", isOpen);
    menu.setAttribute("aria-label", isOpen ? "Stäng meny" : "Öppna meny");

});