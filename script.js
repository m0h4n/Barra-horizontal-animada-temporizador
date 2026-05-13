/* 
========================================
DURACIÓN TOTAL
========================================

Tiempo total del temporizador
expresado en segundos.
*/

const duracion = 60;

/* 
Variable mutable que irá disminuyendo
con el paso del tiempo.
*/

let tiempoRestante = duracion;

/* 
========================================
CONECTAR HTML Y JAVASCRIPT
========================================

Capturamos los elementos del documento
para poder modificarlos dinámicamente.
*/

const relleno = document.getElementById("relleno");

const contador = document.getElementById("contador");

/* 
========================================
BUCLE TEMPORAL PRINCIPAL
========================================

setInterval ejecuta repetidamente
una función cada cierto tiempo.

Aquí:
cada 1000 ms = 1 segundo.
*/

const intervalo = setInterval(() => {

    /* 
    ========================================
    DISMINUIR EL TIEMPO
    ========================================
    */

    tiempoRestante--;

    /* 
    ========================================
    ACTUALIZAR EL RELOJ VISUAL
    ========================================
    */

    contador.textContent = tiempoRestante;

    /* 
    ========================================
    CALCULAR EL PROGRESO
    ========================================

    Convertimos el tiempo transcurrido
    en porcentaje.

    Ejemplo:

    mitad del tiempo = 50%
    */

    const progreso =
        ((duracion - tiempoRestante) / duracion) * 100;

    /* 
    ========================================
    ACTUALIZAR ANCHO DE LA BARRA
    ========================================
    */

    relleno.style.width = progreso + "%";

    /* 
    ========================================
    FINALIZACIÓN DEL TEMPORIZADOR
    ========================================
    */

    if(tiempoRestante === 0){

        /* detener el intervalo */
        clearInterval(intervalo);

        /* 
        redirección automática

        aquí podrían abrir:

        - otra escena
        - otro HTML
        - una visualización
        - una obra
        - una fase narrativa
        */

        window.location.href = "https://www.google.com";
        // o la página que quieras abrir al finalizar el temporizador
    }

}, 1000);