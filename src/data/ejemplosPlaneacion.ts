import type { PlaneacionOrbital } from '../types/planeacion';
import { VERSION_ESQUEMA } from './catalogos';

export function crearPlaneacionVacia(id = 'nueva-planeacion'): PlaneacionOrbital {
  return {
    id,
    version: VERSION_ESQUEMA,
    actualizadaEn: new Date().toISOString(),
    sol: {
      tituloClase: 'Nueva planeación orbital',
      institucion: '',
      area: '',
      grado: '10°',
      duracionMinutos: 60,
      fenomenoDetonante: '',
      metaComprension: '',
      conexionCrese: '',
    },
    orbitaEstructural: {
      curricular: {
        ebc: '',
        dba: '',
        competenciaIcfes: 'Formulación y ejecución',
      },
      siee: {
        productoTangible: '',
        instrumentoValoracion: 'Rúbrica analítica',
        criterioSaber: '',
        criterioHacer: '',
        criterioSer: '',
      },
      dua: {
        representacion: '',
        expresion: '',
        ajustePiar: '',
      },
    },
    planetas: [
      {
        id: 'p-1',
        nombre: 'Detonación del reto',
        tipo: 'INV',
        minutos: 15,
        actividadDocente: '',
        actividadEstudiante: '',
        recursos: '',
        esCierreTransferencia: false,
      },
      {
        id: 'p-2',
        nombre: 'Modelación guiada',
        tipo: 'ADQ',
        minutos: 15,
        actividadDocente: '',
        actividadEstudiante: '',
        recursos: '',
        esCierreTransferencia: false,
      },
      {
        id: 'p-3',
        nombre: 'Práctica colaborativa',
        tipo: 'PRAC',
        minutos: 15,
        actividadDocente: '',
        actividadEstudiante: '',
        recursos: '',
        esCierreTransferencia: false,
      },
      {
        id: 'p-4',
        nombre: 'Cierre y transferencia',
        tipo: 'DISC',
        minutos: 15,
        actividadDocente: '',
        actividadEstudiante: '',
        recursos: '',
        esCierreTransferencia: true,
      },
    ],
    contingencia: {
      planBConceptual: '',
      planBLogistico: '',
    },
  };
}

