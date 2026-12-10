import { creacionModelosSimulacionAmbiental } from './creacion-modelos-simulacion-ambiental';
import { gestionNegociosSolares } from './gestion-negocios-solares';
import { medicinaConservacionBiodiversidad } from './medicina-conservacion-biodiversidad';
import { rehabilitacionAmbientalTerrestre } from './rehabilitacion-ambiental-terrestre';

export {
  creacionModelosSimulacionAmbiental,
  gestionNegociosSolares,
  medicinaConservacionBiodiversidad,
  rehabilitacionAmbientalTerrestre,
};
export { diplomaCommonData } from './common';

export const diplomaPrograms = [
  creacionModelosSimulacionAmbiental.name,
  gestionNegociosSolares.name,
  medicinaConservacionBiodiversidad.name,
  rehabilitacionAmbientalTerrestre.name,
];
