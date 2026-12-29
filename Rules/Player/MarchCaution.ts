import Player from '@civ-clone/core-player/Player';
import Rule from '@civ-clone/core-rule/Rule';

// How strong the player's leader wants to be before it marches on another player's cities, as a share of that player's
//  military strength: at 1 it wants to be a match for them, and at 0 it marches however strong they are. The matches are
//  added together (`sum`).
export class MarchCaution extends Rule<[Player, Player], number> {}

export default MarchCaution;
