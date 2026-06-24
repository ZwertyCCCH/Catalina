// ============================================================
// script.js - Funcionalidad para el index.html
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
    // === 1. Efecto de entrada de las tarjetas ===
    const cards = document.querySelectorAll('.clase-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 80);
            }
        });
    }, {
        threshold: 0.15
    });

    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });

    // === 2. Contador de progreso (clases y ejercicios) ===
    const totalClases = document.querySelectorAll('.clase-card').length;
    const botonesTeoria = document.querySelectorAll('.btn-teoria');
    const botonesEjercicios = document.querySelectorAll('.btn-ejercicios');

    // Contar cuántas clases se han completado (simulado)
    // En una aplicación real, esto podría guardarse en localStorage
    const clasesCompletadas = JSON.parse(localStorage.getItem('clasesCompletadas')) || [];
    const ejerciciosCompletados = JSON.parse(localStorage.getItem('ejerciciosCompletados')) || [];

    // === 3. Actualizar contador de progreso en el header ===
    function actualizarProgreso() {
        const progresoTeoria = Math.round((clasesCompletadas.length / totalClases) * 100);
        const progresoEjercicios = Math.round((ejerciciosCompletados.length / totalClases) * 100);

        // Agregar barra de progreso al header si no existe
        let progresoContainer = document.querySelector('.progreso-container');
        if (!progresoContainer) {
            progresoContainer = document.createElement('div');
            progresoContainer.className = 'progreso-container';
            progresoContainer.style.cssText = `
                margin-top: 20px;
                padding: 16px 24px;
                background: rgba(255,255,255,0.06);
                border-radius: 12px;
                border: 1px solid rgba(255,255,255,0.08);
                max-width: 600px;
                margin-left: auto;
                margin-right: auto;
            `;
            
            progresoContainer.innerHTML = `
                <div style="display: flex; justify-content: space-between; gap: 20px; flex-wrap: wrap;">
                    <div style="flex: 1; min-width: 120px;">
                        <div style="display: flex; justify-content: space-between; font-size: 0.8em; color: #b0c4de; margin-bottom: 4px;">
                            <span>📖 Teoría</span>
                            <span id="progreso-teoria-texto">0%</span>
                        </div>
                        <div style="width: 100%; height: 6px; background: rgba(255,255,255,0.1); border-radius: 4px; overflow: hidden;">
                            <div id="barra-teoria" style="width: 0%; height: 100%; background: linear-gradient(90deg, #3498db, #2980b9); border-radius: 4px; transition: width 0.5s ease;"></div>
                        </div>
                    </div>
                    <div style="flex: 1; min-width: 120px;">
                        <div style="display: flex; justify-content: space-between; font-size: 0.8em; color: #b0c4de; margin-bottom: 4px;">
                            <span>✏️ Ejercicios</span>
                            <span id="progreso-ejercicios-texto">0%</span>
                        </div>
                        <div style="width: 100%; height: 6px; background: rgba(255,255,255,0.1); border-radius: 4px; overflow: hidden;">
                            <div id="barra-ejercicios" style="width: 0%; height: 100%; background: linear-gradient(90deg, #2ecc71, #27ae60); border-radius: 4px; transition: width 0.5s ease;"></div>
                        </div>
                    </div>
                </div>
            `;
            
            const header = document.querySelector('header');
            header.appendChild(progresoContainer);
        }

        // Actualizar barras
        document.getElementById('barra-teoria').style.width = progresoTeoria + '%';
        document.getElementById('barra-ejercicios').style.width = progresoEjercicios + '%';
        document.getElementById('progreso-teoria-texto').textContent = progresoTeoria + '%';
        document.getElementById('progreso-ejercicios-texto').textContent = progresoEjercicios + '%';
    }

    actualizarProgreso();

    // === 4. Guardar progreso al hacer clic en los botones ===
    // (Simulación - en una aplicación real se marcaría al completar)
    botonesTeoria.forEach((btn, index) => {
        btn.addEventListener('click', function(e) {
            // Marcar como completada la clase (simulado)
            const claseId = index + 1;
            if (!clasesCompletadas.includes(claseId)) {
                clasesCompletadas.push(claseId);
                localStorage.setItem('clasesCompletadas', JSON.stringify(clasesCompletadas));
                actualizarProgreso();
            }
        });
    });

    botonesEjercicios.forEach((btn, index) => {
        btn.addEventListener('click', function(e) {
            const claseId = index + 1;
            if (!ejerciciosCompletados.includes(claseId)) {
                ejerciciosCompletados.push(claseId);
                localStorage.setItem('ejerciciosCompletados', JSON.stringify(ejerciciosCompletados));
                actualizarProgreso();
            }
        });
    });

    // === 5. Botón para resetear progreso (opcional - para depuración) ===
    // Se puede activar presionando "R" tres veces
    let resetCount = 0;
    let resetTimer = null;
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'r' || e.key === 'R') {
            resetCount++;
            clearTimeout(resetTimer);
            resetTimer = setTimeout(() => { resetCount = 0; }, 2000);
            
            if (resetCount >= 3) {
                localStorage.removeItem('clasesCompletadas');
                localStorage.removeItem('ejerciciosCompletados');
                clasesCompletadas.length = 0;
                ejerciciosCompletados.length = 0;
                actualizarProgreso();
                resetCount = 0;
                
                // Mostrar notificación
                mostrarNotificacion('✅ Progreso reiniciado correctamente');
            }
        }
    });

    // === 6. Función para mostrar notificaciones ===
    function mostrarNotificacion(mensaje) {
        const notificacion = document.createElement('div');
        notificacion.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(0, 0, 0, 0.85);
            color: #fff;
            padding: 14px 28px;
            border-radius: 12px;
            font-size: 0.95em;
            font-weight: 500;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.5);
            z-index: 1000;
            backdrop-filter: blur(8px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            transition: opacity 0.3s ease;
            opacity: 0;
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
            }, 300);
        }, 2500);
    }

    // === 7. Contador de clases totales en el footer ===
    const footer = document.querySelector('footer');
    const contadorClases = document.createElement('p');
    contadorClases.style.cssText = `
        font-size: 0.8em;
        color: #4a6a8a;
        margin-top: 6px;
    `;
    contadorClases.textContent = `📚 ${totalClases} clases disponibles | 14 unidades de estudio`;
    footer.appendChild(contadorClases);

    // === 8. Efecto de bienvenida ===
    console.log('%c📚 Preparación para el Examen de Química General', 'font-size: 18px; font-weight: bold; color: #f39c12;');
    console.log('%c¡Mucho éxito en tu estudio! 💪', 'font-size: 14px; color: #b0c4de;');
});