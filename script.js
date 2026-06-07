document.addEventListener('DOMContentLoaded', () => {
    //GESTIÓN DEL FORMULARIO DE CONTACTO
    const formulario = document.querySelector('.contacto-form form');
    
    if (formulario) {
        formulario.addEventListener('submit', (e) => {
            e.preventDefault(); // Evita que la página se recargue

            // Obtener los valores de los campos
            const nombre = document.getElementById('nombre').value.trim();
            const correo = document.getElementById('correo').value.trim();
            const mensaje = document.getElementById('mensaje').value.trim();
            const botonEnviar = formulario.querySelector('button[type="submit"]');

            // Validación básica de respaldo
            if (nombre === '' || correo === '' || mensaje === '') {
                alert('Por favor, completa todos los campos obligatorios.');
                return;
            }

            // Simulación visual de envío profesional
            const contenidoOriginalBoton = botonEnviar.innerHTML;
            botonEnviar.disabled = true;
            botonEnviar.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Enviando...';

            // Simulamos una espera de servidor de 1.5 segundos
            setTimeout(() => {
                // Mensaje de éxito limpio
                alert(`¡Gracias por escribir, ${nombre}! Tu mensaje ha sido enviado con éxito. Simone se pondrá en contacto contigo pronto.`);
                
                // Restablecer el formulario y el botón
                formulario.reset();
                botonEnviar.disabled = false;
                botonEnviar.innerHTML = contenidoOriginalBoton;
            }, 1500);
        });
    }

    //RESALTAR MENÚ 
    const secciones = document.querySelectorAll('section');
    const enlacesMenu = document.querySelectorAll('.menu a');

    const marcarEnlaceActivo = () => {
        let seccionActualId = '';
        
        secciones.forEach(seccion => {
            const seccionTop = seccion.offsetTop;
            if (window.scrollY >= (seccionTop - 150)) {
                seccionActualId = seccion.getAttribute('id');
            }
        });

        enlacesMenu.forEach(enlace => {
            enlace.classList.remove('activo');
            if (enlace.getAttribute('href') === `#${seccionActualId}`) {
                enlace.classList.add('activo');
            }
        });
    };
    window.addEventListener('scroll', marcarEnlaceActivo);
});