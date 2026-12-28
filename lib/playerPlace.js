"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.roundedPlayerPlace = exports.roundedPlace = exports.playerPlace = exports.ownPlace = void 0;
const Personality_1 = require("../Personality");
const defaultGame_1 = require("@civ-clone/core-game/defaultGame");
const leaderPlace_1 = require("@civ-clone/core-civilization/leaderPlace");
const leaderTraits_1 = require("./leaderTraits");
/**
 * `player`'s own place on `ScaleType` (`Personality`), or `null` where their leader's traits say. The shared game's
 *  personalities, unless another game's are given.
 */
const ownPlace = (player, ScaleType, personalityRegistry = defaultGame_1.default.extension(Personality_1.personalities)) => { var _a, _b; return (_b = (_a = personalityRegistry.getByPlayer(player)) === null || _a === void 0 ? void 0 : _a.place(ScaleType)) !== null && _b !== void 0 ? _b : null; };
exports.ownPlace = ownPlace;
/**
 * Where `player` stands on `ScaleType`, from -1 to 1: their own place if they have one (`Personality`), and otherwise
 *  their leader's (core-civilization's `leaderPlace`), which is 0 for a player with no leader yet, as for a leader
 *  with no trait on that scale.
 */
const playerPlace = (traitRegistry, player, ScaleType, traitPlaceRegistry, personalityRegistry) => {
    var _a;
    return (_a = (0, exports.ownPlace)(player, ScaleType, personalityRegistry)) !== null && _a !== void 0 ? _a : (0, leaderPlace_1.default)((0, leaderTraits_1.leaderOf)(player), ScaleType, traitRegistry, traitPlaceRegistry);
};
exports.playerPlace = playerPlace;
/** A place to the nearest whole step, -1, 0 or 1. Half way rounds away from 0 on both sides. */
const roundedPlace = (place) => 
// `Math.round` alone would round half way up on one side only. `+ 0` as -0 is no step.
Math.sign(place) * Math.round(Math.abs(place)) + 0;
exports.roundedPlace = roundedPlace;
/** The same to the nearest whole step, -1, 0 or 1, for rules whose attitudes come in no finer, as Civilization II's do. */
const roundedPlayerPlace = (...args) => (0, exports.roundedPlace)((0, exports.playerPlace)(...args));
exports.roundedPlayerPlace = roundedPlayerPlace;
exports.default = exports.playerPlace;
//# sourceMappingURL=playerPlace.js.map