// ============================================================
// E5-config.js - Configuración para Ejercicios Clase 5
// Enlaces Químicos y Fuerzas Intermoleculares
// ============================================================

const E5Config = {
    claseNumero: 5,
    claseNombre: 'Enlaces Químicos y Fuerzas Intermoleculares',

    // === CONFIGURACIÓN DE SECCIONES ===
    secciones: {
        multipleChoice: { 
            cantidad: 12, 
            titulo: "📌 I. Selección Múltiple",
            descripcion: "Selecciona la opción correcta para cada pregunta."
        },
        writing: { 
            cantidad: 8, 
            titulo: "✏️ II. Escribir Nombres",
            descripcion: "Escriba según corresponda."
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
        // Conceptos básicos
        { 
            text: "¿Qué son los enlaces químicos?", 
            options: [
                "a. Fuerzas que mantienen unidos a los átomos",
                "b. Fuerzas que mantienen unidas a las moléculas",
                "c. Reacciones entre ácidos y bases",
                "d. Separación de iones en solución"
            ], 
            correct: "a" 
        },
        { 
            text: "¿Qué electrones participan en la formación de enlaces químicos?", 
            options: [
                "a. Electrones internos",
                "b. Electrones de valencia",
                "c. Electrones del núcleo",
                "d. Todos los electrones"
            ], 
            correct: "b" 
        },
        { 
            text: "¿Qué representa una estructura de Lewis?", 
            options: [
                "a. La estructura tridimensional de una molécula",
                "b. Los electrones de valencia de un átomo",
                "c. La masa molar de un compuesto",
                "d. Los números cuánticos de un electrón"
            ], 
            correct: "b" 
        },
        { 
            text: "Según la regla del octeto, los átomos tienden a:", 
            options: [
                "a. Perder todos sus electrones",
                "b. Ganar todos los electrones posibles",
                "c. Alcanzar 8 electrones en su capa de valencia",
                "d. Tener 2 electrones en su capa de valencia"
            ], 
            correct: "c" 
        },

        // Enlace iónico
        { 
            text: "El enlace iónico se forma entre:", 
            options: [
                "a. Dos no metales",
                "b. Un metal y un no metal",
                "c. Dos metales",
                "d. Un metal y un metaloide"
            ], 
            correct: "b" 
        },
        { 
            text: "¿Qué ocurre en un enlace iónico?", 
            options: [
                "a. Compartición de electrones",
                "b. Transferencia de electrones",
                "c. Compartición de protones",
                "d. Transferencia de neutrones"
            ], 
            correct: "b" 
        },
        { 
            text: "Los compuestos iónicos a temperatura ambiente son:", 
            options: [
                "a. Gases",
                "b. Líquidos",
                "c. Sólidos cristalinos",
                "d. Plásticos"
            ], 
            correct: "c" 
        },
        { 
            text: "Los compuestos iónicos conducen electricidad:", 
            options: [
                "a. En estado sólido",
                "b. En estado fundido o disueltos en agua",
                "c. En estado gaseoso",
                "d. Nunca conducen electricidad"
            ], 
            correct: "b" 
        },

        // Enlace covalente
        { 
            text: "El enlace covalente se forma entre:", 
            options: [
                "a. Dos metales",
                "b. Un metal y un no metal",
                "c. Dos no metales",
                "d. Un metal y un metaloide"
            ], 
            correct: "c" 
        },
        { 
            text: "¿Qué ocurre en un enlace covalente?", 
            options: [
                "a. Transferencia de electrones",
                "b. Compartición de electrones",
                "c. Transferencia de protones",
                "d. Compartición de neutrones"
            ], 
            correct: "b" 
        },
        { 
            text: "Un enlace covalente apolar se caracteriza por:", 
            options: [
                "a. Compartición equitativa de electrones",
                "b. Compartición no equitativa de electrones",
                "c. Transferencia completa de electrones",
                "d. Ausencia de electrones compartidos"
            ], 
            correct: "a" 
        },
        { 
            text: "Un enlace covalente polar se caracteriza por:", 
            options: [
                "a. Compartición equitativa de electrones",
                "b. Compartición no equitativa de electrones",
                "c. Transferencia completa de electrones",
                "d. Ausencia de electrones compartidos"
            ], 
            correct: "b" 
        },
        { 
            text: "¿Cuál de las siguientes moléculas tiene enlace covalente apolar?", 
            options: [
                "a. H₂O",
                "b. HCl",
                "c. O₂",
                "d. NH₃"
            ], 
            correct: "c" 
        },
        { 
            text: "¿Cuál de las siguientes moléculas tiene enlace covalente polar?", 
            options: [
                "a. O₂",
                "b. N₂",
                "c. H₂O",
                "d. CH₄"
            ], 
            correct: "c" 
        },
        { 
            text: "En un enlace covalente coordinado, los electrones compartidos provienen de:", 
            options: [
                "a. Ambos átomos por igual",
                "b. Un solo átomo",
                "c. El núcleo",
                "d. Los protones"
            ], 
            correct: "b" 
        },

        // Enlace metálico
        { 
            text: "El enlace metálico se establece entre:", 
            options: [
                "a. Dos no metales",
                "b. Un metal y un no metal",
                "c. Átomos metálicos",
                "d. Un metal y un metaloide"
            ], 
            correct: "c" 
        },
        { 
            text: "En el enlace metálico, los electrones de valencia:", 
            options: [
                "a. Están fijos en el núcleo",
                "b. Están deslocalizados (mar de electrones)",
                "c. Se transfieren a otros átomos",
                "d. No participan en el enlace"
            ], 
            correct: "b" 
        },
        { 
            text: "¿Por qué los metales son buenos conductores de electricidad?", 
            options: [
                "a. Porque tienen electrones fijos",
                "b. Porque tienen electrones deslocalizados que pueden moverse",
                "c. Porque no tienen electrones",
                "d. Porque son malos conductores"
            ], 
            correct: "b" 
        },

        // Fuerzas intermoleculares
        { 
            text: "Los puentes de hidrógeno son interacciones entre:", 
            options: [
                "a. Moléculas apolares",
                "b. Moléculas polares con H unido a O, N o F",
                "c. Iones y moléculas polares",
                "d. Metales y no metales"
            ], 
            correct: "b" 
        },
        { 
            text: "¿Cuál de las siguientes sustancias forma puentes de hidrógeno?", 
            options: [
                "a. CH₄",
                "b. H₂O",
                "c. O₂",
                "d. NaCl"
            ], 
            correct: "b" 
        },
        { 
            text: "Las fuerzas de London (dispersión) se presentan entre:", 
            options: [
                "a. Moléculas polares",
                "b. Moléculas apolares",
                "c. Iones",
                "d. Metales"
            ], 
            correct: "b" 
        },
        { 
            text: "Las fuerzas dipolo-dipolo se presentan entre:", 
            options: [
                "a. Moléculas apolares",
                "b. Moléculas polares",
                "c. Iones",
                "d. Metales"
            ], 
            correct: "b" 
        },
        { 
            text: "¿Qué tipo de fuerza intermolecular es la más fuerte?", 
            options: [
                "a. Fuerzas de London",
                "b. Dipolo-dipolo",
                "c. Puentes de hidrógeno",
                "d. Fuerzas ion-dipolo"
            ], 
            correct: "d" 
        },
        { 
            text: "El agua tiene un punto de ebullición relativamente alto debido a:", 
            options: [
                "a. Su baja masa molar",
                "b. Los puentes de hidrógeno entre sus moléculas",
                "c. Su enlace covalente apolar",
                "d. Su estructura cristalina"
            ], 
            correct: "b" 
        },

        // Diferencias entre enlaces
        { 
            text: "¿Qué tipo de enlace es más fuerte?", 
            options: [
                "a. Enlace iónico",
                "b. Enlace covalente",
                "c. Enlace metálico",
                "d. Puente de hidrógeno"
            ], 
            correct: "b" 
        },
        { 
            text: "Las fuerzas intermoleculares son más débiles que:", 
            options: [
                "a. Los enlaces químicos intramoleculares",
                "b. Las fuerzas nucleares",
                "c. Las fuerzas gravitacionales",
                "d. Las fuerzas magnéticas"
            ], 
            correct: "a" 
        },

        // Estructura de Lewis
        { 
            text: "¿Cuántos electrones de valencia tiene el oxígeno (O)?", 
            options: [
                "a. 2",
                "b. 4",
                "c. 6",
                "d. 8"
            ], 
            correct: "c" 
        },
        { 
            text: "¿Cuántos electrones de valencia tiene el cloro (Cl)?", 
            options: [
                "a. 1",
                "b. 5",
                "c. 7",
                "d. 8"
            ], 
            correct: "c" 
        },
        { 
            text: "¿Cuántos electrones de valencia tiene el carbono (C)?", 
            options: [
                "a. 2",
                "b. 4",
                "c. 6",
                "d. 8"
            ], 
            correct: "b" 
        },
        { 
            text: "¿Cuántos electrones de valencia tiene el nitrógeno (N)?", 
            options: [
                "a. 3",
                "b. 5",
                "c. 7",
                "d. 8"
            ], 
            correct: "b" 
        },

        // Propiedades de compuestos
        { 
            text: "Los compuestos iónicos tienen puntos de fusión:", 
            options: [
                "a. Bajos (menos de 100°C)",
                "b. Altos (mayores a 400°C)",
                "c. Muy bajos (menos de 0°C)",
                "d. Variables sin patrón"
            ], 
            correct: "b" 
        },
        { 
            text: "Los compuestos covalentes moleculares generalmente tienen puntos de fusión:", 
            options: [
                "a. Altos",
                "b. Bajos",
                "c. Muy altos",
                "d. Iguales a los iónicos"
            ], 
            correct: "b" 
        },
        { 
            text: "¿Qué tipo de compuesto es soluble en solventes polares como el agua?", 
            options: [
                "a. Compuestos iónicos",
                "b. Compuestos covalentes apolares",
                "c. Compuestos metálicos",
                "d. Gases nobles"
            ], 
            correct: "a" 
        },

        // Polaridad
        { 
            text: "Una molécula polar tiene:", 
            options: [
                "a. Distribución uniforme de carga",
                "b. Un extremo positivo y otro negativo (dipolo)",
                "c. Carga neta positiva",
                "d. Carga neta negativa"
            ], 
            correct: "b" 
        },
        { 
            text: "¿Cuál de las siguientes moléculas es polar?", 
            options: [
                "a. CO₂",
                "b. CH₄",
                "c. H₂O",
                "d. O₂"
            ], 
            correct: "c" 
        },
        { 
            text: "¿Cuál de las siguientes moléculas es apolar?", 
            options: [
                "a. H₂O",
                "b. HCl",
                "c. CH₄",
                "d. NH₃"
            ], 
            correct: "c" 
        },

        // Resumen
        { 
            text: "El orden de fuerza de las fuerzas intermoleculares (de mayor a menor) es:", 
            options: [
                "a. London > dipolo-dipolo > puente de H",
                "b. Puente de H > dipolo-dipolo > London",
                "c. Dipolo-dipolo > London > puente de H",
                "d. London > puente de H > dipolo-dipolo"
            ], 
            correct: "b" 
        },
        { 
            text: "¿Qué tipo de enlace se forma entre el sodio (Na) y el cloro (Cl)?", 
            options: [
                "a. Covalente polar",
                "b. Covalente apolar",
                "c. Iónico",
                "d. Metálico"
            ], 
            correct: "c" 
        },
        { 
            text: "¿Qué tipo de enlace se forma entre dos átomos de hidrógeno (H₂)?", 
            options: [
                "a. Covalente polar",
                "b. Covalente apolar",
                "c. Iónico",
                "d. Metálico"
            ], 
            correct: "b" 
        }
    ],

    // --- 30 preguntas de Escritura ---
    writing: [
        // Tipos de enlace
        { prompt: "Tipo de enlace que se forma entre un metal y un no metal:", correct: "iónico" },
        { prompt: "Tipo de enlace que se forma entre dos no metales:", correct: "covalente" },
        { prompt: "Tipo de enlace que se forma entre átomos metálicos:", correct: "metálico" },
        { prompt: "Tipo de enlace covalente con compartición equitativa de electrones:", correct: "apolar" },
        { prompt: "Tipo de enlace covalente con compartición no equitativa de electrones:", correct: "polar" },
        { prompt: "Tipo de enlace covalente donde los electrones provienen de un solo átomo:", correct: "coordinado" },

        // Fuerzas intermoleculares
        { prompt: "Fuerza intermolecular entre moléculas polares con H unido a O, N o F:", correct: "puente de hidrógeno" },
        { prompt: "Fuerza intermolecular entre moléculas polares:", correct: "dipolo-dipolo" },
        { prompt: "Fuerza intermolecular entre moléculas apolares:", correct: "London" },
        { prompt: "Fuerza intermolecular entre un ion y una molécula polar:", correct: "ion-dipolo" },

        // Conceptos generales
        { prompt: "Partículas que participan en los enlaces químicos:", correct: "electrones de valencia" },
        { prompt: "Regla que establece que los átomos tienden a tener 8 electrones en su capa de valencia:", correct: "regla del octeto" },
        { prompt: "Representación de los electrones de valencia de un átomo:", correct: "estructura de Lewis" },
        { prompt: "Ión con carga positiva:", correct: "catión" },
        { prompt: "Ión con carga negativa:", correct: "anión" },
        { prompt: "Compuesto formado por la unión de un metal y un no metal:", correct: "sal" },
        { prompt: "Compuesto formado por la unión de dos no metales:", correct: "compuesto covalente" },
        { prompt: "Tipo de enlace que explica la conductividad eléctrica de los metales:", correct: "metálico" },

        // Propiedades y ejemplos
        { prompt: "Fuerza intermolecular responsable del alto punto de ebullición del agua:", correct: "puente de hidrógeno" },
        { prompt: "Tipo de enlace en la molécula de NaCl:", correct: "iónico" },
        { prompt: "Tipo de enlace en la molécula de O₂:", correct: "covalente apolar" },
        { prompt: "Tipo de enlace en la molécula de H₂O:", correct: "covalente polar" },
        { prompt: "Tipo de enlace en el metal hierro (Fe):", correct: "metálico" },

        // Estructura de Lewis
        { prompt: "Número de electrones de valencia del oxígeno (O):", correct: "6" },
        { prompt: "Número de electrones de valencia del cloro (Cl):", correct: "7" },
        { prompt: "Número de electrones de valencia del carbono (C):", correct: "4" },
        { prompt: "Número de electrones de valencia del nitrógeno (N):", correct: "5" },
        { prompt: "Número de electrones de valencia del sodio (Na):", correct: "1" }
    ],

    // --- 30 afirmaciones de Verdadero o Falso ---
    trueFalse: [
        // Conceptos básicos
        { text: "Los enlaces químicos son fuerzas que mantienen unidos a los átomos.", correct: "V" },
        { text: "Solo los electrones internos participan en la formación de enlaces químicos.", correct: "F" },
        { text: "La regla del octeto establece que los átomos tienden a tener 8 electrones en su capa de valencia.", correct: "V" },
        { text: "La estructura de Lewis representa los electrones de valencia de un átomo.", correct: "V" },

        // Enlace iónico
        { text: "El enlace iónico se forma entre dos no metales.", correct: "F" },
        { text: "En el enlace iónico ocurre transferencia de electrones.", correct: "V" },
        { text: "Los compuestos iónicos son sólidos cristalinos a temperatura ambiente.", correct: "V" },
        { text: "Los compuestos iónicos conducen electricidad en estado sólido.", correct: "F" },
        { text: "El NaCl es un compuesto iónico.", correct: "V" },

        // Enlace covalente
        { text: "El enlace covalente se forma entre un metal y un no metal.", correct: "F" },
        { text: "En el enlace covalente ocurre compartición de electrones.", correct: "V" },
        { text: "Un enlace covalente apolar tiene compartición equitativa de electrones.", correct: "V" },
        { text: "Un enlace covalente polar tiene compartición no equitativa de electrones.", correct: "V" },
        { text: "La molécula de O₂ tiene enlace covalente polar.", correct: "F" },
        { text: "La molécula de H₂O tiene enlace covalente polar.", correct: "V" },
        { text: "En un enlace covalente coordinado, los electrones provienen de un solo átomo.", correct: "V" },

        // Enlace metálico
        { text: "El enlace metálico se establece entre átomos metálicos.", correct: "V" },
        { text: "En el enlace metálico los electrones están fijos en el núcleo.", correct: "F" },
        { text: "Los metales conducen electricidad debido a sus electrones deslocalizados.", correct: "V" },

        // Fuerzas intermoleculares
        { text: "Los puentes de hidrógeno son fuerzas intermoleculares.", correct: "V" },
        { text: "Los puentes de hidrógeno se forman entre moléculas apolares.", correct: "F" },
        { text: "El agua forma puentes de hidrógeno.", correct: "V" },
        { text: "Las fuerzas de London se presentan entre moléculas apolares.", correct: "V" },
        { text: "Las fuerzas dipolo-dipolo se presentan entre moléculas polares.", correct: "V" },
        { text: "Las fuerzas intermoleculares son más fuertes que los enlaces químicos.", correct: "F" },
        { text: "Los puentes de hidrógeno son más fuertes que las fuerzas de London.", correct: "V" },

        // Propiedades
        { text: "Los compuestos iónicos tienen puntos de fusión altos.", correct: "V" },
        { text: "Los compuestos covalentes moleculares tienen puntos de fusión bajos.", correct: "V" },
        { text: "El agua tiene un punto de ebullición alto debido a los puentes de hidrógeno.", correct: "V" },
        { text: "Los compuestos iónicos son solubles en solventes apolares.", correct: "F" }
    ]
};

window.E5Config = E5Config;