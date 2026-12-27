import { useRef, type ChangeEvent } from 'react';
import {
  Check,
  Download,
  FileSpreadsheet,
  Maximize2,
  Palette,
  RotateCcw,
  Upload,
  X,
} from 'lucide-react';
import { generarNombreArchivoBackup } from '../services/formatoMenExporter';
import { parsearPlaneacionJson, serializarPlaneacion } from '../services/jsonBackupService';
import {
  ESCALAS_DISPONIBLES,
  PREFERENCIAS_POR_DEFECTO,
  TEMAS_DISPONIBLES,
  type EscalaInterfaz,
  type PreferenciasApp,
  type TemaVisual,
} from '../services/preferenciasService';
import type { PlaneacionOrbital } from '../types/planeacion';
import { descargarArchivoJson, leerArchivoTexto } from '../utils/archivosJson';
import { obtenerMensajeError } from '../utils/errores';

interface PropiedadesOpcionesDrawer {
  abierto: boolean;
  preferencias: PreferenciasApp;
  planeacionActiva: PlaneacionOrbital | null;
  onCerrar: () => void;
  onCambiarPreferencias: (nuevas: PreferenciasApp) => void;
  onImportarPlaneacion: (planeacion: PlaneacionOrbital) => void;
  onAbrirFormatoMen: () => void;
  onNotificar: (mensaje: string, tipo: 'ok' | 'error') => void;
}

