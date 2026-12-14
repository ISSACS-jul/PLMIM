import { useState } from 'react';
import { ArrowRight, CheckCircle2, Compass, X } from 'lucide-react';
import { PASOS_GUIA_ESPIRAL } from '../data/catalogos';
import type { TipoNodoSeleccionado } from '../types/planeacion';

interface PropiedadesGuia {
  abierto: boolean;
  onCerrar: () => void;
  onIrANodo: (tipo: TipoNodoSeleccionado) => void;
}

export function GuiaEspiralModal({ abierto, onCerrar, onIrANodo }: PropiedadesGuia) {
  const [pasoIndice, setPasoIndice] = useState(0);

  if (!abierto) {
    return null;
  }

  const paso = PASOS_GUIA_ESPIRAL[pasoIndice];
  const progreso = Math.round(((pasoIndice + 1) / PASOS_GUIA_ESPIRAL.length) * 100);

  const irAlNodo = () => {
    onIrANodo(paso.nodoDestino);
    onCerrar();
  };

  return (
    <div
      className="no-print fixed inset-0 z-40 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-guia-espiral"
    >
      <div className="animar-entrada w-full max-w-xl rounded-2xl border border-tema-borde bg-tema-superficie p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="rounded-xl bg-tema-cielo/20 p-2 text-tema-cielo">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <h2 id="titulo-guia-espiral" className="text-base font-bold text-tema-texto">
                Guía Espiral (15 minutos)
              </h2>
              <p className="text-xs text-tema-suave">
                Recorrido en 6 pasos basado en Diseño Inverso y EpC
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCerrar}
            className="rounded-lg p-1.5 text-tema-suave hover:bg-tema-elevado hover:text-tema-texto"
            aria-label="Cerrar guía"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-tema-elevado">
          <div className="h-full bg-tema-cielo transition-all duration-300" style={{ width: `${progreso}%` }} />
        </div>

        <div className="mt-5 grid grid-cols-6 gap-1.5">
          {PASOS_GUIA_ESPIRAL.map((item, indice) => (
            <button
              key={item.numero}
              type="button"
              onClick={() => setPasoIndice(indice)}
              className={`rounded-xl border py-1.5 text-xs font-bold transition ${
                indice === pasoIndice
                  ? 'border-tema-cielo bg-tema-cielo/20 text-tema-texto'
                  : 'border-tema-borde bg-tema-fondo/60 text-tema-suave hover:text-tema-texto'
              }`}
            >
              {item.numero}
            </button>
          ))}
        </div>

        <div className="mt-5 rounded-xl border border-tema-borde bg-tema-fondo/65 p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-tema-texto">
              Paso {paso.numero}: {paso.titulo}
            </h3>
            <span className="rounded-full bg-tema-lavanda/25 px-2.5 py-0.5 text-[11px] font-semibold text-tema-texto">
              {paso.minutosSugeridos}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-tema-suave">{paso.descripcion}</p>
          <p className="mt-3 flex items-start gap-2 rounded-lg border border-tema-botanico/35 bg-tema-botanico/15 p-2.5 text-[11px] text-tema-texto">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-tema-botanico" />
            <span>{paso.consejo}</span>
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={irAlNodo}
            className="inline-flex items-center gap-1.5 rounded-xl border border-tema-cielo/45 bg-tema-cielo/15 px-3 py-2 text-xs font-semibold text-tema-texto hover:bg-tema-cielo/25"
          >
            Editar este nodo ahora
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={pasoIndice === 0}
              onClick={() => setPasoIndice((i) => Math.max(0, i - 1))}
              className="rounded-xl border border-tema-borde px-3 py-2 text-xs text-tema-texto hover:bg-tema-elevado disabled:opacity-40"
            >
              Anterior
            </button>
            <button
              type="button"
              onClick={() => {
                if (pasoIndice < PASOS_GUIA_ESPIRAL.length - 1) {
                  setPasoIndice((i) => i + 1);
                } else {
                  onCerrar();
                }
              }}
              className="rounded-xl bg-tema-acento px-3.5 py-2 text-xs font-semibold text-tema-acento-texto hover:brightness-105"
            >
              {pasoIndice < PASOS_GUIA_ESPIRAL.length - 1 ? 'Siguiente' : 'Finalizar'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
