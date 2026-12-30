"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WarStrain = void 0;
const Rule_1 = require("@civ-clone/core-rule/Rule");
// How much the player's leader feels having soldiers in the field: it has no more attackers out fighting at once than its
//  cities divided by this, so none at all while it has too few. They may still explore. The matches are added together
//  (`sum`), and 0 is no limit.
class WarStrain extends Rule_1.default {
}
exports.WarStrain = WarStrain;
exports.default = WarStrain;
//# sourceMappingURL=WarStrain.js.map