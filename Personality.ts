import { DataObject, typeNameOf } from '@civ-clone/core-data-object/DataObject';
import { EntityRegistry } from '@civ-clone/core-registry/EntityRegistry';
import LeaderScale from '@civ-clone/core-civilization/LeaderScale';
import Player from '@civ-clone/core-player/Player';
import { defineExtension } from '@civ-clone/core-game/Extension';

const isPlace = (value: unknown): value is number =>
  typeof value === 'number' && value >= -1 && value <= 1;

/**
 * Where one player stands on the leader scales, when that isn't where their leader's traits put them: a leader built
 *  for one game, or an adviser playing somebody else's seat. A scale it doesn't name is still read from the leader.
 *
 * Places are kept by the scale's class name, which is what a save carries, so a scale's class needs a name no other
 *  scale has.
 */
export class Personality extends DataObject {
  private _places: Record<string, number> = {};
  private _player: Player;

  constructor(player: Player) {
    super();

    this._player = player;

    this.addKey('places', 'player');
  }

  /** Stops naming `ScaleType`, so that the player's leader says where they stand on it again. */
  clear(ScaleType: typeof LeaderScale): void {
    delete this._places[typeNameOf(ScaleType)];
  }

  /** The player's own place on `ScaleType`, or `null` where their leader's traits say. */
  place(ScaleType: typeof LeaderScale): number | null {
    const place = this._places[typeNameOf(ScaleType)];

    // Checked on the way out as on the way in: a loaded save's places come straight from the file.
    return isPlace(place) ? place : null;
  }

  /** Every place named, by the scale's class name. */
  places(): Record<string, number> {
    return { ...this._places };
  }

  player(): Player {
    return this._player;
  }

  /** Puts the player at `value` on `ScaleType`: from -1 to 1, as a trait's place is. */
  setPlace(ScaleType: typeof LeaderScale, value: number): void {
    if (!isPlace(value)) {
      throw new RangeError(
        `A place on ${typeNameOf(
          ScaleType
        )} must be from -1 to 1, not ${value}.`
      );
    }

    // `+ 0` as -0 is no place of its own.
    this._places[typeNameOf(ScaleType)] = value + 0;
  }
}

export class PersonalityRegistry extends EntityRegistry<Personality> {
  private _byPlayer = this.index(
    (personality: Personality): Player => personality.player()
  );

  constructor() {
    super(Personality);
  }

  /** The player's own personality, if they have one: reading never makes one. */
  getByPlayer(player: Player): Personality | null {
    return this._byPlayer.get(player)[0] ?? null;
  }

  /** The player's own personality, made the first time it's asked for: only to set a place in, as one made is saved. */
  forPlayer(player: Player): Personality {
    const existing = this.getByPlayer(player);

    if (existing !== null) {
      return existing;
    }

    const personality = new Personality(player);

    this.register(personality);

    return personality;
  }
}

/** The players' own personalities, saved with the game. A game whose players all follow their leaders holds none. */
export const personalities = defineExtension(
  'base-leader-personality:personalities',
  {
    create: () => new PersonalityRegistry(),
    disposition: 'state',
  }
);

export default Personality;
