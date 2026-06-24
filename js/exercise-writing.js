// ============================================================
// exercise-writing.js - Componente de Escribir Nombres
// ============================================================

const WritingExercise = {
    // === RENDERIZAR ===
    renderizar: function(containerId, items, respuestas = null, evaluado = false) {
        const container = document.getElementById(containerId);
        if (!container) return;

        let html = `<div class="writing-wrapper">`;

        items.forEach((item, idx) => {
            const valorRespuesta = (respuestas && respuestas[idx]) ? respuestas[idx] : '';
            const isCorrect = evaluado && respuestas && valorRespuesta === item.correct;

            html += `<div class="writing-item">`;
            html += `<p><strong>${idx + 1}.</strong> ${item.prompt}</p>`;

            if (!evaluado) {
                html += `<input type="text" class="writing-input" data-idx="${idx}" value="${valorRespuesta}" placeholder="Escribe tu respuesta...">`;
            } else {
                html += `<div class="${isCorrect ? 'writing-correct' : 'writing-incorrect'}">
                    <strong>Tu respuesta:</strong> ${valorRespuesta || 'No respondido'}
                    ${!isCorrect ? `<div style="font-size:0.8rem; color:#f39c12;">Correcto: ${item.correct}</div>` : ''}
                    <span style="font-size:0.8rem; margin-left:10px;">${isCorrect ? '✅' : '❌'}</span>
                </div>`;
            }

            html += `</div>`;
        });

        html += `</div>`;
        container.innerHTML = html;

        // Event listeners
        if (!evaluado) {
            container.querySelectorAll('.writing-input').forEach(input => {
                input.addEventListener('input', function() {
                    const idx = parseInt(this.dataset.idx);
                    if (respuestas) respuestas[idx] = this.value.trim();
                });
            });
        }
    },

    // === OBTENER RESPUESTAS ===
    obtenerRespuestas: function(containerId, cantidad) {
        const respuestas = [];
        const inputs = document.querySelectorAll('.writing-input');
        inputs.forEach(input => {
            const idx = parseInt(input.dataset.idx);
            respuestas[idx] = input.value.trim();
        });
        return respuestas;
    },

    // === EVALUAR (con tolerancia para mayúsculas/minúsculas) ===
    evaluar: function(items, respuestas, caseSensitive = false) {
        let correctas = 0;
        items.forEach((item, idx) => {
            const respuesta = respuestas[idx] || '';
            const correcto = item.correct;
            if (caseSensitive) {
                if (respuesta === correcto) correctas++;
            } else {
                if (respuesta.toLowerCase() === correcto.toLowerCase()) correctas++;
            }
        });
        return correctas;
    }
};

window.WritingExercise = WritingExercise;