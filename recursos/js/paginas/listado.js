import { obtenerDatos} from "../servicios/manejoDatos.js";
import { montajeInicialElementos, montarCardDesarrollador } from "../servicios/montajeElementos.js"
import { comprobarActividad } from "../servicios/autentificacion.js"

document.addEventListener("DOMContentLoaded", () => {

    montajeInicialElementos();
    comprobarActividad();
    const desarrolladores = obtenerDatos("desarrolladores");
    const listado = document.getElementById("listado");
    desarrolladores.forEach(desarrollador => {
        montarCardDesarrollador(desarrollador, listado);
    });
        
});