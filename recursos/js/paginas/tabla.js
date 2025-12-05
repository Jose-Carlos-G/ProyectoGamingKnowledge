import { montajeInicialElementos, construirTabla } from "../servicios/montajeElementos.js"
import { comprobarActividad } from "../servicios/autentificacion.js"
import { agregarOEditarDatos, limpiarFormulario } from "../servicios/crud.js"

document.addEventListener("DOMContentLoaded", () => {
    montajeInicialElementos();
    comprobarActividad();

    const tipo = document.body.dataset.tipo;
    construirTabla(tipo);

    const visor= document.getElementById("visor");
    const cancelar = document.getElementById("cancelar");
    const agregar = document.getElementById("agregar");
    const guardar = document.getElementById("guardar");
    
    cancelar.addEventListener("click",()=>{
        visor.style.display="none";
        limpiarFormulario();
    });
    agregar.addEventListener("click",()=>{visor.style.display="block"});
    guardar.addEventListener("click",()=>{
        switch(tipo){
            case "juegos":
                agregarOEditarDatos("juegos");
            break;
            case "desarrolladores":
                agregarOEditarDatos("desarrolladores");
            break;
        }
        visor.style.display="none"
    });

});