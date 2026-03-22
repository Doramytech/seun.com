const menu = document.getElementById("menu");
const nav = document.querySelector(".header-content");
const body = document.body

menu.addEventListener("click", () => {
    menu.classList.toggle("active");
    nav.classList.toggle("open");
    body.classList.toggle(".menu-open")
});
