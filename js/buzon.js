/**
 * Lógica para la sección del Buzón
 */

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-buzon');
    const textarea = document.getElementById('mensaje-buzon');

    // Animación de aparición
    ScrollReveal().reveal('.buzon-card', {
        delay: 300,
        duration: 1200,
        distance: '60px',
        origin: 'bottom',
        scale: 0.9,
        reset: false
    });

    // Validación simple antes de enviar
    if (form) {
        form.addEventListener('submit', (e) => {
            if (textarea.value.trim().length < 5) {
                e.preventDefault();
                alert("¡Escribe un poquito más! El corazón quiere leerte. ❤️");
                textarea.style.borderColor = "#d90429";
            } else {
                // El formulario se enviará a save_msg.php
                console.log("Enviando confesión...");
            }
        });
    }

    // Efecto visual al escribir
    textarea.addEventListener('input', () => {
        if (textarea.value.length > 0) {
            textarea.style.borderColor = "#ffb3c1";
        } else {
            textarea.style.borderColor = "#eee";
        }
    });
});