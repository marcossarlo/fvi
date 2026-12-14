import type { DiplomaProgramData } from '~/types/diplomado';

const name = 'Diplomado en Economía Circular';

export const economiaCircular: DiplomaProgramData = {
  name,
  metadata: {
    title: name,
    description:
      'Profundiza en economía circular, ecodiseño y análisis del ciclo de vida para explorar modelos de negocio y productos más sostenibles.',
    keywords:
      'economía circular, ecodiseño, análisis del ciclo de vida, sostenibilidad, diseño sostenible, residuos, innovación, modelos de negocio',
  },
  hero: {
    tagline: 'Convocatoria 2027',
    title: 'Diplomado en<br /><span class="text-secondary">Economía Circular</span>',
    subtitle: 'La economía circular y sus potenciales para la <strong>cartera de productos de su empresa</strong>',
    image: {
      src: '~/assets/images/diplomados/fvi_economia-circular_hero.webp',
      alt: name,
    },
    actions: [
      {
        variant: 'primary',
        text: 'Solicitar información',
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
  facultyIds: ['loraine-giraud'],
  tabs: [
    { id: 'presentacion', label: '1. Presentación' },
    { id: 'por-que-elegir', label: '2. ¿Por qué elegirnos?' },
    { id: 'a-quien-va-dirigido', label: '3. ¿A quién va dirigido?' },
    { id: 'malla-academica', label: '4. Malla académica' },
    { id: 'modalidad', label: '5. Modalidad' },
    { id: 'profesores-ponentes', label: '6. Profesores y ponentes' },
    { id: 'proceso-admision', label: '7. Proceso de admisión' },
    { id: 'evaluacion-titulacion', label: '8. Evaluación y Titulación' },
    { id: 'descuentos-becas', label: '9. Descuentos y becas' },
    { id: 'derechos-de-inscripcion', label: '10. Derechos de inscripción' },
    { id: 'medios-de-pago', label: '11. Medios de Pago' },
  ],
  presentation: {
    facultyId: 'loraine-giraud',
    director: 'Loraine Giraud, PhD.',
    role: 'Directora del curso',
    heading: 'La economía circular y sus potenciales para la',
    highlight: 'cartera de productos de su empresa',
    paragraphs: [
      'El concepto de economía circular ofrece ventajas económicas y ecológicas, además de abrir espacio a nuevos modelos de negocio. Sin embargo, a menudo las empresas no tienen claro qué principios de diseño circular pueden beneficiar más a sus productos.',
      'Profundiza en temas generales de economía circular y conoce estudios de caso seleccionados sobre la transición hacia una economía circular en tu empresa.',
    ],
  },
  whyChooseItems: [
    {
      title: 'Fundamentos de economía circular',
      description:
        'Identifica los fundamentos del modelo, el flujo de recursos naturales y tecnológicos, las acciones de negocio asociadas, sus beneficios y sus escuelas de pensamiento.',
      icon: 'tabler:recycle',
    },
    {
      title: 'Aplicación de principios circulares',
      description: 'Introduce los principios de la economía circular en empresas e instituciones públicas y privadas.',
      icon: 'tabler:building-community',
    },
    {
      title: 'Sostenibilidad y estrategias circulares',
      description:
        'Profundiza en los fundamentos de la sostenibilidad, los beneficios y las estrategias para aplicar la economía circular.',
      icon: 'tabler:leaf',
    },
    {
      title: 'Nuevos modelos de negocio',
      description:
        'Explora aplicaciones de circularidad en negocios emergentes y oportunidades que convierten los desechos en soluciones para empresas.',
      icon: 'tabler:bulb',
    },
    {
      title: 'Herramientas de ecodiseño y circularidad',
      description:
        'Conoce el Análisis del Ciclo de Vida, el ecodiseño y la conversión de residuos en materias primas, junto con casos de aplicación de economía circular.',
      icon: 'tabler:settings',
    },
    {
      title: 'Diseño sostenible como diferenciador',
      description:
        'Conoce la panorámica del diseño sostenible y los fundamentos, conceptos, estrategias, herramientas y metodologías del ecodiseño para mejorar productos desde su etapa de diseño.',
      icon: 'tabler:brand-abstract',
    },
    {
      title: 'Análisis del impacto ambiental',
      description:
        'Identifica las consecuencias ambientales de los productos a lo largo de los procesos y actividades, así como los costes energéticos y ambientales asociados a su fabricación y diseño.',
      icon: 'tabler:chart-dots',
    },
    {
      title: 'Reducción del impacto de productos y procesos',
      description:
        'Define estrategias de ecodiseño y recircularidad para reducir impactos, y adquiere herramientas para analizar el ciclo de vida de productos y servicios.',
      icon: 'tabler:chart-line',
    },
  ],
  audience: [
    {
      title: 'Directores y ejecutivos',
      description:
        'Personas que buscan aprender de economía circular para crear modelos de crecimiento económico sostenible en sus organizaciones.',
      icon: 'tabler:briefcase',
    },
    {
      title: 'Consultores y emprendedores',
      description:
        'Profesionales enfocados en sostenibilidad que buscan comprender la economía circular para ofrecer soluciones innovadoras y ecológicas a clientes de diversos sectores.',
      icon: 'tabler:bulb',
    },
    {
      title: 'Profesionales de diversas industrias',
      description:
        'Personas de organizaciones pequeñas, medianas o grandes interesadas en aplicar conceptos, oportunidades y herramientas de circularidad en el sector de los residuos.',
      icon: 'tabler:users-group',
    },
    {
      title: 'Profesionales de gestión industrial',
      description:
        'Personas responsables de minimizar el impacto ambiental de la gestión industrial y avanzar hacia la sostenibilidad empresarial.',
      icon: 'tabler:building-factory',
    },
    {
      title: 'Gerentes y líderes de áreas',
      description:
        'Gerentes, directores, vicepresidentes y jefes que buscan crear valor mediante la reutilización y el reciclaje de productos y explorar soluciones de diseño circular.',
      icon: 'tabler:users',
    },
    {
      title: 'Responsables y directivos',
      description:
        'Personas con experiencia limitada en sostenibilidad interesadas en conocer los fundamentos del análisis del ciclo de vida y el ecodiseño.',
      icon: 'tabler:clipboard-check',
    },
    {
      title: 'Profesionales interesados en formarse',
      description:
        'Personas motivadas en formarse en el paradigma ambiental como una nueva forma de abordar la realidad y el desarrollo sustentable.',
      icon: 'tabler:school',
    },
    {
      title: 'Profesionales que buscan profundizar',
      description:
        'Personas interesadas en profundizar en el paradigma ambiental y en el desarrollo sustentable como desafío.',
      icon: 'tabler:leaf',
    },
  ],
  studyPlan: {
    duration: 'tres meses',
    totalCredits: '24',
    coreCredits: '16',
    projectCredits: '8',
    projectTitle: 'Proyecto de Impacto',
  },
  curriculumCourses: [
    {
      title: 'Ecodiseño y Análisis del Ciclo de Vida',
      credits: '8 ECTS',
      itemType: 'Módulo',
      items: [
        'Análisis de Ciclo de Vida ISO 14040: Cuantificación del impacto ambiental de un producto',
        'Ecodiseño: estrategia clave para la ecoinnovación y mejora ambiental del diseño de producto',
        'Industrialización del proceso de ecodiseño',
        'Economía circular en producto y nuevos modelos de negocio',
      ],
    },
    {
      title: 'Ejemplos y estudios de casos de economía circular',
      credits: '8 ECTS',
      itemType: 'Caso',
      items: ['IKEA (Suecia)', 'Patagonia (Chile)', 'Repsol (España)', 'Enerkem (Canadá)'],
    },
  ],
  finalProject: {
    title: 'Trabajo Final “Proyecto de Impacto”',
    credits: '8 ECTS',
    description:
      'Desarrolla un Proyecto de Impacto donde propongas soluciones concretas a problemas complejos del sector.',
    objectives: [
      'Profundizar en las reflexiones individuales sobre los conceptos teóricos y prácticos del programa.',
      'Aplicar el conocimiento adquirido en el programa a casos reales.',
    ],
  },
};
