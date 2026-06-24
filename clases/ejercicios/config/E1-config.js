// ============================================================
// E1-config.js - Configuración para Ejercicios Clase 1
// Modelos Atómicos
// ============================================================

const E1Config = {
    claseNumero: 1,
    claseNombre: 'Modelos Atómicos',

    // === CONFIGURACIÓN DE SECCIONES ===
    secciones: {
        multipleChoice: { 
            cantidad: 10, 
            titulo: "📌 I. Selección Múltiple",
            descripcion: "Selecciona la opción correcta para cada pregunta."
        },
        match: { 
            cantidad: 5, 
            titulo: "🔗 II. Relación de Columnas",
            descripcion: "Elige el término que mejor corresponde a cada descripción."
        },
        trueFalse: { 
            cantidad: 5, 
            titulo: "⚖️ III. Verdadero o Falso",
            descripcion: "Selecciona Verdadero (V) o Falso (F) para cada afirmación."
        }
    },

    // ===== POOL DE PREGUNTAS =====

    // --- 30 preguntas de Selección Múltiple ---
    multipleChoice: [
        // Teorías y modelos científicos
        { 
            text: "¿Cuál es la principal diferencia entre una teoría científica y un modelo científico?", 
            options: [
                "a. Las teorías son representaciones físicas, los modelos son solo ideas",
                "b. Las teorías explican fenómenos, los modelos son representaciones aproximadas",
                "c. Las teorías son exactas, los modelos son inexactos",
                "d. No hay diferencia, son sinónimos"
            ], 
            correct: "b" 
        },
        { 
            text: "El conocimiento científico, según se menciona en la introducción a los modelos atómicos:", 
            options: [
                "a. Es absoluto e inmutable",
                "b. Se basa únicamente en la observación directa",
                "c. Está sujeto a re-construcciones y no puede darse como absoluto",
                "d. Es válido solo si se puede representar con un modelo gráfico"
            ], 
            correct: "c" 
        },
        { 
            text: "¿Qué científica fue galardonada con el Premio Nobel de Física en 1963 por sus contribuciones a la estructura nuclear?", 
            options: [
                "a. Niels Bohr",
                "b. Erwin Schrödinger",
                "c. Maria Goeppert-Mayer",
                "d. Lise Meitner"
            ], 
            correct: "c" 
        },

        // Modelo de Dalton
        { 
            text: "El primer modelo atómico con base científica, propuesto por John Dalton, postulaba que:", 
            options: [
                "a. El átomo era una esfera maciza e indivisible",
                "b. El átomo tenía un núcleo denso y positivo en su centro",
                "c. El átomo era principalmente espacio vacío con electrones incrustados",
                "d. Los electrones se movían en órbitas circulares definidas"
            ], 
            correct: "a" 
        },
        { 
            text: "El modelo atómico de Dalton fue revolucionario porque:", 
            options: [
                "a. Introdujo la idea de que el átomo era divisible",
                "b. Proporcionó una explicación para las leyes ponderales de la química",
                "c. Descubrió el electrón",
                "d. Describió la estructura del núcleo"
            ], 
            correct: "b" 
        },
        { 
            text: "Según el modelo de Dalton, los átomos de un mismo elemento son:", 
            options: [
                "a. Diferentes en masa y propiedades",
                "b. Idénticos en masa y propiedades",
                "c. Divisibles en partículas más pequeñas",
                "d. Inestables y radiactivos"
            ], 
            correct: "b" 
        },

        // Modelo de Thomson
        { 
            text: "El modelo atómico de Thomson es conocido popularmente como el 'modelo del pudín de pasas' porque:", 
            options: [
                "a. Los electrones (pasas) están incrustados en una masa de carga positiva (pudín)",
                "b. El núcleo (pasas) está rodeado por una nube de electrones",
                "c. Los protones y neutrones (pasas) están en el centro",
                "d. Se basa en la forma de los alimentos"
            ], 
            correct: "a" 
        },
        { 
            text: "¿Qué partícula subatómica fue descubierta por Thomson, lo que llevó a su propuesta del modelo atómico?", 
            options: [
                "a. El protón",
                "b. El neutrón",
                "c. El electrón",
                "d. El fotón"
            ], 
            correct: "c" 
        },
        { 
            text: "El modelo de Thomson demostró que el átomo:", 
            options: [
                "a. Era indivisible",
                "b. Tenía un núcleo pequeño y denso",
                "c. Era divisible y contenía electrones",
                "d. Estaba formado únicamente por protones"
            ], 
            correct: "c" 
        },

        // Modelo de Rutherford
        { 
            text: "El experimento de la lámina de oro, realizado por Rutherford, demostró que:", 
            options: [
                "a. El átomo era una esfera sólida e indivisible",
                "b. Los electrones tenían una carga positiva",
                "c. El átomo es principalmente espacio vacío y posee un núcleo pequeño, denso y con carga positiva",
                "d. Los electrones se mueven en órbitas circulares con energía definida"
            ], 
            correct: "c" 
        },
        { 
            text: "En el experimento de la lámina de oro, la observación de que muy pocas partículas alfa eran desviadas en ángulos mayores a 90° permitió concluir que:", 
            options: [
                "a. El átomo es una esfera maciza y uniforme",
                "b. El núcleo atómico es extremadamente pequeño y concentra casi toda la masa del átomo",
                "c. Los electrones tienen una masa similar a la de las partículas alfa",
                "d. La carga positiva del átomo está distribuida uniformemente"
            ], 
            correct: "b" 
        },
        { 
            text: "El descubrimiento de que el núcleo atómico contiene partículas con carga positiva (protones) se atribuye principalmente a los experimentos de:", 
            options: [
                "a. Dalton",
                "b. Thomson",
                "c. Bohr",
                "d. Rutherford"
            ], 
            correct: "d" 
        },
        { 
            text: "Una limitación fundamental del modelo atómico de Rutherford era que:", 
            options: [
                "a. No podía explicar la existencia del núcleo",
                "b. No podía explicar la estabilidad atómica ni los espectros de emisión",
                "c. No consideraba la presencia de protones en el núcleo",
                "d. Proponía que el átomo era principalmente espacio vacío"
            ], 
            correct: "b" 
        },

        // Modelo de Bohr
        { 
            text: "¿Cuál fue la principal innovación del modelo atómico de Bohr en comparación con el de Rutherford?", 
            options: [
                "a. Introducir el concepto de núcleo atómico",
                "b. Proponer que los electrones se mueven en órbitas circulares con niveles de energía cuantizados",
                "c. Describir la forma de los orbitales atómicos (s, p, d, f)",
                "d. Postular que el átomo es principalmente espacio vacío"
            ], 
            correct: "b" 
        },
        { 
            text: "El modelo de Bohr explicaba con éxito el espectro de emisión del átomo de:", 
            options: [
                "a. Carbono",
                "b. Helio",
                "c. Hidrógeno",
                "d. Oxígeno"
            ], 
            correct: "c" 
        },
        { 
            text: "Según el modelo de Bohr, cuando un electrón salta de un nivel de energía superior a uno inferior:", 
            options: [
                "a. Absorbe un fotón de luz",
                "b. Emite un fotón de luz",
                "c. El átomo se vuelve inestable y se desintegra",
                "d. No ocurre ningún cambio energético"
            ], 
            correct: "b" 
        },
        { 
            text: "¿Por qué el modelo de Bohr no pudo explicar satisfactoriamente los espectros atómicos de elementos con más de un electrón?", 
            options: [
                "a. Porque los electrones en átomos multielectrónicos no emiten ni absorben luz",
                "b. Porque la interacción entre electrones no se consideraba en un modelo de órbitas simples",
                "c. Porque los espectros de los elementos multielectrónicos son idénticos al del hidrógeno",
                "d. Porque los electrones en esos átomos no se mueven en órbitas circulares"
            ], 
            correct: "b" 
        },
        { 
            text: "Una de las principales críticas al modelo de Bohr era que mezclaba conceptos de la física clásica con los nuevos conceptos cuánticos. Esto se evidencia en su postulado de que:", 
            options: [
                "a. Los electrones se mueven en órbitas circulares (concepto clásico) pero solo pueden ocupar ciertas órbitas con energía fija (concepto cuántico)",
                "b. El núcleo contiene protones y neutrones",
                "c. Los electrones emiten radiación continua mientras orbitan",
                "d. La masa del átomo se concentra en el núcleo"
            ], 
            correct: "a" 
        },

        // Modelo de Schrödinger
        { 
            text: "El modelo atómico de Schrödinger, también conocido como modelo mecánico-cuántico, se diferencia del de Bohr principalmente porque:", 
            options: [
                "a. Vuelve a la idea del átomo macizo e indivisible de Dalton",
                "b. Introduce la idea de la probabilidad de encontrar un electrón en una región del espacio (orbital), en lugar de una órbita fija",
                "c. Se enfoca únicamente en el núcleo, ignorando a los electrones",
                "d. Propone que los electrones giran en órbitas elípticas"
            ], 
            correct: "b" 
        },
        { 
            text: "En el modelo mecánico-cuántico, la región del espacio donde hay una alta probabilidad de encontrar a un electrón se denomina:", 
            options: [
                "a. Órbita",
                "b. Nivel de energía",
                "c. Orbital",
                "d. Núcleo"
            ], 
            correct: "c" 
        },
        { 
            text: "El principio de incertidumbre, asociado al modelo de Schrödinger y propuesto por Heisenberg, establece que:", 
            options: [
                "a. Es imposible determinar con certeza el momento y la posición de un electrón simultáneamente",
                "b. La energía de un electrón solo puede tomar valores discretos",
                "c. Los electrones se comportan siempre como partículas",
                "d. El núcleo atómico es incierto en su tamaño"
            ], 
            correct: "a" 
        },
        { 
            text: "El concepto de 'dualidad onda-partícula', crucial para el desarrollo del modelo de Schrödinger, surgió de la propuesta de Louis de Broglie, quien postuló que:", 
            options: [
                "a. Los electrones se comportan exclusivamente como partículas",
                "b. Los electrones se comportan exclusivamente como ondas",
                "c. Los electrones, y la materia en general, pueden comportarse tanto como partículas como como ondas",
                "d. Solo la luz posee un comportamiento dual, no los electrones"
            ], 
            correct: "c" 
        },

        // Comparación de modelos
        { 
            text: "¿Cuál es el orden cronológico correcto de los siguientes modelos atómicos?", 
            options: [
                "a. Bohr, Dalton, Schrödinger, Thomson",
                "b. Dalton, Thomson, Rutherford, Bohr, Schrödinger",
                "c. Thomson, Rutherford, Dalton, Schrödinger, Bohr",
                "d. Schrödinger, Bohr, Rutherford, Thomson, Dalton"
            ], 
            correct: "b" 
        },
        { 
            text: "La evolución de los modelos atómicos desde Dalton hasta Schrödinger demuestra que:", 
            options: [
                "a. El conocimiento científico progresa de manera lineal y sin errores",
                "b. Cada nuevo modelo reemplaza completamente al anterior",
                "c. La ciencia avanza mediante la reinterpretación de evidencias experimentales, refinando modelos previos",
                "d. Los modelos atómicos son meras especulaciones sin base experimental"
            ], 
            correct: "c" 
        },
        { 
            text: "¿Cuál de los siguientes científicos NO propuso un modelo atómico?", 
            options: [
                "a. Dalton",
                "b. Thomson",
                "c. Newton",
                "d. Bohr"
            ], 
            correct: "c" 
        },
        { 
            text: "El descubrimiento del neutrón por James Chadwick en 1932 fue fundamental porque:", 
            options: [
                "a. Demostró que el núcleo atómico solo contiene protones",
                "b. Explicó la existencia de isótopos",
                "c. Refutó por completo el modelo de Rutherford",
                "d. Confirmó que los electrones son las únicas partículas subatómicas con masa"
            ], 
            correct: "b" 
        },
        { 
            text: "¿Qué modelo atómico introdujo el concepto de 'niveles de energía cuantizados'?", 
            options: [
                "a. Dalton",
                "b. Thomson",
                "c. Rutherford",
                "d. Bohr"
            ], 
            correct: "d" 
        },
        { 
            text: "El modelo atómico de Thomson implicaba que los electrones estaban incrustados en una esfera de carga positiva. ¿Qué evidencia experimental contradecía directamente este modelo?", 
            options: [
                "a. La observación de rayos catódicos",
                "b. El descubrimiento de la radioactividad",
                "c. El hecho de que algunas partículas alfa fueran rebotadas en el experimento de Rutherford",
                "d. La observación de que los metales conducen la electricidad"
            ], 
            correct: "c" 
        },
        { 
            text: "En el contexto histórico, ¿por qué el modelo atómico de Dalton fue considerado un gran avance a pesar de ser posteriormente refutado?", 
            options: [
                "a. Porque introdujo la idea de que la materia era discontinua (formada por átomos)",
                "b. Porque logró describir con precisión la estructura del núcleo atómico",
                "c. Porque fue el primer modelo en considerar la existencia de electrones",
                "d. Porque sus postulados sobre el átomo siguen siendo aceptados sin cambios"
            ], 
            correct: "a" 
        }
    ],

    // --- 20 ítems de Relación de Columnas ---
    match: [
        { description: "Propuso que el átomo era una esfera maciza e indivisible", correct: "Dalton" },
        { description: "Descubrió el electrón mediante experimentos con tubos de rayos catódicos", correct: "Thomson" },
        { description: "Realizó el experimento de la lámina de oro que demostró la existencia del núcleo", correct: "Rutherford" },
        { description: "Propuso que los electrones se mueven en órbitas con energía cuantizada", correct: "Bohr" },
        { description: "Desarrolló el modelo mecánico-cuántico basado en la ecuación de onda", correct: "Schrödinger" },
        { description: "Propuso el principio de incertidumbre", correct: "Heisenberg" },
        { description: "Descubrió el neutrón", correct: "Chadwick" },
        { description: "Propuso que el átomo era una esfera de carga positiva con electrones incrustados", correct: "Thomson" },
        { description: "Ganó el Premio Nobel de Física en 1963 por sus contribuciones a la estructura nuclear", correct: "Goeppert-Mayer" },
        { description: "Propuso que los electrones, y la materia en general, tienen comportamiento de onda y partícula", correct: "de Broglie" },
        { description: "Modelo atómico que describía al átomo como 'pudín de pasas'", correct: "Thomson" },
        { description: "Modelo que explicaba con éxito el espectro de emisión del hidrógeno", correct: "Bohr" },
        { description: "Introdujo el concepto de orbital en lugar de órbita", correct: "Schrödinger" },
        { description: "Demostró que el átomo es principalmente espacio vacío", correct: "Rutherford" },
        { description: "Propuso que los átomos de un mismo elemento son idénticos", correct: "Dalton" },
        { description: "Desarrolló el concepto de niveles de energía cuantizados", correct: "Bohr" },
        { description: "Su modelo fue el primero en tener base científica sólida", correct: "Dalton" },
        { description: "Propuso la dualidad onda-partícula para los electrones", correct: "de Broglie" },
        { description: "Su modelo demostró que el átomo era divisible", correct: "Thomson" },
        { description: "Su experimento con partículas alfa revolucionó la comprensión del átomo", correct: "Rutherford" }
    ],

    // --- 20 afirmaciones de Verdadero o Falso ---
    trueFalse: [
        { text: "El modelo de Dalton proponía que el átomo era indivisible.", correct: "V" },
        { text: "Thomson descubrió el neutrón mediante experimentos con tubos de rayos catódicos.", correct: "F" },
        { text: "El experimento de la lámina de oro demostró que el átomo es principalmente espacio vacío.", correct: "V" },
        { text: "El modelo de Bohr explicaba el espectro de emisión de todos los elementos.", correct: "F" },
        { text: "El modelo de Schrödinger introdujo el concepto de orbitales atómicos.", correct: "V" },
        { text: "Rutherford descubrió el electrón.", correct: "F" },
        { text: "Los científicos Maria Goeppert-Mayer ganó el Premio Nobel de Física en 1963.", correct: "V" },
        { text: "El modelo de Dalton consideraba que los átomos eran divisibles.", correct: "F" },
        { text: "El principio de incertidumbre fue propuesto por Heisenberg.", correct: "V" },
        { text: "El modelo de Thomson es conocido como el 'modelo del pudín de pasas'.", correct: "V" },
        { text: "Bohr propuso que los electrones se mueven en órbitas elípticas.", correct: "F" },
        { text: "El descubrimiento del neutrón explicó la existencia de los isótopos.", correct: "V" },
        { text: "La dualidad onda-partícula fue propuesta por Louis de Broglie.", correct: "V" },
        { text: "El modelo de Rutherford podía explicar la estabilidad atómica.", correct: "F" },
        { text: "Dalton fue el primero en proponer un modelo atómico con base científica.", correct: "V" },
        { text: "El modelo de Schrödinger se basa en la mecánica clásica.", correct: "F" },
        { text: "Los electrones en el modelo de Bohr solo pueden ocupar ciertas órbitas con energía fija.", correct: "V" },
        { text: "El experimento de la lámina de oro utilizó partículas beta.", correct: "F" },
        { text: "El concepto de orbital reemplazó al concepto de órbita en el modelo mecánico-cuántico.", correct: "V" },
        { text: "Thomson demostró que el átomo era indivisible.", correct: "F" }
    ]
};

window.E1Config = E1Config;