// ============================================================
// E3-config.js - Configuración para Ejercicios Clase 3
// Configuración Electrónica y Números Cuánticos
// ============================================================

const E3Config = {
    claseNumero: 3,
    claseNombre: 'Configuración Electrónica y Números Cuánticos',

    // === CONFIGURACIÓN DE SECCIONES ===
    secciones: {
        multipleChoice: { 
            cantidad: 7, 
            titulo: "📌 I. Selección Múltiple",
            descripcion: "Selecciona la opción correcta para cada pregunta."
        },
        table: { 
            cantidad: 16, 
            titulo: "📊 II. Completar Tabla de Números Cuánticos",
            descripcion: "Completa los números cuánticos (n, l, ml, ms) del último electrón para cada elemento/ion."
        },
        trueFalse: { 
            cantidad: 7, 
            titulo: "⚖️ III. Verdadero o Falso",
            descripcion: "Determina si la configuración electrónica mostrada es correcta para el elemento indicado."
        }
    },

    // ===== POOL DE PREGUNTAS =====

    // --- 25 preguntas de Selección Múltiple ---
    multipleChoice: [
        // Orbitales
        { 
            text: "¿Cuántos orbitales tiene el subnivel 'p' en un nivel de energía?", 
            options: [
                "a. 1 orbital",
                "b. 3 orbitales",
                "c. 5 orbitales",
                "d. 7 orbitales"
            ], 
            correct: "b" 
        },
        { 
            text: "¿Cuántos electrones puede albergar como máximo un orbital?", 
            options: [
                "a. 1 electrón",
                "b. 2 electrones",
                "c. 6 electrones",
                "d. 10 electrones"
            ], 
            correct: "b" 
        },
        { 
            text: "¿Cuántos electrones puede albergar como máximo el subnivel 'd'?", 
            options: [
                "a. 2 electrones",
                "b. 6 electrones",
                "c. 10 electrones",
                "d. 14 electrones"
            ], 
            correct: "c" 
        },
        { 
            text: "¿Qué forma tiene un orbital 's'?", 
            options: [
                "a. Esférica",
                "b. En forma de lóbulo",
                "c. En forma de roseta",
                "d. En forma de anillo"
            ], 
            correct: "a" 
        },
        { 
            text: "¿Qué forma tienen los orbitales 'p'?", 
            options: [
                "a. Esférica",
                "b. En forma de lóbulo (orientados en ejes x, y, z)",
                "c. En forma de roseta",
                "d. En forma de anillo"
            ], 
            correct: "b" 
        },
        { 
            text: "¿Cuántos orbitales tiene el subnivel 'd'?", 
            options: [
                "a. 1 orbital",
                "b. 3 orbitales",
                "c. 5 orbitales",
                "d. 7 orbitales"
            ], 
            correct: "c" 
        },
        { 
            text: "¿Cuántos electrones puede albergar como máximo el subnivel 'f'?", 
            options: [
                "a. 2 electrones",
                "b. 6 electrones",
                "c. 10 electrones",
                "d. 14 electrones"
            ], 
            correct: "d" 
        },

        // Configuración electrónica
        { 
            text: "La configuración electrónica del sodio (Z=11) es:", 
            options: [
                "a. 1s² 2s² 2p⁶ 3s¹",
                "b. 1s² 2s² 2p⁶ 3s²",
                "c. 1s² 2s² 2p⁵ 3s²",
                "d. 1s² 2s² 2p⁶ 3p¹"
            ], 
            correct: "a" 
        },
        { 
            text: "La configuración electrónica del carbono (Z=6) es:", 
            options: [
                "a. 1s² 2s² 2p¹",
                "b. 1s² 2s² 2p²",
                "c. 1s² 2s² 2p³",
                "d. 1s² 2s¹ 2p³"
            ], 
            correct: "b" 
        },
        { 
            text: "La configuración electrónica del neón (Z=10) es:", 
            options: [
                "a. 1s² 2s² 2p⁵",
                "b. 1s² 2s² 2p⁶",
                "c. 1s² 2s² 2p⁷",
                "d. 1s² 2s² 3s²"
            ], 
            correct: "b" 
        },
        { 
            text: "¿Cuántos electrones de valencia tiene el carbono (Z=6)?", 
            options: [
                "a. 2",
                "b. 4",
                "c. 6",
                "d. 8"
            ], 
            correct: "b" 
        },
        { 
            text: "¿Cuántos electrones de valencia tiene el sodio (Z=11)?", 
            options: [
                "a. 1",
                "b. 2",
                "c. 7",
                "d. 8"
            ], 
            correct: "a" 
        },
        { 
            text: "¿Cuál es el orden correcto de llenado de orbitales según el diagrama de energía?", 
            options: [
                "a. 1s → 2s → 2p → 3s → 3p → 4s → 3d",
                "b. 1s → 2s → 2p → 3s → 3p → 3d → 4s",
                "c. 1s → 2s → 2p → 3s → 3d → 3p → 4s",
                "d. 1s → 2s → 3s → 2p → 3p → 4s → 3d"
            ], 
            correct: "a" 
        },

        // Números cuánticos
        { 
            text: "El número cuántico principal (n) puede tomar valores:", 
            options: [
                "a. 0, 1, 2, 3...",
                "b. 1, 2, 3, 4...",
                "c. -1, 0, 1, 2...",
                "d. 0, 2, 4, 6..."
            ], 
            correct: "b" 
        },
        { 
            text: "El número cuántico angular (l) puede tomar valores:", 
            options: [
                "a. 0, 1, 2, 3... n",
                "b. 0, 1, 2, 3... (n-1)",
                "c. -1, 0, 1, 2... n",
                "d. 1, 2, 3, 4... n"
            ], 
            correct: "b" 
        },
        { 
            text: "¿Qué número cuántico describe la orientación del orbital en el espacio?", 
            options: [
                "a. n (principal)",
                "b. l (angular)",
                "c. ml (magnético)",
                "d. ms (espín)"
            ], 
            correct: "c" 
        },
        { 
            text: "¿Qué número cuántico describe el sentido de giro del electrón?", 
            options: [
                "a. n (principal)",
                "b. l (angular)",
                "c. ml (magnético)",
                "d. ms (espín)"
            ], 
            correct: "d" 
        },
        { 
            text: "Para l = 1 (orbital p), los valores posibles de ml son:", 
            options: [
                "a. 0",
                "b. -1, 0, 1",
                "c. -2, -1, 0, 1, 2",
                "d. -3, -2, -1, 0, 1, 2, 3"
            ], 
            correct: "b" 
        },
        { 
            text: "Para l = 2 (orbital d), los valores posibles de ml son:", 
            options: [
                "a. 0",
                "b. -1, 0, 1",
                "c. -2, -1, 0, 1, 2",
                "d. -3, -2, -1, 0, 1, 2, 3"
            ], 
            correct: "c" 
        },
        { 
            text: "Los valores posibles para el número cuántico de espín (ms) son:", 
            options: [
                "a. 0 y 1",
                "b. +1 y -1",
                "c. +1/2 y -1/2",
                "d. 0 y -1"
            ], 
            correct: "c" 
        },
        { 
            text: "Si n = 3, ¿cuáles son los valores posibles de l?", 
            options: [
                "a. 0, 1",
                "b. 0, 1, 2",
                "c. 0, 1, 2, 3",
                "d. 1, 2, 3"
            ], 
            correct: "b" 
        },
        { 
            text: "El principio de exclusión de Pauli establece que:", 
            options: [
                "a. Dos electrones en un mismo orbital deben tener espines opuestos",
                "b. Los electrones llenan primero los orbitales de menor energía",
                "c. Los electrones se distribuyen en orbitales vacíos antes de aparearse",
                "d. No se pueden tener dos electrones en el mismo orbital"
            ], 
            correct: "a" 
        },
        { 
            text: "La regla de Hund establece que:", 
            options: [
                "a. Dos electrones en un mismo orbital deben tener espines opuestos",
                "b. Los electrones llenan primero los orbitales de menor energía",
                "c. Los electrones se distribuyen en orbitales vacíos antes de aparearse",
                "d. No se pueden tener dos electrones en el mismo orbital"
            ], 
            correct: "c" 
        },
        { 
            text: "El principio de Aufbau establece que:", 
            options: [
                "a. Dos electrones en un mismo orbital deben tener espines opuestos",
                "b. Los electrones llenan primero los orbitales de menor energía",
                "c. Los electrones se distribuyen en orbitales vacíos antes de aparearse",
                "d. No se pueden tener dos electrones en el mismo orbital"
            ], 
            correct: "b" 
        },
        { 
            text: "¿Cuántos electrones desapareados tiene el carbono (Z=6) en su estado fundamental?", 
            options: [
                "a. 0",
                "b. 1",
                "c. 2",
                "d. 3"
            ], 
            correct: "c" 
        }
    ],

    // --- 25 afirmaciones de Verdadero o Falso ---
    // Se muestra un elemento con su configuración electrónica y se pregunta si es correcta
    trueFalse: [
        { text: "H : 1s¹ ", correct: "V" },
        { text: "He : 1s² ", correct: "V" },
        { text: "Li : 1s² 2s¹ ", correct: "V" },
        { text: "Be : 1s² 2s² ", correct: "V" },
        { text: "B : 1s² 2s² 2p¹ ", correct: "V" },
        { text: "C : 1s² 2s² 2p² ", correct: "V" },
        { text: "N : 1s² 2s² 2p³ ", correct: "V" },
        { text: "O : 1s² 2s² 2p⁴ ", correct: "V" },
        { text: "F : 1s² 2s² 2p⁵ ", correct: "V" },
        { text: "Ne : 1s² 2s² 2p⁶ ", correct: "V" },
        { text: "Na : 1s² 2s² 2p⁶ 3s¹ ", correct: "V" },
        { text: "Mg : 1s² 2s² 2p⁶ 3s² ", correct: "V" },
        { text: "Al : 1s² 2s² 2p⁶ 3s² 3p¹ ", correct: "V" },
        { text: "Si : 1s² 2s² 2p⁶ 3s² 3p² ", correct: "V" },
        { text: "P : 1s² 2s² 2p⁶ 3s² 3p³ ", correct: "V" },
        { text: "S : 1s² 2s² 2p⁶ 3s² 3p⁴ ", correct: "V" },
        { text: "Cl : 1s² 2s² 2p⁶ 3s² 3p⁵ ", correct: "V" },
        { text: "Ar : 1s² 2s² 2p⁶ 3s² 3p⁶ ", correct: "V" },
        // Configuraciones incorrectas
        { text: "C : 1s² 2s² 2p⁴ ", correct: "F" },
        { text: "N : 1s² 2s² 2p² ", correct: "F" },
        { text: "O : 1s² 2s² 2p⁶ ", correct: "F" },
        { text: "Na : 1s² 2s² 2p⁶ 3s² ", correct: "F" },
        { text: "Mg : 1s² 2s² 2p⁶ 3s¹ ", correct: "F" },
        { text: "Al : 1s² 2s² 2p⁶ 3s² 3p² ", correct: "F" },
        { text: "Si : 1s² 2s² 2p⁶ 3s² 3p³ ", correct: "F" }
    ],

    // --- 60 elementos para la tabla de números cuánticos ---
    // Cada elemento tiene: simbolo (con o sin carga), Z, y los números cuánticos del último electrón
    tableData: [
        // === Elementos neutros (Z=1 a 18) ===
        { simbolo: { elemento: "H", Z: 1, carga: 0 }, cuanticos: { n: 1, l: 0, ml: 0, ms: "+1/2" } },
        { simbolo: { elemento: "He", Z: 2, carga: 0 }, cuanticos: { n: 1, l: 0, ml: 0, ms: "-1/2" } },
        { simbolo: { elemento: "Li", Z: 3, carga: 0 }, cuanticos: { n: 2, l: 0, ml: 0, ms: "+1/2" } },
        { simbolo: { elemento: "Be", Z: 4, carga: 0 }, cuanticos: { n: 2, l: 0, ml: 0, ms: "-1/2" } },
        { simbolo: { elemento: "B", Z: 5, carga: 0 }, cuanticos: { n: 2, l: 1, ml: -1, ms: "+1/2" } },
        { simbolo: { elemento: "C", Z: 6, carga: 0 }, cuanticos: { n: 2, l: 1, ml: 0, ms: "+1/2" } },
        { simbolo: { elemento: "N", Z: 7, carga: 0 }, cuanticos: { n: 2, l: 1, ml: 1, ms: "+1/2" } },
        { simbolo: { elemento: "O", Z: 8, carga: 0 }, cuanticos: { n: 2, l: 1, ml: -1, ms: "-1/2" } },
        { simbolo: { elemento: "F", Z: 9, carga: 0 }, cuanticos: { n: 2, l: 1, ml: 0, ms: "-1/2" } },
        { simbolo: { elemento: "Ne", Z: 10, carga: 0 }, cuanticos: { n: 2, l: 1, ml: 1, ms: "-1/2" } },
        { simbolo: { elemento: "Na", Z: 11, carga: 0 }, cuanticos: { n: 3, l: 0, ml: 0, ms: "+1/2" } },
        { simbolo: { elemento: "Mg", Z: 12, carga: 0 }, cuanticos: { n: 3, l: 0, ml: 0, ms: "-1/2" } },
        { simbolo: { elemento: "Al", Z: 13, carga: 0 }, cuanticos: { n: 3, l: 1, ml: -1, ms: "+1/2" } },
        { simbolo: { elemento: "Si", Z: 14, carga: 0 }, cuanticos: { n: 3, l: 1, ml: 0, ms: "+1/2" } },
        { simbolo: { elemento: "P", Z: 15, carga: 0 }, cuanticos: { n: 3, l: 1, ml: 1, ms: "+1/2" } },
        { simbolo: { elemento: "S", Z: 16, carga: 0 }, cuanticos: { n: 3, l: 1, ml: -1, ms: "-1/2" } },
        { simbolo: { elemento: "Cl", Z: 17, carga: 0 }, cuanticos: { n: 3, l: 1, ml: 0, ms: "-1/2" } },
        { simbolo: { elemento: "Ar", Z: 18, carga: 0 }, cuanticos: { n: 3, l: 1, ml: 1, ms: "-1/2" } },

        // === Cationes (pérdida de electrones) ===
        { simbolo: { elemento: "Li", Z: 3, carga: 1 }, cuanticos: { n: 1, l: 0, ml: 0, ms: "-1/2" } },
        { simbolo: { elemento: "Be", Z: 4, carga: 2 }, cuanticos: { n: 1, l: 0, ml: 0, ms: "-1/2" } },
        { simbolo: { elemento: "Na", Z: 11, carga: 1 }, cuanticos: { n: 2, l: 1, ml: 1, ms: "-1/2" } },
        { simbolo: { elemento: "Mg", Z: 12, carga: 2 }, cuanticos: { n: 2, l: 1, ml: 1, ms: "-1/2" } },
        { simbolo: { elemento: "Al", Z: 13, carga: 3 }, cuanticos: { n: 2, l: 1, ml: 1, ms: "-1/2" } },

        // === Aniones (ganancia de electrones) ===
        { simbolo: { elemento: "H", Z: 1, carga: -1 }, cuanticos: { n: 1, l: 0, ml: 0, ms: "-1/2" } },
        { simbolo: { elemento: "F", Z: 9, carga: -1 }, cuanticos: { n: 2, l: 1, ml: 1, ms: "-1/2" } },
        { simbolo: { elemento: "O", Z: 8, carga: -2 }, cuanticos: { n: 2, l: 1, ml: 1, ms: "-1/2" } },
        { simbolo: { elemento: "N", Z: 7, carga: -3 }, cuanticos: { n: 2, l: 1, ml: 1, ms: "-1/2" } },
        { simbolo: { elemento: "Cl", Z: 17, carga: -1 }, cuanticos: { n: 3, l: 1, ml: 1, ms: "-1/2" } },

        // === Metales de transición (Z=19 a 30) ===
        { simbolo: { elemento: "K", Z: 19, carga: 0 }, cuanticos: { n: 4, l: 0, ml: 0, ms: "+1/2" } },
        { simbolo: { elemento: "Ca", Z: 20, carga: 0 }, cuanticos: { n: 4, l: 0, ml: 0, ms: "-1/2" } },
        { simbolo: { elemento: "Sc", Z: 21, carga: 0 }, cuanticos: { n: 3, l: 2, ml: -2, ms: "+1/2" } },
        { simbolo: { elemento: "Ti", Z: 22, carga: 0 }, cuanticos: { n: 3, l: 2, ml: -1, ms: "+1/2" } },
        { simbolo: { elemento: "V", Z: 23, carga: 0 }, cuanticos: { n: 3, l: 2, ml: 0, ms: "+1/2" } },
        { simbolo: { elemento: "Cr", Z: 24, carga: 0 }, cuanticos: { n: 3, l: 2, ml: 1, ms: "+1/2" } },
        { simbolo: { elemento: "Mn", Z: 25, carga: 0 }, cuanticos: { n: 3, l: 2, ml: 2, ms: "+1/2" } },
        { simbolo: { elemento: "Fe", Z: 26, carga: 0 }, cuanticos: { n: 3, l: 2, ml: -2, ms: "-1/2" } },
        { simbolo: { elemento: "Co", Z: 27, carga: 0 }, cuanticos: { n: 3, l: 2, ml: -1, ms: "-1/2" } },
        { simbolo: { elemento: "Ni", Z: 28, carga: 0 }, cuanticos: { n: 3, l: 2, ml: 0, ms: "-1/2" } },
        { simbolo: { elemento: "Cu", Z: 29, carga: 0 }, cuanticos: { n: 3, l: 2, ml: 1, ms: "-1/2" } },
        { simbolo: { elemento: "Zn", Z: 30, carga: 0 }, cuanticos: { n: 3, l: 2, ml: 2, ms: "-1/2" } },

        // === Cationes de metales de transición ===
        { simbolo: { elemento: "Fe", Z: 26, carga: 2 }, cuanticos: { n: 3, l: 2, ml: -1, ms: "-1/2" } },
        { simbolo: { elemento: "Fe", Z: 26, carga: 3 }, cuanticos: { n: 3, l: 2, ml: 0, ms: "-1/2" } },
        { simbolo: { elemento: "Cu", Z: 29, carga: 1 }, cuanticos: { n: 3, l: 2, ml: 2, ms: "-1/2" } },
        { simbolo: { elemento: "Cu", Z: 29, carga: 2 }, cuanticos: { n: 3, l: 2, ml: 1, ms: "-1/2" } },
        { simbolo: { elemento: "Mn", Z: 25, carga: 2 }, cuanticos: { n: 3, l: 2, ml: 1, ms: "-1/2" } },
        { simbolo: { elemento: "Cr", Z: 24, carga: 3 }, cuanticos: { n: 3, l: 2, ml: 0, ms: "-1/2" } },
        { simbolo: { elemento: "Co", Z: 27, carga: 2 }, cuanticos: { n: 3, l: 2, ml: 0, ms: "-1/2" } },
        { simbolo: { elemento: "Ni", Z: 28, carga: 2 }, cuanticos: { n: 3, l: 2, ml: 1, ms: "-1/2" } },

        // === Grupo IA (excepto los ya incluidos) ===
        { simbolo: { elemento: "Rb", Z: 37, carga: 0 }, cuanticos: { n: 5, l: 0, ml: 0, ms: "+1/2" } },
        { simbolo: { elemento: "Cs", Z: 55, carga: 0 }, cuanticos: { n: 6, l: 0, ml: 0, ms: "+1/2" } },

        // === Grupo IIA (excepto los ya incluidos) ===
        { simbolo: { elemento: "Sr", Z: 38, carga: 0 }, cuanticos: { n: 5, l: 0, ml: 0, ms: "-1/2" } },
        { simbolo: { elemento: "Ba", Z: 56, carga: 0 }, cuanticos: { n: 6, l: 0, ml: 0, ms: "-1/2" } },

        // === Grupo IIIA (excepto los ya incluidos) ===
        { simbolo: { elemento: "Ga", Z: 31, carga: 0 }, cuanticos: { n: 4, l: 1, ml: -1, ms: "+1/2" } },
        { simbolo: { elemento: "In", Z: 49, carga: 0 }, cuanticos: { n: 5, l: 1, ml: -1, ms: "+1/2" } },

        // === Grupo IVA (excepto los ya incluidos) ===
        { simbolo: { elemento: "Ge", Z: 32, carga: 0 }, cuanticos: { n: 4, l: 1, ml: 0, ms: "+1/2" } },
        { simbolo: { elemento: "Sn", Z: 50, carga: 0 }, cuanticos: { n: 5, l: 1, ml: 0, ms: "+1/2" } },

        // === Grupo VA (excepto los ya incluidos) ===
        { simbolo: { elemento: "As", Z: 33, carga: 0 }, cuanticos: { n: 4, l: 1, ml: 1, ms: "+1/2" } },
        { simbolo: { elemento: "Sb", Z: 51, carga: 0 }, cuanticos: { n: 5, l: 1, ml: 1, ms: "+1/2" } },

        // === Grupo VIA (excepto los ya incluidos) ===
        { simbolo: { elemento: "Se", Z: 34, carga: 0 }, cuanticos: { n: 4, l: 1, ml: -1, ms: "-1/2" } },
        { simbolo: { elemento: "Te", Z: 52, carga: 0 }, cuanticos: { n: 5, l: 1, ml: -1, ms: "-1/2" } },

        // === Grupo VIIA (excepto los ya incluidos) ===
        { simbolo: { elemento: "Br", Z: 35, carga: 0 }, cuanticos: { n: 4, l: 1, ml: 0, ms: "-1/2" } },
        { simbolo: { elemento: "I", Z: 53, carga: 0 }, cuanticos: { n: 5, l: 1, ml: 0, ms: "-1/2" } },

        // === Grupo VIIIA (excepto los ya incluidos) ===
        { simbolo: { elemento: "Kr", Z: 36, carga: 0 }, cuanticos: { n: 4, l: 1, ml: 1, ms: "-1/2" } },
        { simbolo: { elemento: "Xe", Z: 54, carga: 0 }, cuanticos: { n: 5, l: 1, ml: 1, ms: "-1/2" } },

        // === Aniones de elementos del período 3 y 4 ===
        { simbolo: { elemento: "S", Z: 16, carga: -2 }, cuanticos: { n: 3, l: 1, ml: 1, ms: "-1/2" } },
        { simbolo: { elemento: "Br", Z: 35, carga: -1 }, cuanticos: { n: 4, l: 1, ml: 1, ms: "-1/2" } },
        { simbolo: { elemento: "Se", Z: 34, carga: -2 }, cuanticos: { n: 4, l: 1, ml: 1, ms: "-1/2" } }
    ]
};

window.E3Config = E3Config;