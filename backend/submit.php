<?php

declare(strict_types=1);

use FondoVerde\Forms;
use PHPMailer\PHPMailer\PHPMailer;

function respond(int $status, array $payload): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

require __DIR__ . '/src/validation.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'message' => 'Este formulario solo admite envíos POST.']);
}

if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 16000) {
    respond(413, ['ok' => false, 'message' => 'El formulario supera el tamaño permitido.']);
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$requestHost = strtolower((string) parse_url('https://' . ($_SERVER['HTTP_HOST'] ?? ''), PHP_URL_HOST));
$originHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
if ($originHost !== '' && ($requestHost === '' || !hash_equals($requestHost, $originHost))) {
    respond(403, ['ok' => false, 'message' => 'No se pudo validar el origen del formulario.']);
}

$honeypot = $_POST['website'] ?? '';
if (!is_string($honeypot) || trim($honeypot) !== '') {
    respond(422, ['ok' => false, 'message' => 'No se pudo procesar el formulario.']);
}

try {
    $submission = Forms\validateSubmission($_POST);
} catch (InvalidArgumentException $exception) {
    respond(422, ['ok' => false, 'message' => $exception->getMessage()]);
}

    $autoloadPath = __DIR__ . '/vendor/autoload.php';
    if (!is_file($autoloadPath)) {
        error_log('FVI forms: PHPMailer dependencies are missing.');
        respond(503, ['ok' => false, 'message' => 'El servicio de formularios no está configurado.']);
    }
    require $autoloadPath;

$configPath = __DIR__ . '/config.php';
    if (!is_file($configPath) || !is_readable($configPath)) {
    error_log('FVI forms: SMTP configuration file is missing.');
    respond(503, ['ok' => false, 'message' => 'El servicio de formularios no está configurado.']);
}

    try {
        $config = require $configPath;
    } catch (\Throwable $exception) {
        error_log('FVI forms: SMTP configuration could not be loaded.');
        respond(503, ['ok' => false, 'message' => 'El servicio de formularios no está configurado.']);
    }

$requiredConfig = ['smtp_host', 'smtp_port', 'smtp_username', 'smtp_password'];
foreach ($requiredConfig as $key) {
    if (!is_array($config) || !isset($config[$key]) || $config[$key] === '') {
        error_log('FVI forms: SMTP configuration is incomplete.');
        respond(503, ['ok' => false, 'message' => 'El servicio de formularios no está configurado.']);
    }
}

if (
    !is_string($config['smtp_host']) ||
    !is_numeric($config['smtp_port']) ||
    (int) $config['smtp_port'] !== 465 ||
    !is_string($config['smtp_username']) ||
    !is_string($config['smtp_password']) ||
    strtolower($config['smtp_username']) !== 'webmaster@fondoverde.org'
) {
    error_log('FVI forms: SMTP configuration values are invalid.');
    respond(503, ['ok' => false, 'message' => 'El servicio de formularios no está configurado.']);
}

$bodyLines = [
    'Formulario: ' . $submission['form_label'],
    'Nombre: ' . $submission['name'],
    'Correo electrónico: ' . $submission['email'],
];

if ($submission['country'] !== '') {
    $bodyLines[] = 'País: ' . $submission['country'];
}
if ($submission['phone'] !== '') {
    $bodyLines[] = 'Teléfono: ' . $submission['phone_country_code'] . ' ' . $submission['phone'];
}
if (!empty($submission['program'])) {
    $bodyLines[] = 'Programa: ' . $submission['program'];
    $bodyLines[] = 'Motivo: ' . $submission['objective'];
}
if (!empty($submission['area'])) {
    $bodyLines[] = 'Área de consulta: ' . $submission['area'];
}
$bodyLines[] = 'Aceptó la política de privacidad: Sí';
$bodyLines[] = '';
$bodyLines[] = 'Mensaje:';
$bodyLines[] = $submission['message'] !== '' ? $submission['message'] : '(Sin mensaje adicional)';

$subjectByType = [
    'contact' => 'Nueva consulta desde el sitio web',
    'master' => 'Nueva solicitud de información sobre maestría',
    'phd' => 'Nueva solicitud de información sobre doctorado',
    'postdoc' => 'Nueva solicitud de información sobre posdoctorado',
];

try {
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = $config['smtp_host'];
    $mail->SMTPAuth = true;
    $mail->Username = $config['smtp_username'];
    $mail->Password = $config['smtp_password'];
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    $mail->Port = (int) $config['smtp_port'];
    $mail->Timeout = 15;
    $mail->CharSet = PHPMailer::CHARSET_UTF8;
    $mail->setFrom($config['smtp_username'], 'Fondo Verde Institute');
    $mail->addAddress($submission['recipient']);
    $mail->addReplyTo($submission['email'], $submission['name']);
    $mail->Subject = $subjectByType[$submission['form_type']];
    $mail->Body = implode("\n", $bodyLines);
    $mail->send();
} catch (\Throwable $exception) {
    error_log('FVI forms: SMTP delivery failed: ' . $exception->getMessage());
    respond(502, ['ok' => false, 'message' => 'No se pudo enviar tu consulta. Inténtalo de nuevo más tarde.']);
}

respond(200, ['ok' => true, 'message' => 'Tu consulta se envió correctamente.']);
