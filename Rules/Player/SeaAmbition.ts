import Player from '@civ-clone/core-player/Player';
import Rule from '@civ-clone/core-rule/Rule';

// How much the player's leader makes of the sea: what it spends on ships to explore with, how many warships it keeps
//  and how early it looks overseas for room are each multiplied by this. The matches are multiplied together
//  (`product`); above 1 is a seafarer, below 1 a leader who stays ashore.
export class SeaAmbition extends Rule<[Player], number> {}

export default SeaAmbition;
