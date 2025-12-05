import { juegosIniciales } from "./datos.js";
import { desarrolladoresIniciales } from "./datos.js";
import { usuariosIniciales } from "./datos.js";
import { reviewsIniciales } from "./datos.js";

const juegos = obtenerDatos("juegos");
const desarrolladores = obtenerDatos("desarrolladores");
const usuarios = obtenerDatos("usuarios");
const reviews = obtenerDatos("reviews");

export function guardarDatos(indice, datos) {
  localStorage.setItem(indice, JSON.stringify(datos));
}

export function obtenerDatos(indice) {
  const datos = localStorage.getItem(indice);
  return datos ? JSON.parse(datos) : null;
}

function cargarDatos(indice, datos){
    if(!localStorage.getItem(indice)){
        guardarDatos(indice, datos);
    }  
}

export function obtenerDesarrollador(juego){
    return desarrolladores.find(d => d.id === juego.idDesarrollador);
}

export function obtenerJuegoPorId(idJuego){
    return juegos.find(j => j.id === idJuego);
}

export function obtenerReviewPorId(idReview){
    return reviews.find(r => r.id === idReview);
}

export function obtenerDesarrolladorPorId(idDesarrollador){
    return desarrolladores.find(d => d.id === idDesarrollador);
}

export function obtenerReviewsPorJuego(idJuego){
    return reviews.filter(r => r.idJuego === idJuego);
}

export function obtenerReviewsPorUsuario(idUsuario){
    return reviews.filter(r => r.idUsuario === idUsuario);
}

export function obtenerJuegosPorDesarrollador(idDesarrollador){
    return juegos.filter(j => j.idDesarrollador === idDesarrollador);
}

export function obtenerUsuario(idUsuario){
    return usuarios.find(u => u.id === idUsuario);
}

export function agregarFavorito(idUsuario, idJuego){
    const usuario = usuarios.find(u => u.id === idUsuario);
    if(usuario && !usuario.favoritos.includes(idJuego)){
        usuario.favoritos.push(idJuego);
        guardarDatos("usuarios", usuarios);
    }
}

export function eliminarFavorito(idUsuario, idJuego){
    const usuario = usuarios.find(u => u.id === idUsuario);
    if(usuario && usuario.favoritos){
        usuario.favoritos = usuario.favoritos.filter(fId => fId !== idJuego)
        guardarDatos("usuarios", usuarios);
    }
}

export function obtenerListaFavoritos(idUsuario){
    const usuario = usuarios.find(u => u.id === idUsuario);
    const juegos = obtenerDatos("juegos");
    var listaFavoritos = [];
    if(usuario){
        (usuario.favoritos).forEach(favorito => {
            listaFavoritos.push(juegos.find(j => j.id === favorito));
        });
    }

    listaFavoritos.sort((a, b) =>
        a.titulo.localeCompare(b.titulo, 'es', { sensitivity: 'base' })
    );

    return listaFavoritos;
}

export function cargaInicial(){
    //Limpieza del local para pruebas
    localStorage.clear();
    const parametrosIniciales = [
        { indice: "juegos", datos: juegosIniciales },
        { indice: "desarrolladores", datos: desarrolladoresIniciales },
        { indice: "usuarios", datos: usuariosIniciales },
        { indice: "reviews", datos: reviewsIniciales }
    ];

    parametrosIniciales.forEach( parametro=> {
        cargarDatos(parametro["indice"],parametro["datos"]);
    });
}

