# AGENTS.md

Sitio estático de **Fondo Verde Institute** (Astro 5 + Tailwind CSS, derivado de AstroWind) con endpoint PHP separado para formularios. Contenido y convenciones están en español.

## Comandos

```bash
pnpm dev                # servidor local en localhost:4321
pnpm build              # genera ./dist (validación obligatoria al migrar páginas)
pnpm preview
pnpm check              # check:astro -> check:eslint -> check:prettier
pnpm check:astro        # astro check (typecheck de .astro/TS)
pnpm check:eslint
pnpm check:prettier
pnpm fix                # fix:eslint -> fix:prettier
php backend/tests/validation-test.php   # test del endpoint PHP de formularios
```

- No hay tests unitarios del frontend; `pnpm build` y `pnpm check:astro` son la verificación real.
- El gestor del repo es **pnpm** (`pnpm-lock.yaml`, `.npmrc`, `pnpm-workspace.yaml`); no mezclar con `npm install` ni cambiar de gestor sin revisar también el CI (que aún usa `npm ci`).
- Los scripts compuestos `check` y `fix` de `package.json` llaman internamente a `npm run ...`; usan los subcomandos individuales si el entorno no tiene `npm`.
- Tras cambios en formularios/programas: actualizar `backend/src/validation.php`, ejecutar el test PHP y `git diff --check`.

## Estructura y patrones que importan

- `alias ~` apunta a `src/` (`astro.config.ts` y `tsconfig.json`). Config del sitio en `src/config.yaml`; menús en `src/navigation.ts`; redirects en `astro.config.ts`.
- `output: 'static'`. `dist/` y `.astro/` son generados (ignorados por git); no editarlos a mano.
- **Diplomados y certificados tienen plantillas compartidas separadas por categoría; no clonar páginas entre programas ni mezclar las plantillas de ambas categorías:**
  - Diplomado: contrato en `src/types/diplomado.ts`, datos en `src/data/diplomado/<slug>.ts`, comunes en `src/data/diplomado/common.ts`, registro en `src/data/diplomado/index.ts`, plantilla propia en `src/components/diplomado/ProgramPage.astro` y página delgada en `src/pages/diplomado/<slug>.astro`. Registrar el `name` oficial exacto en `diplomaPrograms` y en `ACADEMIC_PROGRAMS['diploma']` de `backend/src/validation.php`.
  - Certificado: plantilla separada de la de diplomados, con su propio contrato en `src/types/certificado.ts`, datos en `src/data/certificado/`, componente en `src/components/certificado/ProgramPage.astro`, registro en `src/data/certificado/index.ts` y página delgada en `src/pages/certificado/<slug>.astro`. El slug no lleva prefijo `certificado-`.
- Maestrías, doctorados y postdoctorados siguen páginas `.astro` individuales con datos TS por nivel en `src/data/{maestria,phd}/` (y afuera para postdoctorado). El profesorado se referencia por IDs de `src/data/faculty.ts`; no duplicar biografías.
- `docs/MIGRACION_PROGRAMAS.md` tiene el flujo detallado y reglas editoriales (extraer de la web original, no inventar datos, adaptar a widgets, borrar scripts temporales). `docs/formularios-cpanel.md` documenta despliegue y configuración de formularios.

## Formularios y despliegue (diferencia clave)

- El sitio Astro es estático, pero los formularios dependen de `backend/`: PHP independiente que corre en Apache/cPanel, no en Netlify/Nginx. `backend/public/forms.php` se publica como `/api/forms.php` en el document root y el resto (`submit.php`, `src/`, `vendor/`) vive en una carpeta privada fuera de `public_html` (`fvi-forms-private`).
- El backend valida contra listas blancas (`RECIPIENTS`, `ACADEMIC_PROGRAMS`, etc.) y protege con Cloudflare Turnstile. `PUBLIC_TURNSTILE_SITE_KEY` se compila desde `.env` (público); el secret key y la contraseña SMTP van solo en `backend/config.php` en el servidor (ignorado por git). No commitear `.env` ni `backend/config.php`.
- Los destinatarios se deciden en el servidor; no aceptar `recipient` desde el navegador.
- Para publicar: subir el **contenido** de `dist/` directamente al document root (no crear subcarpeta `dist/`), más el endpoint y backend privado según `docs/formularios-cpanel.md`.

## Convenciones de contenido y estilo

- Todo el contenido visible en español; `title` de metadata sin sufijo de marca (el template agrega `— Fondo Verde Institute`).
- Imágenes locales en `src/assets/images/` (preferir `.webp`) y referenciar con `~/assets/images/`. Iconos solo de `tabler:` (y las excepciones listadas en `astro.config.ts`).
- En `src/components/CustomStyles.astro` usar siempre `rgb(...)` completo (nunca números sueltos); de lo contrario el renderizado falla.
- Evitar afirmaciones no verificadas: precios, fechas, créditos y nombres oficiales deben salir de la fuente original o del dato aprobado.

## Referencias existentes

- `.github/copilot-instructions.md` tiene reglas de marca/estilo, pero su checklist de páginas está desactualizado; confiar en el código y en los docs anteriores.
- `.agents/skills/` contiene skills instaladas del proyecto; no son código de la app.
