import { describe, expect, it } from 'vitest';
import {
  obtenerDefinicionTema,
  PREFERENCIAS_POR_DEFECTO,
  sanitizarPreferencias,
  TEMAS_DISPONIBLES,
} from './preferenciasService';

describe('preferenciasService', () => {
  it('devuelve valores por defecto cuando la entrada no es un objeto válido', () => {
    expect(sanitizarPreferencias(null)).toEqual(PREFERENCIAS_POR_DEFECTO);
    expect(sanitizarPreferencias('invalido')).toEqual(PREFERENCIAS_POR_DEFECTO);
    expect(sanitizarPreferencias(123)).toEqual(PREFERENCIAS_POR_DEFECTO);
  });

  it('conserva tema y escala válidos', () => {
    expect(sanitizarPreferencias({ tema: 'bosque-pastel', escala: 110 })).toEqual({
      tema: 'bosque-pastel',
      escala: 110,
    });
  });

  it('reemplaza tema o escala inválidos por el valor por defecto', () => {
    expect(sanitizarPreferencias({ tema: 'neon-falso', escala: 999 })).toEqual(
      PREFERENCIAS_POR_DEFECTO,
    );
    expect(sanitizarPreferencias({ tema: 'lavanda-alba', escala: 75 })).toEqual({
      tema: 'lavanda-alba',
      escala: 100,
    });
  });

  it('retorna la definición correcta de cada tema', () => {
    const bosque = obtenerDefinicionTema('bosque-pastel');
    expect(bosque.esClaro).toBe(true);
    expect(TEMAS_DISPONIBLES.length).toBeGreaterThanOrEqual(4);
  });
});
