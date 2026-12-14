import type { AsteroidesContingencia } from '../../types/planeacion';

interface PropiedadesEditorAsteroide {
  tipo: 'conceptual' | 'logistico';
  datos: AsteroidesContingencia;
  onCambiar: (cambios: Partial<AsteroidesContingencia>) => void;
}

const CLASE_INPUT = 'campo-plmim';

export function EditorAsteroide({ tipo, datos, onCambiar }: PropiedadesEditorAsteroide) {
  const esConceptual = tipo === 'conceptual';
  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-tema-rosa/40 bg-tema-rosa/15 p-3 text-xs text-tema-texto">
        {esConceptual
          ? 'Andamiaje inmediato si el grupo se bloquea con un concepto o procedimiento algebraico.'
          : 'Ruta alterna lista si falla el internet, el proyector, la energía o un material.'}
      </div>

      <div>
        <label className="mb-1 block text-[11px] font-semibold text-tema-rosa">
          Plan B Conceptual (andamiaje)
        </label>
        <textarea
          rows={4}
          value={datos.planBConceptual}
          onChange={(e) => onCambiar({ planBConceptual: e.target.value })}
          className={CLASE_INPUT}
          placeholder="Ej. Usar una tabla precalculada o un ejemplo más concreto..."
        />
      </div>

      <div>
        <label className="mb-1 block text-[11px] font-semibold text-tema-rosa">
          Plan B Logístico (sin TIC)
        </label>
        <textarea
          rows={4}
          value={datos.planBLogistico}
          onChange={(e) => onCambiar({ planBLogistico: e.target.value })}
          className={CLASE_INPUT}
          placeholder="Ej. Actividad en papel milimetrado o demostración con material cotidiano..."
        />
      </div>
    </div>
  );
}
