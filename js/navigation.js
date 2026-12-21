//Navbar - hamburger
const menu = document.getElementById("hamburger-menu");
const mobileMenu = document.getElementById("mobile-menu");
const menuLinks = mobileMenu.querySelectorAll("a");

menu.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("is-open");

    menu.setAttribute("aria-expanded", isOpen);
    menu.setAttribute("aria-label", isOpen ? "Stäng meny" : "Öppna meny");


});

menuLinks.forEach((link) => {
    link.addEventListener("click", () => {
        mobileMenu.classList.remove("is-open");
        menu.setAttribute("aria-label", "Öppna meny");
        menu.setAttribute("aria-expanded", "false");
    });
});
