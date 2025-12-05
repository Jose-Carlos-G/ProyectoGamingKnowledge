import { cargaInicial, obtenerDatos } from "../servicios/manejoDatos.js";
import { montajeInicialElementos, montarCardJuego } from "../servicios/montajeElementos.js"
import { comprobarActividad } from "../servicios/autentificacion.js"

document.addEventListener("DOMContentLoaded", () => {

        cargaInicial();
        montajeInicialElementos();
        comprobarActividad();
        const juegos = obtenerDatos("juegos");
        const contenedorCarrusel = document.getElementById("contenidoCarrusel");
        let juegosAAA = [];
        let juegosRetro = []

        juegos.forEach((juego) => {
                if (juego.tipo !== "Retro") {
                        juegosAAA.push(juego);
                }
                else {
                        juegosRetro.push(juego);
                }
        });

        juegosAAA = aleatorizarLista(juegosAAA);
        const destacados = juegosAAA.slice(0, 15);
        destacados.forEach(destacado => {
                montarCardJuego(destacado, contenedorCarrusel, false, true);
        });

        const tarjetas = document.querySelectorAll(".tarjetaVertical3D");

        let centro = 0;

        tarjetas.forEach((tarjeta, indice) => {
                tarjeta.addEventListener('click', () => {
                        centro = indice;
                        actualizarCarrusel(tarjetas, centro);
                });
        });

        actualizarCarrusel(tarjetas, centro);

        setInterval(() => {
                centro = (centro + 1) % tarjetas.length;
                actualizarCarrusel(tarjetas, centro);
        }, 4000);

        juegosRetro = aleatorizarLista(juegosRetro);

        const contenedorGrid = document.getElementById("itemsSpotlight");
        juegosRetro.slice(0, 4).forEach(juegoRetro => {
                montarCardJuego(juegoRetro, contenedorGrid, true, true);
        });

});

function aleatorizarLista(lista) {
        /*Para añadir algo de dinamismo establecemos que los destacados
        sean aleatorios en cada recarga de la pagina, vamos a reordenar
        el array de cada tipo de juego*/
        for (let i = lista.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [lista[i], lista[j]] = [lista[j], lista[i]];
        }

        return lista;
}

function actualizarCarrusel(tarjetas, centro) {
        /*Para el carrusel circular definimos un centro en lugar de un punto
        inicial como en los simples, habra una card central y establecemos
        cuantas habra a cada lado*/
        const total = tarjetas.length;
        const maxVisible = 3;

        tarjetas.forEach((tarjeta, indice) => {
                /*Calcularemos el offset de cada card, dicho offset nos establecera
                la transformacion de la card*/
                let offset = indice - centro;

                if (offset < -Math.floor(total / 2)) offset += total;
                if (offset > Math.floor(total / 2)) offset -= total;

                /*Desplazaremos la card en el eje X, pero tambien la elevaremos 
                un poco en el Y*/
                const absOffset = Math.abs(offset);
                const translateX = offset * (300 * 0.9);
                const translateY = Math.max(0, (maxVisible - absOffset) * 20);

                /*Ajustamos la escala segun offset y tambien rotamos la card
                en el eje Y para simular el efecto circular*/
                let scale;
                if (absOffset === 0) scale = 1.1;
                else if (absOffset === 1) scale = 1.05;
                else if (absOffset === 2) scale = 1;
                else scale = 0.9;

                const rotateY = offset * 25;

                tarjeta.style.transform = `
                                rotateY(${rotateY}deg)
                                translateX(${translateX}px)
                                translateY(${translateY}px)
                                scale(${scale})
                                `;

                /*Controlamos la visibilidad segun la distancia al centro,
                nos aseguramos de ajustar el z-index para que las tarjetas
                mas cercanas al centro esten arriba y le desactivamos los
                eventos pointer a las card no visibles*/
                tarjeta.style.opacity = absOffset > maxVisible ? 0 : 1;
                tarjeta.style.zIndex = total - absOffset;
                tarjeta.style.pointerEvents = absOffset > maxVisible ? 'none' : 'auto';
        });
}