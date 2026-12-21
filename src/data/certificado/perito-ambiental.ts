import type { CertificateProgramData } from '~/types/certificado';

const name = 'Certificado PMA™ Perito Ambiental Certificado';

export const certificadoPeritoAmbiental: CertificateProgramData = {
  name,
  metadata: {
    title: 'Certificado PMA™ Perito Ambiental',
    description:
      'Conviértete en Perito Ambiental Certificado. Realiza diagnósticos y pericias ambientales, valora daños ambientales e interpreta los resultados conforme a las normas legales aplicables.',
    keywords:
      'certificado PMA, perito ambiental, peritaje ambiental, perito judicial, pericia ambiental, daño ambiental, informe pericial, evaluación socioambiental, certificación profesional',
    ogImage: {
      src: '~/assets/images/certificados/fvi_perito-ambiental_hero.webp',
      alt: 'Certificado PMA™ Perito Ambiental Certificado — Fondo Verde Institute',
    },
  },
  hero: {
    tagline: 'Certificado PMA™',
    title: 'Perito Ambiental <span class="text-secondary">Certificado</span>',
    subtitle:
      'La pericia ambiental requiere profesionales capaces de evaluar los procesos del medio físico y <strong>aportar prueba científica y técnica al proceso judicial</strong>',
    image: {
      src: '~/assets/images/certificados/fvi_perito-ambiental_hero.webp',
      alt: 'Certificado PMA™ Perito Ambiental Certificado — Fondo Verde Institute',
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
    heading: 'La pericia ambiental requiere profesionales capaces de evaluar los procesos del medio físico',
    highlight: 'y aportar prueba científica y técnica al proceso judicial',
    paragraphs: [
      'Esta certificación está dirigida a profesionales de distintas disciplinas especializados en temas vinculados al medio ambiente y los recursos naturales, actualizados en mecanismos novedosos que los certifiquen para colaborar en las labores de evaluación, valoración y auditoría socioambiental requeridas por la Fiscalía.',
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
      title: 'Analizar los procesos del medio físico',
      description:
        'Analiza los procesos e interacciones del medio físico y sus sistemas interrelacionados que impactan en el medio ambiente, desde un paradigma interdisciplinario de ciencia crítica y fundamentalmente práctica, para desarrollar con todas las garantías un informe pericial completo.',
      icon: 'tabler:microscope',
    },
    {
      title: 'Aportar en la actuación técnica y las propuestas de solución',
      description:
        'Aporta en la actuación técnica para una correcta evaluación científica y elaboración de propuestas de solución, que conduzca a la obtención de una prueba pericial válida y sostenible para aquellos casos que lleguen a la vía judicial.',
      icon: 'tabler:target',
    },
    {
      title: 'Evaluar impactos y sus consecuencias',
      description:
        'Evalúa los procesos e interacciones del medio físico y sus sistemas interrelacionados que impactan al medio ambiente, así como sus consecuencias sociales y económicas.',
      icon: 'tabler:chart-line',
    },
    {
      title: 'Valorar y cuantificar daños ambientales',
      description:
        'Valora y cuantifica los daños ambientales ocasionados, que en muchos casos son la prueba fundamental e irremplazable para determinar el éxito o fracaso de una demanda o defensa legal en un caso ambiental.',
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
        'Contribuye al fortalecimiento teórico, metodológico e instrumental de proyectos de investigación vinculados a la Pericia Científica como prueba fundamental e irremplazable para determinar el éxito o fracaso de una demanda o de una defensa legal en un reclamo ambiental.',
      icon: 'tabler:book-2',
    },
  ],
  audience: [
    {
      title: 'Funcionarios públicos y profesionales ambientales',
      description:
        'Funcionarios públicos que colaboran en las labores de evaluación, valoración y auditoría socioambiental requeridas por la Fiscalía, y profesionales especializados en ramas ambientales y sociales.',
      icon: 'tabler:building-bank',
    },
    {
      title: 'Auxiliares de justicia',
      description:
        'Auxiliares de justicia que puedan ayudar a dirimir cuestiones que van más allá de los conocimientos de las leyes, por ser temas técnico-científicos de una especialidad que demanda un entrenamiento de profesionales con diversas formaciones.',
      icon: 'tabler:gavel',
    },
    {
      title: 'Expertos ambientales',
      description:
        'Expertos ambientales que deseen obtener un certificado que les permita tener una opinión experta sobre los posibles perjuicios que pudieran haber causado o causar empresas, productores o el estado nacional, regional o provincial, o cuando sus abogados defensores necesiten un acompañamiento técnico en juicio.',
      icon: 'tabler:leaf',
    },
    {
      title: 'Profesionales de disciplinas afines',
      description:
        'Abogados, químicos, geólogos, biólogos, ecólogos, bioquímicos, economistas, sociólogos, ingenieros y demás disciplinas relacionadas con las ciencias ambientales, que requieren una formación específica que permita el entendimiento mediante un lenguaje común para lograr eficacia en la obtención de la prueba necesaria y su uso eficiente en el caso.',
      icon: 'tabler:certificate',
    },
  ],
  categoriesIntro:
    'El Programa de Certificación PMA™ acredita las siguientes categorías para profesionales de distintas disciplinas especializados en temas vinculados al medio ambiente y recursos naturales:',
  categories: [
    {
      title: 'PMA™ Perito Ambiental Certificado',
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
        'Dos años de experiencia full time como perito judicial o perito de parte en asuntos ambientales y/o en procesos en que haya intervenido como perito. La experiencia es obligatoria para todos los solicitantes y se basa en la categoría de licencia/certificación que está solicitando.',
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
        'El curso de peritaje deberá haber contribuido preferentemente a desarrollar los conocimientos y competencias definidos en el ítem “Elementos de capacitación y experiencia relevantes del perito ambiental”.',
        'Todas las calificaciones presentadas deben estar acompañadas por evidencias documentadas y/o pruebas objetivas de haber tomado la capacitación.',
      ],
      icon: 'tabler:school',
    },
    {
      number: '04',
      title: 'Elementos de capacitación y experiencia relevantes en gestión ambiental',
      intro: 'La experiencia y la capacitación pertinentes comprenden aspectos como:',
      requirements: [
        'Conocimientos específicos en medio ambiente, que ayuden a determinar la gravedad y las características de las afecciones ambientales y cuyos resultados se plasman en el informe pericial.',
        'Competencias técnicas para peritar y evaluar alteraciones, agresiones y daños ambientales con fines informativos o jurídicos que sirvan de base para fallos judiciales.',
        'Comprensión del diseño y puesta en marcha del sistema de gestión medioambiental, tomando como referencia factores ambientales como la contaminación del agua, del aire y de residuos sólidos, la contaminación acústica y la lumínica o el riesgo ambiental.',
        'Capacidad de gestionar el medio ambiente, proponer un plan de mejora y ponerlo en marcha o peritar las infracciones.',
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
