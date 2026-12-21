<?php

declare(strict_types=1);

require __DIR__ . '/../src/validation.php';
require __DIR__ . '/../src/email-template.php';
require __DIR__ . '/../src/turnstile.php';

use function FondoVerde\Forms\isTurnstileResponseValid;
use function FondoVerde\Forms\buildEmailContent;
use function FondoVerde\Forms\validateSubmission;

expect(
    FondoVerde\Forms\MONITORING_BCC === 'webmaster@fondoverde.org',
    'All form types must include the configured monitoring BCC.'
);
expect(
    isTurnstileResponseValid(
        ['success' => true, 'hostname' => 'fvidev.fondoverdeinstitute.com', 'action' => 'contact'],
        'fvidev.fondoverdeinstitute.com',
        'contact'
    ),
    'Turnstile must accept a valid token for the expected hostname and form action.'
);
expect(
    !isTurnstileResponseValid(
        ['success' => true, 'hostname' => 'attacker.example', 'action' => 'contact'],
        'fvidev.fondoverdeinstitute.com',
        'contact'
    ),
    'Turnstile must reject tokens for a different hostname.'
);
expect(
    !isTurnstileResponseValid(
        ['success' => true, 'hostname' => 'fvidev.fondoverdeinstitute.com', 'action' => 'postdoc'],
        'fvidev.fondoverdeinstitute.com',
        'contact'
    ),
    'Turnstile must reject tokens for a different form action.'
);
expect(
    isTurnstileResponseValid(
        ['success' => true, 'hostname' => 'www.fondoverde.org', 'action' => 'certificate'],
        ['fondoverde.org', 'www.fondoverde.org'],
        'certificate'
    ),
    'Turnstile must accept any hostname explicitly allowed in the configuration.'
);
expect(
    !isTurnstileResponseValid(
        ['success' => true, 'hostname' => 'other.fondoverde.org', 'action' => 'certificate'],
        ['fondoverde.org', 'www.fondoverde.org'],
        'certificate'
    ),
    'Turnstile must reject hostnames that are not in the allowed list.'
);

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

