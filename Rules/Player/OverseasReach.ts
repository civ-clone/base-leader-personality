import Player from '@civ-clone/core-player/Player';
import Rule from '@civ-clone/core-rule/Rule';

// The share of the player's leader's cities whose founders will cross the sea for a site once there are none left at
//  home, from 0 to 1. The matches are multiplied together (`product`); 1 is no reluctance. How many go before home is
//  full is `OverseasSettlers`.
export class OverseasReach extends Rule<[Player], number> {}

export default OverseasReach;
