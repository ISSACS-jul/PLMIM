import { describe, expect, it } from 'vitest';
import { EJEMPLO_FISICA_10, EJEMPLO_MATEMATICAS_9 } from '../data/ejemplosPlaneacion';
import {
  duplicarPlaneacion,
  eliminarPlaneacionDeLista,
  filtrarPlaneaciones,
  guardarPlaneacionEnLista,
} from './bibliotecaService';

describe('bibliotecaService', () => {
  it('inserta una nueva planeación al inicio o actualiza la existente', () => {
    const inicial = [EJEMPLO_FISICA_10];
    const conNueva = guardarPlaneacionEnLista(inicial, EJEMPLO_MATEMATICAS_9);
    expect(conNueva).toHaveLength(2);
    expect(conNueva[0].id).toBe(EJEMPLO_MATEMATICAS_9.id);

    const modificada = {
      ...EJEMPLO_FISICA_10,
      sol: { ...EJEMPLO_FISICA_10.sol, tituloClase: 'Física actualizada' },
    };
    const trasEditar = guardarPlaneacionEnLista(conNueva, modificada);
    expect(trasEditar).toHaveLength(2);
    expect(trasEditar[1].sol.tituloClase).toBe('Física actualizada');
  });

  it('elimina una planeación por id', () => {
    const resultado = eliminarPlaneacionDeLista(
      [EJEMPLO_FISICA_10, EJEMPLO_MATEMATICAS_9],
      EJEMPLO_FISICA_10.id,
    );
    expect(resultado).toHaveLength(1);
    expect(resultado[0].id).toBe(EJEMPLO_MATEMATICAS_9.id);
  });

  it('duplica una planeación con nuevo id y sufijo (copia)', () => {
    const copia = duplicarPlaneacion(EJEMPLO_FISICA_10, 'copia-1');
    expect(copia.id).toBe('copia-1');
    expect(copia.sol.tituloClase).toContain('(copia)');
  });

  it('filtra por título, área o grado sin distinguir mayúsculas', () => {
    const lista = [EJEMPLO_FISICA_10, EJEMPLO_MATEMATICAS_9];
    expect(filtrarPlaneaciones(lista, 'parabólico')).toHaveLength(1);
    expect(filtrarPlaneaciones(lista, '9°')).toHaveLength(1);
    expect(filtrarPlaneaciones(lista, '   ')).toHaveLength(2);
  });
});
