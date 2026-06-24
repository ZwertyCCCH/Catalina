// ============================================================
// E8-config.js - Configuración para Ejercicios Clase 8
// Química Orgánica II: Grupos Funcionales
// ============================================================

const E8Config = {
    claseNumero: 8,
    claseNombre: 'Química Orgánica II: Grupos Funcionales',

    // === CONFIGURACIÓN DE SECCIONES ===
    secciones: {
        multipleChoice: { 
            cantidad: 15, 
            titulo: "📌 I. Selección Múltiple",
            descripcion: "Selecciona la opción correcta para cada pregunta."
        },
        match: { 
            cantidad: 12, 
            titulo: "🔗 II. Relación de Columnas",
            descripcion: "Relaciona el grupo funcional con su estructura, nombre o ejemplo."
        },
        writing: { 
            cantidad: 12, 
            titulo: "✏️ III. Escribir Nombres IUPAC",
            descripcion: "Observa la estructura y escribe el nombre IUPAC del compuesto orgánico."
        }
    },

    // ===== POOL DE PREGUNTAS =====

    // --- 45 preguntas de Selección Múltiple ---
    multipleChoice: [
        // Conceptos generales
        { 
            text: "El grupo funcional de los alcoholes es:", 
            options: [
                "a. -OH",
                "b. -CHO",
                "c. -COOH",
                "d. -NH₂"
            ], 
            correct: "a" 
        },
        { 
            text: "El grupo funcional de los aldehídos es:", 
            options: [
                "a. -OH",
                "b. -CHO",
                "c. -COOH",
                "d. -NH₂"
            ], 
            correct: "b" 
        },
        { 
            text: "El grupo funcional de los ácidos carboxílicos es:", 
            options: [
                "a. -OH",
                "b. -CHO",
                "c. -COOH",
                "d. -NH₂"
            ], 
            correct: "c" 
        },
        { 
            text: "El grupo funcional de las aminas es:", 
            options: [
                "a. -OH",
                "b. -CHO",
                "c. -COOH",
                "d. -NH₂"
            ], 
            correct: "d" 
        },
        { 
            text: "El grupo funcional de las cetonas es:", 
            options: [
                "a. -OH",
                "b. -CHO",
                "c. C=O (interno)",
                "d. -COOR"
            ], 
            correct: "c" 
        },
        { 
            text: "El grupo funcional de los ésteres es:", 
            options: [
                "a. -OH",
                "b. -CHO",
                "c. -COOH",
                "d. -COOR"
            ], 
            correct: "d" 
        },
        { 
            text: "El grupo funcional de las amidas es:", 
            options: [
                "a. -CONH₂",
                "b. -CHO",
                "c. -COOH",
                "d. -NH₂"
            ], 
            correct: "a" 
        },
        { 
            text: "El grupo funcional de los éteres es:", 
            options: [
                "a. -O-",
                "b. -OH",
                "c. -COOH",
                "d. -COOR"
            ], 
            correct: "a" 
        },

        // Alcoholes
        { 
            text: "El nombre IUPAC del compuesto CH₃-OH es:", 
            options: [
                "a. Metanol",
                "b. Etanol",
                "c. Propanol",
                "d. Butanol"
            ], 
            correct: "a" 
        },
        { 
            text: "El nombre IUPAC del compuesto CH₃-CH₂-OH es:", 
            options: [
                "a. Metanol",
                "b. Etanol",
                "c. Propanol",
                "d. Butanol"
            ], 
            correct: "b" 
        },
        { 
            text: "Un alcohol primario se caracteriza por:", 
            options: [
                "a. El carbono unido al -OH está unido a un carbono",
                "b. El carbono unido al -OH está unido a dos carbonos",
                "c. El carbono unido al -OH está unido a tres carbonos",
                "d. No tiene hidrógenos"
            ], 
            correct: "a" 
        },
        { 
            text: "Un alcohol secundario se caracteriza por:", 
            options: [
                "a. El carbono unido al -OH está unido a un carbono",
                "b. El carbono unido al -OH está unido a dos carbonos",
                "c. El carbono unido al -OH está unido a tres carbonos",
                "d. No tiene hidrógenos"
            ], 
            correct: "b" 
        },
        { 
            text: "Un alcohol terciario se caracteriza por:", 
            options: [
                "a. El carbono unido al -OH está unido a un carbono",
                "b. El carbono unido al -OH está unido a dos carbonos",
                "c. El carbono unido al -OH está unido a tres carbonos",
                "d. No tiene hidrógenos"
            ], 
            correct: "c" 
        },
        { 
            text: "Los alcoholes forman puentes de hidrógeno debido a:", 
            options: [
                "a. Su grupo -OH polar",
                "b. Su grupo -CHO polar",
                "c. Su grupo -COOH polar",
                "d. Su grupo -NH₂ polar"
            ], 
            correct: "a" 
        },

        // Aldehídos y Cetonas
        { 
            text: "El nombre IUPAC del compuesto CH₃-CHO es:", 
            options: [
                "a. Metanal",
                "b. Etanal",
                "c. Propanal",
                "d. Butanal"
            ], 
            correct: "b" 
        },
        { 
            text: "El nombre IUPAC del compuesto CH₃-CO-CH₃ es:", 
            options: [
                "a. Propanona",
                "b. Butanona",
                "c. Pentanona",
                "d. Acetona"
            ], 
            correct: "a" 
        },
        { 
            text: "La diferencia entre un aldehído y una cetona es:", 
            options: [
                "a. El aldehído tiene el carbonilo en un extremo, la cetona en el interior",
                "b. El aldehído tiene el carbonilo en el interior, la cetona en un extremo",
                "c. El aldehído tiene -OH, la cetona tiene -NH₂",
                "d. No hay diferencia"
            ], 
            correct: "a" 
        },
        { 
            text: "La acetona es un ejemplo de:", 
            options: [
                "a. Aldehído",
                "b. Cetona",
                "c. Alcohol",
                "d. Ácido carboxílico"
            ], 
            correct: "b" 
        },

        // Ácidos carboxílicos
        { 
            text: "El nombre IUPAC del compuesto CH₃-COOH es:", 
            options: [
                "a. Ácido metanoico",
                "b. Ácido etanoico",
                "c. Ácido propanoico",
                "d. Ácido butanoico"
            ], 
            correct: "b" 
        },
        { 
            text: "Los ácidos carboxílicos son moléculas:", 
            options: [
                "a. Apolares",
                "b. Polares",
                "c. No forman puentes de hidrógeno",
                "d. Insolubles en agua"
            ], 
            correct: "b" 
        },
        { 
            text: "Los ácidos carboxílicos se encuentran en:", 
            options: [
                "a. Carbohidratos",
                "b. Ácidos grasos y aminoácidos",
                "c. Lípidos solo",
                "d. Proteínas solo"
            ], 
            correct: "b" 
        },

        // Ésteres
        { 
            text: "El grupo funcional de los ésteres es:", 
            options: [
                "a. -COOR",
                "b. -COOH",
                "c. -CHO",
                "d. -NH₂"
            ], 
            correct: "a" 
        },
        { 
            text: "Los ésteres son responsables de:", 
            options: [
                "a. Sabores y fragancias de frutas y flores",
                "b. La acidez de los alimentos",
                "c. La basicidad de las proteínas",
                "d. La solubilidad en agua"
            ], 
            correct: "a" 
        },

        // Éteres
        { 
            text: "El grupo funcional de los éteres es:", 
            options: [
                "a. -O-",
                "b. -OH",
                "c. -COOH",
                "d. -NH₂"
            ], 
            correct: "a" 
        },
        { 
            text: "La fórmula general de los éteres es:", 
            options: [
                "a. R-OH",
                "b. R-O-R'",
                "c. R-COOH",
                "d. R-NH₂"
            ], 
            correct: "b" 
        },

        // Aminas
        { 
            text: "El grupo funcional de las aminas es:", 
            options: [
                "a. -NH₂",
                "b. -OH",
                "c. -COOH",
                "d. -CHO"
            ], 
            correct: "a" 
        },
        { 
            text: "Una amina primaria se caracteriza por:", 
            options: [
                "a. El nitrógeno está unido a un carbono",
                "b. El nitrógeno está unido a dos carbonos",
                "c. El nitrógeno está unido a tres carbonos",
                "d. El nitrógeno no tiene hidrógenos"
            ], 
            correct: "a" 
        },
        { 
            text: "Una amina secundaria se caracteriza por:", 
            options: [
                "a. El nitrógeno está unido a un carbono",
                "b. El nitrógeno está unido a dos carbonos",
                "c. El nitrógeno está unido a tres carbonos",
                "d. El nitrógeno no tiene hidrógenos"
            ], 
            correct: "b" 
        },
        { 
            text: "Una amina terciaria se caracteriza por:", 
            options: [
                "a. El nitrógeno está unido a un carbono",
                "b. El nitrógeno está unido a dos carbonos",
                "c. El nitrógeno está unido a tres carbonos",
                "d. El nitrógeno no tiene hidrógenos"
            ], 
            correct: "c" 
        },
        { 
            text: "Las aminas son compuestos:", 
            options: [
                "a. Ácidos",
                "b. Básicos",
                "c. Neutros",
                "d. Apolares"
            ], 
            correct: "b" 
        },
        { 
            text: "Las aminas se encuentran en:", 
            options: [
                "a. Aminoácidos y bases nitrogenadas",
                "b. Ácidos grasos",
                "c. Carbohidratos",
                "d. Lípidos"
            ], 
            correct: "a" 
        },

        // Amidas
        { 
            text: "Las amidas se forman por reacción entre:", 
            options: [
                "a. Un ácido carboxílico y una amina",
                "b. Un alcohol y un ácido carboxílico",
                "c. Un aldehído y una cetona",
                "d. Un éter y un alcohol"
            ], 
            correct: "a" 
        },
        { 
            text: "Las amidas son importantes en:", 
            options: [
                "a. Proteínas y polímeros",
                "b. Carbohidratos",
                "c. Lípidos",
                "d. Ácidos nucleicos"
            ], 
            correct: "a" 
        },

        // Halogenuros
        { 
            text: "Un halogenuro orgánico contiene enlace:", 
            options: [
                "a. C-X (X = halógeno)",
                "b. C-O",
                "c. C-N",
                "d. C-S"
            ], 
            correct: "a" 
        },
        { 
            text: "Un halogenuro primario se caracteriza por:", 
            options: [
                "a. El carbono unido al halógeno está unido a un carbono",
                "b. El carbono unido al halógeno está unido a dos carbonos",
                "c. El carbono unido al halógeno está unido a tres carbonos",
                "d. No tiene hidrógenos"
            ], 
            correct: "a" 
        },

        // Grupos funcionales en biomoléculas
        { 
            text: "Los carbohidratos contienen los grupos funcionales:", 
            options: [
                "a. OH y CHO/C=O",
                "b. COOH y NH₂",
                "c. COOR y NH₂",
                "d. OH y NH₂"
            ], 
            correct: "a" 
        },
        { 
            text: "Las proteínas contienen los grupos funcionales:", 
            options: [
                "a. OH y CHO",
                "b. COOH y NH₂",
                "c. COOR y CHO",
                "d. OH y NH₂"
            ], 
            correct: "b" 
        },
        { 
            text: "Los lípidos contienen los grupos funcionales:", 
            options: [
                "a. OH y CHO",
                "b. COOH y COOR",
                "c. NH₂ y COOH",
                "d. OH y NH₂"
            ], 
            correct: "b" 
        },
        { 
            text: "Los ácidos nucleicos contienen los grupos funcionales:", 
            options: [
                "a. OH, NH₂ y PO₄",
                "b. COOH y NH₂",
                "c. COOR y CHO",
                "d. OH y CHO"
            ], 
            correct: "a" 
        },

        // Nomenclatura avanzada
        { 
            text: "El nombre IUPAC del compuesto CH₃-CH₂-CH₂-OH es:", 
            options: [
                "a. 1-Propanol",
                "b. 2-Propanol",
                "c. Propanal",
                "d. Acetona"
            ], 
            correct: "a" 
        },
        { 
            text: "El nombre IUPAC del compuesto CH₃-CH(OH)-CH₃ es:", 
            options: [
                "a. 1-Propanol",
                "b. 2-Propanol",
                "c. Propanal",
                "d. Acetona"
            ], 
            correct: "b" 
        },
        { 
            text: "El nombre IUPAC del compuesto HCOOH es:", 
            options: [
                "a. Ácido metanoico",
                "b. Ácido etanoico",
                "c. Ácido propanoico",
                "d. Metanal"
            ], 
            correct: "a" 
        },
        { 
            text: "El nombre IUPAC del compuesto HCHO es:", 
            options: [
                "a. Metanal",
                "b. Etanal",
                "c. Propanal",
                "d. Formaldehído"
            ], 
            correct: "a" 
        },
        { 
            text: "El nombre IUPAC del compuesto CH₃-NH₂ es:", 
            options: [
                "a. Metilamina",
                "b. Etilamina",
                "c. Dimetilamina",
                "d. Trimetilamina"
            ], 
            correct: "a" 
        }
    ],

    // --- 36 ítems de Relación de Columnas ---
    match: [
        // Grupo funcional → Estructura
        { description: "-OH", correct: "Alcohol" },
        { description: "-CHO", correct: "Aldehído" },
        { description: "C=O (interno)", correct: "Cetona" },
        { description: "-COOH", correct: "Ácido carboxílico" },
        { description: "-COOR", correct: "Éster" },
        { description: "-O-", correct: "Éter" },
        { description: "-NH₂", correct: "Amina" },
        { description: "-CONH₂", correct: "Amida" },
        { description: "C-X (X = halógeno)", correct: "Halogenuro" },

        // Grupo funcional → Ejemplo
        { description: "CH₃-OH", correct: "Metanol" },
        { description: "CH₃-CHO", correct: "Etanal" },
        { description: "CH₃-CO-CH₃", correct: "Acetona" },
        { description: "CH₃-COOH", correct: "Ácido acético" },
        { description: "CH₃-COO-CH₃", correct: "Acetato de metilo" },
        { description: "CH₃-O-CH₃", correct: "Metoximetano" },
        { description: "CH₃-NH₂", correct: "Metilamina" },
        { description: "CH₃-CONH₂", correct: "Etanamida" },
        { description: "CH₃-Cl", correct: "Clorometano" },

        // Grupo funcional → Biomolécula
        { description: "Grupo funcional presente en carbohidratos", correct: "OH y CHO/C=O" },
        { description: "Grupo funcional presente en proteínas", correct: "NH₂ y COOH" },
        { description: "Grupo funcional presente en lípidos", correct: "COOH y COOR" },
        { description: "Grupo funcional presente en ácidos nucleicos", correct: "OH, NH₂ y PO₄" },

        // Grupo funcional → Propiedad
        { description: "Forma puentes de hidrógeno", correct: "Alcohol" },
        { description: "Es básica", correct: "Amina" },
        { description: "Es ácida", correct: "Ácido carboxílico" },
        { description: "Responsable de sabores y fragancias", correct: "Éster" },

        // Clasificación
        { description: "Alcohol con carbono unido a -OH y a dos carbonos", correct: "Alcohol secundario" },
        { description: "Alcohol con carbono unido a -OH y a un carbono", correct: "Alcohol primario" },
        { description: "Amina con nitrógeno unido a dos carbonos", correct: "Amina secundaria" },
        { description: "Amina con nitrógeno unido a un carbono", correct: "Amina primaria" }
    ],

    // --- 36 preguntas de Escritura (Nomenclatura IUPAC con SMILES) ---
    writing: [
        // Alcoholes
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CO", correct: "metanol" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCO", correct: "etanol" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCCO", correct: "1-propanol" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CC(C)O", correct: "2-propanol" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCCCO", correct: "1-butanol" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCC(C)O", correct: "2-butanol" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CC(C)(C)O", correct: "2-metil-2-propanol" },

        // Aldehídos
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "C=O", correct: "metanal" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CC=O", correct: "etanal" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCC=O", correct: "propanal" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCCC=O", correct: "butanal" },

        // Cetonas
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CC(=O)C", correct: "propanona" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCC(=O)C", correct: "butanona" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCCC(=O)C", correct: "2-pentanona" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCC(=O)CC", correct: "3-pentanona" },

        // Ácidos carboxílicos
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "C(=O)O", correct: "ácido metanoico" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CC(=O)O", correct: "ácido etanoico" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCC(=O)O", correct: "ácido propanoico" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCCC(=O)O", correct: "ácido butanoico" },

        // Ésteres
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CC(=O)OC", correct: "acetato de metilo" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CC(=O)OCC", correct: "acetato de etilo" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCC(=O)OC", correct: "propanoato de metilo" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCCC(=O)OC", correct: "butanoato de metilo" },

        // Éteres
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "COC", correct: "metoximetano" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCOCC", correct: "etoxietano" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "COCC", correct: "metoxietano" },

        // Aminas
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CN", correct: "metilamina" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCN", correct: "etilamina" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CNC", correct: "dimetilamina" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CN(C)C", correct: "trimetilamina" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "c1ccccc1N", correct: "anilina" },

        // Amidas
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CC(=O)N", correct: "etanamida" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCC(=O)N", correct: "propanamida" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CC(=O)NC", correct: "N-metiletanamida" },

        // Halogenuros
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCl", correct: "clorometano" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCBr", correct: "bromoetano" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CC(C)Cl", correct: "2-cloropropano" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "CCCCCl", correct: "1-clorobutano" },

        // Compuestos con múltiples grupos funcionales
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "OCC(O)C", correct: "propano-1,2-diol" },
        { prompt: "Escribe el nombre IUPAC del siguiente compuesto:", smiles: "OCCCO", correct: "propano-1,3-diol" }
    ]
};

window.E8Config = E8Config;