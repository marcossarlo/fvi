import { creacionModelosSimulacionAmbiental } from './creacion-modelos-simulacion-ambiental';
import { medicinaConservacionBiodiversidad } from './medicina-conservacion-biodiversidad';
import { rehabilitacionAmbientalTerrestre } from './rehabilitacion-ambiental-terrestre';

export { creacionModelosSimulacionAmbiental, medicinaConservacionBiodiversidad, rehabilitacionAmbientalTerrestre };
export { diplomaCommonData } from './common';

export const diplomaPrograms = [
  creacionModelosSimulacionAmbiental.name,
  medicinaConservacionBiodiversidad.name,
  rehabilitacionAmbientalTerrestre.name,
];
