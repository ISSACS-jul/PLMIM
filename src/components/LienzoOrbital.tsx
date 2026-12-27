import { CATALOGO_LAURILLARD, MAX_PLANETAS } from '../data/catalogos';
import type {
  PlaneacionOrbital,
  ResumenCoherencia,
  SeleccionNodo,
  TipoNodoSeleccionado,
} from '../types/planeacion';
import { useVelocidadPorCercania } from './useVelocidadPorCercania';

interface PropiedadesLienzo {
  planeacion: PlaneacionOrbital;
  resumen: ResumenCoherencia;
  seleccion: SeleccionNodo;
  onSeleccionar: (seleccion: SeleccionNodo) => void;
  onAgregarPlaneta: () => void;
}

interface NodoOrbita {
  tipo: TipoNodoSeleccionado;
  etiqueta: string;
  completo: boolean;
  radio: number;
  angulo: number;
}

const CENTRO = 300;
const RADIOS_ORBITA = [105, 185, 270] as const;

function puntoEnOrbita(anguloGrados: number, radio: number): { x: number; y: number } {
  const radianes = (anguloGrados * Math.PI) / 180;
  return {
    x: CENTRO + radio * Math.sin(radianes),
    y: CENTRO - radio * Math.cos(radianes),
  };
}

function textoCorto(texto: string, max: number): string {
  return texto.length > max ? `${texto.slice(0, max - 1)}…` : texto;
}

function construirNodosPorRadio(
  planeacion: PlaneacionOrbital,
  resumen: ResumenCoherencia,
): { internos: NodoOrbita[]; externos: NodoOrbita[] } {
  return {
    internos: [
      {
        tipo: 'satelite-curricular',
        etiqueta: 'EBC / DBA',
        completo: resumen.satelites.curricularCompleto,
        radio: 105,
        angulo: -60,
      },
      {
        tipo: 'satelite-siee',
        etiqueta: 'SIEE',
        completo: resumen.satelites.sieeCompleto,
        radio: 105,
        angulo: 60,
      },
      {
        tipo: 'satelite-dua',
        etiqueta: 'DUA / PIAR',
        completo: resumen.satelites.duaCompleto,
        radio: 105,
        angulo: 180,
      },
    ],
    externos: [
      {
        tipo: 'asteroide-conceptual',
        etiqueta: 'Plan B conc.',
        completo: planeacion.contingencia.planBConceptual.trim().length > 0,
        radio: 270,
        angulo: -90,
      },
      {
        tipo: 'asteroide-logistico',
        etiqueta: 'Plan B log.',
        completo: planeacion.contingencia.planBLogistico.trim().length > 0,
        radio: 270,
        angulo: 90,
      },
    ],
  };
}

function renderizarNodoSecundario(
  nodo: NodoOrbita,
  refNodo: (el: SVGGElement | null) => void,
  seleccion: SeleccionNodo,
  onSeleccionar: (seleccion: SeleccionNodo) => void,
) {
  const { x, y } = puntoEnOrbita(nodo.angulo, nodo.radio);

  return (
    <g key={nodo.tipo} transform={`translate(${x} ${y})`}>
      <g ref={refNodo}>
        <g className="mim-nodo" onClick={() => onSeleccionar({ tipo: nodo.tipo })}>
          <circle
            cx={0}
            cy={0}
            r={11}
            fill={nodo.completo ? 'var(--color-botanico)' : '#1c1e20'}
            stroke="var(--color-botanico)"
            strokeWidth={seleccion.tipo === nodo.tipo ? 5 : 2}
          />
          <text x={0} y={26} fontSize={11} fill="var(--color-texto-suave)">
            {nodo.etiqueta}
          </text>
        </g>
      </g>
    </g>
  );
}

export function LienzoOrbital({
  planeacion,
  resumen,
  seleccion,
  onSeleccionar,
  onAgregarPlaneta,
}: PropiedadesLienzo) {
  const { planetas } = planeacion;
  const { internos, externos } = construirNodosPorRadio(planeacion, resumen);
  const { seccionRef, svgRef, registrarAnillo, registrarNodo } = useVelocidadPorCercania();

  return (
    <section ref={seccionRef} className="mim-reloj">
      <div className="mim-cielo" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>

      <svg ref={svgRef} viewBox="0 0 600 600" role="group" aria-label="Sistema solar de la clase">
        {RADIOS_ORBITA.map((radio, indice) => (
          <circle
            key={radio}
            className={`mim-orbita o${indice}`}
            cx={CENTRO}
            cy={CENTRO}
            r={radio}
          />
        ))}

        <g className="mim-nodo" onClick={() => onSeleccionar({ tipo: 'sol' })}>
          <circle cx={CENTRO} cy={CENTRO} r={64} fill="var(--color-acento)" opacity={0.18} />
          <circle cx={CENTRO} cy={CENTRO} r={52} fill="var(--color-acento)" />
          <text x={CENTRO} y={CENTRO} fontSize={22} fontWeight={700} fill="#141516">
            Sol
          </text>
          <text x={CENTRO} y={CENTRO + 20} fontSize={12} fill="#141516">
            {planeacion.sol.duracionMinutos} min
          </text>
        </g>

        {/* Un único grupo rotando por anillo evita que los nodos se desfasen al reordenar. */}
        <g ref={registrarAnillo(0)}>
          {internos.map((nodo, indice) =>
            renderizarNodoSecundario(nodo, registrarNodo(0, indice), seleccion, onSeleccionar),
          )}
        </g>

        <g ref={registrarAnillo(1)}>
          {planetas.map((planeta, indice) => {
            const { x, y } = puntoEnOrbita((indice * 360) / planetas.length, 185);
            const color = CATALOGO_LAURILLARD[planeta.tipo].color;
            const radio = 18 + Math.min(planeta.minutos || 0, 40) / 3;
            const activo = seleccion.tipo === 'planeta' && seleccion.planetaId === planeta.id;

            return (
              <g key={indice} transform={`translate(${x} ${y})`}>
                <g ref={registrarNodo(1, indice)}>
                  <g
                    className="mim-nodo"
                    onClick={() => onSeleccionar({ tipo: 'planeta', planetaId: planeta.id })}
                  >
                    <title>{planeta.nombre}</title>
                    <circle
                      cx={0}
                      cy={0}
                      r={radio}
                      fill={color}
                      stroke="#fff"
                      strokeWidth={activo ? 4 : 0}
                    />
                    <text x={0} y={5} fontSize={14} fontWeight={700} fill="#141516">
                      {indice + 1}
                    </text>
                    <text x={0} y={radio + 15} fontSize={12} fill="var(--color-texto)">
                      {textoCorto(planeta.nombre, 18)}
                    </text>
                  </g>
                </g>
              </g>
            );
          })}
        </g>

        <g ref={registrarAnillo(2)}>
          {externos.map((nodo, indice) =>
            renderizarNodoSecundario(nodo, registrarNodo(2, indice), seleccion, onSeleccionar),
          )}
        </g>
      </svg>

      {planetas.length < MAX_PLANETAS && (
        <button type="button" className="mim-anadir" onClick={onAgregarPlaneta}>
          + Añadir momento
        </button>
      )}
    </section>
  );
}
