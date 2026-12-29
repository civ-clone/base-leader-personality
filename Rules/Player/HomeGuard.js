"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HomeGuard = void 0;
const Rule_1 = require("@civ-clone/core-rule/Rule");
// How many of its soldiers the player's leader keeps at home: the defenders each of its cities wants are multiplied by
//  this. The matches are multiplied together (`product`); above 1 is a leader who guards what it has, below 1 one who
//  leaves its cities lightly held and sends the rest out.
class HomeGuard extends Rule_1.default {
}
exports.HomeGuard = HomeGuard;
exports.default = HomeGuard;
//# sourceMappingURL=HomeGuard.js.map