import type { DiplomaProgramData } from '~/types/diplomado';

const name = 'Diplomado en Rehabilitación Ambiental Terrestre';

export const rehabilitacionAmbientalTerrestre: DiplomaProgramData = {
  name,
  metadata: {
    title: `${name}`,
    description:
      'Conoce técnicas y métodos para planificar y evaluar proyectos de rehabilitación y restauración de ecosistemas terrestres.',
    keywords:
      'rehabilitación ambiental terrestre, restauración ecológica, ecosistemas degradados, conservación de la naturaleza, rehabilitación de suelos',
  },
  hero: {
    tagline: 'Convocatoria Abierta 2027',
    title: 'Diplomado en<br /><span class="text-secondary">Rehabilitación Ambiental Terrestre</span>',
    subtitle: 'La rehabilitación ambiental es crucial para revitalizar nuestra Tierra',
    image: {
      src: '~/assets/images/diplomados/fvi_rehabilitacion-ambiental-terrestre_hero.webp',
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
    heading: 'La rehabilitación ambiental es crucial para',
    highlight: 'revitalizar nuestra Tierra',
    paragraphs: [
      'Los incendios intensos y los patrones climáticos incomparables están causando devastación en todo el mundo. Cada seis segundos, la Tierra pierde un bosque del tamaño de un campo de fútbol. Más de mil millones de personas dependen de los recursos de los bosques y los paisajes. A medida que estos desaparecen y se dañan, recursos valiosos como los alimentos y el agua se vuelven cada vez más escasos.',
      'Las actividades humanas, como la construcción, la minería, la perforación, la agricultura y la silvicultura, también pueden causar daños importantes a la tierra. Por este motivo, la rehabilitación de la tierra se está volviendo esencial para reducir el impacto ambiental.',
    ],
  },
  whyChooseItems: [
    {
      title: 'Rehabilitación y restauración de ecosistemas',
      description:
        'Forma recursos humanos calificados para resolver problemas de conservación, rehabilitación y restauración de ecosistemas degradados de manera integral y sostenible.',
      icon: 'tabler:plant',
    },
    {
      title: 'Herramientas para reparar ecosistemas',
      description: 'Adquiere herramientas para contribuir a la reparación de ecosistemas degradados.',
      icon: 'tabler:tool',
    },
    {
      title: 'Soluciones en distintos entornos',
      description:
        'Comprende las opciones y el potencial de las soluciones de rehabilitación ambiental en entornos naturales y construidos.',
      icon: 'tabler:building-community',
    },
    {
      title: 'Proyectos de restauración ecológica',
      description: 'Integra teorías y métodos para plantear, analizar y proponer proyectos de restauración ecológica.',
      icon: 'tabler:clipboard-check',
    },
    {
      title: 'Identificación y remediación de impactos',
      description:
        'Identifica problemáticas ambientales durante y después de un proyecto y propone medidas de remediación.',
      icon: 'tabler:alert-triangle',
    },
    {
      title: 'Métodos y experiencias de restauración',
      description: 'Transfiere conceptos clave, métodos y experiencias de restauración ecológica.',
      icon: 'tabler:share',
    },
    {
      title: 'Investigación y práctica',
      description: 'Conoce los principios y retos de la investigación y la práctica de la restauración ecológica.',
      icon: 'tabler:microscope',
    },
    {
      title: 'Técnicas para restaurar ecosistemas',
      description: 'Conoce técnicas para restaurar ecosistemas específicos.',
      icon: 'tabler:trees',
    },
    {
      title: 'Gestión de proyectos a distintas escalas',
      description:
        'Desarrolla habilidades para planificar, conducir y evaluar proyectos de restauración a micro y macro escala.',
      icon: 'tabler:target',
    },
  ],
  audience: [
    {
      title: 'Titulados universitarios y técnicos',
      description:
        'Personas que desean adquirir conocimientos, técnicas y estrategias para recuperar ecosistemas, o que trabajan o tienen interés en restaurar ecosistemas degradados.',
      icon: 'tabler:school',
    },
    {
      title: 'Profesionales de las ciencias naturales',
      description: 'Profesionales con conocimientos en ciencias naturales.',
      icon: 'tabler:microscope',
    },
    {
      title: 'Comunidad académica y sector público y privado',
      description:
        'Investigadores, docentes, profesionales, estudiantes y representantes interesados en restaurar ecosistemas degradados.',
      icon: 'tabler:users-group',
    },
    {
      title: 'Profesionales de sostenibilidad y ambiente',
      description:
        'Especialistas en ciencias ambientales, biología, química, geología, física, ciencias forestales y agronomía, entre otras áreas vinculadas a la sostenibilidad de los ecosistemas.',
      icon: 'tabler:leaf',
    },
    {
      title: 'Profesionales con perspectiva interdisciplinaria',
      description:
        'Personas con competencias y experiencia acreditadas en campos relacionados con la temática ambiental.',
      icon: 'tabler:world',
    },
    {
      title: 'Personas que buscan formación ambiental aplicada',
      description:
        'Quienes desean completar su formación para gestionar actividades relacionadas con el medio ambiente.',
      icon: 'tabler:briefcase',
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
      title: 'Principios de rehabilitación ambiental',
      credits: '6 ECTS',
      itemType: 'Módulo',
      items: [
        'Introducción al concepto de rehabilitación terrestre',
        'Fundamentos en ecología e importancia de la diversidad',
        'Propiedades del suelo',
        'Efectos físicos de las plantas en sitios degradados',
      ],
    },
    {
      title: 'Sucesión ecológica y rehabilitación del ecosistema',
      credits: '5 ECTS',
      itemType: 'Módulo',
      items: [
        'Sucesiones ecológicas',
        'Tipos de perturbaciones',
        'Estudios de impacto ambiental como herramienta preventiva',
        'Planeamiento de la rehabilitación',
      ],
    },
    {
      title: 'Métodos de rehabilitación y casos de estudio a distintas escalas',
      credits: '5 ECTS',
      itemType: 'Módulo',
      items: [
        'Metodologías de la rehabilitación ambiental terrestre',
        'Enfrentando condiciones adversas',
        'Monitoreo y mantenimiento de sitios rehabilitados',
        'Estudios de caso sobre rehabilitación ambiental terrestre',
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
