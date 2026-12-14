import type { DiplomaProgramData } from '~/types/diplomado';

const name = 'Diplomado en Finanzas Responsables y Mercado de Carbono';

export const finanzasResponsablesMercadoCarbono: DiplomaProgramData = {
  name,
  metadata: {
    title: name,
    description:
      'Domina las finanzas responsables, los bonos verdes, los criterios ASG y los créditos de carbono para impulsar una economía resiliente en Latinoamérica.',
    keywords:
      'finanzas sostenibles, mercado de carbono, créditos de carbono, finanzas responsables, bonos verdes, criterios ASG, inversión de impacto, financiamiento climático',
  },
  hero: {
    tagline: 'Convocatoria 2027',
    title: 'Diplomado en<br /><span class="text-secondary">Finanzas Responsables y Mercado de Carbono</span>',
    subtitle: 'Impulsa una economía más resiliente con <strong>finanzas sostenibles y mercados de carbono</strong>',
    image: {
      src: '~/assets/images/diplomados/fvi_finanzas-responsables_hero.webp',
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
    heading: 'Finanzas sostenibles para generar',
    highlight: 'valor ambiental, social y económico a largo plazo',
    paragraphs: [
      'Este programa ofrece conocimientos y herramientas para desenvolverse en las finanzas sostenibles y en los mercados de carbono.',
      'Aborda los principios de las finanzas sostenibles, los bonos verdes, la integración ESG, la inversión de impacto y las tendencias de los mercados financieros y de carbono. Combina fundamentos teóricos y ejemplos prácticos para apoyar iniciativas sostenibles, decisiones de inversión informadas y la transición hacia una economía global más resiliente.',
    ],
  },
  whyChooseItems: [
    {
      title: 'Comprender los principios ASG',
      description:
        'Conoce cómo los criterios ambientales, sociales y de gobernanza pueden modelar las inversiones responsables.',
      icon: 'tabler:chart-line',
    },
    {
      title: 'Entender el cambio climático y el carbono',
      description:
        'Aprende los fundamentos del cambio climático, las emisiones de gases de efecto invernadero y el papel de los mercados de carbono en la mitigación.',
      icon: 'tabler:cloud',
    },
    {
      title: 'Conocer los créditos de carbono',
      description:
        'Comprende sus principios y cómo los mecanismos financieros pueden impulsar la acción climática y el crecimiento sostenible.',
      icon: 'tabler:coins',
    },
    {
      title: 'Explorar las finanzas del carbono',
      description: 'Obtén una comprensión integral de sus mecanismos y del comercio de créditos de carbono.',
      icon: 'tabler:chart-pie',
    },
    {
      title: 'Analizar casos y ejercicios prácticos',
      description:
        'Explora el financiamiento del carbono, la compensación de carbono y el comercio de carbono mediante estudios de caso y ejercicios.',
      icon: 'tabler:briefcase',
    },
    {
      title: 'Evaluar oportunidades y desafíos',
      description:
        'Examina las oportunidades y los desafíos asociados con los mecanismos de financiamiento, compensación y comercio de carbono.',
      icon: 'tabler:scale',
    },
  ],
  audience: [
    {
      title: 'Gobiernos y sector público',
      description:
        'Personas y equipos que buscan ampliar el financiamiento para la acción climática desde la perspectiva del sector público.',
      icon: 'tabler:building-community',
    },
    {
      title: 'Planificación y gestión de finanzas sostenibles',
      description:
        'Personal político, de planificación y técnico responsable de gestionar o movilizar financiamiento verde, climático, responsable o azul, a nivel nacional o subnacional.',
      icon: 'tabler:chart-line',
    },
    {
      title: 'Organizaciones paragubernamentales',
      description: 'Personal de bancos estatales o centrales y de empresas estatales o paraestatales.',
      icon: 'tabler:building-bank',
    },
    {
      title: 'Auditoría y mercados de valores',
      description: 'Integrantes de organismos superiores de auditoría y comisiones de valores o de bolsa.',
      icon: 'tabler:scale',
    },
    {
      title: 'Sector privado y facilitadores del mercado',
      description: 'Partes interesadas y facilitadores que influyen y posibilitan las inversiones responsables.',
      icon: 'tabler:briefcase',
    },
    {
      title: 'Sociedad civil, investigación y ciudadanía',
      description:
        'Profesionales de ONG, grupos de la sociedad civil, centros de investigación e institutos de educación y formación, así como ciudadanos interesados en la sostenibilidad y la acción climática.',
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
      title: 'Finanzas responsables y marcos de referencia',
      credits: '8 ECTS',
      itemType: 'Módulo',
      items: [
        'Introducción a las Finanzas Sostenibles, Principios A.S.G. y Cambio Climático',
        'Sostenibilidad en el sector de los servicios financieros y marcos regulatorios',
        'Productos financieros verdes, sostenibles, mercados y estrategias de inversión',
        'Desarrollo de estrategias de sostenibilidad, innovaciones fintech verdes y soluciones basadas en la naturaleza',
      ],
    },
    {
      title: 'Financiamiento y créditos de carbono',
      credits: '8 ECTS',
      itemType: 'Módulo',
      items: [
        'Introducción al cambio climático y principios de financiamiento del carbono',
        'Compensación de emisiones, créditos de carbono y desarrollo de proyectos de carbono',
        'Medición, Informe y Verificación (MRV) del carbono',
        'Comercio, mercados y financiamiento e inversión en carbono',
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
