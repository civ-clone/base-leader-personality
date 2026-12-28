// For the scales this package brings to be among them wherever this is asked.
import '../Scales';
import {
  ScaleDefaultRegistry,
  instance as scaleDefaultRegistryInstance,
} from '../ScaleDefault';
import {
  TraitPlaceRegistry,
  instance as traitPlaceRegistryInstance,
} from '@civ-clone/core-civilization/TraitPlaceRegistry';
import LeaderScale from '@civ-clone/core-civilization/LeaderScale';
import TraitPlace from '@civ-clone/core-civilization/TraitPlace';

/**
 * Every scale somebody can stand on here, each once: those a trait registered so far has a place on, then those that
 *  follow others (`ScaleDefault`), this package's eight among them. What a setup offers, and checks a named scale against.
 */
export const knownScales = (
  traitPlaceRegistry: TraitPlaceRegistry = traitPlaceRegistryInstance,
  scaleDefaultRegistry: ScaleDefaultRegistry = scaleDefaultRegistryInstance
): (typeof LeaderScale)[] => [
  ...new Set([
    ...traitPlaceRegistry
      .entries()
      .map((place: TraitPlace): typeof LeaderScale => place.scale()),
    ...scaleDefaultRegistry.scales(),
  ]),
];

export default knownScales;