export const EJEMPLO_FISICA_10: PlaneacionOrbital = {
  id: 'ejemplo-fisica-10',
  version: VERSION_ESQUEMA,
  actualizadaEn: '2026-12-14T10:00:00.000Z',
  sol: {
    tituloClase: 'Movimiento Parabólico: El ángulo del tiro libre',
    institucion: 'I.E. Técnico Industrial',
    area: 'Física',
    grado: '10°',
    duracionMinutos: 90,
    fenomenoDetonante:
      '¿Qué ángulo y velocidad inicial permiten superar la barrera en un tiro libre de fútbol sin que el balón salga por encima del arco?',
    metaComprension:
      'Los estudiantes analizan la independencia entre los movimientos horizontal y vertical para predecir el alcance y la altura máxima de un proyectil en situaciones deportivas reales.',
    conexionCrese:
      'Convivencia y ciudadanía en el deporte: analizar el juego limpio y la equidad en el acceso a escenarios deportivos comunitarios (CRESE).',
  },
  orbitaEstructural: {
    curricular: {
      ebc: 'Establezco relaciones entre las diferentes fuerzas que actúan sobre los cuerpos en reposo o en movimiento rectilíneo uniforme y establezco condiciones para conservar la energía mecánica.',
      dba: 'DBA 1 (10°): Comprende que el movimiento parabólico resulta de la composición de un MRU horizontal y un MRUA vertical.',
      competenciaIcfes: 'Explicación de fenómenos',
    },
    siee: {
      productoTangible: 'Ficha de predicción gráfica con trayectoria calculada y validación experimental o en simulador.',
      instrumentoValoracion: 'Rúbrica analítica',
      criterioSaber: 'Diferencia correctamente las componentes vx y vy del vector velocidad inicial.',
      criterioHacer: 'Calcula alcance máximo y altura máxima usando trigonometría y contrasta con la simulación.',
      criterioSer: 'Escucha los argumentos de su equipo y cumple su rol asignado con respeto.',
    },
    dua: {
      representacion: 'Video en cámara lenta, vectores codificados por color (rojo vertical, azul horizontal) y tabla numérica.',
      expresion: 'Explicación escrita, diagrama dibujado a mano o exposición oral breve de 1 minuto.',
      ajustePiar: 'Entregar plantilla impresa con descomposición vectorial pre-trazada y usar calculadora con pasos resaltados.',
    },
  },
  planetas: [
    {
      id: 'fis-1',
      nombre: 'Reto del tiro libre',
      tipo: 'INV',
      minutos: 15,
      actividadDocente: 'Proyecta un tiro libre real y formula preguntas orientadoras sobre trayectoria y altura.',
      actividadEstudiante: 'En parejas, bocetan la trayectoria esperada y estiman el ángulo óptimo.',
      recursos: 'Video corto, tablero y hojas guía.',
      esCierreTransferencia: false,
    },
    {
      id: 'fis-2',
      nombre: 'Descomposición vectorial',
      tipo: 'ADQ',
      minutos: 20,
      actividadDocente: 'Modela cómo separar v0 en vx = v0 cos(θ) y vy = v0 sen(θ) con énfasis visual.',
      actividadEstudiante: 'Toman apuntes codificados por color y responden una pregunta rápida de verificación.',
      recursos: 'Tablero acrílico y marcadores de colores.',
      esCierreTransferencia: false,
    },
    {
      id: 'fis-3',
      nombre: 'Laboratorio en simulador',
      tipo: 'COL',
      minutos: 20,
      actividadDocente: 'Acompaña equipos con roles (medidor, registrador, verificador) rotando por el aula.',
      actividadEstudiante: 'Prueban ángulos de 30°, 45° y 60° en PhET Movimiento de un Proyectil y registran datos.',
      recursos: 'Tablets o sala de cómputo con simulador PhET.',
      esCierreTransferencia: false,
    },
    {
      id: 'fis-4',
      nombre: 'Desafío de cálculo',
      tipo: 'PRAC',
      minutos: 15,
      actividadDocente: 'Entrega 2 problemas graduados y brinda retroalimentación focalizada en errores de unidades.',
      actividadEstudiante: 'Resuelven el alcance y altura máxima y verifican coherencia con sus datos previos.',
      recursos: 'Guía impresa y calculadora científica.',
      esCierreTransferencia: false,
    },
    {
      id: 'fis-5',
      nombre: 'Sustentación y cierre CRESE',
      tipo: 'DISC',
      minutos: 20,
      actividadDocente: 'Modera plenaria metacognitiva y cierra conectando el deporte con el respeto ciudadano.',
      actividadEstudiante: 'Exponen un hallazgo clave y responden ticket de salida en 3 minutos.',
      recursos: 'Ticket de salida en papel o tarjeta.',
      esCierreTransferencia: true,
    },
  ],
  contingencia: {
    planBConceptual:
      'Si el grupo se bloquea con seno y coseno, usar una tabla precalculada para 30°, 45° y 60° y enfocarse primero en la lectura gráfica de la parábola.',
    planBLogistico:
      'Si falla el internet o los equipos, realizar lanzamientos con bolitas de papel y cinta métrica junto a una tabla impresa con ángulos y alcances.',
  },
};

