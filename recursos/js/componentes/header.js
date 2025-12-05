import { logout } from "../servicios/autentificacion.js"

class Header extends HTMLElement {
    constructor() {
        super();
        this.usuarioActivo = this.getAttribute("usuarioActivo");
    }
    connectedCallback() {
        this.innerHTML = this.template;
        this.configurarEventos();
    }
    get template() {
        let contenidoHTML = `
      <div class="contenedorHeader">

        <!-- Header izquierdo -->
        <div class="headerIzquierdo">
          <a href="home.html">
            <img class="imgLogo" src="recursos/imagenes/Logo/Logo_FInal_SF.png" alt="Logo">
          </a>
          <button id="botonCategorias" class="listadoCategorias">☰ Categorias</button>
        </div>

        <!-- Header central -->
        <div class="headerCentral">
          <div class="botonesHeaderCentral">
            <a href="" class="botonHeaderCentral">Playstation 5</a>
            <a href="" class="botonHeaderCentral">XBOX</a>
            <a href="" class="botonHeaderCentral">PC</a>
            <a href="" class="botonHeaderCentral">Switch</a>
          </div>

          <div class="contenedorBusqueda">
            <button id="abrirBusqueda" class="botonBusqueda" aria-label="Abrir búsqueda" aria-expanded="false">🔍</button>
            <div class="busquedaExpandible" id="expandible" aria-hidden="true">
              <input id="inputBusqueda" class="barraBusqueda" type="search" placeholder="Buscar juegos...">
              <select id="filtroBusqueda" class="filtro">
                <option value="todas">Todas las categorias</option>
                <optgroup label="Categorias">
                  <option value="juegos">Buscar por juegos</option>
                  <option value="generos">Buscar por generos</option>
                  <option value="plataformas">Buscar por plataformas</option>
                  <option value="desarrolladores">Buscar por desarrolladores</option>
                </optgroup>
              </select>
              <button id="cerrarBusqueda" class="botonCerrar" aria-label="Cerrar">✕</button>
            </div>
          </div>
        </div>

        <!-- Header derecho -->
        <div class="headerDerecho">
          <div class="usuarioContenedor">
            <a href="login.html" class="linkLogin">
              <span id="tituloUsuario">${this.usuarioActivo ? this.usuarioActivo.nombre : "Acceder"}</span>
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="8" r="4"></circle>
                <path d="M4 20c0-4 4-6 8-6s8 2 8 6"></path>
              </svg>
            </a>
            <svg id="logoutIcon" width="24" height="24" style="cursor:pointer" viewBox="0 0 24 24">
              <path d="M12 2v8" fill="none" stroke-linecap="round" stroke-width="2"></path>
              <path d="M5 12a7 7 0 1 0 14 0" fill="none" stroke-linecap="round" stroke-width="2"></path>
            </svg>
          </div>

          <div class="favoritosContenedor">
            <button id="botonFavoritos" class="linkFavoritos">
              <svg viewBox="0 0 24 24">
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"></path>
              </svg>
            </button>
          </div>
        </div>

      </div>
    `;
        return contenidoHTML;
    }

    configurarEventos() {
        // Seleccionamos los elementos que siempre existen en el DOM
        const menu = document.querySelector("#menuDesplegable");
        const menuFavoritos = document.querySelector("#menuFavoritos");
        const overlay = document.querySelector("#overlay");
        const expandible = this.querySelector("#expandible");
        const botonAbrir = this.querySelector("#abrirBusqueda");
        const botonCerrar = this.querySelector("#cerrarBusqueda");
        const iconoLogout = this.querySelector("#logoutIcon");
        const botonCategorias = this.querySelector("#botonCategorias");
        const botonFavoritos = this.querySelector("#botonFavoritos");

        // --- eventos ---
        botonAbrir.addEventListener("click", () =>
            expandible.classList.contains("abierto") ? cerrarBuscador() : abrirBuscador()
        );
        botonCerrar.addEventListener("click", cerrarBuscador);
        iconoLogout.addEventListener("click", () => logout(false));

        botonCategorias.addEventListener("click", () => {
            menu.classList.add("abierto");
            overlay.classList.add("activo");
        });

        botonFavoritos.addEventListener("click", () => {
            if (this.usuarioActivo) {
                menuFavoritos.classList.add("abierto");
                overlay.classList.add("activo");
            }
        });

        // --- funciones ---
        function abrirBuscador() {
            expandible.classList.add("abierto");
            expandible.setAttribute("aria-hidden", "false");
            botonAbrir.setAttribute("aria-expanded", "true");
        }

        function cerrarBuscador() {
            expandible.classList.remove("abierto");
            expandible.setAttribute("aria-hidden", "true");
            botonAbrir.setAttribute("aria-expanded", "false");
        }
    }


}

let etiquetaHeader = window.customElements.define("header-custom", Header);
export { etiquetaHeader }; 