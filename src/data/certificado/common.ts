import type { CertificateCommonData } from '~/types/certificado';

export const certificateCommonData: CertificateCommonData = {
  catalogStartDate: '20 de enero de 2027',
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
      src: '~/assets/images/certificados/fvi_pma_procedimiento-verificacion.webp',
      alt: 'Diagrama del procedimiento de verificación PMA™',
    },
  },
  certificationProcess: {
    introduction: 'Para obtener la certificación, se debe completar el proceso que se describe a continuación.',
    steps: [
      {
        number: '01',
        title: 'Registro y solicitud',
        caption: 'Solicitud vía web',
        icon: 'tabler:file-text',
        blocks: [
          {
            type: 'paragraph',
            text: 'El proceso de certificación PMA™ se inicia con una solicitud formal que contiene la información necesaria para la correcta identificación del profesional y de su opción de certificación, incluyendo la adhesión al Código Ético.',
          },
          {
            type: 'paragraph',
            text: 'A efectos de verificar y validar administrativamente la solicitud de certificación junto a los recaudos solicitados, el candidato deberá abonar la tasa de aplicación correspondiente a tal fin (ver tasas).',
          },
        ],
      },
      {
        number: '02',
        title: 'Revisión de educación y experiencia',
        caption: 'Acreditaciones y referencias',
        icon: 'tabler:file-search',
        blocks: [
          {
            type: 'paragraph',
            text: 'Una vez aceptada la solicitud de certificación, se inicia la revisión de la información y documentación proporcionada por el candidato en lo referente a: educación (documentos acreditativos de estudios en un campo relacionado con el medio ambiente) y experiencia (que demuestre que es competente y activo de la profesión).',
          },
          {
            type: 'paragraph',
            text: 'Se procede a validar la experiencia a partir de las tres (03) cartas de referencia de profesionales del medio ambiente, las cuales son objeto de verificación y comprobación mediante una evaluación confidencial por parte de la Junta de Certificación PMA™.',
          },
          {
            type: 'paragraph',
            text: 'De surgir alguna incongruencia informativa o documental o de requerir mayor información, la Junta de Certificación se pondrá en contacto con el candidato, a través de comunicación telefónica o comunicación electrónica.',
          },
        ],
      },
      {
        number: '03',
        title: 'Examen',
        diagramTitle: 'Examen modular',
        caption: 'Se evaluarán los conocimientos',
        icon: 'tabler:clipboard-text',
        blocks: [
          {
            type: 'paragraph',
            text: 'Esta etapa es la más importante para el profesional, pues determina el nivel de competencia. Se evaluarán los conocimientos a través de un examen sobre el esquema de conocimientos, consistente en dos (02) partes:',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              '<strong>Evaluación online</strong> con distintos tipos de preguntas: opción múltiple, respuestas para completar, verdadero/falso.',
              '<strong>Cuadernillo de Evaluación Técnica</strong> que contiene preguntas, ejercicios y/o casos prácticos.',
            ],
          },
          {
            type: 'paragraph',
            text: 'La Academia PMA™ ha desarrollado una plataforma en línea (<a href="https://www.academiapma.net/" target="_blank" rel="noopener noreferrer" class="font-semibold text-primary underline underline-offset-2 hover:text-secondary">AcademiaPMA.net</a>) que permite al profesional aportar las pruebas necesarias para alcanzar su certificación, acceder a los contenidos de la Guía Oficial de Estudios, consultar las masterclass, facilitar el desarrollo de las evaluaciones, personalizar el proceso y establecer contacto permanente con el equipo PMA™ para la resolución de dudas.',
          },
        ],
      },
      {
        number: '04',
        title: 'Entrevista online',
        caption: 'Vía Skype o Hangouts',
        icon: 'tabler:video',
        blocks: [
          {
            type: 'paragraph',
            text: 'El Director del Esquema de Certificación o un experto especialmente asignado realizará una entrevista online. Esta entrevista tiene una duración aproximada de una hora y consta de tres (03) partes:',
          },
          {
            type: 'list',
            items: [
              '<strong>Entrevista genérica</strong> (30 minutos aprox.): se realizará un repaso del currículum vitae del candidato, verificando que la descripción de su background académico y profesional se ajusta a la declaración realizada sobre la información y documentación proporcionada.',
              '<strong>Entrevista de competencias</strong> (10 minutos aproximadamente): se comprobará que el candidato cuenta con el nivel apropiado de las competencias que desea certificar.',
              '<strong>Entrevista de méritos</strong> (20 minutos aprox.): se aplicará únicamente a los candidatos que concursen a la certificación Sénior, donde se realizará una revisión de los méritos aportados.',
            ],
          },
        ],
        notes: [
          'La entrevista se realiza a un 5% de candidatos a la categoría Júnior o Asistente, un 20% de candidatos a Semi-Sénior, Gestor y Educador, y el 100% de los candidatos a un certificado Sénior, Eminencia, Director y Auditor.',
          'La Junta de Certificación se pondrá en contacto con el/la candidato/a para notificarle la fecha y hora de entrevista. Las entrevistas serán realizadas mediante Zoom o Google Meet, en un plazo máximo de 2 semanas desde la aprobación del examen.',
        ],
      },
      {
        number: '05',
        title: 'Certificación',
        caption: 'Candidatos aptos',
        icon: 'tabler:certificate',
        blocks: [
          {
            type: 'paragraph',
            text: 'Concluido el proceso de evaluación, la Junta de Certificación decidirá, basándose en la evidencia mostrada, quiénes son los candidatos aptos para ser declarados competentes en la categoría de certificación en que fueron evaluados.',
          },
          {
            type: 'paragraph',
            text: 'Una vez recibida la comunicación de ¡Aprobado!, el individuo deberá abonar la tasa de membresía inicial (ver tasas).',
          },
          {
            type: 'paragraph',
            text: 'El certificado contendrá un Código Único de Registro y otros detalles relacionados con el programa PMA™. Los datos de la persona certificada se publicarán en el <a href="https://www.profesionalenmedioambiente.com/credencial-pma/registro-pma" target="_blank" rel="noopener noreferrer" class="font-semibold text-primary underline underline-offset-2 hover:text-secondary">Registro Nacional de Profesionales en Medio Ambiente™</a>. El periodo de vigencia del certificado vendrá definido en la credencial PMA™.',
          },
          {
            type: 'paragraph',
            text: 'La persona certificada no puede, en ningún caso, transferir o ceder el uso de dicha licencia a terceros.',
          },
        ],
      },
    ],
  },
  exam: {
    introduction:
      'Los contenidos y criterios de evaluación de los exámenes PMA™ fueron desarrollados por expertos y profesionales del sector a partir de una base común para esquemas de certificación, orientaciones curriculares, exámenes, manuales y materiales de enseñanza, bajo la dirección y coordinación de la Junta de Exámenes de la Academia PMA™. El examen se compone de dos partes: <strong>examen online</strong> y <strong>cuadernillo de evaluación técnica</strong>.',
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
      'El certificado es expedido por el <strong>Centro de Formación Profesional Ocupacional</strong> (<strong>CEFPRO</strong>) de <strong>Fondo Verde España</strong>, inscrito en el Registro de Entidades Colaboradoras de la Junta de Castilla y León (España), con el número <strong>11001</strong>.',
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
        hostedButtonId: 'YH4F36RKZDDJG',
      },
      {
        title: 'Tarifa con beca del 50%',
        hostedButtonId: 'HYC3ZBA5CG964',
      },
      {
        title: 'Tarifa exalumnos',
        hostedButtonId: 'WU42U9W2WSBC2',
      },
    ],
  },
};
