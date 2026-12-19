import type { CertificateProgramData } from '~/types/certificado';

const name = 'Certificado PMA™ Auditor en Sistema de Gestión de Seguridad y Salud en el Trabajo (SGSST) ISO 45001';

export const certificadoAuditorSGSSTISO45001: CertificateProgramData = {
  name,
  metadata: {
    title: 'Certificado PMA™ Auditor en SGSST ISO 45001',
    description:
      'Conviértete en Auditor en Sistema de Gestión de Seguridad y Salud en el Trabajo (SGSST) ISO 45001. Diseña, implanta y mantiene sistemas de gestión de SST y evalúa auditorías conforme a la norma.',
    keywords:
      'certificado PMA, auditor SGSST, ISO 45001, seguridad y salud en el trabajo, auditoría de sistemas de gestión, sistema de gestión de SST, certificación profesional, prevención de riesgos laborales, salud ocupacional',
    ogImage: {
      src: '~/assets/images/certificados/fvi_certificado-auditor-sgsst-iso-45001_hero.webp',
      alt: 'Certificado PMA™ Auditor en Sistema de Gestión de Seguridad y Salud en el Trabajo (SGSST) ISO 45001 — Fondo Verde Institute',
    },
  },
  hero: {
    tagline: 'Certificado PMA™',
    title:
      'Auditor en Sistema de Gestión de Seguridad y Salud en el Trabajo (SGSST) <span class="text-secondary">ISO 45001</span>',
    subtitle:
      'Exámenes independientes y neutrales que aumentan el valor de tu experiencia ambiental y generan confianza en la industria.',
    image: {
      src: '~/assets/images/certificados/fvi_certificado-auditor-sgsst-iso-45001_hero.webp',
      alt: 'Certificado PMA™ Auditor en Sistema de Gestión de Seguridad y Salud en el Trabajo (SGSST) ISO 45001 — Fondo Verde Institute',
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
  facultyIds: ['maria-teresa-perez'],
  presentation: {
    facultyId: 'maria-teresa-perez',
    name: 'Dra. María Teresa Pérez Martín',
    role: 'Examinadora principal',
    heading: 'La seguridad y salud en el trabajo requiere auditores capaces de evaluar sistemas de gestión',
    highlight: 'conforme a la norma ISO 45001',
    paragraphs: [
      'Esta certificación está dirigida a auditores y profesionales con experiencia y conocimiento actualizado de las prácticas de auditoría, capaces de aplicar los conocimientos necesarios para la ejecución de auditorías en sistemas de gestión de seguridad y salud en el trabajo.',
      'El examen abarca la introducción al sistema de gestión de la SST y el perfil del auditor, la planificación del sistema y su auditoría, el apoyo y la operación, y la revisión, mejora y elaboración del informe de auditoría.',
    ],
  },
  whyCertification: [
    {
      title: 'Diseñar, implantar y mantener un SGSST',
      description:
        'Desarrolla un sistema de gestión de SST aplicable a todo tipo de organizaciones y compatible con otros sistemas de gestión, y actúa como representante de la dirección, auditor interno y corresponsable en las auditorías de certificación.',
      icon: 'tabler:clipboard-check',
    },
    {
      title: 'Identificar y tratar los peligros',
      description:
        'Conoce las principales técnicas preventivas de seguridad en el trabajo para la identificación y tratamiento de los peligros.',
      icon: 'tabler:alert-triangle',
    },
    {
      title: 'Aplicar áreas preventivas de seguridad',
      description:
        'Conoce y aplica el conjunto de áreas preventivas de seguridad para el tratamiento de los riesgos, reduciendo, minimizando y/o evitando los accidentes de trabajo.',
      icon: 'tabler:shield-check',
    },
    {
      title: 'Introducir la prevención en la organización',
      description:
        'Integra la prevención en toda la estructura jerárquica de la organización y en cada uno de sus procesos.',
      icon: 'tabler:sitemap',
    },
    {
      title: 'Analizar y definir el SGSST',
      description:
        'Analiza las fases de implantación de un SGSST, define los requisitos que debe contener y establece los procedimientos mínimos que debe incluir.',
      icon: 'tabler:list-check',
    },
    {
      title: 'Definir la política preventiva',
      description: 'Define la política preventiva de la empresa y su modelo de organización.',
      icon: 'tabler:flag',
    },
    {
      title: 'Planificar e implantar el sistema',
      description:
        'Planifica las actuaciones para implantar el sistema y, posteriormente, implanta, mantiene y mejora continuamente el sistema de gestión.',
      icon: 'tabler:route',
    },
    {
      title: 'Lograr la certificación y auditar el sistema',
      description:
        'Conoce cómo se audita el sistema de gestión de seguridad y salud laboral y las especificaciones de la norma, y orienta los esfuerzos hacia la certificación o registro del SGSST por una organización externa.',
      icon: 'tabler:certificate',
    },
  ],
  audience: [
    {
      title: 'Auditores',
      description:
        'Profesionales que han hecho de la auditoría su profesión o una parte importante de su actividad y aspiran a que se les reconozca su competencia como auditor.',
      icon: 'tabler:user-star',
    },
    {
      title: 'Profesionales del SGSST',
      description:
        'Profesionales capaces del diseño, implantación y mantenimiento de un sistema de gestión de SST aplicable a todo tipo de organizaciones y compatible con otros sistemas de gestión, que actúan como representantes de la dirección, auditores internos y corresponsables en las auditorías de certificación.',
      icon: 'tabler:clipboard-check',
    },
    {
      title: 'Profesionales del medio ambiente',
      description:
        'Consultores y asesores ambientales, gerentes y directores de medio ambiente, y responsables y técnicos de medio ambiente.',
      icon: 'tabler:leaf',
    },
    {
      title: 'Directores de operaciones y organización',
      description: 'Profesionales en general con responsabilidad sobre la dirección de operaciones y la organización.',
      icon: 'tabler:briefcase',
    },
    {
      title: 'Responsables y técnicos de prevención',
      description: 'Profesionales dedicados a la prevención en materia de seguridad y salud en el trabajo.',
      icon: 'tabler:shield-check',
    },
    {
      title: 'Auditores con experiencia actualizada',
      description:
        'Profesionales con experiencia y conocimiento actualizado de las prácticas de auditoría y con capacidad para aplicar los conocimientos necesarios para la ejecución de auditorías por medio del desarrollo y mantenimiento de Sistemas de Gestión.',
      icon: 'tabler:search',
    },
  ],
  categoriesIntro:
    'Para determinar el cumplimiento de los requisitos de competencia como <strong>PMA™ Auditor</strong>, se han desarrollado dos (02) certificaciones:',
  categories: [
    {
      title: 'PMA™ Auditor Certificado en Sistemas de Gestión de Seguridad y Salud en el Trabajo',
      description:
        'Disponible para aquellos individuos que realizan auditorías de sistemas de gestión de seguridad y salud ocupacional, según las especificaciones definidas en la ISO 45001.',
      icon: 'tabler:award',
    },
    {
      title: 'PMA™ Auditor Júnior',
      description:
        '<p>Aquellos candidatos sin experiencia pueden optar a un certificado provisional PMA™ Auditor Júnior y para ello deberán reunir los siguientes requisitos:</p><ul class="ml-5 mt-2 list-disc space-y-1"><li>Titulación universitaria o equivalente y/o titulación técnica de nivel superior reconocida oficialmente como tal.</li><li>Haber recibido un curso de formación en Sistemas de Gestión acorde a la certificación (SGSST), adquiridos a través de 120 horas de formación y dentro de un período de tres años previos a la fecha de su solicitud de certificación.</li><li>Haber aprobado un curso de auditorías reconocido por el Programa de Certificación PMA™ siguiendo el esquema de conocimientos para la certificación PMA™ Auditor Certificado.</li></ul>',
      icon: 'tabler:certificate',
    },
  ],
  categoryRequirements: [
    {
      number: '01',
      title: 'Experiencia profesional',
      requirements: ['Tener un total de cuatro (04) años de experiencia laboral full time.'],
      icon: 'tabler:briefcase-2',
    },
    {
      number: '02',
      title: 'Experiencia en Auditoría',
      intro: 'La experiencia en auditoría comprende los siguientes aspectos:',
      requirements: [
        'Dos años de experiencia full time como auditor en Sistemas de Gestión de Seguridad y Salud en el Trabajo (SGSST) completos (por ejemplo, auditorías internas a SGSST completos, auditorías completas de segunda parte y certificación de tercera parte).',
        'Haber realizado un mínimo de cuatro (04) auditorías a sistemas de gestión completos en los últimos 3 años, de acuerdo a las directrices de la norma ISO 45001 o una norma alternativa que se acepte como equivalente. Al menos una auditoría debe haberse completado dentro de los últimos 12 meses.',
        'La duración total de las auditorías no debe ser menor a 20 días. De los días presentados, un mínimo de 15 días deben ser realizados en las instalaciones del auditado. Un día de auditoría no podrá ser inferior a 6 horas.',
        'La actividad de auditoría deberá incluir revisión de documentos, preparación de la auditoría, realización de la auditoría en las instalaciones del auditado y reportes de las auditorías.',
        'Se aceptarán auditorías online como sustituto de las auditorías en las instalaciones del auditado, es decir, que hayan usado herramientas de comunicación síncrona (servicios de videoconferencia online, transmisión de archivos, documentos y registros, chat o mensajería, etc.), siempre que haya habido un nivel de interacción con el auditado similar al que ocurriría en una auditoría in situ.',
        'El personal de certificación verificará toda la experiencia en auditorías presentada en los registros de auditorías (Audit log). La verificación puede ser suministrada por el director del programa de auditoría, el equipo auditor líder, el auditado u otro auditor del equipo. Aquellas auditorías que no puedan ser verificadas no serán consideradas en el proceso de certificación.',
      ],
      note: 'Asegúrate de incluir información detallada de las auditorías que realizas y de las personas que podemos contactar para realizar esa verificación.',
      icon: 'tabler:file-search',
    },
    {
      number: '03',
      title: 'Entrenamiento como Auditor',
      intro:
        'Haber aprobado un curso de Auditor y/o Auditor Líder, adquirido a través de 40 horas de formación y dentro de un período de tres años previos a la fecha de su solicitud de certificación.',
      requirements: [
        'El curso de auditorías deberá haber contribuido preferentemente a desarrollar los conocimientos y competencias definidos en el ítem “Elementos de capacitación y experiencia relevantes en salud y seguridad”.',
        'Todas las calificaciones presentadas deben estar acompañadas por evidencias documentadas y/o pruebas objetivas de haber tomado la capacitación.',
      ],
      icon: 'tabler:school',
    },
    {
      number: '04',
      title: 'Elementos de capacitación y experiencia relevantes en salud y seguridad',
      intro: 'La experiencia y la capacitación pertinentes comprenden aspectos como:',
      requirements: [
        'Identificación, clasificación y categorización de aspectos e impactos ambientales, así como de peligros y riesgos de salud y seguridad en el trabajo.',
        'Conocimiento de la legislación y normatividad local relacionada con la seguridad y los requisitos derivados de estas, que permita identificar las exigencias de los SGSST en materia de legislación y/o la aplicación de prácticas profesionales de auditoría de salud y seguridad.',
        'Comprensión de las técnicas y herramientas de gestión de seguridad y salud ocupacional utilizadas en las organizaciones privadas y gubernamentales para establecer y evaluar objetivamente sus SGSST.',
        'Competencias técnicas en seguridad y salud ocupacional, como análisis y gestión de riesgos, efectos en la salud relacionados con el trabajo, gestión de servicios y programas de higiene ocupacional, legislación y gestión empresarial, prevención y control de riesgos ocupacionales, reconocimiento, evaluación y control de agentes químicos, físicos y biológicos, salud ocupacional y promoción de la salud, estadística, epidemiología y ergonomía.',
        'Comprensión del diseño y puesta en marcha de sistemas de gestión, así como de la documentación del sistema, los procedimientos de auditoría, procesos y técnicas para dar cumplimiento a la norma ISO 45001.',
      ],
      icon: 'tabler:list-check',
    },
  ],
  categoryNotes: [],
  examBoardDescription:
    'La Junta de Exámenes de la Academia PMA™ establece las directrices y estándares de los exámenes, verifica su cumplimiento, coordina con expertos, salvaguarda el nivel de dificultad y complejidad de las pruebas y promueve la transparencia y seguridad de los procesos de examen.',
  knowledgeScheme: {
    description:
      'El examen cumple plenamente los requisitos del Programa de Certificación Profesional en Medio Ambiente (PMA™). El examen abarca los siguientes ámbitos de competencia:',
    courses: [
      {
        title: 'Introducción al Sistema de Gestión de la Salud y Seguridad en el Trabajo (SST) y Perfil del Auditor',
        description:
          'Explica los conceptos de la salud y seguridad en el trabajo, los antecedentes de la Norma Internacional ISO 45001, el objetivo de un Sistema de Gestión de la SST, el modelo planear–hacer–verificar–actuar, así como el alcance del sistema.',
        units: [
          'Conceptos de la salud y conceptos de auditorías de Sistemas de SST',
          'Introducción al Sistema de Seguridad en el Trabajo',
          'Gestión de SST: Sistemas de Gestión de SST – requisitos ISO 45001:2018',
          'Perfil del Auditor',
        ],
      },
      {
        title: 'Planificación del Sistema de Gestión de la SST y su Auditoría',
        description:
          'Describe el requisito de planificación, incluyendo las acciones para abordar riesgos y oportunidades, la identificación de peligros, la evaluación de riesgos y oportunidades para la SST y para el Sistema de Gestión, los objetivos de la SST y su planificación para lograrlos.',
        units: [
          'Planificación de Sistema de Gestión de la Salud y Seguridad en el Trabajo',
          'Planificación y preparación de la auditoría',
        ],
      },
      {
        title: 'Apoyo y Operación del Sistema de Gestión de la SST y Realización de la Auditoría',
        description:
          'Describe los requisitos de apoyo y operación para explicar los recursos, la competencia, la comunicación, la información, el planeamiento y control operacional, eliminar peligros y reducir riesgos para la SST, las compras, los contratistas y la preparación y respuesta ante emergencias.',
        units: [
          'Apoyo: Recursos, competencia, toma de conciencia, comunicación e información',
          'Operación: Planeamiento y control operacional',
          'Proceso de auditoría del Sistema de Gestión de la SST',
        ],
      },
      {
        title: 'Revisión y Mejora del Sistema de Gestión de la SST y Preparación del Informe de Auditoría',
        description:
          'Explica los requisitos para la revisión y mejora del Sistema de Gestión de la SST, así como las herramientas de evaluación del desempeño y cumplimiento, las auditorías internas junto con su programa, la revisión por la dirección, las no conformidades, las acciones correctivas y la mejora continua.',
        units: ['Revisión y mejora del Sistema de Gestión de la SST', 'Elaboración del informe de Auditoría'],
      },
    ],
  },
};
