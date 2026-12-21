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
    ogImage?: CertificateImage;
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
  facultyIds: Array<keyof typeof import('~/data/faculty').faculty>;
  presentation: {
    facultyId: keyof typeof import('~/data/faculty').faculty;
    name?: string;
    role: string;
    heading: string;
    highlight: string;
    paragraphs: string[];
  };
  whyCertification: CertificateFeature[];
  audience: CertificateFeature[];
  categoriesIntro?: string;
  categories: Array<{
    title: string;
    description: string;
    icon: string;
  }>;
  categoryRequirements: Array<{
    number: string;
    title: string;
    intro?: string;
    requirements: string[];
    note?: string;
    icon: string;
  }>;
  categoryNotes: string[];
  examBoardDescription: string;
  knowledgeScheme: {
    description: string;
    courses: Array<{
      title: string;
      description?: string;
      units: string[];
    }>;
  };
}

export interface CertificateCommonData {
  catalogStartDate: string;
  stats: {
    duration: string;
    modality: string;
    examPeriod: string;
  };
  minimumRequirements: {
    introduction: string;
    items: Array<{
      title: string;
      text: string;
      icon: string;
      link?: {
        href: string;
        label: string;
      };
    }>;
    notes: Array<{
      number: string;
      text: string;
      variant: 'info' | 'warning' | 'success';
    }>;
  };
  verification: {
    introduction: string;
    steps: Array<{
      title: string;
      icon: string;
    }>;
    image?: CertificateImage;
  };
  certificationProcess: {
    introduction: string;
    steps: Array<{
      number: string;
      title: string;
      diagramTitle?: string;
      caption: string;
      icon: string;
      blocks: Array<{ type: 'paragraph'; text: string } | { type: 'list'; ordered?: boolean; items: string[] }>;
      notes?: string[];
    }>;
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
    badge?: string;
  }>;
  payment: {
    introduction: string;
    paypalNote: string;
    methods: Array<{
      title: string;
      description: string;
      icon: string;
    }>;
    options: Array<{
      title: string;
      hostedButtonId: string;
    }>;
  };
}
