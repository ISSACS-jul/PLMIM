export interface Coordenadas2D {
  x: number;
  y: number;
}

export const GEOMETRIA_ORBITAL = {
  centroX: 340,
  centroY: 310,
  radioSol: 58,
  radioOrbita1: 122,
  radioOrbita2: 204,
  radioOrbita3: 274,
} as const;

export const VELOCIDADES_RAD_POR_SEG = {
  orbita1: 0.06,
  orbita2: 0.11,
  orbita3: -0.045,
} as const;

/**
 * Convierte coordenadas polares (radio y ángulo en radianes) a coordenadas cartesianas SVG.
 */
export function polarACartesiano(
  centroX: number,
  centroY: number,
  radio: number,
  anguloRad: number,
): Coordenadas2D {
  return {
    x: centroX + radio * Math.cos(anguloRad),
    y: centroY + radio * Math.sin(anguloRad),
  };
}

/**
 * Calcula ángulos distribuidos uniformemente alrededor de una órbita.
 */
export function calcularAnguloDistribuido(
  indice: number,
  total: number,
  desfaseRad: number,
): number {
  const cantidadSegura = total > 0 ? total : 1;
  return desfaseRad + (indice * 2 * Math.PI) / cantidadSegura;
}

/**
 * Avanza un ángulo orbital respetando el factor de desaceleración (hover o edición).
 */
export function avanzarAngulo(
  anguloActual: number,
  velocidadRadPorSeg: number,
  deltaSeg: number,
  factorVelocidad: number,
): number {
  const dosPi = 2 * Math.PI;
  const siguiente = anguloActual + velocidadRadPorSeg * deltaSeg * factorVelocidad;
  return ((siguiente % dosPi) + dosPi) % dosPi;
}
