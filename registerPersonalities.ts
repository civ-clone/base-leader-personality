import type { Game } from '@civ-clone/core-game/Game';
import Personality from './Personality';

/**
 * Lets `game` save and load its players' own personalities: a set of rules whose leaders have them calls it as it
 *  registers, however many times. Importing this package registers nothing.
 */
export const registerPersonalities = (game: Pick<Game, 'classes'>): void =>
  game.classes.register(Personality);

export default registerPersonalities;
