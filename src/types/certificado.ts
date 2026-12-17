export interface CertificateFeature {
  title: string;
  description: string;
  icon: string;
}

export interface CertificateImage {
  src: string;
  alt: string;
}

export interface CertificateProgramData {
  name: string;
  metadata: {
    title: string;
    description: string;
    keywords: string;
  };
  hero: {
    tagline: string;
    title: string;
    subtitle: string;
    image: CertificateImage;
    actions: Array<{
      variant: 'primary' | 'secondary';
      text: string;
      href: string;
      icon: string;
      class: string;
    }>;
  };
  tabs: Array<{ id: string; label: string }>;
  presentation: {
    heading: string;
    paragraphs: string[];
  };
  whyCertification: CertificateFeature[];
  audience: CertificateFeature[];
  categories: Array<{
    title: string;
    description: string;
    icon: string;
  }>;
  categoryRequirements: Array<{
    category: string;
    requirements: string[];
  }>;
  categoryNotes: string[];
  knowledgeScheme: {
    description: string;
    units: string[];
  };
  examBoard: {
    name: string;
    role: string;
    image: CertificateImage;
    biography: string[];
  };
}

export interface CertificateCommonData {
  minimumRequirements: {
    introduction: string;
    items: Array<{
      text: string;
      link?: {
        href: string;
        label: string;
      };
    }>;
    notes: Array<{
      number: string;
      text: string;
    }>;
  };
  verification: {
    introduction: string;
    steps: string[];
    image?: CertificateImage;
  };
  certificationProcess: {
    introduction: string;
    steps: string[];
    image?: CertificateImage;
  };
  exam: {
    introduction: string;
    onlineExam: string[];
    technicalAssessment: string[];
    purpose: string;
  };
  recognition: {
    introduction: string;
    issuer: string;
    benefits: Array<{
      title: string;
      description: string;
      icon: string;
    }>;
  };
  discounts: CertificateFeature[];
  registrationFees: Array<{
    title: string;
    amount: string;
    theme: 'normal' | 'scholarship' | 'alumni';
  }>;
  payment: {
    introduction: string;
    paypalNote: string;
    options: Array<{
      title: string;
      amount: string;
      installments: string[];
      hostedButtonId: string;
    }>;
  };
  contact: {
    name: string;
    role: string;
    department: string;
    organization: string;
    phone: string;
    whatsapp: string;
    image: CertificateImage;
  };
}
