import {
  LIMITE_PORCENTAJE_ADQ,
  MINUTOS_CIERRE_REQUERIDOS,
} from '../data/catalogos';
import type {
  CodigoLaurillard,
  EstadoAlerta,
  EstadoSatelites,
  EvaluacionExposicion,
  EvaluacionReloj,
  PlaneacionOrbital,
  PlanetaMomento,
  ResumenCoherencia,
} from '../types/planeacion';

function tieneTexto(valor: string): boolean {
  return valor.trim().length > 0;
}

export function calcularMinutosPorTipo(
  planetas: PlanetaMomento[],
): Record<CodigoLaurillard, number> {
  const totales: Record<CodigoLaurillard, number> = {
    ADQ: 0,
    INV: 0,
    PRAC: 0,
    PROD: 0,
    COL: 0,
    DISC: 0,
  };
  for (const planeta of planetas) {
    totales[planeta.tipo] += Math.max(0, planeta.minutos);
  }
  return totales;
}

function obtenerEstadoReloj(diferencia: number, cierreEnRiesgo: boolean): EstadoAlerta {
  if (Math.abs(diferencia) > 5) {
    return 'critico';
  }
  if (diferencia !== 0 || cierreEnRiesgo) {
    return 'alerta';
  }
  return 'optimo';
}

function construirMensajeReloj(diferencia: number, cierreEnRiesgo: boolean): string {
  if (diferencia > 0) {
    return `Sobran ${diferencia} min respecto a la duración del Sol.`;
  }
  if (diferencia < 0) {
    return `Faltan ${Math.abs(diferencia)} min por distribuir en Órbita 2.`;
  }
  if (cierreEnRiesgo) {
    return `Cierre en riesgo: asigna al menos ${MINUTOS_CIERRE_REQUERIDOS} min de transferencia.`;
  }
  return 'Tiempo equilibrado y cierre protegido.';
}

export function evaluarRelojOrbita(
  duracionTotal: number,
  planetas: PlanetaMomento[],
): EvaluacionReloj {
  const minutosAsignados = planetas.reduce((suma, p) => suma + Math.max(0, p.minutos), 0);
  const diferencia = minutosAsignados - duracionTotal;
  const minutosCierre = planetas
    .filter((p) => p.esCierreTransferencia)
    .reduce((suma, p) => suma + Math.max(0, p.minutos), 0);
  const cierreEnRiesgo = minutosCierre < MINUTOS_CIERRE_REQUERIDOS;

  return {
    minutosAsignados,
    duracionTotal,
    diferencia,
    cierreEnRiesgo,
    minutosCierre,
    estado: obtenerEstadoReloj(diferencia, cierreEnRiesgo),
    mensaje: construirMensajeReloj(diferencia, cierreEnRiesgo),
  };
}

export function evaluarExposicionAdq(
  minutosPorTipo: Record<CodigoLaurillard, number>,
  minutosAsignados: number,
): EvaluacionExposicion {
  const minutosAdq = minutosPorTipo.ADQ;
  const base = minutosAsignados > 0 ? minutosAsignados : 1;
  const porcentajeAdq = Math.round((minutosAdq / base) * 100);
  const porcentajeActivo = Math.max(0, 100 - porcentajeAdq);
  const superaLimite = porcentajeAdq > LIMITE_PORCENTAJE_ADQ;
  const estado: EstadoAlerta = superaLimite ? 'critico' : 'optimo';
  const mensaje = superaLimite
    ? `[ADQ] supera el ${LIMITE_PORCENTAJE_ADQ}%. Aumenta momentos activos.`
    : `Equilibrio saludable: ${porcentajeActivo}% aprendizaje activo.`;

  return {
    minutosAdq,
    porcentajeAdq,
    porcentajeActivo,
    superaLimite,
    estado,
    mensaje,
  };
}

function todosConTexto(valores: string[]): boolean {
  return valores.every(tieneTexto);
}

export function evaluarCompletitudSatelites(planeacion: PlaneacionOrbital): EstadoSatelites {
  const { sol, orbitaEstructural, contingencia } = planeacion;
  const { curricular, siee, dua } = orbitaEstructural;

  return {
    solCompleto: todosConTexto([
      sol.tituloClase,
      sol.grado,
      sol.fenomenoDetonante,
      sol.metaComprension,
    ]),
    curricularCompleto: todosConTexto([
      curricular.ebc,
      curricular.dba,
      curricular.competenciaIcfes,
    ]),
    sieeCompleto: todosConTexto([
      siee.productoTangible,
      siee.instrumentoValoracion,
      siee.criterioSaber,
      siee.criterioHacer,
      siee.criterioSer,
    ]),
    duaCompleto: todosConTexto([dua.representacion, dua.expresion, dua.ajustePiar]),
    contingenciaCompleta: todosConTexto([
      contingencia.planBConceptual,
      contingencia.planBLogistico,
    ]),
  };
}

export function calcularResumenCoherencia(planeacion: PlaneacionOrbital): ResumenCoherencia {
  const minutosPorTipo = calcularMinutosPorTipo(planeacion.planetas);
  const reloj = evaluarRelojOrbita(planeacion.sol.duracionMinutos, planeacion.planetas);
  const exposicion = evaluarExposicionAdq(minutosPorTipo, reloj.minutosAsignados);
  const satelites = evaluarCompletitudSatelites(planeacion);

  const indicadores = [
    satelites.solCompleto,
    satelites.curricularCompleto,
    satelites.sieeCompleto,
    satelites.duaCompleto,
    satelites.contingenciaCompleta,
  ];
  const indiceCoherencia = indicadores.filter(Boolean).length;

  return {
    reloj,
    exposicion,
    satelites,
    indiceCoherencia,
    puntajeMaximo: indicadores.length,
    minutosPorTipo,
  };
}
