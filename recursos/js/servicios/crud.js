import {
    guardarDatos, obtenerDatos, obtenerDesarrolladorPorId,
    obtenerJuegoPorId, obtenerReviewPorId, obtenerUsuario
} from "../servicios/manejoDatos.js";

export function rellenarDatosEdicion(id, tipo) {
    /*Obtenemos los datos correspondientes al id recibido*/
    const inputs = document.querySelectorAll("#formularioDatos .inputFormulario");
    let datosGuardados;
    switch (tipo) {
        case "juegos":
            datosGuardados = obtenerJuegoPorId(id);
            break;
        case "desarrolladores":
            datosGuardados = obtenerDesarrolladorPorId(id);
            break;
        case "usuarios":
            datosGuardados = obtenerUsuario(id);
            break;
        case "reviews":
            datosGuardados = obtenerReviewPorId(id);
            break;
    };

    /*Rellenamos el formulario con los datos obtenidos, comprobaremos
    si algun dato es un array y en ese caso lo convertimos en un string
    separado por comas*/
    inputs.forEach(input => {
        const clave = input.id;
        if (Array.isArray(datosGuardados[clave])) {
            input.value = datosGuardados[clave].join(", ");
        }
        else {
            input.value = datosGuardados[clave];
        }
    });
}

export function limpiarFormulario() {
    //Vaciamos cada campo del formulario
    const inputs = document.querySelectorAll("#formularioDatos .inputFormulario");

    inputs.forEach(input => {
        if (Array.isArray(input.value)) {
            input.value = "";
        } else {
            input.value = "";
        }
    });
}

export function agregarOEditarDatos(tipo) {
    const inputs = document.querySelectorAll("#formularioDatos .inputFormulario");
    let datos = obtenerDatos(tipo);
    const idInput = document.getElementById("id");
    const valorId = idInput ? idInput.value : "";
    let elemento = { favoritos: [] };
    let agregar = false;

    /*Debido a que hemos decidido agrupar editar y crear vamos a diferenciar
    el caso en el que no haya id definido(creacion), obtenemos el ultimo id
    de los datos y le damos el valor siguiente*/
    if (valorId === "") {
        const ultimoId = datos.at(-1)?.id ?? 0;
        elemento.id = ultimoId + 1;
        agregar = true;
    }

    //Validamos
    if (!validarDatos(inputs, tipo)) return;

    inputs.forEach(input => {
        const valor = input.value?.trim() || "";

        if (agregar && input.id === "id") return;

        if (input.id === "id" && !agregar) {
            elemento.id = Number(valor);
        }
        else if (input.id === "capturas") {
            /*Las capturas son un array, de manera que les haremos
            split y trim*/
            elemento.capturas = valor ? valor.split(",").map(c => c.trim()) : [];
        }
        else if (input.id === "favoritos") {
            /*Al igual que capturas hay que tratarlos como array*/
            elemento.favoritos = valor
                ? valor.split(",").map(f => Number(f.trim())).filter(n => !isNaN(n))
                : [];
        }
        else if ((input.id === "fechaActualizacion" || input.id === "fechaCreacion") && !valor) {
            //Ponemos fecha actual en formato YYYY-MM-DD
            elemento[input.id] = new Date().toISOString().slice(0, 10);
        }
        else if (input.type === "number") {
            elemento[input.id] = valor === "" ? null : Number(valor);
        }
        else {
            elemento[input.id] = valor;
        }
    });

    if (agregar) {
        datos.push(elemento);
    } else {
        const indice = datos.findIndex(d => d.id === Number(elemento.id));
        if (indice !== -1) datos[indice] = elemento;
    }

    guardarDatos(tipo, datos);
}

export function borrarDatos(id, tipo) {
    /*Al eliminar no solo borraremos el dato, vamos tambien
    a reorganizar los id superiores al elemento borrado para
    que no haya id faltantes*/
    let datos = obtenerDatos(tipo);
    datos = datos.splice(d => d.id != id);
    datos.forEach(dato => {
        if (dato.id > id) {
            dato.id -= 1;
        }
    });
    guardarDatos(tipo, datos);
    location.reload();
}

export function validarDatos(inputs, tipo) {

    //Asignamos patrones de validacion para cada caso
    let validaciones = {};

    switch (tipo) {
        case "juegos":
            validaciones = {
                titulo: /^.{3,}$/,
                descripcion: /^[\s\S]{10,}$/,
                fechaLanzamiento: /^\d{4}-\d{2}-\d{2}$/,
                urlImagen: /^(https?:\/\/|\.{0,2}\/|\/).+\.(jpg|jpeg|png|gif)$/i,
                urlBanner: /^(https?:\/\/|\.{0,2}\/|\/).+\.(jpg|jpeg|png|gif)$/i,
                icono: /^(https?:\/\/|\.{0,2}\/|\/).+\.(jpg|jpeg|png|gif)$/i,
                capturas: /^((https?:\/\/|\.{0,2}\/|\/)[^,\s]+\.(jpg|jpeg|png|gif)\s*,?\s*)+$/i,
                plataforma: /^.{2,}$/,
                genero: /^.{3,}$/,
                clasificacionEdad: /^(EC|E|E10\+|T|M|AO|RP)$/i,
                puntuacion: /^(10(\.0+)?|[0-9](\.\d+)?)$/,
                idDesarrollador: /^\d+$/
            };
            break;
        case "desarrolladores":
            validaciones = {
                nombre: /^.{3,}$/,
                pais: /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{2,40}$/,
                fechaFundacion: /^\d{4}-\d{2}-\d{2}$/,
                urlWeb: /^(https?:\/\/)([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/.*)?$/,
                descripcion: /^[\s\S]{10,}$/,
                logoUrl: /^(https?:\/\/|\.{0,2}\/|\/).+\.(jpg|jpeg|png|gif)$/i,
                urlBanner: /^(https?:\/\/|\.{0,2}\/|\/).+\.(jpg|jpeg|png|gif)$/i
            };
            break;
        case "usuarios":
            validaciones = {
                nombre: /^.{3,}$/,
                email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                clave: /^.{3,}$/,
                urlAvatar: /^(https?:\/\/|\.{0,2}\/|\/).+\.(jpg|jpeg|png|gif)$/i,
                bio: /^[\s\S]{10,300}$/,
            };
            break;
        case "reviews":
            validaciones = {
                puntuacionReview: /^(10(\.0)?|[0-9](\.[0-9])?)$/,
                tituloReview: /^.{3,30}$/,
                contenido: /^[\s\S]{10,300}$/,
            };
            break;
    }

    /*En caso de no encontrar un patron establecido para algun campo
    simplemente lo saltamos y seguimos, haremos test con todos los 
    encontrados*/
    for (const input of inputs) {
        const regex = validaciones[input.id];
        if (!regex) continue;
        if (!regex.test(input.value.trim())) {
            alert(`El campo ${input.id} no es valido`);
            return false
        }
    }

    return true;
}