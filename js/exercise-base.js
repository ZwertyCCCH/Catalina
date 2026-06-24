// ============================================================
// exercise-base.js - Funciones base para todos los ejercicios
// ============================================================

const EjercicioBase = {
    // === CONFIGURACIÓN GLOBAL ===
    CONFIG: {
        exigencia: 60,  // Porcentaje de exigencia (60%)
        notaMaxima: 7.0,
        notaMinima: 1.0
    },

    // === CÁLCULO DE NOTA CON 60% DE EXIGENCIA ===
    calcularNota: function(puntaje, total) {
        const porcentaje = (puntaje / total) * 100;
        const exigencia = this.CONFIG.exigencia;
        const notaMax = this.CONFIG.notaMaxima;
        const notaMin = this.CONFIG.notaMinima;

        let nota;
        if (porcentaje >= exigencia) {
            // Desde 60% hasta 100% → nota de 4.0 a 7.0
            const rangoExigencia = 100 - exigencia; // 40%
            const rangoNota = notaMax - 4.0; // 3.0
            nota = 4.0 + ((porcentaje - exigencia) / rangoExigencia) * rangoNota;
        } else {
            // Desde 0% hasta 60% → nota de 1.0 a 4.0
            nota = notaMin + (porcentaje / exigencia) * 3.0;
        }
        return Math.round(nota * 100) / 100;
    },

    // === MEZCLAR ARRAY (Fisher-Yates) ===
    mezclarArray: function(array) {
        const mezclado = [...array];
        for (let i = mezclado.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [mezclado[i], mezclado[j]] = [mezclado[j], mezclado[i]];
        }
        return mezclado;
    },

    // === SELECCIONAR ÍTEMS ALEATORIOS ===
    seleccionarItems: function(array, cantidad) {
        const mezclado = this.mezclarArray(array);
        return mezclado.slice(0, cantidad);
    },

    // === GENERAR ID ÚNICO ===
    generarId: function(prefix = 'q') {
        return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
    },

    // === VALIDAR RESPUESTAS ===
    validarRespuesta: function(respuesta, correcta) {
        if (Array.isArray(correcta)) {
            return correcta.includes(respuesta);
        }
        return respuesta === correcta;
    },

    // === OBTENER ESTADO DE APROBACIÓN ===
    estaAprobado: function(nota) {
        return nota >= 4.0;
    },

    // === ESCONDER/MOSTRAR ELEMENTO ===
    toggleElemento: function(elemento, mostrar) {
        elemento.style.display = mostrar ? 'block' : 'none';
    },

    // === MOSTRAR NOTIFICACIÓN ===
    mostrarNotificacion: function(mensaje, tipo = 'info') {
        const colores = {
            success: '#2ecc71',
            error: '#e74c3c',
            info: '#3498db',
            warning: '#f39c12'
        };
        const notificacion = document.createElement('div');
        notificacion.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(26, 26, 46, 0.95);
            color: #fff;
            padding: 14px 24px;
            border-radius: 12px;
            border-left: 5px solid ${colores[tipo] || colores.info};
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.5);
            z-index: 1000;
            font-size: 0.95rem;
            max-width: 400px;
            backdrop-filter: blur(10px);
            transition: transform 0.3s ease, opacity 0.3s ease;
            transform: translateX(120%);
            opacity: 0;
        `;
        notificacion.textContent = mensaje;
        document.body.appendChild(notificacion);

        setTimeout(() => {
            notificacion.style.transform = 'translateX(0)';
            notificacion.style.opacity = '1';
        }, 50);

        setTimeout(() => {
            notificacion.style.transform = 'translateX(120%)';
            notificacion.style.opacity = '0';
            setTimeout(() => notificacion.remove(), 400);
        }, 3000);
    },

    // === NAVEGACIÓN ===
    irAlCurso: function() {
        window.location.href = '../../index.html';
    },

    irAClase: function(numero) {
        window.location.href = `../C${numero}.html`;
    },

    irAEjercicios: function(numero) {
        window.location.href = `E${numero}.html`;
    },

    // === GUARDAR PROGRESO EN LOCALSTORAGE ===
    guardarProgreso: function(clase, puntaje, total, nota) {
        const data = {
            puntaje: puntaje,
            total: total,
            nota: nota,
            fecha: new Date().toISOString()
        };
        localStorage.setItem(`progreso_clase_${clase}`, JSON.stringify(data));
    },

    obtenerProgreso: function(clase) {
        const data = localStorage.getItem(`progreso_clase_${clase}`);
        return data ? JSON.parse(data) : null;
    },

    // === CONTADOR DE INTENTOS ===
    registrarIntento: function(clase) {
        const key = `intentos_clase_${clase}`;
        let intentos = parseInt(localStorage.getItem(key)) || 0;
        intentos++;
        localStorage.setItem(key, intentos.toString());
        return intentos;
    },

    obtenerIntentos: function(clase) {
        return parseInt(localStorage.getItem(`intentos_clase_${clase}`)) || 0;
    }
};

// === EXPORTAR (para usar en otros archivos) ===
// En navegador se usa directamente como variable global
window.EjercicioBase = EjercicioBase;