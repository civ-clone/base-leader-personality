import { PersonalityRegistry, personalities } from '../Personality';
import LeaderScale from '@civ-clone/core-civilization/LeaderScale';
import Player from '@civ-clone/core-player/Player';
import {
  ScaleDefaultRegistry,
  instance as scaleDefaultRegistryInstance,
} from '../ScaleDefault';
import {
  TraitPlaceRegistry,
  instance as traitPlaceRegistryInstance,
} from '@civ-clone/core-civilization/TraitPlaceRegistry';
import Trait from '@civ-clone/core-civilization/Trait';
import TraitPlace from '@civ-clone/core-civilization/TraitPlace';
import TraitRegistry from '@civ-clone/core-civilization/TraitRegistry';
import defaultGame from '@civ-clone/core-game/defaultGame';
import leaderPlace from '@civ-clone/core-civilization/leaderPlace';
import { leaderOf, leaderTraits } from './leaderTraits';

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

// Whether one of the traits of `player`'s leader has a place on `ScaleType`, so that the leader stands there by it.
const placedByTrait = (
  traitRegistry: TraitRegistry,
  player: Player,
  ScaleType: typeof LeaderScale,
  traitPlaceRegistry: TraitPlaceRegistry = traitPlaceRegistryInstance
): boolean => {
  // Looked at first: for most scales that follow another no trait has a place, and the leader's traits needn't be read.
  const places = traitPlaceRegistry.filter(
    (place: TraitPlace): boolean => place.scale() === ScaleType
  );

  return (
    places.length > 0 &&
    leaderTraits(traitRegistry, player).some((trait: Trait): boolean =>
      places.some(
        (place: TraitPlace): boolean => trait instanceof place.traitType()
      )
    )
  );
};

// `following` is the scales already being worked out, so that two that follow each other end at the leader's place.
const placeOf = (
  traitRegistry: TraitRegistry,
  player: Player,
  ScaleType: typeof LeaderScale,
  traitPlaceRegistry: TraitPlaceRegistry | undefined,
  personalityRegistry: PersonalityRegistry | undefined,
  scaleDefaultRegistry: ScaleDefaultRegistry,
  following: (typeof LeaderScale)[]
): number => {
  const own = ownPlace(player, ScaleType, personalityRegistry);

  if (own !== null) {
    return own;
  }

  const scaleDefault = following.includes(ScaleType)
    ? null
    : scaleDefaultRegistry.defaultOf(ScaleType);

  if (
    scaleDefault === null ||
    placedByTrait(traitRegistry, player, ScaleType, traitPlaceRegistry)
  ) {
    return leaderPlace(
      leaderOf(player),
      ScaleType,
      traitRegistry,
      traitPlaceRegistry
    );
  }

  return scaleDefault.from((OtherScale: typeof LeaderScale): number =>
    placeOf(
      traitRegistry,
      player,
      OtherScale,
      traitPlaceRegistry,
      personalityRegistry,
      scaleDefaultRegistry,
      [...following, ScaleType]
    )
  );
};

/**
 * Where `player` stands on `ScaleType`, from -1 to 1:
 *  - their own place if they have one (`Personality`);
 *  - otherwise, on a scale that follows others (`ScaleDefault`) and that none of their leader's traits has a place on,
 *    what follows from where the player stands on those, own places included;
 *  - otherwise their leader's (core-civilization's `leaderPlace`), which is 0 for a player with no leader yet, as for
 *    a leader with no trait on that scale.
 */
export const playerPlace = (
  traitRegistry: TraitRegistry,
  player: Player,
  ScaleType: typeof LeaderScale,
  traitPlaceRegistry?: TraitPlaceRegistry,
  personalityRegistry?: PersonalityRegistry,
  scaleDefaultRegistry: ScaleDefaultRegistry = scaleDefaultRegistryInstance
): number =>
  placeOf(
    traitRegistry,
    player,
    ScaleType,
    traitPlaceRegistry,
    personalityRegistry,
    scaleDefaultRegistry,
    []
  );

/** A place to the nearest whole step, -1, 0 or 1. Half way rounds away from 0 on both sides. */
export const roundedPlace = (place: number): number =>
  // `Math.round` alone would round half way up on one side only. `+ 0` as -0 is no step.
  Math.sign(place) * Math.round(Math.abs(place)) + 0;

/** The same to the nearest whole step, -1, 0 or 1, for rules whose attitudes come in no finer, as Civilization II's do. */
export const roundedPlayerPlace = (
  ...args: Parameters<typeof playerPlace>
): number => roundedPlace(playerPlace(...args));

export default playerPlace;
