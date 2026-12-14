/**
 * Descarga un archivo de texto JSON desde el navegador.
 */
export function descargarArchivoJson(contenido: string, nombreArchivo: string): void {
  const blob = new Blob([contenido], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement('a');
  enlace.href = url;
  enlace.download = nombreArchivo;
  document.body.appendChild(enlace);
  enlace.click();
  document.body.removeChild(enlace);
  URL.revokeObjectURL(url);
}

/**
 * Lee el contenido textual de un archivo JSON seleccionado por el usuario.
 */
export function leerArchivoTexto(archivo: File): Promise<string> {
  return archivo.text();
}
