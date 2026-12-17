<?php

declare(strict_types=1);

namespace FondoVerde\Forms;

const MONITORING_BCC = 'webmaster@fondoverde.org';

function escapeEmailHtml(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function buildEmailContent(array $submission): array
{
    $subjects = [
        'contact' => '[Fondo Verde Institute] Consulta general desde el formulario web',
        'master' => 'Nueva solicitud de información sobre maestría',
        'phd' => 'Nueva solicitud de información sobre doctorado',
        'postdoc' => 'Nueva solicitud de información sobre posdoctorado',
        'diploma' => 'Nueva solicitud de información sobre diplomado',
        'certificate' => 'Nueva solicitud de información sobre certificación',
    ];
    $headings = [
        'contact' => 'Nueva consulta de contacto',
        'master' => 'Nueva solicitud de información sobre maestría',
        'phd' => 'Nueva solicitud de información sobre doctorado',
        'postdoc' => 'Nueva solicitud de información sobre posdoctorado',
        'diploma' => 'Nueva solicitud de información sobre diplomado',
        'certificate' => 'Nueva solicitud de información sobre certificación',
    ];

    $rows = [
        'Tipo de formulario' => $submission['form_label'],
        'Nombre' => $submission['name'],
        'Correo electrónico' => $submission['email'],
    ];

    if ($submission['country'] !== '') {
        $rows['País'] = $submission['country'];
    }
    if ($submission['phone'] !== '') {
        $rows['Teléfono'] = $submission['phone_country_code'] . ' ' . $submission['phone'];
    }
    if (!empty($submission['program'])) {
        $rows['Programa'] = $submission['program'];
        $rows['Motivo de consulta'] = $submission['objective'];
    }
    if (!empty($submission['area'])) {
        $rows['Área de consulta'] = $submission['area'];
    }

    $plainTextLines = [
        'FONDO VERDE INSTITUTE',
        'Consulta recibida desde fondoverdeinstitute.com',
        '',
    ];

    $htmlRows = '';
    foreach ($rows as $label => $value) {
        $plainTextLines[] = $label . ': ' . $value;
        $htmlRows .= '<tr>'
            . '<th align="left" style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#475569;font-size:14px;font-weight:600;">'
            . escapeEmailHtml($label)
            . '</th>'
            . '<td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#0f172a;font-size:14px;">'
            . escapeEmailHtml($value)
            . '</td>'
            . '</tr>';
    }

    $message = $submission['message'] !== '' ? $submission['message'] : '(Sin mensaje adicional)';
    $plainTextLines[] = '';
    $plainTextLines[] = 'Mensaje:';
    $plainTextLines[] = $message;
    $plainTextLines[] = '';
    $plainTextLines[] = 'Este correo fue generado por el formulario web de Fondo Verde Institute.';

    $htmlMessage = nl2br(escapeEmailHtml($message), false);
    $html = '<!doctype html>'
        . '<html lang="es"><head><meta charset="UTF-8"></head>'
        . '<body style="margin:0;padding:24px;background-color:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">'
        . '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">'
        . '<tr><td style="padding:24px 28px;background-color:#0f766e;color:#ffffff;">'
        . '<p style="margin:0 0 8px;font-size:12px;font-weight:bold;letter-spacing:1.5px;">FONDO VERDE INSTITUTE</p>'
        . '<h1 style="margin:0;font-size:23px;line-height:1.35;">' . escapeEmailHtml($headings[$submission['form_type']]) . '</h1>'
        . '<p style="margin:8px 0 0;color:#d1fae5;font-size:14px;">Formulario web · fondoverdeinstitute.com</p>'
        . '</td></tr>'
        . '<tr><td style="padding:24px 28px;">'
        . '<h2 style="margin:0 0 12px;font-size:17px;color:#0f172a;">Datos de contacto</h2>'
        . '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">'
        . $htmlRows
        . '</table>'
        . '<h2 style="margin:24px 0 10px;font-size:17px;color:#0f172a;">Mensaje</h2>'
        . '<div style="padding:16px;border:1px solid #e2e8f0;border-radius:8px;background-color:#f8fafc;color:#334155;font-size:14px;line-height:1.65;">'
        . $htmlMessage
        . '</div>'
        . '<p style="margin:20px 0 0;color:#64748b;font-size:12px;">La persona aceptó la política de privacidad para el tratamiento de sus datos.</p>'
        . '</td></tr>'
        . '<tr><td style="padding:16px 28px;border-top:1px solid #e2e8f0;color:#64748b;font-size:12px;">'
        . 'Correo generado automáticamente desde el sitio web de Fondo Verde Institute.'
        . '</td></tr></table>'
        . '</body></html>';

    return [
        'subject' => $subjects[$submission['form_type']],
        'html' => $html,
        'text' => implode("\n", $plainTextLines),
    ];
}
