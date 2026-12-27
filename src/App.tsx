import { useEffect, useMemo, useState } from 'react';
import { useConfirmarAccion } from './components/ConfirmModal';
import { FormatoMenModal } from './components/FormatoMenModal';
import { GuiaEspiralModal } from './components/GuiaEspiralModal';
import { InspectorContextual } from './components/InspectorContextual';
import { LienzoOrbital } from './components/LienzoOrbital';
import { OpcionesDrawer } from './components/OpcionesDrawer';
import { PaginaPrincipal } from './components/PaginaPrincipal';
import { PanelSuperior } from './components/PanelSuperior';
import { crearPlaneacionVacia } from './data/ejemplosPlaneacion';
import {
  cargarBiblioteca,
  duplicarPlaneacion,
  eliminarPlaneacionDeLista,
  guardarBiblioteca,
  guardarPlaneacionEnLista,
} from './services/bibliotecaService';
import { calcularResumenCoherencia } from './services/coherenciaService';
import {
  actualizarContingencia,
  actualizarCurricular,
  actualizarDua,
  actualizarPlaneta,
  actualizarSiee,
  actualizarSol,
  agregarPlaneta,
  eliminarPlaneta,
  reordenarPlaneta,
} from './services/planeacionService';
import {
  aplicarPreferenciasAlDocumento,
  cargarPreferencias,
  guardarPreferencias,
  obtenerDefinicionTema,
  type PreferenciasApp,
} from './services/preferenciasService';
import type { PlaneacionOrbital, SeleccionNodo } from './types/planeacion';
import { instalarPulsacionLargaEliminar } from './utils/pulsacionLarga';

interface NotificacionToast {
  mensaje: string;
  tipo: 'ok' | 'error';
}

