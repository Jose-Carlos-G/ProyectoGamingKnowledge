import { montarListaFavoritos } from "../servicios/montajeElementos.js";
import { agregarFavorito, eliminarFavorito, obtenerDatos, obtenerDesarrollador } from "../servicios/manejoDatos.js";

class TarjetaJuego extends HTMLElement {
    constructor() {
        super();
        this.juego = this.getAttribute("juego");
        this.horizontal = this.hasAttribute("horizontal");
        this.favorito = this.hasAttribute("favorito");
        this.onOpen = window[this.getAttribute("onOpen")];
    }

    connectedCallback() {
        this.innerHTML = this.template;
        this.configurarEventos();
    }

    get template() {
        const juego = this.juego;
        const desarrollador = obtenerDesarrollador(juego);

        if (this.horizontal) {
            return `
            <article class="tarjetaHorizontal">
                <div class="contenedorImagenTarjetaH">
                    <img class="imgTarjetaH" src="${juego.urlImagen || ""}" alt="${juego.titulo || ""}">
                </div>
                <div class="infoTarjetaJuegoH">
                    <p class="plataformaTarjetaJuegoH">${juego.plataforma || ""}</p>
                    <p class="puntuacionTarjetaJuegoH">⭐ ${juego.puntuacion || ""} ⭐</p>
                    <button id="botonTarjetaJ" class="botonTarjetaJuegoH">
                        ${this.favorito
                            ? `<svg viewBox="0 0 24 24" aria-hidden="true" class="iconoCorazon">
                                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 
                                21l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"/>
                              </svg>`
                            : `<svg viewBox="0 0 24 24" aria-hidden="true" class="iconoPapelera" xmlns="http://www.w3.org/2000/svg" role="img">
                                <path d="M19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                                <path d="M6 7v13c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zm3 3h2v8H9V10zm4 0h2v8h-2V10z"/>
                              </svg>`}
                    </button>
                </div>
            </article>
            `;
        } else {
            return `
            <article class="tarjetaVertical3D">
                <div class="contenedorImagenTarjetaV">
                    <img class="imgTarjetaV" src="${juego.urlImagenV || ""}" alt="${juego.titulo || ""}">
                </div>
                <div class="infoTarjetaJuegoV">
                    <figure class="contenedorTituloTarjetaV">
                        <h6 class="tituloTarjetaJuegoV">${juego.titulo || ""}</h6>
                    </figure>
                    <div class="caracteristicasTarjetaJuego">
                        <p class="desarrolladorTarjeta">•• ${desarrollador?.nombre || ""} ••</p>
                        <p class="platafomaTarjeta">${juego.plataforma || ""}</p>
                        <p class="generoTarjeta">${juego.genero || ""}</p>
                        <p class="puntuacionTarjeta">⭐ ${juego.puntuacion || ""} ⭐</p>
                        <button id="botonTarjetaJ" class="botonTarjetaJuegoV">❤️ Agregar a Favoritos ❤️</button>
                    </div>
                </div>
            </article>
            `;
        }
    }

    configurarEventos() {
        const botonTarjeta = this.querySelector("#botonTarjetaJ");
        const elemento = this;
        const usuario = obtenerDatos("usuarioActivo");
        const juegoId = this.juego.id;

        // Evento favorito según tipo
        if (this.horizontal) {
            if (this.favorito) {
                botonTarjeta.addEventListener("click", () => {
                    agregarFavorito(usuario, juegoId);
                    montarListaFavoritos();
                });
            } else {
                botonTarjeta.addEventListener("click", () => {
                    eliminarFavorito(usuario, juegoId);
                    montarListaFavoritos();
                });
            }
        } else {
            botonTarjeta.addEventListener("click", () => {
                agregarFavorito(usuario, juegoId);
                montarListaFavoritos();
            });
        }

        // Doble clic para abrir tarjeta
        elemento.addEventListener("dblclick", () => {
            this.onOpen(juegoId);
        });
    }
}

let etiquetaCardJue = window.customElements.define("tarjeta-juego", TarjetaJuego);
export { etiquetaCardJue };