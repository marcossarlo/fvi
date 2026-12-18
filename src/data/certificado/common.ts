import type { CertificateCommonData } from '~/types/certificado';

export const certificateCommonData: CertificateCommonData = {
  stats: {
    duration: '4 semanas',
    modality: '100%',
    examPeriod: '20 ene al 21 feb 2027',
  },
  minimumRequirements: {
    introduction:
      'Para acceder a la certificación, se deben reunir criterios académicos y profesionales y realizar labores en materia de medio ambiente con altos estándares de profesionalismo y conducta ética.',
    items: [
      {
        title: 'Solicitud de certificación',
        text: 'Incluye la adhesión al Código Ético.',
        icon: 'tabler:file-text',
        link: {
          href: '/docs/Certificado-Formulario-de-Solicitud-de-certificacion-PMA.docx',
          label: 'Descargar solicitud',
        },
      },
      {
        title: 'Formación académica',
        text: 'Grado académico o equivalente en un campo relacionado con el medio ambiente y/o los recursos naturales, con evidencia documental.',
        icon: 'tabler:school',
      },
      {
        title: 'Profesionales de otras disciplinas',
        text: 'Los profesionales de otras disciplinas deben revisar la <strong>nota 2</strong>.',
        icon: 'tabler:users-group',
      },
      {
        title: 'Personas sin grado académico',
        text: 'Las personas sin grado académico deben revisar la <strong>nota 3</strong>.',
        icon: 'tabler:user-question',
      },
      {
        title: 'Currículum vitae',
        text: 'Currículum vitae detallado que reúna la trayectoria académica y demuestre competencia y actividad profesional.',
        icon: 'tabler:file-cv',
      },
      {
        title: 'Cartas de referencia',
        text: 'Tres cartas de profesionales del medio ambiente y/o recursos naturales que puedan validar la experiencia.',
        icon: 'tabler:mail',
        link: {
          href: '/docs/Certificado-Cartas-de-Referencia.docx',
          label: 'Descargar cartas de referencia',
        },
      },
      {
        title: 'Declaración jurada',
        text: 'Declaración jurada sobre la exactitud de la información y documentación proporcionada a la Junta de Certificación.',
        icon: 'tabler:file-check',
        link: {
          href: '/docs/Certificado-Declaracion-Jurada.docx',
          label: 'Descargar declaración jurada',
        },
      },
      {
        title: 'Documento de identidad',
        text: 'Copia de las dos primeras páginas del pasaporte o documento nacional de identidad, en el caso de personas extranjeras.',
        icon: 'tabler:id',
      },
      {
        title: 'Tasas de certificación',
        text: 'Pago de las tasas correspondientes.',
        icon: 'tabler:credit-card',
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
        variant: 'warning',
      },
      {
        number: '2',
        text: 'Profesionales de otras disciplinas pueden solicitar una certificación PMA™. <br><strong>Sin experiencia</strong>, las referencias profesionales se sustituyen por referencias académicas.<br> <strong>Con experiencia</strong>, dos años de empleo ambiental se contabilizan como uno para determinar la categoría cuyos requisitos más se aproximen.',
        variant: 'info',
      },
      {
        number: '3',
        text: 'Quienes no tengan grado académico o título universitario deben contar al menos con título de secundaria. La Junta de Certificación puede ofrecer una ruta basada en experiencia profesional (ExP): dos años de ExP sustituyen un año de licenciatura; para solicitar el primer nivel, se deben acreditar diez años de empleo ambiental.',
        variant: 'success',
      },
    ],
  },
  verification: {
    introduction:
      'Existe un procedimiento estandarizado para corroborar la exactitud de la información y documentación del candidato, y evaluar sus competencias mediante un examen y, cuando corresponda, una entrevista personal.',
    steps: [
      {
        title: 'Revisión de educación.',
        icon: 'tabler:school',
      },
      {
        title: 'Revisión de la experiencia.',
        icon: 'tabler:briefcase',
      },
      {
        title: 'Validación de referencias.',
        icon: 'tabler:mail-check',
      },
      {
        title: 'Examen sobre el esquema de conocimientos.',
        icon: 'tabler:clipboard-text',
      },
      {
        title: 'Entrevista online, si aplica, con el Director del Esquema de Certificación o con un experto asignado.',
        icon: 'tabler:video',
      },
    ],
    image: {
      src: '~/assets/images/certificados/fvi_pma_procedimiento-verificacion.png',
      alt: 'Diagrama del procedimiento de verificación PMA™',
    },
  },
  certificationProcess: {
    introduction: 'Para obtener la certificación, se debe completar el proceso que se describe a continuación.',
    steps: [
      {
        title:
          'Presentar una solicitud formal con la información necesaria para identificar al profesional y la opción de certificación solicitada, incluida la adhesión al Código Ético.',
        icon: 'tabler:file-text',
      },
      {
        title:
          'Abonar la tasa de aplicación para que se verifique y valide administrativamente la solicitud y la documentación requerida.',
        icon: 'tabler:credit-card',
      },
    ],
    image: {
      src: '~/assets/images/certificados/fv_pma_proceso-certificacion.png',
      alt: 'Diagrama del proceso de certificación PMA™',
    },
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
          'Los datos se validan y registran en el <a href="https://www.registropma.net/" target="_blank" rel="noopener noreferrer" class="font-semibold text-primary underline underline-offset-2">Registro de Profesionales en Medio Ambiente</a>. Las personas con certificación PMA™ vigente pueden compartir su número de registro para que terceros validen digitalmente la credencial y un extracto del expediente.',
        icon: 'tabler:database-search',
      },
    ],
  },
  discounts: [
    {
      title: 'Empresas y equipos',
      description:
        '<ul class="ml-5 list-disc space-y-2"><li>Acuerdos corporativos con empresas: hasta el <strong>20%</strong> de descuento.</li><li>Descuentos por inscripciones múltiples, tanto a nivel individual como para equipos, que pueden llegar al <strong>25%</strong> si cuatro personas se inscriben juntas a un mismo programa.</li><li>Si cursas más de un certificado, irás acumulando beneficios que pueden ir desde el <strong>5% hasta el 15%</strong> de descuento.</li></ul>',
      icon: 'tabler:building-community',
    },
    {
      title: 'Ex alumnos de Fondo Verde',
      description:
        'Precio especial con un <strong>15% de descuento</strong>. Además, puedes recomendar a dos participantes y ayudarles a obtener un <strong>15% de descuento</strong> a cada uno.',
      icon: 'tabler:users-group',
    },
    {
      title: 'Becas parciales',
      description:
        'Becas del <strong>50%</strong>, que cubren la mitad del coste del certificado. Están disponibles para alumnos de cualquier nacionalidad desde el momento en que son admitidos en alguno de los programas formativos.',
      icon: 'tabler:award',
    },
  ],
  registrationFees: [
    { title: 'Tarifa general', amount: '598', theme: 'normal' },
    { title: 'Beca del 50%', amount: '299', theme: 'scholarship', badge: 'Beca 50%' },
    { title: 'Tarifa exalumnos', amount: '508', theme: 'alumni' },
  ],
  payment: {
    introduction:
      'Elige el monto de inscripción y haz clic en «Pagar con PayPal» para finalizar el pago en el sitio de PayPal.',
    paypalNote: 'Los montos incluyen las comisiones de pago con las que se queda PayPal.',
    methods: [
      {
        title: 'Tarjeta de crédito o débito',
        description:
          'Se generará un <span class="font-semibold text-primary">link de pago vía OpenPay</span> para realizar el cargo a tu tarjeta de crédito o débito.',
        icon: 'tabler:credit-card',
      },
      {
        title: 'Giro postal',
        description:
          'Realiza el envío por medio de <span class="font-semibold text-primary">WESTERN UNION</span> o <span class="font-semibold text-primary">MONEY GRAM</span>. Para consultar esta opción y recibir los datos necesarios para efectuar el pago, escribe a <span class="font-semibold text-primary">cefpro@fondoverde.org</span>.',
        icon: 'tabler:mail-forward',
      },
      {
        title: 'Transferencia bancaria',
        description:
          '<dl class="space-y-2 text-sm"><div><dt class="font-semibold">Titular de la cuenta</dt><dd><span class="font-semibold text-primary">Fondo Verde</span></dd></div><div><dt class="font-semibold">Nombre del banco</dt><dd><span class="font-semibold text-primary">Interbank</span></dd></div><div><dt class="font-semibold">Localidad</dt><dd><span class="font-semibold text-primary">La Merced, Chanchamayo, Junín (Perú)</span></dd></div><div><dt class="font-semibold"><span class="font-semibold">N.º de cuenta corriente US$</span></dt><dd><span class="font-semibold text-primary">546-3001611473</span></dd></div><div><dt class="font-semibold">Código SWIFT</dt><dd><span class="font-semibold text-primary">BINPPEPL</span></dd></div><div><dt class="font-semibold">CCI (Código Cuenta Interbancaria)</dt><dd><span class="font-semibold text-primary">003-546-003001611473-95</span></dd></div></dl>',
        icon: 'tabler:building-bank',
      },
    ],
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
};
