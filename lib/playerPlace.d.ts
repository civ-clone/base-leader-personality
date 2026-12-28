import { PersonalityRegistry } from '../Personality';
import LeaderScale from '@civ-clone/core-civilization/LeaderScale';
import Player from '@civ-clone/core-player/Player';
import { ScaleDefaultRegistry } from '../ScaleDefault';
import { TraitPlaceRegistry } from '@civ-clone/core-civilization/TraitPlaceRegistry';
import TraitRegistry from '@civ-clone/core-civilization/TraitRegistry';
/**
 * `player`'s own place on `ScaleType` (`Personality`), or `null` where their leader's traits say. The shared game's
 *  personalities, unless another game's are given.
 */
export declare const ownPlace: (
  player: Player,
  ScaleType: typeof LeaderScale,
  personalityRegistry?: PersonalityRegistry
) => number | null;
/**
 * Where `player` stands on `ScaleType`, from -1 to 1:
 *  - their own place if they have one (`Personality`);
 *  - otherwise, on a scale that follows others (`ScaleDefault`) and that none of their leader's traits has a place on,
 *    what follows from where the player stands on those, own places included;
 *  - otherwise their leader's (core-civilization's `leaderPlace`), which is 0 for a player with no leader yet, as for
 *    a leader with no trait on that scale.
 */
export declare const playerPlace: (
  traitRegistry: TraitRegistry,
  player: Player,
  ScaleType: typeof LeaderScale,
  traitPlaceRegistry?: TraitPlaceRegistry,
  personalityRegistry?: PersonalityRegistry,
  scaleDefaultRegistry?: ScaleDefaultRegistry
) => number;
/** A place to the nearest whole step, -1, 0 or 1. Half way rounds away from 0 on both sides. */
export declare const roundedPlace: (place: number) => number;
/** The same to the nearest whole step, -1, 0 or 1, for rules whose attitudes come in no finer, as Civilization II's do. */
export declare const roundedPlayerPlace: (
  traitRegistry: TraitRegistry,
  player: Player,
  ScaleType: typeof LeaderScale,
  traitPlaceRegistry?: TraitPlaceRegistry | undefined,
  personalityRegistry?: PersonalityRegistry | undefined,
  scaleDefaultRegistry?: ScaleDefaultRegistry | undefined
) => number;
export default playerPlace;
