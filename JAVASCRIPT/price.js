// AGREGAR AL CARRITO Y CALCULAR EL TOTAL DEL PRECIO MAS ENVIO
let total = 0;
// COSTO DE ENVIO
const ENVIO = 15;

document.addEventListener("DOMContentLoaded", () => {
    const botones = document.querySelectorAll(".info-product button");

    botones.forEach((boton) => {
        boton.addEventListener("click", () => {
            const info = boton.closest(".info-product");
            const nombre = info.querySelector("h2").textContent;
            const precioTexto = info.querySelector(".price").textContent;
            const precio = parseFloat(precioTexto.replace("S/.", "").trim());

            // SUMA EL PRECIO AL TOTAL
            total = precio;
            
            //COMENTARIO AL USARIO DESPUES DE ADQUIRIR UN PRODUCTO
            alert(
                "Agregaste: " + nombre + "\n" +
                "Precio: S/. " + precio + "\n\n" +
                "Subtotal: S/. " + total.toFixed(2) + "\n" +
                "Envio: S/. " + ENVIO.toFixed(2) + "\n" +
                "Total con envio: S/. " + (total + ENVIO).toFixed(2)
            );
        });
    });
});

