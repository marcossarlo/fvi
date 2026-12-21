<?php

declare(strict_types=1);

namespace FondoVerde\Forms;

const RECIPIENTS = [
    'contact' => 'marcos.sarmiento@fondoverde.org',
    'master' => 'marcos.sarmiento@fondoverde.org',
    'phd' => 'marcos.sarmiento@fondoverde.org',
    'postdoc' => 'marcos.sarmiento@fondoverde.org',
    'diploma' => 'marcos.sarmiento@fondoverde.org',
    'certificate' => 'marcos.sarmiento@fondoverde.org',
];

const FORM_LABELS = [
    'contact' => 'Contacto general',
    'master' => 'Solicitud de maestría',
    'phd' => 'Solicitud de doctorado',
    'postdoc' => 'Solicitud de posdoctorado',
    'diploma' => 'Solicitud de diplomado',
    'certificate' => 'Solicitud de certificación',
];

const CONTACT_AREAS = [
    'general' => 'Consultas generales',
    'alianza' => 'Alianzas empresariales',
    'licencias' => 'Licencias institucionales',
    'becas' => 'Becas',
    'doctorado' => 'Doctorados',
    'maestria' => 'Maestrías',
    'postdoctorado' => 'Posdoctorados',
];

const ACADEMIC_OBJECTIVES = [
    'plan-estudios-costos' => 'Solicitar plan de estudios y costos',
    'requisitos' => 'Conocer requisitos de admisión',
    'becas-pagos' => 'Consultar sobre becas y opciones de pago',
    'asesoria' => 'Solicitar asesoría personalizada',
    'otros' => 'Realizar otra consulta',
];

const COUNTRIES = [
    'México',
    'Costa Rica',
    'El Salvador',
    'Honduras',
    'Panamá',
    'República Dominicana',
    'Argentina',
    'Bolivia',
    'Chile',
    'Colombia',
    'Ecuador',
    'Paraguay',
    'Perú',
    'Venezuela',
    'España',
    'Otro país',
];

const ACADEMIC_PROGRAMS = [
    'master' => [
        'Maestría en Rehabilitación Ambiental Terrestre',
        'Maestría en Medio Ambiente y Responsabilidad Social',
        'Maestría en Paisaje, Patrimonio y Estudios Territoriales',
        'Maestría en Hábitat, Urbanismo y Edificación Sostenible',
        'Maestría en Sostenibilidad Turística y Ecoturismo',
        'Maestría en Gestión de Proyectos Ambientales',
        'Maestría en Ciencias de la Sostenibilidad',
        'Maestría en Eficiencia Energética, Cambio Climático y Sostenibilidad',
    ],
    'phd' => [
        'Doctorado en Sostenibilidad',
        'Doctorado en Conservación y Restauración del Medio Natural',
        'Doctorado en Proyectos: Línea de Investigación en Medio Ambiente',
        'Doctorado en Administración de Negocios Sostenibles',
        'Doctorado en Educación Ambiental',
        'Doctorado en Paisaje y Ambiente',
        'Doctorado en Ecoturismo y Turismo Sostenible',
        'Doctorado en Urbanismo y Arquitectura Sostenible',
        'Doctorado en Energías Renovables',
    ],
    'postdoc' => [
        'Posdoctorado en Gestión y Gobernanza de Proyectos Ambientales',
        'Posdoctorado en Ciencias Aplicadas al Medio Ambiente',
        'Posdoctorado en Sistemas de Gestión Medioambiental',
        'Posdoctorado en Peritaje Judicial en materia de delitos ambientales',
        'Posdoctorado en Sistemas de Gestión de la Seguridad y Salud en el trabajo',
        'Posdoctorado en Ciencias de la Sostenibilidad',
        'Posdoctorado en Ciencias de la Educación Ambiental',
    ],
    'diploma' => [
        'Diplomado en Creación de Modelos de Simulación Ambiental',
        'Diplomado en Gestión de Proyectos Ambientales',
        'Diplomado en Gestión de Negocios Solares',
        'Diplomado en Ingeniería para el Tratamiento de Aguas Especiales',
        'Diplomado en Medicina de la Conservación y Biodiversidad',
        'Diplomado en Rehabilitación Ambiental Terrestre',
        'Diplomado en Sostenibilidad & ESG - Medio ambiente, Social y Gobierno Corporativo',
        'Diplomado en Economía Circular',
        'Diplomado en Energía Solar',
        'Diplomado en Ciudades Inteligentes y Sostenibles: Diseñando las ciudades del futuro',
        'Diplomado en Inteligencia artificial aplicada a la innovación turística sostenible',
        'Diplomado en Educación Ambiental, diseño de proyectos ambientales en centros escolares',
        'Diplomado en Estrategias de Naturación Urbana para ciudades responsables y resilientes',
        'Diplomado en Finanzas Responsables y Mercado de Carbono',
        'Diplomado en Infraestructura Sostenible',
        'Diplomado en Aprendizaje situado en el ambiente y el desarrollo local',
        'Diplomado en Gestión Integral del Riesgo de Desastres',
        'Diplomado en Cadenas de Suministro Regenerativas',
    ],
    'certificate' => [
        'Certificado PMA™ Director de Sostenibilidad Certificado',
        'Certificado PMA™ Educador Ambiental Certificado',
        'Certificado PMA™ Auditor en Sistema de Gestión de Seguridad y Salud en el Trabajo (SGSST) ISO 45001',
        'Certificado PMA™ Auditor en Sistemas de Gestión Ambiental (SGA) ISO 14001',
        'Certificado PMA™ Perito Forestal Certificado',
        'Certificado PMA™ Perito Ambiental Certificado',
        'Certificado PMA™ Profesional Mánager en Proyectos Ambientales',
        'Certificado PMA™ Profesional en Medio Ambiente (PMA)',
    ],
];

