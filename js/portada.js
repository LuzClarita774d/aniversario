/**
 * Lógica del Contador de Tiempo
 * Fecha de aniversario: 8 de Julio de 2025
 */
const fechaAniversario = new Date(2025, 6, 8, 0, 0, 0); // Mes 6 = Julio

function actualizarRelojPortada() {
    const ahora = new Date();
    const diferencia = ahora - fechaAniversario;

    if (diferencia > 0) {
        const msMes = 1000 * 60 * 60 * 24 * 30.44;
        const msDia = 1000 * 60 * 60 * 24;
        const msHora = 1000 * 60 * 60;
        const msMin = 1000 * 60;

        const meses = Math.floor(diferencia / msMes);
        const dias = Math.floor((diferencia % msMes) / msDia);
        const minutos = Math.floor((diferencia % msHora) / msMin);
        const segundos = Math.floor((diferencia % msMin) / 1000);

        // Inyectar valores si los elementos existen
        const domMeses = document.getElementById('months');
        const domDias = document.getElementById('days');
        const domMins = document.getElementById('mins');
        const domSecs = document.getElementById('secs');

        if (domMeses) domMeses.innerText = meses;
        if (domDias) domDias.innerText = dias;
        if (domMins) domMins.innerText = minutos;
        if (domSecs) domSecs.innerText = segundos;
    }
}

// Iniciar contador
setInterval(actualizarRelojPortada, 1000);
actualizarRelojPortada();

// Animación de entrada para los elementos de la portada
ScrollReveal().reveal('.pic-cell', { 
    interval: 100, 
    scale: 0.5, 
    duration: 1000,
    origin: 'top' 
});

ScrollReveal().reveal('.portada-info', { 
    delay: 800, 
    duration: 1500, 
    distance: '30px', 
    origin: 'bottom' 
});