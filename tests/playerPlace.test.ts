import playerPlace, { roundedPlayerPlace } from '../lib/playerPlace';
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

class Bold extends Trait {
  constructor(LeaderType: typeof Leader) {
    super(LeaderType, 0);
  }
}

class BoldLeader extends Leader {}

const traits = new TraitRegistry(),
  placed = (value: number): TraitPlaceRegistry => {
    const places = new TraitPlaceRegistry();

    places.register(new TraitPlace(Bold, AggressionScale, value));

    return places;
  },
  bold = (): Player => {
    const player = new Player(new RuleRegistry()),
      civilization = new Civilization();

    player.setCivilization(civilization);
    civilization.setLeader(new BoldLeader(traits));

    return player;
  };

traits.register(new Bold(BoldLeader));

describe('playerPlace', (): void => {
  it('should be where the player’s leader stands, from the registry it is given', (): void => {
    expect(playerPlace(traits, bold(), AggressionScale, placed(0.6))).to.equal(
      0.6
    );
    expect(
      playerPlace(new TraitRegistry(), bold(), AggressionScale, placed(0.6))
    ).to.equal(0);
  });

  it('should be 0 for a player with no civilization, and one with no leader', (): void => {
    const leaderless = new Player(new RuleRegistry());

    leaderless.setCivilization(new Civilization());

    [new Player(new RuleRegistry()), leaderless].forEach((player) =>
      expect(playerPlace(traits, player, AggressionScale, placed(1))).to.equal(
        0
      )
    );
  });

  it('should round to the nearest whole step, and never to -0', (): void => {
    (
      [
        [1, 1],
        [0.6, 1],
        [0.5, 1],
        [0.4, 0],
        [-0.4, 0],
        [-0.5, -1],
        [-0.6, -1],
        [-1, -1],
      ] as [number, number][]
    ).forEach(([value, expected]) =>
      expect(
        Object.is(
          roundedPlayerPlace(traits, bold(), AggressionScale, placed(value)),
          expected
        ),
        `${value}`
      ).to.equal(true)
    );
  });
});
