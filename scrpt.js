document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Funcionalidad del Botón Interactivo
    const magicBtn = document.getElementById('magic-btn');
    const dynamicMessage = document.getElementById('dynamic-message');

    const mensajesTendencias = [
        "✨ Feed Actualizado: Algoritmo adaptado a tu estado de ánimo mediante IA generativa.",
        "🔒 Conexión Segura: Has entrado a un nodo descentralizado cifrado de extremo a extremo.",
        "🌐 Espacio Inmersivo: Tu avatar 3D está listo para interactuar en esta microcomunidad."
    ];

    let contador = 0;

    magicBtn.addEventListener('click', () => {
        // Muestra el contenedor de mensajes
        dynamicMessage.style.display = 'block';
        
        // Va rotando entre los mensajes cada vez que se hace clic
        dynamicMessage.textContent = mensajesTendencias[contador];
        
        // Cambia sutilmente el color de fondo para feedback visual
        dynamicMessage.style.backgroundColor = "rgba(59, 130, 246, 0.15)";
        
        contador = (contador + 1) % mensajesTendencias.length;
    });

    // 2. Efecto de Interacción sutil en las tarjetas
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.boxShadow = "0 10px 30px -10px rgba(59, 130, 246, 0.2)";
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.boxShadow = "none";
        });
    });
});     