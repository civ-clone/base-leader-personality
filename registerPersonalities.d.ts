import type { Game } from '@civ-clone/core-game/Game';
/**
 * Lets `game` save and load its players' own personalities: a set of rules whose leaders have them calls it as it
 *  registers, however many times. Importing this package registers nothing.
 */
export declare const registerPersonalities: (
  game: Pick<Game, 'classes'>
) => void;
export default registerPersonalities;
