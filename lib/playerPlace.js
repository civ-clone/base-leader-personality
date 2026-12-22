"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.roundedPlayerPlace = exports.playerPlace = void 0;
const leaderPlace_1 = require("@civ-clone/core-civilization/leaderPlace");
const leaderTraits_1 = require("./leaderTraits");
/**
 * Where `player`'s leader stands on `ScaleType`, from -1 to 1 (core-civilization's `leaderPlace`): 0 for a player with
 *  no leader yet, as for a leader with no trait on that scale.
 */
const playerPlace = (traitRegistry, player, ScaleType, traitPlaceRegistry) => (0, leaderPlace_1.default)((0, leaderTraits_1.leaderOf)(player), ScaleType, traitRegistry, traitPlaceRegistry);
exports.playerPlace = playerPlace;
/** The same to the nearest whole step, -1, 0 or 1, for rules whose attitudes come in no finer, as Civilization II's do. */
const roundedPlayerPlace = (...args) => {
    const place = (0, exports.playerPlace)(...args);
    // Half way rounds away from 0 on both sides, where `Math.round` alone would only on one. `+ 0` as -0 is no step.
    return Math.sign(place) * Math.round(Math.abs(place)) + 0;
};
exports.roundedPlayerPlace = roundedPlayerPlace;
exports.default = exports.playerPlace;
//# sourceMappingURL=playerPlace.js.map