import { obtenerDesarrolladorPorId, obtenerJuegosPorDesarrollador } from "../servicios/manejoDatos.js";
import { montajeInicialElementos, configurarCarrusel, montarCardJuego} from "../servicios/montajeElementos.js"
import { comprobarActividad } from "../servicios/autentificacion.js"

document.addEventListener("DOMContentLoaded", () => {

        montajeInicialElementos();
        comprobarActividad();
        const parametrosUrl = new URLSearchParams(window.location.search);
        let id = parseInt(parametrosUrl.get("id"));

        if (id) document.cookie = "idDesarrollador=" + id;
        else id = parseInt(document.cookie.replace(/(?:(?:^|.*;\s*)idDesarrollador\s*=\s*([^;]*).*$)|^.*$/, "$1"), 10);

        const desarrollador = obtenerDesarrolladorPorId(id)
        const juegos = obtenerJuegosPorDesarrollador(id);
        const contenedorCarrusel = document.getElementById("contenidoCarrusel");
        const carrusel = document.querySelector(".carruselInteriorH2");

        document.querySelector("#bannerImg").src = desarrollador.urlBanner;
        document.querySelector("#imgDetalle").src = desarrollador.logoUrl;
        document.querySelector("#nombreDet").textContent = desarrollador.nombre;
        document.querySelector("#fechaFundacion").textContent = desarrollador.fechaFundacion;
        document.querySelector("#campoPais").textContent = desarrollador.pais;
        document.querySelector("#campoWeb").href = desarrollador.urlWeb;
        document.querySelector("#campoWeb").textContent = desarrollador.urlWeb;

        juegos.forEach(juego => {
                montarCardJuego(juego, contenedorCarrusel, true, true);
        });

        if (juegos.length === 1) {
                const primeraCard = carrusel.firstElementChild;
                if (primeraCard) {
                        primeraCard.style.marginLeft = "auto";
                        primeraCard.style.marginRight = "auto";
                }
        }

        const tarjetas = document.querySelectorAll(".tarjetaHorizontal");
        configurarCarrusel(contenedorCarrusel, tarjetas, 410, 2, true, "X");

})

