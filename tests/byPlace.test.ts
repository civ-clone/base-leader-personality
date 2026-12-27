import between, { placeReader } from '../lib/byPlace';
import { AggressionScale } from '@civ-clone/core-civilization/LeaderScale';
import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Player from '@civ-clone/core-player/Player';
import RuleRegistry from '@civ-clone/core-rule/RuleRegistry';
import Trait from '@civ-clone/core-civilization/Trait';
import TraitPlace from '@civ-clone/core-civilization/TraitPlace';
import TraitPlaceRegistry from '@civ-clone/core-civilization/TraitPlaceRegistry';
import TraitRegistry from '@civ-clone/core-civilization/TraitRegistry';
import { expect } from 'chai';

describe('between', (): void => {
  it('should give exactly the values it was given at -1, 0 and 1', (): void => {
    // 1 - 2/3 and 1 + 2/3 are not 1/3 and 5/3 to the last bit: these must be.
    expect(between(-1, 1 / 3, 1, 5 / 3)).to.equal(1 / 3);
    expect(between(0, 1 / 3, 1, 5 / 3)).to.equal(1);
    expect(between(1, 1 / 3, 1, 5 / 3)).to.equal(5 / 3);
    expect(between(-0, 0.9, 1, 1.25)).to.equal(1);
  });

  it('should run in a straight line from each end to the middle', (): void => {
    expect(between(-0.5, 0.9, 1, 1.25)).to.be.closeTo(0.95, 1e-12);
    expect(between(0.5, 0.9, 1, 1.25)).to.be.closeTo(1.125, 1e-12);
    expect(between(0.4, 0, 0, 0.5)).to.be.closeTo(0.2, 1e-12);
    expect(between(-0.4, 0, 0, 0.5)).to.equal(0);
  });

  it('should count a place beyond either end as that end', (): void => {
    expect(between(-3, 2, 4, 8)).to.equal(2);
    expect(between(3, 2, 4, 8)).to.equal(8);
  });
});

describe('placeReader', (): void => {
  class Bold extends Trait {
    constructor(LeaderType: typeof Leader) {
      super(LeaderType, 0);
    }
  }

  class BoldLeader extends Leader {}

  it('should read where a player’s leader stands from the registries it was made for', (): void => {
    const traits = new TraitRegistry(),
      places = new TraitPlaceRegistry(),
      player = new Player(new RuleRegistry()),
      civilization = new Civilization();

    traits.register(new Bold(BoldLeader));
    places.register(new TraitPlace(Bold, AggressionScale, 0.4));
    player.setCivilization(civilization);
    civilization.setLeader(new BoldLeader(traits));

    expect(placeReader(traits, places)(player, AggressionScale)).to.equal(0.4);
    expect(
      placeReader(traits, places)(
        new Player(new RuleRegistry()),
        AggressionScale
      )
    ).to.equal(0);
  });
});
