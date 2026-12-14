import type { DiplomaProgramData } from '~/types/diplomado';

const name = 'Diplomado en Gestión Integral del Riesgo de Desastres';

export const gestionIntegralDelRiesgoDeDesastres: DiplomaProgramData = {
  name,
  metadata: {
    title: name,
    description:
      'Desarrolla herramientas para analizar y gestionar el riesgo de desastres con enfoque territorial, participativo y de derechos humanos.',
    keywords:
      'gestión integral del riesgo de desastres, GIRD, prevención, mitigación, adaptación, resiliencia, gobernanza del riesgo, derechos humanos',
  },
  hero: {
    tagline: 'Convocatoria 2027',
    title: 'Diplomado en<br /><span class="text-secondary">Gestión Integral del Riesgo</span> de Desastres',
    subtitle: 'Gestión del riesgo con enfoque integral y de <strong>derechos humanos</strong>',
    image: {
      src: '~/assets/images/diplomados/fv_gestion-Integral-riesgo-desastres_hero.webp',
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
  facultyIds: ['yandy-rodriguez'],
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
    facultyId: 'yandy-rodriguez',
    director: 'Yandy Rodríguez, PhD.',
    role: 'Director del curso',
    heading: 'Comprender el riesgo para fortalecer',
    highlight: 'comunidades más seguras y resilientes',
    paragraphs: [
      'El diplomado aborda los fundamentos, enfoques y herramientas de la Gestión Integral del Riesgo de Desastres (GIRD), analizando los componentes del riesgo, su construcción social y las alternativas de prevención, mitigación y adaptación en distintos escenarios territoriales.',
      'Estudia conceptos como amenaza, vulnerabilidad, exposición, capacidades, resiliencia y gobernanza, además de los factores históricos, económicos, políticos y ambientales que generan condiciones de riesgo.',
      'Promueve el diseño de acciones y políticas públicas con enfoque participativo, territorial y de derechos humanos.',
    ],
  },
  whyChooseItems: [
    {
      title: 'Analizar los componentes del riesgo',
      description: 'Comprende los componentes que intervienen en el riesgo de desastres.',
      icon: 'tabler:alert-triangle',
    },
    {
      title: 'Comprender la construcción social del riesgo',
      description: 'Examina cómo se construyen socialmente las condiciones de riesgo.',
      icon: 'tabler:users-group',
    },
    {
      title: 'Diseñar acciones de prevención',
      description: 'Propón acciones para prevenir los efectos de eventos extremos.',
      icon: 'tabler:shield-check',
    },
    {
      title: 'Impulsar mitigación y adaptación',
      description: 'Diseña alternativas de mitigación y adaptación ante eventos extremos.',
      icon: 'tabler:leaf',
    },
    {
      title: 'Incidir en políticas públicas',
      description:
        'Contribuye a políticas públicas de gestión integral del riesgo con enfoque territorial y participativo.',
      icon: 'tabler:building-community',
    },
    {
      title: 'Integrar los derechos humanos',
      description: 'Aborda la gestión del riesgo desde un enfoque de derechos humanos.',
      icon: 'tabler:scale',
    },
  ],
  audience: [
    {
      title: 'Profesionales de Geografía',
      description: 'Profesionales de la geografía interesados en la gestión del riesgo de desastres.',
      icon: 'tabler:map',
    },
    {
      title: 'Especialistas en ingeniería ambiental',
      description: 'Especialistas en ingeniería ambiental que buscan desarrollar capacidades en GIRD.',
      icon: 'tabler:leaf',
    },
    {
      title: 'Profesionales del Derecho',
      description: 'Profesionales del derecho interesados en la gestión integral del riesgo de desastres.',
      icon: 'tabler:scale',
    },
    {
      title: 'Gestores de recursos financieros',
      description: 'Personas que trabajan en la gestión de recursos financieros.',
      icon: 'tabler:briefcase',
    },
    {
      title: 'Tomadores de decisiones',
      description: 'Tomadores de decisiones en distintos niveles.',
      icon: 'tabler:building-community',
    },
    {
      title: 'Público interesado en la gestión del riesgo',
      description:
        'Público en general interesado en desarrollar capacidades en gestión integral del riesgo de desastres.',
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
      title: 'Análisis transversal de los componentes del riesgo',
      credits: '6 ECTS',
      itemType: 'Módulo',
      items: [
        'Introducción a la GIRD y conceptos clave',
        'Evolución de los paradigmas del riesgo',
        'Marcos internacionales de referencia: SENDAI, ODS, Agenda 2030',
        'Monitoreo, evaluación e indicadores de impacto',
      ],
    },
    {
      title: 'La construcción social y las causas subyacentes del riesgo de desastres',
      credits: '5 ECTS',
      itemType: 'Módulo',
      items: [
        'Características socioeconómicas y GIRD',
        'Capacidades locales y GIRD',
        'Instrumentos de gestión territorial y gobernanza del riesgo',
        'Políticas públicas e incidencia en la GIRD',
      ],
    },
    {
      title: 'Acciones operativas: prevención, mitigación y adaptación',
      credits: '5 ECTS',
      itemType: 'Módulo',
      items: [
        'Medidas de prevención y ordenamiento territorial',
        'Mitigación estructural e ingeniería',
        'Mitigación no estructural: sistemas de alerta temprana',
        'Adaptación climática y soluciones basadas en la naturaleza',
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
