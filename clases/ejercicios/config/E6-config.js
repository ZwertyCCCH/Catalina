// ============================================================
// E6-config.js - Configuración para Ejercicios Clase 6
// Química Inorgánica
// ============================================================

const E6Config = {
    claseNumero: 6,
    claseNombre: 'Química Inorgánica',

    // === CONFIGURACIÓN DE SECCIONES ===
    secciones: {
        multipleChoice: { 
            cantidad: 18, 
            titulo: "📌 I. Selección Múltiple",
            descripcion: "Selecciona la opción correcta para cada pregunta."
        },
        writing: { 
            cantidad: 36, 
            titulo: "✏️ II. Escribir Nombres",
            descripcion: "Escribe el nombre del compuesto según la nomenclatura indicada."
        },
        trueFalse: { 
            cantidad: 10, 
            titulo: "⚖️ III. Verdadero o Falso",
            descripcion: "Selecciona Verdadero (V) o Falso (F) para cada afirmación sobre clasificación de compuestos."
        }
    },

    // ===== POOL DE PREGUNTAS =====

    // --- 50 preguntas de Selección Múltiple (Conceptos) ---
    multipleChoice: [
        // Número de oxidación
        { 
            text: "El número de oxidación representa:", 
            options: [
                "a. El número de protones en el núcleo",
                "b. El número de electrones que un átomo recibe o pone a disposición al formar un compuesto",
                "c. El número de neutrones en el núcleo",
                "d. La masa atómica del elemento"
            ], 
            correct: "b" 
        },
        { 
            text: "El número de oxidación del oxígeno (O) en la mayoría de los compuestos es:", 
            options: [
                "a. +1",
                "b. -1",
                "c. -2",
                "d. 0"
            ], 
            correct: "c" 
        },
        { 
            text: "El número de oxidación del hidrógeno (H) en la mayoría de los compuestos es:", 
            options: [
                "a. +1",
                "b. -1",
                "c. 0",
                "d. +2"
            ], 
            correct: "a" 
        },
        { 
            text: "El número de oxidación del sodio (Na) en el NaCl es:", 
            options: [
                "a. +1",
                "b. -1",
                "c. 0",
                "d. +2"
            ], 
            correct: "a" 
        },
        { 
            text: "El número de oxidación del cloro (Cl) en el NaCl es:", 
            options: [
                "a. +1",
                "b. -1",
                "c. 0",
                "d. +2"
            ], 
            correct: "b" 
        },
        { 
            text: "La suma de los números de oxidación en un compuesto neutro es:", 
            options: [
                "a. 0",
                "b. 1",
                "c. -1",
                "d. Depende del compuesto"
            ], 
            correct: "a" 
        },

        // Nomenclatura
        { 
            text: "¿Qué organismo establece las reglas de nomenclatura química?", 
            options: [
                "a. UNESCO",
                "b. IUPAC",
                "c. OMS",
                "d. ONU"
            ], 
            correct: "b" 
        },
        { 
            text: "En la nomenclatura Stock, el número de oxidación se indica con:", 
            options: [
                "a. Prefijos (mono-, di-, tri-)",
                "b. Números romanos entre paréntesis",
                "c. Sufijos (oso, ico)",
                "d. Letras griegas"
            ], 
            correct: "b" 
        },
        { 
            text: "En la nomenclatura Sistemática, el número de oxidación se indica con:", 
            options: [
                "a. Prefijos numerales (mono-, di-, tri-)",
                "b. Números romanos entre paréntesis",
                "c. Sufijos (oso, ico)",
                "d. Letras griegas"
            ], 
            correct: "a" 
        },
        { 
            text: "En la nomenclatura Tradicional, el número de oxidación se indica con:", 
            options: [
                "a. Prefijos numerales (mono-, di-, tri-)",
                "b. Números romanos entre paréntesis",
                "c. Sufijos (oso, ico) y prefijos (hipo-, per-)",
                "d. Letras griegas"
            ], 
            correct: "c" 
        },

        // Compuestos binarios
        { 
            text: "Los compuestos binarios están formados por:", 
            options: [
                "a. Dos elementos",
                "b. Tres elementos",
                "c. Un elemento",
                "d. Cuatro elementos"
            ], 
            correct: "a" 
        },
        { 
            text: "Los compuestos ternarios están formados por:", 
            options: [
                "a. Dos elementos",
                "b. Tres elementos",
                "c. Un elemento",
                "d. Cuatro elementos"
            ], 
            correct: "b" 
        },
        { 
            text: "Un óxido básico está formado por:", 
            options: [
                "a. Metal + Oxígeno",
                "b. No metal + Oxígeno",
                "c. Metal + Hidrógeno",
                "d. No metal + Hidrógeno"
            ], 
            correct: "a" 
        },
        { 
            text: "Un óxido ácido está formado por:", 
            options: [
                "a. Metal + Oxígeno",
                "b. No metal + Oxígeno",
                "c. Metal + Hidrógeno",
                "d. No metal + Hidrógeno"
            ], 
            correct: "b" 
        },
        { 
            text: "Un hidruro metálico está formado por:", 
            options: [
                "a. Metal + Oxígeno",
                "b. No metal + Oxígeno",
                "c. Metal + Hidrógeno",
                "d. No metal + Hidrógeno"
            ], 
            correct: "c" 
        },
        { 
            text: "Un hidrácido está formado por:", 
            options: [
                "a. Metal + Oxígeno",
                "b. No metal + Oxígeno",
                "c. Metal + Hidrógeno",
                "d. No metal + Hidrógeno"
            ], 
            correct: "d" 
        },
        { 
            text: "Una sal binaria está formada por:", 
            options: [
                "a. Metal + Oxígeno",
                "b. No metal + Oxígeno",
                "c. Metal + No metal",
                "d. Metal + Hidrógeno"
            ], 
            correct: "c" 
        },

        // Compuestos ternarios
        { 
            text: "Un hidróxido está formado por:", 
            options: [
                "a. Metal + Oxígeno",
                "b. Metal + OH (grupo hidroxilo)",
                "c. No metal + Oxígeno + Hidrógeno",
                "d. Metal + No metal"
            ], 
            correct: "b" 
        },
        { 
            text: "Un oxácido está formado por:", 
            options: [
                "a. Metal + Oxígeno",
                "b. Metal + OH (grupo hidroxilo)",
                "c. No metal + Oxígeno + Hidrógeno",
                "d. Metal + No metal"
            ], 
            correct: "c" 
        },
        { 
            text: "Una sal oxisal está formada por:", 
            options: [
                "a. Metal + Oxígeno + No metal",
                "b. Metal + OH (grupo hidroxilo)",
                "c. No metal + Oxígeno + Hidrógeno",
                "d. Metal + No metal"
            ], 
            correct: "a" 
        },

        // Ejemplos de clasificación
        { 
            text: "El NaCl es un ejemplo de:", 
            options: [
                "a. Óxido",
                "b. Hidruro",
                "c. Sal binaria",
                "d. Hidróxido"
            ], 
            correct: "c" 
        },
        { 
            text: "El NaOH es un ejemplo de:", 
            options: [
                "a. Óxido",
                "b. Hidrácido",
                "c. Sal binaria",
                "d. Hidróxido"
            ], 
            correct: "d" 
        },
        { 
            text: "El H₂SO₄ es un ejemplo de:", 
            options: [
                "a. Óxido",
                "b. Hidrácido",
                "c. Oxácido",
                "d. Hidróxido"
            ], 
            correct: "c" 
        },
        { 
            text: "El Na₂SO₄ es un ejemplo de:", 
            options: [
                "a. Sal binaria",
                "b. Sal oxisal",
                "c. Oxácido",
                "d. Hidróxido"
            ], 
            correct: "b" 
        },
        { 
            text: "El CO₂ es un ejemplo de:", 
            options: [
                "a. Óxido básico",
                "b. Óxido ácido",
                "c. Hidrácido",
                "d. Sal binaria"
            ], 
            correct: "b" 
        },
        { 
            text: "El CaO es un ejemplo de:", 
            options: [
                "a. Óxido básico",
                "b. Óxido ácido",
                "c. Hidrácido",
                "d. Sal binaria"
            ], 
            correct: "a" 
        },
        { 
            text: "El HCl es un ejemplo de:", 
            options: [
                "a. Óxido",
                "b. Hidrácido",
                "c. Oxácido",
                "d. Sal binaria"
            ], 
            correct: "b" 
        },
        { 
            text: "El H₂O es un ejemplo de:", 
            options: [
                "a. Óxido (hidruro no metálico)",
                "b. Hidrácido",
                "c. Oxácido",
                "d. Sal binaria"
            ], 
            correct: "a" 
        },
        { 
            text: "El CaS es un ejemplo de:", 
            options: [
                "a. Óxido",
                "b. Hidrácido",
                "c. Sal binaria",
                "d. Hidróxido"
            ], 
            correct: "c" 
        },
        { 
            text: "El AlCl₃ es un ejemplo de:", 
            options: [
                "a. Óxido",
                "b. Hidrácido",
                "c. Sal binaria",
                "d. Hidróxido"
            ], 
            correct: "c" 
        },
        { 
            text: "El Fe₂O₃ es un ejemplo de:", 
            options: [
                "a. Óxido básico",
                "b. Óxido ácido",
                "c. Hidrácido",
                "d. Sal binaria"
            ], 
            correct: "a" 
        },
        { 
            text: "El KMnO₄ es un ejemplo de:", 
            options: [
                "a. Sal binaria",
                "b. Sal oxisal",
                "c. Oxácido",
                "d. Hidróxido"
            ], 
            correct: "b" 
        },

        // Nomenclatura Stock
        { 
            text: "El nombre Stock del Fe₂O₃ es:", 
            options: [
                "a. Óxido de hierro (II)",
                "b. Óxido de hierro (III)",
                "c. Óxido ferroso",
                "d. Óxido férrico"
            ], 
            correct: "b" 
        },
        { 
            text: "El nombre Stock del Cu₂O es:", 
            options: [
                "a. Óxido de cobre (I)",
                "b. Óxido de cobre (II)",
                "c. Óxido cuproso",
                "d. Óxido cúprico"
            ], 
            correct: "a" 
        },
        { 
            text: "El nombre Stock del CuO es:", 
            options: [
                "a. Óxido de cobre (I)",
                "b. Óxido de cobre (II)",
                "c. Óxido cuproso",
                "d. Óxido cúprico"
            ], 
            correct: "b" 
        },
        { 
            text: "El nombre Stock del MnO₂ es:", 
            options: [
                "a. Óxido de manganeso (II)",
                "b. Óxido de manganeso (III)",
                "c. Óxido de manganeso (IV)",
                "d. Óxido de manganeso (V)"
            ], 
            correct: "c" 
        },
        { 
            text: "El nombre Stock del PbO₂ es:", 
            options: [
                "a. Óxido de plomo (II)",
                "b. Óxido de plomo (III)",
                "c. Óxido de plomo (IV)",
                "d. Óxido de plomo (V)"
            ], 
            correct: "c" 
        },

        // Fórmulas
        { 
            text: "La fórmula del óxido de aluminio (III) es:", 
            options: [
                "a. AlO",
                "b. Al₂O₃",
                "c. AlO₂",
                "d. Al₃O₂"
            ], 
            correct: "b" 
        },
        { 
            text: "La fórmula del cloruro de sodio es:", 
            options: [
                "a. NaCl",
                "b. NaCl₂",
                "c. Na₂Cl",
                "d. NaCl₃"
            ], 
            correct: "a" 
        },
        { 
            text: "La fórmula del hidróxido de calcio es:", 
            options: [
                "a. CaOH",
                "b. Ca(OH)₂",
                "c. Ca₂OH",
                "d. Ca(OH)₃"
            ], 
            correct: "b" 
        },

        // Clasificación general
        { 
            text: "¿Cuál de los siguientes es un compuesto binario?", 
            options: [
                "a. NaOH",
                "b. H₂SO₄",
                "c. NaCl",
                "d. Na₂SO₄"
            ], 
            correct: "c" 
        },
        { 
            text: "¿Cuál de los siguientes es un compuesto ternario?", 
            options: [
                "a. NaCl",
                "b. CaO",
                "c. H₂SO₄",
                "d. HCl"
            ], 
            correct: "c" 
        },
        { 
            text: "Los hidróxidos son compuestos que contienen el grupo funcional:", 
            options: [
                "a. OH⁻",
                "b. CO₃²⁻",
                "c. SO₄²⁻",
                "d. Cl⁻"
            ], 
            correct: "a" 
        },

        // Números de oxidación comunes
        { 
            text: "El número de oxidación del sodio (Na) es siempre:", 
            options: [
                "a. +1",
                "b. +2",
                "c. -1",
                "d. 0"
            ], 
            correct: "a" 
        },
        { 
            text: "El número de oxidación del potasio (K) es siempre:", 
            options: [
                "a. +1",
                "b. +2",
                "c. -1",
                "d. 0"
            ], 
            correct: "a" 
        },
        { 
            text: "El número de oxidación del calcio (Ca) es siempre:", 
            options: [
                "a. +1",
                "b. +2",
                "c. -1",
                "d. 0"
            ], 
            correct: "b" 
        },
        { 
            text: "El número de oxidación del magnesio (Mg) es siempre:", 
            options: [
                "a. +1",
                "b. +2",
                "c. -1",
                "d. 0"
            ], 
            correct: "b" 
        },
        { 
            text: "El número de oxidación del aluminio (Al) es siempre:", 
            options: [
                "a. +1",
                "b. +2",
                "c. +3",
                "d. -1"
            ], 
            correct: "c" 
        },
        { 
            text: "El número de oxidación del cloro (Cl) en los cloruros es siempre:", 
            options: [
                "a. +1",
                "b. -1",
                "c. +2",
                "d. -2"
            ], 
            correct: "b" 
        },
        { 
            text: "El número de oxidación del oxígeno (O) en los óxidos es:", 
            options: [
                "a. +1",
                "b. -1",
                "c. -2",
                "d. 0"
            ], 
            correct: "c" 
        },
        { 
            text: "El número de oxidación del nitrógeno (N) en los nitruros es:", 
            options: [
                "a. +1",
                "b. -1",
                "c. -3",
                "d. +3"
            ], 
            correct: "c" 
        }
    ],

    // ============================================================
    // --- 40 preguntas de Nomenclatura Stock ---
    writingStock: [
        { prompt: "Fe₂O₃ → Nomenclatura Stock:", correct: "óxido de hierro (III)" },
        { prompt: "FeO → Nomenclatura Stock:", correct: "óxido de hierro (II)" },
        { prompt: "Cu₂O → Nomenclatura Stock:", correct: "óxido de cobre (I)" },
        { prompt: "CuO → Nomenclatura Stock:", correct: "óxido de cobre (II)" },
        { prompt: "PbO₂ → Nomenclatura Stock:", correct: "óxido de plomo (IV)" },
        { prompt: "PbO → Nomenclatura Stock:", correct: "óxido de plomo (II)" },
        { prompt: "MnO₂ → Nomenclatura Stock:", correct: "óxido de manganeso (IV)" },
        { prompt: "SnO₂ → Nomenclatura Stock:", correct: "óxido de estaño (IV)" },
        { prompt: "SnO → Nomenclatura Stock:", correct: "óxido de estaño (II)" },
        { prompt: "HgO → Nomenclatura Stock:", correct: "óxido de mercurio (II)" },
        { prompt: "Ag₂O → Nomenclatura Stock:", correct: "óxido de plata (I)" },
        { prompt: "Na₂O → Nomenclatura Stock:", correct: "óxido de sodio" },
        { prompt: "FeCl₂ → Nomenclatura Stock:", correct: "cloruro de hierro (II)" },
        { prompt: "FeCl₃ → Nomenclatura Stock:", correct: "cloruro de hierro (III)" },
        { prompt: "CuCl → Nomenclatura Stock:", correct: "cloruro de cobre (I)" },
        { prompt: "CuCl₂ → Nomenclatura Stock:", correct: "cloruro de cobre (II)" },
        { prompt: "SnCl₂ → Nomenclatura Stock:", correct: "cloruro de estaño (II)" },
        { prompt: "SnCl₄ → Nomenclatura Stock:", correct: "cloruro de estaño (IV)" },
        { prompt: "PbCl₂ → Nomenclatura Stock:", correct: "cloruro de plomo (II)" },
        { prompt: "PbCl₄ → Nomenclatura Stock:", correct: "cloruro de plomo (IV)" },
        { prompt: "Fe₂(SO₄)₃ → Nomenclatura Stock:", correct: "sulfato de hierro (III)" },
        { prompt: "CuSO₄ → Nomenclatura Stock:", correct: "sulfato de cobre (II)" },
        { prompt: "MnSO₄ → Nomenclatura Stock:", correct: "sulfato de manganeso (II)" },
        { prompt: "Fe(OH)₂ → Nomenclatura Stock:", correct: "hidróxido de hierro (II)" },
        { prompt: "Fe(OH)₃ → Nomenclatura Stock:", correct: "hidróxido de hierro (III)" },
        { prompt: "CuOH → Nomenclatura Stock:", correct: "hidróxido de cobre (I)" },
        { prompt: "Cu(OH)₂ → Nomenclatura Stock:", correct: "hidróxido de cobre (II)" },
        { prompt: "Sn(OH)₂ → Nomenclatura Stock:", correct: "hidróxido de estaño (II)" },
        { prompt: "Sn(OH)₄ → Nomenclatura Stock:", correct: "hidróxido de estaño (IV)" },
        { prompt: "Pb(OH)₂ → Nomenclatura Stock:", correct: "hidróxido de plomo (II)" },
        { prompt: "Pb(OH)₄ → Nomenclatura Stock:", correct: "hidróxido de plomo (IV)" },
        { prompt: "Hg₂Cl₂ → Nomenclatura Stock:", correct: "cloruro de mercurio (I)" },
        { prompt: "HgCl₂ → Nomenclatura Stock:", correct: "cloruro de mercurio (II)" },
        { prompt: "AuCl → Nomenclatura Stock:", correct: "cloruro de oro (I)" },
        { prompt: "AuCl₃ → Nomenclatura Stock:", correct: "cloruro de oro (III)" },
        { prompt: "PtCl₂ → Nomenclatura Stock:", correct: "cloruro de platino (II)" },
        { prompt: "PtCl₄ → Nomenclatura Stock:", correct: "cloruro de platino (IV)" },
        { prompt: "CrCl₂ → Nomenclatura Stock:", correct: "cloruro de cromo (II)" },
        { prompt: "CrCl₃ → Nomenclatura Stock:", correct: "cloruro de cromo (III)" },
        { prompt: "VCl₂ → Nomenclatura Stock:", correct: "cloruro de vanadio (II)" }
    ],

    // --- 40 preguntas de Nomenclatura Sistemática ---
    writingSistematica: [
        { prompt: "CO₂ → Nomenclatura Sistemática:", correct: "dióxido de carbono" },
        { prompt: "SO₂ → Nomenclatura Sistemática:", correct: "dióxido de azufre" },
        { prompt: "SO₃ → Nomenclatura Sistemática:", correct: "trióxido de azufre" },
        { prompt: "NO₂ → Nomenclatura Sistemática:", correct: "dióxido de nitrógeno" },
        { prompt: "N₂O₅ → Nomenclatura Sistemática:", correct: "pentóxido de dinitrógeno" },
        { prompt: "N₂O₃ → Nomenclatura Sistemática:", correct: "trióxido de dinitrógeno" },
        { prompt: "P₂O₅ → Nomenclatura Sistemática:", correct: "pentóxido de difósforo" },
        { prompt: "Cl₂O₇ → Nomenclatura Sistemática:", correct: "heptóxido de dicloro" },
        { prompt: "Cl₂O → Nomenclatura Sistemática:", correct: "monóxido de dicloro" },
        { prompt: "Cl₂O₃ → Nomenclatura Sistemática:", correct: "trióxido de dicloro" },
        { prompt: "Cl₂O₅ → Nomenclatura Sistemática:", correct: "pentóxido de dicloro" },
        { prompt: "N₂O → Nomenclatura Sistemática:", correct: "monóxido de dinitrógeno" },
        { prompt: "NO → Nomenclatura Sistemática:", correct: "monóxido de nitrógeno" },
        { prompt: "CO → Nomenclatura Sistemática:", correct: "monóxido de carbono" },
        { prompt: "SiO₂ → Nomenclatura Sistemática:", correct: "dióxido de silicio" },
        { prompt: "P₂O₃ → Nomenclatura Sistemática:", correct: "trióxido de difósforo" },
        { prompt: "As₂O₅ → Nomenclatura Sistemática:", correct: "pentóxido de diarsénico" },
        { prompt: "Sb₂O₅ → Nomenclatura Sistemática:", correct: "pentóxido de diantimonio" },
        { prompt: "Br₂O₇ → Nomenclatura Sistemática:", correct: "heptóxido de dibromo" },
        { prompt: "I₂O₅ → Nomenclatura Sistemática:", correct: "pentóxido de diyodo" },
        { prompt: "Na₂O → Nomenclatura Sistemática:", correct: "monóxido de disodio" },
        { prompt: "MgO → Nomenclatura Sistemática:", correct: "monóxido de magnesio" },
        { prompt: "Al₂O₃ → Nomenclatura Sistemática:", correct: "trióxido de dialuminio" },
        { prompt: "CaO → Nomenclatura Sistemática:", correct: "monóxido de calcio" },
        { prompt: "Fe₂O₃ → Nomenclatura Sistemática:", correct: "trióxido de dihierro" },
        { prompt: "FeO → Nomenclatura Sistemática:", correct: "monóxido de hierro" },
        { prompt: "Cu₂O → Nomenclatura Sistemática:", correct: "monóxido de dicobre" },
        { prompt: "CuO → Nomenclatura Sistemática:", correct: "monóxido de cobre" },
        { prompt: "PbO₂ → Nomenclatura Sistemática:", correct: "dióxido de plomo" },
        { prompt: "PbO → Nomenclatura Sistemática:", correct: "monóxido de plomo" },
        { prompt: "MnO₂ → Nomenclatura Sistemática:", correct: "dióxido de manganeso" },
        { prompt: "SnO₂ → Nomenclatura Sistemática:", correct: "dióxido de estaño" },
        { prompt: "SnO → Nomenclatura Sistemática:", correct: "monóxido de estaño" },
        { prompt: "HgO → Nomenclatura Sistemática:", correct: "monóxido de mercurio" },
        { prompt: "Ag₂O → Nomenclatura Sistemática:", correct: "monóxido de diplata" },
        { prompt: "Li₂O → Nomenclatura Sistemática:", correct: "monóxido de dilitio" },
        { prompt: "K₂O → Nomenclatura Sistemática:", correct: "monóxido de dipotasio" },
        { prompt: "Rb₂O → Nomenclatura Sistemática:", correct: "monóxido de dirubidio" },
        { prompt: "Cs₂O → Nomenclatura Sistemática:", correct: "monóxido de dicesio" },
        { prompt: "BeO → Nomenclatura Sistemática:", correct: "monóxido de berilio" }
    ],

    // --- 40 preguntas de Nomenclatura Tradicional ---
    writingTradicional: [
        { prompt: "Fe₂O₃ → Nomenclatura Tradicional:", correct: "óxido férrico" },
        { prompt: "FeO → Nomenclatura Tradicional:", correct: "óxido ferroso" },
        { prompt: "Cu₂O → Nomenclatura Tradicional:", correct: "óxido cuproso" },
        { prompt: "CuO → Nomenclatura Tradicional:", correct: "óxido cúprico" },
        { prompt: "PbO₂ → Nomenclatura Tradicional:", correct: "óxido plúmbico" },
        { prompt: "PbO → Nomenclatura Tradicional:", correct: "óxido plumboso" },
        { prompt: "MnO₂ → Nomenclatura Tradicional:", correct: "óxido mangánico" },
        { prompt: "MnO → Nomenclatura Tradicional:", correct: "óxido manganoso" },
        { prompt: "SnO₂ → Nomenclatura Tradicional:", correct: "óxido estánnico" },
        { prompt: "SnO → Nomenclatura Tradicional:", correct: "óxido estannoso" },
        { prompt: "HgO → Nomenclatura Tradicional:", correct: "óxido mercúrico" },
        { prompt: "Hg₂O → Nomenclatura Tradicional:", correct: "óxido mercurioso" },
        { prompt: "Ag₂O → Nomenclatura Tradicional:", correct: "óxido argéntico" },
        { prompt: "FeCl₂ → Nomenclatura Tradicional:", correct: "cloruro ferroso" },
        { prompt: "FeCl₃ → Nomenclatura Tradicional:", correct: "cloruro férrico" },
        { prompt: "CuCl → Nomenclatura Tradicional:", correct: "cloruro cuproso" },
        { prompt: "CuCl₂ → Nomenclatura Tradicional:", correct: "cloruro cúprico" },
        { prompt: "SnCl₂ → Nomenclatura Tradicional:", correct: "cloruro estannoso" },
        { prompt: "SnCl₄ → Nomenclatura Tradicional:", correct: "cloruro estánnico" },
        { prompt: "PbCl₂ → Nomenclatura Tradicional:", correct: "cloruro plumboso" },
        { prompt: "PbCl₄ → Nomenclatura Tradicional:", correct: "cloruro plúmbico" },
        { prompt: "Fe(OH)₂ → Nomenclatura Tradicional:", correct: "hidróxido ferroso" },
        { prompt: "Fe(OH)₃ → Nomenclatura Tradicional:", correct: "hidróxido férrico" },
        { prompt: "CuOH → Nomenclatura Tradicional:", correct: "hidróxido cuproso" },
        { prompt: "Cu(OH)₂ → Nomenclatura Tradicional:", correct: "hidróxido cúprico" },
        { prompt: "Sn(OH)₂ → Nomenclatura Tradicional:", correct: "hidróxido estannoso" },
        { prompt: "Sn(OH)₄ → Nomenclatura Tradicional:", correct: "hidróxido estánnico" },
        { prompt: "Pb(OH)₂ → Nomenclatura Tradicional:", correct: "hidróxido plumboso" },
        { prompt: "Pb(OH)₄ → Nomenclatura Tradicional:", correct: "hidróxido plúmbico" },
        { prompt: "HgCl₂ → Nomenclatura Tradicional:", correct: "cloruro mercúrico" },
        { prompt: "Hg₂Cl₂ → Nomenclatura Tradicional:", correct: "cloruro mercurioso" },
        { prompt: "AuCl → Nomenclatura Tradicional:", correct: "cloruro auroso" },
        { prompt: "AuCl₃ → Nomenclatura Tradicional:", correct: "cloruro áurico" },
        { prompt: "PtCl₂ → Nomenclatura Tradicional:", correct: "cloruro platínoso" },
        { prompt: "PtCl₄ → Nomenclatura Tradicional:", correct: "cloruro platínico" },
        { prompt: "CrCl₂ → Nomenclatura Tradicional:", correct: "cloruro cromoso" },
        { prompt: "CrCl₃ → Nomenclatura Tradicional:", correct: "cloruro crómico" },
        { prompt: "VCl₂ → Nomenclatura Tradicional:", correct: "cloruro vanadoso" },
        { prompt: "VCl₃ → Nomenclatura Tradicional:", correct: "cloruro vanádico" },
        { prompt: "MnCl₂ → Nomenclatura Tradicional:", correct: "cloruro manganoso" }
    ],

    // --- 40 afirmaciones de Verdadero o Falso (Solo Clasificación) ---
    trueFalse: [
        // Clasificación de compuestos
        { text: "El NaCl es un compuesto binario (sal binaria).", correct: "V" },
        { text: "El NaCl es un compuesto ternario (sal oxisal).", correct: "F" },
        { text: "El NaOH es un compuesto ternario (hidróxido).", correct: "V" },
        { text: "El NaOH es un compuesto binario (sal binaria).", correct: "F" },
        { text: "El H₂SO₄ es un compuesto ternario (oxácido).", correct: "V" },
        { text: "El H₂SO₄ es un compuesto binario (hidrácido).", correct: "F" },
        { text: "El Na₂SO₄ es un compuesto ternario (sal oxisal).", correct: "V" },
        { text: "El Na₂SO₄ es un compuesto binario (sal binaria).", correct: "F" },
        { text: "El CO₂ es un compuesto binario (óxido ácido).", correct: "V" },
        { text: "El CO₂ es un compuesto ternario (oxácido).", correct: "F" },
        { text: "El CaO es un compuesto binario (óxido básico).", correct: "V" },
        { text: "El CaO es un compuesto ternario (hidróxido).", correct: "F" },
        { text: "El HCl es un compuesto binario (hidrácido).", correct: "V" },
        { text: "El HCl es un compuesto ternario (oxácido).", correct: "F" },
        { text: "El H₂O es un compuesto binario (óxido).", correct: "V" },
        { text: "El H₂O es un compuesto ternario (hidróxido).", correct: "F" },
        { text: "El CaS es un compuesto binario (sal binaria).", correct: "V" },
        { text: "El CaS es un compuesto ternario (sal oxisal).", correct: "F" },
        { text: "El AlCl₃ es un compuesto binario (sal binaria).", correct: "V" },
        { text: "El AlCl₃ es un compuesto ternario (hidróxido).", correct: "F" },
        { text: "El Fe₂O₃ es un compuesto binario (óxido básico).", correct: "V" },
        { text: "El Fe₂O₃ es un compuesto ternario (sal oxisal).", correct: "F" },
        { text: "El KMnO₄ es un compuesto ternario (sal oxisal).", correct: "V" },
        { text: "El KMnO₄ es un compuesto binario (sal binaria).", correct: "F" },
        { text: "El HNO₃ es un compuesto ternario (oxácido).", correct: "V" },
        { text: "El HNO₃ es un compuesto binario (hidrácido).", correct: "F" },
        { text: "El LiH es un compuesto binario (hidruro metálico).", correct: "V" },
        { text: "El LiH es un compuesto ternario (hidróxido).", correct: "F" },

        // Clasificación por tipo
        { text: "Los óxidos básicos están formados por metal y oxígeno.", correct: "V" },
        { text: "Los óxidos básicos están formados por no metal y oxígeno.", correct: "F" },
        { text: "Los óxidos ácidos están formados por no metal y oxígeno.", correct: "V" },
        { text: "Los óxidos ácidos están formados por metal y oxígeno.", correct: "F" },
        { text: "Los hidruros metálicos están formados por metal e hidrógeno.", correct: "V" },
        { text: "Los hidruros metálicos están formados por no metal e hidrógeno.", correct: "F" },
        { text: "Los hidrácidos están formados por no metal e hidrógeno.", correct: "V" },
        { text: "Los hidrácidos están formados por metal e hidrógeno.", correct: "F" },
        { text: "Las sales binarias están formadas por metal y no metal.", correct: "V" },
        { text: "Las sales binarias están formadas por dos no metales.", correct: "F" },
        { text: "Los hidróxidos están formados por metal y grupo OH.", correct: "V" },
        { text: "Los hidróxidos están formados por no metal y grupo OH.", correct: "F" },
        { text: "Los oxácidos están formados por no metal, oxígeno e hidrógeno.", correct: "V" },
        { text: "Los oxácidos están formados por metal, oxígeno e hidrógeno.", correct: "F" },
        { text: "Las sales oxisales están formadas por metal, no metal y oxígeno.", correct: "V" },
        { text: "Las sales oxisales están formadas por dos metales y oxígeno.", correct: "F" }
    ]
};

window.E6Config = E6Config;