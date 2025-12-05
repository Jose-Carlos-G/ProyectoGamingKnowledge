import { obtenerUsuario, obtenerDatos } from "../servicios/manejoDatos.js";

const tiempoLogout = 10 * 60 * 1000;
let tiempoTranscurrido = null;
const usuarioActivo = obtenerDatos("usuarioActivo");

export function comprobarActividad() {
    const seccionAdmin = document.querySelector("#seccionAdmin");
    const iconoLogout = document.querySelector("#logoutIcon");
    const iconoLogin = document.querySelector(".linkLogin");
    /*Comprobamos que haya usuario activo y agregamos eventos para
    medir la inactividad del usuario, tambien cambiamos los iconos
    de login y logout segun el caso*/
    if (usuarioActivo) {
        const usuario = obtenerUsuario(usuarioActivo);
        const tipoUsuario = usuario.tipo;
        const linkPerfil = document.getElementById("linkPerfil");

        linkPerfil.href = "perfil.html";
        if (tipoUsuario === "admin") {
            seccionAdmin.classList.add("activo");
        }
        const eventos = ["mousemove", "mousedown", "keydown", "scroll", "touchstart", "click", "input", "focus", "hover"];
        eventos.forEach(evento => {
            window.addEventListener(evento, reiniciarCuentaAtras, { passive: true })
        });

        document.addEventListener("visibilitychange", () => {
            if (document.visibilityState === "visible") {
                reiniciarCuentaAtras();
            }
        });
        iconoLogin.style.display = "none";
        iconoLogout.style.display = "block";
    }

}

export function logout(inactividad) {
    /*desactivamos la seccion de admin del menu si
    estaba activada, limpiamos usuario activo y 
    temporizador y redigirimos a login con o sin
    parametro dependiendo del caso*/
    if (seccionAdmin.className === "menuAdmin.activo") {
        seccionAdmin.classList.remove(".activo");
    }
    localStorage.removeItem("usuarioActivo");
    clearTimeout(tiempoTranscurrido);
    if (inactividad) {
        window.location.href = "login.html?status=expirado";
    }
    else {
        window.location.href = "login.html";
    }

}

function reiniciarCuentaAtras() {
    /*limpiamos cuenta atras y la iniciamos de nuevo*/
    clearTimeout(tiempoTranscurrido);
    tiempoTranscurrido = setTimeout(() => logout(true), tiempoLogout);
}

export function mostrarSesionExpirada() {
    /*Activamos notificacion de expiracion*/
    const overlay = document.getElementById("popupSesionExpiradaOverlay");
    overlay.classList.remove("oculto");

    const botonCerrar = document.getElementById("cerrarSesionExpirada");
    botonCerrar.addEventListener("click", () => {
        overlay.classList.add("oculto");
    });
}