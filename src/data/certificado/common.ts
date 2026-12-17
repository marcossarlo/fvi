import type { CertificateCommonData } from '~/types/certificado';

export const certificateCommonData: CertificateCommonData = {
  minimumRequirements: {
    introduction:
      'Para acceder a la certificación, se deben reunir criterios académicos y profesionales y realizar labores en materia de medio ambiente con altos estándares de profesionalismo y conducta ética.',
    items: [
      {
        text: 'Solicitud de certificación, incluida la adhesión al Código Ético.',
        link: {
          href: 'https://www.profesionalenmedioambiente.com/docs/Formulario-de-Solicitud-de-certificacion-PMA.docx',
          label: 'Descargar solicitud',
        },
      },
      {
        text: 'Grado académico o equivalente en un campo relacionado con el medio ambiente y/o los recursos naturales, con evidencia documental.',
      },
      {
        text: 'Los profesionales de otras disciplinas deben revisar la nota 2.',
      },
      {
        text: 'Las personas sin grado académico deben revisar la nota 3.',
      },
      {
        text: 'Currículum vitae detallado que reúna la trayectoria académica y demuestre competencia y actividad profesional.',
      },
      {
        text: 'Tres cartas de referencia de profesionales del medio ambiente y/o recursos naturales que puedan validar la experiencia.',
        link: {
          href: 'https://www.profesionalenmedioambiente.com/docs/Cartas-de-Referencia.docx',
          label: 'Descargar cartas de referencia',
        },
      },
      {
        text: 'Declaración jurada sobre la exactitud de la información y documentación proporcionada a la Junta de Certificación.',
        link: {
          href: 'https://www.profesionalenmedioambiente.com/docs/Declaracion-Jurada.docx',
          label: 'Descargar declaración jurada',
        },
      },
      {
        text: 'Copia de las dos primeras páginas del pasaporte o documento nacional de identidad, en el caso de personas extranjeras.',
      },
      {
        text: 'Pago de las tasas correspondientes.',
        link: {
          href: 'https://www.profesionalenmedioambiente.com/certificacion-pma/tarifas-de-certificacion',
          label: 'Consultar tasas',
        },
      },
    ],
    notes: [
      {
        number: '1',
        text: 'Estos criterios orientan a los posibles candidatos a evaluar su elegibilidad y completar los requisitos de solicitud. Algunas categorías profesionales pueden requerir años de experiencia ambiental u otros criterios de especialización.',
      },
      {
        number: '2',
        text: 'Profesionales de otras disciplinas pueden solicitar una certificación PMA™. Sin experiencia, las referencias profesionales se sustituyen por referencias académicas. Con experiencia, dos años de empleo ambiental se contabilizan como uno para determinar la categoría cuyos requisitos más se aproximen.',
      },
      {
        number: '3',
        text: 'Quienes no tengan grado académico o título universitario deben contar al menos con título de secundaria. La Junta de Certificación puede ofrecer una ruta basada en experiencia profesional (ExP): dos años de ExP sustituyen un año de licenciatura; para solicitar el primer nivel, se deben acreditar diez años de empleo ambiental.',
      },
    ],
  },
  verification: {
    introduction:
      'Existe un procedimiento estandarizado para corroborar la exactitud de la información y documentación del candidato, y evaluar sus competencias mediante un examen y, cuando corresponda, una entrevista personal.',
    steps: [
      'Revisión de educación.',
      'Revisión de la experiencia.',
      'Validación de referencias.',
      'Examen sobre el esquema de conocimientos.',
      'Entrevista online, si aplica, con el Director del Esquema de Certificación o con un experto asignado.',
    ],
  },
  certificationProcess: {
    introduction: 'Para obtener la certificación, se debe completar el proceso que se describe a continuación.',
    steps: [
      'Presentar una solicitud formal con la información necesaria para identificar al profesional y la opción de certificación solicitada, incluida la adhesión al Código Ético.',
      'Abonar la tasa de aplicación para que se verifique y valide administrativamente la solicitud y la documentación requerida.',
    ],
  },
  exam: {
    introduction:
      'Los contenidos y criterios de evaluación de los exámenes PMA™ fueron desarrollados por expertos y profesionales del sector a partir de una base común para esquemas de certificación, orientaciones curriculares, exámenes, manuales y materiales de enseñanza, bajo la dirección y coordinación de la Junta de Exámenes de la Academia PMA™.',
    onlineExam: [
      'El examen online consta de 80 preguntas distribuidas en cuatro cuestionarios de evaluación generados a partir de un banco de preguntas.',
      'Cada respuesta correcta otorga un punto. Cada cuestionario tiene un máximo de 20 puntos; la calificación de apto se establece en el 60% (12 de 20 puntos).',
    ],
    technicalAssessment: [
      'El cuadernillo se estructura con preguntas, ejercicios y/o casos prácticos acordes con el nivel de competencias definido para cada certificación.',
      'Las preguntas comprueban los conocimientos del candidato. Los ejercicios y casos prácticos parten de situaciones reales y evalúan la aplicación de conocimientos y técnicas de la especialidad.',
      'Para superar esta prueba, el postulante debe responder correctamente la cantidad de preguntas correspondiente a la categoría profesional a la que postula.',
    ],
    purpose:
      'Ambas pruebas demuestran los conocimientos del solicitante sobre medio ambiente desde una visión global de los problemas ecológicos, la economía, los recursos naturales, el medio ambiente y la sostenibilidad.',
  },
  recognition: {
    introduction:
      'Tras completar la revisión de la documentación y superar los exámenes establecidos por la Junta de Certificación, las personas seleccionadas reciben un certificado válido por un período definido. Esto acredita que mantienen actualizados sus conocimientos y habilidades y que continúan capacitadas para ejercer la actividad correspondiente.',
    issuer:
      'El certificado es expedido por el Centro de Formación Profesional Ocupacional (CEFPRO) de Fondo Verde España, inscrito en el Registro de Entidades Colaboradoras de la Junta de Castilla y León (España), con el número 11001.',
    benefits: [
      {
        title: 'Reconocimiento internacional',
        description:
          'Un certificado europeo con validez y reconocimiento en Latinoamérica y reconocimiento internacional.',
        icon: 'tabler:world',
      },
      {
        title: 'Credencial profesional',
        description:
          'La credencial muestra la titulación, experiencia de trabajo y especialización, entre otros detalles de la cualificación y del esquema de certificación.',
        icon: 'tabler:certificate',
      },
      {
        title: 'Registro verificable',
        description:
          'Los datos se validan y registran en el Registro de Profesionales en Medio Ambiente. Las personas con certificación PMA™ vigente pueden compartir su número de registro para que terceros validen digitalmente la credencial y un extracto del expediente.',
        icon: 'tabler:database-search',
      },
    ],
  },
  discounts: [
    {
      title: 'Acuerdos corporativos',
      description: 'Acuerdos corporativos con empresas: hasta un 20% de descuento.',
      icon: 'tabler:building-community',
    },
    {
      title: 'Inscripciones múltiples',
      description:
        'Descuentos para inscripciones individuales o de equipos, hasta un 25% si cuatro personas se inscriben juntas a un mismo programa.',
      icon: 'tabler:users-group',
    },
    {
      title: 'Más de un certificado',
      description: 'Al cursar más de un certificado, los beneficios acumulados pueden ir del 5% al 15%.',
      icon: 'tabler:certificate',
    },
  ],
  registrationFees: [
    { title: 'Tarifa general', amount: '598', theme: 'normal' },
    { title: 'Beca del 50%', amount: '299', theme: 'scholarship' },
    { title: 'Tarifa exalumnos', amount: '508', theme: 'alumni' },
  ],
  payment: {
    introduction:
      'Elige el monto de inscripción y haz clic en «Pagar con PayPal» para finalizar el pago en el sitio de PayPal.',
    paypalNote: 'Los montos fraccionados indicados incluyen las comisiones de pago de PayPal.',
    options: [
      {
        title: 'Tarifa general',
        amount: 'USD 598',
        installments: ['Primer pago: USD 316', 'Segundo pago: USD 314'],
        hostedButtonId: 'YH4F36RKZDDJG',
      },
      {
        title: 'Tarifa con beca del 50%',
        amount: 'USD 299',
        installments: ['Primer pago: USD 158', 'Segundo pago: USD 157'],
        hostedButtonId: 'HYC3ZBA5CG964',
      },
    ],
  },
  contact: {
    name: 'Yessenia Quispe',
    role: 'Ejecutiva de Ventas y Admisión para Latinoamérica y El Caribe',
    department: 'Departamento de Admisión',
    organization: 'Centro de Formación Profesional Ocupacional (CEFPRO) de Fondo Verde',
    phone: '+51 935 544 232',
    whatsapp: '51935544232',
    image: {
      src: '~/assets/images/users/fvi-yessenia-quispe.webp',
      alt: 'Yessenia Quispe, Ejecutiva de Ventas y Admisión para Latinoamérica y El Caribe',
    },
  },
};
