import Player from '@civ-clone/core-player/Player';
import Rule from '@civ-clone/core-rule/Rule';

// How much the player's leader feels having soldiers in the field: it sends out no more attackers at once than its
//  cities divided by this, though always one. The matches are added together (`sum`), and 0 is no limit.
export class WarStrain extends Rule<[Player], number> {}

export default WarStrain;
