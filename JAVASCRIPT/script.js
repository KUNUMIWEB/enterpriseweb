// ABRIR Y CERRAR EL MENÚ HAMBURGUESA
const nav = document.querySelector("#nav");
const abrir = document.querySelector("#abrir");
const cerrar = document.querySelector("#cerrar");

abrir.addEventListener("click", () => {
    nav.classList.add("visible");
})

cerrar.addEventListener("click", () => {
    nav.classList.remove("visible");
})
// Cerrar menú al hacer click a una sección 
const links = document.querySelectorAll(".nav-list a");

links.forEach((link) => {
    link.addEventListener("click", () => {
        nav.classList.remove("visible");
    });
});