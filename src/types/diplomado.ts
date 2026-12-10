export interface DiplomaPrice {
  title: string;
  cost: string;
  cashPrice: string;
  monthlyPrice: string;
  theme: 'normal' | 'scholarship' | 'alumni';
  badge?: string;
}

export interface DiplomaProgramData {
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
    image: {
      src: string;
      alt: string;
    };
    actions: Array<{
      variant: 'primary' | 'secondary';
      text: string;
      href: string;
      icon: string;
      class: string;
    }>;
  };
  facultyIds: Array<keyof typeof import('~/data/faculty').faculty>;
  registrationFees?: Array<{
    title: string;
    amount: string;
  }>;
  paypalButtons?: Array<{
    title: string;
    hostedButtonId: string;
  }>;
  scholarshipOffers?: Array<{
    title: string;
    description: string;
    icon: string;
  }>;
  tabs: Array<{ id: string; label: string }>;
  presentation: {
    facultyId: keyof typeof import('~/data/faculty').faculty;
    director: string;
    role: string;
    heading: string;
    highlight: string;
    paragraphs: string[];
  };
  whyChooseItems: Array<{
    title: string;
    description: string;
    icon: string;
  }>;
  audience: Array<{
    title: string;
    description: string;
    icon: string;
  }>;
  studyPlan: {
    duration: string;
    totalCredits: string;
    coreCredits: string;
    projectCredits: string;
    projectTitle: string;
  };
  curriculumCourses: Array<{
    title: string;
    credits?: string;
    itemType: 'Módulo' | 'Modelo';
    items: string[];
  }>;
  finalProject: {
    title: string;
    credits: string;
    description: string;
    objectives: string[];
  };
}

export interface DiplomaCommonData {
  stats: {
    duration: string;
    modality: string;
    credits: string;
    startDate: string;
  };
  registrationFees: DiplomaPrice[];
}
