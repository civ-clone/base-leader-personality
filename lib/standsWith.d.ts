import { TraitPlaceRegistry } from '@civ-clone/core-civilization/TraitPlaceRegistry';
import Criterion from '@civ-clone/core-rule/Criterion';
import { PersonalityRegistry } from '../Personality';
import Player from '@civ-clone/core-player/Player';
import Trait from '@civ-clone/core-civilization/Trait';
import TraitRegistry from '@civ-clone/core-civilization/TraitRegistry';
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
export declare const standsWith: <C extends [Player, ...any[]]>(
  traitRegistry: TraitRegistry,
  TraitType: typeof Trait,
  traitPlaceRegistry?: TraitPlaceRegistry,
  personalityRegistry?: PersonalityRegistry
) => Criterion<C>;
export default standsWith;
