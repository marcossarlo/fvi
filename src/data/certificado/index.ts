import type { CertificateProgramData } from '~/types/certificado';

import { certificadoAuditorSGSSTISO45001 } from './auditor-sistema-gestion-seguridad-salud-trabajo-iso-45001';
import { certificadoAuditorSGAISO14001 } from './auditor-sistemas-gestion-ambiental-iso-14001';
import { certificadoDirectorDeSostenibilidad } from './director-de-sostenibilidad';
import { certificadoEducadorAmbiental } from './educador-ambiental';
import { certificadoPeritoAmbiental } from './perito-ambiental';
import { certificadoPeritoForestal } from './perito-forestal';
import { certificadoProfesionalManagerProyectosAmbientales } from './profesional-manager-proyectos-ambientales';
import { certificadoProfesionalMedioAmbiente } from './profesional-medio-ambiente';

export interface CertificateProgramEntry {
  slug: string;
  program: CertificateProgramData;
}

export const certificateProgramEntries: CertificateProgramEntry[] = [
  {
    slug: 'director-de-sostenibilidad',
    program: certificadoDirectorDeSostenibilidad,
  },
  {
    slug: 'educador-ambiental',
    program: certificadoEducadorAmbiental,
  },
  {
    slug: 'auditor-sistema-gestion-seguridad-salud-trabajo-iso-45001',
    program: certificadoAuditorSGSSTISO45001,
  },
  {
    slug: 'auditor-sistemas-gestion-ambiental-iso-14001',
    program: certificadoAuditorSGAISO14001,
  },
  {
    slug: 'perito-forestal',
    program: certificadoPeritoForestal,
  },
  {
    slug: 'perito-ambiental',
    program: certificadoPeritoAmbiental,
  },
  {
    slug: 'profesional-manager-proyectos-ambientales',
    program: certificadoProfesionalManagerProyectosAmbientales,
  },
  {
    slug: 'profesional-medio-ambiente',
    program: certificadoProfesionalMedioAmbiente,
  },
];

const uniqueSlugs = new Set(certificateProgramEntries.map(({ slug }) => slug));
const uniqueNames = new Set(certificateProgramEntries.map(({ program }) => program.name));

if (uniqueSlugs.size !== certificateProgramEntries.length) {
  throw new Error('Los slugs de certificados registrados deben ser únicos.');
}

if (uniqueNames.size !== certificateProgramEntries.length) {
  throw new Error('Los nombres de certificados registrados deben ser únicos.');
}

export { certificadoAuditorSGSSTISO45001 };
export { certificadoAuditorSGAISO14001 };
export { certificadoDirectorDeSostenibilidad };
export { certificadoEducadorAmbiental };
export { certificadoPeritoAmbiental };
export { certificadoPeritoForestal };
export { certificadoProfesionalManagerProyectosAmbientales };
export { certificadoProfesionalMedioAmbiente };
export { certificateCommonData } from './common';

/** Nombres oficiales que alimentan el selector del formulario de certificación. */
export const certificatePrograms = certificateProgramEntries.map(({ program }) => program.name);
