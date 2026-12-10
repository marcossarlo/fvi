import type { DiplomaProgramData } from '~/types/diplomado';

const name = 'Diplomado en Gestión de Proyectos Ambientales';

export const gestionProyectosAmbientales: DiplomaProgramData = {
  name,
  metadata: {
    title: name,
    description:
      'Domina la gestión de proyectos ambientales con un enfoque práctico y mejora tus habilidades para planificar y ejecutar proyectos sostenibles.',
    keywords:
      'Diplomado en Gestión de Proyectos Ambientales, planificación de proyectos, sostenibilidad, ciclo de vida de proyectos, capacitación ambiental',
  },
  hero: {
    tagline: 'Convocatoria Abierta 2027',
    title: 'Diplomado en<br /><span class="text-secondary">Gestión de Proyectos Ambientales</span>',
    subtitle: 'Mejore la forma en que planifica, dirige y controla cada proyecto',
    image: {
      src: '~/assets/images/diplomados/fvi-gestion-proyectos-ambientales_hero.webp',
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
    heading: 'Mejore la forma en que planifica, dirige y controla cada',
    highlight: 'proyecto',
    paragraphs: [
      'Un enfoque práctico para gestionar el ciclo de vida del proyecto, con información paso a paso para ayudar a planificar y ejecutar proyectos.',
      'La sostenibilidad ambiental ha transformado las actividades de desarrollo y organización. La naturaleza transversal e intersectorial de los proyectos ambientales exige preparación para su gestión.',
    ],
  },
  whyChooseItems: [
    {
      title: 'Proyectos ambientales multipropósito',
      description:
        'Aprende a formular y gestionar proyectos que integren el ambiente como sistema, incorporando nuevos valores, conocimientos y destrezas.',
      icon: 'tabler:leaf',
    },
    {
      title: 'Formación y acreditación profesional',
      description:
        'Prepárate para traducir el compromiso con la sustentabilidad en intervenciones concretas y en una nueva forma de actuar profesionalmente.',
      icon: 'tabler:certificate',
    },
    {
      title: 'Planificación y seguimiento',
      description:
        'Identifica problemas, aplica conceptos de planificación y establece sistemas de monitoreo para verificar el avance de los proyectos.',
      icon: 'tabler:clipboard-check',
    },
    {
      title: 'Proyectos sostenibles en distintas escalas',
      description:
        'Adquiere herramientas para formular e instrumentar proyectos sostenibles en entornos urbanos y rurales, desde la micro hasta la macro escala.',
      icon: 'tabler:world',
    },
    {
      title: 'Herramientas y tecnologías adecuadas',
      description:
        'Conoce instrumentos técnico-metodológicos para seleccionar tecnologías apropiadas y diseñar estrategias de gestión ambiental.',
      icon: 'tabler:settings',
    },
    {
      title: 'Buenas prácticas de gestión',
      description:
        'Conoce enfoques sistémicos y prácticos, técnicas de gestión de proyectos y factores del entorno que influyen en las decisiones.',
      icon: 'tabler:chart-line',
    },
  ],
  audience: [
    {
      title: 'Profesionales del área ambiental',
      description:
        'Personas que participan o desean participar como auspiciadores, generadores, directores, planificadores, ejecutores o supervisores de proyectos.',
      icon: 'tabler:leaf',
    },
    {
      title: 'Funcionarios del sector público',
      description:
        'Profesionales del sector público que trabajan en desarrollo sostenible o forman parte de equipos de proyectos.',
      icon: 'tabler:building-community',
    },
    {
      title: 'Titulados universitarios',
      description:
        'Profesionales de ciencias económico-administrativas, ingeniería, arquitectura, derecho, geografía y disciplinas afines interesados en la sustentabilidad ambiental.',
      icon: 'tabler:school',
    },
    {
      title: 'Titulados técnicos',
      description: 'Técnicos que asumen un nuevo rol como gestores de la sustentabilidad ambiental.',
      icon: 'tabler:tool',
    },
    {
      title: 'Profesionales interdisciplinarios',
      description:
        'Personas con perspectiva interdisciplinaria sobre el ambiente y competencias o experiencia en el campo ambiental.',
      icon: 'tabler:users-group',
    },
    {
      title: 'Personas que buscan completar su formación',
      description: 'Quienes desean ampliar su formación en medio ambiente para gestionar actividades relacionadas.',
      icon: 'tabler:book',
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
      title: 'Gerencia de Proyectos Ambientales, aplicando metodología PMI',
      credits: '8 ECTS',
      itemType: 'Módulo',
      items: [
        'Contexto del proyecto',
        'Definición del proyecto',
        'Puesta en marcha y operación del proyecto',
        'Monitoreo, control y cierre del proyecto',
      ],
    },
    {
      title: 'Gerencia de Proyectos Sostenibles, aplicando metodología PMA',
      credits: '8 ECTS',
      itemType: 'Módulo',
      items: [
        'Líder Proyectista y Empresa Proyectual',
        'Pedagogía del Proyecto',
        'Modalidad Pedagógica y Didáctica de Enseñanza',
        'Ejemplos de Buenas Prácticas y Ejercicios Proyectuales',
      ],
    },
  ],
  finalProject: {
    title: 'Trabajo Final: «Proyecto de Impacto»',
    credits: '8 ECTS',
    description:
      'Desarrolla un Proyecto de Impacto que proponga soluciones concretas a problemas complejos del sector.',
    objectives: [
      'Profundizar en las reflexiones individuales sobre los conceptos teóricos y prácticos del programa.',
      'Aplicar el conocimiento adquirido en el programa a casos reales.',
    ],
  },
};
