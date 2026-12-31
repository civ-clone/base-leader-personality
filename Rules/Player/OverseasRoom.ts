import Player from '@civ-clone/core-player/Player';
import Rule from '@civ-clone/core-rule/Rule';

// How many more sites for cities than usual the player's leader's home may still have when the founders that go overseas
//  early (`OverseasSettlers`) set off. The matches are added together (`sum`); 0 or less is no sooner than anyone else's.
export class OverseasRoom extends Rule<[Player], number> {}

export default OverseasRoom;
