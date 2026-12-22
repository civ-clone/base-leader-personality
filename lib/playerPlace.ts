import Player from '@civ-clone/core-player/Player';
import LeaderScale from '@civ-clone/core-civilization/LeaderScale';
import { TraitPlaceRegistry } from '@civ-clone/core-civilization/TraitPlaceRegistry';
import TraitRegistry from '@civ-clone/core-civilization/TraitRegistry';
import leaderPlace from '@civ-clone/core-civilization/leaderPlace';
import { leaderOf } from './leaderTraits';

/**
 * Where `player`'s leader stands on `ScaleType`, from -1 to 1 (core-civilization's `leaderPlace`): 0 for a player with
 *  no leader yet, as for a leader with no trait on that scale.
 */
export const playerPlace = (
  traitRegistry: TraitRegistry,
  player: Player,
  ScaleType: typeof LeaderScale,
  traitPlaceRegistry?: TraitPlaceRegistry
): number =>
  leaderPlace(leaderOf(player), ScaleType, traitRegistry, traitPlaceRegistry);

/** The same to the nearest whole step, -1, 0 or 1, for rules whose attitudes come in no finer, as Civilization II's do. */
export const roundedPlayerPlace = (
  ...args: Parameters<typeof playerPlace>
): number => {
  const place = playerPlace(...args);

  // Half way rounds away from 0 on both sides, where `Math.round` alone would only on one. `+ 0` as -0 is no step.
  return Math.sign(place) * Math.round(Math.abs(place)) + 0;
};

export default playerPlace;
