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
import {
  AggressionScale,
  MilitarismScale,
} from '@civ-clone/core-civilization/LeaderScale';
import { Personality, personalities } from '../Personality';
import Advance from '@civ-clone/core-science/Advance';
import AdvanceGrade from '../Rules/Player/AdvanceGrade';
import ArmySize from '../Rules/Player/ArmySize';
import AttackConfidence from '../Rules/Player/AttackConfidence';
import LandCare from '../Rules/Player/LandCare';
import MarchCaution from '../Rules/Player/MarchCaution';
import MilitaryUnhappinessTolerance from '../Rules/Player/MilitaryUnhappinessTolerance';
import OverseasReach from '../Rules/Player/OverseasReach';
import OverseasSettlers from '../Rules/Player/OverseasSettlers';
import ScienceBias from '../Rules/Player/ScienceBias';
import SeaAmbition from '../Rules/Player/SeaAmbition';
import BuildWeight from '../Rules/Player/BuildWeight';
import Civilization from '@civ-clone/core-civilization/Civilization';
import Expansion from '../Rules/Player/Expansion';
import { Game } from '@civ-clone/core-game/Game';
import HomeGuard from '../Rules/Player/HomeGuard';
import Leader from '@civ-clone/core-civilization/Leader';
import Player from '@civ-clone/core-player/Player';
import PollutionConcern from '../Rules/Player/PollutionConcern';
import WantedAdvances from '../Rules/Player/WantedAdvances';
import WarStrain from '../Rules/Player/WarStrain';
import { expect } from 'chai';
import personalityRules from '../lib/personalityRules';
import registerPersonalities from '../registerPersonalities';

class Writing extends Advance {}
class Library {}
class Market {}
class Legion {}
class Pyramids {}

// A game with a player whose own places on the scales are `places`, and the product of what the rules of `Type` say.
const setUp = (places: [object, number][] = []) => {
  const game = new Game(),
    player = new Player(game.rules),
    civilization = new Civilization();

  player.setCivilization(civilization);
  civilization.setLeader(new (class extends Leader {})());
  game.players.register(player);
  registerPersonalities(game);

  const personality = new Personality(player);

  places.forEach(([scale, place]) => personality.setPlace(scale as any, place));
  game.extension(personalities).register(personality);
  game.rules.register(
    ...personalityRules(
      'test',
      {
        gradeOf: () => 5,
        learningGradeOf: () => 2,
        isForScience: (item) => item === Library,
        isImprovement: (item) => item === Library || item === Market,
        isMilitary: (item) => item === Legion,
        wantedAdvances: () => [Writing],
      },
      game
    )
  );

  const asked = (Type: any, ...args: unknown[]): number[] =>
    (game.rules as any).process(Type, player, ...args);

  return {
    asked,
    product: (Type: any, ...args: unknown[]): number =>
      asked(Type, ...args).reduce((total, value) => total * value, 1),
    sum: (Type: any, ...args: unknown[]): number =>
      asked(Type, ...args).reduce((total, value) => total + value, 0),
    game,
  };
};

describe('personalityRules', (): void => {
  it('should leave everything as it is for a leader in the middle of every scale', (): void => {
    const { asked, game, product, sum } = setUp();

    [Expansion, HomeGuard, PollutionConcern].forEach((Type) =>
      expect(product(Type)).to.equal(1)
    );
    [Library, Market, Legion, Pyramids].forEach((item) =>
      expect(product(BuildWeight, item)).to.equal(1)
    );
    expect(product(ArmySize, null)).to.equal(1);
    expect(sum(WarStrain)).to.equal(0);
    expect(sum(AdvanceGrade, Writing)).to.equal(5);
    expect(asked(WantedAdvances)).to.eql([[Writing]]);
    expect(
      game.rules.entries().every((rule) => rule.id()?.startsWith('test:'))
    ).to.equal(true);
  });

  it('should weigh what a city builds by what it is, and not a wonder', (): void => {
    const { product } = setUp([
      [BuildingScale, 1],
      [LearningScale, 1],
    ]);

    expect(product(BuildWeight, Library)).to.be.closeTo((4 / 3) * 2, 1e-9);
    expect(product(BuildWeight, Market)).to.be.closeTo(4 / 3, 1e-9);
    expect(product(BuildWeight, Legion)).to.be.closeTo(2 / 3, 1e-9);
    expect(product(BuildWeight, Pyramids)).to.equal(1);
  });

  it('should have a scholar keener on what brings learning', (): void => {
    expect(setUp([[LearningScale, 1]]).sum(AdvanceGrade, Writing)).to.equal(7);
    expect(setUp([[LearningScale, -1]]).sum(AdvanceGrade, Writing)).to.equal(3);
  });

  it('should settle more for an expansionist', (): void => {
    expect(setUp([[SettlingScale, 1]]).product(Expansion)).to.be.closeTo(
      5 / 3,
      1e-9
    );
    expect(setUp([[MilitarismScale, 1]]).product(Expansion)).to.be.closeTo(
      6 / 7,
      1e-9
    );
  });

  it('should tell how each leader fights', (): void => {
    expect(setUp([[BoldnessScale, -1]]).product(HomeGuard)).to.equal(1.5);
    expect(setUp([[ArmyScale, -1]]).product(ArmySize, null)).to.equal(0.5);
    expect(
      setUp([[ArmyScale, 1]]).product(ArmySize, new Player(new Game().rules))
    ).to.equal(2);
    expect(setUp([[WarWearinessScale, 1]]).sum(WarStrain)).to.equal(8);
  });

  it('should give what each rule has at the ends and the middle of its scale', (): void => {
    const table: [any, object, [number, number, number]][] = [
      [ScienceBias, LearningScale, [-1, 0, 1]],
      [MilitaryUnhappinessTolerance, WarWearinessScale, [1, 0, -1]],
      [LandCare, StewardshipScale, [0.5, 1, 2]],
      [AttackConfidence, BoldnessScale, [0.9, 1, 1.25]],
      [MarchCaution, BoldnessScale, [1, 0, 0]],
      [OverseasSettlers, SeafaringScale, [0, 0, 0.5]],
      [OverseasReach, SeafaringScale, [0.25, 1, 1]],
      [SeaAmbition, SeafaringScale, [0.5, 1, 1.5]],
    ];

    table.forEach(([Type, scale, values]) =>
      expect(
        [-1, 0, 1].map((place) => setUp([[scale, place]]).sum(Type)),
        Type.name
      ).to.eql(values)
    );
  });

  it('should go by stewardship alone for pollution, where a leader has a place on it', (): void => {
    expect(setUp([[AggressionScale, 1]]).product(PollutionConcern)).to.equal(
      0.75
    );
    expect(
      setUp([
        [AggressionScale, 1],
        [StewardshipScale, 1],
      ]).product(PollutionConcern)
    ).to.equal(1.875);
  });
});
