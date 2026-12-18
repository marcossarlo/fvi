# Formularios por correo en Webempresa cPanel

Los formularios usan un endpoint PHP independiente de Astro. El sitio Astro se genera como contenido estático; por eso el endpoint PHP debe ejecutarse en Apache/cPanel y no en un despliegue estático de Netlify o Nginx.

## Destinatarios

El endpoint elige el destinatario en el servidor; nunca acepta una dirección de correo de destino enviada por el navegador.

| Formulario                                                   | Destinatario                      |
| ------------------------------------------------------------ | --------------------------------- |
| Contacto general (`/contacto` y el formulario de `/contact`) | `marcos.sarmiento@fondoverde.org` |
| Maestrías                                                    | `marcos.sarmiento@fondoverde.org` |
| Doctorados                                                   | `marcos.sarmiento@fondoverde.org` |
| Posdoctorados                                                | `marcos.sarmiento@fondoverde.org` |
| Diplomados                                                   | `marcos.sarmiento@fondoverde.org` |
| Certificados                                                 | `marcos.sarmiento@fondoverde.org` |

Durante las pruebas todos los formularios se entregan a `marcos.sarmiento@fondoverde.org`, con copia oculta fija a `webmaster@fondoverde.org`. El mensaje sigue saliendo desde `webmaster@fondoverde.org` y la dirección del visitante se usa como Reply-To.

## Preparación del backend

Desde la carpeta `backend/`, instala PHPMailer:

```bash
composer install --no-dev --optimize-autoloader
```

## Protección anti-bots con Cloudflare Turnstile

1. En Cloudflare, crea un widget Turnstile que permita el hostname donde se publicará el sitio. Para pruebas, permite `fvidev.fondoverdeinstitute.com`; para producción, `fondoverdeinstitute.com`. Guarda el **site key** (público) y el **secret key** (privado).
2. Copia `.env.example` a `.env` en la raíz del proyecto y asigna el site key a `PUBLIC_TURNSTILE_SITE_KEY`. Esta variable se incorpora al HTML compilado y no es una credencial secreta.
3. En `/home/uemaes/fvi-forms-private/config.php`, añade `turnstile_secret_key` con el secret key y `turnstile_hostname` con el hostname exacto donde se probará el formulario: `fvidev.fondoverdeinstitute.com` en pruebas o el dominio definitivo de producción. Si se publica también con `www`, `turnstile_hostname` puede ser una lista con ambos hostnames permitidos. No pongas la clave secreta en el repositorio, archivos públicos, ni en el chat.
4. Antes de compilar y publicar, verifica que el site key de `.env` corresponde al secret key del servidor y al hostname autorizado. El endpoint rechaza envíos si falta el token o si Cloudflare no confirma el éxito, hostname y acción del formulario. Los tokens son de un solo uso y caducan; ante fallo, el visitante debe volver a completar el desafío.

El backend necesita cURL habilitado y acceso HTTPS saliente a `challenges.cloudflare.com`; cURL ya se probó en el hosting. El botón permanece deshabilitado hasta que Turnstile genere un token.

En el hosting, coloca `submit.php`, `src/`, `vendor/` y los archivos de Composer en una carpeta privada fuera de `public_html`. El endpoint busca `fvi-forms-private` al nivel de la cuenta cPanel, no dentro del directorio público. Para el subdominio de pruebas que indicaste:

```text
/home/uemaes/public_html/fvidev.fondoverdeinstitute.com/  # document root del subdominio
/home/uemaes/public_html/fvidev.fondoverdeinstitute.com/api/forms.php
/home/uemaes/fvi-forms-private/                          # PHP, vendor/ y configuración privada
```

La carpeta privada debe contener `submit.php`, `src/validation.php`, `src/email-template.php`, `src/turnstile.php`, `vendor/autoload.php` y un archivo llamado exactamente `config.php`. Copia `config.example.php` a `config.php` y establece allí la contraseña SMTP del buzón `webmaster@fondoverde.org`, además del secret key y hostname de Turnstile. **El usuario SMTP y sus credenciales no cambian para esta prueba**; solo se modifican los destinatarios. **No subas `config.php` al repositorio ni lo pongas bajo el document root.** Restringe sus permisos de lectura según el modo PHP configurado por Webempresa.

El endpoint también comprueba que la carpeta privada no esté dentro de `public_html`. Si el document root cambia, configura `FVI_FORMS_PRIVATE_DIR` en PHP con la ruta absoluta a la carpeta privada.

