"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.roundedPlayerPlace = exports.roundedPlace = exports.playerPlace = exports.ownPlace = void 0;
const Personality_1 = require("../Personality");
const ScaleDefault_1 = require("../ScaleDefault");
const TraitPlaceRegistry_1 = require("@civ-clone/core-civilization/TraitPlaceRegistry");
const defaultGame_1 = require("@civ-clone/core-game/defaultGame");
const leaderPlace_1 = require("@civ-clone/core-civilization/leaderPlace");
const leaderTraits_1 = require("./leaderTraits");
/**
 * `player`'s own place on `ScaleType` (`Personality`), or `null` where their leader's traits say. The shared game's
 *  personalities, unless another game's are given.
 */
const ownPlace = (player, ScaleType, personalityRegistry = defaultGame_1.default.extension(Personality_1.personalities)) => { var _a, _b; return (_b = (_a = personalityRegistry.getByPlayer(player)) === null || _a === void 0 ? void 0 : _a.place(ScaleType)) !== null && _b !== void 0 ? _b : null; };
exports.ownPlace = ownPlace;
// Whether one of the traits of `player`'s leader has a place on `ScaleType`, so that the leader stands there by it.
const placedByTrait = (traitRegistry, player, ScaleType, traitPlaceRegistry = TraitPlaceRegistry_1.instance) => {
    // Looked at first: for most scales that follow another no trait has a place, and the leader's traits needn't be read.
    const places = traitPlaceRegistry.filter((place) => place.scale() === ScaleType);
    return (places.length > 0 &&
        (0, leaderTraits_1.leaderTraits)(traitRegistry, player).some((trait) => places.some((place) => trait instanceof place.traitType())));
};
// `following` is the scales already being worked out, so that two that follow each other end at the leader's place.
const placeOf = (traitRegistry, player, ScaleType, traitPlaceRegistry, personalityRegistry, scaleDefaultRegistry, following) => {
    const own = (0, exports.ownPlace)(player, ScaleType, personalityRegistry);
    if (own !== null) {
        return own;
    }
    const scaleDefault = following.includes(ScaleType)
        ? null
        : scaleDefaultRegistry.defaultOf(ScaleType);
    if (scaleDefault === null ||
        placedByTrait(traitRegistry, player, ScaleType, traitPlaceRegistry)) {
        return (0, leaderPlace_1.default)((0, leaderTraits_1.leaderOf)(player), ScaleType, traitRegistry, traitPlaceRegistry);
    }
    return scaleDefault.from((OtherScale) => placeOf(traitRegistry, player, OtherScale, traitPlaceRegistry, personalityRegistry, scaleDefaultRegistry, [...following, ScaleType]));
};
/**
 * Where `player` stands on `ScaleType`, from -1 to 1:
 *  - their own place if they have one (`Personality`);
 *  - otherwise, on a scale that follows others (`ScaleDefault`) and that none of their leader's traits has a place on,
 *    what follows from where the player stands on those, own places included;
 *  - otherwise their leader's (core-civilization's `leaderPlace`), which is 0 for a player with no leader yet, as for
 *    a leader with no trait on that scale.
 */
const playerPlace = (traitRegistry, player, ScaleType, traitPlaceRegistry, personalityRegistry, scaleDefaultRegistry = ScaleDefault_1.instance) => placeOf(traitRegistry, player, ScaleType, traitPlaceRegistry, personalityRegistry, scaleDefaultRegistry, []);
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