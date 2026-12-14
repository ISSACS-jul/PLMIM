import { describe, expect, it } from 'vitest';
import {
  crearPlaneacionVacia,
  EJEMPLO_FISICA_10,
  EJEMPLO_MATEMATICAS_9,
} from '../data/ejemplosPlaneacion';
import {
  calcularMinutosPorTipo,
  calcularResumenCoherencia,
  evaluarExposicionAdq,
  evaluarRelojOrbita,
} from './coherenciaService';

describe('coherenciaService', () => {
  it('calcula coherencia 5/5 para los dos ejemplos completos', () => {
    const resumenFisica = calcularResumenCoherencia(EJEMPLO_FISICA_10);
    expect(resumenFisica.indiceCoherencia).toBe(5);
    expect(resumenFisica.reloj.estado).toBe('optimo');
    expect(resumenFisica.exposicion.superaLimite).toBe(false);

    const resumenMat = calcularResumenCoherencia(EJEMPLO_MATEMATICAS_9);
    expect(resumenMat.indiceCoherencia).toBe(5);
    expect(resumenMat.reloj.estado).toBe('optimo');
    expect(resumenMat.exposicion.superaLimite).toBe(false);
  });

  it('detecta coherencia 0/5 en una planeación vacía', () => {
    const vacia = crearPlaneacionVacia('test-vacia');
    const resumen = calcularResumenCoherencia(vacia);
    expect(resumen.indiceCoherencia).toBe(0);
  });

  it('alerta cuando [ADQ] supera el 30% del tiempo', () => {
    const minutos = calcularMinutosPorTipo([
      {
        id: '1',
        nombre: 'Exposición larga',
        tipo: 'ADQ',
        minutos: 40,
        actividadDocente: '',
        actividadEstudiante: '',
        recursos: '',
        esCierreTransferencia: false,
      },
      {
        id: '2',
        nombre: 'Cierre',
        tipo: 'DISC',
        minutos: 20,
        actividadDocente: '',
        actividadEstudiante: '',
        recursos: '',
        esCierreTransferencia: true,
      },
    ]);
    const evaluacion = evaluarExposicionAdq(minutos, 60);
    expect(evaluacion.porcentajeAdq).toBe(67);
    expect(evaluacion.superaLimite).toBe(true);
    expect(evaluacion.estado).toBe('critico');
  });

  it('alerta cuando el cierre de transferencia tiene menos de 15 minutos', () => {
    const reloj = evaluarRelojOrbita(60, [
      {
        id: '1',
        nombre: 'Actividad principal',
        tipo: 'PRAC',
        minutos: 50,
        actividadDocente: '',
        actividadEstudiante: '',
        recursos: '',
        esCierreTransferencia: false,
      },
      {
        id: '2',
        nombre: 'Cierre breve',
        tipo: 'DISC',
        minutos: 10,
        actividadDocente: '',
        actividadEstudiante: '',
        recursos: '',
        esCierreTransferencia: true,
      },
    ]);
    expect(reloj.cierreEnRiesgo).toBe(true);
    expect(reloj.estado).toBe('alerta');
  });
});
