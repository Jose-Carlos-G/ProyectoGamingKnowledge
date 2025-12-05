class TarjetaDesarrollador extends HTMLElement {
    constructor() {
        super();
        this.desarrollador = this.getAttribute("desarrollador");
        this.onOpen = window[this.getAttribute("onOpen")];
        this.clickTarjeta = null;
    }

    connectedCallback() {
        this.innerHTML = this.template;
        this.configurarEventos();
    }

    get template() {

        return `
        <article class="tarjetaVertical">
            <div class="contenedorImagenTarjetaV">
                <img class="imgTarjetaDev" src="${this.desarrollador.logoUrl || ""}" alt="${this.desarrollador.nombre || "logo"}">
            </div>
            <div class="infoTarjetaJuegoV">
                <figure class="contenedorTituloTarjetaV">
                    <h6 class="tituloTarjetaJuegoV">${this.desarrollador.nombre || ""}</h6>
                </figure>
                <div class="caracteristicasTarjetaJuego">
                    <p class="desarrolladorPaisTarjeta">${this.desarrollador.pais || ""}</p>
                    <p class="desarrolladorFechaTarjeta">${this.desarrollador.fechaFundacion || ""}</p>
                    <a class="desarrolladorWebTarjeta botonWeb" href="${this.desarrollador.urlWeb || "#"}" target="_blank" rel="noopener noreferrer">
                        🌐 ${this.desarrollador.nombre || ""} 🔍
                    </a>
                </div>
            </div>
        </article>
        `;
    }

    configurarEventos() {
        const juego = this.desarrollador;
        const onOpen = this.onOpen;

        function agregarClickTarjeta() {
            onOpen(juego.id);
        }

        this.clickTarjeta = agregarClickTarjeta;
        this.addEventListener("click", this.clickTarjeta);
    }
}

let etiquetaCardDes = window.customElements.define("tarjeta-desarrollador", TarjetaDesarrollador);
export { etiquetaCardDes };