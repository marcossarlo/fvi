import type { DiplomaProgramData } from '~/types/diplomado';

const name = 'Diplomado en Energía Solar';

export const energiaSolar: DiplomaProgramData = {
  name,
  metadata: {
    title: name,
    description:
      'Conoce los principios de la energía solar térmica y fotovoltaica, así como el diseño y funcionamiento de sus sistemas.',
    keywords:
      'energía solar, energía solar térmica, energía solar fotovoltaica, sistemas fotovoltaicos, células solares, energías renovables',
  },
  hero: {
    tagline: 'Convocatoria 2027',
    title: 'Diplomado en<br /><span class="text-secondary">Energía Solar</span>',
    subtitle: 'El crecimiento exponencial de la energía solar <strong>cambiará el mundo</strong>',
    image: {
      src: '~/assets/images/diplomados/fvi_energia-solar_hero.webp',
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
    director: 'Ángel Guillemes Peira, PhD.',
    role: 'Director del curso',
    heading: 'El crecimiento exponencial de la energía solar',
    highlight: 'cambiará el mundo',
    paragraphs: [
      'A mediados de la década de 2030, es probable que la energía solar suministre más electricidad a nivel mundial que cualquier otra fuente combinada. Para la década de 2040, podría superar a todas las demás fuentes de energía juntas.',
      'La continua expansión y adopción de instalaciones de paneles solares generará oportunidades de trabajo para personas calificadas, en particular para quienes completen cursos de capacitación fotovoltaica.',
    ],
  },
  whyChooseItems: [
    {
      title: 'Comprensión integral de las células solares',
      description:
        'Comprende los procesos físicos fundamentales de las células solares, así como el diseño y funcionamiento de los sistemas fotovoltaicos.',
      icon: 'tabler:solar-panel',
    },
    {
      title: 'Diseño e instalación fotovoltaica',
      description:
        'Estudia el diseño e instalación de sistemas fotovoltaicos y la conversión de esta energía, desde una visión general del sistema hasta los principios científicos de las células solares.',
      icon: 'tabler:settings',
    },
  ],
  audience: [
    {
      title: 'Ingenieros',
      description: 'Profesionales interesados en diseñar y optimizar sistemas fotovoltaicos.',
      icon: 'tabler:tool',
    },
    {
      title: 'Profesionales de Ciencia y Tecnología',
      description:
        'Personas involucradas en la producción o venta de sistemas solares, o interesadas en el campo de la energía solar.',
      icon: 'tabler:atom',
    },
    {
      title: 'Profesionales con formación científica, técnica o de ingeniería',
      description:
        'Personas con formación científica, técnica, de ingeniería o gestión industrial que buscan ampliar sus conocimientos y habilidades en energía solar.',
      icon: 'tabler:school',
    },
    {
      title: 'Profesionales de empresas de energía solar',
      description:
        'Personas que trabajan en energía solar térmica de baja temperatura, climatización ambiental, generación fotovoltaica y termoeléctrica, sistemas integrados, autónomos o de microgeneración.',
      icon: 'tabler:building',
    },
    {
      title: 'Personas motivadas por el sector solar',
      description: 'Quienes se sienten motivados por este sector en crecimiento.',
      icon: 'tabler:users-group',
    },
    {
      title: 'Interesados en los principios de las células solares',
      description: 'Quienes desean comprender en detalle los principios físicos de cada tipo de célula solar.',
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
      title: 'Energía Solar Térmica',
      credits: '8 ECTS',
      itemType: 'Módulo',
      items: [
        'La Energía Solar Térmica',
        'Definición de las tecnologías de referencia',
        'Energía Solar Térmica de baja y mediana temperatura',
        'Aplicaciones y usos de la energía solar térmica',
      ],
    },
    {
      title: 'Energía Solar Fotovoltaica',
      credits: '8 ECTS',
      itemType: 'Módulo',
      items: [
        'La Energía Solar Fotovoltaica',
        'Análisis instalaciones fotovoltaicas',
        'Instalaciones fotovoltaicas conectadas a la red',
        'Instalaciones fotovoltaicas aisladas',
      ],
    },
  ],
  finalProject: {
    title: 'Trabajo Final: «Proyecto de Impacto»',
    credits: '8 ECTS',
    description:
      'Desarrolla un Proyecto de Impacto donde propongas soluciones concretas a problemas complejos del sector.',
    objectives: [
      'Profundizar en las reflexiones individuales sobre los conceptos teóricos y prácticos del programa.',
      'Aplicar el conocimiento adquirido en el programa a casos reales.',
    ],
  },
};
