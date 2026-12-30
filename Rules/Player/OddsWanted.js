"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OddsWanted = void 0;
const Rule_1 = require("@civ-clone/core-rule/Rule");
// How good a chance of winning the player's leader wants before a unit attacks, where battles are fought in rounds and
//  the odds can be told: the odds it would otherwise ask for are multiplied by this. The matches are multiplied together
//  (`product`); above 1 is a leader who only takes the battles it's likely to win, below 1 one who takes its chances.
class OddsWanted extends Rule_1.default {
}
exports.OddsWanted = OddsWanted;
exports.default = OddsWanted;
//# sourceMappingURL=OddsWanted.js.map