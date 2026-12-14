/**
 * Contratos principales de PLMIM.
 * Deben coincidir exactamente en nombre y tipo (camelCase) con src-tauri/src/lib.rs.
 */

export type CodigoLaurillard = 'ADQ' | 'INV' | 'PRAC' | 'PROD' | 'COL' | 'DISC';

export type TipoNodoSeleccionado =
  | 'sol'
  | 'satelite-curricular'
  | 'satelite-siee'
  | 'satelite-dua'
  | 'planeta'
  | 'asteroide-conceptual'
  | 'asteroide-logistico';

export interface SeleccionNodo {
  tipo: TipoNodoSeleccionado;
  planetaId?: string;
}

export interface DatosSol {
  tituloClase: string;
  institucion: string;
  area: string;
  grado: string;
  duracionMinutos: number;
  fenomenoDetonante: string;
  metaComprension: string;
  conexionCrese: string;
}

export interface SateliteCurricular {
  ebc: string;
  dba: string;
  competenciaIcfes: string;
}

export interface SateliteSiee {
  productoTangible: string;
  instrumentoValoracion: string;
  criterioSaber: string;
  criterioHacer: string;
  criterioSer: string;
}

export interface SateliteDua {
  representacion: string;
  expresion: string;
  ajustePiar: string;
}

export interface OrbitaEstructural {
  curricular: SateliteCurricular;
  siee: SateliteSiee;
  dua: SateliteDua;
}

export interface PlanetaMomento {
  id: string;
  nombre: string;
  tipo: CodigoLaurillard;
  minutos: number;
  actividadDocente: string;
  actividadEstudiante: string;
  recursos: string;
  esCierreTransferencia: boolean;
}

export interface AsteroidesContingencia {
  planBConceptual: string;
  planBLogistico: string;
}

export interface PlaneacionOrbital {
  id: string;
  version: string;
  actualizadaEn: string;
  sol: DatosSol;
  orbitaEstructural: OrbitaEstructural;
  planetas: PlanetaMomento[];
  contingencia: AsteroidesContingencia;
}

export type EstadoAlerta = 'optimo' | 'alerta' | 'critico';

export interface EvaluacionReloj {
  minutosAsignados: number;
  duracionTotal: number;
  diferencia: number;
  cierreEnRiesgo: boolean;
  minutosCierre: number;
  estado: EstadoAlerta;
  mensaje: string;
}

export interface EvaluacionExposicion {
  minutosAdq: number;
  porcentajeAdq: number;
  porcentajeActivo: number;
  superaLimite: boolean;
  estado: EstadoAlerta;
  mensaje: string;
}

export interface EstadoSatelites {
  solCompleto: boolean;
  curricularCompleto: boolean;
  sieeCompleto: boolean;
  duaCompleto: boolean;
  contingenciaCompleta: boolean;
}

export interface ResumenCoherencia {
  reloj: EvaluacionReloj;
  exposicion: EvaluacionExposicion;
  satelites: EstadoSatelites;
  indiceCoherencia: number;
  puntajeMaximo: number;
  minutosPorTipo: Record<CodigoLaurillard, number>;
}
