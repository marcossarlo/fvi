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

Durante las pruebas todos los formularios se entregan a `marcos.sarmiento@fondoverde.org`. El mensaje sigue saliendo desde `webmaster@fondoverde.org` y la dirección del visitante se usa como Reply-To.

## Preparación del backend

Desde la carpeta `backend/`, instala PHPMailer:

```bash
composer install --no-dev --optimize-autoloader
```

En el hosting, coloca `submit.php`, `src/`, `vendor/` y los archivos de Composer en una carpeta privada fuera de `public_html`. El endpoint busca `fvi-forms-private` al nivel de la cuenta cPanel, no dentro del directorio público. Para el subdominio de pruebas que indicaste:

```text
/home/uemaes/public_html/fvidev.fondoverdeinstitute.com/  # document root del subdominio
/home/uemaes/public_html/fvidev.fondoverdeinstitute.com/api/forms.php
/home/uemaes/fvi-forms-private/                          # PHP, vendor/ y configuración privada
```

La carpeta privada debe contener `submit.php`, `src/validation.php`, `src/email-template.php`, `vendor/autoload.php` y un archivo llamado exactamente `config.php`. Copia `config.example.php` a `config.php` y establece allí la contraseña SMTP del buzón `webmaster@fondoverde.org`. **El usuario SMTP y sus credenciales no cambian para esta prueba**; solo se modifican los destinatarios. **No subas `config.php` al repositorio ni lo pongas bajo el document root.** Restringe sus permisos de lectura según el modo PHP configurado por Webempresa.

El endpoint también comprueba que la carpeta privada no esté dentro de `public_html`. Si el document root cambia, configura `FVI_FORMS_PRIVATE_DIR` en PHP con la ruta absoluta a la carpeta privada.

## Despliegue del sitio

1. Ejecuta `npm run build` y publica el contenido de `dist/` en `/home/uemaes/public_html/fvidev.fondoverdeinstitute.com/`.
2. Crea `api/` en ese document root y copia `backend/public/forms.php` como `api/forms.php`.
3. Comprueba que la carpeta privada y `config.php` están fuera del document root y que Apache ejecuta PHP allí.
4. Envía un formulario de prueba de cada categoría y verifica el mensaje en la bandeja del destinatario y en correo no deseado.

Protege el subdominio de pruebas con **Directory Privacy** en cPanel para que no se indexe ni reciba visitas ajenas. El sitio tiene canonical y metadatos de producción, y `robots.txt` permite el rastreo; una carpeta protegida es preferible a confiar solo en robots.txt. Durante esta fase, todos los envíos llegarán a `marcos.sarmiento@fondoverde.org`; usa datos de prueba y evita envíos repetidos.

El envío SMTP utiliza `cp7200.webempresa.eu`, puerto `465`, SSL/TLS implícito y autenticación. No se debe cambiar a STARTTLS en ese puerto. Si el envío falla, la respuesta del formulario muestra un error y el detalle técnico queda en el `error_log` del hosting; no se muestra la contraseña ni el error SMTP al visitante. Si aparece un `error_log` dentro de `api/`, elimínalo después del diagnóstico y pide a Webempresa que los errores PHP se registren fuera del document root.

La suscripción al boletín del pie de página no forma parte de esta fase; se conectará a Brevo posteriormente.
