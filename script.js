const secciones = document.querySelectorAll("main section");
const enlaces = document.querySelectorAll(".menu a");

function actualizarMenu() {

    let seccionActual = "inicio";

    secciones.forEach(seccion => {

        const posicion = seccion.getBoundingClientRect().top;

        if (posicion <= 160) {
            seccionActual = seccion.id;
        }

    });

    enlaces.forEach(enlace => {

        enlace.classList.remove("activo");

        if (enlace.getAttribute("href") === "#" + seccionActual) {
            enlace.classList.add("activo");
        }

    });
}

window.addEventListener("scroll", actualizarMenu);
window.addEventListener("resize", actualizarMenu);

enlaces.forEach(enlace => {
    enlace.addEventListener("click", () => {
        setTimeout(actualizarMenu, 200);
    });
});

actualizarMenu();


// FORMULARIO DE CONTACTO

const formulario = document.getElementById("formularioContacto");

if (formulario) {

    formulario.addEventListener("submit", function(evento) {

        evento.preventDefault();

        const mensaje = document.getElementById("mensajeFormulario");

        mensaje.textContent = "¡Gracias por tu interés! Tu formulario fue completado.";

        formulario.reset();

    });

}
