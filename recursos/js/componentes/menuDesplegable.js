class MenuDesplegable extends HTMLElement {
    constructor() {
        super();
        this.navegacion = this.hasAttribute("navegacion");
    }

    connectedCallback() {
        this.innerHTML = this.template;
        this.configurarEventos();
    }

    get template() {
        if (this.navegacion) {
            return `
            <div class="contenedorMenuDesplegable">
                <div class="cabeceraMenu">
                    <button id="cerrarMenu" class="botonCerrar" aria-label="Cerrar">✕</button>
                    <h3>Categorias</h3>
                </div>

                <section>
                    <h4>Usuarios</h4>
                    <ul>
                        <li><a id="linkPerfil" class="listaMenu" href="login.html"><span class="imgMenuNav">👤</span> Mi perfil</a></li>
                    </ul>
                </section>

                <section>
                    <h4>Catalogo de juegos</h4>
                    <ul>
                        <li><a class="listaMenu" href="catalogo.html"><span class="imgMenuNav">🎮</span> Todos los juegos</a></li>
                        <li><a class="listaMenu" href="#"><span class="imgMenuNav">🕹️</span> Por genero</a></li>
                        <li><a class="listaMenu" href="#"><span class="imgMenuNav">💻</span> Por plataforma</a></li>
                        <li><a class="listaMenu" href="#"><span class="imgMenuNav">⭐</span> Por puntuación</a></li>
                    </ul>
                </section>

                <section>
                    <h4>Desarrolladores</h4>
                    <ul>
                        <li><a class="listaMenu" href="listado.html"><span class="imgMenuNav">📋</span> Listado completo</a></li>
                        <li><a class="listaMenu" href="#"><span class="imgMenuNav">🏆</span> Mejor valorados</a></li>
                    </ul>
                </section>

                <section>
                    <h4>Reviews</h4>
                    <ul>
                        <li><a class="listaMenu" href="#"><span class="imgMenuNav">📝</span> Últimas reseñas</a></li>
                        <li><a class="listaMenu" href="#"><span class="imgMenuNav">👍</span> Mejor puntuadas</a></li>
                        <li><a class="listaMenu" href="#"><span class="imgMenuNav">🎲</span> Por juego</a></li>
                    </ul>
                </section>

                <section id="seccionAdmin" class="menuAdmin">
                    <h4>Gestion</h4>
                    <ul>
                        <li><a class="listaMenu" href="tablaJuegos.html"><span class="imgMenuNav">➕</span> Gestión juegos</a></li>
                        <li><a class="listaMenu" href="tablaDesarrolladores.html"><span class="imgMenuNav">➕</span> Gestión desarrolladores</a></li>
                        <li><a class="listaMenu" href="#"><span class="imgMenuNav">➕</span> Gestión usuarios</a></li>
                    </ul>
                </section>
            </div>
            `;
        } else {
            return `
            <div class="contenedorMenuDesplegable">
                <div class="cabeceraMenu">
                    <button id="cerrarMenu" class="botonCerrarF" aria-label="Cerrar">✕</button>
                    <h3>Favoritos</h3>
                </div>
                <div class="contenedorFavoritos"></div>
            </div>
            `;
        }
    }

    configurarEventos() {
        let menu = '';
        if(this.navegacion){
            menu = document.querySelector("#menuDesplegable");
        }
        else{
            menu = document.querySelector("#menuFavoritos");
        }
        
        const overlay = document.querySelector("#overlay");
        const botonCerrar = this.querySelector("#cerrarMenu");

        overlay.addEventListener("click", () => {
            menu.classList.remove("abierto");
            overlay.classList.remove("activo");
        });

        botonCerrar.addEventListener("click", () => {
            menu.classList.remove("abierto");
            overlay.classList.remove("activo");
        });
    }
}

let etiquetaMenu = window.customElements.define("menu-custom", MenuDesplegable);
export { etiquetaMenu }; 