// ============================================================
// slide-script.js - Funcionalidad compartida para todas las clases
// ============================================================

(function() {
    'use strict';

    // === CONFIGURACIÓN ===
    const CONFIG = {
        // Rutas de navegación (se pueden sobrescribir desde cada clase)
        cursoUrl: '../index.html',
        ejerciciosUrl: '#',
        // Clase actual (se sobrescribe desde cada archivo)
        claseNombre: 'Clase',
        claseNumero: 0
    };

    // === INICIALIZACIÓN ===
    function init() {
        const slidesContainer = document.getElementById('slidesContainer');
        const slides = document.querySelectorAll('.slide');
        const totalSlides = slides.length;
        let currentIndex = 0;
        const slideCounterSpan = document.getElementById('slideCounter');

        // Si no hay slides, no hacer nada
        if (totalSlides === 0) return;

        // === FUNCIONES DE NAVEGACIÓN ===
        function updateSlidePosition() {
            slidesContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
            if (slideCounterSpan) {
                slideCounterSpan.textContent = `Slide ${currentIndex + 1} / ${totalSlides}`;
            }
            // Actualizar clase activa en botones si existe
            updateActiveButtons();
        }

        function goToSlide(index) {
            if (index >= 0 && index < totalSlides) {
                currentIndex = index;
                updateSlidePosition();
            }
        }

        function nextSlide() {
            if (currentIndex < totalSlides - 1) {
                currentIndex++;
                updateSlidePosition();
            }
        }

        function prevSlide() {
            if (currentIndex > 0) {
                currentIndex--;
                updateSlidePosition();
            }
        }

        // === BOTONES DE NAVEGACIÓN ===
        const prevBtn = document.getElementById('prevSlide');
        const nextBtn = document.getElementById('nextSlide');

        if (prevBtn) prevBtn.addEventListener('click', prevSlide);
        if (nextBtn) nextBtn.addEventListener('click', nextSlide);

        // === TECLADO ===
        document.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
                e.preventDefault();
                nextSlide();
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                e.preventDefault();
                prevSlide();
            } else if (e.key === 'Home') {
                e.preventDefault();
                goToSlide(0);
            } else if (e.key === 'End') {
                e.preventDefault();
                goToSlide(totalSlides - 1);
            }
        });

        // === TOUCH / SWIPE ===
        let touchStartX = 0;
        let touchStartY = 0;
        let isSwiping = false;

        const wrapper = document.querySelector('.slides-wrapper');
        if (wrapper) {
            wrapper.addEventListener('touchstart', function(e) {
                touchStartX = e.changedTouches[0].screenX;
                touchStartY = e.changedTouches[0].screenY;
                isSwiping = true;
            }, { passive: true });

            wrapper.addEventListener('touchmove', function(e) {
                if (!isSwiping) return;
                // Prevenir scroll vertical durante el swipe horizontal
                const deltaX = e.changedTouches[0].screenX - touchStartX;
                const deltaY = e.changedTouches[0].screenY - touchStartY;
                if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 30) {
                    e.preventDefault();
                }
            }, { passive: false });

            wrapper.addEventListener('touchend', function(e) {
                if (!isSwiping) return;
                isSwiping = false;
                const deltaX = e.changedTouches[0].screenX - touchStartX;
                const deltaY = e.changedTouches[0].screenY - touchStartY;
                
                // Si el movimiento horizontal es mayor que el vertical
                if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
                    if (deltaX < 0) {
                        nextSlide();
                    } else {
                        prevSlide();
                    }
                }
            }, { passive: true });
        }

        // === BOTONES DEL FOOTER ===
        const goToCourseBtn = document.getElementById('goToCourseBtn');
        const goToExercisesBtn = document.getElementById('goToExercisesBtn');

        if (goToCourseBtn) {
            goToCourseBtn.addEventListener('click', function() {
                window.location.href = CONFIG.cursoUrl;
            });
        }

        if (goToExercisesBtn) {
            goToExercisesBtn.addEventListener('click', function() {
                if (CONFIG.ejerciciosUrl && CONFIG.ejerciciosUrl !== '#') {
                    window.location.href = CONFIG.ejerciciosUrl;
                } else {
                    mostrarNotificacion('⚠️ Los ejercicios para esta clase aún no están disponibles.');
                }
            });
        }

        // === ACTUALIZAR BOTONES ACTIVOS ===
        function updateActiveButtons() {
            // Esta función puede ser extendida en cada clase
            // para resaltar el slide actual
        }

        // === MOSTRAR NOTIFICACIÓN ===
        function mostrarNotificacion(mensaje) {
            const notificacion = document.createElement('div');
            notificacion.style.cssText = `
                position: fixed;
                bottom: 90px;
                left: 50%;
                transform: translateX(-50%);
                background: rgba(0, 0, 0, 0.9);
                color: #f39c12;
                padding: 12px 28px;
                border-radius: 12px;
                font-size: 0.95rem;
                font-weight: 500;
                box-shadow: 0 8px 30px rgba(0, 0, 0, 0.6);
                z-index: 1000;
                backdrop-filter: blur(12px);
                border: 1px solid rgba(243, 156, 18, 0.15);
                transition: opacity 0.3s ease;
                opacity: 0;
                text-align: center;
                max-width: 90%;
            `;
            notificacion.textContent = mensaje;
            document.body.appendChild(notificacion);
            
            setTimeout(() => {
                notificacion.style.opacity = '1';
            }, 50);
            
            setTimeout(() => {
                notificacion.style.opacity = '0';
                setTimeout(() => {
                    notificacion.remove();
                }, 400);
            }, 3000);
        }

        // === FUNCIÓN PÚBLICA PARA NAVEGAR ===
        window.goToSlide = goToSlide;
        window.nextSlide = nextSlide;
        window.prevSlide = prevSlide;
        window.mostrarNotificacion = mostrarNotificacion;

        // === ACTUALIZAR POSICIÓN INICIAL ===
        updateSlidePosition();

        // === MOSTRAR INFORMACIÓN EN CONSOLA ===
        console.log(`%c📚 Clase ${CONFIG.claseNumero}: ${CONFIG.claseNombre}`, 'font-size: 16px; font-weight: bold; color: #f39c12;');
        console.log(`%c📄 ${totalSlides} slides disponibles`, 'font-size: 12px; color: #8aa0c0;');
        console.log('%c💡 Usa las flechas ← → para navegar', 'font-size: 12px; color: #6a8aaa;');

        // === EXPONER CONFIGURACIÓN ===
        window.CLASE_CONFIG = CONFIG;
    }

    // === SOBRESCRIBIR CONFIGURACIÓN DESDE LA CLASE ===
    // Cada archivo de clase debe definir window.CLASE_CONFIG antes de cargar slide-script.js
    // Ejemplo:
    // window.CLASE_CONFIG = {
    //     cursoUrl: 'index.html',
    //     ejerciciosUrl: 'E1.html',
    //     claseNombre: 'Modelos Atómicos',
    //     claseNumero: 1
    // };

    // === INICIAR CUANDO EL DOM ESTÉ LISTO ===
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            // Si hay una configuración definida, fusionarla
            if (window.CLASE_CONFIG) {
                Object.assign(CONFIG, window.CLASE_CONFIG);
            }
            init();
        });
    } else {
        if (window.CLASE_CONFIG) {
            Object.assign(CONFIG, window.CLASE_CONFIG);
        }
        init();
    }

})();