import {
  AggressionScale,
  DevelopmentScale,
  LeaderScale,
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
  splitScales,
} from '../Scales';
import { Personality, PersonalityRegistry } from '../Personality';
import { ScaleDefault, ScaleDefaultRegistry } from '../ScaleDefault';
import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Player from '@civ-clone/core-player/Player';
import RuleRegistry from '@civ-clone/core-rule/RuleRegistry';
import Trait from '@civ-clone/core-civilization/Trait';
import TraitPlace from '@civ-clone/core-civilization/TraitPlace';
import TraitPlaceRegistry from '@civ-clone/core-civilization/TraitPlaceRegistry';
import TraitRegistry from '@civ-clone/core-civilization/TraitRegistry';
import { expect } from 'chai';
import knownScales from '../lib/knownScales';
import playerPlace from '../lib/playerPlace';

class Warlike extends Trait {
  constructor(LeaderType: typeof Leader) {
    super(LeaderType, 0);
  }
}

class Grasping extends Warlike {}
class Hostile extends Warlike {}
class Studious extends Warlike {}

class Khan extends Leader {}
class Scholar extends Leader {}
class Nobody extends Leader {}

describe('the split scales', (): void => {
  const traits = new TraitRegistry(),
    places = new TraitPlaceRegistry(),
    seated = (LeaderType: typeof Leader): Player => {
      const player = new Player(new RuleRegistry()),
        civilization = new Civilization();

      player.setCivilization(civilization);
      civilization.setLeader(new LeaderType(traits));

      return player;
    },
    at = (
      player: Player,
      ScaleType: typeof LeaderScale,
      personalityRegistry = new PersonalityRegistry(),
      scaleDefaultRegistry?: ScaleDefaultRegistry
    ): number =>
      playerPlace(
        traits,
        player,
        ScaleType,
        places,
        personalityRegistry,
        scaleDefaultRegistry
      );

  traits.register(
    new Warlike(Khan),
    new Grasping(Khan),
    new Hostile(Khan),
    new Warlike(Scholar),
    new Studious(Scholar)
  );
  places.register(
    new TraitPlace(Warlike, MilitarismScale, 1),
    new TraitPlace(Grasping, DevelopmentScale, 1),
    new TraitPlace(Hostile, AggressionScale, 1),
    new TraitPlace(Studious, LearningScale, 0.5)
  );

  it('should have each follow one of the original three until it is set apart', (): void => {
    const khan = seated(Khan);

    expect(splitScales.map((ScaleType) => at(khan, ScaleType))).to.deep.equal([
      -1, -1, 1, -1, 1, 1, 1, -1,
    ]);
    expect([
      LearningScale,
      BuildingScale,
      ArmyScale,
      WarWearinessScale,
      SettlingScale,
      SeafaringScale,
      BoldnessScale,
      StewardshipScale,
    ]).to.deep.equal(splitScales);
  });

  it('should stand in the middle at 0, never -0, for a leader with no traits', (): void => {
    const nobody = seated(Nobody);

    splitScales.forEach((ScaleType) =>
      expect(Object.is(at(nobody, ScaleType), 0)).to.equal(true)
    );
  });

  it("should follow the player's own place on the scale it follows", (): void => {
    const khan = seated(Khan),
      personalityRegistry = new PersonalityRegistry();

    personalityRegistry.forPlayer(khan).setPlace(MilitarismScale, -0.5);

    expect(at(khan, LearningScale, personalityRegistry)).to.equal(0.5);
    expect(at(khan, ArmyScale, personalityRegistry)).to.equal(-0.5);
    // Development and aggression are still the leader's.
    expect(at(khan, SettlingScale, personalityRegistry)).to.equal(1);
    expect(at(khan, StewardshipScale, personalityRegistry)).to.equal(-0.25);
  });

  it("should take the player's own place on the scale itself first", (): void => {
    const khan = seated(Khan),
      personalityRegistry = new PersonalityRegistry();

    personalityRegistry.forPlayer(khan).setPlace(MilitarismScale, -1);
    personalityRegistry.forPlayer(khan).setPlace(LearningScale, -0.25);

    expect(at(khan, LearningScale, personalityRegistry)).to.equal(-0.25);
    expect(at(khan, BuildingScale, personalityRegistry)).to.equal(1);
    expect(at(khan, MilitarismScale, personalityRegistry)).to.equal(-1);
  });

  it("should take a place one of the leader's traits has on the scale over what it follows", (): void => {
    const scholar = seated(Scholar);

    expect(at(scholar, LearningScale)).to.equal(0.5);
    expect(at(scholar, BuildingScale)).to.equal(-1);
  });

  it('should end at the leader for two scales that follow each other', (): void => {
    const circular = new ScaleDefaultRegistry();

    circular.register(
      new ScaleDefault(LearningScale, (place) => place(BuildingScale)),
      new ScaleDefault(BuildingScale, (place) => place(LearningScale))
    );

    expect(
      at(seated(Khan), BuildingScale, new PersonalityRegistry(), circular)
    ).to.equal(0);
  });

  it('should keep a default within -1 to 1, and use the last registered', (): void => {
    const registry = new ScaleDefaultRegistry();

    registry.register(
      new ScaleDefault(ArmyScale, () => 0),
      new ScaleDefault(ArmyScale, (place) => place(MilitarismScale) * 3)
    );

    expect(
      at(seated(Khan), ArmyScale, new PersonalityRegistry(), registry)
    ).to.equal(1);
    expect(registry.scales()).to.deep.equal([ArmyScale]);
    expect(registry.defaultOf(LearningScale)).to.equal(null);
  });

  it('should list every scale there is to stand on, once', (): void => {
    expect(knownScales(places)).to.deep.equal([
      MilitarismScale,
      DevelopmentScale,
      AggressionScale,
      LearningScale,
      BuildingScale,
      ArmyScale,
      WarWearinessScale,
      SettlingScale,
      SeafaringScale,
      BoldnessScale,
      StewardshipScale,
    ]);
  });

  it('should save a place on a split scale by its name', (): void => {
    const personality = new Personality(seated(Khan));

    personality.setPlace(BoldnessScale, 0.75);

    expect(personality.places()).to.deep.equal({ BoldnessScale: 0.75 });
  });
});
