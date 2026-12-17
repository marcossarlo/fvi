# Flujo de Trabajo para Migración de Programas Académicos

Este documento describe el procedimiento estandarizado para migrar programas académicos desde el sitio antiguo de Joomla a la nueva plataforma en Astro. Debe ser consultado por el asistente de IA antes de iniciar la migración de diplomados, maestrías o doctorados.

## Criterios Editoriales y Adaptación de Contenido

Durante el proceso de vuelco de información hacia los componentes `.astro`, la IA debe aplicar un criterio estricto de síntesis y adaptación basado en las siguientes reglas:

1. **No inventar información (Strict Fact-Grounding):** Absolutamente todo el contenido debe basarse en el texto original extraído. Si un dato no existe en la fuente original (ej. horas exactas, requisitos específicos), no se debe alucinar; simplemente se omite el widget o la métrica.
2. **Limpieza de Ruido:** Eliminar redundancias, textos repetitivos o frases de relleno ("filler text") típicos de webs antiguas. Mantener el mensaje directo y profesional.
3. **Adaptación al Diseño (Widgets):** AstroWind utiliza componentes basados en títulos cortos, subtítulos y listados concisos (ej. `Features2`, `Content`). El texto original debe desglosarse y estructurarse lógicamente para encajar en estas propiedades (`title`, `description`, `items`), en lugar de pegarse como grandes bloques de párrafos.
4. **Mejora de Redacción:** Corregir faltas ortográficas o gramaticales heredadas del sitio antiguo. Estandarizar el tono para que sea académico, persuasivo y formal.
5. **Consistencia:** Mantener la misma estructura de pestañas e id visual (iconos `tabler:`, colores) entre todos los programas de un mismo nivel (todas las maestrías deben verse idénticas en estructura al igual que los doctorados).

## Fases del Flujo de Trabajo

### 1. Extracción automatizada (Scraping)

Se utiliza un script de Python temporal (`extract.py`) para consumir la URL del programa original e identificar las pestañas (tabs) y acordeones.

- Se debe extraer usando `BeautifulSoup` buscando clases como `tab-pane` y `accordion-item`.
- El resultado se guarda en un archivo de texto limpio (ej. `temp_data.txt`).

### 2. Estructuración y Tipado (Generación de TypeScript)

El contenido curricular suele requerir transformación a arrays y objetos TypeScript.

- Se crea otro script temporal en Python (`fix_ts.py`) que usa expresiones regulares para leer `temp_data.txt` y generar el código TS.
- Se debe exportar un objeto que cumpla con la interfaz requerida (ej. `ProgramCurriculum`, `ResearchCurriculum`) hacia un archivo en `src/data/masters/` o `src/data/phd/`.

### 3. Mapeo del Profesorado

- Leer la sección de "Profesorado" extraída.
- Cruzar los nombres de los docentes con los IDs existentes en `src/data/faculty.ts`.
- Anotar los IDs (`'angel-guillemes'`, `'juan-silva'`, etc.) para inyectarlos iterativamente en el componente Astro.

### 4. Construcción de la Página Astro (`.astro`)

- Crear el componente en `src/pages/[categoria]/[nombre-del-programa].astro`.
- Utilizar el **Layout principal** (`Layout`) y los **Widgets** estándar de AstroWind:
  - `HeroPrograms`: Para el encabezado, título, imagen y _tagline_.
  - `StatsData`: Para los datos estadísticos generales.
  - `ProgramTOC`: Para la tabla de contenidos lateral.
  - `Content` y `Features2` / `Features`: Para las secciones de objetivos, beneficios, campos de acción, etc.
  - `HeroSection`, `ProgramCurriculum`, `ResearchCurriculum`: Para volcar la tabla de asignaturas del archivo TS.
  - `FacultyMember`: Iterando sobre los IDs cruzados en el Paso 3.
  - Snippets de matrícula (`Scholarship`, `Admission`, `Payments`, etc.).

### 5. Validación y Limpieza

