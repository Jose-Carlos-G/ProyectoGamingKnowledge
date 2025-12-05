import { montajeInicialElementos, montarListaFavoritos, configurarCarrusel, montarCardReview } from "../servicios/montajeElementos.js"
import { comprobarActividad } from "../servicios/autentificacion.js"
import { rellenarDatosEdicion, agregarOEditarDatos } from "../servicios/crud.js"
import {
    agregarFavorito, obtenerDatos, obtenerDesarrollador,
    obtenerJuegoPorId, obtenerReviewsPorJuego, obtenerUsuario
} from "../servicios/manejoDatos.js";

document.addEventListener("DOMContentLoaded", () => {

    montajeInicialElementos();
    comprobarActividad();

    const usuarioActivo = obtenerDatos("usuarioActivo");
    const parametrosUrl = new URLSearchParams(window.location.search);
    let id = parseInt(parametrosUrl.get("id"));

    /*Necesitamos mantener el parametro pasado a la url aunque recarguemos
    la pagina en algun momento de manera que lo guardaremos en una cookie
    para que no se pierda entre recargas*/
    if (id) document.cookie = "idJuego=" + id;
    else id = parseInt(document.cookie.replace(/(?:(?:^|.*;\s*)idJuego\s*=\s*([^;]*).*$)|^.*$/, "$1"), 10);

    const juego = obtenerJuegoPorId(id);
    const desarrollador = obtenerDesarrollador(juego);
    const galeria = document.querySelector("#contenidoCarrusel");
    const idJuego = document.getElementById("idJuego");
    const botonFavorito = document.getElementById("favorito");
    const visor = document.getElementById("visor");
    const cerrar = document.getElementById("cerrar");
    const imagenGrande = document.getElementById("imagenGrande");

    (juego.capturas).forEach(captura => {
        let contenidoHTML = `<img class='imgCarruselCapturas' src='${captura}'>`;
        galeria.innerHTML += contenidoHTML;
    });

    configurarMedia(id);

    const capturas = document.querySelectorAll(".imgCarruselCapturas");
    
    document.querySelector("#bannerImg").src = juego.urlBanner;
    document.querySelector("#imgDetalle").src = juego.urlImagen;
    document.querySelector("#descripcionDetalle").textContent = juego.descripcion;
    document.querySelector("#tituloDet").textContent = juego.titulo;
    document.querySelector("#plataforma").textContent = juego.plataforma;
    document.querySelector("#genero").textContent = juego.genero;
    document.querySelector("#clasificacionEdad").textContent = juego.clasificacionEdad;
    document.querySelector("#puntuacion").textContent = juego.puntuacion;
    document.querySelector("#nombreDesarrollador").textContent = desarrollador.nombre;
    document.querySelector("#fechaLanzamiento").textContent = juego.fechaLanzamiento;

    idJuego.value = id;

    configurarCarrusel(galeria, capturas, 430, 2, true, "X");
    configurarReviews(juego, usuarioActivo);

    botonFavorito.addEventListener("click", () => {
        agregarFavorito(usuarioActivo, juego.id);
        montarListaFavoritos();
    });

    capturas.forEach(captura => {
        captura.addEventListener("click",()=>{
            visor.style.display = "block";
            imagenGrande.src = captura.src;
        });  
    });

    cerrar.addEventListener("click",()=>{
        visor.style.display = "none";
    });

    visor.addEventListener("click",(e)=>{
        if(e.target === visor){
            visor.style.display = "none";
        }
    });
    
});

