import type { SateliteDua } from '../../types/planeacion';

interface PropiedadesEditorDua {
  datos: SateliteDua;
  onCambiar: (cambios: Partial<SateliteDua>) => void;
}

const CLASE_INPUT = 'campo-plmim';

export function EditorSateliteDua({ datos, onCambiar }: PropiedadesEditorDua) {
  return (
    <div className="space-y-3.5">
      <div>
        <label className="mb-1 block text-[11px] font-semibold text-tema-cielo">
          Múltiples formas de representación (DUA)
        </label>
        <textarea
          rows={3}
          value={datos.representacion}
          onChange={(e) => onCambiar({ representacion: e.target.value })}
          className={CLASE_INPUT}
          placeholder="Visual, auditivo, manipulativo, ejemplos graduados..."
        />
      </div>

      <div>
        <label className="mb-1 block text-[11px] font-semibold text-tema-cielo">
          Múltiples formas de expresión (DUA)
        </label>
        <textarea
          rows={3}
          value={datos.expresion}
          onChange={(e) => onCambiar({ expresion: e.target.value })}
          className={CLASE_INPUT}
          placeholder="Opciones para que el estudiante demuestre lo aprendido..."
        />
      </div>

      <div>
        <label className="mb-1 block text-[11px] font-semibold text-tema-botanico">
          Ancla específica PIAR (Decreto 1421 de 2017)
        </label>
        <textarea
          rows={3}
          value={datos.ajustePiar}
          onChange={(e) => onCambiar({ ajustePiar: e.target.value })}
          className={CLASE_INPUT}
          placeholder="Ajuste razonable concreto para estudiantes con PIAR..."
        />
      </div>
    </div>
  );
}
