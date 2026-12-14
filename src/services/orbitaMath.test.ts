import { describe, expect, it } from 'vitest';
import {
  avanzarAngulo,
  calcularAnguloDistribuido,
  polarACartesiano,
} from './orbitaMath';

describe('orbitaMath', () => {
  it('convierte coordenadas polares a cartesianas en ángulos cardinales', () => {
    const derecha = polarACartesiano(100, 100, 50, 0);
    expect(derecha.x).toBeCloseTo(150);
    expect(derecha.y).toBeCloseTo(100);

    const abajo = polarACartesiano(100, 100, 50, Math.PI / 2);
    expect(abajo.x).toBeCloseTo(100);
    expect(abajo.y).toBeCloseTo(150);
  });

  it('distribuye ángulos uniformemente alrededor del círculo', () => {
    expect(calcularAnguloDistribuido(0, 4, 0)).toBeCloseTo(0);
    expect(calcularAnguloDistribuido(1, 4, 0)).toBeCloseTo(Math.PI / 2);
    expect(calcularAnguloDistribuido(2, 4, 0)).toBeCloseTo(Math.PI);
  });

  it('mantiene el ángulo dentro del rango [0, 2π) incluso con rotación retrógrada', () => {
    const siguiente = avanzarAngulo(0.01, -0.5, 1, 1);
    expect(siguiente).toBeGreaterThanOrEqual(0);
    expect(siguiente).toBeLessThan(2 * Math.PI);
  });
});
