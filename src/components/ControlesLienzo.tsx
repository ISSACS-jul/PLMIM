import { Leaf, Pause, Play, Plus } from 'lucide-react';

interface PropiedadesControlesLienzo {
  pausado: boolean;
  velocidad: number;
  puedeAgregar: boolean;
  onAlternarPausa: () => void;
  onCambiarVelocidad: (valor: number) => void;
  onAgregarMomento: () => void;
}

export function ControlesLienzo({
  pausado,
  velocidad,
  puedeAgregar,
  onAlternarPausa,
  onCambiarVelocidad,
  onAgregarMomento,
}: PropiedadesControlesLienzo) {
  return (
    <div className="no-print superficie-cristal absolute bottom-3 left-4 flex flex-wrap items-center gap-2 rounded-2xl border border-tema-borde px-3 py-1.5 shadow-sm">
      <button
        type="button"
        onClick={onAlternarPausa}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-tema-texto transition hover:text-tema-acento"
      >
        {pausado ? (
          <Play className="h-3.5 w-3.5 text-tema-botanico" />
        ) : (
          <Pause className="h-3.5 w-3.5 text-tema-acento" />
        )}
        {pausado ? 'Reanudar' : 'Pausar'}
      </button>
      <div className="h-4 w-px bg-tema-borde" />
      <label className="flex items-center gap-1.5 text-[11px] text-tema-suave">
        Ritmo
        <input
          type="range"
          min={0.2}
          max={2}
          step={0.1}
          value={velocidad}
          onChange={(e) => onCambiarVelocidad(Number(e.target.value))}
          className="w-16 accent-amber-400"
        />
      </label>
      <div className="h-4 w-px bg-tema-borde" />
      <button
        type="button"
        disabled={!puedeAgregar}
        onClick={onAgregarMomento}
        className="inline-flex items-center gap-1 rounded-xl bg-tema-acento/20 px-2.5 py-1 text-xs font-semibold text-tema-texto transition hover:bg-tema-acento/35 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Plus className="h-3.5 w-3.5" />
        <Leaf className="h-3 w-3 text-tema-botanico" />
        Añadir momento
      </button>
    </div>
  );
}
