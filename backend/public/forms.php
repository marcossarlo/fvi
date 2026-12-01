<?php

declare(strict_types=1);

function respondUnavailable(): never
{
    http_response_code(503);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode([
        'ok' => false,
        'message' => 'El servicio de formularios no está disponible.',
    ]);
    exit;
}

$documentRoot = realpath((string) ($_SERVER['DOCUMENT_ROOT'] ?? ''));
$privateDirectory = getenv('FVI_FORMS_PRIVATE_DIR');

if ($privateDirectory === false || $privateDirectory === '') {
    if ($documentRoot === false) {
        respondUnavailable();
    }

    $privateDirectory = dirname($documentRoot) . '/fvi-forms-private';
}

$privateDirectory = realpath($privateDirectory);
if ($privateDirectory === false) {
    respondUnavailable();
}

if ($documentRoot !== false) {
    $documentRoot = rtrim($documentRoot, DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR;
    if (str_starts_with($privateDirectory . DIRECTORY_SEPARATOR, $documentRoot)) {
        respondUnavailable();
    }
}

$handler = $privateDirectory . '/submit.php';
if (!is_file($handler)) {
    respondUnavailable();
}

require $handler;
