import { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import { CATALOGO_LAURILLARD, LISTA_CODIGOS_LAURILLARD } from '../data/catalogos';
import type { CodigoLaurillard } from '../types/planeacion';

interface PropiedadesGrafico {
  minutosPorTipo: Record<CodigoLaurillard, number>;
  modoClaro?: boolean;
}

export function GraficoDistribucionEcharts({
  minutosPorTipo,
  modoClaro = false,
}: PropiedadesGrafico) {
  const contenedorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const elemento = contenedorRef.current;
    if (!elemento) {
      return;
    }
    const grafico = echarts.init(elemento);
    const etiquetas = LISTA_CODIGOS_LAURILLARD.map((codigo) => `[${codigo}]`);
    const datos = LISTA_CODIGOS_LAURILLARD.map((codigo) => ({
      value: minutosPorTipo[codigo],
      itemStyle: { color: CATALOGO_LAURILLARD[codigo].color, borderRadius: [6, 6, 0, 0] },
    }));
    const colorTexto = modoClaro ? '#334155' : '#cbd5e1';
    const colorGrilla = modoClaro ? '#e2e8f0' : 'rgba(148, 163, 184, 0.16)';

    grafico.setOption({
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        formatter: '{b}: {c} min',
      },
      grid: { left: 36, right: 16, top: 20, bottom: 28 },
      xAxis: {
        type: 'category',
        data: etiquetas,
        axisLabel: { color: colorTexto, fontSize: 11 },
        axisLine: { lineStyle: { color: colorGrilla } },
      },
      yAxis: {
        type: 'value',
        name: 'min',
        nameTextStyle: { color: colorTexto, fontSize: 10 },
        axisLabel: { color: colorTexto, fontSize: 10 },
        splitLine: { lineStyle: { color: colorGrilla } },
      },
      series: [{ type: 'bar', data: datos, barMaxWidth: 36 }],
    });

    const alRedimensionar = () => grafico.resize();
    window.addEventListener('resize', alRedimensionar);
    return () => {
      window.removeEventListener('resize', alRedimensionar);
      grafico.dispose();
    };
  }, [minutosPorTipo, modoClaro]);

  return <div ref={contenedorRef} className="h-44 w-full" aria-label="Distribución Laurillard" />;
}
