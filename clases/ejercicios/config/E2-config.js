// ============================================================
// E2-config.js - Configuración para Ejercicios Clase 2
// Partículas Subatómicas, Z, A, Isótopos
// ============================================================

const E2Config = {
    claseNumero: 2,
    claseNombre: 'Partículas Subatómicas, Z, A, Isótopos',

    // === CONFIGURACIÓN DE SECCIONES ===
    secciones: {
        multipleChoice: { 
            cantidad: 5, 
            titulo: "📌 I. Selección Múltiple",
            descripcion: "Selecciona la opción correcta para cada pregunta."
        },
        table: { 
            cantidad: 10, 
            titulo: "📊 II. Completar Tabla",
            descripcion: "Completa los valores faltantes en la tabla para cada elemento/ion."
        },
        trueFalse: { 
            cantidad: 5, 
            titulo: "⚖️ III. Verdadero o Falso",
            descripcion: "Selecciona Verdadero (V) o Falso (F) para cada afirmación."
        }
    },

    // ===== POOL DE PREGUNTAS =====

    // --- 20 preguntas de Selección Múltiple ---
    multipleChoice: [
        { 
            text: "El número atómico (Z) de un elemento representa:", 
            options: [
                "a. El número de neutrones en el núcleo",
                "b. El número de protones en el núcleo",
                "c. El número de electrones en la corteza",
                "d. La suma de protones y neutrones"
            ], 
            correct: "b" 
        },
        { 
            text: "El número másico (A) de un átomo es:", 
            options: [
                "a. El número de protones",
                "b. El número de electrones",
                "c. La suma de protones y neutrones",
                "d. La diferencia entre protones y neutrones"
            ], 
            correct: "c" 
        },
        { 
            text: "¿Cómo se calcula el número de neutrones de un átomo?", 
            options: [
                "a. Z - A",
                "b. A - Z",
                "c. Z + A",
                "d. A / Z"
            ], 
            correct: "b" 
        },
        { 
            text: "Un átomo con Z=17 y A=35 tiene:", 
            options: [
                "a. 17 protones, 18 neutrones, 17 electrones",
                "b. 35 protones, 17 neutrones, 17 electrones",
                "c. 17 protones, 35 neutrones, 17 electrones",
                "d. 18 protones, 17 neutrones, 17 electrones"
            ], 
            correct: "a" 
        },
        { 
            text: "Un ión con carga positiva se denomina:", 
            options: [
                "a. Anión",
                "b. Catión",
                "c. Isótopo",
                "d. Isóbaro"
            ], 
            correct: "b" 
        },
        { 
            text: "Un ión con carga negativa se denomina:", 
            options: [
                "a. Anión",
                "b. Catión",
                "c. Isótopo",
                "d. Isóbaro"
            ], 
            correct: "a" 
        },
        { 
            text: "Los isótopos de un elemento tienen:", 
            options: [
                "a. El mismo número de protones y diferente número de neutrones",
                "b. Diferente número de protones y mismo número de neutrones",
                "c. El mismo número de protones y el mismo número de neutrones",
                "d. Diferente número de protones y diferente número de neutrones"
            ], 
            correct: "a" 
        },
        { 
            text: "Los isóbaros son átomos que tienen:", 
            options: [
                "a. El mismo número atómico (Z)",
                "b. El mismo número másico (A)",
                "c. El mismo número de neutrones",
                "d. La misma carga eléctrica"
            ], 
            correct: "b" 
        },
        { 
            text: "Los isótonos son átomos que tienen:", 
            options: [
                "a. El mismo número atómico (Z)",
                "b. El mismo número másico (A)",
                "c. El mismo número de neutrones",
                "d. La misma carga eléctrica"
            ], 
            correct: "c" 
        },
        { 
            text: "El ion Cl⁻ (Z=17, A=35) tiene:", 
            options: [
                "a. 17 protones, 18 neutrones, 17 electrones",
                "b. 17 protones, 18 neutrones, 18 electrones",
                "c. 18 protones, 17 neutrones, 18 electrones",
                "d. 17 protones, 17 neutrones, 18 electrones"
            ], 
            correct: "b" 
        },
        { 
            text: "El ion Mg²⁺ (Z=12, A=24) tiene:", 
            options: [
                "a. 12 protones, 12 neutrones, 12 electrones",
                "b. 12 protones, 12 neutrones, 10 electrones",
                "c. 12 protones, 12 neutrones, 14 electrones",
                "d. 24 protones, 12 neutrones, 12 electrones"
            ], 
            correct: "b" 
        },
        { 
            text: "El número de electrones en un catión con carga +2 es:", 
            options: [
                "a. Z + 2",
                "b. Z - 2",
                "c. A - Z + 2",
                "d. A - Z - 2"
            ], 
            correct: "b" 
        },
        { 
            text: "El número de electrones en un anión con carga -3 es:", 
            options: [
                "a. Z + 3",
                "b. Z - 3",
                "c. A - Z + 3",
                "d. A - Z - 3"
            ], 
            correct: "a" 
        },
        { 
            text: "¿Cuál de las siguientes especies es un isótopo del carbono?", 
            options: [
                "a. ¹⁴₇N",
                "b. ¹⁴₆C",
                "c. ¹²₆C",
                "d. ¹⁶₈O"
            ], 
            correct: "c" 
        },
        { 
            text: "¿Cuál de las siguientes especies es un isóbaro del ⁴⁰₂₀Ca?", 
            options: [
                "a. ⁴⁰₁₈Ar",
                "b. ³⁹₁₉K",
                "c. ⁴¹₂₀Ca",
                "d. ⁴⁰₂₁Sc"
            ], 
            correct: "a" 
        },
        { 
            text: "¿Cuál de las siguientes especies es un isótono del ¹⁴₆C?", 
            options: [
                "a. ¹²₆C",
                "b. ¹⁶₈O",
                "c. ¹⁴₇N",
                "d. ¹⁵₇N"
            ], 
            correct: "b" 
        },
        { 
            text: "En un átomo neutro, el número de electrones es igual a:", 
            options: [
                "a. El número de neutrones",
                "b. El número de protones",
                "c. El número másico",
                "d. La suma de protones y neutrones"
            ], 
            correct: "b" 
        },
        { 
            text: "El número de neutrones del uranio-238 (²³⁸₉₂U) es:", 
            options: [
                "a. 92",
                "b. 146",
                "c. 238",
                "d. 330"
            ], 
            correct: "b" 
        },
        { 
            text: "¿Qué partícula subatómica tiene carga negativa?", 
            options: [
                "a. Protón",
                "b. Neutrón",
                "c. Electrón",
                "d. Fotón"
            ], 
            correct: "c" 
        },
        { 
            text: "¿Qué partícula subatómica tiene carga positiva?", 
            options: [
                "a. Protón",
                "b. Neutrón",
                "c. Electrón",
                "d. Fotón"
            ], 
            correct: "a" 
        }
    ],

    // --- 20 afirmaciones de Verdadero o Falso ---
    trueFalse: [
        { text: "El número atómico (Z) es el número de protones en el núcleo.", correct: "V" },
        { text: "El número másico (A) es el número de electrones en la corteza.", correct: "F" },
        { text: "El número de neutrones se calcula como A - Z.", correct: "V" },
        { text: "En un átomo neutro, el número de electrones es igual al número de protones.", correct: "V" },
        { text: "Un catión se forma cuando un átomo gana electrones.", correct: "F" },
        { text: "Un anión se forma cuando un átomo gana electrones.", correct: "V" },
        { text: "Los isótopos tienen el mismo número de protones pero diferente número de neutrones.", correct: "V" },
        { text: "Los isóbaros tienen el mismo número atómico.", correct: "F" },
        { text: "Los isótonos tienen el mismo número de neutrones.", correct: "V" },
        { text: "El ion Na⁺ tiene más electrones que el átomo neutro de sodio.", correct: "F" },
        { text: "El ion Cl⁻ tiene más electrones que el átomo neutro de cloro.", correct: "V" },
        { text: "El número de protones en un átomo determina el elemento químico.", correct: "V" },
        { text: "El núcleo atómico contiene protones y electrones.", correct: "F" },
        { text: "Los electrones se encuentran en la corteza del átomo.", correct: "V" },
        { text: "El número másico de un átomo es siempre mayor que el número atómico.", correct: "V" },
        { text: "El hidrógeno tiene tres isótopos: protio, deuterio y tritio.", correct: "V" },
        { text: "El carbono-12 y el carbono-14 son isótopos del carbono.", correct: "V" },
        { text: "El número de electrones en un ion Ca²⁺ es 20.", correct: "F" },
        { text: "El número de electrones en un ion O²⁻ es 10.", correct: "V" },
        { text: "Un átomo con Z=11 y A=23 tiene 12 neutrones.", correct: "V" }
    ],

    // --- Tabla: 72 filas (con datos para KaTeX) ---
    // Cada fila tiene: simbolo { elemento, Z, A, carga } y respuesta { protones, neutrones, electrones }
    tableData: [
        // === CATEGORÍA 1: ÁTOMOS NEUTROS (12) ===
        { simbolo: { elemento: "H", Z: 1, A: 1, carga: 0 }, respuesta: { protones: 1, neutrones: 0, electrones: 1 } },
        { simbolo: { elemento: "He", Z: 2, A: 4, carga: 0 }, respuesta: { protones: 2, neutrones: 2, electrones: 2 } },
        { simbolo: { elemento: "C", Z: 6, A: 12, carga: 0 }, respuesta: { protones: 6, neutrones: 6, electrones: 6 } },
        { simbolo: { elemento: "N", Z: 7, A: 14, carga: 0 }, respuesta: { protones: 7, neutrones: 7, electrones: 7 } },
        { simbolo: { elemento: "O", Z: 8, A: 16, carga: 0 }, respuesta: { protones: 8, neutrones: 8, electrones: 8 } },
        { simbolo: { elemento: "F", Z: 9, A: 19, carga: 0 }, respuesta: { protones: 9, neutrones: 10, electrones: 9 } },
        { simbolo: { elemento: "Ne", Z: 10, A: 20, carga: 0 }, respuesta: { protones: 10, neutrones: 10, electrones: 10 } },
        { simbolo: { elemento: "Na", Z: 11, A: 23, carga: 0 }, respuesta: { protones: 11, neutrones: 12, electrones: 11 } },
        { simbolo: { elemento: "Mg", Z: 12, A: 24, carga: 0 }, respuesta: { protones: 12, neutrones: 12, electrones: 12 } },
        { simbolo: { elemento: "Al", Z: 13, A: 27, carga: 0 }, respuesta: { protones: 13, neutrones: 14, electrones: 13 } },
        { simbolo: { elemento: "P", Z: 15, A: 31, carga: 0 }, respuesta: { protones: 15, neutrones: 16, electrones: 15 } },
        { simbolo: { elemento: "Ar", Z: 18, A: 40, carga: 0 }, respuesta: { protones: 18, neutrones: 22, electrones: 18 } },

        // === CATEGORÍA 2: CATIONES (12) ===
        { simbolo: { elemento: "Li", Z: 3, A: 7, carga: 1 }, respuesta: { protones: 3, neutrones: 4, electrones: 2 } },
        { simbolo: { elemento: "Na", Z: 11, A: 23, carga: 1 }, respuesta: { protones: 11, neutrones: 12, electrones: 10 } },
        { simbolo: { elemento: "K", Z: 19, A: 39, carga: 1 }, respuesta: { protones: 19, neutrones: 20, electrones: 18 } },
        { simbolo: { elemento: "Rb", Z: 37, A: 85, carga: 1 }, respuesta: { protones: 37, neutrones: 48, electrones: 36 } },
        { simbolo: { elemento: "Be", Z: 4, A: 9, carga: 2 }, respuesta: { protones: 4, neutrones: 5, electrones: 2 } },
        { simbolo: { elemento: "Mg", Z: 12, A: 24, carga: 2 }, respuesta: { protones: 12, neutrones: 12, electrones: 10 } },
        { simbolo: { elemento: "Ca", Z: 20, A: 40, carga: 2 }, respuesta: { protones: 20, neutrones: 20, electrones: 18 } },
        { simbolo: { elemento: "Sr", Z: 38, A: 88, carga: 2 }, respuesta: { protones: 38, neutrones: 50, electrones: 36 } },
        { simbolo: { elemento: "Al", Z: 13, A: 27, carga: 3 }, respuesta: { protones: 13, neutrones: 14, electrones: 10 } },
        { simbolo: { elemento: "Fe", Z: 26, A: 56, carga: 2 }, respuesta: { protones: 26, neutrones: 30, electrones: 24 } },
        { simbolo: { elemento: "Cu", Z: 29, A: 63, carga: 1 }, respuesta: { protones: 29, neutrones: 34, electrones: 28 } },
        { simbolo: { elemento: "Au", Z: 79, A: 197, carga: 3 }, respuesta: { protones: 79, neutrones: 118, electrones: 76 } },

        // === CATEGORÍA 3: ANIONES (12) ===
        { simbolo: { elemento: "F", Z: 9, A: 19, carga: -1 }, respuesta: { protones: 9, neutrones: 10, electrones: 10 } },
        { simbolo: { elemento: "Cl", Z: 17, A: 35, carga: -1 }, respuesta: { protones: 17, neutrones: 18, electrones: 18 } },
        { simbolo: { elemento: "Br", Z: 35, A: 80, carga: -1 }, respuesta: { protones: 35, neutrones: 45, electrones: 36 } },
        { simbolo: { elemento: "I", Z: 53, A: 127, carga: -1 }, respuesta: { protones: 53, neutrones: 74, electrones: 54 } },
        { simbolo: { elemento: "O", Z: 8, A: 16, carga: -2 }, respuesta: { protones: 8, neutrones: 8, electrones: 10 } },
        { simbolo: { elemento: "S", Z: 16, A: 32, carga: -2 }, respuesta: { protones: 16, neutrones: 16, electrones: 18 } },
        { simbolo: { elemento: "Se", Z: 34, A: 79, carga: -2 }, respuesta: { protones: 34, neutrones: 45, electrones: 36 } },
        { simbolo: { elemento: "Te", Z: 52, A: 128, carga: -2 }, respuesta: { protones: 52, neutrones: 76, electrones: 54 } },
        { simbolo: { elemento: "N", Z: 7, A: 14, carga: -3 }, respuesta: { protones: 7, neutrones: 7, electrones: 10 } },
        { simbolo: { elemento: "P", Z: 15, A: 31, carga: -3 }, respuesta: { protones: 15, neutrones: 16, electrones: 18 } },
        { simbolo: { elemento: "C", Z: 6, A: 12, carga: -4 }, respuesta: { protones: 6, neutrones: 6, electrones: 10 } },
        { simbolo: { elemento: "H", Z: 1, A: 1, carga: -1 }, respuesta: { protones: 1, neutrones: 0, electrones: 2 } },

        // === CATEGORÍA 4: ISÓTOPOS (12) ===
        { simbolo: { elemento: "H", Z: 1, A: 1, carga: 0 }, respuesta: { protones: 1, neutrones: 0, electrones: 1 } },
        { simbolo: { elemento: "H", Z: 1, A: 2, carga: 0 }, respuesta: { protones: 1, neutrones: 1, electrones: 1 } },
        { simbolo: { elemento: "H", Z: 1, A: 3, carga: 0 }, respuesta: { protones: 1, neutrones: 2, electrones: 1 } },
        { simbolo: { elemento: "C", Z: 6, A: 12, carga: 0 }, respuesta: { protones: 6, neutrones: 6, electrones: 6 } },
        { simbolo: { elemento: "C", Z: 6, A: 13, carga: 0 }, respuesta: { protones: 6, neutrones: 7, electrones: 6 } },
        { simbolo: { elemento: "C", Z: 6, A: 14, carga: 0 }, respuesta: { protones: 6, neutrones: 8, electrones: 6 } },
        { simbolo: { elemento: "O", Z: 8, A: 16, carga: 0 }, respuesta: { protones: 8, neutrones: 8, electrones: 8 } },
        { simbolo: { elemento: "O", Z: 8, A: 17, carga: 0 }, respuesta: { protones: 8, neutrones: 9, electrones: 8 } },
        { simbolo: { elemento: "O", Z: 8, A: 18, carga: 0 }, respuesta: { protones: 8, neutrones: 10, electrones: 8 } },
        { simbolo: { elemento: "Cl", Z: 17, A: 35, carga: 0 }, respuesta: { protones: 17, neutrones: 18, electrones: 17 } },
        { simbolo: { elemento: "Cl", Z: 17, A: 37, carga: 0 }, respuesta: { protones: 17, neutrones: 20, electrones: 17 } },
        { simbolo: { elemento: "U", Z: 92, A: 235, carga: 0 }, respuesta: { protones: 92, neutrones: 143, electrones: 92 } },

        // === CATEGORÍA 5: ISÓTOPOS COMO CATIONES (12) ===
        { simbolo: { elemento: "H", Z: 1, A: 1, carga: 1 }, respuesta: { protones: 1, neutrones: 0, electrones: 0 } },
        { simbolo: { elemento: "H", Z: 1, A: 2, carga: 1 }, respuesta: { protones: 1, neutrones: 1, electrones: 0 } },
        { simbolo: { elemento: "H", Z: 1, A: 3, carga: 1 }, respuesta: { protones: 1, neutrones: 2, electrones: 0 } },
        { simbolo: { elemento: "K", Z: 19, A: 39, carga: 1 }, respuesta: { protones: 19, neutrones: 20, electrones: 18 } },
        { simbolo: { elemento: "K", Z: 19, A: 40, carga: 1 }, respuesta: { protones: 19, neutrones: 21, electrones: 18 } },
        { simbolo: { elemento: "K", Z: 19, A: 41, carga: 1 }, respuesta: { protones: 19, neutrones: 22, electrones: 18 } },
        { simbolo: { elemento: "Mg", Z: 12, A: 24, carga: 2 }, respuesta: { protones: 12, neutrones: 12, electrones: 10 } },
        { simbolo: { elemento: "Mg", Z: 12, A: 25, carga: 2 }, respuesta: { protones: 12, neutrones: 13, electrones: 10 } },
        { simbolo: { elemento: "Mg", Z: 12, A: 26, carga: 2 }, respuesta: { protones: 12, neutrones: 14, electrones: 10 } },
        { simbolo: { elemento: "Cu", Z: 29, A: 63, carga: 1 }, respuesta: { protones: 29, neutrones: 34, electrones: 28 } },
        { simbolo: { elemento: "Cu", Z: 29, A: 65, carga: 1 }, respuesta: { protones: 29, neutrones: 36, electrones: 28 } },
        { simbolo: { elemento: "Au", Z: 79, A: 197, carga: 3 }, respuesta: { protones: 79, neutrones: 118, electrones: 76 } },

        // === CATEGORÍA 6: ISÓTOPOS COMO ANIONES (12) ===
        { simbolo: { elemento: "H", Z: 1, A: 1, carga: -1 }, respuesta: { protones: 1, neutrones: 0, electrones: 2 } },
        { simbolo: { elemento: "H", Z: 1, A: 2, carga: -1 }, respuesta: { protones: 1, neutrones: 1, electrones: 2 } },
        { simbolo: { elemento: "H", Z: 1, A: 3, carga: -1 }, respuesta: { protones: 1, neutrones: 2, electrones: 2 } },
        { simbolo: { elemento: "Cl", Z: 17, A: 35, carga: -1 }, respuesta: { protones: 17, neutrones: 18, electrones: 18 } },
        { simbolo: { elemento: "Cl", Z: 17, A: 37, carga: -1 }, respuesta: { protones: 17, neutrones: 20, electrones: 18 } },
        { simbolo: { elemento: "Br", Z: 35, A: 80, carga: -1 }, respuesta: { protones: 35, neutrones: 45, electrones: 36 } },
        { simbolo: { elemento: "Br", Z: 35, A: 81, carga: -1 }, respuesta: { protones: 35, neutrones: 46, electrones: 36 } },
        { simbolo: { elemento: "O", Z: 8, A: 16, carga: -2 }, respuesta: { protones: 8, neutrones: 8, electrones: 10 } },
        { simbolo: { elemento: "O", Z: 8, A: 17, carga: -2 }, respuesta: { protones: 8, neutrones: 9, electrones: 10 } },
        { simbolo: { elemento: "O", Z: 8, A: 18, carga: -2 }, respuesta: { protones: 8, neutrones: 10, electrones: 10 } },
        { simbolo: { elemento: "S", Z: 16, A: 32, carga: -2 }, respuesta: { protones: 16, neutrones: 16, electrones: 18 } },
        { simbolo: { elemento: "S", Z: 16, A: 34, carga: -2 }, respuesta: { protones: 16, neutrones: 18, electrones: 18 } }
    ]
};

window.E2Config = E2Config;