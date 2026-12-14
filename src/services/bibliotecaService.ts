import { EJEMPLOS_DISPONIBLES } from '../data/ejemplosPlaneacion';
import type { PlaneacionOrbital } from '../types/planeacion';

export const CLAVE_BIBLIOTECA = 'plmim:biblioteca:v1';

function clonarEjemplosIniciales(): PlaneacionOrbital[] {
  return EJEMPLOS_DISPONIBLES.map((e) => structuredClone(e));
}

export function cargarBiblioteca(): PlaneacionOrbital[] {
  try {
    const crudo = window.localStorage.getItem(CLAVE_BIBLIOTECA);
    if (!crudo) {
      return clonarEjemplosIniciales();
    }
    const parsed: unknown = JSON.parse(crudo);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return clonarEjemplosIniciales();
    }
    return parsed as PlaneacionOrbital[];
  } catch {
    return clonarEjemplosIniciales();
  }
}

export function guardarBiblioteca(lista: PlaneacionOrbital[]): void {
  try {
    window.localStorage.setItem(CLAVE_BIBLIOTECA, JSON.stringify(lista));
  } catch {
    // El almacenamiento local puede no estar disponible en contextos restringidos.
  }
}

export function guardarPlaneacionEnLista(
  lista: PlaneacionOrbital[],
  planeacion: PlaneacionOrbital,
): PlaneacionOrbital[] {
  const actualizada: PlaneacionOrbital = {
    ...planeacion,
    actualizadaEn: new Date().toISOString(),
  };
  const indice = lista.findIndex((item) => item.id === actualizada.id);
  if (indice === -1) {
    return [actualizada, ...lista];
  }
  const copia = [...lista];
  copia[indice] = actualizada;
  return copia;
}

export function eliminarPlaneacionDeLista(
  lista: PlaneacionOrbital[],
  id: string,
): PlaneacionOrbital[] {
  return lista.filter((item) => item.id !== id);
}

export function duplicarPlaneacion(
  original: PlaneacionOrbital,
  nuevoId: string,
): PlaneacionOrbital {
  const copia = structuredClone(original);
  copia.id = nuevoId;
  copia.actualizadaEn = new Date().toISOString();
  copia.sol.tituloClase = `${original.sol.tituloClase || 'Sin título'} (copia)`;
  return copia;
}

export function filtrarPlaneaciones(
  lista: PlaneacionOrbital[],
  busqueda: string,
): PlaneacionOrbital[] {
  const termino = busqueda.trim().toLowerCase();
  if (!termino) {
    return lista;
  }
  return lista.filter((p) => {
    const campos = [p.sol.tituloClase, p.sol.area, p.sol.grado, p.sol.institucion];
    return campos.some((c) => c.toLowerCase().includes(termino));
  });
}
