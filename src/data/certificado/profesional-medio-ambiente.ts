import type { CertificateProgramData } from '~/types/certificado';

const name = 'Certificado PMA™ Profesional en Medio Ambiente (PMA)';

export const certificadoProfesionalMedioAmbiente: CertificateProgramData = {
  name,
  metadata: {
    title: 'Certificado PMA™ Profesional en Medio Ambiente',
    description:
      'Conviértete en Profesional en Medio Ambiente (PMA). Realiza y supervisa evaluaciones ambientales, conoce la ciencia y tecnología ambiental y aplica la evaluación de la sostenibilidad.',
    keywords:
      'certificado PMA, profesional en medio ambiente, PMA, evaluación ambiental, ciencia y tecnología ambiental, sostenibilidad, gestión ambiental, categorías PMA, certificación profesional',
    ogImage: {
      src: '~/assets/images/certificados/fvi_-profesional-medio-ambiente-pma_hero.webp',
      alt: 'Certificado PMA™ Profesional en Medio Ambiente (PMA) — Fondo Verde Institute',
    },
  },
  hero: {
    tagline: 'Certificado PMA™',
    title: 'Profesional en Medio Ambiente <span class="text-secondary">(PMA)</span>',
    subtitle:
      'Los Profesionales en Medio Ambiente (PMA) son la próxima generación de agentes de cambio <strong>hacia una economía sostenible y baja en carbono</strong>',
    image: {
      src: '~/assets/images/certificados/fvi_-profesional-medio-ambiente-pma_hero.webp',
      alt: 'Certificado PMA™ Profesional en Medio Ambiente (PMA) — Fondo Verde Institute',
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
  facultyIds: ['yandy-rodriguez'],
  presentation: {
    facultyId: 'yandy-rodriguez',
    name: 'Yandy Rodríguez, PhD.',
    role: 'Examinador principal',
    heading: 'Los Profesionales en Medio Ambiente (PMA) son la próxima generación de agentes de cambio',
    highlight: 'hacia una economía sostenible y baja en carbono',
    paragraphs: [
      'Los Profesionales en Medio Ambiente (PMA) son la próxima generación de agentes de cambio hacia una economía sostenible y baja en carbono. Esta es la única designación reconocida a nivel de Latinoamérica para profesionales ambientales con conocimientos especializados y/o la capacidad de sintetizar aportes de diversas ramas del conocimiento para brindar su aporte y asesoramiento.',
      'Un Profesional en Medio Ambiente (PMA) es una persona calificada para realizar y/o supervisar una evaluación ambiental. Incluye la evaluación de los riesgos o los impactos pasados sobre los ocupantes de los ecosistemas, lugares de trabajo o residencias ejercidos por agentes físicos, químicos o biológicos a los que pueda producirse exposición.',
    ],
  },
  whyCertification: [
    {
      title: 'Próxima generación de agentes de cambio',
      description:
        'Los Profesionales en Medio Ambiente (PMA) son la próxima generación de agentes de cambio hacia una economía sostenible y baja en carbono.',
      icon: 'tabler:leaf',
    },
    {
      title: 'Designación reconocida a nivel de Latinoamérica',
      description:
        'Esta es la única designación reconocida a nivel de Latinoamérica para profesionales ambientales con conocimientos especializados y/o la capacidad de sintetizar aportes de diversas ramas del conocimiento para brindar su aporte y asesoramiento.',
      icon: 'tabler:world',
    },
    {
      title: 'Realizar y supervisar evaluaciones ambientales',
      description:
        'Persona calificada para realizar y/o supervisar una evaluación ambiental, que incluye la evaluación de los riesgos o los impactos pasados sobre los ocupantes de los ecosistemas, lugares de trabajo o residencias ejercidos por agentes físicos, químicos o biológicos a los que pueda producirse exposición.',
      icon: 'tabler:search',
    },
    {
      title: 'Conocer la ciencia y tecnología ambiental',
      description: 'Conoce la ciencia y tecnología ambiental.',
      icon: 'tabler:book-2',
    },
    {
      title: 'Identificar y asesorar sobre mejoras operativas',
      description: 'Identifica y asesora sobre los aspectos técnicos y ambientales de mejora de las operaciones.',
      icon: 'tabler:bulb',
    },
    {
      title: 'Preparar informes y acciones de cumplimiento',
      description:
        'Capacitado para preparar informes, presentar hechos y realizar cuantas acciones sean necesarias para establecer registros administrativos que demuestren el cumplimiento de los permisos ambientales.',
      icon: 'tabler:file-text',
    },
    {
      title: 'Aplicar la evaluación de la sostenibilidad',
      description:
        'Aplica la evaluación de la sostenibilidad en la planificación e implementación de proyectos, y la preparación de planes de proyectos y desarrollo que integren la viabilidad a largo plazo de los recursos en la práctica ambiental.',
      icon: 'tabler:clipboard-check',
    },
    {
      title: 'Realizar y presentar informes de investigación',
      description:
        'Realiza y presenta informes sobre investigaciones originales sobre la dinámica de los fenómenos ambientales y la enseñanza sobre dichos fenómenos investigados.',
      icon: 'tabler:microscope',
    },
  ],
  audience: [
    {
      title: 'Profesionales del medio ambiente de diversas áreas',
      description:
        'Profesionales del medio ambiente de diversas áreas: desde científicos hasta ingenieros, técnicos, biólogos y consultores. Nuestras designaciones son una forma de que demuestren su liderazgo, generen confianza pública y adopten un aprendizaje permanente en su carrera profesional.',
      icon: 'tabler:users',
    },
    {
      title: 'Jóvenes profesionales emergentes y recién graduados',
      description:
        'La certificación de Profesional en Medio Ambiente (PMA) está diseñada para una amplia gama de profesionales que buscan dejar su huella en el sector, como jóvenes profesionales emergentes o recién graduados que, como PMA, pueden esforzarse por alcanzar sus objetivos profesionales ambientales.',
      icon: 'tabler:school',
    },
    {
      title: 'Profesionales experimentados en transición al sector',
      description:
        'Está diseñada también para profesionales experimentados que buscan hacer la transición a este sector de rápido crecimiento, para quienes la certificación PMA puede ayudarles a esforzarse por alcanzar sus objetivos profesionales ambientales.',
      icon: 'tabler:route',
    },
    {
      title: 'Consultores, gerentes, responsables y técnicos',
      description:
        'Profesionales del medio ambiente, tales como consultores y asesores ambientales, gerentes y directores de medio ambiente, responsables y técnicos de medio ambiente.',
      icon: 'tabler:briefcase',
    },
  ],
  categoriesIntro:
    'La certificación <strong>Profesional en Medio Ambiente (PMA)</strong> se ordena por categorías de certificación. Las 3 categorías de certificación establecidas atienden a la competencia profesional acorde a los requerimientos laborales u ocupacionales de los “sectores verdes, sector industrial y de las administraciones públicas” con arreglo a criterios de conocimientos, iniciativa, autonomía, responsabilidad y complejidad, entre otros, de la actividad a desarrollar. Cada nivel concuerda con los años de experiencia en el trabajo ambiental y las habilidades adquiridas.',
  categories: [
    {
      title: 'PMA™ Júnior',
      description:
        '<p>Posee un conjunto de conocimientos, destrezas y actitudes para ejercer la profesión y resolver tareas relativamente simples correspondientes a procesos normalizados en escenarios laborales concretos, siendo los conocimientos teóricos y las capacidades prácticas a aplicar limitados.</p>',
      icon: 'tabler:award',
    },
    {
      title: 'PMA™ Semi-Sénior',
      description:
        '<p>Posee un conjunto de conocimientos, destrezas y actitudes para desarrollar una actuación profesional eficiente con iniciativa, flexibilidad y autonomía en escenarios heterogéneos y diversos, a partir de utilizar instrumentos y técnicas propias. Requiere conocimientos de los fundamentos técnicos y científicos de su actividad y capacidades de comprensión y aplicación del proceso.</p>',
      icon: 'tabler:medal',
    },
    {
      title: 'PMA™ Sénior',
      description:
        '<p>Posee un conjunto de conocimientos, destrezas y actitudes que permitan al profesional ejercer eficientemente la profesión en contextos diversos, con autonomía, flexibilidad, ética y responsabilidad. Responsable de proveer asesoría técnica, mientras coordina y supervisa equipos de trabajo técnico y especializado. Exige la comprensión de los fundamentos técnicos y científicos de las actividades y la evaluación de los factores del proceso y de sus repercusiones económicas.</p>',
      icon: 'tabler:crown',
    },
  ],
  categoryRequirements: [
    {
      number: '01',
      title: 'PMA™ Júnior',
      requirements: [
        'Esta certificación está destinada a los recién graduados que buscan dar un impulso adicional a sus carreras ambientales y para aquellos con tres (03) a menos de experiencia de trabajo en el sector ambiental que tienen la intención de progresar profesionalmente en un período de tres a seis años.',
        'Estos candidatos pueden acceder a la certificación justificando los requisitos mínimos exigidos y realizando las mismas pruebas de evaluación que el resto de los candidatos.',
        'En un porcentaje elegido al azar de los solicitantes, el personal de certificación se pondrá en contacto con aquellos profesionales de las cartas de referencia que han validado las competencias ambientales de los candidatos.',
        'Superado el examen, se entrevistará a un 5% de candidatos a esta categoría. La Junta de Certificación se pondrá en contacto con el/la candidato/a para notificarle la fecha y hora de entrevista. Las entrevistas serán realizadas mediante Zoom o Google Meet, en un plazo máximo de 2 semanas desde la aprobación del examen.',
        'Una vez superadas las pruebas de evaluación, obtendrá un certificado PMA™ Júnior. El certificado PMA™ Júnior tiene una validez de tres (03) años y será renovable por una única vez.',
        'La persona con una certificación PMA™ Júnior dispone de tres (03) a seis (06) años para demostrar el requisito de experiencia exigida y presentar la documentación correspondiente, para el upgrade a la siguiente categoría <strong>PMA™ Semi-Sénior</strong>.',
      ],
      icon: 'tabler:award',
    },
    {
      number: '02',
      title: 'PMA™ Semi-Sénior',
      requirements: [
        '<em>Certificación previa recomendable</em>: El candidato debe estar en posesión de la certificación <strong>PMA™ Júnior</strong> (no imperativa).',
        'Si cuentas con un mínimo de cinco años de experiencia laboral en el sector ambiental, esta es tu modalidad. La experiencia debe ser reciente y acreditada en los últimos diez años.',
        'Al menos 2 de los cinco años debe haber ocupado un cargo o puesto de responsabilidad y/o llevar a cabo la supervisión de equipos de trabajo, en la cual sus decisiones hayan sido cruciales para el desarrollo sostenible o que por ejemplo, estas decisiones hayan reducido el impacto ambiental de su empresa o de algún sector económico en particular.',
        'El candidato deberá tramitar el Certificado del empleador o empresa para justificar experiencia profesional y específica. El certificado debe incluir las fechas de inicio y final de la actividad o actividades que se han desarrollado (<a href="https://www.profesionalenmedioambiente.com/docs/Certificado-del-Empleador.docx" target="_blank" rel="noopener noreferrer" class="font-semibold text-primary underline underline-offset-2">descargar modelo</a>).',
        'Si el candidato ostenta un máster o un doctorado en el área de medio ambiente o recursos naturales, ambos postgrados se aplican y reemplazan la experiencia bajo la siguiente fórmula (1 año de ExP/máster; 2 años de ExP/doctorado). Sin embargo, esta formación no es extrapolable, ni tampoco exime, para suplir el requisito de 2 años en puestos de responsabilidad o supervisión de equipos de trabajo (<em>imprescindible</em>).',
        'En un porcentaje elegido al azar de los solicitantes, el personal de certificación se pondrá en contacto con aquellos profesionales de las cartas de referencia que han validado las competencias ambientales de los candidatos.',
        'Superado el examen, se entrevistará a un 20% de candidatos a esta categoría. La Junta de Certificación se pondrá en contacto con el/la candidato/a para notificarle la fecha y hora de entrevista. Las entrevistas serán realizadas mediante Zoom o Google Meet, en un plazo máximo de 2 semanas desde la aprobación del examen.',
      ],
      icon: 'tabler:medal',
    },
    {
      number: '03',
      title: 'PMA™ Sénior',
      requirements: [
        '<em>Certificación previa recomendable</em>: El candidato debe estar en posesión de la certificación <strong>PMA™ Semi-Sénior</strong> (no imperativa).',
        'Diez años de experiencia profesional en el sector ambiental. La experiencia debe ser reciente y acreditada en los últimos quince años. Por lo menos los tres años más recientes deben ser apoyadas por pruebas documentales, tales como los informes laborales u otras publicaciones.',
        'Al menos 5 de los diez años debe haber ocupado un cargo o puesto de responsabilidad y/o llevar a cabo la supervisión de equipos de trabajo, en la cual sus decisiones hayan sido cruciales para el desarrollo sostenible o que por ejemplo, estas decisiones hayan reducido el impacto ambiental de su empresa o de algún sector económico en particular.',
        'El candidato deberá tramitar el Certificado del empleador o empresa para justificar experiencia profesional y específica. El certificado debe incluir las fechas de inicio y final de la actividad o actividades que se han desarrollado (<a href="https://www.profesionalenmedioambiente.com/docs/Certificado-del-Empleador.docx" target="_blank" rel="noopener noreferrer" class="font-semibold text-primary underline underline-offset-2">descargar modelo</a>).',
        'Si el candidato ostenta un máster o un doctorado en el área de medio ambiente o recursos naturales, ambos postgrados se aplican y reemplazan la experiencia bajo la siguiente fórmula (1 año de ExP/máster; 2 años de ExP/doctorado). Sin embargo, esta formación no es extrapolable, ni tampoco exime, para suplir el requisito de 5 años en puestos de responsabilidad o supervisión de equipos de trabajo (<em>imprescindible</em>).',
        'La verificación de referencias será obligatoria, por tanto el personal de certificación se pondrá en contacto con aquellos profesionales de las cartas de referencia que han validado las competencias ambientales de los candidatos.',
        'Superado el examen, se entrevistará al 100% de candidatos a esta categoría. La Junta de Certificación se pondrá en contacto con el/la candidato/a para notificarle la fecha y hora de entrevista. Las entrevistas serán realizadas mediante Zoom o Google Meet, en un plazo máximo de 2 semanas desde la aprobación del examen.',
      ],
      icon: 'tabler:crown',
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
        title: 'Ecología, Medio Ambiente y Sostenibilidad',
        description:
          'Tiene como objetivo conocer los conceptos básicos, así como las definiciones y teorías sobre la temática medioambiental desde una visión global de los problemas ecológicos, la economía, los recursos naturales, el medio ambiente y la sostenibilidad.',
        units: [
          'Fundamentos ecológicos del medio ambiente',
          'Introducción a la Economía del Medio Ambiente y los Recursos Naturales',
          'Políticas Ambientales',
          'Desarrollo sostenible del medio ambiente',
        ],
      },
      {
        title: 'Contaminación Ambiental: Prevención, Vigilancia y Corrección',
        description:
          'Tiene como objetivo adquirir competencias para la gestión y tener capacidad para prevenir, estimar, evaluar y analizar el impacto de los agentes contaminantes sobre el medio, así como interpretar sus especificaciones, reglas y directrices.',
        units: [
          'Contaminación Atmosférica',
          'Contaminación Acústica',
          'Contaminación de las aguas',
          'Contaminación del suelo y las aguas subterráneas',
        ],
      },
      {
        title: 'Energías Renovables y Medio Ambiente',
        description:
          'Encuadra la formación en las tecnologías limpias de producción de energía, así como sus implicaciones en el desarrollo sostenible, la ingeniería aplicada al desarrollo de proyectos y las soluciones técnicas en el ámbito de las energías renovables.',
        units: [
          'Mercados de energías renovables',
          'Energías Renovables en la Edificación, Energía Geotérmica, Hidrógeno y Pilas de combustible',
          'La Energía Eólica, Hidroeléctrica, Mareomotriz y Biomasa',
          'Eficiencia Energética y Auditorías Energéticas',
        ],
      },
      {
        title: 'Gestión Ambiental y Responsabilidad Social en la industria',
        description:
          'Proporciona los conocimientos técnicos y las herramientas de gestión necesarias para abordar, desde una visión multidisciplinar, cualquier proyecto empresarial o industrial con repercusión en el medio ambiente, dentro del marco de una economía social y sostenible.',
        units: [
          'Los cimientos del sistema ISO 9001, ISO 14001',
          'Evaluación del Ciclo de Vida, Ecodiseño y Ecoeficiencia en la industria',
          'Infraestructuras físicas: Agua, Saneamiento y Residuos',
          'Gestión de la Responsabilidad Social en pequeñas y medianas empresas',
        ],
      },
    ],
  },
};
