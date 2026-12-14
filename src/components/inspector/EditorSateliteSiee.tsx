import { INSTRUMENTOS_VALORACION } from '../../data/catalogos';
import type { SateliteSiee } from '../../types/planeacion';

interface PropiedadesEditorSiee {
  datos: SateliteSiee;
  onCambiar: (cambios: Partial<SateliteSiee>) => void;
}

const CLASE_INPUT = 'campo-plmim';

export function EditorSateliteSiee({ datos, onCambiar }: PropiedadesEditorSiee) {
  return (
    <div className="space-y-3.5">
      <div>
        <label className="mb-1 block text-[11px] font-semibold text-tema-cielo">
          Producto tangible de la clase
        </label>
        <textarea
          rows={2}
          value={datos.productoTangible}
          onChange={(e) => onCambiar({ productoTangible: e.target.value })}
          className={CLASE_INPUT}
          placeholder="¿Qué evidencia concreta entregarán los estudiantes?"
        />
      </div>

      <div>
        <label className="mb-1 block text-[11px] font-semibold text-tema-cielo">
          Instrumento de valoración
        </label>
        <select
          value={datos.instrumentoValoracion}
          onChange={(e) => onCambiar({ instrumentoValoracion: e.target.value })}
          className={CLASE_INPUT}
        >
          {INSTRUMENTOS_VALORACION.map((inst) => (
            <option key={inst} value={inst}>
              {inst}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-[11px] font-semibold text-tema-suave">
          Dimensión Saber (conceptual)
        </label>
        <input
          type="text"
          value={datos.criterioSaber}
          onChange={(e) => onCambiar({ criterioSaber: e.target.value })}
          className={CLASE_INPUT}
          placeholder="Criterio conceptual observable..."
        />
      </div>

      <div>
        <label className="mb-1 block text-[11px] font-semibold text-tema-suave">
          Dimensión Hacer (procedimental)
        </label>
        <input
          type="text"
          value={datos.criterioHacer}
          onChange={(e) => onCambiar({ criterioHacer: e.target.value })}
          className={CLASE_INPUT}
          placeholder="Criterio de ejecución o desempeño..."
        />
      </div>

      <div>
        <label className="mb-1 block text-[11px] font-semibold text-tema-suave">
          Dimensión Ser (actitudinal)
        </label>
        <input
          type="text"
          value={datos.criterioSer}
          onChange={(e) => onCambiar({ criterioSer: e.target.value })}
          className={CLASE_INPUT}
          placeholder="Criterio de convivencia o autorregulación..."
        />
      </div>
    </div>
  );
}
