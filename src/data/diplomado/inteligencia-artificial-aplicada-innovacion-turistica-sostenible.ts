import type { DiplomaProgramData } from '~/types/diplomado';

const name = 'Diplomado en Inteligencia artificial aplicada a la innovación turística sostenible';

export const inteligenciaArtificialTuristicaSostenible: DiplomaProgramData = {
  name,
  metadata: {
    title: name,
    description:
      'Aprende a integrar herramientas de IA como Big Data, chatbots y análisis predictivo en la gestión turística. Diseña proyectos sostenibles y responsables.',
    keywords:
      'Diplomado IA, innovación turística, inteligencia artificial, sostenibilidad turística, Big Data, chatbots, análisis predictivo, turismo sostenible, proyectos turísticos sostenibles, gestión turística',
  },
  hero: {
    tagline: 'Convocatoria 2027',
    title:
      'Diplomado en<br /><span class="text-secondary">Inteligencia artificial aplicada a la innovación turística sostenible</span>',
    subtitle:
      'Diseñar proyectos sostenibles que integren tecnologías emergentes para promover la <strong>competitividad y diferenciación</strong> de los destinos',
    image: {
      src: '~/assets/images/diplomados/fvi_inteligencia-artificial-turistica-sostenible_hero.webp',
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
  facultyIds: ['pablo-manzano'],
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
    facultyId: 'pablo-manzano',
    director: 'Dr. Pablo Manzano Insuasti',
    role: 'Director del curso',
    heading: 'Explorar el uso de la inteligencia artificial (IA) en la',
    highlight: 'gestión y promoción del turismo',
    paragraphs: [
      'Diseña proyectos sostenibles que integren tecnologías emergentes con el sector turístico para promover la competitividad y diferenciación de los destinos.',
      'Aprende a integrar herramientas de IA como Big Data, chatbots y análisis predictivo para optimizar la experiencia del usuario y los procesos operativos.',
    ],
  },
  whyChooseItems: [
    {
      title: 'Comprender el turismo sostenible',
      description:
        'Conoce la relación entre el turismo y los principios de sostenibilidad para promover prácticas responsables, con casos de destinos que adoptaron estrategias sostenibles y resilientes.',
      icon: 'tabler:leaf',
    },
    {
      title: 'Aplicar inteligencia artificial al turismo',
      description:
        'Integra Big Data, chatbots y análisis predictivo en la gestión y promoción turística para optimizar la experiencia del usuario y los procesos operativos.',
      icon: 'tabler:robot',
    },
    {
      title: 'Mejorar la experiencia del turista',
      description:
        'Desarrolla estrategias para diseñar servicios personalizados y sostenibles que respondan a las necesidades de los mercados actuales y reduzcan el impacto ambiental.',
      icon: 'tabler:map-pin',
    },
    {
      title: 'Diseñar proyectos turísticos sostenibles',
      description:
        'Integra tecnologías emergentes con el sector turístico para promover la competitividad y diferenciación de los destinos.',
      icon: 'tabler:bulb',
    },
    {
      title: 'Aprender desde varias disciplinas',
      description:
        'Combina conocimientos de turismo, tecnología y sostenibilidad con casos prácticos y talleres para aplicar lo aprendido.',
      icon: 'tabler:books',
    },
    {
      title: 'Conectar con profesionales del sector',
      description:
        'Accede a una red de expertos y entidades que lideran la transformación del turismo hacia un modelo más inteligente y sostenible.',
      icon: 'tabler:users-group',
    },
  ],
  audience: [
    {
      title: 'Profesionales de agencias, hoteles y empresas turísticas',
      description:
        'Personas del sector que buscan implementar estrategias innovadoras basadas en sostenibilidad y tecnología para mejorar su competitividad.',
      icon: 'tabler:building',
    },
    {
      title: 'Gestores de destinos turísticos',
      description:
        'Profesionales que trabajan en la gestión de destinos y desean incorporar estrategias sostenibles y tecnología en su actividad.',
      icon: 'tabler:map-pin',
    },
    {
      title: 'Estudiantes y graduados',
      description:
        'Personas de turismo, administración, tecnología, ciencias ambientales o disciplinas afines interesadas en la transformación digital y sostenible del sector.',
      icon: 'tabler:school',
    },
    {
      title: 'Emprendedores y gestores de proyectos turísticos',
      description:
        'Líderes de proyectos o negocios emergentes que buscan aprovechar tecnologías disruptivas y estrategias sostenibles para diferenciarse.',
      icon: 'tabler:briefcase',
    },
    {
      title: 'Responsables de políticas públicas',
      description:
        'Funcionarios y consultores que diseñan, planifican y administran destinos turísticos y buscan integrar tecnología y sostenibilidad en sus procesos.',
      icon: 'tabler:building-community',
    },
    {
      title: 'Entusiastas de la tecnología aplicada al turismo',
      description:
        'Personas interesadas en cómo la inteligencia artificial y las tecnologías emergentes pueden transformar el sector y aportar soluciones innovadoras.',
      icon: 'tabler:robot',
    },
  ],
  studyPlan: {
    duration: '12 semanas',
    totalCredits: '24',
    coreCredits: '16',
    projectCredits: '8',
    projectTitle: 'Proyecto de Impacto',
  },
  curriculumCourses: [
    {
      title: 'Fundamentos del Turismo y Tecnologías Emergentes',
      credits: '8 ECTS',
      itemType: 'Módulo',
      items: [
        'Introducción al turismo sostenible',
        'Políticas y certificaciones de sostenibilidad',
        'Innovaciones tecnológicas aplicadas al turismo',
        'Impactos ambientales, sociales y económicos del turismo',
      ],
    },
    {
      title: 'Innovación turística y proyectos sostenibles',
      credits: '8 ECTS',
      itemType: 'Módulo',
      items: [
        'Tecnologías digitales para el turismo',
        'Inteligencia artificial aplicada al turismo',
        'Sostenibilidad y transformación digital en el turismo',
        'Implementación de soluciones tecnológicas en el turismo sostenible',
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
