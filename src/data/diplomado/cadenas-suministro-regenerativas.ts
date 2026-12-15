import type { DiplomaProgramData } from '~/types/diplomado';

const name = 'Diplomado en Cadenas de Suministro Regenerativas';

export const cadenasSuministroRegenerativas: DiplomaProgramData = {
  name,
  metadata: {
    title: name,
    description:
      'Transforma cadenas de suministro en sistemas que regeneran ecosistemas, comunidades y territorios mediante economía regenerativa y gestión de operaciones.',
    keywords:
      'cadenas de suministro regenerativas, economía regenerativa, abastecimiento, logística, compras, sostenibilidad, ESG, gobernanza, impacto territorial',
  },
  hero: {
    tagline: 'Convocatoria 2027',
    title: 'Diplomado en<br /><span class="text-secondary">Cadenas de Suministro</span> Regenerativas',
    subtitle:
      'Rediseña cadenas de valor como sistemas vivos que generan <strong>valor ecológico, social y económico</strong>',
    image: {
      src: '~/assets/images/diplomados/fvi_cadenas-suministro-regenerativas_hero.webp',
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
  facultyIds: ['marcelo-valenzuela'],
  tabs: [
    { id: 'presentacion', label: '1. Presentación' },
    { id: 'por-que-elegir', label: '2. ¿Por qué elegirnos?' },
    { id: 'a-quien-va-dirigido', label: '3. ¿A quién va dirigido?' },
    { id: 'desempeno-laboral', label: '4. Desempeño laboral' },
    { id: 'malla-academica', label: '5. Malla académica' },
    { id: 'modalidad', label: '6. Modalidad' },
    { id: 'profesores-ponentes', label: '7. Profesores y ponentes' },
    { id: 'proceso-admision', label: '8. Proceso de admisión' },
    { id: 'evaluacion-titulacion', label: '9. Evaluación y Titulación' },
    { id: 'descuentos-becas', label: '10. Descuentos y becas' },
    { id: 'derechos-de-inscripcion', label: '11. Derechos de inscripción' },
    { id: 'medios-de-pago', label: '12. Medios de Pago' },
  ],
  presentation: {
    facultyId: 'marcelo-valenzuela',
    director: 'Marcelo Valenzuela, PhD(c)',
    role: 'Director del Programa',
    heading: 'De la sostenibilidad a la',
    highlight: 'regeneración de cadenas de valor',
    paragraphs: [
      'El programa forma profesionales capaces de transformar cadenas de valor en sistemas vivos que regeneran ecosistemas, comunidades y territorios.',
      'Integra economía regenerativa, pensamiento sistémico y gestión de operaciones para abordar estratégicamente los desafíos de abastecimiento, logística y compras.',
      'Los participantes aprenden a mapear cadenas, identificar puntos de apalancamiento, diseñar intervenciones regenerativas y medir impactos ecológicos, sociales y económicos.',
    ],
  },
  whyChooseItems: [
    {
      title: 'Comprender la economía regenerativa',
      description: 'Comprende los principios de economía regenerativa y su aplicación en cadenas de suministro.',
      icon: 'tabler:refresh',
    },
    {
      title: 'Diseñar cadenas regenerativas',
      description:
        'Diseña y rediseña cadenas de suministro que regeneren ecosistemas, comunidades y capital social, además de ser rentables.',
      icon: 'tabler:route',
    },
    {
      title: 'Medir impacto y gestionar el cambio',
      description:
        'Implementa herramientas de diagnóstico, medición de impacto y gestión del cambio para transitar a modelos regenerativos.',
      icon: 'tabler:chart-line',
    },
    {
      title: 'Liderar proyectos de transformación',
      description:
        'Lidera proyectos regenerativos en organizaciones públicas, privadas y comunitarias articulando múltiples actores del territorio.',
      icon: 'tabler:users-group',
    },
  ],
  audience: [
    {
      title: 'Profesionales de logística y operaciones',
      description:
        'Profesionales de logística, operaciones, compras, abastecimiento y comercio internacional que buscan modelos regenerativos.',
      icon: 'tabler:truck',
    },
    {
      title: 'Profesionales de sostenibilidad y ESG',
      description:
        'Profesionales de sostenibilidad, ESG, cambio climático, economía circular y responsabilidad social empresarial.',
      icon: 'tabler:leaf',
    },
    {
      title: 'Emprendedores y consultores',
      description:
        'Emprendedores y consultores que diseñan e implementan soluciones de impacto en distintos sectores y territorios.',
      icon: 'tabler:bulb',
    },
    {
      title: 'Directivos y tomadores de decisión',
      description:
        'Directivos y líderes interesados en integrar la regeneración en la estrategia y gobernanza de la cadena de valor.',
      icon: 'tabler:briefcase',
    },
  ],
  professionalOutcomes: {
    title: 'Desempeño laboral',
    subtitle: 'Podrás desempeñarte en:',
    items: [
      {
        title: 'Liderazgo en supply chain y logística',
        description:
          'Conduce áreas de supply chain, logística y abastecimiento en organizaciones públicas, privadas y del tercer sector.',
        icon: 'tabler:truck',
      },
      {
        title: 'Gestión de compras y proveedores',
        description:
          'Diseña estrategias regenerativas en compras y relación con proveedores con criterios socioambientales.',
        icon: 'tabler:building-store',
      },
      {
        title: 'Gestión de sostenibilidad y ESG',
        description: 'Lidera programas de sostenibilidad y ESG asociados a la transición hacia modelos regenerativos.',
        icon: 'tabler:leaf',
      },
      {
        title: 'Dirección de proyectos de impacto',
        description: 'Conduce proyectos de transformación regenerativa y procesos de cambio organizacional.',
        icon: 'tabler:chart-line',
      },
      {
        title: 'Consultoría especializada',
        description:
          'Asesora a organizaciones sobre estrategias regenerativas, pensamiento sistémico e innovación en modelos de negocio.',
        icon: 'tabler:bulb',
      },
      {
        title: 'Articulación multiactor',
        description:
          'Facilita iniciativas colaborativas en cadenas productivas y territorios, conectando actores internos y externos.',
        icon: 'tabler:users-group',
      },
    ],
  },
  studyPlan: {
    duration: 'tres meses',
    totalCredits: '24',
    coreCredits: '16',
    projectCredits: '8',
    projectTitle: 'Proyecto de Impacto',
  },
  curriculumCourses: [
    {
      title: 'Fundamentos y Diseño de Cadenas de Suministro Regenerativas',
      credits: '8 ECTS',
      itemType: 'Módulo',
      items: [
        'Introducción a la Economía Regenerativa y Cadenas de Suministro',
        'Pensamiento Sistémico y Mapeo de la Cadena de Valor',
        'Estrategias Regenerativas en Abastecimiento y Operaciones',
        'Métricas, Indicadores y Modelos de Negocio Regenerativos',
      ],
    },
    {
      title: 'Implementación, Gobernanza y Escalamiento',
      credits: '8 ECTS',
      itemType: 'Módulo',
      items: [
        'Diseño de Proyectos de Transformación Regenerativa',
        'Gobernanza colaborativa en cadenas de suministro complejas y multiactor',
        'Herramientas de Gestión del Cambio y Liderazgo Regenerativo',
        'Escalamiento, Comunicación de Impacto y Roadmap',
      ],
    },
  ],
  finalProject: {
    title: 'Trabajo Final “Proyecto de Impacto”',
    credits: '8 ECTS',
    description:
      'Desarrolla un Proyecto de Impacto enfocado en el rediseño regenerativo de una cadena de suministro concreta, de una organización o de un caso territorial.',
    objectives: [
      'Elabora un diagnóstico sistémico de la cadena y propone una intervención regenerativa.',
      'Define indicadores de impacto y un roadmap de implementación.',
    ],
  },
};
