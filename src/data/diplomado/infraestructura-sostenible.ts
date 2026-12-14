import type { DiplomaProgramData } from '~/types/diplomado';

const name = 'Diplomado en Infraestructura Sostenible';

export const infraestructuraSostenible: DiplomaProgramData = {
  name,
  metadata: {
    title: name,
    description:
      'Desarrolla herramientas para asegurar la sostenibilidad integral de proyectos de infraestructura, desde su diseño y planeación hasta su operación.',
    keywords:
      'infraestructura sostenible, sostenibilidad integral, proyectos de infraestructura, resiliencia climática, desempeño sostenible, gestión de impacto, ESG',
  },
  hero: {
    tagline: 'Convocatoria 2027',
    title: 'Diplomado en<br /><span class="text-secondary">Infraestructura Sostenible</span>',
    subtitle:
      'Integra sostenibilidad y resiliencia para generar <strong>valor social, ambiental y económico</strong> en proyectos de infraestructura',
    image: {
      src: '~/assets/images/diplomados/fvi_infraestructura-sostenible_hero.webp',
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
  facultyIds: ['victoria-freyssinier'],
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
    facultyId: 'victoria-freyssinier',
    director: 'Victoria Freyssinier, MSc. PhDc',
    role: 'Directora del curso',
    heading: 'Proyectos de infraestructura con',
    highlight: 'valor social, ambiental y económico a largo plazo',
    paragraphs: [
      'La descarbonización, los criterios ESG y la necesidad de infraestructura resiliente exigen que los proyectos integren criterios técnicos, financieros y ambientales.',
      'El diplomado ofrece herramientas de aseguramiento de la sostenibilidad a lo largo del ciclo de vida de los proyectos, dirigidas a profesionales que participan en su diseño, planeación y operación.',
    ],
  },
  whyChooseItems: [
    {
      title: 'Comprender la sostenibilidad integral',
      description: 'Aborda la sostenibilidad en infraestructura desde un enfoque integral.',
      icon: 'tabler:world',
    },
    {
      title: 'Integrar aspectos sociales y técnicos',
      description:
        'Operacionaliza componentes sociales y técnicos constructivos de la sostenibilidad en proyectos de infraestructura.',
      icon: 'tabler:building-community',
    },
    {
      title: 'Incorporar ambiente y resiliencia',
      description:
        'Considera los aspectos ambientales, la resiliencia y el liderazgo colaborativo en la sostenibilidad integral.',
      icon: 'tabler:leaf',
    },
    {
      title: 'Aplicar una metodología de aseguramiento',
      description: 'Lleva una metodología de aseguramiento de la sostenibilidad a proyectos reales.',
      icon: 'tabler:check',
    },
    {
      title: 'Gestionar el desempeño sostenible',
      description: 'Gestiona el desempeño sostenible en las distintas fases del proyecto.',
      icon: 'tabler:chart-line',
    },
    {
      title: 'Diseñar mejoras basadas en evidencia',
      description: 'Propón estrategias de mejora continua basadas en evidencia.',
      icon: 'tabler:chart-bar',
    },
  ],
  audience: [
    {
      title: 'Profesionales de ingeniería',
      description: 'Profesionales del sector infraestructura con formación o funciones en ingeniería.',
      icon: 'tabler:building',
    },
    {
      title: 'Profesionales de arquitectura y planeación',
      description: 'Profesionales de arquitectura y planeación vinculados al sector infraestructura.',
      icon: 'tabler:map',
    },
    {
      title: 'Organizaciones y cooperación internacional',
      description: 'Organizaciones gremiales, bancos multilaterales y entidades de cooperación internacional.',
      icon: 'tabler:world',
    },
    {
      title: 'Funcionarios y responsables de proyectos',
      description: 'Funcionarios públicos y personas responsables o participantes en proyectos estratégicos.',
      icon: 'tabler:building-community',
    },
    {
      title: 'Contratistas y subcontratistas',
      description: 'Contratistas y subcontratistas que participan en proyectos de infraestructura.',
      icon: 'tabler:briefcase',
    },
    {
      title: 'Consultores, académicos e investigadores',
      description:
        'Consultores ESG o de sostenibilidad, académicos e investigadores en infraestructura y desarrollo sostenible.',
      icon: 'tabler:school',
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
      title: 'Gestión estratégica de la sostenibilidad en proyectos de infraestructura',
      credits: '8 ECTS',
      itemType: 'Módulo',
      items: [
        'Principios de Planeación sostenible para proyectos de alto impacto',
        'Gestión de impacto/riesgo preventivo y desempeño sostenible en el ciclo de vida',
        'Liderazgo y toma de decisiones en proyectos sostenibles',
        'Uso sostenible de recursos: energía, agua y materiales',
      ],
    },
    {
      title: 'Impacto social, ambiental y resiliencia en infraestructura',
      credits: '8 ECTS',
      itemType: 'Módulo',
      items: [
        'Gestión social con visión integrativa en proyectos de infraestructura',
        'Gestión preventiva y regenerativa de impactos en la naturaleza',
        'Gestión de la resiliencia: adaptación de los proyectos al cambio climático',
        'Casos prácticos y estrategias de sostenibilidad en proyectos internacionales',
      ],
    },
  ],
  finalProject: {
    title: 'Trabajo Final “Proyecto de Impacto”',
    credits: '8 ECTS',
    description:
      'Desarrolla un proyecto aplicado para evaluar el desempeño sostenible de un proyecto de infraestructura real o hipotético. Realiza un diagnóstico integral basado en evidencia y propone estrategias de mejora para optimizar su valor sostenible en el ciclo de vida.',
    objectives: [
      'Integrar conocimientos para evaluar gobernanza, uso de recursos, impacto social y ambiental y resiliencia climática.',
      'Fortalecer la capacidad de análisis, toma de decisiones y formulación de soluciones en contextos reales.',
    ],
  },
};
