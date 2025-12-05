import { montajeInicialElementos, montarCardJuego } from "../servicios/montajeElementos.js"
import { comprobarActividad } from "../servicios/autentificacion.js"
import { obtenerDatos } from "../servicios/manejoDatos.js";

document.addEventListener("DOMContentLoaded", () => {
    montajeInicialElementos();
    comprobarActividad();

    const juegos = obtenerDatos("juegos");
    montarSecciones(juegos, "AAA");
    montarSecciones(juegos, "AA");
    montarSecciones(juegos, "Indie");
    montarSecciones(juegos, "Retro");

    const botonesTab = document.querySelectorAll(".botonTab");
    const tabs = document.querySelectorAll(".contenedorTab");

    /*Vamos a configurar que al clickar en una pestaña se
    muestre la seccion correspondiente*/
    botonesTab.forEach(boton => {
        boton.addEventListener("click", () => {
            botonesTab.forEach(b => b.classList.remove("active"));
            boton.classList.add("active");

            const idTab = boton.dataset.tab;
            tabs.forEach(tab => tab.classList.remove("active"));
            document.getElementById(idTab).classList.add("active");
        });
    });
});

function montarSecciones(juegos, tipo){
    let juegosTipo = []
    juegos.forEach(juego => {
        if(juego.tipo === tipo){
            juegosTipo.push(juego);
        }
    });

    const contenedor = document.getElementById(`cont${tipo}`);

    juegosTipo.forEach(jt => {
        montarCardJuego(jt, contenedor, true, true);
    });
}