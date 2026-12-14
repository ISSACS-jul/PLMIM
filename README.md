# PLMIM — Jardín Orbital de Planeación

Aplicación de escritorio y web de la **Suite MIM** para diseñar planeaciones didácticas en la educación básica secundaria y media en Colombia (grados 6° a 11°), reemplazando las tablas lineales rígidas por un **jardín orbital concéntrico** de estética botánica y colores pastel.

---

## Fundamentos pedagógicos y normativos

- **Modelo Radial / Orbital (Peter John):** Permite navegar libremente entre el propósito, la evaluación y las actividades manteniendo la coherencia con el reto central.
- **Diseño Inverso (Wiggins y McTighe):** El **Anillo 1 (Raíces)** ancla referentes curriculares (**EBC, DBA, Matriz ICFES**), evaluación (**SIEE — Decreto 1290 de 2009**) e inclusión (**DUA / PIAR — Decreto 1421 de 2017**) antes de distribuir los minutos de clase.
- **Enseñanza para la Comprensión — EpC:** La **Semilla · Sol Central** parte de un fenómeno o reto detonante y una meta de comprensión observable, además de la conexión **CRESE / PRAE**.
- **6 Tipos de Aprendizaje (Diana Laurillard):** El **Anillo 2 (Floración)** organiza hasta 6 momentos (`[ADQ]`, `[INV]`, `[PRAC]`, `[PROD]`, `[COL]`, `[DISC]`) vigilando que la exposición magistral (`[ADQ]`) no supere el **30%** del tiempo.
- **Contingencia en vivo:** El **Anillo 3 (Resiliencia)** deja listos un Plan B conceptual (andamiaje) y un Plan B logístico (sin TIC).

---

## Funcionalidades principales

- **Biblioteca de planeaciones:** Pantalla principal con todas tus planeaciones guardadas localmente, búsqueda, duplicación, eliminación y ejemplos precargados (Física 10° y Matemáticas 9°).
- **Jardín orbital interactivo:** Animación fluida en SVG con desaceleración suave al pasar el cursor, pausa, control de ritmo e inspector contextual lateral.
- **Termómetros en tiempo real:** Reloj de minutos + protección de los últimos 15 min de cierre, medidor interactivo de aprendizaje activo vs. `[ADQ]` e índice de coherencia (0–5).
- **Compilador Formato MEN:** Vista oficial lista para copiar en texto plano, imprimir / guardar como PDF y gráfico de distribución con ECharts.
- **Opciones del sistema:** Panel lateral flotante con **4 temas pastel** (*Guayacán Nocturno*, *Bosque Pastel*, *Lavanda al Alba* y *Salvia y Bruma*), escala de interfaz (`90%–120%`) e importación/exportación en **JSON**.

---

## Stack tecnológico

- **Frontend:** React 18, TypeScript estricto, Tailwind CSS, ECharts, Lucide Icons, Vite.
- **Escritorio:** Tauri v2 (Rust).
- **Calidad y pruebas:** ESLint (reglas estrictas de complejidad y tamaño), Vitest.

---

## Desarrollo local

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo (web)
npm run dev

# Verificaciones
npx tsc --noEmit
npm run lint
npm test
```

---

## Compilación automática (GitHub Actions)

El workflow [`.github/workflows/compilar-plmim.yml`](.github/workflows/compilar-plmim.yml) verifica tipos, lint y pruebas, y compila binarios portátiles al ejecutarse manualmente (`workflow_dispatch`) o al publicar un tag `v*`:

- **Windows portátil:** `PLMIM.exe`
- **Linux AppImage:** `PLMIM.AppImage`

---

## Documentación interna

- [`docs/01-COMO-FUNCIONA-LA-APP.md`](docs/01-COMO-FUNCIONA-LA-APP.md)
- [`docs/02-MAPA-DE-ARCHIVOS.md`](docs/02-MAPA-DE-ARCHIVOS.md)
- [`docs/03-FLUJO-DE-DATOS.md`](docs/03-FLUJO-DE-DATOS.md)
- [`docs/04-DICCIONARIO-Y-COMANDOS.md`](docs/04-DICCIONARIO-Y-COMANDOS.md)

---

## Licencia

Distribuido bajo la licencia [MIT](LICENSE).
