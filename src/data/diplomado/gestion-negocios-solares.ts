import type { DiplomaProgramData } from '~/types/diplomado';

const name = 'Diplomado en Gestión de Negocios Solares';

export const gestionNegociosSolares: DiplomaProgramData = {
  name,
  metadata: {
    title: name,
    description:
      'Aprende a liderar proyectos de energía solar, desde ideas hasta modelos de negocio, con un enfoque en sostenibilidad y gestión.',
    keywords:
      'energía solar, negocios solares, gestión de proyectos solares, energía renovable, sostenibilidad, fotovoltaica, diplomado Gestión de Negocios Solares, emprendimiento solar, liderazgo',
  },
  hero: {
    tagline: 'Convocatoria Abierta 2027',
    title: 'Diplomado en<br /><span class="text-secondary">Gestión de Negocios Solares</span>',
    subtitle: 'La industria solar está creciendo y el sol apenas está empezando a salir',
    image: {
      src: '~/assets/images/diplomados/fvi_gestion-negocios-solares_hero.webp',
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
  facultyIds: ['angel-guillemes'],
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
    facultyId: 'angel-guillemes',
    director: 'Ángel Guillemes Peira, Ph.D.',
    role: 'Director del curso',
    heading: 'La industria solar está creciendo y',
    highlight: 'el sol apenas está empezando a salir',
    paragraphs: [
      'El programa aborda la energía solar fotovoltaica y los procesos de negocio de las empresas dedicadas a las ventas, el desarrollo de proyectos y la instalación de estos sistemas. También explora los roles, las actividades y las aplicaciones que destacan en la gestión de proyectos solares.',
      'Su enfoque práctico guía la creación de productos y servicios, desde la generación de ideas hasta el desarrollo y la prueba de conceptos comerciales. Incluye temas actuales de innovación y emprendimiento en energía solar, así como el diseño y los ecosistemas de innovación.',
    ],
  },
  whyChooseItems: [
    {
      title: 'Liderazgo y estrategia en energía solar',
      description:
        'Desarrolla habilidades de liderazgo y gestión para impulsar iniciativas y establecer estrategias exitosas en el sector de las energías renovables.',
      icon: 'tabler:briefcase',
    },
    {
      title: 'Gestión integral de negocios solares',
      description:
        'Conoce las competencias gerenciales, comerciales, financieras y logísticas necesarias para comprender a los actores del mercado y los modelos de negocio fotovoltaicos, desde el desarrollo de proyectos hasta su diseño, construcción y mantenimiento.',
      icon: 'tabler:chart-line',
    },
  ],
  audience: [
    {
      title: 'Profesionales del sector de energía solar',
      description:
        'Personas que trabajan en energía solar térmica de baja temperatura, climatización ambiental, generación fotovoltaica y termoeléctrica, sistemas integrados o autónomos y microgeneración.',
      icon: 'tabler:solar-panel',
    },
    {
      title: 'Ejecutivos y consultores',
      description:
        'Ejecutivos interesados en la consultoría y los proyectos solares, el desarrollo de nuevos equipos, la docencia o la formación científico-técnica en energía solar.',
      icon: 'tabler:users-group',
    },
    {
      title: 'Gerentes y directivos de empresas',
      description: 'Profesionales que desean involucrarse en la industria de la energía solar.',
      icon: 'tabler:building',
    },
    {
      title: 'Inversionistas',
      description:
        'Inversionistas sénior interesados en promover negocios relacionados con la energía solar en la industria, el gobierno o el sector sin fines de lucro.',
      icon: 'tabler:coins',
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
      title: 'Diseño de proyectos en sistemas de energía solar',
      credits: '8 ECTS',
      itemType: 'Módulo',
      items: [
        'Modelo de proyecto, definición, seguimiento y evaluación de un proyecto',
        'Plan de proyecto: definición del proyecto y especificación de requisitos',
        'Estado del proyecto y las partes interesadas',
        'Economía y financiación de sistemas energéticos solares',
      ],
    },
    {
      title: 'La industria solar y sus modelos de negocio',
      credits: '8 ECTS',
      itemType: 'Módulo',
      items: [
        'La industria solar y sus potenciales retos',
        'Emprendimiento e innovación en la industria solar',
        'Estructura de la cadena de valor en la industria solar',
        'Modelo de Negocios en la industria solar',
      ],
    },
  ],
  finalProject: {
    title: 'Trabajo Final: «Proyecto de Impacto»',
    credits: '8 ECTS',
    description:
      'Consiste en identificar un problema, proponer una solución y aplicar las herramientas adquiridas en los módulos para demostrar métodos que permitan alcanzar el objetivo final.',
    objectives: [
      'Identificar un problema y proponer una solución.',
      'Aplicar las herramientas adquiridas en los módulos y demostrar métodos para alcanzar el objetivo final.',
    ],
  },
};