function readText(array $input, string $key, int $maxBytes, bool $required = false): string
{
    $value = $input[$key] ?? '';

    if (!is_string($value)) {
        throw new \InvalidArgumentException('Datos inválidos.');
    }

    $value = trim($value);

    if (($required && $value === '') || strlen($value) > $maxBytes) {
        throw new \InvalidArgumentException('Revisa los campos obligatorios.');
    }

    return $value;
}

function validateSubmission(array $input): array
{
    $formType = readText($input, 'form_type', 20, true);

    if (!array_key_exists($formType, RECIPIENTS)) {
        throw new \InvalidArgumentException('El tipo de formulario no es válido.');
    }

    $name = readText($input, 'name', 400, true);
    $email = readText($input, 'email', 254, true);
    $message = readText($input, 'message', 9000);
    $country = readText($input, 'country', 300);
    $phoneCountryCode = readText($input, 'phone_country_code', 20);
    $phone = readText($input, 'phone', 100);

    if (
        preg_match('/[\r\n\x00-\x1F\x7F]/', $name) === 1 ||
        filter_var($email, FILTER_VALIDATE_EMAIL) === false
    ) {
        throw new \InvalidArgumentException('Revisa el nombre y el correo electrónico.');
    }

    if ($message !== '' && preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', $message) === 1) {
        throw new \InvalidArgumentException('El mensaje contiene caracteres no válidos.');
    }

    if ($country !== '' && !in_array($country, COUNTRIES, true)) {
        throw new \InvalidArgumentException('El país seleccionado no es válido.');
    }

    if (($phoneCountryCode === '') !== ($phone === '')) {
        throw new \InvalidArgumentException('Completa el código de país y el teléfono.');
    }

    if (
        $phoneCountryCode !== '' &&
        (
            preg_match('/^\+?[0-9]{1,4}$/', $phoneCountryCode) !== 1 ||
            preg_match('/^[0-9\s()+.\-]{5,30}$/', $phone) !== 1 ||
            preg_match_all('/[0-9]/', $phone) < 5
        )
    ) {
        throw new \InvalidArgumentException('Revisa el código de país y el teléfono.');
    }

    $submission = [
        'form_type' => $formType,
        'form_label' => FORM_LABELS[$formType],
        'recipient' => RECIPIENTS[$formType],
        'name' => $name,
        'email' => $email,
        'country' => $country,
        'phone_country_code' => $phoneCountryCode,
        'phone' => $phone,
        'message' => $message,
    ];

    if (!in_array($input['privacy'] ?? '', ['yes', 'on', '1'], true)) {
        throw new \InvalidArgumentException('Debes aceptar la política de privacidad.');
    }

    if ($formType === 'contact') {
        $area = readText($input, 'area', 40);
        if ($area !== '' && !array_key_exists($area, CONTACT_AREAS)) {
            throw new \InvalidArgumentException('El motivo de consulta no es válido.');
        }

        $submission['area'] = $area === '' ? '' : CONTACT_AREAS[$area];
        return $submission;
    }

    $program = readText($input, 'program', 600, true);
    if (!in_array($program, ACADEMIC_PROGRAMS[$formType], true)) {
        throw new \InvalidArgumentException('El programa seleccionado no es válido.');
    }

    $objective = readText($input, 'objective', 40, true);
    if (!array_key_exists($objective, ACADEMIC_OBJECTIVES)) {
        throw new \InvalidArgumentException('El motivo de consulta no es válido.');
    }

    if ($phoneCountryCode === '' || $phone === '') {
        throw new \InvalidArgumentException('Completa tu teléfono para que podamos contactarte.');
    }

    $submission['program'] = $program;
    $submission['objective'] = ACADEMIC_OBJECTIVES[$objective];

    return $submission;
}
