import {
  AggressionScale,
  DevelopmentScale,
  MilitarismScale,
} from '@civ-clone/core-civilization/LeaderScale';
import {
  Personality,
  PersonalityRegistry,
  personalities,
} from '../Personality';
import playerPlace, { ownPlace, roundedPlayerPlace } from '../lib/playerPlace';
import Civilization from '@civ-clone/core-civilization/Civilization';
import { Game } from '@civ-clone/core-game/Game';
import Leader from '@civ-clone/core-civilization/Leader';
import Player from '@civ-clone/core-player/Player';
import RuleRegistry from '@civ-clone/core-rule/RuleRegistry';
import Trait from '@civ-clone/core-civilization/Trait';
import TraitPlace from '@civ-clone/core-civilization/TraitPlace';
import TraitPlaceRegistry from '@civ-clone/core-civilization/TraitPlaceRegistry';
import TraitRegistry from '@civ-clone/core-civilization/TraitRegistry';
import defaultGame from '@civ-clone/core-game/defaultGame';
import { expect } from 'chai';
import { gameForLoad } from '@civ-clone/core-save-game/gameForLoad';
import { hydrate } from '@civ-clone/core-save-game/hydrate';
import { placeReader } from '../lib/byPlace';
import { registerClasses } from '@civ-clone/core-save-game/registerClasses';
import registerPersonalities from '../registerPersonalities';
import { save } from '@civ-clone/core-save-game/save';
import standsWith from '../lib/standsWith';

class Bold extends Trait {
  constructor(LeaderType: typeof Leader) {
    super(LeaderType, 0);
  }
}

class Meek extends Trait {
  constructor(LeaderType: typeof Leader) {
    super(LeaderType, 0);
  }
}

class Plain extends Trait {
  constructor(LeaderType: typeof Leader) {
    super(LeaderType, 0);
  }
}

// On no scale at all.
class Lucky extends Trait {
  constructor(LeaderType: typeof Leader) {
    super(LeaderType, 0);
  }
}

class BoldLeader extends Leader {}
class MeekLeader extends Leader {}

const traits = new TraitRegistry(),
  places = new TraitPlaceRegistry(),
  led = (LeaderType: typeof Leader): Player => {
    const player = new Player(new RuleRegistry()),
      civilization = new Civilization();

    player.setCivilization(civilization);
    civilization.setLeader(new LeaderType(traits));

    return player;
  };

traits.register(
  new Bold(BoldLeader),
  new Lucky(BoldLeader),
  new Meek(MeekLeader)
);
places.register(
  new TraitPlace(Bold, AggressionScale, 1),
  new TraitPlace(Plain, AggressionScale, 0),
  new TraitPlace(Meek, AggressionScale, -1)
);

describe('Personality', (): void => {
  it('should keep a place for each scale it is given, and none for the others', (): void => {
    const personality = new Personality(led(BoldLeader));

    personality.setPlace(AggressionScale, 0.4);
    personality.setPlace(MilitarismScale, -0);

    expect(personality.place(AggressionScale)).to.equal(0.4);
    expect(Object.is(personality.place(MilitarismScale), 0)).to.equal(true);
    expect(personality.place(DevelopmentScale)).to.equal(null);
    expect(personality.places()).to.eql({
      AggressionScale: 0.4,
      MilitarismScale: 0,
    });

    personality.clear(AggressionScale);

    expect(personality.place(AggressionScale)).to.equal(null);
  });

  it('should refuse a place beyond either end, or that is no number', (): void => {
    const personality = new Personality(led(BoldLeader));

    [-1.01, 1.01, NaN, Infinity, '0.5' as unknown as number].forEach((value) =>
      expect(() => personality.setPlace(AggressionScale, value)).to.throw(
        RangeError
      )
    );

    expect(personality.place(AggressionScale)).to.equal(null);
  });

  it('should read a place no save should hold as none', (): void => {
    const personality = new Personality(led(BoldLeader));

    Object.assign(personality, { _places: { AggressionScale: 5 } });

    expect(personality.place(AggressionScale)).to.equal(null);
  });
});

describe('PersonalityRegistry', (): void => {
  it('should make a personality only when one is asked for to set', (): void => {
    const registry = new PersonalityRegistry(),
      player = led(BoldLeader);

    expect(registry.getByPlayer(player)).to.equal(null);
    expect(registry.entries()).to.have.lengthOf(0);

    const personality = registry.forPlayer(player);

    expect(registry.forPlayer(player)).to.equal(personality);
    expect(registry.getByPlayer(player)).to.equal(personality);
    expect(registry.getByPlayer(led(BoldLeader))).to.equal(null);
    expect(registry.entries()).to.have.lengthOf(1);
  });
});