- Ejecutar terminal: `npm run build`.
- Si existen errores (ej. un `tabler:icon` que no existe o un property undefined), solucionarlos mediante `sed` o reeditando el archivo.
- Una vez que la build es existosa (Exit Code 0), **eliminar** obligatoriamente los archivos `.py` y `.txt` temporales creados en los pasos 1 y 2.

## Notas importantes para la IA

- **Nunca hacer copy-paste manual a ciegas** para partes extensas como la malla curricular, siempre utilizar código para estructurarlo y evitar errores humanos.
- Mantener los estilos de color dictados en `copilot-instructions.md`.
- Cada página del programa debe contar con los metadatos (`title`, `description`, `keywords`).

## Creación de diplomados con plantilla compartida

Los diplomados usan una estructura distinta a las páginas individuales de maestrías y doctorados. No se debe copiar toda la página Astro del diplomado anterior. La plantilla común está en `src/components/diplomado/ProgramPage.astro`; los datos propios de cada programa viven en un archivo TypeScript independiente y tipado.

### Archivos y responsabilidades

- `src/types/diplomado.ts`: define `DiplomaProgramData`, el contrato requerido por cada diplomado, y `DiplomaCommonData`, los datos compartidos.
- `src/data/diplomado/<slug>.ts`: contiene el contenido y los valores específicos del diplomado.
- `src/data/diplomado/common.ts`: contiene lo que actualmente comparten todos los diplomados, como estadísticas de convocatoria y derechos de inscripción. Los cambios aquí afectan a todos.
- `src/data/diplomado/index.ts`: registra y exporta las fichas de los diplomados y crea la lista `diplomaPrograms` que usa el selector del formulario.
- `src/components/diplomado/ProgramPage.astro`: presenta el contenido usando la estructura y los componentes compartidos. Mantener aquí el diseño y la lógica de presentación; no copiarlo por programa.
- `src/pages/diplomado/<slug>.astro`: conecta la URL con su ficha y la plantilla. Debe ser delgada, siguiendo este patrón:

```astro
---
import DiplomaProgramPage from '~/components/diplomado/ProgramPage.astro';
import { nombreExportado } from '~/data/diplomado';
---

<DiplomaProgramPage program={nombreExportado} />
```

### Pasos para añadir un diplomado

1. **Verificar la fuente original.** Consultar la página oficial del diplomado y extraer su contenido real antes de redactar. Confirmar con especial cuidado nombre oficial, convocatoria, duración, créditos, fechas, cursos, docente, precios, descuentos, inscripción, pagos y enlaces. No inferir datos por similitud con otros programas.
2. **Clasificar el contenido.** Revisar `ProgramPage.astro` y distinguir entre:
   - Secciones comunes, identificadas con el comentario `(common)` o implementadas por componentes comunes. No duplicar su presentación ni volver a declarar datos que ya están en `common.ts`.
   - Contenido particular, como presentación, público objetivo, ventajas, docente, plan de estudios y proyecto final. Colocarlo en la ficha del nuevo diplomado.
   - Sección exclusiva, que solo aparece en ese diplomado. Añadir sus datos al tipo `DiplomaProgramData` (o a un tipo específico importado por este) y renderizarla condicionalmente en `ProgramPage.astro`. Si requiere una presentación independiente, crear un componente Astro reutilizable para esa sección; no clonar la página completa.
