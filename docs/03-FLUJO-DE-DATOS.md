# Flujo de datos — PLMIM

```text
Acción del docente (clic en nodo / edición en Inspector / añadir planeta / importar JSON)
        │
        ▼
Estado principal en src/App.tsx (PlaneacionOrbital)
        │
        ├──► Transformaciones puras en src/services/planeacionService.ts
        │       (inmutables, actualizan timestamp `actualizadaEn`)
        │
        ├──► Cálculo derivado (useMemo) en src/services/coherenciaService.ts
        │       ├── Reloj Órbita 2 (minutos asignados vs. Sol + alerta cierre < 15 min)
        │       ├── Medidor [ADQ] (% exposición magistral vs. límite 30%)
        │       ├── Completitud de Sol, Órbita 1 y Órbita 3 (Índice 0 a 5)
        │       └── Minutos agrupados por código Laurillard
        │
        ├──► Renderizado visual
        │       ├── PanelSuperior.tsx (termómetros y alertas)
        │       ├── LienzoOrbital.tsx + orbitaMath.ts (anillos y estados)
        │       └── GraficoDistribucionEcharts.tsx (barras ECharts en Formato MEN)
        │
        └──► Salidas y persistencia
                ├── formatoMenExporter.ts → texto oficial MEN / vista imprimible PDF
                ├── jsonBackupService.ts  → exportar / importar JSON validado
                └── src-tauri/src/lib.rs  → contratos camelCase para guardado local en escritorio
```
