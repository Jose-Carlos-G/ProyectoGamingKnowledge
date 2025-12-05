import { borrarDatos } from "../servicios/crud.js";
import { obtenerJuegoPorId, obtenerUsuario } from "../servicios/manejoDatos.js";

class TarjetaReview extends HTMLElement {
    constructor() {
        super();
        this.review = this.getAttribute("review");
        this.editable = this.hasAttribute("editable");
    }

    connectedCallback() {
        this.innerHTML = this.template;
        this.configurarEventos();
    }

    get template() {
        const review = this.review;
        const usuario = obtenerUsuario(review.idUsuario);
        const juego = obtenerJuegoPorId(review.idJuego);

        return `
        <article class="tarjetaReview">
            <div class="contenedorTarjReview">
                <div class="tituloTarjReview">
                    <h6>${review.tituloReview || ""}</h6>
                </div>
                <div class="tarjetaReviewSup">
                    <img class="imgReview" id="imgR" src="${this.editable ? juego.icono : (usuario?.urlAvatar || "")}" alt="${usuario?.nombre || "avatar"}">
                    <p>⭐ ${review.puntuacionReview || ""} ⭐</p>
                </div>
                <div class="tarjetaReviewInf">
                    <p>${review.contenido || ""}</p>
                    <div class="contenedorPieCard">
                        <p class="fechaReview"><strong>${review.fechaActualizacion || ""}</strong></p>
                        ${this.editable ? `
                        <div class="botonesTarjReview">
                            <button class="editarReview">📝</button>
                            <button class="borrarReview">🗑️</button>
                        </div>` : ""}
                    </div>
                </div>
            </div>
        </article>
        `;
    }

    configurarEventos() {
        if (!this.editable) return;

        const juego = obtenerJuegoPorId(this.review.idJuego);
        const botonBorrar = this.querySelector(".borrarReview");
        const botonEditar = this.querySelector(".editarReview");

        botonBorrar.addEventListener("click", () => {
            borrarDatos(this.review.id, "reviews");
            this.remove();
        });

        botonEditar.addEventListener("click", () => {
            window.location.href = `detalleJuego.html?id=${juego.id}`;
        });
    }
}

let etiquetaCardRev = window.customElements.define("tarjeta-review", TarjetaReview);
export { etiquetaCardRev };