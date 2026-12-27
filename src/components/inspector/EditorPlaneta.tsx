import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Trash2 } from 'lucide-react';
import { CATALOGO_LAURILLARD, LISTA_CODIGOS_LAURILLARD } from '../../data/catalogos';
import type { CodigoLaurillard, PlanetaMomento } from '../../types/planeacion';

interface PropiedadesEditorPlaneta {
  planeta: PlanetaMomento;
  indice: number;
  total: number;
  onCambiar: (cambios: Partial<PlanetaMomento>) => void;
  onNavegar?: (direccion: 'anterior' | 'siguiente') => void;
  onReordenar: (direccion: 'izquierda' | 'derecha') => void;
  onEliminar: () => void;
}

const CLASE_INPUT = 'campo-plmim';

export function EditorPlaneta({
  planeta,
  indice,
  total,
  onCambiar,
  onNavegar,
  onReordenar,
  onEliminar,
}: PropiedadesEditorPlaneta) {
  const infoTipo = CATALOGO_LAURILLARD[planeta.tipo];

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-tema-borde bg-tema-fondo/60 px-2.5 py-2">
        <div className="flex items-center gap-1">
          {onNavegar && (
            <button
              type="button"
              disabled={total <= 1}
              onClick={() => onNavegar('anterior')}
              className="rounded p-1 text-tema-suave hover:bg-slate-800 disabled:opacity-30"
              title="Momento anterior"
              aria-label="Ir al momento anterior"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
          )}
          <span className="text-[11px] font-semibold text-tema-botanico">
            Momento {indice + 1} de {total}
          </span>
          {onNavegar && (
            <button
              type="button"
              disabled={total <= 1}
              onClick={() => onNavegar('siguiente')}
              className="rounded p-1 text-tema-suave hover:bg-slate-800 disabled:opacity-30"
              title="Momento siguiente"
              aria-label="Ir al momento siguiente"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
        <div className="flex items-center gap-1">
          <span className="mr-0.5 text-[10px] text-tema-suave">Orden:</span>
          <button
            type="button"
            disabled={indice === 0}
            onClick={() => onReordenar('izquierda')}
            className="rounded p-1 text-tema-suave hover:bg-slate-800 disabled:opacity-30"
            title="Mover este momento antes"
            aria-label="Mover este momento antes"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            disabled={indice === total - 1}
            onClick={() => onReordenar('derecha')}
            className="rounded p-1 text-tema-suave hover:bg-slate-800 disabled:opacity-30"
            title="Mover este momento después"
            aria-label="Mover este momento después"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            disabled={total <= 1}
            onClick={onEliminar}
            className="rounded p-1 text-rose-400 hover:bg-rose-500/15 disabled:opacity-30"
            title="Eliminar planeta"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        <div className="col-span-2">
          <label className="mb-1 block text-[11px] font-semibold text-tema-suave">
            Nombre del momento
          </label>
          <input
            type="text"
            value={planeta.nombre}
            onChange={(e) => onCambiar({ nombre: e.target.value })}
            className={CLASE_INPUT}
          />
        </div>
        <div>
          <label className="mb-1 block text-[11px] font-semibold text-tema-suave">Minutos</label>
          <input
            type="number"
            min={5}
            max={120}
            value={planeta.minutos}
            onChange={(e) => onCambiar({ minutos: Math.max(0, Number(e.target.value) || 0) })}
            className={CLASE_INPUT}
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-[11px] font-semibold text-tema-botanico">
          Tipo de aprendizaje (Diana Laurillard)
        </label>
        <div className="grid grid-cols-3 gap-1.5">
          {LISTA_CODIGOS_LAURILLARD.map((codigo: CodigoLaurillard) => {
            const info = CATALOGO_LAURILLARD[codigo];
            const activo = planeta.tipo === codigo;
            return (
              <button
                key={codigo}
                type="button"
                onClick={() => onCambiar({ tipo: codigo })}
                className={`rounded-xl border px-2 py-1.5 text-center text-[11px] font-bold transition ${
                  activo
                    ? 'border-tema-acento text-tema-texto shadow-sm'
                    : 'border-tema-borde bg-tema-fondo/60 text-tema-suave hover:border-tema-acento/60'
                }`}
                style={{ backgroundColor: activo ? info.colorFondo : undefined }}
              >
                [{codigo}]
              </button>
            );
          })}
        </div>
        <p className="mt-1.5 text-[11px] text-tema-suave">
          <strong style={{ color: infoTipo.color }}>{infoTipo.nombre}</strong> ({infoTipo.rolEstudiante}
          ): {infoTipo.descripcion}
        </p>
      </div>

      <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-tema-borde bg-tema-fondo/60 px-3 py-2 text-xs text-tema-texto">
        <input
          type="checkbox"
          checked={planeta.esCierreTransferencia}
          onChange={(e) => onCambiar({ esCierreTransferencia: e.target.checked })}
          className="accent-emerald-400"
        />
        Es momento de cierre y transferencia (protege últimos 15 min)
      </label>

      <div>
        <label className="mb-1 block text-[11px] font-semibold text-tema-suave">
          Acción docente
        </label>
        <textarea
          rows={2}
          value={planeta.actividadDocente}
          onChange={(e) => onCambiar({ actividadDocente: e.target.value })}
          className={CLASE_INPUT}
        />
      </div>

      <div>
        <label className="mb-1 block text-[11px] font-semibold text-tema-suave">
          Acción estudiante
        </label>
        <textarea
          rows={2}
          value={planeta.actividadEstudiante}
          onChange={(e) => onCambiar({ actividadEstudiante: e.target.value })}
          className={CLASE_INPUT}
        />
      </div>

      <div>
        <label className="mb-1 block text-[11px] font-semibold text-tema-suave">Recursos</label>
        <input
          type="text"
          value={planeta.recursos}
          onChange={(e) => onCambiar({ recursos: e.target.value })}
          className={CLASE_INPUT}
          placeholder="Guía, simulador, tablero, material concreto..."
        />
      </div>
    </div>
  );
}
