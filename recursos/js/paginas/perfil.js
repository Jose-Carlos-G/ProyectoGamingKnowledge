import { obtenerDatos, obtenerReviewsPorUsuario, obtenerUsuario } from "../servicios/manejoDatos.js";
import { montajeInicialElementos, configurarCarrusel, montarCardReview } from "../servicios/montajeElementos.js"
import { comprobarActividad } from "../servicios/autentificacion.js";
import { agregarOEditarDatos, rellenarDatosEdicion } from "../servicios/crud.js";

document.addEventListener("DOMContentLoaded", () => {
    
    montajeInicialElementos();
    comprobarActividad();

    const id = parseInt(obtenerDatos("usuarioActivo"), 10);
    let usuario = obtenerUsuario(id);
    const reviews = obtenerReviewsPorUsuario(id);
    const todasReviews = document.getElementById("todasReviews");
    const modificar = document.getElementById("modificar");
    const cancelar = document.getElementById("cancelar");
    const guardar = document.getElementById("guardar");
    const visor = document.getElementById("visor");

    rellenarDatosPerfil(usuario);

    reviews.forEach(review => {
        montarCardReview(review, todasReviews, true);
    });

    modificar.addEventListener("click",()=>{
        visor.style.display = "block";
        rellenarDatosEdicion(usuario.id, "usuarios");
    });
    guardar.addEventListener("click",()=>{
        agregarOEditarDatos("usuarios");
        visor.style.display = "none";
    });
    cancelar.addEventListener("click",()=>{
        visor.style.display = "none";
    });

    configurarCarrusel(todasReviews, reviews, 310, 2, true, "Y");

});

function rellenarDatosPerfil(usuario){
    const avatar = document.getElementById("avatar");
    const nombre = document.getElementById("nombreDato");
    const email = document.getElementById("emailDato");
    const datosPerfil = document.querySelectorAll(".datos p span");
    const datosUsuario = Object.values(usuario).slice(6,10);

    avatar.src = usuario.urlAvatar;
    nombre.textContent = usuario.nombre;
    email.textContent = usuario.email;

    datosPerfil.forEach((dato, i) => {
        dato.textContent =  datosUsuario[i];
    });
}
