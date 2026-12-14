import { useState } from 'react';
import { CATALOGO_LAURILLARD, MAX_PLANETAS } from '../data/catalogos';
import {
  calcularAnguloDistribuido,
  GEOMETRIA_ORBITAL,
  polarACartesiano,
} from '../services/orbitaMath';
import type {
  PlaneacionOrbital,
  ResumenCoherencia,
  SeleccionNodo,
  TipoNodoSeleccionado,
} from '../types/planeacion';
import { ControlesLienzo } from './ControlesLienzo';
import { FondoBotanicoSvg, LeyendaAnillos } from './FondoBotanicoSvg';
import { useOrbitaSuave } from './useOrbitaSuave';

interface PropiedadesLienzo {
  planeacion: PlaneacionOrbital;
  resumen: ResumenCoherencia;
  seleccion: SeleccionNodo;
  onSeleccionar: (seleccion: SeleccionNodo) => void;
  onAgregarPlaneta: () => void;
}

interface DefinicionSatelite {
  tipo: TipoNodoSeleccionado;
  etiqueta: string;
  subtitulo: string;
  completo: boolean;
}

function textoCorto(texto: string, max: number): string {
  return texto.length > max ? `${texto.slice(0, max - 1)}…` : texto;
}

export function LienzoOrbital({
  planeacion,
  resumen,
  seleccion,
  onSeleccionar,
  onAgregarPlaneta,
}: PropiedadesLienzo) {
  const [pausado, setPausado] = useState(false);
  const [velocidad, setVelocidad] = useState(0.85);
  const [sobreLienzo, setSobreLienzo] = useState(false);

  const satelites: DefinicionSatelite[] = [
    {
      tipo: 'satelite-curricular',
      etiqueta: 'EBC / DBA',
      subtitulo: 'ICFES',
      completo: resumen.satelites.curricularCompleto,
    },
    {
      tipo: 'satelite-siee',
      etiqueta: 'SIEE 1290',
      subtitulo: 'Evidencia',
      completo: resumen.satelites.sieeCompleto,
    },
    {
      tipo: 'satelite-dua',
      etiqueta: 'DUA / PIAR',
      subtitulo: 'Inclusión',
      completo: resumen.satelites.duaCompleto,
    },
  ];

  const asteroides: DefinicionSatelite[] = [
    {
      tipo: 'asteroide-conceptual',
      etiqueta: 'Plan B Conc.',
      subtitulo: 'Andamiaje',
      completo: planeacion.contingencia.planBConceptual.trim().length > 0,
    },
    {
      tipo: 'asteroide-logistico',
      etiqueta: 'Plan B Log.',
      subtitulo: 'Sin TIC',
      completo: planeacion.contingencia.planBLogistico.trim().length > 0,
    },
  ];

  const { grupo1Ref, grupo2Ref, grupo3Ref, nodos1Ref, nodos2Ref, nodos3Ref } = useOrbitaSuave({
    pausado,
    velocidad,
    sobreLienzo,
    cantidadSatelites: satelites.length,
    cantidadPlanetas: planeacion.planetas.length,
    cantidadAsteroides: asteroides.length,
  });

  const { centroX, centroY, radioSol, radioOrbita1, radioOrbita2, radioOrbita3 } = GEOMETRIA_ORBITAL;
  const puedeAgregar = planeacion.planetas.length < MAX_PLANETAS;

  return (
    <section
      className="animar-entrada relative flex flex-1 flex-col items-center justify-center overflow-hidden p-3"
      onMouseEnter={() => setSobreLienzo(true)}
      onMouseLeave={() => setSobreLienzo(false)}
    >
      <LeyendaAnillos cantidadMomentos={planeacion.planetas.length} />

      <svg
        viewBox="0 0 680 620"
        className="h-full max-h-[640px] w-full max-w-[720px] select-none"
        role="img"
        aria-label="Jardín orbital interactivo de tres anillos botánicos"
      >
        <FondoBotanicoSvg />

        {/* Anillo 3: Esporas de Contingencia (Plan B) */}
        <g ref={grupo3Ref}>
          {asteroides.map((ast, indice) => {
            const angulo = calcularAnguloDistribuido(indice, asteroides.length, 0);
            const { x, y } = polarACartesiano(centroX, centroY, radioOrbita3, angulo);
            const activo = seleccion.tipo === ast.tipo;
            return (
              <g
                key={ast.tipo}
                ref={(el) => {
                  nodos3Ref.current[indice] = el;
                }}
                data-cx={x}
                data-cy={y}
                className="nodo-botanico cursor-pointer"
                onClick={() => onSeleccionar({ tipo: ast.tipo })}
              >
                <circle
                  cx={x}
                  cy={y}
                  r={activo ? 30 : 25}
                  fill="var(--color-nodo-fondo)"
                  stroke={ast.completo ? 'var(--color-botanico)' : 'var(--color-rosa)'}
                  strokeWidth={activo ? 3.2 : 2}
                />
                <text x={x} y={y - 2} textAnchor="middle" fill="var(--color-texto)" fontSize={9} fontWeight={700}>
                  {ast.etiqueta}
                </text>
                <text x={x} y={y + 10} textAnchor="middle" fill="var(--color-rosa)" fontSize={8}>
                  {ast.subtitulo}
                </text>
              </g>
            );
          })}
        </g>

        {/* Anillo 2: Brotes y Flores (Momentos Laurillard) */}
        <g ref={grupo2Ref}>
          {planeacion.planetas.map((planeta, indice) => {
            const angulo = calcularAnguloDistribuido(indice, planeacion.planetas.length, 0);
            const { x, y } = polarACartesiano(centroX, centroY, radioOrbita2, angulo);
            const info = CATALOGO_LAURILLARD[planeta.tipo];
            const activo = seleccion.tipo === 'planeta' && seleccion.planetaId === planeta.id;
            return (
              <g
                key={planeta.id}
                ref={(el) => {
                  nodos2Ref.current[indice] = el;
                }}
                data-cx={x}
                data-cy={y}
                className="nodo-botanico cursor-pointer"
                onClick={() => onSeleccionar({ tipo: 'planeta', planetaId: planeta.id })}
              >
                <circle
                  cx={x}
                  cy={y}
                  r={activo ? 37 : 32}
                  fill={info.color}
                  fillOpacity={activo ? 0.24 : 0.12}
                />
                <circle
                  cx={x}
                  cy={y}
                  r={activo ? 33 : 29}
                  fill="var(--color-nodo-fondo)"
                  stroke={info.color}
                  strokeWidth={activo ? 3.5 : 2.3}
                />
                <text x={x} y={y - 9} textAnchor="middle" fill={info.color} fontSize={9} fontWeight={800}>
                  [{info.codigo}]
                </text>
                <text x={x} y={y + 4} textAnchor="middle" fill="var(--color-texto)" fontSize={8.5} fontWeight={600}>
                  {textoCorto(planeta.nombre, 13)}
                </text>
                <text x={x} y={y + 16} textAnchor="middle" fill="var(--color-texto-suave)" fontSize={8}>
                  {planeta.minutos} min
                </text>
              </g>
            );
          })}
        </g>

        {/* Anillo 1: Raíces Estructurales (Diseño Inverso) */}
        <g ref={grupo1Ref}>
          {satelites.map((sat, indice) => {
            const angulo = calcularAnguloDistribuido(indice, satelites.length, 0);
            const { x, y } = polarACartesiano(centroX, centroY, radioOrbita1, angulo);
            const activo = seleccion.tipo === sat.tipo;
            return (
              <g
                key={sat.tipo}
                ref={(el) => {
                  nodos1Ref.current[indice] = el;
                }}
                data-cx={x}
                data-cy={y}
                className="nodo-botanico cursor-pointer"
                onClick={() => onSeleccionar({ tipo: sat.tipo })}
              >
                <circle
                  cx={x}
                  cy={y}
                  r={activo ? 29 : 25}
                  fill="var(--color-nodo-fondo)"
                  stroke={sat.completo ? 'var(--color-botanico)' : 'var(--color-cielo)'}
                  strokeWidth={activo ? 3.2 : 2.1}
                />
                <text x={x} y={y - 2} textAnchor="middle" fill="var(--color-texto)" fontSize={9} fontWeight={700}>
                  {sat.etiqueta}
                </text>
                <text
                  x={x}
                  y={y + 10}
                  textAnchor="middle"
                  fill={sat.completo ? 'var(--color-botanico)' : 'var(--color-cielo)'}
                  fontSize={8}
                >
                  {sat.completo ? 'Completo' : sat.subtitulo}
                </text>
              </g>
            );
          })}
        </g>

        {/* Semilla / Sol Central (inspirado en la copa dorada del logo) */}
        <g className="nodo-botanico cursor-pointer" onClick={() => onSeleccionar({ tipo: 'sol' })}>
          <circle
            cx={centroX}
            cy={centroY}
            r={radioSol + 15}
            fill="rgba(248, 216, 107, 0.16)"
            className="animar-respirar"
          />
          <circle
            cx={centroX}
            cy={centroY}
            r={radioSol}
            fill="url(#brilloSemilla)"
            stroke={seleccion.tipo === 'sol' ? '#fff7d1' : '#f3c654'}
            strokeWidth={seleccion.tipo === 'sol' ? 4.2 : 2.2}
          />
          <path
            d={`M${centroX} ${centroY - 34} C${centroX + 7} ${centroY - 26} ${centroX + 6} ${centroY - 20} ${centroX} ${centroY - 19} C${centroX - 6} ${centroY - 20} ${centroX - 7} ${centroY - 26} ${centroX} ${centroY - 34} Z`}
            fill="#5e4733"
            opacity="0.82"
          />
          <text x={centroX} y={centroY - 5} textAnchor="middle" fill="#473318" fontSize={9.5} fontWeight={800}>
            SEMILLA · SOL
          </text>
          <text x={centroX} y={centroY + 11} textAnchor="middle" fill="#2b1e0c" fontSize={11} fontWeight={700}>
            {textoCorto(planeacion.sol.grado || 'Grado', 12)}
          </text>
          <text x={centroX} y={centroY + 26} textAnchor="middle" fill="#4f3a1c" fontSize={9.5} fontWeight={600}>
            {planeacion.sol.duracionMinutos} min
          </text>
        </g>
      </svg>

      <ControlesLienzo
        pausado={pausado}
        velocidad={velocidad}
        puedeAgregar={puedeAgregar}
        onAlternarPausa={() => setPausado((p) => !p)}
        onCambiarVelocidad={setVelocidad}
        onAgregarMomento={onAgregarPlaneta}
      />
    </section>
  );
}