$diploma = validateSubmission(array_merge($base, [
    'form_type' => 'diploma',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Diplomado en Creación de Modelos de Simulación Ambiental',
    'objective' => 'asesoria',
]));
expect(
    $diploma['recipient'] === 'marcos.sarmiento@fondoverde.org',
    'Diploma submissions must be sent to the test mailbox.'
);
$certificate = validateSubmission(array_merge($base, [
    'form_type' => 'certificate',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Certificado PMA™ Director de Sostenibilidad Certificado',
    'objective' => 'requisitos',
]));
expect(
    $certificate['form_label'] === 'Solicitud de certificación',
    'Certificate submissions must be identified as certification requests.'
);
$educadorAmbientalCertificate = validateSubmission(array_merge($base, [
    'form_type' => 'certificate',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Certificado PMA™ Educador Ambiental Certificado',
    'objective' => 'requisitos',
]));
expect(
    $educadorAmbientalCertificate['program'] === 'Certificado PMA™ Educador Ambiental Certificado',
    'Certificate submissions must accept the official environmental educator certificate name.'
);
$auditorSgsstIso45001Certificate = validateSubmission(array_merge($base, [
    'form_type' => 'certificate',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' =>
        'Certificado PMA™ Auditor en Sistema de Gestión de Seguridad y Salud en el Trabajo (SGSST) ISO 45001',
    'objective' => 'requisitos',
]));
expect(
    $auditorSgsstIso45001Certificate['program'] ===
        'Certificado PMA™ Auditor en Sistema de Gestión de Seguridad y Salud en el Trabajo (SGSST) ISO 45001',
    'Certificate submissions must accept the official occupational health and safety auditor certificate name.'
);
$auditorSgaIso14001Certificate = validateSubmission(array_merge($base, [
    'form_type' => 'certificate',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Certificado PMA™ Auditor en Sistemas de Gestión Ambiental (SGA) ISO 14001',
    'objective' => 'requisitos',
]));
expect(
    $auditorSgaIso14001Certificate['program'] ===
        'Certificado PMA™ Auditor en Sistemas de Gestión Ambiental (SGA) ISO 14001',
    'Certificate submissions must accept the official environmental management systems auditor certificate name.'
);
$peritoForestalCertificate = validateSubmission(array_merge($base, [
    'form_type' => 'certificate',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Certificado PMA™ Perito Forestal Certificado',
    'objective' => 'requisitos',
]));
expect(
    $peritoForestalCertificate['program'] === 'Certificado PMA™ Perito Forestal Certificado',
    'Certificate submissions must accept the official forestry expert certificate name.'
);
$peritoAmbientalCertificate = validateSubmission(array_merge($base, [
    'form_type' => 'certificate',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Certificado PMA™ Perito Ambiental Certificado',
    'objective' => 'requisitos',
]));
expect(
    $peritoAmbientalCertificate['program'] === 'Certificado PMA™ Perito Ambiental Certificado',
    'Certificate submissions must accept the official environmental expert certificate name.'
);
$managerProyectosAmbientalesCertificate = validateSubmission(array_merge($base, [
    'form_type' => 'certificate',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Certificado PMA™ Profesional Mánager en Proyectos Ambientales',
    'objective' => 'requisitos',
]));
expect(
    $managerProyectosAmbientalesCertificate['program'] ===
        'Certificado PMA™ Profesional Mánager en Proyectos Ambientales',
    'Certificate submissions must accept the official environmental project manager certificate name.'
);
$profesionalMedioAmbienteCertificate = validateSubmission(array_merge($base, [
    'form_type' => 'certificate',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Certificado PMA™ Profesional en Medio Ambiente (PMA)',
    'objective' => 'requisitos',
]));
expect(
    $profesionalMedioAmbienteCertificate['program'] ===
        'Certificado PMA™ Profesional en Medio Ambiente (PMA)',
    'Certificate submissions must accept the official environmental professional certificate name.'
);
$gestionProyectosAmbientalesDiploma = validateSubmission(array_merge($base, [
    'form_type' => 'diploma',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Diplomado en Gestión de Proyectos Ambientales',
    'objective' => 'asesoria',
]));
expect(
    $gestionProyectosAmbientalesDiploma['program'] === 'Diplomado en Gestión de Proyectos Ambientales',
    'Diploma submissions must accept the official environmental project management program name.'
);
$newDiploma = validateSubmission(array_merge($base, [
    'form_type' => 'diploma',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Diplomado en Medicina de la Conservación y Biodiversidad',
    'objective' => 'asesoria',
]));
expect(
    $newDiploma['program'] === 'Diplomado en Medicina de la Conservación y Biodiversidad',
    'Diploma submissions must accept the official program name.'
);
$rehabilitacionDiploma = validateSubmission(array_merge($base, [
    'form_type' => 'diploma',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Diplomado en Rehabilitación Ambiental Terrestre',
    'objective' => 'asesoria',
]));
expect(
    $rehabilitacionDiploma['program'] === 'Diplomado en Rehabilitación Ambiental Terrestre',
    'Diploma submissions must accept the official rehabilitation program name.'
);
$sostenibilidadEsgDiploma = validateSubmission(array_merge($base, [
    'form_type' => 'diploma',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Diplomado en Sostenibilidad & ESG - Medio ambiente, Social y Gobierno Corporativo',
    'objective' => 'asesoria',
]));
expect(
    $sostenibilidadEsgDiploma['program'] ===
        'Diplomado en Sostenibilidad & ESG - Medio ambiente, Social y Gobierno Corporativo',
    'Diploma submissions must accept the official sustainability and ESG program name.'
);
$economiaCircularDiploma = validateSubmission(array_merge($base, [
    'form_type' => 'diploma',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Diplomado en Economía Circular',
    'objective' => 'asesoria',
]));
expect(
    $economiaCircularDiploma['program'] === 'Diplomado en Economía Circular',
    'Diploma submissions must accept the official circular economy program name.'
);
$energiaSolarDiploma = validateSubmission(array_merge($base, [
    'form_type' => 'diploma',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Diplomado en Energía Solar',
    'objective' => 'asesoria',
]));
expect(
    $energiaSolarDiploma['program'] === 'Diplomado en Energía Solar',
    'Diploma submissions must accept the official solar energy program name.'
);
$ciudadesInteligentesDiploma = validateSubmission(array_merge($base, [
    'form_type' => 'diploma',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Diplomado en Ciudades Inteligentes y Sostenibles: Diseñando las ciudades del futuro',
    'objective' => 'asesoria',
]));
expect(
    $ciudadesInteligentesDiploma['program'] ===
        'Diplomado en Ciudades Inteligentes y Sostenibles: Diseñando las ciudades del futuro',
    'Diploma submissions must accept the official smart and sustainable cities program name.'
);
$inteligenciaArtificialTuristicaDiploma = validateSubmission(array_merge($base, [
    'form_type' => 'diploma',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Diplomado en Inteligencia artificial aplicada a la innovación turística sostenible',
    'objective' => 'asesoria',
]));
expect(
    $inteligenciaArtificialTuristicaDiploma['program'] ===
        'Diplomado en Inteligencia artificial aplicada a la innovación turística sostenible',
    'Diploma submissions must accept the official AI and sustainable tourism program name.'
);
$educacionAmbientalDiploma = validateSubmission(array_merge($base, [
    'form_type' => 'diploma',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Diplomado en Educación Ambiental, diseño de proyectos ambientales en centros escolares',
    'objective' => 'asesoria',
]));
expect(
    $educacionAmbientalDiploma['program'] ===
        'Diplomado en Educación Ambiental, diseño de proyectos ambientales en centros escolares',
    'Diploma submissions must accept the official environmental education program name.'
);
$estrategiasNaturacionUrbanaDiploma = validateSubmission(array_merge($base, [
    'form_type' => 'diploma',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Diplomado en Estrategias de Naturación Urbana para ciudades responsables y resilientes',
    'objective' => 'asesoria',
]));
expect(
    $estrategiasNaturacionUrbanaDiploma['program'] ===
        'Diplomado en Estrategias de Naturación Urbana para ciudades responsables y resilientes',
    'Diploma submissions must accept the official urban nature program name.'
);
$finanzasResponsablesMercadoCarbonoDiploma = validateSubmission(array_merge($base, [
    'form_type' => 'diploma',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Diplomado en Finanzas Responsables y Mercado de Carbono',
    'objective' => 'asesoria',
]));
expect(
    $finanzasResponsablesMercadoCarbonoDiploma['program'] ===
        'Diplomado en Finanzas Responsables y Mercado de Carbono',
    'Diploma submissions must accept the official responsible finance and carbon market program name.'
);
$infraestructuraSostenibleDiploma = validateSubmission(array_merge($base, [
    'form_type' => 'diploma',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Diplomado en Infraestructura Sostenible',
    'objective' => 'asesoria',
]));
expect(
    $infraestructuraSostenibleDiploma['program'] === 'Diplomado en Infraestructura Sostenible',
    'Diploma submissions must accept the official sustainable infrastructure program name.'
);
$aprendizajeSituadoDiploma = validateSubmission(array_merge($base, [
    'form_type' => 'diploma',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Diplomado en Aprendizaje situado en el ambiente y el desarrollo local',
    'objective' => 'asesoria',
]));
expect(
    $aprendizajeSituadoDiploma['program'] ===
        'Diplomado en Aprendizaje situado en el ambiente y el desarrollo local',
    'Diploma submissions must accept the official situated learning and local development program name.'
);
$gestionIntegralRiesgoDesastresDiploma = validateSubmission(array_merge($base, [
    'form_type' => 'diploma',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Diplomado en Gestión Integral del Riesgo de Desastres',
    'objective' => 'asesoria',
]));
expect(
    $gestionIntegralRiesgoDesastresDiploma['program'] ===
        'Diplomado en Gestión Integral del Riesgo de Desastres',
    'Diploma submissions must accept the official integrated disaster risk management program name.'
);
$cadenasSuministroRegenerativasDiploma = validateSubmission(array_merge($base, [
    'form_type' => 'diploma',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Diplomado en Cadenas de Suministro Regenerativas',
    'objective' => 'asesoria',
]));
expect(
    $cadenasSuministroRegenerativasDiploma['program'] ===
        'Diplomado en Cadenas de Suministro Regenerativas',
    'Diploma submissions must accept the official regenerative supply chain program name.'
);
$gestionNegociosSolaresDiploma = validateSubmission(array_merge($base, [
    'form_type' => 'diploma',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Diplomado en Gestión de Negocios Solares',
    'objective' => 'asesoria',
]));
expect(
    $gestionNegociosSolaresDiploma['program'] === 'Diplomado en Gestión de Negocios Solares',
    'Diploma submissions must accept the official solar business program name.'
);
$ingenieriaAguasDiploma = validateSubmission(array_merge($base, [
    'form_type' => 'diploma',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Diplomado en Ingeniería para el Tratamiento de Aguas Especiales',
    'objective' => 'asesoria',
]));
expect(
    $ingenieriaAguasDiploma['program'] === 'Diplomado en Ingeniería para el Tratamiento de Aguas Especiales',
    'Diploma submissions must accept the official water treatment program name.'
);
expect(
    buildEmailContent($diploma)['subject'] === 'Nueva solicitud de información sobre diplomado',
    'Diploma email subject must identify the program type.'
);
expect(
    buildEmailContent($certificate)['subject'] === 'Nueva solicitud de información sobre certificación',
    'Certificate email subject must identify the program type.'
);

expectInvalid(array_merge($base, ['form_type' => 'custom', 'recipient' => 'attacker@example.com']), 'unknown form type');
expectInvalid(array_merge($base, ['email' => 'invalid-address']), 'invalid email');
expectInvalid(array_merge($base, ['privacy' => '']), 'missing privacy consent');
expectInvalid(array_merge($base, ['area' => 'unexpected']), 'invalid contact area');
expectInvalid(array_merge($base, ['country' => 'Unexpected country']), 'invalid country');

$academicWithoutPhone = array_merge($base, [
    'form_type' => 'phd',
    'program' => 'Doctorado en Sostenibilidad',
    'objective' => 'requisitos',
]);
expectInvalid($academicWithoutPhone, 'academic form requires phone');

$academicWithInvalidProgram = array_merge($base, [
    'form_type' => 'phd',
    'phone_country_code' => '+51',
    'phone' => '987 654 321',
    'program' => 'Unlisted Doctorate',
    'objective' => 'requisitos',
]);
expectInvalid($academicWithInvalidProgram, 'academic program must be allowlisted');

echo "Form validation tests passed.\n";
