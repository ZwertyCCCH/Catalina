// ============================================================
// E4-config.js - Configuración para Ejercicios Clase 4
// Tabla Periódica y Propiedades
// ============================================================

const E4Config = {
    claseNumero: 4,
    claseNombre: 'Tabla Periódica y Propiedades',

    // === CONFIGURACIÓN DE SECCIONES ===
    secciones: {
        multipleChoice: { 
            cantidad: 10, 
            titulo: "📌 I. Selección Múltiple",
            descripcion: "Selecciona la opción correcta para cada pregunta."
        },
        match: { 
            cantidad: 10, 
            titulo: "🔗 II. Relación de Columnas",
            descripcion: "Elige el término que mejor corresponde a cada descripción."
        },
        trueFalse: { 
            cantidad: 10, 
            titulo: "⚖️ III. Verdadero o Falso",
            descripcion: "Selecciona Verdadero (V) o Falso (F) para cada afirmación."
        }
    },

    // ===== POOL DE PREGUNTAS =====

    // --- 40 preguntas de Selección Múltiple ---
    multipleChoice: [
        // Organización de la tabla
        { 
            text: "¿Cuántos grupos (columnas) tiene la tabla periódica según la IUPAC?", 
            options: [
                "a. 7",
                "b. 8",
                "c. 18",
                "d. 32"
            ], 
            correct: "c" 
        },
        { 
            text: "¿Cuántos períodos (filas) tiene la tabla periódica actual?", 
            options: [
                "a. 5",
                "b. 6",
                "c. 7",
                "d. 8"
            ], 
            correct: "c" 
        },
        { 
            text: "¿Cómo se ordenan los elementos en la tabla periódica actual?", 
            options: [
                "a. Por su masa atómica",
                "b. Por su número atómico (Z)",
                "c. Por su densidad",
                "d. Por su punto de ebullición"
            ], 
            correct: "b" 
        },
        { 
            text: "Los elementos de un mismo grupo (columna) tienen:", 
            options: [
                "a. El mismo número de niveles de energía",
                "b. El mismo número de electrones de valencia",
                "c. La misma masa atómica",
                "d. El mismo número de neutrones"
            ], 
            correct: "b" 
        },
        { 
            text: "El período que ocupa un elemento indica:", 
            options: [
                "a. El número de electrones de valencia",
                "b. El número de niveles de energía que tiene",
                "c. El número de protones en el núcleo",
                "d. El número de neutrones en el núcleo"
            ], 
            correct: "b" 
        },
        { 
            text: "¿Cuál es el elemento más electronegativo de la tabla periódica?", 
            options: [
                "a. Cloro (Cl)",
                "b. Oxígeno (O)",
                "c. Flúor (F)",
                "d. Nitrógeno (N)"
            ], 
            correct: "c" 
        },
        { 
            text: "Los gases nobles se encuentran en el grupo:", 
            options: [
                "a. 1",
                "b. 2",
                "c. 17",
                "d. 18"
            ], 
            correct: "d" 
        },
        { 
            text: "Los halógenos se encuentran en el grupo:", 
            options: [
                "a. 1",
                "b. 2",
                "c. 17",
                "d. 18"
            ], 
            correct: "c" 
        },
        { 
            text: "Los metales alcalinos se encuentran en el grupo:", 
            options: [
                "a. 1",
                "b. 2",
                "c. 17",
                "d. 18"
            ], 
            correct: "a" 
        },
        { 
            text: "Los metales alcalinotérreos se encuentran en el grupo:", 
            options: [
                "a. 1",
                "b. 2",
                "c. 17",
                "d. 18"
            ], 
            correct: "b" 
        },

        // Propiedades periódicas
        { 
            text: "El radio atómico dentro de un período (de izquierda a derecha):", 
            options: [
                "a. Aumenta",
                "b. Disminuye",
                "c. Permanece constante",
                "d. Aumenta y luego disminuye"
            ], 
            correct: "b" 
        },
        { 
            text: "El radio atómico dentro de un grupo (de arriba hacia abajo):", 
            options: [
                "a. Aumenta",
                "b. Disminuye",
                "c. Permanece constante",
                "d. Disminuye y luego aumenta"
            ], 
            correct: "a" 
        },
        { 
            text: "La electronegatividad dentro de un período (de izquierda a derecha):", 
            options: [
                "a. Aumenta",
                "b. Disminuye",
                "c. Permanece constante",
                "d. Aumenta y luego disminuye"
            ], 
            correct: "a" 
        },
        { 
            text: "La electronegatividad dentro de un grupo (de arriba hacia abajo):", 
            options: [
                "a. Aumenta",
                "b. Disminuye",
                "c. Permanece constante",
                "d. Disminuye y luego aumenta"
            ], 
            correct: "b" 
        },
        { 
            text: "La energía de ionización dentro de un período (de izquierda a derecha):", 
            options: [
                "a. Aumenta",
                "b. Disminuye",
                "c. Permanece constante",
                "d. Aumenta y luego disminuye"
            ], 
            correct: "a" 
        },
        { 
            text: "La energía de ionización dentro de un grupo (de arriba hacia abajo):", 
            options: [
                "a. Aumenta",
                "b. Disminuye",
                "c. Permanece constante",
                "d. Disminuye y luego aumenta"
            ], 
            correct: "b" 
        },
        { 
            text: "El carácter metálico dentro de un período (de izquierda a derecha):", 
            options: [
                "a. Aumenta",
                "b. Disminuye",
                "c. Permanece constante",
                "d. Aumenta y luego disminuye"
            ], 
            correct: "b" 
        },
        { 
            text: "El carácter metálico dentro de un grupo (de arriba hacia abajo):", 
            options: [
                "a. Aumenta",
                "b. Disminuye",
                "c. Permanece constante",
                "d. Disminuye y luego aumenta"
            ], 
            correct: "a" 
        },
        { 
            text: "La carga nuclear efectiva dentro de un período (de izquierda a derecha):", 
            options: [
                "a. Aumenta",
                "b. Disminuye",
                "c. Permanece constante",
                "d. Aumenta y luego disminuye"
            ], 
            correct: "a" 
        },
        { 
            text: "El elemento con mayor radio atómico del período 3 es:", 
            options: [
                "a. Na",
                "b. Mg",
                "c. Cl",
                "d. Ar"
            ], 
            correct: "a" 
        },

        // Clasificación de elementos
        { 
            text: "¿Cuál de los siguientes elementos es un metal?", 
            options: [
                "a. Oxígeno (O)",
                "b. Carbono (C)",
                "c. Hierro (Fe)",
                "d. Silicio (Si)"
            ], 
            correct: "c" 
        },
        { 
            text: "¿Cuál de los siguientes elementos es un no metal?", 
            options: [
                "a. Sodio (Na)",
                "b. Magnesio (Mg)",
                "c. Cloro (Cl)",
                "d. Hierro (Fe)"
            ], 
            correct: "c" 
        },
        { 
            text: "¿Cuál de los siguientes elementos es un metaloide?", 
            options: [
                "a. Sodio (Na)",
                "b. Silicio (Si)",
                "c. Cloro (Cl)",
                "d. Hierro (Fe)"
            ], 
            correct: "b" 
        },
        { 
            text: "Los gases nobles se caracterizan por:", 
            options: [
                "a. Ser muy reactivos",
                "b. Tener su capa externa completa",
                "c. Ser buenos conductores",
                "d. Tener alta electronegatividad"
            ], 
            correct: "b" 
        },
        { 
            text: "¿Cuál de los siguientes es un gas noble?", 
            options: [
                "a. Cloro (Cl)",
                "b. Nitrógeno (N)",
                "c. Neón (Ne)",
                "d. Flúor (F)"
            ], 
            correct: "c" 
        },
        { 
            text: "¿Cuál de los siguientes es un halógeno?", 
            options: [
                "a. Sodio (Na)",
                "b. Magnesio (Mg)",
                "c. Cloro (Cl)",
                "d. Neón (Ne)"
            ], 
            correct: "c" 
        },
        { 
            text: "¿Cuál de los siguientes es un metal alcalino?", 
            options: [
                "a. Magnesio (Mg)",
                "b. Calcio (Ca)",
                "c. Sodio (Na)",
                "d. Aluminio (Al)"
            ], 
            correct: "c" 
        },
        { 
            text: "¿Cuál de los siguientes es un metal alcalinotérreo?", 
            options: [
                "a. Litio (Li)",
                "b. Calcio (Ca)",
                "c. Aluminio (Al)",
                "d. Cloro (Cl)"
            ], 
            correct: "b" 
        },
        { 
            text: "Los elementos del grupo 13 (IIIA) se denominan:", 
            options: [
                "a. Gases nobles",
                "b. Halógenos",
                "c. Boroideos",
                "d. Metales alcalinos"
            ], 
            correct: "c" 
        },
        { 
            text: "Los elementos del grupo 14 (IVA) se denominan:", 
            options: [
                "a. Gases nobles",
                "b. Halógenos",
                "c. Carbonoideos",
                "d. Metales alcalinos"
            ], 
            correct: "c" 
        },

        // Propiedades de metales y no metales
        { 
            text: "Los metales son buenos conductores de electricidad porque:", 
            options: [
                "a. Tienen electrones deslocalizados",
                "b. Tienen electrones fijos en el núcleo",
                "c. Son frágiles",
                "d. No tienen electrones de valencia"
            ], 
            correct: "a" 
        },
        { 
            text: "Los no metales en estado sólido generalmente son:", 
            options: [
                "a. Maleables",
                "b. Dúctiles",
                "c. Frágiles",
                "d. Buenos conductores"
            ], 
            correct: "c" 
        },
        { 
            text: "Los metaloides tienen propiedades:", 
            options: [
                "a. Solo de metales",
                "b. Solo de no metales",
                "c. Intermedias entre metales y no metales",
                "d. Iguales a los gases nobles"
            ], 
            correct: "c" 
        },
        { 
            text: "¿Cuál de las siguientes es una propiedad de los metales?", 
            options: [
                "a. Son frágiles",
                "b. Tienen brillo metálico",
                "c. Son malos conductores",
                "d. No son maleables"
            ], 
            correct: "b" 
        },
        { 
            text: "¿Cuál de las siguientes es una propiedad de los no metales?", 
            options: [
                "a. Son maleables",
                "b. Son dúctiles",
                "c. Tienen brillo metálico",
                "d. Son malos conductores de electricidad"
            ], 
            correct: "d" 
        },

        // Aplicaciones
        { 
            text: "El silicio (Si) es utilizado en la industria electrónica porque es:", 
            options: [
                "a. Un metal",
                "b. Un no metal",
                "c. Un semiconductor (metaloide)",
                "d. Un gas noble"
            ], 
            correct: "c" 
        },
        { 
            text: "El sodio (Na) es un metal que pertenece al período:", 
            options: [
                "a. 1",
                "b. 2",
                "c. 3",
                "d. 4"
            ], 
            correct: "c" 
        },
        { 
            text: "El cloro (Cl) es un no metal que pertenece al grupo:", 
            options: [
                "a. 1",
                "b. 2",
                "c. 17",
                "d. 18"
            ], 
            correct: "c" 
        },
        { 
            text: "El magnesio (Mg) tiene configuración electrónica [Ne]3s², por lo que pertenece al:", 
            options: [
                "a. Período 2, grupo 1",
                "b. Período 2, grupo 2",
                "c. Período 3, grupo 2",
                "d. Período 3, grupo 3"
            ], 
            correct: "c" 
        },
        { 
            text: "El fósforo (P) tiene configuración electrónica [Ne]3s²3p³, por lo que pertenece al:", 
            options: [
                "a. Período 2, grupo 15",
                "b. Período 3, grupo 15",
                "c. Período 3, grupo 5",
                "d. Período 2, grupo 5"
            ], 
            correct: "b" 
        }
    ],

    // --- 40 ítems de Relación de Columnas ---
    match: [
        { description: "Elemento más electronegativo de la tabla periódica", correct: "Flúor" },
        { description: "Grupo de los gases nobles", correct: "18" },
        { description: "Grupo de los halógenos", correct: "17" },
        { description: "Grupo de los metales alcalinos", correct: "1" },
        { description: "Grupo de los metales alcalinotérreos", correct: "2" },
        { description: "Número de períodos en la tabla periódica", correct: "7" },
        { description: "Número de grupos en la tabla periódica (IUPAC)", correct: "18" },
        { description: "Propiedad que aumenta de izquierda a derecha en un período", correct: "Electronegatividad" },
        { description: "Propiedad que disminuye de izquierda a derecha en un período", correct: "Radio atómico" },
        { description: "Elemento con mayor radio atómico del período 3", correct: "Sodio" },
        { description: "Metaloide utilizado como semiconductor", correct: "Silicio" },
        { description: "Gas noble del período 3", correct: "Argón" },
        { description: "Halógeno del período 3", correct: "Cloro" },
        { description: "Metal alcalino del período 4", correct: "Potasio" },
        { description: "Metal alcalinotérreo del período 4", correct: "Calcio" },
        { description: "Elemento de transición del período 4", correct: "Hierro" },
        { description: "Elemento del grupo 13 (IIIA) del período 3", correct: "Aluminio" },
        { description: "Elemento del grupo 14 (IVA) del período 3", correct: "Silicio" },
        { description: "Elemento del grupo 15 (VA) del período 3", correct: "Fósforo" },
        { description: "Elemento del grupo 16 (VIA) del período 3", correct: "Azufre" },
        { description: "Propiedad que mide la atracción de un átomo por los electrones de enlace", correct: "Electronegatividad" },
        { description: "Propiedad que mide la energía necesaria para remover un electrón", correct: "Energía de ionización" },
        { description: "Propiedad que describe el tamaño de un átomo", correct: "Radio atómico" },
        { description: "Propiedad que describe la tendencia a perder electrones", correct: "Carácter metálico" },
        { description: "Elemento con la menor electronegatividad (menos electronegativo)", correct: "Cesio" },
        { description: "Tipo de elementos que son buenos conductores y tienen brillo", correct: "Metales" },
        { description: "Tipo de elementos que son malos conductores y frágiles", correct: "No metales" },
        { description: "Tipo de elementos con propiedades intermedias", correct: "Metaloides" },
        { description: "Configuración electrónica de los gases nobles", correct: "ns² np⁶" },
        { description: "Número de electrones de valencia de los halógenos", correct: "7" },
        { description: "Número de electrones de valencia de los metales alcalinos", correct: "1" },
        { description: "Número de electrones de valencia de los alcalinotérreos", correct: "2" },
        { description: "Elemento del grupo 13 (IIIA) que es un metaloide", correct: "Boro" },
        { description: "Elemento del grupo 14 (IVA) que es un no metal", correct: "Carbono" },
        { description: "Elemento del grupo 15 (VA) que es un no metal", correct: "Nitrógeno" },
        { description: "Elemento del grupo 16 (VIA) que es un no metal", correct: "Oxígeno" },
        { description: "Elemento del grupo 17 (VIIA) que es un no metal", correct: "Flúor" },
        { description: "Elemento del grupo 18 (VIIIA) que es un gas noble", correct: "Neón" },
        { description: "Científico que creó la primera tabla periódica", correct: "Mendeleiev" },
        { description: "Propiedad que explica la atracción del núcleo sobre los electrones", correct: "Carga nuclear efectiva" }
    ],

    // --- 40 afirmaciones de Verdadero o Falso ---
    trueFalse: [
        { text: "La tabla periódica actual se ordena por número atómico (Z).", correct: "V" },
        { text: "Los elementos de un mismo período tienen el mismo número de niveles de energía.", correct: "V" },
        { text: "Los elementos de un mismo grupo tienen propiedades químicas similares.", correct: "V" },
        { text: "El flúor (F) es el elemento más electronegativo de la tabla periódica.", correct: "V" },
        { text: "El radio atómico aumenta de izquierda a derecha en un período.", correct: "F" },
        { text: "La electronegatividad aumenta de izquierda a derecha en un período.", correct: "V" },
        { text: "La energía de ionización disminuye de izquierda a derecha en un período.", correct: "F" },
        { text: "Los metales son buenos conductores de electricidad y calor.", correct: "V" },
        { text: "Los no metales son maleables y dúctiles.", correct: "F" },
        { text: "Los metaloides tienen propiedades intermedias entre metales y no metales.", correct: "V" },
        { text: "Los gases nobles tienen su capa externa completa y son muy estables.", correct: "V" },
        { text: "Los halógenos tienen 7 electrones de valencia.", correct: "V" },
        { text: "Los metales alcalinos tienen 2 electrones de valencia.", correct: "F" },
        { text: "Los metales alcalinotérreos tienen 2 electrones de valencia.", correct: "V" },
        { text: "El sodio (Na) pertenece al grupo 1 y período 3.", correct: "V" },
        { text: "El cloro (Cl) pertenece al grupo 17 y período 2.", correct: "F" },
        { text: "El magnesio (Mg) pertenece al grupo 2 y período 3.", correct: "V" },
        { text: "El silicio (Si) es un metaloide.", correct: "V" },
        { text: "El carbono (C) es un metal.", correct: "F" },
        { text: "El hierro (Fe) es un metal de transición.", correct: "V" },
        { text: "La carga nuclear efectiva aumenta de izquierda a derecha en un período.", correct: "V" },
        { text: "El carácter metálico aumenta de izquierda a derecha en un período.", correct: "F" },
        { text: "El carácter metálico aumenta de arriba hacia abajo en un grupo.", correct: "V" },
        { text: "El cesio (Cs) tiene menor electronegatividad que el sodio (Na).", correct: "V" },
        { text: "El flúor (F) tiene mayor radio atómico que el neón (Ne).", correct: "F" },
        { text: "Los elementos de transición se encuentran en el bloque d.", correct: "V" },
        { text: "Los lantánidos y actínidos se encuentran en el bloque f.", correct: "V" },
        { text: "El oxígeno (O) es un metaloide.", correct: "F" },
        { text: "El nitrógeno (N) es un no metal.", correct: "V" },
        { text: "Los gases nobles son muy reactivos.", correct: "F" },
        { text: "El argón (Ar) es un gas noble del período 3.", correct: "V" },
        { text: "El potasio (K) es un metal alcalino del período 4.", correct: "V" },
        { text: "El calcio (Ca) es un metal alcalino.", correct: "F" },
        { text: "El aluminio (Al) es un metaloide.", correct: "F" },
        { text: "El fósforo (P) pertenece al grupo 15 (VA).", correct: "V" },
        { text: "El azufre (S) pertenece al grupo 16 (VIA).", correct: "V" },
        { text: "El neón (Ne) tiene 8 electrones de valencia.", correct: "V" },
        { text: "El helio (He) tiene su capa externa completa con 2 electrones.", correct: "V" },
        { text: "Mendeleiev ordenó los elementos por número atómico.", correct: "F" },
        { text: "La tabla periódica actual tiene 18 grupos y 7 períodos.", correct: "V" }
    ]
};

window.E4Config = E4Config;