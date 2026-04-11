

document.addEventListener('DOMContentLoaded', () => {
    
    // Configuramos ScrollReveal para el sobre completo
    // La animación interior (CSS) se disparará después de que el contenedor aparezca
    ScrollReveal().reveal('.envelope-main', {
        delay: 300,
        duration: 1500,
        distance: '0px',
        scale: 0.8, 
        origin: 'center',
        opacity: 0,
        reset: false, 
        cleanup: true 
    });

 
    const textoCarta = document.querySelector('.letter-content');
    if (textoCarta) {
        textoCarta.addEventListener('mouseenter', () => {
            textoCarta.style.transform = 'scale(1.02)';
            textoCarta.style.transition = 'transform 0.3s ease';
        });
        textoCarta.addEventListener('mouseleave', () => {
            textoCarta.style.transform = 'scale(1)';
        });
    }
});