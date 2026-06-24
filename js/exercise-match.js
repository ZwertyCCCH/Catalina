// ============================================================
// exercise-match.js - Componente de Relación de Columnas
// ============================================================

const MatchExercise = {
    // === RENDERIZAR ===
    renderizar: function(containerId, items, opciones, respuestas = null, evaluado = false) {
        const container = document.getElementById(containerId);
        if (!container) return;

        let html = `<div class="match-wrapper"><table><thead><tr>
            <th style="width:60%">Descripción</th>
            <th style="width:40%">Término</th>
        </tr></thead><tbody>`;

        items.forEach((item, idx) => {
            const valorRespuesta = (respuestas && respuestas[idx]) ? respuestas[idx] : '';
            html += `<tr>`;
            html += `<td><strong>${idx + 1}.</strong> ${item.description}</td>`;
            html += `<td>`;

            if (!evaluado) {
                html += `<select class="match-select" data-idx="${idx}">`;
                html += `<option value="">Seleccione...</option>`;
                const opcionesOrdenadas = [...opciones].sort();
                opcionesOrdenadas.forEach(opt => {
                    const selected = (valorRespuesta === opt) ? 'selected' : '';
                    html += `<option value="${opt}" ${selected}>${opt}</option>`;
                });
                html += `</select>`;
            } else {
                const isCorrect = valorRespuesta === item.correct;
                html += `<span class="${isCorrect ? 'match-correct' : 'match-incorrect'}">${valorRespuesta || 'No respondido'}</span>`;
                if (!isCorrect) {
                    html += `<div style="font-size:0.7rem; color:#f39c12;">Correcto: ${item.correct}</div>`;
                }
            }

            html += `</td></tr>`;
        });

        html += `</tbody></table></div>`;
        container.innerHTML = html;

        // Event listeners
        if (!evaluado) {
            container.querySelectorAll('.match-select').forEach(select => {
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
        const selects = document.querySelectorAll('.match-select');
        selects.forEach(select => {
            const idx = parseInt(select.dataset.idx);
            respuestas[idx] = select.value;
        });
        return respuestas;
    },

    // === EVALUAR ===
    evaluar: function(items, respuestas) {
        let correctas = 0;
        items.forEach((item, idx) => {
            if (respuestas[idx] === item.correct) correctas++;
        });
        return correctas;
    }
};

window.MatchExercise = MatchExercise;