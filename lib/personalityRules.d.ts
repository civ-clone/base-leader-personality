import Advance from '@civ-clone/core-science/Advance';
import { Game } from '@civ-clone/core-game';
import Player from '@civ-clone/core-player/Player';
import Rule from '@civ-clone/core-rule/Rule';
/** What a game's own rules say of what its players build and learn. */
export interface PersonalityTerms {
  /** How keen anybody is on an advance. */
  gradeOf: (AdvanceType: typeof Advance, player: Player) => number;
  /** And how much more a leader is who cares for nothing but learning: as much less for one who cares least for it. */
  learningGradeOf?: (AdvanceType: typeof Advance) => number;
  /** Whether a city builds `item` for what it learns. */
  isForScience: (item: object) => boolean;
  /** Whether `item` is a building, and not a wonder. */
  isImprovement: (item: object) => boolean;
  /** Whether `item` is a unit made to fight. */
  isMilitary: (item: object) => boolean;
  /** Every advance a player learns in the end: an era, say, only ends once all of its are known. */
  wantedAdvances: () => (typeof Advance)[];
}
/**
 * How each leader's place on every scale shows in what a computer player does, for a game whose leaders have `Trait`s and
 *  no lists of their own. Civilization III's and IV's, which neither says how its own computer players weigh these.
 *  A game registers these, each with an id that starts with `idPrefix`, and calls `registerPersonalities` besides.
 */
export declare const personalityRules: (
  idPrefix: string,
  {
    gradeOf,
    learningGradeOf,
    isForScience,
    isImprovement,
    isMilitary,
    wantedAdvances,
  }: PersonalityTerms,
  game: Pick<Game, 'extension' | 'traits'>
) => Rule[];
export default personalityRules;
