document.addEventListener('DOMContentLoaded', function() {
    
    // Inicializar AOS (Animate On Scroll)
    // Esto hará que las tarjetas aparezcan suavemente al bajar
    AOS.init({
        duration: 800, // Duración de la animación en milisegundos
        once: true,    // La animación se reproduce solo una vez
        offset: 80,    // Se activa un poco antes de que el elemento toque el borde de la pantalla
        easing: 'ease-out-cubic' // Curva de aceleración suave
    });

});