<?php

declare(strict_types=1);

use FondoVerde\Forms;
use PHPMailer\PHPMailer\PHPMailer;

function respond(int $status, array $payload)
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

require __DIR__ . '/src/validation.php';
require __DIR__ . '/src/email-template.php';
require __DIR__ . '/src/turnstile.php';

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

$requiredConfig = [
    'smtp_host',
    'smtp_port',
    'smtp_username',
    'smtp_password',
    'turnstile_secret_key',
    'turnstile_hostname',
];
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
    !is_string($config['turnstile_secret_key']) ||
    !is_string($config['turnstile_hostname']) ||
    strtolower($config['smtp_username']) !== 'webmaster@fondoverde.org'
) {
    error_log('FVI forms: SMTP configuration values are invalid.');
    respond(503, ['ok' => false, 'message' => 'El servicio de formularios no está configurado.']);
}

$turnstileToken = $_POST['cf-turnstile-response'] ?? '';
if (!is_string($turnstileToken) || $turnstileToken === '') {
    respond(422, ['ok' => false, 'message' => 'Completa la verificación de seguridad para enviar el formulario.']);
}

try {
    $turnstileVerified = Forms\verifyTurnstile(
        $turnstileToken,
        $config['turnstile_secret_key'],
        $config['turnstile_hostname'],
        $submission['form_type']
    );
} catch (\Throwable $exception) {
    error_log('FVI forms: Turnstile verification failed: ' . $exception->getMessage());
    respond(503, ['ok' => false, 'message' => 'No se pudo validar la verificación de seguridad. Inténtalo de nuevo.']);
}

if (!$turnstileVerified) {
    respond(422, ['ok' => false, 'message' => 'La verificación de seguridad venció o no es válida. Complétala de nuevo.']);
}

$emailContent = Forms\buildEmailContent($submission);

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
    $mail->addBCC(Forms\MONITORING_BCC);
    $mail->addReplyTo($submission['email'], $submission['name']);
    $mail->isHTML(true);
    $mail->Subject = $emailContent['subject'];
    $mail->Body = $emailContent['html'];
    $mail->AltBody = $emailContent['text'];
    $mail->send();
} catch (\Throwable $exception) {
    error_log('FVI forms: SMTP delivery failed: ' . $exception->getMessage());
    respond(502, ['ok' => false, 'message' => 'No se pudo enviar tu consulta. Inténtalo de nuevo más tarde.']);
}

$successMessages = [
    'contact' => '¡Mensaje enviado! El equipo de Fondo Verde Institute recibió tu consulta y te responderá a la brevedad en el correo que indicaste. Revisa también la carpeta de correo no deseado.',
    'master' => '¡Solicitud enviada! El equipo de admisiones de Fondo Verde Institute recibió tu mensaje y te responderá a la brevedad en el correo que indicaste. Revisa también la carpeta de correo no deseado.',
    'phd' => '¡Solicitud enviada! El equipo de admisiones de Fondo Verde Institute recibió tu mensaje y te responderá a la brevedad en el correo que indicaste. Revisa también la carpeta de correo no deseado.',
    'postdoc' => '¡Solicitud enviada! El equipo de admisiones de Fondo Verde Institute recibió tu mensaje y te responderá a la brevedad en el correo que indicaste. Revisa también la carpeta de correo no deseado.',
    'diploma' => '¡Solicitud enviada! El equipo de admisiones de Fondo Verde Institute recibió tu mensaje y te responderá a la brevedad en el correo que indicaste. Revisa también la carpeta de correo no deseado.',
];

respond(200, ['ok' => true, 'message' => $successMessages[$submission['form_type']]]);