3. **Mapear el profesorado.** Buscar cada docente en `src/data/faculty.ts`. Usar sus IDs en `facultyIds` y `presentation.facultyId`; no volver a copiar su biografía ni crear datos de perfil duplicados. Si el docente no existe en el registro, confirmar la información y agregarlo siguiendo el patrón de ese archivo.
4. **Crear la ficha tipada.** Crear `src/data/diplomado/<slug>.ts` y exportar el objeto con tipo `DiplomaProgramData`. Usar como `name` el nombre oficial limpio. En `metadata.title`, incluir solo el título del programa, sin sufijos de marca como `| Fondo Verde`; Astro agrega automáticamente el sufijo configurado `— Fondo Verde Institute`. Usar etiquetas breves en las pestañas para que quepan en una línea; para `por-que-elegir`, usar `¿Por qué elegirnos?`. Completar hero, pestañas, presentación, ventajas, público, plan, cursos y trabajo final con los datos verificados. Usar rutas locales para imágenes existentes en `src/assets/images/`.
5. **Registrar el programa.** Importar y exportar la nueva ficha en `src/data/diplomado/index.ts`, y añadirla a `diplomaPrograms`. Esa lista alimenta el selector del formulario compartido.
6. **Crear la ruta.** Crear `src/pages/diplomado/<slug>.astro` con el patrón del ejemplo anterior, importando la ficha correcta. La plantilla ya presenta las secciones comunes y sus componentes; no mover la información particular de vuelta a esta página.
7. **Sincronizar la validación del formulario.** Añadir el valor exacto de `name` a `ACADEMIC_PROGRAMS['diploma']` en `backend/src/validation.php`. El formulario ya usa el tipo `diploma`; no inventar un `form_type` nuevo por cada programa. Verificar que la opción visible en el formulario coincide exactamente con el nombre que acepta el backend. Ejecutar `php backend/tests/validation-test.php`.
8. **Revisar contenido y enlaces.** Confirmar que todas las pestañas de `tabs` enlacen a IDs existentes, que los botones lleven a rutas válidas y que precios, identificadores de pago y datos bancarios correspondan al programa y a la fuente aprobada. No copiar IDs de pago de otro curso sin confirmación.
9. **Validar antes de entregar.** Ejecutar `npm run check:astro` y `npm run build`. Verificar que la ruta nueva se genera en `dist/diplomado/<slug>/`. Ejecutar Prettier para los archivos modificados y revisar `git diff --check`.

### Reglas para los datos compartidos

- Si cambia una fecha, modalidad, duración o crédito que sea común a todos, editar `src/data/diplomado/common.ts` una sola vez; no replicar el cambio en cada ficha.
- Los derechos de inscripción están centralizados en `common.ts` mientras sean iguales para todos. Si un diplomado tiene una excepción aprobada, modelarla de forma explícita y opcional en el tipo de datos, con un valor predeterminado común en la plantilla. No duplicar todo el bloque de precios.
- Si una sección común necesita mostrar un valor particular del programa, pasar ese valor tipado desde la ficha a la sección común, como se hace con los datos de `studyPlan`.
- No eliminar ni debilitar tipos para acomodar contenido incierto. Verificar el dato original o dejar fuera el campo/sección que no pueda confirmarse.

## Creación de certificados con plantilla compartida

Las certificaciones también usan una plantilla compartida, separada de la de los diplomados. Cada página debe seguir esta estructura:

- `src/types/certificado.ts`: define los contratos tipados de cada certificado y sus datos comunes.
- `src/data/certificado/<slug>.ts`: contiene el contenido particular verificado en la fuente oficial.
- `src/data/certificado/common.ts`: centraliza los requisitos, proceso, examen, reconocimiento, descuentos, tarifas, pagos e informes que comparten los certificados.
- `src/data/certificado/index.ts`: registra y exporta las fichas.
- `src/components/certificado/ProgramPage.astro`: presenta las secciones y los datos comunes sin duplicar la página.
- `src/pages/certificado/<slug>.astro`: conecta la ruta con la ficha mediante la plantilla compartida.

Antes de crear una ficha, consultar la fuente oficial y desplegar acordeones o slides para extraer sus contenidos. Mantener las categorías y requisitos específicos en la ficha del certificado; no inferir requisitos o condiciones ausentes. Si una imagen común aún no está disponible, conservar un placeholder explícito y reemplazable hasta recibir el recurso real. Validar las rutas de navegación, enlaces de pago y datos comunes en la fuente, y ejecutar `npm run check:astro`, `npm run build` y `git diff --check`.

Las solicitudes deben usar el prefijo `certificate` del formulario académico compartido. Añadir el nombre exacto de cada certificado a `ACADEMIC_PROGRAMS['certificate']` en `backend/src/validation.php` y mantener su etiqueta y asunto en `backend/src/email-template.php`; verificarlo con `php backend/tests/validation-test.php`.
