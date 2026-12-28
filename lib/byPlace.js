"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.placeReader = exports.between = void 0;
const playerPlace_1 = require("./playerPlace");
/**
 * The value at `place`, from -1 to 1, on straight lines from `low` (at -1) through `middle` (at 0) to `high` (at 1).
 *
 * At -1, 0 and 1 it is exactly the value given, never one worked out, so a leader who stands on a whole step gets the
 *  same number, to the last bit, as a rule written for that step. A place beyond either end counts as that end.
 */
const between = (place, low, middle, high) => {
    if (place <= -1) {
        return low;
    }
    if (place >= 1) {
        return high;
    }
    if (place === 0) {
        return middle;
    }
    return place < 0
        ? middle + (low - middle) * -place
        : middle + (high - middle) * place;
};
exports.between = between;
/**
 * What a rule's effect asks to find where the player it was given stands: `place(player, DevelopmentScale)`. Made once
 *  for the registries a set of rules reads from.
 */
const placeReader = (traitRegistry, traitPlaceRegistry, personalityRegistry, scaleDefaultRegistry) => (player, ScaleType) => (0, playerPlace_1.default)(traitRegistry, player, ScaleType, traitPlaceRegistry, personalityRegistry, scaleDefaultRegistry);
exports.placeReader = placeReader;
exports.default = exports.between;
//# sourceMappingURL=byPlace.js.map