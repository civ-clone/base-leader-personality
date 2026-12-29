"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WarStrain = void 0;
const Rule_1 = require("@civ-clone/core-rule/Rule");
// How much the player's leader feels having soldiers in the field: it sends out no more attackers at once than its
//  cities divided by this, though always one. The matches are added together (`sum`), and 0 is no limit.
class WarStrain extends Rule_1.default {
}
exports.WarStrain = WarStrain;
exports.default = WarStrain;
//# sourceMappingURL=WarStrain.js.map