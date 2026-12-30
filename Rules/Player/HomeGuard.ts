import Player from '@civ-clone/core-player/Player';
import Rule from '@civ-clone/core-rule/Rule';

// How many of its soldiers the player's leader keeps at home: the defenders each of its cities wants are multiplied by
//  this. The matches are multiplied together (`product`); above 1 is a leader who guards what it has, below 1 one who
//  leaves its cities lightly held and sends the rest out.
export class HomeGuard extends Rule<[Player], number> {}

export default HomeGuard;
