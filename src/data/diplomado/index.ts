import type { DiplomaProgramData } from '~/types/diplomado';
import { creacionModelosSimulacionAmbiental } from './creacion-modelos-simulacion-ambiental';
import { gestionProyectosAmbientales } from './gestion-proyectos-ambientales';
import { gestionNegociosSolares } from './gestion-negocios-solares';
import { ingenieriaTratamientoAguasEspeciales } from './ingenieria-tratamiento-aguas-especiales';
import { medicinaConservacionBiodiversidad } from './medicina-conservacion-biodiversidad';
import { rehabilitacionAmbientalTerrestre } from './rehabilitacion-ambiental-terrestre';
import { sostenibilidadEsg } from './sostenibilidad-esg';
import { economiaCircular } from './economia-circular';
import { energiaSolar } from './energia-solar';
import { ciudadesInteligentesSostenibles } from './ciudades-inteligentes-sostenibles';
import { inteligenciaArtificialTuristicaSostenible } from './inteligencia-artificial-aplicada-innovacion-turistica-sostenible';
import { educacionAmbientalCentrosEscolares } from './educacion-ambiental-diseno-de-proyectos-ambientales';
import { estrategiasNaturacionUrbana } from './estrategias-naturacion-urbana';
import { finanzasResponsablesMercadoCarbono } from './finanzas-responsables-y-mercado-de-carbono';
import { infraestructuraSostenible } from './infraestructura-sostenible';
import { aprendizajeSituadoAmbienteDesarrolloLocal } from './aprendizaje-situado-en-el-ambiente-desarrollo-local';
import { gestionIntegralDelRiesgoDeDesastres } from './gestion-integral-del-riesgo-de-desastres';
import { cadenasSuministroRegenerativas } from './cadenas-suministro-regenerativas';

export {
  creacionModelosSimulacionAmbiental,
  gestionProyectosAmbientales,
  gestionNegociosSolares,
  ingenieriaTratamientoAguasEspeciales,
  medicinaConservacionBiodiversidad,
  rehabilitacionAmbientalTerrestre,
  sostenibilidadEsg,
  economiaCircular,
  energiaSolar,
  ciudadesInteligentesSostenibles,
  inteligenciaArtificialTuristicaSostenible,
  educacionAmbientalCentrosEscolares,
  estrategiasNaturacionUrbana,
  finanzasResponsablesMercadoCarbono,
  infraestructuraSostenible,
  aprendizajeSituadoAmbienteDesarrolloLocal,
  gestionIntegralDelRiesgoDeDesastres,
  cadenasSuministroRegenerativas,
};
export { diplomaCommonData } from './common';

export const diplomaPrograms = [
  creacionModelosSimulacionAmbiental.name,
  gestionProyectosAmbientales.name,
  gestionNegociosSolares.name,
  ingenieriaTratamientoAguasEspeciales.name,
  medicinaConservacionBiodiversidad.name,
  rehabilitacionAmbientalTerrestre.name,
  sostenibilidadEsg.name,
  economiaCircular.name,
  energiaSolar.name,
  ciudadesInteligentesSostenibles.name,
  inteligenciaArtificialTuristicaSostenible.name,
  educacionAmbientalCentrosEscolares.name,
  estrategiasNaturacionUrbana.name,
  finanzasResponsablesMercadoCarbono.name,
  infraestructuraSostenible.name,
  aprendizajeSituadoAmbienteDesarrolloLocal.name,
  gestionIntegralDelRiesgoDeDesastres.name,
  cadenasSuministroRegenerativas.name,
];

export const diplomaShowcasePrograms: Array<{
  program: DiplomaProgramData;
  slug: string;
  isNew?: boolean;
}> = [
  { program: gestionIntegralDelRiesgoDeDesastres, slug: 'gestion-integral-del-riesgo-de-desastres', isNew: true },
  { program: aprendizajeSituadoAmbienteDesarrolloLocal, slug: 'aprendizaje-situado-en-el-ambiente-desarrollo-local', isNew: true },
  { program: infraestructuraSostenible, slug: 'infraestructura-sostenible', isNew: true },
  { program: finanzasResponsablesMercadoCarbono, slug: 'finanzas-responsables-y-mercado-de-carbono', isNew: true },
  { program: cadenasSuministroRegenerativas, slug: 'cadenas-suministro-regenerativas', isNew: true },
  { program: estrategiasNaturacionUrbana, slug: 'estrategias-naturacion-urbana', isNew: true },
  {
    program: educacionAmbientalCentrosEscolares,
    slug: 'educacion-ambiental-diseno-de-proyectos-ambientales',
  },
  {
    program: inteligenciaArtificialTuristicaSostenible,
    slug: 'inteligencia-artificial-aplicada-innovacion-turistica-sostenible',
  },
  { program: ciudadesInteligentesSostenibles, slug: 'ciudades-inteligentes-sostenibles' },
  { program: energiaSolar, slug: 'energia-solar' },
  { program: economiaCircular, slug: 'economia-circular' },
  { program: sostenibilidadEsg, slug: 'sostenibilidad-esg' },
  { program: gestionProyectosAmbientales, slug: 'gestion-proyectos-ambientales' },
  { program: ingenieriaTratamientoAguasEspeciales, slug: 'ingenieria-tratamiento-aguas-especiales' },
  { program: gestionNegociosSolares, slug: 'gestion-negocios-solares' },
  { program: rehabilitacionAmbientalTerrestre, slug: 'rehabilitacion-ambiental-terrestre' },
  { program: medicinaConservacionBiodiversidad, slug: 'medicina-conservacion-biodiversidad' },
  { program: creacionModelosSimulacionAmbiental, slug: 'creacion-modelos-simulacion-ambiental' },
];
