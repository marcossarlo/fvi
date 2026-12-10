import type { DiplomaProgramData } from '~/types/diplomado';

const name = 'Diplomado en Ingeniería para el Tratamiento de Aguas Especiales';

export const ingenieriaTratamientoAguasEspeciales: DiplomaProgramData = {
  name,
  metadata: {
    title: name,
    description:
      'Domina las tecnologías para el tratamiento de agua y conviértete en un profesional capacitado para garantizar su suministro y tratamiento sostenible.',
    keywords:
      'tratamiento de agua, ingeniería de aguas especiales, sostenibilidad, diplomado en tratamiento de agua, tecnologías de agua',
  },
  hero: {
    tagline: 'Convocatoria Abierta 2027',
    title: 'Diplomado en<br /><span class="text-secondary">Ingeniería para el Tratamiento de Aguas Especiales</span>',
    subtitle: 'Tecnologías convencionales para el tratamiento de agua',
    image: {
      src: '~/assets/images/diplomados/fvi-ingenieria-tratamiento-aguas_hero.webp',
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
    heading: 'Tecnologías convencionales para el tratamiento de',
    highlight: 'agua',
    paragraphs: [
      'El suministro de agua potable y el tratamiento sostenible del agua son esenciales para el bienestar de las comunidades.',
      'El diplomado desarrolla conocimientos sobre el tratamiento del agua y sus tecnologías para formar profesionales capacitados en la materia.',
    ],
  },
  whyChooseItems: [
    {
      title: 'Actualización en tecnologías de tratamiento',
      description:
        'Actualiza tus conocimientos sobre las tecnologías que se desarrollan para el tratamiento del agua, incluidas las de las últimas cinco décadas.',
      icon: 'tabler:refresh',
    },
    {
      title: 'Una visión amplia de la contaminación del agua',
      description:
        'Comprende la problemática de la contaminación del agua y amplía tus posibilidades de desarrollo profesional.',
      icon: 'tabler:droplet-search',
    },
    {
      title: 'Diseño y optimización de sistemas',
      description:
        'Adquiere conocimientos para diseñar, operar y optimizar sistemas de tratamiento de agua potable, marina, salobre, industrial y residual.',
      icon: 'tabler:settings',
    },
    {
      title: 'Tecnologías de intercambio iónico y membranas',
      description:
        'Aprende a evaluar, diseñar y mejorar la eficiencia de tecnologías de intercambio iónico y membranas aplicadas al tratamiento del agua.',
      icon: 'tabler:filter',
    },
    {
      title: 'Tratamiento de aguas residuales',
      description: 'Prepárate para implantar tecnologías adecuadas para el tratamiento de aguas residuales en tu país.',
      icon: 'tabler:building-factory',
    },
  ],
  audience: [
    {
      title: 'Profesionales de producción, calidad y ambiente',
      description:
        'Jefes de producción, calidad y medio ambiente en industrias, profesionales de depuración de aguas, técnicos municipales, consultores y estudiantes de ciencias e ingenierías.',
      icon: 'tabler:users-group',
    },
    {
      title: 'Personal técnico municipal e industrial',
      description:
        'Técnicos y responsables municipales, ingenieros en química, biología o ciencias ambientales y responsables de industrias con tratamiento de aguas residuales.',
      icon: 'tabler:building-community',
    },
    {
      title: 'Responsables de plantas de tratamiento',
      description:
        'Actuales y futuros responsables de la operación de estaciones depuradoras de aguas residuales urbanas e industriales.',
      icon: 'tabler:building-factory',
    },
    {
      title: 'Personas que buscan especialización técnica',
      description:
        'Personas con o sin experiencia en el sector, incluidos licenciados, ingenieros y técnicos medios o superiores que quieran profesionalizar sus conocimientos.',
      icon: 'tabler:school',
    },
    {
      title: 'Profesionales de operación y mantenimiento',
      description:
        'Profesionales y técnicos que supervisan, operan o mantienen plantas de tratamiento, o participan en proyectos relacionados.',
      icon: 'tabler:tool',
    },
    {
      title: 'Ingenieros interesados en el sector del agua',
      description:
        'Titulados técnicos e ingenieros en ciencias que buscan especializarse en gestión industrial del agua y tecnologías de depuración.',
      icon: 'tabler:microscope',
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
      title: 'Sistemas de depuración del agua mediante resinas',
      credits: '6 ECTS',
      itemType: 'Módulo',
      items: [
        'Parámetros fisicoquímicos para la caracterización de fuentes de aguas naturales',
        'Tratamiento del agua mediante resinas de intercambio iónico',
        'Conceptos básicos para la operación con resinas de intercambio iónico',
        'Sistemas de depuración del agua mediante resinas: configuraciones existentes',
      ],
    },
    {
      title: 'Operación con ósmosis inversa y tecnologías de membranas para el tratamiento de agua',
      credits: '5 ECTS',
      itemType: 'Módulo',
      items: [
        'Utilización de la ósmosis inversa en el tratamiento de agua para uso doméstico e industrial',
        'Configuraciones existentes en el módulo de ósmosis inversa',
        'Caracterización de la operación con ósmosis inversa y modelos matemáticos',
        'Tecnologías de pretratamiento y postratamiento en el uso de membranas',
      ],
    },
    {
      title: 'Tecnologías y sistemas para la obtención de agua de consumo y otros usos',
      credits: '5 ECTS',
      itemType: 'Módulo',
      items: [
        'Ablandamiento del agua mediante resinas de intercambio iónico: ejemplos reales y casos de estudio',
        'Sistemas de desmineralización del agua mediante resinas de intercambio iónico: ejemplos reales y casos de estudio',
        'Tecnologías de membrana para obtener agua de consumo y otros usos. Proyecto de inversión de una planta de ósmosis inversa para agua de consumo',
        'Obtención de agua purificada por ósmosis inversa en la industria farmacéutica',
      ],
    },
  ],
  finalProject: {
    title: 'Trabajo Final: «Proyecto de Impacto»',
    credits: '8 ECTS',
    description:
      'Consiste en identificar un problema, proponer una solución y aplicar las herramientas adquiridas en los módulos para demostrar métodos que permitan alcanzar el objetivo final.',
    objectives: [
      'Identificar un problema y proponer una solución.',
      'Aplicar las herramientas adquiridas en los módulos y demostrar métodos para alcanzar el objetivo final.',
    ],
  },
};
