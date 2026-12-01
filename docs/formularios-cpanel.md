# Formularios por correo en Webempresa cPanel

Los formularios usan un endpoint PHP independiente de Astro. El sitio Astro se genera como contenido estático; por eso el endpoint PHP debe ejecutarse en Apache/cPanel y no en un despliegue estático de Netlify o Nginx.

## Destinatarios

El endpoint elige el destinatario en el servidor; nunca acepta una dirección de correo de destino enviada por el navegador.

| Formulario                                                   | Destinatario                 |
| ------------------------------------------------------------ | ---------------------------- |
| Contacto general (`/contacto` y el formulario de `/contact`) | `cooperacion@fondoverde.org` |
| Maestrías                                                    | `maestrias@fondoverde.org`   |
| Doctorados                                                   | `doctorados@fondoverde.org`  |
| Posdoctorados                                                | `postdoc@fondoverde.org`     |

Los mensajes salen desde `webmaster@fondoverde.org`; la dirección del visitante se usa como Reply-To.

## Preparación del backend

Desde la carpeta `backend/`, instala PHPMailer:

```bash
composer install --no-dev --optimize-autoloader
```

En el hosting, coloca `submit.php`, `src/`, `vendor/` y los archivos de Composer en una carpeta privada que esté fuera del document root. Por defecto, el endpoint busca `fvi-forms-private` junto al document root; por ejemplo:

```text
/home/USUARIO/public_html/             # sitio Astro
/home/USUARIO/public_html/api/forms.php
/home/USUARIO/fvi-forms-private/       # PHP, vendor/ y configuración privada
```

La carpeta privada debe contener `submit.php`, `src/`, `vendor/` y `config.php`. Copia `config.example.php` a `config.php` y establece allí la contraseña SMTP del buzón `webmaster@fondoverde.org`. **No subas `config.php` al repositorio ni lo pongas bajo el document root.** Restringe sus permisos de lectura según el modo PHP configurado por Webempresa.

Si tu document root no tiene esa estructura, configura `FVI_FORMS_PRIVATE_DIR` en PHP con la ruta absoluta a la carpeta privada.

## Despliegue del sitio

1. Ejecuta `npm run build` y publica el contenido de `dist/` en el document root del dominio de Webempresa.
2. Crea `api/` en ese document root y copia `backend/public/forms.php` como `api/forms.php`.
3. Comprueba que la carpeta privada y `config.php` están fuera del document root y que Apache ejecuta PHP allí.
4. Envía un formulario de prueba de cada categoría y verifica el mensaje en la bandeja del destinatario y en correo no deseado.

El envío SMTP utiliza `cp7200.webempresa.eu`, puerto `465`, SSL/TLS implícito y autenticación. No se debe cambiar a STARTTLS en ese puerto. Si el envío falla, la respuesta del formulario muestra un error y el detalle técnico queda en el `error_log` del hosting; no se muestra la contraseña ni el error SMTP al visitante.

La suscripción al boletín del pie de página no forma parte de esta fase; se conectará a Brevo posteriormente.
