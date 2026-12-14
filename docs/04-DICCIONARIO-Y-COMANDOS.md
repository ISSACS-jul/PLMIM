# Diccionario y comandos — PLMIM

## Glosario de extensiones y términos
- `.tsx`: Componente React escrito con TypeScript y sintaxis JSX.
- `.ts`: Módulo TypeScript puro (tipos, datos, servicios de negocio, utilidades o pruebas).
- `.test.ts`: Pruebas unitarias ejecutadas con Vitest sobre funciones puras de `src/services/`.
- `.rs`: Código fuente en Rust para el backend nativo de escritorio (Tauri).
- **EpC:** Enseñanza para la Comprensión (Proyecto Zero, Harvard).
- **EBC / DBA:** Estándares Básicos de Competencias y Derechos Básicos de Aprendizaje (MEN Colombia).
- **SIEE (Decreto 1290):** Sistema Institucional de Evaluación de los Estudiantes (Saber, Hacer y Ser).
- **DUA / PIAR (Decreto 1421):** Diseño Universal para el Aprendizaje y Plan Individual de Ajustes Razonables.
- **CRESE:** Educación para la Ciudadanía, Reconciliación, Socioemocional, Antirracismo y Acción Climática / PRAE.
- **Códigos Laurillard:** `[ADQ]` Adquisición, `[INV]` Investigación, `[PRAC]` Práctica, `[PROD]` Producción, `[COL]` Colaboración, `[DISC]` Discusión.

## Comandos dentro del devcontainer
- Instalar dependencias (primera vez): `npm install` (o automático vía `postCreateCommand` del devcontainer)
- Verificar tipos: `npx tsc --noEmit`
- Verificar lint y complejidad: `npm run lint`
- Ejecutar pruebas unitarias: `npm test`
- Servidor de desarrollo (lo ejecuta el usuario): `npm run dev`
- Compilar frontend: `npm run build`
