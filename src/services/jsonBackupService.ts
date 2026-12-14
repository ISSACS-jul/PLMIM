import { LISTA_CODIGOS_LAURILLARD } from '../data/catalogos';
import type { CodigoLaurillard, PlaneacionOrbital } from '../types/planeacion';

function esObjeto(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === 'object' && valor !== null && !Array.isArray(valor);
}

function esTexto(valor: unknown): valor is string {
  return typeof valor === 'string';
}

function esCodigoLaurillard(valor: unknown): valor is CodigoLaurillard {
  return esTexto(valor) && LISTA_CODIGOS_LAURILLARD.includes(valor as CodigoLaurillard);
}

function validarPlaneta(valor: unknown): boolean {
  if (!esObjeto(valor)) {
    return false;
  }
  return (
    esTexto(valor.id) &&
    esTexto(valor.nombre) &&
    esCodigoLaurillard(valor.tipo) &&
    typeof valor.minutos === 'number' &&
    esTexto(valor.actividadDocente) &&
    esTexto(valor.actividadEstudiante) &&
    esTexto(valor.recursos) &&
    typeof valor.esCierreTransferencia === 'boolean'
  );
}

function validarSol(sol: unknown): boolean {
  if (!esObjeto(sol)) {
    return false;
  }
  return (
    esTexto(sol.tituloClase) &&
    esTexto(sol.grado) &&
    typeof sol.duracionMinutos === 'number' &&
    esTexto(sol.fenomenoDetonante) &&
    esTexto(sol.metaComprension)
  );
}

function validarOrbitaEstructural(orbita: unknown): boolean {
  if (!esObjeto(orbita)) {
    return false;
  }
  return (
    esObjeto(orbita.curricular) &&
    esObjeto(orbita.siee) &&
    esObjeto(orbita.dua)
  );
}

export function serializarPlaneacion(planeacion: PlaneacionOrbital): string {
  return JSON.stringify(planeacion, null, 2);
}

export function parsearPlaneacionJson(textoJson: string): PlaneacionOrbital {
  const dato: unknown = JSON.parse(textoJson);
  if (!esObjeto(dato)) {
    throw new Error('El archivo JSON no contiene un objeto de planeación válido.');
  }
  if (!esTexto(dato.id) || !validarSol(dato.sol)) {
    throw new Error('Faltan datos obligatorios del Sol Central en el archivo JSON.');
  }
  if (!validarOrbitaEstructural(dato.orbitaEstructural) || !esObjeto(dato.contingencia)) {
    throw new Error('La estructura de Órbita 1 o Contingencia no es válida.');
  }
  if (!Array.isArray(dato.planetas) || dato.planetas.length === 0) {
    throw new Error('La planeación debe incluir al menos un planeta en la Órbita 2.');
  }
  if (!dato.planetas.every(validarPlaneta)) {
    throw new Error('Uno o más planetas de la Órbita 2 tienen campos inválidos.');
  }
  return dato as unknown as PlaneacionOrbital;
}
