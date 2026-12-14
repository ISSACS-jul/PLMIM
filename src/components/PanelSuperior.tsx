import {
  ArrowLeft,
  Clock,
  Compass,
  FileSpreadsheet,
  Settings,
  ShieldCheck,
} from 'lucide-react';
import type { EstadoAlerta, ResumenCoherencia } from '../types/planeacion';
import { IndicadorExposicion } from './IndicadorExposicion';
import { LogoPlmim } from './LogoPlmim';

interface PropiedadesPanelSuperior {
  enEditor: boolean;
  tituloActivo: string;
  resumen: ResumenCoherencia | null;
  onVolverALista: () => void;
  onAbrirOpciones: () => void;
  onAbrirGuia: () => void;
  onAbrirFormatoMen: () => void;
}

const ESTILOS_ALERTA: Record<EstadoAlerta, string> = {
  optimo: 'border-tema-botanico/45 bg-tema-botanico/15 text-tema-texto',
  alerta: 'border-tema-acento/55 bg-tema-acento/15 text-tema-texto',
  critico: 'border-tema-rosa/55 bg-tema-rosa/15 text-tema-texto',
};

export function PanelSuperior({
  enEditor,
  tituloActivo,
  resumen,
  onVolverALista,
  onAbrirOpciones,
  onAbrirGuia,
  onAbrirFormatoMen,
}: PropiedadesPanelSuperior) {
  const estadoCoherencia: EstadoAlerta = !resumen
    ? 'optimo'
    : resumen.indiceCoherencia === resumen.puntajeMaximo
      ? 'optimo'
      : resumen.indiceCoherencia >= 3
        ? 'alerta'
        : 'critico';

  return (
    <header className="no-print superficie-cristal sticky top-0 z-30 border-b border-tema-borde px-4 py-2.5">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-2.5">
        <div className="flex min-w-0 items-center gap-3">
          {enEditor ? (
            <button
              type="button"
              onClick={onVolverALista}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-tema-borde bg-tema-elevado px-2.5 py-1.5 text-xs font-semibold text-tema-texto transition hover:border-tema-acento"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Planeaciones
            </button>
          ) : (
            <div className="flex items-center gap-2.5">
              <LogoPlmim className="h-9 w-9 shrink-0 drop-shadow-sm" />
              <div>
                <h1 className="text-sm font-bold leading-tight tracking-wide text-tema-texto">
                  PLMIM
                </h1>
                <p className="text-[10px] leading-tight text-tema-suave">
                  Jardín Orbital · Suite MIM
                </p>
              </div>
            </div>
          )}

          {enEditor && (
            <div className="hidden items-center gap-2 border-l border-tema-borde pl-3 sm:flex">
              <LogoPlmim className="h-7 w-7 shrink-0" />
              <span className="max-w-[260px] truncate text-xs font-bold text-tema-texto">
                {tituloActivo || 'Planeación sin título'}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {enEditor && resumen && (
            <>
              <div
                title={resumen.reloj.mensaje}
                className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs ${ESTILOS_ALERTA[resumen.reloj.estado]}`}
              >
                <Clock className="h-3.5 w-3.5 shrink-0 text-tema-cielo" />
                <span className="font-semibold">
                  {resumen.reloj.minutosAsignados}/{resumen.reloj.duracionTotal}m
                </span>
                {resumen.reloj.cierreEnRiesgo && (
                  <span className="rounded bg-tema-acento/25 px-1.5 py-0.5 text-[10px] font-semibold">
                    Cierre &lt;15m
                  </span>
                )}
              </div>

              <IndicadorExposicion exposicion={resumen.exposicion} />

              <div
                title="Índice de Coherencia (Semilla + Anillo 1 + Anillo 3)"
                className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold ${ESTILOS_ALERTA[estadoCoherencia]}`}
              >
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-tema-botanico" />
                <span>
                  {resumen.indiceCoherencia}/{resumen.puntajeMaximo}
                </span>
              </div>

              <button
                type="button"
                onClick={onAbrirGuia}
                className="inline-flex items-center gap-1.5 rounded-xl border border-tema-borde bg-tema-elevado px-2.5 py-1.5 text-xs font-medium text-tema-texto transition hover:border-tema-cielo"
              >
                <Compass className="h-3.5 w-3.5 text-tema-cielo" />
                <span className="hidden md:inline">Guía</span>
              </button>

              <button
                type="button"
                onClick={onAbrirFormatoMen}
                className="inline-flex items-center gap-1.5 rounded-xl border border-tema-botanico/45 bg-tema-botanico/20 px-2.5 py-1.5 text-xs font-semibold text-tema-texto transition hover:bg-tema-botanico/30"
              >
                <FileSpreadsheet className="h-3.5 w-3.5 text-tema-botanico" />
                Formato MEN
              </button>
            </>
          )}

          <button
            type="button"
            onClick={onAbrirOpciones}
            aria-label="Abrir opciones del sistema"
            className="inline-flex items-center gap-1.5 rounded-xl border border-tema-borde bg-tema-elevado px-2.5 py-1.5 text-xs font-semibold text-tema-texto transition hover:border-tema-acento"
          >
            <Settings className="h-3.5 w-3.5 text-tema-acento" />
            <span className="hidden sm:inline">Opciones</span>
          </button>
        </div>
      </div>
    </header>
  );
}
