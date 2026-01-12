// Esperamos a que cargue la página
    document.addEventListener("DOMContentLoaded", function() {
        // Seleccionamos la etiqueta <header>
        const header = document.querySelector("header");

        // Escuchamos el evento de scroll en la ventana
        window.addEventListener("scroll", function() {
            // Si hemos bajado más de 50px desde el top...
            if (scrollY > 50) {
                // ...añadimos la clase 'scrolled'
                header.classList.add("scrolled");
            } else {
                // ...si volvemos arriba, la quitamos.
                header.classList.remove("scrolled");
            }
        });
    });