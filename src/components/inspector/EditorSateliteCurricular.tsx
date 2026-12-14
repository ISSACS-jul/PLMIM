import { COMPETENCIAS_ICFES } from '../../data/catalogos';
import type { SateliteCurricular } from '../../types/planeacion';

interface PropiedadesEditorCurricular {
  datos: SateliteCurricular;
  onCambiar: (cambios: Partial<SateliteCurricular>) => void;
}

const CLASE_INPUT = 'campo-plmim';

export function EditorSateliteCurricular({ datos, onCambiar }: PropiedadesEditorCurricular) {
  return (
    <div className="space-y-3.5">
      <div>
        <label className="mb-1 block text-[11px] font-semibold text-tema-cielo">
          Estándar Básico de Competencias (EBC)
        </label>
        <textarea
          rows={3}
          value={datos.ebc}
          onChange={(e) => onCambiar({ ebc: e.target.value })}
          className={CLASE_INPUT}
          placeholder="Describe el estándar del MEN asociado..."
        />
      </div>

      <div>
        <label className="mb-1 block text-[11px] font-semibold text-tema-cielo">
          Derecho Básico de Aprendizaje (DBA)
        </label>
        <textarea
          rows={3}
          value={datos.dba}
          onChange={(e) => onCambiar({ dba: e.target.value })}
          className={CLASE_INPUT}
          placeholder="Ej. DBA 1 (10°): Comprende que..."
        />
      </div>

      <div>
        <label className="mb-1 block text-[11px] font-semibold text-tema-cielo">
          Matriz de Referencia ICFES (Saber 11°)
        </label>
        <select
          value={datos.competenciaIcfes}
          onChange={(e) => onCambiar({ competenciaIcfes: e.target.value })}
          className={CLASE_INPUT}
        >
          {COMPETENCIAS_ICFES.map((comp) => (
            <option key={comp} value={comp}>
              {comp}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
