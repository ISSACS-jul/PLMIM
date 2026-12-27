import { Compass, Layers, ShieldAlert, Sun } from 'lucide-react';
import type {
  AsteroidesContingencia,
  DatosSol,
  PlaneacionOrbital,
  PlanetaMomento,
  SateliteCurricular,
  SateliteDua,
  SateliteSiee,
  SeleccionNodo,
  TipoNodoSeleccionado,
} from '../types/planeacion';
import { EditorAsteroide } from './inspector/EditorAsteroide';
import { EditorPlaneta } from './inspector/EditorPlaneta';
import { EditorSateliteCurricular } from './inspector/EditorSateliteCurricular';
import { EditorSateliteDua } from './inspector/EditorSateliteDua';
import { EditorSateliteSiee } from './inspector/EditorSateliteSiee';
import { EditorSol } from './inspector/EditorSol';

interface PropiedadesInspector {
  planeacion: PlaneacionOrbital;
  seleccion: SeleccionNodo;
  onCambiarSol: (cambios: Partial<DatosSol>) => void;
  onCambiarCurricular: (cambios: Partial<SateliteCurricular>) => void;
  onCambiarSiee: (cambios: Partial<SateliteSiee>) => void;
  onCambiarDua: (cambios: Partial<SateliteDua>) => void;
  onCambiarContingencia: (cambios: Partial<AsteroidesContingencia>) => void;
  onCambiarPlaneta: (id: string, cambios: Partial<PlanetaMomento>) => void;
  onSeleccionarPlaneta?: (id: string) => void;
  onReordenarPlaneta: (id: string, direccion: 'izquierda' | 'derecha') => void;
  onEliminarPlaneta: (id: string) => void;
}

const ENCABEZADOS: Record<TipoNodoSeleccionado, { titulo: string; subtitulo: string; color: string }> = {
  sol: {
    titulo: 'Semilla · Sol Central',
    subtitulo: 'Núcleo administrativo y reto EpC',
    color: 'text-tema-acento',
  },
  'satelite-curricular': {
    titulo: 'Raíz 1: Curricular',
    subtitulo: 'EBC, DBA y Matriz ICFES',
    color: 'text-tema-cielo',
  },
  'satelite-siee': {
    titulo: 'Raíz 2: SIEE',
    subtitulo: 'Decreto 1290 de 2009',
    color: 'text-tema-cielo',
  },
  'satelite-dua': {
    titulo: 'Raíz 3: DUA / PIAR',
    subtitulo: 'Decreto 1421 de 2017',
    color: 'text-tema-cielo',
  },
  planeta: {
    titulo: 'Momento · Anillo 2',
    subtitulo: 'Tipo de aprendizaje Laurillard',
    color: 'text-tema-botanico',
  },
  'asteroide-conceptual': {
    titulo: 'Resiliencia Conceptual',
    subtitulo: 'Plan B de andamiaje',
    color: 'text-tema-rosa',
  },
  'asteroide-logistico': {
    titulo: 'Resiliencia Logística',
    subtitulo: 'Plan B sin TIC',
    color: 'text-tema-rosa',
  },
};

function renderizarIcono(tipo: TipoNodoSeleccionado) {
  if (tipo === 'sol') {
    return <Sun className="h-4 w-4 text-tema-acento" />;
  }
  if (tipo.startsWith('satelite')) {
    return <Layers className="h-4 w-4 text-tema-cielo" />;
  }
  if (tipo.startsWith('asteroide')) {
    return <ShieldAlert className="h-4 w-4 text-tema-rosa" />;
  }
  return <Compass className="h-4 w-4 text-tema-botanico" />;
}

function crearNavegadorPlaneta(
  planeacion: PlaneacionOrbital,
  indiceActual: number,
  onSeleccionarPlaneta?: (id: string) => void,
): ((direccion: 'anterior' | 'siguiente') => void) | undefined {
  if (!onSeleccionarPlaneta) {
    return undefined;
  }
  return (direccion) => {
    const total = planeacion.planetas.length;
    const destino =
      direccion === 'anterior'
        ? (indiceActual - 1 + total) % total
        : (indiceActual + 1) % total;
    onSeleccionarPlaneta(planeacion.planetas[destino].id);
  };
}

export function InspectorContextual(props: PropiedadesInspector) {
  const { planeacion, seleccion } = props;
  const info = ENCABEZADOS[seleccion.tipo];
  const indicePlaneta = planeacion.planetas.findIndex((p) => p.id === seleccion.planetaId);
  const planetaActivo = indicePlaneta >= 0 ? planeacion.planetas[indicePlaneta] : planeacion.planetas[0];

  const renderizarCuerpo = () => {
    switch (seleccion.tipo) {
      case 'sol':
        return <EditorSol datos={planeacion.sol} onCambiar={props.onCambiarSol} />;
      case 'satelite-curricular':
        return (
          <EditorSateliteCurricular
            datos={planeacion.orbitaEstructural.curricular}
            onCambiar={props.onCambiarCurricular}
          />
        );
      case 'satelite-siee':
        return (
          <EditorSateliteSiee
            datos={planeacion.orbitaEstructural.siee}
            onCambiar={props.onCambiarSiee}
          />
        );
      case 'satelite-dua':
        return (
          <EditorSateliteDua
            datos={planeacion.orbitaEstructural.dua}
            onCambiar={props.onCambiarDua}
          />
        );
      case 'asteroide-conceptual':
      case 'asteroide-logistico':
        return (
          <EditorAsteroide
            tipo={seleccion.tipo === 'asteroide-conceptual' ? 'conceptual' : 'logistico'}
            datos={planeacion.contingencia}
            onCambiar={props.onCambiarContingencia}
          />
        );
      case 'planeta': {
        const indiceActual = indicePlaneta >= 0 ? indicePlaneta : 0;
        const navegar = crearNavegadorPlaneta(planeacion, indiceActual, props.onSeleccionarPlaneta);
        return (
          <EditorPlaneta
            planeta={planetaActivo}
            indice={indiceActual}
            total={planeacion.planetas.length}
            onCambiar={(cambios) => props.onCambiarPlaneta(planetaActivo.id, cambios)}
            onNavegar={navegar}
            onReordenar={(dir) => props.onReordenarPlaneta(planetaActivo.id, dir)}
            onEliminar={() => props.onEliminarPlaneta(planetaActivo.id)}
          />
        );
      }
    }
  };

  return (
    <aside className="no-print superficie-cristal flex w-full flex-col border-t border-tema-borde lg:w-[370px] lg:border-l lg:border-t-0">
      <div className="flex items-center gap-2.5 border-b border-tema-borde px-4 py-3">
        <div className="rounded-xl bg-tema-elevado p-2">{renderizarIcono(seleccion.tipo)}</div>
        <div>
          <h2 className={`text-sm font-bold ${info.color}`}>{info.titulo}</h2>
          <p className="text-[11px] text-tema-suave">{info.subtitulo}</p>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4">{renderizarCuerpo()}</div>
    </aside>
  );
}
