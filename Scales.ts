import {
  AggressionScale,
  DevelopmentScale,
  LeaderScale,
  MilitarismScale,
} from '@civ-clone/core-civilization/LeaderScale';
import { ScaleDefault, instance as scaleDefaults } from './ScaleDefault';

// The scales a leader's behaviours each go by (civ-clone/web-renderer#2361), split out of the original three. Each
//  follows one of those until it is set apart, so a leader nobody has moved plays exactly as before. `0 -` turns a
//  scale round with the middle at 0, not -0.

/**
 * From caring little for science (-1) to scholarly (1): its science rate, how it grades each advance, and how soon its
 *  cities build what makes science. Which advances
 *  it wants at all is a list, which a rule set may keep on the traits it came from.
 */
export abstract class LearningScale extends LeaderScale {}

/** From favouring units (-1) to favouring city improvements (1) in what its cities build. */
export abstract class BuildingScale extends LeaderScale {}

/** From a small standing army (-1) to a large one (1). */
export abstract class ArmyScale extends LeaderScale {}

/**
 * From untroubled by units in the field (-1) to weary of them (1), under a government whose people mind. The
 *  original's Militaristic leaders are the weary ones, so it follows militarism as it is; a rule that asks how much a
 *  leader tolerates reads it turned round. A leader given a place of its own above the middle also has fewer attackers
 *  out at once (`WarStrain`).
 */
export abstract class WarWearinessScale extends LeaderScale {}

/** From keeping few Settlers to found cities (-1) to keeping many (1). A rule set may weigh Settlers by more than this. */
export abstract class SettlingScale extends LeaderScale {}

/** From staying ashore (-1) to taking to the sea (1): its ships, and how early it sends founders overseas. */
export abstract class SeafaringScale extends LeaderScale {}

/**
 * From doubting its own strength (-1) to trusting it (1), when it weighs up an attack or a parley, whose cities it marches
 *  on, and how many soldiers it keeps at home.
 */
export abstract class BoldnessScale extends LeaderScale {}

/** From careless of its land (-1) to a leader who keeps more workers on it, and is keen to clean up pollution (1). */
export abstract class StewardshipScale extends LeaderScale {}

/** The split scales, in the order a setup lists them. */
export const splitScales: (typeof LeaderScale)[] = [
  LearningScale,
  BuildingScale,
  ArmyScale,
  WarWearinessScale,
  SettlingScale,
  SeafaringScale,
  BoldnessScale,
  StewardshipScale,
];

scaleDefaults.register(
  new ScaleDefault(LearningScale, (at) => 0 - at(MilitarismScale)),
  new ScaleDefault(BuildingScale, (at) => 0 - at(MilitarismScale)),
  new ScaleDefault(ArmyScale, (at) => at(MilitarismScale)),
  new ScaleDefault(WarWearinessScale, (at) => at(MilitarismScale)),
  new ScaleDefault(SettlingScale, (at) => at(DevelopmentScale)),
  new ScaleDefault(SeafaringScale, (at) => at(DevelopmentScale)),
  new ScaleDefault(BoldnessScale, (at) => at(AggressionScale)),
  // Two scales' worth, so only roughly where a leader stands: the rules that read it go by militarism and aggression
  //  themselves until a player is given a place of their own here.
  new ScaleDefault(
    StewardshipScale,
    (at) => (0 - at(MilitarismScale) - at(AggressionScale)) / 2
  )
);
