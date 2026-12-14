export type TemaVisual = 'guayacan-noche' | 'bosque-pastel' | 'lavanda-alba' | 'salvia-bruma';

export type EscalaInterfaz = 90 | 100 | 110 | 120;

export interface PreferenciasApp {
  tema: TemaVisual;
  escala: EscalaInterfaz;
}

export interface DefinicionTema {
  id: TemaVisual;
  nombre: string;
  descripcion: string;
  esClaro: boolean;
  muestraFondo: string;
  muestraSuperficie: string;
  muestraAcento: string;
  muestraBotanico: string;
}

export const CLAVE_PREFERENCIAS = 'plmim:preferencias:v1';

export const PREFERENCIAS_POR_DEFECTO: PreferenciasApp = {
  tema: 'guayacan-noche',
  escala: 100,
};

export const ESCALAS_DISPONIBLES: ReadonlyArray<{ valor: EscalaInterfaz; etiqueta: string }> = [
  { valor: 90, etiqueta: 'Compacta (90%)' },
  { valor: 100, etiqueta: 'Normal (100%)' },
  { valor: 110, etiqueta: 'Amplia (110%)' },
  { valor: 120, etiqueta: 'Muy amplia (120%)' },
];

export const TEMAS_DISPONIBLES: ReadonlyArray<DefinicionTema> = [
  {
    id: 'guayacan-noche',
    nombre: 'Guayacán Nocturno',
    descripcion: 'Inspirado en el logo: azul noche suave con dorados y verdes pastel.',
    esClaro: false,
    muestraFondo: '#141b2d',
    muestraSuperficie: '#1e273d',
    muestraAcento: '#f9d96b',
    muestraBotanico: '#a7d7b8',
  },
  {
    id: 'bosque-pastel',
    nombre: 'Bosque Pastel',
    descripcion: 'Crema cálido diurno, verde salvia suave y acentos miel.',
    esClaro: true,
    muestraFondo: '#f5f2e8',
    muestraSuperficie: '#fffdf7',
    muestraAcento: '#e8b94d',
    muestraBotanico: '#6ba382',
  },
  {
    id: 'lavanda-alba',
    nombre: 'Lavanda al Alba',
    descripcion: 'Lila muy tenue, papel rosado y destellos ámbar pastel.',
    esClaro: true,
    muestraFondo: '#f3f0f8',
    muestraSuperficie: '#fdfbff',
    muestraAcento: '#d9a441',
    muestraBotanico: '#8f7dc7',
  },
  {
    id: 'salvia-bruma',
    nombre: 'Salvia y Bruma',
    descripcion: 'Verde bosque sereno oscuro con flores pastel y oro cálido.',
    esClaro: false,
    muestraFondo: '#162220',
    muestraSuperficie: '#1f302c',
    muestraAcento: '#f4ce6a',
    muestraBotanico: '#9ed2c6',
  },
];

const TEMAS_VALIDOS = new Set<string>(TEMAS_DISPONIBLES.map((t) => t.id));
const ESCALAS_VALIDAS = new Set<number>(ESCALAS_DISPONIBLES.map((e) => e.valor));

export function obtenerDefinicionTema(tema: TemaVisual): DefinicionTema {
  return TEMAS_DISPONIBLES.find((t) => t.id === tema) ?? TEMAS_DISPONIBLES[0];
}

export function sanitizarPreferencias(entrada: unknown): PreferenciasApp {
  if (!entrada || typeof entrada !== 'object') {
    return { ...PREFERENCIAS_POR_DEFECTO };
  }
  const candidato = entrada as Record<string, unknown>;
  const tema =
    typeof candidato.tema === 'string' && TEMAS_VALIDOS.has(candidato.tema)
      ? (candidato.tema as TemaVisual)
      : PREFERENCIAS_POR_DEFECTO.tema;
  const escala =
    typeof candidato.escala === 'number' && ESCALAS_VALIDAS.has(candidato.escala)
      ? (candidato.escala as EscalaInterfaz)
      : PREFERENCIAS_POR_DEFECTO.escala;
  return { tema, escala };
}

export function cargarPreferencias(): PreferenciasApp {
  try {
    const crudo = window.localStorage.getItem(CLAVE_PREFERENCIAS);
    if (!crudo) {
      return { ...PREFERENCIAS_POR_DEFECTO };
    }
    return sanitizarPreferencias(JSON.parse(crudo));
  } catch {
    return { ...PREFERENCIAS_POR_DEFECTO };
  }
}

export function guardarPreferencias(preferencias: PreferenciasApp): void {
  try {
    window.localStorage.setItem(CLAVE_PREFERENCIAS, JSON.stringify(preferencias));
  } catch {
    // El almacenamiento local puede no estar disponible en contextos restringidos.
  }
}

export function aplicarPreferenciasAlDocumento(preferencias: PreferenciasApp): void {
  const raiz = document.documentElement;
  raiz.dataset.tema = preferencias.tema;
  raiz.style.fontSize = `${preferencias.escala}%`;
}
