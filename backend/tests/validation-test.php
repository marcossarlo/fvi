<?php

declare(strict_types=1);

require __DIR__ . '/../src/validation.php';
require __DIR__ . '/../src/email-template.php';

use function FondoVerde\Forms\buildEmailContent;
use function FondoVerde\Forms\validateSubmission;

function expect(bool $condition, string $message): void
{
    if (!$condition) {
        throw new RuntimeException($message);
    }
}

function expectInvalid(array $input, string $case): void
{
    try {
        validateSubmission($input);
    } catch (InvalidArgumentException) {
        return;
    }

    throw new RuntimeException('Expected validation failure: ' . $case);
}

$base = [
    'form_type' => 'contact',
    'name' => 'María Pérez',
    'email' => 'maria@example.com',
    'privacy' => 'yes',
    'area' => 'general',
    'message' => 'Consulta de prueba',
];

$contact = validateSubmission($base);
expect(
    $contact['recipient'] === 'marcos.sarmiento@fondoverde.org',
    'Contact submissions must be sent to the test mailbox.'
);
$contactEmail = buildEmailContent(array_merge($contact, ['name' => '<script>alert(1)</script>']));
expect(
    $contactEmail['subject'] === '[Fondo Verde Institute] Consulta general desde el formulario web',
    'Contact subject must identify the website and purpose.'
);
expect(
    strpos($contactEmail['html'], '&lt;script&gt;') !== false,
    'Email HTML must escape user-provided content.'
);
expect(
    strpos($contactEmail['text'], 'fondoverdeinstitute.com') !== false,
    'Plain-text email must identify the website.'
);

$master = validateSubmission(array_merge($base, [
    'form_type' => 'master',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Maestría en Ciencias de la Sostenibilidad',
    'objective' => 'requisitos',
]));
expect(
    buildEmailContent($master)['subject'] === 'Nueva solicitud de información sobre maestría',
    'Academic email subjects must retain their existing wording.'
);
expect(
    $master['recipient'] === 'marcos.sarmiento@fondoverde.org',
    'Master submissions must be sent to the test mailbox.'
);

$phd = validateSubmission(array_merge($base, [
    'form_type' => 'phd',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Doctorado en Sostenibilidad',
    'objective' => 'asesoria',
]));
expect(
    $phd['recipient'] === 'marcos.sarmiento@fondoverde.org',
    'Doctorate submissions must be sent to the test mailbox.'
);

$postdoc = validateSubmission(array_merge($base, [
    'form_type' => 'postdoc',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Posdoctorado en Ciencias de la Sostenibilidad',
    'objective' => 'otros',
]));
expect(
    $postdoc['recipient'] === 'marcos.sarmiento@fondoverde.org',
    'Postdoctorate submissions must be sent to the test mailbox.'
);

expectInvalid(array_merge($base, ['form_type' => 'custom', 'recipient' => 'attacker@example.com']), 'unknown form type');
expectInvalid(array_merge($base, ['email' => 'invalid-address']), 'invalid email');
expectInvalid(array_merge($base, ['privacy' => '']), 'missing privacy consent');
expectInvalid(array_merge($base, ['area' => 'unexpected']), 'invalid contact area');

$academicWithoutPhone = array_merge($base, [
    'form_type' => 'phd',
    'program' => 'Doctorado en Sostenibilidad',
    'objective' => 'requisitos',
]);
expectInvalid($academicWithoutPhone, 'academic form requires phone');

echo "Form validation tests passed.\n";
