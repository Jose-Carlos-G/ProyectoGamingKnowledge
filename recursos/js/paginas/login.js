import { mostrarSesionExpirada } from "../servicios/autentificacion.js";
import { guardarDatos, obtenerDatos } from "../servicios/manejoDatos.js";
import { montajeInicialElementos } from "../servicios/montajeElementos.js";
import { agregarOEditarDatos } from "../servicios/crud.js";

document.addEventListener("DOMContentLoaded", () => {
    const parametrosUrl = new URLSearchParams(window.location.search);
    try {
        var status = parametrosUrl.get("status");
    } catch {

    }

    const usuarios = obtenerDatos("usuarios");
    console.log(usuarios);

    if (status === "expirado") {
        mostrarSesionExpirada();
        parametrosUrl.delete('status');
        history.replaceState(null, '', location.pathname + '?' + parametrosUrl.toString());
    }
    montajeInicialElementos();
    const formulario = document.querySelector("#fLogin");
    formulario.addEventListener("submit", function (event) {
        event.preventDefault();
        comprobarUsuario(formulario);
    });

    const registro = document.getElementById("BRegistro");
    const cancelar = document.getElementById("cancelar");
    const guardar = document.getElementById("guardar");
    const visor = document.getElementById("visor");

    registro.addEventListener("click", () => {
        visor.style.display = "block";
    });
    guardar.addEventListener("click", () => {
        agregarOEditarDatos("usuarios");
        visor.style.display = "none";
    });
    cancelar.addEventListener("click", () => {
        visor.style.display = "none";
    });

});

function comprobarUsuario(formulario) {
    const email = formulario.elements["emailL"].value;
    const clave = formulario.elements["password"].value;
    const usuarios = obtenerDatos("usuarios");
    usuarios.forEach(usuario => {
        if ((email === usuario.nombre || email === usuario.email) && clave === usuario.clave) {
            guardarDatos("usuarioActivo", usuario.id);
            window.location.href = "perfil.html";
        }
    });
}