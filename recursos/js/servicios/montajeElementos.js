import { obtenerDatos, obtenerListaFavoritos } from "../servicios/manejoDatos.js";
import { rellenarDatosEdicion, borrarDatos } from "../servicios/crud.js";
import { etiquetaFooter } from "../componentes/footer.js";
import { etiquetaHeader } from "../componentes/header.js";
import { etiquetaMenu } from "../componentes/menuDesplegable.js";
import { etiquetaCardDes } from "../componentes/tarjetaDesarrollador.js";
import { etiquetaCardJue } from "../componentes/tarjetaJuego.js";
import { etiquetaCardRev } from "../componentes/tarjetaReview.js";

const usuarioActivo = obtenerDatos("usuarioActivo");

function montarMenu(navegacion) {
    const menu = document.getElementById("menuDesplegable");
    const menuFavoritos = document.getElementById("menuFavoritos");
    const componenteMenu = document.createElement("menu-custom");
    if (navegacion) {
        componenteMenu.navegacion = "nav"
        menu.appendChild(componenteMenu);
    }
    else{
        menuFavoritos.appendChild(componenteMenu);
    }
}

function montarHeader() {
    const header = document.createElement("header-custom");
    header.usuarioActivo = usuarioActivo;
    const elemento = document.getElementById("headerPrincipal");
    elemento.appendChild(header);
}

function montarFooter() {
    const footer = document.createElement("footer-custom");
    const elemento = document.getElementById("footerPrincipal");
    elemento.appendChild(footer);
}

export function montarCardDesarrollador(desarrollador, contenedor){
    const card = document.createElement("tarjeta-desarrollador");
    card.desarrollador = desarrollador;
    card.onOpen = (id) => location.href = `detalleDesarrollador.html?id=${id}`;
    contenedor.appendChild(card);
}

export function montarCardJuego(juego, contenedor, horizontal, favorito){
    const card = document.createElement("tarjeta-juego");
    card.juego = juego;
    if(horizontal){
        card.horizontal = "true";
    }
    if(favorito){
        card.favorito = "true";
    }
    card.onOpen = (id) => location.href = `detalleJuego.html?id=${id}`;
    contenedor.appendChild(card);
}

export function montarCardReview(review, contenedor, editable){
    const card = document.createElement("tarjeta-review");
    card.review = review;
    if(editable){
        card.editable = "true";
    };
    contenedor.appendChild(card);
}

export function montarListaFavoritos() {
    if (usuarioActivo) {
        const listaFavoritos = obtenerListaFavoritos(usuarioActivo);
        const favoritos = document.querySelector(".contenedorFavoritos");
        favoritos.innerHTML = '';
        if (listaFavoritos) {
            listaFavoritos.forEach(favorito => {
                montarCardJuego(favorito, favoritos, true, false);
            });
        }
    }
}

export function montajeInicialElementos() {

    montarMenu(true);
    montarMenu(false);
    montarHeader();
    montarFooter();
    montarListaFavoritos();
}

export function construirTabla(tipo) {
    const tbody = document.querySelector("#tablaDatos tbody");
    const datos = obtenerDatos(tipo);
    const visor = document.getElementById("visor");
    tbody.innerHTML = "";

    datos.forEach(dato => {
        const fila = document.createElement("tr");

        if (tipo === "juegos") {
            const columnas = [
                dato.id,
                dato.titulo,
                dato.plataforma,
                dato.genero,
                dato.clasificacionEdad,
                dato.puntuacion
            ];

            columnas.forEach(valor => {
                const td = document.createElement("td");
                td.textContent = valor;
                fila.appendChild(td);
            });

        } else if (tipo === "desarrolladores") {
            const columnas = [
                dato.id,
                dato.nombre,
                dato.pais,
                dato.fechaFundacion,
                dato.urlWeb
            ];

            columnas.forEach(valor => {
                const td = document.createElement("td");
                td.textContent = valor;
                fila.appendChild(td);
            });
        }

        // --- acciones ---
        const acciones = document.createElement("td");

        const editar = document.createElement("button");
        editar.textContent = "Editar";
        editar.className = "botonEditarT";
        editar.addEventListener("click", () => {
            visor.style.display = "block";
            rellenarDatosEdicion(dato.id, tipo);
        });

        const borrar = document.createElement("button");
        borrar.textContent = "Borrar";
        borrar.className = "botonBorrarT";
        borrar.addEventListener("click", () => borrarDatos(dato.id, tipo));

        acciones.append(editar, borrar);
        fila.appendChild(acciones);

        tbody.appendChild(fila);
    });
}

export function configurarCarrusel(contenedor, elementos, paso, cantidadElementos, intervalo, eje) {

    /*Para configurar el carrusel, simplemente estableceremos un punto de
    inicio, al que le daremos el valor 0, un paso que es la cantidad de 
    desplazamiento que haremos en un movimiento (ancho de un elemento+ gap)
    y el desplazamiento maximo y simplemente contabilizamos si estamos en 
    un punto menor que cero y/o mayor que el desplazamiento maximo para
    permitir el movimiento en el eje elegido en una u otra direccion 
    segun el caso*/
    const botonAnt = document.getElementById("botonAnterior");
    const botonSig = document.getElementById("botonSiguiente");
    const botonInicio = document.getElementById("botonInicio");
    const botonFin = document.getElementById("botonFin");

    let desplazamiento = 0;
    const desplazamientoMax = -((elementos.length - cantidadElementos) * paso);

    botonSig.addEventListener("click", () => {
        if (desplazamiento > desplazamientoMax) {
            desplazamiento -= paso;
            contenedor.style.transform = `translate${eje}(${desplazamiento}px)`
        };
    });
    botonAnt.addEventListener("click", () => {
        if (desplazamiento < 0) {
            desplazamiento += paso;
            contenedor.style.transform = `translate${eje}(${desplazamiento}px)`
        };
    });
    botonInicio.addEventListener("click", () => {
        if (desplazamiento < 0) {
            desplazamiento += -(desplazamiento);
            contenedor.style.transform = `translate${eje}(${desplazamiento}px)`
        };
    });
    botonFin.addEventListener("click", () => {
        if (desplazamiento > desplazamientoMax) {
            desplazamiento += (desplazamientoMax - desplazamiento);
            contenedor.style.transform = `translate${eje}(${desplazamiento}px)`
        };
    });

    /*Podemos elegir dar un intervalo al configurar el carrusel,
    establecemos un interval para que se autodesplace en el tiempo
    elegido*/
    if (intervalo) {
        setInterval(() => {
            if (desplazamiento > desplazamientoMax) {
                desplazamiento -= paso;
            } else {
                desplazamiento = 0;
            }
            contenedor.style.transform = `translate${eje}(${desplazamiento}px)`;
        }, 3000);
    }

}
