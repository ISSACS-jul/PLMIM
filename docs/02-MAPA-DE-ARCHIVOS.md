# Mapa de archivos — PLMIM

## Entorno y configuración raíz
- `.devcontainer/Dockerfile` — Imagen Node 20 + dependencias Tauri + toolchain Rust.
- `.devcontainer/devcontainer.json` — Configuración del contenedor de desarrollo y extensiones.
- `package.json` — Scripts (`dev`, `lint`, `test`, `typecheck`, `build`) y dependencias.
- `eslint.config.js` — Reglas estrictas (sin `any`, complejidad máx. 10, profundidad máx. 3, máx. 300 líneas, sin `alert`).
- `tsconfig.json` / `tsconfig.app.json` / `tsconfig.node.json` — TypeScript estricto.
- `vite.config.ts` / `vitest.config.ts` — Servidor de desarrollo y pruebas unitarias.
- `tailwind.config.js` / `postcss.config.js` — Estilos utilitarios y tema espacial.
- `.gitignore` / `src-tauri/.gitignore` — Exclusiones de Git (Node, Vite, Rust/Tauri, binarios y temporales).
- `README.md` / `LICENSE` — Presentación del proyecto para GitHub y licencia MIT.
- `.github/workflows/compilar-plmim.yml` — Workflow de GitHub Actions para compilar `PLMIM.exe` (Windows portátil) y `PLMIM.AppImage` (Linux).
- `index.html` — Punto de entrada HTML en español.

## Contratos y datos (`src/types/`, `src/data/`)
- `src/types/planeacion.ts` — Contratos TypeScript (`camelCase`) sincronizados con Rust.
- `src/data/catalogos.ts` — Catálogo de Laurillard, competencias ICFES, instrumentos SIEE, pasos de la Guía Espiral y constantes.
- `src/data/ejemplosPlaneacion.ts` — Fábrica `crearPlaneacionVacia` y ejemplos precargados: Física 10° (Movimiento Parabólico) y Matemáticas 9° (Sistemas 2×2).

## Servicios puros (`src/services/`)
- `coherenciaService.ts` (+ `.test.ts`) — Reloj Órbita 2, medidor `[ADQ]`, completitud e índice de coherencia 0–5.
- `planeacionService.ts` (+ `.test.ts`) — Actualizaciones inmutables de nodos, agregar (máx. 6), eliminar y reordenar planetas.
- `formatoMenExporter.ts` (+ `.test.ts`) — Generación de texto plano oficial MEN y nombre de archivo de respaldo.
- `jsonBackupService.ts` (+ `.test.ts`) — Serialización, parseo y validación estricta de respaldos JSON.
- `orbitaMath.ts` (+ `.test.ts`) — Conversión polar→cartesiana, ángulos distribuidos y avance orbital.
- `preferenciasService.ts` (+ `.test.ts`) — Persistencia y validación de temas pastel y escala de interfaz (`90%–120%`).
- `bibliotecaService.ts` (+ `.test.ts`) — Persistencia local, duplicado, eliminación y filtrado de la lista de planeaciones.

## Utilidades de UI/navegador (`src/utils/`)
- `errores.ts` — `obtenerMensajeError` para formateo consistente de excepciones.
- `portapapeles.ts` — Helper para copiar texto al portapapeles.
- `archivosJson.ts` — Descarga y lectura de archivos JSON en el navegador.
- `pulsacionLarga.ts` — Exige mantener presionado 900 ms (`mim-manteniendo`) en botones de eliminar.

## Componentes visuales (`src/components/`)
- `ConfirmModal.tsx` — Proveedor y hook `useConfirmarAccion` (reemplaza `window.confirm`).
- `LogoPlmim.tsx` — Emblema vectorial fiel al recuadro redondeado del árbol dorado (Suite MIM).
- `PaginaPrincipal.tsx` — Biblioteca principal con todas las planeaciones guardadas, búsqueda y acciones rápidas.
- `OpcionesDrawer.tsx` — Panel lateral flotante de opciones (temas pastel, escala de interfaz e importación/exportación JSON).
- `IndicadorExposicion.tsx` — Medidor interactivo de aprendizaje activo vs. exposición docente `[ADQ]` con explicación desplegable.
- `PanelSuperior.tsx` — Barra superior limpia con navegación volver a lista, indicadores en vivo y botón de opciones.
- `LienzoOrbital.tsx` — Sistema solar minimalista SVG con cielo estrellado CSS, órbitas animadas y botón `+ Añadir momento`.
- `useVelocidadPorCercania.ts` — Animación orbital `requestAnimationFrame` que desacelera suavemente según la cercanía del cursor al centro.
- `useOrbitaSuave.ts` — Motor de animación orbital `requestAnimationFrame` basado en refs sin re-renders por frame.
- `FondoBotanicoSvg.tsx` — Leyenda de anillos, gradientes, motas de polen y anillos concéntricos SVG.
- `ControlesLienzo.tsx` — Barra flotante para pausar, ajustar ritmo y añadir momentos al Anillo 2.
- `GraficoDistribucionEcharts.tsx` — Gráfico de barras ECharts con distribución de minutos por tipo Laurillard.
- `InspectorContextual.tsx` — Enrutador del panel derecho hacia el sub-editor del nodo seleccionado.
  - `inspector/EditorSol.tsx`
  - `inspector/EditorSateliteCurricular.tsx`
  - `inspector/EditorSateliteSiee.tsx`
  - `inspector/EditorSateliteDua.tsx`
  - `inspector/EditorPlaneta.tsx`
  - `inspector/EditorAsteroide.tsx`
- `GuiaEspiralModal.tsx` — Recorrido interactivo de 6 pasos (15 min).
- `FormatoMenModal.tsx` — Vista institucional MEN lista para copiar, imprimir/PDF o respaldar en JSON.

## Backend nativo (`src-tauri/`)
- `Cargo.toml`, `build.rs`, `tauri.conf.json` — Configuración base de Tauri v2.
- `icons/` — Íconos de la aplicación (`32x32.png`, `128x128.png`, `128x128@2x.png`, `icon.png`, `icon.ico`).
- `src/main.rs` — Punto de entrada de escritorio.
- `src/lib.rs` — Estructuras `#[serde(rename_all = "camelCase")]` y comandos `guardar_planeacion_local` / `cargar_planeacion_local`.
