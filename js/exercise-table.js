// ============================================================
// exercise-table.js - Componente de Completar Tabla
// ============================================================

const TableExercise = {
    // === RENDERIZAR TABLA ===
    renderizar: function(containerId, tabla, encabezados, respuestas = null, evaluado = false) {
        const container = document.getElementById(containerId);
        if (!container) return;

        let html = `<div class="table-wrapper"><table>`;
        html += `<thead><tr>`;
        encabezados.forEach(h => html += `<th>${h}</th>`);
        html += `</tr></thead><tbody>`;

        tabla.forEach((fila, idx) => {
            html += `<tr>`;
            fila.forEach((celda, colIdx) => {
                const esInput = celda === '?';
                const valorRespuesta = (respuestas && respuestas[idx] && respuestas[idx][colIdx] !== undefined) ? respuestas[idx][colIdx] : '';

                if (esInput && !evaluado) {
                    html += `<td><input type="text" class="table-input" data-fila="${idx}" data-col="${colIdx}" value="${valorRespuesta}" placeholder="..."></td>`;
                } else if (esInput && evaluado) {
                    const correcto = respuestas && respuestas[idx] && respuestas[idx][colIdx] !== undefined;
                    const valorMostrar = respuestas && respuestas[idx] ? respuestas[idx][colIdx] : '';
                    html += `<td class="${correcto ? 'correcto' : 'incorrecto'}">${valorMostrar}</td>`;
                } else {
                    html += `<td>${celda}</td>`;
                }
            });
            html += `</tr>`;
        });

        html += `</tbody></table></div>`;
        container.innerHTML = html;

        // Agregar event listeners
        if (!evaluado) {
            container.querySelectorAll('.table-input').forEach(input => {
                input.addEventListener('input', function() {
                    // Actualizar respuestas
                });
            });
        }
    },

    // === OBTENER RESPUESTAS ===
    obtenerRespuestas: function(containerId) {
        const respuestas = [];
        const inputs = document.querySelectorAll('.table-input');
        inputs.forEach(input => {
            const fila = parseInt(input.dataset.fila);
            const col = parseInt(input.dataset.col);
            if (!respuestas[fila]) respuestas[fila] = [];
            respuestas[fila][col] = input.value.trim();
        });
        return respuestas;
    },

    // === EVALUAR ===
    evaluar: function(respuestas, correctas) {
        let aciertos = 0;
        let total = 0;
        respuestas.forEach((fila, idx) => {
            if (!fila || !correctas[idx]) return;
            fila.forEach((valor, colIdx) => {
                total++;
                if (valor === correctas[idx][colIdx]) aciertos++;
            });
        });
        return { aciertos, total };
    }
};

window.TableExercise = TableExercise;