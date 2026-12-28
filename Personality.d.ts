import { DataObject } from '@civ-clone/core-data-object/DataObject';
import { EntityRegistry } from '@civ-clone/core-registry/EntityRegistry';
import LeaderScale from '@civ-clone/core-civilization/LeaderScale';
import Player from '@civ-clone/core-player/Player';
/**
 * Where one player stands on the leader scales, when that isn't where their leader's traits put them: a leader built
 *  for one game, or an adviser playing somebody else's seat. A scale it doesn't name is still read from the leader.
 *
 * Places are kept by the scale's class name, which is what a save carries, so a scale's class needs a name no other
 *  scale has.
 */
export declare class Personality extends DataObject {
  private _places;
  private _player;
  constructor(player: Player);
  /** Stops naming `ScaleType`, so that the player's leader says where they stand on it again. */
  clear(ScaleType: typeof LeaderScale): void;
  /** The player's own place on `ScaleType`, or `null` where their leader's traits say. */
  place(ScaleType: typeof LeaderScale): number | null;
  /** Every place named, by the scale's class name. */
  places(): Record<string, number>;
  player(): Player;
  /** Puts the player at `value` on `ScaleType`: from -1 to 1, as a trait's place is. */
  setPlace(ScaleType: typeof LeaderScale, value: number): void;
}
export declare class PersonalityRegistry extends EntityRegistry<Personality> {
  private _byPlayer;
  constructor();
  /** The player's own personality, if they have one: reading never makes one. */
  getByPlayer(player: Player): Personality | null;
  /** The player's own personality, made the first time it's asked for: only to set a place in, as one made is saved. */
  forPlayer(player: Player): Personality;
}
/** The players' own personalities, saved with the game. A game whose players all follow their leaders holds none. */
export declare const personalities: import('@civ-clone/core-game/Extension').Extension<PersonalityRegistry>;
export default Personality;
