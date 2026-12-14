import { MAX_PLANETAS } from '../data/catalogos';
import { GEOMETRIA_ORBITAL } from '../services/orbitaMath';

export function LeyendaAnillos({ cantidadMomentos }: { cantidadMomentos: number }) {
  return (
    <div className="pointer-events-none absolute left-4 top-3 flex flex-wrap gap-2 text-[11px]">
      <span className="rounded-full border border-tema-cielo/40 bg-tema-superficie/75 px-2.5 py-0.5 text-tema-cielo backdrop-blur">
        Anillo 1 · Raíces (Diseño Inverso)
      </span>
      <span className="rounded-full border border-tema-botanico/40 bg-tema-superficie/75 px-2.5 py-0.5 text-tema-botanico backdrop-blur">
        Anillo 2 · Floración ({cantidadMomentos}/{MAX_PLANETAS})
      </span>
      <span className="rounded-full border border-tema-rosa/40 bg-tema-superficie/75 px-2.5 py-0.5 text-tema-rosa backdrop-blur">
        Anillo 3 · Resiliencia (Plan B)
      </span>
    </div>
  );
}

const MOTAS_POLEN = [
  { cx: 110, cy: 130, r: 2.5, delay: '0s' },
  { cx: 560, cy: 120, r: 3, delay: '1.2s' },
  { cx: 590, cy: 470, r: 2.2, delay: '2.4s' },
  { cx: 95, cy: 485, r: 2.8, delay: '0.8s' },
  { cx: 340, cy: 46, r: 2, delay: '1.8s' },
];

export function FondoBotanicoSvg() {
  const { centroX, centroY, radioOrbita1, radioOrbita2, radioOrbita3 } = GEOMETRIA_ORBITAL;
  return (
    <>
      <defs>
        <radialGradient id="brilloSemilla" cx="45%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#fff0a6" />
          <stop offset="52%" stopColor="#f8d86b" />
          <stop offset="100%" stopColor="#eab33c" stopOpacity="0.95" />
        </radialGradient>
        <radialGradient id="haloBotanico" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--color-acento)" stopOpacity="0.22" />
          <stop offset="70%" stopColor="var(--color-botanico)" stopOpacity="0.06" />
          <stop offset="100%" stopColor="var(--color-botanico)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {MOTAS_POLEN.map((mota) => (
        <circle
          key={`${mota.cx}-${mota.cy}`}
          cx={mota.cx}
          cy={mota.cy}
          r={mota.r}
          fill="var(--color-acento)"
          className="animar-polen"
          style={{ animationDelay: mota.delay }}
        />
      ))}

      <circle cx={centroX} cy={centroY} r={radioOrbita3 + 22} fill="url(#haloBotanico)" />
      <circle
        cx={centroX}
        cy={centroY}
        r={radioOrbita3}
        fill="none"
        stroke="var(--color-orbita-3)"
        strokeDasharray="7 8"
        strokeWidth={1.6}
      />
      <circle
        cx={centroX}
        cy={centroY}
        r={radioOrbita2}
        fill="none"
        stroke="var(--color-orbita-2)"
        strokeWidth={2}
      />
      <circle
        cx={centroX}
        cy={centroY}
        r={radioOrbita1}
        fill="none"
        stroke="var(--color-orbita-1)"
        strokeDasharray="3 5"
        strokeWidth={1.8}
      />
    </>
  );
}
