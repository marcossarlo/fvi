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

function findPublicHtmlDirectory(string $documentRoot): ?string
{
    $directory = rtrim($documentRoot, DIRECTORY_SEPARATOR);

    while ($directory !== dirname($directory)) {
        if (basename($directory) === 'public_html') {
            return $directory;
        }

        $directory = dirname($directory);
    }

    return null;
}

function pathIsInside(string $path, string $directory): bool
{
    $directory = rtrim($directory, DIRECTORY_SEPARATOR);

    return $path === $directory || str_starts_with($path, $directory . DIRECTORY_SEPARATOR);
}

$documentRoot = realpath((string) ($_SERVER['DOCUMENT_ROOT'] ?? ''));
$publicHtmlDirectory = $documentRoot === false ? null : findPublicHtmlDirectory($documentRoot);
$privateDirectory = getenv('FVI_FORMS_PRIVATE_DIR');

if ($privateDirectory === false || $privateDirectory === '') {
    if ($documentRoot === false) {
        respondUnavailable();
    }

    $accountDirectory = $publicHtmlDirectory === null
        ? dirname($documentRoot)
        : dirname($publicHtmlDirectory);
    $privateDirectory = $accountDirectory . DIRECTORY_SEPARATOR . 'fvi-forms-private';
}

$privateDirectory = realpath($privateDirectory);
if ($privateDirectory === false) {
    respondUnavailable();
}

if ($documentRoot !== false) {
    if (
        pathIsInside($privateDirectory, $documentRoot) ||
        ($publicHtmlDirectory !== null && pathIsInside($privateDirectory, $publicHtmlDirectory))
    ) {
        respondUnavailable();
    }
}

$handler = $privateDirectory . '/submit.php';
if (!is_file($handler)) {
    respondUnavailable();
}

require $handler;