describe('a player’s own place', (): void => {
  it('should be read before their leader’s, scale by scale', (): void => {
    const registry = new PersonalityRegistry(),
      player = led(BoldLeader),
      other = led(BoldLeader);

    registry.forPlayer(player).setPlace(AggressionScale, -0.6);

    expect(ownPlace(player, AggressionScale, registry)).to.equal(-0.6);
    expect(ownPlace(other, AggressionScale, registry)).to.equal(null);
    expect(
      playerPlace(traits, player, AggressionScale, places, registry)
    ).to.equal(-0.6);
    expect(
      roundedPlayerPlace(traits, player, AggressionScale, places, registry)
    ).to.equal(-1);
    expect(
      playerPlace(traits, other, AggressionScale, places, registry)
    ).to.equal(1);
    expect(
      placeReader(traits, places, registry)(player, AggressionScale)
    ).to.equal(-0.6);

    registry.forPlayer(player).clear(AggressionScale);

    expect(
      playerPlace(traits, player, AggressionScale, places, registry)
    ).to.equal(1);
  });

  it('should be 0 when it is set to 0, whatever their leader', (): void => {
    const registry = new PersonalityRegistry(),
      player = led(BoldLeader);

    registry.forPlayer(player).setPlace(AggressionScale, 0);

    expect(
      playerPlace(traits, player, AggressionScale, places, registry)
    ).to.equal(0);
  });

  it('should be the shared game’s unless another’s is given, and reading should make none', (): void => {
    const player = led(BoldLeader);

    expect(playerPlace(traits, player, AggressionScale, places)).to.equal(1);
    expect(defaultGame.extension(personalities).entries()).to.have.lengthOf(0);

    defaultGame
      .extension(personalities)
      .forPlayer(player)
      .setPlace(AggressionScale, 0.2);

    try {
      expect(playerPlace(traits, player, AggressionScale, places)).to.equal(
        0.2
      );
      expect(
        playerPlace(
          traits,
          player,
          AggressionScale,
          places,
          new PersonalityRegistry()
        )
      ).to.equal(1);
    } finally {
      defaultGame
        .extension(personalities)
        .unregister(...defaultGame.extension(personalities).entries());
    }
  });
});

describe('standsWith', (): void => {
  const stands = (
    TraitType: typeof Trait,
    player: Player,
    registry: PersonalityRegistry
  ): boolean =>
    standsWith<[Player]>(traits, TraitType, places, registry).validate(player);

  it('should go by the leader’s traits for a player with no place of their own', (): void => {
    const registry = new PersonalityRegistry();

    expect(stands(Bold, led(BoldLeader), registry)).to.equal(true);
    expect(stands(Meek, led(BoldLeader), registry)).to.equal(false);
    expect(stands(Plain, led(BoldLeader), registry)).to.equal(false);
    expect(stands(Bold, new Player(new RuleRegistry()), registry)).to.equal(
      false
    );
    // Nothing puts a leader with no trait on the scale at 0 with `Plain`: only a place of their own does.
    expect(stands(Plain, new Player(new RuleRegistry()), registry)).to.equal(
      false
    );
  });

  it('should go by a player’s own place, to the nearest whole step', (): void => {
    (
      [
        [-1, Meek],
        [-0.5, Meek],
        [-0.49, Plain],
        [0, Plain],
        [0.49, Plain],
        [0.5, Bold],
        [1, Bold],
      ] as [number, typeof Trait][]
    ).forEach(([value, Expected]) => {
      const registry = new PersonalityRegistry(),
        player = led(BoldLeader);

      registry.forPlayer(player).setPlace(AggressionScale, value);

      [Bold, Plain, Meek].forEach((TraitType) =>
        expect(stands(TraitType, player, registry), `${value}`).to.equal(
          TraitType === Expected
        )
      );
    });
  });

  it('should go by the leader for a trait on no scale, and for a scale the player has no place on', (): void => {
    const registry = new PersonalityRegistry(),
      player = led(BoldLeader);

    registry.forPlayer(player).setPlace(AggressionScale, -1);
    registry.forPlayer(player).setPlace(MilitarismScale, 1);

    expect(stands(Lucky, player, registry)).to.equal(true);
    expect(stands(Lucky, led(MeekLeader), registry)).to.equal(false);

    registry.forPlayer(player).clear(AggressionScale);

    expect(stands(Bold, player, registry)).to.equal(true);
  });
});

describe('saving', (): void => {
  const PLUGINS = { '@civ-clone/base-leader-personality': 'test' },
    gameWith = (): Game => {
      const game = new Game();

      game.engine.registerPlugins(PLUGINS);
      registerClasses(game);
      registerPersonalities(game);
      registerPersonalities(game);

      return game;
    };

  it('should write nothing for a game whose players all follow their leaders', (): void => {
    const game = gameWith(),
      player = new Player(game.rules);

    game.players.register(player);

    expect(
      playerPlace(
        traits,
        player,
        AggressionScale,
        places,
        game.extension(personalities)
      )
    ).to.equal(0);
    expect(
      save(game, { name: 'test', createdAt: 0 }).registries
    ).to.not.have.property('base-leader-personality:personalities');
  });

  it('should keep a player’s own places through a save', (): void => {
    const game = gameWith(),
      player = new Player(game.rules);

    // The player is in no registry here: it is saved because the personality refers to it.
    game
      .extension(personalities)
      .forPlayer(player)
      .setPlace(AggressionScale, 0.4);
    game
      .extension(personalities)
      .forPlayer(player)
      .setPlace(MilitarismScale, -1);

    const file = JSON.parse(
        JSON.stringify(save(game, { name: 'test', createdAt: 0 }))
      ),
      loaded = gameForLoad(game);

    hydrate(file, loaded);

    const registry = loaded.extension(personalities),
      restored = registry.entries()[0].player();

    expect(registry).to.not.equal(game.extension(personalities));
    expect(registry.entries()).to.have.lengthOf(1);
    expect(restored).to.not.equal(player);
    expect(registry.getByPlayer(restored)).to.be.instanceOf(Personality);
    expect(registry.getByPlayer(restored)!.places()).to.eql({
      AggressionScale: 0.4,
      MilitarismScale: -1,
    });
    expect(
      playerPlace(traits, restored, AggressionScale, places, registry)
    ).to.equal(0.4);
    expect(
      playerPlace(traits, restored, DevelopmentScale, places, registry)
    ).to.equal(0);
  });
});
