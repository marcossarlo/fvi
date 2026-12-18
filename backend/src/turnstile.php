<?php

declare(strict_types=1);

namespace FondoVerde\Forms;

function isTurnstileResponseValid(array $result, string|array $expectedHostnames, string $expectedAction): bool
{
    $hostnames = is_array($expectedHostnames) ? $expectedHostnames : [$expectedHostnames];
    $actualHostname = $result['hostname'] ?? null;
    if (!is_string($actualHostname) || $actualHostname === '') {
        return false;
    }

    $hostnameMatches = false;
    foreach ($hostnames as $hostname) {
        if (is_string($hostname) && strtolower($hostname) === strtolower($actualHostname)) {
            $hostnameMatches = true;
            break;
        }
    }

    return ($result['success'] ?? false) === true
        && $hostnameMatches
        && ($result['action'] ?? '') === $expectedAction;
}

function verifyTurnstile(string $token, string $secret, string|array $expectedHostnames, string $expectedAction): bool
{
    if ($token === '' || strlen($token) > 2048) {
        return false;
    }

    if (!function_exists('curl_init')) {
        throw new \RuntimeException('The cURL extension is not available.');
    }

    $curl = curl_init('https://challenges.cloudflare.com/turnstile/v0/siteverify');
    if ($curl === false) {
        throw new \RuntimeException('Could not initialize the Turnstile verification request.');
    }

    curl_setopt_array($curl, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => http_build_query([
            'secret' => $secret,
            'response' => $token,
        ]),
        CURLOPT_HTTPHEADER => ['Content-Type: application/x-www-form-urlencoded'],
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_TIMEOUT => 10,
        CURLOPT_SSL_VERIFYPEER => true,
        CURLOPT_SSL_VERIFYHOST => 2,
    ]);

    $response = curl_exec($curl);
    $httpStatus = (int) curl_getinfo($curl, CURLINFO_HTTP_CODE);
    $error = curl_error($curl);
    curl_close($curl);

    if ($response === false || $error !== '' || $httpStatus < 200 || $httpStatus >= 300) {
        throw new \RuntimeException('The Turnstile verification service could not be reached.');
    }

    $result = json_decode($response, true);
    if (!is_array($result)) {
        throw new \RuntimeException('The Turnstile verification service returned an invalid response.');
    }

    return isTurnstileResponseValid($result, $expectedHostnames, $expectedAction);
}
