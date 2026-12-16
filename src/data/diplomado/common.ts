import type { DiplomaCommonData } from '~/types/diplomado';

export const diplomaCommonData: DiplomaCommonData = {
  catalogStartDate: '20 de enero de 2027',
  stats: {
    duration: '12',
    modality: 'Live Online',
    credits: '24 ECTS',
    startDate: '20 Ene 2027',
  },
  registrationFees: [
    {
      title: 'Precio general',
      cost: '1,876',
      cashPrice: '1,787',
      monthlyPrice: '469',
      theme: 'normal',
    },
    {
      title: 'Precio con Beca del 50%',
      cost: '940',
      cashPrice: '895',
      monthlyPrice: '235',
      theme: 'scholarship',
      badge: 'Beca 50%',
    },
    {
      title: 'Precio para exalumnos',
      cost: '1,770',
      cashPrice: '1,682',
      monthlyPrice: '443',
      theme: 'alumni',
    },
  ],
};
