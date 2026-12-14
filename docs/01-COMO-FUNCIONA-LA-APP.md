# Cómo funciona la app — PLMIM

**PLMIM** (Sistema Orbital de Planeación, basado en el modelo pedagógico FlujoAula CO) es una aplicación de planeación didáctica radial para educación básica secundaria y media en Colombia (grados 6° a 11°).

## Arquitectura dual

1. **Interfaz web (React + TypeScript + Tailwind CSS + ECharts):**
   - Presenta el **Panel Superior** con selector de ejemplos precargados (Física 10° y Matemáticas 9°) y tres termómetros en vivo: Reloj Órbita 2, Medidor de Exposición Magistral `[ADQ]` (límite 30%) e Índice de Coherencia Gravitacional (0 a 5).
   - Renderiza el **Lienzo Orbital SVG** con tres anillos concéntricos animados (`requestAnimationFrame`) que desaceleran automáticamente al pasar el cursor.
   - Muestra un **Inspector Contextual** dinámico a la derecha según el nodo seleccionado (Sol, Satélites de Órbita 1, Planetas de Órbita 2 o Asteroides de Órbita 3).
   - Incluye la **Guía Espiral (15 min)** en 6 pasos y el compilador **Formato MEN** con gráfico ECharts de distribución Laurillard, copiado de texto plano, impresión a PDF y respaldo JSON.

2. **Contenedor nativo de escritorio (Tauri / Rust en `src-tauri/`):**
   - Empaqueta la aplicación web como binario de escritorio ligero.
   - Expone los comandos `guardar_planeacion_local` y `cargar_planeacion_local` usando estructuras idénticas (`#[serde(rename_all = "camelCase")]`) a `src/types/planeacion.ts`.

## Fundamentos pedagógicos integrados

- **Modelo Radial / Orbital** (Peter John, 2006)
- **Diseño Inverso / Backward Design** (Wiggins y McTighe) — Órbita 1
- **Enseñanza para la Comprensión — EpC** (Proyecto Zero, Harvard) — Sol Central
- **6 Tipos de Aprendizaje** (Diana Laurillard) — Órbita 2 (`[ADQ]`, `[INV]`, `[PRAC]`, `[PROD]`, `[COL]`, `[DISC]`)
- **Flexibilidad y Contingencia** — Órbita 3 (Plan B conceptual y Plan B logístico sin TIC)
- **Marco normativo colombiano:** EBC, DBA, Matriz ICFES Saber 11°, Decreto 1290 (SIEE), Decreto 1421 (DUA/PIAR) y enfoque CRESE/PRAE.
