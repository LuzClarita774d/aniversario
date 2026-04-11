/**
 * Lógica para las 100 Razones de Amor
 */

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('reasons-cloud');
    
    // Puedes llenar este array con tus 100 razones reales
    const frasesPersonalizadas = [
        "Por cómo me miras",
        "Por tu paciencia infinita",
        "Por hacerme reír siempre",
        "Por tus abrazos que curan todo",
        "Por elegirme cada día"
        // ... añade cuantas quieras, el resto usará una frase genérica
    ];

    if (container) {
        for (let i = 1; i <= 100; i++) {
            const bubble = document.createElement('div');
            bubble.className = 'reason-item';
            bubble.innerText = i;

            // Al hacer clic, muestra el mensaje
            bubble.onclick = () => {
                bubble.classList.add('clicked');
                
                // Si tienes una frase en el array la usa, si no, usa una por defecto
                const mensaje = frasesPersonalizadas[i-1] || "Por ser la persona más increíble que conozco.";
                
                alert(`Razón #${i}: ${mensaje} ❤️`);
            };

            container.appendChild(bubble);
        }
    }

    // Animación de entrada con ScrollReveal
    ScrollReveal().reveal('.reason-item', {
        interval: 20, // Aparecen en cascada rápida
        scale: 0.5,
        duration: 800,
        origin: 'center',
        distance: '0px'
    });
});