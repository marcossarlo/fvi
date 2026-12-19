import type { CertificateProgramData } from '~/types/certificado';

const name = 'Certificado PMA™ Auditor en Sistemas de Gestión Ambiental (SGA) ISO 14001';

export const certificadoAuditorSGAISO14001: CertificateProgramData = {
  name,
  metadata: {
    title: 'Certificado PMA™ Auditor en SGA ISO 14001',
    description:
      'Conviértete en Auditor en Sistemas de Gestión Ambiental (SGA) ISO 14001. Diseña, implanta y mantiene sistemas de gestión ambiental y evalúa auditorías conforme a la norma.',
    keywords:
      'certificado PMA, auditor SGA, ISO 14001, sistemas de gestión ambiental, auditoría ambiental, certificación profesional, gestión ambiental, sostenibilidad, auditor interno',
    ogImage: {
      src: '~/assets/images/certificados/fvi_auditor-sistemas-gestion-ambiental-iso-14001.webp',
      alt: 'Certificado PMA™ Auditor en Sistemas de Gestión Ambiental (SGA) ISO 14001 — Fondo Verde Institute',
    },
  },
  hero: {
    tagline: 'Certificado PMA™',
    title: 'Auditor en Sistemas de Gestión Ambiental (SGA) <span class="text-secondary">ISO 14001</span>',
    subtitle:
      'La gestión ambiental requiere auditores capaces de evaluar sistemas de gestión <strong>conforme a la norma ISO 14001</strong>',
    image: {
      src: '~/assets/images/certificados/fvi_auditor-sistemas-gestion-ambiental-iso-14001.webp',
      alt: 'Certificado PMA™ Auditor en Sistemas de Gestión Ambiental (SGA) ISO 14001 — Fondo Verde Institute',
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
    heading: 'La gestión ambiental requiere auditores capaces de evaluar sistemas de gestión',
    highlight: 'conforme a la norma ISO 14001',
    paragraphs: [
      'Esta certificación está dirigida a auditores y profesionales capaces de diseñar, implantar y mantener un sistema de gestión ambiental, y de aplicar los conocimientos necesarios para la ejecución de auditorías por medio del desarrollo y mantenimiento de Sistemas de Gestión.',
      'El examen abarca la introducción al SGA y el perfil del auditor, la planificación del SGA y su auditoría, el apoyo y la operación, y la revisión, mejora y elaboración del informe de auditoría.',
    ],
  },
  whyCertification: [
    {
      title: 'Diseñar, implantar y mantener un SGA',
      description:
        'Desarrolla un sistema de gestión ambiental en organizaciones de cualquier tamaño y actúa como representante de la dirección, auditor interno y corresponsable en las auditorías de certificación.',
      icon: 'tabler:clipboard-check',
    },
    {
      title: 'Conocer la ciencia y tecnología ambiental',
      description:
        'Adquiere conocimientos de la ciencia y la tecnología ambiental para fundamentar la gestión y la auditoría del sistema.',
      icon: 'tabler:school',
    },
    {
      title: 'Identificar y asesorar sobre mejoras',
      description: 'Identifica y asesora sobre los aspectos técnicos y ambientales de mejora de las operaciones.',
      icon: 'tabler:bulb',
    },
    {
      title: 'Aplicar estándares y regulaciones',
      description: 'Aplica los correspondientes estándares, guías, regulaciones, leyes y códigos prácticos.',
      icon: 'tabler:scale',
    },
    {
      title: 'Aplicar sistemas de gestión estandarizados',
      description: 'Aplica los sistemas de gestión estandarizados en las organizaciones.',
      icon: 'tabler:settings',
    },
    {
      title: 'Gestionar la auditoría de primera parte',
      description: 'Desarrolla la habilidad de gestionar el proceso de auditoría de primera parte.',
      icon: 'tabler:search',
    },
    {
      title: 'Integrar calidad, seguridad y medio ambiente',
      description:
        'Adquiere conocimientos de los sistemas de calidad, seguridad y su posible integración con el medio ambiente.',
      icon: 'tabler:layout-grid',
    },
    {
      title: 'Conocer los sistemas de gestión ambiental integrados',
      description:
        'Comprende la integración de los sistemas de gestión ambiental con otros sistemas de gestión de la organización.',
      icon: 'tabler:shield-check',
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
      title: 'Profesionales del SGA',
      description:
        'Profesionales capaces del diseño, implantación y mantenimiento de un sistema de gestión ambiental en organizaciones de cualquier tamaño, que actúan como representantes de la dirección, auditores internos y corresponsables en las auditorías de certificación.',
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
      description: 'Profesionales en general dedicados a la prevención en sus organizaciones.',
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
      title: 'PMA™ Auditor Certificado en Sistemas de Gestión Ambiental',
      description:
        'Disponible para aquellos individuos que realizan auditorías de sistemas de gestión ambiental implantados según la Norma ISO 14001.',
      icon: 'tabler:award',
    },
    {
      title: 'PMA™ Auditor Júnior',
      description:
        '<p>Aquellos candidatos sin experiencia pueden optar a un certificado provisional PMA™ Auditor Júnior y para ello deberán reunir los siguientes requisitos:</p><ul class="ml-5 mt-2 list-disc space-y-1"><li>Titulación universitaria o equivalente y/o titulación técnica de nivel superior reconocida oficialmente como tal.</li><li>Haber recibido un curso de formación en Sistemas de Gestión acorde a la certificación (SGA), adquiridos a través de 120 horas de formación y dentro de un período de tres años previos a la fecha de su solicitud de certificación.</li><li>Haber aprobado un curso de auditorías reconocido por el Programa de Certificación PMA™ siguiendo el esquema de conocimientos para la certificación PMA™ Auditor Certificado.</li></ul>',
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
        'Dos años de experiencia full time como auditor de Sistemas de Gestión Ambiental (SGA) completos (por ejemplo, auditorías internas a SGA completos, auditorías completas de segunda parte y certificación de tercera parte).',
        'Haber realizado un mínimo de cuatro (04) auditorías a sistemas de gestión completos en los últimos 3 años, de acuerdo a las directrices de la norma ISO 14001 o una norma alternativa que se acepte como equivalente. Al menos una auditoría debe haberse completado dentro de los últimos 12 meses.',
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
        'El curso de auditorías deberá haber contribuido preferentemente a desarrollar los conocimientos y competencias definidos en el ítem “Elementos de capacitación y experiencia relevantes en gestión ambiental”.',
        'Todas las calificaciones presentadas deben estar acompañadas por evidencias documentadas y/o pruebas objetivas de haber tomado la capacitación.',
      ],
      icon: 'tabler:school',
    },
    {
      number: '04',
      title: 'Elementos de capacitación y experiencia relevantes en gestión ambiental',
      intro: 'La experiencia y la capacitación pertinentes comprenden aspectos como:',
      requirements: [
        'Identificación de aspectos e impactos ambientales y su valoración para determinar su significancia.',
        'Conocimiento de la legislación y normatividad ambiental local y los requisitos derivados de estas, que permita identificar las exigencias de los sistemas de gestión ambiental en materia de legislación.',
        'Comprensión de las técnicas y herramientas de gestión ambiental utilizadas en las organizaciones privadas y gubernamentales para establecer y evaluar objetivamente sus SGA.',
        'Disponer de un marco adecuado de las Ciencias y Tecnologías del Medio Ambiente que permita al auditor entender la problemática asociada al uso de los recursos naturales y la energía, la conservación ambiental y las externalidades de la producción y sus impactos, así como los comportamientos humanos, sociales y organizacionales implicados.',
        'Conocimiento acerca de los aspectos técnicos y ambientales de las operaciones que permita al auditor entender la problemática asociada al diseño del producto, la ingeniería de materiales y la gestión de los procesos, tanto en su vertiente tecnológica como económica, organizacional y social.',
        'Comprensión del diseño y puesta en marcha de sistemas de gestión, así como de la documentación del sistema, los procedimientos de auditoría, procesos y técnicas para dar cumplimiento a la norma ISO 14001.',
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
        title: 'Introducción al SGA y Perfil del Auditor',
        description:
          'Explica los antecedentes de la Norma Internacional ISO 14001, el objetivo de un Sistema de Gestión Ambiental (SGA), el modelo planear–hacer–verificar–actuar, así como el alcance del SGA. Aprenderás los conceptos de las auditorías del SGA y cómo debe ser el perfil de los auditores.',
        units: [
          'Introducción al Sistema de Gestión Ambiental',
          'Sistemas de Gestión Ambiental – requisitos ISO 14001:2015',
          'Conceptos de auditorías de Sistemas de Gestión Ambiental',
          'Perfil del Auditor del SGA',
        ],
      },
      {
        title: 'Planificación del SGA y su Auditoría',
        description:
          'Describe el requisito de planificación, incluyendo las acciones para abordar riesgos y oportunidades, los aspectos ambientales, metodologías para identificación y evaluación, requisitos, objetivos ambientales y su planificación. También se describen los elementos necesarios para la planificación y preparación de la auditoría del SGA.',
        units: ['Planificación de Sistemas de Gestión Ambiental', 'Planificación y preparación de la auditoría'],
      },
      {
        title: 'Apoyo y Operación del SGA y Realización de la Auditoría',
        description:
          'Describe los requisitos de apoyo y operación, para explicar los recursos, la competencia, la toma de conciencia, la comunicación, la información, el planeamiento y control operacional y la preparación y respuesta ante emergencias. Además, se explican los pasos de las auditorías del SGA.',
        units: [
          'Apoyo: Recursos, competencia, toma de conciencia, comunicación e información',
          'Operación: Planeamiento y control operacional',
          'Proceso de auditoría del SGA',
        ],
      },
      {
        title: 'Revisión y Mejora del SGA y Preparación del Informe de Auditoría',
        description:
          'Explica los requisitos para revisión y mejora del SGA, así como las herramientas de evaluación del desempeño y cumplimiento, las auditorías internas, su programa, la revisión por la dirección, las no conformidades, las acciones correctivas y la mejora continua. La metodología para la preparación de los resultados de la auditoría y la realización del informe correspondiente.',
        units: ['Revisión y mejora del Sistema de Gestión Ambiental', 'Elaboración del informe de Auditoría'],
      },
    ],
  },
};
