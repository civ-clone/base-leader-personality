import {
  TraitPlaceRegistry,
  instance as traitPlaceRegistryInstance,
} from '@civ-clone/core-civilization/TraitPlaceRegistry';
import { ownPlace, roundedPlace } from './playerPlace';
import Criterion from '@civ-clone/core-rule/Criterion';
import { PersonalityRegistry } from '../Personality';
import Player from '@civ-clone/core-player/Player';
import Trait from '@civ-clone/core-civilization/Trait';
import TraitPlace from '@civ-clone/core-civilization/TraitPlace';
import TraitRegistry from '@civ-clone/core-civilization/TraitRegistry';
import leaderTraits from './leaderTraits';

// `TraitType`'s place on each scale it has one on: its own, or the nearest it inherits, as `placeOf` finds it.
const placesOf = (
  traitPlaceRegistry: TraitPlaceRegistry,
  TraitType: typeof Trait
): TraitPlace[] =>
  traitPlaceRegistry
    .filter(
      (place: TraitPlace): boolean =>
        place.traitType() === TraitType ||
        TraitType.prototype instanceof place.traitType()
    )
    .reduce((nearest: TraitPlace[], place: TraitPlace): TraitPlace[] => {
      const index = nearest.findIndex(
        (other) => other.scale() === place.scale()
      );

      if (index === -1) {
        return [...nearest, place];
      }

      if (
        place.traitType() === nearest[index].traitType() ||
        place.traitType().prototype instanceof nearest[index].traitType()
      ) {
        nearest[index] = place;
      }

      return nearest;
    }, []);

/**
 * A `Criterion` that holds when the player a rule is asked about (its first argument, as it is for every rule here)
 *  stands where a `TraitType` leader does. For rules that can't follow a place smoothly, as a list of advances can't.
 *
 * - A player with no place of their own (`Personality`) on the trait's scale stands with it when their leader has the
 *   trait: so it is `leaderHas` for every player who follows their leader.
 * - A player with one stands with it when their place, to the nearest whole step, is the trait's: so a trait at -1
 *   holds from -1 to -0.5, and a trait at 0 holds between -0.5 and 0.5.
 * - A trait with a place on no scale goes by the leader alone.
 */
export const standsWith = <C extends [Player, ...any[]]>(
  traitRegistry: TraitRegistry,
  TraitType: typeof Trait,
  traitPlaceRegistry: TraitPlaceRegistry = traitPlaceRegistryInstance,
  personalityRegistry?: PersonalityRegistry
): Criterion<C> =>
  new Criterion<C>((...[player]: C): boolean => {
    const leaderHasIt = (): boolean =>
        leaderTraits(traitRegistry, player).some(
          (trait: Trait): boolean => trait instanceof TraitType
        ),
      places = placesOf(traitPlaceRegistry, TraitType);

    if (places.length === 0) {
      return leaderHasIt();
    }

    return places.every((place: TraitPlace): boolean => {
      const own = ownPlace(player, place.scale(), personalityRegistry);

      return own === null ? leaderHasIt() : roundedPlace(own) === place.value();
    });
  });

export default standsWith;
