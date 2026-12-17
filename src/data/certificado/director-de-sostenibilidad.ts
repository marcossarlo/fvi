import type { CertificateProgramData } from '~/types/certificado';

const name = 'Certificado PMA™ Director de Sostenibilidad Certificado';

export const certificadoDirectorDeSostenibilidad: CertificateProgramData = {
  name,
  metadata: {
    title: 'Director de Sostenibilidad Certificado',
    description:
      'Conviértete en Director de Sostenibilidad. Lidera la transformación empresarial hacia prácticas sostenibles y logra un impacto ecológico positivo.',
    keywords:
      'director de sostenibilidad, certificación, liderazgo verde, transformación sostenible, gestión ambiental, sostenibilidad empresarial, prácticas ecológicas, sustentabilidad',
  },
  hero: {
    tagline: 'Certificado PMA™',
    title: 'Director de Sostenibilidad <span class="text-secondary">Certificado</span>',
    subtitle:
      'Exámenes independientes y neutrales que aumentan el valor de tu experiencia ambiental y generan confianza en la industria.',
    image: {
      src: '~/assets/images/fvi_hero.webp',
      alt: 'Bosque tropical cubierto por la niebla',
    },
    actions: [
      {
        variant: 'primary',
        text: 'Consultar la certificación',
        href: '#informes',
        icon: 'tabler:mail-forward',
        class:
          '!bg-primary !border-primary !text-white hover:!bg-secondary hover:!border-secondary transition-colors duration-300',
      },
      {
        variant: 'secondary',
        text: 'Inscríbete',
        href: 'https://www.fondoverde.org/diplomados/formulario-inscripcion',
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
    { id: 'proceso-certificacion', label: '8. Proceso' },
    { id: 'examen', label: '9. Examen' },
    { id: 'esquema-conocimientos', label: '10. Conocimientos' },
    { id: 'junta-examenes', label: '11. Junta de Exámenes' },
    { id: 'reconocimiento-garantia', label: '12. Reconocimiento' },
    { id: 'descuentos-becas', label: '13. Descuentos y becas' },
    { id: 'derechos-inscripcion', label: '14. Derechos de inscripción' },
    { id: 'medios-pago', label: '15. Medios de pago' },
    { id: 'informes', label: '16. Informes' },
  ],
  presentation: {
    heading: 'Fondo Verde: calidad, seguridad y neutralidad',
    paragraphs: [
      'Fondo Verde es un proveedor de servicios de certificación profesional reconocido a nivel internacional. Sus certificados son una prueba de especialización altamente respetada.',
      'La adecuación de los procesos de certificación profesional a la normativa ISO 17024 constituye un currículo de prestigio nacional e internacional que se mantiene en permanente perspectiva de crecimiento.',
    ],
  },
  whyCertification: [
    {
      title: 'Comprender la sostenibilidad',
      description:
        'Conoce sus fundamentos, métodos, sistemas, conceptos y herramientas de gestión, y cómo medirla mediante diferentes técnicas.',
      icon: 'tabler:book-2',
    },
    {
      title: 'Dirigir la transformación del negocio',
      description:
        'Sitúa la sostenibilidad en el centro del propósito de la empresa y gestiona su desempeño sostenible a largo plazo.',
      icon: 'tabler:building-community',
    },
    {
      title: 'Analizar y anticipar',
      description:
        'Analiza y predice el presente y el futuro de la empresa y evalúa su efecto sobre la salud del medio ambiente, en particular su entorno inmediato.',
      icon: 'tabler:chart-line',
    },
    {
      title: 'Integrar prácticas ecológicas',
      description: 'Incorpora prácticas ecológicas en las actividades y procesos comerciales de la empresa.',
      icon: 'tabler:leaf',
    },
    {
      title: 'Establecer una hoja de ruta',
      description:
        'Define una hoja de ruta de sostenibilidad realista, con políticas y directrices claras para cumplir los objetivos de la empresa.',
      icon: 'tabler:route',
    },
    {
      title: 'Monitorear los procesos',
      description:
        'Monitorea y evalúa producción, fabricación y logística en relación con la sostenibilidad y el cumplimiento de las regulaciones.',
      icon: 'tabler:clipboard-check',
    },
    {
      title: 'Definir objetivos',
      description: 'Define una nueva plataforma de sostenibilidad y sus objetivos clave.',
      icon: 'tabler:target-arrow',
    },
    {
      title: 'Liderar programas de sostenibilidad',
      description:
        'Colabora con equipos multifuncionales, implementa planes de acción, mide el desempeño y entrega resultados estratégicos.',
      icon: 'tabler:users-group',
    },
  ],
  audience: [
    {
      title: 'Profesionales',
      description:
        'Personas que buscan convertirse en Directores de Sostenibilidad (CSO) para liderar, diseñar y ejecutar estrategias de desarrollo sostenible en una organización.',
      icon: 'tabler:briefcase-2',
    },
    {
      title: 'Directores y ejecutivos',
      description: 'Responsables de establecer y ejecutar la agenda y estrategia de sostenibilidad de sus empresas.',
      icon: 'tabler:users',
    },
    {
      title: 'Consultores y emprendedores',
      description: 'Profesionales enfocados en sostenibilidad.',
      icon: 'tabler:bulb',
    },
    {
      title: 'Responsables y directivos',
      description:
        'Personas con experiencia en prácticas de sostenibilidad ambiental y social en un entorno empresarial.',
      icon: 'tabler:building',
    },
    {
      title: 'Técnicos y profesionales',
      description:
        'Personas que requieren una certificación que les habilite para aplicar modelos de sostenibilidad en empresas, organizaciones y equipos.',
      icon: 'tabler:certificate',
    },
  ],
  categories: [
    {
      title: 'PMA™ Director de Sostenibilidad Certificado',
      description:
        'Disponible para personas cualificadas y profesionales capaces de liderar prácticas sostenibles en los negocios y la industria.',
      icon: 'tabler:award',
    },
    {
      title: 'PMA™ Adjunto a Dirección de Sostenibilidad',
      description:
        'Licencia para solicitantes que aún no reúnen los requisitos de experiencia de la certificación como Director de Sostenibilidad.',
      icon: 'tabler:certificate',
    },
  ],
  categoryRequirements: [
    {
      category: 'PMA™ Director de Sostenibilidad Certificado',
      requirements: [
        'Tener orientación empresarial y de procesos para gestionar la sostenibilidad desde la responsabilidad social y medioambiental.',
        'Haber completado al menos dos años de experiencia relevante gestionando objetivos de sostenibilidad.',
      ],
    },
    {
      category: 'PMA™ Adjunto a Dirección de Sostenibilidad',
      requirements: [
        'Demostrar que la formación académica coincide con la categoría para la que se solicita la inscripción.',
        'Haber recibido formación académica en gestión Sostenible/ESG, desarrollando enfoques y estrategias de sostenibilidad y orientándose al cumplimiento de regulaciones.',
        'Acreditar 100 horas de formación dentro de los tres años previos a la solicitud de certificación.',
      ],
    },
  ],
  categoryNotes: [
    'El certificado PMA™ Director de Sostenibilidad Certificado definitivo se expide cuando la persona con estatus de Adjunto/Asociado reúne la experiencia en gestión Sostenible/ESG y las competencias necesarias para solicitar el upgrade. Dispone de seis años para ello.',
    'La licencia PMA™ Adjunto a Dirección de Sostenibilidad solo puede renovarse una vez, al término del tercer año de vigencia.',
    'Para solicitar un upgrade, el candidato debe completar el formulario correspondiente, adjuntar la información adicional requerida y pagar el arancel por cambio de grado.',
    'Quienes no tengan titulación universitaria pueden remitir constancia de egresado o de último año; para solicitar la certificación definitiva deberán contar con esa titulación.',
  ],
  knowledgeScheme: {
    description:
      'El examen cumple los requisitos del Programa de Certificación Profesional en Medio Ambiente (PMA™). El esquema aborda el desarrollo sustentable, sus dimensiones y su crítica a través del concepto de sustentabilidad, así como los retos de la Agenda Global 2030, sus 17 Objetivos de Desarrollo Sostenible y sus 169 metas.',
    units: [
      'Desarrollo sustentable y/o sustentabilidad.',
      'La sustentabilidad presenta diversas dimensiones dada su complejidad.',
      'Agenda 2030 y Objetivos de Desarrollo Sostenible (ODS).',
    ],
  },
  examBoard: {
    name: 'Dra. Loraine Giraud',
    role: 'Examinadora principal',
    image: {
      src: '~/assets/images/users/fvi-loraine-giraud.webp',
      alt: 'Dra. Loraine Giraud',
    },
    biography: [
      'Realizó estudios de Postdoctorado en la Facultad de Ciencias Sociales de la Universidad de Buenos Aires (UBA), Argentina (2019-2020). Es Doctora en Desarrollo Sostenible por la Universidad Simón Bolívar (USB, 2015), Magister Scientiarum en Gerencia Ambiental por el Instituto Universitario Politécnico de las Fuerzas Armadas Nacionales (IUPFAN, 1998) y Urbanista egresada de la USB (1992), Venezuela.',
      'Integra experiencia académica y profesional en sostenibilidad, innovación, ambiente, empresa y ciudad, en los sectores público y privado. Es miembro de la Comisión Técnica de Ambiente de la Academia Nacional de Ingeniería y Hábitat de Venezuela y coautora de más de 25 publicaciones y artículos. Ha dirigido tesis de pregrado, maestría y doctorado y cuenta con más de 25 años de experiencia en gestión de proyectos de cooperación internacional, ambiente, innovación, ciencia y tecnología, programas sociales y ambientales, emprendimientos y consultoría ambiental.',
    ],
  },
};
