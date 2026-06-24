// ============================================================
// E7-config.js - Configuración para Ejercicios Clase 7
// Química Orgánica I: Hidrocarburos
// ============================================================

const E7Config = {
    claseNumero: 7,
    claseNombre: 'Química Orgánica I: Hidrocarburos',

    // === CONFIGURACIÓN DE SECCIONES ===
    secciones: {
        multipleChoice: { 
            cantidad: 15, 
            titulo: "📌 I. Selección Múltiple",
            descripcion: "Selecciona la opción correcta para cada pregunta."
        },
        match: { 
            cantidad: 10, 
            titulo: "🔗 II. Relación de Columnas",
            descripcion: "Relaciona la estructura con su nombre IUPAC o tipo de hidrocarburo."
        },
        writing: { 
            cantidad: 10, 
            titulo: "✏️ III. Escribir Nombres IUPAC",
            descripcion: "Escribe el nombre IUPAC del hidrocarburo mostrado."
        }
    },

    // ===== POOL DE PREGUNTAS =====

    // --- 45 preguntas de Selección Múltiple ---
    multipleChoice: [
        // Conceptos básicos
        { 
            text: "La química orgánica estudia principalmente compuestos que contienen:", 
            options: [
                "a. Oxígeno",
                "b. Nitrógeno",
                "c. Carbono",
                "d. Azufre"
            ], 
            correct: "c" 
        },
        { 
            text: "¿Cuántos electrones de valencia tiene el carbono?", 
            options: [
                "a. 2",
                "b. 4",
                "c. 6",
                "d. 8"
            ], 
            correct: "b" 
        },
        { 
            text: "La hibridación sp³ del carbono se caracteriza por:", 
            options: [
                "a. Un enlace doble y dos simples",
                "b. Cuatro enlaces simples",
                "c. Un enlace triple y uno simple",
                "d. Dos enlaces dobles"
            ], 
            correct: "b" 
        },
        { 
            text: "La hibridación sp² del carbono se caracteriza por:", 
            options: [
                "a. Cuatro enlaces simples",
                "b. Un enlace doble y dos simples",
                "c. Un enlace triple y uno simple",
                "d. Dos enlaces dobles"
            ], 
            correct: "b" 
        },
        { 
            text: "La hibridación sp del carbono se caracteriza por:", 
            options: [
                "a. Cuatro enlaces simples",
                "b. Un enlace doble y dos simples",
                "c. Un enlace triple y uno simple",
                "d. Dos enlaces dobles"
            ], 
            correct: "c" 
        },

        // Alcanos
        { 
            text: "La fórmula general de los alcanos es:", 
            options: [
                "a. CₙH₂ₙ",
                "b. CₙH₂ₙ₊₂",
                "c. CₙH₂ₙ₋₂",
                "d. CₙHₙ"
            ], 
            correct: "b" 
        },
        { 
            text: "Los alcanos son hidrocarburos:", 
            options: [
                "a. Saturados (solo enlaces simples)",
                "b. Insaturados (con dobles enlaces)",
                "c. Insaturados (con triples enlaces)",
                "d. Aromáticos"
            ], 
            correct: "a" 
        },
        { 
            text: "El nombre IUPAC del compuesto CH₄ es:", 
            options: [
                "a. Metano",
                "b. Etano",
                "c. Propano",
                "d. Butano"
            ], 
            correct: "a" 
        },
        { 
            text: "El nombre IUPAC del compuesto CH₃-CH₃ es:", 
            options: [
                "a. Metano",
                "b. Etano",
                "c. Propano",
                "d. Butano"
            ], 
            correct: "b" 
        },
        { 
            text: "El nombre IUPAC del compuesto CH₃-CH₂-CH₃ es:", 
            options: [
                "a. Metano",
                "b. Etano",
                "c. Propano",
                "d. Butano"
            ], 
            correct: "c" 
        },
        { 
            text: "El nombre IUPAC del compuesto CH₃-CH₂-CH₂-CH₃ es:", 
            options: [
                "a. Metano",
                "b. Etano",
                "c. Propano",
                "d. Butano"
            ], 
            correct: "d" 
        },
        { 
            text: "El grupo alquilo -CH₃ se denomina:", 
            options: [
                "a. Metil",
                "b. Etil",
                "c. Propil",
                "d. Butil"
            ], 
            correct: "a" 
        },
        { 
            text: "El grupo alquilo -CH₂-CH₃ se denomina:", 
            options: [
                "a. Metil",
                "b. Etil",
                "c. Propil",
                "d. Butil"
            ], 
            correct: "b" 
        },
        { 
            text: "El nombre IUPAC del compuesto CH₃-CH(CH₃)-CH₃ es:", 
            options: [
                "a. Butano",
                "b. 2-Metilpropano",
                "c. 2-Metilbutano",
                "d. Pentano"
            ], 
            correct: "b" 
        },

        // Alquenos
        { 
            text: "La fórmula general de los alquenos es:", 
            options: [
                "a. CₙH₂ₙ",
                "b. CₙH₂ₙ₊₂",
                "c. CₙH₂ₙ₋₂",
                "d. CₙHₙ"
            ], 
            correct: "a" 
        },
        { 
            text: "Los alquenos son hidrocarburos que contienen:", 
            options: [
                "a. Solo enlaces simples",
                "b. Al menos un doble enlace C=C",
                "c. Al menos un triple enlace C≡C",
                "d. Un anillo de benceno"
            ], 
            correct: "b" 
        },
        { 
            text: "La terminación IUPAC para los alquenos es:", 
            options: [
                "a. -ano",
                "b. -eno",
                "c. -ino",
                "d. -ol"
            ], 
            correct: "b" 
        },
        { 
            text: "El nombre IUPAC del compuesto CH₂=CH₂ es:", 
            options: [
                "a. Etano",
                "b. Eteno",
                "c. Etino",
                "d. Cicloetano"
            ], 
            correct: "b" 
        },
        { 
            text: "El nombre IUPAC del compuesto CH₃-CH=CH₂ es:", 
            options: [
                "a. Propano",
                "b. Propeno",
                "c. Propino",
                "d. Ciclopropano"
            ], 
            correct: "b" 
        },
        { 
            text: "El nombre IUPAC del compuesto CH₃-CH₂-CH=CH₂ es:", 
            options: [
                "a. 1-Buteno",
                "b. 2-Buteno",
                "c. Butano",
                "d. Butino"
            ], 
            correct: "a" 
        },

        // Alquinos
        { 
            text: "La fórmula general de los alquinos es:", 
            options: [
                "a. CₙH₂ₙ",
                "b. CₙH₂ₙ₊₂",
                "c. CₙH₂ₙ₋₂",
                "d. CₙHₙ"
            ], 
            correct: "c" 
        },
        { 
            text: "Los alquinos son hidrocarburos que contienen:", 
            options: [
                "a. Solo enlaces simples",
                "b. Al menos un doble enlace C=C",
                "c. Al menos un triple enlace C≡C",
                "d. Un anillo de benceno"
            ], 
            correct: "c" 
        },
        { 
            text: "La terminación IUPAC para los alquinos es:", 
            options: [
                "a. -ano",
                "b. -eno",
                "c. -ino",
                "d. -ol"
            ], 
            correct: "c" 
        },
        { 
            text: "El nombre IUPAC del compuesto CH≡CH es:", 
            options: [
                "a. Etano",
                "b. Eteno",
                "c. Etino",
                "d. Cicloetano"
            ], 
            correct: "c" 
        },
        { 
            text: "El nombre IUPAC del compuesto CH₃-C≡CH es:", 
            options: [
                "a. Propano",
                "b. Propeno",
                "c. Propino",
                "d. Ciclopropano"
            ], 
            correct: "c" 
        },

        // Cicloalcanos
        { 
            text: "La fórmula general de los cicloalcanos es:", 
            options: [
                "a. CₙH₂ₙ",
                "b. CₙH₂ₙ₊₂",
                "c. CₙH₂ₙ₋₂",
                "d. CₙHₙ"
            ], 
            correct: "a" 
        },
        { 
            text: "El prefijo que se utiliza para nombrar cicloalcanos es:", 
            options: [
                "a. ciclo-",
                "b. iso-",
                "c. neo-",
                "d. sec-"
            ], 
            correct: "a" 
        },
        { 
            text: "El nombre IUPAC del compuesto (anillo de 3 carbonos) es:", 
            options: [
                "a. Ciclopropano",
                "b. Ciclobutano",
                "c. Ciclopentano",
                "d. Ciclohexano"
            ], 
            correct: "a" 
        },
        { 
            text: "El nombre IUPAC del compuesto (anillo de 6 carbonos) es:", 
            options: [
                "a. Ciclopropano",
                "b. Ciclobutano",
                "c. Ciclopentano",
                "d. Ciclohexano"
            ], 
            correct: "d" 
        },

        // Aromáticos
        { 
            text: "El benceno tiene fórmula molecular:", 
            options: [
                "a. C₆H₆",
                "b. C₆H₁₂",
                "c. C₆H₁₄",
                "d. C₆H₄"
            ], 
            correct: "a" 
        },
        { 
            text: "Los compuestos aromáticos se caracterizan por:", 
            options: [
                "a. Tener enlaces simples",
                "b. Tener electrones deslocalizados en un anillo",
                "c. Tener triples enlaces",
                "d. Ser saturados"
            ], 
            correct: "b" 
        },
        { 
            text: "El tolueno es benceno con un grupo sustituyente:", 
            options: [
                "a. Metil (-CH₃)",
                "b. Etil (-CH₂CH₃)",
                "c. Cloro (-Cl)",
                "d. Nitro (-NO₂)"
            ], 
            correct: "a" 
        },

        // Isomería
        { 
            text: "Los isómeros son compuestos que tienen:", 
            options: [
                "a. La misma fórmula molecular pero diferente estructura",
                "b. Diferente fórmula molecular pero misma estructura",
                "c. La misma fórmula molecular y misma estructura",
                "d. Diferente fórmula molecular y diferente estructura"
            ], 
            correct: "a" 
        },
        { 
            text: "El butano (CH₃-CH₂-CH₂-CH₃) y el isobutano (CH₃-CH(CH₃)-CH₃) son:", 
            options: [
                "a. Isómeros estructurales",
                "b. Estereoisómeros",
                "c. Isótopos",
                "d. Isóbaros"
            ], 
            correct: "a" 
        },
        { 
            text: "Los isómeros cis-trans son un tipo de:", 
            options: [
                "a. Isómeros estructurales",
                "b. Estereoisómeros",
                "c. Isótopos",
                "d. Isóbaros"
            ], 
            correct: "b" 
        },

        // Representación
        { 
            text: "La fórmula molecular indica:", 
            options: [
                "a. El número y tipo de átomos en la molécula",
                "b. Cómo se acomodan los átomos en la molécula",
                "c. La estructura tridimensional",
                "d. El nombre del compuesto"
            ], 
            correct: "a" 
        },
        { 
            text: "La fórmula estructural indica:", 
            options: [
                "a. El número y tipo de átomos en la molécula",
                "b. Cómo se acomodan los átomos en la molécula",
                "c. La fórmula molecular",
                "d. El nombre del compuesto"
            ], 
            correct: "b" 
        },

        // Nomenclatura avanzada
        { 
            text: "El nombre IUPAC del compuesto CH₃-CH₂-CH(CH₃)-CH₂-CH₃ es:", 
            options: [
                "a. 2-Metilpentano",
                "b. 3-Metilpentano",
                "c. 2-Metilhexano",
                "d. 3-Metilhexano"
            ], 
            correct: "b" 
        },
        { 
            text: "El nombre IUPAC del compuesto CH₃-C(CH₃)₂-CH₃ es:", 
            options: [
                "a. 2-Metilpropano",
                "b. 2,2-Dimetilpropano",
                "c. 2-Metilbutano",
                "d. 2,2-Dimetilbutano"
            ], 
            correct: "b" 
        },
        { 
            text: "El nombre IUPAC del compuesto CH₂=CH-CH₂-CH₃ es:", 
            options: [
                "a. 1-Buteno",
                "b. 2-Buteno",
                "c. 1-Butino",
                "d. 2-Butino"
            ], 
            correct: "a" 
        },
        { 
            text: "El nombre IUPAC del compuesto CH₃-C≡C-CH₃ es:", 
            options: [
                "a. 1-Butino",
                "b. 2-Butino",
                "c. 1-Buteno",
                "d. 2-Buteno"
            ], 
            correct: "b" 
        },
        { 
            text: "El nombre IUPAC del compuesto CH₃-CH=CH-CH₂-CH₃ es:", 
            options: [
                "a. 1-Penteno",
                "b. 2-Penteno",
                "c. 3-Penteno",
                "d. Pentano"
            ], 
            correct: "b" 
        },
        { 
            text: "El nombre IUPAC del compuesto CH≡C-CH₂-CH₃ es:", 
            options: [
                "a. 1-Butino",
                "b. 2-Butino",
                "c. 1-Buteno",
                "d. 2-Buteno"
            ], 
            correct: "a" 
        },
        { 
            text: "El nombre IUPAC del compuesto (anillo de 5 carbonos con un doble enlace) es:", 
            options: [
                "a. Ciclopentano",
                "b. Ciclopenteno",
                "c. Ciclopentino",
                "d. Penteno"
            ], 
            correct: "b" 
        },
        { 
            text: "El nombre IUPAC del compuesto (anillo de 4 carbonos) es:", 
            options: [
                "a. Ciclopropano",
                "b. Ciclobutano",
                "c. Ciclopentano",
                "d. Ciclohexano"
            ], 
            correct: "b" 
        }
    ],

    // --- 30 ítems de Relación de Columnas ---
    match: [
        // Alcanos
        { description: "CH₄", correct: "Metano" },
        { description: "CH₃-CH₃", correct: "Etano" },
        { description: "CH₃-CH₂-CH₃", correct: "Propano" },
        { description: "CH₃-CH₂-CH₂-CH₃", correct: "Butano" },
        { description: "CH₃-CH₂-CH₂-CH₂-CH₃", correct: "Pentano" },
        { description: "CH₃-CH(CH₃)-CH₃", correct: "2-Metilpropano" },
        { description: "CH₃-CH₂-CH(CH₃)-CH₃", correct: "2-Metilbutano" },
        { description: "CH₃-C(CH₃)₂-CH₃", correct: "2,2-Dimetilpropano" },

        // Alquenos
        { description: "CH₂=CH₂", correct: "Eteno" },
        { description: "CH₂=CH-CH₃", correct: "Propeno" },
        { description: "CH₂=CH-CH₂-CH₃", correct: "1-Buteno" },
        { description: "CH₃-CH=CH-CH₃", correct: "2-Buteno" },
        { description: "CH₂=CH-CH₂-CH₂-CH₃", correct: "1-Penteno" },
        { description: "CH₃-CH=CH-CH₂-CH₃", correct: "2-Penteno" },

        // Alquinos
        { description: "CH≡CH", correct: "Etino" },
        { description: "CH≡C-CH₃", correct: "Propino" },
        { description: "CH≡C-CH₂-CH₃", correct: "1-Butino" },
        { description: "CH₃-C≡C-CH₃", correct: "2-Butino" },

        // Cicloalcanos
        { description: "Anillo de 3 carbonos (todos enlaces simples)", correct: "Ciclopropano" },
        { description: "Anillo de 4 carbonos (todos enlaces simples)", correct: "Ciclobutano" },
        { description: "Anillo de 5 carbonos (todos enlaces simples)", correct: "Ciclopentano" },
        { description: "Anillo de 6 carbonos (todos enlaces simples)", correct: "Ciclohexano" },

        // Aromáticos
        { description: "Hidrocarburo con anillo de 6 carbonos y electrones deslocalizados", correct: "Benceno" },
        { description: "Benceno con un grupo metil (-CH₃) como sustituyente", correct: "Tolueno" },

        // Tipos de hidrocarburos
        { description: "Hidrocarburo con solo enlaces simples", correct: "Alcano" },
        { description: "Hidrocarburo con al menos un doble enlace", correct: "Alqueno" },
        { description: "Hidrocarburo con al menos un triple enlace", correct: "Alquino" },
        { description: "Alcano en forma de anillo", correct: "Cicloalcano" },
        { description: "Compuesto con anillo de benceno", correct: "Aromático" }
    ],

// --- 30 preguntas de Escritura (Nomenclatura IUPAC) con SMILES ---
writing: [
    // Alcanos lineales
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "C", correct: "metano" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CC", correct: "etano" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCC", correct: "propano" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCCC", correct: "butano" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCCCC", correct: "pentano" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCCCCC", correct: "hexano" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCCCCCC", correct: "heptano" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCCCCCCC", correct: "octano" },

    // Alcanos ramificados
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CC(C)C", correct: "2-metilpropano" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCC(C)C", correct: "2-metilbutano" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CC(C)(C)C", correct: "2,2-dimetilpropano" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCC(C)CC", correct: "3-metilpentano" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CC(C)CCC", correct: "2-metilpentano" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCC(C)(C)CC", correct: "3,3-dimetilpentano" },

    // Alquenos
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "C=C", correct: "eteno" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "C=CC", correct: "propeno" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "C=CCC", correct: "1-buteno" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CC=CC", correct: "2-buteno" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "C=CCCC", correct: "1-penteno" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CC=CCC", correct: "2-penteno" },

    // Alquinos
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "C#C", correct: "etino" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "C#CC", correct: "propino" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "C#CCC", correct: "1-butino" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CC#CC", correct: "2-butino" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "C#CCCC", correct: "1-pentino" },

    // Cicloalcanos
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "C1CC1", correct: "ciclopropano" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "C1CCC1", correct: "ciclobutano" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "C1CCCC1", correct: "ciclopentano" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "C1CCCCC1", correct: "ciclohexano" },

    // Aromáticos
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "c1ccccc1", correct: "benceno" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "Cc1ccccc1", correct: "tolueno" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "Cc1ccc(C)cc1", correct: "1,2-dimetilbenceno" },

    // Combinados
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "C=C(C)CC", correct: "2-metil-1-buteno" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CC=CC(C)C", correct: "4-metil-2-penteno" },
    { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "C#CC(C)C", correct: "3-metil-1-butino" }
]
};

window.E7Config = E7Config;