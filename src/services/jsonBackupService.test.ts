import { describe, expect, it } from 'vitest';
import { EJEMPLO_MATEMATICAS_9 } from '../data/ejemplosPlaneacion';
import { parsearPlaneacionJson, serializarPlaneacion } from './jsonBackupService';

describe('jsonBackupService', () => {
  it('realiza ida y vuelta de serialización y parseo sin pérdida de datos', () => {
    const json = serializarPlaneacion(EJEMPLO_MATEMATICAS_9);
    const restaurada = parsearPlaneacionJson(json);
    expect(restaurada.id).toBe(EJEMPLO_MATEMATICAS_9.id);
    expect(restaurada.sol.tituloClase).toBe(EJEMPLO_MATEMATICAS_9.sol.tituloClase);
    expect(restaurada.planetas.length).toBe(EJEMPLO_MATEMATICAS_9.planetas.length);
  });

  it('lanza error claro si el JSON no tiene planetas válidos', () => {
    const jsonInvalido = JSON.stringify({
      ...EJEMPLO_MATEMATICAS_9,
      planetas: [],
    });
    expect(() => parsearPlaneacionJson(jsonInvalido)).toThrow(/al menos un planeta/i);
  });

  it('lanza error si el JSON no es un objeto', () => {
    expect(() => parsearPlaneacionJson('[]')).toThrow(/no contiene un objeto/i);
  });
});