export function App() {
  const confirmarAccion = useConfirmarAccion();
  const [preferencias, setPreferencias] = useState<PreferenciasApp>(() => cargarPreferencias());
  const [planeaciones, setPlaneaciones] = useState<PlaneacionOrbital[]>(() => cargarBiblioteca());
  const [activaId, setActivaId] = useState<string | null>(null);
  const [seleccion, setSeleccion] = useState<SeleccionNodo>({ tipo: 'sol' });
  const [opcionesAbiertas, setOpcionesAbiertas] = useState(false);
  const [guiaAbierta, setGuiaAbierta] = useState(false);
  const [formatoMenAbierto, setFormatoMenAbierto] = useState(false);
  const [toast, setToast] = useState<NotificacionToast | null>(null);

  useEffect(() => {
    aplicarPreferenciasAlDocumento(preferencias);
    guardarPreferencias(preferencias);
  }, [preferencias]);

  useEffect(() => {
    guardarBiblioteca(planeaciones);
  }, [planeaciones]);

  useEffect(() => instalarPulsacionLargaEliminar(), []);

  const planeacionActiva = useMemo(
    () => (activaId ? planeaciones.find((p) => p.id === activaId) ?? null : null),
    [planeaciones, activaId],
  );
  const resumen = useMemo(
    () => (planeacionActiva ? calcularResumenCoherencia(planeacionActiva) : null),
    [planeacionActiva],
  );
  const temaEsClaro = obtenerDefinicionTema(preferencias.tema).esClaro;

  const notificar = (mensaje: string, tipo: 'ok' | 'error') => {
    setToast({ mensaje, tipo });
    window.setTimeout(() => {
      setToast((actual) => (actual?.mensaje === mensaje ? null : actual));
    }, 3400);
  };

  const actualizarActiva = (transformar: (p: PlaneacionOrbital) => PlaneacionOrbital) => {
    if (!activaId) {
      return;
    }
    setPlaneaciones((lista) =>
      lista.map((item) =>
        item.id === activaId
          ? { ...transformar(item), actualizadaEn: new Date().toISOString() }
          : item,
      ),
    );
  };

  const manejarNuevaPlaneacion = () => {
    const nueva = crearPlaneacionVacia(`plmim-${Date.now()}`);
    nueva.sol.tituloClase = 'Nueva planeación';
    setPlaneaciones((lista) => guardarPlaneacionEnLista(lista, nueva));
    setActivaId(nueva.id);
    setSeleccion({ tipo: 'sol' });
    notificar('Nueva planeación creada.', 'ok');
  };

  const manejarAbrirPlaneacion = (id: string) => {
    setActivaId(id);
    setSeleccion({ tipo: 'sol' });
  };

  const manejarDuplicarPlaneacion = (id: string) => {
    const original = planeaciones.find((p) => p.id === id);
    if (!original) {
      return;
    }
    const copia = duplicarPlaneacion(original, `plmim-${Date.now()}`);
    setPlaneaciones((lista) => [copia, ...lista]);
    notificar('Planeación duplicada.', 'ok');
  };

  const manejarEliminarPlaneacion = async (id: string) => {
    const confirmado = await confirmarAccion({
      titulo: 'Eliminar planeación',
      mensaje: '¿Seguro que deseas eliminar esta planeación de tu lista? Esta acción no se puede deshacer.',
      textoConfirmar: 'Eliminar',
    });
    if (!confirmado) {
      return;
    }
    setPlaneaciones((lista) => eliminarPlaneacionDeLista(lista, id));
    if (activaId === id) {
      setActivaId(null);
    }
    notificar('Planeación eliminada.', 'ok');
  };

  const manejarImportarPlaneacion = (importada: PlaneacionOrbital) => {
    const conIdUnico = planeaciones.some((p) => p.id === importada.id)
      ? { ...importada, id: `plmim-${Date.now()}` }
      : importada;
    setPlaneaciones((lista) => guardarPlaneacionEnLista(lista, conIdUnico));
    setActivaId(conIdUnico.id);
    setSeleccion({ tipo: 'sol' });
  };

  const manejarAgregarPlaneta = () => {
    const nuevoId = `p-${Date.now()}`;
    actualizarActiva((actual) => agregarPlaneta(actual, nuevoId));
    setSeleccion({ tipo: 'planeta', planetaId: nuevoId });
  };

  const manejarEliminarPlaneta = async (planetaId: string) => {
    const confirmado = await confirmarAccion({
      titulo: 'Eliminar momento',
      mensaje: '¿Seguro que deseas eliminar este momento del Anillo de Floración?',
      textoConfirmar: 'Eliminar',
    });
    if (!confirmado) {
      return;
    }
    actualizarActiva((actual) => eliminarPlaneta(actual, planetaId));
    setSeleccion({ tipo: 'sol' });
  };

  return (
    <div className="flex min-h-screen flex-col text-tema-texto">
      <PanelSuperior
        enEditor={Boolean(planeacionActiva)}
        tituloActivo={planeacionActiva?.sol.tituloClase ?? ''}
        resumen={resumen}
        onVolverALista={() => setActivaId(null)}
        onAbrirOpciones={() => setOpcionesAbiertas(true)}
        onAbrirGuia={() => setGuiaAbierta(true)}
        onAbrirFormatoMen={() => setFormatoMenAbierto(true)}
      />

      {!planeacionActiva || !resumen ? (
        <PaginaPrincipal
          planeaciones={planeaciones}
          onAbrirPlaneacion={manejarAbrirPlaneacion}
          onNuevaPlaneacion={manejarNuevaPlaneacion}
          onDuplicarPlaneacion={manejarDuplicarPlaneacion}
          onEliminarPlaneacion={manejarEliminarPlaneacion}
        />
      ) : (
        <main className="flex flex-1 flex-col lg:flex-row">
          <LienzoOrbital
            planeacion={planeacionActiva}
            resumen={resumen}
            seleccion={seleccion}
            onSeleccionar={setSeleccion}
            onAgregarPlaneta={manejarAgregarPlaneta}
          />

          <InspectorContextual
            planeacion={planeacionActiva}
            seleccion={seleccion}
            onCambiarSol={(c) => actualizarActiva((p) => actualizarSol(p, c))}
            onCambiarCurricular={(c) => actualizarActiva((p) => actualizarCurricular(p, c))}
            onCambiarSiee={(c) => actualizarActiva((p) => actualizarSiee(p, c))}
            onCambiarDua={(c) => actualizarActiva((p) => actualizarDua(p, c))}
            onCambiarContingencia={(c) => actualizarActiva((p) => actualizarContingencia(p, c))}
            onCambiarPlaneta={(id, c) => actualizarActiva((p) => actualizarPlaneta(p, id, c))}
            onSeleccionarPlaneta={(planetaId) => setSeleccion({ tipo: 'planeta', planetaId })}
            onReordenarPlaneta={(id, dir) => actualizarActiva((p) => reordenarPlaneta(p, id, dir))}
            onEliminarPlaneta={manejarEliminarPlaneta}
          />
        </main>
      )}

      <OpcionesDrawer
        abierto={opcionesAbiertas}
        preferencias={preferencias}
        planeacionActiva={planeacionActiva}
        onCerrar={() => setOpcionesAbiertas(false)}
        onCambiarPreferencias={setPreferencias}
        onImportarPlaneacion={manejarImportarPlaneacion}
        onAbrirFormatoMen={() => setFormatoMenAbierto(true)}
        onNotificar={notificar}
      />

      <GuiaEspiralModal
        abierto={guiaAbierta}
        onCerrar={() => setGuiaAbierta(false)}
        onIrANodo={(tipo) => {
          if (!planeacionActiva) {
            return;
          }
          setSeleccion(
            tipo === 'planeta'
              ? { tipo: 'planeta', planetaId: planeacionActiva.planetas[0]?.id }
              : { tipo },
          );
        }}
      />

      {planeacionActiva && resumen && (
        <FormatoMenModal
          abierto={formatoMenAbierto}
          planeacion={planeacionActiva}
          resumen={resumen}
          modoClaro={temaEsClaro}
          onCerrar={() => setFormatoMenAbierto(false)}
          onImportar={manejarImportarPlaneacion}
          onNotificar={notificar}
        />
      )}

      {toast && (
        <div
          role="status"
          className={`animar-entrada no-print fixed bottom-4 right-4 z-50 rounded-xl border px-4 py-2.5 text-xs font-semibold shadow-xl ${
            toast.tipo === 'ok'
              ? 'border-tema-botanico/50 bg-tema-superficie text-tema-texto'
              : 'border-tema-rosa/60 bg-tema-superficie text-tema-texto'
          }`}
        >
          {toast.mensaje}
        </div>
      )}
    </div>
  );
}
