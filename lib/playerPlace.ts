import { PersonalityRegistry, personalities } from '../Personality';
import LeaderScale from '@civ-clone/core-civilization/LeaderScale';
import Player from '@civ-clone/core-player/Player';
import { TraitPlaceRegistry } from '@civ-clone/core-civilization/TraitPlaceRegistry';
import TraitRegistry from '@civ-clone/core-civilization/TraitRegistry';
import defaultGame from '@civ-clone/core-game/defaultGame';
import leaderPlace from '@civ-clone/core-civilization/leaderPlace';
import { leaderOf } from './leaderTraits';

/**
 * `player`'s own place on `ScaleType` (`Personality`), or `null` where their leader's traits say. The shared game's
 *  personalities, unless another game's are given.
 */
export const ownPlace = (
  player: Player,
  ScaleType: typeof LeaderScale,
  personalityRegistry: PersonalityRegistry = defaultGame.extension(
    personalities
  )
): number | null =>
  personalityRegistry.getByPlayer(player)?.place(ScaleType) ?? null;

/**
 * Where `player` stands on `ScaleType`, from -1 to 1: their own place if they have one (`Personality`), and otherwise
 *  their leader's (core-civilization's `leaderPlace`), which is 0 for a player with no leader yet, as for a leader
 *  with no trait on that scale.
 */
export const playerPlace = (
  traitRegistry: TraitRegistry,
  player: Player,
  ScaleType: typeof LeaderScale,
  traitPlaceRegistry?: TraitPlaceRegistry,
  personalityRegistry?: PersonalityRegistry
): number =>
  ownPlace(player, ScaleType, personalityRegistry) ??
  leaderPlace(leaderOf(player), ScaleType, traitRegistry, traitPlaceRegistry);

/** A place to the nearest whole step, -1, 0 or 1. Half way rounds away from 0 on both sides. */
export const roundedPlace = (place: number): number =>
  // `Math.round` alone would round half way up on one side only. `+ 0` as -0 is no step.
  Math.sign(place) * Math.round(Math.abs(place)) + 0;

/** The same to the nearest whole step, -1, 0 or 1, for rules whose attitudes come in no finer, as Civilization II's do. */
export const roundedPlayerPlace = (
  ...args: Parameters<typeof playerPlace>
): number => roundedPlace(playerPlace(...args));

export default playerPlace;
