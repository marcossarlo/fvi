import type { DiplomaProgramData } from '~/types/diplomado';

const name = 'Diplomado en Medicina de la Conservación y Biodiversidad';

export const medicinaConservacionBiodiversidad: DiplomaProgramData = {
  name,
  metadata: {
    title: `${name}`,
    description:
      'Protege la biodiversidad y la salud global mediante la conservación y el uso sostenible de los ecosistemas',
    keywords:
      'conservación, biodiversidad, medicina de la conservación, ecosistemas, sostenibilidad, cambio climático, salud global',
  },
  hero: {
    tagline: 'Convocatoria Abierta 2027',
    title: 'Diplomado en<br /><span class="text-secondary">Medicina de la Conservación y Biodiversidad</span>',
    subtitle: 'Conservación local es salud global. Conviértete en defensor de la conservación',
    image: {
      src: '~/assets/images/diplomados/fvi_medicina-conservacion-biodiversidad_hero.webp',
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
  facultyIds: ['juan-silva', 'susan-smith'],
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
    facultyId: 'juan-silva',
    director: 'Juan Silva, PhD.',
    role: 'Director del curso',
    heading: 'Conservación local es salud global. Conviértete en',
    highlight: 'defensor de la conservación',
    paragraphs: [
      'La rápida expansión de las actividades humanas y la agricultura no regulada en ecosistemas vulnerables destruye hábitats de vida silvestre, contribuye al cambio climático y nos expone a nuevas enfermedades.',
      'La conservación y el uso sostenible de la biodiversidad son elementos clave para avanzar hacia una economía verde y un desarrollo sostenible que minimicen el impacto humano y reconozcan el valor de los servicios ecosistémicos para el desarrollo y el bienestar.',
    ],
  },
  whyChooseItems: [
    {
      title: 'Biodiversidad y biología de la conservación',
      description:
        'Comprende su teoría y práctica a escala global y latinoamericana, incluida la composición de especies en ecorregiones, hotspots, plantas y animales.',
      icon: 'tabler:leaf',
    },
    {
      title: 'Herramientas para gestionar la biodiversidad',
      description: 'Comprende la importancia de aplicar distintas herramientas en la gestión de la biodiversidad.',
      icon: 'tabler:tool',
    },
    {
      title: 'Coordinación ante emergencias y desastres',
      description:
        'Valora la coordinación y respuesta local, la organización y la participación de actores y sectores en sus distintos campos de acción.',
      icon: 'tabler:users-group',
    },
    {
      title: 'Gestión de áreas protegidas',
      description:
        'Desarrolla habilidades para gestionar áreas protegidas y vigilar especies silvestres, vinculando la investigación biomédica y la ecología.',
      icon: 'tabler:trees',
    },
    {
      title: 'Estrategias para la conservación y la salud',
      description:
        'Conoce recursos para desarrollar estrategias y políticas medioambientales de conservación y contención de infecciones.',
      icon: 'tabler:shield-plus',
    },
    {
      title: 'Políticas para la salud de los ecosistemas',
      description:
        'Desarrolla habilidades para establecer políticas nacionales e internacionales que velen por la salud de los ecosistemas y consideren la salud pública.',
      icon: 'tabler:world',
    },
    {
      title: 'Zoonosis y salud pública',
      description:
        'Revisa el impacto pasado, presente y futuro de las principales zoonosis infecciosas que afectan a las personas.',
      icon: 'tabler:microscope',
    },
    {
      title: 'Especies hospederas y vectores',
      description:
        'Identifica especies hospederas de fauna, vectores y hábitats asociados, así como otras enfermedades infecciosas emergentes y reemergentes que afectan a las personas.',
      icon: 'tabler:bug',
    },
  ],
  audience: [
    {
      title: 'Profesionales de la salud y las ciencias',
      description:
        'Profesionales de salud, biología, medicina, epidemiología, ingeniería química, ambiental, sanitaria y física.',
      icon: 'tabler:stethoscope',
    },
    {
      title: 'Profesionales de salud pública',
      description: 'Personas que desarrollan competencias para prevenir y enfrentar amenazas a la salud pública.',
      icon: 'tabler:medical-cross',
    },
    {
      title: 'Profesionales vinculados a los ecosistemas naturales',
      description:
        'Ingenieros agrónomos y ambientales, biólogos, ecólogos, climatólogos, forestales, oceanógrafos, veterinarios, zootecnistas, geólogos y geógrafos.',
      icon: 'tabler:plant-2',
    },
    {
      title: 'Tomadores de decisiones sobre recursos naturales',
      description:
        'Personas vinculadas a la conservación, manejo y restauración de recursos naturales que buscan desarrollar soluciones a problemas de salud ecológica.',
      icon: 'tabler:building-community',
    },
    {
      title: 'Investigadores, docentes y estudiantes',
      description:
        'Representantes de los sectores público y privado interesados en la gestión de la biodiversidad y la conservación del medio natural.',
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
      title: 'Análisis de biodiversidad para biología de la conservación',
      credits: '6 ECTS',
      itemType: 'Módulo',
      items: [
        'Biodiversidad y biología de la conservación',
        'Valoración y medición de la diversidad biológica',
        'Composición de especies',
        'Herramientas aplicadas a la conservación de la biodiversidad',
      ],
    },
    {
      title: 'Medicina de la Conservación: Salud ecológica en práctica',
      credits: '5 ECTS',
      itemType: 'Módulo',
      items: [
        'El enfoque de la Medicina de la Conservación',
        'Síndrome de distrés ecológico: pérdida de hábitat e intoxicación global',
        'Salud de ecosistemas, investigación biomédica y conservación',
        'Alteración y destrucción de hábitat a gran escala',
      ],
    },
    {
      title: 'Enfermedades Emergentes y Reemergentes',
      credits: '5 ECTS',
      itemType: 'Módulo',
      items: [
        'Ecología de enfermedades y su relación con la conservación de especies',
        'Zoonosis y salud pública',
        'Herramientas para el monitoreo, predicción y control de enfermedades emergentes y reemergentes',
        'Ecología de enfermedades emergentes infecciosas, aplicaciones para la conservación y manejo de fauna silvestre',
      ],
    },
  ],
  finalProject: {
    title: 'Trabajo Final: «Proyecto de Impacto»',
    credits: '8 ECTS',
    description:
      'Consiste en desarrollar un proyecto que proponga soluciones concretas a problemas complejos del sector. Sus objetivos son:',
    objectives: [
      'Profundizar en las reflexiones individuales sobre los conceptos teóricos y prácticos del programa.',
      'Aplicar el conocimiento adquirido en el programa a casos reales.',
    ],
  },
};
