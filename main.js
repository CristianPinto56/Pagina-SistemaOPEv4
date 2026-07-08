// ==========================================
// 1. SCROLL SUAVE PARA LOS ENLACES DE NAVEGACIÓN
// ==========================================
// Seleccionamos todos los links que empiezan con "#"
const links = document.querySelectorAll('a[href^="#"]');

links.forEach(link => {
    link.addEventListener('click', function(evento) {
        evento.preventDefault(); // Evitamos el comportamiento de salto instantáneo
        
        // Obtenemos el ID de la sección a la que queremos ir
        const idDestino = this.getAttribute('href');
        const seccionDestino = document.querySelector(idDestino);
        
        if (seccionDestino) {
            // Hacemos que la pantalla se deslice suavemente hacia esa sección
            seccionDestino.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ==========================================
// 2. EFECTO DE APARICIÓN AL HACER SCROLL (Fade-in)
// ==========================================
// Seleccionamos todas las tarjetas con efecto glass
const tarjetas = document.querySelectorAll('.glass');

// Configuramos el "Observador" que vigilará cuándo un elemento entra en la pantalla
const observadorTarjetas = new IntersectionObserver((entradas, observador) => {
    entradas.forEach(entrada => {
        // Si el elemento es visible en la pantalla
        if (entrada.isIntersecting) {
            // Le agregamos estilos para que aparezca suavemente
            entrada.target.style.opacity = '1';
            entrada.target.style.transform = 'translateY(0)';
            
            // Dejamos de observarlo una vez que ya apareció
            observador.unobserve(entrada.target);
        }
    });
}, {
    threshold: 0.1 // Se activa cuando al menos el 10% de la tarjeta es visible
});

// Preparamos las tarjetas ocultándolas un poco antes de empezar a observar
tarjetas.forEach(tarjeta => {
    tarjeta.style.opacity = '0'; // Totalmente transparente
    tarjeta.style.transform = 'translateY(30px)'; // Desplazado un poco hacia abajo
    tarjeta.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out'; // Animación fluida
    
    // Le decimos al observador que comience a vigilar esta tarjeta
    observadorTarjetas.observe(tarjeta);
});