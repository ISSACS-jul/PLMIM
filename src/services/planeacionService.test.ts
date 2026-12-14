import { describe, expect, it } from 'vitest';
import { MAX_PLANETAS } from '../data/catalogos';
import { crearPlaneacionVacia } from '../data/ejemplosPlaneacion';
import {
  actualizarPlaneta,
  actualizarSol,
  agregarPlaneta,
  eliminarPlaneta,
  reordenarPlaneta,
} from './planeacionService';

describe('planeacionService', () => {
  it('actualiza campos del Sol sin mutar la planeación original', () => {
    const base = crearPlaneacionVacia('base');
    const modificada = actualizarSol(base, { grado: '11°', duracionMinutos: 90 });
    expect(modificada.sol.grado).toBe('11°');
    expect(modificada.sol.duracionMinutos).toBe(90);
    expect(base.sol.grado).toBe('10°');
  });

  it('respeta el límite máximo de 6 planetas en la Órbita 2', () => {
    let actual = crearPlaneacionVacia('lim');
    actual = agregarPlaneta(actual, 'p-5');
    actual = agregarPlaneta(actual, 'p-6');
    actual = agregarPlaneta(actual, 'p-7');
    expect(actual.planetas.length).toBe(MAX_PLANETAS);
  });

  it('no permite eliminar el último planeta restante', () => {
    let actual = crearPlaneacionVacia('uno');
    actual = eliminarPlaneta(actual, 'p-1');
    actual = eliminarPlaneta(actual, 'p-2');
    actual = eliminarPlaneta(actual, 'p-3');
    actual = eliminarPlaneta(actual, 'p-4');
    expect(actual.planetas.length).toBe(1);
  });

  it('reordena planetas correctamente a izquierda y derecha', () => {
    const base = crearPlaneacionVacia('orden');
    const movidaDerecha = reordenarPlaneta(base, 'p-1', 'derecha');
    expect(movidaDerecha.planetas[0].id).toBe('p-2');
    expect(movidaDerecha.planetas[1].id).toBe('p-1');

    const movidaIzquierda = reordenarPlaneta(movidaDerecha, 'p-1', 'izquierda');
    expect(movidaIzquierda.planetas[0].id).toBe('p-1');
  });

  it('actualiza los minutos y tipo de un planeta específico', () => {
    const base = crearPlaneacionVacia('edit');
    const actualizada = actualizarPlaneta(base, 'p-2', { minutos: 20, tipo: 'COL' });
    const objetivo = actualizada.planetas.find((p) => p.id === 'p-2');
    expect(objetivo?.minutos).toBe(20);
    expect(objetivo?.tipo).toBe('COL');
  });
});
