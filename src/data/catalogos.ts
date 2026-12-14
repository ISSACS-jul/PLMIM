import type { CodigoLaurillard, TipoNodoSeleccionado } from '../types/planeacion';

export interface InfoTipoLaurillard {
  codigo: CodigoLaurillard;
  nombre: string;
  descripcion: string;
  rolEstudiante: string;
  color: string;
  colorFondo: string;
}

export const CATALOGO_LAURILLARD: Record<CodigoLaurillard, InfoTipoLaurillard> = {
  ADQ: {
    codigo: 'ADQ',
    nombre: 'Adquisición',
    descripcion: 'Explicación docente o demostración magistral.',
    rolEstudiante: 'Pasivo',
    color: '#f2c96b',
    colorFondo: 'rgba(242, 201, 107, 0.2)',
  },
  INV: {
    codigo: 'INV',
    nombre: 'Investigación',
    descripcion: 'Explorar fenómenos, medir o usar simuladores.',
    rolEstudiante: 'Activo',
    color: '#8ccbe8',
    colorFondo: 'rgba(140, 203, 232, 0.2)',
  },
  PRAC: {
    codigo: 'PRAC',
    nombre: 'Práctica',
    descripcion: 'Resolver problemas con retroalimentación.',
    rolEstudiante: 'Activo',
    color: '#a9b5f2',
    colorFondo: 'rgba(169, 181, 242, 0.2)',
  },
  PROD: {
    codigo: 'PROD',
    nombre: 'Producción',
    descripcion: 'Crear un artefacto, gráfica o problema propio.',
    rolEstudiante: 'Activo',
    color: '#93d5b2',
    colorFondo: 'rgba(147, 213, 178, 0.2)',
  },
  COL: {
    codigo: 'COL',
    nombre: 'Colaboración',
    descripcion: 'Trabajo entre pares con roles definidos.',
    rolEstudiante: 'Activo',
    color: '#c4b2f0',
    colorFondo: 'rgba(196, 178, 240, 0.2)',
  },
  DISC: {
    codigo: 'DISC',
    nombre: 'Discusión',
    descripcion: 'Argumentación, debate y cierre metacognitivo.',
    rolEstudiante: 'Activo',
    color: '#f2abc0',
    colorFondo: 'rgba(242, 171, 192, 0.2)',
  },
};

export const LISTA_CODIGOS_LAURILLARD: CodigoLaurillard[] = [
  'ADQ',
  'INV',
  'PRAC',
  'PROD',
  'COL',
  'DISC',
];

export const COMPETENCIAS_ICFES: string[] = [
  'Interpretación y representación',
  'Formulación y ejecución',
  'Argumentación',
  'Uso comprensivo del conocimiento científico',
  'Explicación de fenómenos',
  'Indagación',
];

export const INSTRUMENTOS_VALORACION: string[] = [
  'Rúbrica analítica',
  'Lista de chequeo',
  'Coevaluación por pares',
  'Autoevaluación guiada',
  'Pregunta tipo Saber / salida rápida',
  'Portafolio o cuaderno de laboratorio',
];

export interface PasoGuiaEspiral {
  numero: number;
  titulo: string;
  minutosSugeridos: string;
  descripcion: string;
  consejo: string;
  nodoDestino: TipoNodoSeleccionado;
}

export const PASOS_GUIA_ESPIRAL: PasoGuiaEspiral[] = [
  {
    numero: 1,
    titulo: 'Enciende el Sol Central',
    minutosSugeridos: '2 min',
    descripcion: 'Define el grado, la duración y redacta un fenómeno o reto real en lugar de un tema aislado.',
    consejo: 'Incluye una Meta de Comprensión observable (Enseñanza para la Comprensión).',
    nodoDestino: 'sol',
  },
  {
    numero: 2,
    titulo: 'Ancla EBC, DBA e ICFES',
    minutosSugeridos: '2 min',
    descripcion: 'Conecta el reto con el Estándar Básico, el DBA y la competencia Saber 11° correspondiente.',
    consejo: 'Esto blinda tu coherencia curricular antes de pensar en actividades.',
    nodoDestino: 'satelite-curricular',
  },
  {
    numero: 3,
    titulo: 'Diseña la evidencia SIEE',
    minutosSugeridos: '2 min',
    descripcion: 'Establece el producto tangible, el instrumento de valoración y criterios Saber, Hacer y Ser.',
    consejo: 'Cumple directamente con el Decreto 1290 de 2009.',
    nodoDestino: 'satelite-siee',
  },
  {
    numero: 4,
    titulo: 'Activa el filtro DUA / PIAR',
    minutosSugeridos: '1 min',
    descripcion: 'Asegura múltiples formas de representación y expresión más un ajuste razonable PIAR.',
    consejo: 'Integra el enfoque inclusivo del Decreto 1421 de 2017 desde el diseño.',
    nodoDestino: 'satelite-dua',
  },
  {
    numero: 5,
    titulo: 'Distribuye la Órbita 2',
    minutosSugeridos: '6 min',
    descripcion: 'Crea entre 3 y 6 planetas usando los códigos de Laurillard y asigna los minutos.',
    consejo: 'Mantén [ADQ] en 30% o menos y protege los últimos 15 minutos para cierre y transferencia.',
    nodoDestino: 'planeta',
  },
  {
    numero: 6,
    titulo: 'Prepara tu Plan B y exporta',
    minutosSugeridos: '2 min',
    descripcion: 'Completa los asteroides de contingencia conceptual y logística, luego abre Formato MEN.',
    consejo: 'Podrás copiar el texto oficial, imprimir a PDF o guardar un respaldo JSON.',
    nodoDestino: 'asteroide-conceptual',
  },
];

export const MAX_PLANETAS = 6;
export const LIMITE_PORCENTAJE_ADQ = 30;
export const MINUTOS_CIERRE_REQUERIDOS = 15;
export const VERSION_ESQUEMA = '1.0.0';
