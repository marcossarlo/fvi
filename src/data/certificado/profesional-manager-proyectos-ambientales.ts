import type { CertificateProgramData } from '~/types/certificado';

const name = 'Certificado PMA™ Profesional Mánager en Proyectos Ambientales';

export const certificadoProfesionalManagerProyectosAmbientales: CertificateProgramData = {
  name,
  metadata: {
    title: 'Certificado PMA™ Profesional Mánager en Proyectos Ambientales',
    description:
      'Conviértete en Profesional Mánager en Proyectos Ambientales. Formula y gestiona proyectos ambientales sustentables como complemento de la certificación PMA™.',
    keywords:
      'certificado PMA, mánager en proyectos ambientales, gerencia de proyectos ambientales, proyectos sustentables, PMPA, desarrollo sustentable, proyectación ambiental, gestión ambiental, certificación profesional',
    ogImage: {
      src: '~/assets/images/certificados/fvi_profesional-manager-proyectos-ambientales_hero.webp',
      alt: 'Certificado PMA™ Profesional Mánager en Proyectos Ambientales — Fondo Verde Institute',
    },
  },
  hero: {
    tagline: 'Certificado PMA™',
    title: 'Profesional Mánager en <span class="text-secondary">Proyectos Ambientales</span>',
    subtitle:
      'Los Profesionales Mánager en Proyectos Ambientales son profesionales acreditados <strong>comprometidos con el ambiente como sistema y con el nuevo paradigma de la sustentabilidad</strong>',
    image: {
      src: '~/assets/images/certificados/fvi_profesional-manager-proyectos-ambientales_hero.webp',
      alt: 'Certificado PMA™ Profesional Mánager en Proyectos Ambientales — Fondo Verde Institute',
    },
    actions: [
      {
        variant: 'primary',
        text: 'Consultar la certificación',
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
  tabs: [
    { id: 'presentacion', label: '1. Presentación' },
    { id: 'por-que-certificarse', label: '2. ¿Por qué certificarse?' },
    { id: 'a-quien-va-dirigido', label: '3. ¿A quién va dirigido?' },
    { id: 'categorias-certificacion', label: '4. Categorías' },
    { id: 'requisitos-minimos', label: '5. Requisitos mínimos' },
    { id: 'requisitos-especificos', label: '6. Requisitos por categoría' },
    { id: 'procedimiento-verificacion', label: '7. Verificación' },
    { id: 'proceso-certificacion', label: '8. Certificación PMA™' },
    { id: 'examen', label: '9. Examen' },
    { id: 'esquema-conocimientos', label: '10. Conocimientos' },
    { id: 'junta-examenes', label: '11. Junta de Exámenes' },
    { id: 'reconocimiento-garantia', label: '12. Reconocimiento' },
    { id: 'descuentos-becas', label: '13. Descuentos y becas' },
    { id: 'derechos-inscripcion', label: '14. Derechos de inscripción' },
    { id: 'medios-pago', label: '15. Medios de pago' },
  ],
  facultyIds: ['angel-guillemes'],
  presentation: {
    facultyId: 'angel-guillemes',
    name: 'Ángel Guillemes, PhD.',
    role: 'Examinador principal',
    heading: 'Los Profesionales Mánager en Proyectos Ambientales son profesionales acreditados',
    highlight: 'comprometidos con el ambiente como sistema y con el nuevo paradigma de la sustentabilidad',
    paragraphs: [
      'Los Profesionales Mánager en Proyectos Ambientales son profesionales acreditados comprometidos con el ambiente como sistema y con el nuevo paradigma de la sustentabilidad, en un cambio de actitud traducido en intervenciones concretas.',
      'La certificación Profesional Mánager en Proyectos Ambientales es el complemento ideal a la certificación PMA™ - Profesional en Medio Ambiente. Se utilizará un nuevo procedimiento de evaluación para considerar la generación de un nuevo talento para gerenciar proyectos ambientales sustentables.',
    ],
  },
  whyCertification: [
    {
      title: 'Profesionales acreditados comprometidos con el ambiente',
      description:
        'Profesionales acreditados comprometidos con el ambiente como sistema y con el nuevo paradigma de la sustentabilidad, en un cambio de actitud traducido en intervenciones concretas.',
      icon: 'tabler:certificate',
    },
    {
      title: 'Formular y gestionar proyectos ambientales',
      description:
        'Persona calificada para el desarrollo de proyectos ambientales multipropósitos comprometidos con el ambiente como sistema. Para formular y gestionar un proyecto ambiental es imprescindible incorporar nuevos valores vinculados al paradigma ambiental, aprehender y adquirir nuevos saberes y comportamientos frente a la realidad y fundamentalmente nuestras destrezas para poder formular y gestionar un proyecto ambiental.',
      icon: 'tabler:clipboard-list',
    },
    {
      title: 'Gerenciar proyectos de objetivos y alcances diversos',
      description:
        'Gerenciar proyectos de objetivos y alcances tan diversificados como la cuestión que el nuevo paradigma exige.',
      icon: 'tabler:briefcase',
    },
    {
      title: 'Entender y aplicar el nuevo paradigma ambiental',
      description:
        'Capacitado para entender y aplicar el nuevo paradigma ambiental que permita “generar procesos de capacitación de emprendedores para multiplicar la cantidad y calidad de los proyectos de mayor sinergia”.',
      icon: 'tabler:bulb',
    },
    {
      title: 'Introducirse en la proyectación ambiental',
      description:
        'Aplicar e introducir al candidato en el campo de la proyectación ambiental como metodología de formulación y gestión de proyectos tendientes a la sustentabilidad.',
      icon: 'tabler:compass',
    },
    {
      title: 'Articular y actuar en Latinoamérica',
      description:
        'Aportar a una mejor estrategia de articulación y actuación latinoamericana en materia de desarrollo sustentable de alcance en las políticas públicas y privadas.',
      icon: 'tabler:world',
    },
  ],
  audience: [
    {
      title: 'Profesionales o estudiantes avanzados de Iberoamérica',
      description:
        'Profesionales (o estudiantes avanzados) de toda Iberoamérica y de cualquier disciplina especialmente interesados en introducirse y/o profundizar en el paradigma ambiental como nueva forma de abordar la realidad y en el desarrollo sustentable como desafío a alcanzar.',
      icon: 'tabler:users',
    },
    {
      title: 'Profesionales del área ambiental',
      description:
        'Profesionales del área ambiental que requieran participar como auspiciadores, generadores, directores, planificadores, ejecutores o supervisores de proyectos.',
      icon: 'tabler:leaf',
    },
    {
      title: 'Académicos e investigadores',
      description:
        'Académicos e investigadores locales, nacionales e internacionales que muestren interés por la temática del ambiente y el desarrollo sustentable.',
      icon: 'tabler:school',
    },
    {
      title: 'Funcionarios del sector público',
      description:
        'Funcionarios del sector público con desempeño profesional en desarrollo sostenible o en equipos de proyectos.',
      icon: 'tabler:building-bank',
    },
  ],
  categoriesIntro:
    'Hoy ya ha sido asumido tanto por el mundo académico, científico, empresarial y del trabajo que los proyectos de desarrollo e inversión tienen que contar con claras condiciones de sustentabilidad. La certificación Profesional Mánager en Proyectos Ambientales es el complemento ideal a la certificación <strong>PMA™ - Profesional en Medio Ambiente</strong>. Se utilizará un nuevo procedimiento de evaluación para considerar la generación de un nuevo talento para gerenciar proyectos ambientales sustentables. El nuevo procedimiento de evaluación anticipa la transición en las siguientes categorías: <strong>PMPA™ Especialista</strong>, <strong>PMPA™ Experto</strong> y <strong>PMPA™ Eminencia</strong>.',
  categories: [
    {
      title: 'PMPA™ Especialista',
      description:
        '<p>Competencia para formular y gestionar proyectos ambientales sustentables en contextos complejos que requieren conjugar variables de tipo técnico, científico, económico u organizativo para planificar acciones, definir o desarrollar proyectos, procesos. Comprometido con el ambiente como sistema, y con el nuevo paradigma de la sustentabilidad en un cambio de actitud traducido en intervenciones concretas.</p>',
      icon: 'tabler:award',
    },
    {
      title: 'PMPA™ Experto',
      description:
        '<p>Competencia para gerenciar proyectos de objetivos y alcances tan diversificados y de gran complejidad, a menudo impredecibles, que implica planificar acciones o construir proyectos/procesos transversales, abiertos, sistémicos, en síntesis, ambientalmente sustentables. Gran autonomía personal. Responsabilidad frecuente en la asignación de recursos, en el análisis, diagnóstico, diseño, planificación, ejecución, desarrollo y monitoreo de proyectos sustentables.</p>',
      icon: 'tabler:medal',
    },
    {
      title: 'PMPA™ Eminencia',
      description:
        '<p>Cualidad de eminente para gestionar proyectos sustentables de alto impacto a menudo implementados en algunos de los entornos más desafiantes del mundo, capaz de sortear obstáculos, ajustar rumbos, incluir diversidades imprevistas, sosteniendo las premisas esenciales de la actuación, garantizando calidad, mayor eficacia y eficiencia en los resultados y cumpliendo con los más altos estándares. Un proyectista del ambiente que es la reserva moral, ética, de investigación y docencia de todo PMPA™ para la sociedad.</p>',
      icon: 'tabler:crown',
    },
  ],
  categoryRequirements: [
    {
      number: '01',
      title: 'PMPA™ Especialista',
      requirements: [
        'Esta certificación está destinada a profesionales con menos de tres años de desempeño profesional en desarrollo sostenible o en equipos de proyectos sustentables.',
        'Estos candidatos pueden acceder a la certificación justificando los requisitos mínimos exigidos y realizando las mismas pruebas de evaluación que el resto de los candidatos.',
        'En un porcentaje elegido al azar de los solicitantes, el personal de certificación se pondrá en contacto con aquellos profesionales de las cartas de referencia que han validado las competencias ambientales de los candidatos.',
        'Superado el examen, se entrevistará a un 5% de candidatos a esta categoría. La Junta de Certificación se pondrá en contacto con el/la candidato/a para notificarle la fecha y hora de entrevista. Las entrevistas serán realizadas mediante Zoom o Google Meet, en un plazo máximo de 2 semanas desde la aprobación del examen.',
        'Una vez superadas las pruebas de evaluación, obtendrá un certificado PMPA™ Especialista. El certificado PMPA™ Especialista tiene una validez de tres (03) años y será renovable por una única vez.',
        'La persona con una certificación PMPA™ Especialista dispone de tres (03) a seis (06) años para demostrar el requisito de experiencia exigida y presentar la documentación correspondiente, para el upgrade a la siguiente categoría <strong>PMPA™ Experto</strong>.',
      ],
      icon: 'tabler:award',
    },
    {
      number: '02',
      title: 'PMPA™ Experto',
      requirements: [
        'Certificación previa recomendable: El candidato debe estar en posesión de la certificación <strong>PMPA™ Especialista</strong>, no imperativa.',
        'Un mínimo de cinco años de experiencia en gerencia de proyectos ambientales sustentables. La experiencia debe ser reciente y acreditada en los últimos diez años.',
        'Al menos 2 de los cinco años debe haber ocupado un cargo o puesto de responsabilidad en planeación y diseño de proyectos sostenibles y/o llevar a cabo la supervisión de equipos de proyectos ambientales, en la cual sus decisiones hayan sido cruciales para el desarrollo y puesta en marcha de proyectos REDD, proyectos territoriales, transporte sostenible, planificación urbana ecológica, industrias ecológicas, energías renovables, proyectos de reforestación y conservación de la biodiversidad, programas de emprendimientos de pequeños productores, de comunidades indígenas o campesinas bajo el enfoque del desarrollo sustentable, etc.',
        'Se exige la entrega y aprobación de un working paper o documento de trabajo final. El mismo deberá sistematizar un proyecto calificado como sustentable en un área geográfica determinada (experiencia local, regional y/o nacional) que incluya todo el proceso proyectual desarrollado por el candidato. Un evaluador acreditado de la Junta de Certificación revisará a fondo las pruebas presentadas por el candidato y evaluará la gestión integral del proyecto que permita demostrar su consistencia, desde todos los aspectos intervinientes; sean estos técnicos, sociales, económicos y financieros como institucionales, políticos y ecológicos.',
        'El candidato deberá tramitar el <strong>Certificado del empleador</strong> o empresa para justificar experiencia profesional y específica. El certificado debe incluir las fechas de inicio y final de la actividad o actividades que se han desarrollado (<a href="https://www.profesionalenmedioambiente.com/docs/Certificado-del-Empleador.docx" target="_blank" rel="noopener noreferrer" class="font-semibold text-primary underline underline-offset-2">descargar modelo</a>).',
        'El candidato deberá tramitar el <strong>Certificado de experiencia profesional en proyectos ambientales</strong>. Certificado de institución u organismo en relación con el proyecto / programa, especificando título del proyecto, país, región, fecha, duración, tipo de proyecto, etc. Únicamente se consideran válidos los proyectos realizados en los últimos 15 años a la presentación de la solicitud (<a href="https://www.profesionalenmedioambiente.com/docs/Modelo-Certificado-Experiencia-Profesional-Proyectos-Ambientales.docx" target="_blank" rel="noopener noreferrer" class="font-semibold text-primary underline underline-offset-2">descargar modelo</a>).',
        'Si el candidato ostenta un Máster o un Doctorado en Gerencia de Proyectos, ambos postgrados se aplican y reemplazan la experiencia bajo la siguiente fórmula (1 año de ExP/máster; 2 años de ExP/doctorado). Sin embargo, esta formación no es extrapolable, ni tampoco exime, para suplir el requisito de 2 años en puestos de responsabilidad o supervisión de equipos de proyectos ambientales (imprescindible).',
        'En un porcentaje elegido al azar de los solicitantes, el personal de certificación se pondrá en contacto con aquellos profesionales de las cartas de referencia que han validado las competencias ambientales de los candidatos.',
        'Superado el examen, se entrevistará a un 20% de candidatos a esta categoría. La Junta de Certificación se pondrá en contacto con el/la candidato/a para notificarle la fecha y hora de entrevista. Las entrevistas serán realizadas mediante Zoom o Google Meet, en un plazo máximo de 2 semanas desde la aprobación del examen.',
      ],
      icon: 'tabler:medal',
    },
    {
      number: '03',
      title: 'PMPA™ Eminencia',
      requirements: [
        'Certificación previa recomendable: El candidato debe estar en posesión de la certificación <strong>PMPA™ Experto</strong>, no imperativa.',
        'Diez años de experiencia profesional en la gerencia de proyectos ambientales sustentables. La experiencia debe ser reciente y acreditada en los últimos quince años. Por lo menos los tres años más recientes deben ser apoyados por pruebas documentales, tales como los informes u otras publicaciones.',
        'Al menos 5 de los diez años debe haber ocupado un cargo o puesto de responsabilidad en planeación y diseño de proyectos sostenibles de alto impacto y/o llevar a cabo la supervisión de equipos de proyectos ambientales, en la cual sus decisiones hayan sido cruciales para el desarrollo y puesta en marcha de proyectos REDD, proyectos territoriales, transporte sostenible, planificación urbana ecológica, industrias ecológicas, energías renovables, proyectos de reforestación y conservación de la biodiversidad, programas de emprendimientos de pequeños productores, de comunidades indígenas o campesinas bajo el enfoque del desarrollo sustentable, etc.',
        'Se exige la entrega y aprobación de un working paper o documento de trabajo final. El mismo deberá sistematizar un proyecto calificado como sustentable en un área geográfica determinada (experiencia internacional) que incluya todo el proceso proyectual desarrollado por el candidato. Un evaluador acreditado de la Junta de Certificación revisará a fondo las pruebas presentadas por el candidato y evaluará según los siguientes criterios: la gestión integral del proyecto que permita demostrar su consistencia, desde todos los aspectos intervinientes; sean estos técnicos, sociales, económicos y financieros como institucionales, políticos y ecológicos.',
        'Se exige como control de calidad e idoneidad del candidato que tenga como mínimo un artículo publicado en alguna revista científica, bien como capítulo o bien como un anexo. El artículo puede estar publicado o aceptado-pendiente de publicación, pero no aceptado-pendiente de revisión. Además, el candidato debe ser el autor principal del artículo, y siempre con fecha no mayor a 7 años y referida a una reflexión teórica y/o metodológica de la proyectación ambiental o sobre algún aspecto conceptual que constituya un aporte innovador al paradigma de la sustentabilidad. Entregar la copia del manuscrito y/o evidencia que esté integrada como artículo publicado en alguna revista científica.',
        'El candidato deberá tramitar el <strong>Certificado del empleador</strong> o empresa para justificar experiencia profesional y específica. El certificado debe incluir las fechas de inicio y final de la actividad o actividades que se han desarrollado (<a href="https://www.profesionalenmedioambiente.com/docs/Certificado-del-Empleador.docx" target="_blank" rel="noopener noreferrer" class="font-semibold text-primary underline underline-offset-2">descargar modelo</a>).',
        'El candidato deberá tramitar el <strong>Certificado de experiencia profesional en proyectos ambientales</strong>. Certificado de institución u organismo en relación con el proyecto / programa, especificando título del proyecto, país, región, fecha, duración, tipo de proyecto, etc. Únicamente se consideran válidos los proyectos realizados en los últimos 15 años a la presentación de la solicitud (<a href="https://www.profesionalenmedioambiente.com/docs/Modelo-Certificado-Experiencia-Profesional-Proyectos-Ambientales.docx" target="_blank" rel="noopener noreferrer" class="font-semibold text-primary underline underline-offset-2">descargar modelo</a>).',
        'Si el candidato ostenta un Máster o un Doctorado en Gerencia de Proyectos, ambos postgrados se aplican y reemplazan la experiencia bajo la siguiente fórmula (1 año de ExP/máster; 2 años de ExP/doctorado). Sin embargo, esta formación no es extrapolable, ni tampoco exime, para suplir el requisito de 5 años en puestos de responsabilidad o supervisión de equipos de proyectos ambientales (imprescindible).',
        'La verificación de referencias será obligatoria, por tanto, el personal de certificación se pondrá en contacto con aquellos profesionales de las cartas de referencia que han validado las competencias ambientales de los candidatos.',
        'Superado el examen, se entrevistará al 100% de candidatos a esta categoría. La Junta de Certificación se pondrá en contacto con el/la candidato/a para notificarle la fecha y hora de entrevista. Las entrevistas serán realizadas mediante Zoom o Google Meet, en un plazo máximo de 2 semanas desde la aprobación del examen.',
      ],
      icon: 'tabler:crown',
    },
  ],
  categoryNotes: [],
  examBoardDescription:
    'La Junta de Exámenes de la Academia PMA™ establece las directrices y estándares de los exámenes, verifica su cumplimiento, coordina con expertos, salvaguarda el nivel de dificultad y complejidad de las pruebas y promueve la transparencia y seguridad de los procesos de examen.',
  knowledgeScheme: {
    description:
      'El examen cumple plenamente los requisitos del Programa de Certificación Profesional en Medio Ambiente (PMA™). El examen abarca los siguientes ámbitos de competencia:',
    courses: [
      {
        title: 'Líder Proyectista y Empresa Proyectual',
        description:
          'Encuadra la formación gerencial en proyectos ambientales dentro de una nueva dimensión de la empresa de producción y desarrollo donde la capacidad de idear, desarrollar y monitorear proyectos sustentables requiere una nueva mirada de los propios componentes de la empresa proyectual.',
        units: [
          'El líder Proyectista',
          'Sistema de Toma de Decisiones',
          'Complejidad, Proyecto Empresario y Sustentabilidad',
          'Liderazgo y Equipo Proyectual',
          'Coaching Gerencial o líderes proyectuales',
          'La Empresa Proyectual o Empresa Sustentable vs Empresa Tradicional',
          'Actores y "Stakeholders"',
        ],
      },
      {
        title: 'Pedagogía del Proyecto',
        description:
          'Explica cómo se realiza el proyecto sustentable en su pedagogía principal, es decir desde el cambio de actitud a las nuevas destrezas.',
        units: [
          'Idea / Iniciativa / Proyecto',
          'Cambio de Actitud / Cambio de Aptitud / Destrezas',
          'Componentes del Proceso Proyectual',
          'Herramientas Metodológicas',
          'Criterios de Sustentabilidad del Proyecto',
          'Pautas de Evaluación Permanente',
          'El Rol de la Comunicación',
        ],
      },
      {
        title: 'Modalidad Pedagógica y Didáctica de Enseñanza',
        description:
          'Aborda la modalidad pedagógica y didáctica de enseñanza y aprendizaje donde el trabajo de taller constituye un ejercicio de transversalidad y transdisciplinariedad con comprobadas reacciones de entusiasmo e intensa participación entre los distintos alumnos que buscan transformarse en profesionales en proyectos.',
        units: [
          'El Proyecto como estrategia de aprendizaje o aprender por proyectos',
          'El Trabajo de Taller',
          'Transversalidad y Transdisciplinariedad',
          'Educación a distancia vs semi-presencialidad',
        ],
      },
      {
        title: 'Ejemplos de Buenas Prácticas y Ejercicios Proyectuales',
        description:
          'Presenta fichas de experiencias de buenas prácticas en la materia, en distintos lugares de América Latina, lo cual constituye un bagaje de experiencias que aumentan la garantía del aprendizaje. Por último, se presentan varias modalidades de ejercicios a efectos de nutrir la cantidad y calidad de información que reciben los alumnos.',
        units: [
          'Manual para la implementación de Agencias de Desarrollo e Incubadoras de Empresas',
          'Proyecto Camino del Gaucho',
          'Escuela de Talentos para Iniciativas Sustentables',
          'Ejercicios Proyectuales',
        ],
      },
    ],
  },
};