export function OpcionesDrawer({
  abierto,
  preferencias,
  planeacionActiva,
  onCerrar,
  onCambiarPreferencias,
  onImportarPlaneacion,
  onAbrirFormatoMen,
  onNotificar,
}: PropiedadesOpcionesDrawer) {
  const inputArchivoRef = useRef<HTMLInputElement | null>(null);

  if (!abierto) {
    return null;
  }

  const cambiarTema = (tema: TemaVisual) => {
    onCambiarPreferencias({ ...preferencias, tema });
  };

  const cambiarEscala = (escala: EscalaInterfaz) => {
    onCambiarPreferencias({ ...preferencias, escala });
  };

  const manejarExportarJson = () => {
    if (!planeacionActiva) {
      onNotificar('Abre una planeación para exportarla.', 'error');
      return;
    }
    const contenido = serializarPlaneacion(planeacionActiva);
    descargarArchivoJson(contenido, generarNombreArchivoBackup(planeacionActiva));
    onNotificar('Respaldo JSON descargado.', 'ok');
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
      onImportarPlaneacion(importada);
      onCerrar();
      onNotificar('Planeación importada y añadida a tu lista.', 'ok');
    } catch (error) {
      onNotificar(obtenerMensajeError(error), 'error');
    }
  };

  const restaurarDefecto = () => {
    onCambiarPreferencias({ ...PREFERENCIAS_POR_DEFECTO });
    onNotificar('Preferencias visuales restauradas.', 'ok');
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-opciones-drawer"
      onClick={onCerrar}
    >
      <aside
        className="mim-ajustes mim-cajon animar-panel flex h-full w-full max-w-xl flex-col border-l border-tema-borde bg-tema-superficie shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-tema-borde px-6 py-5">
          <div>
            <h2 id="titulo-opciones-drawer" className="text-lg font-bold text-tema-texto">
              Opciones del Sistema
            </h2>
            <p className="mt-0.5 text-xs text-tema-suave">
              Temas pastel, tamaño de la interfaz e importación/exportación
            </p>
          </div>
          <button
            type="button"
            onClick={onCerrar}
            aria-label="Cerrar opciones"
            className="rounded-xl p-1.5 text-tema-suave transition hover:bg-tema-elevado hover:text-tema-texto"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          <section className="mim-seccion rounded-2xl border border-tema-borde bg-tema-fondo/55 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-tema-texto">
                <Palette className="h-4 w-4 text-tema-acento" />
                1. Tema visual y escala
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-tema-botanico/15 px-2.5 py-0.5 text-[10px] font-semibold text-tema-botanico">
                <Check className="h-3 w-3" />
                Se aplica y guarda al instante
              </span>
            </div>

            <p className="mt-3 text-xs font-medium text-tema-suave">Tema de color:</p>
            <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
              {TEMAS_DISPONIBLES.map((tema) => {
                const activo = preferencias.tema === tema.id;
                return (
                  <button
                    key={tema.id}
                    type="button"
                    onClick={() => cambiarTema(tema.id)}
                    className={`rounded-xl border p-3 text-left transition ${
                      activo
                        ? 'border-tema-acento bg-tema-acento/15 shadow-sm'
                        : 'border-tema-borde bg-tema-superficie/70 hover:border-tema-acento/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-black/15"
                          style={{ backgroundColor: tema.muestraFondo }}
                        />
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-black/15"
                          style={{ backgroundColor: tema.muestraAcento }}
                        />
                        <span className="text-xs font-bold text-tema-texto">{tema.nombre}</span>
                      </div>
                      {activo && (
                        <span className="rounded-full bg-tema-acento px-1.5 py-0.5 text-[10px] font-bold text-tema-acento-texto">
                          Activo
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-[11px] leading-snug text-tema-suave">
                      {tema.descripcion}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-tema-suave">
                <Maximize2 className="h-3.5 w-3.5 text-tema-botanico" />
                Tamaño de la interfaz:
              </span>
              <span className="rounded-full bg-tema-elevado px-2 py-0.5 text-[10px] font-semibold text-tema-acento">
                {preferencias.escala}%
              </span>
            </div>
            <div className="mt-2 grid grid-cols-4 gap-2">
              {ESCALAS_DISPONIBLES.map((opcion) => {
                const activo = preferencias.escala === opcion.valor;
                const etiquetaCorta = opcion.etiqueta.split(' ')[0];
                return (
                  <button
                    key={opcion.valor}
                    type="button"
                    onClick={() => cambiarEscala(opcion.valor)}
                    className={`rounded-xl border px-2 py-2.5 text-center transition ${
                      activo
                        ? 'border-tema-acento bg-tema-acento text-tema-acento-texto shadow-sm'
                        : 'border-tema-borde bg-tema-superficie/70 text-tema-texto hover:border-tema-acento/60'
                    }`}
                  >
                    <span className="block text-sm font-bold">{opcion.valor}%</span>
                    <span className="block text-[10px] opacity-85">{etiquetaCorta}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="mim-seccion rounded-2xl border border-tema-borde bg-tema-fondo/55 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-tema-texto">
              <Download className="h-4 w-4 text-tema-cielo" />
              2. Importar y exportar planeaciones
            </div>
            <p className="mt-1.5 text-xs text-tema-suave">
              Respalda la planeación abierta en JSON o carga un archivo para añadirlo a tu lista.
            </p>

            <div className="mt-3.5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={() => inputArchivoRef.current?.click()}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-tema-cielo/50 bg-tema-cielo/15 px-3.5 py-2 text-xs font-semibold text-tema-texto transition hover:bg-tema-cielo/25"
              >
                <Upload className="h-3.5 w-3.5 text-tema-cielo" />
                Importar respaldo (.json)
              </button>

              <button
                type="button"
                disabled={!planeacionActiva}
                onClick={manejarExportarJson}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-tema-acento px-3.5 py-2 text-xs font-bold text-tema-acento-texto transition hover:brightness-105 disabled:opacity-40"
              >
                <Download className="h-3.5 w-3.5" />
                Exportar actual (.json)
              </button>

              {planeacionActiva && (
                <button
                  type="button"
                  onClick={() => {
                    onCerrar();
                    onAbrirFormatoMen();
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-tema-botanico/45 bg-tema-botanico/15 px-3.5 py-2 text-xs font-semibold text-tema-texto transition hover:bg-tema-botanico/25"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5 text-tema-botanico" />
                  Formato MEN / PDF
                </button>
              )}
            </div>

            <input
              ref={inputArchivoRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={manejarImportarJson}
            />
          </section>
        </div>

        <div className="flex items-center justify-between border-t border-tema-borde px-6 py-3.5">
          <button
            type="button"
            onClick={restaurarDefecto}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-tema-suave transition hover:text-tema-texto"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restaurar valores por defecto
          </button>
          <button
            type="button"
            onClick={onCerrar}
            className="rounded-xl bg-tema-elevado px-4 py-1.5 text-xs font-semibold text-tema-texto transition hover:bg-tema-borde"
          >
            Listo
          </button>
        </div>
      </aside>
    </div>
  );
}