function configurarMedia(id){

    const contMedia = document.getElementById("seccionMedia");
    const audio = document.getElementById("audio");
    const sourceAudio = document.getElementById("sourceAudio");
    const video = document.getElementById("videoTrailer");
    const sourceVideo = document.getElementById("sourceVideo");
    const iframe = document.getElementById("iframeTrailer");

    switch (id){
        case 2:
            contMedia.style.display = "flex";
            audio.style.display = "block";
            video.style.display = "block";
            sourceAudio.src = "/recursos/audio/GOWMain.flac";
            sourceAudio.type = "audio/flac";
            sourceVideo.src = "/recursos/video/GOW.ogv";
            sourceVideo.type = "video/ogg";
            audio.load();
            video.load();
            break;
        case 3:
            contMedia.style.display = "flex";
            video.style.display = "block";
            sourceVideo.src = "/recursos/video/RDR2.mov";
            sourceVideo.type = "video/quicktime";
            video.load();
            break;
        case 8:
            contMedia.style.display = "flex";
            iframe.style.display = "block";
            iframe.src="https://rumble.com/embed/v29msj4/?pub=4";
            break;
        case 9:
            contMedia.style.display = "flex";
            audio.style.display = "block";
            video.style.display = "block";
            sourceAudio.src = "/recursos/audio/DOOM.ogg";
            sourceAudio.type = "audio/ogg";
            sourceVideo.src = "/recursos/video/DOOM.mp4";
            sourceVideo.type = "video/mp4";
            audio.load();
            video.load();
            break;
        case 10:
            contMedia.style.display = "flex";
            video.style.display = "block";
            sourceVideo.src = "/recursos/video/CUPHEAD.webm";
            sourceVideo.type = "video/webm";
            video.load();
            break;
        case 20:
            contMedia.style.display = "flex";
            iframe.style.display = "block";
            iframe.src="https://www.dailymotion.com/embed/video/x736wt4";
            break;
        case 21:
            contMedia.style.display = "flex";
            audio.style.display = "block";
            iframe.style.display = "block";
            iframe.src="https://player.vimeo.com/video/561725628";
            sourceAudio.src = "/recursos/audio/EldenRingMain.mp3";
            sourceAudio.type = "audio/mpeg";
            audio.load();
            break;
        case 22:
            contMedia.style.display = "flex";
            audio.style.display = "block";
            iframe.style.display = "block";
            iframe.src="https://www.youtube.com/embed/vPDE0DlxM64";
            sourceAudio.src = "/recursos/audio/FF7Prelude.wav";
            sourceAudio.type = "audio/wav";
            audio.load();
            break;
    }
}

function configurarReviews(juego, usuarioActivo) {

    const reviews = obtenerReviewsPorJuego(juego.id);
    const grid = document.querySelector("#itemsGridReviews");
    const botonReview = document.getElementById("botonReview");
    const labelReview = document.getElementById("labelAccederReview");
    const formulario = document.getElementById("formularioDatos");
    const botonCancelar = document.getElementById("botonCancelarReview");
    const botonGuardar = document.getElementById("botonGuardarReview");
    const idUsuario = document.getElementById("idUsuario");
    const imgFormulario = document.getElementById("ImgFormR");
    let reviewActiva = false
    let idReview = "";

    reviews.forEach(review => {
        montarCardReview(review, grid, false);
        if (review.idUsuario === parseInt(usuarioActivo, 10)) {
            reviewActiva = true
            idReview = review.id;
        }
    });

    if (usuarioActivo !== null) {
        labelReview.style.display = "none";
        botonReview.style.display = "block";
        const usuario = obtenerUsuario(usuarioActivo);
        idUsuario.value = parseInt(usuarioActivo, 10);
        imgFormulario.src = usuario.urlAvatar;
    }

    if (reviewActiva) {
        botonReview.textContent = "Editar reseña";
        botonReview.addEventListener("click", () => {
            rellenarDatosEdicion(idReview, "reviews");
            formulario.style.display = "block"
        });
    }
    else {
        botonReview.addEventListener("click", () => {
            formulario.style.display = "block"
        });
    }

    botonCancelar.addEventListener("click", () => {
        formulario.style.display = "none";
        limpiarFormulario();
    });

    botonGuardar.addEventListener("click", () => {
        agregarOEditarDatos("reviews");
        formulario.style.display = "none"
    });
}