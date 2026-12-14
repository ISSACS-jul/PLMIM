import type { DatosSol } from '../../types/planeacion';

interface PropiedadesEditorSol {
  datos: DatosSol;
  onCambiar: (cambios: Partial<DatosSol>) => void;
}

const CLASE_INPUT = 'campo-plmim';

export function EditorSol({ datos, onCambiar }: PropiedadesEditorSol) {
  return (
    <div className="space-y-3.5">
      <div>
        <label className="mb-1 block text-[11px] font-semibold text-tema-suave">
          Título de la clase
        </label>
        <input
          type="text"
          value={datos.tituloClase}
          onChange={(e) => onCambiar({ tituloClase: e.target.value })}
          className={CLASE_INPUT}
          placeholder="Ej. Movimiento Parabólico: El ángulo del tiro libre"
        />
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label className="mb-1 block text-[11px] font-semibold text-tema-suave">Institución</label>
          <input
            type="text"
            value={datos.institucion}
            onChange={(e) => onCambiar({ institucion: e.target.value })}
            className={CLASE_INPUT}
            placeholder="I.E. ..."
          />
        </div>
        <div>
          <label className="mb-1 block text-[11px] font-semibold text-tema-suave">Área</label>
          <input
            type="text"
            value={datos.area}
            onChange={(e) => onCambiar({ area: e.target.value })}
            className={CLASE_INPUT}
            placeholder="Física / Matemáticas"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label className="mb-1 block text-[11px] font-semibold text-tema-suave">Grado</label>
          <select
            value={datos.grado}
            onChange={(e) => onCambiar({ grado: e.target.value })}
            className={CLASE_INPUT}
          >
            {['6°', '7°', '8°', '9°', '10°', '11°'].map((grado) => (
              <option key={grado} value={grado}>
                {grado}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-[11px] font-semibold text-tema-suave">
            Duración (min)
          </label>
          <input
            type="number"
            min={20}
            max={240}
            step={5}
            value={datos.duracionMinutos}
            onChange={(e) => onCambiar({ duracionMinutos: Math.max(20, Number(e.target.value) || 0) })}
            className={CLASE_INPUT}
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-[11px] font-semibold text-tema-acento">
          Fenómeno o Reto Detonante (EpC)
        </label>
        <textarea
          rows={3}
          value={datos.fenomenoDetonante}
          onChange={(e) => onCambiar({ fenomenoDetonante: e.target.value })}
          className={CLASE_INPUT}
          placeholder="Pregunta o situación real que atrae toda la planeación..."
        />
      </div>

      <div>
        <label className="mb-1 block text-[11px] font-semibold text-tema-acento">
          Meta de Comprensión Observable
        </label>
        <textarea
          rows={3}
          value={datos.metaComprension}
          onChange={(e) => onCambiar({ metaComprension: e.target.value })}
          className={CLASE_INPUT}
          placeholder="Qué deben ser capaces de hacer y justificar los estudiantes..."
        />
      </div>

      <div>
        <label className="mb-1 block text-[11px] font-semibold text-tema-botanico">
          Conexión CRESE / PRAE (Cierre ciudadano)
        </label>
        <textarea
          rows={2}
          value={datos.conexionCrese}
          onChange={(e) => onCambiar({ conexionCrese: e.target.value })}
          className={CLASE_INPUT}
          placeholder="Ciudadanía, reconciliación, socioemocional o acción climática..."
        />
      </div>
    </div>
  );
}