## Archivos que se deben subir

Para publicar en el subdominio de pruebas, compila el sitio y sube:

1. **Sitio web:** todo el contenido de `dist/` directamente a `/home/uemaes/public_html/fvidev.fondoverdeinstitute.com/` (no crees una subcarpeta `dist` dentro del document root).
2. **Endpoint público:** `backend/public/forms.php` a `/home/uemaes/public_html/fvidev.fondoverdeinstitute.com/api/forms.php`.
3. **Backend privado:** `backend/submit.php`, `backend/src/validation.php`, `backend/src/email-template.php` y `backend/src/turnstile.php` a `/home/uemaes/fvi-forms-private/`, conservando la carpeta `src/`.
4. **Dependencias PHP:** toda la carpeta `backend/vendor/` a `/home/uemaes/fvi-forms-private/vendor/`. Debe existir `vendor/autoload.php`.

`/home/uemaes/fvi-forms-private/config.php` ya contiene la configuración privada: consérvala y **no la sobrescribas** al subir archivos. Tampoco subas `.env`, `.env.example` ni `backend/config.example.php`. No es necesario subir `src/` de Astro, `node_modules/`, los tests ni `composer.json`/`composer.lock` para ejecutar el endpoint.

El hostname configurado en `config.php` debe coincidir con el dominio visitado: `fvidev.fondoverdeinstitute.com` para esta prueba o el dominio definitivo de producción. Si publicas también con `www`, ese hostname debe estar autorizado en el widget y en `turnstile_hostname` (cadena o lista) del endpoint.

## Despliegue del sitio

1. Define `SITE_URL` en `.env` o en el entorno de build con el dominio del entorno (`https://fvidev.fondoverdeinstitute.com` en pruebas; el dominio definitivo en producción). Para bloquear la indexación de un entorno de pruebas usa también `SITE_NOINDEX=true`. El canonical, el sitemap y Open Graph se generan a partir de `SITE_URL`.
2. Ejecuta `pnpm build` y publica todo el contenido de `dist/` —incluido el archivo oculto `.htaccess`— en el document root del subdominio (`/home/uemaes/public_html/fvidev.fondoverdeinstitute.com/`).
3. Crea `api/` en ese document root y copia `backend/public/forms.php` como `api/forms.php`.
4. Comprueba que la carpeta privada y `config.php` están fuera del document root y que Apache ejecuta PHP allí.
5. Envía un formulario de prueba de cada categoría y verifica el mensaje en la bandeja del destinatario y en correo no deseado. El mensaje debe llegar tanto a `marcos.sarmiento@fondoverde.org` como a `webmaster@fondoverde.org` en CCO.

El `.htaccess` publicado añade cabeceras de seguridad (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, HSTS y CSP), redirección a HTTPS, caché de estáticos y desactiva el listado de directorios. Verifica tras publicar que no bloquea Turnstile, PayPal, imágenes remotas del blog ni los videos embebidos; si un proveedor externo cambia de dominio, ajusta la CSP en `public/.htaccess`.

Protege además el subdominio de pruebas con **Directory Privacy** en cPanel para que no reciba visitas ajenas. Con `SITE_NOINDEX=true` las páginas incluyen `noindex`, pero una carpeta protegida sigue siendo preferible durante el desarrollo. Durante esta fase, todos los envíos llegarán a `marcos.sarmiento@fondoverde.org`; usa datos de prueba y evita envíos repetidos.

El envío SMTP utiliza `cp7200.webempresa.eu`, puerto `465`, SSL/TLS implícito y autenticación. El backend admite también el puerto `587` con STARTTLS, pero no se debe cambiar la configuración actual de `465` a STARTTLS en ese mismo puerto. Si el envío falla, la respuesta del formulario muestra un error y el detalle técnico queda en el `error_log` del hosting; no se muestra la contraseña ni el error SMTP al visitante. Si aparece un `error_log` dentro de `api/`, elimínalo después del diagnóstico y pide a Webempresa que los errores PHP se registren fuera del document root.

La política de privacidad actual del repositorio es una plantilla de demostración. Antes de producción, debe sustituirse por el aviso aprobado por Fondo Verde y explicar que Cloudflare procesa la verificación anti-bots y los datos técnicos necesarios para ese fin. La suscripción al boletín del pie de página no forma parte de esta fase; se conectará a Brevo posteriormente.
