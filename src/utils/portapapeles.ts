/**
 * Copia texto al portapapeles usando la API moderna del navegador.
 */
export async function copiarAlPortapapeles(texto: string): Promise<void> {
  if (!navigator.clipboard) {
    throw new Error('Tu navegador no permite acceso automático al portapapeles.');
  }
  await navigator.clipboard.writeText(texto);
}
