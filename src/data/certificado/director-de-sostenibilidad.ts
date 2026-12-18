import type { CertificateProgramData } from '~/types/certificado';

const name = 'Certificado PMA™ Director de Sostenibilidad Certificado';

export const certificadoDirectorDeSostenibilidad: CertificateProgramData = {
  name,
  metadata: {
    title: 'Certificado PMA™ Director de Sostenibilidad',
    description:
      'Conviértete en Director de Sostenibilidad. Lidera la transformación empresarial hacia prácticas sostenibles y logra un impacto ecológico positivo.',
    keywords:
      'certificado PMA, director de sostenibilidad, certificación profesional, liderazgo verde, transformación sostenible, gestión ambiental, sostenibilidad empresarial, ESG, sustentabilidad',
    ogImage: {
      src: '~/assets/images/certificados/fvi_director-sostenibilidad_hero.webp',
      alt: 'Certificado PMA™ Director de Sostenibilidad — Fondo Verde Institute',
    },
  },
  hero: {
    tagline: 'Certificado PMA™',
    title: 'Director de Sostenibilidad <span class="text-secondary">Certificado</span>',
    subtitle:
      'Exámenes independientes y neutrales que aumentan el valor de tu experiencia ambiental y generan confianza en la industria.',
    image: {
      src: '~/assets/images/certificados/fvi_director-sostenibilidad_hero.webp',
      alt: 'Certificado PMA™ Director de Sostenibilidad — Fondo Verde Institute',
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
  facultyIds: ['loraine-giraud'],
  presentation: {
    facultyId: 'loraine-giraud',
    name: 'Loraine Giraud Dra.',
    role: 'Examinadora principal',
    heading: 'Exámenes independientes y neutrales que aumentan el valor de tu experiencia ambiental',
    highlight: 'y generan confianza en la industria',
    paragraphs: [
      'Fondo Verde es un proveedor de servicios de certificación profesional reconocido a nivel internacional. Sus certificados son una prueba de especialización altamente respetada.',
      'La adecuación de los procesos de certificación profesional a la normativa ISO 17024 constituye un currículo de prestigio nacional e internacional que se mantiene en permanente perspectiva de crecimiento.',
    ],
  },
  whyCertification: [
    {
      title: 'Comprender la sostenibilidad',
      description:
        'Conoce sus fundamentos, métodos, sistemas, conceptos y herramientas de gestión, y cómo medirla mediante diferentes técnicas.',
      icon: 'tabler:book-2',
    },
    {
      title: 'Dirigir la transformación del negocio',
      description:
        'Sitúa la sostenibilidad en el centro del propósito de la empresa y gestiona su desempeño sostenible a largo plazo.',
      icon: 'tabler:building-community',
    },
    {
      title: 'Analizar y anticipar',
      description:
        'Analiza y predice el presente y el futuro de la empresa y evalúa su efecto sobre la salud del medio ambiente, en particular su entorno inmediato.',
      icon: 'tabler:chart-line',
    },
    {
      title: 'Integrar prácticas ecológicas',
      description: 'Incorpora prácticas ecológicas en las actividades y procesos comerciales de la empresa.',
      icon: 'tabler:leaf',
    },
    {
      title: 'Establecer una hoja de ruta',
      description:
        'Define una hoja de ruta de sostenibilidad realista, con políticas y directrices claras para cumplir los objetivos de la empresa.',
      icon: 'tabler:route',
    },
    {
      title: 'Monitorear los procesos',
      description:
        'Monitorea y evalúa producción, fabricación y logística en relación con la sostenibilidad y el cumplimiento de las regulaciones.',
      icon: 'tabler:clipboard-check',
    },
    {
      title: 'Definir objetivos',
      description: 'Define una nueva plataforma de sostenibilidad y sus objetivos clave.',
      icon: 'tabler:target-arrow',
    },
    {
      title: 'Liderar programas de sostenibilidad',
      description:
        'Colabora con equipos multifuncionales, implementa planes de acción, mide el desempeño y entrega resultados estratégicos.',
      icon: 'tabler:users-group',
    },
  ],
  audience: [
    {
      title: 'Profesionales',
      description:
        'Personas que buscan convertirse en Directores de Sostenibilidad (CSO) para liderar, diseñar y ejecutar estrategias de desarrollo sostenible en una organización.',
      icon: 'tabler:briefcase-2',
    },
    {
      title: 'Directores',
      description: 'Responsables de establecer la agenda y estrategia de sostenibilidad de sus empresas.',
      icon: 'tabler:user-star',
    },
    {
      title: 'Ejecutivos',
      description: 'Responsables de ejecutar la agenda y estrategia de sostenibilidad de sus empresas.',
      icon: 'tabler:users',
    },
    {
      title: 'Consultores y emprendedores',
      description: 'Profesionales enfocados en sostenibilidad.',
      icon: 'tabler:bulb',
    },
    {
      title: 'Responsables y directivos',
      description:
        'Personas con experiencia en prácticas de sostenibilidad ambiental y social en un entorno empresarial.',
      icon: 'tabler:building',
    },
    {
      title: 'Técnicos y profesionales',
      description:
        'Personas que requieren una certificación que les habilite para aplicar modelos de sostenibilidad en empresas, organizaciones y equipos.',
      icon: 'tabler:certificate',
    },
  ],
  categoriesIntro:
    'Para determinar el cumplimiento de los requisitos de competencia como <strong>PMA™ Director de Sostenibilidad Certificado</strong>, se han desarrollado dos (02) certificaciones:',
  categories: [
    {
      title: 'PMA™ Director de Sostenibilidad Certificado',
      description:
        'Disponible para personas cualificadas y profesionales capaces de liderar prácticas sostenibles en los negocios y la industria.',
      icon: 'tabler:award',
    },
    {
      title: 'PMA™ Adjunto a Dirección de Sostenibilidad',
      description:
        '<p>Los solicitantes que no cumplen los requisitos de experiencia pueden ser elegibles para una licencia PMA™ Adjunto a Dirección de Sostenibilidad. Para ello deberán reunir los siguientes requisitos:</p><ul class="ml-5 mt-2 list-disc space-y-1"><li>Demostrar que la formación académica coincide con la categoría en la que solicita la inscripción.</li><li>Haber recibido un curso de capacitación académica en gestión sostenible/ESG, que implique desarrollar nuevos enfoques y estrategias de sostenibilidad y orientarse al cumplimiento de las regulaciones, adquirido a través de 100 horas de formación dentro de un período de tres años previo a la fecha de su solicitud de certificación.</li></ul>',
      icon: 'tabler:certificate',
    },
  ],
  categoryRequirements: [
    {
      number: '01',
      title: 'Experiencia profesional',
      intro:
        'Los candidatos deberán cumplir con estrictos requisitos de competencia para la gestión de la sostenibilidad desde una perspectiva de responsabilidad social y medioambiental aplicada a los procesos de gestión empresarial.',
      requirements: [
        'Tener una orientación empresarial y de procesos, especialmente en el rol de ejecutivo de ESG.',
        'Haber completado al menos dos (02) años de experiencia relevante gestionando objetivos de sostenibilidad.',
      ],
      icon: 'tabler:briefcase-2',
    },
    {
      number: '02',
      title: 'Experiencia como profesional de la sostenibilidad',
      intro: 'La experiencia como profesional de la sostenibilidad comprende los siguientes aspectos:',
      requirements: [
        'Disponer de práctica en la gestión del impacto de una empresa u organización desde el punto de vista social, medioambiental y económico, o haber garantizado la aplicación práctica de los principios de sostenibilidad en ella.',
        'Tener experiencia en desarrollar, supervisar e informar sobre las políticas, el desempeño y los informes ambientales, de las partes interesadas y de gobernanza de las empresas u organizaciones.',
        'Haber formado parte de equipos, proyectos o departamentos que hayan implementado acciones para mejorar la sostenibilidad medioambiental y social y el cumplimiento de la normativa, cooperando con otros órganos internos.',
        'Contar con experiencia profesional en sostenibilidad y responsabilidad corporativa, o haber facilitado y acelerado la innovación sostenible dentro de una empresa, proyecto u organización.',
      ],
      note: 'Los solicitantes que no cumplen los requisitos de experiencia pueden ser elegibles para una licencia <strong>PMA™ Adjunto a Dirección de Sostenibilidad</strong>.',
      icon: 'tabler:leaf',
    },
    {
      number: '03',
      title: 'Entrenamiento en Gestión de la Sostenibilidad',
      intro:
        'Haber aprobado un curso en Gestión de la Sostenibilidad/ESG, o en Negocios Sostenibles, Finanzas Sostenibles, Responsabilidad Social Corporativa o Liderazgo Sostenible, o que entre sus temas se hayan tratado cuestiones relacionadas con la sostenibilidad, la crisis climática, la pérdida de biodiversidad, los aspectos ESG y los instrumentos, referencias y tendencias para ejecutar, monitorizar y comunicar el impacto sostenible, adquiridos a través de 100 horas de formación y dentro de un período de tres años previos a la fecha de su solicitud de certificación.',
      requirements: [
        'El curso de Gestión de la Sostenibilidad/ESG deberá haber contribuido preferentemente a desarrollar los conocimientos y competencias definidos en el ítem “Elementos de capacitación y experiencia relevantes en gestión de la sostenibilidad”.',
        'Todas las calificaciones presentadas deben estar acompañadas por evidencias documentadas y/o pruebas objetivas de haber recibido la capacitación.',
      ],
      icon: 'tabler:school',
    },
    {
      number: '04',
      title: 'Elementos de capacitación y experiencia relevantes en gestión de la sostenibilidad',
      intro: 'La experiencia y la capacitación pertinentes comprenden aspectos como:',
      requirements: [
        'Disponer de una base sólida en ciencias medioambientales e ingeniería medioambiental y conocimientos de los Objetivos de Desarrollo Sostenible (ODS), con capacidad para infundir conciencia ambiental, conciencia social y gobernanza ética en la organización.',
        'Comprender qué es la sostenibilidad, cuáles son sus fundamentos, métodos, sistemas, conceptos y herramientas para la gestión de la sostenibilidad y cómo se puede medir a través de diferentes técnicas.',
        'Capacidad para demostrar liderazgo intelectual en temas como el cambio climático, la sostenibilidad, las ciudades habitables, etc.',
        'Conocimiento y experiencia en los requisitos para informes de sostenibilidad, por ejemplo, ESG y el Pacto Mundial de las Naciones Unidas.',
        'Entender y definir el liderazgo, la competitividad y la gestión sostenible/ESG (estímulos y contexto), y conocer los instrumentos, referencias y tendencias para ejecutar, monitorizar y comunicar el impacto sostenible.',
        'Capacidad para desarrollar nuevos enfoques y estrategias de sostenibilidad, y apuntar al cumplimiento de las regulaciones.',
        'Amplia experiencia profesional en sostenibilidad y responsabilidad corporativa.',
        'Conocimientos de gestión de partes interesadas, sistemas operativos empresariales y presentación de informes de sostenibilidad corporativa.',
        'Sólida experiencia como dirigente senior y líder de departamentos de medio ambiente en industrias productivas y empresas de servicios, consultoras medioambientales, empresas vinculadas con la gestión de recursos ambientales, empresas de gestión de la energía, investigación y desarrollo, educación ambiental o departamentos públicos encargados de la gestión del territorio y del impacto ambiental.',
        'Conocimientos, competencias y valores necesarios para liderar proyectos de desarrollo sostenible, diseñar estrategias de sostenibilidad en empresas privadas, organismos internacionales y ONG, integrando aspectos sociales y ambientales en su core business, identificar indicadores clave para evaluar estrategias de sostenibilidad y desarrollar estrategias de relacionamiento para comunicarse efectivamente con los diferentes grupos de interés.',
      ],
      icon: 'tabler:list-check',
    },
  ],
  categoryNotes: [
    'El certificado <strong>PMA™ Director de Sostenibilidad Certificado</strong> definitivo se expide cuando la persona con estatus de Adjunto/Asociado reúne la experiencia en gestión Sostenible/ESG y las competencias necesarias para solicitar el upgrade. Dispone de seis años para ello.',
    'La licencia <strong>PMA™ Adjunto a Dirección de Sostenibilidad</strong> solo puede renovarse una vez, al término del tercer año de vigencia.',
    'Para solicitar un upgrade, el candidato debe completar el formulario correspondiente, adjuntar la información adicional requerida y pagar el arancel por cambio de grado.',
    'Quienes no tengan titulación universitaria pueden remitir constancia de egresado o de último año; para solicitar la certificación definitiva deberán contar con esa titulación.',
  ],
  examBoardDescription:
    'La Junta de Exámenes de la Academia PMA™ establece las directrices y estándares de los exámenes, verifica su cumplimiento, coordina con expertos, salvaguarda el nivel de dificultad y complejidad de las pruebas y promueve la transparencia y seguridad de los procesos de examen.',
  knowledgeScheme: {
    description:
      'El examen cumple plenamente los requisitos del Programa de Certificación Profesional en Medio Ambiente (PMA™). El examen abarca los siguientes ámbitos de competencia:',
    courses: [
      {
        title: 'Marco teórico de la sustentabilidad ambiental, Agenda 2030 y Objetivos de Desarrollo Sostenible (ODS)',
        description:
          'Aborda en detalle el concepto de desarrollo sustentable, sus dimensiones y su crítica a través del concepto de sustentabilidad, así como los retos de la Agenda Global 2030 con los 17 Objetivos de Desarrollo Sostenible (ODS) y sus 169 metas en el escenario internacional.',
        units: [
          'Desarrollo sustentable y/o sustentabilidad',
          'La sustentabilidad presenta diversas dimensiones dada su complejidad',
          'Agenda 2030 y Objetivos de Desarrollo Sostenible (ODS)',
        ],
      },
      {
        title: 'Mercados y emprendimientos Socio-Ambientales para la Agenda 2030',
        description:
          'Da a conocer los conceptos básicos de los emprendimientos sociales y ambientales en el marco de la Agenda 2030 y los Objetivos de Desarrollo Sostenible (ODS).',
        units: [
          'Emprendimientos y oportunidades sostenibles, Agenda 2030, ODS, nuevas economías y negocios inclusivos',
          'Caracterización del emprendimiento social',
          'Emprendimientos Ambientales o Eco-emprendimiento',
          'Estrategias, herramientas e inversiones del impacto del emprendimiento socio-ambiental',
        ],
      },
      {
        title: 'Finanzas Ambientales y Sostenibles para alcanzar los ODS',
        description:
          'Examina las nuevas oportunidades y productos financieros que han surgido a partir de la venta de bienes y servicios ambientales bajo la perspectiva de sostenibilidad.',
        units: [
          'Finanzas Ambientales o Verdes',
          'Finanzas Sostenibles',
          'Introducción a las finanzas del carbono',
          'Teoría y práctica del comercio de emisiones',
          'Adaptabilidad a climas extremos y severos',
          'Actores claves en un mercado del carbono',
          'Nuevos horizontes',
        ],
      },
      {
        title: 'Herramientas para la gestión de la Responsabilidad Social. ODS y Empresas B',
        description:
          'Da a conocer las principales herramientas para que pequeñas y medianas organizaciones desarrollen su responsabilidad social y participen, según su medida y escala, en la construcción de un desarrollo más sostenible.',
        units: [
          'Códigos Éticos',
          'Pacto Mundial de las Naciones Unidas y los ODS',
          'Gestión de la RS en pequeñas y medianas organizaciones',
          'Reportes de Sostenibilidad',
          'Sostenibilidad global y el rol de las pymes en Europa',
        ],
      },
    ],
  },
};