export const EJEMPLO_MATEMATICAS_9: PlaneacionOrbital = {
  id: 'ejemplo-matematicas-9',
  version: VERSION_ESQUEMA,
  actualizadaEn: '2026-12-14T10:00:00.000Z',
  sol: {
    tituloClase: 'Sistemas de Ecuaciones 2×2: ¿Cuál plan de datos conviene más?',
    institucion: 'I.E. Simón Bolívar',
    area: 'Matemáticas',
    grado: '9°',
    duracionMinutos: 60,
    fenomenoDetonante:
      'Dos operadores móviles ofrecen planes distintos (cargo fijo más valor por GB). ¿A partir de cuántos gigabytes cambia el plan más económico para una familia?',
    metaComprension:
      'Los estudiantes modelan situaciones cotidianas con dos ecuaciones lineales y justifican la solución óptima interpretando el punto de corte gráfica y algebraicamente.',
    conexionCrese:
      'Educación financiera responsable y consumo consciente de recursos tecnológicos en el hogar (CRESE).',
  },
  orbitaEstructural: {
    curricular: {
      ebc: 'Identifico diferentes métodos para solucionar sistemas de ecuaciones lineales y los aplico en la resolución de problemas cotidianos.',
      dba: 'DBA 8 (9°): Utiliza expresiones numéricas, algebraicas o gráficas para hacer descripciones de situaciones concretas y tomar decisiones.',
      competenciaIcfes: 'Formulación y ejecución',
    },
    siee: {
      productoTangible: 'Comparativo gráfico y algebraico con recomendación justificada para el presupuesto familiar.',
      instrumentoValoracion: 'Lista de chequeo',
      criterioSaber: 'Identifica variables dependiente e independiente y plantea correctamente ambas ecuaciones.',
      criterioHacer: 'Resuelve el sistema por método gráfico o igualación e interpreta las coordenadas del corte.',
      criterioSer: 'Argumenta su postura económica con datos y valora aportes de sus compañeros.',
    },
    dua: {
      representacion: 'Tabla de costos paso a paso, plano cartesiano cuadriculado con colores y enunciado leído en voz alta.',
      expresion: 'Poster comparativo, tabla explicada o pitch oral breve de la decisión recomendada.',
      ajustePiar: 'Reducir coeficientes a enteros pequeños y entregar plano cartesiano ya escalado con ejes etiquetados.',
    },
  },
  planetas: [
    {
      id: 'mat-1',
      nombre: 'Comparación de tarifas',
      tipo: 'INV',
      minutos: 10,
      actividadDocente: 'Muestra dos volantes de planes móviles y pregunta cuál elegirían según el consumo.',
      actividadEstudiante: 'Calculan intuitivamente el costo para 2, 5 y 10 GB y registran en tabla.',
      recursos: 'Tarjetas impresas con tarifas reales simuladas.',
      esCierreTransferencia: false,
    },
    {
      id: 'mat-2',
      nombre: 'Del lenguaje verbal al álgebra',
      tipo: 'ADQ',
      minutos: 12,
      actividadDocente: 'Traduce en el tablero el costo total a y = mx + b y muestra el método de igualación.',
      actividadEstudiante: 'Siguen el ejemplo guiado e identifican el significado de la pendiente y el intercepto.',
      recursos: 'Tablero y guía de referencia rápida.',
      esCierreTransferencia: false,
    },
    {
      id: 'mat-3',
      nombre: 'Taller de decisión gráfica',
      tipo: 'PROD',
      minutos: 20,
      actividadDocente: 'Circula verificando escalas en el plano cartesiano y despejes correctos.',
      actividadEstudiante: 'Grafican ambas rectas en papel milimetrado y elaboran una recomendación breve.',
      recursos: 'Papel milimetrado, regla y lápices de color.',
      esCierreTransferencia: false,
    },
    {
      id: 'mat-4',
      nombre: 'Debate de planes y cierre',
      tipo: 'DISC',
      minutos: 18,
      actividadDocente: 'Guía discusión sobre cuándo un cargo fijo alto sí conviene y conecta con ahorro familiar.',
      actividadEstudiante: 'Presentan conclusiones por grupo y evalúan su comprensión con semáforo de salida.',
      recursos: 'Tarjetas verde, amarilla y roja.',
      esCierreTransferencia: true,
    },
  ],
  contingencia: {
    planBConceptual:
      'Si el despeje algebraico frena al grupo, priorizar la tabla de valores y la lectura visual del cruce en el plano cartesiano antes de formalizar igualación.',
    planBLogistico:
      'Todo el taller funciona sin TIC usando papel milimetrado; si falta papel, trazar cuadrícula rápida en el cuaderno con escala de 1 cuadro por unidad.',
  },
};

export const EJEMPLOS_DISPONIBLES: PlaneacionOrbital[] = [
  EJEMPLO_FISICA_10,
  EJEMPLO_MATEMATICAS_9,
];
