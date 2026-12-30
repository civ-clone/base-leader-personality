import Player from '@civ-clone/core-player/Player';
import Rule from '@civ-clone/core-rule/Rule';

// How well the player's leader looks after its land: the workers it keeps improving it are multiplied by this. The
//  matches are multiplied together (`product`); 1 is no preference.
export class LandCare extends Rule<[Player], number> {}

export default LandCare;
