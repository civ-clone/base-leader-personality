// A behaviour as a curve over where a leader stands on a scale, in place of a value for each trait: a leader half way
//  between two traits then plays half way between them (civ-clone/web-renderer#2361).
import LeaderScale from '@civ-clone/core-civilization/LeaderScale';
import { PersonalityRegistry } from '../Personality';
import { ScaleDefaultRegistry } from '../ScaleDefault';
import Player from '@civ-clone/core-player/Player';
import { TraitPlaceRegistry } from '@civ-clone/core-civilization/TraitPlaceRegistry';
import TraitRegistry from '@civ-clone/core-civilization/TraitRegistry';
import playerPlace from './playerPlace';

/**
 * The value at `place`, from -1 to 1, on straight lines from `low` (at -1) through `middle` (at 0) to `high` (at 1).
 *
 * At -1, 0 and 1 it is exactly the value given, never one worked out, so a leader who stands on a whole step gets the
 *  same number, to the last bit, as a rule written for that step. A place beyond either end counts as that end.
 */
export const between = (
  place: number,
  low: number,
  middle: number,
  high: number
): number => {
  if (place <= -1) {
    return low;
  }

  if (place >= 1) {
    return high;
  }

  if (place === 0) {
    return middle;
  }

  return place < 0
    ? middle + (low - middle) * -place
    : middle + (high - middle) * place;
};

/**
 * What a rule's effect asks to find where the player it was given stands: `place(player, DevelopmentScale)`. Made once
 *  for the registries a set of rules reads from.
 */
export const placeReader =
  (
    traitRegistry: TraitRegistry,
    traitPlaceRegistry?: TraitPlaceRegistry,
    personalityRegistry?: PersonalityRegistry,
    scaleDefaultRegistry?: ScaleDefaultRegistry
  ) =>
  (player: Player, ScaleType: typeof LeaderScale): number =>
    playerPlace(
      traitRegistry,
      player,
      ScaleType,
      traitPlaceRegistry,
      personalityRegistry,
      scaleDefaultRegistry
    );

export default between;
