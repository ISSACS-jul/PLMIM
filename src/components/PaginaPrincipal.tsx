import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Copy,
  Flower2,
  Plus,
  Search,
  ShieldCheck,
  Sprout,
  Trash2,
} from 'lucide-react';
import { filtrarPlaneaciones } from '../services/bibliotecaService';
import { calcularResumenCoherencia } from '../services/coherenciaService';
import type { PlaneacionOrbital } from '../types/planeacion';

interface PropiedadesPaginaPrincipal {
  planeaciones: PlaneacionOrbital[];
  onAbrirPlaneacion: (id: string) => void;
  onNuevaPlaneacion: () => void;
  onDuplicarPlaneacion: (id: string) => void;
  onEliminarPlaneacion: (id: string) => void;
}

export function PaginaPrincipal({
  planeaciones,
  onAbrirPlaneacion,
  onNuevaPlaneacion,
  onDuplicarPlaneacion,
  onEliminarPlaneacion,
}: PropiedadesPaginaPrincipal) {
  const [busqueda, setBusqueda] = useState('');

  const visibles = useMemo(
    () => filtrarPlaneaciones(planeaciones, busqueda),
    [planeaciones, busqueda],
  );

  return (
    <main className="animar-entrada mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-tema-botanico">
            <Sprout className="h-3.5 w-3.5" />
            Mis planeaciones
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-tema-texto sm:text-3xl">
            Jardín de Clases
          </h2>
          <p className="mt-1 text-xs text-tema-suave">
            Selecciona una planeación para abrir su diseño orbital o crea una nueva desde cero.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-tema-suave" />
            <input
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar por título, área o grado..."
              aria-label="Buscar planeaciones"
              className="campo-plmim w-60 pl-8 py-2"
            />
          </div>
          <button
            type="button"
            onClick={onNuevaPlaneacion}
            className="inline-flex items-center gap-1.5 rounded-xl bg-tema-acento px-4 py-2 text-xs font-bold text-tema-acento-texto shadow-sm transition hover:brightness-105"
          >
            <Plus className="h-4 w-4" />
            Nueva planeación
          </button>
        </div>
      </div>

      {visibles.length === 0 ? (
        <section className="superficie-cristal flex flex-col items-center justify-center rounded-3xl border border-dashed border-tema-borde px-6 py-16 text-center">
          <div className="rounded-2xl bg-tema-elevado p-3 text-tema-botanico">
            <Flower2 className="h-6 w-6" />
          </div>
          <h3 className="mt-3 text-sm font-bold text-tema-texto">
            No encontramos planeaciones con ese filtro
          </h3>
          <p className="mt-1 text-xs text-tema-suave">
            Prueba con otra palabra clave o crea una planeación nueva.
          </p>
          <button
            type="button"
            onClick={() => (busqueda ? setBusqueda('') : onNuevaPlaneacion())}
            className="mt-4 rounded-xl border border-tema-borde bg-tema-elevado px-4 py-2 text-xs font-semibold text-tema-texto transition hover:border-tema-acento"
          >
            {busqueda ? 'Limpiar búsqueda' : 'Crear primera planeación'}
          </button>
        </section>
      ) : (
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibles.map((planeacion) => {
            const resumen = calcularResumenCoherencia(planeacion);
            const titulo = planeacion.sol.tituloClase || 'Planeación sin título';
            const area = planeacion.sol.area || 'Área sin definir';

            return (
              <article
                key={planeacion.id}
                role="button"
                tabIndex={0}
                onClick={() => onAbrirPlaneacion(planeacion.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onAbrirPlaneacion(planeacion.id);
                  }
                }}
                className="superficie-cristal group flex cursor-pointer flex-col justify-between rounded-2xl border border-tema-borde p-5 text-left transition duration-200 hover:-translate-y-0.5 hover:border-tema-acento hover:shadow-lg"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-lg bg-tema-botanico/15 px-2 py-0.5 text-[11px] font-semibold text-tema-botanico">
                        {area}
                      </span>
                      <span className="rounded-lg bg-tema-elevado px-2 py-0.5 text-[11px] font-semibold text-tema-texto">
                        {planeacion.sol.grado}
                      </span>
                    </div>

                    <div className="flex items-center gap-0.5 opacity-60 transition group-hover:opacity-100">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDuplicarPlaneacion(planeacion.id);
                        }}
                        title="Duplicar planeación"
                        aria-label={`Duplicar ${titulo}`}
                        className="rounded-lg p-1.5 text-tema-suave transition hover:bg-tema-elevado hover:text-tema-texto"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onEliminarPlaneacion(planeacion.id);
                        }}
                        title="Eliminar planeación"
                        aria-label={`Eliminar ${titulo}`}
                        className="rounded-lg p-1.5 text-tema-suave transition hover:bg-tema-rosa/20 hover:text-tema-rosa"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <h3 className="mt-3 line-clamp-2 text-base font-bold leading-snug text-tema-texto">
                    {titulo}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-tema-suave">
                    {planeacion.sol.fenomenoDetonante ||
                      'Abre esta planeación para definir el reto o fenómeno detonante.'}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-tema-borde/70 pt-3 text-[11px] text-tema-suave">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3 text-tema-cielo" />
                      {resumen.reloj.minutosAsignados}/{resumen.reloj.duracionTotal}m
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck className="h-3 w-3 text-tema-botanico" />
                      {resumen.indiceCoherencia}/{resumen.puntajeMaximo}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-semibold text-tema-acento transition group-hover:translate-x-0.5">
                    Abrir
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </article>
            );
          })}

          <button
            type="button"
            onClick={onNuevaPlaneacion}
            className="flex min-h-[190px] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-tema-borde bg-tema-fondo/30 p-5 text-center transition hover:border-tema-acento hover:bg-tema-elevado/40"
          >
            <div className="rounded-xl bg-tema-acento/15 p-2.5 text-tema-acento">
              <Plus className="h-5 w-5" />
            </div>
            <span className="text-sm font-bold text-tema-texto">Crear nueva planeación</span>
            <span className="text-xs text-tema-suave">Inicia un jardín orbital en blanco</span>
          </button>
        </section>
      )}
    </main>
  );
}
