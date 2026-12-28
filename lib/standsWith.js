"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.standsWith = void 0;
const TraitPlaceRegistry_1 = require("@civ-clone/core-civilization/TraitPlaceRegistry");
const playerPlace_1 = require("./playerPlace");
const Criterion_1 = require("@civ-clone/core-rule/Criterion");
const leaderTraits_1 = require("./leaderTraits");
// `TraitType`'s place on each scale it has one on: its own, or the nearest it inherits, as `placeOf` finds it.
const placesOf = (traitPlaceRegistry, TraitType) => traitPlaceRegistry
    .filter((place) => place.traitType() === TraitType ||
    TraitType.prototype instanceof place.traitType())
    .reduce((nearest, place) => {
    const index = nearest.findIndex((other) => other.scale() === place.scale());
    if (index === -1) {
        return [...nearest, place];
    }
    if (place.traitType() === nearest[index].traitType() ||
        place.traitType().prototype instanceof nearest[index].traitType()) {
        nearest[index] = place;
    }
    return nearest;
}, []);
/**
 * A `Criterion` that holds when the player a rule is asked about (its first argument, as it is for every rule here)
 *  stands where a `TraitType` leader does. For rules that can't follow a place smoothly, as a list of advances can't.
 *
 * - A player with no place of their own (`Personality`) on the trait's scale stands with it when their leader has the
 *   trait: so it is `leaderHas` for every player who follows their leader.
 * - A player with one stands with it when their place, to the nearest whole step, is the trait's: so a trait at -1
 *   holds from -1 to -0.5, and a trait at 0 holds between -0.5 and 0.5.
 * - A trait with a place on no scale goes by the leader alone.
 */
const standsWith = (traitRegistry, TraitType, traitPlaceRegistry = TraitPlaceRegistry_1.instance, personalityRegistry) => new Criterion_1.default((...[player]) => {
    const leaderHasIt = () => (0, leaderTraits_1.default)(traitRegistry, player).some((trait) => trait instanceof TraitType), places = placesOf(traitPlaceRegistry, TraitType);
    if (places.length === 0) {
        return leaderHasIt();
    }
    return places.every((place) => {
        const own = (0, playerPlace_1.ownPlace)(player, place.scale(), personalityRegistry);
        return own === null ? leaderHasIt() : (0, playerPlace_1.roundedPlace)(own) === place.value();
    });
});
exports.standsWith = standsWith;
exports.default = exports.standsWith;
//# sourceMappingURL=standsWith.js.map