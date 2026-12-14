import { MAX_PLANETAS } from '../data/catalogos';
import type {
  AsteroidesContingencia,
  DatosSol,
  PlaneacionOrbital,
  PlanetaMomento,
  SateliteCurricular,
  SateliteDua,
  SateliteSiee,
} from '../types/planeacion';

function conFechaActual(planeacion: PlaneacionOrbital): PlaneacionOrbital {
  return {
    ...planeacion,
    actualizadaEn: new Date().toISOString(),
  };
}

export function actualizarSol(
  planeacion: PlaneacionOrbital,
  cambios: Partial<DatosSol>,
): PlaneacionOrbital {
  return conFechaActual({
    ...planeacion,
    sol: { ...planeacion.sol, ...cambios },
  });
}

export function actualizarCurricular(
  planeacion: PlaneacionOrbital,
  cambios: Partial<SateliteCurricular>,
): PlaneacionOrbital {
  return conFechaActual({
    ...planeacion,
    orbitaEstructural: {
      ...planeacion.orbitaEstructural,
      curricular: { ...planeacion.orbitaEstructural.curricular, ...cambios },
    },
  });
}

export function actualizarSiee(
  planeacion: PlaneacionOrbital,
  cambios: Partial<SateliteSiee>,
): PlaneacionOrbital {
  return conFechaActual({
    ...planeacion,
    orbitaEstructural: {
      ...planeacion.orbitaEstructural,
      siee: { ...planeacion.orbitaEstructural.siee, ...cambios },
    },
  });
}

export function actualizarDua(
  planeacion: PlaneacionOrbital,
  cambios: Partial<SateliteDua>,
): PlaneacionOrbital {
  return conFechaActual({
    ...planeacion,
    orbitaEstructural: {
      ...planeacion.orbitaEstructural,
      dua: { ...planeacion.orbitaEstructural.dua, ...cambios },
    },
  });
}

export function actualizarContingencia(
  planeacion: PlaneacionOrbital,
  cambios: Partial<AsteroidesContingencia>,
): PlaneacionOrbital {
  return conFechaActual({
    ...planeacion,
    contingencia: { ...planeacion.contingencia, ...cambios },
  });
}

export function actualizarPlaneta(
  planeacion: PlaneacionOrbital,
  planetaId: string,
  cambios: Partial<PlanetaMomento>,
): PlaneacionOrbital {
  return conFechaActual({
    ...planeacion,
    planetas: planeacion.planetas.map((planeta) =>
      planeta.id === planetaId ? { ...planeta, ...cambios } : planeta,
    ),
  });
}

export function agregarPlaneta(
  planeacion: PlaneacionOrbital,
  nuevoId: string,
): PlaneacionOrbital {
  if (planeacion.planetas.length >= MAX_PLANETAS) {
    return planeacion;
  }
  const nuevoPlaneta: PlanetaMomento = {
    id: nuevoId,
    nombre: `Momento ${planeacion.planetas.length + 1}`,
    tipo: 'PRAC',
    minutos: 10,
    actividadDocente: '',
    actividadEstudiante: '',
    recursos: '',
    esCierreTransferencia: false,
  };
  return conFechaActual({
    ...planeacion,
    planetas: [...planeacion.planetas, nuevoPlaneta],
  });
}

export function eliminarPlaneta(
  planeacion: PlaneacionOrbital,
  planetaId: string,
): PlaneacionOrbital {
  if (planeacion.planetas.length <= 1) {
    return planeacion;
  }
  return conFechaActual({
    ...planeacion,
    planetas: planeacion.planetas.filter((planeta) => planeta.id !== planetaId),
  });
}

export function reordenarPlaneta(
  planeacion: PlaneacionOrbital,
  planetaId: string,
  direccion: 'izquierda' | 'derecha',
): PlaneacionOrbital {
  const indiceActual = planeacion.planetas.findIndex((p) => p.id === planetaId);
  if (indiceActual === -1) {
    return planeacion;
  }
  const destino = direccion === 'izquierda' ? indiceActual - 1 : indiceActual + 1;
  if (destino < 0 || destino >= planeacion.planetas.length) {
    return planeacion;
  }
  const copia = [...planeacion.planetas];
  const [movido] = copia.splice(indiceActual, 1);
  copia.splice(destino, 0, movido);
  return conFechaActual({
    ...planeacion,
    planetas: copia,
  });
}
