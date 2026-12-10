import { creacionModelosSimulacionAmbiental } from './creacion-modelos-simulacion-ambiental';
import { gestionProyectosAmbientales } from './gestion-proyectos-ambientales';
import { gestionNegociosSolares } from './gestion-negocios-solares';
import { ingenieriaTratamientoAguasEspeciales } from './ingenieria-tratamiento-aguas-especiales';
import { medicinaConservacionBiodiversidad } from './medicina-conservacion-biodiversidad';
import { rehabilitacionAmbientalTerrestre } from './rehabilitacion-ambiental-terrestre';

export {
  creacionModelosSimulacionAmbiental,
  gestionProyectosAmbientales,
  gestionNegociosSolares,
  ingenieriaTratamientoAguasEspeciales,
  medicinaConservacionBiodiversidad,
  rehabilitacionAmbientalTerrestre,
};
export { diplomaCommonData } from './common';

export const diplomaPrograms = [
  creacionModelosSimulacionAmbiental.name,
  gestionProyectosAmbientales.name,
  gestionNegociosSolares.name,
  ingenieriaTratamientoAguasEspeciales.name,
  medicinaConservacionBiodiversidad.name,
  rehabilitacionAmbientalTerrestre.name,
];
