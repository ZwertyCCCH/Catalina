// ============================================================
// exercise-tf.js - Componente de Verdadero o Falso
// ============================================================

const TrueFalse = {
    // === RENDERIZAR PREGUNTAS ===
    renderizar: function(containerId, items, respuestas = null, evaluado = false) {
        const container = document.getElementById(containerId);
        if (!container) return;

        let html = `<div class="tf-wrapper"><table><thead><tr>
            <th style="width:70%">Afirmación</th>
            <th style="width:30%">V / F</th>
        </tr></thead><tbody>`;

        items.forEach((item, idx) => {
            const valorRespuesta = (respuestas && respuestas[idx]) ? respuestas[idx] : '';
            html += `<tr>`;
            html += `<td><strong>${idx + 1}.</strong> ${item.text}</td>`;
            html += `<td>`;

            if (!evaluado) {
                html += `<select class="tf-select" data-idx="${idx}">`;
                html += `<option value="">Seleccione</option>`;
                html += `<option value="V" ${valorRespuesta === 'V' ? 'selected' : ''}>Verdadero (V)</option>`;
                html += `<option value="F" ${valorRespuesta === 'F' ? 'selected' : ''}>Falso (F)</option>`;
                html += `</select>`;
            } else {
                const isCorrect = valorRespuesta === item.correct;
                html += `<span class="${isCorrect ? 'tf-correct' : 'tf-incorrect'}">${valorRespuesta || 'No respondido'}</span>`;
                if (!isCorrect) {
                    html += `<div style="font-size:0.7rem; color:#f39c12; margin-top:2px;">Correcto: ${item.correct}</div>`;
                }
            }

            html += `</td></tr>`;
        });

        html += `</tbody></table></div>`;
        container.innerHTML = html;

        // Event listeners para selects
        if (!evaluado) {
            container.querySelectorAll('.tf-select').forEach(select => {
                select.addEventListener('change', function() {
                    const idx = parseInt(this.dataset.idx);
                    if (respuestas) respuestas[idx] = this.value;
                });
            });
        }
    },

    // === OBTENER RESPUESTAS ===
    obtenerRespuestas: function(containerId, cantidad) {
        const respuestas = [];
        const selects = document.querySelectorAll(`#${containerId} .tf-select`);
        selects.forEach(select => {
            const idx = parseInt(select.dataset.idx);
            respuestas[idx] = select.value;
        });
        // Asegurar que todas las posiciones tengan valor
        for (let i = 0; i < cantidad; i++) {
            if (respuestas[i] === undefined) respuestas[i] = null;
        }
        return respuestas;
    },

    // === EVALUAR (verificación específica de V/F) ===
    evaluar: function(items, respuestas) {
        let correctas = 0;
        items.forEach((item, idx) => {
            if (respuestas[idx] === item.correct) {
                correctas++;
            }
        });
        return correctas;
    }
};

window.TrueFalse = TrueFalse;