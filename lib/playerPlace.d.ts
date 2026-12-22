import Player from '@civ-clone/core-player/Player';
import LeaderScale from '@civ-clone/core-civilization/LeaderScale';
import { TraitPlaceRegistry } from '@civ-clone/core-civilization/TraitPlaceRegistry';
import TraitRegistry from '@civ-clone/core-civilization/TraitRegistry';
/**
 * Where `player`'s leader stands on `ScaleType`, from -1 to 1 (core-civilization's `leaderPlace`): 0 for a player with
 *  no leader yet, as for a leader with no trait on that scale.
 */
export declare const playerPlace: (
  traitRegistry: TraitRegistry,
  player: Player,
  ScaleType: typeof LeaderScale,
  traitPlaceRegistry?: TraitPlaceRegistry
) => number;
/** The same to the nearest whole step, -1, 0 or 1, for rules whose attitudes come in no finer, as Civilization II's do. */
export declare const roundedPlayerPlace: (
  traitRegistry: TraitRegistry,
  player: Player,
  ScaleType: typeof LeaderScale,
  traitPlaceRegistry?: TraitPlaceRegistry | undefined
) => number;
export default playerPlace;
