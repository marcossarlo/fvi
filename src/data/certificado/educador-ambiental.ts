import type { CertificateProgramData } from '~/types/certificado';

const name = 'Certificado PMA™ Educador Ambiental Certificado';

export const certificadoEducadorAmbiental: CertificateProgramData = {
  name,
  metadata: {
    title: 'Certificado PMA™ Educador Ambiental',
    description:
      'Conviértete en Educador Ambiental Certificado. Diseña e implanta programas educativos y moviliza recursos desde un enfoque interdisciplinar para el desarrollo sostenible.',
    keywords:
      'certificado PMA, educador ambiental, certificación profesional, educación ambiental, EA, desarrollo sostenible, formación ambiental, gestión ambiental, sostenibilidad',
    ogImage: {
      src: '~/assets/images/certificados/fvi_educador-ambiental_hero.webp',
      alt: 'Certificado PMA™ Educador Ambiental — Fondo Verde Institute',
    },
  },
  hero: {
    tagline: 'Certificado PMA™',
    title: 'Educador Ambiental <span class="text-secondary">Certificado</span>',
    subtitle:
      'Certificación profesional para diseñar, implantar y evaluar programas de educación ambiental <strong>desde un enfoque interdisciplinar para el desarrollo sostenible</strong>',
    image: {
      src: '~/assets/images/certificados/fvi_educador-ambiental_hero.webp',
      alt: 'Certificado PMA™ Educador Ambiental — Fondo Verde Institute',
    },
    actions: [
      {
        variant: 'primary',
        text: 'Consultar la certificación',
        href: '#solicitudes',
        icon: 'tabler:mail-forward',
        class:
          '!bg-primary !border-primary !text-white hover:!bg-secondary hover:!border-secondary transition-colors duration-300',
      },
      {
        variant: 'secondary',
        text: 'Inscríbete',
        href: '/diplomado/formulario-inscripcion',
        icon: 'tabler:list-details',
        class:
          '!bg-transparent !text-white !border-[1px] !border-solid !border-white/50 hover:!bg-white/10 hover:!text-white hover:!border-white transition-all duration-300',
      },
    ],
  },
  tabs: [
    { id: 'presentacion', label: '1. Presentación' },
    { id: 'por-que-certificarse', label: '2. ¿Por qué certificarse?' },
    { id: 'a-quien-va-dirigido', label: '3. ¿A quién va dirigido?' },
    { id: 'categorias-certificacion', label: '4. Categorías' },
    { id: 'requisitos-minimos', label: '5. Requisitos mínimos' },
    { id: 'requisitos-especificos', label: '6. Requisitos por categoría' },
    { id: 'procedimiento-verificacion', label: '7. Verificación' },
    { id: 'proceso-certificacion', label: '8. Certificación PMA™' },
    { id: 'examen', label: '9. Examen' },
    { id: 'esquema-conocimientos', label: '10. Conocimientos' },
    { id: 'junta-examenes', label: '11. Junta de Exámenes' },
    { id: 'reconocimiento-garantia', label: '12. Reconocimiento' },
    { id: 'descuentos-becas', label: '13. Descuentos y becas' },
    { id: 'derechos-inscripcion', label: '14. Derechos de inscripción' },
    { id: 'medios-pago', label: '15. Medios de pago' },
  ],
  facultyIds: ['yordanis-puerta'],
  presentation: {
    facultyId: 'yordanis-puerta',
    name: 'Dr. (c) Yordanis Puerta de Armas',
    role: 'Examinador principal',
    heading: 'Certificación profesional para diseñar, implantar y evaluar programas de educación ambiental',
    highlight: 'desde un enfoque interdisciplinar para el desarrollo sostenible',
    paragraphs: [
      'El Certificado PMA™ Educador Ambiental Certificado está dirigido a personas cualificadas, educadoras y educadores ambientales capaces de planificar, organizar y movilizar recursos para diseñar e implantar programas educativos.',
      'La certificación evalúa competencias para desarrollar la educación ambiental en contextos formales y no formales, a través de ámbitos como el sistema educativo, la ecoauditoría escolar y la Agenda XXI, los recursos y equipamientos, y los proyectos y programas de educación ambiental.',
    ],
  },
  whyCertification: [
    {
      title: 'Ejercer en programas y proyectos de educación ambiental',
      description:
        'Desarrolla tu actividad en información, comunicación, formación, interpretación del medio socio-natural, actividades de acompañamiento y guía por el entorno natural.',
      icon: 'tabler:presentation',
    },
    {
      title: 'Trabajar en organizaciones públicas o privadas',
      description:
        'Desarrolla programas de educación ambiental en administraciones públicas, entidades con o sin ánimo de lucro o como profesional independiente.',
      icon: 'tabler:building-community',
    },
    {
      title: 'Desempeñarte en centros especializados',
      description:
        'Trabaja en centros de investigación, información y documentación ambiental, centros de interpretación del entorno socio-natural, centros de formación ambiental, centros de visitantes, jardines botánicos y parques ecológicos.',
      icon: 'tabler:building',
    },
    {
      title: 'Actuar en equipamientos y entornos',
      description:
        'Desarrolla tu actividad en aulas de naturaleza, granjas-escuela, pueblos-escuela, campos de trabajo y entornos naturales, rurales, urbanos e industriales.',
      icon: 'tabler:map-2',
    },
  ],
  audience: [
    {
      title: 'Personas comprometidas con la sostenibilidad',
      description:
        'Personas con compromiso ético orientado hacia la sostenibilidad y experiencia práctica ambiental tanto en contextos educativos formales como no formales.',
      icon: 'tabler:leaf',
    },
    {
      title: 'Profesionales en ejercicio',
      description:
        'Profesionales que quieran obtener el reconocimiento de las competencias adquiridas durante sus años de trabajo y optar a una certificación como Educador Ambiental.',
      icon: 'tabler:briefcase-2',
    },
    {
      title: 'Profesores y directivos',
      description:
        'Profesores que ejercen la docencia básica o superior y directivos de entidades educacionales que realizan actividades de educación ambiental.',
      icon: 'tabler:school',
    },
    {
      title: 'Profesionales de diversas disciplinas',
      description:
        'Profesionales interesados en adquirir formación pedagógica y fortalecer sus capacidades en el tema de educación ambiental.',
      icon: 'tabler:books',
    },
    {
      title: 'Personas vinculadas a ONG',
      description:
        'Personas vinculadas con organizaciones no gubernamentales relacionadas con la gestión ambiental, la educación ambiental y la solidaridad a nivel nacional, departamental o municipal.',
      icon: 'tabler:heart-handshake',
    },
    {
      title: 'Funcionarios públicos',
      description:
        'Funcionarios públicos relacionados con la gestión ambiental, la educación ambiental y la solidaridad a nivel nacional, departamental o municipal.',
      icon: 'tabler:building-bank',
    },
    {
      title: 'Líderes en educación ambiental',
      description:
        'Profesionales avanzados en educación ambiental (EA) que asumirán roles de liderazgo como especialistas y directores en centros naturales, agencias de recursos naturales, grupos de conservación, programas de parques y recreación, preescolares y entornos escolares.',
      icon: 'tabler:user-star',
    },
    {
      title: 'Docentes y profesionales',
      description:
        'Todos aquellos docentes y profesionales interesados en la educación ambiental con una perspectiva solidaria.',
      icon: 'tabler:users',
    },
  ],
  categoriesIntro:
    'Para determinar el cumplimiento de los requisitos de competencia como <strong>PMA™ Educador Ambiental</strong>, se han desarrollado dos (02) certificaciones:',
  categories: [
    {
      title: 'PMA™ Educador Ambiental Certificado',
      description:
        'Disponible para personas cualificadas, educadoras y educadores ambientales, capaces de diseñar e implantar programas educativos, de planificar, organizar y movilizar recursos, desde un enfoque interdisciplinar, para el desarrollo sostenible.',
      icon: 'tabler:award',
    },
    {
      title: 'PMA™ Asistente de Educador Ambiental Autorizado',
      description:
        '<p>Los solicitantes que no cumplen los requisitos de experiencia pueden ser elegibles para una licencia PMA™ Asistente de Educador Ambiental Autorizado y para ello deberán reunir los siguientes requisitos:</p><ul class="ml-5 mt-2 list-disc space-y-1"><li>Demostrar que la formación académica que posee coincide con la categoría en la cual solicita la inscripción.</li><li>Haber recibido un curso de capacitación académica en Educación Ambiental (EA) de acuerdo a principios metodológicos para el diseño, desarrollo, aplicación y evaluación de programas de EA, tanto en contextos formales como no formales, adquiridos a través de 100 horas de formación y dentro de un período de tres años previos a la fecha de su solicitud de certificación.</li></ul>',
      icon: 'tabler:certificate',
    },
  ],
  categoryRequirements: [
    {
      number: '01',
      title: 'Experiencia profesional',
      intro:
        'Los candidatos deberán cumplir con estrictos requisitos de competencia tanto en el contenido interdisciplinario como en la pedagogía necesaria para desarrollar y ofrecer programas de educación ambiental eficaces y de alta calidad.',
      requirements: ['Haber completado al menos dos (02) años de experiencia docente relevante.'],
      icon: 'tabler:briefcase-2',
    },
    {
      number: '02',
      title: 'Experiencia como Educador Ambiental',
      intro: 'La experiencia como Educador Ambiental comprende los siguientes aspectos:',
      requirements: [
        'Disponer de práctica docente o experiencia pedagógica en las aulas y centros.',
        'Experiencia en diseño, desarrollo, aplicación y/o evaluación de programas para la educación ambiental, tanto en contextos formales como no formales.',
        'Haber formado parte de equipos de proyectos que hayan posibilitado la gestión y movilización de recursos humanos, ambientales y materiales (documentales, textuales, audiovisuales y multimedia) para la educación ambiental.',
      ],
      note: 'Los solicitantes que no cumplen los requisitos de experiencia pueden ser elegibles para una licencia <strong>PMA™ Asistente de Educador Ambiental Autorizado</strong>.',
      icon: 'tabler:school',
    },
    {
      number: '03',
      title: 'Entrenamiento en Educación Ambiental',
      intro:
        'Haber aprobado un curso en Educación Ambiental (EA) de acuerdo a principios metodológicos para el diseño, desarrollo, aplicación y evaluación de programas de EA, tanto en contextos formales como no formales, adquiridos a través de 100 horas de formación y dentro de un período de tres años previos a la fecha de su solicitud de certificación.',
      requirements: [
        'El curso de Educación Ambiental (EA) deberá haber contribuido preferentemente a desarrollar los conocimientos y competencias definidos en el ítem “Elementos de capacitación y experiencia relevantes en educación ambiental”.',
        'Todas las calificaciones presentadas deben estar acompañadas por evidencias documentadas y/o pruebas objetivas de haber tomado la capacitación.',
      ],
      icon: 'tabler:school',
    },
    {
      number: '04',
      title: 'Elementos de capacitación y experiencia relevantes en educación ambiental',
      intro: 'La experiencia y la capacitación pertinentes comprenden aspectos como:',
      requirements: [
        'Disponer de una base sólida en ciencias ambientales y conocimientos de principios ecológicos. Comprender conceptos clave relacionados con la biodiversidad, el cambio climático, la conservación y las prácticas sostenibles es esencial para brindar contenido educativo preciso e informativo.',
        'Comprensión básica de los objetivos, la teoría, la práctica y la historia del campo de la educación ambiental.',
        'Capacidad para diseñar, implementar y evaluar eficazmente iniciativas de educación y comunicación ambiental en una variedad de entornos formales e informales.',
        'Conocimientos, competencias y valores necesarios para trabajar en una variedad de campos de educación ambiental y de sostenibilidad en entornos informales.',
        'Comprender, analizar y explicar la realidad ambiental, global y local, desde cuerpos teóricos críticos que enriquecen el marco conceptual y las prácticas de la educación ambiental.',
        'Formular proyectos de educación ambiental y planificar actividades educativas con diferentes comunidades.',
        'Estar preparado teórica, metodológica y técnicamente para hacer aportes al desarrollo de la educación ambiental y la sostenibilidad.',
      ],
      icon: 'tabler:list-check',
    },
  ],
  categoryNotes: [
    'El <strong>Certificado PMA™ Educador Ambiental Certificado</strong> definitivo será expedido una vez la persona con estatus de Autorizado reúna la experiencia en Educación Ambiental (EA) y las competencias necesarias para lograr acceder a esta certificación vía un upgrade, para lo cual dispone de 6 años.',
    'La renovación de la licencia <strong>PMA™ Asistente de Educador Ambiental Autorizado</strong> solo se realizará por una única vez al término del año 3 de su licencia.',
    'Para solicitar el upgrade, el candidato debe completar el formulario respectivo, adjuntar toda la información adicional requerida y pagar el arancel por cambio de grado.',
    'Aquellos que no cuentan con titulación universitaria pueden remitir su constancia de egresado y/o su constancia de último año. No obstante, al momento de solicitar la certificación definitiva deberán estar en posesión de esta titulación.',
  ],
  examBoardDescription:
    'La Junta de Exámenes de la Academia PMA™ establece las directrices y estándares de los exámenes, verifica su cumplimiento, coordina con expertos, salvaguarda el nivel de dificultad y complejidad de las pruebas y promueve la transparencia y seguridad de los procesos de examen.',
  knowledgeScheme: {
    description:
      'El examen cumple plenamente los requisitos del Programa de Certificación Profesional en Medio Ambiente (PMA™). El examen abarca los siguientes ámbitos de competencia:',
    courses: [
      {
        title: 'La Educación Ambiental en el Sistema Educativo',
        description:
          'Proporcionar una visión general del concepto de Educación Ambiental (EA): sus definiciones, metas, principios fundamentales y objetivos a lo largo de su historia. Analizar los principales aspectos metodológicos de la EA. Conocer de manera general el alcance de las estrategias de intervención en educación ambiental, así como manejar diferentes pautas y herramientas enfocadas a la resolución de conflictos ambientales. Analizar tanto la evolución de la introducción de la EA en el ámbito de la educación formal, como los cambios introducidos en el sistema educativo y que afectan al tratamiento de los problemas ambientales.',
        units: [
          'Principios Metodológicos de la Educación Ambiental',
          'Estrategias de Intervención en Educación Ambiental',
          'La Educación Ambiental en el currículum escolar',
        ],
      },
      {
        title: 'Ecoauditoría Escolar y Agenda XXI',
        description:
          'Desarrollar el marco ético que envuelve a la educación ambiental y su relación con la tecnología. Analizar los proyectos de ecoauditoría escolar: sus características pedagógicas y metodológicas. Ofrecer una visión de las características e importancia del Programa Agenda 21.',
        units: [
          'Ética ambiental, tecnología y valores ambientales',
          'Ecoauditorías en centros escolares',
          'Agenda XXI',
        ],
      },
      {
        title: 'Educación Ambiental: Recursos y Equipamientos',
        description:
          'Proporcionar herramientas de análisis para los materiales educativos disponibles para la educación ambiental. Realizar un análisis de las características y tipologías de los Equipamientos de Educación Ambiental (EqEA). Ofrecer una visión en profundidad de las aplicaciones del campo de la comunicación en los temas sociales en general y, por consiguiente, en la educación ambiental.',
        units: [
          'Recursos en educación ambiental',
          'Equipamientos para la educación ambiental',
          'La comunicación en la educación ambiental',
        ],
      },
      {
        title: 'Proyectos y Programas de Educación Ambiental',
        description:
          'Proporcionar una panorámica general sobre los fundamentos de los procesos participativos. Ofrecer una visión integradora de los programas y proyectos de educación ambiental, la base teórica para su definición y algunos ejemplos prácticos que pueden ayudar a su diseño. Analizar los procesos presentes más relevantes actualmente para la EA y profundizar en la educación para el desarrollo sostenible (EDS).',
        units: [
          'La participación, elemento básico en la educación ambiental',
          'Proyectos y programas de educación ambiental',
          'Futuro de la educación ambiental',
        ],
      },
    ],
  },
};
