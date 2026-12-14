import { describe, expect, it } from 'vitest';
import { crearPlaneacionVacia, EJEMPLO_FISICA_10 } from '../data/ejemplosPlaneacion';
import { generarNombreArchivoBackup, generarTextoFormatoMen } from './formatoMenExporter';

describe('formatoMenExporter', () => {
  it('incluye todas las secciones oficiales del MEN en el texto exportado', () => {
    const texto = generarTextoFormatoMen(EJEMPLO_FISICA_10);
    expect(texto).toContain('FORMATO INSTITUCIONAL MEN (PLMIM)');
    expect(texto).toContain('Movimiento Parabólico');
    expect(texto).toContain('EBC:');
    expect(texto).toContain('DBA:');
    expect(texto).toContain('DECRETO 1290');
    expect(texto).toContain('DECRETO 1421');
    expect(texto).toContain('Plan B Conceptual:');
    expect(texto).toContain('Plan B Logístico (sin TIC):');
  });

  it('muestra placeholders legibles cuando faltan campos en una planeación vacía', () => {
    const texto = generarTextoFormatoMen(crearPlaneacionVacia('vacia'));
    expect(texto).toContain('Pendiente por diligenciar');
  });

  it('genera un nombre de archivo JSON seguro y sin acentos', () => {
    const nombre = generarNombreArchivoBackup(EJEMPLO_FISICA_10);
    expect(nombre).toMatch(/^plmim-[a-z0-9-]+\.json$/);
    expect(nombre).not.toContain('ó');
  });
});
