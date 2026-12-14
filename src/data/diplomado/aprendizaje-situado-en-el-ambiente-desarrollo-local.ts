import type { DiplomaProgramData } from '~/types/diplomado';

const name = 'Diplomado en Aprendizaje situado en el ambiente y el desarrollo local';

export const aprendizajeSituadoAmbienteDesarrolloLocal: DiplomaProgramData = {
  name,
  metadata: {
    title: name,
    description:
      'Diseña propuestas ambientales con impacto social mediante el aprendizaje situado, la justicia ambiental, la participación comunitaria y el desarrollo local.',
    keywords:
      'aprendizaje situado, ambiente, desarrollo local, propuestas ambientales, justicia ambiental, participación comunitaria, Place-Based Education, educación ambiental',
  },
  hero: {
    tagline: 'Convocatoria 2027',
    title:
      'Diplomado en<br /><span class="text-secondary">Aprendizaje situado en el ambiente</span> y el desarrollo local',
    subtitle:
      'Diseña propuestas ambientales que articulen la <strong>justicia ambiental, la participación comunitaria y el desarrollo local</strong>',
    image: {
      src: '~/assets/images/diplomados/fvi_aprendizaje-situado_hero.webp',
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
  facultyIds: ['diana-duran'],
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
    facultyId: 'diana-duran',
    director: 'Dra. Diana Durán',
    role: 'Directora del curso',
    heading: 'El ambiente y los territorios como',
    highlight: 'escenarios de aprendizaje, memoria y conflicto',
    paragraphs: [
      'El aprendizaje situado se vincula con los contextos históricos y territoriales donde los actores sociales construyen colectivamente saberes y acciones.',
      'El diplomado propone reconocer el ambiente y los territorios como escenarios de aprendizaje, memoria y conflicto, y diseñar propuestas que integren justicia ambiental, participación comunitaria y desarrollo local.',
      'Se plantea como un laboratorio ambiental que conecta la innovación con la vida comunitaria, la ciencia con el desarrollo local y la memoria con el presente y el futuro.',
    ],
  },
  whyChooseItems: [
    {
      title: 'Comprender el aprendizaje situado',
      description: 'Implementa el aprendizaje situado como herramienta para interpretar el ambiente.',
      icon: 'tabler:book',
    },
    {
      title: 'Abordar problemáticas socioambientales',
      description: 'Aplica este enfoque a la resolución de problemáticas socioambientales locales.',
      icon: 'tabler:leaf',
    },
    {
      title: 'Integrar sustentabilidad en el desarrollo local',
      description:
        'Diseña e integra principios de sustentabilidad ambiental en planes de desarrollo local y en otras escalas.',
      icon: 'tabler:chart-line',
    },
    {
      title: 'Fortalecer la identidad territorial',
      description:
        'Desarrolla metodologías formativas basadas en el lugar (Place-Based Education) que fortalezcan el arraigo comunitario y la identidad territorial.',
      icon: 'tabler:map',
    },
    {
      title: 'Co-diseñar estrategias participativas',
      description:
        'Promueve la gestión ambiental urbana y rural con participación activa de la ciudadanía y los actores locales.',
      icon: 'tabler:users-group',
    },
    {
      title: 'Formular proyectos ambientales',
      description:
        'Orienta proyectos de gestión al desarrollo local, la conservación de ecosistemas clave y la mitigación del cambio climático.',
      icon: 'tabler:building-community',
    },
  ],
  audience: [
    {
      title: 'Docentes de educación básica y superior',
      description:
        'Profesores que ejercen la docencia y realizan actividades de aprendizaje situado en el ambiente y el desarrollo local.',
      icon: 'tabler:chalkboard',
    },
    {
      title: 'Directivos de entidades educacionales',
      description: 'Directivos que realizan actividades de aprendizaje situado en el ambiente y el desarrollo local.',
      icon: 'tabler:building',
    },
    {
      title: 'Profesionales que buscan formación pedagógica',
      description:
        'Profesionales de diversas disciplinas interesados en fortalecer sus capacidades sobre aprendizaje situado en el ambiente y desarrollo local.',
      icon: 'tabler:users-group',
    },
    {
      title: 'Graduados y licenciados de áreas afines',
      description:
        'Personas con títulos en Pedagogía, Biología, Ciencias Ambientales, Geología, Agronomía, Química u otras áreas afines.',
      icon: 'tabler:school',
    },
    {
      title: 'Profesionales de Geografía y Humanidades',
      description:
        'Profesionales de Geografía, Humanidades, Ciencias Ambientales, Historia, Biología y otras disciplinas.',
      icon: 'tabler:book',
    },
    {
      title: 'Responsables de las Administraciones Públicas',
      description: 'Personas responsables de administraciones estatales, regionales y locales.',
      icon: 'tabler:building-community',
    },
    {
      title: 'Personas vinculadas con organizaciones no gubernamentales',
      description:
        'Personas relacionadas con organizaciones no gubernamentales y la solidaridad a nivel nacional, departamental o municipal.',
      icon: 'tabler:heart-handshake',
    },
    {
      title: 'Funcionarios públicos de gestión ambiental y educación',
      description: 'Funcionarios públicos relacionados con la gestión ambiental y la educación ambiental.',
      icon: 'tabler:building',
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
      title: 'Fundamentos del Aprendizaje Situado y Lectura del Territorio',
      credits: '8 ECTS',
      itemType: 'Módulo',
      items: [
        'Epistemología del aprendizaje situado',
        'Diagnóstico socioambiental participativo',
        'Pedagogías del ambiente',
        'Educación basada en el lugar (Place-Based Education)',
      ],
    },
    {
      title: 'Sustentabilidad y Modelos de Desarrollo Local',
      credits: '8 ECTS',
      itemType: 'Módulo',
      items: [
        'Concepto y características del desarrollo local',
        'Integración del desarrollo local y el aprendizaje situado',
        'Dimensión cultural y simbólica del desarrollo local',
        'Gobernanza ambiental y participación ciudadana',
      ],
    },
  ],
  finalProject: {
    title: 'Trabajo Final “Proyecto de Impacto”',
    credits: '8 ECTS',
    description:
      'Formula un proyecto de impacto mediante el diseño de una intervención educativa o comunitaria situada que resuelva un problema real del entorno.',
    objectives: ['Diseñar una intervención educativa o comunitaria situada que resuelva un problema real del entorno.'],
  },
};
