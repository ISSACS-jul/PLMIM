import { useState } from 'react';
import { HelpCircle, Sparkles } from 'lucide-react';
import { LIMITE_PORCENTAJE_ADQ } from '../data/catalogos';
import type { EstadoAlerta, EvaluacionExposicion } from '../types/planeacion';

const ESTILOS_ALERTA: Record<EstadoAlerta, string> = {
  optimo: 'border-tema-botanico/45 bg-tema-botanico/15 text-tema-texto',
  alerta: 'border-tema-acento/55 bg-tema-acento/15 text-tema-texto',
  critico: 'border-tema-rosa/55 bg-tema-rosa/15 text-tema-texto',
};

const COLOR_BARRA: Record<EstadoAlerta, string> = {
  optimo: 'bg-tema-botanico',
  alerta: 'bg-tema-acento',
  critico: 'bg-tema-rosa',
};

export function IndicadorExposicion({ exposicion }: { exposicion: EvaluacionExposicion }) {
  const [ayudaAbierta, setAyudaAbierta] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setAyudaAbierta((v) => !v)}
        aria-expanded={ayudaAbierta}
        className={`flex items-center gap-2 rounded-xl border px-2.5 py-1.5 text-xs transition hover:brightness-105 ${ESTILOS_ALERTA[exposicion.estado]}`}
        title="Haz clic para ver qué mide la exposición docente"
      >
        <Sparkles className="h-3.5 w-3.5 shrink-0 text-tema-acento" />
        <span className="font-semibold">
          Activa {exposicion.porcentajeActivo}%
        </span>
        <div className="h-1.5 w-12 overflow-hidden rounded-full bg-tema-elevado">
          <div
            className={`h-full transition-all duration-300 ${COLOR_BARRA[exposicion.estado]}`}
            style={{ width: `${Math.min(100, exposicion.porcentajeActivo)}%` }}
          />
        </div>
        <HelpCircle className="h-3 w-3 text-tema-suave" />
      </button>

      {ayudaAbierta && (
        <div
          className="animar-entrada absolute right-0 top-full z-40 mt-2 w-72 rounded-2xl border border-tema-borde bg-tema-superficie p-4 text-left shadow-xl"
          role="dialog"
          aria-label="Explicación del medidor de aprendizaje activo"
        >
          <p className="text-xs font-bold text-tema-texto">
            Equilibrio Docente vs. Estudiante
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-tema-suave">
            Mide qué porcentaje de la clase es <strong>aprendizaje activo</strong> (investigar,
            practicar, producir, colaborar o discutir) frente a <strong>exposición magistral [ADQ]</strong>.
          </p>
          <div className="mt-3 space-y-1.5 rounded-xl bg-tema-fondo/70 p-2.5 text-[11px]">
            <div className="flex justify-between">
              <span className="text-tema-botanico">Aprendizaje activo</span>
              <strong className="text-tema-texto">{exposicion.porcentajeActivo}%</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-tema-acento">Exposición [ADQ]</span>
              <strong className="text-tema-texto">
                {exposicion.minutosAdq} min ({exposicion.porcentajeAdq}%)
              </strong>
            </div>
          </div>
          <p className="mt-2.5 text-[11px] text-tema-suave">
            Regla pedagógica: mantén [ADQ] en <strong>{LIMITE_PORCENTAJE_ADQ}% o menos</strong>.
            Este medidor cambia automáticamente al editar el tipo o los minutos de cualquier momento
            del <strong>Anillo 2</strong>.
          </p>
          <button
            type="button"
            onClick={() => setAyudaAbierta(false)}
            className="mt-3 w-full rounded-lg bg-tema-elevado py-1.5 text-[11px] font-semibold text-tema-texto hover:bg-tema-borde"
          >
            Entendido
          </button>
        </div>
      )}
    </div>
  );
}
