import '../Scales';
import { ScaleDefaultRegistry } from '../ScaleDefault';
import { TraitPlaceRegistry } from '@civ-clone/core-civilization/TraitPlaceRegistry';
import LeaderScale from '@civ-clone/core-civilization/LeaderScale';
/**
 * Every scale somebody can stand on here, each once: those a trait registered so far has a place on, then those that
 *  follow others (`ScaleDefault`), this package's eight among them. What a setup offers, and checks a named scale against.
 */
export declare const knownScales: (
  traitPlaceRegistry?: TraitPlaceRegistry,
  scaleDefaultRegistry?: ScaleDefaultRegistry
) => (typeof LeaderScale)[];
export default knownScales;
