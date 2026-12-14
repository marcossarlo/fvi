import type { DiplomaProgramData } from '~/types/diplomado';

const name = 'Diplomado en Educación Ambiental, diseño de proyectos ambientales en centros escolares';

export const educacionAmbientalCentrosEscolares: DiplomaProgramData = {
  name,
  metadata: {
    title: name,
    description:
      'Desarrolla proyectos de educación ambiental en centros escolares con metodologías interdisciplinarias para fomentar la participación ciudadana y el aprendizaje-servicio.',
    keywords:
      'Diplomado en educación ambiental, diseño de proyectos ambientales, aprendizaje-servicio, participación ciudadana, transformación docente, metodologías educativas, sostenibilidad escolar, crisis ambiental, innovación pedagógica, proyectos comunitarios',
  },
  hero: {
    tagline: 'Convocatoria 2027',
    title:
      'Diplomado en<br /><span class="text-secondary">Educación Ambiental,</span> diseño de proyectos ambientales en centros escolares',
    subtitle: 'La educación no escapa al impacto de la <strong>crisis ambiental planetaria</strong>',
    image: {
      src: '~/assets/images/diplomados/fvi_educacion-ambiental_hero.webp',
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
    heading: 'La educación no escapa al impacto de la',
    highlight: 'crisis ambiental planetaria',
    paragraphs: [
      'La educación ambiental enfoca los problemas ambientales de las comunidades e incentiva propuestas didácticas interdisciplinarias, críticas y comunitarias.',
      'El programa promueve competencias para desarrollar proyectos de educación ambiental, especialmente los vinculados con la solidaridad y la participación ciudadana.',
    ],
  },
  whyChooseItems: [
    {
      title: 'Profundizar en educación ambiental',
      description:
        'Afianza conceptos, difunde procedimientos, plantea recomendaciones pedagógico-didácticas y promueve innovaciones, incluidas las vinculadas con el aprendizaje-servicio.',
      icon: 'tabler:book',
    },
    {
      title: 'Transformar la práctica docente',
      description:
        'Desarrolla proyectos que favorecen la transformación de la práctica docente de acuerdo con los principios metodológicos de la educación ambiental.',
      icon: 'tabler:school',
    },
    {
      title: 'Aplicar experiencias educativas solidarias',
      description:
        'Difunde y profundiza la metodología de la educación ambiental mediante la aplicación de sus principios y procedimientos.',
      icon: 'tabler:users-group',
    },
    {
      title: 'Proyectar la educación ambiental en la comunidad',
      description: 'Promueve una mayor proyección comunitaria de la educación ambiental.',
      icon: 'tabler:building-community',
    },
    {
      title: 'Diseñar y evaluar programas ambientales',
      description:
        'Promueve criterios e instrumentos para diseñar, desarrollar, aplicar y evaluar programas de educación ambiental en contextos formales y no formales.',
      icon: 'tabler:clipboard-check',
    },
    {
      title: 'Vincular currículo y calidad educativa',
      description:
        'Impulsa políticas y acciones de desarrollo curricular en educación ambiental y su vínculo con la calidad del servicio a la comunidad educativa mediante la capacitación.',
      icon: 'tabler:school',
    },
  ],
  audience: [
    {
      title: 'Docentes de educación básica y superior',
      description: 'Profesores que ejercen la docencia y realizan actividades de educación ambiental.',
      icon: 'tabler:chalkboard',
    },
    {
      title: 'Directivos de entidades educacionales',
      description: 'Directivos de entidades educacionales que realizan actividades de educación ambiental.',
      icon: 'tabler:building',
    },
    {
      title: 'Profesionales que buscan formación pedagógica',
      description:
        'Profesionales de diversas disciplinas interesados en fortalecer sus capacidades en educación ambiental.',
      icon: 'tabler:users-group',
    },
    {
      title: 'Graduados y licenciados de áreas afines',
      description:
        'Personas con títulos de Pedagogía, Biología, Ciencias Ambientales, Geología, Agronomía, Química u otras áreas señaladas por el programa.',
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
        'Personas relacionadas con organizaciones no gubernamentales y la solidaridad en los ámbitos nacional, departamental o municipal.',
      icon: 'tabler:heart-handshake',
    },
    {
      title: 'Funcionarios públicos de gestión ambiental y educación',
      description:
        'Funcionarios vinculados a la gestión ambiental y la educación ambiental a nivel nacional, departamental o municipal.',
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
      title: 'Educación ambiental ante la crisis ecológica planetaria',
      credits: '6 ECTS',
      itemType: 'Módulo',
      items: [
        'Perspectivas del medio ambiente planetario',
        'La Educación Ambiental en el Siglo XXI',
        'Problemas ambientales: la metodología de los conflictos ambientales y la solidaridad en acción',
        'Los proyectos de aprendizaje-servicio en educación ambiental',
      ],
    },
    {
      title: 'Enfoque del aprendizaje-servicio basado en la sostenibilidad',
      credits: '5 ECTS',
      itemType: 'Módulo',
      items: [
        'Nuevas perspectivas pedagógicas de la educación ambiental',
        'Aspectos didácticos de la educación ambiental y su integración con proyectos solidarios',
        'Modelos de experiencias: trabajos de campo, iniciativas solidarias asistemáticas, servicio comunitario y aprendizaje-servicio',
        'Experiencias de aprendizaje en educación ambiental',
      ],
    },
    {
      title: 'Diseño de Proyectos de Educación Ambiental',
      credits: '5 ECTS',
      itemType: 'Módulo',
      items: [
        'Etapas para la realización de un proyecto de aprendizaje-servicio en educación ambiental',
        'Estudios de caso sobre proyectos exitosos en educación ambiental',
        'Herramientas para la elaboración de proyectos en educación ambiental',
        'La evaluación en educación ambiental',
      ],
    },
  ],
  finalProject: {
    title: 'Trabajo Final “Proyecto de Impacto”',
    credits: '8 ECTS',
    description:
      'Identifica un problema, propone una solución y emplea las herramientas adquiridas en los módulos para demostrar métodos que permitan alcanzar el objetivo final.',
    objectives: [
      'Profundizar en las reflexiones individuales sobre los conceptos teóricos y prácticos del programa.',
      'Aplicar el conocimiento adquirido en el programa a casos reales.',
    ],
  },
};
