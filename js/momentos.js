/**
 * Animaciones para la sección de Momentos
 */

// Configuramos ScrollReveal para las tarjetas
// Aparecerán una tras otra (intervalo de 150ms)
ScrollReveal().reveal('.memory-card', {
    delay: 200,
    distance: '50px',
    origin: 'bottom',
    duration: 1000,
    interval: 150, // Efecto cascada
    rotate: {
        x: 0,
        y: 20,
        z: 0
    },
    scale: 0.9,
    cleanup: true // Permite que las animaciones se repitan si es necesario
});

// Opcional: Agregar un sonido suave o efecto extra al girar (log)
document.querySelectorAll('.memory-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        // Aquí podrías disparar un efecto visual extra
        console.log("Revelando momento...");
    });
});