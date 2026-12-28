import { LeaderScale } from '@civ-clone/core-civilization/LeaderScale';
/**
 * From caring little for science (-1) to scholarly (1): its science rate, and how it grades each advance. Which advances
 *  it wants at all is a list, which a rule set may keep on the traits it came from.
 */
export declare abstract class LearningScale extends LeaderScale {}
/** From favouring units (-1) to favouring city improvements (1) in what its cities build. */
export declare abstract class BuildingScale extends LeaderScale {}
/** From a small standing army (-1) to a large one (1). */
export declare abstract class ArmyScale extends LeaderScale {}
/**
 * From untroubled by units in the field (-1) to weary of them (1), under a government whose people mind. The
 *  original's Militaristic leaders are the weary ones, so it follows militarism as it is; a rule that asks how much a
 *  leader tolerates reads it turned round.
 */
export declare abstract class WarWearinessScale extends LeaderScale {}
/** From keeping few Settlers to found cities (-1) to keeping many (1). A rule set may weigh Settlers by more than this. */
export declare abstract class SettlingScale extends LeaderScale {}
/** From settling only its own landmass (-1 and 0) to sending founders overseas early (1). */
export declare abstract class SeafaringScale extends LeaderScale {}
/** From doubting its own strength (-1) to trusting it (1), when it weighs up an attack or a parley. */
export declare abstract class BoldnessScale extends LeaderScale {}
/** From careless of pollution (-1) to keen to clean it up (1). */
export declare abstract class StewardshipScale extends LeaderScale {}
/** The split scales, in the order a setup lists them. */
export declare const splitScales: (typeof LeaderScale)[];
