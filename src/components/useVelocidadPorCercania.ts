import { useEffect, useRef } from 'react';

const VELOCIDADES_DEG_POR_SEG = [360 / 45, 360 / 90, 360 / 150] as const;
const RADIO_CALMA_TOTAL = 60;
const RADIO_VELOCIDAD_PLENA = 360;
const SUAVIZADO_INERCIA = 4.5;

function calcularFactorObjetivo(
  evento: PointerEvent,
  svg: SVGSVGElement,
): number {
  const rect = svg.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) {
    return 1;
  }
  const centroX = rect.left + rect.width / 2;
  const centroY = rect.top + rect.height / 2;
  const escala = Math.min(rect.width, rect.height) / 600;
  const distancia = Math.hypot(evento.clientX - centroX, evento.clientY - centroY) / (escala || 1);

  if (distancia <= RADIO_CALMA_TOTAL) {
    return 0;
  }
  if (distancia >= RADIO_VELOCIDAD_PLENA) {
    return 1;
  }
  const normalizado =
    (distancia - RADIO_CALMA_TOTAL) / (RADIO_VELOCIDAD_PLENA - RADIO_CALMA_TOTAL);
  return normalizado * normalizado;
}

function aplicarRotacionAnillo(
  grupo: SVGGElement | null,
  nodos: Array<SVGGElement | null>,
  angulo: number,
): void {
  grupo?.setAttribute('transform', `rotate(${angulo} 300 300)`);
  for (const nodo of nodos) {
    nodo?.setAttribute('transform', `rotate(${-angulo})`);
  }
}

export function useVelocidadPorCercania() {
  const seccionRef = useRef<HTMLElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const anillosRef = useRef<Array<SVGGElement | null>>([null, null, null]);
  const nodosRef = useRef<Array<Array<SVGGElement | null>>>([[], [], []]);

  useEffect(() => {
    const prefiereMenosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefiereMenosMovimiento) {
      return;
    }

    const seccion = seccionRef.current;
    const svg = svgRef.current;
    if (!seccion || !svg) {
      return;
    }

    let factorObjetivo = 1;
    let factorActual = 1;
    const angulos = [0, 0, 0];
    let ultimoTiempo = performance.now();
    let frameId = 0;

    const manejarMovimiento = (evento: PointerEvent) => {
      factorObjetivo = calcularFactorObjetivo(evento, svg);
    };
    const manejarSalida = () => {
      factorObjetivo = 1;
    };

    const paso = (ahora: number) => {
      const dt = Math.min((ahora - ultimoTiempo) / 1000, 0.05);
      ultimoTiempo = ahora;

      factorActual += (factorObjetivo - factorActual) * Math.min(1, dt * SUAVIZADO_INERCIA);

      for (let i = 0; i < 3; i++) {
        angulos[i] = (angulos[i] + VELOCIDADES_DEG_POR_SEG[i] * factorActual * dt) % 360;
        aplicarRotacionAnillo(anillosRef.current[i], nodosRef.current[i], angulos[i]);
      }

      frameId = window.requestAnimationFrame(paso);
    };

    seccion.addEventListener('pointermove', manejarMovimiento);
    seccion.addEventListener('pointerleave', manejarSalida);
    frameId = window.requestAnimationFrame(paso);

    return () => {
      window.cancelAnimationFrame(frameId);
      seccion.removeEventListener('pointermove', manejarMovimiento);
      seccion.removeEventListener('pointerleave', manejarSalida);
    };
  }, []);

  const registrarAnillo = (indice: number) => (el: SVGGElement | null) => {
    anillosRef.current[indice] = el;
  };

  const registrarNodo = (anillo: number, indice: number) => (el: SVGGElement | null) => {
    nodosRef.current[anillo][indice] = el;
  };

  return { seccionRef, svgRef, registrarAnillo, registrarNodo };
}
