import { useRef, type ChangeEvent } from 'react';
import { Copy, Download, Printer, Upload, X } from 'lucide-react';
import { CATALOGO_LAURILLARD } from '../data/catalogos';
import { generarNombreArchivoBackup, generarTextoFormatoMen } from '../services/formatoMenExporter';
import { parsearPlaneacionJson, serializarPlaneacion } from '../services/jsonBackupService';
import type { PlaneacionOrbital, ResumenCoherencia } from '../types/planeacion';
import { descargarArchivoJson, leerArchivoTexto } from '../utils/archivosJson';
import { obtenerMensajeError } from '../utils/errores';
import { copiarAlPortapapeles } from '../utils/portapapeles';
import { GraficoDistribucionEcharts } from './GraficoDistribucionEcharts';

interface PropiedadesFormatoMen {
  abierto: boolean;
  planeacion: PlaneacionOrbital;
  resumen: ResumenCoherencia;
  modoClaro?: boolean;
  onCerrar: () => void;
  onImportar: (planeacion: PlaneacionOrbital) => void;
  onNotificar: (mensaje: string, tipo: 'ok' | 'error') => void;
}

function mostrar(valor: string): string {
  return valor.trim().length > 0 ? valor : 'Pendiente por diligenciar';
}

export function FormatoMenModal({
  abierto,
  planeacion,
  resumen,
  modoClaro = false,
  onCerrar,
  onImportar,
  onNotificar,
}: PropiedadesFormatoMen) {
  const inputArchivoRef = useRef<HTMLInputElement | null>(null);

  if (!abierto) {
    return null;
  }

  const { sol, orbitaEstructural, planetas, contingencia } = planeacion;
  const { curricular, siee, dua } = orbitaEstructural;

  const manejarCopiar = async () => {
    try {
      await copiarAlPortapapeles(generarTextoFormatoMen(planeacion));
      onNotificar('Planeación copiada en texto plano oficial MEN.', 'ok');
    } catch (error) {
      onNotificar(obtenerMensajeError(error), 'error');
    }
  };

  const manejarExportarJson = () => {
    const contenido = serializarPlaneacion(planeacion);
    descargarArchivoJson(contenido, generarNombreArchivoBackup(planeacion));
    onNotificar('Respaldo JSON descargado correctamente.', 'ok');
  };

  const manejarImportarJson = async (evento: ChangeEvent<HTMLInputElement>) => {
    const archivo = evento.target.files?.[0];
    evento.target.value = '';
    if (!archivo) {
      return;
    }
    try {
      const texto = await leerArchivoTexto(archivo);
      const importada = parsearPlaneacionJson(texto);
      onImportar(importada);
      onNotificar('Planeación importada desde respaldo JSON.', 'ok');
    } catch (error) {
      onNotificar(obtenerMensajeError(error), 'error');
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/45 p-3 backdrop-blur-sm">
      <div className="animar-entrada print-area flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-tema-borde bg-tema-superficie shadow-2xl">
        <div className="no-print flex flex-wrap items-center justify-between gap-2 border-b border-tema-borde px-5 py-3.5">
          <div>
            <h2 className="text-base font-bold text-tema-texto">Compilador Institucional — Formato MEN</h2>
            <p className="text-xs text-tema-suave">
              Traducción automática del jardín orbital lista para copiar, imprimir/PDF o respaldar
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={manejarCopiar}
              className="inline-flex items-center gap-1.5 rounded-xl border border-tema-borde bg-tema-elevado px-2.5 py-1.5 text-xs font-medium text-tema-texto hover:border-tema-acento"
            >
              <Copy className="h-3.5 w-3.5" />
              Copiar texto
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-tema-acento px-2.5 py-1.5 text-xs font-semibold text-tema-acento-texto hover:brightness-105"
            >
              <Printer className="h-3.5 w-3.5" />
              Imprimir / PDF
            </button>
            <button
              type="button"
              onClick={manejarExportarJson}
              className="inline-flex items-center gap-1.5 rounded-xl border border-tema-lavanda/50 bg-tema-lavanda/20 px-2.5 py-1.5 text-xs font-medium text-tema-texto hover:bg-tema-lavanda/30"
            >
              <Download className="h-3.5 w-3.5" />
              Exportar JSON
            </button>
            <button
              type="button"
              onClick={() => inputArchivoRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-tema-cielo/50 bg-tema-cielo/20 px-2.5 py-1.5 text-xs font-medium text-tema-texto hover:bg-tema-cielo/30"
            >
              <Upload className="h-3.5 w-3.5" />
              Importar JSON
            </button>
            <input
              ref={inputArchivoRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={manejarImportarJson}
            />
            <button
              type="button"
              onClick={onCerrar}
              className="rounded-lg p-1.5 text-tema-suave hover:bg-tema-elevado hover:text-tema-texto"
              aria-label="Cerrar Formato MEN"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-5 text-xs text-tema-texto print:text-slate-900">
          <div className="rounded-xl border border-tema-borde bg-tema-fondo/70 p-4 print:border-slate-300 print:bg-white">
            <h3 className="text-sm font-bold text-tema-acento print:text-slate-900">
              {mostrar(sol.tituloClase)}
            </h3>
            <p className="mt-1 text-tema-suave print:text-slate-600">
              Institución: {mostrar(sol.institucion)} · Área: {mostrar(sol.area)} · Grado:{' '}
              {sol.grado} · Duración: {sol.duracionMinutos} min · Coherencia:{' '}
              {resumen.indiceCoherencia}/{resumen.puntajeMaximo}
            </p>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <div>
                <span className="font-semibold text-tema-acento print:text-slate-800">
                  Fenómeno / Reto Detonante:
                </span>
                <p className="mt-0.5 text-tema-suave print:text-slate-700">
                  {mostrar(sol.fenomenoDetonante)}
                </p>
              </div>
              <div>
                <span className="font-semibold text-tema-acento print:text-slate-800">
                  Meta de Comprensión (EpC):
                </span>
                <p className="mt-0.5 text-tema-suave print:text-slate-700">
                  {mostrar(sol.metaComprension)}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <div className="rounded-xl border border-tema-cielo/40 bg-tema-fondo/60 p-3 print:border-slate-300 print:bg-white">
              <h4 className="font-bold text-tema-cielo print:text-slate-900">EBC / DBA / ICFES</h4>
              <p className="mt-1"><strong>EBC:</strong> {mostrar(curricular.ebc)}</p>
              <p className="mt-1"><strong>DBA:</strong> {mostrar(curricular.dba)}</p>
              <p className="mt-1"><strong>ICFES:</strong> {mostrar(curricular.competenciaIcfes)}</p>
            </div>
            <div className="rounded-xl border border-tema-cielo/40 bg-tema-fondo/60 p-3 print:border-slate-300 print:bg-white">
              <h4 className="font-bold text-tema-cielo print:text-slate-900">SIEE (Decreto 1290)</h4>
              <p className="mt-1"><strong>Producto:</strong> {mostrar(siee.productoTangible)}</p>
              <p className="mt-1"><strong>Instrumento:</strong> {mostrar(siee.instrumentoValoracion)}</p>
              <p className="mt-1"><strong>Saber / Hacer / Ser:</strong> {mostrar(siee.criterioSaber)} | {mostrar(siee.criterioHacer)} | {mostrar(siee.criterioSer)}</p>
            </div>
            <div className="rounded-xl border border-tema-cielo/40 bg-tema-fondo/60 p-3 print:border-slate-300 print:bg-white">
              <h4 className="font-bold text-tema-cielo print:text-slate-900">DUA / PIAR (Decreto 1421)</h4>
              <p className="mt-1"><strong>Representación:</strong> {mostrar(dua.representacion)}</p>
              <p className="mt-1"><strong>Expresión:</strong> {mostrar(dua.expresion)}</p>
              <p className="mt-1"><strong>PIAR:</strong> {mostrar(dua.ajustePiar)}</p>
            </div>
          </div>

          <div className="mt-4 overflow-x-auto rounded-xl border border-tema-borde print:border-slate-300">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="bg-tema-elevado text-tema-texto print:bg-slate-100 print:text-slate-900">
                <tr>
                  <th className="p-2.5">Momento</th>
                  <th className="p-2.5">Tipo</th>
                  <th className="p-2.5">Min</th>
                  <th className="p-2.5">Docente</th>
                  <th className="p-2.5">Estudiante</th>
                  <th className="p-2.5">Recursos</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-tema-borde print:divide-slate-300">
                {planetas.map((planeta) => {
                  const info = CATALOGO_LAURILLARD[planeta.tipo];
                  return (
                    <tr key={planeta.id}>
                      <td className="p-2.5 font-semibold">{planeta.nombre}</td>
                      <td className="p-2.5 font-bold" style={{ color: info.color }}>
                        [{info.codigo}]
                      </td>
                      <td className="p-2.5">{planeta.minutos}</td>
                      <td className="p-2.5">{mostrar(planeta.actividadDocente)}</td>
                      <td className="p-2.5">{mostrar(planeta.actividadEstudiante)}</td>
                      <td className="p-2.5">{mostrar(planeta.recursos)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-tema-rosa/40 bg-tema-fondo/60 p-3 print:border-slate-300 print:bg-white">
              <h4 className="font-bold text-tema-rosa print:text-slate-900">Contingencia (Anillo 3)</h4>
              <p className="mt-1"><strong>Plan B Conceptual:</strong> {mostrar(contingencia.planBConceptual)}</p>
              <p className="mt-1"><strong>Plan B Logístico:</strong> {mostrar(contingencia.planBLogistico)}</p>
              <p className="mt-1"><strong>CRESE / PRAE:</strong> {mostrar(sol.conexionCrese)}</p>
            </div>
            <div className="no-print rounded-xl border border-tema-borde bg-tema-fondo/60 p-3">
              <h4 className="mb-1 font-bold text-tema-botanico">
                Distribución Laurillard (Activo {resumen.exposicion.porcentajeActivo}% / [ADQ]{' '}
                {resumen.exposicion.porcentajeAdq}%)
              </h4>
              <GraficoDistribucionEcharts
                minutosPorTipo={resumen.minutosPorTipo}
                modoClaro={modoClaro}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
