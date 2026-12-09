import type { DiplomaProgramData } from '~/types/diplomado';

const name = 'Diplomado en Creación de Modelos de Simulación Ambiental';

export const creacionModelosSimulacionAmbiental: DiplomaProgramData = {
  name,
  metadata: {
    title: `${name} | Fondo Verde`,
    description:
      'Aprende a aplicar simulaciones ambientales para análisis confiables en sostenibilidad y gestión de recursos naturales.',
    keywords:
      'simulación ambiental, modelos ambientales, análisis ambiental, sostenibilidad, cambio climático, gestión de aguas, contaminación, impacto ambiental',
  },
  hero: {
    tagline: 'Convocatoria Abierta 2027',
    title: 'Diplomado en<br /><span class="text-secondary">Creación de Modelos de Simulación Ambiental</span>',
    subtitle: 'Modelado y simulación para <strong>alcanzar objetivos de sostenibilidad</strong>',
    image: {
      src: '~/assets/images/diplomados/fvi_diplomado_modelos-simulacion-ambiental_hero.webp',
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
  stats: {
    duration: '12',
    modality: 'Live Online',
    credits: '24 ECTS',
    startDate: '20 ene. 2027',
  },
  facultyIds: ['angela-martin'],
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
    facultyId: 'angela-martin',
    director: 'Ángela Martín Méndez, Lic.',
    role: 'Directora del Diplomado',
    heading: 'Modelado y simulación para alcanzar',
    highlight: 'objetivos de sostenibilidad',
    paragraphs: [
      'Los problemas socioambientales que caracterizan la situación de emergencia planetaria, precisa una nueva área de conocimientos, una Ciencia de la Sostenibilidad, que integre diversos campos y un camino unificado para el desarrollo y la conservación.',
      'Los modelos de simulación ofrecen resultados más rápidos y fiables que otras formas de análisis tradicionales. Permiten abordar la aparente complejidad de los temas ambientales y llegar a conclusiones claras y convincentes.',
      'Se aplican en numerosos ámbitos y problemas medioambientales, como la gestión de aguas, el impacto ambiental de obras públicas, el estudio de los niveles de contaminación, los efectos del cambio climático en los cultivos y la capacidad de pesca sostenible de un caladero, entre otros.',
      'Las empresas y los organismos públicos conocen la utilidad de esta metodología y valoran especialmente a las personas con formación especializada en ella.',
    ],
  },
  whyChooseItems: [
    {
      title: 'Formación práctica en simulación ambiental',
      description:
        'El curso proporciona formación práctica para construir modelos de simulación ambiental, de modo que el alumno pueda aplicar esta metodología en poco tiempo en la empresa, institución u organismo público donde desarrolla su actividad profesional.',
      icon: 'tabler:device-desktop-analytics',
    },
    {
      title: 'Análisis ordenado de problemas complejos',
      description:
        'El alumno adquiere conocimientos teóricos para abordar la complejidad de los temas ambientales, estructurando las causas de una situación, sus efectos y las formas más eficaces de actuar.',
      icon: 'tabler:hierarchy-3',
    },
    {
      title: 'Evaluación de políticas de actuación',
      description:
        'El conocimiento del software de simulación permite abordar rigurosamente los problemas analizados y estudiar el posible impacto de diferentes políticas de actuación.',
      icon: 'tabler:chart-line',
    },
    {
      title: 'Implementación computacional',
      description:
        'Aprenderás a implementar computacionalmente un modelo y realizar simulaciones de modelos ambientales.',
      icon: 'tabler:code',
    },
    {
      title: 'Interpretación rigurosa de resultados',
      description:
        'Conocerás la información necesaria para extraer conclusiones de los resultados numéricos de las simulaciones con rigor científico.',
      icon: 'tabler:microscope',
    },
  ],
  audience: [
    '<strong>Directivos y técnicos de planificación de proyectos ambientales</strong> en empresas, instituciones y organismos públicos.',
    '<strong>Estudiantes de ciencias e ingenierías</strong> y doctorandos que deseen complementar su formación.',
    '<strong>Especialistas en sistemas de información</strong>, dirección de proyectos y planificación operativa y estratégica.',
    '<strong>Investigadores</strong> que quieran analizar sistemas complejos con software de simulación, validar hipótesis y estudiar la sensibilidad del sistema ante distintos cambios.',
    '<strong>Responsables y técnicos municipales y regionales</strong> en gestión de recursos naturales.',
    '<strong>Consultores del área ambiental</strong>, energías renovables, estudios de impacto ambiental y gestión de recursos naturales.',
    '<strong>Consultores</strong> que deseen analizar escenarios futuros y evaluar el impacto de distintas acciones mediante simulaciones.',
    '<strong>Profesionales de empresas e instituciones públicas</strong> que deban identificar formas eficientes de alcanzar sus objetivos mediante software de simulación.',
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
      title: 'Modelos en Ecología y Gestión de Recursos Naturales',
      credits: '8 ECTS',
      itemType: 'Módulo',
      items: [
        'La Dinámica de Sistemas',
        'Construcción de un Modelo de Simulación',
        'Creación de Modelos de Simulación Ambiental',
        'Creación de Modelos de Simulación Social',
      ],
    },
    {
      title: 'Ejercicios prácticos de modelización y simulación de sistemas ambientales',
      credits: '8 ECTS',
      itemType: 'Modelo',
      items: [
        'Dinámica poblacional',
        'Ecología de una reserva natural',
        'Agricultura intensiva',
        'Ganadería intensiva',
        'Gestión pesquera',
        'Evaluación del impacto ambiental',
        'Presa-depredador',
        'Desarrollo de una epidemia',
        'La catástrofe',
        'Gestión de un proyecto',
      ],
    },
  ],
  finalProject: {
    title: 'Trabajo Final: «Proyecto de Impacto»',
    credits: '8 ECTS',
    description:
      'Al final del curso se realiza un Trabajo Final que consiste en desarrollar un Proyecto de Impacto donde se propongan soluciones concretas a problemas complejos del sector. Sus objetivos son:',
    objectives: [
      'Profundizar en las reflexiones individuales sobre los conceptos teóricos y prácticos del programa.',
      'Aplicar el conocimiento adquirido en el programa a casos reales.',
    ],
  },
  registrationFees: [
    {
      title: 'Precio general',
      cost: '1,876',
      cashPrice: '1,787',
      monthlyPrice: '469',
      theme: 'normal',
    },
    {
      title: 'Precio con Beca del 50%',
      cost: '940',
      cashPrice: '895',
      monthlyPrice: '235',
      theme: 'scholarship',
      badge: 'Beca 50%',
    },
    {
      title: 'Precio para exalumnos',
      cost: '1,770',
      cashPrice: '1,682',
      monthlyPrice: '443',
      theme: 'alumni',
    },
  ],
};
