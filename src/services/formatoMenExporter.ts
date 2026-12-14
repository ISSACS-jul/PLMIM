import { CATALOGO_LAURILLARD } from '../data/catalogos';
import type { PlaneacionOrbital } from '../types/planeacion';
import { calcularResumenCoherencia } from './coherenciaService';

function valorOPlaceholder(texto: string): string {
  return texto.trim().length > 0 ? texto.trim() : 'Pendiente por diligenciar';
}

export function generarTextoFormatoMen(planeacion: PlaneacionOrbital): string {
  const resumen = calcularResumenCoherencia(planeacion);
  const { sol, orbitaEstructural, planetas, contingencia } = planeacion;
  const { curricular, siee, dua } = orbitaEstructural;

  const encabezado = [
    '================================================================',
    'PLANEACIÓN DIDÁCTICA — FORMATO INSTITUCIONAL MEN (PLMIM)',
    '================================================================',
    `Título: ${valorOPlaceholder(sol.tituloClase)}`,
    `Institución: ${valorOPlaceholder(sol.institucion)} | Área: ${valorOPlaceholder(sol.area)} | Grado: ${valorOPlaceholder(sol.grado)}`,
    `Duración total: ${sol.duracionMinutos} min (Asignados: ${resumen.reloj.minutosAsignados} min | [ADQ]: ${resumen.exposicion.porcentajeAdq}%)`,
    `Coherencia gravitacional: ${resumen.indiceCoherencia}/${resumen.puntajeMaximo}`,
    '',
    '1. NÚCLEO PEDAGÓGICO (SOL CENTRAL - EpC)',
    `   Fenómeno o reto detonante: ${valorOPlaceholder(sol.fenomenoDetonante)}`,
    `   Meta de comprensión: ${valorOPlaceholder(sol.metaComprension)}`,
    `   Conexión CRESE / PRAE: ${valorOPlaceholder(sol.conexionCrese)}`,
    '',
    '2. REFERENTES CURRICULARES (EBC / DBA / ICFES)',
    `   EBC: ${valorOPlaceholder(curricular.ebc)}`,
    `   DBA: ${valorOPlaceholder(curricular.dba)}`,
    `   Competencia ICFES: ${valorOPlaceholder(curricular.competenciaIcfes)}`,
    '',
    '3. EVALUACIÓN FORMATIVA Y SIEE (DECRETO 1290)',
    `   Producto tangible: ${valorOPlaceholder(siee.productoTangible)}`,
    `   Instrumento: ${valorOPlaceholder(siee.instrumentoValoracion)}`,
    `   Saber: ${valorOPlaceholder(siee.criterioSaber)}`,
    `   Hacer: ${valorOPlaceholder(siee.criterioHacer)}`,
    `   Ser: ${valorOPlaceholder(siee.criterioSer)}`,
    '',
    '4. INCLUSIÓN DUA Y PIAR (DECRETO 1421)',
    `   Representación: ${valorOPlaceholder(dua.representacion)}`,
    `   Expresión: ${valorOPlaceholder(dua.expresion)}`,
    `   Ajuste razonable PIAR: ${valorOPlaceholder(dua.ajustePiar)}`,
    '',
    '5. SECUENCIA DIDÁCTICA (ÓRBITA 2 - LAURILLARD)',
  ];

  const lineasPlanetas = planetas.map((planeta, indice) => {
    const info = CATALOGO_LAURILLARD[planeta.tipo];
    const marcaCierre = planeta.esCierreTransferencia ? ' [Cierre/Transferencia]' : '';
    return [
      `   ${indice + 1}. ${planeta.nombre} — [${info.codigo}] ${info.nombre} (${planeta.minutos} min)${marcaCierre}`,
      `      Docente: ${valorOPlaceholder(planeta.actividadDocente)}`,
      `      Estudiante: ${valorOPlaceholder(planeta.actividadEstudiante)}`,
      `      Recursos: ${valorOPlaceholder(planeta.recursos)}`,
    ].join('\n');
  });

  const cierre = [
    '',
    '6. CONTINGENCIA (ÓRBITA 3)',
    `   Plan B Conceptual: ${valorOPlaceholder(contingencia.planBConceptual)}`,
    `   Plan B Logístico (sin TIC): ${valorOPlaceholder(contingencia.planBLogistico)}`,
  ];

  return [...encabezado, ...lineasPlanetas, ...cierre].join('\n');
}

export function generarNombreArchivoBackup(planeacion: PlaneacionOrbital): string {
  const base = planeacion.sol.tituloClase
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
  const slug = base.length > 0 ? base : 'planeacion';
  return `plmim-${slug}.json`;
}
