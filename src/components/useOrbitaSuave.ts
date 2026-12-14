import { useEffect, useRef } from 'react';
import {
  avanzarAngulo,
  GEOMETRIA_ORBITAL,
  VELOCIDADES_RAD_POR_SEG,
} from '../services/orbitaMath';

interface EstadoOrbitaRef {
  fase1: number;
  fase2: number;
  fase3: number;
  factorActual: number;
}

interface OpcionesOrbitaSuave {
  pausado: boolean;
  velocidad: number;
  sobreLienzo: boolean;
  cantidadSatelites: number;
  cantidadPlanetas: number;
  cantidadAsteroides: number;
}

const RAD_A_GRADOS = 180 / Math.PI;

function aplicarRotacionGrupo(
  grupo: SVGGElement | null,
  nodos: Array<SVGGElement | null>,
  faseRad: number,
  cantidad: number,
) {
  const { centroX, centroY } = GEOMETRIA_ORBITAL;
  const grados = faseRad * RAD_A_GRADOS;
  if (grupo) {
    grupo.setAttribute('transform', `rotate(${grados.toFixed(3)} ${centroX} ${centroY})`);
  }
  const limite = Math.min(nodos.length, cantidad);
  for (let i = 0; i < limite; i += 1) {
    const nodo = nodos[i];
    if (nodo) {
      const cx = nodo.dataset.cx ?? '0';
      const cy = nodo.dataset.cy ?? '0';
      nodo.setAttribute('transform', `rotate(${(-grados).toFixed(3)} ${cx} ${cy})`);
    }
  }
}

/**
 * Motor de animación orbital basado en refs y requestAnimationFrame.
 * Evita re-renders de React por fotograma y suaviza la desaceleración/pausa.
 */
export function useOrbitaSuave(opciones: OpcionesOrbitaSuave) {
  const grupo1Ref = useRef<SVGGElement | null>(null);
  const grupo2Ref = useRef<SVGGElement | null>(null);
  const grupo3Ref = useRef<SVGGElement | null>(null);
  const nodos1Ref = useRef<Array<SVGGElement | null>>([]);
  const nodos2Ref = useRef<Array<SVGGElement | null>>([]);
  const nodos3Ref = useRef<Array<SVGGElement | null>>([]);

  const estadoRef = useRef<EstadoOrbitaRef>({
    fase1: 0.4,
    fase2: 0.15,
    fase3: 0.85,
    factorActual: opciones.pausado ? 0 : opciones.velocidad,
  });

  const opcionesRef = useRef(opciones);
  opcionesRef.current = opciones;

  useEffect(() => {
    const reducirMovimiento = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducirMovimiento) {
      aplicarRotacionGrupo(grupo1Ref.current, nodos1Ref.current, estadoRef.current.fase1, opcionesRef.current.cantidadSatelites);
      aplicarRotacionGrupo(grupo2Ref.current, nodos2Ref.current, estadoRef.current.fase2, opcionesRef.current.cantidadPlanetas);
      aplicarRotacionGrupo(grupo3Ref.current, nodos3Ref.current, estadoRef.current.fase3, opcionesRef.current.cantidadAsteroides);
      return;
    }

    let idFrame = 0;
    let ultimoMs = performance.now();

    const paso = (ahoraMs: number) => {
      const deltaSeg = Math.min(Math.max((ahoraMs - ultimoMs) / 1000, 0), 0.05);
      ultimoMs = ahoraMs;

      const actual = opcionesRef.current;
      const objetivo = actual.pausado
        ? 0
        : actual.sobreLienzo
          ? Math.min(actual.velocidad, 0.22)
          : actual.velocidad;

      const suavizado = 1 - Math.exp(-deltaSeg * 5.2);
      const st = estadoRef.current;
      st.factorActual += (objetivo - st.factorActual) * suavizado;

      if (Math.abs(st.factorActual) > 0.002) {
        st.fase1 = avanzarAngulo(st.fase1, VELOCIDADES_RAD_POR_SEG.orbita1, deltaSeg, st.factorActual);
        st.fase2 = avanzarAngulo(st.fase2, VELOCIDADES_RAD_POR_SEG.orbita2, deltaSeg, st.factorActual);
        st.fase3 = avanzarAngulo(st.fase3, VELOCIDADES_RAD_POR_SEG.orbita3, deltaSeg, st.factorActual);
      }

      aplicarRotacionGrupo(grupo1Ref.current, nodos1Ref.current, st.fase1, actual.cantidadSatelites);
      aplicarRotacionGrupo(grupo2Ref.current, nodos2Ref.current, st.fase2, actual.cantidadPlanetas);
      aplicarRotacionGrupo(grupo3Ref.current, nodos3Ref.current, st.fase3, actual.cantidadAsteroides);
      idFrame = requestAnimationFrame(paso);
    };

    idFrame = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(idFrame);
  }, []);

  return { grupo1Ref, grupo2Ref, grupo3Ref, nodos1Ref, nodos2Ref, nodos3Ref };
}
