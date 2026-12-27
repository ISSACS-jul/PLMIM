/* Intercepta clics directos en botones de eliminar y exige mantener presionado 900 ms. */

const PATRON_ELIMINAR = /eliminar|borrar|quitar|trash/i;
const DURACION_HOLD_MS = 900;
const CLASE_ACTIVA = 'mim-manteniendo';
const EVENTOS_CANCELAR = ['pointerup', 'pointercancel', 'pointerleave'] as const;

function esBotonEliminar(boton: HTMLButtonElement): boolean {
  const etiqueta = `${boton.getAttribute('title') ?? ''} ${boton.getAttribute('aria-label') ?? ''} ${boton.textContent ?? ''}`;
  return PATRON_ELIMINAR.test(etiqueta) || Boolean(boton.querySelector('[class*="lucide-trash"]'));
}

function obtenerBotonEliminar(objetivo: EventTarget | null): HTMLButtonElement | null {
  if (!(objetivo instanceof Element)) {
    return null;
  }
  const boton = objetivo.closest('button');
  if (!boton || !esBotonEliminar(boton)) {
    return null;
  }
  return boton;
}

export function instalarPulsacionLargaEliminar(): () => void {
  const manejarClic = (evento: MouseEvent) => {
    if (evento.detail > 0 && obtenerBotonEliminar(evento.target)) {
      evento.preventDefault();
      evento.stopImmediatePropagation();
    }
  };

  const manejarPointerDown = (evento: PointerEvent) => {
    const boton = obtenerBotonEliminar(evento.target);
    if (!boton || boton.disabled || evento.button !== 0) {
      return;
    }

    boton.classList.add(CLASE_ACTIVA);
    let temporizador = 0;

    const limpiar = () => {
      window.clearTimeout(temporizador);
      boton.classList.remove(CLASE_ACTIVA);
      EVENTOS_CANCELAR.forEach((nombre) => boton.removeEventListener(nombre, limpiar));
    };

    temporizador = window.setTimeout(() => {
      limpiar();
      boton.click();
    }, DURACION_HOLD_MS);

    EVENTOS_CANCELAR.forEach((nombre) => boton.addEventListener(nombre, limpiar));
  };

  window.addEventListener('click', manejarClic, true);
  window.addEventListener('pointerdown', manejarPointerDown, true);

  return () => {
    window.removeEventListener('click', manejarClic, true);
    window.removeEventListener('pointerdown', manejarPointerDown, true);
  };
}
