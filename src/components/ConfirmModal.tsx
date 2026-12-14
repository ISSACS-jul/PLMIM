import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { AlertTriangle } from 'lucide-react';

interface OpcionesConfirmacion {
  titulo: string;
  mensaje: string;
  textoConfirmar?: string;
  textoCancelar?: string;
}

interface EstadoModal extends OpcionesConfirmacion {
  resolver: (confirmado: boolean) => void;
}

type FuncionConfirmar = (opciones: OpcionesConfirmacion) => Promise<boolean>;

const ContextoConfirmacion = createContext<FuncionConfirmar | null>(null);

export function ProveedorConfirmacion({ children }: { children: ReactNode }) {
  const [modal, setModal] = useState<EstadoModal | null>(null);

  const confirmarAccion = useCallback<FuncionConfirmar>((opciones) => {
    return new Promise<boolean>((resolve) => {
      setModal({ ...opciones, resolver: resolve });
    });
  }, []);

  const cerrarConRespuesta = (confirmado: boolean) => {
    if (!modal) {
      return;
    }
    modal.resolver(confirmado);
    setModal(null);
  };

  return (
    <ContextoConfirmacion.Provider value={confirmarAccion}>
      {children}
      {modal && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="titulo-confirmacion"
        >
          <div className="animar-entrada w-full max-w-md rounded-2xl border border-tema-borde bg-tema-superficie p-6 shadow-2xl">
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-tema-acento/20 p-2.5 text-tema-acento">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <h3 id="titulo-confirmacion" className="text-base font-semibold text-tema-texto">
                  {modal.titulo}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-tema-suave">{modal.mensaje}</p>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => cerrarConRespuesta(false)}
                className="rounded-xl border border-tema-borde bg-tema-elevado px-3.5 py-2 text-sm font-medium text-tema-texto transition hover:border-tema-acento"
              >
                {modal.textoCancelar ?? 'Cancelar'}
              </button>
              <button
                type="button"
                onClick={() => cerrarConRespuesta(true)}
                className="rounded-xl bg-tema-acento px-3.5 py-2 text-sm font-semibold text-tema-acento-texto transition hover:brightness-105"
              >
                {modal.textoConfirmar ?? 'Confirmar'}
              </button>
            </div>
          </div>
        </div>
      )}
    </ContextoConfirmacion.Provider>
  );
}

export function useConfirmarAccion(): FuncionConfirmar {
  const contexto = useContext(ContextoConfirmacion);
  if (!contexto) {
    throw new Error('useConfirmarAccion debe usarse dentro de ProveedorConfirmacion.');
  }
  return contexto;
}
