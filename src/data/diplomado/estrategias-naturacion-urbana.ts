import type { DiplomaProgramData } from '~/types/diplomado';

const name = 'Diplomado en Estrategias de Naturación Urbana para ciudades responsables y resilientes';

export const estrategiasNaturacionUrbana: DiplomaProgramData = {
  name,
  metadata: {
    title: name,
    description:
      'Transforma ciudades con herramientas de naturación urbana, soluciones basadas en la naturaleza e infraestructura verde para entornos más sostenibles y resilientes.',
    keywords:
      'naturalización urbana, ciudades resilientes, soluciones basadas en la naturaleza, SbN, urbanismo sostenible, infraestructura verde, paisajismo urbano, gestión del arbolado, arquitectura sustentable, muros verdes',
  },
  hero: {
    tagline: 'Convocatoria 2027',
    title:
      'Diplomado en<br /><span class="text-secondary">Estrategias de Naturación Urbana</span> para ciudades responsables y resilientes',
    subtitle:
      'Acepta el desafío de transformar la ciudad: espacios más <strong>verdes, saludables y humanos</strong> para vivir mejor',
    image: {
      src: '~/assets/images/diplomados/fvi_estrategias-naturalizacion-urbana_hero.webp',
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
  facultyIds: ['gonzalo-fuente'],
  tabs: [
    { id: 'presentacion', label: '1. Presentación' },
    { id: 'por-que-elegir', label: '2. ¿Por qué elegirnos?' },
    { id: 'a-quien-va-dirigido', label: '3. ¿A quién va dirigido?' },
    { id: 'desempeno-laboral', label: '4. Desempeño laboral' },
    { id: 'malla-academica', label: '5. Malla académica' },
    { id: 'modalidad', label: '6. Modalidad' },
    { id: 'profesores-ponentes', label: '7. Profesores y ponentes' },
    { id: 'proceso-admision', label: '8. Proceso de admisión' },
    { id: 'evaluacion-titulacion', label: '9. Evaluación y Titulación' },
    { id: 'descuentos-becas', label: '10. Descuentos y becas' },
    { id: 'derechos-de-inscripcion', label: '11. Derechos de inscripción' },
    { id: 'medios-de-pago', label: '12. Medios de Pago' },
  ],
  presentation: {
    facultyId: 'gonzalo-fuente',
    director: 'Gonzalo de la Fuente de Val, PhD.',
    role: 'Director del Diplomado',
    heading: 'Acepta el desafío de transformar la ciudad:',
    highlight: 'espacios más verdes, saludables y humanos para vivir mejor',
    paragraphs: [
      'Las ciudades necesitan transformarse para enfrentar el cambio climático. Naturalizar los entornos urbanos, recuperar áreas degradadas, crear espacios verdes interconectados y aplicar soluciones basadas en la naturaleza son prioridades.',
      'El diplomado ofrece herramientas para diseñar e implementar acciones de naturación urbana, como agricultura urbana, drenaje sostenible, muros y tejados verdes.',
    ],
  },
  whyChooseItems: [
    {
      title: 'Planificar espacios verdes públicos',
      description:
        'Propón lineamientos para planificar espacios verdes públicos municipales con un enfoque de sustentabilidad paisajística.',
      icon: 'tabler:map',
    },
    {
      title: 'Gestionar el arbolado urbano',
      description: 'Desarrolla lineamientos para la gestión municipal del arbolado urbano.',
      icon: 'tabler:trees',
    },
    {
      title: 'Diseñar infraestructura verde local',
      description: 'Propón lineamientos para el diseño de infraestructura verde a escala local.',
      icon: 'tabler:building-community',
    },
    {
      title: 'Aplicar soluciones basadas en la naturaleza',
      description: 'Conoce las principales herramientas y técnicas de soluciones basadas en la naturaleza (SbN).',
      icon: 'tabler:leaf',
    },
    {
      title: 'Elaborar informes de planificación',
      description:
        'Identifica y describe el potencial de las SbN en informes de planificación municipal y paisajística.',
      icon: 'tabler:file-description',
    },
    {
      title: 'Integrar la participación ciudadana',
      description: 'Escoge y propón medidas de participación ciudadana para proyectos de naturación urbana.',
      icon: 'tabler:users-group',
    },
  ],
  audience: [
    {
      title: 'Arquitectos e ingenieros',
      description: 'Profesionales que buscan especializar y profesionalizar sus conocimientos técnicos.',
      icon: 'tabler:building',
    },
    {
      title: 'Geógrafos, economistas y sociólogos',
      description:
        'Profesionales de estas disciplinas dedicados a proyectos urbanos, de transporte, energía, agricultura o forestación.',
      icon: 'tabler:map',
    },
    {
      title: 'Técnicos y planificadores del paisaje',
      description: 'Personas dedicadas a ejecutar proyectos urbanos, incluidos urbanismo e infraestructuras.',
      icon: 'tabler:trees',
    },
    {
      title: 'Técnicos de planificación y gestión de proyectos',
      description:
        'Profesionales de empresas, instituciones y organismos públicos relacionados con espacios verdes urbanos.',
      icon: 'tabler:briefcase',
    },
    {
      title: 'Responsables y técnicos municipales y regionales',
      description: 'Personas que trabajan en planificación urbana y gestión de espacios verdes urbanos.',
      icon: 'tabler:building-community',
    },
    {
      title: 'Consultores de arquitectura, urbanismo y paisaje',
      description: 'Consultores en proyectos arquitectónicos y urbanísticos y en planificación paisajística.',
      icon: 'tabler:clipboard-check',
    },
    {
      title: 'Docentes de arquitectura e ingeniería',
      description: 'Docentes que desean aportar a sus alumnos conocimientos sobre naturación urbana.',
      icon: 'tabler:school',
    },
    {
      title: 'Estudiantes y profesionales interesados',
      description:
        'Estudiantes de arquitectura e ingenierías, doctorandos y profesionales interesados en la naturación urbana con soluciones inspiradas en la naturaleza.',
      icon: 'tabler:users-group',
    },
  ],
  professionalOutcomes: {
    title: 'Desempeño laboral',
    subtitle: 'Al culminar el diplomado, podrás desempeñarte como:',
    items: [
      {
        title: 'Asesor en planificación de naturación urbana',
        description:
          'Elabora proyectos de planificación de naturación urbana y participa en equipos pluridisciplinares.',
        icon: 'tabler:map',
      },
      {
        title: 'Consultor en despachos profesionales',
        description: 'Colabora en despachos de arquitectura, urbanismo, ingeniería, infraestructuras y paisajismo.',
        icon: 'tabler:briefcase',
      },
      {
        title: 'Elaborador de estudios e informes',
        description: 'Desarrolla estudios e informes de impacto e integración paisajística urbana.',
        icon: 'tabler:file-description',
      },
      {
        title: 'Consultor en gestión ambiental y paisajística',
        description:
          'Trabaja en análisis, diagnóstico y propuestas territoriales y ambientales en empresas y organizaciones privadas.',
        icon: 'tabler:leaf',
      },
      {
        title: 'Asesor de administraciones públicas',
        description:
          'Asesora a departamentos técnicos sobre políticas de intervención y gestión del espacio verde público urbano.',
        icon: 'tabler:building-community',
      },
      {
        title: 'Colaborador académico',
        description: 'Colabora en docencia e investigación en planificación de naturación urbana.',
        icon: 'tabler:school',
      },
    ],
  },
  studyPlan: {
    duration: 'tres meses',
    totalCredits: '24',
    coreCredits: '16',
    projectCredits: '8',
    projectTitle: 'Proyecto de Impacto',
  },
  curriculumCourses: [
    {
      title: 'Paisaje Verde Urbano Sostenible',
      credits: '8 ECTS',
      itemType: 'Módulo',
      items: [
        'Conceptos, perspectivas y encrucijadas del paisaje urbano',
        'Diseño y planificación de espacios verdes urbanos sostenibles',
        'Estructura Verde Urbana',
        'Arbolado Urbano y acciones de fomento de la vegetación en la ciudad',
      ],
    },
    {
      title: 'Soluciones basadas en la naturaleza',
      credits: '8 ECTS',
      itemType: 'Módulo',
      items: [
        'Sistemas de drenaje urbano sostenible',
        'Agricultura Urbana',
        'Muros y tejados verdes',
        'Participación ciudadana y estrategias de naturación urbana',
      ],
    },
  ],
  finalProject: {
    title: 'Trabajo Final “Proyecto de Impacto”',
    credits: '8 ECTS',
    description:
      'Identifica un problema, propone una solución y emplea las herramientas adquiridas en los módulos para demostrar métodos que permitan alcanzar el objetivo final.',
    objectives: [
      'Profundizar en las reflexiones individuales sobre los conceptos teóricos y prácticos del programa.',
      'Aplicar el conocimiento adquirido en el programa a casos reales.',
    ],
  },
};
