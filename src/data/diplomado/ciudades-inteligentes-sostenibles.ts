import type { DiplomaProgramData } from '~/types/diplomado';

const name = 'Diplomado en Ciudades Inteligentes y Sostenibles: Diseñando las ciudades del futuro';

export const ciudadesInteligentesSostenibles: DiplomaProgramData = {
  name,
  metadata: {
    title: name,
    description:
      'Fórmate para liderar el cambio urbano sostenible con conocimientos sobre transición energética, gobernanza, movilidad, economía circular, cambio climático y diseño inteligente.',
    keywords:
      'ciudades inteligentes, ciudades sostenibles, desarrollo urbano, sostenibilidad urbana, movilidad, transición energética, resiliencia urbana, soluciones basadas en la naturaleza',
  },
  hero: {
    tagline: 'Convocatoria 2027',
    title:
      'Diplomado en<br /><span class="text-secondary">Ciudades Inteligentes y Sostenibles:</span> Diseñando las ciudades del futuro',
    subtitle: 'Liderar la transformación urbana para enfrentar los desafíos del <strong>crecimiento urbano</strong>',
    image: {
      src: '~/assets/images/diplomados/fvi_ciudades-inteligentes-sostenibles_hero.webp',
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
  facultyIds: ['maria-teresa-perez'],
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
    facultyId: 'maria-teresa-perez',
    director: 'Dra. María Teresa Pérez Martín',
    role: 'Directora del curso',
    heading: 'Liderar la transformación urbana para enfrentar los desafíos del',
    highlight: 'crecimiento urbano',
    paragraphs: [
      'Accede a conocimientos de vanguardia en transición energética, gobernanza urbana, movilidad, economía circular, cambio climático, soluciones basadas en la naturaleza y diseño inteligente.',
      'Este diplomado está dirigido a agentes de cambio apasionados por la sostenibilidad, la innovación y el diseño de ciudades más sanas, prósperas y sostenibles, y busca formar líderes del cambio en el entorno urbano.',
    ],
  },
  whyChooseItems: [
    {
      title: 'Liderar la transformación urbana',
      description:
        'Prepárate para enfrentar los desafíos del crecimiento urbano en un mundo donde más del 70% de la población vivirá en ciudades para 2050.',
      icon: 'tabler:building',
    },
    {
      title: 'Conocer tendencias innovadoras',
      description:
        'Explora avances en urbanismo, tecnología y sostenibilidad para abordar el cambio climático, la digitalización, la cohesión social y la resiliencia.',
      icon: 'tabler:bulb',
    },
    {
      title: 'Diseñar soluciones aplicables',
      description:
        'Aprende un enfoque práctico y estratégico para diseñar soluciones efectivas para distintos contextos urbanos.',
      icon: 'tabler:settings',
    },
    {
      title: 'Profundizar en estrategias urbanas',
      description:
        'Estudia transición energética, gobernanza urbana y movilidad como áreas clave para la transformación de las ciudades.',
      icon: 'tabler:world',
    },
    {
      title: 'Integrar naturaleza y circularidad en el diseño urbano',
      description:
        'Explora economía circular, cambio climático, soluciones basadas en la naturaleza y diseño de ciudades sanas e inteligentes.',
      icon: 'tabler:leaf',
    },
    {
      title: 'Generar impacto en redes y comunidades',
      description:
        'Desarrolla habilidades para trabajar en redes internacionales y generar impacto real en proyectos y comunidades.',
      icon: 'tabler:users-group',
    },
  ],
  audience: [
    {
      title: 'Arquitectos y diseñadores urbanos',
      description:
        'Profesionales que buscan integrar la sostenibilidad y la inteligencia tecnológica en sus proyectos.',
      icon: 'tabler:building',
    },
    {
      title: 'Urbanistas',
      description:
        'Profesionales interesados en las tendencias urbanas y en soluciones para diseñar ciudades sostenibles e inteligentes.',
      icon: 'tabler:map',
    },
    {
      title: 'Funcionarios públicos y gestores de políticas urbanas',
      description:
        'Personas interesadas en implementar modelos de gobernanza, movilidad y resiliencia en sus ciudades.',
      icon: 'tabler:building-community',
    },
    {
      title: 'Ingenieros, tecnólogos y especialistas en energías renovables',
      description: 'Profesionales que desean aplicar innovaciones en digitalización y transición energética.',
      icon: 'tabler:settings',
    },
    {
      title: 'Académicos y consultores',
      description: 'Personas que buscan profundizar en circularidad, bienestar urbano y cohesión social.',
      icon: 'tabler:school',
    },
    {
      title: 'Líderes y emprendedores sociales',
      description:
        'Personas que quieren contribuir a transformar sus comunidades hacia un futuro más sostenible e inclusivo.',
      icon: 'tabler:users-group',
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
      title: 'Estrategias para una transformación urbana sostenible e inteligente',
      credits: '8 ECTS',
      itemType: 'Módulo',
      items: [
        'Diseño urbano para ciudades prósperas, sostenibles e inteligentes',
        'Transición energética y digitalización',
        'Cambio climático y Resiliencia urbana',
        'Ciudades sanas y Soluciones basadas en la naturaleza',
      ],
    },
    {
      title: 'Soluciones para los desafíos de las ciudades del futuro',
      credits: '8 ECTS',
      itemType: 'Módulo',
      items: [
        'Ciudades circulares',
        'Movilidad urbana',
        'Inclusión y Cohesión social',
        'Gobernanza integral y liderazgo urbano',
      ],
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
