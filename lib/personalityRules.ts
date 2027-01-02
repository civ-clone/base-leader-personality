import {
  AggressionScale,
  MilitarismScale,
} from '@civ-clone/core-civilization/LeaderScale';
import {
  ArmyScale,
  BoldnessScale,
  BuildingScale,
  LearningScale,
  SeafaringScale,
  SettlingScale,
  StewardshipScale,
  WarWearinessScale,
} from '../Scales';
import between, { placeReader } from './byPlace';
import Advance from '@civ-clone/core-science/Advance';
import AdvanceGrade from '../Rules/Player/AdvanceGrade';
import ArmySize from '../Rules/Player/ArmySize';
import AttackConfidence from '../Rules/Player/AttackConfidence';
import BuildWeight from '../Rules/Player/BuildWeight';
import Effect from '@civ-clone/core-rule/Effect';
import Expansion from '../Rules/Player/Expansion';
import { Game } from '@civ-clone/core-game';
import HomeGuard from '../Rules/Player/HomeGuard';
import LandCare from '../Rules/Player/LandCare';
import MarchCaution from '../Rules/Player/MarchCaution';
import MilitaryUnhappinessTolerance from '../Rules/Player/MilitaryUnhappinessTolerance';
import OverseasReach from '../Rules/Player/OverseasReach';
import OverseasSettlers from '../Rules/Player/OverseasSettlers';
import Player from '@civ-clone/core-player/Player';
import PollutionConcern from '../Rules/Player/PollutionConcern';
import Rule from '@civ-clone/core-rule/Rule';
import ScienceBias from '../Rules/Player/ScienceBias';
import SeaAmbition from '../Rules/Player/SeaAmbition';
import WantedAdvances from '../Rules/Player/WantedAdvances';
import WarStrain from '../Rules/Player/WarStrain';
import { ownPlace } from './playerPlace';
import { personalities } from '../Personality';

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
export const personalityRules = (
  idPrefix: string,
  {
    gradeOf,
    learningGradeOf = (): number => 0,
    isForScience,
    isImprovement,
    isMilitary,
    wantedAdvances,
  }: PersonalityTerms,
  game: Pick<Game, 'extension' | 'traits'>
): Rule[] => {
  const own = game.extension(personalities),
    place = placeReader(game.traits, undefined, own),
    id = (name: string): string => `${idPrefix}:player/personality/${name}`,
    // These two run the other way from what their rules ask; `0 -` so that the middle is 0, not −0.
    ideology = (player: Player): number => 0 - place(player, MilitarismScale),
    peaceable = (player: Player): number => 0 - place(player, ArmyScale),
    tolerance = (player: Player): number =>
      0 - place(player, WarWearinessScale),
    mood = (player: Player): number => place(player, AggressionScale),
    boldness = (player: Player): number => place(player, BoldnessScale),
    building = (player: Player): number => place(player, BuildingScale),
    learning = (player: Player): number => place(player, LearningScale),
    seafaring = (player: Player): number => place(player, SeafaringScale),
    settling = (player: Player): number => place(player, SettlingScale),
    // Pollution goes by two scales at once, which one place can't stand for exactly: a player's own, or `null`.
    stewardship = (player: Player): number | null =>
      ownPlace(player, StewardshipScale, own);

  return [
    new ScienceBias(
      id('science-bias'),
      new Effect((player: Player): number => learning(player))
    ),
    new MilitaryUnhappinessTolerance(
      id('military-unhappiness-tolerance'),
      new Effect((player: Player): number => tolerance(player))
    ),
    new WantedAdvances(id('wanted-advances'), new Effect(wantedAdvances)),

    new Expansion(
      id('expansion/settling'),
      new Effect((player: Player): number =>
        between(settling(player), 1 / 3, 1, 5 / 3)
      )
    ),
    new Expansion(
      id('expansion/ideology'),
      new Effect((player: Player): number => 6 / (6 - ideology(player)))
    ),

    new BuildWeight(
      id('build-weight/building'),
      new Effect((player: Player, item: object): number =>
        isImprovement(item)
          ? (building(player) + 3) / 3
          : isMilitary(item)
          ? (3 - building(player)) / 3
          : 1
      )
    ),
    // Learning also shows in what cities build first: what makes science counts for twice as much to a scholarly leader,
    //  and half as much to one who cares little for it.
    new BuildWeight(
      id('build-weight/learning'),
      new Effect((player: Player, item: object): number =>
        isForScience(item) ? between(learning(player), 0.5, 1, 2) : 1
      )
    ),

    new AdvanceGrade(
      id('advance-grade'),
      new Effect((player: Player, AdvanceType: typeof Advance): number =>
        gradeOf(AdvanceType, player)
      )
    ),
    new AdvanceGrade(
      id('advance-grade/learning'),
      new Effect(
        (player: Player, AdvanceType: typeof Advance): number =>
          learning(player) * learningGradeOf(AdvanceType)
      )
    ),

    // War weariness: a leader placed above the middle of its scale has fewer attackers out at once, at its end one for
    //  each eight cities. Only one given a place of its own: by default it follows Militarism, and Militaristic leaders
    //  mind no more than which government suits them.
    new WarStrain(
      id('war-strain'),
      new Effect((player: Player): number =>
        between(ownPlace(player, WarWearinessScale, own) ?? 0, 0, 0, 8)
      )
    ),

    // A leader who looks after the land keeps twice the workers improving it, and a careless one half as many.
    new LandCare(
      id('land-care'),
      new Effect((player: Player): number =>
        between(place(player, StewardshipScale), 0.5, 1, 2)
      )
    ),

    new AttackConfidence(
      id('attack-confidence'),
      new Effect((player: Player): number =>
        between(boldness(player), 0.9, 1, 1.25)
      )
    ),
    // A cautious leader marches only on the cities of a player it's a match for, and the rest on whoever is nearest.
    new MarchCaution(
      id('march-caution'),
      new Effect((player: Player): number => between(boldness(player), 1, 0, 0))
    ),
    // It also keeps half as many defenders again in its cities, and a bold one half as many, with the rest free to fight.
    new HomeGuard(
      id('home-guard'),
      new Effect((player: Player): number =>
        between(boldness(player), 1.5, 1, 0.5)
      )
    ),
    new ArmySize(
      id('army-size'),
      new Effect((player: Player, rival: Player | null): number =>
        rival === null
          ? between(peaceable(player), 1, 1, 0.5)
          : between(peaceable(player), 2, 1, 1)
      )
    ),

    new OverseasSettlers(
      id('overseas-settlers'),
      new Effect((player: Player): number =>
        between(seafaring(player), 0, 0, 0.5)
      )
    ),
    // Once home is full, a leader who stays ashore settles overseas from only a quarter of its cities; everyone else's
    //  go from them all.
    new OverseasReach(
      id('overseas-reach'),
      new Effect((player: Player): number =>
        between(seafaring(player), 0.25, 1, 1)
      )
    ),
    new SeaAmbition(
      id('sea-ambition'),
      new Effect((player: Player): number =>
        between(seafaring(player), 0.5, 1, 1.5)
      )
    ),

    new PollutionConcern(
      id('pollution-concern/stewardship'),
      new Effect((player: Player): number => {
        const placed = stewardship(player);

        return placed === null
          ? between(ideology(player), 0.75, 1, 1.5)
          : between(placed, 0.5625, 1, 1.875);
      })
    ),
    new PollutionConcern(
      id('pollution-concern/mood'),
      new Effect((player: Player): number =>
        stewardship(player) === null ? between(mood(player), 1.25, 1, 0.75) : 1
      )
    ),
  ];
};

export default personalityRules;
