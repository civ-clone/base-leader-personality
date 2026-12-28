"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.instance = exports.ScaleDefaultRegistry = exports.ScaleDefault = void 0;
const EntityRegistry_1 = require("@civ-clone/core-registry/EntityRegistry");
/**
 * Where somebody stands on `scale()` when nothing says: worked out from where they stand on other scales, so that a
 *  scale split out of an older one follows it until it is set apart. `from(at)` is given a reader for those.
 */
class ScaleDefault {
    constructor(ScaleType, from) {
        this._from = from;
        this._scale = ScaleType;
    }
    /** The default, kept within -1 to 1. */
    from(at) {
        return Math.max(-1, Math.min(1, this._from(at)));
    }
    scale() {
        return this._scale;
    }
}
exports.ScaleDefault = ScaleDefault;
/**
 * The scales that follow others by default. A package that brings such a scale registers its default as it's imported,
 *  beside the scale's class. These are about the classes, not a game: nothing here is saved.
 */
class ScaleDefaultRegistry extends EntityRegistry_1.EntityRegistry {
    constructor() {
        super(ScaleDefault);
    }
    /** `ScaleType`'s default, the last registered for it, or `null` for a scale that follows nothing. */
    defaultOf(ScaleType) {
        var _a;
        return ((_a = this.filter((scaleDefault) => scaleDefault.scale() === ScaleType).pop()) !== null && _a !== void 0 ? _a : null);
    }
    /** Every scale with a default here, each once, in the order they were registered. */
    scales() {
        return [
            ...new Set(this.entries().map((scaleDefault) => scaleDefault.scale())),
        ];
    }
}
exports.ScaleDefaultRegistry = ScaleDefaultRegistry;
exports.instance = new ScaleDefaultRegistry();
exports.default = ScaleDefault;
//# sourceMappingURL=ScaleDefault.js.map