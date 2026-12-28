"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.knownScales = void 0;
const ScaleDefault_1 = require("../ScaleDefault");
const TraitPlaceRegistry_1 = require("@civ-clone/core-civilization/TraitPlaceRegistry");
/**
 * Every scale somebody can stand on here, each once: those a trait has a place on, then those that follow others
 *  (`ScaleDefault`). What a setup offers, and checks a named scale against.
 */
const knownScales = (traitPlaceRegistry = TraitPlaceRegistry_1.instance, scaleDefaultRegistry = ScaleDefault_1.instance) => [
    ...new Set([
        ...traitPlaceRegistry
            .entries()
            .map((place) => place.scale()),
        ...scaleDefaultRegistry.scales(),
    ]),
];
exports.knownScales = knownScales;
exports.default = exports.knownScales;
//# sourceMappingURL=knownScales.js.map