import type { DiplomaProgramData } from '~/types/diplomado';

const name = 'Diplomado en Sostenibilidad & ESG - Medio ambiente, Social y Gobierno Corporativo';

export const sostenibilidadEsg: DiplomaProgramData = {
  name,
  metadata: {
    title: name,
    description:
      'Liderar la sostenibilidad como motor del éxito empresarial para liderar cambios empresariales que beneficien a la sociedad y al medio ambiente.',
    keywords:
      'Sostenibilidad, ESG, desarrollo sostenible, gobernanza, responsabilidad social, impacto ético, formación profesional, liderazgo empresarial, Fondo Verde',
  },
  hero: {
    tagline: 'Convocatoria 2027',
    title:
      'Diplomado en<br /><span class="text-secondary">Sostenibilidad &amp; ESG - Medio ambiente, Social y Gobierno Corporativo</span>',
    subtitle: 'Liderar la sostenibilidad como motor del <strong>éxito empresarial</strong>',
    image: {
      src: '~/assets/images/diplomados/fvi-sostenibilidad-ESG_hero.webp',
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
  facultyIds: ['erick-brenes'],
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
    facultyId: 'erick-brenes',
    director: 'Erick Brenes, PhD.',
    role: 'Director del curso',
    heading: 'Liderar la sostenibilidad como motor del',
    highlight: 'éxito empresarial',
    paragraphs: [
      'El desarrollo sostenible y los criterios ambientales, sociales y de gobernanza (ESG) han adquirido cada vez mayor importancia para las empresas, los inversores y las partes interesadas.',
      'El desarrollo sostenible busca satisfacer las necesidades del presente sin comprometer la capacidad de las generaciones futuras para satisfacer sus propias necesidades. Los criterios ESG establecen estándares para que inversores y otras partes interesadas evalúen la sostenibilidad general y el impacto ético de una empresa.',
    ],
  },
  whyChooseItems: [
    {
      title: 'Comprender la sostenibilidad',
      description:
        'Conoce sus fundamentos, métodos, sistemas, conceptos y herramientas de gestión, y cómo medirla mediante diferentes técnicas.',
      icon: 'tabler:leaf',
    },
    {
      title: 'Transformación empresarial sostenible',
      description:
        'Coloca la sostenibilidad en el centro del propósito de la empresa y gestiona su desempeño sostenible a largo plazo.',
      icon: 'tabler:building',
    },
    {
      title: 'Estrategia corporativa y ODS',
      description:
        'Propón estrategias de transformación sostenible al consejo de administración y analiza la incorporación de los Objetivos de Desarrollo Sostenible en la estrategia corporativa.',
      icon: 'tabler:chart-line',
    },
    {
      title: 'Gestión multidisciplinar',
      description:
        'Aplica conocimientos técnicos y herramientas de gestión a proyectos empresariales e industriales con repercusión ambiental, dentro de una economía social y sostenible.',
      icon: 'tabler:settings',
    },
    {
      title: 'Análisis del ciclo de vida',
      description:
        'Aprende a implementar el análisis de sostenibilidad del ciclo de vida para desarrollar métodos que impulsen la sostenibilidad.',
      icon: 'tabler:recycle',
    },
    {
      title: 'Cadenas de suministro resilientes',
      description:
        'Implementa herramientas, marcos y estrategias para construir cadenas de suministro resilientes y eficientes.',
      icon: 'tabler:truck-delivery',
    },
    {
      title: 'Economía circular',
      description:
        'Comprende su significado y evolución, así como la importancia de la ciencia de materiales, las estructuras económicas e institucionales y la tecnología.',
      icon: 'tabler:refresh',
    },
    {
      title: 'Impulsar la sostenibilidad en su ámbito de influencia',
      description:
        'Adquiere herramientas y conocimientos para impulsar la sostenibilidad en tus círculos de influencia.',
      icon: 'tabler:world',
    },
  ],
  audience: [
    {
      title: 'Profesionales que aspiran a ser Directores de Sostenibilidad',
      description:
        'Personas interesadas en liderar, diseñar y ejecutar estrategias de desarrollo sostenible para una organización.',
      icon: 'tabler:users-group',
    },
    {
      title: 'Directores y ejecutivos',
      description: 'Responsables de establecer y ejecutar la agenda y la estrategia de sostenibilidad de sus empresas.',
      icon: 'tabler:briefcase',
    },
    {
      title: 'Consultores y emprendedores',
      description: 'Profesionales enfocados en sostenibilidad.',
      icon: 'tabler:bulb',
    },
    {
      title: 'Responsables y directivos',
      description:
        'Personas con experiencia limitada en sostenibilidad que buscan diseñar y liderar políticas ESG para sus organizaciones.',
      icon: 'tabler:building',
    },
    {
      title: 'Profesionales que buscan formarse en sostenibilidad',
      description: 'Personas especialmente motivadas en formarse en el paradigma ambiental.',
      icon: 'tabler:school',
    },
    {
      title: 'Profesionales que buscan profundizar en el paradigma ambiental',
      description:
        'Personas interesadas en profundizar en el paradigma ambiental como una nueva forma de abordar la realidad y en el desarrollo sustentable como desafío a alcanzar.',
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
      title: 'Dirección y Gestión de la Sostenibilidad',
      credits: '8 ECTS',
      itemType: 'Módulo',
      items: [
        'Teoría de la sustentabilidad ambiental y ODS',
        'Nuevos modelos de emprendimientos socioambientales',
        'Finanzas Ambientales e inclusivas para alcanzar los ODS',
        'Herramientas para la gestión de la Responsabilidad Social. ODS y Empresas B',
      ],
    },
    {
      title: 'Pilares estratégicos para la competitividad empresarial',
      credits: '8 ECTS',
      itemType: 'Módulo',
      items: [
        'Análisis de Ciclo de Vida ISO 14040: Cuantificación del impacto ambiental de un producto',
        'Economía circular en producto y nuevos modelos de negocio',
        'Gobierno y Reputación corporativa',
        'Las cadenas de suministro sostenible (Green Supply Chain)',
      ],
    },
  ],
  finalProject: {
    title: 'Trabajo Final “Proyecto de Impacto”',
    credits: '8 ECTS',
    description:
      'Desarrolla un Proyecto de Impacto que proponga soluciones concretas a problemas complejos del sector.',
    objectives: [
      'Profundizar en las reflexiones individuales sobre los conceptos teóricos y prácticos del programa.',
      'Aplicar el conocimiento adquirido en el programa a casos reales.',
    ],
  },
};
