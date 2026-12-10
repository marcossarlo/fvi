import { creacionModelosSimulacionAmbiental } from './creacion-modelos-simulacion-ambiental';
import { gestionNegociosSolares } from './gestion-negocios-solares';
import { ingenieriaTratamientoAguasEspeciales } from './ingenieria-tratamiento-aguas-especiales';
import { medicinaConservacionBiodiversidad } from './medicina-conservacion-biodiversidad';
import { rehabilitacionAmbientalTerrestre } from './rehabilitacion-ambiental-terrestre';

export {
  creacionModelosSimulacionAmbiental,
  gestionNegociosSolares,
  ingenieriaTratamientoAguasEspeciales,
  medicinaConservacionBiodiversidad,
  rehabilitacionAmbientalTerrestre,
};
export { diplomaCommonData } from './common';

export const diplomaPrograms = [
  creacionModelosSimulacionAmbiental.name,
  gestionNegociosSolares.name,
  ingenieriaTratamientoAguasEspeciales.name,
  medicinaConservacionBiodiversidad.name,
  rehabilitacionAmbientalTerrestre.name,
];
