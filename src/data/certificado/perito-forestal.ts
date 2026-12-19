import type { CertificateProgramData } from '~/types/certificado';

const name = 'Certificado PMA™ Perito Forestal Certificado';

export const certificadoPeritoForestal: CertificateProgramData = {
  name,
  metadata: {
    title: 'Certificado PMA™ Perito Forestal',
    description:
      'Conviértete en Perito Forestal Certificado. Realiza diagnósticos y pericias ambientales, valora daños ambientales y elabora informes periciales con base científica y técnica.',
    keywords:
      'certificado PMA, perito forestal, peritaje forestal, perito judicial, pericia ambiental, recursos naturales, bosques, flora, fauna, daño ambiental, informe pericial, certificación profesional',
    ogImage: {
      src: '~/assets/images/certificados/fvi_perito-forestal_hero.webp',
      alt: 'Certificado PMA™ Perito Forestal Certificado — Fondo Verde Institute',
    },
  },
  hero: {
    tagline: 'Certificado PMA™',
    title: 'Perito Forestal <span class="text-secondary">Certificado</span>',
    subtitle:
      'La pericia forestal requiere profesionales capaces de evaluar los ecosistemas forestales y <strong>aportar prueba científica y técnica al proceso judicial</strong>',
    image: {
      src: '~/assets/images/certificados/fvi_perito-forestal_hero.webp',
      alt: 'Certificado PMA™ Perito Forestal Certificado — Fondo Verde Institute',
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
  facultyIds: ['alberto-jimenez'],
  presentation: {
    facultyId: 'alberto-jimenez',
    name: 'Dr. Alberto Jiménez Madrid',
    role: 'Examinador principal',
    heading: 'La pericia forestal requiere profesionales capaces de evaluar los ecosistemas forestales',
    highlight: 'y aportar prueba científica y técnica al proceso judicial',
    paragraphs: [
      'Esta certificación está dirigida a profesionales de distintas disciplinas especializados en recursos naturales renovables, bosque, flora, fauna, agua y suelo, actualizados en mecanismos que los certifiquen para colaborar en las labores de evaluación, valoración y auditoría socioambiental requeridas por la Fiscalía.',
      'El examen abarca la praxis pericial, la elaboración y exposición del dictamen pericial ambiental, y los derechos, deberes y responsabilidades del perito.',
    ],
  },
  whyCertification: [
    {
      title: 'Realizar diagnósticos y pericias ambientales',
      description: 'Desarrolla diagnósticos y pericias ambientales con rigor técnico y científico.',
      icon: 'tabler:search',
    },
    {
      title: 'Asesorar sobre recursos naturales',
      description:
        'Proporciona información, orientación y asesoramiento sobre la gestión de los bosques, la tierra, la vida silvestre y los ecosistemas.',
      icon: 'tabler:bulb',
    },
    {
      title: 'Comprender los ecosistemas y sus disciplinas',
      description:
        'Comprende los complejos ecosistemas naturales, las prácticas silvícolas, la fisiología vegetal, la biología de la vida silvestre, la economía, el derecho, la contabilidad, la geomática, la biometría y otras disciplinas relacionadas.',
      icon: 'tabler:book-2',
    },
    {
      title: 'Elaborar informes periciales completos',
      description:
        'Analiza los procesos e interacciones del medio físico y sus sistemas interrelacionados desde un paradigma interdisciplinario, para desarrollar con todas las garantías un informe pericial completo y una prueba pericial válida y sostenible.',
      icon: 'tabler:file-text',
    },
    {
      title: 'Abordar la gestión forestal',
      description:
        'Aborda la mejora de masas forestales, la gestión de especies invasoras o en peligro de extinción, la quema prescrita, la administración de la venta de madera, el inventario y la tasación, la planificación del uso de la tierra, la gestión de la vida silvestre y los ecosistemas, el análisis de cuencas hidrográficas, la reforestación y el diseño geoespacial.',
      icon: 'tabler:trees',
    },
    {
      title: 'Evaluar procesos e interacciones del medio físico',
      description:
        'Evalúa los procesos e interacciones del medio físico y sus sistemas interrelacionados que impactan al medio ambiente, así como sus consecuencias sociales y económicas.',
      icon: 'tabler:chart-line',
    },
    {
      title: 'Valorar y cuantificar daños ambientales',
      description:
        'Valora y cuantifica los daños ambientales ocasionados, que en muchos casos son la prueba fundamental e irremplazable para determinar el éxito o fracaso de una demanda o defensa legal.',
      icon: 'tabler:scale',
    },
    {
      title: 'Interpretar resultados según las normas legales',
      description:
        'Interpreta los resultados en función de las normas legales aplicables y los sistemas de responsabilidad vigentes para emitir conclusiones técnicas de auxilio forense.',
      icon: 'tabler:gavel',
    },
    {
      title: 'Elaborar planes de recomposición y compensación',
      description:
        'Elabora planes de recomposición, recuperación o compensación, o estima los costos resultantes de los impactos medioambientales para las eventuales indemnizaciones sustitutivas.',
      icon: 'tabler:calculator',
    },
    {
      title: 'Fortalecer proyectos de investigación',
      description:
        'Contribuye al fortalecimiento teórico, metodológico e instrumental de proyectos de investigación vinculados a la Pericia Científica como prueba fundamental e irremplazable para determinar el éxito o fracaso de una demanda o defensa legal.',
      icon: 'tabler:microscope',
    },
  ],
  audience: [
    {
      title: 'Funcionarios públicos',
      description:
        'Funcionarios públicos que colaboran en las labores de evaluación, valoración y auditoría socioambiental requeridas por la Fiscalía.',
      icon: 'tabler:building-bank',
    },
    {
      title: 'Profesionales de ramas ambientales y sociales',
      description:
        'Profesionales especializados en ramas ambientales y sociales con formación actualizada para colaborar en labores de evaluación, valoración y auditoría socioambiental.',
      icon: 'tabler:users-group',
    },
    {
      title: 'Auxiliares de justicia',
      description:
        'Auxiliares de justicia que puedan ayudar a dirimir cuestiones técnicas y científicas que van más allá de los conocimientos de las leyes.',
      icon: 'tabler:gavel',
    },
    {
      title: 'Expertos forestales',
      description:
        'Expertos forestales que deseen obtener un certificado que les permita tener una opinión experta sobre los posibles perjuicios causados por la extracción inadecuada, descontrolada o no conforme a normativa de recursos vegetales del bosque.',
      icon: 'tabler:trees',
    },
    {
      title: 'Profesionales de ciencias forestales o agrarias',
      description:
        'Profesionales dedicados a la explotación forestal y con conocimientos del funcionamiento de la industria maderera, que requieran un certificado acreditado para aportar información en casos de valoración forestal y agraria, evaluación de árboles, planificación de explotación forestal, zonificación y cosechas, economía forestal, gestión de bosques maderables o adquisición de bosques.',
      icon: 'tabler:plant-2',
    },
    {
      title: 'Profesionales de la economía',
      description:
        'Profesionales de distintas disciplinas que atienden problemas relacionados con cuestiones financieras de la madera, como la gestión forestal, el análisis de costos de supresión de incendios forestales, la biometría y la valoración de árboles.',
      icon: 'tabler:chart-bar',
    },
    {
      title: 'Arquitectos, urbanistas y paisajistas',
      description:
        'Arquitectos, urbanistas y paisajistas que deben cumplir con estándares de conservación ambiental al desarrollar proyectos de urbanismo y construcción, y adecuarse a la legislación en materia de vegetación y árboles.',
      icon: 'tabler:building',
    },
    {
      title: 'Ingenieros y profesionales de disciplinas afines',
      description:
        'Ingenieros forestales y ambientales, abogados, químicos, geólogos, biólogos, ecólogos, bioquímicos, economistas, sociólogos y demás profesionales de disciplinas relacionadas con las ciencias ambientales y los recursos naturales que requieren una formación específica para la obtención y uso eficiente de la prueba pericial.',
      icon: 'tabler:certificate',
    },
  ],
  categoriesIntro:
    'El Programa de Certificación PMA™ acredita las siguientes categorías para profesionales de distintas disciplinas especializados en temas vinculados al medio ambiente y recursos naturales:',
  categories: [
    {
      title: 'PMA™ Perito Forestal Certificado',
      description:
        '<p>El Programa de Certificación PMA™ acreditará como Peritos Certificados a profesionales de distintas disciplinas que se hayan especializado en temas vinculados al medio ambiente y recursos naturales y, por lo tanto, estén actualizados en mecanismos novedosos que los certifiquen para:</p><ul class="ml-5 mt-2 list-disc space-y-1"><li>Colaborar en las labores de evaluación, valoración y auditoría socio-ambiental requeridas por la Fiscalía.</li><li>Analizar, evaluar y exponer objetivamente una serie de pruebas o hechos con base en la ciencia y la tecnología, que servirán como base científica a un Juez en el proceso de toma de decisión.</li></ul>',
      icon: 'tabler:award',
    },
    {
      title: 'PMA™ Asistente de Perito Autorizado',
      description:
        '<p>Los solicitantes que no cumplen los requisitos de experiencia pueden ser elegibles para una licencia PMA™ Asistente de Perito Autorizado y para ello deberán reunir los siguientes requisitos:</p><ul class="ml-5 mt-2 list-disc space-y-1"><li>Demostrar que la formación académica que posee coincide con la categoría en la cual solicita la inscripción.</li><li>Haber recibido un curso de capacitación académica de perito judicial o en alguna materia o ciencia de importancia en la resolución de conflictos, adquiridos a través de 100 horas de formación y dentro de un período de tres años previos a la fecha de su solicitud de certificación.</li></ul>',
      icon: 'tabler:certificate',
    },
  ],
  categoryRequirements: [
    {
      number: '01',
      title: 'Experiencia profesional',
      requirements: [
        'Tener una experiencia mínima de cuatro (4) años en actividades relacionadas a la especialidad en la que desea ser aprobado como perito.',
      ],
      icon: 'tabler:briefcase-2',
    },
    {
      number: '02',
      title: 'Experiencia en Peritaje',
      intro: 'La experiencia en peritaje comprende los siguientes aspectos:',
      requirements: [
        'Dos años de experiencia full time como perito judicial o perito de parte en materia forestal y/o en procesos en que haya intervenido como perito. La experiencia es obligatoria para todos los solicitantes y se basa en la categoría de licencia/certificación que está solicitando.',
        'Presentar cuatro resúmenes ejecutivos de informes periciales representativos de su experiencia profesional, sea en procedimientos o contiendas judiciales relacionadas con la regulación legal del medio ambiente y los recursos naturales, acompañados de las referencias correspondientes. La experiencia se debe obtener dentro de un período de 3 años previos a la presentación de su solicitud. No se recibirán documentos ni evidencias del trabajo u otros elementos privados, ya que se entiende que estos se encuentran sometidos a reservas y solo pueden ser emitidos por orden de la autoridad competente.',
      ],
      note: 'Los solicitantes que no cumplen los requisitos de experiencia pueden ser elegibles para una licencia <strong>PMA™ Asistente de Perito Autorizado</strong>. Toda la experiencia reportada debe quedar reflejada en el <strong>Registro de dictámenes y peritajes emitidos</strong> (<a href="https://www.profesionalenmedioambiente.com/docs/Formato-Registro-Peritaje.xlsx" target="_blank" rel="noopener noreferrer" class="font-semibold text-primary underline underline-offset-2">descargar</a>) y será verificada por el personal de certificación.',
      icon: 'tabler:file-search',
    },
    {
      number: '03',
      title: 'Entrenamiento como Perito',
      intro:
        'Cuarenta (40) horas de formación en materia de peritaje que corresponda al objeto del dictamen y a su naturaleza. El entrenamiento se debe obtener dentro de un período de 3 años previos a la presentación de su solicitud.',
      requirements: [
        'El curso de peritaje deberá haber contribuido preferentemente a desarrollar los conocimientos y competencias definidos en el ítem “Elementos de capacitación y experiencia relevantes del perito forestal”.',
        'Todas las calificaciones presentadas deben estar acompañadas por evidencias documentadas y/o pruebas objetivas de haber tomado la capacitación.',
      ],
      icon: 'tabler:school',
    },
    {
      number: '04',
      title: 'Elementos de capacitación y experiencia relevantes del perito forestal',
      intro: 'La experiencia y la capacitación pertinentes comprenden aspectos como:',
      requirements: [
        'Conocimientos específicos en recursos naturales renovables, bosque, flora, fauna, agua y suelo, que ayuden a determinar la gravedad y las características de las alteraciones forestales y cuyos resultados se plasman en el informe pericial.',
        'Competencias técnicas para peritar y evaluar alteraciones, agresiones y daños ambientales dentro y fuera de áreas protegidas y otros terrenos arbolados, con fines informativos o jurídicos que sirvan de base para fallos judiciales.',
        'Comprensión del diseño y puesta en marcha de la gestión forestal sostenible, desde acciones que buscan salvaguardar y mantener los ecosistemas forestales y sus funciones, hasta aquellas que buscan favorecer especies de valor social o económico, o grupos de especies que permitan mejorar la producción de bienes y servicios del bosque.',
        'Capacidad de gestionar el medio ambiente y los recursos naturales, proponer un plan de mejora y ponerlo en marcha o peritar las infracciones.',
        'Comprensión de los aspectos formales que deben considerarse a la hora de elaborar un informe pericial y su grado de detalle, desde la fase de preparación hasta la fase de ratificación en juicio.',
        'Conocer los aspectos de la preparación de un perito para un juicio y los requisitos fundamentales que debe cumplir, además de profundizar en los detalles de la exposición y claves para asegurar la credibilidad del perito.',
      ],
      icon: 'tabler:list-check',
    },
  ],
  categoryNotes: [
    'El <strong>Certificado PMA Perito Certificado™</strong> definitivo será expedido una vez la persona con estatus de Autorizado reúna la experiencia en peritaje y las competencias necesarias para lograr acceder a esta certificación vía un upgrade, para lo cual dispone de 6 años.',
    'La renovación de la licencia <strong>PMA™ Asistente de Perito Autorizado</strong> solo se realizará por una única vez al término del año 3 de su licencia.',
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
        title: 'Conceptos básicos sobre la praxis pericial',
        description:
          'Explica el concepto del Dictamen Pericial y sus funciones, y resalta la importancia de saber incorporar en él saberes técnicos con cierta profundidad y objetividad siguiendo, en el caso de un perito ambiental, el método científico. Esto ayudará al juez a tomar la decisión más justa valorando la prueba pericial conforme a una serie de criterios.',
        units: [
          'Conceptos básicos sobre la praxis del dictamen pericial',
          'El perito',
          'Pericial corporativa',
          'Clases de peritos',
        ],
      },
      {
        title: 'Elaboración del dictamen pericial ambiental',
        description:
          'Revela que a la hora de redactar un informe pericial es primordial tener claro cuál es la función del mismo en el procedimiento judicial. Además, será de gran importancia la metodología que se emplee, la aportación de información que facilite la comprensión y que siempre deben ir apoyadas de pruebas reales que dificulten el que puedan ser rebatidos.',
        units: [
          'Informe pericial',
          'Juramento o promesa',
          'Contenidos del informe pericial',
          'Fases del informe pericial',
        ],
      },
      {
        title: 'Praxis del dictamen pericial',
        description:
          'Aborda la segunda fase de la prueba pericial, aquella que tiene que ver con la intervención del perito en el acto del juicio. Esta parte es igual de importante que la aportación del informe pericial, por lo que es fundamental ir preparados al juicio.',
        units: [
          'Praxis del dictamen pericial',
          'Interrogatorio y preguntas al perito',
          'Preparación, exposición y credibilidad',
          'Defensa en el interrogatorio',
        ],
      },
      {
        title: 'Derechos y deberes del Perito. Responsabilidad y sistema de tachas y recusación',
        description:
          'Identifica cuáles son nuestros derechos y obligaciones fundamentales como perito, las consecuencias de no cumplirlos pueden afectarnos seriamente, tanto económica como laboralmente o incluso ser acusados de algún delito penal. Otro de los temas primordiales que nos interesa conocer es cómo cobra un perito y los tipos de contrato que existen.',
        units: [
          'Derechos del perito',
          'Deberes del perito',
          'Responsabilidad del perito',
          'Tacha y recusación del perito',
        ],
      },
    ],
  },
};
