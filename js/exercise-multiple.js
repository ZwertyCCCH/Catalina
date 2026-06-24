// ============================================================
// exercise-multiple.js - Componente de Selección Múltiple
// ============================================================

const MultipleChoice = {
    // === RENDERIZAR PREGUNTAS ===
    renderizar: function(containerId, preguntas, respuestas = null, evaluado = false) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = '';
        preguntas.forEach((q, idx) => {
            const qDiv = document.createElement('div');
            qDiv.className = 'question';
            qDiv.dataset.idx = idx;

            let html = `<p><strong>${idx + 1}.</strong> ${q.text}</p>`;
            html += `<ul class="options">`;

            q.options.forEach((opt) => {
                const letra = opt.charAt(0);
                const checked = (respuestas && respuestas[idx] === letra) ? 'checked' : '';
                const disabled = evaluado ? 'disabled' : '';
                html += `
                    <li>
                        <input type="radio" name="mc_${idx}" value="${letra}" id="mc_${idx}_${letra}" ${checked} ${disabled}>
                        <label for="mc_${idx}_${letra}">${opt}</label>
                    </li>
                `;
            });

            html += `</ul>`;

            if (evaluado && respuestas) {
                const isCorrect = respuestas[idx] === q.correct;
                html += `<div style="font-size:0.8rem; margin-top:0.3rem; color: ${isCorrect ? '#2ecc71' : '#e74c3c'}">
                    ${isCorrect ? '✅ Correcta' : '❌ Incorrecta. Respuesta: ' + q.correct}
                </div>`;
            }

            qDiv.innerHTML = html;
            container.appendChild(qDiv);
        });

        // Agregar event listeners si no está evaluado
        if (!evaluado) {
            container.querySelectorAll('input[type="radio"]').forEach(radio => {
                radio.addEventListener('change', function() {
                    const idx = parseInt(this.name.split('_')[1]);
                    if (respuestas) respuestas[idx] = this.value;
                });
            });
        }
    },

    // === OBTENER RESPUESTAS ===
    obtenerRespuestas: function(containerId, cantidad) {
        const respuestas = [];
        for (let i = 0; i < cantidad; i++) {
            const seleccionado = document.querySelector(`input[name="mc_${i}"]:checked`);
            respuestas.push(seleccionado ? seleccionado.value : null);
        }
        return respuestas;
    },

    // === EVALUAR ===
    evaluar: function(preguntas, respuestas) {
        let correctas = 0;
        preguntas.forEach((q, idx) => {
            if (respuestas[idx] === q.correct) correctas++;
        });
        return correctas;
    }
};

window.MultipleChoice = MultipleChoice;